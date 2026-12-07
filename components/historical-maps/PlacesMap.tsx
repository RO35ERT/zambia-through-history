"use client";
import Link from "next/link";
import { useState } from "react";
import { LeafletCanvas } from "@/components/shared/LeafletCanvas";

export interface PlacePin { slug: string; title: string; category: string; lat: number; lon: number; summary: string; period: string }
const CATS = [
  "archaeological",
  "settlement",
  "cultural",
  "natural",
  "colonial",
  "monument",
  "institution",
  "industrial",
  "infrastructure",
  "political",
  "town",
];

export function PlacesMap({ places }: { places: PlacePin[] }) {
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState<string | null>(null);
  const shown = places.filter((p) => filter === "all" || p.category === filter);
  const current = shown.find((p) => p.slug === sel);
  const pins = shown.map((p) => ({ id: p.slug, lat: p.lat, lon: p.lon, label: p.title, color: "#7a2e12", active: p.slug === sel }));
  return (
    <div>
      <label className="block">
        <span className="catalog-ref">Filter by type </span>
        <select value={filter} onChange={(e) => { setFilter(e.target.value); setSel(null); }} className="field">
          <option value="all">All places</option>
          {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_21rem]">
        <LeafletCanvas label="Map of Zambia with historical places" center={[-13.5, 27.8]} zoom={6} pins={pins}
          focus={current ? { lat: current.lat, lon: current.lon, zoom: 8 } : null} onSelect={setSel} />
        <div className="index-card p-4" aria-live="polite">
          {current ? (
            <>
              <p className="catalog-ref">{current.category} &middot; {current.period}</p>
              <h3 className="mt-1 font-serif text-xl font-bold">{current.title}</h3>
              <p className="mt-2">{current.summary}</p>
              <Link href={`/historical-places/${current.slug}/`} className="mt-3 inline-block underline">Open full record &rarr;</Link>
            </>
          ) : <p>Select a marker to see its record card.</p>}
        </div>
      </div>
    </div>
  );
}
