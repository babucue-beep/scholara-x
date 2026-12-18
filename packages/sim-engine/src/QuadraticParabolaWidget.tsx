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

  // SVG coordinate mapping: x in [-6, 6], y in [-6, 10]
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
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-slate-900">
          Quadratic Parabola &amp; Discriminant Explorer
        </h3>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
          Δ = {discriminant.toFixed(2)}{" "}
          {discriminant > 0
            ? "(2 Real Roots)"
            : discriminant === 0
              ? "(Equal Roots)"
              : "(No Real Roots)"}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full rounded-lg border border-slate-100 bg-slate-50"
        role="img"
        aria-label="Parabola graph"
      >
        {/* Axes */}
        <line
          x1={0}
          y1={toSvgY(0)}
          x2={width}
          y2={toSvgY(0)}
          stroke="#94a3b8"
          strokeWidth={1}
        />
        <line
          x1={toSvgX(0)}
          y1={0}
          x2={toSvgX(0)}
          y2={height}
          stroke="#94a3b8"
          strokeWidth={1}
        />
        {/* Parabola */}
        {points.length > 1 && (
          <polyline
            fill="none"
            stroke="#4f46e5"
            strokeWidth={2.5}
            points={points.join(" ")}
          />
        )}
        {/* Roots */}
        {roots.map((r, idx) => (
          <circle
            key={idx}
            cx={toSvgX(r)}
            cy={toSvgY(0)}
            r={5}
            fill="#10b981"
          />
        ))}
        {/* Vertex */}
        <circle
          cx={toSvgX(vertexX)}
          cy={toSvgY(vertexY)}
          r={4}
          fill="#f59e0b"
        />
      </svg>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="flex flex-col text-xs font-medium text-slate-700">
          <span>a = {a}</span>
          <input
            type="range"
            min={-3}
            max={3}
            step={0.5}
            value={a}
            onChange={(e) => update({ a: Number(e.target.value) || 0.5 })}
            className="mt-1 h-11 accent-indigo-600"
          />
        </label>
        <label className="flex flex-col text-xs font-medium text-slate-700">
          <span>b = {b}</span>
          <input
            type="range"
            min={-8}
            max={8}
            step={1}
            value={b}
            onChange={(e) => update({ b: Number(e.target.value) })}
            className="mt-1 h-11 accent-indigo-600"
          />
        </label>
        <label className="flex flex-col text-xs font-medium text-slate-700">
          <span>c = {c}</span>
          <input
            type="range"
            min={-6}
            max={8}
            step={1}
            value={c}
            onChange={(e) => update({ c: Number(e.target.value) })}
            className="mt-1 h-11 accent-indigo-600"
          />
        </label>
      </div>
    </div>
  );
}
