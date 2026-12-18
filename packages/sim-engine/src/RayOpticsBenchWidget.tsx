"use client";

import React, { useState } from "react";

export interface RayOpticsState {
  elementType: "concave_mirror" | "convex_mirror";
  focalLength: number;
  objectDistance: number;
}

export interface RayOpticsBenchWidgetProps {
  initialState?: RayOpticsState;
  onStateChange?: (state: RayOpticsState) => void;
}

export function RayOpticsBenchWidget({
  initialState = {
    elementType: "concave_mirror",
    focalLength: 15,
    objectDistance: 30,
  },
  onStateChange,
}: RayOpticsBenchWidgetProps) {
  const [state, setState] = useState<RayOpticsState>(initialState);

  const update = (patch: Partial<RayOpticsState>) => {
    const next = { ...state, ...patch };
    setState(next);
    onStateChange?.(next);
  };

  const f =
    state.elementType === "concave_mirror"
      ? -state.focalLength
      : state.focalLength;
  const u = -state.objectDistance;
  const denom = 1 / f - 1 / u;
  const v = Math.abs(denom) < 1e-6 ? Infinity : 1 / denom;
  const m = Number.isFinite(v) ? -v / u : Infinity;

  const width = 360;
  const height = 220;
  const poleX = 270;
  const axisY = 110;
  const scale = 3.2;

  const objX = poleX + u * scale;
  const objTopY = axisY - 36;
  const focusX = poleX + f * scale;
  const imgX = Number.isFinite(v) ? poleX + v * scale : poleX - 200;
  const imgTopY = Number.isFinite(m) ? axisY - 36 * m : axisY;

  return (
    <div className="rounded-2xl border-2 border-slate-800 bg-slate-950 p-4 text-white shadow-lg">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
            Optics Lab
          </span>
          <h3 className="text-base font-bold text-white">
            Ray Diagram &amp; Focal Length Bench
          </h3>
        </div>
        <span className="rounded-full bg-cyan-500/20 px-3 py-1 font-mono text-xs font-bold text-cyan-300 ring-1 ring-cyan-400/40">
          v = {Number.isFinite(v) ? `${v.toFixed(1)} cm` : "∞"} • m ={" "}
          {Number.isFinite(m) ? m.toFixed(2) : "∞"}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full rounded-xl border border-slate-800 bg-slate-900"
        role="img"
        aria-label="Spherical mirror ray diagram"
      >
        <defs>
          <pattern id="optics-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1e293b" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#optics-grid)" />
        <line x1={10} y1={axisY} x2={width - 10} y2={axisY} stroke="#475569" strokeDasharray="4 3" />
        <path
          d={
            state.elementType === "concave_mirror"
              ? `M ${poleX - 10} 30 Q ${poleX + 10} ${axisY} ${poleX - 10} 190`
              : `M ${poleX + 10} 30 Q ${poleX - 10} ${axisY} ${poleX + 10} 190`
          }
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={3}
        />
        <circle cx={focusX} cy={axisY} r={4} fill="#f43f5e" />
        <text x={focusX - 4} y={axisY + 14} fontSize={10} fill="#fda4af">
          F
        </text>
        <line x1={objX} y1={axisY} x2={objX} y2={objTopY} stroke="#38bdf8" strokeWidth={3} />
        <line x1={objX} y1={objTopY} x2={poleX} y2={objTopY} stroke="#fbbf24" strokeWidth={1.75} />
        <line x1={poleX} y1={objTopY} x2={focusX} y2={axisY} stroke="#fbbf24" strokeWidth={1.75} />
        {Number.isFinite(v) && imgX > 10 && imgX < width - 10 && (
          <line
            x1={imgX}
            y1={axisY}
            x2={imgX}
            y2={Math.max(15, Math.min(height - 15, imgTopY))}
            stroke="#34d399"
            strokeWidth={2.5}
            strokeDasharray={v > 0 ? "4 2" : undefined}
          />
        )}
      </svg>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="flex flex-col rounded-xl bg-slate-900/90 p-2.5 text-xs font-semibold text-slate-300">
          <span>Mirror Type</span>
          <select
            value={state.elementType}
            onChange={(e) =>
              update({
                elementType: e.target.value as RayOpticsState["elementType"],
              })
            }
            className="mt-1 h-11 rounded-lg border border-slate-700 bg-slate-800 px-2 text-sm text-white"
          >
            <option value="concave_mirror">Concave Mirror</option>
            <option value="convex_mirror">Convex Mirror</option>
          </select>
        </label>
        <label className="flex flex-col rounded-xl bg-slate-900/90 p-2.5 text-xs font-semibold text-slate-300">
          <span className="font-mono text-cyan-300">|f| = {state.focalLength} cm</span>
          <input
            type="range"
            min={5}
            max={30}
            step={1}
            value={state.focalLength}
            onChange={(e) => update({ focalLength: Number(e.target.value) })}
            className="mt-1 h-11 accent-cyan-400"
          />
        </label>
        <label className="flex flex-col rounded-xl bg-slate-900/90 p-2.5 text-xs font-semibold text-slate-300">
          <span className="font-mono text-cyan-300">|u| = {state.objectDistance} cm</span>
          <input
            type="range"
            min={5}
            max={60}
            step={1}
            value={state.objectDistance}
            onChange={(e) => update({ objectDistance: Number(e.target.value) })}
            className="mt-1 h-11 accent-cyan-400"
          />
        </label>
      </div>
    </div>
  );
}
