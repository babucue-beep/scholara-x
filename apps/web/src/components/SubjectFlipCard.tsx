"use client";

import React from "react";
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

export function SubjectFlipCard({
  id,
  subject,
  title,
  gradient,
  borderBottom,
}: SubjectFlipCardProps) {
  return (
    <div className="group h-40 w-full [perspective:1000px]">
      <div className="relative h-full w-full transition-transform duration-1000 ease-in-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front: Subject / Chapter Name Only */}
        <div
          className={`absolute inset-0 flex items-center justify-center rounded-3xl bg-gradient-to-br ${gradient} p-6 text-center text-white shadow-lg [backface-visibility:hidden]`}
        >
          <h2 className="text-xl font-extrabold leading-snug text-white">
            {title}
          </h2>
        </div>

        {/* Back: Play Lab & Take Quiz */}
        <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-white/15 bg-slate-900 p-5 text-white shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
              {subject} • Ready
            </span>
            <h3 className="mt-1 line-clamp-1 text-base font-extrabold text-white">
              {title}
            </h3>
          </div>

          <div className="flex gap-2.5">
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
