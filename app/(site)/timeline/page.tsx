import Link from "next/link";
import type { Metadata } from "next";
import { getPeriods, getPeriodChapters, getEvents } from "@/lib/content";
import { PageHeader } from "@/components/shared/ui";

export const metadata: Metadata = { title: "Timeline" };

export default function TimelinePage() {
  const periods = getPeriods();
  const events = getEvents();
  return (
    <>
      <PageHeader title="Zambia's Historical Timeline" intro="Choose a period, chapter, or event to read its full archival account." />
      <div className="mb-6 flex flex-wrap gap-2">
        <Link prefetch={false} href="/timeline/governments/" className="btn no-underline">Governments &amp; Cabinets</Link>
        <Link prefetch={false} href="/timeline/elections/" className="btn no-underline">National Elections</Link>
      </div>
      <ol className="relative ml-2 border-l-2 border-[var(--rust)] pl-4 sm:ml-3 sm:pl-6">
        {periods.map((p) => {
          const chapters = getPeriodChapters(p.slug);
          return (
          <li key={p.slug} className="mb-10">
            <span className="absolute -left-[9px] mt-2 h-4 w-4 rounded-full bg-[var(--rust)]" aria-hidden />
            <h2 className="font-serif text-2xl font-bold"><Link prefetch={false} href={`/timeline/${p.slug}/`} className="hover:underline">{p.title}</Link></h2>
            <p className="text-sm text-stone-600">{p.span}</p>
            <p className="mt-1 max-w-2xl">{p.summary}</p>
            {chapters.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-2 text-xs">
                {chapters.map((ch) => (
                  <li key={ch.slug}>
                    <Link prefetch={false} href={ch.href} className="btn no-underline">
                      {ch.order}. {ch.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <ul className="mt-2 text-sm">
              {events.filter((e) => e.period === p.slug).map((e) => (
                <li key={e.slug}>{e.date}: <Link prefetch={false} href={`/major-events/${e.slug}/`} className="underline">{e.title}</Link></li>
              ))}
            </ul>
          </li>
          );
        })}
      </ol>
    </>
  );
}
