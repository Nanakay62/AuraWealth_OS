/* ============================================================
   DYCSON ECONOMICOS - STRICTLY ONLINE CLOUD WEALTH ENGINE
   Supabase is the sole source of truth for all financial data.
   ============================================================ */

// SVG Icons (20px outline set, uniform 1.75 stroke-width)
const I = {
  dashboard: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>',
  accounts: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
  expenses: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 10h8"/><path d="M8 14h5"/></svg>',
  investments: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 14l4-4 4 4 6-6"/><path d="M17 8h4v4"/></svg>',
  reports: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  settings: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l-.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  trash: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  food: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
  transport: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17H3V6a1 1 0 0 1 1-1h11a2 2 0 0 1 2 2v10h-2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M9 17h6"/></svg>',
  bills: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg>',
  shopping: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
  misc: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/></svg>',
  income: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
  transfer: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
  trendingUp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
  trendingDown: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>',
  bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
  check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  alert: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  calendar: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  target: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  sun: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  moon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>',
  debts: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  help: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  download: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  more: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/></svg>',
  currency: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.8 9a3 3 0 0 0-2.8-2c-1.7 0-3 1.2-3 2.7 0 1.4 1.1 2.1 3 2.5s3 1.1 3 2.6c0 1.5-1.3 2.7-3 2.7a3 3 0 0 1-2.8-2"/><path d="M12 5v14"/></svg>',
  user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  edit: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>'
};

const CAT_META = {
  food: { label: 'Food', icon: 'food', color: 'var(--orange)', bg: 'rgba(251,146,60,0.15)' },
  transport: { label: 'Transport', icon: 'transport', color: 'var(--blue)', bg: 'rgba(96,165,250,0.15)' },
  bills: { label: 'Bills', icon: 'bills', color: 'var(--purple)', bg: 'rgba(167,139,250,0.15)' },
  shopping: { label: 'Shopping', icon: 'shopping', color: 'var(--pink)', bg: 'rgba(244,114,182,0.15)' },
  data_airtime: { label: 'Data & Airtime', icon: 'bills', color: '#0284c7', bg: 'rgba(2,132,199,0.15)' },
  misc: { label: 'Misc', icon: 'misc', color: '#94a3b8', bg: 'rgba(148,163,184,0.15)' }
};

const INC_META = {
  salary: { label: 'Salary / Paycheck', color: 'var(--emerald)' },
  freelance: { label: 'Freelance', color: 'var(--blue)' },
  refund: { label: 'Refund', color: 'var(--indigo)' },
  savings: { label: 'Savings', color: 'var(--gold)' },
  dividends: { label: 'Stock Dividends', color: 'var(--gold)' },
  tbill_yield: { label: 'T-Bill Yield', color: 'var(--indigo)' },
  business: { label: 'Business / Side-Hustle', color: 'var(--blue)' },
  gift: { label: 'Gift / Transfer In', color: 'var(--pink)' },
  misc: { label: 'Misc Income', color: '#94a3b8' }
};

const DEFAULT_EXPENSE_PRESETS = [
  { id: 'def-exp-1', mode: 'expense', label: '+ GH₵10 Transport', amount: 10, category: 'transport', notes: 'Tro-tro / Bus' },
  { id: 'def-exp-2', mode: 'expense', label: '+ GH₵25 Lunch', amount: 25, category: 'food', notes: 'Lunch' },
  { id: 'def-exp-3', mode: 'expense', label: '+ GH₵50 Groceries', amount: 50, category: 'shopping', notes: 'Groceries' },
  { id: 'def-exp-4', mode: 'expense', label: '+ GH₵15 Data & Airtime', amount: 15, category: 'data_airtime', notes: 'Data / Airtime' }
];

const DEFAULT_INCOME_PRESETS = [
  { id: 'def-inc-1', mode: 'income', label: '+ GH₵2,000 Payday', amount: 2000, category: 'salary', notes: 'Payday Salary' },
  { id: 'def-inc-2', mode: 'income', label: '+ GH₵500 MoMo Transfer', amount: 500, category: 'gift', notes: 'MoMo Transfer In' },
  { id: 'def-inc-3', mode: 'income', label: '+ GH₵200 Refund', amount: 200, category: 'refund', notes: 'Refund' }
];

const ACCOUNT_TYPE_LABELS = {
  bank: 'Bank',
  momo: 'Mobile money',
  cash: 'Cash',
  credit_card: 'Credit card',
  loan: 'Loan'
};

const STARTER_ACCOUNT_TEMPLATES = [
  { slug: 'bank_cash', name: 'Bank Account (Savings)', account_type: 'bank', provider: '', currency: 'GHS', settingsKey: 'bankCash', is_default: true, sort_order: 10, meta: 'Primary salary credit account' },
  { slug: 'mtn_momo_cash', name: 'MTN Mobile Money', account_type: 'momo', provider: 'MTN', currency: 'GHS', settingsKey: 'mtnMomoCash', is_default: false, sort_order: 20, meta: 'Primary MoMo wallet' },
  { slug: 'telecel_cash', name: 'Telecel Cash', account_type: 'momo', provider: 'Telecel', currency: 'GHS', settingsKey: 'telecelCash', is_default: false, sort_order: 30, meta: 'Secondary mobile wallet' },
  { slug: 'at_money_cash', name: 'AT Money', account_type: 'momo', provider: 'AT', currency: 'GHS', settingsKey: 'atMoneyCash', is_default: false, sort_order: 40, meta: 'AirtelTigo Money' },
  { slug: 'home_cash', name: 'Physical Home Cash', account_type: 'cash', provider: '', currency: 'GHS', settingsKey: 'homeCash', is_default: false, sort_order: 50, meta: 'Cash on hand' },
  { slug: 'usd_home_cash', name: 'USD Cash (Home)', account_type: 'cash', provider: '', currency: 'USD', settingsKey: 'usdHomeCash', is_default: false, sort_order: 60, meta: 'Hard currency reserve' }
];

const SAVINGS_APP_PROVIDERS = [
  'Achieve by Petra',
  'Stanbic Cash Trust',
  'IC Asset Managers',
  'Databank MFund',
  'Custom'
];

const GSE_STOCKS_FALLBACK = [
  { ticker: 'MTNGH', name: 'Scancom PLC (MTN)', price: 1.15 },
  { ticker: 'GCB', name: 'GCB Bank PLC', price: 8.50 },
  { ticker: 'SIC', name: 'SIC Insurance PLC', price: 1.42 },
  { ticker: 'TOTAL', name: 'TotalEnergies Ghana', price: 9.20 },
  { ticker: 'ETI', name: 'Ecobank Transnational', price: 0.16 },
  { ticker: 'CAL', name: 'CalBank PLC', price: 0.65 },
  { ticker: 'SCB', name: 'Standard Chartered Bank', price: 17.50 },
  { ticker: 'SOGEGH', name: 'Societe Generale Ghana', price: 1.55 }
];

const LEGACY_FINANCIAL_STORAGE_KEYS = [
  'aura_wealth_v2',
  'aura_wealth_data',
  'aura_wealth_os_data',
  'aura_sync_queue_v1',
  'aura_guest_budget',
  'aura_user_budget'
];

const SENSITIVE_DOM_IDS = [
  'net-worth-val', 'netWorthSecondary', 'liquidCash', 'lockedInv', 'salaryDisplay', 'nwLiabilityVal',
  'nwRunwaySub', 'nwInvSub', 'nwLiabilitySub',
  'remaining-today-val', 'todayLimitBadge', 'todaySpentBadge', 'staticDailyTarget',
  'activeSpendTarget', 'activeSpendSpent', 'activeSpendRemaining',
  'cycleIncomeVal', 'cycleExpVal', 'netCashFlowVal', 'savingsRatePct',
  'spentAmount', 'spendLimit',
  'bankCashVal', 'mtnMomoCashVal', 'telecelCashVal', 'atMoneyCashVal',
  'homeCashVal', 'usdHomeCashVal', 'usdHomeCashGhsVal',
  'vaultBankVal', 'vaultMtnMomoVal', 'vaultTelecelCashVal', 'vaultAtMoneyVal',
  'vaultHomeVal', 'vaultUsdVal', 'vaultUsdGhsVal',
  'accountsAssetTotal', 'accountsLiabilityTotal', 'accountsNetPosition',
  'assetAccountsGrid', 'liabilityAccountsGrid', 'dashboardAccountsGrid',
  'quickTransferBankVal', 'quickTransferMomoVal',
  'tbillTotal', 'gcbTotal', 'savingsAppTotal', 'stockTotal',
  'recentList', 'expList', 'incList', 'trfList',
  'receivablesList', 'payablesList', 'totalReceivablesBadge', 'totalPayablesBadge',
  'fixedGrid', 'savingsAppsGrid', 'stocksGrid', 'reportsMonthGrid', 'reportsCatGrid',
  'reminderList', 'donutCenter', 'allocLegend',
  'todayTotal', 'weekTotal', 'cycleIncomeTotal', 'monthTotal',
  'mobileTodaySpent', 'mobileWeekSpent',
  'customCategoriesList', 'customPresetsList'
];

const defaultState = {
  hasOnboarded: false,
  currentView: 'dashboard',
  netWorthMode: 'total',
  txnMode: 'expense',
  accounts: [],
  accountsSupported: true,
  expenses: [],
  incomes: [],
  transfers: [],
  debts: [],
  investments: [],
  history: [],
  gseCache: GSE_STOCKS_FALLBACK.map(s => ({ ...s })),
  selectedCat: 'food',
  selectedType: 'tbill',
  currentTab: 'fixed',
  historyTab: 'expenses',
  displayCurrency: 'GHS',
  authUser: null,
  user: null,
  pricesAsOf: null,
  settings: {
    username: '',
    monthlySalary: 0,
    spendingLimit: 0,
    paydayDay: 25,
    cashBalance: 0,
    bankCash: 0,
    mtnMomoCash: 0,
    telecelCash: 0,
    atMoneyCash: 0,
    homeCash: 0,
    usdHomeCash: 0,
    usdRate: 0.065,
    payAllocation: { tbills: 500, savings: 300, momo: 1100 },
    lastPayAllocationCycle: null,
    customCategories: [],
    customPresets: []
  }
};

// Keep a single immutable object reference so window.state and state.vaults never break.
const state = JSON.parse(JSON.stringify(defaultState));
window.state = state;

let deferredPrompt = null;
let hydratedUserId = null;
let hydrationInFlight = null;
const busyLocks = new Set();

// ---- Core Utilities & Security ----
function parseNum(v) {
  if (typeof v === 'number') return isNaN(v) || !isFinite(v) ? 0 : v;
  if (v === null || v === undefined) return 0;
  const cleaned = String(v).replace(/[GH₵$,\s]/g, '');
  const n = parseFloat(cleaned);
  return isNaN(n) || !isFinite(n) ? 0 : n;
}

function round2(v) {
  return Math.round((parseNum(v) + Number.EPSILON) * 100) / 100;
}

const money = (v) => parseNum(v);

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clampText(str, maxLen = 500) {
  if (typeof str !== 'string') return '';
  return str.trim().slice(0, maxLen);
}

function debounce(fn, delay = 300) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function safePrefGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

function safePrefSet(key, val) {
  try { localStorage.setItem(key, val); } catch (e) { /* ignore */ }
}

function purgeLegacyLocalStorage() {
  try {
    LEGACY_FINANCIAL_STORAGE_KEYS.forEach(k => localStorage.removeItem(k));
  } catch (e) {
    console.warn('Legacy localStorage cleanup skipped:', e);
  }
}

const uuid = () => (typeof crypto !== 'undefined' && crypto.randomUUID)
  ? crypto.randomUUID()
  : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });

function calculateDailyAllowance(remainingBudget, cycleEnd, now) {
  const budget = parseNum(remainingBudget);
  const currNow = now instanceof Date && !isNaN(now) ? now : new Date();
  const end = cycleEnd instanceof Date && !isNaN(cycleEnd) ? cycleEnd : null;
  if (!end) return round2(Math.max(0, budget));
  const rawDaysLeft = Math.ceil((end - currNow) / 864e5);
  const daysLeft = Math.max(1, rawDaysLeft);
  const allowance = budget / daysLeft;
  return isFinite(allowance) ? round2(allowance) : 0;
}

function resetStateInPlace(preserveDisplayPrefs = true) {
  const savedCurrency = preserveDisplayPrefs ? state.displayCurrency : 'GHS';
  const fresh = JSON.parse(JSON.stringify(defaultState));
  Object.keys(fresh).forEach((key) => {
    if (key === 'settings') {
      Object.assign(state.settings, fresh.settings);
      state.settings.payAllocation = { ...fresh.settings.payAllocation };
    } else {
      state[key] = fresh[key];
    }
  });
  state.displayCurrency = savedCurrency || 'GHS';
}

function snapshotSettings() {
  return JSON.parse(JSON.stringify({
    settings: state.settings,
    hasOnboarded: state.hasOnboarded
  }));
}

function restoreSettings(snap) {
  if (!snap) return;
  Object.assign(state.settings, snap.settings);
  state.settings.payAllocation = { ...(snap.settings.payAllocation || { tbills: 500, savings: 300, momo: 1100 }) };
  state.hasOnboarded = snap.hasOnboarded;
}

function requireOnlineOrToast() {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    toast('You are offline. Reconnect to the internet to save changes.', 'error');
    return false;
  }
  return true;
}

async function withBusy(lockKey, btnEl, asyncFn, loadingLabel = null) {
  if (busyLocks.has(lockKey)) return undefined;
  busyLocks.add(lockKey);
  const prevHtml = btnEl ? btnEl.innerHTML : null;
  if (btnEl) {
    btnEl.disabled = true;
    btnEl.setAttribute('aria-busy', 'true');
    btnEl.classList.add('is-loading');
    if (loadingLabel) btnEl.textContent = loadingLabel;
  }
  try {
    return await asyncFn();
  } finally {
    busyLocks.delete(lockKey);
    if (btnEl) {
      btnEl.disabled = false;
      btnEl.removeAttribute('aria-busy');
      btnEl.classList.remove('is-loading');
      if (loadingLabel && prevHtml !== null) btnEl.innerHTML = prevHtml;
    }
  }
}

// ---- Formatting & Toast ----
function getUsdConversionRate() {
  const rate = money(state.settings.usdRate || 0.065);
  return rate > 0 ? rate : 0.065;
}

function toGhsAmount(amount, currency = 'GHS') {
  const amt = money(amount);
  if (currency === 'USD') return amt / getUsdConversionRate();
  return amt;
}

function fromGhsAmount(ghsAmount, currency = 'GHS') {
  const amt = money(ghsAmount);
  if (currency === 'USD') return amt * getUsdConversionRate();
  return amt;
}

function formatNativeAmount(amount, currency = 'GHS') {
  const val = money(amount);
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val);
  }
  return fmtGhs(val);
}

function fmtGhs(amt) {
  return new Intl.NumberFormat('en-GH', { style: 'currency', currency: 'GHS', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(money(amt));
}

function fmtUsd(amt) {
  const rate = money(state.settings.usdRate || 0.065);
  const usdValue = money(amt) * (rate > 0 ? rate : 0.065);
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(usdValue || 0);
}

function fmt(amt) {
  return state.displayCurrency === 'USD' ? fmtUsd(amt) : fmtGhs(amt);
}

function fmtCompact(amt) {
  const rate = money(state.settings.usdRate || 0.065);
  const val = state.displayCurrency === 'USD' ? money(amt) * (rate > 0 ? rate : 0.065) : money(amt);
  const sym = state.displayCurrency === 'USD' ? '$' : 'GH₵';
  if (Math.abs(val) >= 1e6) return `${sym}${(val / 1e6).toFixed(2)}M`;
  if (Math.abs(val) >= 1e3) return `${sym}${(val / 1e3).toFixed(1)}K`;
  return fmt(amt);
}

function fmtDate(d) {
  const dt = new Date(d);
  if (isNaN(dt.getTime())) return '-';
  return dt.toLocaleDateString('en-GH', { weekday: 'short', month: 'short', day: 'numeric' });
}

function fmtTime(d) {
  const dt = new Date(d);
  if (isNaN(dt.getTime())) return '';
  return dt.toLocaleTimeString('en-GH', { hour: '2-digit', minute: '2-digit' });
}

function daysBetween(d1, d2) {
  return Math.ceil((new Date(d2) - new Date(d1)) / 864e5);
}

function toast(msg, type = 'success') {
  const c = document.getElementById('toastContainer');
  if (!c) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const icon = type === 'success' ? I.check : type === 'error' ? I.alert : I.bell;
  const color = type === 'success' ? 'var(--emerald)' : type === 'error' ? 'var(--rose)' : 'var(--indigo)';
  el.innerHTML = `<span style="color:${color}">${icon}</span><span>${escapeHtml(msg)}</span>`;
  c.appendChild(el);
  setTimeout(() => {
    el.style.animation = 'toastIn 0.3s var(--smooth) reverse';
    setTimeout(() => el.remove(), 300);
  }, 3400);
}

// ---- Greeting & Display Name ----
function getDynamicGreeting(userName) {
  const hour = new Date().getHours();
  let prefix = 'Welcome back';
  if (hour >= 5 && hour < 12) prefix = 'Good morning';
  else if (hour >= 12 && hour < 17) prefix = 'Good afternoon';
  else if (hour >= 17 && hour < 22) prefix = 'Good evening';
  return `${prefix}, ${userName}`;
}

function getUserDisplayName() {
  if (state.settings && state.settings.username && state.settings.username.trim()) {
    return state.settings.username.trim();
  }
  if (!state.authUser) return 'Account';
  const meta = state.authUser.user_metadata;
  if (meta && meta.full_name) return meta.full_name;
  if (meta && meta.name) return meta.name;
  if (state.authUser.email) return state.authUser.email.split('@')[0];
  return 'User';
}

function updateGreeting() {
  const name = getUserDisplayName();
  const greetingEl = document.getElementById('greeting');
  if (greetingEl) greetingEl.textContent = getDynamicGreeting(name);
  const dateEl = document.getElementById('currentDate');
  if (dateEl) dateEl.textContent = new Date().toLocaleDateString('en-GH', { weekday: 'long', month: 'long', day: 'numeric' });
}

// ---- Payday Cycle Logic ----
function getPaydayCycle() {
  const now = new Date();
  const payday = Math.min(31, Math.max(1, parseInt(state.settings.paydayDay, 10) || 25));

  let cycleStart = new Date(now.getFullYear(), now.getMonth(), payday);
  if (now < cycleStart) {
    cycleStart = new Date(now.getFullYear(), now.getMonth() - 1, payday);
  }

  const cycleEnd = new Date(cycleStart.getFullYear(), cycleStart.getMonth() + 1, payday - 1, 23, 59, 59);
  const daysTotal = Math.max(1, daysBetween(cycleStart, cycleEnd));
  const daysRemaining = Math.max(1, daysBetween(now, cycleEnd));

  return { cycleStart, cycleEnd, daysTotal, daysRemaining, payday };
}

function getPaydayCycleExpenses() {
  const { cycleStart, cycleEnd } = getPaydayCycle();
  return state.expenses.filter(e => {
    const d = new Date(e.created_at);
    return d >= cycleStart && d <= cycleEnd;
  });
}

function getPaydayCycleIncomes() {
  const { cycleStart, cycleEnd } = getPaydayCycle();
  return state.incomes.filter(i => {
    const d = new Date(i.created_at);
    return d >= cycleStart && d <= cycleEnd;
  });
}

function getTotalPaydayIncome() {
  const loggedCycleIncomes = getPaydayCycleIncomes();
  const customTotal = sumExp(loggedCycleIncomes);
  return customTotal > 0 ? customTotal : money(state.settings.monthlySalary);
}

// ---- Theme & Display Currency Preferences ----
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#F5F6F7' : '#0F141A');
  const icon = theme === 'light' ? I.moon : I.sun;
  const btn = document.getElementById('themeToggleBtn');
  if (btn) btn.innerHTML = icon;
  const authBtn = document.getElementById('authThemeToggleBtn');
  if (authBtn) authBtn.innerHTML = icon;
  const moreThemeLabel = document.getElementById('moreThemeLabel');
  if (moreThemeLabel) {
    moreThemeLabel.textContent = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
  }
  const moreThemeBtn = document.getElementById('moreThemeBtn');
  if (moreThemeBtn) {
    const existingSvg = moreThemeBtn.querySelector('svg');
    if (existingSvg) existingSvg.outerHTML = icon;
  }
  const sw = document.getElementById('lightModeSwitch');
  if (sw) sw.checked = theme === 'light';
  const thumb = document.getElementById('switchThumb');
  const track = document.getElementById('switchTrack');
  if (thumb && track) {
    if (theme === 'light') { thumb.style.left = '23px'; track.style.background = 'var(--primary)'; }
    else { thumb.style.left = '3px'; track.style.background = 'var(--border-control)'; }
  }
}

function updateCurrencyUI() {
  const label = state.displayCurrency === 'USD' ? 'USD ($)' : 'GH₵';
  const currBtn = document.getElementById('currencyToggleBtn');
  if (currBtn) currBtn.textContent = label;
  const moreCurrVal = document.getElementById('moreCurrencyValue');
  if (moreCurrVal) moreCurrVal.textContent = state.displayCurrency === 'USD' ? 'US$' : 'GH₵';
}

function toggleDisplayCurrency() {
  state.displayCurrency = state.displayCurrency === 'GHS' ? 'USD' : 'GHS';
  safePrefSet('aura_currency', state.displayCurrency);
  updateCurrencyUI();
  renderAll();
  toast(`Currency switched to ${state.displayCurrency}`, 'info');
}

function applyReduceTransparency(enabled) {
  const on = Boolean(enabled);
  document.documentElement.classList.toggle('reduce-transparency', on);
  const sw = document.getElementById('reduceTransparencySwitch');
  if (sw) sw.checked = on;
  const thumb = document.getElementById('reduceTransparencyThumb');
  const track = document.getElementById('reduceTransparencyTrack');
  if (thumb && track) {
    thumb.style.left = on ? '23px' : '3px';
    track.style.background = on ? 'var(--primary)' : 'var(--border-control)';
  }
}

function toggleReduceTransparency() {
  const next = !document.documentElement.classList.contains('reduce-transparency');
  safePrefSet('aura_reduce_transparency', next ? '1' : '0');
  applyReduceTransparency(next);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'light' ? 'dark' : 'light';
  safePrefSet('aura_theme', next);
  applyTheme(next);
}

function initTheme() {
  const saved = safePrefGet('aura_theme');
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(saved || (prefersLight ? 'light' : 'dark'));
  applyReduceTransparency(safePrefGet('aura_reduce_transparency') === '1');

  const savedCurrency = safePrefGet('aura_currency');
  if (savedCurrency === 'USD' || savedCurrency === 'GHS') {
    state.displayCurrency = savedCurrency;
  }
  updateCurrencyUI();
  updatePageHeader(state.currentView || 'dashboard');
}

// ---- Custom Categories & Quick Presets Registry ----
function normalizeCustomCategoryList(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(c => c && typeof c === 'object' && c.key && c.label)
    .map(c => ({
      key: clampText(String(c.key), 50),
      label: clampText(String(c.label), 40),
      mode: c.mode === 'income' ? 'income' : 'expense',
      color: clampText(String(c.color || '#0B6B4F'), 30),
      bg: 'rgba(11, 107, 79, 0.14)'
    }));
}

function normalizeCustomPresetList(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(p => p && typeof p === 'object' && p.id && p.label)
    .map(p => ({
      id: clampText(String(p.id), 64),
      mode: p.mode === 'income' ? 'income' : 'expense',
      label: clampText(String(p.label), 50),
      amount: round2(Math.max(0.01, parseNum(p.amount))),
      category: clampText(String(p.category || (p.mode === 'income' ? 'salary' : 'misc')), 50),
      notes: clampText(String(p.notes || ''), 120)
    }));
}

function getExpenseCategories() {
  const builtIn = Object.keys(CAT_META).map(key => ({
    key,
    ...CAT_META[key],
    isCustom: false
  }));
  const custom = (state.settings.customCategories || [])
    .filter(c => c.mode !== 'income')
    .map(c => ({ ...c, icon: 'misc', isCustom: true }));
  return [...builtIn, ...custom];
}

function getIncomeCategories() {
  const builtIn = [
    { key: 'salary', label: 'Salary', color: INC_META.salary.color, isCustom: false },
    { key: 'freelance', label: 'Freelance', color: INC_META.freelance.color, isCustom: false },
    { key: 'business', label: 'Business', color: INC_META.business.color, isCustom: false },
    { key: 'refund', label: 'Refund', color: INC_META.refund.color, isCustom: false },
    { key: 'gift', label: 'Gift / Transfer In', color: INC_META.gift.color, isCustom: false }
  ];
  const seen = new Set(builtIn.map(i => i.key));
  Object.keys(INC_META).forEach(k => {
    if (!seen.has(k)) {
      builtIn.push({ key: k, label: INC_META[k].label, color: INC_META[k].color, isCustom: false });
      seen.add(k);
    }
  });
  const custom = (state.settings.customCategories || [])
    .filter(c => c.mode === 'income')
    .map(c => ({ ...c, icon: 'income', isCustom: true }));
  return [...builtIn, ...custom];
}

function getCategoryMeta(catKey, mode = 'expense') {
  const key = String(catKey || (mode === 'income' ? 'salary' : 'misc'));
  const customMatch = (state.settings.customCategories || []).find(
    c => c.key === key && c.mode === mode
  ) || (state.settings.customCategories || []).find(c => c.key === key);
  if (customMatch) {
    return {
      label: customMatch.label,
      icon: mode === 'income' ? 'income' : 'misc',
      color: customMatch.color || 'var(--primary)'
    };
  }
  if (mode === 'income') {
    if (INC_META[key]) return { ...INC_META[key], icon: 'income' };
    return { label: key || 'Income', icon: 'income', color: 'var(--primary)' };
  }
  if (CAT_META[key]) return CAT_META[key];
  return { label: key || 'Misc', icon: 'misc', color: '#94a3b8', bg: 'rgba(148,163,184,0.15)' };
}

function getQuickPresets(mode = 'expense') {
  const defaults = mode === 'income' ? DEFAULT_INCOME_PRESETS : DEFAULT_EXPENSE_PRESETS;
  const custom = (state.settings.customPresets || []).filter(p => p.mode === mode);
  return [...defaults, ...custom];
}

// ---- Multi-Account Normalization & Sync Engine ----
function normalizeVaultKey(raw) {
  if (raw === 'bank' || raw === 'bank_cash') return 'bank_cash';
  if (raw === 'mtn_momo' || raw === 'mtn_momo_cash' || raw === 'momo') return 'mtn_momo_cash';
  if (raw === 'telecel_cash') return 'telecel_cash';
  if (raw === 'at_money' || raw === 'at_money_cash') return 'at_money_cash';
  if (raw === 'home_cash') return 'home_cash';
  if (raw === 'usd_home_cash') return 'usd_home_cash';
  return raw || 'mtn_momo_cash';
}

function getAccountKey(acc) {
  if (!acc) return 'mtn_momo_cash';
  return acc.slug || acc.id;
}

function isLiabilityAccount(acc) {
  return Boolean(acc && (acc.account_type === 'credit_card' || acc.account_type === 'loan'));
}

function getActiveAccounts() {
  return (state.accounts || []).filter(a => !a.archived);
}

function getAssetAccounts() {
  return getActiveAccounts().filter(a => !isLiabilityAccount(a));
}

function getLiabilityAccounts() {
  return getActiveAccounts().filter(a => isLiabilityAccount(a));
}

function getAccountByKey(rawKey) {
  if (!rawKey) return null;
  const key = normalizeVaultKey(rawKey);
  return (state.accounts || []).find(a => a.slug === key || a.id === key || a.id === rawKey) || null;
}

function getAccountBalanceInGhs(acc) {
  if (!acc) return 0;
  return toGhsAmount(money(acc.balance), acc.currency || 'GHS');
}

function synthesizeAccountsFromSettings() {
  return STARTER_ACCOUNT_TEMPLATES.map(tpl => ({
    id: `local-${tpl.slug}`,
    slug: tpl.slug,
    name: tpl.name,
    account_type: tpl.account_type,
    provider: tpl.provider,
    currency: tpl.currency,
    balance: round2(money(state.settings[tpl.settingsKey] || 0)),
    credit_limit: null,
    interest_rate: null,
    notes: tpl.meta,
    is_default: tpl.is_default,
    archived: false,
    sort_order: tpl.sort_order,
    _synthetic: true
  }));
}

function syncLegacySettingsFromAccounts() {
  if (!Array.isArray(state.accounts) || state.accounts.length === 0) return;
  STARTER_ACCOUNT_TEMPLATES.forEach(tpl => {
    const acc = state.accounts.find(a => a.slug === tpl.slug);
    if (acc) {
      const bal = round2(money(acc.balance));
      state.settings[tpl.settingsKey] = bal;
      if (tpl.slug === 'bank_cash') state.settings.cashBalance = bal;
    }
  });
}

async function ensureUserAccountsInitialized(userId) {
  if (!state.accountsSupported) {
    state.accounts = synthesizeAccountsFromSettings();
    return;
  }
  if (state.accounts.length > 0) {
    syncLegacySettingsFromAccounts();
    return;
  }
  // Empty accounts table for user (brand-new user or pre-backfill): seed starter accounts
  const seeded = [];
  for (const tpl of STARTER_ACCOUNT_TEMPLATES) {
    const initialBal = round2(money(state.settings[tpl.settingsKey] || 0));
    const row = {
      id: uuid(),
      slug: tpl.slug,
      name: tpl.name,
      account_type: tpl.account_type,
      provider: tpl.provider,
      currency: tpl.currency,
      balance: initialBal,
      credit_limit: null,
      interest_rate: null,
      notes: tpl.meta,
      is_default: tpl.is_default,
      archived: false,
      sort_order: tpl.sort_order,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    const saved = await window.AuraCloud.insertRow('accounts', userId, row);
    seeded.push(saved);
  }
  state.accounts = seeded;
  syncLegacySettingsFromAccounts();
}

function getVaultName(rawSource) {
  const acc = getAccountByKey(rawSource);
  if (acc) return acc.name;
  const source = normalizeVaultKey(rawSource);
  const names = {
    mtn_momo_cash: 'MTN Mobile Money',
    telecel_cash: 'Telecel Cash',
    at_money_cash: 'AT Money',
    bank_cash: 'Bank Account',
    home_cash: 'Physical Home Cash',
    usd_home_cash: 'USD Home Cash'
  };
  return names[source] || source;
}

function getVaultBalance(rawVault) {
  const acc = getAccountByKey(rawVault);
  if (acc) return money(acc.balance);
  const key = normalizeVaultKey(rawVault);
  if (key === 'bank_cash') return getBankCash();
  if (key === 'mtn_momo_cash') return getMtnMomoCash();
  if (key === 'telecel_cash') return getTelecelCash();
  if (key === 'at_money_cash') return getAtMoneyCash();
  if (key === 'home_cash') return getHomeCash();
  if (key === 'usd_home_cash') return getUsdHomeCash();
  return 0;
}

function getVaultBalanceInGhs(rawVault) {
  const acc = getAccountByKey(rawVault);
  if (acc) return getAccountBalanceInGhs(acc);
  const key = normalizeVaultKey(rawVault);
  if (key === 'usd_home_cash') return getUsdHomeCashInGhs();
  return getVaultBalance(key);
}

function adjustVault(rawVault, deltaNative) {
  const key = normalizeVaultKey(rawVault);
  const d = money(deltaNative);
  const acc = getAccountByKey(key);
  if (acc) {
    acc.balance = Math.max(0, round2(money(acc.balance) + d));
  }
  if (key === 'bank_cash') {
    state.settings.bankCash = Math.max(0, round2(money(state.settings.bankCash) + d));
    state.settings.cashBalance = state.settings.bankCash;
  } else if (key === 'mtn_momo_cash') {
    state.settings.mtnMomoCash = Math.max(0, round2(money(state.settings.mtnMomoCash) + d));
  } else if (key === 'telecel_cash') {
    state.settings.telecelCash = Math.max(0, round2(money(state.settings.telecelCash) + d));
  } else if (key === 'at_money_cash') {
    state.settings.atMoneyCash = Math.max(0, round2(money(state.settings.atMoneyCash) + d));
  } else if (key === 'home_cash') {
    state.settings.homeCash = Math.max(0, round2(money(state.settings.homeCash) + d));
  } else if (key === 'usd_home_cash') {
    state.settings.usdHomeCash = Math.max(0, round2(money(state.settings.usdHomeCash) + d));
  }
  syncLegacySettingsFromAccounts();
  return acc;
}

function applyCashflowToAccount(rawVault, signedCashflowGhs) {
  const acc = getAccountByKey(rawVault);
  if (!acc) {
    const key = normalizeVaultKey(rawVault);
    const nativeDelta = key === 'usd_home_cash'
      ? fromGhsAmount(signedCashflowGhs, 'USD')
      : money(signedCashflowGhs);
    return adjustVault(key, nativeDelta);
  }
  const currency = acc.currency || 'GHS';
  const nativeDelta = fromGhsAmount(signedCashflowGhs, currency);
  const effectiveDelta = isLiabilityAccount(acc) ? -nativeDelta : nativeDelta;
  return adjustVault(getAccountKey(acc), effectiveDelta);
}

async function persistAccountRow(acc) {
  if (!acc || !state.authUser) return;
  if (state.accountsSupported && !acc._synthetic && acc.id) {
    await window.AuraCloud.updateRow('accounts', state.authUser.id, acc.id, {
      balance: round2(money(acc.balance)),
      updated_at: new Date().toISOString()
    });
  }
}

async function persistAccountAndProfile(accList = []) {
  const unique = [];
  const seen = new Set();
  accList.forEach(a => {
    if (a && a.id && !seen.has(a.id)) {
      seen.add(a.id);
      unique.push(a);
    }
  });
  let touchesLegacyOrFallback = !state.accountsSupported || unique.length === 0;
  for (const acc of unique) {
    await persistAccountRow(acc);
    if (acc.slug) touchesLegacyOrFallback = true;
  }
  if (touchesLegacyOrFallback) {
    await persistProfile();
  }
}

function snapshotAccountsState() {
  return JSON.parse(JSON.stringify(state.accounts || []));
}

function restoreAccountsState(snap) {
  if (Array.isArray(snap)) {
    state.accounts = snap;
    syncLegacySettingsFromAccounts();
  }
}

function buildProfilePayload() {
  const alloc = state.settings.payAllocation || { tbills: 500, savings: 300, momo: 1100 };
  return {
    username: state.settings.username ? clampText(state.settings.username, 60) : null,
    has_onboarded: Boolean(state.hasOnboarded),
    monthly_salary: round2(state.settings.monthlySalary),
    spending_limit: round2(state.settings.spendingLimit),
    payday_day: Math.min(31, Math.max(1, parseInt(state.settings.paydayDay, 10) || 25)),
    bank_cash: round2(getBankCash()),
    mtn_momo_cash: round2(getMtnMomoCash()),
    telecel_cash: round2(getTelecelCash()),
    at_money_cash: round2(getAtMoneyCash()),
    home_cash: round2(getHomeCash()),
    usd_home_cash: round2(getUsdHomeCash()),
    usd_rate: getUsdConversionRate(),
    pay_allocation_tbills: round2(alloc.tbills),
    pay_allocation_savings: round2(alloc.savings),
    pay_allocation_momo: round2(alloc.momo),
    last_pay_allocation_cycle: state.settings.lastPayAllocationCycle || null,
    custom_categories: normalizeCustomCategoryList(state.settings.customCategories),
    custom_presets: normalizeCustomPresetList(state.settings.customPresets)
  };
}

async function persistProfile() {
  if (!state.authUser) throw new Error('You must be signed in.');
  return window.AuraCloud.upsertProfile(state.authUser.id, buildProfilePayload());
}

function applyProfileRow(p) {
  if (!p) return;
  state.settings.username = p.username || '';
  state.hasOnboarded = p.has_onboarded !== undefined ? Boolean(p.has_onboarded) : true;
  state.settings.monthlySalary = parseNum(p.monthly_salary);
  state.settings.spendingLimit = parseNum(p.spending_limit);
  state.settings.paydayDay = parseInt(p.payday_day, 10) || 25;
  state.settings.bankCash = parseNum(p.bank_cash);
  state.settings.cashBalance = state.settings.bankCash;
  state.settings.mtnMomoCash = p.mtn_momo_cash !== undefined && p.mtn_momo_cash !== null
    ? parseNum(p.mtn_momo_cash)
    : parseNum(p.momo_cash);
  state.settings.telecelCash = parseNum(p.telecel_cash);
  state.settings.atMoneyCash = parseNum(p.at_money_cash);
  state.settings.homeCash = parseNum(p.home_cash);
  state.settings.usdHomeCash = parseNum(p.usd_home_cash);
  state.settings.usdRate = parseNum(p.usd_rate) > 0 ? parseNum(p.usd_rate) : 0.065;
  state.settings.payAllocation = {
    tbills: p.pay_allocation_tbills !== undefined && p.pay_allocation_tbills !== null ? parseNum(p.pay_allocation_tbills) : 500,
    savings: p.pay_allocation_savings !== undefined && p.pay_allocation_savings !== null ? parseNum(p.pay_allocation_savings) : 300,
    momo: p.pay_allocation_momo !== undefined && p.pay_allocation_momo !== null ? parseNum(p.pay_allocation_momo) : 1100
  };
  state.settings.lastPayAllocationCycle = p.last_pay_allocation_cycle || null;
  state.settings.customCategories = normalizeCustomCategoryList(p.custom_categories);
  state.settings.customPresets = normalizeCustomPresetList(p.custom_presets);
}

// ---- Net Worth History Reconstruction (Cross-Device Sparkline) ----
function computeNetWorthHistory() {
  const currentNw = round2(getTotalNetWorth());
  const txns = [];
  (state.expenses || []).forEach(e => {
    const dt = new Date(e.expense_date || e.created_at);
    if (!isNaN(dt.getTime())) txns.push({ dateKey: dt.toISOString().split('T')[0], delta: -money(e.amount) });
  });
  (state.incomes || []).forEach(i => {
    const dt = new Date(i.income_date || i.created_at);
    if (!isNaN(dt.getTime())) txns.push({ dateKey: dt.toISOString().split('T')[0], delta: money(i.amount) });
  });

  if (txns.length === 0) {
    state.history = [{ date: new Date().toISOString().split('T')[0], netWorth: currentNw }];
    return state.history;
  }

  const dailyNet = new Map();
  txns.forEach(t => {
    dailyNet.set(t.dateKey, (dailyNet.get(t.dateKey) || 0) + t.delta);
  });

  const sortedDates = Array.from(dailyNet.keys()).sort();
  const earliest = new Date(sortedDates[0] + 'T00:00:00');
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const windowStart = new Date(today.getTime() - 29 * 864e5);
  const startDate = earliest > windowStart ? earliest : windowStart;

  const days = [];
  const cursor = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
  const endDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  while (cursor <= endDay) {
    days.push(cursor.toISOString().split('T')[0]);
    cursor.setDate(cursor.getDate() + 1);
  }

  const points = new Array(days.length);
  let runningNw = currentNw;
  for (let i = days.length - 1; i >= 0; i--) {
    const dKey = days[i];
    points[i] = { date: dKey, netWorth: round2(Math.max(0, runningNw)) };
    const netChangeOnDay = dailyNet.get(dKey) || 0;
    runningNw = runningNw - netChangeOnDay;
  }

  if (points.length === 0) {
    points.push({ date: todayStr, netWorth: currentNw });
  }
  state.history = points;
  return points;
}

// ---- Auth Screen & Session Lifecycle ----
let magicResendTimer = null;
let lastMagicEmailSent = '';

function stopResendCountdown() {
  if (magicResendTimer) {
    clearInterval(magicResendTimer);
    magicResendTimer = null;
  }
}

function startResendCountdown(email) {
  stopResendCountdown();
  lastMagicEmailSent = email || lastMagicEmailSent;
  const btn = document.getElementById('resendMagicBtn');
  if (!btn) return;
  let remaining = 60;
  btn.disabled = true;
  btn.textContent = `Resend link (${remaining}s)`;
  magicResendTimer = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      stopResendCountdown();
      btn.disabled = false;
      btn.textContent = 'Resend link';
    } else {
      btn.textContent = `Resend link (${remaining}s)`;
    }
  }, 1000);
}

function setAuthFeedback(message = '', type = 'error') {
  const el = document.getElementById('authFeedback');
  const iconEl = document.getElementById('authFeedbackIcon');
  const textEl = document.getElementById('authFeedbackText');
  if (!el) return;
  if (!message) {
    el.className = 'auth-feedback';
    if (iconEl) iconEl.innerHTML = '';
    if (textEl) textEl.textContent = '';
    return;
  }
  el.className = `auth-feedback visible ${type}`;
  if (iconEl) {
    iconEl.innerHTML = type === 'success' ? I.check : type === 'info' ? I.bell : I.alert;
  }
  if (textEl) {
    textEl.textContent = message;
  } else {
    el.textContent = message;
  }
}

function setFieldError(inputId, errorId, message = '') {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(errorId);
  if (errEl) {
    errEl.textContent = message;
    errEl.classList.toggle('visible', Boolean(message));
  }
  if (input) {
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      const existing = (input.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
      if (errorId && !existing.includes(errorId)) existing.push(errorId);
      if (existing.length > 0) input.setAttribute('aria-describedby', existing.join(' '));
    } else {
      input.removeAttribute('aria-invalid');
      const helperOnly = (input.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter(id => id && id !== errorId);
      if (helperOnly.length > 0) input.setAttribute('aria-describedby', helperOnly.join(' '));
      else input.removeAttribute('aria-describedby');
    }
  }
}

function clearAuthFieldErrors() {
  [
    ['authEmail', 'authEmailError'],
    ['authPassword', 'authPasswordError'],
    ['signUpEmail', 'signUpEmailError'],
    ['signUpPassword', 'signUpPasswordError'],
    ['signUpPasswordConfirm', 'signUpPasswordConfirmError'],
    ['magicEmail', 'magicEmailError'],
    ['recoveryPassword', 'recoveryPasswordError'],
    ['recoveryPasswordConfirm', 'recoveryPasswordConfirmError']
  ].forEach(([inp, err]) => setFieldError(inp, err, ''));
}

function isValidEmailFormat(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function translateAuthError(err, fallback = 'Something went wrong. Please try again.') {
  const code = err && err.code ? String(err.code).toLowerCase() : '';
  const rawMsg = err && err.message ? String(err.message) : String(err || '');
  const msg = rawMsg.toLowerCase();
  console.error('[Aura Auth]', code || 'auth_error', rawMsg);

  if (
    code === 'offline' ||
    (typeof navigator !== 'undefined' && navigator.onLine === false) ||
    msg.includes('failed to fetch') ||
    msg.includes('networkerror') ||
    msg.includes('network request failed') ||
    msg.includes('err_name_not_resolved') ||
    msg.includes('load failed') ||
    msg.includes('timeout')
  ) {
    return "We couldn't reach the server. Check your connection and try again.";
  }
  if (
    msg.includes('invalid login credentials') ||
    msg.includes('invalid_grant') ||
    msg.includes('wrong password') ||
    msg.includes('invalid credentials')
  ) {
    return "That email and password don't match.";
  }
  if (msg.includes('email not confirmed')) {
    return 'Confirm your email first, then sign in.';
  }
  if (
    err?.status === 429 ||
    code.includes('rate_limit') ||
    msg.includes('rate limit') ||
    msg.includes('too many requests') ||
    msg.includes('for security purposes')
  ) {
    return 'Too many attempts. Wait a moment and try again.';
  }
  if (
    code.includes('otp_expired') ||
    msg.includes('expired') ||
    msg.includes('already been used') ||
    msg.includes('invalid_token')
  ) {
    return 'That link has expired. Request a new one.';
  }
  return fallback;
}

function showAuthTab(tabName) {
  setAuthFeedback('');
  clearAuthFieldErrors();
  if (tabName !== 'link-sent') stopResendCountdown();

  const titleEl = document.getElementById('authScreenTitle');
  const leadEl = document.getElementById('authScreenLead');
  const tabsWrap = document.getElementById('authScreenTabs');
  const dividerEl = document.getElementById('authOrDivider');
  const magicTabBtn = document.getElementById('authMagicTabBtn');
  const switchToSignUp = document.getElementById('authSwitchToSignUp');
  const switchToSignIn = document.getElementById('authSwitchToSignIn');
  const backToSignIn = document.getElementById('authBackToSignIn');

  const signInForm = document.getElementById('authSignInForm');
  const signUpForm = document.getElementById('authSignUpForm');
  const magicForm = document.getElementById('authMagicForm');
  const linkSentView = document.getElementById('authLinkSentView');
  const recoveryForm = document.getElementById('authRecoveryForm');

  const meta = {
    signin: { title: 'Sign in', lead: '' },
    signup: { title: 'Create your account', lead: '' },
    magic: { title: 'Sign in with an email link', lead: "We'll email you a link. No password needed." },
    'link-sent': { title: 'Check your email', lead: '' },
    recovery: { title: 'Set a new password', lead: '' }
  }[tabName] || { title: 'Sign in', lead: '' };

  if (titleEl) titleEl.textContent = meta.title;
  if (leadEl) {
    leadEl.textContent = meta.lead;
    leadEl.hidden = !meta.lead;
  }

  if (signInForm) signInForm.style.display = tabName === 'signin' ? 'flex' : 'none';
  if (signUpForm) signUpForm.style.display = tabName === 'signup' ? 'flex' : 'none';
  if (magicForm) magicForm.style.display = tabName === 'magic' ? 'flex' : 'none';
  if (linkSentView) linkSentView.style.display = tabName === 'link-sent' ? 'flex' : 'none';
  if (recoveryForm) recoveryForm.style.display = tabName === 'recovery' ? 'flex' : 'none';

  const showTabsArea = ['signin', 'signup', 'magic'].includes(tabName);
  if (tabsWrap) tabsWrap.style.display = showTabsArea ? 'flex' : 'none';
  if (dividerEl) dividerEl.hidden = tabName !== 'signin';
  if (magicTabBtn) magicTabBtn.hidden = tabName !== 'signin';
  if (switchToSignUp) switchToSignUp.hidden = tabName !== 'signin';
  if (switchToSignIn) switchToSignIn.hidden = tabName !== 'signup';
  if (backToSignIn) backToSignIn.hidden = tabName !== 'magic';

  document.querySelectorAll('#authScreenTabs .auth-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.authTab === tabName);
  });

  const authScreen = document.getElementById('authScreen');
  if (authScreen && authScreen.classList.contains('active') && titleEl) {
    requestAnimationFrame(() => {
      try { titleEl.focus({ preventScroll: true }); } catch { titleEl.focus(); }
    });
  }
}

function setAppLockedUI(locked) {
  document.body.classList.toggle('auth-locked', locked);
  const authScreen = document.getElementById('authScreen');
  if (authScreen) authScreen.classList.toggle('active', locked);
}

function showBootLoader(message = 'Loading your account', showRetry = false) {
  const loader = document.getElementById('appBootLoader');
  const spinner = document.getElementById('bootSpinner');
  const text = document.getElementById('bootStatusText');
  const retryBtn = document.getElementById('bootRetryBtn');
  if (loader) loader.classList.remove('hidden');
  if (spinner) spinner.style.display = showRetry ? 'none' : 'block';
  if (text) text.textContent = message;
  if (retryBtn) {
    retryBtn.textContent = 'Try again';
    retryBtn.style.display = showRetry ? 'inline-flex' : 'none';
  }
}

function hideBootLoader() {
  const loader = document.getElementById('appBootLoader');
  if (loader) loader.classList.add('hidden');
}

function updateConnectivityBanner() {
  const banner = document.getElementById('offlineBanner');
  if (!banner) return;
  const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
  banner.classList.toggle('visible', offline);
}

function purgeSensitiveDom() {
  SENSITIVE_DOM_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = '';
  });
}

function updateAuthProfileUI(user) {
  const nameEl = document.getElementById('userName');
  const avatarEl = document.getElementById('userAvatar');
  const statusEl = document.getElementById('userStatus');
  const setAccountName = document.getElementById('settingsAccountName');
  const setAccountStatus = document.getElementById('settingsAccountStatus');
  const modalEmail = document.getElementById('accountModalEmail');

  if (user) {
    const displayName = getUserDisplayName();
    if (nameEl) nameEl.textContent = displayName;
    if (avatarEl) avatarEl.textContent = displayName.charAt(0).toUpperCase();
    if (statusEl) statusEl.textContent = 'Cloud Synchronized';
    if (setAccountName) setAccountName.textContent = user.email || displayName;
    if (setAccountStatus) setAccountStatus.textContent = 'Live Cloud Sync via Supabase Realtime';
    if (modalEmail) modalEmail.textContent = user.email || displayName;
  } else {
    if (nameEl) nameEl.textContent = 'Account';
    if (avatarEl) avatarEl.textContent = 'U';
    if (statusEl) statusEl.textContent = 'Signed Out';
    if (setAccountName) setAccountName.textContent = 'Signed Out';
    if (setAccountStatus) setAccountStatus.textContent = 'Sign in required';
    if (modalEmail) modalEmail.textContent = '-';
  }
  updateGreeting();
}

function checkOnboarding() {
  const onboardModal = document.getElementById('onboardingModalOverlay');
  if (!onboardModal) return;
  if (!state.authUser) {
    onboardModal.classList.remove('active');
    return;
  }
  if (!state.hasOnboarded) {
    onboardModal.classList.add('active');
  } else {
    onboardModal.classList.remove('active');
  }
}

async function enterAuthenticatedSession(user, forceRefresh = false) {
  if (!user) return;
  if (!forceRefresh && hydratedUserId === user.id) {
    setAppLockedUI(false);
    hideBootLoader();
    return;
  }
  if (hydrationInFlight) return hydrationInFlight;

  hydrationInFlight = (async () => {
    try {
      showBootLoader('Loading your account');
      const cloudData = await window.AuraCloud.fetchUserData(user.id);

      resetStateInPlace(true);
      state.authUser = user;
      state.user = user;
      state.accountsSupported = cloudData.accountsSupported !== false;
      state.accounts = Array.isArray(cloudData.accounts) ? cloudData.accounts : [];
      state.expenses = cloudData.expenses || [];
      state.incomes = cloudData.incomes || [];
      state.investments = cloudData.investments || [];
      state.transfers = cloudData.transfers || [];
      state.debts = cloudData.debts || [];
      if (cloudData.gseCache && cloudData.gseCache.length > 0) {
        state.gseCache = cloudData.gseCache;
      }

      if (cloudData.profile) {
        applyProfileRow(cloudData.profile);
      } else {
        // Brand-new account: seed initial profile row in Supabase
        state.hasOnboarded = false;
        const metaName = user.user_metadata && user.user_metadata.full_name ? clampText(user.user_metadata.full_name, 60) : '';
        if (metaName) state.settings.username = metaName;
        await persistProfile();
      }

      await ensureUserAccountsInitialized(user.id);
      computeNetWorthHistory();
      hydratedUserId = user.id;

      window.AuraCloud.subscribe(user.id, {
        onTableChange: applyRealtimeTableChange,
        onProfileChange: applyRealtimeProfileChange
      });

      hideBootLoader();
      setAppLockedUI(false);
      updateAuthProfileUI(user);
      loadSettingsUI();
      populateReportYearOptions();
      renderAll();
      checkOnboarding();
    } catch (err) {
      console.error('[Aura] Cloud hydration failed:', err);
      showBootLoader(translateAuthError(err, 'Unable to load your account. Please try again.'), true);
    } finally {
      hydrationInFlight = null;
    }
  })();

  return hydrationInFlight;
}

function handleLocalSessionTeardown() {
  hydratedUserId = null;
  if (window.AuraCloud) window.AuraCloud.unsubscribe();
  resetStateInPlace(true);
  purgeSensitiveDom();
  updateAuthProfileUI(null);
  closeActiveModals();
  const onboardModal = document.getElementById('onboardingModalOverlay');
  if (onboardModal) onboardModal.classList.remove('active');
  setAppLockedUI(true);
  hideBootLoader();
  showAuthTab('signin');
  if (typeof window.__v3ResetExtras === 'function') {
    window.__v3ResetExtras();
  }
}

function applyRealtimeTableChange(table, eventType, newRow, oldRow) {
  if (!Array.isArray(state[table])) return;

  if (eventType === 'INSERT') {
    if (!newRow || newRow.deleted_at) return;
    if (!state[table].some(item => item.id === newRow.id)) {
      state[table].unshift(newRow);
    }
  } else if (eventType === 'UPDATE') {
    if (!newRow) return;
    if (newRow.deleted_at) {
      state[table] = state[table].filter(item => item.id !== newRow.id);
    } else if (state[table].some(item => item.id === newRow.id)) {
      state[table] = state[table].map(item => (item.id === newRow.id ? newRow : item));
    } else {
      state[table].unshift(newRow);
    }
  } else if (eventType === 'DELETE') {
    if (!oldRow || !oldRow.id) return;
    state[table] = state[table].filter(item => item.id !== oldRow.id);
  }

  if (table === 'accounts') {
    syncLegacySettingsFromAccounts();
  }
  computeNetWorthHistory();
  populateReportYearOptions();
  renderAll();
}

function applyRealtimeProfileChange(newProfile) {
  if (!newProfile) return;
  applyProfileRow(newProfile);
  if (!state.accountsSupported) {
    state.accounts = synthesizeAccountsFromSettings();
  }
  computeNetWorthHistory();
  updateAuthProfileUI(state.authUser);
  loadSettingsUI();
  renderAll();
  checkOnboarding();
}

async function initAppAuth() {
  if (!window.AuraCloud) {
    showBootLoader('Cloud client failed to initialize. Please refresh the page.', true);
    return;
  }

  window.AuraCloud.init();

  window.AuraCloud.onAuthStateChange(async (event, session) => {
    if (event === 'PASSWORD_RECOVERY') {
      hideBootLoader();
      setAppLockedUI(true);
      showAuthTab('recovery');
      setAuthFeedback('Choose a new password for your account below.', 'info');
      return;
    }

    if (event === 'SIGNED_OUT') {
      handleLocalSessionTeardown();
      return;
    }

    if (session && session.user) {
      if (hydratedUserId !== session.user.id) {
        await enterAuthenticatedSession(session.user);
      }
    }
  });

  try {
    const { session, user } = await window.AuraCloud.getSession();
    if (session && user) {
      await enterAuthenticatedSession(user);
    } else {
      handleLocalSessionTeardown();
    }
  } catch (err) {
    console.error('[Aura] Session check error:', err);
    showBootLoader(translateAuthError(err, 'Unable to verify your session. Please try again.'), true);
  }
}

// ---- Calculation Engine ----
const getTodayExpenses = () => state.expenses.filter(e => new Date(e.created_at).toDateString() === new Date().toDateString());
const getWeekExpenses = () => state.expenses.filter(e => new Date(e.created_at).getTime() > Date.now() - 6048e5);
const sumExp = (arr) => (arr || []).reduce((s, e) => s + money(e.amount), 0);

function getSavingsAppTotal() {
  return state.investments.filter(i => i.type === 'savings_app').reduce((s, i) => s + getInvestmentValue(i), 0);
}
const getTBillTotal = () => state.investments.filter(i => i.type === 'tbill').reduce((s, i) => s + getInvestmentValue(i), 0);
const getGCBTotal = () => state.investments.filter(i => i.type === 'gcb_master_wealth').reduce((s, i) => s + getInvestmentValue(i), 0);
const getStockTotal = () => state.investments.filter(i => i.type === 'stock').reduce((s, i) => s + getInvestmentValue(i), 0);
const getLockedTotal = () => getTBillTotal() + getGCBTotal() + getSavingsAppTotal();

function getStarterVaultOrSetting(slug, settingKey, fallbackKey) {
  if (Array.isArray(state.accounts) && state.accounts.length > 0) {
    const acc = state.accounts.find(a => a.slug === slug && !a.archived);
    if (acc) return money(acc.balance);
  }
  if (fallbackKey && (state.settings[settingKey] === undefined || state.settings[settingKey] === null)) {
    return money(state.settings[fallbackKey]);
  }
  return money(state.settings[settingKey] || 0);
}

const getBankCash = () => getStarterVaultOrSetting('bank_cash', 'bankCash', 'cashBalance');
const getMtnMomoCash = () => getStarterVaultOrSetting('mtn_momo_cash', 'mtnMomoCash');
const getTelecelCash = () => getStarterVaultOrSetting('telecel_cash', 'telecelCash');
const getAtMoneyCash = () => getStarterVaultOrSetting('at_money_cash', 'atMoneyCash');
const getMomoCash = () => {
  if (Array.isArray(state.accounts) && state.accounts.length > 0) {
    return getAssetAccounts().filter(a => a.account_type === 'momo').reduce((s, a) => s + getAccountBalanceInGhs(a), 0);
  }
  return getMtnMomoCash() + getTelecelCash() + getAtMoneyCash();
};
const getHomeCash = () => getStarterVaultOrSetting('home_cash', 'homeCash');
const getUsdHomeCash = () => getStarterVaultOrSetting('usd_home_cash', 'usdHomeCash');
const getUsdHomeCashInGhs = () => toGhsAmount(getUsdHomeCash(), 'USD');

const getSpendableLiquidCash = () => {
  if (Array.isArray(state.accounts) && state.accounts.length > 0) {
    return round2(getAssetAccounts().reduce((s, a) => s + getAccountBalanceInGhs(a), 0));
  }
  return round2(getBankCash() + getMtnMomoCash() + getTelecelCash() + getAtMoneyCash() + getHomeCash() + getUsdHomeCashInGhs());
};

const getTotalAccountLiabilities = () => {
  if (!Array.isArray(state.accounts) || state.accounts.length === 0) return 0;
  return round2(getLiabilityAccounts().reduce((s, a) => s + getAccountBalanceInGhs(a), 0));
};

const getTotalNetWorth = () => round2(getSpendableLiquidCash() + getTBillTotal() + getGCBTotal() + getSavingsAppTotal() + getStockTotal() - getTotalAccountLiabilities());

Object.defineProperty(state, 'vaults', {
  get: () => ({
    bank_cash: getBankCash(),
    mtn_momo_cash: getMtnMomoCash(),
    telecel_cash: getTelecelCash(),
    at_money_cash: getAtMoneyCash(),
    home_cash: getHomeCash(),
    usd_home_cash: getUsdHomeCash(),
    bank: getBankCash(),
    momo: getMtnMomoCash(),
    mtn_momo: getMtnMomoCash(),
    at_money: getAtMoneyCash()
  }),
  configurable: true
});

function getNetWorth() {
  return state.netWorthMode === 'liquid'
    ? round2(getSpendableLiquidCash() + getStockTotal() - getTotalAccountLiabilities())
    : getTotalNetWorth();
}

function setNwMode(mode) {
  state.netWorthMode = mode;
  const modeTotal = document.getElementById('nwModeTotal');
  const modeLiquid = document.getElementById('nwModeLiquid');
  const nwCardLabel = document.getElementById('nwCardLabel');
  if (modeTotal) {
    modeTotal.classList.toggle('active', mode === 'total');
    modeTotal.setAttribute('aria-pressed', mode === 'total' ? 'true' : 'false');
  }
  if (modeLiquid) {
    modeLiquid.classList.toggle('active', mode === 'liquid');
    modeLiquid.setAttribute('aria-pressed', mode === 'liquid' ? 'true' : 'false');
  }
  if (nwCardLabel) nwCardLabel.textContent = mode === 'liquid' ? 'Spendable liquid cash' : 'Total net worth';
  renderDashboard();
}

function growSavingsBalance(balance, principal, annualRatePct, days, compounding = 'daily') {
  const b = money(balance);
  const p = money(principal);
  const r = Math.max(0, money(annualRatePct)) / 100;
  const d = Math.max(0, money(days));
  if (d <= 0 || r <= 0 || b <= 0) return b;
  if (compounding === 'simple') {
    return b + Math.max(0, p) * r * (d / 365);
  }
  if (compounding === 'monthly') {
    return b * Math.pow(1 + r / 12, d / 30.4375);
  }
  return b * Math.pow(1 + r / 365, d);
}

function normalizeDateStart(dVal) {
  if (!dVal) return null;
  const str = String(dVal).split('T')[0];
  const dt = new Date(str + 'T00:00:00');
  return isNaN(dt.getTime()) ? null : dt;
}

function computeSavingsAppMetrics(inv, asOfInput = new Date()) {
  const currency = inv.currency === 'USD' ? 'USD' : 'GHS';
  const compounding = ['daily', 'monthly', 'simple'].includes(inv.compounding) ? inv.compounding : 'daily';
  const startDt = normalizeDateStart(inv.start_date || inv.created_at) || normalizeDateStart(new Date().toISOString());
  const rawAsOf = asOfInput instanceof Date && !isNaN(asOfInput.getTime()) ? asOfInput : new Date();
  const asOfDay = normalizeDateStart(rawAsOf.toISOString()) || startDt;
  const matDt = inv.maturity_date ? normalizeDateStart(inv.maturity_date) : null;
  const endDt = (matDt && matDt < asOfDay) ? matDt : asOfDay;

  let events = Array.isArray(inv.contributions) ? inv.contributions.filter(e => e && e.date) : [];
  if (events.length === 0) {
    events = [{
      id: 'initial',
      date: startDt.toISOString().split('T')[0],
      type: 'deposit',
      amount: money(inv.principal_or_shares),
      rate: money(inv.rate_or_buyprice || 0)
    }];
  } else {
    events = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  let runningBalance = 0;
  let netPrincipal = 0;
  let currentRate = money(inv.rate_or_buyprice || 0);
  let cursorDate = normalizeDateStart(events[0].date) || startDt;

  events.forEach(ev => {
    const evDate = normalizeDateStart(ev.date) || cursorDate;
    if (evDate > endDt) return;
    if (evDate > cursorDate) {
      const elapsed = Math.max(0, Math.round((evDate - cursorDate) / 864e5));
      runningBalance = growSavingsBalance(runningBalance, netPrincipal, currentRate, elapsed, compounding);
      cursorDate = evDate;
    }
    const amt = Math.max(0, money(ev.amount));
    if (ev.type === 'deposit') {
      netPrincipal += amt;
      runningBalance += amt;
      if (ev.rate !== undefined && ev.rate !== null && !isNaN(parseFloat(ev.rate))) {
        currentRate = money(ev.rate);
      }
    } else if (ev.type === 'withdrawal') {
      netPrincipal = Math.max(0, netPrincipal - amt);
      runningBalance = Math.max(0, runningBalance - amt);
    } else if (ev.type === 'rate_change') {
      currentRate = Math.max(0, money(ev.rate !== undefined ? ev.rate : ev.amount));
    } else if (ev.type === 'sync') {
      runningBalance = amt;
    }
  });

  if (endDt > cursorDate) {
    const tailDays = Math.max(0, Math.round((endDt - cursorDate) / 864e5));
    runningBalance = growSavingsBalance(runningBalance, netPrincipal, currentRate, tailDays, compounding);
  }

  const daysActive = Math.max(0, Math.round((endDt - startDt) / 864e5));
  const accruedInterest = round2(runningBalance - netPrincipal);
  const currentValue = round2(runningBalance);
  const principal = round2(netPrincipal);
  return {
    principal,
    principalGhs: round2(toGhsAmount(principal, currency)),
    currentValue,
    currentValueGhs: round2(toGhsAmount(currentValue, currency)),
    accruedInterest,
    accruedInterestGhs: round2(toGhsAmount(accruedInterest, currency)),
    rate: currentRate,
    currency,
    compounding,
    daysActive
  };
}

function getInvestmentNativeValue(inv) {
  if (!inv) return 0;
  if (inv.type === 'savings_app') {
    return computeSavingsAppMetrics(inv).currentValue;
  }
  if (inv.type === 'stock') {
    return money(inv.principal_or_shares) * money(inv.current_price || inv.rate_or_buyprice);
  }
  const principal = money(inv.principal_or_shares);
  const rate = money(inv.rate_or_buyprice || 0);
  if (!inv.maturity_date) return principal;
  const created = new Date(inv.created_at || Date.now());
  const maturity = new Date(inv.maturity_date);
  const now = new Date();
  const totalDays = Math.max(1, daysBetween(created, maturity));
  const elapsedDays = Math.max(0, Math.min(totalDays, daysBetween(created, now)));
  const interestAtMaturity = principal * (rate / 100) * (totalDays / 365);
  const accrued = interestAtMaturity * (elapsedDays / totalDays);
  return principal + accrued;
}

function getInvestmentValue(inv) {
  if (!inv) return 0;
  const nativeVal = getInvestmentNativeValue(inv);
  return toGhsAmount(nativeVal, inv.currency === 'USD' ? 'USD' : 'GHS');
}

function getInvestmentProgress(inv) {
  if (!inv.maturity_date) return 0;
  const created = new Date(inv.created_at || Date.now());
  const maturity = new Date(inv.maturity_date);
  const now = new Date();
  const total = Math.max(1, daysBetween(created, maturity));
  const elapsed = daysBetween(created, now);
  return Math.max(0, Math.min(100, (elapsed / total) * 100));
}

function getStockPL(inv) {
  const cost = money(inv.principal_or_shares) * money(inv.rate_or_buyprice);
  const current = money(inv.principal_or_shares) * money(inv.current_price || inv.rate_or_buyprice);
  const pl = current - cost;
  const plPct = cost > 0 ? (pl / cost) * 100 : 0;
  return { pl, plPct, cost, current };
}

function checkTargetAlert(inv) {
  if (!inv.target_price || !inv.current_price) return null;
  if (inv.target_type === 'buy' && inv.current_price <= inv.target_price) return 'buy';
  if (inv.target_type === 'sell' && inv.current_price >= inv.target_price) return 'sell';
  return null;
}

// ---- Cloud CRUD Operations (Strict Online, Atomic Rollback) ----
async function updateUsername(newName) {
  if (!requireOnlineOrToast()) return false;
  const trimmed = clampText(newName || '', 60);
  if (!trimmed) {
    toast('Username cannot be empty', 'error');
    return false;
  }
  const btn = document.getElementById('saveUsernameBtn');
  return withBusy('updateUsername', btn, async () => {
    const snap = snapshotSettings();
    try {
      state.settings.username = trimmed;
      await persistProfile();
      updateAuthProfileUI(state.authUser);
      renderAll();
      toast('Username updated', 'success');
      return true;
    } catch (err) {
      restoreSettings(snap);
      toast(`Could not update username: ${err.message}`, 'error');
      return false;
    }
  });
}

async function syncGsePrices() {
  if (!requireOnlineOrToast()) return;
  const syncBtn = document.getElementById('syncGseBtn');
  await withBusy('syncGsePrices', syncBtn, async () => {
    try {
      const remoteCache = await window.AuraCloud.fetchGseStockCache();
      if (remoteCache.length > 0) {
        state.gseCache = remoteCache;
      }

      const timeStr = new Date().toLocaleTimeString('en-GH', { hour: '2-digit', minute: '2-digit' });
      state.pricesAsOf = `${new Date().toLocaleDateString('en-GH')} ${timeStr}`;
      const el = document.getElementById('pricesAsOf');
      if (el) el.textContent = state.pricesAsOf;

      let updatedCount = 0;
      for (const inv of state.investments) {
        if (inv.type === 'stock' && !inv.is_custom) {
          const cached = state.gseCache.find(s =>
            inv.name.toUpperCase().includes(String(s.ticker || '').toUpperCase()) ||
            inv.name.toUpperCase().startsWith(String(s.ticker || '').toUpperCase())
          );
          if (cached && money(cached.price) > 0 && money(cached.price) !== money(inv.current_price)) {
            const nextPrice = round2(cached.price);
            await window.AuraCloud.updateRow('investments', state.authUser.id, inv.id, { current_price: nextPrice });
            inv.current_price = nextPrice;
            updatedCount++;
          }
        }
      }

      computeNetWorthHistory();
      renderAll();

      const picker = document.getElementById('stock-picker') || document.getElementById('inv-stock-select');
      if (picker) {
        const currentVal = picker.value;
        const stockOptions = state.gseCache.map(s =>
          `<option value="${escapeHtml(s.ticker)}">${escapeHtml(s.ticker)} - ${escapeHtml(s.name)} (₵${money(s.price).toFixed(2)})</option>`
        ).join('');
        picker.innerHTML = stockOptions + '<option value="CUSTOM">+ Add Custom / Unlisted Stock</option>';
        picker.value = currentVal;
      }

      if (remoteCache.length === 0) {
        toast('No remote GSE stock cache entries found; using reference prices.', 'info');
      } else {
        toast(`Synced GSE stock prices (${updatedCount} holding${updatedCount === 1 ? '' : 's'} updated)`, 'success');
      }
    } catch (err) {
      toast(`Failed to sync GSE stock prices: ${err.message}`, 'error');
    }
  });
}

async function addExpense(exp, triggerBtn = null) {
  if (!requireOnlineOrToast()) return false;
  const rawSource = exp.source || 'mtn_momo_cash';
  const source = normalizeVaultKey(rawSource);
  const amt = round2(exp.amount);
  if (amt <= 0) {
    toast('Please enter a valid expense amount', 'error');
    return false;
  }

  const acc = getAccountByKey(source);
  const sourceName = getVaultName(source);
  const sourceEl = document.getElementById('expSource');

  if (acc && isLiabilityAccount(acc)) {
    const limit = money(acc.credit_limit || 0);
    const nativeCharge = fromGhsAmount(amt, acc.currency || 'GHS');
    if (limit > 0 && (money(acc.balance) + nativeCharge) > limit) {
      if (!exp.allowOverdraft && !confirm(`Credit limit notice: Charging ${formatNativeAmount(nativeCharge, acc.currency)} to ${sourceName} will exceed its limit of ${formatNativeAmount(limit, acc.currency)}.\n\nProceed anyway?`)) {
        return false;
      }
    }
  } else {
    const currentBalanceGhs = getVaultBalanceInGhs(source);
    if (amt > currentBalanceGhs) {
      const displayBal = acc ? formatNativeAmount(acc.balance, acc.currency) : fmt(currentBalanceGhs);
      toast(`Insufficient Funds: ${sourceName} has only ${displayBal}.`, 'error');
      if (sourceEl) {
        sourceEl.classList.add('input-error');
        sourceEl.addEventListener('change', () => sourceEl.classList.remove('input-error'), { once: true });
      }
      if (!exp.allowOverdraft && !confirm(`Insufficient Funds: ${sourceName} has only ${displayBal}.\n\nWould you like to proceed anyway, or cancel and log a transfer first?`)) {
        return false;
      }
    }
  }

  return withBusy('addExpense', triggerBtn, async () => {
    const snap = snapshotSettings();
    const accSnap = snapshotAccountsState();
    const row = {
      id: uuid(),
      category: clampText(exp.category || 'misc', 50),
      amount: amt,
      notes: clampText(exp.notes || '', 500),
      source,
      expense_date: exp.expense_date || new Date().toISOString().split('T')[0],
      created_at: exp.created_at || new Date().toISOString()
    };

    try {
      const saved = await window.AuraCloud.insertRow('expenses', state.authUser.id, row);
      const updatedAcc = applyCashflowToAccount(source, -amt);
      await persistAccountAndProfile([updatedAcc]);

      if (!state.expenses.some(e => e.id === saved.id)) {
        state.expenses.unshift(saved);
      }
      computeNetWorthHistory();
      populateReportYearOptions();
      renderAll();
      toast('Expense logged', 'success');
      return true;
    } catch (err) {
      restoreSettings(snap);
      restoreAccountsState(accSnap);
      toast(`Failed to log expense: ${err.message}`, 'error');
      return false;
    }
  });
}

async function deleteExpense(id) {
  if (!requireOnlineOrToast()) return;
  const row = state.expenses.find(e => e.id === id);
  if (!row) return;

  const amt = round2(row.amount);
  const sourceKey = row.source || 'mtn_momo_cash';
  const sourceName = getVaultName(sourceKey);
  if (!confirm(`Delete this expense and reverse ${fmt(amt)} on ${sourceName}?`)) return;

  await withBusy(`delExp:${id}`, null, async () => {
    const snap = snapshotSettings();
    const accSnap = snapshotAccountsState();
    try {
      await window.AuraCloud.deleteRow('expenses', state.authUser.id, id);
      const updatedAcc = applyCashflowToAccount(sourceKey, amt);
      await persistAccountAndProfile([updatedAcc]);

      state.expenses = state.expenses.filter(e => e.id !== id);
      computeNetWorthHistory();
      populateReportYearOptions();
      renderAll();
      toast(`Expense deleted (${fmt(amt)} reversed on ${sourceName})`, 'info');
    } catch (err) {
      restoreSettings(snap);
      restoreAccountsState(accSnap);
      toast(`Failed to delete expense: ${err.message}`, 'error');
    }
  });
}

function editExpense(id) {
  const item = state.expenses.find(e => e.id === id);
  if (!item) return;

  const formCard = document.querySelector('.exp-form-card');
  const modal = document.getElementById('txnModal') || formCard;
  if (modal) {
    modal.dataset.editingId = id;
    delete modal.dataset.editingType;
  }

  const amountEl = document.getElementById('expAmount');
  const notesEl = document.getElementById('expNotes');
  const dateEl = document.getElementById('expDate');
  const sourceEl = document.getElementById('expSource');
  const addBtn = document.getElementById('addExpBtn');

  setTxnMode('expense');

  if (amountEl) amountEl.value = item.amount;
  if (notesEl) notesEl.value = item.notes || '';
  if (dateEl) {
    const dVal = item.expense_date || (item.created_at ? item.created_at.split('T')[0] : '');
    dateEl.value = dVal;
  }
  if (sourceEl) {
    const k = normalizeVaultKey(item.source || 'mtn_momo_cash');
    sourceEl.value = k;
    updateExpSourceHint();
  }

  if (item.category) {
    state.selectedCat = item.category;
    renderCategoryPills('expense');
  }

  if (addBtn) addBtn.innerHTML = `${I.check}<span>Update expense</span>`;
  switchView('expenses');
  if (amountEl) amountEl.focus();
}

async function addIncome(inc, triggerBtn = null) {
  if (!requireOnlineOrToast()) return false;
  const dest = normalizeVaultKey(inc.dest || 'mtn_momo_cash');
  const amt = round2(inc.amount);
  if (amt <= 0) {
    toast('Enter a valid income amount', 'error');
    return false;
  }

  return withBusy('addIncome', triggerBtn, async () => {
    const snap = snapshotSettings();
    const accSnap = snapshotAccountsState();
    const row = {
      id: uuid(),
      category: clampText(inc.category || 'salary', 50),
      amount: amt,
      notes: clampText(inc.notes || '', 500),
      dest,
      income_date: inc.income_date || new Date().toISOString().split('T')[0],
      created_at: inc.created_at || new Date().toISOString()
    };

    try {
      const saved = await window.AuraCloud.insertRow('incomes', state.authUser.id, row);
      const updatedAcc = applyCashflowToAccount(dest, amt);
      await persistAccountAndProfile([updatedAcc]);

      if (!state.incomes.some(i => i.id === saved.id)) {
        state.incomes.unshift(saved);
      }

      if (row.category === 'salary') {
        const now = new Date();
        const cycleKey = `${now.getFullYear()}-${now.getMonth() + 1}`;
        const rule = state.settings.payAllocation;
        const ruleIsSet = rule && (rule.tbills > 0 || rule.savings > 0 || rule.momo > 0);
        if (ruleIsSet && state.settings.lastPayAllocationCycle !== cycleKey) {
          setTimeout(() => openPayAllocationModal(amt, cycleKey), 350);
        }
      }

      computeNetWorthHistory();
      populateReportYearOptions();
      loadSettingsUI();
      renderAll();
      toast('Income entry logged!', 'success');
      return true;
    } catch (err) {
      restoreSettings(snap);
      restoreAccountsState(accSnap);
      toast(`Failed to log income: ${err.message}`, 'error');
      return false;
    }
  });
}

async function deleteIncome(id) {
  if (!requireOnlineOrToast()) return;
  const row = state.incomes.find(i => i.id === id);
  if (!row) return;

  const amt = round2(row.amount);
  const destKey = row.dest || 'bank_cash';
  const destName = getVaultName(destKey);
  if (!confirm(`Delete this income entry and reverse ${fmt(amt)} on ${destName}?`)) return;

  await withBusy(`delInc:${id}`, null, async () => {
    const snap = snapshotSettings();
    const accSnap = snapshotAccountsState();
    try {
      await window.AuraCloud.deleteRow('incomes', state.authUser.id, id);
      const updatedAcc = applyCashflowToAccount(destKey, -amt);
      await persistAccountAndProfile([updatedAcc]);

      state.incomes = state.incomes.filter(i => i.id !== id);
      computeNetWorthHistory();
      populateReportYearOptions();
      loadSettingsUI();
      renderAll();
      toast('Income entry removed', 'info');
    } catch (err) {
      restoreSettings(snap);
      restoreAccountsState(accSnap);
      toast(`Failed to remove income: ${err.message}`, 'error');
    }
  });
}

function editIncome(id) {
  const item = state.incomes.find(i => i.id === id);
  if (!item) return;

  const formCard = document.querySelector('.exp-form-card');
  const modal = document.getElementById('txnModal') || formCard;
  if (modal) {
    modal.dataset.editingId = id;
    modal.dataset.editingType = 'income';
  }

  const amountEl = document.getElementById('expAmount');
  const notesEl = document.getElementById('expNotes');
  const dateEl = document.getElementById('expDate');
  const sourceEl = document.getElementById('expSource');
  const addBtn = document.getElementById('addExpBtn');

  setTxnMode('income');

  if (amountEl) amountEl.value = item.amount;
  if (notesEl) notesEl.value = item.notes || '';
  if (dateEl) {
    const dVal = item.income_date || (item.created_at ? item.created_at.split('T')[0] : '');
    dateEl.value = dVal;
  }
  if (sourceEl) {
    sourceEl.value = normalizeVaultKey(item.dest || 'mtn_momo_cash');
    updateExpSourceHint();
  }

  if (item.category) {
    state.selectedCat = item.category;
    renderCategoryPills('income');
  }

  if (addBtn) addBtn.innerHTML = `${I.check}<span>Update income entry</span>`;
  switchView('expenses');
  if (amountEl) amountEl.focus();
}

function renderCategoryPills(mode = state.txnMode || 'expense') {
  const catPills = document.getElementById('catPills');
  if (!catPills) return;
  const list = mode === 'income' ? getIncomeCategories() : getExpenseCategories();
  if (!list.some(c => c.key === state.selectedCat)) {
    state.selectedCat = list[0] ? list[0].key : (mode === 'income' ? 'salary' : 'food');
  }
  catPills.innerHTML = list.map(cat => {
    const isActive = state.selectedCat === cat.key;
    const dotHtml = cat.isCustom
      ? `<span class="cat-pill-dot" style="background:${escapeHtml(cat.color || 'var(--primary)')};"></span>`
      : '';
    return `<button type="button" class="cat-pill${isActive ? ' active' : ''}" aria-pressed="${isActive ? 'true' : 'false'}" data-cat="${escapeHtml(cat.key)}">${dotHtml}${escapeHtml(cat.label)}</button>`;
  }).join('') + `<button type="button" class="cat-pill cat-pill-add" data-action="open-custom-category">+ Custom</button>`;
}

function renderQuickPresets(mode = state.txnMode || 'expense') {
  const presetRow = document.getElementById('quickPresetRow');
  if (!presetRow) return;
  const presets = getQuickPresets(mode);
  presetRow.innerHTML = presets.map(p => `
    <button class="quick-preset-btn" type="button" data-amount="${escapeHtml(String(p.amount))}" data-cat="${escapeHtml(p.category)}" data-notes="${escapeHtml(p.notes || '')}">${escapeHtml(p.label)}</button>
  `).join('');
}

function prefillPreset(amount, category, notes) {
  const amountEl = document.getElementById('expAmount');
  const notesEl = document.getElementById('expNotes');

  if (amountEl) {
    amountEl.value = amount;
    amountEl.focus();
  }
  if (notesEl && notes) {
    notesEl.value = notes;
  }

  state.selectedCat = category;
  renderCategoryPills(state.txnMode || 'expense');

  const meta = getCategoryMeta(category, state.txnMode || 'expense');
  toast(`Preset loaded: GH₵${amount} (${meta.label})`, 'info');
}

function setTxnMode(mode) {
  state.txnMode = mode;
  const segControl = document.getElementById('txnSegmentControl');
  const formCard = document.querySelector('.exp-form-card');
  const segExpBtn = document.getElementById('segExpenseBtn');
  const segIncBtn = document.getElementById('segIncomeBtn');
  const amountLabel = document.getElementById('amountLabel');
  const sourceLabel = document.getElementById('sourceLabel');
  const addBtn = document.getElementById('addExpBtn');

  if (segControl) segControl.setAttribute('data-mode', mode);
  if (formCard) formCard.setAttribute('data-mode', mode);
  if (segExpBtn) {
    segExpBtn.classList.toggle('active', mode === 'expense');
    segExpBtn.setAttribute('aria-pressed', mode === 'expense' ? 'true' : 'false');
  }
  if (segIncBtn) {
    segIncBtn.classList.toggle('active', mode === 'income');
    segIncBtn.setAttribute('aria-pressed', mode === 'income' ? 'true' : 'false');
  }

  if (mode === 'income') {
    if (amountLabel) amountLabel.textContent = 'Income amount (GH₵)';
    if (sourceLabel) sourceLabel.textContent = 'Destination account';
    if (addBtn) {
      addBtn.innerHTML = `${I.plus}<span>Save income</span>`;
      addBtn.style.background = '';
      addBtn.style.color = '';
    }
    state.selectedCat = 'salary';
  } else {
    if (amountLabel) amountLabel.textContent = 'Expense amount (GH₵)';
    if (sourceLabel) sourceLabel.textContent = 'Payment source';
    if (addBtn) {
      addBtn.innerHTML = `${I.plus}<span>Add expense</span>`;
      addBtn.style.background = '';
      addBtn.style.color = '';
    }
    state.selectedCat = 'food';
  }

  renderCategoryPills(mode);
  renderQuickPresets(mode);
  updateExpSourceHint();
}

function updateExpSourceHint() {
  const sourceEl = document.getElementById('expSource');
  const hintEl = document.getElementById('expSourceHint');
  if (!sourceEl || !hintEl) return;
  const acc = getAccountByKey(sourceEl.value);
  if (!acc) {
    hintEl.textContent = '';
    return;
  }
  const cur = acc.currency || 'GHS';
  if (isLiabilityAccount(acc)) {
    const owed = formatNativeAmount(acc.balance, cur);
    const limitTxt = acc.credit_limit ? ` · Limit ${formatNativeAmount(acc.credit_limit, cur)}` : '';
    hintEl.textContent = `${ACCOUNT_TYPE_LABELS[acc.account_type] || 'Liability'} · Current balance owed: ${owed}${limitTxt}`;
  } else if (cur === 'USD') {
    hintEl.textContent = `Balance: ${formatNativeAmount(acc.balance, 'USD')} (${fmtGhs(getAccountBalanceInGhs(acc))}) · GH₵ entry auto-converts to US$`;
  } else {
    hintEl.textContent = `Available balance: ${formatNativeAmount(acc.balance, 'GHS')}`;
  }
}

// ---- Custom Categories & Presets Modals ----
function openCategoryModal(modeOverride = null) {
  const modal = document.getElementById('categoryModalOverlay');
  if (!modal) return;
  const modeEl = document.getElementById('catModeInput');
  const labelEl = document.getElementById('catLabelInput');
  const editEl = document.getElementById('catEditKey');
  const titleEl = document.getElementById('categoryModalTitle');
  if (editEl) editEl.value = '';
  if (modeEl) modeEl.value = modeOverride || state.txnMode || 'expense';
  if (labelEl) labelEl.value = '';
  if (titleEl) titleEl.textContent = 'Add custom category';
  modal.classList.add('active');
}

function closeCategoryModal() {
  const modal = document.getElementById('categoryModalOverlay');
  if (modal) modal.classList.remove('active');
}

async function saveCustomCategory() {
  if (!requireOnlineOrToast()) return;
  const mode = document.getElementById('catModeInput')?.value === 'income' ? 'income' : 'expense';
  const label = clampText(document.getElementById('catLabelInput')?.value || '', 36);
  const color = clampText(document.getElementById('catColorInput')?.value || '#0B6B4F', 30);
  const btn = document.getElementById('saveCategoryBtn');

  if (!label) {
    toast('Enter a category name', 'error');
    return;
  }

  const slugBase = label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'custom';
  const key = `cust_${slugBase}_${Date.now().toString(36).slice(-4)}`;

  await withBusy('saveCustomCategory', btn, async () => {
    const snap = snapshotSettings();
    try {
      const nextList = [...(state.settings.customCategories || []), { key, label, mode, color, bg: 'rgba(11, 107, 79, 0.14)' }];
      state.settings.customCategories = nextList;
      await persistProfile();
      if (state.txnMode === mode) {
        state.selectedCat = key;
      }
      renderCategoryPills(state.txnMode || 'expense');
      renderSettingsCustomItems();
      renderReports(parseInt(document.getElementById('reportYearSelect')?.value, 10) || new Date().getFullYear());
      closeCategoryModal();
      toast(`Category "${label}" saved`, 'success');
    } catch (err) {
      restoreSettings(snap);
      toast(`Failed to save category: ${err.message}`, 'error');
    }
  });
}

async function deleteCustomCategory(key) {
  if (!requireOnlineOrToast()) return;
  const target = (state.settings.customCategories || []).find(c => c.key === key);
  if (!target) return;
  if (!confirm(`Remove custom category "${target.label}"? Historical transactions will still keep its label.`)) return;

  await withBusy(`delCat:${key}`, null, async () => {
    const snap = snapshotSettings();
    try {
      state.settings.customCategories = (state.settings.customCategories || []).filter(c => c.key !== key);
      await persistProfile();
      renderCategoryPills(state.txnMode || 'expense');
      renderSettingsCustomItems();
      renderReports(parseInt(document.getElementById('reportYearSelect')?.value, 10) || new Date().getFullYear());
      toast(`Removed "${target.label}"`, 'info');
    } catch (err) {
      restoreSettings(snap);
      toast(`Failed to remove category: ${err.message}`, 'error');
    }
  });
}

function populatePresetCategoryOptions() {
  const modeEl = document.getElementById('presetModeInput');
  const catEl = document.getElementById('presetCategoryInput');
  if (!modeEl || !catEl) return;
  const mode = modeEl.value === 'income' ? 'income' : 'expense';
  const cats = mode === 'income' ? getIncomeCategories() : getExpenseCategories();
  catEl.innerHTML = cats.map(c => `<option value="${escapeHtml(c.key)}">${escapeHtml(c.label)}</option>`).join('');
  if (cats.some(c => c.key === state.selectedCat)) {
    catEl.value = state.selectedCat;
  }
}

function openPresetModal() {
  const modal = document.getElementById('presetModalOverlay');
  if (!modal) return;
  const mode = state.txnMode || 'expense';
  const modeEl = document.getElementById('presetModeInput');
  const amtEl = document.getElementById('presetAmountInput');
  const notesEl = document.getElementById('presetNotesInput');
  const labelEl = document.getElementById('presetLabelInput');

  const formAmt = parseNum(document.getElementById('expAmount')?.value || 0);
  const formNotes = clampText(document.getElementById('expNotes')?.value || '', 120);

  if (modeEl) modeEl.value = mode;
  populatePresetCategoryOptions();
  if (amtEl) amtEl.value = formAmt > 0 ? formAmt : '';
  if (notesEl) notesEl.value = formNotes;
  if (labelEl) {
    const meta = getCategoryMeta(state.selectedCat, mode);
    if (formAmt > 0 && formNotes) {
      labelEl.value = `+ GH₵${formAmt} ${formNotes.slice(0, 18)}`;
    } else if (formAmt > 0) {
      labelEl.value = `+ GH₵${formAmt} ${meta.label}`;
    } else {
      labelEl.value = '';
    }
  }
  modal.classList.add('active');
}

function closePresetModal() {
  const modal = document.getElementById('presetModalOverlay');
  if (modal) modal.classList.remove('active');
}

async function saveCustomPreset() {
  if (!requireOnlineOrToast()) return;
  const mode = document.getElementById('presetModeInput')?.value === 'income' ? 'income' : 'expense';
  const label = clampText(document.getElementById('presetLabelInput')?.value || '', 50);
  const amount = round2(parseNum(document.getElementById('presetAmountInput')?.value || 0));
  const category = clampText(document.getElementById('presetCategoryInput')?.value || 'misc', 50);
  const notes = clampText(document.getElementById('presetNotesInput')?.value || '', 120);
  const btn = document.getElementById('savePresetBtn');

  if (!label || amount <= 0) {
    toast('Enter a label and valid amount for your preset', 'error');
    return;
  }

  await withBusy('saveCustomPreset', btn, async () => {
    const snap = snapshotSettings();
    try {
      const preset = {
        id: `pst_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        mode,
        label,
        amount,
        category,
        notes
      };
      state.settings.customPresets = [...(state.settings.customPresets || []), preset];
      await persistProfile();
      renderQuickPresets(state.txnMode || 'expense');
      renderSettingsCustomItems();
      closePresetModal();
      toast(`Quick preset "${label}" saved`, 'success');
    } catch (err) {
      restoreSettings(snap);
      toast(`Failed to save preset: ${err.message}`, 'error');
    }
  });
}

async function deleteCustomPreset(id) {
  if (!requireOnlineOrToast()) return;
  const target = (state.settings.customPresets || []).find(p => p.id === id);
  if (!target) return;

  await withBusy(`delPreset:${id}`, null, async () => {
    const snap = snapshotSettings();
    try {
      state.settings.customPresets = (state.settings.customPresets || []).filter(p => p.id !== id);
      await persistProfile();
      renderQuickPresets(state.txnMode || 'expense');
      renderSettingsCustomItems();
      toast(`Removed preset "${target.label}"`, 'info');
    } catch (err) {
      restoreSettings(snap);
      toast(`Failed to remove preset: ${err.message}`, 'error');
    }
  });
}

function renderSettingsCustomItems() {
  const catWrap = document.getElementById('customCategoriesList');
  const presetWrap = document.getElementById('customPresetsList');
  if (catWrap) {
    const cats = state.settings.customCategories || [];
    if (cats.length === 0) {
      catWrap.innerHTML = '<div class="empty-state-inline">No custom categories added yet.</div>';
    } else {
      catWrap.innerHTML = cats.map(c => `
        <span class="custom-chip">
          <span class="cat-pill-dot" style="background:${escapeHtml(c.color || 'var(--primary)')};"></span>
          <span>${escapeHtml(c.label)}</span>
          <span class="custom-chip-meta">${escapeHtml(c.mode)}</span>
          <button type="button" class="custom-chip-del" data-action="delete-custom-category" data-id="${escapeHtml(c.key)}" aria-label="Remove ${escapeHtml(c.label)}">${I.x}</button>
        </span>
      `).join('');
    }
  }
  if (presetWrap) {
    const presets = state.settings.customPresets || [];
    if (presets.length === 0) {
      presetWrap.innerHTML = '<div class="empty-state-inline">No custom quick presets yet. Use "+ Save as preset" on Transactions.</div>';
    } else {
      presetWrap.innerHTML = presets.map(p => `
        <span class="custom-chip">
          <span>${escapeHtml(p.label)}</span>
          <span class="custom-chip-meta">${escapeHtml(fmtGhs(p.amount))} · ${escapeHtml(p.mode)}</span>
          <button type="button" class="custom-chip-del" data-action="delete-custom-preset" data-id="${escapeHtml(p.id)}" aria-label="Remove ${escapeHtml(p.label)}">${I.x}</button>
        </span>
      `).join('');
    }
  }
}

// ---- Account Dropdown Population & Preview Helpers ----
function buildAccountOptionsHtml(includeLiabilities = true, blankLabel = null) {
  const active = getActiveAccounts().length > 0 ? getActiveAccounts() : synthesizeAccountsFromSettings();
  const assets = active.filter(a => !isLiabilityAccount(a));
  const liabilities = includeLiabilities ? active.filter(a => isLiabilityAccount(a)) : [];

  const renderOpt = (a) => {
    const k = escapeHtml(getAccountKey(a));
    const curTag = a.currency === 'USD' ? ' [US$]' : '';
    const typeTag = isLiabilityAccount(a) ? ` (${ACCOUNT_TYPE_LABELS[a.account_type] || a.account_type})` : '';
    return `<option value="${k}">${escapeHtml(a.name)}${escapeHtml(curTag)}${escapeHtml(typeTag)}</option>`;
  };

  let html = blankLabel ? `<option value="">${escapeHtml(blankLabel)}</option>` : '';
  if (liabilities.length > 0) {
    html += `<optgroup label="Cash &amp; wallets">${assets.map(renderOpt).join('')}</optgroup>`;
    html += `<optgroup label="Credit cards &amp; loans">${liabilities.map(renderOpt).join('')}</optgroup>`;
  } else {
    html += assets.map(renderOpt).join('');
  }
  return html;
}

function populateAccountSelects() {
  const active = getActiveAccounts().length > 0 ? getActiveAccounts() : synthesizeAccountsFromSettings();
  const keys = new Set(active.map(a => getAccountKey(a)));
  const firstAsset = getAccountKey(active.find(a => !isLiabilityAccount(a)) || active[0]);
  const secondAsset = getAccountKey(active.filter(a => !isLiabilityAccount(a))[1] || active.find(a => !isLiabilityAccount(a)) || active[0]);

  const syncSelect = (id, html, preferredFallback) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prev = el.value;
    const prevNorm = prev ? normalizeVaultKey(prev) : '';
    el.innerHTML = html;
    if (prev && keys.has(prev)) el.value = prev;
    else if (prevNorm && keys.has(prevNorm)) el.value = prevNorm;
    else if (preferredFallback && keys.has(preferredFallback)) el.value = preferredFallback;
  };

  syncSelect('expSource', buildAccountOptionsHtml(true), keys.has('mtn_momo_cash') ? 'mtn_momo_cash' : firstAsset);
  syncSelect('quickTransferFrom', buildAccountOptionsHtml(true), keys.has('bank_cash') ? 'bank_cash' : firstAsset);
  syncSelect('quickTransferTo', buildAccountOptionsHtml(true), keys.has('mtn_momo_cash') ? 'mtn_momo_cash' : secondAsset);
  syncSelect('trfFromAccount', buildAccountOptionsHtml(true), keys.has('bank_cash') ? 'bank_cash' : firstAsset);
  syncSelect('trfToAccount', buildAccountOptionsHtml(true), keys.has('mtn_momo_cash') ? 'mtn_momo_cash' : secondAsset);
  syncSelect('saLinkAccount', buildAccountOptionsHtml(false, 'Track inside portfolio only (do not change cash vaults)'), '');

  updateExpSourceHint();
  updateQuickTransferPreview();
  updateTransferModalPreview();
}

// ---- Internal Transfer System ----
async function executeTransfer(fromAccRaw, toAccRaw, amt, notes = '', feeAmt = 0, triggerBtn = null) {
  if (!requireOnlineOrToast()) return false;
  const fromAcc = normalizeVaultKey(fromAccRaw);
  const toAcc = normalizeVaultKey(toAccRaw);
  const amount = round2(amt);
  const fee = round2(Math.max(0, money(feeAmt)));
  const totalDeduction = round2(amount + fee);

  if (amount <= 0) { toast('Enter a valid transfer amount', 'error'); return false; }
  if (fromAcc === toAcc) { toast('From and To accounts must be different', 'error'); return false; }

  const fromObj = getAccountByKey(fromAcc);
  const toObj = getAccountByKey(toAcc);
  const fromCur = fromObj ? (fromObj.currency || 'GHS') : (fromAcc === 'usd_home_cash' ? 'USD' : 'GHS');
  const toCur = toObj ? (toObj.currency || 'GHS') : (toAcc === 'usd_home_cash' ? 'USD' : 'GHS');

  const sourceBalance = getVaultBalance(fromAcc);
  const fromName = getVaultName(fromAcc);
  const toName = getVaultName(toAcc);

  if (!(fromObj && isLiabilityAccount(fromObj)) && totalDeduction > sourceBalance) {
    if (!confirm(`Insufficient Funds: ${fromName} has only ${formatNativeAmount(sourceBalance, fromCur)}, but this transfer requires ${formatNativeAmount(totalDeduction, fromCur)}.\n\nProceed anyway?`)) {
      return false;
    }
  }

  const amtGhs = toGhsAmount(amount, fromCur);
  const feeGhs = round2(toGhsAmount(fee, fromCur));
  const toCreditNative = fromCur === toCur ? amount : round2(fromGhsAmount(amtGhs, toCur));

  return withBusy('executeTransfer', triggerBtn, async () => {
    const snap = snapshotSettings();
    const accSnap = snapshotAccountsState();
    const convSuffix = fromCur !== toCur ? ` [${formatNativeAmount(amount, fromCur)} → ${formatNativeAmount(toCreditNative, toCur)}]` : '';
    const finalNotes = clampText(`${notes || ''}${convSuffix}`.trim(), 500);

    const trf = {
      id: uuid(),
      from_account: fromAcc,
      to_account: toAcc,
      amount,
      fee,
      notes: finalNotes,
      created_at: new Date().toISOString()
    };

    try {
      const savedTrf = await window.AuraCloud.insertRow('transfers', state.authUser.id, trf);
      let savedFeeExp = null;

      if (fee > 0) {
        const feeExp = {
          id: uuid(),
          category: 'bills',
          amount: feeGhs > 0 ? feeGhs : fee,
          notes: `Transfer Fee / E-Levy (${fromName} ➔ ${toName})`,
          source: fromAcc,
          expense_date: new Date().toISOString().split('T')[0],
          created_at: new Date().toISOString()
        };
        savedFeeExp = await window.AuraCloud.insertRow('expenses', state.authUser.id, feeExp);
      }

      const fromDelta = (fromObj && isLiabilityAccount(fromObj)) ? totalDeduction : -totalDeduction;
      const toDelta = (toObj && isLiabilityAccount(toObj)) ? -toCreditNative : toCreditNative;
      const updatedFrom = adjustVault(fromAcc, fromDelta);
      const updatedTo = adjustVault(toAcc, toDelta);
      await persistAccountAndProfile([updatedFrom, updatedTo]);

      if (!state.transfers.some(t => t.id === savedTrf.id)) {
        state.transfers.unshift(savedTrf);
      }
      if (savedFeeExp && !state.expenses.some(e => e.id === savedFeeExp.id)) {
        state.expenses.unshift(savedFeeExp);
      }

      computeNetWorthHistory();
      renderAll();
      toast(`Transferred ${formatNativeAmount(amount, fromCur)}${fee > 0 ? ` (+${formatNativeAmount(fee, fromCur)} fee)` : ''} (${fromName} ➔ ${toName})`, 'success');
      return true;
    } catch (err) {
      restoreSettings(snap);
      restoreAccountsState(accSnap);
      toast(`Transfer failed: ${err.message}`, 'error');
      return false;
    }
  });
}

function updateQuickTransferPreview() {
  const fromEl = document.getElementById('quickTransferFrom');
  const toEl = document.getElementById('quickTransferTo');
  const amtEl = document.getElementById('quickTransferAmt');
  const amtLbl = document.getElementById('quickTransferAmtLabel');
  const hintEl = document.getElementById('quickTransferConversionHint');

  const fromKey = normalizeVaultKey(fromEl ? fromEl.value : 'bank_cash');
  const toKey = normalizeVaultKey(toEl ? toEl.value : 'mtn_momo_cash');
  const fromObj = getAccountByKey(fromKey);
  const toObj = getAccountByKey(toKey);
  const fromCur = fromObj ? (fromObj.currency || 'GHS') : (fromKey === 'usd_home_cash' ? 'USD' : 'GHS');
  const toCur = toObj ? (toObj.currency || 'GHS') : (toKey === 'usd_home_cash' ? 'USD' : 'GHS');

  const fromLbl = document.getElementById('quickTransferFromLabel');
  const toLbl = document.getElementById('quickTransferToLabel');
  const qBank = document.getElementById('quickTransferBankVal');
  const qMomo = document.getElementById('quickTransferMomoVal');

  if (fromLbl) fromLbl.textContent = getVaultName(fromKey);
  if (toLbl) toLbl.textContent = getVaultName(toKey);
  if (qBank) qBank.textContent = formatNativeAmount(getVaultBalance(fromKey), fromCur);
  if (qMomo) qMomo.textContent = formatNativeAmount(getVaultBalance(toKey), toCur);
  if (amtLbl) amtLbl.textContent = `Amount (${fromCur === 'USD' ? 'US$' : 'GH₵'})`;

  if (hintEl) {
    const rawAmt = parseNum(amtEl ? amtEl.value : 0);
    if (toObj && isLiabilityAccount(toObj)) {
      hintEl.textContent = `Repaying ${toObj.name} reduces amount owed.`;
    } else if (fromCur !== toCur && rawAmt > 0) {
      const converted = fromGhsAmount(toGhsAmount(rawAmt, fromCur), toCur);
      hintEl.textContent = `${formatNativeAmount(rawAmt, fromCur)} → ${formatNativeAmount(converted, toCur)} at rate ${getUsdConversionRate()}`;
    } else if (fromCur !== toCur) {
      hintEl.textContent = `Cross-currency transfer (${fromCur} → ${toCur}) converts automatically at rate ${getUsdConversionRate()}.`;
    } else {
      hintEl.textContent = '';
    }
  }
}

function updateTransferModalPreview() {
  const fromEl = document.getElementById('trfFromAccount');
  const toEl = document.getElementById('trfToAccount');
  const amtEl = document.getElementById('trfAmount');
  const lblEl = document.getElementById('trfAmountLabel');
  const previewEl = document.getElementById('trfConversionPreview');
  if (!fromEl || !toEl) return;

  const fromObj = getAccountByKey(fromEl.value);
  const toObj = getAccountByKey(toEl.value);
  const fromCur = fromObj ? (fromObj.currency || 'GHS') : 'GHS';
  const toCur = toObj ? (toObj.currency || 'GHS') : 'GHS';
  const rawAmt = parseNum(amtEl ? amtEl.value : 0);

  if (lblEl) lblEl.textContent = `Transfer amount (${fromCur === 'USD' ? 'US$' : 'GH₵'})`;
  if (!previewEl) return;

  const parts = [];
  if (fromCur !== toCur) {
    if (rawAmt > 0) {
      const converted = fromGhsAmount(toGhsAmount(rawAmt, fromCur), toCur);
      parts.push(`Recipient receives ${formatNativeAmount(converted, toCur)} (rate ${getUsdConversionRate()})`);
    } else {
      parts.push(`Converts automatically (${fromCur} → ${toCur})`);
    }
  }
  if (toObj && isLiabilityAccount(toObj)) {
    parts.push(`Applies as repayment toward ${toObj.name}`);
  }
  previewEl.textContent = parts.join(' · ');
}

async function executeQuickBankToMomo() {
  const el = document.getElementById('quickTransferAmt');
  const btn = document.getElementById('quickBankToMomoBtn');
  const fromEl = document.getElementById('quickTransferFrom');
  const toEl = document.getElementById('quickTransferTo');
  const fromAcc = fromEl ? fromEl.value : 'bank_cash';
  const toAcc = toEl ? toEl.value : 'mtn_momo_cash';
  const amt = parseFloat(el ? el.value : 0);
  if (!amt || amt <= 0) { toast('Enter a valid transfer amount', 'error'); return; }
  const note = `Quick Transfer: ${getVaultName(fromAcc)} to ${getVaultName(toAcc)}`;
  const ok = await executeTransfer(fromAcc, toAcc, amt, note, 0, btn);
  if (ok && el) {
    el.value = '';
    updateQuickTransferPreview();
  }
}

function openTransferModal() {
  populateAccountSelects();
  updateTransferModalPreview();
  const modal = document.getElementById('transferModalOverlay');
  if (modal) modal.classList.add('active');
}

function openPayLiabilityModal(accId) {
  populateAccountSelects();
  const toEl = document.getElementById('trfToAccount');
  const fromEl = document.getElementById('trfFromAccount');
  const amtEl = document.getElementById('trfAmount');
  const acc = getAccountByKey(accId);
  if (toEl && acc) toEl.value = getAccountKey(acc);
  if (fromEl && fromEl.value === toEl?.value) {
    const firstAsset = getAssetAccounts()[0];
    if (firstAsset) fromEl.value = getAccountKey(firstAsset);
  }
  if (amtEl && acc && money(acc.balance) > 0) {
    const fromObj = fromEl ? getAccountByKey(fromEl.value) : null;
    const fromCur = fromObj ? (fromObj.currency || 'GHS') : 'GHS';
    const owedInFromCur = round2(fromGhsAmount(toGhsAmount(acc.balance, acc.currency || 'GHS'), fromCur));
    amtEl.value = owedInFromCur > 0 ? owedInFromCur : '';
  }
  updateTransferModalPreview();
  const modal = document.getElementById('transferModalOverlay');
  if (modal) modal.classList.add('active');
}

function closeTransferModal() {
  const modal = document.getElementById('transferModalOverlay');
  if (modal) modal.classList.remove('active');
}

async function executeTransferModal() {
  const fromAcc = document.getElementById('trfFromAccount').value;
  const toAcc = document.getElementById('trfToAccount').value;
  const amount = parseFloat(document.getElementById('trfAmount').value);
  const notes = document.getElementById('trfNotes').value.trim();

  const includeFee = document.getElementById('trfFeeToggle')?.checked || false;
  const feeInputVal = parseFloat(document.getElementById('trfFeeAmount')?.value);
  const fee = includeFee ? (isNaN(feeInputVal) ? calculateDefaultFee(amount) : feeInputVal) : 0;
  const btn = document.getElementById('executeTransferBtn');

  const ok = await executeTransfer(fromAcc, toAcc, amount, notes, fee, btn);
  if (ok) {
    document.getElementById('trfAmount').value = '';
    document.getElementById('trfNotes').value = '';
    if (document.getElementById('trfFeeToggle')) document.getElementById('trfFeeToggle').checked = false;
    if (document.getElementById('trfFeeContainer')) document.getElementById('trfFeeContainer').style.display = 'none';
    closeTransferModal();
  }
}

async function deleteTransfer(id) {
  if (!requireOnlineOrToast()) return;
  const removed = (state.transfers || []).find(t => t.id === id);
  if (!removed) return;

  const amt = round2(removed.amount);
  const fromObj = getAccountByKey(removed.from_account);
  const toObj = getAccountByKey(removed.to_account);
  const fromCur = fromObj ? (fromObj.currency || 'GHS') : (removed.from_account === 'usd_home_cash' ? 'USD' : 'GHS');
  const toCur = toObj ? (toObj.currency || 'GHS') : (removed.to_account === 'usd_home_cash' ? 'USD' : 'GHS');
  const toCreditNative = fromCur === toCur ? amt : round2(fromGhsAmount(toGhsAmount(amt, fromCur), toCur));

  const fromName = getVaultName(removed.from_account);
  const toName = getVaultName(removed.to_account);
  if (!confirm(`Delete this transfer and reverse ${formatNativeAmount(amt, fromCur)} between ${toName} and ${fromName}?`)) return;

  await withBusy(`delTrf:${id}`, null, async () => {
    const snap = snapshotSettings();
    const accSnap = snapshotAccountsState();
    try {
      await window.AuraCloud.deleteRow('transfers', state.authUser.id, id);
      const fromDelta = (fromObj && isLiabilityAccount(fromObj)) ? -amt : amt;
      const toDelta = (toObj && isLiabilityAccount(toObj)) ? toCreditNative : -toCreditNative;
      const updatedTo = adjustVault(removed.to_account, toDelta);
      const updatedFrom = adjustVault(removed.from_account, fromDelta);
      await persistAccountAndProfile([updatedTo, updatedFrom]);

      state.transfers = (state.transfers || []).filter(t => t.id !== id);
      computeNetWorthHistory();
      renderAll();
      toast('Transfer deleted and account balances reversed', 'info');
    } catch (err) {
      restoreSettings(snap);
      restoreAccountsState(accSnap);
      toast(`Failed to delete transfer: ${err.message}`, 'error');
    }
  });
}

// ---- Add / Edit Account & Edit Balance Modals ----
function openEditBalanceModal(accType) {
  const modal = document.getElementById('editBalanceModalOverlay');
  const title = document.getElementById('editBalanceModalTitle');
  const labelEl = document.getElementById('editBalanceLabel');
  const typeInput = document.getElementById('editBalanceAccountType');
  const valInput = document.getElementById('editBalanceInput');
  const key = normalizeVaultKey(accType);
  const acc = getAccountByKey(key);
  const cur = acc ? (acc.currency || 'GHS') : (key === 'usd_home_cash' ? 'USD' : 'GHS');
  const curLabel = cur === 'USD' ? 'US$' : 'GH₵';

  if (title) title.textContent = `Edit ${getVaultName(key)} balance`;
  if (labelEl) {
    labelEl.textContent = acc && isLiabilityAccount(acc)
      ? `Current balance owed (${curLabel})`
      : `New balance amount (${curLabel})`;
  }
  if (typeInput) typeInput.value = key;
  if (valInput) valInput.value = getVaultBalance(key);
  if (modal) modal.classList.add('active');
}

function closeEditBalanceModal() {
  const modal = document.getElementById('editBalanceModalOverlay');
  if (modal) modal.classList.remove('active');
}

async function saveAccountBalanceModal() {
  if (!requireOnlineOrToast()) return;
  const key = normalizeVaultKey(document.getElementById('editBalanceAccountType').value);
  const val = round2(Math.max(0, parseNum(document.getElementById('editBalanceInput').value)));
  const btn = document.getElementById('saveBalanceBtn');

  await withBusy('saveBalance', btn, async () => {
    const snap = snapshotSettings();
    const accSnap = snapshotAccountsState();
    try {
      const acc = getAccountByKey(key);
      if (acc) {
        acc.balance = val;
        syncLegacySettingsFromAccounts();
        await persistAccountAndProfile([acc]);
      } else {
        if (key === 'bank_cash') {
          state.settings.bankCash = val;
          state.settings.cashBalance = val;
        } else if (key === 'mtn_momo_cash') state.settings.mtnMomoCash = val;
        else if (key === 'telecel_cash') state.settings.telecelCash = val;
        else if (key === 'at_money_cash') state.settings.atMoneyCash = val;
        else if (key === 'home_cash') state.settings.homeCash = val;
        else if (key === 'usd_home_cash') state.settings.usdHomeCash = val;
        await persistProfile();
      }

      computeNetWorthHistory();
      renderAll();
      closeEditBalanceModal();
      toast('Account balance updated', 'success');
    } catch (err) {
      restoreSettings(snap);
      restoreAccountsState(accSnap);
      toast(`Failed to update balance: ${err.message}`, 'error');
    }
  });
}

function onAccountTypeChange() {
  const typeEl = document.getElementById('accTypeInput');
  const liabGroup = document.getElementById('accLiabilityFields');
  const limitGroup = document.getElementById('accCreditLimitGroup');
  const balLabel = document.getElementById('accBalanceLabel');
  if (!typeEl) return;
  const t = typeEl.value;
  const isLiab = t === 'credit_card' || t === 'loan';
  if (liabGroup) liabGroup.style.display = isLiab ? '' : 'none';
  if (limitGroup) limitGroup.style.display = t === 'credit_card' ? '' : 'none';
  if (balLabel) balLabel.textContent = isLiab ? 'Current balance owed' : 'Current balance';
}

function openAccountModal(accountId = null, defaultType = 'bank') {
  const modal = document.getElementById('accountModalOverlay');
  if (!modal) return;
  const editEl = document.getElementById('accEditId');
  const titleEl = document.getElementById('accountModalTitle');
  const typeEl = document.getElementById('accTypeInput');
  const curEl = document.getElementById('accCurrencyInput');
  const nameEl = document.getElementById('accNameInput');
  const provEl = document.getElementById('accProviderInput');
  const balEl = document.getElementById('accBalanceInput');
  const limitEl = document.getElementById('accCreditLimitInput');
  const aprEl = document.getElementById('accAprInput');
  const notesEl = document.getElementById('accNotesInput');
  const archBtn = document.getElementById('archiveAccountBtn');

  const acc = accountId ? (state.accounts || []).find(a => a.id === accountId) : null;
  if (acc) {
    if (editEl) editEl.value = acc.id;
    if (titleEl) titleEl.textContent = `Edit ${acc.name}`;
    if (typeEl) typeEl.value = acc.account_type || 'bank';
    if (curEl) curEl.value = acc.currency || 'GHS';
    if (nameEl) nameEl.value = acc.name || '';
    if (provEl) provEl.value = acc.provider || '';
    if (balEl) balEl.value = round2(money(acc.balance));
    if (limitEl) limitEl.value = acc.credit_limit !== null && acc.credit_limit !== undefined ? round2(money(acc.credit_limit)) : '';
    if (aprEl) aprEl.value = acc.interest_rate !== null && acc.interest_rate !== undefined ? money(acc.interest_rate) : '';
    if (notesEl) notesEl.value = acc.notes || '';
    if (archBtn) archBtn.style.display = !acc.is_default ? 'inline-flex' : 'none';
  } else {
    if (editEl) editEl.value = '';
    if (titleEl) titleEl.textContent = 'Add account';
    if (typeEl) typeEl.value = defaultType || 'bank';
    if (curEl) curEl.value = 'GHS';
    if (nameEl) nameEl.value = '';
    if (provEl) provEl.value = '';
    if (balEl) balEl.value = '0';
    if (limitEl) limitEl.value = '';
    if (aprEl) aprEl.value = '';
    if (notesEl) notesEl.value = '';
    if (archBtn) archBtn.style.display = 'none';
  }
  onAccountTypeChange();
  modal.classList.add('active');
}

function closeAccountModal() {
  const modal = document.getElementById('accountModalOverlay');
  if (modal) modal.classList.remove('active');
}

async function saveAccountModal() {
  if (!requireOnlineOrToast()) return;
  if (!state.accountsSupported) {
    toast('Run supabase-v2-1-migration.sql in Supabase SQL Editor first to add custom accounts.', 'error');
    return;
  }

  const editId = document.getElementById('accEditId')?.value || '';
  const account_type = document.getElementById('accTypeInput')?.value || 'bank';
  const currency = document.getElementById('accCurrencyInput')?.value === 'USD' ? 'USD' : 'GHS';
  const name = clampText(document.getElementById('accNameInput')?.value || '', 80);
  const provider = clampText(document.getElementById('accProviderInput')?.value || '', 60);
  const balance = round2(Math.max(0, parseNum(document.getElementById('accBalanceInput')?.value || 0)));
  const limitRaw = document.getElementById('accCreditLimitInput')?.value;
  const aprRaw = document.getElementById('accAprInput')?.value;
  const credit_limit = (account_type === 'credit_card' && limitRaw !== '' && !isNaN(parseFloat(limitRaw)))
    ? round2(Math.max(0, parseNum(limitRaw)))
    : null;
  const interest_rate = ((account_type === 'credit_card' || account_type === 'loan') && aprRaw !== '' && !isNaN(parseFloat(aprRaw)))
    ? Math.max(0, parseNum(aprRaw))
    : null;
  const notes = clampText(document.getElementById('accNotesInput')?.value || '', 200);
  const btn = document.getElementById('saveAccountModalBtn');

  if (!name) {
    toast('Please enter an account name', 'error');
    return;
  }

  await withBusy('saveAccountModal', btn, async () => {
    const accSnap = snapshotAccountsState();
    const snap = snapshotSettings();
    try {
      if (editId) {
        const idx = state.accounts.findIndex(a => a.id === editId);
        if (idx === -1) return;
        const patch = {
          name,
          account_type,
          provider,
          currency,
          balance,
          credit_limit,
          interest_rate,
          notes,
          updated_at: new Date().toISOString()
        };
        const updated = await window.AuraCloud.updateRow('accounts', state.authUser.id, editId, patch);
        state.accounts[idx] = { ...state.accounts[idx], ...updated };
        if (state.accounts[idx].slug) {
          syncLegacySettingsFromAccounts();
          await persistProfile();
        }
        toast(`Updated "${name}"`, 'success');
      } else {
        const nextSort = (state.accounts || []).reduce((m, a) => Math.max(m, parseInt(a.sort_order, 10) || 0), 60) + 10;
        const row = {
          id: uuid(),
          slug: null,
          name,
          account_type,
          provider,
          currency,
          balance,
          credit_limit,
          interest_rate,
          notes,
          is_default: false,
          archived: false,
          sort_order: nextSort,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        const saved = await window.AuraCloud.insertRow('accounts', state.authUser.id, row);
        if (!state.accounts.some(a => a.id === saved.id)) {
          state.accounts.push(saved);
        }
        toast(`Added "${name}"`, 'success');
      }

      computeNetWorthHistory();
      renderAll();
      closeAccountModal();
    } catch (err) {
      restoreAccountsState(accSnap);
      restoreSettings(snap);
      toast(`Failed to save account: ${err.message}`, 'error');
    }
  });
}

async function archiveEditingAccount() {
  if (!requireOnlineOrToast()) return;
  const editId = document.getElementById('accEditId')?.value || '';
  const acc = (state.accounts || []).find(a => a.id === editId);
  if (!acc) return;
  if (!confirm(`Archive "${acc.name}"? It will be hidden from active balances while keeping transaction history intact.`)) return;

  await withBusy('archiveAcc', document.getElementById('archiveAccountBtn'), async () => {
    try {
      await window.AuraCloud.updateRow('accounts', state.authUser.id, editId, {
        archived: true,
        updated_at: new Date().toISOString()
      });
      acc.archived = true;
      computeNetWorthHistory();
      renderAll();
      closeAccountModal();
      toast(`Archived "${acc.name}"`, 'info');
    } catch (err) {
      toast(`Failed to archive account: ${err.message}`, 'error');
    }
  });
}

// ---- Investments CRUD ----
async function addInvestment(inv, triggerBtn = null) {
  if (!requireOnlineOrToast()) return false;
  return withBusy('addInvestment', triggerBtn, async () => {
    const row = {
      id: uuid(),
      ...inv,
      name: clampText(inv.name || '', 100),
      created_at: new Date().toISOString()
    };
    try {
      const saved = await window.AuraCloud.insertRow('investments', state.authUser.id, row);
      if (!state.investments.some(i => i.id === saved.id)) {
        state.investments.push(saved);
      }
      computeNetWorthHistory();
      renderAll();
      toast('Investment added', 'success');
      return true;
    } catch (err) {
      toast(`Failed to add investment: ${err.message}`, 'error');
      return false;
    }
  });
}

async function deleteInvestment(id) {
  if (!requireOnlineOrToast()) return;
  const inv = state.investments.find(i => i.id === id);
  if (!inv) return;
  if (!confirm(`Delete investment "${inv.name}"?`)) return;

  await withBusy(`delInv:${id}`, null, async () => {
    try {
      await window.AuraCloud.deleteRow('investments', state.authUser.id, id);
      state.investments = state.investments.filter(i => i.id !== id);
      computeNetWorthHistory();
      renderAll();
      toast('Investment removed', 'info');
    } catch (err) {
      toast(`Failed to delete investment: ${err.message}`, 'error');
    }
  });
}

async function updateStockPrice(id, price, triggerBtn = null) {
  if (!requireOnlineOrToast()) return false;
  const inv = state.investments.find(i => i.id === id);
  if (!inv) return false;
  const nextPrice = round2(price);

  return withBusy(`updStock:${id}`, triggerBtn, async () => {
    try {
      await window.AuraCloud.updateRow('investments', state.authUser.id, id, { current_price: nextPrice });
      inv.current_price = nextPrice;
      state.pricesAsOf = new Date().toLocaleString('en-GH');
      computeNetWorthHistory();
      renderAll();
      toast('Price updated', 'success');
      return true;
    } catch (err) {
      toast(`Failed to update price: ${err.message}`, 'error');
      return false;
    }
  });
}

// ---- Render Engine ----
function renderAll() {
  updateGreeting();
  populateAccountSelects();
  renderCategoryPills(state.txnMode || 'expense');
  renderQuickPresets(state.txnMode || 'expense');
  renderSettingsCustomItems();
  renderDashboard();
  renderAccounts();
  renderExpenses();
  renderIncomes();
  renderTransfers();
  renderDebts();
  renderInvestments();
  renderReports(parseInt(document.getElementById('reportYearSelect')?.value, 10) || new Date().getFullYear());
}

function renderDashboard() {
  const nw = getNetWorth();
  const liquid = getSpendableLiquidCash();
  const locked = getLockedTotal();
  const liabilities = getTotalAccountLiabilities();

  const nwVal = document.getElementById('net-worth-val') || document.getElementById('netWorthValue');
  const nwSec = document.getElementById('netWorthSecondary');
  const liqCash = document.getElementById('liquidCash');
  const lockInv = document.getElementById('lockedInv');
  const nwRunwaySub = document.getElementById('nwRunwaySub');
  const nwInvSub = document.getElementById('nwInvSub');
  const liabItem = document.getElementById('nwLiabilityItem');
  const liabVal = document.getElementById('nwLiabilityVal');
  const liabSub = document.getElementById('nwLiabilitySub');

  const rate = getUsdConversionRate();
  const ghsPerUsd = rate > 0 ? (1 / rate) : 15.38;

  if (nwVal) nwVal.textContent = fmt(nw);
  if (nwSec) {
    nwSec.textContent = state.displayCurrency === 'USD'
      ? `≈ ${fmtGhs(nw)} at GH₵${ghsPerUsd.toFixed(2)} per US$`
      : `≈ US${fmtUsd(nw)} at GH₵${ghsPerUsd.toFixed(2)} per US$`;
  }
  if (liqCash) liqCash.textContent = fmt(liquid);
  if (lockInv) lockInv.textContent = fmt(locked + getStockTotal());

  if (nwRunwaySub) {
    const bd = getSpendingBreakdown();
    let avgMo = bd.monthlyAvg;
    if (avgMo <= 0) avgMo = sumExp(getPaydayCycleExpenses());
    const denom = Math.max(avgMo, money(state.settings.spendingLimit));
    nwRunwaySub.textContent = denom > 0
      ? `Covers ${(liquid / denom).toFixed(1)} months of budget`
      : 'Set budget for runway';
  }
  if (nwInvSub) {
    const invCount = (state.investments || []).length;
    nwInvSub.textContent = invCount === 0
      ? 'No positions yet'
      : `${invCount} ${invCount === 1 ? 'position' : 'positions'}`;
  }
  if (liabItem) liabItem.hidden = liabilities <= 0;
  if (liabVal) liabVal.textContent = `-${fmt(liabilities)}`;
  if (liabSub) {
    const liabCount = getLiabilityAccounts().filter(a => money(a.balance) > 0).length;
    liabSub.textContent = liabCount > 0
      ? `Across ${liabCount} ${liabCount === 1 ? 'account' : 'accounts'}`
      : 'Owed balance';
  }

  // Dynamic Dashboard Cash & Accounts Grid (preserving starter IDs when present)
  const dashAccountsGrid = document.getElementById('dashboardAccountsGrid');
  if (dashAccountsGrid) {
    const legacyIdMap = {
      bank_cash: 'bankCashVal',
      mtn_momo_cash: 'mtnMomoCashVal',
      telecel_cash: 'telecelCashVal',
      at_money_cash: 'atMoneyCashVal',
      home_cash: 'homeCashVal',
      usd_home_cash: 'usdHomeCashVal'
    };
    const active = getActiveAccounts().length > 0 ? getActiveAccounts() : synthesizeAccountsFromSettings();
    dashAccountsGrid.innerHTML = active.map(acc => {
      const cur = acc.currency || 'GHS';
      const isUsd = cur === 'USD';
      const isLiab = isLiabilityAccount(acc);
      const valIdAttr = acc.slug && legacyIdMap[acc.slug] ? ` id="${legacyIdMap[acc.slug]}"` : '';
      const subIdAttr = acc.slug === 'usd_home_cash' ? ' id="usdHomeCashGhsVal"' : '';
      const nativeStr = isUsd ? `$${money(acc.balance).toFixed(2)}` : fmt(acc.balance);
      const displayBal = isLiab ? `-${nativeStr}` : nativeStr;
      const ghsSubHtml = isUsd
        ? `<div class="bd-subval"${subIdAttr}>(${escapeHtml(isLiab ? '-' : '')}${escapeHtml(fmt(getAccountBalanceInGhs(acc)))})</div>`
        : (isLiab ? `<div class="bd-subval">${escapeHtml(ACCOUNT_TYPE_LABELS[acc.account_type] || 'Liability')} owed</div>` : '');
      return `
        <div class="bd-item bd-tile${isLiab ? ' is-liability' : ''}">
          <div class="bd-label">${escapeHtml(acc.name)}</div>
          <div class="bd-value${isLiab ? ' amt-danger' : ''}"${valIdAttr}>${escapeHtml(displayBal)}</div>
          ${ghsSubHtml}
        </div>
      `;
    }).join('');
  } else {
    const bankCashValEl = document.getElementById('bankCashVal');
    const mtnMomoValEl = document.getElementById('mtnMomoCashVal');
    const telecelValEl = document.getElementById('telecelCashVal');
    const atMoneyValEl = document.getElementById('atMoneyCashVal');
    const homeCashValEl = document.getElementById('homeCashVal');
    const usdHomeCashValEl = document.getElementById('usdHomeCashVal');
    const usdHomeCashGhsValEl = document.getElementById('usdHomeCashGhsVal');

    if (bankCashValEl) bankCashValEl.textContent = fmt(getBankCash());
    if (mtnMomoValEl) mtnMomoValEl.textContent = fmt(getMtnMomoCash());
    if (telecelValEl) telecelValEl.textContent = fmt(getTelecelCash());
    if (atMoneyValEl) atMoneyValEl.textContent = fmt(getAtMoneyCash());
    if (homeCashValEl) homeCashValEl.textContent = fmt(getHomeCash());
    if (usdHomeCashValEl) usdHomeCashValEl.textContent = `$${getUsdHomeCash().toFixed(2)}`;
    if (usdHomeCashGhsValEl) usdHomeCashGhsValEl.textContent = `(${fmt(getUsdHomeCashInGhs())})`;
  }

  updateEmergencyRunwayBadge();

  // Payday Cycle Budget & Safe-to-Spend Daily Allowance Calculation
  const cycleExpenses = getPaydayCycleExpenses();
  const paydayCycleExp = sumExp(cycleExpenses);
  const paydayCycleInc = getTotalPaydayIncome();
  const limit = money(state.settings.spendingLimit);
  const pct = limit > 0 ? (paydayCycleExp / limit) * 100 : 0;

  const remainingToSpend = limit - paydayCycleExp;
  const activeSpendTargetEl = document.getElementById('activeSpendTarget');
  const activeSpendSpentEl = document.getElementById('activeSpendSpent');
  const activeSpendRemainingEl = document.getElementById('activeSpendRemaining');
  const activeSpendGaugeFillEl = document.getElementById('activeSpendGaugeFill');
  const activeSpendBadgeEl = document.getElementById('activeSpendBadge');

  if (activeSpendTargetEl) activeSpendTargetEl.textContent = fmt(limit);
  if (activeSpendSpentEl) {
    if (paydayCycleExp <= 0) {
      activeSpendSpentEl.textContent = fmt(0);
      activeSpendSpentEl.style.color = '';
    } else {
      activeSpendSpentEl.textContent = fmt(paydayCycleExp);
      activeSpendSpentEl.style.color = (limit > 0 && paydayCycleExp > limit) ? 'var(--danger)' : '';
    }
  }
  if (activeSpendRemainingEl) {
    activeSpendRemainingEl.textContent = fmt(remainingToSpend);
    activeSpendRemainingEl.style.color = remainingToSpend >= 0 ? '' : 'var(--danger)';
  }
  if (activeSpendGaugeFillEl) {
    activeSpendGaugeFillEl.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    activeSpendGaugeFillEl.style.background = pct >= 100
      ? 'var(--danger)'
      : pct >= 75
        ? 'var(--focus)'
        : 'var(--primary)';
  }

  const { cycleStart, cycleEnd, payday, daysRemaining } = getPaydayCycle();

  if (activeSpendBadgeEl) {
    if (limit > 0 && remainingToSpend < 0) {
      activeSpendBadgeEl.textContent = 'Over budget';
    } else {
      activeSpendBadgeEl.textContent = `${Math.max(0, 100 - pct).toFixed(0)}% available`;
    }
  }

  const countdownEl = document.getElementById('paydayCountdownBadge');
  if (countdownEl) {
    const sMonth = cycleStart.toLocaleDateString('en-US', { month: 'short' });
    const sDay = cycleStart.getDate();
    const eMonth = cycleEnd.toLocaleDateString('en-US', { month: 'short' });
    const eDay = cycleEnd.getDate();
    countdownEl.innerHTML = `${I.calendar}<span>${escapeHtml(`${sMonth} ${sDay} – ${eMonth} ${eDay}`)}</span>`;
    countdownEl.setAttribute('title', `Cycle resets automatically on the ${payday}${getOrdinalSuffix(payday)} (${daysRemaining} days left)`);
  }

  const salDisp = document.getElementById('salaryDisplay');
  const spentAmt = document.getElementById('spentAmount');
  const spLimit = document.getElementById('spendLimit');
  const progPct = document.getElementById('progressPct');
  const dLeft = document.getElementById('daysLeft');

  if (salDisp) salDisp.textContent = fmt(paydayCycleInc);
  if (spentAmt) spentAmt.textContent = fmt(paydayCycleExp);
  if (spLimit) spLimit.textContent = fmt(limit);
  if (progPct) progPct.textContent = `${pct.toFixed(0)}% used`;
  if (dLeft) dLeft.textContent = `${daysRemaining} days until payday (${payday}${getOrdinalSuffix(payday)})`;

  const paydayLabelEl = document.getElementById('paydayCycleLabel');
  if (paydayLabelEl) paydayLabelEl.textContent = `Payday Countdown (${payday}${getOrdinalSuffix(payday)} Cycle)`;

  // Dual-Limit Daily Spending Engine
  const todaySpent = sumExp(getTodayExpenses());
  const expensesBeforeToday = paydayCycleExp - todaySpent;
  const remainingBudgetBeforeToday = Math.max(0, limit - expensesBeforeToday);
  const todayStartingAllowance = limit > 0 ? (remainingBudgetBeforeToday / Math.max(1, daysRemaining)) : 0;
  const safeToSpendRemaining = todayStartingAllowance - todaySpent;
  const staticTarget = limit / 30;

  const safeAllowanceEl = document.getElementById('remaining-today-val');
  const safeSpendLimitEl = document.getElementById('safe-spend-limit');
  const staticTargetEl = document.getElementById('staticDailyTarget');
  const staticDailyTargetAlias = document.getElementById('static-daily-target');
  const baselineSubtextEl = document.getElementById('baselineAnchorSubtext');
  const todaySpentBadgeEl = document.getElementById('todaySpentBadge');
  const todayLimitBadgeEl = document.getElementById('todayLimitBadge');
  const pacingBadgeEl = document.getElementById('pacing-status-badge');
  const safeAllowanceStatusEl = document.getElementById('safeAllowanceStatus');

  const formattedRemaining = `${fmt(safeToSpendRemaining)} remaining`;
  const formattedDynamic = `${fmt(todayStartingAllowance)} / day`;
  const formattedStatic = `${fmt(staticTarget)} / day`;

  if (safeAllowanceEl) {
    safeAllowanceEl.textContent = formattedRemaining;
    safeAllowanceEl.style.color = safeToSpendRemaining < 0 ? 'var(--danger)' : '';
  }
  if (safeSpendLimitEl) safeSpendLimitEl.textContent = formattedDynamic;
  if (staticTargetEl) staticTargetEl.textContent = formattedStatic;
  if (staticDailyTargetAlias) staticDailyTargetAlias.textContent = formattedStatic;
  if (todaySpentBadgeEl) todaySpentBadgeEl.textContent = fmt(todaySpent);
  if (todayLimitBadgeEl) todayLimitBadgeEl.textContent = fmt(todayStartingAllowance);

  if (baselineSubtextEl) {
    baselineSubtextEl.textContent = `Target: ${fmt(staticTarget)}/day across 30 days to hit ${fmt(limit)} budget.`;
  }

  let pacingText = 'On track';
  let statusText = 'On track';
  let pacingClass = 'pacing-badge on-track';
  let statusColor = 'var(--primary-text)';

  if (limit > 0 && paydayCycleExp >= limit) {
    pacingText = 'Exhausted';
    statusText = 'Payday budget exhausted';
    pacingClass = 'pacing-badge exhausted';
    statusColor = 'var(--danger)';
  } else if (todayStartingAllowance < staticTarget) {
    pacingText = 'Behind pace';
    statusText = 'Behind pace';
    pacingClass = 'pacing-badge behind-pace';
    statusColor = 'var(--text-muted)';
  }

  if (pacingBadgeEl) {
    pacingBadgeEl.textContent = pacingText;
    pacingBadgeEl.className = pacingClass;
  }
  if (safeAllowanceStatusEl) {
    safeAllowanceStatusEl.textContent = statusText;
    safeAllowanceStatusEl.style.color = statusColor;
  }

  const netCashFlow = paydayCycleInc - paydayCycleExp;
  const savingsRate = paydayCycleInc > 0 ? ((paydayCycleInc - paydayCycleExp) / paydayCycleInc) * 100 : 0;

  const cycleIncomeVal = document.getElementById('cycleIncomeVal');
  const cycleExpVal = document.getElementById('cycleExpVal');
  const netCashFlowVal = document.getElementById('netCashFlowVal');
  const savingsRatePct = document.getElementById('savingsRatePct');
  const savingsRateBadge = document.getElementById('savingsRateBadge');

  if (cycleIncomeVal) cycleIncomeVal.textContent = fmt(paydayCycleInc);
  if (cycleExpVal) cycleExpVal.textContent = fmt(paydayCycleExp);
  if (netCashFlowVal) {
    netCashFlowVal.textContent = fmt(netCashFlow);
    netCashFlowVal.style.color = netCashFlow >= 0 ? '' : 'var(--danger)';
  }
  if (savingsRatePct) savingsRatePct.textContent = `${savingsRate.toFixed(1)}%`;
  if (savingsRateBadge) savingsRateBadge.textContent = `Savings rate: ${savingsRate.toFixed(0)}%`;

  const fill = document.getElementById('spendProgress');
  if (fill) {
    fill.style.width = `${Math.min(100, pct)}%`;
    if (pct < 60) fill.style.background = 'var(--primary)';
    else if (pct < 90) fill.style.background = 'var(--focus)';
    else fill.style.background = 'var(--danger)';
  }

  // 7-day Sparkline Bars
  const miniChart = document.getElementById('miniChart');
  if (miniChart) {
    const chartHtml = [];
    let maxVal = 1;
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 864e5);
      const dayExp = state.expenses.filter(e => new Date(e.created_at).toDateString() === d.toDateString());
      maxVal = Math.max(maxVal, sumExp(dayExp));
    }
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 864e5);
      const dayExp = state.expenses.filter(e => new Date(e.created_at).toDateString() === d.toDateString());
      const total = sumExp(dayExp);
      const h = (total / maxVal) * 100;
      const isToday = d.toDateString() === new Date().toDateString();
      const dateStr = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      const spentStr = `${fmt(total)} spent`;
      const dayStatus = total === 0 ? 'No Spend' : (staticTarget > 0 && total > staticTarget ? 'Above Baseline' : 'On Track');
      const payload = `${dateStr} - ${spentStr} (${dayStatus})`;
      chartHtml.push(`<div class="chart-bar day-bar-item" data-date="${escapeHtml(dateStr)}" data-spent="${escapeHtml(spentStr)}" data-payload="${escapeHtml(payload)}"><div class="bar-fill${isToday ? ' is-today' : ''}" style="height:${Math.max(6, h)}%;"></div><div class="bar-label">${escapeHtml(d.toLocaleDateString('en', { weekday: 'narrow' }))}</div></div>`);
    }
    miniChart.innerHTML = chartHtml.join('');
    setupDayBarTooltips(miniChart);
  }

  // Asset Totals
  const tbTot = document.getElementById('tbillTotal');
  const tbCnt = document.getElementById('tbillCount');
  const gcbTot = document.getElementById('gcbTotal');
  const gcbCnt = document.getElementById('gcbCount');
  const saTot = document.getElementById('savingsAppTotal');
  const saCnt = document.getElementById('savingsAppCount');
  const stkTot = document.getElementById('stockTotal');
  const stkCnt = document.getElementById('stockCount');

  if (tbTot) tbTot.textContent = fmt(getTBillTotal());
  if (tbCnt) tbCnt.textContent = `${state.investments.filter(i => i.type === 'tbill').length} positions`;
  if (gcbTot) gcbTot.textContent = fmt(getGCBTotal());
  if (gcbCnt) gcbCnt.textContent = `${state.investments.filter(i => i.type === 'gcb_master_wealth').length} positions`;
  if (saTot) saTot.textContent = fmt(getSavingsAppTotal());
  if (saCnt) {
    const nSa = state.investments.filter(i => i.type === 'savings_app').length;
    saCnt.textContent = `${nSa} ${nSa === 1 ? 'plan' : 'plans'}`;
  }
  if (stkTot) stkTot.textContent = fmt(getStockTotal());
  if (stkCnt) stkCnt.textContent = `${state.investments.filter(i => i.type === 'stock').length} holdings`;

  renderDonut(getSpendableLiquidCash() + getTBillTotal() + getGCBTotal() + getSavingsAppTotal() + getStockTotal());
  renderRecent();
  renderReminders();
}

function setupDayBarTooltips(container) {
  let tooltip = document.getElementById('dayBarTooltip');
  if (!tooltip) {
    tooltip = document.createElement('div');
    tooltip.id = 'dayBarTooltip';
    tooltip.className = 'bar-tooltip';
    document.body.appendChild(tooltip);
  }

  let activeBar = null;

  function showTooltip(bar) {
    const payload = bar.getAttribute('data-payload') || `${bar.getAttribute('data-date')} - ${bar.getAttribute('data-spent')}`;
    tooltip.textContent = payload;
    tooltip.classList.add('visible');
    activeBar = bar;

    const rect = bar.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    let top = window.scrollY + rect.top - tooltipRect.height - 8;
    let left = window.scrollX + rect.left + (rect.width / 2) - (tooltipRect.width / 2);

    if (top < window.scrollY + 4) {
      top = window.scrollY + rect.bottom + 8;
    }
    left = Math.max(8, Math.min(window.innerWidth - tooltipRect.width - 8, left));

    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
  }

  function hideTooltip() {
    tooltip.classList.remove('visible');
    tooltip.style.left = '0px';
    tooltip.style.top = '0px';
    activeBar = null;
  }

  const bars = container.querySelectorAll('.day-bar-item, .chart-bar');
  bars.forEach(bar => {
    bar.addEventListener('mouseenter', () => showTooltip(bar));
    bar.addEventListener('mouseleave', () => {
      if (!bar.dataset.pinned) hideTooltip();
    });
    bar.addEventListener('click', (e) => {
      e.stopPropagation();
      const isCurrentlyActive = activeBar === bar && bar.dataset.pinned === 'true';
      bars.forEach(b => delete b.dataset.pinned);
      if (isCurrentlyActive) {
        hideTooltip();
      } else {
        bar.dataset.pinned = 'true';
        showTooltip(bar);
      }
    });
  });

  if (!window._dayBarTooltipDismissBound) {
    window._dayBarTooltipDismissBound = true;
    document.addEventListener('click', (e) => {
      if (tooltip && !e.target.closest('.day-bar-item') && !e.target.closest('.chart-bar')) {
        tooltip.classList.remove('visible');
        document.querySelectorAll('.day-bar-item, .chart-bar').forEach(b => delete b.dataset.pinned);
      }
    });
  }
}

function renderDonut(total) {
  const segments = [
    { label: 'Cash', value: getSpendableLiquidCash(), color: 'var(--primary)' },
    { label: 'T-Bills', value: getTBillTotal(), color: 'var(--focus)' },
    { label: 'GCB Wealth', value: getGCBTotal(), color: 'var(--text-nav)' },
    { label: 'Savings apps', value: getSavingsAppTotal(), color: '#0F766E' },
    { label: 'Stocks', value: getStockTotal(), color: 'var(--border-input)' }
  ].filter(s => s.value > 0);

  const donut = document.getElementById('allocDonut');
  const center = document.getElementById('donutCenter');
  const legend = document.getElementById('allocLegend');
  if (!donut || !center || !legend) return;

  if (segments.length === 0) {
    donut.style.background = 'var(--border)';
    center.innerHTML = '<div><div class="dc-label">Total</div><div class="dc-value">GH₵0.00</div></div>';
    legend.innerHTML = '<div class="empty-state-inline">No allocation recorded yet.</div>';
    return;
  }

  let gradient = 'conic-gradient(';
  let offset = 0;
  segments.forEach((seg, i) => {
    const pct = total > 0 ? (seg.value / total) * 100 : 0;
    gradient += `${seg.color} ${offset}% ${offset + pct}%`;
    if (i < segments.length - 1) gradient += ', ';
    offset += pct;
  });
  gradient += ')';
  donut.style.background = gradient;

  center.innerHTML = `<div><div class="dc-label">Total</div><div class="dc-value">${escapeHtml(fmtCompact(total))}</div></div>`;

  legend.innerHTML = segments.map(seg => `
    <div class="legend-item">
      <div class="legend-dot" style="background:${seg.color};"></div>
      <div class="legend-label">${escapeHtml(seg.label)}</div>
      <div class="legend-value">${escapeHtml(fmtCompact(seg.value))}</div>
    </div>
  `).join('');
}

function renderRecent() {
  const recent = state.expenses.slice(0, 5);
  const container = document.getElementById('recentList');
  if (!container) return;
  if (recent.length === 0) {
    container.innerHTML = '<div class="empty-state-inline">No entries recorded yet.</div>';
    return;
  }
  container.innerHTML = recent.map(e => {
    const m = getCategoryMeta(e.category, 'expense');
    return `<div class="recent-item">
      <div class="recent-icon">${I[m.icon] || I.misc}</div>
      <div class="recent-info"><div class="recent-cat">${escapeHtml(m.label)}</div><div class="recent-notes">${escapeHtml(e.notes) || '-'}</div></div>
      <div class="recent-amt">${escapeHtml(fmt(e.amount))}</div>
    </div>`;
  }).join('');
}

function renderReminders() {
  const container = document.getElementById('reminderList');
  if (!container) return;

  const reminders = [];
  const now = new Date();

  state.investments.forEach(inv => {
    if (inv.maturity_date) {
      const maturity = new Date(inv.maturity_date);
      const daysLeft = daysBetween(now, maturity);
      if (daysLeft >= 0 && daysLeft <= 14) {
        reminders.push({
          type: 'warning',
          title: `${inv.name} matures in ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'}`,
          detail: `Maturity date: ${fmtDate(inv.maturity_date)} · Expected total: ${fmt(getInvestmentValue(inv))}`
        });
      }
    }
  });

  const cycleExp = sumExp(getPaydayCycleExpenses());
  const limit = money(state.settings.spendingLimit);
  if (limit > 0 && cycleExp >= limit * 0.85) {
    reminders.push({
      type: 'alert',
      title: 'Payday budget threshold reached',
      detail: `You have spent ${((cycleExp / limit) * 100).toFixed(0)}% of your payday budget (${fmt(cycleExp)} / ${fmt(limit)}).`
    });
  }

  state.investments.filter(i => i.type === 'stock').forEach(inv => {
    const alertType = checkTargetAlert(inv);
    if (alertType) {
      reminders.push({
        type: 'info',
        title: `Stock ${inv.name} ${alertType} target reached`,
        detail: `Current price ${fmt(inv.current_price)} vs target ${fmt(inv.target_price)}.`
      });
    }
  });

  if (reminders.length === 0) {
    container.innerHTML = '<div class="empty-state-inline">No active target alerts or maturity reminders.</div>';
    return;
  }

  container.innerHTML = reminders.map(r => `
    <div class="reminder-item">
      <div class="reminder-icon reminder-icon-${escapeHtml(r.type)}">${I.bell}</div>
      <div class="reminder-copy">
        <div class="reminder-title">${escapeHtml(r.title)}</div>
        <div class="reminder-detail">${escapeHtml(r.detail)}</div>
      </div>
    </div>
  `).join('');
}

function renderExpenses() {
  const tTot = document.getElementById('todayTotal');
  const wTot = document.getElementById('weekTotal');
  const cInc = document.getElementById('cycleIncomeTotal');
  const mTot = document.getElementById('monthTotal');
  const mobTTot = document.getElementById('mobileTodaySpent');
  const mobWTot = document.getElementById('mobileWeekSpent');

  const todaySum = sumExp(getTodayExpenses());
  const weekSum = sumExp(getWeekExpenses());
  if (tTot) tTot.textContent = fmt(todaySum);
  if (wTot) wTot.textContent = fmt(weekSum);
  if (mobTTot) mobTTot.textContent = fmt(todaySum);
  if (mobWTot) mobWTot.textContent = fmt(weekSum);
  if (cInc) cInc.textContent = fmt(getTotalPaydayIncome());
  if (mTot) mTot.textContent = fmt(sumExp(getPaydayCycleExpenses()));

  const container = document.getElementById('expList');
  if (!container) return;

  if (state.expenses.length === 0) {
    container.innerHTML = `<div class="empty-state">
      <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 10h8"/><path d="M8 14h5"/></svg>
      <div class="empty-text">No transactions logged yet. Tap a preset above to log your first expense.</div>
    </div>`;
    return;
  }

  const groups = {};
  state.expenses.forEach(e => {
    const key = new Date(e.created_at).toDateString();
    if (!groups[key]) groups[key] = [];
    groups[key].push(e);
  });

  const sorted = Object.keys(groups).sort((a, b) => new Date(b) - new Date(a));

  container.innerHTML = sorted.map(dateKey => {
    const items = groups[dateKey];
    const total = sumExp(items);
    const isToday = dateKey === new Date().toDateString();
    const isYesterday = dateKey === new Date(Date.now() - 864e5).toDateString();
    const label = isToday ? 'Today' : isYesterday ? 'Yesterday' : fmtDate(dateKey);

    return `<div class="exp-date-group">
      <div class="exp-date-label"><span>${escapeHtml(label)}</span><span>${escapeHtml(fmt(total))}</span></div>
      ${items.map(e => {
        const m = getCategoryMeta(e.category, 'expense');
        const safeId = escapeHtml(e.id);
        return `<div class="exp-item">
          <div class="exp-icon">${I[m.icon] || I.misc}</div>
          <div class="exp-info">
            <div class="exp-cat">${escapeHtml(m.label)}</div>
            <div class="exp-notes">${escapeHtml(e.notes) || '-'}</div>
            <div class="exp-time">${escapeHtml(fmtTime(e.created_at))} · ${escapeHtml(getVaultName(e.source || 'mtn_momo_cash'))}</div>
          </div>
          <div class="exp-amt">${escapeHtml(fmt(e.amount))}</div>
          <button class="edit-btn" type="button" data-action="edit-expense" data-id="${safeId}" title="Edit expense" aria-label="Edit expense">${I.edit}</button>
          <button class="del-btn" type="button" data-action="delete-expense" data-id="${safeId}" title="Delete expense" aria-label="Delete expense">${I.trash}</button>
        </div>`;
      }).join('')}
    </div>`;
  }).join('');
}

function renderIncomes() {
  const container = document.getElementById('incList');
  if (!container) return;

  if (state.incomes.length === 0) {
    container.innerHTML = `<div class="empty-state">
      <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 10h8"/><path d="M8 14h5"/></svg>
      <div class="empty-text">No income entries logged yet. Switch to Income above to log money coming in.</div>
    </div>`;
    return;
  }

  const groups = {};
  state.incomes.forEach(i => {
    const key = new Date(i.created_at).toDateString();
    if (!groups[key]) groups[key] = [];
    groups[key].push(i);
  });

  const sorted = Object.keys(groups).sort((a, b) => new Date(b) - new Date(a));

  container.innerHTML = sorted.map(dateKey => {
    const items = groups[dateKey];
    const total = sumExp(items);
    const isToday = dateKey === new Date().toDateString();
    const isYesterday = dateKey === new Date(Date.now() - 864e5).toDateString();
    const label = isToday ? 'Today' : isYesterday ? 'Yesterday' : fmtDate(dateKey);

    return `<div class="exp-date-group">
      <div class="exp-date-label"><span>${escapeHtml(label)}</span><span class="amt-positive">${escapeHtml(fmt(total))}</span></div>
      ${items.map(inc => {
        const meta = getCategoryMeta(inc.category, 'income');
        const safeId = escapeHtml(inc.id);
        return `<div class="exp-item exp-item-income">
          <div class="exp-icon exp-icon-income">${I.income}</div>
          <div class="exp-info">
            <div class="exp-cat">${escapeHtml(meta.label)}</div>
            <div class="exp-notes">${escapeHtml(inc.notes) || '-'}</div>
            <div class="exp-time">${escapeHtml(fmtTime(inc.created_at))} · ${escapeHtml(getVaultName(inc.dest || 'bank_cash'))}</div>
          </div>
          <div class="exp-amt amt-positive">+ ${escapeHtml(fmt(inc.amount))}</div>
          <button class="edit-btn" type="button" data-action="edit-income" data-id="${safeId}" title="Edit income" aria-label="Edit income">${I.edit}</button>
          <button class="del-btn" type="button" data-action="delete-income" data-id="${safeId}" title="Delete income" aria-label="Delete income">${I.trash}</button>
        </div>`;
      }).join('')}
    </div>`;
  }).join('');
}

function renderTransfers() {
  const list = document.getElementById('trfList');
  if (!list) return;
  if (!state.transfers || state.transfers.length === 0) {
    list.innerHTML = `<div class="empty-state">
      <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 10h8"/><path d="M8 14h5"/></svg>
      <div class="empty-text">No internal transfers recorded yet.</div>
    </div>`;
    return;
  }

  list.innerHTML = state.transfers.map(t => {
    const safeId = escapeHtml(t.id);
    const fromObj = getAccountByKey(t.from_account);
    const fromCur = fromObj ? (fromObj.currency || 'GHS') : (t.from_account === 'usd_home_cash' ? 'USD' : 'GHS');
    return `
    <div class="exp-item">
      <div class="exp-icon">${I.transfer || I.misc}</div>
      <div class="exp-info">
        <div class="exp-cat">${escapeHtml(getVaultName(t.from_account))} → ${escapeHtml(getVaultName(t.to_account))}</div>
        <div class="exp-notes">${escapeHtml(t.notes) || 'Internal transfer'} · ${escapeHtml(fmtDate(t.created_at))}</div>
      </div>
      <div class="exp-amount">${escapeHtml(formatNativeAmount(t.amount, fromCur))}</div>
      <button class="del-btn" type="button" data-action="delete-transfer" data-id="${safeId}" title="Delete transfer" aria-label="Delete transfer">${I.trash}</button>
    </div>
  `;
  }).join('');
}

function openIncomeModal() {
  switchView('expenses');
  setTxnMode('income');
}

function closeIncomeModal() {
  const modal = document.getElementById('incomeModalOverlay');
  if (modal) modal.classList.remove('active');
}

function onIncCategoryChange(val) {
  const container = document.getElementById('customIncCategoryContainer');
  const input = document.getElementById('customIncCategory');
  if (val === 'custom') {
    if (container) container.style.display = 'block';
    if (input) input.focus();
  } else if (container) {
    container.style.display = 'none';
  }
}

function renderInvestments() {
  renderFixed();
  renderSavingsApps();
  renderStocks();
}

function renderSavingsApps() {
  const items = state.investments.filter(i => i.type === 'savings_app');
  const container = document.getElementById('savingsAppsGrid');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = '<div class="empty-state span-full"><div class="empty-text">No savings or wealth apps recorded yet (e.g. Achieve by Petra, Stanbic Cash Trust). Click Add investment to track interest over time.</div></div>';
    return;
  }

  const compLabels = { daily: 'Daily', monthly: 'Monthly', simple: 'Simple' };
  container.innerHTML = items.map(inv => {
    const metrics = computeSavingsAppMetrics(inv);
    const cur = metrics.currency;
    const isUsd = cur === 'USD';
    const provider = inv.provider || 'Wealth / Savings app';
    const recentEvents = Array.isArray(inv.contributions) ? [...inv.contributions].slice(-3).reverse() : [];
    const safeId = escapeHtml(inv.id);

    const ledgerHtml = recentEvents.length > 0 ? `
      <div class="sa-ledger-list">
        ${recentEvents.map(ev => {
          const evLabel = ev.type === 'deposit' ? 'Deposit'
            : ev.type === 'withdrawal' ? 'Withdrawal'
            : ev.type === 'sync' ? 'Balance sync'
            : 'Rate update';
          const evVal = ev.type === 'rate_change'
            ? `${money(ev.rate !== undefined ? ev.rate : ev.amount).toFixed(2)}%`
            : `${ev.type === 'withdrawal' ? '-' : ''}${formatNativeAmount(ev.amount, cur)}`;
          return `<div class="sa-ledger-row"><span>${escapeHtml(fmtDate(ev.date))} · ${escapeHtml(evLabel)}</span><span>${escapeHtml(evVal)}</span></div>`;
        }).join('')}
      </div>
    ` : '';

    return `<div class="card inv-card card-savings-app">
      <div class="inv-header">
        <div>
          <div class="inv-name">${escapeHtml(inv.name)}</div>
          <div class="account-vault-badges">
            <span class="inv-badge savings-app">${escapeHtml(provider)}</span>
            ${isUsd ? '<span class="account-badge is-usd">US$</span>' : ''}
            <span class="account-badge">${escapeHtml(compLabels[metrics.compounding] || 'Daily')} compound</span>
          </div>
        </div>
        <button class="del-btn" type="button" data-action="delete-investment" data-id="${safeId}" title="Delete plan" aria-label="Delete plan">${I.trash}</button>
      </div>
      <div class="inv-metrics">
        <div class="metric"><div class="metric-label">Principal</div><div class="metric-value">${escapeHtml(formatNativeAmount(metrics.principal, cur))}</div></div>
        <div class="metric"><div class="metric-label">APY rate</div><div class="metric-value">${metrics.rate.toFixed(2)}%</div></div>
        <div class="metric">
          <div class="metric-label">Current value</div>
          <div class="metric-value metric-value-primary">${escapeHtml(formatNativeAmount(metrics.currentValue, cur))}</div>
          ${isUsd ? `<div class="account-vault-subval">(${escapeHtml(fmtGhs(metrics.currentValueGhs))})</div>` : ''}
        </div>
        <div class="metric"><div class="metric-label">Interest earned</div><div class="metric-value metric-value-positive">+${escapeHtml(formatNativeAmount(metrics.accruedInterest, cur))}</div></div>
      </div>
      <div class="sa-provider-note">Active ${metrics.daysActive} day${metrics.daysActive === 1 ? '' : 's'} since ${escapeHtml(fmtDate(inv.start_date || inv.created_at))}${inv.maturity_date ? ` · Matures ${escapeHtml(fmtDate(inv.maturity_date))}` : ' · Open-ended accrual'}</div>
      ${ledgerHtml}
      <div class="sa-actions-row">
        <button class="btn btn-secondary btn-sm" type="button" data-action="sa-topup" data-id="${safeId}">Top up / withdraw</button>
        <button class="btn btn-secondary btn-sm" type="button" data-action="sa-sync" data-id="${safeId}">Sync / rate</button>
      </div>
    </div>`;
  }).join('');
}

function renderFixed() {
  const items = state.investments.filter(i => i.type === 'tbill' || i.type === 'gcb_master_wealth');
  const container = document.getElementById('fixedGrid');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = '<div class="empty-state span-full"><div class="empty-text">No fixed income investments recorded yet.</div></div>';
    return;
  }

  container.innerHTML = items.map(inv => {
    const isT = inv.type === 'tbill';
    const cardClass = isT ? 'card-tbill tbill' : 'card-gcb gcb';
    const badgeClass = isT ? 'tbill' : 'gcb';
    const progress = getInvestmentProgress(inv);
    const value = getInvestmentValue(inv);
    const principal = money(inv.principal_or_shares);
    const rate = money(inv.rate_or_buyprice || 0);
    const interest = value - principal;
    const created = new Date(inv.created_at || Date.now());
    const maturity = new Date(inv.maturity_date);
    const now = new Date();
    const totalDays = Math.max(1, daysBetween(created, maturity));
    const daysLeft = daysBetween(now, maturity);
    const totalInterestAtMaturity = principal * (rate / 100) * (totalDays / 365);
    const safeId = escapeHtml(inv.id);

    return `<div class="card inv-card ${cardClass}">
      <div class="inv-header">
        <div>
          <div class="inv-name">${escapeHtml(inv.name)}</div>
          <div class="inv-badge ${badgeClass}">${isT ? 'Treasury bill' : 'GCB Master Wealth'}</div>
        </div>
        <button class="del-btn" type="button" data-action="delete-investment" data-id="${safeId}" title="Delete investment" aria-label="Delete investment">${I.trash}</button>
      </div>
      <div class="inv-metrics">
        <div class="metric"><div class="metric-label">Principal</div><div class="metric-value">${escapeHtml(fmt(principal))}</div></div>
        <div class="metric"><div class="metric-label">Rate</div><div class="metric-value">${rate.toFixed(2)}%</div></div>
        <div class="metric"><div class="metric-label">Current value</div><div class="metric-value metric-value-primary">${escapeHtml(fmt(value))}</div></div>
        <div class="metric"><div class="metric-label">Interest earned</div><div class="metric-value metric-value-positive">${escapeHtml(fmt(interest))}</div></div>
      </div>
      <div class="metric-label">Maturity progress</div>
      <div class="mat-bar"><div class="mat-fill" style="width:${progress}%;"></div></div>
      <div class="mat-meta">
        <span>${progress.toFixed(0)}% complete</span>
        <span>${daysLeft > 0 ? `${daysLeft} days left` : 'Matured'}</span>
      </div>
      <div class="inv-maturity-footer">
        <span class="inv-maturity-date">${I.calendar}<span>Matures ${escapeHtml(fmtDate(inv.maturity_date))}</span></span>
        <span class="inv-maturity-total">Est. total: ${escapeHtml(fmt(principal + totalInterestAtMaturity))}</span>
      </div>
    </div>`;
  }).join('');
}

function renderStocks() {
  const items = state.investments.filter(i => i.type === 'stock');
  const container = document.getElementById('stocksGrid');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = '<div class="empty-state span-full"><div class="empty-text">No stock holdings recorded yet.</div></div>';
    return;
  }

  container.innerHTML = items.map(inv => {
    const shares = money(inv.principal_or_shares);
    const buyPrice = money(inv.rate_or_buyprice);
    const currentPrice = money(inv.current_price || buyPrice);
    const { pl, plPct, current } = getStockPL(inv);
    const isProfit = pl >= 0;
    const alertState = checkTargetAlert(inv);
    const isCustom = inv.is_custom || !state.gseCache.some(s => inv.name.toUpperCase().startsWith(String(s.ticker || '').toUpperCase()));
    const safeId = escapeHtml(inv.id);

    return `<div class="card inv-card card-stocks stock">
      <div class="inv-header">
        <div>
          <div class="inv-name">${escapeHtml(inv.name)}</div>
          <div class="inv-badge stock">${isCustom ? 'Custom stock' : 'Stock'}</div>
        </div>
        <button class="del-btn" type="button" data-action="delete-investment" data-id="${safeId}" title="Delete stock" aria-label="Delete stock">${I.trash}</button>
      </div>
      <div class="inv-metrics">
        <div class="metric"><div class="metric-label">Shares</div><div class="metric-value">${escapeHtml(shares.toLocaleString())}</div></div>
        <div class="metric"><div class="metric-label">Avg buy</div><div class="metric-value">GH₵${buyPrice.toFixed(2)}</div></div>
        <div class="metric">
          <div class="metric-label">Current</div>
          <div class="metric-value metric-value-inline">
            <span>GH₵${currentPrice.toFixed(2)}</span>
            <button class="edit-price-btn" type="button" data-action="edit-stock-price" data-id="${safeId}" title="Edit market price" aria-label="Edit market price">${I.edit}</button>
          </div>
        </div>
        <div class="metric"><div class="metric-label">Value</div><div class="metric-value">${escapeHtml(fmt(current))}</div></div>
      </div>
      <div class="stock-pl ${isProfit ? 'profit' : 'loss'}">
        ${isProfit ? I.trendingUp : I.trendingDown}
        <span>${isProfit ? '+' : ''}${escapeHtml(fmt(pl))} (${isProfit ? '+' : ''}${plPct.toFixed(2)}%)</span>
      </div>
      ${inv.target_price ? `
        <div class="target-info">
          <div class="target-info-row">
            <span class="target-info-label">${I.target}<span>Target ${inv.target_type === 'buy' ? 'buy' : 'sell'} price</span></span>
            <span class="target-info-price">GH₵${money(inv.target_price).toFixed(2)}</span>
          </div>
          <div class="target-info-note">
            ${inv.target_type === 'buy' ? `Alert when price drops to or below GH₵${money(inv.target_price).toFixed(2)}` : `Alert when price rises to or above GH₵${money(inv.target_price).toFixed(2)}`}
          </div>
        </div>
      ` : ''}
      ${alertState ? `
        <div class="target-alert">
          ${I.bell}<span>${alertState === 'buy' ? 'Buy target reached' : 'Sell target reached'}</span>
        </div>
      ` : ''}
      <div class="inv-actions">
        <button class="btn btn-secondary btn-full" type="button" data-action="edit-stock-price" data-id="${safeId}">Update price</button>
      </div>
    </div>`;
  }).join('');
}

function updatePricePrompt(id) {
  const inv = state.investments.find(i => i.id === id);
  if (!inv) return;

  const modal = document.getElementById('modalOverlay');
  if (!modal) return;
  const modalEl = modal.querySelector('.modal');
  if (!modalEl) return;

  modalEl.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">Update ${escapeHtml(inv.name)} price</div>
      <button class="modal-close" type="button" id="modalClose2" aria-label="Close modal">${I.x}</button>
    </div>
    <div class="form-group">
      <label class="form-label" for="newPriceInput">Current price (GH₵)</label>
      <input type="number" class="form-input" id="newPriceInput" value="${money(inv.current_price || inv.rate_or_buyprice)}" step="0.01" min="0" autofocus>
    </div>
    <div class="modal-row-actions">
      <button class="btn btn-secondary" type="button" id="cancelPriceBtn">Cancel</button>
      <button class="btn btn-primary" type="button" id="confirmPriceBtn">Update</button>
    </div>
  `;
  modal.classList.add('active');
  const close2 = document.getElementById('modalClose2');
  const cancelBtn = document.getElementById('cancelPriceBtn');
  const confirmBtn = document.getElementById('confirmPriceBtn');
  if (close2) close2.onclick = closeModal;
  if (cancelBtn) cancelBtn.onclick = closeModal;
  if (confirmBtn) {
    confirmBtn.onclick = async () => {
      const newPriceInput = document.getElementById('newPriceInput');
      const newPrice = newPriceInput ? parseFloat(newPriceInput.value) : NaN;
      if (!isNaN(newPrice) && newPrice >= 0) {
        const ok = await updateStockPrice(id, newPrice, confirmBtn);
        if (ok) {
          closeModal();
          restoreModal();
        }
      } else {
        toast('Please enter a valid price', 'error');
      }
    };
  }
}

function restoreModal() {
  const modalEl = document.querySelector('#modalOverlay .modal');
  if (!modalEl) return;
  modalEl.innerHTML = `
    <div class="modal-header">
      <div class="modal-title" id="modalTitle">Add investment</div>
      <button class="modal-close" type="button" id="modalClose" aria-label="Close modal">${I.x}</button>
    </div>
    <div class="type-selector" id="typeSelector" role="group" aria-label="Investment type">
      <button class="type-opt ${state.selectedType === 'tbill' ? 'active' : ''}" type="button" data-type="tbill">T-Bill</button>
      <button class="type-opt ${state.selectedType === 'gcb_master_wealth' ? 'active' : ''}" type="button" data-type="gcb_master_wealth">GCB Wealth</button>
      <button class="type-opt ${state.selectedType === 'savings_app' ? 'active' : ''}" type="button" data-type="savings_app">Savings app</button>
      <button class="type-opt ${state.selectedType === 'stock' ? 'active' : ''}" type="button" data-type="stock">Stock</button>
    </div>
    <div id="invForm"></div>
  `;
  const mClose = document.getElementById('modalClose');
  if (mClose) mClose.addEventListener('click', closeModal);
  document.querySelectorAll('.type-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.type-opt').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      state.selectedType = opt.dataset.type;
      renderInvForm();
    });
  });
  renderInvForm();
}

const VIEW_META = {
  dashboard: { title: 'Dashboard', context: '' },
  accounts: { title: 'Accounts', context: 'Mobile money vaults, bank, cash, and USD balances' },
  investments: { title: 'Portfolio', context: 'Ghana stocks, treasury bills, mutual funds, and bonds' },
  expenses: { title: 'Transactions', context: 'Expenses, income, transfers, and activity log' },
  debts: { title: 'Debts & receivables', context: 'Money you owe and money owed to you' },
  reports: { title: 'Reports', context: 'Monthly spending summaries, statements, and exports' },
  settings: { title: 'Settings', context: 'Payday cycle, profile, theme, and account tools' }
};

function updatePageHeader(view) {
  const meta = VIEW_META[view] || VIEW_META.dashboard;
  const titleEl = document.getElementById('pageTitle');
  if (titleEl) titleEl.textContent = meta.title;
  const dashCtx = document.getElementById('dashboardContext');
  const viewCtx = document.getElementById('viewContextText');
  const isDash = view === 'dashboard';
  if (dashCtx) dashCtx.hidden = !isDash;
  if (viewCtx) {
    viewCtx.hidden = isDash;
    if (!isDash) viewCtx.textContent = meta.context;
  }
}

// ---- Navigation & Modals ----
function switchView(view) {
  state.currentView = view;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const targetView = document.getElementById(`view-${view}`);
  if (targetView) targetView.classList.add('active');
  updatePageHeader(view);
  const moreViews = ['investments', 'debts', 'reports', 'settings'];
  document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
    const isActive = btn.dataset.view === view;
    btn.classList.toggle('active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
  const moreBtn = document.getElementById('open-more-menu');
  if (moreBtn) {
    moreBtn.classList.toggle('active', moreViews.includes(view));
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
  const pageHeader = document.getElementById('pageHeader');
  if (pageHeader) pageHeader.classList.remove('is-scrolled');
}

function openMoreMenuModal() {
  const modal = document.getElementById('moreMenuModalOverlay');
  if (modal) modal.classList.add('active');
}

function closeMoreMenuModal() {
  const modal = document.getElementById('moreMenuModalOverlay');
  if (modal) modal.classList.remove('active');
}

function openHelpModal() {
  const overlay = document.getElementById('helpModalOverlay');
  const modal = document.getElementById('help-modal');
  if (overlay) overlay.classList.add('active');
  if (modal) modal.classList.add('active');
}

function closeHelpModal() {
  const overlay = document.getElementById('helpModalOverlay');
  const modal = document.getElementById('help-modal');
  if (overlay) overlay.classList.remove('active');
  if (modal) modal.classList.remove('active');
}

function openModal() {
  restoreModal();
  const modal = document.getElementById('modalOverlay');
  if (modal) modal.classList.add('active');
}

function closeModal() {
  const modal = document.getElementById('modalOverlay');
  if (modal) modal.classList.remove('active');
}

function openAuthModal() {
  const authModal = document.getElementById('authModalOverlay');
  const emailEl = document.getElementById('accountModalEmail');
  if (emailEl && state.authUser) {
    emailEl.textContent = state.authUser.email || getUserDisplayName();
  }
  if (authModal) authModal.classList.add('active');
}

function closeAuthModal() {
  const authModal = document.getElementById('authModalOverlay');
  if (authModal) authModal.classList.remove('active');
}

function openResetAccountModal() {
  const modal = document.getElementById('resetAccountModalOverlay');
  const input = document.getElementById('resetConfirmInput');
  const btn = document.getElementById('confirmResetAccountBtn');
  if (input) input.value = '';
  if (btn) btn.disabled = true;
  if (modal) modal.classList.add('active');
  if (input) setTimeout(() => input.focus(), 100);
}

function closeResetAccountModal() {
  const modal = document.getElementById('resetAccountModalOverlay');
  if (modal) modal.classList.remove('active');
}

function closeActiveModals() {
  closeModal();
  closeAuthModal();
  closeIncomeModal();
  closeTransferModal();
  closeEditBalanceModal();
  closeAccountModal();
  closeCategoryModal();
  closePresetModal();
  closeSavingsAppActionModal();
  closePayAllocationModal();
  closeDebtModal();
  closeRepayDebtModal();
  closeMoreMenuModal();
  closeHelpModal();
  closeResetAccountModal();
  document.querySelectorAll('.modal-overlay').forEach(m => {
    if (m.dataset.locked === 'true') return;
    m.classList.remove('active');
  });
}

function switchTab(tabId) {
  if (!tabId) return;
  const mainViews = ['dashboard', 'accounts', 'investments', 'expenses', 'debts', 'reports', 'settings'];
  if (mainViews.includes(tabId)) {
    switchView(tabId);
    return;
  }
  document.querySelectorAll('.tab[data-tab]').forEach(t => {
    const isActive = t.dataset.tab === tabId;
    t.classList.toggle('active', isActive);
    t.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
  document.querySelectorAll('.tab-content').forEach(c => {
    c.classList.toggle('active', c.id === `tab-${tabId}`);
  });
  state.currentTab = tabId;
}

function renderInvForm() {
  const type = state.selectedType;
  const container = document.getElementById('invForm');
  if (!container) return;
  let fields = '';

  if (type === 'tbill' || type === 'gcb_master_wealth') {
    const defaultName = type === 'tbill' ? '91-Day T-Bill' : 'GCB Master Wealth';
    fields = `
      <div class="form-group" style="margin-bottom:12px;">
        <label class="form-label" for="inv-name">Name</label>
        <input type="text" class="form-input" id="inv-name" maxlength="100" value="${defaultName}">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label" for="inv-principal">Principal (GH₵)</label>
          <input type="number" class="form-input" id="inv-principal" placeholder="10000" step="0.01" min="0.01">
        </div>
        <div class="form-group">
          <label class="form-label" for="inv-rate">Interest Rate (%)</label>
          <input type="number" class="form-input" id="inv-rate" placeholder="14.5" step="0.01" min="0">
        </div>
      </div>
      <div class="form-group" style="margin-bottom:20px;">
        <label class="form-label" for="inv-maturity">Maturity Date</label>
        <input type="date" class="form-input" id="inv-maturity">
      </div>
    `;
  } else if (type === 'savings_app') {
    const todayIso = new Date().toISOString().split('T')[0];
    const providerOpts = SAVINGS_APP_PROVIDERS.map(p => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join('');
    fields = `
      <div class="form-row">
        <div class="form-group">
          <label class="form-label" for="sa-provider-select">Provider / app</label>
          <select class="form-input" id="sa-provider-select" onchange="onSavingsProviderChange(this.value)">
            ${providerOpts}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="sa-currency">Currency</label>
          <select class="form-input" id="sa-currency">
            <option value="GHS">GH₵ (Ghana Cedi)</option>
            <option value="USD">US$ (US Dollar)</option>
          </select>
        </div>
      </div>
      <div class="form-group" id="sa-custom-provider-wrap" style="display:none; margin-bottom:12px;">
        <label class="form-label" for="sa-custom-provider">Custom provider name</label>
        <input type="text" class="form-input" id="sa-custom-provider" maxlength="60" placeholder="e.g. Black Star Balanced Fund">
      </div>
      <div class="form-group" style="margin-bottom:12px;">
        <label class="form-label" for="inv-name">Plan / goal name</label>
        <input type="text" class="form-input" id="inv-name" maxlength="100" value="DigiSave" placeholder="e.g. DigiSave, Eurobond, Emergency">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label" for="inv-principal">Opening deposit</label>
          <input type="number" class="form-input" id="inv-principal" placeholder="2000" step="0.01" min="0.01">
        </div>
        <div class="form-group">
          <label class="form-label" for="inv-rate">Annual rate (APY %)</label>
          <input type="number" class="form-input" id="inv-rate" placeholder="18.5" step="0.01" min="0">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label" for="sa-compounding">Interest compounding</label>
          <select class="form-input" id="sa-compounding">
            <option value="daily" selected>Daily compound</option>
            <option value="monthly">Monthly compound</option>
            <option value="simple">Simple interest</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="sa-start-date">Start date</label>
          <input type="date" class="form-input" id="sa-start-date" value="${todayIso}">
        </div>
      </div>
      <div class="form-group" style="margin-bottom:20px;">
        <label class="form-label" for="inv-maturity">Maturity date (optional — leave blank if flexible)</label>
        <input type="date" class="form-input" id="inv-maturity">
      </div>
    `;
  } else {
    const stockOptions = state.gseCache.map(s =>
      `<option value="${escapeHtml(s.ticker)}">${escapeHtml(s.ticker)} - ${escapeHtml(s.name)} (₵${money(s.price).toFixed(2)})</option>`
    ).join('');

    fields = `
      <div class="form-group" style="margin-bottom:12px;">
        <label class="form-label">Select Stock from GSE Cache</label>
        <select class="form-input" id="stock-picker" onchange="onStockSelectChange(this.value)">
          ${stockOptions}
          <option value="CUSTOM">+ Add Custom / Unlisted Stock</option>
        </select>
      </div>

      <div id="custom-stock-inputs" style="display:none;">
        <div class="form-group" style="margin-bottom:12px;">
          <label class="form-label">Custom Ticker Symbol</label>
          <input type="text" class="form-input" id="custom-stock-ticker" maxlength="20" placeholder="e.g. UNIL">
        </div>
        <div class="form-group" style="margin-bottom:12px;">
          <label class="form-label">Company / Asset Name</label>
          <input type="text" class="form-input" id="custom-stock-name" maxlength="80" placeholder="e.g. Unilever Ghana PLC">
        </div>
        <div class="form-group" style="margin-bottom:12px;">
          <label class="form-label">Manual Current Price (GH₵)</label>
          <input type="number" class="form-input" id="custom-stock-price" placeholder="4.50" step="0.01" min="0">
        </div>
      </div>

      <div id="standard-stock-inputs">
        <div class="form-group" style="margin-bottom:12px;">
          <label class="form-label">Stock Ticker / Name</label>
          <input type="text" class="form-input" id="inv-name" maxlength="100" value="${escapeHtml(state.gseCache[0]?.ticker || 'MTNGH')}">
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Shares</label>
          <input type="number" class="form-input" id="inv-shares" placeholder="1000" step="any" min="0.0001">
        </div>
        <div class="form-group">
          <label class="form-label">Avg Buy Price (GH₵)</label>
          <input type="number" class="form-input" id="inv-buyprice" value="${money(state.gseCache[0]?.price || 1.15)}" step="0.01" min="0">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group" id="current-price-group">
          <label class="form-label">Current Market Price (GH₵)</label>
          <input type="number" class="form-input" id="inv-currentprice" value="${money(state.gseCache[0]?.price || 1.15)}" step="0.01" min="0">
        </div>
        <div class="form-group">
          <label class="form-label">Target Alert Type</label>
          <select class="form-input" id="inv-targettype">
            <option value="buy">Buy Target Alert</option>
            <option value="sell">Sell Target Alert</option>
          </select>
        </div>
      </div>
      <div class="form-group" style="margin-bottom:20px;">
        <label class="form-label">Target Trigger Price (GH₵) - optional</label>
        <input type="number" class="form-input" id="inv-targetprice" placeholder="1.00" step="0.01" min="0">
      </div>
    `;
  }

  container.innerHTML = fields + '<button class="btn btn-primary btn-full" type="button" id="saveInvBtn">Save investment</button>';
  const saveBtn = document.getElementById('saveInvBtn');
  if (saveBtn) saveBtn.addEventListener('click', saveInvestment);
}

function onStockSelectChange(val) {
  const stockPicker = document.getElementById('stock-picker');
  const selectedValue = val || (stockPicker ? stockPicker.value : '');
  const customContainer = document.getElementById('custom-stock-inputs');
  const standardInputs = document.getElementById('standard-stock-inputs');
  const nameEl = document.getElementById('inv-name');
  const buyPriceEl = document.getElementById('inv-buyprice');
  const currPriceEl = document.getElementById('inv-currentprice');

  if (selectedValue === 'CUSTOM') {
    if (customContainer) customContainer.style.display = 'block';
    if (standardInputs) standardInputs.style.display = 'none';
    if (nameEl) nameEl.value = '';
    if (buyPriceEl) buyPriceEl.value = '';
    if (currPriceEl) currPriceEl.value = '';
  } else {
    if (customContainer) customContainer.style.display = 'none';
    if (standardInputs) standardInputs.style.display = 'block';
    const stock = state.gseCache.find(s => s.ticker === selectedValue);
    if (stock) {
      if (nameEl) nameEl.value = stock.ticker;
      if (buyPriceEl) buyPriceEl.value = stock.price;
      if (currPriceEl) currPriceEl.value = stock.price;
    }
  }
}

async function saveInvestment() {
  const type = state.selectedType;
  const saveBtn = document.getElementById('saveInvBtn');

  if (type === 'stock') {
    const stockPicker = document.getElementById('stock-picker');
    const isCustom = Boolean(stockPicker && stockPicker.value === 'CUSTOM');

    let name = '';
    let currentPrice = 0;
    let buyPrice = 0;

    const sharesInput = document.getElementById('inv-shares');
    const shares = sharesInput ? parseFloat(sharesInput.value) : NaN;
    const buypriceInput = document.getElementById('inv-buyprice');

    if (isCustom) {
      const tickerInput = document.getElementById('custom-stock-ticker');
      const companyInput = document.getElementById('custom-stock-name');
      const customPriceInput = document.getElementById('custom-stock-price');

      const ticker = tickerInput ? tickerInput.value.trim().toUpperCase() : '';
      const company = companyInput ? companyInput.value.trim() : '';

      if (!ticker && !company) {
        toast('Please enter custom ticker or company name', 'error');
        return;
      }

      name = company ? `${ticker ? ticker + ' - ' : ''}${company}` : ticker;
      const customPriceVal = customPriceInput && customPriceInput.value ? parseFloat(customPriceInput.value) : NaN;
      buyPrice = buypriceInput && buypriceInput.value ? parseFloat(buypriceInput.value) : (isNaN(customPriceVal) ? 0 : customPriceVal);
      currentPrice = !isNaN(customPriceVal) ? customPriceVal : buyPrice;
    } else {
      const nameInput = document.getElementById('inv-name');
      const currpriceInput = document.getElementById('inv-currentprice');

      name = nameInput ? nameInput.value.trim() : '';
      buyPrice = buypriceInput ? parseFloat(buypriceInput.value) : NaN;
      currentPrice = currpriceInput && currpriceInput.value ? parseFloat(currpriceInput.value) : buyPrice;
    }

    const targetpriceInput = document.getElementById('inv-targetprice');
    const targettypeInput = document.getElementById('inv-targettype');
    const targetPrice = targetpriceInput ? parseFloat(targetpriceInput.value) : NaN;
    const targetType = targettypeInput ? targettypeInput.value : 'buy';

    if (!name) { toast('Please enter a stock name or ticker', 'error'); return; }
    if (isNaN(shares) || shares <= 0) { toast('Please enter a valid number of shares', 'error'); return; }
    if (isNaN(buyPrice) || buyPrice <= 0) { toast('Please enter a valid buy price', 'error'); return; }

    const inv = {
      type,
      name,
      principal_or_shares: shares,
      rate_or_buyprice: buyPrice,
      current_price: isNaN(currentPrice) || currentPrice <= 0 ? buyPrice : currentPrice,
      target_price: isNaN(targetPrice) ? null : targetPrice,
      target_type: targetType,
      is_custom: isCustom,
      maturity_date: null
    };

    const ok = await addInvestment(inv, saveBtn);
    if (ok) closeModal();
  } else if (type === 'savings_app') {
    const providerSel = document.getElementById('sa-provider-select')?.value || 'Achieve by Petra';
    const customProv = clampText(document.getElementById('sa-custom-provider')?.value || '', 60);
    const provider = providerSel === 'Custom' ? (customProv || 'Savings app') : providerSel;
    const currency = document.getElementById('sa-currency')?.value === 'USD' ? 'USD' : 'GHS';
    const name = clampText(document.getElementById('inv-name')?.value || '', 100);
    const principal = round2(parseNum(document.getElementById('inv-principal')?.value || 0));
    const rate = parseNum(document.getElementById('inv-rate')?.value || 0);
    const compounding = document.getElementById('sa-compounding')?.value || 'daily';
    const startDate = document.getElementById('sa-start-date')?.value || new Date().toISOString().split('T')[0];
    const maturity = document.getElementById('inv-maturity')?.value || null;

    if (!name || principal <= 0 || isNaN(rate) || rate < 0) {
      toast('Enter a plan name, opening deposit, and interest rate', 'error');
      return;
    }

    const inv = {
      type: 'savings_app',
      name,
      provider,
      currency,
      compounding,
      start_date: startDate,
      principal_or_shares: principal,
      rate_or_buyprice: rate,
      maturity_date: maturity,
      target_price: null,
      current_price: null,
      target_type: null,
      contributions: [
        {
          id: uuid(),
          date: startDate,
          type: 'deposit',
          amount: principal,
          rate,
          notes: 'Opening deposit',
          created_at: new Date().toISOString()
        }
      ]
    };

    const ok = await addInvestment(inv, saveBtn);
    if (ok) {
      switchTab('savings');
      closeModal();
    }
  } else {
    const nameInput = document.getElementById('inv-name');
    const name = nameInput ? nameInput.value.trim() : '';
    const principalInput = document.getElementById('inv-principal');
    const rateInput = document.getElementById('inv-rate');
    const maturityInput = document.getElementById('inv-maturity');

    const principal = principalInput ? parseFloat(principalInput.value) : NaN;
    const rate = rateInput ? parseFloat(rateInput.value) : NaN;
    const maturity = maturityInput ? maturityInput.value : '';

    if (!name || isNaN(principal) || principal <= 0 || isNaN(rate) || !maturity) {
      toast('Please fill all required investment fields with valid values', 'error');
      return;
    }

    const inv = {
      type,
      name,
      principal_or_shares: principal,
      rate_or_buyprice: rate,
      maturity_date: maturity,
      target_price: null,
      current_price: null,
      target_type: null
    };

    const ok = await addInvestment(inv, saveBtn);
    if (ok) closeModal();
  }
}

function onSavingsProviderChange(val) {
  const customWrap = document.getElementById('sa-custom-provider-wrap');
  const nameEl = document.getElementById('inv-name');
  if (customWrap) customWrap.style.display = val === 'Custom' ? 'block' : 'none';
  if (nameEl && val !== 'Custom') {
    if (val === 'Achieve by Petra') nameEl.value = 'DigiSave';
    else nameEl.value = val;
  }
}

function openSavingsAppActionModal(invId, defaultAction = 'deposit') {
  const inv = state.investments.find(i => i.id === invId);
  if (!inv) return;
  populateAccountSelects();
  const modal = document.getElementById('savingsAppActionModalOverlay');
  if (!modal) return;
  const idEl = document.getElementById('saActionInvId');
  const titleEl = document.getElementById('saActionModalTitle');
  const typeEl = document.getElementById('saActionType');
  const amtEl = document.getElementById('saActionAmount');
  const rateEl = document.getElementById('saActionRate');
  const dateEl = document.getElementById('saActionDate');
  const notesEl = document.getElementById('saActionNotes');
  const linkEl = document.getElementById('saLinkAccount');

  if (idEl) idEl.value = invId;
  if (titleEl) titleEl.textContent = `${inv.name} (${inv.provider || 'Savings app'})`;
  if (typeEl) typeEl.value = defaultAction;
  if (amtEl) amtEl.value = '';
  if (rateEl) rateEl.value = money(inv.rate_or_buyprice || 0);
  if (dateEl) dateEl.value = new Date().toISOString().split('T')[0];
  if (notesEl) notesEl.value = '';
  if (linkEl) linkEl.value = '';

  onSavingsAppActionTypeChange();
  modal.classList.add('active');
}

function closeSavingsAppActionModal() {
  const modal = document.getElementById('savingsAppActionModalOverlay');
  if (modal) modal.classList.remove('active');
}

function onSavingsAppActionTypeChange() {
  const actionType = document.getElementById('saActionType')?.value || 'deposit';
  const amtGroup = document.getElementById('saActionAmountGroup');
  const amtLbl = document.getElementById('saActionAmountLabel');
  const rateGroup = document.getElementById('saActionRateGroup');
  const linkGroup = document.getElementById('saLinkAccountGroup');
  const invId = document.getElementById('saActionInvId')?.value;
  const inv = state.investments.find(i => i.id === invId);
  const curSym = inv && inv.currency === 'USD' ? 'US$' : 'GH₵';

  const isRate = actionType === 'rate_change';
  const isFlow = actionType === 'deposit' || actionType === 'withdrawal';
  if (amtGroup) amtGroup.style.display = isRate ? 'none' : '';
  if (rateGroup) rateGroup.style.display = isRate ? '' : 'none';
  if (linkGroup) linkGroup.style.display = isFlow ? '' : 'none';
  if (amtLbl) {
    amtLbl.textContent = actionType === 'sync'
      ? `Actual balance shown in app (${curSym})`
      : actionType === 'withdrawal'
        ? `Withdrawal amount (${curSym})`
        : `Deposit amount (${curSym})`;
  }
}

async function submitSavingsAppAction() {
  if (!requireOnlineOrToast()) return;
  const invId = document.getElementById('saActionInvId')?.value;
  const inv = state.investments.find(i => i.id === invId);
  if (!inv) return;

  const actionType = document.getElementById('saActionType')?.value || 'deposit';
  const amount = round2(parseNum(document.getElementById('saActionAmount')?.value || 0));
  const rate = parseNum(document.getElementById('saActionRate')?.value || 0);
  const date = document.getElementById('saActionDate')?.value || new Date().toISOString().split('T')[0];
  const linkAccKey = document.getElementById('saLinkAccount')?.value || '';
  const notes = clampText(document.getElementById('saActionNotes')?.value || '', 200);
  const btn = document.getElementById('saveSaActionBtn');

  if (actionType !== 'rate_change' && amount <= 0 && !(actionType === 'sync' && amount >= 0)) {
    toast('Enter a valid amount', 'error');
    return;
  }
  if (actionType === 'rate_change' && (isNaN(rate) || rate < 0)) {
    toast('Enter a valid annual rate (%)', 'error');
    return;
  }

  await withBusy(`saAction:${invId}`, btn, async () => {
    const snap = snapshotSettings();
    const accSnap = snapshotAccountsState();
    try {
      const existingEvents = Array.isArray(inv.contributions) && inv.contributions.length > 0
        ? [...inv.contributions]
        : [{
            id: 'opening',
            date: inv.start_date || (inv.created_at ? inv.created_at.split('T')[0] : date),
            type: 'deposit',
            amount: money(inv.principal_or_shares),
            rate: money(inv.rate_or_buyprice || 0),
            notes: 'Opening deposit'
          }];

      const newEvent = {
        id: uuid(),
        date,
        type: actionType,
        amount: actionType === 'rate_change' ? 0 : amount,
        rate: actionType === 'rate_change' ? rate : undefined,
        notes: notes || (actionType === 'sync' ? 'Synced balance' : actionType === 'rate_change' ? `APY updated to ${rate}%` : ''),
        created_at: new Date().toISOString()
      };
      const updatedContributions = [...existingEvents, newEvent];

      const patch = {
        contributions: updatedContributions
      };
      if (actionType === 'rate_change') {
        patch.rate_or_buyprice = rate;
      }
      if (actionType === 'sync') {
        patch.synced_balance = amount;
        patch.synced_at = new Date().toISOString();
      }
      const nextPreview = computeSavingsAppMetrics({ ...inv, ...patch });
      patch.principal_or_shares = nextPreview.principal;

      const updatedInv = await window.AuraCloud.updateRow('investments', state.authUser.id, invId, patch);
      Object.assign(inv, updatedInv, patch);

      if (linkAccKey && (actionType === 'deposit' || actionType === 'withdrawal')) {
        const amtGhs = toGhsAmount(amount, inv.currency === 'USD' ? 'USD' : 'GHS');
        const cashDelta = actionType === 'deposit' ? -amtGhs : amtGhs;
        const touchedAcc = applyCashflowToAccount(linkAccKey, cashDelta);
        await persistAccountAndProfile([touchedAcc]);
      }

      computeNetWorthHistory();
      renderAll();
      closeSavingsAppActionModal();
      toast('Savings app updated', 'success');
    } catch (err) {
      restoreSettings(snap);
      restoreAccountsState(accSnap);
      toast(`Failed to update savings app: ${err.message}`, 'error');
    }
  });
}

// ---- Reports & PDF Exports ----
function exportCsv() {
  const header = ['Type', 'Category/Name', 'Amount/Principal', 'Rate/BuyPrice', 'Date', 'Notes'];
  const expenseRows = state.expenses.map(e => ['Expense', getCategoryMeta(e.category, 'expense').label, e.amount, '', e.expense_date || e.created_at, e.notes || '']);
  const incomeRows = state.incomes.map(i => ['Income', getCategoryMeta(i.category, 'income').label, i.amount, '', i.income_date || i.created_at, i.notes || '']);
  const investmentRows = state.investments.map(i => ['Investment', i.name, i.principal_or_shares, i.rate_or_buyprice || '', i.maturity_date || i.created_at, i.type === 'savings_app' ? `savings_app (${i.provider || 'App'})` : i.type]);

  const csvContent = [header, ...expenseRows, ...incomeRows, ...investmentRows]
    .map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `dycson-economicos-export-${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  toast('CSV report downloaded', 'success');
}

function getPdfExportContainer() {
  let container = document.getElementById('pdf-export-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'pdf-export-container';
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.top = '-9999px';
    container.style.width = '800px';
    container.style.background = '#ffffff';
    container.style.color = '#0f172a';
    container.style.zIndex = '-9999';
    document.body.appendChild(container);
  }
  container.innerHTML = '';
  return container;
}

function exportPdf() {
  const container = getPdfExportContainer();
  const element = document.createElement('div');
  element.style.padding = '36px 40px';
  element.style.background = '#ffffff';
  element.style.color = '#0f172a';
  element.style.fontFamily = 'system-ui, -apple-system, sans-serif';
  element.style.lineHeight = '1.15';

  const userEmail = state.authUser ? state.authUser.email : getUserDisplayName();
  const nowStr = new Date().toLocaleDateString('en-GH', { year: 'numeric', month: 'long', day: 'numeric' });
  const nw = getNetWorth();
  const liquid = getSpendableLiquidCash();
  const locked = getLockedTotal();
  const stockVal = getStockTotal();

  const bankAmt = getBankCash();
  const homeAmt = getHomeCash();
  const usdAmt = getUsdHomeCash();
  const usdGhsAmt = getUsdHomeCashInGhs();

  const investmentsRows = state.investments.map(inv => {
    const val = getInvestmentValue(inv);
    const rate = inv.type === 'stock' ? `Buy ₵${money(inv.rate_or_buyprice).toFixed(2)}` : `${money(inv.rate_or_buyprice).toFixed(2)}%`;
    const mat = inv.maturity_date ? fmtDate(inv.maturity_date) : (inv.type === 'stock' ? 'Equity Holding' : inv.type === 'savings_app' ? 'Open-Ended' : 'N/A');
    const typeLabel = inv.type === 'tbill' ? 'Treasury Bill' : inv.type === 'gcb_master_wealth' ? 'GCB Wealth' : inv.type === 'savings_app' ? `Savings App (${inv.provider || 'App'})` : 'GSE Stock';
    return `
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding:10px 12px; font-weight:600;">${escapeHtml(inv.name)}</td>
        <td style="padding:10px 12px; color:#475569;">${escapeHtml(typeLabel)}</td>
        <td style="padding:10px 12px; text-align:right; font-variant-numeric:tabular-nums;">${escapeHtml(fmtGhs(inv.principal_or_shares))}</td>
        <td style="padding:10px 12px; text-align:right;">${escapeHtml(rate)}</td>
        <td style="padding:10px 12px; text-align:right;">${escapeHtml(mat)}</td>
        <td style="padding:10px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(val))}</td>
      </tr>
    `;
  }).join('');

  const activeAssetRows = (Array.isArray(state.accounts) && state.accounts.length > 0 ? getAssetAccounts() : null);
  const liquidRowsHtml = activeAssetRows
    ? activeAssetRows.map(acc => {
        const cur = acc.currency || 'GHS';
        const nativeText = cur === 'USD' ? `$${money(acc.balance).toFixed(2)} USD` : fmtGhs(acc.balance);
        const ghsText = fmtGhs(getAccountBalanceInGhs(acc));
        return `
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">${escapeHtml(acc.name)}</td>
          <td style="padding:8px 12px; text-align:right;">${escapeHtml(nativeText)}</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(ghsText)}</td>
        </tr>`;
      }).join('')
    : `
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">Bank Account (Savings)</td>
          <td style="padding:8px 12px; text-align:right;">${escapeHtml(fmtGhs(bankAmt))}</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(bankAmt))}</td>
        </tr>
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">MTN Mobile Money</td>
          <td style="padding:8px 12px; text-align:right;">${escapeHtml(fmtGhs(getMtnMomoCash()))}</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(getMtnMomoCash()))}</td>
        </tr>
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">Telecel Cash</td>
          <td style="padding:8px 12px; text-align:right;">${escapeHtml(fmtGhs(getTelecelCash()))}</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(getTelecelCash()))}</td>
        </tr>
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">AT Money</td>
          <td style="padding:8px 12px; text-align:right;">${escapeHtml(fmtGhs(getAtMoneyCash()))}</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(getAtMoneyCash()))}</td>
        </tr>
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">Physical Home Cash</td>
          <td style="padding:8px 12px; text-align:right;">${escapeHtml(fmtGhs(homeAmt))}</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(homeAmt))}</td>
        </tr>
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">USD Home Cash Vault</td>
          <td style="padding:8px 12px; text-align:right;">$${usdAmt.toFixed(2)} USD</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(usdGhsAmt))}</td>
        </tr>`;

  element.innerHTML = `
    <div style="border-bottom: 2px solid #0f172a; padding-bottom: 18px; margin-bottom: 24px; display:flex; justify-content:space-between; align-items:flex-end;">
      <div>
        <h1 style="margin:0; font-size:24px; font-weight:800; color:#0f172a; letter-spacing:-0.02em;">DYCSON ECONOMICOS</h1>
        <div style="font-size:13px; color:#0f172a; margin-top:4px; font-weight:700; text-transform:uppercase; letter-spacing:0.05em;">VERIFIED STATEMENT OF ASSETS</div>
        <div style="font-size:11px; color:#64748b; margin-top:3px; font-style:italic;">Engineered via Dycson EconomicOS Core</div>
      </div>
      <div style="text-align:right; font-size:12px; color:#475569;">
        <div><strong>Account Holder:</strong> ${escapeHtml(userEmail)}</div>
        <div><strong>Statement Date:</strong> ${escapeHtml(nowStr)}</div>
      </div>
    </div>

    <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:16px; margin-bottom:28px;">
      <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:16px; border-radius:10px;">
        <div style="font-size:11px; text-transform:uppercase; color:#64748b; font-weight:700; letter-spacing:0.05em;">Total Net Worth</div>
        <div style="font-size:22px; font-weight:800; color:#0f172a; margin-top:4px; font-variant-numeric:tabular-nums;">${escapeHtml(fmtGhs(nw))}</div>
      </div>
      <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:16px; border-radius:10px;">
        <div style="font-size:11px; text-transform:uppercase; color:#64748b; font-weight:700; letter-spacing:0.05em;">Spendable Liquid Cash</div>
        <div style="font-size:22px; font-weight:800; color:#0284c7; margin-top:4px; font-variant-numeric:tabular-nums;">${escapeHtml(fmtGhs(liquid))}</div>
      </div>
      <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:16px; border-radius:10px;">
        <div style="font-size:11px; text-transform:uppercase; color:#64748b; font-weight:700; letter-spacing:0.05em;">Locked Investments</div>
        <div style="font-size:22px; font-weight:800; color:#4f46e5; margin-top:4px; font-variant-numeric:tabular-nums;">${escapeHtml(fmtGhs(locked + stockVal))}</div>
      </div>
    </div>

    <h3 style="font-size:13px; text-transform:uppercase; letter-spacing:0.06em; color:#0f172a; margin-bottom:10px; font-weight:700; border-bottom:1px solid #cbd5e1; padding-bottom:6px;">1. Spendable Liquid Cash Vaults</h3>
    <table style="width:100%; border-collapse:collapse; margin-bottom:28px; font-size:13px;">
      <thead>
        <tr style="background:#f1f5f9; text-align:left; color:#475569; font-weight:700;">
          <th style="padding:8px 12px; border-bottom:1px solid #cbd5e1;">Asset Vault</th>
          <th style="padding:8px 12px; border-bottom:1px solid #cbd5e1; text-align:right;">Native Balance</th>
          <th style="padding:8px 12px; border-bottom:1px solid #cbd5e1; text-align:right;">GH₵ Equivalent</th>
        </tr>
      </thead>
      <tbody>
        ${liquidRowsHtml}
      </tbody>
    </table>

    <h3 style="font-size:13px; text-transform:uppercase; letter-spacing:0.06em; color:#0f172a; margin-bottom:10px; font-weight:700; border-bottom:1px solid #cbd5e1; padding-bottom:6px;">2. Investment Holdings &amp; Asset Breakdown</h3>
    <table style="width:100%; border-collapse:collapse; margin-bottom:28px; font-size:13px;">
      <thead>
        <tr style="background:#f1f5f9; text-align:left; color:#475569; font-weight:700;">
          <th style="padding:8px 12px; border-bottom:1px solid #cbd5e1;">Instrument Name</th>
          <th style="padding:8px 12px; border-bottom:1px solid #cbd5e1;">Type</th>
          <th style="padding:8px 12px; border-bottom:1px solid #cbd5e1; text-align:right;">Principal / Shares</th>
          <th style="padding:8px 12px; border-bottom:1px solid #cbd5e1; text-align:right;">Rate / Price</th>
          <th style="padding:8px 12px; border-bottom:1px solid #cbd5e1; text-align:right;">Maturity Date</th>
          <th style="padding:8px 12px; border-bottom:1px solid #cbd5e1; text-align:right;">Current Value</th>
        </tr>
      </thead>
      <tbody>
        ${investmentsRows || '<tr><td colspan="6" style="padding:12px; text-align:center; color:#94a3b8;">No investment positions recorded</td></tr>'}
      </tbody>
    </table>

    <div style="margin-top:40px; border-top:1px solid #cbd5e1; padding-top:14px; text-align:center; font-size:11px; color:#64748b;">
      Self-reported financial statement compiled via Dycson EconomicOS Core for proof of funds verification.
    </div>
  `;

  container.appendChild(element);

  if (typeof html2pdf !== 'undefined') {
    const opt = {
      margin: 0.4,
      filename: `dycson-proof-statement-${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save().then(() => {
      container.innerHTML = '';
      toast('Proof of Funds PDF statement downloaded', 'success');
    }).catch(() => {
      container.innerHTML = '';
      window.print();
    });
  } else {
    window.print();
    container.innerHTML = '';
  }
}

const exportPDFReport = exportPdf;

function initStatementDatePickers() {
  const startEl = document.getElementById('statement-start-date');
  const endEl = document.getElementById('statement-end-date');
  const now = new Date();
  if (startEl && !startEl.value) {
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    startEl.value = firstDay.toISOString().split('T')[0];
  }
  if (endEl && !endEl.value) {
    endEl.value = now.toISOString().split('T')[0];
  }
}

function exportExpenditureStatement() {
  const startEl = document.getElementById('statement-start-date');
  const endEl = document.getElementById('statement-end-date');

  let startDate = startEl && startEl.value ? new Date(startEl.value + 'T00:00:00') : new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let endDate = endEl && endEl.value ? new Date(endEl.value + 'T23:59:59') : new Date();

  if (isNaN(startDate.getTime())) startDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  if (isNaN(endDate.getTime())) endDate = new Date();

  const expInRange = (state.expenses || []).filter(e => {
    const d = new Date(e.expense_date || e.created_at);
    return d >= startDate && d <= endDate;
  });

  const incInRange = (state.incomes || []).filter(i => {
    const d = new Date(i.income_date || i.created_at);
    return d >= startDate && d <= endDate;
  });

  const totalExpense = sumExp(expInRange);
  const totalIncome = sumExp(incInRange);
  const netCashFlow = totalIncome - totalExpense;

  const ledger = [
    ...incInRange.map(i => ({
      date: i.income_date || i.created_at,
      source: getVaultName(i.dest || 'bank_cash'),
      category: getCategoryMeta(i.category, 'income').label || i.category || 'Income',
      description: i.notes || 'Income deposit',
      type: '+',
      amount: money(i.amount)
    })),
    ...expInRange.map(e => ({
      date: e.expense_date || e.created_at,
      source: getVaultName(e.source || 'mtn_momo_cash'),
      category: getCategoryMeta(e.category, 'expense').label || e.category || 'Expense',
      description: e.notes || 'Expense payout',
      type: '-',
      amount: money(e.amount)
    }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  const holder = (state.authUser && state.authUser.email) ? state.authUser.email : getUserDisplayName();
  const periodStr = `${fmtDate(startDate)} - ${fmtDate(endDate)}`;

  const container = getPdfExportContainer();
  const element = document.createElement('div');
  element.style.padding = '24px';
  element.style.fontFamily = "'IBM Plex Sans', -apple-system, sans-serif";
  element.style.color = '#0f172a';
  element.style.background = '#ffffff';

  const activeAssetRows = (Array.isArray(state.accounts) && state.accounts.length > 0 ? getAssetAccounts() : null);
  const liquidRowsHtml = activeAssetRows
    ? activeAssetRows.map(acc => {
        const cur = acc.currency || 'GHS';
        const nativeText = cur === 'USD' ? `$${money(acc.balance).toFixed(2)} USD` : fmtGhs(acc.balance);
        const ghsText = fmtGhs(getAccountBalanceInGhs(acc));
        return `
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">${escapeHtml(acc.name)}</td>
          <td style="padding:8px 12px; text-align:right;">${escapeHtml(nativeText)}</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(ghsText)}</td>
        </tr>`;
      }).join('')
    : `
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">Bank Account (Savings)</td>
          <td style="padding:8px 12px; text-align:right;">${escapeHtml(fmtGhs(bankAmt))}</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(bankAmt))}</td>
        </tr>
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">MTN Mobile Money</td>
          <td style="padding:8px 12px; text-align:right;">${escapeHtml(fmtGhs(getMtnMomoCash()))}</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(getMtnMomoCash()))}</td>
        </tr>
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">Telecel Cash</td>
          <td style="padding:8px 12px; text-align:right;">${escapeHtml(fmtGhs(getTelecelCash()))}</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(getTelecelCash()))}</td>
        </tr>
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">AT Money</td>
          <td style="padding:8px 12px; text-align:right;">${escapeHtml(fmtGhs(getAtMoneyCash()))}</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(getAtMoneyCash()))}</td>
        </tr>
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">Physical Home Cash</td>
          <td style="padding:8px 12px; text-align:right;">${escapeHtml(fmtGhs(homeAmt))}</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(homeAmt))}</td>
        </tr>
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding:8px 12px; font-weight:600;">USD Home Cash Vault</td>
          <td style="padding:8px 12px; text-align:right;">$${usdAmt.toFixed(2)} USD</td>
          <td style="padding:8px 12px; text-align:right; font-weight:700;">${escapeHtml(fmtGhs(usdGhsAmt))}</td>
        </tr>`;

  element.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #0f172a; padding-bottom:12px; margin-bottom:16px;">
      <div>
        <h1 style="margin:0; font-size:20px; font-weight:800; color:#0f172a; letter-spacing:-0.02em;">DYCSON ECONOMICOS - ACCOUNT STATEMENT</h1>
        <div style="font-size:12px; color:#64748b; margin-top:4px; font-weight:600; text-transform:uppercase;">Official Expenditure Statement</div>
      </div>
      <div style="text-align:right; font-size:12px; color:#475569;">
        <div><strong>Account Holder:</strong> ${escapeHtml(holder)}</div>
        <div><strong>Statement Period:</strong> ${escapeHtml(periodStr)}</div>
        <div><strong>Generated:</strong> ${escapeHtml(fmtDate(new Date()))}</div>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:12px; margin-bottom:20px;">
      <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px;">
        <div style="font-size:10px; text-transform:uppercase; color:#64748b; font-weight:700;">Total Received</div>
        <div style="font-size:18px; font-weight:700; color:#059669; margin-top:4px;">${escapeHtml(fmt(totalIncome))}</div>
      </div>
      <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px;">
        <div style="font-size:10px; text-transform:uppercase; color:#64748b; font-weight:700;">Total Spent</div>
        <div style="font-size:18px; font-weight:700; color:#dc2626; margin-top:4px;">${escapeHtml(fmt(totalExpense))}</div>
      </div>
      <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px;">
        <div style="font-size:10px; text-transform:uppercase; color:#64748b; font-weight:700;">Net Change</div>
        <div style="font-size:18px; font-weight:700; color:${netCashFlow >= 0 ? '#059669' : '#dc2626'}; margin-top:4px;">${escapeHtml(fmt(netCashFlow))}</div>
      </div>
    </div>

    <table style="width:100%; border-collapse:collapse; font-size:11px;">
      <thead>
        <tr style="background:#f1f5f9; text-align:left;">
          <th style="padding:8px; border:1px solid #cbd5e1; font-weight:700;">Date</th>
          <th style="padding:8px; border:1px solid #cbd5e1; font-weight:700;">Vault</th>
          <th style="padding:8px; border:1px solid #cbd5e1; font-weight:700;">Category</th>
          <th style="padding:8px; border:1px solid #cbd5e1; font-weight:700;">Description</th>
          <th style="padding:8px; border:1px solid #cbd5e1; font-weight:700; text-align:center;">Type</th>
          <th style="padding:8px; border:1px solid #cbd5e1; font-weight:700; text-align:right;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${ledger.length === 0 ? `
          <tr>
            <td colspan="6" style="padding:16px; text-align:center; color:#64748b; border:1px solid #cbd5e1;">
              No transactions recorded for the selected period (${escapeHtml(periodStr)}).
            </td>
          </tr>
        ` : ledger.map(item => `
          <tr style="border-bottom:1px solid #e2e8f0;">
            <td style="padding:6px 8px; border:1px solid #e2e8f0;">${escapeHtml(fmtDate(item.date))}</td>
            <td style="padding:6px 8px; border:1px solid #e2e8f0;">${escapeHtml(item.source)}</td>
            <td style="padding:6px 8px; border:1px solid #e2e8f0;">${escapeHtml(item.category)}</td>
            <td style="padding:6px 8px; border:1px solid #e2e8f0;">${escapeHtml(item.description)}</td>
            <td style="padding:6px 8px; border:1px solid #e2e8f0; text-align:center; font-weight:700; color:${item.type === '+' ? '#059669' : '#dc2626'};">${escapeHtml(item.type)}</td>
            <td style="padding:6px 8px; border:1px solid #e2e8f0; text-align:right; font-weight:700; color:${item.type === '+' ? '#059669' : '#dc2626'};">${escapeHtml(fmt(item.amount))}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <div style="margin-top:24px; border-top:1px solid #cbd5e1; padding-top:10px; text-align:center; font-size:10px; color:#64748b;">
      Statement generated from Dycson EconomicOS. For official personal records and expenditure audit.
    </div>
  `;

  container.appendChild(element);

  if (typeof html2pdf !== 'undefined') {
    const opt = {
      margin: 0.4,
      filename: `dycson-expenditure-statement-${startEl && startEl.value ? startEl.value : 'start'}-to-${endEl && endEl.value ? endEl.value : 'end'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save().then(() => {
      container.innerHTML = '';
      toast('Expenditure Statement PDF downloaded', 'success');
    }).catch(() => {
      container.innerHTML = '';
      window.print();
    });
  } else {
    window.print();
    container.innerHTML = '';
  }
}

const exportStatementPDF = exportExpenditureStatement;

// ---- Fee Estimator & 1-Click Salary Allocation ----
function calculateDefaultFee(amount) {
  const taxable = Math.max(0, money(amount) - 100);
  return parseFloat((taxable * 0.01).toFixed(2));
}

function toggleFeeInput(prefix) {
  const toggle = document.getElementById(`${prefix}FeeToggle`);
  const container = document.getElementById(`${prefix}FeeContainer`);
  const amountInput = document.getElementById(`${prefix}Amount`);
  const feeInput = document.getElementById(`${prefix}FeeAmount`);

  if (!toggle || !container) return;
  if (toggle.checked) {
    container.style.display = 'block';
    if (feeInput && (!feeInput.value || parseFloat(feeInput.value) === 0)) {
      const amt = amountInput ? parseFloat(amountInput.value) || 0 : 0;
      feeInput.value = calculateDefaultFee(amt);
    }
  } else {
    container.style.display = 'none';
    if (feeInput) feeInput.value = '';
  }
}

function onFeeAmountInput(prefix, val) {
  const toggle = document.getElementById(`${prefix}FeeToggle`);
  const feeInput = document.getElementById(`${prefix}FeeAmount`);
  if (toggle && toggle.checked && feeInput) {
    feeInput.value = calculateDefaultFee(val);
  }
}

function getOrdinalSuffix(i) {
  const j = i % 10;
  const k = i % 100;
  if (j === 1 && k !== 11) return 'st';
  if (j === 2 && k !== 12) return 'nd';
  if (j === 3 && k !== 13) return 'rd';
  return 'th';
}

function openPayAllocationModal(salaryAmt, cycleKey) {
  const modal = document.getElementById('payAllocationModalOverlay');
  if (!modal) return;
  const rule = state.settings.payAllocation || { tbills: 500, savings: 300, momo: 1100 };
  const tEl = document.getElementById('modalAllocTbills');
  const sEl = document.getElementById('modalAllocSavings');
  const mEl = document.getElementById('modalAllocMomo');
  const cEl = document.getElementById('allocModalCycle');

  if (tEl) tEl.value = rule.tbills || 0;
  if (sEl) sEl.value = rule.savings || 0;
  if (mEl) mEl.value = rule.momo || 0;
  if (cEl) cEl.textContent = cycleKey || `${new Date().getFullYear()}-${new Date().getMonth() + 1}`;

  modal.classList.add('active');
}

function closePayAllocationModal() {
  const modal = document.getElementById('payAllocationModalOverlay');
  if (modal) modal.classList.remove('active');
}

async function confirmPayAllocation() {
  if (!requireOnlineOrToast()) return;
  const tVal = round2(Math.max(0, parseNum(document.getElementById('modalAllocTbills').value)));
  const sVal = round2(Math.max(0, parseNum(document.getElementById('modalAllocSavings').value)));
  const mVal = round2(Math.max(0, parseNum(document.getElementById('modalAllocMomo').value)));
  const btn = document.getElementById('confirmAllocBtn');

  await withBusy('confirmPayAlloc', btn, async () => {
    const snap = snapshotSettings();
    const accSnap = snapshotAccountsState();
    try {
      const bAcc = sVal > 0 ? adjustVault('bank_cash', sVal) : null;
      const mAcc = mVal > 0 ? adjustVault('mtn_momo_cash', mVal) : null;

      const now = new Date();
      const cycleKey = `${now.getFullYear()}-${now.getMonth() + 1}`;
      state.settings.lastPayAllocationCycle = cycleKey;

      await persistAccountAndProfile([bAcc, mAcc]);

      const statusEl = document.getElementById('lastAllocStatus');
      if (statusEl) statusEl.textContent = `Last run: ${cycleKey}`;

      computeNetWorthHistory();
      closePayAllocationModal();
      renderAll();

      if (tVal > 0) {
        toast(`Allocated GH₵${sVal.toFixed(2)} to Bank & GH₵${mVal.toFixed(2)} to MoMo. Opening T-Bill form...`, 'success');
        setTimeout(() => {
          state.selectedType = 'tbill';
          openModal();
          const principalInput = document.getElementById('inv-principal');
          if (principalInput) principalInput.value = tVal;
        }, 450);
      } else {
        toast('Salary allocated successfully across cash vaults!', 'success');
      }
    } catch (err) {
      restoreSettings(snap);
      restoreAccountsState(accSnap);
      toast(`Failed to route allocation: ${err.message}`, 'error');
    }
  });
}

// ---- Debts & Receivables Micro-Ledger Engine ----
function openAddDebtModal() {
  const modal = document.getElementById('debtModalOverlay');
  if (modal) modal.classList.add('active');
}

function closeDebtModal() {
  const modal = document.getElementById('debtModalOverlay');
  const form = document.getElementById('debtForm');
  if (modal) {
    modal.classList.remove('active');
    delete modal.dataset.editingId;
  }
  if (form) delete form.dataset.editingId;
}

function editDebt(id) {
  const debt = state.debts.find(d => d.id === id);
  if (!debt) return;

  const modal = document.getElementById('debtModalOverlay');
  const form = document.getElementById('debtForm');
  if (modal) modal.dataset.editingId = id;
  if (form) form.dataset.editingId = id;

  const dirEl = document.getElementById('debtDirection');
  const cpEl = document.getElementById('debtCounterparty');
  const amtEl = document.getElementById('debtAmount');
  const dueEl = document.getElementById('debtDueDate');
  const notesEl = document.getElementById('debtNotes');

  if (dirEl) dirEl.value = debt.direction;
  if (cpEl) cpEl.value = debt.counterparty;
  if (amtEl) amtEl.value = debt.amount;
  if (dueEl) dueEl.value = debt.due_date || '';
  if (notesEl) notesEl.value = debt.notes || '';

  openAddDebtModal();
}

async function saveDebt() {
  if (!requireOnlineOrToast()) return;
  const modal = document.getElementById('debtModalOverlay');
  const form = document.getElementById('debtForm');
  const editingId = (modal && modal.dataset.editingId) || (form && form.dataset.editingId);
  const btn = document.getElementById('saveDebtBtn');

  const direction = document.getElementById('debtDirection').value;
  const counterparty = clampText(document.getElementById('debtCounterparty').value, 100);
  const amount = round2(parseNum(document.getElementById('debtAmount').value));
  const dueDate = document.getElementById('debtDueDate').value || null;
  const notes = clampText(document.getElementById('debtNotes').value, 500);

  if (!counterparty) { toast('Please enter counterparty name', 'error'); return; }
  if (amount <= 0) { toast('Please enter a valid debt amount', 'error'); return; }

  await withBusy('saveDebt', btn, async () => {
    try {
      if (editingId) {
        const idx = state.debts.findIndex(d => d.id === editingId);
        if (idx !== -1) {
          const existing = state.debts[idx];
          const repaid = money(existing.amount_repaid || 0);
          const status = repaid >= amount ? 'settled' : repaid > 0 ? 'partial' : 'outstanding';
          const patch = {
            direction,
            counterparty,
            amount,
            status,
            due_date: dueDate,
            notes,
            updated_at: new Date().toISOString()
          };
          const updated = await window.AuraCloud.updateRow('debts', state.authUser.id, editingId, patch);
          state.debts[idx] = { ...existing, ...updated };
          renderDebts();
          closeDebtModal();
          toast('Debt record updated', 'success');
        }
      } else {
        const debt = {
          id: uuid(),
          direction,
          counterparty,
          amount,
          amount_repaid: 0,
          status: 'outstanding',
          due_date: dueDate,
          notes,
          created_at: new Date().toISOString()
        };
        const saved = await window.AuraCloud.insertRow('debts', state.authUser.id, debt);
        if (!state.debts.some(d => d.id === saved.id)) {
          state.debts.unshift(saved);
        }
        renderDebts();
        closeDebtModal();
        toast(`${direction === 'lent' ? 'Receivable' : 'Payable'} debt recorded`, 'success');
      }

      document.getElementById('debtCounterparty').value = '';
      document.getElementById('debtAmount').value = '';
      document.getElementById('debtDueDate').value = '';
      document.getElementById('debtNotes').value = '';
    } catch (err) {
      toast(`Failed to save debt: ${err.message}`, 'error');
    }
  });
}

function openRepayDebtModal(id) {
  const d = state.debts.find(item => item.id === id);
  if (!d) return;
  const modal = document.getElementById('repayDebtModalOverlay');
  const idInput = document.getElementById('repayDebtId');
  const label = document.getElementById('repayDebtLabel');
  const amountInput = document.getElementById('repayDebtInput');

  const remaining = Math.max(0, round2(money(d.amount) - money(d.amount_repaid || 0)));
  if (idInput) idInput.value = id;
  if (label) label.textContent = `Repayment Amount for ${d.counterparty} (Remaining: ${fmt(remaining)})`;
  if (amountInput) { amountInput.value = remaining; amountInput.max = remaining; }
  if (modal) modal.classList.add('active');
}

function closeRepayDebtModal() {
  const modal = document.getElementById('repayDebtModalOverlay');
  if (modal) modal.classList.remove('active');
}

async function executeRepayDebt() {
  if (!requireOnlineOrToast()) return;
  const id = document.getElementById('repayDebtId').value;
  const amt = round2(parseNum(document.getElementById('repayDebtInput').value));
  const debt = state.debts.find(d => d.id === id);
  const btn = document.getElementById('confirmRepayDebtBtn');
  if (!debt || amt <= 0) { toast('Invalid repayment amount', 'error'); return; }

  const totalAmt = round2(money(debt.amount));
  const currentRepaid = round2(money(debt.amount_repaid || 0));
  const remaining = Math.max(0, round2(totalAmt - currentRepaid));
  const appliedAmt = Math.min(amt, remaining > 0 ? remaining : amt);
  const nextRepaid = Math.min(totalAmt, round2(currentRepaid + appliedAmt));
  const nextStatus = nextRepaid >= totalAmt ? 'settled' : 'partial';

  await withBusy('repayDebt', btn, async () => {
    try {
      const updated = await window.AuraCloud.updateRow('debts', state.authUser.id, id, {
        amount_repaid: nextRepaid,
        status: nextStatus,
        updated_at: new Date().toISOString()
      });
      debt.amount_repaid = updated.amount_repaid !== undefined ? updated.amount_repaid : nextRepaid;
      debt.status = updated.status || nextStatus;

      renderDebts();
      closeRepayDebtModal();
      toast(`Recorded repayment of ${fmt(appliedAmt)} for ${debt.counterparty}`, 'success');
    } catch (err) {
      toast(`Failed to record repayment: ${err.message}`, 'error');
    }
  });
}

async function deleteDebt(id) {
  if (!requireOnlineOrToast()) return;
  const debt = state.debts.find(d => d.id === id);
  if (!debt) return;
  if (!confirm(`Delete debt record for "${debt.counterparty}"?`)) return;

  await withBusy(`delDebt:${id}`, null, async () => {
    try {
      await window.AuraCloud.deleteRow('debts', state.authUser.id, id);
      state.debts = state.debts.filter(d => d.id !== id);
      renderDebts();
      toast('Debt record removed', 'info');
    } catch (err) {
      toast(`Failed to delete debt: ${err.message}`, 'error');
    }
  });
}

function renderDebts() {
  const recList = document.getElementById('receivablesList');
  const payList = document.getElementById('payablesList');
  const recBadge = document.getElementById('totalReceivablesBadge');
  const payBadge = document.getElementById('totalPayablesBadge');
  if (!recList && !payList) return;

  const lentItems = (state.debts || []).filter(d => d.direction === 'lent');
  const borrowedItems = (state.debts || []).filter(d => d.direction === 'borrowed');

  const totalLentRem = lentItems.reduce((s, d) => s + Math.max(0, money(d.amount) - money(d.amount_repaid || 0)), 0);
  const totalBorrowRem = borrowedItems.reduce((s, d) => s + Math.max(0, money(d.amount) - money(d.amount_repaid || 0)), 0);

  if (recBadge) recBadge.textContent = fmt(totalLentRem);
  if (payBadge) payBadge.textContent = fmt(totalBorrowRem);

  const renderDebtItem = (d, isLent) => {
    const remaining = Math.max(0, money(d.amount) - money(d.amount_repaid || 0));
    const statusClass = d.status === 'settled' ? 'is-settled' : d.status === 'partial' ? 'is-partial' : 'is-pending';
    const statusLabel = d.status ? `${d.status.charAt(0).toUpperCase()}${d.status.slice(1)}` : 'Pending';
    const safeId = escapeHtml(d.id);
    return `
      <div class="exp-item debt-item">
        <div class="exp-icon">${I.debts}</div>
        <div class="exp-info">
          <div class="debt-title-row">
            <span class="debt-name">${escapeHtml(d.counterparty)}</span>
            <span class="status-badge ${statusClass}">${escapeHtml(statusLabel)}</span>
          </div>
          <div class="exp-notes">${escapeHtml(d.notes) || 'No notes'} · Due: ${d.due_date ? escapeHtml(fmtDate(d.due_date)) : 'N/A'}</div>
          <div class="exp-time">Paid: ${escapeHtml(fmt(d.amount_repaid || 0))} / Total: ${escapeHtml(fmt(d.amount))}</div>
        </div>
        <div class="debt-right">
          <div class="exp-amount ${isLent ? 'amt-positive' : 'amt-danger'}">${escapeHtml(fmt(remaining))}</div>
          <div class="debt-actions">
            ${d.status !== 'settled' ? `<button class="btn btn-text btn-sm" type="button" data-action="repay-debt" data-id="${safeId}">Repay</button>` : ''}
            <button class="btn btn-text btn-sm" type="button" data-action="edit-debt" data-id="${safeId}" title="Edit debt">Edit</button>
            <button class="btn btn-text btn-sm btn-text-danger" type="button" data-action="delete-debt" data-id="${safeId}">Delete</button>
          </div>
        </div>
      </div>
    `;
  };

  if (recList) {
    recList.innerHTML = lentItems.length === 0
      ? '<div class="empty-state-inline">No active receivables</div>'
      : lentItems.map(d => renderDebtItem(d, true)).join('');
  }
  if (payList) {
    payList.innerHTML = borrowedItems.length === 0
      ? '<div class="empty-state-inline">No active payables</div>'
      : borrowedItems.map(d => renderDebtItem(d, false)).join('');
  }
}

// ---- Settings, Accounts, Reports ----
function loadSettingsUI() {
  const setUsername = document.getElementById('username-input');
  const setSal = document.getElementById('setSalary');
  const setLim = document.getElementById('setLimit');
  const setPay = document.getElementById('setPayday');
  const setUsd = document.getElementById('setUsdRate');
  const pAsOf = document.getElementById('pricesAsOf');
  const setTb = document.getElementById('setAllocTbills');
  const setSa = document.getElementById('setAllocSavings');
  const setMo = document.getElementById('setAllocMomo');
  const lastAllocEl = document.getElementById('lastAllocStatus');

  const alloc = state.settings.payAllocation || { tbills: 500, savings: 300, momo: 1100 };

  if (setUsername) setUsername.value = state.settings.username || '';
  if (setSal) setSal.value = state.settings.monthlySalary || '';
  if (setLim) setLim.value = state.settings.spendingLimit || '';
  if (setPay) setPay.value = state.settings.paydayDay || 25;
  if (setUsd) setUsd.value = state.settings.usdRate || 0.065;
  if (setTb) setTb.value = alloc.tbills || '';
  if (setSa) setSa.value = alloc.savings || '';
  if (setMo) setMo.value = alloc.momo || '';
  if (lastAllocEl) lastAllocEl.textContent = `Last run: ${state.settings.lastPayAllocationCycle || 'Never'}`;
  if (pAsOf) pAsOf.textContent = state.pricesAsOf || '-';
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  document.querySelectorAll('.pwa-install-btn').forEach(btn => { btn.style.display = 'inline-flex'; });
});

async function triggerPwaInstall() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      toast('Dycson EconomicOS installed!', 'success');
      deferredPrompt = null;
    }
  } else {
    alert("To install on iOS Safari: Tap the Share button and select 'Add to Home Screen'. On desktop Chrome: click the install icon in your browser address bar.");
  }
}

function switchHistoryTab(tab) {
  state.historyTab = tab;
  const tabExp = document.getElementById('historyTabExp');
  const tabInc = document.getElementById('historyTabInc');
  const tabTrf = document.getElementById('historyTabTrf');
  const expView = document.getElementById('historyExpView');
  const incView = document.getElementById('historyIncView');
  const trfView = document.getElementById('historyTrfView');
  if (tabExp) {
    tabExp.classList.toggle('active', tab === 'expenses');
    tabExp.setAttribute('aria-selected', tab === 'expenses' ? 'true' : 'false');
  }
  if (tabInc) {
    tabInc.classList.toggle('active', tab === 'income');
    tabInc.setAttribute('aria-selected', tab === 'income' ? 'true' : 'false');
  }
  if (tabTrf) {
    tabTrf.classList.toggle('active', tab === 'transfers');
    tabTrf.setAttribute('aria-selected', tab === 'transfers' ? 'true' : 'false');
  }
  if (expView) expView.style.display = tab === 'expenses' ? 'block' : 'none';
  if (incView) incView.style.display = tab === 'income' ? 'block' : 'none';
  if (trfView) trfView.style.display = tab === 'transfers' ? 'block' : 'none';
}

function renderAccounts() {
  const assetTotalEl = document.getElementById('accountsAssetTotal');
  const liabTotalEl = document.getElementById('accountsLiabilityTotal');
  const netPosEl = document.getElementById('accountsNetPosition');

  const assetsGhs = getSpendableLiquidCash();
  const liabilitiesGhs = getTotalAccountLiabilities();
  const netPositionGhs = round2(assetsGhs - liabilitiesGhs);

  if (assetTotalEl) assetTotalEl.textContent = fmt(assetsGhs);
  if (liabTotalEl) liabTotalEl.textContent = fmt(liabilitiesGhs);
  if (netPosEl) {
    netPosEl.textContent = fmt(netPositionGhs);
    netPosEl.style.color = netPositionGhs < 0 ? 'var(--danger)' : '';
  }

  const assetGrid = document.getElementById('assetAccountsGrid');
  const liabGrid = document.getElementById('liabilityAccountsGrid');
  const active = getActiveAccounts().length > 0 ? getActiveAccounts() : synthesizeAccountsFromSettings();
  const assetAccs = active.filter(a => !isLiabilityAccount(a));
  const liabAccs = active.filter(a => isLiabilityAccount(a));

  const legacyVaultIds = {
    bank_cash: 'vaultBankVal',
    mtn_momo_cash: 'vaultMtnMomoVal',
    telecel_cash: 'vaultTelecelCashVal',
    at_money_cash: 'vaultAtMoneyVal',
    home_cash: 'vaultHomeVal',
    usd_home_cash: 'vaultUsdVal'
  };

  if (assetGrid) {
    if (assetAccs.length === 0) {
      assetGrid.innerHTML = '<div class="empty-state span-full"><div class="empty-text">No active cash or bank accounts. Click Add account above to create one.</div></div>';
    } else {
      assetGrid.innerHTML = assetAccs.map(acc => {
        const key = escapeHtml(getAccountKey(acc));
        const cur = acc.currency || 'GHS';
        const isUsd = cur === 'USD';
        const balIdAttr = acc.slug && legacyVaultIds[acc.slug] ? ` id="${legacyVaultIds[acc.slug]}"` : '';
        const subIdAttr = acc.slug === 'usd_home_cash' ? ' id="vaultUsdGhsVal"' : '';
        const typeLbl = ACCOUNT_TYPE_LABELS[acc.account_type] || 'Account';
        return `
          <div class="card account-vault-card">
            <div class="account-vault-header">
              <div>
                <div class="account-vault-title">${escapeHtml(acc.name)}</div>
                <div class="account-vault-badges">
                  <span class="account-badge">${escapeHtml(typeLbl)}</span>
                  ${acc.provider ? `<span class="account-badge">${escapeHtml(acc.provider)}</span>` : ''}
                  ${isUsd ? '<span class="account-badge is-usd">US$</span>' : ''}
                </div>
              </div>
              <div class="account-vault-actions">
                <button type="button" class="btn btn-text btn-sm" data-action="edit-vault-balance" data-id="${key}">Balance</button>
                ${!acc._synthetic ? `<button type="button" class="btn btn-text btn-sm" data-action="edit-account" data-id="${escapeHtml(acc.id)}">Edit</button>` : ''}
              </div>
            </div>
            <div>
              <div class="account-vault-balance"${balIdAttr}>${escapeHtml(formatNativeAmount(acc.balance, cur))}</div>
              ${isUsd ? `<div class="account-vault-subval"${subIdAttr}>(${escapeHtml(fmtGhs(getAccountBalanceInGhs(acc)))})</div>` : ''}
            </div>
            <div class="account-vault-meta">${escapeHtml(acc.notes || (acc.provider ? `${acc.provider} ${typeLbl.toLowerCase()}` : `${typeLbl} vault`))}</div>
          </div>
        `;
      }).join('');
    }
  }

  if (liabGrid) {
    if (liabAccs.length === 0) {
      liabGrid.innerHTML = '<div class="empty-state span-full"><div class="empty-text">No credit cards or loans added. Use "+ Add card or loan" if you want institutional debt factored into your Net Worth.</div></div>';
    } else {
      liabGrid.innerHTML = liabAccs.map(acc => {
        const cur = acc.currency || 'GHS';
        const isUsd = cur === 'USD';
        const owed = money(acc.balance);
        const limit = money(acc.credit_limit || 0);
        const utilPct = limit > 0 ? Math.min(100, Math.max(0, (owed / limit) * 100)) : 0;
        const typeLbl = ACCOUNT_TYPE_LABELS[acc.account_type] || 'Liability';
        return `
          <div class="card account-vault-card is-liability">
            <div class="account-vault-header">
              <div>
                <div class="account-vault-title">${escapeHtml(acc.name)}</div>
                <div class="account-vault-badges">
                  <span class="account-badge is-liability">${escapeHtml(typeLbl)}</span>
                  ${acc.provider ? `<span class="account-badge">${escapeHtml(acc.provider)}</span>` : ''}
                  ${isUsd ? '<span class="account-badge is-usd">US$</span>' : ''}
                  ${acc.interest_rate ? `<span class="account-badge">${money(acc.interest_rate).toFixed(1)}% APR</span>` : ''}
                </div>
              </div>
              <div class="account-vault-actions">
                <button type="button" class="btn btn-text btn-sm" data-action="pay-liability" data-id="${escapeHtml(getAccountKey(acc))}">Pay down</button>
                ${!acc._synthetic ? `<button type="button" class="btn btn-text btn-sm" data-action="edit-account" data-id="${escapeHtml(acc.id)}">Edit</button>` : ''}
              </div>
            </div>
            <div>
              <div class="account-vault-balance amt-danger">${escapeHtml(formatNativeAmount(owed, cur))} owed</div>
              ${isUsd ? `<div class="account-vault-subval">(${escapeHtml(fmtGhs(getAccountBalanceInGhs(acc)))})</div>` : ''}
            </div>
            ${limit > 0 ? `
              <div class="account-utilization-wrap">
                <div class="account-vault-meta">${utilPct.toFixed(0)}% of ${escapeHtml(formatNativeAmount(limit, cur))} limit used</div>
                <div class="account-utilization-bar"><div class="account-utilization-fill" style="width:${utilPct}%;"></div></div>
              </div>
            ` : ''}
            <div class="account-vault-meta">${escapeHtml(acc.notes || `${typeLbl} balance subtracted from Total Net Worth`)}</div>
          </div>
        `;
      }).join('');
    }
  }

  updateQuickTransferPreview();
  updateEmergencyRunwayBadge();
}

function updateEmergencyRunwayBadge() {
  const totalLiquidGhs = getSpendableLiquidCash();
  const breakdown = getSpendingBreakdown();
  let avgMonthlyExp = breakdown.monthlyAvg;
  if (avgMonthlyExp <= 0) {
    avgMonthlyExp = sumExp(getPaydayCycleExpenses());
  }
  const budget = money(state.settings.spendingLimit);
  const denominator = Math.max(avgMonthlyExp, budget);

  const runwayBadge = document.getElementById('emergencyRunwayBadge');
  if (!runwayBadge) return;

  if (denominator <= 0) {
    runwayBadge.textContent = 'Runway: N/A (Set budget to calculate runway)';
    runwayBadge.className = 'runway-badge rose';
  } else {
    const runwayMonths = totalLiquidGhs / denominator;
    runwayBadge.textContent = `Runway: ${runwayMonths.toFixed(1)} Months Covered`;
    runwayBadge.className = `runway-badge ${runwayMonths >= 6 ? 'emerald' : runwayMonths >= 3 ? 'gold' : 'rose'}`;
  }
}

function populateReportYearOptions() {
  const select = document.getElementById('reportYearSelect');
  if (!select) return;
  const currentYear = new Date().getFullYear();
  const prevSelection = parseInt(select.value, 10);
  const years = new Set([currentYear, currentYear - 1, currentYear - 2]);

  (state.expenses || []).forEach(e => {
    const y = new Date(e.expense_date || e.created_at).getFullYear();
    if (!isNaN(y) && y > 2000 && y < 2100) years.add(y);
  });

  const sortedYears = Array.from(years).sort((a, b) => b - a);
  const targetYear = sortedYears.includes(prevSelection) ? prevSelection : currentYear;
  select.innerHTML = sortedYears
    .map(y => `<option value="${y}"${y === targetYear ? ' selected' : ''}>${y}</option>`)
    .join('');
}

function getSpendingBreakdown(year = new Date().getFullYear()) {
  const yearExpenses = (state.expenses || []).filter(e => {
    if (e.is_transfer) return false;
    const d = new Date(e.expense_date || e.created_at);
    return !isNaN(d.getTime()) && d.getFullYear() === year;
  });

  const months = Array(12).fill(0);
  const catTotals = { food: 0, transport: 0, bills: 0, shopping: 0, data_airtime: 0, misc: 0 };
  (state.settings.customCategories || [])
    .filter(c => c.mode !== 'income')
    .forEach(c => {
      if (!Object.prototype.hasOwnProperty.call(catTotals, c.key)) {
        catTotals[c.key] = 0;
      }
    });

  yearExpenses.forEach(e => {
    const d = new Date(e.expense_date || e.created_at);
    const m = d.getMonth();
    const amt = money(e.amount);
    months[m] += amt;
    const key = clampText(String(e.category || 'misc'), 50) || 'misc';
    if (!Object.prototype.hasOwnProperty.call(catTotals, key)) {
      catTotals[key] = 0;
    }
    catTotals[key] += amt;
  });

  const yearTotal = months.reduce((a, b) => a + b, 0);
  const currentYear = new Date().getFullYear();
  const currentMonth = year === currentYear ? (new Date().getMonth() + 1) : 12;
  const monthlyAvg = yearTotal / Math.max(1, currentMonth);

  let highestMonthIdx = 0;
  let highestMonthAmt = 0;
  months.forEach((amt, idx) => {
    if (amt > highestMonthAmt) {
      highestMonthAmt = amt;
      highestMonthIdx = idx;
    }
  });

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  return {
    year,
    yearTotal,
    monthlyAvg,
    months,
    highestMonthName: highestMonthAmt > 0 ? monthNames[highestMonthIdx] : 'None',
    highestMonthAmt,
    catTotals
  };
}

function renderReports(year = new Date().getFullYear()) {
  initStatementDatePickers();
  const data = getSpendingBreakdown(year);

  const yearTotalEl = document.getElementById('reportYearTotal');
  const monthlyAvgEl = document.getElementById('reportMonthlyAvg');
  const highestMonthEl = document.getElementById('reportHighestMonth');

  if (yearTotalEl) yearTotalEl.textContent = fmt(data.yearTotal);
  if (monthlyAvgEl) monthlyAvgEl.textContent = fmt(data.monthlyAvg);
  if (highestMonthEl) highestMonthEl.textContent = data.highestMonthAmt > 0 ? `${data.highestMonthName} (${fmt(data.highestMonthAmt)})` : '-';

  const monthGrid = document.getElementById('reportsMonthGrid');
  if (monthGrid) {
    const monthNamesShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const maxMonthVal = Math.max(1, ...data.months);
    monthGrid.innerHTML = data.months.map((amt, idx) => {
      const pct = (amt / maxMonthVal) * 100;
      return `
        <div class="month-card">
          <div class="month-name">${monthNamesShort[idx]}</div>
          <div class="month-val">${escapeHtml(fmt(amt))}</div>
          <div class="month-bar-wrap">
            <div class="month-bar-fill" style="width:${Math.min(100, Math.max(4, pct))}%;"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  const catGrid = document.getElementById('reportsCatGrid');
  if (catGrid) {
    const catKeys = Object.keys(data.catTotals);
    catGrid.innerHTML = catKeys.map(cat => {
      const meta = getCategoryMeta(cat, 'expense');
      const amt = data.catTotals[cat];
      const pct = data.yearTotal > 0 ? ((amt / data.yearTotal) * 100).toFixed(0) : 0;
      return `
        <div class="month-card">
          <div class="month-name">${escapeHtml(meta.label)}</div>
          <div class="month-val">${escapeHtml(fmt(amt))}</div>
          <div class="month-meta">${pct}% of annual spend</div>
        </div>
      `;
    }).join('');
  }
}

// ---- Sign Out ----
async function handleSignOut() {
  if (busyLocks.has('signOut')) return;
  busyLocks.add('signOut');
  try {
    if (window.AuraCloud) {
      await window.AuraCloud.signOut();
    }
  } catch (e) {
    console.warn('Sign out warning:', e);
  } finally {
    handleLocalSessionTeardown();
    busyLocks.delete('signOut');
    toast('Signed out and session cleared', 'info');
  }
}

// ---- Event Bindings ----
function bindEvents() {
  // Delegated Click Handler (Single source of truth, zero duplicate bindings)
  document.body.addEventListener('click', (e) => {
    const target = e.target;
    if (!target) return;

    const navTargetBtn = target.closest('[data-nav-target]');
    if (navTargetBtn) {
      switchTab(navTargetBtn.dataset.navTarget);
      return;
    }

    const signOutBtn = target.closest('#sign-out-btn, #signOutBtn, #settingsSignOutBtn, [data-action="sign-out"]');
    if (signOutBtn) {
      handleSignOut();
      return;
    }

    const presetBtn = target.closest('.quick-preset-btn');
    if (presetBtn) {
      const amount = presetBtn.dataset.amount;
      const category = presetBtn.dataset.cat || 'food';
      const notes = presetBtn.dataset.notes || '';
      if (amount) {
        prefillPreset(amount, category, notes);
        return;
      }
    }

    const closeBtn = target.closest('.modal-close, #helpModalClose, [data-action="close-modal"], [data-modal-close]');
    if (closeBtn) {
      closeActiveModals();
      return;
    }

    if (
      (target.classList.contains('modal-overlay') || target.classList.contains('slide-over-overlay')) &&
      target.dataset.locked !== 'true'
    ) {
      closeActiveModals();
      return;
    }

    if (target.closest('.more-option-item')) {
      closeMoreMenuModal();
    }

    if (target.closest('#open-more-menu, [data-action="open-more"]')) {
      openMoreMenuModal();
      return;
    }

    if (target.closest('#nav-help-btn, [data-action="open-help"]')) {
      openHelpModal();
      return;
    }

    if (target.closest('#go-to-full-settings-guide')) {
      closeHelpModal();
      switchTab('settings');
      setTimeout(() => {
        document.getElementById('user-guide-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    if (target.closest('#addIncomeTopBtn, [data-action="add-income"]')) {
      openIncomeModal();
      return;
    }

    if (target.closest('[data-action="toggle-currency"]')) {
      toggleDisplayCurrency();
      return;
    }

    if (target.closest('[data-action="toggle-theme"]')) {
      toggleTheme();
      return;
    }

    if (target.closest('[data-action="open-account"]')) {
      openAuthModal();
      return;
    }

    if (target.closest('[data-action="install-pwa"]')) {
      triggerPwaInstall();
      return;
    }

    const actionEl = target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.dataset.action;
      const id = actionEl.dataset.id;
      if (action === 'open-custom-category') { openCategoryModal(state.txnMode || 'expense'); return; }
      if (id) {
        if (action === 'edit-expense') { editExpense(id); return; }
        if (action === 'delete-expense') { deleteExpense(id); return; }
        if (action === 'edit-income') { editIncome(id); return; }
        if (action === 'delete-income') { deleteIncome(id); return; }
        if (action === 'delete-transfer') { deleteTransfer(id); return; }
        if (action === 'delete-investment') { deleteInvestment(id); return; }
        if (action === 'edit-stock-price') { updatePricePrompt(id); return; }
        if (action === 'sa-topup') { openSavingsAppActionModal(id, 'deposit'); return; }
        if (action === 'sa-sync') { openSavingsAppActionModal(id, 'sync'); return; }
        if (action === 'edit-vault-balance') { openEditBalanceModal(id); return; }
        if (action === 'edit-account') { openAccountModal(id); return; }
        if (action === 'pay-liability') { openPayLiabilityModal(id); return; }
        if (action === 'delete-custom-category') { deleteCustomCategory(id); return; }
        if (action === 'delete-custom-preset') { deleteCustomPreset(id); return; }
        if (action === 'repay-debt') { openRepayDebtModal(id); return; }
        if (action === 'edit-debt') { editDebt(id); return; }
        if (action === 'delete-debt') { deleteDebt(id); return; }
      }
    }

    if (target.closest('#quickAddBtn, #mobileAddBtn, [data-action="add-expense"]')) {
      switchView('expenses');
      setTxnMode('expense');
      setTimeout(() => { const el = document.getElementById('expAmount'); if (el) el.focus(); }, 250);
      return;
    }

    if (target.closest('#addInvBtn, [data-action="add-investment"]')) {
      openModal();
      return;
    }

    if (target.closest('#transferTopBtn, [data-action="transfer"]')) {
      openTransferModal();
      return;
    }

    const navBtn = target.closest('.nav-item[data-view]');
    if (navBtn) {
      switchView(navBtn.dataset.view);
      return;
    }

    const catPill = target.closest('.cat-pill[data-cat]');
    if (catPill) {
      document.querySelectorAll('.cat-pill').forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-pressed', 'false');
      });
      catPill.classList.add('active');
      catPill.setAttribute('aria-pressed', 'true');
      state.selectedCat = catPill.dataset.cat;
    }
  });

  // Password Show / Hide toggle (type="button", never submits)
  document.querySelectorAll('[data-toggle-password]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-password');
      const input = targetId ? document.getElementById(targetId) : null;
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.textContent = show ? 'Hide' : 'Show';
      btn.setAttribute('aria-pressed', show ? 'true' : 'false');
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
  });

  // Clear field errors on user input
  [
    ['authEmail', 'authEmailError'],
    ['authPassword', 'authPasswordError'],
    ['signUpEmail', 'signUpEmailError'],
    ['signUpPassword', 'signUpPasswordError'],
    ['signUpPasswordConfirm', 'signUpPasswordConfirmError'],
    ['magicEmail', 'magicEmailError'],
    ['recoveryPassword', 'recoveryPasswordError'],
    ['recoveryPasswordConfirm', 'recoveryPasswordConfirmError']
  ].forEach(([inpId, errId]) => {
    const el = document.getElementById(inpId);
    if (el) el.addEventListener('input', () => setFieldError(inpId, errId, ''));
  });

  // Auth Screen Tab Switching
  document.querySelectorAll('#authScreenTabs .auth-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => showAuthTab(btn.dataset.authTab));
  });

  // Auth Forms
  const signInForm = document.getElementById('authSignInForm');
  if (signInForm) {
    signInForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAuthFieldErrors();
      setAuthFeedback('');
      const email = document.getElementById('authEmail').value.trim();
      const password = document.getElementById('authPassword').value;
      const btn = document.getElementById('signInBtn');

      let hasErr = false;
      if (!isValidEmailFormat(email)) {
        setFieldError('authEmail', 'authEmailError', 'Enter a valid email address.');
        hasErr = true;
      }
      if (!password) {
        setFieldError('authPassword', 'authPasswordError', 'Enter your password.');
        hasErr = true;
      }
      if (hasErr) return;

      await withBusy('authSignIn', btn, async () => {
        try {
          const data = await window.AuraCloud.signInWithPassword(email, password);
          if (data && data.user) {
            await enterAuthenticatedSession(data.user);
            toast('Signed in successfully', 'success');
          }
        } catch (err) {
          setAuthFeedback(translateAuthError(err), 'error');
        }
      }, 'Signing in…');
    });
  }

  const signUpForm = document.getElementById('authSignUpForm');
  if (signUpForm) {
    signUpForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAuthFieldErrors();
      setAuthFeedback('');
      const fullName = document.getElementById('signUpName').value.trim();
      const email = document.getElementById('signUpEmail').value.trim();
      const password = document.getElementById('signUpPassword').value;
      const confirmPw = document.getElementById('signUpPasswordConfirm').value;
      const btn = document.getElementById('signUpBtn');

      let hasErr = false;
      if (!isValidEmailFormat(email)) {
        setFieldError('signUpEmail', 'signUpEmailError', 'Enter a valid email address.');
        hasErr = true;
      }
      if (password.length < 6) {
        setFieldError('signUpPassword', 'signUpPasswordError', 'Password must be at least 6 characters.');
        hasErr = true;
      }
      if (password !== confirmPw) {
        setFieldError('signUpPasswordConfirm', 'signUpPasswordConfirmError', 'Passwords do not match.');
        hasErr = true;
      }
      if (hasErr) return;

      await withBusy('authSignUp', btn, async () => {
        try {
          const data = await window.AuraCloud.signUp(email, password, fullName);
          if (data && data.session && data.user) {
            await enterAuthenticatedSession(data.user);
            toast('Account created!', 'success');
          } else {
            setAuthFeedback('Account request submitted. Check your email if confirmation is required, then sign in.', 'success');
          }
        } catch (err) {
          setAuthFeedback(translateAuthError(err), 'error');
        }
      }, 'Creating account…');
    });
  }

  const forgotBtn = document.getElementById('forgotPassBtn');
  if (forgotBtn) {
    forgotBtn.addEventListener('click', async () => {
      clearAuthFieldErrors();
      setAuthFeedback('');
      const email = document.getElementById('authEmail').value.trim();
      if (!isValidEmailFormat(email)) {
        setFieldError('authEmail', 'authEmailError', 'Enter your email address first.');
        document.getElementById('authEmail')?.focus();
        return;
      }
      await withBusy('authForgot', forgotBtn, async () => {
        try {
          await window.AuraCloud.resetPasswordForEmail(email);
          setAuthFeedback('If an account matches that email, a password reset link is on its way.', 'success');
        } catch (err) {
          setAuthFeedback(translateAuthError(err), 'error');
        }
      }, 'Sending…');
    });
  }

  const magicForm = document.getElementById('authMagicForm');
  if (magicForm) {
    magicForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAuthFieldErrors();
      setAuthFeedback('');
      const email = document.getElementById('magicEmail').value.trim();
      const btn = document.getElementById('sendMagicBtn');
      if (!isValidEmailFormat(email)) {
        setFieldError('magicEmail', 'magicEmailError', 'Enter a valid email address.');
        return;
      }

      await withBusy('authMagic', btn, async () => {
        try {
          await window.AuraCloud.signInWithOtp(email);
          const sentEl = document.getElementById('linkSentEmail');
          if (sentEl) sentEl.textContent = email;
          showAuthTab('link-sent');
          startResendCountdown(email);
        } catch (err) {
          setAuthFeedback(translateAuthError(err), 'error');
        }
      }, 'Sending…');
    });
  }

  const resendMagicBtn = document.getElementById('resendMagicBtn');
  if (resendMagicBtn) {
    resendMagicBtn.addEventListener('click', async () => {
      if (!lastMagicEmailSent || resendMagicBtn.disabled) return;
      setAuthFeedback('');
      await withBusy('authMagicResend', resendMagicBtn, async () => {
        try {
          await window.AuraCloud.signInWithOtp(lastMagicEmailSent);
          startResendCountdown(lastMagicEmailSent);
        } catch (err) {
          setAuthFeedback(translateAuthError(err), 'error');
        }
      }, 'Sending…');
    });
  }

  const useDifferentEmailBtn = document.getElementById('useDifferentEmailBtn');
  if (useDifferentEmailBtn) {
    useDifferentEmailBtn.addEventListener('click', () => {
      showAuthTab('magic');
      const emailEl = document.getElementById('magicEmail');
      if (emailEl) setTimeout(() => emailEl.focus(), 50);
    });
  }

  const recoveryForm = document.getElementById('authRecoveryForm');
  if (recoveryForm) {
    recoveryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAuthFieldErrors();
      setAuthFeedback('');
      const pw = document.getElementById('recoveryPassword').value;
      const confirmPw = document.getElementById('recoveryPasswordConfirm').value;
      const btn = document.getElementById('saveRecoveryPassBtn');

      let hasErr = false;
      if (pw.length < 6) {
        setFieldError('recoveryPassword', 'recoveryPasswordError', 'Password must be at least 6 characters.');
        hasErr = true;
      }
      if (pw !== confirmPw) {
        setFieldError('recoveryPasswordConfirm', 'recoveryPasswordConfirmError', 'Passwords do not match.');
        hasErr = true;
      }
      if (hasErr) return;

      await withBusy('authRecovery', btn, async () => {
        try {
          await window.AuraCloud.updatePassword(pw);
          setAuthFeedback('Password updated! Loading your account...', 'success');
          const { user } = await window.AuraCloud.getSession();
          if (user) {
            await enterAuthenticatedSession(user, true);
          } else {
            showAuthTab('signin');
          }
        } catch (err) {
          setAuthFeedback(translateAuthError(err), 'error');
        }
      }, 'Saving…');
    });
  }

  // Boot Retry Button
  const bootRetryBtn = document.getElementById('bootRetryBtn');
  if (bootRetryBtn) {
    bootRetryBtn.addEventListener('click', async () => {
      showBootLoader('Loading your account');
      try {
        const { session, user } = await window.AuraCloud.getSession();
        if (session && user) {
          await enterAuthenticatedSession(user, true);
        } else {
          handleLocalSessionTeardown();
        }
      } catch (err) {
        showBootLoader(translateAuthError(err), true);
      }
    });
  }

  // Onboarding Submission & Skip
  const onboardingForm = document.getElementById('onboardingForm');
  if (onboardingForm) {
    onboardingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!requireOnlineOrToast()) return;
      const btn = document.getElementById('onboardSubmitBtn');
      const salary = round2(Math.max(0, parseNum(document.getElementById('onboardSalary').value)));
      const cash = round2(Math.max(0, parseNum(document.getElementById('onboardCash').value)));
      const investments = round2(Math.max(0, parseNum(document.getElementById('onboardInvestments').value)));

      await withBusy('onboardingSubmit', btn, async () => {
        const snap = snapshotSettings();
        const accSnap = snapshotAccountsState();
        try {
          state.settings.monthlySalary = salary;
          state.settings.spendingLimit = Math.round(salary * 0.6);
          state.settings.bankCash = cash;
          state.settings.cashBalance = cash;
          state.hasOnboarded = true;

          const bankAcc = getAccountByKey('bank_cash');
          if (bankAcc) {
            bankAcc.balance = cash;
            await persistAccountRow(bankAcc);
          }

          if (investments > 0) {
            const invRow = {
              id: uuid(),
              type: 'tbill',
              name: '91-Day T-Bill',
              principal_or_shares: investments,
              rate_or_buyprice: 14.5,
              maturity_date: new Date(Date.now() + 60 * 864e5).toISOString().split('T')[0],
              target_price: null,
              current_price: null,
              target_type: null,
              created_at: new Date().toISOString()
            };
            const savedInv = await window.AuraCloud.insertRow('investments', state.authUser.id, invRow);
            if (!state.investments.some(i => i.id === savedInv.id)) {
              state.investments.push(savedInv);
            }
          }

          await persistProfile();
          computeNetWorthHistory();
          loadSettingsUI();
          renderAll();

          const modal = document.getElementById('onboardingModalOverlay');
          if (modal) modal.classList.remove('active');
          toast('Wealth OS Baseline saved to cloud!', 'success');
        } catch (err) {
          restoreSettings(snap);
          restoreAccountsState(accSnap);
          toast(`Failed to save baseline: ${err.message}`, 'error');
        }
      });
    });
  }

  const skipOnboardBtn = document.getElementById('skipOnboardingBtn');
  if (skipOnboardBtn) {
    skipOnboardBtn.addEventListener('click', async () => {
      if (!requireOnlineOrToast()) return;
      await withBusy('skipOnboarding', skipOnboardBtn, async () => {
        const snap = snapshotSettings();
        try {
          state.hasOnboarded = true;
          await persistProfile();
          const modal = document.getElementById('onboardingModalOverlay');
          if (modal) modal.classList.remove('active');
          renderAll();
          toast('Baseline skipped — you can configure balances anytime in Accounts or Settings.', 'info');
        } catch (err) {
          restoreSettings(snap);
          toast(`Could not skip onboarding: ${err.message}`, 'error');
        }
      });
    });
  }

  // Expense / Income Add & Edit Button
  const addExpBtn = document.getElementById('addExpBtn');
  if (addExpBtn) {
    addExpBtn.addEventListener('click', async () => {
      if (!requireOnlineOrToast()) return;
      const formCard = document.querySelector('.exp-form-card');
      const modal = document.getElementById('txnModal') || formCard;
      const editingId = modal ? modal.dataset.editingId : null;
      const editingType = modal ? modal.dataset.editingType : null;

      const amountEl = document.getElementById('expAmount');
      const notesEl = document.getElementById('expNotes');
      const dateEl = document.getElementById('expDate');
      const sourceEl = document.getElementById('expSource');

      const amount = round2(parseNum(amountEl ? amountEl.value : 0));
      const notes = clampText(notesEl ? notesEl.value : '', 500);
      const date = dateEl ? dateEl.value : '';
      const source = normalizeVaultKey(sourceEl ? sourceEl.value : 'mtn_momo_cash');

      if (!amount || amount <= 0) {
        toast('Please enter a valid amount', 'error');
        return;
      }

      const created_at = date
        ? new Date(date + 'T' + new Date().toTimeString().split(' ')[0]).toISOString()
        : new Date().toISOString();

      if (editingId) {
        await withBusy('editTxn', addExpBtn, async () => {
          const snap = snapshotSettings();
          const accSnap = snapshotAccountsState();
          try {
            if (state.txnMode === 'income' || editingType === 'income') {
              const idx = state.incomes.findIndex(i => i.id === editingId);
              if (idx === -1) return;
              const oldRow = state.incomes[idx];
              const oldAmt = round2(oldRow.amount);
              const oldDest = normalizeVaultKey(oldRow.dest || 'mtn_momo_cash');

              const acc1 = applyCashflowToAccount(oldDest, -oldAmt);
              const acc2 = applyCashflowToAccount(source, amount);

              const patch = {
                category: state.selectedCat,
                amount,
                notes,
                dest: source,
                income_date: date,
                created_at,
                updated_at: new Date().toISOString()
              };
              const updated = await window.AuraCloud.updateRow('incomes', state.authUser.id, editingId, patch);
              await persistAccountAndProfile([acc1, acc2]);

              state.incomes[idx] = { ...oldRow, ...updated };
              toast('Income entry updated', 'success');
            } else {
              const idx = state.expenses.findIndex(e => e.id === editingId);
              if (idx === -1) return;
              const oldRow = state.expenses[idx];
              const oldAmt = round2(oldRow.amount);
              const oldSource = normalizeVaultKey(oldRow.source || 'mtn_momo_cash');

              // Reverse old source first, then validate and debit/charge new source
              const acc1 = applyCashflowToAccount(oldSource, oldAmt);
              const newAcc = getAccountByKey(source);
              if (!(newAcc && isLiabilityAccount(newAcc))) {
                const availableGhs = getVaultBalanceInGhs(source);
                if (amount > availableGhs) {
                  if (!confirm(`Insufficient Funds: ${getVaultName(source)} has ${fmt(availableGhs)} available after reversing the previous amount.\n\nProceed with this edit anyway?`)) {
                    restoreSettings(snap);
                    restoreAccountsState(accSnap);
                    return;
                  }
                }
              }
              const acc2 = applyCashflowToAccount(source, -amount);

              const patch = {
                category: state.selectedCat,
                amount,
                notes,
                source,
                expense_date: date,
                created_at,
                updated_at: new Date().toISOString()
              };
              const updated = await window.AuraCloud.updateRow('expenses', state.authUser.id, editingId, patch);
              await persistAccountAndProfile([acc1, acc2]);

              state.expenses[idx] = { ...oldRow, ...updated };
              toast('Expense updated', 'success');
            }

            if (modal) {
              delete modal.dataset.editingId;
              delete modal.dataset.editingType;
            }
            computeNetWorthHistory();
            populateReportYearOptions();
            loadSettingsUI();
            renderAll();

            if (amountEl) amountEl.value = '';
            if (notesEl) notesEl.value = '';
            if (dateEl) dateEl.valueAsDate = new Date();
            addExpBtn.innerHTML = state.txnMode === 'income' ? `${I.plus}<span>Save income</span>` : `${I.plus}<span>Add expense</span>`;
          } catch (err) {
            restoreSettings(snap);
            restoreAccountsState(accSnap);
            toast(`Failed to update transaction: ${err.message}`, 'error');
          }
        });
        return;
      }

      const ok = state.txnMode === 'income'
        ? await addIncome({ category: state.selectedCat, amount, notes, dest: source, income_date: date, created_at }, addExpBtn)
        : await addExpense({ category: state.selectedCat, amount, notes, source, expense_date: date, created_at }, addExpBtn);

      if (ok) {
        if (amountEl) amountEl.value = '';
        if (notesEl) notesEl.value = '';
        if (dateEl) dateEl.valueAsDate = new Date();
        if (amountEl) amountEl.focus();
      }
    });
  }

  // Quick Internal Transfer, Source Hint & Preset Save Bindings
  const expSourceEl = document.getElementById('expSource');
  if (expSourceEl) expSourceEl.addEventListener('change', updateExpSourceHint);
  const openSavePresetBtn = document.getElementById('openSavePresetBtn');
  if (openSavePresetBtn) openSavePresetBtn.addEventListener('click', openPresetModal);

  const quickFrom = document.getElementById('quickTransferFrom');
  const quickTo = document.getElementById('quickTransferTo');
  const quickAmt = document.getElementById('quickTransferAmt');
  if (quickFrom) quickFrom.addEventListener('change', updateQuickTransferPreview);
  if (quickTo) quickTo.addEventListener('change', updateQuickTransferPreview);
  if (quickAmt) quickAmt.addEventListener('input', updateQuickTransferPreview);

  const trfFrom = document.getElementById('trfFromAccount');
  const trfTo = document.getElementById('trfToAccount');
  if (trfFrom) trfFrom.addEventListener('change', updateTransferModalPreview);
  if (trfTo) trfTo.addEventListener('change', updateTransferModalPreview);

  // Currency Toggle
  const currBtn = document.getElementById('currencyToggleBtn');
  if (currBtn) {
    currBtn.addEventListener('click', toggleDisplayCurrency);
  }

  // Theme & Transparency Switches
  const themeBtn = document.getElementById('themeToggleBtn');
  const authThemeBtn = document.getElementById('authThemeToggleBtn');
  const lightSw = document.getElementById('lightModeSwitch');
  const swTrack = document.getElementById('switchTrack');
  const reduceTransSw = document.getElementById('reduceTransparencySwitch');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  if (authThemeBtn) authThemeBtn.addEventListener('click', toggleTheme);
  if (lightSw) lightSw.addEventListener('change', toggleTheme);
  if (swTrack) swTrack.addEventListener('click', () => { if (lightSw) lightSw.click(); });
  if (reduceTransSw) reduceTransSw.addEventListener('change', toggleReduceTransparency);

  // Portfolio Tabs
  document.querySelectorAll('.tab[data-tab]').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Account & Security Modal
  const uCard = document.getElementById('userCard');
  const authBtn = document.getElementById('authModalBtn');
  if (uCard) uCard.addEventListener('click', openAuthModal);
  if (authBtn) authBtn.addEventListener('click', openAuthModal);

  const changePassForm = document.getElementById('changePasswordForm');
  if (changePassForm) {
    changePassForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!requireOnlineOrToast()) return;
      const pw = document.getElementById('newAccountPassword').value;
      const confirmPw = document.getElementById('confirmAccountPassword').value;
      const btn = document.getElementById('updatePasswordBtn');
      if (pw.length < 6) { toast('Password must be at least 6 characters', 'error'); return; }
      if (pw !== confirmPw) { toast('Passwords do not match', 'error'); return; }

      await withBusy('changePass', btn, async () => {
        try {
          await window.AuraCloud.updatePassword(pw);
          document.getElementById('newAccountPassword').value = '';
          document.getElementById('confirmAccountPassword').value = '';
          closeAuthModal();
          toast('Password updated successfully', 'success');
        } catch (err) {
          toast(`Failed to update password: ${err.message}`, 'error');
        }
      });
    });
  }

  // Settings Save
  const saveSet = document.getElementById('saveSettingsBtn');
  if (saveSet) {
    saveSet.addEventListener('click', async () => {
      if (!requireOnlineOrToast()) return;
      await withBusy('saveSettings', saveSet, async () => {
        const snap = snapshotSettings();
        try {
          const userInput = document.getElementById('username-input');
          const salInput = document.getElementById('setSalary');
          const limInput = document.getElementById('setLimit');
          const payInput = document.getElementById('setPayday');
          const usdInput = document.getElementById('setUsdRate');
          const tbInput = document.getElementById('setAllocTbills');
          const saInput = document.getElementById('setAllocSavings');
          const moInput = document.getElementById('setAllocMomo');

          if (userInput && userInput.value.trim()) {
            state.settings.username = clampText(userInput.value, 60);
          }
          if (salInput) state.settings.monthlySalary = round2(Math.max(0, parseNum(salInput.value)));
          if (limInput) state.settings.spendingLimit = round2(Math.max(0, parseNum(limInput.value)));
          if (payInput) state.settings.paydayDay = Math.min(31, Math.max(1, parseInt(payInput.value, 10) || 25));
          if (usdInput) {
            const r = parseNum(usdInput.value);
            state.settings.usdRate = r > 0 ? r : 0.065;
          }
          state.settings.payAllocation = {
            tbills: tbInput ? round2(Math.max(0, parseNum(tbInput.value))) : 0,
            savings: saInput ? round2(Math.max(0, parseNum(saInput.value))) : 0,
            momo: moInput ? round2(Math.max(0, parseNum(moInput.value))) : 0
          };

          await persistProfile();
          updateAuthProfileUI(state.authUser);
          renderAll();
          toast('Settings saved to cloud', 'success');
        } catch (err) {
          restoreSettings(snap);
          toast(`Failed to save settings: ${err.message}`, 'error');
        }
      });
    });
  }

  // Debounced live budget preview in Settings
  const limInput = document.getElementById('setLimit');
  if (limInput) {
    limInput.addEventListener('input', debounce(() => {
      const val = parseNum(limInput.value);
      const progPct = document.getElementById('progressPct');
      if (progPct) {
        const cycleExp = sumExp(getPaydayCycleExpenses());
        const pct = val > 0 ? (cycleExp / val) * 100 : 0;
        progPct.textContent = `${pct.toFixed(0)}% used (preview)`;
      }
    }, 300));
  }

  // Confirmed Account Reset Flow
  const resetBtn = document.getElementById('resetAccountDataBtn');
  if (resetBtn) resetBtn.addEventListener('click', openResetAccountModal);

  const cancelResetBtn = document.getElementById('cancelResetAccountBtn');
  if (cancelResetBtn) cancelResetBtn.addEventListener('click', closeResetAccountModal);

  const resetInput = document.getElementById('resetConfirmInput');
  const confirmResetBtn = document.getElementById('confirmResetAccountBtn');
  if (resetInput && confirmResetBtn) {
    resetInput.addEventListener('input', () => {
      confirmResetBtn.disabled = resetInput.value.trim() !== 'RESET';
    });
  }

  const resetForm = document.getElementById('resetAccountForm');
  if (resetForm) {
    resetForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!requireOnlineOrToast()) return;
      if (!resetInput || resetInput.value.trim() !== 'RESET') {
        toast('Type RESET to confirm.', 'error');
        return;
      }

      await withBusy('resetAccountData', confirmResetBtn, async () => {
        try {
          const currentUser = state.authUser;
          const prevSupported = state.accountsSupported;
          await window.AuraCloud.resetAccountData(currentUser.id);
          resetStateInPlace(true);
          state.authUser = currentUser;
          state.user = currentUser;
          state.accountsSupported = prevSupported;
          await ensureUserAccountsInitialized(currentUser.id);
          computeNetWorthHistory();
          closeResetAccountModal();
          updateAuthProfileUI(currentUser);
          loadSettingsUI();
          populateReportYearOptions();
          renderAll();
          checkOnboarding();
          toast('All cloud account data has been reset.', 'info');
        } catch (err) {
          toast(`Reset failed: ${err.message}`, 'error');
        }
      });
    });
  }

  // Run Pay Allocation Trigger
  const runAllocBtn = document.getElementById('runPayAllocationBtn');
  if (runAllocBtn) {
    runAllocBtn.addEventListener('click', () => {
      openPayAllocationModal(state.settings.monthlySalary, `${new Date().getFullYear()}-${new Date().getMonth() + 1}`);
    });
  }

  // GSE Prices Sync & Exports
  const syncGse = document.getElementById('syncGseBtn');
  if (syncGse) syncGse.addEventListener('click', syncGsePrices);

  const expCsv = document.getElementById('exportCsvBtn');
  const expPdf = document.getElementById('exportPdfBtn');
  const expStmt = document.getElementById('export-statement-btn');
  const expStmtQuick = document.getElementById('export-statement-btn-quick');

  if (expCsv) expCsv.addEventListener('click', exportCsv);
  if (expPdf) expPdf.addEventListener('click', exportPdf);
  if (expStmt) expStmt.addEventListener('click', exportExpenditureStatement);
  if (expStmtQuick) expStmtQuick.addEventListener('click', exportExpenditureStatement);

  // Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if (!state.authUser) return;
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.key === 'd') switchView('dashboard');
    if (e.key === 'e') switchView('expenses');
    if (e.key === 'i') switchView('investments');
    if (e.key === 's') switchView('settings');
    if (e.key === '+') {
      switchView('expenses');
      setTxnMode('expense');
      setTimeout(() => { const el = document.getElementById('expAmount'); if (el) el.focus(); }, 250);
    }
  });

  // Sticky Page Header Scroll State
  const pageHeader = document.getElementById('pageHeader');
  if (pageHeader) {
    window.addEventListener('scroll', () => {
      pageHeader.classList.toggle('is-scrolled', window.scrollY > 4);
    }, { passive: true });
  }

  // Connectivity Listeners
  window.addEventListener('online', async () => {
    updateConnectivityBanner();
    toast('Back online — refreshing cloud data...', 'info');
    if (state.authUser) {
      await enterAuthenticatedSession(state.authUser, true);
    }
  });

  window.addEventListener('offline', () => {
    updateConnectivityBanner();
    toast('You are offline. Reconnect to save or sync changes.', 'error');
  });
}

function injectIcons() {
  const navMap = { dashboard: 'dashboard', accounts: 'accounts', investments: 'investments', expenses: 'expenses', debts: 'debts', reports: 'reports', settings: 'settings' };
  document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
    const iconName = navMap[btn.dataset.view];
    if (iconName && I[iconName] && !btn.querySelector('svg')) {
      btn.insertAdjacentHTML('afterbegin', I[iconName]);
    }
  });
  const quickAdd = document.getElementById('quickAddBtn');
  if (quickAdd) quickAdd.innerHTML = `${I.plus}<span>Add expense</span>`;
  const helpBtn = document.getElementById('nav-help-btn');
  if (helpBtn) helpBtn.innerHTML = I.help;
  const addExp = document.getElementById('addExpBtn');
  if (addExp && !addExp.querySelector('svg')) addExp.insertAdjacentHTML('afterbegin', I.plus);
  const addInv = document.getElementById('addInvBtn');
  if (addInv && !addInv.querySelector('svg')) addInv.insertAdjacentHTML('afterbegin', I.plus);

  document.querySelectorAll('.modal-close').forEach(btn => {
    if (!btn.querySelector('svg') && !btn.textContent.trim()) {
      btn.innerHTML = I.x;
    }
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        console.log('[Aura] ServiceWorker registered:', reg.scope);
      }).catch((err) => {
        console.warn('[Aura] ServiceWorker registration warning:', err);
      });
    });
  }
}

// ---- Global Exposures (for remaining inline HTML attrs & v3 dashboard) ----
window.parseNum = parseNum;
window.round2 = round2;
window.money = money;
window.escapeHtml = escapeHtml;
window.calculateDailyAllowance = calculateDailyAllowance;
window.fmtUsd = fmtUsd;
window.deleteExpense = deleteExpense;
window.editExpense = editExpense;
window.editIncome = editIncome;
window.editDebt = editDebt;
window.prefillPreset = prefillPreset;
window.setTxnMode = setTxnMode;
window.deleteIncome = deleteIncome;
window.deleteInvestment = deleteInvestment;
window.updatePricePrompt = updatePricePrompt;
window.switchView = switchView;
window.switchTab = switchTab;
window.openModal = openModal;
window.closeModal = closeModal;
window.openIncomeModal = openIncomeModal;
window.closeIncomeModal = closeIncomeModal;
window.openHelpModal = openHelpModal;
window.closeHelpModal = closeHelpModal;
window.openMoreMenuModal = openMoreMenuModal;
window.closeMoreMenuModal = closeMoreMenuModal;
window.switchHistoryTab = switchHistoryTab;
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.onStockSelectChange = onStockSelectChange;
window.onIncCategoryChange = onIncCategoryChange;
window.setNwMode = setNwMode;
window.toggleTheme = toggleTheme;
window.triggerPwaInstall = triggerPwaInstall;
window.exportPdf = exportPdf;
window.exportPDFReport = exportPdf;
window.exportExpenditureStatement = exportExpenditureStatement;
window.exportStatementPDF = exportExpenditureStatement;
window.exportCsv = exportCsv;
window.openTransferModal = openTransferModal;
window.closeTransferModal = closeTransferModal;
window.executeTransferModal = executeTransferModal;
window.executeQuickBankToMomo = executeQuickBankToMomo;
window.deleteTransfer = deleteTransfer;
window.openEditBalanceModal = openEditBalanceModal;
window.closeEditBalanceModal = closeEditBalanceModal;
window.saveAccountBalanceModal = saveAccountBalanceModal;
window.openAccountModal = openAccountModal;
window.closeAccountModal = closeAccountModal;
window.onAccountTypeChange = onAccountTypeChange;
window.saveAccountModal = saveAccountModal;
window.archiveEditingAccount = archiveEditingAccount;
window.openPayLiabilityModal = openPayLiabilityModal;
window.updateTransferModalPreview = updateTransferModalPreview;
window.openCategoryModal = openCategoryModal;
window.closeCategoryModal = closeCategoryModal;
window.saveCustomCategory = saveCustomCategory;
window.openPresetModal = openPresetModal;
window.closePresetModal = closePresetModal;
window.populatePresetCategoryOptions = populatePresetCategoryOptions;
window.saveCustomPreset = saveCustomPreset;
window.onSavingsProviderChange = onSavingsProviderChange;
window.openSavingsAppActionModal = openSavingsAppActionModal;
window.closeSavingsAppActionModal = closeSavingsAppActionModal;
window.onSavingsAppActionTypeChange = onSavingsAppActionTypeChange;
window.submitSavingsAppAction = submitSavingsAppAction;
window.computeSavingsAppMetrics = computeSavingsAppMetrics;
window.renderReports = renderReports;
window.checkOnboarding = checkOnboarding;
window.calculateDefaultFee = calculateDefaultFee;
window.toggleFeeInput = toggleFeeInput;
window.onFeeAmountInput = onFeeAmountInput;
window.openPayAllocationModal = openPayAllocationModal;
window.closePayAllocationModal = closePayAllocationModal;
window.confirmPayAllocation = confirmPayAllocation;
window.openAddDebtModal = openAddDebtModal;
window.closeDebtModal = closeDebtModal;
window.saveDebt = saveDebt;
window.openRepayDebtModal = openRepayDebtModal;
window.closeRepayDebtModal = closeRepayDebtModal;
window.executeRepayDebt = executeRepayDebt;
window.deleteDebt = deleteDebt;
window.renderDebts = renderDebts;
window.updateUsername = updateUsername;
window.handleSignOut = handleSignOut;
window.renderAll = renderAll;

// ---- Accessible Modal Focus-Trap Helper ----
function initModalFocusTrap() {
  if (typeof MutationObserver === 'undefined') return;

  const FOCUSABLE_SELECTOR = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ].join(', ');

  let activeOverlay = null;
  let lastFocusedTrigger = null;

  function getModalPanel(overlay) {
    return overlay.querySelector('.modal, .slide-over-content, .slide-over-drawer') || overlay;
  }

  function getFocusableElements(container) {
    return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(el => {
      return el.offsetParent !== null || el === document.activeElement;
    });
  }

  function handleModalOpened(overlay) {
    if (activeOverlay === overlay) return;
    if (!activeOverlay && document.activeElement instanceof HTMLElement) {
      lastFocusedTrigger = document.activeElement;
    }
    activeOverlay = overlay;

    const panel = getModalPanel(overlay);
    if (!panel.hasAttribute('role')) panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    if (!panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1');

    requestAnimationFrame(() => {
      if (!overlay.classList.contains('active')) return;
      const autoEl = panel.querySelector('[autofocus]');
      const focusables = getFocusableElements(panel);
      const target = (autoEl && focusables.includes(autoEl)) ? autoEl : (focusables[0] || panel);
      try { target.focus({ preventScroll: true }); } catch { target.focus(); }
    });
  }

  function handleModalClosed(overlay) {
    if (activeOverlay !== overlay) return;
    const stillOpen = Array.from(document.querySelectorAll('.modal-overlay.active')).pop() || null;
    if (stillOpen) {
      activeOverlay = null;
      handleModalOpened(stillOpen);
      return;
    }
    activeOverlay = null;
    if (lastFocusedTrigger && lastFocusedTrigger.isConnected && typeof lastFocusedTrigger.focus === 'function') {
      const toFocus = lastFocusedTrigger;
      lastFocusedTrigger = null;
      requestAnimationFrame(() => {
        try { toFocus.focus({ preventScroll: true }); } catch { toFocus.focus(); }
      });
    } else {
      lastFocusedTrigger = null;
    }
  }

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    const observer = new MutationObserver(() => {
      if (overlay.classList.contains('active')) {
        handleModalOpened(overlay);
      } else {
        handleModalClosed(overlay);
      }
    });
    observer.observe(overlay, { attributes: true, attributeFilter: ['class'] });
  });

  document.addEventListener('keydown', (e) => {
    if (!activeOverlay || !activeOverlay.classList.contains('active')) return;

    if (e.key === 'Escape') {
      if (activeOverlay.dataset.locked !== 'true') {
        e.preventDefault();
        closeActiveModals();
      }
      return;
    }

    if (e.key === 'Tab') {
      const panel = getModalPanel(activeOverlay);
      const focusables = getFocusableElements(panel);
      if (focusables.length === 0) {
        e.preventDefault();
        panel.focus();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !panel.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !panel.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

// ---- Chromium Phone Bottom-Nav Edge Refraction (Section 8) ----
function initEdgeLens() {
  const bar = document.querySelector('.mobile-nav.bottom-nav');
  const img = document.getElementById('edgeLensMap');
  if (!bar || !img) return;

  const chromium = Boolean(
    navigator.userAgentData &&
    Array.isArray(navigator.userAgentData.brands) &&
    navigator.userAgentData.brands.some(b => b.brand === 'Chromium')
  );
  const solid = window.matchMedia
    ? window.matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more)')
    : { matches: false };
  const isAndroid = (navigator.userAgentData && navigator.userAgentData.platform === 'Android') ||
    /Android/i.test(navigator.userAgent || '');

  let stutterDisabled = Boolean(
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2)
  );
  const RIM = 14;
  const RADIUS = 24;
  let lastW = 0;
  let lastH = 0;

  function build() {
    const w = bar.offsetWidth;
    const h = bar.offsetHeight;
    const on = chromium &&
      !stutterDisabled &&
      !solid.matches &&
      !document.documentElement.classList.contains('reduce-transparency') &&
      w > 0 &&
      h > 0;
    bar.classList.toggle('has-lens', on);
    if (!on) return;
    if (w === lastW && h === lastH && img.getAttribute('href')) return;

    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    if (!g) return;
    const d = g.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const px = x + 0.5 - w / 2;
        const py = y + 0.5 - h / 2;
        const qx = Math.abs(px) - (w / 2 - RADIUS);
        const qy = Math.abs(py) - (h / 2 - RADIUS);
        let nx = 0;
        let ny = 0;
        if (qx > 0 && qy > 0) {
          const l = Math.hypot(qx, qy);
          nx = qx / l;
          ny = qy / l;
        } else if (qx > qy) {
          nx = 1;
        } else {
          ny = 1;
        }
        const depth = -(Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - RADIUS);
        const k = Math.pow(Math.max(0, 1 - Math.max(depth, 0) / RIM), 2);
        const i = (y * w + x) * 4;
        d.data[i] = 128 - 127 * k * nx * Math.sign(px);
        d.data[i + 1] = 128 - 127 * k * ny * Math.sign(py);
        d.data[i + 2] = 128;
        d.data[i + 3] = 255;
      }
    }
    g.putImageData(d, 0, 0);
    img.setAttribute('width', w);
    img.setAttribute('height', h);
    img.setAttribute('href', c.toDataURL());
    lastW = w;
    lastH = h;
  }

  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(build).observe(bar);
  } else {
    window.addEventListener('resize', build, { passive: true });
  }
  if (solid.addEventListener) solid.addEventListener('change', build);
  else if (solid.addListener) solid.addListener(build);

  if (typeof MutationObserver === 'function') {
    new MutationObserver(build).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
  }

  // Turn off refraction automatically if scrolling stutters on a low-end Android device
  if (chromium && isAndroid && !stutterDisabled) {
    let lastTs = 0;
    let slowCount = 0;
    let idleTimer = null;
    const onScrollCheck = () => {
      if (!bar.classList.contains('has-lens')) return;
      const now = performance.now();
      if (lastTs > 0) {
        const dt = now - lastTs;
        if (dt > 50 && dt < 250) {
          slowCount += 1;
          if (slowCount >= 4) {
            stutterDisabled = true;
            window.removeEventListener('scroll', onScrollCheck);
            build();
            return;
          }
        } else if (dt <= 34) {
          slowCount = 0;
        }
      }
      lastTs = now;
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => { lastTs = 0; }, 180);
    };
    window.addEventListener('scroll', onScrollCheck, { passive: true });
  }

  build();
}

// ---- Initialization ----
function init() {
  console.log('[Aura] Strictly-online cloud init started...');
  try { purgeLegacyLocalStorage(); } catch (e) { console.warn('purgeLegacyLocalStorage error:', e); }
  try { initTheme(); } catch (e) { console.warn('initTheme error:', e); }
  try { injectIcons(); } catch (e) { console.warn('injectIcons error:', e); }
  try { updateConnectivityBanner(); } catch (e) { console.warn('updateConnectivityBanner error:', e); }
  try { bindEvents(); } catch (e) { console.warn('bindEvents error:', e); }
  try { initModalFocusTrap(); } catch (e) { console.warn('initModalFocusTrap error:', e); }
  try { initEdgeLens(); } catch (e) { console.warn('initEdgeLens error:', e); }
  try { populateReportYearOptions(); } catch (e) { console.warn('populateReportYearOptions error:', e); }
  try {
    const dateInput = document.getElementById('expDate');
    if (dateInput) dateInput.valueAsDate = new Date();
  } catch (e) {
    console.warn('dateInput setup error:', e);
  }
  try { registerServiceWorker(); } catch (e) { console.warn('registerServiceWorker error:', e); }
  initAppAuth();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
