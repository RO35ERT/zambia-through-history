import type { Metadata } from "next";
import Link from "next/link";
import { getPlaces } from "@/lib/content";
import { PageHeader } from "@/components/shared/ui";
import { PlacesMap } from "@/components/historical-maps/PlacesMap";

export const metadata: Metadata = { title: "Historical Places" };

export default function PlacesPage() {
  const places = getPlaces();
  const pins = places.map(({ slug, title, category, lat, lon, summary, period }) => ({ slug, title, category, lat, lon, summary, period }));
  return (
    <>
      <PageHeader title="Historical places and heritage" intro="Explore significant archaeological, cultural, natural and historical locations on the map, or use the list below." />
      <PlacesMap places={pins} />
      <h2 className="mt-10 font-serif text-2xl font-bold">All places</h2>
      <ul className="mt-2 list-disc pl-5">
        {places.map((p) => <li key={p.slug}><Link prefetch={false} className="underline" href={`/historical-places/${p.slug}/`}>{p.title}</Link> ({p.category})</li>)}
      </ul>
    </>
  );
}
