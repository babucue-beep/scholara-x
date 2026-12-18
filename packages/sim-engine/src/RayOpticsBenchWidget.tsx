"use client";

import React, { useState } from "react";

export interface RayOpticsState {
  elementType: "concave_mirror" | "convex_mirror";
  focalLength: number; // cm (positive magnitude)
  objectDistance: number; // cm (positive magnitude in front of mirror)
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

  // Sign convention: u = -objectDistance, f = -focalLength (concave) or +focalLength (convex)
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
  const scale = 3.2; // px per cm

  const objX = poleX + u * scale;
  const objTopY = axisY - 36;
  const focusX = poleX + f * scale;
  const imgX = Number.isFinite(v) ? poleX + v * scale : poleX - 200;
  const imgTopY = Number.isFinite(m) ? axisY - 36 * m : axisY;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-slate-900">
          Ray Diagram &amp; Focal Length Bench
        </h3>
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
          v = {Number.isFinite(v) ? `${v.toFixed(1)} cm` : "∞"} | m ={" "}
          {Number.isFinite(m) ? m.toFixed(2) : "∞"}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full rounded-lg border border-slate-100 bg-slate-50"
        role="img"
        aria-label="Spherical mirror ray diagram"
      >
        {/* Principal Axis */}
        <line
          x1={10}
          y1={axisY}
          x2={width - 10}
          y2={axisY}
          stroke="#64748b"
          strokeDasharray="4 3"
        />
        {/* Mirror */}
        <path
          d={
            state.elementType === "concave_mirror"
              ? `M ${poleX - 10} 30 Q ${poleX + 10} ${axisY} ${poleX - 10} 190`
              : `M ${poleX + 10} 30 Q ${poleX - 10} ${axisY} ${poleX + 10} 190`
          }
          fill="none"
          stroke="#0f172a"
          strokeWidth={3}
        />
        {/* Focus F */}
        <circle cx={focusX} cy={axisY} r={3.5} fill="#ef4444" />
        <text x={focusX - 4} y={axisY + 14} fontSize={10} fill="#ef4444">
          F
        </text>
        {/* Object */}
        <line
          x1={objX}
          y1={axisY}
          x2={objX}
          y2={objTopY}
          stroke="#2563eb"
          strokeWidth={3}
        />
        {/* Parallel Ray */}
        <line
          x1={objX}
          y1={objTopY}
          x2={poleX}
          y2={objTopY}
          stroke="#f59e0b"
          strokeWidth={1.5}
        />
        <line
          x1={poleX}
          y1={objTopY}
          x2={focusX}
          y2={axisY}
          stroke="#f59e0b"
          strokeWidth={1.5}
        />
        {/* Image */}
        {Number.isFinite(v) && imgX > 10 && imgX < width - 10 && (
          <line
            x1={imgX}
            y1={axisY}
            x2={imgX}
            y2={Math.max(15, Math.min(height - 15, imgTopY))}
            stroke="#10b981"
            strokeWidth={2.5}
            strokeDasharray={v > 0 ? "4 2" : undefined}
          />
        )}
      </svg>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="flex flex-col text-xs font-medium text-slate-700">
          <span>Mirror Type</span>
          <select
            value={state.elementType}
            onChange={(e) =>
              update({
                elementType: e.target.value as RayOpticsState["elementType"],
              })
            }
            className="mt-1 h-11 rounded-md border border-slate-300 bg-white px-2 text-sm"
          >
            <option value="concave_mirror">Concave Mirror</option>
            <option value="convex_mirror">Convex Mirror</option>
          </select>
        </label>
        <label className="flex flex-col text-xs font-medium text-slate-700">
          <span>Focal Length |f| = {state.focalLength} cm</span>
          <input
            type="range"
            min={5}
            max={30}
            step={1}
            value={state.focalLength}
            onChange={(e) => update({ focalLength: Number(e.target.value) })}
            className="mt-1 h-11 accent-amber-600"
          />
        </label>
        <label className="flex flex-col text-xs font-medium text-slate-700">
          <span>Object Distance |u| = {state.objectDistance} cm</span>
          <input
            type="range"
            min={5}
            max={60}
            step={1}
            value={state.objectDistance}
            onChange={(e) =>
              update({ objectDistance: Number(e.target.value) })
            }
            className="mt-1 h-11 accent-blue-600"
          />
        </label>
      </div>
    </div>
  );
}
