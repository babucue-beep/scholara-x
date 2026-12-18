import { z } from "zod";

export const SubjectCodeSchema = z.enum([
  "MATH_041",
  "MATH_241",
  "SCI_086",
  "SST_087",
  "ENG_184",
  "LANG_IT",
]);

export const ErrorTaxonomySchema = z.enum([
  "concept_gap",
  "sign_error",
  "unit_mismatch",
  "time_out",
]);

export const UserRoleSchema = z.enum(["student", "teacher", "parent"]);

export const StepMarkingRubricSchema = z.object({
  given: z.number().nonnegative(),
  formula: z.number().nonnegative(),
  substitution: z.number().nonnegative(),
  finalUnit: z.number().nonnegative(),
});

export const QuestionSchema = z.object({
  id: z.string().min(1),
  type: z.enum(["mcq", "numerical", "subjective"]),
  prompt: z.string().min(1),
  options: z.array(z.string()).optional(),
  correctAnswer: z.union([z.string(), z.number()]),
  tolerance: z.number().nonnegative().optional(),
  unit: z.string().optional(),
  rubric: StepMarkingRubricSchema.optional(),
  misconceptionTag: ErrorTaxonomySchema.default("concept_gap"),
});

export const ModuleSchema = z.object({
  id: z.string().min(1),
  subject: SubjectCodeSchema,
  chapterNumber: z.number().int().positive(),
  title: z.string().min(1),
  batchYear: z.literal("2026-27"),
  widgetId: z.string().min(1),
  masteryThreshold: z.number().min(0).max(1).default(0.75),
  lessons: z.array(
    z.object({
      id: z.string().min(1),
      title: z.string().min(1),
      durationMinutes: z.number().int().positive(),
    })
  ).min(1),
  questions: z.array(QuestionSchema).min(1),
});

export type SubjectCode = z.infer<typeof SubjectCodeSchema>;
export type ErrorTaxonomy = z.infer<typeof ErrorTaxonomySchema>;
export type UserRole = z.infer<typeof UserRoleSchema>;
export type StepMarkingRubric = z.infer<typeof StepMarkingRubricSchema>;
export type Question = z.infer<typeof QuestionSchema>;
export type Module = z.infer<typeof ModuleSchema>;
