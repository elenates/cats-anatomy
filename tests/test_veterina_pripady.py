"""Na veterině game cases (#73 stage 3), without a browser:
- every case belongs to a Kočičí nemoci card, ids unique, exactly one case per card,
- the three diagnosis options are cards, include the right one and are different,
- every finding is for an examination the child can choose, and every examination has an icon,
- every case has its own patient photo, and the photo exists and has its source card and licence row,
- texts are filled, there are two wrong treatments, each wrong answer says why, and no dose slipped in."""
import os, sys, re
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, os.path.join(ROOT, "tools", "content"))
import nemoci_content as N, veterina_pripady as V
fails = []
fotos = []
cards = {c["id"] for c in N.NEMOCI}
for v in V.VYSETRENI:
    if not os.path.exists(os.path.join(ROOT, "images", "veterina", "nastroje", v + ".svg")): fails.append(f"no icon for {v}")
    if v not in V.VYSETRENI_CS: fails.append(f"no Czech name for {v}")
seen, used = set(), set()
for p in V.PRIPADY:
    if p["id"] in seen: fails.append(f"duplicate case {p['id']}")
    seen.add(p["id"])
    if p["nemoc"] not in cards: fails.append(f"{p['id']}: card {p['nemoc']} missing")
    if p["nemoc"] in used: fails.append(f"{p['id']}: second case for {p['nemoc']}")
    used.add(p["nemoc"])
    m = p["moznosti"]
    if len(m) != 3 or len(set(m)) != 3 or p["nemoc"] not in m: fails.append(f"{p['id']}: options {m}")
    for o in m:
        if o not in cards: fails.append(f"{p['id']}: option {o} is not a card")
    if not p["nalezy"]: fails.append(f"{p['id']}: no findings")
    for k, t in p["nalezy"].items():
        if k not in V.VYSETRENI: fails.append(f"{p['id']}: finding for unknown exam {k}")
        if not t.strip(): fails.append(f"{p['id']}: empty finding {k}")
    for f in ("kocka", "pribeh", "lecba"):
        if not p.get(f, "").strip(): fails.append(f"{p['id']}: empty {f}")
    if not p.get("foto"): fails.append(f"{p['id']}: no patient photo")
    if p.get("foto"):
        f = os.path.join(ROOT, "images", "veterina", p["foto"] + ".webp")
        if not os.path.exists(f): fails.append(f"{p['id']}: photo {p['foto']} missing")
        z = open(os.path.join(ROOT, "data", "zdroje.js"), encoding="utf-8").read()
        l = open(os.path.join(ROOT, "sources", "image-licenses.md"), encoding="utf-8").read()
        rel = "images/veterina/" + p["foto"] + ".webp"
        if rel not in z or rel not in l: fails.append(f"{p['id']}: photo without source card or licence row")
        # Exam room (#104): a cut-out with transparency for every patient, on the same source card
        cut = "images/veterina/vyrezy/" + p["id"] + ".webp"
        if not os.path.exists(os.path.join(ROOT, cut)): fails.append(f"{p['id']}: cut-out {cut} missing")
        else:
            from PIL import Image
            if Image.open(os.path.join(ROOT, cut)).mode != "RGBA": fails.append(f"{p['id']}: cut-out has no transparency")
        if cut not in z or "| `" + cut + "` |" not in l: fails.append(f"{p['id']}: cut-out without source card or licence row")
    fotos.append(p.get("foto"))
    if len(p["spatne"]) != 2: fails.append(f"{p['id']}: needs two wrong treatments")
    for w in p["spatne"]:
        if not w.get("text", "").strip() or not w.get("proc", "").strip(): fails.append(f"{p['id']}: wrong treatment without text or why")
    if set(p.get("proc", {})) != set(m) - {p["nemoc"]}: fails.append(f"{p['id']}: every wrong diagnosis needs a why")
    text = " ".join([p["pribeh"], p["lecba"], *[w["text"] + " " + w["proc"] for w in p["spatne"]], *p.get("proc", {}).values(), *p["nalezy"].values()])
    if re.search(r"\d\s*(mg|ml|tablet|kapk)", text, re.I): fails.append(f"{p['id']}: looks like a dose")
# Exam room (#104 stage C): the frightened-cat step.
S = V.STRACH
for k in ("jak", "otazka", "doma", "sources"):
    if not S.get(k, "").strip(): fails.append(f"strach: empty {k}")
if not S["spravne"].get("text") or not S["spravne"].get("proc"): fails.append("strach: right answer needs text and why")
if len(S["spatne"]) != 2 or any(not w.get("text") or not w.get("proc") for w in S["spatne"]): fails.append("strach: needs two wrong answers with why")
ids = {p["id"] for p in V.PRIPADY}
for k, t in V.STRACH_PRIPADY.items():
    if k not in ids: fails.append(f"strach: unknown case {k}")
    if not t.strip(): fails.append(f"strach: empty signs for {k}")
if not os.path.exists(os.path.join(ROOT, "images", "veterina", "vystrasena-kocka.webp")): fails.append("strach: photo missing")
# Treat the cat (#104 stage F): every case listed, known items with an icon, healthy cases only without items.
for p in V.PRIPADY:
    if p["id"] not in V.OSETRENI: fails.append(f"{p['id']}: no treatment items listed"); continue
    need, also = V.OSETRENI[p["id"]]
    for t in need + also:
        if t not in V.LECBA_CS: fails.append(f"{p['id']}: unknown item {t}")
        elif not os.path.exists(os.path.join(ROOT, "images", "veterina", "nastroje", t + ".svg")): fails.append(f"{p['id']}: no icon {t}")
# Surprise patient (#104): the tiger cub „Rádža“ — healthy, so no diagnosis; own photos, items with icons, unlock after cures.
for z in getattr(V, "ZVLASTNI", []):
    for k in ("jmeno", "kocka", "pribeh", "otazka", "strach", "pozor", "naStul", "vim", "osetriNadpis", "hotovo", "sources"):
        if not z.get(k, "").strip(): fails.append(f"{z['id']}: empty {k}")
    if z["id"] in ids: fails.append(f"{z['id']}: same id as a case")
    if not z["potrebuje"].get("text") or not z["potrebuje"].get("proc"): fails.append(f"{z['id']}: right answer needs text and why")
    if len(z["spatne"]) != 2 or any(not w.get("text") or not w.get("proc") for w in z["spatne"]): fails.append(f"{z['id']}: needs two wrong answers with why")
    if not z["strachSpravne"].get("text") or not z["strachSpravne"].get("proc"): fails.append(f"{z['id']}: frightened step needs text and why")
    if not isinstance(z.get("odemknout"), int) or not 1 <= z["odemknout"] <= len(V.PRIPADY): fails.append(f"{z['id']}: bad unlock count")
    for k in z["nalezy"]:
        if k not in V.VYSETRENI: fails.append(f"{z['id']}: finding for unknown exam {k}")
    for t in z["osetreni"]:
        if t not in V.LECBA_CS: fails.append(f"{z['id']}: unknown item {t}")
        elif not os.path.exists(os.path.join(ROOT, "images", "veterina", "nastroje", t + ".svg")): fails.append(f"{z['id']}: no icon {t}")
    z_js = open(os.path.join(ROOT, "data", "zdroje.js"), encoding="utf-8").read()
    l_md = open(os.path.join(ROOT, "sources", "image-licenses.md"), encoding="utf-8").read()
    for rel in ("images/veterina/" + z["foto"] + ".webp", "images/veterina/" + z["strachFoto"] + ".webp", "images/veterina/vyrezy/" + z["id"] + ".webp"):
        if not os.path.exists(os.path.join(ROOT, rel)): fails.append(f"{z['id']}: {rel} missing")
        if rel not in z_js or "| `" + rel + "` |" not in l_md: fails.append(f"{z['id']}: {rel} without source card or licence row")
    text = " ".join([z["pribeh"], z["potrebuje"]["proc"], *[w["text"] + " " + w["proc"] for w in z["spatne"]], *z["nalezy"].values()])
    if re.search(r"\d\s*(mg|ml|tablet|kapk)", text, re.I): fails.append(f"{z['id']}: looks like a dose")
# Carrier patients and the birthday guest (#113): own photos and cut-outs with licences, items with icons, sources listed.
refs_md = open(os.path.join(ROOT, "sources", "references.md"), encoding="utf-8").read()
z_js2 = open(os.path.join(ROOT, "data", "zdroje.js"), encoding="utf-8").read()
l_md2 = open(os.path.join(ROOT, "sources", "image-licenses.md"), encoding="utf-8").read()
s_md = open(os.path.join(ROOT, "sources", "sound-licenses.md"), encoding="utf-8").read()
def pictures(z):
    for rel in ("images/veterina/" + z["foto"] + ".webp", "images/veterina/vyrezy/" + z["id"] + ".webp"):
        if not os.path.exists(os.path.join(ROOT, rel)): fails.append(f"{z['id']}: {rel} missing")
        if rel not in z_js2 or "| `" + rel + "` |" not in l_md2: fails.append(f"{z['id']}: {rel} without source card or licence row")
    for ref in re.findall(r"([A-Z][A-Z0-9-]+) \(", z["sources"]):
        if "| " + ref + " |" not in refs_md: fails.append(f"{z['id']}: source {ref} not in references.md")
special = [x["id"] for x in getattr(V, "ZVLASTNI", [])]
for z in getattr(V, "PRENOSKY", []):
    for k in ("jmeno", "kocka", "pribeh", "otazka", "pozor", "naStul", "vim", "osetriNadpis", "hotovo", "sources"):
        if not z.get(k, "").strip(): fails.append(f"{z['id']}: empty {k}")
    if z["id"] in ids or z["id"] in special: fails.append(f"{z['id']}: same id as another patient")
    if not z["potrebuje"].get("text") or not z["potrebuje"].get("proc"): fails.append(f"{z['id']}: right answer needs text and why")
    if len(z["spatne"]) != 2 or any(not w.get("text") or not w.get("proc") for w in z["spatne"]): fails.append(f"{z['id']}: needs two wrong answers with why")
    for k in z["nalezy"]:
        if k not in V.VYSETRENI: fails.append(f"{z['id']}: finding for unknown exam {k}")
    if not z["osetreni"]: fails.append(f"{z['id']}: no treatment items")
    for t in z["osetreni"]:
        if t not in V.LECBA_CS and t not in V.VYSETRENI: fails.append(f"{z['id']}: unknown item {t}")
        elif not os.path.exists(os.path.join(ROOT, "images", "veterina", "nastroje", t + ".svg")): fails.append(f"{z['id']}: no icon {t}")
    if "kočk" in " ".join(z["texty"].values()).lower(): fails.append(f"{z['id']}: own wording still says kočka")
    pictures(z)
B = getattr(V, "NAROZENINY", None)
if B:
    for k in ("jmeno", "kocka", "dlazdice", "pribeh", "naStul", "hotovo", "pozor", "sources"):
        if not B.get(k, "").strip(): fails.append(f"{B['id']}: empty {k}")
    if sorted(B["dny"]) != [(12, 13), (12, 14), (12, 15)]: fails.append("birthday guest: only 13–15 December (Lenka)")
    for n in ("krabice-dort", "dort", "prepravka"):
        rel = "images/veterina/" + n + ".svg"
        if not os.path.exists(os.path.join(ROOT, rel)) or "| `" + rel + "` |" not in l_md2 or rel not in z_js2: fails.append(f"{rel}: missing, or no licence row or source card")
    pictures(B)
# Advent wreath (#118): four tips, each with sources listed in references.md
A = getattr(V, "ADVENT", None)
if A:
    if len(A["tipy"]) != 4 or len(A["svicky"]) != 4: fails.append("advent: four Sundays, four tips")
    for t in A["tipy"]:
        if not t["tema"].strip() or not t["text"].strip(): fails.append("advent: empty tip")
        refs = re.findall(r"([A-Z][A-Z0-9-]+) \(", t["sources"])
        if not refs: fails.append(f"advent {t['tema']}: no sources")
        for ref in refs:
            if "| " + ref + " |" not in refs_md: fails.append(f"advent {t['tema']}: source {ref} not in references.md")
# Christmas patient (#118): a case for an existing card, with its own pictures, items and sources
X = getattr(V, "VANOCE", None)
if X:
    if X["nemoc"] not in cards or any(m not in cards for m in X["moznosti"]) or X["nemoc"] not in X["moznosti"]: fails.append("vanoce: cards")
    for k in X["nalezy"]:
        if k not in V.VYSETRENI: fails.append(f"vanoce: finding for unknown exam {k}")
    for m in X["moznosti"]:
        if m != X["nemoc"] and not X["proc"].get(m): fails.append(f"vanoce: no why for {m}")
    for t in X["osetreni"][0] + X["osetreni"][1]:
        if t not in V.LECBA_CS: fails.append(f"vanoce: unknown item {t}")
    if sorted(X["dny"]) != [(12, 24), (12, 25), (12, 26)]: fails.append("vanoce: only 24–26 December")
    pictures(X)
# New Year guest (#118): a frightened pet cat, no card; own pictures, items with icons, sources listed; calming medicine never required (vet)
G = getattr(V, "SILVESTR", None)
if G:
    for k in ("jmeno", "kocka", "dlazdice", "pribeh", "otazka", "strach", "strachOtazka", "pozor", "naStul", "vim", "osetriNadpis", "hotovo", "konec", "sources"):
        if not G.get(k, "").strip(): fails.append(f"silvestr: empty {k}")
    if G["id"] in ids or G["id"] in special: fails.append("silvestr: same id as another patient")
    if sorted(G["dny"]) != [(1, 1), (12, 31)]: fails.append("silvestr: only 31 December and 1 January")
    if not G["potrebuje"].get("text") or not G["potrebuje"].get("proc"): fails.append("silvestr: right answer needs text and why")
    for lst in (G["spatne"], G["strachSpatne"]):
        if len(lst) != 2 or any(not w.get("text") or not w.get("proc") for w in lst): fails.append("silvestr: needs two wrong answers with why")
    for k in G["nalezy"]:
        if k not in V.VYSETRENI: fails.append(f"silvestr: finding for unknown exam {k}")
    need, also = G["osetreni"]
    if "lek-uklidneni" in need: fails.append("silvestr: calming medicine must stay optional (vet, 2026-11-29)")
    for t in need + also:
        if t not in V.LECBA_CS: fails.append(f"silvestr: unknown item {t}")
        elif not os.path.exists(os.path.join(ROOT, "images", "veterina", "nastroje", t + ".svg")): fails.append(f"silvestr: no icon {t}")
    if "kočk" in " ".join(G["texty"].values()).lower(): fails.append("silvestr: own wording still says kočka")
    if "zabal" in G["strachSpravne"]["text"]: fails.append("silvestr: the towel is a cover, never wrapping (vet)")
    if not os.path.exists(os.path.join(ROOT, "sounds", "veterina", "ohnostroj.mp3")): fails.append("silvestr: fireworks sound missing")
    pictures(G)
# Game elements (#126): a thank-you line and a gift for every patient that can be cured; gifts have drawings; sticker rules point at real things
import veterina_hra as H
curable = [p["id"] for p in V.PRIPADY] + ["radza", "suma", "fred", V.VANOCE["id"], V.SILVESTR["id"]] + [p["id"] for p in getattr(V, "NOVA_PREKVAPENI", [])]
for pid in curable:
    t = H.PODEKOVANI.get(pid)
    if not t: fails.append(f"{pid}: no thank-you line")
    elif not t[0].strip() or not t[1].strip() or t[2] not in H.DARKY: fails.append(f"{pid}: thank-you needs who, text and a known gift")
for pid in set(H.PODEKOVANI) - set(curable): fails.append(f"thank-you for unknown patient {pid}")
for g in H.DARKY:
    if not os.path.exists(os.path.join(ROOT, "images", "veterina", "darky", g + ".svg")): fails.append(f"gift {g}: no drawing")
    if g not in {t[2] for t in H.PODEKOVANI.values()}: fails.append(f"gift {g} is never given")
badges = {}
for c in N.NEMOCI: badges[c["id"]] = c["badge"]
for n in H.NALEPKY:
    r = n["pravidlo"]
    for pid in r.get("pacienti", []):
        if pid not in curable + [V.NAROZENINY["id"]]: fails.append(f"sticker {n['id']}: unknown patient {pid}")
    if "badge" in r:
        k = sum(1 for p in V.PRIPADY if badges.get(p["nemoc"]) == r["badge"])
        if str(k) not in n["jak"]: fails.append(f"sticker {n['id']}: says a different number than the {k} patients")
if [h["od"] for h in H.HODNOSTI] != sorted(h["od"] for h in H.HODNOSTI) or H.HODNOSTI[0]["od"] != 0: fails.append("ranks must start at 0 and go up")
if H.PREKVAPENI_PO["radza"] != V.ZVLASTNI[0]["odemknout"]: fails.append("Rádža: prekvapeniPo and odemknout differ")
if H.HODNOSTI[-1]["od"] != len(V.PRIPADY): fails.append("the top rank should need as many cures as there are cats")
# New surprise patients (#131): texts filled, sources listed, exams and items known, the schedule points at real patients
ids_all = set(ids) | {"radza", "suma", "fred"}
for z in getattr(V, "NOVA_PREKVAPENI", []):
    for k in ("jmeno", "kocka", "pribeh", "otazka", "pozor", "naStul", "vim", "osetriNadpis", "hotovo", "sources"):
        if not str(z.get(k, "")).strip(): fails.append(f"{z['id']}: empty {k}")
    if z["id"] in ids_all: fails.append(f"{z['id']}: same id as another patient")
    ids_all.add(z["id"])
    for k in z["nalezy"]:
        if k not in V.VYSETRENI: fails.append(f"{z['id']}: finding for unknown exam {k}")
    for t in z["osetreni"] + z["osetreniNavic"]:
        if t not in V.LECBA_CS: fails.append(f"{z['id']}: unknown item {t}")
    if len(z["spatne"]) != 2 or any(not w.get("text") or not w.get("proc") for w in z["spatne"]): fails.append(f"{z['id']}: two wrong answers with why")
    for ref in re.findall(r"([A-Z][A-Z0-9-]+) \(", z["sources"]):
        if "| " + ref + " |" not in refs_md: fails.append(f"{z['id']}: source {ref} not in references.md")
    # photo, cut-out (stage 2), frightened photo and own sound, each with a licence row and a source card
    pictures(z)
    if z.get("strachFoto"):
        rel = "images/veterina/" + z["strachFoto"] + ".webp"
        if not os.path.exists(os.path.join(ROOT, rel)) or rel not in z_js2: fails.append(f"{z['id']}: frightened photo {rel} missing or without source card")
    rel = "sounds/veterina/" + z.get("zvuk", "") + ".mp3"
    if not z.get("zvuk") or not os.path.exists(os.path.join(ROOT, rel)): fails.append(f"{z['id']}: sound {rel} missing")
    elif rel not in z_js2 or "| `" + rel + "` |" not in s_md: fails.append(f"{z['id']}: {rel} without source card or licence row")
sched = [n for n, _ in H.PREKVAPENI]
if sched != sorted(sched) or len(set(sched)) != len(sched): fails.append("surprise schedule must go up")
for _, pid in H.PREKVAPENI:
    if pid != "prenoska" and pid not in ids_all: fails.append(f"schedule: unknown patient {pid}")
if sum(1 for _, pid in H.PREKVAPENI if pid == "prenoska") != len(V.PRENOSKY): fails.append("schedule: one slot per carrier")
for c in sorted(cards - used): fails.append(f"card {c} has no case")
if len(set(fotos)) != len(fotos): fails.append("two cases share a patient photo")
print(f"veterina cases: {len(V.PRIPADY)} cases for {len(cards)} cards")
if fails:
    print("\n".join("FAIL " + f for f in fails)); sys.exit(1)
print("OK")
