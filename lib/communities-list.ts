export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/**
 * WORKING LIST of the commonly cited "72 tribes" of Zambia.
 * The number 72 is an organising framework; counts and classifications differ
 * between sources. This list must be reconciled against authoritative sources
 * during research (see research/source-register) before publication.
 */
export const COMMUNITY_NAMES: string[] = [
  "Aushi", "Bemba", "Bisa", "Bwile", "Chewa", "Chikunda", "Chishinga", "Chokwe", "Gowa", "Ila",
  "Iwa", "Kabende", "Kaonde", "Kunda", "Kwandi", "Kwandu", "Lala", "Lamba", "Lenje", "Leya",
  "Lima", "Lozi", "Luano", "Luchazi", "Lumbu", "Lunda (Northern)", "Lunda (Ndembu)", "Lungu", "Luvale", "Mambwe",
  "Mashasha", "Mbowe", "Mbukushu", "Mbunda", "Mukulu", "Mwanga", "Nkoya", "Namwanga", "Nsenga", "Twa",
  "Ngoni", "Ngumbo", "Nyengo", "Nyika", "Pimbwe", "Sala", "Senga", "Shanjo", "Shila", "Simaa",
  "Soli", "Subiya", "Swaka", "Tabwa", "Tambo", "Tonga", "Toka", "Totela", "Tumbuka", "Unga",
  "Wandya", "Yombe", "Imilangu", "Mushili", "Fwe", "Mbala", "Ambo", "Kosa", "Lundwe", "Bena Mukuni",
  "Nyanja", "Chila",
];
