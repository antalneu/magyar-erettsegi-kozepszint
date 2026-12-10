
/* Képletek felolvasható magyar szöveggé alakítása (képernyőolvasóknak).
   A TeX-forrásból egyszerű, egyértelmű kiejtést készít: „x négyzet plusz 1”, „a per b”,
   „négyzetgyök alatt: …; gyök vége”. A látható képletet a KaTeX rajzolja meg; ez a szöveg
   az aria-label-be kerül. */
(function () {
  "use strict";
  const GREEK = { alpha: "alfa", beta: "béta", gamma: "gamma", delta: "delta", epsilon: "epszilon", varepsilon: "epszilon", lambda: "lambda", mu: "mű", pi: "pí", sigma: "szigma", varphi: "fí", phi: "fí", omega: "omega", theta: "théta", rho: "ró", tau: "tau", Delta: "nagy delta", Sigma: "nagy szigma", Omega: "nagy omega", Phi: "nagy fí" };
  const SYM = {
    cdot: " szorozva ", times: " szorozva ", div: " osztva ", pm: " plusz-mínusz ", mp: " mínusz-plusz ",
    le: " kisebb vagy egyenlő, mint ", leq: " kisebb vagy egyenlő, mint ", ge: " nagyobb vagy egyenlő, mint ", geq: " nagyobb vagy egyenlő, mint ",
    ne: " nem egyenlő ", neq: " nem egyenlő ", approx: " körülbelül ", equiv: " azonosan egyenlő ", sim: " hasonló ", cong: " egybevágó ",
    in: " eleme ", notin: " nem eleme ", subseteq: " részhalmaza ", subset: " valódi részhalmaza ", supseteq: " tartalmazza ",
    cup: " unió ", cap: " metszet ", setminus: " különbség ", emptyset: " üres halmaz ", varnothing: " üres halmaz ",
    infty: " végtelen ", to: " tart ", rightarrow: " tart ", mapsto: " képe ", Rightarrow: " ebből következik ", implies: " ebből következik ",
    Leftrightarrow: " akkor és csak akkor ", iff: " akkor és csak akkor ", forall: " minden ", exists: " létezik ", neg: " nem ",
    wedge: " és ", land: " és ", vee: " vagy ", lor: " vagy ", mid: " amelyre ", given: " feltéve, hogy ", parallel: " párhuzamos ", perp: " merőleges ",
    angle: " szög ", triangle: " háromszög ", circ: " kör ", ldots: " és így tovább ", dots: " és így tovább ", cdots: " és így tovább ",
    quad: " ", qquad: " ", prime: " vessző ", partial: " parciális ", nabla: " nabla ", degree: " fok "
  };
  const SETS = { N: "természetes számok", Z: "egész számok", Q: "racionális számok", R: "valós számok", C: "komplex számok" };
  const FUN = { sin: "szinusz", cos: "koszinusz", tan: "tangens", tg: "tangens", cot: "kotangens", ctg: "kotangens", lg: "tízes alapú logaritmus", ln: "természetes alapú logaritmus", exp: "exp", max: "maximum", min: "minimum", deg: "fokszám", arcsin: "arkusz szinusz", arccos: "arkusz koszinusz", arctan: "arkusz tangens" };
  const ORD = { 1: "első", 2: "második", 3: "harmadik", 4: "negyedik", 5: "ötödik", 6: "hatodik", 7: "hetedik", 8: "nyolcadik", 9: "kilencedik", 10: "tizedik" };

  const simple = s => /^[^\s;:]+$/.test(s.trim());
  const clean = s => s.replace(/,\s*,/g, ",").replace(/;\s*;/g, ";").replace(/\s+/g, " ").replace(/\s+([,.;:)])/g, "$1").replace(/\(\s+/g, "(").trim();

  function speak(src) {
    let s = String(src)
      .replace(/\\mathbb\s*\{?Q\}?\s*\^\s*\{?\*\}?/g, " irracionális számok ")
      .replace(/\\mathbb\s*\{?N\}?\s*\^\s*\{?\+\}?/g, " pozitív egész számok ")
      .replace(/\\mathbb\s*\{?R\}?\s*\^\s*\{?\+\}?/g, " pozitív valós számok ")
      .replace(/\\(left|right|big|Big|bigg|Bigg)(?![a-zA-Z])\s*\.?/g, "")
      .replace(/\\displaystyle|\\limits|\\nolimits/g, "")
      .replace(/P\(([^()]*?)\\mid/g, "P($1\\given ");
    return clean(conv(s));
  }

  // a következő argumentum: {…}, \parancs vagy egyetlen karakter
  function readArg(s, i) {
    while (s[i] === " ") i++;
    if (s[i] === "{") { const j = matchBrace(s, i); return [s.slice(i + 1, j), j + 1]; }
    if (s[i] === "\\") { const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); return [m[0], i + m[0].length]; }
    return [s[i] || "", i + 1];
  }
  function matchBrace(s, i) {
    let d = 0;
    for (let j = i; j < s.length; j++) {
      if (s[j] === "\\") { j++; continue; }
      if (s[j] === "{") d++; else if (s[j] === "}") { d--; if (!d) return j; }
    }
    return s.length - 1;
  }
  function power(base, raw) {
    const r = raw.trim();
    if (r === "2") return base + " négyzet ";
    if (r === "3") return base + " köb ";
    if (r === "\\circ") return base + " fok ";
    if (r === "*") return base + " csillag ";
    if (r === "\\prime" || r === "'") return base + " vessző ";
    const x = clean(conv(r));
    if (/^\d+$/.test(x)) return base + " a(z) " + (ORD[x] || x + ".") + " hatványon ";
    if (/^[a-zA-Z]$/.test(x)) return base + " a(z) " + x + "-edik hatványon ";
    return base + ", kitevő: " + x + "; ";
  }
  function frac(a, b) {
    a = clean(a); b = clean(b);
    return simple(a) && simple(b) ? " " + a + " per " + b + " " : " tört, számláló: " + a + "; nevező: " + b + "; tört vége; ";
  }
  function absval(x) {
    const c = clean(conv(x));
    if (/^[A-Z]/.test(x.trim()) || /\\cup|\\cap|\\setminus|\\overline/.test(x)) return " " + c + " elemszáma ";
    if (/^\\vec|^\\overrightarrow/.test(x.trim())) return " " + c + " hossza ";
    return simple(c) ? " abszolútérték " + c + " " : " abszolútérték: " + c + "; abszolútérték vége; ";
  }

  function conv(s) {
    let out = "", i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (ch === "\\") {
        const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)); const name = m[1]; i += m[0].length;
        if (name === "frac" || name === "dfrac" || name === "tfrac") {
          let a, b; [a, i] = readArg(s, i); [b, i] = readArg(s, i); out += frac(conv(a), conv(b));
        } else if (name === "sqrt") {
          let n = null; while (s[i] === " ") i++;
          if (s[i] === "[") { const j = s.indexOf("]", i); n = s.slice(i + 1, j); i = j + 1; }
          let a; [a, i] = readArg(s, i); const c = clean(conv(a));
          const kind = n ? (ORD[n.trim()] || clean(conv(n)) + "-edik") + " gyök" : "négyzetgyök";
          out += simple(c) ? " " + kind + " " + c + " " : " " + kind + " alatt: " + c + "; gyök vége; ";
        } else if (name === "binom") {
          let a, b; [a, i] = readArg(s, i); [b, i] = readArg(s, i); out += " " + clean(conv(a)) + " alatt a(z) " + clean(conv(b)) + " ";
        } else if (name === "text" || name === "textrm" || name === "textbf" || name === "textit" || name === "mbox") {
          let a; [a, i] = readArg(s, i); out += " " + a.replace(/\\,|~/g, " ") + " ";
        } else if (name === "mathrm" || name === "operatorname" || name === "mathit" || name === "mathbf") {
          let a; [a, i] = readArg(s, i); const t = a.trim(); out += " " + (FUN[t] || conv(a)) + " ";
        } else if (name === "mathbb") {
          let a; [a, i] = readArg(s, i); out += " " + (SETS[a.trim()] || a) + " ";
        } else if (name === "overline") {
          let a; [a, i] = readArg(s, i); const c = clean(conv(a));
          if (/^[A-Z]$/.test(a.trim())) out += " " + c + " komplementere ";
          else if (/\\cup|\\cap|\\setminus/.test(a)) out += " (" + c + ") komplementere ";
          else out += " a(z) " + c + " jegyekből álló szám ";
        } else if (name === "dot") {
          let a; [a, i] = readArg(s, i); out += " ismétlődő " + clean(conv(a)) + " ";
        } else if (name === "vec" || name === "overrightarrow") {
          let a; [a, i] = readArg(s, i); out += " " + clean(conv(a)) + " vektor ";
        } else if (name === "hat" || name === "bar" || name === "tilde" || name === "underline" || name === "boxed") {
          let a; [a, i] = readArg(s, i); out += " " + conv(a) + " ";
        } else if (name === "begin") {
          let env; [env, i] = readArg(s, i);
          const end = s.indexOf("\\end{" + env + "}", i); const body = s.slice(i, end < 0 ? s.length : end); i = end < 0 ? s.length : end + 6 + env.length;
          const rows = body.split(/\\\\/).map(r => r.split("&").map(c => clean(conv(c))));
          out += env === "cases" ? " esetek: " + rows.map(r => r[0] + (r[1] ? ", ha " + r[1].replace(/^,\s*/, "") : "")).join("; ") + "; esetek vége; " : " " + rows.map(r => r.join(" ")).join("; ") + "; ";
        } else if (name === "log") {
          while (s[i] === " ") i++;
          if (s[i] === "_") { let a; [a, i] = readArg(s, i + 1); out += " " + clean(conv(a)) + " alapú logaritmus "; } else out += " logaritmus ";
        } else if (FUN[name]) {
          out += " " + FUN[name] + " ";
        } else if (name === "lim") {
          while (s[i] === " ") i++;
          if (s[i] === "_") { let a; [a, i] = readArg(s, i + 1); out += " határérték, ahol " + clean(conv(a)) + ", "; } else out += " határérték ";
        } else if (name === "int" || name === "sum" || name === "prod") {
          let lo = null, hi = null;
          for (let k = 0; k < 2; k++) { while (s[i] === " ") i++; if (s[i] === "_") { [lo, i] = readArg(s, i + 1); } else if (s[i] === "^") { [hi, i] = readArg(s, i + 1); } }
          const w = name === "int" ? "integrál" : name === "sum" ? "összeg" : "szorzat";
          out += " " + w + (lo !== null ? " " + clean(conv(lo)) + (hi !== null ? "-tól " + clean(conv(hi)) + "-ig" : "") : "") + ", ";
        } else if (GREEK[name]) out += " " + GREEK[name] + " ";
        else if (SYM[name] !== undefined) out += SYM[name];
        else if (name === "{") out += " a halmaz: ";
        else if (name === "}") out += " ";
        else if (name === "," || name === ";" || name === ":" || name === " " || name === "!") out += " ";
        else if (name === "%") out += " százalék ";
        else if (name === "|") out += " párhuzamos ";
        else if (name === "\\") out += "; ";
        else out += " " + name + " ";
      } else if (ch === "^") {
        let a; [a, i] = readArg(s, i + 1);
        // a hatványalapot az utolsó „szó” adja
        const m = /(\S+)\s*$/.exec(out); const base = m ? out.slice(0, m.index) + m[1] : out;
        out = power(base, a);
      } else if (ch === "_") {
        let a; [a, i] = readArg(s, i + 1); const c = clean(conv(a));
        out += /^\d+$|^[a-z]$/.test(c) ? " index " + c + " " : " index: " + c + "; ";
      } else if (ch === "{") {
        const j = matchBrace(s, i); out += conv(s.slice(i + 1, j)); i = j + 1;
      } else if (ch === "}") { i++; }
      else if (ch === "|") {
        const j = s.indexOf("|", i + 1);
        if (j > i) { out += absval(s.slice(i + 1, j)); i = j + 1; } else { out += " függőleges vonal "; i++; }
      } else {
        const map = { "+": " plusz ", "-": " mínusz ", "=": " egyenlő ", "<": " kisebb, mint ", ">": " nagyobb, mint ", "/": " per ", "!": " faktoriális ", "'": " vessző ", "&": " ", "~": " ", ":": " osztva " };
        out += map[ch] !== undefined ? map[ch] : ch;
        i++;
      }
    }
    return out;
  }

  window.texToSpeech = function (src) { try { return speak(src); } catch (e) { return String(src); } };
})();

