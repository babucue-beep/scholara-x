import Link from "next/link";

const SUBJECT_BENTO = [
  {
    code: "041",
    name: "Mathematics",
    chapters: 14,
    icon: "📐",
    progress: 78,
    href: "/modules/math-ch04-quadratic-equations",
  },
  {
    code: "086",
    name: "Science",
    chapters: 13,
    icon: "🔬",
    progress: 64,
    href: "/modules/sci-ch09-light-reflection-refraction",
  },
  {
    code: "087",
    name: "Social Science",
    chapters: 14,
    icon: "🌍",
    progress: 52,
    href: "/modules/sst-ch01-rise-of-nationalism",
  },
  {
    code: "184",
    name: "English",
    chapters: 6,
    icon: "✍️",
    progress: 70,
    href: "/modules/eng-ch01-letter-to-god",
  },
  {
    code: "006",
    name: "Tamil",
    chapters: 5,
    icon: "📜",
    progress: 60,
    href: "/syllabus",
  },
  {
    code: "402",
    name: "IT (402)",
    chapters: 5,
    icon: "💻",
    progress: 55,
    href: "/syllabus",
  },
];

const STORIES = [
  {
    hook: "No more silly sign-flip mistakes.",
    quote:
      "The Quadratic lab showed me why D < 0 has no real roots in 2 minutes. My unit test score jumped from 14/20 to 19/20.",
    name: "Monica R.",
    role: "Class 10 Pilot Student · Chennai",
  },
  {
    hook: "Finally, a 1-page report I actually read.",
    quote:
      "Every Friday I get a clean summary showing what my daughter practiced and which 2 steps she needs to fix.",
    name: "Ramesh K.",
    role: "Parent · Batch 2027",
  },
  {
    hook: "Works smoothly on my budget Android.",
    quote:
      "Even when Wi-Fi drops during a chapter test, my answers stay saved and I can finish without starting over.",
    name: "Aarav S.",
    role: "Class 10 Pilot Student · Batch 2027",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* 1. Vibrant Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111827] p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-[#F59E0B]">
              2027 CBSE Class 10 Batch
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              57 chapters. 6 subjects. One unfair advantage.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Real-time tuition with interactive labs, instant feedback on why
              you lost marks, and 1-page exam-ready notes built for your phone.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/onboarding?promo=SCHOLARA27"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] px-5 text-sm font-bold text-white transition hover:brightness-110"
              >
                Start Free Pilot →
              </Link>
              <Link
                href="/syllabus"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] px-5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
              >
                Explore Chapters
              </Link>
            </div>
          </div>

          {/* Floating UI Preview Card */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#090D16] p-5 shadow-2xl">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-bold text-[#10B981]">
                BATCH PROGRESS • 82%
              </span>
              <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
                Live Lab Ready
              </span>
            </div>
            <p className="mt-3 text-sm font-bold text-white">
              Quadratic Equations (041)
            </p>
            <p className="mt-1 text-xs text-slate-400">
              4 Steps to Full Marks: Given → Formula → Working → Final Answer
            </p>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-[82%] rounded-full bg-[#10B981]" />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
              <span>Try Again in 3 Days: 2 traps</span>
              <Link
                href="/digest/sample"
                className="font-semibold text-indigo-400 hover:underline"
              >
                Sample Report →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Banner Strip */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {["57 Chapters", "6 Subjects", "Live Sessions", "Mobile-First"].map(
          (stat) => (
            <div
              key={stat}
              className="rounded-2xl border border-white/[0.08] bg-[#111827] px-4 py-3 text-center text-xs font-bold text-slate-200"
            >
              {stat}
            </div>
          )
        )}
      </section>

      {/* 3. How It Works */}
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold tracking-tight text-white">
          How It Works
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Pick weak chapter",
              desc: "Filter all 57 NCERT chapters and jump straight into what needs work.",
            },
            {
              step: "02",
              title: "Learn & quiz live",
              desc: "Use interactive labs, 10-minute step-marked tests, and photo checks.",
            },
            {
              step: "03",
              title: "Track Board readiness",
              desc: "Auto-save missed traps for Friday retry and share 1-page parent reports.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-white/[0.08] bg-[#111827] p-5"
            >
              <span className="font-mono text-xs font-bold text-[#F59E0B]">
                STEP {item.step}
              </span>
              <h3 className="mt-1.5 text-sm font-extrabold text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Subject Bento Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold tracking-tight text-white">
            All 6 CBSE Subjects
          </h2>
          <Link
            href="/syllabus"
            className="text-xs font-semibold text-indigo-400 hover:underline"
          >
            View all 57 chapters →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECT_BENTO.map((sub) => (
            <Link
              key={sub.code}
              href={sub.href}
              className="group rounded-2xl border border-white/[0.08] bg-[#111827] p-4 transition hover:border-indigo-500/40"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">{sub.icon}</span>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-indigo-300">
                      {sub.name}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Code {sub.code} • {sub.chapters} chapters
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold text-[#10B981]">
                  {sub.progress}%
                </span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-[#10B981]"
                  style={{ width: `${sub.progress}%` }}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Student & Parent Stories */}
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold tracking-tight text-white">
          Student &amp; Parent Stories
        </h2>
        <div className="flex snap-x gap-4 overflow-x-auto pb-2">
          {STORIES.map((story) => (
            <div
              key={story.name}
              className="min-w-[280px] flex-1 snap-start rounded-2xl border border-white/[0.08] bg-[#111827] p-5"
            >
              <p className="text-sm font-extrabold text-white">
                &ldquo;{story.hook}&rdquo;
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {story.quote}
              </p>
              <div className="mt-4 border-t border-white/[0.08] pt-3">
                <p className="text-xs font-bold text-white">{story.name}</p>
                <p className="text-[11px] text-slate-400">{story.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Closing Gradient Banner CTA */}
      <section className="rounded-2xl border border-white/[0.08] bg-gradient-to-r from-[#6366F1]/20 via-[#111827] to-[#8B5CF6]/20 p-6 text-center sm:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-white">
          Walk into Boards calm.
        </h2>
        <p className="mt-1.5 text-xs text-slate-300">
          30-seat founding pilot for CBSE Class 10 (2026–27).
        </p>
        <div className="mt-5">
          <Link
            href="/onboarding?promo=SCHOLARA27"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] px-6 text-sm font-bold text-white transition hover:brightness-110"
          >
            Join Founding Pilot
          </Link>
        </div>
      </section>
    </div>
  );
}
