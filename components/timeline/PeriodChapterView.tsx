import Link from "next/link";
import { getPeriods, getPeriodChapters, getPlaces, getCommunities, getFigures, getEvents, find } from "@/lib/content";
import { PageHeader, Prose, Sources, Related, RoutePlates } from "@/components/shared/ui";

export function PeriodChapterView({ periodSlug, slug }: { periodSlug: string; slug: string }) {
  const periods = getPeriods();
  const periodIdx = periods.findIndex((p) => p.slug === periodSlug);
  const period = periods[periodIdx];
  const nextPeriod = periodIdx >= 0 && periodIdx < periods.length - 1 ? periods[periodIdx + 1] : null;

  const chapters = getPeriodChapters(periodSlug);
  const idx = chapters.findIndex((x) => x.slug === slug);
  if (idx === -1 || !period) return null;

  const chapter = chapters[idx];
  const prev = idx > 0 ? chapters[idx - 1] : null;
  const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;

  const allPlaces = getPlaces();
  const allCommunities = getCommunities();
  const allFigures = getFigures();
  const allEvents = getEvents();

  const places = chapter.places.map((s) => find(allPlaces, s)).filter((x) => !!x);
  const communities = chapter.communities.map((s) => find(allCommunities, s)).filter((x) => !!x);
  const people = chapter.people.map((s) => find(allFigures, s)).filter((x) => !!x);
  const events = chapter.events.map((s) => find(allEvents, s)).filter((x) => !!x);

  return (
    <>
      <PageHeader
        title={chapter.title}
        intro={chapter.summary}
        status={chapter.status}
        crumbs={[
          ["Timeline", "/timeline/"],
          [period.title, `/timeline/${period.slug}/`],
        ]}
      />
      <dl className="mb-6 grid max-w-2xl grid-cols-[10rem_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="catalog-ref">Chronology</dt>
        <dd>{chapter.span}</dd>
        <dt className="catalog-ref">Primary evidence</dt>
        <dd>{chapter.evidence.replace(/-/g, " ")}</dd>
        <dt className="catalog-ref">Chapter</dt>
        <dd>{chapter.order} of {chapters.length} in {period.title}</dd>
      </dl>

      <RoutePlates route={chapter.href} />

      <Prose html={chapter.html} />

      <Related
        title="Communities and societies"
        items={communities.map((c) => ({ href: `/tribes/${c!.slug}/`, label: c!.name }))}
      />
      <Related
        title="Historical figures"
        items={people.map((f) => ({ href: `/historical-figures/${f!.slug}/`, label: f!.title }))}
      />
      <Related
        title="Dated events"
        items={events.map((e) => ({ href: `/major-events/${e!.slug}/`, label: e!.title }))}
      />
      <Related
        title="Historical places and sites"
        items={places.map((p) => ({ href: `/historical-places/${p!.slug}/`, label: p!.title }))}
      />

      <Sources sources={chapter.sources} />

      <nav aria-label="Chapter navigation" className="mt-8 flex flex-wrap justify-between gap-4 border-t border-[var(--rule)] pt-4">
        {prev ? (
          <Link href={prev.href} className="btn no-underline">
            &larr; {prev.title}
          </Link>
        ) : (
          <Link href={`/timeline/${period.slug}/`} className="btn no-underline">
            &larr; {period.title} overview
          </Link>
        )}
        {next ? (
          <Link href={next.href} className="btn btn-solid no-underline">
            {next.title} &rarr;
          </Link>
        ) : nextPeriod ? (
          <Link href={`/timeline/${nextPeriod.slug}/`} className="btn btn-solid no-underline">
            Next period: {nextPeriod.title} &rarr;
          </Link>
        ) : null}
      </nav>
    </>
  );
}
