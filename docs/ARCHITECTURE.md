# ARCHITECTURE: the Tel Aviv-Yafo urban atlas, "כל רחוב, כל דקה"

State of 24.12.2026. For product decisions the spec Doc comes first, then `CLAUDE.md`. Section numbers (18–57) are the numbers used in commits,
in comments in the code and in the names of the pipeline scripts.

## 1. Overview

One static page. No server, and no request to anyone else while it runs: the only outside addresses are links that the reader presses.

```
city GIS, MOT GTFS, Open Bus, OSM, canopy survey      <- raw/ (sources in raw/MANIFEST.tsv); first scripts in pipeline/base/
   │  pipeline/*.py  (numpy, scipy, shapely)
   ▼
data/*.json      17 files: base64 typed arrays. The only thing the page reads
web/src/*.js     49 modules, one scope   ·   web/index.html  the page and all its CSS   ·   web/parts/  drawings set into the page
street3d/src/    the street at eye level (three.js), bundled by `npm run build:3d` into web/street3d.js
   │  tools/build.mjs
   ▼
dist/            flat: index.html, app.js, street3d.js, fonts.css, icon.svg, og.png, *.json     -> the Claude artifact, and Vercel
```

What the build does besides copying: joins `web/src/*.js` in the order of their numbers; sets `web/parts/x` where the page says `<!--part:x-->`; writes
the size of every data file into the page (for the real progress bar) and its content mark (a public copy asks for `lens.json?v=<mark>`, so a browser
may keep a file for good and never mixes two versions); and leaves out of the data the parts that only the pipeline reads (`v17_…` and the like: half of
`lens.json`). A part that the code names is never left out. `--public` (what Vercel runs)
adds `web/public/`: a page for a wrong address, icons for a home screen, robots.txt.

Rule: data is computed ahead of time and the page only reads it. A visual fix never reruns the pipeline.

## 2. The modules (web/src)

The files share one scope. Function declarations hoist across all of them, `const` does not: a line that runs at load may only use what stands in a lower
number. Add a module with a free number; the build picks it up.

| File | What it holds |
|---|---|
| 010-util, 020-data, 025-border, 027-closed, 030-model | DOM helpers and decoding; the data as typed arrays, the text of each file is dropped once parsed; what lies beyond the city line (`BORDER`); what is closed to cars already, and when (`CLOSED`); the state `S`, `LENSES`, `COMP`, icons |
| 040-map, 050-interventions, 055-flow, 060-ways | The view, the cached scene, labels, 3D tilt; proposals and networks; which way lanes run; `WAYS`, the ways that are not streets |
| `062-paths.js` | ways without cars grouped and scored like streets (`data/paths.json`, `pipeline/paths_v62.py`) |
| `063-pathmap.js` | ways without cars on the map (score colours, hit testing), good / weak / fix section of a path card with an estimated after-score (formulas of `paths_v62.py`; never written back), the city list `#c=paths.0` |
| `064-strong.js` | the strong walk, bike and transit networks and their breaks (card `#c=strong.0..2`), the connections section `showCard` appends to every place card, tap priority for what is highlighted |
| `065-strip.js` | the way from start to end under five headings (useful, safe, comfortable, interesting, meaningful), not part of any score |
| 070-cards, 080-drawer, 090-illustration | The card shell `showCard` and every entity card; the drawer under the map; the street from above, the street card |
| 100-ui, 110-search, 112-start, 120-boot | Tooltips, clicks, legend, area panel, tablet sheet; search and the methods page; what the search offers before a letter (`START`); first render and `PROTO_ROUTE`, the address |
| 130-text-links, 140-narrative, 150-section, 155-fix-words, 160-fixes | Links inside texts (`ML`); a street in words (`NARR`); a block as a model (`SEC`); what every kind of proposal changes and why (`WORDS`); one format for every proposal (`FIX`) |
| 170-walk-data, 175-street-after, 180-walk-view, 190-walk, 210-eye-level, 220-stroll | The street in metres (`WSTREET`); the same street after a proposal, and its pictures (`FIXV`); its block from above, the drawer's walk, eye level (`EYE`, `WSTAGE`), the story of a walk (`STROLL`) |
| 200-stories | The guided stories (`STORY`) |
| 230-way-to | How one gets there (`WAYTO`), who walks to a station |
| 240-flows, 245-ideas | Walking and cycling chains and the gateways between them; `IDEA`: something to try on every street and corner |
| 250-top-strip, 260-place-texts, 265-city-plans, 270-hood-profile, 280-place-art, 290-grounds | The living strip; hand-written openings with a source; what the city has announced; a neighbourhood in words; known places, drawn; moving grounds |
| 300-arguments, 310-place-cards, 315-crossings, 320-line | `ARG`, the claims of every card; claims of stations, gardens, gateways, networks (`PCL`); exact places for a crossing (`XC`); a station's line |
| 330-feedback, 340-rankings | Feedback on any text (only inside claude.ai, where it can be sent); the lists (`RANKS`) |
| 350-mobile, 360-guide, 365-versus, 370-share, 374-table, 375-how | The phone (`MOB`); the first visit (`GUIDE`); two streets side by side (`VS`); the address of a card and the button that passes it on; all streets as a CSV (`TABLE`); the methods page from anywhere |
| 376-ux | The loading state (`html.ready`), the map by keyboard, the reading place when tabs are switched, thumbs by tap on touch, drawings held still while the map moves |
| 385-scenario, 386-scenario-card | The state "עם כל ההצעות" (`SCN`): loads `scenario.json`, swaps the arrays, the ink on the map; its card, filters, and its lists in the panel, a neighbourhood and a street (`docs/scenario-v60.md`) |
| 387-scenario-here | In that state every card says first what changes in its place (`SCN.decorate` by a `MutationObserver`): changes, new links and parks that touch it, scores today and after, what they connect, for and against, an example. Cards `nlink.N` and `npark.N`, the switch of the three alternatives (`SCN.setAlt` in 385, address `&a=`), and the drawing and hit test of the new links and parks (`SCN.drawNew`; set `SCN.drawsNew` if 385 draws them itself) |
| 388-changes | The same state on the map (`CHG`): "changes in focus" (unchanged streets grey-tinted, changed ones wider with a white casing by the rise of the lens score), the growth and fade when the alternative or lens changes, the today / alternative divider (`&sw=`, `&fc=0`), the legend of what changed (km, residents), the switches and the way in on the map, the before → after headline, and `precedents.json` (copied by the build from `pipeline/data/` when it exists) |
| 390-feel | On the city card, for the balanced alternative: how it may feel in three stages. The site's own words, labelled as an estimate; numbers from `scenario.json` |
| 395-touch | What a finger picks on the map (44px target, what the screen highlights first, a neighbourhood only by its name or empty ground at city zoom). No black lines: routes and selections use `rampStroke`/`rampXY` of 040-map |
| 396-brief | Desktop: the street, neighbourhood and proposals cards in brief (ties to the city, what does not work, how to improve, what is good), the ways tab, the small search inside a card |
| 397-pathgroups | Desktop: car-free paths as a few groups by place, one card per group |
| 398-buses | Desktop: the bus network (width by buses an hour, bus lanes, gaps), its area card, and the brief stop card |
| 399-reach | Desktop: station and stop cards, where it is useful for (walk, one direct ride, hard to reach) |
| 389-areas | The city card of that state by part of the city: scores per area and alternative, reach measures, the score with and without new businesses and bus trips |
| 900-end | `window.__T`, what the tests may touch |

### How the index reaches the screen

`data/lens.json` holds, per street edge (44,142 edges, 0–100, 255 = not measured): the combined `score`, the three lenses `walk` `bike` `transit`, every
component (`w_*`, `b_*`, `t_*`) and the 2031 versions (`f_*`). `030-model.js` maps each entry of `COMP` to its array through `CK`; `LSF`/`CFF` swap in 2031.
The combined `score` is street^(1/3) x surroundings^(2/3) per edge (`urban_v58.py`; keys `u_*`), not the mean of the lenses; `URB` in 030-model mirrors its
weights and thresholds (only the 2031 transit part of the surroundings is derived in the page, from the stored `t_freq` and `t_rapid`).
The page never recomputes a lens: weights in `COMP` are labels for the card and the methods page. **A weight change is a data change**: it happens in the
pipeline and is mirrored in `COMP` (weight and tip).

### Noise and traffic (section 27, live 22.12.2026)

`noise_db` (dB on the sidewalk, 06:00-20:00), `veh` (Uint16, hundreds of vehicles a day, both directions) and
`veh_src` (2 counted on this stretch, 1 counted on the street, 0 model only, 3 no cars) replace `extra.edge_noise`
(the city's 2005-07 map), which the UI no longer reads. Noise is not in any weighted mean: `pipeline/noise_v27.py`
adds points to the walking lens (+10 to -30) and 0.75 of them to cycling, and `noisePts` in 030-model mirrors it.
Crossing and the busy/medium/quiet class of a street read vehicles a day.
`pipeline/noise_model/` builds `pipeline/data/noise27.json`: counts -> `noise_counts.py`, traffic model ->
`noise_traffic.py`, emission `noise_phys.py`, propagation `noise_model.py` + `prop.c`, test `noise_test.py`, `export.py`.
It needs the raw layers of the build workspace, so it does not run from the repo alone.
It is shown once, as a box in the street overview (`noiseRow`, `COMP` entry with `lens:'street'`), not inside a lens.
Walking environments (`net.json`) use the walking score before noise points. `pipeline/proposals_v27.py` recomputes the walking
proposals (`int.json: nwalk`); the cycling ones are kept, because a rerun drops 16 contraflow openings that still need a sign.
`pipeline/buses_v28.py` (before `noise_v27.py`) moves the bus lines that had been matched to the seafront promenade to Herbert Samuel.

**Streets of one lane, and of 30 km/h (section 57, 24.12.2026).** On streets of one lane a direction the model was too loud, and `noise_model/noise_lanes57.py` puts four things right: the speed is the
posted limit and not 28 km/h everywhere; no articulated trucks and half the light ones; the walls send noise back only by the share of the front that is really built; and a row of parked cars between the wheels
and the pavement takes off 2.8 dB (measured: Montes González et al., Environmental Research 2020). A main street counts as one lane where the sign says 30, where OSM counts one lane or where it is one-way and
narrow, and there is no bus lane and fewer than 20 buses an hour. On every other main street of 30 only the speed is put right (28 km/h, it was 40). Traffic volumes stay as they were. One-way streets at 30 km/h
go from 60.4 to 57.2 dB on average, and the city's own map gives them 57.4. `noise_v57.py` runs last, moves the noise points alone and keeps what it replaced under `v57` (`--undo` puts it back before an
earlier step is run again). Before and after: docs/REVIEW.md. After it: `proposals_v27.py`, `flows_v29.py`, `ideas_v41.py`.
`flows_v29.py` picks the gateways by the scores from before sections 55 and 57 (kept under `v54` and `v57`), so that every crossing on the way is one that was checked in the aerial photo, and describes them by
today's: on 24.12.2026 the set of 175 gateways and of their 20 proposals stayed the same, and 18 of them got a new score or a shorter weak stretch.

### Lanes, the chain, and the rounding of the weak-link rule (section 59)

`tools/osm/match_lanes.py` writes `pipeline/data/lanes.json` (lanes crossed in one go per edge, from the OSM ways of `tools/osm/crossing-*.txt`;
`pipeline/data/lanes_name.json` is the earlier name-level value, frozen, used where a street is mostly tagged but the edge is not). Where OSM shows
a single one-way carriageway and the atlas itself has no direction for the edge (two-way or unknown), the two sources contradict each other and the
edge stays unknown: crossing keeps the width of the street (10.8 km). `noise_v27.py` applies the lanes to the width term of crossing.

The chain the repo can run is one command, on its own output:

    python3 tools/osm/match_lanes.py         # only after a new OSM extract or a new network
    python3 pipeline/rebuild_lens.py         # noise_v27 -> frontage_v30 -> sidewalk_v31 -> crossing_v39 -> crosswalks_v40
                                             # -> parkline_v44 -> links_v55 -> noise_v57 -> urban_v58

`links_v55.py` reads `pipeline/data/pois_removed.json`, written by `pois_v61.py` (places in `core.json` that were not daily needs; run it after
any rebuild of `core.json`, then `rebuild_lens.py`).

and after it, in this order: `proposals_v27.py`, `flows_v29.py`, `tools/station_walks.py`, `ideas_v41.py`, `scenario_v60.py` (which reads `pipeline/data/network_proposals.json`, written by `network_v62.py` from `raw/`).
`flows_v29.py` needs `tifffile`, `imagecodecs` and `pillow`, and downloads two elevation models on its first run.
`urban_v58.py` applies the weak-link ceiling only when the old score is below the lens mean by more than 0.015: scores are stored in steps of
0.01, and at 0.005 rounding alone held 20.7 km of streets at their old score. Before and after: docs/lens-v59.md.

### Businesses per street (section 30, live 23.12.2026)

`act100` counts a business on the street of its registered address, not on the nearest segment. `pipeline/frontage_v30.py` runs after
`noise_v27.py` and writes `act100`, `w_front`, `walk`, `b_comf`, `bike`, `score`, their 2031 twins and the neighbourhood averages. The two
arrays it replaced are kept in `pipeline/data/front30.json`, which `noise_v27.py` reads so that the pair reproduces `lens.json`
(CI runs the whole chain, `pipeline/rebuild_lens.py`). `v30.one` lists streets where one address holds at least half of the trade (15 or more): `oneAddress`, `F.one` and `F.row` in 140-narrative keep the texts
from calling them shopping streets; the score does not read it. After it: `proposals_v27.py` and `flows_v29.py` (needs `raw/` and `imagecodecs`).

### What can be crossed, and where (sections 39, 40, 43, 44, 46)

- **40, `crosswalks_v40.py`**: a marked crossing counts as a place to cross. Sources: OSM, and zebras seen one by one in the city's aerial photo of August
  2022 (`tools/gis/zebra-2022-08.txt`). A crossing counts for a street only if it lies on it: up to 12 m from its line, and not over the mouth of a side street.
- **43, `crossings_v43.py`** and `XC`: 40 exact places for a new crossing. 133 stretches of 220 m and more without one were looked at in the photo;
  `crossings_seen.json` keeps the verdict and the reason for every point, also for those that were dropped. The card shows the stretch from above, the walk of today and
  what stands on each side.
- **44, `parkline_v44.py`**: Park HaMesila is a park and not a street with cars. The names are in `LINEP`.
- **46, `flows_v29.py`**: every gateway between two chains is looked up where it really crosses: a signal up to 45 m, a zebra, a bridge, the same side, or nothing
  (`gates_seen.json`). The site has no data on ramps, stairs and gates, and says nothing about them.
- **45, `links_v45.py`**: the missing bicycle links were looked at in the same photo; two left the list, and a link that is only a junction asks for a marked crossing.

### Which way the traffic runs (section 31, live 23.12.2026)

`pipeline/oneway_v31.py` writes `v3.json: edge_dir` (1 along the edge, 2 against it, 3 one-way for cars and both ways for bicycles, 0 two-way or
unknown) from the city's streets layer (`k_kivun`), OSM (`lbl.json: osm.owdir`, extracted in GitHub Actions by
`.github/workflows/osm-oneway.yml` and matched by `tools/osm/match_oneway.py`) and the bus shapes of the GTFS. City and OSM agree on 203 of the 214 km both know; where they contradict each other, or only the city
has a direction and buses run against it, the value is 0 and nothing is blocked (12.3 of 242 km). It needs `raw/streets.geojson` and GTFS
`shapes.txt`, so it does not run from the repo alone. Run it after `stale_v23.py`, which rewrites `edge_type`. The scores do not read it.
In the page: `EDIR`, `rideOut(e,n)` (may a bicycle leave node n along e), `rideWay(edges,x,y,ux,uy)` (at a place, for a heading). Read by the
junction arms of the street view (`EYE.armsOf`), the riding direction (`WSTAGE.flow`, `WALK.enter`) and the bike ways of the lists (`RANKS`).

### Lane directions (30.12.2026)

`pipeline/flow_v60.py` writes `v3.json edge_flow` (cars: 1 first node to second, 2 the other way, 3 two-way, 4 no cars, 0 not known) and `edge_bus` (bus routes of the
GTFS shapes and the city's bus lanes, by direction). Unlike `edge_dir`, it keeps "two-way" apart from "not known". In the page: `flowDir`, `dirText`, `svgArrow`,
`drawDirs` (055-flow). Arrows: the street from above, the section, the block's plan, eye level (`street3d` decals), the from-above pictures of proposals, and the map from
zoom 1.4. A lane whose direction, or whose bus lane's side, is not known carries `nodir` and gets no arrow. Contraflow bus lanes are drawn where the city's layer or two
GTFS route patterns run against a one-way street. Lane counts are still the drawing's (`laneGuess`): no `lanes:forward` / `turn:lanes` data is in the repo.

### Ways that are not streets (section 32, live 23.12.2026)

`WAYS` (after the CONN block): `draw` under the streets, `labels`, `hit`, `card`, `mark`, `legend`, `onStreets` (white dashes on streets with a path, cycling
lens close up). Data: `pipeline/paths_v32.py` -> `conn.json: ways`. See docs/ways-v32.md for sources and for the bridges missing from the network.

The city has no layer of footpaths in parks and on the shore, so `pipeline/paths_osm_v43.py` adds 1,143 of them (101 km) from OpenStreetMap
(`tools/osm/paths-<date>.txt`: footway, path, pedestrian, steps, track, without sidewalks and crossings). An OSM way is cut into the runs that lie away from every street
(11 m, or half its width and 3 m) and from every city way (7 m). In a green area a run is kept from 30 m, or shorter when both ends meet something; elsewhere from 40 m and
only when both ends meet a street, a way or another run. A run that keeps along a street is that street's own pavement and stays out. The 50 bridges and underpasses and the
53 bicycle paths that OSM adds were looked at in the aerial photo: one bridge came in, and no bicycle path. `osm: 1` marks them, so the step can be run again after any
rebuild of `conn.json`: `python3 -I pipeline/paths_osm_v43.py`. The score of a park counts them; no other score does, and the ways to stations and places do not walk on
them, because an end that stops at a fence looks the same as one that meets the street. What the 22 joins and the missing bridges would change in the walking times:
docs/links-before-after.md.

**Section 55 (24.12.2026, Ido: "להכניס").** The 22 joins and the Yehudit footbridge are now in the score too (the cards already walked over them).
`pipeline/links_v55.py`, after `parkline_v44` and before `noise_v57`: it adds them to the network of core.json and moves `dest_min`/`w_dest` (by the difference between the two networks,
since the original daily-needs script is not in the repo; this one reproduces it at r = 0.999) and `rail_m`/`t_rapid` (as lens_v18), then `walk`,
`transit`, `score` and their 2031 versions by what those add. Park HaMesila keeps section 44. Keeps what it replaced under `v54`; `--undo` puts it back,
and must run before any earlier step is run again. Before and after per street and neighbourhood: docs/links-score-v55.md.

### Names

`core.snames` holds street names in spoken order (about 750 differ from the municipal register, which writes the surname first);
`core.snames0` keeps the register's order for the search and for old `#s=` links. ״ and ׳ are used everywhere.

## 3. Cards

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

### Claims, places and motion (night of 23.12.2026)

Every card is told as claims: a short list of headlines drawn as a zebra crossing, and under it one chapter per headline with a
drawing, a short paragraph and, where there is one, a fix. In the panel a card with more than four claims opens with three; the rest are folded under "עוד N ממצאים" (`FOLD` in `ARG`). A press on a headline shows the claim on the map and scrolls to its chapter;
scrolling to a chapter lights its headline. One component does this for every card, `ARG`; do not add another card layout.

| Part | What it does |
|---|---|
| `ARG` | `html(key, claims)`, `bind(root)`, `show(scene)`, `live()`, `clear()`. A claim is `{k, s, w, t, p, v, src, fix, m}`: key, sign (1 good, 0 neutral, -1 bad), weight, headline, paragraph (`**bold**` and `ML` links), drawing, research note (`RSC`), fix, and the map scene as a function. A claim may also carry `see: {e, md}` (the block where it is truest, and whether to walk or ride there: the button "לראות את זה ברחוב"), `walk()` (the street after the change), `f` (the proposal it is) and `kick` ("הצעה"). `hoodClaims`, `streetClaims`, `cityClaims` choose the claims of the three levels, and put the open lens first. |
| scene | `{leg, layers:[{ed, col or by, w, ms, delay, from}], lines:[{xy, …}], flow:[{ed or xy, kind: walk, car, bus, bike, tram, gap, v}], rings, labels, bb}`. Everything else on the map is washed out. A scene belongs to the entity that was open when it was shown; opening another one ends it. |
| `ARG.V_` | The small drawings. They animate when they scroll into view, and stand still with `prefers-reduced-motion`. |
| `PCL` | The claims of everything that is not a street or a neighbourhood: station, garden, destination, gateway, network, ride, crossing, link, bus stop (`stop`), address (`point`), bus-lane proposal (`lane`), neighbourhood link (`hoodLink`). |
| three conditions | `ARG.c3`: shaded (50% of the sidewalk and up), lively (6 open businesses per 100 m and up), quiet (60 dB and down), all on the same stretch. Not part of the index. |
| `PLACE_H`, `PLACE_S` | Hand-written openings with a source, by the exact neighbourhood name and the street's display name. `{street}` or `{street|text}` becomes a link. No figures in them. The smoke test checks that every name and link exists. |
| `STORY` | Eight stories. A step has a sentence, a drawing and a scene, so the map moves with the text. |
| `STRIP_` | The living street under the title: people, bikes, buses and cars on one strip; the open lens is the row that stands out. |
| street view | `street3d/`: time of day (light, shadows, how many people are out), before / after a fix. |

| criterion detail | `focusComp(r,k)`: every criterion gives `val(e)` in its own unit and `col(v)`; the same pair paints the strip and the map. Then one sentence that says where (`NARR.where`), up to three numbers, a list only when the thing has names, and the method folded. |
| strip | `compStrip` + `bindStrip`: a street as bars of 50 m. Hover, touch or arrow keys name the place and mark it on the map, a press flies there. The same component serves the score strip of the street card. |

Words that carry a threshold, and must keep to it: "שקט" is 60 dB or less on half the street (`F.quiet`), as in the three conditions; "תנועה דלילה" is under
3,000 vehicles a day; a street noisier than its own traffic (under 1,500 a day) says the noise comes from the streets around it.
`F.bpath` is the share of a street with a bike path; `F.bike` is the cycling score. `inSt` turns "בהירקון" into "ברחוב הירקון" for every street name that opens with ה.
Proposals on the map fade to a fifth while a card is open, and leave the legend.

Colour: the red-green ramp is the only colour that says good or bad. Bike paths in the drawings are brick (`TOK.ill.bike`), and the bands behind the claims are paper grey, so that neither reads as a score. Stations and destinations show the score of the streets within 400 m on foot (`around()` in 070), named the surroundings' score. Bus volumes, bus routes, proposals, parking and building sites are ink and
grey; a bus lane is the yellow of the line painted on the road; rail lines keep their official colours.
`LACT` is capped at 50 businesses per 100 m when it is decoded: more than that sits inside a building.

### What the city has announced (section 48)

`CITYP` (265-city-plans) reads `fut.json: city`, written by `pipeline/plans_v48.py`: the bus lanes of 2027, the promenade, Kaplan, King Saul and Shlomo Road, each with
its stretch, its sources and what was not published. A planned street gets a claim right after its summary, and a proposal of the atlas that falls on a planned stretch
says that the city is already there. These are announcements and not layers: no score and nothing in the 2031 view reads them. A claim may carry `from: [[title, link], …]`.

### No subject twice (section 56, 24.12.2026)

A street's story has one slide per subject (`SUB`), at most four and a proposal or two; each proposal comes right after the claim it answers (`PAIR`), and a claim that has a proposal keeps its
own cure to itself. The same car count is told once (`once`, `VH`). A neighbourhood's proposal is one, the strongest, and says where it is. Every scene on the map has its own key (`leg`).
A proposal says, in this order: what changes, how it looks (today and after from the sidewalk, `FIXV`), a button that walks or rides there after the change, and why there. The words of a kind stand once, in
`WORDS` (155-fix-words); the name of a proposal is the act itself (`act`: "הוספת נת״צ במקום שורת חניה", "הורדת נתיב והרחבת המדרכה"), and that one name is its title, its label on the map and its row in a list (the key under it says only which line is the stretch that changes); the first sentence (`what`) adds the measure and the way, and does not say the name again. The card of a proposal has a claim under it only where it adds a fact (the width and the parking of a street that would open
to riders, who lives on each side of a missing crossing, how many buses stand in the queue); its rank among its kind stands with the sources. On the map the open proposal has its name beside it and a key that
says what each line is: `openFix` and `fixOverlay` (160-fixes) for the ranked lists and the catalogue, `IDEA.scene` for the ideas, `XC.scene` for a crossing.

### Two streets side by side (section 49)

`VS` (365-versus): at the end of a street's card "מול רחוב אחר" offers the street beside it and one that meets it, each time the one that differs most, or waits for a street from the
search or from the map (`arm`, `take`). The card is made of the parts every card has: two streets from above, one sentence, and claims, the largest difference first. A
measure (`M`) says how large a difference counts as one step, and what does not reach it is not said. Address: `#c=vs.<first sid × 10000 + second sid>`.

### Proposals and ideas (sections 31, 41)

Every proposal is one record: `{id, type, scale, lens, x, y, ed, title, story, effect, basis, rank, gain}`. Producers: the pipeline's lists, the catalogue by triggers
(`FIX_TYPES`), and `IDEA`, which reads `data/ideas.json` (`pipeline/ideas_v41.py`): quiet cells with the fewest filters, an idea for each of 3,085 corners in its real
shape (at a signal with two or more injured on foot: wider corners; an early green is not proposed, because the city already has it at most signals), school streets, bus streets, weekend streets, awnings, lanes that change their job, shade on the way to stations, islands that could be squares. An idea
says where it was tried, what was measured, and the limit of that measurement (`docs/RESEARCH.md`, "פתרונות"). Before and after are the street from the sidewalk
(`FIXV`, 175-street-after: the same `WSTREET` with other strips on the stretch that changes) and from above (`IDEA.top`), never a section. One proposal has one card: `FIX.lead(id)` puts the picture at its head.
`tools/station_walks.py` runs the page's own routing and writes who walks to each station (`pipeline/station_walks.json`), which `ideas_v41.py` reads: one count of
people for the station's card and for the lists.

### Grounds and lists (23.12.2026)

`GROUND`: 20 moving pictures behind the chapters, card heads and criteria; `pick` gives each chapter of a card its own, `rush` speeds it on a press.
`RANKS`: the tab "רשימות". `T` lists the subjects with their ends, filters and method text; `get(id,end,level,scope,n)` returns the rows; `onMap` draws
them through `ARG.show` with key `list`. Ways between destinations: `ways` (Dijkstra, a street at score 0 weighs 1.5 of one at 100; bikes by
`rideOut`). `offPaths` is the graph of bicycle paths outside the street network (the promenade, Yarkon park): they have no score, so a way that is
best made on them for a fifth of its length or more is counted in `routes(k).off` and not ranked.

**34. The known places, drawn (`ART`, 23 Dec 2026).** Sits before `GROUND`. `D[key]` = `[sky tint, () => svg inside a 400x180 box with the ground at 158,
[x, y, w, h] of the crop for the small mark]`; the kit above it (`win`, `tree`, `palm`, `man`, `car`, `sea`, `boat`...) keeps all of them in one language.
`DN`, `PN`, `GN`, `SN`, `WN` tie the layers' own names (destinations, places, gardens, railway stations, bridges) to a key; a name that changes in
the data loses its picture, and the smoke step "known places have a drawing" says so. `GROUND.head` puts the picture at the head of the card
(`gl-art`, `data-art`), and the folded head (`#cbar`) shows `ART.mark(key)` beside the title. Each building was drawn after a photograph of it was
looked at; a place without a clear photograph keeps the ground of its kind, and a bridge without one is drawn by what is under it (`way(i)`:
water or road). Works of art in the squares are left out on purpose. Motion classes are `pa-*` in `index.html`, all inside the
reduced-motion query; `pa-m` and `pa-l` (things that cross the picture) are hidden without motion and in the mark, so a picture must read without them.

## 4. Walking the city

### The story modules (sections 30–32)

Files 130–200:

| Module | What it does |
|---|---|
| `NARR` | The street and segment cards in words: a lead under the score, one sentence under each lens row, the crossing and noise boxes, located with "בין X ל-Y" from the cross streets. Score arithmetic moves to the hover. |
| `SEC` | The section at eye level: blocks between named cross streets (≤300 m), a model per block (measured width, storeys, trees and shops by side, bike path and side, bus lane, LRT, parking where derived or measured; lanes by the drawing's rule), `apply(model, ops)` for a fix, and the SVG. What is left of the width beyond 6 m of sidewalk on a side is not vouched for (`SEC.verge`): the drawings show it as verge, the texts give no number; the model's widths stay as they are. |
| `FIXES`, `FIX_TYPES`, `fixAdd`, `fixesFor`, `FIX` | One fix format for every producer. The pipeline lists (x-, b-, k-, nb-, nw-) are loaded on first use; `FIX.onStreet(r)` adds the catalogue (cat-) for a street from data triggers. The fix card draws before and after from above (`fromAbove`), a plan (`"plan"`) or the producer's own drawing. Other producers (gateways, ideas) call `fixAdd`. |
| `WSTREET` | The street in metres, for walking it: one smooth centre line from the street's own edges (detours cut, forks replaced by the longest way through), the strips of `SEC.model` laid along it and narrowed where they would run into a wall, the real distance to the buildings on both sides, curb cuts at side streets, signals, stops, names, trees, and the lines a walker and a rider follow. `u` = metres from the centre line, right of the walking direction positive. `chunk(W,s0,s1)` returns the outlines, side streets, trees and shopfronts of a stretch. |
| `WPLAN` | One block from above (SVG) from `WSTREET`: start on the right, right-hand side on top, with the mark of where you stand and look. |
| `WSTAGE` | The eye-level view over the map area: loads `street3d.js` on first use, the controls (go / stop, walk / ride, other side, x3), and the way back. Falls back to the old section drawer when the browser has no WebGL2. |
| `WALK` | The drawer's third view, "הליכה": the street as a ribbon of blocks, the block from above (`WPLAN`; the section of `SEC` without WebGL) and what changed since the last block. Opening it goes down to the street (`WSTAGE`); moving there moves the mark and the block here. Left / right arrows step a block, up / down move, space stops, Esc closes. `leave()` runs whenever the drawer closes; `aside()` when a link in the text points at the map. |
| `STORY` | The panel's "סיפורים" tab: guided stories whose steps set the lens, the year, the framing and the highlighted edges as they scroll into view. |

### Street view (22.12.2026)

"ללכת לאורך הרחוב" on a street card goes down to eye level. The scene is drawn from the same record as the plan in the drawer, so
nothing can stand in two places. `street3d/src/` (three.js, MIT) is bundled by `npm run build:3d` into `web/street3d.js`, which is
committed: `npm run build` only copies it, so CI needs no bundler. After a change in `street3d/src`, run `build:3d` and commit both.

| File | What |
|---|---|
| `world.js` | A 100 m stretch of street as merged meshes, built ahead of the walker and dropped behind: ground and strips, buildings to their real floors, trees at their real crowns, signals, stops, signs, parked cars |
| `things.js` | Everything that stands on the street, listed once: the scene draws from this list, and whoever moves goes around it. On a narrow sidewalk a pole is left out and a tree stands by the curb, so that a way through stays |
| `way.js`, `lines.js` | The line one walks or rides: the cheapest way through a grid of 1 m by 16 cm that touches nothing |
| `walker.js` | The one who looks: moves along the line, half a step aside for people, looks over the shoulder before leaving a path for the road |
| `crowd.js` | Who else moves, and how they keep clear: cars keep a gap, stop at red, pass a rider only where there is room, wait outside a stretch that someone crosses, and back up when nose to nose. Counts from the block (vehicles a day, buses an hour, open businesses); who and where is a simulation |
| `life.js` | Draws them |
| `props.js`, `geom.js`, `materials.js`, `sun.js` | The objects, small mesh helpers, the facade / ground / leaf shaders, the sun |
| `index.js` | Camera, light, sky, `STREET3D.mount(canvas, W, WSTREET, options)`, `still` (one picture), `sim` (a walk without a picture, for tests) |

Nobody walks or rides through anything (section 56). `STREET3D.sim` runs a whole street without drawing and reports how near the body came to every thing; run it on many streets after a
change in `street3d/src`. Buildings are drawn at their real footprints and are never moved or removed; where the drawn sidewalk does not fit, the drawing narrows. The public ground, the property line, the seafront rail, the palms, the painted crossings and the shop names come from `pub.json` (`tools/sources/fetch_walk.py` then `tools/gis/merge_public.py`), loaded on first use of the view. The low wall on the property line and the rail are illustration.
A rider is told when he is brought down to the road and why: no path, or a path that serves only those who come the other way (`RIDE_ON`, `rideAt(...).why`).

From data: building outlines and floors, width between fronts, bike paths, bus lanes, parking, trees and crowns, stops, signals, open
businesses, names. Estimated: the number of lanes (`SEC.model`). Drawn only as illustration: facades, lamps, cars, people. A crossing
is drawn only at a signal. There is no verified shoreline near the promenade, so the sea is not shown from it. The tooltip on
"מה אמיתי כאן" and the methods page say this to the reader; keep both in step with the code.
Speed: a slow machine first gets fewer pixels, then shadows refreshed every fourth frame. `python3 tools/ui-tests/street_walk.py dist`
walks it in a real browser (software WebGL).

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

## 5. The visit

**42. The first visit (`GUIDE`).** Whoever comes without a card in the address meets the door (`index.html`, `web/parts/door-*.svg`): two real streets from above and one
question. The data loads behind it. Then eight steps, hand in hand: what the colours say; two streets to choose between, seen from the sidewalk; why one works; a walk in both, live; the other street changing under one's feet; how much of the city has it (shade, life and quiet light up on the map one after the other, then all three); a street of
one's own; and what else is here. Without WebGL the walk is skipped and the drawings from above are used. It can be left at any moment, and the "סיור" button brings it back. `localStorage atlas.door` remembers that it was seen.

**47. An address for every card.** `PROTO_ROUTE` (120-boot) writes and reads it:

| Address | Opens |
|---|---|
| `#s=<street>&e=<edge>` | a street; an edge that no longer belongs to that name is ignored |
| `#h=<neighbourhood>` | a neighbourhood |
| `#o=<x>,<y>&n=<name>` | an address (metres from the centre of the projection) |
| `#st=<story>` | a story |
| `#c=<kind>.<index>&n=<title>` | any other card; if the lists were rebuilt and the title no longer fits, nothing opens |
| `&l=walk` `bike` `transit`, `&y=2031` or `&y=all` | the lens, and the year or the state with every proposal, on top of any of these |

A new card is a new step back; a change of lens or year only corrects the address, and so does going back. The title of the page follows the card. `SHARE` puts a button in
the head of every card on a public copy (the phone's share sheet, or the clipboard); inside claude.ai the page's address is not the card's, so there is no button.
`HOW` opens the methods page from the colour key, from the sources of a card and from a story: any button with `data-how`. The page is written by
`method()` (110-search) and ordered by its `ORDER`: the score first, then the cards, then the data. Each component of `COMP` is a row with its weight, which opens to its `tip`:
the goal and the source, the same words as on hover.

**The back button (`BACK`, 120-boot, 24.12.2026).** What lies over the page (the map or the street of a phone's story, the methods page, the large drawing, each step of the tour, the street on a wide screen) is
a step in the history: `BACK.open(close, off)` adds it, `BACK.shut(step, then)` takes it back when the layer closes by itself. One listener serves all of it, because on `window` listeners run in the order they
were added and none can stop an earlier one: with a listener for each, going back from the street on a phone left the site. Test: `tools/ui-tests/back_button.py`.

**50. Where to begin (`START`, 112-start).** The search field, before a letter is typed: the street under one's feet (the device's location, only on a public copy, kept
nowhere), a good street and a weak one drawn by lot (150 m and more, 75 and up or 35 and down, none twice before all the others), and the last three cards that were open
(`localStorage atlas.last`). `PROTO_ROUTE` tells it of every card.

**54. The search forgives (`find`, 110-search).** What was typed is read as it was meant: letters of a keyboard left in English (`inHeb`: shzbdu; is דיזנגוף), a word before the name
(רחוב, שכונת, תחנת), another name of a street (`AKA`), one name in two spellings (`th`: נווה and נוה, כיכר and ככר), a house number that does not exist (the street itself). `findIn` looks in streets,
neighbourhoods, stations, places, gardens (`spots`: the largest part of each name, 1,000 sqm and up), the central bus station and addresses; houses come last unless a number was typed. When nothing has
the letters, `nearly` offers up to five names that are one or two letters away, marked "אולי הכוונה".

**52. The table (`TABLE`, 374-table).** All streets as a CSV: name, neighbourhood, length, the scores today and in 2031, shade, noise, vehicles, businesses and buses. At the head of the
methods page, on a public copy only.

**53. What is already closed to cars, and when (`CLOSED`, 027-closed, night of 23.12.2026).** `EPED` says that a block is closed all day (1) or in part (2). The city's layer 659 (walking
streets; `tools/gis/walk-streets-2026-12-24.json`) also has the hours on the sign and the year: `pipeline/closures_v53.py` writes each of its 33 rules as one sentence by hand, and stops on a rule it
does not know, so a new one never reaches the page as the layer words it. Result: `conn.json closed`. A street of which 40 m are closed gets a claim right after its summary, always. A street closed
for the works of a line (Allenby, Arlozorov) says so, because its score sees a street without cars and not the fences. `FIX` does not propose "רחוב בלי רכב" there or where only residents enter, and
where a street is closed in part it proposes to keep it closed all day. The index is unchanged.

**51. The edges of what the site knows (night of 23.12.2026).**
- **The city line (`BORDER`, 025-border).** Streets, shops and clinics end at the border, so a sentence about "the nearest" may be wrong near it. `BORDER.of(edges, walk)` gives the
  station beyond the line that may be nearer than `walk` metres on foot (air line x 1.25), `over(edges, walk)` the neighbouring city that is nearer than a missing need, and
  `hood(h)` the outside station within 900 m of a neighbourhood. The stations: the Red Line's from GTFS (`conn.json lines.red`), and Bnei Brak - Ramat HaHayal of Israel
  Railways. The cards say so in words and give the air line only. The index does not count them; `VS` leaves such a row out.
- **Lanes (`osmLanes`, `twoLanes`, `laneState`, `laneGuess`, 020-data).** Known where OSM tags at least 40% of a street. A proposal that takes a lane (`road_diet`, `bus_paint`) is
  made only where two lanes a direction are tagged on 60% of it, for 150 m and more, in a street 18 m wide or wider: 24 proposals of one lane less, where a rule of
  thumb had made 528.
  A bus-lane proposal says whether there are two lanes, one, or no data. `laneGuess` is for drawings only.
- **The sea** (`ctx.json sea`, `pipeline/coast_v51.py`): the municipality's own coast line (layer 627, tools/gis/coast-2026-12-24.txt). Until then the blue began at the municipal
  boundary, which runs in the water 400 m off the beach. It is painted after the city and its beaches.

**38. The phone (`MOB`, rebuilt 24.12.2026).** CSS "section 38" at the end of `<style>`. Only at 760 px and narrower; tablets (up to 980 px) have the panel as a
sheet under the map. Nothing changes on a wider screen.
- A card is told as a story over the whole screen. `src()` picks what to tell: the open card (`#card`), the chosen neighbourhood (`#mbody`) or a guided story (`#stbody`).
- The story is built from the card the site already drew, by **copying** it: never move a node out of `#card`, because several observers put back what is missing. Every control in a
  copy keeps its original in `_o`, and a press on the copy presses the original. A picture drawn at eye level is drawn for each copy by itself (`FIXV`, WeakSets and not attributes).
- **One bar at the foot, always the same (`.mn`)**: הקודם · מפה | הסבר | ברחוב · הבא. The three in the middle are three looks at the same slide: `view('map')` shows the claim on the map with
  its key (`.ms-lg`), `view('words')` the slide, `view('street')` goes down to the place the claim is about (`ARG` `see`), or to the street after the change (`walk`). Before and next work in all three.
- Nothing moves by itself, and a tap on the words does nothing: people read at their own pace. A swipe to the side turns a slide, a swipe down closes.
- The phone's back button goes up one step: map or street → words → out of the card (`dive`, `rise`, and `BACK`, see section 47).
- On the map every slide shows what it is about: a claim its scene, any other slide the card's own subject (`ownScene`). Sources alone are no slide, they close the last one.
- A proposal's slide opens with its picture, today and after, and says what changes before it says why.
- The street at eye level (`html.mw3`): the masthead, panel and drawer leave; the name and × at the top, the narrator at the foot, the rest behind "…".
- During the tour `MOB` steps aside (`touring()`).

## 6. Data files

All geometry is in a local projection in metres: `x=(lon-lon0)·kx`, `y=(lat-lat0)·ky` (`core.proj`).

| File | Contents |
|---|---|
| core.json | Walking network (nodes, edges, lengths, street ids → `snames`), daily needs, rail stations now and in 2031, addresses, neighbourhoods |
| base.json, ctx.json, lbl.json | Buildings, green, beach, boundary; sea and neighbouring cities; labels, gardens, tree crowns, places, OSM matches |
| lens.json | The index (see above), with what each step of the pipeline replaced, so that a step can be run again |
| extra.json, more.json, v3.json | Population per address, main roads, businesses; destinations, GTFS per edge, parking, bicycle attributes; pedestrian streets, signals, accessibility, one-way |
| routes.json, obus.json | Bus routes and stops; measured bus speeds and bus-lane candidates |
| int.json, net.json, gate.json | Proposals by network effect; walking and cycling networks; chains and gateways |
| conn.json | Ways that are not streets, short cuts, joins, whole lines of the light rail |
| fut.json, shade.json | 2031, and what the city has announced; canopy per edge and neighbourhood |
| ideas.json | Section 41 |
| scenario.json | Section 60: an estimate of the city with every proposal carried out (`scenario_v60.py`, contract in `docs/scenario-v60.md`). Copied to `dist/` but not preloaded; fetched when its state is first entered |
| pub.json | Street view only, loaded on first use: parcels of public ground, seafront public space and promenade, sea-edge lines for the rail, palms (tree survey), painted crossings, ground-floor business names. City GIS; no index uses it |

**Order of the index:** lens_v18 → bike_v19 → streets_v20 → width_v22 → stale_v23 → noise_v24 → noise_v27 → frontage_v30 → sidewalk_v31 → crossing_v39 → crosswalks_v40 → parkline_v44 → links_v55 → noise_v57 → urban_v58.
CI reruns it from noise_v27 on and compares `lens.json` byte for byte. After it: crossings_v43, flows_v29, ideas_v41.
To rerun the crossing data: `noise_v57.py --undo` → `links_v55.py --undo` → `parkline_v44.py --undo` → `tools/osm/match_crosswalks.py` → `crosswalks_v40.py` → `parkline_v44.py` → `links_v55.py` → `noise_v57.py` → `crossings_v43.py` → `flows_v29.py` → `ideas_v41.py`,
and before anything ships a before/after table (`compare_lens.py`).

## 7. Checks before any change

1. `npm run build && npm run parity`: on `main` this must say byte-identical to the live page. On a branch it lists exactly the files you meant to change.
2. `npm run smoke`: boots the page in jsdom at 1440 and 390 px and walks every kind of card, all lenses, 2031, the lists, the stories, the tour. It reads the texts of
   about 450 streets, every neighbourhood and every place, and fails on a broken number, an empty line, a street without letters, a crossing said to have no light where there
   is one. Drawing is mocked: it catches crashes and wrong words, not a wrong look. `ONLY='criteria' WIDTH=1440 npm run smoke` runs a part.
3. `python3 tools/ui-tests/click_paths.py dist` presses its way through the site in Chrome (desktop and tablet); `street_walk.py dist` walks a street at eye level; `back_button.py dist` goes back
   through every layer, on a phone and on a wide screen.
4. Look at it: the default view, a neighbourhood, a street, a station, a destination, at 1440, on a 13.6" laptop and at 390.
5. The date in the footer of `web/index.html` is the date of the release.
6. Before saving to the artifact: `list_files` on it, and compare with `tools/live-manifest.txt`. If they differ, someone edited the page: bring that in first.

## 8. Known gaps

- `raw/` and the first scripts are in the repo since 30.12.2026 (`pipeline/base/README.md`); the GTFS is in the release `gtfs-2026-12-18`. The OSM-lanes step of 23.12 is still not in it. The per-edge lanes of section 59 have their own step (`tools/osm/match_lanes.py`, `pipeline/rebuild_lens.py`).
- No open data on: car speeds, the pavement's surface, ramps and stairs, street parking places, signal timing, the entrances of stations. The page says so under "מה לא נכלל".
- Width is estimated from building fronts (`corr_m`); lanes are known only where OSM has them. Shade of buildings is not measured.
- The aerial photo is of August 2022: a crossing painted since then, and not yet in OSM, is missing.
- Nothing beyond the city line is counted: stations, shops, schools and clinics of the neighbouring cities (section 51). Whether the index should count the stations is Ido's to decide.
