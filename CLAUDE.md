# CLAUDE.md: tlv-atlas ("למי שייך הרחוב")

Read this, then `docs/ARCHITECTURE.md`, before touching anything. Work in one module at a time.

## What this is

A data-journalism atlas of Tel Aviv-Yafo, not a dashboard. It judges every street, neighbourhood and
the whole city by one question: whom does this space serve, and whom does it delay or endanger:
people on foot, on bikes and on public transport, against the private car. Main path, which every
screen serves: search or click a street or neighbourhood → see a score → understand why → see what
would fix it → share.

**New focus (approved by Ido in the doc, 31.12.2026):** https://claude.ai/artifact/FfEUEqncCr1r97GpkMK9n9 comes before the spec Doc where they differ.

**Order of authority:** the spec Doc
(https://claude.ai/artifact/KyqjWcRT2RtufCXK5k4Bgt, "אפיון: האטלס העירוני של תל אביב-יפו") >
this file > `.claude/skills/`. The urban index (section 58) has its own Doc:
https://claude.ai/artifact/C5DryE66oy9rCsozWP88xJ. Both open only for Ido's claude.ai account; if you
cannot read them, ask him to paste the section you need rather than guessing. Judge every change against the spec, not against the last message.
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
- The app is `web/src/*.js`: modules that share one scope, joined by `tools/build.mjs` in the order of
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

## Deploy and publishing

- `main` is live. Vercel builds every push to `main` (`node tools/build.mjs --public`, `vercel.json`) and
  serves https://tlv-atlas.vercel.app. There is no staging: a merge is a release.
- The Claude page (https://claude.ai/artifact/LonxTEQAhgUnMQFBtg6WUm) is published separately from
  `dist/`, then `tools/live-manifest.txt` is refreshed in a commit of its own ("Manifest: live …").
  Parity on `main` compares against that manifest.
- Feedback: `api/feedback.js` (Vercel function) keeps notes in the project's Blob store.
  `GET /api/feedback?key=…` reads them; the key is the encrypted `FEEDBACK_KEY` env var in the Vercel
  project. Never print or commit it. Older notes live in the Claude page's own database.
- Work on a branch, open a draft PR, attach before/after screenshots at 1440 and 390 px. **Ask Ido
  before every merge to `main` and every publish of the Claude page**, unless he has said otherwise
  for that round. A one-off "publish it all tonight" ends the next time he writes.
- One writer at a time. Several Claude sessions have pushed to this repo; before merging, fetch and
  rebase on `main`, and never force-push `main`.

## Ido's decisions (keep unless he changes them)

- Weak-link cap: crossing + 15. Crossing threshold 30. Begin south stays as it is (21.12).
- OSM is approved as a community source, always labelled "community" (21.12). No official curb-parking
  layer exists in TLV open data.
- Noise model: weight 0.3 in walk and bike comfort, full weight in crossing. Quiet-street bike cap +15,
  to 80, including measured contraflow one-ways.
- Neighbourhood connections: three axes, space / ease / need, need weighted double; shown as an added
  layer inside "חוליות חסרות", not merged into the existing ranking.
- Urban index (section 58, 25.12): score = street^(1/3) × surroundings^(2/3), capped at surroundings
  + 15; surroundings = 5 to 10 minutes on foot; offices count half. A quiet street is good only if the
  streets around it meet people's needs; a purposeless area or a dead end into a hard road caps it.
  25 to 30 for Tochnit Lamed / Tzukei Aviv is right.
- Proposals: set in their network, never argued from car capacity, numbers with meaning and a map
  mark, a neighbourhood's lead fix answers its biggest problem.
- Park score is hidden (`PARK_HIDE` in `web/src/270-hood-profile.js`, 25.12) until it is reworked;
  splitting Park HaYarkon into parts goes with that rework.
- The site is open to anyone with the URL (22.12). Supabase for feedback is parked. No daily
  feedback-check routine.
- No photos in the card head, the scroll icon or the phone story: illustrations (23.12). The
  sculptures layer stays; sculptures are not redrawn as icons (copyrighted works).
- Terms: "חוליה" only for a connecting piece; "מקטע" for a short street piece, "מקטע שביל" for a
  disconnected path. For someone not driving, a path is a street, only quieter and greener.

## Writing on the site (his rules, 22 to 23.12)

- Write freely from the data. His examples and structures are illustrations, not templates.
- A phrase that names a specific change, problem or advantage is a link that shows it on the map.
- Any feature may hide anything on the map that adds load; nothing has to be always on.
- A card opens with a short overview that makes people want to read on, not dry numbers. Numbers go
  lower, one short paragraph per topic: what the number means and what could move it.
- Fixes: a wide range, from a fence, a piece of bike path or a moved bus stop to a lane removal,
  a bus lane, a reroute or a speed limit, each drawn persuasively, only where the data supports it.
  Fences, bus reroutes and speeds need a source.
- Far fewer tree suggestions: shade may be named in the main paragraph, never single trees.
- Parks, gardens and tourist sites: a few words on what the place is, where, and how it ties to the
  streets around it; only what is unique, good or bad.
- Short, sectioned, pleasant texts, with illustrations in headings. Neighbourhood texts too.
- Gender-neutral where possible (הולכי רגל, not הולך רגל); where gender can't be avoided, alternate.

## The first pipeline (`pipeline/base/`, `raw/`)

Since 30.12 the repo holds the scripts that turned the raw layers into the first `out_*.json`
(`pipeline/base/`, order and inputs in its README), the raw layers under 50 MB (`raw/`, every file
with its source and sha256 in `raw/MANIFEST.tsv`), the saved results (`raw/out/`) and the values that
were once set by hand (`raw/hand/patches.json`: reproduced, not explained).

```
python3 -m pip install -r pipeline/base/requirements.txt
python3 raw/fetch_all.py              # the tree canopy (60 MB); reports the GTFS
python3 pipeline/base/run_all.py      # raw/ -> build/base/out_*.json, compared with raw/out/ and data/
python3 pipeline/base/served.py       # the steps of 22.12 on top, compared with data/
```

CI `base-repro` runs exactly this on a clean runner. What it showed on 30.12:
- All 20 steps run. Without the GTFS, `gtfs` and `gtfs2` take their saved results from `raw/out/`.
- Equal to `data/` byte for byte: base, shade, core, extra, more, obus, routes. `net` differs only in
  the order of weak links of equal length (`networks.py` walks a Python set, line 771).
- conn, lbl, fut, ctx equal `data/` as of commit c1d3baa (22.12); later scripts in `pipeline/` added keys.
- lens and int come out with the same content as `raw/out/` but not the same bytes; v3 and int differ
  from `data/` because later steps in `pipeline/` changed them.
- `ideas_v41.py` and `flows_v29.py` rebuild `data/ideas.json` and `data/gate.json` byte for byte from
  `data/` (gate downloads two elevation models).

Still missing, so not every `data/` file can be rebuilt from `raw/` in one run:
- **The OSM-lanes step of 23.12** (writes `w_xing`, `walk`, `score`, `f_score`, `hoods` and `v27.lanes` in
  `lens.json`). Its input is `tools/osm/lanes-2026-12-22.txt`; the script was never saved.
- **The GTFS of 18.12.2026** (154,736,738 bytes). The ministry has replaced it; only the build workspace
  had a copy. Without it `gtfs`, `gtfs2` and `pipeline/lines_v35.py` cannot rerun.
- **One chain from `out_*.json` to today's `data/`.** Every later step is a script in `pipeline/`
  (order in `docs/ARCHITECTURE.md`) and the lens chain v27 to v58 is checked in `check`, but nobody has
  yet run all of them in a row from the base outputs.
- The tree canopy is a live municipal layer. It still matched the manifest on 30.12; when it drifts,
  shade and everything after it will drift too.

## Layout

```
web/        index.html (the page and its CSS), src/ (the modules), parts/, fonts.css, street3d.js (built from street3d/)
data/       17 precomputed JSON files (base64 typed arrays), the UI's only input
raw/        the raw layers (MANIFEST.tsv, fetch_all.py), raw/out/ saved first results, raw/hand/ hand values
pipeline/   Python that writes data/, one script per section; pipeline/base/ the first scripts, from raw/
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

Added 1.1.2027 (instruction files only, no hooks; see `.claude/skills/VENDORED.md`):
- `ponytail`, `ponytail-review`: when a change grows, or to review a diff for code that need not exist. Conflicts: it asks for the
  smallest version of a vague request and ends replies with its own line. Ido's rule is complete work and his reply style.
- `unslop`: before shipping a restyled screen, to catch generic AI looks. Where it and `frontend-design` differ, the spec's atlas look wins.
- `egm*`: to have a spec or a plan reviewed by a reader with no context. Where a skill says `${CLAUDE_PLUGIN_ROOT}`, read `.claude`.
  Costs subagents: only when Ido asks.
- `graphify`: to map who reads what across the modules. Installs a package on first use; without a Gemini key the session itself reads
  the documents.
- `superpowers-*`: debugging a fault, checking before saying "done", writing a long plan.

They are generic. Where they conflict with the spec or this file, the spec and this file win.
The `~~design tool` / `~~project tracker` sections in them do not apply here (see `.claude/CONNECTORS.md`).

## Working with Ido

Reply in Hebrew, candid, no openers or closing summaries. Contradict a weak idea and say why, with
a concrete alternative. Ask 1 to 3 short questions when critical information is missing.
