# STACK: planned libraries

Versions are the current stable releases on PyPI and npm as of 20.12.2026. Nothing on this page is
installed or used by the code yet, except three.js 0.188.0 (MIT) with esbuild 0.28.2, which since 22.12.2026 draw the street
view (`street3d/`, bundled into `web/street3d.js`). Each entry says what it would do for the atlas and what to watch.

## Data pipeline (Python, `requirements-geo.txt`)

| Library | Version | What it would do here | Watch out |
|---|---|---|---|
| geopandas, shapely, pyproj, pyogrio | 1.2.1, 2.2.0, 3.8.0, 0.13.0 | Read the municipal GIS layers, work in Israeli TM Grid (EPSG:2039) instead of the local `kx/ky` projection, spatial joins for frontages and lots | Changing the projection moves every coordinate: a full data change, not a visual one |
| networkx | 3.7 | Network distances and connectivity checks (walking, cycling networks) | Slow on 44k edges for all-pairs; keep the current Dijkstra for single-source work |
| osmnx | 2.2.0 | Pull OpenStreetMap tags the city layers lack: `crossing=*`, `lanes`, `maxspeed`, `sidewalk`, `cycleway` (ARCHITECTURE §8 gaps) | OSM is community data, not official. Under spec §10 it can cross-check or flag, Ido approved it as a source on 21.12.2026; every value taken from it is labelled "community" |
| h3 | 4.5.1 | Internal aggregation grid for density and 2031 population growth per area | The spec's units are neighbourhood, axis, station and destination. Hexes are a computing aid, never a map layer |
| r5py | 1.1.7 | Real public-transport travel times from the MOT GTFS, today and with 2031 lines added to a GTFS copy; feeds the rapid-transit access component | Needs a Java 21 runtime. Heavy: run offline in the pipeline, write results to `data/`, never in the browser |
| pandas, numpy | 3.1.2, 2.5.5 | Tables and arrays | numpy is already required (`requirements.txt`) |

Setup when the pipeline is rebuilt:

```bash
python3 -m venv .venv && source .venv/bin/activate
python3 -m pip install -r requirements-geo.txt
```

## Renderer (JavaScript, not in `package.json`)

| Package | Version | Licence |
|---|---|---|
| maplibre-gl | 6.23.0 | BSD-3-Clause |
| @deck.gl/core, @deck.gl/layers, @deck.gl/mapbox | 9.4.2 | MIT |
| h3-js (only if hexes are ever drawn) | 4.5.0 | Apache-2.0 |

MapLibre GL would draw a vector base map on the GPU and deck.gl would draw the 44k coloured edges
as a `PathLayer` with per-edge colour from `lens.json`. Today `web/src/040-map.js` draws everything on a 2D
canvas with its own label engine, street illustration and 3D street zoom. Moving is a rewrite of the
map module and part of ui, not a drop-in: do it only for a concrete need (frame rate on mobile, a
real base map, smooth zoom), as its own branch, with parity and smoke updated for the new renderer.

They are kept out of `package.json` on purpose: adding them would change `package-lock.json` and
install them in CI while nothing imports them. When the migration starts:

```bash
npm install --save-exact maplibre-gl@6.23.0 @deck.gl/core@9.4.2 @deck.gl/layers@9.4.2 @deck.gl/mapbox@9.4.2
```
