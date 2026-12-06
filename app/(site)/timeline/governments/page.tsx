import Link from "next/link";
import type { Metadata } from "next";
import { getGovernments } from "@/lib/content";
import { PageHeader } from "@/components/shared/ui";

export const metadata: Metadata = { title: "Governments of Zambia" };

export default function GovernmentsPage() {
  const govs = getGovernments();
  return (
    <>
      <PageHeader title="Governments of the Republic" intro="Successive governments from independence to 2025. These records document structure and composition, not political commentary." crumbs={[["Timeline", "/timeline/"]]} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] text-left">
          <thead><tr className="border-b border-stone-400"><th className="py-2">Government</th><th>President</th><th>Years</th><th>Party</th></tr></thead>
          <tbody>
            {govs.map((g) => (
              <tr key={g.slug} className="border-b border-stone-200">
                <td className="py-2"><Link className="underline" href={`/timeline/governments/${g.slug}/`}>{g.title}</Link></td>
                <td>{g.president}</td>
                <td>{g.start}–{g.end ?? "present"}</td>
                <td>{g.party}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
