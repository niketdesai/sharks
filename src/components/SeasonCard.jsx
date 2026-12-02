import { T, st, hexA } from "../theme/tokens.js";
import { LINES, fmt } from "../model/engine.js";
import { Badge, Money, RoleMarks } from "./ui.jsx";

export const CARD_W = 252;
const MONEY_SCALE = 19; // $M that fills a full money bar (≈ Celebrini)

/* ───────────── Player / slot row ───────────── */
export function SlotRow({ cell, h, hoverKey, onHover, onTap, selected, edit }) {
  const isP = cell.kind === "p";
  const color = T.status[cell.status] || T.c.t6;
  const tracked = isP && hoverKey && hoverKey === cell.key;
  const barW = Math.min(1, (cell.aav || 0) / MONEY_SCALE) * 100;
  const exp = cell.status === "lu" ? "U" : cell.status === "lr" ? "R" : "";
  const star = isP && cell.tags.includes("GOAT");
  const flagged = isP && cell.notes?.some((n) => n.level === "conflict" || n.level === "info");
  return (
    <div
      role="button"
      tabIndex={0}
      onMouseEnter={() => isP && onHover?.(cell.key)}
      onMouseLeave={() => isP && onHover?.(null)}
      onClick={() => onTap?.(cell)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onTap?.(cell)}
      title={isP ? `${cell.full} · ${cell.pos} · $${fmt(cell.aav)}M${cell.stat ? `\n${cell.stat.long}` : ""}` : `Open ${cell.pos} slot · est $${fmt(cell.aav)}M`}
      style={{
        position: "relative", height: h, display: "grid",
        gridTemplateColumns: "3px minmax(0,1fr) 17px 44px 38px", alignItems: "center", columnGap: 5,
        cursor: "pointer", borderRadius: 3, paddingRight: 4,
        background: tracked ? hexA("#ffffff", 0.07) : "transparent",
        outline: selected ? `1.5px solid ${T.c.accent}` : edit ? `1px dashed ${T.c.bg5}` : "none",
        outlineOffset: -1,
      }}
    >
      {/* money bar underlay */}
      <span aria-hidden style={{
        position: "absolute", left: 0, top: 3, bottom: 3, width: `${barW}%`, borderRadius: 2,
        background: cell.status === "f" ? "transparent" : hexA(color, tracked ? 0.22 : 0.12),
        border: cell.status === "f" ? `1px dashed ${T.c.bg6}` : "none", pointerEvents: "none",
      }} />
      {/* status bar */}
      <span aria-hidden style={{
        width: 3, height: h - 8, borderRadius: 2, justifySelf: "start", zIndex: 1,
        background: cell.status === "f" || cell.status === "r" ? "transparent" : color,
        borderLeft: cell.status === "f" || cell.status === "r" ? `3px dotted ${color}` : "none",
      }} />
      {/* name */}
      <span style={{ display: "flex", alignItems: "center", gap: 4, minWidth: 0, zIndex: 1 }}>
        {isP ? (
          <>
            {cell.move === "new" && <span title="New to the roster this season" style={st.mono(7, T.c.accent)}>●</span>}
            <span style={{
              ...st.sans(12, cell.status === "n" ? T.c.danger : T.c.t0), fontWeight: 600, letterSpacing: "-0.005em",
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            }}>{cell.name}</span>
            {star && <span title="Cornerstone" style={{ color: T.c.teal, fontSize: 9, lineHeight: 1 }}>★</span>}
            {cell.stat && <span title={cell.stat.long} style={st.mono(9, T.c.t5, { flexShrink: 0 })}>{cell.stat.short}</span>}
            {cell.move === "up" && <span title="Moved up a line" style={st.mono(8, T.c.ok)}>▲</span>}
            {cell.move === "down" && <span title="Moved down a line" style={st.mono(8, T.c.t6)}>▼</span>}
            {flagged && <span title={cell.notes.map((n) => n.text).join("\n")} style={st.mono(9, T.c.warn)}>⚑</span>}
          </>
        ) : (
          <span style={{ ...st.mono(10, T.c.t5), fontStyle: "italic" }}>open · {cell.pos}</span>
        )}
      </span>
      {/* age */}
      <span style={{ ...st.mono(9.5, T.c.t4), textAlign: "right", zIndex: 1 }}>{isP ? cell.age ?? "" : ""}</span>
      {/* roles */}
      <span style={{ zIndex: 1 }}>{isP ? <RoleMarks tags={cell.tags} compact /> : null}</span>
      {/* money + expiry */}
      <span style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 3, zIndex: 1 }}>
        {exp && <span title={cell.status === "lu" ? "Final year · UFA after" : "Final year · RFA after"} style={st.mono(8, color, { fontWeight: 700 })}>{exp}</span>}
        <Money v={cell.aav} status={cell.status} edited={cell.edited} />
      </span>
    </div>
  );
}

/* ───────────── Cap bar ───────────── */
export function CapBar({ t, cap, height = 8 }) {
  const scale = Math.max(cap.upper, t.exactTotal);
  const segs = [
    { v: t.dead, c: T.c.danger, label: "Dead" },
    { v: t.committed, c: T.status.x, label: "Signed" },
    { v: t.projected, c: T.status.r, label: "Projected" },
    { v: t.open, c: T.status.r, hatch: true, label: "Open slots" },
  ].filter((s) => s.v > 0.05);
  const over = t.exactTotal > cap.upper;
  return (
    <div style={{ position: "relative", height, borderRadius: 4, background: T.c.bg4, display: "flex", gap: 2, overflow: "hidden" }}>
      {segs.map((s) => (
        <span key={s.label} title={`${s.label} $${fmt(s.v)}M`} style={{
          width: `${(s.v / scale) * 100}%`, height: "100%", borderRadius: 2,
          background: s.hatch ? `repeating-linear-gradient(135deg, ${hexA(s.c, 0.85)} 0 2px, transparent 2px 4px)` : s.c,
        }} />
      ))}
      {over && <span style={{ position: "absolute", left: `${(cap.upper / scale) * 100}%`, top: -2, bottom: -2, width: 2, background: T.c.t0 }} />}
    </div>
  );
}

/* ───────────── Season header ───────────── */
export function SeasonHeader({ s, onExport, sticky = true, compact }) {
  const t = s.totals;
  const spaceColor = t.space < 0 ? T.c.danger : t.space < 3 ? T.c.warn : T.c.ok;
  const nFlags = s.flags.filter((f) => f.level === "error" || f.level === "warn" || f.level === "conflict").length;
  return (
    <div style={{
      position: sticky ? "sticky" : "static", top: 0, zIndex: 3, background: T.c.bg1,
      padding: compact ? "10px 12px 8px" : "10px 10px 8px", borderBottom: `1px solid ${T.c.bg4}`,
      boxShadow: sticky ? `0 6px 10px -8px rgba(0,0,0,0.9)` : "none",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ ...st.sans(18, T.c.t0), fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1 }}>{s.label}</span>
        <Badge color={s.meta.kind === "actual" ? T.c.teal : T.c.t4} solid={s.meta.kind === "actual"}>{s.meta.kind === "actual" ? "ACTUAL" : "PLAN"}</Badge>
        {nFlags > 0 && <Badge color={T.c.warn} title={s.flags.map((f) => f.text).join("\n")}>⚑ {nFlags}</Badge>}
        <span style={{ flex: 1 }} />
        {onExport && (
          <button type="button" onClick={() => onExport(s.y)} title={`Export ${s.label} as PNG`} style={{ background: "none", border: "none", color: T.c.t5, cursor: "pointer", padding: 2, ...st.mono(12) }}>⤓</button>
        )}
      </div>
      <div style={{ ...st.label(T.c.t4), marginTop: 5 }}>{s.meta.phase}</div>
      <div style={{ ...st.sans(10.5, T.c.t5), marginTop: 2, height: 30, overflow: "hidden", lineHeight: 1.35 }}>{s.meta.note}</div>
      <div style={{ marginTop: 6 }}><CapBar t={t} cap={s.cap} /></div>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: 6 }}>
        <span style={st.mono(10, T.c.t4)}>
          {fmt(t.total)} <span style={{ color: T.c.t6 }}>/</span> {fmt(s.cap.upper)}
          {s.cap.status !== "final" && <span style={{ color: T.c.t6 }} title={s.cap.note}> {s.cap.status === "agreed" ? "agr" : "est"}</span>}
        </span>
        <span style={st.mono(12, spaceColor, { fontWeight: 700 })}>
          {t.space >= 0 ? "+" : "−"}{fmt(Math.abs(t.space))} <span style={st.mono(8.5, T.c.t5, { fontWeight: 600 })}>SPACE</span>
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, auto)", justifyContent: "space-between", marginTop: 4 }}>
        {[["SGN", t.committed, T.status.x], ["PRJ", t.projected, T.status.r], ["OPEN", t.open, T.c.t5], ["DEAD", t.dead, T.c.danger]].map(([k, v, c]) => (
          <span key={k} style={st.mono(9, T.c.t5)}><span style={{ color: c }}>{k}</span> {fmt(v)}</span>
        ))}
      </div>
    </div>
  );
}

/* ───────────── Card ───────────── */
const GROUPS = [
  { id: "F", label: "Forwards", rows: LINES.F },
  { id: "D", label: "Defense", rows: LINES.D },
  { id: "G", label: "Goalies", rows: LINES.G },
];

export default function SeasonCard({
  s, width = CARD_W, rowH = 22, minRows = { X: 3, IR: 3 }, hoverKey, onHover, onTap, onExport,
  selected, edit, stickyHeader = true, showDead = true,
}) {
  const t = s.totals;
  const lineLabel = (txt) => (
    <span style={{ ...st.mono(8.5, T.c.t6, { fontWeight: 700 }), width: 18, flexShrink: 0, paddingTop: 5 }}>{txt}</span>
  );
  const block = (row, cells, min = 0) => {
    const pad = Math.max(0, min - cells.length);
    return (
      <div key={row} style={{ display: "flex", padding: "3px 0", borderBottom: `1px solid ${T.c.bg3}` }}>
        {lineLabel(row === "X" ? "EX" : row)}
        <div style={{ flex: 1, minWidth: 0 }}>
          {cells.map((c) => (
            <SlotRow key={c.id} cell={c} h={rowH} hoverKey={hoverKey} onHover={onHover}
              onTap={(cell) => onTap?.(s, cell)} selected={selected && selected.y === s.y && selected.id === c.id} edit={edit} />
          ))}
          {Array.from({ length: pad }).map((_, i) => (
            edit && (row === "X" || row === "IR") && i === 0 ? (
              <div key={`add${i}`} onClick={() => onTap?.(s, { kind: "add", row, id: `${row}:add` })} role="button"
                style={{ height: rowH, display: "flex", alignItems: "center", ...st.mono(10, T.c.t5), cursor: "pointer", border: `1px dashed ${T.c.bg5}`, borderRadius: 3, paddingLeft: 8 }}>
                + add
              </div>
            ) : <div key={`pad${i}`} style={{ height: rowH }} />
          ))}
        </div>
      </div>
    );
  };
  return (
    <div style={{ width, minWidth: width, flexShrink: 0, background: T.c.bg1, borderRight: `1px solid ${T.c.bg3}` }}>
      <SeasonHeader s={s} onExport={onExport} sticky={stickyHeader} />
      <div style={{ padding: "0 8px 10px 8px" }}>
        {GROUPS.map((g) => (
          <div key={g.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "8px 0 3px", borderBottom: `1px solid ${T.c.bg4}` }}>
              <span style={st.label(T.c.t4)}>{g.label}</span>
              <span style={st.mono(9.5, T.c.t4)}>{fmt(t.byGroup[g.id])} <span style={{ color: T.c.t6 }}>· {Math.round((t.byGroup[g.id] / s.cap.upper) * 100)}%</span></span>
            </div>
            {g.rows.map((row) => block(row, s.rows[row]))}
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "8px 0 3px", borderBottom: `1px solid ${T.c.bg4}` }}>
          <span style={st.label(T.c.t4)}>Extras · IR</span>
          <span style={st.mono(9.5, T.c.t4)}>{t.active} active</span>
        </div>
        {block("X", s.rows.X, minRows.X)}
        {block("IR", s.rows.IR, minRows.IR)}
        {showDead && (
          <div style={{ padding: "8px 0 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingBottom: 3, borderBottom: `1px solid ${T.c.bg4}` }}>
              <span style={st.label(T.c.t4)}>Dead cap</span>
              <span style={st.mono(9.5, t.dead ? T.c.danger : T.c.ok)}>{t.dead ? fmt(t.dead) : "clean"}</span>
            </div>
            <div style={{ minHeight: rowH * 5 }}>
              {s.deadItems.map((d) => (
                <div key={d.name} style={{ display: "flex", justifyContent: "space-between", height: rowH, alignItems: "center", paddingLeft: 18 }}>
                  <span style={st.mono(10, T.c.t3)}>{d.name} <span style={{ color: T.c.t6 }}>{d.reason}</span></span>
                  <span style={st.mono(10.5, T.c.danger, { fontWeight: 600 })}>{fmt(d.cost)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
