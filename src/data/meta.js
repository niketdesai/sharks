/**
 * Model metadata: as-of date, source registry, league cap, dead cap,
 * known source conflicts.
 *
 * RULE: every number in /src/data must trace to an entry in SOURCES.
 * If a value cannot be backed by a source, leave it null and the UI
 * shows a blank. Projections are labeled as projections everywhere.
 */

export const AS_OF = "2026-12-01";
export const AS_OF_LABEL = "Dec 1, 2026";

export const SOURCES = {
  capwages:     { name: "CapWages · Sharks", url: "https://capwages.com/teams/san_jose_sharks" },
  puckpedia:    { name: "PuckPedia · Sharks", url: "https://puckpedia.com/team/san-jose-sharks" },
  sjhnCap:      { name: "San Jose Hockey Now · cap table (Dec 1)", url: "https://sanjosehockeynow.com/san-jose-sharks-salary-cap/" },
  dfoLines:     { name: "Daily Faceoff · line combinations (Nov 30)", url: "https://www.dailyfaceoff.com/teams/san-jose-sharks/line-combinations" },
  hrRoster:     { name: "Hockey-Reference · 2026-27 roster (birth dates)", url: "https://www.hockey-reference.com/teams/SJS/2027.html" },
  wikiSeason:   { name: "Wikipedia · 2026-27 Sharks season", url: "https://en.wikipedia.org/wiki/2026%E2%80%9327_San_Jose_Sharks_season" },
  espnCelebrini:{ name: "ESPN · Celebrini 5yr/$94M", url: "https://www.espn.com/nhl/story/_/id/49480184/sharks-sign-macklin-celebrini-five-year-94m-extension" },
  tsnCelebrini: { name: "TSN · Celebrini extension", url: "https://www.tsn.ca/nhl/article/celebrini-sharks-agree-to-five-year-94m-extension/" },
  capwagesCelebrini: { name: "CapWages · Celebrini", url: "https://capwages.com/players/macklin-celebrini" },
  capwagesSmith:{ name: "CapWages · Will Smith", url: "https://capwages.com/players/will-smith" },
  cbsSmith:     { name: "CBS · Smith extension status", url: "https://www.cbssports.com/fantasy/hockey/news/sharks-will-smith-remains-likely-to-sign-extension/" },
  fourthSmith:  { name: "The Fourth Period · Smith (Oct 2026)", url: "https://www.thefourthperiod.com/oct-2026/smith-could-be-next-young-star-to-cash-in-with-sharks" },
  capwagesCherny:{ name: "CapWages · Chernyshov", url: "https://capwages.com/players/igor-chernyshov" },
  capwagesAskarov:{ name: "CapWages · Askarov", url: "https://capwages.com/players/yaroslav-askarov" },
  nhlMarchment: { name: "NHL.com · Marchment 5yr", url: "https://www.nhl.com/news/topic/free-agency/mason-marchment-signs-five-year-contract-with-san-jose-sharks" },
  tsnMarchment: { name: "TSN · Marchment (headline $35M)", url: "https://www.tsn.ca/nhl/article/marchment-goes-to-sharks-on-five-year-35-million-contract/" },
  nhlKesselring:{ name: "NHL.com · Kesselring 3yr", url: "https://www.nhl.com/news/michael-kesselring-signs-3-year-deal-with-san-jose" },
  nbcFA:        { name: "NBC Sports Bay Area · Nurse, Trouba, Marchment", url: "https://www.nbcsportsbayarea.com/nhl/san-jose-sharks/free-agency-nurse-trouba-marchment/1947393/" },
  ginohardNurse:{ name: "Gino Hard · Nurse trade", url: "https://www.ginohard.com/sharks-darnell-nurse-trade-oilers/" },
  wikiTrouba:   { name: "Wikipedia · Jacob Trouba", url: "https://en.wikipedia.org/wiki/Jacob_Trouba" },
  nhlEklund:    { name: "NHL.com · Eklund to OTT", url: "https://www.nhl.com/news/topic/trade-coverage/william-eklund-traded-to-ottawa-senators-by-san-jose-sharks" },
  scoreEklund:  { name: "theScore · Eklund for #9", url: "https://www.thescore.com/nhl/news/3545824/sharks-trade-eklund-to-senators-for-no-9-pick" },
  nhlTrades:    { name: "NHL.com · 2026-27 trades", url: "https://nhl.com/news/topic/trade-coverage/2026-27-nhl-trades" },
  cbsTx:        { name: "CBS · Sharks transactions", url: "https://www.cbssports.com/nhl/teams/SJ/san-jose-sharks/transactions/" },
  espnTx:       { name: "ESPN · Sharks transactions", url: "https://www.espn.com/nhl/team/transactions/_/name/sj/san-jose-sharks" },
  nhlCouture:   { name: "NHL.com · Couture steps away", url: "https://www.nhl.com/sharks/news/sharks-captain-logan-couture-to-step-away-from-professional-hockey" },
  ppOutlook:    { name: "PuckPedia · 2026-27 offseason outlook", url: "https://puckpedia.com/news/2026-27-nhl-offseason-outlook-san-jose-sharks" },
  ppMou:        { name: "PuckPedia · new CBA MOU", url: "https://puckpedia.com/news/new-mou" },
  dfoCba:       { name: "Daily Faceoff · CBA rule changes", url: "https://www.dailyfaceoff.com/news/new-nhl-nhlpa-cba-collective-bargaining-agreement-rule-changes-ebug-dress-code-contract-term-neck-protection" },
  nhlCba:       { name: "NHL.com · new CBA details", url: "https://www.nhl.com/sabres/news/nhl-new-collective-bargaining-agreement-details" },
  espnCap:      { name: "ESPN · cap / playoff cap", url: "https://africa.espn.com/nhl/story/_/id/46139471/sources-nhl-nhlpa-expediating-cba-playoff-cap-change" },
  epRanks:      { name: "EliteProspects · 2026-27 system rankings", url: "https://www.eliteprospects.com/news/nhl-prospects/ranking-all-32-nhl-organizations-prospect-systems-for-2026-27" },
  mckeens:      { name: "McKeen's · 2026-27 Yearbook", url: "https://www.mckeenshockey.com/category/drafts-feature-story/feed/" },
  macklinYears: { name: "The Macklin Years · top 25 prospects", url: "https://themacklinyears.substack.com/p/the-top-25-sharks-prospects-2026" },
  wiki2026Draft:{ name: "Wikipedia · 2026 NHL draft", url: "https://en.wikipedia.org/wiki/2026_NHL_entry_draft" },
  wiki2027Draft:{ name: "Wikipedia · 2027 NHL draft", url: "https://en.wikipedia.org/wiki/2027_NHL_entry_draft" },
  wiki2028Draft:{ name: "Wikipedia · 2028 NHL draft", url: "https://en.wikipedia.org/wiki/2028_NHL_entry_draft" },
  spotracDraft: { name: "Spotrac · Sharks draft picks", url: "https://www.spotrac.com/nhl/san-jose-sharks/draft" },
  wikiVerhoeff: { name: "Wikipedia · Keaton Verhoeff", url: "https://en.wikipedia.org/wiki/Keaton_Verhoeff" },
  wikiLin:      { name: "Wikipedia · Ryan Lin", url: "https://en.wikipedia.org/wiki/Ryan_Lin" },
  wikiLSW:      { name: "Wikipedia · Leo Sahlin Wallenius", url: "https://en.wikipedia.org/wiki/Leo_Sahlin_Wallenius" },
  wikiBystedt:  { name: "Wikipedia · Filip Bystedt", url: "https://en.wikipedia.org/wiki/Filip_Bystedt" },
  wikiHavelid:  { name: "Wikipedia · Mattias Hävelid", url: "https://en.wikipedia.org/wiki/Mattias_H%C3%A4velid" },
  wikiWang:     { name: "Wikipedia · Simon Wang", url: "https://en.wikipedia.org/wiki/Simon_Wang" },
  wikiMcKinney: { name: "Wikipedia · Cole McKinney", url: "https://en.wikipedia.org/wiki/Cole_McKinney" },
  fandomRavens: { name: "Ice Hockey Wiki · Joshua Ravensbergen", url: "https://icehockey.fandom.com/wiki/Joshua_Ravensbergen" },
  dfoRavens:    { name: "Daily Faceoff · Ravensbergen to Michigan State", url: "https://www.dailyfaceoff.com/news/san-jose-sharks-prospect-joshua-ravensbergen-michigan-state-university-2026-27-chl-ncaa-cougars" },
  rmnbFantilli: { name: "RMNB · Fantilli 6yr extension", url: "https://russianmachineneverbreaks.com/2026/09/24/adam-fantilli-contract-extension-columbus-blue-jackets-six-years/" },
  nhltrFantilli:{ name: "NHL Trade Rumors · Fantilli ask", url: "https://www.nhltraderumors.me/2026/09/adam-fantilli-contract-ask-takes-hit.html" },
  nhlSmithFocus:{ name: "NHL.com · Sharks turn focus to Celebrini, Smith", url: "https://www.nhl.com/news/san-jose-sharks-turn-focus-to-new-deals-for-macklin-celebrini-and-will-smith" },
  research:     { name: "P071 research audit (Dec 1, 2026)", url: null },
};

/**
 * League cap upper limit by season start year.
 * status: "final" | "agreed" | "assumption"
 * Assumptions are Niket's model values; edit them in the Cap tab (scenario).
 */
export const CAP = {
  2026: { upper: 104.0, status: "final",      src: ["ppMou", "espnCap"], note: "Teams informed May 6, 2026." },
  2027: { upper: 113.5, status: "agreed",     src: ["ppMou", "espnCap"], note: "NHL/NHLPA agreed, subject to minor adjustment." },
  2028: { upper: 123.0, status: "assumption", src: [], note: "Not announced. US TV deals expire after 2027-28." },
  2029: { upper: 130.0, status: "assumption", src: [], note: "Not announced." },
  2030: { upper: 135.0, status: "assumption", src: [], note: "Not announced." },
  2031: { upper: 140.0, status: "assumption", src: [], note: "Not announced." },
};

/** League minimum salary by season (CBA) — used for open depth slots. */
export const LEAGUE_MIN = { 2026: 0.85, 2027: 0.9, 2028: 0.95, 2029: 1.0, 2030: 1.0, 2031: 1.0 };

export const CBA_NOTES = [
  "CBA runs Sept 16, 2026 – Sept 15, 2030.",
  "Max term: 7 years re-signing own player, 6 years for a new club.",
  "Max individual salary: 20% of the upper limit ($20.8M in 2026-27, ~$22.7M in 2027-28).",
  "Salary may change at most 20% of Year 1 between adjacent years; lowest year ≥ 71% of highest. No deferred salary.",
  "League minimum: $850K (26-27), $900K (27-28), $950K (28-29), $1M (29-30).",
  "Smith missed the Sept 15, 2026 window for an 8-year term; 7 is now his max.",
];

/** Dead cap by season. Couture is a live IR contract, not dead cap. */
export const DEAD = {
  2026: [
    { name: "Karlsson",  reason: "Retained",        cost: 1.5,      src: ["capwages"] },
    { name: "Hertl",     reason: "Retained",        cost: 1.3875,   src: ["capwages"] },
    { name: "Jones",     reason: "Buyout",          cost: 1.666667, src: ["capwages"] },
    { name: "Vlasic",    reason: "Buyout",          cost: 1.166667, src: ["capwages"] },
    { name: "Bonuses",   reason: "Overage carryover", cost: 0.813694, src: ["capwages"] },
  ],
  2027: [ { name: "Hertl", reason: "Retained", cost: 1.3875, src: ["capwages"] } ],
  2028: [ { name: "Hertl", reason: "Retained", cost: 1.3875, src: ["capwages"] } ],
  2029: [ { name: "Hertl", reason: "Retained", cost: 1.3875, src: ["capwages"] } ],
  2030: [],
  2031: [],
};

/** Published team cap hit for the current season — used to reconcile the model. */
export const PUBLISHED_2026 = [
  { src: "capwages",  capHit: 96.073279, space: 7.926721 },
  { src: "puckpedia", capHit: 102.839305, space: 2.444397 },
];

/** Conflicts between sources, carried until resolved. */
export const DISCREPANCIES = [
  { topic: "Team cap hit 26-27", detail: "CapWages $96.07M vs PuckPedia/SJHN $102.84M. The model reconciles to CapWages to the dollar when Cagnoni counts on the NHL roster.", src: ["capwages", "puckpedia", "sjhnCap"] },
  { topic: "Couture status", detail: "Brief said LTIR. CapWages shows IR with a $0 LTIR pool. Modeled as a live $8M IR contract that counts.", src: ["capwages", "ppOutlook"] },
  { topic: "Marchment total", detail: "NHL.com and NBC: 5yr/$33.75M ($6.75M). TSN headline said $35M/$7M. CapWages and PuckPedia agree on $6.75M.", src: ["nhlMarchment", "tsnMarchment", "nbcFA"] },
  { topic: "Trouba status", detail: "CapWages: IR. Daily Faceoff: day-to-day and in the lineup.", src: ["capwages", "dfoLines"] },
  { topic: "Cagnoni status", detail: "CapWages lists NHL. CBS shows him assigned to AHL Oct 28. Not in DFO lineup.", src: ["capwages", "cbsTx"] },
  { topic: "ELC cap hits", detail: "Stenberg $1.075M and Pohlkamp/Sinn/Gasseau $1.05M sit above posted ELC maximums ($1M for 2026 draftees). Needs final CBA text.", src: ["ppMou"] },
  { topic: "Handedness", detail: "Stenberg: L per PuckPedia and Hockey-Reference, R per a Wikipedia roster. Askarov: catches L per CapWages, R per Hockey-Reference.", src: ["puckpedia", "hrRoster"] },
  { topic: "Vlasic buyout tail", detail: "CapWages shows no charge after 26-27; a 2-year-remaining buyout usually spreads over 4 seasons.", src: ["capwages"] },
  { topic: "Lines", detail: "DFO (Nov 30) and 5v5hockey (Nov 28) disagree on Graf, Gaudette and Dellandrea. Model uses DFO.", src: ["dfoLines"] },
  { topic: "Captaincy", detail: "Celebrini C; Goodrow, Nurse, Toffoli, Wennberg A per secondary sources. Team announcement not located.", src: ["wikiSeason"] },
  { topic: "Ryan Lin team", detail: "Research: University of Denver (NCAA). Wikipedia still lists Vancouver Giants (WHL).", src: ["wikiLin"] },
  { topic: "Simon Wang team", detail: "Research: NCAA. Wikipedia lists Niagara (OHL) and Oshawa in different sections.", src: ["wikiWang"] },
  { topic: "Ravensbergen ETA", detail: "Plan has him as G2 in 28-29. Research projects 29-30 or later (Michigan State, NCAA).", src: ["dfoRavens"] },
];
