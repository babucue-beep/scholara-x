-- =====================================================================
-- CO-LAB SACHET ENGINE: TABLES, RLS & FIRST 6 SEEDED CBSE 2026-27 SKUs
-- =====================================================================

-- 1. Sachet SKU Catalog (Co-Lab storefront SKUs)
create table if not exists public.sachet_skus (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  brand_channel text not null default 'colab' check (brand_channel in ('colab', 'scholara_x')),
  sku_type text not null check (sku_type in ('drop', 'case_pack', 'weekly_pass', 'live_sprint')),
  subject_code text,
  title text not null,
  subtitle text not null,
  price_inr integer not null check (price_inr > 0),
  duration_hours integer not null default 72,
  min_pool_seats integer not null default 0,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Join Table: Slices existing public.syllabus_items dynamically
create table if not exists public.sachet_syllabus_slices (
  id uuid primary key default gen_random_uuid(),
  sachet_sku_id uuid not null references public.sachet_skus(id) on delete cascade,
  syllabus_item_id uuid not null references public.syllabus_items(id) on delete cascade,
  rubric_focus_tags text[] not null default '{}',
  question_cap integer not null default 10,
  sort_order integer not null default 0,
  unique (sachet_sku_id, syllabus_item_id)
);

-- 3. Student / Guest Entitlements
create table if not exists public.student_sachet_entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  guest_phone_hash text,
  sachet_sku_id uuid not null references public.sachet_skus(id) on delete restrict,
  pool_slot_id text,
  payment_ref text,
  amount_paid_inr integer not null,
  split_invite_code text unique,
  split_claimed_by text,
  expires_at timestamptz not null,
  upgraded_to_cohort boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_sachet_skus_active on public.sachet_skus (brand_channel, is_active, sort_order);
create index if not exists idx_sachet_slices_sku on public.sachet_syllabus_slices (sachet_sku_id);
create index if not exists idx_entitlements_user on public.student_sachet_entitlements (user_id);
create index if not exists idx_entitlements_phone on public.student_sachet_entitlements (guest_phone_hash);

-- 4. Enable Row-Level Security
alter table public.sachet_skus enable row level security;
alter table public.sachet_syllabus_slices enable row level security;
alter table public.student_sachet_entitlements enable row level security;

drop policy if exists "sachet_skus_public_read" on public.sachet_skus;
create policy "sachet_skus_public_read"
  on public.sachet_skus for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "sachet_slices_public_read" on public.sachet_syllabus_slices;
create policy "sachet_slices_public_read"
  on public.sachet_syllabus_slices for select
  to anon, authenticated
  using (true);

drop policy if exists "entitlements_owner_read" on public.student_sachet_entitlements;
create policy "entitlements_owner_read"
  on public.student_sachet_entitlements for select
  to authenticated
  using (user_id = auth.uid());

-- 5. Seed first 6 Co-Lab Sachet SKUs
insert into public.sachet_skus
  (slug, brand_channel, sku_type, subject_code, title, subtitle, price_inr, duration_hours, min_pool_seats, sort_order)
values
  ('math-041-quadratic-drop', 'colab', 'drop', '041',
   'Quadratic Equations Drop', '45m lab · discriminant, k-constraints & sign_error catch', 99, 72, 0, 10),
  ('sci-086-optics-case-pack', 'colab', 'case_pack', '086',
   'Light & Electricity Case Pack', '5 competency/case drills · mirror sign convention & circuit rubrics', 349, 336, 0, 20),
  ('sst-087-eco-history-drop', 'colab', 'drop', '087',
   'Money & Credit + Nationalism Drop', '45m source-based sprint · debt-trap & 4M board framing', 99, 72, 0, 30),
  ('eng-184-writing-grammar-pass', 'colab', 'weekly_pass', '184',
   'English Writing & Grammar Pass', '7-day rescue · analytical paragraph, formal letter & editing traps', 249, 168, 0, 40),
  ('tam-006-ilakkanam-drop', 'colab', 'drop', '006',
   'Tamil Ilakkanam & Letter Drop', '45m drill · sandhi rules, format & poetry appreciation', 99, 72, 0, 50),
  ('it-402-sql-calc-sprint', 'colab', 'live_sprint', '402',
   'IT 402 SQL & Calc Live Sprint', '60m pooled crash room · Base queries, keys & Calc formulas (10 seats)', 149, 24, 10, 60)
on conflict (slug) do nothing;

-- 6. Map Sachet SKUs to existing public.syllabus_items by blueprint_tag
insert into public.sachet_syllabus_slices (sachet_sku_id, syllabus_item_id, rubric_focus_tags, question_cap, sort_order)
select s.id, si.id, v.tags, v.q_cap, v.s_ord
from (
  values
    ('math-041-quadratic-drop',     'MATH-ALG-04', array['sign_error', 'constraint_omission', 'concept_gap'], 10, 1),
    ('sci-086-optics-case-pack',    'SCI-PHY-09',  array['sign_error', 'unit_mismatch', 'concept_gap'],       5,  1),
    ('sci-086-optics-case-pack',    'SCI-PHY-11',  array['formula_error', 'unit_mismatch'],                   5,  2),
    ('sst-087-eco-history-drop',    'SST-ECO-03',  array['concept_gap', 'superficial_analysis'],              6,  1),
    ('sst-087-eco-history-drop',    'SST-HIS-02',  array['concept_gap', 'missing_step'],                      4,  2),
    ('eng-184-writing-grammar-pass','ENG-SEC-B1',  array['format_missing', 'superficial_analysis'],           5,  1),
    ('eng-184-writing-grammar-pass','ENG-SEC-B2',  array['concept_gap', 'missing_step'],                      10, 2),
    ('tam-006-ilakkanam-drop',      'TAM-SEC-B',   array['spelling_error', 'concept_gap'],                    8,  1),
    ('tam-006-ilakkanam-drop',      'TAM-SEC-D',   array['format_missing', 'spelling_error'],                 2,  2),
    ('it-402-sql-calc-sprint',      'IT-DBM-04',   array['syntax_error', 'concept_gap'],                      6,  1),
    ('it-402-sql-calc-sprint',      'IT-CLC-03',   array['formula_error', 'missing_step'],                    4,  2)
) as v(slug, bp_tag, tags, q_cap, s_ord)
join public.sachet_skus s on s.slug = v.slug
join public.syllabus_items si
  on si.academic_year = '2026-27'
 and si.blueprint_tag = v.bp_tag
on conflict (sachet_sku_id, syllabus_item_id) do nothing;
