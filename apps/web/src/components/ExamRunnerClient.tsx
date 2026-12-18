"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { ErrorTaxonomy, Module, Question } from "@scholara-x/schemas";

interface ExamDraft {
  answers: Record<string, string>;
  elapsedSeconds: number;
  updatedAt: string;
}

interface RemediationItem {
  moduleId: string;
  moduleTitle: string;
  questionId: string;
  prompt: string;
  misconceptionTag: ErrorTaxonomy;
  dueAt: string;
}

export function ExamRunnerClient({ module }: { module: Module }) {
  const storageKey = `scholara-x:exam-draft:${module.id}`;
  const remediationKey = "scholara-x:remediation-queue";

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isOnline, setIsOnline] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Restore draft on mount
  useEffect(() => {
    setIsOnline(typeof navigator !== "undefined" ? navigator.onLine : true);
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const draft = JSON.parse(raw) as ExamDraft;
        setAnswers(draft.answers ?? {});
        setElapsedSeconds(draft.elapsedSeconds ?? 0);
      }
    } catch {
      // Ignore corrupted localStorage
    }

    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, [storageKey]);

  // Auto-save on answer or timer tick
  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted]);

  useEffect(() => {
    if (submitted) return;
    try {
      const draft: ExamDraft = {
        answers,
        elapsedSeconds,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(storageKey, JSON.stringify(draft));
    } catch {
      // Ignore quota errors
    }
  }, [answers, elapsedSeconds, storageKey, submitted]);

  const isCorrectAnswer = (q: Question, val: string): boolean => {
    if (!val.trim()) return false;
    if (q.type === "numerical" && typeof q.correctAnswer === "number") {
      const num = Number(val);
      return !Number.isNaN(num) && Math.abs(num - q.correctAnswer) <= (q.tolerance ?? 0.01);
    }
    return val.trim().toLowerCase() === String(q.correctAnswer).trim().toLowerCase();
  };

  const handleSubmit = () => {
    let correctCount = 0;
    const missed: RemediationItem[] = [];
    const dueAt = new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString();

    for (const q of module.questions) {
      const val = answers[q.id] ?? "";
      if (isCorrectAnswer(q, val)) {
        correctCount += 1;
      } else {
        missed.push({
          moduleId: module.id,
          moduleTitle: module.title,
          questionId: q.id,
          prompt: q.prompt,
          misconceptionTag: q.misconceptionTag,
          dueAt,
        });
      }
    }

    setScore(correctCount);
    setSubmitted(true);

    try {
      localStorage.removeItem(storageKey);
      const existingRaw = localStorage.getItem(remediationKey);
      const existing: RemediationItem[] = existingRaw ? JSON.parse(existingRaw) : [];
      const merged = [
        ...existing.filter((item) => item.moduleId !== module.id),
        ...missed,
      ];
      localStorage.setItem(remediationKey, JSON.stringify(merged));
    } catch {
      // Ignore storage errors
    }
  };

  const accuracy = module.questions.length > 0 ? score / module.questions.length : 0;
  const mastered = accuracy >= module.masteryThreshold;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <span className="text-xs font-semibold text-indigo-700">
            {module.subject} • Module Exam
          </span>
          <h1 className="text-lg font-bold text-slate-900">{module.title}</h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium">
          <span
            className={`rounded-full px-2.5 py-1 ${
              isOnline
                ? "bg-emerald-50 text-emerald-700"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {isOnline ? "Online • Auto-saved" : "Offline • Saved locally"}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
            {Math.floor(elapsedSeconds / 60)}m {elapsedSeconds % 60}s
          </span>
        </div>
      </div>

      {!submitted ? (
        <div className="space-y-4">
          {module.questions.map((q, idx) => {
            const val = answers[q.id] ?? "";
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <p className="mb-3 text-sm font-semibold text-slate-900">
                  Q{idx + 1}. {q.prompt}
                </p>
                {q.type === "mcq" && q.options ? (
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt }))}
                        className={`min-h-[44px] rounded-lg border px-3 py-2 text-left text-sm ${
                          val === opt
                            ? "border-indigo-600 bg-indigo-50 font-medium text-indigo-900"
                            : "border-slate-200 bg-slate-50"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder={`Enter answer${q.unit ? ` (${q.unit})` : ""}`}
                    value={val}
                    onChange={(e) =>
                      setAnswers((p) => ({ ...p, [q.id]: e.target.value }))
                    }
                    className="h-11 w-full max-w-xs rounded-lg border border-slate-300 px-3 text-sm"
                  />
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={handleSubmit}
            className="min-h-[48px] w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 sm:w-auto"
          >
            Submit Module Exam
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Exam Result: {score} / {module.questions.length} (
            {Math.round(accuracy * 100)}%)
          </h2>
          <p
            className={`mt-1 text-sm font-semibold ${
              mastered ? "text-emerald-700" : "text-amber-700"
            }`}
          >
            {mastered
              ? "Mastery Gate Passed! Next module unlocked."
              : "Mastery Gate Not Met — missed topics added to your 72-hour revision queue."}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/digest"
              className="min-h-[44px] inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              View 72h Queue &amp; Parent Digest
            </Link>
            <Link
              href={`/modules/${module.id}`}
              className="min-h-[44px] inline-flex items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Back to Classroom
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
