"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Entry { type: string; title: string; summary: string; href: string }

const SUGGESTIONS = ["Kaunda", "Bemba", "Kalambo", "Copperbelt", "Kuomboka", "TAZARA"];

export function SearchBox() {
  const [index, setIndex] = useState<Entry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [q, setQ] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/search-index.json")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data: Entry[]) => {
        if (active) setIndex(data);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  function retryLoad() {
    setFailed(false);
    setIndex(null);
    setAttempt((n) => n + 1);
  }

  const term = q.trim().toLowerCase();
  const results =
    term && index
      ? index.filter((e) => `${e.title} ${e.summary} ${e.type}`.toLowerCase().includes(term)).slice(0, 50)
      : [];

  return (
    <div>
      <div className="max-w-lg">
        <label htmlFor="zth-search-input" className="catalog-ref block">
          Search the record
        </label>
        <div className="mt-1.5 flex gap-2">
          <input
            id="zth-search-input"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. Kalambo, Bemba, Kaunda, Kuomboka..."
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

      {failed ? (
        <div className="index-card mt-4 max-w-lg p-4" role="alert">
          <p className="font-serif text-sm font-bold text-[var(--rust)]">
            The search index could not be loaded.
          </p>
          <p className="mt-1 text-xs text-[var(--ink-soft)]">
            Check your connection or retry loading the archive catalog.
          </p>
          <button type="button" onClick={retryLoad} className="btn btn-solid mt-3">
            Retry loading index
          </button>
        </div>
      ) : (
        <p className="mt-2.5 text-sm text-[var(--ink-soft)] tabular-nums" aria-live="polite">
          {term
            ? `${results.length} ${results.length === 1 ? "result" : "results"}${results.length === 50 ? " (showing first 50)" : ""}`
            : index
              ? `${index.length} archival records indexed. Type a keyword to search.`
              : "Loading archive index…"}
        </p>
      )}

      {!term && index && !failed && (
        <div className="mt-4">
          <span className="catalog-ref block">Suggested starting queries</span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => setQ(s)} className="btn text-xs">
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {term && index && results.length === 0 && (
        <div className="index-card mt-4 max-w-lg p-4">
          <p className="font-serif text-base font-bold text-[var(--ink)]">
            No records match &ldquo;{q.trim()}&rdquo;
          </p>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            Try a shorter keyword, a community name, a province, or an era (for example: Bemba, Lusaka, 1964).
          </p>
          <button type="button" onClick={() => setQ("")} className="btn mt-3">
            Clear search
          </button>
        </div>
      )}

      {results.length > 0 && (
        <ul className="mt-4 max-w-3xl divide-y divide-dotted divide-[var(--rule)] border-t border-[var(--rule)]">
          {results.map((r) => (
            <li key={r.href} className="py-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <Link prefetch={false} href={r.href} className="font-serif text-base font-bold underline hover:text-[var(--rust)]">
                  {r.title}
                </Link>
                <span className="catalog-ref border border-[var(--rule)]/70 bg-[var(--paper-light)] px-1.5 py-0.5 text-[10px]">
                  {r.type}
                </span>
              </div>
              {r.summary && <p className="mt-1 text-sm leading-relaxed text-[var(--ink-soft)]">{r.summary}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
