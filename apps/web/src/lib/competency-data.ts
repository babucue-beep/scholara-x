import type { SIMPLE_COPY } from "@/components/SimpleCopyHint";

export type ErrorKey = keyof typeof SIMPLE_COPY.errorLabels;

export interface CompetencyItem {
  module_slug: string;
  brand_channel: "scholara_x" | "colab";
  rulePrompt: string;
  ruleOptions: string[];
  correctRule: string;
  assertion: string;
  reason: string;
  arOptions: string[];
  correctAr: string;
  explanation: string;
  errorKey: ErrorKey;
}

const ITEMS: CompetencyItem[] = [
  {
    module_slug: "sci-ch01-chemical-reactions",
    brand_channel: "scholara_x",
    rulePrompt: "Which rule governs balancing Fe + H₂O → Fe₃O₄ + H₂?",
    ruleOptions: [
      "Law of Conservation of Mass (change coefficients only)",
      "Change subscripts inside H₂O",
      "Ignore physical states",
    ],
    correctRule: "Law of Conservation of Mass (change coefficients only)",
    assertion: "Assertion (A): Respiration is an exothermic process.",
    reason:
      "Reason (R): Glucose combines with oxygen in cells to release energy.",
    arOptions: [
      "Both A and R are true, and R is the correct explanation of A",
      "Both A and R are true, but R is not the correct explanation of A",
      "A is true, but R is false",
      "A is false, but R is true",
    ],
    correctAr: "Both A and R are true, and R is the correct explanation of A",
    explanation:
      "Cellular respiration breaks down glucose with O₂, releasing heat/ATP energy.",
    errorKey: "concept_gap",
  },
  {
    module_slug: "math-ch04-quadratic-equations",
    brand_channel: "scholara_x",
    rulePrompt:
      "Which condition gives two equal real roots for ax² + bx + c = 0?",
    ruleOptions: ["D = b² − 4ac = 0", "D > 0", "D < 0"],
    correctRule: "D = b² − 4ac = 0",
    assertion: "Assertion (A): 2x² − 4x + 3 = 0 has no real roots.",
    reason: "Reason (R): Its discriminant D = (−4)² − 4(2)(3) = −8 < 0.",
    arOptions: [
      "Both A and R are true, and R is the correct explanation of A",
      "Both A and R are true, but R is not the correct explanation of A",
      "A is true, but R is false",
      "A is false, but R is true",
    ],
    correctAr: "Both A and R are true, and R is the correct explanation of A",
    explanation: "When D < 0, √D is not real, so the equation has no real roots.",
    errorKey: "sign_error",
  },
  {
    module_slug: "math-ch04-quadratic-equations",
    brand_channel: "colab",
    rulePrompt:
      "Which condition gives two equal real roots for 2x² + kx + 3 = 0?",
    ruleOptions: ["D = b² − 4ac = 0", "D > 0", "b = 0"],
    correctRule: "D = b² − 4ac = 0",
    assertion: "Assertion (A): For equal roots, k = ±2√6.",
    reason: "Reason (R): k² − 4(2)(3) = 0 gives k² = 24.",
    arOptions: [
      "Both A and R are true, and R is the correct explanation of A",
      "Both A and R are true, but R is not the correct explanation of A",
      "A is true, but R is false",
      "A is false, but R is true",
    ],
    correctAr: "Both A and R are true, and R is the correct explanation of A",
    explanation: "k² = 24 yields both +2√6 and −2√6.",
    errorKey: "sign_error",
  },
];

export function getCompetencyItem(
  moduleSlug: string,
  brandChannel: "scholara_x" | "colab"
): CompetencyItem | null {
  return (
    ITEMS.find(
      (i) => i.module_slug === moduleSlug && i.brand_channel === brandChannel
    ) ?? null
  );
}
