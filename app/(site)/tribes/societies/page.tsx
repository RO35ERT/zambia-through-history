import type { Metadata } from "next";
import Link from "next/link";
import { getCommunities } from "@/lib/content";
import { PageHeader } from "@/components/shared/ui";

export const metadata: Metadata = { title: "Centralised and decentralised societies" };

export default function SocietiesPage() {
  const cs = getCommunities().filter((c) => c.governance !== "unclassified");
  const group = (g: string) => cs.filter((c) => c.governance === g);
  return (
    <>
      <PageHeader title="Centralised and decentralised societies" intro="How communities organised political authority. A society's type can change over time, so these are contextual labels, not permanent classifications." crumbs={[["The 72 Tribes", "/tribes/"]]} />
      <div className="grid gap-8 md:grid-cols-2">
        <section>
          <h2 className="font-serif text-2xl font-bold">Centralised</h2>
          <p>Established central authority such as a king or paramount ruler. Research covers hierarchy, kingship, administration, councils, succession, territory and relations with subordinate leaders.</p>
          <ul className="mt-2 list-disc pl-5">{group("centralised").map((c) => <li key={c.slug}><Link className="underline" href={`/tribes/${c.slug}/`}>{c.name}</Link></li>)}</ul>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-bold">Decentralised</h2>
          <p>Authority shared among local communities, lineages, elders or councils. Research covers local leadership, decision-making, kinship, conflict resolution and community organisation.</p>
          <ul className="mt-2 list-disc pl-5">{group("decentralised").map((c) => <li key={c.slug}><Link className="underline" href={`/tribes/${c.slug}/`}>{c.name}</Link></li>)}</ul>
        </section>
      </div>
      <section className="mt-10">
        <h2 className="font-serif text-2xl font-bold">Traditional leadership and succession</h2>
        <p className="max-w-3xl">Each profile will record how leaders are chosen, the roles of royal families and councils, and historical disputes. Disputed matters are shown with the different documented accounts; the project does not settle current leadership disputes.</p>
      </section>
    </>
  );
}
