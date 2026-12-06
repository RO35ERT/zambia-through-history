import Link from "next/link";
import { TimelineScroller } from "@/components/timeline/TimelineScroller";
import { getPeriods, getPrehistoryChapters, getEvents, getGovernments } from "@/lib/content";

interface Item { year: string; sort: number; title: string; text: string; href: string; kind: string }

const PERIOD_SORT: Record<string, number> = {
  "a-prehistoric": -600000,
  "b-pre-colonial": 300,
  "c-colonial": 1880,
  "d-independence-movement": 1953,
  "e-post-independence": 1964,
  "f-through-2025": 1991,
};
const PERIOD_YEAR: Record<string, string> = {
  "a-prehistoric": "Prehistory",
  "b-pre-colonial": "c. 300 CE",
  "c-colonial": "1880s",
  "d-independence-movement": "1953",
  "e-post-independence": "1964",
  "f-through-2025": "1991",
};
const PREHISTORY_META: Record<string, { year: string; sort: number }> = {
  "01-earlier-stone-age": { year: "476k+ ya", sort: -476000 },
  "02-middle-stone-age": { year: "~300k ya", sort: -300000 },
  "03-later-stone-age": { year: "~40k ya", sort: -40000 },
  "04-rock-art": { year: "LSA", sort: -15000 },
};

function formatEventYear(y: number): string {
  if (y <= -10000) return `~${Math.round(Math.abs(y) / 1000)}k ya`;
  if (y < 0) return `${Math.abs(y)} BCE`;
  if (y < 1000) return `c. ${y} CE`;
  return String(y);
}

export default function Home() {
  const prehistoryItems: Item[] = getPrehistoryChapters()
    .filter((c) => PREHISTORY_META[c.slug])
    .map((c) => ({
      year: PREHISTORY_META[c.slug].year,
      sort: PREHISTORY_META[c.slug].sort,
      title: c.title,
      text: c.summary,
      href: `/timeline/prehistory/${c.slug}/`,
      kind: "Prehistory",
    }));

  const items: Item[] = [
    ...getPeriods().map((p) => ({
      year: PERIOD_YEAR[p.slug],
      sort: PERIOD_SORT[p.slug] - 0.5,
      title: p.title,
      text: p.summary,
      href: `/timeline/${p.slug}/`,
      kind: "Period",
    })),
    ...prehistoryItems,
    ...getEvents().map((e) => ({
      year: formatEventYear(e.year),
      sort: e.year,
      title: e.title,
      text: e.summary,
      href: `/major-events/${e.slug}/`,
      kind: "Event",
    })),
    ...getGovernments().map((g) => ({
      year: String(g.start),
      sort: g.start + 0.2,
      title: g.title,
      text: `${g.president}, ${g.start} to ${g.end ?? "present"}.`,
      href: `/timeline/governments/${g.slug}/`,
      kind: "Government",
    })),
  ].sort((a, b) => a.sort - b.sort);

  return (
    <>
      <TimelineScroller>
        <ol className="zth-h-list">
          {items.map((it, n) => (
            <li key={`${it.kind}-${it.href}`} className="zth-col" style={{ minHeight: `${22 + (n % 4) * 12}vh` }}>
              <span className="zth-year mono">{it.year}</span>
              <Link href={it.href} className="zth-flag no-underline" title={it.text}>
                <span>{it.title}</span>
              </Link>
            </li>
          ))}
        </ol>
      </TimelineScroller>
    </>
  );
}
