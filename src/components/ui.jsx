import { useEffect, useState as useStateSafe } from "react";
import { T, st, hexA } from "../theme/tokens.js";
import { STATUS, fmt } from "../model/engine.js";
import { SOURCES } from "../data/meta.js";

export function useMedia(q) {
  const get = () => typeof window !== "undefined" && window.matchMedia(q).matches;
  const [m, setM] = useStateSafe(get);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [q]);
  return m;
}

export function StatusSwatch({ s, w = 10, h = 10 }) {
  const c = T.status[s];
  const dashed = s === "f" || s === "r";
  return (
    <span style={{
      display: "inline-block", width: w, height: h, borderRadius: 2, flexShrink: 0,
      background: s === "f" ? "transparent" : c,
      border: dashed ? `1px dashed ${s === "f" ? T.c.t5 : c}` : "none",
      opacity: s === "r" ? 0.85 : 1,
    }} />
  );
}

export function RoleMarks({ tags, compact }) {
  const lead = tags.includes("C") ? "C" : tags.includes("A") ? "A" : null;
  const pp = tags.find((t) => t === "PP1" || t === "PP2");
  const pk = tags.find((t) => t === "PK1" || t === "PK2");
  const cell = { display: "inline-flex", alignItems: "center", justifyContent: "center", height: 12 };
  return (
    <span style={{ display: "inline-grid", gridTemplateColumns: compact ? "11px 14px 14px" : "12px 16px 16px", columnGap: 2, alignItems: "center" }}>
      <span style={cell}>
        {lead && (
          <span title={lead === "C" ? "Captain" : "Alternate captain"} style={{
            width: 11, height: 11, borderRadius: 6, fontFamily: T.fonts.mono, fontSize: 7.5, fontWeight: 700, lineHeight: "11px", textAlign: "center",
            color: lead === "C" ? T.c.bg1 : T.c.t1, background: lead === "C" ? T.c.t0 : "transparent",
            boxShadow: lead === "A" ? `inset 0 0 0 1px ${T.c.t4}` : "none",
          }}>{lead}</span>
        )}
      </span>
      <span style={{ ...cell, ...st.mono(8.5, pp === "PP1" ? T.role.PP1.fg : T.role.PP2.fg, { fontWeight: 600 }) }} title={pp ? `Power play unit ${pp[2]}` : undefined}>
        {pp ? `P${pp[2]}` : ""}
      </span>
      <span style={{ ...cell, ...st.mono(8.5, pk === "PK1" ? T.role.PK1.fg : T.role.PK2.fg, { fontWeight: 600 }) }} title={pk ? `Penalty kill unit ${pk[2]}` : undefined}>
        {pk ? `K${pk[2]}` : ""}
      </span>
    </span>
  );
}

export function Badge({ children, color = T.c.t4, solid, title }) {
  return (
    <span title={title} style={{
      ...st.mono(8.5, solid ? T.c.bg1 : color, { fontWeight: 700, letterSpacing: "0.08em" }),
      padding: "1px 5px", borderRadius: 3, lineHeight: "14px", whiteSpace: "nowrap",
      background: solid ? color : hexA(color.startsWith("#") ? color : "#888888", 0.12),
      border: solid ? "none" : `1px solid ${hexA(color.startsWith("#") ? color : "#888888", 0.35)}`,
    }}>{children}</span>
  );
}

export function Button({ children, onClick, active, title, small, disabled, tone }) {
  const c = tone === "danger" ? T.c.danger : T.c.accent;
  return (
    <button type="button" onClick={onClick} title={title} disabled={disabled} style={{
      ...st.mono(small ? 10 : 11, active ? T.c.bg1 : disabled ? T.c.t7 : T.c.t1, { fontWeight: 600 }),
      background: active ? c : T.c.bg3, border: `1px solid ${active ? c : T.c.bg5}`,
      borderRadius: 6, padding: small ? "4px 8px" : "6px 11px", minHeight: small ? 26 : 32,
      cursor: disabled ? "default" : "pointer", whiteSpace: "nowrap",
    }}>{children}</button>
  );
}

export function Money({ v, status, edited, size = 11, weight = 600 }) {
  const proj = status === "r" || status === "f";
  return (
    <span style={{
      ...st.mono(size, status === "f" ? T.c.t5 : proj ? T.status.r : status === "n" ? T.c.danger : T.c.t1, { fontWeight: weight }),
      fontStyle: proj ? "italic" : "normal",
      textDecoration: edited ? "underline dotted" : "none", textUnderlineOffset: 2,
    }}>{status === "n" ? "—" : fmt(v)}</span>
  );
}

export function Sources({ ids, inline }) {
  const list = (ids || []).filter((id) => SOURCES[id]);
  if (!list.length) return null;
  return (
    <span style={{ display: "inline-flex", flexWrap: "wrap", gap: inline ? 6 : 8 }}>
      {list.map((id) => SOURCES[id].url ? (
        <a key={id} href={SOURCES[id].url} target="_blank" rel="noopener noreferrer" style={{ ...st.mono(10, T.c.info), textDecoration: "none" }}>
          {SOURCES[id].name} ↗
        </a>
      ) : (
        <span key={id} style={st.mono(10, T.c.t5)}>{SOURCES[id].name}</span>
      ))}
    </span>
  );
}

export function Sheet({ open, onClose, children, title, sub }) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.62)", display: "flex", alignItems: "flex-end", justifyContent: "center" }} className="sheet-backdrop">
      <div onClick={(e) => e.stopPropagation()} className="sheet-panel" style={{
        background: T.c.bg2, border: `1px solid ${T.c.bg5}`, borderRadius: "14px 14px 0 0", width: "100%", maxWidth: 560,
        maxHeight: "86dvh", overflow: "auto", padding: "16px 18px calc(20px + env(safe-area-inset-bottom))",
      }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ ...st.sans(19, T.c.t0), fontWeight: 700, lineHeight: 1.2 }}>{title}</div>
            {sub && <div style={{ ...st.mono(10.5, T.c.t4), marginTop: 4 }}>{sub}</div>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close" style={{ background: T.c.bg4, border: "none", color: T.c.t2, width: 32, height: 32, borderRadius: 16, fontSize: 18, cursor: "pointer" }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Section({ title, right, children, pad = true }) {
  return (
    <section style={{ marginBottom: 22 }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, marginBottom: 8, padding: pad ? "0 16px" : 0 }}>
        <h2 style={{ ...st.label(T.c.t3), fontSize: 10 }}>{title}</h2>
        {right}
      </div>
      {children}
    </section>
  );
}

export function StatusLegend({ dense }) {
  const items = ["e", "x", "lr", "lu", "r", "f"];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: dense ? "4px 10px" : "6px 14px", alignItems: "center" }}>
      {items.map((s) => (
        <span key={s} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
          <StatusSwatch s={s} w={4} h={11} />
          <span style={st.mono(9.5, T.c.t3)}>{STATUS[s].label}</span>
        </span>
      ))}
    </div>
  );
}

export function RoleLegend() {
  const item = (node, text) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>{node}<span style={st.mono(9.5, T.c.t4)}>{text}</span></span>
  );
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px", alignItems: "center" }}>
      {item(<span style={{ width: 11, height: 11, borderRadius: 6, background: T.c.t0, ...st.mono(7.5, T.c.bg1, { fontWeight: 700 }), lineHeight: "11px", textAlign: "center" }}>C</span>, "Captain")}
      {item(<span style={{ width: 11, height: 11, borderRadius: 6, boxShadow: `inset 0 0 0 1px ${T.c.t4}`, ...st.mono(7.5, T.c.t1, { fontWeight: 700 }), lineHeight: "11px", textAlign: "center" }}>A</span>, "Alternate")}
      {item(<span style={st.mono(9, T.role.PP1.fg, { fontWeight: 700 })}>P1 P2</span>, "Power play")}
      {item(<span style={st.mono(9, T.role.PK1.fg, { fontWeight: 700 })}>K1 K2</span>, "Penalty kill")}
      {item(<span style={{ color: T.c.teal, fontSize: 10 }}>★</span>, "Cornerstone")}
      {item(<span style={st.mono(9, T.c.ok)}>▲</span>, "Moved up")}
      {item(<span style={st.mono(9, T.c.accent)}>●</span>, "New")}
      {item(<span style={st.mono(9, T.c.warn)}>⚑</span>, "Note / conflict")}
      {item(<span style={st.mono(9, T.status.lu, { fontWeight: 700 })}>U R</span>, "Expiring")}
    </div>
  );
}
