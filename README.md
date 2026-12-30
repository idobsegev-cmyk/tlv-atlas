# tlv-atlas: "כל רחוב, כל דקה"

An atlas of the streets of Tel Aviv-Yafo. Every street in the city gets a score against fixed standards, from the side of whoever walks, rides or
takes the bus along it: what works, what does not, where exactly, and what could make it better. One static page in Hebrew, for a computer and for a phone.

- **Site:** https://tlv-atlas.vercel.app
- **Working copy:** the Claude artifact (private). Feedback buttons appear only there.
- **Product spec:** the Claude Doc "אפיון: האטלס העירוני של תל אביב-יפו" (https://claude.ai/artifact/KyqjWcRT2RtufCXK5k4Bgt). It wins over this repo on any
  product question.

## Layout

```
web/        the page: index.html (all the CSS too), src/ (49 modules, joined by the build), parts/, fonts.css, street3d.js (built from street3d/)
data/       17 precomputed files, base64 typed arrays: the only thing the page reads
pipeline/   Python that writes data/. One script per section of the spec, each says what it needs and what it changes
street3d/   the street at eye level (three.js)
tools/      build, comparison with the artifact, smoke test, browser tests, extracts from OSM and from the city's aerial photo
docs/       ARCHITECTURE.md (how it works), RESEARCH.md (what each claim rests on), REVIEW.md (the review of 24.12.2026), profile-taste.md (how texts are written)
CLAUDE.md   standing rules for any Claude Code session on this repo
```

## Commands

```bash
npm install                     # jsdom, for the smoke test only
npm run build                   # web/ + data/ -> dist/
python3 -m http.server -d dist 8000                       # look at it
npm run smoke                   # boots the page headless at 1440 and 390 px and walks every state (about 15 minutes; ONLY='regex' WIDTH=390 for a part)
python3 tools/ui-tests/click_paths.py dist                # presses its way through the site in Chrome
npm run parity                  # is dist/ byte-identical to the artifact? (tools/live-manifest.txt)
python3 pipeline/compare_lens.py BEFORE.json AFTER.json   # before/after table of an index change
```

Python: `python3 -m pip install -r requirements.txt`; the crossing, gateway and idea scripts also need scipy and shapely. `requirements-geo.txt` is the planned geo
stack (docs/STACK.md), not needed yet.

## Working on it

1. Read `CLAUDE.md`, then `docs/ARCHITECTURE.md`. Work on a branch.
2. Before a change, map what can break. After it: build, smoke, and a look in a browser at 1440 and at 390.
3. An index change comes with a before/after table before anything ships.
4. A number that cannot be checked stays out of the page and is listed for Ido.

## Deploy

`vercel.json` builds with `node tools/build.mjs` and serves `dist/`. The data files carry their content mark in the address (`lens.json?v=…`) and are kept by the browser
for good; everything else is asked for again on every visit.

## The raw files

`raw/` holds the municipal GIS layers, Open Bus extracts, crash records and traffic counts (`raw/MANIFEST.tsv`: source, date, size and sha256 of every file), and `pipeline/base/` the first
scripts that turned them into `data/`. Two sources are too big for git: `python3 raw/fetch_all.py` brings the tree canopy from the city, and the GTFS of 18.12.2026
from the release `gtfs-2026-12-18` of this repo. The base run gives 7 of the 17 data files byte for byte; the rest were changed by later steps (`pipeline/base/README.md`). So `data/*.json` is still the
source of truth, and index work is done as steps on top of it (`pipeline/`, in the order that `docs/ARCHITECTURE.md` lists).

## Sources and licences

City of Tel Aviv-Yafo open GIS, Ministry of Transport (GTFS, counts), Central Bureau of Statistics, Open Bus (The Public Knowledge Workshop), © OpenStreetMap
contributors (ODbL). three.js is MIT. The scores and the proposals are the atlas's own, not the municipality's.
