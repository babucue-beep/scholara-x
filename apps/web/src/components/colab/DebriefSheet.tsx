"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { ColabSku } from "@/data/colab-skus";

export function DebriefSheet({ sku }: { sku: ColabSku }) {
  const [earnedSteps, setEarnedSteps] = useState(3);
  const [errorTag, setErrorTag] = useState<string | null>(null);
  const [splitCode, setSplitCode] = useState<string>("CL-2027");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`colab:debrief:${sku.slug}`);
      if (raw) {
        const d = JSON.parse(raw);
        if (typeof d.earnedSteps === "number") setEarnedSteps(d.earnedSteps);
        if (d.errorTag) setErrorTag(d.errorTag);
      }
      const entRaw = localStorage.getItem(`colab:entitlement:${sku.slug}`);
      if (entRaw) {
        const ent = JSON.parse(entRaw);
        if (ent.splitCode) setSplitCode(ent.splitCode);
      }
    } catch {
      // Ignore storage errors
    }
  }, [sku.slug]);

  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://scholara-x-g61v.vercel.app";
  const shareText = encodeURIComponent(
    `Claim your free 2-for-1 Co-Lab CBSE Class 10 seat (${sku.title}): ${origin}/colab/split/${splitCode}`
  );

  return (
    <div className="space-y-4">
      <div className="rounded-[6px] border border-[#CBD5E1] bg-white p-4">
        <span className="font-mono text-[11px] font-bold uppercase text-[#15803D]">
          YOUR PRACTICE RESULT • {sku.subject_code}
        </span>
        <h1 className="mt-1 text-lg font-bold text-[#0B0F17]">{sku.title}</h1>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-[6px] border border-[#15803D]/30 bg-[#F0FDF4] p-3">
            <p className="font-mono text-[10px] uppercase text-[#15803D]">
              Marks Recovered
            </p>
            <p className="font-mono text-xl font-bold tabular-nums text-[#15803D]">
              {earnedSteps}/4 steps
            </p>
          </div>
          <div className="rounded-[6px] border border-[#DC2626]/30 bg-[#FEF2F2] p-3">
            <p className="font-mono text-[10px] uppercase text-[#DC2626]">
              Top Error Tag
            </p>
            <p className="font-mono text-sm font-bold text-[#DC2626]">
              {errorTag ?? "none"}
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-[6px] border border-[#D97706] bg-[#FFFBEB] px-2.5 py-1 font-mono text-xs font-bold text-[#D97706]">
            72h Retry: Scheduled
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Link
          href="/colab"
          className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-[6px] bg-[#1D4ED8] px-4 py-2.5 font-mono text-sm font-bold text-white hover:bg-[#1E40AF]"
        >
          NEXT DRILL →
        </Link>
        <a
          href={`https://wa.me/?text=${shareText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center justify-center rounded-[6px] border border-[#15803D] bg-[#F0FDF4] px-4 py-2.5 font-mono text-xs font-bold text-[#15803D]"
        >
          Share 1 Free Seat With a Friend
        </a>
      </div>

      <footer className="border-t border-[#CBD5E1] pt-3 text-center text-xs text-slate-600">
        Full-year 30-seat mentor track:{" "}
        <Link href="/" className="font-bold text-[#1D4ED8] hover:underline">
          Scholara X →
        </Link>
      </footer>
    </div>
  );
}
