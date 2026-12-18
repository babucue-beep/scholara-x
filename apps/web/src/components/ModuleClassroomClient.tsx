"use client";

import React from "react";
import Link from "next/link";
import type { Module } from "@scholara-x/schemas";
import {
  QuadraticParabolaWidget,
  RayOpticsBenchWidget,
} from "@scholara-x/sim-engine";
import { LiveMistakeMirror } from "./LiveMistakeMirror";
import { AssignmentRubricView } from "./AssignmentRubricView";

export function ModuleClassroomClient({ module }: { module: Module }) {
  const showParabola =
    module.id === "math-ch04-quadratic-equations" ||
    module.id === "math-ch02-polynomials";
  const showRayOptics =
    module.id === "sci-ch09-light-reflection-refraction" ||
    module.id === "sci-ch10-human-eye";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-400/20 bg-slate-900/90 p-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-indigo-400">
            {module.subject} • Chapter {module.chapterNumber}
          </span>
          <h1 className="text-xl font-bold text-white">{module.title}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="#live-audio"
            className="min-h-[44px] inline-flex items-center rounded-lg border border-indigo-400/30 bg-slate-950 px-3 py-2 text-xs font-semibold text-indigo-300 hover:bg-slate-800"
          >
            Join Live Audio/Video (Meet)
          </a>
          <Link
            href={`/exam/${module.id}`}
            className="min-h-[44px] inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            Start Module Exam
          </Link>
        </div>
      </div>

      {/* Subject-Appropriate Interactive Lab or Concept Synopsis */}
      {showParabola ? (
        <QuadraticParabolaWidget />
      ) : showRayOptics ? (
        <RayOpticsBenchWidget />
      ) : (
        <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-5 text-white shadow-lg">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Chapter Concept &amp; Board Focus
          </span>
          <h2 className="mt-1 text-lg font-extrabold">{module.title}</h2>
          <p className="mt-1 text-sm text-slate-300">
            {module.lessons[0]?.title ?? "Core CBSE Board Concepts"} •{" "}
            {module.lessons[0]?.durationMinutes ?? 25} mins
          </p>
        </div>
      )}

      {/* Live Poll & Mistake Mirror */}
      <LiveMistakeMirror
        question={
          showParabola
            ? "Quick Poll: If b² − 4ac < 0, how many times does the parabola cut the x-axis?"
            : showRayOptics
              ? "Quick Poll: For a concave mirror, if object is at C (u = 2f), what is the magnification m?"
              : `Quick Poll: ${module.questions[0]?.prompt ?? module.title}`
        }
        options={
          showParabola
            ? [
                { label: "0 times (no real roots)", isCorrect: true },
                { label: "2 times", isCorrect: false, misconceptionTag: "concept_gap" },
                { label: "1 time", isCorrect: false, misconceptionTag: "sign_error" },
              ]
            : showRayOptics
              ? [
                  { label: "m = −1 (same size, inverted)", isCorrect: true },
                  { label: "m = +1 (same size, erect)", isCorrect: false, misconceptionTag: "sign_error" },
                  { label: "m = −2 (magnified)", isCorrect: false, misconceptionTag: "concept_gap" },
                ]
              : (module.questions[0]?.options ?? ["Option A", "Option B"]).map(
                  (opt) => ({
                    label: opt,
                    isCorrect: opt === String(module.questions[0]?.correctAnswer),
                    misconceptionTag:
                      opt === String(module.questions[0]?.correctAnswer)
                        ? undefined
                        : module.questions[0]?.misconceptionTag ?? "concept_gap",
                  })
                )
        }
      />

      {/* Integrated Assignment & CBSE Step-Marking Rubric */}
      <AssignmentRubricView questions={module.questions} />
    </div>
  );
}
