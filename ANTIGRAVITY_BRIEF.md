# Scholara X (`scholara-x`) — Project Brief

**Target Cohort:** CBSE Class 10 (2026–27 / 2027 Board Batch)  
**Subjects:** Mathematics (041/241), Science (086), Social Science (087), English, Second Language / IT  
**Scope:** `@scholara-x/*`

## Core Architecture
1. **Real-Time Classroom & Interactive Graphics:**
   - SVG + HTML5 Canvas + LaTeX, optimized for budget Android phones (mobile-first, low memory footprint).
   - Live audio/video (Zoom/Meet/LiveKit) decoupled from the synced interactive canvas.
2. **Integrated Assignments:**
   - Auto-graded MCQs and numericals with tolerance checks.
   - Teacher-reviewed CBSE step-marking rubrics (`Given → Formula → Substitution → Final unit`).
3. **End-of-Module Exams & Revision Loop:**
   - Mastery gating, **Live Mistake Mirror** (anonymous grouped misconceptions during live polls), and automatic **72-hour revision loop** for missed topics.
4. **In-Depth Analytics:**
   - Accuracy, error taxonomy (`concept_gap`, `sign_error`, `unit_mismatch`, `time_out`), time-on-task, cohort heatmaps, and WhatsApp-friendly 1-page parent progress digests.

## Monorepo Layout
- `apps/web/` — Next.js (App Router) classroom, interactive canvas, exam runner, dashboards
- `packages/schemas/` — `@scholara-x/schemas` (Zod/JSON schemas + `MODULE_TEMPLATE.json`)
- `packages/sim-engine/` — `@scholara-x/sim-engine` (deterministic interactive graphics widgets)
- `services/curriculum-mcp/` — MCP server for syllabus & question banks
- `services/analytics-mcp/` — MCP server for mastery views & parent digests
- `supabase/` — SQL migrations, RLS policies, materialized views, seed data
