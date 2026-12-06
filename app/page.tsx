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
      <section className="mb-10 max-w-2xl">
        <p className="catalog-ref">Finding aid</p>
        <h1 className="mt-1 font-serif text-3xl font-bold md:text-4xl">Zambia, from prehistory to 2025</h1>
        <p className="mt-3 text-lg italic text-[var(--ink-soft)]">Follow the timeline and select any entry to open its record. Entries marked draft are not yet verified.</p>
      </section>

      <ol className="zth-timeline">
        {items.map((it) => (
          <li key={`${it.kind}-${it.href}`} className="zth-tl-item">
            <span className="zth-tl-year mono">{it.year}</span>
            <Link href={it.href} className="zth-tl-card no-underline">
              <span className="catalog-ref">{it.kind}</span>
              <span className="mt-0.5 block font-serif text-lg font-bold">{it.title}</span>
              <span className="block text-sm text-[var(--ink-soft)]">{it.text}</span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
