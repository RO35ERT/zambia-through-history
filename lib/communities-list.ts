export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/**
 * WORKING LIST of Zambia's commonly recognised "72 tribes" (ethnic communities),
 * reconciled against W. V. Brelsford, The Tribes of Zambia (2nd ed., Lusaka, 1965)
 * and regional historical scholarship.
 *
 * As noted in Section 4.1 of the specification, the number 72 is the project's
 * organising framework; classifications and counts (72 vs. 73) vary across sources
 * and historical contexts, and many communities share ancestry, language, and history.
 */
export const COMMUNITY_NAMES: string[] = [
  "Ambo", "Aushi", "Bemba", "Bisa", "Bwile", "Chewa", "Chikunda", "Chishinga", "Chokwe", "Fungwe",
  "Fwe", "Gowa", "Ila", "Imilangu", "Iwa", "Kabende", "Kaonde", "Kunda", "Kwandi", "Kwandu",
  "Kwangwa", "Lala", "Lamba", "Lambya", "Lenje", "Leya", "Lima", "Lozi", "Luano", "Luchazi",
  "Lumbu", "Lunda (Ndembu)", "Lunda (Northern)", "Lundwe", "Lungu", "Luvale", "Makoma", "Mambwe", "Mashasha", "Mashi",
  "Mbowe", "Mbukushu", "Mbunda", "Mbwela", "Mukulu", "Namwanga", "Ngoni", "Ngumbo", "Nkoya", "Nsenga",
  "Nyengo", "Nyika", "Pimbwe", "Sala", "Seba", "Senga", "Shanjo", "Shila", "Simaa", "Soli",
  "Subiya", "Swaka", "Tabwa", "Tambo", "Toka", "Tonga", "Totela", "Tumbuka", "Twa", "Unga",
  "Wandya", "Yombe",
];
