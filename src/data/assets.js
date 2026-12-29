/**
 * Draft picks, comparable contracts, transaction log.
 * All entries sourced; see meta.js SOURCES.
 */

/** Draft picks by year → round. own | traded {to, via} | extra {from} */
export const PICKS = {
  2027: {
    1: { own: true },
    2: { own: false, to: "VAN", via: "Sherwood trade, Jan 19, 2026" },
    3: { own: false, to: "BUF", via: "Hertl trade (VGK → WSH → BUF)" },
    4: { own: true },
    5: { own: false, to: "COL", via: "Blackwood trade, Dec 9, 2024", extra: [{ from: "CHI", via: "From CAR for Kyle Masters + 2026 4th, Jan 16, 2026" }] },
    6: { own: true },
    7: { own: false, to: "FLA", via: "Sturm trade, Mar 6, 2025" },
  },
  2028: {
    1: { own: true },
    2: { own: true },
    3: { own: false, to: "PIT", via: "Nedeljkovic trade, Jul 1, 2025" },
    4: { own: false, to: "CHI", via: "Allan trade, Jan 8, 2026" },
    5: { own: false, to: "WSH", via: "Desharnais trade (to PIT), Mar 5, 2025" },
    6: { own: true },
    7: { own: true, extra: [{ from: "CHI", via: "Allan trade, Jan 8, 2026" }] },
  },
  2029: { 1: { own: true }, 2: { own: true }, 3: { own: true }, 4: { own: true }, 5: { own: true }, 6: { own: true }, 7: { own: true } },
};
export const PICKS_SRC = ["capwages", "puckpedia", "spotracDraft", "wiki2027Draft", "wiki2028Draft"];

export const DRAFT_2026 = [
  { pick: 2,   key: "stenberg",  note: "Signed ELC Jul 2. On NHL roster." },
  { pick: 9,   key: "verhoeff",  note: "From OTT in the Eklund trade." },
  { pick: 21,  key: "lin",       note: "From PHI for #27, #62, #120." },
  { pick: 127, key: "knowling" },
  { pick: 174, key: "gustafson" },
  { pick: 201, key: "karmanov" },
];

/**
 * Comparable contracts for pending Sharks deals.
 * capAtSigning = league upper limit for the first season of the deal.
 */
export const COMPS = {
  smith: {
    title: "Will Smith", when: "RFA · summer 2027", ceiling: 20,
    comps: [
      { player: "Adam Fantilli", team: "CBJ", aav: 13.75, years: 6, signed: "Sep 24, 2026", cap: 104.0, context: "59 pts in 82 GP (25-26); 140 pts in 213 career GP", src: ["rmnbFantilli", "nhltrFantilli"] },
      { player: "Cutter Gauthier", team: "ANA", aav: 13.5, years: 6, signed: "Sep 15, 2026", cap: 104.0, context: "41 G, 69 pts (25-26)", src: ["fourthSmith"] },
      { player: "Macklin Celebrini", team: "SJS", aav: 18.8, years: 5, signed: "Jul 29, 2026", cap: 113.5, context: "45 G, 115 pts (25-26). Team ceiling.", src: ["espnCelebrini"] },
    ],
  },
  misa: {
    title: "Michael Misa", when: "RFA · summer 2028", ceiling: 20,
    comps: [
      { player: "Leo Carlsson", team: "ANA", aav: 18.0, years: 5, signed: "Jul 9, 2026", cap: 113.5, context: "Ducks matched a PHI offer sheet", src: ["research"] },
      { player: "Adam Fantilli", team: "CBJ", aav: 13.75, years: 6, signed: "Sep 24, 2026", cap: 104.0, context: "Top-3 pick C off ELC", src: ["rmnbFantilli"] },
      { player: "Cutter Gauthier", team: "ANA", aav: 13.5, years: 6, signed: "Sep 15, 2026", cap: 104.0, context: "Top-5 pick off ELC", src: ["fourthSmith"] },
    ],
  },
  stenberg: {
    title: "Ivar Stenberg", when: "RFA · summer 2029", ceiling: 20,
    comps: [
      { player: "Leo Carlsson", team: "ANA", aav: 18.0, years: 5, signed: "Jul 9, 2026", cap: 113.5, context: "Offer-sheet territory for a top pick", src: ["research"] },
      { player: "Adam Fantilli", team: "CBJ", aav: 13.75, years: 6, signed: "Sep 24, 2026", cap: 104.0, context: "Top-3 pick off ELC", src: ["rmnbFantilli"] },
    ],
  },
  dickinson: {
    title: "Sam Dickinson", when: "RFA · summer 2028", ceiling: 14,
    comps: [
      { player: "Lane Hutson", team: "MTL", aav: 8.85, years: 8, signed: "Oct 2025", cap: 104.0, context: "Top-pair LD, signed a year early", src: ["research"] },
      { player: "Pavel Mintyukov", team: "ANA", aav: 7.2, years: 5, signed: "Jul 5, 2026", cap: 104.0, context: "Signed before offer sheets could land", src: ["research"] },
      { player: "Simon Edvinsson", team: "DET", aav: null, range: [7.1, 9.55], years: 2, signed: "Dec 1, 2026 (offer sheet)", cap: 104.0, context: "SEA offer sheet; DET has a week to match. Friedman: 'higher end' of the range. SJ had pursued a trade.", src: ["sjhnDec1"] },
      { player: "Bowen Byram", team: "CHI", aav: 12.5, years: 6, signed: "Jul 1, 2026", cap: 113.5, context: "Veteran LD — upper bound, not a pure comp", src: ["research"] },
    ],
  },
  askarov: {
    title: "Yaroslav Askarov", when: "RFA · summer 2027", ceiling: 10,
    comps: [
      { player: "Dustin Wolf", team: "CGY", aav: 7.5, years: 7, signed: "2026", cap: 104.0, context: "Young starter, second contract", src: ["research"] },
    ],
    band: { lo: 4.0, hi: 5.5, label: "Bridge band" },
  },
  chernyshov: {
    title: "Igor Chernyshov", when: "RFA · summer 2028", ceiling: 8,
    comps: [
      { player: "Collin Graf", team: "SJS", aav: 4.25, years: 3, signed: "Jul 31, 2026", cap: 104.0, context: "In-house middle-six RFA", src: ["capwages"] },
      { player: "Kiefer Sherwood", team: "SJS", aav: 5.75, years: 5, signed: "Early 2026", cap: 104.0, context: "Power-winger UFA price", src: ["capwages"] },
    ],
  },
};

/** 2026 transaction log, newest last. */
export const MOVES = [
  { date: "2026-01-08", type: "trade", text: "Acquired D Nolan Allan from CHI (2028 4th to CHI; CHI 2028 7th to SJ)." },
  { date: "2026-01-19", type: "trade", text: "Acquired Kiefer Sherwood from VAN for a 2027 2nd." },
  { date: "2026-06-17", type: "trade", text: "Acquired D Michael Kesselring + #27 from BUF for #20." },
  { date: "2026-06-23", type: "trade", text: "Traded Eklund, Halttunen, Svoboda to OTT for #9." },
  { date: "2026-06-26", type: "trade", text: "Acquired #21 from PHI for #27, #62, #120." },
  { date: "2026-06-26", type: "draft", text: "Drafted Stenberg (2), Verhoeff (9), Lin (21), Knowling (127), Gustafson (174), Karmanov (201)." },
  { date: "2026-06-27", type: "sign",  text: "Ostapchuk 4yr × $2.35M." },
  { date: "2026-06-29", type: "sign",  text: "Kesselring 3yr / $13.5M." },
  { date: "2026-07-01", type: "sign",  text: "Marchment 5yr / $33.75M · Trouba 4yr / $33M · Comrie 2yr / $2.3M · Gasseau 2yr." },
  { date: "2026-07-01", type: "trade", text: "Acquired Darnell Nurse from EDM for Mukhamadullin + Sharp (no retention)." },
  { date: "2026-07-01", type: "out",   text: "UFAs left: Ferraro (WPG 3yr/$12M), Desharnais (WSH 4yr), Brossoit (ANA), Woo (ANA)." },
  { date: "2026-07-02", type: "sign",  text: "Stenberg 3yr ELC." },
  { date: "2026-07-29", type: "sign",  text: "Celebrini 5yr / $94M extension ($18.8M AAV, starts 27-28)." },
  { date: "2026-07-31", type: "sign",  text: "Graf 3yr / $12.75M." },
  { date: "2026-09-08", type: "sign",  text: "Samsonov 1yr two-way." },
  { date: "2026-09-16", type: "out",   text: "Klingberg (Sep 11) and Reaves (Sep 16) retired." },
  { date: "2026-10-28", type: "roster", text: "Chernyshov + Wennberg to IR; Hajek + Bystedt recalled; Cagnoni to AHL." },
  { date: "2026-11-26", type: "roster", text: "Lund + Cagnoni recalled from AHL San Jose; Leason + Hajek reassigned." },
  { date: "2026-12-04", type: "roster", text: "Sherwood activated off IR; Pohlkamp reassigned to AHL San Jose." },
  { date: "2026-12-13", type: "roster", text: "G Kyle Keyser (non-roster IR since September, upper body) placed on waivers." },
  { date: "2026-12-20", type: "roster", text: "Askarov to IR (hand); G Eric Comrie recalled from AHL San Jose." },
  { date: "2026-12-28", type: "roster", text: "Ostapchuk to IR (lower body); F Patrick Giles recalled; Chernyshov activated off IR and sent to AHL San Jose; Musty loaned to AHL San Jose." },
];
export const MOVES_SRC = ["nhlTrades", "nhlEklund", "scoreEklund", "nbcFA", "espnTx", "cbsTx", "phrNov26", "phrDec4", "phrKeyserDec13", "phrAskarovDec20", "ppDepth", "nhlRosterDec28", "wiki2026Draft"];
