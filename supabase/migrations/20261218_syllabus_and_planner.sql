-- File: supabase/migrations/20261218_syllabus_and_planner.sql
-- Adds full CBSE Class 10 syllabus storage and Quarterly/Midterm academic planning for Scholara X.

create extension if not exists "pgcrypto";

-- 1. Master Syllabus Items (shared across batches, readable by authenticated users)
create table if not exists public.syllabus_items (
  id uuid primary key default gen_random_uuid(),
  academic_year text not null default '2026-2027',
  subject_code text not null,
  subject_name text not null,
  chapter_number integer not null,
  title text not null,
  blueprint_tag text,
  weightage_marks numeric(4,1),
  lab_route text,
  exam_route text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (academic_year, subject_code, chapter_number)
);

-- 2. Per-Student Syllabus Progress (RLS-isolated per student)
create table if not exists public.student_syllabus_progress (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references auth.users(id) on delete cascade,
  batch_id uuid references public.batches(id) on delete set null,
  syllabus_item_id uuid not null references public.syllabus_items(id) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'mastered')),
  mastery_pct numeric(5,2) not null default 0 check (mastery_pct >= 0 and mastery_pct <= 100),
  updated_at timestamptz not null default now(),
  unique (student_id, syllabus_item_id)
);

-- 3. Academic Planning Milestones (Quarterly, Midterm / Half-Yearly, Pre-Board)
create table if not exists public.academic_milestones (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.batches(id) on delete cascade,
  exam_window text not null check (exam_window in ('quarterly', 'midterm', 'pre_board', 'board')),
  title text not null,
  target_date date not null,
  syllabus_item_ids uuid[] not null default '{}',
  target_readiness_pct integer not null default 80 check (target_readiness_pct between 0 and 100),
  notes text,
  created_at timestamptz not null default now()
);

-- 4. Student Milestone Checklist State (RLS-isolated)
create table if not exists public.student_milestone_checks (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references auth.users(id) on delete cascade,
  milestone_id uuid not null references public.academic_milestones(id) on delete cascade,
  completed boolean not null default false,
  completed_at timestamptz,
  unique (student_id, milestone_id)
);

create index if not exists idx_syllabus_subject_order on public.syllabus_items (academic_year, subject_code, sort_order);
create index if not exists idx_progress_student on public.student_syllabus_progress (student_id);
create index if not exists idx_milestones_batch_date on public.academic_milestones (batch_id, target_date);

-- Enable Row-Level Security
alter table public.syllabus_items enable row level security;
alter table public.student_syllabus_progress enable row level security;
alter table public.academic_milestones enable row level security;
alter table public.student_milestone_checks enable row level security;

-- Syllabus items: readable by any authenticated user
drop policy if exists "syllabus_items_select_auth" on public.syllabus_items;
create policy "syllabus_items_select_auth"
  on public.syllabus_items for select
  to authenticated
  using (true);

-- Student syllabus progress: own rows
drop policy if exists "progress_student_all" on public.student_syllabus_progress;
create policy "progress_student_all"
  on public.student_syllabus_progress for all
  to authenticated
  using (student_id = auth.uid())
  with check (student_id = auth.uid());

-- Academic milestones: readable by members of the batch
drop policy if exists "milestones_batch_select" on public.academic_milestones;
create policy "milestones_batch_select"
  on public.academic_milestones for select
  to authenticated
  using (
    batch_id = public.current_user_batch_id()
  );

-- Student milestone checks: own rows only
drop policy if exists "milestone_checks_student_all" on public.student_milestone_checks;
create policy "milestone_checks_student_all"
  on public.student_milestone_checks for all
  to authenticated
  using (student_id = auth.uid())
  with check (student_id = auth.uid());
