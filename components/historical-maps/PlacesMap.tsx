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
  periodLabel?: string;
  href?: string;
  color?: string;
}

const CAT_LABELS: Record<string, string> = {
  ceremony: "Traditional ceremony",
  royal: "Paramount & Senior Chiefs",
};

function formatCategory(cat: string): string {
  return CAT_LABELS[cat] ?? cat.charAt(0).toUpperCase() + cat.slice(1);
}

const CATS = [
  "royal",
  "ceremony",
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

export function PlacesMap({
  places,
  mode = "places",
}: {
  places: PlacePin[];
  mode?: "places" | "ceremonies" | "royal";
}) {
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState<string | null>(null);
  const shown =
    mode !== "places"
      ? places
      : places.filter((p) => filter === "all" || p.category === filter);
  const current = shown.find((p) => p.slug === sel);
  const pins = shown.map((p) => ({
    id: p.slug,
    lat: p.lat,
    lon: p.lon,
    label: p.title,
    color:
      p.color ??
      (p.category === "ceremony"
        ? "#2f5d2f"
        : p.category === "royal"
          ? "#b45309"
          : "#7a2e12"),
    active: p.slug === sel,
  }));

  const availableCats = CATS.filter((c) => places.some((p) => p.category === c));

  return (
    <div>
      {mode === "places" ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <label className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <span className="catalog-ref">Filter by type ({shown.length})</span>
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setSel(null);
              }}
              className="field w-full sm:w-auto sm:min-w-[16rem]"
            >
              <option value="all">All places, ceremonies &amp; royal seats ({places.length})</option>
              {availableCats.map((c) => {
                const count = places.filter((p) => p.category === c).length;
                return (
                  <option key={c} value={c}>
                    {formatCategory(c)} ({count})
                  </option>
                );
              })}
            </select>
          </label>
          <div className="catalog-ref flex flex-wrap items-center gap-3 text-[10px]">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--rust)]" aria-hidden="true" />
              Heritage sites
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#2f5d2f]" aria-hidden="true" />
              Traditional ceremonies
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#b45309]" aria-hidden="true" />
              Paramount &amp; Senior Chiefs
            </span>
          </div>
        </div>
      ) : mode === "royal" ? (
        <p className="catalog-ref">
          Showing {places.length} Paramount &amp; Senior Chief royal establishments across all 10 provinces &middot; select any pin to inspect its seat and community
        </p>
      ) : (
        <p className="catalog-ref">
          Showing all {places.length} traditional ceremonies across Zambia &middot; select any pin to inspect its royal arena and season
        </p>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1fr)_18.5rem] lg:grid-cols-[minmax(0,1fr)_22rem]">
        <LeafletCanvas
          label={
            mode === "ceremonies"
              ? "Map of Zambia showing all 46 traditional ceremonies"
              : mode === "royal"
                ? "Map of Zambia showing Paramount and Senior Chief royal establishments"
                : "Map of Zambia with historical places, traditional ceremonies, and royal establishments"
          }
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
                {formatCategory(current.category)} &middot; {current.periodLabel ?? current.period}
              </p>
              <h3 className="mt-1 font-serif text-lg font-bold sm:text-xl">{current.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{current.summary}</p>
              <Link
                prefetch={false}
                href={current.href ?? `/historical-places/${current.slug}/`}
                className="btn btn-solid mt-3 w-full no-underline sm:w-auto"
              >
                Open full record &rarr;
              </Link>
            </>
          ) : (
            <p className="text-sm text-[var(--ink-soft)]">
              {mode === "ceremonies"
                ? "Tap or click any ceremony marker on the map to inspect its community, season, and open its full archival account."
                : "Tap or click any marker on the map to inspect its summary card and open its full archival record."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
