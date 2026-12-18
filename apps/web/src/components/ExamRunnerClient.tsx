"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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

  const answeredCount = Object.values(answers).filter((v) => v.trim().length > 0).length;
  const progressPct =
    module.questions.length > 0
      ? Math.round((answeredCount / module.questions.length) * 100)
      : 0;
  const accuracy = module.questions.length > 0 ? score / module.questions.length : 0;
  const mastered = accuracy >= module.masteryThreshold;

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border-2 border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wide text-indigo-600">
              {module.subject} • Module Quiz
            </span>
            <h1 className="text-lg font-extrabold text-slate-900">{module.title}</h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold">
            <span
              className={`rounded-full px-3 py-1 ${
                isOnline
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {isOnline ? "Online • Auto-saved" : "Offline • Saved locally"}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-slate-700">
              {Math.floor(elapsedSeconds / 60)}m {elapsedSeconds % 60}s
            </span>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {!submitted ? (
        <div className="space-y-4">
          {module.questions.map((q, idx) => {
            const val = answers[q.id] ?? "";
            return (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="rounded-2xl border-2 border-slate-200 bg-white p-4 shadow-sm"
              >
                <p className="mb-3 text-sm font-bold text-slate-900">
                  Q{idx + 1}. {q.prompt}
                </p>
                {q.type === "mcq" && q.options ? (
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt }))}
                        className={`min-h-[44px] rounded-xl border-2 px-3.5 py-2 text-left text-sm font-semibold transition active:translate-y-0.5 ${
                          val === opt
                            ? "border-indigo-600 bg-indigo-50 text-indigo-900 shadow-sm"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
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
                    className="h-11 w-full max-w-xs rounded-xl border-2 border-slate-300 px-3 font-mono text-sm focus:border-indigo-500 focus:outline-none"
                  />
                )}
              </motion.div>
            );
          })}

          <button
            type="button"
            onClick={handleSubmit}
            className="min-h-[48px] w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110 active:translate-y-0.5 sm:w-auto"
          >
            Submit Module Exam
          </button>
        </div>
      ) : (
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-2xl border-2 border-indigo-200 bg-white p-6 shadow-md"
        >
          <div className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            {mastered ? "🎉 Mastery Unlocked!" : "🔁 72h Revision Queued"}
          </div>
          <h2 className="mt-2 text-xl font-extrabold text-slate-900">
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
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/digest"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition active:translate-y-0.5"
            >
              View 72h Queue &amp; Parent Digest
            </Link>
            <Link
              href={`/modules/${module.id}`}
              className="inline-flex min-h-[44px] items-center rounded-xl border-2 border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 active:translate-y-0.5"
            >
              Back to Lab
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}
