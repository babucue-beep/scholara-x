"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ColabSku } from "@/data/colab-skus";
import { SnapStepChecker } from "../SnapStepChecker";
import { CaseStudyTrapTrainer } from "../CaseStudyTrapTrainer";

const RUBRIC_STEPS = ["Given", "Formula", "Working", "Final Answer"] as const;

const ERROR_TRAPS = [
  {
    tag: "sign_error",
    hint: "Check New Cartesian / discriminant signs (−b ± √D) before squaring.",
  },
  {
    tag: "unit_mismatch",
    hint: "Convert cm/m or mA/A to SI units before final substitution.",
  },
  {
    tag: "concept_gap",
    hint: "Review the core theorem or NCERT definition before retrying.",
  },
] as const;

export function DrillRunner({ sku }: { sku: ColabSku }) {
  const router = useRouter();
  const [secondsLeft, setSecondsLeft] = useState(45 * 60);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [selectedTrap, setSelectedTrap] = useState<string | null>(null);
  const [queuedRetry, setQueuedRetry] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const activeHint = ERROR_TRAPS.find((e) => e.tag === selectedTrap)?.hint;

  const handleComplete = () => {
    const earned = Object.values(checked).filter(Boolean).length;
    try {
      localStorage.setItem(
        `colab:debrief:${sku.slug}`,
        JSON.stringify({
          slug: sku.slug,
          earnedSteps: earned,
          totalSteps: RUBRIC_STEPS.length,
          errorTag: selectedTrap,
          queuedRetry,
        })
      );
    } catch {
      // Ignore storage errors
    }
    router.push(`/colab/sprint/${sku.slug}/debrief`);
  };

  return (
    <div className="space-y-4">
      {/* Top Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border border-[#CBD5E1] bg-white px-3 py-2">
        <div className="flex items-center gap-2 font-mono text-xs font-bold tabular-nums">
          <span className="text-[#D97706]">
            {mins}:{secs}
          </span>
          <span className="text-slate-400">|</span>
          <span>Q1/1</span>
          <span className="text-slate-400">|</span>
          <span className="text-[#1D4ED8]">{sku.marks}M</span>
        </div>
        <span className="rounded-[6px] border border-[#15803D]/30 bg-[#F0FDF4] px-2 py-0.5 font-mono text-[10px] font-bold text-[#15803D]">
          SAVED
        </span>
      </div>

      {/* Prompt */}
      <div className="rounded-[6px] border border-[#CBD5E1] bg-white p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold uppercase text-[#1D4ED8]">
            {sku.subject_code} • {sku.title}
          </span>
          {sku.subject_code === "041" && (
            <Link
              href="/modules/math-ch04-quadratic-equations"
              className="font-mono text-[11px] font-bold text-[#1D4ED8] underline"
            >
              Open Parabola Lab ↗
            </Link>
          )}
        </div>
        <p className="mt-2 text-sm font-semibold text-[#0B0F17]">{sku.prompt}</p>
      </div>

      {/* 4-Step CBSE Check-Off */}
      <div className="rounded-[6px] border border-[#CBD5E1] bg-white p-4">
        <p className="font-mono text-xs font-bold uppercase text-slate-500">
          4 Steps to Full Marks
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {RUBRIC_STEPS.map((step) => {
            const isOn = !!checked[step];
            return (
              <button
                key={step}
                type="button"
                onClick={() => setChecked((p) => ({ ...p, [step]: !isOn }))}
                className={`min-h-[42px] rounded-[6px] border px-3 py-2 font-mono text-xs font-bold ${
                  isOn
                    ? "border-[#15803D] bg-[#F0FDF4] text-[#15803D]"
                    : "border-[#CBD5E1] bg-[#F7F8FA] text-[#0B0F17]"
                }`}
              >
                {isOn ? "✓ " : ""}
                {step}
              </button>
            );
          })}
        </div>
      </div>

      {/* ErrorTrapBar */}
      <div className="rounded-[6px] border border-[#CBD5E1] bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold uppercase text-[#DC2626]">
            Common Traps to Watch
          </span>
          <button
            type="button"
            onClick={() => setQueuedRetry(true)}
            className={`rounded-[6px] border px-2.5 py-1 font-mono text-[11px] font-bold ${
              queuedRetry
                ? "border-[#15803D] bg-[#F0FDF4] text-[#15803D]"
                : "border-[#D97706] bg-[#FFFBEB] text-[#D97706]"
            }`}
          >
            {queuedRetry ? "✓ Saved to Try Again in 3 Days" : "Save to Try Again in 3 Days"}
          </button>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-2">
          {ERROR_TRAPS.map((t) => (
            <button
              key={t.tag}
              type="button"
              onClick={() => setSelectedTrap(t.tag)}
              className={`rounded-[6px] border px-2.5 py-1 font-mono text-xs font-bold ${
                selectedTrap === t.tag
                  ? "border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]"
                  : "border-[#CBD5E1] bg-[#F7F8FA] text-[#0B0F17]"
              }`}
            >
              {t.tag}
            </button>
          ))}
        </div>

        {activeHint && (
          <p className="mt-2 rounded-[6px] border border-[#DC2626]/20 bg-[#FEF2F2] px-3 py-2 text-xs text-[#DC2626]">
            {activeHint}
          </p>
        )}
      </div>

      {/* Snap-a-Step Answer Check */}
      <SnapStepChecker
        moduleSlug="math-ch04-quadratic-equations"
        questionId={sku.slug}
        variant="light"
      />

      {/* Case-Study Trap Trainer & Assertion-Reason Drill */}
      <CaseStudyTrapTrainer
        moduleSlug={
          sku.slug === "math-041-quadratic-drop"
            ? "math-ch04-quadratic-equations"
            : sku.slug
        }
        brandChannel="colab"
        variant="light"
      />

      {/* Bottom-thumb CTA */}
      <button
        type="button"
        onClick={handleComplete}
        className="min-h-[48px] w-full rounded-[6px] bg-[#1D4ED8] px-4 py-3 font-mono text-sm font-bold text-white hover:bg-[#1E40AF]"
      >
        COMPLETE &amp; VIEW DEBRIEF →
      </button>
    </div>
  );
}
