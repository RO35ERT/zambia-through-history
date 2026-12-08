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
          <Card key={f.slug} href={`/historical-figures/${f.slug}/`} title={f.title}>
            <span className="catalog-ref block">{f.died ? `${f.born} – ${f.died}` : `Born ${f.born}`}</span>
            <span className="mt-1 block">{f.summary}</span>
          </Card>
        ))}
      </Grid>
    </>
  );
}
