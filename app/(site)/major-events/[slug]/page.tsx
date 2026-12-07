import { notFound } from "next/navigation";
import { getEvents, getFigures, getPlaces, getGovernments, getPeriods, find } from "@/lib/content";
import { PageHeader, Prose, Sources, Related, RoutePlates } from "@/components/shared/ui";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getEvents().map((e) => ({ slug: e.slug }));
export async function generateMetadata({ params }: P) {
  return { title: find(getEvents(), (await params).slug)?.title };
}

export default async function EventPage({ params }: P) {
  const e = find(getEvents(), (await params).slug);
  if (!e) notFound();
  const people = getFigures().filter((f) => e.people.includes(f.slug) || f.events.includes(e.slug));
  const places = getPlaces().filter((p) => e.places.includes(p.slug) || p.events.includes(e.slug));
  const govs = getGovernments().filter((g) => e.governments.includes(g.slug));
  const period = find(getPeriods(), e.period);
  return (
    <>
      <PageHeader title={e.title} intro={e.summary} status={e.status} crumbs={[["Major Events", "/major-events/"]]} />
      <dl className="grid max-w-3xl grid-cols-[8rem_1fr] gap-x-4 gap-y-2">
        <dt className="font-semibold">Date</dt><dd>{e.date}</dd>
        <dt className="font-semibold">Location</dt><dd>{e.location}</dd>
      </dl>
      <RoutePlates route={`/major-events/${e.slug}/`} />
      <Prose html={e.html} />
      <Related title="Period" items={period ? [{ href: `/timeline/${period.slug}/`, label: period.title }] : []} />
      <Related title="People" items={people.map((f) => ({ href: `/historical-figures/${f.slug}/`, label: f.title }))} />
      <Related title="Places" items={places.map((p) => ({ href: `/historical-places/${p.slug}/`, label: p.title }))} />
      <Related title="Governments" items={govs.map((g) => ({ href: `/timeline/governments/${g.slug}/`, label: g.title }))} />
      <Sources sources={e.sources} />
    </>
  );
}
