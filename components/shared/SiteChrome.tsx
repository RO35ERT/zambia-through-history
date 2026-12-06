import Link from "next/link";

export const NAV: [string, string][] = [
  ["Timeline", "/timeline/"], ["The 72 Tribes", "/tribes/"], ["Figures", "/historical-figures/"],
  ["Events", "/major-events/"], ["Places", "/historical-places/"], ["About", "/about/"],
];
const MORE: [string, string][] = [["Archives", "/archives/"], ["Museum", "/museum/"], ["Search", "/search/"]];

export function SiteHeader() {
  return (
    <header className="masthead">
      <div className="mx-auto max-w-6xl px-4 pt-3 pb-2">
        <div className="catalog-ref flex flex-wrap justify-between gap-2 border-b border-[var(--rule)] pb-1">
          <span>National historical record</span>
          <span>Edition 2025 &middot; working draft</span>
        </div>
        <Link href="/" className="mt-3 block text-center font-serif text-3xl font-bold uppercase tracking-[.2em] no-underline md:text-5xl" style={{ color: "var(--ink)" }}>
          Zambia Through History
        </Link>
        <p className="text-center italic text-[var(--ink-soft)]">Prehistory to 31 December 2025</p>
        <nav aria-label="Primary" className="mt-3 border-t border-[var(--rule)] pt-2">
          <ul className="flex flex-wrap justify-center gap-x-1 gap-y-1 mono text-sm uppercase tracking-wide">
            {NAV.map(([label, href], i) => (
              <li key={href}>
                {i > 0 && <span aria-hidden className="mr-1 text-[var(--rule)]">|</span>}
                <Link href={href} className="px-1 hover:underline" style={{ color: "var(--ink)" }}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="rule-double mt-16 py-6 text-sm">
      <div className="mx-auto max-w-6xl px-4 text-[var(--ink-soft)]">
        <p className="catalog-ref">Zambia Through History &middot; Edition 2025 (in preparation)</p>
        <ul className="mono mt-2 flex gap-4 text-xs uppercase">{MORE.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul>
        <p className="mt-1">Research first. Verification next. Publication last.</p>
        <p>Records marked <span className="stamp">Draft</span> have not been verified. External review is not an endorsement unless stated.</p>
      </div>
    </footer>
  );
}
