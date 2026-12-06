import Link from "next/link";
import { getPeriods, getEvents, getGovernments } from "@/lib/content";

interface Item { year: string; sort: number; title: string; text: string; href: string; kind: string }

const PERIOD_SORT: Record<string, number> = {
  "a-prehistoric": -100000, "b-pre-colonial": 500, "c-colonial": 1880, "d-independence-movement": 1953,
  "e-post-independence": 1964, "f-through-2025": 1991,
};
const PERIOD_YEAR: Record<string, string> = {
  "a-prehistoric": "Prehistory", "b-pre-colonial": "c. 500", "c-colonial": "1880s", "d-independence-movement": "1953",
  "e-post-independence": "1964", "f-through-2025": "1991",
};

export default function Home() {
  const items: Item[] = [
    ...getPeriods().map((p) => ({ year: PERIOD_YEAR[p.slug], sort: PERIOD_SORT[p.slug] - 0.5, title: p.title, text: p.summary, href: `/timeline/${p.slug}/`, kind: "Period" })),
    ...getEvents().map((e) => ({ year: String(e.year), sort: e.year, title: e.title, text: e.summary, href: `/major-events/${e.slug}/`, kind: "Event" })),
    ...getGovernments().map((g) => ({ year: String(g.start), sort: g.start + 0.2, title: g.title, text: `${g.president}, ${g.start} to ${g.end ?? "present"}.`, href: `/timeline/governments/${g.slug}/`, kind: "Government" })),
  ].sort((a, b) => a.sort - b.sort);

  return (
    <>
      <div className="zth-h" tabIndex={0} role="region" aria-label="Timeline, scrolls horizontally">
        <ol className="zth-h-list">
          {items.map((it, n) => (
            <li key={`${it.kind}-${it.href}`} className="zth-col" style={{ minHeight: `${4 + (n % 4) * 4.5}rem` }}>
              <span className="zth-year mono">{it.year}</span>
              <Link href={it.href} className="zth-flag no-underline" title={it.text}>
                <span className="font-serif text-base font-bold leading-tight">{it.title}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
