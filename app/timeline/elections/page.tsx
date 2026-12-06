import type { Metadata } from "next";
import { getElections } from "@/lib/content";
import { PageHeader } from "@/components/shared/ui";

export const metadata: Metadata = { title: "Elections" };

export default function ElectionsPage() {
  const elections = getElections();
  return (
    <>
      <PageHeader title="National elections" intro="Basic electoral records up to 2025. Voter numbers and turnout are shown only once reliable figures are confirmed. Where sources differ, the difference is noted." crumbs={[["Timeline", "/timeline/"]]} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left">
          <thead><tr className="border-b border-stone-400"><th className="py-2">Year</th><th>Type</th><th>Declared outcome</th><th>Registered voters</th><th>Turnout</th></tr></thead>
          <tbody>
            {elections.map((e) => (
              <tr key={`${e.year}-${e.type}`} className="border-b border-stone-200 align-top">
                <td className="py-2">{e.year}</td>
                <td>{e.type}</td>
                <td>{e.winner}{e.note && <div className="text-sm text-stone-600">{e.note}</div>}</td>
                <td>{e.registeredVoters?.toLocaleString("en") ?? "To be verified"}</td>
                <td>{e.turnout ?? "To be verified"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-stone-600">Status: draft. All records need verification against official sources.</p>
    </>
  );
}
