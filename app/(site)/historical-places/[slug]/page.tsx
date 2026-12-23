import { notFound } from "next/navigation";
import { getPlaces, getPeriods, getFigures, getEvents, getCommunities, getAllChapters, find } from "@/lib/content";
import { PageHeader, Prose, Sources, Related, RoutePlates } from "@/components/shared/ui";

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => getPlaces().map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P) {
  return { title: find(getPlaces(), (await params).slug)?.title };
}

export default async function PlacePage({ params }: P) {
  const p = find(getPlaces(), (await params).slug);
  if (!p) notFound();
  const periodObj = find(getPeriods(), p.period);
  const people = getFigures().filter((f) => p.people.includes(f.slug) || f.places.includes(p.slug));
  const events = getEvents().filter((e) => p.events.includes(e.slug) || e.places.includes(p.slug));
  const communities = getCommunities().filter((c) => p.communities.includes(c.slug));
  const chapters = getAllChapters().filter((ch) => ch.places.includes(p.slug));
  const formattedCategory = p.category.charAt(0).toUpperCase() + p.category.slice(1);
  return (
    <>
      <PageHeader title={p.title} intro={p.summary} status={p.status} crumbs={[["Historical Places", "/historical-places/"]]} />
      <dl className="meta-dl">
        <dt>Type</dt><dd>{formattedCategory}</dd>
        <dt>Period</dt><dd>{periodObj ? periodObj.title : p.period}</dd>
        <dt>Coordinates</dt>
        <dd className="tabular-nums">{p.lat}, {p.lon} {p.coordinatesVerified ? "" : "(approximate, not yet verified)"}</dd>
      </dl>
      <RoutePlates route={`/historical-places/${p.slug}/`} />
      <Prose html={p.html} />
      <Related title="Timeline chapters" items={chapters.map((ch) => ({ href: ch.href, label: ch.title }))} />
      <Related title="Communities" items={communities.map((c) => ({ href: `/tribes/${c.slug}/`, label: c.name }))} />
      <Related title="People" items={people.map((f) => ({ href: `/historical-figures/${f.slug}/`, label: f.title }))} />
      <Related title="Events" items={events.map((e) => ({ href: `/major-events/${e.slug}/`, label: e.title }))} />
      <Sources sources={p.sources} />
    </>
  );
}
