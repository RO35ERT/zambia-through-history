import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/ui";

export const metadata: Metadata = { title: "About the Project" };

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About the project" intro="Zambia Through History is an independently researched and carefully reviewed historical publication. It is not a news site, a social platform or an open-edit wiki." />
      <h2 className="font-serif text-xl font-bold">How content is made</h2>
      <ol className="list-decimal pl-5">
        <li>Research from published and archival sources.</li>
        <li>Drafting, with each claim traced to a source or marked as oral tradition, interpretation or disputed.</li>
        <li>Review by historians, archives, museums and community custodians.</li>
        <li>Corrections, then publication.</li>
      </ol>
      <h2 className="mt-6 font-serif text-xl font-bold">Current status</h2>
      <p>This is a working draft of the 2025 edition (coverage to 31 December 2025). Pages marked &ldquo;Draft&rdquo; have not been verified. Where sources disagree, the disagreement is explained. Institutional review does not mean endorsement unless stated.</p>
    </>
  );
}
