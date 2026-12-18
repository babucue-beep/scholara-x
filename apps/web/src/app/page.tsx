import Link from "next/link";
import { PILOT_MODULES } from "@/data/pilot-modules";

export default function HomePage() {
  const modules = Object.values(PILOT_MODULES);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-gradient-to-br from-indigo-700 to-slate-900 p-6 text-white shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
          CBSE Class 10 • 2026–27 Board Batch
        </p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
          Scholara X Live Classroom
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-indigo-100">
          Lightweight interactive SVG/Canvas simulations, live mistake mirror
          polls, CBSE step-marking rubrics, and 72-hour revision loops.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {modules.map((mod) => (
          <div
            key={mod.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                {mod.subject} • Ch {mod.chapterNumber}
              </span>
              <h2 className="mt-2 text-lg font-bold text-slate-900">
                {mod.title}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {mod.lessons.length} lesson • {mod.questions.length} rubric
                questions • Mastery {(mod.masteryThreshold * 100).toFixed(0)}%
              </p>
            </div>
            <div className="mt-4 flex gap-2">
              <Link
                href={`/modules/${mod.id}`}
                className="min-h-[44px] inline-flex flex-1 items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Open Classroom
              </Link>
              <Link
                href={`/exam/${mod.id}`}
                className="min-h-[44px] inline-flex items-center justify-center rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Exam
              </Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
