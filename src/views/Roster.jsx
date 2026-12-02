import { useEffect, useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { T, st, hexA } from "../theme/tokens.js";
import { useModel } from "../model/store.jsx";
import SeasonCard, { CARD_W } from "../components/SeasonCard.jsx";
import PlayerSheet from "../components/PlayerSheet.jsx";
import { Button, StatusLegend, RoleLegend, useMedia } from "../components/ui.jsx";
import { AS_OF_LABEL } from "../data/meta.js";

export default function Roster() {
  const model = useModel();
  const { seasons, edit, setEdit, changes } = model;
  const mobile = useMedia("(max-width: 760px)");
  const [mi, setMi] = useState(0);
  const [hoverKey, setHoverKey] = useState(null);
  const [sheet, setSheet] = useState(null);
  const [sel, setSel] = useState(null); // { y, id, row, i }
  const [legend, setLegend] = useState(!mobile);
  const [exporting, setExporting] = useState(null);
  const [copied, setCopied] = useState(null);
  const touch = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => { if (!edit) setSel(null); }, [edit]);

  const minRows = useMemo(() => ({
    X: Math.max(3, ...seasons.map((s) => s.rows.X.length + (edit ? 1 : 0))),
    IR: Math.max(1, ...seasons.map((s) => s.rows.IR.length + (edit ? 1 : 0))),
  }), [seasons, edit]);

  const onTap = (s, cell) => {
    if (!edit || cell.kind === "add") { setSheet({ s, cell }); if (cell.kind === "p") setHoverKey(cell.key); return; }
    // Edit mode: tap to select, tap another in the same season to swap, tap again to open.
    if (sel && sel.y === s.y && sel.id === cell.id) { setSel(null); setSheet({ s, cell }); return; }
    if (sel && sel.y === s.y) { model.swap(s.y, { row: sel.row, i: sel.i }, { row: cell.row, i: cell.i }); setSel(null); return; }
    setSel({ y: s.y, id: cell.id, row: cell.row, i: cell.i });
  };

  const doExport = async (y) => {
    setExporting(y);
    await new Promise((r) => setTimeout(r, 120));
    const node = document.getElementById("export-card");
    try {
      const url = await toPng(node, { pixelRatio: 2, backgroundColor: T.c.bg1, cacheBust: true });
      const a = document.createElement("a");
      a.href = url; a.download = `sharks-${seasons.find((s) => s.y === y).label}.png`; a.click();
    } catch (e) { console.error(e); alert("Export failed in this browser."); }
    setExporting(null);
  };

  const shareLink = async () => {
    try {
      const url = await model.shareUrl();
      if (navigator.share && mobile) { await navigator.share({ title: "Sharks scenario", url }); setCopied("Shared"); }
      else { await navigator.clipboard.writeText(url); setCopied("Link copied"); }
    } catch (e) {
      if (e?.name === "AbortError") return;
      setCopied("Copy failed");
    }
    setTimeout(() => setCopied(null), 2200);
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(model.scen, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "p071-scenario.json"; a.click();
  };
  const importJson = (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    f.text().then((t) => { try { model.importJson(JSON.parse(t)); } catch { alert("Not a valid scenario file."); } });
    e.target.value = "";
  };

  const s = seasons[mi];
  const onTouchStart = (e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(dx) > 70 && Math.abs(dy) < 40) setMi((i) => Math.max(0, Math.min(seasons.length - 1, i + (dx < 0 ? 1 : -1))));
    touch.current = null;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0 }}>
      {/* Toolbar */}
      <div style={{ padding: mobile ? "8px 12px" : "8px 16px", borderBottom: `1px solid ${T.c.bg4}`, background: T.c.bg0, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          {!model.shared && <Button active={edit} onClick={() => setEdit(!edit)} title="Swap players, change projections and open slots">{edit ? "✓ Editing plan" : "✎ Edit plan"}</Button>}
          {changes > 0 && !model.shared && (
            <Button small onClick={shareLink} title="Copy a read-only link to this scenario">{copied || "Share link"}</Button>
          )}
          {changes > 0 && !model.shared && (
            <>
              <span style={{ ...st.mono(10.5, T.c.warn), fontWeight: 600 }}>Scenario · {changes} change{changes === 1 ? "" : "s"}</span>
              <Button small tone="danger" onClick={() => confirm("Discard all scenario changes?") && model.reset()}>Reset</Button>
            </>
          )}
          <span style={{ flex: 1 }} />
          {!mobile && <Button small onClick={exportJson} title="Download this scenario as JSON">Save scenario</Button>}
          {!mobile && <Button small onClick={() => fileRef.current?.click()} title="Load a scenario JSON">Load</Button>}
          <input ref={fileRef} type="file" accept="application/json" onChange={importJson} style={{ display: "none" }} />
          {mobile && <Button small onClick={() => doExport(s.y)} title="Export this season as PNG">⤓ PNG</Button>}
          <Button small active={legend} onClick={() => setLegend(!legend)}>Key</Button>
        </div>
        {edit && (
          <div style={{ ...st.sans(11.5, T.c.t2), background: hexA(T.c.accent, 0.1), border: `1px solid ${hexA(T.c.accent, 0.3)}`, borderRadius: 6, padding: "6px 10px" }}>
            {sel ? "Now tap another slot in the same season to swap · tap it again for details" : "Tap a player or open slot to select it, then tap another in the same season to swap. Edits stay in this browser."}
          </div>
        )}
        {legend && (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <StatusLegend dense />
            <RoleLegend />
            <div style={st.mono(9.5, T.c.t5)}>$M cap hit · bar length = share of a $19M max · italic = projected · ages on Oct 1 · data as of {AS_OF_LABEL}</div>
          </div>
        )}
        {mobile && (
          <div style={{ display: "flex", gap: 4, overflowX: "auto" }} className="scroll-hide">
            {seasons.map((ss, i) => (
              <button key={ss.y} type="button" onClick={() => setMi(i)} style={{
                ...st.mono(12, i === mi ? T.c.bg1 : T.c.t3, { fontWeight: 700 }), flex: "0 0 auto", minHeight: 34, padding: "0 12px",
                borderRadius: 17, border: `1px solid ${i === mi ? T.c.accent : T.c.bg5}`, background: i === mi ? T.c.accent : "transparent", cursor: "pointer",
              }}>
                {ss.label}
                <span style={{ ...st.mono(9, i === mi ? T.c.bg1 : ss.totals.space < 0 ? T.c.danger : T.c.t5), marginLeft: 6 }}>
                  {ss.totals.space >= 0 ? "+" : "−"}{Math.abs(ss.totals.space).toFixed(1)}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Grid */}
      {mobile ? (
        <div style={{ flex: 1, overflow: "auto", minHeight: 0 }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <SeasonCard s={s} width="100%" rowH={28} minRows={minRows} hoverKey={hoverKey} onHover={setHoverKey}
            onTap={onTap} selected={sel} edit={edit} />
          <div style={{ ...st.mono(9.5, T.c.t6), textAlign: "center", padding: "10px 0 24px" }}>Swipe left or right to change season</div>
        </div>
      ) : (
        <div style={{ flex: 1, overflow: "auto", minHeight: 0 }} onMouseLeave={() => setHoverKey(null)}>
          <div style={{ display: "flex", width: "max-content", minWidth: "100%" }}>
            {seasons.map((ss) => (
              <SeasonCard key={ss.y} s={ss} width={CARD_W} minRows={minRows} hoverKey={hoverKey} onHover={setHoverKey}
                onTap={onTap} onExport={doExport} selected={sel} edit={edit} />
            ))}
          </div>
        </div>
      )}

      {/* Offscreen export render */}
      {exporting != null && (
        <div style={{ position: "fixed", left: -10000, top: 0 }}>
          <div id="export-card" style={{ width: 340, background: T.c.bg1, padding: "0 0 8px" }}>
            <div style={{ ...st.label(T.c.accent), padding: "12px 12px 0" }}>Sharks personnel model · P071</div>
            <SeasonCard s={seasons.find((x) => x.y === exporting)} width={340} rowH={24} minRows={{ X: 0, IR: 0 }} stickyHeader={false} />
            <div style={{ ...st.mono(9, T.c.t5), padding: "6px 12px" }}>Data as of {AS_OF_LABEL}{changes ? ` · scenario (${changes} changes)` : ""}</div>
          </div>
        </div>
      )}

      {sheet && <PlayerSheet target={{ s: seasons.find((x) => x.y === sheet.s.y), cell: sheet.cell }} onClose={() => setSheet(null)} />}
    </div>
  );
}
