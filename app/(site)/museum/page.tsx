import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, ArchivalPlate } from "@/components/shared/ui";
import { ARCHIVE_PLATES } from "@/lib/archive-plates";

export const metadata: Metadata = { title: "Virtual Museum & Material Culture Exhibitions" };

const GALLERIES = [
  {
    code: "GALLERY I · PLEISTOCENE & HOLOCENE ARCHAEOLOGY",
    title: "Deep Time: Hominin Fossils, Structural Wood & Rock Art",
    era: "c. 476,000 – 2,000 years ago",
    plateIds: ["ZTH-PLT-001", "ZTH-PLT-003"],
    narrative:
      "Zambia holds two of humanity's benchmark Middle Pleistocene discoveries: the 476,000-year-old stone-tool-notched interlocking bushwillow structure preserved in waterlogged sands at Kalambo Falls—the oldest known structural carpentry on Earth—and the ~299,000-year-old Kabwe 1 ('Broken Hill') cranium unearthed in 1921, whose repatriation from London remains an active national heritage priority.",
    links: [
      { label: "Kalambo Falls Site", href: "/historical-places/kalambo-falls/" },
      { label: "Kabwe (Broken Hill)", href: "/historical-places/kabwe-broken-hill/" },
      { label: "Rock Art Traditions", href: "/timeline/prehistory/06-rock-art-traditions/" },
      { label: "Nachikufu Cave", href: "/historical-places/nachikufu-cave/" },
    ],
  },
  {
    code: "GALLERY II · PRE-COLONIAL KINGDOMS & LIVING REGALIA",
    title: "Royal Barges, Ancestral Masquerades & Iron Age Trade",
    era: "c. 1300 – 1900 CE",
    plateIds: ["ZTH-PLT-006", "ZTH-PLT-007"],
    narrative:
      "From the gold-and-copper-cross burials of fourteenth-century Ingombe Ilede on the Zambezi to the striped royal barge Nalikwanda of Bulozi and the sculpted wooden Pwo ancestral masks of North-Western mukanda/makishi traditions, pre-colonial Zambian societies fused ecology, metallurgy, long-distance trade, and sacred performance.",
    links: [
      { label: "Ingombe Ilede Emporium", href: "/historical-places/ngombe-ilede/" },
      { label: "Kuomboka Ceremony", href: "/tribes/ceremonies/kuomboka/" },
      { label: "Likumbi Lya Mize", href: "/tribes/ceremonies/likumbi-lya-mize/" },
      { label: "Umutomboko at Mwansabombwe", href: "/tribes/ceremonies/umutomboko/" },
    ],
  },
  {
    code: "GALLERY III · INDUSTRIAL COPPERBELT & ANTI-COLONIAL LIBERATION",
    title: "Railway Bridges, Shaft Headgear & the Breaking of Chains",
    era: "1890 – 24 October 1964",
    plateIds: ["ZTH-PLT-009", "ZTH-PLT-010", "ZTH-PLT-012", "ZTH-PLT-014"],
    narrative:
      "Colonial engineering reshaped the plateau—spanning the Zambezi gorge in 1905, sinking deep Copperbelt shafts at Luanshya, Nkana, Mufulira, and Nchanga, and damming Kariba at immense human cost to 57,000 displaced Gwembe Tonga villagers—while organized mineworkers, welfare societies, women militants, and Cha-Cha-Cha activists won sovereign independence in October 1964.",
    links: [
      { label: "Nkana Mine & Kitwe", href: "/historical-places/nkana-kitwe/" },
      { label: "Copperbelt Mineworkers' Strikes", href: "/major-events/copperbelt-strikes/" },
      { label: "Chilenje House 394", href: "/historical-places/chilenje-house-394/" },
      { label: "Cha-Cha-Cha Campaign (1961)", href: "/major-events/cha-cha-cha-1961/" },
    ],
  },
  {
    code: "GALLERY IV · SOVEREIGN NATIONHOOD & CONTEMPORARY INFRASTRUCTURE",
    title: "People's University, Uhuru Railway & Zambezi Corridors",
    era: "1964 – 31 December 2025",
    plateIds: ["ZTH-PLT-015", "ZTH-PLT-016", "ZTH-PLT-024"],
    narrative:
      "Post-independence material heritage spans the citizen-funded modernist campus of the University of Zambia (1966), the 1,860-kilometre TAZARA ('Uhuru') Railway forged to break Rhodesian UDI encirclement (1975), Heroes Acre honouring the 1993 fallen Chipolopolo generation, and the curved extradosed Kazungula Bridge across the Zambezi (2021).",
    links: [
      { label: "University of Zambia (UNZA)", href: "/historical-places/university-of-zambia-lusaka/" },
      { label: "TAZARA Railway (1975)", href: "/major-events/tazara-railway-1975/" },
      { label: "Heroes Acre Memorial", href: "/historical-places/heroes-acre-independence-stadium/" },
      { label: "Kazungula Bridge", href: "/historical-places/kazungula-bridge/" },
    ],
  },
];

const NATIONAL_MUSEUMS = [
  {
    name: "Livingstone Museum (est. 1934 as David Livingstone Memorial Museum)",
    city: "Livingstone, Southern Province",
    focus: "Zambia's oldest and largest national museum—custodian of Stone Age and Ingombe Ilede archaeological assemblages, pre-colonial ethnography, Luyana/Lozi royal artifacts, and David Livingstone manuscript collections.",
  },
  {
    name: "Moto Moto Museum (founded 1974 by Fr. Jean-Jacques Corbeil)",
    city: "Mbala, Northern Province",
    focus: (
      <>
        Renowned northern ethnographic, initiation (<em>chisungu</em>), musical-instrument, Bemba/Mambwe/Lungu material-culture, and Kalambo Basin prehistoric collections.
      </>
    ),
  },
  {
    name: "Lusaka National Museum (opened October 1996)",
    city: "Independence Avenue, Lusaka",
    focus: "Contemporary Zambian fine art and sculpture, urban social history, witchcraft/healing ethnography, and documentation of the 1950s–1991 liberation and pro-democracy struggles.",
  },
  {
    name: "Copperbelt Museum (est. 1962)",
    city: "Buteko Avenue, Ndola",
    focus: "Copperbelt geology, malachite and sulphide mineral specimens, pre-colonial Lamba copper-smelting furnaces, and twentieth-century industrial mining history.",
  },
  {
    name: "Chilenje House 394 & Nayuma Royal Museum",
    city: "Lusaka & Limulunga (Western Province)",
    focus: "Preserved 1960–1962 residence of Kenneth Kaunda in Old Chilenje alongside the Barotse Royal Establishment's Nayuma Museum at Limulunga documenting Kuomboka and floodplain statecraft.",
  },
];

export default function MuseumPage() {
  const plateMap = new Map(ARCHIVE_PLATES.map((p) => [p.id, p]));

  return (
    <>
      <PageHeader
        title="Virtual Museum & Curated Exhibitions"
        intro="Thematic exhibitions pairing verified visual plates with archaeological, royal, industrial, and post-independence material heritage—alongside a directory of Zambia's national museums."
      />

      <div className="space-y-12">
        {GALLERIES.map((g) => {
          const plates = g.plateIds.map((id) => plateMap.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));
          return (
            <section key={g.code} className="index-card p-5 md:p-6">
              <div className="catalog-ref flex flex-wrap justify-between gap-2">
                <span>{g.code}</span>
                <span>{g.era}</span>
              </div>
              <h2 className="mt-1 font-serif text-2xl font-bold">{g.title}</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink)]">{g.narrative}</p>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {plates.map((p) => (
                  <ArchivalPlate key={p.id} plate={p} compact />
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--rule)] pt-3">
                {g.links.map((l) => (
                  <Link prefetch={false} key={l.href} href={l.href} className="btn text-xs no-underline">
                    {l.label} &rarr;
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-bold">National &amp; Community Museums Directory</h2>
        <p className="catalog-ref mt-1">Physical Repositories in Zambia</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {NATIONAL_MUSEUMS.map((m) => (
            <div key={m.name} className="index-card p-4">
              <div className="catalog-ref">{m.city}</div>
              <h3 className="mt-1 font-serif text-base font-bold">{m.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink)]">{m.focus}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
