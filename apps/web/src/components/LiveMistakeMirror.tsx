"use client";

import React, { useState } from "react";
import type { ErrorTaxonomy } from "@scholara-x/schemas";

interface PollOption {
  label: string;
  isCorrect: boolean;
  misconceptionTag?: ErrorTaxonomy;
}

interface LiveMistakeMirrorProps {
  question: string;
  options: PollOption[];
}

const TAXONOMY_LABELS: Record<ErrorTaxonomy, string> = {
  concept_gap: "Concept Gap",
  sign_error: "Sign Error",
  unit_mismatch: "Unit Mismatch",
  time_out: "Time Out",
};

export function LiveMistakeMirror({
  question,
  options,
}: LiveMistakeMirrorProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(options.map((o, i) => [o.label, i === 0 ? 4 : i === 1 ? 3 : 2]))
  );

  const handleVote = (label: string) => {
    setSelected(label);
    setCounts((prev) => ({ ...prev, [label]: (prev[label] ?? 0) + 1 }));
  };

  const totalVotes = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900">
          Live Poll &amp; Mistake Mirror
        </h3>
        <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
          Anonymous Cohort View ({totalVotes} responses)
        </span>
      </div>
      <p className="mb-3 text-sm text-slate-700">{question}</p>

      <div className="space-y-2">
        {options.map((opt) => {
          const count = counts[opt.label] ?? 0;
          const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
          const isPicked = selected === opt.label;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => handleVote(opt.label)}
              className={`flex min-h-[44px] w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition ${
                isPicked
                  ? "border-indigo-600 bg-indigo-50 font-medium text-indigo-900"
                  : "border-slate-200 bg-slate-50 hover:bg-slate-100"
              }`}
            >
              <span>{opt.label}</span>
              <span className="flex items-center gap-2 text-xs">
                {!opt.isCorrect && opt.misconceptionTag && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-800">
                    {TAXONOMY_LABELS[opt.misconceptionTag]}
                  </span>
                )}
                <span className="font-semibold text-slate-600">{pct}%</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
