"use client";

import React, { useRef, useState } from "react";
import { ButtonHintBubble, SIMPLE_COPY } from "./SimpleCopyHint";
import type { SnapCheckResponse } from "@/app/api/rubric/snap-check/route";

interface SnapStepCheckerProps {
  moduleSlug: string;
  questionId: string;
  variant?: "dark" | "light";
}

export function SnapStepChecker({
  moduleSlug,
  questionId,
  variant = "dark",
}: SnapStepCheckerProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SnapCheckResponse | null>(null);
  const [queued, setQueued] = useState(false);

  const isLight = variant === "light";

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setError("Photo must be 2MB or smaller.");
      return;
    }

    setLoading(true);
    setError(null);
    setQueued(false);

    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const out = String(reader.result ?? "");
          resolve(out.split(",")[1] ?? "");
        };
        reader.onerror = () => reject(new Error("Failed to read photo"));
        reader.readAsDataURL(file);
      });

      const res = await fetch("/api/rubric/snap-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          module_slug: moduleSlug,
          question_id: questionId,
          imageBase64: base64,
          mimeType: file.type || "image/jpeg",
        }),
      });

      const data = (await res.json()) as SnapCheckResponse & { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Snap check failed");
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Snap check failed");
    } finally {
      setLoading(false);
    }
  };

  const handleQueueRetry = () => {
    if (!result) return;
    try {
      const key = "scholara-x:remediation-queue";
      const existing = JSON.parse(localStorage.getItem(key) ?? "[]");
      const firstMissed = result.step_results.find((s) => s.status !== "pass");
      existing.push({
        moduleId: moduleSlug,
        moduleTitle: moduleSlug,
        questionId,
        prompt: firstMissed?.plain_english_fix ?? "Review notebook steps",
        misconceptionTag: firstMissed?.error_tag ?? "concept_gap",
        dueAt: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
      });
      localStorage.setItem(key, JSON.stringify(existing));
      setQueued(true);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      className={
        isLight
          ? "rounded-[6px] border border-[#CBD5E1] bg-white p-4 text-[#0B0F17]"
          : "rounded-2xl border border-white/10 bg-slate-900/80 p-4 text-white"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span
            className={
              isLight
                ? "font-mono text-[11px] font-bold uppercase text-[#1D4ED8]"
                : "text-xs font-bold uppercase tracking-wider text-indigo-400"
            }
          >
            {SIMPLE_COPY.rubricTitle}
          </span>
          <h3 className="text-sm font-extrabold">Photo Check for Notebook Steps</h3>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        <ButtonHintBubble hint="Take a photo of your notebook steps">
          <button
            type="button"
            disabled={loading}
            onClick={() => inputRef.current?.click()}
            className={
              isLight
                ? "min-h-[42px] rounded-[6px] bg-[#1D4ED8] px-4 py-2 font-mono text-xs font-bold text-white hover:bg-[#1E40AF] disabled:opacity-60"
                : "min-h-[42px] rounded-xl bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-indigo-500 disabled:opacity-60"
            }
          >
            {loading ? "Checking Steps..." : "📷 Snap-a-Step"}
          </button>
        </ButtonHintBubble>
      </div>

      {error && (
        <p className="mt-3 rounded-lg bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-500">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span>
              Score:{" "}
              <span className="font-mono tabular-nums">
                {result.total_awarded} / {result.total_possible}
              </span>
            </span>
            {result.total_awarded < result.total_possible && (
              <button
                type="button"
                onClick={handleQueueRetry}
                className="rounded-lg bg-amber-500 px-3 py-1 text-xs font-extrabold text-slate-950"
              >
                {queued ? "✓ Saved to Try Again in 3 Days" : "Save to Try Again in 3 Days"}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {result.step_results.map((s) => {
              const badge =
                s.status === "pass"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600"
                  : s.status === "partial"
                    ? "border-amber-500/40 bg-amber-500/10 text-amber-600"
                    : "border-rose-500/40 bg-rose-500/10 text-rose-600";
              return (
                <div key={s.step} className={`rounded-xl border p-3 text-xs ${badge}`}>
                  <div className="flex items-center justify-between font-bold">
                    <span>{s.step}</span>
                    <span className="font-mono tabular-nums">
                      {s.mark_awarded}/{s.mark_possible}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px]">{s.plain_english_fix}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
