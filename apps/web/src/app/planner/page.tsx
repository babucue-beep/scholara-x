"use client";

import React, { useState } from "react";
import Link from "next/link";

type ExamWindow = "quarterly" | "midterm" | "preboard";

const WINDOWS: Record<
  ExamWindow,
  {
    label: string;
    targetDate: string;
    coveragePct: number;
    chapters: { id: string; title: string; ready: boolean }[];
  }
> = {
  quarterly: {
    label: "Quarterly / Periodic Test",
    targetDate: "July 2026",
    coveragePct: 82,
    chapters: [
      { id: "math-ch01-real-numbers", title: "Maths Ch 1: Real Numbers", ready: true },
      { id: "math-ch04-quadratic-equations", title: "Maths Ch 4: Quadratic Equations", ready: true },
      { id: "sci-ch01-chemical-reactions", title: "Science Ch 1: Chemical Reactions", ready: true },
      { id: "sci-ch09-light-reflection-refraction", title: "Science Ch 9: Light – Reflection & Refraction", ready: false },
    ],
  },
  midterm: {
    label: "Midterm / Half-Yearly",
    targetDate: "September 2026",
    coveragePct: 58,
    chapters: [
      { id: "math-ch05-arithmetic-progressions", title: "Maths Ch 5: Arithmetic Progressions", ready: true },
      { id: "math-ch08-trigonometry", title: "Maths Ch 8: Introduction to Trigonometry", ready: false },
      { id: "sci-ch05-life-processes", title: "Science Ch 5: Life Processes", ready: true },
      { id: "sst-ch02-nationalism-in-india", title: "SST Ch 2: Nationalism in India", ready: false },
    ],
  },
  preboard: {
    label: "Pre-Board Readiness",
    targetDate: "December 2026 – January 2027",
    coveragePct: 40,
    chapters: [
      { id: "math-ch13-statistics", title: "Maths Ch 13: Statistics", ready: false },
      { id: "sci-ch11-electricity", title: "Science Ch 11: Electricity", ready: false },
      { id: "eng-ch02-nelson-mandela", title: "English: Nelson Mandela", ready: true },
      { id: "it-ch03-database-management", title: "IT Ch 3: Database Management System", ready: false },
    ],
  },
};

export default function PlannerPage() {
  const [tab, setTab] = useState<ExamWindow>("quarterly");
  const active = WINDOWS[tab];

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-cyan-950 to-emerald-950 p-6 text-white shadow-xl">
        <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-extrabold text-cyan-300 ring-1 ring-cyan-400/30">
          📅 2026–27 Academic Roadmap
        </span>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
          Quarterly, Midterm &amp; Pre-Board Planner
        </h1>
        <p className="mt-1 text-sm text-cyan-100">
          Track syllabus coverage per exam window and jump into 72-hour
          remediation drills.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {(Object.keys(WINDOWS) as ExamWindow[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
                tab === key
                  ? "bg-cyan-500 text-slate-950"
                  : "bg-white/10 text-slate-200 hover:bg-white/20"
              }`}
            >
              {WINDOWS[key].label}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase text-cyan-400">
              Target: {active.targetDate}
            </p>
            <h2 className="text-lg font-extrabold text-white">{active.label}</h2>
          </div>
          <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-mono text-xs font-extrabold text-emerald-300">
            {active.coveragePct}% Syllabus Ready
          </span>
        </div>

        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
            style={{ width: `${active.coveragePct}%` }}
          />
        </div>

        <ul className="mt-5 space-y-2.5">
          {active.chapters.map((ch) => (
            <li
              key={ch.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-slate-950/70 p-3"
            >
              <span className="text-sm font-semibold text-slate-100">
                {ch.ready ? "✅" : "⏳"} {ch.title}
              </span>
              <Link
                href={`/modules/${ch.id}`}
                className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-500"
              >
                Open Lab
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/digest"
            className="inline-flex min-h-[44px] items-center rounded-2xl border-b-4 border-amber-700 bg-amber-500 px-5 py-2 text-sm font-extrabold text-slate-950 active:translate-y-1 active:border-b-0"
          >
            Open 72h Remediation Queue →
          </Link>
        </div>
      </section>
    </div>
  );
}
