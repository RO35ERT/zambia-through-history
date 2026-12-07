import Link from "next/link";
import { notFound } from "next/navigation";
import { getGovernments, getFigures, getEvents, find } from "@/lib/content";
import { PageHeader, Prose, Sources, Related, RoutePlates } from "@/components/shared/ui";
import { CabinetChart } from "@/components/government/CabinetChart";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getGovernments().map((g) => ({ slug: g.slug }));
export async function generateMetadata({ params }: P) {
  return { title: find(getGovernments(), (await params).slug)?.title };
}

export default async function GovernmentPage({ params }: P) {
  const gov = find(getGovernments(), (await params).slug);
  if (!gov) notFound();
  const figures = getFigures().filter((f) => f.governments.includes(gov.slug));
  const events = getEvents().filter((e) => e.governments.includes(gov.slug));
  const facts: [string, string][] = [
    ["President", gov.president],
    ["Vice-President(s)", gov.vicePresidents.length ? gov.vicePresidents.join("; ") : "To be researched"],
    ["In office", `${gov.start} to ${gov.end ?? "present (at 31 December 2025)"}`],
    ["Party or arrangement", gov.party],
    ["Headquarters", gov.headquarters],
    ["Constitutional framework", gov.constitution],
    ["Amendments or reviews", gov.amendments.length ? gov.amendments.join("; ") : "To be researched"],
  ];
  return (
    <>
      <PageHeader title={gov.title} intro={gov.summary} status={gov.status} crumbs={[["Timeline", "/timeline/"], ["Governments", "/timeline/governments/"]]} />
      <dl className="grid max-w-3xl grid-cols-[10rem_1fr] gap-x-4 gap-y-2">
        {facts.map(([k, v]) => (<div key={k} className="contents"><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>))}
      </dl>
      <RoutePlates route={`/timeline/governments/${gov.slug}/`} />
      <h2 className="mt-8 font-serif text-xl font-bold">Cabinet and ministries</h2>
      <CabinetChart government={gov} />
      <Prose html={gov.html} />
      <Related title="People" items={figures.map((f) => ({ href: `/historical-figures/${f.slug}/`, label: f.title }))} />
      <Related title="Events" items={events.map((e) => ({ href: `/major-events/${e.slug}/`, label: e.title }))} />
      <p className="mt-6"><Link className="underline" href="/timeline/elections/">See elections</Link></p>
      <Sources sources={gov.sources} />
    </>
  );
}
