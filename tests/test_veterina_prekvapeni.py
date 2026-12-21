"""Surprises one at a time (#131): the schedule in hra.prekvapeni (3 Rádža · 7 carrier · 11 Bodlinka · 15 carrier ·
19 koťata · 23 Punťa · 27 sova · 31 Ája), the paw slots always count down to the next one, one closed carrier at a time
(who is inside is kept for the round, also after a reload), the five new surprise patients played through with their own
wording, sounds and thank-you cards, the finale with the printable diploma „Veterinář/ka roku“, and „Začít znovu“."""
import os, sys, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

def fmt(s, **v): return re.sub(r"\{(\w+)\}", lambda m: str(v[m.group(1)]), s)
r = Run("veterina prekvapeni")
with sync_playwright() as p:
    b = browser(p); pg = r.watch(b.new_page(viewport={"width": 1280, "height": 900}))
    pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(300)
    pg.evaluate("try { localStorage.clear() } catch (e) {}"); pg.reload(); pg.wait_for_timeout(300)
    V = pg.evaluate("ATLAS_DATA.veterina"); ui = pg.evaluate("ATLAS_DATA.ui"); HRA = V["hra"]; TX = HRA["texty"]
    Q = pg.evaluate("ATLAS_DATA.zaverecny.ui")
    PLAN = HRA["prekvapeni"]; NOVA = {z["id"]: z for z in V["nova"]}; P = [x["id"] for x in V["prenosky"]]
    ids = [c["id"] for c in V["pripady"]]
    r.ok([n for n, _ in PLAN] == sorted(n for n, _ in PLAN) and PLAN[-1][0] < len(ids), "the schedule goes up and ends before the last cat")

    # cure(n, upto): the first n cats cured; the surprises before plan index `upto` treated (None: those that came before n)
    def cure(n, upto=0):
        pg.evaluate("""([n, upto]) => { const V = ATLAS_DATA.veterina, P = V.hra.prekvapeni;
            Object.keys(Veterina.cured).forEach(k => delete Veterina.cured[k]);
            V.pripady.slice(0, n).forEach(p => { Veterina.cured[p.id] = true; });
            let k = 0; const nos = Veterina.stav.prenosky || [];
            P.forEach((x, i) => { const id = x[1] === 'prenoska' ? nos[k++] : x[1]; if (upto === null ? x[0] < n : i < upto) Veterina.cured[id] = true; }); }""", [n, upto])
        pg.goto(url("/veterina/ordinace/" + ids[0])); pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(120)
    def tiles(): return pg.eval_on_selector_all(".vet-prekvapeni:not(.vet-narozeniny):not(.vet-vanoce):not(.vet-silvestr)", "els => els.map(e => e.dataset.pacient)")
    def nic_neprozrazeno(n):
        tx = pg.locator("main").first.inner_text()
        r.ok(all(z["jmeno"] not in tx and z["uvod"] not in tx for z in V["nova"]) and V["zvlastni"][0]["jmeno"] not in tx, f"{n} cured: the waiting room gives away no surprise patient")
    def odpocet(n, cil, od):
        zbyva = cil - n; word = "zbývají" if 2 <= zbyva <= 4 else "zbývá"
        r.ok(pg.locator(".vet-slot").count() == cil - od and pg.locator(".vet-slot.is-full").count() == n - od and
             f"{word} {zbyva} " in pg.locator(".vet-do-prekvapeni").inner_text(), f"{n} cured: paw slots count down to the next surprise at {cil}")
    pg.evaluate("Veterina.stav.prenosky")   # drawn on the first render

    # A: the child treats every surprise as soon as it comes: one surprise at each threshold, none in between
    for n in range(0, len(ids) + 1):
        cure(n, None)
        due = [(k, pid) for k, pid in PLAN if k == n]
        r.ok(tiles() == [pid for _, pid in due if pid != "prenoska"], f"A {n} cured: surprise patients {tiles()}")
        r.ok(pg.locator(".vet-prenoska").count() == sum(1 for _, pid in due if pid == "prenoska"), f"A {n} cured: carriers")
        r.ok(len(tiles()) + pg.locator(".vet-prenoska").count() <= 1, f"A {n} cured: at most one surprise in the waiting room")
        r.ok(pg.locator(".vet-tajny").count() == len(tiles()), f"A {n} cured: a surprise patient is a closed box")
        nic_neprozrazeno(n)
        nxt = [k for k, _ in PLAN if k > n]
        if nxt: odpocet(n, nxt[0], max([0] + [k for k, _ in PLAN if k <= n]))
        else: r.ok(pg.locator(".vet-do-prekvapeni").count() == 0, f"A {n} cured: no next surprise")
        if n in (7, 15):
            box = pg.locator(".vet-prenosky")
            r.ok(ui["vetPrenoskaText1"] in box.inner_text() and box.locator("img[src$='prepravka.svg']").count() == 1 and
                 all(x not in box.inner_text() for x in ("Šuma", "Fred")), f"A {n} cured: one closed carrier, nothing given away")
            r.ok(box.locator(".vet-jmeno").inner_text() == ui["vetPrenoska"].replace("{n}", "1" if n == 7 else "2"), f"A {n} cured: carrier number")
        if n == 11:
            t = pg.locator("[data-pacient='bodlinka']")
            r.ok(ui["vetPrekvapeni"] in t.inner_text() and ui["vetTajny"] in t.inner_text() and t.get_attribute("aria-label") == ui["vetOtevritPrekvapeni"], "11 cured: Bodlinka's closed box")
            pg.wait_for_timeout(200)
            r.ok(t.locator("img").evaluate("i => i.complete && i.naturalWidth > 0"), "the box picture loads")
            pg.screenshot(path=shot("veterina-prekvapeni-11.png"), full_page=True)

    # B: the child leaves Rádža waiting: the next surprises wait behind her, the countdown stops once the next is earned
    for n in range(3, len(ids) + 1):
        cure(n, 0)
        r.ok(tiles() == ["radza"] and pg.locator(".vet-prenoska").count() == 0, f"B {n} cured: only Rádža waits")
        if n < 7: odpocet(n, 7, 3)
        else: r.ok(pg.locator(".vet-do-prekvapeni").count() == 0, f"B {n} cured: no countdown, the carrier waits for Rádža")
    cure(20, 1)
    r.ok(pg.locator(".vet-prenoska").count() == 1 and tiles() == [], "Rádža treated: the carrier comes next")
    cure(20, 3)
    r.ok(pg.locator(".vet-prenoska").count() == 1 and tiles() == [] and pg.locator(".vet-prenoska .vet-jmeno").inner_text() == ui["vetPrenoska"].replace("{n}", "2"), "then the second carrier")

    # Who is in which carrier is kept for the round, also after a reload; an opened one shows who it is
    cure(7, 1)
    first = pg.evaluate("Veterina.stav.prenosky[0]")
    pg.click(".vet-prenoska"); pg.wait_for_timeout(150)
    r.ok(pg.evaluate("location.hash").endswith("/" + first), f"the first carrier holds {first}")
    pg.reload(); pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(200)
    r.ok(pg.locator(".vet-prenoska.is-open").get_attribute("data-pacient") == first and pg.evaluate("Veterina.stav.prenosky[0]") == first, "after a reload: the same carrier, still open")
    cure(15, 3)
    r.ok(pg.locator(".vet-prenoska:not(.is-open)").get_attribute("data-pacient") != first, "15 cured: the second carrier is the other animal")
    # An opened surprise patient that is not treated yet shows who it is
    cure(11, 2)
    pg.click("[data-pacient='bodlinka']"); pg.wait_for_timeout(150); pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(150)
    t = pg.locator("[data-pacient='bodlinka']")
    r.ok(t.count() == 1 and "vet-tajny" not in t.get_attribute("class") and NOVA["bodlinka"]["uvod"] in t.inner_text() and NOVA["bodlinka"]["kocka"] in t.inner_text(), "an opened surprise shows its photo, line and name")

    # Náhodný pacient never picks a new surprise patient
    cure(len(ids) - 1)
    for _ in range(8):
        pg.click(".vet-random"); pg.wait_for_timeout(50)
        r.ok(pg.evaluate("location.hash").split("/")[-1] not in NOVA, "Náhodný pacient never picks a new surprise patient")
        pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(50)

    # Each new surprise patient played through
    zv = pg.evaluate("() => { try { localStorage.removeItem('vet-zvuky') } catch (e) {} }")
    def log(): return pg.evaluate("Veterina.zvuky.slice()")
    order = [pid for _, pid in PLAN]
    for z in V["nova"]:
        cure(len(ids) - 1, order.index(z["id"]))   # every surprise before it treated: it is the one in the waiting room
        pg.click(f"[data-pacient='{z['id']}']"); pg.wait_for_timeout(150)
        r.ok(pg.locator(".screen-title").inner_text() == z["jmeno"] and z["pribeh"] in pg.locator(".vet-patient").inner_text(), f"{z['id']}: story")
        r.ok(pg.locator(".vet-prekvapeni-line").inner_text() == ui["vetPrekvapeni"] + " " + z["uvod"], f"{z['id']}: its surprise line in the Ordinace")
        r.ok(pg.locator(".vet-patient img").evaluate("i => i.complete && i.naturalWidth > 0"), f"{z['id']}: photo loads")
        r.ok(pg.locator(".vet-room-hint").inner_text() == z["naStul"], f"{z['id']}: put on the table")
        r.ok(pg.locator(".vet-cat").get_attribute("aria-label") == z["texty"]["vetPolozit"], f"{z['id']}: own words for the table")
        pg.wait_for_function("() => { const i = document.querySelector('.vet-cat img'); return i && i.complete && i.naturalWidth > 0; }", timeout=5000)
        n = len(log()); pg.click(".vet-cat"); pg.wait_for_timeout(50)
        if z.get("strach"):
            r.ok(log()[n:] == [z["zvuk"]], f"{z['id']}: its sound when frightened ({log()[n:]})")
            box = pg.locator(".vet-strach")
            r.ok(z["strach"] in box.inner_text() and V["strach"]["jak"] not in box.inner_text() and z["strachOtazka"] in box.inner_text(), f"{z['id']}: its own signs and question")
            r.ok(box.locator("img").get_attribute("src") == f"images/veterina/{z['strachFoto']}.webp" and box.locator("img").evaluate("i => i.naturalWidth > 0"), f"{z['id']}: frightened photo")
            r.ok(pg.locator(".vet-exam:disabled").count() == len(V["vysetreni"]), f"{z['id']}: no examining before the safe step")
            for i, w in enumerate(z["strachSpatne"]):
                box.locator(f"[data-option='strach-{i}']").click()
                r.ok(w["proc"] in box.locator(".vet-fb").inner_text(), f"{z['id']}: why not frightened answer {i}")
            box.locator("[data-option='spravne']").click()
            r.ok(z["strachSpravne"]["proc"] in box.inner_text() and V["strach"]["doma"] not in box.inner_text(), f"{z['id']}: the safe first step, no note for a pet cat")
        else:
            r.ok(log()[n:] == [z["zvuk"]] and pg.locator(".vet-strach").count() == 0, f"{z['id']}: its sound on the table ({log()[n:]})")
        r.ok(pg.locator(".vet-room-hint").inner_text() == z["texty"]["vetNastroje"], f"{z['id']}: own hint for the tools")
        for v in V["vysetreni"]:
            pg.click(f".vet-exam[data-exam='{v['id']}']")
            r.ok(pg.locator(f"[data-nalez='{v['id']}'] .card-p").inner_text() == z["nalezy"].get(v["id"], V["nic"]), f"{z['id']}/{v['id']}: finding")
        r.ok(pg.locator(".vet-s-vysetreni .quiz-next").inner_text() == z["vim"], f"{z['id']}: own next button")
        pg.click(".vet-s-vysetreni .quiz-next"); pg.wait_for_timeout(50)
        q = pg.locator(".vet-s-coje")
        r.ok(z["otazka"] in q.inner_text() and pg.locator(".vet-s-pomuze").count() == 0, f"{z['id']}: what it needs, no diagnosis")
        for i, w in enumerate(z["spatne"]):
            q.locator(f"[data-option='spatne-{i}']").click()
            r.ok(w["proc"] in q.locator(".vet-fb").inner_text(), f"{z['id']}: why not answer {i}")
        q.locator("[data-option='potrebuje']").click(); pg.wait_for_timeout(50)
        r.ok(z["potrebuje"]["proc"] in q.inner_text(), f"{z['id']}: why it is right")
        s5 = pg.locator(".vet-s-osetri")
        r.ok(z["osetriNadpis"] in s5.inner_text() and z["texty"]["vetOsetriIntro"] in s5.inner_text(), f"{z['id']}: own treatment step")
        wrong = [t["id"] for t in V["lecba"] if t["id"] not in z["osetreni"] + z["osetreniNavic"] + ["leky"]][0]
        s5.locator(f"[data-lecba='{wrong}']").click()
        r.ok(s5.locator(".vet-room-hint").inner_text() == z["texty"]["vetNepomuze"], f"{z['id']}: a wrong item says so in its words")
        todo = z["osetreni"] or z["osetreniNavic"][:1]
        for j, t in enumerate(todo):
            if t.startswith("lek-"):
                if s5.locator(".vet-leky").is_hidden(): s5.locator("[data-lecba='leky']").click()
                s5.locator(f"[data-lek='{t}']").click()
                if s5.locator(".vet-leky").is_visible(): s5.locator(".vet-leky-zavrit").click()
            else: s5.locator(f"[data-lecba='{t}'], [data-exam='{t}']").first.click()
            last = j == len(todo) - 1
            r.ok((pg.locator(".vet-s-konec").count() == 1) == last, f"{z['id']}: used {t}")
            if last: r.ok(s5.locator(".vet-room-hint").inner_text() == z["texty"]["vetOsetrenaHotovo"], f"{z['id']}: done, in its words")
        end = pg.locator(".vet-s-konec")
        r.ok(z["hotovo"] in end.inner_text() and z["pozor"] in end.inner_text() and end.locator("a.part-link").count() == 0, f"{z['id']}: end, Pozor!, no card link")
        dk = HRA["podekovani"][z["id"]]
        r.ok(dk["text"] in end.inner_text() and dk["kdo"] in end.inner_text(), f"{z['id']}: thank-you card")
        r.ok(pg.locator(".vet-finale-konec").count() == 0, f"{z['id']}: no finale line while others wait")
        pg.screenshot(path=shot(f"veterina-{z['id']}.png"), full_page=True)
        pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(80)
        r.ok(pg.locator(f"[data-pacient='{z['id']}']").count() == 0, f"{z['id']}: treated, it leaves the waiting room")
        nx = order[order.index(z["id"]) + 1] if order.index(z["id"]) + 1 < len(order) else None
        r.ok(nx is None or pg.locator(".vet-prenoska" if nx == "prenoska" else f"[data-pacient='{nx}']").count() == 1, f"{z['id']}: the next surprise ({nx}) comes, as it is already earned")
        r.ok(all(os.path.exists(os.path.join(ROOT, "sounds", "veterina", x + ".mp3")) for x in set(log())), "sound files exist")

    # The last patient of the round: the finale line at the end of the case
    pg.evaluate("ATLAS_DATA.veterina.pripady.concat(ATLAS_DATA.veterina.zvlastni, ATLAS_DATA.veterina.prenosky, ATLAS_DATA.veterina.nova).forEach(p => { Veterina.cured[p.id] = true; }); delete Veterina.cured.felix;")
    pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(100)
    r.ok(pg.locator(".vet-finale").count() == 0, "one cat left: no finale yet")
    pg.goto(url("/veterina/ordinace/felix")); pg.wait_for_timeout(150); pg.click(".vet-cat"); pg.wait_for_timeout(50)
    pg.click(".vet-exam[data-exam='stetoskop']"); pg.click(".vet-s-vysetreni .quiz-next")
    pg.click(".vet-s-coje [data-option='preventivni-prohlidka']"); pg.click(".vet-s-pomuze [data-option='lecba']"); pg.wait_for_timeout(80)
    r.ok(TX["finale"] in pg.locator(".vet-finale-konec").inner_text(), "the last cure: „Všichni pacienti jsou ošetřeni! Vytiskni si diplom.“")

    # The finale in the waiting room and the diploma
    pg.goto(url("/veterina/ordinace")); pg.wait_for_timeout(150)
    if pg.locator(".vet-kdo [data-forma='f']").count(): pg.click(".vet-kdo [data-forma='f']"); pg.wait_for_timeout(100)
    fin = pg.locator(".vet-finale")
    r.ok(fin.count() == 1 and TX["finale"] in fin.inner_text() and Q["nameLabel"] in fin.inner_text() and Q["nameNote"] in fin.inner_text(), "finale: everyone cured, a name field")
    r.ok(fin.locator(".diplom").is_hidden() and fin.locator(".vet-diplom-print").is_hidden(), "the diploma waits for the button")
    pg.fill("#vet-diplom-name", "Testovací jméno"); pg.click(".vet-diplom-make"); pg.wait_for_timeout(100)
    d = fin.locator(".diplom")
    order = []; nos = pg.evaluate("Veterina.stav.prenosky").copy()
    for _, pid in PLAN: order.append(nos.pop(0) if pid == "prenoska" else pid)
    names = d.locator(".diplom-zvirata span").all_inner_texts()
    want = [next(x for x in V["zvlastni"] + V["prenosky"] + V["nova"] if x["id"] == i)["jmeno"] for i in order]
    r.ok(d.is_visible() and d.locator(".diplom-title").text_content() == TX["diplomH"] and "Testovací jméno" in d.inner_text() and d.locator(".diplom-hodnost").inner_text() == TX["diplomF"] and TX["diplomZa"] in d.inner_text(), "the diploma: Diplom, the name, Veterinářka roku, why")
    r.ok(names == want, f"the diploma shows the surprise animals in the order they came {names}")
    pg.wait_for_timeout(300)
    r.ok(d.locator(".diplom-zvirata img").evaluate_all("l => l.length > 0 && l.every(i => i.complete && i.naturalWidth > 0)"), "the animal photos on the diploma load")
    r.ok(fin.locator(".vet-diplom-print").is_visible(), "print button")
    pg.evaluate("window.print = () => { window._printed = document.body.classList.contains('print-diplom'); }")
    pg.click(".vet-diplom-print")
    r.ok(pg.evaluate("window._printed") is True, "printing shows only the diploma")
    r.ok(pg.evaluate("localStorage.getItem('vet-hra')").find("Testovací") < 0, "the name is not stored")
    pg.screenshot(path=shot("veterina-diplom.png"), full_page=True)
    pg.click(".vet-zmenit"); pg.wait_for_timeout(80); pg.click(".vet-kdo [data-forma='m']"); pg.wait_for_timeout(100)
    pg.click(".vet-diplom-make"); pg.wait_for_timeout(50)
    r.ok(pg.locator(".diplom-hodnost").inner_text() == TX["diplomM"], "Veterinář roku for the masculine form")

    # Začít znovu: a new draw of the carriers, the schedule from the start
    pg.click(".vet-znovu-btn"); pg.click(".vet-znovu-ano"); pg.wait_for_timeout(150)
    r.ok(sorted(pg.evaluate("Veterina.stav.prenosky")) == sorted(P) and pg.locator(".vet-finale").count() == 0 and tiles() == [] and pg.locator(".vet-prenoska").count() == 0, "a new round: no surprises, no finale, the carriers drawn again")

    # Phone: the finale and the diploma fit
    ph = r.watch(b.new_page(viewport=VIEWPORTS["phone"]))
    ph.goto(url("/veterina/ordinace")); ph.wait_for_timeout(200)
    ph.evaluate("ATLAS_DATA.veterina.pripady.concat(ATLAS_DATA.veterina.zvlastni, ATLAS_DATA.veterina.prenosky, ATLAS_DATA.veterina.nova).forEach(p => { Veterina.cured[p.id] = true; })")
    ph.goto(url("/veterina/ordinace/felix")); ph.goto(url("/veterina/ordinace")); ph.wait_for_timeout(300)
    ph.click(".vet-diplom-make"); ph.wait_for_timeout(300)
    r.ok(ph.evaluate("document.documentElement.scrollWidth") <= 392, "phone: the waiting room with every surprise and the diploma fits")
    ph.locator(".vet-finale").screenshot(path=shot("veterina-diplom-phone.png"))
    b.close()
r.finish()
