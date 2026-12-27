/* Motore dell'Officina delle verifiche. Le funzioni di controllo sono pure, cosi si provano con node --test. */
(function (radice) {
  function norma(t) {
    return String(t || "").toLowerCase().replace(/[‘’`´]/g, "'").replace(/[“”«»]/g, '"')
      .replace(/\s+/g, " ").replace(/\s*([\/;:()])\s*/g, "$1").trim();
  }
  // Senza punteggiatura, tranne quando l'esercizio e proprio sulla punteggiatura (p:1).
  function pulita(t) { return norma(t).replace(/[.!?"]/g, "").replace(/,(?!\d)(?!\()/g, "").replace(/\s+/g, " ").trim(); }
  function giusta(e, t) {
    if (e.p) return e.ok.some(function (o) { return norma(o).replace(/\s*"\s*/g, '"') === norma(t).replace(/\s*"\s*/g, '"'); });
    return e.ok.some(function (o) { return pulita(o) === pulita(t); });
  }
  function idee(e, t) {
    var x = " " + norma(t).replace(/[.,!?]/g, " ") + " ";
    return e.i.map(function (y) { return { n: y[0], ok: y[1].some(function (p) { return x.indexOf(norma(p) + (/ $/.test(p) ? " " : "")) >= 0; }) }; });
  }
  var API = { norma: norma, pulita: pulita, giusta: giusta, idee: idee };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  radice.OfficinaMotore = API;
  if (typeof document === "undefined" || !document.getElementById("carte")) return;

  var $ = function (i) { return document.getElementById(i); }, V = radice.OFFICINA;
  var M = [["errori", "1. Missione errori", "Scegli la risposta giusta e leggi il perché."],
           ["vuote", "2. Missione risposte in bianco", "Scrivi tu. Ti dico quali idee ci sono già e quali mancano."],
           ["sistema", "3. Missione sistemazione", "C'è qualcosa di storto: riscrivilo giusto."]];
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function mischia(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fatti() { try { return (radice.Scintille && Scintille.dati().fatti) || {}; } catch (e) { return {}; } }
  function chiave(v, m, i) { return "officina|" + v.id + "|" + m + "|" + i; }
  function conta(v, m) { var f = fatti(), n = 0; v[m].forEach(function (_, i) { if (f[chiave(v, m, i)]) n++; }); return n; }
  function tutti(v) { return M.reduce(function (s, m) { return s + v[m[0]].length; }, 0); }
  function presi(v) { return M.reduce(function (s, m) { return s + conta(v, m[0]); }, 0); }

  function elenco() {
    var c = $("carte"), finite = 0; c.innerHTML = "";
    V.forEach(function (v) {
      var n = presi(v), t = tutti(v); if (n === t) finite++;
      var b = el("button"); b.type = "button";
      b.appendChild(el("span", "mat", v.mat)); b.appendChild(el("b", "", v.t)); b.appendChild(el("small", "", v.sub));
      b.appendChild(el("small", "fatto", n === t ? "Aggiustata!" : n + " pezzi su " + t));
      var br = el("div", "barra"), d = el("div"); d.style.width = (n / t * 100) + "%"; br.appendChild(d); b.appendChild(br);
      b.onclick = function () { location.hash = v.id; };
      c.appendChild(b);
    });
    $("tot").textContent = finite + " verifiche aggiustate su " + V.length + ".";
    if (finite === V.length && radice.Scintille) Scintille.medaglia("officina");
  }
  function mostra() {
    var v = V.filter(function (x) { return "#" + x.id === location.hash; })[0];
    $("elenco").hidden = !!v; $("banco").hidden = !v;
    if (!v) { elenco(); return; }
    $("bm").textContent = v.mat; $("bt").textContent = v.t;
    $("nota").hidden = !v.nota; $("nota").textContent = v.nota || "";
    $("passi").hidden = !v.passi; $("passiL").innerHTML = "";
    (v.passi || []).forEach(function (p) { $("passiL").appendChild(el("li", "", p)); });
    var primo = M.filter(function (m) { return conta(v, m[0]) < v[m[0]].length; })[0] || M[0];
    missione(v, primo); $("bt").focus({ preventScroll: true }); $("banco").scrollIntoView({ block: "start" });
  }
  function missione(v, m) {
    var box = $("tre"); box.innerHTML = "";
    M.forEach(function (x) {
      var b = el("button", "", x[1] + " (" + conta(v, x[0]) + "/" + v[x[0]].length + ")"); b.type = "button";
      b.setAttribute("aria-pressed", String(x === m)); b.onclick = function () { missione(v, x); }; box.appendChild(b);
    });
    $("spiega").textContent = m[2];
    var coda = []; v[m[0]].forEach(function (_, i) { if (!fatti()[chiave(v, m[0], i)]) coda.push(i); });
    var rifai = !coda.length; if (rifai) coda = v[m[0]].map(function (_, i) { return i; });
    var totale = coda.length, ok = 0;
    if (rifai) { fine(v, m, true); return; }
    passo();
    function passo() {
      $("bar").style.width = (ok / totale * 100) + "%";
      if (!coda.length) { fine(v, m); return; }
      esercizio(v, m, coda[0], function (bene) {
        var i = coda.shift(); if (bene) ok++; else coda.splice(Math.min(3, coda.length), 0, i);
        passo();
      });
    }
  }
  function fine(v, m, gia) {
    var e = $("ese"); e.innerHTML = ""; $("bar").style.width = "100%";
    e.appendChild(el("p", "domanda", gia ? "Questa missione è già a posto." : "Missione finita!"));
    var pros = M.filter(function (x) { return conta(v, x[0]) < v[x[0]].length; })[0];
    if (!pros) e.appendChild(el("p", "fatto", "Verifica aggiustata: tutti i pezzi sono a posto. Raccontala a voce a papà in un minuto, senza guardare."));
    var b = el("button", "p", pros ? "Vai a: " + pros[1] : "Scegli un'altra verifica"); b.type = "button";
    b.onclick = function () { if (pros) missione(v, pros); else location.hash = ""; }; e.appendChild(b);
    var r = el("button", "s", "Rifai questa missione"); r.type = "button"; r.style.marginLeft = "8px";
    r.onclick = function () { var n = v[m[0]].map(function (_, i) { return i; }), t = n.length, k = 0; (function giro() { $("bar").style.width = (k / t * 100) + "%"; if (!n.length) return fine(v, m); esercizio(v, m, n[0], function (b2) { var i = n.shift(); if (b2) k++; else n.splice(Math.min(3, n.length), 0, i); giro(); }); })(); };
    e.appendChild(r);
  }
  function esercizio(v, m, i, dopo) {
    var x = v[m[0]][i], box = $("ese"); box.innerHTML = "";
    box.appendChild(el("p", "domanda", x.q));
    if (x.sb) box.appendChild(el("p", "sb", x.sb));
    var es = el("p", "esito"); es.setAttribute("aria-live", "polite");
    function premio() { if (radice.Scintille) Scintille.aggiungi(5, v.mat.toLowerCase(), chiave(v, m[0], i)); }
    function sbaglio() { if (radice.Scintille) Scintille.togli(2, v.mat.toLowerCase()); }
    function avanti(bene, testo) { var b = el("button", "p", testo || "Avanti"); b.type = "button"; b.onclick = function () { dopo(bene); }; box.appendChild(b); b.focus(); }
    if (x.t === "c") {
      var o = el("div", "opz");
      mischia(x.o.slice()).forEach(function (r) {
        var b = el("button", "", r); b.type = "button";
        b.onclick = function () {
          o.querySelectorAll("button").forEach(function (y) { y.disabled = true; if (y.textContent === x.o[0]) y.style.background = "#c9f5d9"; });
          var bene = r === x.o[0]; es.className = "esito " + (bene ? "ok" : "no");
          es.textContent = (bene ? "Giusto! " : "Non ancora. ") + x.s + (bene ? "" : " Torna fra poco.");
          if (bene) premio(); else { b.style.background = "#ffd3e4"; sbaglio(); }
          avanti(bene);
        };
        o.appendChild(b);
      });
      box.appendChild(o); box.appendChild(es); return;
    }
    if (x.t === "s") {
      var c = el("input", "campo"); c.type = "text"; c.autocomplete = "off"; c.setAttribute("autocapitalize", "off"); c.spellcheck = false; c.setAttribute("aria-label", "La tua risposta");
      var g = el("button", "p", "Controlla"), aiuto = el("button", "s", "Spiegami"); g.type = aiuto.type = "button"; aiuto.hidden = true;
      var riga = el("div", "riga"), prove = 0; riga.appendChild(g); riga.appendChild(aiuto);
      g.onclick = function () {
        if (!c.value.trim()) { es.className = "esito no"; es.textContent = "Scrivi qualcosa: il bianco vale zero, un tentativo no."; return; }
        prove++;
        if (giusta(x, c.value)) { es.className = "esito ok"; es.textContent = "Aggiustata! " + x.s; premio(); g.disabled = c.disabled = true; aiuto.hidden = true; avanti(true); }
        else { es.className = "esito no"; es.textContent = prove === 1 ? "Quasi: riguarda bene e riprova." : "Ancora no. Riprova, oppure chiedi la spiegazione."; if (prove === 1) sbaglio(); else aiuto.hidden = false; }
      };
      aiuto.onclick = function () { es.className = "esito"; es.textContent = x.s + " Torna fra poco: la prossima volta la scrivi tu."; g.disabled = c.disabled = aiuto.disabled = true; avanti(false); };
      c.addEventListener("keydown", function (ev) { if (ev.key === "Enter" && !g.disabled) { ev.preventDefault(); g.click(); } });
      box.appendChild(c); box.appendChild(riga); box.appendChild(es); return;
    }
    var ta = el("textarea"); ta.setAttribute("aria-label", "La tua risposta");
    var g2 = el("button", "p", "Controlla le idee"), mod = el("button", "s", "Fammi vedere una risposta buona"); g2.type = mod.type = "button"; mod.hidden = true;
    var r2 = el("div", "riga"), lista = el("ul", "idee"), bozza = el("p", "aiuto"), preso = false; bozza.hidden = true;
    r2.appendChild(g2); r2.appendChild(mod);
    g2.onclick = function () {
      if (ta.value.trim().length < 12) { es.className = "esito no"; es.textContent = "Scrivi almeno una frase intera."; return; }
      var k = idee(x, ta.value), manca = k.filter(function (y) { return !y.ok; }).length; lista.innerHTML = "";
      k.forEach(function (y) { lista.appendChild(el("li", y.ok ? "si" : "no", (y.ok ? "C'è: " : "Non la trovo: ") + y.n)); });
      mod.hidden = false; bozza.hidden = true;
      if (!manca) { es.className = "esito ok"; es.textContent = "Ci sono tutte le idee. Confrontala con quella di esempio e guarda come è scritta."; bozza.textContent = "Esempio: " + x.m; bozza.hidden = false; if (!preso) { preso = true; premio(); avanti(true); } }
      else { es.className = "esito"; es.textContent = manca === 1 ? "Manca un pezzo: aggiungilo e ricontrolla." : "Mancano " + manca + " pezzi: aggiungili e ricontrolla."; }
    };
    mod.onclick = function () { bozza.textContent = "Esempio: " + x.m + " Leggila, poi scrivi la tua con parole tue."; bozza.hidden = false; };
    ta.addEventListener("input", function () { if (!preso) bozza.hidden = true; });
    box.appendChild(ta); box.appendChild(r2); box.appendChild(lista); box.appendChild(es); box.appendChild(bozza);
    box.appendChild(el("p", "mut", "Il controllo cerca le parole chiave, non è un prof: se hai scritto l'idea con altre parole, fai decidere a papà."));
    var salta = el("button", "", "Ci torno dopo"); salta.type = "button"; salta.onclick = function () { dopo(false); }; box.appendChild(salta);
  }
  $("torna").onclick = function () { location.hash = ""; };
  addEventListener("hashchange", mostra); mostra();
  setTimeout(function () { if (!location.hash) elenco(); }, 2500);
})(typeof window !== "undefined" ? window : globalThis);
