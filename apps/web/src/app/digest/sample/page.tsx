"use client";

import React from "react";
import Link from "next/link";
import { ButtonHintBubble, SIMPLE_COPY } from "@/components/SimpleCopyHint";

export default function SampleParentReportPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="no-print rounded-2xl border border-indigo-400/30 bg-indigo-500/10 px-4 py-2.5 text-center text-xs font-bold text-indigo-300">
        Sample Report — No sign-up needed to view
      </div>

      <article className="space-y-5 rounded-3xl border border-white/10 bg-slate-900/90 p-6 text-white shadow-xl print:border-slate-300 print:bg-white print:text-slate-900">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 print:border-slate-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 print:text-indigo-700">
              {SIMPLE_COPY.parentDigestTitle}
            </span>
            <h1 className="mt-1 text-xl font-extrabold">
              Ananya R. — Sample Student · Batch 2027
            </h1>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            <ButtonHintBubble hint={SIMPLE_COPY.buttonHints.downloadParentReport}>
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[42px] rounded-xl bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-indigo-500"
              >
                Save 1-Page Parent Report
              </button>
            </ButtonHintBubble>
            <ButtonHintBubble hint="Add a new student for the 30-seat pilot">
              <Link
                href="/onboarding?promo=SCHOLARA27"
                className="inline-flex min-h-[42px] items-center rounded-xl border border-white/15 bg-slate-950 px-4 py-2 text-xs font-bold text-slate-200 hover:bg-slate-800"
              >
                Onboard Student
              </Link>
            </ButtonHintBubble>
          </div>
        </header>

        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 print:border-slate-200 print:bg-slate-50">
            <p className="text-xs font-semibold text-emerald-300 print:text-slate-600">
              Average Test Score
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-white print:text-slate-900">
              82%{" "}
              <span className="text-xs font-bold text-emerald-400">
                (+6% from last week)
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-4 print:border-slate-200 print:bg-slate-50">
            <p className="text-xs font-semibold text-cyan-300 print:text-slate-600">
              Marks Saved This Week
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-white print:text-slate-900">
              +4 marks{" "}
              <span className="text-xs font-normal text-cyan-200 print:text-slate-600">
                (from {SIMPLE_COPY.retryTitle})
              </span>
            </p>
          </div>
        </section>

        <section className="space-y-2 rounded-2xl border border-white/10 bg-slate-950/60 p-4 print:border-slate-200 print:bg-white">
          <h2 className="text-sm font-extrabold">Chapters Practiced</h2>
          <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300 print:text-slate-700">
            <li>Quadratic Equations (041)</li>
            <li>Chemical Reactions &amp; Equations (086)</li>
          </ul>
        </section>

        <section className="space-y-2 rounded-2xl border border-white/10 bg-slate-950/60 p-4 print:border-slate-200 print:bg-white">
          <h2 className="text-sm font-extrabold">
            {SIMPLE_COPY.mistakeMirrorTitle}
          </h2>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300 print:bg-amber-50 print:text-amber-800">
              {SIMPLE_COPY.errorLabels.sign_error}
            </span>
            <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-bold text-cyan-300 print:bg-cyan-50 print:text-cyan-800">
              {SIMPLE_COPY.errorLabels.unit_mismatch}
            </span>
            <span className="rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-300 print:bg-rose-50 print:text-rose-800">
              {SIMPLE_COPY.errorLabels.incomplete_step}
            </span>
          </div>
        </section>

        <section className="space-y-2 rounded-2xl border border-white/10 bg-slate-950/60 p-4 print:border-slate-200 print:bg-white">
          <h2 className="text-sm font-extrabold">Next Week Focus</h2>
          <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300 print:text-slate-700">
            <li>Complete the 10-minute Friday retry drill for Quadratic Equations.</li>
            <li>Practice writing physical states (s), (l), (g), (aq) in Chemistry equations.</li>
          </ul>
        </section>
      </article>
    </div>
  );
}
