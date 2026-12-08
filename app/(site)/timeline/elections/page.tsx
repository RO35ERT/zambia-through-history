import type { Metadata } from "next";
import { getElections } from "@/lib/content";
import { PageHeader, Sources } from "@/components/shared/ui";

export const metadata: Metadata = { title: "National Elections & Referenda (1964–2021)" };

const ELECTION_SOURCES = [
  "Electoral Commission of Zambia (ECZ), General Election, Presidential By-Election, and National Referendum Official Results Compendia (1996–2021)",
  "D. C. Mulford, Zambia: The Politics of Independence, 1957–1964 (Oxford University Press, 1967) — January 1964 universal-suffrage poll",
  "W. Tordoff (ed.), Politics in Zambia (Manchester University Press, 1974) — December 1968 general election & June 1969 constitutional referendum",
  "M. Bratton, 'Economic Crisis and Political Realignment in Zambia', Comparative Politics 24:4 (1992) & October 1991 transition returns",
  "Supreme Court of Zambia, Anderson Kambela Mazoka & Others v. Levy Patrick Mwanawasa & Others (SCZ Judgment No. 11 of 2005)",
  "N. Cheeseman & M. Hinfelaar, 'Parties, Platforms, and Political Mobilization: The Zambian Presidential Election of 2008', African Affairs 109:434 (2010)",
  "Constitution of Zambia (Amendment) Act, No. 2 of 2016 — 50%+1 presidential runoff threshold, running-mate ticket & fixed August election date",
];

export default function ElectionsPage() {
  const elections = getElections();
  return (
    <>
      <PageHeader
        title="National Elections & Constitutional Referenda (1964–2021)"
        intro="Chronological record of every universal-suffrage parliamentary and presidential election and national referendum from January 1964 up to the 31 December 2025 First Edition cut-off—spanning the multiparty First Republic (1964–1972), one-party Second Republic confirmation polls (1973–1988), and multiparty Third Republic (1991–2021)."
        status="draft"
        crumbs={[["Timeline", "/timeline/"]]}
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="index-card p-3.5">
          <div className="catalog-ref">Electoral System Shifts</div>
          <p className="mt-1 text-xs leading-relaxed">
            First-past-the-post pluralities (1964–1972 &amp; 1991–2015), one-party Yes/No presidential confirmations (1973–1988), and the <strong>50%+1 majoritarian &amp; running-mate rule</strong> enacted in January 2016.
          </p>
        </div>
        <div className="index-card p-3.5">
          <div className="catalog-ref">Three Ruling-Party Turnovers</div>
          <p className="mt-1 text-xs leading-relaxed">
            Peaceful incumbent defeats via the ballot box in <strong>October 1991</strong> (UNIP &rarr; MMD), <strong>September 2011</strong> (MMD &rarr; PF), and <strong>August 2021</strong> (PF &rarr; UPND).
          </p>
        </div>
        <div className="index-card p-3.5 sm:col-span-2 lg:col-span-1">
          <div className="catalog-ref">Turnout &amp; Roll Notes</div>
          <p className="mt-1 text-xs leading-relaxed">
            Where published ECZ total-ballot and valid-ballot turnout denominators differ (e.g. 2008, 2011, 2021), both figures and judicial petition outcomes are noted transparently.
          </p>
        </div>
      </div>

      {/* Mobile & Fold Stacked Archival Index Cards (< 768px — zero horizontal scroll) */}
      <div className="space-y-3.5 md:hidden">
        {elections.map((e) => (
          <article key={`${e.year}-${e.type}`} className="index-card p-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule)]/60 pb-1.5">
              <span className="font-serif text-xl font-bold text-[var(--rust)]">{e.year}</span>
              <span className="catalog-ref text-[10px]">Turnout: {e.turnout ?? "To be verified"}</span>
            </div>
            <h2 className="mt-1.5 font-serif text-sm font-bold leading-snug">{e.type}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink)]">{e.winner}</p>
            <div className="mt-2 border-t border-dotted border-[var(--rule)] pt-1.5 text-[11px] text-[var(--ink-soft)]">
              <span className="catalog-ref text-[10px]">Registered voters: </span>
              <span className="font-mono">{e.registeredVoters?.toLocaleString("en") ?? "To be verified"}</span>
            </div>
            {e.note && (
              <p className="mt-1.5 text-xs italic leading-relaxed text-[var(--ink-soft)]">{e.note}</p>
            )}
          </article>
        ))}
      </div>

      {/* Tablet & Desktop Comparative Table (768px+) */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b-2 border-[var(--ink)]">
              <th className="py-2 pr-3 font-serif">Year</th>
              <th className="py-2 pr-3 font-serif">Poll &amp; Constitutional Framework</th>
              <th className="py-2 pr-3 font-serif">Declared Outcome &amp; Archival Notes</th>
              <th className="py-2 pr-3 font-serif">Registered Voters</th>
              <th className="py-2 font-serif">Turnout</th>
            </tr>
          </thead>
          <tbody>
            {elections.map((e) => (
              <tr key={`${e.year}-${e.type}`} className="border-b border-[var(--rule)] align-top">
                <td className="py-3 pr-3 font-serif font-bold text-[var(--rust)]">{e.year}</td>
                <td className="py-3 pr-3 font-medium">{e.type}</td>
                <td className="py-3 pr-3">
                  <div>{e.winner}</div>
                  {e.note && <div className="mt-1 text-xs leading-relaxed text-[var(--ink-soft)]">{e.note}</div>}
                </td>
                <td className="py-3 pr-3 font-mono text-xs">{e.registeredVoters?.toLocaleString("en") ?? "To be verified"}</td>
                <td className="py-3 text-xs">{e.turnout ?? "To be verified"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Sources sources={ELECTION_SOURCES} />
    </>
  );
}
