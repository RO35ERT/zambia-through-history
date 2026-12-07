import Link from "next/link";
import type { ReactNode } from "react";
import type { Status } from "@/lib/types";
import type { ArchivalPlateItem } from "@/lib/archive-plates";
import { getPlatesForRoute } from "@/lib/archive-plates";

export function ArchivalPlate({ plate, compact = false }: { plate: ArchivalPlateItem; compact?: boolean }) {
  return (
    <figure className={`archival-plate ${compact ? "" : "my-6 max-w-2xl"}`}>
      <div className="archival-plate-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={plate.src} alt={plate.alt} loading="lazy" className="archival-plate-img" />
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
    <header className="mb-8 border-b-4 border-double border-[var(--ink)] pb-5">
      <p className="catalog-ref">
        {crumbs?.length ? crumbs.map(([label, href]) => (
          <span key={href}><Link href={href}>{label}</Link> &rsaquo; </span>
        )) : "Collection"}
      </p>
      <div className="mt-1 flex flex-wrap items-start justify-between gap-3">
        <h1 className="font-serif text-3xl font-bold md:text-4xl">{title}</h1>
        {status && <StatusBadge status={status} />}
      </div>
      {intro && <p className="mt-3 max-w-3xl text-lg italic text-[var(--ink-soft)]">{intro}</p>}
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
      <h2 id="sources" className="catalog-ref">Sources and further reading</h2>
      <ul className="mt-2 list-disc pl-5 text-stone-700">
        {sources.map((s) => <li key={s}>{s}</li>)}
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
          <li key={i.href}><Link href={i.href} className="btn no-underline">{i.label}</Link></li>
        ))}
      </ul>
    </section>
  );
}

export function Card({ href, title, children }: { href: string; title: string; children?: ReactNode }) {
  return (
    <Link href={href} className="index-card p-4">
      <h3 className="font-serif text-lg font-bold">{title}</h3>
      {children && <div className="mt-1 text-sm text-stone-700">{children}</div>}
    </Link>
  );
}

export function Grid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}
