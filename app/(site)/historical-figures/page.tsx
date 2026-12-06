import type { Metadata } from "next";
import { getFigures } from "@/lib/content";
import { PageHeader, Card, Grid } from "@/components/shared/ui";

export const metadata: Metadata = { title: "Historical Figures" };

export default function FiguresPage() {
  return (
    <>
      <PageHeader title="Historical figures" intro="People of historical significance, chosen for documented contribution, not political preference." />
      <Grid>
        {getFigures().map((f) => (
          <Card key={f.slug} href={`/historical-figures/${f.slug}/`} title={f.title}>{f.born} to {f.died}<br />{f.summary}</Card>
        ))}
      </Grid>
    </>
  );
}
