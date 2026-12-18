/* Armonia di Skooling: barra unica con le quattro aree e briciola per tornare all'area.
   Ogni pagina la carica; la mappa qui sotto dice a quale area appartiene ogni sezione. */
(function () {
  var AREE = [
    { id: "studio", nome: "Studio", href: "/studio/", c: "var(--a-studio)" },
    { id: "missioni", nome: "Missioni", href: "/missioni/", c: "var(--a-missioni)" },
    { id: "allenamento", nome: "Allenamento", href: "/allenamento/", c: "var(--a-allenamento)" },
    { id: "tesoro", nome: "Tesoro", href: "/tesoro/", c: "var(--a-tesoro)" }
  ];
  var MAPPA = { libri: "studio", quaderni: "studio", compiti: "studio", orario: "studio", ricordare: "studio", diario: "studio", studio: "studio",
    allenatore: "allenamento", allenamento: "allenamento",
    scintille: "tesoro", tesoro: "tesoro" };
  var primo = location.pathname.split("/").filter(Boolean)[0] || "";
  var areaId = primo ? (MAPPA[primo] || "missioni") : "";
  var area = AREE.filter(function (a) { return a.id === areaId; })[0];
  var paginaArea = area && location.pathname.replace(/\/+$/, "/") === area.href;

  function monta() {
    if (document.querySelector(".ar-bar")) return;
    var bar = document.createElement("header");
    bar.className = "ar-bar";
    var html = '<a class="ar-marchio" href="/">SKOOLING</a><nav aria-label="Aree della Scuola">';
    AREE.forEach(function (a) {
      html += '<a href="' + a.href + '" style="--c:' + a.c + '"' + (a.id === areaId ? ' aria-current="page"' : "") +
        '><span class="ar-pallino" aria-hidden="true"></span>' + a.nome + "</a>";
    });
    bar.innerHTML = html + "</nav>";
    document.body.insertBefore(bar, document.body.firstChild);
    if (area && !paginaArea) {
      var b = document.createElement("div");
      b.className = "ar-briciola";
      b.style.setProperty("--c", area.c);
      b.innerHTML = '<a href="' + area.href + '">&larr; ' + area.nome + "</a>";
      bar.insertAdjacentElement("afterend", b);
    }
  }
  if (!document.querySelector('link[href="/armonia.css"]')) {
    var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "/armonia.css"; document.head.appendChild(l);
  }
  if (document.body) monta(); else document.addEventListener("DOMContentLoaded", monta);
})();
