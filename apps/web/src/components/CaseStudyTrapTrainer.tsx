"use client";

import React, { useState } from "react";
import { ButtonHintBubble, SIMPLE_COPY } from "./SimpleCopyHint";
import { getCompetencyItem } from "@/lib/competency-data";

interface CaseStudyTrapTrainerProps {
  moduleSlug: string;
  brandChannel: "scholara_x" | "colab";
  variant?: "dark" | "light";
}

export function CaseStudyTrapTrainer({
  moduleSlug,
  brandChannel,
  variant = "dark",
}: CaseStudyTrapTrainerProps) {
  const item = getCompetencyItem(moduleSlug, brandChannel);
  const [rulePick, setRulePick] = useState<string | null>(null);
  const [arPick, setArPick] = useState<string | null>(null);
  const [savedRetry, setSavedRetry] = useState(false);

  const isLight = variant === "light";

  if (!item) {
    return (
      <section
        className={
          isLight
            ? "rounded-md border border-[#E2E8F0] bg-[#F7F8FA] p-4 text-xs text-slate-600"
            : "rounded-2xl border border-white/10 bg-[#05070B] p-4 text-xs text-slate-400"
        }
      >
        No case-study or assertion-reason drill attached to this chapter yet.
      </section>
    );
  }

  const ruleCorrect = rulePick === item.correctRule;
  const arCorrect = arPick === item.correctAr;
  const hasMiss =
    (rulePick !== null && !ruleCorrect) || (arPick !== null && !arCorrect);

  const handleSaveRetry = () => {
    try {
      const key = "scholara-x:remediation-queue";
      const existing = JSON.parse(localStorage.getItem(key) ?? "[]");
      existing.push({
        moduleId: moduleSlug,
        moduleTitle: moduleSlug,
        questionId: `ar-${moduleSlug}`,
        prompt: item.assertion,
        misconceptionTag: item.errorKey,
        dueAt: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
      });
      localStorage.setItem(key, JSON.stringify(existing));
      setSavedRetry(true);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      className={
        isLight
          ? "space-y-4 rounded-md border border-[#E2E8F0] bg-[#F7F8FA] p-4 text-[#0B0F17]"
          : "space-y-4 rounded-2xl border border-white/10 bg-[#05070B] p-4 text-white"
      }
    >
      <div>
        <span className="font-mono text-[11px] font-bold uppercase text-indigo-400">
          Case-Study &amp; Assertion-Reason Drill
        </span>
        <h3 className="text-sm font-extrabold">
          Step 1: Pick the Governing Rule First
        </h3>
        <p className="mt-1 text-xs opacity-80">{item.rulePrompt}</p>
        <div className="mt-2 space-y-1.5">
          {item.ruleOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setRulePick(opt)}
              className={`min-h-[40px] w-full rounded-md border px-3 py-1.5 text-left text-xs font-semibold ${
                rulePick === opt
                  ? opt === item.correctRule
                    ? "border-emerald-500 bg-emerald-500/15"
                    : "border-rose-500 bg-rose-500/15"
                  : isLight
                    ? "border-[#E2E8F0] bg-white"
                    : "border-white/10 bg-slate-900"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-extrabold">
          Step 2: Assertion-Reason Pair
        </h3>
        <p className="mt-1 text-xs font-semibold">{item.assertion}</p>
        <p className="mt-0.5 text-xs opacity-80">{item.reason}</p>
        <div className="mt-2 space-y-1.5">
          {item.arOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setArPick(opt)}
              className={`min-h-[40px] w-full rounded-md border px-3 py-1.5 text-left text-xs font-semibold ${
                arPick === opt
                  ? opt === item.correctAr
                    ? "border-emerald-500 bg-emerald-500/15"
                    : "border-rose-500 bg-rose-500/15"
                  : isLight
                    ? "border-[#E2E8F0] bg-white"
                    : "border-white/10 bg-slate-900"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {arPick && (
          <p className="mt-2 text-xs font-medium text-emerald-500">
            {item.explanation}
          </p>
        )}
      </div>

      {hasMiss && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 p-3">
          <span className="text-xs font-bold text-amber-500">
            {SIMPLE_COPY.mistakeMirrorTitle}:{" "}
            {SIMPLE_COPY.errorLabels[item.errorKey]}
          </span>
          <ButtonHintBubble hint={SIMPLE_COPY.buttonHints.addToRetry}>
            <button
              type="button"
              onClick={handleSaveRetry}
              className="rounded-md bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-slate-950"
            >
              {savedRetry
                ? "✓ Saved to Try Again in 3 Days"
                : "Save to Try Again in 3 Days"}
            </button>
          </ButtonHintBubble>
        </div>
      )}
    </section>
  );
}
