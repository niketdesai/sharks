import { T, st, hexA } from "../theme/tokens.js";
import { PICKS, PICKS_SRC, DRAFT_2026 } from "../data/assets.js";
import { PLAYERS } from "../data/players.js";
import { Section, Sources, useMedia } from "../components/ui.jsx";

export default function Picks() {
  const years = Object.keys(PICKS).map(Number);
  const mobile = useMedia("(max-width: 760px)");
  const count = (y) => Object.values(PICKS[y]).reduce((n, r) => n + (r.own ? 1 : 0) + (r.extra?.length || 0), 0);
  return (
    <div style={{ padding: "16px 0 40px", maxWidth: 1100 }}>
      <Section title="Draft picks owned" right={<span style={st.mono(9.5, T.c.t5)}>No conditional picks</span>}>
        <div style={{ overflowX: mobile ? "visible" : "auto", padding: mobile ? "0 10px" : "0 16px" }}>
          <table style={{ borderCollapse: "separate", borderSpacing: mobile ? 3 : 4, minWidth: mobile ? 0 : 720, width: "100%", tableLayout: mobile ? "fixed" : "auto" }}>
            <thead>
              <tr>
                <th style={{ ...st.label(T.c.t5), textAlign: "left", width: mobile ? 40 : "auto" }}>Year</th>
                {[1, 2, 3, 4, 5, 6, 7].map((r) => <th key={r} style={{ ...st.label(T.c.t5) }}>R{r}</th>)}
                {!mobile && <th style={{ ...st.label(T.c.t5) }}>Total</th>}
              </tr>
            </thead>
            <tbody>
              {years.map((y) => (
                <tr key={y}>
                  <td style={st.mono(mobile ? 11.5 : 13, T.c.t0, { fontWeight: 700 })}>{mobile ? `'${String(y).slice(2)}` : y}{mobile && <div style={st.mono(9, T.c.t5, { fontWeight: 500 })}>{count(y)} picks</div>}</td>
                  {[1, 2, 3, 4, 5, 6, 7].map((r) => {
                    const p = PICKS[y][r];
                    return (
                      <td key={r} title={[p.own ? "Own pick" : `Traded to ${p.to} — ${p.via}`, ...(p.extra || []).map((e) => `+ ${e.from}: ${e.via}`)].join("\n")}
                        style={{ verticalAlign: "top", padding: mobile ? "6px 1px" : "8px 6px", borderRadius: 6, minWidth: mobile ? 0 : 82, textAlign: "center",
                          background: p.own ? hexA(T.c.accent, 0.16) : T.c.bg2, border: `1px solid ${p.own ? hexA(T.c.accent, 0.45) : T.c.bg4}` }}>
                        <div style={st.mono(mobile ? 9.5 : 11, p.own ? T.c.t0 : T.c.t6, { fontWeight: 700, textDecoration: p.own ? "none" : "line-through" })}>SJS</div>
                        {!p.own && <div style={st.mono(mobile ? 8.5 : 9.5, T.c.danger)}>{mobile ? "→" : "→ "}{p.to}</div>}
                        {(p.extra || []).map((e) => <div key={e.from} style={{ ...st.mono(mobile ? 8.5 : 9.5, T.c.ok, { fontWeight: 700 }), marginTop: 3 }}>+{mobile ? "" : " "}{e.from}</div>)}
                      </td>
                    );
                  })}
                  {!mobile && <td style={{ ...st.mono(16, T.c.t0, { fontWeight: 700 }), textAlign: "center" }}>{count(y)}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: "10px 16px 0", display: "grid", gap: 4 }}>
          {years.flatMap((y) => Object.entries(PICKS[y]).flatMap(([r, p]) => [
            ...(!p.own ? [`${y} R${r} → ${p.to}: ${p.via}`] : []),
            ...(p.extra || []).map((e) => `${y} R${r} + ${e.from}: ${e.via}`),
          ])).map((t) => <div key={t} style={st.mono(10.5, T.c.t4)}>{t}</div>)}
        </div>
        <div style={{ padding: "10px 16px 0" }}><Sources ids={PICKS_SRC} /></div>
      </Section>

      <Section title="2026 draft class">
        <div style={{ padding: "0 16px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 8 }}>
          {DRAFT_2026.map((d) => {
            const p = PLAYERS[d.key];
            return (
              <div key={d.pick} style={{ background: T.c.bg2, borderRadius: 8, padding: "10px 12px", display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ ...st.mono(18, d.pick <= 32 ? T.c.accent : T.c.t4, { fontWeight: 700 }), width: 44 }}>#{d.pick}</div>
                <div>
                  <div style={st.sans(13.5, T.c.t0, { fontWeight: 700 })}>{p.name}</div>
                  <div style={st.mono(10, T.c.t4)}>{p.pos} · {p.team || (p.group === "nhl" ? "NHL" : "—")}</div>
                  {d.note && <div style={st.sans(11, T.c.t5)}>{d.note}</div>}
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
