"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { joinBatchWithInvite, supabase } from "@/lib/supabase";

const SUBJECT_OPTIONS = [
  { code: "MATH_041", label: "Mathematics (041)" },
  { code: "SCI_086", label: "Science (086)" },
  { code: "SST_087", label: "Social Science (087)" },
  { code: "ENG_184", label: "English (184)" },
  { code: "TAMIL_006", label: "Tamil (006)" },
  { code: "IT_402", label: "Information Technology (402)" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [inviteCode, setInviteCode] = useState("SCHOLARA27");
  const [parentEmail, setParentEmail] = useState("");
  const [subjects, setSubjects] = useState<string[]>([
    "MATH_041",
    "SCI_086",
    "SST_087",
    "ENG_184",
    "LANG_IT",
  ]);
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const toggleSubject = (code: string) => {
    setSubjects((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dpdpConsent) {
      setStatus("Please enter your name and confirm DPDP Parent Consent.");
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      if (supabase) {
        const { data: authData } = await supabase.auth.getUser();
        if (authData.user) {
          await joinBatchWithInvite(inviteCode.trim(), dpdpConsent);
        }
      }
      localStorage.setItem(
        "scholara-x:student-profile",
        JSON.stringify({
          name: name.trim(),
          inviteCode: inviteCode.trim(),
          parentEmail: parentEmail.trim(),
          subjects,
          dpdpConsent,
          onboardedAt: new Date().toISOString(),
        })
      );
      router.push("/dashboard");
    } catch (err) {
      setStatus(
        err instanceof Error
          ? `${err.message} (Saved locally for demo mode.)`
          : "Saved locally for demo mode."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-6 text-white shadow-xl">
        <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-extrabold text-indigo-300 ring-1 ring-indigo-400/30">
          🚀 Step-Based Onboarding
        </span>
        <h1 className="mt-3 text-2xl font-extrabold">Join Scholara X (2026–27)</h1>
        <p className="mt-1 text-sm text-indigo-200">
          Enter your batch invite code and parent consent to unlock your Mission Hub.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-lg"
      >
        <label className="block text-xs font-bold text-slate-300">
          Student Full Name
          <input
            type="text"
            required
            placeholder="e.g. Aarav Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-slate-950 px-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
          />
        </label>

        <label className="block text-xs font-bold text-slate-300">
          Batch Invite Code
          <input
            type="text"
            required
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-slate-950 px-3 font-mono text-sm text-indigo-300 focus:border-indigo-500 focus:outline-none"
          />
        </label>

        <div>
          <span className="block text-xs font-bold text-slate-300">
            Subjects &amp; Language Picks
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {SUBJECT_OPTIONS.map((s) => {
              const active = subjects.includes(s.code);
              return (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => toggleSubject(s.code)}
                  className={`min-h-[38px] rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-indigo-600 text-white"
                      : "border border-white/10 bg-slate-950 text-slate-400"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        <label className="block text-xs font-bold text-slate-300">
          Parent Email (for 1-Page Weekly Digest)
          <input
            type="email"
            placeholder="parent@example.com"
            value={parentEmail}
            onChange={(e) => setParentEmail(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-slate-950 px-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
          />
        </label>

        <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/70 p-3 text-xs text-slate-300">
          <input
            type="checkbox"
            checked={dpdpConsent}
            onChange={(e) => setDpdpConsent(e.target.checked)}
            className="mt-0.5 h-5 w-5 accent-indigo-500"
          />
          <span>
            <strong className="text-white">DPDP Parent Consent:</strong> I confirm
            parent/guardian permission for academic tracking and weekly progress
            digests.
          </span>
        </label>

        {status && (
          <p className="rounded-xl bg-amber-500/15 p-3 text-xs font-semibold text-amber-300">
            {status}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="min-h-[48px] w-full rounded-2xl border-b-4 border-indigo-800 bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-sm font-extrabold text-white transition hover:brightness-110 active:translate-y-1 active:border-b-0 disabled:opacity-60"
        >
          {loading ? "Enrolling..." : "Complete Onboarding →"}
        </button>
      </form>
    </div>
  );
}
