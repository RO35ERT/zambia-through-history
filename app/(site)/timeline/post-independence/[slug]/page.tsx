import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPostIndependenceChapters, find } from "@/lib/content";
import { PeriodChapterView } from "@/components/timeline/PeriodChapterView";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getPostIndependenceChapters().map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = find(getPostIndependenceChapters(), (await params).slug);
  return { title: c ? `${c.title} — Post-independence Zambia` : undefined };
}

export default async function PostIndependenceChapterPage({ params }: P) {
  const view = PeriodChapterView({ periodSlug: "e-post-independence", slug: (await params).slug });
  if (!view) notFound();
  return view;
}
