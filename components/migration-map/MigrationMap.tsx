"use client";
import { useState } from "react";
import type { MigrationStep } from "@/lib/types";
import { LeafletCanvas } from "@/components/shared/LeafletCanvas";
import { resolveSourceLink } from "@/lib/source-links";

const COLOR: Record<string, string> = {
  documented: "#2f5d2f",
  traditional: "#b4561a",
  approximate: "#6b6358",
  disputed: "#9b1c1c",
};

interface Props {
  steps: MigrationStep[];
  settlement: { lon: number; lat: number; label: string } | null;
}

/** Guided migration journey on a responsive Leaflet map. */
export function MigrationMap({ steps, settlement }: Props) {
  const [i, setI] = useState(0);
  const total = steps.length + (settlement ? 1 : 0);
  const onSettlement = !!settlement && i === steps.length;
  const step = onSettlement ? null : steps[i];
  const shown = steps.slice(0, Math.min(i, steps.length - 1) + 1);
  const pins = steps.map((s, n) => ({
    id: String(n),
    lat: s.lat,
    lon: s.lon,
    label: s.place,
    color: COLOR[s.certainty],
    active: n === i,
  }));
  if (settlement) {
    pins.push({
      id: "settle",
      lat: settlement.lat,
      lon: settlement.lon,
      label: settlement.label,
      color: "#1a1612",
      active: onSettlement,
    });
  }
  const focus = onSettlement
    ? { lat: settlement!.lat, lon: settlement!.lon, zoom: 6 }
    : { lat: step!.lat, lon: step!.lon, zoom: i === 0 ? 4 : 5 };

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_19rem] lg:grid-cols-[minmax(0,1fr)_22rem]">
      <LeafletCanvas
        label="Map of Africa showing the migration route"
        center={[-5, 25]}
        zoom={4}
        pins={pins}
        line={shown.map((s) => [s.lat, s.lon])}
        focus={focus}
        onSelect={(id) => setI(id === "settle" ? steps.length : Number(id))}
      />
      <div className="index-card flex flex-col justify-between p-4" aria-live="polite">
        <div>
          <p className="catalog-ref">
            Step {i + 1} / {total}
          </p>
          {step ? (
            <>
              <h3 className="mt-1 font-serif text-lg font-bold sm:text-xl">{step.title}</h3>
              <p className="text-sm">
                <strong>{step.place}</strong> &middot; {step.period}
              </p>
              <p className="mt-2 flex flex-wrap items-center gap-1.5 text-sm">
                <span
                  className="stamp"
                  style={{ color: COLOR[step.certainty], borderColor: COLOR[step.certainty] }}
                >
                  {step.certainty}
                </span>
                <span className="catalog-ref">evidence: {step.evidence.replace(/-/g, " ")}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed">{step.description}</p>
              {step.sources.length > 0 && (
                <div className="mt-2.5 border-t border-dotted border-[var(--rule)] pt-2 text-xs">
                  <span className="catalog-ref block text-[10px]">Verify step sources:</span>
                  <ul className="mt-1 space-y-1">
                    {step.sources.map((src) => {
                      const r = resolveSourceLink(src);
                      return (
                        <li key={src}>
                          <a
                            href={r.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="italic underline hover:text-[var(--rust)]"
                          >
                            {r.text} &nearr;
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </>
          ) : (
            <>
              <h3 className="mt-1 font-serif text-lg font-bold sm:text-xl">Settlement in Zambia</h3>
              <p className="mt-2 text-sm leading-relaxed">{settlement!.label}</p>
            </>
          )}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button className="btn w-full" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>
            &larr; Previous
          </button>
          <button
            className="btn btn-solid w-full"
            onClick={() => setI(Math.min(total - 1, i + 1))}
            disabled={i === total - 1}
          >
            Next &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
