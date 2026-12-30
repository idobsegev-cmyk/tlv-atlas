# ARCHITECTURE: the Tel Aviv-Yafo urban atlas

Updated 19.12.2026. This file describes the code as it is now. For product decisions, the spec Doc ("אפיון: האטלס העירוני של תל אביב-יפו") takes precedence.

## 1. Overview

A single, static web page with no server and no runtime API calls:

```
raw/ (municipal GIS, MOT GTFS, Open Bus, canopy survey)
   │  scripts/*.py  (Python: numpy, scipy, shapely)
   ▼
out_*.json  (precomputed data, base64 typed arrays)
   │  scripts/build3.py  (concatenates web/src by web/modules.txt, embeds fonts)
   ▼
dist3/index.html        single file (~14 MB, data embedded) → Desktop
dist3_art/              index.html + app.js + *.json + fonts.css → Claude artifact
```

The rule: **data is computed in advance, and the UI only reads it.** A visual fix never reruns the pipeline. A data change reruns only the script that produces that file, then the build.

## 2. Front-end modules (web/src, in load order)

All files are concatenated into one IIFE in the order given in `web/modules.txt`. Function declarations hoist across the whole file. `const` declarations do not, so a top-level statement must only use what was defined above it. Data and tokens always load first.

| Module | Responsibility | Main exports |
|---|---|---|
| util | DOM helpers, decoding, formatting, length-weighted averages | `$ $$ dec esc clamp nice fmtMin LRI meanE shareE sumE segDistW goodName` |
| tokens | Every colour that carries meaning, and the colour ramps | `RG colRG colMin NEU colNeu MUTED LINECOL GRPC ROUTE_COLS colShade colBus NCOL TOK` |
| data | Decodes the JSON once into typed arrays and lookup tables. Read-only after load | graph `NXY E EW ES SNAMES off adj`, `HOODS P LYR` addresses `AXY ANODE APOP…`, edge indicators `ENOISE EBIKE EACT40 ETREES SH EBUSP EBL EPED ETYPE…`, `BL` (base layers), `BUSSTOPS RT DEST LOTS SIG CAN GARDENS PLACES OB CAND ROADS EROAD SLEN BIZXY BIZG` |
| graph | Spatial queries and routing | `dijkstra inRing hoodAt nearestNode nearestEdgeAt snapXY bikeAt segD` |
| model | State, categories, street components and score, modes, icons | `S CATS COMP CF SCORE computeComps computeScore scoreT colScore MODES DICON destCat PCATS DCAT PITCH` |
| map | View transform, cached scene, overlays, clustering, label engine (zoom bands `ZB`), 3D, frame loop, pan and zoom | `V sx sy wx wy flyTo fitBB bump render drawLabels PLACED ZB` |
| bus | Observed bus speeds (Open Bus), bus-lane candidates | `obOK drawBusSpeed candSection candCard laneEffect` |
| cards | Hit testing, card shell, card helpers, every entity card | `hitTest hitLabel openEntity showCard closeCard head tiles lbl stationCard stopCard destCard segmentCard…` |
| profile | Builds the profile of any street (chainage, 50 m bins, cross streets, stations); opens and closes it | `streetProfile openProfile openRoad openStreet closeRoad streetEdges streetVal roadBin roadBusBins` |
| drawer | The drawer under the map: illustration or charts | `renderDrawer drawerOpen drawerH` |
| illus | The street drawn from above, squares as insets | `illData illBody illHeight ILL_DEFS` |
| streetcard | Street card: score along the street, clickable criteria and their map overlay | `profileCard focusComp drawCompFocus nearStreet` |
| ui | Tooltips, hover and click, modes, legend, area panel, mobile sheet, map controls, point analysis | `hoverAt clickAt setMode renderPanel selectHood setOrigin` |
| search | Search over places, neighbourhoods, main roads and addresses | `pick` |
| findings | Findings below the map and the methodology note | `findings` |
| boot | First render after the fonts load; `window.__T` for testing | `boot` |

## 3. Data: schema and pipeline

All geometry is in a local projection, in metres: `x=(lon-lon0)·kx`, `y=(lat-lat0)·ky` (`CORE.proj`). Arrays are base64 of typed arrays.

| File | Produced by | Contents |
|---|---|---|
| out_core.json | process.py | Walking network: `nodes` (Float32 x,y), `edges` (Int32 pairs), `ew` length, `e_street` street id → `snames`; `pois` by category (with node and offset); addresses `a_*`; neighbourhoods `hoods` (rings); `daily`, `walk` |
| out_base.json | basemap.py | Base layers as polygons/polylines: buildings (`ex` = floors class), green, beach, city boundary, bike paths, roads, light rail lines |
| out_shade.json | shade.py | Canopy share per edge (`edge`) and per neighbourhood. Source: municipal canopy survey 2024 |
| out_extra.json | process2.py | Node/edge indicators (noise, bike, businesses within 40 m/100 m, trees, intersections `node_int`, unused for now); population per address; main roads `roads` (chainage `pos`, `bins`, `xs`, `st`, `link`); businesses `biz_xy`/`biz_g` (7 groups) |
| out_more.json | gtfs.py → out_gtfs.json, then process3.py | Destinations `dest`, GTFS summary `gtfs` (departures per edge, bus lanes), parking lots, plans/permits (cut by the spec), bike attributes |
| out_v3.json | process4.py + edge_types.py | Pedestrian streets `edge_ped`, open lots `lots`, signalised junctions `signals`, accessibility, `edge_type` (1 boulevard, 2 square, from the streets layer's `t_sug`) |
| out_routes.json | gtfs2.py | Route shapes, stops (peak/daily departures, routes per stop) |
| out_obus.json | openbus_fetch.py + openbus_proc.py | Peak observed speed per edge (`v`, `n`), early morning (`v0`, `n0`), bus-lane candidates `cand`, summaries `sum` |
| out_lbl.json | labels_prep.py | Street-name anchors, gardens, canopy crowns (circles indexed on a 250 m grid), places with categories |

Rerunning: each script reads `raw/` and writes its own `out_*.json`. Order: process.py → shade.py → process2.py → gtfs.py → process3.py → process4.py → edge_types.py → gtfs2.py → labels_prep.py → openbus_proc.py, then basemap.py independently. `out_gtfs.json` and `out_stats.json` are intermediate products that aren't embedded in the page. Open Bus: `OB_SUF/OB_H0/OB_HRS` environment variables, at most 15,000 rows per request, bbox of the city.

## 4. State (`S`, model.js)

| Group | Fields | Meaning |
|---|---|---|
| Mode | `mode` (score/walk/bike/bus/rail/shade/car/build), `comp` (active components), `future` (rail including purple and green) | What the map colours |
| Selection | `ent` {t,i} (open card), `selHood`, `prof` (open street profile), `road` (index of a main axis or -1), `dest`, `cfocus` (open criterion) | One card at a time; a new click replaces it (`showCard` resets the previous selection) |
| Hover | `hover`, `cursor` (node under the cursor in the drawer) | Highlighting only |
| View | `tilt`, `inspect` ("street inspection"), `dview` (illustration/charts, default illustration), `canopy` | Display |
| Point analysis | `origin`, `odist`, `nearest` | "What's within walking distance from here" (the spec cuts this per address) |
| Bus | `selRoutes`, `routeFocus`, `showCand`, `busSpeed`, `weekend` | Bus lens |
| Layers | `pois`, `access`, `railIso`, `carView`, `hoodLines`, `build` | Layers tab |

Card flow: `hitTest` → `openEntity` → `xxxCard` → `showCard(html, after)`. `showCard` clears stale selection (destination, routes, profile, point). `closeCard` restores the default.

## 5. Design tokens

- **CSS** (template.html `:root`): `--paper --paper-2 --ink --ink-2 --ink-3 --rule --rule-2 --accent --land --serif --sans`. Type: three UI sizes 12/14/16 and two headings 24/40 (Frank Ruhl). Spacing in multiples of 4.
- **JS** (tokens.js): the score ramp `RG` (red→green, tested for colour blindness, with a lightness difference between the ends), the neutral ramp `NEU`, line colours `LINECOL`, business groups `GRPC`, illustration colours `TOK.ill`, the bus-lane candidate colour `TOK.busLaneCand`.
- Rule: colour carries meaning only through the score ramp. Everything else is grey. A new colour enters only through tokens.js.

## 6. How to add…

**A lens or component:** (1) compute the per-edge value in Python into an `out_*.json` file, with a source; (2) decode it in data.js; (3) add an entry to `COMP` in model.js (`k`, `label`, `tip` with thresholds and source) plus a calculation in `computeComps` and text in `streetVal`; (4) a criterion detail in `focusComp` (streetcard.js) with its own map overlay in `drawCompFocus`; (5) a line in the methodology (findings.js).

**A map layer:** data in data.js → a drawing function in map.js (`drawModeOverlays` for lines, `drawModePoints` for points through `clusterDraw`) → zoom-band gating with `ZB()` → hit testing in `hitTest` → a label in `hitLabel` → a card.

**A card:** a function `xxxCard(i)` in cards.js that sets `S.ent={t,i}` and calls `showCard(head(...)+sections)`. Order: visual first, then 3–4 numbers in `tiles`, then a source in `src()`. A case in `openEntity`.

**An element in the illustration:** per-bin data in `illData` (illus.js, cached on `r._ill`), drawing in `illBody`, colours from `TOK.ill`, a legend entry in the `lg` array. Anything without data is marked schematic in the note under the illustration.

## 7. Testing checklist (before every artifact update)

1. `python3 scripts/build3.py single && python3 scripts/build3.py art`
2. Parity/regression: `python3 scripts/parity.py $PWD/dist3/index.html parity/new && python3 scripts/pixdiff.py parity/base parity/new`. Covers the default view, a neighbourhood, a street (illustration, charts, small street, open criterion), a station, a destination, bus mode, a candidate, and mobile (default, street, station). Fails on a console error or a pixel difference (>0.05%). For an intended visual change: review the diffs, then refresh the baseline (`parity/base`).
3. Spot checks for the area being worked on: qa15 (bus lanes), qa16 (clicks and card replacement), qa17/qa18 (illustration), qa19 (criteria).
4. The art variant over HTTP (`python3 -m http.server` in dist3_art): loads, `__T.OB` is present, the only 404 is favicon.
5. Update: `list_files` → check that the live sha256 of app.js matches what you hold (page edits are possible) → `publish_files` with `base_version` → copy to the Desktop.

## 8. How to start a session cheaply

1. Read the spec Doc and this file. Don't read the whole code: `grep -n "^function\|^const" web/src/<module>.js` gives the map of a module.
2. `list_files` on the artifact: compare the app.js sha256 with `dist3_art/app.js`. If they differ, pull app.js from the live version and diff before working.
3. Work in one module, build, run parity, and look at a screenshot of just the affected area.
4. Don't rerun the pipeline unless the data changes. Don't refetch Open Bus (the files are in `raw/openbus`).
5. `_archive/` holds old versions (src, src2, src3, dist, scripts, screenshots). It doesn't take part in the build.

## 9. Known gaps (at the time of writing)

- No layer for crosswalks, lane counts or carriageway width, speed limits by segment, or arcade shade. Details in the research table in the spec Doc.
- `node_int` (intersections) is in the data but not in the score.
- The spec cuts: the parking registry, construction layers, point analysis per address, and 3D outside street zoom. They're still in the code until the next feature stage.

## Lenses (added 19.12.2026)
- `scripts/lenses.py` → `out_lens.json` (shipped as `lens.json`, read in `data.js` as `LZ`). Run after `openbus_proc.py`; needs `raw/crashes/*.json` from `scripts/crashes_fetch.py`.
- Per edge, Uint8 0–100, 255 = not measured: `score` (mean of the three), `walk`, `bike`, `transit`, and the components `w_dest w_cross w_front w_shade w_noise`, `b_sep b_net b_cov b_comf`, `t_freq t_acc t_speed t_pri`. Raw measures: `dest_min` (×10), `block_m`, `act100` (×10), `major_m`, `bike_m`. Flags only: `cr_all cr_ped cr_ped_sev`. Also `edge_bike` (replaces `extra.edge_bike`: paths up to 60 m beside the road now count), `edge_wblvd` (boulevard with a path along its median), and `hoods` (lens means, best/worst walk streets, green share, residents within 300 m of a park ≥ 0.5 ha).
- `model.js`: `LENSES`, `COMP` (component, lens, weight, tip), `CF[k]` and `LS[k]` as 0–1 floats (NaN = not measured), `S.lens` (null = combined), `setLens(k)`, `compText(k,e)`. Colours are absolute (`scoreT` = clamp), not stretched across the city.
- Street card: combined pill → three lens rows → the open lens's component rows (each opens `focusComp`). Panel: the same rows with the city mean marked; neighbourhood green block when a neighbourhood is selected.
- Parity: `focus_front` now opens the walk lens first. Baseline refreshed after the lens change.
- 19.12 (approved changes): `w_wid` + `corr_m` (corridor width between building fronts, rays to `raw/buildings.geojson`), `shade_walk` (canopy over the sidewalks; the UI's `SH` now reads this instead of `shade.json`), frontage counted on local streets only when it raises the walk score, transit frequency 5 min = 100 with rail/LRT platforms from GTFS. `edge_types.py` now also sets bit 4 = footpath (שביל, טיילת, משעול). Walkable boulevard is decided per street (median path on ≥ 50% of its length).
- 19.12 interventions: `lenses.py` §10 writes `out_int.json` (shipped as `int.json`, read in `web/src/interventions.js`): `bike` (missing links between path components, greedy by joined length per metre; components judged on the path lines themselves, 10 m tolerance), `bus` (continuous lane run each bus-lane candidate creates, merged into `CAND` as `run/gain/touch`), `cross` (long blocks on main roads, ranked by residents on the smaller side × overrun), `edge_bcomp` (0 main network, 1 partial ≥2 km, 2 isolated). Bike mode draws the network by component plus numbered link badges; the walk lens shows crossing badges; `S.showCand` toggles all proposals.
- 19.12 context: `scripts/context.py` → `out_ctx.json` (shipped as `ctx.json`): the sea (frame minus land, the part touching the western edge) and neighbouring municipalities as outlines, from github.com/idoivri/israel-municipalities-polygons (2016; IoU 0.93 against the city's own boundary, so outline only, clipped to never overlap the city). Drawn first in `renderScene`, labels at priority 95. Proposals also show under the matching lens (bike links under the bike lens, bus lanes under the transit lens, crossings under the walk lens). The street drawer shows the lens scores of the 50 m stretch under the cursor (`pointLens`).
- 19.12 illustration: street trees only between the building fronts (half the corridor width), none in a median nobody can walk in, at most 1–2 per side per 50 m, drawn in a row along each kerb; a walkable boulevard gets a planted median with a walkway, and its bike path is drawn in the median when the path line runs on the centre line (`bikeOffset` side 0); destinations (`DEST`) and named places (`PLACES`) within 70 m appear as markers in the frontage on their side. `planContent(T,cx,cy,Rw,ks,thin)` draws a real-place plan (sea, green, buildings, streets, bike paths, trees, stops, signals) and is shared by the square insets and `sitePlan()` in destination, place and garden cards.
- 19.12 bike lens v2 (user's rules): a street scores high only with a path. With a path: 0.60·path + 0.15·network + 0.25·comfort, where path = quality (A road level and wide enough 1.0 · B sidewalk level, or 2016+ with no level recorded 0.7 · C older with no level recorded 0.4) × directions (both 1.0, one 0.6; two one-way lines on opposite sides = both). Without a path: min(40, street stress + 0.1·comfort); stress: quiet two-way 30, car-free/footpath 25, moderate 15, one-way 10, busy 0. Comfort = shade, frontage, green within 20 m (parks and groves), quiet. One-way streets: `k_kivun` 1/2 in the streets layer (bit 8 of `edge_type`), checked against the arrows layer 636. Outputs `b_path`, `b_street`, `b_comf`, `b_green`, `bdirs`, `bq`. UI: `binAgg(r)` gives per-50 m bike/quality/car-free/one-way from the edges, used by the illustration (old sidewalk paths drawn dashed and pale, one-way runs labelled) and the chart (new rows "ללא רכב" and "חד-סטרי").
- 19.12 "עוד 5 שנים · 2031" (spec §6א): a map state, switched in the top bar (`setFuture`), that swaps the lens arrays that change (`LST`/`LSF`, `CFT`/`CFF`) and draws what is committed. Pipeline `lenses.py` §6b–6c → `f_*` arrays in `out_lens.json` and `out_fut.json` (`fut.json`): Purple Line stations (June 2028, every 4 min) and Green Line (south of Levinsky 2028, rest 2030; 4 min assumed) as stops; committed bike paths from the city's bike programme (layer 408: under construction, or a 2026–2027 work-plan / execution year) assumed built to standard; undated plans drawn dotted, not scored; approved / under-construction housing (permits stage 1–2) → residents at 2.2 per household, an upper bound. UI module `future.js`: drawing, hit testing, the future bike card, the station card's "when" box, `futureStreet` for street cards, `futureSection` for the panel, and a change view (`S.showDelta`, kind `delta`). The planning & building mode was removed from the mode bar (code left unused).

## 2031 view: whole UI shows the future state with change arrows (Dec 19)
- `S.future` swaps LS/CF (scores), and since this change also the bike arrays every card, chart and illustration reads: `EBK/BQK/BDK` (today EBIKE/LBQ/LBDIRS, 2031 EBIKE_F/LBQ_F/LBDIRS_F). setFuture clears per-street caches (`_pl,_pl0,_agg,_ill,_rail`) and re-renders the drawer.
- `dlt(v1,v0,k,unit,dec,lowerBetter)` (util.js) returns '' outside the 2031 view, else ▲N / ▼N / = against today. Used in: street and segment pills, lens rows, component rows (v0 from CFT), panel lens rows and sub-rows, ranked streets (today's rank map R0), residents (hood pop_f; area = AREA.pop + permit units at stage 1–2 × FUT.hh), future tiles, drawer header and point chips (pointLens(r,today) caches today and current separately), hover chips.
- Light rail: lenses.py writes `FUT.rail` = [line, surface 0/1, mikta, flat xy] from the works polygons (tunnel = מנהור/מנהרה/תת"ק/מתחת; operations/depots dropped). `binRail(r)` tests each 50 m bin centre; the chart gets a "רק״ל" row (pale = tunnel), the illustration draws tracks in the median (surface) or a dashed line "במנהרה", labelled with lineDate(): Purple June 2028; Green 2028 south of Levinsky, 2030 north of it.
- New bike paths in 2031 are tagged in the illustration ("חדש · year" or "בביצוע") from binAgg().nw.
- Not changed by design: noise, shade, frontage, buses per hour, crossings: no source for 2031 values, so they stay as today (= sign).

## Strong networks and the bike zoom (Dec 19)
- scripts/networks.py → out_net.json (net.json): bike-path lines with direction/quality/year (half-metre ints) for the lane view; bike routes today and 2031; walking routes.
- Bike route: edges with a good two-way path (bq ≥ 7, bdirs 2). `links()` lets a weaker path run ≤ 200 m and a no-path run ≤ 40 m join good edges, growing only along one street. `diameters()` takes the longest path through each component (double sweep), drawn with `turny_path()` (line-graph Dijkstra with turn penalties), cut by `split_detour()` where the path is > 1.4× the straight line (walking: 2.0). Kept: ≥ 1.5 km, ≥ 80% good, ≥ 2 destinations. Stops = signalised route nodes + unsignalised main-road crossings; tier by ECF stops/km (0.4 / 1 / 1.5).
- Walking route: car-reduced edges (CARRED ≥ 50) with mean of six components ≥ 55 (walk lens, green, shade, quiet, interest, car-reduced), each smoothed ±60 m on the same street; ≥ 400 m; links ≤ 100 m.
- Each route: ordered edges, 100 m bins (score + components), signals, main-road crossings [x, y, street, signalised, junction crashes, severe, m along, pedestrian], destinations (major 300/200 m, culture 150/100 m, parks ≥ 1 ha 100 m, beaches 150 m, rail 300/250 m, commercial cross streets act100 ≥ 15).
- Client: web/src/networks.js. Bike mode: `drawBikeMap` (V.s < 0.6: edges by CF.path tiers; ≥ 0.6: each path line, two-way = two offset strokes; 2031 adds committed lines). `S.bnet` / `S.wnet` show only the routes; `netCard` is the route card (strip per 100 m, strengths, weaknesses with fly-to, destinations). 2031: bike list switches to bike_f; an open bike route card closes on the switch.
- Not available, flagged in the UI: signal timings, vehicle type in CBS crashes, employment centres, sea view, which way a one-way path runs.

## Networks as environments (Dec 19, night)
- Walking: per edge LIVE = mean(walk, interest, shade), CALM = mean(walk, green, shade, quiet, car); W2 = max. Components smoothed ±60 m on the same street. Core W2 ≥ 65; seeds = core clusters (with links: W2 ≥ 45 runs ≤ 150 m on one street, junction ≤ 40 m) with ≥ 500 m core; streets ≥ 55 within 400 m along the network join the nearest seed (multi-source Dijkstra, min_only + sources); dead-end non-core branches < 120 m pruned; kept ≥ 1 km.
- Green areas: pieces of one name within 8 m are one park (פארק המסילה is dozens of < 0.1 ha pieces); ≥ 0.2 ha. A path inside a park is car-free and green. A park within 20 m joins the network; a park ≥ 0.5 ha touching two networks merges them.
- Each walk network: edges + kind (2 core / 1 member / 0 link) + W2 per edge, streets (live/calm), parks with rings, weak links, main-road crossings where the network continues across a through main road, loops (cyclomatic number after merging junction nodes within 20 m), destinations, and `con`: the shortest walk (≤ 700 m, not through a third network) to each neighbouring network with its streets, mean/min score and weakest component.
- Bike networks: components of good path + links, ≥ 3 km; routes inside (≥ 50% of a route's edges), weak list, crossings, loops, destinations, missing links (out_int.json) that touch the network.
- Client entities: `bnet` bike route, `bnw` bike network, `wnw` walk network. The route card links back to its network.

## Tightening, the promenade, selection as a filter (Dec 19, late)
- Walking: LIVE = mean(walk, interest, shade) − bus penalty (0 at ≤ 10 buses/h peak, 30 points at ≥ 60; GTFS, smoothed). No lane layer exists; bus volume is the proxy for road dominance (King George: 76/h north of Ben Zion → out; 12/h south → core). Member threshold 60 (was 55). Street pieces within r + 12 m of an open public car park (V3.lots k = 0, r from its area as a circle) are capped at W2 40.
- Promenade (editorial, Ido 19.12): `promenade_route()` traces the three municipal path lines (Herbert Samuel Gordon→Goldman, the 2023 Goldman completion, Jaffa promenade) plus a street link to the north end of Sderot Yerushalayim; bins, signals (≤ 15 m of the line), main-road crossings (line × main-road edges) and destinations are measured along the line. The route carries `line` (drawn by `routeLine`) and `ovr` (the layer's facts shown in the card). Its edges within 20 m count as good path in the bike networks.
- Selection as a filter: `focusOf()` builds a grid of the open route/environment; POI layers (draw, hit, counts in the layers tab) keep only items within 100 m (walk) or 150 m (bike). `focGaps()` + toggle `S.nwGap`: good streets (W2 ≥ 60, outside every walking environment) or bike paths outside the network, within 400 m, in clusters ≥ 150 m, drawn orange dashed. NET.w2 carries W2 for every edge.

## Street illustration: carriageway from data (Dec 19, late)
- No open layer of lanes. Per 50 m bin: two lanes a direction where buses ≥ 30/h at peak or (off a boulevard) the corridor between buildings is ≥ 32 m, else one; majority of ±2 bins. One-way: one band. Boulevard median 22 px; light rail on the street takes the middle and leaves one lane a side. Fully closed (walk_streets סגירה מלאה, EPED 1) = paving (walkway colour) labelled "ללא רכב"; partial closure (EPED 2) = paving + shared lane, "סגירה חלקית לרכב". Freed width is sidewalk. Buses, bus-lane line/diamonds, one-way labels and crosswalks follow the actual band.
- Red Line today: net.json `red` per edge (1 street, 2 tunnel): inside the line's corridor polygon, the type of the nearest station (layer `red`: עילית/תחתית). binRail() returns it in both years; Purple/Green from the works polygons in 2031 only. The drawer's רק״ל row shows whenever the street has light rail.

## Businesses in a selected walking environment (Dec 19, late)
- Cafés/restaurants, groceries and pharmacies (cafe, food, pharmacy) shown only when: the nearest edge (≤ 40 m) belongs to the selected environment with W2 ≥ 60; no busy edge within 30 m (EBUSP/2 ≥ 30 buses/h, or a main road with W2 < 50); and, in today's view, not within 25 m of a Purple/Green works polygon (FRAIL, municipal layers; polygons cover the carriageway, address points sit 15-20 m from the centreline). Highlighted (larger dot, dark ring, reason in the hover label): within 12 m of a green polygon, on a car-free edge (EPED 1), or on a street whose quiet component is ≥ 70. Other place types keep the 100 m rule. Centre environment today: 71 regular + 38 highlighted of 550 within 100 m; Dizengoff Center, Herzl, the Shalom Tower block and north King George all out; all of Allenby out (works).

## Index decisions §18 (Dec 20) — implemented, not yet published
- lenses.py §4b: W_XING = mean(width lin(CORR,60,25), noise lin(dB,70,60), signal spacing). Signal spacing only on MAINE & ~WBLVD: union of same-street road edges through non-signal nodes (SIGSPAN), lin(400,200); walkable boulevards use the crossing-point chains (BLOCK); local streets 100; car-free/footpath crossing = 100. W_LOT = lin(share of block within r+20 m of a kind-0 lot, 0.30, 0). Walk weights dest 24, cross 9, front 14, shade 10, noise 9, wid 9, xing 15, lot 10 (×75/80, largest remainder).
- Transit: T_RAPID = lin(network distance to a GTFS rail/LRT platform, 1000, 500); 2031 adds all Purple/Green stations (all open by 2031). Weights freq 28, acc 20, speed 20, pri 12, rapid 20; where EBUSP/2 ≥ 30: freq 13, speed 35.
- combined(): nanmean of the lenses, capped at walk + WEAK_CAP where W_XING < 30 (env WEAK_CAP, default 15; current output built with 0), also for SCORE_F. lens.json: w_xing, w_lot, t_rapid, f_t_rapid, xing_sig_m, lot_pct, rapid_m, f_rapid_m, rules.
- Client: COMP gains xing/lot/rapid (CK, CFF.rapid), compText/streetVal, generic component detail; SCORE_TIP and a weak-link note in the segment and street cards; method text reads LRULES. networks.py (walking environments) still reads the old walk lens until rerun.
- scripts/lens_report.py: before/after per street + 10-point bands.

## Terms (Dec 20, per Ido)
- מקטע = a piece of street (an edge, usually < 20 m; strip bars are 50 m). All UI "קטע" forms became "מקטע" (70 tokens, prefix-aware regex), incl. "מקטע ללא שם" in networks.py / lenses.py and in out_int / out_net.
- מקטע שביל = a path, or touching paths, not connected to the rest of the network. "אין שביל" for a street piece without a path.
- חוליה חסרה only for a pathless street stretch (≤ 800 m) that connects two separate paths. The §18 "weak link" rule is shown as "מקטע שקשה לחצות"; the worst-need badge reads "הרחוק ביותר". Glossary line at the top of the method page.

## Walking connectors (Dec 20, per Ido: "a path is a street, only quieter and greener")
- edge_types.py: bit 16 = stairs or plaza (מדרגות, רחבה); FOOT (bit 4) unchanged so the lens scores do not move.
- scripts/connectors.py → out_conn.json (build key "conn"). walkonly per edge: footpath/promenade/lane, stairs/plaza, car-free (EPED 1), or
  garden on both sides (±5 m from the edge middle, kinds גן/גינה/חורשה of layer 551) or a "street" named "פארק …", in both cases not a main
  road, no bus, not one-way. 38.6 km. Gardens that connect: grouped by name within 8 m, ≥ 500 m²; touch nodes ≤ 20 m from the garden on
  the main network without the garden's own edges; best pair (two different named streets first) with straight line inside the garden
  (+22 m), ≥ 30 m apart, around ≥ through + 60 m and ≥ 1.4× (limit 2 km). 254 of 487 gardens; bike = ≥ 30 m of bike path inside (39).
- Client (networks.js): drawConnGardens under the streets (walk: all connectors; bike: the bike ones), drawWalkHalo (walk mode, green halo
  under walk-only edges), connLegend in every walk/bike legend, garden hover + card tile "קיצור הליכה" via GCONN (garden label index gi).

## Live version is another session's build (Dec 20, 23:05)
- From 1797790537 to 1797800584 another session published 8 versions ("rethink" 2–4: lens bar with sub-layers, street hierarchy,
  illustration thumbnail, route in the address, its own §18 with cap = crossing + 15). Its module sources are NOT in this workspace;
  web/src here is older than live. Do not build from web/src and publish.
- This workspace's terms + walking connectors were ported onto live 1797800584-53f5 with scripts/patch_served.py (asserted string
  edits on the built app.js / index.html / int.json / net.json, plus conn.json) → live 1797800718-9b85; Desktop copy from patched/single.html.
- Spec Doc §21 asks the other session to carry these edits into its sources before its next build.

## Water and missing parks (22 Dec 2026, live 1797936266-564d)
- `scripts/water_parks.py` adds to conn.json: `water` (municipal streams layer 504 minus the sea: Yarkon east, Yarkon+Ayalon channel,
  Yarkon lake; rings with holes, even-odd fill, TOK.sea colour), `parks` (148 land-use parcels, 514, typed public open space / park /
  open space / nature conservation, minus 551 green, beaches and streams, ≥1,500 m², kept where ≥60% is park green on Google Maps z17,
  holes excluded; 80.2 ha) and `muza` (בוסתן מוז״א: museum parcel 2752/6648 minus the convex hull of the museum buildings east of
  x=1250 buffered 10 m; 20,855 m²; 87% green on Google). Google = verification only, never geometry.
- `scripts/connectors.py` reads `out_parks_extra.json`: a parcel touching a 551 garden joins it; a standalone parcel is a garden of its
  own but makes shortcuts only if it carries a nature-site name starting "פארק" (a roadside strip on דרך נמיר produced a false one).
  MUZA is not in the connectors (gate positions unknown). Result: 267 connecting gardens (46 bike), was 254 (39).
- `scripts/patch_water_parks.py SRC DST` patches the live app.js on top of patch_served.py's edits: block before the cards header
  (BL.water, parks merged into BL.green, MUZA pushed into GARDENS), drawWater after drawConnGardens, water in the catchment mini map
  and the street illustration, MUZA card/hover, one method line. Publish only app.js + conn.json (patch mode).
- Not drawn, flagged: the lake of פארק דרום (בגין) — no municipal outline; Tel Qasile + tennis centre (parcel 2501, עתיקות);
  כיכר המדינה lawn (typed residential); the Rokach car park parcel typed שצ"פ (3.8% green).
