"use client";

import React, { useState } from "react";
import Link from "next/link";

interface SubjectFlipCardProps {
  id: string;
  subject: string;
  chapterNumber: number;
  title: string;
  lessonsCount: number;
  questionsCount: number;
  masteryPct: number;
  gradient: string;
  borderBottom: string;
  ringColor: string;
}

function MasteryRing({ pct, color }: { pct: number; color: string }) {
  const r = 18;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-slate-950/50">
      <svg className="h-12 w-12 -rotate-90" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r={r} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="4" />
        <circle
          cx="22"
          cy="22"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute font-mono text-[10px] font-extrabold text-white">
        {pct}%
      </span>
    </div>
  );
}

export function SubjectFlipCard({
  id,
  subject,
  chapterNumber,
  title,
  lessonsCount,
  questionsCount,
  masteryPct,
  gradient,
  borderBottom,
  ringColor,
}: SubjectFlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="group h-44 w-full [perspective:1000px]"
      onClick={() => setFlipped((f) => !f)}
    >
      <div
        className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Front: Full Subject Header */}
        <div
          className={`absolute inset-0 flex flex-col justify-between rounded-3xl bg-gradient-to-br ${gradient} p-5 text-white shadow-lg [backface-visibility:hidden]`}
        >
          <div className="flex items-start justify-between gap-3">
            <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-extrabold backdrop-blur-sm">
              {subject} • Ch {chapterNumber}
            </span>
            <MasteryRing pct={masteryPct} color={ringColor} />
          </div>

          <div>
            <h2 className="text-lg font-extrabold leading-snug text-white">
              {title}
            </h2>
            <p className="mt-1 text-xs font-semibold text-white/80">
              {lessonsCount} lab • {questionsCount} rubric Qs • Tap/Hover to flip
            </p>
          </div>
        </div>

        {/* Back: Play Lab & Take Quiz */}
        <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-white/15 bg-slate-900 p-5 text-white shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
              {subject} • Ready
            </span>
            <h3 className="mt-1 text-base font-extrabold text-white line-clamp-1">
              {title}
            </h3>
          </div>

          <div className="flex gap-2.5" onClick={(e) => e.stopPropagation()}>
            <Link
              href={`/modules/${id}`}
              className={`inline-flex min-h-[44px] flex-1 items-center justify-center rounded-2xl ${borderBottom} bg-gradient-to-r ${gradient} px-4 py-2 text-sm font-extrabold text-white transition hover:brightness-110 active:translate-y-1 active:border-b-0`}
            >
              Play Lab
            </Link>
            <Link
              href={`/exam/${id}`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-2xl border-2 border-b-4 border-slate-700 bg-slate-800 px-4 py-2 text-sm font-extrabold text-slate-100 transition hover:bg-slate-700 active:translate-y-1 active:border-b-2"
            >
              Take Quiz
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
