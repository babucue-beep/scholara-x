---
name: release-check
description: Verify lint, TypeScript typecheck, Zod schema validation, tests, and environment variable hygiene before committing or deploying.
---

# Release Check Skill

Use this skill before completing any milestone or deploying to Vercel + Supabase.

## Checklist
1. Run `pnpm lint`, `pnpm typecheck`, `pnpm validate:schemas`, and `pnpm test`.
2. Verify `.env.example` has zero real secrets and `SUPABASE_SERVICE_ROLE_KEY` / `GEMINI_API_KEY` are never prefixed with `NEXT_PUBLIC_`.
3. Confirm `apps/web` builds cleanly with `Root Directory: apps/web` for Vercel.
