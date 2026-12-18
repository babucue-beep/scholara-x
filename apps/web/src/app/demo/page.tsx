"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const DEMO_STOPS = [
  {
    title: "1. Student Onboarding & DPDP Consent",
    route: "/onboarding",
    caption:
      "Students join their CBSE 2026–27 batch using invite code SCHOLARA27, select subjects, and confirm DPDP parent consent.",
  },
  {
    title: "2. Mission Hub (Gamified Dashboard)",
    route: "/",
    caption:
      "The Mission Hub shows study streaks, XP earned, live class countdowns, and circular mastery rings across all 6 CBSE subjects.",
  },
  {
    title: "3. Quadratic Lab & Live Mistake Mirror",
    route: "/modules/math-ch04-quadratic-equations",
    caption:
      "Teachers and students explore real-time SVG parabolas and discriminant sliders, paired with anonymous Mistake Mirror polls.",
  },
  {
    title: "4. Full NCERT Syllabus Vault",
    route: "/syllabus",
    caption:
      "Every CBSE Class 10 chapter includes board mark weightage, blueprint notes, and status tracking from Not Started to Mastered.",
  },
  {
    title: "5. Quarterly, Midterm & Pre-Board Planner",
    route: "/planner",
    caption:
      "Students track readiness for Quarterly, Midterm, and Pre-Board exams with direct links to 72-hour remediation drills.",
  },
  {
    title: "6. Mobile Exam Runner (Offline Auto-Save)",
    route: "/exam/math-ch04-quadratic-equations",
    caption:
      "Built for budget Android phones: answers auto-save locally during network drops and missed topics feed the 72-hour revision queue.",
  },
  {
    title: "7. 1-Page Printable & WhatsApp Parent Digest",
    route: "/digest",
    caption:
      "Parents receive a clean 1-page A4 PDF and one-click WhatsApp summary with accuracy, error taxonomy, and revision priorities.",
  },
  {
    title: "8. Co-Lab Storefront (₹99–₹349 Sachet Drops)",
    route: "/colab",
    caption:
      "Students can also unlock bite-sized 45-minute CBSE chapter drops via zero-password UPI checkout with 2-for-1 classmate splits.",
  },
  {
    title: "9. Co-Lab Sprint Runner & 4-Step CBSE Rubric",
    route: "/colab/sprint/math-041-quadratic-drop",
    caption:
      "Inside a Co-Lab sprint, students check off Given, Formula, Substitution, and Unit steps and queue sign_error traps for 72h retry.",
  },
  {
    title: "10. Co-Lab Debrief & WhatsApp Split Share",
    route: "/colab/sprint/math-041-quadratic-drop/debrief",
    caption:
      "The Debrief Sheet shows marks recovered vs. leaked, ranked error tags, a WhatsApp 2-for-1 split link, and an invite to Scholara X.",
  },
];

export default function DemoWalkthroughPage() {
  const [index, setIndex] = useState(0);
  const [rate, setRate] = useState(1);
  const [speaking, setSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSpeechSupported(
      typeof window !== "undefined" && "speechSynthesis" in window
    );
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const current = DEMO_STOPS[index] ?? DEMO_STOPS[0]!;

  const speakCurrent = (stepIdx = index, speechRate = rate) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const stop = DEMO_STOPS[stepIdx];
    if (!stop) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(`${stop.title}. ${stop.caption}`);
    utter.rate = speechRate;
    utter.onend = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const handlePauseResume = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setSpeaking(false);
    } else if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setSpeaking(true);
    } else {
      speakCurrent();
    }
  };

  const fullScript = DEMO_STOPS.map((s) => `${s.title}\n${s.caption}`).join("\n\n");

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(fullScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-fuchsia-950 p-6 text-white shadow-xl">
        <span className="rounded-full bg-fuchsia-500/20 px-3 py-1 text-xs font-extrabold text-fuchsia-300 ring-1 ring-fuchsia-400/30">
          🎙️ Guided Walkthrough Demo
        </span>
        <h1 className="mt-3 text-2xl font-extrabold">
          Scholara X — Interactive Tour
        </h1>
        <p className="mt-1 text-sm text-indigo-200">
          Step {index + 1} of {DEMO_STOPS.length} with synced captions &amp; Web
          Speech voice-over.
        </p>
      </section>

      {!speechSupported && (
        <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs font-semibold text-amber-300">
          Browser voice-over (Web Speech API) is unavailable here. Use the synced
          captions or Copy Narration Script below.
        </div>
      )}

      <section className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 shadow-lg">
        <h2 className="text-lg font-extrabold text-white">{current.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {current.caption}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => speakCurrent()}
            className="min-h-[40px] rounded-xl bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-indigo-500"
          >
            {speaking ? "🔊 Restart Voice" : "▶ Play Voice-Over"}
          </button>
          <button
            type="button"
            onClick={handlePauseResume}
            className="min-h-[40px] rounded-xl border border-white/15 bg-slate-950 px-4 py-2 text-xs font-bold text-slate-200 hover:bg-slate-800"
          >
            Pause / Resume
          </button>
          {[0.9, 1, 1.25].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRate(r);
                if (speaking) speakCurrent(index, r);
              }}
              className={`min-h-[40px] rounded-xl px-3 py-2 font-mono text-xs font-bold ${
                rate === r
                  ? "bg-cyan-500 text-slate-950"
                  : "bg-slate-950 text-slate-300"
              }`}
            >
              {r}x
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex gap-2">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => {
                const prev = Math.max(0, index - 1);
                setIndex(prev);
                if (speaking) speakCurrent(prev);
              }}
              className="min-h-[40px] rounded-xl border border-white/15 px-4 py-2 text-xs font-bold text-slate-200 disabled:opacity-40"
            >
              ← Prev
            </button>
            <button
              type="button"
              disabled={index === DEMO_STOPS.length - 1}
              onClick={() => {
                const next = Math.min(DEMO_STOPS.length - 1, index + 1);
                setIndex(next);
                if (speaking) speakCurrent(next);
              }}
              className="min-h-[40px] rounded-xl bg-emerald-500 px-4 py-2 text-xs font-extrabold text-slate-950 disabled:opacity-40"
            >
              Next →
            </button>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCopyScript}
              className="min-h-[40px] rounded-xl border border-white/15 px-3 py-2 text-xs font-bold text-slate-200"
            >
              {copied ? "Copied Script!" : "Copy Narration Script"}
            </button>
            <Link
              href={current.route}
              className="inline-flex min-h-[40px] items-center rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20"
            >
              Open Screen ↗
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
