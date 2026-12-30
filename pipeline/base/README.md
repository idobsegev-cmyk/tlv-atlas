# pipeline/base: from raw/ to the first data files

The scripts of the first build (18-22 December 2026), as they were in the build workspace on 30.12.2026, not from the zip of 20.12. They read `raw/` and write
`out_*.json`; the scripts in `pipeline/` go on from there. Nothing here writes to `data/`.

```
python3 raw/fetch_all.py              the tree canopy and the GTFS, which git does not hold
python3 pipeline/base/run_all.py      raw/ -> build/base/out_*.json, about 2 minutes, and a comparison
python3 pipeline/base/served.py       the three steps of 22.12 on top, and a comparison with data/
```

Needs numpy, scipy, shapely and pyproj: `python3 -m pip install -r pipeline/base/requirements.txt` (run here on Python 3.13, numpy 2.5.3, scipy 1.18.1, shapely 2.2.0). The noise scripts also need pandas, pyproj, scikit-learn and a C compiler.

## Order, and what each step reads and writes

Names without a folder are layers in `raw/` (`.geojson`). Most steps also read `out_core.json`.

| # | step | reads | writes |
|---|---|---|---|
| 1 | process | streets, addresses, business, neighborhoods, shelters, kindergartens, schools, pharmacies, clinics, playgrounds, green_areas | core, stats |
| 2 | shade | canopy | shade |
| 3 | process2 | buildings, bus, bike, trees, canopy, noise, statareas, business, culture, community, courts, fitness, fountains, telofan, dogparks, comgardens, schools, playgrounds, green_areas, neighborhoods; shade | extra |
| 4 | hand_patches extra | hand/patches.json | extra (`roads[].link`) |
| 5 | gtfs | GTFS, buslanes | gtfs |
| 6 | process3 | affordable, bike, constr, permits, taba, roadworks, publots, privparking, nightparking, neighborhoods, places.json; gtfs | more |
| 7 | process4 | walk_streets, beaches, green_areas, publots, signals, toilets, playgrounds_acc, weekend_lines, weekend_stops; gtfs, more | v3 |
| 8 | hand_patches v3 | hand/patches.json | v3 (`railtrack`) |
| 9 | edge_types | streets | v3 (`edge_type`) |
| 10 | gtfs2 | GTFS | routes |
| 11 | labels_prep | green_areas, canopy, places.json; more | lbl |
| 12 | openbus_proc | openbus/*.json; gtfs | obus |
| 13 | hand_patches obus | hand/patches.json; extra | obus (names, two summary figures) |
| 14 | basemap | streets, buildings, green_areas, bike, walk_streets, beaches, boundary | base |
| 15 | context | municipalities/, boundary | ctx |
| 16 | lenses | bike, bike_program, buildings, canopy, green_areas, signals, streets, crashes/*.json; extra, more, v3, obus, routes, shade | lens, fut, int |
| 17 | networks | beaches, bike, green_areas, red, red_line, signals, crashes/*.json; extra, more, v3, lens, int | net |
| 18 | connectors | bike, green_areas; extra, more, v3, lbl, parks_extra | conn |
| 19 | water_parks | streams, hand/bustan_local.json; parks_extra | conn (water, missing parks) |
| 20 | street_names | hand/names.json | names |

`out_parks_extra.json` is an input: it was put together by hand on 20.12 and no script writes it.

After them, on 22.12: `networks` again on the scores with the counted noise, `pipeline/buses_v28.py` (more, obus), `names_unify.py` (one name per street in 13 files). That is `served.py`.

## What comes out the same (run on 30.12.2026)

**Byte for byte equal to `data/` of today (7 of 17):** base, core, extra, more, obus, routes, shade.

| file in data/ | from here | why not equal |
|---|---|---|
| net | equal but for ties | `networks.py`, line 771, goes over a Python set, so weak links of equal length change places on every run and the list is cut at a fixed length. Everything else in the file is equal. `sorted(set(...))` there would settle it, and would change `data/net.json` once |
| conn | equal to c1d3baa | later steps only add keys: paths_v32, paths_osm_v43 (`ways`), passages_v35 (`pass`), lines_v35 (`lines`), joins_v35 (`join`), closures_v53 (`closed`) |
| lbl | equal to c1d3baa | only added keys: tools/osm/merge.py (`osm`), tools/gis/merge_row, merge_speed, merge_art (`row`, `spd`, `art`, `photos`) |
| fut | equal to c1d3baa | plans_v48: `city` added, `stations` changed |
| ctx | equal to c1d3baa | coast_v51: a measured shoreline (`sea`, `sea_src`) |
| int | no | streets_v20 (`nbike`, `nwalk`, `ncov`), then proposals_v27, crossings_v43, links_v45 |
| v3 | no | stale_v23 (`edge_type`), oneway_v31 (`edge_dir`), parkline_v44 (`edge_ped`) |
| lens | no | the score itself was rebuilt: lens_v18 and every index step after it, to urban_v58. One of them, the OSM-lanes step of 23.12, is not in the repo |
| gate, ideas | not made here | flows_v29, ideas_v41 |

The later steps in the table were not run again for this check; the reason given is the keys that differ and the script that writes them.

Against `raw/out/` (the results as saved in the workspace) 17 of the 18 are byte for byte equal; the one that is not is net, for the same reason. That holds with two things that no script held until now:

- `hand_patches.py` + `raw/hand/patches.json`: values that were set straight in the results by commands nobody kept. They were found by comparing, and copied from the saved files. So they are reproduced, not explained.
- `WEAK_CAP=0`: `out_lens.json` was saved with the weak-link cap off. The script's own default is 15, which gives `out_lens_cap15.json`, also byte for byte. `run_all.py` sets 0.

## The GTFS cannot be downloaded again

The atlas stands on the feed of 18.12.2026 (154,736,738 bytes, sha256 54645ff3...). The ministry keeps one address and replaces the file. A copy with the same size and checksum tag is in
the Hasadna archive (`openbus-stride-public`, `gtfs_archive/2026/12/18/`), but it is closed to the public. Keep a copy, and give it with `python3 raw/fetch_all.py --gtfs FILE.zip`. Without it `run_all.py`
takes `out_gtfs.json` and `out_routes.json` from `raw/out/`, and all the rest runs. `pipeline/lines_v35.py` needs the feed too.

## Not in the run

- `fetch.py`, `fetch_canopy.py`, `crashes_fetch.py`, `openbus_fetch.py`: the downloads. `raw/fetch_all.py` calls them or does the same; the source of every file is in `raw/MANIFEST.tsv`.
- `prep_counts.py`, `noise_counts.py`, `noise_traffic.py`, `noise_model.py`, `noise_phys.py`, `flow.c`, `prop.c`: the noise model of 22.12, the same as in `pipeline/noise_model/` but for the paths. **Not run again here.** It works in a
  folder `noise/` with the zips of `raw/noise/` unpacked in it; its result goes into the score through `pipeline/noise_v27.py`.
- `connectors_v1.py`: the version before; `linematch.py`: a helper; `lens_report.py`: the acceptance report of section 18.
- `build3.py`, `parity.py`, `pixdiff.py`, `qa*.py`, `patch_*.py`: they built and checked the one-file atlas before this repo. Kept as a record; they expect the old `web/` folder.

## Changed on the way in

Only paths: `context` (raw/municipalities), `street_names` and `water_parks` (raw/hand), the noise scripts (raw/noise, noise/). And `gtfs.py` uses the saved `raw/buslanes.geojson` when it is there, where before it downloaded the layer again and
replaced it. New: `run_all.py`, `served.py`, `hand_patches.py`. `ARCHITECTURE-2026-12-20.md` is the workspace's own description of 20.12, with its old paths.
