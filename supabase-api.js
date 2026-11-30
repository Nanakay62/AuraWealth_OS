/* ============================================================
   DYCSON ECONOMICOS - UNIFIED CLOUD & AUTH MODULE (STRICTLY ONLINE)
   Single source of truth via Supabase Auth + Postgres + Realtime.
   ============================================================ */

(function () {
  const SUPABASE_URL = 'https://xzaljrdrtfxlvgmilojp.supabase.co';
  const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh6YWxqcmRydGZ4bHZnbWlsb2pwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Nzg4ODQsImV4cCI6MjEwMTM1NDg4NH0.yy97AayWEsVVvgcxPena31C-_zDaTkNw0ZjhoVa7BCA';

  const CORE_LEDGER_TABLES = ['expenses', 'incomes', 'investments', 'transfers', 'debts'];
  const LEDGER_TABLES = [...CORE_LEDGER_TABLES, 'accounts'];

  let client = null;
  let realtimeChannel = null;
  let profileQueue = Promise.resolve();

  function isOnline() {
    return typeof navigator === 'undefined' ? true : navigator.onLine !== false;
  }

  function requireOnline() {
    if (!isOnline()) {
      const err = new Error('You are offline. Reconnect to the internet and try again.');
      err.code = 'OFFLINE';
      throw err;
    }
  }

  function init() {
    if (client) return client;
    if (typeof window !== 'undefined' && window.supabase && typeof window.supabase.createClient === 'function') {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    }
    return client;
  }

  function requireClient() {
    const c = init();
    if (!c) {
      throw new Error('Cloud service is unavailable. Please refresh the page.');
    }
    return c;
  }

  function getRedirectUrl() {
    if (typeof window === 'undefined' || !window.location) return undefined;
    if (!window.location.origin || window.location.origin === 'null') return undefined;
    return window.location.origin + window.location.pathname;
  }

  function isMissingTableError(err) {
    if (!err) return false;
    const msg = err.message || '';
    return err.code === 'PGRST205' || err.code === '42P01' || /could not find the table|relation .* does not exist/i.test(msg);
  }

  function extractMissingColumn(err) {
    if (!err) return null;
    const msg = err.message || '';
    const isMissing = err.code === 'PGRST204' || /could not find the .* column/i.test(msg);
    if (!isMissing) return null;
    const match = /'([^']+)' column/.exec(msg);
    return match ? match[1] : null;
  }

  async function withMissingColumnFallback(initialPayload, execFn) {
    const payload = { ...initialPayload };
    const stripped = [];
    for (let attempt = 0; attempt < 4; attempt++) {
      const res = await execFn(payload);
      if (!res.error) {
        return { data: res.data, strippedColumns: stripped };
      }
      const badCol = extractMissingColumn(res.error);
      if (badCol && Object.prototype.hasOwnProperty.call(payload, badCol)) {
        delete payload[badCol];
        stripped.push(badCol);
        continue;
      }
      throw res.error;
    }
    throw new Error('Database schema mismatch prevented saving.');
  }

  // ---- Auth ----
  async function getSession() {
    const c = requireClient();
    const { data, error } = await c.auth.getSession();
    if (error) throw error;
    const session = data && data.session ? data.session : null;
    return { session, user: session ? session.user : null };
  }

  function onAuthStateChange(callback) {
    const c = requireClient();
    const { data } = c.auth.onAuthStateChange(callback);
    return data && data.subscription ? data.subscription : null;
  }

  async function signInWithPassword(email, password) {
    requireOnline();
    const c = requireClient();
    const { data, error } = await c.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }

  async function signUp(email, password, fullName) {
    requireOnline();
    const c = requireClient();
    const options = {};
    const redirect = getRedirectUrl();
    if (redirect) options.emailRedirectTo = redirect;
    if (fullName && fullName.trim()) {
      options.data = { full_name: fullName.trim() };
    }
    const { data, error } = await c.auth.signUp({ email, password, options });
    if (error) throw error;
    return data;
  }

  async function signInWithOtp(email) {
    requireOnline();
    const c = requireClient();
    const redirect = getRedirectUrl();
    const options = redirect ? { emailRedirectTo: redirect } : undefined;
    const { data, error } = await c.auth.signInWithOtp({ email, options });
    if (error) throw error;
    return data;
  }

  async function resetPasswordForEmail(email) {
    requireOnline();
    const c = requireClient();
    const redirect = getRedirectUrl();
    const options = redirect ? { redirectTo: redirect } : undefined;
    const { data, error } = await c.auth.resetPasswordForEmail(email, options);
    if (error) throw error;
    return data;
  }

  async function updatePassword(newPassword) {
    requireOnline();
    const c = requireClient();
    const { data, error } = await c.auth.updateUser({ password: newPassword });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    unsubscribe();
    const c = init();
    if (!c) return;
    const { error } = await c.auth.signOut();
    if (error) throw error;
  }

  // ---- Reads ----
  async function fetchUserData(userId) {
    requireOnline();
    const c = requireClient();

    const [expensesRes, incomesRes, investmentsRes, transfersRes, debtsRes, accountsRes, profileRes, gseRes] = await Promise.all([
      c.from('expenses').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      c.from('incomes').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      c.from('investments').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      c.from('transfers').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      c.from('debts').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      c.from('accounts').select('*').eq('user_id', userId).order('sort_order', { ascending: true }).order('created_at', { ascending: true }),
      c.from('profiles').select('*').eq('user_id', userId).maybeSingle(),
      c.from('gse_stock_cache').select('*')
    ]);

    const coreErrors = [
      ['expenses', expensesRes.error],
      ['incomes', incomesRes.error],
      ['investments', investmentsRes.error],
      ['transfers', transfersRes.error],
      ['debts', debtsRes.error],
      ['profiles', profileRes.error]
    ].filter(([, err]) => Boolean(err));

    if (coreErrors.length > 0) {
      const [tbl, err] = coreErrors[0];
      throw new Error(`Failed to load ${tbl}: ${err.message || 'unknown error'}`);
    }

    const accountsTableMissing = Boolean(accountsRes.error && isMissingTableError(accountsRes.error));
    if (accountsRes.error && !accountsTableMissing) {
      throw new Error(`Failed to load accounts: ${accountsRes.error.message || 'unknown error'}`);
    }

    const filterActive = (rows) => (Array.isArray(rows) ? rows.filter((r) => r && !r.deleted_at) : []);

    return {
      expenses: filterActive(expensesRes.data),
      incomes: filterActive(incomesRes.data),
      investments: filterActive(investmentsRes.data),
      transfers: filterActive(transfersRes.data),
      debts: filterActive(debtsRes.data),
      accounts: accountsTableMissing ? null : filterActive(accountsRes.data),
      accountsSupported: !accountsTableMissing,
      profile: profileRes.data || null,
      gseCache: !gseRes.error && Array.isArray(gseRes.data) && gseRes.data.length > 0 ? gseRes.data : null
    };
  }

  async function fetchGseStockCache() {
    requireOnline();
    const c = requireClient();
    const { data, error } = await c.from('gse_stock_cache').select('*');
    if (error) throw error;
    return Array.isArray(data) ? data : [];
  }

  // ---- Writes ----
  async function insertRow(table, userId, row) {
    requireOnline();
    const c = requireClient();
    const initial = { ...row, user_id: userId };
    const { data } = await withMissingColumnFallback(initial, (payload) =>
      c.from(table).insert(payload).select().maybeSingle()
    );
    return data || initial;
  }

  async function updateRow(table, userId, id, patch) {
    requireOnline();
    const c = requireClient();
    const cleanPatch = { ...patch };
    delete cleanPatch.id;
    delete cleanPatch.user_id;
    const { data } = await withMissingColumnFallback(cleanPatch, (payload) =>
      c.from(table).update(payload).eq('id', id).eq('user_id', userId).select().maybeSingle()
    );
    return data || { ...cleanPatch, id, user_id: userId };
  }

  async function deleteRow(table, userId, id) {
    requireOnline();
    const c = requireClient();
    const { error } = await c.from(table).delete().eq('id', id).eq('user_id', userId);
    if (error) throw error;
    return true;
  }

  function upsertProfile(userId, profilePayload) {
    const run = async () => {
      requireOnline();
      const c = requireClient();
      const initial = {
        ...profilePayload,
        user_id: userId,
        updated_at: new Date().toISOString()
      };
      const { data } = await withMissingColumnFallback(initial, (payload) =>
        c.from('profiles').upsert(payload, { onConflict: 'user_id' }).select().maybeSingle()
      );
      return data || initial;
    };

    const next = profileQueue.catch(() => {}).then(run);
    profileQueue = next.catch(() => {});
    return next;
  }

  async function resetAccountData(userId) {
    requireOnline();
    const c = requireClient();
    const results = await Promise.all(
      LEDGER_TABLES.map((table) => c.from(table).delete().eq('user_id', userId))
    );
    for (let i = 0; i < results.length; i++) {
      const err = results[i].error;
      if (err && !(LEDGER_TABLES[i] === 'accounts' && isMissingTableError(err))) {
        throw new Error(`Failed clearing ${LEDGER_TABLES[i]}: ${err.message}`);
      }
    }

    await upsertProfile(userId, {
      has_onboarded: false,
      monthly_salary: 0,
      spending_limit: 0,
      payday_day: 25,
      bank_cash: 0,
      mtn_momo_cash: 0,
      telecel_cash: 0,
      at_money_cash: 0,
      home_cash: 0,
      usd_home_cash: 0,
      usd_rate: 0.065,
      pay_allocation_tbills: 500,
      pay_allocation_savings: 300,
      pay_allocation_momo: 1100,
      last_pay_allocation_cycle: null,
      custom_categories: [],
      custom_presets: []
    });
    return true;
  }

  // ---- Realtime ----
  function subscribe(userId, handlers = {}) {
    const c = init();
    if (!c || !userId) return;
    unsubscribe();

    let channel = c.channel(`aura-live-${userId}`);

    LEDGER_TABLES.forEach((table) => {
      channel = channel.on(
        'postgres_changes',
        { event: '*', schema: 'public', table, filter: `user_id=eq.${userId}` },
        (payload) => {
          if (typeof handlers.onTableChange === 'function') {
            handlers.onTableChange(table, payload.eventType, payload.new, payload.old);
          }
        }
      );
    });

    channel = channel.on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'profiles', filter: `user_id=eq.${userId}` },
      (payload) => {
        if (typeof handlers.onProfileChange === 'function' && payload.new) {
          handlers.onProfileChange(payload.new);
        }
      }
    );

    channel.subscribe();
    realtimeChannel = channel;
  }

  function unsubscribe() {
    if (realtimeChannel && client) {
      try {
        client.removeChannel(realtimeChannel);
      } catch (e) {
        console.warn('[AuraCloud] removeChannel warning:', e);
      }
    }
    realtimeChannel = null;
  }

  window.AuraCloud = {
    init,
    isOnline,
    getSession,
    onAuthStateChange,
    signInWithPassword,
    signUp,
    signInWithOtp,
    resetPasswordForEmail,
    updatePassword,
    signOut,
    fetchUserData,
    fetchGseStockCache,
    insertRow,
    updateRow,
    deleteRow,
    upsertProfile,
    resetAccountData,
    subscribe,
    unsubscribe
  };
})();
