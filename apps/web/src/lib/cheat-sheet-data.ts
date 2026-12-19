export interface CheatSheetContent {
  module_slug: string;
  subject_code: string;
  rules: string[];
  presentationCues: string[];
  traps: { label: string; fix: string }[];
  selfCheck: { q2m: string; q3m: string; answers: string };
}

export const CHEAT_SHEET_CONTENT: Record<string, CheatSheetContent> = {
  "sci-ch01-chemical-reactions": {
    module_slug: "sci-ch01-chemical-reactions",
    subject_code: "SCI_086",
    rules: [
      "Law of Conservation of Mass: total atoms on LHS = RHS.",
      "Combination: A + B → AB (e.g., CaO + H₂O → Ca(OH)₂ + heat).",
      "Decomposition: AB → A + B (thermal, electrolytic, or photolytic).",
      "Displacement: more reactive metal displaces less reactive metal.",
      "Redox: Oxidation = gain of O / loss of H; Reduction = loss of O / gain of H.",
    ],
    presentationCues: [
      "Write physical states: (s), (l), (g), (aq).",
      "Mention reaction conditions (Δ, sunlight, catalyst) above arrow.",
    ],
    traps: [
      {
        label: "Wrong or missing unit",
        fix: "Always include (s), (l), (g), (aq) state symbols in balanced equations.",
      },
      {
        label: "Wrong rule or formula",
        fix: "Never change subscripts (e.g., H₂O) while balancing; only change coefficients.",
      },
      {
        label: "Missing step",
        fix: "State both the oxidised and reduced substance in redox questions.",
      },
    ],
    selfCheck: {
      q2m: "2M: Balance Fe + H₂O → Fe₃O₄ + H₂ with state symbols.",
      q3m: "3M: Identify oxidised/reduced substance in CuO + H₂ → Cu + H₂O.",
      answers: "2M: 3Fe(s)+4H₂O(g)→Fe₃O₄(s)+4H₂(g) | 3M: H₂ oxidised, CuO reduced.",
    },
  },
  "math-ch04-quadratic-equations": {
    module_slug: "math-ch04-quadratic-equations",
    subject_code: "MATH_041",
    rules: [
      "Standard form: ax² + bx + c = 0, where a ≠ 0.",
      "Quadratic Formula: x = (−b ± √(b² − 4ac)) / 2a.",
      "Discriminant: D = b² − 4ac.",
      "D > 0: 2 distinct real roots; D = 0: 2 equal real roots; D < 0: no real roots.",
    ],
    presentationCues: [
      "Explicitly state a, b, c with their signs before computing D.",
      "Verify k ≠ 0 when finding k for equal roots.",
    ],
    traps: [
      {
        label: "Sign flip (+ / −)",
        fix: "Keep (−b)² positive and watch −4ac when a or c is negative.",
      },
      {
        label: "Wrong rule or formula",
        fix: "Set D = 0 (not D > 0) for equal real roots.",
      },
      {
        label: "Missing step",
        fix: "Write both roots clearly in the Final Answer.",
      },
    ],
    selfCheck: {
      q2m: "2M: Find discriminant of 2x² − 4x + 3 = 0.",
      q3m: "3M: Find k if 2x² + kx + 3 = 0 has two equal real roots.",
      answers: "2M: D = −8 (no real roots) | 3M: k = ±2√6.",
    },
  },
  "sci-ch09-light-reflection-refraction": {
    module_slug: "sci-ch09-light-reflection-refraction",
    subject_code: "SCI_086",
    rules: [
      "Mirror Formula: 1/f = 1/v + 1/u.",
      "Lens Formula: 1/f = 1/v − 1/u.",
      "Magnification (Mirror): m = h′/h = −v/u.",
      "Power of Lens: P = 1/f (in metres), SI unit: Dioptre (D).",
    ],
    presentationCues: [
      "Apply New Cartesian Sign Convention: u is always negative.",
      "Concave mirror/lens: f < 0; Convex mirror/lens: f > 0.",
    ],
    traps: [
      {
        label: "Sign flip (+ / −)",
        fix: "Check mirror (−v/u) vs. lens (+v/u) magnification sign.",
      },
      {
        label: "Wrong or missing unit",
        fix: "Convert f from cm to m before computing Power P = 1/f (D).",
      },
      {
        label: "Small math slip",
        fix: "Take reciprocal at the end to get v from 1/v.",
      },
    ],
    selfCheck: {
      q2m: "2M: Find power of a convex lens of focal length 25 cm.",
      q3m: "3M: Object at 30 cm from concave mirror (f = 15 cm). Find v.",
      answers: "2M: +4 D | 3M: v = −30 cm (real, inverted).",
    },
  },
};

export function getCheatSheetContent(
  moduleSlug: string,
  subjectCode: string
): CheatSheetContent | null {
  const item = CHEAT_SHEET_CONTENT[moduleSlug];
  if (!item) return null;
  if (item.subject_code !== subjectCode) return null;
  return item;
}
