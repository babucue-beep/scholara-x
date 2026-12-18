---
name: curriculum-author
description: Author CBSE Class 10 (2026–27) subject modules, lessons, assignments with step-marking rubrics, and end-of-module exams conforming to @scholara-x/schemas.
---

# Curriculum Author Skill

Use this skill when creating or updating CBSE Class 10 modules, question banks, or rubrics.

## Guidelines
1. **CBSE Alignment:** Target CBSE Class 10 (2026–27 / 2027 board batch) syllabus codes: Mathematics (`041`/`241`), Science (`086`), Social Science (`087`), English, and Second Language/IT.
2. **Schema Compliance:** Every module JSON must validate against `ModuleSchema` in `@scholara-x/schemas` (see `packages/schemas/MODULE_TEMPLATE.json`).
3. **Step-Marking Rubrics:** Subjective/numerical assignments must include the 4-part CBSE step-marking rubric: `Given → Formula → Substitution → Final unit`.
4. **Error Taxonomy:** Tag distractors and common mistakes with one of: `concept_gap`, `sign_error`, `unit_mismatch`, `time_out`.
