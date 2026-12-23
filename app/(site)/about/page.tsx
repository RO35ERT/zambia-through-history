import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/shared/ui";
import {
  getPeriods, getAllChapters, getGovernments, getElections,
  getCommunities, getCeremonies, getFigures, getEvents, getPlaces,
} from "@/lib/content";
import { ARCHIVE_PLATES } from "@/lib/archive-plates";

export const metadata: Metadata = { title: "About the Project" };

export default function AboutPage() {
  const stats = [
    { label: "Historical periods", value: getPeriods().length, href: "/timeline/" },
    { label: "Monograph chapters", value: getAllChapters().length, href: "/timeline/" },
    { label: "Communities profiled", value: getCommunities().length, href: "/tribes/" },
    { label: "Traditional ceremonies", value: getCeremonies().length, href: "/tribes/ceremonies/" },
    { label: "Governments & cabinets", value: getGovernments().length, href: "/timeline/governments/" },
    { label: "Elections & referenda", value: getElections().length, href: "/timeline/elections/" },
    { label: "Historical figures", value: getFigures().length, href: "/historical-figures/" },
    { label: "Major events", value: getEvents().length, href: "/major-events/" },
    { label: "Mapped heritage places", value: getPlaces().length, href: "/historical-places/" },
    { label: "Archival plates", value: ARCHIVE_PLATES.length, href: "/archives/" },
  ];

  return (
    <>
      <PageHeader
        title="About Zambia Through History"
        intro="Zambia Through History is an independently researched, static archival publication documenting the peoples, kingdoms, societies, struggles, institutions, and heritage landscapes that shaped Zambia—from Early Pleistocene archaeology to 31 December 2025."
      />

      <section className="mb-10" aria-labelledby="edition-inventory">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="edition-inventory" className="catalog-ref">
            2025 Draft Edition Inventory
          </h2>
          <span className="catalog-ref">First Edition &middot; Prehistory to 31 December 2025</span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 min-[340px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 sm:gap-3">
          {stats.map((s) => (
            <Link prefetch={false} key={s.label} href={s.href} className="index-card block p-3.5 no-underline">
              <div className="font-serif text-2xl font-bold text-[var(--rust)] tabular-nums">{s.value}</div>
              <div className="mt-0.5 text-xs text-[var(--ink-soft)]">{s.label}</div>
            </Link>
          ))}
        </div>
      </section>

      <div className="prose-zth max-w-3xl">
        <section>
          <h2>Guiding editorial principles</h2>
          <p>
            This platform is <strong>not</strong> a breaking-news service, a political commentary site, or an open-edit wiki. Every historical chapter, community profile, biography, event record, and mapped site follows strict evidentiary discipline:
          </p>
          <ol>
            <li><strong>Evidence classification:</strong> Claims distinguish explicitly between archaeological and radiometric findings, primary archival documents, peer-reviewed secondary scholarship, oral traditions preserved by royal establishments and community elders, official institutional records, and contested historical interpretations.</li>
            <li><strong>Transparent disagreement:</strong> Where colonial dispatches, oral histories, or electoral petitions disagree, the archive documents the competing accounts neutrally rather than inventing false certainty.</li>
            <li><strong>Defined edition cut-off:</strong> Coverage of the First Edition concludes strictly on <strong>31 December 2025</strong>. Subsequent developments belong to future scheduled editions rather than rolling updates.</li>
            <li><strong>Rights-cleared visual plates:</strong> Every photographic plate mounted in the <Link prefetch={false} href="/archives/">Archival Gallery</Link> carries verified public-domain or open Creative Commons provenance and creator attribution.</li>
          </ol>
        </section>

        <section>
          <h2>Scope, balance &amp; community representation</h2>
          <p>
            This First Edition profiles all constitutional heads of state, Vice-Presidents, Prime Ministers, and Speakers of the National Assembly alongside documented figures across all ten provinces, women&rsquo;s leadership, traditional authorities, law, science, broadcasting, arts, and sport. Because archival print and colonial-era records historically over-documented urban line-of-rail politics, some smaller or more rural communities currently have fewer individual biographical entries or shorter profiles. Community historians, royal establishments, and researchers across all 72 communities are warmly invited to nominate additional figures, oral traditions, and verified sources for future editions.
          </p>
        </section>

        <section>
          <h2>Verification &amp; institutional review status</h2>
          <p>
            All records in this working First Edition currently carry the <strong>&ldquo;Draft: unverified&rdquo;</strong> status stamp pending formal external review by historians, archaeologists, archivists, museum curators, and traditional community knowledge custodians. Review participation by any scholar or heritage body does not constitute institutional endorsement unless explicitly stated.
          </p>
        </section>
      </div>
    </>
  );
}
