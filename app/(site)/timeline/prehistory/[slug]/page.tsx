import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPrehistoryChapters, find } from "@/lib/content";
import { PeriodChapterView } from "@/components/timeline/PeriodChapterView";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getPrehistoryChapters().map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = find(getPrehistoryChapters(), (await params).slug);
  return { title: c ? `${c.title} — Prehistoric Zambia` : undefined };
}

export default async function PrehistoryChapterPage({ params }: P) {
  const view = PeriodChapterView({ periodSlug: "a-prehistoric", slug: (await params).slug });
  if (!view) notFound();
  return view;
}
