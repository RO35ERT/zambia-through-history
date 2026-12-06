import Link from "next/link";
import { getPeriods, getFigures, getEvents, getPlaces } from "@/lib/content";
import { Card, Grid } from "@/components/shared/ui";

export default function Home() {
  const periods = getPeriods();
  const figures = getFigures().slice(0, 3);
  const events = getEvents().slice(0, 3);
  const places = getPlaces().slice(0, 3);
  const h2 = "font-serif text-2xl font-bold mb-3";
  return (
    <>
      <section className="rounded bg-stone-900 px-6 py-12 text-stone-50">
        <h1 className="font-serif text-4xl font-bold md:text-5xl">Zambia Through History</h1>
        <p className="mt-4 max-w-2xl text-lg">
          An independently researched record of the people, societies, places and events that shaped Zambia,
          from prehistory to 31 December 2025.
        </p>
        <Link href="/timeline/" className="mt-6 inline-block rounded bg-amber-500 px-5 py-2 font-semibold text-stone-900 hover:bg-amber-400">
          Explore Zambia&rsquo;s history
        </Link>
      </section>

      <section className="mt-12">
        <h2 className={h2}>Historical timeline</h2>
        <Grid>{periods.map((p) => <Card key={p.slug} href={`/timeline/${p.slug}/`} title={p.title}>{p.span}</Card>)}</Grid>
      </section>

      <section className="mt-12">
        <h2 className={h2}>Origins and migrations</h2>
        <p className="max-w-3xl">Explore the communities commonly grouped as the 72 tribes, and follow their traditional and documented journeys on an interactive map of Africa.</p>
        <Link href="/tribes/" className="mt-3 inline-block underline">Open the community directory</Link>
      </section>

      <section className="mt-12">
        <h2 className={h2}>Historical figures</h2>
        <Grid>{figures.map((f) => <Card key={f.slug} href={`/historical-figures/${f.slug}/`} title={f.title}>{f.summary}</Card>)}</Grid>
      </section>

      <section className="mt-12">
        <h2 className={h2}>Major historical events</h2>
        <Grid>{events.map((e) => <Card key={e.slug} href={`/major-events/${e.slug}/`} title={e.title}>{e.date}</Card>)}</Grid>
      </section>

      <section className="mt-12">
        <h2 className={h2}>Historical places</h2>
        <Grid>{places.map((p) => <Card key={p.slug} href={`/historical-places/${p.slug}/`} title={p.title}>{p.summary}</Card>)}</Grid>
        <Link href="/historical-places/" className="mt-3 inline-block underline">Open the map of Zambia</Link>
      </section>

      <section className="mt-12">
        <h2 className={h2}>Archives and museum</h2>
        <p>Selected photographs, maps and documents will be added to the <Link className="underline" href="/archives/">Archives</Link>. A small optional <Link className="underline" href="/museum/">Museum</Link> may follow.</p>
      </section>
    </>
  );
}
