import type { ErrorTaxonomy } from "@scholara-x/schemas";

export interface ModulePollOption {
  label: string;
  isCorrect: boolean;
  misconceptionTag?: ErrorTaxonomy;
}

export interface ModuleAsset {
  module_slug: string;
  subject_code: string;
  lab_key: "quadratic-parabola-explorer" | "ray-optics-bench" | null;
  poll: {
    question: string;
    options: ModulePollOption[];
  } | null;
}

export const MODULE_ASSETS: Record<string, ModuleAsset> = {
  "math-ch04-quadratic-equations": {
    module_slug: "math-ch04-quadratic-equations",
    subject_code: "MATH_041",
    lab_key: "quadratic-parabola-explorer",
    poll: {
      question:
        "Quick Poll: If b² − 4ac < 0, how many times does the parabola cut the x-axis?",
      options: [
        { label: "0 times (no real roots)", isCorrect: true },
        { label: "2 times", isCorrect: false, misconceptionTag: "concept_gap" },
        { label: "1 time", isCorrect: false, misconceptionTag: "sign_error" },
      ],
    },
  },
  "sci-ch09-light-reflection-refraction": {
    module_slug: "sci-ch09-light-reflection-refraction",
    subject_code: "SCI_086",
    lab_key: "ray-optics-bench",
    poll: {
      question:
        "Quick Poll: For a concave mirror, if object is at C (u = 2f), what is the magnification m?",
      options: [
        { label: "m = −1 (same size, inverted)", isCorrect: true },
        { label: "m = +1 (same size, erect)", isCorrect: false, misconceptionTag: "sign_error" },
        { label: "m = −2 (magnified)", isCorrect: false, misconceptionTag: "concept_gap" },
      ],
    },
  },
};

export function getModuleAssets(
  moduleSlug: string,
  subjectCode: string
): ModuleAsset | null {
  const asset = MODULE_ASSETS[moduleSlug];
  if (!asset) return null;
  if (asset.subject_code !== subjectCode) return null;
  return asset;
}
