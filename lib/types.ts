export type Status = "draft" | "stub" | "reviewed";
export type Certainty = "documented" | "traditional" | "approximate" | "disputed";
export type Evidence =
  | "archaeological"
  | "primary-document"
  | "secondary-research"
  | "oral-tradition"
  | "institutional-record"
  | "interpretation"
  | "disputed";

export interface Base {
  slug: string;
  title: string;
  status: Status;
  summary: string;
  html: string;
  sources: string[];
}

export interface Period extends Base {
  order: number;
  span: string;
  topics: string[];
}

export interface PrehistoryChapter extends Base {
  order: number;
  span: string;
  evidence: Evidence;
  places: string[];
  communities: string[];
  people: string[];
  events: string[];
  periodSlug: string;
  href: string;
}
export type PeriodChapter = PrehistoryChapter;

export interface Government extends Base {
  order: number;
  president: string;
  presidentImage?: string;
  presidentCredit?: string;
  presidentFigure?: string;
  presidentHistory?: string;
  vicePresidents: string[];
  start: number;
  end: number | null;
  party: string;
  headquarters: string;
  constitution: string;
  amendments: string[];
  cabinet: Ministry[];
}
export interface Ministry {
  name: string;
  minister?: string;
  image?: string;
  imageCredit?: string;
  figureSlug?: string;
  history?: string;
  deputies?: string[];
  period?: string;
  predecessor?: string;
  successor?: string;
}

export interface Election {
  year: number;
  type: string;
  winner: string;
  registeredVoters: number | null;
  turnout: string | null;
  note?: string;
}

export interface MigrationStep {
  title: string;
  place: string;
  lon: number;
  lat: number;
  period: string;
  certainty: Certainty;
  evidence: Evidence;
  description: string;
  sources: string[];
}
export interface Community extends Base {
  name: string;
  altNames: string[];
  language: string;
  region: string;
  governance: "centralised" | "decentralised" | "mixed" | "unclassified";
  related: string[];
  migration: MigrationStep[];
  settlement: { lon: number; lat: number; label: string } | null;
}
export interface Ceremony extends Base {
  community: string;
  location: string;
  season: string;
  lat: number;
  lon: number;
}

export interface Figure extends Base {
  born: string;
  died: string | null;
  birthplace: string;
  period: string;
  roles: string[];
  events: string[];
  places: string[];
  communities: string[];
  governments: string[];
}
export interface HistEvent extends Base {
  date: string;
  year: number;
  sort?: number;
  location: string;
  period: string;
  people: string[];
  places: string[];
  governments: string[];
  timeline: boolean;
}
export interface Place extends Base {
  category: PlaceCategory;
  lat: number;
  lon: number;
  coordinatesVerified: boolean;
  period: string;
  communities: string[];
  people: string[];
  events: string[];
}
export type PlaceCategory =
  | "archaeological"
  | "settlement"
  | "cultural"
  | "natural"
  | "colonial"
  | "monument"
  | "institution"
  | "industrial"
  | "infrastructure"
  | "political"
  | "town";
