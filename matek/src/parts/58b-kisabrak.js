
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
