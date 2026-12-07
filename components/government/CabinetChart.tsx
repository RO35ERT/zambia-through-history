import Link from "next/link";
import type { Government } from "@/lib/types";

function extractInitials(raw?: string): string {
  if (!raw) return "GRZ";
  const cleaned = raw
    .replace(/\([^)]*\)/g, "")
    .split(/[;/]/)[0]
    .replace(/\b(Dr\.|Prof\.|Brig\.-Gen\.|Lt\.-Gen\.|Gen\.|Rev\.|Eng\.|Hon\.|SC|QC)\b/gi, "")
    .trim();
  const parts = cleaned.split(/\s+/).filter((p) => /^[A-Za-z]/.test(p));
  if (parts.length === 0) return "GRZ";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Interactive archival organizational chart with portraits & historical briefs:
 * Government → President Dossier → Ministry Cards (Portrait/Monogram + Historical Brief + Expandable Succession Record).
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
        Organisational chart &amp; portfolio histories &middot; select &ldquo;Full portfolio dossier&rdquo; on any card for succession &amp; attribution
      </p>
      <div className="border-l-2 border-[var(--rust)] pl-4">
        {/* Head of State & Government Root Card */}
        <div className="index-card flex flex-col gap-4 p-4 sm:flex-row sm:items-start">
          {government.presidentImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={government.presidentImage}
              alt={`Archival portrait of ${government.president}`}
              className="h-24 w-20 shrink-0 border border-[var(--rule)] object-cover object-top"
              style={{ filter: "sepia(0.24) contrast(1.03)" }}
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-24 w-20 shrink-0 flex-col items-center justify-center border border-[var(--rule)] bg-[var(--paper)] text-center"
            >
              <span className="catalog-ref text-[10px]">GRZ</span>
              <span className="font-serif text-lg font-bold text-[var(--rust)]">
                {extractInitials(government.president)}
              </span>
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="catalog-ref">
              Head of State &amp; Government &middot; {government.start}–{government.end ?? "present (31 Dec 2025)"}
            </div>
            <div className="mt-0.5 font-serif text-lg font-bold">
              {government.presidentFigure ? (
                <Link className="underline hover:text-[var(--rust)]" href={`/historical-figures/${government.presidentFigure}/`}>
                  {government.president}
                </Link>
              ) : (
                government.president
              )}
            </div>
            {government.presidentHistory && (
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">
                {government.presidentHistory}
              </p>
            )}
            {government.presidentCredit && (
              <p className="catalog-ref mt-1.5 text-[10px] opacity-80">
                Portrait: {government.presidentCredit}
              </p>
            )}
          </div>
        </div>

        {/* Cabinet Ministries Grid */}
        <ul className="mt-4 grid gap-3.5 md:grid-cols-2">
          {government.cabinet.map((m) => {
            const initials = extractInitials(m.minister);
            return (
              <li key={`${m.name}-${m.minister ?? ""}`} className="index-card flex flex-col justify-between p-3.5">
                <div className="flex gap-3.5">
                  {m.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={m.image}
                      alt={`Portrait of ${m.minister ?? m.name}`}
                      loading="lazy"
                      className="h-20 w-16 shrink-0 border border-[var(--rule)] object-cover object-top"
                      style={{ filter: "sepia(0.24) contrast(1.03)" }}
                    />
                  ) : (
                    <div
                      title="Archival portrait awaiting National Archives / ZANIS rights clearance"
                      className="flex h-20 w-16 shrink-0 flex-col items-center justify-center border border-[var(--rule)] bg-[var(--paper)] text-center"
                    >
                      <span className="catalog-ref text-[9px] leading-none">CABINET</span>
                      <span className="mt-1 font-serif text-base font-bold text-[var(--rust)]">
                        {initials}
                      </span>
                      <span className="mt-1 text-[8px] uppercase tracking-wider text-[var(--ink-soft)]">
                        Archive
                      </span>
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="font-serif text-base font-bold leading-snug text-[var(--ink)]">
                      {m.name}
                    </div>
                    {m.minister && (
                      <div className="mt-0.5 text-sm font-medium text-[var(--rust)]">
                        {m.figureSlug ? (
                          <Link className="underline" href={`/historical-figures/${m.figureSlug}/`}>
                            {m.minister}
                          </Link>
                        ) : (
                          m.minister
                        )}
                      </div>
                    )}
                    {m.period && (
                      <div className="catalog-ref mt-0.5 text-[10px]">{m.period}</div>
                    )}
                  </div>
                </div>

                {m.history && (
                  <p className="mt-2.5 border-t border-dotted border-[var(--rule)] pt-2 text-xs leading-relaxed text-[var(--ink)]">
                    {m.history}
                  </p>
                )}

                <details className="mt-2.5 border-t border-[var(--rule)] pt-2">
                  <summary className="catalog-ref cursor-pointer select-none text-[10px] hover:text-[var(--rust)]">
                    Full portfolio dossier &amp; succession
                  </summary>
                  <dl className="mt-2 grid grid-cols-[6.75rem_1fr] gap-x-2 gap-y-1 text-xs">
                    <dt className="catalog-ref">Minister(s)</dt>
                    <dd>{m.minister ?? "To be verified"}</dd>
                    <dt className="catalog-ref">Portfolio</dt>
                    <dd>{m.name}</dd>
                    <dt className="catalog-ref">Administration</dt>
                    <dd>{government.title}</dd>
                    {m.period && (
                      <>
                        <dt className="catalog-ref">Tenure</dt>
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
                        <dt className="catalog-ref">Succession</dt>
                        <dd>{m.successor}</dd>
                      </>
                    )}
                    {m.deputies && m.deputies.length > 0 && (
                      <>
                        <dt className="catalog-ref">Deputies / State</dt>
                        <dd>{m.deputies.join("; ")}</dd>
                      </>
                    )}
                    {m.imageCredit && (
                      <>
                        <dt className="catalog-ref">Image credit</dt>
                        <dd>{m.imageCredit}</dd>
                      </>
                    )}
                  </dl>
                  {m.figureSlug && (
                    <p className="mt-2 text-xs">
                      <Link className="font-serif underline text-[var(--rust)]" href={`/historical-figures/${m.figureSlug}/`}>
                        Read full biographical profile &rarr;
                      </Link>
                    </p>
                  )}
                </details>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
