import { useState } from "react";
import { T, st, hexA } from "../theme/tokens.js";
import { useModel } from "../model/store.jsx";
import { fmt } from "../model/engine.js";
import { CAP, CBA_NOTES, PUBLISHED_2026 } from "../data/meta.js";
import { Section, Sources, useMedia } from "../components/ui.jsx";

const CORE = ["celebrini", "smith", "misa", "stenberg", "dickinson", "chernyshov"];

function CapChart({ seasons }) {
  const [hi, setHi] = useState(null);
  const W = 720, H = 300, padL = 34, padR = 12, padT = 26, padB = 28;
  const max = Math.ceil(Math.max(...seasons.map((s) => Math.max(s.cap.upper, s.totals.exactTotal))) / 20) * 20;
  const yv = (v) => padT + (H - padT - padB) * (1 - v / max);
  const step = (W - padL - padR) / seasons.length;
  const bw = Math.min(64, step * 0.56);
  const ticks = Array.from({ length: max / 20 + 1 }, (_, i) => i * 20);
  return (
    <div style={{ position: "relative" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block" }} role="img" aria-label="Cap usage by season">
        <defs>
          <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="5" height="5" fill={hexA(T.status.r, 0.18)} /><line x1="0" y1="0" x2="0" y2="5" stroke={T.status.r} strokeWidth="2" />
          </pattern>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={padL} x2={W - padR} y1={yv(t)} y2={yv(t)} stroke={T.c.bg4} strokeWidth="1" />
            <text x={padL - 6} y={yv(t) + 3} textAnchor="end" style={{ ...st.mono(9, T.c.t5) }} fill={T.c.t5}>{t}</text>
          </g>
        ))}
        {seasons.map((s, i) => {
          const cx = padL + step * i + step / 2, x = cx - bw / 2;
          const t = s.totals;
          const segs = [
            { v: t.dead, fill: T.c.danger }, { v: t.committed, fill: T.status.x },
            { v: t.projected, fill: T.status.r }, { v: t.open, fill: "url(#hatch)" },
          ];
          let acc = 0;
          const rects = segs.filter((g) => g.v > 0.05).map((g, j, arr) => {
            const y0 = yv(acc), y1 = yv(acc + g.v);
            acc += g.v;
            const top = j === arr.length - 1;
            const h = Math.max(0, y0 - y1 - 2);
            return <rect key={j} x={x} y={y1 + (top ? 0 : 2)} width={bw} height={top ? Math.max(0, y0 - y1) : h} rx={top ? 4 : 1} fill={g.fill} />;
          });
          const capY = yv(s.cap.upper);
          const over = t.space < 0;
          return (
            <g key={s.y} onMouseEnter={() => setHi(i)} onMouseLeave={() => setHi(null)} style={{ cursor: "default" }}>
              <rect x={cx - step / 2} y={padT - 20} width={step} height={H - padT - padB + 20} fill={hi === i ? hexA("#ffffff", 0.03) : "transparent"} />
              {rects}
              <line x1={x - 8} x2={x + bw + 8} y1={capY} y2={capY} stroke={T.c.t0} strokeWidth="2" strokeDasharray={s.cap.status === "assumption" ? "4 3" : "none"} />
              <text x={cx} y={capY - 6} textAnchor="middle" fill={over ? T.c.danger : T.c.ok} style={st.mono(10, over ? T.c.danger : T.c.ok, { fontWeight: 700 })}>
                {over ? "−" : "+"}{fmt(Math.abs(t.space))}
              </text>
              <text x={cx} y={H - 10} textAnchor="middle" fill={T.c.t2} style={st.mono(10.5, T.c.t2, { fontWeight: 600 })}>{s.label}</text>
            </g>
          );
        })}
      </svg>
      {hi != null && (() => {
        const s = seasons[hi], t = s.totals;
        const left = `${((padL + (W - padL - padR) / seasons.length * (hi + 0.5)) / W) * 100}%`;
        return (
          <div style={{ position: "absolute", top: 8, left, transform: "translateX(-50%)", background: T.c.bg3, border: `1px solid ${T.c.bg6}`, borderRadius: 8, padding: "8px 10px", pointerEvents: "none", minWidth: 160, zIndex: 2 }}>
            <div style={st.mono(11, T.c.t0, { fontWeight: 700, marginBottom: 4 })}>{s.label} · cap {fmt(s.cap.upper)}{s.cap.status === "assumption" ? " (est)" : ""}</div>
            {[["Signed", t.committed, T.status.x], ["Projected", t.projected, T.status.r], ["Open slots", t.open, T.status.r], ["Dead", t.dead, T.c.danger]].map(([k, v, c]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 12, ...st.mono(10, T.c.t2) }}>
                <span><span style={{ display: "inline-block", width: 8, height: 8, background: c, borderRadius: 2, marginRight: 5 }} />{k}</span><span>{fmt(v)}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", ...st.mono(10.5, t.space < 0 ? T.c.danger : T.c.ok, { fontWeight: 700 }), marginTop: 4, borderTop: `1px solid ${T.c.bg6}`, paddingTop: 4 }}>
              <span>Space</span><span>{fmt(t.space)}</span>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

export default function Cap() {
  const model = useModel();
  const { seasons, scen } = model;
  const mobile = useMedia("(max-width: 760px)");
  const cell = { ...st.mono(11, T.c.t1), textAlign: "right", padding: "6px 8px", whiteSpace: "nowrap" };
  const head = { ...st.label(T.c.t4), textAlign: "right", padding: "6px 8px" };
  const rowLabel = { ...st.mono(10.5, T.c.t3), padding: "6px 10px 6px 16px", whiteSpace: "nowrap", position: "sticky", left: 0, zIndex: 1, background: T.c.bg0, boxShadow: `8px 0 8px -8px rgba(0,0,0,0.9)` };

  const pct = (v, s) => `${Math.round((v / s.cap.upper) * 100)}%`;
  const core = (s) => CORE.reduce((sum, k) => {
    for (const cells of Object.values(s.rows)) { const c = cells.find((c) => c.kind === "p" && c.key === k); if (c) return sum + c.aav; }
    return sum;
  }, 0);
  const rows = [
    { k: "Cap ceiling", f: (s) => fmt(s.cap.upper), sub: (s) => s.cap.status === "final" ? "final" : s.cap.status === "agreed" ? "agreed" : "assumed" },
    { k: "Signed", f: (s) => fmt(s.totals.committed), c: T.status.x },
    { k: "Projected", f: (s) => fmt(s.totals.projected), c: T.status.r },
    { k: "Open slots", f: (s) => `${fmt(s.totals.open)}`, sub: (s) => `${s.totals.openSlots} slots` },
    { k: "Dead", f: (s) => fmt(s.totals.dead), c: T.c.danger },
    { k: "Total", f: (s) => fmt(s.totals.total), bold: true },
    { k: "Space", f: (s) => fmt(s.totals.space), bold: true, color: (s) => s.totals.space < 0 ? T.c.danger : s.totals.space < 3 ? T.c.warn : T.c.ok },
    { sep: true },
    { k: "Forwards", f: (s) => fmt(s.totals.byGroup.F), sub: (s) => pct(s.totals.byGroup.F, s) },
    { k: "Defense", f: (s) => fmt(s.totals.byGroup.D), sub: (s) => pct(s.totals.byGroup.D, s) },
    { k: "Goalies", f: (s) => fmt(s.totals.byGroup.G), sub: (s) => pct(s.totals.byGroup.G, s) },
    { k: "Core six", f: (s) => fmt(core(s)), sub: (s) => pct(core(s), s), title: "Celebrini, Smith, Misa, Stenberg, Dickinson, Chernyshov" },
    { k: "Max salary", f: (s) => fmt(s.cap.upper * 0.2), sub: () => "20% of cap" },
  ];
  const m26 = seasons[0].totals.exactTotal;

  return (
    <div style={{ padding: "16px 0 40px", maxWidth: 1100 }}>
      <Section title="Cap usage by season" right={
        <span style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[["Signed", T.status.x], ["Projected", T.status.r], ["Open slots", "hatch"], ["Dead", T.c.danger]].map(([k, c]) => (
            <span key={k} style={{ ...st.mono(9.5, T.c.t3), display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: c === "hatch" ? `repeating-linear-gradient(135deg, ${T.status.r} 0 2px, transparent 2px 4px)` : c }} />{k}
            </span>
          ))}
          <span style={{ ...st.mono(9.5, T.c.t3), display: "inline-flex", alignItems: "center", gap: 5 }}><span style={{ width: 14, height: 2, background: T.c.t0 }} />Ceiling (dashed = assumed)</span>
        </span>
      }>
        <div style={{ padding: "0 16px" }}><CapChart seasons={seasons} /></div>
      </Section>

      <Section title="Numbers">
        <div style={{ overflowX: "auto", overscrollBehaviorX: "contain" }}>
          <table style={{ borderCollapse: "collapse", minWidth: 560, width: "100%" }}>
            <thead><tr><th style={{ ...rowLabel, ...st.label(T.c.t4), textAlign: "left" }}>$M</th>{seasons.map((s, i) => <th key={s.y} style={{ ...head, paddingRight: i === seasons.length - 1 ? 16 : 8 }}>{s.label}</th>)}</tr></thead>
            <tbody>
              {rows.map((r, i) => r.sep ? <tr key={i}><td colSpan={seasons.length + 1} style={{ height: 8 }} /></tr> : (
                <tr key={r.k} style={{ borderTop: `1px solid ${T.c.bg3}` }} title={r.title}>
                  <td style={rowLabel}>{r.c && <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, background: r.c, marginRight: 6 }} />}{r.k}</td>
                  {seasons.map((s) => (
                    <td key={s.y} style={{ ...cell, color: r.color ? r.color(s) : T.c.t1, fontWeight: r.bold ? 700 : 500, paddingRight: s.y === seasons[seasons.length - 1].y ? 16 : 8 }}>
                      {r.f(s)}{r.sub && <span style={{ ...st.mono(9, T.c.t5), marginLeft: 5 }}>{r.sub(s)}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Cap assumptions (scenario)">
        <div style={{ padding: "0 16px", display: "flex", flexWrap: "wrap", gap: 10 }}>
          {seasons.map((s) => (
            <label key={s.y} style={{ background: T.c.bg2, border: `1px solid ${T.c.bg4}`, borderRadius: 8, padding: "8px 10px", minWidth: 130 }}>
              <div style={st.mono(10, T.c.t4)}>{s.label} · {CAP[s.y].status}</div>
              {CAP[s.y].status === "final" ? (
                <div style={st.mono(16, T.c.t0, { fontWeight: 700, marginTop: 4 })}>{fmt(s.cap.upper)}</div>
              ) : (
                <input type="number" step="0.5" defaultValue={s.cap.upper} key={`${s.y}:${scen.cap[s.y] ?? "b"}`}
                  onBlur={(e) => { const n = Number(e.target.value); model.setCap(s.y, n === CAP[s.y].upper ? null : n); }}
                  style={{ ...st.mono(16, T.c.t0, { fontWeight: 700 }), width: 100, marginTop: 4, background: T.c.bg1, border: `1px solid ${s.cap.edited ? T.c.warn : T.c.bg6}`, borderRadius: 6, padding: "4px 6px" }} />
              )}
              <div style={{ ...st.sans(10.5, T.c.t5), marginTop: 4, maxWidth: 160 }}>{CAP[s.y].note}</div>
            </label>
          ))}
        </div>
      </Section>

      <Section title="Reconciliation · 26-27">
        <div style={{ padding: "0 16px", display: "grid", gridTemplateColumns: mobile ? "1fr" : "repeat(3, minmax(0, 260px))", gap: 10 }}>
          <div style={{ background: T.c.bg2, borderRadius: 8, padding: 12, border: `1px solid ${hexA(T.c.ok, 0.4)}` }}>
            <div style={st.mono(10, T.c.t4)}>This model</div>
            <div style={st.mono(20, T.c.t0, { fontWeight: 700 })}>{m26.toFixed(3)}</div>
            <div style={st.sans(11, T.c.t5)}>NHL roster + IR + dead cap</div>
          </div>
          {PUBLISHED_2026.map((p) => (
            <div key={p.src} style={{ background: T.c.bg2, borderRadius: 8, padding: 12, border: `1px solid ${T.c.bg4}` }}>
              <div style={st.mono(10, T.c.t4)}>{p.src === "capwages" ? "CapWages" : "PuckPedia"}</div>
              <div style={st.mono(20, T.c.t1, { fontWeight: 700 })}>{p.capHit.toFixed(3)}</div>
              <div style={st.sans(11, Math.abs(p.capHit - m26) < 0.01 ? T.c.ok : T.c.t5)}>{Math.abs(p.capHit - m26) < 0.01 ? "Matches to the dollar" : `Δ ${fmt(p.capHit - m26)}M — counting rules differ`}</div>
              <div style={{ marginTop: 4 }}><Sources ids={[p.src]} /></div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Biggest cap hits">
        <div style={{ padding: "0 16px", display: "grid", gridTemplateColumns: mobile ? "repeat(2, 1fr)" : `repeat(${seasons.length}, 1fr)`, gap: 10 }}>
          {seasons.map((s) => {
            const top = Object.values(s.rows).flat().filter((c) => c.kind === "p").sort((a, b) => b.aav - a.aav).slice(0, 6);
            return (
              <div key={s.y} style={{ background: T.c.bg2, borderRadius: 8, padding: "8px 10px" }}>
                <div style={st.mono(10, T.c.t4, { fontWeight: 700, marginBottom: 4 })}>{s.label}</div>
                {top.map((c) => (
                  <div key={c.key} style={{ display: "flex", justifyContent: "space-between", ...st.mono(10.5, T.c.t2), padding: "1px 0" }}>
                    <span>{c.name}</span><span style={{ color: c.signed ? T.c.t1 : T.status.r, fontStyle: c.signed ? "normal" : "italic" }}>{fmt(c.aav)}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </Section>

      <Section title="CBA rules that shape the model">
        <ul style={{ padding: "0 16px 0 32px", display: "grid", gap: 4 }}>
          {CBA_NOTES.map((n) => <li key={n} style={st.sans(12.5, T.c.t2)}>{n}</li>)}
        </ul>
        <div style={{ padding: "8px 16px 0" }}><Sources ids={["ppMou", "dfoCba", "nhlCba"]} /></div>
      </Section>
    </div>
  );
}
