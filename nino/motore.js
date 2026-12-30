/* Spiegalo a Nino. Niente voti, niente Scintille, niente IA, niente invii: tutto resta in questo dispositivo.
   Le parole spia scelgono solo la prossima domanda: non dicono mai se una risposta e giusta. */
(function (g) {
  function norma(t) {
    return " " + String(t || "").toLowerCase().replace(/[‘’`´]/g, "'").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[.,!?;()"]/g, " ").replace(/\s+/g, " ").trim() + " ";
  }
  function manca(a, testo) { var x = norma(testo); return a.idee.filter(function (i) { return !i[1].some(function (p) { return x.indexOf(norma(p).trim()) >= 0; }); }); }
  var GIORNI = [1, 3, 7];
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function fra(n, da) { var d = new Date(da || Date.now()); d.setDate(d.getDate() + n); return iso(d); }
  // Dopo una spiegazione l'argomento torna dopo 1, 3 e 7 giorni. "Da rivedere" lo riporta a domani.
  function dopo(s, bene, da) { var v = s ? s.volte : 0; return { volte: bene ? v + 1 : 0, torna: fra(bene ? GIORNI[Math.min(v, 2)] : 1, da) }; }
  var API = { norma: norma, manca: manca, dopo: dopo, fra: fra, iso: iso };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  g.NinoMotore = API;
  if (typeof document === "undefined" || !document.getElementById("argomenti")) return;

  var N = g.NINO, KEY = "bedin-nino-v1", $ = function (i) { return document.getElementById(i); };
  var mem = {}; try { mem = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function salva() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function bot(x, c, f) { var b = el("button", c || "", x); b.type = "button"; b.onclick = f; return b; }
  function riga() { var r = el("div", "riga"); [].forEach.call(arguments, function (b) { r.appendChild(b); }); return r; }
  function mischia(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nino(x) { var d = el("div", "nino"); d.appendChild(el("span", "faccia", "N")); var p = el("p", "", x); p.tabIndex = -1; d.appendChild(p); return d; }
  function quando(s) { if (!s) return "Nuovo"; var o = iso(new Date()); if (s.torna <= o) return "Nino vuole risentirlo oggi"; if (s.torna === fra(1)) return "Torna domani"; return "Torna il " + s.torna.slice(8) + "/" + s.torna.slice(5, 7); }
  function vedi(quale) { ["scelta", "banco"].forEach(function (i) { $(i).hidden = i !== quale; }); }
  function pagina() {
    var b = $("lavoro"); b.innerHTML = ""; [].forEach.call(arguments, function (x) { if (x) b.appendChild(x); });
    var p = b.querySelector(".nino p"); if (p) p.focus({ preventScroll: true }); $("banco").scrollIntoView({ block: "start" });
  }
  function campo(et) { var t = el("textarea"); t.setAttribute("aria-label", et); t.placeholder = "Tocca il microfono della tastiera e parla, oppure scrivi."; return t; }
  function sfuma(titolo, testo) { var d = el("details", "aiutino"); d.appendChild(el("summary", "", titolo)); d.appendChild(el("p", "", testo)); return d; }

  function elenco() {
    vedi("scelta"); var c = $("argomenti"), o = iso(new Date()); c.innerHTML = "";
    N.slice().sort(function (a, b) { var x = mem[a.id], y = mem[b.id]; return (x && x.torna <= o ? 0 : x ? 2 : 1) - (y && y.torna <= o ? 0 : y ? 2 : 1); }).forEach(function (a) {
      var b = bot("", "", function () { location.hash = a.id; });
      b.appendChild(el("span", "mat", a.mat)); b.appendChild(el("b", "", a.t)); b.appendChild(el("small", "", "Per " + a.per)); b.appendChild(el("small", "stato", quando(mem[a.id])));
      c.appendChild(b);
    });
  }
  function apri() {
    var h = location.hash.slice(1); if (h === "domande") { vedi("banco"); domande(); return; }
    var a = N.filter(function (x) { return x.id === h; })[0]; if (!a) { elenco(); return; }
    vedi("banco"); spiega(a);
  }

  // 1. Spiega
  function spiega(a) {
    $("bm").textContent = a.mat + " · " + a.t; var t = campo("La tua spiegazione per Nino");
    var avviso = el("p", "mut", ""); avviso.setAttribute("aria-live", "polite");
    pagina(nino(a.chiedi), el("p", "mut", "Libro chiuso. Bastano poche frasi, come le diresti a un bambino di 10 anni."), t, avviso,
      riga(bot("Ecco, Nino", "p", function () { if (t.value.trim().length < 15) { avviso.textContent = "Dimmi almeno una frase, anche storta."; t.focus(); return; } chiede(a, t.value.trim()); }),
        bot("Glielo dico a voce", "s", function () { chiede(a, ""); })),
      sfuma("Non mi viene: fammi vedere", a.buona));
  }
  // 2. Una domanda sola, sulla prima idea che non trova
  function chiede(a, uno) {
    var m = uno ? manca(a, uno) : mischia(a.idee.slice()), i = m[0], t = campo("La tua risposta a Nino");
    function via() { cantonata(a, uno, t.value.trim()); }
    if (!i) { var s = sfuma("Confronta con una risposta buona", a.vita[1]); pagina(nino("Bravo maestro, ho capito! Allora ti chiedo una cosa: " + a.vita[0]), t, s, riga(bot("Avanti", "p", via))); return; }
    pagina(nino(i[2]), t, riga(bot("Risposto", "p", via), uno ? bot("L'ho già spiegato", "s", via) : bot("Detto a voce", "s", via)), sfuma("Non mi viene: fammi vedere", a.buona));
  }
  // 3. La cantonata di Nino
  function cantonata(a, uno, due) {
    var s = mem[a.id] || {}, k = (s.c || 0) % a.cantonate.length, c = a.cantonate[k], t = campo("Spiega a Nino dove sbaglia");
    s.c = k + 1; mem[a.id] = Object.assign({ volte: 0, torna: iso(new Date()) }, s); salva();
    var giusta = el("p", "giusta", "Ecco com'è: " + c[1]); giusta.hidden = true;
    var b = bot("Fammi vedere com'è", "p", function () { giusta.hidden = false; b.hidden = true; av.hidden = false; av.focus(); }), av = bot("Avanti", "p", function () { ridici(a, uno, due); }); av.hidden = true;
    pagina(el("p", "etichetta", "La cantonata di Nino"), nino(c[0]), el("p", "mut", "Nino ha capito male. Smontala: dov'è l'errore? Scrivilo, o dillo a voce, prima di guardare."), t, riga(b, av), giusta);
  }
  // 4. Ridillo meglio, con le due versioni vicine
  function ridici(a, uno) {
    var t = campo("La tua spiegazione, seconda versione");
    pagina(nino("Adesso me lo ridici tutto, più chiaro? Così domani lo racconto ai miei amici."), t,
      riga(bot("Confronta", "p", function () { confronta(a, uno, t.value.trim()); }), bot("Detto a voce", "s", function () { confronta(a, uno, ""); })));
  }
  function confronta(a, uno, due) {
    var due2 = el("div", "due");
    [["Prima", uno], ["Dopo", due], ["Una spiegazione buona", a.buona]].forEach(function (x) { if (!x[1]) return; var d = el("div"); d.appendChild(el("b", "", x[0])); d.appendChild(el("p", "", x[1])); due2.appendChild(d); });
    var ul = el("ul", "idee"); a.idee.forEach(function (i) { var li = el("li"), l = el("label"), c = el("input"); c.type = "checkbox"; l.appendChild(c); l.appendChild(document.createTextNode(" " + i[0])); li.appendChild(l); ul.appendChild(li); });
    pagina(due2, el("p", "domanda", "Quali di queste cose hai detto?"), el("p", "mut", "Questa parte la controlli tu. Subito dopo c'è una prova che si corregge da sola."), ul,
      riga(bot("Vai alla prova", "p", function () { prova(a); })));
  }
  // 5. La prova: cinque frasi di Nino, giuste o sbagliate. Qui la correzione e certa, perche le risposte sono fissate.
  function prova(a) {
    var tutte = a.cantonate.map(function (c) { return [c[0], false, c[1]]; }).concat(a.vere.map(function (v) { return [v[0], true, v[1]]; }));
    var coda = mischia(tutte).slice(0, 5), n = 0, ok = 0, sbagli = [];
    (function giro() {
      if (n >= coda.length) { esito(a, ok, coda.length, sbagli); return; }
      var f = coda[n], e = el("p", "giusta"); e.hidden = true; e.setAttribute("aria-live", "polite");
      var av = bot("Avanti", "p", function () { n++; giro(); }); av.hidden = true;
      function risposta(r) {
        var bene = r === f[1]; if (bene) ok++; else sbagli.push(f);
        e.className = bene ? "giusta" : "giusta no"; e.textContent = (bene ? "Esatto. " : "No, " + (f[1] ? "era giusta. " : "era sbagliata. ")) + f[2];
        e.hidden = av.hidden = false; r1.hidden = true; av.focus();
      }
      var r1 = riga(bot("Ha ragione", "p", function () { risposta(true); }), bot("Si sbaglia", "s", function () { risposta(false); }));
      pagina(el("p", "etichetta", "La prova · frase " + (n + 1) + " di " + coda.length), nino(f[0]), el("p", "mut", "Nino ha ragione o si sbaglia?"), r1, e, riga(av));
    })();
  }
  function esito(a, ok, tot, sbagli) {
    var bene = !sbagli.length; mem[a.id] = Object.assign(mem[a.id] || {}, dopo(mem[a.id], bene)); salva();
    fine(a, el("p", "domanda", bene ? "Prova superata: " + ok + " su " + tot + "." : ok + " su " + tot + ". Questo argomento torna domani."), sbagli);
  }
  function fine(a, voto, sbagli) {
    var l2 = null; if (sbagli.length) { l2 = el("ul", "idee"); sbagli.forEach(function (f) { l2.appendChild(el("li", "", f[2])); }); }
    var p = el("p", "mut", quando(mem[a.id]) + ". "); if (a.link) { var l = el("a", "", a.link[1]); l.href = a.link[0]; p.appendChild(document.createTextNode("Se vuoi esercitarti: ")); p.appendChild(l); }
    pagina(voto, l2 ? el("p", "mut", "Da ripassare:") : null, l2, nino(sbagli.length ? "Domani me lo rispieghi? Queste cose le ho capite a metà." : "Grazie maestro! Ho capito perché me l'hai spiegato tu."), p, el("p", "mut", "In più, se hai voglia: " + a.vita[0]), sfuma("Vedi la risposta", a.vita[1]), riga(bot("Un altro argomento", "p", function () { location.hash = ""; })));
  }
  // Tre domande per arrivare tranquillo: facoltative, senza tempo
  function domande() {
    $("bm").textContent = "Tre domande tranquille"; var coda = mischia(N.slice()).slice(0, 3).map(function (a) { var m = mischia(a.idee.slice())[0]; return Math.random() < .5 ? [a, a.vita[0], a.vita[1]] : [a, m[2], a.buona]; }), n = 0;
    (function giro() {
      if (n >= 3) { pagina(nino("Fatto! Quelle da rivedere te le richiedo domani."), riga(bot("Altre tre", "p", function () { domande(); }), bot("Basta così", "s", function () { location.hash = ""; }))); return; }
      var q = coda[n], r = el("p", "giusta", q[2]), av = riga(bot("La sapevo", "p", function () { n++; giro(); }), bot("Da rivedere", "s", function () { mem[q[0].id] = Object.assign(mem[q[0].id] || {}, dopo(mem[q[0].id], false)); salva(); n++; giro(); })); r.hidden = av.hidden = true;
      var b = bot("Vedi la risposta", "p", function () { r.hidden = av.hidden = false; b.hidden = true; });
      pagina(el("p", "etichetta", "Domanda " + (n + 1) + " di 3 · " + q[0].mat + ", " + q[0].t), nino(q[1]), el("p", "mut", "Rispondi a voce, con calma. Non c'è tempo che scade. Se non ti viene, guarda la risposta."), riga(b), r, av);
    })();
  }
  $("tre").onclick = function () { location.hash = "domande"; };
  $("torna").onclick = function () { if (location.hash) location.hash = ""; else elenco(); };
  $("svuota").onclick = function () { mem = {}; salva(); elenco(); };
  addEventListener("hashchange", apri); apri();
})(typeof window !== "undefined" ? window : globalThis);
