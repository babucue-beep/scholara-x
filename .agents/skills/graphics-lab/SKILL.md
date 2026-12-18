---
name: graphics-lab
description: Build deterministic, lightweight SVG and HTML5 Canvas interactive widgets in @scholara-x/sim-engine for budget Android devices.
---

# Graphics Lab Skill

Use this skill when building or modifying interactive classroom simulations in `packages/sim-engine`.

## Guidelines
1. **Deterministic & Lightweight:** Use pure TypeScript math + SVG or HTML5 Canvas. Avoid heavy 3D libraries so budget Android phones maintain 60fps.
2. **Mobile-First:** Support touch/pointer events, responsive `viewBox` / DPR scaling, and minimum 44px touch targets for sliders and controls.
3. **Sync-Ready State:** Expose serializable state props (`onStateChange`, `initialState`) so the teacher's live classroom canvas can broadcast state over Supabase Realtime.
