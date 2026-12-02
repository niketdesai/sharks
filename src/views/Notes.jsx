import { T, st, hexA } from "../theme/tokens.js";
import { useModel } from "../model/store.jsx";
import { DISCREPANCIES, SOURCES, AS_OF_LABEL } from "../data/meta.js";
import { MOVES, MOVES_SRC } from "../data/assets.js";
import { Section, Sources, Badge } from "../components/ui.jsx";
import { CHANGELOG } from "../data/changelog.js";

const LEVEL = { error: [T.c.danger, "ERROR"], warn: [T.c.warn, "CHECK"], conflict: [T.c.warn, "CONFLICT"], info: [T.c.info, "NOTE"] };
const MOVE = { trade: "Trade", sign: "Signing", draft: "Draft", out: "Departure", roster: "Roster" };

export default function Notes() {
  const { seasons } = useModel();
  const flags = seasons.flatMap((s) => s.flags.map((f) => ({ ...f, label: s.label })));
  const open = DISCREPANCIES.filter((d) => d.status === "open");
  return (
    <div style={{ padding: "16px 0 40px", maxWidth: 980 }}>
      <Section title={`Model flags · ${flags.length}`}>
        <div style={{ padding: "0 16px", display: "grid", gap: 4 }}>
          {flags.map((f, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "baseline", padding: "6px 10px", background: T.c.bg2, borderRadius: 6, borderLeft: `3px solid ${LEVEL[f.level][0]}` }}>
              <span style={st.mono(10, T.c.t4, { fontWeight: 700, width: 38, flexShrink: 0 })}>{f.label}</span>
              <Badge color={LEVEL[f.level][0]}>{LEVEL[f.level][1]}</Badge>
              <span style={st.sans(12.5, T.c.t1)}>{f.text}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title={`Source conflicts · ${open.length} open · ${DISCREPANCIES.length - open.length} resolved`}>
        <div style={{ padding: "0 16px", display: "grid", gap: 6 }}>
          {[...open, ...DISCREPANCIES.filter((d) => d.status !== "open")].map((d) => (
            <div key={d.topic} style={{ padding: "8px 12px", background: T.c.bg2, borderRadius: 6, borderLeft: `3px solid ${d.status === "open" ? T.c.warn : hexA(T.c.ok, 0.5)}` }}>
              <div style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
                <Badge color={d.status === "open" ? T.c.warn : T.c.ok}>{d.status === "open" ? "OPEN" : "RESOLVED"}</Badge>
                <span style={st.sans(13, d.status === "open" ? T.c.t0 : T.c.t2, { fontWeight: 700 })}>{d.topic}</span>
              </div>
              <div style={{ ...st.sans(12.5, T.c.t2), margin: "2px 0 4px" }}>{d.detail}</div>
              <Sources ids={d.src} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="2026 transactions">
        <div style={{ padding: "0 16px" }}>
          {MOVES.map((m, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "84px 76px 1fr", gap: 10, padding: "6px 0", borderBottom: `1px solid ${T.c.bg3}`, alignItems: "baseline" }}>
              <span style={st.mono(10.5, T.c.t4)}>{m.date}</span>
              <span style={st.mono(10, m.type === "out" ? T.c.danger : m.type === "sign" ? T.c.ok : T.c.accent, { fontWeight: 700 })}>{MOVE[m.type]}</span>
              <span style={st.sans(12.5, T.c.t1)}>{m.text}</span>
            </div>
          ))}
          <div style={{ marginTop: 8 }}><Sources ids={MOVES_SRC} /></div>
        </div>
      </Section>

      <Section title={`Sources · as of ${AS_OF_LABEL}`}>
        <div style={{ padding: "0 16px", display: "grid", gap: 4 }}>
          {Object.entries(SOURCES).filter(([, s]) => s.url).map(([id]) => <div key={id}><Sources ids={[id]} /></div>)}
        </div>
        <div style={{ ...st.sans(12, T.c.t4), padding: "10px 16px 0", maxWidth: 720 }}>
          Rule: every figure traces to a source above. Unverified values are left blank. Projections are always shown as projected (purple, italic) and editable.
        </div>
      </Section>

      <Section title="Changelog">
        <div style={{ padding: "0 16px", display: "grid", gap: 8 }}>
          {CHANGELOG.map((c) => (
            <div key={c.v} style={{ padding: "8px 12px", background: T.c.bg2, borderRadius: 6, borderLeft: `3px solid ${hexA(T.c.accent, 0.6)}` }}>
              <div style={st.mono(11, T.c.t0, { fontWeight: 700 })}>{c.v} <span style={{ color: T.c.t5, fontWeight: 400 }}>{c.date}</span></div>
              <ul style={{ paddingLeft: 16, marginTop: 4 }}>{c.items.map((t) => <li key={t} style={st.sans(12, T.c.t2)}>{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
