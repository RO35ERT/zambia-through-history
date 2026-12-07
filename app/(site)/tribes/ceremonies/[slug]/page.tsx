import { notFound } from "next/navigation";
import { getCeremonies, getCommunities, find } from "@/lib/content";
import { PageHeader, Prose, Sources, Related, RoutePlates } from "@/components/shared/ui";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getCeremonies().map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: P) {
  return { title: find(getCeremonies(), (await params).slug)?.title };
}

export default async function CeremonyPage({ params }: P) {
  const c = find(getCeremonies(), (await params).slug);
  if (!c) notFound();
  const community = find(getCommunities(), c.community);
  const facts: [string, string][] = [
    ["Community", community?.name ?? c.community], ["Location", c.location], ["Time of year", c.season],
  ];
  return (
    <>
      <PageHeader title={c.title} intro={c.summary} status={c.status} crumbs={[["The 72 Tribes", "/tribes/"], ["Ceremonies", "/tribes/ceremonies/"]]} />
      <dl className="grid max-w-3xl grid-cols-[10rem_1fr] gap-x-4 gap-y-2">
        {facts.map(([k, v]) => (<div key={k} className="contents"><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>))}
      </dl>
      <RoutePlates route={`/tribes/ceremonies/${c.slug}/`} />
      <Prose html={c.html} />
      <Related title="Community" items={community ? [{ href: `/tribes/${community.slug}/`, label: community.name }] : []} />
      <Sources sources={c.sources} />
    </>
  );
}
