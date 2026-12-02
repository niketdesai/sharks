/**
 * Data validator — runs before every build (npm run build → prebuild).
 * Fails the build on errors; prints warnings and plan conflicts.
 */
import { PLAYERS } from "../src/data/players.js";
import { SOURCES, CAP, DEAD, DISCREPANCIES } from "../src/data/meta.js";
import { BASE_PLAN, SEASONS, ROLES } from "../src/data/plan.js";
import { PICKS, COMPS, MOVES } from "../src/data/assets.js";
import { resolveAll, label, fmt, isTbd } from "../src/model/engine.js";

let errors = 0, warns = 0;
const err = (m) => { errors++; console.log("  ✗ " + m); };
const warn = (m) => { warns++; console.log("  ! " + m); };

console.log("P071 data validation");

// Players
for (const [k, p] of Object.entries(PLAYERS)) {
  if (!p.name || !p.pos) err(`${k}: missing name/pos`);
  if (p.born && !/^\d{4}-\d{2}-\d{2}$/.test(p.born)) err(`${k}: bad born ${p.born}`);
  for (const s of p.src) if (!SOURCES[s]) err(`${k}: unknown source "${s}"`);
  if (!p.src.length) err(`${k}: no sources`);
  const cs = [...p.contracts].sort((a, b) => a.start - b.start);
  for (let i = 0; i < cs.length; i++) {
    const c = cs[i];
    if (c.end < c.start) err(`${k}: contract ends before it starts`);
    if (!["RFA", "UFA"].includes(c.expiry)) err(`${k}: contract expiry must be RFA/UFA`);
    if (i > 0 && c.start <= cs[i - 1].end) err(`${k}: overlapping contracts`);
  }
  const lastEnd = cs.length ? cs[cs.length - 1].end : -1;
  for (const s of p.proj) if (s.start <= lastEnd) err(`${k}: projection starts inside a signed contract`);
}

// Plan
for (const y of SEASONS) {
  if (!CAP[y]) err(`${label(y)}: no cap entry`);
  if (!DEAD[y]) err(`${label(y)}: no dead-cap entry`);
  for (const [row, list] of Object.entries(BASE_PLAN[y])) for (const e of list) {
    if (!isTbd(e) && !PLAYERS[e]) err(`${label(y)} ${row}: unknown key ${e}`);
  }
  for (const k of Object.keys(ROLES[y] || {})) if (!PLAYERS[k]) err(`${label(y)} roles: unknown key ${k}`);
}

// Assets
for (const [yr, rounds] of Object.entries(PICKS)) for (let r = 1; r <= 7; r++) if (!rounds[r]) err(`picks ${yr} R${r} missing`);
for (const [k, c] of Object.entries(COMPS)) for (const x of c.comps) for (const s of x.src) if (!SOURCES[s]) err(`comps ${k}: unknown source ${s}`);
for (const [k, c] of Object.entries(COMPS)) for (const x of c.comps) if ((x.aav == null) === !x.range) err(`comps ${k}: ${x.player} needs exactly one of aav or range`);
for (const d of DISCREPANCIES) {
  if (!["open", "resolved"].includes(d.status)) err(`discrepancy "${d.topic}": status must be open|resolved`);
  for (const s of d.src) if (!SOURCES[s]) err(`discrepancy "${d.topic}": unknown source ${s}`);
}
if (!MOVES.length) warn("no transaction log");

// Resolved seasons
for (const s of resolveAll(null)) {
  const t = s.totals;
  console.log(`  ${s.label}  cap ${fmt(s.cap.upper)}  total ${fmt(t.total)}  space ${fmt(t.space)}  committed ${fmt(t.committed)}  proj ${fmt(t.projected)}  open ${fmt(t.open)}  dead ${fmt(t.dead)}  active ${t.active}`);
  for (const f of s.flags) {
    if (f.level === "error") err(`${s.label}: ${f.text}`);
    else if (f.level === "warn") warn(`${s.label}: ${f.text}`);
    else console.log(`  · ${s.label}: ${f.text}`);
  }
}

console.log(`\n${errors} error(s), ${warns} warning(s)`);
if (errors) process.exit(1);
