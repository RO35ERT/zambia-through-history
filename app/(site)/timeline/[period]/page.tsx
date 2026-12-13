import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getPeriods,
  getPeriodChapters,
  getEvents,
  getFigures,
  getGovernments,
  getPlaces,
  getCommunities,
  find,
} from "@/lib/content";
import { PageHeader, Prose, Sources, Related, Card, Grid, RoutePlates } from "@/components/shared/ui";

type P = { params: Promise<{ period: string }> };
export const generateStaticParams = () => getPeriods().map((p) => ({ period: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = find(getPeriods(), (await params).period);
  return { title: p?.title };
}

export default async function PeriodPage({ params }: P) {
  const period = find(getPeriods(), (await params).period);
  if (!period) notFound();
  const isPrehistory = period.slug === "a-prehistoric";
  const chapters = getPeriodChapters(period.slug);
  const events = getEvents().filter((e) => e.period === period.slug);

  const chapterPeopleSlugs = new Set(chapters.flatMap((c) => c.people));
  const PREHISTORY_RESEARCHERS = ["j-desmond-clark", "david-phillipson", "francis-musonda"];
  const PRECOLONIAL_SCHOLARS = ["mutumba-mainga"];
  const people = getFigures().filter(
    (f) =>
      f.period === period.slug ||
      chapterPeopleSlugs.has(f.slug) ||
      (isPrehistory && PREHISTORY_RESEARCHERS.includes(f.slug)) ||
      (period.slug === "b-pre-colonial" && PRECOLONIAL_SCHOLARS.includes(f.slug))
  );

  const govs =
    period.slug === "e-post-independence" || period.slug === "f-through-2025" ? getGovernments() : [];

  const placeSlugs = Array.from(new Set(chapters.flatMap((c) => c.places)));
  const allPlaces = placeSlugs.length ? getPlaces() : [];
  const places = placeSlugs.map((s) => find(allPlaces, s)).filter((x) => !!x);

  const communitySlugs = isPrehistory
    ? ["twa"]
    : Array.from(new Set(chapters.flatMap((c) => c.communities)));
  const allCommunities = communitySlugs.length ? getCommunities() : [];
  const communities = communitySlugs.map((s) => find(allCommunities, s)).filter((x) => !!x);

  return (
    <>
      <PageHeader
        title={period.title}
        intro={period.summary}
        status={period.status}
        crumbs={[["Timeline", "/timeline/"]]}
      />
      <p className="mb-4 text-stone-600">{period.span}</p>
      <RoutePlates route={`/timeline/${period.slug}/`} />

      {chapters.length > 0 && (
        <section className="mb-8">
          <h2 className="catalog-ref mb-3 border-b border-[var(--rule)] pb-1">
            Chapters in this period
          </h2>
          <Grid>
            {chapters.map((c) => (
              <Card key={c.slug} href={c.href} title={`${c.order}. ${c.title}`}>
                <div className="mono text-xs">{c.span}</div>
                <div className="mt-1">{c.summary}</div>
              </Card>
            ))}
          </Grid>
        </section>
      )}

      <h2 className="font-serif text-xl font-bold">Topics</h2>
      <ul className="list-disc pl-5">{period.topics.map((t) => <li key={t}>{t}</li>)}</ul>

      <h2 className="mt-6 font-serif text-xl font-bold">Events and dated benchmarks</h2>
      {events.length || isPrehistory ? (
        <ul className="list-disc pl-5">
          {events.map((e) => (
            <li key={e.slug}>
              {e.date}: <Link prefetch={false} className="underline" href={`/major-events/${e.slug}/`}>{e.title}</Link>
            </li>
          ))}
          {isPrehistory && (
            <>
              <li>
                17 June 1921 find (Middle Stone Age fossil):{" "}
                <Link prefetch={false} className="underline" href="/major-events/kabwe-skull-1921/">
                  Discovery of the Kabwe skull
                </Link>
              </li>
              <li>
                February 2022 publication (Later Stone Age genome):{" "}
                <Link prefetch={false} className="underline" href="/major-events/kalemba-ancient-dna-2022/">
                  Kalemba ancient DNA sequenced
                </Link>
              </li>
              <li>
                September 2023 publication (Earlier Stone Age carpentry):{" "}
                <Link prefetch={false} className="underline" href="/major-events/kalambo-wood-structure-2023/">
                  Kalambo Falls wood structure reported
                </Link>
              </li>
            </>
          )}
        </ul>
      ) : (
        <p>No events recorded yet.</p>
      )}

      <Prose html={period.html} />

      <Related
        title="Communities and societies"
        items={communities.map((c) => ({
          href: `/tribes/${c!.slug}/`,
          label: isPrehistory && c!.slug === "twa" ? `${c!.name} (oral traditions & debate)` : c!.name,
        }))}
      />
      <Related
        title="Historical places and sites"
        items={places.map((p) => ({ href: `/historical-places/${p!.slug}/`, label: p!.title }))}
      />
      <Related
        title="Related people and researchers"
        items={people.map((f) => ({ href: `/historical-figures/${f.slug}/`, label: f.title }))}
      />
      <Related
        title="Governments"
        items={govs.map((g) => ({ href: `/timeline/governments/${g.slug}/`, label: g.title }))}
      />
      <Sources sources={period.sources} />
    </>
  );
}
