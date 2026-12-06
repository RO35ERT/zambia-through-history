import Link from "next/link";
import type { ReactNode } from "react";
import type { Status } from "@/lib/types";

export function StatusBadge({ status }: { status: Status }) {
  const label = status === "reviewed" ? "Reviewed" : status === "stub" ? "Awaiting research" : "Draft: not yet verified";
  const cls = status === "reviewed" ? "bg-green-100 text-green-900" : "bg-amber-100 text-amber-900";
  return <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${cls}`}>{label}</span>;
}

export function PageHeader({ title, intro, status, crumbs }: {
  title: string; intro?: string; status?: Status; crumbs?: [string, string][];
}) {
  return (
    <header className="mb-8 border-b border-stone-300 pb-6">
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-3 text-sm text-stone-600">
          {crumbs.map(([label, href]) => (
            <span key={href}><Link href={href} className="underline">{label}</Link> / </span>
          ))}
        </nav>
      )}
      <h1 className="font-serif text-3xl font-bold md:text-4xl">{title}</h1>
      {status && <div className="mt-2"><StatusBadge status={status} /></div>}
      {intro && <p className="mt-3 max-w-3xl text-lg text-stone-700">{intro}</p>}
    </header>
  );
}

export function Prose({ html }: { html: string }) {
  if (!html) return null;
  return <div className="prose-zth" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Sources({ sources }: { sources: string[] }) {
  return (
    <section className="mt-10 border-t border-stone-300 pt-4" aria-labelledby="sources">
      <h2 id="sources" className="font-serif text-xl font-bold">Sources and further reading</h2>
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
      <h2 className="font-serif text-xl font-bold">{title}</h2>
      <ul className="mt-2 flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i.href}><Link href={i.href} className="inline-block rounded border border-stone-400 px-3 py-1 hover:bg-stone-200">{i.label}</Link></li>
        ))}
      </ul>
    </section>
  );
}

export function Card({ href, title, children }: { href: string; title: string; children?: ReactNode }) {
  return (
    <Link href={href} className="block rounded border border-stone-300 bg-white p-4 hover:border-amber-700 hover:shadow-sm">
      <h3 className="font-serif text-lg font-bold">{title}</h3>
      {children && <div className="mt-1 text-sm text-stone-700">{children}</div>}
    </Link>
  );
}

export function Grid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}
