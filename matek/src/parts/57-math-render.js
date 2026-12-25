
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
  // két egymás alatti tört közé levegő kell, különben a nevező és a következő számláló összeér
  const fr = l => /\\[dt]?frac/.test(l.join(""));
  const rowsTeX = (lines, punct) => "\\begin{aligned}" + lines.map((l, i) => l[0] + " &" + l[1] + " " + l[2] + (i < lines.length - 1 ? (fr(l) && fr(lines[i + 1]) ? " \\\\[.75em] " : " \\\\ ") : "")).join("") + (punct ? "\\text{" + punct + "}" : "") + "\\end{aligned}";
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
  // rövid képlet utáni írásjel nem kerülhet egyedül a következő sorba
  const glue = (h, t, p) => p && vis(t) <= 14 ? '<span class="mf-n">' + h + p + "</span>" : h + p;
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
      if (mode === "inline") return glue(tex(t, false), t, p);
      // a „magas” képlet csak akkor kerül saját sorba, ha a mondat (bekezdés) végén áll; mondat közben a sorban marad,
      // különben a mondat maradéka és a pontszám-jelvény árván, külön sorba kerülne
      const atEnd = /^\s*(<\/(p|li|div|td|dd)>|<span class="pt"|<br|$)/.test(all.slice(off + m0.length));
      const chain = chainToAligned(t, p);
      if (chain || t.length > LONG_INLINE || (tall(t) && atEnd)) return tex(t, true, p);
      if (tall(t)) return glue('<span class="mf-tall">' + tex(t, false) + "</span>", t, p);
      return glue(tex(t, false), t, p);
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

