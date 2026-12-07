import { notFound } from "next/navigation";
import { getPlaces, getFigures, getEvents, getCommunities, getAllChapters, find } from "@/lib/content";
import { PageHeader, Prose, Sources, Related, RoutePlates } from "@/components/shared/ui";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getPlaces().map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P) {
  return { title: find(getPlaces(), (await params).slug)?.title };
}

export default async function PlacePage({ params }: P) {
  const p = find(getPlaces(), (await params).slug);
  if (!p) notFound();
  const people = getFigures().filter((f) => p.people.includes(f.slug) || f.places.includes(p.slug));
  const events = getEvents().filter((e) => p.events.includes(e.slug) || e.places.includes(p.slug));
  const communities = getCommunities().filter((c) => p.communities.includes(c.slug));
  const chapters = getAllChapters().filter((ch) => ch.places.includes(p.slug));
  return (
    <>
      <PageHeader title={p.title} intro={p.summary} status={p.status} crumbs={[["Historical Places", "/historical-places/"]]} />
      <dl className="grid max-w-3xl grid-cols-[10rem_1fr] gap-x-4 gap-y-2">
        <dt className="font-semibold">Type</dt><dd>{p.category}</dd>
        <dt className="font-semibold">Period</dt><dd>{p.period}</dd>
        <dt className="font-semibold">Coordinates</dt>
        <dd>{p.lat}, {p.lon} {p.coordinatesVerified ? "" : "(approximate, not yet verified)"}</dd>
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
