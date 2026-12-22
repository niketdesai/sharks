/** Product changelog shown in Notes. Newest first. */
export const CHANGELOG = [
  { v: "v3.1.7", date: "Dec 21, 2026", items: [
    "Weekly data refresh. Stats and record: 18-18-3 after 39 (2-1 win at Vancouver Dec 19). Next: at SEA Dec 22.",
    "26-27 lineup is now Dec 19 at VAN: skaters unchanged from Dec 11. Askarov hurt 3:41 in (hand), placed on IR Dec 20; Comrie recalled from AHL San Jose and backs up Nedeljkovic.",
    "Comrie added: 2yr / $2.3M ($1.15M AAV, UFA 2028). 26-27 cap space $9.0M → $7.8M.",
    "26-27 units from DFO Dec 20: Smith up to PP1, Toffoli to PP2. Smith now matches your plan (L1 + PP1).",
    "Chernyshov still on IR. Gaudette dressed Dec 14 for Toffoli (illness); Dellandrea dressed Dec 16. PuckPedia team cap hit now $102,448,958.",
  ] },
  { v: "v3.1.6", date: "Dec 14, 2026", items: [
    "Weekly data refresh. Stats and record: 15-18-3 after 36 (5-2 win vs LA Dec 11). Next: VAN at home Dec 14.",
    "26-27 lineup is now Dec 11 vs LA: Marchment back on L3 with Misa and Sherwood; Goodrow-Ostapchuk-Lund L4; Nedeljkovic started. Dellandrea and Gaudette out of the lineup (reason not confirmed).",
    "26-27 units from DFO Dec 12: Marchment on PP2 for Gaudette; Goodrow on PK2 for Dellandrea.",
    "Marchment's injury flag cleared. Chernyshov still on IR, out Dec 14, travels on the road trip.",
    "Keyser waived Dec 13. PuckPedia cap gap with CapWages traced to a $6.3M performance bonus cushion.",
  ] },
  { v: "v3.1.5", date: "Dec 7, 2026", items: [
    "Weekly data refresh. Stats and record: 13-17-3 after 33 (2-3 OT loss at Pittsburgh Dec 6). Next: SEA at home Dec 8.",
    "26-27 lineup is now Dec 6 at Pittsburgh: Smith up to L1 with Stenberg and Celebrini; Toffoli-Wennberg-Graf L2; Lund-Misa-Sherwood L3; Goodrow-Dellandrea-Gaudette L4; Dickinson back on D2 with Trouba. Marchment (lower body, day-to-day), Ostapchuk and Allan out.",
    "Sherwood activated off IR Dec 4; Pohlkamp reassigned to AHL San Jose (off the 26-27 NHL rows).",
    "26-27 PP/PK units from DFO Dec 7: Cagnoni on PP1, Orlov to PP2; Graf on PK1; Goodrow off the PK.",
  ] },
  { v: "v3.1.4", date: "Dec 3, 2026", items: [
    "Season phases: 28-29 WCF run, 29-30 Cup run.",
  ] },
  { v: "v3.1.3", date: "Dec 1, 2026", items: [
    "Mobile: Roster's full season header scrolls away; a slim bar (season, cap bar, space) takes over. Tap it to jump back up.",
    "Mobile: Cap numbers table no longer shows figures through the gap beside the frozen label column.",
    "Mobile: Picks grid fits all seven rounds on screen; Prospects pipeline and summary no longer scroll sideways.",
    "Mobile: active season pill follows swipes; no blank padding rows outside Edit plan.",
  ] },
  { v: "v3.1.2", date: "Dec 1, 2026", items: [
    "Season phases: 26-27 Wild-card race, 27-28 Playoff push, Cup runs start 28-29.",
  ] },
  { v: "v3.1.1", date: "Dec 1, 2026", items: [
    "Short link corrected to niket.is/sharks (niket.is/building/p071 does not resolve to the site).",
  ] },
  { v: "v3.1.0", date: "Dec 1, 2026", items: [
    "Stats: 26-27 points (goalies: SV%) on every row, full line in the player card. Pulled from the NHL's own stats feed; refreshed weekly.",
    "Season record is now derived from results: 12-16-2 after 30 (lost 5-2 at New Jersey Dec 1).",
    "New Depth tab: every season by position. Flags off-position players (Misa C on LW, Cagnoni LD on RD) and shows signed vs projected vs open slots per position.",
    "Share link: a read-only link to your scenario. The viewer can copy it into their own edits or exit.",
    "Tabs follow the URL (#depth, #cap…).",
  ] },
  { v: "v3.0.1", date: "Dec 1, 2026", items: [
    "Source conflicts: 13 down to 2 open. 9 resolved with the source that settled each (Lin and Wang merged into one); Ravensbergen moved to plan notes, since it is plan vs research, not a source conflict.",
    "26-27 now shows the Dec 1 lineup at New Jersey: Dellandrea 3C, Gaudette 4C, Cagnoni on D3; Goodrow, Dickinson, Pohlkamp scratched.",
    "Captaincy confirmed by the team: Celebrini C; Goodrow, Wennberg, Toffoli, Nurse A.",
    "Couture: birth date added; retired but listed active, so his $8M counts. Vlasic buyout ends after 26-27.",
    "Askarov catches right. Wang (Boston University), Verhoeff (North Dakota), Lin (Denver) confirmed.",
    "Injury notes for Sherwood, Chernyshov, Musty. Trouba is back.",
    "Comps: Edvinsson's Dec 1 offer sheet shown as its reported $7.1–9.55M range, not a point.",
    "Roster move added: Nov 26 recalls (Lund, Cagnoni).",
  ] },
  { v: "v3.0.0", date: "Dec 1, 2026", items: [
    "Rebuilt on a contract-first engine. Status, age and cap math are derived and checked before every build.",
    "26-27 is the actual lineup (DFO Nov 30). It reconciles to CapWages' $96.07M to the dollar.",
    "Birth dates verified against Hockey-Reference. Fixed: Dickinson was born in 2006, not 2005; Chernyshov in Nov 2005.",
    "Removed Chernyshov's PK tag. Chernyshov is never on the PK.",
    "New tabs: Cap (chart and table), Prospects (pipeline), Picks, Comps, Notes (flags, conflicts, transactions, sources).",
    "Edit plan: swap players, fill open slots, change projected AAVs and cap assumptions. Edits are saved in your browser and can be saved/loaded as JSON.",
    "Hover or tap a player to track him across every season.",
    "Mobile: one season at a time with swipe and pills, 28px touch rows, bottom-sheet details.",
    "PNG export per season.",
    "New sign-in animation: the shark circles, then chomps.",
  ]},
  { v: "v2.0.0", date: "Dec 1, 2026", items: ["Player cards, phase bar, stacked cap bar, moves log."] },
  { v: "v1.0.0", date: "Nov 30, 2026", items: ["Rebuilt for the 2026 offseason: Nurse, Trouba, Marchment, Kesselring, Stenberg, Celebrini extension."] },
];
