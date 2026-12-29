/**
 * Player database — identity, contracts, projections.
 *
 * Money in $M (exact, e.g. 0.975). Seasons are start years (2026 = 26-27).
 * contracts[]: signed deals only. { type, start, end, aav, expiry: "RFA"|"UFA", ... }
 *   `start` is the first season the deal covers inside or before the model.
 * proj[]: model projections for seasons after the last signed deal.
 *   { start, years, aav, basis } — always shown as Projected, never as fact.
 * born: ISO date, or null when no source confirmed it (age then shows blank).
 * src: source ids from meta.js backing identity + contract.
 *
 * Line placement lives in plan.js. Special-team and leadership tags live in roles.js.
 */

const P = {
  // ───────────── FORWARDS ─────────────
  celebrini: {
    name: "Macklin Celebrini", born: "2006-06-13", pos: "C", shoots: "L", group: "nhl",
    draft: "2024 · R1 #1",
    contracts: [
      { type: "ELC", start: 2024, end: 2026, aav: 0.975, expiry: "RFA", note: "Up to $3.5M performance bonuses." },
      { type: "EXT", start: 2027, end: 2031, aav: 18.8, expiry: "UFA", signed: "2026-07-29",
        note: "5yr/$94M. $19.85M signing bonus in years 1–2. NMC in year 5." },
    ],
    src: ["hrRoster", "capwagesCelebrini", "espnCelebrini", "tsnCelebrini"],
  },
  smith: {
    name: "Will Smith", born: "2005-03-17", pos: "RW", shoots: "R", group: "nhl",
    draft: "2023 · R1 #4",
    contracts: [
      { type: "ELC", start: 2024, end: 2026, aav: 0.95, expiry: "RFA", note: "Up to $3.2M performance bonuses." },
    ],
    proj: [ { start: 2027, years: 7, aav: 13.0, basis: "Fantilli $13.75M×6, Gauthier $13.5M×6. Pagnotta: >$10M. 7yr is now his max term." } ],
    note: "Unsigned past ELC. Missed the 8-year window (Sept 15, 2026). Talks 'very loose' per Pagnotta (Oct 14).",
    src: ["hrRoster", "capwagesSmith", "cbsSmith", "fourthSmith"],
  },
  misa: {
    name: "Michael Misa", born: "2007-02-16", pos: "C", shoots: "L", group: "nhl", injury: "Day-to-day · upper body · hurt Dec 22 at SEA; out Dec 26 and 28",
    draft: "2025 · R1 #2",
    contracts: [ { type: "ELC", start: 2025, end: 2027, aav: 0.98625, expiry: "RFA", note: "Up to $3.25M bonuses. Waiver-exempt." } ],
    proj: [ { start: 2028, years: 7, aav: 12.0, basis: "Fantilli/Gauthier band, discounted until production is established." } ],
    src: ["hrRoster", "capwages", "thnMisaDec23", "dfoStenbergDec26", "ppDepth", "nhlBoxDec22"],
  },
  stenberg: {
    name: "Ivar Stenberg", born: "2007-09-30", pos: "LW", shoots: "L", group: "nhl",
    draft: "2026 · R1 #2",
    contracts: [ { type: "ELC", start: 2026, end: 2028, aav: 1.075, expiry: "RFA", signed: "2026-07-02", note: "Up to $3.25M bonuses. Both trackers list $1.075M, above the posted 2026 ELC max ($1M); reason not published." } ],
    proj: [ { start: 2029, years: 7, aav: 11.0, basis: "Top-2 pick on PP1 as a rookie. Carlsson $18M, Fantilli $13.75M set the ceiling." } ],
    src: ["hrRoster", "puckpedia", "capwages", "wikiStenberg", "ppMouElc"],
  },
  chernyshov: {
    name: "Igor Chernyshov", born: "2005-11-30", pos: "LW", shoots: "R", group: "nhl", note: "Off IR and assigned to AHL San Jose Dec 28 (PuckPedia).",
    draft: "2024 · R2 #33",
    contracts: [ { type: "ELC", start: 2025, end: 2027, aav: 0.945417, expiry: "RFA", signed: "2024-07-31", note: "3yr/$2.925M. Slid in 2024-25." } ],
    proj: [ { start: 2028, years: 5, aav: 4.0, basis: "Graf $4.25M is the in-house middle-six anchor." } ],
    src: ["hrRoster", "capwagesCherny", "insideTheRinkDec1", "rotowireChernyDec14", "phrChernyDec11", "puckpedia", "dfoLines", "ppDepth", "nhlRosterDec28"],
  },
  graf: {
    name: "Collin Graf", born: "2002-09-21", pos: "RW", shoots: "R", group: "nhl",
    contracts: [ { type: "STD", start: 2026, end: 2028, aav: 4.25, expiry: "RFA", signed: "2026-07-31", note: "3yr/$12.75M." } ],
    proj: [ { start: 2029, years: 4, aav: 5.0, basis: "Middle-six RFA raise." } ],
    src: ["hrRoster", "capwages"],
  },
  marchment: {
    name: "Mason Marchment", born: "1995-06-18", pos: "LW", shoots: "L", group: "nhl",
    acquired: "UFA signing, Jul 1, 2026",
    contracts: [ { type: "STD", start: 2026, end: 2030, aav: 6.75, expiry: "UFA", signed: "2026-07-01",
      note: "5yr/$33.75M. Full NTC through 27-28; M-NTC 16/13/13 teams after." } ],
    src: ["hrRoster", "nhlMarchment", "nbcFA", "capwages", "cbsMarchmentDec6", "phrDec7", "nhlBoxDec11"],
  },
  toffoli: {
    name: "Tyler Toffoli", born: "1992-04-24", pos: "RW", shoots: "R", group: "nhl",
    contracts: [ { type: "STD", start: 2024, end: 2027, aav: 6.0, expiry: "UFA", note: "NTC." } ],
    src: ["hrRoster", "capwages"],
  },
  wennberg: {
    name: "Alexander Wennberg", born: "1994-09-22", pos: "C", shoots: "L", group: "nhl",
    contracts: [ { type: "EXT", start: 2026, end: 2028, aav: 6.0, expiry: "UFA", signed: "2026-01-04",
      note: "Full NTC to Jun 30, 2028; 12-team M-NTC in 28-29." } ],
    src: ["hrRoster", "capwages"],
  },
  sherwood: {
    name: "Kiefer Sherwood", born: "1995-03-31", pos: "LW", shoots: "R", group: "nhl",
    acquired: "Trade from VAN, Jan 19, 2026 (2027 2nd)",
    contracts: [ { type: "EXT", start: 2026, end: 2030, aav: 5.75, expiry: "UFA",
      note: "5yr/$28.75M. Full NTC 26-27; M-NTC 16/13/10/5 after." } ],
    note: "Activated off IR Dec 4 after missing eight games (arm, Nov 15).",
    src: ["hrRoster", "capwages", "spotracDraft", "sjhnNov30", "phrDec4", "cbsSherwoodDec4"],
  },
  goodrow: {
    name: "Barclay Goodrow", born: "1993-02-26", pos: "LW", shoots: "L", group: "nhl",
    acquired: "Waiver claim",
    contracts: [ { type: "STD", start: 2021, end: 2026, aav: 3.641667, expiry: "UFA", note: "15-team M-NTC." } ],
    src: ["hrRoster", "capwages"],
  },
  ostapchuk: {
    name: "Zack Ostapchuk", born: "2003-05-29", pos: "C", shoots: "L", group: "nhl", injury: "IR Dec 28 · lower body (PuckPedia); played Dec 26, out Dec 28",
    contracts: [ { type: "STD", start: 2026, end: 2029, aav: 2.35, expiry: "UFA", signed: "2026-06-27" } ],
    src: ["hrRoster", "capwages", "ppDepth", "nhlBoxDec28"],
  },
  gaudette: {
    name: "Adam Gaudette", born: "1996-10-03", pos: "RW", shoots: "R", group: "nhl",
    contracts: [ { type: "STD", start: 2025, end: 2026, aav: 2.0, expiry: "UFA" } ],
    src: ["hrRoster", "capwages"],
  },
  dellandrea: {
    name: "Ty Dellandrea", born: "2000-07-21", pos: "C", shoots: "R", group: "nhl",
    contracts: [ { type: "STD", start: 2026, end: 2027, aav: 1.625, expiry: "UFA" } ],
    src: ["hrRoster", "capwages"],
  },
  lund: {
    name: "Cam Lund", born: "2004-06-07", pos: "C", shoots: "R", group: "nhl",
    draft: "2022 · R2",
    contracts: [ { type: "ELC", start: 2024, end: 2026, aav: 0.941667, expiry: "RFA", note: "Games-played bonus." } ],
    proj: [ { start: 2027, years: 2, aav: 1.0, basis: "Depth RFA near league minimum." } ],
    src: ["hrRoster", "capwages"],
  },
  giles: {
    name: "Patrick Giles", born: "2000-01-03", pos: "RW", shoots: "R", group: "nhl",
    contracts: [ { type: "STD", start: 2026, end: 2027, aav: 0.875, expiry: "UFA", signed: "2026-05-05", note: "2yr/$1.75M two-way. Recalled from AHL San Jose Dec 28 when Ostapchuk went to IR." } ],
    src: ["phrGiles", "ppGiles", "nhlGiles", "nhlRosterDec28", "ppDepth"],
  },
  couture: {
    name: "Logan Couture", born: "1989-03-28", pos: "C", shoots: "L", group: "nhl", injury: "IR · retired Apr 2025, listed active to finish the deal",
    contracts: [ { type: "STD", start: 2019, end: 2026, aav: 8.0, expiry: "UFA", note: "Live contract on IR, not LTIR; counts against the cap. 3-team M-NTC." } ],
    src: ["capwages", "nhlCouture", "wikiCouture", "yahooCap"],
  },

  // ───────────── DEFENSE ─────────────
  nurse: {
    name: "Darnell Nurse", born: "1995-02-04", pos: "LD", shoots: "L", group: "nhl",
    acquired: "Trade from EDM, Jul 1, 2026 (Mukhamadullin, Sharp). No retention.",
    contracts: [ { type: "STD", start: 2022, end: 2029, aav: 9.25, expiry: "UFA", note: "Year 5 of 8. NMC; 10-team trade list from Jun 1, 2027." } ],
    src: ["hrRoster", "capwages", "ginohardNurse", "nbcFA"],
  },
  trouba: {
    name: "Jacob Trouba", born: "1994-02-26", pos: "RD", shoots: "R", group: "nhl",
    acquired: "UFA signing, Jul 1, 2026",
    contracts: [ { type: "STD", start: 2026, end: 2029, aav: 8.25, expiry: "UFA", signed: "2026-07-01",
      note: "4yr/$33M. NTC through 27-28; M-NTC 16 then 12 teams." } ],
    src: ["hrRoster", "capwages", "nbcFA", "wikiTrouba"],
  },
  orlov: {
    name: "Dmitry Orlov", born: "1991-07-23", pos: "LD", shoots: "L", group: "nhl",
    contracts: [ { type: "STD", start: 2025, end: 2026, aav: 6.5, expiry: "UFA", note: "15-team M-NTC." } ],
    src: ["hrRoster", "capwages"],
  },
  kesselring: {
    name: "Michael Kesselring", born: "2000-01-13", pos: "RD", shoots: "R", group: "nhl",
    acquired: "Trade from BUF, Jun 17, 2026 (with #27, for #20)",
    contracts: [ { type: "STD", start: 2026, end: 2028, aav: 4.5, expiry: "UFA", note: "3yr/$13.5M." } ],
    src: ["hrRoster", "capwages", "nhlKesselring"],
  },
  dickinson: {
    name: "Sam Dickinson", born: "2006-06-07", pos: "LD", shoots: "L", group: "nhl",
    draft: "2024 · R1 #11",
    contracts: [ { type: "ELC", start: 2025, end: 2027, aav: 0.95375, expiry: "RFA", note: "Slid. Up to $800K bonuses." } ],
    proj: [ { start: 2028, years: 7, aav: 8.0, basis: "Mintyukov $7.2M×5, Hutson $8.85M×8, Edvinsson $9.5M offer sheet." } ],
    note: "Back in the lineup Dec 4 and Dec 6, D2 with Trouba; PK2 per DFO Dec 7.",
    src: ["hrRoster", "capwages", "nhlBoxDec6", "dfoLines"],
  },
  pohlkamp: {
    name: "Eric Pohlkamp", born: "2004-03-23", pos: "RD", shoots: "R", group: "nhl",
    contracts: [ { type: "ELC", start: 2026, end: 2027, aav: 1.05, expiry: "RFA", note: "2yr ELC. Up to $450K bonuses." } ],
    proj: [ { start: 2028, years: 3, aav: 2.5, basis: "Bridge for a third-pair RD." }, { start: 2031, years: 3, aav: 3.5, basis: "Second deal." } ],
    note: "Reassigned to AHL San Jose Dec 4 to open a roster spot for Sherwood.",
    src: ["hrRoster", "capwages", "phrDec4"],
  },
  cagnoni: {
    name: "Luca Cagnoni", born: "2004-12-21", pos: "LD", shoots: "L", group: "nhl",
    contracts: [ { type: "ELC", start: 2024, end: 2026, aav: 0.92, expiry: "RFA" } ],
    proj: [ { start: 2027, years: 2, aav: 1.0, basis: "Depth RFA near league minimum." } ],
    note: "Assigned to AHL Oct 28, recalled Nov 26. On PP1 per DFO Dec 7.",
    src: ["hrRoster", "capwages", "cbsTx", "phrNov26", "dfoLines"],
  },
  allan: {
    name: "Nolan Allan", born: "2003-04-28", pos: "LD", shoots: "L", group: "nhl",
    acquired: "Trade from CHI, Jan 8, 2026",
    contracts: [ { type: "STD", start: 2026, end: 2027, aav: 0.875, expiry: "RFA" } ],
    proj: [ { start: 2028, years: 2, aav: 1.0, basis: "Depth RFA." }, { start: 2030, years: 2, aav: 1.5, basis: "Depth re-sign." } ],
    src: ["hrRoster", "capwages"],
  },

  // ───────────── GOALIES ─────────────
  askarov: {
    name: "Yaroslav Askarov", born: "2002-06-16", pos: "G", shoots: "R", group: "nhl", injury: "IR Dec 20 · hand · week-to-week (DFO Dec 26); PuckPedia lists day-to-day (Dec 28); did not dress Dec 22–28",
    contracts: [ { type: "STD", start: 2025, end: 2026, aav: 2.0, expiry: "RFA", note: "2yr bridge." } ],
    proj: [
      { start: 2027, years: 3, aav: 5.0, basis: "Bridge. .889 sv% through Nov 25 argues bridge ($4–5.5M)." },
      { start: 2030, years: 5, aav: 7.5, basis: "Long-term starter. Dustin Wolf $7.5M×7." },
    ],
    src: ["hrRoster", "capwagesAskarov", "wikiAskarov", "phrAskarovDec20", "ppDepth", "dfoStenbergDec26", "nhlBoxDec28"],
  },
  nedeljkovic: {
    name: "Alex Nedeljkovic", born: "1996-01-07", pos: "G", shoots: "L", group: "nhl",
    contracts: [ { type: "STD", start: 2026, end: 2027, aav: 3.0, expiry: "UFA" } ],
    src: ["hrRoster", "capwages"],
  },
  comrie: {
    name: "Eric Comrie", born: "1995-07-06", pos: "G", shoots: "L", group: "nhl",
    contracts: [ { type: "STD", start: 2026, end: 2027, aav: 1.15, expiry: "UFA", signed: "2026-07-01", note: "2yr/$2.3M. Recalled from AHL San Jose Dec 20 when Askarov went to IR." } ],
    src: ["nhlComrie", "ppComrie", "wikiComrie", "phrAskarovDec20"],
  },

  // ───────────── PROSPECTS (signed, in the system) ─────────────
  musty: {
    name: "Quentin Musty", born: "2005-07-06", pos: "LW", shoots: "L", group: "prospect",
    draft: "2023 · R1", team: "San Jose (AHL)", epRank: 158,
    contracts: [ { type: "ELC", start: 2025, end: 2027, aav: 0.909167, expiry: "RFA" } ],
    proj: [ { start: 2028, years: 2, aav: 1.5, basis: "Bridge." }, { start: 2030, years: 4, aav: 4.0, basis: "Top-six RW if he earns L2." } ],
    note: "45 pts in 61 AHL GP last season. Off IR: loaned to AHL San Jose Dec 28 (PuckPedia); DFO still listed him IR Dec 27.",
    src: ["hrRoster", "capwages", "epRanks", "insideTheRinkDec1"],
  },
  bystedt: {
    name: "Filip Bystedt", born: "2004-02-04", pos: "C", shoots: "L", group: "prospect",
    draft: "2022 · R1 #27", team: "San Jose (AHL)", epRank: 148,
    contracts: [ { type: "ELC", start: 2024, end: 2026, aav: 0.918333, expiry: "RFA" } ],
    note: "5 NHL GP this season, 0 points.",
    src: ["wikiBystedt", "capwages", "epRanks"],
  },
  havelid: {
    name: "Mattias Hävelid", born: "2004-01-01", pos: "RD", shoots: "R", group: "prospect",
    draft: "2022 · R2 #45", team: "San Jose (AHL)",
    contracts: [ { type: "ELC", start: 2025, end: 2027, aav: 0.9525, expiry: "RFA" } ],
    src: ["wikiHavelid", "capwages"],
  },
  sahlinwallenius: {
    name: "Leo Sahlin Wallenius", born: "2006-04-10", pos: "LD", shoots: "L", group: "prospect",
    draft: "2024 · R2", team: "Minors", epRank: 194,
    contracts: [ { type: "ELC", start: 2026, end: 2028, aav: 0.965, expiry: "RFA", signed: "2025-04-18" } ],
    proj: [ { start: 2029, years: 3, aav: 1.5, basis: "Third-pair LD." } ],
    src: ["wikiLSW", "capwages", "epRanks"],
  },
  gasseau: {
    name: "Andre Gasseau", born: null, pos: "C", shoots: null, group: "prospect", team: "San Jose (AHL)",
    contracts: [ { type: "STD", start: 2026, end: 2027, aav: 1.05, expiry: "RFA", signed: "2026-07-01" } ],
    src: ["capwages"],
  },
  wetsch: {
    name: "Carson Wetsch", born: null, pos: "RW", shoots: null, group: "prospect", team: "Minors",
    contracts: [ { type: "ELC", start: 2026, end: 2028, aav: 0.9975, expiry: "RFA" } ],
    src: ["capwages"],
  },
  sinn: {
    name: "Phillip Sinn", born: null, pos: "D", shoots: null, group: "prospect", team: "Minors",
    contracts: [ { type: "ELC", start: 2026, end: 2027, aav: 1.05, expiry: "RFA" } ],
    src: ["capwages"],
  },

  // ───────────── PROSPECTS (unsigned rights) ─────────────
  verhoeff: {
    name: "Keaton Verhoeff", born: "2008-06-19", pos: "RD", shoots: "R", group: "prospect",
    draft: "2026 · R1 #9 (via OTT, Eklund trade)", team: "North Dakota (NCAA)", epRank: 34,
    rights: "Unsigned · sign by Jun 1, 2030", eta: "27-28 to 28-29",
    contracts: [],
    proj: [ { start: 2029, years: 3, aav: 1.0, basis: "ELC (2026 draftee max $1M)." } ],
    note: "5 pts in 11 GP by Nov 14; first college goal that week.",
    src: ["cbsVerhoeff", "wikiVerhoeff", "capwages", "epRanks", "wiki2026Draft"],
  },
  lin: {
    name: "Ryan Lin", born: "2008-04-18", pos: "RD", shoots: "R", group: "prospect",
    draft: "2026 · R1 #21 (from PHI)", team: "Denver (NCAA)", epRank: 47,
    rights: "Unsigned · sign by Jun 1, 2030", eta: "28-29 or later",
    contracts: [],
    proj: [ { start: 2030, years: 3, aav: 1.0, basis: "ELC." } ],
    note: "Freshman, #4. 57 pts in 53 GP with Vancouver (WHL) before the draft.",
    src: ["denverLin", "wikiLin", "capwages", "epRanks", "macklinYears"],
  },
  ravensbergen: {
    name: "Joshua Ravensbergen", born: "2006-11-27", pos: "G", shoots: "R", group: "prospect",
    draft: "2025 · R1 #30", team: "Michigan State (NCAA)", epRank: 23,
    rights: "Unsigned · NCAA extends rights", eta: "29-30 or later",
    contracts: [],
    proj: [ { start: 2028, years: 3, aav: 1.0, basis: "ELC." }, { start: 2031, years: 3, aav: 3.0, basis: "Second deal as 1B." } ],
    src: ["fandomRavens", "dfoRavens", "epRanks", "macklinYears"],
  },
  wang: {
    name: "Haoxi (Simon) Wang", born: "2007-07-27", pos: "D", shoots: "L", group: "prospect",
    draft: "2025 · R2 #33", team: "Boston University (NCAA)", epRank: 146,
    rights: "Unsigned · Aug 15, 2029", eta: "28-29 or later", contracts: [],
    note: "6'6\". First China-born player drafted this high. 16 GP, 3 G, 6 A at BU.",
    src: ["dobberWang", "wikiWang", "capwages", "epRanks"],
  },
  mckinney: {
    name: "Cole McKinney", born: "2007-03-16", pos: "C", shoots: "R", group: "prospect",
    draft: "2025 · R2 #53", team: "Michigan (NCAA)",
    rights: "Unsigned · Aug 15, 2029", eta: "28-29 or later", contracts: [],
    src: ["wikiMcKinney", "capwages"],
  },
  mutryn: {
    name: "Teddy Mutryn", born: null, pos: "C", shoots: null, group: "prospect",
    draft: "2025 · R3 #95", team: "NCAA", rights: "Unsigned · Aug 15, 2029", eta: "Long-term", contracts: [],
    src: ["capwages"],
  },
  knowling: {
    name: "Brady Knowling", born: null, pos: "G", shoots: null, group: "prospect",
    draft: "2026 · R4 #127", team: "Saginaw (OHL)", rights: "Unsigned · Jun 1, 2030", eta: "Long-term", contracts: [],
    src: ["wiki2026Draft", "capwages"],
  },
  gustafson: {
    name: "Jake Gustafson", born: null, pos: "C", shoots: null, group: "prospect",
    draft: "2026 · R6 #174", team: "Portland (WHL)", rights: "Unsigned · Jun 1, 2030", eta: "Long-term", contracts: [],
    src: ["wiki2026Draft", "capwages"],
  },
  karmanov: {
    name: "Alexander Karmanov", born: null, pos: "LD", shoots: "L", group: "prospect",
    draft: "2026 · R7 #201", team: "North Bay (OHL)", rights: "Unsigned · Jun 1, 2030", eta: "Long shot", contracts: [],
    note: "7'1\".",
    src: ["wiki2026Draft", "capwages"],
  },
};

// Derive display fields once.
for (const [key, p] of Object.entries(P)) {
  p.key = key;
  const parts = p.name.replace(/\(.*?\)\s*/g, "").trim().split(" ");
  p.last = p.last || (key === "sahlinwallenius" ? "Sahlin Wallenius" : parts[parts.length - 1]);
  p.contracts = p.contracts || [];
  p.proj = p.proj || [];
  p.src = p.src || [];
}

export const PLAYERS = P;
export default P;
