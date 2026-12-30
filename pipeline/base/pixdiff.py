"""Compare two parity directories pixel by pixel. usage: pixdiff.py A B"""
import sys, os
from PIL import Image, ImageChops
A, B = sys.argv[1], sys.argv[2]; bad = 0
for f in sorted(os.listdir(A)):
    if not f.endswith(".png"): continue
    a = Image.open(f"{A}/{f}").convert("RGB"); b = Image.open(f"{B}/{f}").convert("RGB")
    if a.size != b.size: print(f, "SIZE", a.size, b.size); bad += 1; continue
    d = ImageChops.difference(a, b).convert("L").point(lambda v: 255 if v > 16 else 0)
    n = sum(d.histogram()[255:]); share = n / (a.size[0] * a.size[1])
    flag = "OK" if share < 0.0005 else "DIFF"; bad += flag != "OK"
    print(f"{f:22s} {flag} {share*100:.3f}% px"); 
    if flag != "OK": d.save(f"{B}/diff_{f}")
print("FAIL" if bad else "PASS")
