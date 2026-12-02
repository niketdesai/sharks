# CLAUDE.md — P071 Sharks Personnel Model

Rules for any Claude session editing this repo, including the scheduled update task.

## Non-negotiables
- **Back it or blank it.** Every number, date, status and team in `src/data` must come from a page you opened this session and is registered in `SOURCES` (`src/data/meta.js`). If you can't confirm it, set it to `null` and say so in your report. Never fill from memory or a search snippet.
- Facts live only in `src/data/*`. Views and the engine compute everything else. Don't hand-type statuses, ages or totals.
- Projections go in a player's `proj[]` with a `basis` string. Never present a projection as signed.
- Source disagreements → `DISCREPANCIES` with `status: "open"`. When a source settles one, set `status: "resolved"`, write the resolution and cite the settling source. Don't silently pick one.
- Run `npm run check` (0 errors) and `npm run build` before pushing.
- Bump `version` in `src/config.js` (`vX.Y.Z-YYMMDD`) on every push; add an entry to `src/data/changelog.js`; update `AS_OF`/`AS_OF_LABEL` in `meta.js` when data changes.
- Push with `git push origin main` (deploy runs on push).

## Niket's standing plan notes (don't override without asking; flag conflicts in PLAN_NOTES)
- Celebrini: C and PP1 every season; GOAT mark.
- Wennberg: A + PK1 every season he's on the roster.
- Graf: PK1. Plan has him on L2 from 26-27; currently L3 in 29-30 because Stenberg's arrival makes five top-six wings (flagged).
- Sherwood: PK2; L3 from 28-29 through 30-31.
- Misa: PP2; L2 C.
- Smith: PP1 in the plan (currently PP2 / L3 in real life — flagged).
- Dickinson: PP1 and D1 from 27-28.
- Chernyshov: PP1 from 28-29. **Never on the PK.**
- Pohlkamp: PP2 from 27-28.
- Musty: L3 RW on arrival, L2 RW after.
- Ravensbergen: G2 in 28-29 per plan (research ETA 29-30+ — flagged).
- 26-27 column = actual lineup: the most recent game-day lineup (Daily Faceoff, SJHN, Fear the Fin). PP/PK units from DFO. Later columns = plan.

## Nicknames
Cherny = Chernyshov · Mook/Muk = Mukhamadullin (traded) · Vinny = Desharnais (gone) · Polei = Pohlkamp · Cags = Cagnoni · LSW = Sahlin Wallenius · Ekky = Eklund (traded) · Asky = Askarov · Wenny = Wennberg · Musty = Quentin Musty.

## Update checklist (scheduled task)
1. Open CapWages team page, PuckPedia team page, Daily Faceoff lines, the latest game-day lineup (SJHN / Fear the Fin), and Sharks transactions (NHL.com / CBS / Pro Hockey Rumors).
2. Diff against `players.js` contracts, `plan.js` 26-27 lineup and `ROLES[2026]`, `assets.js` MOVES and PICKS, `meta.js` DEAD and PUBLISHED_2026.
3. Apply confirmed changes with sources. New signings/extensions: add a contract, remove the now-covered `proj` segment.
4. Keep future-season plan placements unless a player left the organization; if so, replace with an open slot of his position and add a PLAN_NOTE.
5. Validate, build, bump version, changelog, push. Report changes and unverified items.
