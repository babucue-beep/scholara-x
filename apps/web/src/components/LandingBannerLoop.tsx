"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const SLIDES = [
  {
    badge: "🚀 Future of Education • CBSE Class 10",
    title: "Where Visual Labs Meet Board Exam Mastery",
    caption:
      "Interactive SVG physics & maths labs built for every student—from desktop to budget Android phones.",
    image: "/students-hero.jpg",
    ctaLabel: "Onboard Student →",
    ctaHref: "/onboarding",
  },
  {
    badge: "🤖 Future AI Tech • Adaptive Learning",
    title: "Live Mistake Mirror & 72-Hour Catch-Up",
    caption:
      "Instant misconception tagging (concept_gap, sign_error, unit_mismatch) with automatic 72-hour revision loops.",
    image: "/students-hero.jpg",
    ctaLabel: "Watch Walkthrough Demo →",
    ctaHref: "/demo",
  },
  {
    badge: "👨‍👩‍👧‍👦 Built for Parents & Students",
    title: "1-Page Weekly Digest & Direct WhatsApp Updates",
    caption:
      "Transparent accuracy, time-on-task, and DPDP-compliant progress tracking without overwhelming parents.",
    image: "/students-hero.jpg",
    ctaLabel: "View Parent Digest →",
    ctaHref: "/digest",
  },
];

export function LandingBannerLoop() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((i) => (i + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[idx] ?? SLIDES[0]!;

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-6 text-white shadow-2xl">
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-extrabold text-indigo-300 ring-1 ring-indigo-400/30">
            {slide.badge}
          </span>
          <h1 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
            {slide.title}
          </h1>
          <p className="mt-2 text-sm text-indigo-200">{slide.caption}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href={slide.ctaHref}
              className="inline-flex min-h-[44px] items-center rounded-2xl border-b-4 border-indigo-800 bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-extrabold text-white transition hover:brightness-110 active:translate-y-1 active:border-b-0"
            >
              {slide.ctaLabel}
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex min-h-[44px] items-center rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10"
            >
              Student Dashboard
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-lg">
          <img
            src={slide.image}
            alt="CBSE Class 10 Indian students in school uniforms"
            className="h-52 w-full object-cover sm:h-60"
          />
        </div>
      </div>

      {/* Loop Indicators */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.badge}
            type="button"
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIdx(i)}
            className={`h-2 rounded-full transition-all ${
              i === idx ? "w-8 bg-indigo-400" : "w-2 bg-white/25"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
