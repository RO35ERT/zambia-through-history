import type { Government } from "@/lib/types";

/**
 * Interactive archival organizational chart:
 * Government → Ministry → Minister → Period, Predecessor/Successor & Deputies/Ministers of State.
 * Built with native <details>/<summary> so it works with zero JavaScript.
 */
export function CabinetChart({ government }: { government: Government }) {
  if (!government.cabinet.length) {
    return (
      <p className="mt-2 text-[var(--ink-soft)]">
        Cabinet composition is awaiting verification from official Government Gazettes. Ministries differ between administrations, so none are assumed.
      </p>
    );
  }
  return (
    <div className="mt-3">
      <p className="catalog-ref mb-3">
        Organisational chart &middot; select any ministry to inspect portfolio leadership, tenure, and succession
      </p>
      <div className="border-l-2 border-[var(--rust)] pl-4">
        <div className="index-card inline-block px-4 py-2 font-serif font-bold">
          {government.president} <span className="catalog-ref ml-2">Head of State &amp; Government ({government.start}–{government.end ?? "present"})</span>
        </div>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {government.cabinet.map((m) => (
            <li key={`${m.name}-${m.minister ?? ""}`} className="index-card p-3">
              <details>
                <summary className="cursor-pointer font-serif font-bold">
                  {m.name}
                  {m.minister && (
                    <span className="mt-0.5 block font-sans text-sm font-normal text-[var(--ink-soft)]">
                      {m.minister} {m.period ? `(${m.period})` : ""}
                    </span>
                  )}
                </summary>
                <dl className="mt-3 grid grid-cols-[7.5rem_1fr] gap-x-2 gap-y-1 border-t border-[var(--rule)] pt-2 text-xs">
                  <dt className="catalog-ref">Minister</dt>
                  <dd>{m.minister ?? "To be verified"}</dd>
                  <dt className="catalog-ref">Portfolio</dt>
                  <dd>{m.name}</dd>
                  <dt className="catalog-ref">Administration</dt>
                  <dd>{government.title}</dd>
                  {m.period && (
                    <>
                      <dt className="catalog-ref">Period</dt>
                      <dd>{m.period}</dd>
                    </>
                  )}
                  {m.predecessor && (
                    <>
                      <dt className="catalog-ref">Predecessor</dt>
                      <dd>{m.predecessor}</dd>
                    </>
                  )}
                  {m.successor && (
                    <>
                      <dt className="catalog-ref">Successor</dt>
                      <dd>{m.successor}</dd>
                    </>
                  )}
                  {m.deputies && m.deputies.length > 0 && (
                    <>
                      <dt className="catalog-ref">Deputies / State</dt>
                      <dd>{m.deputies.join("; ")}</dd>
                    </>
                  )}
                </dl>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
