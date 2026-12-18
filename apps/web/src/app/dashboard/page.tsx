"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface RemediationItem {
  moduleId: string;
  moduleTitle: string;
  questionId: string;
  prompt: string;
  misconceptionTag: string;
  dueAt: string;
}

function formatCountdown(ms: number): string {
  if (ms <= 0) return "00:00:00";
  const totalSec = Math.floor(ms / 1000);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return [hrs, mins, secs].map((n) => String(n).padStart(2, "0")).join(":");
}

export default function StudentDashboardPage() {
  const [queue, setQueue] = useState<RemediationItem[]>([]);
  const [now, setNow] = useState(() => Date.now());
  const [studentName, setStudentName] = useState("Demo Student");

  useEffect(() => {
    try {
      const rawQ = localStorage.getItem("scholara-x:remediation-queue");
      if (rawQ) setQueue(JSON.parse(rawQ));
      const rawProfile = localStorage.getItem("scholara-x:student-profile");
      if (rawProfile) {
        const p = JSON.parse(rawProfile);
        if (p.name) setStudentName(p.name);
      }
    } catch {
      // Ignore storage errors
    }

    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const earliestDue =
    queue.length > 0
      ? Math.min(...queue.map((q) => new Date(q.dueAt).getTime()))
      : now + 72 * 3600 * 1000;
  const remainingMs = Math.max(0, earliestDue - now);

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-6 text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-extrabold text-emerald-300 ring-1 ring-emerald-400/30">
              📊 Academic Dashboard
            </span>
            <h1 className="mt-2 text-2xl font-extrabold">{studentName}</h1>
          </div>
          <div className="rounded-2xl border border-amber-400/30 bg-amber-500/15 px-4 py-2 text-right">
            <p className="text-[11px] font-bold uppercase text-amber-300">
              ⏳ Catch-Up Countdown (72h)
            </p>
            <p className="font-mono text-xl font-extrabold text-white">
              {formatCountdown(remainingMs)}
            </p>
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
          <p className="text-xs text-slate-400">Overall Accuracy</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-emerald-400">
            78%
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
          <p className="text-xs text-slate-400">Time-on-Task</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-cyan-400">
            52m
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
          <p className="text-xs text-slate-400">Study Streak</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-amber-400">
            🔥 7d
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
          <p className="text-xs text-slate-400">Lagging Topics</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-rose-400">
            {queue.length}
          </p>
        </div>
      </section>

      {/* Error Taxonomy Breakdown */}
      <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
        <h2 className="text-base font-extrabold text-white">
          Error Taxonomy Breakdown
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl bg-slate-950 p-3 text-xs">
            <span className="text-slate-400">concept_gap</span>
            <p className="mt-1 font-mono text-base font-bold text-indigo-300">2</p>
          </div>
          <div className="rounded-xl bg-slate-950 p-3 text-xs">
            <span className="text-slate-400">sign_error</span>
            <p className="mt-1 font-mono text-base font-bold text-amber-300">3</p>
          </div>
          <div className="rounded-xl bg-slate-950 p-3 text-xs">
            <span className="text-slate-400">unit_mismatch</span>
            <p className="mt-1 font-mono text-base font-bold text-cyan-300">1</p>
          </div>
          <div className="rounded-xl bg-slate-950 p-3 text-xs">
            <span className="text-slate-400">time_out</span>
            <p className="mt-1 font-mono text-base font-bold text-rose-300">0</p>
          </div>
        </div>
      </section>

      {/* Catch-Up Queue */}
      <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-white">
            72-Hour Catch-Up Queue
          </h2>
          <Link href="/digest" className="text-xs font-bold text-indigo-400 hover:underline">
            Parent Digest →
          </Link>
        </div>
        {queue.length === 0 ? (
          <p className="mt-2 text-sm text-slate-400">
            Zero lagging topics! Take a module quiz to test your mastery.
          </p>
        ) : (
          <ul className="mt-3 space-y-2.5">
            {queue.map((item) => (
              <li
                key={`${item.moduleId}-${item.questionId}`}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-400/20 bg-slate-950 p-3"
              >
                <div>
                  <p className="text-sm font-bold text-white">{item.moduleTitle}</p>
                  <p className="text-xs text-slate-400">
                    Tag: {item.misconceptionTag}
                  </p>
                </div>
                <Link
                  href={`/modules/${item.moduleId}`}
                  className="rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-slate-950"
                >
                  Catch Up Now →
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
