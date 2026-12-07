export interface ResolvedSourceLink {
  /** Clean citation text displayed to the reader */
  text: string;
  /** Primary external verification URL (DOI, Official Archive, Full Text, Statute Portal, or Scholar Record) */
  href: string;
  /** Short badge identifying the verification repository */
  repository: string;
  /** Optional secondary library catalog verification URL (e.g., WorldCat for print monographs) */
  catalogHref?: string;
  catalogLabel?: string;
}

interface SourceRule {
  test: RegExp;
  href: string | ((citation: string) => string);
  repository: string;
  catalog?: boolean;
}

function scholarUrl(query: string): string {
  const cleaned = query
    .replace(/—.*$/, "")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return `https://scholar.google.com/scholar?q=${encodeURIComponent(cleaned)}`;
}

function worldCatUrl(query: string): string {
  const cleaned = query
    .replace(/—.*$/, "")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return `https://search.worldcat.org/search?q=${encodeURIComponent(cleaned)}`;
}

function zambiaLiiUrl(query: string): string {
  const cleaned = query.replace(/\(.*?\)/g, "").replace(/\s+/g, " ").trim();
  return `https://zambialii.org/search/?q=${encodeURIComponent(cleaned)}`;
}

/**
 * Curated canonical DOIs, digitized full-text archives, official statutory portals,
 * and institutional repositories for Zambian historical, archaeological, and legal sources.
 */
const CANONICAL_RULES: SourceRule[] = [
  // 1. Landmark Peer-Reviewed Journal DOIs (Nature, JHE, African Affairs, ROAPE, JRA, IJAHS, JAH)
  {
    test: /Barham.*structural use of wood.*Nature 622|Nature 622.*2023/i,
    href: "https://doi.org/10.1038/s41586-023-06557-9",
    repository: "Nature · DOI (Open Access)",
  },
  {
    test: /Gr[uü]n.*Dating the skull from Broken Hill.*Nature 580|Nature 580.*2020/i,
    href: "https://doi.org/10.1038/s41586-020-2165-4",
    repository: "Nature · DOI",
  },
  {
    test: /Lipson.*Ancient DNA and deep population structure.*Nature 603|Nature 603.*2022/i,
    href: "https://doi.org/10.1038/s41586-022-04430-9",
    repository: "Nature · DOI (Open Access)",
  },
  {
    test: /Barham.*Systematic pigment use.*Twin Rivers|Journal of Human Evolution.*2002/i,
    href: "https://doi.org/10.1006/jhev.2002.0597",
    repository: "J. Human Evolution · DOI",
  },
  {
    test: /Cheeseman.*Hinfelaar.*Zambian Presidential Election of 2008|African Affairs 109:434/i,
    href: "https://doi.org/10.1093/afraf/adp070",
    repository: "Oxford Academic · DOI",
  },
  {
    test: /Larmer.*Fraser.*Of Cabbages and King Cobra|African Affairs 106:425/i,
    href: "https://doi.org/10.1093/afraf/adm058",
    repository: "Oxford Academic · DOI",
  },
  {
    test: /van Donge.*Plundering of Zambian Resources|African Affairs 108:430/i,
    href: "https://doi.org/10.1093/afraf/adn073",
    repository: "Oxford Academic · DOI",
  },
  {
    test: /Burnell.*Party System and Party Politics in Zambia|African Affairs 100:399/i,
    href: "https://doi.org/10.1093/afraf/100.399.239",
    repository: "Oxford Academic · DOI",
  },
  {
    test: /Craig.*Evaluating Privatisation in Zambia|Review of African Political Economy 27:85/i,
    href: "https://doi.org/10.1080/03056240008704472",
    repository: "ROAPE · DOI",
  },
  {
    test: /I\.\s*Phiri.*Christian Nation and Democracy|Journal of Religion in Africa 33:4/i,
    href: "https://doi.org/10.1163/157006603322665332",
    repository: "Brill · DOI",
  },
  {
    test: /Gould.*Strong Bar, Weak State|Development and Change 37:4/i,
    href: "https://doi.org/10.1111/j.1467-7660.2006.00506.x",
    repository: "Wiley · DOI",
  },
  {
    test: /Flint.*State-Building in Central Southern Africa|International Journal of African Historical Studies 36:2/i,
    href: "https://doi.org/10.2307/3559388",
    repository: "JSTOR · DOI",
  },

  // 2. Digitized Full-Text Primary & Classical Works (Internet Archive / Open Repositories)
  {
    test: /Livingstone.*Missionary Travels and Researches in South Africa/i,
    href: "https://archive.org/details/missionarytravel00liviuoft",
    repository: "Internet Archive · Full Text",
  },
  {
    test: /Livingstone.*Last Journals of David Livingstone/i,
    href: "https://archive.org/details/lastjournalsofda01livi",
    repository: "Internet Archive · Full Text",
  },
  {
    test: /Smith.*Dale.*Ila-Speaking Peoples of Northern Rhodesia/i,
    href: "https://archive.org/details/ilaspeakingpeopl01smituoft",
    repository: "Internet Archive · Full Text",
  },
  {
    test: /Gouldsbury.*Sheane.*Great Plateau of Northern Rhodesia/i,
    href: "https://archive.org/details/greatplateauofno00goulrich",
    repository: "Internet Archive · Full Text",
  },
  {
    test: /Coillard.*On the Threshold of Central Africa/i,
    href: "https://archive.org/details/onthresholdofcen00coil",
    repository: "Internet Archive · Full Text",
  },
  {
    test: /Burton.*Lands of Cazembe|Lacerda's Journey to Cazembe/i,
    href: "https://archive.org/details/landscazembelac00burtgoog",
    repository: "Internet Archive · Full Text",
  },
  {
    test: /Doke.*Lambas of Northern Rhodesia/i,
    href: "https://archive.org/details/lambasofnorthern0000doke",
    repository: "Internet Archive · Digitized Book",
  },
  {
    test: /Melland.*In Witch-Bound Africa/i,
    href: "https://archive.org/details/inwitchboundafri00melluoft",
    repository: "Internet Archive · Full Text",
  },
  {
    test: /Stirke.*Barotseland: Eight Years Among the Barotse/i,
    href: "https://archive.org/details/barotselandeight00stir",
    repository: "Internet Archive · Full Text",
  },
  {
    test: /von Rosen.*Tr[aä]skfolket/i,
    href: "https://archive.org/details/traskfolketvensk00rose",
    repository: "Internet Archive · Full Text",
  },
  {
    test: /Rakner.*Political and Economic Liberalisation in Zambia/i,
    href: "https://nai.diva-portal.org/smash/record.jsf?pid=diva2%3A240499",
    repository: "Nordic Africa Institute · Open PDF",
  },
  {
    test: /Chipande.*Chipolopolo/i,
    href: "https://d.lib.msu.edu/etd/3808",
    repository: "Michigan State Univ. · Open Thesis",
  },
  {
    test: /Brelsford.*Tribes of Zambia/i,
    href: "https://search.worldcat.org/search?q=ti%3A%22The+Tribes+of+Zambia%22+au%3ABrelsford",
    repository: "WorldCat Library Record",
    catalog: false,
  },

  // 3. Zambian Constitutions, Acts of Parliament, Judgments & Hansards (ZambiaLII & Parliament)
  {
    test: /Constitution of Zambia.*Act,?\s*No\.?\s*13 of 2025|Bill No\.?\s*7 of 2025/i,
    href: "https://www.parliament.gov.zm/node/add/bills",
    repository: "Parliament of Zambia · Bills & Acts",
  },
  {
    test: /Constitution of Zambia.*Act,?\s*No\.?\s*2 of 2016/i,
    href: "https://www.parliament.gov.zm/sites/default/files/documents/amendment_act/Constitution%20of%20Zambia%20%20%28Amendment%29%2C%202016-Act%20No.%202_0.pdf",
    repository: "Parliament of Zambia · Official Act PDF",
  },
  {
    test: /Penal Code \(Amendment\) Act,?\s*No\.?\s*25 of 2022|Access to Information Act,?\s*No\.?\s*24 of 2023/i,
    href: (s) => zambiaLiiUrl(s),
    repository: "ZambiaLII · Official Statute",
  },
  {
    test: /Supreme Court of Zambia|SCZ Judgment|Constitutional Court|Constitution of Zambia|Zambia Independence Order 1964|Barotseland Agreement 1964|Western Province \(Land/i,
    href: (s) => zambiaLiiUrl(s),
    repository: "ZambiaLII · Legal Archive",
  },
  {
    test: /National Assembly of Zambia|Parliamentary Debates|Hansard|Parliament of Zambia/i,
    href: "https://www.parliament.gov.zm/",
    repository: "National Assembly of Zambia",
  },
  {
    test: /Government of the Republic of Zambia Gazette|Government Gazettes/i,
    href: "https://zambialii.org/gazettes/",
    repository: "ZambiaLII · Government Gazettes",
  },

  // 4. Official Zambian & Multilateral Institutional Bodies
  {
    test: /Electoral Commission of Zambia|\bECZ\b/i,
    href: "https://www.elections.org.zm/",
    repository: "Electoral Commission of Zambia",
  },
  {
    test: /Zambia Statistics Agency|\bZamStats\b|2022 Census of Population/i,
    href: "https://www.zamstats.gov.zm/",
    repository: "ZamStats Official Portal",
  },
  {
    test: /ZAMPHIA|Zambia Population-based HIV Impact Assessment/i,
    href: "https://phia.icap.columbia.edu/countries/zambia/",
    repository: "ZAMPHIA Official Survey",
  },
  {
    test: /International Monetary Fund|\bIMF\b.*HIPC|\bIMF\b.*Debt|Common Framework Debt/i,
    href: "https://www.imf.org/en/Countries/ZMB",
    repository: "IMF · Zambia Country Dossier",
  },
  {
    test: /UNESCO Intangible Cultural Heritage/i,
    href: "https://ich.unesco.org/en/state/zambia-ZM",
    repository: "UNESCO ICH Official Dossier",
  },
  {
    test: /UNESCO World Heritage/i,
    href: "https://whc.unesco.org/en/statesparties/zm",
    repository: "UNESCO World Heritage Centre",
  },
  {
    test: /National Heritage Conservation Commission|\bNHCC\b|National Monuments Commission/i,
    href: (s) => (/Phillipson/i.test(s) ? scholarUrl(s) : "https://www.nhcc.org.zm/"),
    repository: "NHCC Zambia / Heritage Record",
    catalog: true,
  },
  {
    test: /National Archives of Zambia|\bNAZ\b|Colonial Office|Command Paper|Cmd\.\s*\d+|Cmnd\.\s*\d+|Monckton Commission|Bledisloe Commission|Hilton Young/i,
    href: (s) => `https://discovery.nationalarchives.gov.uk/results/r?_q=${encodeURIComponent(s.replace(/\(.*?\)/g, "").slice(0, 90))}`,
    repository: "National Archives Discovery",
    catalog: true,
  },
  {
    test: /National Olympic Committee of Zambia|\bNOCZ\b|Paris 2024|Atlanta 1996/i,
    href: "https://www.olympics.com/en/olympic-games/paris-2024/results/athletics/men-400m",
    repository: "Olympics Official Results",
  },
  {
    test: /Confederation of African Football|\bCAF\b.*2012/i,
    href: "https://www.cafonline.com/afcon/",
    repository: "CAF Official Archive",
  },
  {
    test: /Disaster Management and Mitigation Unit|\bDMMU\b/i,
    href: "https://www.dmmu.gov.zm/",
    repository: "DMMU Official Portal",
  },
  {
    test: /African Development Bank|\bAfDB\b.*Kazungula|Kazungula Bridge Project/i,
    href: "https://projectsportal.afdb.org/dataportal/VProject/show/P-Z1-DB0-081",
    repository: "AfDB Project Dossier",
  },
];

/**
 * Resolves any bibliography or archival citation string into a verifiable external URL
 * (exact DOI / open-access full text / official Zambian legal or institutional portal /
 * Google Scholar + WorldCat catalog lookup).
 */
export function resolveSourceLink(rawSource: string): ResolvedSourceLink {
  const trimmed = rawSource.trim();

  // 1. Explicit Markdown link `[Label](https://...)`
  const mdMatch = trimmed.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
  if (mdMatch) {
    return {
      text: mdMatch[1],
      href: mdMatch[2],
      repository: "Direct Source Link",
    };
  }

  // 2. Embedded raw URL inside string
  const urlMatch = trimmed.match(/(https?:\/\/\S+)/);
  if (urlMatch) {
    return {
      text: trimmed.replace(urlMatch[1], "").trim() || trimmed,
      href: urlMatch[1].replace(/[.,;)]+$/, ""),
      repository: "Direct Source Link",
    };
  }

  // 3. Match against curated canonical DOIs, statutes, digitized classics & official portals
  for (const rule of CANONICAL_RULES) {
    if (rule.test.test(trimmed)) {
      const href = typeof rule.href === "function" ? rule.href(trimmed) : rule.href;
      return {
        text: trimmed,
        href,
        repository: rule.repository,
        ...(rule.catalog
          ? { catalogHref: worldCatUrl(trimmed), catalogLabel: "WorldCat" }
          : {}),
      };
    }
  }

  // 4. Default scholarly & library verification lookup (Google Scholar + WorldCat)
  return {
    text: trimmed,
    href: scholarUrl(trimmed),
    repository: "Google Scholar",
    catalogHref: worldCatUrl(trimmed),
    catalogLabel: "WorldCat",
  };
}
