/**
 * Season plan — WHO plays WHERE, and in what role.
 *
 * 26-27 is the ACTUAL lineup (Dec 19, 2026 at Vancouver; DFO Dec 20 for line slots and units).
 * 27-28 onward is Niket's PLAN. Edit in the app (Edit plan) or here.
 *
 * Slot entries: a player key, or "tbd:<pos>:<estimated $M>" for an open slot.
 * Rows: L1–L4 (3 each), D1–D3 (2 each), G (2), X (extras / scratches), IR.
 * IR counts against the cap but not the 23-man active roster.
 */

import { STATS } from "./stats.js";

export const SEASONS = [2026, 2027, 2028, 2029, 2030, 2031];
const REC = `${STATS.record.w}-${STATS.record.l}-${STATS.record.ot}`;

export const SEASON_META = {
  2026: { kind: "actual", phase: "Wild-card race", note: `Actual lineup · Dec 19 at VAN · ${REC} after ${STATS.record.gp}`, src: ["nhlBoxDec19", "dfoLines", "nhlApi"] },
  2027: { kind: "plan",   phase: "Playoff push",   note: "Celebrini $18.8M starts. Smith + Askarov RFA decisions." },
  2028: { kind: "plan",   phase: "WCF run",       note: "Misa, Dickinson, Chernyshov second contracts start." },
  2029: { kind: "plan",   phase: "Cup run",       note: "Last year of Nurse + Trouba. Stenberg second contract." },
  2030: { kind: "plan",   phase: "Reload",        note: "$17.5M of Nurse + Trouba off the books. Top-4 D to rebuild." },
  2031: { kind: "plan",   phase: "Celebrini yr 5", note: "Final year before Celebrini can walk (NMC year)." },
};

export const BASE_PLAN = {
  2026: {
    L1: ["stenberg", "celebrini", "smith"],
    L2: ["toffoli", "wennberg", "graf"],
    L3: ["marchment", "misa", "sherwood"],
    L4: ["goodrow", "ostapchuk", "lund"],
    D1: ["nurse", "kesselring"],
    D2: ["dickinson", "trouba"],
    D3: ["orlov", "cagnoni"],
    G:  ["nedeljkovic", "comrie"],
    X:  ["dellandrea", "gaudette", "allan"],
    IR: ["chernyshov", "askarov", "couture"],
  },
  2027: {
    L1: ["chernyshov", "celebrini", "smith"],
    L2: ["stenberg", "misa", "graf"],
    L3: ["marchment", "wennberg", "toffoli"],
    L4: ["sherwood", "ostapchuk", "dellandrea"],
    D1: ["dickinson", "kesselring"],
    D2: ["nurse", "trouba"],
    D3: ["allan", "pohlkamp"],
    G:  ["askarov", "nedeljkovic"],
    X:  ["lund", "cagnoni", "tbd:F:0.9"],
    IR: [],
  },
  2028: {
    L1: ["chernyshov", "celebrini", "smith"],
    L2: ["stenberg", "misa", "graf"],
    L3: ["sherwood", "wennberg", "musty"],
    L4: ["marchment", "ostapchuk", "tbd:RW:1"],
    D1: ["dickinson", "kesselring"],
    D2: ["nurse", "trouba"],
    D3: ["allan", "pohlkamp"],
    G:  ["askarov", "ravensbergen"],
    X:  ["tbd:F:1", "tbd:F:1", "tbd:D:1"],
    IR: [],
  },
  2029: {
    L1: ["chernyshov", "celebrini", "smith"],
    L2: ["stenberg", "misa", "musty"],
    L3: ["sherwood", "tbd:C:4", "graf"],
    L4: ["marchment", "ostapchuk", "tbd:RW:1"],
    D1: ["dickinson", "trouba"],
    D2: ["nurse", "verhoeff"],
    D3: ["allan", "pohlkamp"],
    G:  ["askarov", "ravensbergen"],
    X:  ["tbd:F:1", "tbd:F:1", "tbd:D:1"],
    IR: [],
  },
  2030: {
    L1: ["chernyshov", "celebrini", "smith"],
    L2: ["stenberg", "misa", "musty"],
    L3: ["sherwood", "tbd:C:4", "graf"],
    L4: ["marchment", "tbd:C:1.5", "tbd:RW:1"],
    D1: ["dickinson", "verhoeff"],
    D2: ["tbd:LD:7", "pohlkamp"],
    D3: ["sahlinwallenius", "lin"],
    G:  ["askarov", "ravensbergen"],
    X:  ["allan", "tbd:F:1", "tbd:F:1"],
    IR: [],
  },
  2031: {
    L1: ["chernyshov", "celebrini", "smith"],
    L2: ["stenberg", "misa", "musty"],
    L3: ["tbd:LW:3", "tbd:C:4", "graf"],
    L4: ["tbd:LW:1.5", "tbd:C:1.5", "tbd:RW:1"],
    D1: ["dickinson", "verhoeff"],
    D2: ["tbd:LD:7", "pohlkamp"],
    D3: ["sahlinwallenius", "lin"],
    G:  ["askarov", "ravensbergen"],
    X:  ["allan", "tbd:F:1", "tbd:F:1"],
    IR: [],
  },
};

/**
 * Roles by season. C/A = leadership, PP1/PP2 = power play, PK1/PK2 = penalty kill.
 * GOAT is Niket's franchise-cornerstone mark.
 * 26-27 roles: C/A from the team (Sep 25/30); PP/PK units from DFO (Dec 20), the latest published. Later seasons follow Niket's standing notes:
 * Celebrini C + PP1 always · Wennberg A + PK1 every year he's here · Graf PK1 ·
 * Sherwood PK2 · Misa PP2 · Smith PP1 (plan) · Dickinson PP1 from 27-28 ·
 * Chernyshov PP1 from 28-29, never PK · Pohlkamp PP2 from 27-28.
 */
const r = (tags) => tags;
export const ROLES = {
  2026: {
    celebrini: r(["C", "PP1", "GOAT"]), stenberg: ["PP1"], wennberg: ["A", "PP1", "PK1"], smith: ["PP1"], cagnoni: ["PP1"],
    sherwood: ["PP2", "PK2"], misa: ["PP2"], marchment: ["PP2"], orlov: ["PP2"], toffoli: ["A", "PP2"],
    goodrow: ["A", "PK2"], nurse: ["A", "PK1"], trouba: ["PK1"], graf: ["PK1"],
    dickinson: ["PK2"], kesselring: ["PK2"],
  },
  2027: {
    celebrini: ["C", "PP1", "GOAT"], smith: ["PP1"], toffoli: ["A", "PP1"], stenberg: ["PP1"], dickinson: ["PP1"],
    misa: ["PP2"], marchment: ["PP2"], chernyshov: ["PP2"], pohlkamp: ["PP2"],
    wennberg: ["A", "PK1"], graf: ["PK1"], nurse: ["A", "PK1"], trouba: ["PK1"],
    sherwood: ["PK2"], ostapchuk: ["PK2"], kesselring: ["PK2"], allan: ["PK2"],
  },
  2028: {
    celebrini: ["C", "PP1", "GOAT"], smith: ["PP1"], chernyshov: ["PP1"], stenberg: ["PP1"], dickinson: ["PP1"],
    misa: ["PP2"], musty: ["PP2"], marchment: ["PP2"], pohlkamp: ["PP2"],
    wennberg: ["A", "PK1"], graf: ["PK1"], nurse: ["A", "PK1"], trouba: ["PK1"],
    sherwood: ["PK2"], ostapchuk: ["PK2"], kesselring: ["PK2"], allan: ["PK2"],
  },
  2029: {
    celebrini: ["C", "PP1", "GOAT"], smith: ["PP1"], chernyshov: ["PP1"], stenberg: ["PP1"], dickinson: ["PP1"],
    misa: ["PP2"], musty: ["PP2"], marchment: ["PP2"], verhoeff: ["PP2"], pohlkamp: ["PP2"],
    graf: ["PK1"], nurse: ["A", "PK1"], trouba: ["PK1"],
    sherwood: ["PK2"], ostapchuk: ["PK2"], allan: ["PK2"],
  },
  2030: {
    celebrini: ["C", "PP1", "GOAT"], smith: ["PP1"], chernyshov: ["PP1"], stenberg: ["PP1"], dickinson: ["PP1"],
    misa: ["PP2"], musty: ["PP2"], marchment: ["PP2"], verhoeff: ["PP2"], pohlkamp: ["PP2"],
    graf: ["PK1"], sherwood: ["PK2"],
  },
  2031: {
    celebrini: ["C", "PP1", "GOAT"], smith: ["PP1"], chernyshov: ["PP1"], stenberg: ["PP1"], dickinson: ["PP1"],
    misa: ["PP2"], musty: ["PP2"], verhoeff: ["PP2"], pohlkamp: ["PP2"],
    graf: ["PK1"],
  },
};

/**
 * Manual flags: places where the plan conflicts with research or with an earlier
 * standing note. Shown on the player's row and in Notes.
 */
export const PLAN_NOTES = [
  { season: 2028, key: "ravensbergen", level: "conflict", text: "Your plan: G2 in 28-29. Research ETA is 29-30 or later (Michigan State, NCAA)." },
  { season: 2029, key: "graf", level: "conflict", text: "Your note: Graf on L2 from 26-27 on. Stenberg's arrival gives 5 top-six wings for 4 spots; Graf moved to L3 here." },
  { season: 2026, key: "smith", level: "info", text: "Your plan has Smith L1 + PP1. Dec 19 at VAN: L1 with Stenberg and Celebrini, and DFO (Dec 20) now has him on PP1 for Toffoli. Real life matches the plan." },
  { season: 2026, key: "pohlkamp", level: "info", text: "Reassigned to AHL San Jose Dec 4 when Sherwood came off IR. Off the 26-27 NHL rows; plan placements from 27-28 unchanged." },
  { season: 2026, key: "dellandrea", level: "info", text: "Dressed Dec 16 at VGK (Lund out); scratched Dec 8–14 and Dec 19. No source opened gives a reason; not on DFO's or PuckPedia's injury list." },
  { season: 2026, key: "gaudette", level: "info", text: "Dressed Dec 14 vs VAN in place of Toffoli (illness, PHR Dec 14); out Dec 16 and 19." },
  { season: 2026, key: "chernyshov", level: "info", text: "Still on IR (DFO and PuckPedia, Dec 20); did not dress Dec 14, 16 or 19. Return date not confirmed." },
  { season: 2026, key: "askarov", level: "info", text: "IR Dec 20 (hand) after leaving Dec 19 at VAN 3:41 in. Comrie recalled from AHL San Jose; Nedeljkovic starts. Eligible to return Dec 28 at WPG (PHR Dec 20). Plan placements from 27-28 unchanged." },
  { season: 2028, key: "marchment", level: "info", text: "$6.75M on L4. His full NTC ends after 27-28; 16-team M-NTC in 28-29." },
];
