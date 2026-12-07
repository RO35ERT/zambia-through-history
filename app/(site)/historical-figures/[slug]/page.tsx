import { notFound } from "next/navigation";
import { getFigures, getEvents, getPlaces, getCommunities, getGovernments, getPeriods, getAllChapters, find } from "@/lib/content";
import { PageHeader, Prose, Sources, Related, RoutePlates } from "@/components/shared/ui";

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => getFigures().map((f) => ({ slug: f.slug }));
export async function generateMetadata({ params }: P) {
  return { title: find(getFigures(), (await params).slug)?.title };
}

export default async function FigurePage({ params }: P) {
  const f = find(getFigures(), (await params).slug);
  if (!f) notFound();
  const events = getEvents().filter((e) => f.events.includes(e.slug) || e.people.includes(f.slug));
  const places = getPlaces().filter((p) => f.places.includes(p.slug) || p.people.includes(f.slug));
  const communities = getCommunities().filter((c) => f.communities.includes(c.slug));
  const govs = getGovernments().filter((g) => f.governments.includes(g.slug));
  const period = find(getPeriods(), f.period);
  const chapters = getAllChapters().filter((ch) => ch.people.includes(f.slug));
  const facts: [string, string][] = [
    ["Born", `${f.born}, ${f.birthplace}`],
    ...(f.died ? ([["Died", f.died]] as [string, string][]) : []),
    ["Positions", f.roles.join("; ") || "Documented in biography below"],
  ];
  return (
    <>
      <PageHeader title={f.title} intro={f.summary} status={f.status} crumbs={[["Historical Figures", "/historical-figures/"]]} />
      <dl className="grid max-w-3xl grid-cols-[8rem_1fr] gap-x-4 gap-y-2">
        {facts.map(([k, v]) => (<div key={k} className="contents"><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>))}
      </dl>
      <RoutePlates route={`/historical-figures/${f.slug}/`} />
      <Prose html={f.html} />
      <Related title="Period" items={period ? [{ href: `/timeline/${period.slug}/`, label: period.title }] : []} />
      <Related title="Timeline chapters" items={chapters.map((ch) => ({ href: ch.href, label: ch.title }))} />
      <Related title="Governments" items={govs.map((g) => ({ href: `/timeline/governments/${g.slug}/`, label: g.title }))} />
      <Related title="Events" items={events.map((e) => ({ href: `/major-events/${e.slug}/`, label: e.title }))} />
      <Related title="Places" items={places.map((p) => ({ href: `/historical-places/${p.slug}/`, label: p.title }))} />
      <Related title="Communities" items={communities.map((c) => ({ href: `/tribes/${c.slug}/`, label: c.name }))} />
      <Sources sources={f.sources} />
    </>
  );
}
