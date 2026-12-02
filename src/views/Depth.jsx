import { useState } from "react";
import { T, st, hexA } from "../theme/tokens.js";
import { useModel } from "../model/store.jsx";
import { PLAYERS } from "../data/players.js";
import { LINES, label } from "../model/engine.js";
import { Money, StatusSwatch, Badge, useMedia } from "../components/ui.jsx";
import PlayerSheet from "../components/PlayerSheet.jsx";

/**
 * Depth chart: every season by position. Dressed players sit in the column of
 * the slot they play (L rows: LW / C / RW; D rows: LD / RD). Extras, IR and the
 * pipeline sit under their natural position. Open and projected slots are the
 * gaps: money and decisions still to come.
 */
const COLS = ["LW", "C", "RW", "LD", "RD", "G"];
const NEED = { LW: 4, C: 4, RW: 4, LD: 3, RD: 3, G: 2 };
const SLOT_POS = { F: ["LW", "C", "RW"], D: ["LD", "RD"], G: ["G", "G"] };
const natural = (pos, shoots) => (pos === "D" ? (shoots === "R" ? "RD" : "LD") : pos);

function deployedPos(row, i) {
  if (LINES.F.includes(row)) return SLOT_POS.F[i];
  if (LINES.D.includes(row)) return SLOT_POS.D[i];
  if (row === "G") return "G";
  return null;
}

function build(s) {
  const cols = Object.fromEntries(COLS.map((c) => [c, { dressed: [], depth: [], pipeline: [], openF: 0 }]));
  const onPlan = new Set();
  const loose = []; // open slots with a generic position (F / D) outside the lineup
  for (const [row, cells] of Object.entries(s.rows)) {
    for (const c of cells) {
      if (c.kind === "p") onPlan.add(c.key);
      const dep = deployedPos(row, c.i);
      if (dep) { cols[dep].dressed.push({ ...c, off: c.kind === "p" && natural(c.pos, c.shoots) !== dep ? natural(c.pos, c.shoots) : null }); continue; }
      const nat = c.kind === "p" ? natural(c.pos, c.shoots) : c.pos;
      if (cols[nat]) cols[nat].depth.push(c);
      else loose.push(c);
    }
  }
  for (const [key, p] of Object.entries(PLAYERS)) {
    if (p.group !== "prospect" || onPlan.has(key)) continue;
    const nat = natural(p.pos, p.shoots);
    if (cols[nat]) cols[nat].pipeline.push({ key, p });
  }
  return { cols, loose };
}

function Line({ c, onTap, dim }) {
  if (c.kind === "tbd") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "4px 1fr auto", gap: 6, alignItems: "center", padding: "5px 6px", borderRadius: 4, border: `1px dashed ${T.c.bg6}` }}>
        <span />
        <span style={{ ...st.mono(10.5, T.c.t5), fontStyle: "italic" }}>open · {c.row === "X" ? "extra" : c.row}</span>
        <Money v={c.aav} status="f" size={10.5} />
      </div>
    );
  }
  const exp = c.status === "lu" ? "U" : c.status === "lr" ? "R" : "";
  return (
    <div role="button" tabIndex={0} onClick={() => onTap(c)} onKeyDown={(e) => e.key === "Enter" && onTap(c)}
      style={{ display: "grid", gridTemplateColumns: "4px minmax(0,1fr) auto", gap: 6, alignItems: "center", padding: "5px 6px", borderRadius: 4, background: dim ? "transparent" : T.c.bg2, cursor: "pointer", opacity: dim ? 0.8 : 1 }}>
      <StatusSwatch s={c.status} w={4} h={22} />
      <span style={{ minWidth: 0 }}>
        <span style={{ display: "flex", gap: 5, alignItems: "baseline" }}>
          <span style={{ ...st.sans(12.5, T.c.t0, { fontWeight: 600 }), whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.name}</span>
          {c.off && <span title={`Natural ${c.off}, playing off-position`} style={st.mono(8.5, T.c.warn, { fontWeight: 700 })}>{c.off}</span>}
          {c.stat && <span title={c.stat.long} style={st.mono(9, T.c.t5)}>{c.stat.short}</span>}
        </span>
        <span style={{ display: "block", ...st.mono(9, T.c.t5), whiteSpace: "nowrap" }}>
          {c.row}{c.age != null ? ` · ${c.age}` : ""}{c.end != null ? ` · thru ${label(c.end)}` : ""}{exp ? <b style={{ color: T.status[c.status] }}> {exp}</b> : null}
        </span>
      </span>
      <Money v={c.aav} status={c.status} edited={c.edited} size={11} />
    </div>
  );
}

export default function Depth() {
  const { seasons } = useModel();
  const mobile = useMedia("(max-width: 760px)");
  const [yi, setYi] = useState(0);
  const [sheet, setSheet] = useState(null);
  const s = seasons[yi];
  const { cols, loose } = build(s);

  return (
    <div style={{ padding: "12px 0 40px" }}>
      <div style={{ display: "flex", gap: 4, overflowX: "auto", padding: "0 16px 10px" }} className="scroll-hide">
        {seasons.map((ss, i) => (
          <button key={ss.y} type="button" onClick={() => setYi(i)} style={{
            ...st.mono(12, i === yi ? T.c.bg1 : T.c.t3, { fontWeight: 700 }), flex: "0 0 auto", minHeight: 34, padding: "0 12px",
            borderRadius: 17, border: `1px solid ${i === yi ? T.c.accent : T.c.bg5}`, background: i === yi ? T.c.accent : "transparent", cursor: "pointer",
          }}>{ss.label}<span style={st.mono(9, i === yi ? T.c.bg1 : T.c.t5, { marginLeft: 6 })}>{ss.meta.kind === "actual" ? "actual" : "plan"}</span></button>
        ))}
      </div>
      <div style={{ ...st.sans(12, T.c.t4), padding: "0 16px 12px", maxWidth: 820 }}>
        Columns show where each player plays in {s.label}. An amber tag marks a player out of his natural position. Extras, IR and prospects sit under their natural position. Dashed rows are open slots.
      </div>

      <div style={{ padding: "0 16px", display: "grid", gridTemplateColumns: mobile ? "repeat(2, minmax(0,1fr))" : "repeat(6, minmax(0,1fr))", gap: 10 }}>
        {COLS.map((pos) => {
          const col = cols[pos];
          const signed = col.dressed.filter((c) => c.kind === "p" && c.signed).length;
          const proj = col.dressed.filter((c) => c.kind === "p" && !c.signed).length;
          const open = col.dressed.filter((c) => c.kind === "tbd").length;
          const gap = proj + open;
          const tone = open ? T.c.danger : proj ? T.status.r : T.c.ok;
          return (
            <div key={pos} style={{ background: T.c.bg1, border: `1px solid ${T.c.bg4}`, borderTop: `2px solid ${tone}`, borderRadius: 8, padding: "8px 8px 10px", minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 6 }}>
                <span style={st.mono(15, T.c.t0, { fontWeight: 700 })}>{pos}</span>
                <span style={st.mono(9.5, T.c.t5)}>{col.dressed.length}/{NEED[pos]} dressed</span>
              </div>
              <div style={{ ...st.mono(9.5, tone, { fontWeight: 600 }), marginBottom: 8 }}>
                {gap === 0 ? "all signed" : [signed && `${signed} signed`, proj && `${proj} projected`, open && `${open} open`].filter(Boolean).join(" · ")}
              </div>
              <div style={{ display: "grid", gap: 4 }}>
                {col.dressed.map((c) => <Line key={c.id} c={c} onTap={(cell) => setSheet({ s, cell })} />)}
              </div>
              {col.depth.length > 0 && (
                <>
                  <div style={{ ...st.label(T.c.t6), margin: "10px 0 4px" }}>Extras · IR</div>
                  <div style={{ display: "grid", gap: 4 }}>
                    {col.depth.map((c) => <Line key={c.id} c={c} dim onTap={(cell) => setSheet({ s, cell })} />)}
                  </div>
                </>
              )}
              {col.pipeline.length > 0 && (
                <>
                  <div style={{ ...st.label(T.c.t6), margin: "10px 0 4px" }}>Pipeline</div>
                  {col.pipeline.map(({ key, p }) => (
                    <div key={key} title={[p.team, p.eta && `ETA ${p.eta}`].filter(Boolean).join(" · ")} style={{ display: "flex", justifyContent: "space-between", gap: 6, padding: "2px 2px" }}>
                      <span style={{ ...st.sans(11.5, T.c.t3), whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name.split(" ").slice(-1)[0]}</span>
                      <span style={{ ...st.mono(9, T.c.t6), whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "55%" }}>{p.eta || ""}</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          );
        })}
      </div>

      {loose.length > 0 && (
        <div style={{ padding: "12px 16px 0", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <Badge color={T.c.t4}>OPEN EXTRAS</Badge>
          <span style={st.mono(10.5, T.c.t4)}>{loose.map((c) => `${c.pos} $${c.aav}M`).join(" · ")}</span>
        </div>
      )}

      {sheet && <PlayerSheet target={{ s: seasons.find((x) => x.y === sheet.s.y), cell: sheet.cell }} onClose={() => setSheet(null)} />}
    </div>
  );
}
