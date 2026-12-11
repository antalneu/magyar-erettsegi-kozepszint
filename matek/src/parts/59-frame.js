
/* Közös keret (Irodalom · Történelem · Matek egy címen): a build window.__SITE__-ot ad át (home, subjects).
   Itt épül a tantárgyváltó (ERETTSEGI_SWITCH), a téma gombja, a teljes képernyős menü, a telefonos alsó sáv
   és a lábléc tantárgylinkjei; a menük kijelölése a címből (hash) jön. Önállóan a nyilvános közös oldalra mutatunk. */
(function () {
  var PUB = "https://antalneu.github.io/magyar-erettsegi-kozepszint/";
  var S = (window.__SITE__ && typeof window.__SITE__ === "object") ? window.__SITE__ : null;
  var home = S && S.home ? S.home : PUB + "index.html";
  var list = S && Array.isArray(S.subjects) ? S.subjects : [
    { k: "m", short: "Irodalom", title: "Magyar nyelv és irodalom", href: PUB + "magyar/index.html" },
    { k: "t", short: "Történelem", title: "Történelem", href: PUB + "tori/index.html" },
    { k: "e", short: "Matek", title: "Matematika (emelt szint)", href: "index.html" }
  ];
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var others = list.filter(function (s) { return s.k !== "e"; });
  var P = {menu: '<path d="M4 8.5h16M4 15.5h16"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>', sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 2.5v2M12 19.5v2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M2.5 12h2M19.5 12h2M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>', moon: '<path d="M19.5 14.6A7.8 7.8 0 1 1 9.4 4.5a6.2 6.2 0 0 0 10.1 10.1z"/>', close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', home: '<path d="M3.5 10.2 12 3.5l8.5 6.7"/><path d="M5.5 8.8V20.5h13V8.8"/><path d="M10 20.5v-5.5h4v5.5"/>', book: '<path d="M2.5 5h6A3.5 3.5 0 0 1 12 8.5v12a2.8 2.8 0 0 0-2.8-2.8H2.5z"/><path d="M21.5 5h-6A3.5 3.5 0 0 0 12 8.5v12a2.8 2.8 0 0 1 2.8-2.8h6.7z"/>', pencil: '<path d="M16.2 4.3a2.2 2.2 0 0 1 3.1 3.1L8 18.7l-4.2 1.1L4.9 15.6z"/><path d="m14.5 6 3.1 3.1"/>', exam: '<path d="M14 3.5H6.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V9z"/><path d="M14 3.5V9h5.5"/><path d="M8.5 13h7M8.5 16.5h4.5"/>', grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'};
  var SV = function (n) { return '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + P[n] + "</svg>"; };
  var $ = function (q) { return document.querySelector(q); };
  var $$ = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };

  window.ERETTSEGI_SWITCH = function () {
    return '<nav class="switch" aria-label="Tantárgy">' + list.map(function (s) {
      return s.k === "e" ? '<span aria-current="page"><i class="sd e" aria-hidden="true"></i>' + esc(s.short) + "</span>"
        : '<a href="' + esc(s.href) + '"><i class="sd ' + esc(s.k) + '" aria-hidden="true"></i>' + esc(s.short) + "</a>";
    }).join("") + "</nav>";
  };
  // téma gomb: ikon (nap/hold) és felolvasható címke
  window.ERETTSEGI_THEMEBTN = function (b, t) {
    if (!b) return;
    var l = t === "dark" ? "Téma: sötét" : "Téma: világos";
    b.innerHTML = SV(t === "dark" ? "moon" : "sun"); b.setAttribute("aria-label", l + " (váltás)"); b.title = l;
  };
  window.ERETTSEGI_THEMEBTN($("#theme"), document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");

  $$("[data-home]").forEach(function (a) { a.setAttribute("href", home); });
  var fl = $("#subjlinks");
  if (fl) fl.innerHTML = '<a href="' + esc(home) + '">Minden tantárgy</a>' + others.map(function (s) { return '<a href="' + esc(s.href) + '">' + esc(s.title) + "</a>"; }).join("");

  // teljes képernyős menü és alsó sáv
  // az Ismétlés a közös oldalon a témakörönkénti feladatgyűjtő (hivatalos feladatok PDF-ben)
  var RVH = window.__SITE__ && window.__SITE__.review ? window.__SITE__.review + "?s=e" : "";
  var NAVG = [
    ["Tanulás", [["", "Kezdőlap"], ["temak", "Tananyag"], ["gyakorlas", "Gyakorlás"], ["ismetles", "Ismétlés"], ["erettsegi", "Érettségi feladatok"], ["proba", "Próbaérettségi"], ["szobeli", "Szóbeli tételek"]]],
    ["Saját", [["terv", "Tanulási terv"], ["haladas", "Haladás"]]],
    ["Kézikönyv", [["kepletek", "Képlettár"], ["kovetelmenyek", "Követelmények és lefedettség"], ["vizsga", "A vizsga"], ["forrasok", "Források"]]]
  ];
  var BOTTOM = [["", "Kezdőlap", "home"], ["temak", "Tananyag", "book"], ["gyakorlas", "Gyakorlás", "pencil"], ["erettsegi", "Érettségi", "exam"]];
  var dr = $("#drawer"), mb = $("#menubtn"), bn = $("#bottomnav");
  if (dr) dr.querySelector(".panel").innerHTML = '<div class="dr-head"><span class="dr-k">Matematika · emelt szint</span><button type="button" class="iconbtn" data-shell="close" aria-label="Menü bezárása">' + SV("close") + "</button></div>" +
    '<nav class="nav" aria-label="Fő navigáció">' + NAVG.map(function (g) {
      return '<div class="navgroup" aria-hidden="true">' + esc(g[0]) + "</div><ul>" + g[1].map(function (n) { return '<li><a href="' + (n[0] === "ismetles" && RVH ? esc(RVH) : "#/" + n[0]) + '" data-k="' + n[0] + '">' + esc(n[1]) + "</a></li>"; }).join("") + "</ul>";
    }).join("") + "</nav>" +
    '<a class="dr-x dr-home" href="' + esc(home) + '"><span class="dr-xk">érettségi</span><span class="dr-xt">Minden tantárgy</span><span class="dr-xa" aria-hidden="true">' + SV("grid") + "</span></a>" +
    others.map(function (x) { return '<a class="dr-x" href="' + esc(x.href) + '"><span class="dr-xk">Másik tantárgy</span><span class="dr-xt">' + esc(x.title) + '</span><span class="dr-xa" aria-hidden="true">' + SV("arrow") + "</span></a>"; }).join("");
  if (bn) bn.innerHTML = BOTTOM.map(function (n) { return '<a href="#/' + n[0] + '" data-k="' + n[0] + '">' + SV(n[2]) + "<span>" + esc(n[1]) + "</span></a>"; }).join("") +
    '<button type="button" data-shell="menu" aria-haspopup="dialog" aria-controls="drawer" aria-expanded="false">' + SV("grid") + "<span>Több</span></button>";

  // melyik menüpont az aktuális: a cím első része; a témakör- és leckeoldal a Tananyaghoz, az ismétlés a Gyakorláshoz tartozik
  function curKey() {
    var p = (location.hash || "").replace(/^#\/?/, "").split("?")[0].split("/").filter(Boolean), sec = p[0] || "";
    if (sec === "tema" || sec === "lecke") return "temak";
    var L = window.LESSONS || [], T = window.TOPICS || [];
    if (sec && (L.some(function (l) { return l && l.id === sec; }) || T.some(function (t) { return t && t.id === sec; }))) return "temak";
    return sec;
  }
  function mark(a, on) { if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); }
  function sync() {
    var k = curKey(), kb = k === "ismetles" ? "gyakorlas" : k;   // a régi #/ismetles cím (átirányító oldal) a Gyakorláshoz tartozik
    $$(".topnav a").forEach(function (a) { mark(a, a.getAttribute("data-k") === k); });
    $$(".drawer .nav a").forEach(function (a) { mark(a, a.getAttribute("data-k") === k); });
    var inMain = BOTTOM.some(function (n) { return n[0] === kb; });
    $$(".bottomnav a").forEach(function (a) { mark(a, a.getAttribute("data-k") === kb); });
    var more = $(".bottomnav button"); if (more) mark(more, !inMain);
  }
  var INERT = [".topbar", ".shell", "footer.site", "#bottomnav", ".storage-warn"], back = null;
  function setInert(on) { INERT.forEach(function (q) { var e = $(q); if (!e) return; e.inert = on; if (on) e.setAttribute("aria-hidden", "true"); else e.removeAttribute("aria-hidden"); }); }
  function expanded(v) { [mb, $(".bottomnav button")].forEach(function (b) { if (b) b.setAttribute("aria-expanded", v ? "true" : "false"); }); }
  function openNav() {
    if (!dr || !dr.hidden) return;
    back = document.activeElement; sync(); dr.hidden = false; document.documentElement.classList.add("nav-open"); expanded(true); setInert(true);
    var c = dr.querySelector("[data-shell=close]"); if (c) c.focus();
  }
  function closeNav(noFocus) {
    if (!dr || dr.hidden) return;
    dr.hidden = true; document.documentElement.classList.remove("nav-open"); expanded(false); setInert(false);
    if (!noFocus && back && back.focus) back.focus();
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-shell]") : null;
    if (t) { if (t.getAttribute("data-shell") === "menu") openNav(); else closeNav(); return; }
    if (e.target.closest && e.target.closest(".drawer a")) closeNav(true);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && dr && !dr.hidden) { e.preventDefault(); closeNav(); } });
  window.addEventListener("hashchange", function () { closeNav(true); sync(); });
  sync();
})();
