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
  const isMaths = module.widgetId === "quadratic-parabola-explorer";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
            {module.subject} • Chapter {module.chapterNumber}
          </span>
          <h1 className="text-xl font-bold text-slate-900">{module.title}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="#live-audio"
            className="min-h-[44px] inline-flex items-center rounded-lg border border-indigo-300 bg-white px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50"
          >
            Join Live Audio/Video (Meet)
          </a>
          <Link
            href={`/exam/${module.id}`}
            className="min-h-[44px] inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Start Module Exam
          </Link>
        </div>
      </div>

      {/* Interactive Canvas */}
      {isMaths ? <QuadraticParabolaWidget /> : <RayOpticsBenchWidget />}

      {/* Live Poll & Mistake Mirror */}
      <LiveMistakeMirror
        question={
          isMaths
            ? "Quick Poll: If b² − 4ac < 0, how many times does the parabola cut the x-axis?"
            : "Quick Poll: For a concave mirror, if object is at C (u = 2f), what is the magnification m?"
        }
        options={
          isMaths
            ? [
                { label: "0 times (no real roots)", isCorrect: true },
                { label: "2 times", isCorrect: false, misconceptionTag: "concept_gap" },
                { label: "1 time", isCorrect: false, misconceptionTag: "sign_error" },
              ]
            : [
                { label: "m = −1 (same size, inverted)", isCorrect: true },
                { label: "m = +1 (same size, erect)", isCorrect: false, misconceptionTag: "sign_error" },
                { label: "m = −2 (magnified)", isCorrect: false, misconceptionTag: "concept_gap" },
              ]
        }
      />

      {/* Integrated Assignment & CBSE Step-Marking Rubric */}
      <AssignmentRubricView questions={module.questions} />
    </div>
  );
}
