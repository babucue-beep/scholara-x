-- ============================================================================
-- Scholara X — Automated RLS Verification Script
-- Run in Supabase SQL Editor. Wrapped in BEGIN ... ROLLBACK so no test data persists.
-- ============================================================================

begin;

-- 1. Create test auth users (minimal stubs in auth.users)
insert into auth.users (id, email)
values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'student_a@test.local'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'student_b@test.local'),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'parent_a@test.local')
on conflict (id) do nothing;

-- 2. Create public.users profiles
insert into public.users (id, role, full_name, batch_id, parent_id, dpdp_minor_consent)
values
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'parent', 'Parent A', null, null, false),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'student', 'Student A', '11111111-1111-1111-1111-111111111111', 'cccccccc-cccc-cccc-cccc-cccccccccccc', true),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'student', 'Student B', '11111111-1111-1111-1111-111111111111', null, true)
on conflict (id) do nothing;

-- 3. Insert an exam & attempt for Student B
insert into public.exams (id, module_id, title)
values ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'math-ch04-quadratic-equations', 'RLS Test Exam')
on conflict (id) do nothing;

insert into public.attempts (id, user_id, module_id, exam_id, score, max_score)
values (
  '99999999-9999-9999-9999-999999999999',
  'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
  'math-ch04-quadratic-equations',
  'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
  8,
  10
);

-- 4. Impersonate Student A and verify 0 rows returned for Student B's attempt
set local role authenticated;
set local request.jwt.claims = '{"sub": "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", "role": "authenticated"}';

do $$
declare
  v_count int;
begin
  select count(*) into v_count
  from public.attempts
  where user_id = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';

  if v_count <> 0 then
    raise exception 'RLS FAILURE: Student A could read % attempt(s) belonging to Student B', v_count;
  end if;
end $$;

-- 5. Verify invalid invite code is rejected
do $$
begin
  perform public.join_batch_with_invite('FAKE-999', true);
  raise exception 'RLS FAILURE: Invalid invite code FAKE-999 was accepted';
exception
  when others then
    if sqlerrm not like '%Invalid or inactive batch invite code%' then
      raise;
    end if;
end $$;

-- 6. Impersonate Parent A and verify 0 rows for Student B
set local request.jwt.claims = '{"sub": "cccccccc-cccc-cccc-cccc-cccccccccccc", "role": "authenticated"}';

do $$
declare
  v_count int;
begin
  select count(*) into v_count
  from public.attempts
  where user_id = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';

  if v_count <> 0 then
    raise exception 'RLS FAILURE: Parent A could read % attempt(s) belonging to Student B', v_count;
  end if;
end $$;

rollback;
