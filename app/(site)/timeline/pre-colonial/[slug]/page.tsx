import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPrecolonialChapters, find } from "@/lib/content";
import { PeriodChapterView } from "@/components/timeline/PeriodChapterView";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getPrecolonialChapters().map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = find(getPrecolonialChapters(), (await params).slug);
  return { title: c ? `${c.title} — Pre-colonial Zambia` : undefined };
}

export default async function PrecolonialChapterPage({ params }: P) {
  const view = PeriodChapterView({ periodSlug: "b-pre-colonial", slug: (await params).slug });
  if (!view) notFound();
  return view;
}
