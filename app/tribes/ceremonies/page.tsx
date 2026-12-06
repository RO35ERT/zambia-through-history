import type { Metadata } from "next";
import { getCeremonies, getCommunities, find } from "@/lib/content";
import { PageHeader, Card, Grid } from "@/components/shared/ui";

export const metadata: Metadata = { title: "Traditional ceremonies" };

export default function CeremoniesPage() {
  const cs = getCommunities();
  return (
    <>
      <PageHeader title="Traditional ceremonies" intro="Each ceremony has its own page. Cultural ownership, restrictions and community consent come first." crumbs={[["The 72 Tribes", "/tribes/"]]} />
      <Grid>
        {getCeremonies().map((c) => (
          <Card key={c.slug} href={`/tribes/ceremonies/${c.slug}/`} title={c.title}>{find(cs, c.community)?.name}: {c.summary}</Card>
        ))}
      </Grid>
    </>
  );
}
