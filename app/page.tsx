import Link from "next/link";
import { TimelineScroller } from "@/components/timeline/TimelineScroller";
import { getPeriods, getEvents } from "@/lib/content";

interface Item { year: string; sort: number; title: string; text: string; href: string; kind: string }

const PERIOD_SORT: Record<string, number> = {
  "a-prehistoric": -600000,
  "b-pre-colonial": 300,
  "c-colonial": 1880,
  "d-independence-movement": 1953,
  "e-post-independence": 1964.9,
  "f-through-2025": 1991.5,
};
const PERIOD_YEAR: Record<string, string> = {
  "a-prehistoric": "Prehistory",
  "b-pre-colonial": "c. 300 CE",
  "c-colonial": "1880s",
  "d-independence-movement": "1953",
  "e-post-independence": "1964–1991",
  "f-through-2025": "1991–2025",
};
const EVENT_YEAR_LABEL: Record<string, string> = {
  "world-war-two-northern-rhodesia-1939-1945": "1939–1945",
  "barotseland-agreement-1964": "May 1964",
  "lumpa-uprising-1964": "Jul 1964",
  "independence-1964": "Oct 1964",
  "hell-run-and-udi-lifeline-1965-1968": "1965–1968",
  "kwacha-decimalization-1968-and-rebasing-2013": "Jan 1968",
  "mulungushi-matero-reforms-1968-1969": "Apr 1968",
  "nam-summit-1970-and-frontline-raids-1978": "1970 / 1978",
  "mufulira-mine-disaster-1970": "Sep 1970",
  "victoria-falls-bridge-talks-1975": "Aug 1975",
  "znbc-act-1987-and-broadcasting-evolution": "1987",
  "seoul-olympics-zambia-italy-1988": "1988",
  "christian-nation-declaration-1991": "Dec 1991",
  "privatization-and-zccm-1992-2000": "1992–2000",
  "debt-default-2020-and-el-nino-drought-2024": "2020–2024",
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
        year: EVENT_YEAR_LABEL[e.slug] ?? String(e.year),
        sort: e.sort ?? e.year,
        title: e.title,
        text: e.summary,
        href: `/major-events/${e.slug}/`,
        kind: "Event",
      })),
  ].sort((a, b) => a.sort - b.sort);

  return (
    <TimelineScroller>
      <h1 className="sr-only">Zambia Through History: Chronological Timeline from Prehistory to 2025</h1>
      <ol className="zth-h-list">
        {items.map((it, n) => (
          <li
            key={`${it.kind}-${it.href}`}
            className={`zth-col ${TIERS[n % 4]} ${it.kind === "Period" ? "zth-col-period" : ""}`}
          >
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
