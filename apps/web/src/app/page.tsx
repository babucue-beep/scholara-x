import Link from "next/link";
import { PILOT_MODULES } from "@/data/pilot-modules";

const SUBJECT_STYLES: Record<
  string,
  { gradient: string; borderBottom: string; badge: string; ring: string }
> = {
  MATH_041: {
    gradient: "from-indigo-600 to-violet-600",
    borderBottom: "border-b-4 border-indigo-800",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    ring: "#4f46e5",
  },
  SCI_086: {
    gradient: "from-cyan-500 to-emerald-500",
    borderBottom: "border-b-4 border-emerald-700",
    badge: "bg-cyan-50 text-cyan-800 border-cyan-200",
    ring: "#06b6d4",
  },
  SST_087: {
    gradient: "from-amber-500 to-orange-500",
    borderBottom: "border-b-4 border-orange-700",
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    ring: "#f59e0b",
  },
  ENG_184: {
    gradient: "from-rose-500 to-pink-500",
    borderBottom: "border-b-4 border-rose-700",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    ring: "#f43f5e",
  },
  LANG_IT: {
    gradient: "from-fuchsia-600 to-purple-600",
    borderBottom: "border-b-4 border-purple-800",
    badge: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
    ring: "#d946ef",
  },
};

const DEFAULT_STYLE = {
  gradient: "from-indigo-600 to-violet-600",
  borderBottom: "border-b-4 border-indigo-800",
  badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
  ring: "#4f46e5",
};

function MasteryRing({ pct, color }: { pct: number; color: string }) {
  const r = 18;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div className="relative flex h-12 w-12 items-center justify-center">
      <svg className="h-12 w-12 -rotate-90" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r={r} fill="none" stroke="#e2e8f0" strokeWidth="4" />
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
      <span className="absolute font-mono text-[10px] font-extrabold text-slate-800">
        {pct}%
      </span>
    </div>
  );
}

export default function HomePage() {
  const modules = Object.values(PILOT_MODULES);

  return (
    <div className="space-y-6">
      {/* Mission Hub Hero Strip */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-6 text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-extrabold text-amber-300 ring-1 ring-amber-400/30">
              🔥 7d Streak
            </span>
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-mono text-xs font-extrabold text-emerald-300 ring-1 ring-emerald-400/30">
              ⚡ 1,240 XP
            </span>
            <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-extrabold text-cyan-300 ring-1 ring-cyan-400/30">
              🔴 Live in 18m
            </span>
          </div>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-200">
            🎯 2027 Boards
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
          Mission Hub
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-indigo-200">
          Level up Maths, Science, SST, English &amp; IT with interactive labs,
          live mistake mirrors, and 72h revision drills.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/modules/math-ch04-quadratic-equations"
            className="inline-flex min-h-[48px] items-center justify-center rounded-2xl border-b-4 border-indigo-800 bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110 active:translate-y-1 active:border-b-0"
          >
            Resume: Quadratic Equations →
          </Link>
        </div>
      </section>

      {/* Overall Scholara X Performance Meter + Current Enrols (Green / Orange / Red) */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                All-Time Cohort Meter
              </span>
              <h2 className="text-lg font-extrabold text-white">
                Overall Scholara X Performance
              </h2>
            </div>
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-mono text-sm font-extrabold text-emerald-300 ring-1 ring-emerald-400/30">
              81.4%
            </span>
          </div>
          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-500"
              style={{ width: "81.4%" }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Cumulative accuracy across 1,420+ solved questions since batch launch.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                Current Enrols (25 Pupils)
              </span>
              <h2 className="text-lg font-extrabold text-white">
                Pupil Academic Status
              </h2>
            </div>
            <Link
              href="/dashboard"
              className="text-xs font-bold text-indigo-400 hover:underline"
            >
              Details →
            </Link>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-center">
              <p className="font-mono text-xl font-extrabold text-emerald-400">18</p>
              <p className="text-[11px] font-bold text-emerald-200">On Track (≥75%)</p>
            </div>
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-center">
              <p className="font-mono text-xl font-extrabold text-amber-400">5</p>
              <p className="text-[11px] font-bold text-amber-200">Catch-Up (50–74%)</p>
            </div>
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-center">
              <p className="font-mono text-xl font-extrabold text-rose-400">2</p>
              <p className="text-[11px] font-bold text-rose-200">At Risk (&lt;50%)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid of Subjects */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {modules.map((mod, idx) => {
          const style = SUBJECT_STYLES[mod.subject] ?? DEFAULT_STYLE;
          const masteryPct = idx === 0 ? 78 : idx === 1 ? 64 : 45 + idx * 5;
          return (
            <div
              key={mod.id}
              className="flex flex-col justify-between rounded-3xl border-2 border-slate-200/90 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${style.badge}`}
                  >
                    {mod.subject} • Ch {mod.chapterNumber}
                  </span>
                  <h2 className="mt-2 text-lg font-extrabold text-slate-900">
                    {mod.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {mod.lessons.length} lab • {mod.questions.length} rubric Qs
                  </p>
                </div>
                <MasteryRing pct={masteryPct} color={style.ring} />
              </div>

              <div className="mt-5 flex gap-2.5">
                <Link
                  href={`/modules/${mod.id}`}
                  className={`inline-flex min-h-[44px] flex-1 items-center justify-center rounded-2xl ${style.borderBottom} bg-gradient-to-r ${style.gradient} px-4 py-2 text-sm font-extrabold text-white transition hover:brightness-110 active:translate-y-1 active:border-b-0`}
                >
                  Play Lab
                </Link>
                <Link
                  href={`/exam/${mod.id}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-2xl border-2 border-b-4 border-slate-300 bg-slate-50 px-4 py-2 text-sm font-extrabold text-slate-700 transition hover:bg-slate-100 active:translate-y-1 active:border-b-2"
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
