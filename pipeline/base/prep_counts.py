import pandas as pd,numpy as np,math,json,shapely
from pyproj import Transformer
from shapely.geometry import shape
from shapely.ops import unary_union
LON0,LAT0=34.7818,32.0853;KX=111320*math.cos(math.radians(LAT0));KY=110574
T=Transformer.from_crs(2039,4326,always_xy=True)
B=unary_union([shape(f['geometry']).buffer(0) for f in json.load(open('raw/boundary.geojson'))['features'] if f.get('geometry')])
B=shapely.transform(B,lambda a:np.c_[(a[:,0]-LON0)*KX,(a[:,1]-LAT0)*KY]).buffer(60)
C=[];D=[]
for v in (1,2,3,4):
    c=pd.read_csv(f'noise/counts/vol{v}counts.csv',encoding='utf-8-sig',encoding_errors='replace',low_memory=False);c['vol']=v
    lon,lat=T.transform(c.x.values,c.y.values);c['lx']=(lon-LON0)*KX;c['ly']=(lat-LAT0)*KY
    c=c[shapely.contains(B,shapely.points(c.lx.fillna(1e9),c.ly.fillna(1e9)))]
    C.append(c)
    d=pd.read_csv(f'noise/counts/vol{v}data.csv',encoding='utf-8-sig',encoding_errors='replace',low_memory=False);d=d[d.countid.isin(c.countid)];d['vol']=v;D.append(d)
C=pd.concat(C);D=pd.concat(D);C.to_pickle('noise/tlv_counts.pkl');D.to_pickle('noise/tlv_data.pkl')
print(len(C),len(D));C['dt']=pd.to_datetime(C.date,dayfirst=True,errors='coerce');print(C.dt.dt.year.value_counts().sort_index());print(C.type.value_counts());print(C.period.value_counts());print((C.start.astype(str)+'-'+C.end.astype(str)).value_counts().head(25));print(D.vehtype.value_counts().head(40))
