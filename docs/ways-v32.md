# Ways that are not streets (section 32, 23.12.2026)

Ido: "בכל מצב תראה גם דרכים שהם לא רחובות, שמיועדים להליכה ולרכיבה … אני לא רואה כרגע את גשר יהודית".

`pipeline/paths_v32.py` writes `conn.json: ways` from three layers of the city's GIS (IView2): bridges (550, `t_yeud`), bicycle paths (577) and
streets (507). `raw/bridges.geojson` was fetched on 23.12 with `fetch(550, …)` of the build workspace. 516 ways, 74 km.

- In the map: every view. Dashes = bicycle path, dots = on foot, two sides = bridge. Green when the lens is walking or cycling, grey otherwise. No score.
- Hover, a card (`WAYS.card`, the place card), names of bridges, a legend row, a paragraph on the methods page.
- Left out: seven bridges that belong to one building (`PRIVATE`), and walking paths inside parks: the city has no layer of them. OSM has.

## Not in the network, so not in the walking times

The street network lacks these. Walking there goes around:

| id | name in the layer | bridge, m | walk over it, m | walk on the network, m | bicycle path |
|---|---|---|---|---|---|
| 115 | גשר עץ בבלי (באחזקת גני יהושוע) | 81 | 259 | 1772 | לא |
| 414 | גשר יצחק נבון (יהודית לשעבר) | 122 | 145 | 1299 | כן |
| 230 | 230 | 145 | 232 | 886 | לא |

Adding them changes `dest_min`, so the walking lens: an index change, for Ido to decide with a before/after table.
