import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getIndependenceChapters, find } from "@/lib/content";
import { PeriodChapterView } from "@/components/timeline/PeriodChapterView";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getIndependenceChapters().map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = find(getIndependenceChapters(), (await params).slug);
  return { title: c ? `${c.title} — Independence Movement` : undefined };
}

export default async function IndependenceChapterPage({ params }: P) {
  const view = PeriodChapterView({ periodSlug: "d-independence-movement", slug: (await params).slug });
  if (!view) notFound();
  return view;
}
