"use client";

import React, { useState } from "react";
import { COLAB_SKUS, type ColabSku } from "@/data/colab-skus";
import { CheckoutDrawer } from "./CheckoutDrawer";

const SUBJECT_CHIPS = ["ALL", "041", "086", "087", "184", "006", "402"];

export function PrepCommandFeed() {
  const [subject, setSubject] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedSku, setSelectedSku] = useState<ColabSku | null>(null);

  const filtered = COLAB_SKUS.filter((s) => {
    const matchSubject = subject === "ALL" || s.subject_code === subject;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.subtitle.toLowerCase().includes(q);
    return matchSubject && matchSearch;
  });

  return (
    <div className="space-y-4">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-20 border-b border-[#CBD5E1] bg-[#F7F8FA]/95 py-2.5 backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-[6px] bg-[#0B0F17] px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-white">
              CO-LAB
            </span>
            <span className="rounded-[6px] border border-[#D97706] bg-[#FFFBEB] px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums text-[#D97706]">
              PRE-BOARD: 14D
            </span>
          </div>
          <input
            type="search"
            placeholder="Search drops..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-[6px] border border-[#CBD5E1] bg-white px-2.5 text-xs text-[#0B0F17] focus:border-[#1D4ED8] focus:outline-none sm:w-48"
          />
        </div>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {SUBJECT_CHIPS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSubject(c)}
              className={`rounded-[6px] border px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
                subject === c
                  ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                  : "border-[#CBD5E1] bg-white text-[#0B0F17]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </header>

      {/* Readiness Strip */}
      <section className="grid grid-cols-3 gap-2">
        <div className="rounded-[6px] border border-[#CBD5E1] bg-white p-2.5">
          <p className="font-mono text-[10px] uppercase text-slate-500">Ready %</p>
          <p className="font-mono text-lg font-bold tabular-nums text-[#15803D]">
            78%
          </p>
        </div>
        <div className="rounded-[6px] border border-[#CBD5E1] bg-white p-2.5">
          <p className="font-mono text-[10px] uppercase text-slate-500">Open Traps</p>
          <p className="font-mono text-lg font-bold tabular-nums text-[#DC2626]">
            4
          </p>
        </div>
        <div className="rounded-[6px] border border-[#CBD5E1] bg-white p-2.5">
          <p className="font-mono text-[10px] uppercase text-slate-500">72h Queued</p>
          <p className="font-mono text-lg font-bold tabular-nums text-[#D97706]">
            2
          </p>
        </div>
      </section>

      {/* Sachet Queue Cards */}
      <section className="space-y-2.5">
        {filtered.map((sku) => (
          <div
            key={sku.slug}
            className="flex flex-col justify-between gap-3 rounded-[6px] border border-[#CBD5E1] bg-white p-3.5 sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-[6px] border border-[#CBD5E1] bg-[#F7F8FA] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#0B0F17]">
                  {sku.subject_code} • {sku.sku_type}
                </span>
                {sku.min_pool_seats > 0 && (
                  <span className="font-mono text-[11px] font-bold tabular-nums text-[#D97706]">
                    {sku.min_pool_seats}-seat pool
                  </span>
                )}
              </div>
              <h2 className="mt-1 text-sm font-bold text-[#0B0F17]">{sku.title}</h2>
              <p className="text-xs text-slate-600">{sku.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedSku(sku)}
              className="min-h-[40px] shrink-0 rounded-[6px] bg-[#1D4ED8] px-4 py-2 font-mono text-xs font-bold tabular-nums text-white hover:bg-[#1E40AF]"
            >
              UNLOCK · {sku.price_label}
            </button>
          </div>
        ))}
      </section>

      <CheckoutDrawer sku={selectedSku} onClose={() => setSelectedSku(null)} />
    </div>
  );
}
