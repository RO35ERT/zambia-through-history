import Link from "next/link";
import type { ReactNode } from "react";
import type { Status } from "@/lib/types";
import type { ArchivalPlateItem } from "@/lib/archive-plates";
import { getPlatesForRoute } from "@/lib/archive-plates";
import { resolveSourceLink } from "@/lib/source-links";

export function ArchivalPlate({ plate, compact = false }: { plate: ArchivalPlateItem; compact?: boolean }) {
  return (
    <figure tabIndex={0} className={`archival-plate ${compact ? "" : "my-6 max-w-2xl"}`}>
      <div className="archival-plate-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={plate.src}
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          loading="lazy"
          decoding="async"
          className="archival-plate-img"
        />
      </div>
      <figcaption className="mt-2 text-xs leading-relaxed">
        <div className="catalog-ref flex flex-wrap justify-between gap-2">
          <span>Plate {plate.id}</span>
          <span>{plate.year}</span>
        </div>
        <p className="mt-1 font-serif text-sm font-bold text-[var(--ink)]">{plate.title}</p>
        <p className="mt-0.5 text-[var(--ink-soft)]">{plate.caption}</p>
        <p className="mt-1 italic text-[var(--ink-soft)]">Credit: {plate.credit}</p>
      </figcaption>
    </figure>
  );
}

export function RoutePlates({ route }: { route: string }) {
  const plates = getPlatesForRoute(route);
  if (!plates.length) return null;
  if (plates.length === 1) return <ArchivalPlate plate={plates[0]} />;
  return (
    <div className="my-6 grid gap-6 md:grid-cols-2">
      {plates.map((p) => (
        <ArchivalPlate key={p.id} plate={p} compact />
      ))}
    </div>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  const label = status === "reviewed" ? "Reviewed" : status === "stub" ? "Awaiting research" : "Draft: unverified";
  const color = status === "reviewed" ? "#2f5d2f" : "#9b1c1c";
  return <span className="stamp" style={{ color, borderColor: color }}>{label}</span>;
}

export function PageHeader({ title, intro, status, crumbs }: {
  title: string; intro?: string; status?: Status; crumbs?: [string, string][];
}) {
  return (
    <header className="mb-6 border-b-4 border-double border-[var(--ink)] pb-4 sm:mb-8 sm:pb-5">
      {crumbs && crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="catalog-ref mb-1.5">
          {crumbs.map(([label, href]) => (
            <span key={href}>
              <Link href={href} prefetch={false} className="hover:underline">
                {label}
              </Link>{" "}
              <span aria-hidden="true">&rsaquo;</span>{" "}
            </span>
          ))}
        </nav>
      )}
      <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-3">
        <h1 className="min-w-0 font-serif text-2xl leading-tight font-bold break-words sm:text-3xl md:text-4xl">{title}</h1>
        {status && <StatusBadge status={status} />}
      </div>
      {intro && <p className="mt-2.5 max-w-3xl text-base italic leading-relaxed text-[var(--ink-soft)] sm:mt-3 sm:text-lg">{intro}</p>}
    </header>
  );
}

export function Prose({ html }: { html: string }) {
  if (!html) return null;
  return <div className="prose-zth" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Sources({ sources }: { sources: string[] }) {
  return (
    <section className="index-card mt-10 p-4" aria-labelledby="sources">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="sources" className="catalog-ref">Sources &amp; external verification</h2>
        <span className="catalog-ref text-[10px]">Select any source to verify in external archive or catalog &nearr;</span>
      </div>
      <ul className="mt-3 space-y-2.5 pl-0 list-none text-sm text-[var(--ink)]">
        {sources.map((s) => {
          const resolved = resolveSourceLink(s);
          return (
            <li key={s} className="border-b border-dotted border-[var(--rule)] pb-2 last:border-b-0 last:pb-0">
              <a
                href={resolved.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--rust)] underline-offset-2 hover:text-[var(--rust)]"
              >
                {resolved.text} <span aria-hidden="true">&nearr;</span>
              </a>
              <span className="mt-1.5 flex flex-wrap items-center gap-1.5 sm:mt-0 sm:ml-2 sm:inline-flex align-baseline">
                <a
                  href={resolved.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="catalog-ref inline-block border border-[var(--rule)] bg-[var(--paper)] px-1.5 py-0.5 text-[10px] no-underline hover:border-[var(--rust)] hover:text-[var(--rust)]"
                >
                  Verify: {resolved.repository} &nearr;
                </a>
                {resolved.catalogHref && (
                  <a
                    href={resolved.catalogHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="catalog-ref inline-block border border-[var(--rule)] bg-[var(--paper)] px-1.5 py-0.5 text-[10px] no-underline hover:border-[var(--rust)] hover:text-[var(--rust)]"
                  >
                    {resolved.catalogLabel ?? "Library Catalog"} &nearr;
                  </a>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Related({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-8">
      <h2 className="catalog-ref">See also: {title}</h2>
      <ul className="mt-2 flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i.href}><Link href={i.href} prefetch={false} className="btn no-underline">{i.label}</Link></li>
        ))}
      </ul>
    </section>
  );
}

export function Card({ href, title, children }: { href: string; title: string; children?: ReactNode }) {
  return (
    <Link href={href} prefetch={false} className="index-card p-4">
      <h3 className="font-serif text-lg font-bold text-[var(--ink)]">{title}</h3>
      {children && <div className="mt-1 text-sm text-[var(--ink-soft)]">{children}</div>}
    </Link>
  );
}

export function Grid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}
