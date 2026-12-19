"use client";

import React from "react";
import Link from "next/link";
import type { Module } from "@scholara-x/schemas";
import {
  QuadraticParabolaWidget,
  RayOpticsBenchWidget,
} from "@scholara-x/sim-engine";
import { getModuleAssets } from "@/lib/module-assets";
import { LiveMistakeMirror } from "./LiveMistakeMirror";
import { AssignmentRubricView } from "./AssignmentRubricView";
import { SnapStepChecker } from "./SnapStepChecker";
import { ButtonHintBubble, SIMPLE_COPY } from "./SimpleCopyHint";
import { CaseStudyTrapTrainer } from "./CaseStudyTrapTrainer";

export function ModuleClassroomClient({ module }: { module: Module }) {
  const assets = getModuleAssets(module.id, module.subject);
  const showParabola = assets?.lab_key === "quadratic-parabola-explorer";
  const showRayOptics = assets?.lab_key === "ray-optics-bench";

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
          <ButtonHintBubble hint={SIMPLE_COPY.buttonHints.joinLiveClass}>
            <a
              href="#live-audio"
              className="min-h-[44px] inline-flex items-center rounded-lg border border-indigo-400/30 bg-slate-950 px-3 py-2 text-xs font-semibold text-indigo-300 hover:bg-slate-800"
            >
              Join Live Class
            </a>
          </ButtonHintBubble>
          <ButtonHintBubble hint={SIMPLE_COPY.buttonHints.startModuleExam}>
            <Link
              href={`/exam/${module.id}`}
              className="min-h-[44px] inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              Take Chapter Test
            </Link>
          </ButtonHintBubble>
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
      {assets?.poll ? (
        <LiveMistakeMirror
          question={assets.poll.question}
          options={assets.poll.options}
        />
      ) : (
        <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-xs text-slate-400">
          No live poll attached to this chapter yet.
        </section>
      )}

      {/* Integrated Assignment & CBSE Step-Marking Rubric */}
      <AssignmentRubricView questions={module.questions} />

      {/* Snap-a-Step Answer Check */}
      <SnapStepChecker
        moduleSlug={module.id}
        questionId={module.questions[0]?.id ?? "q1"}
        variant="dark"
      />

      {/* Case-Study Trap Trainer & Assertion-Reason Drill */}
      <CaseStudyTrapTrainer
        moduleSlug={module.id}
        brandChannel="scholara_x"
        variant="dark"
      />
    </div>
  );
}
