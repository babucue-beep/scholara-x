# Scholara X — Dry-Run Pilot Class QA Test Script

**Target:** CBSE Class 10 (2026–27 / 2027 Board Batch)  
**Test Accounts:** 1 Teacher (`teacher@test`), 2 Students (`student1@test`, `student2@test`), 1 Parent (`parent@test`)  
**Test Batch Invite Code:** `CBSE-2027-ALPHA`

---

## 1. Pre-Flight & Secret Hygiene
- [ ] Confirm `.env.local` is gitignored (`git status` does not list `.env.local`).
- [ ] Confirm `SUPABASE_SERVICE_ROLE_KEY` and `GEMINI_API_KEY` are **not** prefixed with `NEXT_PUBLIC_` anywhere in `apps/web/`.
- [ ] Confirm GitHub Actions CI (`.github/workflows/ci.yml`) is green on `main`.

## 2. Supabase RLS & Invite-Code Gating
- [ ] Sign in as `student1@test` and join batch using `CBSE-2027-ALPHA` with `dpdp_minor_consent = true`.
- [ ] Attempt to join with an invalid code (`INVALID-CODE`) → verify it raises an error.
- [ ] Submit a dummy attempt as `student1@test`.
- [ ] Sign in as `student2@test` → verify `student2@test` **cannot** read `student1@test`'s attempts.
- [ ] Sign in as `parent@test` (linked via `parent_id`) → verify `parent@test` can read `student1@test`'s attempts.

## 3. Teacher Live Canvas Sync & Mobile Viewport (360×800 Android)
- [ ] Open `/modules/math-ch04-quadratic-equations` as Teacher on Desktop and as `student1@test` on Mobile (360px width).
- [ ] Teacher drags `a`, `b`, `c` sliders on the Quadratic Parabola widget → verify `student1@test` sees the updated parabola & Δ badge (`>0`, `=0`, `<0`) without audio/video interruption.
- [ ] Open `/modules/sci-ch09-light-reflection-refraction` and repeat: toggle Concave / Convex mirror and drag `|f|` and `|u|` sliders → verify ray diagram, `v`, and `m` update smoothly at 60fps with ≥44px touch targets.

## 4. Live Poll, Mistake Mirror & Assignment
- [ ] In **Live Poll & Mistake Mirror**, vote on an incorrect option → verify cohort percentages update and the misconception tag (`concept_gap` / `sign_error`) is displayed anonymously.
- [ ] In **Integrated Assignment & CBSE Step-Marking Rubric**:
  - [ ] Answer Q1 (MCQ) and Q2 (Numerical) and click **Check Assignment**.
  - [ ] Verify tolerance check works for numericals and the 4-step CBSE rubric (`Given → Formula → Substitution → Final Unit`) is visible.

## 5. Module Exam, Offline Auto-Save & 72h Remediation Loop
- [ ] Open `/exam/math-ch04-quadratic-equations`.
- [ ] Answer Q1, then toggle **Offline** in Chrome DevTools Network tab → verify badge switches to `Offline • Saved locally`.
- [ ] Reload the page while offline/online → verify Q1 answer and elapsed timer restore from `localStorage`.
- [ ] Deliberately miss one question and click **Submit Module Exam** → verify mastery gate message and that the missed question is added to the 72-hour remediation queue.

## 6. Printable 1-Page & WhatsApp Parent Digest
- [ ] Open `/digest`.
- [ ] Verify the missed question appears under **72-Hour Remediation Queue** with its `dueAt` timestamp (+72h) and error tag.
- [ ] Click **Copy WhatsApp Summary** → paste into WhatsApp/Notepad and verify clean formatting.
- [ ] Click **Print 1-Page PDF** → verify `.no-print` buttons are hidden and the digest fits cleanly on 1 page.
