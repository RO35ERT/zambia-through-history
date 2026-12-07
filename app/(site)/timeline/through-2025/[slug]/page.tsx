import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getThrough2025Chapters, find } from "@/lib/content";
import { PeriodChapterView } from "@/components/timeline/PeriodChapterView";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getThrough2025Chapters().map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = find(getThrough2025Chapters(), (await params).slug);
  return { title: c ? `${c.title} — Zambia through 2025` : undefined };
}

export default async function Through2025ChapterPage({ params }: P) {
  const view = PeriodChapterView({ periodSlug: "f-through-2025", slug: (await params).slug });
  if (!view) notFound();
  return view;
}
