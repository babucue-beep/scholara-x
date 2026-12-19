"use client";

import React, { useId, useState } from "react";

// ============================================================================
// 1. SIMPLE ENGLISH COPY MAP (Display labels only — DB keys stay untouched)
// ============================================================================
export const SIMPLE_COPY = {
  hubTitle: "Today's Study Plan",
  readinessLabel: "Exam Readiness (Done vs. Left)",
  syllabusTitle: "All 57 Chapters",
  plannerTitle: "School Exam Calendar",
  colabFeedTitle: "Quick Chapter Packs",
  debriefTitle: "Your Practice Result",
  rubricTitle: "Practice Questions & Board Answer Steps",
  rubricSteps: ["Given", "Formula", "Working", "Final Answer"] as const,
  mistakeMirrorTitle: "Why You Lost Marks",
  retryTitle: "Try Again in 3 Days",
  parentDigestTitle: "Friday Parent Report",
  snapCheckTitle: "Photo Check for Notebook Steps",
  errorTrapTitle: "Common Traps to Watch",
  splitSeatCta: "Share 1 Free Seat With a Friend",
  errorLabels: {
    sign_error: "Sign flip (+ / −)",
    unit_mismatch: "Wrong or missing unit",
    concept_gap: "Wrong rule or formula",
    calculation_slip: "Small math slip",
    incomplete_step: "Missing step",
  },
  buttonHints: {
    joinLiveClass: "Opens today’s video room & notes",
    startModuleExam: "10-minute check with step marks",
    addToRetry: "Saves this trap for Friday practice",
    shareFreeSeat: "Sends a friend-invite link on WhatsApp",
    downloadParentReport: "Saves a 1-page PDF for parents",
    payWithUpi: "Unlocks this chapter right away",
  },
} as const;

// ============================================================================
// 2. ACCESSIBLE HINT BUBBLE (Desktop hover/focus tooltip + mobile 1-line pill)
// ============================================================================
export interface ButtonHintBubbleProps {
  hint: string;
  children: React.ReactNode;
  className?: string;
}

export function ButtonHintBubble({
  hint,
  children,
  className = "",
}: ButtonHintBubbleProps) {
  const tooltipId = useId();
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`inline-flex flex-col items-stretch sm:items-start gap-1 ${className}`}
    >
      <div
        className="relative inline-flex"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-describedby={tooltipId}
      >
        {children}

        {/* Desktop hover/focus bubble */}
        <span
          id={tooltipId}
          role="tooltip"
          className={`pointer-events-none hidden sm:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 whitespace-nowrap rounded-md border border-slate-200 bg-slate-900 px-2.5 py-1 text-xs font-medium text-white shadow-sm transition-opacity duration-150 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        >
          {hint}
        </span>
      </div>

      {/* Mobile always-visible quiet hint line (no hover required) */}
      <span className="sm:hidden text-[11px] leading-tight text-slate-500">
        {hint}
      </span>
    </div>
  );
}

// ============================================================================
// 3. READY-TO-USE EXAMPLE (Drop anywhere in Scholara X or Co-Lab)
// ============================================================================
export function StartModuleExamButtonExample({
  onClick,
}: {
  onClick?: () => void;
}) {
  return (
    <ButtonHintBubble hint={SIMPLE_COPY.buttonHints.startModuleExam}>
      <button
        type="button"
        onClick={onClick}
        className="rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Start Module Exam
      </button>
    </ButtonHintBubble>
  );
}
