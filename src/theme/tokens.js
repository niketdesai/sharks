/**
 * Design tokens. Dark NND base + P071 status palette.
 *
 * Status palette validated with the dataviz validator against #0d0d0d (dark):
 * all-pairs CVD ΔE ≥ 10.4, normal-vision ΔE ≥ 15.4. Secondary encodings
 * (R/U letters, dashed bars, italic projections) back up color everywhere.
 */
import { PROJECT } from "../config.js";

export const T = {
  fonts: {
    mono: "'JetBrains Mono', ui-monospace, monospace",
    sans: "'DM Sans', system-ui, sans-serif",
  },
  c: {
    bg0: "#08090a", bg1: "#0d0e10", bg2: "#121417", bg3: "#171a1e", bg4: "#1e2126", bg5: "#272b31", bg6: "#323740",
    t0: "#f3f0e8", t1: "#e4e1d9", t2: "#c4c1ba", t3: "#a19e98", t4: "#86837e", t5: "#6d6a66", t6: "#575551", t7: "#45433f", t8: "#33322f",
    accent: PROJECT.accent,
    teal: "#3FC1B7",
    danger: "#E0614A", warn: "#E9A23B", ok: "#5FB37E", info: "#6D93D6",
  },
  status: {
    e:  "#3FC1B7", // ELC
    x:  "#4D74C9", // Signed
    lr: "#E9A23B", // Expiring RFA
    lu: "#E0614A", // Expiring UFA
    r:  "#A98AF0", // Projected
    f:  "#575551", // Open slot
    n:  "#E0614A", // No contract (error)
  },
  role: {
    C:   { fg: "#0d0e10", bg: "#f3f0e8" },
    A:   { fg: "#f3f0e8", bg: "transparent", border: "#86837e" },
    PP1: { fg: "#E9A23B" }, PP2: { fg: "#c9a46a" },
    PK1: { fg: "#7FA0E0" }, PK2: { fg: "#6f82a8" },
  },
  r: { sm: 3, md: 6, lg: 10 },
};

export const st = {
  mono: (size = 12, color = T.c.t3, extra = {}) => ({ fontFamily: T.fonts.mono, fontSize: size, color, letterSpacing: "0.02em", fontVariantNumeric: "tabular-nums", ...extra }),
  sans: (size = 14, color = T.c.t1, extra = {}) => ({ fontFamily: T.fonts.sans, fontSize: size, color, lineHeight: 1.45, ...extra }),
  label: (color = T.c.t5) => ({ fontFamily: T.fonts.mono, fontSize: 9, color, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }),
};

export const hexA = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};
