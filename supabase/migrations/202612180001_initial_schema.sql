-- ============================================================================
-- Scholara X — Initial Database Schema (CBSE Class 10, 2026–27)
-- ============================================================================

create extension if not exists "pgcrypto";

-- Enums
create type user_role as enum ('student', 'teacher', 'parent');
create type subject_code as enum (
  'MATH_041',
  'MATH_241',
  'SCI_086',
  'SST_087',
  'ENG_184',
  'LANG_IT'
);
create type error_taxonomy as enum (
  'concept_gap',
  'sign_error',
  'unit_mismatch',
  'time_out'
);
create type question_type as enum ('mcq', 'numerical', 'subjective');

-- 1. Batches (invite-code gated)
create table public.batches (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  board_year text not null default '2026-27',
  invite_code text not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Users (extends auth.users; includes DPDP minor-consent flag)
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  role user_role not null default 'student',
  full_name text not null,
  phone text,
  batch_id uuid references public.batches(id) on delete set null,
  parent_id uuid references public.users(id) on delete set null,
  dpdp_minor_consent boolean not null default false,
  dpdp_consent_at timestamptz,
  created_at timestamptz not null default now()
);

create index idx_users_batch_id on public.users(batch_id);
create index idx_users_parent_id on public.users(parent_id);

-- 3. Modules
create table public.modules (
  id text primary key,
  subject subject_code not null,
  chapter_number int not null check (chapter_number > 0),
  title text not null,
  batch_year text not null default '2026-27',
  widget_id text not null,
  mastery_threshold numeric(4,2) not null default 0.75 check (mastery_threshold between 0 and 1),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

-- 4. Lessons
create table public.lessons (
  id text primary key,
  module_id text not null references public.modules(id) on delete cascade,
  title text not null,
  order_index int not null default 1,
  duration_minutes int not null default 20,
  sim_initial_state jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_lessons_module_id on public.lessons(module_id);

-- 5. Assignments (auto-graded + CBSE step-marking rubric)
create table public.assignments (
  id uuid primary key default gen_random_uuid(),
  module_id text not null references public.modules(id) on delete cascade,
  title text not null,
  questions jsonb not null default '[]'::jsonb,
  due_at timestamptz,
  created_at timestamptz not null default now()
);

create index idx_assignments_module_id on public.assignments(module_id);

-- 6. Exams (end-of-module with mastery gating)
create table public.exams (
  id uuid primary key default gen_random_uuid(),
  module_id text not null references public.modules(id) on delete cascade,
  title text not null,
  duration_minutes int not null default 30,
  questions jsonb not null default '[]'::jsonb,
  passing_score numeric(4,2) not null default 0.75,
  created_at timestamptz not null default now()
);

create index idx_exams_module_id on public.exams(module_id);

-- 7. Attempts (assignments & exams, with error taxonomy & 72h remediation)
create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  module_id text not null references public.modules(id) on delete cascade,
  exam_id uuid references public.exams(id) on delete set null,
  assignment_id uuid references public.assignments(id) on delete set null,
  answers jsonb not null default '{}'::jsonb,
  score numeric(5,2) not null default 0,
  max_score numeric(5,2) not null default 0,
  accuracy numeric(5,4) generated always as (
    case when max_score > 0 then least(1.0, score / max_score) else 0 end
  ) stored,
  error_breakdown jsonb not null default '{"concept_gap":0,"sign_error":0,"unit_mismatch":0,"time_out":0}'::jsonb,
  time_spent_seconds int not null default 0,
  remediation_due_at timestamptz,
  submitted_at timestamptz not null default now(),
  constraint chk_attempt_target check (exam_id is not null or assignment_id is not null)
);

create index idx_attempts_user_module on public.attempts(user_id, module_id);
create index idx_attempts_remediation on public.attempts(remediation_due_at) where remediation_due_at is not null;

-- 8. Telemetry Events (live polls, mistake mirror, canvas sync, time-on-task)
create table public.telemetry_events (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.batches(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  module_id text references public.modules(id) on delete set null,
  event_type text not null,
  error_tag error_taxonomy,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_telemetry_batch_created on public.telemetry_events(batch_id, created_at desc);
create index idx_telemetry_user on public.telemetry_events(user_id);

-- 9. Materialized View: Daily Mastery Rollups
create materialized view public.daily_mastery_rollup as
select
  date_trunc('day', a.submitted_at)::date as activity_date,
  u.batch_id,
  a.module_id,
  m.subject,
  count(distinct a.user_id) as active_students,
  count(a.id) as total_attempts,
  round(avg(a.accuracy)::numeric, 4) as avg_accuracy,
  round(avg(a.time_spent_seconds)::numeric, 1) as avg_time_seconds,
  sum((a.error_breakdown->>'concept_gap')::int) as concept_gap_count,
  sum((a.error_breakdown->>'sign_error')::int) as sign_error_count,
  sum((a.error_breakdown->>'unit_mismatch')::int) as unit_mismatch_count,
  sum((a.error_breakdown->>'time_out')::int) as time_out_count
from public.attempts a
join public.users u on u.id = a.user_id
join public.modules m on m.id = a.module_id
group by 1, 2, 3, 4;

create unique index idx_daily_mastery_rollup_pk
  on public.daily_mastery_rollup(activity_date, batch_id, module_id);

-- Helper function to refresh materialized view
create or replace function public.refresh_daily_mastery_rollup()
returns void
language sql
security definer
as $$
  refresh materialized view concurrently public.daily_mastery_rollup;
$$;
