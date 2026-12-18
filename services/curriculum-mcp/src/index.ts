import type { Module, SubjectCode } from "@scholara-x/schemas";

export const CURRICULUM_MCP_SERVER = "scholara-x-curriculum-mcp";

const PILOT_BANK: Module[] = [
  {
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
        prompt: "For 2x² - 4x + 3 = 0, what is the nature of the roots?",
        options: [
          "Two distinct real roots",
          "Two equal real roots",
          "No real roots",
          "One real root",
        ],
        correctAnswer: "No real roots",
        misconceptionTag: "sign_error",
      },
    ],
  },
];

export function listModulesBySubject(subject: SubjectCode): Module[] {
  return PILOT_BANK.filter((m) => m.subject === subject);
}

export function getModuleById(id: string): Module | undefined {
  return PILOT_BANK.find((m) => m.id === id);
}
