import { useState } from "react";
import { YEARS, LINE_ORDER, SECTION_BREAKS, SECTION_ENDS, STATUS, MOVES } from "../data/roster.js";
import { PLAYERS } from "../data/players.js";
import { T, st } from "../theme/tokens.js";

const m = (v) => v == null ? "—" : v.toFixed(1);
const pct = (v, total) => total > 0 ? Math.round((v / total) * 100) : 0;

// ══════════ PHASE BAR (Item 9) ══════════
function PhaseBar() {
  return (
    <div style={{ display:"flex", height:4, margin:"0 16px 0", borderRadius:2, overflow:"hidden" }}>
      {YEARS.map((yr) => (
        <div key={yr.id} style={{ flex:1, background:yr.phaseColor, position:"relative" }}>
          <span style={{ position:"absolute", bottom:6, left:"50%", transform:"translateX(-50%)", ...st.mono(8, yr.phaseColor), whiteSpace:"nowrap", fontWeight:500 }}>
            {yr.id}
          </span>
        </div>
      ))}
    </div>
  );
}

// ══════════ LEGEND (Items 11, 12) ══════════
function Legend() {
  const TAG_DEFS = {
    C:"Captain", A:"Asst. Captain", PP1:"Power Play 1", PP2:"Power Play 2",
    PK1:"Penalty Kill 1", PK2:"Penalty Kill 2", GOAT:"Franchise cornerstone",
  };
  return (
    <div style={{ padding:"10px 16px 6px", display:"flex", flexDirection:"column", gap:6 }}>
      <div style={{ display:"flex", gap:12, flexWrap:"wrap", alignItems:"center" }}>
        {Object.entries(STATUS).map(([k,v]) => (
          <div key={k} style={{ display:"flex", alignItems:"center", gap:4 }}>
            <Dot status={k} /><span style={st.mono(10, T.c.t5)}>{v.label}</span>
          </div>
        ))}
        <span style={st.mono(10, T.c.t7)}>All costs in $M</span>
      </div>
      <div style={{ display:"flex", gap:8, flexWrap:"wrap", alignItems:"center" }}>
        {Object.entries(TAG_DEFS).map(([k,v]) => (
          <span key={k} style={st.mono(8.5, T.c.t6)}>
            <Tag type={k} /> {v}
          </span>
        ))}
      </div>
    </div>
  );
}

// ══════════ COMPONENTS ══════════
function Dot({ status }) {
  const s = STATUS[status];
  if (!s) return null;
  return (
    <span style={{
      display:"inline-block", width:6, height:6, borderRadius:"50%",
      background: status === "f" ? "transparent" : s.color,
      border: status === "f" ? `1.5px dashed ${T.c.t6}` : "none",
      flexShrink:0, marginRight:4,
    }} />
  );
}

const TAG_STYLE = {
  GOAT: { bg:"#008C96", fg:"#fff" },
  C:    { bg:"#D85A30", fg:"#fff" },
  A:    { bg:"rgba(216,90,48,0.18)", fg:"#D85A30" },
  PP1:  { bg:"rgba(239,159,39,0.15)", fg:"#EF9F27" },
  PP2:  { bg:"rgba(55,138,221,0.15)", fg:"#5B8BA0" },
  PK1:  { bg:"rgba(155,127,212,0.20)", fg:"#9B7FD4" },
  PK2:  { bg:"rgba(155,127,212,0.10)", fg:"#7B6FAA" },
};
function Tag({ type }) {
  const s = TAG_STYLE[type] || { bg:T.c.bg5, fg:T.c.t4 };
  return <span style={{ fontFamily:T.fonts.mono, fontSize:8, fontWeight:600, color:s.fg, background:s.bg, padding:"1px 4px", borderRadius:2, marginLeft:3, lineHeight:1, whiteSpace:"nowrap", letterSpacing:"0.02em" }}>{type}</span>;
}

// ══════════ PLAYER CARD MODAL (Item 2) ══════════
function PlayerCard({ player, onClose }) {
  if (!player || !player.key) return null;
  const db = PLAYERS[player.key];
  if (!db) return null;
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, zIndex:100, background:"rgba(0,0,0,0.7)", display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div onClick={e => e.stopPropagation()} style={{ background:T.c.bg2, border:`1px solid ${T.c.bg5}`, borderRadius:12, padding:20, maxWidth:380, width:"100%", maxHeight:"80vh", overflow:"auto" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <div>
            <div style={{ ...st.sans(18, T.c.t0), fontWeight:600 }}>{db.name}</div>
            <div style={{ ...st.mono(11, T.c.t5), marginTop:2 }}>{db.pos} · Born {db.born} · Age {player.age}</div>
          </div>
          <button onClick={onClose} style={{ background:"none", border:"none", color:T.c.t5, fontSize:20, cursor:"pointer", padding:4 }}>×</button>
        </div>
        <div style={{ display:"flex", gap:4, marginBottom:12, flexWrap:"wrap" }}>
          {player.tags.map(t => <Tag key={t} type={t} />)}
        </div>
        {/* Contract info */}
        <div style={{ marginBottom:12 }}>
          <div style={st.mono(9, T.c.t5, { fontWeight:600, textTransform:"uppercase", marginBottom:6 })}>Contracts</div>
          {db.contracts.map((c, i) => (
            <div key={i} style={{ padding:"6px 0", borderTop: i > 0 ? `0.5px solid ${T.c.bg4}` : "none" }}>
              <div style={{ display:"flex", justifyContent:"space-between" }}>
                <span style={st.mono(11, T.c.t2)}>{c.type}</span>
                <span style={st.mono(11, T.c.t1, { fontWeight:500 })}>${m(c.aav)}M × {c.start}–{c.end}</span>
              </div>
              {c.note && <div style={st.mono(9, T.c.t6, { marginTop:2 })}>{c.note}</div>}
              {c.source && <a href={c.source} target="_blank" rel="noopener" style={st.mono(9, T.c.info, { marginTop:2, display:"block", textDecoration:"none" })}>Source ↗</a>}
            </div>
          ))}
          {db.projectedAAV && (
            <div style={{ padding:"6px 0", borderTop:`0.5px solid ${T.c.bg4}` }}>
              <div style={{ display:"flex", justifyContent:"space-between" }}>
                <span style={st.mono(11, "#9B7FD4")}>Projected next</span>
                <span style={st.mono(11, "#9B7FD4", { fontWeight:500 })}>${m(db.projectedAAV)}M × {db.projectedTerm}yr</span>
              </div>
            </div>
          )}
        </div>
        {/* Profile */}
        <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
          {db.acquired && <div style={st.mono(10, T.c.t5)}>Acquired: {db.acquired}</div>}
          {db.ceiling && <div style={st.mono(10, T.c.t5)}>Ceiling: {db.ceiling} · Floor: {db.floor}</div>}
          {db.note && <div style={st.mono(10, T.c.t6, { marginTop:4, fontStyle:"italic" })}>{db.note}</div>}
        </div>
      </div>
    </div>
  );
}

// ══════════ PLAYER ROW (Items 5, 6) ══════════
function PlayerRow({ player, prevYearLine, onClick }) {
  if (player.isTbd) {
    return (
      <div style={{ display:"flex", alignItems:"center", padding:"3px 0", minHeight:24 }}>
        <div style={{ flex:1, ...st.mono(10.5, T.c.t6), fontStyle:"italic" }}>{player.name}</div>
        <div style={{ ...st.mono(11, T.c.t7), width:42, textAlign:"right", fontVariantNumeric:"tabular-nums" }}>
          {player.cost ? m(player.cost) : "—"}
        </div>
      </div>
    );
  }
  // Item 6: UFA glow
  const isUFA = player.status === "lu";
  const bg = isUFA ? "rgba(216,90,48,0.06)" : "transparent";
  // Item 5: Check if player moved lines from prev year
  const movedUp = prevYearLine && prevYearLine !== true; // truthy string means different line
  return (
    <div
      onClick={() => onClick?.(player)}
      style={{
        display:"flex", alignItems:"center", padding:"3px 0", minHeight:24,
        background:bg, borderRadius:3, cursor: player.key ? "pointer" : "default",
        marginLeft:-4, paddingLeft:4, marginRight:-4, paddingRight:4,
      }}
    >
      <Dot status={player.status} />
      <div style={{ flex:1, display:"flex", alignItems:"center", minWidth:0 }}>
        <span style={{ ...st.sans(12, T.c.t1), fontWeight:500, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
          {player.name}
        </span>
        {player.age != null && <span style={{ ...st.mono(9, T.c.t5), marginLeft:5, flexShrink:0 }}>{player.age}</span>}
        {movedUp && <span style={{ ...st.mono(8, T.c.success), marginLeft:3 }}>↑</span>}
        {player.tags.map((t) => <Tag key={t} type={t} />)}
      </div>
      <div style={{ ...st.mono(11, T.c.t2), width:42, textAlign:"right", fontVariantNumeric:"tabular-nums", fontWeight:500, flexShrink:0 }}>
        {m(player.cost)}
      </div>
    </div>
  );
}

// ══════════ SECTION TOTAL (Item 8 — committed/estimated split) ══════════
function SectionTotal({ label, year, lineKeys }) {
  let committed = 0, estimated = 0;
  lineKeys.forEach((k) => {
    (year.lines[k] || []).forEach((pl) => {
      if (!pl || !pl.cost) return;
      if (pl.isTbd || pl.status === "r") estimated += pl.cost;
      else committed += pl.cost;
    });
  });
  return (
    <div style={{ display:"flex", justifyContent:"flex-end", alignItems:"center", padding:"3px 0", borderTop:`0.5px solid ${T.c.bg4}`, gap:6 }}>
      <span style={st.mono(9, T.c.t6)}>{label}</span>
      <span style={st.mono(10, "#378ADD", { fontVariantNumeric:"tabular-nums" })}>{m(Math.round(committed*10)/10)}</span>
      {estimated > 0 && <>
        <span style={st.mono(8, T.c.t7)}>+</span>
        <span style={st.mono(10, "#9B7FD4", { fontVariantNumeric:"tabular-nums" })}>{m(Math.round(estimated*10)/10)}</span>
      </>}
    </div>
  );
}

// ══════════ STACKED CAP BAR (Item 7) ══════════
function CapBarStacked({ year }) {
  const total = year.cap;
  const committedPct = pct(year.committed, total);
  const estimatedPct = pct(year.estimated, total);
  const deadPct = pct(year.dead, total);
  const spacePct = Math.max(0, 100 - committedPct - estimatedPct - deadPct);
  return (
    <div style={{ marginTop:8, paddingTop:6, borderTop:`0.5px solid ${T.c.bg4}` }}>
      {/* Stacked bar */}
      <div style={{ display:"flex", height:8, borderRadius:4, overflow:"hidden", marginBottom:6, background:T.c.bg4 }}>
        {committedPct > 0 && <div style={{ width:`${committedPct}%`, background:"#378ADD" }} />}
        {estimatedPct > 0 && <div style={{ width:`${estimatedPct}%`, background:"#9B7FD4" }} />}
        {deadPct > 0 && <div style={{ width:`${deadPct}%`, background:"#b85c5c" }} />}
        {spacePct > 0 && <div style={{ width:`${spacePct}%`, background:"rgba(90,158,111,0.3)" }} />}
      </div>
      {/* Numbers */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr auto", gap:"2px 8px" }}>
        <span style={st.mono(9, T.c.t6)}>CAP</span>
        <span style={st.mono(10, T.c.t1, { fontWeight:500, textAlign:"right", fontVariantNumeric:"tabular-nums" })}>{m(year.cap)}</span>
        <span style={st.mono(9, "#378ADD")}>COMMITTED</span>
        <span style={st.mono(10, "#378ADD", { fontWeight:500, textAlign:"right", fontVariantNumeric:"tabular-nums" })}>{m(year.committed)}</span>
        <span style={st.mono(9, "#9B7FD4")}>ESTIMATED</span>
        <span style={st.mono(10, "#9B7FD4", { fontWeight:500, textAlign:"right", fontVariantNumeric:"tabular-nums" })}>{m(year.estimated)}</span>
        {year.dead > 0 && <>
          <span style={st.mono(9, "#b85c5c")}>DEAD</span>
          <span style={st.mono(10, "#b85c5c", { fontWeight:500, textAlign:"right", fontVariantNumeric:"tabular-nums" })}>{m(year.dead)}</span>
        </>}
        <span style={st.mono(9, year.space > 10 ? T.c.success : "#EF9F27", { fontWeight:600 })}>SPACE</span>
        <span style={st.mono(10, year.space > 10 ? T.c.success : "#EF9F27", { fontWeight:600, textAlign:"right", fontVariantNumeric:"tabular-nums" })}>{m(year.space)}</span>
      </div>
    </div>
  );
}

// ══════════ DEAD CAP ══════════
function DeadCapCell({ items }) {
  if (!items || items.length === 0) return <div style={st.mono(10, T.c.success)}>Clean</div>;
  return (
    <div>
      {items.map((d, i) => (
        <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"2px 0" }}>
          <span style={st.mono(10, "#b85c5c")}>{d.name} <span style={{ color:"#7a4444", fontSize:9 }}>{d.reason}</span></span>
          <span style={{ ...st.mono(10, "#b85c5c"), fontVariantNumeric:"tabular-nums", width:42, textAlign:"right" }}>{m(d.cost)}</span>
        </div>
      ))}
    </div>
  );
}

// ══════════ MOVES ROW (Item 15) ══════════
function MovesCell({ yearId }) {
  const moves = MOVES[yearId];
  if (!moves) return null;
  const icons = { ext:"🔗", trade:"↔", sign:"✍", draft:"🎯", gone:"←" };
  return (
    <div>
      {moves.map((mv, i) => (
        <div key={i} style={{ padding:"2px 0", display:"flex", gap:4, alignItems:"flex-start" }}>
          <span style={{ fontSize:9, flexShrink:0, marginTop:1 }}>{icons[mv.type] || "·"}</span>
          <span style={st.mono(9, T.c.t6)}>{mv.text}</span>
        </div>
      ))}
    </div>
  );
}

// ══════════ FIND PREVIOUS YEAR LINE FOR DIFF (Item 5) ══════════
function findPlayerLine(player, year) {
  if (!player?.key) return null;
  for (const [lineId, players] of Object.entries(year.lines)) {
    if (players.some(p => p.key === player.key)) return lineId;
  }
  if (year.extras.some(p => p.key === player.key)) return "extra";
  return null;
}

const FWD_KEYS = ["L1","L2","L3","L4"];
const DEF_KEYS = ["D1","D2","D3"];
const G_KEYS   = ["G"];

// ══════════ MAIN TIMELINE ══════════
export default function Timeline() {
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [mobileYear, setMobileYear] = useState(0); // Item 13
  const colW = 230;
  const labelW = 36;
  const cellBorder = `0.5px solid ${T.c.bg4}`;
  const cellPad = "6px 8px";

  const stickyBase = {
    position:"sticky", left:0, zIndex:3, background:T.c.bg1,
    borderRight:`0.5px solid ${T.c.t8}`,
    width:labelW, minWidth:labelW, maxWidth:labelW,
    textAlign:"center", verticalAlign:"top", padding:"6px 4px",
  };
  const yearBase = {
    width:colW, minWidth:colW, maxWidth:colW,
    verticalAlign:"top", padding:cellPad, borderBottom:cellBorder,
  };

  return (
    <div style={{ padding:"0 0 16px" }}>
      {/* Item 9: Phase bar */}
      <div style={{ padding:"16px 16px 24px", position:"relative" }}>
        <PhaseBar />
      </div>

      {/* Items 11, 12: Legend */}
      <div style={{ position:"sticky", top:0, zIndex:7, background:T.c.bg1, borderBottom:`0.5px solid ${T.c.bg4}` }}>
        <Legend />
      </div>

      {/* Item 13: Mobile year selector */}
      <div className="mobile-year-nav" style={{ display:"none", overflowX:"auto", WebkitOverflowScrolling:"touch", padding:"8px 16px", gap:0, borderBottom:`0.5px solid ${T.c.bg4}` }}>
        {YEARS.map((yr, i) => (
          <button key={yr.id} onClick={() => setMobileYear(i)} style={{
            flex:"0 0 auto", padding:"6px 14px", background: i === mobileYear ? yr.phaseColor : "transparent",
            border:"none", borderRadius:20, color: i === mobileYear ? "#fff" : T.c.t5,
            fontFamily:T.fonts.mono, fontSize:11, fontWeight:500, cursor:"pointer", whiteSpace:"nowrap",
          }}>{yr.id}</button>
        ))}
      </div>

      {/* Main table */}
      <div style={{ overflowX:"auto", overflowY:"visible", WebkitOverflowScrolling:"touch", paddingBottom:8 }}>
        <table style={{ borderCollapse:"collapse", minWidth:labelW + colW * YEARS.length }}>
          <thead><tr>
            <th style={{ ...stickyBase, zIndex:5, borderBottom:cellBorder, top:0, position:"sticky", background:T.c.bg1 }} />
            {YEARS.map((yr) => (
              <th key={yr.id} style={{ ...yearBase, borderBottom:`2px solid ${yr.phaseColor}`, verticalAlign:"bottom", position:"sticky", top:0, zIndex:4, background:T.c.bg1 }}>
                <div style={{ ...st.sans(16, T.c.t0), fontWeight:600 }}>{yr.id}</div>
                <div style={{ ...st.mono(10, yr.phaseColor), fontWeight:500, textTransform:"uppercase", letterSpacing:"0.04em", marginTop:2 }}>{yr.phase}</div>
                <div style={{ ...st.mono(9, T.c.t6), marginTop:3, lineHeight:1.4 }}>{yr.detail}</div>
                <CapBarStacked year={yr} />
              </th>
            ))}
          </tr></thead>
          <tbody>
            {LINE_ORDER.map((lineKey) => {
              const sectionLabel = SECTION_BREAKS[lineKey];
              const isEnd = SECTION_ENDS[lineKey];
              let subtotalKeys, subtotalLabel;
              if (lineKey === "L4") { subtotalKeys = FWD_KEYS; subtotalLabel = "FWD"; }
              if (lineKey === "D3") { subtotalKeys = DEF_KEYS; subtotalLabel = "DEF"; }
              if (lineKey === "G")  { subtotalKeys = G_KEYS;   subtotalLabel = "G"; }

              return [
                sectionLabel && (
                  <tr key={`sep-${lineKey}`}>
                    <td style={{ ...stickyBase, borderBottom:cellBorder, padding:"4px", background:T.c.bg2 }} />
                    {YEARS.map((yr) => (
                      <td key={yr.id} style={{ ...yearBase, background:T.c.bg2, padding:"4px 8px" }}>
                        <span style={{ ...st.mono(9, T.c.t5), fontWeight:600, textTransform:"uppercase", letterSpacing:"0.06em" }}>{sectionLabel}</span>
                      </td>
                    ))}
                  </tr>
                ),
                <tr key={lineKey}>
                  <td style={{ ...stickyBase, borderBottom:cellBorder }}>
                    <span style={st.mono(11, T.c.t4, { fontWeight:600 })}>{lineKey}</span>
                  </td>
                  {YEARS.map((yr, yi) => {
                    const players = yr.lines[lineKey] || [];
                    const prevYear = yi > 0 ? YEARS[yi - 1] : null;
                    return (
                      <td key={yr.id} style={yearBase}>
                        {players.map((pl, i) => {
                          // Item 5: diff detection
                          let prevLine = null;
                          if (prevYear && pl && !pl.isTbd && pl.key) {
                            const prev = findPlayerLine(pl, prevYear);
                            if (prev && prev !== lineKey && prev !== "extra") prevLine = prev;
                          }
                          return (
                            <div key={i} style={{ borderTop: i > 0 ? `0.5px dotted ${T.c.bg5}` : "none" }}>
                              <PlayerRow player={pl} prevYearLine={prevLine} onClick={setSelectedPlayer} />
                            </div>
                          );
                        })}
                        {isEnd && subtotalKeys && <SectionTotal label={subtotalLabel} year={yr} lineKeys={subtotalKeys} />}
                      </td>
                    );
                  })}
                </tr>,
              ];
            })}

            {/* Extras */}
            {YEARS.some((yr) => yr.extras.length > 0) && (
              <tr>
                <td style={{ ...stickyBase, borderBottom:cellBorder }}>
                  <span style={st.mono(9, T.c.t6)}>+</span>
                </td>
                {YEARS.map((yr) => (
                  <td key={yr.id} style={{ ...yearBase, opacity:0.7 }}>
                    {yr.extras.map((pl, i) => (
                      <div key={i} style={{ borderTop: i > 0 ? `0.5px dotted ${T.c.bg5}` : "none" }}>
                        <PlayerRow player={pl} onClick={setSelectedPlayer} />
                      </div>
                    ))}
                  </td>
                ))}
              </tr>
            )}

            {/* Dead cap */}
            <tr>
              <td style={{ ...stickyBase, borderBottom:cellBorder }}>
                <span style={st.mono(9, "#b85c5c", { fontWeight:600 })}>DEAD</span>
              </td>
              {YEARS.map((yr) => (
                <td key={yr.id} style={{ ...yearBase, background:"rgba(184,92,92,0.03)" }}>
                  <DeadCapCell items={yr.deadItems} />
                </td>
              ))}
            </tr>

            {/* Item 15: Moves log */}
            <tr>
              <td style={{ ...stickyBase, borderBottom:cellBorder }}>
                <span style={st.mono(8, T.c.t6, { fontWeight:600 })}>MOVES</span>
              </td>
              {YEARS.map((yr) => (
                <td key={yr.id} style={{ ...yearBase, borderBottom:"none" }}>
                  <MovesCell yearId={yr.id} />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Item 2: Player card modal */}
      {selectedPlayer && <PlayerCard player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />}
    </div>
  );
}
