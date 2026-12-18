-- ============================================================================
-- File: supabase/tests/rls_isolation_test.sql
-- Simulates Student A, Student B, Parent A, and anon JWT claims to verify RLS isolation.
-- ============================================================================

begin;

-- 1. Act as Student A (authenticated)
set local role authenticated;
select set_config(
  'request.jwt.claims',
  '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}',
  true
);

-- Positive control: Student A CAN see own attempts
select count(*) as student_a_own_attempts
from public.attempts
where user_id = '11111111-1111-1111-1111-111111111111';

-- Negative check: Student A MUST see 0 rows of Student B's attempts
select count(*) as student_a_seeing_b_must_be_zero
from public.attempts
where user_id = '22222222-2222-2222-2222-222222222222';

-- Denial check on UPDATE: must touch 0 rows
with bad_update as (
  update public.attempts
  set score = 100
  where user_id = '22222222-2222-2222-2222-222222222222'
  returning 1
)
select count(*) as student_a_update_b_must_be_zero from bad_update;

-- 2. Act as Parent A (authenticated, read-only for linked Student A)
set local role authenticated;
select set_config(
  'request.jwt.claims',
  '{"sub":"33333333-3333-3333-3333-333333333333","role":"authenticated"}',
  true
);

select count(*) as parent_a_seeing_b_must_be_zero
from public.attempts
where user_id = '22222222-2222-2222-2222-222222222222';

-- 3. Act as unauthenticated (anon)
set local role anon;
select set_config('request.jwt.claims', '{}', true);

select count(*) as anon_attempts_must_be_zero
from public.attempts;

rollback;
