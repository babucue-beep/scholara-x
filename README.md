# Scholara X (`scholara-x`)

Real-time private online tuition platform for **CBSE Class 10 (2026–27 / 2027 board batch)** covering Mathematics (`041`/`241`), Science (`086`), Social Science (`087`), English, and Second Language/IT.

## Monorepo Structure
- `apps/web/` — Next.js (App Router) classroom, interactive canvas, exam runner, and parent digest
- `packages/schemas/` — `@scholara-x/schemas` (Zod/JSON schemas + `MODULE_TEMPLATE.json`)
- `packages/sim-engine/` — `@scholara-x/sim-engine` (deterministic SVG interactive widgets)
- `services/curriculum-mcp/` — MCP server for syllabus & question banks
- `services/analytics-mcp/` — MCP server for mastery views & parent digests
- `supabase/` — SQL migrations, RLS policies, `daily_mastery_rollup` materialized view, and seed data

## Local Development

```bash
pnpm install
cp .env.example .env.local
pnpm typecheck
pnpm validate:schemas
pnpm dev
```

## Supabase Setup

1. Create a new Supabase project.
2. Run the SQL migrations in order in the Supabase SQL Editor (or via `supabase db push`):
   - `supabase/migrations/202612180001_initial_schema.sql`
   - `supabase/migrations/202612180002_rls_policies.sql`
3. Load the pilot batch and modules:
   - `supabase/seed.sql`
4. Refresh the materialized view periodically (e.g., via `pg_cron` or an Edge Function):
   ```sql
   select public.refresh_daily_mastery_rollup();
   ```

## Vercel Deployment

1. Import the GitHub repository into Vercel.
2. Set **Root Directory** to `apps/web`.
3. Configure the following **Environment Variables** in Vercel:

| Variable | Scope | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Client & Server | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client & Server | Your Supabase anonymous/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-Only** | **NEVER** prefix with `NEXT_PUBLIC_` |
| `GEMINI_API_KEY` | **Server-Only** | **NEVER** prefix with `NEXT_PUBLIC_` |
| `NEXT_PUBLIC_LIVE_CLASS_PROVIDER` | Client & Server | `meet` (default) or `livekit` |
| `NEXT_PUBLIC_APP_URL` | Client & Server | Production URL (e.g., `https://scholara-x.vercel.app`) |

4. Deploy. GitHub Actions CI (`.github/workflows/ci.yml`) runs `pnpm lint`, `pnpm typecheck`, `pnpm validate:schemas`, and `pnpm test` on every push and pull request.

## Pre-Launch Checklist
- [ ] Run `pnpm typecheck && pnpm validate:schemas && pnpm build`
- [ ] Run `supabase/tests/rls_isolation_test.sql` in Supabase SQL Editor
- [ ] Push to `main`: `git push origin main` and verify `.github/workflows/ci.yml` and `.github/workflows/e2e.yml` are green

