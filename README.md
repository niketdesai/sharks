# P071 · Sharks Personnel Model

Multi-year roster, contract and cap model for the San Jose Sharks, 2026-27 through 2031-32 — the Celebrini window.

Live: https://niketdesai.github.io/sharks/ · short link https://niket.is/building/p071 · passcode in `src/config.js`

## What it does

| Tab | Answers |
|---|---|
| **Roster** | Who plays where each season, what they cost, when they expire, what role they hold. 26-27 is the actual lineup; later seasons are the plan. Hover/tap a player to track him across seasons. **Edit plan** to run scenarios. |
| **Cap** | Signed vs projected vs open vs dead, against each season's ceiling. Position mix, core-six share, top cap hits, reconciliation with CapWages/PuckPedia, editable cap assumptions. |
| **Prospects** | Pipeline by first season in the plan, plus every prospect's draft slot, team, rights deadline, EliteProspects rank, ETA. |
| **Picks** | 2027–2029 picks owned/traded/acquired with the trade behind each, and the 2026 class. |
| **Comps** | Model projection for each pending deal (Smith, Misa, Stenberg, Dickinson, Askarov, Chernyshov) vs signed comparables, normalized to % of cap. |
| **Notes** | Live model flags, source conflicts, 2026 transactions, every source, changelog. |

## Architecture

```
src/
  data/                 ← the only files that hold facts
    meta.js             as-of date, SOURCES registry, CAP, DEAD cap, CBA notes, DISCREPANCIES
    players.js          identity, birth dates, signed contracts, projections, sources
    plan.js             SEASON_META, BASE_PLAN (who plays where), ROLES (C/A/PP/PK), PLAN_NOTES
    assets.js           PICKS, DRAFT_2026, COMPS, MOVES
    changelog.js        product changelog shown in Notes
  model/
    engine.js           pure functions: contractAt, ageAt, resolveSeason → rows, totals, flags
    store.jsx           scenario layer (localStorage) + React context
  components/           SeasonCard, PlayerSheet, PasswordGate (shark chomp), ui primitives
  views/                Roster, Cap, Prospects, Picks, Comps, Notes
scripts/validate.mjs    data validator; runs before every build (prebuild) and in CI
```

**Derived, never typed:** contract status per season (ELC / signed / expiring RFA / expiring UFA / projected), age (from birth date, on Oct 1), cap totals, space, position mix, line moves, roster counts, flags. Change a contract once in `players.js`; every season updates.

**Status rules** (`engine.contractAt`)
- Inside a signed deal → ELC or Signed. Final year → Expiring RFA/UFA, unless a signed follow-on deal starts the next season (Celebrini 26-27).
- After the last signed deal → the matching `proj` segment → Projected (purple, italic, editable).
- Neither → "No contract" error flag.

**Cap rules:** every slot in L1–L4, D1–D3, G, Extras and IR counts; dead cap is added per season. Open slots carry an estimate. 26-27 reconciles to CapWages ($96,073,279) when Cagnoni counts on the NHL roster.

## Data rules

1. Every figure traces to an id in `SOURCES`. No source → leave it `null` (UI shows a blank).
2. Projections live only in `proj[]` and always render as projected.
3. Conflicts between sources go in `DISCREPANCIES`; conflicts with Niket's standing notes go in `PLAN_NOTES`.
4. `npm run check` must pass with 0 errors before any push.

## Scenarios

Edit plan → tap a slot, tap another in the same season to swap. Tap twice for the card: change projected AAV, replace with any player who has a deal or projection that season, open the slot, move to IR. Cap ceilings for unannounced seasons are editable in Cap. Edits live in the browser; **Save scenario / Load** round-trips JSON. PNG export per season (⤓ on each card; "⤓ PNG" on mobile).

## Develop

```
npm install
npm run dev        # local
npm run check      # validate data
npm run build      # validate + build
```

Deploy: push to `main`. GitHub Actions runs `npm run build` (validation included) and publishes Pages. Every push bumps `version` in `src/config.js` (NND iterate rule) and adds a line to `src/data/changelog.js`.

## Keeping it current

A scheduled task re-checks CapWages, PuckPedia, Daily Faceoff lines and Sharks transactions, updates `src/data/*` with sources, runs the validator, bumps the version and pushes. It reports what changed and anything it could not verify. See `CLAUDE.md` for the rules it follows.
