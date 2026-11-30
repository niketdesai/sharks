/**
 * Sharks Personnel Model — Roster Data
 * P071 · v1.0.0-261130
 *
 * COMPLETE OVERHAUL — All contracts verified against Spotrac/PuckPedia/CapWages
 * as of November 30, 2026.
 *
 * All costs in $M, rounded to 1 decimal.
 * Status: e=ELC, x=signed, lr=expiring RFA, lu=expiring UFA, r=projected, f=TBD
 *
 * Age = age at season start (October).
 */

export const STATUS = {
  e:  { label: "ELC",          color: "#008C96" },
  x:  { label: "Signed",       color: "#378ADD" },
  lr: { label: "Expiring RFA", color: "#EF9F27" },
  lu: { label: "Expiring UFA", color: "#D85A30" },
  r:  { label: "Projected",    color: "#9B7FD4" },
  f:  { label: "TBD",          color: "#555" },
};

const p = (name, pos, age, cost, status, tags = []) => ({
  name, pos, age, cost, status, tags,
});
const tbd = (note, cost = null) => ({
  name: note, pos: "", age: null, cost, status: "f", tags: [], isTbd: true,
});

export const YEARS = [
  // ═══════════════════════ 26-27 CURRENT SEASON ═══════════════════════
  {
    id: "26-27", phase: "Playoff push", phaseColor: "#378ADD",
    detail: "Defense rebuilt. Celebrini ext signed. First postseason push since 2019.",
    cap: 104.0, dead: 4.1,
    lines: {
      L1: [ p("Chernyshov","LW",21,0.9,"e",["PK1"]),
            p("Celebrini","C",20,1.0,"lr",["C","PP1","GOAT"]),
            p("Smith","RW",21,1.0,"lr",["PP1"]) ],
      L2: [ p("Stenberg","LW",19,1.1,"e",["PP2"]),
            p("Misa","C",19,1.0,"e",["PP2"]),
            p("Graf","RW",24,4.3,"x",["PK1"]) ],
      L3: [ p("Sherwood","LW",31,5.8,"x",["PK2"]),
            p("Wennberg","C",32,6.0,"x",["A","PK1"]),
            p("Toffoli","RW",34,6.0,"x",["A","PP1"]) ],
      L4: [ p("Goodrow","LW",33,3.6,"lu",["A","PK2"]),
            p("Ostapchuk","C",23,2.4,"x"),
            p("Gaudette","RW",30,2.0,"lu") ],
      D1: [ p("Dickinson","LD",21,0.9,"e",["PP2"]),
            p("Trouba","RD",32,8.3,"x") ],
      D2: [ p("Nurse","LD",31,9.3,"x"),
            p("Orlov","RD",35,6.5,"lu",["PP1"]) ],
      D3: [ p("Cagnoni","LD",23,0.9,"e"),
            p("Kesselring","RD",27,4.5,"x") ],
      G:  [ p("Askarov","G",24,2.0,"lr"),
            p("Nedeljkovic","G",30,3.0,"x") ],
    },
    extras: [
      p("Marchment","LW",31,6.8,"x"),
      p("Dellandrea","C",26,1.6,"x"),
      p("Pohlkamp","RD",22,1.1,"e"),
      p("Comrie","G",31,1.2,"x"),
    ],
    deadItems: [
      { name:"Couture", reason:"LTIR", cost:8.0 },
      { name:"Karlsson", reason:"Retained", cost:1.5 },
      { name:"Hertl", reason:"Retained", cost:1.4 },
    ],
  },
  // ═══════════════════════ 27-28 CUP RUN 1 ═══════════════════════
  {
    id: "27-28", phase: "Cup run 1", phaseColor: "#9B7FD4",
    detail: "Window opens. Celebrini $18.8M kicks in. Smith ext expected.",
    cap: 113.5, dead: 1.4,
    lines: {
      L1: [ p("Chernyshov","LW",22,0.9,"lr"),
            p("Celebrini","C",21,18.8,"x",["C","PP1","GOAT"]),
            p("Smith","RW",22,9.0,"r",["PP1"]) ],
      L2: [ p("Stenberg","LW",20,1.1,"e",["PP2"]),
            p("Misa","C",20,1.0,"lr",["PP2"]),
            p("Graf","RW",25,4.3,"x",["PK1"]) ],
      L3: [ p("Marchment","LW",32,6.8,"x"),
            p("Wennberg","C",33,6.0,"x",["A","PK1"]),
            p("Toffoli","RW",35,6.0,"lu",["A","PP1"]) ],
      L4: [ p("Sherwood","LW",32,5.8,"x",["PK2"]),
            p("Ostapchuk","C",24,2.4,"x"),
            p("Dellandrea","RW",27,1.6,"lu") ],
      D1: [ p("Dickinson","LD",22,0.9,"lr",["PP1"]),
            p("Trouba","RD",33,8.3,"x") ],
      D2: [ p("Nurse","LD",32,9.3,"x"),
            p("Kesselring","RD",28,4.5,"x") ],
      D3: [ p("Cagnoni","LD",24,0.9,"lr"),
            p("Pohlkamp","RD",23,1.1,"lr") ],
      G:  [ p("Askarov","G",25,5.0,"r"),
            p("Nedeljkovic","G",31,3.0,"lu") ],
    },
    extras: [ p("Comrie","G",32,1.2,"lu") ],
    deadItems: [ { name:"Hertl", reason:"Retained", cost:1.4 } ],
  },
  // ═══════════════════════ 28-29 CUP RUN 2 ═══════════════════════
  {
    id: "28-29", phase: "Cup run 2", phaseColor: "#9B7FD4",
    detail: "Peak window. Misa + Dickinson extensions. Toffoli gone.",
    cap: 123.0, dead: 0,
    lines: {
      L1: [ p("Chernyshov","LW",23,4.0,"r",["PP1"]),
            p("Celebrini","C",22,18.8,"x",["C","PP1","GOAT"]),
            p("Smith","RW",23,9.0,"r",["PP1"]) ],
      L2: [ p("Stenberg","LW",21,1.1,"lr",["PP2"]),
            p("Misa","C",21,8.0,"r",["PP2"]),
            p("Graf","RW",26,4.3,"lr",["PK1"]) ],
      L3: [ p("Marchment","LW",33,6.8,"x"),
            p("Wennberg","C",34,6.0,"lu",["A","PK1"]),
            p("Musty","RW",23,0.9,"e") ],
      L4: [ p("Sherwood","LW",33,5.8,"x",["PK2"]),
            p("Ostapchuk","C",25,2.4,"x"),
            tbd("RW — depth",1.0) ],
      D1: [ p("Dickinson","LD",23,8.0,"r",["PP1"]),
            p("Trouba","RD",34,8.3,"x") ],
      D2: [ p("Nurse","LD",33,9.3,"x"),
            p("Kesselring","RD",29,4.5,"lu") ],
      D3: [ p("Cagnoni","LD",25,2.5,"r"),
            p("Pohlkamp","RD",24,2.5,"r",["PP2"]) ],
      G:  [ p("Askarov","G",26,5.0,"r"),
            p("Ravensbergen","G",22,0.9,"e") ],
    },
    extras: [],
    deadItems: [],
  },
  // ═══════════════════════ 29-30 CUP RUN 3 / RETOOL ═══════════════════════
  {
    id: "29-30", phase: "Cup run 3 / retool", phaseColor: "#D85A30",
    detail: "Sustain or retool. Nurse + Trouba expire.",
    cap: 130.0, dead: 0,
    lines: {
      L1: [ p("Chernyshov","LW",24,4.0,"r",["PP1"]),
            p("Celebrini","C",23,18.8,"x",["C","PP1","GOAT"]),
            p("Smith","RW",24,9.0,"r",["PP1"]) ],
      L2: [ p("Stenberg","LW",22,5.0,"r",["PP2"]),
            p("Misa","C",22,8.0,"r",["PP2"]),
            p("Graf","RW",27,5.0,"r",["PK1"]) ],
      L3: [ p("Marchment","LW",34,6.8,"x"),
            p("Musty","RW",24,3.5,"r"),
            p("Sherwood","RW",34,5.8,"x",["PK2"]) ],
      L4: [ tbd("LW — depth",1.5),
            p("Ostapchuk","C",26,2.4,"lu"),
            tbd("RW — depth",1.0) ],
      D1: [ p("Dickinson","LD",24,8.0,"r",["PP1"]),
            p("Trouba","RD",35,8.3,"lu") ],
      D2: [ p("Nurse","LD",34,9.3,"lu"),
            p("Pohlkamp","RD",25,2.5,"r",["PP2"]) ],
      D3: [ p("Cagnoni","LD",26,2.5,"r"),
            tbd("RD — TBD",3.0) ],
      G:  [ p("Askarov","G",27,5.0,"r"),
            p("Ravensbergen","G",23,0.9,"lr") ],
    },
    extras: [],
    deadItems: [],
  },
  // ═══════════════════════ 30-31 RELOAD ═══════════════════════
  {
    id: "30-31", phase: "Reload", phaseColor: "#D85A30",
    detail: "Post-window. Core still young. Nurse + Trouba gone.",
    cap: 135.0, dead: 0,
    lines: {
      L1: [ p("Chernyshov","LW",25,4.0,"r",["PP1"]),
            p("Celebrini","C",24,18.8,"x",["C","PP1","GOAT"]),
            p("Smith","RW",25,9.0,"r",["PP1"]) ],
      L2: [ p("Stenberg","LW",23,5.0,"r",["PP2"]),
            p("Misa","C",23,8.0,"r",["PP2"]),
            p("Graf","RW",28,5.0,"r",["PK1"]) ],
      L3: [ p("Marchment","LW",35,6.8,"lu"),
            p("Musty","RW",25,3.5,"r"),
            p("Sherwood","RW",35,5.8,"lu",["PK2"]) ],
      L4: [ tbd("LW",1.5), tbd("C",1.5), tbd("RW",1.0) ],
      D1: [ p("Dickinson","LD",25,8.0,"r",["PP1"]),
            tbd("RD — partner",7.0) ],
      D2: [ tbd("LD — TBD",5.0),
            p("Pohlkamp","RD",26,2.5,"r",["PP2"]) ],
      D3: [ p("Cagnoni","LD",27,2.5,"r"),
            tbd("RD — TBD",3.0) ],
      G:  [ p("Askarov","G",28,5.0,"r"),
            p("Ravensbergen","G",24,3.0,"r") ],
    },
    extras: [],
    deadItems: [],
  },
  // ═══════════════════════ 31-32 CELEBRINI PEAK ═══════════════════════
  {
    id: "31-32", phase: "Celebrini peak", phaseColor: "#008C96",
    detail: "Celebrini ext final year. Core in prime. D needs full rebuild.",
    cap: 140.0, dead: 0,
    lines: {
      L1: [ p("Chernyshov","LW",26,4.0,"r",["PP1"]),
            p("Celebrini","C",25,18.8,"lu",["C","PP1","GOAT"]),
            p("Smith","RW",26,9.0,"r",["PP1"]) ],
      L2: [ p("Stenberg","LW",24,5.0,"r",["PP2"]),
            p("Misa","C",24,8.0,"r",["PP2"]),
            p("Graf","RW",29,5.0,"r",["PK1"]) ],
      L3: [ p("Musty","LW",26,3.5,"r"),
            tbd("C — TBD",4.0),
            tbd("RW — TBD",3.0) ],
      L4: [ tbd("LW",1.5), tbd("C",1.5), tbd("RW",1.0) ],
      D1: [ p("Dickinson","LD",26,8.0,"r",["PP1"]),
            tbd("RD — partner",7.0) ],
      D2: [ tbd("LD — TBD",5.0),
            p("Pohlkamp","RD",27,5.0,"r",["PP2"]) ],
      D3: [ p("Cagnoni","LD",28,2.5,"r"),
            tbd("RD — TBD",3.0) ],
      G:  [ p("Askarov","G",29,5.0,"r"),
            p("Ravensbergen","G",25,3.0,"r") ],
    },
    extras: [],
    deadItems: [],
  },
];

// Compute spend totals — separates committed (signed) from estimated (projected/TBD)
YEARS.forEach((yr) => {
  let committed = 0, estimated = 0;
  [...Object.values(yr.lines).flat(), ...yr.extras].forEach((pl) => {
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

export const LINE_ORDER = ["L1","L2","L3","L4","D1","D2","D3","G"];
export const SECTION_BREAKS = { L1:"Forwards", D1:"Defense", G:"Goalies" };
export const SECTION_ENDS = { L4:true, D3:true, G:true };
