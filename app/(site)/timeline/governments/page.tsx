import Link from "next/link";
import type { Metadata } from "next";
import { getGovernments } from "@/lib/content";
import { PageHeader, StatusBadge } from "@/components/shared/ui";

export const metadata: Metadata = { title: "Governments & Cabinets of Zambia" };

export default function GovernmentsPage() {
  const govs = getGovernments();
  return (
    <>
      <PageHeader
        title="Governments & Cabinets of the Republic"
        intro="Successive administrations from Independence (24 October 1964) through 31 December 2025, with presidential and ministerial portraits, constitutional frameworks, and portfolio histories."
        crumbs={[["Timeline", "/timeline/"]]}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {govs.map((g) => (
          <article key={g.slug} className="index-card flex flex-col gap-3.5 p-3.5 min-[400px]:flex-row min-[400px]:gap-4 sm:p-4">
            {g.presidentImage && (
              <Link href={`/timeline/governments/${g.slug}/`} className="shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={g.presidentImage}
                  alt={`Portrait of ${g.president}`}
                  loading="lazy"
                  className="h-28 w-22 border border-[var(--rule)] object-cover object-top"
                  style={{ filter: "sepia(0.24) contrast(1.03)" }}
                />
              </Link>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="catalog-ref">
                  {g.start}–{g.end ?? "2025 cut-off"} &middot; {g.cabinet.length} portfolios
                </span>
                <StatusBadge status={g.status} />
              </div>
              <h2 className="mt-1 font-serif text-base font-bold sm:text-lg">
                <Link className="underline hover:text-[var(--rust)]" href={`/timeline/governments/${g.slug}/`}>
                  {g.title}
                </Link>
              </h2>
              <p className="mt-0.5 text-xs font-semibold text-[var(--rust)]">
                President: {g.president}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink)]">
                {g.summary}
              </p>
              <p className="mt-2.5 text-xs">
                <Link className="font-serif underline text-[var(--rust)]" href={`/timeline/governments/${g.slug}/`}>
                  Inspect Cabinet portraits &amp; ministry histories &rarr;
                </Link>
              </p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
