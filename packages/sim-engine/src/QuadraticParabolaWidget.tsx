"use client";

import React, { useState } from "react";

export interface QuadraticState {
  a: number;
  b: number;
  c: number;
}

export interface QuadraticParabolaWidgetProps {
  initialState?: QuadraticState;
  onStateChange?: (state: QuadraticState) => void;
}

export function QuadraticParabolaWidget({
  initialState = { a: 1, b: -5, c: 6 },
  onStateChange,
}: QuadraticParabolaWidgetProps) {
  const [state, setState] = useState<QuadraticState>(initialState);

  const update = (patch: Partial<QuadraticState>) => {
    const next = { ...state, ...patch };
    setState(next);
    onStateChange?.(next);
  };

  const { a, b, c } = state;
  const discriminant = b * b - 4 * a * c;
  const vertexX = a !== 0 ? -b / (2 * a) : 0;
  const vertexY = a * vertexX * vertexX + b * vertexX + c;

  const roots: number[] = [];
  if (a !== 0 && discriminant > 0) {
    roots.push((-b - Math.sqrt(discriminant)) / (2 * a));
    roots.push((-b + Math.sqrt(discriminant)) / (2 * a));
  } else if (a !== 0 && discriminant === 0) {
    roots.push(-b / (2 * a));
  }

  const width = 360;
  const height = 240;
  const toSvgX = (x: number) => ((x + 6) / 12) * width;
  const toSvgY = (y: number) => height - ((y + 6) / 16) * height;

  const points: string[] = [];
  for (let x = -6; x <= 6; x += 0.25) {
    const y = a * x * x + b * x + c;
    if (y >= -8 && y <= 12) {
      points.push(`${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`);
    }
  }

  return (
    <div className="rounded-2xl border-2 border-slate-800 bg-slate-950 p-4 text-white shadow-lg">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
            Interactive Lab
          </span>
          <h3 className="text-base font-bold text-white">
            Quadratic Parabola &amp; Discriminant Explorer
          </h3>
        </div>
        <span
          className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
            discriminant > 0
              ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40"
              : discriminant === 0
                ? "bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/40"
                : "bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/40"
          }`}
        >
          D = {discriminant.toFixed(1)} •{" "}
          {discriminant > 0
            ? "2 Real Roots"
            : discriminant === 0
              ? "Equal Roots"
              : "No Real Roots"}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full rounded-xl border border-slate-800 bg-slate-900"
        role="img"
        aria-label="Parabola graph"
      >
        <defs>
          <pattern id="lab-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1e293b" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#lab-grid)" />
        {/* Axes */}
        <line x1={0} y1={toSvgY(0)} x2={width} y2={toSvgY(0)} stroke="#475569" strokeWidth={1.5} />
        <line x1={toSvgX(0)} y1={0} x2={toSvgX(0)} y2={height} stroke="#475569" strokeWidth={1.5} />
        {/* Parabola */}
        {points.length > 1 && (
          <polyline
            fill="none"
            stroke="#818cf8"
            strokeWidth={3}
            points={points.join(" ")}
          />
        )}
        {/* Roots */}
        {roots.map((r, idx) => (
          <circle key={idx} cx={toSvgX(r)} cy={toSvgY(0)} r={5.5} fill="#34d399" />
        ))}
        {/* Vertex */}
        <circle cx={toSvgX(vertexX)} cy={toSvgY(vertexY)} r={4.5} fill="#fbbf24" />
      </svg>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="flex flex-col rounded-xl bg-slate-900/90 p-2.5 text-xs font-semibold text-slate-300">
          <span className="font-mono text-indigo-300">a = {a}</span>
          <input
            type="range"
            min={-3}
            max={3}
            step={0.5}
            value={a}
            onChange={(e) => update({ a: Number(e.target.value) || 0.5 })}
            className="mt-1 h-11 accent-indigo-400"
          />
        </label>
        <label className="flex flex-col rounded-xl bg-slate-900/90 p-2.5 text-xs font-semibold text-slate-300">
          <span className="font-mono text-indigo-300">b = {b}</span>
          <input
            type="range"
            min={-8}
            max={8}
            step={1}
            value={b}
            onChange={(e) => update({ b: Number(e.target.value) })}
            className="mt-1 h-11 accent-indigo-400"
          />
        </label>
        <label className="flex flex-col rounded-xl bg-slate-900/90 p-2.5 text-xs font-semibold text-slate-300">
          <span className="font-mono text-indigo-300">c = {c}</span>
          <input
            type="range"
            min={-6}
            max={8}
            step={1}
            value={c}
            onChange={(e) => update({ c: Number(e.target.value) })}
            className="mt-1 h-11 accent-indigo-400"
          />
        </label>
      </div>
    </div>
  );
}
