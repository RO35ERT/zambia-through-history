import type { Government } from "@/lib/types";

/** Government → Ministry → Minister → Deputy Minister, as a nested list (works without JavaScript). */
export function CabinetChart({ government }: { government: Government }) {
  if (!government.cabinet.length) {
    return <p className="mt-2 text-stone-600">Cabinet composition has not been researched yet. Ministries differ between governments, so none are assumed.</p>;
  }
  return (
    <ul className="mt-2 border-l-2 border-amber-700 pl-4">
      <li className="font-semibold">{government.president} (President)
        <ul className="mt-2 ml-4 space-y-2 border-l pl-4 font-normal">
          {government.cabinet.map((m) => (
            <li key={m.name}>
              <strong>{m.name}</strong>
              {m.minister && <> &mdash; {m.minister}{m.period && ` (${m.period})`}</>}
              {m.deputies?.length ? <ul className="ml-4 list-disc pl-4 text-sm">{m.deputies.map((d) => <li key={d}>Deputy: {d}</li>)}</ul> : null}
            </li>
          ))}
        </ul>
      </li>
    </ul>
  );
}
