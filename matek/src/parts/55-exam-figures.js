
/* A hivatalos érettségi feladatok ábrái, újrarajzolva (SVG vagy HTML-táblázat). A feladatok az eredeti feladatlap képén
   látszanak; ezekből az ábrákból a megoldásokba ágyazunk (<!--fig:azonosító-->), ha a megoldás saját betűjeleket használ.
   A méretek a feladat adataiból számoltak, nem a nyomtatott ábráról mértek; a fényképeket nem vettük át.
   window.EXAM_FIGS[azonosító] = { html, alt, w } – w: a legnagyobb megjelenítési szélesség (px). */
(function () {
  "use strict";
  const r1 = v => Math.round(v * 10) / 10;
  const P = pts => pts.map(p => r1(p[0]) + "," + r1(p[1])).join(" ");
  const svg = (w, h, alt, body) => '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + alt + '">' + body + "</svg>";
  const ln = (a, b, c) => '<line class="' + (c || "xf-ln") + '" x1="' + r1(a[0]) + '" y1="' + r1(a[1]) + '" x2="' + r1(b[0]) + '" y2="' + r1(b[1]) + '"/>';
  const pg = (pts, c) => '<polygon class="' + (c || "xf-ln") + '" points="' + P(pts) + '"/>';
  const pl = (pts, c) => '<polyline class="' + (c || "xf-ln") + '" points="' + P(pts) + '"/>';
  const pa = (d, c) => '<path class="' + (c || "xf-ln") + '" d="' + d + '"/>';
  const ci = (o, r, c) => '<circle class="' + (c || "xf-ln") + '" cx="' + r1(o[0]) + '" cy="' + r1(o[1]) + '" r="' + r1(r) + '"/>';
  const dot = o => '<circle class="xf-dot" cx="' + r1(o[0]) + '" cy="' + r1(o[1]) + '" r="2.6"/>';
  const tx = (o, s, a, c) => '<text class="' + (c || "xf-t") + '" x="' + r1(o[0]) + '" y="' + r1(o[1]) + '"' + (a ? ' text-anchor="' + a + '"' : "") + ">" + s + "</text>";
  const it = s => "<tspan font-style=\"italic\">" + s + "</tspan>";
  const add = (p, v, k) => [p[0] + v[0] * (k === undefined ? 1 : k), p[1] + v[1] * (k === undefined ? 1 : k)];
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const pol = (o, r, deg) => [o[0] + r * Math.cos(deg * Math.PI / 180), o[1] - r * Math.sin(deg * Math.PI / 180)];
  // szögív a csúcsban: a két irány (fokban, matematikai irányítással) között, pozitív irányban a1-től a2-ig
  const arcMark = (o, r, a1, a2) => { const p = pol(o, r, a1), q = pol(o, r, a2); const large = ((a2 - a1 + 360) % 360) > 180 ? 1 : 0; return pa("M" + r1(p[0]) + " " + r1(p[1]) + " A" + r + " " + r + " 0 " + large + " 0 " + r1(q[0]) + " " + r1(q[1]), "xf-th"); };
  const rightMark = (o, u, v, s) => { const a = add(o, u, s), b = add(add(o, u, s), v, s), c = add(o, v, s); return pl([a, b, c], "xf-th"); };
  const unit = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
  // három halmaz Venn-diagramja téglalap alakú alaphalmazban
  function venn(n1, n2, n3, u, alt) {
    const b = rectV();
    return svg(260, 214, alt, b + ci([102, 84], 58) + ci([158, 84], 58) + ci([130, 132], 58) +
      tx([30, 34], it(n1), "middle", "xf-t xf-tb") + tx([230, 34], it(n2), "middle", "xf-t xf-tb") + tx([130, 206], it(n3), "middle", "xf-t xf-tb") + tx([246, 206], it(u), "end", "xf-t xf-tb"));
    function rectV() { return '<rect class="xf-ln" x="6" y="8" width="248" height="202"/>'; }
  }
  const F = {};

  // 2024. május 4. – négyzet, átló harmadolópontjai helyett 4:5:3 arányú felosztás
  (function () {
    const A = [30, 160], B = [160, 160], C = [160, 30], D = [30, 30];
    const Pp = lerp(A, C, 4 / 12), Q = lerp(A, C, 9 / 12), Fm = lerp(A, B, .5);
    F["24maj-4"] = { w: 230, alt: "Az ABCD négyzet AC átlóján a P és Q pont, AP:PQ:QC = 4:5:3; F az AB oldal felezőpontja; az F pontot P-vel és Q-val összekötő szakaszok.",
      html: svg(190, 185, "ABCD négyzet, AC átló, P és Q az átlón, F az AB felezőpontja", pg([A, B, C, D]) + ln(A, C) + ln(Fm, Pp) + ln(Fm, Q) +
        [A, B, C, D, Pp, Q, Fm].map(dot).join("") +
        tx([A[0] - 6, A[1] + 15], it("A"), "end") + tx([B[0] + 6, B[1] + 15], it("B")) + tx([C[0] + 6, C[1] - 4], it("C")) + tx([D[0] - 6, D[1] - 4], it("D"), "end") +
        tx([Pp[0] - 7, Pp[1] - 3], it("P"), "end") + tx([Q[0] - 8, Q[1] - 6], it("Q"), "end") + tx([Fm[0], Fm[1] + 17], it("F"), "middle")) };
  })();

  F["24okt-5"] = { w: 300, alt: "Három halmaz, A, B és C Venn-diagramja a H alaphalmazban.", html: venn("A", "B", "C", "H", "Az A, B, C halmazok Venn-diagramja a H alaphalmazban") };

  // 2024. október 6. – egyenlő szárú háromszög körívvel; a c) részhez a szögfelező szakasszal
  (function () {
    const s = 12.5, O = [22, 178];
    const tri = dx => {
      const o = [O[0] + dx, O[1]], A = add(o, [12 * s, 0]), B = pol(o, 12 * s, 75), C = add(o, [8 * s, 0]), D = pol(o, 8 * s, 75);
      return { o, A, B, C, D };
    };
    const t1 = tri(0), t2 = tri(0);
    const arc = t => "A" + 8 * s + " " + 8 * s + " 0 0 1 " + r1(t.C[0]) + " " + r1(t.C[1]);
    const grey = pa("M" + r1(t1.C[0]) + " " + r1(t1.C[1]) + " L" + r1(t1.A[0]) + " " + r1(t1.A[1]) + " L" + r1(t1.B[0]) + " " + r1(t1.B[1]) + " L" + r1(t1.D[0]) + " " + r1(t1.D[1]) + " " + arc(t1) + " Z", "xf-sh");
    const body1 = grey + pg([t1.o, t1.A, t1.B]) + pa("M" + r1(t1.D[0]) + " " + r1(t1.D[1]) + " " + arc(t1)) +
      tx([t1.o[0] - 4, t1.o[1] + 15], it("O"), "end") + tx([t1.A[0] + 2, t1.A[1] + 15], it("A")) + tx([t1.B[0] - 3, t1.B[1] - 5], it("B"), "end") +
      tx([t1.C[0], t1.C[1] + 15], it("C"), "middle") + tx([t1.D[0] - 6, t1.D[1] + 4], it("D"), "end") + tx([t1.o[0] + 22, t1.o[1] - 6], "75°", null, "xf-t xf-ts") + arcMark(t1.o, 16, 0, 75);
    const M = lerp(t2.A, t2.B, .5);
    const body2 = pg([t2.o, t2.A, t2.B]) + pa("M" + r1(t2.D[0]) + " " + r1(t2.D[1]) + " " + arc(t2)) + ln(t2.o, M) +
      tx([(t1.o[0] + t1.A[0]) / 2 + 20, 205], "a)–b) rész", "middle", "xf-t xf-ts") + tx([(t2.o[0] + t2.A[0]) / 2 + 20, 205], "c) rész: négy tartomány", "middle", "xf-t xf-ts");
    F["24okt-6"] = { w: 460, alt: "Bal oldalt: az OAB egyenlő szárú háromszög (OA = OB = 12 cm, AOB szög 75°), az O középpontú, 8 cm sugarú CD körív; a körív és az AB alap közti rész szürke. Jobb oldalt (c rész): ugyanez a háromszög és körív szürkítés nélkül, valamint az O-ból az AB felezőpontjába húzott szakasz, amely a körívet is metszi, így négy tartomány keletkezik.",
      html: '<div class="xf-pair">' + svg(200, 214, "Az OAB háromszög a körívvel; a körív és az AB alap közti rész szürke", body1) + svg(200, 214, "A c) részhez: a háromszög négy tartományra osztva", body2) + "</div>" };
  })();

  // 2024. október 7. – szekrénysor (HTML-táblázat)
  (function () {
    let h = '<table class="ex-table xf-lockers"><tbody>';
    for (let r = 0; r < 3; r++) { h += "<tr>"; for (let c = 1; c <= 12; c++) h += "<td>" + (r * 12 + c) + "</td>"; h += "</tr>"; }
    F["24okt-7"] = { w: 520, alt: "A 36 szekrény három sorban: 1–12, 13–24 és 25–36.", html: h + "</tbody></table>" };
  })();

  // 2025. május 3. – négyszög derékszöggel A-nál
  (function () {
    const s = 8.5, A = [34, 170], ang = Math.asin(18 * Math.sin(70 * Math.PI / 180) / 20), cab = Math.PI - 70 * Math.PI / 180 - ang;
    const B = add(A, [18 * s, 0]), D = add(A, [0, -15 * s]), C = add(A, [20 * s * Math.cos(cab), -20 * s * Math.sin(cab)]);
    F["25maj-3"] = { w: 250, alt: "Az ABCD négyszög: AB = 18 cm, AD = 15 cm, AC = 20 cm átló, A-nál derékszög, B-nél 70°-os szög.",
      html: svg(220, 195, "ABCD négyszög az AC átlóval", pg([A, B, C, D]) + ln(A, C) + rightMark(A, [1, 0], [0, -1], 11) + arcMark(B, 16, 180 - 70, 180) +
        tx([A[0] - 5, A[1] + 15], it("A"), "end") + tx([B[0] + 4, B[1] + 15], it("B")) + tx([C[0] + 5, C[1] - 3], it("C")) + tx([D[0] - 5, D[1] - 3], it("D"), "end") +
        tx([A[0] - 6, (A[1] + D[1]) / 2 + 4], "15 cm", "end", "xf-t xf-ts") + tx([(A[0] + B[0]) / 2, A[1] + 16], "18 cm", "middle", "xf-t xf-ts") +
        tx([lerp(A, C, .55)[0] + 6, lerp(A, C, .55)[1] + 10], "20 cm", null, "xf-t xf-ts") + tx([B[0] - 30, B[1] - 8], "70°", null, "xf-t xf-ts")) };
  })();

  F["25maj-6"] = { w: 300, alt: "Az M, K és A halmazok Venn-diagramja a H alaphalmazban.", html: venn("M", "K", "A", "H", "Az M, K, A halmazok Venn-diagramja a H alaphalmazban") };

  // 2025. október 3. – hatpontú gráf
  (function () {
    const V = { A: [22, 75], C: [92, 22], B: [92, 128], E: [198, 22], D: [198, 128], F: [268, 75] };
    const E = ["AB", "AC", "BC", "BD", "CD", "CE", "DE", "DF", "EF"];
    const off = { A: [-8, 5, "end"], B: [0, 18, "middle"], C: [0, -8, "middle"], D: [0, 18, "middle"], E: [0, -8, "middle"], F: [8, 5, null] };
    F["25okt-3"] = { w: 330, alt: "A hatpontú, kilencélű gráf. Élei: AB, AC, BC, BD, CD, CE, DE, DF, EF.",
      html: svg(292, 150, "Hatpontú gráf", E.map(e => ln(V[e[0]], V[e[1]])).join("") + Object.keys(V).map(k => dot(V[k]) + tx([V[k][0] + off[k][0], V[k][1] + off[k][1]], it(k), off[k][2])).join("")) };
  })();

  // 2025. október 6. – a kalap: 8 egybevágó deltoid (rövid oldal u, hosszú √3·u)
  (function () {
    const u = 86.6, L = 150, P = {};
    P[2] = [15, 270]; P[3] = [165, 270]; P[13] = [315, 270]; P[12] = [465, 270];
    P[1] = [15, 270 - u]; P[4] = pol(P[3], L, 120); P[5] = add(P[4], [75, -u / 2]); P[6] = pol(P[3], L, 60);
    P[11] = [315, 270 - u]; P[7] = pol(P[6], L, 60); P[10] = add(P[11], [75, -u / 2]); P[8] = add(P[7], [L, 0]);
    P[9] = add(P[8], [0, u]); P[15] = [315, 270 + u]; P[14] = pol(P[3], L, -60); P[16] = pol(P[12], L, 240);
    const K = { H: [2, 1, 4, 3], G: [4, 5, 6, 3], A: [3, 6, 11, 13], C: [6, 7, 10, 11], F: [7, 8, 9, 10], B: [11, 10, 12, 13], D: [3, 13, 15, 14], E: [13, 12, 16, 15] };
    const sh = p => [p[0] - 5, p[1] + 2];
    let body = "";
    Object.keys(K).forEach(k => { body += pg(K[k].map(i => sh(P[i])), "xf-th xf-kite"); });
    const outline = [2, 1, 5, 6, 7, 8, 9, 10, 12, 16, 15, 14, 3].map(i => sh(P[i]));
    body += pg(outline, "xf-ln xf-thick");
    Object.keys(K).forEach(k => { const c = K[k].reduce((s, i) => [s[0] + P[i][0] / 4, s[1] + P[i][1] / 4], [0, 0]); body += tx(sh([c[0], c[1] + 9]), k, "middle", "xf-t xf-big"); });
    F["25okt-6"] = { w: 340, alt: "A kalap: 13 oldalú síkidom, amely 8 egybevágó deltoidból áll. A deltoidok betűjele (a megoldás ezekre hivatkozik): A, B, C páronként szomszédos; F csak C-vel; G az A-val és H-val; H csak G-vel; D az A-val és E-vel; E a D-vel és B-vel szomszédos.",
      html: svg(470, 410, "A kalap nyolc deltoidja A-tól H-ig betűzve", body) };
  })();

  // 2026. május 4. – derékszögű háromszög belső D ponttal
  (function () {
    const s = 3.9, A = [22, 150], cosA = 39 / 65, sinA = 52 / 65, cosD = 3850 / 4550, sinD = Math.sqrt(1 - cosD * cosD);
    const B = add(A, [65 * s, 0]), C = add(A, [39 * s * cosA, -39 * s * sinA]), D = add(A, [35 * s * cosD, -35 * s * sinD]);
    const aDA = Math.atan2(-(A[1] - D[1]), A[0] - D[0]) * 180 / Math.PI, aDB = Math.atan2(-(B[1] - D[1]), B[0] - D[0]) * 180 / Math.PI;
    F["26maj-4"] = { w: 330, alt: "Az ABC derékszögű háromszög (a derékszög C-nél), belső D pontjából az AB átfogó 120°-os szögben látszik; AD = 35 cm, BD = 40 cm, AC = 39 cm.",
      html: svg(300, 172, "ABC derékszögű háromszög a belső D ponttal", pg([A, B, C]) + ln(A, D) + ln(D, B) + rightMark(C, unit(C, A), unit(C, B), 10) + arcMark(D, 13, aDA, aDB) + [A, B, C, D].map(dot).join("") +
        tx([A[0] - 4, A[1] + 15], it("A"), "end") + tx([B[0] + 4, B[1] + 15], it("B")) + tx([C[0], C[1] - 8], it("C"), "middle") + tx([D[0] + 2, D[1] - 7], it("D"), "middle") +
        tx([lerp(A, C, .5)[0] - 8, lerp(A, C, .5)[1]], "39 cm", "end", "xf-t xf-ts") + tx([lerp(A, D, .5)[0] + 6, lerp(A, D, .5)[1] + 16], "35 cm", "middle", "xf-t xf-ts") +
        tx([lerp(D, B, .5)[0] - 7, lerp(D, B, .5)[1] + 22], "40 cm", "middle", "xf-t xf-ts") + tx([D[0], D[1] + 27], "120°", "middle", "xf-t xf-ts")) };
  })();

  // 2026. május 8. – körgyűrű alakú szerencsekerék
  (function () {
    const O = [110, 108], R = 96, r = 57.6;
    const cuts = [18, 162, 198, 306], lab = [[90, "1000"], [180, "2000"], [252, "3000"], [342, "4000"]];
    F["26maj-8"] = { w: 250, alt: "Körgyűrű alakú szerencsekerék (külső átmérő 1 m, a gyűrű 20 cm széles) négy cikkel: 1000, 2000 (36°-os), 3000 és 4000 Ft.",
      html: svg(220, 216, "Szerencsekerék négy körgyűrűcikkel", ci(O, R) + ci(O, r) + cuts.map(a => ln(pol(O, r, a), pol(O, R, a))).join("") + lab.map(l => tx(add(pol(O, (R + r) / 2, l[0]), [0, 5]), l[1], "middle", "xf-t xf-ts")).join("")) };
  })();

  // 2026. május 9. – az akvárium alaplapjának vázlata
  (function () {
    const s = 3, B = [22, 22], A = add(B, [80 * s, 0]), C = add(B, [0, 30 * s]), D = add(A, [0, 30 * s]), Fm = lerp(A, B, .5);
    F["26maj-9"] = { w: 300, alt: "Az akvárium alaplapja: ABCD téglalap (AB = 80 cm felül, BC = 30 cm), a CD oldalhoz illesztett körszelet, amelynek középpontja az AB szakasz F felezőpontja.",
      html: svg(284, 196, "Az akvárium alaplapja: téglalap és körszelet", pl([C, B, A, D]) + pa("M" + C[0] + " " + C[1] + " A150 150 0 0 0 " + D[0] + " " + D[1]) + ln(C, D, "xf-th xf-dash") + ln(Fm, C, "xf-th xf-dash") + dot(Fm) +
        tx([B[0] - 4, B[1] - 6], it("B"), "end") + tx([A[0] + 4, A[1] - 6], it("A")) + tx([C[0] - 6, C[1] + 4], it("C"), "end") + tx([D[0] + 6, D[1] + 4], it("D")) + tx([Fm[0], Fm[1] - 7], it("F"), "middle") +
        tx([Fm[0] + 30, Fm[1] - 7], "80 cm", "start", "xf-t xf-ts") + tx([A[0] - 6, (A[1] + D[1]) / 2 + 4], "30 cm", "end", "xf-t xf-ts")) };
  })();

  // 2026. október 2. – a pontozólap részlete
  F["26okt-2"] = { w: 300, alt: "A pontozólap részlete: az 1. és 2. úton 12, a 3. úton 10, a 4. úton 0 pont, …, a 20. úton 10 pont.",
    html: '<table class="ex-table xf-score"><thead><tr><th rowspan="2">Út sorszáma</th><th colspan="3">Elért pontszám</th></tr><tr><th>0</th><th>10</th><th>12</th></tr></thead><tbody>' +
      [["1.", 2], ["2.", 2], ["3.", 1], ["4.", 0], ["⋮", -1], ["20.", 1]].map(r => "<tr><th>" + r[0] + "</th>" + [0, 1, 2].map(i => "<td>" + (r[1] === -1 ? "⋮" : (r[1] === i ? "X" : "")) + "</td>").join("") + "</tr>").join("") + "</tbody></table>" };

  // 2026. október 3. – szimmetrikus trapéz, az átlók 120°-os szöge
  (function () {
    const s = 80, h = 1.5 / Math.sqrt(3) + 1.25 / Math.sqrt(3), A = [22, 150], B = add(A, [3 * s, 0]), D = add(A, [.25 * s, -h * s]), C = add(A, [2.75 * s, -h * s]), E = add(A, [1.5 * s, -1.5 / Math.sqrt(3) * s]);
    F["26okt-3"] = { w: 310, alt: "Az ABCD szimmetrikus trapéz: AB = 3 m (alul), DC = 2,5 m (felül); az átlók E metszéspontjában az AEB szög 120°.",
      html: svg(284, 172, "Szimmetrikus trapéz az átlókkal", pg([A, B, C, D]) + ln(A, C) + ln(B, D) + arcMark(E, 14, 210, 330) + dot(E) +
        tx([A[0] - 4, A[1] + 15], it("A"), "end") + tx([B[0] + 4, B[1] + 15], it("B")) + tx([C[0] + 5, C[1] - 4], it("C")) + tx([D[0] - 5, D[1] - 4], it("D"), "end") + tx([E[0], E[1] - 9], it("E"), "middle") +
        tx([E[0], E[1] + 30], "120°", "middle", "xf-t xf-ts") + tx([(A[0] + B[0]) / 2, A[1] + 17], "3 m", "middle", "xf-t xf-ts") + tx([(C[0] + D[0]) / 2, D[1] - 7], "2,5 m", "middle", "xf-t xf-ts")) };
  })();

  // 2026. október 4. – oszlopdiagram
  (function () {
    const x0 = 40, y0 = 186, hh = 1.6, data = [["8 mm", [10, 55, 55]], ["9 mm", [30, 70, 85]], ["10 mm", [45, 80, 80]]];
    const cls = ["xf-bar0", "xf-bar1", "xf-bar2"], names = ["oldalirány", "csúcsos vég", "tompa vég"];
    let b = "";
    for (let v = 0; v <= 100; v += 20) b += ln([x0, y0 - v * hh], [x0 + 300, y0 - v * hh], v ? "xf-grid" : "xf-ln") + tx([x0 - 6, y0 - v * hh + 4], String(v), "end", "xf-t xf-ts");
    data.forEach((g, i) => { const gx = x0 + 15 + i * 100; g[1].forEach((v, j) => { b += '<rect class="' + cls[j] + '" x="' + (gx + j * 24) + '" y="' + r1(y0 - v * hh) + '" width="22" height="' + r1(v * hh) + '"/>' + tx([gx + j * 24 + 11, y0 - v * hh - 4], String(v), "middle", "xf-t xf-ts"); }); b += tx([gx + 35, y0 + 18], g[0], "middle", "xf-t"); });
    names.forEach((n, j) => { const lx = x0 + j * 105; b += '<rect class="' + cls[j] + '" x="' + lx + '" y="' + (y0 + 34) + '" width="14" height="14"/>' + tx([lx + 19, y0 + 46], n, null, "xf-t xf-ts"); });
    b += '<text class="xf-t xf-ts" transform="translate(11 ' + (y0 - 80) + ') rotate(-90)" text-anchor="middle">megrepedt tojások (%)</text>';
    F["26okt-4"] = { w: 440, alt: "Oszlopdiagram: a megrepedt tojások aránya (%). 8 mm: oldalirány 10, csúcsos vég 55, tompa vég 55; 9 mm: 30, 70, 85; 10 mm: 45, 80, 80.",
      html: svg(350, 240, "A megrepedt tojások aránya ejtési magasság és típus szerint", b) };
  })();

  // 2026. október 5. – téglalap és körszelet (Hősök tere)
  (function () {
    const s = 1.45, x1 = 50, x2 = x1 + 96 * s, yc = 20 + 32 * s, yb = 20 + 140 * s, R = 52 * s, K = [(x1 + x2) / 2, yc + 20 * s];
    F["26okt-5"] = { w: 250, alt: "A síkidom: 96 m széles téglalap, amelynek egyik oldalához egy 52 m sugarú körből származó körszelet illeszkedik; a teljes hossz 140 m.",
      html: svg(230, 242, "Téglalap és körszelet, 96 m széles, 140 m hosszú", ci(K, R, "xf-th xf-dash") + pa("M" + r1(x1) + " " + r1(yb) + " L" + r1(x1) + " " + r1(yc) + " A" + r1(R) + " " + r1(R) + " 0 0 1 " + r1(x2) + " " + r1(yc) + " L" + r1(x2) + " " + r1(yb) + " Z") + ln([x1, yc], [x2, yc], "xf-th") +
        ln([x1 - 18, 20], [x1 - 18, yb], "xf-th") + ln([x1 - 23, 20], [x1 - 13, 20], "xf-th") + ln([x1 - 23, yb], [x1 - 13, yb], "xf-th") + '<text class="xf-t xf-ts" transform="translate(' + (x1 - 24) + " " + r1((20 + yb) / 2) + ') rotate(-90)" text-anchor="middle">140 m</text>' +
        tx([(x1 + x2) / 2, yb + 17], "96 m", "middle", "xf-t xf-ts")) };
  })();

  F["26okt-7"] = { w: 300, alt: "A H, K és M halmazok Venn-diagramja az U alaphalmazban.", html: venn("H", "K", "M", "U", "A H, K, M halmazok Venn-diagramja az U alaphalmazban") };

  // 2026. október 9. – a sánc profilja: f(x) = 0,01x³ − 0,8x + 3,5 a [0; 6] intervallumon
  (function () {
    const ox = 34, oy = 182, sx = 44, sy = 40, f = x => 0.01 * x * x * x - 0.8 * x + 3.5;
    const pts = []; for (let i = 0; i <= 60; i++) { const x = i / 10; pts.push([ox + x * sx, oy - f(x) * sy]); }
    let b = pa("M" + ox + " " + oy + " L" + pts.map(p => r1(p[0]) + " " + r1(p[1])).join(" L") + " L" + (ox + 6 * sx) + " " + oy + " Z", "xf-sh");
    for (let x = 1; x <= 6; x++) b += ln([ox + x * sx, oy - 3], [ox + x * sx, oy + 3], "xf-th") + tx([ox + x * sx, oy + 16], String(x), "middle", "xf-t xf-ts");
    for (let y = 1; y <= 4; y++) b += ln([ox - 3, oy - y * sy], [ox + 3, oy - y * sy], "xf-th") + tx([ox - 7, oy - y * sy + 4], String(y), "end", "xf-t xf-ts");
    b += ln([ox - 10, oy], [ox + 6.6 * sx, oy], "xf-ax") + ln([ox, oy + 10], [ox, 10], "xf-ax") + pl(pts) + tx([ox - 6, oy + 16], "0", "end", "xf-t xf-ts") +
      tx([ox + 6.6 * sx, oy - 6], it("x"), "end") + tx([ox + 8, 18], it("y")) + tx([ox + 2.7 * sx, oy - f(2.7) * sy - 8], it("f"), "middle");
    F["26okt-9"] = { w: 340, alt: "Az f(x) = 0,01x³ − 0,8x + 3,5 függvény grafikonja a [0; 6] intervallumon; a grafikon és az x tengely közti rész szürke.",
      html: svg(340, 204, "A sánc profilja és a szürke oldalfelület", b) };
  })();

  window.EXAM_FIGS = F;
})();

