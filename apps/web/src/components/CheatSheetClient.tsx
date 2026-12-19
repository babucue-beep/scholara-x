"use client";

import React from "react";
import Link from "next/link";
import { ButtonHintBubble, SIMPLE_COPY } from "./SimpleCopyHint";
import type { CheatSheetContent } from "@/lib/cheat-sheet-data";

interface CheatSheetClientProps {
  slug: string;
  subject: string;
  chapter: number;
  title: string;
  marks: number;
  blueprint: string;
  content: CheatSheetContent | null;
}

export function CheatSheetClient({
  slug,
  subject,
  chapter,
  title,
  marks,
  blueprint,
  content,
}: CheatSheetClientProps) {
  return (
    <div className="min-h-screen bg-white text-[#0B0F17]">
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 10mm; }
        }
      `}</style>

      {/* On-screen toolbar */}
      <div className="print:hidden mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 border-b border-[#CBD5E1] bg-[#F7F8FA] px-4 py-3">
        <Link
          href={`/modules/${slug}`}
          className="text-xs font-bold text-[#1D4ED8] hover:underline"
        >
          ← Back to Chapter
        </Link>
        <ButtonHintBubble hint="Saves a 1-page A4 sheet for revision">
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[40px] rounded-[6px] bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white hover:bg-[#1E40AF]"
          >
            Print / Save as PDF
          </button>
        </ButtonHintBubble>
      </div>

      {/* 1-Page A4 Sheet */}
      <article className="mx-auto max-w-4xl bg-white p-4 text-[#0B0F17] print:max-h-[277mm] print:overflow-hidden print:p-0">
        {/* Header Strip */}
        <header className="flex flex-wrap items-center justify-between gap-2 border border-[#CBD5E1] p-3">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase text-[#475569]">
              {subject} • Ch {chapter} • {blueprint} • {marks} Marks
            </p>
            <h1 className="text-lg font-extrabold text-[#0B0F17]">{title}</h1>
          </div>
          <div className="border border-[#CBD5E1] px-2.5 py-1 text-right font-mono text-[10px]">
            <p className="font-bold text-[#0B0F17]">Open 10-Min Chapter Test</p>
            <p className="text-[#475569]">/exam/{slug}</p>
          </div>
        </header>

        {/* 2-Column Body */}
        {content ? (
          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
            {/* Left Column */}
            <div className="space-y-3">
              <section className="break-inside-avoid border border-[#CBD5E1] p-3">
                <h2 className="font-mono text-xs font-bold uppercase text-[#0B0F17]">
                  Must-Know Rules &amp; Formulas
                </h2>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[#0B0F17]">
                  {content.rules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </section>

              <section className="break-inside-avoid border border-[#CBD5E1] p-3">
                <h2 className="font-mono text-xs font-bold uppercase text-[#0B0F17]">
                  4 Steps to Full Marks
                </h2>
                <p className="mt-1.5 font-mono text-xs font-bold text-[#0B0F17]">
                  {SIMPLE_COPY.rubricSteps.join(" → ")}
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11px] text-[#475569]">
                  {content.presentationCues.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Right Column */}
            <div className="space-y-3">
              <section className="break-inside-avoid border border-[#CBD5E1] p-3">
                <h2 className="font-mono text-xs font-bold uppercase text-[#0B0F17]">
                  Top 3 Traps (Why Marks Are Lost)
                </h2>
                <ul className="mt-2 space-y-1.5 text-xs">
                  {content.traps.map((t) => (
                    <li key={t.label} className="border-b border-[#E2E8F0] pb-1 last:border-b-0">
                      <span className="font-mono font-bold text-[#0B0F17]">
                        {t.label}:
                      </span>{" "}
                      <span className="text-[#475569]">{t.fix}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="break-inside-avoid border border-[#CBD5E1] p-3">
                <h2 className="font-mono text-xs font-bold uppercase text-[#0B0F17]">
                  2-Minute Self-Check
                </h2>
                <p className="mt-1.5 text-xs text-[#0B0F17]">{content.selfCheck.q2m}</p>
                <p className="mt-1 text-xs text-[#0B0F17]">{content.selfCheck.q3m}</p>
                <p className="mt-2 border border-[#CBD5E1] p-1.5 font-mono text-[10px] text-[#475569]">
                  Ans: {content.selfCheck.answers}
                </p>
              </section>
            </div>
          </div>
        ) : (
          <div className="mt-3 border border-[#CBD5E1] p-6 text-center text-xs text-[#475569]">
            Content coming soon for this chapter.
          </div>
        )}

        {/* Footer Strip */}
        <footer className="mt-3 grid grid-cols-1 gap-3 border border-[#CBD5E1] p-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <p className="font-mono text-[11px] font-bold uppercase text-[#475569]">
              {SIMPLE_COPY.retryTitle} — Notes
            </p>
            <div className="mt-2 space-y-3">
              <div className="border-b border-[#CBD5E1]" />
              <div className="border-b border-[#CBD5E1]" />
              <div className="border-b border-[#CBD5E1]" />
            </div>
          </div>
          <div className="flex items-end justify-end font-mono text-[11px] text-[#475569]">
            Co-Lab / Scholara X • SCHOLARA27
          </div>
        </footer>
      </article>
    </div>
  );
}
