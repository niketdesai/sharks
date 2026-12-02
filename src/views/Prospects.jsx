import { T, st, hexA } from "../theme/tokens.js";
import { useModel } from "../model/store.jsx";
import { PLAYERS } from "../data/players.js";
import { ageAt, firstAppearance, label, fmt, posGroup, SEASONS } from "../model/engine.js";
import { Section, Sources, Badge, useMedia } from "../components/ui.jsx";

const GROUPS = [["F", "Forwards"], ["D", "Defense"], ["G", "Goalies"]];

export default function Prospects() {
  const { scen } = useModel();
  const mobile = useMedia("(max-width: 760px)");
  // Prospects + young NHL players still on ELCs (the pipeline that feeds the plan)
  const list = Object.values(PLAYERS).filter((p) => p.group === "prospect");
  const rows = (g) => list.filter((p) => posGroup(p.pos) === g)
    .sort((a, b) => (a.epRank ?? 999) - (b.epRank ?? 999) || a.last.localeCompare(b.last));

  const contractText = (p) => {
    if (p.contracts.length) { const c = p.contracts[p.contracts.length - 1]; return `${c.type} ${fmt(c.aav)} thru ${label(c.end)}`; }
    return p.rights || "Unsigned";
  };

  return (
    <div style={{ padding: "16px 0 40px", maxWidth: 1180 }}>
      <div style={{ padding: "0 16px 16px", display: mobile ? "grid" : "flex", gap: mobile ? 6 : 10, flexWrap: "wrap" }}>
        {[["#1", "EliteProspects system rank", ["epRanks"]], ["#2", "McKeen's 2026-27", ["mckeens"]], ["3", "2026 first-rounders (2, 9, 21)", ["wiki2026Draft"]]].map(([big, txt, src]) => (
          mobile ? (
            <div key={txt} style={{ display: "grid", gridTemplateColumns: "44px 1fr", alignItems: "center", gap: 10, background: T.c.bg2, border: `1px solid ${T.c.bg4}`, borderRadius: 10, padding: "8px 12px" }}>
              <div style={st.sans(22, T.c.t0, { fontWeight: 700, lineHeight: 1 })}>{big}</div>
              <div style={{ minWidth: 0 }}>
                <div style={st.mono(10.5, T.c.t3)}>{txt}</div>
                <div style={{ marginTop: 2 }}><Sources ids={src} /></div>
              </div>
            </div>
          ) : (
          <div key={txt} style={{ background: T.c.bg2, border: `1px solid ${T.c.bg4}`, borderRadius: 10, padding: "10px 14px", minWidth: 150 }}>
            <div style={st.sans(26, T.c.t0, { fontWeight: 700, lineHeight: 1 })}>{big}</div>
            <div style={{ ...st.mono(10, T.c.t4), marginTop: 4 }}>{txt}</div>
            <div style={{ marginTop: 4 }}><Sources ids={src} /></div>
          </div>
          )
        ))}
      </div>

      {/* Pipeline swimlane: where each prospect enters the plan */}
      <Section title="Pipeline · first season in the plan">
        <div style={{ padding: "0 16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: mobile ? "repeat(3, minmax(0,1fr))" : `repeat(${SEASONS.length}, minmax(120px, 1fr))`, gap: 6 }}>
            {SEASONS.map((y) => {
              const arrivals = list.filter((p) => firstAppearance(p.key, scen)?.y === y);
              return (
                <div key={y} style={{ background: T.c.bg2, borderRadius: 8, padding: 8, minHeight: 72 }}>
                  <div style={st.mono(10, T.c.t4, { fontWeight: 700, marginBottom: 6 })}>{label(y)}</div>
                  {arrivals.map((p) => {
                    const fa = firstAppearance(p.key, scen);
                    return (
                      <div key={p.key} style={{ display: "flex", justifyContent: "space-between", gap: 6, padding: "3px 6px", marginBottom: 3, borderRadius: 4, background: hexA(T.c.accent, 0.12) }}>
                        <span style={{ ...st.sans(12, T.c.t0, { fontWeight: 600 }), whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }}>{p.last}</span>
                        <span style={st.mono(9.5, T.c.t3)}>{fa.row === "X" ? "EX" : fa.row}</span>
                      </div>
                    );
                  })}
                  {!arrivals.length && <span style={st.mono(9.5, T.c.t7)}>—</span>}
                </div>
              );
            })}
          </div>
          <div style={{ ...st.sans(11, T.c.t5), marginTop: 6 }}>Not shown: prospects with no plan slot yet. Add them in Roster → Edit plan.</div>
        </div>
      </Section>

      {GROUPS.map(([g, title]) => (
        <Section key={g} title={title}>
          {mobile ? (
            <div style={{ display: "grid", gap: 8, padding: "0 12px" }}>
              {rows(g).map((p) => {
                const fa = firstAppearance(p.key, scen);
                return (
                  <div key={p.key} style={{ background: T.c.bg2, borderRadius: 8, padding: "10px 12px" }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                      <span style={st.sans(14, T.c.t0, { fontWeight: 700 })}>{p.name}</span>
                      <span style={st.mono(10, T.c.t4)}>{p.pos}{p.shoots ? `/${p.shoots}` : ""} · {ageAt(p.born, 2026) ?? "—"}</span>
                      <span style={{ flex: 1 }} />
                      {p.epRank && <Badge color={T.c.teal}>EP {p.epRank}</Badge>}
                    </div>
                    <div style={{ ...st.mono(10.5, T.c.t3), marginTop: 4 }}>{p.draft || "—"} · {p.team || "—"}</div>
                    <div style={{ ...st.mono(10.5, T.c.t3), marginTop: 2 }}>{contractText(p)} · ETA {p.eta || "—"}</div>
                    <div style={{ ...st.mono(10.5, fa ? T.c.accent : T.c.t6), marginTop: 2 }}>{fa ? `In plan ${label(fa.y)} · ${fa.row}` : "Not in plan"}</div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ overflowX: "auto", padding: "0 16px" }}>
              <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 900 }}>
                <thead>
                  <tr>{["Prospect", "Pos", "Age", "Draft", "Now", "Contract / rights", "EP", "ETA", "In plan", "Src"].map((h) => (
                    <th key={h} style={{ ...st.label(T.c.t5), textAlign: "left", padding: "6px 8px", borderBottom: `1px solid ${T.c.bg5}` }}>{h}</th>
                  ))}</tr>
                </thead>
                <tbody>
                  {rows(g).map((p) => {
                    const fa = firstAppearance(p.key, scen);
                    const td = { ...st.mono(11, T.c.t2), padding: "7px 8px", borderBottom: `1px solid ${T.c.bg3}`, whiteSpace: "nowrap" };
                    return (
                      <tr key={p.key}>
                        <td style={{ ...td, ...st.sans(13, T.c.t0, { fontWeight: 600 }) }}>{p.name}{p.note && <div style={st.sans(10.5, T.c.t5)}>{p.note}</div>}</td>
                        <td style={td}>{p.pos}{p.shoots ? `/${p.shoots}` : ""}</td>
                        <td style={td}>{ageAt(p.born, 2026) ?? "—"}</td>
                        <td style={td}>{p.draft || "—"}</td>
                        <td style={td}>{p.team || "—"}{p.injury ? <span style={{ color: T.c.danger }}> · IR</span> : null}</td>
                        <td style={td}>{contractText(p)}</td>
                        <td style={{ ...td, color: p.epRank ? T.c.teal : T.c.t6 }}>{p.epRank ?? "—"}</td>
                        <td style={td}>{p.eta || "—"}</td>
                        <td style={{ ...td, color: fa ? T.c.accent : T.c.t6 }}>{fa ? `${label(fa.y)} · ${fa.row === "X" ? "EX" : fa.row}` : "—"}</td>
                        <td style={{ ...td, maxWidth: 150, overflow: "hidden", textOverflow: "ellipsis" }}><Sources ids={p.src.slice(0, 1)} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Section>
      ))}
      <div style={{ ...st.sans(11.5, T.c.t5), padding: "0 16px" }}>
        Ages on Oct 1, 2026. "—" means no source confirmed the value. 2026-27 prospect stats are not yet verified and are left out. EP = EliteProspects individual prospect rank.
      </div>
    </div>
  );
}
