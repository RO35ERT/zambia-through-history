import type { Metadata } from "next";
import Link from "next/link";
import { getCommunities } from "@/lib/content";
import { PageHeader } from "@/components/shared/ui";
import { TribeDirectory } from "@/components/community-profiles/TribeDirectory";

export const metadata: Metadata = { title: "The 72 Tribes" };

export default function TribesPage() {
  const items = getCommunities().map(({ slug, name, region, status, governance }) => ({ slug, name, region, status, governance }));
  return (
    <>
      <PageHeader title="The 72 Tribes: origins and migrations" intro="The number 72 is the project's commonly recognised organising framework. Counts and classifications differ between sources, and communities often share ancestry, language and history." />
      <p className="mb-6 flex gap-4 underline">
        <Link href="/tribes/societies/">Centralised and decentralised societies</Link>
        <Link href="/tribes/ceremonies/">Traditional ceremonies</Link>
      </p>
      <TribeDirectory items={items} />
    </>
  );
}
