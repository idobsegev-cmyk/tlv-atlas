import json, urllib.request, urllib.parse, concurrent.futures as cf
B="https://gisn.tel-aviv.gov.il/arcgis/rest/services/IView2/MapServer/574/query?"
def page(off):
    q={"where":"1=1","outFields":"OBJECTID","outSR":"4326","f":"geojson","resultOffset":off,"resultRecordCount":2000,"maxAllowableOffset":0.000006,"geometryPrecision":6}
    for a in range(4):
        try: return json.load(urllib.request.urlopen(B+urllib.parse.urlencode(q),timeout=120))["features"]
        except Exception as e:
            if a==3: print("fail",off,e); return []
offs=list(range(0,160000,2000))
feats=[]
with cf.ThreadPoolExecutor(8) as ex:
    for fs in ex.map(page,offs): feats+=fs
json.dump({"type":"FeatureCollection","features":feats},open("raw/canopy.geojson","w"))
print("canopy",len(feats))
