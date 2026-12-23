import type { Metadata } from "next";
import Link from "next/link";
import { getCommunities } from "@/lib/content";
import { ROYAL_ESTABLISHMENTS } from "@/lib/royal-establishments";
import { PageHeader } from "@/components/shared/ui";
import { PlacesMap, type PlacePin } from "@/components/historical-maps/PlacesMap";

export const metadata: Metadata = { title: "Centralised and decentralised societies" };

export default function SocietiesPage() {
  const cs = getCommunities().filter((c) => c.governance !== "unclassified");
  const group = (g: string) => cs.filter((c) => c.governance === g);
  const royalPins: PlacePin[] = ROYAL_ESTABLISHMENTS.map((r) => ({
    slug: r.slug,
    title: r.title,
    category: "royal",
    lat: r.lat,
    lon: r.lon,
    summary: r.summary,
    period: r.province,
    periodLabel: `${r.rank} · ${r.communityLabel} · ${r.seat}`,
    href: r.href,
    color: "#b45309",
  }));

  return (
    <>
      <PageHeader
        title="Centralised and decentralised societies"
        intro="How Zambia's pre-colonial communities organised political authority. Political structures evolved over time in response to ecology, trade, and migration, so these classifications are contextual rather than permanent."
        crumbs={[["The 72 Tribes", "/tribes/"]]}
      />
      <section className="mb-10" aria-label="Map of Paramount and Senior Chief royal establishments">
        <h2 className="mb-2 font-serif text-2xl font-bold">Paramount &amp; Senior Chief royal establishments</h2>
        <PlacesMap places={royalPins} mode="royal" />
      </section>
      <div className="grid gap-6 md:grid-cols-3">
        <section className="index-card p-4">
          <h2 className="font-serif text-xl font-bold">Centralised kingdoms &amp; paramountcies</h2>
          <p className="mt-2 text-sm">
            Polities organised around a recognised monarch, paramount ruler, or confederate royal dynasty—supported by hereditary councillors, tribute networks, and royal regalia.
          </p>
          <ul className="mt-3 list-disc pl-5">
            {group("centralised").map((c) => (
              <li key={c.slug}><Link prefetch={false} className="underline" href={`/tribes/${c.slug}/`}>{c.name}</Link></li>
            ))}
          </ul>
        </section>

        <section className="index-card p-4">
          <h2 className="font-serif text-xl font-bold">Autonomous chieftaincies &amp; clan networks</h2>
          <p className="mt-2 text-sm">
            Societies combining senior aristocratic chieftaincies with dispersed matrilineal clan autonomy and without a single overarching national monarch.
          </p>
          <ul className="mt-3 list-disc pl-5">
            {group("mixed").map((c) => (
              <li key={c.slug}><Link prefetch={false} className="underline" href={`/tribes/${c.slug}/`}>{c.name}</Link></li>
            ))}
          </ul>
        </section>

        <section className="index-card p-4">
          <h2 className="font-serif text-xl font-bold">Decentralised / polycentric societies</h2>
          <p className="mt-2 text-sm">
            Societies where law, hospitality, and peace were maintained horizontally across dispersed clans, neighbourhood councils, age-grades, and earth or rain shrines (<em>malende</em>).
          </p>
          <ul className="mt-3 list-disc pl-5">
            {group("decentralised").map((c) => (
              <li key={c.slug}><Link prefetch={false} className="underline" href={`/tribes/${c.slug}/`}>{c.name}</Link></li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-10">
        <h2 className="font-serif text-2xl font-bold">In-depth pre-colonial chapters</h2>
        <ul className="mt-2 list-disc pl-5">
          <li><Link prefetch={false} className="underline" href="/timeline/pre-colonial/03-maravi-state-system-and-eastern-zambia/">The Maravi States, Undi&rsquo;s Kingdom &amp; Eastern Polities</Link></li>
          <li><Link prefetch={false} className="underline" href="/timeline/pre-colonial/04-luba-lunda-dispersal-bemba-and-kazembe/">The Luba-Lunda Dispersal: Bemba, Kazembe &amp; Northern Kingdoms</Link></li>
          <li><Link prefetch={false} className="underline" href="/timeline/pre-colonial/05-bulozi-upper-zambezi-and-western-societies/">Bulozi, the Upper Zambezi &amp; North-Western Societies</Link></li>
          <li><Link prefetch={false} className="underline" href="/timeline/pre-colonial/06-decentralised-societies-and-local-authority/">Decentralised Societies, Earth Shrines &amp; Consensus Governance</Link></li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-2xl font-bold">Traditional leadership and succession</h2>
        <p className="mt-2 max-w-3xl">
          Each community profile records documented rules of succession (matrilineal, patrilineal, bilateral, or positional), constitutional checks such as priestly or commoner councils (<em>Bakabilo</em>, <em>Kuta</em>, <em>Nkhoswe</em>), and historical transformations. Where succession histories are contested, multiple documented accounts are presented neutrally; this archive never adjudicates contemporary chieftaincy disputes.
        </p>
      </section>
    </>
  );
}
