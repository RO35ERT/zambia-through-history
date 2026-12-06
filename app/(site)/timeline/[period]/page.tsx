import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPeriods, getEvents, getFigures, getGovernments, find } from "@/lib/content";
import { PageHeader, Prose, Sources, Related } from "@/components/shared/ui";

type P = { params: Promise<{ period: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getPeriods().map((p) => ({ period: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = find(getPeriods(), (await params).period);
  return { title: p?.title };
}

export default async function PeriodPage({ params }: P) {
  const period = find(getPeriods(), (await params).period);
  if (!period) notFound();
  const events = getEvents().filter((e) => e.period === period.slug);
  const people = getFigures().filter((f) => f.period === period.slug);
  const govs = period.slug === "e-post-independence" || period.slug === "f-through-2025" ? getGovernments() : [];
  return (
    <>
      <PageHeader title={period.title} intro={period.summary} status={period.status} crumbs={[["Timeline", "/timeline/"]]} />
      <p className="mb-4 text-stone-600">{period.span}</p>
      <h2 className="font-serif text-xl font-bold">Topics</h2>
      <ul className="list-disc pl-5">{period.topics.map((t) => <li key={t}>{t}</li>)}</ul>
      <h2 className="mt-6 font-serif text-xl font-bold">Events</h2>
      {events.length ? (
        <ul className="list-disc pl-5">{events.map((e) => <li key={e.slug}>{e.date}: <Link className="underline" href={`/major-events/${e.slug}/`}>{e.title}</Link></li>)}</ul>
      ) : <p>No events recorded yet.</p>}
      <Prose html={period.html} />
      <Related title="Related people" items={people.map((f) => ({ href: `/historical-figures/${f.slug}/`, label: f.title }))} />
      <Related title="Governments" items={govs.map((g) => ({ href: `/timeline/governments/${g.slug}/`, label: g.title }))} />
      <Sources sources={period.sources} />
    </>
  );
}
