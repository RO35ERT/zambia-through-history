import { getEvents, getFigures, getPlaces, getCommunities, getGovernments, getPeriods, getAllChapters } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const entry = (type: string, base: string, x: { slug: string; title: string; summary: string }) =>
    ({ type, title: x.title, summary: x.summary, href: `${base}${x.slug}/` });
  const index = [
    ...getPeriods().map((x) => entry("Period", "/timeline/", x)),
    ...getAllChapters().map((x) => ({ type: "Chapter", title: x.title, summary: x.summary, href: x.href })),
    ...getGovernments().map((x) => entry("Government", "/timeline/governments/", x)),
    ...getCommunities().map((x) => entry("Community", "/tribes/", x)),
    ...getFigures().map((x) => entry("Figure", "/historical-figures/", x)),
    ...getEvents().map((x) => entry("Event", "/major-events/", x)),
    ...getPlaces().map((x) => entry("Place", "/historical-places/", x)),
  ];
  return Response.json(index);
}
