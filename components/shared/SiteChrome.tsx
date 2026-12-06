import Link from "next/link";

export const NAV: [string, string][] = [
  ["Home", "/"], ["Timeline", "/timeline/"], ["The 72 Tribes", "/tribes/"],
  ["Historical Figures", "/historical-figures/"], ["Major Events", "/major-events/"],
  ["Historical Places", "/historical-places/"], ["Archives", "/archives/"],
  ["Museum", "/museum/"], ["About the Project", "/about/"], ["Search", "/search/"],
];

export function SiteHeader() {
  return (
    <header className="border-b border-stone-300 bg-stone-900 text-stone-50">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <Link href="/" className="font-serif text-xl font-bold">Zambia Through History</Link>
        <nav aria-label="Primary" className="mt-2">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {NAV.map(([label, href]) => (
              <li key={href}><Link href={href} className="underline-offset-4 hover:underline">{label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-stone-300 bg-stone-100 py-6 text-sm text-stone-700">
      <div className="mx-auto max-w-6xl px-4">
        <p>Zambia Through History, 2025 edition (in preparation). Research first, verification next, publication last.</p>
        <p className="mt-1">Content marked &ldquo;Draft&rdquo; has not been verified. Review by an institution is not an endorsement unless stated.</p>
      </div>
    </footer>
  );
}
