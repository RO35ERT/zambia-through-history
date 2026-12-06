import Link from "next/link";

export const NAV: [string, string][] = [
  ["Timeline", "/timeline/"], ["The 72 Tribes", "/tribes/"], ["Figures", "/historical-figures/"],
  ["Events", "/major-events/"], ["Places", "/historical-places/"], ["About", "/about/"],
];
const MORE: [string, string][] = [["Archives", "/archives/"], ["Museum", "/museum/"], ["Search", "/search/"]];

export function SiteHeader() {
  return (
    <header className="h-[3.25rem] border-b border-[#b9733a]/40">
      <nav aria-label="Primary" className="mx-auto flex h-full max-w-6xl items-center gap-5 px-4">
        <Link href="/" className="mono text-sm font-bold" style={{ color: "#a8531f" }}>ZTH</Link>
        <ul className="mono flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase tracking-wide">
          {NAV.map(([label, href]) => (
            <li key={href}><Link href={href} className="no-underline hover:underline" style={{ color: "var(--ink)" }}>{label}</Link></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="h-10 py-2 text-center">
      <ul className="mono flex justify-center gap-4 text-xs uppercase">
        {MORE.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}
      </ul>
    </footer>
  );
}
