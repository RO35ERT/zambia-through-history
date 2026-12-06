import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/ui";

export const metadata: Metadata = { title: "Archives" };

export default function Page() {
  return (
    <>
      <PageHeader title="Archives" intro="Selected photographs, maps, documents and other archival resources, added once rights are cleared and sources verified." />
      <p>Coming soon.</p>
    </>
  );
}
