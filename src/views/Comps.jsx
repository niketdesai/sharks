import { T, st, hexA } from "../theme/tokens.js";
import { COMPS } from "../data/assets.js";
import { PLAYERS } from "../data/players.js";
import { useModel } from "../model/store.jsx";
import { CAP } from "../data/meta.js";
import { fmt, fmtExact, label } from "../model/engine.js";
import { Section, Sources } from "../components/ui.jsx";

const aavText = (c) => (c.range ? `${fmtExact(c.range[0])}–${fmtExact(c.range[1])}` : fmtExact(c.aav));
const pctText = (c) => (c.range ? c.range.map((v) => ((v / c.cap) * 100).toFixed(1)).join("–") : ((c.aav / c.cap) * 100).toFixed(1)) + "%";

function Strip({ comps, model, max, band }) {
  const x = (v) => `${(v / max) * 100}%`;
  return (
    <div style={{ position: "relative", height: 46, margin: "8px 6px 4px" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 22, height: 2, background: T.c.bg5 }} />
      {Array.from({ length: Math.floor(max / 2) + 1 }, (_, i) => i * 2).map((t) => (
        <span key={t} style={{ position: "absolute", left: x(t), top: 30, transform: "translateX(-50%)", ...st.mono(8.5, T.c.t6) }}>{t}</span>
      ))}
      {band && <div title={band.label} style={{ position: "absolute", left: x(band.lo), width: `${((band.hi - band.lo) / max) * 100}%`, top: 16, height: 14, background: hexA(T.status.r, 0.18), borderRadius: 3 }} />}
      {comps.map((c) => c.range ? (
        <span key={c.player} title={`${c.player} ${aavText(c)}`} style={{ position: "absolute", left: x(c.range[0]), width: `${((c.range[1] - c.range[0]) / max) * 100}%`, top: 18, height: 8, borderRadius: 4, border: `2px solid ${T.c.t3}`, boxSizing: "border-box", background: hexA(T.c.t3, 0.15) }} />
      ) : (
        <span key={c.player} title={`${c.player} ${fmtExact(c.aav)}`} style={{ position: "absolute", left: x(c.aav), top: 16, width: 12, height: 12, marginLeft: -6, borderRadius: 6, background: T.c.t3, boxShadow: `0 0 0 2px ${T.c.bg2}` }} />
      ))}
      {model && (
        <span title={`Model ${fmt(model)}`} style={{ position: "absolute", left: x(model), top: 13, width: 14, height: 14, marginLeft: -7, transform: "rotate(45deg)", background: T.status.r, boxShadow: `0 0 0 2px ${T.c.bg2}` }} />
      )}
      {model && <span style={{ position: "absolute", left: x(model), top: -2, transform: "translateX(-50%)", ...st.mono(9.5, T.status.r, { fontWeight: 700 }) }}>model {fmt(model)}</span>}
    </div>
  );
}

export default function Comps() {
  const { scen } = useModel();
  return (
    <div style={{ padding: "16px 0 40px", maxWidth: 1100 }}>
      <div style={{ ...st.sans(12.5, T.c.t3), padding: "0 16px 14px", maxWidth: 760 }}>
        Each card compares the model's projection (◆) with signed comparables (●). An outlined bar is a reported range for a deal whose exact terms aren't public yet. "% of cap" divides AAV by the league ceiling in the deal's first season, so 2026 and 2027 signings compare fairly. Edit a projection in Roster → Edit plan → tap the player.
      </div>
      <div style={{ padding: "0 16px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gap: 12 }}>
        {Object.entries(COMPS).map(([key, c]) => {
          const p = PLAYERS[key];
          const seg = p.proj[0];
          const segKey = seg && `${key}:${seg.start}`;
          const aav = seg ? scen.aav[segKey] ?? seg.aav : null;
          const capY = seg ? (scen.cap[seg.start] ?? CAP[seg.start]?.upper) : null;
          return (
            <div key={key} style={{ background: T.c.bg2, border: `1px solid ${T.c.bg4}`, borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={st.sans(16, T.c.t0, { fontWeight: 700 })}>{c.title}</span>
                <span style={st.mono(10, T.c.t4)}>{c.when}</span>
              </div>
              {seg && (
                <div style={{ ...st.mono(11, T.c.t2), marginTop: 4 }}>
                  Model: <b style={{ color: T.status.r }}>{fmt(aav)} × {seg.years}yr</b> from {label(seg.start)}
                  {capY && <span style={{ color: T.c.t5 }}> · {((aav / capY) * 100).toFixed(1)}% of cap</span>}
                </div>
              )}
              <Strip comps={c.comps} model={aav} max={c.ceiling} band={c.band} />
              <div style={{ marginTop: 6 }}>
                {c.comps.map((x) => (
                  <div key={x.player} style={{ padding: "6px 0", borderTop: `1px solid ${T.c.bg3}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                      <span style={st.sans(12.5, T.c.t1, { fontWeight: 600 })}>{x.player} <span style={st.mono(10, T.c.t5)}>{x.team}</span></span>
                      <span style={st.mono(11.5, T.c.t0, { fontWeight: 700 })}>{aavText(x)} × {x.years}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 8, ...st.mono(10, T.c.t5) }}>
                      <span>{x.signed} · {x.context}</span>
                      <span style={{ whiteSpace: "nowrap" }}>{pctText(x)}</span>
                    </div>
                  </div>
                ))}
              </div>
              {seg?.basis && <div style={{ ...st.sans(11, T.c.t5), marginTop: 6 }}>Basis: {seg.basis}</div>}
              <div style={{ marginTop: 6 }}><Sources ids={[...new Set(c.comps.flatMap((x) => x.src))]} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
