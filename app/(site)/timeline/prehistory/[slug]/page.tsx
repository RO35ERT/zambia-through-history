import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPrehistoryChapters, getPlaces, find } from "@/lib/content";
import { PageHeader, Prose, Sources, Related } from "@/components/shared/ui";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getPrehistoryChapters().map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = find(getPrehistoryChapters(), (await params).slug);
  return { title: c ? `${c.title} — Prehistoric Zambia` : undefined };
}

export default async function PrehistoryChapterPage({ params }: P) {
  const chapters = getPrehistoryChapters();
  const slug = (await params).slug;
  const idx = chapters.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const chapter = chapters[idx];
  const prev = idx > 0 ? chapters[idx - 1] : null;
  const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;
  const allPlaces = getPlaces();
  const places = chapter.places.map((s) => find(allPlaces, s)).filter((x) => !!x);

  return (
    <>
      <PageHeader
        title={chapter.title}
        intro={chapter.summary}
        status={chapter.status}
        crumbs={[
          ["Timeline", "/timeline/"],
          ["Prehistoric Zambia", "/timeline/a-prehistoric/"],
        ]}
      />
      <dl className="mb-6 grid max-w-2xl grid-cols-[10rem_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="catalog-ref">Chronology</dt>
        <dd>{chapter.span}</dd>
        <dt className="catalog-ref">Primary evidence</dt>
        <dd>{chapter.evidence.replace(/-/g, " ")}</dd>
        <dt className="catalog-ref">Chapter</dt>
        <dd>{chapter.order} of {chapters.length} in Prehistoric Zambia</dd>
      </dl>

      <Prose html={chapter.html} />

      <Related
        title="Archaeological and heritage sites"
        items={places.map((p) => ({ href: `/historical-places/${p!.slug}/`, label: p!.title }))}
      />

      <Sources sources={chapter.sources} />

      <nav aria-label="Prehistory chapters" className="mt-8 flex flex-wrap justify-between gap-4 border-t border-[var(--rule)] pt-4">
        {prev ? (
          <Link href={`/timeline/prehistory/${prev.slug}/`} className="btn no-underline">
            &larr; {prev.title}
          </Link>
        ) : (
          <Link href="/timeline/a-prehistoric/" className="btn no-underline">
            &larr; Prehistoric Zambia overview
          </Link>
        )}
        {next ? (
          <Link href={`/timeline/prehistory/${next.slug}/`} className="btn btn-solid no-underline">
            {next.title} &rarr;
          </Link>
        ) : (
          <Link href="/timeline/b-pre-colonial/" className="btn btn-solid no-underline">
            Next period: Pre-colonial Zambia &rarr;
          </Link>
        )}
      </nav>
    </>
  );
}
