import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";
import type {
  Base, Period, PrehistoryChapter, Government, Election, Community, Ceremony, Figure, HistEvent, Place,
} from "./types";
import { COMMUNITY_NAMES, slugify } from "./communities-list";
import { CEREMONY_COORDS } from "./ceremony-coords";

const ROOT = path.join(process.cwd(), "content");

function render(md: string): string {
  return String(remark().use(remarkGfm).use(remarkHtml).processSync(md));
}

function readMd(file: string, slug: string): Record<string, unknown> & { html: string } {
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return { slug, status: "draft", sources: [], summary: "", ...data, html: render(content) } as never;
}

function loadDir<T>(dir: string): T[] {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md"))
    .map((f) => readMd(path.join(full, f), f.replace(/\.md$/, "")) as T);
}

const byTitle = (a: Base, b: Base) => a.title.localeCompare(b.title);

export const PERIOD_CHAPTER_DIRS: Record<string, { dir: string; base: string }> = {
  "a-prehistoric": { dir: "timeline/prehistory", base: "/timeline/prehistory/" },
  "b-pre-colonial": { dir: "timeline/pre-colonial", base: "/timeline/pre-colonial/" },
  "c-colonial": { dir: "timeline/colonial", base: "/timeline/colonial/" },
  "d-independence-movement": { dir: "timeline/independence-movement", base: "/timeline/independence-movement/" },
  "e-post-independence": { dir: "timeline/post-independence", base: "/timeline/post-independence/" },
  "f-through-2025": { dir: "timeline/through-2025", base: "/timeline/through-2025/" },
};

export function getPeriodChapters(periodSlug: string): PrehistoryChapter[] {
  const cfg = PERIOD_CHAPTER_DIRS[periodSlug];
  if (!cfg) return [];
  return loadDir<PrehistoryChapter>(cfg.dir)
    .map((c) => ({
      ...c,
      places: c.places ?? [],
      communities: c.communities ?? [],
      people: c.people ?? [],
      events: c.events ?? [],
      periodSlug,
      href: `${cfg.base}${c.slug}/`,
    }))
    .sort((a, b) => a.order - b.order);
}

export const getPrehistoryChapters = () => getPeriodChapters("a-prehistoric");
export const getPrecolonialChapters = () => getPeriodChapters("b-pre-colonial");
export const getColonialChapters = () => getPeriodChapters("c-colonial");
export const getIndependenceChapters = () => getPeriodChapters("d-independence-movement");
export const getPostIndependenceChapters = () => getPeriodChapters("e-post-independence");
export const getThrough2025Chapters = () => getPeriodChapters("f-through-2025");
export const getAllChapters = (): PrehistoryChapter[] =>
  Object.keys(PERIOD_CHAPTER_DIRS).flatMap((k) => getPeriodChapters(k));

export const getPeriods = () => loadDir<Period>("timeline").sort((a, b) => a.order - b.order);
export const getGovernments = () => loadDir<Government>("governments").sort((a, b) => a.order - b.order);
export const getFigures = () => loadDir<Figure>("historical-figures").sort(byTitle);
export const getEvents = () =>
  loadDir<HistEvent>("major-events").sort((a, b) => (a.sort ?? a.year) - (b.sort ?? b.year));
export const getPlaces = () => loadDir<Place>("historical-places").sort(byTitle);
export const getElections = (): Election[] =>
  JSON.parse(fs.readFileSync(path.join(ROOT, "elections", "elections.json"), "utf8"));

export function getCommunities(): Community[] {
  const dir = path.join(ROOT, "communities");
  const written = new Map<string, Community>();
  for (const entry of fs.readdirSync(dir)) {
    const idx = path.join(dir, entry, "index.md");
    if (fs.existsSync(idx)) written.set(entry, readMd(idx, entry) as unknown as Community);
  }
  return COMMUNITY_NAMES.map((name) => {
    const slug = slugify(name);
    const c = written.get(slug);
    if (c) return { ...c, migration: c.migration ?? [], settlement: c.settlement ?? null, altNames: c.altNames ?? [], related: c.related ?? [], name, title: name };
    return {
      slug, name, title: name, status: "stub", summary: "", html: "", sources: [], altNames: [],
      language: "To be researched", region: "To be researched", governance: "unclassified",
      related: [], migration: [], settlement: null,
    } as Community;
  });
}

export function getCeremonies(): Ceremony[] {
  const dir = path.join(ROOT, "communities");
  const out: Ceremony[] = [];
  for (const entry of fs.readdirSync(dir)) {
    const cdir = path.join(dir, entry, "ceremonies");
    if (!fs.existsSync(cdir)) continue;
    for (const f of fs.readdirSync(cdir).filter((x) => x.endsWith(".md"))) {
      const slug = f.replace(/\.md$/, "");
      const c = readMd(path.join(cdir, f), slug) as unknown as Ceremony;
      const coords = CEREMONY_COORDS[slug] ?? { lat: -13.5, lon: 27.8 };
      out.push({ ...c, community: entry, lat: c.lat ?? coords.lat, lon: c.lon ?? coords.lon });
    }
  }
  return out.sort(byTitle);
}

export const find = <T extends { slug: string }>(list: T[], slug: string) =>
  list.find((x) => x.slug === slug);
