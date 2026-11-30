-- ============================================================
-- DYCSON ECONOMICOS - PILOT READINESS SUPABASE MAINTENANCE SQL
-- Run this script once in the Supabase SQL Editor before pilot.
-- Safe and idempotent.
-- ============================================================

-- 1. Ensure Row-Level Security is enabled on every user table
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.incomes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.investments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transfers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.debts ENABLE ROW LEVEL SECURITY;

-- 2. Verify owner-only policies exist (creates if missing)
DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY['profiles', 'accounts', 'expenses', 'incomes', 'investments', 'transfers', 'debts']
  LOOP
    IF NOT EXISTS (
      SELECT 1 FROM pg_policies
      WHERE schemaname = 'public' AND tablename = tbl AND policyname = 'Users manage own ' || tbl
    ) THEN
      EXECUTE format(
        'CREATE POLICY %I ON public.%I FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id)',
        'Users manage own ' || tbl,
        tbl
      );
    END IF;
  END LOOP;
END $$;

-- 3. Ensure all ledger tables + profiles are published for Supabase Realtime
DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY['profiles', 'accounts', 'expenses', 'incomes', 'investments', 'transfers', 'debts']
  LOOP
    IF NOT EXISTS (
      SELECT 1 FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = tbl
    ) THEN
      EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', tbl);
    END IF;
  END LOOP;
END $$;

-- 4. (Optional) Permanently purge legacy soft-deleted rows from v2/v3
-- Uncomment and run once all users have upgraded to the online-only release:
-- DELETE FROM public.expenses WHERE deleted_at IS NOT NULL;
-- DELETE FROM public.incomes WHERE deleted_at IS NOT NULL;
-- DELETE FROM public.investments WHERE deleted_at IS NOT NULL;
-- DELETE FROM public.transfers WHERE deleted_at IS NOT NULL;
-- DELETE FROM public.debts WHERE deleted_at IS NOT NULL;
