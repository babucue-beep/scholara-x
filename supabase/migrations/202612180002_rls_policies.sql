-- ============================================================================
-- Scholara X — Row-Level Security (RLS) Policies & Invite-Code Join RPC
-- ============================================================================

-- Enable RLS on all tables
alter table public.batches enable row level security;
alter table public.users enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.assignments enable row level security;
alter table public.exams enable row level security;
alter table public.attempts enable row level security;
alter table public.telemetry_events enable row level security;

-- Base table privileges for Supabase roles (RLS policies enforce row-level access)
grant usage on schema public to anon, authenticated;
grant select on public.batches, public.modules, public.lessons, public.assignments, public.exams to authenticated;
grant select, update on public.users to authenticated;
grant select, insert on public.attempts, public.telemetry_events to authenticated;

-- Helper functions
create or replace function public.current_user_role()
returns user_role
language sql
stable
security definer
as $$
  select role from public.users where id = auth.uid();
$$;

create or replace function public.current_user_batch_id()
returns uuid
language sql
stable
security definer
as $$
  select batch_id from public.users where id = auth.uid();
$$;

-- Invite-code gated batch join RPC
create or replace function public.join_batch_with_invite(
  p_invite_code text,
  p_dpdp_minor_consent boolean default false
)
returns uuid
language plpgsql
security definer
as $$
declare
  v_batch_id uuid;
begin
  select id into v_batch_id
  from public.batches
  where invite_code = p_invite_code and is_active = true;

  if v_batch_id is null then
    raise exception 'Invalid or inactive batch invite code';
  end if;

  update public.users
  set
    batch_id = v_batch_id,
    dpdp_minor_consent = p_dpdp_minor_consent,
    dpdp_consent_at = case when p_dpdp_minor_consent then now() else dpdp_consent_at end
  where id = auth.uid();

  return v_batch_id;
end;
$$;

-- 1. Batches policies
create policy "Teachers can manage batches"
  on public.batches for all
  using (public.current_user_role() = 'teacher');

create policy "Members can view their own batch"
  on public.batches for select
  using (id = public.current_user_batch_id());

-- 2. Users policies
create policy "Users can view own profile"
  on public.users for select
  using (id = auth.uid());

create policy "Users can update own profile"
  on public.users for update
  using (id = auth.uid())
  with check (id = auth.uid());

create policy "Teachers can view all users in their batch"
  on public.users for select
  using (
    public.current_user_role() = 'teacher'
    and batch_id = public.current_user_batch_id()
  );

create policy "Parents can view their linked children"
  on public.users for select
  using (
    public.current_user_role() = 'parent'
    and parent_id = auth.uid()
  );

-- 3. Modules, Lessons, Assignments, Exams (published content readable by batch members; teachers manage all)
create policy "Teachers manage modules"
  on public.modules for all
  using (public.current_user_role() = 'teacher');

create policy "Authenticated users read published modules"
  on public.modules for select
  using (is_published = true and auth.uid() is not null);

create policy "Teachers manage lessons"
  on public.lessons for all
  using (public.current_user_role() = 'teacher');

create policy "Authenticated users read lessons of published modules"
  on public.lessons for select
  using (
    exists (
      select 1 from public.modules m
      where m.id = module_id and m.is_published = true
    )
  );

create policy "Teachers manage assignments"
  on public.assignments for all
  using (public.current_user_role() = 'teacher');

create policy "Batch members read assignments"
  on public.assignments for select
  using (public.current_user_batch_id() is not null);

create policy "Teachers manage exams"
  on public.exams for all
  using (public.current_user_role() = 'teacher');

create policy "Batch members read exams"
  on public.exams for select
  using (public.current_user_batch_id() is not null);

-- 4. Attempts policies
create policy "Students insert own attempts"
  on public.attempts for insert
  with check (user_id = auth.uid());

create policy "Students view own attempts"
  on public.attempts for select
  using (user_id = auth.uid());

create policy "Parents view linked child attempts"
  on public.attempts for select
  using (
    exists (
      select 1 from public.users u
      where u.id = user_id and u.parent_id = auth.uid()
    )
  );

create policy "Teachers view batch attempts"
  on public.attempts for select
  using (
    public.current_user_role() = 'teacher'
    and exists (
      select 1 from public.users u
      where u.id = user_id and u.batch_id = public.current_user_batch_id()
    )
  );

-- 5. Telemetry Events policies
create policy "Batch members insert own telemetry"
  on public.telemetry_events for insert
  with check (
    user_id = auth.uid()
    and batch_id = public.current_user_batch_id()
  );

create policy "Teachers view batch telemetry"
  on public.telemetry_events for select
  using (
    public.current_user_role() = 'teacher'
    and batch_id = public.current_user_batch_id()
  );
