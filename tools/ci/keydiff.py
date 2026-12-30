"""Which top-level keys of two JSON files differ (for base-repro). usage: keydiff.py A.json B.json"""
import json, sys
a, b = (json.load(open(p, encoding='utf-8')) for p in sys.argv[1:3])
if not (isinstance(a, dict) and isinstance(b, dict)):
    print('equal' if a == b else 'differ (not objects)'); sys.exit()
diff = [k for k in sorted(a.keys() | b.keys()) if a.get(k) != b.get(k)]
print(f'{len(diff)} of {len(a.keys() | b.keys())} keys differ:', ', '.join(diff) or '-')
for k in diff[:12]:
    x, y = a.get(k), b.get(k)
    if isinstance(x, (int, float, str)) and isinstance(y, (int, float, str)) and len(str(x)) < 80: print(f'  {k}: {x} -> {y}')
