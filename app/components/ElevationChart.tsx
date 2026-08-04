"use client";

import { useMemo, useState } from "react";
import type { ProfilePoint } from "@/app/types";

const W = 320;
const H = 96;
const PAD_L = 34;
const PAD_R = 6;
const PAD_T = 12;
const PAD_B = 16;

/**
 * Compact elevation profile for one leg. Single series: area fill in a light
 * sky step, line in a darker step of the same hue, text in ink tokens,
 * recessive grid, crosshair hover with a mi/ft readout.
 */
export default function ElevationChart({
  profile,
}: {
  profile: ProfilePoint[];
}) {
  const [hover, setHover] = useState<ProfilePoint | null>(null);

  const model = useMemo(() => {
    if (profile.length < 2) return null;
    const maxMi = profile[profile.length - 1].mi || 1;
    const fts = profile.map((p) => p.ft);
    const rawMin = Math.min(...fts);
    const rawMax = Math.max(...fts);
    // nice bounds: pad 10% and round to 100s
    const pad = Math.max((rawMax - rawMin) * 0.1, 50);
    const minFt = Math.floor((rawMin - pad) / 100) * 100;
    const maxFt = Math.ceil((rawMax + pad) / 100) * 100;
    const x = (mi: number) =>
      PAD_L + ((W - PAD_L - PAD_R) * mi) / maxMi;
    const y = (ft: number) =>
      PAD_T + (H - PAD_T - PAD_B) * (1 - (ft - minFt) / (maxFt - minFt || 1));
    const line = profile
      .map((p, i) => `${i === 0 ? "M" : "L"}${x(p.mi).toFixed(1)},${y(p.ft).toFixed(1)}`)
      .join("");
    const area = `${line}L${x(maxMi).toFixed(1)},${H - PAD_B}L${PAD_L},${H - PAD_B}Z`;
    const peak = profile.reduce((a, b) => (b.ft > a.ft ? b : a));
    return { maxMi, minFt, maxFt, x, y, line, area, peak };
  }, [profile]);

  if (!model) return null;
  const { maxMi, minFt, maxFt, x, y, line, area, peak } = model;

  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const mi = ((e.clientX - rect.left) / rect.width) * (W / 1) ;
    const chartMi = ((mi - PAD_L) / (W - PAD_L - PAD_R)) * maxMi;
    if (chartMi < 0 || chartMi > maxMi) {
      setHover(null);
      return;
    }
    // nearest profile point
    let best = profile[0];
    for (const p of profile) {
      if (Math.abs(p.mi - chartMi) < Math.abs(best.mi - chartMi)) best = p;
    }
    setHover(best);
  }

  const gridFts = [minFt, (minFt + maxFt) / 2, maxFt];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full touch-none select-none"
      role="img"
      aria-label={`Elevation profile: ${minFt} to ${maxFt} feet over ${maxMi} miles`}
      onPointerMove={onMove}
      onPointerLeave={() => setHover(null)}
    >
      {/* recessive grid */}
      {gridFts.map((ft) => (
        <g key={ft}>
          <line
            x1={PAD_L}
            x2={W - PAD_R}
            y1={y(ft)}
            y2={y(ft)}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
          <text
            x={PAD_L - 4}
            y={y(ft) + 3}
            textAnchor="end"
            fontSize="8"
            fill="#94a3b8"
          >
            {ft >= 1000 ? `${(ft / 1000).toFixed(ft % 1000 === 0 ? 0 : 1)}k` : ft}
          </text>
        </g>
      ))}
      {/* x labels */}
      <text x={PAD_L} y={H - 4} fontSize="8" fill="#94a3b8">
        0 mi
      </text>
      <text x={W - PAD_R} y={H - 4} textAnchor="end" fontSize="8" fill="#94a3b8">
        {Math.round(maxMi)} mi
      </text>

      {/* area + line */}
      <path d={area} fill="#0ea5e9" fillOpacity="0.14" />
      <path d={line} fill="none" stroke="#0369a1" strokeWidth="1.5" />

      {/* selective direct label: the peak */}
      <circle cx={x(peak.mi)} cy={y(peak.ft)} r="2.5" fill="#0369a1" />
      <text
        x={Math.min(Math.max(x(peak.mi), PAD_L + 22), W - PAD_R - 22)}
        y={Math.max(y(peak.ft) - 5, 9)}
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="600"
        fill="#475569"
      >
        {peak.ft.toLocaleString()} ft
      </text>

      {/* crosshair hover */}
      {hover && (
        <g>
          <line
            x1={x(hover.mi)}
            x2={x(hover.mi)}
            y1={PAD_T}
            y2={H - PAD_B}
            stroke="#64748b"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <circle cx={x(hover.mi)} cy={y(hover.ft)} r="3" fill="#0369a1" stroke="#fff" strokeWidth="1.5" />
          <text
            x={W - PAD_R}
            y={10}
            textAnchor="end"
            fontSize="9"
            fontWeight="600"
            fill="#334155"
          >
            mi {hover.mi.toFixed(0)} · {hover.ft.toLocaleString()} ft
          </text>
        </g>
      )}
    </svg>
  );
}
