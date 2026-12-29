/**
 * Model metadata: as-of date, source registry, league cap, dead cap,
 * known source conflicts.
 *
 * RULE: every number in /src/data must trace to an entry in SOURCES.
 * If a value cannot be backed by a source, leave it null and the UI
 * shows a blank. Projections are labeled as projections everywhere.
 */

export const AS_OF = "2026-12-28";
export const AS_OF_LABEL = "Dec 28, 2026";

export const SOURCES = {
  capwages:     { name: "CapWages · Sharks", url: "https://capwages.com/teams/san_jose_sharks" },
  nhlApi:       { name: "NHL.com stats feed · Sharks 2026-27", url: "https://api-web.nhle.com/v1/club-stats/SJS/now" },
  nhlStatsPage: { name: "NHL.com · Sharks stats", url: "https://www.nhl.com/sharks/stats" },
  puckpedia:    { name: "PuckPedia · Sharks", url: "https://puckpedia.com/team/san-jose-sharks" },
  sjhnCap:      { name: "San Jose Hockey Now · cap table (Dec 1)", url: "https://sanjosehockeynow.com/san-jose-sharks-salary-cap/" },
  dfoLines:     { name: "Daily Faceoff · line combinations (updated Dec 27, from Dec 26 game)", url: "https://dailyfaceoff.com/teams/san-jose-sharks/line-combinations" },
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
  nhlCaptain:   { name: "NHL.com · Celebrini named 11th captain (Sep 25)", url: "https://www.nhl.com/sharks/news/san-jose-sharks-announce-macklin-celebrini-as-11th-full-time-captain" },
  nhlAlternates:{ name: "NHL.com · 2026-27 alternate captains (Sep 30)", url: "https://www.nhl.com/sharks/news/san-jose-sharks-announce-alternate-captain-group-for-2026-27-season" },
  sjhnNov30:    { name: "SJHN · practice lines, Trouba, Sherwood (Nov 30)", url: "https://sanjosehockeynow.com/san-jose-sharks-practice-new-lines-trouba-returns-sherwood-update/" },
  sjhnDec1:     { name: "SJHN · Preview/Lines #30, Edvinsson offer sheet (Dec 1)", url: "https://sanjosehockeynow.com/san-jose-sharks-simon-edvinsson-barclay-goodrow-new-jersey-devils-preview-lines-30/" },
  fearFinDec1:  { name: "Fear the Fin · game 30 lines at NJ (Dec 1)", url: "https://www.fearthefin.com/sharks-at-devils-game-30-lines-game-thread-and-how-to-watch/" },
  shdDec1:      { name: "Sharks Hockey Digest · Goodrow scratch (Dec 1)", url: "https://sharkshockeydigest.com/san-jose-sharks-barclay-goodrow-healthy-scratch-new-jersey-devils" },
  phrNov26:     { name: "Pro Hockey Rumors · Sharks roster moves (Nov 26)", url: "https://www.prohockeyrumors.com/2026/11/sharks-make-several-roster-moves.html" },
  wikiCouture:  { name: "Wikipedia · Logan Couture", url: "https://en.wikipedia.org/wiki/Logan_Couture" },
  yahooCap:     { name: "Yahoo · Sharks cap outlook (Jul 31)", url: "https://sports.yahoo.com/articles/cap-crunch-theres-no-sharks-222458872.html" },
  cpVlasic:     { name: "CP via Lethbridge Herald · Vlasic final-year buyout", url: "https://lethbridgeherald.com/sports/national-sports/2025/06/26/sharks-are-buying-out-the-final-year-of-marc-edouard-vlasics-contract" },
  denverLin:    { name: "Denver Pioneers · 2026-27 roster, Ryan Lin", url: "https://denverpioneers.com/sports/mens-ice-hockey/roster/ryan-lin/6501" },
  dobberWang:   { name: "Dobber Prospects · Simon Wang", url: "https://dobberprospects.com/player/simon-haoxi-wang/" },
  cbsVerhoeff:  { name: "CBS · Verhoeff first goal (Nov 14)", url: "https://www.cbssports.com/fantasy/hockey/news/sharks-keaton-verhoeff-scores-first-goal-of-season/" },
  wikiStenberg: { name: "Wikipedia · Ivar Stenberg", url: "https://en.wikipedia.org/wiki/Ivar_Stenberg" },
  wikiAskarov:  { name: "Wikipedia · Yaroslav Askarov", url: "https://en.wikipedia.org/wiki/Yaroslav_Askarov" },
  ppMouElc:     { name: "PuckPedia · MOU ELC maximums", url: "https://puckpedia.com/news/new-mou" },
  cwMou:        { name: "CapWages · 2025 MOU summary", url: "https://capwages.com/articles/2025-memorandum-of-understanding" },
  insideTheRinkDec1: { name: "InsideTheRink · SJ at NJ preview, injuries (Dec 1)", url: "https://insidetherink.com/nhl-game-preview-san-jose-sharks-at-new-jersey-devils-with-line-combinations-12-01-2026/" },
  nhlBoxDec6:   { name: "NHL.com boxscore · SJ at PIT (Dec 6)", url: "https://api-web.nhle.com/v1/gamecenter/2026020476/boxscore" },
  phrDec4:      { name: "Pro Hockey Rumors · Sherwood activated, Pohlkamp reassigned (Dec 4)", url: "https://www.prohockeyrumors.com/2026/12/sharks-activate-kiefer-sherwood-reassign-eric-pohlkamp.html" },
  cbsSherwoodDec4: { name: "CBS · Sherwood activated off IR (Dec 4)", url: "https://www.cbssports.com/fantasy/hockey/news/sharks-kiefer-sherwood-activated-off-injured-reserve/" },
  cbsMarchmentDec6: { name: "CBS · Marchment late scratch (Dec 6)", url: "https://www.cbssports.com/fantasy/hockey/news/sharks-mason-marchment-late-scratch-sunday/" },
  phrDec7:      { name: "Pro Hockey Rumors · injury notes, Marchment (Dec 7)", url: "https://www.prohockeyrumors.com/2026/12/injury-notes-canadiens-marchment-gustafsson-lapierre.html" },
  nhlBoxDec11:  { name: "NHL.com boxscore · LA at SJ (Dec 11)", url: "https://api-web.nhle.com/v1/gamecenter/2026020513/boxscore" },
  nhlBoxDec9:   { name: "NHL.com boxscore · SJ at LA (Dec 9)", url: "https://api-web.nhle.com/v1/gamecenter/2026020498/boxscore" },
  nhlBoxDec8:   { name: "NHL.com boxscore · SEA at SJ (Dec 8)", url: "https://api-web.nhle.com/v1/gamecenter/2026020495/boxscore" },
  ppDepth:      { name: "PuckPedia · Sharks depth chart / cap overview (Dec 28)", url: "https://puckpedia.com/team/san-jose-sharks/depth-chart" },
  phrSharks:    { name: "Pro Hockey Rumors · Sharks feed (Dec 14)", url: "https://www.prohockeyrumors.com/san-jose-sharks" },
  phrChernyDec11: { name: "Pro Hockey Rumors · Chernyshov could practice (Dec 11)", url: "https://www.prohockeyrumors.com/san-jose-sharks" },
  phrKeyserDec13: { name: "Pro Hockey Rumors · Sharks waive Keyser (Dec 13)", url: "https://www.prohockeyrumors.com/san-jose-sharks" },
  rotowireChernyDec14: { name: "RotoWire · Chernyshov out Dec 14, travels on road trip", url: "https://www.rotowire.com/hockey/headlines/igor-chernyshov-injury-set-to-travel-with-team-603662" },
  nhlBoxDec14:  { name: "NHL.com boxscore · VAN at SJ (Dec 14)", url: "https://api-web.nhle.com/v1/gamecenter/2026020535/boxscore" },
  nhlBoxDec16:  { name: "NHL.com boxscore · SJ at VGK (Dec 16)", url: "https://api-web.nhle.com/v1/gamecenter/2026020550/boxscore" },
  nhlBoxDec19:  { name: "NHL.com boxscore · SJ at VAN (Dec 19)", url: "https://api-web.nhle.com/v1/gamecenter/2026020575/boxscore" },
  phrAskarovDec20: { name: "Pro Hockey Rumors · Askarov to IR, Comrie recalled (Dec 20)", url: "https://www.prohockeyrumors.com/2026/12/sharks-place-yaroslav-askarov-on-ir-recall-eric-comrie.html" },
  phrToffoliDec14: { name: "Pro Hockey Rumors · Toffoli out with illness (Dec 14)", url: "https://www.prohockeyrumors.com/san-jose-sharks" },
  nhlComrie:    { name: "NHL.com · Sharks sign Comrie 2yr ($1.15M AAV)", url: "https://www.nhl.com/sharks/news/sharks-sign-goaltender-eric-comrie-to-two-year-contract" },
  ppComrie:     { name: "PuckPedia · Comrie signing (2yr / $2.3M, UFA 2028)", url: "https://puckpedia.com/signing/10539" },
  wikiComrie:   { name: "Wikipedia · Eric Comrie (birth date, catches)", url: "https://en.wikipedia.org/wiki/Eric_Comrie" },
  nhlBoxDec22:  { name: "NHL.com boxscore · SJ at SEA (Dec 22)", url: "https://api-web.nhle.com/v1/gamecenter/2026020599/boxscore" },
  nhlBoxDec26:  { name: "NHL.com boxscore · VGK at SJ (Dec 26)", url: "https://api-web.nhle.com/v1/gamecenter/2026020611/boxscore" },
  nhlBoxDec28:  { name: "NHL.com boxscore · SJ at WPG (Dec 28, read in progress)", url: "https://api-web.nhle.com/v1/gamecenter/2026020624/boxscore" },
  nhlRosterDec28: { name: "NHL.com · Sharks 2026-27 roster feed (Dec 28)", url: "https://api-web.nhle.com/v1/roster/SJS/20262027" },
  thnMisaDec23: { name: "The Hockey News · Misa injured vs Kraken, won't return (Dec 23)", url: "https://thehockeynews.com/nhl/san-jose-sharks/latest-news/michael-misa-injured-against-kraken-will-not-return" },
  dfoStenbergDec26: { name: "Daily Faceoff · Stenberg returns vs VGK; Misa DTD, Askarov week-to-week (Dec 26)", url: "https://dailyfaceoff.com/news/san-jose-sharks-ivar-stenberg-return-vegas-golden-knights-nhl-michael-misa-yaroslav-askarov-igor-chernyshov-injury" },
  phrGiles:     { name: "Pro Hockey Rumors · Sharks extend Giles 2yr, $875K (May 5, 2026)", url: "https://www.prohockeyrumors.com/2026/05/sharks-sign-patrick-giles-to-two-year-extension.html" },
  ppGiles:      { name: "PuckPedia · Patrick Giles (contract, birth date)", url: "https://puckpedia.com/player/patrick-giles" },
  nhlGiles:     { name: "NHL.com · Sharks re-sign Patrick Giles (May 5, 2026)", url: "https://www.nhl.com/sharks/news/sharks-re-sign-forward-patrick-giles" },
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
  { src: "puckpedia", capHit: 102.370208, space: 3.833949 },
];

/**
 * Conflicts between sources. status "open" stays visible until settled;
 * "resolved" keeps the resolution and the sources that settled it.
 */
export const DISCREPANCIES = [
  { status: "open", topic: "Team cap hit 26-27",
    detail: "CapWages $96,073,279 (last opened Dec 1) vs PuckPedia annual cap hit $102,370,208 (Dec 28; was $102,448,958 Dec 21). Player cap hits agree. PuckPedia itemizes Jones $1,666,667, Vlasic $1,166,667, bonus overage $813,694, Karlsson $1.5M and Hertl $1,387,500 retained — the same five lines CapWages carries ($6.53M) — plus a 'performance bonus cushion' CapWages does not count ($6,316,026 Dec 14; about $6.27M Dec 28, read from a truncated page, not verbatim). That cushion is the gap. Daily Faceoff's cap panel (Dec 27) shows a third figure: projected cap hit $101,986,904. Model follows CapWages; CapWages could not be reopened Dec 7, 14, 21 or 28.",
    src: ["capwages", "sjhnCap", "puckpedia", "ppDepth"] },
  { status: "open", topic: "ELC cap hits above posted maximums",
    detail: "Both trackers list Stenberg at $1,075,000 and Pohlkamp, Sinn and Gasseau at $1,050,000; the MOU caps 2026-draft ELC compensation at $1M. Misa's 2025 ELC ($986,250) also sits above its $975K max. The model uses the agreed tracker figures; why they exceed the max is not explained by any source opened.",
    src: ["sjhnCap", "ppMouElc", "cwMou"] },
  { status: "resolved", topic: "Couture status",
    detail: "Retired April 2025 but stays listed as active until the contract ends after 26-27. On IR; LTIR-eligible but not placed, so the $8M counts. CapWages' $0 LTIR pool agrees.",
    src: ["wikiCouture", "yahooCap", "capwages"] },
  { status: "resolved", topic: "Marchment total",
    detail: "5yr / $33.75M, $6.75M AAV. TSN's '$35M' headline was the outlier; NHL.com, NBC, CapWages and PuckPedia agree.",
    src: ["nhlMarchment", "nbcFA", "sjhnCap"] },
  { status: "resolved", topic: "Trouba status",
    detail: "Missed four games with a lower-body injury. Back at practice Nov 30; dressed Dec 1 at New Jersey with Allan. CapWages' IR flag was stale.",
    src: ["sjhnNov30", "fearFinDec1"] },
  { status: "resolved", topic: "Cagnoni status",
    detail: "Assigned to AHL Oct 28, recalled Nov 26 (with Lund), dressed Dec 1 at New Jersey. CapWages was right to count him.",
    src: ["cbsTx", "phrNov26", "fearFinDec1"] },
  { status: "resolved", topic: "Vlasic buyout tail",
    detail: "The Sharks bought out the final year (25-26) of his deal. A one-year buyout spreads over two seasons, so the last charge ($1,166,667) lands in 26-27 and nothing follows. CapWages is correct.",
    src: ["cpVlasic", "capwages"] },
  { status: "resolved", topic: "Lines",
    detail: "Fear the Fin's Dec 6 projection had Marchment on L3 and Lund on L4; Marchment was a late scratch (lower body) and Gaudette came in. NHL boxscore confirms who dressed; DFO (Dec 7) gives slots and units. Model uses Dec 6 at Pittsburgh.",
    src: ["nhlBoxDec6", "dfoLines", "cbsMarchmentDec6"] },
  { status: "resolved", topic: "Captaincy",
    detail: "Celebrini named the 11th full-time captain Sep 25, 2026. Alternates: Goodrow and Wennberg at home, Toffoli and Nurse on the road (Sep 30).",
    src: ["nhlCaptain", "nhlAlternates"] },
  { status: "resolved", topic: "Handedness",
    detail: "Stenberg shoots left (Wikipedia, Hockey-Reference, PuckPedia). Askarov catches right (Wikipedia, Hockey-Reference); the left-catching listing was the outlier.",
    src: ["wikiStenberg", "hrRoster", "wikiAskarov"] },
  { status: "resolved", topic: "Prospect teams",
    detail: "Lin: freshman at Denver (official roster). Wang: Boston University (16 GP, 3 G, 6 A). Verhoeff: North Dakota (5 pts in 11 GP by Nov 14). Wikipedia pages were stale.",
    src: ["denverLin", "dobberWang", "cbsVerhoeff"] },
];
