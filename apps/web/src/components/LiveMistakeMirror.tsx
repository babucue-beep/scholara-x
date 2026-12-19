"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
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
  concept_gap: "Wrong rule or formula",
  sign_error: "Sign flip (+ / −)",
  unit_mismatch: "Wrong or missing unit",
  time_out: "Ran out of time",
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
    <section className="rounded-2xl border-2 border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-extrabold text-slate-900">
          Why You Lost Marks
        </h3>
        <span className="rounded-full bg-rose-50 px-3 py-0.5 text-xs font-bold text-rose-700">
          Anonymous Cohort ({totalVotes} votes)
        </span>
      </div>
      <p className="mb-3 text-sm font-medium text-slate-700">{question}</p>

      <div className="space-y-2.5">
        {options.map((opt) => {
          const count = counts[opt.label] ?? 0;
          const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
          const isPicked = selected === opt.label;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => handleVote(opt.label)}
              className={`relative flex min-h-[44px] w-full items-center justify-between overflow-hidden rounded-xl border-2 px-3.5 py-2 text-left text-sm transition active:translate-y-0.5 ${
                isPicked
                  ? "border-indigo-600 bg-indigo-50/70 font-bold text-indigo-950"
                  : "border-slate-200 bg-slate-50 font-semibold text-slate-700 hover:bg-slate-100"
              }`}
            >
              <motion.div
                className="absolute inset-y-0 left-0 bg-indigo-500/10"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.35 }}
              />
              <span className="relative z-10">{opt.label}</span>
              <span className="relative z-10 flex items-center gap-2 text-xs">
                {!opt.isCorrect && opt.misconceptionTag && (
                  <span className="rounded-md bg-amber-100 px-2 py-0.5 font-bold text-amber-800">
                    {TAXONOMY_LABELS[opt.misconceptionTag]}
                  </span>
                )}
                <span className="font-mono font-bold text-slate-700">{pct}%</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
