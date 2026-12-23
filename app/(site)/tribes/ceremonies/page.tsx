import type { Metadata } from "next";
import { getCeremonies, getCommunities, find } from "@/lib/content";
import { PageHeader, Card, Grid } from "@/components/shared/ui";
import { PlacesMap, type PlacePin } from "@/components/historical-maps/PlacesMap";

export const metadata: Metadata = { title: "Traditional ceremonies" };

export default function CeremoniesPage() {
  const cs = getCommunities();
  const ceremonies = getCeremonies();
  const pins: PlacePin[] = ceremonies.map((c) => {
    const communityName = find(cs, c.community)?.name ?? c.community;
    return {
      slug: c.slug,
      title: c.title,
      category: "ceremony",
      lat: c.lat,
      lon: c.lon,
      summary: c.summary,
      period: c.season,
      periodLabel: `${communityName} · ${c.season}`,
      href: `/tribes/ceremonies/${c.slug}/`,
      color: "#2f5d2f",
    };
  });

  return (
    <>
      <PageHeader
        title="Traditional ceremonies"
        intro="Each ceremony has its own page and mapped royal arena. Cultural ownership, restrictions, and community consent come first."
        crumbs={[["The 72 Tribes", "/tribes/"]]}
      />
      <section className="mb-10" aria-label="Map of traditional ceremonies">
        <PlacesMap places={pins} mode="ceremonies" />
      </section>
      <Grid>
        {ceremonies.map((c) => (
          <Card key={c.slug} href={`/tribes/ceremonies/${c.slug}/`} title={c.title}>
            <span className="catalog-ref block">
              {find(cs, c.community)?.name ?? c.community} &middot; {c.season}
            </span>
            <span className="mt-1 block">{c.summary}</span>
          </Card>
        ))}
      </Grid>
    </>
  );
}
