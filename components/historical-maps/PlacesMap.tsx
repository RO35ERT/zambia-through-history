"use client";
import Link from "next/link";
import { useState } from "react";
import { ZAMBIA, ZAMBIA_VIEW, project, toPath } from "@/lib/geo";

export interface PlacePin { slug: string; title: string; category: string; lat: number; lon: number; summary: string; period: string }
const CATS = ["archaeological", "settlement", "cultural", "natural", "colonial", "monument", "institution"];

export function PlacesMap({ places }: { places: PlacePin[] }) {
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState<string | null>(null);
  const shown = places.filter((p) => filter === "all" || p.category === filter);
  const current = places.find((p) => p.slug === sel && shown.includes(p));
  const v = ZAMBIA_VIEW;
  return (
    <div>
      <label className="block">
        <span className="font-semibold">Filter by type </span>
        <select value={filter} onChange={(e) => { setFilter(e.target.value); setSel(null); }} className="rounded border border-stone-400 bg-white px-2 py-1">
          <option value="all">All places</option>
          {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_20rem]">
        <svg viewBox={`0 0 ${v.w} ${v.h}`} role="img" aria-label="Schematic map of Zambia with historical places" className="w-full rounded border border-stone-300 bg-sky-50">
          <path d={toPath(v, ZAMBIA)} fill="#e7e0d0" stroke="#78716c" strokeWidth="2" />
          {shown.map((p) => {
            const [x, y] = project(v, p.lon, p.lat);
            const active = p.slug === sel;
            return (
              <g key={p.slug} tabIndex={0} role="button" aria-label={p.title} onClick={() => setSel(p.slug)} onKeyDown={(e) => e.key === "Enter" && setSel(p.slug)} style={{ cursor: "pointer" }}>
                <circle cx={x} cy={y} r={active ? 11 : 8} fill="#b45309" stroke="white" strokeWidth="2" />
                <text x={x + 12} y={y + 4} fontSize="14">{p.title}</text>
              </g>
            );
          })}
          <text x="8" y={v.h - 8} fontSize="11" fill="#57534e">Schematic outline and approximate positions; not a survey map.</text>
        </svg>
        <div className="rounded border border-stone-300 bg-white p-4" aria-live="polite">
          {current ? (
            <>
              <h3 className="font-serif text-xl font-bold">{current.title}</h3>
              <p className="text-sm text-stone-600">{current.category}; {current.period}</p>
              <p className="mt-2">{current.summary}</p>
              <Link href={`/historical-places/${current.slug}/`} className="mt-3 inline-block underline">Open full profile</Link>
            </>
          ) : <p>Select a marker to see a summary.</p>}
        </div>
      </div>
    </div>
  );
}
