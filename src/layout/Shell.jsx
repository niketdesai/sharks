import { PROJECT } from "../config.js";
import { AS_OF_LABEL } from "../data/meta.js";
import { T, st, hexA } from "../theme/tokens.js";
import { useModel } from "../model/store.jsx";

/**
 * App shell: fixed header + tabs, content fills the rest of the viewport.
 * `fill` views (Roster) manage their own scrolling; others scroll in <main>.
 */
export default function Shell({ tabs, activeTab, onTabChange, fill, children }) {
  const { changes, shared, ownChanges, adoptShared, exitShared, shareError, clearShareError } = useModel();
  return (
    <div style={{ height: "100dvh", display: "flex", flexDirection: "column", background: T.c.bg0 }}>
      <header style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px 0", flexWrap: "wrap" }}>
        <FinMark />
        <div style={{ ...st.mono(12.5, T.c.t0, { fontWeight: 700, letterSpacing: "0.1em" }) }}>SHARKS PERSONNEL MODEL</div>
        <span style={{ flex: 1 }} />
        <span style={st.mono(9.5, T.c.t5)}>
          data {AS_OF_LABEL} · {PROJECT.version}{shared ? <span style={{ color: T.c.info }}> · shared scenario</span> : changes ? <span style={{ color: T.c.warn }}> · scenario</span> : null}
        </span>
      </header>
      <nav style={{ display: "flex", overflowX: "auto", borderBottom: `1px solid ${T.c.bg4}`, padding: "0 8px" }}>
        {tabs.map((t) => {
          const on = t.id === activeTab;
          return (
            <button key={t.id} type="button" onClick={() => onTabChange(t.id)} style={{
              flex: "0 0 auto", padding: "10px 12px", minHeight: 42, background: "transparent", border: "none",
              borderBottom: `2px solid ${on ? T.c.accent : "transparent"}`, color: on ? T.c.t0 : T.c.t4,
              fontFamily: T.fonts.sans, fontSize: 13.5, fontWeight: on ? 700 : 500, cursor: "pointer",
            }}>{t.label}</button>
          );
        })}
      </nav>
      {shared && (
        <div role="status" style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", padding: "7px 16px", background: hexA(T.c.info, 0.12), borderBottom: `1px solid ${hexA(T.c.info, 0.35)}` }}>
          <span style={st.sans(12, T.c.t1, { fontWeight: 600 })}>Viewing a shared scenario · {changes} change{changes === 1 ? "" : "s"} · read-only</span>
          <span style={{ flex: 1 }} />
          <BannerButton onClick={adoptShared} strong>Copy into my edits{ownChanges ? ` (replaces ${ownChanges})` : ""}</BannerButton>
          <BannerButton onClick={exitShared}>Exit</BannerButton>
        </div>
      )}
      {shareError && (
        <div role="alert" style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 16px", background: hexA(T.c.danger, 0.12), borderBottom: `1px solid ${hexA(T.c.danger, 0.35)}` }}>
          <span style={st.sans(12, T.c.t1)}>{shareError}</span>
          <span style={{ flex: 1 }} />
          <BannerButton onClick={clearShareError}>Dismiss</BannerButton>
        </div>
      )}
      <main key={activeTab} className="view-enter" style={{ flex: 1, minHeight: 0, overflow: fill ? "hidden" : "auto" }}>
        {children}
      </main>
    </div>
  );
}

function BannerButton({ onClick, strong, children }) {
  return (
    <button type="button" onClick={onClick} style={{
      ...st.sans(12, strong ? T.c.bg0 : T.c.t1, { fontWeight: 700 }), minHeight: 30, padding: "0 12px", borderRadius: 6, cursor: "pointer",
      background: strong ? T.c.info : "transparent", border: `1px solid ${strong ? T.c.info : T.c.bg6}`,
    }}>{children}</button>
  );
}

function FinMark() {
  return (
    <svg width="22" height="16" viewBox="0 0 44 32" aria-hidden>
      <path d="M4 28 C14 26 22 18 26 2 C30 14 34 22 42 28 Z" fill={T.c.accent} />
      <path d="M0 30 Q11 26 22 30 T44 30" stroke={T.c.t5} strokeWidth="2" fill="none" />
    </svg>
  );
}
