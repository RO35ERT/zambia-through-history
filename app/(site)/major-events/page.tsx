import type { Metadata } from "next";
import { getEvents } from "@/lib/content";
import { PageHeader, Card, Grid } from "@/components/shared/ui";

export const metadata: Metadata = { title: "Major Events" };

export default function EventsPage() {
  return (
    <>
      <PageHeader title="Major historical events" intro="Events with a detailed account. Documented facts are kept separate from later interpretation." />
      <Grid>
        {getEvents().map((e) => (
          <Card key={e.slug} href={`/major-events/${e.slug}/`} title={e.title}>{e.date}<br />{e.summary}</Card>
        ))}
      </Grid>
    </>
  );
}
