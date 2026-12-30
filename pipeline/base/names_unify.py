"""One name per street, garden and stop across every data file, and one set of Hebrew quote marks (״ ׳). Display text only: no figure changes.
usage: from names_unify import run; run(dir)   (reads and rewrites the served JSON files in dir)"""
import json, os, re, sys, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from street_names import flip, GIVEN
GIVEN |= {"ערן", "יאנוש", "דורה", "סוניה", "אליענה", "יוסי", "פייר", "מירטל", "יחיה"}
H = "א-ת"
def quotes(s):
    s = s.replace("`", "'").replace("''", '"')
    s = re.sub(rf'(?<=[{H}])"(?=[{H}])', "״", s); s = re.sub(rf"(?<=[{H}])'", "׳", s)
    return s
def tidy(s): return re.sub(r"\s+([,.;:])", r"\1", re.sub(r" {2,}", " ", s)).strip()
KIND = ("גן ", "גני ", "פארק", "חורש", "גינ", "כיכר", "שדר", "טיילת", "חוף", "מתחם", "מגרש", "מדרון", "סדנת", "בית ", "גבעת", "שער ", "שוק ", "נוף", "יפתח", "ערוגות", "מוזיאון", "מוזיון", "בוסתן", "הבריכות")
PARK_FIX = {"צארלס קלור מערבי נינגה": "פארק צ'ארלס קלור", "קלור": "קלור", "ככר צינה דיזנוף": "כיכר צינה דיזנגוף", "צ.ה.ל עד ככר המצביאי": 'צה"ל', "ולנברג ראול - פארק": "פארק ראול ולנברג", "פארק מודעי -הפרסה": "פארק מודעי", "קדרון - פארק": "פארק קדרון",
            "המשתלה - גן": "המשתלה", "המשתלה - חורשה": "המשתלה", "גן התקוה-מועדונית": "גן התקוה", "ציהתלי מול 43-45": 'ציהתל"י', "ציהתלי פ. הרבי מקוטו": 'ציהתל"י', "אחידקר 18": 'אח"י דקר', "קורצק יאנוש ליד סובו": "קורצ'ק יאנוש", "טשרני": "טשרני", "מוזיאון צהל": 'מוזיאון צה"ל', "אבוקה- צהל": "אבוקה",
            "דב ממזריץ - מזרח": "דב ממזריץ", "רוקח מאבן גבירול -חנ": "רוקח", "שוק עלייה": "שוק עלייה", "בית אל 8-על הגבעה מתחם עליון": "בית אל", "מתחם הרציפים סלומון 8 תחנה מרכזית": "מתחם הרציפים", "שצפ אחד העם 14": "אחד העם", "ההסתדרות-נילי": "ההסתדרות", "3405": "מגרש משחקים", "ליידי שרה כהן": "ליידי שרה כהן",
            "ירושלים -שד 6 0 1": "שדרות ירושלים", "דוד המלך -שד`": "שדרות דוד המלך", "שינקין   ערוגות": "שינקין", "קדש ברנע -ערוגות בחנ": "קדש ברנע", "הערמון 8 - שדרות הים": "הערמון", "ההגנה דרך 6 1 1": "ההגנה", "דיין  לה גארדיה-לח\"י": "משה דיין", "דיין משה25 מעבר להר טוב": "משה דיין", "אלון יגאל:החיל-מרגול": "יגאל אלון",
            "השוטרת (יונה)": "השוטרת (יונה)", "גן איזק שטרן": "גן אייזק שטרן", "טאגור רבינדרנארט": "רבינדרנת טאגור", "רותשילד -שדרה": "שדרות רוטשילד", "שושנה פרסיץ-הצרי": "שושנה פרסיץ", "לואיס קתרין": "קתרין לואיס", "הרפתקאות": "הרפתקאות", "בית דניאל מרכז חתירה": "בית דניאל", "מ.ברזל": "מ.ברזל"}
M = {}
def street(n):
    if n in M: return M[n]
    m = re.match(r"^(.+?) (\d+\s?[א-ת]?)$", n)
    return M[m.group(1)] + " " + m.group(2) if m and m.group(1) in M else n
def park(n):
    n0 = n
    if n in PARK_FIX: n = PARK_FIX[n]
    else:
        m = re.match(r"^(.+?)\s*-\s*שד(?:רה|רות|`|')?$", n)
        if m: n = street(m.group(1).strip()); n = n if n.startswith("שדרות") else "שדרות " + n
        else:
            if len(n) >= 20 and "-" in n[4:]: n = n[:n.index("-", 4)]        # the register cuts names at 21 characters
            n = re.sub(r"\s+(?:רח[`']|ב?פ\.|ומעבר|דרך-|\d).*$", "", n) if not re.match(r"^\d", n) else n
            n = re.sub(r"-(?:מגרש|דר-?).*$|\s+דר-.*$", "", n); n = re.sub(r"^ק\.", "קהילת ", n)
            n = re.split(r"\s{2,}|\s+-|-\s+|\s+פ\.|\s*:|/|\\|\s+(?:מול|ליד|פינת|קטע|מאחורי|סביב|מרכז מסחרי|מ\.|מתנ|בקטע|בחורשה|חצר|פס ו)(?=[\s\d.\"א-ת]|$)", n)[0]
            n = re.sub(r"\s+\d[\d\s,\-–א]*$", "", n).strip(" -,.")
            n = re.sub(r"-(?:פינת|פ|מ)\..*$", "", n)
            n = (street(n) if n in M else flip(n)) if n else n0
    return tidy(re.sub(r"^ככר", "כיכר", n))
def with_kind(n, t):
    k = {"גן": "גן", "גינה": "גינת", "חורשה": "חורשת", "מגרש משחקים": "גן", "מגרש משחקים בחורשה": "חורשת"}.get(t, "גן")
    return n if n.startswith(KIND) else k + " " + n
def head(s):   # bus head signs: "ת.מרכזית תל אביב קומה 7/הורדה"
    s = re.sub(r"/(הורדה|רציפים|איסוף)[^·/]*?(?=$| ·)", "", s); s = re.sub(r"ת\.\s*מרכזית", "תחנה מרכזית", s); s = re.sub(r"ת\.\s*רכבת", "תחנת רכבת", s)
    s = re.sub(r"ת\.\s*רק['\"״׳]+ל", 'תחנת רק"ל', s); s = re.sub(r"בי['\"]+ח", "בית חולים", s)
    return s
def run(d):
    global M
    P = lambda k: os.path.join(d, k + ".json"); L = lambda k: json.load(open(P(k), encoding="utf-8"))
    J = {k: L(k) for k in ("core", "int", "net", "conn", "extra", "lbl", "more", "routes", "v3", "obus", "fut", "base", "ctx")}
    here = os.path.dirname(os.path.abspath(__file__)); M = json.load(open(os.path.join(here, "..", "out_names.json"), encoding="utf-8"))
    for r in J["extra"]["roads"]: M[r["raw"]] = r["name"]            # the 45 main axes keep the names the atlas already gives them
    J["core"]["snames0"] = list(J["core"]["snames"])                  # the register's own names: search and old links
    kinds = {}
    for g in J["lbl"]["gardens"]: kinds.setdefault(g["n"], g["t"])
    parks = {p[0] for o in J["net"]["wnet"] for p in o["parks"]}
    n = collections.Counter()
    def walk(o, path, f):
        if isinstance(o, dict): return {k: (o[k] if k == "snames0" else walk(o[k], path + (k,), f)) for k in o}
        if isinstance(o, list): return [walk(v, path, f) for v in o]
        if isinstance(o, str) and re.search(f"[{H}]", o):
            r = conv(o, path, f); n[f] += r != o; return r
        return o
    def conv(s, path, f):
        k = path[-1] if path else ""
        if k == "url": return s
        if f == "routes" or (f == "extra" and "bus" in path): s = head(s)
        if f in ("lbl", "conn") and path[0] == "gardens" and k == "n": s = park(s)
        elif f == "net" and k in ("parks", "park"): s = with_kind(park(s), kinds.get(s)) if not s.startswith("חוף") else s
        elif f == "net" and k == "name" and s in parks and s not in M and s not in SN: s = with_kind(park(s), kinds.get(s))
        else: s = " · ".join(street(x) for x in s.split(" · "))
        if f == "more" and k == "use": u = list(dict.fromkeys(x.strip() for x in s.split(",") if x.strip())); v = [x for x in u if x not in ("לא ידוע", "אחר", "מרתף", "מחסן", "חדר הסקה", "מבואות וחדרי מדרגות", "חניון")]; s = ", ".join((v or u)[:3])
        if s == "מקטע ללא שם": s = "רחוב בלי שם"
        return quotes(tidy(s))
    SN = set(J["core"]["snames"])
    for k in J: J[k] = walk(J[k], (), k)
    for o in J["net"]["wnet"]:                                        # parks that became the same name are one entry
        best = {}
        for p in o["parks"]:
            if p[0] in best: best[p[0]][1] = round(best[p[0]][1] + p[1], 1)
            else: best[p[0]] = list(p)
        o["parks"] = sorted(best.values(), key=lambda p: -p[1])
    for key in ("bike", "bike_f", "bnet", "bnet_f", "wnet"):
        for o in J["net"].get(key, []):
            for k, v in o.get("dest", {}).items(): o["dest"][k] = list(dict.fromkeys(v)) if all(isinstance(x, str) for x in v) else v
    for k in J: json.dump(J[k], open(P(k), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    return dict(n), J
if __name__ == "__main__":
    import sys, shutil; shutil.rmtree("/tmp/nt", ignore_errors=True); shutil.copytree(sys.argv[1], "/tmp/nt")
    n, J = run("/tmp/nt"); print(n)
    print("gardens", " | ".join(dict.fromkeys(g["n"] for g in J["lbl"]["gardens"])))
    print("nets", [o["name"] for o in J["net"]["wnet"]]); print("bike", [o["name"] for o in J["net"]["bike"]])
    print("parks", sorted({p[0] for o in J["net"]["wnet"] for p in o["parks"]})); print("dest park", sorted({p for o in J["net"]["bike"] + J["net"]["bnet"] for p in o["dest"].get("park", [])}))
    print("routes", list(dict.fromkeys(r["d"] for r in J["routes"]["routes"]))[:40]); print("int", [o["n"] for o in J["int"]["nbike"]], [o["n"] for o in J["int"]["cross"]], [o["n"] for o in J["int"]["bike"]])
    print("use", list({o.get("use") for o in J["more"]["constr"]})[:12])
    c = J["core"]; print("same length", len(c["snames"]), len(c["snames0"]), "dups", len(c["snames"]) - len(set(c["snames"])), "before", len(c["snames0"]) - len(set(c["snames0"])))
    s = collections.Counter(c["snames"]); print("collisions", [(k, [a for a, b in zip(c["snames0"], c["snames"]) if b == k]) for k, v in s.items() if v > 1][:20])
