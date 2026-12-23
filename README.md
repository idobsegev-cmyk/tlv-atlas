# tlv-atlas: למי שייך הרחוב

The Tel Aviv-Yafo urban atlas. Every street segment in the city is scored against fixed standards
through three lenses (walking, cycling, public transport), with a combined score, a "2031" view of
approved and under-construction plans, and street, neighbourhood and station cards.

The product spec is the Claude Doc "אפיון: האטלס העירוני של תל אביב-יפו"
(https://claude.ai/artifact/KyqjWcRT2RtufCXK5k4Bgt). It wins over this repo on any product question.

## Layout

```
web/        the UI: index.html, app.js (one bundled IIFE), fonts.css, street3d.js (built from street3d/)
data/       precomputed data the UI reads (14 JSON files, base64 typed arrays)
pipeline/   Python that writes data/ (see "What is and isn't here")
tools/      build, byte parity against the live page, headless smoke test
docs/       ARCHITECTURE.md, RESEARCH.md, STACK.md (planned libraries)
.claude/    design and data skills from Anthropic's public repos (.claude/skills/VENDORED.md)
.github/    CI on every push and PR: build, smoke, parity, pipeline reproducibility
CLAUDE.md   standing rules for any Claude Code session on this repo
```

Data is computed ahead of time and the UI only reads it. A visual fix never reruns the pipeline.

## Commands

```bash
npm install          # jsdom, for the smoke test only
npm run build        # web/ + data/ -> dist/ (flat, as the page serves it)
npm run parity       # dist/ byte-identical to the live artifact? (tools/live-manifest.txt)
npm run smoke        # boots the app headless at 1440 and 390 px and walks every state
python3 pipeline/lens_v18.py   # section 18 index, rewrites data/lens.json from the v17_* baseline keys
python3 pipeline/compare_lens.py BEFORE.json AFTER.json   # before/after table and deciles
```

Local preview: `npm run build && python3 -m http.server -d dist 8000`.

Python: `python3 -m pip install -r requirements.txt` (numpy) is all `pipeline/` needs today.
`requirements-geo.txt` is the planned geo stack (docs/STACK.md), not needed yet.

## Starting a Claude Code session here

1. Open the session on this repo. Claude Code loads `CLAUDE.md` and the skills in `.claude/skills/`
   by itself; nothing to install.
2. First message: say which part you are working on (a lens, a card, the illustration, the index,
   mobile) and paste the relevant section of the spec Doc if the change rests on it.
3. Work on a branch, never on `main`. Before the change, Claude maps what can break; after it,
   `npm run check` and the pipeline check in `CLAUDE.md` must pass, and a browser look at
   1440 and 390 px.
4. For design work ask for `/frontend-design` before building and `/design-critique` or
   `/accessibility-review` on a screenshot after. For index or data changes ask for
   `/validate-data` and a before/after table (`pipeline/compare_lens.py`).
5. Open a pull request; CI runs the same checks. Merge and publish only after you have looked.

## Deploy

`vercel.json` builds with `node tools/build.mjs` and serves `dist/`. Nothing is deployed yet:
Vercel is not connected, and the live version is still the Claude artifact.

## What is and isn't here

The import was taken from the live artifact, version `1797715477-aa22`, on 20.12.2026 (commit 1367b97).
Section 18 went live as artifact version `1797790537-8198` and section 19 (street hierarchy, one lens bar, address state, card illustration) as `1797791814-f74c`, and 19א (crossing row, "what would fix it") as `1797792217-51fd`, and the lens layers (old modes inside their lens, no driver comfort) as `1797792615-14a5`, and 19ב (street names, buses per direction, quiet-street bike rule 55/40/55 via `pipeline/bike_v19.py`, visible 2031 toggle on mobile) as `1797793252-8cd5`, and section 20 (curb parking, contraflow riding, neighbourhood connections) as `1797799176-f214` and its scoring (space, ease, need, need counted double) as `1797800265-7fb6`, and the 2031 bike legend (dated vs undated lines from layer 408) as `1797800584-53f5`, and the east-west aerial readings with runs cut where a street turns two-way as `1797801057-e369` (int.json and lens.json only; it sits on `1797800718-9b85`, whose other files another session publishes and records), and the contraflow aerial readings for the Old North and Neve Tzedek (rounds 1-2, `docs/contraflow-30km.md`) as `1797806609-29f9` (int.json and lens.json only, over `1797806521-2503`) and round 3 as `1797807061-2f58` (same two files, over `1797806766-7036`) and round 4 as `1797807374-dd70` (same two files, over `1797807215-1240`) and round 5 as `1797807643-b8ad` (same two files, over `1797807556-b067`), and the walking-connection check (residents only, no bus routes) as `1797807858-0f3a` (int.json only, over `1797807648-1eee`), and the Florentin contraflow pilot as `1797808203-b09d` (int.json and lens.json, over `1797808120-f856`), and the walking fix that names a nearby main road as the noise source as `1797808366-66a0` (app.js and int.json, over `1797808203-b09d`), all on 20.12.2026; `tools/live-manifest.txt`
holds its sha256 for every file, so `npm run parity` on `main` must pass.

Not here, because they only existed in the working folder of the claude.ai build chat
("תל אביב ברגל: מרחקים לצרכים") and were never saved as files:

- `web/src/*.js` and `web/modules.txt`: the 15 source modules. `web/app.js` is their concatenation,
  and the module boundaries are still marked by a `/* name: ... */` comment at the top of each one.
- `scripts/*.py`: the original pipeline (process.py … lenses.py, gtfs2.py, openbus_*.py, build3.py,
  parity.py, pixdiff.py) and `raw/` (municipal GIS layers, MOT GTFS, Open Bus extracts, canopy survey 2024).

Until those are recovered, `data/*.json` is the source of truth for the data, and new index work is
done as a post-processing step on top of it (`pipeline/lens_v18.py`).
