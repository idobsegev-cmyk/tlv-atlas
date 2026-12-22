import numpy as np,json,base64
R='/home/claude/noise/out/';Z=np.load(R+'traffic.npz');N=np.load(R+'noise.npz')
b=lambda a,t:base64.b64encode(np.asarray(a,t).tobytes()).decode()
tot=np.where(Z['car'],(Z['vol']+Z['bus'])/.78,0)
O=dict(version=1,unit_db='L_Aeq 06:00-20:00, sidewalk',day_factor=round(1/.78,3),
 db=b(np.clip(np.round(N['db']),0,254),np.uint8),veh=b(np.clip(np.round(tot/100),0,65535),np.uint16),src=b(np.where(Z['car'],Z['src'],3),np.uint8))
json.dump(O,open('/home/claude/tlv-atlas/pipeline/data/noise27.json','w'),separators=(',',':'))
