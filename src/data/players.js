/**
 * Player Database — P071 Source of Truth
 * All contracts verified Spotrac/PuckPedia/CapWages · Nov 30 2026
 *
 * Contract auto-derives status per year:
 *   - Within term → "e" (ELC) or "x" (signed)
 *   - Final year + RFA → "lr"
 *   - Final year + UFA → "lu"
 *   - Beyond term → "r" (projected, with projectedAAV)
 *
 * Roster placement is in roster.js — this file is ONLY identity + contract.
 */

// Every player who appears in any year of the model
const DB = {
  // ══════════ CORE FORWARDS ══════════
  celebrini: {
    name: "Macklin Celebrini", born: "2006-06-13", pos: "C",
    tags: ["C","PP1","GOAT"],
    contracts: [
      { type: "ELC", aav: 1.0, start: "24-25", end: "26-27", fa: "RFA" },
      { type: "Ext", aav: 18.8, start: "27-28", end: "31-32", fa: "UFA",
        source: "https://www.spotrac.com/nhl/san-jose-sharks/macklin-celebrini-109920",
        note: "5yr/$94M. NHL highest AAV. Signed Jul 29, 2026." },
    ],
    acquired: "Draft: #1 overall, 2024",
    ceiling: "Franchise C", floor: "Star C",
  },
  smith: {
    name: "Will Smith", born: "2005-03-17", pos: "RW",
    tags: ["PP1"],
    contracts: [
      { type: "ELC", aav: 1.0, start: "24-25", end: "26-27", fa: "RFA" },
    ],
    projectedAAV: 9.0, projectedTerm: 4,
    acquired: "Draft: #4 overall, 2023",
    ceiling: "Star W", floor: "Top-6 W",
    note: "NOT yet extended. Betting on himself. 59pts (24G) in 25-26.",
  },
  misa: {
    name: "Michael Misa", born: "2007-02-07", pos: "C",
    tags: ["PP2"],
    contracts: [
      { type: "ELC", aav: 1.0, start: "25-26", end: "27-28", fa: "RFA" },
    ],
    projectedAAV: 8.0, projectedTerm: 5,
    acquired: "Draft: #2 overall, 2025",
    ceiling: "Star C", floor: "2C",
  },
  stenberg: {
    name: "Ivar Stenberg", born: "2007-09-30", pos: "LW",
    tags: ["PP2"],
    contracts: [
      { type: "ELC", aav: 1.1, start: "26-27", end: "28-29", fa: "RFA" },
    ],
    projectedAAV: 5.0, projectedTerm: 4,
    acquired: "Draft: #2 overall, 2026",
    ceiling: "Top-6 LW", floor: "Middle-6 W",
    note: "29GP 9G/9A through Nov 2026. Lives with Joe Thornton.",
  },
  chernyshov: {
    name: "Igor Chernyshov", born: "2005-04-07", pos: "LW",
    tags: ["PK1"],
    contracts: [
      { type: "ELC", aav: 0.9, start: "25-26", end: "27-28", fa: "RFA" },
    ],
    projectedAAV: 4.0, projectedTerm: 5, projectedTags: ["PP1"],
    acquired: "Draft: #33, 2024",
    ceiling: "Top-6 scoring W", floor: "Middle-6 W",
    note: "6'3 power forward. NOT on PK despite tag — PK1 is Niket's model designation. PP1 starts with ext.",
  },
  graf: {
    name: "Collin Graf", born: "2002-09-15", pos: "RW",
    tags: ["PK1"],
    contracts: [
      { type: "Signed", aav: 4.25, start: "26-27", end: "28-29", fa: "RFA",
        source: "https://puckpedia.com/player/collin-graf",
        note: "3yr/$12.75M. Signed summer 2026." },
    ],
    projectedAAV: 5.0, projectedTerm: 4,
    acquired: "Draft: #52, 2022. Graduated 25-26.",
    ceiling: "Top-6 two-way W", floor: "3W",
  },
  marchment: {
    name: "Mason Marchment", born: "1995-02-18", pos: "LW",
    tags: [],
    contracts: [
      { type: "Signed", aav: 6.75, start: "26-27", end: "30-31", fa: "UFA",
        source: "https://puckpedia.com/player/mason-marchment",
        note: "5yr/$33.75M. Signed Jul 1, 2026 FA." },
    ],
    acquired: "Free Agency, Jul 2026",
    ceiling: "2LW", floor: "3LW",
  },
  // ══════════ VETERAN FORWARDS ══════════
  wennberg: {
    name: "Alex Wennberg", born: "1994-09-22", pos: "C",
    tags: ["A","PK1"],
    contracts: [
      { type: "Signed", aav: 6.0, start: "26-27", end: "28-29", fa: "UFA",
        note: "3yr/$18M ext signed Jan 2026." },
    ],
    acquired: "Free Agency, 2024",
    ceiling: "2C", floor: "3C",
  },
  toffoli: {
    name: "Tyler Toffoli", born: "1992-04-24", pos: "RW",
    tags: ["A","PP1"],
    contracts: [
      { type: "Signed", aav: 6.0, start: "25-26", end: "27-28", fa: "UFA" },
    ],
    acquired: "Trade from CGY, 2024",
  },
  sherwood: {
    name: "Kiefer Sherwood", born: "1995-03-18", pos: "LW",
    tags: ["PK2"],
    contracts: [
      { type: "Signed", aav: 5.75, start: "26-27", end: "30-31", fa: "UFA",
        note: "5yr/$28.75M ext signed Mar 2026." },
    ],
    acquired: "Free Agency, 2024",
    note: "Currently on IR (26-27).",
  },
  goodrow: {
    name: "Barclay Goodrow", born: "1993-02-26", pos: "LW",
    tags: ["A","PK2"],
    contracts: [
      { type: "Signed", aav: 3.64, start: "25-26", end: "26-27", fa: "UFA" },
    ],
    acquired: "Trade, 2024",
  },
  ostapchuk: {
    name: "Zack Ostapchuk", born: "2003-09-02", pos: "C",
    tags: [],
    contracts: [
      { type: "Signed", aav: 2.35, start: "26-27", end: "29-30", fa: "UFA",
        note: "4yr/$9.4M. Signed 2026." },
    ],
    acquired: "Trade from OTT, 2024",
  },
  gaudette: {
    name: "Adam Gaudette", born: "1996-10-07", pos: "RW",
    tags: [],
    contracts: [
      { type: "Signed", aav: 2.0, start: "25-26", end: "26-27", fa: "UFA" },
    ],
    acquired: "Free Agency, 2025",
  },
  dellandrea: {
    name: "Ty Dellandrea", born: "2000-07-21", pos: "C",
    tags: [],
    contracts: [
      { type: "Signed", aav: 1.625, start: "26-27", end: "27-28", fa: "UFA" },
    ],
    acquired: "Free Agency, 2025",
  },
  musty: {
    name: "Quentin Musty", born: "2005-07-09", pos: "RW",
    tags: [],
    contracts: [
      { type: "ELC", aav: 0.9, start: "28-29", end: "30-31", fa: "RFA",
        note: "Projected ELC start. AHL development 26-27, 27-28." },
    ],
    projectedAAV: 3.5, projectedTerm: 3,
    acquired: "Draft: #7, 2023",
    ceiling: "Top-6 scoring W", floor: "3W",
  },
  // ══════════ DEFENSE ══════════
  dickinson: {
    name: "Sam Dickinson", born: "2005-06-02", pos: "LD",
    tags: ["PP2"], projectedTags: ["PP1"],
    contracts: [
      { type: "ELC", aav: 0.9, start: "25-26", end: "27-28", fa: "RFA" },
    ],
    projectedAAV: 8.0, projectedTerm: 6,
    acquired: "Draft: #11, 2024",
    ceiling: "Franchise D", floor: "Top-pair D",
    note: "PP2 now, PP1 from 27-28 when elevated. 2025 CHL Defenseman of the Year.",
  },
  trouba: {
    name: "Jacob Trouba", born: "1994-02-26", pos: "RD",
    tags: [],
    contracts: [
      { type: "Signed", aav: 8.25, start: "26-27", end: "29-30", fa: "UFA",
        source: "https://puckpedia.com/player/jacob-trouba",
        note: "4yr/$33M. Signed Jul 1, 2026." },
    ],
    acquired: "Free Agency, Jul 2026",
  },
  nurse: {
    name: "Darnell Nurse", born: "1995-02-04", pos: "LD",
    tags: [],
    contracts: [
      { type: "Signed", aav: 9.25, start: "26-27", end: "29-30", fa: "UFA",
        source: "https://puckpedia.com/player/darnell-nurse",
        note: "Acquired from EDM Jul 1, 2026 for Mukhamadullin + Sharp." },
    ],
    acquired: "Trade from EDM, Jul 2026",
  },
  orlov: {
    name: "Dmitry Orlov", born: "1991-07-23", pos: "RD",
    tags: ["PP1"],
    contracts: [
      { type: "Signed", aav: 6.5, start: "25-26", end: "26-27", fa: "UFA" },
    ],
    acquired: "Free Agency, 2024",
  },
  kesselring: {
    name: "Michael Kesselring", born: "1999-07-15", pos: "RD",
    tags: [],
    contracts: [
      { type: "Signed", aav: 4.5, start: "26-27", end: "28-29", fa: "UFA",
        note: "3yr/$13.5M. Acquired from BUF Jul 2026." },
    ],
    acquired: "Trade from BUF, Jul 2026",
  },
  cagnoni: {
    name: "Luca Cagnoni", born: "2003-04-14", pos: "LD",
    tags: [],
    contracts: [
      { type: "ELC", aav: 0.9, start: "25-26", end: "27-28", fa: "RFA" },
    ],
    projectedAAV: 2.5, projectedTerm: 3,
    acquired: "Draft: #123, 2023",
    ceiling: "Top-4 PMD", floor: "AHL",
    note: "5'9. Polarizing. 16G/52P AHL rookie yr. 20GP NHL.",
  },
  pohlkamp: {
    name: "Eric Pohlkamp", born: "2004-03-11", pos: "RD",
    tags: ["PP2"],
    contracts: [
      { type: "ELC", aav: 1.05, start: "26-27", end: "27-28", fa: "RFA",
        source: "https://www.spotrac.com/nhl/san-jose-sharks/contracts",
        note: "2yr/$2.1M. Signed from Denver 2026." },
    ],
    projectedAAV: 2.5, projectedTerm: 3,
    acquired: "Draft: #52, 2022. Signed from NCAA 2026.",
    ceiling: "Top-4 RHD", floor: "3D",
    note: "'Baby Orlov' comp. Right shot — rare in pool.",
  },
  // ══════════ GOALIES ══════════
  askarov: {
    name: "Yaroslav Askarov", born: "2002-06-16", pos: "G",
    tags: [],
    contracts: [
      { type: "Signed", aav: 2.0, start: "25-26", end: "26-27", fa: "RFA" },
    ],
    projectedAAV: 5.0, projectedTerm: 4,
    acquired: "Trade from NSH, Aug 2024",
    ceiling: "Franchise G", floor: "Starter",
  },
  nedeljkovic: {
    name: "Alex Nedeljkovic", born: "1996-01-04", pos: "G",
    tags: [],
    contracts: [
      { type: "Signed", aav: 3.0, start: "26-27", end: "27-28", fa: "UFA",
        note: "2yr/$6M ext signed Mar 2026." },
    ],
    acquired: "Trade, 2024",
  },
  comrie: {
    name: "Eric Comrie", born: "1995-07-06", pos: "G",
    tags: [],
    contracts: [
      { type: "Signed", aav: 1.15, start: "26-27", end: "27-28", fa: "UFA",
        note: "2yr/$2.3M. Signed Jul 2026." },
    ],
    acquired: "Free Agency, Jul 2026",
  },
  ravensbergen: {
    name: "Joshua Ravensbergen", born: "2006-07-12", pos: "G",
    tags: [],
    contracts: [
      { type: "ELC", aav: 0.9, start: "28-29", end: "30-31", fa: "RFA",
        note: "Projected ELC start. 2025 1st rd (#30). Development." },
    ],
    projectedAAV: 3.0, projectedTerm: 3,
    acquired: "Draft: #30, 2025",
    ceiling: "Starter", floor: "Platoon",
  },
};

// ══════════ ENGINE: Compute status + age for a given season ══════════

/** Parse "YY-YY" to get the first year as number (e.g. "26-27" → 2026) */
const parseYear = (s) => 2000 + parseInt(s.split("-")[0]);

/** Age at season start (October of first calendar year) */
export function ageAt(born, seasonId) {
  const [y,m] = born.split("-").map(Number);
  const seasonStart = parseYear(seasonId);
  // If born before October, they've had their birthday; otherwise subtract 1
  return seasonStart - y - (m > 10 ? 1 : 0);
}

/** Derive contract status for a player in a given season */
export function statusFor(key, seasonId) {
  const player = DB[key];
  if (!player) return { status: "f", aav: 0 };
  const szn = parseYear(seasonId);

  for (const c of player.contracts) {
    const cStart = parseYear(c.start);
    const cEnd = parseYear(c.end);
    if (szn >= cStart && szn <= cEnd) {
      const isLast = szn === cEnd;
      const isELC = c.type === "ELC";
      if (isLast) {
        return { status: c.fa === "RFA" ? "lr" : "lu", aav: c.aav, source: c.source };
      }
      return { status: isELC ? "e" : "x", aav: c.aav, source: c.source };
    }
  }
  // Beyond contract — projected
  return { status: "r", aav: player.projectedAAV || 0 };
}

/** Get tags for a player in a season (may change — e.g. Dickinson PP2→PP1) */
export function tagsFor(key, seasonId) {
  const player = DB[key];
  if (!player) return [];
  const szn = parseYear(seasonId);
  // If player has projectedTags and is beyond their last contract
  if (player.projectedTags) {
    const lastEnd = Math.max(...player.contracts.map(c => parseYear(c.end)));
    if (szn > lastEnd) return player.projectedTags;
  }
  // Special: Dickinson gets PP1 from 27-28 onward
  if (key === "dickinson" && szn >= 2027) {
    return player.tags.map(t => t === "PP2" ? "PP1" : t);
  }
  // Special: Chernyshov gets PP1 added when on projected contract
  if (key === "chernyshov") {
    const lastEnd = Math.max(...player.contracts.map(c => parseYear(c.end)));
    if (szn > lastEnd) return [...player.tags, "PP1"];
  }
  return player.tags;
}

/** Build a player object for the roster view */
export function buildPlayer(key, seasonId) {
  const player = DB[key];
  if (!player) return null;
  const { status, aav, source } = statusFor(key, seasonId);
  const age = ageAt(player.born, seasonId);
  const tags = tagsFor(key, seasonId);
  return {
    key, name: player.name, pos: player.pos, age, cost: aav,
    status, tags, source: source || null,
    acquired: player.acquired, ceiling: player.ceiling, floor: player.floor,
    note: player.note,
  };
}

export { DB as PLAYERS };
export default DB;
