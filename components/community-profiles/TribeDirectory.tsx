"use client";
import Link from "next/link";
import { useState } from "react";

interface Item { slug: string; name: string; region: string; status: string; governance: string }

export function TribeDirectory({ items }: { items: Item[] }) {
  const [q, setQ] = useState("");
  const shown = items.filter((i) => i.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div>
      <label className="block">
        <span className="font-semibold">Search by name</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} className="mt-1 block w-full max-w-sm rounded border border-stone-400 bg-white px-3 py-2" />
      </label>
      <p className="mt-2 text-sm text-stone-600" aria-live="polite">{shown.length} of {items.length} communities</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <li key={i.slug} className="rounded border border-stone-300 bg-white p-3">
            <Link href={`/tribes/${i.slug}/`} className="font-serif text-lg font-bold underline">{i.name}</Link>
            <div className="text-sm text-stone-600">{i.region}</div>
            <div className="text-xs text-stone-500">{i.status === "stub" ? "Awaiting research" : "Draft profile"}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
