# -*- coding: utf-8 -*-
"""Game elements for Na veterině (#126, Lenka 2026-12-06): ranks, stickers, thank-you cards with gifts.

Texts proofread by Lenka with the vet's view (2026-12-06). Progress is kept on the device only
(localStorage), nothing is sent and no name is stored. gen_veterina.py writes this into data/veterina.js
as `hra`.
"""

# Ranks by all cures over all rounds; the child chooses the form once (m = masculine, f = feminine).
HODNOSTI = [
    dict(od=0, m="Praktikant", f="Praktikantka"),
    dict(od=5, m="Asistent", f="Asistentka"),
    dict(od=15, m="Veterinář", f="Veterinářka"),
    dict(od=32, m="Primář", f="Primářka"),
]

# Surprises: Rádža after this many cured cats in a round (the same number as `odemknout` in veterina_pripady.py),
# the carriers after `prenosky` more.
PREKVAPENI_PO = dict(radza=3, prenosky=2)

# One surprise at a time over the round (#131, Lenka 2026-12-20): after this many cured cats in the round, the next one.
# "prenoska" = a closed carrier with Šuma or Fred inside (the child does not know which; the order is kept for the round).
# The other ids are patients in ZVLASTNI or NOVA_PREKVAPENI (veterina_pripady.py).
PREKVAPENI = [(3, "radza"), (7, "prenoska"), (11, "bodlinka"), (15, "prenoska"), (19, "kotata"), (23, "punta"), (27, "sova"), (31, "aja")]

# Gifts: own drawings in images/veterina/darky/<id>.svg (MIT, like the code).
DARKY = {
    "micek": "míček",
    "mys": "plyšová myška",
    "polstarek": "polštářek",
    "skrabadlo": "škrabadlo",
    "rybicka": "plyšová rybička",
    "tunel": "tunel",
    "pelisek": "pelíšek",
    "trava": "kočičí tráva",
    "obrazek": "obrázek od dětí",
    "tygrik": "plyšový tygřík",
}

# Thank-you card after each cure: who says it, the line, the gift. Lenka's wording 2026-12-06.
PODEKOVANI = {
    "mourek": ("Pan Dvořák", "Děkuju, že jste Mourkovi tak rychle pomohli. Pár dní zůstane u vás na klinice a pak si pro něj přijdu.", "polstarek"),
    "micka": ("Anička", "Děkuju! Klubíčka teď uklízím do krabice s víkem. Micce jsem místo nich koupila plyšovou myšku a jednu jsem přinesla i do čekárny.", "mys"),
    "tygr": ("Paní Horáková", "Děkujeme! Tygr teď bude hodně odpočívat a pak přijdeme na kontrolní rentgen.", "pelisek"),
    "bella": ("Paní Malá", "Děkujeme, že jste Belle hned pomohli. Lilie k nám domů už nikdy nedáme. Babička teď dostane kytky, které kočkám neublíží.", "trava"),
    "smudla": ("Tomáš", "Děkuju! Budu Šmudle každý den čistit očička a nosánek a hlídat, aby pila a jedla.", "obrazek"),
    "rambo": ("Pan Svoboda", "Děkuju! Rambovi se teď rána bude hojit. A objednal jsem ho na kastraci, aby se tolik nepral.", "skrabadlo"),
    "pirko": ("Dědeček Josef", "Děkuju! Každé zvíře u nás doma dostane přípravek určený pro svůj druh, i pes. A Pírkovi konečně koupím přepravku.", "micek"),
    "lizinka": ("Klárka", "Děkuju! S maminkou teď vypereme všechny deky a pelíšky, aby se blechy už nevrátily.", "obrazek"),
    "kulicka": ("Petr", "Děkuju! Kuličce dáme lék proti červům ještě několikrát, jak jste říkali.", "mys"),
    "ferda": ("Pan Novotný", "Děkuju! Ferda se z narkózy probudil a z tlamičky mu už nepáchne. Dědečkova přepravka zase posloužila.", "polstarek"),
    "ciperka": ("Slečna Jana", "Děkuju! Doma všechno uklidím a Čiperce budu dávat léky. A po každém pohlazení si umyju ruce.", "tunel"),
    "rozarka": ("Pan Kučera", "Děkuju! Teď už vím, že na popáleninu patří chladná voda, ne led. A když vařím, Rozárka do kuchyně nesmí.", "rybicka"),
    "starenka": ("Ella", "Děkuju! Stařenka bude jíst speciální krmivo a budeme chodit na kontroly. Ať je s námi ještě dlouho.", "pelisek"),
    "brumla": ("Pan Marek", "Děkuju! Teď už víme, proč Brumla tak hubla. Spolu pro ni vybereme tu nejlepší léčbu.", "polstarek"),
    "pepina": ("Paní Veselá", "Děkujeme! Pepina bude jíst přesně to, co jste jí doporučili, a přijdeme na kontrolu.", "rybicka"),
    "zrzek": ("Babička Marie", "Děkuju, že jste Zrzkovi pomohli! Jehly a nitě teď schovávám do krabičky s víkem.", "micek"),
    "bara": ("Pan Procházka", "Děkujeme! Bára teď potřebuje hodně klidu a my jí ho doma dopřejeme.", "pelisek"),
    "fifinka": ("Kuba", "Děkuju! Fifinka byla statečná. Na další očkování přijdeme i s očkovacím průkazem.", "obrazek"),
    "felix": ("Paní Šťastná", "Děkuju! Jsem ráda, že je Felix zdravý. Za rok přijdeme zase a Felix se už teď těší na pamlsek v přepravce.", "mys"),
    "liduska": ("Paní Krejčí", "Děkujeme! Liduška bude mít doma klid a teplý pelíšek. Telefon na vás máme na lednici, kdyby se koťátka začala rodit.", "pelisek"),
    "pusinka": ("Pan Hájek", "Děkuju! Budu Pusinku česat častěji, i když se jí to moc nelíbí.", "skrabadlo"),
    "bonifac": ("Paní Pokorná", "Děkuju! Bonifác teď bude nosit límec a já mu budu dávat léky do oka. Až se oko zahojí, přijdeme na kontrolu.", "rybicka"),
    "macek": ("Pan Bláha", "Děkuju! Babičce jsem vysvětlil, že Macek už nesmí dostávat pamlsky navíc. Budeme Macka vážit a víc si s ním hrát.", "micek"),
    "bobes": ("Paní Doležalová", "Děkuju! Bobešovi se teď uleví. Drápky mu budu pravidelně kontrolovat.", "polstarek"),
    "snehurka": ("Paní Říhová", "Děkuju! U nás doma se už kouřit nebude a budu častěji utírat prach.", "tunel"),
    "mates": ("Pan Zeman", "Děkuju! Mates bude jíst krmivo, které jste mu doporučili, a budu hlídat, aby dost pil.", "skrabadlo"),
    "perla": ("Paní Vondrová", "Děkuju! Perlu teď budu česat každý den. A chuchvalce už nikdy nebudu stříhat nůžkami.", "polstarek"),
    "rarasek": ("Pan Nový", "Děkuju! Konečně je to stéblo venku. Doma mu vypěstujeme kočičí trávu, aby měl co okusovat.", "trava"),
    "bertik": ("Ondra", "Děkuju! Babička se naučí dávat Bertíkovi inzulín a já jí budu pomáhat hlídat, kolik pije.", "obrazek"),
    "mina": ("Slečna Lucie", "Děkuju! Po kastraci už se konečně vyspíme, Mína i já.", "pelisek"),
    "krystof": ("Pan Malý", "Děkuju! Doufám, že Kryštof bude značkovat méně. Jídlo mu budu odměřovat a budu si s ním hodně hrát.", "micek"),
    "vrtulka": ("Paní Horáková", "Děkujeme! Vrtulka bude doma v klidu a misky i záchod jí dáme blízko pelíšku. Antibiotika jí budu dávat celou dobu, jak jste řekli.", "polstarek"),
    "radza": ("Paní Malinová", "Děkujeme! Rádža je zdravý, očkovaný a má mikročip. Teď se vrátí za mámou Sárou.", "tygrik"),
    "suma": ("Pan Kubát", "Děkuju! Šuma se vrátí do stanice. Doufáme, že se jednou, až vyroste, bude moct vrátit do šumavských lesů.", "obrazek"),
    "fred": ("Pan Novák", "Děkuju! Freda budu víc česat, aby nespolykal tolik chlupů.", "tunel"),
    "hvezdicka": ("Terezka", "Děkuju, že jste Hvězdičce na Štědrý den pomohli! Lametu jsme ze stromečku sundali.", "rybicka"),
    # New surprise patients (#131), Lenka's wording 2026-12-20
    "bodlinka": ("Pan Sýkora", "Děkuju! Bodlinka teď přezimuje v záchranné stanici. Pokud bude na jaře zdravá, vrátíme ji na naši zahradu.", "obrazek"),
    "kotata": ("Slečna Veronika", "Děkuju! Koťata u mě zůstanou, dokud nebudou dost velká na adopci. Pak jim s útulkem najdeme hodné rodiny.", "mys"),
    "punta": ("Pan Kratochvíl", "Děkuju! Adventní kalendář teď visí vysoko na skříni.", "micek"),
    "sova": ("Paní Dušková", "Děkuju! Až se sova uzdraví, vypustí ji zpátky do přírody poblíž místa, kde jsem ji našla.", "obrazek"),
    "aja": ("Pan Hora", "Děkujeme! Ája je zdravá a teď může zpátky za mámou Sněženkou.", "polstarek"),
    "silvestr": ("Majitel Silvestra", "Děkujeme! Okna budou zavřená a Silvestr bude mít za pračkou klid. A kdyby se přece jen ztratil, díky čipu nás může někdo kontaktovat.", "tunel"),
}

# Stickers: id, name, how to get it (shown on a grey sticker until earned), rule for scripts/veterina.js.
# tajna: a surprise sticker; until earned it shows only „Tajná nálepka“ and a question mark, so it does not give away
# the surprise patients or the dates (Lenka, 2026-12-06).
NALEPKY = [
    dict(id="prvni", ikona="🐾", nazev="První pacient", jak="Vyleč první kočku.", pravidlo=dict(vyleceno=1)),
    dict(id="pohotovost", ikona="🚑", nazev="Pohotovost!", jak="Vyleč všech 7 pacientů s kartičkou Pohotovost!", pravidlo=dict(badge="pohotovost")),
    dict(id="klidna-ruka", ikona="🤲", nazev="Klidná ruka", jak="Třikrát správně zvol první krok u vystrašeného zvířete.", pravidlo=dict(strach=3)),
    dict(id="prevence", ikona="💉", nazev="Prevence", jak="Ošetři všech 5 zdravých návštěv (Fifinka, Felix, Liduška, Mína, Kryštof).", pravidlo=dict(badge="zdrava")),
    dict(id="detektiv", ikona="🔍", nazev="Detektiv", jak="Desetkrát poznej nemoc napoprvé.", pravidlo=dict(napoprve=10)),
    dict(id="zoo", tajna=True, ikona="🐯", nazev="Kamarád ze zoo", jak="Ošetři tygří mládě Rádžu.", pravidlo=dict(pacienti=["radza"])),
    dict(id="prenosky", tajna=True, ikona="🧳", nazev="Obě přepravky", jak="Ošetři Šumu i Freda.", pravidlo=dict(pacienti=["suma", "fred"])),
    dict(id="narozeniny", tajna=True, ikona="🎂", nazev="Narozeniny", jak="Otevři Bublininu krabici.", pravidlo=dict(pacienti=["bublina"])),
    dict(id="vanoce", tajna=True, ikona="⭐", nazev="Vánoční pomoc", jak="Pomoz Hvězdičce.", pravidlo=dict(pacienti=["hvezdicka"])),
    dict(id="silvestr", tajna=True, ikona="🎆", nazev="Silvestrovská odvaha", jak="Pomoz Silvestrovi.", pravidlo=dict(pacienti=["silvestr"])),
    dict(id="vsech", ikona="🏆", nazev="Všech 32", jak="Vyleč všechny kočky v čekárně.", pravidlo=dict(vsechny=True)),
]

# Screen texts. {h} = rank name, {n} = a number with its noun in the right form (see `tvary`).
TEXTY = dict(
    kdo="Kdo dnes ordinuje?",
    kdoM="Veterinář", kdoF="Veterinářka", zmenit="Změnit",
    hodnost="Hodnost: {h} · vyléčeno {v}",
    kDalsi="K hodnosti {h} ti zbývá vyléčit {n}.",   # „vyléčit 1 kočku / 2 kočky / 5 koček“
    povyseni="Povýšení! Teď jsi {h}.",                # rank name in lowercase inside the sentence (Lenka)
    doPrekvapeni="Do překvapení {zbyva} {n}.",        # „zbývá 1 kočka / zbývají 2 kočky / zbývá 5 koček“
    # finale: everyone in the round is cured (#131); it replaces the earlier „vsichni“ line. „ošetřeni“ (Lenka, 2026-12-20)
    finale="Všichni pacienti jsou ošetřeni! Vytiskni si diplom.", diplomH="Diplom", diplomM="Veterinář roku", diplomF="Veterinářka roku", diplomZa="za ošetření všech pacientů v ordinaci",
    znovu="Začít znovu",
    znovuOtazka="Opravdu začít znovu? Tlapky a překvapení se vymažou. Hodnost, nálepky a dárky zůstanou.",
    znovuAno="Ano, začít znovu", znovuNe="Ne, hrát dál",
    nalepkyH="Moje nálepky", novaNalepka="Nová nálepka: {x}!",
    tajnaNazev="Tajná nálepka", tajnaJak="Je to překvapení. Uvidíš ji, až ji získáš.",
    podekovaniH="Poděkování", novyDarek="Nový dárek do čekárny: {x}!",
    tvary=dict(nom=["kočka", "kočky", "koček"], acc=["kočku", "kočky", "koček"]),
)
