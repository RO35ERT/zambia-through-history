import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getColonialChapters, find } from "@/lib/content";
import { PeriodChapterView } from "@/components/timeline/PeriodChapterView";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getColonialChapters().map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = find(getColonialChapters(), (await params).slug);
  return { title: c ? `${c.title} — Colonial Zambia / Northern Rhodesia` : undefined };
}

export default async function ColonialChapterPage({ params }: P) {
  const view = PeriodChapterView({ periodSlug: "c-colonial", slug: (await params).slug });
  if (!view) notFound();
  return view;
}
