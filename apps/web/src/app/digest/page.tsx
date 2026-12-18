"use client";

import React, { useEffect, useState } from "react";

interface RemediationItem {
  moduleId: string;
  moduleTitle: string;
  questionId: string;
  prompt: string;
  misconceptionTag: string;
  dueAt: string;
}

export default function ParentDigestPage() {
  const [queue, setQueue] = useState<RemediationItem[]>([]);
  const [copied, setCopied] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("scholara-x:remediation-queue");
      if (raw) setQueue(JSON.parse(raw));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const whatsappText = [
    "*Scholara X — CBSE Class 10 Weekly Parent Digest*",
    "Batch: 2026–27 | Student: Demo Student",
    "Accuracy: 78% | Time-on-Task: 52 mins",
    `72-Hour Revision Queue: ${queue.length} item(s)`,
    ...queue.map((q) => `- ${q.moduleTitle}: ${q.misconceptionTag}`),
  ].join("\n");

  const cleanPhone = whatsappNumber.replace(/[^\d]/g, "");
  const whatsappUrl = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(whatsappText)}`
    : `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
            Scholara X • 1-Page Parent Progress Digest
          </p>
          <h1 className="text-xl font-bold text-slate-900">
            CBSE Class 10 (2026–27) — Weekly Summary
          </h1>
        </div>
        <div className="no-print flex flex-wrap items-center gap-2">
          <input
            type="tel"
            placeholder="Parent WhatsApp (+91...)"
            value={whatsappNumber}
            onChange={(e) => setWhatsappNumber(e.target.value)}
            className="h-11 rounded-lg border border-slate-300 px-3 text-xs text-slate-900"
          />
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            Send via WhatsApp
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] rounded-lg border border-emerald-600 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50"
          >
            {copied ? "Copied!" : "Copy Summary"}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[44px] rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Print 1-Page PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">Overall Accuracy</p>
          <p className="text-lg font-bold text-slate-900">78%</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">Time-on-Task</p>
          <p className="text-lg font-bold text-slate-900">52 min</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">Top Error Tag</p>
          <p className="text-lg font-bold text-amber-700">sign_error</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">72h Revision Items</p>
          <p className="text-lg font-bold text-indigo-700">{queue.length}</p>
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-sm font-bold text-slate-900">
          72-Hour Remediation Queue
        </h2>
        {queue.length === 0 ? (
          <p className="text-sm text-slate-600">
            No pending remediation items. Complete a module exam to populate
            missed topics here.
          </p>
        ) : (
          <ul className="space-y-2">
            {queue.map((item) => (
              <li
                key={`${item.moduleId}-${item.questionId}`}
                className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 text-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900">
                    {item.moduleTitle}
                  </span>
                  <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                    {item.misconceptionTag}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-700">{item.prompt}</p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Due by: {new Date(item.dueAt).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
