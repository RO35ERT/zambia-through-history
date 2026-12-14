import fs from "node:fs";
import path from "node:path";
import {
  getPeriods,
  getAllChapters,
  getGovernments,
  getCommunities,
  getCeremonies,
  getFigures,
  getEvents,
  getPlaces,
} from "@/lib/content";

export const dynamic = "force-static";

function listWebImages(): string[] {
  const pubDir = path.join(process.cwd(), "public");
  const out: string[] = [];
  for (const sub of ["images/archive", "images/cabinet"]) {
    const dir = path.join(pubDir, sub);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).sort()) {
      if (/\.(webp|jpg|jpeg|png|svg)$/i.test(f)) {
        out.push(`/${sub}/${f}`);
      }
    }
  }
  return out;
}

export function GET() {
  const pages = Array.from(
    new Set([
      "/",
      "/about/",
      "/archives/",
      "/museum/",
      "/search/",
      "/timeline/",
      "/timeline/elections/",
      "/timeline/governments/",
      "/tribes/",
      "/tribes/societies/",
      "/tribes/ceremonies/",
      "/historical-figures/",
      "/major-events/",
      "/historical-places/",
      ...getPeriods().map((p) => `/timeline/${p.slug}/`),
      ...getAllChapters().map((c) => c.href),
      ...getGovernments().map((g) => `/timeline/governments/${g.slug}/`),
      ...getCommunities().map((c) => `/tribes/${c.slug}/`),
      ...getCeremonies().map((c) => `/tribes/ceremonies/${c.slug}/`),
      ...getFigures().map((f) => `/historical-figures/${f.slug}/`),
      ...getEvents().map((e) => `/major-events/${e.slug}/`),
      ...getPlaces().map((p) => `/historical-places/${p.slug}/`),
    ])
  );

  const assets = [
    "/search-index.json",
    "/manifest.webmanifest",
    ...listWebImages(),
  ];

  return Response.json({
    version: "zth-2025-ed-v2",
    totalPages: pages.length,
    pages,
    assets,
  });
}
