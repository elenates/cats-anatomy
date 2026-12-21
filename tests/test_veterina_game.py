"""Ordinace, the vet game (#73 stage 4c, exam room #104 stage D): the cat onto the table, tools only then, the frightened-cat step for five patients; Ošetři kočku (stage F: every needed item, a wrong one says so); the waiting room with every patient and Náhodný pacient; every case played
through: the story, every examination with its finding („Nic důležitého.“ when the case has none), the button to go
on only after an examination, „Co kočce je?“ with a why for each wrong card, „Co pomůže?“ with a why for each wrong
treatment, the end with Pozor!, the link to the card and the next patient; the paw in the waiting room afterwards
(only while the page is open); the dental X-ray with Ferda's X-ray finding; phone layout."""
import os, sys, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

def fmt(s, **v): return re.sub(r"\{(\w+)\}", lambda m: str(v[m.group(1)]), s)
r = Run("veterina game")
with sync_playwright() as p:
    b = browser(p); pg = r.watch(b.new_page(viewport={"width": 1280, "height": 900}))
    pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(300)
    V = pg.evaluate("ATLAS_DATA.veterina"); N = pg.evaluate("ATLAS_DATA.nemoci"); ui = pg.evaluate("ATLAS_DATA.ui")
    cards = {c["id"]: c for c in N["items"]}
    Z0 = V["zvlastni"][0]; HRA = V["hra"]
    r.ok(pg.locator(".screen-title").inner_text() == ui["vetOrdinace"], "Ordinace title")
    r.ok(pg.locator("[data-pacient]").count() == 32 and pg.locator(".vet-tlapka").count() == 0, "32 patients, no paws yet")
    for c in V["pripady"]:
        a = pg.locator(f"[data-pacient='{c['id']}']")
        r.ok(c["jmeno"] in a.inner_text() and a.locator("img").get_attribute("src") == f"images/veterina/{c['foto']}.webp", f"{c['id']}: waiting-room card")
    pg.screenshot(path=shot("veterina-cekarna.png"))

    done = []
    for c in V["pripady"] + [V["vanoce"]]:   # the Christmas patient (#118) plays like any case
        pg.goto(url("/veterina/ordinace/" + c["id"])); pg.wait_for_timeout(150)
        r.ok(pg.locator(".screen-title").inner_text() == c["jmeno"] and c["pribeh"] in pg.locator(".vet-patient").inner_text(), f"{c['id']}: story")
        r.ok(pg.locator(".vet-patient img").evaluate("i => i.complete && i.naturalWidth > 0"), f"{c['id']}: photo loads")
        nxt = pg.locator(".vet-s-vysetreni .quiz-next")
        r.ok(nxt.is_disabled(), f"{c['id']}: no going on before an examination")
        r.ok(pg.locator(".vet-room-wrap .vet-exam").count() == len(V["vysetreni"]), f"{c['id']}: all examinations in the room")
        pg.wait_for_function("() => { const i = document.querySelector('.vet-cat img'); return i && i.complete && i.naturalWidth > 0; }", timeout=5000)
        r.ok(pg.locator(".vet-cat img").evaluate("i => i.complete && i.naturalWidth > 0") and
             pg.locator(".vet-cat img").get_attribute("src") == f"images/veterina/vyrezy/{c['id']}.webp", f"{c['id']}: cut-out loads")
        r.ok(pg.locator(".vet-exam:disabled").count() == len(V["vysetreni"]), f"{c['id']}: tools wait until the cat is on the table")
        pg.click(".vet-cat"); pg.wait_for_timeout(50)
        r.ok(pg.locator(".vet-room.is-on-table").count() == 1, f"{c['id']}: the cat is on the table")
        if c.get("strach"):
            S = V["strach"]; box = pg.locator(".vet-strach")
            r.ok(box.count() == 1 and c["strach"] in box.inner_text() and S["jak"] in box.inner_text(), f"{c['id']}: frightened, signs shown")
            r.ok(box.locator("img").evaluate("i => i.complete && i.naturalWidth > 0"), f"{c['id']}: frightened-cat photo loads")
            r.ok(pg.locator(".vet-exam:disabled").count() == len(V["vysetreni"]), f"{c['id']}: no examining a frightened cat")
            for i, w in enumerate(S["spatne"]):
                box.locator(f"[data-option='strach-{i}']").click()
                r.ok(w["proc"] in box.locator(".vet-fb").inner_text(), f"{c['id']}: why not frightened answer {i}")
            box.locator("[data-option='spravne']").click()
            r.ok(S["spravne"]["proc"] in box.inner_text() and S["doma"] in box.inner_text(), f"{c['id']}: the safe first step and the note for home")
        else:
            r.ok(pg.locator(".vet-strach").count() == 0, f"{c['id']}: calm cat, no frightened step")
        r.ok(pg.locator(".vet-exam:disabled").count() == 0, f"{c['id']}: tools ready")
        for v in V["vysetreni"]:
            pg.click(f".vet-exam[data-exam='{v['id']}']")
            t = pg.locator(f"[data-nalez='{v['id']}'] .card-p").inner_text()
            r.ok(t == c["nalezy"].get(v["id"], V["nic"]), f"{c['id']}/{v['id']}: finding")
        pg.click(f".vet-exam[data-exam='{V['vysetreni'][0]['id']}']")
        r.ok(pg.locator("[data-nalez]").count() == len(V["vysetreni"]), f"{c['id']}: a second tap does not repeat the finding")
        r.ok(not nxt.is_disabled(), f"{c['id']}: can go on"); nxt.click(); pg.wait_for_timeout(50)
        opts = pg.eval_on_selector_all(".vet-s-coje [data-option]", "els => els.map(e => [e.dataset.option, e.textContent])")
        r.ok(sorted(o for o, _ in opts) == sorted(c["moznosti"]) and all(t == cards[o]["cs"] for o, t in opts), f"{c['id']}: three cards")
        r.ok(pg.locator(".vet-s-pomuze").count() == 0, f"{c['id']}: treatment not shown yet")
        for o in c["moznosti"]:
            if o == c["nemoc"]: continue
            pg.click(f".vet-s-coje [data-option='{o}']")
            fb = pg.locator(".vet-s-coje .vet-fb").inner_text()
            r.ok(ui["vetSpatne"] in fb and c["proc"][o] in fb, f"{c['id']}: why not {o}")
            r.ok(pg.locator(f".vet-s-coje [data-option='{o}']").is_disabled(), f"{c['id']}: {o} cannot be tried again")
        pg.click(f".vet-s-coje [data-option='{c['nemoc']}']")
        r.ok(ui["vetSpravne"] in pg.locator(".vet-s-coje .vet-fb").inner_text() and pg.locator(".vet-s-pomuze").count() == 1, f"{c['id']}: right card, on to treatment")
        texts = dict(pg.eval_on_selector_all(".vet-s-pomuze [data-option]", "els => els.map(e => [e.dataset.option, e.textContent])"))
        r.ok(texts.get("lecba") == c["lecba"] and [texts.get(f"spatne-{i}") for i in (0, 1)] == [w["text"] for w in c["spatne"]], f"{c['id']}: three treatments")
        for i, w in enumerate(c["spatne"]):
            pg.click(f".vet-s-pomuze [data-option='spatne-{i}']")
            r.ok(w["proc"] in pg.locator(".vet-s-pomuze .vet-fb").inner_text(), f"{c['id']}: why not treatment {i}")
        r.ok(pg.locator(".vet-s-konec").count() == 0, f"{c['id']}: no end before the right treatment")
        pg.click(".vet-s-pomuze [data-option='lecba']"); pg.wait_for_timeout(50)
        need, also = c["osetreni"], c["osetreniNavic"]
        if need or also:
            s5 = pg.locator(".vet-s-osetri")
            r.ok(s5.count() == 1 and s5.locator(".vet-room").count() == 1 and pg.locator(".vet-s-konec").count() == 0, f"{c['id']}: Ošetři kočku with the room")
            wrong = [t["id"] for t in V["lecba"] if t["id"] not in need + also + ["leky"]][0]
            s5.locator(f"[data-lecba='{wrong}']").click()
            r.ok(s5.locator(".vet-room-hint").inner_text() == ui["vetNepomuze"], f"{c['id']}: {wrong} does not help")
            s5.locator("[data-lecba='leky']").click()
            r.ok(s5.locator(".vet-leky").is_visible(), f"{c['id']}: Léky opens the drawer")
            s5.locator("[data-lek='lek-proti-alergii']").click()
            r.ok(s5.locator(".vet-room-hint").inner_text() == ui["vetNepomuze"], f"{c['id']}: lék proti alergii does not help")
            s5.locator(".vet-leky-zavrit").click()
            todo = need or also[:1]
            for i, t in enumerate(todo):
                if t.startswith("lek-"):
                    if s5.locator(".vet-leky").is_hidden(): s5.locator("[data-lecba='leky']").click()
                    s5.locator(f"[data-lek='{t}']").click()
                else:
                    if s5.locator(".vet-leky").is_visible(): s5.locator(".vet-leky-zavrit").click()
                    s5.locator(f"[data-lecba='{t}'], [data-exam='{t}']").first.click()
                last = i == len(todo) - 1
                r.ok(s5.locator(".vet-room-hint").inner_text() == (ui["vetOsetrenaHotovo"] if last else ui["vetChybi"]), f"{c['id']}: used {t}")
                r.ok((pg.locator(".vet-s-konec").count() == 1) == last, f"{c['id']}: end only after everything")
        else:
            r.ok(pg.locator(".vet-s-osetri").count() == 0, f"{c['id']}: healthy, nothing to use")
        pg.wait_for_timeout(50)
        end = pg.locator(".vet-s-konec")
        r.ok(end.count() == 1 and ui["vetHotovo"] in end.inner_text(), f"{c['id']}: end")
        r.ok((end.locator(".nemoc-pozor").count() == 1) == bool(c["pozor"]) and (not c["pozor"] or c["pozor"] in end.inner_text()), f"{c['id']}: Pozor!")
        r.ok(end.locator(f"a[href='#/veterina/nemoci/{c['nemoc']}']").count() == 1, f"{c['id']}: link to the card")
        if c.get("konec"): r.ok(c["konec"] in end.inner_text(), f"{c['id']}: its own last line")
        done.append(c["id"])
        if c["id"] == "ferda":
            r.ok(pg.locator("[data-nalez='rentgen'] .vet-nalez-obr").evaluate("i => i.naturalWidth > 0"), "ferda: dental X-ray with the X-ray finding")
            pg.screenshot(path=shot("veterina-pripad.png"), full_page=True)
        if len(done) == 2:
            pg.click(".vet-s-konec a.quiz-secondary"); pg.wait_for_timeout(150)
            r.ok(sorted(pg.eval_on_selector_all(".vet-pacient.is-cured", "els => els.map(e => e.dataset.pacient)")) == sorted(done) and pg.locator(".vet-tlapka").count() == 2, "paws on the treated cats")
            r.ok(pg.locator(".vet-slot").count() == Z0["odemknout"] and pg.locator(".vet-slot.is-full").count() == 2 and "zbývá 1 kočka" in pg.locator(".vet-do-prekvapeni").inner_text(), "paw slots: one more cat to the surprise")
            pg.click(".vet-random"); pg.wait_for_timeout(150)
            h = pg.evaluate("location.hash").split("/")[-1]
            r.ok(h in [x["id"] for x in V["pripady"]] and h not in done, f"Náhodný pacient picks an untreated cat ({h})")
            r.ok(pg.locator(".vet-prekvapeni").count() == 0, "no surprise patient before enough cures")
            r.ok(pg.locator(".vet-prenosky").count() == 0, "no carriers before Rádža is cured")

    # The surprise patient (#104): the tiger cub Rádža, in the waiting room once enough cats are cured
    Z = V["zvlastni"][0]
    pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(150)
    tile = pg.locator(".vet-prekvapeni[data-pacient='radza']")   # after all 32 cats every surprise of #131 is in the waiting room
    r.ok(len(done) >= Z["odemknout"] and tile.count() == 1 and ui["vetPrekvapeni"] in tile.inner_text() and ui["vetTajny"] in tile.inner_text(), "surprise patient shown after cures")
    r.ok("Rádža" not in tile.inner_text() and "tygr" not in tile.inner_text() and tile.locator("img").get_attribute("src") == "images/veterina/prekvapeni.svg", "a closed box: who it is shows only in the Ordinace (#131)")
    try: pg.wait_for_function("() => { const i = document.querySelector(\".vet-prekvapeni[data-pacient='radza'] img\"); return i && i.complete && i.naturalWidth > 0; }", timeout=5000)
    except Exception: pass
    r.ok(tile.locator("img").evaluate("i => i.complete && i.naturalWidth > 0"), "surprise photo loads")
    for _ in range(12):
        pg.click(".vet-random"); pg.wait_for_timeout(60)
        r.ok(pg.evaluate("location.hash").split("/")[-1] != Z["id"], "Náhodný pacient never picks the surprise patient")
        pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(60)
    tile.click(); pg.wait_for_timeout(150)
    r.ok(pg.locator(".screen-title").inner_text() == Z["jmeno"] and Z["pribeh"] in pg.locator(".vet-patient").inner_text(), "radza: story")
    r.ok(pg.locator(".vet-prekvapeni-line").inner_text() == ui["vetPrekvapeni"] + " " + ui["vetPrekvapeniText"], "radza: the surprise line in the Ordinace")
    r.ok(pg.locator(".vet-room-hint").inner_text() == Z["naStul"], "radza: put him on the table")
    pg.wait_for_function("() => { const i = document.querySelector('.vet-cat img'); return i && i.complete && i.naturalWidth > 0; }", timeout=5000)
    pg.click(".vet-cat"); pg.wait_for_timeout(50)
    box = pg.locator(".vet-strach")
    r.ok(Z["strach"] in box.inner_text() and V["strach"]["jak"] not in box.inner_text(), "radza: his own signs, not the cat ones")
    r.ok(box.locator("img").get_attribute("src") == f"images/veterina/{Z['strachFoto']}.webp" and box.locator("img").evaluate("i => i.naturalWidth > 0"), "radza: hissing tiger photo")
    r.ok(Z["texty"]["vetStrachH"] in box.inner_text() and Z["strachOtazka"] in box.inner_text(), "radza: Rádža se bojí, not kočka")
    for i, w in enumerate(Z["strachSpatne"]):
        box.locator(f"[data-option='strach-{i}']").click()
        r.ok(w["text"] in box.inner_text() and w["proc"] in box.locator(".vet-fb").inner_text(), f"radza: why not frightened answer {i}")
    box.locator("[data-option='spravne']").click()
    r.ok(Z["strachSpravne"]["proc"] in box.inner_text() and V["strach"]["doma"] not in box.inner_text(), "radza: step back and call the vet and keepers")
    for v in V["vysetreni"]:
        pg.click(f".vet-exam[data-exam='{v['id']}']")
        r.ok(pg.locator(f"[data-nalez='{v['id']}'] .card-p").inner_text() == Z["nalezy"].get(v["id"], V["nic"]), f"radza/{v['id']}: finding")
    r.ok(pg.locator(".vet-s-vysetreni .quiz-next").inner_text() == Z["vim"], "radza: own next button")
    pg.click(".vet-s-vysetreni .quiz-next"); pg.wait_for_timeout(50)
    q = pg.locator(".vet-s-coje")
    r.ok(Z["otazka"] in q.inner_text() and pg.locator(".vet-s-pomuze").count() == 0, "radza: what he needs, no diagnosis")
    for i, w in enumerate(Z["spatne"]):
        q.locator(f"[data-option='spatne-{i}']").click()
        r.ok(w["proc"] in q.locator(".vet-fb").inner_text(), f"radza: why not answer {i}")
    q.locator("[data-option='potrebuje']").click(); pg.wait_for_timeout(50)
    s5 = pg.locator(".vet-s-osetri")
    r.ok(s5.count() == 1 and Z["osetriNadpis"] in s5.inner_text() and Z["texty"]["vetOsetriIntro"] in s5.inner_text(), "radza: Ošetři Rádžu")
    s5.locator("[data-lecba='operace']").click()
    r.ok(s5.locator(".vet-room-hint").inner_text() == Z["texty"]["vetNepomuze"], "radza: a wrong item says so in his words")
    for i, t in enumerate(Z["osetreni"]):
        s5.locator(f"[data-lecba='{t}']").click()
        r.ok((pg.locator(".vet-s-konec").count() == 1) == (i == len(Z["osetreni"]) - 1), f"radza: used {t}")
    end = pg.locator(".vet-s-konec")
    r.ok(Z["hotovo"] in end.inner_text() and Z["pozor"] in end.inner_text() and end.locator("a.part-link").count() == 0, "radza: end, Pozor!, no card link")
    kl = [l for l in pg.locator(".vet-game").inner_text().split("\n") if "kočk" in l.lower() and l.strip() != "Pozor! " + Z["pozor"]]
    r.ok(not kl, f"radza: the game never calls him a cat {kl}")
    pg.screenshot(path=shot("veterina-radza.png"), full_page=True)

    # the card link and Další pacient
    pg.click(".vet-s-konec .vet-dalsi"); pg.wait_for_timeout(150)
    r.ok(pg.evaluate("location.hash").startswith("#/veterina/ordinace/") and pg.evaluate("location.hash") != "#/veterina/ordinace/" + Z["id"], "Další pacient opens another case")

    # The carrier patients (#113): closed carriers once Rádža is cured; the child chooses which one to open
    pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(150)
    P = {x["id"]: x for x in V["prenosky"]}
    box = pg.locator(".vet-prenosky")
    r.ok(box.count() == 1 and ui["vetPrenoskyH"] in box.inner_text() and box.locator(".vet-prenoska").count() == 1, "one carrier in the waiting room after Rádža (#131)")
    r.ok(all(x["jmeno"] not in box.inner_text() for x in P.values()) and box.locator("img[src$='prepravka.svg']").count() == 1, "the carrier is closed: no name, no photo")
    r.ok(pg.locator("[data-pacient='radza']").count() == 0, "treated Rádža has left the waiting room")
    r.ok(box.locator(".vet-prenoska").first.get_attribute("aria-label") == ui["vetOtevrit"].replace("{n}", "1"), "a closed carrier is named for the screen reader")
    for i in range(len(P)):
        if i == 1: pg.evaluate("Veterina.cured.bodlinka = true")   # Bodlinka comes between the two carriers
        pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(120)
        closed = pg.locator(".vet-prenoska:not(.is-open)")
        r.ok(closed.count() == 1 and pg.locator(".vet-prenoska").count() == 1, f"carrier {i + 1}: one closed carrier at a time")
        closed.first.click(); pg.wait_for_timeout(150)
        Q = P[pg.evaluate("location.hash").split("/")[-1]]
        r.ok(pg.locator(".screen-title").inner_text() == Q["jmeno"] and Q["pribeh"] in pg.locator(".vet-patient").inner_text(), f"{Q['id']}: story")
        r.ok(pg.locator(".vet-room-hint").inner_text() == Q["naStul"], f"{Q['id']}: put on the table")
        pg.wait_for_function("() => { const i = document.querySelector('.vet-cat img'); return i && i.complete && i.naturalWidth > 0; }", timeout=5000)
        pg.click(".vet-cat"); pg.wait_for_timeout(50)
        r.ok(pg.locator(".vet-strach").count() == 0 and pg.locator(".vet-room-hint").inner_text() == Q["texty"]["vetNastroje"], f"{Q['id']}: no frightened step, own hint")
        for v in V["vysetreni"]:
            pg.click(f".vet-exam[data-exam='{v['id']}']")
            r.ok(pg.locator(f"[data-nalez='{v['id']}'] .card-p").inner_text() == Q["nalezy"].get(v["id"], V["nic"]), f"{Q['id']}/{v['id']}: finding")
        r.ok(pg.locator(".vet-s-vysetreni .quiz-next").inner_text() == Q["vim"], f"{Q['id']}: own next button")
        pg.click(".vet-s-vysetreni .quiz-next"); pg.wait_for_timeout(50)
        q = pg.locator(".vet-s-coje")
        r.ok(Q["otazka"] in q.inner_text() and pg.locator(".vet-s-pomuze").count() == 0, f"{Q['id']}: what it needs, no diagnosis")
        for j, w in enumerate(Q["spatne"]):
            q.locator(f"[data-option='spatne-{j}']").click()
            r.ok(w["proc"] in q.locator(".vet-fb").inner_text(), f"{Q['id']}: why not answer {j}")
        q.locator("[data-option='potrebuje']").click(); pg.wait_for_timeout(50)
        s5 = pg.locator(".vet-s-osetri")
        r.ok(Q["osetriNadpis"] in s5.inner_text() and Q["texty"]["vetOsetriIntro"] in s5.inner_text(), f"{Q['id']}: own treatment step")
        s5.locator("[data-lecba='operace']").click()
        r.ok(s5.locator(".vet-room-hint").inner_text() == Q["texty"]["vetNepomuze"], f"{Q['id']}: a wrong item says so in its words")
        for j, t in enumerate(Q["osetreni"]):
            if t.startswith("lek-"):
                s5.locator("[data-lecba='leky']").click(); s5.locator(f"[data-lek='{t}']").click(); s5.locator(".vet-leky-zavrit").click()
            else: s5.locator(f"[data-lecba='{t}'], [data-exam='{t}']").first.click()
            r.ok((pg.locator(".vet-s-konec").count() == 1) == (j == len(Q["osetreni"]) - 1), f"{Q['id']}: used {t}")
        end = pg.locator(".vet-s-konec")
        r.ok(Q["hotovo"] in end.inner_text() and Q["pozor"] in end.inner_text() and end.locator("a.part-link").count() == 0, f"{Q['id']}: end, Pozor!, no card link")
        r.ok(pg.evaluate("Veterina.zvuky.slice(-1)[0]") == {"suma": "predeni-1", "fred": "fretka"}[Q["id"]], f"{Q['id']}: its sound when treated")
        kl = [l for l in pg.locator(".vet-game").inner_text().split("\n") if "kočk" in l.lower() and l.strip() != "Pozor! " + Q["pozor"]]
        r.ok(not kl, f"{Q['id']}: the game never calls it a cat {kl}")
        pg.screenshot(path=shot(f"veterina-{Q['id']}.png"), full_page=True)
    pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(150)
    r.ok(all(pg.evaluate(f"Veterina.cured['{k}']") for k in P) and pg.locator(".vet-prenoska").count() == 0, "both carrier patients treated; they leave the waiting room")
    for _ in range(10):
        pg.click(".vet-random"); pg.wait_for_timeout(50)
        r.ok(pg.evaluate("location.hash").split("/")[-1] not in list(P) + [V["narozeniny"]["id"], V["vanoce"]["id"], V["silvestr"]["id"]], "Náhodný pacient never picks a carrier patient, the birthday guest, the Christmas or the New Year patient")
        pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(50)



    # The Christmas patient (#118): its tile only on 24–26 December; the room has a little tree; Náhodný never picks it
    X = V["vanoce"]
    days = pg.evaluate("[[12,23],[12,24],[12,25],[12,26],[12,27],[1,24]].map(d => Veterina.christmasToday(new Date(2026, d[0] - 1, d[1])))")
    r.ok(days == [False, True, True, True, False, False], f"Christmas only on 24–26 December {days}")
    pg.goto(url("/veterina/ordinace?datum=2026-12-24")); pg.wait_for_timeout(150)
    t = pg.locator(".vet-vanoce")
    r.ok(t.count() == 1 and X["dlazdice"] in t.inner_text() and t.locator(".vet-tlapka").count() == 1, "24 December: the Christmas tile, with a paw once treated")
    pg.goto(url("/veterina/ordinace?datum=2026-12-27")); pg.wait_for_timeout(150)
    r.ok(pg.locator(".vet-vanoce").count() == 0, "27 December: no Christmas tile")
    pg.goto(url("/veterina/ordinace/" + X["id"])); pg.wait_for_timeout(150)
    r.ok(pg.locator(".vet-stromecek").evaluate("i => i.complete && i.naturalWidth > 0"), "Christmas: the tree in the exam room")
    pg.goto(url("/veterina/ordinace/mourek")); pg.wait_for_timeout(150)
    r.ok(pg.locator(".vet-stromecek").count() == 0, "no tree for other patients")

    # The New Year guest (#118): his tile only on 31 December and 1 January; frightened, his own and the cat fear texts;
    # what he needs; a microchip, calming medicine also right but never required; fireworks on the table, a purr at the end
    G = V["silvestr"]
    days = pg.evaluate("[[12,30],[12,31],[1,1],[1,2],[6,1]].map(d => Veterina.newYearToday(new Date(2026, d[0] - 1, d[1])))")
    r.ok(days == [False, True, True, False, False], f"New Year only on 31 December and 1 January {days}")
    pg.goto(url("/veterina/ordinace?datum=2026-12-30")); pg.wait_for_timeout(150)
    r.ok(pg.locator(".vet-silvestr").count() == 0, "30 December: no New Year tile")
    for d in ("2026-12-31", "2027-01-01"):
        pg.goto(url("/veterina/ordinace?datum=" + d)); pg.wait_for_timeout(150)
        t = pg.locator(".vet-silvestr")
        r.ok(t.count() == 1 and G["dlazdice"] in t.inner_text() and G["kocka"] in t.inner_text(), f"{d}: the New Year tile")
    pg.wait_for_function("() => { const i = document.querySelector('.vet-silvestr img'); return i && i.complete && i.naturalWidth > 0; }", timeout=5000)
    t.click(); pg.wait_for_timeout(150)
    r.ok(pg.locator(".screen-title").inner_text() == G["jmeno"] and G["pribeh"] in pg.locator(".vet-patient").inner_text(), "silvestr: story")
    pg.wait_for_function("() => { const i = document.querySelector('.vet-cat img'); return i && i.complete && i.naturalWidth > 0; }", timeout=5000)
    n = len(pg.evaluate("Veterina.zvuky.slice()"))
    pg.click(".vet-cat"); pg.wait_for_timeout(50)
    r.ok(pg.evaluate("Veterina.zvuky.slice()")[n:] == ["ohnostroj"], "silvestr: fireworks when he is put on the table")
    box = pg.locator(".vet-strach")
    r.ok(G["strach"] in box.inner_text() and V["strach"]["jak"] in box.inner_text() and G["texty"]["vetStrachH"] in box.inner_text() and G["strachOtazka"] in box.inner_text(), "silvestr: his signs and the cat fear signs")
    r.ok(box.locator("img").get_attribute("src") == f"images/veterina/{G['strachFoto']}.webp", "silvestr: his own photo")
    for i, w in enumerate(G["strachSpatne"]):
        box.locator(f"[data-option='strach-{i}']").click()
        r.ok(w["text"] in box.inner_text() and w["proc"] in box.locator(".vet-fb").inner_text(), f"silvestr: why not frightened answer {i}")
    box.locator("[data-option='spravne']").click()
    r.ok(G["strachSpravne"]["proc"] in box.inner_text() and V["strach"]["doma"] in box.inner_text(), "silvestr: the loose towel and the note for home")
    for v in V["vysetreni"]:
        pg.click(f".vet-exam[data-exam='{v['id']}']")
        r.ok(pg.locator(f"[data-nalez='{v['id']}'] .card-p").inner_text() == G["nalezy"].get(v["id"], V["nic"]), f"silvestr/{v['id']}: finding")
    pg.click(".vet-s-vysetreni .quiz-next"); pg.wait_for_timeout(50)
    q = pg.locator(".vet-s-coje")
    r.ok(G["otazka"] in q.inner_text() and pg.locator(".vet-s-pomuze").count() == 0, "silvestr: what he needs, no diagnosis")
    for i, w in enumerate(G["spatne"]):
        q.locator(f"[data-option='spatne-{i}']").click()
        r.ok(w["proc"] in q.locator(".vet-fb").inner_text(), f"silvestr: why not answer {i}")
    q.locator("[data-option='potrebuje']").click(); pg.wait_for_timeout(50)
    s5 = pg.locator(".vet-s-osetri")
    r.ok(G["osetriNadpis"] in s5.inner_text(), "silvestr: Ošetři Silvestra")
    s5.locator("[data-lecba='leky']").click(); s5.locator("[data-lek='lek-uklidneni']").click(); s5.locator(".vet-leky-zavrit").click()
    r.ok(pg.locator(".vet-s-konec").count() == 0 and s5.locator(".vet-room-hint").inner_text() != G["texty"]["vetNepomuze"], "silvestr: calming medicine is right but not enough")
    n = len(pg.evaluate("Veterina.zvuky.slice()"))
    s5.locator("[data-lecba='mikrocip']").click(); pg.wait_for_timeout(50)
    end = pg.locator(".vet-s-konec")
    r.ok(end.count() == 1 and G["hotovo"] in end.inner_text() and G["pozor"] in end.inner_text() and G["konec"] in end.inner_text() and end.locator("a.part-link").count() == 0, "silvestr: end, Pozor!, Šťastný nový rok, no card link")
    r.ok(pg.evaluate("Veterina.zvuky.slice()")[n:] == ["predeni-1"], "silvestr: purrs when treated")
    pg.screenshot(path=shot("veterina-silvestr.png"), full_page=True)
    pg.goto(url("/veterina/ordinace")); pg.goto(url("/veterina/ordinace/silvestr")); pg.wait_for_timeout(150)
    pg.click(".vet-cat"); pg.wait_for_timeout(50); pg.locator(".vet-strach [data-option='spravne']").click()
    pg.click(".vet-exam[data-exam='lupa']"); pg.click(".vet-s-vysetreni .quiz-next"); pg.locator(".vet-s-coje [data-option='potrebuje']").click()
    pg.locator(".vet-s-osetri [data-lecba='mikrocip']").click(); pg.wait_for_timeout(50)
    r.ok(pg.locator(".vet-s-konec").count() == 1, "silvestr: the microchip alone is enough")
    pg.click(".vet-dvere-cekarna"); pg.wait_for_timeout(150)
    r.ok(pg.evaluate("location.hash") == "#/veterina/ordinace" and pg.locator(".vet-cekarna").count() >= 1, "the waiting-room door in the exam room goes back to the waiting room")

    # Advent Sundays (#118): the wreath with one more candle and one tip per Sunday; the hidden address
    # „?datum=RRRR-MM-DD“ shows any day. The four Sundays before 25 December, also when 24 December is a Sunday.
    A = V["advent"]
    days = pg.evaluate("""[[2026,11,29],[2026,12,6],[2026,12,13],[2026,12,20],[2026,12,27],[2026,11,22],[2026,11,30],
        [2023,12,3],[2023,12,24],[2027,11,28]].map(d => Veterina.adventSunday(new Date(d[0], d[1] - 1, d[2])))""")
    r.ok(days == [1, 2, 3, 4, 0, 0, 0, 1, 4, 1], f"Advent Sundays {days}")
    for n, d in enumerate(["2026-11-29", "2026-12-06", "2026-12-13", "2026-12-20"], 1):
        pg.goto(url("/veterina/ordinace?datum=" + d)); pg.wait_for_timeout(120)
        box = pg.locator(".vet-advent"); tip = A["tipy"][n - 1]
        r.ok(box.count() == 1 and A["nadpis"].replace("{n}", str(n)) in box.inner_text() and tip["text"] in box.inner_text()
             and box.locator(".vet-plamen").count() == n, f"Advent {n}: wreath with {n} candles and tip „{tip['tema']}“")
    pg.goto(url("/veterina/ordinace?datum=2026-12-13")); pg.wait_for_timeout(120)
    r.ok(pg.locator(".vet-advent").count() == 1 and pg.locator(".vet-narozeniny").count() == 1, "13 December 2026: the 3rd Advent Sunday and Bublina's birthday together")
    pg.goto(url("/veterina/ordinace?datum=2026-12-14")); pg.wait_for_timeout(120)
    r.ok(pg.locator(".vet-advent").count() == 0 and pg.locator(".vet-narozeniny").count() == 1, "test address: the day after, no wreath, still the birthday")
    pg.goto(url("/veterina/ordinace?datum=2026-12-16")); pg.wait_for_timeout(120)
    r.ok(pg.locator(".vet-advent").count() == 0 and pg.locator(".vet-narozeniny").count() == 0, "test address: an ordinary day")

    # The birthday guest (#113): only on 13–15 December by the device clock; the hidden address works on any day
    B = V["narozeniny"]
    days = pg.evaluate("[[12,12],[12,13],[12,14],[12,15],[12,16],[1,13]].map(d => Veterina.birthdayToday(new Date(2026, d[0] - 1, d[1])))")
    r.ok(days == [False, True, True, True, False, False], f"birthday only on 13–15 December {days}")
    today = pg.evaluate("Veterina.birthdayToday()")
    r.ok(pg.locator(".vet-narozeniny").count() == (1 if today else 0), "the birthday tile follows the date")
    pg.goto(url("/veterina/ordinace/" + B["id"])); pg.wait_for_timeout(200)
    r.ok(pg.locator(".screen-title").inner_text() == B["jmeno"] and B["pribeh"] in pg.locator(".vet-patient").inner_text(), "birthday: the hidden address opens the guest")
    r.ok(pg.locator(".vet-room-hint").inner_text() == B["naStul"] and pg.locator(".vet-krabice").is_disabled(), "birthday: the box waits for the cat")
    pg.wait_for_function("() => { const i = document.querySelector('.vet-cat img'); return i && i.complete && i.naturalWidth > 0; }", timeout=5000)
    pg.click(".vet-cat"); pg.wait_for_timeout(450)
    r.ok(pg.locator(".vet-room.is-on-table").count() == 1 and not pg.locator(".vet-krabice").is_disabled(), "birthday: the cat on the table, the box ready")
    pg.click(".vet-krabice"); pg.wait_for_timeout(100)
    end = pg.locator(".vet-s-konec")
    r.ok(pg.locator(".vet-krabice img").get_attribute("src").endswith("dort.svg") and B["hotovo"] in end.inner_text() and B["pozor"] in end.inner_text(), "birthday: the cake, Všechno nejlepší! and Pozor!")
    r.ok(pg.locator(".vet-krabice img").evaluate("i => i.naturalWidth > 0"), "birthday: the cake picture loads")
    pg.screenshot(path=shot("veterina-narozeniny.png"), full_page=True)
    pg.goto(url("/veterina/ordinace/mourek")); pg.wait_for_timeout(100)
    pg.click(".vet-cat"); pg.click(".vet-exam[data-exam='prohmatat']"); pg.click(".vet-s-vysetreni .quiz-next")
    pg.click(".vet-s-coje [data-option='ucpana-mocova-trubice']"); pg.click(".vet-s-pomuze [data-option='lecba']"); pg.click(".vet-s-osetri [data-lecba='cevka']"); pg.click(".vet-s-osetri [data-lecba='leky']"); pg.click(".vet-s-osetri [data-lek='lek-proti-bolesti']")
    pg.click(".vet-s-konec a.part-link"); pg.wait_for_timeout(300)
    r.ok(pg.locator("dialog.info-dialog[open]").get_attribute("data-id") == "ucpana-mocova-trubice", "the end link opens the card")
    # drag the cat onto the table; the keyboard; the treatment shelf only says it is for later
    pg.keyboard.press("Escape"); pg.goto(url("/veterina/ordinace/felix")); pg.wait_for_timeout(200)
    pg.locator(".vet-room").scroll_into_view_if_needed(); pg.evaluate("window.scrollBy(0, 200)"); pg.wait_for_timeout(100)
    cb = pg.locator(".vet-cat").bounding_box(); tb = pg.locator(".vet-table").bounding_box()
    pg.mouse.move(cb["x"] + cb["width"] / 2, cb["y"] + cb["height"] / 2); pg.mouse.down()
    pg.mouse.move(tb["x"] + tb["width"] / 2, tb["y"] + tb["height"] / 2, steps=8); pg.mouse.up(); pg.wait_for_timeout(50)
    r.ok(pg.locator(".vet-room.is-on-table").count() == 1, "the cat can be dragged onto the table")
    pg.click(".vet-lecba[data-lecba='leky']")
    r.ok(pg.locator(".vet-room-hint").inner_text() == ui["vetLecbaPolice"], "a treatment thing says it is for later")
    pg.goto(url("/veterina/ordinace/macek")); pg.wait_for_timeout(200)
    pg.focus(".vet-cat"); pg.keyboard.press("Enter"); pg.wait_for_timeout(50)
    r.ok(pg.locator(".vet-room.is-on-table").count() == 1, "the keyboard puts the cat on the table")
    # #126: paws, rank, gifts and stickers are kept on the device
    pg.reload(); pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(200)
    r.ok(pg.locator(".vet-pacient:not(.vet-prenoska) .vet-tlapka").count() == 32, "paws are kept after a reload")
    TX = HRA["texty"]
    r.ok(pg.locator(".vet-kdo").count() == 1 and TX["kdo"] in pg.locator(".vet-kdo").inner_text() and pg.locator(".vet-hodnost").count() == 0, "who is the vet: asked once")
    r.ok("ošetřil/a" in pg.locator(".vet-intro").inner_text(), "before the choice the intro says ošetřil/a")
    pg.click(".vet-kdo [data-forma='f']"); pg.wait_for_timeout(100)
    hb = pg.locator(".vet-hodnost")
    r.ok(hb.count() == 1 and "Hodnost: Primářka" in hb.inner_text() and "K hodnosti" not in hb.inner_text(), f"top rank, feminine ({hb.inner_text()})")
    pg.click(".vet-zmenit"); pg.wait_for_timeout(100); pg.click(".vet-kdo [data-forma='m']"); pg.wait_for_timeout(100)
    r.ok("Hodnost: Primář " in pg.locator(".vet-hodnost").inner_text() + " ", "the form can be changed")
    r.ok("ošetřil," in pg.locator(".vet-intro").inner_text(), "the intro follows the form: ošetřil")
    r.ok(pg.locator(".vet-darky img").count() == len(HRA["darky"]), "all gifts decorate the waiting room")
    r.ok(pg.locator(".vet-finale").count() == 0, "no finale while the new surprise patients still wait (#131, test_veterina_prekvapeni.py)")
    st = pg.evaluate("Veterina.stav.nalepky")
    for k in ("prvni", "pohotovost", "prevence", "zoo", "prenosky", "vsech", "vanoce", "silvestr"):
        r.ok(st.get(k) is True, f"sticker {k} earned")
    r.ok(pg.locator(".vet-nalepka").count() == len(HRA["nalepky"]) and pg.locator(".vet-nalepka.is-earned").count() == len(st), "the sticker board shows every sticker, earned ones in colour")
    r.ok(all(n["jak"] in pg.locator(f"[data-nalepka='{n['id']}']").inner_text() for n in HRA["nalepky"] if n["id"] not in st), "a missing sticker says how to get it")
    celkem = pg.evaluate("Veterina.stav.celkem")
    pg.click(".vet-znovu-btn"); r.ok(TX["znovuOtazka"] in pg.locator(".vet-znovu").inner_text(), "Začít znovu asks first")
    pg.click(".vet-znovu-ne"); pg.wait_for_timeout(100)
    r.ok(pg.locator(".vet-pacient:not(.vet-prenoska) .vet-tlapka").count() == 32, "Ne, hrát dál keeps the paws")
    pg.click(".vet-znovu-btn"); pg.click(".vet-znovu-ano"); pg.wait_for_timeout(150)
    r.ok(pg.locator(".vet-tlapka").count() == 0 and pg.locator(".vet-prenosky").count() == 0 and pg.locator("[data-pacient='radza']").count() == 0, "a new round: no paws, no surprises")
    r.ok(pg.evaluate("Veterina.stav.celkem") == celkem and pg.locator(".vet-darky img").count() == len(HRA["darky"]) and pg.locator(".vet-nalepka.is-earned").count() == len(st), "rank, gifts and stickers stay")
    r.ok(pg.locator(".vet-slot").count() == Z0["odemknout"] and pg.locator(".vet-slot.is-full").count() == 0 and "zbývají 3 kočky" in pg.locator(".vet-do-prekvapeni").inner_text(), "paw slots from zero")
    r.ok(pg.locator(".vet-znovu").count() == 0, "nothing to start again yet")
    def felix(page):
        page.goto(url("/veterina/ordinace")); page.goto(url("/veterina/ordinace/felix")); page.wait_for_timeout(150); page.click(".vet-cat"); page.wait_for_timeout(50)
        page.click(".vet-exam[data-exam='stetoskop']"); page.click(".vet-s-vysetreni .quiz-next")
        page.click(".vet-s-coje [data-option='preventivni-prohlidka']"); page.click(".vet-s-pomuze [data-option='lecba']"); page.wait_for_timeout(80)
    felix(pg)
    dk = HRA["podekovani"]["felix"]; pod = pg.locator(".vet-s-konec .vet-podekovani")
    r.ok(pod.count() == 1 and dk["text"] in pod.inner_text() and dk["kdo"] in pod.inner_text() and pg.locator(".vet-novy-darek").count() == 0, "felix: thank-you card, gift already in the waiting room")
    pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(150)
    r.ok(pg.locator(".vet-slot.is-full").count() == 1 and "zbývají 2 kočky" in pg.locator(".vet-do-prekvapeni").inner_text() and pg.evaluate("Veterina.stav.celkem") == celkem + 1, "a cure in the new round counts again")
    # A fresh device: the first cure brings a gift and the first sticker; the rank needs the form first
    fresh = b.new_page(viewport={"width": 1280, "height": 900}); r.watch(fresh)
    felix(fresh)
    r.ok(fmt(TX["novyDarek"], x=HRA["darky"][dk["darek"]]) in fresh.locator(".vet-s-konec").inner_text(), "fresh: a new gift")
    r.ok(fmt(TX["novaNalepka"], x="První pacient") in fresh.locator(".vet-s-konec").inner_text() and fresh.locator(".vet-povyseni").count() == 0, "fresh: the first sticker, no promotion")
    fresh.screenshot(path=shot("veterina-podekovani.png"), full_page=True)
    fresh.goto(url("/veterina/ordinace")); fresh.wait_for_timeout(150); fresh.click(".vet-kdo [data-forma='f']"); fresh.wait_for_timeout(100)
    r.ok("ošetřila," in fresh.locator(".vet-intro").inner_text() and "/a" not in fresh.locator(".vet-intro").inner_text(), "fresh: the intro says ošetřila")
    t = fresh.locator(".vet-hodnost").inner_text()
    r.ok("Hodnost: Praktikantka · vyléčeno 1" in t and "K hodnosti Asistentka ti zbývá vyléčit 4 kočky." in t, f"fresh: rank and the next one ({t})")
    r.ok(fresh.locator(".vet-darky img").count() == 1 and fresh.locator(".vet-nalepka.is-earned").count() == 1, "fresh: one gift, one sticker")
    board = fresh.locator(".vet-nalepky").inner_text()
    secret = [n for n in HRA["nalepky"] if n.get("tajna")]
    r.ok(fresh.locator(".vet-nalepka.is-secret").count() == len(secret) and all(n["nazev"] not in board and n["jak"] not in board and n["ikona"] not in board for n in secret), "fresh: surprise stickers keep their secret")
    r.ok(all(w not in board for w in ("Rádž", "Šum", "Fred", "Bublin", "Hvězdič", "Silvestr")), "fresh: the board names no surprise patient")
    fresh.screenshot(path=shot("veterina-cekarna-hra.png"), full_page=True)
    for i in range(4):   # four more cures → Asistentka, „Povýšení! Teď jsi asistentka.“
        fresh.evaluate("delete Veterina.stav.kolo.felix")
        felix(fresh)
    r.ok(fmt(TX["povyseni"], h="asistentka") in fresh.locator(".vet-s-konec").inner_text(), "fresh: promotion, rank name in lowercase")
    fresh.close()


    # Sounds (#113): sick cats meow on the table, frightened cats hiss, cured cats purr, healthy visits do not meow;
    # Rádža growls; Šuma and Fred are silent; the button switches the sounds off (kept while the browser allows it)
    zp = r.watch(b.new_page(viewport={"width": 1280, "height": 900}))
    zp.goto(url("/veterina/ordinace")); zp.evaluate("try { localStorage.removeItem('vet-zvuky') } catch (e) {}")
    def log(): return zp.evaluate("Veterina.zvuky.slice()")
    pr = V["pripady"]; karty = {k["id"]: k for k in N["items"]}
    sick = [c for c in pr if not c.get("strach") and karty[c["nemoc"]]["badge"] != "zdrava"][:2]
    for c in sick:
        n = len(log()); zp.goto(url("/veterina/ordinace/" + c["id"])); zp.wait_for_timeout(120); zp.click(".vet-cat")
        i = pr.index(c)
        r.ok(log()[n:] == [f"mnoukani-{i % 2 + 1}"], f"sound: {c['id']} meows on the table ({log()[n:]})")
    zdrava = next(c for c in pr if karty[c["nemoc"]]["badge"] == "zdrava" and not c.get("strach"))
    n = len(log()); zp.goto(url("/veterina/ordinace/" + zdrava["id"])); zp.wait_for_timeout(120); zp.click(".vet-cat")
    r.ok(log()[n:] == [], f"sound: a healthy visit ({zdrava['id']}) does not meow")
    scared = next(c for c in pr if c.get("strach"))
    n = len(log()); zp.goto(url("/veterina/ordinace/" + scared["id"])); zp.wait_for_timeout(120); zp.click(".vet-cat")
    r.ok(log()[n:] == ["syceni"], f"sound: {scared['id']} hisses when frightened")
    n = len(log()); zp.goto(url("/veterina/ordinace/radza")); zp.wait_for_timeout(120); zp.click(".vet-cat")
    r.ok(log()[n:] == ["tygr"], "sound: Rádža growls when frightened")
    for q, stul in (("suma", ["rys"]), ("fred", [])):
        n = len(log()); zp.goto(url("/veterina/ordinace/" + q)); zp.wait_for_timeout(120); zp.click(".vet-cat")
        r.ok(log()[n:] == stul, f"sound: {q} on the table {log()[n:]}")
    # a whole case ends with a purr: Felix needs no treatment
    felix = next(c for c in pr if c["id"] == "felix"); i = pr.index(felix)
    zp.goto(url("/veterina/ordinace/felix")); zp.wait_for_timeout(120); zp.click(".vet-cat")
    zp.click(".vet-exam[data-exam='lupa']"); zp.click(".vet-s-vysetreni .quiz-next")
    zp.click(f".vet-s-coje [data-option='{felix['nemoc']}']"); n = len(log()); zp.click(".vet-s-pomuze [data-option='lecba']"); zp.wait_for_timeout(50)
    r.ok(zp.locator(".vet-s-konec").count() == 1 and log()[n:] == [f"predeni-{i % 2 + 1}"], f"sound: a cured cat purrs ({log()[n:]})")
    # the button
    zp.goto(url("/veterina/ordinace/" + sick[0]["id"])); zp.wait_for_timeout(120)
    btn = zp.locator(".vet-zvuk")
    r.ok(btn.get_attribute("aria-pressed") == "true" and btn.inner_text() == ui["vetZvukZap"], "sound button: on")
    btn.click(); n = len(log()); zp.click(".vet-cat")
    r.ok(btn.get_attribute("aria-pressed") == "false" and btn.inner_text() == ui["vetZvukVyp"] and log()[n:] == [], "sound button: off, nothing plays")
    zp.goto(url("/veterina/ordinace/bublina")); zp.wait_for_timeout(120)
    r.ok(zp.locator(".vet-zvuk").get_attribute("aria-pressed") == "false", "sound button: off stays off on the next patient")
    zp.click(".vet-zvuk"); zp.click(".vet-cat"); zp.wait_for_timeout(450); n = len(log()); zp.click(".vet-krabice")
    r.ok(log()[n:] == ["predeni-2"], "sound: Bublina purrs when the box opens")
    r.ok(zp.evaluate("[...new Set(Veterina.zvuky)].every(n => true)") and all(os.path.exists(os.path.join(ROOT, "sounds", "veterina", n + ".mp3")) for n in set(log())), "sound files exist")

    ph = r.watch(b.new_page(viewport=VIEWPORTS["phone"]))
    ph.goto(url("/veterina/ordinace")); ph.wait_for_timeout(300)
    r.ok(ph.evaluate("document.documentElement.scrollWidth") <= 392, "phone waiting room: no sideways scroll")
    ph.evaluate("ATLAS_DATA.veterina.pripady.slice(0, 7).forEach(p => { Veterina.cured[p.id] = true; }); Veterina.cured.radza = true;"); ph.goto(url("/veterina/ordinace/mourek")); ph.goto(url("/veterina/ordinace")); ph.wait_for_timeout(800)
    r.ok(ph.locator(".vet-prenosky").count() == 1 and ph.evaluate("document.documentElement.scrollWidth") <= 392, "phone: carriers fit the screen")
    ph.goto(url("/veterina/ordinace?datum=2026-12-20")); ph.wait_for_timeout(300)
    r.ok(ph.locator(".vet-advent").count() == 1 and ph.evaluate("document.documentElement.scrollWidth") <= 392, "phone: the Advent wreath fits the screen")
    ph.goto(url("/veterina/ordinace?datum=2026-12-31")); ph.wait_for_timeout(300)
    r.ok(ph.locator(".vet-silvestr").count() == 1 and ph.evaluate("document.documentElement.scrollWidth") <= 392, "phone: the New Year tile fits the screen")
    ph.screenshot(path=shot("veterina-prenosky-phone.png"))
    ph.goto(url("/veterina/ordinace/pepina")); ph.wait_for_timeout(300)
    ph.click(".vet-cat")
    # The whole room fits the phone; the cabinet's things are a grid with names, big enough to tap
    rb = ph.locator(".vet-room").bounding_box()
    r.ok(rb["x"] >= 0 and rb["x"] + rb["width"] <= 391, "phone: the whole room fits the screen")
    tb = ph.locator(".vet-shelf [data-exam='stetoskop']").bounding_box()
    r.ok(tb["width"] >= 44 and tb["height"] >= 44 and ph.locator(".vet-shelf [data-exam='stetoskop'] .vet-tool-name").is_visible(), "phone: tools are big with names")
    r.ok(ph.locator(".vet-room").evaluate("e => getComputedStyle(e).touchAction") != "none", "phone: the room does not block scrolling")
    for v in ("prohmatat", "rentgen", "teplomer"): ph.click(f".vet-exam[data-exam='{v}']")
    ph.click(".vet-s-vysetreni .quiz-next"); ph.click(".vet-s-coje [data-option='zacpa']") if ph.locator(".vet-s-coje [data-option='zacpa']").count() else None
    r.ok(ph.evaluate("document.documentElement.scrollWidth") <= 392, "phone case: no sideways scroll")
    ph.screenshot(path=shot("veterina-pripad-phone.png"), full_page=True)
    b.close()
r.finish()
