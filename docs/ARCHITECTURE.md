# ARCHITECTURE: the Tel Aviv-Yafo urban atlas

Adapted on 20.12.2026 from the ARCHITECTURE.md written in the claude.ai build chat (19.12.2026),
for this repo. For product decisions, the spec Doc takes precedence.

## 1. Overview

A single static page with no server and no runtime API calls.

```
raw/ (municipal GIS, MOT GTFS, Open Bus, canopy survey)      <- not in this repo yet
   │  scripts/*.py  (numpy, scipy, shapely)                   <- not in this repo yet
   ▼
data/*.json   precomputed data, base64 typed arrays           <- in the repo (from the live page)
   │  pipeline/lens_v18.py (section 18, post-processing on data/lens.json)
   ▼
web/index.html + web/app.js + web/fonts.css                   <- in the repo
street3d/src/*.js  --npm run build:3d-->  web/street3d.js      <- the street view's 3D engine, loaded on first use
   │  tools/build.mjs
   ▼
dist/   flat: index.html, app.js, street3d.js, fonts.css, *.json      -> Vercel / Claude artifact
```

`index.html` fetches the 14 JSON files, writes each into a `<script type="application/json" id="d-…">`
tag, then loads `app.js`. Rule: data is computed in advance and the UI only reads it.

## 2. Front-end (web/app.js)

`app.js` is the build output of the 15 modules listed in `web/modules.txt` in the build chat,
concatenated into one IIFE. Function declarations hoist across the whole file; `const` does not, so a
top-level statement may only use what is defined above it. Module markers in the file:

| Line (live import) | Module | Responsibility |
|---|---|---|
| 2 | util | DOM helpers, base64 decoding, formatting, length-weighted means |
| 43 | data (+ tokens, graph) | Decodes the JSON once into typed arrays; colour ramps; Dijkstra, point-in-ring |
| 170 | model | State `S`, `LENSES`, `COMP` (components, weights, tips), `CF`/`LS` (component and lens scores per edge), 2031 swap (`setFuture`) |
| 290 | map (+ bus) | View transform, cached scene, overlays, label engine, 3D, frame loop; Open Bus speeds |
| 598 | interventions | Missing bike links, bus-lane continuity, mid-block crossings, ranked by network effect |
| 989 | cards (+ profile, streetcard) | Hit testing, card shell, every entity card, street profile, clickable criteria |
| 1281 | drawer | The drawer under the map: illustration or charts |
| 1318 | illustration | The street drawn from above |
| 1581 | ui | Tooltips, hover and click, modes, legend, area panel, mobile sheet |
| 1839 | search (+ findings) | Search; findings below the map and the methods note |
| 1907 | boot | First render once fonts are ready; `window.__T` for testing |

### How the index reaches the screen

`data/lens.json` holds, per street edge (44,142 edges, Uint8 0–100, 255 = not measured):
the combined `score`, the three lenses `walk` `bike` `transit`, and every component
(`w_*` walking, `b_*` cycling, `t_*` transit), plus the 2031 versions (`f_*`). `app.js` maps each
entry of `COMP` to its array through the `CK` table in the model module, and `LSF`/`CFF` swap in the
2031 arrays. The UI never recomputes a lens: weights in `COMP` are labels for the card and the
methods note. **A weight change is a data change**: it happens in the pipeline and must be mirrored
in `COMP` (weight and tip).

### Noise and traffic (section 27, live 22.12.2026)

`noise_db` (dB on the sidewalk, 06:00-20:00), `veh` (Uint16, hundreds of vehicles a day, both directions) and
`veh_src` (2 counted on this stretch, 1 counted on the street, 0 model only, 3 no cars) replace `extra.edge_noise`
(the city's 2005-07 map), which the UI no longer reads. Noise is not in any weighted mean: `pipeline/noise_v27.py`
adds points to the walking lens (+10 to -30) and 0.75 of them to cycling, and `noisePts` in `web/app.js` mirrors it.
Crossing and the busy/medium/quiet class of a street read vehicles a day.
`pipeline/noise_model/` builds `pipeline/data/noise27.json`: counts -> `noise_counts.py`, traffic model ->
`noise_traffic.py`, emission `noise_phys.py`, propagation `noise_model.py` + `prop.c`, test `noise_test.py`, `export.py`.
It needs the raw layers of the build workspace, so it does not run from the repo alone.
It is shown once, as a box in the street overview (`noiseRow`, `COMP` entry with `lens:'street'`), not inside a lens.
Walking environments (`net.json`) use the walking score before noise points. `pipeline/proposals_v27.py` recomputes the walking
proposals (`int.json: nwalk`); the cycling ones are kept, because a rerun drops 16 contraflow openings that still need a sign.
`pipeline/buses_v28.py` (before `noise_v27.py`) moves the bus lines that had been matched to the seafront promenade to Herbert Samuel.

### Businesses per street (section 30, live 23.12.2026)

`act100` counts a business on the street of its registered address, not on the nearest segment. `pipeline/frontage_v30.py` runs after
`noise_v27.py` and writes `act100`, `w_front`, `walk`, `b_comf`, `bike`, `score`, their 2031 twins and the neighbourhood averages. The two
arrays it replaced are kept in `pipeline/data/front30.json`, which `noise_v27.py` reads so that the pair reproduces `lens.json`
(CI, `pipeline/check_lens.py`; the keys written by the OSM-lanes step of 23.12.2026, whose script is not in the repo, are left out). `v30.one` lists streets where one address holds at least half of the trade (15 or more): `oneAddress`, `F.one` and `F.row` in `web/app.js` keep the texts
from calling them shopping streets; the score does not read it. After it: `proposals_v27.py` and `flows_v29.py` (needs `raw/` and `imagecodecs`).

### Which way the traffic runs (section 31, live 23.12.2026)

`pipeline/oneway_v31.py` writes `v3.json: edge_dir` (1 along the edge, 2 against it, 3 one-way for cars and both ways for bicycles, 0 two-way or
unknown) from the city's streets layer (`k_kivun`), OSM (`lbl.json: osm.owdir`, extracted in GitHub Actions by
`.github/workflows/osm-oneway.yml` and matched by `tools/osm/match_oneway.py`) and the bus shapes of the GTFS. City and OSM agree on 203 of the 214 km both know; where they contradict each other, or only the city
has a direction and buses run against it, the value is 0 and nothing is blocked (12.3 of 242 km). It needs `raw/streets.geojson` and GTFS
`shapes.txt`, so it does not run from the repo alone. Run it after `stale_v23.py`, which rewrites `edge_type`. The scores do not read it.
In `web/app.js`: `EDIR`, `rideOut(e,n)` (may a bicycle leave node n along e), `rideWay(edges,x,y,ux,uy)` (at a place, for a heading). Read by the
junction arms of the street view (`EYE.armsOf`), the riding direction (`WSTAGE.flow`, `WALK.enter`) and the bike ways of the lists (`RANKS`).

### Ways that are not streets (section 32, live 23.12.2026)

`WAYS` (after the CONN block): `draw` under the streets, `labels`, `hit`, `card`, `mark`, `legend`, `onStreets` (white dashes on streets with a path, cycling
lens close up). Data: `pipeline/paths_v32.py` -> `conn.json: ways`. See docs/ways-v32.md for sources and for the bridges missing from the network.

### Grounds and lists (23.12.2026)

`GROUND`: 20 moving pictures behind the chapters, card heads and criteria; `pick` gives each chapter of a card its own, `rush` speeds it on a press.
`RANKS`: the tab "רשימות". `T` lists the subjects with their ends, filters and method text; `get(id,end,level,scope,n)` returns the rows; `onMap` draws
them through `ARG.show` with key `list`. Ways between destinations: `ways` (Dijkstra, a street at score 0 weighs 1.5 of one at 100; bikes by
`rideOut`). `offPaths` is the graph of bicycle paths outside the street network (the promenade, Yarkon park): they have no score, so a way that is
best made on them for a fifth of its length or more is counted in `routes(k).off` and not ranked.

### Cards and navigation (22.12.2026)

One card at a time. `showCard` is the only way to open one; `NAV` (card shell, top of the cards module) keeps the way back:
- opened from inside a card: the previous card goes on `NAV.stack` with its scroll, open detail, view and mode, and a back line shows on top;
- opened from the map, the panel or the search: the stack is cleared;
- one mark on the map at a time: opening anything releases the chosen neighbourhood (`hoodRelease`), which stays as the bottom entry of the stack
  while the open object lies inside it; choosing a neighbourhood closes the card;
- Esc closes, in order: the large drawing, the open detail, one card back, the card, the neighbourhood. The browser's back button does the same;
- × closes the card and everything under it. A mode that a card switched on (`cardMode`) goes back when it closes.
A street always opens through `openStreetAt(edge)`; `segmentCard` is only for "street check" and for the bus mode, and links to the street.
Type sizes are 12, 14, 16 and 24, 40; `onCol()` picks dark or light text on a ramp colour; bars and accents that carry no score are grey or ink.

### Names

`core.snames` holds street names in spoken order (about 750 differ from the municipal register, which writes the surname first);
`core.snames0` keeps the register's order for the search and for old `#s=` links. ״ and ׳ are used everywhere.


### Sections 30–32 (branch `story`, 22.12.2026)

One block in `web/app.js` between `/* story-modules: begin */` and `/* story-modules: end */`, just before `window.__T`:

| Module | What it does |
|---|---|
| `NARR` | The street and segment cards in words: a lead under the score, one sentence under each lens row, the crossing and noise boxes, located with "בין X ל-Y" from the cross streets. Score arithmetic moves to the hover. |
| `SEC` | The section at eye level: blocks between named cross streets (≤300 m), a model per block (measured width, storeys, trees and shops by side, bike path and side, bus lane, LRT, parking where derived or measured; lanes by the drawing's rule), `apply(model, ops)` for a fix, and the SVG. |
| `FIXES`, `FIX_TYPES`, `FIX_VIS`, `fixAdd`, `fixesFor`, `FIX` | One fix format for every producer. The pipeline lists (x-, b-, k-, nb-, nw-) are loaded on first use; `FIX.onStreet(r)` adds the catalogue (cat-) for a street from data triggers. The fix card draws before/after (`visual:"xsec"`), a plan (`"plan"`) or a producer's own drawing (`FIX_VIS[visual]`). Other producers (the gateways, `gw-`) add their block after the end marker and call `fixAdd`. |
| `WSTREET` | The street in metres, for walking it: one smooth centre line from the street's own edges (detours cut, forks replaced by the longest way through), the strips of `SEC.model` laid along it and narrowed where they would run into a wall, the real distance to the buildings on both sides, curb cuts at side streets, signals, stops, names, trees, and the lines a walker and a rider follow. `u` = metres from the centre line, right of the walking direction positive. `chunk(W,s0,s1)` returns the outlines, side streets, trees and shopfronts of a stretch. |
| `WPLAN` | One block from above (SVG) from `WSTREET`: start on the right, right-hand side on top, with the mark of where you stand and look. |
| `WSTAGE` | The eye-level view over the map area: loads `street3d.js` on first use, the controls (go / stop, walk / ride, other side, x3), and the way back. Falls back to the old section drawer when the browser has no WebGL2. |
| `WALK` | The drawer's third view, "הליכה": the street as a ribbon of blocks, the block from above (`WPLAN`; the section of `SEC` without WebGL) and what changed since the last block. Opening it goes down to the street (`WSTAGE`); moving there moves the mark and the block here. Left / right arrows step a block, up / down move, space stops, Esc closes. `leave()` runs whenever the drawer closes; `aside()` when a link in the text points at the map. |
| `STORY` | The panel's "סיפורים" tab: four guided stories whose steps set the lens, the year, the framing and the highlighted edges as they scroll into view. |

### Street view (22.12.2026)

"ללכת לאורך הרחוב" on a street card goes down to eye level. The scene is drawn from the same record as the plan in the drawer, so
nothing can stand in two places. `street3d/src/` (three.js, MIT) is bundled by `npm run build:3d` into `web/street3d.js`, which is
committed: `npm run build` only copies it, so CI needs no bundler. After a change in `street3d/src`, run `build:3d` and commit both.

| File | What |
|---|---|
| `world.js` | A 100 m stretch of street as merged meshes, built ahead of the walker and dropped behind: ground and strips, buildings to their real floors, trees at their real crowns, signals, stops, signs, parked cars |
| `life.js` | What moves: cars, buses, trams, cyclists, people. Counts from the block (vehicles a day, buses an hour, open businesses); who and where is a simulation |
| `props.js`, `geom.js`, `materials.js` | The objects, small mesh helpers, the facade / ground / leaf shaders |
| `index.js` | Camera, walking and riding, light, sky, `window.STREET3D.mount(canvas, W, WSTREET, options)` |

From data: building outlines and floors, width between fronts, bike paths, bus lanes, parking, trees and crowns, stops, signals, open
businesses, names. Estimated: the number of lanes (`SEC.model`). Drawn only as illustration: facades, lamps, cars, people. A crossing
is drawn only at a signal. There is no verified shoreline near the promenade, so the sea is not shown from it. The tooltip on
"מה אמיתי כאן" and the methods page say this to the reader; keep both in step with the code.
Speed: a slow machine first gets fewer pixels, then shadows refreshed every fourth frame. `python3 tools/ui-tests/street_walk.py dist`
walks it in a real browser (software WebGL).

### Claims, places and motion (night of 23.12.2026)

Every card is told as claims: a short list of headlines drawn as a zebra crossing, and under it one chapter per headline with a
drawing, a short paragraph and, where there is one, a fix. A press on a headline shows the claim on the map and scrolls to its chapter;
scrolling to a chapter lights its headline. One component does this for every card, `ARG`; do not add another card layout.

| Part | What it does |
|---|---|
| `ARG` | `html(key, claims)`, `bind(root)`, `show(scene)`, `live()`, `clear()`. A claim is `{k, s, w, t, p, v, src, fix, m}`: key, sign (1 good, 0 neutral, -1 bad), weight, headline, paragraph (`**bold**` and `ML` links), drawing, research note (`RSC`), fix, and the map scene as a function. `hoodClaims`, `streetClaims`, `cityClaims` choose the claims of the three levels, and put the open lens first. |
| scene | `{leg, layers:[{ed, col or by, w, ms, delay, from}], lines:[{xy, …}], flow:[{ed or xy, kind: walk, car, bus, bike, tram, gap, v}], rings, labels, bb}`. Everything else on the map is washed out. A scene belongs to the entity that was open when it was shown; opening another one ends it. |
| `ARG.V_` | The small drawings. They animate when they scroll into view, and stand still with `prefers-reduced-motion`. |
| `PCL` | The claims of everything that is not a street or a neighbourhood: station, garden, destination, gateway, network, ride, crossing, link, bus stop (`stop`), address (`point`), bus-lane proposal (`lane`), neighbourhood link (`hoodLink`). |
| three conditions | `ARG.c3`: shaded (50% of the sidewalk and up), lively (6 open businesses per 100 m and up), quiet (60 dB and down), all on the same stretch. Not part of the index. |
| `PLACE_H`, `PLACE_S` | Hand-written openings with a source, by the exact neighbourhood name and the street's display name. `{street}` or `{street|text}` becomes a link. No figures in them. The smoke test checks that every name and link exists. |
| `STORY` | Seven stories. A step has a sentence, a drawing and a scene, so the map moves with the text. |
| `STRIP_` | The living street under the title: people, bikes, buses and cars on one strip; the open lens is the row that stands out. |
| street view | `street3d/`: time of day (light, shadows, how many people are out), before / after a fix. |

| criterion detail | `focusComp(r,k)`: every criterion gives `val(e)` in its own unit and `col(v)`; the same pair paints the strip and the map. Then one sentence that says where (`NARR.where`), up to three numbers, a list only when the thing has names, and the method folded. |
| strip | `compStrip` + `bindStrip`: a street as bars of 50 m. Hover, touch or arrow keys name the place and mark it on the map, a press flies there. The same component serves the score strip of the street card. |

Words that carry a threshold, and must keep to it: "שקט" is 60 dB or less on half the street (`F.quiet`), as in the three conditions; "תנועה דלילה" is under
3,000 vehicles a day; a street noisier than its own traffic (under 1,500 a day) says the noise comes from the streets around it.
`F.bpath` is the share of a street with a bike path; `F.bike` is the cycling score. `inSt` turns "בהירקון" into "ברחוב הירקון" for every street name that opens with ה.
Proposals on the map fade to a fifth while a card is open, and leave the legend.

Colour: the red-green ramp is the only colour that says good or bad. Bus volumes, bus routes, proposals, parking and building sites are ink and
grey; a bus lane is the yellow of the line painted on the road; rail lines keep their official colours.
`LACT` is capped at 50 businesses per 100 m when it is decoded: more than that sits inside a building.

**33. The story of a walk (`STROLL`, 23 Dec 2026).** Sits after `EYE`, drives the narrator over the street view (`.w3-nar`), the noise line,
the crossing card and trips. `beats(r,dir,mode)` turns a street into sentences by place: every sentence comes from a layer already in the
atlas (businesses, stations, bus frequency, gardens, landmarks, shade, noise, bicycle paths, cars a day), and nothing is written that has no
layer: signal timing has no open data, so no sentence says how long one waits at a light. `roadOf(e)` is the width of the road at a crossing
(OSM lanes x 3.25 m where 40% of the street is tagged, otherwise `SEC.model`). `onward()` picks the next street at an end: straight on
(cosine above .75), otherwise the best lens score over 200 m, never against the traffic when riding and never back to one of the last streets
while there is another. `go({ed,from,t,to,mode,back})` walks a whole way: `order` makes a path of its edges, `legs` cuts it to streets, and
`end()` moves from one leg to the next. A turn by hand leaves the way and the bar offers to return. Buttons with `data-go` start it (lists, rides).
`WSTAGE.snap/unsnap` keeps the last picture up while the next street is built.
Tests: `tools/ui-tests/street_walk.py` (`ONLY=story`), smoke step "whole ways to walk and ride".

**34. The known places, drawn (`ART`, 23 Dec 2026).** Sits before `GROUND`. `D[key]` = `[sky tint, () => svg inside a 400x180 box with the ground at 158,
[x, y, w, h] of the crop for the small mark]`; the kit above it (`win`, `tree`, `palm`, `man`, `car`, `sea`, `boat`...) keeps all of them in one language.
`DN`, `PN`, `GN`, `SN`, `WN` tie the layers' own names (destinations, places, gardens, railway stations, bridges) to a key; a name that changes in
the data loses its picture, and the smoke step "known places have a drawing" says so. `GROUND.head` puts the picture at the head of the card
(`gl-art`, `data-art`), and the folded head (`#cbar`) shows `ART.mark(key)` beside the title. Each building was drawn after a photograph of it was
looked at; a place without a clear photograph keeps the ground of its kind, and a bridge without one is drawn by what is under it (`way(i)`:
water or road). Works of art in the squares are left out on purpose. Motion classes are `pa-*` in `index.html`, all inside the
reduced-motion query; `pa-m` and `pa-l` (things that cross the picture) are hidden without motion and in the mark, so a picture must read without them.

### 35. How one gets there, and the line of a station (23.12.2026)

- `wayto` module (after `stroll`): `WAYTO.find(o,d,mode)` is one way between two points. On foot the shortest one over streets, footbridges and
  underpasses; by bicycle the cheapest one, where a metre costs 1 on a path and up to 3.6 among more than 10,000 vehicles a day (weights set for
  the atlas, no standard behind them). A place round the corner is walked to also in bicycle mode. `fig` draws the way in a card (walk/bicycle
  switch), `scene` on the map, `rows` and `pois` open the way under a row of a list, `dist` gives the walking distances the cards use.
- `WAYTO.access(i,mode)` adds up the shortest way of every resident up to 10 minutes from a station: how many use each street, which hard roads
  they cross, where the pavement is bare, which short cut would help. A road up to 90 m from the station's point is not counted, because no
  source says on which side each entrance is. "No signal" is said only where the signals layer has none within 75 m.
- `line` module (after `places`): the station's line as a diagram and a list, on the map to both ends, and the lines planned around it.
  Red Line: GTFS, all 34 stations with minutes. Purple and green: the city's layers, only inside the city. Metro: layer 954, a line with no stations.
- `RANKS` has a station list (`stn`), worked out in slices of 24 ms.
- Data, all in `conn.json`: `pass` (`pipeline/passages_v35.py`: paths of the city plans that the street network lacks **and that are seen in the
  city's aerial photo of August 2022**; 138 candidates, 67 seen, list in `passages_seen.json`), `join` (`pipeline/joins_v35.py`: 22 places near
  stations where the street layer breaks off and the photo shows one simply walks on, `joins_seen.json`), `lines` (`pipeline/lines_v35.py`).
- None of this touches the index, `D.*` or the neighbourhood walking times. They still run on the street network without the joins.

### 41. Park and promenade footpaths from OSM (night of 23-24.12.2026)

`pipeline/paths_osm_v41.py` appends to conn.json `ways` the paths that no city layer has, from `tools/osm/paths-<date>.txt`
(workflow `osm-paths`: footway, path, pedestrian, steps, cycleway, track; sidewalks and crossings left out). An OSM way is cut into the
runs that lie away from every street (11 m, or half the street's width + 3 m) and from every city way (7 m). A run in a green area
(base green, conn parks, beach) is kept from 30 m, or shorter when both its ends meet something; outside green areas only from 40 m and
when both ends meet a street, a way or another run, so courtyard stubs drop out; steps, bridges and underpasses always. `osm` marks them
(1) so the step is idempotent; `src` names both sources. No score reads `ways`. Rerun it after any rebuild of conn.json:
`python3 -I pipeline/paths_osm_v41.py` (numpy, scipy).

## 3. Data files

All geometry is in a local projection in metres: `x=(lon-lon0)·kx`, `y=(lat-lat0)·ky` (`core.proj`).

| File | Produced by (build chat) | Contents |
|---|---|---|
| core.json | process.py | Walking network (nodes, edges, lengths, street ids → `snames`), daily-needs POIs, rail stations now/2031, addresses, neighbourhoods |
| base.json | basemap.py | Base layers: buildings, green, beach, city boundary, bike paths, roads, light rail |
| shade.json | shade.py | Canopy share per edge and per neighbourhood (canopy survey 2024) |
| extra.json | process2.py | Noise class, businesses, trees, intersections, population per address, main roads, business points |
| more.json | process3.py | Destinations, GTFS summary (departures per edge at peak ×2, bus lanes), parking, bike attributes |
| v3.json | process4.py + edge_types.py | Pedestrian streets, open parking lots, signals, accessibility, edge type bits |
| routes.json | gtfs2.py | Route shapes and stops |
| obus.json | openbus_*.py | Observed peak bus speed per edge, bus-lane candidates |
| lbl.json | labels_prep.py | Labels, gardens, canopy crowns, places |
| lens.json | lenses.py | The index (see above) |
| int.json, net.json | interventions / networks scripts | Proposals ranked by network effect; walking and cycling networks |
| fut.json | future scripts | 2031: committed bike paths, LRT stations and works, housing units |
| ctx.json | context script | Sea and neighbouring cities, context labels |
| gate.json | pipeline/flows_v29.py (in this repo) | Section 29: walking and cycling chains (רצפים), the gateways between them (מעברים) with crossings, climb profile (Copernicus GLO-30, checked against AWS Terrain Tiles), score and story, and their fixes in the shared fix-record format |

## 4. Checks before any change

1. `npm run build && npm run parity`: on `main` this must say byte-identical to the live page.
   On a branch with an intended change, it lists exactly the files you meant to change.
2. `npm run smoke`: boots the app in jsdom at 1440 and 390 px and walks default, neighbourhood,
   three streets, segment, station, destination, all lenses, 2031 on and off, and all map modes.
   Fails on any runtime error. Drawing is mocked, so it does not catch visual regressions: look at
   the default view, a neighbourhood, a street, a station, a destination and mobile in a browser.
   `ONLY='criteria' npm run smoke` runs only the steps whose name matches.
   The text steps read about 450 streets, every neighbourhood and every place, and fail on a broken number, an empty line, a street without letters,
   a bike path that is not there, or a 2031 ranking that falls.
3. Before publishing to the artifact: `list_files` on it and compare the live `app.js` sha256 with
   `tools/live-manifest.txt`. If they differ, someone edited the page: pull and diff first.

## 5. Known gaps

- The 15 source modules, the pipeline scripts and `raw/` are not in the repo (see README).
- No open layer for crosswalks, lane counts, carriageway width or speed limits. Width is estimated
  from building fronts (`corr_m`), crossing from junctions and signals.
- Building and arcade shade are not measured.

**38. The phone (`MOB`, 23 Dec 2026).** Sits just before `window.__T`; CSS "section 38" at the end of `<style>`. Only at 760 px and narrower
(`?classic` in the address turns it off); tablets keep the older phone layout of 980 px. Nothing changes on a wider screen.
- A card is told as a story over the whole screen. `src()` picks what to tell: the open card (`#card`, tab "נבחר"), the chosen neighbourhood
  (`#mbody`, tab "באזור"), a guided story (`#stbody`, tab "סיפורים") or, on a press of `.ms-cb`, what is on the screen.
- The story is built from the card the site already drew, by **copying** it: never move a node out of `#card`, because several observers put
  back what is missing (the walk button, the fixes, the illustration). Every control in a copy keeps its original in `_o`, and a press on the
  copy presses the original, so lenses, fixes, likes, feedback and links work as they do in the card.
- Slides: the opening (a known place's drawing, a place's plan, the neighbourhood's skyline, the street drawn from above, or the card's ground;
  a before/after drawing goes on top), one slide per claim of `ARG` with the claim's street scene large, and what is left of the card.
- A finger: left 60% on, right back, a swipe to the right on, down closes, up shows the claim on the map (`peek`); holding stops the clock. The
  slides move on by the length of their text (localStorage `atlas.mob.auto`). On the map the story is a bar; the hidden panel takes the bar's
  height, because `fitBB` frames what it shows above the panel.
- A guided story is a card over the map: each slide calls `STORY.step(k)`.
- The street at eye level (`html.mw3`): the masthead, panel and drawer leave; the name, distance and progress at the top, the narrator large at
  the foot, walking and riding beside "עוד" (time of day, turn round, other side, pace, what is real, the drawing).
- The home (`html.mh`): the strip under the masthead leaves, the map takes the rest of the screen and the panel waits at its lowest level.
