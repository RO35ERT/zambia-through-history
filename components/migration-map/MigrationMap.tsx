"use client";
import { useState } from "react";
import type { MigrationStep } from "@/lib/types";
import { AFRICA, ZAMBIA, AFRICA_VIEW, project, toPath, zoomView } from "@/lib/geo";

const STYLE: Record<string, string> = {
  documented: "#166534", traditional: "#b45309", approximate: "#78716c", disputed: "#b91c1c",
};

interface Props {
  steps: MigrationStep[];
  settlement: { lon: number; lat: number; label: string } | null;
}

/** Guided migration journey. The full ordered list below the map is the no-JavaScript alternative. */
export function MigrationMap({ steps, settlement }: Props) {
  const [i, setI] = useState(0);
  const total = steps.length + (settlement ? 1 : 0);
  const onSettlement = settlement && i === steps.length;
  const step = onSettlement ? null : steps[i];
  const centre = onSettlement ? settlement : step!;
  const v = onSettlement ? zoomView(AFRICA_VIEW, settlement.lon, settlement.lat, 7) : AFRICA_VIEW;
  const pts = steps.slice(0, Math.min(i, steps.length - 1) + 1);
  const line = pts.map((s) => project(v, s.lon, s.lat).join(",")).join(" ");

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_20rem]">
      <svg viewBox={`0 0 ${v.w} ${v.h}`} role="img" aria-label="Schematic map of Africa showing the migration route" className="w-full rounded border border-stone-300 bg-sky-50">
        <path d={toPath(v, AFRICA)} fill="#e7e0d0" stroke="#78716c" strokeWidth="1.5" />
        <path d={toPath(v, ZAMBIA)} fill="#fcd34d" fillOpacity={onSettlement ? 0.7 : 0.5} stroke="#92400e" strokeWidth="1.5" />
        {pts.length > 1 && <polyline points={line} fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="7 5" />}
        {steps.map((s, n) => {
          const [x, y] = project(v, s.lon, s.lat);
          const active = n === i;
          return (
            <g key={n} onClick={() => setI(n)} style={{ cursor: "pointer" }} opacity={n <= i ? 1 : 0.35}>
              <circle cx={x} cy={y} r={active ? 10 : 6} fill={STYLE[s.certainty]} stroke="white" strokeWidth="2" />
              <text x={x + 12} y={y + 4} fontSize="13" fill="#1c1917">{s.place}</text>
            </g>
          );
        })}
        {settlement && (() => {
          const [x, y] = project(v, settlement.lon, settlement.lat);
          return <g><circle cx={x} cy={y} r={onSettlement ? 10 : 6} fill="#1c1917" stroke="white" strokeWidth="2" /><text x={x + 12} y={y + 4} fontSize="13">{settlement.label}</text></g>;
        })()}
        <text x="10" y={v.h - 10} fontSize="11" fill="#57534e">Schematic outline; modern borders are not historical boundaries.</text>
        <desc>{`Centred on ${centre.lat}, ${centre.lon}`}</desc>
      </svg>

      <div className="rounded border border-stone-300 bg-white p-4" aria-live="polite">
        <p className="text-sm text-stone-600">Step {i + 1} of {total}</p>
        {step ? (
          <>
            <h3 className="font-serif text-xl font-bold">{step.title}</h3>
            <p className="text-sm"><strong>{step.place}</strong>, {step.period}</p>
            <p className="mt-1 text-sm"><span className="rounded px-1.5 py-0.5 text-white" style={{ background: STYLE[step.certainty] }}>{step.certainty}</span> <span className="text-stone-600">evidence: {step.evidence.replace(/-/g, " ")}</span></p>
            <p className="mt-2">{step.description}</p>
            <p className="mt-2 text-sm text-stone-600">Sources: {step.sources.join("; ")}</p>
          </>
        ) : (
          <>
            <h3 className="font-serif text-xl font-bold">Settlement in Zambia</h3>
            <p className="mt-2">{settlement!.label}</p>
          </>
        )}
        <div className="mt-4 flex gap-2">
          <button onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} className="rounded border border-stone-500 px-3 py-1 disabled:opacity-40">Previous</button>
          <button onClick={() => setI(Math.min(total - 1, i + 1))} disabled={i === total - 1} className="rounded bg-stone-900 px-3 py-1 text-white disabled:opacity-40">Next</button>
        </div>
      </div>
    </div>
  );
}
