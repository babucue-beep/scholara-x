"use client";

import React, { useState } from "react";
import type { Question } from "@scholara-x/schemas";

interface AssignmentRubricViewProps {
  questions: Question[];
}

export function AssignmentRubricView({ questions }: AssignmentRubricViewProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const checkAnswer = (q: Question, val: string): boolean => {
    if (!val.trim()) return false;
    if (q.type === "numerical" && typeof q.correctAnswer === "number") {
      const num = Number(val);
      if (Number.isNaN(num)) return false;
      return Math.abs(num - q.correctAnswer) <= (q.tolerance ?? 0.01);
    }
    return val.trim().toLowerCase() === String(q.correctAnswer).trim().toLowerCase();
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-base font-semibold text-slate-900">
        Integrated Assignment &amp; CBSE Step-Marking Rubric
      </h3>

      <div className="space-y-4">
        {questions.map((q, idx) => {
          const val = answers[q.id] ?? "";
          const isCorrect = submitted ? checkAnswer(q, val) : null;
          return (
            <div key={q.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
              <p className="mb-2 text-sm font-medium text-slate-900">
                Q{idx + 1}. {q.prompt}
              </p>

              {q.type === "mcq" && q.options ? (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt }))}
                      className={`min-h-[44px] rounded-md border px-3 py-2 text-left text-sm ${
                        val === opt
                          ? "border-indigo-600 bg-indigo-50 font-medium text-indigo-900"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder={`Enter value${q.unit ? ` (${q.unit})` : ""}`}
                    value={val}
                    onChange={(e) =>
                      setAnswers((p) => ({ ...p, [q.id]: e.target.value }))
                    }
                    className="h-11 w-full max-w-xs rounded-md border border-slate-300 bg-white px-3 text-sm"
                  />
                  {q.unit && (
                    <span className="text-xs font-medium text-slate-500">
                      {q.unit}
                    </span>
                  )}
                </div>
              )}

              {q.rubric && (
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-600">
                  <span className="rounded bg-white px-2 py-0.5 border border-slate-200">
                    Given: {q.rubric.given}m
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 border border-slate-200">
                    Formula: {q.rubric.formula}m
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 border border-slate-200">
                    Substitution: {q.rubric.substitution}m
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 border border-slate-200">
                    Final Unit: {q.rubric.finalUnit}m
                  </span>
                </div>
              )}

              {submitted && (
                <p
                  className={`mt-2 text-xs font-semibold ${
                    isCorrect ? "text-emerald-700" : "text-rose-700"
                  }`}
                >
                  {isCorrect
                    ? "Correct!"
                    : `Incorrect — tagged as ${q.misconceptionTag}. Expected: ${q.correctAnswer}${q.unit ? ` ${q.unit}` : ""}`}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setSubmitted(true)}
        className="mt-4 min-h-[44px] rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        Check Assignment
      </button>
    </section>
  );
}
