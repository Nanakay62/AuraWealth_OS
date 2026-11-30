-- ============================================================
-- DYCSON ECONOMICOS v2.1 - SUPABASE SCHEMA & DATA MIGRATION
-- Adds:
--   1. public.accounts (multi-account bank, MoMo, cash, credit card, loan + currency)
--   2. Savings-app / interest-over-time columns on public.investments
--   3. custom_categories & custom_presets JSONB columns on public.profiles
--   4. Idempotent backfill of legacy 6 profile vaults into public.accounts
-- Run once in the Supabase SQL Editor. Safe and idempotent.
-- ============================================================

-- 1. Create public.accounts table
CREATE TABLE IF NOT EXISTS public.accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  slug text,
  name text NOT NULL,
  account_type text NOT NULL CHECK (account_type IN ('bank', 'momo', 'cash', 'credit_card', 'loan')),
  provider text NOT NULL DEFAULT '',
  currency text NOT NULL DEFAULT 'GHS' CHECK (currency IN ('GHS', 'USD')),
  balance numeric(14,2) NOT NULL DEFAULT 0,
  credit_limit numeric(14,2),
  interest_rate numeric(6,3),
  notes text NOT NULL DEFAULT '',
  is_default boolean NOT NULL DEFAULT false,
  archived boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS accounts_user_slug_uidx
  ON public.accounts (user_id, slug)
  WHERE slug IS NOT NULL;

CREATE INDEX IF NOT EXISTS accounts_user_sort_idx
  ON public.accounts (user_id, sort_order, created_at);

-- 2. Extend public.investments for Savings / Wealth Apps (e.g. Achieve by Petra)
ALTER TABLE public.investments ADD COLUMN IF NOT EXISTS provider text NOT NULL DEFAULT '';
ALTER TABLE public.investments ADD COLUMN IF NOT EXISTS currency text NOT NULL DEFAULT 'GHS';
ALTER TABLE public.investments ADD COLUMN IF NOT EXISTS compounding text NOT NULL DEFAULT 'daily';
ALTER TABLE public.investments ADD COLUMN IF NOT EXISTS start_date date;
ALTER TABLE public.investments ADD COLUMN IF NOT EXISTS contributions jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.investments ADD COLUMN IF NOT EXISTS synced_balance numeric(14,2);
ALTER TABLE public.investments ADD COLUMN IF NOT EXISTS synced_at timestamptz;
ALTER TABLE public.investments ADD COLUMN IF NOT EXISTS notes text NOT NULL DEFAULT '';

-- 3. Extend public.profiles for Custom Categories & One-Tap Quick Presets
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS custom_categories jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS custom_presets jsonb NOT NULL DEFAULT '[]'::jsonb;

-- 4. Enable Row-Level Security & owner-only policy on public.accounts
ALTER TABLE public.accounts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users manage own accounts" ON public.accounts;
CREATE POLICY "Users manage own accounts"
  ON public.accounts
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 5. Publish public.accounts for Supabase Realtime
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'accounts'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.accounts;
  END IF;
END $$;

-- 6. Idempotent Backfill: migrate legacy 6 profile vault balances into public.accounts
INSERT INTO public.accounts (user_id, slug, name, account_type, provider, currency, balance, is_default, sort_order)
SELECT
  p.user_id,
  v.slug,
  v.name,
  v.account_type,
  v.provider,
  v.currency,
  ROUND(COALESCE(v.balance, 0)::numeric, 2),
  v.is_default,
  v.sort_order
FROM public.profiles p
CROSS JOIN LATERAL (
  VALUES
    ('bank_cash',     'Bank Account (Savings)', 'bank', '',        'GHS', (to_jsonb(p)->>'bank_cash')::numeric,                                                          true,  10),
    ('mtn_momo_cash', 'MTN Mobile Money',       'momo', 'MTN',     'GHS', COALESCE((to_jsonb(p)->>'mtn_momo_cash')::numeric, (to_jsonb(p)->>'momo_cash')::numeric, 0), false, 20),
    ('telecel_cash',  'Telecel Cash',           'momo', 'Telecel', 'GHS', (to_jsonb(p)->>'telecel_cash')::numeric,                                                       false, 30),
    ('at_money_cash', 'AT Money',               'momo', 'AT',      'GHS', (to_jsonb(p)->>'at_money_cash')::numeric,                                                      false, 40),
    ('home_cash',     'Physical Home Cash',     'cash', '',        'GHS', (to_jsonb(p)->>'home_cash')::numeric,                                                          false, 50),
    ('usd_home_cash', 'USD Cash (Home)',        'cash', '',        'USD', (to_jsonb(p)->>'usd_home_cash')::numeric,                                                      false, 60)
) AS v(slug, name, account_type, provider, currency, balance, is_default, sort_order)
ON CONFLICT (user_id, slug) WHERE slug IS NOT NULL DO NOTHING;
