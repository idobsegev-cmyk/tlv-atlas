"""Open Bus Stride (Hasadna) SIRI vehicle locations, Tel Aviv-Yafo bbox, weekday mornings 07:00-09:00 local.
Sequential, max 15,000 rows/request as the API requires."""
import json, urllib.request, urllib.parse, time, os, sys, datetime as dt
B="https://open-bus-stride-api.hasadna.org.il/siri_vehicle_locations/list"
BOX=dict(lon__greater_or_equal=34.74,lon__lower_or_equal=34.86,lat__greater_or_equal=32.02,lat__lower_or_equal=32.15)
DAYS=sys.argv[1:] or ["2026-12-14","2026-12-15","2026-12-16","2026-12-17"]
KEEP=["recorded_at_time","lon","lat","distance_from_journey_start","siri_ride__id","siri_route__line_ref","siri_route__operator_ref","siri_ride__gtfs_ride_id","bearing","velocity"]
def get(params):
    url=B+"?"+urllib.parse.urlencode(params)
    for k in range(4):
        try: return json.load(urllib.request.urlopen(url,timeout=180))
        except Exception as e: print("retry",k,e,flush=True); time.sleep(5*(k+1))
    raise RuntimeError("failed "+url)
import os
SUF=os.environ.get("OB_SUF","");H0=int(os.environ.get("OB_H0","5"));HRS=float(os.environ.get("OB_HRS","2"))
for d in DAYS:
    out=f"raw/openbus/{d}{SUF}.json"
    if os.path.exists(out): continue
    rows=[]; t=dt.datetime.fromisoformat(d+f"T{H0:02d}:00:00+00:00"); end=t+dt.timedelta(hours=HRS); step=dt.timedelta(minutes=6)
    while t<end:
        t2=min(t+step,end); off=0
        while True:
            r=get(dict(BOX,limit=15000,offset=off,recorded_at_time_from=t.isoformat(),recorded_at_time_to=t2.isoformat()))
            rows.extend([[x[k] for k in KEEP] for x in r])
            if len(r)<15000: break
            off+=15000
        print(d,t.strftime("%H:%M"),len(rows),flush=True); t=t2; time.sleep(0.5)
    json.dump({"keys":KEEP,"rows":rows},open(out,"w"))
print("done",flush=True)
