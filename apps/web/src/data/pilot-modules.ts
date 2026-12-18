import type { Module, SubjectCode } from "@scholara-x/schemas";
import { NCERT_EXTRA_MODULES } from "./ncert-syllabus";
import syllabusJson from "../../../../packages/schemas/cbse-10-syllabus-2026-27.json";

const SYLLABUS_FALLBACK_MODULES: Record<string, Module> = Object.fromEntries(
  (
    syllabusJson as Array<{
      id: string;
      subject: string;
      chapter: number;
      title: string;
      marks: number;
      blueprint: string;
    }>
  ).map((item) => {
    const validSubject: SubjectCode =
      item.subject === "MATH_041" ||
      item.subject === "MATH_241" ||
      item.subject === "SCI_086" ||
      item.subject === "SST_087" ||
      item.subject === "ENG_184"
        ? item.subject
        : "LANG_IT";
    return [
      item.id,
      {
        id: item.id,
        subject: validSubject,
        chapterNumber: item.chapter,
        title: item.title,
        batchYear: "2026-27",
        widgetId:
          validSubject === "SCI_086"
            ? "ray-optics-bench"
            : "quadratic-parabola-explorer",
        masteryThreshold: 0.75,
        lessons: [
          {
            id: `${item.id}-l1`,
            title: `${item.blueprint} (${item.marks} Marks)`,
            durationMinutes: 25,
          },
        ],
        questions: [
          {
            id: `${item.id}-q1`,
            type: "mcq",
            prompt: `Board-pattern check for ${item.title} (${item.blueprint}): Which step comes first in the CBSE marking rubric?`,
            options: ["Given", "Formula", "Substitution", "Final Unit"],
            correctAnswer: "Given",
            misconceptionTag: "concept_gap",
          },
        ],
      },
    ];
  })
);

export const PILOT_MODULES: Record<string, Module> = {
  ...SYLLABUS_FALLBACK_MODULES,
  ...NCERT_EXTRA_MODULES,
  "math-ch04-quadratic-equations": {
    id: "math-ch04-quadratic-equations",
    subject: "MATH_041",
    chapterNumber: 4,
    title: "Quadratic Equations",
    batchYear: "2026-27",
    widgetId: "quadratic-parabola-explorer",
    masteryThreshold: 0.75,
    lessons: [
      {
        id: "lesson-math-ch04-01",
        title: "Standard Form, Parabola & Discriminant",
        durationMinutes: 25,
      },
    ],
    questions: [
      {
        id: "q1-discriminant-roots",
        type: "mcq",
        prompt: "For 2x² − 4x + 3 = 0, what is the nature of the roots?",
        options: [
          "Two distinct real roots",
          "Two equal real roots",
          "No real roots",
          "One real root",
        ],
        correctAnswer: "No real roots",
        misconceptionTag: "sign_error",
      },
      {
        id: "q2-numerical-root",
        type: "numerical",
        prompt: "Find the larger root of x² − 5x + 6 = 0.",
        correctAnswer: 3,
        tolerance: 0.01,
        rubric: {
          given: 0.5,
          formula: 0.5,
          substitution: 1,
          finalUnit: 1,
        },
        misconceptionTag: "concept_gap",
      },
    ],
  },
  "sci-ch09-light-reflection-refraction": {
    id: "sci-ch09-light-reflection-refraction",
    subject: "SCI_086",
    chapterNumber: 9,
    title: "Light – Reflection & Refraction",
    batchYear: "2026-27",
    widgetId: "ray-optics-bench",
    masteryThreshold: 0.75,
    lessons: [
      {
        id: "lesson-sci-ch09-01",
        title: "Spherical Mirrors & Focal Length Ray Diagrams",
        durationMinutes: 25,
      },
    ],
    questions: [
      {
        id: "q1-concave-focus",
        type: "mcq",
        prompt:
          "An object is placed at 30 cm in front of a concave mirror of focal length 15 cm. Where is the image formed?",
        options: [
          "At 30 cm in front of the mirror",
          "At 15 cm behind the mirror",
          "At infinity",
          "At 10 cm in front of the mirror",
        ],
        correctAnswer: "At 30 cm in front of the mirror",
        misconceptionTag: "sign_error",
      },
      {
        id: "q2-mirror-formula-v",
        type: "numerical",
        prompt:
          "Using the mirror formula (1/f = 1/v + 1/u), find |v| in cm when f = −15 cm and u = −30 cm.",
        correctAnswer: 30,
        tolerance: 0.5,
        unit: "cm",
        rubric: {
          given: 0.5,
          formula: 0.5,
          substitution: 1,
          finalUnit: 1,
        },
        misconceptionTag: "unit_mismatch",
      },
    ],
  },
  "sst-ch01-rise-of-nationalism": {
    id: "sst-ch01-rise-of-nationalism",
    subject: "SST_087",
    chapterNumber: 1,
    title: "The Rise of Nationalism in Europe",
    batchYear: "2026-27",
    widgetId: "quadratic-parabola-explorer",
    masteryThreshold: 0.75,
    lessons: [
      {
        id: "lesson-sst-ch01-01",
        title: "French Revolution & Unification of Germany/Italy",
        durationMinutes: 25,
      },
    ],
    questions: [
      {
        id: "q1-sst-treaty",
        type: "mcq",
        prompt: "Which treaty recognized Greece as an independent nation in 1832?",
        options: [
          "Treaty of Vienna",
          "Treaty of Constantinople",
          "Treaty of Versailles",
          "Treaty of Frankfurt",
        ],
        correctAnswer: "Treaty of Constantinople",
        misconceptionTag: "concept_gap",
      },
    ],
  },
  "eng-ch01-letter-to-god": {
    id: "eng-ch01-letter-to-god",
    subject: "ENG_184",
    chapterNumber: 1,
    title: "A Letter to God",
    batchYear: "2026-27",
    widgetId: "quadratic-parabola-explorer",
    masteryThreshold: 0.75,
    lessons: [
      {
        id: "lesson-eng-ch01-01",
        title: "Theme, Irony & Character Sketch of Lencho",
        durationMinutes: 20,
      },
    ],
    questions: [
      {
        id: "q1-eng-irony",
        type: "mcq",
        prompt: "Why did Lencho call the post office employees 'a bunch of crooks'?",
        options: [
          "He received only 70 pesos instead of 100",
          "They refused to post his letter",
          "They laughed at his handwriting",
          "The hailstorm destroyed his crops",
        ],
        correctAnswer: "He received only 70 pesos instead of 100",
        misconceptionTag: "concept_gap",
      },
    ],
  },
  "it-ch01-digital-documentation": {
    id: "it-ch01-digital-documentation",
    subject: "LANG_IT",
    chapterNumber: 1,
    title: "Digital Documentation (Advanced)",
    batchYear: "2026-27",
    widgetId: "quadratic-parabola-explorer",
    masteryThreshold: 0.75,
    lessons: [
      {
        id: "lesson-it-ch01-01",
        title: "Styles, Templates & Mail Merge",
        durationMinutes: 20,
      },
    ],
    questions: [
      {
        id: "q1-it-styles",
        type: "mcq",
        prompt: "Which feature in LibreOffice Writer applies consistent formatting across headings?",
        options: ["Styles", "Mail Merge", "Track Changes", "Macro"],
        correctAnswer: "Styles",
        misconceptionTag: "concept_gap",
      },
    ],
  },
  "math-basic-ch03-linear-equations": {
    id: "math-basic-ch03-linear-equations",
    subject: "MATH_241",
    chapterNumber: 3,
    title: "Pair of Linear Equations (Basic)",
    batchYear: "2026-27",
    widgetId: "quadratic-parabola-explorer",
    masteryThreshold: 0.75,
    lessons: [
      {
        id: "lesson-math241-ch03-01",
        title: "Graphical Method & Consistency Conditions",
        durationMinutes: 25,
      },
    ],
    questions: [
      {
        id: "q1-linear-parallel",
        type: "mcq",
        prompt: "If a1/a2 = b1/b2 ≠ c1/c2, the pair of linear equations represents:",
        options: [
          "Intersecting lines",
          "Parallel lines (no solution)",
          "Coincident lines",
          "Perpendicular lines",
        ],
        correctAnswer: "Parallel lines (no solution)",
        misconceptionTag: "concept_gap",
      },
    ],
  },
  "math-ch08-trigonometry": {
    id: "math-ch08-trigonometry",
    subject: "MATH_041",
    chapterNumber: 8,
    title: "Introduction to Trigonometry",
    batchYear: "2026-27",
    widgetId: "quadratic-parabola-explorer",
    masteryThreshold: 0.75,
    lessons: [
      {
        id: "lesson-math-ch08-01",
        title: "Trigonometric Ratios & Standard Identities",
        durationMinutes: 25,
      },
    ],
    questions: [
      {
        id: "q1-trig-identity",
        type: "numerical",
        prompt: "Evaluate: 9 sec²A − 9 tan²A",
        correctAnswer: 9,
        tolerance: 0.01,
        misconceptionTag: "concept_gap",
      },
    ],
  },
  "sci-ch01-chemical-reactions": {
    id: "sci-ch01-chemical-reactions",
    subject: "SCI_086",
    chapterNumber: 1,
    title: "Chemical Reactions & Equations",
    batchYear: "2026-27",
    widgetId: "ray-optics-bench",
    masteryThreshold: 0.75,
    lessons: [
      {
        id: "lesson-sci-ch01-01",
        title: "Balancing Equations & Types of Reactions",
        durationMinutes: 25,
      },
    ],
    questions: [
      {
        id: "q1-sci-redox",
        type: "mcq",
        prompt: "In CuO + H₂ → Cu + H₂O, which substance is reduced?",
        options: ["CuO", "H₂", "Cu", "H₂O"],
        correctAnswer: "CuO",
        misconceptionTag: "concept_gap",
      },
    ],
  },
  "sst-ch02-nationalism-in-india": {
    id: "sst-ch02-nationalism-in-india",
    subject: "SST_087",
    chapterNumber: 2,
    title: "Nationalism in India",
    batchYear: "2026-27",
    widgetId: "quadratic-parabola-explorer",
    masteryThreshold: 0.75,
    lessons: [
      {
        id: "lesson-sst-ch02-01",
        title: "Non-Cooperation & Civil Disobedience Movements",
        durationMinutes: 25,
      },
    ],
    questions: [
      {
        id: "q1-sst-dandi",
        type: "mcq",
        prompt: "In which year did Mahatma Gandhi launch the Dandi Salt March?",
        options: ["1920", "1930", "1942", "1919"],
        correctAnswer: "1930",
        misconceptionTag: "concept_gap",
      },
    ],
  },
  "eng-ch02-nelson-mandela": {
    id: "eng-ch02-nelson-mandela",
    subject: "ENG_184",
    chapterNumber: 2,
    title: "Nelson Mandela: Long Walk to Freedom",
    batchYear: "2026-27",
    widgetId: "quadratic-parabola-explorer",
    masteryThreshold: 0.75,
    lessons: [
      {
        id: "lesson-eng-ch02-01",
        title: "Twin Obligations & Triumph over Apartheid",
        durationMinutes: 20,
      },
    ],
    questions: [
      {
        id: "q1-eng-mandela",
        type: "mcq",
        prompt: "According to Mandela, what is courage?",
        options: [
          "Absence of fear",
          "Triumph over fear",
          "Physical strength",
          "Avoiding danger",
        ],
        correctAnswer: "Triumph over fear",
        misconceptionTag: "concept_gap",
      },
    ],
  },
};
