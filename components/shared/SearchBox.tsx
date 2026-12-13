"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Entry { type: string; title: string; summary: string; href: string }

export function SearchBox() {
  const [index, setIndex] = useState<Entry[] | null>(null);
  const [q, setQ] = useState("");
  useEffect(() => { fetch("/search-index.json").then((r) => r.json()).then(setIndex).catch(() => setIndex([])); }, []);
  const term = q.trim().toLowerCase();
  const results = term && index ? index.filter((e) => `${e.title} ${e.summary}`.toLowerCase().includes(term)).slice(0, 50) : [];
  return (
    <div>
      <label className="block"><span className="catalog-ref">Search the record</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} className="field mt-1 block w-full max-w-md" />
      </label>
      <p className="mt-2 text-sm text-stone-600" aria-live="polite">{term ? `${results.length} results` : index ? "Type to search." : "Loading index..."}</p>
      <ul className="mt-3 space-y-2">
        {results.map((r) => (
          <li key={r.href}><Link prefetch={false} href={r.href} className="font-semibold underline">{r.title}</Link> <span className="text-sm text-stone-600">({r.type})</span><div className="text-sm">{r.summary}</div></li>
        ))}
      </ul>
    </div>
  );
}
