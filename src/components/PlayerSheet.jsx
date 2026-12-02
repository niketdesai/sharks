import { useState } from "react";
import { T, st, hexA } from "../theme/tokens.js";
import { PLAYERS } from "../data/players.js";
import { STATUS, label, fmt, fmtExact, makeTbd, availableFor, SEASONS, statLine } from "../model/engine.js";
import { STATS } from "../data/stats.js";
import { useModel } from "../model/store.jsx";
import { Sheet, Sources, Badge, Button, StatusSwatch, RoleMarks, Money } from "./ui.jsx";

const rowName = (r) => ({ X: "Extras", IR: "Injured reserve" }[r] || r);

function NumberInput({ value, onCommit, step = 0.25 }) {
  const [v, setV] = useState(String(value));
  return (
    <input type="number" inputMode="decimal" step={step} min={0} value={v}
      onChange={(e) => setV(e.target.value)}
      onBlur={() => { const n = Number(v); if (!Number.isNaN(n)) onCommit(Math.round(n * 100) / 100); }}
      onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      style={{ ...st.mono(16, T.c.t0, { fontWeight: 600 }), width: 96, padding: "6px 8px", background: T.c.bg1, border: `1px solid ${T.c.bg6}`, borderRadius: 6 }} />
  );
}

function Fact({ k, v }) {
  if (v == null || v === "") return null;
  return (
    <div style={{ display: "flex", gap: 10, padding: "3px 0" }}>
      <span style={{ ...st.label(T.c.t5), width: 74, flexShrink: 0, paddingTop: 2 }}>{k}</span>
      <span style={st.sans(12.5, T.c.t1)}>{v}</span>
    </div>
  );
}

/** Player detail + scenario editing. `target` = { s (season), cell } */
export default function PlayerSheet({ target, onClose }) {
  const model = useModel();
  if (!target) return null;
  const { s, cell } = target;
  const y = s.y;

  if (cell.kind === "tbd" || cell.kind === "add") return <SlotSheet target={target} onClose={onClose} />;

  const p = PLAYERS[cell.key];
  const path = model.seasons.map((ss) => {
    for (const [row, cells] of Object.entries(ss.rows)) {
      const c = cells.find((c) => c.kind === "p" && c.key === cell.key);
      if (c) return { y: ss.y, row, c };
    }
    return { y: ss.y, row: null, c: null };
  });
  const segs = p.proj.map((seg) => ({ seg, k: `${p.key}:${seg.start}`, aav: model.scen.aav[`${p.key}:${seg.start}`] ?? seg.aav }));
  const avail = model.edit ? availableFor(y, model.scen) : [];

  return (
    <Sheet open onClose={onClose}
      title={p.name}
      sub={[p.pos, p.shoots && `shoots ${p.shoots}`, cell.age != null && `${cell.age} in ${s.label}`, p.born ? `born ${p.born}` : "birth date unverified"].filter(Boolean).join(" · ")}>

      {/* Current-season stats (NHL feed) */}
      {(() => {
        const sl = statLine(cell.key);
        if (!sl) return null;
        const cells = sl.kind === "s"
          ? [["GP", sl.gp], ["G", sl.g], ["A", sl.a], ["P", sl.p], ["+/-", `${sl.pm > 0 ? "+" : ""}${sl.pm}`], ["TOI", sl.toi]]
          : [["GP", sl.gp], ["W-L-OT", `${sl.w}-${sl.l}-${sl.ot}`], ["SV%", sl.short], ["GAA", sl.gaa.toFixed(2)], ["SO", sl.so]];
        return (
          <div style={{ marginBottom: 14 }}>
            <div style={{ ...st.label(T.c.t5), marginBottom: 6 }}>26-27 stats · through {STATS.asOf}</div>
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${cells.length}, 1fr)`, gap: 4 }}>
              {cells.map(([k, v]) => (
                <div key={k} style={{ background: T.c.bg1, borderRadius: 6, padding: "6px 4px", textAlign: "center" }}>
                  <div style={st.mono(14, T.c.t0, { fontWeight: 700 })}>{v}</div>
                  <div style={st.mono(9, T.c.t5)}>{k}</div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* This season */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: T.c.bg1, borderRadius: 8, marginBottom: 14 }}>
        <StatusSwatch s={cell.status} w={4} h={28} />
        <div style={{ flex: 1 }}>
          <div style={st.mono(10, T.c.t4)}>{s.label} · {rowName(cell.row)} · {STATUS[cell.status].label}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 3 }}>
            <Money v={cell.aav} status={cell.status} size={18} weight={700} />
            <span style={st.mono(10, T.c.t5)}>$M cap hit</span>
            <RoleMarks tags={cell.tags} />
          </div>
        </div>
        {cell.injury && <Badge color={T.c.danger}>{cell.injury}</Badge>}
      </div>

      {/* Notes / conflicts */}
      {cell.notes?.map((n, i) => (
        <div key={i} style={{ ...st.sans(12, T.c.t1), background: hexA(T.c.warn, 0.1), borderLeft: `3px solid ${T.c.warn}`, padding: "7px 10px", borderRadius: 4, marginBottom: 8 }}>⚑ {n.text}</div>
      ))}

      {/* Path across seasons */}
      <div style={{ ...st.label(T.c.t4), margin: "6px 0 6px" }}>Path</div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${SEASONS.length}, 1fr)`, gap: 4, marginBottom: 14 }}>
        {path.map(({ y: py, row, c }) => (
          <div key={py} style={{ background: py === y ? T.c.bg4 : T.c.bg1, borderRadius: 6, padding: "6px 4px", textAlign: "center", borderTop: `3px solid ${c ? T.status[c.status] : T.c.bg3}` }}>
            <div style={st.mono(9, T.c.t5)}>{label(py)}</div>
            <div style={st.mono(10.5, c ? T.c.t1 : T.c.t7, { fontWeight: 700, marginTop: 2 })}>{row ? (row === "X" ? "EX" : row) : "—"}</div>
            <div style={{ marginTop: 1 }}>{c ? <Money v={c.aav} status={c.status} size={10} /> : <span style={st.mono(10, T.c.t7)}>·</span>}</div>
          </div>
        ))}
      </div>

      {/* Contracts */}
      <div style={{ ...st.label(T.c.t4), marginBottom: 6 }}>Contracts</div>
      <div style={{ background: T.c.bg1, borderRadius: 8, padding: "4px 12px", marginBottom: 14 }}>
        {p.contracts.map((c, i) => (
          <div key={i} style={{ padding: "8px 0", borderBottom: `1px solid ${T.c.bg3}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
              <span style={st.mono(11, T.c.t2, { fontWeight: 600 })}>{c.type} <span style={{ color: T.c.t5, fontWeight: 400 }}>through {label(c.end)} · {c.expiry}</span></span>
              <span style={st.mono(12, T.c.t0, { fontWeight: 700 })}>{fmtExact(c.aav)}</span>
            </div>
            {(c.signed || c.note) && <div style={{ ...st.sans(11.5, T.c.t4), marginTop: 3 }}>{c.signed && `Signed ${c.signed}. `}{c.note}</div>}
          </div>
        ))}
        {!p.contracts.length && <div style={{ ...st.sans(12, T.c.t4), padding: "8px 0" }}>Unsigned. {p.rights}</div>}
        {segs.map(({ seg, k, aav }) => (
          <div key={k} style={{ padding: "8px 0", borderBottom: `1px solid ${T.c.bg3}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <span style={st.mono(11, T.status.r, { fontWeight: 600 })}>PROJECTED <span style={{ color: T.c.t5, fontWeight: 400 }}>{label(seg.start)} – {label(seg.start + seg.years - 1)} · {seg.years}yr</span></span>
              {model.edit
                ? <NumberInput value={aav} onCommit={(n) => model.setAav(k, n === seg.aav ? null : n)} />
                : <span style={{ ...st.mono(12, T.status.r, { fontWeight: 700 }), fontStyle: "italic" }}>{fmt(aav)}</span>}
            </div>
            <div style={{ ...st.sans(11.5, T.c.t4), marginTop: 3 }}>{seg.basis}{aav !== seg.aav && ` Base projection $${fmt(seg.aav)}M.`}</div>
          </div>
        ))}
      </div>

      <Fact k="Draft" v={p.draft} />
      <Fact k="Acquired" v={p.acquired} />
      <Fact k="Team" v={p.group === "prospect" ? p.team : null} />
      <Fact k="Rights" v={p.rights} />
      <Fact k="Note" v={p.note} />

      {/* Edit actions */}
      {model.edit && (
        <div style={{ marginTop: 14, padding: 12, background: hexA(T.c.accent, 0.08), border: `1px solid ${hexA(T.c.accent, 0.3)}`, borderRadius: 8 }}>
          <div style={{ ...st.label(T.c.accent), marginBottom: 8 }}>Edit {s.label}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
            <select defaultValue="" onChange={(e) => { if (e.target.value) { model.setSlot(y, cell.row, cell.i, e.target.value); onClose(); } }}
              style={{ ...st.mono(12, T.c.t0), background: T.c.bg1, border: `1px solid ${T.c.bg6}`, borderRadius: 6, padding: "6px 8px", maxWidth: 260 }}>
              <option value="">Replace with…</option>
              {avail.map(({ key, p: ap, k }) => (
                <option key={key} value={key}>{ap.last} · {ap.pos} · {k.status === "n" ? "no deal" : `${fmt(k.aav)}${k.signed ? "" : " proj"}`}</option>
              ))}
            </select>
            <Button small onClick={() => { model.setSlot(y, cell.row, cell.i, makeTbd(p.pos, Math.max(1, Math.round(cell.aav))) ); onClose(); }}>Open slot</Button>
            {(cell.row === "X" || cell.row === "IR") && <Button small tone="danger" onClick={() => { model.removeFrom(y, cell.row, cell.i); onClose(); }}>Remove</Button>}
            {cell.row !== "IR" && <Button small onClick={() => { if (cell.row === "X") model.removeFrom(y, cell.row, cell.i); else model.setSlot(y, cell.row, cell.i, makeTbd(p.pos, 1)); model.addTo(y, "IR", cell.key); onClose(); }}>Move to IR</Button>}
          </div>
          <div style={{ ...st.sans(11, T.c.t5), marginTop: 8 }}>Tip: close this, then tap another player in {s.label} to swap the two.</div>
        </div>
      )}

      <div style={{ ...st.label(T.c.t5), margin: "16px 0 6px" }}>Sources</div>
      <Sources ids={statLine(cell.key) ? [...p.src, "nhlApi"] : p.src} />
    </Sheet>
  );
}

function SlotSheet({ target, onClose }) {
  const model = useModel();
  const { s, cell } = target;
  const y = s.y;
  const avail = availableFor(y, model.scen);
  const tbdKey = `${y}:${cell.row}:${cell.i}`;
  const isAdd = cell.kind === "add";
  return (
    <Sheet open onClose={onClose} title={isAdd ? `Add to ${rowName(cell.row)}` : `Open ${cell.pos} slot`} sub={`${s.label} · ${rowName(cell.row)}`}>
      {!isAdd && (
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <span style={st.mono(11, T.c.t4)}>Estimated cap hit</span>
          {model.edit
            ? <NumberInput value={cell.aav} onCommit={(n) => model.setTbd(tbdKey, n)} />
            : <Money v={cell.aav} status="f" size={16} />}
          <span style={st.mono(10, T.c.t5)}>$M</span>
        </div>
      )}
      {model.edit ? (
        <>
          <div style={{ ...st.label(T.c.t4), marginBottom: 6 }}>Fill with a player under contract or projection</div>
          <div style={{ display: "grid", gap: 4, maxHeight: 360, overflow: "auto" }}>
            {avail.filter((a) => a.k.status !== "n").map(({ key, p, k }) => (
              <button key={key} type="button" onClick={() => { isAdd ? model.addTo(y, cell.row, key) : model.setSlot(y, cell.row, cell.i, key); onClose(); }}
                style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", background: T.c.bg1, border: `1px solid ${T.c.bg4}`, borderRadius: 6, cursor: "pointer", textAlign: "left" }}>
                <StatusSwatch s={k.status} w={4} h={16} />
                <span style={{ ...st.sans(13, T.c.t0), fontWeight: 600, flex: 1 }}>{p.last} <span style={st.mono(10, T.c.t5)}>{p.pos}{p.group === "prospect" ? " · prospect" : ""}</span></span>
                <Money v={k.aav} status={k.status} />
              </button>
            ))}
          </div>
          {isAdd && (
            <div style={{ marginTop: 10 }}>
              <Button small onClick={() => { model.addTo(y, cell.row, makeTbd("F", 1)); onClose(); }}>Add open F slot ($1.0M)</Button>
            </div>
          )}
          <div style={{ ...st.sans(11, T.c.t5), marginTop: 10 }}>Players without a contract or projection in {s.label} aren't listed. Add a projection in their card first.</div>
        </>
      ) : (
        <div style={st.sans(12.5, T.c.t3)}>Turn on <b>Edit plan</b> to fill this slot or change its estimate.</div>
      )}
    </Sheet>
  );
}

