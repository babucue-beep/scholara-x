import Link from "next/link";
import { PILOT_MODULES } from "@/data/pilot-modules";

const SUBJECT_STYLES: Record<
  string,
  { gradient: string; badge: string; bar: string }
> = {
  MATH_041: {
    gradient: "from-indigo-600 to-violet-600",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    bar: "bg-gradient-to-r from-indigo-500 to-violet-500",
  },
  SCI_086: {
    gradient: "from-cyan-500 to-emerald-500",
    badge: "bg-cyan-50 text-cyan-800 border-cyan-200",
    bar: "bg-gradient-to-r from-cyan-500 to-emerald-500",
  },
  SST_087: {
    gradient: "from-amber-500 to-orange-500",
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    bar: "bg-gradient-to-r from-amber-500 to-orange-500",
  },
  ENG_184: {
    gradient: "from-rose-500 to-pink-500",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    bar: "bg-gradient-to-r from-rose-500 to-pink-500",
  },
  LANG_IT: {
    gradient: "from-fuchsia-600 to-purple-600",
    badge: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
    bar: "bg-gradient-to-r from-fuchsia-500 to-purple-500",
  },
};

const DEFAULT_STYLE = {
  gradient: "from-indigo-600 to-violet-600",
  badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
  bar: "bg-gradient-to-r from-indigo-500 to-violet-500",
};

export default function HomePage() {
  const modules = Object.values(PILOT_MODULES);

  return (
    <div className="space-y-6">
      {/* Mission Hub Hero Strip */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-6 text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300 ring-1 ring-amber-400/30">
              🔥 7 Day Streak
            </span>
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-mono text-xs font-bold text-emerald-300 ring-1 ring-emerald-400/30">
              ⚡ 1,240 XP
            </span>
            <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-bold text-cyan-300 ring-1 ring-cyan-400/30">
              🔴 Live Class in 18m
            </span>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
            CBSE Class 10 • 2026–27
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
          Scholara X Live Classroom
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-indigo-200">
          Master Maths, Science, SST, English &amp; IT with interactive labs,
          live mistake mirrors, and 72-hour revision drills.
        </p>

        <div className="mt-5">
          <Link
            href="/modules/math-ch04-quadratic-equations"
            className="inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110 active:translate-y-0.5"
          >
            Resume Chapter: Quadratic Equations →
          </Link>
        </div>
      </section>

      {/* Bento Grid of Subjects */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {modules.map((mod, idx) => {
          const style = SUBJECT_STYLES[mod.subject] ?? DEFAULT_STYLE;
          const masteryPct = idx === 0 ? 78 : idx === 1 ? 64 : 40;
          return (
            <div
              key={mod.id}
              className="flex flex-col justify-between rounded-2xl border-2 border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-bold ${style.badge}`}
                  >
                    {mod.subject} • Ch {mod.chapterNumber}
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-500">
                    {masteryPct}% Mastery
                  </span>
                </div>

                <h2 className="mt-2.5 text-lg font-extrabold text-slate-900">
                  {mod.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {mod.lessons.length} interactive lab • {mod.questions.length} rubric
                  questions
                </p>

                {/* Mastery Bar */}
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${style.bar}`}
                    style={{ width: `${masteryPct}%` }}
                  />
                </div>
              </div>

              <div className="mt-5 flex gap-2.5">
                <Link
                  href={`/modules/${mod.id}`}
                  className={`inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-gradient-to-r ${style.gradient} px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:brightness-110 active:translate-y-0.5`}
                >
                  Play Lab
                </Link>
                <Link
                  href={`/exam/${mod.id}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 active:translate-y-0.5"
                >
                  Take Quiz
                </Link>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
