export interface InteractiveLab {
  lab_key: string;
  subject_code: string;
  title: string;
  is_active: boolean;
}

export const INTERACTIVE_LABS: Record<string, InteractiveLab> = {
  "quadratic-parabola-explorer": {
    lab_key: "quadratic-parabola-explorer",
    subject_code: "MATH_041",
    title: "Quadratic Parabola & Discriminant Explorer",
    is_active: true,
  },
  "ray-optics-bench": {
    lab_key: "ray-optics-bench",
    subject_code: "SCI_086",
    title: "Ray Diagram & Focal Length Bench",
    is_active: true,
  },
};

export function inferLabKey(chapterId: string): string | null {
  if (
    chapterId === "math-ch04-quadratic-equations" ||
    chapterId === "math-ch02-polynomials"
  ) {
    return "quadratic-parabola-explorer";
  }
  if (
    chapterId === "sci-ch09-light-reflection-refraction" ||
    chapterId === "sci-ch10-human-eye"
  ) {
    return "ray-optics-bench";
  }
  return null;
}

export function resolveLabRoute(item: {
  id: string;
  subject: string;
  lab_key?: string | null;
}): { href: string; hasLab: boolean; label: string } {
  const key = item.lab_key ?? inferLabKey(item.id);
  const lab = key ? INTERACTIVE_LABS[key] : undefined;

  if (lab && lab.is_active && lab.subject_code === item.subject) {
    return {
      href: `/modules/${item.id}`,
      hasLab: true,
      label: "Open Lab",
    };
  }

  return {
    href: `/exam/${item.id}`,
    hasLab: false,
    label: "Chapter Drill",
  };
}
