"use client";
import Link from "next/link";
import { useState } from "react";
import { LeafletCanvas } from "@/components/shared/LeafletCanvas";

export interface PlacePin {
  slug: string;
  title: string;
  category: string;
  lat: number;
  lon: number;
  summary: string;
  period: string;
}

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
  const pins = shown.map((p) => ({
    id: p.slug,
    lat: p.lat,
    lon: p.lon,
    label: p.title,
    color: "#7a2e12",
    active: p.slug === sel,
  }));

  return (
    <div>
      <label className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
        <span className="catalog-ref">Filter by type ({shown.length})</span>
        <select
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setSel(null);
          }}
          className="field w-full sm:w-auto sm:min-w-[15rem]"
        >
          <option value="all">All places ({places.length})</option>
          {CATS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1fr)_18.5rem] lg:grid-cols-[minmax(0,1fr)_22rem]">
        <LeafletCanvas
          label="Map of Zambia with historical places"
          center={[-13.5, 27.8]}
          zoom={6}
          pins={pins}
          focus={current ? { lat: current.lat, lon: current.lon, zoom: 8 } : null}
          onSelect={setSel}
        />
        <div className="index-card p-4" aria-live="polite">
          {current ? (
            <>
              <p className="catalog-ref">
                {current.category} &middot; {current.period}
              </p>
              <h3 className="mt-1 font-serif text-lg font-bold sm:text-xl">{current.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{current.summary}</p>
              <Link prefetch={false}
                href={`/historical-places/${current.slug}/`}
                className="btn btn-solid mt-3 w-full no-underline sm:w-auto"
              >
                Open full record &rarr;
              </Link>
            </>
          ) : (
            <p className="text-sm text-[var(--ink-soft)]">
              Tap or click any marker on the map to inspect its summary card and open its full archival record.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
