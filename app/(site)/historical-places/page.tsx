import type { Metadata } from "next";
import Link from "next/link";
import { getCeremonies, getCommunities, getPeriods, getPlaces } from "@/lib/content";
import { ROYAL_ESTABLISHMENTS } from "@/lib/royal-establishments";
import { PageHeader } from "@/components/shared/ui";
import { PlacesMap, type PlacePin } from "@/components/historical-maps/PlacesMap";

export const metadata: Metadata = { title: "Historical Places" };

export default function PlacesPage() {
  const places = getPlaces();
  const ceremonies = getCeremonies();
  const periodMap = new Map(getPeriods().map((p) => [p.slug, p.title]));
  const communityMap = new Map(getCommunities().map((c) => [c.slug, c.name]));

  const placePins: PlacePin[] = places.map(({ slug, title, category, lat, lon, summary, period }) => ({
    slug,
    title,
    category,
    lat,
    lon,
    summary,
    period,
    periodLabel: periodMap.get(period) ?? period,
    href: `/historical-places/${slug}/`,
  }));

  const ceremonyPins: PlacePin[] = ceremonies.map((c) => ({
    slug: `ceremony-${c.slug}`,
    title: c.title,
    category: "ceremony",
    lat: c.lat,
    lon: c.lon,
    summary: c.summary,
    period: c.season,
    periodLabel: `${communityMap.get(c.community) ?? c.community} · ${c.season}`,
    href: `/tribes/ceremonies/${c.slug}/`,
    color: "#2f5d2f",
  }));

  const royalPins: PlacePin[] = ROYAL_ESTABLISHMENTS.map((r) => ({
    slug: r.slug,
    title: r.title,
    category: "royal",
    lat: r.lat,
    lon: r.lon,
    summary: r.summary,
    period: r.province,
    periodLabel: `${r.rank} · ${r.communityLabel} · ${r.seat}`,
    href: r.href,
    color: "#b45309",
  }));

  return (
    <>
      <PageHeader
        title="Historical places and heritage"
        intro={`Explore ${places.length} archaeological, natural, industrial, and civic locations alongside all ${ceremonies.length} traditional ceremonies and ${ROYAL_ESTABLISHMENTS.length} Paramount & Senior Chief royal establishments on the map.`}
      />
      <PlacesMap places={[...placePins, ...ceremonyPins, ...royalPins]} />
      <h2 className="mt-10 font-serif text-2xl font-bold">All historical places ({places.length})</h2>
      <ul className="mt-3 grid gap-x-6 gap-y-1.5 list-disc pl-5 sm:grid-cols-2 lg:grid-cols-3">
        {places.map((p) => (
          <li key={p.slug}>
            <Link prefetch={false} className="underline" href={`/historical-places/${p.slug}/`}>
              {p.title}
            </Link>{" "}
            <span className="text-xs text-[var(--ink-soft)]">({p.category})</span>
          </li>
        ))}
      </ul>
      <h2 className="mt-10 font-serif text-2xl font-bold">Paramount &amp; Senior Chief royal establishments ({ROYAL_ESTABLISHMENTS.length})</h2>
      <ul className="mt-3 grid gap-x-6 gap-y-1.5 list-disc pl-5 sm:grid-cols-2 lg:grid-cols-3">
        {ROYAL_ESTABLISHMENTS.map((r) => (
          <li key={r.slug}>
            <Link prefetch={false} className="underline" href={r.href}>
              {r.title}
            </Link>{" "}
            <span className="text-xs text-[var(--ink-soft)]">({r.communityLabel} &middot; {r.province})</span>
          </li>
        ))}
      </ul>
      <h2 className="mt-10 font-serif text-2xl font-bold">Mapped traditional ceremonies ({ceremonies.length})</h2>
      <ul className="mt-3 grid gap-x-6 gap-y-1.5 list-disc pl-5 sm:grid-cols-2 lg:grid-cols-3">
        {ceremonies.map((c) => (
          <li key={c.slug}>
            <Link prefetch={false} className="underline" href={`/tribes/ceremonies/${c.slug}/`}>
              {c.title}
            </Link>{" "}
            <span className="text-xs text-[var(--ink-soft)]">({communityMap.get(c.community) ?? c.community})</span>
          </li>
        ))}
      </ul>
    </>
  );
}
