"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import syllabusData from "../../../../../packages/schemas/cbse-10-syllabus-2026-27.json";
import { resolveLabRoute } from "@/lib/lab-registry";

type ChapterStatus = "not_started" | "in_progress" | "mastered";

interface SyllabusItem {
  id: string;
  subject: string;
  chapter: number;
  title: string;
  marks: number;
  blueprint: string;
}

const SUBJECT_FILTERS = [
  "ALL",
  "MATH_041",
  "SCI_086",
  "SST_087",
  "ENG_184",
  "TAMIL_006",
  "IT_402",
];

const STATUS_BADGE: Record<ChapterStatus, string> = {
  not_started: "bg-slate-800 text-slate-300",
  in_progress: "bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/30",
  mastered: "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30",
};

export default function SyllabusPage() {
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [statuses, setStatuses] = useState<Record<string, ChapterStatus>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem("scholara-x:syllabus-status");
      if (raw) setStatuses(JSON.parse(raw));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const cycleStatus = (id: string) => {
    const order: ChapterStatus[] = ["not_started", "in_progress", "mastered"];
    const current = statuses[id] ?? "not_started";
    const next = order[(order.indexOf(current) + 1) % order.length] ?? "not_started";
    const updated = { ...statuses, [id]: next };
    setStatuses(updated);
    try {
      localStorage.setItem("scholara-x:syllabus-status", JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const items = (syllabusData as SyllabusItem[]).filter((item) => {
    const matchSubject = filter === "ALL" || item.subject === filter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.blueprint.toLowerCase().includes(q);
    return matchSubject && matchSearch;
  });

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-6 text-white shadow-xl">
        <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-extrabold text-indigo-300 ring-1 ring-indigo-400/30">
          📚 CBSE Class 10 • 2026–27 Blueprint
        </span>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
          Full Syllabus Vault
        </h1>
        <p className="mt-1 text-sm text-indigo-200">
          Track chapter mastery, board mark weightage, and jump straight into
          interactive labs or quizzes.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            placeholder="Search chapters or topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 flex-1 rounded-xl border border-white/10 bg-slate-950/80 px-3 text-sm text-white placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {SUBJECT_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`min-h-[36px] rounded-full px-3 py-1 text-xs font-bold transition ${
                filter === s
                  ? "bg-indigo-500 text-white"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const st = statuses[item.id] ?? "not_started";
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/80 p-4 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-indigo-300">
                    {item.subject} • Ch {item.chapter} ({item.marks}m)
                  </span>
                  <button
                    type="button"
                    onClick={() => cycleStatus(item.id)}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${STATUS_BADGE[st]}`}
                  >
                    {st.replace("_", " ")}
                  </button>
                </div>
                <h2 className="mt-2 text-base font-extrabold text-white">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs text-slate-400">{item.blueprint}</p>
              </div>

              <div className="mt-4 flex gap-2">
                {(() => {
                  const target = resolveLabRoute(item);
                  return (
                    <Link
                      href={target.href}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-indigo-500"
                    >
                      {target.label}
                    </Link>
                  );
                })()}
                <Link
                  href={`/exam/${item.id}`}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-white/15 bg-slate-950 px-3 py-1.5 text-xs font-extrabold text-slate-200 hover:bg-slate-800"
                >
                  Quiz
                </Link>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
