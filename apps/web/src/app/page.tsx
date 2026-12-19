import Link from "next/link";
import { PILOT_MODULES } from "@/data/pilot-modules";
import { SubjectFlipCard } from "@/components/SubjectFlipCard";
import { ButtonHintBubble } from "@/components/SimpleCopyHint";

const SUBJECT_STYLES: Record<
  string,
  { gradient: string; borderBottom: string }
> = {
  MATH_041: {
    gradient: "from-indigo-600 to-violet-600",
    borderBottom: "border-b-4 border-indigo-800",
  },
  MATH_241: {
    gradient: "from-indigo-600 to-violet-600",
    borderBottom: "border-b-4 border-indigo-800",
  },
  SCI_086: {
    gradient: "from-cyan-500 to-emerald-500",
    borderBottom: "border-b-4 border-emerald-700",
  },
  SST_087: {
    gradient: "from-amber-500 to-orange-500",
    borderBottom: "border-b-4 border-orange-700",
  },
  ENG_184: {
    gradient: "from-rose-500 to-pink-500",
    borderBottom: "border-b-4 border-rose-700",
  },
  LANG_IT: {
    gradient: "from-fuchsia-600 to-purple-600",
    borderBottom: "border-b-4 border-purple-800",
  },
};

const DEFAULT_STYLE = {
  gradient: "from-indigo-600 to-violet-600",
  borderBottom: "border-b-4 border-indigo-800",
};

const CORE_SUBJECT_CARDS = [
  PILOT_MODULES["math-ch04-quadratic-equations"],
  PILOT_MODULES["sci-ch09-light-reflection-refraction"],
  PILOT_MODULES["sst-ch01-rise-of-nationalism"],
  PILOT_MODULES["eng-ch01-letter-to-god"],
  PILOT_MODULES["it-ch01-digital-documentation"],
].filter((m): m is NonNullable<typeof m> => Boolean(m));

export default function HomePage() {
  const modules = CORE_SUBJECT_CARDS;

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

        <div className="mt-5 grid grid-cols-1 items-center gap-5 md:grid-cols-2">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Today&apos;s Study Plan
            </h1>
            <p className="mt-1.5 max-w-xl text-sm text-indigo-200">
              Practice Maths, Science, SST, English &amp; IT with interactive labs,
              clear feedback on why you lost marks, and 3-day retry drills.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <ButtonHintBubble hint="Opens your last chapter right where you stopped">
                <Link
                  href="/modules/math-ch04-quadratic-equations"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-2xl border-b-4 border-indigo-800 bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110 active:translate-y-1 active:border-b-0"
                >
                  Resume: Quadratic Equations →
                </Link>
              </ButtonHintBubble>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-lg">
            <img
              src="/students-hero.jpg"
              alt="Indian 10th-grade CBSE students in school uniforms studying together"
              className="h-44 w-full object-cover sm:h-48"
            />
          </div>
        </div>
      </section>

      {/* Overall Scholara X Performance Meter + Current Enrols (Green / Orange / Red) */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                BATCH PROGRESS
              </span>
              <h2 className="text-lg font-extrabold text-white">
                Average Test Score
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
                ACTIVE STUDENTS (25)
              </span>
              <h2 className="text-lg font-extrabold text-white">
                Student Progress Status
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

      {/* Bento Grid of Spinning Subject Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {modules.map((mod, idx) => {
          const style = SUBJECT_STYLES[mod.subject] ?? DEFAULT_STYLE;
          const masteryPct = idx === 0 ? 78 : idx === 1 ? 64 : 45 + (idx % 5) * 8;
          return (
            <SubjectFlipCard
              key={mod.id}
              id={mod.id}
              subject={mod.subject}
              chapterNumber={mod.chapterNumber}
              title={mod.title}
              lessonsCount={mod.lessons.length}
              questionsCount={mod.questions.length}
              masteryPct={masteryPct}
              gradient={style.gradient}
              borderBottom={style.borderBottom}
              ringColor="#ffffff"
            />
          );
        })}
      </section>
    </div>
  );
}
