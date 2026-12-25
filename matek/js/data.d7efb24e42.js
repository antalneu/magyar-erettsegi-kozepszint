
/* Kis magyarázó ábrák a fogalmak mellé. Kulcs: "lecke:fogalom sorszáma", "lecke:t<n>": a téma saját ábrája (n a téma sorszáma).
   Egy ábra: [szöveges leírás a képernyőolvasónak, k => rajz, képaláírás (elhagyható)]. A vászon 280 egység széles, 1 egység ≈ 1 px.
   Színek (05-lx.css): alapvonal = szövegszín, "k" = a lényeg (sárga), "b" = a második elem (kék), "t" = vékony segédvonal, "d" = szaggatott. */
(function () {
  "use strict";
  const num = v => +v.toFixed(1), RAD = Math.PI / 180;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  // feliratok: egybetűs változó dőlt, sin/cos/log álló matematikai betű, ^ és _ felső, illetve alsó index
  const FN = /^(sin|cos|tg|log|lg|ln)$/, PR = /^(ab|ac|ax|bc|kx|mx|xy|rπ|AB|BA)$/;
  function word(s) {
    const q = s.split(/(\$?\p{L}+)/u); let it = 0;
    return q.map((w, i) => {
      if (!(i % 2)) { const g = it && /^[(']/.test(w); it = 0; return g ? '<tspan dx="2">' + w.match(/^'*./)[0] + "</tspan>" + esc(w.replace(/^'*./, "")) : esc(w); }
      // az "a" névelőként álló betű; változóként ilyen helyen "$a"
      const v = w[0] === "$" ? w.slice(1) : w, art = v === w && w === "a" && (/^ \d/.test(q[i + 1]) || (q[i + 1] === " " && (q[i + 2] || "").length > 1));
      it = !art && !/-$/.test(q[i - 1]) && q[i + 1][0] !== "." && (v.length === 1 && !/[πΩÉ]/.test(v) || PR.test(v));
      return it ? '<tspan class="kf-i">' + v + "</tspan>" : FN.test(v) || v === "π" || v === "Ω" ? '<tspan class="kf-m">' + v + "</tspan>" : esc(v);
    }).join("");
  }
  function rich(s) {
    let h = "", back = 0;
    String(s).split(/([\^_](?:\{[^}]*\}|.))/).forEach((x, i) => {
      if (i % 2) { const up = x[0] === "^", b = x.slice(1).replace(/[{}]/g, ""), d = up ? -5 : 4; h += '<tspan class="kf-s" dy="' + (d + back) + '">' + word(b) + "</tspan>"; back = -d; }
      else if (x) { h += back ? '<tspan dy="' + back + '">' + word(x) + "</tspan>" : word(x); back = 0; }
    });
    return h;
  }
  const OFF = { n: [0, -9, "middle"], s: [0, 20, "middle"], e: [9, 5, "start"], w: [-9, 5, "end"], ne: [7, -7, "start"], nw: [-7, -7, "end"], se: [7, 17, "start"], sw: [-7, 17, "end"], c: [0, 5, "middle"] };
  function K(w, h) { this.w = w || 280; this.h = h || 190; this.s = this.T = ""; this.X = x => x; this.Y = y => y; this.k = 1; }
  K.prototype = {
    size(w, h) { this.w = w; this.h = h; return this; },
    cl(c) { return ' class="' + String(c || "w").split("").map(x => "kf-" + x).join(" ") + '"'; },
    // koordináta-rendszer: x0..x1, y0..y1; o.g rács, o.n = 0: tengelynevek nélkül, o.b: [bal, fel, jobb, le] kivágás a vásznon
    ax(x0, x1, y0, y1, o) {
      o = o || {}; const b = o.b || [0, 0, this.w, this.h], W = b[2] - b[0], H = b[3] - b[1];
      this.X = x => b[0] + (x - x0) / (x1 - x0) * W; this.Y = y => b[3] - (y - y0) / (y1 - y0) * H; this.k = W / (x1 - x0); this.R = [x0, x1, y0, y1]; this.q = 1;
      const L = (a, c, d, e, q) => { this.s += "<line" + this.cl(q) + ' x1="' + num(this.X(a)) + '" y1="' + num(this.Y(c)) + '" x2="' + num(this.X(d)) + '" y2="' + num(this.Y(e)) + '"/>'; };
      if (o.g !== 0) { const g = o.g || 1; for (let x = Math.ceil(x0 / g) * g; x <= x1; x += g) L(x, y0, x, y1, "r"); for (let y = Math.ceil(y0 / g) * g; y <= y1; y += g) L(x0, y, x1, y, "r"); }
      const xa = y0 <= 0 && y1 >= 0 ? 0 : y0, ya = x0 <= 0 && x1 >= 0 ? 0 : x0;
      L(x0, xa, x1, xa, "x"); L(ya, y0, ya, y1, "x");
      if (o.n !== 0) { const nm = o.n || ["x", "y"]; this.raw(b[2] - 4, this.Y(xa) - 7, nm[0], "end", "m"); this.raw(this.X(ya) + 7, b[1] + 14, nm[1], "start", "m"); }
      return this;
    },
    // a feliratok minden vonal fölé kerülnek; grafikonon háttérszínű szegéllyel ("~" kezdetű felirat: szegély nélkül, színezett területre)
    raw(x, y, s, a, c) { if (!s) return this; const q = this.q && s[0] !== "~"; if (s[0] === "~") s = s.slice(1); const t = z => '<text class="kf-tx' + (c ? " kf-t" + c : "") + z + '" x="' + num(x) + '" y="' + num(y) + '" text-anchor="' + (a || "middle") + '">' + rich(s) + "</text>"; this.T += (q ? t(" kf-q") : "") + t(""); return this; },
    t(x, y, s, pos, c) { const o = OFF[pos || "c"]; return this.raw(this.X(x) + o[0], this.Y(y) + o[1], s, o[2], c); },
    f(fn, c, a, b) {
      const R = this.R; a = a == null ? R[0] : a; b = b == null ? R[1] : b; const n = 160, sp = R[3] - R[2]; let d = "", pr = null;
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = fn(x); if (!isFinite(y) || y < R[2] - sp || y > R[3] + sp) { pr = null; continue; } d += (pr === null || Math.abs(y - pr) > sp * .9 ? "M" : "L") + num(this.X(x)) + " " + num(this.Y(y)); pr = y; }
      this.s += "<path" + this.cl(c) + ' d="' + d + '"/>'; return this;
    },
    // terület két függvény (vagy egy függvény és a tengely) között
    ar(fn, a, b, c, g) { const n = 60, P = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; P.push([x, fn(x)]); } if (g) for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; P.push([x, g(x)]); } else P.push([b, 0], [a, 0]); return this.g(P, c || "K"); },
    l(x1, y1, x2, y2, c) {
      c = c || "w"; const arrow = c.includes("a"), X1 = this.X(x1), Y1 = this.Y(y1); let X2 = this.X(x2), Y2 = this.Y(y2); c = c.replace("a", "") || "w";
      if (arrow) { const L = Math.hypot(X2 - X1, Y2 - Y1) || 1, u = (X2 - X1) / L, v = (Y2 - Y1) / L, q = 10, z = 4.5; this.s += '<path class="kf-h ' + c.split("").map(x => "kf-h" + x).join(" ") + '" d="M' + num(X2) + " " + num(Y2) + "L" + num(X2 - q * u - z * v) + " " + num(Y2 - q * v + z * u) + "L" + num(X2 - q * u + z * v) + " " + num(Y2 - q * v - z * u) + 'Z"/>'; X2 -= u * 7; Y2 -= v * 7; }
      this.s += "<line" + this.cl(c) + ' x1="' + num(X1) + '" y1="' + num(Y1) + '" x2="' + num(X2) + '" y2="' + num(Y2) + '"/>'; return this;
    },
    // íves nyíl (kanyar: h képpont)
    cv(x1, y1, x2, y2, h, c, s) {
      const X1 = this.X(x1), Y1 = this.Y(y1), X2 = this.X(x2), Y2 = this.Y(y2), L = Math.hypot(X2 - X1, Y2 - Y1) || 1, mx = (X1 + X2) / 2 + (Y2 - Y1) / L * h, my = (Y1 + Y2) / 2 - (X2 - X1) / L * h; c = c || "k";
      let u = X2 - mx, v = Y2 - my; const q = Math.hypot(u, v) || 1; u /= q; v /= q;
      this.s += "<path" + this.cl(c) + ' d="M' + num(X1) + " " + num(Y1) + "Q" + num(mx) + " " + num(my) + " " + num(X2 - u * 6) + " " + num(Y2 - v * 6) + '"/><path class="kf-h ' + c.split("").map(x => "kf-h" + x).join(" ") + '" d="M' + num(X2) + " " + num(Y2) + "L" + num(X2 - 9 * u - 4 * v) + " " + num(Y2 - 9 * v + 4 * u) + "L" + num(X2 - 9 * u + 4 * v) + " " + num(Y2 - 9 * v - 4 * u) + 'Z"/>';
      return s ? this.raw((X1 + X2) / 2 + (Y2 - Y1) / L * h * .5, (Y1 + Y2) / 2 - (X2 - X1) / L * h * .5 + (h > 0 ? -5 : 16), s, "middle", c === "w" || c === "t" ? "" : c) : this;
    },
    g(P, c) { this.s += "<path" + this.cl(c) + ' d="M' + P.map(p => num(this.X(p[0])) + " " + num(this.Y(p[1]))).join("L") + 'Z"/>'; return this; },
    pl(P, c) { this.s += "<path" + this.cl(c) + ' d="M' + P.map(p => num(this.X(p[0])) + " " + num(this.Y(p[1]))).join("L") + '"/>'; return this; },
    c(x, y, r, c) { this.s += "<circle" + this.cl(c) + ' cx="' + num(this.X(x)) + '" cy="' + num(this.Y(y)) + '" r="' + num(r * this.k) + '"/>'; return this; },
    el(x, y, rx, ry, c) { this.s += "<ellipse" + this.cl(c) + ' cx="' + num(this.X(x)) + '" cy="' + num(this.Y(y)) + '" rx="' + rx + '" ry="' + ry + '"/>'; return this; },
    // pont felirattal; c: "k" sárga, "o" üres (nem tartozik hozzá)
    p(x, y, s, pos, c) { this.s += '<circle class="kf-p' + (c ? " kf-p" + c : "") + '" cx="' + num(this.X(x)) + '" cy="' + num(this.Y(y)) + '" r="4"/>'; return s ? this.t(x, y, s, pos || "ne", c === "k" || c === "b" ? c : "") : this; },
    r(x, y, w, h, c, s, tc) { this.s += "<rect" + this.cl(c) + ' x="' + num(x) + '" y="' + num(y) + '" width="' + num(w) + '" height="' + num(h) + '"/>'; return s != null ? this.raw(x + w / 2, y + h / 2 + 5, s, "middle", tc) : this; },
    // körív fokban, matematikai irányban
    a(x, y, r, a1, a2, c, pie) { const k = this.k, X = this.X(x), Y = this.Y(y), q = a => num(X + r * k * Math.cos(a * RAD)) + " " + num(Y - r * k * Math.sin(a * RAD)); this.s += "<path" + this.cl(c) + ' d="' + (pie ? "M" + num(X) + " " + num(Y) + "L" : "M") + q(a1) + "A" + num(r * k) + " " + num(r * k) + " 0 " + (Math.abs(a2 - a1) > 180 ? 1 : 0) + " " + (a2 > a1 ? 0 : 1) + " " + q(a2) + (pie ? "Z" : "") + '"/>'; return this; },
    // szög jele a V csúcsnál az A és B irány között (mindig a kisebbik szög), R képpont sugárral
    an(V, A, B, R, s, c) {
      const vx = this.X(V[0]), vy = this.Y(V[1]), d = P => Math.atan2(vy - this.Y(P[1]), this.X(P[0]) - vx); let a = d(A), b = d(B); while (b - a > Math.PI) b -= 2 * Math.PI; while (a - b > Math.PI) a -= 2 * Math.PI;
      const q = t => num(vx + R * Math.cos(t)) + " " + num(vy - R * Math.sin(t)), m = (a + b) / 2; this.s += "<path" + this.cl(c || "k") + ' d="M' + q(a) + "A" + R + " " + R + " 0 0 " + (b > a ? 0 : 1) + " " + q(b) + '"/>';
      return s ? this.raw(vx + (R + 12) * Math.cos(m), vy - (R + 12) * Math.sin(m) + 5, s, "middle", c === "b" || c === "t" ? c : "k") : this;
    },
    // derékszög jele
    ra(V, A, B, z) { z = z || 11; const vx = this.X(V[0]), vy = this.Y(V[1]), u = P => { const x = this.X(P[0]) - vx, y = this.Y(P[1]) - vy, L = Math.hypot(x, y); return [x / L * z, y / L * z]; }, a = u(A), b = u(B); this.s += '<path class="kf-t" d="M' + num(vx + a[0]) + " " + num(vy + a[1]) + "L" + num(vx + a[0] + b[0]) + " " + num(vy + a[1] + b[1]) + "L" + num(vx + b[0]) + " " + num(vy + b[1]) + '"/>'; return this; },
    // szakasz felirata a felezőpontnál, d képponttal eltolva a normális irányában
    sl(A, B, s, d, c) { const x1 = this.X(A[0]), y1 = this.Y(A[1]), x2 = this.X(B[0]), y2 = this.Y(B[1]), L = Math.hypot(x2 - x1, y2 - y1), n = [(y2 - y1) / L, -(x2 - x1) / L]; return this.raw((x1 + x2) / 2 + n[0] * d, (y1 + y2) / 2 + n[1] * d + 5, s, "middle", c); },
    // számegyenes y magasságban, a..b értékekkel, jelölt értékek
    nl(a, b, y, M) { this.X = x => 14 + (x - a) / (b - a) * (this.w - 28); this.Y = v => v; this.k = (this.w - 28) / (b - a); this.l(a, y, b + (b - a) * .035, y, "ta"); (M || []).forEach(m => { const v = Array.isArray(m) ? m : [m, String(m).replace(".", ",").replace("-", "−")]; this.s += '<line class="kf-t" x1="' + num(this.X(v[0])) + '" y1="' + (y - 5) + '" x2="' + num(this.X(v[0])) + '" y2="' + (y + 5) + '"/>'; if (v[1]) this.raw(this.X(v[0]), y + 23, v[1], "middle", "m"); }); return this; },
    // osztás a tengelyeken: csak a megadott értékek
    tk(xs, ys) { (xs || []).forEach(v => { const m = Array.isArray(v) ? v : [v, String(v).replace(".", ",").replace("-", "−")]; this.raw(this.X(m[0]), this.Y(0) + 17, m[1], "middle", "m"); }); (ys || []).forEach(v => { const m = Array.isArray(v) ? v : [v, String(v).replace(".", ",").replace("-", "−")]; this.raw(this.X(0) - 6, this.Y(m[0]) + 5, m[1], "end", "m"); }); return this; }
  };
  const A = window.KISABRA = {};
  window.KISABRA_ADD = o => Object.assign(A, o);
  let uid = 0;
  // képaláírás: a műveleti jelnél és a kötőjelnél nem törik el a sor
  const cap = s => s.replace(/ ([=≈≠<>≤≥·+−:|]) /g, "\u00a0$1\u00a0").replace(/(sin|cos|tg) (?=\S)/g, "$1\u00a0").replace(/P\([^)]*\)|[\p{L}\d%π]+-[\p{L}\d]+/gu, '<span class="kf-n">$&</span>');
  // HTML: figure az SVG-vel; mini: kis előnézet az áttekintéshez (felirat nélkül, a képernyőolvasó elől rejtve)
  window.kisabraHTML = function (key, mini) {
    const d = A[key]; if (!d) return "";
    const k = new K(); d[1](k); const id = "kf-c" + (++uid);
    const svg = '<svg viewBox="0 0 ' + k.w + " " + k.h + '"' + (mini ? ' aria-hidden="true" focusable="false"' : ' role="img" aria-label="' + esc(d[0]).replace(/"/g, "&quot;") + '"') + '><defs><clipPath id="' + id + '"><rect width="' + k.w + '" height="' + k.h + '"/></clipPath></defs><g clip-path="url(#' + id + ')">' + k.s + k.T + "</g></svg>";
    return mini ? '<span class="kf kf-mini' + (k.R ? " kf-gr" : "") + '">' + svg + "</span>" : '<figure class="kf">' + svg + (d[2] ? "<figcaption>" + cap(d[2]) + "</figcaption>" : "") + "</figure>";
  };
})();

;

/* Kis ábrák 1: halmazok, logika, kombinatorika, gráfok, számelmélet, algebra, egyenletek. */
(function () {
  "use strict";
  // két kör: metszet (lencse), bal és jobb különbség
  const pt = (k, d, c) => { k.s += "<path" + k.cl(c) + ' d="' + d + '"/>'; return k; };
  function venn(k, x1, x2, y, r, what, la, lb) {
    const m = (x1 + x2) / 2, h = Math.sqrt(r * r - (x2 - x1) * (x2 - x1) / 4), a = "A" + r + " " + r + " 0 ", T = m + " " + (y - h).toFixed(1), B = m + " " + (y + h).toFixed(1);
    if (/l/.test(what)) pt(k, "M" + T + a + "1 0 " + B + a + "0 1 " + T + "Z", "K");
    if (/r/.test(what)) pt(k, "M" + T + a + "1 1 " + B + a + "0 0 " + T + "Z", "K");
    if (/m/.test(what)) pt(k, "M" + T + a + "0 1 " + B + a + "0 1 " + T + "Z", "K");
    if (/M/.test(what)) pt(k, "M" + T + a + "0 1 " + B + a + "0 1 " + T + "Z", "W");
    k.c(x1, y, r, "w").c(x2, y, r, "w");
    if (la) k.raw(x1 - r * .55, y + 5, la).raw(x2 + r * .55, y + 5, lb);
    return k;
  }
  // rekeszek egymás mellett, alattuk felirat
  function boxes(k, y, items, w, gap, sub, h) {
    const n = items.length, L = n * w + (n - 1) * gap; let x = (k.w - L) / 2;
    items.forEach((s, i) => { const on = s[0] === "*"; k.r(x, y, w, h || 36, on ? "kK" : "w", on ? s.slice(1) : s); if (sub && sub[i]) k.raw(x + w / 2, y + (h || 36) + 19, sub[i], "middle", "m"); x += w + gap; });
    return k;
  }
  const dots = (k, x, y, c, r, g, cl) => { for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) k.c(x + i * g, y + j * g, 6, cl || "I"); return k; };
  const graf = (k, P, E, c) => { E.forEach(e => k.l(P[e[0]][0], P[e[0]][1], P[e[1]][0], P[e[1]][1], e[2] || c || "w")); return k; };
  const pts = (k, P, names, ex) => { P.forEach((p, i) => k.p(p[0], p[1], names ? names[i] : "", p[2] || "n", ex && ex.includes(i) ? "k" : "")); return k; };

  window.KISABRA_ADD({
    "halmazok:0": ["Egy halmaz ábrája: a 2, a 4 és a 6 a körben van, az 5 kívül.", k => { k.size(280, 150).el(125, 75, 92, 58, "wK").raw(48, 24, "A"); k.p(85, 60, "2", "e").p(140, 45, "4", "e").p(120, 100, "6", "e").p(245, 85, "5", "n"); }, "A 2, a 4 és a 6 eleme A-nak, az 5 nem."],
    "halmazok:2": ["A teljes egészében B belsejében van, tehát A részhalmaza B-nek.", k => k.size(280, 150).el(140, 75, 118, 64, "w").el(115, 82, 58, 38, "wK").raw(115, 87, "A").raw(222, 80, "B"), "A minden eleme B-ben is benne van."],
    "halmazok:5": ["Három Venn-diagram: az unió, a metszet és a különbség beszínezve.", k => { k.size(280, 116); venn(k, 34, 58, 42, 27, "lrm"); venn(k, 128, 152, 42, 27, "m"); venn(k, 222, 246, 42, 27, "l"); k.raw(46, 98, "A ∪ B").raw(140, 98, "A ∩ B").raw(234, 98, "A \\ B"); }, "A bal kör az A, a jobb a B. A sárga rész az eredmény."],
    "halmazok:4": ["A komplementer: az alaphalmaznak az a része, amely A-n kívül esik.", k => k.size(280, 150).r(20, 12, 240, 126, "wK").c(120, 75, 44, "wW").raw(120, 80, "A").raw(240, 36, "H").raw(212, 82, "nem A")],
    "halmazok:7": ["De Morgan: az unió komplementere a két körön kívüli rész, a metszet komplementere minden, ami nem a közös rész.", k => { k.size(280, 142); k.r(6, 8, 128, 92, "wK").c(54, 54, 30, "wW").c(84, 54, 30, "wW"); venn(k, 54, 84, 54, 30, ""); k.r(146, 8, 128, 92, "wK"); venn(k, 194, 224, 54, 30, "M"); k.raw(70, 124, "nincs egyikben sem").raw(210, 124, "nincs mindkettőben"); }],
    "halmazok:6": ["Az y = x egyenes vonal, az y < x feltétel az egyenes alatti félsík.", k => k.ax(-4, 4, -2.7, 2.7, { n: ["~x", "y"] }).g([[-2.7, -2.7], [2.7, 2.7], [4, 2.7], [4, -2.7]], "K").f(x => x, "k").t(1.1, 2.1, "y = x", "c", "k").t(2.6, -1.2, "~y < x"), "Az egyenlet vonalat ad, az egyenlőtlenség területet."],
    "halmazok:8": ["Három kör: a csak egy halmazba tartozó részeket egyszer, a páronkénti közös részeket kétszer, a hármas közös részt háromszor számoljuk.", k => { k.size(280, 196).c(112, 72, 56, "wK").c(168, 72, 56, "wK").c(140, 122, 56, "wK"); k.raw(86, 64, "1").raw(194, 64, "1").raw(140, 160, "1").raw(140, 58, "2").raw(104, 112, "2").raw(176, 112, "2").raw(140, 95, "3", "middle", "h"); k.raw(48, 28, "A").raw(232, 28, "B").raw(204, 178, "C"); }, "Ennyiszer számolod az egyes részeket, ha csak összeadod a három elemszámot."],

    "szamossag:0": ["Két halmaz elemei párba állítva: mindegyikhez pontosan egy nyíl tartozik.", k => { k.size(280, 170).el(70, 85, 44, 78, "w").el(210, 85, 44, 78, "w"); [["1", "a"], ["2", "b"], ["3", "c"], ["4", "d"]].forEach((r, i) => { const y = 35 + i * 34, z = 35 + [1, 0, 3, 2][i] * 34; k.p(74, y, r[0], "w").p(206, y, r[1], "e").l(82, y, 198, z, "ka"); }); }, "Senki nem marad ki, és senkinek nincs két párja."],
    "szamossag:1": ["A pozitív egészek és a páros számok párosítása: n párja 2n.", k => { k.size(280, 130); [1, 2, 3, 4, 5].forEach((n, i) => { const x = 34 + i * 47; k.raw(x, 32, String(n)).l(x, 42, x, 84, "ka").raw(x, 106, String(2 * n), "middle", "k"); }); k.raw(262, 32, "…").raw(262, 106, "…"); }, "Minden n párja a 2n, így a páros számok „ugyanannyian” vannak."],
    "szamossag:2": ["Átlós eljárás: négy végtelen tizedestört egymás alatt, az átlóban álló jegyek kiemelve.", k => { k.size(280, 170); ["5139", "7284", "0615", "3384"].forEach((s, i) => { const y = 30 + i * 34; k.raw(66, y + 5, "0,", "end"); [...s].forEach((c, j) => { const x = 88 + j * 36; if (i === j) k.r(x - 13, y - 14, 26, 28, "kK"); k.raw(x, y + 5, c, "middle", i === j ? "h" : ""); }); k.raw(236, y + 5, "…"); }); k.raw(140, 164, "", "middle"); }, "Az új szám az n-edik sortól az n-edik jegyében tér el, ezért egyik sorral sem egyezik."],

    "logika:1": ["A tagadás a kör helyett a körön kívüli rész.", k => k.size(280, 130).r(30, 10, 220, 110, "wK").c(120, 65, 38, "wW").raw(120, 70, "A").raw(206, 71, "¬A")],
    "logika:2": ["Az „és” a két kör közös része.", k => { k.size(280, 132); venn(k, 112, 168, 66, 54, "m", "A", "B"); }, "A ∧ B: csak a közös rész igaz."],
    "logika:3": ["A megengedő „vagy” a két kör együtt.", k => { k.size(280, 132); venn(k, 112, 168, 66, 54, "lmr", "A", "B"); }, "A ∨ B: elég az egyik, de lehet mindkettő is."],
    "logika:4": ["A kizáró „vagy” a két kör a közös rész nélkül.", k => { k.size(280, 132); venn(k, 112, 168, 66, 54, "lr", "A", "B"); }, "Pontosan az egyik: a közös rész kimarad."],
    "logika:5": ["Az A kör a B körön belül van: ahol A igaz, ott B is.", k => k.size(280, 140).el(140, 70, 112, 60, "w").c(115, 74, 34, "kK").raw(115, 79, "A").raw(210, 76, "B"), "Ha bent vagy A-ban, akkor B-ben is. Fordítva nem biztos."],
    "logika:7": ["Felül öt sárga pont: mindegyik sárga. Alul egy pont üres: van olyan, amelyik nem sárga.", k => { k.size(280, 142); [0, 1, 2, 3, 4].forEach(i => { k.c(60 + i * 40, 24, 12, "kK"); k.c(60 + i * 40, 92, 12, i === 3 ? "w" : "kK"); }); k.raw(140, 60, "Mindegyik sárga.").raw(140, 128, "Van olyan, amelyik nem sárga."); }, "A „mindegyik” tagadásához elég egyetlen ellenpélda."],

    "bizonyitas:1": ["Felül a tétel: A-ból következik B. Alul a megfordítás: B-ből A, kérdőjellel.", k => k.size(280, 136).r(30, 10, 56, 38, "w", "A").r(194, 10, 56, 38, "w", "B").l(94, 29, 186, 29, "ka").raw(140, 20, "igaz", "middle", "k").r(30, 84, 56, 38, "w", "A").r(194, 84, 56, 38, "w", "B").l(186, 103, 94, 103, "da").raw(140, 94, "igaz?"), "A megfordítást külön kell bizonyítani."],
    "bizonyitas:2": ["A nyíl A-ból B-be mutat: A elégséges, B szükséges feltétel.", k => k.size(280, 110).r(20, 20, 70, 44, "kK", "A").r(190, 20, 70, 44, "w", "B").l(98, 42, 182, 42, "wa").raw(55, 90, "elég B-hez", "middle", "k").raw(225, 90, "kell A-hoz"), "Ahonnan a nyíl indul, az elégséges. Ahová mutat, az szükséges."],
    "bizonyitas:3": ["Direkt út: feltétel, lépések, állítás.", k => k.size(280, 74).r(4, 16, 76, 40, "w", "feltétel").l(84, 36, 102, 36, "wa").r(106, 16, 70, 40, "w", "lépések").l(180, 36, 198, 36, "wa").r(202, 16, 74, 40, "kK", "állítás")],
    "bizonyitas:4": ["Indirekt út: feltesszük az ellenkezőjét, ellentmondásra jutunk, tehát az eredeti állítás igaz.", k => k.size(280, 176).r(40, 6, 200, 36, "w", "Tegyük fel, hogy nem igaz").l(140, 44, 140, 66, "wa").r(40, 68, 200, 36, "w", "Ellentmondás jön ki").l(140, 106, 140, 128, "wa").r(40, 130, 200, 36, "kK", "Tehát mégis igaz")],
    "bizonyitas:5": ["Négy golyó három dobozban: az egyik dobozba kettő jut.", k => { k.size(280, 126); [0, 1, 2].forEach(i => k.pl([[24 + i * 82, 40], [24 + i * 82, 100], [92 + i * 82, 100], [92 + i * 82, 40]], i === 1 ? "k" : "w")); k.c(58, 84, 13, "wI").c(124, 84, 13, "kK").c(156, 84, 13, "kK").c(222, 84, 13, "wI"); k.raw(140, 122, "", "middle"); }, "4 golyó, 3 doboz: valahol biztosan kettő van."],
    "bizonyitas:6": ["Dominósor: az első eldől, és mindegyik eldönti a következőt.", k => { k.size(280, 132); [0, 1, 2, 3, 4, 5].forEach(i => { const a = [58, 44, 30, 16, 5, 0][i] * Math.PI / 180, x = 30 + i * 40, s = Math.sin(a), c = Math.cos(a), w = 11, h = 62; k.g([[x, 96], [x + h * s, 96 - h * c], [x + h * s + w * c, 96 - h * c + w * s], [x + w * c, 96 + w * s * 0]], i === 0 ? "kK" : "w"); }); k.l(8, 97, 272, 97, "t").raw(38, 120, "n = 1", "middle", "k").raw(170, 120, "k-ból k + 1"); }, "Kell az első lökés (n = 1), és hogy minden dominó eldöntse a következőt."],

    "kombinatorika:0": ["Három hely: az elsőre 3, a másodikra 2, a harmadikra 1 lehetőség.", k => { k.size(280, 112); boxes(k, 14, ["3", "2", "1"], 56, 22, ["1. hely", "2. hely", "3. hely"]); k.raw(101, 38, "·").raw(179, 38, "·").raw(140, 102, "3 · 2 · 1 = 6 sorrend", "middle", "k"); }],
    "kombinatorika:1": ["Az AAB három sorrendje: AAB, ABA, BAA.", k => { k.size(280, 126); ["AAB", "ABA", "BAA"].forEach((s, i) => [...s].forEach((c, j) => k.r(20 + i * 86 + j * 24, 16, 24, 32, c === "B" ? "kK" : "w", c))); k.raw(140, 80, "3! = 6 sorrend lenne, de a két A").raw(140, 102, "felcserélve ugyanaz: 6 : 2 = 3", "middle", "k"); }],
    "kombinatorika:2": ["Dobogó: az első helyre 5, a másodikra 4, a harmadikra 3 versenyző jöhet.", k => k.size(280, 146).r(100, 24, 80, 86, "kK", "5").r(20, 50, 80, 60, "w", "4").r(180, 70, 80, 40, "w", "3").raw(60, 42, "2. hely", "middle", "m").raw(140, 16, "1. hely", "middle", "m").raw(220, 62, "3. hely", "middle", "m").raw(140, 136, "5 · 4 · 3 = 60"), "5 versenyző, 3 dobogós hely, és számít, ki hányadik."],
    "kombinatorika:3": ["Háromjegyű számzár: minden helyen tíz számjegy lehet.", k => { k.size(280, 112); boxes(k, 14, ["10", "10", "10"], 56, 22, ["1. jegy", "2. jegy", "3. jegy"]); k.raw(101, 38, "·").raw(179, 38, "·").raw(140, 102, "10 · 10 · 10 = 1000 kód", "middle", "k"); }, "Ugyanaz a jegy többször is jöhet, ezért nem fogy."],
    "kombinatorika:4": ["Négy pont közt hat összekötő vonal: négy emberből hatféle pár választható.", k => { const P = [[70, 24, "w"], [210, 24, "e"], [210, 122, "e"], [70, 122, "w"]]; k.size(280, 146); graf(k, P, [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]], "k"); pts(k, P, ["A", "B", "C", "D"]); }, "4 emberből 6 pár választható. Az AB és a BA ugyanaz a vonal."],
    "kombinatorika:5": ["Az összes eset egy sávban: a kedvezőtlen részt levonva marad a kedvező.", k => k.size(280, 98).r(14, 34, 176, 38, "kK", "kedvező").r(190, 34, 76, 38, "w", "nem jó").l(14, 20, 266, 20, "t").l(14, 14, 14, 26, "t").l(266, 14, 266, 26, "t").r(118, 8, 44, 24, "W").raw(140, 25, "összes"), "Ha a „nem jó” részt könnyebb megszámolni, vond ki az összesből."],

    "binomialis-tetel:0": ["Az a + b köbe: az együtthatók 1, 3, 3, 1.", k => { k.size(280, 120).raw(140, 26, "(a + b)^3 ="); [["1", "a^3"], ["3", "a^2b"], ["3", "ab^2"], ["1", "b^3"]].forEach((t, i) => { const x = 40 + i * 67; k.r(x - 26, 44, 24, 28, "kK", t[0]).raw(x + 16, 64, t[1]); if (i) k.raw(x - 36, 64, "+"); }); k.raw(140, 104, "$a kitevője fogy, b kitevője nő", "middle", "m"); }, "A sárga számok a Pascal-háromszög 3. sora."],
    "binomialis-tetel:1": ["Az első tagnál k = 0, a harmadiknál k = 2.", k => { k.size(280, 104); boxes(k, 34, ["0", "1", "*2", "3", "4"], 44, 8, ["1. tag", "2. tag", "3. tag", "4. tag", "5. tag"], 34); k.raw(140, 22, "k értéke (n = 4)", "middle", "m"); }, "A 3. taghoz k = 2 tartozik, mert k nulláról indul."],
    "binomialis-tetel:2": ["Pascal-háromszög az első öt sorral; a 6 a fölötte álló két 3 összege.", k => { k.size(280, 178); [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]].forEach((r, n) => { const y = 22 + n * 34; k.raw(26, y + 5, n + ".", "middle", "m"); r.forEach((v, i) => { const x = 150 + (i - n / 2) * 44, s = n === 4 && i === 2, q = n === 3 && (i === 1 || i === 2); if (s) k.c(x, y, 15, "kK"); if (q) k.c(x, y, 15, "k"); k.raw(x, y + 5, String(v), "middle", s ? "h" : ""); }); }); k.l(134, 136, 143, 147, "t").l(166, 136, 157, 147, "t"); }, "3 + 3 = 6: minden belső szám a fölötte álló kettő összege."],

    "grafok:0": ["Négy pontú gráf, a pontok fokszámával; az A pontból három él indul.", k => { const P = [[70, 40, "w"], [205, 28, "e"], [215, 126, "e"], [80, 130, "w"]]; k.size(280, 156); graf(k, P, [[0, 1, "k"], [0, 2, "k"], [0, 3, "k"], [2, 3]]); pts(k, P, ["3", "1", "2", "2"], [0]); k.raw(66, 22, "A", "middle", "k"); }, "A számok a fokszámok: ennyi élvég találkozik a pontban."],
    "grafok:1": ["Hurokél egy pontnál, és két pont között kettős él.", k => { k.size(280, 130); k.s += '<path class="kf-k" d="M70 84C20 30 120 30 70 84"/><path class="kf-k" d="M160 74Q205 34 250 74"/><path class="kf-k" d="M160 74Q205 114 250 74"/>'; k.l(70, 84, 160, 74).p(70, 84).p(160, 74).p(250, 74).raw(70, 116, "hurokél").raw(205, 122, "többszörös él"); }, "Az egyszerű gráfban egyik sincs."],
    "grafok:8": ["Egy élnek két vége van, mindkét végpont fokszámát eggyel növeli.", k => k.size(280, 86).l(60, 34, 220, 34, "k").p(60, 34, "+1", "s", "k").p(220, 34, "+1", "s", "k").raw(140, 24, "1 él"), "Minden él kettőt ad a fokszámok összegéhez."],
    "grafok:4": ["Öt pontú teljes gráf, tíz éllel.", k => { const P = [0, 1, 2, 3, 4].map(i => [140 + 70 * Math.sin(i * 2 * Math.PI / 5), 86 - 70 * Math.cos(i * 2 * Math.PI / 5)]), E = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) E.push([i, j, i ? "w" : "k"]); k.size(280, 162); graf(k, P, E); pts(k, P, null, [0]); }, "Minden pontból 4 él indul, összesen 5 · 4 : 2 = 10."],
    "grafok:6": ["Egy gráf élei folytonos vonallal, a komplementeréi szaggatottal; együtt teljes gráfot adnak.", k => { const P = [[70, 24], [210, 24], [210, 122], [70, 122]]; k.size(280, 146); graf(k, P, [[0, 1], [1, 2], [2, 3], [3, 0, "kd"], [0, 2, "kd"], [1, 3, "kd"]]); pts(k, P); }, "Fehér: az eredeti élek. Sárga: ami hiányzik belőle, az a komplementer."],
    "grafok:2": ["Bal oldalon egy út, jobb oldalon egy kör kiemelve.", k => { const P = [[24, 100], [52, 40], [92, 92], [124, 30]], Q = [[170, 40], [240, 30], [256, 96], [184, 106]]; k.size(280, 150); graf(k, P, [[0, 1, "k"], [1, 2, "k"], [2, 3, "k"], [1, 3]]); graf(k, Q, [[0, 1, "k"], [1, 2, "k"], [2, 3, "k"], [3, 0, "k"], [0, 2]]); pts(k, P); pts(k, Q); k.raw(74, 138, "út").raw(214, 138, "kör"); }, "Az útban nincs ismétlődő pont, a kör pedig visszaér a kezdőpontba."],
    "grafok:3": ["Bal oldalon összefüggő gráf, jobb oldalon két különálló részből álló.", k => { const P = [[24, 36], [84, 24], [112, 84], [44, 98]], Q = [[170, 34], [206, 96], [240, 30], [262, 92]]; k.size(280, 140); graf(k, P, [[0, 1], [1, 2], [1, 3]], "k"); graf(k, Q, [[0, 1], [2, 3]]); pts(k, P); pts(k, Q); k.raw(68, 132, "összefüggő", "middle", "k").raw(216, 132, "nem összefüggő"); }],
    "grafok:5": ["Fa hat ponttal és öt éllel, kör nélkül.", k => { const P = [[140, 20], [84, 68], [196, 68], [48, 122], [120, 122], [196, 122]]; k.size(280, 140); graf(k, P, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]], "k"); pts(k, P); }, "6 pont, 5 él: eggyel kevesebb él, mint pont."],
    "grafok:7": ["Ugyanaz a gráf kétféleképp lerajzolva, azonos betűkkel.", k => { const P = [[30, 30, "n"], [110, 30, "n"], [110, 104, "s"], [30, 104, "s"]], Q = [[210, 74, "e"], [210, 18, "e"], [262, 112, "s"], [158, 112, "s"]]; k.size(280, 142); const E = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]]; graf(k, P, E); graf(k, Q, E, "k"); pts(k, P, ["A", "B", "C", "D"]); pts(k, Q, ["A", "B", "C", "D"]); }, "Más a rajz, de ugyanazok a pontok vannak összekötve."],

    "arany-szazalek:0": ["Téglalap két részre osztva: a · (b + c) = ab + ac.", k => k.size(280, 128).r(50, 14, 120, 78, "wK", "ab").r(170, 14, 80, 78, "w", "ac").raw(34, 58, "a").raw(110, 114, "b").raw(210, 114, "c"), "A nagy téglalap a két kicsi együtt."],
    "arany-szazalek:1": ["Egyenes arányosság: origón átmenő egyenes; ha x kétszeres, y is kétszeres.", k => k.ax(-.6, 6, -.5, 4).f(x => .6 * x, "k").l(2, 0, 2, 1.2, "d").l(0, 1.2, 2, 1.2, "d").l(4, 0, 4, 2.4, "d").l(0, 2.4, 4, 2.4, "d").p(2, 1.2).p(4, 2.4, "y = kx", "nw", "k").tk([2, 4]), "Kétszer akkora x-hez kétszer akkora y tartozik."],
    "arany-szazalek:2": ["Fordított arányosság: hiperbolaág; ha x kétszeres, y a fele.", k => k.ax(-.6, 6, -.5, 4).f(x => 4 / x, "k", .8, 6).l(2, 0, 2, 2, "d").l(0, 2, 2, 2, "d").l(4, 0, 4, 1, "d").l(0, 1, 4, 1, "d").p(2, 2, "xy = 4", "ne", "k").p(4, 1).tk([2, 4], [1, 2]), "Kétszer akkora x-hez feleakkora y tartozik."],
    "arany-szazalek:3": ["Százalékszalag: az alap a teljes sáv, a százalékérték ennek 30%-a.", k => { k.size(280, 112).r(14, 40, 252, 34, "w").r(14, 40, 75.6, 34, "kK", "30%"); k.raw(52, 26, "É", "middle", "k").raw(14, 96, "0%", "start", "m").raw(266, 96, "100%", "end", "m").raw(178, 26, "A (az alap)"); }],
    "arany-szazalek:4": ["100-ból 1,2-szeres szorzóval 120, abból 0,9-szeressel 108 lesz.", k => k.size(280, 112).r(4, 48, 62, 38, "w", "100").r(109, 48, 62, 38, "w", "120").r(214, 48, 62, 38, "kK", "108").l(70, 67, 105, 67, "wa").l(175, 67, 210, 67, "wa").raw(88, 34, "· 1,2").raw(192, 34, "· 0,9").raw(88, 108, "+20%", "middle", "m").raw(192, 108, "−10%", "middle", "m"), "1,2 · 0,9 = 1,08, vagyis összesen +8%, nem +10%."],
    "arany-szazalek:5": ["Két oszlop: 4% és 5%, a különbség 1 százalékpont.", k => k.size(280, 150).l(30, 122, 250, 122, "x").r(60, 42, 54, 80, "w", "4%").r(160, 22, 54, 100, "w", "5%").r(160, 22, 54, 20, "kK").l(114, 42, 160, 42, "d").raw(222, 37, "+1", "start", "k").raw(187, 142, "százalékpont", "middle", "m"), "1 a 4-nek a negyede, ezért ez 25%-os növekedés."],

    "oszthatosag:0": ["Tizenkét pont három sorban, négyesével.", k => { k.size(280, 112); dots(k, 80, 22, 4, 3, 34, "kK"); k.raw(230, 60, "12 = 3 · 4"); k.raw(112, 108, "", "middle"); }, "A 12 kirakható hiánytalan sorokba, ezért 3 | 12 és 4 | 12."],
    "oszthatosag:1": ["A 7 pont csak egyetlen sorba rakható, a 6 pont két hármas sorba is.", k => { k.size(280, 120); dots(k, 26, 26, 7, 1, 24, "kK"); dots(k, 26, 72, 3, 2, 24, "wI"); k.raw(206, 31, "7 prím", "start", "k").raw(206, 89, "6 = 2 · 3", "start"); }, "A prímet csak egy sorba tudod rakni."],
    "oszthatosag:2": ["A 60 tényezőfája: 2, 2, 3 és 5.", k => { k.size(280, 186); const n = (x, y, s, p) => { k.c(x, y, 16, p ? "kKO" : "wW"); k.raw(x, y + 5, s); }; k.l(140, 20, 100, 68).l(140, 20, 180, 68).l(180, 68, 140, 116).l(180, 68, 220, 116).l(220, 116, 184, 164).l(220, 116, 256, 164); n(140, 20, "60"); n(100, 68, "2", 1); n(180, 68, "30"); n(140, 116, "2", 1); n(220, 116, "15"); n(184, 164, "3", 1); n(256, 164, "5", 1); k.raw(20, 168, "60 = 2^2 · 3 · 5", "start"); }, "Bárhogy bontod, a végén ugyanazok a prímek maradnak."],
    "oszthatosag:3": ["A 12 és a 18 prímtényezői két körben: közös a 2 és a 3.", k => { k.size(280, 150); venn(k, 108, 172, 74, 58, "m"); k.raw(76, 80, "2").raw(140, 66, "2").raw(140, 92, "3").raw(204, 80, "3").raw(40, 24, "12").raw(240, 24, "18"); }, "A közös rész az lnko (2 · 3 = 6), minden együtt az lkkt (2 · 2 · 3 · 3 = 36)."],
    "oszthatosag:4": ["A 8 és a 15 prímtényezői külön körben, közös nincs.", k => k.size(280, 130).c(76, 66, 50, "w").c(204, 66, 50, "w").raw(56, 62, "2").raw(92, 62, "2").raw(74, 90, "2").raw(186, 72, "3").raw(222, 72, "5").raw(24, 22, "8").raw(258, 22, "15"), "Nincs közös prímtényező, ezért relatív prímek."],
    "oszthatosag:6": ["A 12 osztói táblázatban: a 2 kitevője három-, a 3 kitevője kétféle lehet.", k => { k.size(280, 138); ["2^0", "2^1", "2^2"].forEach((s, i) => k.raw(108 + i * 60, 24, s, "middle", "m")); ["3^0", "3^1"].forEach((s, j) => k.raw(56, 60 + j * 42, s, "middle", "m")); [[1, 2, 4], [3, 6, 12]].forEach((r, j) => r.forEach((v, i) => k.r(78 + i * 60, 36 + j * 42, 60, 42, "kK", String(v)))); }, "12 = 2² · 3¹, ezért 3 · 2 = 6 osztója van."],

    "szamrendszerek:0": ["Az 1011 kettes számrendszerbeli szám helyiértékei: 8, 4, 2, 1.", k => { k.size(280, 104); boxes(k, 34, ["*1", "0", "*1", "*1"], 52, 6); ["8", "4", "2", "1"].forEach((s, i) => k.raw(53 + i * 58, 24, s, "middle", "m")); k.raw(140, 94, "8 + 2 + 1 = 11"); }],
    "szamrendszerek:1": ["Az ötös számrendszerbeli 324 átváltása: 3 · 25 + 2 · 5 + 4 · 1 = 89.", k => { k.size(280, 104); boxes(k, 34, ["3", "2", "4"], 60, 14); ["25", "5", "1"].forEach((s, i) => k.raw(66 + i * 74, 24, s, "middle", "m")); k.raw(140, 94, "3 · 25 + 2 · 5 + 4 · 1 = 89", "middle", "k"); }, "Ötös alapban a helyiértékek: 1, 5, 25…"],
    "szamrendszerek:2": ["A 13 osztogatása 2-vel; a maradékok alulról felfelé 1, 1, 0, 1.", k => { k.size(280, 164); [["13 : 2 = 6", "1"], ["6 : 2 = 3", "0"], ["3 : 2 = 1", "1"], ["1 : 2 = 0", "1"]].forEach((r, i) => { const y = 28 + i * 34; k.raw(130, y + 5, r[0], "end").r(160, y - 14, 28, 28, "kK", r[1]); }); k.l(214, 146, 214, 14, "ka").raw(226, 84, "1101", "start", "k").raw(174, 162, "", "middle"); }, "A maradékokat alulról felfelé olvasd: 13 = 1101 kettes alapban."],
    "szamrendszerek:3": ["Kettes számrendszerbeli összeadás: 1011 + 110 = 10001, az átvitelekkel.", k => { k.size(280, 142); const row = (s, y, c) => [...s].forEach((d, i) => d !== " " && k.raw(210 - (s.length - 1 - i) * 32, y, d, "middle", c)); row("111 ", 22, "k"); row("1011", 52); row("110", 82); k.raw(66, 82, "+").l(56, 94, 230, 94, "w"); row("10001", 122, "h"); }, "1 + 1 = 10, ezért leírod a 0-t, és viszed tovább az 1-et (sárga)."],

    "szamhalmazok:0": ["Egymásba ágyazott számhalmazok: a természetesek az egészekben, azok a racionálisakban, azok a valósakban.", k => k.size(280, 186).r(6, 6, 268, 174, "w").r(16, 32, 180, 138, "w").r(26, 58, 134, 102, "w").r(36, 84, 86, 66, "kK").raw(20, 25, "ℝ valós", "start").raw(30, 51, "ℚ racionális", "start").raw(40, 77, "ℤ egész", "start").raw(79, 111, "ℕ").raw(79, 134, "0, 1, 2").raw(141, 122, "−3").raw(178, 122, "½").raw(234, 90, "√2").raw(234, 120, "π")],
    "szamhalmazok:2": ["Egységnyi oldalú négyzet átlója gyök kettő.", k => k.size(280, 150).r(85, 14, 110, 110, "w").l(85, 124, 195, 14, "k").raw(140, 144, "1").raw(208, 74, "1").raw(126, 62, "√2", "middle", "k"), "Az 1 oldalú négyzet átlója √2: pontosan megrajzolható, de törtként nem írható fel."],
    "szamhalmazok:5": ["Számegyenesen a zárt [1; 3] és a nyílt ]1; 3[ intervallum.", k => { k.size(280, 142).nl(0, 4, 34, [1, 3]).l(1, 34, 3, 34, "k").p(1, 34, "", "", "k").p(3, 34, "", "", "k").raw(238, 22, "[1; 3]"); k.nl(0, 4, 104, [1, 3]).l(1, 104, 3, 104, "k").p(1, 104, "", "", "o").p(3, 104, "", "", "o").raw(238, 92, "]1; 3["); }, "Teli pont: a szám beletartozik. Üres pont: nem."],
    "szamhalmazok:6": ["A −3 és a 3 egyaránt 3 egységre van a nullától.", k => { k.size(280, 104).nl(-4, 4, 62, [-3, 0, 3]); k.cv(0, 58, -3, 58, -34, "k", "3").cv(0, 58, 3, 58, 34, "b", "3").p(-3, 62).p(3, 62); }, "|−3| = |3| = 3: az abszolútérték a nullától mért távolság."],
    "szamhalmazok:7": ["A tizedesvessző négy hellyel jobbra kerül: 0,000345-ből 3,45 lesz.", k => { k.size(280, 118); [..."0,000345"].forEach((c, i) => k.raw(54 + i * 24, 58, c, "middle", i > 4 ? "h" : "")); [0, 1, 2, 3].forEach(i => { const x = [80, 114, 138, 162][i], y = [114, 138, 162, 186][i]; k.s += '<path class="kf-k" d="M' + x + " 68Q" + (x + y) / 2 + " 90 " + y + ' 68"/>'; }); k.raw(140, 108, "3,45 · 10^{−4}", "middle", "k"); }, "4 lépés jobbra, ezért a kitevő −4."],

    "hatvany-gyok:0": ["Kettős elágazások: 2, 4, 8 ág.", k => { k.size(280, 172); const L = [[[28, 75]], [], [], []]; for (let d = 1; d < 4; d++) L[d - 1].forEach((p, i) => [-1, 1].forEach(s => { const q = [28 + d * 66, p[1] + s * [0, 34, 18, 9][d]]; k.l(p[0], p[1], q[0], q[1], "w"); L[d].push(q); })); L.forEach((l, d) => l.forEach(p => k.p(p[0], p[1], "", "", d === 3 ? "k" : ""))); k.raw(94, 166, "2").raw(160, 166, "2^2 = 4").raw(226, 166, "2^3 = 8", "middle", "k"); }, "Minden lépésben kétszereződik: 2 · 2 · 2 = 2³."],
    "hatvany-gyok:1": ["A kettő hatványai: eggyel kisebb kitevő, feleakkora érték; így 2 a nulladikon 1.", k => { k.size(280, 96); [["2^3", "8"], ["2^2", "4"], ["2^1", "2"], ["2^0", "1"], ["2^{−1}", "½"]].forEach((t, i) => { const x = 30 + i * 55; if (i > 2) k.r(x - 21, 34, 42, 54, "kK"); k.raw(x, 54, t[0]).raw(x, 78, t[1]); if (i < 4) k.cv(x + 4, 30, x + 51, 30, 14, "t", ": 2"); }); }, "Ha a szabály megmarad, 2⁰ csak 1, 2⁻¹ csak ½ lehet."],
    "hatvany-gyok:2": ["Két a és három a egymás után: öt a szorzata.", k => { k.size(280, 106); [0, 1, 2, 3, 4].forEach(i => k.r(36 + i * 40 + (i > 1 ? 12 : 0), 14, 36, 36, i < 2 ? "kK" : "w", "a")); k.raw(74, 74, "a^2", "middle", "k").raw(186, 74, "a^3").raw(140, 100, "a^2 · a^3 = a^5"); }, "2 darab és 3 darab tényező összesen 5."],
    "hatvany-gyok:3": ["Kilenc területű négyzet oldala három.", k => { k.size(280, 140); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) k.r(62 + i * 34, 8 + j * 34, 34, 34, "tK"); k.r(62, 8, 102, 102, "w").raw(113, 132, "√9 = 3", "middle", "k").raw(178, 64, "terület: 9", "start"); }, "A négyzetgyök: mekkora az oldala, ha a terület ennyi?"],

    "logaritmus:0": ["Ugyanaz a három szám kétféle írásmódban: 2 a harmadikon 8, illetve kettes alapú logaritmus 8 egyenlő 3.", k => k.size(280, 142).raw(58, 60, "2^3 = 8", "middle", "l").raw(202, 60, "log_2 8 = 3", "middle", "l").l(108, 54, 136, 54, "ka").l(136, 54, 108, 54, "ka").raw(60, 24, "a kitevő: 3", "middle", "k").raw(212, 24, "a kitevő: 3", "middle", "k").raw(140, 104, "Hányadikra kell emelni a 2-t,").raw(140, 126, "hogy 8 legyen?"), "A logaritmus mindig egy kitevő."],
    "logaritmus:4": ["A kettes alapú logaritmus grafikonja átmegy az (1; 0) és a (2; 1) ponton.", k => k.ax(-1, 6, -1.75, 3).f(x => Math.log2(x), "k", .05, 6).p(1, 0, "(1; 0)", "se").p(2, 1, "(2; 1)", "nw").p(4, 2, "(4; 2)", "nw").t(5, 1.4, "log_2 x", "c", "k"), "log₂ 1 = 0, log₂ 2 = 1, log₂ 4 = 2."],
    "logaritmus:2": ["Két szakasz összege: kettes alapú logaritmus 4 az 2, logaritmus 8 az 3, együtt 5, ami 32 logaritmusa.", k => k.size(280, 118).r(20, 34, 96, 32, "kK", "2").r(116, 34, 144, 32, "w", "3").raw(68, 24, "log_2 4", "middle", "k").raw(188, 24, "log_2 8").l(20, 78, 260, 78, "t").raw(140, 102, "log_2 32 = 5"), "4 · 8 = 32: a szorzat logaritmusa a két logaritmus összege."],

    "algebrai-kifejezesek:0": ["A 3x² − 5x + 2 polinom részei: főegyüttható, fok, állandó tag.", k => k.size(280, 122).raw(140, 66, "3x^2 − 5x + 2", "middle", "l").raw(46, 24, "főegyüttható", "middle", "k").l(66, 30, 88, 48, "ta").raw(150, 24, "fok: 2", "middle", "k").l(132, 30, 116, 44, "ta").raw(216, 110, "állandó tag", "middle", "k").l(204, 96, 190, 76, "ta")],
    "algebrai-kifejezesek:1": ["Az a + b oldalú négyzet részei: a², kétszer ab és b².", k => k.size(280, 176).r(70, 22, 90, 90, "w", "a^2").r(160, 22, 50, 90, "kK", "ab").r(70, 112, 90, 50, "kK", "ab").r(160, 112, 50, 50, "w", "b^2").raw(115, 16, "a").raw(185, 16, "b").raw(56, 72, "a").raw(56, 142, "b"), "A két sárga téglalap a 2ab: ezt szokták elfelejteni."],
    "algebrai-kifejezesek:5": ["Az (x² − 9)/(x − 3) tört egyszerűsítése szorzattá alakítás után x + 3.", k => k.size(280, 96).raw(48, 36, "x^2 − 9").l(18, 46, 78, 46).raw(48, 68, "x − 3").raw(92, 51, "=").raw(158, 36, "(x − 3)(x + 3)").l(104, 46, 212, 46).raw(158, 68, "x − 3").l(108, 40, 152, 24, "k").l(136, 72, 180, 56, "k").raw(224, 51, "=").raw(254, 51, "x + 3", "middle", "h"), "Csak közös tényezővel egyszerűsíthetsz, és x ≠ 3."],

    "egyenlet-alapok:1": ["Az alaphalmazon belül van az értelmezési tartomány, azon belül a megoldások.", k => k.size(280, 156).r(10, 8, 260, 140, "w").el(140, 88, 112, 52, "w").el(150, 98, 54, 24, "kK").raw(20, 28, "alaphalmaz", "start").raw(140, 62, "ÉT").raw(150, 103, "megoldások")],
    "egyenlet-alapok:2": ["Egyensúlyban lévő mérleg: mindkét serpenyőből ugyanannyit vehetsz el.", k => k.size(280, 124).g([[140, 76], [122, 118], [158, 118]], "w").l(50, 76, 230, 76).l(50, 76, 50, 58).l(230, 76, 230, 58).l(10, 57, 90, 57).l(190, 57, 270, 57).r(17, 23, 30, 33, "w", "x").r(51, 23, 32, 33, "kK", "+3").r(212, 23, 36, 33, "w", "7"), "Vegyél el 3-at mindkét oldalról: marad x = 4."],
    "egyenlet-alapok:3": ["Négyzetre emelés után a megoldáshalmaz bővülhet egy hamis gyökkel.", k => k.size(280, 136).el(140, 62, 124, 54, "w").el(96, 66, 58, 32, "kK").raw(96, 71, "igazi gyökök").raw(206, 66, "hamis gyök").raw(140, 132, "négyzetre emelés után"), "A kapott számokat mindig helyettesítsd vissza az eredetibe."],
    "egyenlet-alapok:4": ["Az y = x² parabola és az y = 3x egyenes két pontban metszi egymást: 0-ban és 3-ban.", k => k.size(280, 200).ax(-2, 5, -1.5, 10.5, { g: 0 }).f(x => x * x).f(x => 3 * x, "b").p(0, 0, "x = 0", "se", "k").p(3, 9, "x = 3", "e", "k"), "x-szel osztva csak a 3 marad meg, a 0 elvész."],
    "egyenlet-alapok:6": ["Az y = x² grafikonja sehol nem megy az x-tengely alá, az y = −1 egyenest nem éri el.", k => k.ax(-4, 4, -1.9, 3.53).f(x => x * x, "k").f(() => -1, "b").t(2.3, 2.6, "y = x^2", "c", "k").t(2.6, -1, "y = −1", "s", "b"), "x² ≥ 0, ezért x² = −1 azonnal kizárható."],

    "linearis:0": ["Az y = ax + b egyenes ott metszi az x-tengelyt, ahol ax + b = 0.", k => k.ax(-2, 6, -2, 3.43).f(x => x - 2).p(2, 0, "x = −b/a", "se", "k").t(4, 1.2, "y = ax + b", "e"), "A megoldás az a hely, ahol az egyenes metszi az x-tengelyt."],
    "linearis:3": ["Három eset: metsző, párhuzamos és egybeeső egyenesek.", k => { k.size(280, 132); [0, 1, 2].forEach(i => k.r(4 + i * 94, 6, 84, 84, "t")); k.l(12, 80, 78, 22).l(12, 26, 80, 70, "b").p(46, 50, "", "", "k"); k.l(106, 78, 172, 40).l(106, 54, 172, 16, "b"); k.l(200, 76, 264, 20, "w").l(200, 76, 264, 20, "bd"); k.raw(46, 112, "1 megoldás").raw(140, 112, "nincs").raw(234, 112, "végtelen sok"); }],

    "masodfoku:1": ["Három parabola: két metszéspont, egy érintési pont, illetve nincs közös pont az x-tengellyel.", k => { k.size(280, 136); [["D > 0", 18, "2 gyök"], ["D = 0", 0, "1 gyök"], ["D < 0", -16, "0 gyök"]].forEach((t, i) => { const c = 48 + i * 92, y0 = 66; k.l(c - 40, y0, c + 40, y0, "x"); let P = []; for (let x = -32; x <= 32; x += 2) P.push([c + x, y0 + t[1] - x * x / 18]); k.pl(P, "w"); if (t[1] > 0) k.p(c - 18, y0, "", "", "k").p(c + 18, y0, "", "", "k"); if (!t[1]) k.p(c, y0, "", "", "k"); k.raw(c, 106, t[0]).raw(c, 126, t[2], "middle", "k"); }); }],
    "masodfoku:2": ["A két gyök a szimmetriatengelytől ugyanolyan messze van.", k => k.ax(-1, 6, -1.75, 3, { n: 0 }).f(x => .6 * (x - 1) * (x - 4)).l(2.5, -1.75, 2.5, 3, "d").l(2.5, -.0, 4, 0, "k").l(1, 0, 2.5, 0, "k").p(1, 0, "x_1", "sw").p(4, 0, "x_2", "se").t(2.6, 2.5, "x = −b/2a", "e"), "Középen a −b/2a, onnan balra és jobbra ugyanannyit lépsz (ezt adja a ± rész)."],
    "masodfoku:5": ["Az x² + 6x kiegészítése négyzetté: hiányzik egy 3 · 3-as sarok.", k => k.size(280, 176).r(70, 22, 90, 90, "w", "x^2").r(160, 22, 48, 90, "w", "3x").r(70, 112, 90, 48, "w", "3x").r(160, 112, 48, 48, "kKd", "9").raw(115, 16, "x").raw(184, 16, "3").raw(56, 72, "x").raw(56, 142, "3"), "x² + 6x akkor lesz teljes négyzet, ha hozzáteszed a 9-et: (x + 3)² − 9."],
    "masodfoku:3": ["A parabola az x₁ és az x₂ helyen metszi az x-tengelyt.", k => k.ax(-1, 6, -1.75, 3).f(x => .6 * (x - 1) * (x - 4)).p(1, 0, "x_1", "sw", "k").p(4, 0, "x_2", "se", "k"), "Ahol egy szorzótényező 0, ott metszi a grafikon az x-tengelyt."],
    "masodfoku:6": ["Az y = x² parabola és az y = x + 2 egyenes két metszéspontja: (−1; 1) és (2; 4).", k => k.size(280, 200).ax(-4, 5, -1, 5.43).f(x => x * x).f(x => x + 2, "b").p(-1, 1, "(−1; 1)", "w", "k").p(2, 4, "(2; 4)", "se", "k"), "Minden metszéspont egy (x; y) számpár, tehát egy megoldás."],

    "magasabb-gyokos:0": ["Az x⁴ − 5x² + 4 = 0 egyenletben x² helyett t-t írva t² − 5t + 4 = 0.", k => k.size(280, 128).raw(140, 26, "x^4 − 5x^2 + 4 = 0").l(140, 36, 140, 62, "ka").raw(152, 54, "x^2 = t", "start", "k").raw(140, 84, "t^2 − 5t + 4 = 0").raw(140, 116, "t = 1 vagy t = 4", "middle", "m"), "A végén ne felejts el t-ből visszatérni x-hez."],
    "magasabb-gyokos:1": ["A gyök x + 2 és az y = x grafikonja csak x = 2-nél metszi egymást, x = −1-nél nem.", k => k.ax(-3, 5, -1.9, 3.53).f(x => Math.sqrt(x + 2), "w", -2, 5).f(x => x, "b").p(-2, 0).p(2, 2, "x = 2", "nw", "k").p(-1, 1, "", "", "o").p(-1, -1, "", "", "o").l(-1, 1, -1, -1, "d").t(-.8, -1.3, "x = −1 hamis", "e").t(4.9, 1.8, "y = √(x + 2)", "w"), "Négyzetre emelés után a −1 is kijön, de ott a két grafikon nem találkozik."],
    "magasabb-gyokos:2": ["Az |x − 1| grafikonja az y = 2 egyenest −1-nél és 3-nál metszi.", k => k.ax(-3, 5, -1.2, 4.23).f(x => Math.abs(x - 1)).f(() => 2, "b").p(-1, 2, "", "", "k").p(3, 2, "", "", "k").l(-1, 2, -1, 0, "d").l(3, 2, 3, 0, "d").tk([-1, 3, [1, "1"]]).t(-2.9, 2, "y = 2", "ne", "b"), "|x − 1| = 2: két megoldás, az 1-től 2 egységre balra és jobbra."],

    "exp-log-egyenletek:0": ["A 2 az x-en görbéje minden magasságot csak egyszer vesz fel.", k => k.ax(-3, 4, -.6, 4.15).f(x => Math.pow(2, x), "k").f(() => 3, "b").l(Math.log2(3), 3, Math.log2(3), 0, "d").p(Math.log2(3), 3).t(2.6, 1.2, "y = a^x", "c", "k").t(-2.9, 3, "", "ne"), "Minden értéket csak egy helyen vesz fel, ezért ha a hatványok egyenlők, a kitevők is."],
    "exp-log-egyenletek:1": ["A 2 az x-en egyenlő 5 megoldása kettő és három között van, körülbelül 2,32.", k => k.size(280, 200).ax(-1.5, 4.8, -1, 7, { g: 0 }).f(x => Math.pow(2, x)).f(() => 5, "b").l(Math.log2(5), 5, Math.log2(5), 0, "kd").p(Math.log2(5), 5, "", "", "k").tk([[2, "2"], [3, "3"]], [[5, "5"]]).t(2.4, 2.4, "log_2 5 ≈ 2,32", "e", "k"), "2ˣ = 5: az 5-höz tartozó x a 2 és a 3 közé esik."],
    "exp-log-egyenletek:2": ["A logaritmusfüggvény csak pozitív x-ekre van értelmezve.", k => k.ax(-3, 5, -2.2, 3.23).g([[-3, -2.2], [0, -2.2], [0, 3.23], [-3, 3.23]], "D").f(x => Math.log2(x), "k", .03, 5).p(1, 0).t(-1.5, 1.2, "~itt nincs").t(-1.5, .6, "~értelme").t(4, 1.2, "log_a x", "c", "k"), "A logaritmus után csak pozitív szám állhat: innen jönnek a kikötések."],
    "exp-log-egyenletek:3": ["Felezési idő: T idő alatt a mennyiség a felére, 2T alatt a negyedére csökken.", k => k.ax(-.6, 6, -.6, 4.4, { g: 0, n: ["t", ""] }).f(x => 4 * Math.pow(.5, x / 2), "k", 0).l(2, 0, 2, 2, "d").l(0, 2, 2, 2, "d").l(4, 0, 4, 1, "d").l(0, 1, 4, 1, "d").p(0, 4, "N_0", "e").p(2, 2, "a fele", "ne").p(4, 1, "a negyede", "ne").tk([[2, "T"], [4, "2T"]])],

    "trig-egyenletek:0": ["A szinuszgörbe az y = a egyenest egy periódusban két helyen metszi: α-nál és π − α-nál.", k => { const P = Math.PI; k.size(280, 170).ax(-.8, 7, -1.7, 1.9, { g: 0 }).f(Math.sin).f(() => .5, "b").l(P / 6, .5, P / 6, 0, "d").l(5 * P / 6, .5, 5 * P / 6, 0, "d").p(P / 6, .5, "", "", "k").p(5 * P / 6, .5, "", "", "k").tk([[P / 6, "α"], [5 * P / 6, "π − α"], [2 * P, "2π"]]).t(4.7, .5, "y = a", "n", "b"); }, "Két alapmegoldás, és mindkettő 2π-nként ismétlődik."],
    "trig-egyenletek:1": ["A koszinuszgörbe az y-tengelyre szimmetrikus: a két megoldás α és −α.", k => { const P = Math.PI; k.size(280, 170).ax(-4, 4, -1.7, 1.9, { g: 0 }).f(Math.cos).f(() => .5, "b").l(P / 3, .5, P / 3, 0, "d").l(-P / 3, .5, -P / 3, 0, "d").p(P / 3, .5, "", "", "k").p(-P / 3, .5, "", "", "k").tk([[P / 3, "α"], [-P / 3, "−α"]]).t(3.9, .5, "y = a", "nw", "b"); }, "A görbe szimmetrikus, ezért α mellett −α is megoldás."],
    "trig-egyenletek:2": ["A tangensgörbe ágai π-nként ismétlődnek, mindegyik ág egyszer metszi az y = a egyenest.", k => { const P = Math.PI, a = Math.atan(1); k.size(280, 170).ax(-1.8, 5.2, -2.1, 2.4, { g: 0 }).f(Math.tan, "w", -1.35, 1.35).f(Math.tan, "w", P - 1.35, P + 1.35).l(P / 2, -2.1, P / 2, 2.4, "d").f(() => 1, "b").p(a, 1, "", "", "k").p(a + P, 1, "", "", "k").l(a, 1, a, 0, "d").l(a + P, 1, a + P, 0, "d").tk([[a, "α"], [a + P, "α + π"]]); }, "Minden ágon pontosan egy megoldás van, π távolságra egymástól."],
    "trig-egyenletek:4": ["Félbevágott négyzet 45 fokos és félbevágott szabályos háromszög 30 és 60 fokos szöggel.", k => { k.size(280, 160).g([[16, 126], [106, 126], [106, 36]], "w").an([16, 126], [106, 126], [106, 36], 26, "", "k").ra([106, 126], [16, 126], [106, 36]).raw(56, 117, "45°", "middle", "k").raw(61, 146, "1").raw(118, 86, "1").raw(48, 74, "√2"); k.g([[172, 126], [230, 126], [230, 26]], "w").an([172, 126], [230, 126], [230, 26], 20).an([230, 26], [172, 126], [230, 126], 30).ra([230, 126], [172, 126], [230, 26]).raw(206, 117, "60°", "middle", "k").raw(240, 40, "30°", "start", "k").raw(201, 146, "1").raw(248, 88, "√3").raw(188, 70, "2"); }, "Ebből a két háromszögből minden nevezetes érték leolvasható."],
    "trig-egyenletek:3": ["Az egységkörben a sin x és a cos x befogók, az átfogó 1.", k => { k.size(280, 184).ax(-1.7, 1.7, -1.1, 1.135, { g: 0, n: 0 }).c(0, 0, 1, "w").g([[0, 0], [.766, 0], [.766, .643]], "K").l(0, 0, .766, 0, "b").l(.766, 0, .766, .643, "k").l(0, 0, .766, .643).an([0, 0], [1, 0], [.766, .643], 20, "", "t").p(.766, .643).t(.38, 0, "cos x", "s", "b").t(.98, .3, "sin x", "e", "k").t(.33, .36, "1", "nw"); }, "Pitagorasz-tétel az egységkörben: sin²x + cos²x = 1."],

    "egyenlotlensegek:0": ["A 2 kisebb, mint a 3; mínusz eggyel szorozva a −2 nagyobb, mint a −3.", k => { k.size(280, 120).nl(-4, 4, 60, [-3, -2, 0, 2, 3]).p(2, 60, "", "", "k").p(3, 60, "", "", "b").p(-2, 60, "", "", "k").p(-3, 60, "", "", "b"); k.raw(k.X(2.5), 34, "2 < 3").raw(k.X(-2.5), 34, "−3 < −2").raw(140, 110, "· (−1): a sorrend megfordul", "middle", "k"); }, "Negatív számmal szorozva a számok helyet cserélnek a nulla körül."],
    "egyenlotlensegek:4": ["Az x > 1 és az x ≤ 3 közös része az 1 és a 3 közötti rész.", k => { k.size(280, 136).nl(-1, 5, 92, [1, 3]); k.l(1, 34, 5, 34, "b").p(1, 34, "", "", "o").l(-1, 60, 3, 60, "w").p(3, 60).l(1, 92, 3, 92, "k").p(1, 92, "", "", "o").p(3, 92, "", "", "k").raw(k.X(4), 26, "x > 1", "middle", "b").raw(k.X(0), 52, "x ≤ 3"); k.l(1, 34, 1, 92, "d").l(3, 60, 3, 92, "d"); }, "A megoldás az, ahol mindkét vonal ott van: 1 < x ≤ 3."],
    "egyenlotlensegek:1": ["Felfelé nyíló parabola: a két gyökön kívül pozitív, köztük negatív.", k => k.ax(-1, 6, -1.75, 3, { n: ["~x", "y"] }).ar(x => .6 * (x - 1) * (x - 4), -1, 1).ar(x => .6 * (x - 1) * (x - 4), 4, 6).f(x => .6 * (x - 1) * (x - 4)).p(1, 0, "x_1", "sw").p(4, 0, "x_2", "se").t(.35, .5, "~+", "c", "k").t(5, .6, "~+", "c", "k").t(2.5, -.7, "−"), "A gyökökön kívül van az x-tengely fölött, köztük alatta."],
    "egyenlotlensegek:2": ["Előjeltáblázat az (x − 1)/(x + 2) törtre: −2 előtt pozitív, −2 és 1 között negatív, 1 után pozitív.", k => { k.size(280, 164); const X = [100, 158, 216, 274]; [["x − 1", "−", "−", "+"], ["x + 2", "−", "+", "+"], ["tört", "+", "−", "+"]].forEach((r, j) => { const y = 34 + j * 42; k.raw(48, y + 26, r[0]); [1, 2, 3].forEach(i => k.r(X[i - 1], y, 58, 42, j === 2 && r[i] === "+" ? "kK" : "t", r[i])); }); k.raw(X[1], 24, "−2", "middle", "m").raw(X[2], 24, "1", "middle", "m"); }, "Két azonos előjel hányadosa pozitív, két különbözőé negatív."],
    "egyenlotlensegek:3": ["Egynél nagyobb alapnál a görbe nő, egynél kisebbnél csökken.", k => { k.size(280, 150); k.ax(-2, 2, -.5, 4.2, { g: 0, n: 0, b: [4, 4, 132, 120] }).f(x => Math.pow(2, x), "k"); k.ax(-2, 2, -.5, 4.2, { g: 0, n: 0, b: [148, 4, 276, 120] }).f(x => Math.pow(.5, x), "b", -2, 2); k.raw(68, 142, "a > 1: marad", "middle", "k").raw(212, 142, "0 < a < 1: fordul", "middle", "b"); }, "Növekvő függvénynél a jel marad, csökkenőnél megfordul."],

    "kozepertekek:1": ["Sávok a = 2 és b = 8 esetén: harmonikus 3,2; mértani 4; számtani 5; négyzetes 5,8.", k => { k.size(280, 172); [["H", 3.2, "3,2"], ["G", 4, "4"], ["A", 5, "5"], ["Q", 5.83, "5,8"]].forEach((r, i) => { const y = 10 + i * 36; k.raw(20, y + 18, r[0]).r(40, y, r[1] * 28, 26, i === 2 ? "kK" : "w").raw(40 + r[1] * 28 + 10, y + 18, r[2], "start"); }); k.raw(140, 168, "a = 2, b = 8", "middle", "m"); }],
    "kozepertekek:2": ["Három téglalap azonos kerülettel: 2 · 8 = 16, 4 · 6 = 24, 5 · 5 = 25.", k => k.size(280, 150).r(8, 90, 88, 22, "w", "16").r(118, 68, 66, 44, "w", "24").r(208, 57, 55, 55, "kK", "25").raw(52, 136, "8 · 2").raw(151, 136, "6 · 4").raw(236, 136, "5 · 5", "middle", "k"), "Mindhárom kerülete 20, de a négyzeté a legnagyobb terület."]
  });
})();

;

/* Kis ábrák 2: függvények, sorozatok, határérték, derivált, integrál. */
(function () {
  "use strict";
  const P = Math.PI, sq = x => x * x;
  // "gép": bemenet, doboz, kimenet
  const machine = (k, y, list) => { let x = 4; list.forEach((s, i) => { const box = i % 2; if (box) { k.r(x, y, s[1], 40, s[2] || "w", s[0]); x += s[1]; } else { if (i) { k.l(x + 2, y + 20, x + 24, y + 20, "ka"); x += 28; } k.raw(x + s[1] / 2, y + 25, s[0]); x += s[1]; if (i < list.length - 1) { k.l(x + 2, y + 20, x + 24, y + 20, "ka"); x += 28; } } }); return k; };
  const seq = (k, f, n, c, stem) => { for (let i = 1; i <= n; i++) { if (stem !== 0) k.l(i, 0, i, f(i), "t"); k.p(i, f(i), "", "", c === undefined ? "k" : c); } return k; };
  // oszlopok a tengelyen (bal alsó sarok x, szélesség w)
  const bar = (k, x, w, h, c) => k.g([[x, 0], [x, h], [x + w, h], [x + w, 0]], c);

  window.KISABRA_ADD({
    "fuggveny-fogalom:0": ["Bal oldalon függvény: minden elemből egy nyíl indul. Jobb oldalon nem függvény: az egyik elemből két nyíl indul.", k => { k.size(280, 172); [[0, [0, 1, 1]], [146, [0, 1, 2]]].forEach(([dx, to], q) => { k.el(dx + 30, 70, 22, 60, "w").el(dx + 104, 70, 22, 60, "w"); [30, 70, 110].forEach(y => k.p(dx + 30, y).p(dx + 104, y)); to.forEach((t, i) => k.l(dx + 37, 30 + i * 40, dx + 96, 30 + t * 40, q && i === 0 ? "ka" : "wa")); if (q) k.l(dx + 37, 30, dx + 96, 70, "ka"); }); k.raw(67, 152, "függvény").raw(213, 152, "nem függvény", "middle", "k"); }, "Minden elemből pontosan egy nyíl indulhat. Az nem baj, ha kettő ugyanoda ér."],
    "fuggveny-fogalom:1": ["Egy grafikon árnyéka az x-tengelyen az értelmezési tartomány, az y-tengelyen az értékkészlet.", k => { const f = x => .5 + 2.4 * sq((x - 1) / 4) ; k.ax(-1.4, 6.4, -1.1, 4.2, { g: 0 }).f(f, "w", 1, 5).l(1, 0, 5, 0, "k").l(0, f(1), 0, f(5), "b").l(1, f(1), 1, 0, "d").l(5, f(5), 5, 0, "d").l(1, f(1), 0, f(1), "d").l(5, f(5), 0, f(5), "d").p(1, f(1)).p(5, f(5)).t(3, 0, "értelmezési tartomány", "s", "k").t(.15, 1.7, "értékkészlet", "e", "b"); }, "Vetítsd a grafikont a tengelyekre: lent az ÉT, oldalt az ÉK."],
    "fuggveny-fogalom:5": ["Az x² parabolából csak a nemnegatív x-ekhez tartozó fél van kiemelve.", k => k.ax(-3, 3, -.6, 3.47).f(sq, "d").f(sq, "k", 0, 3).p(0, 0, "", "", "k").t(1.9, 1.6, "x ≥ 0", "e", "k"), "Ugyanaz a szabály, csak kisebb halmazon: az x² leszűkítése az x ≥ 0 részre."],
    "fuggveny-fogalom:2": ["Függvénygép: a 3 bemegy, a 2x + 1 szabály szerint 7 jön ki.", k => { k.size(280, 104); machine(k, 26, [["3", 44], ["2x + 1", 100, "wK"], ["7", 44]]); k.raw(26, 90, "x_0", "middle", "m").raw(140, 90, "a szabály", "middle", "m").raw(250, 90, "f(x_0)", "middle", "m"); }, "Az x helyére mindenhol a 3 kerül: 2 · 3 + 1 = 7."],
    "fuggveny-fogalom:4": ["Két grafikon összege: minden helyen összeadjuk a két magasságot.", k => { const f = x => .3 * x + .4, g = x => 1 + .5 * Math.sin(1.5 * x); k.ax(-.6, 6, -.5, 4).f(f, "w", 0).f(g, "b", 0).f(x => f(x) + g(x), "k", 0).l(4, 0, 4, f(4), "w").l(4, f(4), 4, f(4) + g(4), "b").p(4, f(4)).p(4, f(4) + g(4), "f + g", "nw", "k").t(5.9, f(5.9), "f", "nw").t(5.6, g(5.6), "g", "s", "b"); }, "Az f magasságára ráteszed a g magasságát."],
    "fuggveny-fogalom:3": ["Vízszintes egyenes próba: a bal görbét egyszer metszi, a jobb oldalit kétszer.", k => { k.size(280, 146); k.ax(-2, 2, -.6, 3.6, { g: 0, n: 0, b: [4, 4, 132, 116] }).f(x => 1.6 * Math.exp(.55 * x) - .3, "w").f(() => 1.8, "k").p(Math.log(2.1 / 1.6) / .55, 1.8, "", "", "k"); k.ax(-2, 2, -.6, 3.6, { g: 0, n: 0, b: [148, 4, 276, 116] }).f(sq, "w").f(() => 1.8, "k").p(-Math.sqrt(1.8), 1.8, "", "", "k").p(Math.sqrt(1.8), 1.8, "", "", "k"); k.raw(68, 138, "igen").raw(212, 138, "nem"); }, "Ha minden vízszintes egyenes legfeljebb egyszer metszi, kölcsönösen egyértelmű."],
    "fuggveny-fogalom:6": ["Az f és az inverze egymás tükörképe az y = x egyenesre.", k => k.ax(-2.2, 5, -1.2, 3.69).f(x => Math.pow(2, x), "w").f(x => Math.log2(x), "k", .05, 5).f(x => x, "d").p(1, 2, "(1; 2)", "w").p(2, 1, "(2; 1)", "e", "k").l(1, 2, 2, 1, "d").t(3.3, 3.2, "y = x", "e", "m").t(4.4, 2.1, "f^{−1}", "s", "k").t(-1.4, .4, "f", "n"), "Az inverz visszafelé olvas: az (1; 2) pontból (2; 1) lesz."],
    "fuggveny-fogalom:7": ["Két gép egymás után: előbb g, aztán f.", k => { k.size(280, 104); k.raw(14, 41, "3").l(24, 36, 44, 36, "wa").r(48, 16, 58, 40, "w", "+1").l(108, 36, 126, 36, "wa").raw(140, 41, "4").l(152, 36, 170, 36, "wa").r(174, 16, 58, 40, "kK", "( )^2").l(234, 36, 252, 36, "wa").raw(265, 41, "16").raw(77, 78, "g (belső)", "middle", "m").raw(203, 78, "f (külső)", "middle", "k"); }, "f(g(3)) = (3 + 1)² = 16. Fordítva 3² + 1 = 10 lenne."],

    "alapfuggvenyek:0": ["Egyenes, amely b-ben metszi az y-tengelyt; egyet jobbra lépve a-val megy feljebb.", k => k.ax(-3, 5, -1.3, 4.13).f(x => .5 * x + 1, "k").p(0, 1, "b", "nw", "k").l(1, 1.5, 3, 1.5, "w").l(3, 1.5, 3, 2.5, "w").t(2, 1.5, "2 jobbra", "s").t(3, 1.95, "1 fel", "e"), "Itt a = ½: két lépés jobbra, egy felfelé. A b a metszéspont az y-tengelyen."],
    "alapfuggvenyek:1": ["Felfelé nyíló parabola alul a csúcspontjával és lefelé nyíló parabola felül a csúcspontjával.", k => { k.size(280, 164); k.ax(-2.2, 2.2, -.8, 3.6, { g: 0, n: 0, b: [4, 4, 132, 132] }).l(.4, -.8, .4, 3.6, "d").f(x => sq(x - .4) + .4, "k").p(.4, .4, "", "", "k"); k.ax(-2.2, 2.2, -.8, 3.6, { g: 0, n: 0, b: [148, 4, 276, 132] }).l(.4, -.8, .4, 3.6, "d").f(x => 3 - sq(x - .4), "b", -1.5, 2.2).p(.4, 3, "", "", "b"); k.raw(68, 154, "a > 0: minimum", "middle", "k").raw(212, 154, "a < 0: maximum", "middle", "b"); }, "A csúcs a szaggatott tengelyen van, x = −b/2a-nál."],
    "alapfuggvenyek:2": ["A négyzetgyökfüggvény a (0; 0) pontból indul, átmegy az (1; 1) és a (4; 2) ponton.", k => k.ax(-1.2, 7, -1.6, 3.97).f(Math.sqrt, "k", 0, 7).p(0, 0, "", "", "k").p(1, 1, "(1; 1)", "nw").p(4, 2, "(4; 2)", "nw").t(5.8, 2.4, "√x", "se", "k"), "Az origóból indul, egyre lassabban nő. Negatív x-re nincs értéke."],
    "alapfuggvenyek:3": ["Az 1/x hiperbola két ága az első és a harmadik negyedben; a tengelyeket nem éri el.", k => k.ax(-4, 4, -2.71, 2.71).f(x => 1 / x, "k", -4, -.05).f(x => 1 / x, "k", .05, 4).p(1, 1, "(1; 1)", "ne").p(-1, -1, "(−1; −1)", "sw").t(2.6, .5, "1/x", "n", "k"), "Két külön ág. A tengelyekhez egyre közelebb kerül, de nem éri el őket."],
    "alapfuggvenyek:4": ["Az x⁴ grafikonja két oldalt felfelé megy, az x³ grafikonja bal alulról jobb felülre.", k => { k.size(280, 160); k.ax(-1.8, 1.8, -1.6, 2, { g: 0, n: 0, b: [4, 4, 132, 132] }).f(x => Math.pow(x, 4), "k"); k.ax(-1.8, 1.8, -1.8, 1.8, { g: 0, n: 0, b: [148, 4, 276, 132] }).f(x => x * x * x, "b", -1.21, 1.21); k.raw(68, 152, "n páros (x^4)", "middle", "k").raw(212, 152, "n páratlan (x^3)", "middle", "b"); }],
    "alapfuggvenyek:5": ["Az |x| grafikonja V alakú, az origóban van a csúcsa.", k => k.ax(-4, 4, -1.3, 4.13).f(Math.abs, "k").p(0, 0, "", "", "k").p(-2, 2, "(−2; 2)", "sw").p(2, 2, "(2; 2)", "se"), "A −2-höz és a 2-höz is 2 tartozik, ezért lesz V alakú."],
    "alapfuggvenyek:6": ["Növekvő és csökkenő exponenciális görbe, mindkettő átmegy a (0; 1) ponton.", k => k.ax(-3, 3, -.5, 3.57).f(x => Math.pow(2, x), "k").f(x => Math.pow(.5, x), "b").p(0, 1).t(1.55, 2.3, "a > 1", "e", "k").t(-1.55, 2.3, "0 < a < 1", "w", "b").t(0, 1.35, "(0; 1)", "n"), "Mindkettő átmegy a (0; 1) ponton, és mindig az x-tengely fölött marad."],
    "alapfuggvenyek:7": ["Növekvő és csökkenő logaritmusgörbe, mindkettő átmegy az (1; 0) ponton.", k => k.ax(-1, 6, -2.4, 2.35).f(x => Math.log2(x), "k", .05, 6).f(x => -Math.log2(x), "b", .05, 6).p(1, 0).t(1.2, 0, "(1; 0)", "e").t(3.6, 1.2, "a > 1", "e", "k").t(3.4, -1.2, "0 < a < 1", "e", "b"), "Csak az y-tengelytől jobbra él, és átmegy az (1; 0) ponton."],
    "alapfuggvenyek:8": ["A szinusz- és a koszinuszgörbe egy periódusa 0-tól 2π-ig; a koszinusz ugyanaz a hullám, π/2-vel balra.", k => k.size(280, 160).ax(-.8, 7, -1.7, 1.9, { g: 0 }).f(Math.sin, "k").f(Math.cos, "b").tk([[P / 2, "π/2"], [P, "π"], [2 * P, "2π"]], [[1, "1"]]).l(0, 1, 7, 1, "d").l(0, -1, 7, -1, "d").t(1.9, 1.05, "sin x", "ne", "k").t(5.1, 1.05, "cos x", "n", "b"), "Mindkettő −1 és 1 között hullámzik, és 2π után ismétlődik."],
    "alapfuggvenyek:9": ["A tangensfüggvény ágai, köztük függőleges aszimptoták π/2-nél és −π/2-nél.", k => k.size(280, 176).ax(-2.4, 5, -2.2, 2.45, { g: 0 }).f(Math.tan, "k", -1.4, 1.4).f(Math.tan, "k", P - 1.4, P + 1.4).f(Math.tan, "k", -2.4, -1.74).l(P / 2, -2.2, P / 2, 2.45, "d").l(-P / 2, -2.2, -P / 2, 2.45, "d").l(3 * P / 2, -2.2, 3 * P / 2, 2.45, "d").tk([[P + .32, "π"]]).t(P / 2, -1.7, "π/2", "w", "m"), "Minden ág alulról felfelé fut, a szaggatott helyeken nincs értelmezve."],

    "transzformaciok:0": ["Az x² parabola kettővel feljebb tolva.", k => k.ax(-3.5, 3.5, -.7, 4.05).f(sq, "d").f(x => sq(x) + 2, "k").l(0, 0, 0, 2, "ka").t(.1, 1, "+2", "e", "k").t(1.25, 1.2, "x^2", "e", "m").t(1.95, 2.8, "x^2 + 2", "e", "k"), "Minden pont 2-vel feljebb kerül."],
    "transzformaciok:1": ["Az x² parabola kettővel jobbra tolva: (x − 2)².", k => k.ax(-2.2, 5.7, -1, 4.09).f(sq, "d").f(x => sq(x - 2), "k").l(0, 0, 2, 0, "ka").t(1, 0, "2 jobbra", "s", "k").t(-1.6, 3, "x^2", "e", "m").t(3.6, 2.6, "(x − 2)^2", "se", "k"), "A mínusz jobbra tol. A csúcs ott van, ahol a zárójel 0."],
    "transzformaciok:2": ["A szinuszgörbe kétszer olyan magas, illetve az x-tengelyre tükrözött.", k => k.size(280, 170).ax(-.6, 6.8, -2.4, 2.6, { g: 0 }).f(Math.sin, "w").f(x => 2 * Math.sin(x), "k").f(x => -Math.sin(x), "bd").t(1.9, 2, "2 · sin x", "e", "k").t(2.0, .55, "", "e").t(4.75, .95, "−sin x", "n", "b"), "2-szeres szorzó: kétszer olyan magas. Mínusz: fejre áll."],
    "transzformaciok:3": ["Az x² − 2 grafikonjának az x-tengely alatti része felfelé tükrözve.", k => k.ax(-3.5, 3.5, -2.3, 2.45).f(x => sq(x) - 2, "d", -Math.SQRT2, Math.SQRT2).f(x => Math.abs(sq(x) - 2), "k").l(0, -1.7, 0, 1.7, "ta").t(1, -1.5, "ezt felhajtod", "e", "m"), "Ami a tengely alatt volt, felhajtod. Ami fölötte, marad."],
    "transzformaciok:4": ["A sin 2x görbe kétszer olyan sűrűn hullámzik, mint a sin x.", k => k.size(280, 150).ax(-.6, 6.8, -1.7, 2, { g: 0 }).f(Math.sin, "w").f(x => Math.sin(2 * x), "k").tk([[P, "π"], [2 * P, "2π"]]).t(.95, 1.02, "sin 2x", "n", "k").t(2.35, .75, "sin x", "ne"), "A belső 2-es szorzó összenyomja: ugyanott kétszer annyi hullám fér el."],
    "transzformaciok:5": ["Az x² lépésenként: jobbra tolás, nyújtás, majd eltolás lefelé.", k => k.size(280, 210).ax(-2.4, 5, -1.7, 3.85).f(sq, "d").f(x => sq(x - 2), "b").f(x => .5 * sq(x - 2) - 1, "k").l(0, 0, 2, 0, "ba").l(2, 0, 2, -1, "ka").t(1, 0, "1.", "n", "b").t(2.1, -.55, "3.", "e", "k").t(4.15, 2.6, "2.", "c", "k").p(2, -1, "", "", "k"), "½(x − 2)² − 1: 1. jobbra 2-vel, 2. feleakkora magas, 3. lefelé 1-gyel."],
    "transzformaciok:6": ["Értéktáblázat pontjai és a rájuk illesztett görbe.", k => { k.size(280, 196).ax(-3.2, 5.4, -1.7, 4, { b: [90, 0, 280, 190] }); const f = x => .5 * sq(x - 1) - 1; k.f(f, "k"); [-2, -1, 0, 1, 2, 3, 4].forEach(x => k.p(x, f(x))); [["x", "y"], ["−1", "1"], ["1", "−1"], ["3", "1"]].forEach((r, i) => { k.r(4, 22 + i * 32, 34, 32, "t", r[0]).r(38, 22 + i * 32, 40, 32, "t", r[1]); }); }, "Pontok a táblázatból, aztán sima vonallal összekötöd őket."],

    "fuggveny-jellemzes:0": ["A görbe először emelkedik, aztán süllyed.", k => { const f = x => 3.1 - .42 * sq(x - 2.8); k.ax(-.6, 6, -.6, 3.9, { g: 0 }).f(f, "k", .25, 2.8).f(f, "b", 2.8, 5.35).p(2.8, 3.1).t(1.05, 1.2, "nő", "e", "k").t(4.6, 1.2, "csökken", "w", "b").l(2.8, 0, 2.8, 3.1, "d"); }, "Balról jobbra haladva: ahol felfelé mész, ott nő."],
    "fuggveny-jellemzes:1": ["Hullámzó görbe helyi maximummal és helyi minimummal.", k => { const f = x => .28 * (x - 1) * (x - 3) * (x - 4.6) + 1.7; const g = x => .28 * ((x - 3) * (x - 4.6) + (x - 1) * (x - 4.6) + (x - 1) * (x - 3)); const root = (a, b) => { for (let i = 0; i < 40; i++) { const m = (a + b) / 2; g(a) * g(m) <= 0 ? b = m : a = m; } return a; }; const a = root(1, 3), b = root(3, 4.6); k.ax(-.6, 6.2, -.7, 3.9, { g: 0 }).f(f, "w", .5, 5.4).p(a, f(a), "helyi maximum", "n", "k").p(b, f(b), "helyi minimum", "s", "b"); }, "A helyi maximum csak a környékén a legnagyobb."],
    "fuggveny-jellemzes:2": ["Páros függvény: tükrös az y-tengelyre. Páratlan függvény: tükrös az origóra.", k => { k.size(280, 160); k.ax(-2, 2, -1.4, 2.6, { g: 0, n: 0, b: [4, 4, 132, 132] }).f(x => .8 * sq(x) - .6, "k").p(-1.4, .97).p(1.4, .97).l(-1.4, .97, 1.4, .97, "d"); k.ax(-2, 2, -2, 2, { g: 0, n: 0, b: [148, 4, 276, 132] }).f(x => .45 * x * x * x, "b", -1.64, 1.64).p(-1.4, -1.235).p(1.4, 1.235).l(-1.4, -1.235, 1.4, 1.235, "d"); k.raw(68, 152, "páros", "middle", "k").raw(212, 152, "páratlan", "middle", "b"); }, "Páros: tükör az y-tengelyre. Páratlan: tükör az origóra."],
    "fuggveny-jellemzes:3": ["Ismétlődő hullám, egy periódus hossza p.", k => { const f = x => Math.sin(x) + .4 * Math.sin(2 * x); k.size(280, 150).ax(-.4, 13.2, -1.9, 2.4, { g: 0, n: 0 }).f(f, "w").f(f, "k", .9, .9 + 2 * P).p(.9, f(.9), "", "", "k").p(.9 + 2 * P, f(.9 + 2 * P), "", "", "k").l(.9, 1.9, .9 + 2 * P, 1.9, "ka").l(.9 + 2 * P, 1.9, .9, 1.9, "ka").t(.9 + P, 1.9, "p", "s", "k"); }, "A sárga darab ismétlődik újra meg újra."],
    "fuggveny-jellemzes:4": ["A görbe két vízszintes vonal, k és K között marad.", k => k.size(280, 160).ax(-.6, 6.8, -1.6, 2, { g: 0 }).f(x => Math.sin(1.4 * x) * (1 - .06 * x) , "w").f(() => 1.2, "k").f(() => -1.2, "k").t(6.7, 1.2, "K felső korlát", "nw", "k").t(6.7, -1.2, "k alsó korlát", "nw", "k"), "Van plafon és van padló: a függvény korlátos."],
    "fuggveny-jellemzes:5": ["Konvex görbe fölött van a húrja, konkáv görbe alatt.", k => { k.size(280, 156); k.ax(-2, 2, -.7, 3.3, { g: 0, n: 0, b: [4, 4, 132, 128] }).f(x => .8 * sq(x), "w").l(-1.4, 1.568, 1, .8, "k").p(-1.4, 1.568).p(1, .8); k.ax(-2, 2, -.7, 3.3, { g: 0, n: 0, b: [148, 4, 276, 128] }).f(x => 3 - .8 * sq(x), "w").l(-1.4, 1.432, 1, 2.2, "b").p(-1.4, 1.432).p(1, 2.2); k.raw(68, 148, "konvex", "middle", "k").raw(212, 148, "konkáv", "middle", "b"); }, "Húzz egy húrt: ha a görbe fölött van, konvex. Ha alatta, konkáv."],

    "sorozatok:0": ["Az aₙ = 2n + 1 sorozat pontjai: 3, 5, 7, 9.", k => { k.size(280, 190).ax(-.6, 6, -1.4, 11, { g: 0, n: ["n", "a_n"] }); seq(k, n => 2 * n + 1, 4); k.tk([1, 2, 3, 4]); [3, 5, 7, 9].forEach((v, i) => k.t(i + 1, v, String(v), "n")); }, "Csak a pozitív egészeknél van érték, ezért pontok, nem vonal."],
    "sorozatok:1": ["Növekvő és csökkenő sorozat pontjai.", k => { k.size(280, 150); k.ax(0, 6.6, -.4, 4, { g: 0, n: 0, b: [4, 4, 132, 118] }); seq(k, n => .8 + .5 * n, 6); k.ax(0, 6.6, -.4, 4, { g: 0, n: 0, b: [148, 4, 276, 118] }); seq(k, n => 3.9 / Math.pow(n, .8), 6, "b"); k.raw(68, 142, "növekvő", "middle", "k").raw(212, 142, "csökkenő", "middle", "b"); }, "Növekvő: minden pont magasabban van az előzőnél."],
    "sorozatok:2": ["A sorozat pontjai két vízszintes vonal között maradnak.", k => { k.size(280, 160).ax(0, 9, -.6, 4, { g: 0, n: ["n", "a_n"] }).g([[0, 1], [0, 3], [9, 3], [9, 1]], "K").l(0, 3, 9, 3, "k").l(0, 1, 9, 1, "k"); seq(k, n => 2 + (n % 2 ? .85 : -.85) * Math.pow(.93, n), 8, "", 0); k.t(8.9, 3, "felső korlát", "nw", "k").t(.2, 1, "alsó korlát", "se", "k"); }],
    "sorozatok:3": ["A pontok egy idő után mind az A körüli sávban maradnak.", k => { k.size(280, 180).ax(0, 11.6, -.7, 4.2, { g: 0, n: ["n", ""] }).g([[0, 1.55], [0, 2.45], [11.6, 2.45], [11.6, 1.55]], "K").l(0, 2, 11.6, 2, "k"); for (let n = 1; n <= 11; n++) k.p(n, 2 + 1.9 * Math.pow(-.72, n - 1) , "", "", n > 5 ? "k" : ""); k.l(5.5, -.0, 5.5, 4, "d").t(5.6, 3.7, "innen mind a sávban", "e").t(5.5, 0, "N", "s").t(11.5, 2.45, "A ± ε", "nw", "k"); }, "Bármilyen keskeny a sáv, egy idő után minden tag benne marad."],
    "sorozatok:5": ["Az 1/n sorozat pontjai egyre közelebb kerülnek a nullához.", k => { k.size(280, 160).ax(0, 10.4, -.18, 1.2, { g: 0, n: ["n", "a_n"] }); seq(k, n => 1 / n, 9); k.t(1, 1, "1", "e").t(2, .5, "½", "ne").t(3, 1 / 3, "⅓", "ne"); }, "1/n egyre kisebb, de sosem éri el a 0-t. A határértéke 0."],

    "szamtani-mertani:0": ["Lépcső: 2, 5, 8, 11, 14; minden lépés plusz 3.", k => { k.size(280, 166); [2, 5, 8, 11, 14].forEach((v, i) => { const h = v * 8, x = 14 + i * 52; k.r(x, 144 - h, 40, h, "wK").raw(x + 20, 160, String(v)); if (i < 4) k.cv(x + 30, 138 - h, x + 72, 114 - h, 12, "k").raw(x + 40, 116 - h, "+3", "middle", "k"); }); }, "Mindig ugyanannyit lépsz: itt d = 3."],
    "szamtani-mertani:1": ["Az első tagtól az ötödikig négy ugrás vezet, mindegyik d.", k => { k.size(280, 104); [1, 2, 3, 4, 5].forEach((n, i) => { const x = 28 + i * 56; k.p(x, 62, "a_" + n, "s", i === 4 ? "k" : ""); if (i < 4) k.cv(x + 4, 54, x + 54, 54, 26, "k", "+d"); }); k.raw(140, 102, "", "middle"); }, "Az 5. tagig csak 4 ugrás van, ezért a₅ = a₁ + 4d."],
    "szamtani-mertani:2": ["A 2, 4, 6, 8 lépcső és a megfordított másolata együtt téglalapot ad.", k => { k.size(280, 176); [2, 4, 6, 8].forEach((v, i) => { const x = 60 + i * 36; k.r(x, 146 - v * 12, 36, v * 12, "kK", String(v)).r(x, 26, 36, 120 - v * 12, "t", String(10 - v)); }); k.raw(132, 168, "n = 4").raw(218, 82, "a_1 + a_n", "start").raw(218, 102, "= 10", "start"); }, "Két egyforma lépcső téglalapot ad: 4 · 10, ennek a fele az összeg."],
    "szamtani-mertani:3": ["Oszlopok: 1, 2, 4, 8, 16; minden lépés kétszeres.", k => { k.size(280, 170); [1, 2, 4, 8, 16].forEach((v, i) => { const h = v * 8, x = 14 + i * 52; k.r(x, 148 - h, 40, h, "wK").raw(x + 20, 164, String(v)); if (i < 4) k.cv(x + 24, 140 - h, x + 66, 140 - h * 2, 12, "k").raw(x + 32, 124 - h * 1.5, "· 2", "middle", "k"); }); }, "Mindig ugyanannyival szorzol: itt q = 2. Ezért gyorsul."],
    "szamtani-mertani:6": ["Számtani: a középső tag félúton van a két szomszédja közt. Mértani: a középső tag négyzete a két szomszéd szorzata.", k => { k.size(280, 160).nl(0, 10, 40, [[2, "3"], [5, "7"], [8, "11"]]); k.p(2, 40).p(5, 40, "", "", "k").p(8, 40).cv(2.1, 32, 4.9, 32, 16, "t", "+4").cv(5.1, 32, 7.9, 32, 16, "t", "+4"); k.X = x => x; k.r(40, 92, 48, 34, "w", "2").r(116, 92, 48, 34, "kK", "6").r(192, 92, 48, 34, "w", "18").l(90, 109, 112, 109, "wa").l(166, 109, 188, 109, "wa").raw(101, 88, "· 3").raw(177, 88, "· 3").raw(140, 152, "6^2 = 2 · 18", "middle", "k"); }, "Fent: 7 a 3 és a 11 átlaga. Lent: 6 a 2 és a 18 mértani közepe."],

    "vegtelen-sor:0": ["Az egységnyi négyzet felét, negyedét, nyolcadát kitöltve végül az egész négyzet megtelik.", k => { k.size(280, 176); const S = 152, x0 = 64, y0 = 10; let x = x0, y = y0, w = S, h = S; ["½", "¼", "⅛", "", "", ""].forEach((s, i) => { if (i % 2) { k.r(x, y, w, h / 2, i ? "kK" : "kK", s); y += h / 2; h /= 2; } else { k.r(x, y, w / 2, h, "kK", s); x += w / 2; w /= 2; } }); k.r(x0, y0, S, S, "w"); }, "½ + ¼ + ⅛ + … egyre inkább kitölti a négyzetet: az összeg 1."],
    "vegtelen-sor:1": ["Szakaszok egymás után: 1, 1/2, 1/4, 1/8; együtt 2-höz tartanak.", k => { k.size(280, 104).nl(0, 2.15, 60, [0, 1, [1.5, "1,5"], [2, "2"]]); let a = 0; [1, .5, .25, .125, .0625].forEach((v, i) => { k.cv(a, 56, a + v, 56, 26 * Math.sqrt(v) + 4, i % 2 ? "b" : "k"); a += v; }); k.p(2, 60, "", "", "k"); k.raw(k.X(.5), 22, "1", "middle", "k").raw(k.X(1.25), 28, "½", "middle", "b"); }, "a₁ = 1, q = ½: az ugrások a 1/(1 − ½) = 2-höz érnek."],
    "vegtelen-sor:2": ["A részletösszegek pontjai egyre közelebb kerülnek a 2 magasságú vonalhoz.", k => { k.size(280, 160).ax(0, 8, -.35, 2.6, { g: 0, n: ["n", "S_n"] }).l(0, 2, 8, 2, "k"); seq(k, n => 2 - Math.pow(.5, n - 1), 7, ""); k.t(7.9, 2, "az összeg: 2", "nw", "k"); }, "qⁿ eltűnik, ezért a részletösszegek egy számhoz simulnak."],

    "penzugy:0": ["Évente egyre magasabb oszlopok; a sárga rész a kamat.", k => { k.size(280, 166); [0, 1, 2, 3, 4, 5].forEach(i => { const h = 80 * Math.pow(1.1, i), x = 14 + i * 44; k.r(x, 142 - 80, 34, 80, "w"); if (i) k.r(x, 142 - h, 34, h - 80, "kK"); k.raw(x + 17, 160, i + ".", "middle", "m"); }); }, "A kamat is kamatozik: a sárga rész évről évre gyorsabban nő."],
    "penzugy:1": ["Három év elején befizetett összeg: az első háromszor, a második kétszer, a harmadik egyszer kamatozik.", k => { k.size(280, 176); [0, 1, 2].forEach(i => { const y = 30 + i * 38, x = 30 + i * 60; k.p(x, y, "a", "w", "k").l(x + 6, y, 206, y, "wa").raw(218, y + 5, ["a · q^3", "a · q^2", "a · q"][i], "start"); }); k.l(30, 138, 210, 138, "t"); [0, 1, 2].forEach(i => k.raw(30 + i * 60, 158, (i + 1) + ". év", "middle", "m")); k.raw(236, 158, "vége", "middle", "m"); }, "Az első befizetés kamatozik a legtöbbször."],
    "penzugy:2": ["A tartozás minden évben kamattal nő, majd a részlettel csökken, a végén nulla.", k => { k.size(280, 170); let H = 100; const q = 1.1, n = 4, r = H * Math.pow(q, n) * (q - 1) / (Math.pow(q, n) - 1); for (let i = 0; i < 5; i++) { const x = 14 + i * 54, h = H * 1.15; if (i < 4) { k.r(x, 144 - h, 34, h, "w"); k.r(x, 144 - h * q, 34, h * (q - 1), "bB"); } else k.l(x, 144, x + 34, 144, "k"); k.raw(x + 17, 162, i < 4 ? (i + 1) + ". év" : "0", "middle", i < 4 ? "m" : "k"); H = H * q - r; } }, "Kék: az évi kamat. A részlet ezt és a tartozás egy részét fizeti ki, míg 0 nem marad."],

    "hatarertek:0": ["A görbén x = a-nál lyuk van, de a függvényértékek mindkét oldalról A-hoz közelítenek.", k => { const f = x => .35 * x + 1.1; k.ax(-.8, 6, -.7, 3.9, { g: 0 }).f(f, "w").l(3, 0, 3, f(3), "d").l(0, f(3), 3, f(3), "d").l(1.2, f(1.2) + .35, 2.6, f(2.6) + .35, "ka").l(5, f(5) - .35, 3.5, f(3.5) - .35, "ka").p(3, f(3), "", "", "o").tk([[3, "a"]], [[f(3), "A"]]); }, "Magában az a helyen lehet lyuk: az számít, mihez közelít a két oldal."],
    "hatarertek:3": ["Ugrás x = a-nál: balról egy kisebb, jobbról egy nagyobb számhoz közelít.", k => k.ax(-.8, 6, -.7, 3.9, { g: 0 }).f(x => 1 + .12 * (x - 3), "k", -.2, 3).f(x => 2.7 + .12 * (x - 3), "b", 3, 6).l(3, 0, 3, 3.6, "d").p(3, 1, "", "", "k").p(3, 2.7, "", "", "o").tk([[3, "a"]]).t(1.4, .85, "balról", "n", "k").t(4.6, 2.9, "jobbról", "n", "b"), "A két oldal máshová tart, ezért itt nincs határérték."],
    "hatarertek:1": ["A görbe egyre közelebb simul az y = A vízszintes vonalhoz.", k => k.ax(-.6, 9, -.7, 3.9, { g: 0, n: ["x", ""] }).f(x => 2.2 + 1.7 * Math.exp(-.5 * x) * Math.cos(1.6 * x) , "w", 0).f(() => 2.2, "k").t(8.9, 2.2, "y = A", "sw", "k"), "Messzire menve a függvény rásimul a vízszintes vonalra."],
    "hatarertek:2": ["Az 1/x görbe a nullához jobbról közelítve minden határon túl nő.", k => k.ax(-1, 5, -.6, 3.47, { g: 0, n: ["x", ""] }).f(x => 1 / x, "w", .2, 5).l(.55, 2.1, .36, 3.2, "ka").l(0, -.6, 0, 3.47, "k").t(.75, 2.6, "végtelenbe nő", "e", "k"), "A 0-hoz közeledve nincs plafon: az y-tengely függőleges aszimptota."],
    "hatarertek:4": ["Folytonos görbe és egy olyan, amelyik megszakad.", k => { k.size(280, 146); k.ax(0, 4, 0, 3.6, { g: 0, n: 0, b: [4, 4, 132, 116] }).f(x => 1.6 + .9 * Math.sin(1.7 * x), "k", .2, 3.9); k.ax(0, 4, 0, 3.6, { g: 0, n: 0, b: [148, 4, 276, 116] }).f(x => 1 + .25 * x, "b", .2, 2).f(x => 2.1 + .25 * x, "b", 2, 3.9).p(2, 1.5, "", "", "b").p(2, 2.6, "", "", "o"); k.raw(68, 138, "folytonos", "middle", "k").raw(212, 138, "itt megszakad", "middle", "b"); }, "Fel kell emelned a ceruzát? Akkor ott nem folytonos."],

    "derivalt:0": ["A görbe két pontján átmenő szelő; a meredeksége a függőleges és a vízszintes lépés hányadosa.", k => { const f = x => .22 * sq(x) + .5, m = (f(4.4) - f(1.4)) / 3; k.ax(-.6, 7.2, -.7, 5.2, { g: 0 }).f(f, "w").f(x => f(1.4) + m * (x - 1.4), "k", .2, 5.6).l(1.4, f(1.4), 4.4, f(1.4), "b").l(4.4, f(1.4), 4.4, f(4.4), "b").p(1.4, f(1.4)).p(4.4, f(4.4)).tk([[1.4, "a"], [4.4, "x"]]).t(2.9, f(1.4), "x − a", "s", "b").t(4.4, 2.8, "f(x) − f(a)", "e", "b"); }, "Függőleges lépés osztva a vízszintessel: ez a szelő (sárga) meredeksége."],
    "derivalt:1": ["Szelők sora, amelyek az érintőhöz közelednek.", k => { const f = x => .22 * sq(x) + .5, a = 1.8; k.ax(-.6, 6, -.7, 5.2, { g: 0 }).f(f, "w"); [5, 4, 3].forEach(b => { const m = (f(b) - f(a)) / (b - a); k.f(x => f(a) + m * (x - a), "t", .6, b + .5).p(b, f(b)); }); k.f(x => f(a) + .44 * a * (x - a), "k").p(a, f(a), "", "", "k").tk([[a, "a"]]).t(4.5, 2.5, "érintő", "e", "k"); }, "A második pont közeledik az a-hoz, a szelőkből érintő lesz."],
    "derivalt:4": ["A szinuszgörbe és alatta a deriváltja, a koszinuszgörbe: ahol a szinusznak csúcsa van, ott a koszinusz nulla.", k => { k.size(280, 196); k.ax(-.4, 6.7, -1.3, 1.4, { g: 0, n: 0, b: [0, 4, 280, 94] }).f(Math.sin, "w").l(P / 2 - .8, 1, P / 2 + .8, 1, "k").p(P / 2, 1, "", "", "k").t(3.3, .5, "sin x", "e"); const X = k.X(P / 2); k.ax(-.4, 6.7, -1.3, 1.4, { g: 0, n: 0, b: [0, 102, 280, 192] }).f(Math.cos, "b").p(P / 2, 0, "", "", "k").t(3.9, .5, "cos x", "c", "b"); k.X = x => x; k.Y = y => y; k.l(X, 20, X, 144, "d"); }, "Ahol a szinusz csúcsán vízszintes az érintő, ott a koszinusz éppen 0."],
    "derivalt:3": ["A (3x + 1) ötödiken deriváltja: külső derivált 5(3x + 1)⁴, szorozva a belső deriválttal, 3-mal.", k => k.size(280, 140).r(66, 8, 148, 40, "w").r(82, 14, 84, 28, "kK", "3x + 1").raw(76, 33, "(", "middle").raw(180, 33, ")^5").l(110, 50, 84, 82, "wa").l(170, 50, 214, 82, "ka").raw(84, 106, "5(3x + 1)^4").raw(150, 106, "·").raw(214, 106, "3", "middle", "k").raw(84, 130, "külső", "middle", "m").raw(214, 130, "belső", "middle", "k")],

    "fuggvenyvizsgalat:0": ["Érintő az (a; f(a)) pontban, meredeksége f'(a).", k => { const f = x => .22 * sq(x) + .5, a = 2.8, m = .44 * a; k.ax(-.6, 6, -.7, 4.4, { g: 0 }).f(f, "w").f(x => f(a) + m * (x - a), "k").p(a, f(a), "(a; f(a))", "nw").l(a, 0, a, f(a), "d").l(a, f(a), a + 1, f(a), "b").l(a + 1, f(a), a + 1, f(a) + m, "b").t(a + .5, f(a), "1", "s", "b").t(a + 1, f(a) + m / 2, "f'(a)", "e", "b").tk([[a, "a"]]); }, "Kell egy pont és a meredekség: a meredekség maga a derivált."],
    "fuggvenyvizsgalat:1": ["Ahol a görbe nő, a derivált pozitív; ahol csökken, negatív.", k => { const f = x => 3.4 - .42 * sq(x - 2.9), d = x => -.84 * (x - 2.9); k.size(280, 190).ax(-.4, 6.2, -1, 4, { g: 0, n: 0 }).f(f, "w", .2, 5.6); [1.4, 4.4].forEach((a, i) => k.f(x => f(a) + d(a) * (x - a), i ? "b" : "k", a - .7, a + .7).p(a, f(a), "", "", i ? "b" : "k")); k.t(1.2, 3.1, "f' > 0", "c", "k").t(4.8, 3.1, "f' < 0", "c", "b").t(1.4, -.55, "nő", "c", "k").t(4.4, -.55, "csökken", "c", "b").l(2.9, -1, 2.9, 3.4, "d"); }, "Emelkedő érintő: pozitív derivált. Lejtő érintő: negatív."],
    "fuggvenyvizsgalat:2": ["Maximumnál és minimumnál az érintő vízszintes.", k => { const f = x => .16 * (x * x * x - 9 * x * x + 21.6 * x) + .3, r = Math.sqrt(9 - 7.2), a = 3 - r, b = 3 + r; k.ax(-.4, 6.2, -.6, 3.9, { g: 0, n: 0 }).f(f, "w", 0, 5.6).l(a - .8, f(a), a + .8, f(a), "k").l(b - .8, f(b), b + .8, f(b), "b").p(a, f(a), "maximum", "n", "k").p(b, f(b), "minimum", "s", "b").t(.55, 1.2, "+", "e").t(3.2, 2.45, "−", "e").t(5.45, 1.9, "+", "e"); }, "Csúcsnál f' = 0, és pluszból mínuszba vált. Völgynél fordítva."],
    "fuggvenyvizsgalat:3": ["Az inflexiós pont előtt konkáv, utána konvex a görbe.", k => { const f = x => .14 * Math.pow(x - 3, 3) + .15 * (x - 3) * -1 + 1.8; k.ax(-.4, 6.2, -.6, 3.9, { g: 0, n: 0 }).f(f, "b", .4, 3).f(f, "k", 3, 5.7).p(3, 1.8, "inflexiós pont", "s").t(1.5, .7, "konkáv: f'' < 0", "e", "b").t(4.35, 2.6, "konvex: f'' > 0", "w", "k"); }, "Az inflexiós pontban vált át a görbe egyik hajlásból a másikba."],

    "integral:0": ["A görbe alatti kisebb téglalapok a területnél kevesebbet, a nagyobbak többet adnak.", k => { const f = x => .16 * sq(x) + .8; k.ax(-.5, 5.6, -.75, 5.2, { g: 0 }); [1, 2, 3, 4].forEach(x => { bar(k, x, 1, f(x + 1), "kd"); bar(k, x, 1, f(x), "wB"); }); k.f(f, "w").tk([[1, "a"], [5, "b"]]); }, "Kék: alsó összeg. Szaggatott sárga: felső összeg. A valódi terület a kettő között van."],
    "integral:1": ["A görbe, az x-tengely, az a és a b közötti terület.", k => { const f = x => 1.2 + .8 * Math.sin(.9 * x) + .15 * x; k.ax(-.5, 6, -.6, 3.8, { g: 0 }).ar(f, 1, 5).f(f, "w").l(1, 0, 1, f(1), "k").l(5, 0, 5, f(5), "k").tk([[1, "a"], [5, "b"]]).t(3, .9, "~terület", "c", "k").t(5.5, f(5.5), "f", "n"); }, "A határozott integrál (ha f nem negatív): a görbe alatti terület a-tól b-ig."],
    "integral:2": ["Az x-tengely fölötti terület pozitív, az alatti negatív előjellel számít.", k => k.size(280, 166).ax(-.4, 6.8, -1.6, 1.9, { g: 0 }).ar(Math.sin, 0, P).ar(Math.sin, P, 2 * P, "B").f(Math.sin, "w").t(P / 2, .4, "~+", "c", "k").t(1.5 * P, -.55, "~−", "c", "b").tk([[2 * P, "2π"]]), "Amit az x-tengely alatt találsz, az mínusszal számít. Itt a kettő együtt 0."],
    "integral:3": ["Az x² + C görbék egymás fölött: ugyanolyan a meredekségük.", k => { k.ax(-3, 3, -1.4, 3.2, { g: 0 }); [-1, 0, 1].forEach((c, i) => k.f(x => .5 * sq(x) + c, i === 1 ? "k" : "w").l(.9, 1 + c - .727, 1.93, 1 + c + .73, "t").p(1.414, 1 + c, "", "", i === 1 ? "k" : "")); k.t(0, .45, "F", "c", "k").t(0, 1.6, "F + C", "c"); }, "Felfelé vagy lefelé tolva a meredekség nem változik, ezért kell a + C."],
    "integral:4": ["Az a-tól x-ig vett terület x-szel együtt nő.", k => { const f = x => 1.3 + .7 * Math.sin(.9 * x) + .1 * x; k.ax(-.5, 6.4, -.6, 3.6, { g: 0, n: ["t", "y"] }).ar(f, 1, 3.6).f(f, "w").l(3.6, 0, 3.6, f(3.6), "k").l(3.7, 1, 4.7, 1, "ka").tk([[1, "a"], [3.6, "x"]]).t(2.3, .7, "~I(x)", "c", "k").t(5.6, f(5.6), "f(t)", "n"); }, "Tolod az x-et jobbra, nő a terület. A növekedés üteme éppen f(x)."],
    "integral:5": ["A terület a és b között egyenlő a primitív függvény két értékének különbségével.", k => { k.size(280, 200); const f = x => .5 * x; k.ax(-.4, 5, -.5, 2.6, { g: 0, n: 0, b: [0, 0, 136, 150] }).ar(f, 2, 4).f(f, "w", 0).tk([[2, "2"], [4, "4"]]).t(4.2, 2.1, "f", "nw"); k.ax(-.4, 5, -.8, 5, { g: 0, n: 0, b: [146, 0, 280, 150] }).f(x => .25 * x * x, "w", 0).l(2, 1, 4.5, 1, "d").l(4, 4, 4.5, 4, "d").l(4.5, 1, 4.5, 4, "k").p(2, 1).p(4, 4).tk([[2, "2"], [4, "4"]]).t(4.1, 2.5, "3", "c", "k").t(3, 3.3, "F", "c"); k.raw(68, 176, "a terület", "middle", "k").raw(212, 176, "F(4) − F(2) = 3", "middle", "k"); }, "f(x) = x/2, F(x) = x²/4: a terület épp annyi, amennyit F emelkedik."],
    "integral:t3": ["Két görbe közötti terület a két metszéspont között.", k => { const f = x => 3.2 - .4 * sq(x - 3.2), g = x => .35 * x + .5; const D = .4, B = -2.56 + .35, C = .5 + .4 * 3.2 * 3.2 - 3.2, q = Math.sqrt(B * B - 4 * D * C), a = (-B - q) / (2 * D), b = (-B + q) / (2 * D); k.ax(-.6, 6, -.6, 3.9, { g: 0 }).ar(f, a, b, "K", g).f(f, "w").f(g, "b").p(a, g(a)).p(b, g(b)).l(a, g(a), a, 0, "d").l(b, g(b), b, 0, "d").tk([[a, "a"], [b, "b"]]).t(3.2, 3.2, "f", "n").t(5.6, g(5.6), "g", "s", "b"); }, "Fölső mínusz alsó: a két metszéspont között f − g integrálja."]
  });
})();

;

/* Kis ábrák 3: geometria, trigonometria, vektorok, koordináta-geometria, terület, térfogat. */
(function () {
  "use strict";
  const R = Math.PI / 180, mid = (a, b, t) => { t = t == null ? .5 : t; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  const pol = (o, r, d) => [o[0] + r * Math.cos(d * R), o[1] - r * Math.sin(d * R)];
  const L = (k, a, b, c) => k.l(a[0], a[1], b[0], b[1], c);
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const foot = (p, a, b) => { const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (dist(a, b) * dist(a, b)); return mid(a, b, t); };
  const V = (k, P, N, off) => { P.forEach((p, i) => k.p(p[0], p[1], N[i], off[i])); return k; };
  const T = [[52, 142], [236, 142], [96, 26]];                    // alapháromszög (A, B, C)
  const Tn = k => V(k, T, ["A", "B", "C"], ["w", "e", "n"]);
  const inter = (a, b, c, d) => { const D = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]), p = a[0] * b[1] - a[1] * b[0], q = c[0] * d[1] - c[1] * d[0]; return [(p * (c[0] - d[0]) - (a[0] - b[0]) * q) / D, (p * (c[1] - d[1]) - (a[1] - b[1]) * q) / D]; };
  // egyenlő szakaszok jele
  const tick = (k, a, b, n, c) => { const m = mid(a, b), d = dist(a, b), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; for (let i = 0; i < (n || 1); i++) { const s = (i - ((n || 1) - 1) / 2) * 5, x = m[0] + u[0] * s, y = m[1] + u[1] * s; k.l(x - u[1] * 6, y + u[0] * 6, x + u[1] * 6, y - u[0] * 6, c || "w"); } return k; };
  // alapkör-ellipszis: elöl folytonos, hátul szaggatott
  const disc = (k, x, y, rx, ry, c, full) => { if (full) return k.el(x, y, rx, ry, c); k.s += "<path" + k.cl("d") + ' d="M' + (x - rx) + " " + y + "A" + rx + " " + ry + " 0 0 1 " + (x + rx) + " " + y + '"/><path' + k.cl(c || "w") + ' d="M' + (x - rx) + " " + y + "A" + rx + " " + ry + " 0 0 0 " + (x + rx) + " " + y + '"/>'; return k; };

  window.KISABRA_ADD({
    "terelemek:1": ["Két párhuzamos egyenest metsző egyenes: az egyállású és a váltószögek egyenlők, a mellettük lévő kiegészíti 180 fokra.", k => { k.size(280, 160); const a = [98, 118], b = [170, 44]; k.l(16, 44, 264, 44).l(16, 118, 264, 118).l(66, 151, 204, 9, "b"); k.an(a, [260, 118], b, 24, "α").an(b, [260, 44], [204, 9], 24, "α").an(b, [16, 44], a, 24, "α").an(a, [16, 118], b, 16, "", "t").raw(76, 101, "180° − α", "end", "m"); }, "A párhuzamosoknál a sárga szögek mind egyenlők."],
    "terelemek:2": ["Pont és egyenes távolsága: a merőleges szakasz a legrövidebb.", k => k.size(280, 142).l(12, 112, 268, 112).l(130, 24, 60, 112, "d").l(130, 24, 214, 112, "d").l(130, 24, 130, 112, "k").ra([130, 112], [180, 112], [130, 24]).p(130, 24, "P", "w").raw(143, 78, "d", "start", "k").raw(256, 104, "e"), "Csak a merőleges számít: minden ferde út hosszabb."],
    "terelemek:3": ["Egyenes és sík hajlásszöge az egyenes és a merőleges vetülete között.", k => k.size(280, 160).g([[14, 146], [214, 146], [266, 92], [66, 92]], "tK").l(92, 124, 212, 20).l(92, 124, 196, 124, "b").l(196, 34, 196, 124, "d").ra([196, 124], [92, 124], [196, 34]).an([92, 124], [196, 124], [196, 34], 34, "α").p(92, 124).raw(150, 140, "vetület", "middle", "b").raw(212, 44, "egyenes", "start"), "Vetítsd le az egyenest a síkra, és az árnyékával bezárt szöget nézd."],
    "terelemek:4": ["Kocka két éle, amelyek nem metszik egymást és nem is párhuzamosak.", k => { k.size(280, 170); const s = 86, dx = 42, dy = -34, x = 76, y = 152; k.r(x, y - s, s, s, "w").l(x, y - s, x + dx, y - s + dy).l(x + s, y - s, x + s + dx, y - s + dy).l(x + s, y, x + s + dx, y + dy).l(x + dx, y - s + dy, x + s + dx, y - s + dy).l(x + s + dx, y - s + dy, x + s + dx, y + dy).l(x, y, x + dx, y + dy, "d").l(x + dx, y + dy, x + dx + s, y + dy, "d").l(x + dx, y + dy, x + dx, y - s + dy, "d"); k.l(x, y, x + s, y, "k").l(x + s + dx, y - s + dy, x + s + dx, y + dy, "b"); k.raw(x + s / 2, y + 16, "a", "middle", "k").raw(x + s + dx + 10, y - 60, "b", "start", "b"); }, "Sosem találkoznak, és nem is egy irányba mennek: kitérő egyenesek."],
    "terelemek:5": ["Egy d hosszú szakasz vetülete d szorozva az alfa koszinuszával.", k => k.size(280, 148).l(12, 118, 268, 118).l(60, 118, 212, 26).l(212, 26, 212, 118, "d").l(60, 118, 212, 118, "k").an([60, 118], [212, 118], [212, 26], 38, "α", "t").ra([212, 118], [60, 118], [212, 26]).raw(128, 62, "d", "middle").raw(140, 138, "d · cos α", "middle", "k").p(60, 118).p(212, 26), "Minél meredekebb a szakasz, annál rövidebb az árnyéka."],

    "ponthalmazok:0": ["Kör: minden pontja r távolságra van a középponttól.", k => { k.size(280, 156).c(140, 78, 66, "k"); [20, 130, 250].forEach(d => { const p = pol([140, 78], 66, d); k.l(140, 78, p[0], p[1], "t").p(p[0], p[1]); }); k.p(140, 78, "O", "se").raw(168, 60, "r").raw(130, 49, "r").raw(142, 122, "r", "start"); }, "Az O ponttól pontosan r távolságra."],
    "ponthalmazok:1": ["Szakaszfelező merőleges: minden pontja egyenlő távol van A-tól és B-től.", k => { k.size(280, 160); const A = [60, 116], B = [220, 116], Q = [140, 34]; k.l(60, 116, 220, 116).l(140, 6, 140, 154, "k").l(140, 34, 60, 116, "d").l(140, 34, 220, 116, "d").ra([140, 116], B, Q); tick(k, A, [140, 116]); tick(k, [140, 116], B); k.p(...A, "A", "w").p(...B, "B", "e").p(...Q, "P", "ne", "k"); }, "Bárhol állsz a sárga vonalon, A és B ugyanolyan messze van."],
    "ponthalmazok:2": ["Szögfelező: minden pontja egyenlő távol van a szög két szárától.", k => { k.size(280, 160); const O = [30, 118], a = [262, 118], b = pol(O, 190, 44), P = pol(O, 168, 22), F = foot(P, O, b), G = foot(P, O, a); L(k, O, a); L(k, O, b); L(k, O, pol(O, 236, 22), "k"); L(k, P, F, "b"); L(k, P, G, "b"); k.ra(F, O, P).ra(G, O, P).an(O, a, P, 34, "", "t").an(O, P, b, 40, "", "t").p(...P, "P", "ne", "k"); }, "A két kék szakasz mindig egyforma hosszú."],
    "ponthalmazok:3": ["Parabola: minden pontja egyenlő távol van a fókusztól és a vezéregyenestől.", k => { k.ax(-4, 4, -1.6, 3.83, { g: 0, n: 0 }).f(x => x * x / 4, "k").l(-4, -1, 4, -1, "w").p(0, 1, "F", "w").l(2.6, 1.69, 0, 1, "b").l(2.6, 1.69, 2.6, -1, "b").ra([2.6, -1], [4, -1], [2.6, 1]).p(2.6, 1.69, "P", "e", "k").t(-3.9, -1, "vezéregyenes", "se"); }, "A két kék szakasz egyenlő: ez a parabola titka."],
    "ponthalmazok:4": ["Az x² + y² ≤ 4 körlap és az y ≥ x félsík közös része: egy félkör.", k => k.ax(-4, 4, -2.71, 2.71).a(0, 0, 2, 45, 225, "K", 1).c(0, 0, 2, "w").f(x => x, "b").t(2.6, 2.2, "y = x", "e", "b").t(1.6, -1.6, "x^2 + y^2 = 4", "e"), "Mindkét feltétel egyszerre: a körlapnak az egyenes fölötti fele."],

    "egybevagosag:1": ["Egy háromszög eltolt képe: ugyanakkora, csak máshol van.", k => k.size(280, 146).g([[24, 120], [104, 120], [44, 62]], "w").g([[156, 86], [236, 86], [176, 28]], "kK").l(24, 120, 156, 86, "ta").l(104, 120, 236, 86, "ta").l(44, 62, 176, 28, "ta"), "Minden hossz és minden szög ugyanaz marad."],
    "egybevagosag:2": ["Tengelyes tükrözés: a t tengely a P és a képe közötti szakasz felezőmerőlegese.", k => { k.size(280, 150); k.g([[40, 116], [104, 104], [66, 40]], "w").g([[240, 116], [176, 104], [214, 40]], "kK").l(140, 6, 140, 144).l(66, 40, 214, 40, "d").ra([140, 40], [214, 40], [140, 100]); tick(k, [66, 40], [140, 40]); tick(k, [140, 40], [214, 40]); k.p(66, 40, "P", "n").p(214, 40, "P'", "n", "k").raw(150, 142, "t", "start"); }, "Ugyanolyan messze, a tengely túloldalán."],
    "egybevagosag:3": ["Forgatásnál a betűk körüljárása megmarad, tükrözésnél megfordul.", k => { k.size(280, 142); const F = (x, y, m, c, r) => { const p = [[0, 0], [0, -56], [m * 34, -56]].map(q => r ? [x - q[1] - 56, y + q[0] - 28] : [x + q[0], y + q[1]]); k.pl(p, c).pl(r ? [[p[0][0] + 28, y - 28], [p[0][0] + 28, y - 4]] : [[x, y - 28], [x + m * 24, y - 28]], c); }; F(22, 86, 1, "w"); F(120, 86, 1, "k", 1); F(250, 86, -1, "b"); k.raw(38, 120, "eredeti").raw(136, 120, "elforgatva", "middle", "k").raw(232, 120, "tükrözve", "middle", "b"); }, "Az elforgatott F papíron ráfordítható az eredetire, a tükrözött nem."],
    "egybevagosag:4": ["Az első három alapeset: három oldal; két oldal és a közbezárt szög; egy oldal és a két rajta fekvő szög.", k => { k.size(280, 128); [0, 1, 2].forEach(i => { const x = 6 + i * 94, A = [x, 88], B = [x + 80, 88], C = [x + 26, 22]; k.g([A, B, C], "w"); const e = (p, q, n) => { L(k, p, q, "k"); tick(k, p, q, n, "k"); }; if (i === 0) { e(A, B, 1); e(B, C, 2); e(A, C, 3); } if (i === 1) { e(A, B, 1); e(A, C, 2); k.an(A, B, C, 17); } if (i === 2) { e(A, B, 1); k.an(A, B, C, 17).an(B, A, C, 20).an(B, A, C, 24); } k.raw(x + 40, 116, ["3 oldal", "2 oldal + szög", "oldal + 2 szög"][i]); }); }, "Elég ennyi adatnak egyeznie, és az egész háromszög egyezik."],
    "egybevagosag:6": ["A deltoid tengelyesen, a paralelogramma középpontosan szimmetrikus.", k => { k.size(280, 156); k.g([[70, 14], [112, 52], [70, 120], [28, 52]], "w").l(70, 4, 70, 130, "kd"); k.g([[164, 110], [226, 110], [260, 28], [198, 28]], "w").l(164, 110, 260, 28, "t").l(226, 110, 198, 28, "t").p(212, 69, "", "", "k"); k.raw(70, 150, "tengelyes").raw(212, 150, "középpontos"); }, "Sárga: a tükörtengely, illetve a szimmetria-középpont."],

    "hasonlosag:0": ["Középpontos hasonlóság O-ból, kétszeres nagyítással.", k => { k.size(280, 164); const O = [18, 132], P = [[84, 132], [108, 90], [66, 84]], Q = P.map(p => [O[0] + 2 * (p[0] - O[0]), O[1] + 2 * (p[1] - O[1])]); Q.forEach(q => L(k, O, q, "d")); k.g(P, "w").g(Q, "kK").p(...O, "O", "s").p(P[0][0], P[0][1], "P", "s").p(Q[0][0], Q[0][1], "P'", "s", "k"); }, "λ = 2: minden pont kétszer olyan messze kerül O-tól."],
    "hasonlosag:3": ["Két hasonló háromszög: ugyanazok a szögek, kétszeres oldalak.", k => { const S = (x, m, c) => { const a = [x, 126], b = [x + 58 * m, 126], q = [x + 20 * m, 126 - 48 * m]; k.g([a, b, q], c).an(a, b, q, 14 + 3 * m).an(b, a, q, 14 + 3 * m, "", "b").sl(a, b, m === 1 ? "3" : "6", -14).sl(b, q, m === 1 ? "4" : "8", -12); }; k.size(280, 152); S(16, 1, "w"); S(126, 2.05, "w"); }, "Két szög egyezik, ezért hasonlók. Az oldalak aránya mindenhol 2."],
    "hasonlosag:4": ["Kétszeres nagyításnál a négyzetbe négy eredeti fér.", k => { k.size(280, 140).r(30, 62, 48, 48, "wK").r(148, 14, 48, 48, "wK").r(196, 14, 48, 48, "w").r(148, 62, 48, 48, "w").r(196, 62, 48, 48, "w").l(88, 86, 138, 86, "ka").raw(112, 76, "λ = 2", "middle", "k").raw(54, 132, "terület: 1").raw(196, 132, "terület: 4 = 2^2"); }, "A hossz 2-szeres, a terület 4-szeres, a térfogat 8-szoros."],
    "hasonlosag:5": ["Egy szög szárait párhuzamosok metszik: a szakaszok aránya a két száron egyenlő.", k => { k.size(280, 166); const O = [20, 140], u = 100, a = d => [O[0] + d, O[1]], b = d => pol(O, d * .92, 32); L(k, O, [268, 140]); L(k, O, pol(O, 246, 32)); [100, 200].forEach(d => L(k, a(d), b(d), "k")); k.sl(O, a(100), "2", -14).sl(a(100), a(200), "2", -14).sl(O, b(100), "3", 14).sl(b(100), b(200), "3", 14); }, "2 : 2 = 3 : 3. A párhuzamosok (sárga) arányosan osztják a két szárat."],
    "hasonlosag:6": ["A C-ből induló szögfelező a szemközti oldalt b : a arányban osztja.", k => { k.size(280, 170); const A = [30, 142], B = [250, 142], C = [96, 24], b = dist(A, C), a = dist(B, C), D = mid(A, B, b / (a + b)); k.g([A, B, C], "w"); L(k, C, D, "k"); k.an(C, A, D, 26, "", "t").an(C, D, B, 30, "", "t"); k.sl(A, C, "b", 14).sl(C, B, "a", 14); k.raw((A[0] + D[0]) / 2, 162, "p", "middle", "k").raw((D[0] + B[0]) / 2, 162, "q", "middle", "k").p(...D).p(...C, "C", "n"); }, "p : q = b : a. A hosszabb oldal felé hosszabb darab jut."],

    "haromszogek:0": ["Hegyesszögű, derékszögű és tompaszögű háromszög.", k => { k.size(280, 124); [[[8, 84], [84, 84], [50, 18]], [[104, 84], [172, 84], [104, 18]], [[190, 84], [240, 84], [274, 26]]].forEach((t, i) => { k.g(t, "w"); if (i === 1) k.ra(t[0], t[1], t[2], 12); if (i === 2) k.an(t[1], t[0], t[2], 13); if (i === 0) k.an(t[2], t[0], t[1], 16); k.raw([46, 138, 232][i], 112, ["hegyesszögű", "derékszögű", "tompaszögű"][i]); }); }, "A legnagyobb szög dönti el, melyik csoportba tartozik."],
    "haromszogek:1": ["A C csúcson át az AB-vel húzott párhuzamosnál a három szög egyenesszöget ad.", k => { k.size(280, 170); k.l(14, 26, 266, 26, "d").g(T, "w"); k.an(T[0], T[1], T[2], 24, "α").an(T[1], T[0], T[2], 28, "β", "b").an(T[2], [14, 26], T[0], 24, "α").an(T[2], [266, 26], T[1], 28, "β", "b").an(T[2], T[0], T[1], 18, "", "t").raw(108, 62, "γ"); }, "A felső egyenesnél α, γ és β egymás mellett: együtt 180°."],
    "haromszogek:2": ["Az oldalfelező merőlegesek metszéspontja a körülírt kör középpontja.", k => { k.size(280, 200); const A = [66, 142], B = [214, 142], C = [104, 30], ax = A[0], m = (p, q) => { const M = mid(p, q); return [M, [M[0] + (q[1] - p[1]), M[1] - (q[0] - p[0])]]; }, m1 = m(A, B), m2 = m(B, C), O = inter(m1[0], m1[1], m2[0], m2[1]); k.c(O[0], O[1], dist(O, A), "b").g([A, B, C], "w"); [[A, B], [B, C], [A, C]].forEach(e => { const M = mid(e[0], e[1]), d = dist(M, O) || 1, u = [(M[0] - O[0]) / d, (M[1] - O[1]) / d]; L(k, O, [M[0] + u[0] * 14, M[1] + u[1] * 14], "k"); k.ra(M, e[1], O, 8); }); k.p(...O, "O", "se", "k"); V(k, [A, B, C], ["A", "B", "C"], ["w", "e", "n"]); }, "Az O pont mindhárom csúcstól ugyanolyan messze van."],
    "haromszogek:3": ["A szögfelezők metszéspontja a beírt kör középpontja.", k => { k.size(280, 166); const a = dist(T[1], T[2]), b = dist(T[0], T[2]), c = dist(T[0], T[1]), p = a + b + c, I = [0, 1].map(i => (a * T[0][i] + b * T[1][i] + c * T[2][i]) / p), F = foot(I, T[0], T[1]); k.g(T, "w").c(I[0], I[1], dist(I, F), "b"); T.forEach(v => L(k, v, I, "k")); L(k, I, F, "d"); k.p(...I, "", "", "k").raw(I[0] + 8, I[1] + 26, "r", "start"); Tn(k); }, "A metszéspont mindhárom oldaltól ugyanolyan messze van."],
    "haromszogek:4": ["A három magasságvonal egy pontban metszi egymást.", k => { k.size(280, 166); k.g(T, "w"); const f = [foot(T[0], T[1], T[2]), foot(T[1], T[0], T[2]), foot(T[2], T[0], T[1])], M = inter(T[0], f[0], T[1], f[1]); T.forEach((v, i) => { L(k, v, f[i], "k"); k.ra(f[i], T[(i + 1) % 3], v, 9); }); k.p(...M, "", "", "k").raw(M[0] + 21, M[1] - 2, "M", "middle", "k"); Tn(k); }, "Minden magasság merőleges a szemközti oldalra."],
    "haromszogek:5": ["A súlyvonalak a súlypontban metszik egymást, amely 2 : 1 arányban osztja őket.", k => { k.size(280, 166); k.g(T, "w"); const S = [0, 1].map(i => (T[0][i] + T[1][i] + T[2][i]) / 3), F = mid(T[0], T[1]); L(k, T[0], mid(T[1], T[2]), "t"); L(k, T[1], mid(T[0], T[2]), "t"); L(k, T[2], F, "k"); tick(k, T[0], F); tick(k, F, T[1]); k.p(...S, "", "", "k").raw(S[0] + 12, S[1] - 14, "S", "middle", "k").p(...F).sl(T[2], S, "2", 12, "k").sl(S, F, "1", 12, "k"); Tn(k); }, "A csúcs felőli rész kétszer akkora, mint a másik."],
    "haromszogek:6": ["A középvonal két oldalfelező pontot köt össze, fele a harmadik oldalnak.", k => { k.size(280, 170); const P = mid(T[0], T[2]), Q = mid(T[1], T[2]); k.g(T, "w"); L(k, P, Q, "k"); tick(k, T[0], P); tick(k, P, T[2]); tick(k, T[1], Q, 2); tick(k, Q, T[2], 2); k.p(...P).p(...Q).sl(P, Q, "a/2", 12, "k").sl(T[0], T[1], "a", -16); }, "Párhuzamos az alappal, és fele olyan hosszú."],
    "haromszogek:7": ["Derékszögű háromszög oldalaira rajzolt négyzetek: a két kisebb területe együtt a nagy.", k => { k.size(280, 220); const u = 19, C = [96, 138], A = [96, 138 - 3 * u], B = [96 + 4 * u, 138]; k.g([[C[0], C[1]], [B[0], B[1]], [B[0], B[1] + 4 * u], [C[0], C[1] + 4 * u]], "wB").g([C, A, [C[0] - 3 * u, A[1]], [C[0] - 3 * u, C[1]]], "w").g([A, B, [B[0] + 3 * u, B[1] - 4 * u], [A[0] + 3 * u, A[1] - 4 * u]], "kK").ra(C, A, B, 9); k.raw(C[0] - 1.5 * u, C[1] - 24, "9").raw(C[0] + 2 * u, C[1] + 2 * u + 5, "16", "middle", "b").raw((A[0] + B[0] + 3 * u) / 2, (A[1] + B[1] - 4 * u) / 2 + 5, "25", "middle", "k"); }, "3² + 4² = 9 + 16 = 25 = 5²."],
    "haromszogek:8": ["Derékszögű háromszög átfogóhoz tartozó magassága p és q részre osztja az átfogót.", k => { k.size(280, 170); const A = [30, 136], B = [250, 136], p = 70, C = [100, 136 - Math.sqrt(70 * 150)], F = [100, 136]; k.g([A, B, C], "w"); L(k, C, F, "k"); k.ra(F, B, C).ra(C, A, B).sl(A, F, "p", -16).sl(F, B, "q", -16).raw(112, 98, "m", "start", "k").sl(A, C, "b", 14).sl(C, B, "a", 14); }, "m² = pq, b² = pc és a² = qc, ahol c = p + q."],

    "negyszog-sokszog:0": ["Trapéz, paralelogramma, deltoid, téglalap, rombusz és négyzet.", k => { k.size(280, 206); const S = [["trapéz", [[8, 54], [84, 54], [64, 12], [26, 12]]], ["paralelogramma", [[104, 54], [160, 54], [180, 12], [124, 12]]], ["deltoid", [[236, 4], [262, 24], [236, 62], [210, 24]]], ["téglalap", [[10, 160], [82, 160], [82, 116], [10, 116]]], ["rombusz", [[108, 138], [142, 112], [176, 138], [142, 164]]], ["négyzet", [[212, 162], [260, 162], [260, 114], [212, 114]]]]; S.forEach((s, i) => { k.g(s[1], i > 3 ? "kK" : "w").raw(46 + (i % 3) * 95, i < 3 ? 80 : 188, s[0]); }); }, "Sárga: minden oldaluk egyenlő."],
    "negyszog-sokszog:1": ["Ötszög egy csúcsából húzott átlók három háromszögre bontják.", k => { const P = [0, 1, 2, 3, 4].map(i => pol([140, 86], 72, 90 + i * 72)); k.size(280, 170).g(P, "w"); L(k, P[0], P[2], "k"); L(k, P[0], P[3], "k"); k.raw(98, 82, "1").raw(140, 112, "2").raw(182, 82, "3").p(...P[0], "", "", "k"); }, "3 háromszög, ezért 3 · 180° = 540° a belső szögek összege."],
    "negyszog-sokszog:2": ["Hatszög egyik csúcsából három átló indul.", k => { const P = [0, 1, 2, 3, 4, 5].map(i => pol([140, 84], 70, 60 + i * 60)); k.size(280, 168).g(P, "w"); [2, 3, 4].forEach(i => L(k, P[0], P[i], "k")); P.forEach((p, i) => k.p(...p, "", "", i ? "" : "k")); }, "n = 6: egy csúcsból 6 − 3 = 3 átló. Összesen 6 · 3 : 2 = 9."],
    "negyszog-sokszog:3": ["Szabályos hatszög, egy belső szöge 120 fok.", k => { const P = [0, 1, 2, 3, 4, 5].map(i => pol([140, 84], 70, i * 60)); k.size(280, 168).g(P, "w"); P.forEach((p, i) => { tick(k, p, P[(i + 1) % 6]); L(k, [140, 84], p, "t"); }); k.an(P[4], P[3], P[5], 22, "120°"); }, "Hat egyforma háromszögből áll: minden oldala és szöge egyenlő."],
    "negyszog-sokszog:4": ["Húrnégyszög a körben: a szemközti szögek összege 180 fok.", k => { const O = [140, 84], P = [205, 325, 40, 125].map(d => pol(O, 72, d)); k.size(280, 168).c(O[0], O[1], 72, "t").g(P, "w").an(P[0], P[1], P[3], 20, "α").an(P[2], P[1], P[3], 20, "γ"); P.forEach(p => k.p(...p)); }, "α + γ = 180°, és a másik két szemközti szögre is igaz."],
    "negyszog-sokszog:5": ["Érintőnégyszög: mind a négy oldala érinti a beírt kört.", k => { const O = [140, 86], r = 52, D = [100, 195, 275, 5], P = D.map((d, i) => { const e = D[(i + 1) % 4], h = (((e - d) % 360) + 360) % 360 / 2; return pol(O, r / Math.cos(h * R), d + h); }); k.size(280, 176).c(O[0], O[1], r, "t").g(P, "w"); L(k, P[0], P[3], "k"); L(k, P[1], P[2], "k"); k.sl(P[3], P[0], "c", -14, "k").sl(P[1], P[2], "a", 14, "k").sl(P[0], P[1], "d", -14).sl(P[2], P[3], "b", -14); D.forEach(d => k.p(...pol(O, r, d))); }, "a + c = b + d: a szemközti oldalak összege egyenlő."],

    "kor-geometria:0": ["A kör részei: sugár, átmérő, húr, érintő, körcikk és körszelet.", k => { const O = [140, 92]; k.size(280, 184).a(O[0], O[1], 68, 20, 70, "K", 1).c(O[0], O[1], 68, "w"); L(k, O, pol(O, 68, 20), "k"); L(k, O, pol(O, 68, 70), "k"); L(k, pol(O, 68, 180), O, "w"); const h1 = pol(O, 68, 215), h2 = pol(O, 68, 325); L(k, h1, h2, "b"); k.l(56, 24, 204, 24, "w"); k.p(...O).raw(204, 44, "körcikk", "start", "k").raw(140, 146, "húr", "middle", "b").raw(104, 84, "sugár").raw(56, 16, "érintő", "start").raw(228, 176, "körszelet", "middle", "m").l(196, 170, 158, 156, "ta"); }],
    "kor-geometria:1": ["Külső pontból két egyforma érintő húzható; az érintő merőleges a sugárra.", k => { const O = [92, 82], r = 54, P = [254, 82], h = Math.acos(r / (P[0] - O[0])) / R, E = pol(O, r, h), F = pol(O, r, -h); k.size(280, 164).c(O[0], O[1], r, "w"); L(k, P, E, "k"); L(k, P, F, "k"); L(k, O, E, "b"); L(k, O, F, "b"); L(k, O, P, "d"); k.ra(E, O, P).ra(F, O, P); tick(k, P, E, 1, "k"); tick(k, P, F, 1, "k"); k.p(...O, "O", "w").p(...P, "P", "s"); }, "A két sárga szakasz egyenlő, a sugárral mindkettő derékszöget zár be."],
    "kor-geometria:2": ["Egy radián: a sugárral egyenlő hosszú ívhez tartozó középponti szög.", k => { const O = [110, 132], r = 104; k.size(280, 160).a(O[0], O[1], r, 0, 90, "t"); L(k, O, [O[0] + r, O[1]], "w"); L(k, O, pol(O, r, 57.3), "w"); k.a(O[0], O[1], r, 0, 57.3, "k").an(O, [220, 132], pol(O, r, 57.3), 28, "", "t").raw(144, 123, "1 rad", "start").sl(O, [O[0] + r, O[1]], "r", -16).raw(214, 82, "r", "start", "k").sl(O, pol(O, r, 57.3), "r", 14); }, "Az ív pont olyan hosszú, mint a sugár: ez 1 radián, kb. 57,3°."],
    "kor-geometria:3": ["Hatvan fokos körcikk: a teljes kör hatoda.", k => { const O = [140, 80]; k.size(280, 160).a(O[0], O[1], 68, 0, 60, "K", 1).c(O[0], O[1], 68, "t"); L(k, O, pol(O, 68, 0)); L(k, O, pol(O, 68, 60)); k.a(O[0], O[1], 68, 0, 60, "k").an(O, pol(O, 68, 0), pol(O, 68, 60), 22, "60°", "t").raw(210, 48, "ív", "start", "k").sl(O, pol(O, 68, 0), "r", -15); }, "60° a 360° hatoda, ezért az ív is, a terület is hatodrésze a körének."],
    "kor-geometria:4": ["Ugyanazon az íven a kerületi szög 40, a középponti 80 fokos.", k => { const O = [140, 94], r = 70, A = pol(O, r, 230), B = pol(O, r, 310), C = pol(O, r, 105); k.size(280, 180).c(O[0], O[1], r, "t").a(O[0], O[1], r, 230, 310, "k"); L(k, C, A); L(k, C, B); L(k, O, A, "b"); L(k, O, B, "b"); k.an(C, A, B, 30, "40°").an(O, A, B, 17, "80°", "b"); V(k, [A, B, C], ["A", "B", "C"], ["sw", "se", "n"]); }, "A középponti szög (kék) mindig a kerületi (sárga) kétszerese."],
    "kor-geometria:5": ["Ugyanazt a húrt a körív három pontjából ugyanakkora szögben látni.", k => { const O = [140, 80], r = 70, A = pol(O, r, 215), B = pol(O, r, 325); k.size(280, 160).c(O[0], O[1], r, "t"); L(k, A, B); [60, 95, 132].forEach(d => { const P = pol(O, r, d); L(k, P, A, "w"); L(k, P, B, "w"); k.an(P, A, B, 20).p(...P); }); k.p(...A, "A", "w").p(...B, "B", "e"); }, "Mindhárom sárga szög egyforma, mert ugyanahhoz az ívhez tartoznak."],
    "kor-geometria:6": ["Látókör: két szimmetrikus körív, amelyek pontjaiból az AB szakasz alfa szögben látszik.", k => { const h = 26, r = 54, w = Math.sqrt(r * r - h * h), y = 92, A = [140 - w, y], B = [140 + w, y]; k.size(280, 184); const a = Math.asin(h / r) / R; k.a(140, y - h, r, -a, 180 + a, "k").a(140, y + h, r, a, -180 - a, "k"); L(k, A, B); [70, 125].forEach(d => { const P = pol([140, y - h], r, d); L(k, P, A, "t"); L(k, P, B, "t"); k.an(P, A, B, 16, "").p(...P); }); k.p(...A, "A", "w").p(...B, "B", "e").raw(136, 40, "", "middle"); }, "A két íven bárhol állsz, AB ugyanakkora szögben látszik."],
    "kor-geometria:7": ["Thalész-tétel: az átmérő végpontjait a kör bármely pontjával összekötve derékszög lesz.", k => { const O = [140, 118], r = 96, A = [44, 118], B = [236, 118]; k.size(280, 144).a(O[0], O[1], r, 0, 180, "t"); L(k, A, B); [60, 118].forEach((d, i) => { const P = pol(O, r, d); L(k, P, A, i ? "k" : "w"); L(k, P, B, i ? "k" : "w"); k.ra(P, A, B, 12).p(...P, "", "", i ? "k" : ""); }); k.p(...A, "A", "s").p(...B, "B", "s").p(...O, "O", "s"); }, "Bárhol van a pont a félkörön, a szög mindig 90°."],

    "vektorok:0": ["Két egyforma nyíl máshol: ugyanaz a vektor; a harmadik fordított irányú, az az ellentettje.", k => k.size(280, 130).l(20, 100, 90, 30, "ka").l(100, 112, 170, 42, "ka").l(254, 34, 184, 104, "ba").raw(48, 54, "a", "end", "k").raw(128, 66, "a", "end", "k").raw(236, 84, "−a", "start", "b"), "Mindegy, hol van: az irány és a hossz számít."],
    "vektorok:1": ["Az a és b összege a paralelogramma átlója, a különbsége a másik átló.", k => { const O = [24, 134], a = [150, 134], b = [82, 34], c = [208, 34]; k.size(280, 164); L(k, a, c, "d"); L(k, b, c, "d"); L(k, O, a, "wa"); L(k, O, b, "wa"); L(k, O, c, "ka"); L(k, b, a, "ba"); k.raw(88, 154, "a").raw(40, 80, "b").raw(136, 54, "a + b", "middle", "k").raw(150, 99, "a − b", "middle", "b"); }, "Az a + b az O-ból induló átló, az a − b a b végéből mutat az a végébe."],
    "vektorok:3": ["Az a(3; 2) vektor: három jobbra, kettő felfelé.", k => k.ax(-1, 6, -1, 3.75).l(0, 0, 3, 0, "b").l(3, 0, 3, 2, "b").l(0, 0, 3, 2, "ka").t(1.5, 0, "3", "s", "b").t(3, 1, "2", "e", "b").t(3, 2, "a(3; 2)", "ne", "k"), "Az első szám: mennyit jobbra. A második: mennyit fel."],
    "vektorok:4": ["A c vektor felbontva az a és a b irányába eső részekre.", k => { const O = [26, 134], a = [82, 0], b = [30, -62], p = [O[0] + 2 * a[0], O[1]], q = [O[0] + 1.5 * b[0], O[1] + 1.5 * b[1]], c = [p[0] + 1.5 * b[0], p[1] + 1.5 * b[1]]; k.size(280, 164); L(k, p, c, "d"); L(k, q, c, "d"); L(k, O, p, "ba"); L(k, O, q, "ba"); L(k, O, [O[0] + a[0], O[1]], "wa"); L(k, O, [O[0] + b[0], O[1] + b[1]], "wa"); L(k, O, c, "ka"); k.raw(68, 154, "a").raw(32, 98, "b", "end").raw(172, 154, "2a", "middle", "b").raw(58, 40, "1,5b", "end", "b").raw(196, 34, "c", "middle", "k"); }, "c = 2a + 1,5b: ennyi kell az a-ból és a b-ből."],
    "vektorok:5": ["A skaláris szorzat az a hossza szorozva a b a-ra eső vetületével.", k => { const O = [30, 124], a = [250, 124], b = [170, 28]; k.size(280, 156); L(k, b, [170, 124], "d"); L(k, O, a, "wa"); L(k, O, b, "wa"); L(k, O, [170, 124], "k"); k.ra([170, 124], O, b).an(O, a, b, 36, "γ", "t").raw(94, 66, "b").raw(232, 114, "a").raw(100, 146, "|b| · cos γ", "middle", "k"); }, "A sárga vetület és az a hosszának szorzata. Merőlegeseknél a vetület 0."],
    "vektorok:7": ["Az a(3; 1) vektor 90 fokos elforgatottja a (−1; 3) vektor.", k => k.size(280, 190).ax(-2.4, 4.6, -.75, 4).l(0, 0, 3, 1, "wa").l(0, 0, -1, 3, "ka").ra([0, 0], [3, 1], [-1, 3], 13).t(3, 1, "a(3; 1)", "ne").t(-1, 3, "a'(−1; 3)", "ne", "k"), "Cseréld meg a két számot, és az első elé tegyél mínuszt."],

    "szogfuggvenyek:0": ["Derékszögű háromszög az alfa szöggel: szemközti befogó, szomszédos befogó, átfogó.", k => { const A = [34, 130], B = [214, 130], C = [214, 24]; k.size(280, 164).g([A, B, C], "w"); L(k, B, C, "k"); L(k, A, B, "b"); k.an(A, B, C, 38, "α", "t").ra(B, A, C).raw(130, 152, "szomszédos", "middle", "b").raw(222, 82, "szem-", "start", "k").raw(222, 100, "közti", "start", "k").raw(104, 66, "átfogó"); }, "sin α = szemközti / átfogó, cos α = szomszédos / átfogó."],
    "szogfuggvenyek:2": ["Félbevágott négyzet és félbevágott szabályos háromszög a nevezetes szögekkel.", k => { k.size(280, 160).g([[16, 126], [106, 126], [106, 36]], "w").an([16, 126], [106, 126], [106, 36], 26).ra([106, 126], [16, 126], [106, 36]).raw(56, 117, "45°", "middle", "k").raw(61, 146, "1").raw(118, 86, "1").raw(48, 74, "√2"); k.g([[172, 126], [230, 126], [230, 26]], "w").an([172, 126], [230, 126], [230, 26], 20).an([230, 26], [172, 126], [230, 126], 30).ra([230, 126], [172, 126], [230, 26]).raw(206, 117, "60°", "middle", "k").raw(240, 40, "30°", "start", "k").raw(201, 146, "1").raw(248, 88, "√3").raw(188, 70, "2"); }, "Ha elfelejtesz egy értéket, ezt a két háromszöget rajzold fel."],
    "szogfuggvenyek:1": ["Az egységkörön az alfa és a 180 fok mínusz alfa szöghöz ugyanolyan magas pont tartozik.", k => { k.size(280, 164).ax(-1.75, 1.75, -.45, 1.6, { g: 0, n: 0 }).a(0, 0, 1.2, 0, 180, "w"); const c = 1.2 * Math.cos(40 * R), s = 1.2 * Math.sin(40 * R); k.l(0, 0, c, s).l(0, 0, -c, s).l(c, 0, c, s, "k").l(-c, 0, -c, s, "k").l(-c, s, c, s, "d").an([0, 0], [1, 0], [c, s], 26, "α", "t").p(c, s).p(-c, s).t(1.14, s / 2, "sin α", "e", "k").t(-1.14, s / 2, "sin α", "w", "k").t(-.55, 0, "180° − α", "s", "m"); }, "Ugyanaz a magasság, ezért sin(180° − α) = sin α. A cos előjele változik."],
    "szogfuggvenyek:3": ["Az egységkör pontjának első koordinátája a koszinusz, a második a szinusz.", k => { k.size(280, 184).ax(-2.1, 1.3, -1.1, 1.135, { g: 0, n: 0 }).c(0, 0, 1, "w"); const a = 130 * R, c = Math.cos(a), s = Math.sin(a); k.l(0, 0, c, s).l(0, 0, c, 0, "b").l(c, 0, c, s, "k").an([0, 0], [1, 0], [c, s], 18, "α", "t").p(c, s, "(cos α; sin α)", "nw").t(c / 2, 0, "cos α", "s", "b").t(-.94, s / 2, "sin α", "w", "k"); }, "Vízszintesen a koszinusz, függőlegesen a szinusz. Itt a koszinusz negatív."],
    "szogfuggvenyek:4": ["Négy negyed: az elsőben minden pozitív, a másodikban a szinusz, a harmadikban a tangens, a negyedikben a koszinusz.", k => { k.size(280, 164).c(140, 82, 70, "w").l(60, 82, 220, 82, "x").l(140, 4, 140, 160, "x"); [["I.", "mind", 168, 48], ["II.", "sin", 112, 48], ["III.", "tg", 112, 112], ["IV.", "cos", 168, 112]].forEach(t => k.raw(t[2], t[3], t[0], "middle", "m").raw(t[2], t[3] + 19, t[1], "middle", "k")); }, "Ez pozitív az egyes negyedekben, a többi negatív."],

    "sin-cos-tetel:1": ["Két oldal és a közbezárt szög ismert, a harmadik oldal a kérdés.", k => { const C = [36, 132], B = [236, 132], A = pol(C, 130, 52); k.size(280, 162).g([C, B, A], "w"); L(k, C, B, "k"); L(k, C, A, "k"); L(k, A, B, "d"); k.an(C, B, A, 30, "γ").sl(C, B, "a", -16, "k").sl(C, A, "b", 14, "k").sl(A, B, "c = ?", 22); }, "Sárga: amit tudsz. A c-t a koszinusztétel adja meg."],
    "sin-cos-tetel:0": ["Egy oldal és a szemközti szöge, meg még egy szög ismert.", k => { const A = [36, 132], B = [244, 132], C = [118, 26]; k.size(280, 162).g([A, B, C], "w"); L(k, B, C, "k"); k.an(A, B, C, 28, "α").an(B, A, C, 32, "β", "b"); L(k, A, C, "b"); k.sl(C, B, "a", 14, "k").sl(A, C, "b", 14, "b"); }, "Az oldal és a vele szemközti szög mindig egy színű: őket párosítsd."],
    "sin-cos-tetel:2": ["Ugyanazokkal az adatokkal két háromszög is rajzolható.", k => { const A = [30, 134], C = pol(A, 150, 38), r = 104, dy = 134 - C[1], w = Math.sqrt(r * r - dy * dy), B1 = [C[0] - w, 134], B2 = [C[0] + w, 134]; k.size(280, 164); k.l(16, 134, 268, 134, "t").a(C[0], C[1], r, 180 + Math.asin(dy / r) / R - 8, 360 - Math.asin(dy / r) / R + 8, "d"); L(k, A, C); L(k, C, B1, "b"); L(k, C, B2, "k"); k.an(A, B2, C, 32, "α", "t").sl(A, C, "b", 14).sl(C, B2, "a", 14, "k").raw((C[0] + B1[0]) / 2 - 8, 92, "a", "end", "b").p(...B1, "B_1", "s", "b").p(...B2, "B_2", "s", "k").p(...C, "C", "n"); }, "Az a oldal „belengve” két helyen is elérheti az alapot."],

    "koord-pont-egyenes:0": ["Az A és B távolsága egy derékszögű háromszög átfogója; F a felezőpont.", k => k.ax(-1, 6, -1, 3.75).l(1, 1, 5, 1, "b").l(5, 1, 5, 3, "b").l(1, 1, 5, 3, "k").p(1, 1, "A", "nw").p(5, 3, "B", "ne").p(3, 2, "F", "nw", "k").t(3, 1, "b_1 − a_1", "s", "b").t(5, 1.7, "b_2 − a_2", "w", "b"), "Pitagorasz-tétel a két különbségre. A felezőpont a koordináták átlaga."],
    "koord-pont-egyenes:1": ["A súlypont koordinátái a három csúcs koordinátáinak átlagai.", k => { const A = [0, 0], B = [6, 1], C = [3, 3.5], S = [3, 1.5]; k.ax(-1.2, 7, -.9, 4.67, { n: 0 }).g([A, B, C], "w").l(3, 3.5, 3, .5, "t").l(0, 0, 4.5, 2.25, "t").l(6, 1, 1.5, 1.75, "t").p(...A, "A", "nw").p(...B, "B", "ne").p(...C, "C", "ne").p(...S, "S", "ne", "k"); }, "Az S pont a három csúcs „átlaga”: külön az x-eké és külön az y-oké."],
    "koord-pont-egyenes:2": ["Az y = ½x + 1 egyenes: b = 1-ben metszi az y-tengelyt, meredeksége ½.", k => k.ax(-3, 5, -1.3, 4.13).f(x => .5 * x + 1, "k").p(0, 1, "b", "nw", "k").l(1, 1.5, 3, 1.5, "b").l(3, 1.5, 3, 2.5, "b").t(2, 1.5, "2", "s", "b").t(3, 2, "1", "e", "b").an([-2, 0], [2, 0], [0, 1], 34, "α", "t"), "m = függőleges : vízszintes = 1 : 2, és ez éppen tg α."],
    "koord-pont-egyenes:3": ["A normálvektor merőleges az egyenesre.", k => k.size(280, 180).ax(-2, 6, -1.4, 3.74).f(x => 3 - .5 * x, "w").l(2, 2, 2.75, 3.5, "ka").ra([2, 2], [4, 1], [2.75, 3.5]).p(2, 2, "P_0", "sw").t(2.75, 3.4, "n", "e", "k").t(-.9, 3.4, "e", "sw"), "Az n (sárga) merőleges az egyenesre. Itt n(1; 2), az egyenlet x + 2y = 6."],
    "koord-pont-egyenes:4": ["Az irányvektor párhuzamos az egyenessel, a normálvektor merőleges rá.", k => k.size(280, 180).ax(-2, 6, -1.4, 3.74).f(x => .5 * x + .5, "w").l(1, 1, 3, 2, "ba").l(1, 1, 1.75, -.5, "ka").ra([1, 1], [3, 2], [1.75, -.5]).p(1, 1, "P_0", "nw").t(2.2, 1.6, "v(2; 1)", "nw", "b").t(1.75, -.5, "n(1; −2)", "e", "k"), "Az irányvektorból cserével és egy előjelváltással lesz normálvektor."],
    "koord-pont-egyenes:5": ["Bal oldalon két párhuzamos, jobb oldalon két merőleges egyenes a meredekségekkel.", k => { k.size(280, 164); k.ax(-2, 2, -2, 2, { n: 0, b: [4, 4, 132, 132] }).f(x => .5 * x + .8, "k").f(x => .5 * x - .8, "k"); k.ax(-2, 2, -2, 2, { n: 0, b: [148, 4, 276, 132] }).f(x => 2 * x, "k", -1, 1).f(x => -.5 * x, "b").ra([0, 0], [1, 2], [-2, 1]); k.raw(68, 154, "m_1 = m_2").raw(212, 154, "2 · (−½) = −1"); }, "Párhuzamos: egyforma meredekség. Merőleges: a szorzatuk −1."],
    "koord-pont-egyenes:6": ["Két egyenes hajlásszöge a kisebbik szög.", k => k.ax(-3, 5, -1.7, 3.73, { n: 0 }).f(x => x - .5, "w").f(x => .2 * x + .8, "b").an([1.625, 1.125], [4, 1.6], [4, 3.5], 42, "φ").p(1.625, 1.125), "A metszéspontnál a kisebbik szöget kérdezik."],

    "koord-kor-parabola:0": ["Kör a (3; 2) középponttal és 2 sugárral.", k => k.size(280, 190).ax(-1.2, 7, -1, 4.57).c(3, 2, 2, "k").l(3, 2, 4.6, 3.2, "w").l(3, 2, 4.6, 2, "b").l(4.6, 2, 4.6, 3.2, "b").p(3, 2, "C(3; 2)", "sw").p(4.6, 3.2, "P(x; y)", "ne").t(3.7, 2.7, "r", "nw").t(3.9, 2, "x − 3", "s", "b"), "Pitagorasz-tétel C és P között: (x − 3)² + (y − 2)² = 4."],
    "koord-kor-parabola:2": ["Kör és három egyenes: szelő, érintő és elkerülő.", k => { k.size(292, 168).c(140, 88, 52, "w").l(40, 100, 240, 76, "k").l(40, 36, 240, 36, "b").l(40, 18, 240, 6, "t"); k.p(140, 36, "", "", "b"); const f = x => 100 - .12 * (x - 40), A = [], a = 1 + .0144, b = -280 - .24 * (104.8 - 88), c = 140 * 140 + (104.8 - 88) * (104.8 - 88) - 52 * 52, q = Math.sqrt(b * b - 4 * a * c); [(-b - q) / 2 / a, (-b + q) / 2 / a].forEach(x => k.p(x, f(x), "", "", "k")); k.raw(246, 80, "D > 0", "start", "k").raw(246, 41, "D = 0", "start", "b").raw(34, 23, "D < 0", "end", "m"); }, "Két közös pont, egy közös pont, vagy egy sem."],
    "koord-kor-parabola:3": ["A kör érintője merőleges a középpontból az érintési pontba mutató vektorra.", k => { const C = [2, 1.6], r = 1.7, a = 38 * R, E = [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)], u = [-Math.sin(a), Math.cos(a)]; k.size(280, 180).ax(-1.2, 6, -.9, 3.73, { g: 0 }).c(C[0], C[1], r, "w").l(E[0] - 3 * u[0], E[1] - 3 * u[1], E[0] + 1.6 * u[0], E[1] + 1.6 * u[1], "k").l(C[0], C[1], E[0], E[1], "ba").ra(E, C, [E[0] - u[0], E[1] - u[1]]).p(...C, "C", "w").p(...E, "P_0", "e"); }, "A sugár irányú (kék) vektor az érintő normálvektora."],
    "koord-kor-parabola:4": ["Két kör helyzetei: kívül vannak, érintik egymást, metszik egymást.", k => { k.size(280, 82); [[22, 70], [126, 159], [217, 239]].forEach(([a, b], i) => { k.c(a, 28, 18, "w").c(b, 28, 15, "w").l(a, 28, b, 28, "k").p(a, 28).p(b, 28); k.raw((a + b) / 2, 72, ["nincs", "1 közös", "2 közös"][i]); }); }, "Hasonlítsd össze a középpontok távolságát (sárga) a két sugár összegével."],
    "koord-kor-parabola:5": ["Parabola az F(0; p/2) fókusszal és az y = −p/2 vezéregyenessel.", k => k.ax(-4, 4, -1.7, 3.73, { g: 0 }).f(x => x * x / 4, "k").l(-4, -1, 4, -1, "w").p(0, 1, "F(0; p/2)", "e").t(-3.9, -1, "y = −p/2", "se").l(-.35, 0, -.35, 1, "ba").l(-.35, 0, -.35, -1, "ba").t(-.4, .5, "p/2", "w", "b").t(-.4, -.5, "p/2", "w", "b"), "A csúcs félúton van a fókusz és a vezéregyenes között."],

    "terulet:0": ["Háromszög a alappal és a hozzá tartozó magassággal: egy téglalap fele.", k => k.size(280, 154).r(40, 22, 200, 96, "d").g([[40, 118], [240, 118], [108, 22]], "wK").l(108, 22, 108, 118, "k").ra([108, 118], [240, 118], [108, 22]).raw(140, 142, "a").raw(118, 84, "m_a", "start", "k"), "A háromszög éppen a fele a téglalapnak."],
    "terulet:1": ["A paralelogramma átdarabolva téglalap; a trapézból kettő együtt paralelogramma.", k => { k.size(280, 148); k.g([[12, 96], [92, 96], [124, 26], [44, 26]], "w").g([[12, 96], [44, 96], [44, 26]], "kK").g([[92, 96], [124, 96], [124, 26]], "kd").l(44, 26, 44, 96, "k").raw(52, 116, "a").raw(56, 66, "m", "middle", "k"); k.g([[150, 96], [214, 96], [196, 26], [166, 26]], "kK").g([[214, 96], [196, 26], [260, 26], [244, 96]], "d").raw(182, 116, "a").raw(181, 20, "c").raw(212, 140, "trapéz", "middle", "m").raw(68, 140, "paralelogramma", "middle", "m"); }, "Átrakod a sárga sarkot: téglalap lesz. Két trapéz együtt paralelogramma."],
    "terulet:2": ["Szabályos hatszög hat egyforma háromszögre bontva, egyik kiemelve.", k => { const O = [140, 84], P = [0, 1, 2, 3, 4, 5].map(i => pol(O, 72, i * 60)); k.size(280, 168).g([O, P[4], P[5]], "K").g(P, "w"); P.forEach(p => L(k, O, p, "t")); const F = mid(P[4], P[5]); L(k, O, F, "k"); k.ra(F, P[5], O, 9).raw(148, 122, "ϱ", "start", "k").raw(140, 164, "a"); }, "Egy háromszög területe a · ϱ : 2, ebből n darab van."],
    "terulet:3": ["Körszelet: a körcikkből levonjuk a háromszöget.", k => { const O = [140, 130], A = pol(O, 112, 40), B = pol(O, 112, 140); k.size(280, 150).a(O[0], O[1], 112, 40, 140, "K", 1).g([O, A, B], "wW").a(O[0], O[1], 112, 40, 140, "k"); k.an(O, A, B, 22, "α", "t").raw(140, 42, "körszelet", "middle", "k").raw(140, 84, "háromszög").raw(216, 104, "r", "start"); }, "Körszelet = körcikk − háromszög."],

    "terfogat:6": ["Poliéder (hasáb) és forgástest (henger) egymás mellett.", k => { k.size(280, 156); const x = 24, y = 118, w = 64, h = 70, dx = 28, dy = -20; k.r(x, y - h, w, h, "w").pl([[x, y - h], [x + dx, y - h + dy], [x + w + dx, y - h + dy], [x + w, y - h]], "w").pl([[x + w + dx, y - h + dy], [x + w + dx, y + dy], [x + w, y]], "w").pl([[x, y], [x + dx, y + dy], [x + w + dx, y + dy]], "d").l(x + dx, y + dy, x + dx, y - h + dy, "d"); disc(k, 212, 112, 38, 11, "w"); disc(k, 212, 34, 38, 11, "w", 1); k.l(174, 34, 174, 112).l(250, 34, 250, 112).l(212, 12, 212, 132, "kd"); k.raw(68, 148, "sokszöglapok").raw(212, 148, "forgástest", "middle", "k"); }],
    "terfogat:5": ["A kúp magassága, sugara és alkotója derékszögű háromszöget ad.", k => { k.size(280, 164); disc(k, 130, 130, 70, 18, "w"); k.l(60, 130, 130, 16).l(200, 130, 130, 16, "k").l(130, 16, 130, 130, "b").l(130, 130, 200, 130, "w").ra([130, 130], [200, 130], [130, 16]).raw(120, 90, "m", "end", "b").raw(164, 125, "r").raw(174, 70, "a (alkotó)", "start", "k"); }, "r² + m² = a²: ezt a háromszöget keresd meg minden kúpban."],
    "terfogat:0": ["A henger palástja kiterítve téglalap.", k => { k.size(280, 160); disc(k, 56, 126, 34, 10, "k"); disc(k, 56, 36, 34, 10, "w", 1); k.l(22, 36, 22, 126).l(90, 36, 90, 126).l(100, 82, 126, 82, "ta").r(134, 36, 136, 90, "wK").l(134, 126, 270, 126, "k").raw(202, 148, "2rπ", "middle", "k").raw(202, 86, "palást").raw(12, 86, "m", "middle"); }, "Az alja (sárga) pont olyan hosszú, mint az alapkör kerülete."],
    "terfogat:1": ["Azonos alapú és magasságú gúlából három fér a hasábba.", k => { k.size(280, 156); const x = 74, y = 128, w = 84, h = 84, dx = 40, dy = -26, A = [x, y], B = [x + w, y], C = [x + w + dx, y + dy], D = [x + dx, y + dy], S = [x + (w + dx) / 2, y - h + dy / 2]; k.g([A, B, S], "kK").g([B, C, S], "kK"); L(k, A, D, "d"); L(k, D, C, "d"); L(k, D, S, "d"); k.r(x, y - h, w, h, "t").pl([[x, y - h], [x + dx, y - h + dy], [x + w + dx, y - h + dy], [x + w, y - h]], "t").pl([[x + w + dx, y - h + dy], [x + w + dx, y + dy]], "t"); L(k, S, [S[0], y + dy / 2], "bd"); k.raw(222, 82, "⅓", "start", "k"); }, "Ugyanaz az alap és magasság: a gúla a hasáb harmada."],
    "terfogat:2": ["A gömb felszíne négy főkör területével egyenlő.", k => { k.size(280, 152); disc(k, 66, 72, 52, 14, "w"); k.c(66, 72, 52, "k").l(66, 72, 118, 72, "w").p(66, 72).raw(92, 66, "r").raw(134, 78, "="); [0, 1, 2, 3].forEach(i => k.c(178 + (i % 2) * 60, 42 + Math.floor(i / 2) * 60, 26, "kK")); k.raw(66, 146, "felszín").raw(208, 146, "4 · r^2π", "middle", "k"); }],
    "terfogat:3": ["Csonkagúla: a nagy gúla tetejéről levágott kis gúla után marad.", k => { k.size(280, 168); const S = [140, 10], A = [60, 142], B = [176, 142], C = [220, 112], D = [104, 112], q = p => mid(S, p, .5); k.l(140, 10, q(A)[0], q(A)[1], "d").l(140, 10, q(B)[0], q(B)[1], "d").l(140, 10, q(C)[0], q(C)[1], "d"); k.g([A, B, q(B), q(A)], "wK").g([B, C, q(C), q(B)], "wK").g([q(A), q(B), q(C), q(D)], "k"); L(k, A, D, "d"); L(k, D, C, "d"); L(k, D, q(D), "d"); k.raw(144, 72, "t", "middle", "k").raw(136, 134, "T").raw(214, 82, "m", "start"); L(k, [206, 112], [206, 62], "t"); }, "T az alaplap, t a fedőlap területe. A szaggatott csúcsot levágtuk."],
    "terfogat:4": ["Csonkakúp tengelymetszete: R, r, m és az a alkotó.", k => { k.size(280, 160); disc(k, 140, 126, 80, 18, "w"); disc(k, 140, 32, 42, 10, "w", 1); k.l(60, 126, 98, 32).l(220, 126, 182, 32, "k").l(140, 32, 140, 126, "b").l(140, 126, 220, 126).l(140, 32, 182, 32).l(182, 32, 182, 126, "d").ra([182, 126], [140, 126], [182, 32]).raw(168, 140, "R").raw(160, 17, "r").raw(130, 84, "m", "end", "b").raw(212, 78, "a", "start", "k"); }, "m² + (R − r)² = a²: így kapod meg az alkotót."]
  });
})();

;

/* Kis ábrák 4: statisztika, valószínűség. */
(function () {
  "use strict";
  const bars = (k, x0, w, gap, y, u, D, cl, lab) => { D.forEach((v, i) => { const x = x0 + i * (w + gap); k.r(x, y - v * u, w, v * u, cl && cl[i] || "w"); if (lab) k.raw(x + w / 2, y + 18, lab[i], "middle", "m"); }); return k; };
  const stack = (k, X, y, c) => { const n = {}; X.forEach((v, i) => { n[v] = (n[v] || 0) + 1; k.p(v, y - 10 - (n[v] - 1) * 13, "", "", c && c[i] || ""); }); return k; };
  // mérleg: ék a súlypontnál
  const wedge = (k, v, y, s) => { const x = k.X(v); k.s += '<path class="kf-kK kf-k kf-K" d="M' + x.toFixed(1) + " " + y + "l-11 20h22Z" + '"/>'; return s ? k.raw(x, y + 38, s, "middle", "k") : k; };

  window.KISABRA_ADD({
    "stat-abrazolas:0": ["Jegyek gyakorisága: 2-es kettő, 3-as három, 4-es négy, 5-ös egy.", k => { k.size(280, 160); [1, 2, 3, 4].forEach(v => k.l(30, 130 - v * 27, 270, 130 - v * 27, "r").raw(20, 135 - v * 27, String(v), "middle", "m")); k.l(30, 130, 270, 130, "x"); bars(k, 46, 38, 18, 130, 27, [2, 3, 4, 1], [, , "kK"], ["2-es", "3-as", "4-es", "5-ös"]); }, "10 jegyből 4 a négyes: a gyakoriság 4, a relatív gyakoriság 4/10 = 40%."],
    "stat-abrazolas:1": ["Osztályokba sorolt adatok: összeérő oszlopok 150 és 190 között.", k => { k.size(280, 156); k.l(20, 128, 268, 128, "x"); bars(k, 40, 50, 0, 128, 13, [3, 8, 6, 2], [, "kK"]); ["150", "160", "170", "180", "190"].forEach((s, i) => k.raw(40 + i * 50, 146, s, "middle", "m")); }, "Magasság cm-ben: minden adat pontosan egy osztályba esik."],
    "stat-abrazolas:2": ["Kör-, oszlop- és vonaldiagram.", k => { k.size(280, 126); k.a(48, 48, 38, 90, 234, "K", 1).c(48, 48, 38, "w"); k.l(48, 48, 48, 10).l(48, 48, 48 + 38 * Math.cos(234 * Math.PI / 180), 48 - 38 * Math.sin(234 * Math.PI / 180)).l(48, 48, 48 + 38 * Math.cos(330 * Math.PI / 180), 48 - 38 * Math.sin(330 * Math.PI / 180)); k.l(102, 86, 180, 86, "x"); bars(k, 108, 16, 8, 86, 1, [40, 66, 26], [, "kK"]); k.l(196, 86, 274, 86, "x").pl([[200, 70], [218, 50], [236, 58], [254, 28], [270, 18]], "k"); k.raw(48, 114, "arányok").raw(141, 114, "darabszám").raw(234, 114, "időbeli"); }, "Részarányhoz kör, összehasonlításhoz oszlop, változáshoz vonal."],
    "stat-abrazolas:3": ["Harminc pont közül véletlenszerűen kiválasztott hat.", k => { k.size(280, 112); const S = [3, 8, 12, 19, 21, 27]; for (let i = 0; i < 30; i++) k.c(32 + (i % 10) * 24, 22 + Math.floor(i / 10) * 32, 8, S.includes(i) ? "kK" : "w"); }, "Mindenki ugyanakkora eséllyel kerülhet a mintába (sárga)."],
    "stat-abrazolas:4": ["Ugyanaz a két adat nulláról induló és 95-ről induló tengellyel.", k => { k.size(280, 156); k.l(16, 110, 126, 110, "x").l(154, 110, 264, 110, "x"); bars(k, 34, 30, 16, 110, 1, [87, 90], [, "kK"], ["97", "100"]); bars(k, 172, 30, 16, 110, 1, [36, 90], [, "kK"], ["97", "100"]); k.raw(71, 150, "0-ról indul").raw(209, 150, "95-ről indul", "middle", "k"); }, "Ugyanaz a két szám, de jobb oldalon hatalmasnak tűnik a különbség."],

    "stat-mutatok:0": ["Az adatok pontjai mérlegen: az átlag a súlypont.", k => { k.size(280, 130).nl(0, 10, 62, []); stack(k, [2, 3, 3, 5, 9], 62); [2, 3, 5, 9].forEach(v => k.raw(k.X(v), 82, String(v), "middle", "m")); wedge(k, 4.4, 66, "átlag: 4,4"); }, "2, 3, 3, 5, 9: itt támasztva a „libikóka” egyensúlyban van."],
    "stat-mutatok:1": ["Hét rendezett adat, a negyedik a medián.", k => { k.size(280, 96); [2, 3, 3, 5, 6, 8, 9].forEach((v, i) => k.r(18 + i * 35, 22, 32, 36, i === 3 ? "kK" : "w", String(v))); k.raw(68, 82, "3 adat", "middle", "m").raw(139, 82, "medián", "middle", "k").raw(210, 82, "3 adat", "middle", "m"); }, "Előbb rendezd sorba, aztán keresd a középsőt."],
    "stat-mutatok:2": ["Pontdiagram: a 4-es fordul elő legtöbbször.", k => { k.size(280, 112).nl(0, 7, 76, [1, 2, 3, 4, 5, 6]); stack(k, [1, 2, 2, 3, 4, 4, 4, 4, 5, 6, 6], 76, [, , , , "k", "k", "k", "k"]); }, "A legmagasabb oszlop a módusz: itt 4."],
    "stat-mutatok:7": ["Egy kiugró adat jobbra húzza az átlagot, a medián a helyén marad.", k => { k.size(280, 134).nl(0, 20, 58, []); stack(k, [2, 3, 4, 5, 19], 58, [, , , , "b"]); const y = 58; k.l(4, 24, 4, 74, "w").l(6.6, 24, 6.6, 74, "k").raw(k.X(4) - 6, 92, "medián: 4", "middle").raw(k.X(6.6) + 34, 92, "átlag: 6,6", "middle", "k").raw(k.X(19), 38, "kiugró", "middle", "b"); }, "Egyetlen nagy szám elhúzza az átlagot, a mediánt nem."],
    "stat-mutatok:3": ["A legkisebb adat 2, a legnagyobb 9, a terjedelem 7.", k => { k.size(280, 110).nl(0, 10, 66, [2, 9]); stack(k, [2, 3, 3, 5, 6, 9], 66); k.l(2, 22, 9, 22, "ka").l(9, 22, 2, 22, "ka").raw(k.X(5.5), 15, "9 − 2 = 7", "middle", "k"); }],
    "stat-mutatok:4": ["Két adatsor azonos átlaggal: az egyik szűken, a másik szélesen szóródik.", k => { k.size(280, 150).nl(0, 10, 44, []); stack(k, [4, 5, 5, 5, 6], 44, ["k", "k", "k", "k", "k"]); k.raw(k.X(10), 34, "kicsi", "end", "k"); k.nl(0, 10, 116, []); stack(k, [1, 3, 5, 7, 9], 116, ["b", "b", "b", "b", "b"]); k.raw(k.X(10), 84, "nagy", "end", "b"); k.l(5, 4, 5, 124, "d").raw(k.X(5), 144, "átlag", "middle", "m"); }, "Ugyanaz az átlag, de más a szórás: milyen messze vannak tőle az adatok."],
    "stat-mutatok:6": ["Minden adat távolsága az átlagtól vízszintes szakaszként.", k => { k.size(280, 142); const X = [2, 4, 6, 8]; k.nl(0, 10, 112, [2, 4, 6, 8]); X.forEach((v, i) => { const y = 18 + i * 22; k.l(v, y, 5, y, "k").p(v, y).raw(k.X(v < 5 ? v : v) + (v < 5 ? -12 : 12), y + 5, String(Math.abs(v - 5)), "middle", "k"); }); k.l(5, 6, 5, 112, "d"); }, "A sárga távolságok átlaga: (3 + 1 + 1 + 3) : 4 = 2."],
    "stat-mutatok:5": ["Két érték különböző súllyal: a 3 egyszeres, az 5 háromszoros súlyú, az átlag 4,5.", k => { k.size(280, 142).nl(2, 6, 74, []); const a = k.X(3), b = k.X(5); wedge(k, 4.5, 76, "4,5"); k.X = x => x; k.r(a - 14, 46, 28, 28, "w", "1").r(b - 14, 18, 28, 56, "w").r(b - 42, 46, 28, 28, "w").raw(b, 50, "3").raw(a, 96, "3-as", "middle", "m").raw(b + 6, 96, "5-ös", "middle", "m"); }, "A 3-asnak 1, az 5-ösnek 3 a súlya: az átlag 4,5, közelebb az 5-höz."],
    "stat-mutatok:8": ["Két osztály eredményei: az egyik átlaga nagyobb, de a szórása is.", k => { k.size(280, 146); k.nl(0, 10, 50, []); stack(k, [5, 6, 6, 6, 7], 50); k.l(6, 8, 6, 58, "k").raw(k.X(0) + 4, 30, "A", "start"); k.nl(0, 10, 118, []); stack(k, [2, 5, 8, 10, 10], 118); k.l(7, 76, 7, 126, "k").raw(k.X(0) + 4, 98, "B", "start"); }, "B átlaga (7) nagyobb, mint A-é (6), de A sokkal egyenletesebb."],

    "valoszinuseg:0": ["A kockadobás hat kimenetele, köztük a páros számok eseménye.", k => { k.size(280, 142).r(10, 10, 260, 122, "w").el(140, 92, 108, 30, "kK"); [1, 3, 5].forEach((v, i) => k.raw(70 + i * 70, 45, String(v))); [2, 4, 6].forEach((v, i) => k.raw(70 + i * 70, 97, String(v))); k.raw(252, 32, "Ω"); }, "Ω az összes kimenetel, a sárga rész a „párosat dobok” esemény."],
    "valoszinuseg:1": ["Összeg, szorzat és komplementer esemény Venn-diagramon.", k => { k.size(280, 116); const V = (x, w) => { const h = Math.sqrt(27 * 27 - 144).toFixed(1), T = x + " " + (42 - h), B = x + " " + (42 + +h); if (w === "u") k.c(x - 12, 42, 27, "K").c(x + 12, 42, 27, "K"); if (w === "m") k.s += '<path class="kf-K" d="M' + T + "A27 27 0 0 1 " + B + "A27 27 0 0 1 " + T + 'Z"/>'; k.c(x - 12, 42, 27, "w").c(x + 12, 42, 27, "w"); }; V(46, "u"); V(140, "m"); k.r(194, 8, 80, 68, "wK").c(234, 42, 24, "wW").raw(234, 47, "A").raw(46, 98, "A + B").raw(140, 98, "AB").raw(234, 98, "nem A"); }],
    "valoszinuseg:3": ["Az A és a nem A valószínűsége együtt 1.", k => k.size(280, 98).r(14, 30, 88, 36, "kK", "P(A)").r(102, 30, 164, 36, "w", "1 − P(A)").raw(14, 88, "0", "start", "m").raw(266, 88, "1", "end", "m").raw(58, 20, "A", "middle", "k").raw(184, 20, "nem A"), "Az egész sáv 1: ha tudod az egyiket, megvan a másik is."],
    "valoszinuseg:4": ["A relatív gyakoriság ingadozik, majd rásimul a valószínűségre.", k => { k.size(280, 160).ax(0, 10, -.08, 1, { g: 0, n: ["dobások", ""] }); const f = x => .4 + .5 * Math.exp(-.45 * x) * Math.cos(3.1 * x) + .02 * Math.sin(9 * x) * Math.exp(-.1 * x); k.f(f, "w", .15, 10).f(() => .4, "k").t(9.8, .4, "P(A)", "nw", "k"); }, "Kevés dobásnál ugrál, sok dobásnál már a valószínűség közelében marad."],
    "valoszinuseg:2": ["Hat egyforma eset közül kettő kedvező.", k => { k.size(280, 104); [1, 2, 3, 4, 5, 6].forEach((v, i) => k.r(16 + i * 42, 14, 36, 36, v > 4 ? "kK" : "w", String(v))); k.raw(140, 84, "P = 2/6 = 1/3", "middle", "k"); }, "Legalább 5-öst dobni: 2 jó eset a 6 egyforma esélyűből."],
    "valoszinuseg:6": ["Egységnégyzet: P(A) = 0,5 és P(B) = 0,4; a közös téglalap területe 0,2.", k => k.size(298, 164).r(70, 14, 140, 120, "w").r(70, 14, 70, 120, "K").r(70, 86, 140, 48, "B").r(70, 86, 70, 48, "kK", "0,2").raw(105, 154, "P(A) = 0,5", "middle", "k").raw(218, 114, "P(B) = 0,4", "start", "b"), "Függetlenek: a közös rész területe épp a két oldal szorzata."],
    "valoszinuseg:7": ["Feltételes valószínűség: csak a B kört nézzük, és azon belül a közös részt.", k => { const h = Math.sqrt(54 * 54 - 28 * 28).toFixed(1), T = "140 " + (68 - h), B = "140 " + (68 + +h); k.size(280, 136).c(112, 68, 54, "t").c(168, 68, 54, "wB"); k.s += '<path class="kf-kK kf-K" d="M' + T + "A54 54 0 0 1 " + B + "A54 54 0 0 1 " + T + 'Z"/>'; k.c(168, 68, 54, "b").raw(84, 73, "A", "middle", "m").raw(140, 73, "AB", "middle", "k").raw(196, 73, "B", "middle", "b"); }, "Már tudjuk, hogy B bekövetkezett: P(A | B) = a sárga rész / az egész B kör."],
    "valoszinuseg:5": ["Céltábla: a kis kör területe osztva a nagyéval.", k => k.size(280, 156).c(140, 78, 70, "w").c(140, 78, 35, "kK").l(140, 78, 210, 78, "t").p(140, 78).raw(192, 72, "2r").raw(140, 102, "talált", "middle", "k"), "Feleakkora sugarú kör: r²π : 4r²π = 1/4 az esély."],
    "valoszinuseg:8": ["Az értékek a számegyenesen a valószínűségükkel, mint súlyokkal: a várható érték a súlypont.", k => { k.size(280, 150).nl(-3, 11, 84, []); [[-2, .75], [10, .25]].forEach(([v, p]) => { const x = k.X(v); k.r(x - 14, 84 - p * 80, 28, p * 80, "w").raw(x, 104, v < 0 ? "−2 Ft" : "10 Ft", "middle", "m").raw(x, 84 - p * 80 - 8, p === .75 ? "¾" : "¼"); }); wedge(k, 1, 86, "1 Ft"); }, "¾ eséllyel −2 Ft, ¼ eséllyel 10 Ft: hosszú távon játékonként 1 Ft."],

    "eloszlasok:2": ["Kétszeri dobás fája: mindkét ágon p a siker és 1 − p a kudarc.", k => { k.size(280, 170); const n = (x, y, s, c) => k.c(x, y, 13, c || "w").raw(x, y + 5, s); k.l(34, 85, 116, 45, "k").l(34, 85, 116, 125).l(116, 45, 206, 22, "k").l(116, 45, 206, 66).l(116, 125, 206, 104, "k").l(116, 125, 206, 148); k.p(34, 85); [[116, 45, "S", "kKO"], [116, 125, "K", "wW"], [206, 22, "S", "kKO"], [206, 66, "K", "wW"], [206, 104, "S", "kKO"], [206, 148, "K", "wW"]].forEach(a => { n(...a); }); k.raw(66, 56, "p", "middle", "k").raw(58, 124, "1 − p").raw(228, 27, "2 siker", "start").raw(228, 71, "1", "start", "k").raw(228, 109, "1", "start", "k").raw(228, 153, "0", "start"); }, "Az 1 siker két úton jöhet ki: ezért kell a szorzó az elejére."],
    "eloszlasok:0": ["Négy pénzfeldobás fejeinek eloszlása: 1, 4, 6, 4, 1 tizenhatod.", k => { k.size(280, 162); k.l(20, 134, 264, 134, "x"); bars(k, 36, 32, 12, 134, 17, [1, 4, 6, 4, 1], [, , "kK"], ["0", "1", "2", "3", "4"]); [1, 4, 6, 4, 1].forEach((v, i) => k.raw(52 + i * 44, 126 - v * 17, v + "/16", "middle", i === 2 ? "k" : "")); }, "4 dobásból k fej: középen a legvalószínűbb."],
    "eloszlasok:1": ["Urna öt sárga és hét üres golyóval; kihúzunk hármat visszatevés nélkül.", k => { k.size(280, 142); k.pl([[24, 14], [24, 128], [150, 128], [150, 14]], "w"); const y = [1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0]; for (let i = 0; i < 12; i++) k.c(42 + (i % 4) * 30, 110 - Math.floor(i / 4) * 30, 12, y[i] ? "kK" : "w"); k.l(160, 70, 192, 70, "ta"); ["kK", "kK", "w"].forEach((c, i) => k.c(210 + i * 28, 70, 12, c)); k.raw(225, 104, "2 sárga, 1 másik"); }, "Amit kihúztál, nem teszed vissza, ezért minden húzás után változik az esély."]
  });
})();

;
/* Kis ábrák 5: témák, amelyeknek egyik fogalma mellett sincs saját rajz – a téma elején és az „Ezt tanulod meg” csempéjén látszanak. */
(function () {
  "use strict";
  const pow2 = x => Math.pow(2, x);
  window.KISABRA_ADD({
    "oszthatosag:t2": ["A 3456 számjegyei egymás mellett; az utolsó kettő, az 56 kiemelve. A számjegyek összege 18.", k => { k.size(280, 140).raw(140, 26, "3 + 4 + 5 + 6 = 18", "middle", "m"); ["3", "4", "5", "6"].forEach((s, i) => k.r(50 + i * 46, 42, 42, 46, i > 1 ? "kK" : "w", s)); k.raw(186, 112, "56 = 4 · 14", "middle", "k"); }, "3456: a két utolsó jegy miatt osztható 4-gyel, a számjegyek összege miatt 9-cel."],
    "logaritmus:t2": ["A 2 az x-ediken függvény grafikonja; a 10 értéket körülbelül 3,32-nél veszi fel.", k => k.size(280, 170).ax(-.9, 4.6, -1.8, 12.4, { g: 0 }).l(0, 10, 3.32, 10, "td").l(3.32, 0, 3.32, 10, "td").f(pow2, "w").p(3.32, 10, "", "", "k").tk([[3.32, "3,32"]], [10]).t(1.75, 3.6, "2^x", "nw"), "log₂ 10 = lg 10 : lg 2 ≈ 3,32"],
    "egyenlet-alapok:t3": ["Két sáv: az egyik x hosszú, a másik x és még 6; a kettő együtt 20.", k => k.size(280, 132).raw(34, 36, "Anna", "middle", "m").r(66, 14, 84, 34, "kK", "x").raw(34, 84, "Béla", "middle", "m").r(66, 62, 84, 34, "kK", "x").r(150, 62, 72, 34, "w", "6").raw(140, 122, "x + (x + 6) = 20", "middle"), "Bélának 6-tal több van, ketten 20-at gyűjtöttek: x = 7."],
    "linearis:t2": ["Az y = 2 egyenes és három egyenes az origón át: kettő metszi, a vízszintes nem.", k => k.size(280, 160).ax(-1.2, 4.6, -.8, 3.2, {}).f(() => 2, "b").f(x => 2 * x, "w").f(x => x, "w").f(() => 0, "k").p(1, 2, "", "", "k").p(2, 2, "", "", "k").t(1.35, 2.75, "p = 2", "e").t(2.75, 2.75, "p = 1", "e").t(3.3, 0, "p = 0", "n", "k"), "px = 2: ha p = 0, nincs metszéspont, tehát nincs megoldás sem."],
    "linearis:t3": ["Lépcsős elrendezés: az első sorban x, y és z, a másodikban y és z, a harmadikban csak z.", k => { k.size(280, 144); [["x", "y", "z"], ["", "y", "z"], ["", "", "z"]].forEach((r, j) => r.forEach((s, i) => { if (s) k.r(68 + i * 50, 12 + j * 42, 44, 36, j === 2 ? "kK" : "w", s); })); }, "Soronként eggyel kevesebb ismeretlen marad; a legalsóból indulsz visszafelé."],
    "masodfoku:t2": ["Az x négyzet mínusz 5x plusz 6 parabolája a 2-nél és a 3-nál metszi a tengelyt.", k => k.size(280, 160).ax(-.7, 6.2, -1.6, 6.9, { g: 0 }).f(x => x * x - 5 * x + 6, "w").p(2, 0, "", "", "k").p(3, 0, "", "", "k").tk([2, 3], [6]).t(4.7, 4.1, "2 + 3 = 5", "se", "k").t(4.7, 2.6, "2 · 3 = 6", "se", "k"), "x² − 5x + 6 = 0: az összeg 5, a szorzat 6."],
    "fuggveny-jellemzes:t3": ["A téglalap területe az egyik oldal függvényében: lefelé nyíló parabola, a csúcsa 5-nél van, az értéke ott 25.", k => k.size(280, 170).ax(-1.6, 11.6, -5, 31, { g: 0, n: ["x", "T"] }).l(0, 25, 5, 25, "td").l(5, 0, 5, 25, "td").f(x => x * (10 - x), "w", 0, 10).p(5, 25, "", "", "k").tk([5, 10], [25]), "20 egység kerület: T = x(10 − x), a legnagyobb a négyzeté."],
    "vegtelen-sor:t1": ["Pattogó labda pályája: minden pattanás alacsonyabb az előzőnél.", k => { k.size(280, 136).l(8, 112, 272, 112, "t"); let x = 22, h = 88, P = []; for (let i = 0; i <= 12; i++) P.push([x - 12 + i, 112 - h * (1 - (i / 12) * (i / 12))]); k.pl(P, "w"); const n = ["0,6", "0,36", ""]; for (let j = 0; j < 7; j++) { h *= .6; const w = 74 * Math.sqrt(h / 52.8), Q = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; Q.push([x + w * i / 24, 112 - h * (1 - u * u)]); } k.pl(Q, j < 1 ? "k" : "w"); if (n[j]) k.raw(x + w / 2, 112 - h - 8, n[j], "middle", j < 1 ? "k" : "m"); x += w; } k.raw(26, 24, "1", "start", "m"); }, "Minden pattanás az előző 0,6-szerese: 1; 0,6; 0,36; …"],
    "penzugy:t3": ["Két sáv az egyéves kamatról egymillió forint után: évi 6 százaléknál 60 000, havi fél százaléknál 61 678 forint.", k => k.size(280, 132).raw(14, 24, "évi 6%", "start").r(14, 32, 180, 22, "w").raw(204, 48, "60 000 Ft", "start", "m").raw(14, 84, "havi 0,5%", "start", "k").r(14, 92, 185, 22, "kK").raw(208, 108, "61 678 Ft", "start", "k"), "1 000 000 Ft kamata egy év alatt: a havi tőkésítés többet hoz."],
    "fuggvenyvizsgalat:t3": ["Négyzet alakú lap, a négy sarkából x oldalú kis négyzeteket vágunk ki.", k => { k.size(280, 164).r(74, 16, 132, 132, "w"); [[74, 16], [184, 16], [74, 126], [184, 126]].forEach(p => k.r(p[0], p[1], 22, 22, "kK")); k.r(96, 38, 88, 88, "td").raw(85, 32, "x", "middle", "k").raw(140, 87, "12 − 2x").raw(222, 87, "12", "start", "m"); }, "V(x) = x(12 − 2x)², a legnagyobb x = 2-nél."],
    "egybevagosag:t1": ["A P pont és képei: tükrözés az x tengelyre, az origóra és 90 fokos forgatás.", k => k.size(280, 190).ax(-4.9, 4.9, -3.1, 3.6, {}).l(0, 0, 3, 2, "td").l(0, 0, -2, 3, "td").p(3, 2, "P(3; 2)", "n", "k").p(3, -2, "(3; −2)", "s").p(-3, -2, "(−3; −2)", "s").p(-2, 3, "(−2; 3)", "sw"), "x tengely: (3; −2), origó: (−3; −2), +90°: (−2; 3)."],
    "szogfuggvenyek:t3": ["Két egymás melletti szög, alfa és béta; együtt az alfa plusz béta szöget adják.", k => { k.size(280, 160); const V = [40, 136], R = 200, q = a => [V[0] + R * Math.cos(a * Math.PI / 180), V[1] - R * Math.sin(a * Math.PI / 180)], A = q(0), B = q(25), C = q(52); C[0] = V[0] + (C[0] - V[0]) * .8; C[1] = V[1] + (C[1] - V[1]) * .8; k.l(V[0], V[1], A[0], A[1]).l(V[0], V[1], B[0], B[1]).l(V[0], V[1], C[0], C[1]).an(V, A, B, 64, "α").an(V, B, C, 64, "β", "b"); }, "sin(α + β) nem sin α + sin β: külön képlet kell hozzá."],
    "koord-pont-egyenes:t3": ["Háromszög a koordináta-rendszerben: A(1; 1), B(6; 1), C(3; 4), a C-ből húzott magassággal.", k => k.size(280, 180).ax(-.6, 7.6, -.6, 5, {}).g([[1, 1], [6, 1], [3, 4]], "w").l(3, 4, 3, 1, "k").ra([3, 1], [6, 1], [3, 4]).p(1, 1, "A(1; 1)", "s").p(6, 1, "B(6; 1)", "s").p(3, 4, "C(3; 4)", "n"), "Alap: 5, magasság: 3, a terület 7,5."],
    "stat-abrazolas:t2": ["Sodrófa-diagram: legkisebb érték 2, alsó negyed 4, medián 5, felső negyed 8, legnagyobb 11.", k => { k.size(280, 132).nl(0, 12, 92, [2, 4, 5, 8, 11]); const X = k.X; k.l(2, 48, 4, 48).l(8, 48, 11, 48).l(2, 38, 2, 58).l(11, 38, 11, 58).r(X(4), 28, X(8) - X(4), 40, "wK").l(5, 28, 5, 68, "k").raw(X(5), 18, "medián", "middle", "k"); }, "A dobozban az adatok középső fele van."],
    "eloszlasok:t2": ["Három húzás tíz golyóból: visszatevéssel mindig 10 közül, visszatevés nélkül 10, 9, majd 8 közül.", k => { k.size(280, 136); [["10", "10", "10", "visszateszed"], ["10", "9", "8", "nem teszed vissza"]].forEach((r, j) => { for (let i = 0; i < 3; i++) k.r(14 + i * 40, 18 + j * 60, 36, 36, j ? "kK" : "w", r[i]); k.raw(144, 41 + j * 60, r[3], "start", j ? "k" : ""); }); }, "Visszatevéssel binomiális, anélkül hipergeometrikus."]
  });
})();

;

window.MTABLES = {"kombinatorika": [{"t": "Melyik képletet használd?", "intro": "Két kérdés dönt: <strong>számít-e a sorrend</strong>, és <strong>ismétlődhet-e</strong> egy elem. Kérdezd meg magadtól: ha két elemet felcserélek, új eset lesz-e?", "head": ["Neve", "Számít a sorrend?", "Ismétlődhet?", "Darabszám", "Tipikus példa"], "rows": [["Ismétlés nélküli permutáció<small>mind az $n$ különböző elem</small>", "+", "-", "$n!$", "5 ember sorba állítása: $5!=120$"], ["Ismétléses permutáció<small>mind az $n$ elem, de vannak egyformák</small>", "+ az egyformák cseréje nem új eset", "+ egyforma elemek vannak", "$\\dfrac{n!}{k_1!\\,k_2!\\cdots k_r!}$", "az AABBB betűk sorrendjei: $\\dfrac{5!}{2!\\,3!}=10$"], ["Ismétlés nélküli variáció<small>$k$ elem az $n$-ből</small>", "+", "-", "$\\dfrac{n!}{(n-k)!}$", "10 futóból az 1–2–3. hely: $10\\cdot9\\cdot8=720$"], ["Ismétléses variáció<small>$k$ elem az $n$-ből</small>", "+", "+", "$n^k$", "4 jegyű PIN-kód: $10^4=10\\,000$"], ["Ismétlés nélküli kombináció<small>$k$ elem az $n$-ből</small>", "-", "-", "$\\dbinom nk$", "5 lottószám a 90-ből: $\\dbinom{90}{5}$"]], "tip": "A permutáció „mindenki sorba áll”, a variáció „néhányan kapnak különböző helyet”, a kombináció „néhányat csak kiválasztunk”."}, {"t": "Kulcsszavak a feladat szövegében", "head": ["Ha ezt olvasod", "Ezt jelenti"], "rows": [["sorba rendez, rangsor, sorrend, különböző tisztségek (elnök, titkár), szám jegyei", "a sorrend <strong>számít</strong>"], ["kiválaszt, csoport, bizottság, csapat, kézben lévő lapok, részhalmaz", "a sorrend <strong>nem számít</strong>"], ["visszatevéssel, többször is választható, egy jegy többször is szerepelhet", "lehet <strong>ismétlés</strong>"], ["„és”, „majd”: egymás utáni döntések", "a lehetőségek számát <strong>összeszorozzuk</strong>"], ["„vagy”: egymást kizáró esetek", "az esetek számát <strong>összeadjuk</strong>"], ["„legalább egy”", "összes eset − azok, ahol egy sincs (komplementer)"]]}], "valoszinuseg": [{"t": "Mikor adunk össze, mikor szorzunk?", "intro": "A lecke jelölésével $A+B$: „$A$ vagy $B$” (legalább az egyik), $AB$: „$A$ és $B$” (mindkettő).", "head": ["Mit keresel?", "Mikor használható?", "Szabály"], "rows": [["$A$ vagy $B$", "kizáró események (nem következhetnek be egyszerre)", "$P(A+B)=P(A)+P(B)$"], ["$A$ vagy $B$", "mindig", "$P(A+B)=P(A)+P(B)-P(AB)$"], ["$A$ és $B$", "független események", "$P(AB)=P(A)\\cdot P(B)$"], ["$A$ és $B$", "mindig", "$P(AB)=P(A)\\cdot P(B\\mid A)$"], ["$A$ nem következik be", "mindig", "$P(\\overline A)=1-P(A)$"], ["legalább egy bekövetkezik", "mindig", "$1-P(\\text{egyik sem})$"]], "tip": "A kizáró és a független nem ugyanaz: két pozitív valószínűségű kizáró esemény sosem független, hiszen ha az egyik bekövetkezik, a másik biztosan nem."}, {"t": "Melyik modell illik a feladathoz?", "head": ["Modell", "Mikor?", "Hogyan számolsz?"], "rows": [["Klasszikus", "véges sok, egyformán valószínű kimenetel (kocka, érme, kártya, sorsolás)", "kedvező esetek száma osztva az összes esetek számával"], ["Geometriai", "a kimenetel egy szakasz, terület vagy térfogat egy pontja, „véletlenszerűen” választva", "kedvező hossz (terület) osztva a teljes hosszal (területtel)"], ["Visszatevéses húzás", "a húzások függetlenek, a valószínűség nem változik", "binomiális eloszlás (Nevezetes eloszlások lecke)"], ["Visszatevés nélküli húzás", "minden húzás után kevesebb golyó marad", "kombinációkkal: hipergeometriai eloszlás"]]}], "eloszlasok": [{"t": "Binomiális vagy hipergeometriai?", "intro": "A kérdés mindig ugyanaz: $n$ próbából (húzásból) hány lesz „jó”. Az dönt, hogy <strong>visszatesszük-e</strong> a kihúzott elemet.", "head": ["", "Binomiális", "Hipergeometriai"], "rows": [["Mikor?", "visszatevéssel húzunk, vagy ugyanazt a kísérletet függetlenül ismételjük", "visszatevés nélkül húzunk egy véges sokaságból"], ["Mi változik húzásonként?", "semmi: a „jó” valószínűsége mindig $p$", "a „jó” valószínűsége húzásról húzásra változik"], ["Adatok", "$n$ próba, $p$ valószínűség", "$N$ elem, közte $K$ jó, $n$ húzás"], ["Várható érték", "$np$", "$n\\cdot\\dfrac KN$"], ["Példa", "10-szer dobunk kockával, hány hatos lesz", "20 alkatrészből 4 hibás, 5-öt kiveszünk, hány hibás lesz köztük"]], "tip": "A két várható érték ugyanaz, ha $p=\\dfrac KN$; a különbség a szórásban és a pontos valószínűségekben van."}], "szamtani-mertani": [{"t": "Számtani és mértani sorozat egymás mellett", "head": ["", "Számtani sorozat", "Mértani sorozat"], "rows": [["Szomszédos tagok", "a különbségük állandó: $d$", "a hányadosuk állandó: $q$ (és egyik tag sem 0)"], ["Hogyan kapod a következőt?", "hozzáadsz $d$-t", "megszorzod $q$-val"], ["Középső tag", "a két szomszéd számtani közepe", "abszolút értéke a két szomszéd mértani közepe"], ["Növekvő, ha…", "$d>0$", "$a_1>0$ és $q>1$, vagy $a_1<0$ és $0<q<1$"], ["Nem monoton, ha…", "soha (ha $d=0$, állandó)", "$q<0$ (váltakozó előjelű)"], ["A pontjai a grafikonon", "egy egyenesen vannak", "egy exponenciális görbén vannak ($q>0$ esetén)"], ["Tipikus feladat", "egyenletesen növő mennyiség: ülések soronként, havi egyenlő megtakarítás", "százalékos változás: kamatos kamat, szaporodás, értékcsökkenés"]]}], "transzformaciok": [{"t": "Mit csinál a grafikonnal?", "intro": "Az $f$ grafikonjából indulunk ki; $c>0$ szám.", "head": ["Ha ezt írod", "A grafikon ezt csinálja", "Példa"], "rows": [["$f(x)+c$", "$c$-vel <strong>felfelé</strong> tolódik ($f(x)-c$: lefelé)", "$x^2+3$"], ["$f(x+c)$", "$c$-vel <strong>balra</strong> tolódik ($f(x-c)$: jobbra)", "$(x+2)^2$: a csúcs a $-2$-ben"], ["$c\\cdot f(x)$", "függőlegesen $c$-szeresére nyúlik ($0<c<1$: összenyomódik)", "$2\\sin x$: az értékkészlet $[-2;2]$"], ["$f(c\\cdot x)$", "vízszintesen $\\frac1c$-szeresére húzódik össze", "$\\sin 2x$: a periódus $\\pi$"], ["$-f(x)$", "tükröződik az $x$ tengelyre", "$-x^2$: lefelé nyíló parabola"], ["$f(-x)$", "tükröződik az $y$ tengelyre", "$2^{-x}$: csökkenő exponenciális"], ["$|f(x)|$", "az $x$ tengely alatti része az $x$ tengelyre tükröződik (felülre kerül)", "$|x^2-4|$"]], "tip": "Ami az $x$ mellett, a függvény belsejében van, az vízszintesen hat, és „fordítva”: $+2$ balra visz. Ami kívül van, az függőlegesen hat, és „egyenesen”: $+3$ felfelé visz."}], "alapfuggvenyek": [{"t": "Az alapfüggvények tulajdonságai egy táblázatban", "head": ["Függvény", "Értelmezési tartomány", "Értékkészlet", "Monotonitás", "Paritás"], "rows": [["$x^2$", "$\\mathbb R$", "$[0;\\infty[$", "$]-\\infty;0]$-n csökken, $[0;\\infty[$-en nő", "páros"], ["$x^3$", "$\\mathbb R$", "$\\mathbb R$", "szigorúan nő", "páratlan"], ["$|x|$", "$\\mathbb R$", "$[0;\\infty[$", "$]-\\infty;0]$-n csökken, $[0;\\infty[$-en nő", "páros"], ["$\\sqrt x$", "$[0;\\infty[$", "$[0;\\infty[$", "szigorúan nő", "egyik sem"], ["$\\dfrac1x$", "$x\\ne0$", "$y\\ne0$", "$]-\\infty;0[$-n és $]0;\\infty[$-en külön-külön csökken", "páratlan"], ["$a^x$ ($a>1$)", "$\\mathbb R$", "$]0;\\infty[$", "szigorúan nő", "egyik sem"], ["$\\log_a x$ ($a>1$)", "$]0;\\infty[$", "$\\mathbb R$", "szigorúan nő", "egyik sem"], ["$\\sin x$", "$\\mathbb R$", "$[-1;1]$", "periodikus, periódusa $2\\pi$", "páratlan"], ["$\\cos x$", "$\\mathbb R$", "$[-1;1]$", "periodikus, periódusa $2\\pi$", "páros"], ["$\\mathrm{tg}\\,x$", "$x\\ne\\frac\\pi2+k\\pi$", "$\\mathbb R$", "periodikus, periódusa $\\pi$", "páratlan"]], "tip": "Ha $0<a<1$, az $a^x$ és a $\\log_a x$ szigorúan csökken; a többi tulajdonságuk ugyanaz. Az $\\dfrac1x$ nem csökkenő az egész értelmezési tartományán: $-1<1$, de $\\dfrac1{-1}<\\dfrac11$."}], "szogfuggvenyek": [{"t": "Nevezetes szögek szögfüggvényei", "head": ["$\\alpha$", "0°", "30°", "45°", "60°", "90°"], "rows": [["$\\sin\\alpha$", "$0$", "$\\dfrac12$", "$\\dfrac{\\sqrt2}2$", "$\\dfrac{\\sqrt3}2$", "$1$"], ["$\\cos\\alpha$", "$1$", "$\\dfrac{\\sqrt3}2$", "$\\dfrac{\\sqrt2}2$", "$\\dfrac12$", "$0$"], ["$\\mathrm{tg}\\,\\alpha$", "$0$", "$\\dfrac{\\sqrt3}3$", "$1$", "$\\sqrt3$", "nincs értelmezve"]], "tip": "A szinusz sora $\\dfrac{\\sqrt0}2,\\dfrac{\\sqrt1}2,\\dfrac{\\sqrt2}2,\\dfrac{\\sqrt3}2,\\dfrac{\\sqrt4}2$ – így könnyű megjegyezni; a koszinusz ugyanez visszafelé."}, {"t": "Előjelek a négy síknegyedben", "head": ["", "I. (0°–90°)", "II. (90°–180°)", "III. (180°–270°)", "IV. (270°–360°)"], "rows": [["$\\sin\\alpha$", "+", "+", "-", "-"], ["$\\cos\\alpha$", "+", "-", "-", "+"], ["$\\mathrm{tg}\\,\\alpha$", "+", "-", "+", "-"]], "sign": true, "tip": "A szinusz az egységkörön a pont $y$, a koszinusz az $x$ koordinátája: ahol az $y$ pozitív (felső félsík), ott a szinusz pozitív."}], "stat-mutatok": [{"t": "Melyik mutató mit mér?", "head": ["Mutató", "Mit mutat meg?", "Érzékeny a kiugró adatra?", "Mikor jó választás?"], "rows": [["Átlag", "az adatok „egyensúlyi pontja”", "+", "kiugró adat nélküli, nagyjából szimmetrikus adatoknál"], ["Medián", "a nagyság szerint rendezett adatok középső eleme", "-", "ha vannak kiugró adatok (pl. fizetések, lakásárak)"], ["Módusz", "a leggyakoribb érték", "-", "kategóriáknál (kedvenc szín, márka) és gyakorisági kérdésnél"], ["Terjedelem", "a legnagyobb és a legkisebb adat különbsége", "+ nagyon", "gyors, durva képhez a szóródásról"], ["Szórás", "mennyire térnek el az adatok az átlagtól (négyzetes közép)", "+", "az átlag mellé, a szóródás pontos mértékeként"], ["Átlagos abszolút eltérés", "az átlagtól való eltérések abszolút értékének átlaga", "+ kevésbé, mint a szórás", "szemléletes szóródásmérték"]], "tip": "Egy nagyon nagy adat az átlagot és a szórást elhúzza, a mediánt és a móduszt nem. Ha az átlag jóval nagyobb a mediánnál, valószínűleg van néhány kiugróan nagy adat."}], "masodfoku": [{"t": "Mit árul el a diszkrimináns?", "intro": "Az $ax^2+bx+c=0$ ($a\\ne0$) egyenletnél $D=b^2-4ac$.", "head": ["Diszkrimináns", "Valós megoldások", "A parabola és az $x$ tengely"], "rows": [["$D>0$", "két különböző", "két pontban metszi"], ["$D=0$", "egy (kettős gyök)", "érinti (a csúcs a tengelyen van)"], ["$D<0$", "nincs valós megoldás", "nem metszi"]]}, {"t": "Melyik megoldási mód a leggyorsabb?", "head": ["Az egyenlet alakja", "Megoldás"], "rows": [["$ax^2+bx=0$ (nincs konstans tag)", "kiemelés: $x(ax+b)=0$, egyik gyök mindig $0$"], ["$ax^2+c=0$ (nincs elsőfokú tag)", "rendezés és gyökvonás: $x^2=-\\frac ca$; csak akkor van megoldás, ha ez nem negatív"], ["szorzattá alakítható, pl. $(x-2)(x+5)=0$", "a szorzat akkor 0, ha valamelyik tényező 0"], ["$x^4$, $x^2$ szerepel benne, vagy ismétlődő kifejezés", "új ismeretlen bevezetése, pl. $y=x^2$"], ["egyik sem", "megoldóképlet"]]}], "egyenlotlensegek": [{"t": "Mikor fordul meg a relációjel?", "head": ["Ezt csinálod mindkét oldallal", "A relációjel"], "rows": [["hozzáadsz vagy kivonsz egy számot (kifejezést)", "+"], ["pozitív számmal szorzol vagy osztasz", "+"], ["negatív számmal szorzol vagy osztasz", "-"], ["ismeretlent tartalmazó kifejezéssel szorzol", "<strong>nem szabad</strong> – előbb vizsgáld a kifejezés előjelét (esetszétválasztás)"], ["két azonos alapú hatványról a kitevőkre térsz át, és az alap $a>1$", "+"], ["két azonos alapú hatványról a kitevőkre térsz át, és $0<a<1$", "-"], ["két azonos alapú logaritmusról az argumentumokra térsz át, és $a>1$", "+ a pozitív argumentumot (értelmezési tartomány) külön ellenőrizd"], ["két azonos alapú logaritmusról az argumentumokra térsz át, és $0<a<1$", "-"], ["négyzetre emelsz", "+ csak ha mindkét oldal nemnegatív"], ["mindkét oldal reciprokát veszed (azonos előjelű oldalak)", "-"]], "mark": true}], "haromszogek": [{"t": "A háromszög nevezetes pontjai", "head": ["Pont", "Mely vonalak metszéspontja?", "Ami különleges benne"], "rows": [["Súlypont", "a súlyvonalaké (csúcsot a szemközti oldal felezőpontjával összekötő szakaszok)", "a súlyvonalakat $2:1$ arányban osztja, a csúcstól mérve a hosszabb rész; mindig a háromszögön belül van"], ["Magasságpont", "a magasságvonalaké", "hegyesszögű háromszögben belül, derékszögűben a derékszögű csúcsban, tompaszögűben kívül van"], ["A körülírt kör középpontja", "az oldalfelező merőlegeseké", "mindhárom csúcstól egyenlő távol van; derékszögű háromszögben az átfogó felezőpontja (Thalész)"], ["A beírt kör középpontja", "a belső szögfelezőké", "mindhárom oldaltól egyenlő távol van; mindig belül van"]], "tip": "Szabályos háromszögben mind a négy pont egybeesik."}], "sin-cos-tetel": [{"t": "Melyik tételt használd?", "head": ["Ami adott", "Amit keresel", "Ezt használd"], "rows": [["derékszögű háromszög", "oldal vagy szög", "szögfüggvények, Pitagorasz-tétel"], ["két szög és egy oldal", "egy másik oldal", "szinusztétel (a harmadik szög: $180°$ − a másik kettő)"], ["két oldal és a közbezárt szög", "a harmadik oldal", "koszinusztétel"], ["három oldal", "egy szög", "koszinusztétel; érdemes a leghosszabb oldallal szemközti, legnagyobb szöggel kezdeni"], ["két oldal és az egyikkel szemközti szög", "a másikkal szemközti szög", "szinusztétel – vigyázz: 0, 1 vagy 2 megoldás lehet"]], "tip": "Ha szinusztétellel szöget számolsz, a $\\sin\\beta$ értékhez két szög is tartozhat ($\\beta$ és $180°-\\beta$). Ellenőrizd, hogy a szögösszeg $180°$ alatt marad-e, és hogy a nagyobb oldallal szemben van-e a nagyobb szög."}], "koord-pont-egyenes": [{"t": "Két egyenes kölcsönös helyzete", "intro": "$m$: meredekség, $\\mathbf n$: normálvektor, $\\mathbf v$: irányvektor.", "head": ["Helyzet", "Meredekséggel", "Normálvektorral"], "rows": [["párhuzamos (vagy egybeeső)", "$m_1=m_2$", "$\\mathbf n_1$ és $\\mathbf n_2$ egymás számszorosai"], ["merőleges", "$m_1\\cdot m_2=-1$", "$\\mathbf n_1\\cdot\\mathbf n_2=0$"], ["metsző", "$m_1\\ne m_2$", "a normálvektorok nem számszorosai egymásnak"]], "tip": "Függőleges egyenesnek nincs meredeksége, ezért ilyenkor a normálvektoros feltétel a biztos. A metszéspontot a két egyenlet egyenletrendszerként való megoldása adja."}, {"t": "Mi adott, és mit írj fel?", "head": ["Adott", "Az egyenes egyenlete"], "rows": [["egy pont és a normálvektor", "normálvektoros egyenlet"], ["egy pont és az irányvektor", "irányvektorból normálvektor: $\\mathbf v(v_1;v_2)$-ből $\\mathbf n(v_2;-v_1)$"], ["egy pont és a meredekség (vagy az irányszög)", "$y-y_0=m(x-x_0)$; a meredekség $m=\\mathrm{tg}\\,\\alpha$"], ["két pont", "a két pont különbségvektora irányvektor"], ["egy pont és egy vele párhuzamos egyenes", "a normálvektor ugyanaz"], ["egy pont és egy rá merőleges egyenes", "a másik egyenes normálvektora lesz az irányvektor"]]}], "fuggvenyvizsgalat": [{"t": "Mit árul el a derivált?", "head": ["Ha", "Akkor a függvény"], "rows": [["$f'(x)>0$ egy intervallumon", "ott szigorúan nő"], ["$f'(x)<0$ egy intervallumon", "ott szigorúan csökken"], ["$f'(x_0)=0$, és $f'$ előjele $+$-ból $-$-ba vált", "$x_0$-ban helyi maximuma van"], ["$f'(x_0)=0$, és $f'$ előjele $-$-ból $+$-ba vált", "$x_0$-ban helyi minimuma van"], ["$f'(x_0)=0$, de $f'$ nem vált előjelet", "nincs szélsőértéke (pl. $x^3$ a $0$-ban)"], ["$f''(x)>0$ egy intervallumon", "ott konvex"], ["$f''(x)<0$ egy intervallumon", "ott konkáv"], ["$f''$ előjelet vált $x_0$-ban", "$x_0$ inflexiós pont"]], "tip": "Az $f'(x_0)=0$ önmagában nem elég a szélsőértékhez – mindig nézd meg az előjelváltást (táblázattal vagy a második deriválttal)."}], "szamhalmazok": [{"t": "Melyik számhalmaz melyik műveletre zárt?", "intro": "Zárt egy műveletre: a halmaz két elemén elvégezve az eredmény is a halmazban marad (osztásnál 0-val nem osztunk).", "head": ["Halmaz", "Összeadás", "Kivonás", "Szorzás", "Osztás"], "rows": [["természetes számok, $\\mathbb N$", "+", "- pl. $2-5=-3$", "+", "- pl. $2:5=0{,}4$"], ["egész számok, $\\mathbb Z$", "+", "+", "+", "- pl. $2:5=0{,}4$"], ["racionális számok, $\\mathbb Q$", "+", "+", "+", "+"], ["valós számok, $\\mathbb R$", "+", "+", "+", "+"], ["irracionális számok", "- $\\sqrt2+(-\\sqrt2)=0$", "- $\\sqrt2-\\sqrt2=0$", "- $\\sqrt2\\cdot\\sqrt2=2$", "- $\\sqrt2:\\sqrt2=1$"]], "tip": "A „nem” mellett egy ellenpélda áll: egyetlen ellenpélda elég annak megmutatására, hogy a halmaz nem zárt."}], "bizonyitas": [{"t": "Melyik bizonyítási módot válaszd?", "head": ["Módszer", "Mikor érdemes?", "Hogyan indul?"], "rows": [["Direkt bizonyítás", "a feltételből lépésenként eljuthatsz az állításig", "„Tudjuk, hogy …, ebből következik, hogy …”"], ["Indirekt bizonyítás", "az állítás tagadása könnyebben kezelhető: „nincs”, „végtelen sok”, „irracionális”", "„Tegyük fel, hogy az állítás nem igaz” – és ellentmondásra jutunk"], ["Teljes indukció", "az állítás minden pozitív egész $n$-re szól", "igazoljuk $n=1$-re, majd megmutatjuk, hogy ha $n$-re igaz, akkor $n+1$-re is"], ["Skatulyaelv", "„biztosan van két olyan …”", "a dobozok és a tárgyak megkeresése: több tárgy, mint doboz"], ["Ellenpélda", "egy általános állítást kell cáfolni", "egyetlen esetet mutatunk, amelyre az állítás nem teljesül"]]}], "grafok": [{"t": "Gráfok: amit fejből kell tudni", "head": ["Kérdés", "Válasz"], "rows": [["Mennyi a fokszámok összege?", "az élek számának kétszerese – ezért a páratlan fokú csúcsok száma mindig páros"], ["Mikor van zárt Euler-vonal (minden élen pontosan egyszer, vissza a kezdőpontba)?", "ha a gráf összefüggő (az élek egy darabban vannak), és minden csúcs foka páros"], ["Mikor van nyitott Euler-vonal?", "ha összefüggő, és pontosan két páratlan fokú csúcs van – ezekben kezdődik és végződik"], ["Mi a fa?", "összefüggő, körmentes gráf; $n$ csúcsú fának $n-1$ éle van"], ["Hány éle van az $n$ csúcsú teljes gráfnak?", "$\\dbinom n2=\\dfrac{n(n-1)}2$"]]}], "oszthatosag": [{"t": "Oszthatósági szabályok", "head": ["Osztó", "Mikor osztható vele egy szám?", "Példa"], "rows": [["2, 5, 10", "ha az utolsó jegye osztható vele (2: páros; 5: 0 vagy 5; 10: 0)", "$1\\,235$ osztható 5-tel"], ["4, 25", "ha az utolsó két jegyéből álló szám osztható vele", "$1\\,316$: $16$ osztható 4-gyel"], ["8, 125", "ha az utolsó három jegyéből álló szám osztható vele", "$5\\,128$: $128$ osztható 8-cal"], ["3, 9", "ha a számjegyeinek összege osztható vele", "$4\\,518$: $4+5+1+8=18$, osztható 9-cel"], ["6", "ha 2-vel és 3-mal is osztható", "$4\\,518$ osztható 6-tal"], ["12, 15, 18 …", "bontsd két relatív prím osztóra: 12 = 3 · 4, 15 = 3 · 5, 18 = 2 · 9", "12-vel osztható, ha 3-mal és 4-gyel is"]], "tip": "A 12-nél nem jó a 2 · 6 felbontás: a 6 osztható 2-vel, így pl. a 18 osztható 2-vel és 6-tal is, mégsem osztható 12-vel."}]};

;

window.CONCEPT_PLUS = {
"halmazok": {
"Halmaz, elem": {
"m": "Egy halmazt kizárólag az elemei határoznak meg: a felsorolás sorrendje és az ismétlés nem számít, így $\\{1;2;3\\}=\\{3;1;2\\}=\\{1;1;2;3\\}$.",
"p": "„A magas emberek” nem halmaz, mert nem dönthető el egyértelműen, ki magas; „a 180 cm-nél magasabb emberek” viszont már halmaz.",
"j": [
"Egy halmaz eleme lehet halmaz is: $\\{\\{1\\};2\\}$-nek két eleme van, az $\\{1\\}$ halmaz és a $2$.",
"Az $\\in$ elemre vonatkozik, a $\\subseteq$ részhalmazra: $1\\in\\{1;2\\}$, de $\\{1\\}\\subseteq\\{1;2\\}$."
]
},
"Megadási módok": {
"m": "Végtelen halmazt nem lehet felsorolni, ezért tulajdonsággal adjuk meg. A $\\mid$ jelet így olvasd: „azok az …, amelyekre igaz, hogy …”.",
"p": "$\\{x\\in\\mathbb{Z}\\mid -2\\le x<2\\}=\\{-2;-1;0;1\\}$ – a $-2$ benne van, a $2$ nincs."
},
"Halmazok egyenlősége, részhalmaz": {
"m": "A $\\subseteq$ jel olyan, mint a $\\le$: az egyenlőséget is megengedi; a $\\subset$ olyan, mint a $<$. Két halmaz pontosan akkor egyenlő, ha kölcsönösen részhalmazai egymásnak ($A\\subseteq B$ és $B\\subseteq A$) – egyenlőséget gyakran így bizonyítunk.",
"p": "$\\{1;2\\}\\subset\\{1;2;3\\}$, de $\\{1;4\\}\\not\\subseteq\\{1;2;3\\}$, mert a $4$ kimarad.",
"j": [
"Miért részhalmaza $\\emptyset$ minden halmaznak? Mert nincs olyan eleme, amely ne lenne benne $B$-ben – a feltétel „üresen” teljesül.",
"Egy $n$ elemű halmaznak $2^n$ részhalmaza van: minden elemről külön eldöntöd, beleveszed-e."
]
},
"Véges és végtelen halmaz": {
"j": [
"Végtelen halmazok „méretét” a számosság hasonlítja össze – kiderül, hogy nem minden végtelen halmaz egyforma nagy."
],
"ref": "szamossag"
},
"Komplementer": {
"m": "A komplementer mindig „valamihez képest” értendő: ugyanannak a halmaznak más alaphalmazban más a komplementere.",
"p": "$A$ = a páros számok. Ha $H=\\{1;2;\\dots;10\\}$, akkor $\\overline A=\\{1;3;5;7;9\\}$; ha $H=\\mathbb{N}$, akkor $\\overline A$ az összes páratlan természetes szám.",
"j": [
"$\\overline{\\overline A}=A$, $\\ A\\cup\\overline A=H$, $\\ A\\cap\\overline A=\\emptyset$."
]
},
"Unió, metszet, különbség": {
"m": "Gondolj két átfedő körre: az unió a két kör együtt, a metszet a közös rész (a „lencse”), a különbség az egyik kör a lencse nélkül.",
"p": "$A=\\{1;2;3;4\\}$, $B=\\{3;4;5\\}$: $A\\cup B=\\{1;2;3;4;5\\}$, $A\\cap B=\\{3;4\\}$, $A\\setminus B=\\{1;2\\}$, $B\\setminus A=\\{5\\}$.",
"j": [
"Az unió és a metszet felcserélhető, a különbség nem: általában $A\\setminus B\\ne B\\setminus A$.",
"$A\\cap B\\subseteq A\\subseteq A\\cup B$ mindig igaz.",
"Disztributivitás: $A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)$, és ugyanez a két jelet felcserélve is."
]
},
"Ponthalmazok a koordináta-rendszerben": {
"p": "$\\{(x;y)\\mid y\\ge x \\text{ és } x\\le 2\\}$: az $y=x$ egyenes fölötti zárt félsík és az $x=2$ egyenestől balra eső zárt félsík közös része – egy végtelen „ék”.",
"j": [
"Próbapont: egy pont pontosan akkor eleme a halmaznak, ha a koordinátáit behelyettesítve a feltétel igaz – így gyorsan ellenőrizheted, jó oldalt satíroztál-e."
]
},
"de Morgan-azonosságok (emelt)": {
"m": "A komplementer „megfordítja” a műveletet: az unióból metszet, a metszetből unió lesz. Ugyanez a logikában: „nem igaz, hogy $A$ és $B$” ugyanaz, mint „nem $A$ vagy nem $B$”.",
"j": [
"Venn-diagramon ellenőrizheted: satírozd be külön a bal és a jobb oldalt – ugyanazt a tartományt kapod."
],
"ref": "logika"
},
"Logikai szita": {
"m": "Ha egyszerűen összeadod az elemszámokat, a metszetben lévő elemeket kétszer számolod – ezért egyszer le kell vonni őket. Három halmaznál a hármas metszet elemeit háromszor adtad hozzá és a páronkénti metszetekkel háromszor vontad le, így egyszer sem számoltad – ezért vissza kell adni.",
"j": [
"Ha az a kérdés, hány elem nincs egyik halmazban sem: $|H|-|A\\cup B|$."
]
}
},
"szamossag": {
"Kölcsönösen egyértelmű megfeleltetés (bijekció)": {
"m": "Nem kell megszámolni, elég párba állítani: ha egy teremben minden széken pontosan egy ember ül, és senki sem áll, akkor ugyanannyi ember van, mint szék – számolás nélkül is tudjuk.",
"j": [
"Végtelen halmaz lehet egyenlő számosságú egy valódi részhalmazával – véges halmaznál ez lehetetlen."
]
},
"Megszámlálhatóan végtelen halmaz – definíció": {
"j": [
"Megszámlálhatóan végtelen halmaz minden végtelen részhalmaza is megszámlálhatóan végtelen.",
"Két megszámlálható halmaz uniója is megszámlálható: felváltva veszed az elemeiket – így látszik, hogy $\\mathbb{Z}$ is az."
]
},
"Nem megszámlálhatóan végtelen": {
"m": "Cantor ötlete: tegyük fel, hogy a $]0;1[$ számai felsorolhatók. Írjuk egymás alá a tizedestört alakjukat, és készítsünk egy új számot, amelynek $n$-edik jegye eltér az $n$-edik szám $n$-edik jegyétől (pl. ha az a jegy $5$, írjunk $4$-et, különben $5$-öt). Ez a szám mindegyik listaelemtől különbözik legalább egy jegyben, mégis $]0;1[$-beli – tehát a lista nem lehetett teljes.",
"j": [
"Ez indirekt bizonyítás: a „van teljes lista” feltevésből jutunk ellentmondásra.",
"Mivel $\\mathbb{Q}$ megszámlálható, de $\\mathbb{R}$ nem, az irracionális számok „sokkal többen vannak”, mint a racionálisak."
]
}
},
"logika": {
"Állítás (kijelentés)": {
"m": "Kérdés, felszólítás vagy véleményt kifejező mondat nem állítás. Nyitott mondatból kétféleképp lesz állítás: ha a változó helyére konkrét értéket írunk ($5>3$ igaz), vagy ha kvantort teszünk elé („minden $x$-re $x>3$” hamis)."
},
"Tagadás (negáció)": {
"p": "„$x>3$” tagadása „$x\\le3$” – a határ (a $3$) a tagadásba kerül át.",
"j": [
"Kétszeres tagadás: $\\neg\\neg A$ ugyanaz, mint $A$."
]
},
"Konjunkció („és”)": {
"j": [
"„$2<x<5$” valójában konjunkció: $x>2$ és $x<5$; a megoldáshalmaz a két feltétel halmazának metszete."
]
},
"Diszjunkció (megengedő „vagy”)": {
"p": "„A $6$ osztható $2$-vel vagy $3$-mal” igaz – pedig mindkét tagja teljesül.",
"j": [
"„$x<1$ vagy $x>4$”: a két intervallum uniója (egyenlőtlenségek megoldásánál gyakori)."
]
},
"Kizáró vagy": {
"p": "„Levest vagy desszertet kérsz?” – a hétköznapi „vagy” sokszor kizáró; a matematikában ezt külön jelezzük: „vagy …, vagy …, de nem mindkettő”."
},
"Implikáció („ha … akkor …”)": {
"m": "Gondolj egy ígéretre: „Ha esik, viszem az esernyőt.” Csak akkor szegtem meg, ha esik, és nincs nálam esernyő. Ha nem esik, akármit csinálok, nem hazudtam – ezért hamis feltételnél az implikáció igaz.",
"j": [
"$A\\Rightarrow B$ egyenértékű a kontrapozíciójával, $\\neg B\\Rightarrow\\neg A$-val (ha nincs nálam esernyő, akkor nem esik). A megfordítás ($B\\Rightarrow A$) viszont nem egyenértékű vele!",
"$A\\Rightarrow B$ egyenértékű $\\neg A\\vee B$-vel."
]
},
"Ekvivalencia („akkor és csak akkor”)": {
"m": "Két irányú implikáció: $A\\Leftrightarrow B$ ugyanaz, mint $(A\\Rightarrow B)\\wedge(B\\Rightarrow A)$. Bizonyításnál ezért mindkét irányt külön kell igazolni.",
"p": "„Egy egész szám pontosan akkor páros, ha a négyzete páros” – mindkét irány igaz."
},
"Kvantorok": {
"p": "„Minden prím páratlan” tagadása: „van olyan prím, amelyik páros” – ez igaz (a $2$), tehát az eredeti állítás hamis.",
"j": [
"Egy „minden” állítás cáfolatához elég egyetlen ellenpélda; egy „van olyan” állítás igazolásához elég egyetlen példa.",
"A kvantorok sorrendje számít: „minden számhoz van nála nagyobb” igaz, „van olyan szám, amely mindegyiknél nagyobb” hamis."
]
}
},
"bizonyitas": {
"Definíció, tétel, bizonyítás": {
"j": [
"A definíciót nem bizonyítjuk (megállapodás), a tételt igen. „Definíció szerint” csak arra mondható, ami a definícióban áll."
]
},
"Megfordítás": {
"m": "A tétel és a megfordítása két külön állítás: az egyik igazságából semmi sem következik a másikra. Ha mindkettő igaz, egyetlen „akkor és csak akkor” tételként mondhatod ki.",
"p": "„Ha egy szám 4-re végződik, akkor páros” igaz; a megfordítása („ha egy szám páros, akkor 4-re végződik”) hamis – ellenpélda: $6$."
},
"Szükséges és elégséges feltétel (emelt)": {
"m": "Elégséges = „ennyi már elég hozzá”; szükséges = „enélkül biztosan nem megy”. Ha $6\\mid n$, akkor $3\\mid n$: a $6$-tal való oszthatóság elégséges a $3$-mal való oszthatósághoz, a $3$-mal való oszthatóság pedig szükséges a $6$-tal való oszthatósághoz (de nem elégséges: a $9$ osztható $3$-mal, $6$-tal nem).",
"j": [
"„Szükséges vagy elégséges feltétele-e $B$ az $A$-nak?” – írd fel mindkét irányú implikációt, és döntsd el, melyik igaz."
]
},
"Direkt bizonyítás": {
"p": "Két páratlan szám összege páros: $(2k+1)+(2m+1)=2(k+m+1)$."
},
"Indirekt bizonyítás": {
"m": "Akkor érdemes, ha az állítás „nem létezik”, „nem lehet”, „végtelen sok” típusú – ilyenkor a tagadása egy kézzelfogható feltevést ad, amellyel számolni lehet.",
"p": "$\\sqrt2$ irracionális: tegyük fel, hogy $\\sqrt2=\\frac pq$ egyszerűsíthetetlen tört. Ekkor $p^2=2q^2$, így $p$ páros, $p=2r$; ebből $q^2=2r^2$, tehát $q$ is páros – ellentmondás, hiszen a tört egyszerűsíthetetlen volt.",
"j": [
"Az első mondatot pontosan írd le: mit teszel fel (az állítás tagadását – kvantoros állításnál a tagadás szabályai szerint)."
]
},
"Skatulyaelv": {
"m": "A lényeg a skatulyák ügyes megválasztása: a „tárgyakat” és a „skatulyákat” a feladat ritkán mondja ki, neked kell kitalálni őket (maradékok, fokszámok, hónapok…).",
"p": "13 ember közül biztosan van kettő, aki ugyanabban a hónapban született (13 tárgy, 12 skatulya). Bármely 6 egész szám között van kettő, amelyek különbsége osztható 5-tel (5-féle maradék lehet).",
"j": [
"Az elv csak azt mondja ki, hogy létezik ilyen skatulya – azt nem, hogy melyik az."
]
},
"Teljes indukció": {
"m": "Dominóelv: ha az első dominó eldől, és bármelyik dominó eldőlése magával rántja a következőt, akkor mind eldől. A kezdőlépés az első lökés, az indukciós lépés a dominók egymásra hatása.",
"p": "$1+2+\\dots+n=\\frac{n(n+1)}2$. Kezdőlépés: $n=1$-re $1=1$. Lépés: ha $1+\\dots+k=\\frac{k(k+1)}2$, akkor $1+\\dots+k+(k+1)=\\frac{k(k+1)}2+(k+1)=\\frac{(k+1)(k+2)}2$, ami éppen az állítás $n=k+1$-re.",
"j": [
"A kezdőlépés nem hagyható el: az indukciós lépés hamis állításra is működhet (pl. „$n=n+1$”-ből „$n+1=n+2$” következik).",
"Nem muszáj $1$-től kezdeni: ha az állítás $n\\ge4$-re szól, a kezdőlépés $n=4$."
]
}
},
"kombinatorika": {
"Ismétlés nélküli permutáció": {
"m": "Az első helyre $n$ elem közül választhatsz, a másodikra már csak $n-1$ közül, és így tovább – a lehetőségek összeszorzódnak (szorzási szabály).",
"j": [
"$0!=1$, mert $0$ elemet pontosan egyféleképpen lehet sorba rakni; ezzel a megállapodással a képletek $k=0$-ra és $k=n$-re is működnek.",
"Kerek asztalnál (ha csak az számít, ki kinek a szomszédja) $(n-1)!$ az ültetések száma: egy embert rögzítünk, a többieket hozzá képest rakjuk sorba."
]
},
"Ismétléses permutáció": {
"m": "Tegyél úgy, mintha minden elem különböző lenne: ez $n!$ sorrend. Csakhogy egy egyforma csoport elemeit egymás között felcserélve ugyanazt a sorrendet kapod, tehát minden sorrendet $k_1!\\,k_2!\\cdots k_r!$-szor számoltál – ezért osztunk.",
"j": [
"Ilyen az is, amikor rácson csak jobbra és felfelé lépve jutsz el egyik sarokból a szemköztibe: 3 jobbra és 2 felfelé lépésnél $\\frac{5!}{3!\\,2!}=10$ útvonal van."
]
},
"Ismétlés nélküli variáció": {
"m": "Ugyanaz a szorzási szabály, mint a permutációnál, csak $k$ hely után megállsz: $n\\cdot(n-1)\\cdots(n-k+1)$ – ez éppen $k$ tényező.",
"j": [
"$k=n$ esetén permutációt kapsz: $V_n^n=n!$."
]
},
"Ismétléses variáció": {
"m": "Minden helyre egymástól függetlenül választasz $n$ lehetőség közül, és $k$ hely van: $n\\cdot n\\cdots n=n^k$.",
"j": [
"Az alap az, amiből választasz, a kitevő a helyek száma: $n$ betűből $k$ hosszú szó $n^k$-féle, nem $k^n$."
]
},
"Ismétlés nélküli kombináció": {
"m": "Válaszd ki a $k$ elemet sorrenddel ($V_n^k$-féleképpen), majd vedd figyelembe, hogy ugyanazt a $k$ elemet $k!$-féle sorrendben választhattad – így $\\binom nk=\\frac{V_n^k}{k!}$.",
"j": [
"Gyors számolás: $\\binom{10}3=\\frac{10\\cdot9\\cdot8}{3\\cdot2\\cdot1}=120$ – a számlálóban $k$ tényező lefelé, a nevezőben $k!$."
]
},
"Komplementer-módszer": {
"j": [
"A „legalább egy”, „legalább kettő” típusú kérdéseknél gondolj először erre."
]
}
},
"binomialis-tetel": {
"Binomiális tétel": {
"j": [
"Minden tagban a kitevők összege $n$; $a$ kitevője lépésenként csökken, $b$-é nő. A kifejtésnek $n+1$ tagja van.",
"$(a-b)^n$ esetén a tagok előjele váltakozik ($b$ helyére $-b$ kerül)."
]
},
"A $(k+1)$-edik tag": {
"p": "$(x+2)^6$ 3. tagja ($k=2$): $\\binom62x^4\\cdot2^2=15\\cdot4\\,x^4=60x^4$.",
"j": [
"Ha egy adott hatvány (pl. $x^4$) együtthatóját keresed, írd fel az általános tagot, és a kitevőből határozd meg $k$-t."
]
},
"Pascal-háromszög": {
"m": "Az $n$-edik sor számai éppen $(a+b)^n$ együtthatói: $1$; $1\\ 1$; $1\\ 2\\ 1$; $1\\ 3\\ 3\\ 1$; $1\\ 4\\ 6\\ 4\\ 1$; … Így kis $n$-re képlet nélkül is felírhatod a kifejtést."
},
"Tulajdonságok": {
"m": "Mindegyik mögött kombinatorikai ok van. Szimmetria: $k$ elem kiválasztása ugyanaz, mint a kimaradó $n-k$ elem kiválasztása. Sorösszeg: egy $n$ elemű halmaznak $2^n$ részhalmaza van (minden elem benne van vagy nincs), és $\\binom nk$ közülük a $k$ eleműek. Összegzés: jelöljünk ki egy elemet az $n+1$ közül – a $k+1$ elemű részhalmazok vagy tartalmazzák ($\\binom nk$ ilyen van), vagy nem ($\\binom n{k+1}$).",
"j": [
"A sorösszeg a tétel $(1+1)^n=2^n$, a váltakozó összeg az $(1-1)^n=0$ esete."
]
}
},
"grafok": {
"Gráf, pont, él, fokszám": {
"p": "Egy osztály barátságai: a tanulók a pontok, két tanuló között él van, ha barátok; egy tanuló fokszáma a barátai száma.",
"j": [
"A gráfot nem a rajz határozza meg, hanem az, hogy mely pontok között van él – ugyanaz a gráf sokféleképpen lerajzolható."
]
},
"Hurokél, többszörös él, egyszerű gráf": {
"j": [
"Egyszerű $n$ pontú gráfban egy pont fokszáma legfeljebb $n-1$."
]
},
"Séta, körséta, út, kör": {
"m": "A séta a legmegengedőbb (pont és él is ismétlődhet), az út a legszigorúbb (pont sem ismétlődhet). A kör „zárt út”: visszaérsz a kiindulópontba, de közben egyetlen pontot sem érintesz kétszer.",
"p": "Az $A$–$B$–$C$–$A$–$D$ bejárás séta, de nem út ($A$ kétszer szerepel); az $A$–$B$–$C$–$D$ út; az $A$–$B$–$C$–$A$ kör."
},
"Összefüggő gráf": {
"m": "Szemléletesen: a gráf „egy darabból áll”. Ha nem összefüggő, részekre (komponensekre) esik, amelyek között nincs él.",
"j": [
"Egy $n$ pontú összefüggő gráfnak legalább $n-1$ éle van."
]
},
"Teljes gráf": {
"m": "Minden pont mindegyik másikkal össze van kötve, tehát minden pont foka $n-1$. A fokszámok összege $n(n-1)$, és mivel így minden élt kétszer számoltunk, az élszám $\\frac{n(n-1)}2$."
},
"Fa": {
"m": "A fa a „legtakarékosabb” összefüggő gráf: bármely élét elhagyva szétesik, bármely új élt hozzávéve kör keletkezik. Bármely két pontja között pontosan egy út vezet.",
"j": [
"Minden legalább 2 pontú fának van legalább két elsőfokú pontja (levele).",
"Ha egy összefüggő gráfnak $n$ pontja és $n-1$ éle van, akkor fa."
]
},
"Komplementer gráf": {
"m": "Ha $G$-nek $n$ pontja és $e$ éle van, komplementerének $\\binom n2-e$ éle van, és egy $d$ fokú pont foka a komplementerben $n-1-d$.",
"p": "Egy 5 pontú, 4 élű gráf komplementerének $10-4=6$ éle van."
},
"Izomorf gráfok": {
"m": "Két izomorf gráf ugyanaz a gráf, csak másképp lerajzolva. Izomorfiához szükséges (de nem elégséges), hogy egyezzen a pontok és az élek száma, valamint a fokszámok sorozata.",
"j": [
"Ha a fokszámsorozat eltér, a gráfok biztosan nem izomorfak – ez a leggyorsabb cáfolat."
]
},
"Fokszámösszeg tétele": {
"m": "Minden élnek két vége van, és mindkét vég egy-egy pont fokszámába számít bele – így a fokszámok összeadásakor minden élt pontosan kétszer számolunk.",
"j": [
"Ezért nincs olyan gráf, amelynek fokszámai $3;3;2;1$: az összeg $9$, páratlan.",
"Egyszerű gráfban mindig van két azonos fokú pont (skatulyaelv: a $0$ és az $n-1$ fok nem fordulhat elő egyszerre)."
]
}
},
"arany-szazalek": {
"Műveleti azonosságok": {
"p": "$25\\cdot37\\cdot4=(25\\cdot4)\\cdot37=3700$; $98\\cdot7=(100-2)\\cdot7=686$.",
"j": [
"A kivonás és az osztás nem felcserélhető és nem csoportosítható: $8-(3-1)\\ne(8-3)-1$.",
"Számológéppel: a gép tartja a műveleti sorrendet, ezért a tört számlálóját és nevezőjét tedd zárójelbe. $\\frac{12+18}{4+6}$ helyesen $(12+18):(4+6)=3$; zárójel nélkül a gép $12+\\frac{18}4+6=22{,}5$-öt számol. Előre becsüld meg, nagyjából mennyi jön ki."
]
},
"Egyenes arányosság": {
"m": "Ha az egyik mennyiség kétszeresére (háromszorosára…) nő, a másik is kétszeresére (háromszorosára…) nő. A $k$ azt mutatja meg, mennyi $y$ jut egységnyi $x$-re (pl. az egységár).",
"j": [
"Nem elég, hogy „mindkettő nő”: $y=x+5$ esetén mindkettő nő, mégsem egyenesen arányosak (a grafikon nem megy át az origón)."
]
},
"Fordított arányosság": {
"m": "Ha az egyik mennyiség kétszeresére nő, a másik a felére csökken. Tipikus helyzet: ugyanazt a munkát több munkás rövidebb idő alatt végzi el – itt $k$ az összes munka."
},
"Százalék": {
"m": "A $p\\%$ azt jelenti: „az alap $p$ századrésze”. Mindig tisztázd, mihez viszonyítasz – az alap az a mennyiség, amely a $100\\%$.",
"p": "Ha 24 fő a létszám $30\\%$-a, akkor az alap $A=\\frac{24}{0{,}3}=80$ fő.",
"j": [
"Egy szám $p\\%$-a ugyanannyi, mint $p$-nek a szám-százaléka: az $50$ $8\\%$-a $=$ a $8$ $50\\%$-a $=4$."
]
},
"Változás szorzóval": {
"m": "A szorzó azt mondja meg, hányszorosára változik a mennyiség: $20\\%$-os emelés után az eredeti $120\\%$-a lesz, ez $1{,}2$-szeres.",
"j": [
"Visszafelé osztunk: ha az emelés utáni ár $6000$ Ft és az emelés $20\\%$ volt, az eredeti ár $\\frac{6000}{1{,}2}=5000$ Ft (és nem $6000\\cdot0{,}8$)."
]
},
"Százalékpont": {
"p": "Ha egy párt támogatottsága $20\\%$-ról $30\\%$-ra nő, az $10$ százalékpontos, de $50\\%$-os növekedés.",
"j": [
"A százalékpont kivonással, a százalékos változás osztással (a régi értékhez viszonyítva) jön ki."
]
}
},
"oszthatosag": {
"Osztó, többszörös": {
"m": "Az $a\\mid b$ egy állítás (igaz vagy hamis), nem művelet: $3\\mid12$ igaz, a $\\frac{12}3$ viszont egy szám.",
"j": [
"Minden egész osztója a $0$-nak ($0=0\\cdot a$), de a $0$ csak a $0$-nak osztója.",
"Ha $a\\mid b$ és $a\\mid c$, akkor $a\\mid b+c$ és $a\\mid b-c$ – bizonyításoknál ezt használod a legtöbbször."
]
},
"Prímszám, összetett szám": {
"m": "Az $1$-et azért nem tekintjük prímnek, mert akkor a prímtényezős felbontás nem lenne egyértelmű: $6=2\\cdot3=1\\cdot2\\cdot3=1\\cdot1\\cdot2\\cdot3=\\dots$",
"j": [
"Elég a $\\sqrt n$-nél nem nagyobb prímekkel kipróbálni, hogy $n$ osztható-e velük: ha egyikkel sem, akkor $n$ prím. Pl. $97$ nem osztható $2$-vel, $3$-mal, $5$-tel, $7$-tel, tehát prím.",
"A $2$ az egyetlen páros prím."
]
},
"Számelmélet alaptétele (emelt)": {
"m": "Az „egyértelmű” a lényeg: akárhogyan bontod tényezőkre, ugyanazokat a prímeket kapod ugyanannyiszor. Ezért lehet a prímtényezős alakból leolvasni az osztókat, az lnko-t és az lkkt-t.",
"p": "$84=2^2\\cdot3\\cdot7$ – akár a $4\\cdot21$, akár a $6\\cdot14$ szorzatból indulsz."
},
"Legnagyobb közös osztó, legkisebb közös többszörös": {
"m": "A közös osztóban egy prím csak annyiszor lehet, ahányszor mindkét számban megvan – ezért a kisebbik kitevő. A közös többszörösben minden prímnek annyiszor kell szerepelnie, hogy mindkét számot „lefedje” – ezért a nagyobbik kitevő.",
"p": "$72=2^3\\cdot3^2$, $60=2^2\\cdot3\\cdot5$: $(72;60)=2^2\\cdot3=12$, $[72;60]=2^3\\cdot3^2\\cdot5=360$.",
"j": [
"Prímtényezők nélkül is megy: $(a;b)=(b;a-b)$, tehát a nagyobbikból a kisebbiket ismételten levonva (euklideszi algoritmus) is eljutsz az lnko-hoz."
]
},
"Relatív prímek": {
"m": "A relatív prím a két számra együtt vonatkozik, egyiknek sem kell prímnek lennie: $8=2^3$ és $15=3\\cdot5$ nem prímek, de nincs közös prímtényezőjük.",
"j": [
"Miért kell a relatív prím feltétel? $4\\mid12$ és $6\\mid12$, mégis $24\\nmid12$ – mert $4$ és $6$ nem relatív prímek. Ezért a $12$-vel való oszthatóságot $3\\cdot4$-re bontva vizsgáljuk, nem $2\\cdot6$-ra.",
"Két szomszédos egész szám mindig relatív prím."
]
},
"Oszthatósági szabályok": {
"m": "Az ok a helyiértékekben van: a $10$ osztható $2$-vel és $5$-tel, ezért csak az utolsó jegy számít; a $100$ osztható $4$-gyel, ezért az utolsó két jegy. A $10$, $100$, $1000$, … mind $1$ maradékot ad $9$-cel (és $3$-mal) osztva, ezért a szám ugyanannyi maradékot ad, mint a számjegyösszege.",
"j": [
"A $9$-es szabály a maradékot is megadja: $5824$ jegyeinek összege $19$, ez $9$-cel osztva $1$ maradékot ad, tehát $5824$ is.",
"$11$-gyel: a jegyek jobbról vett váltakozó összege ($+,-,+,\\dots$) osztható $11$-gyel. Pl. $918\\,082$: $2-8+0-8+1-9=-22$, tehát osztható."
]
},
"Pozitív osztók száma (emelt)": {
"j": [
"Egy szám osztóinak száma pontosan akkor páratlan, ha négyzetszám: az osztók párba állíthatók ($d\\leftrightarrow\\frac nd$), és csak $\\sqrt n$-nek nincs párja."
]
},
"Végtelen sok prímszám van (emelt)": {
"m": "Bizonyítás (indirekt): tegyük fel, hogy csak véges sok prím van: $p_1,p_2,\\dots,p_n$. Legyen $N=p_1p_2\\cdots p_n+1$. Mivel $N>1$, van prímosztója. A felsorolt prímek mindegyikével osztva viszont $N$ maradéka $1$, tehát egyik sem osztója. Így $N$ prímosztója nincs a listán – ez ellentmondás.",
"p": "Az $N$ maga nem feltétlenül prím: $2\\cdot3\\cdot5\\cdot7\\cdot11\\cdot13+1=30\\,031=59\\cdot509$, de az $59$ és az $509$ valóban új prím."
}
},
"szamrendszerek": {
"Helyiértékes írásmód": {
"m": "A 10-es rendszerben megszoktad, hogy $10$ egyes $=1$ tízes. $n$ alapban $n$ darab egységből lesz egy következő helyiérték – ezért nem lehet $n$ vagy annál nagyobb számjegy.",
"j": [
"$10$-nél nagyobb alapnál betűket használunk: a 16-os rendszerben $A=10,\\dots,F=15$.",
"$n$ alapban egy szám pontosan akkor osztható $n$-nel, ha az utolsó jegye $0$ – ahogy 10-esben a 10-zel."
]
},
"Átváltás 10-esbe": {
"j": [
"Gyorsabban (Horner-módszer): balról haladva az eddigi eredményt szorozd $n$-nel, és add hozzá a következő jegyet. $2304_5$: $2\\to2\\cdot5+3=13\\to13\\cdot5+0=65\\to65\\cdot5+4=329$."
]
},
"Átváltás $n$ alapúba": {
"m": "Az első maradék az utolsó jegy (az egyesek helye), mert az első osztás azt mutatja meg, mennyi „marad ki” a teljes $n$-esekből – ezért kell alulról felfelé olvasni.",
"p": "$45$ kettes számrendszerbe: $45:2=22$, maradék $1$; $22:2=11$, m. $0$; $11:2=5$, m. $1$; $5:2=2$, m. $1$; $2:2=1$, m. $0$; $1:2=0$, m. $1$. Alulról felfelé: $45=101101_2$."
},
"Összeadás, kivonás $n$ alapban": {
"p": "$34_5+23_5$: egyesek: $4+3=7=1\\cdot5+2$ → leírod a $2$-t, viszel $1$-et; ötösök: $3+2+1=6=1\\cdot5+1$ → leírod az $1$-et, viszel $1$-et. Eredmény: $112_5$ (ellenőrzés: $19+13=32=25+5+2$)."
}
},
"szamhalmazok": {
"Számhalmazok": {
"j": [
"Egy szám több halmazba is beletartozik: a $-3$ egész, racionális és valós is."
]
},
"Racionális szám": {
"m": "Miért szakaszos a tizedestört? Írásbeli osztásnál $q$-val osztva csak $0,1,\\dots,q-1$ maradék lehet, ezért legfeljebb $q$ lépés után egy maradék megismétlődik – onnantól a jegyek is ismétlődnek.",
"p": "$x=0{,}3636\\dots$ esetén $100x-x=36$, tehát $x=\\frac{36}{99}=\\frac4{11}$.",
"j": [
"Egy racionális számnak végtelen sok tört alakja van ($\\frac12=\\frac24=\\frac36$), de csak egy egyszerűsíthetetlen (pozitív nevezővel)."
]
},
"Irracionális szám": {
},
"Mikor irracionális $\\sqrt n$? (emelt)": {
"p": "$\\sqrt{49}=7$ racionális; $\\sqrt{50}=5\\sqrt2$ irracionális, mert $50$ nem négyzetszám.",
"j": [
"A bizonyítás ugyanaz, mint $\\sqrt2$-nél, a prímtényezős felbontással: egy négyzetszámban minden prím kitevője páros."
]
},
"Műveletekre zártság (emelt)": {
"j": [
"$\\mathbb{Z}$ zárt az összeadásra, a kivonásra és a szorzásra, de az osztásra nem ($1:2\\notin\\mathbb{Z}$)."
]
},
"Intervallumok": {
"m": "Számegyenesen a hozzátartozó végpontot tömör pöttyel, a kimaradót üres karikával jelöljük.",
"j": [
"A $\\infty$ nem szám, így nem lehet „benne” az intervallumban – ezért a végtelennél mindig nyílt a zárójel."
]
},
"Abszolútérték": {
"m": "Az abszolútérték „leveszi az előjelet”. A definíció $|a|=-a$ ága negatív $a$-ra pozitív számot ad: $|-5|=-(-5)=5$. Betűs kifejezésnél ezért mindig a belső kifejezés előjelét kell vizsgálni.",
"p": "$|x-3|=2$: azok a számok, amelyek a $3$-tól $2$ távolságra vannak, tehát $x=1$ vagy $x=5$.",
"j": [
"$|ab|=|a|\\cdot|b|$, de összegre csak egyenlőtlenség igaz: $|a+b|\\le|a|+|b|$ (háromszög-egyenlőtlenség)."
]
},
"Normálalak": {
"m": "A kitevő megmondja, hány helyiértékkel kell a tizedesvesszőt jobbra (pozitív $k$) vagy balra (negatív $k$) tolni.",
"j": [
"Szorzásnál a mantisszák összeszorzódnak, a kitevők összeadódnak: $(3\\cdot10^4)\\cdot(5\\cdot10^{-7})=15\\cdot10^{-3}=1{,}5\\cdot10^{-2}$ – a végén igazítsd vissza normálalakra."
]
}
},
"hatvany-gyok": {
"Pozitív egész kitevő": {
"j": [
"$(-2)^4=16$, de $-2^4=-16$: zárójel nélkül előbb hatványozunk, csak utána jön az előjel.",
"Negatív szám páros kitevőjű hatványa pozitív, páratlan kitevőjűé negatív."
]
},
"Permanencia elv (emelt)": {
"j": [
"Törtkitevőnél azért kell $a>0$, mert pl. $(-8)^{\\frac13}=-2$ lenne, de $(-8)^{\\frac26}=\\sqrt[6]{64}=2$ – pedig $\\frac13=\\frac26$."
]
},
"Hatványozás azonosságai": {
"m": "Mindegyik a definícióból „kiszámolható”: $a^2\\cdot a^3=(a\\cdot a)\\cdot(a\\cdot a\\cdot a)=a^5$ – a tényezők száma összeadódik; a szorzás asszociativitása miatt általában is $n$ darab $a$ szorozva $m$ darab $a$-val $n+m$ darab $a$ szorzata.",
"j": [
"Közös alapra hozás: $4^x=2^{2x}$, $\\frac18=2^{-3}$, $\\sqrt2=2^{\\frac12}$."
]
},
"$n$-edik gyök": {
"m": "Páros gyökkitevőnél azért kell $a\\ge0$, mert minden valós szám páros hatványa nemnegatív; és mivel pozitív $a$-hoz két ilyen szám is tartozik ($\\pm$), a gyök ezek közül a nemnegatívat jelenti.",
"p": "$\\sqrt[3]{-27}=-3$, mert $(-3)^3=-27$; $\\sqrt[4]{-16}$ nincs értelmezve; $\\sqrt9=3$ (és nem $\\pm3$).",
"j": [
"Az $x^2=9$ egyenletnek két megoldása van ($\\pm3$), a $\\sqrt9$ viszont egyetlen szám: $3$."
]
},
"Négyzetgyök azonosságai": {
"j": [
"Gyöktelenítés: $\\frac1{\\sqrt3}=\\frac{\\sqrt3}3$; $\\frac1{\\sqrt5-\\sqrt2}=\\frac{\\sqrt5+\\sqrt2}3$ – bővítés úgy, hogy $(\\sqrt5-\\sqrt2)(\\sqrt5+\\sqrt2)=3$ legyen a nevező.",
"Bevitel a gyökjel alá és kihozatal: $3\\sqrt2=\\sqrt{18}$, $\\sqrt{75}=5\\sqrt3$."
]
},
"Gyökvonás azonosságai (emelt)": {
"m": "Legegyszerűbb, ha minden gyököt törtkitevőként írsz ($\\sqrt[n]a=a^{\\frac1n}$), és onnan a hatványozás azonosságai mindent elintéznek: $\\sqrt[k]{\\sqrt[n]a}=\\left(a^{\\frac1n}\\right)^{\\frac1k}=a^{\\frac1{nk}}$.",
"p": "$\\sqrt[3]{4}\\cdot\\sqrt[6]{2}=2^{\\frac23}\\cdot2^{\\frac16}=2^{\\frac56}=\\sqrt[6]{32}$."
},
"Irracionális kitevő (emelt)": {
"m": "Ugyanaz az ötlet, mint a tizedestörteknél: ha a kitevőt egyre pontosabban közelítjük, a hatványok is egyre közelebb kerülnek egy számhoz – ez lesz $2^{\\sqrt2}\\approx2{,}665$. Azért működik, mert $a>1$ esetén $a^x$ szigorúan nő, így az alsó közelítések hatványai alulról, a felsőké felülről szorítják közre az értéket."
}
},
"logaritmus": {
"Definíció": {
"p": "$\\log_3\\frac19=-2$, mert $3^{-2}=\\frac19$; $\\log_4 2=\\frac12$, mert $4^{\\frac12}=2$.",
"j": [
"Miért $a\\ne1$? Mert az $1$ minden hatványa $1$, így pl. $\\log_1 5$-höz nem lenne kitevő. Miért $b>0$? Mert $a^x$ mindig pozitív.",
"Visszafelé is igaz: $\\log_a(a^x)=x$ – a logaritmus és a hatványozás „kioltja” egymást."
]
},
"Jelölések": {
"j": [
"A számológépen általában csak $\\lg$ (log) és $\\ln$ gomb van – más alapú logaritmust áttéréssel számolsz."
]
},
"Azonosságok (emelt)": {
"m": "Bizonyítás (szorzatra): a definíció szerint $x=a^{\\log_ax}$ és $y=a^{\\log_ay}$, így $xy=a^{\\log_ax}\\cdot a^{\\log_ay}=a^{\\log_ax+\\log_ay}$. Másrészt $xy=a^{\\log_a(xy)}$. Az $a^t$ függvény kölcsönösen egyértelmű (szigorúan monoton), ezért a kitevők egyenlők: $\\log_a(xy)=\\log_ax+\\log_ay$. Ugyanígy bizonyítod a hányadosra; a hatványnál $x^k=\\left(a^{\\log_ax}\\right)^k=a^{k\\log_ax}$.",
"j": [
"Összegre nincs azonosság: $\\log_a(x+y)\\ne\\log_ax+\\log_ay$.",
"Páros kitevőnél vigyázz: ha $x$ negatív is lehet, akkor $\\log_a x^2=2\\log_a|x|$."
]
},
"Áttérés más alapra (emelt)": {
"m": "Bizonyítás: $b=a^{\\log_ab}$; vedd mindkét oldal $c$ alapú logaritmusát: $\\log_cb=\\log_ab\\cdot\\log_ca$.",
"j": [
"Következmény: $\\log_ab=\\frac1{\\log_ba}$, pl. $\\log_8 2=\\frac1{\\log_2 8}=\\frac13$."
]
},
"Speciális értékek": {
"m": "Ezek közvetlenül a definícióból jönnek: $a^0=1$, ezért $\\log_a1=0$; $a^1=a$, ezért $\\log_aa=1$.",
"j": [
"Ha $a>1$: $0<b<1$ esetén $\\log_ab<0$, $b>1$ esetén $\\log_ab>0$."
]
}
},
"algebrai-kifejezesek": {
"Polinom (emelt)": {
"p": "$p(x)=-2x^3+x-5$: foka $3$, főegyütthatója $-2$, konstans tagja $-5$, az $x^2$-es tag együtthatója $0$.",
"j": [
"Ha $p(c)=0$, akkor $p(x)$ osztható $(x-c)$-vel – a gyökből tényezőt kapsz.",
"Polinomok szorzatának foka a fokszámok összege."
]
},
"Nevezetes azonosságok": {
"m": "$(a+b)^2$ egy $a+b$ oldalú négyzet területe: két négyzetre ($a^2$ és $b^2$) és két $a\\times b$-s téglalapra bontható – innen a $2ab$ tag, amelyet a leggyakrabban kifelejtenek.",
"j": [
"Visszafelé is használd (szorzattá alakítás): $x^2-6x+9=(x-3)^2$, $9x^2-4=(3x-2)(3x+2)$.",
"Fejszámolás: $49\\cdot51=(50-1)(50+1)=2499$."
]
},
"További azonosságok": {
"m": "Az $a^3\\pm b^3$ felbontásnál az első tényezőben ugyanaz az előjel áll, mint az eredetiben; a második tényező középső tagja ellentétes előjelű, és ez a tényező valós számokkal tovább nem bontható.",
"j": [
"Az $(a+b)^3$ együtthatói $1;3;3;1$ – a Pascal-háromszög 3. sora."
]
},
"$a^n-b^n$ (emelt)": {
"m": "Ha beszorzod, a második tényező tagjai párosával kiejtik egymást, és csak $a^n$ és $-b^n$ marad."
},
"$a^{2n+1}+b^{2n+1}$ (emelt)": {
"j": [
"Egész $a$, $b$ esetén $a+b\\mid a^{2n+1}+b^{2n+1}$: pl. $2^9+1=513$ osztható $2+1=3$-mal."
]
},
"Algebrai tört": {
"m": "Egyszerűsíteni csak szorzatból lehet, összegből nem: $\\frac{x+3}{x}\\ne3$, de $\\frac{x(x+3)}{x}=x+3$ ($x\\ne0$).",
"p": "$\\frac{x^2-9}{x^2+3x}=\\frac{(x-3)(x+3)}{x(x+3)}=\\frac{x-3}x$, kikötés: $x\\ne0$ és $x\\ne-3$ – a kikötést mindig az eredeti nevezőből írd fel!"
}
},
"egyenlet-alapok": {
"Alaphalmaz, megoldáshalmaz": {
"p": "$2x=3$ megoldáshalmaza $\\mathbb{Z}$-n üres, $\\mathbb{R}$-en $\\{1{,}5\\}$ – ugyanaz az egyenlet, más alaphalmaz, más eredmény."
},
"Értelmezési tartomány (ÉT)": {
"p": "$\\sqrt{x-2}+\\frac1{x-5}=\\lg(8-x)$: $x\\ge2$, $x\\ne5$ és $x<8$, tehát az ÉT: $[2;5[\\,\\cup\\,]5;8[$."
},
"Ekvivalens átalakítás": {
"m": "Mint egy mérleg: ha mindkét serpenyőbe ugyanazt teszed, vagy mindkettő tartalmát ugyanannyiszorosára változtatod, az egyensúly megmarad – és a lépés visszafelé is elvégezhető, ezért megoldást sem nyersz, sem vesztesz.",
"j": [
"Nullával szorozni nem ekvivalens: $0=0$ minden $x$-re igaz lenne."
]
},
"Következményegyenlet": {
"m": "Négyzetre emeléskor $A=B$-ből $A^2=B^2$ lesz, ami azt jelenti: $A=B$ vagy $A=-B$ – a második esetből jönnek a hamis gyökök.",
"p": "$\\sqrt{x}=-2$-nek nincs megoldása, négyzetre emelve mégis $x=4$ jön ki – ez hamis gyök, mert $\\sqrt4=2\\ne-2$."
},
"Új ismeretlen": {
"j": [
"Mindig írd fel, milyen értéket vehet fel az új ismeretlen ($t=2^x>0$, $t=\\sin x\\in[-1;1]$, $t=x^2\\ge0$) – így azonnal kiszűröd a használhatatlan megoldásokat."
]
},
"ÉK-vizsgálat": {
"p": "$\\sqrt{x-1}+(x-1)^2=0$: mindkét tag nemnegatív, ezért mindkettő $0$, tehát $x=1$. A $\\sin x=2$ egyenletnek nincs megoldása, mert $|\\sin x|\\le1$."
}
},
"linearis": {
"Elsőfokú egyenlet": {
"p": "$2(x-1)=2x-2$ azonosság (minden szám megoldás), $2x+1=2x+3$ ellentmondás (nincs megoldás) – rendezés után $0\\cdot x=0$, illetve $0\\cdot x=2$ marad."
},
"Behelyettesítő módszer": {
"p": "$y=2x-1$ és $3x+y=9$: $3x+(2x-1)=9$, így $x=2$ és $y=3$.",
"j": [
"Akkor kényelmes, ha valamelyik ismeretlen együtthatója $1$ vagy $-1$."
]
},
"Egyenlő együtthatók módszere": {
"p": "$2x+3y=12$ és $5x-3y=9$: összeadva $7x=21$, így $x=3$ és $y=2$."
},
"Grafikus megoldás": {
"m": "Egy egyenlet egy egyenes, amelynek minden pontja kielégíti az egyenletet; a rendszer megoldása az a pont, amely mindkét egyenletet kielégíti, vagyis mindkét egyenesen rajta van.",
"j": [
"Rendezd mindkettőt $y=mx+b$ alakra: egyenlő meredekség, különböző $b$ → párhuzamosak (nincs megoldás); egyenlő $m$ és $b$ → egybeesnek (végtelen sok megoldás)."
]
},
"Paraméter (emelt)": {
"p": "$(a-2)x=a^2-4$: ha $a\\ne2$, akkor $x=a+2$; ha $a=2$, akkor $0\\cdot x=0$, és minden $x$ megoldás.",
"j": [
"A veszélyes eset mindig az, amikor paraméteres kifejezéssel osztanál – azt az értéket külön vizsgáld."
]
}
},
"masodfoku": {
"Általános alak": {
"j": [
"Ha $a=0$, az egyenlet elsőfokú – paraméteres feladatban ezt külön esetként kell vizsgálni.",
"Hiányos alakok képlet nélkül: $x^2-5x=0\\Rightarrow x(x-5)=0$; $x^2-9=0\\Rightarrow x=\\pm3$."
]
},
"Diszkrimináns": {
"m": "A megoldóképletben $\\sqrt D$ áll: negatív számból nem vonhatsz gyököt (nincs valós gyök), $D=0$-nál a $\\pm$ ugyanazt adja (egy gyök), $D>0$-nál két különböző értéket. Grafikusan: a parabola $D>0$-nál két pontban metszi, $D=0$-nál érinti az $x$ tengelyt, $D<0$-nál nem éri el.",
"j": [
"Ha $a$ és $c$ ellentétes előjelű, akkor $D=b^2-4ac>0$ biztosan – két gyök van."
]
},
"Megoldóképlet": {
"m": "Levezetés (szóbeli): osszuk el $a$-val ($a\\ne0$): $x^2+\\frac bax+\\frac ca=0$. Teljes négyzetté alakítva $\\left(x+\\frac b{2a}\\right)^2-\\frac{b^2}{4a^2}+\\frac ca=0$, azaz $\\left(x+\\frac b{2a}\\right)^2=\\frac{b^2-4ac}{4a^2}$. Ha $b^2-4ac<0$, a jobb oldal negatív, a bal nemnegatív – nincs valós megoldás. Ha $b^2-4ac\\ge0$, gyököt vonva $x+\\frac b{2a}=\\pm\\frac{\\sqrt{b^2-4ac}}{2a}$ (az $|2a|$ helyett írhatunk $2a$-t, mert a $\\pm$ miatt mindegy), és ebből adódik a képlet.",
"j": [
"$-\\frac b{2a}$ a két gyök átlaga – ez a parabola tengelye (a csúcspont első koordinátája)."
]
},
"Gyöktényezős alak": {
"m": "Egy szorzat pontosan akkor $0$, ha valamelyik tényezője $0$ – ezért olvashatók le belőle a gyökök. Visszafelé: ha ismered a gyököket, felírhatod az egyenletet.",
"p": "Melyik egyenlet gyökei a $2$ és a $-5$? $(x-2)(x+5)=x^2+3x-10=0$.",
"j": [
"Egyszerűsítéshez is jó: $\\frac{x^2-5x+6}{x-2}=\\frac{(x-2)(x-3)}{x-2}=x-3$ ($x\\ne2$)."
]
},
"Viète-formulák (emelt)": {
"m": "A gyöktényezős alakot kibontva $a(x-x_1)(x-x_2)=ax^2-a(x_1+x_2)x+ax_1x_2$; ezt $ax^2+bx+c$-vel összevetve adódik mindkét képlet. Másik út: a megoldóképlet két gyökét összeadva a gyökös tagok kiesnek: $\\frac{-2b}{2a}=-\\frac ba$; összeszorozva $\\frac{b^2-(b^2-4ac)}{4a^2}=\\frac ca$.",
"j": [
"A gyökök kiszámolása nélkül dönthetsz az előjelükről: ha $\\frac ca<0$, a gyökök ellentétes előjelűek."
]
},
"Teljes négyzetté alakítás": {
"m": "A cél, hogy $x$ csak egy helyen szerepeljen. $x^2+px$ éppen $\\left(x+\\frac p2\\right)^2$ kifejtésének eleje, csak a $\\frac{p^2}4$ hiányzik – ezt hozzáadjuk és le is vonjuk.",
"j": [
"Ha $x^2$ együtthatója nem $1$, előbb emeld ki: $2x^2+8x+1=2(x^2+4x)+1=2(x+2)^2-7$."
]
},
"Másodfokú egyenletrendszer (emelt)": {
"p": "$x^2+y=7$ és $y-x=1$: a másodikból $y=x+1$, ezt az elsőbe írva $x^2+x-6=0$, tehát $x=2$ vagy $x=-3$. A megoldások: $(2;3)$ és $(-3;-2)$.",
"j": [
"A megoldás számpár: minden kapott $x$-hez számold ki a hozzá tartozó $y$-t is, és mindkét egyenletben ellenőrizd."
]
}
},
"magasabb-gyokos": {
"Új ismeretlen bevezetése": {
"j": [
"Írd fel előre, milyen értéket vehet fel $t$: $t=x^2$ esetén $t\\ge0$, így a negatív $t$ megoldások nem adnak $x$-et."
]
},
"Négyzetgyökös egyenlet": {
"m": "A második feltétel ($g(x)\\ge0$) azért kell, mert négyzetre emeléskor a $\\sqrt{f(x)}=-g(x)$ egyenlet megoldásai is „bekerülnek”. Ha ezt előre kikötöd, a hamis gyököket azonnal kiszűrheted – ellenőrizni akkor is érdemes.",
"j": [
"Két gyökös tagnál: az egyiket különítsd el, emelj négyzetre, majd a megmaradó gyököt különítsd el, és emelj újra négyzetre."
]
},
"Abszolútértékes egyenlet": {
"m": "Az abszolútérték ott „vált”, ahol a belseje $0$ (töréspont). A töréspontok a számegyenest intervallumokra bontják, és mindegyiken elhagyható az abszolútérték-jel (előjelváltással vagy anélkül).",
"j": [
"$|f(x)|=c$: ha $c<0$, nincs megoldás; ha $c\\ge0$, akkor $f(x)=c$ vagy $f(x)=-c$.",
"$|f(x)|=|g(x)|\\iff f(x)=g(x)$ vagy $f(x)=-g(x)$."
]
},
"Másodfokúra visszavezethető egyenletrendszer (emelt)": {
"p": "$x+y+xy=11$ és $xy(x+y)=30$: $s+p=11$, $sp=30$, ezért $s=5$, $p=6$ vagy $s=6$, $p=5$. Az első eset: $t^2-5t+6=0$, ebből $(2;3)$ és $(3;2)$; a második: $t^2-6t+5=0$, ebből $(1;5)$ és $(5;1)$.",
"j": [
"Ha $s^2-4p<0$, az adott $s$, $p$ párhoz nincs valós megoldás."
]
}
},
"exp-log-egyenletek": {
"Azonos alap": {
"m": "Mivel $a^x$ szigorúan monoton, különböző kitevőkhöz különböző értékek tartoznak – ezért ha két azonos alapú hatvány egyenlő, a kitevőknek is egyenlőknek kell lenniük.",
"p": "$8^x=\\frac14$: $2^{3x}=2^{-2}$, tehát $3x=-2$, $x=-\\frac23$."
},
"Logaritmálás": {
"j": [
"Bármelyik alapú logaritmust veheted mindkét oldalon (a $\\lg$ a legkényelmesebb), de csak pozitív kifejezés logaritmusa értelmezett.",
"Két különböző alap: $2^x=3^{x-1}$ → $x\\lg2=(x-1)\\lg3$ → $x=\\frac{\\lg3}{\\lg3-\\lg2}\\approx2{,}71$."
]
},
"Logaritmusos egyenlet kikötései": {
"p": "$\\lg x+\\lg(x-3)=1$: kikötés $x>3$. $\\lg\\big(x(x-3)\\big)=1$ → $x^2-3x-10=0$ → $x=5$ vagy $x=-2$; a $-2$ nem felel meg a kikötésnek, tehát $x=5$.",
"j": [
"Az azonosságok bővíthetik az értelmezési tartományt: $\\lg x+\\lg(x-3)$ csak $x>3$-ra értelmes, $\\lg\\big(x(x-3)\\big)$ már $x<0$-ra is – ezért a kikötést az eredeti egyenletből írd fel."
]
},
"Exponenciális folyamat": {
"m": "Egyenlő időközönként ugyanannyiszorosára változik a mennyiség (nem ugyanannyival, mint a lineáris növekedésnél). $q>1$: növekedés, $0<q<1$: csökkenés.",
"j": [
"Az ismeretlen időt logaritmussal számolod: évi $5\\%$-os növekedésnél mikor duplázódik? $1{,}05^t=2$, $t=\\frac{\\lg2}{\\lg1{,}05}\\approx14{,}2$ év."
]
}
},
"trig-egyenletek": {
"$\\sin x=a$ ($|a|\\le1$)": {
"m": "Egységkörön: az $y=a$ vízszintes egyenes két pontban metszi a kört – az egyik $\\alpha$, a másik ennek az $y$ tengelyre vett tükörképe, $\\pi-\\alpha$. Mindkettőhöz hozzáadjuk a teljes körbefordulásokat ($2k\\pi$).",
"j": [
"$|a|>1$ esetén nincs megoldás. $a=\\pm1$ vagy $a=0$ esetén a két ág összeolvad: $\\sin x=1\\Rightarrow x=\\frac\\pi2+2k\\pi$; $\\sin x=0\\Rightarrow x=k\\pi$."
]
},
"$\\cos x=a$ ($|a|\\le1$)": {
"m": "Egységkörön az $x=a$ függőleges egyenes metszi a kört; a két metszéspont egymás tükörképe az $x$ tengelyre, ezért a szögek $\\alpha$ és $-\\alpha$."
},
"$\\mathrm{tg}\\,x=a$": {
"m": "A tangens minden valós értéket felvesz, ezért itt nincs feltétel $a$-ra. Az egységkörön a két megoldás egymással átellenes pont ($\\alpha$ és $\\alpha+\\pi$), ezért elég egy ág $k\\pi$ periódussal.",
"j": [
"Kikötés: $x\\ne\\frac\\pi2+k\\pi$, mert ott a tangens nincs értelmezve."
]
},
"Hasznos azonosságok": {
"m": "A cél: egyetlen szögfüggvényre (és egyetlen szögre) hozni az egyenletet. Ha $\\sin^2x$ és $\\cos x$ szerepel, írd át $\\sin^2x=1-\\cos^2x$-szel; ha $\\sin2x$ és $\\sin x$, bontsd ki $\\sin2x$-et, és emelj ki.",
"p": "$\\sin2x=\\sin x$: $2\\sin x\\cos x-\\sin x=0$, $\\sin x\\,(2\\cos x-1)=0$, tehát $\\sin x=0$ vagy $\\cos x=\\frac12$.",
"ref": "szogfuggvenyek"
},
"Nevezetes értékek": {
"j": [
"Memóriatrükk: $\\sin\\frac\\pi6$, $\\sin\\frac\\pi4$, $\\sin\\frac\\pi3$ rendre $\\frac{\\sqrt1}2$, $\\frac{\\sqrt2}2$, $\\frac{\\sqrt3}2$; a koszinusz ugyanez fordított sorrendben."
],
"ref": "szogfuggvenyek"
}
},
"egyenlotlensegek": {
"Mérlegelv egyenlőtlenségnél": {
"m": "Miért fordul meg? $2<3$, de $(-1)$-gyel szorozva $-2>-3$: a negatív számmal szorzás a számegyenest a $0$-ra tükrözi, ezért a sorrend megfordul.",
"j": [
"Ismeretlent tartalmazó kifejezéssel ne szorozz, ha nem tudod az előjelét – vizsgálj eseteket, vagy rendezz $0$-ra és készíts előjeltáblázatot."
]
},
"Másodfokú egyenlőtlenség": {
"m": "Rajzolj vázlatot: a felfelé nyíló parabola ($a>0$) a két zérushely között a tengely alatt, azokon kívül fölötte van; a lefelé nyílónál ($a<0$) fordítva.",
"p": "$-x^2+x+6\\ge0$: zérushelyek $-2$ és $3$, a parabola lefelé nyílik, tehát $-2\\le x\\le3$.",
"j": [
"Ha $D<0$ és $a>0$: $ax^2+bx+c>0$ minden $x$-re igaz, $ax^2+bx+c<0$ soha."
]
},
"Törtes egyenlőtlenség": {
"m": "Egy tört előjele csak a számláló és a nevező előjelétől függ: pozitív, ha egyeznek, negatív, ha eltérnek. Ezért nem kell beszorozni – elég a zérushelyeket megkeresni, és intervallumonként összevetni az előjeleket.",
"j": [
"Előbb rendezz $0$-ra: $\\frac3x>1$ helyett $\\frac{3-x}x>0$."
]
},
"Exponenciális / logaritmusos": {
"p": "$\\log_{\\frac12}(x-1)>-2$: kikötés $x>1$; a függvény csökkenő, ezért a reláció fordul: $x-1<\\left(\\frac12\\right)^{-2}=4$, tehát $1<x<5$."
},
"Rendszer": {
"p": "$x>-1$, $x\\le4$ és $x\\ne2$ együtt: $]-1;2[\\,\\cup\\,]2;4]$."
}
},
"kozepertekek": {
"Középértékek ($a,b>0$)": {
"m": "Mindegyik közép a két szám közé esik, de mást őriz meg: a számtani az összeget ($a+b=A+A$), a mértani a szorzatot ($ab=G\\cdot G$), a négyzetes a négyzetösszeget, a harmonikus a reciprokok összegét.",
"p": "Az $a\\times b$-s téglalappal egyenlő területű négyzet oldala a mértani közép ($G$), az egyenlő kerületűé a számtani közép ($A$). Mivel $A\\ge G$, az egyenlő kerületű négyzet területe legalább akkora, mint a téglalapé.",
"j": [
"Több számra is értelmezzük: $n$ pozitív szám mértani közepe $\\sqrt[n]{a_1a_2\\cdots a_n}$."
]
},
"Nagyságrendi viszony": {
"m": "A legfontosabb láncszem bizonyítása: $\\frac{a+b}2-\\sqrt{ab}=\\frac{(\\sqrt a-\\sqrt b)^2}2\\ge0$, és egyenlőség csak $\\sqrt a=\\sqrt b$, azaz $a=b$ esetén van."
},
"Alkalmazás szélsőértékre": {
"j": [
"Mindig mondd ki, hogy az egyenlőség valóban elérhető (például 40 méter kerítésnél $a=b=10$ m megengedett) – különben csak felső becslésed van, nem maximumod."
]
}
},
"fuggveny-fogalom": {
"Függvény (pontos definíció)": {
"m": "A definíció két dolgot kér. „Minden”: az $A$ egyetlen eleme sem maradhat érték nélkül. „Pontosan egy”: egyetlen elemhez sem tartozhat két érték. Az viszont megengedett, hogy két különböző $x$-hez ugyanaz az érték tartozzon.",
"p": "Az „ember $\\mapsto$ születési éve” függvény (mindenkinek pontosan egy születési éve van); az „ember $\\mapsto$ testvére” nem az (lehet, hogy nincs testvére, vagy több is van).",
"j": [
"Grafikonon: egy görbe pontosan akkor függvény grafikonja, ha minden függőleges egyenes legfeljebb egyszer metszi. Az $x^2+y^2=1$ kör ezért nem függvény grafikonja."
]
},
"Értelmezési tartomány, képhalmaz, értékkészlet": {
"m": "A képhalmaz a „megengedett” értékek halmaza (a megadáskor jelöljük ki, gyakran $\\mathbb{R}$), az értékkészlet a ténylegesen felvett értékeké – ez kisebb is lehet.",
"p": "$f\\colon\\mathbb{R}\\to\\mathbb{R}$, $x\\mapsto x^2+1$: a képhalmaz $\\mathbb{R}$, az értékkészlet $[1;\\infty[$.",
"j": [
"Ha a feladat nem adja meg az ÉT-t, a legbővebb halmazt vesszük, ahol a képlet értelmes (nevező $\\ne0$, páros gyök alatt $\\ge0$, logaritmusban $>0$)."
]
},
"Helyettesítési érték": {
"p": "$f(x)=x^2-3x$: $f(2)=4-6=-2$, $f(-1)=1+3=4$, $f(a+1)=(a+1)^2-3(a+1)=a^2-a-2$.",
"j": [
"Grafikonon $f(x_0)$ az $x_0$ fölötti (vagy alatti) grafikonpont második koordinátája."
]
},
"Kölcsönösen egyértelmű (injektív) függvény": {
"m": "Az értékből „visszakövetkeztethető” a hely: ha ismered $f(x)$-et, egyértelműen tudod $x$-et is. Ezért csak ilyen függvénynek van inverze.",
"p": "Az $x\\mapsto2x+1$ kölcsönösen egyértelmű; az $x\\mapsto x^2$ nem, mert $f(-2)=f(2)=4$.",
"j": [
"Minden szigorúan monoton függvény kölcsönösen egyértelmű. Fordítva nem igaz: az $\\frac1x$ kölcsönösen egyértelmű, de az egész ÉT-jén nem monoton."
]
},
"Műveletek függvényekkel (emelt)": {
"p": "$f(x)=\\sqrt x$, $g(x)=x-2$: az $\\frac fg$ értelmezési tartománya $[0;\\infty[\\,\\setminus\\{2\\}$."
},
"Leszűkítés, kiterjesztés (emelt)": {
"m": "Leszűkítéssel akkor élünk, ha egy függvény nem kölcsönösen egyértelmű, mégis inverzre van szükség: kiválasztunk egy darabot, ahol már az.",
"j": [
"Így születik a $\\sqrt x$ (az $x^2$ inverze a $[0;\\infty[$-en), és a trigonometrikus egyenletek „alapmegoldása” is egy leszűkített függvény inverzéből jön (pl. a $\\sin x$ a $\\left[-\\frac\\pi2;\\frac\\pi2\\right]$-en)."
]
},
"Inverzfüggvény (emelt)": {
"m": "Az inverz „visszacsinálja” a függvényt: ha $f$ az $x$-et $y$-ba viszi, akkor $f^{-1}$ az $y$-t viszi vissza $x$-be. Ezért az ÉT és az értékkészlet szerepet cserél.",
"p": "$f(x)=2x+3$ inverze: $y=2x+3$-ból $x=\\frac{y-3}2$, tehát $f^{-1}(x)=\\frac{x-3}2$.",
"j": [
"Képlettel: fejezd ki $x$-et $y$-nal, majd cseréld fel a két betűt.",
"Miért tükrözés az $y=x$ egyenesre? Ha $(a;b)$ rajta van $f$ grafikonján, akkor $(b;a)$ rajta van $f^{-1}$ grafikonján – és ez a két pont egymás tükörképe az $y=x$ egyenesre."
]
},
"Összetett függvény (emelt)": {
"m": "Gondolj egy gépsorra: $x$ először a $g$ gépbe megy, és a kijövő $g(x)$ megy tovább az $f$ gépbe. Ezért $g(x)$-nek benne kell lennie $f$ értelmezési tartományában.",
"p": "$f(x)=\\sqrt x$, $g(x)=x-4$: $(f\\circ g)(x)=\\sqrt{x-4}$ (ÉT: $x\\ge4$), $(g\\circ f)(x)=\\sqrt x-4$ (ÉT: $x\\ge0$) – a kettő különbözik."
}
},
"alapfuggvenyek": {
"Lineáris: $ax+b$": {
"p": "$y=-2x+3$: az $y$ tengelyt a $3$-nál metszi, jobbra egyet lépve kettőt lép le, zérushelye $x=1{,}5$.",
"j": [
"Két pontból a meredekség: $a=\\frac{y_2-y_1}{x_2-x_1}$."
]
},
"Másodfokú: $ax^2+bx+c$": {
"m": "Minden parabola az $x^2$ grafikonjából kapható eltolással és nyújtással – a csúcsos alak $a(x-u)^2+v$ ezt meg is mutatja: $u$-val jobbra, $v$-vel fel, $a$-szoros nyújtás.",
"j": [
"$|a|$ a „szélességet” adja: $|a|>1$ esetén keskenyebb, $|a|<1$ esetén szélesebb, mint az $x^2$ grafikonja.",
"A zérushelyek (ha vannak) szimmetrikusan helyezkednek el a csúcs első koordinátája körül."
]
},
"$\\sqrt x$": {
"j": [
"Grafikonja az $x^2$ jobb oldali felének tükörképe az $y=x$ egyenesre; konkáv, vagyis egyre lassabban nő."
]
},
"$\\frac1x$ és $\\frac ax$": {
"m": "„Mindkét ágon csökkenő, de nem monoton”: $-1<1$, és $\\frac1{-1}=-1<1=\\frac11$ – a két ág között tehát „nő”. A monotonitást mindig egy intervallumon vizsgáljuk, és a $0$ kettévágja az ÉT-t.",
"j": [
"Aszimptoták: az $x$ tengely ($y=0$) és az $y$ tengely ($x=0$); a grafikon egyiket sem éri el.",
"$a<0$ esetén a grafikon a II. és IV. negyedben van, és mindkét ágon nő."
]
},
"$x^n$ (emelt)": {
"j": [
"Mindegyik átmegy az $(1;1)$ ponton; páros $n$-re a $(-1;1)$, páratlanra a $(-1;-1)$ ponton is. $|x|<1$ esetén a nagyobb kitevő kisebb értéket ad ($x^4<x^2$), $|x|>1$ esetén nagyobbat."
]
},
"$|x|$ (emelt)": {
"j": [
"$|x|=\\sqrt{x^2}$.",
"A $0$-ban folytonos, de nem deriválható: a „V” csúcsában nincs egyértelmű érintő."
]
},
"$a^x$ ($a>0$, $a\\ne1$)": {
"m": "Egyenlő lépésekben ugyanannyiszorosára változik: ha $x$ $1$-gyel nő, az érték $a$-szorosára változik. Ezért nő „robbanásszerűen” ($a>1$), vagy fogy egyre lassabban ($0<a<1$).",
"j": [
"$\\left(\\frac1a\\right)^x=a^{-x}$, ezért $2^x$ és $\\left(\\frac12\\right)^x$ grafikonja egymás tükörképe az $y$ tengelyre."
]
},
"$\\log_ax$ (emelt)": {
"m": "Az $a^x$ grafikonjának tükörképe az $y=x$ egyenesre – ezért cserél szerepet az ÉT és az értékkészlet, a $(0;1)$ pontból $(1;0)$ lesz, a vízszintes aszimptotából pedig függőleges ($x=0$).",
"j": [
"Nagyon lassan nő: $\\lg x=3$-hoz $x=1000$, $\\lg x=6$-hoz már $x=10^6$ kell."
]
},
"$\\sin x$, $\\cos x$ (emelt)": {
"m": "Az egységkörön körbeforgó pont koordinátái: a $\\cos x$ az első, a $\\sin x$ a második koordináta. Egy teljes kör $2\\pi$ – ezért ennyi a periódus.",
"j": [
"A koszinusz grafikonja a szinuszé $\\frac\\pi2$-vel balra tolva: $\\cos x=\\sin\\left(x+\\frac\\pi2\\right)$."
]
},
"$\\mathrm{tg}\\,x$ (emelt)": {
"m": "$\\mathrm{tg}\\,x=\\frac{\\sin x}{\\cos x}$, ezért ott nincs értelmezve, ahol $\\cos x=0$ – éppen ezeken a helyeken vannak a függőleges aszimptoták."
}
},
"transzformaciok": {
"$f(x)+c$": {
"m": "Minden függvényérték $c$-vel nagyobb lesz, így minden pont $c$-vel feljebb kerül (negatív $c$ esetén lejjebb)."
},
"$f(x+c)$": {
"m": "Miért balra? Az $f(x+c)$ az $x$ helyen azt az értéket veszi fel, amit $f$ az $x+c$ helyen – vagyis mindent $c$-vel „korábban” ér el. Pl. $x^2$ csúcsa a $0$-ban van, $(x+3)^2$ csúcsa ott, ahol $x+3=0$, azaz $x=-3$-ban.",
"j": [
"Gyors szabály: a csúcs (vagy bármely jellemző pont) oda kerül, ahol a zárójel belseje az eredeti helyet adja."
]
},
"$c\\cdot f(x)$": {
"m": "Minden függvényérték $c$-szeresére változik, a zérushelyek viszont helyben maradnak (mert $c\\cdot0=0$).",
"p": "$2\\sin x$ értékkészlete $[-2;2]$, zérushelyei ugyanott vannak, mint a $\\sin x$-éi."
},
"$|f(x)|$": {
"m": "Ahol $f(x)\\ge0$, ott semmi sem változik; ahol $f(x)<0$, ott $|f(x)|=-f(x)$, ami az $x$ tengelyre vett tükrözés.",
"j": [
"Az $f(|x|)$ más: ott a jobb oldali rész ($x\\ge0$) marad, és a bal oldalra annak tükörképe kerül az $y$ tengelyre."
]
},
"$f(ax)$ (emelt)": {
"m": "Az $f(ax)$ ugyanazt az értéket, amelyet $f$ az $x$ helyen vesz fel, már az $\\frac xa$ helyen eléri – ezért $|a|>1$ esetén minden „hamarabb” történik, és a grafikon vízszintesen összenyomódik."
},
"Sorrend (emelt)": {
"p": "$2(x-1)^2+3$ az $x^2$-ből: $1$-gyel jobbra, $2$-szeres nyújtás az $y$ tengely mentén, $3$-mal fel. A csúcs: $(1;3)$.",
"j": [
"Ha a belső kifejezés $ax+b$ alakú, előbb emeld ki $a$-t: $\\sin(2x-\\pi)=\\sin\\left(2\\left(x-\\frac\\pi2\\right)\\right)$ – tehát $\\frac\\pi2$-vel kell jobbra tolni, nem $\\pi$-vel."
]
},
"Ábrázolás értéktáblázattal": {
"p": "$f(x)=x^2-2x$: az $x=-1;0;1;2;3$ helyeken az értékek $3;0;-1;0;3$. A táblázatból látszik a csúcs $(1;-1)$ és a két zérushely, a $0$ és a $2$.",
"j": [
"Az $x$ értékeket a fontos helyek (zérushely, csúcs, törés, szakadás) köré válaszd, ne csak pozitív számokat próbálj."
]
}
},
"fuggveny-jellemzes": {
"Monotonitás": {
"m": "Szigorúan nő: ha jobbra lépsz, a grafikon mindig feljebb van. A monotonitás intervallumra vonatkozik, nem egy pontra: azt mondjuk, „a $]-\\infty;0]$ intervallumon csökken”.",
"j": [
"A (nem szigorúan) monoton növekedés a vízszintes szakaszt is megengedi: $x_1<x_2\\Rightarrow f(x_1)\\le f(x_2)$.",
"Két növekvő függvény összege is növekvő; egy növekvő és egy csökkenő függvény összegéről általában semmi sem mondható."
]
},
"Szélsőérték": {
"m": "Különböztesd meg a szélsőérték helyét ($x_0$) és értékét ($f(x_0)$): „a függvénynek az $x_0=2$ helyen minimuma van, a minimum értéke $-1$”.",
"p": "$f(x)=-(x-1)^2+5$ a $[-1;4]$ intervallumon: maximumhelye $x=1$, értéke $5$; minimuma a végpontban van: $f(4)=-4$ (mert $f(-1)=1$).",
"j": [
"Zárt intervallumon a legnagyobb és a legkisebb érték a végpontban is lehet – ezt mindig ellenőrizd.",
"Egy belső pontban lévő abszolút szélsőérték egyben helyi is, de egy helyi maximum nem feltétlenül a legnagyobb érték."
]
},
"Paritás (emelt)": {
"m": "Páros: a grafikon bal fele a jobb fele tükörképe. Páratlan: a grafikont az origó körül $180^\\circ$-kal elforgatva önmagát kapjuk. A legtöbb függvény se nem páros, se nem páratlan!",
"p": "$f(x)=x^2+x$: $f(-x)=x^2-x$, ami sem $f(x)$, sem $-f(x)$.",
"j": [
"Ha egy páratlan függvény a $0$-ban értelmezett, átmegy az origón: $f(0)=-f(0)$, tehát $f(0)=0$.",
"A $\\sqrt x$ se nem páros, se nem páratlan, mert az ÉT-je nem szimmetrikus a $0$-ra."
]
},
"Periodicitás (emelt)": {
"m": "A grafikon egy $p$ szélességű darabja ismétlődik végtelen sokszor. Ha $p$ jó, akkor $2p$, $3p$, … is jó eltolás, ezért a legkisebbet nevezzük periódusnak.",
"j": [
"A konstans függvény minden $p>0$-ra teljesíti a feltételt, de nincs legkisebb ilyen $p$ – ezért nincs periódusa."
]
},
"Korlátosság (emelt)": {
"m": "Felülről korlátos: van egy vízszintes egyenes ($y=K$), amely fölé a grafikon sosem megy. Alulról korlátos: van egy ($y=k$), amely alá sosem megy. A korlát nem egyértelmű: ha $K$ felső korlát, minden nála nagyobb szám is az.",
"p": "$x^2$ alulról korlátos ($0$ alsó korlát), felülről nem. $\\sin x$ korlátos: $-1\\le\\sin x\\le1$. $\\frac1{x^2+1}$ korlátos: $0<\\frac1{x^2+1}\\le1$.",
"j": [
"Ha egy függvénynek van minimuma, akkor alulról korlátos (a minimum egy alsó korlát). Fordítva nem: $2^x$ alulról korlátos ($0$), de minimuma nincs, mert a $0$-t sosem veszi fel.",
"Ha $f$ egy $[a;b]$ intervallumon szigorúan nő, akkor ott $f(a)$ a legkisebb és $f(b)$ a legnagyobb értéke, tehát korlátos: $f(a)\\le f(x)\\le f(b)$. Csökkenő függvénynél fordítva.",
"Zárt intervallumon folytonos függvény mindig korlátos, sőt felveszi a legnagyobb és a legkisebb értékét is (Weierstrass-tétel)."
]
},
"Konvexitás (emelt)": {
"m": "Konvex = „felfelé görbül”, mint egy tál; konkáv = „lefelé görbül”, mint egy domb. Konvex függvénynél a meredekség egyre nő, konkávnál egyre csökken.",
"j": [
"Deriválható függvénynél: $f''>0$ esetén konvex, $f''<0$ esetén konkáv; ahol a görbület vált, ott inflexiós pont van (pl. $x^3$ a $0$-ban)."
],
"ref": "fuggvenyvizsgalat"
}
},
"sorozatok": {
"Sorozat": {
"m": "A sorozat egy „számozott lista”: $a_1$ az első tag, $a_2$ a második, és így tovább. Mivel függvény, ábrázolható is – de grafikonja nem összefüggő vonal, hanem az $n=1,2,3,\\dots$ helyek fölötti pontok sora.",
"p": "A fenti rekurzív sorozat tagjai $1;3;7;15;\\dots$ – képlettel megadva $a_n=2^n-1$.",
"j": [
"Rekurzív megadásnál egy tag kiszámításához az összes előzőt ki kell számolni; a képlettel (explicit módon) megadott sorozat bármelyik tagja közvetlenül kiszámolható."
]
},
"Monotonitás (emelt)": {
"m": "Ugyanaz, mint a függvényeknél, de elég az egymás utáni tagokat összehasonlítani: ha minden tag nagyobb az előzőnél, akkor minden későbbi tag nagyobb minden korábbinál.",
"p": "$a_n=\\frac n{n+1}$: $a_{n+1}-a_n=\\frac{n+1}{n+2}-\\frac n{n+1}=\\frac1{(n+1)(n+2)}>0$, tehát szigorúan növekvő.",
"j": [
"A váltakozó előjelű sorozat (pl. $(-1)^n$) nem monoton."
]
},
"Korlátosság (emelt)": {
"m": "Szemléletesen: a sorozat összes tagja egy sávba esik – van egy szám, amely fölé (felső korlát), és egy, amely alá (alsó korlát) egyik tag sem kerül. A sorozat korlátos, ha alulról és felülről is korlátos.",
"p": "A monotonitásnál vizsgált sorozat ($\\frac12;\\frac23;\\frac34;\\dots$) szigorúan nő, ezért az első tag, $\\frac12$ alsó korlát; minden tag kisebb $1$-nél, tehát $1$ felső korlát. A sorozat korlátos: $\\frac12\\le a_n<1$.",
"j": [
"<strong>Növekvő sorozatnál az első tag alsó korlát</strong>, mert minden későbbi tag nagyobb nála ($a_1<a_2<a_3<\\dots$) – sőt ez a legnagyobb alsó korlát. <strong>Csökkenő sorozatnál az első tag felső korlát.</strong>",
"Monoton sorozatnál tehát csak a „másik” korlátot kell keresni: növekvőnél a felsőt, csökkenőnél az alsót.",
"A korlát nem egyértelmű: ha $K$ felső korlát, minden nála nagyobb szám is az. Gyakran a legkisebb felső korlátot (a pontos felső határt) keressük – a fenti példában ez az $1$, pedig egyik tag sem éri el.",
"Minden konvergens sorozat korlátos: egy idő után a tagok a határérték közelében maradnak, előtte pedig csak véges sok tag van. Fordítva nem igaz: a $(-1)^n$ korlátos, de nem konvergens.",
"Monoton és korlátos sorozat mindig konvergens: a növekvő, felülről korlátos sorozat a legkisebb felső korlátjához tart.",
"Nem korlátos például az $a_n=n^2$ (felülről nem) és az $a_n=(-2)^n$ (egyik irányból sem)."
]
},
"Konvergencia (emelt)": {
"m": "Az $\\varepsilon$ a „tűrés”: akármilyen keskeny sávot rajzolsz az $A$ köré (szélessége $2\\varepsilon$), egy idő után – az $N$-edik tag után – az összes tag a sávban van. Minél kisebb az $\\varepsilon$, általában annál nagyobb $N$ kell.",
"j": [
"A küszöbindex nem egyértelmű: ha $N$ jó, minden nagyobb szám is jó – elég egyet megadni.",
"A nem konvergens sorozat divergens: tarthat a $+\\infty$-hez ($a_n=n$), vagy „ugrálhat” ($(-1)^n$).",
"Egy sorozatnak legfeljebb egy határértéke lehet."
]
},
"Határérték-tételek (emelt)": {
"m": "A tételek miatt nem kell minden sorozatot az $\\varepsilon$-os definícióval vizsgálni: a bonyolult sorozatot ismert, egyszerű sorozatokból (pl. $\\frac1n\\to0$) rakjuk össze.",
"j": [
"Csak akkor használhatók, ha a részek külön-külön konvergensek: az $\\frac nn$ számlálója és nevezője sem konvergens, ezért előbb át kell alakítani (itt egyszerűsíteni)."
]
},
"Nevezetes határértékek": {
"j": [
"$|q|>1$ esetén $q^n$ nem konvergens; $q=1$ esetén $1$-hez tart; $q=-1$ esetén ugrál ($-1;1;-1;\\dots$).",
"$\\frac1{n^k}\\to0$ minden pozitív $k$-ra."
]
}
},
"szamtani-mertani": {
"Számtani sorozat": {
"m": "Egyenletes lépésekben halad: a grafikonja egy egyenesre illeszkedő pontsor, mert $a_n$ az $n$ lineáris függvénye ($d$ meredekséggel).",
"j": [
"$d>0$: szigorúan nő; $d<0$: szigorúan csökken; $d=0$: állandó."
]
},
"Általános tag – számtani": {
"j": [
"Két tetszőleges tag között: $a_n=a_k+(n-k)d$, pl. $a_{10}=a_4+6d$. Ha két tag ismert, ebből $d$ azonnal kijön."
]
},
"Összeg – számtani": {
"m": "Gauss ötlete: írd fel az összeget előre és visszafelé is, és add össze a két sort tagonként. Minden pár összege $a_1+a_n$, és $n$ pár van – ez $2S_n$, tehát $S_n=\\frac{a_1+a_n}2\\cdot n$.",
"p": "$1+2+\\dots+100=\\frac{1+100}2\\cdot100=5050$.",
"j": [
"Szavakkal: az összeg = (első és utolsó tag átlaga) × (a tagok száma)."
]
},
"Mértani sorozat": {
"m": "A mértani sorozat lépésenként ugyanannyiszorosára változik, ahogy a számtani ugyanannyival. Ez az exponenciális növekedés „sorozat-változata”.",
"j": [
"$a_1>0$ és $q>1$: nő; $a_1>0$ és $0<q<1$: csökken; $q<0$: váltakozó előjelű, nem monoton."
]
},
"Összeg – mértani": {
"m": "Levezetés: $S_n=a_1+a_1q+\\dots+a_1q^{n-1}$, ezt $q$-val szorozva $qS_n=a_1q+\\dots+a_1q^n$. A két sort kivonva szinte minden tag kiesik: $qS_n-S_n=a_1q^n-a_1$, innen $S_n=a_1\\frac{q^n-1}{q-1}$.",
"j": [
"$q<1$ esetén a vele egyenlő $a_1\\frac{1-q^n}{1-q}$ alak kényelmesebb (pozitív számlálóval és nevezővel számolsz)."
]
},
"Közép-tulajdonság": {
"p": "Ha $x$, $12$, $18$ számtani sorozat, akkor $12=\\frac{x+18}2$, így $x=6$. Ha $4$, $y$, $25$ pozitív tagú mértani sorozat, akkor $y=\\sqrt{4\\cdot25}=10$.",
"j": [
"Nemcsak a közvetlen szomszédokra igaz: $a_n=\\frac{a_{n-k}+a_{n+k}}2$, illetve $a_n^2=a_{n-k}\\,a_{n+k}$."
]
}
},
"vegtelen-sor": {
"Végtelen sor": {
"m": "Végtelen sok számot nem lehet szó szerint összeadni – ezért az összeget határértékként értelmezzük: kiszámoljuk az első $n$ tag összegét ($S_n$), és megnézzük, mihez közelít, ha $n$ minden határon túl nő.",
"p": "$0{,}9+0{,}09+0{,}009+\\dots$: $S_1=0{,}9$, $S_2=0{,}99$, $S_3=0{,}999$, … $\\to1$, tehát $0{,}999\\ldots=1$.",
"j": [
"Ha a tagok nem tartanak $0$-hoz, a sor biztosan nem konvergens. Fordítva nem igaz: $1+\\frac12+\\frac13+\\dots$ tagjai $0$-hoz tartanak, mégis végtelen az összeg."
]
},
"Végtelen mértani sor összege": {
"j": [
"Szakaszos tizedestört átírása: $0{,}\\overline{27}=0{,}27+0{,}0027+\\dots=\\frac{0{,}27}{1-0{,}01}=\\frac{27}{99}=\\frac3{11}$."
]
}
},
"penzugy": {
"Kamatos kamat": {
"m": "Minden évben az addigi teljes összeg (a korábbi kamatokkal együtt) kamatozik – a kamat is kamatozik, ezért az összeg mértani sorozat szerint nő, nem számtani szerint.",
"p": "$100\\,000$ Ft évi $5\\%$-kal: egyszerű kamattal 10 év után $150\\,000$ Ft lenne, kamatos kamattal $100\\,000\\cdot1{,}05^{10}\\approx162\\,889$ Ft.",
"j": [
"Ha évente többször tőkésítenek (pl. havonta), a periódusonkénti kamatláb $\\frac p{12}\\,\\%$, a periódusok száma $12n$."
]
},
"Gyűjtőjáradék": {
"m": "Minden befizetés más ideig kamatozik: év eleji befizetésnél az első $n$ évig, az utolsó $1$ évig. A végösszeg ezért egy mértani sorozat összege: $aq+aq^2+\\dots+aq^n$.",
"j": [
"Az év eleji befizetés végösszege pontosan $q$-szorosa az év végiének, mert minden befizetés egy évvel tovább kamatozik."
]
},
"Törlesztőrészlet": {
"m": "Mindent ugyanarra az időpontra, a futamidő végére számolunk át: a hitel $n$ periódus alatt $Hq^n$-re nőne, a befizetett részletek pedig a kamataikkal együtt egy gyűjtőjáradékot alkotnak. A kettőnek egyeznie kell.",
"j": [
"Az összes visszafizetett pénz $n\\cdot r$; ebből $n\\cdot r-H$ a kamat."
]
},
"THM, kockázat": {
"p": "Ha egy megtakarítás évi $6\\%$-ot hoz, de az infláció $4\\%$, a reálérték csak kb. $\\frac{1{,}06}{1{,}04}\\approx1{,}019$-szeresére, azaz kb. $1{,}9\\%$-kal nő."
}
},
"hatarertek": {
"Végesben vett véges határérték": {
"m": "A határérték azt írja le, hová „tart” a függvény a pont körül – hogy magában a pontban mi történik (vagy értelmezett-e ott egyáltalán), az nem számít.",
"j": [
"$\\frac00$ alakú kifejezésnél alakíts szorzattá és egyszerűsíts – utána már behelyettesíthetsz."
]
},
"Végtelenben vett véges határérték": {
"j": [
"Racionális törtfüggvénynél: ha a számláló és a nevező foka egyenlő, a határérték a főegyütthatók hányadosa; ha a nevezőé nagyobb, a határérték $0$."
]
},
"Tágabb értelemben vett határérték": {
"j": [
"A $\\infty$ nem szám: a „$\\lim=\\infty$” azt jelenti, hogy nincs véges határérték, de a függvény egy jól meghatározott irányba „elszáll”."
]
},
"Egyoldali határérték": {
"p": "$\\frac1x$ a $0$-ban jobbról $+\\infty$-hez, balról $-\\infty$-hez tart – mivel a kettő különbözik, $\\lim_{x\\to0}\\frac1x$ nem létezik. Hasonlóan: $\\frac{|x|}x$ jobbról $1$-hez, balról $-1$-hez tart."
},
"Folytonosság": {
"m": "Három feltétel, és mindhárom elromolhat: a függvény nincs értelmezve a pontban (lyuk); nincs határértéke (ugrás, mert a két egyoldali határérték eltér); vagy a határérték létezik, de nem egyenlő a függvényértékkel (a pont „el van mozdítva”).",
"j": [
"Az alapfüggvények az értelmezési tartományuk minden pontjában folytonosak; folytonos függvények összege, szorzata, hányadosa (ahol értelmezett) és kompozíciója is folytonos.",
"Zárt intervallumon folytonos függvény $f(a)$ és $f(b)$ között minden értéket felvesz (Bolzano-tétel) – ha $f(a)$ és $f(b)$ ellentétes előjelű, van zérushely."
]
}
},
"derivalt": {
"Differenciahányados": {
"m": "Ugyanaz, mint az átlagsebesség: a változás osztva az eltelt idővel (vagy az $x$ változásával). Grafikonon a két pontot összekötő szelő meredeksége.",
"p": "$f(x)=x^2$ az $[1;3]$ intervallumon: $\\frac{9-1}{3-1}=4$."
},
"Differenciálhányados (derivált)": {
"m": "Ha a második pontot egyre közelebb visszük az elsőhöz, a szelő egyre jobban „rásimul” a görbére, és a határhelyzete az érintő. A derivált tehát egy pont körüli „pillanatnyi” meredekség.",
"j": [
"Ha $f$ deriválható $a$-ban, akkor ott folytonos is; fordítva nem igaz (az $|x|$ a $0$-ban).",
"A deriváltfüggvény ($f'$) minden $x$-hez az ottani érintő meredekségét rendeli."
]
},
"Deriválási szabályok": {
"p": "$(3x^2-5x+7)'=6x-5$; $\\left(\\frac x{x+1}\\right)'=\\frac{1\\cdot(x+1)-x\\cdot1}{(x+1)^2}=\\frac1{(x+1)^2}$.",
"j": [
"A szorzat deriváltja nem a deriváltak szorzata: $(x\\cdot x)'=2x$, de $x'\\cdot x'=1$.",
"A hányadosszabály számlálójában a sorrend számít (elöl $f'g$), a nevező a $g$ négyzete."
]
},
"Összetett függvény": {
"m": "Ha a belső függvény $g'$-szer olyan gyorsan változik, mint $x$, a külső pedig $f'$-ször olyan gyorsan, mint a belső, akkor az egész $f'\\cdot g'$-szer olyan gyorsan.",
"p": "$\\left((2x+1)^5\\right)'=5(2x+1)^4\\cdot2=10(2x+1)^4$.",
"j": [
"Felismerés: ha egy alapfüggvényben $x$ helyén egy kifejezés áll, láncszabály kell – pl. $\\sin(3x)$, $\\sqrt{x^2+1}$, $(x^2-1)^3$."
]
},
"Nevezetes deriváltak": {
"m": "Bizonyítás ($(x^n)'=nx^{n-1}$, $n\\in\\mathbb{N}^+$): a differenciahányados $\\dfrac{x^n-a^n}{x-a}$; az $x^n-a^n=(x-a)(x^{n-1}+x^{n-2}a+\\dots+a^{n-1})$ azonossággal egyszerűsítve ($x\\ne a$) $x^{n-1}+x^{n-2}a+\\dots+a^{n-1}$ marad, és $x\\to a$ esetén mind az $n$ tag $a^{n-1}$-hez tart, tehát $f'(a)=na^{n-1}$.",
"j": [
"Az $(x^n)'=nx^{n-1}$ törtkitevőre és negatív kitevőre is igaz: $(\\sqrt x)'=\\left(x^{\\frac12}\\right)'=\\frac1{2\\sqrt x}$, $\\left(\\frac1x\\right)'=(x^{-1})'=-\\frac1{x^2}$."
]
}
},
"fuggvenyvizsgalat": {
"Érintő egyenlete": {
"m": "Ez az egyenes pont-meredekség alakja: az érintő átmegy az $(a;f(a))$ ponton, és a meredeksége $f'(a)$.",
"j": [
"Lépések: 1) $f(a)$, 2) $f'(x)$ és $f'(a)$, 3) behelyettesítés. Vízszintes érintő ott van, ahol $f'(a)=0$."
]
},
"Monotonitás": {
"m": "Ha egy intervallumon minden érintő „felfelé” mutat (pozitív a meredeksége), a függvény ott nő.",
"j": [
"A monotonitási intervallumokhoz keresd meg $f'$ zérushelyeit, és vizsgáld $f'$ előjelét az általuk határolt intervallumokon (táblázat).",
"Ha $f'\\ge0$ és csak elszigetelt pontokban $0$, a függvény még szigorúan nő: $x^3$ deriváltja a $0$-ban $0$, mégis mindenhol nő."
]
},
"Szélsőérték": {
"m": "Szélsőértéknél (belső pontban) az érintő vízszintes – ezért szükséges, hogy $f'(a)=0$. De nem elégséges: $x^3$-nál $f'(0)=0$, mégsincs szélsőérték, mert $f'$ nem vált előjelet (előtte is, utána is pozitív).",
"j": [
"Zárt intervallumon a végpontokat is meg kell vizsgálni."
]
},
"Konvexitás, inflexió": {
"m": "$f''$ az $f'$ deriváltja: ha $f''>0$, a meredekség nő, a görbe „felfelé kanyarodik” (konvex).",
"j": [
"Inflexiós pontban $f''(a)=0$ (ha létezik), de ez sem elégséges: $x^4$-nél $f''(0)=0$, mégis végig konvex."
]
}
},
"integral": {
"Kétoldali közelítés": {
"m": "A görbe vonalú alakzat területét téglalapokkal „szorítjuk közre”: az alsó összeg biztosan kevesebb, a felső biztosan több a valódi területnél. Finomabb felosztásnál a kettő közelebb kerül egymáshoz.",
"p": "$f(x)=x^2$ a $[0;1]$-en, $n=2$: $s_2=\\frac12\\cdot0+\\frac12\\cdot\\frac14=\\frac18$, $S_2=\\frac12\\cdot\\frac14+\\frac12\\cdot1=\\frac58$. A pontos érték, $\\frac13$, valóban közéjük esik."
},
"Határozott integrál": {
"j": [
"Az integrál előjeles terület: ahol a grafikon az $x$ tengely alatt van, ott negatívan számít. Ha a valódi területet kérdezik, ezeket a részeket külön kell kiszámolni, abszolút értékben."
]
},
"Tulajdonságok": {
"j": [
"Ha $a=b$, az integrál $0$; a határok felcserélése előjelet vált: $\\int_b^af=-\\int_a^bf$."
]
},
"Primitív függvény": {
"m": "A primitív függvény keresése a deriválás „visszafelé”: azt a függvényt keressük, amelynek a deriváltja az adott függvény. Mivel a konstans deriváltja $0$, a primitív függvény csak egy konstans erejéig egyértelmű.",
"p": "$f(x)=3x^2$ primitív függvényei: $x^3$, $x^3+5$, $x^3-\\pi$, … – általában $x^3+C$.",
"j": [
"Mindig ellenőrizhetsz: deriváld a kapott függvényt, és az eredetit kell kapnod."
]
},
"Integrálfüggvény": {
"m": "$I(x)$ a görbe alatti terület $a$-tól $x$-ig. Ha $x$-et egy kicsit, $h$-val növeled, a terület körülbelül egy $h$ szélességű, $f(x)$ magasságú csíkkal nő – ezért a terület változási sebessége éppen $f(x)$."
},
"Newton–Leibniz-tétel": {
"m": "A határozott integrálhoz (területhez) nem kell téglalapokkal közelíteni: elég egy primitív függvény két végpontbeli értékének különbsége. A $C$ konstans a kivonásnál kiesik, ezért bármelyik primitív függvény jó.",
"p": "Az $y=x$ és az $y=x^2$ közötti terület: a metszéspontok $0$ és $1$, köztük $x\\ge x^2$, tehát $\\int_0^1(x-x^2)\\,dx=\\left[\\frac{x^2}2-\\frac{x^3}3\\right]_0^1=\\frac16$."
},
"Alap-primitív függvények": {
"j": [
"Lineáris belső függvénynél osztani kell a belső deriválttal: $\\int\\cos(2x)\\,dx=\\frac{\\sin2x}2+C$, $\\int(3x+1)^4\\,dx=\\frac{(3x+1)^5}{15}+C$.",
"Az $n=-1$ eset azért kimarad, mert ott a nevező $0$ lenne: $\\int\\frac1x\\,dx=\\ln|x|+C$."
]
}
},
"terelemek": {
"Alapfogalom, axióma": {
"m": "Valahol el kell kezdeni: ha mindent korábbi fogalmakkal akarnánk definiálni, végtelen láncot kapnánk. Ezért néhány fogalmat (pont, egyenes, sík) alapnak fogadunk el, és a tulajdonságaikat axiómák rögzítik.",
"j": [
"Szóbelin a sorrend: alapfogalom → axióma → definíció → tétel → bizonyítás."
]
},
"Szögek": {
"p": "Két párhuzamos egyenest egy harmadik metsz: ha az egyik szög $70^\\circ$, akkor a vele egyállású szög és a váltószöge is $70^\\circ$, a mellékszöge $110^\\circ$.",
"j": [
"A pótszög $90^\\circ$-ra, a kiegészítő szög $180^\\circ$-ra egészít ki: a $35^\\circ$ pótszöge $55^\\circ$, kiegészítő szöge $145^\\circ$."
]
},
"Távolság": {
"m": "A távolság mindig a legrövidebb út, és ez a merőleges: a merőleges szakasz egy derékszögű háromszög befogója, bármely más szakasz az átfogó – az pedig hosszabb.",
"j": [
"Kör és vele közös pont nélküli egyenes távolsága: a középpont és az egyenes távolsága mínusz a sugár."
]
},
"Hajlásszög": {
"m": "A hajlásszög mindig $0^\\circ$ és $90^\\circ$ közé esik (a kisebbik szög). Egyenes és sík szögénél azért kell a vetület, mert az egyenes a sík különböző egyeneseivel különböző szögeket zár be – ezek közül a vetülettel bezárt a legkisebb.",
"j": [
"Párhuzamos egyenesek hajlásszöge $0^\\circ$; a síkra merőleges egyenes hajlásszöge $90^\\circ$."
]
},
"Kitérő egyenesek (emelt)": {
"p": "Kockában az alaplap egyik éle és a fedőlap egy rá merőleges, vele közös csúcs nélküli éle kitérő; hajlásszögük $90^\\circ$, távolságuk az élhossz.",
"j": [
"A távolságot a közös merőleges (normáltranszverzális) adja – szemléletesen a „legrövidebb híd” a két egyenes között."
]
},
"Merőleges vetítés (emelt)": {
"m": "A vetület „árnyék”: ha fentről merőlegesen világítunk, egy ferde szakasz árnyéka rövidebb nála. A szakasz, az árnyéka és a végpontból a síkra bocsátott merőleges derékszögű háromszöget alkot, amelyben a vetület a szög melletti befogó.",
"j": [
"Ha a szakasz párhuzamos a síkkal, a vetülete ugyanolyan hosszú ($\\cos0^\\circ=1$); ha merőleges rá, a vetülete egy pont ($\\cos90^\\circ=0$)."
]
}
},
"ponthalmazok": {
"Kör, gömb": {
"m": "A kör (a térben a gömb) pontosan azokból a pontokból áll, amelyek a középponttól $r$ távolságra vannak. A belső pontok távolsága kisebb $r$-nél, a külsőké nagyobb.",
"j": [
"Szerkesztési feladatban az „adott ponttól adott távolságra van” feltétel mindig kört ad."
]
},
"Szakaszfelező merőleges": {
"m": "Miért egyenes? Ha $P$ egyenlő távolságra van $A$-tól és $B$-től, akkor az $ABP$ háromszög egyenlő szárú, és a csúcsából húzott magasság felezi az alapot – tehát $P$ az $AB$ felezőpontjában állított merőlegesen van.",
"j": [
"A háromszög oldalfelező merőlegesei ezért egy pontban metszik egymást: ez a pont mindhárom csúcstól egyenlő távolságra van (a körülírt kör középpontja)."
]
},
"Szögfelező": {
"m": "Pont és szár távolsága a merőleges szakasz hossza. A szögfelező egy pontjából a két szárra bocsátott merőlegesek egyenlők, mert a két keletkező derékszögű háromszög egybevágó.",
"j": [
"A háromszög belső szögfelezőinek metszéspontja mindhárom oldaltól egyenlő távolságra van: ez a beírt kör középpontja."
]
},
"Parabola (emelt)": {
"m": "Minden pontja ugyanolyan messze van a fókusztól, mint a vezéregyenestől. A csúcs a fókusz és a vezéregyenes között félúton van, mindkettőtől $\\frac p2$ távolságra.",
"j": [
"A parabolatükör a tengellyel párhuzamosan érkező sugarakat a fókuszba veri vissza – innen a „fókusz” név."
],
"ref": "koord-kor-parabola"
},
"Ponthalmaz koordináta-rendszerben": {
"p": "$x^2+y^2\\le4$ és $y\\ge0$ együtt: a $2$ sugarú, origó középpontú körlap felső fele.",
"j": [
"Az $|x|\\le1$ a $-1\\le x\\le1$ feltétel: két függőleges egyenes közötti sáv. Az $|x|+|y|\\le1$ egy csúcsára állított négyzet, csúcsai $(\\pm1;0)$ és $(0;\\pm1)$."
]
}
},
"egybevagosag": {
"Geometriai transzformáció (emelt)": {
"m": "A transzformáció egy szabály, amely a sík minden pontját valahová áthelyezi. Ugyanúgy függvény, mint az $f(x)=2x$, csak számok helyett pontokhoz rendel pontokat.",
"j": [
"Fixpont: amelyet a transzformáció helyben hagy (tükrözésnél a tengely pontjai, forgatásnál a középpont)."
]
},
"Egybevágósági transzformáció": {
"m": "Szemléletesen: az alakzatot „kivágjuk és máshová tesszük” (esetleg megfordítva) – sem a mérete, sem az alakja nem változik.",
"j": [
"Minden síkbeli egybevágósági transzformáció előáll legfeljebb három tengelyes tükrözés egymásutánjaként."
]
},
"Definíciók (emelt)": {
"j": [
"A középpontos tükrözés ugyanaz, mint a $180^\\circ$-os forgatás a középpont körül.",
"Két párhuzamos tengelyre való tükrözés egymásutánja eltolás: a tengelyekre merőlegesen, a távolságuk kétszeresével."
]
},
"Irányítás": {
"m": "Irányítás: a háromszög csúcsainak körüljárási iránya ($A\\to B\\to C$ az óramutatóval egyező vagy ellentétes). A tengelyes tükrözés ezt megfordítja, mint a tükörkép: a jobb kézből bal kéz lesz.",
"j": [
"Két irányításváltó transzformáció egymásutánja irányítástartó – ezért lesz két tükrözésből forgatás vagy eltolás."
]
},
"Háromszögek egybevágósági alapesetei": {
"m": "Az alapesetek azt mondják meg, mely adatok határozzák meg egyértelműen a háromszöget: ezekből az adatokból csak egyféle (egymással egybevágó) háromszög szerkeszthető.",
"j": [
"Miért kell a 4. esetben a „nagyobbikkal szemközti” szög? Ha a kisebbik oldallal szemközti szög adott, két különböző háromszög is lehet – ez a szinusztétel kétértelmű esete.",
"Három szög egyenlősége nem elég, az csak hasonlóságot jelent."
],
"ref": "sin-cos-tetel"
},
"Síkidomok egybevágósága (emelt)": {
"j": [
"Sokszögeknél az oldalak egyenlősége önmagában nem elég: egy négyzet és egy ugyanakkora oldalú rombusz oldalai egyenlők, mégsem egybevágók – a szögeknek is egyezniük kell."
]
},
"Szimmetria": {
"p": "A négyzetnek 4 szimmetriatengelye van, középpontosan szimmetrikus, és $90^\\circ$-os forgatásra is önmagába megy; a szabályos háromszögnek 3 tengelye van, de középpontosan nem szimmetrikus.",
"j": [
"A szabályos $n$-szögnek $n$ szimmetriatengelye van; középpontosan szimmetrikus, ha $n$ páros."
]
},
"Térbeli transzformációk (emelt)": {
"j": [
"A kockának 9 szimmetriasíkja van: 3 a lapokkal párhuzamos, 6 két szemközti élen átmenő."
]
}
},
"hasonlosag": {
"Középpontos hasonlóság (emelt def.)": {
"m": "Mint egy vetítő: a középpontból ($O$) induló félegyeneseken minden pont $|\\lambda|$-szor messzebb kerül. Negatív $\\lambda$ esetén a kép az $O$ túloldalára kerül.",
"j": [
"$\\lambda=-1$ a középpontos tükrözés, $\\lambda=1$ az identitás (minden pont helyben marad)."
]
},
"Hasonlósági transzformáció (emelt def.)": {
"m": "A hasonló alakzatok „ugyanolyan alakúak”, csak a méretük és a helyzetük lehet más: a középpontos hasonlóság a méretet, az egybevágóság a helyzetet állítja be.",
"j": [
"Bármely két kör, bármely két négyzet és bármely két szabályos háromszög hasonló; két téglalap viszont csak akkor, ha oldalaik aránya egyezik."
]
},
"Tulajdonságok": {
"j": [
"Hasonló háromszögekben nemcsak az oldalak, hanem minden megfelelő szakasz (magasság, súlyvonal, beírt kör sugara) aránya $\\lambda$."
]
},
"Hasonlósági alapesetek": {
"p": "Ha egy háromszögben az egyik oldallal párhuzamos egyenest húzunk, a levágott kis háromszög hasonló az eredetihez: a két új szög egyállású szög, tehát egyenlő.",
"j": [
"A gyakorlatban a „két szög egyenlő” eset a leggyakoribb: keress közös szöget, csúcsszöget, váltó- vagy egyállású szögeket."
]
},
"Terület- és térfogatarány": {
"m": "A terület két irányban nyúlik ($\\lambda\\cdot\\lambda$), a térfogat háromban ($\\lambda\\cdot\\lambda\\cdot\\lambda$). Egy kétszeres élű kockát $2\\cdot2\\cdot2=8$ eredeti kocka tölt ki.",
"j": [
"Visszafelé: ha a térfogatarány $27$, a hasonlóság aránya $\\sqrt[3]{27}=3$, a felszíneké $9$."
]
},
"Párhuzamos szelők tétele (emelt)": {
"p": "Egy szög egyik szárán $OA=4$, $AB=6$, a másikon $OA'=6$; ha $AA'\\parallel BB'$, akkor $A'B'=9$, mert $\\frac46=\\frac69$.",
"j": [
"Vigyázz: a párhuzamos szakaszok aránya ($\\frac{AA'}{BB'}$) a csúcstól mért teljes szakaszok arányával ($\\frac{OA}{OB}$) egyenlő, nem a szár darabjainak arányával ($\\frac{OA}{AB}$)."
]
},
"Belső szögfelező tétel (emelt)": {
"m": "A szemközti oldal két darabja úgy aránylik egymáshoz, mint a két szomszédos oldal: a hosszabb oldal felőli darab a hosszabb. Bizonyítás párhuzamossal: húzz $B$-n át párhuzamost a $CD$ szögfelezővel; ez az $AC$ egyenesét $E$-ben metszi. $CEB\\angle=ACD\\angle$ (egyállású), $CBE\\angle=DCB\\angle$ (váltószög) és $ACD\\angle=DCB\\angle$ (szögfelező), ezért $CEB\\triangle$ egyenlő szárú: $CE=CB=a$. A párhuzamos szelők tétele az $A$ csúcsú szögre: $\\frac{AD}{DB}=\\frac{AC}{CE}=\\frac ba$.",
"j": [
"Bizonyítás területtel: az $ADC$ és $DBC$ háromszögnek közös a $C$-ből induló magassága, így területük aránya $\\frac{AD}{DB}$; ugyanakkor $\\frac12b\\cdot CD\\sin\\frac\\gamma2$ és $\\frac12a\\cdot CD\\sin\\frac\\gamma2$ a területük, tehát az arány $\\frac ba$ is."
]
}
},
"haromszogek": {
"Csoportosítás": {
"j": [
"Az oldalakból is eldönthető: ha $c$ a legnagyobb oldal, akkor $a^2+b^2>c^2$ esetén hegyesszögű, $a^2+b^2=c^2$ esetén derékszögű, $a^2+b^2<c^2$ esetén tompaszögű."
]
},
"Alapösszefüggések": {
"m": "Háromszög-egyenlőtlenség szemléletesen: két pont között az egyenes út a legrövidebb – $A$-ból $B$-be közvetlenül rövidebb, mint $C$-n keresztül.",
"p": "$3$, $4$ és $8$ hosszú szakaszokból nem lehet háromszöget szerkeszteni, mert $3+4<8$.",
"j": [
"Elég azt ellenőrizni, hogy a két kisebb oldal összege nagyobb-e a legnagyobbnál.",
"A külső szög tétele a szögösszegből jön: $\\alpha+\\beta+\\gamma=180^\\circ$ és $\\gamma+\\gamma'=180^\\circ$, tehát $\\gamma'=\\alpha+\\beta$."
]
},
"Oldalfelező merőlegesek – körülírt kör": {
"m": "Az oldalfelező merőleges minden pontja a két végponttól egyenlő távolságra van; a metszéspont ezért mindhárom csúcstól egyenlő távolságra van – ez a körülírt kör középpontja, a távolság a sugár ($R$). (Két felezőmerőleges biztosan metszi egymást, mert nem párhuzamosak.)",
"j": [
"Hegyesszögű háromszögben a középpont belül, derékszögűben az átfogón, tompaszögűben kívül van."
]
},
"Belső szögfelezők – beírt kör": {
"m": "A szögfelező minden pontja a két szártól egyenlő távolságra van; a metszéspont ezért mindhárom oldaltól egyenlő távolságra van – ez a beírt kör középpontja, a távolság a sugár ($r$).",
"j": [
"A beírt kör középpontja mindig a háromszög belsejében van."
]
},
"Magasságpont": {
"m": "Bizonyítás (emelt): húzz mindhárom csúcson át párhuzamost a szemközti oldallal. A keletkező nagy háromszög oldalainak felezőpontja éppen $A$, $B$ és $C$ (a paralelogrammák szemközti oldalai egyenlők). Az eredeti háromszög magasságvonalai merőlegesek a nagy háromszög oldalaira, és átmennek a felezőpontjukon, tehát ezek a nagy háromszög oldalfelező merőlegesei – azokról pedig tudjuk, hogy egy pontban metszik egymást.",
"j": [
"Hegyesszögű háromszögben belül, derékszögűben a derékszögű csúcsban, tompaszögűben kívül van (ott a magasságvonalak meghosszabbításai metszik egymást)."
]
},
"Súlyvonalak – súlypont": {
"m": "A súlypont a háromszög „egyensúlyi pontja”: ha kartonból kivágod, a súlypontban alátámasztva vízszintesen egyensúlyban marad. A $2:1$ arány azt jelenti, hogy a súlypont a súlyvonal oldal felőli harmadolópontja. A bizonyítás kulcsa (emelt): két súlyvonal talppontját összekötve középvonalat kapsz, amely párhuzamos a harmadik oldallal és fele akkora. Így a két súlyvonal metszéspontjánál két hasonló háromszög keletkezik, arányuk $2:1$. A részletes levezetés az Ellenőrizd magad gyakorlófeladatai között van.",
"p": "Ha egy súlyvonal $12$ cm, a súlypont a csúcstól $8$ cm-re, az oldal felezőpontjától $4$ cm-re van.",
"j": [
"A három súlyvonal a háromszöget hat egyenlő területű részre bontja."
]
},
"Középvonal": {
"m": "A középvonal által levágott kis háromszög az eredeti fele akkora mása (hasonlóság, $\\lambda=\\frac12$) – ezért párhuzamos a harmadik oldallal és fele akkora.",
"j": [
"A három középvonal az eredeti háromszöget négy egybevágó, az eredetihez hasonló háromszögre bontja."
]
},
"Pitagorasz-tétel és megfordítása": {
"m": "Szemléletesen: az átfogóra rajzolt négyzet területe egyenlő a két befogóra rajzolt négyzet területének összegével. Bizonyítás: egy $a+b$ oldalú négyzetet kétféleképpen bontunk fel: 4 egybevágó derékszögű háromszögre és egy $c$ oldalú négyzetre, illetve 4 háromszögre, egy $a$ és egy $b$ oldalú négyzetre. A 4 háromszöget elhagyva $c^2=a^2+b^2$. Megfordítás: szerkesszünk egy $a$, $b$ befogójú derékszögű háromszöget; átfogója a tétel szerint $\\sqrt{a^2+b^2}=c$. A két háromszög három oldala egyenlő, tehát egybevágók, így az eredetiben is derékszög van.",
"p": "Érdemes felismerni a pitagoraszi számhármasokat: $3;4;5$, $5;12;13$, $8;15;17$ és ezek többszöröseit ($6;8;10$).",
"j": [
"A megfordítással dönthető el, hogy egy háromszög derékszögű-e: a $7;24;25$ oldalú derékszögű, mert $49+576=625$."
]
},
"Magasságtétel, befogótétel (emelt)": {
"m": "Mindkettő abból következik, hogy az átfogóhoz tartozó magasság a háromszöget két, az eredetihez hasonló kisebb derékszögű háromszögre bontja – a megfelelő oldalak arányából adódnak a képletek: $\\frac mp=\\frac qm$, ebből $m^2=pq$; $\\frac pa=\\frac ac$, ebből $a^2=cp$.",
"j": [
"A befogótételből a Pitagorasz-tétel is kijön: $a^2+b^2=cp+cq=c(p+q)=c^2$."
]
}
},
"negyszog-sokszog": {
"Speciális négyszögek": {
"m": "A négyszögek „családfája”: a négyzet a legspeciálisabb – egyszerre téglalap, rombusz, paralelogramma, deltoid és trapéz is. Ami egy tágabb csoportra igaz, az a szűkebbre is igaz.",
"j": [
"A rombusz olyan paralelogramma, amely deltoid is – ezért az átlói merőlegesek és felezik egymást.",
"A definíció szerint a paralelogramma is trapéz, hiszen van két párhuzamos oldala."
]
},
"Szögösszegek": {
"m": "Egy csúcsból az összes átlót behúzva az $n$-szög $n-2$ háromszögre bomlik, és mindegyik szögösszege $180^\\circ$.",
"j": [
"Külső szögösszeg: ha körbesétálsz a sokszög kerületén, minden csúcsnál a külső szöggel fordulsz – a végére pontosan egy teljes fordulatot ($360^\\circ$) teszel."
]
},
"Átlók száma": {
"p": "Hány oldalú az a konvex sokszög, amelynek 20 átlója van? $\\frac{n(n-3)}2=20\\Rightarrow n^2-3n-40=0\\Rightarrow n=8$."
},
"Szabályos sokszög": {
"p": "A szabályos hatszög belső szöge $\\frac{4\\cdot180^\\circ}6=120^\\circ$, külső szöge $\\frac{360^\\circ}6=60^\\circ$.",
"j": [
"A szabályos hatszög 6 szabályos háromszögre bontható, oldala egyenlő a körülírt kör sugarával."
]
},
"Húrnégyszög (emelt)": {
"m": "Miért $180^\\circ$? A két szemközti szög kerületi szög, és a hozzájuk tartozó két ív együtt a teljes kört adja: a középponti szögeik összege $360^\\circ$, a kerületi szögeké ennek a fele.",
"j": [
"Minden téglalap és minden egyenlő szárú trapéz húrnégyszög; a nem téglalap paralelogramma nem az."
]
},
"Érintőnégyszög (emelt)": {
"m": "Külső pontból húzott két érintőszakasz egyenlő, így minden csúcsból két egyenlő érintőszakasz indul. Az $a+c$ és a $b+d$ összeg is ugyanazt a négy érintőszakasz-hosszt tartalmazza, ezért egyenlők.",
"j": [
"Minden rombusz (így minden négyzet) és minden deltoid érintőnégyszög."
]
}
},
"kor-geometria": {
"A kör részei": {
"j": [
"Körcikk: „pizzaszelet” (két sugár és egy ív határolja); körszelet: a húr által levágott rész (húr és ív határolja).",
"Az átmérő a kör leghosszabb húrja."
]
},
"Érintő": {
"m": "Az érintőnek egyetlen közös pontja van a körrel. Bizonyítás (emelt, indirekt): ha az $E$ pontbeli érintő nem lenne merőleges az $OE$ sugárra, akkor az $O$-ból rá bocsátott merőleges $T$ talppontja $E$-től különbözne, és $OT<OE=r$ lenne (a befogó rövidebb az átfogónál). Ekkor $T$ a kör belsejében lenne, és az egyenes két pontban metszené a kört – ez ellentmondás.",
"j": [
"Külső pontból húzott érintőszakasz hossza Pitagorasz-tétellel $\\sqrt{d^2-r^2}$, ahol $d$ a pont és a középpont távolsága.",
"Az érintőszakaszok egyenlőségének bizonyítása (emelt): a $P$ pontból húzott érintők érintési pontja legyen $E_1$ és $E_2$. Az $OE_1P$ és az $OE_2P$ háromszög derékszögű, átfogójuk közös ($OP$), egyik befogójuk egyenlő ($r$), tehát egybevágók, így $PE_1=PE_2$."
]
},
"Radián (emelt)": {
"m": "A radián a szöget „hosszban” méri: az egységkör kerülete $2\\pi$, ezért $360^\\circ=2\\pi$ rad. Így a szög és az ív kapcsolata a lehető legegyszerűbb: $i=r\\alpha$.",
"j": [
"Gyakori értékek: $30^\\circ=\\frac\\pi6$, $45^\\circ=\\frac\\pi4$, $60^\\circ=\\frac\\pi3$, $90^\\circ=\\frac\\pi2$."
]
},
"Ív és körcikk": {
"m": "Az ív és a körcikk egyenesen arányos a középponti szöggel: az $\\frac\\alpha{360^\\circ}$ arány megmondja, a teljes kör hányad részéről van szó.",
"p": "Egy $60^\\circ$-os, $6$ cm sugarú körcikk íve $12\\pi\\cdot\\frac16=2\\pi\\approx6{,}28$ cm, területe $36\\pi\\cdot\\frac16=6\\pi\\approx18{,}85\\ \\text{cm}^2$."
},
"Kerületi és középponti szög tétele (emelt)": {
"m": "Ha a középpont a kerületi szög szárai között van, húzd be a csúcson átmenő átmérőt: két egyenlő szárú háromszög keletkezik (a szárak sugarak). Mindegyik külső szöge – a középponti szög egy-egy része – a kerületi szög megfelelő részének kétszerese. A másik két eset: ha a középpont a kerületi szög egyik szárán van, az $OCB$ háromszög egyenlő szárú, és a középponti szög ennek külső szöge, $2\\gamma$; ha a középpont a szögtartományon kívül van, ugyanígy az átmérővel, de különbséggel.",
"p": "Ha egy ívhez tartozó középponti szög $100^\\circ$, akkor minden hozzá tartozó kerületi szög $50^\\circ$."
},
"Kerületi szögek tétele (emelt)": {
"j": [
"Egy húr a kör két különböző ívén lévő pontokból általában különböző szögben látszik, és ez a két szög $180^\\circ$-ra egészíti ki egymást (ezért húrnégyszög a négyszög)."
]
},
"Látókör (emelt)": {
"m": "A kerületi szögek tételéből: egy körív minden pontjából az $AB$ húr ugyanakkora szögben látszik. Ezért az „$\\alpha$ szögben látszik” feltétel körívet ad – és az $AB$ egyenes másik oldalán ennek tükörképét.",
"j": [
"Szerkesztéskor a körív középpontja az $AB$ felezőmerőlegesén van, és a hozzá tartozó középponti szög $2\\alpha$."
]
},
"Thalész-tétel és megfordítása": {
"m": "Kösd össze a $C$ pontot a középponttal: két egyenlő szárú háromszög keletkezik (a szárak sugarak). Az alapon fekvő szögeik egyenlők, a nagy háromszög szögösszegéből $2\\alpha+2\\beta=180^\\circ$, tehát a $C$-nél lévő szög $\\alpha+\\beta=90^\\circ$. A megfordítás bizonyítása (emelt): legyen az $ABC$ háromszögben $C$-nél derékszög, és tükrözd $C$-t az $AB$ átfogó $F$ felezőpontjára. Az $ACBC^{\\prime}$ négyszög átlói felezik egymást, tehát paralelogramma, és mivel van derékszöge, téglalap. A téglalap átlói egyenlők, ezért $FA=FB=FC$: a $C$ pont rajta van az $AB$ átmérőjű körön.",
"j": [
"A Thalész-tétel a kerületi és középponti szög tételének speciális esete: az átmérőhöz tartozó középponti szög $180^\\circ$, a kerületi szög ennek a fele.",
"Alkalmazás: derékszög szerkesztése, illetve külső pontból érintő szerkesztése – az érintési pont azon a Thalész-körön van, amelynek átmérője a pontot a középponttal összekötő szakasz."
]
}
},
"vektorok": {
"Vektor": {
"m": "A vektor nem egy konkrét szakasz, hanem egy „eltolás”: mennyit és merre kell mozdulni. Ezért minden egyenlő hosszú, egyirányú irányított szakasz ugyanazt a vektort jelöli, bárhol van is.",
"j": [
"Egy pont helyvektora az origóból a pontba mutató vektor – koordinátái megegyeznek a pont koordinátáival."
]
},
"Műveletek": {
"m": "Összeadás: előbb az egyik eltolást végzed el, utána a másikat – az összeg a kettő együtt (háromszögszabály). Közös kezdőpontból felmérve az $\\vec a-\\vec b$ a $\\vec b$ végpontjából az $\\vec a$ végpontjába mutat.",
"p": "$\\overrightarrow{AB}=\\vec b-\\vec a$, ahol $\\vec a$ és $\\vec b$ az $A$ és a $B$ pont helyvektora."
},
"Műveleti azonosságok (emelt)": {
"j": [
"Ezek miatt lehet a vektorokkal ugyanúgy számolni, mint a számokkal: zárójelet felbontani, kiemelni, rendezni."
]
},
"Koordináták": {
"p": "$\\vec a(3;-1)$, $\\vec b(-2;4)$: $\\vec a+\\vec b=(1;3)$, $2\\vec a-\\vec b=(8;-6)$, $|\\vec a|=\\sqrt{10}$.",
"j": [
"Az $\\vec i(1;0)$ és a $\\vec j(0;1)$ egységvektorok; az $\\vec a(a_1;a_2)$ azt jelenti: $a_1$-et lépünk jobbra és $a_2$-t fel."
]
},
"Vektorfelbontás (emelt)": {
"m": "A sík kétdimenziós: két nem párhuzamos irány már „kifeszíti”, vagyis bármely vektor elérhető úgy, hogy az egyik irányban $\\alpha$-t, a másikban $\\beta$-t lépünk. A koordináták is ilyen felbontást adnak, $\\vec i$ és $\\vec j$ szerint.",
"p": "$\\vec c(5;1)$ felbontása $\\vec a(1;1)$ és $\\vec b(1;-1)$ szerint: $\\alpha+\\beta=5$ és $\\alpha-\\beta=1$, tehát $\\vec c=3\\vec a+2\\vec b$."
},
"Skaláris szorzat (emelt)": {
"m": "A skaláris szorzat egy szám, amely azt méri, mennyire mutat a két vektor „egy irányba”: hegyesszögnél pozitív, derékszögnél $0$, tompaszögnél negatív.",
"j": [
"Szemléletesen: $\\vec a\\cdot\\vec b$ az $|\\vec a|$ és a $\\vec b$ vektor $\\vec a$ egyenesére eső (előjeles) vetületének szorzata.",
"A $(\\vec a\\cdot\\vec b)\\vec c$ egy $\\vec c$ irányú vektor, az $\\vec a(\\vec b\\cdot\\vec c)$ pedig $\\vec a$ irányú – a zárójelek nem helyezhetők át."
]
},
"Koordinátákból (emelt)": {
"m": "Bizonyítás: ha a vektorok párhuzamosak vagy valamelyik nullvektor, külön ellenőrizhető. Egyébként vegyük fel őket közös kezdőpontból: $\\vec a$, $\\vec b$ és $\\vec a-\\vec b$ háromszöget alkot. Koszinusztétel: $|\\vec a-\\vec b|^2=|\\vec a|^2+|\\vec b|^2-2|\\vec a||\\vec b|\\cos\\gamma$. Koordinátákkal: $(a_1-b_1)^2+(a_2-b_2)^2=a_1^2+a_2^2+b_1^2+b_2^2-2|\\vec a||\\vec b|\\cos\\gamma$. Kifejtve és egyszerűsítve: $-2a_1b_1-2a_2b_2=-2|\\vec a||\\vec b|\\cos\\gamma$, tehát $|\\vec a||\\vec b|\\cos\\gamma=a_1b_1+a_2b_2$.",
"p": "$\\vec a(1;2)$ és $\\vec b(4;-2)$: $\\vec a\\cdot\\vec b=4-4=0$, tehát merőlegesek.",
"j": [
"Szög: $\\vec a(1;0)$ és $\\vec b(1;1)$ esetén $\\cos\\gamma=\\frac1{1\\cdot\\sqrt2}$, tehát $\\gamma=45^\\circ$."
]
},
"$90^\\circ$-os elforgatott (emelt)": {
"m": "Ellenőrzés skaláris szorzattal: $(a_1;a_2)\\cdot(-a_2;a_1)=-a_1a_2+a_2a_1=0$, tehát valóban merőleges, és a hossza is ugyanaz.",
"j": [
"Így kapod egy egyenes normálvektorát az irányvektorából (és fordítva)."
],
"ref": "koord-pont-egyenes"
}
},
"szogfuggvenyek": {
"Hegyesszögek": {
"m": "Hasonló derékszögű háromszögekben az oldalarányok azonosak, ezért ezek az arányok csak a szögtől függenek – így tekinthetők a szög függvényének.",
"p": "Egy $5$ m hosszú létra a talajjal $70^\\circ$-os szöget zár be: a falon $5\\sin70^\\circ\\approx4{,}70$ m magasra ér.",
"j": [
"Mivel a befogó rövidebb az átfogónál, hegyesszögre $0<\\sin\\alpha<1$ és $0<\\cos\\alpha<1$; a tangens bármilyen pozitív szám lehet.",
"Szög visszakeresése számológéppel: ha $\\cos\\alpha=0{,}3$, a $\\cos^{-1}$ gomb adja meg a szöget: $\\alpha\\approx72{,}54^\\circ$ (a gép fok, azaz DEG módban legyen). A $\\sin^{-1}$ gomb pozitív értékre mindig hegyesszöget ad; ha a szög tompaszög is lehet, a másik megoldás $180^\\circ-\\alpha$."
]
},
"Összefüggések": {
"m": "A $\\sin^2\\alpha+\\cos^2\\alpha=1$ a Pitagorasz-tétel egységnyi átfogójú derékszögű háromszögben (vagy az egységkörön: a pont távolsága az origótól $1$).",
"j": [
"Egy szögfüggvényből a többi: ha $\\cos\\alpha=\\frac{12}{13}$ és $\\alpha$ hegyesszög, akkor $\\sin\\alpha=\\sqrt{1-\\frac{144}{169}}=\\frac5{13}$ és $\\mathrm{tg}\\,\\alpha=\\frac5{12}$."
]
},
"Nevezetes szögek": {
"m": "Két háromszögből olvashatók le: a szabályos háromszög felezésével kapott $30^\\circ$–$60^\\circ$–$90^\\circ$-os háromszögből (oldalai $1$, $\\sqrt3$, $2$) és az egyenlő szárú derékszögű háromszögből (oldalai $1$, $1$, $\\sqrt2$)."
},
"Általános definíció (emelt)": {
"m": "A derékszögű háromszöges definíció csak hegyesszögre működik; az egységvektoros bármilyen szögre (tompaszögre, negatív szögre, $360^\\circ$-nál nagyobbra) értelmes, és hegyesszögre ugyanazt adja."
},
"Előjelek negyedenként": {
"m": "Az előjel a forgatott egységvektor koordinátáinak előjele: a $\\cos$ az első (vízszintes), a $\\sin$ a második (függőleges) koordináta, a tangens a kettő hányadosa."
},
"Addíciós tételek (emelt)": {
"j": [
"Ezekből jön a többi azonosság: $\\beta=\\alpha$ helyettesítéssel a kétszeres szögek, $\\beta=90^\\circ$ vagy $180^\\circ$ helyettesítéssel a pót- és kiegészítő szögekre vonatkozó összefüggések.",
"Gyakori hiba: $\\sin(\\alpha+\\beta)\\ne\\sin\\alpha+\\sin\\beta$ (pl. $\\sin90^\\circ=1$, de $\\sin45^\\circ+\\sin45^\\circ=\\sqrt2$)."
]
}
},
"sin-cos-tetel": {
"Szinusztétel": {
"m": "Szavakkal: a háromszög oldalai úgy aránylanak egymáshoz, mint a velük szemközti szögek szinuszai – nagyobb szöggel szemben nagyobb oldal van. A közös arány a körülírt kör átmérője. A magasságos bizonyításban tompaszögnél a kiegészítő szög szinuszát használod, ami ugyanannyi; a harmadik oldalpárra ugyanígy.",
"p": "$a=8$, $\\alpha=35^\\circ$, $\\beta=65^\\circ$: $b=\\frac{8\\sin65^\\circ}{\\sin35^\\circ}\\approx12{,}64$.",
"j": [
"Bizonyítás vázlata: a $C$-ből induló magasság kétféleképpen felírva $m=b\\sin\\alpha=a\\sin\\beta$, ebből $\\frac a{\\sin\\alpha}=\\frac b{\\sin\\beta}$."
]
},
"Koszinusztétel": {
"m": "Az általánosított Pitagorasz-tétel: a $-2ab\\cos\\gamma$ tag „javítja” a Pitagorasz-tételt, ha $\\gamma$ nem derékszög. Hegyesszögnél $c^2<a^2+b^2$, tompaszögnél $c^2>a^2+b^2$ (mert ott $\\cos\\gamma<0$). Bizonyítás vektorokkal: legyen $\\vec a=\\overrightarrow{CB}$, $\\vec b=\\overrightarrow{CA}$. Ekkor $\\overrightarrow{AB}=\\vec a-\\vec b$, és $c^2=(\\vec a-\\vec b)^2=a^2+b^2-2\\vec a\\cdot\\vec b=a^2+b^2-2ab\\cos\\gamma$. Koordinátákkal: $C=(0;0)$, $B=(a;0)$, $A=(b\\cos\\gamma;b\\sin\\gamma)$; $c^2=(a-b\\cos\\gamma)^2+b^2\\sin^2\\gamma=a^2+b^2-2ab\\cos\\gamma$.",
"j": [
"Döntési szabály: ha ismert egy oldal és a vele szemközti szög → szinusztétel; ha nincs ilyen pár (két oldal és a közbezárt szög, vagy három oldal) → koszinusztétel.",
"Három oldalból a legnagyobb oldallal szemközti szöggel kezdd: a koszinusz előjele megmutatja, tompaszög-e – utána a többi szögnél már nincs kétértelműség."
]
},
"Kétértelmű eset": {
"m": "Az ok: a szinusz nem határozza meg egyértelműen a szöget, mert $\\sin\\alpha=\\sin(180^\\circ-\\alpha)$. Szerkesztéskor: a megadott oldal végpontja körüli kör két pontban is metszheti a szög másik szárát.",
"p": "$a=6$, $b=8$, $\\alpha=40^\\circ$: $\\sin\\beta=\\frac{8\\sin40^\\circ}6\\approx0{,}857$, így $\\beta\\approx59^\\circ$ vagy $\\beta\\approx121^\\circ$. Mindkettő lehetséges ($40^\\circ+121^\\circ<180^\\circ$), tehát két különböző háromszög van.",
"j": [
"Ha a nagyobbik oldallal szemközti szög adott, nincs kétértelműség: a kisebbik oldallal szemközti szög csak hegyesszög lehet."
]
}
},
"koord-pont-egyenes": {
"Távolság, felezőpont": {
"m": "A távolság képlete a Pitagorasz-tétel: a koordináták különbségei egy derékszögű háromszög befogói, a távolság az átfogó. A felezőpont koordinátái a végpontok koordinátáinak átlagai.",
"j": [
"Ha a felezőpont és az egyik végpont ismert, a másik végpont koordinátánként $B=2F-A$."
]
},
"Harmadolópont, súlypont (emelt)": {
"j": [
"Általános osztópont: az $AB$ szakaszt $A$ felől $m:n$ arányban osztó pont helyvektora $\\frac{n\\vec a+m\\vec b}{m+n}$ – a közelebbi végpont kapja a nagyobb súlyt."
]
},
"Iránytényezős alak": {
"m": "Az $m$ megmondja, mennyit lép fel (vagy le) az egyenes, ha egyet jobbra lépsz; a $b$ azt, hol metszi az $y$ tengelyt.",
"p": "Az $A(1;2)$ és $B(3;8)$ ponton átmenő egyenes: $m=\\frac{8-2}{3-1}=3$, és $2=3\\cdot1+b$-ből $b=-1$, tehát $y=3x-1$.",
"j": [
"A függőleges egyenesnek ($x=c$) nincs meredeksége – ezért általánosabb a normálvektoros alak, amely ezt is leírja."
]
},
"Normálvektoros alak (emelt)": {
"m": "A normálvektor az egyenesre merőleges vektor, és az egyenletből azonnal leolvasható: az $Ax+By=C$ egyenes egyik normálvektora $(A;B)$.",
"j": [
"Egy pont akkor van az egyenesen, ha a koordinátáit behelyettesítve egyenlőséget kapsz."
]
},
"Irányvektoros alak (emelt)": {
"p": "$\\vec v(2;5)$ irányvektor és $P_0(1;-1)$: a normálvektor $(5;-2)$, az egyenlet $5x-2y=5\\cdot1-2\\cdot(-1)=7$.",
"j": [
"Két pontból az irányvektor: $\\overrightarrow{AB}$."
]
},
"Párhuzamosság, merőlegesség": {
"m": "Merőlegesnél a meredekségek egymás „negatív reciprokai”: ha az egyik egyenes $2$-t lép fel egy lépésre, a rá merőleges $\\frac12$-et lép le. Ok: az $(1;m)$ irányvektor $90^\\circ$-os elforgatottja $(-m;1)$, ennek meredeksége $-\\frac1m$.",
"j": [
"A függőleges és a vízszintes egyenes merőleges, de erre az $m_1m_2=-1$ nem alkalmazható (a függőlegesnek nincs meredeksége)."
]
},
"Hajlásszög (emelt)": {
"p": "$y=2x$ és $y=3x$: $\\mathrm{tg}\\,\\varphi=\\left|\\frac{3-2}{1+6}\\right|=\\frac17$, tehát $\\varphi\\approx8{,}1^\\circ$.",
"j": [
"Az abszolút érték azért kell, mert a hajlásszög a két szög közül a kisebbik ($0^\\circ$ és $90^\\circ$ közé esik)."
]
}
},
"koord-kor-parabola": {
"A kör egyenlete": {
"j": [
"Egy pont a körön belül van, ha $(x-u)^2+(y-v)^2<r^2$, kívül, ha $(x-u)^2+(y-v)^2>r^2$.",
"Origó középpontú kör: $x^2+y^2=r^2$."
]
},
"Kör és másodfokú egyenlet (emelt)": {
"p": "$x^2+y^2+4x-10y+20=0$: $(x+2)^2-4+(y-5)^2-25+20=0$, azaz $(x+2)^2+(y-5)^2=9$ – a középpont $(-2;5)$, a sugár $3$."
},
"Kör és egyenes (emelt)": {
"p": "$x^2+y^2=25$ és $y=x+1$: $x^2+(x+1)^2=25\\Rightarrow x^2+x-12=0\\Rightarrow x=3$ vagy $x=-4$; a metszéspontok $(3;4)$ és $(-4;-3)$.",
"j": [
"Számolás nélkül is dönthetsz: ha a középpont és az egyenes távolsága kisebb $r$-nél, szelő; egyenlő vele, érintő; nagyobb, nincs közös pont."
]
},
"Érintő (emelt)": {
"p": "Az $x^2+y^2=25$ kör $P_0(3;4)$ pontjában a normálvektor $\\overrightarrow{CP_0}=(3;4)$, az érintő egyenlete $3x+4y=25$.",
"j": [
"Origó középpontú körnél általában: a $P_0(x_0;y_0)$ pontbeli érintő $x_0x+y_0y=r^2$."
]
},
"Két kör (emelt)": {
"m": "Képzeld el a két kört a középpontjaikat összekötő egyenes mentén: a sugarak összegét és különbségét kell a középpontok távolságával összevetni – mint két érme egymáshoz képesti helyzeténél."
},
"Parabola (emelt)": {
"m": "Az $x^2=2py$ egyenletben minél nagyobb a $p$, annál laposabb a parabola, és annál messzebb van a fókusz a csúcstól.",
"j": [
"Az $y=ax^2$ parabolánál $a=\\frac1{2p}$, tehát a fókusz a $\\left(0;\\frac1{4a}\\right)$ pontban van."
]
}
},
"terulet": {
"Háromszög": {
"m": "Mindegyik ugyanazt a területet adja, csak más adatokból – a feladat adatai döntik el, melyiket használod. Oldal és magasság → $\\frac{am_a}2$; két oldal és a közbezárt szög → $\\frac{ab\\sin\\gamma}2$; három oldal → Hérón-képlet; beírt kör → $t=s\\cdot r$. Bizonyítások: $t=\\frac{ab\\sin\\gamma}2$, mert $m_a=b\\sin\\gamma$ (derékszögű háromszögből) és $t=\\frac{a\\cdot m_a}2$. $t=sr$: a beírt kör középpontját a csúcsokkal összekötve három háromszöget kapunk, magasságuk $r$: $t=\\frac{ar}2+\\frac{br}2+\\frac{cr}2=sr$."
},
"Négyszögek": {
"m": "Minden képlet téglalapra vagy háromszögekre vezethető vissza: a paralelogrammáról egy háromszöget levágva és áttolva téglalap lesz ($a\\cdot m_a$); két egybevágó trapézból paralelogramma rakható ($\\frac{a+c}2m$). A trapézt az egyik átló két háromszögre is bontja: $\\frac{am}2+\\frac{cm}2$. A deltoidot a szimmetriaátló két egybevágó háromszögre bontja, mindkettő alapja $f$, magasságaik összege $e$: $\\frac{ef}2$.",
"j": [
"Az $\\frac{ef}2$ képlet minden olyan négyszögre igaz, amelynek átlói merőlegesek (deltoid, rombusz, négyzet)."
]
},
"Szabályos $n$-szög": {
"p": "Az $a$ oldalú szabályos hatszög 6 szabályos háromszögből áll: $t=6\\cdot\\frac{\\sqrt3}4a^2=\\frac{3\\sqrt3}2a^2$."
},
"Kör és részei": {
"m": "A körszelet a körcikkből úgy kapható, hogy levonjuk a két sugár és a húr alkotta háromszöget – az $\\frac{r^2\\sin\\alpha}2$ éppen ennek a területe (két oldal és a közbezárt szög képletével).",
"j": [
"$180^\\circ$-nál nagyobb középponti szögnél a háromszöget hozzá kell adni – mivel ekkor $\\sin\\alpha<0$, a képlet ezt automatikusan elvégzi."
],
"ref": "kor-geometria"
}
},
"terfogat": {
"Hasáb, henger": {
"m": "A hasáb (és a henger) minden, az alaplappal párhuzamos metszete egybevágó az alaplappal – „egyforma rétegekből áll”, ezért a térfogata alapterület × magasság.",
"j": [
"A henger palástja kiterítve téglalap: egyik oldala a magasság, a másik az alapkör kerülete – ezért a területe $2r\\pi m$."
]
},
"Gúla, kúp": {
"m": "Az $\\frac13$ szemléletesen: egy kocka felbontható három egybevágó gúlára, amelyek közös csúcsa a kocka egyik csúcsa, alaplapjaik pedig az ezt a csúcsot nem tartalmazó három lap – mindegyik térfogata a kocka harmada.",
"j": [
"A kúp palástja kiterítve körcikk, amelynek sugara az alkotó ($a$), íve az alapkör kerülete ($2r\\pi$) – a területe ezért $\\frac{2r\\pi\\cdot a}2=r\\pi a$."
]
},
"Gömb": {
"j": [
"Ha a sugár kétszeresére nő, a felszín $4$-szeresére, a térfogat $8$-szorosára nő.",
"Arkhimédész észrevétele: a gömb térfogata a köré írt henger térfogatának ($r^2\\pi\\cdot2r=2r^3\\pi$) a $\\frac23$-a."
]
},
"Csonkagúla": {
"m": "A csonkagúla egy nagy gúla, amelyből levágtak egy kisebb, hozzá hasonló gúlát – a térfogata a kettő különbsége, a képlet ennek rendezett alakja. Bizonyítás (emelt): egészítsük ki a csonkagúlát teljes gúlává; a kiegészítő kis gúla magassága $x$, a nagyé $m+x$. A kis gúla hasonló a nagyhoz, a területek aránya a magasságok arányának négyzete: $\\frac tT=\\left(\\frac x{m+x}\\right)^2$, így $\\frac{\\sqrt t}{\\sqrt T}=\\frac x{m+x}$, ebből $x=\\frac{m\\sqrt t}{\\sqrt T-\\sqrt t}$. $V=\\frac{T(m+x)}3-\\frac{tx}3=\\frac{Tm}3+\\frac{(T-t)x}3$, és $(T-t)x=(\\sqrt T-\\sqrt t)(\\sqrt T+\\sqrt t)\\cdot\\frac{m\\sqrt t}{\\sqrt T-\\sqrt t}=m(\\sqrt{Tt}+t)$. Tehát $V=\\frac m3(T+\\sqrt{Tt}+t)$. A csonkakúpnál $T=R^2\\pi$, $t=r^2\\pi$, $\\sqrt{Tt}=Rr\\pi$.",
"j": [
"$t=0$ esetén (ha a fedőlap egyetlen pont) visszakapod a gúla térfogatát: $\\frac{T\\cdot m}3$."
]
},
"Csonkakúp": {
"j": [
"$r=0$ esetén a kúp, $r=R$ esetén a henger térfogatát adja – így ellenőrizheted, jól emlékszel-e a képletre."
]
},
"Testek részei": {
"j": [
"A kocka testátlója $a\\sqrt3$, a téglatesté $\\sqrt{a^2+b^2+c^2}$ (kétszer alkalmazott Pitagorasz-tétel)."
]
},
"Testek csoportosítása": {
"m": "Más szempont az alak: a hasábnak és a hengernek két párhuzamos, egybevágó alaplapja van; a gúla és a kúp egy csúcsba fut össze; ha ezeket az alaplappal párhuzamosan elvágod, csonkagúlát, illetve csonkakúpot kapsz.",
"j": [
"Az egyenes hasáb oldalélei merőlegesek az alaplapra; a szabályos hasáb egyenes, és az alaplapja szabályos sokszög. A téglatest és a kocka is hasáb."
]
}
},
"stat-abrazolas": {
"Gyakoriság, relatív gyakoriság": {
"m": "A gyakoriság darabszám, a relatív gyakoriság arány – az utóbbi teszi összehasonlíthatóvá a különböző méretű adathalmazokat (pl. két eltérő létszámú osztály eredményeit).",
"j": [
"A relatív gyakoriságok összege mindig $1$ (azaz $100\\%$), a gyakoriságoké az adatok száma.",
"Kumulált gyakoriság: az adott értéknél nem nagyobb adatok száma – ebből olvasható le a medián és a kvartilisek helye."
]
},
"Osztályba sorolás": {
"p": "Testmagasságok osztályai: $150$–$159$, $160$–$169$, $170$–$179$ cm; minden adat pontosan egy osztályba kerül. Hisztogramon az osztályok oszlopai hézag nélkül, egymás mellett állnak.",
"j": [
"Osztályba sorolás után az egyes adatok elvesznek: az átlagot ilyenkor az osztályközepekkel, súlyozott átlaggal becsüljük."
]
},
"Diagramtípusok": {
"m": "A diagram típusát a kérdés dönti el: arányt mutatni → kör; összehasonlítani → oszlop; időbeli változást → vonal; az eloszlás közepét és szóródását → sodrófa.",
"p": "Sodrófa: a doboz a középső $50\\%$ adatot fogja közre (az alsó és a felső kvartilis között), a benne lévő vonal a medián, a „bajuszok” a minimumig és a maximumig érnek.",
"j": [
"Az alsó kvartilis a rendezett adatsor alsó felének, a felső kvartilis a felső felének a mediánja."
]
},
"Véletlenszerű mintavétel": {
"m": "A cél, hogy a minta „kicsiben” olyan legyen, mint a teljes sokaság. Ha bizonyos csoportok nagyobb eséllyel kerülnek be (torzított minta), a következtetés hamis lesz – akármilyen nagy is a minta.",
"p": "Egy online szavazás nem véletlen minta: csak azok szavaznak, akik látják, és akiket érdekel a téma."
},
"Grafikus manipuláció": {
"p": "Ha az oszlopdiagram függőleges tengelye $95$-nél kezdődik, a $96$-os és a $98$-as oszlop közti különbség háromszorosnak látszik, pedig csak kb. $2\\%$.",
"j": [
"Képes diagramnál, ha egy kép oldalait kétszeresére nagyítják, a területe négyszeres lesz – a szem a területet érzékeli, így a különbség eltúlzottnak tűnik."
]
}
},
"stat-mutatok": {
"Átlag (számtani közép)": {
"m": "Az átlag az az érték, amelyet minden adat felvenne, ha az összeget egyenlően osztanánk szét. Az átlagtól mért eltérések összege mindig $0$.",
"j": [
"Ha minden adathoz $c$-t adunk, az átlag $c$-vel nő; ha minden adatot $k$-val szorzunk, az átlag is $k$-szorosára változik.",
"Egy kiugró érték erősen elhúzza az átlagot: az $1;2;3;4;100$ átlaga $22$."
]
},
"Medián": {
"p": "$3;7;1;9;4$ rendezve $1;3;4;7;9$, a medián $4$. A $2;5;8;10$ mediánja $\\frac{5+8}2=6{,}5$.",
"j": [
"A medián nem érzékeny a kiugró értékekre: az $1;2;3;4;100$ mediánja $3$.",
"Az adatok legalább fele nem nagyobb a mediánnál, és legalább fele nem kisebb nála.",
"A medián a rendezett adatsort két félre osztja; a két fél mediánja az alsó és a felső kvartilis ($Q_1$ és $Q_3$). A három érték együtt négy, nagyjából egyenlő elemszámú részre bontja az adatokat."
]
},
"Módusz": {
"p": "A $2;3;3;5;5;7$ adatsornak két módusza van: a $3$ és az $5$."
},
"Terjedelem": {
"j": [
"Csak a két szélső adattól függ, ezért egyetlen kiugró érték nagyon megnöveli – a szóródást pontosabban a szórás méri."
]
},
"Szórás": {
"m": "A szórás azt méri, átlagosan mennyire térnek el az adatok az átlagtól. A négyzetre emelés két okból kell: a pozitív és a negatív eltérések ne oltsák ki egymást, és a nagy eltérések jobban számítsanak. A gyökvonás a végén visszahozza az eredeti mértékegységet.",
"p": "A $4;4;4;4$ szórása $0$ (nincs eltérés). Az $1;3;5;7$ átlaga $4$, eltérései $-3;-1;1;3$, így $\\sigma=\\sqrt{\\frac{9+1+1+9}4}=\\sqrt5\\approx2{,}24$.",
"j": [
"Ha minden adathoz $c$-t adunk, a szórás nem változik; ha minden adatot $k$-val szorzunk, a szórás $|k|$-szorosára változik.",
"A szórás négyzete a variancia ($\\sigma^2$)."
]
},
"Súlyozott átlag (emelt)": {
"m": "Amelyik adatnak nagyobb a súlya, az többször „számít”: mintha minden $x_i$-t $w_i$-szer írtunk volna le, és ezek közönséges átlagát vennénk."
},
"Átlagos abszolút eltérés (emelt)": {
"p": "Az $1;3;5;7$ átlaga $4$, az átlagtól mért átlagos abszolút eltérés $\\frac{3+1+1+3}4=2$ (a szórás ugyanitt $\\approx2{,}24$).",
"j": [
"Mindig legfeljebb akkora, mint a szórás: az egyik az eltérések számtani, a másik a négyzetes közepe – és $A\\le Q$."
]
},
"Középérték választása (emelt)": {
"p": "Egy cég 9 dolgozója havi $400$ ezer, a vezetője $4$ millió forintot keres: az átlag $760$ ezer, a medián $400$ ezer forint – a medián írja le jobban a tipikus fizetést."
},
"Adathalmazok összehasonlítása, következtetés": {
"p": "Két töltőgép mérései: $498;500;502$ g, illetve $490;500;510$ g. Mindkettő átlaga $500$ g, de a szórás $\\approx1{,}63$ g és $\\approx8{,}16$ g: az első gép egyenletesebben tölt.",
"j": [
"Következtetésnél (emelt) csak azt állítsd, amit az adatok megmutatnak: kis vagy egyoldalú mintából nem lehet az egész csoportra következtetni, és ha két mennyiség együtt változik, abból még nem következik, hogy az egyik okozza a másikat."
]
}
},
"valoszinuseg": {
"Eseménytér, esemény": {
"p": "Kockadobásnál $\\Omega=\\{1;2;3;4;5;6\\}$; a „páros számot dobunk” esemény a $\\{2;4;6\\}$ részhalmaz.",
"j": [
"Egy $n$ elemű eseménytérnek $2^n$ eseménye van (ennyi részhalmaza)."
]
},
"Műveletek": {
"m": "Az eseményekkel ugyanúgy számolunk, mint a halmazokkal: az összeg az unió, a szorzat a metszet – csak a jelölés más.",
"p": "Kockadobásnál $A$ = páros, $B$ = $3$-nál nagyobb: $A+B=\\{2;4;5;6\\}$, $AB=\\{4;6\\}$, $\\overline A=\\{1;3;5\\}$.",
"ref": "halmazok"
},
"Klasszikus modell": {
"m": "A feltétel kulcsfontosságú: csak akkor oszthatunk, ha minden elemi esemény ugyanolyan valószínű. Két kocka összegénél a $2$ és a $7$ nem egyformán valószínű – ezért a $36$ rendezett pár az elemi esemény, nem a $11$-féle összeg.",
"j": [
"A kedvező és az összes eset megszámolása kombinatorikai feladat."
],
"ref": "kombinatorika"
},
"Alapszabályok": {
"m": "A $P(A+B)$ képlet a logikai szita: a közös részt ($AB$) kétszer számolnánk, ezért egyszer levonjuk.",
"p": "32 lapos magyar kártyából pirosat vagy ászt húzunk: $\\frac8{32}+\\frac4{32}-\\frac1{32}=\\frac{11}{32}$.",
"j": [
"„Legalább egy” típusú kérdésnél a komplementer a legegyszerűbb: annak esélye, hogy 4 dobásból legalább egy hatos, $1-\\left(\\frac56\\right)^4\\approx0{,}518$."
]
},
"Relatív gyakoriság és valószínűség": {
"m": "A valószínűség a relatív gyakoriság „hosszú távú” értéke: egy érmével 10 dobásból könnyen lehet 7 fej, de 10 000 dobásnál a fejek aránya már nagyon közel lesz a feléhez.",
"j": [
"A véletlennek nincs memóriája: ha ötször egymás után fej jött ki, a következő dobásnál is $\\frac12$ a fej valószínűsége."
]
},
"Geometriai valószínűség": {
"p": "Egy $10$ cm-es szakaszon véletlenszerűen pontot választunk: annak esélye, hogy a felezőponttól legfeljebb $2$ cm-re esik, $P=\\frac4{10}=0{,}4$."
},
"Független események": {
"m": "Független: az egyik bekövetkezése nem változtat a másik esélyén. Ilyen két külön kockadobás – de nem ilyen két visszatevés nélküli húzás.",
"p": "Két kockával mindkettő hatos: $\\frac16\\cdot\\frac16=\\frac1{36}$.",
"j": [
"Ne keverd a kizáró eseményekkel: két pozitív valószínűségű, egymást kizáró esemény sosem független – ha az egyik bekövetkezik, a másik biztosan nem."
]
},
"Feltételes valószínűség (emelt)": {
"m": "A feltétel „leszűkíti az eseményteret”: ha tudjuk, hogy $B$ bekövetkezett, már csak $B$-n belül számolunk, és azt nézzük, $B$-nek mekkora része tartozik $A$-hoz is.",
"p": "Kockadobás, $B$ = páros, $A$ = $4$-nél nagyobb: $P(A\\mid B)=\\frac{P(\\{6\\})}{P(\\{2;4;6\\})}=\\frac{1/6}{1/2}=\\frac13$ – a három páros szám közül egy nagyobb $4$-nél.",
"j": [
"Általában $P(A\\mid B)\\ne P(B\\mid A)$: annak esélye, hogy egy pozitív teszt mellett valaki beteg, egészen más, mint annak, hogy egy beteg tesztje pozitív.",
"Átrendezve a szorzási szabályt kapjuk: $P(AB)=P(B)\\cdot P(A\\mid B)$ – visszatevés nélküli húzásoknál így szorozzuk egymás után a valószínűségeket."
]
},
"Várható érték": {
"m": "Nem feltétlenül felvehető érték: kockadobásnál $E=\\frac{1+2+\\dots+6}6=3{,}5$, pedig $3{,}5$-öt nem lehet dobni. Azt mutatja meg, mennyi az eredmények átlaga sok ismétlés után.",
"p": "$100$ Ft-ért dobhatsz egy kockával, hatosnál $500$ Ft-ot kapsz. A nyereséged várható értéke $\\frac16\\cdot400+\\frac56\\cdot(-100)=-\\frac{100}6\\approx-16{,}7$ Ft – hosszú távon veszítesz."
}
},
"eloszlasok": {
"Binomiális eloszlás": {
"m": "Három feltétel kell hozzá: rögzített számú ($n$) kísérlet, a kísérletek függetlenek, és a „siker” valószínűsége mindig ugyanaz ($p$). Ilyen a visszatevéses húzás vagy az ismételt kockadobás.",
"p": "Egy kockával 5-ször dobunk; annak valószínűsége, hogy pontosan 2 hatos lesz: $\\binom52\\left(\\frac16\\right)^2\\left(\\frac56\\right)^3=10\\cdot\\frac{125}{7776}\\approx0{,}161$.",
"j": [
"A $k=0,1,\\dots,n$ értékek valószínűségeinek összege $1$ – ez éppen a binomiális tétel: $\\big(p+(1-p)\\big)^n=1$."
],
"ref": "binomialis-tetel"
},
"Hipergeometriai eloszlás": {
"m": "A képlet a klasszikus valószínűség: az összes eset $\\binom Nn$ (ennyiféleképpen húzhatunk $n$ elemet), a kedvező esetekben a $k$ kedvezőt az $M$ kedvezőből, a maradék $n-k$-t a többi $N-M$ elemből választjuk.",
"p": "Egy dobozban $10$ golyó van, ebből $4$ piros. Visszatevés nélkül $3$-at húzva pontosan $2$ piros: $\\frac{\\binom42\\binom61}{\\binom{10}3}=\\frac{6\\cdot6}{120}=0{,}3$.",
"j": [
"Ha $N$ sokkal nagyobb $n$-nél, a visszatevés alig számít, és a hipergeometriai eloszlás jól közelíthető a $p=\\frac MN$ paraméterű binomiálissal."
]
}
}
};
window.CARD_HOME = {"halmazok:4": 2, "logika:0": 7, "logika:1": 7, "kombinatorika:3": 3, "kombinatorika:5": -2, "grafok:2": 5, "grafok:4": 2, "oszthatosag:4": 5, "szamhalmazok:3": 4, "algebrai-kifejezesek:0": 1, "algebrai-kifejezesek:3": 3, "algebrai-kifejezesek:4": 0, "linearis:0": 0, "linearis:1": 3, "magasabb-gyokos:0": 1, "magasabb-gyokos:1": 2, "magasabb-gyokos:2": 0, "exp-log-egyenletek:1": 1, "egyenlotlensegek:0": 1, "egyenlotlensegek:2": 3, "egyenlotlensegek:3": 0, "kozepertekek:0": 1, "fuggveny-fogalom:1": 6, "alapfuggvenyek:4": 8, "transzformaciok:1": 2, "fuggveny-jellemzes:2": 5, "sorozatok:0": 3, "sorozatok:1": 5, "sorozatok:2": 4, "penzugy:1": 1, "hatarertek:1": 1, "derivalt:3": 3, "fuggvenyvizsgalat:1": 2, "terelemek:2": 5, "ponthalmazok:0": 1, "ponthalmazok:1": 3, "ponthalmazok:2": 2, "egybevagosag:0": 4, "haromszogek:1": 8, "haromszogek:2": 8, "negyszog-sokszog:2": 4, "kor-geometria:1": 7, "kor-geometria:2": 2, "vektorok:4": 4, "szogfuggvenyek:2": 5, "szogfuggvenyek:3": 5, "koord-pont-egyenes:0": 0, "koord-pont-egyenes:1": 1, "koord-pont-egyenes:3": 5, "koord-pont-egyenes:4": 1, "terulet:0": 0, "terulet:1": 0, "terulet:2": 0, "terulet:3": 1, "terfogat:0": 1, "stat-abrazolas:0": 0, "stat-abrazolas:1": 2, "stat-abrazolas:3": 3, "valoszinuseg:0": 2, "eloszlasok:2": 0};

;

/* A lecke lényege egy mondatban (a lecke fejlécében, kiemelt kulcsrésszel). A **…** rész sárga kiemelést kap. */
window.LENYEG = {
  "halmazok": "A halmazműveleteket (unió, metszet, különbség, komplementer) Venn-diagramon a legkönnyebb átlátni, a darabszámokat pedig a **logikai szita** adja.",
  "szamossag": "Két halmaz akkor egyenlő számosságú, ha **kölcsönösen egyértelmű megfeleltetés** létesíthető köztük; így látható be, hogy a racionális számok megszámlálhatóan, a valós számok viszont nem megszámlálhatóan végtelen sokan vannak.",
  "logika": "A logikai műveletek igazságértéke **igazságtáblázatból** olvasható le; a leggyakoribb csapda, hogy a „ha $A$, akkor $B$” állítás csak akkor hamis, ha $A$ igaz és $B$ hamis.",
  "bizonyitas": "Egy állítást közvetlenül, indirekt úton (a tagadásából ellentmondásra jutva) vagy teljes indukcióval bizonyíthatsz, de mindig azzal kezdd, hogy **pontosan leírod, mi a feltétel és mi az állítás**.",
  "kombinatorika": "Minden „hányféleképpen?” kérdés **három kérdéssel** dől el: mindet sorba rendezed vagy csak néhányat választasz, számít-e a sorrend, és lehet-e ismétlés – a válaszokból tudod, melyik képlet kell.",
  "binomialis-tetel": "Az $(a+b)^n$ kifejtésében az $a^{n-k}b^k$ tag együtthatója $\\binom nk$, ezért az együtthatók sorban **a Pascal-háromszög $n$-edik sorát** adják.",
  "grafok": "Minden gráfban **a fokszámok összege az élek számának kétszerese**, ezért a páratlan fokú pontok száma mindig páros; erre a tényre sok gráfos feladat épül.",
  "arany-szazalek": "Százalékszámításnál mindig az legyen az első kérdésed, hogy **mi a 100%, mihez viszonyítasz**; minden változást szorzóval írj le, és egymás utáni változásoknál a szorzók összeszorzódnak.",
  "oszthatosag": "Minden 1-nél nagyobb egész szám **egyértelműen felbontható prímszámok szorzatára**; ebből a felbontásból számolod a legnagyobb közös osztót, a legkisebb közös többszöröst és az osztók számát.",
  "szamrendszerek": "A $b$ alapú számrendszerben minden helyiérték **$b$ valamelyik hatványa**: tízesbe a helyiértékek szerint összegezve váltasz át, tízesből pedig $b$-vel ismételten osztva, a maradékokat alulról felfelé olvasva.",
  "szamhalmazok": "A számhalmazok egymásba ágyazódnak ($\\mathbb N\\subset\\mathbb Z\\subset\\mathbb Q\\subset\\mathbb R$), és **egy szám akkor racionális, ha felírható két egész szám hányadosaként** – tizedes tört alakja véges vagy végtelen szakaszos.",
  "hatvany-gyok": "A hatványozás azonosságai törtkitevőre is érvényesek, mert $a^{\\frac pq}=\\sqrt[q]{a^p}$; **páros kitevőjű gyök alatt nem állhat negatív szám, és az értéke sem negatív**.",
  "logaritmus": "**$\\log_a b$ az a kitevő, amelyre $a$-t emelve $b$-t kapod**; az azonosságai a hatványozás azonosságaiból következnek, és csak pozitív szám logaritmusa értelmezett ($a>0$, $a\\ne1$).",
  "algebrai-kifejezesek": "Az algebrai kifejezéseket **a nevezetes azonosságokkal és kiemeléssel** alakítod szorzattá vagy egyszerűbb alakra; törtes kifejezésnél előbb mindig írd fel, mikor lenne nulla a nevező.",
  "egyenlet-alapok": "Egyenletmegoldáskor **ekvivalens átalakításokra** törekedj; ha nem ekvivalens lépést teszel (négyzetre emelés, szorzás ismeretlent tartalmazó kifejezéssel), a kapott gyököket ellenőrizned kell, és mindig figyelj az értelmezési tartományra.",
  "linearis": "Az elsőfokú egyenletet a **mérlegelvvel** oldod meg: mindkét oldalon ugyanazt a műveletet végzed; szöveges feladatnál az a döntő lépés, hogy pontosan megnevezed, mi az ismeretlen.",
  "masodfoku": "Az $ax^2+bx+c=0$ egyenlet valós megoldásainak számát **a diszkrimináns előjele** dönti el; a gyököket a megoldóképlet adja, az összegüket és a szorzatukat a Viète-formulák.",
  "magasabb-gyokos": "Gyökös egyenletnél a négyzetre emelés hamis gyököt hozhat, ezért **minden kapott gyököt ellenőrizni kell** (vagy előre kikötni, hogy mindkét oldal nemnegatív); abszolútértékes egyenletnél esetszétválasztással dolgozol.",
  "exp-log-egyenletek": "Exponenciális egyenletnél **közös alapra hozol**, vagy mindkét oldal logaritmusát veszed; logaritmusos egyenletnél a megoldás előtt kikötöd, hogy minden logaritmus argumentuma pozitív.",
  "trig-egyenletek": "A trigonometrikus egyenleteknek a periodicitás miatt **általában végtelen sok megoldásuk van**: az alapmegoldás mellé mindig írd oda a periódust ($k\\cdot 2\\pi$ vagy $k\\cdot\\pi$, $k\\in\\mathbb Z$), és nézd meg, nincs-e egy perióduson belül második megoldás is.",
  "egyenlotlensegek": "Egyenlőtlenségnél **negatív számmal szorozva vagy osztva megfordul a reláció**; a másodfokú és a törtes egyenlőtlenségeket a zérushelyek és az előjelvizsgálat segítségével oldod meg.",
  "kozepertekek": "Nemnegatív számok **számtani közepe mindig legalább akkora, mint a mértani közepük**, és egyenlőség csak akkor áll fenn, ha a számok egyenlők; ezzel szélsőérték-feladatok is megoldhatók.",
  "fuggveny-fogalom": "A függvény **az értelmezési tartomány minden eleméhez pontosan egy elemet rendel**; a függvényt az értelmezési tartomány, a képhalmaz és a hozzárendelési szabály együtt határozza meg.",
  "alapfuggvenyek": "Az alapfüggvények (lineáris, másodfokú, abszolútérték-, gyök-, reciprok-, exponenciális, logaritmus- és trigonometrikus függvény) **grafikonját és fő tulajdonságait fejből kell tudnod**, mert a többi függvény ezekből épül fel transzformációkkal.",
  "transzformaciok": "**A változón végzett transzformáció „fordítva” hat**: $f(x+c)$ grafikonja $c>0$ esetén $c$-vel balra tolódik, míg a függvényértéken végzett $f(x)+c$ a várt irányba, $c$-vel felfelé.",
  "fuggveny-jellemzes": "Egy függvény jellemzésekor **mindig ugyanazokat a szempontokat** nézed végig: értelmezési tartomány, értékkészlet, zérushely, monotonitás, szélsőérték, paritás, periodicitás, korlátosság.",
  "sorozatok": "A sorozat **a pozitív egész számokon értelmezett függvény**; megadhatod képlettel vagy rekurzióval, és vizsgálhatod a monotonitását, a korlátosságát és a határértékét.",
  "szamtani-mertani": "A számtani sorozatban a szomszédos tagok **különbsége**, a mértaniban a **hányadosa** állandó; ebből következik az $n$-edik tag és az első $n$ tag összegének képlete.",
  "vegtelen-sor": "A végtelen mértani sor **pontosan akkor konvergens, ha $|q|<1$**, és ekkor az összege $\\dfrac{a_1}{1-q}$.",
  "penzugy": "Kamatos kamatnál a tőke minden időszakban **ugyanazzal a szorzóval** ($1+\\frac{p}{100}$) nő, ezért a pénzügyi feladatok – gyűjtőjáradék, törlesztőrészlet – mértani sorozatra vezetnek.",
  "hatarertek": "A határérték azt mondja meg, **mihez közelednek a függvényértékek**, ha $x$ egy adott helyhez vagy a végtelenhez tart; a függvény ott folytonos, ahol a határértéke megegyezik a helyettesítési értékével.",
  "derivalt": "A derivált **a függvény pillanatnyi változási sebessége**, geometriailag az érintő meredeksége; a deriválási szabályokkal (összeg, szorzat, hányados, összetett függvény) bármely elemi függvényt deriválhatsz.",
  "fuggvenyvizsgalat": "Függvényvizsgálatnál **az első derivált előjele adja a monotonitást és a szélsőértékeket**, a második deriválté a konvexitást és az inflexiós pontokat; az eredményeket táblázatba foglalod.",
  "integral": "A határozott integrál **a függvénygörbe alatti előjeles terület**, és a Newton–Leibniz-tétel szerint egy primitív függvénnyel számolható: $\\int_a^b f(x)\\,dx=F(b)-F(a)$.",
  "terelemek": "Térelemek távolsága **a közéjük húzható merőleges szakasz hossza**, a hajlásszögüket a merőleges vetület segítségével kapod; a térbeli feladatot szinte mindig síkbeli háromszögekre bontod.",
  "ponthalmazok": "A nevezetes ponthalmazok (kör, szakaszfelező merőleges, szögfelező, parabola) **egy-egy távolságfeltételből** adódnak; a feladatokban jellemzően ezek metszetét keresed.",
  "egybevagosag": "Az egybevágósági transzformációk (tengelyes és középpontos tükrözés, eltolás, forgatás) **megtartják a távolságot és a szöget**; két háromszög egybevágóságát a négy egybevágósági alapeset valamelyikével bizonyítod.",
  "hasonlosag": "Hasonló alakzatokban **a megfelelő szakaszok aránya állandó** ($\\lambda$), a területek aránya $\\lambda^2$, a térfogatoké $\\lambda^3$; két háromszög hasonlóságát a szögeik vagy az oldalaik aránya alapján mutatod meg.",
  "haromszogek": "A háromszöges feladatok kulcsa, hogy **felismerd, melyik nevezetes vonal vagy tétel kell**: Pitagorasz-tétel, magasságtétel, befogótétel, súlyvonal, szögfelező, beírt vagy köré írt kör.",
  "negyszog-sokszog": "Az $n$ oldalú konvex sokszög belső szögeinek összege $(n-2)\\cdot180^\\circ$, átlóinak száma $\\frac{n(n-3)}{2}$; a négyszögeknél **a különleges tulajdonságok** (párhuzamos oldalak, egyenlő átlók, húr- vagy érintőnégyszög) döntik el, mi használható.",
  "kor-geometria": "A kör feladataiban **a kerületi és a középponti szög kapcsolata** (a kerületi szög az ugyanahhoz az ívhez tartozó középponti szög fele), a Thalész-tétel és az, hogy az érintő merőleges az érintési pontba húzott sugárra, adja a legtöbb megoldást.",
  "vektorok": "A vektor hosszal és iránnyal adott mennyiség; koordinátákkal az összeadás és a számmal szorzás koordinátánként történik, **a skaláris szorzat** pedig megmutatja, merőleges-e két vektor, és mekkora a hajlásszögük.",
  "szogfuggvenyek": "A szögfüggvényeket **az egységkörön** értelmezzük, így minden szögre érvényesek; a legfontosabb összefüggés $\\sin^2\\alpha+\\cos^2\\alpha=1$, az előjelet pedig a síknegyed dönti el.",
  "sin-cos-tetel": "**Az ismert adatok döntik el, melyik tétel kell**: két oldal és a közbezárt szög vagy három oldal esetén koszinusztétel, egy oldal és két szög vagy két oldal és az egyikkel szemközti szög esetén szinusztétel.",
  "koord-pont-egyenes": "Az egyenes egyenletét **egy pontjából és az irányából** (normálvektor, irányvektor vagy meredekség) írod fel; két egyenes metszéspontja egy egyenletrendszer megoldása, merőlegességük a meredekségek szorzatából ($m_1m_2=-1$) látszik.",
  "koord-kor-parabola": "A kör egyenlete $(x-u)^2+(y-v)^2=r^2$: **a középpont és a sugár leolvasásához teljes négyzetté alakítasz**; a kör és az egyenes közös pontjainak számát a behelyettesítés után kapott másodfokú egyenlet diszkriminánsa adja.",
  "terulet": "A sokszögek területét **háromszögekre bontva** számolhatod ($T=\\frac{a\\cdot m_a}{2}=\\frac{ab\\sin\\gamma}{2}$); összetett alakzatnál részekre bontasz, vagy egy nagyobb idom területéből vonod ki a hiányzó részt.",
  "terfogat": "A hasáb és a henger térfogata **alapterület szorozva a magassággal**, a gúláé és a kúpé ennek harmada; a felszínhez a test határoló lapjainak (felületeinek) területét adod össze.",
  "stat-abrazolas": "Az adatok ábrázolásánál **az adatok típusa dönti el a diagramot** (oszlop-, kör-, vonaldiagram, hisztogram, sodrófa-diagram); az érettségin pontos leolvasást és helyes következtetést várnak az ábráról.",
  "stat-mutatok": "A középértékek (átlag, medián, módusz) **az adatok közepét**, a szóródási mutatók (terjedelem, szórás) **az adatok szétszórtságát** írják le; a szórás az átlagtól mért eltérések négyzetei átlagának gyöke.",
  "valoszinuseg": "Klasszikus esetben **a valószínűség a kedvező és az összes eset számának hányadosa**; „legalább egy” kérdésnél a komplementer eseménnyel, független eseményeknél a valószínűségek szorzatával számolsz.",
  "eloszlasok": "Ha egy kísérletet $n$-szer egymástól függetlenül megismételsz, és a siker valószínűsége mindig $p$, a sikerek száma **binomiális eloszlású**: $P(X=k)=\\binom nk p^k(1-p)^{n-k}$; visszatevés nélküli húzásnál hipergeometriai eloszlás kell."
};

;
/* A leckék témák szerinti részei. Témánként: r a rész neve, c a címe, q a vezérkérdés, l a legfontosabb mondat;
   a számok a lecke meglévő adatainak sorszámai: k követelmény, f fogalom, ka önálló képletkártya, t táblázat, g ábra,
   p kidolgozott példa, h gyakori hiba, n gyakorlófeladat. Ami nincs témához kötve (táblázat, feladat), az az „Így oldd meg”,
   illetve a Gyakorlás részben jelenik meg. Ellenőrzés: scripts/check-chapters.mjs */
window.TEMAK = {
"halmazok": [{"r":"Alapok","q":"Mikor mondhatjuk, hogy valami eleme egy halmaznak, és mikor részhalmaz?","c":"A halmaz és megadása","l":"Az $\\in$ ==egy elem és egy halmaz==, a $\\subseteq$ ==két halmaz kapcsolatát== írja le.","k":[0,1],"f":[0,1,2,3],"h":[4]},{"r":"Műveletek","q":"Hogyan írod le halmazokkal azt, hogy „mindkettő”, „legalább az egyik” vagy „egyik sem”?","c":"Unió, metszet, különbség, komplementer","l":"A komplementernek ==csak alaphalmazzal együtt== van értelme; intervallumoknál a végpontokat mindig külön döntsd el.","k":[2,4],"f":[5,4,7],"ka":[3],"p":[1],"h":[2,3],"n":[0,2,6]},{"r":"Ponthalmazok","q":"Milyen alakzatot ad egy egyenlet, és milyet egy egyenlőtlenség?","c":"Ponthalmazok a síkon","l":"Az egyenlet általában ==vonalat==, az egyenlőtlenség ==tartományt== jelöl ki a koordináta-rendszerben.","k":[3],"f":[6],"g":[0],"n":[3]},{"r":"Logikai szita","q":"Hogyan számolod meg az elemeket úgy, hogy semmit ne számolj kétszer?","c":"Elemszám és logikai szita","l":"Az összeadott elemszámokból ==le kell vonni azt, amit kétszer számoltál==; a Venn-diagramot belülről kifelé töltsd ki.","k":[5,6],"f":[8],"p":[0,2,3],"h":[0,1],"n":[1,4,5,7]}],
"szamossag": [{"r":"Bijekció","q":"Hogyan hasonlítasz össze két végtelen halmazt?","c":"Kölcsönösen egyértelmű megfeleltetés","l":"Két halmaz akkor egyenlő számosságú, ha az elemeik ==hiánytalanul és ismétlés nélkül párba állíthatók==.","k":[0],"f":[0],"p":[3],"h":[2]},{"r":"Megszámlálható","q":"Mikor állíthatók sorba egy végtelen halmaz elemei?","c":"Megszámlálhatóan végtelen halmazok","l":"Elég ==egyetlen olyan sorrendet== megadni, amelyben minden elem pontosan egyszer kerül sorra.","k":[1,2],"f":[1,3],"ka":[0,1,2],"g":[0],"p":[0,1,2],"h":[1],"n":[1,2,3,4]},{"r":"Nem megszámlálható","q":"Van-e a végtelennél is „nagyobb” végtelen?","c":"Nem megszámlálhatóan végtelen halmazok","l":"==A racionális számok sorba rendezhetők, a valós számok nem==: a sűrűség nem dönti el a számosságot.","k":[0],"f":[2],"h":[0],"n":[0]}],
"logika": [{"r":"Állítások","q":"Mit tekintünk állításnak, és mi lesz a tagadása?","c":"Állítás és tagadás","l":"Egy állítás és a tagadása közül ==mindig pontosan az egyik igaz==.","k":[0,1],"f":[0,1,8],"g":[0]},{"r":"És, vagy","q":"Mikor igaz egy „és”-sel vagy „vagy”-gyal összekapcsolt állítás?","c":"„És”, „vagy”, kizáró „vagy”","l":"Tagadáskor az ==„és” „vagy”-ra változik, a „vagy” pedig „és”-re==.","k":[2],"f":[2,3,4],"ka":[2],"h":[2,3],"n":[0,2,5]},{"r":"Ha… akkor","q":"Mikor hamis egy „ha $A$, akkor $B$” állítás?","c":"Következtetés és ekvivalencia","l":"A „ha $A$, akkor $B$” egyetlen esetben hamis: ==ha $A$ igaz, $B$ pedig hamis==.","k":[3],"f":[5,6],"ka":[3],"p":[1,3],"h":[1,4],"n":[3]},{"r":"Minden, van olyan","q":"Hogyan tagadsz egy „minden…” kezdetű mondatot?","c":"A „minden” és a „van olyan”","l":"A „minden” tagadása ==„van olyan, amelyikre nem”==, a „van olyan” tagadása ==„egyikre sem”==.","k":[4],"f":[7],"p":[0,2],"h":[0],"n":[1,4]}],
"bizonyitas": [{"r":"Tétel és megfordítás","q":"Igaz marad-e egy tétel, ha megcseréled a feltételt és az állítást?","c":"Tétel, megfordítás, szükséges és elégséges feltétel","l":"Ha $A\\Rightarrow B$ igaz, akkor ==$A$ elégséges feltétele $B$-nek==, ==$B$ pedig szükséges feltétele $A$-nak==; a megfordítást külön kell bizonyítani.","k":[0,1,2,4,5],"f":[0,1,2],"p":[3],"h":[0,4],"n":[0]},{"r":"Direkt","q":"Hogyan jutsz el a feltételtől az állításig?","c":"Direkt bizonyítás","l":"Általános alakkal számolj: ==néhány kipróbált példa nem bizonyítás==.","k":[3],"f":[3],"p":[0],"h":[3]},{"r":"Indirekt","q":"Mit tehetsz, ha közvetlenül nem tudod belátni az állítást?","c":"Indirekt bizonyítás","l":"==Tedd fel az állítás tagadását==, és vezesd le, hogy ebből ellentmondás következik.","k":[3],"f":[4],"p":[4],"n":[3]},{"r":"Skatulyaelv","q":"Honnan tudhatod biztosan, hogy van két egyforma?","l":"Ha több elem van, mint skatulya, akkor valamelyik skatulyába ==legalább kettő kerül==.","k":[3],"f":[5],"g":[1],"p":[2],"n":[2,4,6]},{"r":"Indukció","q":"Hogyan bizonyítasz be végtelen sok állítást két lépésben?","c":"Teljes indukció","l":"==A kezdőlépés és az indukciós lépés együtt== bizonyít; bármelyik hiányzik, a bizonyítás nem teljes.","k":[3],"f":[6],"g":[0],"p":[1],"h":[1,2],"n":[1,5]}],
"kombinatorika": [{"r":"Sorba rendezés","q":"Hányféle sorrendje lehet néhány elemnek?","c":"Permutáció","l":"Különböző elemeknek ==$n!$ sorrendje van==; az egyforma elemek sorrendjeivel osztani kell.","k":[0,3],"f":[0,1],"p":[2],"h":[3],"n":[0,3,4]},{"r":"Számít a sorrend","q":"Mit számolsz, ha kiválasztasz, és a szerepek is különböznek?","c":"Variáció","l":"Ha a sorrend számít, ==helyenként haladj==, és minden helyre írd fel, hányféle elem kerülhet oda.","k":[0,3],"f":[2,3],"h":[1],"n":[2,5]},{"r":"Nem számít a sorrend","q":"Mit számolsz, ha csak az a fontos, kik vannak a csoportban?","c":"Kombináció","l":"Ha a sorrend nem számít, a ==kiválasztások száma $\\binom nk$==.","k":[2,3],"f":[4],"g":[0],"p":[0,3,4],"h":[0],"n":[6]},{"r":"Komplementer","q":"Mikor egyszerűbb azt megszámolni, ami nem felel meg?","c":"Komplementer-módszer","l":"„Legalább egy” kérdésnél ==vond ki az összes esetből== azokat, amelyekben egy sincs.","k":[1],"f":[5],"p":[1],"h":[2],"n":[1,7]}],
"binomialis-tetel": [{"r":"A tétel","q":"Hogyan bontod fel $(a+b)^n$-t szorozgatás nélkül?","c":"A binomiális tétel","l":"Az $a$ kitevője tagonként eggyel csökken, a $b$-é eggyel nő, az ==együtthatók pedig $\\binom nk$ értékei==.","k":[0],"f":[0],"p":[0,3],"h":[0],"n":[4]},{"r":"Egy adott tag","q":"Hogyan találod meg egyetlen tag együtthatóját?","c":"Egy kiválasztott tag","l":"==Írd fel az általános tagot==, gyűjtsd össze $x$ kitevőjét, és abból számold ki $k$-t.","k":[0],"f":[1],"p":[1],"h":[1,2],"n":[1,3,5]},{"r":"Pascal-háromszög","q":"Milyen szabály szerint épülnek fel az együtthatók sorai?","c":"A Pascal-háromszög","l":"Minden belső szám a ==fölötte álló két szám összege==, az $n$-edik sor összege pedig $2^n$.","k":[1],"f":[2,3],"g":[0],"p":[2],"n":[0,2]}],
"grafok": [{"r":"Pont, él, fokszám","q":"Hogyan rajzolsz le egy ismeretségi vagy mérkőzési hálózatot?","l":"Minden él két végpontnál számít, ezért a ==fokszámok összege az élek számának kétszerese==.","k":[0,1,2,3],"f":[0,1,8],"g":[0],"p":[2],"h":[0,1],"n":[1,2,7]},{"r":"Teljes gráf","q":"Hány él kell, ha mindenki mindenkivel össze van kötve?","c":"Teljes gráf és komplementer","l":"Az $n$ pontú teljes gráfnak ==$\\frac{n(n-1)}{2}$ éle van==; ami ebből hiányzik, az a komplementer gráf éle.","k":[4,6],"f":[4,6],"p":[0,1],"n":[0,6]},{"r":"Út, kör, fa","q":"Mikor juthatsz el bármely pontból bármelyik másikba pontosan egyféleképpen?","l":"A fa összefüggő és nincs benne kör, ezért mindig ==eggyel kevesebb éle van, mint pontja==.","k":[3,5],"f":[2,3,5],"t":[0],"h":[2],"n":[3,4]},{"r":"Izomorf gráfok","q":"Mikor ugyanaz két különbözően lerajzolt gráf?","l":"Két gráf akkor izomorf, ha a ==pontjaik úgy párosíthatók==, hogy az élek is egymásnak feleljenek meg.","k":[3],"f":[7],"h":[3],"n":[5]}],
"arany-szazalek": [{"r":"Műveletek","q":"Milyen szabályokkal könnyítheted meg a számolást?","c":"Műveleti azonosságok","l":"A sorrend és a csoportosítás összeadásnál és szorzásnál szabadon változtatható, ==kivonásnál és osztásnál nem==.","k":[0,1],"f":[0]},{"r":"Arányosság","q":"Hogyan változik az egyik mennyiség, ha a másikat megduplázod?","c":"Egyenes és fordított arányosság","l":"Egyenes arányosságnál a ==hányados==, fordított arányosságnál a ==szorzat állandó==.","k":[2,3],"f":[1,2],"p":[2,3],"h":[3]},{"r":"Százalék","q":"Mi a 100%, amihez viszonyítasz?","c":"Százalékszámítás","l":"==Minden változást szorzóval írj le==; az egymás utáni változások szorzói összeszorzódnak.","k":[4],"f":[3,4,5],"g":[0],"p":[0,1],"h":[0,1,2],"n":[0,1,2,3,4]}],
"oszthatosag": [{"r":"Prímfelbontás","q":"Miből épül fel minden 1-nél nagyobb egész szám?","c":"Osztó, prím, prímfelbontás","l":"A prímtényezős felbontás a ==sorrendtől eltekintve egyértelmű==, és az 1 nem prím.","k":[0,3,4],"f":[0,1,2,7],"h":[0]},{"r":"Közös osztó, többszörös","q":"Mikor kell a közös osztó, és mikor a közös többszörös?","c":"Legnagyobb közös osztó, legkisebb közös többszörös","l":"Az lnko-hoz a ==közös prímek kisebb==, az lkkt-hez az ==összes prím nagyobb kitevőjét== vedd.","k":[1,2],"f":[3,4],"g":[0],"p":[0,3],"h":[1],"n":[0]},{"r":"Oszthatósági szabályok","q":"Hogyan látod meg osztás nélkül, hogy osztható-e egy szám?","l":"Összetett osztónál bontsd az osztót ==relatív prím tényezőkre==, és külön ellenőrizd mindegyiket.","k":[5,6],"f":[5],"t":[0],"p":[2],"h":[2],"n":[1,4]},{"r":"Osztók száma","q":"Hány osztója van egy számnak?","c":"A pozitív osztók száma","l":"A prímfelbontás ==minden kitevőjéhez adj egyet==, és szorozd össze a kapott számokat.","k":[7],"f":[6],"p":[1],"h":[3],"n":[2,3]}],
"szamrendszerek": [{"r":"Helyiértékek","q":"Mennyit ér egy számjegy, ha az alap nem tíz?","c":"Helyiértékek, átváltás tízesbe","l":"Az $n$ alapú szám jegyeit az ==$n$ hatványaival szorozd==, és add össze; csak $n$-nél kisebb számjegyek szerepelhetnek benne.","k":[0],"f":[0,1],"ka":[0,2],"h":[1],"n":[1,2,4]},{"r":"Átváltás tízesből","q":"Hogyan írod át a tízes alapú számot más alapúba?","l":"Ossz ismételten az új alappal, és a ==maradékokat alulról felfelé== olvasd össze.","k":[0],"f":[2],"g":[0],"p":[0,3],"h":[0],"n":[0]},{"r":"Összeadás, kivonás","q":"Mikor kell átvinni egyet, ha nem tízes a rendszer?","c":"Összeadás és kivonás","l":"==Az átvitel az alapnál történik==: $n$ darab egyes ér egyet a következő helyiértéken.","k":[1],"f":[3],"p":[1,2],"h":[2],"n":[3]}],
"szamhalmazok": [{"r":"Számhalmazok","q":"Hogyan ágyazódnak egymásba a számhalmazok?","c":"A számhalmazok felépítése","l":"Minden természetes szám ==egész, minden egész racionális, és minden racionális szám valós==.","k":[4,10],"f":[0,4],"t":[0],"g":[0],"n":[0]},{"r":"Racionális, irracionális","q":"Miről ismered fel, hogy egy szám nem írható fel törtként?","c":"Racionális és irracionális számok","l":"A racionális szám ==két egész szám hányadosa==; tizedes tört alakja véges vagy végtelen szakaszos.","k":[0,1,2,3],"f":[1,2,3],"ka":[4],"p":[0,1,4],"h":[0,1,3],"n":[1,2,4]},{"r":"Abszolútérték, intervallum","q":"Mit jelent a távolság a számegyenesen?","c":"Abszolútérték és intervallum","l":"$|x-a|$ az $x$ és az $a$ ==távolsága a számegyenesen==, ezért sosem negatív.","k":[5,6,7],"f":[5,6],"g":[1],"p":[2],"h":[2],"n":[3]},{"r":"Normálalak","q":"Hogyan írsz le egy nagyon nagy vagy nagyon kicsi számot?","c":"Normálalak, kerekítés","l":"Normálalakban az első tényező abszolútértéke ==legalább 1, de 10-nél kisebb==.","k":[8,9],"f":[7],"p":[3],"h":[4]}],
"hatvany-gyok": [{"r":"A hatvány","q":"Mit jelent a nulla, a negatív és a tört kitevő?","c":"A hatvány értelmezése","l":"Az új kitevőket úgy értelmezzük, hogy a ==régi azonosságok érvényben maradjanak==.","k":[0,5,6],"f":[0,1,6],"p":[0],"h":[3,4]},{"r":"Azonosságok","q":"Mit tehetsz a kitevőkkel szorzáskor, osztáskor, hatványozáskor?","c":"A hatványozás azonosságai","l":"Az azonosságok szorzatra és hányadosra szólnak, ==összegre nem==.","k":[1,2,7],"f":[2],"p":[1],"h":[0],"n":[0,4]},{"r":"Gyökök","q":"Mikor értelmezhető egy gyök, és mennyi az értéke?","c":"Négyzetgyök és $n$-edik gyök","l":"Páros gyök alatt nem állhat negatív szám, és ==$\\sqrt{x^2}=|x|$==.","k":[3,4,8,9],"f":[3,4,5],"g":[0],"p":[2,3,4],"h":[1,2],"n":[1,2,3,5]}],
"logaritmus": [{"r":"A fogalom","q":"Melyik kitevőre kell emelni az alapot?","c":"A logaritmus fogalma","l":"$\\log_a b$ ==egy kitevő==: az, amelyre $a$-t emelve $b$-t kapsz.","k":[0],"f":[0,1,4],"g":[0],"p":[0],"h":[3],"n":[0]},{"r":"Azonosságok","q":"Mi lesz a szorzatból, ha a logaritmusát veszed?","c":"A logaritmus azonosságai","l":"==A szorzat logaritmusa összeg, a hányadosé különbség==, a hatványé szorzat; összeg logaritmusára nincs ilyen szabály.","k":[2],"f":[2],"p":[2,3],"h":[0,2],"n":[1,3]},{"r":"Más alap","q":"Hogyan számolsz ki számológéppel bármilyen alapú logaritmust?","c":"Áttérés más alapra","l":"Az új alapú logaritmusok hányadosát kell venni: ==$\\log_a b=\\frac{\\lg b}{\\lg a}$==.","k":[1,3],"f":[3],"p":[1],"h":[1],"n":[2,4]}],
"algebrai-kifejezesek": [{"r":"Polinomok","q":"Mit árul el egy polinom foka?","l":"A polinom foka a ==legmagasabb kitevő==, amelynek az együtthatója nem nulla.","k":[0],"f":[0]},{"r":"Azonosságok","q":"Hogyan ismered fel, hogy egy kifejezés szorzattá alakítható?","c":"Nevezetes azonosságok","l":"==Előbb emelj ki==, utána keress nevezetes azonosságot; az $(a+b)^2$-ből sose hagyd ki a $2ab$-t.","k":[1,3],"f":[1,2,3,4],"g":[0],"p":[2,3,4],"h":[0],"n":[0,2,4]},{"r":"Algebrai törtek","q":"Mikor egyszerűsíthetsz egy betűs törtet?","l":"==Csak szorzótényezővel egyszerűsíthetsz==, és a kikötést az eredeti nevezőre írd fel.","k":[2],"f":[5],"p":[0,1],"h":[1,2,3],"n":[1,3]}],
"egyenlet-alapok": [{"r":"Alaphalmaz","q":"Milyen számok közt keresed a megoldást?","c":"Alaphalmaz és értelmezési tartomány","l":"Az értelmezési tartományt az ==elején írd fel==, a megoldásokat pedig hasonlítsd össze vele.","k":[0,2],"f":[0,1],"p":[2],"h":[3]},{"r":"Átalakítások","q":"Melyik lépés után kell mindenképp ellenőrizned?","c":"Ekvivalens átalakítás, hamis gyök","l":"Négyzetre emelés után ==hamis gyök jelenhet meg==, ismeretlennel osztva pedig ==gyök veszhet el==.","k":[1],"f":[2,3,4],"ka":[3],"p":[0],"h":[0,1],"n":[0,3]},{"r":"Módszerek","q":"Mit tehetsz, ha a mérlegelv nem elég?","c":"Új ismeretlen, értékkészlet","l":"Nézd meg, ==van-e ismétlődő kifejezés==, vagy olyan tagok összege nulla-e, amelyek külön-külön nem lehetnek negatívak.","k":[1,4],"f":[5,6],"g":[0],"p":[3,4],"n":[2]},{"r":"Szöveges feladat","q":"Hogyan lesz a mondatokból egyenlet?","c":"Szöveges feladatok","l":"Először ==írd le, mit jelöl az ismeretlen==, a végén pedig a szöveg szerint is ellenőrizz.","k":[3],"p":[1],"h":[2],"n":[1,4,5,6]}],
"linearis": [{"r":"Egy ismeretlen","q":"Hány megoldása lehet az $ax=b$ egyenletnek?","c":"Elsőfokú egyenlet","l":"==Ha $a\\ne0$, egy megoldás van==; ha $a=0$, akkor vagy egy sincs, vagy minden szám megoldás.","k":[0],"f":[0],"n":[0]},{"r":"Egyenletrendszer","q":"Melyik módszerrel ejted ki az egyik ismeretlent?","c":"Egyenletrendszer két ismeretlennel","l":"Mindkét módszer célja ugyanaz: ==egyetlen egyenlet egyetlen ismeretlennel==.","k":[0],"f":[1,2,3],"g":[0],"p":[0,3],"h":[1],"n":[5]},{"r":"Paraméter","q":"Mit teszel, ha az együttható is ismeretlen?","c":"Paraméteres egyenlet","l":"Osztás előtt mindig nézd meg külön azt az esetet, ==amikor az együttható nulla==.","k":[1],"f":[4],"p":[1],"h":[0],"n":[1,3]},{"r":"Három ismeretlen","q":"Hogyan vezetsz vissza három egyenletet kettőre?","c":"Egyenletrendszer három ismeretlennel","l":"Két különböző egyenletpárból ==ugyanazt az ismeretlent== ejtsd ki.","k":[2],"ka":[2],"p":[2],"h":[2],"n":[2,4]}],
"masodfoku": [{"r":"Megoldóképlet","q":"Hány megoldása van, és hogyan számolod ki?","c":"Diszkrimináns és megoldóképlet","l":"==Rendezd nullára==, számold ki a $D=b^2-4ac$ értékét, és csak utána használd a képletet.","k":[0,1,5],"f":[0,1,2],"t":[0],"g":[0],"p":[0,1],"h":[0,1]},{"r":"Teljes négyzet, gyöktényezők","q":"Milyen alakba írva látszik azonnal a megoldás?","c":"Teljes négyzet és gyöktényezős alak","l":"A gyöktényezős alakból a ==gyökök==, a teljes négyzetből a ==csúcspont== olvasható le.","k":[2,3],"f":[5,3],"p":[5],"n":[0]},{"r":"Viète-formulák","q":"Mit tudhatsz a gyökökről anélkül, hogy kiszámolnád őket?","c":"A gyökök és az együtthatók","l":"A gyökök ==összege $-\\frac ba$, szorzata $\\frac ca$==, ha vannak valós gyökök.","k":[6],"f":[4],"ka":[4],"p":[2],"h":[3],"n":[3]},{"r":"Szöveges, törtes, paraméteres","q":"Mire kell külön figyelned törtnél, paraméternél és szöveges feladatnál?","c":"Összetettebb feladatok","l":"Törtnél a ==nevező nem lehet nulla==, paraméternél pedig az $a=0$ esetet külön kell vizsgálni.","k":[4,7,8,9],"f":[6],"p":[3,4],"h":[2,4],"n":[1,2,4,5]}],
"magasabb-gyokos": [{"r":"Új ismeretlen","q":"Hogyan lesz másodfokú egy negyedfokú egyenletből?","c":"Új ismeretlen bevezetése","l":"Az új ismeretlen kiszámolása után mindig ==helyettesíts vissza az eredetire==.","k":[0,1],"f":[0,3],"p":[0,4,5],"h":[0,1],"n":[0,3]},{"r":"Gyökös egyenlet","q":"Miért kell minden gyököt ellenőrizni?","c":"Négyzetgyökös egyenlet","l":"A négyzetre emelés ==hamis gyököt hozhat==, ezért helyettesítsd vissza az eredeti egyenletbe.","k":[2,3],"f":[1],"p":[1,2],"h":[2,3],"n":[2,5]},{"r":"Abszolútértékes egyenlet","q":"Hány esetre bontod szét az egyenletet?","l":"Ott bonts esetekre, ahol az abszolútértéken belül előjelváltás van, és ==minden megoldást a saját tartományában ellenőrizz==.","k":[4],"f":[2],"g":[0],"p":[3],"h":[4],"n":[1,4]}],
"exp-log-egyenletek": [{"r":"Exponenciális egyenlet","q":"Mit tehetsz, ha az ismeretlen a kitevőben van?","c":"Exponenciális egyenletek","l":"Ha közös alapra tudod hozni a két oldalt, a ==kitevők is egyenlők==; ha nem, vedd mindkét oldal logaritmusát.","k":[0,2],"f":[0,1],"g":[0],"p":[0,2,4],"h":[0,1],"n":[0,3]},{"r":"Logaritmusos egyenlet","q":"Mit kell kikötnöd, mielőtt nekikezdesz?","c":"Logaritmusos egyenletek","l":"Minden logaritmus ==argumentuma legyen pozitív==; a kikötést az első sorba írd.","k":[3],"f":[2],"p":[3],"h":[2,3],"n":[2,4]},{"r":"Növekedés, bomlás","q":"Hogyan számolod ki, mikor feleződik vagy duplázódik valami?","c":"Exponenciális folyamatok","l":"Ha egy mennyiség egyenlő idők alatt mindig ugyanannyiszorosára változik, az ==$N_0q^t$ képlet== írja le.","k":[1],"f":[3],"g":[1],"p":[1,5],"n":[1,5,6,7]}],
"trig-egyenletek": [{"r":"Alapegyenletek","q":"Miért van végtelen sok megoldás?","c":"Az alapegyenletek","l":"A megoldásokhoz ==mindig írd oda a periódust==: szinusznál és koszinusznál $2k\\pi$, tangensnél $k\\pi$, ahol $k\\in\\mathbb Z$.","k":[0],"f":[0,1,2,4],"g":[0],"p":[0,3],"h":[0,1,3,4],"n":[0,3]},{"r":"Visszavezetés","q":"Hogyan lesz egyetlen szögfüggvény az egyenletben?","c":"Visszavezetés azonosságokkal","l":"Hozd egy szögfüggvényre vagy alakítsd szorzattá; ==szögfüggvénnyel ne ossz==, mert gyököt veszíthetsz.","k":[0],"f":[3],"p":[1,2],"h":[2],"n":[1,2,4]}],
"egyenlotlensegek": [{"r":"Elsőfokú, abszolútértékes","q":"Mikor fordul meg a relációjel?","c":"Mérlegelv és abszolútérték","l":"Negatív számmal szorozva vagy osztva a ==relációjel megfordul==.","k":[0,1],"f":[0,4],"ka":[1],"t":[0],"h":[0,3],"n":[0,2,5,6]},{"r":"Másodfokú","q":"Hol van a parabola a tengely fölött?","c":"Másodfokú egyenlőtlenség","l":"==Keresd meg a zérushelyeket==, és a parabola állásából olvasd le, hol pozitív és hol negatív.","k":[0,1],"f":[1],"p":[0,5],"h":[4],"n":[1]},{"r":"Törtes","q":"Miért nem szorozhatsz egyszerűen a nevezővel?","c":"Törtes egyenlőtlenség","l":"A nevező előjele nem ismert, ezért ==rendezz nullára, és készíts előjeltáblázatot==.","k":[2],"f":[2],"g":[0],"p":[1],"h":[1],"n":[3]},{"r":"Gyökös, exponenciális, logaritmusos","q":"Hogyan szól bele az alap a relációjel irányába?","c":"További egyenlőtlenségek","l":"Ha az alap 0 és 1 között van, a függvény csökken, ezért a ==relációjel megfordul==.","k":[2],"f":[3],"p":[2,3,4],"h":[2],"n":[4]}],
"kozepertekek": [{"r":"A négy közép","q":"Hányféle „átlaga” lehet két számnak?","c":"A négy középérték","l":"Pozitív számokra a sorrend mindig: ==harmonikus, mértani, számtani, négyzetes==; egyenlőség csak egyenlő számoknál van.","k":[0,1],"f":[0,1],"g":[0],"p":[0,3],"h":[0],"n":[0,4]},{"r":"Szélsőérték","q":"Hogyan találod meg a legnagyobb vagy legkisebb értéket deriválás nélkül?","c":"Szélsőérték középértékekkel","l":"Állandó összegnél a szorzat, állandó szorzatnál az összeg becsülhető, és az ==egyenlőség esetét mindig ellenőrizd==.","k":[2],"f":[2],"p":[1,2],"h":[1,2],"n":[1,2,3]}],
"fuggveny-fogalom": [{"r":"Mi a függvény?","q":"Mikor függvény egy hozzárendelés?","c":"A függvény fogalma","l":"Az értelmezési tartomány minden eleméhez ==pontosan egy érték== tartozik.","k":[0,1,5],"f":[0,1,5],"p":[0,3],"h":[0,1]},{"r":"Helyettesítési érték","q":"Mennyi a függvényérték egy adott helyen, és hol vesz fel egy adott értéket?","c":"Helyettesítési érték, műveletek","l":"Az $f(3)$ kiszámítása ==behelyettesítés==, az $f(x)=3$ megoldása ==egyenlet==.","k":[2,6],"f":[2,4],"n":[0]},{"r":"Inverz","q":"Mikor fordítható meg egy hozzárendelés?","c":"Kölcsönösen egyértelmű függvény, inverz","l":"==Csak kölcsönösen egyértelmű függvénynek van inverze==; a grafikonja az eredeti tükörképe az $y=x$ egyenesre.","k":[3,4,7],"f":[3,6],"g":[0],"p":[1],"h":[2,3],"n":[1,4]},{"r":"Összetett függvény","q":"Melyik függvényt alkalmazod először?","l":"Az $f(g(x))$-ben ==előbb a belső $g$, utána a külső $f$== dolgozik; a sorrend nem cserélhető fel.","k":[8],"f":[7],"p":[2],"h":[4],"n":[2,3]}],
"alapfuggvenyek": [{"r":"Lineáris, másodfokú","q":"Mit árul el az egyenes meredeksége és a parabola csúcsa?","c":"Lineáris és másodfokú függvény","l":"Az egyenesnél a ==meredekséget==, a parabolánál a ==csúcspontot== keresd meg először.","k":[0],"f":[0,1],"p":[0],"h":[3],"n":[0]},{"r":"Gyök, reciprok, hatvány","q":"Hol nincs értelmezve a függvény?","c":"Gyök-, reciprok-, hatvány- és abszolútérték-függvény","l":"A gyökfüggvény ==csak nemnegatív számokra==, a reciprokfüggvény ==csak nullától különböző számokra== értelmezett.","k":[0,1],"f":[2,3,4,5],"h":[0],"n":[4]},{"r":"Exponenciális, logaritmus","q":"Mikor nő és mikor csökken?","c":"Exponenciális és logaritmusfüggvény","l":"Ha az alap 1-nél nagyobb, ==mindkettő nő==; ha 0 és 1 közötti, ==mindkettő csökken==.","k":[0,1,2],"f":[6,7],"p":[1,2,3],"h":[1,2],"n":[1,2,3]},{"r":"Trigonometrikus","q":"Mi ismétlődik, és milyen gyakran?","c":"Trigonometrikus függvények","l":"A szinusz és a koszinusz periódusa ==$2\\pi$, a tangensé $\\pi$==.","k":[0,1],"f":[8,9],"t":[0],"g":[0]}],
"transzformaciok": [{"r":"Eltolás","q":"Merre mozdul a grafikon?","l":"A függvényértékhez adott szám fel-le, a változóhoz adott szám ==ellenkező irányba==, jobbra-balra tol.","k":[0,1],"f":[6,0,1],"g":[0],"p":[0],"h":[0],"n":[0,3]},{"r":"Nyújtás, tükrözés","q":"Mit csinál a szorzó a függvény előtt és a változó előtt?","c":"Nyújtás, zsugorítás, tükrözés","l":"A függvény előtti szorzó ==függőlegesen nyújt==, a változó előtti szorzó ==vízszintesen zsugorít==.","k":[1,2],"f":[2,3,4],"ka":[3],"t":[0],"p":[1],"h":[1,3]},{"r":"Több lépés","q":"Milyen sorrendben végzed el a lépéseket?","c":"Több lépés egymás után","l":"==Belülről kifelé haladj==: előbb a változón, utána a függvényértéken végzett lépések jönnek.","k":[1,2],"f":[5],"p":[2,3],"h":[2],"n":[1,2,4]}],
"fuggveny-jellemzes": [{"r":"Menet, szélsőérték","q":"Hol nő, hol csökken, és hol a legnagyobb?","c":"Monotonitás és szélsőérték","l":"A szélsőértéknek ==helye és értéke is van==: mindkettőt add meg.","k":[0],"f":[0,1],"g":[0],"p":[0],"h":[0],"n":[0]},{"r":"Paritás, periódus, korlát","q":"Milyen szabályosságot mutat a függvény?","c":"Paritás, periodicitás, korlátosság","l":"A paritást ==általános $x$-szel kell igazolni==, egy-két kipróbált érték nem elég.","k":[1,2],"f":[2,3,4],"p":[1,3],"h":[2],"n":[3]},{"r":"Konvexitás","q":"Merre görbül a grafikon?","c":"Konvex és konkáv","l":"Konvex függvénynél a ==húr a grafikon fölött halad==, konkávnál alatta.","k":[3],"f":[5],"g":[1],"h":[3]},{"r":"Szélsőérték-feladat","q":"Mikor lesz a legnagyobb vagy a legkisebb?","c":"Szélsőérték-feladatok","l":"Írj fel egyváltozós másodfokú függvényt, és nézd meg, hogy a ==csúcs a megengedett tartományba esik-e==.","k":[4],"p":[2],"h":[1],"n":[1,2,4,5]}],
"sorozatok": [{"r":"Megadás","q":"Hogyan adod meg egy sorozat tagjait?","c":"A sorozat és megadása","l":"Rekurziónál minden tagot az ==előző tagból== számolsz, képletnél ==közvetlenül a sorszámból==.","k":[0],"f":[0],"p":[0],"h":[0],"n":[0]},{"r":"Monotonitás, korlátosság","q":"Nő vagy csökken, és van-e határa?","c":"Monotonitás és korlátosság","l":"A monotonitást ==két szomszédos tag különbségéből== vagy pozitív tagoknál a hányadosából olvasd le.","k":[1],"f":[1,2],"g":[0],"p":[1,3],"h":[2],"n":[4]},{"r":"Határérték","q":"Mihez közelednek a tagok?","c":"Konvergencia és határérték","l":"Tört alakú sorozatnál ossz végig a ==nevező legmagasabb hatványával==, és csak utána következtess.","k":[2,3],"f":[3,4,5],"g":[1],"p":[2],"h":[1,3],"n":[1,2,3]}],
"szamtani-mertani": [{"r":"Számtani sorozat","q":"Mi állandó, ha mindig ugyanannyit adsz hozzá?","l":"Az $n$-edik tagig $n-1$ lépés vezet, ezért a differenciát ==$(n-1)$-gyel szorozd==.","k":[0,3],"f":[0,1,2],"p":[0,2],"h":[0,3],"n":[0,2,3]},{"r":"Mértani sorozat","q":"Mi állandó, ha mindig ugyanannyival szorzol?","l":"==A tagoknál $q^{n-1}$, az összegképletben $q^n$== szerepel, és $q=1$ esetén külön képlet kell.","k":[1,3],"f":[3,4,5],"p":[1,4],"h":[1,2,4],"n":[1,4]},{"r":"A kettő együtt","q":"Honnan tudod, melyikkel van dolgod?","c":"Számtani és mértani sorozat együtt","l":"Három szomszédos tagnál a ==középső a két szélső számtani==, illetve pozitív tagoknál mértani közepe.","k":[2],"f":[6],"t":[0],"g":[0],"p":[3],"n":[5]}],
"vegtelen-sor": [{"r":"Az összeg","q":"Hogyan lehet végtelen sok szám összege véges?","c":"A végtelen mértani sor összege","l":"Csak akkor van véges összeg, ==ha $|q|<1$==; ezt számolás előtt ellenőrizd.","k":[0],"f":[0,1,2],"g":[0],"h":[0,2],"n":[0,1,2]},{"r":"Alkalmazások","q":"Hol bukkan fel végtelen mértani sor egy feladatban?","c":"Tizedes törtek, alakzatok, pattogó labda","l":"Keresd meg az ==első tagot== és azt, ==hányszorosára változik lépésenként== a mennyiség.","k":[0],"p":[0,1,2,3],"h":[1],"n":[3,4]}],
"penzugy": [{"r":"Kamatos kamat","q":"Mennyi lesz a pénzed néhány év múlva?","l":"A tőke minden időszakban ==ugyanazzal a szorzóval nő==; százalékokat ne adj össze.","k":[0],"f":[0],"p":[0],"h":[2,3],"n":[0,3]},{"r":"Gyűjtőjáradék","q":"Mennyi gyűlik össze, ha rendszeresen félreteszel?","l":"Az első befizetés kamatozik a legtovább, az utolsó a legrövidebb ideig; az összegük ==mértani sorozat==.","k":[1],"f":[1],"g":[0],"p":[1,3],"h":[1],"n":[1,5]},{"r":"Törlesztőrészlet","q":"Mennyit fizetsz vissza havonta egy hitelnél?","l":"==Havi törlesztéshez havi kamat kell==: a hitelt és a részleteket ugyanarra az időpontra számold át.","k":[1],"f":[2],"p":[2],"h":[0],"n":[4,6]},{"r":"Ajánlatok","q":"Melyik ajánlat éri meg jobban?","c":"THM, kockázat, összehasonlítás","l":"Ajánlatoknál az ==összes kifizetést hasonlítsd össze==, ne csak a havi részletet.","k":[2],"f":[3],"n":[2]}],
"hatarertek": [{"r":"Végesben","q":"Mihez közelít a függvény, ha közelítesz egy számhoz?","c":"Határérték egy adott helyen","l":"A $\\frac00$ nem eredmény: ==előbb alakíts át, egyszerűsíts==, utána helyettesíts be.","k":[0],"f":[0,3],"p":[0,3],"h":[0,1],"n":[0,1]},{"r":"Végtelenben","q":"Mi történik nagyon nagy $x$ esetén?","c":"Határérték a végtelenben","l":"Törtnél ossz végig a ==nevező legmagasabb hatványával==; ami $\\frac1x$-szel arányos, az nullához tart.","k":[0],"f":[1,2],"g":[0],"p":[1],"h":[2],"n":[3]},{"r":"Folytonosság","q":"Mikor rajzolható meg a grafikon egy ponton át megszakítás nélkül?","l":"Egy pontban akkor folytonos, ha a ==bal és a jobb oldali határérték is megegyezik== a helyettesítési értékkel.","k":[1],"f":[4],"p":[2],"n":[2,4]}],
"derivalt": [{"r":"A derivált","q":"Milyen gyorsan változik a függvény egy pillanatban?","c":"A derivált fogalma","l":"A differenciahányados a ==szelő, a derivált az érintő meredeksége==.","k":[0],"f":[0,1],"g":[0],"p":[0,3]},{"r":"Szabályok","q":"Hogyan deriválsz hatványt, szorzatot, hányadost?","c":"Deriválási szabályok","l":"Szorzatnál és hányadosnál ==nem elég külön deriválni a két részt==: a szabály tagjait és előjelét pontosan írd fel.","k":[0,2],"f":[2,4],"p":[1],"h":[0,1,3],"n":[0,2,4]},{"r":"Összetett függvény","q":"Mit teszel, ha egy függvény belsejében is függvény van?","c":"Összetett függvény deriváltja","l":"A külső függvény deriváltját mindig ==szorozd meg a belső függvény deriváltjával==.","k":[1],"f":[3],"p":[2],"h":[2],"n":[1,3]}],
"fuggvenyvizsgalat": [{"r":"Érintő","q":"Hogyan írod fel a grafikon érintőjét egy pontban?","c":"Az érintő egyenlete","l":"A meredekség a ==derivált értéke az adott helyen==, vagyis $f'(a)$, nem maga $f'(x)$.","k":[0],"f":[0],"p":[0],"h":[3],"n":[1,3]},{"r":"Menet és szélsőérték","q":"Mit mutat az első derivált előjele?","c":"Monotonitás és szélsőérték","l":"Szélsőérték ott van, ==ahol a derivált előjelet vált==; az $f'(a)=0$ önmagában kevés.","k":[0],"f":[1,2],"t":[0],"g":[0],"h":[0,1],"n":[0]},{"r":"Konvexitás","q":"Merre görbül a grafikon, és hol változik meg?","c":"Konvexitás, teljes vizsgálat","l":"Pozitív második deriváltnál a függvény ==konvex, negatívnál konkáv==, az előjelváltás helyén inflexió van.","k":[0],"f":[3],"p":[1,3]},{"r":"Szélsőérték-feladat","q":"Hogyan lesz a dobozból vagy a kerítésből függvény?","c":"Szöveges szélsőérték-feladatok","l":"Írd fel a célfüggvényt ==egyetlen változóval==, add meg a tartományát, és csak azután deriválj.","k":[0],"p":[2],"h":[2],"n":[2,4,5,6]}],
"integral": [{"r":"Téglalapok","q":"Hogyan mérhető meg egy görbe alatti terület?","c":"Terület téglalapokkal","l":"A határozott integrál ==előjeles terület==: a tengely fölött pozitív, alatta negatív.","k":[0,1],"f":[0,1,2],"g":[0]},{"r":"Primitív függvény","q":"Mi a deriválás megfordítása?","l":"Az $F$ akkor primitív függvénye $f$-nek, ==ha $F'=f$==; ezt mindig ellenőrizheted visszaderiválással.","k":[1],"f":[3,4,6],"h":[1,2],"n":[3]},{"r":"Kiszámítás","q":"Hogyan lesz a primitív függvényből szám?","c":"Newton–Leibniz-tétel","l":"==Helyettesítsd be a felső határt==, és ==vond ki belőle== az alsó határnál kapott értéket.","k":[1,2],"f":[5],"p":[0],"n":[0]},{"r":"Terület","q":"Mikor nem egyezik meg az integrál és a terület?","c":"Területszámítás integrállal","l":"A zérushelyeknél és a metszéspontoknál ==bonts szét==, és minden rész területét pozitív számként add össze.","k":[2],"p":[1,2,3],"h":[0,3],"n":[1,2,4]}],
"terelemek": [{"r":"Alapfogalmak, szögek","q":"Milyen szögek egyenlők, és melyek egészítik ki egymást?","c":"Alapfogalmak és szögpárok","l":"A párhuzamosokat metsző egyenesnél csak ==egyenlő vagy egymást $180^\\circ$-ra kiegészítő szögek== keletkeznek.","k":[0,1,2],"f":[0,1],"p":[0],"n":[0]},{"r":"Távolság és szög","q":"Melyik szakaszt és melyik szöget kell keresned?","c":"Térelemek távolsága és hajlásszöge","l":"A távolság ==mindig merőleges szakasz hossza==, a hajlásszög pedig legfeljebb $90^\\circ$.","k":[3],"f":[2,3],"g":[0],"p":[1,4],"h":[0,2],"n":[1,3,4]},{"r":"Kitérő egyenesek","q":"Mekkora a szögük, ha nem is találkoznak?","l":"==Told el az egyiket párhuzamosan==, amíg metszi a másikat; a távolságuk a közös merőleges szakasz hossza.","k":[4],"f":[4],"p":[2],"h":[1],"n":[2]},{"r":"Merőleges vetítés","q":"Mekkora lesz egy szakasz vagy síkidom árnyéka?","l":"A vetület a hossz vagy a terület ==$\\cos\\alpha$-szorosa==.","k":[5],"f":[5],"p":[3]}],
"ponthalmazok": [{"r":"Kör, felező egyenesek","q":"Hol vannak azok a pontok, amelyek ugyanolyan messze vannak valamitől?","c":"Kör, felezőmerőleges, szögfelező","l":"Minden nevezetes ponthalmaz ==egy távolságfeltétel==: egy ponttól, két ponttól vagy két egyenestől mérsz.","k":[0,1],"f":[0,1,2],"p":[0,3],"h":[0,1],"n":[0,2,4]},{"r":"Parabola","q":"Mi van egyenlő távolságra egy ponttól és egy egyenestől?","l":"A parabola minden pontja ==ugyanolyan messze van a fókusztól, mint a vezéregyenestől==.","k":[2],"f":[3],"g":[0],"p":[2]},{"r":"Koordináta-rendszerben","q":"Hogyan ábrázolsz egyenlőtlenséggel megadott ponthalmazt?","c":"Ponthalmazok a koordináta-rendszerben","l":"==Rajzold meg előbb a határvonalat==, döntsd el, hozzátartozik-e, és egy ponttal ellenőrizd az oldalt.","k":[3],"f":[4],"p":[1],"h":[2],"n":[1,3]}],
"egybevagosag": [{"r":"Transzformációk","q":"Mi marad változatlan tükrözéskor, forgatáskor, eltoláskor?","c":"Egybevágósági transzformációk","l":"==A távolságok és a szögek megmaradnak==; a tengelyes tükrözés a körüljárás irányát megfordítja.","k":[0,1,5,6],"f":[0,1,2,3,7],"ka":[2],"p":[2]},{"r":"Koordinátákkal","q":"Hová kerül egy pont a tükrözés vagy a forgatás után?","c":"Transzformációk koordinátákkal","l":"Origó körüli $90^\\circ$-os forgatásnál a ==két koordináta helyet cserél==, és az egyik előjele megváltozik.","k":[2],"ka":[3],"g":[0],"p":[0,3],"h":[1,2],"n":[1,3]},{"r":"Egybevágó háromszögek","q":"Melyik három adat elég ahhoz, hogy két háromszög egybevágó legyen?","l":"Két oldal és egy szög csak akkor elég, ==ha a szög a két oldal közti==, vagy a nagyobbik oldallal szemközti.","k":[3],"f":[4,5],"p":[1],"h":[0],"n":[2,4]},{"r":"Szimmetria","q":"Milyen transzformáció viszi önmagába az alakzatot?","l":"A tengelyes szimmetriát tükrözés, a középpontosat ==$180^\\circ$-os forgatás== mutatja meg.","k":[4],"f":[6],"n":[0]}],
"hasonlosag": [{"r":"Nagyítás, kicsinyítés","q":"Mi változik és mi marad ugyanaz nagyításkor?","c":"Középpontos hasonlóság","l":"==A szögek megmaradnak==, minden hossz ugyanannyiszorosára változik.","k":[0,1,5],"f":[0,1,2],"g":[0],"n":[0]},{"r":"Hasonló háromszögek","q":"Miről látod, hogy két háromszög hasonló?","l":"==Két egyenlő szögpár már elég==; az arányt mindig megfelelő oldalak közt írd fel.","k":[2,3],"f":[3],"p":[0],"n":[1,2]},{"r":"Terület, térfogat","q":"Hányszoros a terület, ha a hossz kétszeres?","c":"Terület és térfogat aránya","l":"A terület ==$\\lambda^2$-szeresére, a térfogat $\\lambda^3$-szorosára== változik.","k":[4],"f":[4],"p":[1,4],"h":[0],"n":[3,4]},{"r":"Szelők, szögfelező","q":"Milyen arányban vágja szét az egyenes az oldalakat?","c":"Párhuzamos szelők, szögfelező tétel","l":"A szögfelező a szemközti oldalt a ==szomszédos oldalak arányában== osztja.","k":[6,7],"f":[5,6],"p":[2,3],"h":[1,2]}],
"haromszogek": [{"r":"Csoportok, alaptételek","q":"Mikor létezik egy háromszög, és milyen fajta?","c":"Csoportosítás, alapösszefüggések","l":"Három szakaszból akkor lesz háromszög, ha a ==két rövidebb összege nagyobb a leghosszabbnál==.","k":[0,1,2,3],"f":[0,1],"p":[0,3],"h":[0]},{"r":"Nevezetes vonalak","q":"Mi hol metszi egymást, és mire jó?","c":"Nevezetes vonalak és pontok","l":"Az oldalfelező merőlegesek a ==köré írt==, a szögfelezők a ==beírt kör középpontját== adják.","k":[4,5,7],"f":[2,3,4,5,6],"t":[0],"g":[0],"p":[2],"h":[1],"n":[2]},{"r":"Pitagorasz-tétel","q":"Hogyan kapod meg a hiányzó oldalt?","l":"==Csak derékszögű háromszögben érvényes==, és az átfogó a derékszöggel szemközti oldal.","k":[6,8],"f":[7],"ka":[4],"h":[2],"n":[0,4]},{"r":"Magasság- és befogótétel","q":"Mire való az átfogóhoz tartozó magasság?","c":"Magasságtétel, befogótétel","l":"A befogót mindig a ==saját vetületével== párosítsd.","k":[9],"f":[8],"p":[1],"h":[3],"n":[1,3]}],
"negyszog-sokszog": [{"r":"Négyszögek","q":"Miben különbözik a trapéz, a paralelogramma, a rombusz és a deltoid?","c":"Speciális négyszögek","l":"==A tulajdonságok öröklődnek==: a négyzet egyszerre téglalap, rombusz és paralelogramma.","k":[0],"f":[0],"p":[1,3]},{"r":"Sokszögek","q":"Mennyi a szögek összege, és hány átló van?","c":"Sokszögek szögei és átlói","l":"Egy csúcsból húzott átlók ==$n-2$ háromszögre== bontják a sokszöget.","k":[1,3],"f":[1,2,3],"g":[0],"p":[0],"h":[0],"n":[0,1,3]},{"r":"Húr- és érintőnégyszög","q":"Mikor rajzolható kör egy négyszög köré vagy bele?","c":"Húrnégyszög, érintőnégyszög","l":"Húrnégyszögben a ==szemközti szögek összege $180^\\circ$==, érintőnégyszögben a szemközti oldalak összege egyenlő.","k":[2],"f":[4,5],"p":[2],"h":[1,2],"n":[2,4]}],
"kor-geometria": [{"r":"Kör és érintő","q":"Mit tudsz az érintőről és a sugárról?","c":"A kör részei, érintő","l":"Az érintő ==merőleges az érintési pontba húzott sugárra==, így derékszögű háromszög keletkezik.","k":[0,1,5],"f":[0,1],"p":[0,4],"n":[3]},{"r":"Ív, körcikk","q":"Mekkora darabja a körnek egy adott szög?","c":"Ívhossz, körcikk, radián","l":"Az ív hossza és a körcikk területe ==egyenesen arányos a középponti szöggel==.","k":[2,3,6],"f":[2,3],"p":[1,3],"h":[1],"n":[0]},{"r":"Kerületi szögek","q":"Mekkora szögben látszik egy húr a körvonalról?","c":"Kerületi és középponti szög","l":"A kerületi szög ==fele az ugyanahhoz az ívhez tartozó középponti szögnek==.","k":[7,8],"f":[4,5,6],"g":[0],"p":[2],"h":[0],"n":[2,4]},{"r":"Thalész-tétel","q":"Honnan látszik derékszögben a kör átmérője?","l":"Ha az egyik oldal a köré írt kör átmérője, a ==vele szemközti szög derékszög==; ez megfordítva is igaz.","k":[4,9],"f":[7],"h":[2],"n":[1]}],
"vektorok": [{"r":"Műveletek","q":"Hogyan adsz össze két irányított szakaszt?","c":"Vektorok és műveletek","l":"Az összeadás és a számmal szorzás ==koordinátánként== történik.","k":[0,1,2],"f":[0,1,2],"g":[0]},{"r":"Koordináták, felbontás","q":"Hogyan írod le egy vektort számokkal?","c":"Koordináták, vektorfelbontás","l":"Az $\\overrightarrow{AB}$ koordinátáit a ==végpont mínusz kezdőpont== adja.","k":[1,5,6],"f":[3,4,7],"p":[0,2],"h":[1,2],"n":[0,3,4]},{"r":"Skaláris szorzat","q":"Mit árul el két vektor szorzata a szögükről?","l":"A skaláris szorzat szám; ==ha nulla==, és egyik vektor sem nullvektor, akkor ==merőlegesek==.","k":[3,4,7],"f":[5,6],"p":[1,3],"h":[0],"n":[1,2]}],
"szogfuggvenyek": [{"r":"Hegyesszögek","q":"Milyen oldalak aránya a szinusz, a koszinusz és a tangens?","c":"Hegyesszögek szögfüggvényei","l":"Derékszögű háromszögben a szögfüggvény ==két oldal hányadosa==, és csak a szögtől függ.","k":[0,3,4],"f":[0,2],"t":[0],"p":[0,3],"h":[0],"n":[0]},{"r":"Összefüggések","q":"Hogyan kapod meg az egyik szögfüggvényből a másikat?","l":"A $\\sin^2\\alpha+\\cos^2\\alpha=1$ gyökvonásánál az ==előjelet a szög nagysága dönti el==.","k":[1,2],"f":[1],"h":[1,3],"n":[1,3]},{"r":"Forgásszögek","q":"Mit jelent a szinusz $90^\\circ$ fölött?","c":"Forgásszögek az egységkörön","l":"Az egységkör pontjának ==első koordinátája a koszinusz, a második a szinusz==.","k":[5],"f":[3,4],"t":[1],"g":[0],"p":[1]},{"r":"Addíciós tételek","q":"Hogyan számolod ki két szög összegének szinuszát?","l":"Az összeg szinusza ==nem a szinuszok összege==.","k":[6],"f":[5],"p":[2],"h":[2],"n":[2,4]}],
"sin-cos-tetel": [{"r":"Koszinusztétel","q":"Mit tehetsz, ha nem derékszögű a háromszög?","l":"==Két oldalból és a közbezárt szögből== a harmadik oldalt, három oldalból bármelyik szöget megkapod.","k":[0,2],"f":[1],"ka":[2],"g":[0],"p":[0,3],"h":[1,2],"n":[0,1,3]},{"r":"Szinusztétel","q":"Milyen arányban állnak az oldalak?","l":"Az oldalak úgy aránylanak egymáshoz, mint a ==velük szemközti szögek szinuszai==.","k":[0,1],"f":[0],"p":[2],"n":[2,4]},{"r":"Két megoldás","q":"Mikor lesz két különböző háromszög?","c":"A kétértelmű eset","l":"Ha szinusztétellel szöget számolsz, vizsgáld meg a ==$180^\\circ-\\alpha$ lehetőséget is==.","k":[0],"f":[2],"p":[1],"h":[0]}],
"koord-pont-egyenes": [{"r":"Pontok, szakaszok","q":"Hogyan számolsz távolságot koordinátákból?","c":"Távolság, felezőpont, súlypont","l":"A felezőpont a két végpont ==koordinátáinak átlaga==, a súlypont a három csúcsé.","k":[0,1,2,3,4],"f":[0,1],"p":[1]},{"r":"Az egyenes egyenlete","q":"Mire van szükséged egy egyenes felírásához?","l":"==Egy pont és egy irány mindig elég==; a függőleges egyenesnek nincs meredeksége, az egyenlete $x=c$.","k":[5,9],"f":[2,3,4],"t":[1],"g":[0],"p":[0],"h":[0,2,3]},{"r":"Párhuzamos, merőleges","q":"Hogyan függ össze két egyenes meredeksége?","c":"Párhuzamos és merőleges egyenesek","l":"Párhuzamosnál a ==meredekségek egyenlők==, merőlegesnél a ==szorzatuk $-1$==.","k":[7,10,11],"f":[5,6],"t":[0],"p":[2],"h":[1],"n":[0,1,4]},{"r":"Háromszögek a síkon","q":"Hogyan oldasz meg geometriai feladatot egyenletekkel?","c":"Metszéspont, összetett feladatok","l":"A metszéspont a két egyenletből álló ==egyenletrendszer megoldása==.","k":[6,8],"p":[3],"n":[2,3,5]}],
"koord-kor-parabola": [{"r":"A kör egyenlete","q":"Hogyan olvasod le a középpontot és a sugarat?","l":"==Alakíts teljes négyzetté==, és figyelj az előjelre: $(x+2)^2$-nél a középpont első koordinátája $-2$.","k":[0,1,2,3],"f":[0,1],"p":[0],"h":[0,1],"n":[0,1,3]},{"r":"Kör és egyenes","q":"Hány közös pontjuk lehet?","c":"Kör és egyenes, érintő","l":"A behelyettesítés után kapott másodfokú egyenlet ==diszkriminánsa== megmondja a közös pontok számát.","k":[4,5],"f":[2,3],"g":[0],"p":[1],"h":[2],"n":[2,4,5]},{"r":"Két kör","q":"Metszik, érintik vagy elkerülik egymást?","l":"Hasonlítsd össze a ==középpontok távolságát a sugarak összegével és különbségével==.","k":[6],"f":[4],"p":[2]},{"r":"Parabola","q":"Hol van a fókusz és a vezéregyenes?","c":"A parabola egyenlete","l":"Az $x^2=2py$ alakban $p$ a ==fókusz és a vezéregyenes távolsága==.","k":[7,8],"f":[5],"p":[3,4],"h":[3]}],
"terulet": [{"r":"Háromszög","q":"Melyik adatokból melyik képlettel számolsz?","c":"A háromszög területe","l":"==Nézd meg, mit ismersz==: magasságot, két oldalt és a közbezárt szöget, három oldalt vagy a beírt kör sugarát.","k":[0,1,3],"f":[0],"p":[0],"h":[0],"n":[1,3]},{"r":"Négyszögek, sokszögek","q":"Hogyan bontod háromszögekre az alakzatot?","c":"Négyszögek és szabályos sokszögek","l":"Szabályos $n$-szög ==$n$ egybevágó egyenlő szárú háromszögből== áll.","k":[2,4],"f":[1,2],"p":[1,3],"h":[2],"n":[0,2]},{"r":"Kör és részei","q":"Mekkora a körből levágott darab?","c":"Kör, körcikk, körszelet","l":"A kisebbik körszelet a ==körcikk és a háromszög területének különbsége==.","k":[2],"f":[3],"g":[0],"p":[2],"h":[1],"n":[4]}],
"terfogat": [{"r":"Hasáb, henger","q":"Hogyan számolod egy test térfogatát és felszínét?","c":"Hasáb, henger és a testek részei","l":"Hasábnál és hengernél a térfogat az ==alapterület és a magasság szorzata==.","k":[0,1,2],"f":[6,5,0],"p":[4],"h":[2],"n":[0]},{"r":"Gúla, kúp","q":"Miért van ott az egyharmad?","l":"A csúcsban végződő testek térfogata az ugyanolyan alapú és magasságú hasáb vagy henger ==harmada==.","k":[2],"f":[1],"g":[0],"p":[0],"h":[0,1],"n":[1,3,5]},{"r":"Gömb","q":"Mi köze a gömbnek a köré írt hengerhez?","l":"A gömbnél egyetlen adat, a ==sugár elég== a felszínhez és a térfogathoz.","k":[2],"f":[2],"p":[1],"n":[2,4]},{"r":"Csonkatestek","q":"Mi marad, ha levágod a csúcsot?","c":"Csonkagúla, csonkakúp","l":"A csonkatest ==egy nagy és egy levágott kis hasonló test különbsége==.","k":[2,3],"f":[3,4],"p":[2,3]}],
"stat-abrazolas": [{"r":"Táblázat, gyakoriság","q":"Hogyan rendezed az összegyűjtött adatokat?","c":"Gyakoriság, osztályok, mintavétel","l":"A relatív gyakoriságok összege ==mindig 1, vagyis 100%==.","k":[1,2,7],"f":[0,1,3],"p":[3],"h":[1,3],"n":[0,7]},{"r":"Kör-, oszlop-, vonaldiagram","q":"Melyik diagram illik az adatokhoz?","c":"Diagramtípusok","l":"Kördiagramot csak akkor használj, ==ha az adatok egy egész részei==.","k":[0,3,4,5],"f":[2],"g":[0],"p":[0],"h":[0],"n":[2,5]},{"r":"Sodrófa-diagram","q":"Hogyan mutatod meg öt számmal az egész adatsort?","l":"==Előbb rendezd növekvő sorba== az adatokat, csak utána keresd a mediánt és a kvartiliseket.","k":[3,8],"p":[2],"h":[2],"n":[1,3,6]},{"r":"Becsapós ábrák","q":"Hogyan csap be egy diagram?","c":"Grafikus manipuláció","l":"Mindig nézd meg, ==honnan indul a tengely==, és egyenletes-e a beosztása.","k":[6],"f":[4],"g":[1],"p":[1],"n":[4,8]}],
"stat-mutatok": [{"r":"Középértékek","q":"Melyik szám jellemzi legjobban az adatokat?","c":"Átlag, medián, módusz","l":"Kiugró értéknél a ==medián mond többet, mint az átlag==; a mediánhoz rendezni kell az adatokat.","k":[0,5],"f":[0,1,2,7],"t":[0],"g":[0],"h":[0,4],"n":[0,9]},{"r":"Szóródás","q":"Mennyire szóródnak az adatok?","c":"Terjedelem, szórás, átlagos eltérés","l":"A szórás az átlagtól mért eltérések ==négyzetének átlagából vont gyök==.","k":[2,4],"f":[3,4,6],"g":[1],"p":[0,2,3],"h":[2,3],"n":[2,4,5,6,8]},{"r":"Súlyozott, egyesített átlag","q":"Hogyan átlagolsz, ha nem minden adat számít ugyanannyit?","c":"Súlyozott és egyesített átlag","l":"Két csoport közös átlagához a ==létszámokkal kell súlyozni==.","k":[1,4],"f":[5],"ka":[3],"p":[1],"h":[1],"n":[1,3,7]},{"r":"Összehasonlítás","q":"Mit mondanak a mutatók két csoportról?","c":"Adathalmazok összehasonlítása","l":"Az összehasonlításhoz ==egy középértéket és egy szóródási mutatót== is említs.","k":[3,6],"f":[8],"n":[10]}],
"valoszinuseg": [{"r":"Események","q":"Mi történhet, és hogyan írod le?","c":"Események és műveletek","l":"==Az „és” a szorzatot, a „vagy” az összeget jelenti==; egymást kizáró események valószínűsége összeadható.","k":[0,2],"f":[0,1,3,4],"g":[0],"p":[5]},{"r":"Klasszikus modell","q":"Hány kedvező eset van az összesből?","l":"A képlet csak akkor használható, ==ha minden elemi esemény egyformán valószínű==.","k":[1,4],"f":[2],"p":[0,1],"h":[0,3],"n":[0,1,6]},{"r":"Független, feltételes","q":"Befolyásolja-e az egyik esemény a másikat?","c":"Független és feltételes valószínűség","l":"==Függetlenségnél a valószínűségek szorozhatók==; feltételesnél a feltétel leszűkíti az összes esetet.","k":[6],"f":[6,7],"t":[0],"g":[1,2],"p":[3],"h":[1,2],"n":[3,7,9,11]},{"r":"Geometriai valószínűség","q":"Mit tehetsz, ha végtelen sok kimenetel van?","l":"Hosszakat vagy területeket hasonlíts össze: a ==kedvező rész és az egész aránya== a valószínűség.","k":[3],"f":[5],"p":[2],"n":[2,4,10]},{"r":"Várható érték","q":"Mennyit nyersz átlagosan?","l":"Minden értéket ==szorozz meg a valószínűségével, és add össze== a szorzatokat.","k":[5],"f":[8],"p":[4],"n":[5,8]}],
"eloszlasok": [{"r":"Binomiális","q":"Hányszor sikerül, ha sokszor ismétled?","c":"Binomiális eloszlás","l":"Független ismétléseknél a ==sikerek helyét is ki kell választani==, ezért kell a $\\binom nk$ szorzó.","k":[0],"f":[2,0],"g":[0],"p":[0],"h":[1,4],"n":[0,3,5,9]},{"r":"Hipergeometriai","q":"Mi változik, ha nem teszed vissza?","c":"Hipergeometriai eloszlás","l":"A számlálóban a ==két kombinációt szorozni kell==, mert mindkét csoportból egyszerre választasz.","k":[0],"f":[1],"p":[1,3],"h":[3],"n":[2,7]},{"r":"Melyik kell?","q":"Visszateszed vagy nem?","c":"Melyik modell kell?","l":"==Visszatevésnél binomiális, visszatevés nélkül hipergeometriai==; „legalább” kérdésnél több tag kell.","k":[0],"t":[0],"g":[1],"p":[2],"h":[0,2],"n":[1,4,6,8]}]
};
