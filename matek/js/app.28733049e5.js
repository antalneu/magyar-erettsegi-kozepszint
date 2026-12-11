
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


;

/* Egységes képletszedés az egész oldalon (KaTeX, helyben csomagolva).
   - $...$ szövegközi, $$...$$ kiemelt képlet;
   - a több egyenlőségjeles láncokat („a = b = c”) külön sorokba tördeli, az egyenlőségjeleket egymás alá igazítva;
   - a túl hosszú szövegközi képleteket kiemelt blokkba teszi, hogy ne folyjanak bele a mondatba;
   - minden képlet kap egy magyar, felolvasható leírást (aria-label) a képernyőolvasóknak. */
(function () {
  "use strict";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const speech = src => window.texToSpeech ? window.texToSpeech(src) : src;
  const OPTS = { output: "htmlAndMathml", throwOnError: false, strict: "ignore" };
  const LONG_INLINE = 52; // ennél hosszabb szövegközi képlet saját sorba kerül

  // a felső szinten (zárójeleken és kapcsos zárójeleken kívül) álló relációjelek helye
  function topRelations(src) {
    const rel = []; let brace = 0, paren = 0;
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (ch === "\\") {
        const m = /^\\([a-zA-Z]+|.)/.exec(src.slice(i)); const name = m[1];
        if (name === "left") paren++; else if (name === "right") paren--;
        else if (!brace && !paren && /^(approx|le|ge|leq|geq)$/.test(name)) rel.push([i, m[0].length, "\\" + name]);
        i += m[0].length - 1; continue;
      }
      if (ch === "{") brace++; else if (ch === "}") brace--;
      else if (ch === "(") paren++; else if (ch === ")") paren = Math.max(0, paren - 1);
      else if ((ch === "=" || ch === "<" || ch === ">") && !brace && !paren) rel.push([i, 1, ch]);
    }
    return rel;
  }
  function hasTopSeparator(src) {
    src = src.replace(/\[[^\[\]]*\]/g, m => "x".repeat(m.length)); // [a;b] (pl. lkkt) nem felsorolás
    let brace = 0, paren = 0;
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (ch === "\\") { const m = /^\\([a-zA-Z]+|.)/.exec(src.slice(i)); if (!brace && !paren && /^(quad|qquad|iff|Rightarrow|Leftrightarrow|implies|land|lor|wedge|vee|ne|neq|in|subset|subseteq|mid)$/.test(m[1])) return true; i += m[0].length - 1; continue; }
      if (ch === "{") brace++; else if (ch === "}") brace--;
      else if (ch === "(") paren++; else if (ch === ")") paren = Math.max(0, paren - 1);
      else if (!brace && !paren && (ch === "," || ch === ";")) return true;
    }
    return false;
  }
  // Becsült szélesség karakterben: a kitevők és indexek, a parancsnevek rövidebbek, törtnél a hosszabbik emelet számít.
  function vis(s) {
    let t = String(s);
    for (let k = 0; k < 4; k++) t = t.replace(/[\^_]\{([^{}]*)\}/g, "$1");
    for (let k = 0; k < 4; k++) t = t.replace(/\\[dt]?frac\s*(\{[^{}]*\}|\\?[A-Za-z0-9])\s*(\{[^{}]*\}|\\?[A-Za-z0-9])/g, (_, x, y) => { x = x.replace(/^\{|\}$/g, ""); y = y.replace(/^\{|\}$/g, ""); return x.length >= y.length ? x : y; });
    // a műveleti és relációjelek körül térköz van: ezek nagyjából kétszer olyan szélesek
    const ops = (t.match(/[+\-=<>]|\\(cdot|times|pm|le|ge|leq|geq|approx|cup|cap|setminus|iff|Rightarrow|to|in|ne)(?![a-zA-Z])/g) || []).length;
    t = t.replace(/\\(left|right|big|Big|displaystyle|limits|,|;|!|quad|qquad)(?![a-zA-Z])/g, "").replace(/\\text\{([^}]*)\}/g, "$1").replace(/\\[a-zA-Z]+/g, "x").replace(/[{}^_\s]/g, "");
    return Math.round(t.length + ops * 1.1);
  }
  // felső szintű darabolás: a test(jel, index) igazra a jel előtt vág
  function splitTop(src, test, parenOk) {
    const out = []; let brace = 0, paren = 0, lr = 0, last = 0;
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (ch === "\\") {
        const m = /^\\([a-zA-Z]+|.)/.exec(src.slice(i));
        if (m[1] === "left") lr++; else if (m[1] === "right") lr--;
        else if (!brace && !lr && paren <= (parenOk || 0) && i > 0 && test(m[1], i)) { out.push(src.slice(last, i)); last = i; }
        i += m[0].length - 1; continue;
      }
      if (ch === "{") brace++; else if (ch === "}") brace--;
      else if (ch === "(") paren++; else if (ch === ")") paren = Math.max(0, paren - 1);
      else if (!brace && !lr && paren <= (parenOk || 0) && i > 0 && test(ch, i)) { out.push(src.slice(last, i)); last = i; }
    }
    out.push(src.slice(last));
    return out.map(x => x.trim()).filter(Boolean);
  }
  // egy hosszú összeget a felső szintű + és − jelek előtt sorokra bont
  function wrapSum(part, maxW) {
    if (vis(part) <= maxW) return [part];
    const at = (ch, i) => (ch === "+" || ch === "-" || ch === "pm") && !/[=(\[{^_,;&]\s*$/.test(part.slice(0, i));
    const pack = pieces => { const lines = []; let cur = ""; pieces.forEach(pc => { if (cur && vis(cur + pc) > maxW) { lines.push(cur); cur = pc; } else cur += pc; }); if (cur) lines.push(cur); return lines; };
    let lines = pack(splitTop(part, at));
    // ha egy sor még mindig túl széles, egyszintű zárójelen belül is vághatunk (a sima zárójel sorok között is párosítható)
    if (lines.some(l => vis(l) > maxW)) lines = pack(splitTop(part, at, 1));
    return lines.map((l, i) => i && /^[+-]|^\\pm/.test(l) ? "{}" + l : l);
  }
  function isChain(rel, src) {
    const eqs = rel.filter(r => r[2] === "=" || r[2] === "\\approx").length, ineq = rel.length - eqs;
    // egyenlőségláncot tördelünk; egyenlőtlenséget csak akkor, ha egy hosszabb lánc része (pl. „F = … ≥ … = …”)
    return ineq ? (eqs >= 1 && rel.length >= 3 && src.length >= 40) : (rel.length >= 2 && src.length >= 26);
  }
  // „a = b = c ≈ d” → igazított, többsoros levezetés; a túl széles sorokat a + és − jelek előtt is megtöri
  function layoutRows(src, maxW) {
    if (/\\begin|\\\\|&/.test(src)) return null;
    const rel = topRelations(src), sep = hasTopSeparator(src);
    const lines = []; // [bal oldal (vagy ""), reláció (vagy ""), jobb oldal]
    if (!sep && (isChain(rel, src) || (rel.length === 1 && vis(src) > maxW))) {
      const parts = []; let last = 0;
      rel.forEach(r => { parts.push(src.slice(last, r[0]).trim()); last = r[0] + r[1]; });
      parts.push(src.slice(last).trim());
      if (parts.slice(1).some(p => !p)) return null; // üres bal oldal csak az első sorban lehet („= …” folytatás)
      // a bal oldal külön sorba kerül, ha mellette nem férne el az első jobb oldal
      const lhsOwn = vis(parts[0]) > maxW * (rel.length === 1 ? 0.45 : 0.35) && vis(parts[0]) + 2 + vis(parts[1]) > maxW;
      if (lhsOwn) wrapSum(parts[0], maxW).forEach(l => lines.push(["", "", l]));
      rel.forEach((r, k) => {
        const rhs = wrapSum(parts[k + 1], maxW - (k || lhsOwn ? 2 : Math.min(vis(parts[0]), maxW / 2)));
        rhs.forEach((l, j) => lines.push([k === 0 && j === 0 && !lhsOwn ? parts[0] : "", j === 0 ? r[2] : "\\quad", l]));
      });
    } else if (vis(src) > maxW) {
      const pieces = splitTop(src, name => /^(iff|Rightarrow|Leftrightarrow|implies|quad|qquad)$/.test(name)).map(pc => pc.replace(/^\\q?quad\s*/, "").replace(/,\s*$/, ""));
      if (pieces.length > 1) pieces.forEach(pc => lines.push(["", "", pc]));
      else if (!rel.length) wrapSum(src, maxW).forEach((l, j) => lines.push(["", j ? "\\quad" : "", l]));
      else return null;
      if (lines.length < 2) return null;
    } else return null;
    return lines;
  }
  const rowsTeX = (lines, punct) => "\\begin{aligned}" + lines.map(l => l[0] + " &" + l[1] + " " + l[2]).join(" \\\\ ") + (punct ? "\\text{" + punct + "}" : "") + "\\end{aligned}";
  function layout(src, punct, maxW) { const r = layoutRows(src, maxW); return r ? rowsTeX(r, punct) : null; }
  const chainToAligned = (src, punct) => layout(src, punct, 1e9);
  // „magas” képlet: kiemelt méretű tört, hosszú számlálójú/nevezőjű tört, határokkal írt összeg, integrál, határérték.
  // Ezek a sorban összenyomódnának vagy széthúznák a sorközt, ezért saját sorba kerülnek.
  function tall(t) {
    if (/\\dfrac|\\dbinom|\\displaystyle|\\begin\{cases\}/.test(t)) return true;
    if (/\\(int|sum|lim)(\\limits)?\s*_/.test(t)) return true;
    const re = /\\t?frac\s*(\{(?:[^{}]|\{[^{}]*\})*\}|\\?[A-Za-z0-9])\s*(\{(?:[^{}]|\{[^{}]*\})*\}|\\?[A-Za-z0-9])/g; let m;
    // hosszú emelet, vagy kitevő, index, gyök, újabb tört a számlálóban/nevezőben: szövegközben olvashatatlanul apró lenne
    while ((m = re.exec(t))) if (Math.max(vis(m[1]), vis(m[2])) >= 5 || /[\^_]|\\sqrt|\\frac/.test(m[1] + m[2])) return true;
    return false;
  }
  const maxWidth = () => { try { return window.innerWidth && window.innerWidth < 640 ? 28 : 62; } catch (e) { return 62; } };

  function render(src, display, labelSrc) {
    const label = ' role="img" aria-label="' + esc(speech(labelSrc || src)) + '"';
    let out;
    if (window.katex) { try { out = window.katex.renderToString(src, Object.assign({ displayMode: display }, OPTS)); } catch (e) { out = null; } }
    if (!out) out = '<code class="tex-fallback">' + esc(labelSrc || src) + "</code>";
    out = '<span aria-hidden="true">' + out + "</span>";
    return display ? '<span class="mathblock"' + label + ">" + out + "</span>" : '<span class="mf"' + label + ">" + out + "</span>";
  }
  function tex(src, display, punct) {
    if (display) {
      const tail = /^([\s\S]*?)\s*([.,])\s*$/.exec(src); // a képlet végi írásjel a sor végére kerül
      if (tail && !/\\$/.test(tail[1])) { src = tail[1]; punct = tail[2] + (punct || ""); }
      const al = layout(src, punct, maxWidth());
      return al ? render(al, true, src) : render(punct ? src + "\\text{" + punct + "}" : src, true, src);
    }
    return render(src, false);
  }
  // mode: "body" (alapértelmezett): tördelhet és kiemelhet; "inline": címekben, rövid címkékben soha nem emel ki
  // "card": mint a body, de ha a szöveg egyetlen képlet, az kiemelt blokk lesz
  function M(html, mode) {
    if (!html) return "";
    let s = String(html);
    if (mode === "card") {
      // egyetlen képlet, legfeljebb egy zárójeles kikötéssel: „$S_n=…$ ($q\ne1$)”
      const one = /^\s*\$([^$]+)\$\s*(\((?:[^()]|\([^()]*\))*\))?\s*\.?\s*$/.exec(s);
      if (one) return tex(one[1], true) + (one[2] ? '<span class="math-note">' + M(one[2], "inline") + "</span>" : "");
    }
    s = s.replace(/\$\$([\s\S]+?)\$\$([.,;:]?)/g, (_, t, p) => tex(t, true, p));
    // pontosvesszővel vagy vesszővel felsorolt képletek: ha bármelyik kiemelt lenne, együtt, egy blokkban,
    // soronként egy képlettel és egymás alá igazított egyenlőségjelekkel jelennek meg
    const ITEM = "\\$[^$\\n]+?\\$(?:\\s*\\(\\$[^$\\n]+?\\$\\))?";
    if (mode !== "inline") s = s.replace(new RegExp(ITEM + "(?:\\s*[;,]\\s*" + ITEM + ")+[.,;:]?", "g"), run => {
      const items = [], seps = []; const re = /\$([^$\n]+?)\$(?:\s*\(\$([^$\n]+?)\$\))?\s*([;,.:]?)\s*/g; let m;
      // a zárójeles kikötés („$a\ne0$”) a képlet sorának végére kerül
      const conds = [];
      while ((m = re.exec(run))) { items.push(m[1]); conds.push(m[2] ? "\\quad(" + m[2] + ")" : ""); seps.push(m[3]); }
      const promote = items.some(t => tall(t) || chainToAligned(t, "") || t.length > LONG_INLINE) || items.join("").length > LONG_INLINE + 10;
      if (!promote || items.some(t => /\\begin|&|\\\\/.test(t))) return run;
      const rows = [];
      items.forEach((t, i) => {
        const r = topRelations(t)[0];
        const own = layoutRows(t, maxWidth()) || (r && !hasTopSeparator(t) ? [[t.slice(0, r[0]), r[2], t.slice(r[0] + r[1])]] : [["", "", t]]);
        const tail = conds[i] + (seps[i] ? "\\text{" + seps[i] + "}" : "");
        if (tail) own[own.length - 1] = own[own.length - 1].slice(0, 2).concat(own[own.length - 1][2] + tail);
        own.forEach(x => rows.push(x));
      });
      return render(rowsTeX(rows, ""), true, items.map((t, i) => t + (conds[i] ? ", ahol " + conds[i].replace("\\quad", "") : "")).join("; "));
    });
    s = s.replace(/\$([^$\n]+?)\$([.,;:]?)/g, (m0, t, p, off, all) => {
      if (mode === "inline") return tex(t, false) + p;
      // a „magas” képlet csak akkor kerül saját sorba, ha a mondat (bekezdés) végén áll; mondat közben a sorban marad,
      // különben a mondat maradéka és a pontszám-jelvény árván, külön sorba kerülne
      const atEnd = /^\s*(<\/(p|li|div|td|dd)>|<span class="pt"|<br|$)/.test(all.slice(off + m0.length));
      const chain = chainToAligned(t, p);
      if (chain || t.length > LONG_INLINE || (tall(t) && atEnd)) return tex(t, true, p);
      if (tall(t)) return '<span class="mf-tall">' + tex(t, false) + "</span>" + p;
      return tex(t, false) + p;
    });
    return s;
  }
  // A beágyazott KaTeX-betűk betöltődését ellenőrizzük: ha a böngésző nem engedi, a natív MathML-alakra váltunk.
  function checkFonts() {
    try {
      if (!document.fonts || !document.fonts.load) return;
      document.fonts.load("16px KaTeX_Main", "x").then(f => { if (!f || !f.length) document.documentElement.classList.add("mathml-only"); }, () => document.documentElement.classList.add("mathml-only"));
    } catch (e) { /* régi böngésző: marad az alapértelmezett */ }
  }
  window.MathRender = { M, tex, chainToAligned, layout, vis };
  if (typeof document !== "undefined") checkFonts();
})();


;

/* Tartalmat magyarázó, egyszerű interaktív ábrák. Leckeazonosító szerint csatolódnak a „Fogalmak” lépéshez.
   Csak SVG és néhány csúszka; a színeket a CSS-tokenek adják (világos és sötét módban is olvasható). */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const fmt = (x, d) => { const v = Number(x.toFixed(d === undefined ? 2 : d)); return String(v).replace(".", ",").replace("-", "−"); };
  const W = 560, H = 360;
  // képlet a magyarázó sorban: ugyanaz a KaTeX-szedés, mint a tananyagban
  const K = t => { try { if (window.katex) return '<span class="mf">' + window.katex.renderToString(t, { throwOnError: false, strict: "ignore", output: "htmlAndMathml" }) + "</span>"; } catch (e) { /* tartalék */ } return t; };
  const kn = (x, d) => fmt(x, d).replace(",", "{,}").replace("−", "-");

  function box(xmin, xmax, ymin, ymax, w, h) {
    w = w || W; h = h || H;
    return { xmin, xmax, ymin, ymax, w, h, px: x => (x - xmin) / (xmax - xmin) * w, py: y => h - (y - ymin) / (ymax - ymin) * h };
  }
  // tengelynevek: a vízszintes tengely jobb végén, a függőleges tetején (names = null: nincs)
  function axisNames(b, names) {
    if (names === null) return "";
    const n = names || ["x", "y"]; let s = "";
    if (n[0] && b.ymin <= 0 && b.ymax >= 0) s += '<text class="v-lbl v-axname" x="' + (b.w - 6) + '" y="' + (b.py(0) - 8) + '" text-anchor="end">' + n[0] + "</text>";
    else if (n[0]) s += '<text class="v-lbl v-axname" x="' + (b.w - 6) + '" y="' + (b.h - 22) + '" text-anchor="end">' + n[0] + "</text>";
    const x0 = b.xmin <= 0 && b.xmax >= 0 ? b.px(0) : 0;
    if (n[1]) s += '<text class="v-lbl v-axname" x="' + (x0 + 8) + '" y="18">' + n[1] + "</text>";
    return s;
  }
  function axes(b, step, label, names) {
    let s = "";
    step = step || 1;
    for (let x = Math.ceil(b.xmin / step) * step; x <= b.xmax; x += step) s += '<line class="v-grid" x1="' + b.px(x) + '" y1="0" x2="' + b.px(x) + '" y2="' + b.h + '"/>';
    for (let y = Math.ceil(b.ymin / step) * step; y <= b.ymax; y += step) s += '<line class="v-grid" x1="0" y1="' + b.py(y) + '" x2="' + b.w + '" y2="' + b.py(y) + '"/>';
    if (b.ymin <= 0 && b.ymax >= 0) s += '<line class="v-axis" x1="0" y1="' + b.py(0) + '" x2="' + b.w + '" y2="' + b.py(0) + '"/>';
    if (b.xmin <= 0 && b.xmax >= 0) s += '<line class="v-axis" x1="' + b.px(0) + '" y1="0" x2="' + b.px(0) + '" y2="' + b.h + '"/>';
    if (label !== false) {
      const ly = Math.min(b.h - 4, Math.max(14, b.py(0) + 14)), lx = Math.min(b.w - 14, Math.max(4, b.px(0) + 4));
      for (let x = Math.ceil(b.xmin / step) * step; x <= b.xmax; x += step) if (Math.abs(x) > 1e-9 && b.px(x) > 8 && b.px(x) < b.w - 8) s += '<text class="v-lbl" x="' + b.px(x) + '" y="' + ly + '" text-anchor="middle">' + fmt(x) + "</text>";
      for (let y = Math.ceil(b.ymin / step) * step; y <= b.ymax; y += step) if (Math.abs(y) > 1e-9 && b.py(y) > 24 && b.py(y) < b.h - 4) s += '<text class="v-lbl" x="' + lx + '" y="' + (b.py(y) + 4) + '">' + fmt(y) + "</text>";
    }
    return s + axisNames(b, names);
  }
  function curve(b, f, cls, from, to) {
    from = from === undefined ? b.xmin : from; to = to === undefined ? b.xmax : to;
    const n = 400, span = b.ymax - b.ymin; let d = "", prev = null;
    for (let i = 0; i <= n; i++) {
      const x = from + (to - from) * i / n; const y = f(x);
      const ok = Number.isFinite(y) && y > b.ymin - span && y < b.ymax + span;
      if (!ok) { prev = null; continue; }
      const cmd = prev === null || Math.abs(y - prev) > span * 0.8 ? "M" : "L";
      d += cmd + b.px(x).toFixed(1) + " " + b.py(y).toFixed(1) + " ";
      prev = y;
    }
    return '<path class="' + cls + '" d="' + d + '"/>';
  }
  function svgWrap(inner, w, h, label) {
    return '<svg viewBox="0 0 ' + (w || W) + " " + (h || H) + '" role="img" aria-label="' + label + '" preserveAspectRatio="xMidYMid meet"><rect class="v-bg" x="0" y="0" width="' + (w || W) + '" height="' + (h || H) + '"/>' + inner + "</svg>";
  }
  function slider(id, label, min, max, step, val) {
    return '<label class="v-ctrl" for="' + id + '"><span>' + label + ' <output id="' + id + '-o"></output></span><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></label>';
  }
  let uid = 0;
  function mountWith(el, controls, render) {
    const id = "v" + (++uid);
    el.innerHTML = '<div class="v-controls">' + controls(id) + '</div><div class="v-plot"></div><p class="v-read ui" aria-live="polite"></p>';
    const plot = el.querySelector(".v-plot"), read = el.querySelector(".v-read");
    const get = name => { const i = el.querySelector("#" + id + "-" + name); return i ? (i.type === "range" ? Number(i.value) : i.value) : null; };
    const out = (name, txt) => { const o = el.querySelector("#" + id + "-" + name + "-o"); if (o) o.textContent = txt; };
    const upd = () => { const r = render(get, out); plot.innerHTML = r[0]; read.innerHTML = r[1]; };
    el.addEventListener("input", upd); el.addEventListener("change", upd);
    upd();
    el._viz = { get, upd }; // a „Próbáld ki” feladatok ezen keresztül olvassák a csúszkákat
    return { id, el, upd };
  }

  /* ---- alapfüggvények és transzformációk ---- */
  const BASES = {
    "x": { f: x => x, name: "x", props: "ÉT: ℝ; ÉK: ℝ; szigorúan nő; zérushely: 0." },
    "x2": { f: x => x * x, name: "x²", props: "ÉT: ℝ; ÉK: [0; ∞[; minimum 0-ban; páros; ]−∞; 0]-n csökken, [0; ∞[-en nő." },
    "x3": { f: x => x * x * x, name: "x³", props: "ÉT: ℝ; ÉK: ℝ; szigorúan nő; páratlan." },
    "abs": { f: x => Math.abs(x), name: "|x|", props: "ÉT: ℝ; ÉK: [0; ∞[; minimum 0-ban; páros." },
    "sqrt": { f: x => x >= 0 ? Math.sqrt(x) : NaN, name: "√x", props: "ÉT: [0; ∞[; ÉK: [0; ∞[; szigorúan nő; konkáv." },
    "rec": { f: x => x === 0 ? NaN : 1 / x, name: "1/x", tex: "\\frac1x", props: "ÉT: ℝ \\ {0}; ÉK: ℝ \\ {0}; mindkét ágon csökken; páratlan; aszimptoták: x = 0, y = 0." },
    "exp2": { f: x => Math.pow(2, x), name: "2ˣ", props: "ÉT: ℝ; ÉK: ]0; ∞[; szigorúan nő; átmegy a (0; 1) ponton; aszimptota: y = 0." },
    "exph": { f: x => Math.pow(0.5, x), name: "(1/2)ˣ", props: "ÉT: ℝ; ÉK: ]0; ∞[; szigorúan csökken; átmegy a (0; 1) ponton." },
    "log2": { f: x => x > 0 ? Math.log2(x) : NaN, name: "log₂ x", props: "ÉT: ]0; ∞[; ÉK: ℝ; szigorúan nő; átmegy az (1; 0) ponton; a 2ˣ inverze." },
    "sin": { f: Math.sin, name: "sin x", props: "ÉT: ℝ; ÉK: [−1; 1]; periódus 2π ≈ 6,28; páratlan; zérushelyek: kπ." },
    "cos": { f: Math.cos, name: "cos x", props: "ÉT: ℝ; ÉK: [−1; 1]; periódus 2π; páros; zérushelyek: π/2 + kπ." },
    "tg": { f: Math.tan, name: "tg x", props: "ÉT: ℝ \\ {π/2 + kπ}; ÉK: ℝ; periódus π ≈ 3,14; páratlan; függőleges aszimptoták." }
  };
  function baseSelect(id, keys, sel) {
    return '<label class="v-ctrl" for="' + id + '-base"><span>Alapfüggvény</span><select id="' + id + '-base">' + keys.map(k => '<option value="' + k + '"' + (k === sel ? " selected" : "") + ">f(x) = " + BASES[k].name + "</option>").join("") + "</select></label>";
  }
  const signed = (v, word1, word2) => v === 0 ? "" : (v > 0 ? word1 : word2) + " " + fmt(Math.abs(v));

  const V = {};
  V["alapfuggvenyek"] = {
    title: "válassz alapfüggvényt, és olvasd le a grafikonról a tulajdonságait",
    mount(el) {
      mountWith(el, id => baseSelect(id, ["x", "x2", "x3", "abs", "sqrt", "rec", "exp2", "exph", "log2", "sin", "cos", "tg"], "x2"), get => {
        const B = BASES[get("base")]; const b = box(-6, 6, -4, 4);
        return [svgWrap(axes(b, 1) + curve(b, B.f, "v-curve"), W, H, "Az f(x) = " + B.name + " grafikonja"), "<strong>" + K("f(x)=" + (B.tex || B.name.replace("²", "^2").replace("³", "^3").replace("√x", "\\sqrt x").replace("2ˣ", "2^x").replace("(1/2)ˣ", "\\left(\\frac12\\right)^x").replace("log₂ x", "\\log_2 x").replace("tg x", "\\mathrm{tg}\\,x").replace("sin x", "\\sin x").replace("cos x", "\\cos x"))) + ".</strong> " + B.props];
      });
    }
  };
  V["transzformaciok"] = {
    title: "g(x) = a · f(x − c) + d – mozgasd a csúszkákat, és figyeld, hogyan változik a grafikon",
    mount(el) {
      mountWith(el, id => baseSelect(id, ["x2", "abs", "sqrt", "rec", "exp2", "sin"], "x2") + slider(id + "-a", "a (nyújtás)", -3, 3, 0.5, 1) + slider(id + "-c", "c (vízszintes eltolás)", -4, 4, 0.5, 0) + slider(id + "-d", "d (függőleges eltolás)", -4, 4, 0.5, 0), (get, out) => {
        const B = BASES[get("base")], a = get("a"), c = get("c"), d = get("d");
        out("a", fmt(a)); out("c", fmt(c)); out("d", fmt(d));
        const b = box(-6, 6, -6, 6);
        const g = x => a * B.f(x - c) + d;
        const desc = [];
        if (c) desc.push(signed(c, "jobbra", "balra") + " egységgel tolva");
        if (a !== 1) desc.push(a === 0 ? "a = 0 esetén konstans függvény" : (Math.abs(a) !== 1 ? fmt(Math.abs(a)) + "-szeresére nyújtva" : "") + (a < 0 ? (Math.abs(a) !== 1 ? ", " : "") + "tükrözve az x tengelyre" : ""));
        if (d) desc.push(signed(d, "felfelé", "lefelé") + " egységgel tolva");
        const formula = "g(x) = " + (a === 1 ? "" : a === -1 ? "−" : fmt(a) + " · ") + "f(x " + (c >= 0 ? "− " : "+ ") + fmt(Math.abs(c)) + ")" + (d ? (d > 0 ? " + " : " − ") + fmt(Math.abs(d)) : "");
        return [svgWrap(axes(b, 1) + curve(b, B.f, "v-curve2") + curve(b, g, "v-curve"), W, H, "Az alapfüggvény és a transzformált grafikonja"),
          "<strong>" + formula + "</strong>, ahol f(x) = " + B.name + ". Szaggatott: f, folytonos: g. " + (desc.length ? "A grafikon " + desc.join(", ") + "." : "Most g = f.") + " Figyeld meg: az f(x − c) a grafikont c-vel <em>jobbra</em> tolja."];
      });
    }
  };
  V["derivalt"] = {
    title: "a szelő meredeksége (differenciahányados) h → 0 esetén az érintő meredekségéhez tart",
    mount(el) {
      mountWith(el, id => slider(id + "-a", "a (az érintési pont)", -1, 2, 0.1, 1) + slider(id + "-h", "h (a második pont távolsága)", 0.05, 2, 0.05, 1.5), (get, out) => {
        const a = get("a"), h = get("h"); out("a", fmt(a, 1)); out("h", fmt(h));
        const f = x => x * x; const b = box(-2, 4, -1, 9, W, H);
        const ms = (f(a + h) - f(a)) / h, mt = 2 * a;
        const sec = x => f(a) + ms * (x - a), tan = x => f(a) + mt * (x - a);
        const pts = '<circle class="v-pt" cx="' + b.px(a) + '" cy="' + b.py(f(a)) + '" r="5"/><circle class="v-pt2" cx="' + b.px(a + h) + '" cy="' + b.py(f(a + h)) + '" r="5"/>';
        return [svgWrap(axes(b, 1) + curve(b, f, "v-curve") + curve(b, sec, "v-acc") + curve(b, tan, "v-curve2") + pts, W, H, "Az f(x) = x² grafikonja szelővel és érintővel"),
          K("f(x)=x^2") + ". Szelő (folytonos vonal) meredeksége: " + K("\\dfrac{f(a+h)-f(a)}{h}=" + kn(ms, 3)) + ". Érintő (szaggatott) meredeksége: " + K("f'(a)=2a=" + kn(mt, 2)) + ". Húzd a h csúszkát a 0 felé: a két szám közeledik egymáshoz."];
      });
    }
  };
  V["fuggvenyvizsgalat"] = {
    title: "az érintő meredeksége (a derivált előjele) megmutatja, hol nő és hol csökken a függvény",
    mount(el) {
      mountWith(el, id => slider(id + "-x", "x₀", -2.2, 2.2, 0.05, -1.6), (get, out) => {
        const x0 = get("x"); out("x", fmt(x0));
        const f = x => x * x * x - 3 * x + 1, d = x => 3 * x * x - 3; const b = box(-2.5, 2.5, -3, 5);
        const m = d(x0), tan = x => f(x0) + m * (x - x0);
        const ext = '<circle class="v-pt2" cx="' + b.px(-1) + '" cy="' + b.py(3) + '" r="4"/><circle class="v-pt2" cx="' + b.px(1) + '" cy="' + b.py(-1) + '" r="4"/>';
        const word = Math.abs(m) < 0.05 ? "a derivált 0: itt lehet szélsőérték" : m > 0 ? "f′(x₀) > 0, a függvény itt nő" : "f′(x₀) < 0, a függvény itt csökken";
        return [svgWrap(axes(b, 1) + curve(b, f, "v-curve") + curve(b, tan, "v-acc", x0 - 0.9, x0 + 0.9) + ext + '<circle class="v-pt" cx="' + b.px(x0) + '" cy="' + b.py(f(x0)) + '" r="5"/>', W, H, "Az f(x) = x³ − 3x + 1 grafikonja érintővel"),
          "f(x) = x³ − 3x + 1, f′(x) = 3x² − 3. Az x₀ = " + fmt(x0) + " pontban f′(x₀) = <strong>" + fmt(m) + "</strong>: " + word + ". A két üres kör a helyi maximum (−1; 3) és a helyi minimum (1; −1)."];
      });
    }
  };
  V["integral"] = {
    title: "kétoldali közelítés: az alsó és a felső téglalapösszeg a terület két oldaláról közelít",
    mount(el) {
      mountWith(el, id => slider(id + "-n", "n (a téglalapok száma)", 1, 40, 1, 4), (get, out) => {
        const n = get("n"); out("n", String(n));
        const f = x => x * x, a = 0, c = 2, dx = (c - a) / n; const b = box(-0.2, 2.3, -0.4, 4.4);
        let rect = "", lo = 0, hi = 0;
        for (let i = 0; i < n; i++) {
          const x = a + i * dx, ymin = f(x), ymax = f(x + dx); lo += ymin * dx; hi += ymax * dx;
          rect += '<rect class="v-upper" x="' + b.px(x) + '" y="' + b.py(ymax) + '" width="' + (b.px(x + dx) - b.px(x)) + '" height="' + (b.py(0) - b.py(ymax)) + '"/>';
          rect += '<rect class="v-lower" x="' + b.px(x) + '" y="' + b.py(ymin) + '" width="' + (b.px(x + dx) - b.px(x)) + '" height="' + (b.py(0) - b.py(ymin)) + '"/>';
        }
        return [svgWrap(axes(b, 1) + rect + curve(b, f, "v-curve", 0, 2.1), W, H, "Az x² alatti terület közelítése téglalapokkal"),
          "f(x) = x² a [0; 2] intervallumon. Alsó összeg s<sub>n</sub> = <strong>" + fmt(lo, 4) + "</strong>, felső összeg S<sub>n</sub> = <strong>" + fmt(hi, 4) + "</strong>. A pontos terület " + K("\\int_0^2 x^2\\,dx=\\dfrac83\\approx2{,}6667") + " mindig a kettő között van; n növelésével a különbség (" + fmt(hi - lo, 4) + ") 0-hoz tart."];
      });
    }
  };
  V["szogfuggvenyek"] = {
    title: "az egységkörön az α szöggel elforgatott egységvektor koordinátái: (cos α; sin α)",
    mount(el) {
      mountWith(el, id => slider(id + "-a", "α (fok)", 0, 360, 5, 30), (get, out) => {
        const deg = get("a"); out("a", deg + "°");
        const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
        const b = box(-1.5, 1.5, -1.25, 1.25, 432, 360);
        const P = [b.px(c), b.py(s)], O = [b.px(0), b.py(0)], R = b.px(1) - b.px(0);
        const big = deg > 180 ? 1 : 0;
        const arc = deg === 0 || deg === 360 ? "" : '<path class="v-acc" d="M' + (O[0] + R * 0.25) + " " + O[1] + " A " + R * 0.25 + " " + R * 0.25 + " 0 " + big + " 0 " + (O[0] + R * 0.25 * c) + " " + (O[1] - R * 0.25 * s) + '"/>';
        const inner = axes(b, 0.5, false) + '<circle class="v-curve" cx="' + O[0] + '" cy="' + O[1] + '" r="' + R + '"/>' +
          '<line class="v-acc" x1="' + O[0] + '" y1="' + O[1] + '" x2="' + P[0] + '" y2="' + P[1] + '"/>' +
          '<line class="v-cos" x1="' + O[0] + '" y1="' + O[1] + '" x2="' + P[0] + '" y2="' + O[1] + '"/>' +
          '<line class="v-sin" x1="' + P[0] + '" y1="' + O[1] + '" x2="' + P[0] + '" y2="' + P[1] + '"/>' + arc +
          '<circle class="v-pt" cx="' + P[0] + '" cy="' + P[1] + '" r="5"/>' +
          '<text class="v-lbl" x="' + (b.px(1) + 4) + '" y="' + (O[1] - 4) + '">1</text><text class="v-lbl" x="' + (O[0] + 4) + '" y="' + (b.py(1) - 4) + '">1</text>';
        const q = deg % 90 === 0 ? "tengelyen" : ["I.", "II.", "III.", "IV."][Math.floor(deg / 90) % 4] + " negyed";
        const tg = Math.abs(c) < 1e-9 ? "nem értelmezett" : fmt(s / c, 3);
        return [svgWrap(inner, 432, 360, "Egységkör az α szöggel"),
          "α = " + deg + "° = " + fmt(r, 3) + " rad (" + q + "). <span class=\"v-cos-t\">cos α = " + fmt(c, 3) + "</span> (vízszintes szakasz), <span class=\"v-sin-t\">sin α = " + fmt(s, 3) + "</span> (függőleges szakasz), tg α = " + tg + ". Ellenőrizd: sin²α + cos²α = 1."];
      });
    }
  };
  V["kor-geometria"] = {
    title: "kerületi és középponti szög: ugyanahhoz az ívhez tartozó kerületi szög mindig a középponti szög fele",
    mount(el) {
      mountWith(el, id => slider(id + "-arc", "Az AB ív középponti szöge (fok)", 20, 320, 5, 100) + slider(id + "-c", "A C pont helye a körön (fok)", 0, 360, 2, 250), (get, out) => {
        const arcDeg = get("arc"), cDeg = get("c"); out("arc", arcDeg + "°"); out("c", cDeg + "°");
        const rad = d => d * Math.PI / 180;
        const aA = 90 + arcDeg / 2, aB = 90 - arcDeg / 2; // az AB ív (A-tól B-ig, a felső részen) középponti szöge arcDeg
        const b = box(-1.4, 1.4, -1.2, 1.2, 448, 384); const R = b.px(1) - b.px(0);
        const pt = d => [b.px(Math.cos(rad(d))), b.py(Math.sin(rad(d)))];
        const A = pt(aA), B = pt(aB), C = pt(cDeg), O = [b.px(0), b.py(0)];
        const v = (p, q) => [q[0] - p[0], q[1] - p[1]];
        const ang = (u, w) => Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180 / Math.PI;
        const norm = d => ((d % 360) + 360) % 360;
        const onArc = norm(cDeg - aB) <= arcDeg; // C a középponti szöghöz tartozó íven van-e
        const ins = ang(v(C, A), v(C, B));
        const tooClose = Math.min(norm(cDeg - aA), norm(aA - cDeg), norm(cDeg - aB), norm(aB - cDeg)) < 3;
        const inner = '<circle class="v-curve" cx="' + O[0] + '" cy="' + O[1] + '" r="' + R + '"/>' +
          '<line class="v-curve2" x1="' + O[0] + '" y1="' + O[1] + '" x2="' + A[0] + '" y2="' + A[1] + '"/><line class="v-curve2" x1="' + O[0] + '" y1="' + O[1] + '" x2="' + B[0] + '" y2="' + B[1] + '"/>' +
          '<line class="v-acc" x1="' + C[0] + '" y1="' + C[1] + '" x2="' + A[0] + '" y2="' + A[1] + '"/><line class="v-acc" x1="' + C[0] + '" y1="' + C[1] + '" x2="' + B[0] + '" y2="' + B[1] + '"/>' +
          [["A", A], ["B", B], ["C", C], ["O", O]].map(p => '<circle class="' + (p[0] === "O" ? "v-pt2" : "v-pt") + '" cx="' + p[1][0] + '" cy="' + p[1][1] + '" r="4"/><text class="v-lbl v-big" x="' + (p[1][0] + 8) + '" y="' + (p[1][1] - 8) + '">' + p[0] + "</text>").join("");
        const centralForC = onArc ? 360 - arcDeg : arcDeg;
        const txt = tooClose ? "Vidd távolabb a C pontot A-tól és B-től." :
          "Az ACB kerületi szög: <strong>" + fmt(ins, 1) + "°</strong>. A C-t nem tartalmazó AB ívhez tartozó középponti szög: <strong>" + fmt(centralForC, 0) + "°</strong>, ennek fele " + fmt(centralForC / 2, 1) + "°." +
          (onArc ? " C most a „másik” íven van, ezért a kiegészítő ív középponti szöge számít (a két kerületi szög összege 180°, ezért húrnégyszögben a szemközti szögek összege 180°)." : " Mozgasd C-t ezen az íven: a kerületi szög nem változik (kerületi szögek tétele).");
        return [svgWrap(inner, 448, 384, "Kör a kerületi és középponti szöggel"), txt];
      });
    }
  };
  V["valoszinuseg"] = {
    title: "sok dobás után a hatos relatív gyakorisága az egyhatodos valószínűség körül ingadozik, és egyre közelebb kerül hozzá",
    mount(el) {
      const id = "v" + (++uid);
      let rolls = [];
      el.innerHTML = '<div class="v-controls"><div class="btnrow"><button type="button" class="btn ghost small" data-n="1">1 dobás</button><button type="button" class="btn ghost small" data-n="10">10 dobás</button><button type="button" class="btn ghost small" data-n="100">100 dobás</button><button type="button" class="btn ghost small" data-n="1000">1000 dobás</button><button type="button" class="linkbtn" data-n="0">Újrakezdés</button></div></div><div class="v-plot"></div><p class="v-read ui" aria-live="polite"></p>';
      const plot = el.querySelector(".v-plot"), read = el.querySelector(".v-read");
      const draw = () => {
        const n = rolls.length, b = box(0, Math.max(10, n), 0, 0.5);
        let s = "";
        [0.1, 0.2, 0.3, 0.4, 0.5].forEach(y => { s += '<line class="v-grid" x1="0" y1="' + b.py(y) + '" x2="' + b.w + '" y2="' + b.py(y) + '"/><text class="v-lbl" x="4" y="' + (b.py(y) + 14) + '">' + fmt(y, 1) + "</text>"; });
        s += '<line class="v-curve2" x1="0" y1="' + b.py(1 / 6) + '" x2="' + b.w + '" y2="' + b.py(1 / 6) + '"/><text class="v-lbl" x="' + (b.w - 6) + '" y="' + (b.py(1 / 6) - 6) + '" text-anchor="end">1/6 ≈ 0,167</text>';
        let six = 0, d = ""; const step = Math.max(1, Math.floor(n / 400));
        rolls.forEach((r, i) => { if (r === 6) six++; if (i % step === 0 || i === n - 1) d += (d ? "L" : "M") + b.px(i + 1).toFixed(1) + " " + b.py(six / (i + 1)).toFixed(1) + " "; });
        if (d) s += '<path class="v-acc" d="' + d + '"/>';
        s += '<text class="v-lbl v-axname" x="' + (b.w - 4) + '" y="' + (b.h - 6) + '" text-anchor="end">dobások száma (most ' + n + ")</text>" + '<text class="v-lbl v-axname" x="40" y="18">a hatosok relatív gyakorisága</text>';
        plot.innerHTML = svgWrap(s, W, H, "A hatos relatív gyakorisága a dobások számának függvényében");
        read.innerHTML = n ? "Eddig " + n + " dobás, ebből " + six + " hatos. Relatív gyakoriság: <strong>" + fmt(six / n, 3) + "</strong> (valószínűség: " + K("\\frac16\\approx0{,}167") + ")." : "Dobj a gombokkal. A vonal a hatosok relatív gyakoriságát mutatja az addigi dobások alapján.";
      };
      el.addEventListener("click", e => { const btn = e.target.closest("button[data-n]"); if (!btn) return; const k = Number(btn.dataset.n); if (!k) rolls = []; else for (let i = 0; i < k && rolls.length < 5000; i++) rolls.push(1 + Math.floor(Math.random() * 6)); draw(); });
      draw();
    }
  };
  V["eloszlasok"] = {
    title: "a binomiális eloszlás alakja n és p függvényében; a függőleges vonal a várható érték (np)",
    mount(el) {
      const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
      mountWith(el, id => slider(id + "-n", "n (kísérletek száma)", 1, 20, 1, 10) + slider(id + "-p", "p (a siker valószínűsége)", 0.05, 0.95, 0.05, 0.3), (get, out) => {
        const n = get("n"), p = get("p"); out("n", String(n)); out("p", fmt(p));
        const P = []; for (let k = 0; k <= n; k++) P.push(C(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k));
        const ymax = Math.max(0.1, Math.ceil(Math.max(...P) * 10 + 0.5) / 10);
        const b = box(-0.7, n + 0.7, -ymax * 0.09, ymax);
        let s = ""; for (let y = 0.1; y <= ymax + 1e-9; y += 0.1) s += '<line class="v-grid" x1="0" y1="' + b.py(y) + '" x2="' + b.w + '" y2="' + b.py(y) + '"/><text class="v-lbl" x="4" y="' + (b.py(y) + 14) + '">' + fmt(y, 1) + "</text>";
        const bw = Math.min(40, (b.px(1) - b.px(0)) * 0.7);
        P.forEach((v, k) => { s += '<rect class="v-bar" x="' + (b.px(k) - bw / 2) + '" y="' + b.py(v) + '" width="' + bw + '" height="' + (b.py(0) - b.py(v)) + '"/>'; if (n <= 20) s += '<text class="v-lbl" x="' + b.px(k) + '" y="' + (b.h - 6) + '" text-anchor="middle">' + k + "</text>"; });
        s += '<line class="v-curve2" x1="' + b.px(n * p) + '" y1="0" x2="' + b.px(n * p) + '" y2="' + b.h + '"/>' + '<text class="v-lbl v-axname" x="40" y="18">P(X = k)</text>';
        const kmax = P.indexOf(Math.max(...P));
        return [svgWrap(s, W, H, "Binomiális eloszlás oszlopdiagramja"),
          "Vízszintesen a sikerek száma (k), függőlegesen a valószínűsége. " + K("P(X=k)=\\dbinom nk p^k(1-p)^{n-k}") + ". Várható érték: " + K("np=" + kn(n * p)) + ". A legvalószínűbb érték k = " + kmax + ", P(X = " + kmax + ") ≈ " + fmt(P[kmax], 4) + "."];
      });
    }
  };

  /* ---- további segédfüggvények ---- */
  const niceStep = span => { const raw = span / 8, p = Math.pow(10, Math.floor(Math.log10(raw))); const m = raw / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
  function axes2(b, sx, sy, names) {
    let s = "";
    for (let x = Math.ceil(b.xmin / sx) * sx; x <= b.xmax + 1e-9; x += sx) s += '<line class="v-grid" x1="' + b.px(x) + '" y1="0" x2="' + b.px(x) + '" y2="' + b.h + '"/>';
    for (let y = Math.ceil(b.ymin / sy) * sy; y <= b.ymax + 1e-9; y += sy) s += '<line class="v-grid" x1="0" y1="' + b.py(y) + '" x2="' + b.w + '" y2="' + b.py(y) + '"/>';
    if (b.ymin <= 0 && b.ymax >= 0) s += '<line class="v-axis" x1="0" y1="' + b.py(0) + '" x2="' + b.w + '" y2="' + b.py(0) + '"/>';
    if (b.xmin <= 0 && b.xmax >= 0) s += '<line class="v-axis" x1="' + b.px(0) + '" y1="0" x2="' + b.px(0) + '" y2="' + b.h + '"/>';
    const ly = Math.min(b.h - 4, Math.max(14, b.py(0) + 14)), lx = Math.min(b.w - 30, Math.max(4, b.px(0) + 4));
    for (let x = Math.ceil(b.xmin / sx) * sx; x <= b.xmax + 1e-9; x += sx) if (Math.abs(x) > 1e-9 && b.px(x) > 8 && b.px(x) < b.w - 8) s += '<text class="v-lbl" x="' + b.px(x) + '" y="' + ly + '" text-anchor="middle">' + fmt(x) + "</text>";
    for (let y = Math.ceil(b.ymin / sy) * sy; y <= b.ymax + 1e-9; y += sy) if (Math.abs(y) > 1e-9 && b.py(y) > 24 && b.py(y) < b.h - 4) s += '<text class="v-lbl" x="' + lx + '" y="' + (b.py(y) + 4) + '">' + fmt(y) + "</text>";
    return s + axisNames(b, names);
  }
  const pt = (b, x, y, cls, r) => '<circle class="' + (cls || "v-pt") + '" cx="' + b.px(x).toFixed(1) + '" cy="' + b.py(y).toFixed(1) + '" r="' + (r || 5) + '"/>';
  const seg = (b, x1, y1, x2, y2, cls) => '<line class="' + cls + '" x1="' + b.px(x1).toFixed(1) + '" y1="' + b.py(y1).toFixed(1) + '" x2="' + b.px(x2).toFixed(1) + '" y2="' + b.py(y2).toFixed(1) + '"/>';
  const lbl = (b, x, y, t, cls, anchor) => '<text class="' + (cls || "v-lbl v-big") + '" x="' + b.px(x).toFixed(1) + '" y="' + b.py(y).toFixed(1) + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + t + "</text>";
  function selectCtl(id, name, label, opts, sel) {
    return '<label class="v-ctrl" for="' + id + "-" + name + '"><span>' + label + '</span><select id="' + id + "-" + name + '">' + opts.map(o => '<option value="' + o[0] + '"' + (o[0] === sel ? " selected" : "") + ">" + o[1] + "</option>").join("") + "</select></label>";
  }
  const C = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };

  /* ---- 1.1 ponthalmazok a koordináta-rendszerben ---- */
  const PSETS = {
    sav: { t: "−1 ≤ x ≤ 2", nt: "x < −1 vagy x > 2", f: (x, y) => x >= -1 && x <= 2, bd: [[t => [-1, t], [1, 0]], [t => [2, t], [1, 0]]] },
    felsik: { t: "x ≥ 0", nt: "x < 0", f: (x, y) => x >= 0, bd: [[t => [0, t], [1, 0]]] },
    korlap: { t: "x² + y² ≤ 4", nt: "x² + y² > 4", f: (x, y) => x * x + y * y <= 4 + 1e-9, bd: [[t => [2 * Math.cos(t), 2 * Math.sin(t)], t => [Math.cos(t), Math.sin(t)], [0, 2 * Math.PI]]] },
    yfelett: { t: "y > 1", nt: "y ≤ 1", f: (x, y) => y > 1, bd: [[t => [t, 1], [0, 1]]] },
    yx: { t: "y ≥ x", nt: "y < x", f: (x, y) => y >= x, bd: [[t => [t, t], [-0.7071, 0.7071]]] },
    ysav: { t: "|y| ≤ 1", nt: "|y| > 1", f: (x, y) => Math.abs(y) <= 1, bd: [[t => [t, 1], [0, 1]], [t => [t, -1], [0, 1]]] }
  };
  V["halmazok"] = {
    title: "ponthalmazok a koordináta-rendszerben: válassz két halmazt és egy műveletet",
    mount(el) {
      mountWith(el, id => selectCtl(id, "a", "A halmaz", [["sav", "A = {(x; y) | −1 ≤ x ≤ 2}"], ["felsik", "A = {(x; y) | x ≥ 0}"], ["korlap", "A = {(x; y) | x² + y² ≤ 4}"]], "sav") +
        selectCtl(id, "b", "B halmaz", [["yfelett", "B = {(x; y) | y > 1}"], ["yx", "B = {(x; y) | y ≥ x}"], ["ysav", "B = {(x; y) | |y| ≤ 1}"]], "yfelett") +
        selectCtl(id, "op", "Művelet", [["cap", "A ∩ B (metszet)"], ["cup", "A ∪ B (unió)"], ["amb", "A \\ B (különbség)"], ["bma", "B \\ A (különbség)"], ["comp", "Ā (A komplementere)"]], "cap"), get => {
        const A = PSETS[get("a")], B = PSETS[get("b")], op = get("op");
        const F = { cap: (x, y) => A.f(x, y) && B.f(x, y), cup: (x, y) => A.f(x, y) || B.f(x, y), amb: (x, y) => A.f(x, y) && !B.f(x, y), bma: (x, y) => B.f(x, y) && !A.f(x, y), comp: (x, y) => !A.f(x, y) }[op];
        const b = box(-4, 4, -3, 3, 560, 420), cell = 5;
        let fill = "";
        for (let py = 0; py < b.h; py += cell) {
          let run = -1;
          for (let px = 0; px <= b.w; px += cell) {
            const x = b.xmin + (px + cell / 2) / b.w * (b.xmax - b.xmin), y = b.ymax - (py + cell / 2) / b.h * (b.ymax - b.ymin);
            const inside = px < b.w && F(x, y);
            if (inside && run < 0) run = px;
            if (!inside && run >= 0) { fill += '<rect class="v-fill" x="' + run + '" y="' + py + '" width="' + (px - run) + '" height="' + cell + '"/>'; run = -1; }
          }
        }
        // határvonalak: folytonos, ha a határ pontja a halmazhoz tartozik, szaggatott, ha nem; csak ahol tényleg határ
        let lines = "";
        const sets = op === "comp" ? [A] : [A, B];
        sets.forEach(S => S.bd.forEach(d => {
          const path = d[0], nrm = d[1], range = d[2] || [-6, 6], n = 240, eps = 0.03;
          let cur = null, pts = [];
          const flush = () => { if (pts.length > 1) lines += '<polyline class="' + (cur === "in" ? "v-bd" : "v-bd-open") + '" points="' + pts.map(p => b.px(p[0]).toFixed(1) + "," + b.py(p[1]).toFixed(1)).join(" ") + '"/>'; pts = []; };
          for (let i = 0; i <= n; i++) {
            const t = range[0] + (range[1] - range[0]) * i / n, p = path(t), nv = typeof nrm === "function" ? nrm(t) : nrm;
            const sideA = F(p[0] + nv[0] * eps, p[1] + nv[1] * eps), sideB = F(p[0] - nv[0] * eps, p[1] - nv[1] * eps);
            const st = sideA !== sideB ? (F(p[0], p[1]) ? "in" : "out") : null;
            if (st !== cur) { if (cur) { pts.push(p); } flush(); cur = st; }
            if (st) pts.push(p);
          }
          flush();
        }));
        const words = { cap: "A ∩ B = {(x; y) | " + A.t + " és " + B.t + "}", cup: "A ∪ B = {(x; y) | " + A.t + " vagy " + B.t + "}", amb: "A \\ B = {(x; y) | " + A.t + " és " + B.nt + "}", bma: "B \\ A = {(x; y) | " + B.t + " és " + (/ vagy /.test(A.nt) ? "(" + A.nt + ")" : A.nt) + "}", comp: "Ā = {(x; y) | " + A.nt + "}" }[op];
        return [svgWrap(axes(b, 1) + fill + lines, 560, 420, "A kiválasztott ponthalmaz a koordináta-rendszerben"),
          "<strong>" + words + "</strong>. Satírozva a halmaz pontjai. Folytonos határvonal: a határ pontjai a halmazhoz tartoznak (≤, ≥); szaggatott: nem tartoznak hozzá (<, >). Figyeld meg: a különbségnél és a komplementernél a határ „átfordulhat”."];
      });
    }
  };

  /* ---- 1.6 Pascal-háromszög ---- */
  V["binomialis-tetel"] = {
    title: "a Pascal-háromszög: minden szám a fölötte álló kettő összege, az n-edik sor az (a + b)ⁿ együtthatói",
    mount(el) {
      mountWith(el, id => slider(id + "-n", "n (a sor száma)", 1, 10, 1, 5) + slider(id + "-k", "k (a sorban hányadik szám, 0-tól)", 0, 10, 1, 2), (get, out) => {
        const n = get("n"), k = Math.min(get("k"), n); out("n", String(n)); out("k", String(k));
        const rows = 11, w = 560, h = 380, dx = 46, dy = 32, top = 22;
        let s = "";
        for (let r = 0; r < rows; r++) for (let j = 0; j <= r; j++) {
          const x = w / 2 + (j - r / 2) * dx, y = top + r * dy;
          const isSel = r === n && j === k, isPar = r === n - 1 && (j === k - 1 || j === k), inRow = r === n;
          if (isSel || isPar) s += '<rect class="' + (isSel ? "v-cell-sel" : "v-cell-par") + '" x="' + (x - 21) + '" y="' + (y - 15) + '" width="42" height="22" rx="3"/>';
          s += '<text class="v-lbl' + (inRow ? " v-big" : "") + (r > n ? " v-dim" : "") + '" x="' + x + '" y="' + (y + 1) + '" text-anchor="middle">' + C(r, j) + "</text>";
        }
        s += '<text class="v-lbl" x="6" y="' + (top + n * dy + 1) + '">n = ' + n + "</text>";
        const terms = []; for (let j = 0; j <= n; j++) { const c = C(n, j), ea = n - j, eb = j; terms.push((c === 1 ? "" : c) + (ea ? "a" + (ea > 1 ? "<sup>" + ea + "</sup>" : "") : "") + (eb ? "b" + (eb > 1 ? "<sup>" + eb + "</sup>" : "") : "")); }
        const par = n >= 1 && k >= 1 && k <= n - 1 ? " Képzési szabály: C(" + n + "; " + k + ") = C(" + (n - 1) + "; " + (k - 1) + ") + C(" + (n - 1) + "; " + k + ") = " + C(n - 1, k - 1) + " + " + C(n - 1, k) + " = <strong>" + C(n, k) + "</strong>." : " A sor két szélén mindig 1 áll.";
        return [svgWrap(s, w, h, "Pascal-háromszög a 10. sorig, kiemelve az n-edik sor k-adik eleme"),
          "A kiemelt szám: <strong>C(" + n + "; " + k + ") = " + C(n, k) + "</strong> (" + n + " elemből " + k + " kiválasztása)." + par + " Szimmetria: C(" + n + "; " + k + ") = C(" + n + "; " + (n - k) + "). A sor összege 2<sup>" + n + "</sup> = " + Math.pow(2, n) + ". (a + b)<sup>" + n + "</sup> = " + terms.join(" + ") + "."];
      });
    }
  };

  /* ---- 2.6 exponenciális és logaritmusfüggvény ---- */
  V["logaritmus"] = {
    title: "az aˣ és a logₐ x egymás inverzei: grafikonjaik az y = x egyenesre tükrösek",
    mount(el) {
      mountWith(el, id => slider(id + "-a", "a (az alap)", 0.2, 4, 0.1, 2), (get, out) => {
        let a = Math.round(get("a") * 10) / 10; out("a", fmt(a, 1));
        const b = box(-4, 6, -4, 6, 500, 500);
        if (Math.abs(a - 1) < 0.05) return [svgWrap(axes(b, 1) + curve(b, x => 1, "v-curve"), 500, 500, "Az 1ˣ konstans függvény"), "<strong>a = 1</strong>: 1ˣ = 1 minden x-re, ez konstans függvény, nem kölcsönösen egyértelmű – ezért a logaritmus alapja nem lehet 1."];
        const f = x => Math.pow(a, x), g = x => x > 0 ? Math.log(x) / Math.log(a) : NaN;
        const x0 = 1.5, P = [x0, f(x0)];
        const s = axes(b, 1) + curve(b, x => x, "v-curve2") + curve(b, f, "v-curve") + curve(b, g, "v-acc") +
          (P[1] < 6 ? pt(b, P[0], P[1], "v-pt") + pt(b, P[1], P[0], "v-pt") + seg(b, P[0], P[1], P[1], P[0], "v-grid-strong") : "") +
          pt(b, 0, 1, "v-pt2", 4) + pt(b, 1, 0, "v-pt2", 4) + lbl(b, 4.3, 5.4, "y = x", "v-lbl");
        return [svgWrap(s, 500, 500, "Az a alapú exponenciális és logaritmusfüggvény grafikonja"),
          "Fekete: f(x) = " + fmt(a, 1) + "<sup>x</sup>, kék: log<sub>" + fmt(a, 1) + "</sub> x, szaggatott: y = x. " + (a > 1 ? "a > 1, ezért mindkettő szigorúan nő." : "0 < a < 1, ezért mindkettő szigorúan csökken.") +
          " Az aˣ átmegy a (0; 1), a logₐ x az (1; 0) ponton. Tükörpárok: (" + fmt(x0, 1) + "; " + fmt(P[1]) + ") és (" + fmt(P[1]) + "; " + fmt(x0, 1) + "), mert log<sub>" + fmt(a, 1) + "</sub> " + fmt(P[1]) + " ≈ " + fmt(x0, 1) + "."];
      });
    }
  };

  /* ---- 2.10 másodfokú függvény és egyenlet ---- */
  V["masodfoku"] = {
    title: "az ax² + bx + c parabola: a diszkrimináns előjele mutatja meg, hányszor metszi az x tengelyt",
    mount(el) {
      mountWith(el, id => slider(id + "-a", "a", -3, 3, 0.5, 1) + slider(id + "-b", "b", -6, 6, 0.5, -2) + slider(id + "-c", "c", -6, 6, 0.5, -3), (get, out) => {
        const a = get("a"), bb = get("b"), c = get("c"); out("a", fmt(a)); out("b", fmt(bb)); out("c", fmt(c));
        const b = box(-6, 6, -8, 8, 540, 420);
        const f = x => a * x * x + bb * x + c;
        let s = axes2(b, 1, 2) + curve(b, f, "v-curve"), txt;
        const co = (v, first) => (first ? (v < 0 ? "−" : "") : (v < 0 ? " − " : " + ")) + (Math.abs(v) === 1 ? "" : fmt(Math.abs(v)));
        const par = v => v < 0 ? "(" + fmt(v) + ")" : fmt(v);
        const eq = co(a, true) + "x²" + (bb ? co(bb) + "x" : "") + (c ? (c < 0 ? " − " : " + ") + fmt(Math.abs(c)) : "") + " = 0";
        if (a === 0) txt = "<strong>a = 0</strong>: ez már nem másodfokú, hanem " + (bb ? "elsőfokú egyenlet; egyetlen megoldása x = " + fmt(-c / bb) + "." : "konstans; " + (c ? "nincs megoldása." : "minden x megoldás."));
        else {
          const D = bb * bb - 4 * a * c, u = -bb / (2 * a), v = f(u);
          s += pt(b, u, v, "v-pt2", 5);
          txt = "<strong>" + eq + "</strong>. D = b² − 4ac = " + fmt(bb * bb) + " − 4 · " + par(a) + " · " + par(c) + " = <strong>" + fmt(D) + "</strong>. ";
          if (D > 0) { const x1 = (-bb - Math.sqrt(D)) / (2 * a), x2 = (-bb + Math.sqrt(D)) / (2 * a); s += pt(b, x1, 0) + pt(b, x2, 0); txt += "D > 0: két valós gyök, " + K("x_{1,2}=\\dfrac{-b\\pm\\sqrt D}{2a}") + ", azaz x₁ ≈ " + fmt(Math.min(x1, x2)) + ", x₂ ≈ " + fmt(Math.max(x1, x2)) + ". Ellenőrzés Viète-tel: " + K("x_1+x_2=-\\frac ba=" + kn(-bb / a)) + ", " + K("x_1x_2=\\frac ca=" + kn(c / a)) + ". "; }
          else if (D === 0) { s += pt(b, u, 0); txt += "D = 0: egy (kétszeres) gyök, x = " + fmt(u) + " – a parabola érinti az x tengelyt. "; }
          else txt += "D < 0: nincs valós gyök, a parabola nem metszi az x tengelyt. ";
          txt += "Csúcspont (üres kör): (" + fmt(u) + "; " + fmt(v) + "), " + (a > 0 ? "felfelé nyílik, ez a minimum." : "lefelé nyílik, ez a maximum.");
        }
        return [svgWrap(s, 540, 420, "Másodfokú függvény grafikonja a zérushelyekkel"), txt];
      });
    }
  };

  /* ---- 2.13 trigonometrikus alapegyenletek ---- */
  V["trig-egyenletek"] = {
    title: "a sin x = c (vagy cos x = c) megoldásai a görbe és az y = c egyenes metszéspontjai",
    mount(el) {
      mountWith(el, id => selectCtl(id, "f", "Egyenlet", [["sin", "sin x = c"], ["cos", "cos x = c"]], "sin") + slider(id + "-c", "c", -1.2, 1.2, 0.05, 0.5), (get, out) => {
        const fn = get("f"), c = Math.round(get("c") * 100) / 100; out("c", fmt(c));
        const f = fn === "sin" ? Math.sin : Math.cos, b = box(-0.4, 2 * Math.PI + 0.4, -1.5, 1.5, 560, 300);
        let s = "";
        for (let k = 0; k <= 4; k++) { const x = k * Math.PI / 2; s += '<line class="v-grid" x1="' + b.px(x) + '" y1="0" x2="' + b.px(x) + '" y2="' + b.h + '"/><text class="v-lbl" x="' + b.px(x) + '" y="' + (b.py(0) + 16) + '" text-anchor="middle">' + ["0", "π/2", "π", "3π/2", "2π"][k] + "</text>"; }
        [-1, 1].forEach(y => { s += '<line class="v-grid" x1="0" y1="' + b.py(y) + '" x2="' + b.w + '" y2="' + b.py(y) + '"/><text class="v-lbl" x="' + (b.px(0) + 4) + '" y="' + (b.py(y) - 4) + '">' + fmt(y) + "</text>"; });
        s += '<line class="v-axis" x1="0" y1="' + b.py(0) + '" x2="' + b.w + '" y2="' + b.py(0) + '"/><line class="v-axis" x1="' + b.px(0) + '" y1="0" x2="' + b.px(0) + '" y2="' + b.h + '"/>';
        s += curve(b, f, "v-curve", 0, 2 * Math.PI) + seg(b, -0.4, c, 2 * Math.PI + 0.4, c, "v-acc");
        let txt;
        if (Math.abs(c) > 1) txt = "|c| > 1: nincs megoldás, mert " + (fn === "sin" ? "a szinusz" : "a koszinusz") + " értéke mindig −1 és 1 közé esik.";
        else {
          const al = fn === "sin" ? Math.asin(c) : Math.acos(c);
          let sols = fn === "sin" ? [al, Math.PI - al] : [al, 2 * Math.PI - al];
          sols = sols.map(x => ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI));
          if (sols.some(x => Math.abs(x) < 1e-9)) sols.push(2 * Math.PI);
          sols = [...new Set(sols.map(x => Math.round(x * 1e6) / 1e6))].sort((p, q) => p - q);
          sols.forEach(x => { s += pt(b, x, c); });
          const deg = x => fmt(x * 180 / Math.PI, 1) + "°";
          txt = "A [0; 2π] intervallumon <strong>" + sols.length + " megoldás</strong>: " + sols.map(x => "x ≈ " + fmt(x, 3) + " (" + deg(x) + ")").join(", ") + ". " +
            (fn === "sin" ? "Összes megoldás: x = α + 2kπ vagy x = π − α + 2kπ, ahol α ≈ " + fmt(al, 3) + "." : "Összes megoldás: x = ±α + 2kπ, ahol α ≈ " + fmt(al, 3) + ".") + (Math.abs(Math.abs(c) - 1) < 1e-9 ? " Itt a két „ág” egybeesik." : "");
        }
        return [svgWrap(s, 560, 300, "A " + fn + " x grafikonja és az y = c egyenes"), txt];
      });
    }
  };

  /* ---- 3.1 inverzfüggvény ---- */
  V["fuggveny-fogalom"] = {
    title: "az inverzfüggvény grafikonja az eredeti tükörképe az y = x egyenesre",
    mount(el) {
      const FS = { lin: { n: "f(x) = 2x − 3", inv: "f⁻¹(x) = (x + 3)/2", itex: "f^{-1}(x)=\\dfrac{x+3}{2}", f: x => 2 * x - 3, g: x => (x + 3) / 2, d: [-4, 6] }, sq: { n: "f(x) = x² + 1, x ≥ 0", inv: "f⁻¹(x) = √(x − 1), x ≥ 1", itex: "f^{-1}(x)=\\sqrt{x-1},\\ x\\ge1", f: x => x >= 0 ? x * x + 1 : NaN, g: x => x >= 1 ? Math.sqrt(x - 1) : NaN, d: [0, 2.2] }, ex: { n: "f(x) = 2ˣ", inv: "f⁻¹(x) = log₂ x", itex: "f^{-1}(x)=\\log_2 x", f: x => Math.pow(2, x), g: x => x > 0 ? Math.log2(x) : NaN, d: [-4, 2.5] } };
      mountWith(el, id => selectCtl(id, "f", "Függvény", [["lin", FS.lin.n], ["sq", FS.sq.n], ["ex", FS.ex.n]], "lin") + slider(id + "-x", "x₀", -2, 2, 0.1, 1), (get, out) => {
        const F = FS[get("f")]; let x0 = Math.min(F.d[1], Math.max(F.d[0], get("x"))); out("x", fmt(x0, 1));
        const b = box(-4, 6, -4, 6, 500, 500), y0 = F.f(x0);
        let s = axes(b, 1) + curve(b, x => x, "v-curve2") + curve(b, F.f, "v-curve") + curve(b, F.g, "v-acc");
        if (Number.isFinite(y0) && y0 < 6) s += seg(b, x0, y0, y0, x0, "v-grid-strong") + pt(b, x0, y0) + pt(b, y0, x0);
        return [svgWrap(s, 500, 500, "Függvény és inverze, valamint az y = x egyenes"),
          "Fekete: <strong>" + F.n + "</strong>, kék: <strong>" + K(F.itex) + "</strong>, szaggatott: y = x. " + (Number.isFinite(y0) ? "A (" + fmt(x0, 1) + "; " + fmt(y0) + ") pont tükörképe (" + fmt(y0) + "; " + fmt(x0, 1) + "): a koordináták helyet cserélnek, az inverz „visszafelé” rendel." : "Ennél a függvénynél x₀ ≥ 0 kell.") + " Az inverz értelmezési tartománya az eredeti értékkészlete."];
      });
    }
  };

  /* ---- 3.6 számtani és mértani sorozat ---- */
  V["szamtani-mertani"] = {
    title: "a sorozat első tíz tagja pontokként: a számtani lineárisan, a mértani szorzással változik",
    mount(el) {
      mountWith(el, id => selectCtl(id, "t", "Sorozat", [["sz", "számtani: aₙ₊₁ = aₙ + d"], ["m", "mértani: aₙ₊₁ = aₙ · q"]], "m") + slider(id + "-a", "a₁", -4, 4, 0.5, 1) + slider(id + "-d", "d (csak számtaninál)", -3, 3, 0.5, 1) + slider(id + "-q", "q (csak mértaninál)", -2, 2, 0.25, 1.5), (get, out) => {
        const t = get("t"), a1 = get("a"), d = get("d"), q = get("q"); out("a", fmt(a1)); out("d", fmt(d)); out("q", fmt(q));
        el.querySelector("#" + el.querySelector("select").id.replace(/-t$/, "-d")).closest("label").hidden = t !== "sz";
        el.querySelector("#" + el.querySelector("select").id.replace(/-t$/, "-q")).closest("label").hidden = t !== "m";
        const N = 10, terms = []; for (let n = 1; n <= N; n++) terms.push(t === "sz" ? a1 + (n - 1) * d : a1 * Math.pow(q, n - 1));
        let lo = Math.min(0, ...terms), hi = Math.max(0, ...terms); if (hi - lo < 4) { hi += 2; lo -= 2; }
        const pad = (hi - lo) * 0.08, b = box(0, N + 0.6, lo - pad, hi + pad, 540, 360);
        let s = axes2(b, 1, niceStep(hi - lo), ["n", "aₙ"]);
        terms.forEach((v, i) => { s += seg(b, i + 1, 0, i + 1, v, "v-stem") + pt(b, i + 1, v); });
        const S = terms.reduce((x, y) => x + y, 0);
        let note = "";
        if (t === "m") {
          if (a1 === 0) note = " <strong>a₁ = 0</strong>: minden tag 0; a tagok hányadosa (" + K("\\frac00") + ") nem értelmezett, ezért ez <strong>nem mértani sorozat</strong>.";
          else if (q === 0) note = " <strong>q = 0</strong>: a sorozat " + fmt(a1) + "; 0; 0; … A harmadik tagtól a hányados " + K("\\frac{a_3}{a_2}=\\frac00") + ", nem értelmezett, ezért ez <strong>nem mértani sorozat</strong> – a mértani sorozatnál a₁ ≠ 0 és q ≠ 0.";
          else if (q === 1) note = " q = 1: állandó sorozat, ekkor Sₙ = n · a₁ (az összegképlet nevezője 0 lenne).";
          else if (q < 0) note = " q < 0: a tagok előjele váltakozik.";
          else if (q < 1) note = " 0 < q < 1: a tagok abszolút értéke csökken, a sorozat 0-hoz tart (lásd: végtelen mértani sor).";
          else note = " q > 1: a tagok abszolút értéke egyre gyorsabban nő.";
        } else note = d > 0 ? " d > 0: szigorúan növő sorozat." : d < 0 ? " d < 0: szigorúan csökkenő sorozat." : " d = 0: állandó sorozat.";
        return [svgWrap(s, 540, 360, "A sorozat első tíz tagja"),
          "Tagok: " + terms.slice(0, 6).map(v => fmt(v)).join("; ") + "; … a₁₀ = " + fmt(terms[9]) + ". Az első 10 tag összege S₁₀ = <strong>" + fmt(S) + "</strong>." + note];
      });
    }
  };

  /* ---- 3.7 végtelen mértani sor ---- */
  V["vegtelen-sor"] = {
    title: "a részletösszegek |q| < 1 esetén a sor összegéhez, az első tag és az (1 − q) hányadosához tartanak",
    mount(el) {
      mountWith(el, id => slider(id + "-a", "a₁", 1, 8, 1, 4) + slider(id + "-q", "q", -0.9, 0.9, 0.1, 0.5), (get, out) => {
        const a1 = get("a"), q = Math.round(get("q") * 10) / 10; out("a", String(a1)); out("q", fmt(q, 1));
        const N = 15, S = []; let sum = 0; for (let n = 0; n < N; n++) { sum += a1 * Math.pow(q, n); S.push(sum); }
        const lim = a1 / (1 - q), hi = Math.max(...S, lim) * 1.12, lo = Math.min(0, ...S);
        const b = box(0.3, N + 0.7, lo, hi, 540, 340);
        let s = axes2(b, 1, niceStep(hi - lo), ["n", "Sₙ"]);
        const bw = (b.px(1) - b.px(0)) * 0.6;
        S.forEach((v, i) => { const y0 = b.py(Math.max(0, v)), hgt = Math.abs(b.py(v) - b.py(0)); s += '<rect class="v-bar" x="' + (b.px(i + 1) - bw / 2) + '" y="' + y0 + '" width="' + bw + '" height="' + hgt + '"/>'; });
        s += seg(b, 0.3, lim, N + 0.7, lim, "v-acc") + lbl(b, N + 0.6, lim + (hi - lo) * 0.03, "határérték: " + fmt(lim, 3), "v-lbl", "end");
        return [svgWrap(s, 540, 340, "A végtelen mértani sor részletösszegei"),
          "Oszlopok: S₁, S₂, …, S₁₅ részletösszegek. S₁ = " + fmt(S[0]) + ", S₅ ≈ " + fmt(S[4], 3) + ", S₁₅ ≈ " + fmt(S[14], 4) + ". A sor összege: " + K("S=\\dfrac{a_1}{1-q}") + " = <strong>" + fmt(lim, 4) + "</strong>." +
          (q === 0 ? " q = 0 esetén a „sor” csak a₁ + 0 + 0 + …; mértani sorozatnál a q ≠ 0 kikötés miatt ez határeset." : q < 0 ? " q < 0: a részletösszegek felváltva a határérték fölött és alatt vannak." : "")];
      });
    }
  };

  /* ---- 4.2 parabola mint ponthalmaz ---- */
  V["ponthalmazok"] = {
    title: "a parabola pontjai egyenlő távolságra vannak a fókusztól és a vezéregyenestől",
    mount(el) {
      mountWith(el, id => slider(id + "-x", "A P pont első koordinátája", -4, 4, 0.1, 2), (get, out) => {
        const x = get("x"), y = x * x / 4; out("x", fmt(x, 1));
        const b = box(-5, 5, -2, 5, 540, 380);
        const dF = Math.hypot(x, y - 1), dL = y + 1;
        const s = axes(b, 1) + curve(b, t => t * t / 4, "v-curve") + seg(b, -5, -1, 5, -1, "v-acc") + seg(b, x, y, 0, 1, "v-sin") + seg(b, x, y, x, -1, "v-cos") +
          pt(b, 0, 1, "v-pt2", 5) + lbl(b, 0.2, 1.25, "F") + pt(b, x, y) + lbl(b, x + 0.2, y + 0.25, "P") + lbl(b, 3.2, -1.45, "v: y = −1", "v-lbl");
        return [svgWrap(s, 540, 380, "Parabola a fókusszal és a vezéregyenessel"),
          "P(" + fmt(x, 1) + "; " + fmt(y) + ") az x² = 4y parabolán. <span class=\"v-sin-t\">PF = " + fmt(dF, 3) + "</span>, <span class=\"v-cos-t\">P távolsága a vezéregyenestől = " + fmt(dL, 3) + "</span>: a kettő mindig egyenlő. F(0; 1) a fókusz, y = −1 a vezéregyenes, p = 2."];
      });
    }
  };

  /* ---- 4.4 hasonlóság ---- */
  V["hasonlosag"] = {
    title: "középpontos hasonlóság λ aránnyal: a hosszak λ-szorosra, a területek λ²-szeresre, a térfogatok λ³-szorosra változnak",
    mount(el) {
      mountWith(el, id => slider(id + "-l", "λ (a hasonlóság aránya)", 0.25, 2.5, 0.25, 1.5), (get, out) => {
        const L = get("l"); out("l", fmt(L));
        const O = [-3.5, -2], T = [[-2, -1.5], [0, -1.5], [-2, 0]]; // 2 és 1,5 egységes befogók, átfogó 2,5
        const img = T.map(p => [O[0] + L * (p[0] - O[0]), O[1] + L * (p[1] - O[1])]);
        const b = box(-4, 6, -2.5, 4.5, 520, 364);
        const poly = (P, cls) => '<polygon class="' + cls + '" points="' + P.map(p => b.px(p[0]).toFixed(1) + "," + b.py(p[1]).toFixed(1)).join(" ") + '"/>';
        let s = T.map((p, i) => seg(b, O[0], O[1], img[i][0], img[i][1], "v-grid-strong")).join("") + poly(T, "v-poly") + poly(img, "v-poly2") + pt(b, O[0], O[1], "v-pt2", 4) + lbl(b, O[0] + 0.15, O[1] - 0.35, "O");
        const off = [[-0.32, -0.32], [0.12, -0.32], [-0.32, 0.12]]; // A bal-lent, B jobb-lent, C bal-fent
        ["A", "B", "C"].forEach((n, i) => { s += lbl(b, T[i][0] + off[i][0], T[i][1] + off[i][1], n, "v-lbl"); s += lbl(b, img[i][0] + off[i][0], img[i][1] + off[i][1], n + "′", "v-lbl"); });
        const t0 = 1.5; // az ABC háromszög területe: 2 · 1,5 / 2
        return [svgWrap(s, 520, 364, "Háromszög és a középpontos hasonlósággal kapott képe"),
          "λ = " + fmt(L) + ". Oldalak: 2; 1,5; 2,5 → " + fmt(2 * L) + "; " + fmt(1.5 * L) + "; " + fmt(2.5 * L) + " (λ-szoros). Terület: " + fmt(t0) + " → <strong>" + fmt(t0 * L * L, 3) + "</strong> (λ² = " + fmt(L * L, 4) + "-szeres). Egy hasonló test térfogata λ³ = <strong>" + fmt(L * L * L, 4) + "</strong>-szeresére változna. " + (L < 1 ? "λ < 1: kicsinyítés." : L > 1 ? "λ > 1: nagyítás." : "λ = 1: a kép egybevágó (itt azonos) az eredetivel.")];
      });
    }
  };

  /* ---- 5.2 statisztikai mutatók: kiugró érték hatása ---- */
  V["stat-mutatok"] = {
    title: "egy kiugró érték erősen elmozdítja az átlagot és a szórást, a mediánt és a kvartiliseket alig",
    mount(el) {
      const base = [3, 5, 7, 7, 8, 9, 10, 12, 13];
      const med = a => { const n = a.length, m = Math.floor(n / 2); return n % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
      mountWith(el, id => slider(id + "-m", "A legnagyobb adat", 13, 60, 1, 16), (get, out) => {
        const mx = get("m"); out("m", String(mx));
        const d = base.concat(mx).sort((p, q) => p - q), n = d.length, mean = d.reduce((p, q) => p + q, 0) / n;
        const Q1 = med(d.slice(0, Math.floor(n / 2))), Q3 = med(d.slice(Math.ceil(n / 2))), Me = med(d);
        const sd = Math.sqrt(d.reduce((p, q) => p + (q - mean) * (q - mean), 0) / n);
        const b = box(-2, 62, 0, 10, 560, 230), y = 6.6;
        let s = "";
        for (let x = 0; x <= 60; x += 10) s += '<line class="v-grid" x1="' + b.px(x) + '" y1="0" x2="' + b.px(x) + '" y2="' + b.h + '"/><text class="v-lbl" x="' + b.px(x) + '" y="' + (b.h - 6) + '" text-anchor="middle">' + x + "</text>";
        s += seg(b, d[0], y, Q1, y, "v-curve") + seg(b, Q3, y, d[n - 1], y, "v-curve") + seg(b, d[0], y - 0.8, d[0], y + 0.8, "v-curve") + seg(b, d[n - 1], y - 0.8, d[n - 1], y + 0.8, "v-curve");
        s += '<rect class="v-box" x="' + b.px(Q1) + '" y="' + b.py(y + 1.2) + '" width="' + (b.px(Q3) - b.px(Q1)) + '" height="' + (b.py(y - 1.2) - b.py(y + 1.2)) + '"/>' + seg(b, Me, y - 1.2, Me, y + 1.2, "v-curve");
        d.forEach(v => { s += pt(b, v, 1.9, "v-pt2", 3.5); });
        s += '<polygon class="v-mean" points="' + b.px(mean) + "," + b.py(5.1) + " " + (b.px(mean) - 6) + "," + b.py(4.2) + " " + (b.px(mean) + 6) + "," + b.py(4.2) + '"/>' + lbl(b, mean, 3.2, "átlag", "v-lbl", "middle") + lbl(b, Me, 8.3, "medián", "v-lbl", "middle") + lbl(b, 60, 9.2, "adatérték", "v-lbl v-axname", "end");
        return [svgWrap(s, 560, 230, "Sodrófa-diagram és az átlag helye"),
          "Adatok: " + d.join(", ") + ". Átlag: <strong>" + fmt(mean) + "</strong> (háromszög), medián: <strong>" + fmt(Me) + "</strong>, Q₁ = " + fmt(Q1) + ", Q₃ = " + fmt(Q3) + ", terjedelem: " + (d[n - 1] - d[0]) + ", szórás ≈ <strong>" + fmt(sd) + "</strong>. Húzd a legnagyobb adatot jobbra: az átlag és a szórás nő, a medián és a doboz helyben marad."];
      });
    }
  };

  /* ---- 3.3 határérték: hézagpont és aszimptota ---- */
  V["hatarertek"] = {
    title: "közelíts az x-szel a vizsgált helyhez (vagy a végtelenhez), és figyeld a függvényértékeket",
    mount(el) {
      mountWith(el, id => selectCtl(id, "f", "Függvény", [["hez", "f(x) = (x² − 4) / (x − 2), x → 2"], ["asz", "f(x) = (3x + 1) / (x − 2), x → ∞"]], "hez") + slider(id + "-t", "közelítés mértéke", 0, 1, 0.01, 0.3), (get, out) => {
        const kind = get("f"), t = get("t"); out("t", Math.round(t * 100) + "%");
        if (kind === "hez") {
          const h = Math.max(0.01, 1.5 * (1 - t)), f = x => x + 2; // x ≠ 2 esetén (x² − 4)/(x − 2) = x + 2
          const b = box(-1, 5, -1, 7);
          const s = axes(b, 1) + curve(b, f, "v-curve") + seg(b, 2, 0, 2, 4, "v-grid-strong") + seg(b, 0, 4, 2, 4, "v-grid-strong") +
            pt(b, 2 - h, f(2 - h)) + pt(b, 2 + h, f(2 + h)) + '<circle class="v-pt2" cx="' + b.px(2).toFixed(1) + '" cy="' + b.py(4).toFixed(1) + '" r="6"/>' + lbl(b, 2.15, 4.45, "(2; 4) hiányzik", "v-lbl");
          return [svgWrap(s, W, H, "A függvény grafikonja a hiányzó ponttal"),
            "Bal oldalról: f(" + fmt(2 - h, 3) + ") = <strong>" + fmt(f(2 - h), 3) + "</strong>; jobb oldalról: f(" + fmt(2 + h, 3) + ") = <strong>" + fmt(f(2 + h), 3) + "</strong>. A függvény a 2-ben nem értelmezett (üres kör), mégis " + K("\\lim\\limits_{x\\to2}\\frac{x^2-4}{x-2}=4") + ", mert x ≠ 2 esetén a tört egyszerűsíthető: x + 2."];
        }
        const x = 3 + Math.pow(10, 3 * t) * 2, f = v => (3 * v + 1) / (v - 2);
        const b = box(-4, 12, -6, 12);
        const s = axes(b, 2) + seg(b, 2, -6, 2, 12, "v-curve2") + seg(b, -4, 3, 12, 3, "v-curve2") + curve(b, f, "v-curve", -4, 1.97) + curve(b, f, "v-curve", 2.03, 12) +
          (x <= 12 ? pt(b, x, f(x)) : "") + lbl(b, 2.2, 11.2, "x = 2", "v-lbl") + lbl(b, 10.2, 3.5, "y = 3", "v-lbl");
        return [svgWrap(s, W, H, "A függvény grafikonja az aszimptotákkal"),
          "x = " + fmt(x, 1) + " esetén f(x) = <strong>" + fmt(f(x), 4) + "</strong>; ahogy x nő, az érték egyre közelebb kerül a 3-hoz: " + K("\\lim\\limits_{x\\to\\infty}\\frac{3x+1}{x-2}=3") + " (vízszintes aszimptota, y = 3). A nevező zérushelyénél, x = 2-nél függőleges aszimptota van, mert a számláló ott 7 ≠ 0." + (x > 12 ? " (A pont már kívül esik az ábrán.)" : "")];
      });
    }
  };

  /* ---- 3.5 sorozat határértéke: ε-sáv és küszöbindex ---- */
  const SEQS = {
    a: { t: "aₙ = (2n + 1) / (n + 1)", f: n => (2 * n + 1) / (n + 1), A: 2, tex: "\\lim\\frac{2n+1}{n+1}=2" },
    b: { t: "aₙ = (3n² − n + 5) / (2n² + 7)", f: n => (3 * n * n - n + 5) / (2 * n * n + 7), A: 1.5, tex: "\\lim\\frac{3n^2-n+5}{2n^2+7}=\\frac32" },
    c: { t: "aₙ = 1 + (−1)ⁿ / n", f: n => 1 + (n % 2 ? -1 : 1) / n, A: 1, tex: "\\lim\\left(1+\\frac{(-1)^n}{n}\\right)=1" }
  };
  V["sorozatok"] = {
    title: "konvergencia: adott ε-hoz van olyan N küszöbindex, hogy utána minden tag az A ± ε sávban marad",
    mount(el) {
      mountWith(el, id => selectCtl(id, "s", "Sorozat", Object.keys(SEQS).map(k => [k, SEQS[k].t]), "a") + slider(id + "-e", "ε (a sáv félszélessége)", 0.02, 0.5, 0.01, 0.2), (get, out) => {
        const S = SEQS[get("s")], e = get("e"); out("e", fmt(e));
        let N = 0; for (let n = 1; n <= 100000; n++) if (Math.abs(S.f(n) - S.A) >= e - 1e-12) N = n; // lebegőpontos tűrés: |aₙ − A| = ε nem számít a sávon belülinek
        const M = 30, vals = []; for (let n = 1; n <= M; n++) vals.push(S.f(n));
        const lo = Math.min(S.A - e, ...vals) - 0.15, hi = Math.max(S.A + e, ...vals) + 0.15;
        const b = box(0, M + 1, lo, hi, 560, 340);
        let s = '<rect class="v-fill" x="0" y="' + b.py(S.A + e).toFixed(1) + '" width="' + b.w + '" height="' + (b.py(S.A - e) - b.py(S.A + e)).toFixed(1) + '"/>' + axes2(b, 5, niceStep(hi - lo), ["n", "aₙ"]) + seg(b, 0, S.A, M + 1, S.A, "v-acc");
        vals.forEach((v, i) => { s += pt(b, i + 1, v, Math.abs(v - S.A) < e - 1e-12 ? "v-pt" : "v-pt2", 4); });
        if (N + 0.5 <= M + 1) s += seg(b, N + 0.5, lo, N + 0.5, hi, "v-grid-strong") + lbl(b, N + 0.8, hi - (hi - lo) * 0.06, "N = " + N, "v-lbl");
        return [svgWrap(s, 560, 340, "A sorozat első 30 tagja és az ε-sáv"),
          K(S.tex) + ". Kitöltött pont: a tag a sávon belül van, üres pont: kívül. ε = " + fmt(e) + " esetén a küszöbindex <strong>N = " + N + "</strong>: minden n > " + N + " indexű tag eltérése a határértéktől kisebb ε-nál. Kisebb ε-hoz nagyobb N tartozik – de mindig van ilyen N, ez a konvergencia lényege."];
      });
    }
  };

  /* ---- 3.8 pénzügyi számítások ---- */
  V["penzugy"] = {
    title: "kamatos kamat és gyűjtőjáradék évről évre: mekkora részt ad a befizetés, és mekkorát a kamat",
    mount(el) {
      mountWith(el, id => selectCtl(id, "m", "Típus", [["k", "kamatos kamat (egyszeri betét)"], ["gy", "gyűjtőjáradék (minden év elején befizetés)"]], "k") + slider(id + "-a", "összeg (ezer Ft)", 100, 1000, 50, 1000) + slider(id + "-p", "éves kamat p (%)", 1, 10, 0.5, 4) + slider(id + "-n", "évek száma n", 1, 20, 1, 5), (get, out) => {
        const m = get("m"), a = get("a") * 1000, p = get("p"), n = get("n"), q = 1 + p / 100;
        out("a", String(get("a"))); out("p", fmt(p, 1)); out("n", String(n));
        const bal = [], dep = [];
        for (let k = 1; k <= n; k++) {
          if (m === "k") { bal.push(a * Math.pow(q, k)); dep.push(a); }
          else { bal.push(a * q * (Math.pow(q, k) - 1) / (q - 1)); dep.push(a * k); }
        }
        const hi = Math.max(...bal) / 1000 * 1.1, b = box(0.3, n + 0.7, 0, hi, 560, 320); // a tengelyen ezer Ft
        const bw = Math.min(28, (b.px(1) - b.px(0)) * 0.7);
        let s = axes2(b, n > 10 ? 2 : 1, niceStep(hi), ["év", "ezer Ft"]);
        bal.forEach((v, i) => {
          const x = b.px(i + 1) - bw / 2;
          s += '<rect class="v-bar" x="' + x.toFixed(1) + '" y="' + b.py(v / 1000).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (b.py(0) - b.py(v / 1000)).toFixed(1) + '"/>';
          s += '<rect class="v-cell-par" x="' + x.toFixed(1) + '" y="' + b.py(dep[i] / 1000).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (b.py(0) - b.py(dep[i] / 1000)).toFixed(1) + '"/>';
        });
        const ft = v => Math.round(v).toLocaleString("hu-HU") + " Ft", last = bal[n - 1], put = dep[n - 1];
        const formula = m === "k" ? K("t_n=t_0\\cdot q^n") : K("S=aq\\cdot\\dfrac{q^n-1}{q-1}");
        return [svgWrap(s, 560, 320, "Az egyenleg alakulása évről évre, ezer forintban"),
          "A függőleges tengelyen ezer Ft. " + formula + ", q = " + fmt(q, 3) + ". Az " + n + ". év végén az egyenleg <strong>" + ft(last) + "</strong>. Ebből befizetés (világos rész): " + ft(put) + ", kamat (sötét rész): <strong>" + ft(last - put) + "</strong>." + (m === "k" ? " A növekedés évről évre gyorsul, mert a kamat is kamatozik." : " A befizetések számtani, az egyenlegek egy mértani sorozat részletösszegei.")];
      });
    }
  };

  /* ---- 4.9 szinusz- és koszinusztétel: állítható háromszög ---- */
  V["sin-cos-tetel"] = {
    title: "két oldal és a közbezárt szög meghatározza a háromszöget: a többi adat a koszinusz- és szinusztételből jön",
    mount(el) {
      mountWith(el, id => slider(id + "-a", "a = BC", 2, 10, 0.5, 8) + slider(id + "-b", "b = CA", 2, 10, 0.5, 5) + slider(id + "-g", "γ (fok)", 10, 170, 5, 60), (get, out) => {
        const a = get("a"), bb = get("b"), g = get("g"); out("a", fmt(a)); out("b", fmt(bb)); out("g", String(g) + "°");
        const gr = g * Math.PI / 180, c = Math.sqrt(a * a + bb * bb - 2 * a * bb * Math.cos(gr));
        const al = Math.acos(Math.max(-1, Math.min(1, (bb * bb + c * c - a * a) / (2 * bb * c)))) * 180 / Math.PI, be = 180 - g - al;
        const T = a * bb * Math.sin(gr) / 2, Rr = c / (2 * Math.sin(gr));
        const P = { C: [0, 0], B: [a, 0], A: [bb * Math.cos(gr), bb * Math.sin(gr)] };
        const xs = [0, a, P.A[0]], ys = [0, P.A[1]];
        const xmin = Math.min(...xs), xmax = Math.max(...xs), ymax = Math.max(...ys);
        const span = Math.max(xmax - xmin, ymax * 1.6) * 1.15, cx = (xmin + xmax) / 2;
        const b = box(cx - span / 2, cx + span / 2, -span * 0.08, span * 0.62, 560, 360);
        const poly = '<polygon class="v-poly" points="' + ["A", "B", "C"].map(k => b.px(P[k][0]).toFixed(1) + "," + b.py(P[k][1]).toFixed(1)).join(" ") + '"/>';
        const d = span * 0.035;
        let s = poly + pt(b, P.A[0], P.A[1], "v-pt", 4) + pt(b, a, 0, "v-pt", 4) + pt(b, 0, 0, "v-pt", 4) +
          lbl(b, P.A[0], P.A[1] + d, "A", "v-lbl v-big", "middle") + lbl(b, a + d, -d, "B", "v-lbl v-big") + lbl(b, -d, -d, "C", "v-lbl v-big", "end") +
          lbl(b, a / 2, -d * 1.4, "a = " + fmt(a), "v-lbl", "middle") + lbl(b, P.A[0] / 2 - d, P.A[1] / 2, "b = " + fmt(bb), "v-lbl", "end") + lbl(b, (P.A[0] + a) / 2 + d, P.A[1] / 2, "c ≈ " + fmt(c), "v-lbl") + lbl(b, d * 2.2 * Math.cos(gr / 2), d * 2.2 * Math.sin(gr / 2) - d * 0.3, "γ", "v-lbl v-big", "middle");
        return [svgWrap(s, 560, 360, "Háromszög két oldallal és a közbezárt szöggel"),
          "Koszinusztétel: " + K("c^2=a^2+b^2-2ab\\cos\\gamma") + ", így c ≈ <strong>" + fmt(c, 3) + "</strong>. Szögek: α ≈ " + fmt(al, 1) + "°, β ≈ " + fmt(be, 1) + "°, γ = " + g + "°. Terület: " + K("T=\\frac{ab\\sin\\gamma}2") + " ≈ " + fmt(T, 3) + "; körülírt kör sugara: " + K("R=\\frac{c}{2\\sin\\gamma}") + " ≈ " + fmt(Rr, 3) + "." + (g > 90 ? " γ > 90°: cos γ < 0, ezért c² nagyobb, mint a² + b²." : g === 90 ? " γ = 90°: a koszinusztétel a Pitagorasz-tételt adja." : "")];
      });
    }
  };

  /* ---- 4.11 egyenes és pont távolsága ---- */
  V["koord-pont-egyenes"] = {
    title: "az egyenes meredeksége és tengelymetszete, a P pontból bocsátott merőleges és a távolság",
    mount(el) {
      mountWith(el, id => slider(id + "-m", "m (meredekség)", -3, 3, 0.25, 0.5) + slider(id + "-b", "b (tengelymetszet)", -4, 4, 0.5, 1) + slider(id + "-x", "P első koordinátája", -5, 5, 0.5, 3) + slider(id + "-y", "P második koordinátája", -5, 5, 0.5, -2), (get, out) => {
        const m = get("m"), c = get("b"), px = get("x"), py = get("y"); out("m", fmt(m)); out("b", fmt(c)); out("x", fmt(px)); out("y", fmt(py));
        const b = box(-6, 6, -6, 6, 520, 520);
        const t = (px + m * (py - c)) / (1 + m * m), fx = t, fy = m * t + c; // a merőleges talppontja
        const dist = Math.abs(m * px - py + c) / Math.sqrt(m * m + 1);
        let s = axes(b, 1) + curve(b, x => m * x + c, "v-curve") + seg(b, px, py, fx, fy, "v-acc") + pt(b, fx, fy, "v-pt2", 4) + pt(b, px, py) + lbl(b, px + 0.2, py + 0.3, "P");
        if (m !== 0) s += seg(b, 0, c, 1, c, "v-cos") + seg(b, 1, c, 1, c + m, "v-sin");
        const eq = "y = " + (m === 0 ? "" : (m === 1 ? "" : m === -1 ? "−" : fmt(m)) + "x") + (c === 0 ? (m === 0 ? "0" : "") : (m === 0 ? fmt(c) : (c > 0 ? " + " : " − ") + fmt(Math.abs(c))));
        return [svgWrap(s, 520, 520, "Egyenes, pont és a merőleges távolság"),
          "<strong>" + eq + "</strong>" + (m !== 0 ? ": ha 1-et lépünk jobbra (<span class=\"v-cos-t\">vízszintes szakasz</span>), az egyenes " + fmt(Math.abs(m)) + "-et " + (m > 0 ? "emelkedik" : "süllyed") + " (<span class=\"v-sin-t\">függőleges szakasz</span>). Egy rá merőleges egyenes meredeksége " + K("-\\frac1m=" + kn(-1 / m, 3)) + "." : ": vízszintes egyenes, a rá merőlegesek függőlegesek.") + " A merőleges talppontja (" + fmt(fx) + "; " + fmt(fy) + "), a P pont távolsága az egyenestől " + K("d=\\frac{|mx_0-y_0+b|}{\\sqrt{m^2+1}}") + " ≈ <strong>" + fmt(dist, 3) + "</strong>."];
      });
    }
  };

  /* ===================== 2. kör: további szemléltetések ===================== */
  const numIn = (id, label, min, max, val) => '<label class="v-ctrl" for="' + id + '"><span>' + label + '</span><input type="number" inputmode="numeric" id="' + id + '" min="' + min + '" max="' + max + '" step="1" value="' + val + '"></label>';
  const btns = list => '<div class="btnrow v-btns">' + list.map(b => '<button type="button" class="btn ghost small" data-b="' + b[0] + '">' + b[1] + "</button>").join("") + "</div>";
  const clampInt = (v, lo, hi, def) => { v = Math.round(Number(v)); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : def; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
  const svgText = (x, y, t, cls, anchor) => '<text class="' + (cls || "v-lbl") + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + t + "</text>";
  const line = (x1, y1, x2, y2, cls) => '<line class="' + cls + '" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>';
  const rect = (x, y, w, h, cls, rx) => '<rect class="' + cls + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.max(0, w).toFixed(1) + '" height="' + Math.max(0, h).toFixed(1) + '"' + (rx ? ' rx="' + rx + '"' : "") + "/>";
  const circ = (x, y, r, cls) => '<circle class="' + cls + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '"/>';
  const poly = (pts, cls) => '<polygon class="' + cls + '" points="' + pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ") + '"/>';
  const arrowHead = (x1, y1, x2, y2, cls, size) => { const a = Math.atan2(y2 - y1, x2 - x1), s = size || 10; return poly([[x2, y2], [x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)], [x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)]], cls); };
  const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const hu = v => Math.round(v).toLocaleString("hu-HU");

  /* ---- 1.2 számosság: kölcsönösen egyértelmű megfeleltetés ---- */
  V["szamossag"] = {
    title: "kölcsönösen egyértelmű megfeleltetés: minden pozitív egészhez pontosan egy elem tartozik, és minden elemre sor kerül",
    note: "A párosítás sosem ér véget, de minden elem kap egy sorszámot – ezt jelenti a megszámlálhatóan végtelen. A racionális számoknál az átlós bejárás a már szerepelt (nem tovább egyszerűsített) törteket kihagyja, így nincs ismétlődés.",
    legend: [["line", "v-acc", "párosítás, illetve a bejárás útja"], ["box", "v-cell-sel", "a halmaz megszámolt eleme"], ["box", "v-cell-par", "kihagyott tört (csak ℚ⁺-nál)"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "m", "Halmaz", [["p", "pozitív páros számok: n ↦ 2n"], ["z", "egész számok (ℤ): 0, 1, −1, 2, −2, …"], ["q", "pozitív racionális számok (ℚ⁺): átlós bejárás"]], "z") + slider(id + "-k", "hány párt mutassunk", 1, 20, 1, 8), (get, out) => {
        const m = get("m"), k = get("k"); out("k", String(k));
        if (m !== "q") {
          const show = Math.min(k, 10), f = m === "p" ? n => 2 * n : n => n % 2 === 0 ? n / 2 : -(n - 1) / 2;
          const w = 560, h = 230, dx = (w - 40) / show; let s = svgText(10, 32, "n", "v-lbl v-axname") + svgText(10, 196, "f(n)", "v-lbl v-axname");
          for (let n = 1; n <= show; n++) {
            const x = 40 + dx * (n - 0.5);
            s += rect(x - 20, 14, 40, 30, "v-cellbox", 4) + svgText(x, 35, String(n), "v-lbl v-big", "middle") + line(x, 48, x, 160, "v-acc") + arrowHead(x, 48, x, 166, "v-pt", 9) + rect(x - 22, 170, 44, 30, "v-cell-sel", 4) + svgText(x, 191, fmt(f(n)), "v-lbl v-big", "middle");
          }
          const list = []; for (let n = 1; n <= k; n++) list.push(n + " ↦ " + fmt(f(n)));
          return [svgWrap(s, w, h, "Párosítás a pozitív egészek és a halmaz elemei között"),
            (m === "p" ? K("f(n)=2n") + ": minden pozitív egészhez egy páros szám tartozik, és minden páros 2m szám az m-hez tartozik (visszafelé: osztás 2-vel)." : "Az egész számokat 0-tól kezdve felváltva pozitív és negatív irányba soroljuk: " + K("f(n)=\\begin{cases}\\frac n2,& n\\text{ páros}\\\\-\\frac{n-1}2,& n\\text{ páratlan}\\end{cases}") + ". Minden egész szám pontosan egyszer kerül sorra.") +
            " Az első " + k + " pár: " + list.join(", ") + (k > 10 ? " (az ábra az első 10-et mutatja)." : ".")];
        }
        // ℚ⁺: rács a számlálók (oszlop) és nevezők (sor) szerint, átlónként bejárva
        const G = 6, cs = 60, ox = 92, oy = 52, w = ox + G * cs + 20, h = oy + G * cs + 16;
        let s = svgText(ox + G * cs / 2, 22, "számláló (p) →", "v-lbl v-axname", "middle") + svgText(12, oy + G * cs / 2, "nevező (q) ↓", "v-lbl v-axname");
        const order = [], skipped = new Set(); let cnt = 0;
        for (let sum = 2; sum <= 2 * G && cnt < k; sum++) for (let p = 1; p < sum && cnt < k; p++) { const q = sum - p; if (p > G || q > G) continue; order.push([p, q]); if (gcd(p, q) === 1) cnt++; else skipped.add(p + "/" + q); }
        const num = {}; let c = 0; order.forEach(o => { if (!skipped.has(o[0] + "/" + o[1])) num[o[0] + "/" + o[1]] = ++c; });
        for (let i = 1; i <= G; i++) { s += svgText(ox + (i - 0.5) * cs, oy - 8, String(i), "v-lbl", "middle") + svgText(ox - 10, oy + (i - 0.5) * cs + 5, String(i), "v-lbl", "end"); }
        const path = order.map(o => (ox + (o[0] - 0.5) * cs).toFixed(1) + "," + (oy + (o[1] - 0.5) * cs).toFixed(1)).join(" ");
        if (order.length > 1) s += '<polyline class="v-acc" points="' + path + '"/>';
        for (let q = 1; q <= G; q++) for (let p = 1; p <= G; p++) {
          const key = p + "/" + q, x = ox + (p - 1) * cs, y = oy + (q - 1) * cs;
          const cls = num[key] ? "v-cell-sel" : skipped.has(key) ? "v-cell-par" : "v-grid";
          s += rect(x + 4, y + 4, cs - 8, cs - 8, cls === "v-grid" ? "v-cellbox" : cls, 4) + svgText(x + cs / 2, y + cs / 2 + 2, p + "/" + q, "v-lbl" + (cls === "v-grid" ? " v-dim" : ""), "middle");
          if (num[key]) s += svgText(x + cs - 8, y + 16, String(num[key]), "v-lbl v-sm", "end");
        }
        const listed = order.filter(o => num[o[0] + "/" + o[1]]).map(o => o[0] + "/" + o[1]);
        return [svgWrap(s, w, h, "A pozitív racionális számok átlós bejárása"),
          "A p/q törtet a p-edik oszlopba és a q-adik sorba írjuk. Átlónként (p + q = 2, 3, 4, …) haladunk; a sarokban álló kis szám a sorszám. Az első " + k + " pozitív racionális szám: " + listed.join(", ") + (cnt < k ? " (a 6 × 6-os ábrán ennyi fér el)." : ".") + (skipped.size ? " Kihagyott, mert már szerepelt: " + [...skipped].join(", ") + " (pl. 2/2 = 1/1)." : "")];
      });
    }
  };

  /* ---- 1.3 logika: igazságtáblázat ---- */
  const LOGIC = {
    and: { t: "A ∧ B (és)", cols: [["A ∧ B", (a, b) => a && b]] },
    or: { t: "A ∨ B (megengedő vagy)", cols: [["A ∨ B", (a, b) => a || b]] },
    xor: { t: "A ⊕ B (kizáró vagy)", cols: [["A ⊕ B", (a, b) => a !== b]] },
    imp: { t: "A → B (ha A, akkor B)", cols: [["A → B", (a, b) => !a || b]] },
    eqv: { t: "A ↔ B (akkor és csak akkor)", cols: [["A ↔ B", (a, b) => a === b]] },
    dm: { t: "De Morgan: ¬(A ∧ B) és ¬A ∨ ¬B", cols: [["¬(A ∧ B)", (a, b) => !(a && b)], ["¬A ∨ ¬B", (a, b) => !a || !b]] },
    kp: { t: "kontrapozíció: A → B és ¬B → ¬A", cols: [["A → B", (a, b) => !a || b], ["¬B → ¬A", (a, b) => b || !a]] },
    mf: { t: "megfordítás: A → B és B → A", cols: [["A → B", (a, b) => !a || b], ["B → A", (a, b) => !b || a]] }
  };
  V["logika"] = {
    title: "igazságtáblázat: válassz műveletet, és állítsd be A és B igazságértékét",
    note: "Két állítás akkor ekvivalens, ha az oszlopuk minden sorban megegyezik (De Morgan, kontrapozíció). Az implikáció csak akkor hamis, ha az előtag igaz és az utótag hamis – ezért egy állítás és a megfordítása különbözhet.",
    mount(el) {
      mountWith(el, id => selectCtl(id, "op", "Művelet", Object.keys(LOGIC).map(k => [k, LOGIC[k].t]), "imp") + selectCtl(id, "a", "A értéke", [["1", "igaz (i)"], ["0", "hamis (h)"]], "1") + selectCtl(id, "b", "B értéke", [["1", "igaz (i)"], ["0", "hamis (h)"]], "0"), get => {
        const L = LOGIC[get("op")], A = get("a") === "1", B = get("b") === "1", tv = v => v ? "i" : "h";
        const rows = [[true, true], [true, false], [false, true], [false, false]];
        let t = '<div class="tablewrap"><table class="v-table"><thead><tr><th>A</th><th>B</th>' + L.cols.map(c => "<th>" + c[0] + "</th>").join("") + "</tr></thead><tbody>";
        rows.forEach(r => { const sel = r[0] === A && r[1] === B; t += "<tr" + (sel ? ' class="v-row-sel"' : "") + "><td>" + tv(r[0]) + "</td><td>" + tv(r[1]) + "</td>" + L.cols.map(c => '<td class="' + (c[1](r[0], r[1]) ? "v-t" : "v-f") + '">' + tv(c[1](r[0], r[1])) + "</td>").join("") + "</tr>"; });
        t += "</tbody></table></div>";
        const now = L.cols.map(c => c[0] + " = " + (c[1](A, B) ? "igaz" : "hamis")).join("; ");
        let extra = "";
        if (L.cols.length === 2) { const same = rows.every(r => L.cols[0][1](r[0], r[1]) === L.cols[1][1](r[0], r[1])); extra = same ? " A két oszlop minden sorban egyezik: a két állítás <strong>ekvivalens</strong>." : " A két oszlop eltér (" + rows.filter(r => L.cols[0][1](r[0], r[1]) !== L.cols[1][1](r[0], r[1])).map(r => "A " + tv(r[0]) + ", B " + tv(r[1])).join("; ") + "): a két állítás <strong>nem ekvivalens</strong>. Példa: „ha 6-tal osztható, akkor 3-mal is” igaz, a megfordítása („ha 3-mal, akkor 6-tal”) hamis, pl. n = 9."; }
        else if (get("op") === "imp") extra = " Példa: A: „n osztható 6-tal”, B: „n osztható 3-mal”. Az A igaz, B hamis sor nem fordulhat elő, ezért az állítás minden n-re igaz.";
        return [t, "A = " + (A ? "igaz" : "hamis") + ", B = " + (B ? "igaz" : "hamis") + " (kiemelt sor): <strong>" + now + "</strong>." + extra];
      });
    }
  };

  /* ---- 1.4 bizonyítás: teljes indukció és skatulyaelv ---- */
  V["bizonyitas"] = [{
    title: "teljes indukció: 1 + 3 + 5 + … + (2n − 1) = n² – minden új páratlan szám egy L alakú réteg",
    note: "Az indukciós lépés a képen: az (n − 1) × (n − 1)-es négyzethez 2n − 1 négyzetet (egy L alakot) adva n × n-es négyzetet kapunk, mert $(n-1)^2+(2n-1)=n^2$.",
    legend: [["box", "v-c1", "az utolsó, (2n − 1) elemű réteg"], ["box", "v-cell-par", "a korábbi rétegek (felváltva)"]],
    mount(el) {
      mountWith(el, id => slider(id + "-n", "n", 1, 10, 1, 4), (get, out) => {
        const n = get("n"); out("n", String(n));
        const size = 320, c = size / n, ox = 20, oy = 14; let s = "";
        for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) {
          const layer = Math.max(i, j);
          s += rect(ox + (j - 1) * c + 1, oy + (n - i) * c + 1, c - 2, c - 2, layer === n ? "v-c1" : layer % 2 ? "v-cellbox" : "v-cell-par", 2);
        }
        for (let L = 1; L <= n; L++) s += svgText(ox + (L - 0.5) * c, oy + (n - L + 0.5) * c + 6, String(2 * L - 1), (c > 34 ? "v-lbl v-big" : "v-lbl") + (L === n ? " v-on-dark" : ""), "middle");
        s += svgText(ox + size / 2, oy + size + 26, n + " × " + n + " = " + n * n, "v-lbl v-big", "middle");
        const terms = []; for (let L = 1; L <= n; L++) terms.push(2 * L - 1);
        return [svgWrap(s, 360, size + 44, "Négyzetszám L alakú rétegekből"),
          terms.join(" + ") + " = <strong>" + n * n + "</strong> = " + n + "². " + (n > 1 ? "Indukciós lépés: " + K("(n-1)^2+(2n-1)=" + (n - 1) * (n - 1) + "+" + (2 * n - 1) + "=" + n * n) + "." : "Kezdőlépés: n = 1 esetén 1 = 1².")];
      });
    }
  }, {
    title: "skatulyaelv: 11 egész szám között mindig van kettő, amelyek 10-zel osztva ugyanazt a maradékot adják",
    note: "A skatulyák a 10-zel való osztás maradékai (0, 1, …, 9): csak 10 skatulya van. Ha 11 számot teszünk beléjük, valamelyikbe legalább kettő kerül, és ezek különbsége osztható 10-zel. 10 vagy kevesebb számnál ez nem biztos.",
    legend: [["box", "v-cell-sel", "legalább két szám ugyanabban a skatulyában"]],
    mount(el) {
      let pool = [];
      const fresh = () => { pool = []; for (let i = 0; i < 15; i++) pool.push(Math.floor(Math.random() * 990) + 10); };
      fresh();
      const ctl = mountWith(el, id => slider(id + "-k", "a számok darabszáma", 2, 15, 1, 11) + btns([["new", "Új véletlen számok"]]), (get, out) => {
        const k = get("k"); out("k", String(k));
        const nums = pool.slice(0, k), boxes = Array.from({ length: 10 }, () => []);
        nums.forEach(v => boxes[v % 10].push(v));
        const w = 560, cw = 54, ox = 10; let s = "";
        boxes.forEach((bx, r) => {
          const x = ox + r * cw, hit = bx.length >= 2;
          s += rect(x + 2, 34, cw - 4, 250, hit ? "v-cell-sel" : "v-cellbox", 4) + svgText(x + cw / 2, 24, "…" + r, "v-lbl v-big", "middle");
          bx.forEach((v, i) => { s += svgText(x + cw / 2, 62 + i * 26, String(v), "v-lbl", "middle"); });
        });
        s += svgText(w / 2, 306, "skatulya = a szám utolsó jegye (10-zel osztva a maradék)", "v-lbl v-axname", "middle");
        const full = boxes.findIndex(bx => bx.length >= 2);
        const txt = full >= 0 ? "A(z) …" + full + " skatulyában: " + boxes[full].join(", ") + ". Például " + Math.max(boxes[full][0], boxes[full][1]) + " − " + Math.min(boxes[full][0], boxes[full][1]) + " = <strong>" + Math.abs(boxes[full][0] - boxes[full][1]) + "</strong>, ez osztható 10-zel." : "Most minden szám külön skatulyában van – ez csak legfeljebb 10 számnál fordulhat elő.";
        return [svgWrap(s, w, 316, "A számok szétosztása a 10-zel vett maradékuk szerint"), k + " szám, 10 skatulya. " + txt + (k >= 11 ? " Mivel " + k + " > 10, ez minden választásnál így lesz." : "")];
      });
      el.addEventListener("click", e => { if (e.target.closest('[data-b="new"]')) { fresh(); ctl.upd(); } });
    }
  }];

  /* ---- 1.5 kombinatorika: rekeszmodell, fa és felsorolás ---- */
  const COMB = { perm: "ismétlés nélküli permutáció (k = n)", var: "ismétlés nélküli variáció", ivar: "ismétléses variáció", komb: "ismétlés nélküli kombináció" };
  V["kombinatorika"] = {
    title: "hányféle kiválasztás van? rekeszek, döntési fa és az összes eset felsorolása kis számokra",
    note: "A rekeszek a kiválasztás lépései: minden rekeszbe annyi lehetőség kerül, ahány az addigi döntések után marad, és ezeket összeszorozzuk. Kombinációnál a sorrend nem számít, ezért a variációk számát elosztjuk k!-sal: ugyanaz a k elem k!-féle sorrendben szerepelt.",
    mount(el) {
      mountWith(el, id => selectCtl(id, "t", "Típus", Object.keys(COMB).map(k => [k, COMB[k]]), "var") + slider(id + "-n", "n (elemek száma)", 2, 6, 1, 4) + slider(id + "-k", "k (kiválasztott elemek)", 1, 4, 1, 2), (get, out) => {
        const t = get("t"), n = get("n"); let k = t === "perm" ? n : t === "ivar" ? get("k") : Math.min(get("k"), n); out("n", String(n)); out("k", String(k));
        el.querySelector('input[id$="-k"]').closest("label").hidden = t === "perm";
        const letters = "ABCDEF".slice(0, n).split(""), rep = t === "ivar";
        const seqs = []; const rec = (cur) => { if (cur.length === k) { seqs.push(cur.slice()); return; } letters.forEach(L => { if (rep || !cur.includes(L)) { cur.push(L); rec(cur); cur.pop(); } }); };
        if (Math.pow(n, k) <= 5000) rec([]);
        const total = t === "komb" ? C(n, k) : t === "ivar" ? Math.pow(n, k) : fact(n) / fact(n - k);
        // rekeszek
        const slots = []; for (let i = 0; i < k; i++) slots.push(rep ? n : n - i);
        const sw = Math.min(90, 500 / k); let s = "";
        slots.forEach((v, i) => { const x = 20 + i * (sw + 18); s += rect(x, 14, sw, 52, "v-cell-par", 6) + svgText(x + sw / 2, 48, String(v), "v-lbl v-big", "middle") + svgText(x + sw / 2, 84, (i + 1) + ". hely", "v-lbl v-sm", "middle") + (i < k - 1 ? svgText(x + sw + 9, 46, "·", "v-lbl v-big", "middle") : ""); });
        let H = 100;
        // döntési fa (ha kicsi)
        const leaves = seqs.length;
        if (leaves && leaves <= 27 && t !== "komb") {
          const top = 112, lh = 74, W2 = 560, pos = {};
          const keyOf = a => a.join("");
          seqs.forEach((sq, i) => { pos[keyOf(sq)] = 14 + (i + 0.5) * (W2 - 28) / leaves; });
          for (let d = k - 1; d >= 1; d--) { const groups = {}; seqs.forEach(sq => { const kk = keyOf(sq.slice(0, d)); (groups[kk] = groups[kk] || []).push(pos[keyOf(sq.slice(0, d + 1))]); }); Object.keys(groups).forEach(g => { const xs = [...new Set(groups[g])]; pos[g] = xs.reduce((p, q) => p + q, 0) / xs.length; }); }
          pos[""] = W2 / 2;
          const nodes = Object.keys(pos);
          nodes.forEach(nd => { if (!nd) return; const par = nd.slice(0, -1); s += line(pos[par], top + par.length * lh + 10, pos[nd], top + nd.length * lh - 12, "v-grid-strong"); });
          nodes.forEach(nd => { const y = top + nd.length * lh; s += nd ? svgText(pos[nd], y + 2, nd.slice(-1), "v-lbl" + (nd.length === k ? " v-big" : ""), "middle") : circ(pos[nd], y, 5, "v-pt2"); });
          H = top + k * lh + 18;
        }
        const shown = t === "komb" ? [...new Set(seqs.map(sq => sq.slice().sort().join("")))] : seqs.map(sq => sq.join(""));
        const chips = shown.slice(0, 60).map(x => '<span class="v-chip">' + (t === "komb" ? "{" + x.split("").join(", ") + "}" : x) + "</span>").join("") + (shown.length > 60 ? ' <span class="muted">… és még ' + (shown.length - 60) + "</span>" : "");
        const formula = t === "perm" ? "P_{" + n + "}=" + n + "!=" + total : t === "var" ? "V_{" + n + "}^{" + k + "}=\\frac{" + n + "!}{(" + n + "-" + k + ")!}=" + total : t === "ivar" ? "V_{" + n + "}^{" + k + ",i}=" + n + "^{" + k + "}=" + total : "C_{" + n + "}^{" + k + "}=\\binom{" + n + "}{" + k + "}=\\frac{" + (fact(n) / fact(n - k)) + "}{" + k + "!}=" + total;
        return [svgWrap(s, 560, H, "A kiválasztás rekeszmodellje" + (H > 100 ? " és döntési fája" : "")) + '<div class="v-chips">' + chips + "</div>",
          K(formula) + ". Elemek: " + letters.join(", ") + "; " + (t === "perm" ? "mind az " + n + " elemet sorba rendezzük." : k + " elemet választunk" + (t === "komb" ? ", a sorrend nem számít." : rep ? ", egy elem többször is szerepelhet, a sorrend számít." : ", a sorrend számít.")) + (H > 100 ? " A fa minden levele egy lehetőség." : t !== "komb" ? " (A döntési fa 27 esetnél többnél nem fér el; a felsorolás alább látható.)" : " Kombinációnál az eseteket halmazként soroljuk fel.")];
      });
    }
  };

  /* ---- 1.7 gráfok: fokszámok, fokszámösszeg, Euler-vonal ---- */
  V["grafok"] = {
    title: "gráf pontokkal és élekkel: fokszámok, fokszámösszeg, összefüggőség – koppints két pontra, és az él megjelenik vagy eltűnik",
    note: "A fokszámok összege mindig az élek számának kétszerese, mert minden él két pont fokszámához ad 1-et; ezért a páratlan fokú pontok száma páros. Teljes gráfban n(n − 1)/2 él van (ez a kézfogások száma). Egy n pontú fa összefüggő és n − 1 élű.",
    legend: [["dot", "v-pt", "pont (a mellette álló szám a fokszáma)"], ["dot", "v-pt-odd", "páratlan fokú pont"], ["line", "v-curve", "él"]],
    mount(el) {
      let edges = new Set(), sel = -1, lastPreset = "", lastN = 0;
      const ek = (a, b) => Math.min(a, b) + "-" + Math.max(a, b);
      const preset = (p, n) => { edges = new Set(); sel = -1; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { if (p === "K" || (p === "C" && (j === i + 1 || (i === 0 && j === n - 1))) || (p === "P" && j === i + 1) || (p === "S" && i === 0)) edges.add(ek(i, j)); } };
      const ctl = mountWith(el, id => selectCtl(id, "p", "Kiinduló gráf", [["K", "teljes gráf (Kₙ)"], ["C", "kör (Cₙ)"], ["P", "út"], ["S", "csillag (fa)"], ["E", "üres gráf – rajzold meg te"]], "K") + slider(id + "-n", "pontok száma", 2, 8, 1, 5) + btns([["reset", "Visszaállítás"]]), (get, out) => {
        const p = get("p"), n = get("n"); out("n", String(n));
        if (p !== lastPreset || n !== lastN) { preset(p, n); lastPreset = p; lastN = n; }
        const cx = 280, cy = 190, R = 150, P = []; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + 2 * Math.PI * i / n; P.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
        const deg = new Array(n).fill(0); let s = "";
        edges.forEach(e => { const [a, b] = e.split("-").map(Number); deg[a]++; deg[b]++; s += line(P[a][0], P[a][1], P[b][0], P[b][1], "v-curve"); });
        P.forEach((q, i) => {
          const a = -Math.PI / 2 + 2 * Math.PI * i / n;
          s += circ(q[0], q[1], i === sel ? 12 : 9, i === sel ? "v-pt-sel" : deg[i] % 2 ? "v-pt-odd" : "v-pt") +
            svgText(q[0] + 30 * Math.cos(a), q[1] + 30 * Math.sin(a) + 6, String(deg[i]), "v-lbl v-big", "middle") +
            '<circle class="v-hit" data-v="' + i + '" role="button" aria-label="' + (i + 1) + '. pont" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="26"/>'; // a koppintási felület legfelül
        });
        // összefüggőség (izolált pontokat is beleszámítva)
        const adj = Array.from({ length: n }, () => []); edges.forEach(e => { const [a, b] = e.split("-").map(Number); adj[a].push(b); adj[b].push(a); });
        const seen = new Set([0]), st = [0]; while (st.length) { const v = st.pop(); adj[v].forEach(w => { if (!seen.has(w)) { seen.add(w); st.push(w); } }); }
        const conn = seen.size === n, m = edges.size, odd = deg.filter(d => d % 2).length, sum = deg.reduce((x, y) => x + y, 0);
        const nonIso = deg.map((d, i) => i).filter(i => deg[i] > 0); let connE = true;
        if (nonIso.length) { const sn = new Set([nonIso[0]]), st2 = [nonIso[0]]; while (st2.length) { const v = st2.pop(); adj[v].forEach(w => { if (!sn.has(w)) { sn.add(w); st2.push(w); } }); } connE = sn.size === nonIso.length; }
        const euler = !m ? "" : !connE ? " Az élek nem egy összefüggő részben vannak, ezért nincs Euler-vonal." : odd === 0 ? " Minden fokszám páros és az élek összefüggő részt alkotnak: van <strong>zárt Euler-vonal</strong> (minden élen pontosan egyszer végigmenő körséta)." : odd === 2 ? " Pontosan 2 páratlan fokú pont van: van <strong>nyitott Euler-vonal</strong>, amely ezekben kezdődik és végződik." : " " + odd + " páratlan fokú pont van: nincs Euler-vonal.";
        return [svgWrap(s, 560, 380, "Gráf a pontok fokszámaival"),
          "Pontok: " + n + ", élek: " + m + (m === n * (n - 1) / 2 ? " (teljes gráf: " + K("\\frac{n(n-1)}2=" + m) + ")" : "") + ". Fokszámok: " + deg.join(", ") + ". Fokszámösszeg: " + sum + " = 2 · " + m + " ✓. Páratlan fokú pontok: " + odd + " (mindig páros sok). " + (conn ? "A gráf összefüggő" + (m === n - 1 ? ", és n − 1 éle van: <strong>fa</strong>." : m > n - 1 ? ", van benne kör." : ".") : "A gráf nem összefüggő.") + euler + (sel >= 0 ? " Kijelölt pont: koppints egy másikra az él be- vagy kikapcsolásához." : "")];
      });
      el.addEventListener("click", e => {
        if (e.target.closest('[data-b="reset"]')) { lastPreset = ""; ctl.upd(); return; }
        const h = e.target.closest("[data-v]"); if (!h) return;
        const v = Number(h.dataset.v);
        if (sel < 0) sel = v; else if (sel === v) sel = -1; else { const kk = ek(sel, v); if (edges.has(kk)) edges.delete(kk); else edges.add(kk); sel = -1; }
        ctl.upd();
      });
    }
  };

  /* ---- 2.1 százalékszámítás: változás szorzóval ---- */
  V["arany-szazalek"] = {
    title: "két egymást követő százalékos változás: a szorzók összeszorzódnak, a százalékok nem adódnak össze",
    note: "Minden p%-os változás egy $1+\\frac p{100}$ szorzóval írható le, és a második változás már a megváltozott értékre vonatkozik. Ezért +20% és −20% után nem az eredeti érték marad: $1{,}2\\cdot0{,}8=0{,}96$, vagyis 4%-os csökkenés.",
    legend: [["box", "v-bar", "érték (az eredeti = 100)"]],
    mount(el) {
      mountWith(el, id => slider(id + "-p", "első változás (%)", -50, 100, 5, 20) + slider(id + "-q", "második változás (%)", -50, 100, 5, -20), (get, out) => {
        const p = get("p"), q = get("q"); out("p", (p > 0 ? "+" : "") + fmt(p) + "%"); out("q", (q > 0 ? "+" : "") + fmt(q) + "%");
        const m1 = 1 + p / 100, m2 = 1 + q / 100, v = [100, 100 * m1, 100 * m1 * m2];
        const ymax = Math.max(...v) * 1.4, b = box(0.4, 3.6, -ymax * 0.12, ymax, 560, 360);
        let s = axes2(b, 10, niceStep(ymax), [null, "érték"]);
        const names = ["eredeti", "1. változás után", "2. változás után"], bw = 92;
        v.forEach((val, i) => { const x = b.px(i + 1); s += rect(x - bw / 2, b.py(val), bw, b.py(0) - b.py(val), "v-bar", 3) + svgText(x, b.py(val) - 8, fmt(val), "v-lbl v-big", "middle") + svgText(x, b.py(0) + 24, names[i], "v-lbl", "middle"); });
        [[1, m1], [2, m2]].forEach(r => { const x1 = b.px(r[0]) + bw / 2 + 4, x2 = b.px(r[0] + 1) - bw / 2 - 4, y = b.py(Math.max(v[r[0] - 1], v[r[0]])) - 36; s += line(x1, y, x2, y, "v-acc") + arrowHead(x1, y, x2, y, "v-pt", 9) + svgText((x1 + x2) / 2, y - 8, "· " + fmt(r[1], 2), "v-lbl v-big", "middle"); });
        const tot = m1 * m2, ch = (tot - 1) * 100;
        return [svgWrap(s, 560, 360, "Az érték alakulása két százalékos változás után"),
          "Szorzók: " + fmt(m1, 2) + " és " + fmt(m2, 2) + "; együtt " + K(kn(m1, 2) + "\\cdot" + kn(m2, 2) + "=" + kn(tot, 4)) + ". A végső érték az eredeti " + fmt(tot * 100, 2) + "%-a, a változás <strong>" + (ch >= 0 ? "+" : "") + fmt(ch, 2) + "%</strong>" + (Math.abs(p + q - ch) > 1e-9 ? " – nem " + (p + q >= 0 ? "+" : "") + fmt(p + q) + "%, ahogy a százalékok összeadásából jönne." : ".")];
      });
    }
  };

  /* ---- 2.2 oszthatóság: osztólétra, osztók, lnko és lkkt ---- */
  const factorize = n => { const f = []; let m = n; for (let p = 2; p * p <= m; p++) while (m % p === 0) { f.push(p); m /= p; } if (m > 1) f.push(m); return f; };
  const expMap = f => f.reduce((o, p) => (o[p] = (o[p] || 0) + 1, o), {});
  const powTxt = (p, e) => e === 1 ? String(p) : p + "<sup>" + e + "</sup>";
  V["oszthatosag"] = {
    title: "prímtényezős felbontás osztólétrával, az osztók száma, valamint az lnko és az lkkt halmazábrán",
    note: "Az osztók száma a kitevőkből jön: ha $n=p^a\\cdot q^b\\cdot\\ldots$, akkor minden osztóban a $p$ kitevője $0,1,\\ldots,a$ lehet ($a+1$ lehetőség), így az osztók száma $(a+1)(b+1)\\cdots$. A halmazábrán a közös rész szorzata az lnko, az összes prímtényezőé az lkkt.",
    mount(el) {
      mountWith(el, id => selectCtl(id, "m", "Mit nézzünk?", [["f", "egy szám felbontása és osztói"], ["v", "két szám: lnko és lkkt"]], "f") + numIn(id + "-a", "a (2 – 100 000)", 2, 100000, 360) + numIn(id + "-b", "b (csak lnko/lkkt-nél)", 2, 100000, 18), get => {
        const mode = get("m"), a = clampInt(get("a"), 2, 100000, 360), bb = clampInt(get("b"), 2, 100000, 18);
        el.querySelector('input[id$="-b"]').closest("label").hidden = mode !== "v";
        if (mode === "f") {
          const fa = factorize(a), E = expMap(fa), ps = Object.keys(E).map(Number);
          let s = "", y = 30, cur = a;
          fa.forEach(p => { s += svgText(150, y, hu(cur), "v-lbl v-big", "end") + svgText(176, y, String(p), "v-lbl v-big") ; cur /= p; y += 30; });
          s += svgText(150, y, "1", "v-lbl v-big", "end") + line(162, 8, 162, y + 8, "v-curve");
          s += svgText(210, 30, "balra a szám,", "v-lbl") + svgText(210, 52, "jobbra a legkisebb", "v-lbl") + svgText(210, 74, "prímosztója", "v-lbl");
          const H = Math.max(y + 20, 90);
          const divs = []; for (let d = 1; d * d <= a; d++) if (a % d === 0) { divs.push(d); if (d * d !== a) divs.push(a / d); } divs.sort((x, z) => x - z);
          const cnt = ps.reduce((x, p) => x * (E[p] + 1), 1), even = divs.filter(d => d % 2 === 0).length;
          const chips = divs.slice(0, 80).map(d => '<span class="v-chip' + (d % 2 === 0 ? " v-chip-on" : "") + '">' + hu(d) + "</span>").join("") + (divs.length > 80 ? ' <span class="muted">… és még ' + (divs.length - 80) + "</span>" : "");
          return [svgWrap(s, 380, H, "A szám osztólétrája") + '<p class="small muted v-sub">Az osztók (kiemelve a párosak):</p><div class="v-chips">' + chips + "</div>",
            hu(a) + " = <strong>" + ps.map(p => powTxt(p, E[p])).join(" · ") + "</strong>" + (fa.length === 1 ? " (prímszám)" : "") + ". Az osztók száma: " + ps.map(p => "(" + E[p] + " + 1)").join(" · ") + " = <strong>" + cnt + "</strong>." + (E[2] ? " Páros osztó: amelyben a 2 kitevője legalább 1, ez " + E[2] + (ps.length > 1 ? " · " + ps.filter(p => p !== 2).map(p => "(" + E[p] + " + 1)").join(" · ") : "") + " = " + even + " darab." : " Páratlan szám, ezért minden osztója páratlan.")];
        }
        const A = expMap(factorize(a)), B = expMap(factorize(bb)), ps = [...new Set(Object.keys(A).concat(Object.keys(B)).map(Number))].sort((x, z) => x - z);
        const onlyA = [], both = [], onlyB = [];
        ps.forEach(p => { const ea = A[p] || 0, eb = B[p] || 0, mn = Math.min(ea, eb); for (let i = 0; i < mn; i++) both.push(p); for (let i = mn; i < ea; i++) onlyA.push(p); for (let i = mn; i < eb; i++) onlyB.push(p); });
        const g = both.reduce((x, p) => x * p, 1), l = g * onlyA.reduce((x, p) => x * p, 1) * onlyB.reduce((x, p) => x * p, 1);
        const wrap = (arr, x, y0) => { if (!arr.length) return svgText(x, y0, "–", "v-lbl v-big", "middle"); let s2 = ""; const rows = []; for (let i = 0; i < arr.length; i += 3) rows.push(arr.slice(i, i + 3).join(" · ")); rows.forEach((r, i) => { s2 += svgText(x, y0 + (i - (rows.length - 1) / 2) * 26, r, "v-lbl v-big", "middle"); }); return s2; };
        let s = '<ellipse class="v-venn" cx="215" cy="160" rx="150" ry="120"/><ellipse class="v-venn" cx="345" cy="160" rx="150" ry="120"/>';
        s += svgText(120, 30, "a = " + hu(a), "v-lbl v-big", "middle") + svgText(440, 30, "b = " + hu(bb), "v-lbl v-big", "middle");
        s += wrap(onlyA, 140, 166) + wrap(both, 280, 166) + wrap(onlyB, 420, 166) + svgText(280, 300, "közös rész: mindkét számban szerepel", "v-lbl", "middle");
        return [svgWrap(s, 560, 312, "A két szám prímtényezői halmazábrán"),
          hu(a) + " = " + factorize(a).join(" · ") + ", " + hu(bb) + " = " + factorize(bb).join(" · ") + ". <strong>lnko(" + hu(a) + "; " + hu(bb) + ") = " + (both.length ? both.join(" · ") + " = " : "") + hu(g) + "</strong> (a közös rész), <strong>lkkt = " + hu(l) + "</strong> (az összes tényező, a közöseket egyszer számolva). Ellenőrzés: lnko · lkkt = " + hu(g * l) + " = a · b." + (g === 1 ? " A két szám relatív prím." : "")];
      });
    }
  };

  /* ---- 2.3 számrendszerek: osztólétra és helyiérték-táblázat ---- */
  V["szamrendszerek"] = {
    title: "átváltás tízesből más alapú számrendszerbe maradékos osztással, és vissza a helyiértékekkel",
    note: "A maradékokat alulról felfelé olvassuk össze, mert az első maradék az egyesek (alap⁰) helyiértékére kerül. Visszafelé: minden számjegyet megszorzunk a helyiértékével (az alap megfelelő hatványával), és összeadjuk.",
    mount(el) {
      mountWith(el, id => numIn(id + "-n", "szám tízes számrendszerben (0 – 100 000)", 0, 100000, 2026) + selectCtl(id, "b", "alap", [["2", "2 (kettes)"], ["3", "3"], ["5", "5"], ["7", "7"], ["8", "8 (nyolcas)"], ["16", "16 (tizenhatos)"]], "7"), get => {
        const n = clampInt(get("n"), 0, 100000, 2026), base = Number(get("b")), dig = d => "0123456789ABCDEF"[d];
        const rows = []; let m = n; do { rows.push([m, m % base]); m = Math.floor(m / base); } while (m > 0);
        const digits = rows.map(r => r[1]).reverse(), str = digits.map(dig).join("");
        let t1 = '<table class="v-table v-ladder"><thead><tr><th>szám</th><th>: ' + base + " maradéka</th></tr></thead><tbody>" + rows.map((r, i) => "<tr><td>" + hu(r[0]) + '</td><td class="v-t">' + dig(r[1]) + (i === 0 ? " ← egyesek" : "") + "</td></tr>").join("") + "<tr><td>0</td><td>↑ olvasás alulról</td></tr></tbody></table>";
        const L = digits.length;
        let t2 = '<table class="v-table"><thead><tr><th>helyiérték</th>' + digits.map((d, i) => "<th>" + base + "<sup>" + (L - 1 - i) + "</sup> = " + hu(Math.pow(base, L - 1 - i)) + "</th>").join("") + "</tr></thead><tbody><tr><td>számjegy</td>" + digits.map(d => '<td class="v-t">' + dig(d) + "</td>").join("") + "</tr><tr><td>érték</td>" + digits.map((d, i) => "<td>" + hu(d * Math.pow(base, L - 1 - i)) + "</td>").join("") + "</tr></tbody></table>";
        return ['<div class="v-tables"><div class="tablewrap">' + t1 + '</div><div class="tablewrap">' + t2 + "</div></div>",
          hu(n) + " = <strong>" + str + "<sub>" + base + "</sub></strong>. Visszaváltva: " + digits.map((d, i) => dig(d) + " · " + base + "<sup>" + (L - 1 - i) + "</sup>").join(" + ") + " = " + digits.map((d, i) => hu(d * Math.pow(base, L - 1 - i))).join(" + ") + " = " + hu(n) + " ✓." + (base === 16 ? " (A = 10, B = 11, …, F = 15.)" : "")];
      });
    }
  };

  /* ---- 2.4 számhalmazok: halmazábra és számegyenes ---- */
  const NUMS = { n5: ["5", "N"], n0: ["0", "N"], z3: ["−3", "Z"], s9: ["√9 = 3", "N"], q34: ["0,75 = 3/4", "Q"], q13: ["1/3 = 0,333…", "Q"], q16: ["0,1666… = 1/6", "Q"], qn: ["−2,5", "Q"], r2: ["√2", "I"], pi: ["π", "I"], r23: ["√2 + √2 = 2√2", "I"], rr: ["√2 · √2 = 2", "N"] };
  V["szamhalmazok"] = [{
    title: "a számhalmazok egymásba ágyazódása: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ, az irracionális számok a valósak racionálison kívüli része",
    note: "Egy szám minden olyan halmaznak eleme, amelyik a „legkisebb” halmazát tartalmazza: a 3 természetes, de egyben egész, racionális és valós is. A szám alakja megtévesztő lehet: $\\sqrt9=3$ természetes szám, $\\sqrt2\\cdot\\sqrt2=2$ is az, pedig irracionális számokból kaptuk.",
    mount(el) {
      mountWith(el, id => selectCtl(id, "x", "Válassz számot", Object.keys(NUMS).map(k => [k, NUMS[k][0]]), "q13"), get => {
        const X = NUMS[get("x")], cls = X[1];
        const R = [10, 10, 540, 320], Q = [24, 44, 350, 270], Zr = [38, 80, 210, 150], Nr = [52, 116, 116, 100], I = [388, 44, 150, 270];
        const box2 = (r, c, t, on) => rect(r[0], r[1], r[2], r[3], c + (on ? " v-on" : ""), 14) + svgText(r[0] + 12, r[1] + 24, t, "v-lbl v-big");
        const inQ = cls !== "I", inZ = cls === "Z" || cls === "N", inN = cls === "N";
        let s = box2(R, "v-setR", "ℝ valós", true) + box2(Q, "v-set", "ℚ racionális", inQ) + box2(I, "v-set", "ℝ \\ ℚ", !inQ) + svgText(I[0] + 12, I[1] + 48, "= ℚ*", "v-lbl v-big") + svgText(I[0] + 12, I[1] + 72, "irracionális", "v-lbl v-big") + box2(Zr, "v-set", "ℤ egész", inZ) + box2(Nr, "v-set", "ℕ természetes", inN);
        const pos = { N: [110, 190], Z: [208, 200], Q: [300, 280], I: [463, 200] }[cls];
        s += circ(pos[0], pos[1], 8, "v-pt") + svgText(pos[0], pos[1] - 16, X[0], "v-lbl v-big", "middle");
        const sets = { N: "ℕ, ℤ, ℚ és ℝ", Z: "ℤ, ℚ és ℝ (de nem ℕ)", Q: "ℚ és ℝ (de nem egész)", I: "ℝ, de nem ℚ: irracionális" }[cls];
        const why = { N: "nemnegatív egész szám.", Z: "negatív egész szám.", Q: "felírható két egész hányadosaként (p/q, q ≠ 0); tizedes tört alakja véges vagy végtelen szakaszos.", I: "nem írható fel két egész hányadosaként; tizedes tört alakja végtelen, nem szakaszos." }[cls];
        return [svgWrap(s, 560, 340, "A számhalmazok halmazábrája a kiválasztott számmal"), "<strong>" + X[0] + "</strong> eleme: " + sets + ". Indoklás: " + why];
      });
    }
  }, {
    title: "abszolútérték a számegyenesen: |x − a| az x és az a távolsága",
    note: "$|x-a|\\le r$ azokat a számokat jelenti, amelyek legfeljebb $r$ távolságra vannak $a$-tól: ez az $[a-r;\\,a+r]$ zárt intervallum. Szigorú egyenlőtlenségnél a végpontok nem tartoznak hozzá (üres karika), „nagyobb” esetén a két szélső félegyenes a megoldás.",
    legend: [["line", "v-bd", "a megoldáshalmaz"], ["dot", "v-pt", "a végpont hozzátartozik"], ["dot", "v-pt2", "a végpont nem tartozik hozzá"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "r", "Feltétel", [["le", "|x − a| ≤ r"], ["lt", "|x − a| < r"], ["ge", "|x − a| ≥ r"], ["gt", "|x − a| > r"]], "le") + slider(id + "-a", "a (középpont)", -5, 5, 0.5, 3) + slider(id + "-d", "r (távolság)", 0.5, 4, 0.5, 2), (get, out) => {
        const rel = get("r"), a = get("a"), r = get("d"); out("a", fmt(a)); out("d", fmt(r));
        const b = box(-9.6, 9.6, 0, 1, 440, 130), y = 74, L = a - r, Rr = a + r, closed = rel === "le" || rel === "ge", inside = rel === "le" || rel === "lt";
        let s = line(0, y, 440, y, "v-axis") + arrowHead(0, y, 440, y, "v-pt-dark", 9) + svgText(436, y + 28, "x", "v-lbl v-axname", "end");
        for (let x = -9; x <= 9; x++) s += line(b.px(x), y - 6, b.px(x), y + 6, "v-axis") + (x % 3 === 0 && Math.abs(x) < 9 ? svgText(b.px(x), y + 28, fmt(x), "v-lbl", "middle") : "");
        if (inside) s += line(b.px(L), y, b.px(Rr), y, "v-bd"); else s += line(0, y, b.px(L), y, "v-bd") + line(b.px(Rr), y, 430, y, "v-bd");
        s += circ(b.px(L), y, 7, closed ? "v-pt" : "v-pt2") + circ(b.px(Rr), y, 7, closed ? "v-pt" : "v-pt2") + svgText(b.px(a), y - 40, "a = " + fmt(a), "v-lbl v-big", "middle") + line(b.px(a), y - 32, b.px(a), y - 4, "v-grid-strong");
        s += svgText(b.px(L), y - 14, fmt(L), "v-lbl v-big", "middle") + svgText(b.px(Rr), y - 14, fmt(Rr), "v-lbl v-big", "middle");
        const iv = inside ? (closed ? "[" + fmt(L) + "; " + fmt(Rr) + "]" : "]" + fmt(L) + "; " + fmt(Rr) + "[") : (closed ? "]−∞; " + fmt(L) + "] ∪ [" + fmt(Rr) + "; ∞[" : "]−∞; " + fmt(L) + "[ ∪ ]" + fmt(Rr) + "; ∞[");
        const sym = { le: "≤", lt: "<", ge: "≥", gt: ">" }[rel];
        return [svgWrap(s, 440, 130, "A megoldáshalmaz a számegyenesen"),
          "|x − " + (a < 0 ? "(" + fmt(a) + ")" : fmt(a)) + "| " + sym + " " + fmt(r) + ": x távolsága " + fmt(a) + "-tól " + (inside ? "legfeljebb" : "legalább") + " " + fmt(r) + (closed ? "" : " (az egyenlőség nem megengedett)") + ". Megoldás: <strong>" + iv + "</strong>."];
      });
    }
  }];

  /* ---- 2.5 hatvány és gyök: inverz kapcsolat ---- */
  V["hatvany-gyok"] = {
    title: "az x ↦ xⁿ és az x ↦ ⁿ√x egymás inverzei: grafikonjaik tükrösek az y = x egyenesre",
    note: "Páratlan $n$-re az $x^n$ az egész számegyenesen kölcsönösen egyértelmű, így $\\sqrt[n]{x}$ negatív számra is értelmezett ($\\sqrt[3]{-8}=-2$). Páros $n$-re csak az $x\\ge0$ részt lehet megfordítani, ezért páros gyök csak nemnegatív számból vonható, és az értéke is nemnegatív.",
    legend: [["line", "v-curve", "y = xⁿ"], ["line", "v-acc", "y = ⁿ√x"], ["line", "v-curve2", "y = x, illetve xⁿ nem invertálható része"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "n", "kitevő (n)", [["2", "n = 2"], ["3", "n = 3"], ["4", "n = 4"], ["5", "n = 5"]], "3") + slider(id + "-x", "x₀", -1.5, 1.5, 0.1, 1.2), (get, out) => {
        const n = Number(get("n")), even = n % 2 === 0; let x0 = get("x"); if (even && x0 < 0) x0 = -x0; out("x", fmt(x0, 1));
        const b = box(-3, 3, -3, 3, 460, 460), f = x => Math.pow(x, n), root = x => even ? (x >= 0 ? Math.pow(x, 1 / n) : NaN) : Math.sign(x) * Math.pow(Math.abs(x), 1 / n);
        let s = axes(b, 1) + curve(b, x => x, "v-curve2") + (even ? curve(b, f, "v-curve2", -3, 0) + curve(b, f, "v-curve", 0, 3) : curve(b, f, "v-curve")) + curve(b, root, "v-acc");
        const y0 = f(x0); if (Math.abs(y0) <= 3) s += seg(b, x0, y0, y0, x0, "v-grid-strong") + pt(b, x0, y0) + pt(b, y0, x0, "v-pt2");
        const sup = { 2: "²", 3: "³", 4: "⁴", 5: "⁵" }[n];
        return [svgWrap(s, 460, 460, "Az n-edik hatvány és az n-edik gyök grafikonja"),
          "(" + fmt(x0, 1) + ")" + sup + " = " + fmt(y0, 4) + ", és visszafelé " + K("\\sqrt[" + n + "]{" + kn(y0, 4) + "}\\approx" + kn(x0, 1)) + ": a pontpár az y = x egyenesre tükrös. " + (even ? "Páros kitevő: a negatív x-ekhez tartozó ág (szaggatott) nem fordítható meg, mert pl. (−" + fmt(Math.abs(x0) || 1, 1) + ")" + sup + " = " + fmt(x0 ? y0 : 1, 4) + " is ugyanazt adja." : "Páratlan kitevő: az inverz az egész számegyenesen értelmezett.") + " Törtkitevő: " + K("a^{\\frac1n}=\\sqrt[n]a") + "."];
      });
    }
  };

  /* ---- 2.7 algebrai kifejezések: nevezetes azonosságok területtel ---- */
  V["algebrai-kifejezesek"] = {
    title: "nevezetes azonosságok területmodellel: a téglalapok területe ugyanaz, akárhogy rakjuk össze őket",
    note: "Az $(a+b)^2$ négyzet négy részből áll: $a^2$, két darab $ab$ és $b^2$ – ezért $(a+b)^2=a^2+2ab+b^2$, és nem $a^2+b^2$. Az $a^2-b^2$ L alakú maradékát két téglalapra vágva és átrakva $(a+b)(a-b)$ méretű téglalapot kapunk.",
    mount(el) {
      mountWith(el, id => selectCtl(id, "t", "Azonosság", [["p", "(a + b)² = a² + 2ab + b²"], ["m", "(a − b)² = a² − 2ab + b²"], ["d", "a² − b² = (a + b)(a − b)"]], "p") + slider(id + "-a", "a", 1, 6, 0.5, 4) + slider(id + "-b", "b", 0.5, 5, 0.5, 1.5), (get, out) => {
        const t = get("t"), a = get("a"); let bb = get("b"); if (t !== "p" && bb >= a) bb = a - 0.5; out("a", fmt(a)); out("b", fmt(bb));
        let s = "", txt;
        if (t === "p") {
          const k = 300 / (a + bb), ox = 130, oy = 20, A = a * k, B = bb * k;
          s += rect(ox, oy + B, A, A, "v-cell-sel") + rect(ox + A, oy + B, B, A, "v-cell-par") + rect(ox, oy, A, B, "v-cell-par") + rect(ox + A, oy, B, B, "v-fill");
          s += svgText(ox + A / 2, oy + B + A / 2 + 6, "a²", "v-lbl v-big", "middle") + svgText(ox + A + B / 2, oy + B + A / 2 + 6, "ab", "v-lbl v-big", "middle") + svgText(ox + A / 2, oy + B / 2 + 6, "ab", "v-lbl v-big", "middle") + svgText(ox + A + B / 2, oy + B / 2 + 6, "b²", "v-lbl", "middle");
          s += svgText(ox + A / 2, oy + A + B + 24, "a", "v-lbl v-big", "middle") + svgText(ox + A + B / 2, oy + A + B + 24, "b", "v-lbl v-big", "middle") + svgText(ox - 12, oy + B + A / 2, "a", "v-lbl v-big", "end") + svgText(ox - 12, oy + B / 2 + 6, "b", "v-lbl v-big", "end");
          txt = "(" + fmt(a) + " + " + fmt(bb) + ")² = " + fmt((a + bb) * (a + bb)) + ", és a² + 2ab + b² = " + fmt(a * a) + " + " + fmt(2 * a * bb) + " + " + fmt(bb * bb) + " = <strong>" + fmt(a * a + 2 * a * bb + bb * bb) + "</strong> ✓. (a² + b² csak " + fmt(a * a + bb * bb) + " lenne.)";
        } else if (t === "m") {
          const k = 300 / a, ox = 130, oy = 20, A = a * k, B = bb * k;
          s += rect(ox, oy, A, A, "v-cellbox") + rect(ox, oy + B, A - B, A - B, "v-cell-sel") + rect(ox + A - B, oy, B, A, "v-cell-par") + rect(ox, oy, A, B, "v-cell-par") + rect(ox + A - B, oy, B, B, "v-fill");
          s += svgText(ox + (A - B) / 2, oy + B + (A - B) / 2 + 6, "(a − b)²", "v-lbl v-big", "middle") + svgText(ox + A - B / 2, oy + A / 2 + 30, "ab", "v-lbl v-big", "middle") + svgText(ox + (A - B) / 2, oy + B / 2 + 6, "ab", "v-lbl v-big", "middle") + svgText(ox + A - B / 2, oy + B / 2 + 6, "b²", "v-lbl", "middle");
          s += svgText(ox + A / 2, oy + A + 24, "a", "v-lbl v-big", "middle") + svgText(ox - 12, oy + A / 2, "a", "v-lbl v-big", "end");
          txt = "Az a² négyzetből levágunk két a · b-s sávot; a sarokban lévő b² négyzetet így kétszer vontuk le, ezért egyszer visszaadjuk. (" + fmt(a) + " − " + fmt(bb) + ")² = " + fmt((a - bb) * (a - bb)) + " = " + fmt(a * a) + " − " + fmt(2 * a * bb) + " + " + fmt(bb * bb) + " ✓.";
        } else {
          const k = 230 / a, oy = 20, A = a * k, B = bb * k, ox = 20, ox2 = 300;
          s += rect(ox, oy + B, A - B, A - B, "v-cell-sel") + rect(ox, oy, A - B, B, "v-cell-sel") + rect(ox + A - B, oy + B, B, A - B, "v-cell-par") + rect(ox + A - B, oy, B, B, "v-cellbox");
          s += svgText(ox + A - B / 2, oy + B / 2 + 6, "b²", "v-lbl v-dim", "middle") + svgText(ox + (A - B) / 2, oy + A / 2 + 6, "a(a − b)", "v-lbl", "middle") + svgText(ox + A / 2, oy + A + 24, "a² − b²", "v-lbl v-big", "middle");
          const W2 = (a + bb) * k * 0.9 > 250 ? 250 / (a + bb) : k * 0.9; // a jobb oldali téglalap méretaránya
          const R1 = a * W2, R2 = bb * W2, Hh = (a - bb) * W2;
          s += rect(ox2, oy + 30, R1, Hh, "v-cell-sel") + rect(ox2 + R1, oy + 30, R2, Hh, "v-cell-par") + svgText(ox2 + (R1 + R2) / 2, oy + 30 + Hh + 24, "a + b", "v-lbl v-big", "middle") + svgText(ox2 + R1 + R2 + 8, oy + 30 + Hh / 2 + 6, "a − b", "v-lbl v-big");
          s += line(ox + A + 10, oy + A / 2, ox2 - 10, oy + A / 2, "v-acc") + arrowHead(ox + A + 10, oy + A / 2, ox2 - 10, oy + A / 2, "v-pt", 9);
          txt = "Az a × a-s négyzetből kivágjuk a b × b-s sarkot. A maradék L két téglalapból áll (a × (a − b) és b × (a − b)); egymás mellé rakva (a + b) × (a − b)-s téglalapot adnak. Számpélda: " + fmt(a) + "² − " + fmt(bb) + "² = " + fmt(a * a - bb * bb) + " = " + fmt(a + bb) + " · " + fmt(a - bb) + " ✓.";
        }
        return [svgWrap(s, 560, t === "d" ? 300 : 360, "Nevezetes azonosság területmodellje"), txt];
      });
    }
  };

  /* ---- 2.8 egyenletmegoldás: ekvivalens és nem ekvivalens átalakítás ---- */
  const EQS = {
    tort: { t: "x²/(x − 1) = 1/(x − 1)", o: [x => x * x / (x - 1), x => 1 / (x - 1), "\\frac{x^2}{x-1}", "\\frac1{x-1}"], tr: [x => x * x, x => 1, "x^2", "1"], step: "mindkét oldalt (x − 1)-gyel szorozzuk", sols: [-1], bad: [1], lost: [], box: [-4, 4, -4, 5], why: "x = 1 nincs az értelmezési tartományban (0-val osztanánk), ezért hamis gyök." },
    gyok: { t: "√(x + 3) = x − 3", o: [x => x >= -3 ? Math.sqrt(x + 3) : NaN, x => x - 3, "\\sqrt{x+3}", "x-3"], tr: [x => x + 3, x => (x - 3) * (x - 3), "x+3", "(x-3)^2"], step: "mindkét oldalt négyzetre emeljük", sols: [6], bad: [1], lost: [], box: [-4, 9, -3, 11], why: "x = 1-nél a bal oldal √4 = 2, a jobb oldal −2: a négyzetre emelés után egyenlővé váltak, de eredetileg nem azok – hamis gyök." },
    oszt: { t: "x² = 3x", o: [x => x * x, x => 3 * x, "x^2", "3x"], tr: [x => x, x => 3, "x", "3"], step: "mindkét oldalt x-szel osztjuk", sols: [0, 3], bad: [], lost: [0], box: [-2, 5, -2, 11], why: "az x-szel való osztás csak x ≠ 0 esetén megengedett; az x = 0 gyök elveszett (gyökvesztés). Helyesen: x² − 3x = x(x − 3) = 0." }
  };
  V["egyenlet-alapok"] = {
    title: "a megoldások a két oldal grafikonjának metszéspontjai – nézd meg, mi történik egy nem ekvivalens átalakítás után",
    note: "Az ekvivalens átalakítás nem változtat a metszéspontokon. A négyzetre emelés vagy a változót tartalmazó kifejezéssel való szorzás új metszéspontot hozhat létre (hamis gyök, ezért kell ellenőrizni), a változót tartalmazó kifejezéssel való osztás pedig metszéspontot tüntethet el (gyökvesztés).",
    legend: [["line", "v-curve", "bal oldal"], ["line", "v-acc", "jobb oldal"], ["dot", "v-pt", "valódi megoldás"], ["dot", "v-pt2", "hamis vagy elveszett gyök"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "e", "Egyenlet", [["tort", EQS.tort.t], ["gyok", EQS.gyok.t], ["oszt", EQS.oszt.t]], "gyok") + selectCtl(id, "v", "Melyik alakot nézzük?", [["o", "az eredeti egyenletet"], ["t", "az átalakított egyenletet"]], "o"), get => {
        const E = EQS[get("e")], tr = get("v") === "t", F = tr ? E.tr : E.o;
        const b = box(E.box[0], E.box[1], E.box[2], E.box[3], 540, 400);
        let s = axes(b, 1) + curve(b, F[0], "v-curve") + curve(b, F[1], "v-acc");
        if (get("e") === "tort" && !tr) s += seg(b, 1, E.box[2], 1, E.box[3], "v-grid-strong");
        const yv = x => tr ? E.tr[0](x) : E.o[0](x);
        E.sols.forEach(x => { if (!(tr && E.lost.includes(x))) s += pt(b, x, yv(x)); });
        if (tr) E.bad.forEach(x => { s += pt(b, x, E.tr[0](x), "v-pt2", 7); });
        if (tr) E.lost.forEach(x => { s += pt(b, x, E.o[0](x), "v-pt2", 7); });
        const eq = K(F[2] + "=" + F[3]);
        const txt = tr ? eq + " (" + E.step + "). " + (E.bad.length ? "Új metszéspont: x = " + E.bad.join(", ") + " (üres karika) – " + E.why : "Az x = " + E.lost.join(", ") + " metszéspont eltűnt (üres karika): " + E.why) : eq + ". " + (E.sols.length > 1 ? "Metszéspontok: x = " + E.sols.join(" és x = ") + ". Ezek a valódi megoldások." : "Metszéspont: x = " + E.sols[0] + ". Ez az egyetlen valódi megoldás.");
        return [svgWrap(s, 540, 400, "Az egyenlet két oldalának grafikonja"), txt];
      });
    }
  };

  /* ---- 2.9 elsőfokú egyenletrendszer grafikusan ---- */
  V["linearis"] = {
    title: "kétismeretlenes egyenletrendszer: a megoldás a két egyenes metszéspontja",
    note: "Minden lineáris egyenlet egy egyenes. Ha a meredekségek különböznek, pontosan egy megoldás van; ha egyenlők, az egyenesek párhuzamosak (nincs megoldás) vagy egybeesnek (végtelen sok megoldás). Az alapbeállítás a lecke példája: $3x+2y=16$, $5x-4y=1$.",
    legend: [["line", "v-curve", "1. egyenlet"], ["line", "v-acc", "2. egyenlet"], ["dot", "v-pt", "megoldás (metszéspont)"]],
    mount(el) {
      mountWith(el, id => slider(id + "-m1", "1. egyenes meredeksége", -3, 3, 0.25, -1.5) + slider(id + "-b1", "1. egyenes tengelymetszete", -5, 9, 0.25, 8) + slider(id + "-m2", "2. egyenes meredeksége", -3, 3, 0.25, 1.25) + slider(id + "-b2", "2. egyenes tengelymetszete", -5, 9, 0.25, -0.25), (get, out) => {
        const m1 = get("m1"), b1 = get("b1"), m2 = get("m2"), b2 = get("b2"); out("m1", fmt(m1)); out("b1", fmt(b1)); out("m2", fmt(m2)); out("b2", fmt(b2));
        const b = box(-6, 8, -6, 10, 520, 520); let s = axes(b, 1) + curve(b, x => m1 * x + b1, "v-curve") + curve(b, x => m2 * x + b2, "v-acc");
        const eq = (m, c) => "y = " + (m === 0 ? "" : (m === 1 ? "" : m === -1 ? "−" : fmt(m)) + "x") + (c === 0 ? (m === 0 ? "0" : "") : (m === 0 ? fmt(c) : (c > 0 ? " + " : " − ") + fmt(Math.abs(c))));
        let txt = eq(m1, b1) + " és " + eq(m2, b2) + ". ";
        if (m1 === m2) txt += b1 === b2 ? "A két egyenes egybeesik: <strong>végtelen sok megoldás</strong>." : "A meredekségek egyenlők, a tengelymetszetek nem: párhuzamos egyenesek, <strong>nincs megoldás</strong>.";
        else { const x = (b2 - b1) / (m1 - m2), y = m1 * x + b1; if (x >= -6 && x <= 8 && y >= -6 && y <= 10) s += pt(b, x, y, "v-pt", 6); txt += "Metszéspont: x = " + fmt(x, 3) + ", y = " + fmt(y, 3) + " – ez az egyetlen megoldás. Behelyettesítve: " + fmt(m1) + " · " + fmt(x, 3) + " + " + fmt(b1) + " ≈ " + fmt(y, 3) + " ✓."; }
        return [svgWrap(s, 520, 520, "Két egyenes és a metszéspontjuk"), txt];
      });
    }
  };

  /* ---- 2.11 abszolútértékes egyenlet grafikusan ---- */
  V["magasabb-gyokos"] = {
    title: "|x − 1| + |x + 2| = c: az x távolsága 1-től és −2-től együtt – a grafikon három szakaszból áll",
    note: "Az abszolútértékek „töréspontjai” (x = −2 és x = 1) három intervallumra bontják a számegyenest; mindegyiken más képlet érvényes. A két pont között a távolságok összege állandó (3), ezért c = 3-nál végtelen sok, c < 3-nál nincs, c > 3-nál két megoldás van.",
    legend: [["line", "v-curve", "y = |x − 1| + |x + 2|"], ["line", "v-acc", "y = c"], ["dot", "v-pt", "megoldás"]],
    mount(el) {
      mountWith(el, id => slider(id + "-c", "c", 0, 9, 0.5, 5), (get, out) => {
        const c = get("c"); out("c", fmt(c));
        const f = x => Math.abs(x - 1) + Math.abs(x + 2), b = box(-6, 6, -1, 10, 540, 420);
        let s = axes(b, 1) + seg(b, -2, -1, -2, 10, "v-grid-strong") + seg(b, 1, -1, 1, 10, "v-grid-strong") + curve(b, f, "v-curve") + seg(b, -6, c, 6, c, "v-acc");
        let txt;
        if (c < 3) txt = "c = " + fmt(c) + " < 3: a grafikon legalacsonyabb értéke 3, ezért <strong>nincs megoldás</strong>.";
        else if (c === 3) { s += line(b.px(-2), b.py(3), b.px(1), b.py(3), "v-bd"); txt = "c = 3: a [−2; 1] intervallum <strong>minden pontja megoldás</strong> (két pont között a távolságok összege éppen a két pont távolsága)."; }
        else { const x1 = (-c - 1) / 2, x2 = (c - 1) / 2; s += pt(b, x1, c) + pt(b, x2, c); txt = "x < −2 esetén −2x − 1 = " + fmt(c) + ", x = <strong>" + fmt(x1) + "</strong>; x > 1 esetén 2x + 1 = " + fmt(c) + ", x = <strong>" + fmt(x2) + "</strong>; a [−2; 1] szakaszon a kifejezés értéke 3 ≠ " + fmt(c) + "."; }
        return [svgWrap(s, 540, 420, "Az abszolútértékes kifejezés grafikonja"), "Képletek: x < −2: −2x − 1; −2 ≤ x ≤ 1: 3; x > 1: 2x + 1. " + txt];
      });
    }
  };

  /* ---- 2.12 exponenciális és logaritmusos egyenlet ---- */
  V["exp-log-egyenletek"] = [{
    title: "aˣ = c megoldása az y = aˣ grafikon és az y = c egyenes metszéspontja: x = logₐ c",
    note: "Mivel $a^x$ szigorúan monoton (ha $a\\ne1$), minden pozitív $c$-hez pontosan egy megoldás tartozik, ez a logaritmus definíciója. Ha $c\\le0$, nincs megoldás, mert $a^x$ mindig pozitív.",
    legend: [["line", "v-curve", "y = aˣ"], ["line", "v-acc", "y = c"], ["dot", "v-pt", "megoldás"]],
    mount(el) {
      mountWith(el, id => slider(id + "-a", "a (alap)", 0.2, 4, 0.1, 2) + slider(id + "-c", "c", -2, 9, 0.5, 6), (get, out) => {
        const a = Math.round(get("a") * 10) / 10, c = get("c"); out("a", fmt(a, 1)); out("c", fmt(c));
        const b = box(-5, 5, -3, 10, 520, 440); let s = axes(b, 1) + curve(b, x => Math.pow(a, x), "v-curve") + seg(b, -5, c, 5, c, "v-acc"), txt;
        if (Math.abs(a - 1) < 0.05) txt = "a = 1 esetén 1ˣ = 1 minden x-re: " + (c === 1 ? "minden x megoldás." : "nincs megoldás.") + " Ezért nem lehet a logaritmus alapja 1.";
        else if (c <= 0) txt = "c = " + fmt(c) + " ≤ 0: " + fmt(a, 1) + "ˣ mindig pozitív, ezért <strong>nincs megoldás</strong>.";
        else { const x = Math.log(c) / Math.log(a); if (x >= -5 && x <= 5) s += seg(b, x, c, x, 0, "v-grid-strong") + pt(b, x, c) + pt(b, x, 0, "v-pt2", 4); txt = fmt(a, 1) + "<sup>x</sup> = " + fmt(c) + " ⇔ " + K("x=\\log_{" + kn(a, 1) + "}" + kn(c) + "=\\frac{\\lg " + kn(c) + "}{\\lg " + kn(a, 1) + "}\\approx" + kn(x, 3)) + ". Ellenőrzés: " + fmt(a, 1) + "<sup>" + fmt(x, 3) + "</sup> ≈ " + fmt(Math.pow(a, x), 3) + "."; }
        return [svgWrap(s, 520, 440, "Az exponenciális függvény és az y = c egyenes"), txt];
      });
    }
  }, {
    title: "exponenciális bomlás: a szén-14 mennyisége 5730 évenként a felére csökken",
    note: "A megmaradt hányad $\\left(\\frac12\\right)^{t/5730}$. Az egyenletet logaritmussal oldjuk meg: $t=5730\\cdot\\log_{\\frac12}\\frac p{100}$. Minden felezési idő után a mennyiség a felére csökken – nem ugyanannyival, hanem ugyanannyiszorosára.",
    legend: [["line", "v-curve", "megmaradt mennyiség (%)"], ["dot", "v-pt2", "felezési idők"], ["dot", "v-pt", "a beállított érték"]],
    mount(el) {
      mountWith(el, id => slider(id + "-p", "megmaradt mennyiség (%)", 1, 99, 1, 30), (get, out) => {
        const p = get("p"); out("p", p + "%");
        const T = 5730, t = T * Math.log(p / 100) / Math.log(0.5), b = box(-1500, 40000, -8, 108, 560, 340);
        let s = axes2(b, 5000, 20, ["t (év)", "%"]) + curve(b, x => x >= 0 ? 100 * Math.pow(0.5, x / T) : NaN, "v-curve", 0, 40000);
        [1, 2, 3, 4].forEach(k => { s += pt(b, k * T, 100 / Math.pow(2, k), "v-pt2", 4); });
        if (t <= 40000) s += seg(b, t, 0, t, p, "v-grid-strong") + seg(b, 0, p, t, p, "v-grid-strong") + pt(b, t, p);
        return [svgWrap(s, 560, 340, "A szén-14 bomlási görbéje"),
          "Amíg a mennyiség " + p + "%-ra csökken: " + K("\\left(\\tfrac12\\right)^{t/5730}=" + kn(p / 100) + "\\ \\Rightarrow\\ t=5730\\cdot\\frac{\\lg " + kn(p / 100) + "}{\\lg 0{,}5}\\approx" + kn(t, 0)) + " év. Az üres karikák: 5730 év után 50%, 11 460 év után 25%, 17 190 év után 12,5%."];
      });
    }
  }];

  /* ---- 2.14 egyenlőtlenségek: előjeltáblázat ---- */
  V["egyenlotlensegek"] = {
    title: "egyenlőtlenség előjeltáblázattal: a tényezők előjeléből a kifejezés előjele, a grafikonon a megoldás",
    note: "A zérushelyek (és a tört nevezőjének zérushelye) intervallumokra bontják a számegyenest; ezeken belül a kifejezés előjele nem változik. Törtnél a nevező zérushelye sosem tartozik a megoldáshoz, és – a szorzattal ellentétben – nem szorozhatunk a nevezővel, mert az előjele ismeretlen.",
    legend: [["line", "v-curve", "a kifejezés grafikonja"], ["line", "v-bd", "megoldáshalmaz az x tengelyen"], ["dot", "v-pt", "végpont hozzátartozik"], ["dot", "v-pt2", "végpont nem tartozik hozzá"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "t", "Kifejezés", [["s", "szorzat: a(x − x₁)(x − x₂)"], ["q", "tört: (x − x₁)/(x − x₂)"]], "s") + selectCtl(id, "r", "Reláció", [["lt", "< 0"], ["le", "≤ 0"], ["gt", "> 0"], ["ge", "≥ 0"]], "lt") + selectCtl(id, "a", "a előjele (szorzatnál)", [["1", "a = 1"], ["-1", "a = −1"]], "1") + slider(id + "-x1", "x₁", -4, 4, 0.5, 2) + slider(id + "-x2", "x₂", -4, 4, 0.5, 3), (get, out) => {
        const t = get("t"), rel = get("r"), a = t === "s" ? Number(get("a")) : 1, x1 = get("x1"), x2 = get("x2"); out("x1", fmt(x1)); out("x2", fmt(x2));
        el.querySelector('select[id$="-a"]').closest("label").hidden = t !== "s";
        const f = t === "s" ? x => a * (x - x1) * (x - x2) : x => Math.abs(x - x2) < 1e-12 ? NaN : (x - x1) / (x - x2);
        const ok = v => Number.isFinite(v) && (rel === "lt" ? v < 0 : rel === "le" ? v <= 1e-12 : rel === "gt" ? v > 0 : v >= -1e-12);
        const crit = [...new Set([x1, x2])].sort((p, q) => p - q);
        const samples = [crit[0] - 1]; crit.forEach((c, i) => samples.push(i < crit.length - 1 ? (c + crit[i + 1]) / 2 : c + 1));
        const segOk = samples.map(x => ok(f(x))), ptOk = crit.map(c => ok(f(c)));
        // intervallumok összefűzése
        const elems = []; segOk.forEach((v, i) => { elems.push({ v, seg: true, i }); if (i < crit.length) elems.push({ v: ptOk[i], seg: false, i }); });
        const parts = []; let cur = null;
        elems.forEach(e => { if (e.v) { if (!cur) cur = { start: e }; cur.end = e; } else if (cur) { parts.push(cur); cur = null; } });
        if (cur) parts.push(cur);
        const L = e => e.seg ? (e.i === 0 ? "]−∞" : "]" + fmt(crit[e.i - 1])) : "[" + fmt(crit[e.i]), Rr = e => e.seg ? (e.i === crit.length ? "∞[" : fmt(crit[e.i]) + "[") : fmt(crit[e.i]) + "]";
        const iv = parts.map(pp => (!pp.start.seg && pp.start === pp.end) ? "{" + fmt(crit[pp.start.i]) + "}" : L(pp.start) + "; " + Rr(pp.end)).join(" ∪ ");
        const b = box(-6, 6, -5, 5, 540, 380);
        let s = axes(b, 1) + (t === "q" ? seg(b, x2, -5, x2, 5, "v-grid-strong") : "") + curve(b, f, "v-curve");
        const ends = [-6].concat(crit).concat([6]);
        segOk.forEach((v, i) => { if (v) s += line(b.px(ends[i]), b.py(0), b.px(ends[i + 1]), b.py(0), "v-bd"); });
        crit.forEach((c, i) => { s += circ(b.px(c), b.py(0), 6, ptOk[i] ? "v-pt" : "v-pt2"); });
        // előjeltáblázat
        const sg = v => !Number.isFinite(v) ? "∄" : Math.abs(v) < 1e-12 ? "0" : v > 0 ? "+" : "−";
        const heads = [], cells = [[], [], []];
        samples.forEach((x, i) => { heads.push(i === 0 ? "x < " + fmt(crit[0]) : i === crit.length ? "x > " + fmt(crit[crit.length - 1]) : fmt(crit[i - 1]) + " < x < " + fmt(crit[i])); cells[0].push(sg(x - x1)); cells[1].push(sg(x - x2)); cells[2].push(sg(f(x))); if (i < crit.length) { heads.push("x = " + fmt(crit[i])); cells[0].push(sg(crit[i] - x1)); cells[1].push(sg(crit[i] - x2)); cells[2].push(sg(f(crit[i]))); } });
        const rowN = ["x − " + fmt(x1), "x − " + fmt(x2), t === "s" ? (a < 0 ? "−" : "") + "(x − x₁)(x − x₂)" : "tört"];
        const tbl = '<div class="tablewrap"><table class="v-table"><thead><tr><th></th>' + heads.map(h => "<th>" + h + "</th>").join("") + "</tr></thead><tbody>" + cells.map((r, i) => "<tr><td>" + rowN[i] + "</td>" + r.map(c => '<td class="' + (i === 2 ? (c === "+" ? "v-t" : c === "−" ? "v-f" : "") : "") + '">' + c + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
        const sym = { lt: "<", le: "≤", gt: ">", ge: "≥" }[rel], expr = t === "s" ? (a < 0 ? "−" : "") + "(x − " + fmt(x1) + ")(x − " + fmt(x2) + ")" : "(x − " + fmt(x1) + ") / (x − " + fmt(x2) + ")";
        return [svgWrap(s, 540, 380, "A kifejezés grafikonja és a megoldáshalmaz") + tbl, "<strong>" + expr + " " + sym + " 0</strong>. Megoldás: <strong>" + (iv || "nincs megoldás (∅)") + "</strong>." + (t === "q" ? " A nevező zérushelye (x = " + fmt(x2) + ") ki van zárva." : "")];
      });
    }
  };

  /* ---- 2.15 középértékek: félköres szerkesztés ---- */
  V["kozepertekek"] = {
    title: "a négy középérték egy félkörben: harmonikus ≤ mértani ≤ számtani ≤ négyzetes",
    note: "Az a + b átmérőjű félkörben a sugár a számtani közép, a merőleges szakasz (magasságtétel) a mértani közép, ennek vetülete a sugárra a harmonikus közép (befogótétel), a tetőpontból húzott szakasz pedig a négyzetes közép (Pitagorasz). A sorrend a képről leolvasható; egyenlőség csak a = b esetén van.",
    legend: [["line", "v-dash-ok", "H: harmonikus"], ["line", "v-acc", "G: mértani"], ["line", "v-curve", "A: számtani (sugár)"], ["line", "v-sin", "Q: négyzetes"]],
    mount(el) {
      mountWith(el, id => slider(id + "-a", "a", 0.5, 9, 0.5, 2) + slider(id + "-b", "b", 0.5, 9, 0.5, 8), (get, out) => {
        const a = get("a"), bb = get("b"); out("a", fmt(a)); out("b", fmt(bb));
        const R = (a + bb) / 2, G = Math.sqrt(a * bb), H = 2 * a * bb / (a + bb), Q = Math.sqrt((a * a + bb * bb) / 2);
        const k = 500 / (a + bb), ox = 30, base = 300, X = x => ox + x * k, Y = y => base - y * k;
        const O = [R, 0], P = [a, 0], Cc = [a, G], D = [R, R], Fp = [Cc[0] + (O[0] - Cc[0]) * H / R, Cc[1] + (O[1] - Cc[1]) * H / R];
        let s = '<path class="v-curve2" d="M' + X(0) + " " + Y(0) + " A " + (R * k) + " " + (R * k) + " 0 0 1 " + X(a + bb) + " " + Y(0) + '"/>' + line(X(0), Y(0), X(a + bb), Y(0), "v-axis");
        s += line(X(O[0]), Y(0), X(Cc[0]), Y(Cc[1]), "v-curve") + line(X(P[0]), Y(0), X(Cc[0]), Y(Cc[1]), "v-acc") + line(X(Cc[0]), Y(Cc[1]), X(Fp[0]), Y(Fp[1]), "v-dash-ok") + line(X(P[0]), Y(0), X(Fp[0]), Y(Fp[1]), "v-grid-strong") + line(X(O[0]), Y(0), X(D[0]), Y(D[1]), "v-grid-strong") + line(X(D[0]), Y(D[1]), X(P[0]), Y(0), "v-sin");
        const tag = (P1, P2, t2, dx, dy) => svgText((X(P1[0]) + X(P2[0])) / 2 + dx, (Y(P1[1]) + Y(P2[1])) / 2 + dy, t2, "v-lbl v-big", "middle");
        s += tag(P, Cc, "G", a < bb ? -14 : 14, 0) + tag(O, Cc, "A", 16, 4) + tag(Cc, Fp, "H", 0, -10) + tag(D, P, "Q", a < bb ? 14 : -14, 0);
        s += circ(X(P[0]), Y(0), 4, "v-pt") + circ(X(O[0]), Y(0), 4, "v-pt2") + svgText(X(a / 2), Y(0) + 24, "a = " + fmt(a), "v-lbl", "middle") + svgText(X(a + bb / 2), Y(0) + 24, "b = " + fmt(bb), "v-lbl", "middle") + svgText(X(O[0]), Y(0) + 44, "O", "v-lbl v-big", "middle");
        return [svgWrap(s, 560, 350, "Félkörös szerkesztés a négy középértékhez"),
          "H = " + K("\\frac{2ab}{a+b}") + " ≈ <strong>" + fmt(H, 3) + "</strong> ≤ G = " + K("\\sqrt{ab}") + " ≈ <strong>" + fmt(G, 3) + "</strong> ≤ A = " + K("\\frac{a+b}2") + " = <strong>" + fmt(R, 3) + "</strong> ≤ Q = " + K("\\sqrt{\\frac{a^2+b^2}2}") + " ≈ <strong>" + fmt(Q, 3) + "</strong>." + (a === bb ? " a = b: mind a négy egyenlő." : "")];
      });
    }
  };

  /* ---- 3.4 függvények jellemzése ---- */
  const FJ = {
    les: { t: "f(x) = x² − 2|x|, x ∈ [−3; 3]", f: x => x * x - 2 * Math.abs(x), d: [-3, 3], bx: [-3.5, 3.5, -2, 4], par: "páros: f(−x) = f(x), a grafikon tükrös az y tengelyre",
      p: "Zérushelyek: −2, 0, 2. Minimum: −1 (x = ±1-ben), helyi maximum: 0 (x = 0-ban), legnagyobb érték: 3 (x = ±3). Monotonitás: [−3; −1]-en csökken, [−1; 0]-n nő, [0; 1]-en csökken, [1; 3]-on nő. Értékkészlet: [−1; 3]." },
    odd: { t: "f(x) = x³ − x, x ∈ [−2; 2]", f: x => x * x * x - x, d: [-2, 2], bx: [-2.5, 2.5, -6.5, 6.5], par: "páratlan: f(−x) = −f(x), a grafikon tükrös az origóra",
      p: "Zérushelyek: −1, 0, 1. Helyi maximum x = −1/√3 ≈ −0,577-nél (értéke 2/(3√3) ≈ 0,385), helyi minimum x = 1/√3 ≈ 0,577-nél (≈ −0,385). Monotonitás: [−2; −1/√3]-on nő, [−1/√3; 1/√3]-on csökken, [1/√3; 2]-n nő. Értékkészlet: [−6; 6]." },
    sin: { t: "f(x) = sin x, x ∈ [−2π; 2π]", f: Math.sin, d: [-2 * Math.PI, 2 * Math.PI], bx: [-7, 7, -1.6, 1.6], par: "páratlan: sin(−x) = −sin x; periodikus, periódusa 2π",
      p: "Zérushelyek: kπ (k = −2, …, 2). Maximum 1 (x = π/2 + 2kπ), minimum −1 (x = −π/2 + 2kπ). [−π/2; π/2]-en nő, [π/2; 3π/2]-en csökken, és ez 2π-nként ismétlődik. Korlátos: −1 ≤ sin x ≤ 1." },
    neither: { t: "f(x) = x² + x, x ∈ [−3; 2]", f: x => x * x + x, d: [-3, 2], bx: [-3.5, 2.5, -1, 6.5], par: "se nem páros, se nem páratlan: pl. f(1) = 2, f(−1) = 0",
      p: "Zérushelyek: −1 és 0. Minimum: −0,25 (x = −0,5-nél). Monotonitás: [−3; −0,5]-en csökken, [−0,5; 2]-n nő. Értékkészlet: [−0,25; 6]." }
  };
  V["fuggveny-jellemzes"] = {
    title: "a grafikonról leolvasható tulajdonságok: zérushely, szélsőérték, monotonitás és paritás",
    note: "A növő szakaszok más színűek, mint a csökkenők; ahol a szín vált, ott szélsőérték van. A paritást az x₀ és −x₀ helyen vett értékek összevetése mutatja: párosnál egyenlők, páratlannál egymás ellentettjei.",
    legend: [["line", "v-acc", "szigorúan nő"], ["line", "v-sin", "szigorúan csökken"], ["dot", "v-pt", "f(x₀)"], ["dot", "v-pt2", "f(−x₀)"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "f", "Függvény", Object.keys(FJ).map(k => [k, FJ[k].t]), "les") + slider(id + "-x", "x₀ (a paritás vizsgálatához)", 0, 3, 0.1, 1.5), (get, out) => {
        const F = FJ[get("f")], x0 = Math.min(get("x"), F.d[1], -F.d[0]); out("x", fmt(x0, 1));
        const b = box(F.bx[0], F.bx[1], F.bx[2], F.bx[3], 540, 400), N = 600; let s = axes(b, 1), d = "", cls = null;
        const flush = () => { if (d) s += '<path class="' + cls + '" d="' + d + '"/>'; d = ""; };
        for (let i = 0; i <= N; i++) {
          const x = F.d[0] + (F.d[1] - F.d[0]) * i / N, y = F.f(x), dy = F.f(x + 1e-5) - F.f(x - 1e-5), c = dy >= 0 ? "v-acc" : "v-sin";
          if (c !== cls) { const keep = d ? "M" + b.px(x).toFixed(1) + " " + b.py(y).toFixed(1) : ""; if (d) d += "L" + b.px(x).toFixed(1) + " " + b.py(y).toFixed(1); flush(); cls = c; d = keep || "M" + b.px(x).toFixed(1) + " " + b.py(y).toFixed(1); }
          else d += "L" + b.px(x).toFixed(1) + " " + b.py(y).toFixed(1);
        }
        flush();
        const y1 = F.f(x0), y2 = F.f(-x0);
        s += seg(b, x0, 0, x0, y1, "v-grid-strong") + seg(b, -x0, 0, -x0, y2, "v-grid-strong") + pt(b, x0, y1) + pt(b, -x0, y2, "v-pt2", 6);
        return [svgWrap(s, 540, 400, "A függvény grafikonja a monotonitási szakaszokkal"),
          "<strong>" + F.t + "</strong>. " + F.p + " Paritás: " + F.par + ". Most f(" + fmt(x0, 1) + ") = " + fmt(y1, 3) + ", f(−" + fmt(x0, 1) + ") = " + fmt(y2, 3) + "."];
      });
    }
  };

  /* ---- 3D rajzoló: ortogonális vetítés, forgatható nézet, takart élek szaggatva ---- */
  // világ: x jobbra, y mélység (a nézőtől el), z felfelé; yaw: forgatás a z tengely körül, pitch: emelkedés
  function view3(yawDeg, pitchDeg, center, scale, origin) {
    const ya = yawDeg * Math.PI / 180, pi = pitchDeg * Math.PI / 180, cy = Math.cos(ya), sy = Math.sin(ya), cp = Math.cos(pi), sp = Math.sin(pi);
    const rot = p => { const x = p[0] - center[0], y = p[1] - center[1], z = p[2] - center[2]; return [x * cy + y * sy, -x * sy + y * cy, z]; };
    return {
      pt: p => { const r = rot(p); return [origin[0] + scale * r[0], origin[1] - scale * (r[2] * cp + r[1] * sp)]; },
      depth: p => rot(p)[1] * cp - rot(p)[2] * sp,                     // nagyobb = távolabb a nézőtől
      front: n => { const r = [n[0] * cy + n[1] * sy, -n[0] * sy + n[1] * cy, n[2]]; return r[1] * -cp + r[2] * sp > 1e-9; }
    };
  }
  const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm3 = a => { const l = Math.hypot(a[0], a[1], a[2]); return [a[0] / l, a[1] / l, a[2] / l]; };
  const add3 = (a, b, k) => [a[0] + b[0] * (k === undefined ? 1 : k), a[1] + b[1] * (k === undefined ? 1 : k), a[2] + b[2] * (k === undefined ? 1 : k)];
  const polyline = (pts, cls) => '<polyline class="' + cls + '" points="' + pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ") + '"/>';
  // konvex test: csúcsok, lapok (kifelé néző körüljárás nélkül is jó: a normálist a súlypont felé fordítjuk el), élek a lapokból
  function solid3(vw, verts, faces, hi) {
    const cen = [0, 1, 2].map(i => verts.reduce((s, v) => s + v[i], 0) / verts.length);
    const info = faces.map(f => {
      let n = norm3(cross3(sub3(verts[f[1]], verts[f[0]]), sub3(verts[f[2]], verts[f[0]])));
      const fc = [0, 1, 2].map(i => f.reduce((s, k) => s + verts[k][i], 0) / f.length);
      if (n[0] * (fc[0] - cen[0]) + n[1] * (fc[1] - cen[1]) + n[2] * (fc[2] - cen[2]) < 0) n = [-n[0], -n[1], -n[2]];
      return { f, n, vis: vw.front(n) };
    });
    const edges = new Map();
    info.forEach(fi => { fi.f.forEach((k, i) => { const l = fi.f[(i + 1) % fi.f.length], key = Math.min(k, l) + "-" + Math.max(k, l); const e = edges.get(key) || { a: k, b: l, vis: false }; if (fi.vis) e.vis = true; edges.set(key, e); }); });
    let s = "";
    info.filter(fi => fi.vis).forEach(fi => { const light = Math.max(0, Math.min(1, 0.5 + 0.5 * (fi.n[2] * 0.8 + fi.n[0] * -0.3 + fi.n[1] * -0.2))); s += '<polygon class="v-face" style="fill-opacity:' + (0.04 + 0.1 * (1 - light)).toFixed(3) + '" points="' + fi.f.map(k => vw.pt(verts[k]).map(x => x.toFixed(1)).join(",")).join(" ") + '"/>'; });
    edges.forEach(e => { if (!e.vis) { const P = vw.pt(verts[e.a]), Q = vw.pt(verts[e.b]); s += line(P[0], P[1], Q[0], Q[1], "v-curve2"); } });
    return { back: s, front: () => { let o = ""; edges.forEach(e => { if (e.vis) { const P = vw.pt(verts[e.a]), Q = vw.pt(verts[e.b]); o += line(P[0], P[1], Q[0], Q[1], "v-curve"); } }); return o; }, cen };
  }
  // derékszögjel a térben: az o csúcsnál az u és v irányú (egységnyi) élek között
  function right3(vw, o, u, v, k) { const A = add3(o, u, k), B = add3(add3(o, u, k), v, k), C = add3(o, v, k); return polyline([vw.pt(A), vw.pt(B), vw.pt(C)], "v-rt"); }
  // szögív a térben: az o csúcsnál az u és v egységvektorok által kifeszített síkban, a-tól b szögig
  function arc3(vw, o, u, v, r, ang) { const pts = []; for (let i = 0; i <= 14; i++) { const t = ang * i / 14; pts.push(vw.pt(add3(o, add3(add3([0, 0, 0], u, Math.cos(t) * r), v, Math.sin(t) * r)))); } return polyline(pts, "v-arc"); }
  // cím a csúcs mellett, a test középpontjától kifelé tolva
  function vlabel(vw, p, cen, name, d) { const P = vw.pt(p), C = vw.pt(cen); let dx = P[0] - C[0], dy = P[1] - C[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; return svgText(P[0] + dx * (d || 15), P[1] + dy * (d || 15) + 5, name, "v-lbl v-big", "middle"); }
  const vdot = (vw, p) => { const P = vw.pt(p); return '<circle class="v-vd" cx="' + P[0].toFixed(1) + '" cy="' + P[1].toFixed(1) + '" r="3.2"/>'; };
  const vseg = (vw, p, q, cls) => { const P = vw.pt(p), Q = vw.pt(q); return line(P[0], P[1], Q[0], Q[1], cls); };
  const vtext = (vw, p, dx, dy, t) => { const P = vw.pt(p); return svgText(P[0] + dx, P[1] + dy, t, "v-lbl v-big", "middle"); };

  /* ---- 4.1 térelemek: kocka és gúla ---- */
  V["terelemek"] = {
    title: "térbeli szög és távolság visszavezetése síkbeli derékszögű háromszögre – forgasd a testet",
    note: "Minden térbeli szöget egy derékszögű háromszögben számolunk ki: egyenes és sík szögénél az egyenes, a vetülete és a merőleges szakasz alkotja; két sík szögénél a metszésvonalra merőleges két szakasz. A kockánál a szög nem függ az élhossztól – csak a távolságok változnak. A kis négyzetes jel derékszöget, az ív a keresett szöget jelöli; a szaggatott vonalak a takart élek.",
    legend: [["line", "v-curve", "látható él"], ["line", "v-curve2", "takart él"], ["box", "v-tri", "a számoláshoz használt derékszögű háromszög"], ["line", "v-acc", "a vizsgált egyenesek"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "t", "Mit vizsgálunk?", [["td", "kocka: testátló és alaplap szöge"], ["ld", "kocka: lapátló és alaplap szöge"], ["kt", "kocka: az AB él és a CH lapátló szöge és távolsága"], ["tt", "kocka: két testátló szöge"], ["ge", "gúla: oldalél és alaplap szöge"], ["gl", "gúla: oldallap és alaplap szöge"]], "td") + slider(id + "-a", "a (élhossz / alapél, cm)", 2, 10, 1, 6) + slider(id + "-m", "m (a gúla magassága, cm)", 2, 12, 1, 4) + slider(id + "-yaw", "forgatás (°)", -80, 80, 5, -30) + slider(id + "-pit", "dőlésszög (°)", 5, 55, 5, 22), (get, out) => {
        const t = get("t"), a = get("a"), m = get("m"), yaw = get("yaw"), pit = get("pit"); out("a", String(a)); out("m", String(m)); out("yaw", yaw + "°"); out("pit", pit + "°");
        el.querySelector('input[id$="-m"]').closest("label").hidden = t[0] !== "g";
        let s = "", txt;
        if (t[0] !== "g") {
          // kocka: az egység-kocka csúcsai, A=origó; a rajz mérete független az élhossztól (a csak a számértékeket adja)
          const Vs = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] }, keys = Object.keys(Vs);
          const vw = view3(yaw, pit, [0.5, 0.5, 0.5], 172, [280, 192]);
          const idx = {}; keys.forEach((k, i) => { idx[k] = i; });
          const cube = solid3(vw, keys.map(k => Vs[k]), [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]);
          const poly3 = ks => '<polygon class="v-tri" points="' + ks.map(k => vw.pt(Vs[k]).map(x => x.toFixed(1)).join(",")).join(" ") + '"/>';
          const u = (p, q) => norm3(sub3(Vs[q], Vs[p]));
          s += cube.back;
          if (t === "td") s += poly3(["A", "C", "G"]); else if (t === "ld") s += poly3(["A", "B", "F"]); else if (t === "kt") s += poly3(["D", "C", "H"]); else s += poly3(["A", "C", "G", "E"]);
          s += cube.front();
          if (t === "td") { s += vseg(vw, Vs.A, Vs.G, "v-acc") + vseg(vw, Vs.A, Vs.C, "v-acc") + right3(vw, Vs.C, u("C", "A"), u("C", "G"), 0.1) + arc3(vw, Vs.A, u("A", "C"), u("A", "G"), 0.22, Math.atan(1 / Math.SQRT2)) + vtext(vw, add3(Vs.A, add3(u("A", "C"), u("A", "G"), 1), 0.2), 0, 4, "α");
            txt = "Az AG testátló vetülete az alaplapon az AC lapátló. Az ACG háromszög C-nél derékszögű: AC = a√2 ≈ " + fmt(a * Math.SQRT2) + " cm, CG = a = " + a + " cm, AG = a√3 ≈ " + fmt(a * Math.sqrt(3)) + " cm. " + K("\\mathrm{tg}\\,\\alpha=\\frac{a}{a\\sqrt2}=\\frac1{\\sqrt2}") + ", <strong>α ≈ 35,26°</strong>."; }
          else if (t === "ld") { s += vseg(vw, Vs.A, Vs.F, "v-acc") + vseg(vw, Vs.A, Vs.B, "v-acc") + right3(vw, Vs.B, u("B", "A"), u("B", "F"), 0.1) + arc3(vw, Vs.A, u("A", "B"), u("A", "F"), 0.25, Math.PI / 4) + vtext(vw, add3(Vs.A, add3(u("A", "B"), u("A", "F"), 1), 0.26), 0, 4, "α");
            txt = "Az AF lapátló vetülete az alaplapon az AB él; az ABF háromszög B-nél derékszögű és egyenlő szárú (" + a + " cm, " + a + " cm). Ezért <strong>α = 45°</strong>, AF = a√2 ≈ " + fmt(a * Math.SQRT2) + " cm."; }
          else if (t === "kt") { s += vseg(vw, Vs.A, Vs.B, "v-acc") + vseg(vw, Vs.C, Vs.H, "v-acc") + vseg(vw, Vs.B, Vs.C, "v-sin") + right3(vw, Vs.D, u("D", "C"), u("D", "H"), 0.1) + arc3(vw, Vs.C, u("C", "D"), u("C", "H"), 0.25, Math.PI / 4) + vtext(vw, add3(Vs.C, add3(u("C", "D"), u("C", "H"), 1), 0.26), 0, 4, "φ");
            txt = "AB ∥ DC, ezért AB és CH szöge megegyezik DC és CH szögével. A DCH háromszög D-nél derékszögű, egyenlő szárú: <strong>a szög 45°</strong>. A BC él merőleges AB-re és a CDHG lapra (így CH-ra is), ezért ez a közös merőleges: a távolság <strong>BC = " + a + " cm</strong>."; }
          else { s += vseg(vw, Vs.A, Vs.G, "v-acc") + vseg(vw, Vs.C, Vs.E, "v-acc");
            const X = [0.5, 0.5, 0.5]; s += vdot(vw, X) + vtext(vw, X, 16, -8, "O");
            txt = "Az AG és CE testátló az ACGE téglalap (" + a + " × " + fmt(a * Math.SQRT2) + ") átlói; felezik egymást, így a metszéspontjukból a felük " + K("\\frac{a\\sqrt3}2") + " ≈ " + fmt(a * Math.sqrt(3) / 2) + " cm. Koszinusztétel az " + a + " cm-es oldallal: " + K("\\cos\\varphi=\\frac13") + ", <strong>φ ≈ 70,53°</strong> (a másik szög 109,47°)."; }
          keys.forEach(k => { s += vdot(vw, Vs[k]) + vlabel(vw, Vs[k], cube.cen, k); });
        } else {
          // gúla: négyzet alapú, a rajz a magassághoz igazodik (az arány m/a), de a testet a keretben tartjuk
          const h = m / a, sc = Math.min(235, 285 / (h + 0.95)), Ps = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], M: [0.5, 0.5, h], T: [0.5, 0.5, 0], F: [1, 0.5, 0] }, keys = ["A", "B", "C", "D", "M"];
          const vw = view3(yaw, pit, [0.5, 0.5, h / 2], sc, [280, 190]);
          const pyr = solid3(vw, keys.map(k => Ps[k]), [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]]);
          const poly3 = ks => '<polygon class="v-tri" points="' + ks.map(k => vw.pt(Ps[k]).map(x => x.toFixed(1)).join(",")).join(" ") + '"/>';
          const u = (p, q) => norm3(sub3(Ps[q], Ps[p]));
          s += pyr.back + poly3(t === "ge" ? ["T", "C", "M"] : ["T", "F", "M"]);
          s += vseg(vw, Ps.M, Ps.T, "v-curve2") + vseg(vw, Ps.T, t === "ge" ? Ps.C : Ps.F, "v-curve2");
          s += pyr.front();
          s += right3(vw, Ps.T, u("T", t === "ge" ? "C" : "F"), [0, 0, 1], 0.1);
          if (t === "ge") { s += vseg(vw, Ps.M, Ps.C, "v-acc") + vseg(vw, Ps.T, Ps.C, "v-acc") + arc3(vw, Ps.C, u("C", "T"), u("C", "M"), 0.2, Math.atan(h / (Math.SQRT2 / 2))) + vtext(vw, add3(Ps.C, add3(u("C", "T"), u("C", "M"), 1), 0.2), 0, 4, "α");
            const half = a * Math.SQRT2 / 2, ang = Math.atan(m / half) * 180 / Math.PI; txt = "Az MC oldalél vetülete a TC fél átló (" + K("\\frac{a\\sqrt2}2") + " ≈ " + fmt(half) + " cm); az MTC háromszög T-nél derékszögű, MT = m = " + m + " cm. " + K("\\mathrm{tg}\\,\\alpha=\\frac{m}{a\\sqrt2/2}") + ", <strong>α ≈ " + fmt(ang, 2) + "°</strong>. Oldalél: " + fmt(Math.hypot(half, m)) + " cm."; }
          else { s += vseg(vw, Ps.M, Ps.F, "v-acc") + vseg(vw, Ps.T, Ps.F, "v-acc") + right3(vw, Ps.F, u("F", "T"), u("F", "C"), 0.1) + arc3(vw, Ps.F, u("F", "T"), u("F", "M"), 0.2, Math.atan(h / 0.5)) + vtext(vw, add3(Ps.F, add3(u("F", "T"), u("F", "M"), 1), 0.2), 0, 4, "β") + vdot(vw, Ps.F);
            const ang = Math.atan(m / (a / 2)) * 180 / Math.PI; txt = "Az oldallap és az alaplap metszésvonala a BC él. Rá merőleges az alaplapon TF (F a BC felezőpontja, TF = a/2 = " + fmt(a / 2) + " cm), az oldallapon MF (az oldallap magassága, " + fmt(Math.hypot(a / 2, m)) + " cm). " + K("\\mathrm{tg}\\,\\beta=\\frac{m}{a/2}") + ", <strong>β ≈ " + fmt(ang, 2) + "°</strong>."; }
          keys.forEach(k => { s += vdot(vw, Ps[k]) + vlabel(vw, Ps[k], pyr.cen, k); });
          s += vdot(vw, Ps.T) + vtext(vw, Ps.T, -2, 20, "T"); if (t === "gl") s += vtext(vw, Ps.F, 16, 14, "F");
        }
        return [svgWrap(s, 560, 380, "Térbeli test a vizsgált szöggel"), txt];
      });
    }
  };

  /* ---- 4.3 egybevágósági transzformációk ---- */
  V["egybevagosag"] = {
    title: "egybevágósági transzformációk a koordináta-rendszerben: a kép ugyanakkora, csak a helyzete (és esetleg a körüljárása) más",
    note: "A pont és a képe közötti kapcsolatot a szaggatott vonalak mutatják: tengelyes tükrözésnél merőlegesek a tengelyre, és a tengely felezi őket; középpontos tükrözésnél a középpont felezi őket. A tengelyes tükrözés megfordítja a körüljárást (A → B → C iránya), az eltolás és a forgatás nem.",
    legend: [["box", "v-poly", "eredeti ABC háromszög"], ["box", "v-img", "a kép: A′B′C′"], ["line", "v-grid-strong", "pont és képe"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "t", "Transzformáció", [["tx", "tükrözés az x tengelyre"], ["ty", "tükrözés az y tengelyre"], ["tyx", "tükrözés az y = x egyenesre"], ["k", "középpontos tükrözés a K(p; q) pontra"], ["e", "eltolás a v(p; q) vektorral"], ["f", "forgatás az origó körül α szöggel"]], "k") + slider(id + "-p", "p", -4, 4, 1, 3) + slider(id + "-q", "q", -4, 4, 1, 0) + slider(id + "-al", "α (fok, pozitív irány)", -180, 180, 15, 90), (get, out) => {
        const t = get("t"), p = get("p"), q = get("q"), al = get("al"); out("p", String(p)); out("q", String(q)); out("al", al + "°");
        el.querySelector('input[id$="-p"]').closest("label").hidden = !(t === "k" || t === "e");
        el.querySelector('input[id$="-q"]').closest("label").hidden = !(t === "k" || t === "e");
        el.querySelector('input[id$="-al"]').closest("label").hidden = t !== "f";
        const T = [[1, 1], [4, 1], [2, 3]], r = al * Math.PI / 180;
        const map = { tx: v => [v[0], -v[1]], ty: v => [-v[0], v[1]], tyx: v => [v[1], v[0]], k: v => [2 * p - v[0], 2 * q - v[1]], e: v => [v[0] + p, v[1] + q], f: v => [v[0] * Math.cos(r) - v[1] * Math.sin(r), v[0] * Math.sin(r) + v[1] * Math.cos(r)] }[t];
        const I = T.map(map), b = box(-8, 8, -7, 7, 520, 455);
        const P = arr => arr.map(v => [b.px(v[0]), b.py(v[1])]);
        let s = axes(b, 1);
        if (t === "tyx") s += curve(b, x => x, "v-acc"); if (t === "k") s += pt(b, p, q, "v-pt", 6) + lbl(b, p + 0.2, q - 0.6, "K");
        if (t === "e") s += seg(b, 0, 0, p, q, "v-acc") + (p || q ? arrowHead(b.px(0), b.py(0), b.px(p), b.py(q), "v-pt", 10) : "");
        T.forEach((v, i) => { s += seg(b, v[0], v[1], I[i][0], I[i][1], "v-grid-strong"); });
        s += poly(P(T), "v-poly") + poly(P(I), "v-img");
        ["A", "B", "C"].forEach((n, i) => { s += lbl(b, T[i][0] + 0.15, T[i][1] + 0.3, n, "v-lbl v-big") + lbl(b, I[i][0] + 0.15, I[i][1] + 0.3, n + "′", "v-lbl v-big"); });
        const area = Q => (Q[1][0] - Q[0][0]) * (Q[2][1] - Q[0][1]) - (Q[2][0] - Q[0][0]) * (Q[1][1] - Q[0][1]);
        const keep = area(T) * area(I) > 0, c = v => "(" + fmt(v[0], 2) + "; " + fmt(v[1], 2) + ")";
        const rule = { tx: "(x; y) ↦ (x; −y)", ty: "(x; y) ↦ (−x; y)", tyx: "(x; y) ↦ (y; x)", k: "(x; y) ↦ (2p − x; 2q − y) = (" + 2 * p + " − x; " + 2 * q + " − y)", e: "(x; y) ↦ (x + p; y + q)", f: "(x; y) ↦ (x cos α − y sin α; x sin α + y cos α)" }[t];
        const AB = Math.hypot(T[1][0] - T[0][0], T[1][1] - T[0][1]), AB2 = Math.hypot(I[1][0] - I[0][0], I[1][1] - I[0][1]);
        return [svgWrap(s, 520, 455, "A háromszög és a képe"), "Szabály: <strong>" + rule + "</strong>. A′" + c(I[0]) + ", B′" + c(I[1]) + ", C′" + c(I[2]) + ". AB = " + fmt(AB) + " = A′B′ = " + fmt(AB2) + " (távolságtartás). A körüljárás " + (keep ? "<strong>megmarad</strong>." : "<strong>megfordul</strong>.")];
      });
    }
  };

  /* ---- 4.5 háromszögek nevezetes vonalai ---- */
  V["haromszogek"] = {
    title: "a háromszög nevezetes vonalai egy pontban metszik egymást – mozgasd a C csúcsot",
    note: "A súlypont a súlyvonalakat 2 : 1 arányban osztja (a csúcs felől). A körülírt kör középpontja az oldalfelező merőlegesek, a beírt köré a szögfelezők metszéspontja. Derékszögű háromszögben a körülírt kör középpontja az átfogó felezőpontja (Thalész), a magasságpont pedig a derékszögű csúcs.",
    legend: [["box", "v-poly", "az ABC háromszög"], ["line", "v-acc", "a kiválasztott nevezetes vonalak"], ["dot", "v-pt", "a metszéspont"], ["line", "v-curve2", "kör vagy oldalegyenes meghosszabbítása"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "t", "Nevezetes vonalak", [["s", "súlyvonalak → súlypont (S)"], ["m", "magasságvonalak → magasságpont (M)"], ["f", "oldalfelező merőlegesek → körülírt kör (K)"], ["b", "szögfelezők → beírt kör (O)"]], "s") + slider(id + "-x", "C első koordinátája", -5, 5, 0.5, 1) + slider(id + "-y", "C második koordinátája", 1, 7, 0.5, 4), (get, out) => {
        const t = get("t"), cx = get("x"), cy = get("y"); out("x", fmt(cx)); out("y", fmt(cy));
        const A = [-4, -2], B = [4, -2], Cc = [cx, cy], b = box(-8, 8, -7, 9, 480, 480);
        const d = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]), mid = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
        const a = d(B, Cc), bl = d(A, Cc), c = d(A, B), T = Math.abs((B[0] - A[0]) * (Cc[1] - A[1]) - (Cc[0] - A[0]) * (B[1] - A[1])) / 2;
        const ang = (P, Q, R) => Math.acos(((Q[0] - P[0]) * (R[0] - P[0]) + (Q[1] - P[1]) * (R[1] - P[1])) / d(P, Q) / d(P, R)) * 180 / Math.PI;
        const gC = ang(Cc, A, B);
        const S2 = (P, Q) => seg(b, P[0], P[1], Q[0], Q[1], "v-acc");
        const foot = (P, Q, R) => { const vx = R[0] - Q[0], vy = R[1] - Q[1], tt = ((P[0] - Q[0]) * vx + (P[1] - Q[1]) * vy) / (vx * vx + vy * vy); return [Q[0] + tt * vx, Q[1] + tt * vy, tt]; };
        let s = axes(b, 1, false, null) + poly([A, B, Cc].map(v => [b.px(v[0]), b.py(v[1])]), "v-poly"), txt = "", X;
        if (t === "s") { const Fa = mid(B, Cc), Fb = mid(A, Cc), Fc = mid(A, B); X = [(A[0] + B[0] + cx) / 3, (A[1] + B[1] + cy) / 3]; s += S2(A, Fa) + S2(B, Fb) + S2(Cc, Fc); [Fa, Fb, Fc].forEach(F => { s += pt(b, F[0], F[1], "v-pt2", 4); }); txt = "S(" + fmt(X[0], 2) + "; " + fmt(X[1], 2) + ") – a csúcsok koordinátáinak átlaga. CS = " + fmt(d(Cc, X), 2) + ", SF<sub>c</sub> = " + fmt(d(X, Fc), 2) + ": az arány 2 : 1."; }
        else if (t === "m") {
          const fs = [foot(A, B, Cc), foot(B, A, Cc), foot(Cc, A, B)];
          [[A, B, Cc, fs[0]], [B, A, Cc, fs[1]], [Cc, A, B, fs[2]]].forEach(r => { s += S2(r[0], r[3]); if (r[3][2] < 0 || r[3][2] > 1) s += seg(b, r[1][0], r[1][1], r[3][0], r[3][1], "v-curve2"); });
          // a magasságpont: az A-ból és a C-ből induló magasságvonal metszéspontja
          const m1 = [B[0] - Cc[0], B[1] - Cc[1]], m3 = [B[0] - A[0], B[1] - A[1]]; // normálvektorok
          const c1 = m1[0] * A[0] + m1[1] * A[1], c3 = m3[0] * Cc[0] + m3[1] * Cc[1], det = m1[0] * m3[1] - m1[1] * m3[0];
          X = [(c1 * m3[1] - m1[1] * c3) / det, (m1[0] * c3 - c1 * m3[0]) / det];
          txt = "M(" + fmt(X[0], 2) + "; " + fmt(X[1], 2) + "). " + (Math.abs(gC - 90) < 0.5 ? "A C-nél derékszög van: a magasságpont maga a C csúcs." : gC > 90.5 || ang(A, B, Cc) > 90.5 || ang(B, A, Cc) > 90.5 ? "Tompaszögű háromszög: a magasságpont a háromszögön kívül van, a magasságok talppontja egy oldal meghosszabbítására esik (szaggatott)." : "Hegyesszögű háromszög: a magasságpont a háromszög belsejében van.");
        } else if (t === "f") {
          const F1 = mid(A, B), F2 = mid(B, Cc), F3 = mid(A, Cc);
          const D2 = 2 * (A[0] * (B[1] - cy) + B[0] * (cy - A[1]) + cx * (A[1] - B[1]));
          X = [((A[0] ** 2 + A[1] ** 2) * (B[1] - cy) + (B[0] ** 2 + B[1] ** 2) * (cy - A[1]) + (cx * cx + cy * cy) * (A[1] - B[1])) / D2, ((A[0] ** 2 + A[1] ** 2) * (cx - B[0]) + (B[0] ** 2 + B[1] ** 2) * (A[0] - cx) + (cx * cx + cy * cy) * (B[0] - A[0])) / D2];
          const R = d(X, A);
          s += '<circle class="v-curve2" cx="' + b.px(X[0]).toFixed(1) + '" cy="' + b.py(X[1]).toFixed(1) + '" r="' + (R * (b.px(1) - b.px(0))).toFixed(1) + '"/>';
          [F1, F2, F3].forEach(F => { s += S2(F, X) + pt(b, F[0], F[1], "v-pt2", 4); });
          txt = "K(" + fmt(X[0], 2) + "; " + fmt(X[1], 2) + "), R = " + fmt(R, 2) + " (KA = KB = KC). " + (Math.abs(gC - 90) < 0.5 ? "C-nél derékszög: K az AB átfogó felezőpontja (Thalész-tétel)." : gC > 90.5 || ang(A, B, Cc) > 90.5 || ang(B, A, Cc) > 90.5 ? "Tompaszögű háromszög: K a háromszögön kívül van." : "Hegyesszögű háromszög: K a háromszög belsejében van.");
        } else {
          const p2 = a + bl + c; X = [(a * A[0] + bl * B[0] + c * cx) / p2, (a * A[1] + bl * B[1] + c * cy) / p2];
          const r = T / (p2 / 2);
          s += '<circle class="v-curve2" cx="' + b.px(X[0]).toFixed(1) + '" cy="' + b.py(X[1]).toFixed(1) + '" r="' + (r * (b.px(1) - b.px(0))).toFixed(1) + '"/>';
          const DA = [(bl * B[0] + c * cx) / (bl + c), (bl * B[1] + c * cy) / (bl + c)], DB = [(a * A[0] + c * cx) / (a + c), (a * A[1] + c * cy) / (a + c)], DC = [(a * A[0] + bl * B[0]) / (a + bl), (a * A[1] + bl * B[1]) / (a + bl)];
          s += S2(A, DA) + S2(B, DB) + S2(Cc, DC);
          txt = "O(" + fmt(X[0], 2) + "; " + fmt(X[1], 2) + "), a beírt kör sugara " + K("r=\\frac Ts") + " = " + fmt(T, 2) + " / " + fmt(p2 / 2, 2) + " ≈ " + fmt(r, 2) + ". A szögfelezők a szemközti oldalt a szomszédos oldalak arányában osztják.";
        }
        s += pt(b, X[0], X[1], "v-pt", 6);
        [["A", A, -0.6, -0.7], ["B", B, 0.2, -0.7], ["C", Cc, 0.2, 0.35]].forEach(q => { s += lbl(b, q[1][0] + q[2], q[1][1] + q[3], q[0]); });
        return [svgWrap(s, 480, 480, "Háromszög a nevezetes vonalaival"), "Oldalak: a = " + fmt(a, 2) + ", b = " + fmt(bl, 2) + ", c = " + fmt(c, 2) + "; γ ≈ " + fmt(gC, 1) + "°. " + txt];
      });
    }
  };

  /* ---- 4.6 sokszögek: háromszögekre bontás és átlók ---- */
  V["negyszog-sokszog"] = {
    title: "konvex sokszög: egy csúcsból húzott átlók n − 2 háromszögre bontják; az összes átló száma n(n − 3)/2",
    note: "Minden háromszög szögösszege 180°, és a háromszögek szögei együtt pontosan kiadják a sokszög belső szögeit – ezért a belső szögek összege $(n-2)\\cdot180^\\circ$. Az átlóknál egy csúcsból $n-3$ átló indul (önmagához és a két szomszédjához nem), és minden átlót két végpontjánál számolnánk.",
    legend: [["box", "v-fill", "háromszögek"], ["line", "v-acc", "átlók"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "v", "Nézet", [["h", "háromszögekre bontás egy csúcsból"], ["a", "az összes átló"]], "h") + slider(id + "-n", "n (oldalak száma)", 3, 12, 1, 6), (get, out) => {
        const n = get("n"), v = get("v"); out("n", String(n));
        const cx = 280, cy = 200, R = 170, P = []; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 - Math.PI / n + 2 * Math.PI * i / n; P.push([cx + R * Math.cos(a), cy - R * Math.sin(a)]); }
        let s = "";
        if (v === "h") for (let i = 1; i < n - 1; i++) s += poly([P[0], P[i], P[i + 1]], i % 2 ? "v-fill" : "v-cell-par");
        s += poly(P, "v-polyline");
        if (v === "h") for (let i = 2; i < n - 1; i++) s += line(P[0][0], P[0][1], P[i][0], P[i][1], "v-acc");
        else for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) s += line(P[i][0], P[i][1], P[j][0], P[j][1], "v-acc");
        P.forEach((q, i) => { s += circ(q[0], q[1], 4, "v-pt"); });
        const ins = (n - 2) * 180 / n;
        return [svgWrap(s, 560, 390, "Szabályos sokszög átlókkal"),
          "n = " + n + ": belső szögek összege " + K("(n-2)\\cdot180^\\circ=" + (n - 2) * 180 + "^\\circ") + " (" + (n - 2) + " háromszög); szabályos sokszögben egy belső szög " + fmt(ins, 2) + "°, egy külső szög " + fmt(360 / n, 2) + "°. Átlók: egy csúcsból " + (n - 3) + ", összesen " + K("\\frac{n(n-3)}2=" + n * (n - 3) / 2) + "."];
      });
    }
  };

  /* ---- 4.8 vektorok: műveletek és skaláris szorzat ---- */
  V["vektorok"] = {
    title: "vektorok összege, különbsége és skaláris szorzata – állítsd a koordinátákat",
    note: "Az összeg a paralelogramma átlója (vagy a vektorok egymás után fűzve). Az a − b az a vektor, amelyet b-hez adva a-t kapjuk: b végpontjából a végpontjába mutat. A skaláris szorzat előjele a szöget mutatja: pozitív – hegyesszög, 0 – merőleges, negatív – tompaszög.",
    legend: [["line", "v-curve", "a"], ["line", "v-sin", "b"], ["line", "v-acc", "eredmény"], ["line", "v-grid-strong", "segédvonal"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "o", "Művelet", [["s", "a + b"], ["d", "a − b"], ["p", "a · b (skaláris szorzat, szög)"]], "s") + slider(id + "-a1", "a₁", -4, 4, 1, 3) + slider(id + "-a2", "a₂", -4, 4, 1, 1) + slider(id + "-b1", "b₁", -4, 4, 1, 1) + slider(id + "-b2", "b₂", -4, 4, 1, 3), (get, out) => {
        const o = get("o"), a = [get("a1"), get("a2")], bv = [get("b1"), get("b2")]; ["a1", "a2", "b1", "b2"].forEach(k => out(k, String(get(k))));
        const b = box(-8, 8, -8, 8, 480, 480);
        const arr = (P, Q, cls, hd) => (P[0] === Q[0] && P[1] === Q[1]) ? "" : seg(b, P[0], P[1], Q[0], Q[1], cls) + arrowHead(b.px(P[0]), b.py(P[1]), b.px(Q[0]), b.py(Q[1]), hd, 11);
        let s = axes(b, 1), txt;
        const O = [0, 0], sum = [a[0] + bv[0], a[1] + bv[1]], dif = [a[0] - bv[0], a[1] - bv[1]], len = v => Math.hypot(v[0], v[1]);
        s += arr(O, a, "v-curve", "v-pt-dark") + arr(O, bv, "v-sin", "v-pt-plus");
        if (o === "s") { s += seg(b, a[0], a[1], sum[0], sum[1], "v-grid-strong") + seg(b, bv[0], bv[1], sum[0], sum[1], "v-grid-strong") + arr(O, sum, "v-acc", "v-pt"); txt = "a + b = (" + a[0] + " + " + bv[0] + "; " + a[1] + " + " + bv[1] + ") = <strong>(" + sum[0] + "; " + sum[1] + ")</strong>, hossza " + fmt(len(sum), 3) + ". Koordinátánként adunk össze; a szaggatott vonalak a paralelogramma másik két oldala."; }
        else if (o === "d") { s += arr(bv, a, "v-acc", "v-pt") + seg(b, 0, 0, dif[0], dif[1], "v-grid-strong"); txt = "a − b = (" + a[0] + " − " + (bv[0] < 0 ? "(" + bv[0] + ")" : bv[0]) + "; " + a[1] + " − " + (bv[1] < 0 ? "(" + bv[1] + ")" : bv[1]) + ") = <strong>(" + dif[0] + "; " + dif[1] + ")</strong>: b végpontjából a végpontjába mutat (a szaggatott ugyanez az origóból)."; }
        else {
          const dot = a[0] * bv[0] + a[1] * bv[1], la = len(a), lb = len(bv);
          if (la && lb) { const phi = Math.acos(Math.max(-1, Math.min(1, dot / la / lb))); const a0 = Math.atan2(a[1], a[0]), b0 = Math.atan2(bv[1], bv[0]); let d0 = b0 - a0; while (d0 > Math.PI) d0 -= 2 * Math.PI; while (d0 < -Math.PI) d0 += 2 * Math.PI; const rr = 1.2, P1 = [rr * Math.cos(a0), rr * Math.sin(a0)], P2 = [rr * Math.cos(b0), rr * Math.sin(b0)], R = rr * (b.px(1) - b.px(0)); s += '<path class="v-acc" d="M' + b.px(P1[0]) + " " + b.py(P1[1]) + " A " + R + " " + R + " 0 0 " + (d0 > 0 ? 0 : 1) + " " + b.px(P2[0]) + " " + b.py(P2[1]) + '"/>'; txt = "a · b = " + a[0] + " · " + bv[0] + " + " + a[1] + " · " + bv[1] + " = <strong>" + dot + "</strong>. |a| = " + fmt(la, 3) + ", |b| = " + fmt(lb, 3) + ", " + K("\\cos\\varphi=\\frac{a\\cdot b}{|a||b|}\\approx" + kn(dot / la / lb, 4)) + ", <strong>φ ≈ " + fmt(phi * 180 / Math.PI, 2) + "°</strong>" + (dot === 0 ? ": a két vektor merőleges." : dot > 0 ? ": hegyesszög." : ": tompaszög."); }
          else txt = "A nullvektor iránya tetszőleges (nem meghatározott), ezért a szög nem értelmezhető.";
        }
        return [svgWrap(s, 480, 480, "Vektorok a koordináta-rendszerben"), "a = (" + a[0] + "; " + a[1] + "), b = (" + bv[0] + "; " + bv[1] + "). " + txt];
      });
    }
  };

  /* ---- 4.12 kör és egyenes kölcsönös helyzete ---- */
  // másodfokú kifejezés TeX-ben: az 1-es együttható és a 0-s tag elhagyásával
  const qpoly = (A, B, C) => { const c = (v, first, sym) => { if (Math.abs(v) < 1e-9) return ""; const r = Math.round(v * 1000) / 1000, ab = Math.abs(r); return (r < 0 ? "-" : first ? "" : "+") + (ab === 1 && sym ? "" : kn(ab, 3)) + sym; }; return (c(A, true, "x^2") + c(B, false, "x") + c(C, false, "")) || "0"; };
  V["koord-kor-parabola"] = {
    title: "kör és egyenes: a közös pontok számát a diszkrimináns, illetve a középpont és az egyenes távolsága dönti el",
    note: "Ha az egyenes egyenletét a kör egyenletébe helyettesítjük, másodfokú egyenletet kapunk: $D>0$ – két metszéspont, $D=0$ – érintő, $D<0$ – nincs közös pont. Ugyanezt mutatja a középpont és az egyenes $d$ távolsága: $d<r$, $d=r$, illetve $d>r$.",
    legend: [["line", "v-curve", "kör"], ["line", "v-acc", "egyenes"], ["line", "v-grid-strong", "a középpont távolsága az egyenestől"], ["dot", "v-pt", "közös pont"]],
    mount(el) {
      mountWith(el, id => slider(id + "-u", "u (középpont első koordinátája)", -3, 3, 0.5, 1) + slider(id + "-v", "v (középpont második koordinátája)", -3, 3, 0.5, 1) + slider(id + "-r", "r (sugár)", 1, 5, 0.5, 3) + slider(id + "-m", "m (az egyenes meredeksége)", -3, 3, 0.25, 0.5) + slider(id + "-c", "b (tengelymetszet)", -7, 7, 0.5, 1.5), (get, out) => {
        const u = get("u"), v = get("v"), r = get("r"), m = get("m"), c = get("c"); ["u", "v", "r", "m", "c"].forEach(k => out(k, fmt(get(k))));
        const b = box(-8, 8, -8, 8, 480, 480);
        let s = axes(b, 1) + '<circle class="v-curve" cx="' + b.px(u).toFixed(1) + '" cy="' + b.py(v).toFixed(1) + '" r="' + (r * (b.px(1) - b.px(0))).toFixed(1) + '"/>' + pt(b, u, v, "v-pt2", 4) + curve(b, x => m * x + c, "v-acc");
        const A2 = 1 + m * m, B2 = 2 * (m * (c - v) - u), C2 = u * u + (c - v) * (c - v) - r * r, D = B2 * B2 - 4 * A2 * C2, d = Math.abs(m * u - v + c) / Math.sqrt(A2);
        const t0 = (u + m * (v - c)) / A2; s += seg(b, u, v, t0, m * t0 + c, "v-grid-strong");
        let txt;
        const Dn = Math.abs(D) < 1e-9 ? 0 : D;
        if (Dn > 0) { const x1 = (-B2 - Math.sqrt(D)) / (2 * A2), x2 = (-B2 + Math.sqrt(D)) / (2 * A2); s += pt(b, x1, m * x1 + c) + pt(b, x2, m * x2 + c); txt = "D > 0: <strong>két metszéspont</strong>, (" + fmt(x1, 2) + "; " + fmt(m * x1 + c, 2) + ") és (" + fmt(x2, 2) + "; " + fmt(m * x2 + c, 2) + ")."; }
        else if (Dn === 0) { const x = -B2 / (2 * A2); s += pt(b, x, m * x + c); txt = "D = 0: az egyenes <strong>érinti</strong> a kört a (" + fmt(x, 2) + "; " + fmt(m * x + c, 2) + ") pontban."; }
        else txt = "D < 0: <strong>nincs közös pont</strong>.";
        return [svgWrap(s, 480, 480, "Kör és egyenes a koordináta-rendszerben"),
          "Kör: (x − " + fmt(u) + ")² + (y − " + fmt(v) + ")² = " + fmt(r * r) + "; egyenes: y = " + fmt(m) + "x + " + fmt(c) + ". Behelyettesítés után " + K(qpoly(A2, B2, C2) + "=0") + ", D ≈ " + fmt(D, 2) + ". " + txt + " A középpont távolsága az egyenestől d ≈ " + fmt(d, 3) + (Dn > 0 ? " < r." : Dn === 0 ? " = r." : " > r.")];
      });
    }
  };

  /* ---- 4.13 terület: körcikk, körszelet, beírt sokszög ---- */
  V["terulet"] = {
    title: "körcikk és körszelet területe, valamint a körbe írt szabályos sokszögek területe",
    note: "A körcikk a teljes kör $\\frac{\\alpha}{360^\\circ}$ része. A körszelet a körcikkből a háromszöget elhagyva marad ($\\alpha<180^\\circ$), nagyobb szögnél a háromszöget hozzá kell adni – radiánban mindkét eset $\\frac{r^2}2(\\alpha-\\sin\\alpha)$. A beírt szabályos sokszög $n$ egyenlő szárú háromszögből áll, és $n$ növelésével területe a kör területéhez tart.",
    legend: [["box", "v-fill", "körcikk, illetve a sokszög"], ["box", "v-c2", "körszelet (a húr és az ív között)"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "t", "Nézet", [["c", "körcikk és körszelet"], ["n", "körbe írt szabályos sokszög"]], "c") + slider(id + "-r", "r (sugár, cm)", 1, 10, 1, 6) + slider(id + "-a", "α (középponti szög, fok)", 10, 350, 5, 60) + slider(id + "-n", "n (a sokszög oldalszáma)", 3, 40, 1, 6), (get, out) => {
        const t = get("t"), r = get("r"), al = get("a"), n = get("n"); out("r", String(r)); out("a", al + "°"); out("n", String(n));
        el.querySelector('input[id$="-a"]').closest("label").hidden = t !== "c";
        el.querySelector('input[id$="-n"]').closest("label").hidden = t !== "n";
        const cx = 280, cy = 190, R = 160; let s = circ(cx, cy, R, "v-curve2"), txt;
        if (t === "c") {
          const ar = al * Math.PI / 180, P1 = [cx + R, cy], P2 = [cx + R * Math.cos(ar), cy - R * Math.sin(ar)], big = al > 180 ? 1 : 0;
          s += '<path class="v-fill" d="M' + cx + " " + cy + " L" + P1[0] + " " + P1[1] + " A " + R + " " + R + " 0 " + big + " 0 " + P2[0].toFixed(1) + " " + P2[1].toFixed(1) + ' Z"/>';
          s += '<path class="v-c2" d="M' + P1[0] + " " + P1[1] + " A " + R + " " + R + " 0 " + big + " 0 " + P2[0].toFixed(1) + " " + P2[1].toFixed(1) + ' Z"/>';
          s += line(cx, cy, P1[0], P1[1], "v-curve") + line(cx, cy, P2[0], P2[1], "v-curve") + line(P1[0], P1[1], P2[0], P2[1], "v-acc") + circ(cx, cy, 4, "v-pt") + svgText(cx + R / 2, cy + 22, "r = " + r, "v-lbl v-big", "middle") + svgText(cx + 34 * Math.cos(ar / 2), cy - 34 * Math.sin(ar / 2) + 5, "α", "v-lbl v-big", "middle");
          const sec = r * r * Math.PI * al / 360, triS = r * r * Math.sin(ar) / 2, segA = r * r / 2 * (ar - Math.sin(ar)), arc = 2 * r * Math.PI * al / 360;
          txt = "Körcikk: " + K("r^2\\pi\\cdot\\frac{\\alpha}{360^\\circ}") + " ≈ <strong>" + fmt(sec, 3) + " cm²</strong>; ívhossz ≈ " + fmt(arc, 3) + " cm. A háromszög (két sugár és a húr) " + K("\\frac{r^2\\sin\\alpha}2") + " ≈ " + fmt(Math.abs(triS), 3) + " cm². Körszelet: " + (al < 180 ? "cikk − háromszög" : al > 180 ? "cikk + háromszög" : "félkör") + " ≈ <strong>" + fmt(segA, 3) + " cm²</strong>.";
        } else {
          const P = []; for (let i = 0; i < n; i++) { const a = Math.PI / 2 + 2 * Math.PI * i / n; P.push([cx + R * Math.cos(a), cy - R * Math.sin(a)]); }
          s += poly(P, "v-fill") + (n <= 16 ? P.map(q => line(cx, cy, q[0], q[1], "v-grid-strong")).join("") : "") + circ(cx, cy, 4, "v-pt");
          const Tn = n / 2 * r * r * Math.sin(2 * Math.PI / n), Tk = r * r * Math.PI;
          txt = "A sokszög " + n + " db egyenlő szárú háromszögből áll: " + K("T_n=n\\cdot\\frac{r^2\\sin\\frac{360^\\circ}{n}}2") + " ≈ <strong>" + fmt(Tn, 3) + " cm²</strong>. A kör területe " + K("r^2\\pi") + " ≈ " + fmt(Tk, 3) + " cm²; a sokszög ennek " + fmt(100 * Tn / Tk, 2) + "%-a.";
        }
        return [svgWrap(s, 560, 380, "Kör a körcikkel vagy a beírt sokszöggel"), txt];
      });
    }
  };

  /* ---- 4.14 felszín és térfogat: a test térben és a tengelymetszete ---- */
  // kör a térben (z magasságban, r sugárral): a közelebbi (látható) és a távolabbi (takart) félív külön
  function circle3(vw, z, r, cls1, cls2, whole) {
    const pts = []; for (let i = 0; i <= 72; i++) { const a = 2 * Math.PI * i / 72; pts.push({ p: vw.pt([r * Math.cos(a), r * Math.sin(a), z]), d: vw.depth([r * Math.cos(a), r * Math.sin(a), z]) }); }
    if (whole) return polyline(pts.map(q => q.p), cls1);
    let front = [], back = [], out = "", cur = null;
    const flush = () => { if (cur && cur.pts.length > 1) out += polyline(cur.pts, cur.front ? cls1 : cls2); cur = null; };
    for (let i = 0; i < pts.length; i++) { const isFront = pts[i].d < vw.depth([0, 0, z]) + 1e-9; if (!cur || cur.front !== isFront) { const prev = cur && cur.pts.length ? cur.pts[cur.pts.length - 1] : null; flush(); cur = { front: isFront, pts: prev ? [prev] : [] }; } cur.pts.push(pts[i].p); }
    flush(); return out;
  }
  V["terfogat"] = {
    title: "forgástestek térben és tengelymetszetükben: a metszetből olvasható le a magasság, a sugár és az alkotó",
    note: "A tengelymetszet síkbeli képéből Pitagorasz-tétellel számoljuk a hiányzó adatot: kúpnál az alkotó $a=\\sqrt{r^2+m^2}$, csonkakúpnál $a=\\sqrt{(R-r)^2+m^2}$. A térfogathoz a magasság, a palásthoz az alkotó kell. A bal oldali kép a test térbeli képe (a szaggatott vonal takart rész), a jobb oldali a tengelyen átmenő sík metszete.",
    legend: [["box", "v-poly", "tengelymetszet"], ["line", "v-acc", "alkotó"], ["line", "v-grid-strong", "tengely, magasság"], ["line", "v-curve2", "takart rész"]],
    mount(el) {
      const sid = "vsh" + (++uid);
      mountWith(el, id => selectCtl(id, "t", "Test", [["h", "henger"], ["k", "kúp"], ["c", "csonkakúp"], ["g", "gömb"]], "k") + slider(id + "-r", "r (alapkör sugara; csonkakúpnál R, cm)", 1, 6, 0.5, 3) + slider(id + "-q", "r (a fedőkör sugara, csak csonkakúp, cm)", 0.5, 5.5, 0.5, 2) + slider(id + "-m", "m (magasság, cm)", 1, 10, 0.5, 4) + slider(id + "-pit", "dőlésszög (°)", 5, 55, 5, 25), (get, out) => {
        const t = get("t"), r = get("r"), m = get("m"), pit = get("pit"); let q = Math.min(get("q"), r - 0.5); out("r", fmt(r)); out("q", fmt(q)); out("m", fmt(m)); out("pit", pit + "°");
        el.querySelector('input[id$="-q"]').closest("label").hidden = t !== "c";
        el.querySelector('input[id$="-m"]').closest("label").hidden = t === "g";
        const Hh = t === "g" ? 2 * r : m, sp = Math.sin(pit * Math.PI / 180), k = Math.min(112 / r, (300 - 2 * r * sp * 112 / r * 0.5) / Hh, 230 / Hh);
        // ---- bal oldal: térbeli kép ----
        const vw = view3(0, pit, [0, 0, t === "g" ? 0 : Hh / 2], k, [150, 158]);
        const sil = (zc, rr, apexZ, apexR) => { /* a körvonalat érintő alkotók azimutja: a csúcsból a legkülső pontok */ };
        let s = '<g>', txt;
        const grad = '<defs><linearGradient id="vsh-' + sid + '" x1="0" x2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.04"/><stop offset=".45" style="stop-color:var(--accent);stop-opacity:.16"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:.07"/></linearGradient></defs>';
        const Pt = (x, y, z) => vw.pt([x, y, z]);
        const fillG = 'fill="url(#vsh-' + sid + ')"';
        const pathPts = pts => "M" + pts.map(p => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L");
        // a két szélső alkotó azimutja: a kör pontjai közül azok, amelyeket a csúcsból (vagy a hengernél vízszintesen) legkülsőnek látunk
        function sides(R, topR, apexZ) {
          let best = [-1e9, 0], worst = [1e9, 0];
          for (let i = 0; i < 360; i++) { const a = i * Math.PI / 180, P = vw.pt([R * Math.cos(a), R * Math.sin(a), 0]), A = apexZ === null ? vw.pt([topR * Math.cos(a), topR * Math.sin(a), Hh]) : vw.pt([0, 0, apexZ]); const v = [P[0] - A[0], P[1] - A[1]]; const key = apexZ === null ? P[0] : Math.atan2(v[0], v[1]); if (key > best[0]) best = [key, a]; if (key < worst[0]) worst = [key, a]; }
          return [worst[1], best[1]];
        }
        if (t === "h") {
          const [aL, aR] = sides(r, r, null), BL = Pt(r * Math.cos(aL), r * Math.sin(aL), 0), BR = Pt(r * Math.cos(aR), r * Math.sin(aR), 0), TL = Pt(r * Math.cos(aL), r * Math.sin(aL), Hh), TR = Pt(r * Math.cos(aR), r * Math.sin(aR), Hh);
          s += grad + '<path ' + fillG + ' d="M' + TL[0].toFixed(1) + " " + TL[1].toFixed(1) + " L" + BL[0].toFixed(1) + " " + BL[1].toFixed(1) + " A" + (r * k).toFixed(1) + " " + (r * k * sp).toFixed(1) + " 0 0 0 " + BR[0].toFixed(1) + " " + BR[1].toFixed(1) + " L" + TR[0].toFixed(1) + " " + TR[1].toFixed(1) + ' Z"/>';
          s += circle3(vw, 0, r, "v-curve", "v-curve2") + line(BL[0], BL[1], TL[0], TL[1], "v-curve") + line(BR[0], BR[1], TR[0], TR[1], "v-curve") + circle3(vw, Hh, r, "v-curve", "v-curve", true);
          s += vseg(vw, [0, 0, 0], [0, 0, Hh], "v-grid-strong") + vseg(vw, [0, 0, 0], [r, 0, 0], "v-acc") + vdot(vw, [0, 0, 0]) + vdot(vw, [0, 0, Hh]);
          s += vtext(vw, [r / 2, 0, 0], 0, -8, "r") + vtext(vw, [0, 0, Hh / 2], -12, 0, "m");
          const V2 = Math.PI * r * r * m, A2 = 2 * Math.PI * r * r + 2 * Math.PI * r * m; txt = K("V=r^2\\pi m") + " ≈ <strong>" + fmt(V2, 2) + " cm³</strong>, " + K("A=2r^2\\pi+2r\\pi m") + " ≈ <strong>" + fmt(A2, 2) + " cm²</strong>."; }
        else if (t === "k") {
          const a = Math.hypot(r, m), [aL, aR] = sides(r, 0, Hh), BL = Pt(r * Math.cos(aL), r * Math.sin(aL), 0), BR = Pt(r * Math.cos(aR), r * Math.sin(aR), 0), Ap = Pt(0, 0, Hh);
          s += grad + '<path ' + fillG + ' d="M' + Ap[0].toFixed(1) + " " + Ap[1].toFixed(1) + " L" + BL[0].toFixed(1) + " " + BL[1].toFixed(1) + " A" + (r * k).toFixed(1) + " " + (r * k * sp).toFixed(1) + " 0 0 0 " + BR[0].toFixed(1) + " " + BR[1].toFixed(1) + ' Z"/>';
          s += circle3(vw, 0, r, "v-curve", "v-curve2") + line(Ap[0], Ap[1], BL[0], BL[1], "v-curve") + line(Ap[0], Ap[1], BR[0], BR[1], "v-acc");
          s += vseg(vw, [0, 0, 0], [0, 0, Hh], "v-grid-strong") + vseg(vw, [0, 0, 0], [r, 0, 0], "v-curve2") + vdot(vw, [0, 0, 0]) + vdot(vw, [0, 0, Hh]);
          s += vtext(vw, [r / 2, 0, 0], 0, -8, "r") + vtext(vw, [0, 0, Hh / 2], -12, 0, "m") + svgText((Ap[0] + BR[0]) / 2 + 14, (Ap[1] + BR[1]) / 2 - 2, "a", "v-lbl v-big", "start");
          txt = "Alkotó: " + K("a=\\sqrt{r^2+m^2}") + " ≈ " + fmt(a, 3) + " cm. " + K("V=\\frac{r^2\\pi m}3") + " ≈ <strong>" + fmt(Math.PI * r * r * m / 3, 2) + " cm³</strong>, " + K("A=r^2\\pi+r\\pi a") + " ≈ <strong>" + fmt(Math.PI * r * r + Math.PI * r * a, 2) + " cm²</strong>."; }
        else if (t === "c") {
          const a = Math.hypot(r - q, m), z0 = m * r / (r - q), [aL, aR] = sides(r, q, z0), BL = Pt(r * Math.cos(aL), r * Math.sin(aL), 0), BR = Pt(r * Math.cos(aR), r * Math.sin(aR), 0), TL = Pt(q * Math.cos(aL), q * Math.sin(aL), Hh), TR = Pt(q * Math.cos(aR), q * Math.sin(aR), Hh);
          s += grad + '<path ' + fillG + ' d="M' + TL[0].toFixed(1) + " " + TL[1].toFixed(1) + " L" + BL[0].toFixed(1) + " " + BL[1].toFixed(1) + " A" + (r * k).toFixed(1) + " " + (r * k * sp).toFixed(1) + " 0 0 0 " + BR[0].toFixed(1) + " " + BR[1].toFixed(1) + " L" + TR[0].toFixed(1) + " " + TR[1].toFixed(1) + ' Z"/>';
          s += circle3(vw, 0, r, "v-curve", "v-curve2") + line(BL[0], BL[1], TL[0], TL[1], "v-curve") + line(BR[0], BR[1], TR[0], TR[1], "v-acc") + circle3(vw, Hh, q, "v-curve", "v-curve", true);
          s += vseg(vw, [0, 0, 0], [0, 0, Hh], "v-grid-strong") + vseg(vw, [0, 0, 0], [r, 0, 0], "v-curve2") + vseg(vw, [0, 0, Hh], [q, 0, Hh], "v-curve2") + vdot(vw, [0, 0, 0]) + vdot(vw, [0, 0, Hh]);
          s += vtext(vw, [r / 2, 0, 0], 0, -8, "R") + vtext(vw, [q / 2, 0, Hh], 0, -9, "r") + vtext(vw, [0, 0, Hh / 2], -12, 0, "m") + svgText((TR[0] + BR[0]) / 2 + 14, (TR[1] + BR[1]) / 2, "a", "v-lbl v-big", "start");
          const V2 = Math.PI * m / 3 * (r * r + r * q + q * q), A2 = Math.PI * (r * r + q * q) + Math.PI * (r + q) * a; txt = "Az alkotó a szaggatott magassággal és R − r = " + fmt(r - q) + " cm-rel derékszögű háromszöget alkot: a ≈ " + fmt(a, 3) + " cm. " + K("V=\\frac{\\pi m}3(R^2+Rr+r^2)") + " ≈ <strong>" + fmt(V2, 2) + " cm³</strong>, " + K("A=R^2\\pi+r^2\\pi+(R+r)\\pi a") + " ≈ <strong>" + fmt(A2, 2) + " cm²</strong>."; }
        else {
          const C0 = Pt(0, 0, 0), R2 = r * k;
          s += '<defs><radialGradient id="vsh-' + sid + '" cx=".38" cy=".32" r=".75"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.02"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:.22"/></radialGradient></defs>';
          s += '<circle ' + fillG + ' class="v-curve" cx="' + C0[0].toFixed(1) + '" cy="' + C0[1].toFixed(1) + '" r="' + R2.toFixed(1) + '"/>';
          s += circle3(vw, 0, r, "v-curve", "v-curve2") + vseg(vw, [0, 0, 0], [r, 0, 0], "v-acc") + vdot(vw, [0, 0, 0]) + vtext(vw, [r / 2, 0, 0], 0, -8, "r") + vtext(vw, [0, 0, 0], -12, -8, "O");
          txt = K("V=\\frac43r^3\\pi") + " ≈ <strong>" + fmt(4 / 3 * Math.PI * r * r * r, 2) + " cm³</strong>, " + K("A=4r^2\\pi") + " ≈ <strong>" + fmt(4 * Math.PI * r * r, 2) + " cm²</strong>. Tengelymetszete egy r sugarú körlap."; }
        s += "</g>";
        // ---- jobb oldal: tengelymetszet (azonos léptékben) ----
        const cx = 418, base = 158 + Hh * k / 2, X = x => cx + x * k, Y = y => base - y * k;
        s += svgText(150, 20, "a test térben", "v-lbl v-sm", "middle") + svgText(cx, 20, "tengelymetszet", "v-lbl v-sm", "middle") + line(300, 30, 300, 322, "v-grid");
        s += line(cx, Y(Hh) - 12, cx, base + 10, "v-grid-strong");
        if (t === "h") s += rect(X(-r), Y(m), 2 * r * k, m * k, "v-poly") + svgText(X(r) + 10, Y(m / 2) + 5, "m = " + fmt(m), "v-lbl v-big") + svgText(X(r / 2), base + 24, "r = " + fmt(r), "v-lbl v-big", "middle");
        else if (t === "k") { const a = Math.hypot(r, m); s += poly([[X(-r), Y(0)], [X(r), Y(0)], [X(0), Y(m)]], "v-poly") + line(X(r), Y(0), X(0), Y(m), "v-acc") + svgText(X(r / 2) + 14, Y(m / 2), "a ≈ " + fmt(a, 2), "v-lbl v-big") + svgText(cx - 8, Y(m / 2), "m = " + fmt(m), "v-lbl v-big", "end") + svgText(X(r / 2), base + 24, "r = " + fmt(r), "v-lbl v-big", "middle"); }
        else if (t === "c") { const a = Math.hypot(r - q, m); s += poly([[X(-r), Y(0)], [X(r), Y(0)], [X(q), Y(m)], [X(-q), Y(m)]], "v-poly") + line(X(r), Y(0), X(q), Y(m), "v-acc") + line(X(q), Y(m), X(q), Y(0), "v-grid-strong") + svgText(X((r + q) / 2) + 14, Y(m / 2), "a ≈ " + fmt(a, 2), "v-lbl v-big") + svgText(cx - 8, Y(m / 2), "m = " + fmt(m), "v-lbl v-big", "end") + svgText(X(r / 2), base + 24, "R = " + fmt(r), "v-lbl v-big", "middle") + svgText(X(q / 2), Y(m) - 8, "r = " + fmt(q), "v-lbl v-big", "middle"); }
        else s += circ(cx, Y(r), r * k, "v-poly") + line(cx, Y(r), X(r), Y(r), "v-acc") + svgText(X(r / 2), Y(r) - 10, "r = " + fmt(r), "v-lbl v-big", "middle");
        return [svgWrap(s, 600, 335, "A test térbeli képe és a tengelymetszete"), txt];
      });
    }
  };

  /* ---- 5.1 adatok ábrázolása ---- */
  const CATS = [["busz", "v-c1"], ["villamos", "v-c2"], ["gyalog", "v-c3"], ["bicikli", "v-c4"]];
  V["stat-abrazolas"] = [{
    title: "ugyanazok az adatok oszlop- és kördiagramon – állítsd a gyakoriságokat",
    note: "Az oszlop magassága a gyakoriság, a körcikk középponti szöge a relatív gyakoriság 360°-szorosa: $\\varphi=\\frac{k}{n}\\cdot360^\\circ$. Az oszlopdiagramon a nagyságok összevetése, a kördiagramon az egészhez viszonyított arány látszik jobban.",
    legend: CATS.map(c => ["box", c[1], c[0]]),
    mount(el) {
      mountWith(el, id => CATS.map((c, i) => slider(id + "-c" + i, c[0] + " (fő)", 0, 20, 1, [14, 10, 12, 4][i])).join(""), (get, out) => {
        const v = CATS.map((c, i) => { const x = get("c" + i); out("c" + i, String(x)); return x; }), n = v.reduce((p, q) => p + q, 0);
        const b = box(0.3, 4.7, 0, Math.max(5, Math.max(...v) * 1.15), 290, 300); let s = axes2(b, 10, niceStep(b.ymax), [null, "fő"]);
        v.forEach((x, i) => { s += rect(b.px(i + 1) - 24, b.py(x), 48, b.py(0) - b.py(x), CATS[i][1], 2) + svgText(b.px(i + 1), b.py(x) - 6, String(x), "v-lbl", "middle"); });
        const cx = 430, cy = 150, R = 110; let ang = -Math.PI / 2;
        if (n === 0) s += circ(cx, cy, R, "v-curve2"); else v.forEach((x, i) => { if (!x) return; const a2 = ang + 2 * Math.PI * x / n; if (x === n) s += circ(cx, cy, R, CATS[i][1]); else s += '<path class="' + CATS[i][1] + '" d="M' + cx + " " + cy + " L" + (cx + R * Math.cos(ang)).toFixed(1) + " " + (cy + R * Math.sin(ang)).toFixed(1) + " A " + R + " " + R + " 0 " + (a2 - ang > Math.PI ? 1 : 0) + " 1 " + (cx + R * Math.cos(a2)).toFixed(1) + " " + (cy + R * Math.sin(a2)).toFixed(1) + ' Z"/>'; ang = a2; });
        s += line(298, 10, 298, 290, "v-grid");
        const tbl = '<div class="tablewrap"><table class="v-table"><thead><tr><th>kategória</th><th>gyak.</th><th>rel. gyak.</th><th>szög</th></tr></thead><tbody>' + v.map((x, i) => "<tr><td>" + CATS[i][0] + "</td><td>" + x + "</td><td>" + (n ? fmt(100 * x / n, 1) + "%" : "–") + "</td><td>" + (n ? fmt(360 * x / n, 1) + "°" : "–") + "</td></tr>").join("") + "<tr><td><strong>összesen</strong></td><td>" + n + "</td><td>" + (n ? "100%" : "–") + "</td><td>" + (n ? "360°" : "–") + "</td></tr></tbody></table></div>";
        return [svgWrap(s, 560, 300, "Oszlopdiagram és kördiagram ugyanarról az adatsorról") + tbl, n ? "n = " + n + " fő. Például a busz középponti szöge " + K("\\frac{" + v[0] + "}{" + n + "}\\cdot360^\\circ\\approx" + kn(360 * v[0] / n, 1) + "^\\circ") + "." : "Legalább egy adat kell a diagramokhoz."];
      });
    }
  }, {
    title: "grafikus manipuláció: ha a függőleges tengely nem 0-nál kezdődik, a különbség felnagyítva látszik",
    note: "Az oszlopok magasságának aránya csak akkor egyezik az adatok arányával, ha a tengely 0-tól indul. 102 és 108 között a valódi növekedés kb. 5,9%, a csonkított tengelyen viszont az egyik oszlop négyszer olyan magas, mint a másik.",
    legend: [["box", "v-bar", "bevétel (millió Ft)"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "z", "A függőleges tengely kezdete", [["0", "0 (helyes)"], ["100", "100 (félrevezető)"]], "100") + slider(id + "-a", "2025-ös bevétel (millió Ft)", 100, 110, 1, 102) + slider(id + "-b", "2026-os bevétel (millió Ft)", 100, 120, 1, 108), (get, out) => {
        const z = Number(get("z")), a = get("a"), bb = get("b"); out("a", String(a)); out("b", String(bb));
        const lo = z, hi = Math.max(a, bb) + (z ? 2 : 10), b = box(0.3, 2.7, lo, hi, 400, 300);
        let s = axes2(b, 10, z ? 2 : 20, [null, "millió Ft"]);
        [[1, a, "2025"], [2, bb, "2026"]].forEach(r => { s += rect(b.px(r[0]) - 50, b.py(r[1]), 100, b.py(lo) - b.py(r[1]), "v-bar", 2) + svgText(b.px(r[0]), b.py(r[1]) - 8, String(r[1]), "v-lbl v-big", "middle") + svgText(b.px(r[0]), 296, r[2], "v-lbl", "middle"); });
        const hr = (bb - lo) / Math.max(0.0001, a - lo);
        return [svgWrap(s, 400, 310, "Két év bevétele oszlopdiagramon"), "A valódi arány: " + bb + " / " + a + " ≈ <strong>" + fmt(bb / a, 3) + "</strong> (" + (bb >= a ? "+" : "") + fmt(100 * (bb / a - 1), 1) + "%). Az oszlopok magasságának aránya ezen a tengelyen: " + (a > lo ? "<strong>" + fmt(hr, 2) + "</strong>" : "nem értelmezhető") + "." + (z ? " A 100-nál kezdődő tengely eltúlozza a különbséget." : " 0-tól indulva a két arány megegyezik.")];
      });
    }
  }];

  /* ---- 5.3 valószínűségi fa (két húzás) ---- */
  const frac = (p, q) => { if (q === 0) return "–"; const g = gcd(p, q) || 1; return (p / g) + (q / g === 1 ? "" : "/" + (q / g)); };
  const TREE = {
    title: "valószínűségi fa két húzásra: az ágak mentén szorzunk, az esemény ágait összeadjuk",
    note: "Egy ág valószínűsége az útvonal mentén lévő valószínűségek szorzata (a második húzásnál már a feltételes valószínűség áll). Egy esemény valószínűsége a hozzá tartozó levelek összege. Visszatevés nélkül a második húzás aránya megváltozik, visszatevéssel ugyanaz marad.",
    legend: [["box", "v-cell-sel", "az eseményhez tartozó ág"]],
    mount(el) {
      mountWith(el, id => slider(id + "-p", "piros golyók", 1, 8, 1, 5) + slider(id + "-k", "kék golyók", 1, 8, 1, 7) + selectCtl(id, "m", "Húzás", [["n", "visszatevés nélkül"], ["v", "visszatevéssel"]], "n") + selectCtl(id, "e", "Esemény", [["pp", "mindkettő piros"], ["e1", "pontosan egy piros"], ["l1", "legalább egy piros"], ["az", "azonos színűek"]], "e1"), (get, out) => {
        const p = get("p"), k = get("k"), n = p + k, rep = get("m") === "v", ev = get("e"); out("p", String(p)); out("k", String(k));
        const d2 = rep ? n : n - 1;
        const br = { P: [p, n], K: [k, n], PP: [rep ? p : p - 1, d2], PK: [k, d2], KP: [p, d2], KK: [rep ? k : k - 1, d2] };
        const inEv = { pp: ["PP"], e1: ["PK", "KP"], l1: ["PP", "PK", "KP"], az: ["PP", "KK"] }[ev];
        const pos = { R: [24, 170], P: [180, 85], K: [180, 255], PP: [330, 40], PK: [330, 130], KP: [330, 210], KK: [330, 300] };
        let s = "";
        ["PP", "PK", "KP", "KK"].forEach(l => { if (inEv.includes(l)) s += rect(pos[l][0] - 12, pos[l][1] - 20, 230, 34, "v-cell-sel", 6); });
        const edge = (a, c) => { const A = pos[a], B = pos[c], f = br[c]; return line(A[0] + 10, A[1], B[0] - 12, B[1], "v-curve") + svgText((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 8, f[0] + "/" + f[1], "v-lbl v-big", "middle"); };
        s += edge("R", "P") + edge("R", "K") + edge("P", "PP") + edge("P", "PK") + edge("K", "KP") + edge("K", "KK");
        s += circ(pos.R[0], pos.R[1], 6, "v-pt2") + svgText(pos.P[0], pos.P[1] + 6, "P", "v-lbl v-big", "middle") + svgText(pos.K[0], pos.K[1] + 6, "K", "v-lbl v-big", "middle");
        let num = 0; const den = n * d2;
        ["PP", "PK", "KP", "KK"].forEach(l => { const a = br[l[0]][0] * br[l][0]; if (inEv.includes(l)) num += a; s += svgText(pos[l][0], pos[l][1] + 6, l, "v-lbl v-big") + svgText(pos[l][0] + 38, pos[l][1] + 6, "(" + br[l[0]][0] + "·" + br[l][0] + ")/" + den + " ≈ " + fmt(a / den, 3), "v-lbl"); });
        s += svgText(24, 336, "1. húzás", "v-lbl v-axname") + svgText(180, 336, "2. húzás", "v-lbl v-axname", "middle");
        return [svgWrap(s, 560, 346, "Valószínűségi fa két húzásra"),
          p + " piros és " + k + " kék golyó, két húzás " + (rep ? "visszatevéssel" : "visszatevés nélkül") + ". A keresett esemény ágai: " + inEv.join(", ") + ". Valószínűsége: " + "(" + inEv.map(l => br[l[0]][0] + "·" + br[l][0]).join(" + ") + ") / " + den + " = <strong>" + frac(num, den) + " ≈ " + fmt(num / den, 4) + "</strong>. A négy levél összege 1."];
      });
    }
  };
  V["valoszinuseg"] = [V["valoszinuseg"], TREE];

  /* ---- 5.4 visszatevéses és visszatevés nélküli modell összevetése ---- */
  const CMP = {
    title: "binomiális (visszatevéses) és hipergeometrikus (visszatevés nélküli) eloszlás egymás mellett",
    note: "A várható érték mindkét modellben $n\\cdot\\frac KN$, de visszatevés nélkül az eloszlás „szűkebb”, mert a már kihúzott golyók megváltoztatják az arányt. Ha az összes golyó száma ($N$) sokkal nagyobb, mint a húzások száma, a két eloszlás alig különbözik.",
    legend: [["box", "v-bar", "visszatevéssel (binomiális)"], ["box", "v-c2", "visszatevés nélkül (hipergeometrikus)"], ["line", "v-curve2", "várható érték"]],
    mount(el) {
      mountWith(el, id => slider(id + "-N", "N (összes golyó)", 4, 40, 1, 10) + slider(id + "-K", "K (piros golyó)", 1, 39, 1, 4) + slider(id + "-n", "n (húzások száma)", 1, 10, 1, 3) + slider(id + "-k", "k (kiemelt érték)", 0, 10, 1, 1), (get, out) => {
        const N = get("N"), K2 = Math.min(get("K"), N - 1), n = Math.min(get("n"), N), k = Math.min(get("k"), n); out("N", String(N)); out("K", String(K2)); out("n", String(n)); out("k", String(k));
        const p = K2 / N, bin = [], hyp = [];
        for (let i = 0; i <= n; i++) { bin.push(C(n, i) * Math.pow(p, i) * Math.pow(1 - p, n - i)); hyp.push(C(K2, i) * C(N - K2, n - i) / C(N, n)); }
        const ymax = Math.max(0.1, Math.ceil(Math.max(...bin, ...hyp) * 10 + 0.5) / 10), b = box(-0.7, n + 0.7, -ymax * 0.09, ymax, 560, 340);
        let s = '<text class="v-lbl v-axname" x="40" y="18">P(X = k)</text>'; for (let y = 0.1; y <= ymax + 1e-9; y += 0.1) s += line(0, b.py(y), b.w, b.py(y), "v-grid") + svgText(4, b.py(y) + 16, fmt(y, 1), "v-lbl");
        s += line(0, b.py(0), b.w, b.py(0), "v-axis"); const bw = Math.min(26, (b.px(1) - b.px(0)) * 0.38);
        for (let i = 0; i <= n; i++) { s += (i === k ? rect(b.px(i) - bw - 6, 24, 2 * bw + 12, b.h - 24, "v-cell-par", 4) : "") + rect(b.px(i) - bw, b.py(bin[i]), bw, b.py(0) - b.py(bin[i]), "v-bar") + rect(b.px(i), b.py(hyp[i]), bw, b.py(0) - b.py(hyp[i]), "v-c2") + svgText(b.px(i), b.h - 6, String(i), "v-lbl", "middle"); }
        s += line(b.px(n * p), 0, b.px(n * p), b.py(0), "v-curve2");
        return [svgWrap(s, 560, 340, "A két eloszlás oszlopdiagramja"),
          "N = " + N + ", K = " + K2 + " piros, n = " + n + " húzás; vízszintesen a kihúzott pirosak száma (k). P(X = " + k + "): visszatevéssel " + K("\\binom{" + n + "}{" + k + "}\\left(\\tfrac{" + K2 + "}{" + N + "}\\right)^{" + k + "}\\left(\\tfrac{" + (N - K2) + "}{" + N + "}\\right)^{" + (n - k) + "}\\approx" + kn(bin[k], 4)) + ", visszatevés nélkül " + K("\\frac{\\binom{" + K2 + "}{" + k + "}\\binom{" + (N - K2) + "}{" + (n - k) + "}}{\\binom{" + N + "}{" + n + "}}\\approx" + kn(hyp[k], 4)) + ". Várható érték mindkettőnél " + K("n\\cdot\\frac KN=" + kn(n * p, 3)) + "."];
      });
    }
  };
  V["eloszlasok"] = [V["eloszlasok"], CMP];

  /* ---- a korábbi ábrák magyarázata és jelmagyarázata ---- */
  const ADD = {
    alapfuggvenyek: { note: "Minden alapfüggvénynél nézd meg: hol metszi a tengelyeket, merre halad (nő vagy csökken), van-e legkisebb vagy legnagyobb értéke, és szimmetrikus-e. Ezeket a tulajdonságokat a transzformációk csak eltolják vagy nyújtják." },
    transzformaciok: { note: "A zárójelen belüli változás ($x-c$) vízszintesen hat, és „fordítva”: $f(x-c)$ jobbra tol. A zárójelen kívüli változás függőlegesen hat: $a$ nyújt (negatív $a$ tükröz is), $d$ felfelé vagy lefelé tol.", legend: [["line", "v-curve2", "f (alapfüggvény)"], ["line", "v-curve", "g (transzformált)"]] },
    derivalt: { note: "A differenciahányados a szelő meredeksége. Ahogy $h\\to0$, a második pont rácsúszik az elsőre, a szelő az érintőhöz közelít, a meredekség pedig a deriválthoz: $f'(a)=\\lim\\limits_{h\\to0}\\frac{f(a+h)-f(a)}h$.", legend: [["line", "v-curve", "f(x) = x²"], ["line", "v-acc", "szelő"], ["line", "v-curve2", "érintő"], ["dot", "v-pt", "(a; f(a))"], ["dot", "v-pt2", "(a + h; f(a + h))"]] },
    fuggvenyvizsgalat: { note: "Ahol az érintő emelkedik ($f'>0$), ott a függvény nő; ahol süllyed ($f'<0$), ott csökken. A vízszintes érintő ($f'=0$) helyén akkor van szélsőérték, ha a derivált ott előjelet vált.", legend: [["line", "v-curve", "f(x) = x³ − 3x + 1"], ["line", "v-acc", "érintő"], ["dot", "v-pt2", "helyi szélsőérték"]] },
    integral: { note: "Az alsó összeg téglalapjai a görbe alatt, a felső összegéi fölötte maradnak, így a pontos terület mindig a kettő közé esik. A téglalapok számát növelve a két összeg különbsége 0-hoz tart – ez a határozott integrál.", legend: [["box", "v-upper", "felső összeg téglalapjai"], ["box", "v-lower", "alsó összeg téglalapjai"], ["line", "v-curve", "f(x) = x²"]] },
    szogfuggvenyek: { note: "A koszinusz a pont vízszintes, a szinusz a függőleges koordinátája, ezért az előjelük a síknegyedtől függ. A derékszögű háromszögből közvetlenül látszik a $\\sin^2\\alpha+\\cos^2\\alpha=1$ összefüggés.", legend: [["line", "v-cos", "cos α"], ["line", "v-sin", "sin α"], ["line", "v-acc", "az elforgatott egységvektor"]] },
    "kor-geometria": { note: "A kerületi szög a középponti szög fele, ha ugyanahhoz az ívhez tartoznak; ezért az ív minden pontjából ugyanakkora szögben látszik a húr. Ha a középponti szög 180°, a kerületi szög 90° – ez a Thalész-tétel.", legend: [["line", "v-acc", "kerületi szög szárai"], ["line", "v-curve2", "középponti szög szárai"]] },
    valoszinuseg: { note: "Kevés dobásnál a relatív gyakoriság nagyon ingadozik, sok dobás után egyre közelebb marad az elméleti valószínűséghez. A valószínűség tehát nem azt mondja meg, mi lesz a következő dobás, hanem hogy hosszú távon milyen arány várható.", legend: [["line", "v-acc", "relatív gyakoriság"], ["line", "v-curve2", "valószínűség: 1/6"]] },
    eloszlasok: { note: "Az oszlopok magassága $P(X=k)$, összegük 1. Az eloszlás a várható érték ($np$) körül a legmagasabb; $p=0{,}5$ esetén szimmetrikus, egyébként „ferde”.", legend: [["box", "v-bar", "P(X = k)"], ["line", "v-curve2", "várható érték: np"]] },
    halmazok: { note: "Metszetnél mindkét feltételnek, uniónál legalább az egyiknek kell teljesülnie, a különbségnél az elsőnek igen, a másodiknak nem. A határvonal típusa a ≤ és < különbségét mutatja.", legend: [["box", "v-fill", "a halmaz pontjai"], ["line", "v-bd", "a határ hozzátartozik"], ["line", "v-bd-open", "a határ nem tartozik hozzá"]] },
    "binomialis-tetel": { note: "A háromszög $n$-edik sora az $(a+b)^n$ kifejtésének együtthatóit adja, a $k$-adik elem $\\binom nk$. A két szomszédos elem összege adja az alattuk lévőt: $\\binom nk=\\binom{n-1}{k-1}+\\binom{n-1}k$.", legend: [["box", "v-cell-sel", "a kiválasztott elem"], ["box", "v-cell-par", "a két összeadandó a fölötte lévő sorban"]] },
    logaritmus: { note: "Egy $(x;y)$ pont az exponenciális grafikonon pontosan akkor van, ha az $(y;x)$ a logaritmuson: $a^x=y\\iff\\log_a y=x$. Ezért a logaritmus csak pozitív számokra értelmezett, és értéke bármilyen valós szám lehet.", legend: [["line", "v-curve", "y = aˣ"], ["line", "v-acc", "y = logₐ x"], ["line", "v-curve2", "y = x"], ["dot", "v-pt", "egymás tükörképei"]] },
    masodfoku: { note: "A zérushelyek a parabola és az x tengely metszéspontjai, a megoldóképlet gyök alatti része, a diszkrimináns dönti el a számukat. A csúcspont első koordinátája $-\\frac b{2a}$, a két gyök számtani közepe.", legend: [["line", "v-curve", "y = ax² + bx + c"], ["dot", "v-pt", "zérushely"], ["dot", "v-pt2", "csúcspont"]] },
    "trig-egyenletek": { note: "Egy perióduson belül általában két megoldás van, mert a vízszintes egyenes kétszer metszi a görbét; utána minden megoldás periódusonként ismétlődik ($+2k\\pi$). $|c|>1$ esetén nincs metszéspont.", legend: [["line", "v-curve", "sin x vagy cos x"], ["line", "v-acc", "y = c"], ["dot", "v-pt", "megoldás"]] },
    "fuggveny-fogalom": { note: "Az inverz a hozzárendelést megfordítja: ha $f(x_0)=y_0$, akkor $f^{-1}(y_0)=x_0$. Csak kölcsönösen egyértelmű függvénynek van inverze – ezért kell az $x^2+1$-et az $x\\ge0$ részre szűkíteni.", legend: [["line", "v-curve", "f"], ["line", "v-acc", "f⁻¹"], ["line", "v-curve2", "y = x"], ["dot", "v-pt", "pont és tükörképe"]] },
    "szamtani-mertani": { note: "Számtani sorozatnál a pontok egy egyenesre esnek (mindig ugyanannyit adunk hozzá), mértaninál a növekedés egyre gyorsul vagy lassul (mindig ugyanannyiszorosára változik). Negatív hányadosnál az előjel váltakozik.", legend: [["dot", "v-pt", "a sorozat tagjai (aₙ)"]] },
    "vegtelen-sor": { note: "Ha $|q|<1$, minden újabb tag egyre kevesebbet ad hozzá az összeghez, ezért a részletösszegek egy határértékhez tartanak: $S=\\frac{a_1}{1-q}$. Ha $|q|\\ge1$, a részletösszegek nem tartanak véges számhoz.", legend: [["box", "v-bar", "Sₙ részletösszeg"], ["line", "v-acc", "a sor összege"]] },
    ponthalmazok: { note: "A parabola definíció szerint azoknak a pontoknak a halmaza, amelyek egy ponttól (fókusz) és egy egyenestől (vezéregyenes) egyenlő távolságra vannak. A két színes szakasz hossza a csúszka bármely állásánál egyenlő.", legend: [["line", "v-curve", "parabola"], ["line", "v-acc", "vezéregyenes"], ["line", "v-sin", "P és a fókusz távolsága"], ["line", "v-cos", "P és a vezéregyenes távolsága"]] },
    hasonlosag: { note: "A középpontos hasonlóság minden szakaszt λ-szorosára nyújt, a szögeket megtartja. A terület két irányban nyúlik, ezért λ²-szeres, a térfogat három irányban, ezért λ³-szoros lesz.", legend: [["box", "v-poly", "eredeti háromszög"], ["box", "v-poly2", "a kép"], ["line", "v-grid-strong", "a középpontból húzott sugarak"]] },
    "stat-mutatok": { note: "Az átlag minden adatot figyelembe vesz, ezért egy szélsőséges érték elhúzza; a medián csak a sorrendtől függ, ezért „robusztus”. Ferde eloszlásnál vagy kiugró értéknél a medián jobban jellemzi a tipikus értéket.", legend: [["box", "v-box", "doboz: Q₁-től Q₃-ig"], ["line", "v-curve", "medián, minimum és maximum"], ["dot", "v-pt2", "adat"]] },
    hatarertek: { note: "A határérték a pont környezetéről szól, nem magáról a pontról: a függvény a 2-ben nem értelmezett, mégis van határértéke. A végtelenben vett határérték a vízszintes aszimptotát adja.", legend: [["line", "v-curve", "a függvény grafikonja"], ["line", "v-curve2", "aszimptota"], ["dot", "v-pt", "közelítő pontok"], ["dot", "v-pt2", "hiányzó pont"]] },
    sorozatok: { note: "Bármilyen keskeny sávot választunk ($\\varepsilon$), egy küszöbindex után a sorozat összes tagja a sávban marad. Kisebb $\\varepsilon$-hoz nagyobb küszöbindex tartozik – ez a konvergencia definíciója.", legend: [["box", "v-fill", "A ± ε sáv"], ["line", "v-acc", "határérték (A)"], ["dot", "v-pt", "tag a sávon belül"], ["dot", "v-pt2", "tag a sávon kívül"]] },
    penzugy: { note: "Kamatos kamatnál a tőke évente $q=1+\\frac p{100}$-szorosára nő, így az egyenlegek mértani sorozatot alkotnak. Gyűjtőjáradéknál minden befizetés más ideig kamatozik, ezért az egyenleg egy mértani sorozat összege.", legend: [["box", "v-cell-par", "befizetett összeg"], ["box", "v-bar", "kamat"]] },
    "sin-cos-tetel": { note: "A koszinusztétel a Pitagorasz-tétel általánosítása: a $-2ab\\cos\\gamma$ tag hegyesszögnél csökkenti, tompaszögnél növeli $c^2$-et. Ha két oldalt és a közbezárt szöget ismerjük, a háromszög egyértelmű, és minden adata kiszámolható." },
    "koord-pont-egyenes": { note: "Az $y=mx+b$ egyenesnél $m$ azt mutatja, mennyit emelkedik az egyenes, ha 1-et lépünk jobbra; merőleges egyenesek meredekségének szorzata −1. A pont és az egyenes távolsága a merőleges szakasz hossza.", legend: [["line", "v-curve", "az egyenes"], ["line", "v-acc", "merőleges szakasz"], ["dot", "v-pt", "P pont"], ["dot", "v-pt2", "talppont"]] }
  };
  Object.keys(ADD).forEach(k => { const v = Array.isArray(V[k]) ? V[k][0] : V[k]; if (v) Object.assign(v, ADD[k]); });

  /* ---- új szemléltetések: monotonitás és korlátosság, konvexitás, szórás, feltételes valószínűség ---- */
  const MSEQ = {
    a: { t: "aₙ = n/(n + 1)", tex: "a_n=\\frac n{n+1}", f: n => n / (n + 1), lo: 0.5, loA: true, hi: 1, hiA: false, mono: "szigorúan növekvő",
      txt: "Szigorúan nő, ezért az <strong>első tag (0,5) alsó korlát</strong> – sőt a legnagyobb alsó korlát, és a sorozat fel is veszi. A tagok egyre közelebb kerülnek az 1-hez, de nem érik el: az 1 a legkisebb felső korlát. Monoton és korlátos, ezért konvergens (határértéke 1)." },
    b: { t: "aₙ = 1 + 3/n", tex: "a_n=1+\\frac3n", f: n => 1 + 3 / n, lo: 1, loA: false, hi: 4, hiA: true, mono: "szigorúan csökkenő",
      txt: "Szigorúan csökken, ezért az <strong>első tag (4) felső korlát</strong> – a legkisebb felső korlát. Alulról az 1 korlátozza, amelyet sosem ér el. Monoton és korlátos, ezért konvergens (határértéke 1)." },
    c: { t: "aₙ = √n", tex: "a_n=\\sqrt n", f: n => Math.sqrt(n), lo: 1, loA: true, hi: null, mono: "szigorúan növekvő",
      txt: "Szigorúan nő, így az <strong>első tag (1) alsó korlát</strong>. Felülről viszont nem korlátos: bármilyen K számot választasz, elég nagy n-re √n > K (n > K² esetén). Ezért nem is konvergens." },
    d: { t: "aₙ = (−1)ⁿ/n", tex: "a_n=\\frac{(-1)^n}n", f: n => (n % 2 ? -1 : 1) / n, lo: -1, loA: true, hi: 0.5, hiA: true, mono: "nem monoton (váltakozó előjelű)",
      txt: "Nem monoton, ezért az első tag csak az egyik korlát: az alsó korlát a₁ = −1, a felső a második tag, a₂ = 0,5. Korlátos, és a tagok a 0-hoz tartanak (konvergens), pedig nem monoton – a monotonitás nem feltétele a konvergenciának." },
    e: { t: "aₙ = (−1)ⁿ", tex: "a_n=(-1)^n", f: n => n % 2 ? -1 : 1, lo: -1, loA: true, hi: 1, hiA: true, mono: "nem monoton",
      txt: "Korlátos (−1 ≤ aₙ ≤ 1), mégsem konvergens: a tagok két érték között ugrálnak. A korlátosság szükséges, de nem elégséges feltétele a konvergenciának." }
  };
  const MONO = {
    title: "monotonitás és korlátosság: hol vannak a korlátok, és mikor az első tag az egyik közülük",
    note: "Monoton sorozatnál az első tag mindig az egyik korlát: növekvőnél a legnagyobb alsó korlát, csökkenőnél a legkisebb felső korlát. A másik korlátot külön kell megkeresni – és lehet, hogy nincs is (√n). Monoton és korlátos sorozat mindig konvergens.",
    legend: [["dot", "v-pt-sel", "az első tag (a₁)"], ["line", "v-bd", "korlát, amelyet a sorozat fel is vesz"], ["line", "v-bd-open", "korlát, amelyet nem ér el"], ["box", "v-fill", "a sáv, amelyben minden tag benne van"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "s", "Sorozat", Object.keys(MSEQ).map(k => [k, MSEQ[k].t]), "a") + slider(id + "-n", "ábrázolt tagok száma", 6, 30, 1, 15), (get, out) => {
        const S = MSEQ[get("s")], M = get("n"); out("n", String(M));
        const vals = []; for (let n = 1; n <= M; n++) vals.push(S.f(n));
        const top = S.hi === null ? Math.max(...vals) : Math.max(S.hi, ...vals), bot = Math.min(S.lo, ...vals), R = (top - bot) || 1;
        const lo = bot - R * 0.22, hi = top + R * 0.13, b = box(0, M + 1, lo, hi, 560, 340), sx = M > 15 ? 5 : 1, sy = niceStep(hi - lo);
        let s = "", tx = "";
        if (S.hi !== null) s += '<rect class="v-fill" x="0" y="' + b.py(S.hi).toFixed(1) + '" width="' + b.w + '" height="' + (b.py(S.lo) - b.py(S.hi)).toFixed(1) + '"/>';
        else s += '<rect class="v-fill" x="0" y="0" width="' + b.w + '" height="' + b.py(S.lo).toFixed(1) + '"/>';
        /* saját tengely: a vízszintes feliratok mindig alul, hogy a pontok ne takarják őket; a feliratok a vonalak fölé kerülnek */
        for (let x = sx; x <= M; x += sx) { s += '<line class="v-grid" x1="' + b.px(x).toFixed(1) + '" y1="0" x2="' + b.px(x).toFixed(1) + '" y2="' + b.h + '"/>'; tx += '<text class="v-lbl" x="' + b.px(x).toFixed(1) + '" y="' + (b.h - 6) + '" text-anchor="middle">' + x + "</text>"; }
        for (let y = Math.ceil(lo / sy) * sy; y <= hi + 1e-9; y += sy) { const py = b.py(y); if (py < 26 || py > b.h - 24) continue; s += '<line class="v-grid" x1="0" y1="' + py.toFixed(1) + '" x2="' + b.w + '" y2="' + py.toFixed(1) + '"/>'; tx += '<text class="v-lbl" x="4" y="' + (py + 5).toFixed(1) + '">' + fmt(y) + "</text>"; }
        if (lo < 0 && hi > 0) s += '<line class="v-axis" x1="0" y1="' + b.py(0).toFixed(1) + '" x2="' + b.w + '" y2="' + b.py(0).toFixed(1) + '"/>';
        s += seg(b, 0, S.lo, M + 1, S.lo, S.loA ? "v-bd" : "v-bd-open");
        if (S.hi !== null) s += seg(b, 0, S.hi, M + 1, S.hi, S.hiA ? "v-bd" : "v-bd-open");
        s += tx + '<text class="v-lbl v-axname" x="' + (b.w - 6) + '" y="' + (b.h - 26) + '" text-anchor="end">n</text><text class="v-lbl v-axname" x="40" y="18">aₙ</text>';
        s += '<text class="v-lbl" x="' + (b.w / 2) + '" y="' + (b.py(S.lo) + 19).toFixed(1) + '" text-anchor="middle">alsó korlát: ' + fmt(S.lo) + "</text>";
        if (S.hi !== null) s += '<text class="v-lbl" x="' + (b.w / 2) + '" y="' + (b.py(S.hi) - 8).toFixed(1) + '" text-anchor="middle">felső korlát: ' + fmt(S.hi) + "</text>";
        vals.forEach((v, i) => { s += pt(b, i + 1, v, i ? "v-pt" : "v-pt-sel", i ? 4 : 6.5); });
        s += '<text class="v-lbl v-big" x="' + (b.px(1) + 12).toFixed(1) + '" y="' + (b.py(vals[0]) + 25).toFixed(1) + '">a₁</text>';
        return [svgWrap(s, 560, 340, "A sorozat első " + M + " tagja és a korlátai"),
          "<strong>" + K(S.tex) + "</strong>, " + S.mono + ". " + S.txt];
      });
    }
  };
  V["sorozatok"] = [MONO].concat(V["sorozatok"]);

  const CVX = {
    x2: { t: "f(x) = x²", f: x => x * x, d: [-3, 3], bx: [-3.3, 3.3, -1, 9.6] },
    sqrt: { t: "f(x) = √x", f: x => Math.sqrt(x), d: [0, 9], bx: [-0.6, 9.6, -0.6, 3.6] },
    exp: { t: "f(x) = 2ˣ", f: x => Math.pow(2, x), d: [-3, 3], bx: [-3.3, 3.3, -0.6, 8.6] },
    cub: { t: "f(x) = x³ − 3x", f: x => x * x * x - 3 * x, d: [-2.3, 2.3], bx: [-2.6, 2.6, -6, 6] }
  };
  const CONVEX = {
    title: "konvexitás: hol halad a két pontot összekötő húr a grafikonhoz képest",
    note: "Konvex függvénynél bármely két pontot összekötő húr a grafikon fölött halad (a grafikon „tál” alakú), konkávnál alatta. Ha a húr metszi a grafikont, a két végpont között vált a görbület – ott inflexiós pont van.",
    legend: [["line", "v-curve", "a függvény grafikonja"], ["line", "v-acc", "húr"], ["box", "v-fill", "a húr és a grafikon közötti rész"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "f", "Függvény", Object.keys(CVX).map(k => [k, CVX[k].t]), "x2") + slider(id + "-p", "a húr bal végpontja", 0, 1, 0.01, 0.12) + slider(id + "-q", "a húr jobb végpontja", 0, 1, 0.01, 0.8), (get, out) => {
        const F = CVX[get("f")], at = t => F.d[0] + (F.d[1] - F.d[0]) * t;
        let x1 = at(get("p")), x2 = at(get("q")); if (x1 > x2) { const t = x1; x1 = x2; x2 = t; }
        out("p", "x₁ = " + fmt(at(get("p")), 2)); out("q", "x₂ = " + fmt(at(get("q")), 2));
        const b = box(F.bx[0], F.bx[1], F.bx[2], F.bx[3], 540, 380), y1 = F.f(x1), y2 = F.f(x2);
        const ch = x => y1 + (y2 - y1) * (x - x1) / (x2 - x1);
        let s = axes(b, 1) + curve(b, F.f, "v-curve", F.d[0], F.d[1]), verdict;
        if (x2 - x1 < 0.05) verdict = "A két végpont túl közel van egymáshoz – húzd szét őket.";
        else {
          let poly = "", up = true, down = true;
          for (let i = 0; i <= 80; i++) { const x = x1 + (x2 - x1) * i / 80, df = ch(x) - F.f(x); if (df < -1e-9) up = false; if (df > 1e-9) down = false; poly += b.px(x).toFixed(1) + "," + b.py(F.f(x)).toFixed(1) + " "; }
          s += '<polygon class="v-fill" points="' + poly + b.px(x1).toFixed(1) + "," + b.py(y1).toFixed(1) + '"/>' + seg(b, x1, y1, x2, y2, "v-acc") + pt(b, x1, y1) + pt(b, x2, y2);
          verdict = up ? "A húr a grafikon <strong>fölött</strong> halad, tehát a függvény az [" + fmt(x1) + "; " + fmt(x2) + "] intervallumon <strong>konvex</strong>."
            : down ? "A húr a grafikon <strong>alatt</strong> halad, tehát a függvény az [" + fmt(x1) + "; " + fmt(x2) + "] intervallumon <strong>konkáv</strong>."
            : "A húr <strong>metszi</strong> a grafikont: az [" + fmt(x1) + "; " + fmt(x2) + "] intervallumon a függvény se nem konvex, se nem konkáv – közben vált a görbület (inflexiós pont).";
        }
        return [svgWrap(s, 540, 380, "A függvény grafikonja és egy húrja"), "<strong>" + F.t + "</strong>. " + verdict];
      });
    }
  };
  V["fuggveny-jellemzes"] = [].concat(V["fuggveny-jellemzes"], CONVEX);

  const SDEV = {
    a: { t: "kevés kiugró adat", d: [-3, 0, 0, 0, 0, 0, 0, 3] },
    b: { t: "egyenletesen szétszórt", d: [-3, -2, -1, 0, 0, 1, 2, 3] },
    c: { t: "két csoport a széleken", d: [-3, -3, -3, -3, 3, 3, 3, 3] }
  };
  const SIGMA = {
    title: "a szórás az átlagtól mért eltérések négyzetes közepe: minél távolabb vannak az adatok az átlagtól, annál nagyobb",
    note: "A három adatsor átlaga (6) és terjedelme is ugyanaz, a szórásuk mégis más: a szórás minden adat eltérését figyelembe veszi. Ha minden eltérést ugyanannyiszorosára nyújtasz, a szórás is ennyiszeresére nő – az átlag közben nem változik.",
    legend: [["dot", "v-pt", "adat"], ["line", "v-acc", "eltérés az átlagtól"], ["line", "v-curve2", "átlag"], ["box", "v-fill", "átlag ± szórás"]],
    mount(el) {
      mountWith(el, id => selectCtl(id, "d", "Adatsor", Object.keys(SDEV).map(k => [k, SDEV[k].t]), "b") + slider(id + "-k", "az eltérések nyújtása", 0, 1.5, 0.25, 1), (get, out) => {
        const D = SDEV[get("d")], k = get("k"); out("k", fmt(k) + "×");
        const xs = D.d.map(v => 6 + k * v), n = xs.length, mean = xs.reduce((a, v) => a + v, 0) / n;
        const dev = xs.map(v => v - mean), sq = dev.reduce((a, v) => a + v * v, 0), sig = Math.sqrt(sq / n), mad = dev.reduce((a, v) => a + Math.abs(v), 0) / n;
        const b = box(0, n + 1, 0, 12, 560, 330);
        let s = '<rect class="v-fill" x="0" y="' + b.py(mean + sig).toFixed(1) + '" width="' + b.w + '" height="' + (b.py(mean - sig) - b.py(mean + sig)).toFixed(1) + '"/>' + axes2(b, 1, 2, ["adat", "érték"]) + seg(b, 0, mean, n + 1, mean, "v-curve2");
        xs.forEach((v, i) => { if (Math.abs(v - mean) > 1e-9) s += seg(b, i + 1, mean, i + 1, v, "v-acc"); s += pt(b, i + 1, v); });
        const f = v => fmt(v, 2);
        return [svgWrap(s, 560, 330, "Az adatok, az átlag és az eltérések"),
          "Adatok: " + xs.map(v => f(v)).join("; ") + ". Átlag: <strong>" + f(mean) + "</strong>. Eltérések: " + dev.map(v => f(v)).join("; ") + " (összegük mindig 0). Négyzetük összege " + f(sq) + ", ennek " + n + "-ed része " + f(sq / n) + ", ebből gyököt vonva a szórás <strong>σ = " + f(sig) + "</strong>. Átlagos abszolút eltérés: " + f(mad) + " (legfeljebb akkora, mint a szórás)."];
      });
    }
  };
  V["stat-mutatok"] = [].concat(V["stat-mutatok"], SIGMA);

  const COND = {
    title: "feltételes valószínűség területtel: a feltétel leszűkíti az eseményteret",
    note: "A négyzet területe 1 (a teljes eseménytér). $P(A\\mid B)$-nél csak a bal oldali, $B$-hez tartozó sávot nézzük: annak mekkora részét tölti ki $A$. A bal alsó, kiemelt téglalap területe a szorzási szabály: $P(AB)=P(B)\\cdot P(A\\mid B)$. Ha a két sávban ugyanolyan magas az $A$ rész, az $A$ független $B$-től.",
    legend: [["box", "v-upper", "B (a feltétel)"], ["box", "v-bar", "A és B együtt"], ["box", "v-lower", "A, de nem B"]],
    mount(el) {
      mountWith(el, id => slider(id + "-b", "P(B)", 0.1, 0.9, 0.05, 0.4) + slider(id + "-x", "P(A | B)", 0, 1, 0.05, 0.75) + slider(id + "-y", "P(A | nem B)", 0, 1, 0.05, 0.25), (get, out) => {
        const pB = get("b"), pAB = get("x"), pAn = get("y");
        out("b", fmt(pB)); out("x", fmt(pAB)); out("y", fmt(pAn));
        const S = 290, X0 = 128, Y0 = 22, wB = S * pB, r = (x, y, w, h, c) => '<rect class="' + c + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.max(0, w).toFixed(1) + '" height="' + Math.max(0, h).toFixed(1) + '"/>';
        const t = (x, y, txt, cls, a) => '<text class="' + (cls || "v-lbl") + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (a || "middle") + '">' + txt + "</text>";
        let s = r(X0, Y0, S, S, "v-set") + r(X0, Y0, wB, S, "v-upper");
        s += r(X0, Y0 + S * (1 - pAB), wB, S * pAB, "v-bar") + r(X0 + wB, Y0 + S * (1 - pAn), S - wB, S * pAn, "v-lower");
        s += '<line class="v-axis" x1="' + (X0 + wB).toFixed(1) + '" y1="' + Y0 + '" x2="' + (X0 + wB).toFixed(1) + '" y2="' + (Y0 + S) + '"/>';
        s += t(X0 + wB / 2, Y0 + S + 22, "B", "v-lbl v-big") + t(X0 + wB + (S - wB) / 2, Y0 + S + 22, "nem B", "v-lbl");
        s += t(X0 + wB / 2, Y0 + S + 40, "szélesség " + fmt(pB)) + t(X0 + wB + (S - wB) / 2, Y0 + S + 40, "szélesség " + fmt(1 - pB, 2));
        const t2 = (x, y, a, l1, l2) => '<text class="v-lbl" x="' + x.toFixed(1) + '" y="' + (y - 5).toFixed(1) + '" text-anchor="' + a + '"><tspan x="' + x.toFixed(1) + '">' + l1 + '</tspan><tspan x="' + x.toFixed(1) + '" dy="1.25em">' + l2 + "</tspan></text>";
        s += t2(X0 - 10, Y0 + S * (1 - pAB / 2), "end", "P(A | B)", "= " + fmt(pAB)) + t2(X0 + S + 10, Y0 + S * (1 - pAn / 2), "start", "P(A | nem B)", "= " + fmt(pAn));
        const PAB = pB * pAB, PA = PAB + (1 - pB) * pAn, f = v => fmt(v, 3);
        const bayes = PA > 0 ? " Visszafelé: " + K("P(B\\mid A)=\\dfrac{P(AB)}{P(A)}") + " = " + f(PAB / PA) + " – ez általában nem egyenlő P(A | B)-vel." : "";
        return [svgWrap(s, 560, 360, "Területmodell: a négyzet a teljes eseménytér, a bal sáv a B esemény"),
          K("P(AB)=P(B)\\cdot P(A\\mid B)") + " = " + fmt(pB) + " · " + fmt(pAB) + " = <strong>" + f(PAB) + "</strong> (a bal alsó, kiemelt téglalap területe). Az A esemény teljes valószínűsége a két A rész összege: P(A) = " + f(PAB) + " + " + f((1 - pB) * pAn) + " = <strong>" + f(PA) + "</strong>." + bayes + (Math.abs(pAB - pAn) < 1e-9 ? " Most P(A | B) = P(A | nem B), tehát <strong>A és B független</strong>." : "")];
      });
    }
  };
  V["valoszinuseg"] = [].concat(V["valoszinuseg"], COND);
  /* ---- jelmagyarázat: a V[id].legend elemei az ábra alá kerülnek ---- */
  // elem: [típus, CSS-osztály, felirat]; típus: "line" (vonal), "box" (kitöltött terület), "dot" (pont)
  function legendHTML(items) {
    return '<ul class="v-legend ui" aria-label="Jelmagyarázat">' + items.map(it => {
      const t = it[0], c = it[1];
      const sw = t === "dot" ? '<circle class="' + c + '" cx="13" cy="8" r="5"/>' : t === "box" ? '<rect class="' + c + '" x="2" y="2" width="22" height="12" rx="2"/>' : '<line class="' + c + '" x1="1" y1="8" x2="25" y2="8"/>';
      return '<li><svg width="26" height="16" viewBox="0 0 26 16" aria-hidden="true">' + sw + "</svg><span>" + it[2] + "</span></li>";
    }).join("") + "</ul>";
  }
  Object.keys(V).forEach(k => {
    (Array.isArray(V[k]) ? V[k] : [V[k]]).forEach(v => {
      if (!v.legend) return;
      const m = v.mount;
      v.mount = function (el) { m.call(v, el); const p = el.querySelector(".v-plot"); if (p) p.insertAdjacentHTML("afterend", legendHTML(v.legend)); };
    });
  });
  window.VISUALS = V;
})();


;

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
