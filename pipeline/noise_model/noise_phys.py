"""Road-traffic noise emission: CNOSSOS-EU 2020 coefficients (NoiseModelling repository), 20 °C, reference surface, steady flow.
lw(Q per hour by class, speed) → A-weighted sound power per metre of road, dB."""
import json, math, numpy as np
_J = json.load(open("/home/claude/noise/nm/noisemodelling-emission/src/main/resources/org/noise_planet/noisemodelling/emission/road/cnossos/RoadCnossos_2020.json"))["vehicles"]
AW = np.array([-26.2, -16.1, -8.6, -3.2, 0.0, 1.2, 1.0, -1.1])
CL = {"car": "1", "truck": "2", "bus": "2", "heavy": "3", "moto": "4b"}
def lw1(cls, v):
    """one vehicle, dB(A) sound power at speed v km/h (≥20)"""
    k = _J[CL[cls]]; v = max(v, 20.0); ar, br, ap, bp = (np.array(k[x], float) for x in ("ar", "br", "ap", "bp"))
    prop = ap + bp * (v - 70) / 70
    if cls == "moto": tot = prop
    else: tot = 10 * np.log10(10 ** ((ar + br * math.log10(v / 70)) / 10) + 10 ** (prop / 10))
    return 10 * math.log10((10 ** ((tot + AW) / 10)).sum())
_T = {c: {v: lw1(c, v) for v in range(20, 131)} for c in CL}
def lw_line(q, v):
    """q: dict class → vehicles/hour (arrays), v: speed array km/h → dB(A) per metre"""
    v = np.clip(np.round(np.asarray(v, float)), 20, 130).astype(int); e = 0.0
    for c, n in q.items():
        t = np.array([_T[c][x] for x in range(20, 131)])[v - 20]
        e = e + np.asarray(n, float) / (1000.0 * v) * 10 ** (t / 10)
    return 10 * np.log10(np.maximum(e, 1e-3))
if __name__ == "__main__":
    for c in CL: print(c, {v: round(_T[c][v], 1) for v in (25, 30, 40, 50, 80)})
    for Q in (300, 1000, 3000, 10000, 25000, 45000):
        q = {"car": Q * .85 / 14, "moto": Q * .09 / 14, "bus": Q * .04 / 14, "truck": Q * .015 / 14, "heavy": Q * .005 / 14}
        print(Q, "veh/14h → at 8 m, canyon:", round(float(lw_line(q, 35)) - 10 * math.log10(8) - 5 + 3, 1), "dB")
