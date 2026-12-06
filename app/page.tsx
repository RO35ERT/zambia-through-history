import Link from "next/link";
import { getPeriods, getFigures, getEvents, getPlaces, getCommunities } from "@/lib/content";
import { Card, Grid } from "@/components/shared/ui";

const SERIES: [string, string, string, string][] = [
  ["I", "Zambia's Historical Timeline", "/timeline/", "Periods, governments, elections"],
  ["II", "The 72 Tribes: origins and migrations", "/tribes/", "Communities, migration maps, ceremonies"],
  ["III", "Historical Figures", "/historical-figures/", "Biographies"],
  ["III", "Major Events", "/major-events/", "Dated accounts"],
  ["IV", "Historical Places and Heritage", "/historical-places/", "Map of Zambia"],
  ["V", "Archives", "/archives/", "Photographs, maps, documents"],
  ["VI", "Museum (optional)", "/museum/", "Curated objects"],
];

export default function Home() {
  const periods = getPeriods();
  const figures = getFigures().slice(0, 3);
  const events = getEvents().slice(0, 3);
  const places = getPlaces().slice(0, 3);
  const communities = getCommunities().filter((c) => c.status !== "stub").length;
  const h2 = "catalog-ref mb-3 border-b border-[var(--rule)] pb-1";
  return (
    <>
      <section className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="catalog-ref">Finding aid</p>
          <h1 className="mt-1 font-serif text-3xl font-bold md:text-4xl">A national record of the people, societies, places and events that shaped Zambia</h1>
          <p className="mt-4 max-w-xl text-lg italic text-[var(--ink-soft)]">
            Independently researched, then reviewed, then published. Every record states what is documented, what is oral tradition and what is still disputed.
          </p>
          <Link href="/timeline/" className="btn btn-solid mt-6 inline-block no-underline">Explore Zambia&rsquo;s history &rarr;</Link>
        </div>
        <div className="index-card p-5">
          <h2 className="catalog-ref">Browse the collections</h2>
          <nav aria-label="Collections" className="mt-2">
            {SERIES.map(([n, title, href, note]) => (
              <Link key={href} href={href} className="toc-row no-underline">
                <span className="mono text-sm">{n}.</span>
                <span className="toc-title font-serif font-bold">{title}</span>
                <span className="catalog-ref">{note}</span>
              </Link>
            ))}
          </nav>
          <p className="catalog-ref mt-3">{communities} of 72 community profiles drafted</p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className={h2}>Series I &middot; Timeline</h2>
        <Grid>{periods.map((p) => <Card key={p.slug} href={`/timeline/${p.slug}/`} title={p.title}>{p.span}</Card>)}</Grid>
      </section>
      <section className="mt-12">
        <h2 className={h2}>Series II &middot; Origins and migrations</h2>
        <p className="max-w-3xl">Follow the traditional and documented journeys of Zambia&rsquo;s communities across Africa on an interactive map.</p>
        <Link href="/tribes/" className="mt-2 inline-block underline">Open the community directory &rarr;</Link>
      </section>
      <section className="mt-12">
        <h2 className={h2}>Series III &middot; Figures and events</h2>
        <Grid>
          {figures.map((f) => <Card key={f.slug} href={`/historical-figures/${f.slug}/`} title={f.title}>{f.summary}</Card>)}
          {events.map((e) => <Card key={e.slug} href={`/major-events/${e.slug}/`} title={e.title}>{e.date}</Card>)}
        </Grid>
      </section>
      <section className="mt-12">
        <h2 className={h2}>Series IV &middot; Places</h2>
        <Grid>{places.map((p) => <Card key={p.slug} href={`/historical-places/${p.slug}/`} title={p.title}>{p.summary}</Card>)}</Grid>
        <Link href="/historical-places/" className="mt-3 inline-block underline">Open the map of Zambia &rarr;</Link>
      </section>
    </>
  );
}
