import sys, json, urllib.request, urllib.parse, concurrent.futures as cf, os
B="https://gisn.tel-aviv.gov.il/arcgis/rest/services/IView2/MapServer"
def fetch(layer, fields, out, page=2000, offset_geo=None):
    feats=[]; off=0
    while True:
        q={"where":"1=1","outFields":fields,"outSR":"4326","f":"geojson","resultOffset":off,"resultRecordCount":page,"orderByFields":""}
        if offset_geo: q["maxAllowableOffset"]=offset_geo
        url=f"{B}/{layer}/query?"+urllib.parse.urlencode(q)
        for attempt in range(4):
            try:
                d=json.load(urllib.request.urlopen(url,timeout=90)); break
            except Exception as e:
                if attempt==3: raise
        fs=d.get("features",[])
        feats+=fs
        if len(fs)<page: break
        off+=page
    json.dump({"type":"FeatureCollection","features":feats},open(out,"w"),ensure_ascii=False)
    return layer,len(feats)
jobs=[
 (507,"oid_rechov,k_rechov,t_rechov,t_sug,k_kivun","raw/streets.geojson",None),
 (527,"id_ktovet,k_rechov,t_rechov,ms_bayit,knisa,lon,lat","raw/addresses.geojson",None),
 (925,"id_esek,shimush,shem_rechov,ms_bayit,shetach","raw/business.geojson",None),
 (511,"ms_shchuna,shem_shchuna","raw/neighborhoods.geojson",None),
 (592,"ms_miklat,shem,t_sug,Full_Address,shetach_mr,miklat_mungash,is_open","raw/shelters.geojson",None),
 (460,"shem_mosad,shem_rechov,ms_bait,t_shlav_chinuch,t_peilut","raw/kindergartens.geojson",None),
 (461,"shem_mosad,shem_rechov,ms_bait,t_shlav_chinuch,t_peilut,t_sug_chinuch","raw/schools.geojson",None),
 (564,"shem,shem_rechov,ms_bait,is_active","raw/pharmacies.geojson",None),
 (563,"shem,shem_rechov,ms_bait,t_kupa","raw/clinics.geojson",None),
 (696,"shem_atar,shem_sug_atar,address,num_mitkanim","raw/playgrounds.geojson",None),
 (423,"station_name_HEB,line,type","raw/red.geojson",None),
 (766,"station_name_HEB,line,type","raw/purple.geojson",None),
 (764,"station_name_HEB,line,type","raw/green.geojson",None),
 (835,"Shem_tachana","raw/telofan.geojson",None),
 (513,"ms_komot,t_sug_mivne,max_height","raw/buildings.geojson",0.000008),
 (551,"*","raw/green_areas.geojson",0.00001),
 (577,"*","raw/bike.geojson",None),
 (659,"*","raw/walk_streets.geojson",None),
 (890,"*","raw/boundary.geojson",None),
 (579,"*","raw/beaches.geojson",0.00001),
 (760,"*","raw/red_line.geojson",0.00001),
 (761,"*","raw/green_line.geojson",0.00001),
 (762,"*","raw/purple_line.geojson",0.00001),
]
with cf.ThreadPoolExecutor(8) as ex:
    futs={ex.submit(fetch,l,f,o,offset_geo=g):l for l,f,o,g in jobs}
    for fu in cf.as_completed(futs):
        try: print(*fu.result(),flush=True)
        except Exception as e: print(futs[fu],"ERR",e,flush=True)
