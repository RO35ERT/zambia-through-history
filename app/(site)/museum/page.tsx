import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/ui";

export const metadata: Metadata = { title: "Museum" };

export default function Page() {
  return (
    <>
      <PageHeader title="Museum" intro="An optional section for curated exhibitions and historical objects." />
      <p>Coming soon.</p>
    </>
  );
}
