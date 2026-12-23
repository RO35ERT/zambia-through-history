import Link from "next/link";
import { notFound } from "next/navigation";
import { getCommunities, getCeremonies, getAllChapters, getPlaces, getFigures, find } from "@/lib/content";
import { PageHeader, Prose, Sources, Related, RoutePlates } from "@/components/shared/ui";
import { MigrationMap } from "@/components/migration-map/MigrationMap";
import { resolveSourceLink } from "@/lib/source-links";

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => getCommunities().map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: P) {
  return { title: find(getCommunities(), (await params).slug)?.name };
}

export default async function CommunityPage({ params }: P) {
  const all = getCommunities();
  const c = find(all, (await params).slug);
  if (!c) notFound();
  const related = c.related.map((r) => find(all, r)).filter((x) => !!x);
  const ceremonies = getCeremonies().filter((x) => x.community === c.slug);
  const chapters = getAllChapters().filter((ch) => ch.communities.includes(c.slug));
  const places = getPlaces().filter((p) => p.communities.includes(c.slug));
  const figures = getFigures().filter((f) => f.communities.includes(c.slug));
  const formattedGovernance = c.governance
    ? c.governance.charAt(0).toUpperCase() + c.governance.slice(1)
    : "To be researched";
  const facts: [string, string][] = [
    ["Alternative names", c.altNames.join(", ") || "To be researched"],
    ["Language", c.language],
    ["Geographical distribution", c.region],
    ["Governance (contextual)", formattedGovernance],
  ];
  return (
    <>
      <PageHeader title={c.name} intro={c.summary || "This profile is awaiting research."} status={c.status} crumbs={[["The 72 Tribes", "/tribes/"]]} />
      <dl className="meta-dl">
        {facts.map(([k, v]) => (<div key={k} className="contents"><dt>{k}</dt><dd>{v}</dd></div>))}
      </dl>
      <RoutePlates route={`/tribes/${c.slug}/`} />

      <h2 className="mt-8 font-serif text-2xl font-bold">Migration journey</h2>
      {c.migration.length ? (
        <>
          <p className="mb-3 max-w-3xl text-stone-700">Routes are traditional or approximate unless marked documented. Use Previous and Next to follow the account.</p>
          <MigrationMap steps={c.migration} settlement={c.settlement} />
          <ol className="mt-6 list-decimal space-y-3 pl-5">
            {c.migration.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong> ({s.place}; {s.period}; {s.certainty}, {s.evidence.replace(/-/g, " ")}). {s.description}
                {s.sources.length > 0 && (
                  <span className="ml-1.5 text-xs italic text-stone-700">
                    [Verify:{" "}
                    {s.sources.map((src, idx) => {
                      const r = resolveSourceLink(src);
                      return (
                        <span key={src}>
                          {idx > 0 ? "; " : ""}
                          <a href={r.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--rust)]">
                            {r.text} &nearr;
                          </a>
                        </span>
                      );
                    })}
                    ]
                  </span>
                )}
              </li>
            ))}
          </ol>
        </>
      ) : <p className="text-stone-600">No migration account has been researched yet, and no route is asserted.</p>}

      <Prose html={c.html} />
      {["Origins", "Settlement and development", "Cultural practices"].map((h) => !c.html.includes(h) && (
        <section key={h} className="mt-4"><h2 className="font-serif text-xl font-bold">{h}</h2><p className="text-stone-600">To be researched.</p></section>
      ))}
      <Related title="Timeline chapters" items={chapters.map((ch) => ({ href: ch.href, label: ch.title }))} />
      <Related title="Historical figures" items={figures.map((f) => ({ href: `/historical-figures/${f.slug}/`, label: f.title }))} />
      <Related title="Historical places" items={places.map((p) => ({ href: `/historical-places/${p.slug}/`, label: p.title }))} />
      <Related title="Related communities" items={related.map((r) => ({ href: `/tribes/${r!.slug}/`, label: r!.name }))} />
      <Related title="Traditional ceremonies" items={ceremonies.map((x) => ({ href: `/tribes/ceremonies/${x.slug}/`, label: x.title }))} />
      <p className="mt-6"><Link prefetch={false} className="underline" href="/tribes/societies/">How societies organised authority</Link></p>
      <Sources sources={c.sources.length ? c.sources : ["To be added"]} />
    </>
  );
}
