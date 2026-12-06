import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/ui";
import { SearchBox } from "@/components/shared/SearchBox";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  return (<><PageHeader title="Search" intro="Search across periods, governments, communities, people, events and places." /><SearchBox /></>);
}
