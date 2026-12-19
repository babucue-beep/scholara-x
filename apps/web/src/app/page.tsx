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
      {/* 1. Solaris Violet Hero Stage */}
      <section className="relative overflow-hidden rounded-2xl border border-[rgba(192,132,252,0.18)] bg-[#181229] p-6 sm:p-8">
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "var(--hero-glow-1)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "var(--hero-glow-2)" }}
        />

        <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#34D399]/30 bg-[#34D399]/10 px-3 py-1 text-xs font-bold text-[#34D399]">
              2027 CBSE Class 10 Batch • Live Now
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#FAF5FF] sm:text-4xl">
              57 chapters. 6 subjects. Zero guesswork.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#B7ACC9]">
              Real-time tuition with interactive labs, instant feedback on why
              you lost marks, and 1-page exam-ready notes built for your phone.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/onboarding?promo=SCHOLARA27"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-5 text-sm font-bold text-white transition hover:brightness-110"
              >
                Start Free Pilot →
              </Link>
              <Link
                href="/syllabus"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[rgba(192,132,252,0.18)] bg-[#22193A] px-5 text-sm font-semibold text-[#FAF5FF] transition hover:brightness-110"
              >
                Explore Chapters
              </Link>
            </div>
          </div>

          {/* Banner 1 Right: Smiling Indian students + Board Readiness Card */}
          <div className="space-y-4">
            <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-[rgba(192,132,252,0.18)] sm:h-64">
              <img
                src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1000&q=80"
                alt="Smiling Indian students studying together"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0917]/80 via-transparent to-transparent" />
            </div>

            <div className="rounded-2xl border border-[rgba(192,132,252,0.18)] bg-[#22193A]/90 p-5 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-bold text-[#34D399]">
                BOARD READINESS • 82%
              </span>
              <span className="rounded-full bg-[#A855F7]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#FAF5FF]">
                Live Lab Ready
              </span>
            </div>
            <p className="mt-3 text-sm font-bold text-[#FAF5FF]">
              Quadratic Equations (041)
            </p>
            <p className="mt-1 text-xs text-[#B7ACC9]">
              4 Steps to Full Marks: Given → Formula → Working → Final Answer
            </p>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#0D0917]">
              <div className="h-full w-[82%] rounded-full bg-[#34D399]" />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-[#B7ACC9]">
              <span>Try Again in 3 Days: 2 traps</span>
              <Link
                href="/digest/sample"
                className="font-semibold text-[#34D399] hover:underline"
              >
                Sample Report →
              </Link>
            </div>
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
              className="rounded-2xl border border-[rgba(192,132,252,0.18)] bg-[#181229] px-4 py-3 text-center text-xs font-bold text-[#FAF5FF]"
            >
              {stat}
            </div>
          )
        )}
      </section>

      {/* 3. Subject Bento Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold tracking-tight text-[#FAF5FF]">
            All 6 CBSE Subjects
          </h2>
          <Link
            href="/syllabus"
            className="text-xs font-semibold text-[#A855F7] hover:underline"
          >
            View all 57 chapters →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECT_BENTO.map((sub) => (
            <Link
              key={sub.code}
              href={sub.href}
              className="group rounded-2xl border border-[rgba(192,132,252,0.18)] bg-[#181229] p-4 transition hover:bg-[#22193A]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">{sub.icon}</span>
                  <div>
                    <h3 className="text-sm font-bold text-[#FAF5FF]">
                      {sub.name}
                    </h3>
                    <p className="text-[11px] text-[#B7ACC9]">
                      Code {sub.code} • {sub.chapters} chapters
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold text-[#34D399]">
                  {sub.progress}%
                </span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#0D0917]">
                <div
                  className="h-full rounded-full bg-[#34D399]"
                  style={{ width: `${sub.progress}%` }}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Banner 2: Parent Peace of Mind */}
      <section className="overflow-hidden rounded-2xl border border-[rgba(192,132,252,0.18)] bg-[#181229] p-6 sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div className="relative h-60 w-full overflow-hidden rounded-2xl border border-[rgba(192,132,252,0.18)] sm:h-72">
            <img
              src="https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=900&q=80"
              alt="Calm, smiling Indian parents"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div>
            <span className="inline-flex items-center rounded-full border border-[#A855F7]/30 bg-[#A855F7]/10 px-3 py-1 text-xs font-bold text-[#A855F7]">
              Parent Peace of Mind
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#FAF5FF] sm:text-3xl">
              No more nightly arguments over &apos;Did you finish revision?&apos;
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B7ACC9]">
              Get clear Friday progress updates showing which chapters are
              mastered and which exact steps need a quick 3-day retry.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {[
                "Zero Report-Card Surprises",
                "72-Hour Comeback Retry",
                "Printable Friday PDF",
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center rounded-xl border border-[rgba(192,132,252,0.18)] bg-[#22193A] px-3 py-1.5 text-xs font-semibold text-[#FAF5FF]"
                >
                  ✓ {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Student & Parent Stories */}
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold tracking-tight text-[#FAF5FF]">
          Student &amp; Parent Stories
        </h2>
        <div className="flex snap-x gap-4 overflow-x-auto pb-2">
          {STORIES.map((story) => (
            <div
              key={story.name}
              className="min-w-[280px] flex-1 snap-start rounded-2xl border border-[rgba(192,132,252,0.18)] bg-[#181229] p-5"
            >
              <p className="text-sm font-extrabold text-[#FAF5FF]">
                &ldquo;{story.hook}&rdquo;
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#B7ACC9]">
                {story.quote}
              </p>
              <div className="mt-4 border-t border-[rgba(192,132,252,0.18)] pt-3">
                <p className="text-xs font-bold text-[#FAF5FF]">{story.name}</p>
                <p className="text-[11px] text-[#B7ACC9]">{story.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Banner 3: Closing Gradient Banner CTA */}
      <section className="rounded-2xl border border-[rgba(192,132,252,0.18)] bg-gradient-to-r from-[#A855F7]/30 via-[#181229] to-[#EC4899]/30 p-8 text-center sm:p-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#FAF5FF] sm:text-3xl">
          Walk into Boards calm and smiling.
        </h2>
        <p className="mt-2 text-sm text-[#B7ACC9]">
          30-seat founding pilot for CBSE Class 10 (2026–27).
        </p>
        <div className="mt-6">
          <Link
            href="/onboarding?promo=SCHOLARA27"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#A855F7] to-[#EC4899] px-6 text-sm font-bold text-white transition hover:brightness-110"
          >
            Join Founding Pilot →
          </Link>
        </div>
      </section>
    </div>
  );
}
