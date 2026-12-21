/*
 * Na veterině (#73): the vet section.
 *
 * Routes (scripts/app.js calls Veterina.render(sub, sub2)):
 *   #/veterina                  the section start: Ordinace (the game) and Kočičí nemoci
 *   #/veterina/ordinace         Ordinace, the waiting room: every patient photo, a paw 🐾 on the cats already treated
 *                               (kept only while the page is open: no points, nothing saved; Lenka 2026-11-22),
 *                               and Náhodný pacient
 *   #/veterina/ordinace/<id>    one case (ATLAS_DATA.veterina.pripady): the story, the exam room (#104: the cat's
 *                               cut-out is tapped or dragged onto the table; a frightened patient needs the safe first
 *                               step first; tools from the cabinet, ultrasound on the trolley, the X-ray room door),
 *                               the examinations (any number,
 *                               „Nic důležitého.“ when a case has no finding), „Co kočce je?“ (three cards; a wrong
 *                               one says why), „Co pomůže?“ (three answers; a wrong one says why), the end with the
 *                               case's Pozor!, a link to the card in Kočičí nemoci and the next patient
 *   #/veterina/nemoci[/<id>]    Kočičí nemoci: the cards grouped by badge (ATLAS_DATA.nemoci); a tap opens the card
 *                               in the pop-up (scripts/infocard.js); with <id> that card opens at once
 *
 * The card pop-up shows the badge, the five headings, Pozor!, the card's picture, a link to its X-ray in
 * Zajímavé rentgeny and buttons with the body parts; a body part opens its atlas card in the same pop-up,
 * with a button back to the illness.
 */
(function () {
  "use strict";
  var D = window.ATLAS_DATA || {};
  var ui = D.ui || {};

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (attrs[k] == null) return;
      if (k === "text") n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function section() { return (D.sections || []).filter(function (s) { return s.id === "veterina"; })[0] || { cs: "Na veterině" }; }
  function back(href, text) { return el("a", { "class": "back-link", href: href, text: "← " + text }); }

  function renderStart() {
    var nodes = [back("#/", ui.back || "Zpět na menu"), el("h1", { "class": "screen-title", text: section().cs })];
    var list = el("ul", { "class": "menu vet-menu" });
    list.appendChild(el("li", null, [el("a", { "class": "menu-card", href: "#/veterina/ordinace" }, [
      el("span", { "class": "menu-icon", "aria-hidden": "true", text: "🩺" }),
      el("span", { "class": "menu-label" }, [el("span", { text: ui.vetOrdinace || "Ordinace" }),
        el("span", { "class": "menu-sub", text: ui.vetOrdinaceText || "" })])])]));
    list.appendChild(el("li", null, [el("a", { "class": "menu-card", href: "#/veterina/nemoci" }, [
      el("span", { "class": "menu-icon", "aria-hidden": "true", text: "📖" }),
      el("span", { "class": "menu-label" }, [el("span", { text: ui.vetNemoci || "Kočičí nemoci" }),
        el("span", { "class": "menu-sub", text: ui.vetNemociText || "" })])])]));
    nodes.push(list);
    return nodes;
  }

  function renderNemoci(openId) {
    var N = D.nemoci || { items: [], badges: {} };
    var nodes = [back("#/veterina", ui.vetBack || "Zpět na veterinu"), el("h1", { "class": "screen-title", text: ui.vetNemoci || "Kočičí nemoci" }),
      el("p", { "class": "fig-note", text: ui.vetNemociIntro || "" })];
    Object.keys(N.badges).forEach(function (b) {
      var items = N.items.filter(function (c) { return c.badge === b; });
      if (!items.length) return;
      nodes.push(el("section", { "class": "nemoci-group", id: "skupina-" + b }, [
        el("h2", { "class": "nemoci-h badge-" + b, text: N.badges[b] }),
        el("ul", { "class": "part-nav nemoci-list" }, items.map(function (c) {
          var btn = el("button", { type: "button", "class": "part-link nemoc-btn", "data-nemoc": c.id, text: c.cs });
          btn.addEventListener("click", function () { window.InfoCard.open("nemoci", c.id); });
          return el("li", null, [btn]);
        }))]));
    });
    var last = nodes[nodes.length - 1];
    if (openId && window.InfoCard.find("nemoci", openId)) {
      last._mount = function () {
        var b = document.querySelector("[data-nemoc='" + openId + "']");
        if (b) { b.scrollIntoView({ block: "center" }); b.focus(); }
        window.InfoCard.open("nemoci", openId);
      };
    }
    return nodes;
  }


  /* ---------- Ordinace: the game ---------- */
  // Progress on this device (#126, Lenka 2026-12-06): the round (paws, opened carriers), all cures, stickers, gifts and
  // the chosen form of the ranks. Kept in localStorage when the browser allows it; nothing is sent and no name is stored.
  // „Začít znovu“ clears only the round; rank, stickers and gifts stay.
  var HRA_KEY = "vet-hra";
  var stav = { forma: null, celkem: 0, kolo: {}, otevreno: {}, vzdy: {}, nalepky: {}, darky: {}, strach: 0, napoprve: 0, prenosky: null };
  try {
    var ulozeno = JSON.parse(localStorage.getItem(HRA_KEY) || "null");
    if (ulozeno) Object.keys(stav).forEach(function (k) { if (ulozeno[k] !== undefined && ulozeno[k] !== null) stav[k] = ulozeno[k]; });
  } catch (e) { /* file:// or private mode: only while the page is open */ }
  function ulozit() { try { localStorage.setItem(HRA_KEY, JSON.stringify(stav)); } catch (e) { /* not kept */ } }
  var cured = stav.kolo;   // case id -> true in this round
  function V() { return D.veterina || { pripady: [], vysetreni: [] }; }
  function H() { return V().hra || { hodnosti: [], nalepky: [], darky: {}, podekovani: {}, texty: {}, prekvapeniPo: {} }; }
  function T(k) { return (H().texty || {})[k] || ""; }
  // „1 kočka / 2 kočky / 5 koček“ (nom), „vyléčit 1 kočku / 2 kočky / 5 koček“ (acc)
  function tvar(n, pad) {
    var f = ((H().texty || {}).tvary || {})[pad] || ["kočka", "kočky", "koček"];
    return n + " " + (n === 1 ? f[0] : n >= 2 && n <= 4 ? f[1] : f[2]);
  }
  function hodnost(n) { var r = null; (H().hodnosti || []).forEach(function (h) { if (n >= h.od) r = h; }); return r; }
  function dalsiHodnost(n) { return (H().hodnosti || []).filter(function (h) { return h.od > n; })[0]; }
  function jmenoHodnosti(h) { return h ? h[stav.forma || "m"] : ""; }
  function badgeOf(p) { var c = p.nemoc && (D.nemoci.items || []).filter(function (x) { return x.id === p.nemoc; })[0]; return c ? c.badge : null; }
  function maNalepku(x) {
    var r = x.pravidlo || {}, all = V().pripady;
    if (r.vyleceno) return stav.celkem >= r.vyleceno;
    if (r.badge) { var l = all.filter(function (p) { return badgeOf(p) === r.badge; }); return l.length > 0 && l.every(function (p) { return stav.vzdy[p.id]; }); }
    if (r.strach) return stav.strach >= r.strach;
    if (r.napoprve) return stav.napoprve >= r.napoprve;
    if (r.pacienti) return r.pacienti.every(function (id) { return stav.vzdy[id]; });
    if (r.vsechny) return all.every(function (p) { return stav.vzdy[p.id]; });
    return false;
  }
  function noveNalepky() {
    var nove = [];
    (H().nalepky || []).forEach(function (x) { if (!stav.nalepky[x.id] && maNalepku(x)) { stav.nalepky[x.id] = true; nove.push(x); } });
    return nove;
  }
  function nalepkyOznameni(nove) {
    return nove.map(function (x) { return el("p", { "class": "vet-nova-nalepka", role: "status" }, [el("span", { "class": "vet-nalepka-ikona", "aria-hidden": "true", text: x.ikona }),
      document.createTextNode(" " + fmt(T("novaNalepka"), { x: x.nazev }))]); });
  }
  // „ošetřil/a“ → „ošetřil“ or „ošetřila“ once the child has chosen the form (Lenka, 2026-12-06)
  function podleFormy(t) { return stav.forma ? String(t).replace(/(\S+?)l\/a\b/g, function (_, z) { return z + (stav.forma === "f" ? "la" : "l"); }) : t; }
  function prekreslit() { try { window.dispatchEvent(new HashChangeEvent("hashchange")); } catch (e) { location.reload(); } }
  function findCase(id) { return V().pripady.concat(V().zvlastni || [], V().prenosky || [], V().nova || [], V().vanoce ? [V().vanoce] : [], V().silvestr ? [V().silvestr] : []).filter(function (p) { return p.id === id; })[0]; }
  // The surprises (#131, Lenka 2026-12-20/21): at the thresholds in hra.prekvapeni ([cured cats in the round, id]);
  // „prenoska“ is a closed carrier, any other id a surprise patient (Rádža, the new ones). Only one surprise is in the
  // waiting room at a time: the next comes once its threshold is reached and the one before it is treated; treated
  // surprises leave the waiting room (they are on the finale diploma).
  function curedCount() { return V().pripady.filter(function (p) { return cured[p.id]; }).length; }
  function plan() { return H().prekvapeni || []; }
  function surprisePatient(id) { return (V().zvlastni || []).concat(V().nova || []).filter(function (p) { return p.id === id; })[0]; }
  // Who is in which carrier is drawn once per round and kept (stav.prenosky), so a reload does not swap them.
  function poradi() {
    var ids = (V().prenosky || []).map(function (p) { return p.id; }), o = stav.prenosky, k = 0;
    if (ids.length && (!o || o.length !== ids.length || ids.some(function (id) { return o.indexOf(id) < 0; }))) { stav.prenosky = shuffle(ids); ulozit(); }
    return plan().map(function (x) {
      var c = x[1] === "prenoska", p = c ? findCase((stav.prenosky || [])[k++]) : surprisePatient(x[1]);
      return { at: x[0], prenoska: c, n: c ? k : 0, p: p };
    }).filter(function (x) { return x.p; });
  }
  function aktualni() {
    var n = curedCount(), L = poradi();
    for (var i = 0; i < L.length; i++) { if (cured[L[i].p.id]) continue; return n >= L[i].at ? L[i] : null; }
    return null;
  }
  function surprises() { var a = aktualni(); return a && !a.prenoska ? [a.p] : []; }
  // Sounds (#113): only after a tap, a button switches them off. Sick cats meow on the table (two recordings,
  // taken in turn by the order of the cases), frightened cats hiss, cured cats purr (two recordings in turn; the third one Lenka picked was too low to hear on laptop and phone speakers),
  // Rádža growls when frightened. Healthy visits do not meow. Šuma calls on the table (a Eurasian lynx, Yle) and purrs when treated (a domestic cat's purr as a stand-in: no free lynx purr exists); Fred chatters when treated. Silvestr (New Year) hears fireworks when he is put on the table and purrs when treated.
  // The choice is kept in localStorage when the browser allows it. Veterina.zvuky logs what played (for the tests).
  var zvuky = [], ztlumeno = false;
  try { ztlumeno = localStorage.getItem("vet-zvuky") === "vypnute"; } catch (e) { /* file:// or private mode */ }
  function zvuk(name) {
    if (ztlumeno || !name) return;
    zvuky.push(name);
    try { var a = new Audio("sounds/veterina/" + name + ".mp3"); var pr = a.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) { /* no audio */ }
  }
  function zvukyFor(p) {
    var i = V().pripady.indexOf(p), card = p.nemoc && (D.nemoci.items || []).filter(function (c) { return c.id === p.nemoc; })[0];
    if (p.id === "radza") return { strach: "tygr" };
    if (p.id === "suma") return { stul: "rys", hotovo: "predeni-1" };   // a lynx call on the table; a purr when treated (Lenka)
    if (p.id === "fred") return { hotovo: "fretka" };
    if (V().vanoce && p.id === V().vanoce.id) return { stul: "mnoukani-1", hotovo: "predeni-2" };
    if (V().silvestr && p.id === V().silvestr.id) return { strach: "ohnostroj", hotovo: "predeni-1" };   // fireworks when he is put on the table
    if (p.zvuk) return p.strach ? { strach: p.zvuk } : { stul: p.zvuk };   // #131: the hedgehog, kittens, dog on the table; the owl and Ája when frightened
    if (i < 0) return {};
    return { stul: card && card.badge === "zdrava" ? null : "mnoukani-" + (i % 2 + 1), strach: "syceni", hotovo: "predeni-" + (i % 2 + 1) };
  }
  function zvukButton() {
    var b = el("button", { type: "button", "class": "vet-zvuk", "aria-pressed": String(!ztlumeno) });
    function show() { b.textContent = ztlumeno ? (ui.vetZvukVyp || "🔇 Zvuky vypnuté") : (ui.vetZvukZap || "🔊 Zvuky zapnuté"); b.setAttribute("aria-pressed", String(!ztlumeno)); }
    b.addEventListener("click", function () {
      ztlumeno = !ztlumeno; show();
      try { localStorage.setItem("vet-zvuky", ztlumeno ? "vypnute" : "zapnute"); } catch (e) { /* not kept */ }
    });
    show(); return b;
  }

  // The carrier patients (#113): a closed carrier in the waiting room; the child does not know who is inside (#131: one at a time).
  var opened = stav.otevreno;
  // The next surprise and how many cats are left to it (the paw slots in the waiting room). No countdown while the
  // next surprise is already earned and only waits for the one in the waiting room to be treated.
  function pristiPrekvapeni() {
    var n = curedCount(), L = poradi(), od = 0, ceka = false;
    for (var i = 0; i < L.length; i++) {
      var x = L[i];
      if (cured[x.p.id]) { od = x.at; continue; }
      if (n >= x.at) { if (ceka) return null; ceka = true; od = x.at; continue; }
      return { od: Math.min(od, n), cil: x.at, n: n };
    }
    return null;
  }
  function carriers() { var a = aktualni(); return a && a.prenoska ? [a] : []; }
  // Everyone in the round is cured: the regular cats and every surprise (#131 finale).
  function vsichniOsetreni() {
    return V().pripady.concat(V().zvlastni || [], V().prenosky || [], V().nova || []).every(function (p) { return cured[p.id]; });
  }
  // The birthday guest (#113): only on the days in narozeniny.dny by the device clock; „#/veterina/ordinace/<id>“ opens
  // it on any day (the hidden test address).
  // Today, or the day in the hidden test address „#/veterina/ordinace?datum=RRRR-MM-DD“ (#118), so every holiday
  // can be seen on any day.
  function dnes() {
    var m = /[?&]datum=(\d{4})-(\d{1,2})-(\d{1,2})/.exec(location.hash);
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
  }
  // Advent Sundays (#118): the four Sundays before 25 December. Returns 1–4, or 0 on any other day.
  function adventSunday(now) {
    now = now || dnes();
    if (now.getDay() !== 0) return 0;
    var xmas = new Date(now.getFullYear(), 11, 25), fourth = new Date(xmas);
    fourth.setDate(25 - (xmas.getDay() || 7));   // the last Sunday before Christmas Day
    var weeks = Math.round((fourth - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 6048e5);
    return weeks >= 0 && weeks <= 3 ? 4 - weeks : 0;
  }
  // The wreath: own drawing in code (MIT), n candles lit.
  function venec(n) {
    var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 200 130"); svg.setAttribute("class", "vet-venec-svg"); svg.setAttribute("aria-hidden", "true");
    var h = '<ellipse cx="100" cy="104" rx="88" ry="20" fill="#2f6b3a"/><ellipse cx="100" cy="100" rx="84" ry="18" fill="#3f8a4b"/>' +
      '<g fill="#b5562a">' + [30, 62, 100, 138, 170].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (i % 2 ? 112 : 96) + '" r="5"/>'; }).join("") + '</g>';
    [44, 82, 118, 156].forEach(function (x, i) {
      var lit = i < n, y = i % 2 ? 46 : 40;
      h += '<rect x="' + (x - 9) + '" y="' + y + '" width="18" height="' + (100 - y) + '" rx="4" fill="' + (lit ? "#f3d9e6" : "#e6e1dc") + '" stroke="#2b2420" stroke-width="2.5"/>' +
        '<path d="M' + x + ' ' + y + 'v-6" stroke="#2b2420" stroke-width="2"/>' +
        (lit ? '<path class="vet-plamen" d="M' + x + ' ' + (y - 6) + 'c-7-8 0-16 0-24 7 8 7 16 0 24z" fill="#ffcc3d" stroke="#b5562a" stroke-width="2"/>' : "");
    });
    svg.innerHTML = h;
    return svg;
  }
  // The Christmas patient (#118): only on the days in vanoce.dny.
  function christmasToday(now) {
    var X = V().vanoce; now = now || dnes();
    return !!X && X.dny.some(function (d) { return d[0] === now.getMonth() + 1 && d[1] === now.getDate(); });
  }
  // The New Year guest (#118): only on the days in silvestr.dny (31 December and 1 January).
  function newYearToday(now) {
    var G = V().silvestr; now = now || dnes();
    return !!G && G.dny.some(function (d) { return d[0] === now.getMonth() + 1 && d[1] === now.getDate(); });
  }
  function birthdayToday(now) {
    var B = V().narozeniny; now = now || dnes();
    return !!B && B.dny.some(function (d) { return d[0] === now.getMonth() + 1 && d[1] === now.getDate(); });
  }
  function card(id) { return window.InfoCard.find("nemoci", id) || { cs: id }; }
  function fmt(s, v) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function randomCase(except) {
    var all = V().pripady.filter(function (p) { return p.id !== except; });
    var open = all.filter(function (p) { return !cured[p.id]; });
    var from = open.length ? open : all;
    return from[Math.floor(Math.random() * from.length)];
  }
  function goRandom(except) { var p = randomCase(except); if (p) location.hash = "#/veterina/ordinace/" + p.id; }

  function renderCekarna() {
    var nodes = [back("#/veterina", ui.vetBack || "Zpět na veterinu"), el("h1", { "class": "screen-title", text: ui.vetOrdinace || "Ordinace" })];
    var rnd = el("button", { type: "button", "class": "quiz-open vet-random", text: "🎲 " + (ui.vetNahodny || "Náhodný pacient") });
    rnd.addEventListener("click", function () { goRandom(); });
    nodes.push(el("div", { "class": "screen-head" }, [el("h2", { "class": "vet-h", text: ui.vetCekarna || "Čekárna" }), rnd]));
    nodes.push(el("p", { "class": "fig-note vet-intro", text: podleFormy(ui.vetCekarnaIntro || "") }));
    cekarnaHra(nodes);
    // #131 (Lenka): a surprise patient comes as a closed box; who it is shows only in the Ordinace, then on the tile too.
    surprises().forEach(function (z) {
      if (!opened[z.id]) {
        nodes.push(el("a", { "class": "vet-prekvapeni vet-tajny", href: "#/veterina/ordinace/" + z.id, "data-pacient": z.id, "aria-label": ui.vetOtevritPrekvapeni || "Otevřít překvapení" }, [
          el("img", { src: "images/veterina/prekvapeni.svg", alt: "" }),
          el("span", null, [el("strong", { text: ui.vetPrekvapeni || "Překvapení!" }), document.createTextNode(" " + (ui.vetTajny || ""))])]));
        return;
      }
      nodes.push(el("a", { "class": "vet-prekvapeni" + (cured[z.id] ? " is-cured" : ""), href: "#/veterina/ordinace/" + z.id, "data-pacient": z.id }, [
        el("img", { src: "images/veterina/" + z.foto + ".webp", alt: "" }),
        el("span", null, [el("strong", { text: ui.vetPrekvapeni || "Překvapení!" }), document.createTextNode(" " + (z.uvod || ui.vetPrekvapeniText || "")),
          el("span", { "class": "vet-jmeno", text: z.kocka }),
          cured[z.id] ? el("span", { "class": "vet-tlapka", role: "img", "aria-label": ui.vetOsetreno || "ošetřeno", text: "🐾" }) : null])]));
    });
    var an = adventSunday(), A = V().advent;
    if (an && A) {
      var tip = A.tipy[an - 1];
      nodes.push(el("section", { "class": "vet-advent", "aria-label": fmt(A.nadpis, { n: an }) }, [venec(an),
        el("div", null, [el("h2", { "class": "card-h", text: fmt(A.nadpis, { n: an }) }),
          el("p", { "class": "card-p", text: fmt(A.text, { svicky: A.svicky[an - 1] }) }),
          el("div", { "class": "nemoc-pozor", role: "note" }, [el("strong", { text: (D.nemoci.labels || {}).pozor || "Pozor!" }),
            document.createTextNode(" " + tip.tema + ": " + tip.text)])])]));
    }
    if (christmasToday()) {
      var X = V().vanoce;
      nodes.push(el("a", { "class": "vet-prekvapeni vet-vanoce" + (cured[X.id] ? " is-cured" : ""), href: "#/veterina/ordinace/" + X.id, "data-pacient": X.id }, [
        el("img", { src: "images/veterina/" + X.foto + ".webp", alt: "" }),
        el("span", null, [el("strong", { text: X.dlazdice }), el("span", { "class": "vet-jmeno", text: X.kocka }),
          cured[X.id] ? el("span", { "class": "vet-tlapka", role: "img", "aria-label": ui.vetOsetreno || "ošetřeno", text: "🐾" }) : null])]));
    }
    if (newYearToday()) {
      var G = V().silvestr;
      nodes.push(el("a", { "class": "vet-prekvapeni vet-silvestr" + (cured[G.id] ? " is-cured" : ""), href: "#/veterina/ordinace/" + G.id, "data-pacient": G.id }, [
        el("img", { src: "images/veterina/" + G.foto + ".webp", alt: "" }),
        el("span", null, [el("strong", { text: G.dlazdice }), el("span", { "class": "vet-jmeno", text: G.kocka }),
          cured[G.id] ? el("span", { "class": "vet-tlapka", role: "img", "aria-label": ui.vetOsetreno || "ošetřeno", text: "🐾" }) : null])]));
    }
    if (birthdayToday()) {
      var B = V().narozeniny;
      nodes.push(el("a", { "class": "vet-prekvapeni vet-narozeniny", href: "#/veterina/ordinace/" + B.id, "data-pacient": B.id }, [
        el("img", { src: "images/veterina/krabice-dort.svg", alt: "" }),
        el("span", null, [el("strong", { text: B.dlazdice }), el("span", { "class": "vet-jmeno", text: B.kocka })])]));
    }
    var C = carriers();
    if (C.length) {
      var zavrene = C.filter(function (x) { return !opened[x.p.id]; }).length;
      nodes.push(el("section", { "class": "vet-prenosky", "aria-label": ui.vetPrenoskyH || "Kdo je v přepravce?" }, [
        el("p", null, [el("strong", { text: (ui.vetPrekvapeni || "Překvapení!") + " " + (ui.vetPrenoskyH || "Kdo je v přepravce?") }),
          document.createTextNode(zavrene ? " " + (ui.vetPrenoskaText1 || "") : "")]),
        el("ul", { "class": "vet-cekarna" }, C.map(function (x) {
          var p = x.p, n = { n: x.n }, open = opened[p.id];
          var a = el("a", { "class": "vet-pacient vet-prenoska" + (open ? " is-open" : "") + (cured[p.id] ? " is-cured" : ""),
            href: "#/veterina/ordinace/" + p.id, "data-pacient": p.id, "aria-label": open ? p.kocka : fmt(ui.vetOtevrit || "Otevřít {n}. přepravku", n) },
            open ? [el("img", { src: "images/veterina/" + p.foto + ".webp", alt: "" }), el("span", { "class": "vet-jmeno", text: p.jmeno }),
                    el("span", { "class": "vet-kocka", text: p.kocka.slice(p.jmeno.length).replace(/^,\s*/, "") }),
                    cured[p.id] ? el("span", { "class": "vet-tlapka", role: "img", "aria-label": ui.vetOsetreno || "ošetřeno", text: "🐾" }) : null]
                 : [el("img", { src: "images/veterina/prepravka.svg", alt: "" }), el("span", { "class": "vet-jmeno", text: fmt(ui.vetPrenoska || "{n}. přepravka", n) })]);
          return el("li", null, [a]);
        }))]));
    }
    nodes.push(el("ul", { "class": "vet-cekarna" }, V().pripady.map(function (p) {
      var rest = p.kocka.slice(p.jmeno.length).replace(/^,\s*/, "");
      var a = el("a", { "class": "vet-pacient" + (cured[p.id] ? " is-cured" : ""), href: "#/veterina/ordinace/" + p.id, "data-pacient": p.id }, [
        el("img", { src: "images/veterina/" + p.foto + ".webp", alt: "", loading: "lazy" }),
        el("span", { "class": "vet-jmeno", text: p.jmeno }), el("span", { "class": "vet-kocka", text: rest }),
        cured[p.id] ? el("span", { "class": "vet-tlapka", role: "img", "aria-label": ui.vetOsetreno || "ošetřeno", text: "🐾" }) : null]);
      return el("li", null, [a]);
    })));
    cekarnaKonec(nodes);
    return nodes;
  }

  // #126: who is the vet (the form of the ranks), the rank, the gifts and the paw slots to the next surprise
  function cekarnaHra(nodes) {
    if (!(H().hodnosti || []).length) return;
    if (!stav.forma) {
      var kdo = el("section", { "class": "vet-kdo", "aria-label": T("kdo") }, [el("h2", { "class": "card-h", text: T("kdo") })]);
      var row = el("div", { "class": "quiz-actions" });
      [["m", T("kdoM")], ["f", T("kdoF")]].forEach(function (x) {
        var b = el("button", { type: "button", "class": "quiz-open", "data-forma": x[0], text: x[1] });
        b.addEventListener("click", function () { stav.forma = x[0]; ulozit(); prekreslit(); });
        row.appendChild(b);
      });
      kdo.appendChild(row); nodes.push(kdo);
    } else {
      var h = hodnost(stav.celkem), d = dalsiHodnost(stav.celkem);
      var zmenit = el("button", { type: "button", "class": "vet-zmenit", text: T("zmenit") });
      zmenit.addEventListener("click", function () { stav.forma = null; ulozit(); prekreslit(); });
      nodes.push(el("section", { "class": "vet-hodnost", "aria-label": jmenoHodnosti(h) }, [
        el("p", null, [el("strong", { text: fmt(T("hodnost"), { h: jmenoHodnosti(h), v: stav.celkem }) }), document.createTextNode(" "), zmenit]),
        d ? el("p", { "class": "fig-note", text: fmt(T("kDalsi"), { h: jmenoHodnosti(d), n: tvar(d.od - stav.celkem, "acc") }) }) : null]));
    }
    var darky = Object.keys(H().darky || {}).filter(function (k) { return stav.darky[k]; });
    if (darky.length) nodes.push(el("ul", { "class": "vet-darky" }, darky.map(function (k) {
      return el("li", null, [el("img", { src: "images/veterina/darky/" + k + ".svg", alt: H().darky[k], title: H().darky[k] })]); })));
    if (vsichniOsetreni()) nodes.push(finale());
    var pp = pristiPrekvapeni();
    if (pp) {
      var zbyva = pp.cil - pp.n, slots = [];
      for (var i = pp.od; i < pp.cil; i++) slots.push(el("span", { "class": "vet-slot" + (i < pp.n ? " is-full" : ""), "aria-hidden": "true", text: "🐾" }));
      nodes.push(el("div", { "class": "vet-do-prekvapeni" }, [el("span", { "class": "vet-sloty" }, slots),
        el("span", { text: fmt(T("doPrekvapeni"), { zbyva: zbyva >= 2 && zbyva <= 4 ? "zbývají" : "zbývá", n: tvar(zbyva, "nom") }) })]));
    }
  }
  // #131 finale: everyone in the round is cured; a printable diploma „Veterinář/ka roku“ with the surprise animals.
  // The typed name goes into the page only; nothing is stored. The name and print texts are the final quiz's.
  function finale() {
    var t = (D.zaverecny || {}).ui || {};
    var input = el("input", { type: "text", id: "vet-diplom-name", maxlength: "40", autocomplete: "off", "class": "diplom-input" });
    var make = el("button", { type: "button", "class": "quiz-next vet-diplom-make", text: t.makeDiplom || "Vytvořit diplom" });
    var printBtn = el("button", { type: "button", "class": "quiz-next vet-diplom-print", hidden: "hidden", text: t.print || "Vytisknout diplom" });
    var paper = el("div", { "class": "diplom vet-diplom", hidden: "hidden" });
    var titul = stav.forma === "f" ? T("diplomF") : stav.forma === "m" ? T("diplomM") : T("diplomM") + " / " + T("diplomF");
    var zvirata = [];   // the surprise animals in the order they came; the carriers in this round's order
    var nosice = (stav.prenosky || (V().prenosky || []).map(function (p) { return p.id; })).slice();
    plan().forEach(function (x) { var z = x[1] === "prenoska" ? findCase(nosice.shift()) : surprisePatient(x[1]); if (z) zvirata.push(z); });
    make.addEventListener("click", function () {
      var d = new Date();
      paper.textContent = "";
      [el("p", { "class": "diplom-cat", "aria-hidden": "true", text: "🐾" }),
       el("h3", { "class": "diplom-title", text: T("diplomH") }),
       el("p", { "class": "diplom-for", text: t.diplomFor || "pro" }),
       el("p", { "class": "diplom-name", text: input.value.trim() || "…" }),
       el("p", { "class": "diplom-hodnost", text: titul }),
       el("p", { "class": "diplom-text", text: T("diplomZa") }),
       el("ul", { "class": "diplom-zvirata" }, zvirata.map(function (z) {
         return el("li", null, [el("img", { src: "images/veterina/" + z.foto + ".webp", alt: "" }), el("span", { text: z.jmeno })]); })),
       el("p", { "class": "diplom-date", text: fmt(t.diplomDate || "{date}", { date: d.getDate() + ". " + (d.getMonth() + 1) + ". " + d.getFullYear() }) })
      ].forEach(function (n) { paper.appendChild(n); });
      paper.hidden = false; printBtn.hidden = false; printBtn.focus();
    });
    printBtn.addEventListener("click", function () {
      document.body.classList.add("print-diplom");
      var off = function () { document.body.classList.remove("print-diplom"); window.removeEventListener("afterprint", off); };
      window.addEventListener("afterprint", off);
      window.print();
    });
    return el("section", { "class": "vet-finale diplom-box", "aria-label": T("diplomH") }, [
      el("p", { "class": "vet-vsichni", role: "status", text: T("finale") }),
      el("label", { "for": "vet-diplom-name", text: t.nameLabel || "" }), input,
      el("p", { "class": "atlas-credit", text: t.nameNote || "" }),
      el("div", { "class": "quiz-actions" }, [make, printBtn]), paper]);
  }
  // #126: everyone cured, the sticker board and „Začít znovu“
  function cekarnaKonec(nodes) {
    if (!(H().hodnosti || []).length) return;
    nodes.push(el("section", { "class": "vet-nalepky", "aria-label": T("nalepkyH") }, [el("h2", { "class": "vet-h", text: T("nalepkyH") }),
      el("ul", null, (H().nalepky || []).map(function (x) {
        var ma = !!stav.nalepky[x.id], skryt = !ma && x.tajna;   // a surprise sticker keeps its secret until earned
        return el("li", { "class": "vet-nalepka" + (ma ? " is-earned" : "") + (skryt ? " is-secret" : ""), "data-nalepka": x.id }, [
          el("span", { "class": "vet-nalepka-ikona", "aria-hidden": "true", text: skryt ? "❓" : x.ikona }), el("strong", { text: skryt ? T("tajnaNazev") : x.nazev }),
          ma ? null : el("span", { "class": "vet-nalepka-jak", text: skryt ? T("tajnaJak") : x.jak })]);
      }))]));
    if (!Object.keys(cured).length) return;
    var znovu = el("div", { "class": "vet-znovu" });
    var b = el("button", { type: "button", "class": "quiz-open quiz-secondary vet-znovu-btn", text: T("znovu") });
    b.addEventListener("click", function () {
      znovu.textContent = "";
      var ano = el("button", { type: "button", "class": "quiz-open vet-znovu-ano", text: T("znovuAno") });
      var ne = el("button", { type: "button", "class": "quiz-open quiz-secondary vet-znovu-ne", text: T("znovuNe") });
      ano.addEventListener("click", function () {
        Object.keys(cured).forEach(function (k) { delete cured[k]; });
        Object.keys(opened).forEach(function (k) { delete opened[k]; });
        stav.prenosky = null; ulozit(); prekreslit();
      });
      ne.addEventListener("click", function () { prekreslit(); });
      znovu.appendChild(el("p", { "class": "card-p", text: T("znovuOtazka") }));
      znovu.appendChild(el("div", { "class": "quiz-actions" }, [ano, ne]));
      ano.focus();
    });
    znovu.appendChild(b); nodes.push(znovu);
  }

  function verdict(ok, text) {
    return el("div", { "class": "vet-feedback", role: "status" }, [
      el("p", { "class": "quiz-verdict " + (ok ? "is-right" : "is-wrong"), text: ok ? (ui.vetSpravne || "Správně!") : (ui.vetSpatne || "To není ono.") }),
      text ? el("p", { "class": "card-p", text: text }) : null,
      ok ? null : el("p", { "class": "quiz-miss", text: ui.vetZkus || "Zkus jinou odpověď." })]);
  }
  function step(host, title, cls) {
    var h = el("h2", { "class": "vet-h", tabindex: "-1", text: title });
    var sec = el("section", { "class": "vet-step " + cls }, [h]);
    host.appendChild(sec);
    return { sec: sec, focus: function () { sec.scrollIntoView({ block: "start", behavior: "smooth" }); h.focus({ preventScroll: true }); } };
  }
  // A choice: buttons in random order; a wrong one is marked and says why, the right one ends the step.
  function choice(sec, options, onRight) {
    var fb = el("div", { "class": "vet-fb" });
    var list = el("ul", { "class": "spoj-col vet-options" });
    var buttons = [], wrong = 0;
    shuffle(options).forEach(function (o) {
      var b = el("button", { type: "button", "class": "spoj-btn", "data-option": o.key, text: o.text });
      buttons.push(b);
      b.addEventListener("click", function () {
        fb.textContent = "";
        if (o.right) {
          b.classList.add("is-right");
          buttons.forEach(function (x) { x.disabled = true; });
          fb.appendChild(verdict(true, o.why));
          onRight(wrong);
        } else {
          b.classList.remove("is-wrong"); void b.offsetWidth; b.classList.add("is-wrong", "is-tried");
          b.disabled = true; wrong++;
          fb.appendChild(verdict(false, o.why));
        }
      });
      list.appendChild(el("li", null, [b]));
    });
    sec.appendChild(list); sec.appendChild(fb);
  }

  function renderPripad(id) {
    var B = V().narozeniny;
    if (B && id === B.id) return renderNarozeniny(B);
    var p = findCase(id);
    if (!p) return renderCekarna();
    var prekvapeni = (V().zvlastni || []).concat(V().nova || []).some(function (x) { return x.id === p.id; });
    if (!opened[p.id] && (prekvapeni || (V().prenosky || []).some(function (x) { return x.id === p.id; }))) { opened[p.id] = true; ulozit(); }
    // The surprise patient's own wording instead of „kočka“ (#104); every other case uses the shared strings.
    var ui = Object.assign({}, D.ui || {}, p.texty || {});
    function vcs(v) { return (p.vysetreniCs || {})[v.id] || v.cs; }   // e.g. „Prohlédnout Rádžu“
    var c = p.nemoc ? card(p.nemoc) : null;   // the surprise patient has no illness card
    var nodes = [back("#/veterina/ordinace", ui.vetDoCekarny || "Zpět do čekárny"), el("h1", { "class": "screen-title", text: p.jmeno })];
    nodes.push(el("div", { "class": "vet-patient" }, [
      el("img", { src: "images/veterina/" + p.foto + ".webp", alt: p.kocka }),
      el("div", null, [prekvapeni ? el("p", { "class": "vet-prekvapeni-line" }, [el("strong", { text: ui.vetPrekvapeni || "Překvapení!" }),
          document.createTextNode(" " + (p.uvod || ui.vetPrekvapeniText || ""))]) : null,
        el("p", { "class": "vet-kocka-line", text: p.kocka }), el("p", { "class": "vet-pribeh", text: p.pribeh })])]));
    var host = el("div", { "class": "vet-game", "data-case": p.id });
    nodes.push(host);

    // 1. Examinations, in the exam room (#104): put the cat on the table, calm a frightened cat first,
    // then take a tool from the cabinet, the ultrasound from the trolley or carry the cat to the X-ray room.
    var s1 = step(host, ui.vetVysetreni || "Vyšetření", "vet-s-vysetreni");
    var hint = el("p", { "class": "fig-note vet-room-hint", "aria-live": "polite", text: p.naStul || ui.vetNaStul || "" });
    s1.sec.appendChild(hint);
    var results = el("ol", { "class": "vet-nalezy", "aria-live": "polite" });
    var next = el("button", { type: "button", "class": "quiz-next", disabled: "", text: p.vim || ui.vetVim || "Vím, co kočce je →" });
    var room = el("div", { "class": "vet-room", role: "group", "aria-label": ui.vetOrdinace || "Ordinace" });
    room.appendChild(el("img", { "class": "vet-room-bg", src: "images/veterina/ordinace.svg", alt: "" }));
    if (V().vanoce && p.id === V().vanoce.id) room.appendChild(el("img", { "class": "vet-stromecek", src: "images/veterina/stromecek.svg", alt: "" }));
    // The whole waiting-room door goes back to the waiting room (Lenka's child test, 2026-12-06)
    room.appendChild(el("a", { "class": "vet-dvere-cekarna", href: "#/veterina/ordinace", "aria-label": ui.vetDoCekarny || "Zpět do čekárny", title: ui.vetDoCekarny || "Zpět do čekárny" }));
    room.appendChild(el("span", { "class": "vet-room-label vet-l-cekarna", "aria-hidden": "true", text: ui.vetCekarna || "Čekárna" }));
    room.appendChild(el("span", { "class": "vet-room-label vet-l-rentgen", "aria-hidden": "true", text: ui.vetRentgenDvere || "Rentgen" }));
    var table = el("button", { type: "button", "class": "vet-table", "aria-label": ui.vetStul || "Vyšetřovací stůl" });
    room.appendChild(table);
    var cat = el("button", { type: "button", "class": "vet-cat", "aria-label": fmt(ui.vetPolozit || "Položit kočku {name} na stůl", { name: p.jmeno }) }, [
      el("img", { src: "images/veterina/vyrezy/" + p.id + ".webp", alt: "", draggable: "false" })]);
    room.appendChild(cat);
    var flash = el("div", { "class": "vet-flash", "aria-hidden": "true" });
    room.appendChild(flash);
    // The cabinet's things live in their own layer: over the cabinet on a big screen, a grid with names under the
    // room on a phone, where the room is too small to tap them (#104).
    var shelf = el("div", { "class": "vet-shelf", role: "group", "aria-label": ui.vetSkrinka || "Skříňka" });
    var tools = [];   // examination buttons: disabled until the cat is on the table (and calm)
    var SHELF = { stetoskop: [0, 0], teplomer: [0, 1], vaha: [0, 2], prohmatat: [0, 3], lupa: [0, 4], otoskop: [0, 5], "krevni-test": [0, 6],
      "test-moci": [0, 7], "barvivo-oko": [0, 8], mikroskop: [0, 9], hrebinek: [1, 0], "uv-lampa": [1, 1] };
    // Ten places a shelf; the treatment things fill the rest of the middle shelf and the bottom one.
    function slot(row, col) { return { left: (19.4 + col * 3.27) + "%", top: (19.8 + row * 16.2) + "%" }; }
    var mode = "exam", treat = null;   // treat: {need, ok, used, done} while the child treats the cat (#104 stage F)
    function place(n, pos) { Object.keys(pos).forEach(function (k) { n.style[k] = pos[k]; }); }
    var onTable = false, calm = !p.strach;
    function setTools() { tools.forEach(function (b) { b.disabled = !(onTable && calm); }); }
    function examine(v, b) {
      if (b.classList.contains("is-done")) {   // already done: show its result again
        var old = results.querySelector("[data-nalez='" + v.id + "']");
        if (old) { old.scrollIntoView({ block: "nearest" }); old.classList.remove("is-flash"); void old.offsetWidth; old.classList.add("is-flash"); }
        return;
      }
      b.classList.add("is-done"); b.setAttribute("aria-pressed", "true");
      // A short movement: the tool to the cat, or the cat to the X-ray room and back.
      if (v.id === "rentgen") {
        room.classList.remove("is-xray"); void room.offsetWidth; room.classList.add("is-xray");
        // Remove it afterwards, or the trip would replay when the room moves into „Ošetři kočku“.
        clearTimeout(room._xray); room._xray = setTimeout(function () { room.classList.remove("is-xray"); }, 1700);
      }
      else { b.classList.remove("is-used"); void b.offsetWidth; b.classList.add("is-used"); }
      var f = p.nalezy[v.id];
      var li = el("li", { "class": "vet-nalez" + (f ? "" : " is-nic"), "data-nalez": v.id }, [
        el("img", { src: "images/veterina/nastroje/" + v.id + ".svg", alt: "" }),
        el("div", null, [el("strong", { text: vcs(v) }), el("p", { "class": "card-p", text: f || V().nic })])]);
      // The card's own picture (the dental X-ray) goes with the X-ray finding.
      if (v.id === "rentgen" && f && c && c.obrazek) li.lastChild.appendChild(el("img", { "class": "vet-nalez-obr", src: "images/veterina/" + c.obrazek + ".webp",
        alt: (ui.vetObrazky || {})[c.obrazek] || "" }));
      results.appendChild(li);
      next.disabled = false;
      li.scrollIntoView({ block: "nearest" });
    }
    V().vysetreni.forEach(function (v) {
      var where = v.id === "rentgen" ? "vet-t-rentgen" : v.id === "ultrazvuk" ? "vet-t-ultrazvuk" : "vet-t-police";
      var b = el("button", { type: "button", "class": "vet-exam " + where, "data-exam": v.id, "aria-label": vcs(v), title: vcs(v), disabled: "" },
        v.id === "rentgen" ? [] : [el("img", { src: "images/veterina/nastroje/" + v.id + ".svg", alt: "" })]);
      if (SHELF[v.id]) place(b, slot(SHELF[v.id][0], SHELF[v.id][1]));
      b.addEventListener("click", function () { if (mode === "treat") useItem(v.id, b); else examine(v, b); });
      if (SHELF[v.id]) b.appendChild(el("span", { "class": "vet-tool-name", text: vcs(v) }));
      tools.push(b); (SHELF[v.id] ? shelf : room).appendChild(b);
    });
    // The treatment things on the lower shelves: before the diagnosis a tap only says they are for later;
    // in „Ošetři kočku“ the child uses the right ones on the cat.
    (V().lecba || []).forEach(function (t, i) {
      var b = el("button", { type: "button", "class": "vet-lecba", "data-lecba": t.id, "aria-label": t.cs, title: t.cs },
        [el("img", { src: "images/veterina/nastroje/" + t.id + ".svg", alt: "" }), el("span", { "class": "vet-tool-name", text: t.cs })]);
      place(b, i < 8 ? slot(1, 2 + i) : slot(2, i - 8));
      b.addEventListener("click", function () {
        if (mode !== "treat") { hint.textContent = ui.vetLecbaPolice || ""; return; }
        if (t.id === "leky") { toggleDrawer(); return; }   // „Léky“ opens the drawer with the kinds of medicine
        useItem(t.id, b);
      });
      shelf.appendChild(b);
    });
    // The medicine drawer: the kinds of medicine, never a medicine name.
    var drawer = el("div", { "class": "vet-leky", role: "group", "aria-label": ui.vetLekyH || "Léky", hidden: "" }, [
      el("div", { "class": "vet-leky-head" }, [el("strong", { text: ui.vetLekyH || "Léky" })])]);
    var close = el("button", { type: "button", "class": "vet-leky-zavrit", "aria-label": ui.vetZavrit || "Zavřít", text: "✕" });
    close.addEventListener("click", function () { toggleDrawer(false); });
    drawer.firstChild.appendChild(close);
    var lekList = el("ul", { "class": "vet-leky-list" });
    (V().leky || []).forEach(function (t) {
      var b = el("button", { type: "button", "class": "vet-lek", "data-lek": t.id }, [
        el("img", { src: "images/veterina/nastroje/" + t.id + ".svg", alt: "" }), el("span", { text: t.cs })]);
      b.addEventListener("click", function () { useItem(t.id, b); });
      lekList.appendChild(el("li", null, [b]));
    });
    drawer.appendChild(lekList);
    shelf.appendChild(drawer);
    function toggleDrawer(open) {
      var show = open === undefined ? drawer.hidden : open;
      drawer.hidden = !show;
      if (show) { var f = drawer.querySelector(".vet-lek"); if (f) f.focus(); }
    }
    function useItem(id, b) {
      if (!treat || treat.done) return;
      if (treat.ok.indexOf(id) < 0) { treat.say(ui.vetNepomuze || "Tohle teď kočce nepomůže.", false); return; }
      if (treat.used.indexOf(id) >= 0) return;
      treat.used.push(id); b.classList.add("is-applied"); b.classList.remove("is-used"); void b.offsetWidth; b.classList.add("is-used");
      room.classList.remove("is-treated"); void room.offsetWidth; room.classList.add("is-treated");
      clearTimeout(room._glow); room._glow = setTimeout(function () { room.classList.remove("is-treated"); }, 1100);
      var left = treat.need.filter(function (x) { return treat.used.indexOf(x) < 0; });
      if (left.length) { treat.say(ui.vetChybi || "Správně! Ještě něco chybí.", true); return; }
      treat.done = true; treat.say(ui.vetOsetrenaHotovo || "Hotovo, kočka je ošetřená.", true); treat.finish();
    }
    // The frightened patient (#104 stage C): the signs, the photo and the safe first step.
    var S = V().strach, Z = zvukyFor(p);
    function scared() {
      var box = el("section", { "class": "vet-strach", role: "region", "aria-label": ui.vetStrachH || "Pozor, kočka se bojí!" }, [
        el("h3", { "class": "card-h", text: ui.vetStrachH || "Pozor, kočka se bojí!" }),
        el("div", { "class": "vet-strach-row" }, [
          el("img", { src: "images/veterina/" + (p.strachFoto || S.foto) + ".webp", alt: p.strachFoto ? p.strach : (ui.vetStrachFoto || "") }),
          el("div", null, [el("p", { "class": "card-p vet-strach-znaky", text: p.strach }), p.strachSpravne && !p.domaci ? null : el("p", { "class": "card-p", text: S.jak }),
            el("p", { "class": "card-p vet-strach-otazka", text: p.strachOtazka || S.otazka })])])]);
      s1.sec.insertBefore(box, results.previousSibling);
      var right = p.strachSpravne || S.spravne;   // a tiger cub is never handled like a pet cat; Silvestr has his own wording
      var opts = [{ key: "spravne", text: right.text, right: true, why: right.proc }].concat((p.strachSpatne || S.spatne).map(function (w, i) {
        return { key: "strach-" + i, text: w.text, right: false, why: w.proc }; }));
      choice(box, opts, function (wrong) {
        if (!wrong) { stav.strach++; ulozit(); }   // the sticker „Klidná ruka“
        calm = true; room.classList.remove("is-scared"); setTools();
        if (!p.strachSpravne || p.domaci) box.appendChild(el("div", { "class": "nemoc-pozor", role: "note" }, [document.createTextNode(S.doma)]));
        hint.textContent = ui.vetNastroje || "";
      });
    }
    function putOnTable() {
      if (onTable) return;
      onTable = true; room.classList.add("is-on-table"); cat.disabled = true;
      cat.setAttribute("aria-label", p.jmeno);
      if (p.strach) { room.classList.add("is-scared"); hint.textContent = ui.vetStrachHint || ""; scared(); zvuk(Z.strach); }
      else { hint.textContent = ui.vetNastroje || ""; zvuk(Z.stul); }
      setTools();
    }
    table.addEventListener("click", putOnTable);
    // Tap the cat, or drag it onto the table.
    var drag = null;
    cat.addEventListener("pointerdown", function (e) {
      if (onTable) return;
      drag = { x: e.clientX, y: e.clientY, moved: false }; cat.setPointerCapture(e.pointerId);
    });
    cat.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
      cat.style.transform = "translate(" + dx + "px," + dy + "px)";
    });
    cat.addEventListener("pointerup", function (e) {
      if (!drag) return;
      var moved = drag.moved; drag = null; cat.style.transform = "";
      var t = table.getBoundingClientRect();
      var over = e.clientX >= t.left - 40 && e.clientX <= t.right + 40 && e.clientY >= t.top - 200 && e.clientY <= t.bottom + 40;
      if (!moved || over) putOnTable();
    });
    cat.addEventListener("click", function (e) { if (e.detail === 0) putOnTable(); });   // keyboard
    var wrap = el("div", { "class": "vet-room-wrap" }, [room, shelf]);
    s1.sec.appendChild(el("div", { "class": "vet-zvuk-row" }, [zvukButton()]));
    s1.sec.appendChild(wrap);
    s1.sec.appendChild(el("h3", { "class": "card-h", text: ui.vetVysledky || "Výsledky vyšetření" }));
    s1.sec.appendChild(results);
    s1.sec.appendChild(next);

    // End, after the treatment (or straight after „Co pomůže?“ for a healthy cat)
    function finish() {
      // #126: a cure counts once per round; the rank, the thank-you gift and new stickers
      var poprve = !cured[p.id], pred = hodnost(stav.celkem);
      cured[p.id] = true; stav.vzdy[p.id] = true;
      if (poprve) stav.celkem++;
      var po = hodnost(stav.celkem), dik = (H().podekovani || {})[p.id], novyDarek = !!dik && !stav.darky[dik.darek];
      if (dik) stav.darky[dik.darek] = true;
      var nove = noveNalepky();
      ulozit(); zvuk(Z.hotovo);
      var s4 = step(host, p.hotovo || ui.vetHotovo || "Výborně! Víš, co kočce je i co jí pomůže.", "vet-s-konec");
      if (p.pozor) s4.sec.appendChild(el("div", { "class": "nemoc-pozor", role: "note" }, [
        el("strong", { text: (D.nemoci.labels || {}).pozor || "Pozor!" }), document.createTextNode(" " + p.pozor)]));
      if (p.konec) s4.sec.appendChild(el("p", { "class": "vet-konec", text: p.konec }));
      if (dik) {
        var darek = (H().darky || {})[dik.darek] || "";
        s4.sec.appendChild(el("section", { "class": "vet-podekovani", "aria-label": T("podekovaniH") }, [
          el("h3", { "class": "card-h", text: T("podekovaniH") }),
          el("div", { "class": "vet-podekovani-row" }, [el("img", { src: "images/veterina/darky/" + dik.darek + ".svg", alt: darek }),
            el("div", null, [el("p", { "class": "vet-dik", text: "„" + dik.text + "“" }), el("p", { "class": "vet-dik-kdo", text: "– " + dik.kdo }),
              novyDarek ? el("p", { "class": "vet-novy-darek", text: fmt(T("novyDarek"), { x: darek }) }) : null])])]));
      }
      if (stav.forma && po && po !== pred) s4.sec.appendChild(el("p", { "class": "vet-povyseni", role: "status", text: fmt(T("povyseni"), { h: jmenoHodnosti(po).toLowerCase() }) }));
      nalepkyOznameni(nove).forEach(function (n) { s4.sec.appendChild(n); });
      if (poprve && vsichniOsetreni()) s4.sec.appendChild(el("p", { "class": "vet-finale-konec", role: "status" }, [document.createTextNode(T("finale") + " "),
        el("a", { "class": "part-link", href: "#/veterina/ordinace", text: (ui.vetDoCekarny || "Zpět do čekárny") + " →" })]));
      if (c) s4.sec.appendChild(el("p", null, [el("a", { "class": "part-link", href: "#/veterina/nemoci/" + p.nemoc, "data-karta": p.nemoc,
        text: fmt(ui.readCard || "Přečti si kartičku: {name} →", { name: c.cs }) })]));
      var dalsi = el("button", { type: "button", "class": "quiz-open vet-dalsi", text: ui.vetDalsi || "Další pacient" });
      dalsi.addEventListener("click", function () { goRandom(p.id); });
      s4.sec.appendChild(el("div", { "class": "quiz-actions" }, [dalsi,
        el("a", { "class": "quiz-open quiz-secondary", href: "#/veterina/ordinace", text: ui.vetDoCekarny || "Zpět do čekárny" })]));
      s4.focus();
    }
    // Treat the cat (#104 stage F): the room moves down here; use every needed thing on the cat.
    function treatThenFinish() {
      var need = p.osetreni || [], also = p.osetreniNavic || [];
      if (!need.length && !also.length) { finish(); return; }   // a healthy cat needs no treatment
      var s5 = step(host, p.osetriNadpis || ui.vetOsetri || "Ošetři kočku", "vet-s-osetri");
      var say = el("p", { "class": "fig-note vet-room-hint", "aria-live": "polite", text: ui.vetOsetriIntro || "" });
      s5.sec.appendChild(say);
      s5.sec.appendChild(wrap);
      mode = "treat";
      treat = { need: need, ok: need.concat(also), used: [], done: false,
        say: function (t, ok) { say.textContent = t; say.classList.toggle("is-wrong", !ok); },
        finish: finish };
      s5.focus();
    }

    next.addEventListener("click", function () {
      next.hidden = true;
      if (p.potrebuje) {
        // The surprise patient is healthy: „Co Rádža potřebuje?“ instead of a diagnosis and a treatment
        var sz = step(host, p.otazka, "vet-s-coje");
        choice(sz.sec, [{ key: "potrebuje", text: p.potrebuje.text, right: true, why: p.potrebuje.proc }].concat(p.spatne.map(function (w, i) {
          return { key: "spatne-" + i, text: w.text, right: false, why: w.proc }; })), treatThenFinish);
        sz.focus();
        return;
      }
      // 2. Diagnosis
      var s2 = step(host, ui.vetCoJe || "Co kočce je?", "vet-s-coje");
      choice(s2.sec, p.moznosti.map(function (m) { return { key: m, text: card(m).cs, right: m === p.nemoc, why: m === p.nemoc ? "" : p.proc[m] }; }), function (wrong) {
        if (!wrong) { stav.napoprve++; ulozit(); }   // the sticker „Detektiv“
        // 3. Treatment
        var s3 = step(host, ui.vetCoPomuze || "Co pomůže?", "vet-s-pomuze");
        var opts = [{ key: "lecba", text: p.lecba, right: true, why: "" }].concat(p.spatne.map(function (w, i) { return { key: "spatne-" + i, text: w.text, right: false, why: w.proc }; }));
        choice(s3.sec, opts, treatThenFinish);
        s3.focus();
      });
      s2.focus();
    });
    return nodes;
  }

  // The birthday guest (#113): put the cat on the table, open the box, the cake and „Všechno nejlepší!“.
  function renderNarozeniny(B) {
    var nodes = [back("#/veterina/ordinace", ui.vetDoCekarny || "Zpět do čekárny"), el("h1", { "class": "screen-title", text: B.jmeno })];
    nodes.push(el("div", { "class": "vet-patient" }, [
      el("img", { src: "images/veterina/" + B.foto + ".webp", alt: B.kocka }),
      el("div", null, [el("p", { "class": "vet-kocka-line", text: B.kocka }), el("p", { "class": "vet-pribeh", text: B.pribeh })])]));
    var host = el("div", { "class": "vet-game", "data-case": B.id });
    nodes.push(host);
    var s1 = step(host, ui.vetPrekvapeni || "Překvapení!", "vet-s-narozeniny");
    var hint = el("p", { "class": "fig-note vet-room-hint", "aria-live": "polite", text: B.naStul });
    s1.sec.appendChild(hint);
    var room = el("div", { "class": "vet-room vet-room-oslava", role: "group", "aria-label": ui.vetOrdinace || "Ordinace" });
    room.appendChild(el("img", { "class": "vet-room-bg", src: "images/veterina/ordinace.svg", alt: "" }));
    var table = el("button", { type: "button", "class": "vet-table", "aria-label": ui.vetStul || "Vyšetřovací stůl" });
    var cat = el("button", { type: "button", "class": "vet-cat", "aria-label": B.naStul }, [
      el("img", { src: "images/veterina/vyrezy/" + B.id + ".webp", alt: "", draggable: "false" })]);
    var box = el("button", { type: "button", "class": "vet-krabice", "aria-label": ui.vetKrabice || "Otevřít krabici", disabled: "" }, [
      el("img", { src: "images/veterina/krabice-dort.svg", alt: "", draggable: "false" })]);
    room.appendChild(table); room.appendChild(cat); room.appendChild(box);
    s1.sec.appendChild(el("div", { "class": "vet-zvuk-row" }, [zvukButton()]));
    s1.sec.appendChild(el("div", { "class": "vet-room-wrap" }, [room]));
    var onTable = false, done = false;
    function putOnTable() {
      if (onTable) return;
      onTable = true; room.classList.add("is-on-table"); cat.disabled = true; cat.setAttribute("aria-label", B.jmeno);
      box.disabled = false; box.focus({ preventScroll: true });
    }
    function openBox() {
      if (!onTable || done) return;
      done = true; room.classList.add("is-open"); box.disabled = true; zvuk("predeni-2");
      stav.vzdy[B.id] = true; var nove = noveNalepky(); ulozit();   // the sticker „Narozeniny“ (#126)
      box.firstChild.src = "images/veterina/dort.svg"; box.setAttribute("aria-label", B.hotovo);
      var s2 = step(host, B.hotovo, "vet-s-konec");
      s2.sec.appendChild(el("div", { "class": "nemoc-pozor", role: "note" }, [
        el("strong", { text: (D.nemoci.labels || {}).pozor || "Pozor!" }), document.createTextNode(" " + B.pozor)]));
      nalepkyOznameni(nove).forEach(function (n) { s2.sec.appendChild(n); });
      s2.sec.appendChild(el("div", { "class": "quiz-actions" }, [
        el("a", { "class": "quiz-open", href: "#/veterina/ordinace", text: ui.vetDoCekarny || "Zpět do čekárny" })]));
      s2.focus();
    }
    // Tap or drag: the cat onto the table, then the box open.
    function draggable(n, act) {
      var drag = null;
      n.addEventListener("pointerdown", function (e) { if (n.disabled) return; drag = { x: e.clientX, y: e.clientY }; n.setPointerCapture(e.pointerId); });
      n.addEventListener("pointermove", function (e) { if (drag) n.style.transform = "translate(" + (e.clientX - drag.x) + "px," + (e.clientY - drag.y) + "px)"; });
      n.addEventListener("pointerup", function () { if (!drag) return; drag = null; n.style.transform = ""; act(); });
      n.addEventListener("click", function (e) { if (e.detail === 0) act(); });   // keyboard
    }
    draggable(cat, putOnTable); draggable(box, openBox);
    table.addEventListener("click", putOnTable);
    return nodes;
  }

  function render(sub, sub2) {
    if (sub === "nemoci") return renderNemoci(sub2);
    if (sub === "ordinace") return sub2 ? renderPripad(sub2) : renderCekarna();
    return renderStart();
  }

  window.Veterina = { render: render, cured: cured, stav: stav, pristiPrekvapeni: pristiPrekvapeni, birthdayToday: birthdayToday, christmasToday: christmasToday, newYearToday: newYearToday, adventSunday: adventSunday, zvuky: zvuky };
})();
