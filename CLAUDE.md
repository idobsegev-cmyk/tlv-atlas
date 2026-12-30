# CLAUDE.md: tlv-atlas ("למי שייך הרחוב")

Read this, then `docs/ARCHITECTURE.md`, before touching anything. Work in one module at a time.

## What this is

A data-journalism atlas of Tel Aviv-Yafo, not a dashboard. It judges every street, neighbourhood and
the whole city by one question: whom does this space serve, and whom does it delay or endanger:
people on foot, on bikes and on public transport, against the private car. Main path, which every
screen serves: search or click a street or neighbourhood → see a score → understand why → see what
would fix it → share.

**Order of authority:** the spec Doc
(https://claude.ai/artifact/KyqjWcRT2RtufCXK5k4Bgt, "אפיון: האטלס העירוני של תל אביב-יפו") >
this file > `.claude/skills/`. Judge every change against the spec, not against the last message.
Sections 13, 16 and 18 hold the approved index (thresholds, weights, sources); 6א is the 2031 mode.

## Product rules (spec sections 7, 8, 10, 15)

- Hierarchy city → neighbourhood → street → point. Each level shows only what belongs to it.
- One card template at every level: combined score, three lens rows (walk, bike, transit), and a
  click on a row opens that lens in full. One legend, one drawer, a bottom sheet on mobile, number
  tiles with a hover explanation. **Every new screen is built from these parts.** No new card types.
- Clicking another object swaps the card without closing first. Back / Esc goes up one level and
  keeps the zoom. State lives in the URL: every card, lens and the year have an address (`PROTO_ROUTE`,
  table in `docs/ARCHITECTURE.md`, section 5). A new kind of card needs nothing: `#c=<kind>.<index>` covers it.
- Opening a lens dims the rest of the map. Hover explains every clickable thing and every number.
  Street-segment data on hover only in "street check" mode.
- Quiet default: coloured streets, neighbourhood names, blue sea, the Ramat Gan / Givatayim outline.
  Zoom-based decluttering like Google Maps: neighbourhood names first, destinations as icons,
  street names and detail only when close.
- **Colour carries one meaning:** the continuous red → green score ramp, with a lightness difference
  between its ends for colour-blind readers. Everything else is grey. This ramp is the heart of the
  atlas; do not add a second meaning-bearing hue.
- The street illustration (cross-section from above) is the signature. Squares, destinations and
  neighbourhoods are drawn in the same language; boulevards as boulevards, with the central path.
- Two heading sizes and three UI sizes only. Lots of white space. The look of a printed atlas.
- Severing roads (Levi Eshkol, Namir, Begin) get no layer or highlight of their own: they show up
  through the weak-link rule and the colour.
- Every number in real units with its source on hover. A "how we calculated" page lists every
  component, threshold, weight and source. **Only verified official data.** Anything that cannot be
  verified stays out and is listed for Ido separately.
- Out of scope: per-address isochrones, the parking registry (parking only counts as street space
  taken), 3D outside street zoom.

## UI and copy

- Hebrew, RTL. All UI text addresses both genders: neutral phrasing where it reads well, otherwise
  slash forms (e.g. "בחר/י רחוב").
- Clean, editorial, minimal, clear hierarchy. No "AI template" look: no purple or gradient washes,
  no card clutter, no undismissable popups, no long text blocks.
- Desktop first, full mobile version. Check at 1440 px and 390 px (also 13.6" laptop width).
- The `frontend-design` skill flags "broadsheet layout with hairline rules" as a generated-design
  tell. Here the printed-atlas look is pinned by the spec, so it stands, as that skill itself allows.
  Spend boldness only on the street colour and the illustration.

## Engineering rules (spec sections 11, 14)

- Data pipeline and UI are separate. `data/*.json` is computed ahead of time; the UI only reads it.
  A visual fix never reruns the pipeline. A weight change is a data change: it happens in `pipeline/`
  and must be mirrored in `COMP` (weight and tip) in `web/src/030-model.js`.
- New component: compute in Python with a named source → decode in the `data` module → entry in
  `COMP` → detail in `focusComp` → a row on the methods page.
- The app is `web/src/*.js`: 49 modules that share one scope, joined by `tools/build.mjs` in the order of
  their numbers into `dist/app.js` (table in `docs/ARCHITECTURE.md`). `const` does not hoist: a top-level
  statement may only use what is defined in a lower number.
- **Before any change, map what can break** (which modules read the arrays or state you touch) and
  handle it up front. Write complete code: no TODOs, no stubs, nothing left for Ido to finish.
- After the change: `npm run check` (build + parity + smoke), and the pipeline commands of the step
  "Pipeline reproduces data/lens.json" in `.github/workflows/check.yml` must pass unless you meant to
  change the index (`lens_v18.py` alone stops on today's `data/lens.json`). Then look in a browser at default, a neighbourhood, a street, a station, a
  destination and mobile. Smoke mocks the canvas, so it catches crashes, not visual regressions.
- Parity on `main` must pass: `dist/` is byte-identical to the live artifact
  (`tools/live-manifest.txt`). On a branch, parity lists exactly the files you meant to change.
  Refresh the manifest only after the new version is published.
- Index changes: give Ido a before/after table (`pipeline/compare_lens.py`) before anything ships.
- Never publish to the live artifact, deploy, or merge to `main` without Ido's go-ahead.
- Batch feedback: collect remarks and send them in one round, not one at a time.

## Layout

```
web/        index.html (the page and its CSS), src/ (the modules), parts/, fonts.css, street3d.js (built from street3d/)
data/       17 precomputed JSON files (base64 typed arrays), the UI's only input
pipeline/   Python that writes data/, one script per section; needs numpy, some need scipy and shapely
tools/      build.mjs, parity.mjs + live-manifest.txt, smoke.mjs (jsdom), ui-tests/ (Chrome), station_walks.py, osm/, gis/
docs/       ARCHITECTURE.md (modules, data files, checks), RESEARCH.md, REVIEW.md, profile-taste.md, STACK.md
.claude/    skills vendored from Anthropic's public repos (see .claude/skills/VENDORED.md)
.github/    CI: build, parity, smoke, pipeline reproducibility
```

## Skills in this repo

- `frontend-design`: before designing or restyling any screen.
- `design-critique`: review a screenshot or screen against hierarchy, usability, consistency.
- `design-system`: audit tokens and components against the one-component-set rule.
- `accessibility-review`: contrast, keyboard, focus, touch targets (WCAG 2.1 AA).
- `validate-data`: QA any index or data change before showing results.

They are generic. Where they conflict with the spec or this file, the spec and this file win.
The `~~design tool` / `~~project tracker` sections in them do not apply here (see `.claude/CONNECTORS.md`).

## Working with Ido

Reply in Hebrew, candid, no openers or closing summaries. Contradict a weak idea and say why, with
a concrete alternative. Ask 1 to 3 short questions when critical information is missing.
