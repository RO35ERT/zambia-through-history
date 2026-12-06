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
                <Link href="/" className="block text-center font-serif text-2xl font-bold uppercase tracking-[.2em] no-underline md:text-3xl" style={{ color: "var(--ink)" }}>
          Zambia Through History
        </Link>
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
    <footer className="mt-16 py-6 text-center">
      <ul className="mono flex justify-center gap-4 text-xs uppercase">
        {MORE.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}
      </ul>
    </footer>
  );
}
