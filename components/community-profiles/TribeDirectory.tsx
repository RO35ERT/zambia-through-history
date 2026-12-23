"use client";
import Link from "next/link";
import { useState } from "react";

interface Item { slug: string; name: string; region: string; status: string; governance: string }

export function TribeDirectory({ items }: { items: Item[] }) {
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const shown = term
    ? items.filter((i) => `${i.name} ${i.region}`.toLowerCase().includes(term))
    : items;

  return (
    <div>
      <div className="max-w-md">
        <label htmlFor="zth-tribe-filter" className="catalog-ref block">
          Filter by community name or region
        </label>
        <div className="mt-1.5 flex gap-2">
          <input
            id="zth-tribe-filter"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. Bemba, Lozi, Copperbelt, Luapula..."
            autoComplete="off"
            className="field min-w-0 flex-1"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} className="btn shrink-0">
              Clear
            </button>
          )}
        </div>
      </div>

      <p className="mt-2.5 text-sm text-[var(--ink-soft)] tabular-nums" aria-live="polite">
        {shown.length} of {items.length} communities
      </p>

      {shown.length === 0 ? (
        <div className="index-card mt-4 max-w-md p-4">
          <p className="font-serif text-base font-bold text-[var(--ink)]">
            No communities match &ldquo;{q.trim()}&rdquo;
          </p>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            Try searching by another community name or province.
          </p>
          <button type="button" onClick={() => setQ("")} className="btn mt-3">
            Show all {items.length} communities
          </button>
        </div>
      ) : (
        <ul className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((i) => (
            <li key={i.slug} className="flex">
              <Link
                href={`/tribes/${i.slug}/`}
                prefetch={false}
                className="index-card flex w-full flex-col justify-between p-4"
              >
                <div>
                  <h2 className="font-serif text-lg font-bold text-[var(--ink)]">{i.name}</h2>
                  <p className="mt-1 text-sm leading-snug text-[var(--ink-soft)]">{i.region}</p>
                </div>
                <p className="catalog-ref mt-2.5 text-[10px]">
                  {i.status === "reviewed"
                    ? "Reviewed"
                    : i.status === "stub"
                      ? "Awaiting research"
                      : "Draft profile"}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
