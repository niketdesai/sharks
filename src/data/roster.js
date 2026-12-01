/**
 * Sharks Personnel Model — Roster Construction
 * P071 · v2.0.0-261201
 *
 * This file defines WHO plays WHERE each year.
 * Contract status, age, and cost auto-derive from players.js.
 * Only line assignments and TBD slots are manual.
 */

import { buildPlayer } from "./players.js";

export const STATUS = {
  e:  { label: "ELC",          color: "#008C96" },
  x:  { label: "Signed",       color: "#378ADD" },
  lr: { label: "Expiring RFA", color: "#EF9F27" },
  lu: { label: "Expiring UFA", color: "#D85A30" },
  r:  { label: "Projected",    color: "#9B7FD4" },
  f:  { label: "TBD",          color: "#555" },
};

const tbd = (note, cost = null) => ({
  name: note, pos: "", age: null, cost, status: "f", tags: [], isTbd: true,
});

/** Build a year's roster from player keys */
const year = (id, meta, lineKeys, extraKeys = [], deadItems = []) => {
  const lines = {};
  for (const [lineId, keys] of Object.entries(lineKeys)) {
    lines[lineId] = keys.map(k =>
      typeof k === "string" ? buildPlayer(k, id) : k // string=player key, object=TBD
    );
  }
  const extras = extraKeys.map(k =>
    typeof k === "string" ? buildPlayer(k, id) : k
  );
  return { id, ...meta, lines, extras, deadItems };
};

export const CAP_CEILINGS = {
  "26-27": 104.0, "27-28": 113.5, "28-29": 123.0,
  "29-30": 130.0, "30-31": 135.0, "31-32": 140.0,
};
export const DEAD_CAP = {
  "26-27": [ { name:"Couture", reason:"LTIR", cost:8.0 }, { name:"Karlsson", reason:"Retained", cost:1.5 }, { name:"Hertl", reason:"Retained", cost:1.4 } ],
  "27-28": [ { name:"Hertl", reason:"Retained", cost:1.4 } ],
  "28-29": [], "29-30": [], "30-31": [], "31-32": [],
};

export const YEARS = [
  year("26-27", {
    phase: "Playoff push", phaseColor: "#378ADD",
    detail: "Defense rebuilt. Celebrini ext signed. First postseason push since 2019.",
    cap: 104.0, dead: 10.9,
  }, {
    L1: ["chernyshov", "celebrini", "smith"],
    L2: ["stenberg", "misa", "graf"],
    L3: ["sherwood", "wennberg", "toffoli"],
    L4: ["goodrow", "ostapchuk", "gaudette"],
    D1: ["dickinson", "trouba"],
    D2: ["nurse", "orlov"],
    D3: ["cagnoni", "kesselring"],
    G:  ["askarov", "nedeljkovic"],
  }, ["marchment", "dellandrea", "pohlkamp", "comrie"],
     DEAD_CAP["26-27"]),

  year("27-28", {
    phase: "Cup run 1", phaseColor: "#9B7FD4",
    detail: "Window opens. Celebrini $18.8M kicks in. Smith ext expected.",
    cap: 113.5, dead: 1.4,
  }, {
    L1: ["chernyshov", "celebrini", "smith"],
    L2: ["stenberg", "misa", "graf"],
    L3: ["marchment", "wennberg", "toffoli"],
    L4: ["sherwood", "ostapchuk", "dellandrea"],
    D1: ["dickinson", "trouba"],
    D2: ["nurse", "kesselring"],
    D3: ["cagnoni", "pohlkamp"],
    G:  ["askarov", "nedeljkovic"],
  }, ["comrie"], DEAD_CAP["27-28"]),

  year("28-29", {
    phase: "Cup run 2", phaseColor: "#9B7FD4",
    detail: "Peak window. Misa + Dickinson extensions. Toffoli gone.",
    cap: 123.0, dead: 0,
  }, {
    L1: ["chernyshov", "celebrini", "smith"],
    L2: ["stenberg", "misa", "graf"],
    L3: ["marchment", "wennberg", "musty"],
    L4: ["sherwood", "ostapchuk", tbd("RW — depth", 1.0)],
    D1: ["dickinson", "trouba"],
    D2: ["nurse", "kesselring"],
    D3: ["cagnoni", "pohlkamp"],
    G:  ["askarov", "ravensbergen"],
  }, [], DEAD_CAP["28-29"]),

  year("29-30", {
    phase: "Cup run 3 / retool", phaseColor: "#D85A30",
    detail: "Sustain or retool. Nurse + Trouba expire.",
    cap: 130.0, dead: 0,
  }, {
    L1: ["chernyshov", "celebrini", "smith"],
    L2: ["stenberg", "misa", "graf"],
    L3: ["marchment", "musty", "sherwood"],
    L4: [tbd("LW — depth", 1.5), "ostapchuk", tbd("RW — depth", 1.0)],
    D1: ["dickinson", "trouba"],
    D2: ["nurse", "pohlkamp"],
    D3: ["cagnoni", tbd("RD — TBD", 3.0)],
    G:  ["askarov", "ravensbergen"],
  }, [], DEAD_CAP["29-30"]),

  year("30-31", {
    phase: "Reload", phaseColor: "#D85A30",
    detail: "Post-window. Core still young. Nurse + Trouba gone.",
    cap: 135.0, dead: 0,
  }, {
    L1: ["chernyshov", "celebrini", "smith"],
    L2: ["stenberg", "misa", "graf"],
    L3: ["marchment", "musty", "sherwood"],
    L4: [tbd("LW", 1.5), tbd("C", 1.5), tbd("RW", 1.0)],
    D1: ["dickinson", tbd("RD — partner", 7.0)],
    D2: [tbd("LD — TBD", 5.0), "pohlkamp"],
    D3: ["cagnoni", tbd("RD — TBD", 3.0)],
    G:  ["askarov", "ravensbergen"],
  }, [], DEAD_CAP["30-31"]),

  year("31-32", {
    phase: "Celebrini peak", phaseColor: "#008C96",
    detail: "Celebrini ext final year. Core in prime.",
    cap: 140.0, dead: 0,
  }, {
    L1: ["chernyshov", "celebrini", "smith"],
    L2: ["stenberg", "misa", "graf"],
    L3: ["musty", tbd("C — TBD", 4.0), tbd("RW — TBD", 3.0)],
    L4: [tbd("LW", 1.5), tbd("C", 1.5), tbd("RW", 1.0)],
    D1: ["dickinson", tbd("RD — partner", 7.0)],
    D2: [tbd("LD — TBD", 5.0), "pohlkamp"],
    D3: ["cagnoni", tbd("RD — TBD", 3.0)],
    G:  ["askarov", "ravensbergen"],
  }, [], DEAD_CAP["31-32"]),
];

// ══════════ COMPUTE SPEND TOTALS ══════════
YEARS.forEach((yr) => {
  let committed = 0, estimated = 0;
  const deadTotal = (yr.deadItems || []).reduce((s, d) => s + d.cost, 0);
  yr.dead = Math.round(deadTotal * 10) / 10;
  [...Object.values(yr.lines).flat(), ...yr.extras].forEach((pl) => {
    if (!pl) return;
    if (pl.isTbd) { if (pl.cost) estimated += pl.cost; }
    else {
      if (pl.status === "r") estimated += pl.cost || 0;
      else committed += pl.cost || 0;
    }
  });
  yr.committed = Math.round(committed * 10) / 10;
  yr.estimated = Math.round(estimated * 10) / 10;
  yr.spend = Math.round((committed + estimated) * 10) / 10;
  yr.space = Math.round((yr.cap - yr.spend - yr.dead) * 10) / 10;
});

// ══════════ MOVES LOG — what shaped each year ══════════
export const MOVES = {
  "26-27": [
    { type:"ext", text:"Celebrini signs 5yr/$94M ext ($18.8M AAV), starts 27-28" },
    { type:"trade", text:"Nurse acquired from EDM for Mukhamadullin + Sharp" },
    { type:"sign", text:"Trouba 4yr/$33M, Marchment 5yr/$33.75M, Kesselring 3yr/$13.5M" },
    { type:"trade", text:"Eklund traded to OTT for #9 pick (Verhoeff)" },
    { type:"draft", text:"Stenberg #2 overall, Lin #21, Verhoeff #9" },
    { type:"gone", text:"Ferraro (WPG), Desharnais (WSH), Reaves (retired)" },
  ],
  "27-28": [
    { type:"ext", text:"Smith ext expected ~$9M AAV" },
    { type:"gone", text:"Orlov, Goodrow, Gaudette walk (UFA)" },
  ],
  "28-29": [
    { type:"ext", text:"Misa ext ~$8M, Dickinson ext ~$8M" },
    { type:"gone", text:"Toffoli walks (UFA). Musty graduates from AHL." },
  ],
  "29-30": [
    { type:"ext", text:"Stenberg, Graf re-sign ~$5M each" },
    { type:"gone", text:"Nurse + Trouba both expire (UFA) — massive D cliff" },
  ],
};

export const LINE_ORDER = ["L1","L2","L3","L4","D1","D2","D3","G"];
export const SECTION_BREAKS = { L1:"Forwards", D1:"Defense", G:"Goalies" };
export const SECTION_ENDS = { L4:true, D3:true, G:true };
