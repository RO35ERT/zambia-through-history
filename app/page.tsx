import Link from "next/link";
import { TimelineScroller } from "@/components/timeline/TimelineScroller";
import { getPeriods, getEvents } from "@/lib/content";

interface Item { year: string; sort: number; title: string; text: string; href: string; kind: string }

const PERIOD_SORT: Record<string, number> = {
  "a-prehistoric": -600000,
  "b-pre-colonial": 300,
  "c-colonial": 1880,
  "d-independence-movement": 1953,
  "e-post-independence": 1964.5,
  "f-through-2025": 1991.5,
};
const PERIOD_YEAR: Record<string, string> = {
  "a-prehistoric": "Prehistory",
  "b-pre-colonial": "c. 300 CE",
  "c-colonial": "1880s",
  "d-independence-movement": "1953",
  "e-post-independence": "1964",
  "f-through-2025": "1991–2025",
};

const TIERS = ["zth-tier-0", "zth-tier-1", "zth-tier-2", "zth-tier-3"] as const;

export default function Home() {
  const items: Item[] = [
    ...getPeriods().map((p) => ({
      year: PERIOD_YEAR[p.slug],
      sort: PERIOD_SORT[p.slug],
      title: p.title,
      text: p.summary,
      href: `/timeline/${p.slug}/`,
      kind: "Period",
    })),
    ...getEvents()
      .filter((e) => e.timeline && e.period !== "a-prehistoric")
      .map((e) => ({
        year: String(e.year),
        sort: e.year,
        title: e.title,
        text: e.summary,
        href: `/major-events/${e.slug}/`,
        kind: "Event",
      })),
  ].sort((a, b) => a.sort - b.sort);

  return (
    <TimelineScroller>
      <ol className="zth-h-list">
        {items.map((it, n) => (
          <li key={`${it.kind}-${it.href}`} className={`zth-col ${TIERS[n % 4]}`}>
            <span className="zth-year mono">{it.year}</span>
            <Link href={it.href} prefetch={false} className="zth-flag no-underline" title={it.text}>
              <span>{it.title}</span>
            </Link>
          </li>
        ))}
      </ol>
    </TimelineScroller>
  );
}
