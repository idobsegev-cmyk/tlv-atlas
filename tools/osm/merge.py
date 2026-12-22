"""Adds the OSM lanes and squares tables (read from the Geofabrik Israel extract of 2026-12-22, see docs/profile-taste.md)
to data/lbl.json under the key 'osm'. lanes: our street name -> [tagged m, mean lanes per direction, max per direction,
share of tagged length at 2+ per direction, share at 3+]. sq: [name, x, y, area m2] for squares and pedestrian areas of 500 m2+.
ped: our street name -> [m of the street mapped as pedestrian in OSM, x, y of its longest piece]."""
import json,re,sys
ROOT=sys.argv[1] if len(sys.argv)>1 else '.'
c=json.load(open(ROOT+'/data/core.json'));SN=c['snames'];S=set(SN)
norm=lambda n:re.sub(r'^(שדרות|שד\'|דרך|רחוב)\s+','',n).replace('״','"').replace("''",'"').replace('׳',"'").strip()
NS={}
for s in SN:NS.setdefault(norm(s),set()).add(s)
lanes={}
for l in open(ROOT+'/tools/osm/lanes-2026-12-22.txt'):
    r=l.strip().split('|')
    if len(r)<8:continue
    n=r[0];cand={n} if n in S else NS.get(norm(n),set())
    if not cand:cand={s for s in SN if norm(n).endswith(' '+norm(s)) or norm(s).endswith(' '+norm(n))}
    if len(cand)!=1:continue
    k=next(iter(cand));v=[int(r[2]),float(r[3]),float(r[4]),float(r[6]),float(r[7])]
    if k not in lanes or lanes[k][0]<v[0]:lanes[k]=v
sq=[]
for l in open(ROOT+'/tools/osm/squares-2026-12-22.txt'):
    r=l.rstrip('\n').split(',')
    if len(r)<5:continue
    n,x,y,a=r[0],int(r[1]),int(r[2]),int(r[3])
    if a>=500:sq.append([n,x,y,a])
ped={}
for l in open(ROOT+'/tools/osm/pedestrian-2026-12-22.txt'):
    r=l.strip().split('|')
    if len(r)<4:continue
    n=r[0];cand={n} if n in S else NS.get(norm(n),set())
    if len(cand)==1:ped[next(iter(cand))]=[int(r[1]),int(r[2]),int(r[3])]
p=ROOT+'/data/lbl.json';d=json.load(open(p));d['osm']={'src':'OpenStreetMap, Geofabrik extract 2026-12-22','lanes':lanes,'sq':sq,'ped':ped}
json.dump(d,open(p,'w'),ensure_ascii=False,separators=(',',':'))
print(len(lanes),'streets',len(sq),'squares',len(ped),'pedestrian')
