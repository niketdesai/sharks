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
 *
 * Shared links: ?s=<code> carries a scenario (deflate + base64url). Opening one
 * shows that scenario read-only until the viewer copies it into their own edits
 * or exits. The viewer's own scenario is never touched without a confirm.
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

/* ── share codes ── */
const b64u = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const pipe = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
export async function encodeScenario(scen) {
  const json = new TextEncoder().encode(JSON.stringify(scen));
  if (typeof CompressionStream === "function") return "z" + b64u(await pipe(json, new CompressionStream("deflate-raw")));
  return "j" + b64u(json);
}
export async function decodeScenario(code) {
  const body = unb64u(code.slice(1));
  const bytes = code[0] === "z" ? await pipe(body, new DecompressionStream("deflate-raw")) : body;
  const obj = JSON.parse(new TextDecoder().decode(bytes));
  return { ...EMPTY, ...obj };
}
const shareParam = () => new URLSearchParams(window.location.search).get("s");
const clearShareParam = () => {
  const u = new URL(window.location.href); u.searchParams.delete("s");
  history.replaceState(null, "", u.pathname + u.search + u.hash);
};
const countChanges = (scen) => {
  let n = Object.keys(scen.aav).length + Object.keys(scen.tbd).length + Object.keys(scen.cap).length;
  for (const [y, p] of Object.entries(scen.plan)) {
    for (const row of Object.keys(p)) {
      const a = p[row] || [], b = BASE_PLAN[y]?.[row] || [];
      const len = Math.max(a.length, b.length);
      for (let i = 0; i < len; i++) if (a[i] !== b[i]) n++;
    }
  }
  return n;
};

export function ScenarioProvider({ children }) {
  const [scen, setScen] = useState(load);
  const [edit, setEditRaw] = useState(false);
  const [shared, setShared] = useState(null); // { scen } while viewing a shared link
  const [shareError, setShareError] = useState(null);

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(scen)); } catch { /* private mode */ } }, [scen]);

  useEffect(() => {
    const code = shareParam();
    if (!code) return;
    decodeScenario(code)
      .then((s) => setShared({ scen: s }))
      .catch(() => { setShareError("That shared link is damaged or incomplete."); clearShareParam(); });
  }, []);

  const active = shared ? shared.scen : scen;
  const seasons = useMemo(() => resolveAll(active), [active]);
  const changes = useMemo(() => countChanges(active), [active]);
  const ownChanges = useMemo(() => countChanges(scen), [scen]);
  const setEdit = useCallback((v) => { if (!shared) setEditRaw(v); }, [shared]);

  const mutatePlan = useCallback((y, fn) => {
    setScen((s) => {
      const plan = clone(s.plan[y] || BASE_PLAN[y]);
      fn(plan);
      return { ...s, plan: { ...s.plan, [y]: plan } };
    });
  }, []);

  const api = useMemo(() => ({
    scen: active, seasons, changes, edit: edit && !shared, setEdit,
    shared: !!shared, ownChanges, shareError, clearShareError: () => setShareError(null),
    shareUrl: async () => {
      const u = new URL(window.location.href);
      u.searchParams.set("s", await encodeScenario(scen));
      return u.toString();
    },
    adoptShared: () => {
      if (!shared) return;
      if (ownChanges && !confirm(`Replace your ${ownChanges} change${ownChanges === 1 ? "" : "s"} with the shared scenario?`)) return;
      setScen(shared.scen); setShared(null); clearShareParam();
    },
    exitShared: () => { setShared(null); clearShareParam(); },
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
  }), [scen, active, shared, ownChanges, shareError, seasons, changes, edit, setEdit, mutatePlan]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export const useModel = () => useContext(Ctx);
