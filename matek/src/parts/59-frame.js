/* Közös keret (DESIGN.md v8, Keret): fejléc, tárgyváltó, alsó sáv és beállítások az ERS.shell-ből.
   A build window.__SITE__-ot ad át (home, subjects); önállóan a nyilvános közös oldalra mutatunk.
   Itt csak az van, ami a mathez kell: a fő menüpont kiválasztása a címből és a téma kezelése. */
(function () {
  var PUB = "https://antalneu.github.io/magyar-erettsegi-kozepszint/";
  var S = (window.__SITE__ && typeof window.__SITE__ === "object") ? window.__SITE__ : null;
  var list = S && Array.isArray(S.subjects) ? S.subjects : [
    { k: "m", href: PUB + "magyar/index.html" }, { k: "t", href: PUB + "tori/index.html" }, { k: "e", href: "index.html" }
  ];
  var KEY = "erettsegi:theme", mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  function getTheme() { var t = null; try { t = localStorage.getItem(KEY); } catch (e) { /* nincs tároló */ } if (/^(auto|light|dark|system)$/.test(t || "")) return t; var e = null; try { e = JSON.parse(localStorage.getItem("emm.theme") || "null"); } catch (x) { /* */ } return e === "dark" || e === "light" ? e : "auto"; }
  function applyTheme(t) {
    var d = t !== "light" && (t !== "system" || !!(mq && mq.matches));
    document.documentElement.setAttribute("data-theme", d ? "dark" : "light");
    try { localStorage.setItem(KEY, t); localStorage.setItem("emm.theme", JSON.stringify(d ? "dark" : "light")); } catch (e) { /* a mentés nem érhető el */ }
  }
  if (mq) { try { mq.addEventListener("change", function () { if (getTheme() === "system") applyTheme("system"); }); } catch (e) { /* régi böngésző */ } }
  /* melyik fő menüpont alá tartozik egy útvonal; a Kézikönyv oldalai (képlettár, követelmények, vizsga, források) a Tananyag alá; a keresés egyik alá sem */
  var PRIMARY_OF = { "": "", tananyag: "tananyag", gyakorlas: "gyakorlas", erettsegi: "gyakorlas", proba: "gyakorlas", szobeli: "gyakorlas", ismetles: "gyakorlas", haladas: "haladas", terv: "haladas",
    kezikonyv: "tananyag", kepletek: "tananyag", kovetelmenyek: "tananyag", vizsga: "tananyag", forrasok: "tananyag" };
  function sync() {
    var sec = (location.hash || "").replace(/^#\/?/, "").split("?")[0].split("/")[0] || "";
    ERS.shell.update(Object.prototype.hasOwnProperty.call(PRIMARY_OF, sec) ? PRIMARY_OF[sec] : null);
  }
  ERS.shell.mount({
    subj: "e", home: S && S.home ? S.home : PUB + "index.html",
    subjects: list.map(function (x) { return { k: x.k, href: x.href }; }),
    onSearch: function () { var i = document.getElementById("s-q"); if (i) { i.focus(); i.select(); } else location.hash = "#/kereses"; },
    getTheme: getTheme, setTheme: applyTheme,
    extraSettings: [{ label: "Kézikönyv", href: "#/kezikonyv" }, { label: "Mentés és visszatöltés", href: "#/haladas?r=mentes" }]
  });
  window.addEventListener("hashchange", sync);
  sync();
})();
