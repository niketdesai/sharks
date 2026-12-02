/**
 * Model engine — pure functions. No React. Used by the UI and scripts/validate.mjs.
 *
 * resolveSeason(year, scenario) turns plan + contracts + roles into display rows,
 * cap totals, and flags. Everything the UI shows is derived here.
 */

import { PLAYERS } from "../data/players.js";
import { STATS } from "../data/stats.js";
import { CAP, DEAD, LEAGUE_MIN } from "../data/meta.js";
import { SEASONS, SEASON_META, BASE_PLAN, ROLES, PLAN_NOTES } from "../data/plan.js";

export { SEASONS };

export const LINES = {
  F: ["L1", "L2", "L3", "L4"],
  D: ["D1", "D2", "D3"],
  G: ["G"],
};
export const ROW_SIZE = { L1: 3, L2: 3, L3: 3, L4: 3, D1: 2, D2: 2, D3: 2, G: 2 };
export const ALL_ROWS = [...LINES.F, ...LINES.D, ...LINES.G, "X", "IR"];
export const ROW_RANK = { L1: 1, L2: 2, L3: 3, L4: 4, D1: 1, D2: 2, D3: 3, G: 1, X: 9, IR: 10 };

export const STATUS = {
  e:  { label: "ELC",          short: "ELC" },
  x:  { label: "Signed",       short: "SGN" },
  lr: { label: "Expiring RFA", short: "RFA" },
  lu: { label: "Expiring UFA", short: "UFA" },
  r:  { label: "Projected",    short: "PRJ" },
  f:  { label: "Open slot",    short: "TBD" },
  n:  { label: "No contract",  short: "—" },
};

export const label = (y) => `${String(y % 100).padStart(2, "0")}-${String((y + 1) % 100).padStart(2, "0")}`;
export const round1 = (v) => Math.round(v * 10) / 10;
export const fmt = (v) => (v == null || Number.isNaN(v) ? "—" : (Math.round(v * 10) / 10).toFixed(1));
/** Exact contract figure: up to 3 decimals, trailing zeros trimmed (13.75, 0.975, 6.0). */
export const fmtExact = (v) => (v == null ? "—" : Number.isInteger(v * 10) ? v.toFixed(1) : String(Math.round(v * 1000) / 1000));

/** Age on Oct 1 of the season's start year. null when birth date is unverified. */
export function ageAt(born, y) {
  if (!born) return null;
  const [by, bm, bd] = born.split("-").map(Number);
  let a = y - by;
  if (bm > 10 || (bm === 10 && bd > 1)) a -= 1;
  return a;
}

export const isTbd = (s) => typeof s === "string" && s.startsWith("tbd:");
export function parseTbd(s) {
  const [, pos, est] = s.split(":");
  return { pos, est: Number(est) || 0 };
}
export const makeTbd = (pos, est) => `tbd:${pos}:${est}`;

export const posGroup = (pos) => (pos === "G" ? "G" : ["LD", "RD", "D"].includes(pos) ? "D" : "F");

/** Projection segment covering y, with scenario AAV override applied. */
function projAt(p, y, scen) {
  for (const seg of p.proj) {
    if (y >= seg.start && y < seg.start + seg.years) {
      const k = `${p.key}:${seg.start}`;
      const aav = scen?.aav?.[k] ?? seg.aav;
      return { ...seg, aav, edited: scen?.aav?.[k] != null, segKey: k, end: seg.start + seg.years - 1 };
    }
  }
  return null;
}

/** Contract state of a player in season y. */
export function contractAt(key, y, scen) {
  const p = PLAYERS[key];
  if (!p) return { status: "n", aav: 0 };
  const c = p.contracts.find((c) => y >= c.start && y <= c.end);
  if (c) {
    const next = p.contracts.find((n) => n.start === c.end + 1);
    const last = y === c.end && !next;
    const status = last ? (c.expiry === "RFA" ? "lr" : "lu") : c.type === "ELC" ? "e" : "x";
    return { status, aav: c.aav, signed: true, contract: c, end: next ? next.end : c.end, expiry: c.expiry, extended: !!next };
  }
  const seg = projAt(p, y, scen);
  if (seg) return { status: "r", aav: seg.aav, signed: false, proj: seg, end: seg.end, edited: seg.edited };
  return { status: "n", aav: 0, signed: false };
}

export function rolesAt(key, y) {
  return (ROLES[y] && ROLES[y][key]) || [];
}

/** Effective plan for a season (base, or the scenario's edited copy). */
export function planAt(y, scen) {
  return scen?.plan?.[y] || BASE_PLAN[y];
}

export function capAt(y, scen) {
  const base = CAP[y];
  const v = scen?.cap?.[y];
  return { ...base, upper: v ?? base.upper, edited: v != null };
}

function findRow(plan, key) {
  for (const row of ALL_ROWS) {
    const i = (plan[row] || []).indexOf(key);
    if (i >= 0) return row;
  }
  return null;
}

/** Current-season stat line for a player, or null. Short = what fits on a row. */
export function statLine(key) {
  const s = STATS.skaters[key];
  if (s) return { kind: "s", ...s, short: `${s.p}p`, long: `${s.gp} GP · ${s.g} G · ${s.a} A · ${s.p} P · ${s.pm > 0 ? "+" : ""}${s.pm} · ${s.toi} TOI` };
  const g = STATS.goalies[key];
  if (g) return { kind: "g", ...g, short: g.svp.toFixed(3).replace(/^0/, ""), long: `${g.gp} GP · ${g.w}-${g.l}-${g.ot} · ${g.svp.toFixed(3).replace(/^0/, "")} SV% · ${g.gaa.toFixed(2)} GAA` };
  return null;
}

/** Resolve one season into cells, totals, flags. */
export function resolveSeason(y, scen) {
  const plan = planAt(y, scen);
  const prevPlan = SEASONS.includes(y - 1) ? planAt(y - 1, scen) : null;
  const cap = capAt(y, scen);
  const meta = SEASON_META[y];
  const flags = [];
  const seen = new Map();
  const rows = {};

  for (const row of ALL_ROWS) {
    rows[row] = (plan[row] || []).map((entry, i) => {
      if (isTbd(entry)) {
        const t = parseTbd(entry);
        const k = `${y}:${row}:${i}`;
        const est = scen?.tbd?.[k] ?? t.est;
        return { kind: "tbd", id: `${row}:${i}`, row, i, pos: t.pos, aav: est, status: "f", group: posGroup(t.pos === "F" ? "C" : t.pos) };
      }
      const p = PLAYERS[entry];
      if (!p) {
        flags.push({ level: "error", text: `Unknown player key "${entry}" in ${row}.` });
        return { kind: "tbd", id: `${row}:${i}`, row, i, pos: "?", aav: 0, status: "f", group: "F" };
      }
      if (seen.has(entry)) flags.push({ level: "error", key: entry, text: `${p.last} appears twice (${seen.get(entry)} and ${row}).` });
      seen.set(entry, row);
      const k = contractAt(entry, y, scen);
      if (k.status === "n") flags.push({ level: "error", key: entry, text: `${p.last}: no contract or projection in ${label(y)}.` });
      const prevRow = prevPlan ? findRow(prevPlan, entry) : null;
      const prev = prevPlan ? contractAt(entry, y - 1, scen) : null;
      const rank = ROW_RANK[row], prevRank = prevRow ? ROW_RANK[prevRow] : null;
      const sameGroup = prevRow && prevRow[0] === row[0];
      let move = null;
      if (prevPlan && !prevRow) move = "new";
      else if (sameGroup && rank < prevRank && prevRow !== "X" && prevRow !== "IR") move = "up";
      else if (sameGroup && rank > prevRank && row !== "X" && row !== "IR") move = "down";
      const raise = prev && prevRow && k.aav - prev.aav >= 1 ? k.aav - prev.aav : 0;
      const notes = PLAN_NOTES.filter((n) => n.season === y && n.key === entry);
      return {
        kind: "p", key: entry, id: `${row}:${i}`, row, i,
        name: p.last, full: p.name, pos: p.pos, shoots: p.shoots, group: posGroup(p.pos),
        age: ageAt(p.born, y), aav: k.aav, status: k.status, signed: k.signed, end: k.end, expiry: k.expiry,
        edited: k.edited, proj: k.proj, contract: k.contract,
        tags: rolesAt(entry, y), move, raise, notes, injury: y === 2026 ? p.injury : null,
        stat: y === 2026 ? statLine(entry) : null,
      };
    });
  }

  // Row-size checks
  for (const row of Object.keys(ROW_SIZE)) {
    const n = rows[row].length;
    if (n !== ROW_SIZE[row]) flags.push({ level: "warn", text: `${row} has ${n} of ${ROW_SIZE[row]} slots.` });
  }

  // Roles: unit sizes and tagged-but-absent players
  const units = { PP1: [], PP2: [], PK1: [], PK2: [], C: [], A: [] };
  for (const [key, tags] of Object.entries(ROLES[y] || {})) {
    if (!seen.has(key)) {
      flags.push({ level: "warn", key, text: `${PLAYERS[key]?.last || key} has roles in ${label(y)} but isn't on the roster.` });
      continue;
    }
    if (seen.get(key) === "IR") continue;
    for (const t of tags) if (units[t]) units[t].push(PLAYERS[key].last);
  }
  for (const [u, max] of [["PP1", 5], ["PP2", 5], ["PK1", 4], ["PK2", 4], ["C", 1], ["A", 4]]) {
    if (units[u].length > max) flags.push({ level: "warn", text: `${u} has ${units[u].length} (max ${max}): ${units[u].join(", ")}.` });
  }

  // Totals
  const all = ALL_ROWS.flatMap((r) => rows[r]);
  const sum = (f) => round1(all.filter(f).reduce((s, c) => s + (c.aav || 0), 0));
  const committed = sum((c) => c.kind === "p" && c.signed);
  const projected = sum((c) => c.kind === "p" && !c.signed);
  const open = sum((c) => c.kind === "tbd");
  const deadItems = DEAD[y] || [];
  const dead = round1(deadItems.reduce((s, d) => s + d.cost, 0));
  const exactTotal = all.reduce((s, c) => s + (c.aav || 0), 0) + deadItems.reduce((s, d) => s + d.cost, 0);
  const total = round1(exactTotal);
  const space = round1(cap.upper - exactTotal);
  const byGroup = { F: 0, D: 0, G: 0 };
  for (const c of all) byGroup[c.group] = (byGroup[c.group] || 0) + (c.aav || 0);
  for (const g of Object.keys(byGroup)) byGroup[g] = round1(byGroup[g]);
  const active = ALL_ROWS.filter((r) => r !== "IR").reduce((n, r) => n + rows[r].length, 0);
  const openSlots = all.filter((c) => c.kind === "tbd").length;

  if (space < 0) flags.push({ level: "error", text: `Over the cap by $${fmt(-space)}M.` });
  if (active > 23) flags.push({ level: "warn", text: `Active roster ${active} > 23.` });
  if (active < 20) flags.push({ level: "warn", text: `Active roster ${active} < 20.` });
  for (const n of PLAN_NOTES.filter((n) => n.season === y)) flags.push({ level: n.level, key: n.key, text: n.text });
  for (const c of all) if (c.kind === "p" && c.age == null && PLAYERS[c.key].born == null) {
    flags.push({ level: "info", key: c.key, text: `${c.name}: birth date not verified; age left blank.` });
  }

  return {
    y, label: label(y), meta, cap, rows, deadItems, flags, units,
    totals: { committed, projected, open, dead, total, exactTotal, space, byGroup, active, openSlots, minSalary: LEAGUE_MIN[y] },
  };
}

export function resolveAll(scen) {
  return SEASONS.map((y) => resolveSeason(y, scen));
}

/** First season (and row) a player appears in the effective plan. */
export function firstAppearance(key, scen) {
  for (const y of SEASONS) {
    const row = findRow(planAt(y, scen), key);
    if (row) return { y, row };
  }
  return null;
}

/** Players that are not on a season's plan but have a contract or projection that season. */
export function availableFor(y, scen) {
  const plan = planAt(y, scen);
  const on = new Set(ALL_ROWS.flatMap((r) => plan[r] || []));
  return Object.keys(PLAYERS)
    .filter((k) => !on.has(k))
    .map((k) => ({ key: k, p: PLAYERS[k], k: contractAt(k, y, scen) }))
    .sort((a, b) => a.p.last.localeCompare(b.p.last));
}
