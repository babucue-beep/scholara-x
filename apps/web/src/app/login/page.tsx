"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function StudentLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [batchCode, setBatchCode] = useState("SCHOLARA27");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (supabase && email && password) {
        const { error: authError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (authError) throw authError;
      } else {
        localStorage.setItem(
          "scholara-x:student-session",
          JSON.stringify({
            email: email.trim() || "student@scholara-x.local",
            batchCode: batchCode.trim(),
            loggedInAt: new Date().toISOString(),
          })
        );
      }
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 p-6 text-white shadow-xl">
        <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-extrabold text-indigo-300 ring-1 ring-indigo-400/30">
          🔐 Student Portal
        </span>
        <h1 className="mt-3 text-2xl font-extrabold">Student Sign In</h1>
        <p className="mt-1 text-sm text-indigo-200">
          Access your academic metrics, subject mastery, and 72h catch-up timer.
        </p>
      </section>

      <form
        onSubmit={handleLogin}
        className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-lg"
      >
        <label className="block text-xs font-bold text-slate-300">
          Student Email
          <input
            type="email"
            required
            placeholder="student@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-slate-950 px-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
          />
        </label>

        <label className="block text-xs font-bold text-slate-300">
          Password
          <input
            type="password"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-slate-950 px-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
          />
        </label>

        <label className="block text-xs font-bold text-slate-300">
          Batch Code
          <input
            type="text"
            value={batchCode}
            onChange={(e) => setBatchCode(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-slate-950 px-3 font-mono text-sm text-indigo-300 focus:border-indigo-500 focus:outline-none"
          />
        </label>

        {error && (
          <p className="rounded-xl bg-rose-500/15 p-3 text-xs font-semibold text-rose-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="min-h-[48px] w-full rounded-2xl border-b-4 border-indigo-800 bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-sm font-extrabold text-white transition hover:brightness-110 active:translate-y-1 active:border-b-0 disabled:opacity-60"
        >
          {loading ? "Signing In..." : "Sign In to Dashboard →"}
        </button>

        <p className="text-center text-xs text-slate-400">
          New student?{" "}
          <Link href="/onboarding" className="font-bold text-indigo-400 hover:underline">
            Join with Invite Code
          </Link>
        </p>
      </form>
    </div>
  );
}
