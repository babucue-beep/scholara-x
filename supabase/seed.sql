-- ============================================================================
-- Scholara X — Seed Data (Pilot Batch & Two Pilot Chapters)
-- ============================================================================

insert into public.batches (id, name, board_year, invite_code, is_active)
values (
  '11111111-1111-1111-1111-111111111111',
  'CBSE Class 10 Alpha Batch',
  '2026-27',
  'CBSE-2027-ALPHA',
  true
)
on conflict (invite_code) do nothing;

-- Pilot Module 1: Mathematics (041) — Quadratic Equations
insert into public.modules (id, subject, chapter_number, title, batch_year, widget_id, mastery_threshold, is_published)
values (
  'math-ch04-quadratic-equations',
  'MATH_041',
  4,
  'Quadratic Equations',
  '2026-27',
  'quadratic-parabola-explorer',
  0.75,
  true
)
on conflict (id) do nothing;

insert into public.lessons (id, module_id, title, order_index, duration_minutes, sim_initial_state)
values (
  'lesson-math-ch04-01',
  'math-ch04-quadratic-equations',
  'Standard Form, Parabola & Discriminant',
  1,
  25,
  '{"a": 1, "b": -5, "c": 6}'::jsonb
)
on conflict (id) do nothing;

-- Pilot Module 2: Science (086) — Light: Reflection & Refraction
insert into public.modules (id, subject, chapter_number, title, batch_year, widget_id, mastery_threshold, is_published)
values (
  'sci-ch09-light-reflection-refraction',
  'SCI_086',
  9,
  'Light – Reflection & Refraction',
  '2026-27',
  'ray-optics-bench',
  0.75,
  true
)
on conflict (id) do nothing;

insert into public.lessons (id, module_id, title, order_index, duration_minutes, sim_initial_state)
values (
  'lesson-sci-ch09-01',
  'sci-ch09-light-reflection-refraction',
  'Spherical Mirrors & Focal Length Ray Diagrams',
  1,
  25,
  '{"elementType": "concave_mirror", "focalLength": 15, "objectDistance": 30}'::jsonb
)
on conflict (id) do nothing;
