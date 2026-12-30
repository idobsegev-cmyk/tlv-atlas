"""The changes that were made straight in out_*.json on 18-20.12.2026, by commands that were not kept as scripts. Found on 30.12.2026 by running the
scripts again and comparing; the values are read from raw/hand/patches.json, which was copied out of the saved results.

  python3 scripts/hand_patches.py extra    after process2:     `link`, the edges that join the broken parts of a main street
  python3 scripts/hand_patches.py v3       after process4:     `railtrack`, the railway line
  python3 scripts/hand_patches.py obus     after openbus_proc: main streets, and Shlonsky, by the name the atlas shows, and two figures of the summary"""
import json, sys
P = json.load(open("raw/hand/patches.json")); k = sys.argv[1]; f = f"out_{k}.json"; D = json.load(open(f))
if k == "extra":
    for r in D["roads"]: r["link"] = P["road_link"].get(r["raw"], "")
elif k == "v3": D["railtrack"] = P["railtrack"]
elif k == "obus":
    M = {r["raw"]: r["name"] for r in json.load(open("out_extra.json"))["roads"]} | P["obus_names"]
    for g in ("cand", "lanes"):
        for r in D[g]: r["n"] = M.get(r["n"], r["n"])
    D["sum"].update(P["obus_sum"])
json.dump(D, open(f, "w"), ensure_ascii=False, separators=(",", ":"))
