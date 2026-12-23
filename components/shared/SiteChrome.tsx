"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { OfflineArchiveStatus } from "@/components/shared/ServiceWorkerRegister";

export const NAV: [string, string][] = [
  ["Timeline", "/timeline/"],
  ["The 72 Tribes", "/tribes/"],
  ["Figures", "/historical-figures/"],
  ["Events", "/major-events/"],
  ["Places", "/historical-places/"],
  ["About", "/about/"],
];

export const MORE: [string, string][] = [
  ["Archives", "/archives/"],
  ["Museum", "/museum/"],
  ["Search", "/search/"],
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

/**
 * Progressive-enhancement masthead:
 * - Uses native HTML <details>/<summary> for the mobile/Fold drawer so the menu opens instantly
 *   at millisecond 0 on Slow-2G connections even before JavaScript finishes downloading.
 * - Uses prefetch={false} so navigation links never waste 2G bandwidth on background prefetches.
 */
export function SiteHeader() {
  const pathname = usePathname() || "/";
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (menuRef.current) menuRef.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuRef.current?.open) {
        menuRef.current.open = false;
        menuRef.current.querySelector("summary")?.focus();
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      const el = menuRef.current;
      if (el?.open && e.target instanceof Node && !el.contains(e.target)) {
        el.open = false;
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const searchActive = isActive(pathname, "/search/");

  return (
    <header className="sticky top-0 z-[1000] border-b border-[var(--rule)]/55 bg-[var(--paper-light)]/95 backdrop-blur-xs">
      <div className="mx-auto flex min-h-[3.25rem] max-w-7xl items-center justify-between gap-2 px-3 sm:px-5 lg:px-8">
        <Link
          href="/"
          prefetch={false}
          className="mono inline-flex min-h-10 items-center gap-2.5 py-1 text-sm font-bold text-[var(--rust)] no-underline hover:opacity-90"
        >
          <span className="border-b-2 border-[var(--rust)] pb-0.5 tracking-widest">ZTH</span>
          <span className="hidden border-l border-[var(--rule)]/65 pl-2.5 font-serif text-xs font-normal tracking-normal text-[var(--ink-soft)] xl:inline">
            Zambia Through History
          </span>
        </Link>

        {/* Tablet & Desktop Primary Navigation (768px+) */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="mono flex items-center gap-1 lg:gap-2 text-xs uppercase tracking-wide">
            {NAV.map(([label, href]) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    prefetch={false}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-9 items-center px-2 py-1 no-underline transition-colors lg:px-2.5 ${
                      active
                        ? "border-b-2 border-[var(--rust)] font-bold text-[var(--rust)]"
                        : "text-[var(--ink)] hover:text-[var(--rust)] hover:underline"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li className="ml-1 border-l border-[var(--rule)]/50 pl-2">
              <Link
                href="/search/"
                prefetch={false}
                aria-current={searchActive ? "page" : undefined}
                className={`btn inline-flex min-h-8 items-center px-2.5 py-1 text-[11px] no-underline ${
                  searchActive ? "btn-solid" : ""
                }`}
              >
                Search
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile & Foldable Zero-JS <details> Menu (< 768px, down to 280px Fold) */}
        <div className="flex items-center gap-1.5 md:hidden">
          <Link
            href="/search/"
            prefetch={false}
            aria-current={searchActive ? "page" : undefined}
            className={`mono inline-flex min-h-10 items-center border px-2.5 py-1 text-[11px] uppercase no-underline transition-colors ${
              searchActive
                ? "border-[var(--ink)] bg-[var(--ink)] font-bold text-[var(--paper-light)]"
                : "border-[var(--rule)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--rust)]"
            }`}
          >
            Search
          </Link>
          <details ref={menuRef} className="group">
            <summary className="mono inline-flex min-h-10 cursor-pointer list-none items-center gap-1.5 border border-[var(--ink)] bg-[var(--paper-light)] px-2.5 py-1 text-xs font-bold uppercase text-[var(--ink)] select-none transition-colors hover:bg-[var(--paper-dark)] [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Menu</span>
              <span className="hidden group-open:inline">Close</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="square"
                className="group-open:hidden"
              >
                <path d="M2 4h12M2 8h12M2 12h12" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="square"
                className="hidden group-open:inline"
              >
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              </svg>
            </summary>

            <nav
              id="zth-mobile-nav"
              aria-label="Mobile navigation"
              className="absolute right-0 left-0 top-full border-t-2 border-b-2 border-[var(--ink)] bg-[var(--paper-light)] px-3 py-3 shadow-md"
            >
              <p className="catalog-ref mb-1.5 px-1 text-[10px]">Primary Collections</p>
              <ul className="grid grid-cols-1 gap-1 min-[360px]:grid-cols-2">
                {NAV.map(([label, href]) => {
                  const active = isActive(pathname, href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        prefetch={false}
                        onClick={() => {
                          if (menuRef.current) menuRef.current.open = false;
                        }}
                        aria-current={active ? "page" : undefined}
                        className={`mono flex min-h-11 items-center justify-between border px-3 py-2 text-xs uppercase no-underline ${
                          active
                            ? "border-[var(--rust)] bg-[var(--paper-dark)] font-bold text-[var(--rust)]"
                            : "border-[var(--rule)]/60 bg-[var(--paper)]/60 text-[var(--ink)]"
                        }`}
                      >
                        <span>{label}</span>
                        <span aria-hidden="true">&rsaquo;</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <p className="catalog-ref mt-3 mb-1.5 px-1 text-[10px]">Repositories &amp; Tools</p>
              <ul className="grid grid-cols-1 gap-1 min-[340px]:grid-cols-3">
                {MORE.map(([label, href]) => {
                  const active = isActive(pathname, href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        prefetch={false}
                        onClick={() => {
                          if (menuRef.current) menuRef.current.open = false;
                        }}
                        className={`mono flex min-h-10 items-center justify-center border px-2 py-1.5 text-[11px] uppercase no-underline ${
                          active
                            ? "border-[var(--rust)] bg-[var(--paper-dark)] font-bold text-[var(--rust)]"
                            : "border-[var(--rule)]/60 bg-[var(--paper-light)] text-[var(--rust)]"
                        }`}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[#b9733a]/35 bg-[var(--paper-light)]/80 py-2.5 text-center">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-3 sm:flex-row sm:px-5 lg:px-8">
        <ul className="mono flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs uppercase">
          {MORE.map(([l, h]) => (
            <li key={h}>
              <Link href={h} prefetch={false} className="inline-flex min-h-8 items-center py-0.5 hover:underline">
                {l}
              </Link>
            </li>
          ))}
        </ul>
        <OfflineArchiveStatus />
      </div>
    </footer>
  );
}
