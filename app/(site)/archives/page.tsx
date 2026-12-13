import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, ArchivalPlate } from "@/components/shared/ui";
import { ARCHIVE_PLATES } from "@/lib/archive-plates";

export const metadata: Metadata = { title: "Archives & Photographic Plates" };

export default function ArchivesPage() {
  return (
    <>
      <PageHeader
        title="Historical Archives & Visual Plates"
        intro="Curated public-domain and open-licensed historical photographs, archaeological specimen plates, and heritage records. Every plate carries verified provenance, licensing attribution, and contextual linkage to the historical record."
      />
      <p className="catalog-ref mb-6">
        Showing {ARCHIVE_PLATES.length} verified archival plates &middot; hover or focus any plate to inspect full natural tone
      </p>
      <div className="grid gap-8 md:grid-cols-2">
        {ARCHIVE_PLATES.map((plate) => (
          <div key={plate.id} className="flex flex-col">
            <ArchivalPlate plate={plate} compact />
            <div className="mt-2 text-xs">
              <span className="catalog-ref">{plate.era}: </span>
              <Link prefetch={false} href={plate.primaryHref} className="underline">
                Open {plate.primaryLabel} &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
