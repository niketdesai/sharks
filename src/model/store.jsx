/**
 * Scenario store — your edits layered over the base data.
 *
 * scenario = {
 *   plan: { [year]: { L1:[...], ... } }   edited seasons only
 *   aav:  { "key:segStart": $M }          projected-contract overrides
 *   tbd:  { "year:row:i": $M }            open-slot estimate overrides
 *   cap:  { [year]: $M }                  cap ceiling assumptions
 * }
 * Persisted per browser (localStorage). Export/import as JSON to share or keep.
 */
import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { BASE_PLAN } from "../data/plan.js";
import { resolveAll } from "./engine.js";

const KEY = "p071_scenario_v3";
const EMPTY = { plan: {}, aav: {}, tbd: {}, cap: {} };
const Ctx = createContext(null);

const load = () => {
  try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); return s ? { ...EMPTY, ...s } : EMPTY; }
  catch { return EMPTY; }
};
const clone = (o) => JSON.parse(JSON.stringify(o));

export function ScenarioProvider({ children }) {
  const [scen, setScen] = useState(load);
  const [edit, setEdit] = useState(false);

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(scen)); } catch { /* private mode */ } }, [scen]);

  const seasons = useMemo(() => resolveAll(scen), [scen]);

  const changes = useMemo(() => {
    let n = Object.keys(scen.aav).length + Object.keys(scen.tbd).length + Object.keys(scen.cap).length;
    for (const [y, p] of Object.entries(scen.plan)) {
      for (const row of Object.keys(p)) {
        const a = p[row] || [], b = BASE_PLAN[y][row] || [];
        const len = Math.max(a.length, b.length);
        for (let i = 0; i < len; i++) if (a[i] !== b[i]) n++;
      }
    }
    return n;
  }, [scen]);

  const mutatePlan = useCallback((y, fn) => {
    setScen((s) => {
      const plan = clone(s.plan[y] || BASE_PLAN[y]);
      fn(plan);
      return { ...s, plan: { ...s.plan, [y]: plan } };
    });
  }, []);

  const api = useMemo(() => ({
    scen, seasons, changes, edit, setEdit,
    swap: (y, a, b) => mutatePlan(y, (p) => {
      p[a.row] = p[a.row] || []; p[b.row] = p[b.row] || [];
      const va = p[a.row][a.i], vb = p[b.row][b.i];
      p[a.row][a.i] = vb; p[b.row][b.i] = va;
      for (const r of [a.row, b.row]) p[r] = p[r].filter((v) => v !== undefined);
    }),
    setSlot: (y, row, i, value) => mutatePlan(y, (p) => { p[row] = p[row] || []; p[row][i] = value; }),
    addTo: (y, row, value) => mutatePlan(y, (p) => { p[row] = [...(p[row] || []), value]; }),
    removeFrom: (y, row, i) => mutatePlan(y, (p) => { p[row] = (p[row] || []).filter((_, j) => j !== i); }),
    setAav: (segKey, v) => setScen((s) => { const aav = { ...s.aav }; if (v == null) delete aav[segKey]; else aav[segKey] = v; return { ...s, aav }; }),
    setTbd: (k, v) => setScen((s) => { const tbd = { ...s.tbd }; if (v == null) delete tbd[k]; else tbd[k] = v; return { ...s, tbd }; }),
    setCap: (y, v) => setScen((s) => { const cap = { ...s.cap }; if (v == null) delete cap[y]; else cap[y] = v; return { ...s, cap }; }),
    reset: () => setScen(EMPTY),
    importJson: (obj) => setScen({ ...EMPTY, ...obj }),
  }), [scen, seasons, changes, edit, mutatePlan]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export const useModel = () => useContext(Ctx);
