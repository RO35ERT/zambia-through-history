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
      <div className="mb-6 flex flex-wrap gap-2">
        <Link prefetch={false} href="/tribes/societies/" className="btn no-underline">Centralised &amp; decentralised societies</Link>
        <Link prefetch={false} href="/tribes/ceremonies/" className="btn no-underline">Traditional ceremonies</Link>
      </div>
      <TribeDirectory items={items} />
    </>
  );
}
