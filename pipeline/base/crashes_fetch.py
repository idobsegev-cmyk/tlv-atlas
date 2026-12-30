"""CBS road crashes with casualties (PUF, data.gov.il), Tel Aviv-Yafo (SEMEL_YISHUV 5000), 2020–2024 → raw/crashes/*.json"""
import json, urllib.request, urllib.parse, os
RES = {2020:"70a93f04-2ffe-4b02-a062-a818600a5b67",2021:"6957e7c2-6d68-4332-bbc8-2ee8d5ba6bd6",2022:"ede3f02a-f9aa-4a6f-9eca-4c11a06f0043",
       2023:"ae0f1679-139f-4e69-a869-a60d5d76518b",2024:"05d14adb-fe54-49f7-b7ce-f30348e2d959"}
DICT = "c557fe0c-5f18-41ff-b756-44d26ed4aee4"
def get(params):
    u = "https://data.gov.il/api/3/action/datastore_search?" + urllib.parse.urlencode(params)
    return json.load(urllib.request.urlopen(u, timeout=60))["result"]
for y, rid in RES.items():
    out, off = [], 0
    while True:
        r = get({"resource_id": rid, "filters": json.dumps({"SEMEL_YISHUV": 5000}), "limit": 5000, "offset": off})
        out += r["records"]; off += 5000
        if off >= r["total"]: break
    json.dump(out, open(f"raw/crashes/{y}.json", "w"), ensure_ascii=False); print(y, len(out))
d = get({"resource_id": DICT, "limit": 1000})["records"]
json.dump([x["MS_TAVLA,KOD,TEUR"] for x in d], open("raw/crashes/dictionary.json", "w"), ensure_ascii=False)
