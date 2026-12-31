# תרחיש "העיר עם כל ההצעות" (section 60)

`data/scenario.json` is an **estimate** of the city with every proposal the atlas makes carried out. It is never mixed into `lens.json`, and the
city's announced plans (`fut.json`, the metro, the rail) are not part of it. There is no 2031 version of it.

## How it is made

```
node tools/build.mjs
CHROME=$(which google-chrome) python3 tools/scenario_inventory.py     # needs playwright; writes pipeline/data/scenario_inventory.json
python3 pipeline/scenario_v60.py                                      # needs numpy, scipy; writes data/scenario.json
```

The inventory is read from the built page itself (`fixesFor`, `FIX.onStreet` for every named street, `IDEA.corner` for every junction), so the
ids are the site's. Run it again when the catalogue changes (`web/src/155`, `160`, `245`, `315`, `int.json`, `ideas.json`); run the scenario
again after any change of `lens.json`. CI checks the second step byte for byte, not the first (it needs a browser).

The score is computed by the pipeline's own rules on the changed attributes, and applied as the difference from today (as `links_v55` and
`noise_v57` do). The combined score then goes through `urban_v58.py`. An unchanged state gives today exactly (asserted in the script).

## Today against the three alternatives

Expected values (see "Expected and potential"); "potential" rows are everything at full.

| | today | careful | balanced | ideal |
|---|---|---|---|---|
| Combined | 55.0 | 58.2 | 62.6 | 64.2 |
| Combined, potential |  | 58.2 | 63.0 | 65.4 |
| Walk | 71.7 | 78.5 | 79.4 | 80.0 |
| Walk, potential |  | 78.6 | 79.6 | 80.6 |
| Bike | 46.9 | 54.3 | 65.3 | 66.5 |
| Bike, potential |  | 54.3 | 65.3 | 66.5 |
| Transit | 70.5 | 71.5 | 72.4 | 72.8 |
| Transit, potential |  | 71.5 | 72.4 | 72.8 |
| Combined, none of the three uncertain parts |  | 58.1 | 62.1 | 63.0 |
| Km below 30, combined | 71.1 | 41.7 | 16.1 | 10.2 |
| Km below 30, walk | 21.3 | 3.7 | 1.3 | 1.1 |
| Km below 30, bike | 191.9 | 149.3 | 23.6 | 23.5 |
| Km below 30, transit | 49.4 | 49.2 | 47.8 | 46.7 |
| Arterials and main streets with a bike path, km of 298 | 128.4 | 153.0 | 281.2 | 281.2 |
| Lane-km taken from cars | 0 | 133.5 | 184.8 | 268.4 |
| Parking spaces removed (estimate) | 0 | 13120 | 43710 | 86950 |
| Km closed to private cars | 0 | 0.0 | 0.0 | 35.1 |
| Km left to buses | 0 | 0.0 | 0.0 | 21.5 |
| % a station in 15 min, low-stress cycling, city | 46.7 | 84.1 | 85.2 | 88.6 |
| % a station in 15 min, low-stress cycling, north | 21.4 | 63.0 | 65.1 | 73.4 |
| % on the main low-stress cycling network, city | 52.3 | 97.8 | 98.5 | 98.5 |
| % on the main low-stress cycling network, north | 35.0 | 96.8 | 98.0 | 98.0 |
| % a station in 15 min walk, city | 32.6 | 32.6 | 33.7 | 33.7 |
| % a station in 15 min walk, north | 14.5 | 14.5 | 14.6 | 14.6 |
| % the same with planned lines, city | 82.8 | 82.8 | 84.7 | 84.7 |
| % the same with planned lines, north | 68.8 | 68.8 | 72.0 | 72.0 |
| % a large park or the sea in 15 min walk, city | 64.2 | 64.2 | 68.1 | 68.1 |
| % a large park or the sea in 15 min walk, north | 55.0 | 55.0 | 60.5 | 60.5 |
| Score, north | 45.3 | 48.9 | 54.4 | 56.2 |
| Score, north, potential |  | 48.9 | 55.2 | 58.1 |
| Score, centre | 66.2 | 69.0 | 72.7 | 73.4 |
| Score, centre, potential |  | 69.0 | 72.8 | 73.7 |
| Score, south | 57.5 | 60.7 | 64.6 | 66.4 |
| Score, south, potential |  | 60.8 | 64.9 | 67.5 |
| Score, jaffa | 63.6 | 66.0 | 69.4 | 71.2 |
| Score, jaffa, potential |  | 66.1 | 69.4 | 72.1 |

The transit score and the walk to destinations move least: what limits them is land use, bus frequency (the operator) and where rail runs.

## Data contract (first version)

The build copies the file to `dist/scenario.json` but does **not** preload it (`lazy` in `tools/build.mjs`): fetch it when the view is first
opened. It is about 4.7 MB.

```
{
  v: 1, estimate: true,
  base_lens_md5: md5 of the lens.json it was computed from,
  edges_n: 44142,
  city: {
    scores: { score: [today, after], walk: [..], bike: [..], transit: [..] },      // 0-100, one decimal
    km_share_0_30_50_70: [ [4 numbers today], [4 numbers after] ],                 // percent of street length
    km_changed_score: number,  km_physical: number
  },
  hoods: [ null | { score, walk, bike, transit, surr, street } ],                  // same index and order as lens.hoods; 0-100, after
  categories: { <cat>: { label (Hebrew), n, scored, km } },
  rules: { <name>: English sentence },                                             // the assumptions; also below
  changes: [ Change ],
  edges: { <key>: base64 }                                                         // the whole after-state, 44,142 entries each
}

Change = {
  id:     the site's id (FIX ids: "cat-…", "id-…", "gw-…", "nb-…", "nw-…", "b-N", "k-N", "x-N", "cn-…"),
  type:   the site's type (pedestrian, trees, bus_lane, …; "signal_sync" for the gw-pair ones),
  cat:    one of the categories above (the filter),
  title, what:  Hebrew, as the site says them, plain text,
  street: name,  hood: neighbourhood index (as lens.hoods) or null,
  x, y:   the point of the proposal, map coordinates as core.json,
  len:    metres of its edges,
  ed:     base64 Int32 array of edge indices (empty for two crossings that are not on the street network),
  eff:    null | { score, walk, bike, transit, city },
  why:    only when eff is null: a Hebrew sentence saying why,
  dropped: number of its edges taken by other proposals (absent if none),
  by:      up to three ids that took them
  note:    a Hebrew sentence when a bus lane counts only outside a bus gate (absent otherwise),
  bus_street: 1 for a closure left out because buses run there (absent otherwise); it is not drawn as a closed street
}
```

`eff` is what the change does **alone** on today's city: `score`, `walk`, `bike`, `transit` in points (0-100), length-weighted over its edges;
`city` in points of the city's combined score (four decimals, small). Effects do not add up to the city total, because proposals overlap.
A change with `dropped` has its `eff` computed on the edges it kept.

### `edges`

Same encoding as the arrays in `lens.json` (and the `f_` keys): each value belongs to the edge of the same index. Every array is complete, so
swap it in whole; an edge that does not change holds today's value.

| keys | type | meaning |
|---|---|---|
| `score`, `walk`, `bike`, `transit`, `u_street`, `u_surr`, `w_cross`, `w_xing`, `w_shade`, `w_sw`, `w_wid`, `w_lot`, `w_noise`, `b_path`, `b_net`, `b_comf`, `b_street`, `t_pri` | Uint8 | 0-100; 255 = not measured |
| `noise_db` | Uint8 | dB(A), 0 = none |
| `veh` | Uint16 | vehicles a day / 100 |
| `veh_src`, `bdirs`, `bq`, `edge_bike`, `bclass` | Uint8 | as in `lens.json` |
| `shade_walk` | Uint8 | percent |
| `sw_dm` | Uint8 | sidewalk width, decimetres; 254 and up are codes |
| `block_m` | Uint16 | metres between crossings |
| `edge_ped` | Uint8 | 1 = closed to cars (today's array is in `v3.json`) |
| `lanes_xing` | Uint8 | lanes x 10; 0 = unknown |

For the swap, follow `setFuture` in `web/src/030-model.js`: keep the arrays of today, and on the scenario view put these into `LS` / `CF` and
their siblings, then `wipe()`. A closed street has `w_cross`, `w_xing`, `w_wid` = 255 (as Park HaMesila today). Turn the 2031 switch off and
disable it while the scenario is on. Texts and drawings that read other data (lanes from `lbl.json`, the street illustration) still show today:
say on the screen that the view is an estimate, and keep the drawings labelled as today or as the single proposal.

## Rules and assumptions

| rule | |
|---|---|
| Street closed to cars | replaces every car-related change on the same edges; frontages stay |
| Closure of a street that buses run on | not applied, not counted, takes nothing from others: rerouting the lines was not examined (5 proposals) |
| Bus gate and bus lane on the same edges | the gate supersedes the lane; outside the gate the lane applies (13 overlapping pairs) |
| One lane a direction | bus lane, then bike path or lane, then lane removal for the sidewalk |
| Parking rows (`lens.park`, unknown = 2) | bus lane, bike, sidewalk |
| Same kind twice on an edge | changes it once |
| Bus lane | only the priority component (`pri`); a faster bus is not assumed |
| Bike path | road level, both ways, 100; joins the best network it touches; `+1.0 m` to the sidewalk when moved off it |
| Lane removal | two lanes (unknown = 4); sidewalks +3.25 m each when no path is built |
| Calming | 2 dB quieter; posted speed 30 |
| Sidewalk in place of parking | +1.1 m on the narrower side |
| Frontage along a lot | `w_lot` = 100 |
| Floor | no proposal lowers a street's combined score; closing a street never lowers its walking lens |
| Unchanged | residents, businesses, places, transit service, surroundings; a new crossing on a hard road changes reach |

No effect, with the reason in `why`: corners (signal timing and corner geometry are not in the index), part-time closures, fabric shade, modal
filters (no traffic model), squares, stops, signal coordination, shared "bike streets".

## What this estimate does not know

- Traffic does not move to other streets: a closed or narrowed road makes no neighbour busier. This flatters the closures and lane removals.
- Volumes, speeds and lane counts after a change are assumptions, not a transport model. Nothing here was checked for engineering feasibility.
- The site's catalogue decides where to propose from name-level lane data (`lbl.json` `osm.lanes`); the index reads the per-edge lanes of
  section 59. Where the two disagree a proposal can be made for a street whose index does not see that many lanes.
- 3,085 of the 5,288 proposals are corners and have no effect, so "all the proposals" moves the score far less than their number suggests.

## In the app (385-scenario, 386-scenario-card)

A third state of the top switch, `היום / 2031 / עם כל ההצעות` (`S.scen`, address `&y=all`). It is separate from 2031 and never combined with it:
entering it turns 2031 off, a press on 2031 or "היום" leaves it, and the stories and the site tour leave it too. Back and Esc leave it as they
leave any other step (Esc: card, then neighbourhood, then the state).

- `scenario.json` is fetched when the state is first entered. `SCN.on` swaps its arrays into `LS`, `CF` and their siblings; `LST` and `CFT` stay
  today's, so the arrows of 2031 show the change. `YK()` (0 today, 1 2031, 2 scenario) keys every cache of a computed thing.
- The catalogue of proposals and every "today / after" drawing are computed inside `SCN.today`, on today's data: ids stay those of today, and a
  drawing shows one proposal. The large drawing under the map is of today's street. A proposal's card is drawn the same way.
- No "מה הפתרון" and no claim button in this state: what they would offer is already in the numbers. No direction arrows on a street that the
  state closes to cars.
- With every kind shown, a press on a chip shows that kind alone; further presses add and remove; "להציג הכול" brings all back.
- In a street card, a proposal whose effect is already in the numbers is not offered again. Changes of one street with the same title are told
  apart in the lists by their stretch.
- The map is today's map with the after-state arrays in it, per lens (`385-scenario.js`): nothing in ink and no legend of its own. Car-free streets and bus lanes are swapped into `WALKONLY` and `EBL`, new or upgraded bike paths are drawn as lanes close up, the lens's proposal layers are off, a chosen stretch is lit in its score colours, and pointing at an addition says it does not exist yet. `new_links` and `new_parks` are drawn like existing paths and parks. `SCN.setAlt('careful'|'balanced'|'ideal')` makes the map and the numbers follow an alternative. Filters change the list and the counts. Scores always include all changes; none is computed for a subset.
- Filters change the map's ink, the list and the counts. Scores always include all changes; none is computed for a subset.

Trees and shade are no longer a category of the scenario (the owner's decision): shade is named on street cards only.

## Contract v2: three alternatives and the new network proposals (section 62)

`v` is 2. Every v1 field stays and describes the **balanced** alternative (the default), so a v1 reader still works. `trees_shade` is gone.

```
alternatives: {
  careful | balanced | ideal: {
    label: "זהירה" | "מאוזנת" | "אידיאלית", about: Hebrew sentence,
    city: same shape as the top-level city, plus residents_improved, residents_total (score of the residents' streets up by 0.5 point or more),
    takes: { lane_km, parking_spaces, closed_km, bus_only_km },           // taken from private cars
    execution: { paint, curb, build },                                    // number of proposals by level of work
    hoods: as the top-level hoods,
    change_ids: [..], link_ids: [..], park_ids: [..],                     // what is in this alternative
    edges: { key: base64 }                                                // careful and ideal: only the arrays that differ from the top-level
  }                                                                       // edges; merge over them. balanced has no edges of its own
}
new_links: [ {
  id, kind: "walk" | "bike",           // "bike" = shared walking and cycling path
  bridge: null | "ayalon" | "yarkon" | "rail",   // a bridge: show "דורש בנייה"
  pts: [[x, y], ...],                  // map coordinates as core.json; not an edge of the network, draw it
  len, x, y, title, what, hood, alts: [..], exec: "paint" | "curb" | "build", cat: "new_path" | "new_bridge",
  eff: { score, walk, bike, transit, city },     // points, alone on today's city; score/walk on the streets it moves
  connects: { from, to, completes },   // Hebrew
  net, checks, ownership, example } ]
new_parks: [ {
  id, polygon: [[x, y], ...], area_m2, links: [new_links ids], on: "lot" | "open",
  x, y, len: 0, title, what, hood, alts, exec, cat: "new_park", parking_spaces, eff, net, checks, ownership, example } ]
changes[]: as before, plus alts: [..], exec, ownership (absent on streets), and net.
  New bus corridors have cat "bus_corridor", new bike routes to employment areas cat "new_bike" (both on existing edges, `ed`).

net = { joins: Hebrew sentence,            // what network or area it connects
        pros: [Hebrew], cons: [Hebrew],    // gender-neutral
        by: "walk" | "bike" | "bus",
        before?: { residents, jobs_m2 }, after?: { residents, jobs_m2 } }   // reachable in 15 minutes (walk 1.2 km, bike 3.75 km);
                                                                            // jobs_m2 = registered business floor area, a proxy for jobs
checks = { passed: [Hebrew], unknown: [Hebrew] }
ownership = Hebrew string; "הבעלות לא אומתה" wherever the land is not a road, an existing public garden or a municipal lot
examples: { key: { text: Hebrew, url, title } }      // `example` above is a key into it; only sources that were opened and read
categories: + new_path, new_bridge, new_park, new_bike, bus_corridor; each has label, n, scored, km
```

### Added to the contract after the first version

```
alternatives.*.shop_ids: [new_shops ids]
alternatives.*.frequency: { saving_assumed, more_trips, source }        // what the frequency part of the score assumes
alternatives.*.city.physical: { scores, km_colour_changed }             // without new businesses and without more bus trips
alternatives.*.city.score_with_new_paths                                // new paths counted as streets; not the headline score
alternatives.*.city.km_colour_changed, balanced.city.km_colour_from_careful, ideal.city.km_colour_from_balanced
alternatives.*.city.arterials: { arterial_km, with_path_km: [today, after], without: [{reason, km}],
                                 red_km: {score,walk,bike,transit: [today, after]}, arterial_bike_red_km: [today, after] }
alternatives.*.city.connectivity, connectivity_today: { all|north|centre|south|jaffa: {
    bike15_rail, bike15_park, bike15_centre, walk15_rail, walk15_park, walk15_centre,   // % of residents
    low_stress_main_network,                                                            // % in the largest low-stress cycling network
    detour } }                                                                          // walk distance / straight line
alternatives.*.city.bridges: { area: n }
new_links[].street (+ street_ideal): the figures of a street card for the new way: score, walk, bike, u_*, w_dest, residents_400m,
    businesses_400m, public_places_400m, walk_min, bike_min, car_free, not_measured
new_shops[]: { id "nv-shop-*" | "nv-centre-*" | "nv-bs-*", cat "new_shops" | "new_centre" | "bike_share", x, y, title, what, why,
    hood, alts, exec, site, net, checks, ownership, connections }      // points
changes[], new_links[], new_parks[], new_shops[] .connections: [ { kind: rail|park|bike|bus, to, dist_m, verdict: strength|fair|weakness,
    x, y, note? } ]                                                    // how it connects to what is around it, for the card and the map
areas: { rule, summary: {north|centre|south|jaffa: {label, today, careful, balanced, ideal}}, hoods: [ {name, area, today, ..., limits} | null ] }
principles: [ {title, examples: [keys]} ]            unmeasured: [ {id, title, text} ]    // listed, never scored
```

### Rules of the network step (`pipeline/network_v62.py`)

It needs shapely and the raw layers, so it is not run in CI; its output, `pipeline/data/network_proposals.json`, is committed and
`scenario_v60.py` reads it (numpy and scipy only). `--streets-only` keeps the links and parks and redoes the rest.

- New paths and parks: public land only (road parcels, existing gardens, municipal surface lots, and open parcels a plan designates
  for public use, marked "הבעלות לא אומתה"); never through a building or private land; nothing demolished.
- Ownership, underground utilities, levels, operator and market decisions are not verified. There is no traffic model.
- New paths may partly exist on the ground and be missing from the atlas's network.
- Bus frequency: the saving in running time (15%, ideal 25%, Kaplan bus lane) is turned into more trips with the same fleet. The operator
  decides whether to run them; `city.physical` is the score without this and without new businesses.

### Expected and potential (the owner's decision)

Every score and map colour of an alternative is the EXPECTED value. Works the city builds or paints count in full. Three parts also depend on
others and are weighted by constants in `scenario_v60.py` (`LIKELY`), the site's own judgement, not a measurement: new businesses, terraces and
centres 0.5; extra bus trips 0.6; shade from new planting 0.5. `city.potential` (and `areas.summary.*.potential`) has everything at full;
`city.physical` has none of the three. The index formula and weights are unchanged. The weights are applied to the inputs of the index.

`connectivity.*.walk15_rail_planned` / `bike15_rail_planned`: the same with the rail lines already planned (core.pois.rail_future). North of the
Yarkon the walk to a station today is out of reach of any path (30.8% of residents live within 1,200 m in a straight line of one); the planned
lines, not this scenario, are what change it. Their dates are not verified here.

Centres: the first 60% by value (low-scoring streets counted more) and every one on a surface parking lot are in balanced, all in ideal.

### Closed streets

Closed only as short stretches at focal points (businesses, institutions, centres), never whole corridors; access for homes and loading is
kept. The closure includes planting to 50% tree shade on the pavement (Neaman Institute, 2024); awnings and pergolas are not measured. Noise is
motor traffic only: the street loses its own, a busy road nearby stays, people are never noise; horns, motorcycles and construction are not
separately modelled; bus-only streets keep their noise. Terraces and kiosks are added where businesses already stand, and are market-dependent.

### How to run

```
python3 pipeline/network_v62.py            # about half an hour; --streets-only keeps links and parks
python3 pipeline/scenario_v60.py           # writes data/scenario.json
```
