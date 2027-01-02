/* Giochi comuni delle missioni: quiz (anche smistamento) e metti in fila.
   I numeri delle Scintille stanno solo in scintille.js. Chi sbaglia legge il perche con calma e va avanti lui. */
(function (g) {
  function mischia(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* Mescola senza mai restituire la fila gia giusta */
  function mischiaDiverso(a) { var b; do { b = mischia(a); } while (a.length > 1 && b.join("|") === a.join("|")); return b; }
  var API = { mischia: mischia, mischiaDiverso: mischiaDiverso };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  g.Giochi = API;
  if (typeof document === "undefined") return;

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function bot(x, c, f) { var b = el("button", c || "", x); b.type = "button"; b.onclick = f; return b; }
  function base(id) {
    var s = document.getElementById(id), p = { q: el("div", "domanda"), o: el("div", "opz"), e: el("p", "esito"), a: el("p", "opz"), b: el("div", "barra"), n: el("div") };
    p.e.setAttribute("aria-live", "polite"); p.b.appendChild(p.n);
    [p.q, p.o, p.e, p.a, p.b].forEach(function (x) { s.appendChild(x); });
    p.pulisci = function () { p.o.innerHTML = ""; p.a.innerHTML = ""; p.e.textContent = ""; };
    p.dici = function (ok, t) { p.e.className = "esito " + (ok ? "ok" : "no"); p.e.textContent = t; };
    p.avanti = function (f) { var b = bot("Avanti", "p", f); p.a.appendChild(b); b.focus({ preventScroll: true }); };
    return p;
  }
  /* Finito un gioco si segna; quando sono finiti tutti arriva la medaglia. */
  function finito(M, gioco) {
    Scintille.aggiungi(0, "missione " + M.nome, M.id + "-fine|" + gioco);
    Scintille.record(M.id + "|" + gioco, 1);
    var r = Scintille.dati().record;
    if (M.giochi.every(function (x) { return r[M.id + "|" + x]; })) Scintille.medaglia(M.id);
  }
  /* lista: [domanda, risposta giusta, perche, risposte sbagliate]. Con "scelte" i pulsanti sono sempre quelli, nello stesso ordine. */
  API.quiz = function (M, gioco, id, lista, scelte) {
    var p = base(id), coda, fatte;
    function parti() { coda = mischia(lista); fatte = 0; prossima(); }
    function prossima() {
      p.pulisci(); p.n.style.width = (fatte / lista.length * 100) + "%";
      if (!coda.length) { p.q.textContent = "Finito!"; p.dici(true, "Le hai fatte tutte e " + lista.length + "."); p.a.appendChild(bot("Ricomincia", "s", parti)); finito(M, gioco); return; }
      var d = coda.shift(); p.q.textContent = d[0];
      (scelte || mischia([d[1]].concat(d[3]))).forEach(function (r) {
        p.o.appendChild(bot(r, "", function () {
          var bene = r === d[1];
          [].forEach.call(p.o.children, function (b) { b.disabled = true; if (b.textContent === d[1]) b.classList.add("giusto"); });
          if (bene) { fatte++; p.dici(true, "Giusto! " + d[2]); Scintille.aggiungi(0, M.nome, M.id + "|" + gioco + "|" + d[0]); }
          else { p.dici(false, "No, " + d[1] + ". " + d[2] + " Torna fra poco."); Scintille.togli(0, M.nome, M.id + "|" + gioco + "|" + d[0]); coda.splice(Math.min(3, coda.length), 0, d); }
          p.avanti(prossima);
        }));
      });
    }
    parti();
  };
  /* file: [titolo, passi in ordine, perche]. Un solo errore pesa sulle Scintille, gli altri sono solo un aiuto. */
  API.fila = function (M, gioco, id, file) {
    var p = base(id), n, elenco = el("ol", "fila");
    p.o.parentNode.insertBefore(elenco, p.o);
    function parti() { n = 0; giro(); }
    function giro() {
      p.pulisci(); elenco.innerHTML = ""; p.n.style.width = (n / file.length * 100) + "%";
      if (n >= file.length) { p.q.textContent = "Finito!"; p.dici(true, "Tutte in fila."); p.a.appendChild(bot("Ricomincia", "s", parti)); finito(M, gioco); return; }
      var f = file[n], k = 0, sbagliato = false; p.q.textContent = f[0];
      mischiaDiverso(f[1]).forEach(function (x) {
        var b = bot(x, "", function () {
          if (x !== f[1][k]) { p.dici(false, "Non ancora: cosa viene prima?"); if (!sbagliato) { sbagliato = true; Scintille.togli(0, M.nome); } return; }
          k++; b.remove(); elenco.appendChild(el("li", "", x)); p.e.textContent = "";
          if (k < f[1].length) return;
          p.dici(true, (sbagliato ? "Ecco la fila giusta. " : "Perfetto! ") + f[2]);
          if (!sbagliato) Scintille.aggiungi(0, M.nome, M.id + "|" + gioco + "|" + f[0]);
          p.avanti(function () { n++; giro(); });
        });
        p.o.appendChild(b);
      });
    }
    parti();
  };
})(typeof window !== "undefined" ? window : globalThis);
