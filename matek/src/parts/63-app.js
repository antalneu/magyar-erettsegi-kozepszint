
/* Emelt matek tanulóoldal – egyoldalas alkalmazás, hash alapú útvonalakkal.
   Nincs backend: minden haladás a böngésző localStorage-ában él. */
(function () {
  "use strict";

  const LESSONS = window.LESSONS || [];
  // Bővített tananyag (data/enrich-*.js): a meglévő leckékhez hozzáadott részek. A régi tartalom megmarad,
  // az új feladatok a lista végére kerülnek, így a feladatkulcsok (és a mentett haladás) nem változnak.
  const ENRICH = window.ENRICH || {};
  LESSONS.forEach(l => {
    const e = ENRICH[l.id]; if (!e) return;
    l.x = e;
    (e.exMeta || []).forEach((m, i) => { if (m && l.examples[i]) Object.assign(l.examples[i], m); });
    if (e.exAdd) l.examples = l.examples.concat(e.exAdd);
    (e.mistakeWhy || []).forEach((w, i) => { if (w && l.mistakes[i] != null) l.mistakes[i] = [Array.isArray(l.mistakes[i]) ? l.mistakes[i][0] : l.mistakes[i], w[0], w[1]]; });
    if (e.mistakesAdd) l.mistakes = l.mistakes.concat(e.mistakesAdd);
    (e.pMeta || []).forEach((m, i) => {
      const p = l.practice[i]; if (!p || !m) return;
      ["t", "pts", "diag", "ans"].forEach(k => { if (m[k] != null) p[k] = m[k]; });
      if (m.hints) p.hints = p.hints.concat(m.hints);
      if (m.sol) p.sol = m.sol;
    });
    if (e.pAdd) l.practice = l.practice.concat(e.pAdd);
    if (e.selfAdd) l.selfcheck = (l.selfcheck || []).concat(e.selfAdd);
  });
  // Javítások a tanári felülvizsgálat alapján (data/fix-*.js): teljes, érettségi formájú megoldás, további tipp,
  // részpontok, a kidolgozott példák szintjének újrabesorolása. Kulcs: a feladat végleges sorszáma (a pAdd után).
  const FIX = window.FIX || {};
  LESSONS.forEach(l => {
    const f = FIX[l.id]; if (!f) return;
    Object.entries(f.p || {}).forEach(([i, m]) => {
      const p = l.practice[+i]; if (!p) return;
      if (m.hints) p.hints = p.hints.concat(m.hints);
      if (m.sol) p.sol = m.sol;
      if (m.ans) p.sol = p.sol + "<p><strong>Válasz:</strong> " + m.ans + "</p>";
      if (m.pts) p.pts = m.pts;
      if (m.t) p.t = m.t;
    });
    Object.entries(f.exLvl || {}).forEach(([i, v]) => { if (l.examples[+i]) l.examples[+i].lvl = v; });
    if (f.exAdd) l.examples = l.examples.concat(f.exAdd);
    if (f.pAdd) l.practice = l.practice.concat(f.pAdd);
  });
  const REQS = (window.REQS || []).map(([id, sec, secTitle, level, text]) => ({ id, sec, secTitle, level, text, topic: "t" + id[0] }));
  const REQ = Object.fromEntries(REQS.map(r => [r.id, r]));
  const TOPICS = window.TOPICS || [];
  const BY_ID = Object.fromEntries(LESSONS.map(l => [l.id, l]));
  const PATH = TOPICS.flatMap(t => LESSONS.filter(l => l.topic === t.id));
  // Előismeretek: mi épül mire. A „kemény” kapcsolatok a tanulási terv sorrendjét is alakítják (a tananyag maga a hivatalos
  // követelmények sorrendjében marad); a PREREQ_SOFT csak a lecke Áttekintésében jelenik meg („Előtte érdemes átnézni”).
  const PREREQ = {
    "szamossag": ["szamhalmazok"], "binomialis-tetel": ["kombinatorika"], "logaritmus": ["hatvany-gyok"],
    "exp-log-egyenletek": ["logaritmus"], "szogfuggvenyek": ["kor-geometria"], "trig-egyenletek": ["szogfuggvenyek"],
    "alapfuggvenyek": ["fuggveny-fogalom", "szogfuggvenyek"], "derivalt": ["hatarertek", "szogfuggvenyek"], "fuggvenyvizsgalat": ["derivalt"],
    "integral": ["derivalt"], "szamtani-mertani": ["sorozatok"], "vegtelen-sor": ["szamtani-mertani"], "penzugy": ["szamtani-mertani"],
    "vektorok": ["szogfuggvenyek"], "sin-cos-tetel": ["szogfuggvenyek", "haromszogek"], "koord-kor-parabola": ["koord-pont-egyenes"],
    "valoszinuseg": ["kombinatorika"], "eloszlasok": ["valoszinuseg"], "stat-mutatok": ["stat-abrazolas"]
  };
  const PREREQ_SOFT = { "logaritmus": ["alapfuggvenyek"], "masodfoku": ["algebrai-kifejezesek"], "egyenlotlensegek": ["masodfoku"], "terfogat": ["terulet"] };
  // javasolt tanulási sorrend: a tananyag sorrendje, de minden lecke elé kerülnek a (kemény) előismeretei
  const STUDY_ORDER = (() => {
    const out = [], seen = new Set();
    const place = id => { if (seen.has(id) || !LESSONS.some(l => l.id === id)) return; seen.add(id); (PREREQ[id] || []).forEach(place); out.push(id); };
    PATH.forEach(l => place(l.id));
    return out.map(id => LESSONS.find(l => l.id === id));
  })();
  TOPICS.forEach(t => { LESSONS.filter(l => l.topic === t.id).forEach((l, i) => { l.num = t.num + "." + (i + 1); }); });
  PATH.forEach((l, i) => { l.index = i + 1; });
  // minden gyakorlófeladat egy kulccsal: leckeazonosító:sorszám
  const PROBLEMS = PATH.flatMap(l => (l.practice || []).map((p, i) => ({ key: l.id + ":" + i, lesson: l, p, i })));
  const PROB = Object.fromEntries(PROBLEMS.map(x => [x.key, x]));
  // a képlet- és fogalomkártyák (Képlettár, a lecke összefoglalója): azonosító „leckeazonosító:sorszám”
  const CARDS = PATH.flatMap(l => (l.cards || []).map((c, i) => ({ key: l.id + ":" + i, lesson: l, c })));
  const CARD = Object.fromEntries(CARDS.map(x => [x.key, x]));

  const STATUS = ["Még nem kezdted", "Tanulom", "Gyakorlom", "Kész"];
  const LVL = { 1: "Alapozó", 2: "Közepes", 3: "Érettségi szint", 4: "16 pontos (II. rész)" }; // ugyanaz a három szint, mint a kidolgozott példáknál
  // A 7 régi lépés (emm.steps, emm.laststep): a mentett alak nem változik, a lecke hat szakasza ezeket jelöli (CONTRACT §4).
  const STEPS = ["attekintes", "fogalmak", "modszer", "peldak", "hibak", "osszegzes", "gyakorlas"];
  // A régi, hat szakaszos lecke (azonosító, a hozzá tartozó lépések): csak a mentések átalakításához kell
  const SEC_OLD = [["lenyeg", ["attekintes"]], ["tananyag", ["fogalmak"]], ["igy", ["modszer", "peldak", "hibak"]], ["ellenorizd", ["osszegzes", "gyakorlas"]], ["feladatok", []], ["kapcsolodik", []]];
  const SEC_OF_OLD = Object.fromEntries([["lenyeg", "bevezetes"], ["tananyag", "fogalmak tablazat szemleltetes valasztas"], ["igy", "modszer peldak hibak"], ["ellenorizd", "osszefoglalas felidezes onellenorzes"]].flatMap(([s, o]) => (s + " " + o).split(" ").map(k => [k, s])));
  /* A lecke részei: Áttekintés, 2–5 téma (62b-temak.js), Így oldd meg, Gyakorlás, Érettségi: [azonosító, név, régi lépések, téma sorszáma] */
  const TEMAK = window.TEMAK || {};
  const lxTopics = l => TEMAK[l.id] || [];
  const lxTid = i => i ? "tananyag-" + (i + 1) : "tananyag";
  const lxSecs = l => [["lenyeg", "Áttekintés", ["attekintes"]]].concat(lxTopics(l).map((t, i) => [lxTid(i), t.r, [], i]),
    [["igy", "Így oldd meg", ["modszer"]], ["ellenorizd", "Gyakorlás", ["osszegzes", "gyakorlas"]], ["feladatok", "Érettségi", []]]);
  // melyik témában van a lecke egy adata (f fogalom, ka képletkártya, t táblázat, g ábra, p példa, h hiba, n feladat); -1: egyikben sem
  const lxAt = (l, k, i) => lxTopics(l).findIndex(t => (t[k] || []).includes(i));
  // régi fejezet-, lépés- és álnevek (URL, emm.ch, emm.laststep, diagnózis) → a lecke mai része; x: a feladat, amelyik a saját témájára mutat
  function lxAlias(l, name, x) {
    if (!name) return "";
    if (lxSecs(l).some(s => s[0] === name)) return name;
    const T = lxTopics(l), own = x ? lxAt(l, "n", x.i) : -1;
    const first = k => { if (own >= 0 && (T[own][k] || []).length) return lxTid(own); const i = T.findIndex(t => (t[k] || []).length); return i < 0 ? "" : lxTid(i); };
    switch (name) {
      case "bevezetes": case "attekintes": case "kell": return "lenyeg";
      case "fogalmak": case "kepletek": return first("f") || "tananyag";
      case "tablazat": return first("t") || "igy";
      case "szemleltetes": return first("g") || "tananyag";
      case "peldak": return first("p") || "igy";
      case "hibak": return first("h") || "igy";
      case "modszer": case "valasztas": return "igy";
      case "osszefoglalas": case "osszegzes": case "osszefoglalo": case "kartyak": case "felidezes": case "onellenorzes": case "gyakorlas": return "ellenorizd";
      case "erettsegi": case "kapcsolodik": case "kapcsolatok": return "feladatok";
    }
    return /^tananyag-\d+$/.test(name) ? "tananyag" : "";
  }
  const lxSecT = (l, name, x) => { const id = lxAlias(l, name, x), s = lxSecs(l).find(q => q[0] === id); return s ? s[1] : "Áttekintés"; };
  // a régi (11 fejezetes) lecke fejezetei: csak az átalakításhoz kell
  function oldChapters(l) {
    const e = l.x || {}, v = (window.VISUALS || {})[l.id];
    return ["bevezetes", "fogalmak"].concat((window.MTABLES || {})[l.id] ? ["tablazat"] : [], (Array.isArray(v) ? v.length : v) ? ["szemleltetes"] : [], (e.choose || []).length ? ["valasztas"] : [],
      ["modszer", "peldak", "hibak", "osszefoglalas"], (l.selfcheck || []).length || (l.cards || []).length ? ["felidezes"] : [], ["onellenorzes"]);
  }
  const RUN_LEN = 5;
  // Ismétlés: a közös oldalon témakörönkénti feladatgyűjtő (hivatalos feladatok PDF-ben); önállóan a hivatalos feladatok témakör szerint
  const SHARED_REVIEW = !!(window.__SITE__ && window.__SITE__.review);
  const reviewHref = (tema, lecke) => SHARED_REVIEW ? window.__SITE__.review + "?s=e" + (tema ? "&t=" + encodeURIComponent(tema) + (lecke ? "&l=" + encodeURIComponent(lecke) : "") : "") : (tema ? "#/erettsegi?tema=" + encodeURIComponent(tema) : "#/ismetles");
  const DAY = 86400000;
  const app = document.getElementById("app");
  
  /* ---------- tárolás ---------- */
  const store = {
    get(key, fallback) { try { const v = localStorage.getItem("emm." + key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
    set(key, val) { try { localStorage.setItem("emm." + key, JSON.stringify(val)); ERS.touch("e"); } catch (e) { /* tárolás nem érhető el – a lap ettől még működik */ } }
  };
  // a tárolt értékek típusát is ellenőrizzük: egy kézzel átírt vagy régi érték ne döntse össze az oldalt
  const isObj = v => v && typeof v === "object" && !Array.isArray(v);
  const objGet = k => { const v = store.get(k, {}); return isObj(v) ? v : {}; };
  /* A tárolt haladás átalakításai: ERS.migrate.register("e", <verzió>, <név>, fn) ide, a futtatás az állapot betöltése előtt. */
  /* 1. hat szakasz: az emm.ch tömbökbe bekerülnek az új szakaszazonosítók azokra a szakaszokra, amelyeknek minden régi fejezete
     szerepelt, vagy minden lépése kész. Régi azonosító nem törlődik; újrafuttatva nem változtat. */
  ERS.migrate.register("e", 1, "hat szakasz", io => {
    const ch = io.get("emm.ch"), st = io.get("emm.steps"), steps0 = isObj(st) ? st : {};
    if (!isObj(ch)) return;
    let changed = false;
    Object.keys(ch).forEach(id => {
      const a = ch[id], l = BY_ID[id]; if (!Array.isArray(a)) return;
      const old = l ? oldChapters(l) : [], d = Array.isArray(steps0[id]) ? steps0[id] : [];
      SEC_OLD.forEach(([s, ks]) => {
        if (a.includes(s)) return;
        const mine = old.filter(c => SEC_OF_OLD[c] === s);
        if ((mine.length && mine.every(c => a.includes(c))) || (ks.length && ks.every(k => d.includes(k)))) { a.push(s); changed = true; }
      });
    });
    if (changed) io.set("emm.ch", ch);
  });
  /* 2. témák szerinti részek: aki a régi Tananyag szakaszt végigolvasta (vagy a lépése kész volt), annak a lecke minden témája kész.
     Régi azonosító nem törlődik; újrafuttatva nem változtat. */
  ERS.migrate.register("e", 2, "témák szerinti részek", io => {
    const ch0 = io.get("emm.ch"), st = io.get("emm.steps"), ch = isObj(ch0) ? ch0 : {}, steps0 = isObj(st) ? st : {};
    let changed = false;
    LESSONS.forEach(l => {
      const a = Array.isArray(ch[l.id]) ? ch[l.id] : [], d = Array.isArray(steps0[l.id]) ? steps0[l.id] : [];
      const add = id => { if (!a.includes(id)) { a.push(id); ch[l.id] = a; changed = true; } };
      if (a.includes("tananyag") || d.includes("fogalmak")) lxTopics(l).forEach((t, i) => add(lxTid(i)));
      if (d.includes("modszer")) add("igy");
    });
    if (changed) io.set("emm.ch", ch);
  });
  ERS.migrate.run("e");
  let status = objGet("status");
  let steps = objGet("steps");      // leckénként a teljesített lépések kulcsai
  let lastStep = objGet("laststep"); // leckénként az utoljára nyitott lépés
  let prob = objGet("prob");        // feladatonként: { a: próbálkozások, c: sikeres, last: "ok"|"bad", rev: ismétlendő, t: idő }
  let cards = objGet("cards");      // a régi kártyás ismétlés állapota ({ box, due }): a felület már nem használja, de a mentésben megmarad
  let run = store.get("run", null);        // az aktuális gyakorlómenet
  let lastLesson = store.get("lastlesson", null);
  let ftab = objGet("ftab");        // kártyánként: megtaláltam-e a saját függvénytáblámban (true)
  let plan = store.get("plan", null);      // tanulási terv: { exam, hours, review, start, weeks: [[leckeazonosítók]] }
  const planOk = v => isObj(v) && typeof v.exam === "string" && typeof v.start === "string" && typeof v.created === "string" && Array.isArray(v.weeks) && v.weeks.every(Array.isArray) && Number.isFinite(+v.hours) && Number.isFinite(+v.review) && Number.isFinite(+v.total);
  if (plan !== null && !planOk(plan)) plan = null;
  if (run !== null && !(isObj(run) && Array.isArray(run.keys))) run = null;
  // korábbi verzió „Megoldottam” jelölései → sikeres próbálkozás
  const oldSolved = store.get("solved", null);
  if (oldSolved) { Object.keys(oldSolved).forEach(k => { if (oldSolved[k] && !prob[k]) prob[k] = { a: 1, c: 1, last: "ok", rev: false, t: Date.now() }; }); store.set("prob", prob); store.set("solved", null); }

  const getStatus = id => status[id] || 0;
  function setStatus(id, s) { status[id] = s; store.set("status", status); }
  function startLesson(id) { if (getStatus(id) === 0) setStatus(id, 1); }
  const stepsDone = id => steps[id] || [];
  function markStep(id, key) { const d = stepsDone(id); if (!d.includes(key)) { steps[id] = d.concat(key); store.set("steps", steps); } }
  const probState = key => prob[key] || null;
  const isReview = key => { const s = prob[key]; return !!(s && (s.rev || s.last === "bad")); };
  function recordProblem(key, result) {
    const s = prob[key] || { a: 0, c: 0, last: null, rev: false, t: 0 };
    if (result === "ok") { s.a++; s.c++; s.last = "ok"; s.rev = false; }
    else if (result === "bad") { s.a++; s.last = "bad"; s.rev = true; }
    else if (result === "later") { s.rev = !s.rev; }
    s.t = Date.now();
    prob[key] = s; store.set("prob", prob);
    const l = PROB[key] && PROB[key].lesson; if (l && result !== "later") startLesson(l.id);
  }

  /* ---------- segédfüggvények ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // Képletszedés: js/mathrender.js (KaTeX, tördelés, felolvasható leírás)
  const M = (html, mode) => window.MathRender ? window.MathRender.M(html, mode) : esc(html || "");
  const strip = s => String(s || "").replace(/<\/?[a-zA-Z][^>]*>/g, " ").replace(/\$+/g, "").replace(/\\[a-zA-Z]+/g, " ").replace(/[{}^_]/g, "").replace(/\s+/g, " ").trim();
  const norm = s => strip(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const topicOf = id => TOPICS.find(t => t.id === id);
  const lessonsOf = tid => PATH.filter(l => l.topic === tid);
  // Kétféle számozás: a lecke saját sorszáma (pl. „5.3. lecke”) és a hivatalos OH-követelménypont (pl. „OH 5.2”).
  const lessonLink = (l, step, long) => '<a href="#/tananyag/' + l.id + (step ? "/" + step : "") + '">' + (long ? '<span class="lnum">' + l.num + ". lecke</span> " + esc(l.title) : esc(l.num + " " + l.title)) + "</a>";
  const ohNum = sec => '<span class="ohnum" title="Hivatalos követelménypont az Oktatási Hivatal dokumentumában">OH ' + esc(sec) + "</span>";
  const reqSub = id => { const m = /-(K|E)(\d+)$/.exec(id); return m ? m[2] + ". " + (m[1] === "K" ? "középszintű" : "emelt szintű") + " pont" : ""; };
  const lessonOH = l => [...new Set((l.reqs || []).map(r => REQ[r] && REQ[r].sec).filter(Boolean))];
  const reqTag = lvl => lvl === "E" ? '<span class="tag E" title="Kifejezetten emelt szintű többletkövetelmény">Emelt</span>' : '<span class="tag K" title="Középszintű követelmény, az emelt szintű vizsgának is része">Közép</span>';
  const fmtDate = d => d.replace(/^(\d{4})-(\d{2})-(\d{2})$/, (_, y, m, dd) => y + ". " + m + ". " + dd + ".");
  // morzsamenü (mint a töriben): csak a fölérendelt oldalak, „›” elválasztóval; maga az oldal nem szerepel benne
  const crumbs = items => { const a = items.filter(it => it[1]); return a.length ? '<nav class="crumbs" aria-label="Morzsamenü">' + a.map(it => '<a href="' + it[1] + '">' + esc(it[0]) + "</a>").join(" <span>›</span> ") + "</nav>" : ""; };
  const topicSelect = (id, sel, name) => '<select id="' + id + '" name="' + (name || "tema") + '"><option value="">Mind</option>' + TOPICS.map(t => '<option value="' + t.id + '"' + (t.id === sel ? " selected" : "") + ">" + esc(t.num + ". " + t.short) + "</option>").join("") + "</select>";
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const plural = (n, w) => n + " " + w;

  function lessonsForReq(id) { return LESSONS.filter(l => (l.reqs || []).includes(id)); }
  // hol folytassa: az utoljára nyitott szakasz, különben az első még nem kész
  function resumeSec(l) {
    const S = lxSecs(l), seen = lxSeen(l), last = lxAlias(l, lastStep[l.id]);
    if (last && !/^tananyag/.test(last) && !seen.includes(last)) return last;
    const s = S.find(x => !seen.includes(x[0])); return s ? s[0] : "lenyeg";
  }
  function nextLesson() {
    if (lastLesson && BY_ID[lastLesson] && getStatus(lastLesson) < 3) return BY_ID[lastLesson];
    return PATH.find(l => getStatus(l.id) === 1 || getStatus(l.id) === 2) || PATH.find(l => getStatus(l.id) === 0) || null;
  }
  function probStats(list) {
    let att = 0, ok = 0, rev = 0;
    list.forEach(x => { const s = prob[x.key]; if (s && s.a) att++; if (s && s.last === "ok") ok++; if (isReview(x.key)) rev++; });
    return { total: list.length, att, ok, rev };
  }
  function bar(done, total) { return '<div class="bar" aria-hidden="true"><span style="width:' + (done / (total || 1) * 100) + '%"></span></div>'; }

  /* a témakörök képei (közös shared/img; forrás: FORRASOK.md) */
  const V = ERS.view, TIMG = { t1: "halmazok", t2: "hatvany-gyok", t3: "integral", t4: "egybevagosag", t5: "valoszinuseg" };
  const rowO = (href, t, s, m) => ({ href, t, s, m });

  function setTitle(t) { document.title = t ? t + " – Matematika (emelt szint) – érettségi" : "Matematika (emelt szint) – érettségi"; }

  /* ---------- főoldal ---------- */
  function pageHome() {
    // Ma: hol tartasz (folytatás), a mai terv, egy sor haladás; minden más a Tananyag, Gyakorlás, Haladás alatt
    setTitle("");
    const nx = nextLesson();
    const anyProgress = PATH.some(l => getStatus(l.id) > 0) || Object.keys(prob).length > 0;
    const examD = parseDay(plan ? plan.exam : EXAM_DEFAULT), left = daysTo(examD);
    const done = PATH.filter(l => getStatus(l.id) === 3).length, xok = XPARTS.filter(x => xprob[x.key] === "ok").length;
    const secs = nx ? lxSecs(nx) : [], seen = nx ? lxSeen(nx) : [], sec = nx ? resumeSec(nx) : "", started = nx && (getStatus(nx.id) > 0 || stepsDone(nx.id).length > 0 || seen.length > 0);
    // Mai terv: egy leckerész, egy ismétlés (ha van mit), egy hivatalos részfeladat a legutóbb tanult leckéből
    const items = [], perc = m => m + " perc", later = TOPICS.map(t => ({ t, ls: lessonsOf(t.id) })).map(x => ({ t: x.t, n: x.ls.length, d: x.ls.filter(l => getStatus(l.id) === 3).length })).filter(x => x.d < x.n && !(nx && nx.topic === x.t.id)).slice(0, 4);
    let tot = 0; const add = (href, k, t, sub, m) => { tot += m; items.push(lxRow(href, k, t, sub, perc(m))); };
    if (nx) { const rest = Math.max(1, lxSecs(nx).length - lxSeen(nx).length); add("#/tananyag/" + nx.id + "/" + sec, "Lecke", esc(nx.title), esc(lxSecT(nx, sec)), Math.max(5, Math.round(remainingMinutes(nx) / rest))); }
    const sug = anyProgress ? reviewSuggestions(1)[0] : null;
    if (sug) add("#/tananyag/" + sug.l.id + "/" + lxAlias(sug.l, sug.step), "Ismétlés", esc(sug.l.title), sug.n + " ismétlendő feladat", 10);
    const src = [...PATH].reverse().filter(l => getStatus(l.id) > 0).concat(nx ? [nx] : PATH), xp = src.reduce((a, l) => a || xLessonParts(l.id).find(x => xprob[x.key] !== "ok"), null);
    if (xp) add("#/erettsegi?x=" + xp.key, "Hivatalos feladat", esc(xp.ex.label + ", " + xp.t.n + ". feladat " + xp.p.k + ")"), esc(BY_ID[xp.tags[0]].title) + ", " + xp.p.pts + " pont", Math.max(3, Math.round(xp.p.pts * 1.5)));
    const st = plan ? planState() : null;
    return V.hero({ img: nx ? V.key(nx.id, TIMG[nx.topic]) : TIMG.t3, h: "Matematika",
      p: nx ? "<b>" + esc(nx.title) + "</b> " + (started ? "következik. " + (seen.length ? "Innen folytatod: " + esc(lxSecT(nx, sec)) + ". " : "") : anyProgress ? "a következő lecke. " : "az első lecke. ") + "Kb. " + Math.max(5, remainingMinutes(nx)) + " perc." : "Minden lecke kész. Most a hivatalos feladatsorok és az ismétlés jönnek.",
      acts: nx ? V.bt("#/tananyag/" + nx.id + (started ? "/" + sec : ""), started ? "Folytatom" : "Kezdem") + V.bt("#/tananyag", "Másik lecke", "o") : V.bt("#/erettsegi", "Érettségi feladatok") }) +
      V.band("lt", '<div class="eg-k3"><div>' + (items.length ? '<h2 id="ma-h">Ma ' + ["", "egy", "két", "három"][items.length] + " dolog vár</h2><p>Kb. " + tot + " perc." + (st && st.behind.length ? " A saját tervedből " + st.behind.length + " lecke van hátra a korábbi hetekből." : "") + '</p><ol class="rows">' + items.join("") + "</ol>" : '<h2 id="ma-h">Mára nincs több teendő</h2>') +
        '<div class="ers-ob-mount"></div></div><aside aria-labelledby="hol-h"><h2 id="hol-h">Itt tartasz</h2>' + V.stats((left >= 0 ? [{ t: "Az írásbeliig", v: left + " nap" }] : []).concat([{ t: "Lecke", v: done + " / " + PATH.length, p: done / PATH.length }, { t: "Érettségi részfeladat", v: xok + " / " + XPARTS.length, p: xok / XPARTS.length }])) +
        "<p>" + (left >= 0 ? '<a href="#/terv">' + (plan ? "A teljes tanulási terv" : "Tanulási terv készítése") + "</a><br>" : "") + '<a href="#/haladas">Haladás témánként</a></p></aside></div>', 'aria-labelledby="ma-h"') +
      (later.length ? V.band("dk", '<h2 id="ke-h">Mit nézel át később?</h2>' + V.tiles(later.map(x => ({ img: TIMG[x.t.id], href: "#/tananyag/tema/" + x.t.id, t: esc(x.t.short), s: x.d + " / " + x.n + " lecke kész" })), 1), 'aria-labelledby="ke-h"') : "");
  }
  /* ---------- tananyag és témakör ---------- */
  // „a szóbelin a 6. tétel” → link a szóbeli tétel vázlatához
  const linkOral = h => h.replace(/([Ss]zóbeli[^<.]{0,30}?)(\d{1,2})\. tétel/g, (m, a, n) => +n >= 1 && +n <= 25 ? a + '<a href="#/szobeli/' + n + '">' + n + ". tétel</a>" : m);
  function prereqHTML(l) {
    const ids = [...new Set([].concat(PREREQ[l.id] || [], PREREQ_SOFT[l.id] || []))].filter(id => BY_ID[id]);
    return ids.length ? '<p class="lx-pre">Előtte: ' + ids.map(id => '<a href="#/tananyag/' + id + '">' + esc(BY_ID[id].num + " " + BY_ID[id].title) + "</a>" + (getStatus(id) === 3 ? " (kész)" : "")).join(", ") + "</p>" : "";
  }
  // a lecke állapota egy szóban, a részek számával
  const lessonState = l => { const s = getStatus(l.id), n = lxSecs(l).length, k = lxSeen(l).length; return s === 3 ? "Kész" : s || k ? STATUS[s || 1] + ", " + k + " / " + n + " rész" : ""; };
  // témakörlista-sor: lecke száma és címe (link), alatta a tartalma, jobbra az állapot
  const lessonRow = (l, withDesc) => lxRow("#/tananyag/" + l.id, l.num, esc(l.title), withDesc ? M(l.blurb || "", "inline") : "", lessonState(l), getStatus(l.id) === 3 ? 'data-done=""' : "");
  function pagePath() {
    setTitle("Tananyag");
    const nx = nextLesson(), op = nx ? nx.topic : TOPICS[0].id;
    return V.topics({ img: TIMG[op], name: topicOf(op).short, h: "Tananyag", p: PATH.length + " lecke öt témakörben, a hivatalos követelmények sorrendjében, " + PATH.filter(l => getStatus(l.id) === 3).length + ' kész. Ha az elejétől tanulsz, a <a href="#/terv">tanulási terv</a> sorrendje figyel arra, mi épül mire.',
      groups: [{ items: TOPICS.map(t => { const ls = lessonsOf(t.id), d = ls.filter(l => getStatus(l.id) === 3).length;
        return { id: t.id, img: TIMG[t.id], open: t.id === op, t: esc(t.short), n: d === ls.length ? "kész" : d + " / " + ls.length,
          L: ls.map(l => { const dn = getStatus(l.id) === 3, k = lxSeen(l).length; return { href: "#/tananyag/" + l.id, t: esc(l.title), st: dn ? "d" : nx && l.id === nx.id ? "c" : "", m: dn ? "kész" : k ? k + " / " + lxSecs(l).length + " rész" : Math.max(5, remainingMinutes(l)) + " perc" }; }),
          body: '<p class="eg-tl"><a href="#/tananyag/tema/' + t.id + '">A témakör oldala</a><a href="#/erettsegi?tema=' + t.id + '">' + XPARTS.filter(x => x.topics.includes(t.id)).length + " érettségi részfeladat</a></p>" }; }) }],
      end: '<h2 id="kv-h">Követelmények és áttekintők</h2>' + V.rows([rowO("#/kovetelmenyek", "Követelménytábla", "Melyik pontot melyik lecke tanítja"), rowO("#/kepletek", "Képlettár", "Mit kell fejből tudni, és mi van benne a függvénytáblában")]) });
  }
  function pageTopic(id) {
    const t = topicOf(id);
    if (!t) return pageNotFound();
    setTitle(t.short);
    const ls = lessonsOf(t.id), left = ls.filter(l => getStatus(l.id) < 3).length;
    const comp = (window.COMPETENCES || []).find(c => c[0] === t.title);
    let h = '<div class="page list">' + crumbs([["Tananyag", "#/tananyag"], [t.num + ". " + t.short]]);
    h += "<h1>" + esc(t.num + ". " + t.title) + "</h1>" + (comp ? '<p class="lead">' + esc(comp[1]) + "</p>" : "");
    h += '<p class="tl-n">' + (left ? left + " lecke van hátra a témakörből (összesen " + ls.length + ")." : "A témakör minden leckéje kész.") + "</p>" + bar(ls.length - left, ls.length);
    h += '<ul class="rows">' + ls.map(l => lessonRow(l, true)).join("") + "</ul>";
    h += '<div class="btnrow"><a class="btn" href="#/gyakorlas?tema=' + t.id + '">Gyakorlómenet ebből a témakörből</a>' + (SHARED_REVIEW ? '<a class="btn secondary" href="' + esc(reviewHref(t.id)) + '">Ismétlés PDF-ben</a>' : "") + "</div>";
    return h + "</div>";
  }

  /* ---------- lecke: hat számozatlan szakasz (CONTRACT §1–2) ---------- */
  const EX_LVL = { alap: [0, "Alapozó"], kozep: [1, "Közepes"], emelt: [2, "Érettségi szint"] };
  const exRank = ex => (EX_LVL[ex.lvl] || EX_LVL.alap)[0];
  // a kidolgozott példák sorrendje: alapozó → közepes → érettségi szint (azonos szinten az eredeti sorrend)
  // kidolgozott példa: cím, szint, feladat; a megoldás egy nyitható blokkban
  function exampleHTML(ex, id, open) {
    const lv = EX_LVL[ex.lvl] || EX_LVL.alap;
    const part = (label, body) => body ? '<div class="ex-sec"><p class="ex-label">' + label + "</p><div>" + M(body) + "</div></div>" : "";
    const st = ex.check ? (ex.steps || []).filter((s, k) => !(k === ex.steps.length - 1 && /^\s*(<[^>]+>\s*)*Ellenőrzés\b/.test(s))) : (ex.steps || []);
    return '<article class="example"' + (id ? ' id="' + id + '" tabindex="-1"' : "") + "><h4>" + M(ex.title, "inline") + '</h4><p class="ex-lv">' + lv[1] + '</p><div class="ex-q">' + M(ex.q) + "</div>" +
      "<details" + (open ? " open" : "") + "><summary>Megoldás</summary>" + part("Mit keresünk?", ex.goal) + part("Adatok", ex.data) + part("Miért ez a módszer?", ex.why) +
      (st.length ? '<ol class="ex-steps">' + st.map(s => "<li>" + M(s) + "</li>").join("") + "</ol>" : "") + part("Ellenőrzés", ex.check) + part("Válasz", ex.ans) + "</details></article>";
  }
  // tipikus hiba: lehet egyszerű szöveg vagy [hiba, miért hibás, hogyan kerüld el]
  const mistakeHTML = (m, id) => { const a = Array.isArray(m) ? m : [m]; return '<li id="' + id + '" tabindex="-1"><p><b>' + M(a[0], "inline") + "</b>" + (a[1] ? " " + M(a[1], "inline") : "") + "</p>" + (a[2] ? '<p class="fix">' + M(a[2], "inline") + "</p>" : "") + "</li>"; };
  // „Hol akadtál el?” – a feladat hibalehetőségei, mindegyikhez egy lecke-rész, ahova érdemes visszatérni
  const DEFAULT_DIAG = [
    ["Nem volt világos a fogalom vagy egy jelölés.", "fogalmak"],
    ["Nem tudtam, melyik módszert vagy képletet válasszam.", "modszer"],
    ["Elkezdtem, de elakadtam a megoldás közben.", "peldak"],
    ["Számolási vagy figyelmetlenségi hibát vétettem.", "hibak"]
  ];
  const diagOf = p => (p.diag && p.diag.length ? p.diag : DEFAULT_DIAG);
  function diagHTML(x, chosen) {
    const opts = diagOf(x.p);
    return '<div class="diag" data-diag="' + x.key + '"><p class="diag-q"><strong>Hol akadtál el?</strong> Válaszd ki, és megmutatom, mit érdemes átnézni.</p><div class="diag-opts">' +
      opts.map((d, i) => '<button type="button" class="chip' + (chosen === i ? " on" : "") + '" data-act="diag" data-key="' + x.key + '" data-i="' + i + '" aria-pressed="' + (chosen === i) + '">' + M(d[0], "inline") + "</button>").join("") +
      '</div><div class="diag-out" aria-live="polite">' + (chosen != null && opts[chosen] ? diagAdvice(x, chosen) : "") + "</div></div>";
  }
  function diagAdvice(x, i) {
    const d = diagOf(x.p)[i]; if (!d) return "";
    return '<p><strong>Javaslat:</strong> térj vissza ide: ' + lessonLink(x.lesson, lxAlias(x.lesson, d[1], x), true) + ', <a href="#/tananyag/' + x.lesson.id + "/" + (lxAlias(x.lesson, d[1], x) || "igy") + '">' + esc(lxSecT(x.lesson, d[1], x)) + "</a> rész" + (d[2] ? ". " + M(d[2], "inline") : ".") + " Utána próbáld meg újra a feladatot.</p>";
  }
  // Ismétlésre javasolt leckék a feladateredmények alapján (a mentett haladásból számolva)
  function reviewSuggestions(limit) {
    const by = {};
    PROBLEMS.forEach(x => {
      const s = prob[x.key]; if (!s) return;
      const bad = s.last === "bad", rev = isReview(x.key);
      if (!bad && !rev) return;
      const o = by[x.lesson.id] || (by[x.lesson.id] = { l: x.lesson, bad: 0, n: 0, steps: {} });
      o.n++; if (bad) o.bad++;
      const d = s.m != null ? diagOf(x.p)[s.m] : null; const st = d ? d[1] : "peldak";
      o.steps[st] = (o.steps[st] || 0) + (d ? 2 : 1);
    });
    return Object.values(by).sort((a, b) => b.bad - a.bad || b.n - a.n || a.l.index - b.l.index).slice(0, limit || 8).map(o => {
      const st = Object.entries(o.steps).sort((a, b) => b[1] - a[1])[0][0];
      return { l: o.l, n: o.n, bad: o.bad, step: st };
    });
  }
  function suggestionsHTML(list, title) {
    if (!list.length) return "";
    return '<section class="suggest" aria-labelledby="sg-h"><h2 class="section-title" id="sg-h">' + (title || "Ismétlésre javasolt témák") + '</h2><p class="small muted">A „Nem sikerült” és az ismétlendőnek jelölt feladataid alapján. Ha egy feladatnál megjelölted, hol akadtál el, a javaslat oda visz.</p><ul class="suggest-list">' +
      list.map(s => "<li>" + lessonLink(s.l, lxAlias(s.l, s.step), true) + '<span class="small muted">' + s.n + " ismétlendő feladat" + (s.bad ? ", " + s.bad + " utoljára nem sikerült" : "") + '</span><a class="btn ghost small" href="#/tananyag/' + s.l.id + "/" + (lxAlias(s.l, s.step) || "igy") + '">Átnézem: ' + esc(lxSecT(s.l, s.step)) + '</a><a class="linkbtn" href="#/gyakorlas?lecke=' + s.l.id + '&amp;mod=ismetlendo">Újra gyakorlom</a></li>').join("") + "</ul></section>";
  }
  function probResultText(key) {
    const s = probState(key);
    if (!s || (!s.a && !s.rev)) return "Még nem próbáltad";
    const parts = [];
    if (s.a) parts.push(s.last === "ok" ? "Utoljára sikerült" : "Utoljára nem sikerült");
    if (s.a) parts.push(s.a + " próbálkozás");
    if (isReview(key)) parts.push("ismétlendő");
    return parts.join(", ");
  }
  // Próbálkozás nélkül nem látszik a teljes megoldás: előbb írd le az eredményed, vagy kérd el az összes tippet.
  const drafts = {}; // a beírt saját eredmények (csak memóriában)
  const solUnlocked = key => !!(drafts[key] && drafts[key].trim()) || !!(probState(key) && probState(key).a) || !!unlocked[key];
  const unlocked = {};
  // A leckében a segítséglétra csak kérésre kerül az oldalra (vagy ha már nyitottad): így a magyarázó szöveg nem ismétlődik feladatonként.
  const probLadHTML = (key, p, hl) => ERS.ladder.html({ id: probLadId(key), level: hl || 5, title: "Segítség lépésenként", lead: "<!---->",
    read: true, hint: p.hints.length ? true : "", steps: p.hints.slice(1).map((_, i) => ({ label: (i + 2) + ". tipp:", html: true })), full: true, fullLabel: "Teljes megoldás",
    gate: { from: 4, note: "Előbb írd be az eredményed vagy az első lépésed, vagy nézd végig a tippeket." } });
  function problemHTML(x, opts) {
    const { lesson: l, p, key } = x; opts = opts || {};
    const did = "pd-" + key.replace(/[^a-z0-9]/gi, "-"), open = !opts.lazy || ERS.ladder.get(probLadId(key)).l > 0;
    return '<article class="problem" data-key="' + key + '"><div class="problem-head">' + (opts.noLvl ? "" : '<span class="lvl">' + LVL[p.lvl] + "</span>") +
      (opts.showLesson ? '<span class="src">' + lessonLink(l, lxProbSec(x)) + "</span>" : "") +
      (p.t || p.pts ? '<span class="pmeta">' + (p.t ? "kb. " + p.t + " perc" : "") + (p.t && p.pts ? ", " : "") + (p.pts ? p.pts + " pont" : "") + "</span>" : "") +
      (opts.inRun ? "" : '<span class="pstate" role="status" data-pstate="' + key + '">' + probResultText(key) + "</span>") + "</div>" +
      '<div class="pq">' + M(p.q) + "</div>" +
      '<div class="attempt"><label for="' + did + '">Az eredményed vagy az első lépésed</label><textarea id="' + did + '" rows="2" data-draft="' + key + '">' + esc(drafts[key] || "") + "</textarea></div>" +
      '<div class="plad" data-plad="' + key + '">' + (open ? probLadHTML(key, p, opts.hl) : '<button type="button" class="btn secondary small" data-act="p-help" data-key="' + key + '">Segítség lépésenként</button>') + "</div>" +
      (opts.inRun ? "" : '<div class="assess"><button type="button" class="btn secondary small" data-act="p-ok" data-key="' + key + '">Sikerült</button><button type="button" class="btn secondary small" data-act="p-bad" data-key="' + key + '">Nem sikerült</button><button type="button" class="linkbtn" data-act="p-later" data-key="' + key + '">' + (isReview(key) ? "Levétel az ismétlésről" : "Ismétlésre jelölöm") + "</button></div>") +
      (opts.inRun ? "" : '<div class="diag-slot" data-diagslot="' + key + '">' + (probState(key) && probState(key).last === "bad" ? diagHTML(x, probState(key).m) : "") + "</div>") +
      "</article>";
  }
  function unlockSolution(key) {
    unlocked[key] = true;
    document.querySelectorAll('.problem[data-key="' + key + '"] .ers-lad').forEach(b => { if (b._ersLad) b._ersLad.unlock(); });
  }
  // lépcsőzetes segítség egy saját feladathoz: 1. feladatértelmezés (szint, idő, pont, a lecke lényege), 2. első tipp,
  // 3. további tippek egyenként, 4. teljes megoldás – ez az eredmény vagy az első lépés beírása, vagy az összes tipp után nyílik
  const probLadId = key => "matek:" + key;
  const lenyegHTML = l => LENYEG[l.id] ? M(LENYEG[l.id].replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>"), "inline") : "";
  function probReadHTML(x) {
    const { lesson: l, p } = x;
    return "<p><b>" + LVL[p.lvl] + " feladat</b>" + (p.t ? ", kb. " + p.t + " perc" : "") + (p.pts ? ", " + p.pts + " pont" : "") + ". Lecke: " + lessonLink(l) + ".</p>" +
      (LENYEG[l.id] ? "<p><b>A lecke lényege:</b> " + lenyegHTML(l) + "</p>" : "") +
      '<p class="small muted">Írd ki az adatokat és azt, amit keresel; utána döntsd el, melyik képlet vagy módszer köti össze őket.</p>';
  }
  function mountProbLadder(box) {
    const art = box.closest(".problem"), key = art && art.dataset.key, x = PROB[key]; if (!x) return;
    const p = x.p, seenOf = st => st.l >= 3 ? 1 + st.s : st.l >= 2 ? 1 : 0;
    let last = ERS.ladder.get(probLadId(key));
    ERS.ladder.mount(box, {
      id: probLadId(key),
      gate: { from: 4, open: solUnlocked(key) || (p.hints.length > 0 && seenOf(last) >= p.hints.length), onBlocked: () => { const ta = art.querySelector("textarea"); if (ta) ta.focus(); } },
      fill: (lv, si) => lv === 1 ? probReadHTML(x) : lv === 2 ? M(p.hints[0]) : lv === 3 ? M(p.hints[si + 1]) : M(p.sol),
      onChange: st => {
        const now = seenOf(st), before = seenOf(last); last = st;
        if (run && run.keys[run.i] === key && now > before) run.hints = (run.hints || 0) + (now - before);
        if (p.hints.length && now >= p.hints.length) unlockSolution(key);
      }
    });
  }
  const NOTES = window.FORMULA_NOTES || {};
  // a képlet jelöléseinek magyarázata és egy rövid, számolt példa (ha van ilyen a kártyához)
  function noteHTML(key) {
    const n = NOTES[key]; if (!n) return "";
    return '<span class="fnote"><span class="fn"><span class="fn-l">Jelölések</span>' + M(n[0], "inline") + '</span><span class="fn"><span class="fn-l">Példa</span>' + M(n[1], "inline") + "</span></span>";
  }
  function cardFlipHTML(c, key, memo) {
    return '<div class="card' + (memo ? " with-memo" : "") + '"><button type="button" aria-pressed="false" data-act="flip"><span class="face front"><span class="t">' + M(c[0], "inline") + '</span><span class="k">Fordítsd meg</span></span>' +
      '<span class="face back" hidden><span class="k">' + esc(strip(c[0]).slice(0, 60)) + '</span><span class="cb">' + M(c[1], "card") + "</span>" + noteHTML(key) + "</span></button>" + (memo ? memoTagHTML(key) : "") + "</div>";
  }
  // képletblokk a leckében: cím, kiemelt képlet, jelölések, példa
  function formulaBlockHTML(c, key) {
    return '<div class="fblock"><p class="fb-title">' + M(c[0], "inline") + '</p><div class="fb-formula">' + M(c[1], "card") + "</div>" + noteHTML(key) + memoTagHTML(key) + "</div>";
  }

  const X = l => l.x || {};
  const vizList = vz => vz ? (Array.isArray(vz) ? vz : [vz]) : [];
  /* „Próbáld ki”: célfeladatok a csúszkás ábrákhoz. Az ábra mountWith-je az el._viz.get-tel adja a csúszkák értékét;
     a feladat a beállítást ellenőrzi, és szöveges visszajelzést ad (role=status). m: az ábra címének eleje (azonosítás). */
  const tnear = (x, y, e) => Math.abs(x - y) < (e || 1e-6);
  const tn = x => String(Math.round(x * 1000) / 1000).replace(".", ",").replace("-", "−");
  const TRY = {
    "masodfoku": { m: "az ax² + bx + c parabola", tasks: [
      { goal: "Állítsd be a csúszkákat úgy, hogy a parabolának pontosan egy közös pontja legyen az x tengellyel.", ok: g => g("a") !== 0 && tnear(g("b") * g("b") - 4 * g("a") * g("c"), 0), now: g => "Most D = b² − 4ac = " + tn(g("b") * g("b") - 4 * g("a") * g("c")) + ".", hint: "Egy közös pont akkor van, ha D = 0. Próbáld például: a = 1, b = 2, és keresd meg hozzá a c-t.", done: "D = 0: a parabola csúcsa éppen az x tengelyen van, ezért egyetlen zérushelye van." },
      { goal: "Most érd el, hogy a parabola egyáltalán ne messe az x tengelyt.", ok: g => g("a") !== 0 && g("b") * g("b") - 4 * g("a") * g("c") < 0, now: g => "Most D = " + tn(g("b") * g("b") - 4 * g("a") * g("c")) + ".", hint: "Negatív diszkrimináns kell: például felfelé nyíló parabolánál (a > 0) emeld meg a c-t.", done: "D < 0: nincs valós zérushely, a parabola teljesen az x tengely fölött vagy alatt halad." },
      { goal: "Végül: a parabola nyíljon lefelé, és két helyen messe az x tengelyt.", ok: g => g("a") < 0 && g("b") * g("b") - 4 * g("a") * g("c") > 0, now: g => "Most a = " + tn(g("a")) + ", D = " + tn(g("b") * g("b") - 4 * g("a") * g("c")) + ".", hint: "Lefelé nyílik, ha a < 0; két zérushely kell, tehát D > 0 (pl. a < 0 mellett legyen c > 0).", done: "a < 0 és D > 0: lefelé nyíló parabola két zérushellyel." }] },
    "transzformaciok": { m: "g(x) = a · f(x − c) + d", tasks: [
      { goal: "Az f(x) = x² grafikonját told el 2 egységgel jobbra és 1 egységgel lefelé.", ok: g => g("base") === "x2" && g("a") === 1 && g("c") === 2 && g("d") === -1, now: g => "Most a = " + tn(g("a")) + ", c = " + tn(g("c")) + ", d = " + tn(g("d")) + (g("base") !== "x2" ? ", és nem az x² az alapfüggvény" : "") + ".", hint: "Jobbra tolás: f(x − c) pozitív c-vel; lefelé tolás: negatív d.", done: "g(x) = (x − 2)² − 1: a csúcs a (2; −1) pontba került." },
      { goal: "Tükrözd az x² grafikonját az x tengelyre, és told úgy, hogy a csúcs a (−1; 3) pontba kerüljön.", ok: g => g("base") === "x2" && g("a") === -1 && g("c") === -1 && g("d") === 3, now: g => "Most a = " + tn(g("a")) + ", c = " + tn(g("c")) + ", d = " + tn(g("d")) + ".", hint: "Tükrözés: a = −1. A csúcs első koordinátája c, a második d.", done: "g(x) = −(x + 1)² + 3: lefelé nyíló parabola, csúcsa (−1; 3)." }] },
    "szogfuggvenyek": { m: "az egységkörön", tasks: [
      { goal: "Keresd meg azt a szöget 90° és 180° között, amelynek koszinusza −0,5.", ok: g => g("a") === 120, now: g => "Most α = " + g("a") + "°, cos α ≈ " + tn(Math.cos(g("a") * Math.PI / 180)) + ".", hint: "A koszinusz az egységvektor első koordinátája; cos 60° = 0,5, és a II. negyedben a koszinusz negatív.", done: "cos 120° = −0,5, mert 120° = 180° − 60°." },
      { goal: "Állíts be olyan szöget, amelyre sin α = cos α, és mindkettő negatív.", ok: g => g("a") === 225, now: g => "Most sin α ≈ " + tn(Math.sin(g("a") * Math.PI / 180)) + ", cos α ≈ " + tn(Math.cos(g("a") * Math.PI / 180)) + ".", hint: "Mindkét koordináta negatív a III. negyedben; ott, ahol egyenlők, a vektor az y = x egyenesen van.", done: "α = 225°: sin 225° = cos 225° = −√2/2 ≈ −0,707." }] },
    "derivalt": { m: "a szelő meredeksége", tasks: [
      { goal: "Hagyd a = 1-en, és vidd a h-t 0,1-re vagy kisebbre. Mihez közelít a szelő meredeksége?", ok: g => tnear(g("a"), 1, 0.01) && g("h") <= 0.1 + 1e-9, now: g => "Most a = " + tn(g("a")) + ", h = " + tn(g("h")) + ".", hint: "Állítsd az a-t 1-re, a h-t pedig balra, a 0 felé.", done: "x² esetén a szelő meredeksége 2a + h; h → 0 mellett ez 2 = f′(1), az érintő meredeksége." },
      { goal: "Hol vízszintes az x² grafikonjának érintője? Állítsd oda az érintési pontot.", ok: g => tnear(g("a"), 0, 0.01), now: g => "Most a = " + tn(g("a")) + ", az érintő meredeksége 2a = " + tn(2 * g("a")) + ".", hint: "Vízszintes érintő: a meredekség 0, vagyis f′(a) = 2a = 0.", done: "a = 0: f′(0) = 0, itt van a parabola minimuma." }] },
    "fuggvenyvizsgalat": { m: "az érintő meredeksége (a derivált előjele)", tasks: [
      { goal: "Állítsd x₀-t olyan helyre, ahol a függvény csökken.", ok: g => g("x") > -1 + 1e-6 && g("x") < 1 - 1e-6, now: g => "Most f′(x₀) = " + tn(3 * g("x") * g("x") - 3) + ".", hint: "Csökken, ahol a derivált negatív: 3x² − 3 < 0.", done: "−1 < x₀ < 1 között f′(x₀) < 0, ezért itt a függvény csökken." },
      { goal: "Keresd meg a helyi minimum helyét.", ok: g => tnear(g("x"), 1, 0.03), now: g => "Most x₀ = " + tn(g("x")) + ", f′(x₀) = " + tn(3 * g("x") * g("x") - 3) + ".", hint: "Szélsőérték ott lehet, ahol f′(x₀) = 0, és a derivált előjelet vált (− → +: minimum).", done: "x₀ = 1: f′(1) = 0, előtte csökken, utána nő – helyi minimum, értéke f(1) = −1." }] },
    "koord-pont-egyenes": { m: "az egyenes meredeksége és tengelymetszete", tasks: [
      { goal: "Állítsd be az y = 2x − 3 egyenest.", ok: g => g("m") === 2 && g("b") === -3, now: g => "Most y = " + tn(g("m")) + "x " + (g("b") < 0 ? "− " : "+ ") + tn(Math.abs(g("b"))) + ".", hint: "A meredekség az x szorzója, a tengelymetszet az állandó tag.", done: "m = 2: egy egységet jobbra lépve 2-t emelkedik; b = −3: a (0; −3) pontban metszi az y tengelyt." },
      { goal: "Most vidd a P pontot az egyenesre: a távolság legyen 0.", ok: g => tnear(g("y"), g("m") * g("x") + g("b")), now: g => "Most P(" + tn(g("x")) + "; " + tn(g("y")) + "), az egyenes ott " + tn(g("m") * g("x") + g("b")) + " magasan halad.", hint: "A pont akkor van az egyenesen, ha a koordinátái kielégítik az egyenletet: y = mx + b.", done: "A P pont koordinátái kielégítik az egyenes egyenletét, ezért rajta van." }] },
    "linearis": { m: "kétismeretlenes egyenletrendszer", tasks: [
      { goal: "Állítsd be úgy az egyeneseket, hogy az egyenletrendszernek ne legyen megoldása.", ok: g => g("m1") === g("m2") && g("b1") !== g("b2"), now: g => "Most a meredekségek: " + tn(g("m1")) + " és " + tn(g("m2")) + ".", hint: "Nincs metszéspont, ha az egyenesek párhuzamosak: azonos meredekség, különböző tengelymetszet.", done: "Párhuzamos egyenesek: nincs közös pont, az egyenletrendszer ellentmondásos." },
      { goal: "Most legyen végtelen sok megoldás.", ok: g => g("m1") === g("m2") && g("b1") === g("b2"), now: g => "Most m₁ = " + tn(g("m1")) + ", m₂ = " + tn(g("m2")) + ", b₁ = " + tn(g("b1")) + ", b₂ = " + tn(g("b2")) + ".", hint: "Végtelen sok közös pont akkor van, ha a két egyenes egybeesik.", done: "A két egyenes egybeesik: minden pontjuk közös, végtelen sok megoldás van." }] },
    "vegtelen-sor": { m: "a részletösszegek |q| < 1", tasks: [
      { goal: "Állítsd be úgy a₁-et és q-t, hogy a végtelen mértani sor összege 10 legyen.", ok: g => Math.abs(g("q")) < 1 && tnear(g("a") / (1 - Math.round(g("q") * 10) / 10), 10, 1e-6), now: g => "Most az összeg a₁ / (1 − q) = " + tn(g("a") / (1 - Math.round(g("q") * 10) / 10)) + ".", hint: "S = a₁ / (1 − q). Például q = 0,5 mellett a₁ = 5 kell.", done: "a₁ / (1 − q) = 10: a részletösszegek egyre közelebb kerülnek a 10-hez." },
      { goal: "Érd el, hogy a részletösszegek felváltva a határérték fölött és alatt legyenek.", ok: g => Math.round(g("q") * 10) / 10 < 0, now: g => "Most q = " + tn(Math.round(g("q") * 10) / 10) + ".", hint: "A tagok előjele akkor vált, ha a hányados negatív.", done: "q < 0: a tagok előjele váltakozik, ezért a részletösszegek a határérték körül ugrálnak." }] },
    "hasonlosag": { m: "középpontos hasonlóság λ aránnyal", tasks: [
      { goal: "Válaszd meg λ-t úgy, hogy a kép területe az eredeti négyszerese legyen.", ok: g => g("l") === 2, now: g => "Most λ = " + tn(g("l")) + ", a terület λ² = " + tn(g("l") * g("l")) + "-szeres.", hint: "A terület a hasonlóság arányának négyzetével változik.", done: "λ = 2: a hosszak kétszeresek, a terület 2² = 4-szeres." },
      { goal: "Most legyen a kép területe az eredeti tizenhatod része.", ok: g => g("l") === 0.25, now: g => "Most λ² = " + tn(g("l") * g("l")) + ".", hint: "λ² = 1/16 kell; ehhez λ = ?", done: "λ = 0,25 = 1/4: a terület (1/4)² = 1/16 része az eredetinek." }] },
    "arany-szazalek": { m: "két egymást követő százalékos változás", tasks: [
      { goal: "Az első változás legyen +25%. Mekkora második változás hozza vissza pontosan az eredeti értéket?", ok: g => g("p") === 25 && g("q") === -20, now: g => "Most a két szorzó szorzata " + tn((1 + g("p") / 100) * (1 + g("q") / 100)) + ".", hint: "1,25 · x = 1, tehát a második szorzó 0,8.", done: "1,25 · 0,8 = 1: +25% után −20% hozza vissza az eredeti értéket." },
      { goal: "Állíts be két nem nulla változást, amelyek együtt pontosan 50%-os növekedést adnak.", ok: g => g("p") !== 0 && g("q") !== 0 && tnear((1 + g("p") / 100) * (1 + g("q") / 100), 1.5), now: g => "Most a teljes szorzó " + tn((1 + g("p") / 100) * (1 + g("q") / 100)) + ".", hint: "A két szorzó szorzata legyen 1,5 – például 1,25 · 1,2.", done: "A szorzók szorzata 1,5: ez 50%-os növekedés, pedig a két százalék összege nem 50." }] },
    "logaritmus": { m: "az aˣ és a logₐ x egymás inverzei", tasks: [
      { goal: "Állítsd be azt az alapot, amelyre logₐ 9 = 2.", ok: g => tnear(Math.round(g("a") * 10) / 10, 3), now: g => "Most a = " + tn(Math.round(g("a") * 10) / 10) + ", a² = " + tn(Math.pow(Math.round(g("a") * 10) / 10, 2)) + ".", hint: "logₐ 9 = 2 azt jelenti, hogy a² = 9.", done: "a = 3, mert 3² = 9." },
      { goal: "Most legyen a logaritmusfüggvény csökkenő, és logₐ 4 = −2.", ok: g => tnear(Math.round(g("a") * 10) / 10, 0.5), now: g => "Most a = " + tn(Math.round(g("a") * 10) / 10) + ".", hint: "Csökkenő, ha 0 < a < 1; a⁻² = 4, vagyis 1/a² = 4.", done: "a = 0,5, mert 0,5⁻² = 4, és 0 < a < 1 miatt a függvény csökkenő." }] },
    "eloszlasok": { m: "a binomiális eloszlás alakja", tasks: [
      { goal: "Állítsd be úgy, hogy a várható érték 6 legyen, és az eloszlás szimmetrikus legyen.", ok: g => tnear(g("p"), 0.5, 1e-6) && g("n") === 12, now: g => "Most a várható érték np = " + tn(g("n") * g("p")) + ".", hint: "Szimmetrikus, ha p = 0,5; ekkor np = 6-hoz n = 12 kell.", done: "n = 12, p = 0,5: a várható érték 6, az oszlopok a 6 körül tükrösek." }] }
  };
  function mountTry(fig, lid, v) {
    const t = TRY[lid], el = fig.querySelector(".viz-body");
    if (!t || !v || String(v.title || "").indexOf(t.m) !== 0 || !el || !el._viz || fig.querySelector(".viz-try")) return;
    const uid = "try-" + lid + "-" + (fig.dataset.vi || 0);
    let i = 0;
    fig.insertAdjacentHTML("beforeend", '<section class="viz-try" aria-labelledby="' + uid + '-t"><p class="viz-try-h" id="' + uid + '-t"><strong>Próbáld ki</strong> <span class="viz-try-n"></span></p>' +
      '<p class="viz-try-goal" tabindex="-1"></p><div class="viz-try-act"><button type="button" class="btn small" data-try="check">Ellenőrzöm</button><button type="button" class="btn small ghost" data-try="next" hidden>Következő feladat</button></div>' +
      '<p class="viz-try-fb" role="status" aria-live="polite"></p></section>');
    const box = fig.querySelector(".viz-try"), goal = box.querySelector(".viz-try-goal"), fb = box.querySelector(".viz-try-fb"), nx = box.querySelector('[data-try="next"]'), num = box.querySelector(".viz-try-n");
    const show = () => { const k = t.tasks[i]; num.textContent = t.tasks.length > 1 ? (i + 1) + "/" + t.tasks.length + ". feladat" : ""; goal.textContent = k.goal; fb.textContent = ""; fb.className = "viz-try-fb"; nx.hidden = true; };
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-try]"); if (!b) return;
      if (b.dataset.try === "next") { i = Math.min(i + 1, t.tasks.length - 1); show(); goal.focus({ preventScroll: true }); return; }
      const k = t.tasks[i], g = el._viz.get; let good = false;
      try { good = !!k.ok(g); } catch (er) { good = false; }
      fb.className = "viz-try-fb " + (good ? "is-ok" : "is-no");
      fb.textContent = good ? "Sikerült. " + k.done + (i < t.tasks.length - 1 ? "" : " Ezzel az ábra minden feladatát megoldottad.") : "Még nem. " + (k.now ? k.now(g) + " " : "") + k.hint;
      nx.hidden = !(good && i < t.tasks.length - 1);
    });
    show();
  }
  /* A lecke („Film”, közös a tantárgyakkal): Áttekintés, témák, Így oldd meg, Gyakorlás, Érettségi. Minden résznek saját képsávja és
     vezérkérdése van; asztalon balra a számozott részek, jobbra a fejből tudandó képletek. Részenkénti nézet: ERS.chapters.
     Egy rész végére érve az emm.ch-ba kerül az azonosítója, és a hozzá tartozó régi lépések (emm.steps) is készek lesznek. */
  const LENYEG = window.LENYEG || {};
  let chs = objGet("ch");      // leckénként a végigolvasott fejezetek, szakaszok azonosítói (a régiek is megmaradnak)
  let quick = objGet("quick"); // felidéző kérdésenként: "ok" | "bad" (<lecke>:<i>; a képletkártyák: <lecke>:k<i>)
  let LESSON_IO = null;
  const lxLinks = l => (l.links || []).filter(x => BY_ID[x[0]]);
  // kész részek: amit végigolvasott (emm.ch), vagy aminek minden lépése kész (emm.steps)
  function lxSeen(l) {
    const ch = Array.isArray(chs[l.id]) ? chs[l.id] : [], d = stepsDone(l.id);
    return lxSecs(l).filter(s => ch.includes(s[0]) || (s[2].length && s[2].every(k => d.includes(k)))).map(s => s[0]);
  }
  // a lecke saját hivatalos feladatai (fő téma = a lecke), és amelyekben csak eszközként szerepel
  const xMain = lid => xByTask(XPARTS.filter(x => x.tags[0] === lid));
  const xSide = lid => xByTask(XPARTS.filter(x => x.tags.includes(lid) && x.tags[0] !== lid && !XPARTS.some(y => y.ex === x.ex && y.t === x.t && y.tags[0] === lid)));
  const LX_ARR = '<span class="row-a" aria-hidden="true"></span>';
  const lxRow = (href, k, t, small, m, attr) => '<li><a class="row" href="' + href + '"' + (attr ? " " + attr : "") + ">" + (k ? '<span class="row-k">' + k + "</span>" : "") + '<span class="row-t">' + t + (small ? "<small>" + small + "</small>" : "") + '</span><span class="row-m">' + (m || "") + LX_ARR + "</span></a></li>";
  const lxLede = s => M(String(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>"), "inline");
  const F = ERS.film;
  // egy adat helye a leckében, horgonnyal: f fogalom, k képletkártya, p példa, h hiba
  function lxHref(l, k, i) {
    const base = "#/tananyag/" + l.id + "/";
    if (k === "k") { const hm = lxCardHome(l)[i], t = hm >= 0 ? lxAt(l, "f", hm) : lxAt(l, "ka", i); return base + (hm === -2 || t < 0 ? "tananyag" : lxTid(t) + "/kf-" + l.id + "-" + i); }
    const t = lxAt(l, k, i); return base + (t < 0 ? (k === "p" || k === "h" ? "igy" : "tananyag") : lxTid(t) + "/" + { f: "fo", p: "pe", h: "hi" }[k] + "-" + l.id + "-" + i);
  }
  // egy gyakorlófeladat része: a téma könnyebb feladatai a témánál vannak (ha csak nehéz van, a legkönnyebb), a többi a Gyakorlásban
  function lxTopicProbs(l, i) {
    const ns = (lxTopics(l)[i].n || []).filter(n => l.practice[n]), easy = ns.filter(n => l.practice[n].lvl <= 2);
    return easy.length ? easy : ns.slice().sort((a, b) => l.practice[a].lvl - l.practice[b].lvl || a - b).slice(0, 1);
  }
  const lxProbSec = x => { const i = lxAt(x.lesson, "n", x.i); return i >= 0 && lxTopicProbs(x.lesson, i).includes(x.i) ? lxTid(i) : "ellenorizd"; };
  const lxProblems = (l, ns) => '<div class="problems">' + ns.map(n => problemHTML(PROB[l.id + ":" + n], { lazy: true })).join("") + "</div>";
  // képlet a jobb oldali dobozban: név, képlet, függvénytáblázat-jelzés
  const lxFormula = (l, i, anchor, full) => ({ id: anchor ? "kf-" + l.id + "-" + i : "", k: M(l.cards[i][0], "inline"), v: M(l.cards[i][1], "card") + (full ? noteHTML(l.id + ":" + i) : "") + (anchor ? memoTagHTML(l.id + ":" + i) : "") });

  /* 1. Áttekintés: a lényeg egy mondatban, röviden, mit kér a követelmény és hol van, jelölések; oldalt a képletek és a vizsga */
  function lxLenyeg(l) {
    const e = X(l), lr = e.learn || {}, main = xMain(l.id), sets = new Set(main.map(g => g.ex.id)).size, T = lxTopics(l), home = lxCardHome(l), id = l.id;
    const rq = (l.reqs || []).map((r, i) => REQ[r] && { t: esc(REQ[r].text), s: "OH " + esc(REQ[r].sec) + (REQ[r].level === "E" ? ", emelt szint" : ", középszint"), to: T.map((t, j) => (t.k || []).includes(i) ? [lxTid(j), (j + 2) + ". " + strip(t.r), "#/tananyag/" + id + "/" + lxTid(j)] : null).filter(Boolean) }).filter(Boolean);
    const exam = (lr.exam ? linkOral(M(lr.exam, "inline")) + " " : "") + (sets ? "A 2024–2026-os " + EXAMS.length + " feladatsor közül " + sets + " tartalmazott olyan feladatot, amelynek ez a fő témája." : "");
    const mn = (LENYEG[id] ? F.key("A lényeg", '<span class="hlx">' + lxLede(LENYEG[id]) + "</span>") : "") +
      (e.plain ? F.b("Először egyszerűen", '<div class="prose hlx">' + linkOral(M(e.plain)) + "</div>") : "") +
      lxTiles(l) + (exam ? F.b("Hol jön elő a vizsgán?", "<p>" + exam + "</p>", "f-g") : "") + (rq.length ? F.b("", ERS.more("Ezt kéri a követelmény", F.map(rq) + '<p class="lx-note">Forrás: <a href="' + window.SOURCES[0].url + '" target="_blank" rel="noopener">Oktatási Hivatal, részletes vizsgakövetelmény</a> (2024-től). Az „OH” szám a hivatalos pont, a ' + l.num + '. az oldal saját leckeszáma. <a href="#/kovetelmenyek">Mind a követelmények</a></p>'), "f-g") : "") + lxNotationHTML(l);
    const as = F.box("Ezt fejből tudd", F.dl((l.cards || []).map((c, i) => home[i] === -2 ? null : lxFormula(l, i)).filter(Boolean))) + F.box("Mielőtt belekezdesz", prereqHTML(l)) +
      ((lr.aims || []).length ? F.box("A végére ezt tudod", "<ul>" + lr.aims.map(x => "<li>" + M(String(x).replace(/[;.]\s*$/, ""), "inline") + "</li>").join("") + "</ul>") : "");
    return F.sec({ id: "lenyeg", n: "Áttekintés", t: "Áttekintés", h: 1, mn, as });
  }
  // a lecke témái képes csempéken: az első fogalom kis ábrája, cím, vezérkérdés
  function lxTiles(l) {
    return F.b("Ezt tanulod meg", '<ol class="lx-ti">' + lxTopics(l).map((t, i) => {
      const n = [l.id + ":t" + i].concat((t.f || []).map(j => l.id + ":" + j)).find(k => window.KISABRA[k]);
      return '<li><a href="#/tananyag/' + l.id + "/" + lxTid(i) + '" data-scroll="sec-' + lxTid(i) + '">' + (n ? window.kisabraHTML(n, true) : "") + "<b>" + M(t.r, "inline") + "</b><span>" + M(t.q, "inline") + "</span></a></li>"; }).join("") + "</ol>", "f-g");
  }
  /* 2–6. Téma: kiemelt mondat, fogalmak magyarázattal, ábra, táblázat, példák, tipikus hibák, saját feladat; oldalt a téma képletei */
  function lxTopic(l, s, refs) {
    const i = s[3], t = lxTopics(l)[i], id = l.id, home = lxCardHome(l), vz = vizList(window.VISUALS && window.VISUALS[id]);
    let mn = F.key("A legfontosabb", '<span class="hlx">' + M(String(t.l || "").replace(/==(.+?)==/g, '<mark class="hl hl-km">$1</mark>'), "inline") + "</span>") + window.kisabraHTML(id + ":t" + i).replace("<figure", '<figure id="kf-t-' + id + "-" + i + '"') + (t.f || []).map(j => lxConcept(l, j, refs)).join("") +
      (t.g || []).map(g => { const v = vz[g]; return v ? '<div class="f-b f-g"><h3>Mozgatható ábra</h3><figure class="viz" data-viz="' + id + '" data-vi="' + g + '"><figcaption>' + esc(v.title.charAt(0).toUpperCase() + v.title.slice(1)) + '</figcaption><div class="viz-body"></div>' + (v.note ? '<p class="viz-note">' + M(v.note, "inline") + "</p>" : "") + "</figure></div>" : ""; }).join("") +
      (t.t || []).map(n => lxTableHTML(l, n)).join("");
    const ex = (t.p || []).slice().sort((a, b) => exRank(l.examples[a]) - exRank(l.examples[b]) || a - b), op = ex.filter(n => !l.examples[n].extra), first = op.length ? op : ex.slice(0, 1), more = ex.filter(n => !first.includes(n));
    if (first.length) mn += F.b(first.length > 1 ? "Kidolgozott példák" : "Kidolgozott példa", first.map(n => exampleHTML(l.examples[n], "pe-" + id + "-" + n)).join("") +
      (more.length ? ERS.more(more.length > 1 ? "Még " + more.length + " kidolgozott példa" : "Még egy kidolgozott példa", more.map(n => exampleHTML(l.examples[n], "pe-" + id + "-" + n)).join("")) : ""), "f-g");
    if ((t.h || []).length) mn += F.b("Itt szoktak elcsúszni", '<ul class="f-cau hlx">' + t.h.map(n => mistakeHTML(l.mistakes[n], "hi-" + id + "-" + n)).join("") + "</ul>", "f-g");
    const ns = (t.n || []).length ? lxTopicProbs(l, i) : [];
    if (ns.length) mn += F.b("Próbáld ki", lxProblems(l, ns), "f-g");
    const cs = (l.cards || []).map((c, n) => home[n] >= 0 && (t.f || []).includes(home[n]) ? lxFormula(l, n, 1) : home[n] === -1 && (t.ka || []).includes(n) ? lxFormula(l, n, 1, 1) : null).filter(Boolean);
    return F.sec({ id: s[0], i, im: V.key(id, TIMG[l.topic]), de: i + 1, n: strip(t.r), t: M(t.c || t.r, "inline"), k: M(t.q, "inline"), kov: (t.k || []).map(n => REQ[l.reqs[n]]).filter(Boolean).map(r => esc(String(r.text).replace(/\.\s*$/, "")) + (r.level === "E" ? " (emelt)" : "")), mn, as: F.box("Ezt fejből tudd", F.dl(cs)) }).replace(/<p class="f-rq"><b>Követelmény:<\/b> ([\s\S]*?)<\/p>/, '<details class="f-rq lx-kov"><summary>Mit kér ebből a követelmény?</summary><p>$1</p></details>');
  }
  /* Így oldd meg: a megoldás lépései, melyik módszer mikor kell, hogyan ellenőrizd */
  function lxIgy(l) {
    // a módszer az ENRICH lépéssora; a lecke method mezője csak rövid kiegészítés alatta (ha nem üres)
    const e = X(l), free = ((window.MTABLES || {})[l.id] || []).map((t, n) => n).filter(n => lxAt(l, "t", n) < 0), has = x => x && !/^[–-]$/.test(x.trim());
    const mn = ((e.steps || []).length ? F.b("Lépésről lépésre", '<ol class="lx-steps hlx">' + e.steps.map(s => "<li><b>" + M(s[0], "inline") + "</b> " + M(s[1]) + "</li>").join("") + "</ol>") : "") +
      (l.method && String(l.method).trim() ? '<div class="f-b prose lx-meth hlx">' + M(l.method) + "</div>" : "") +
      ((e.choose || []).length ? F.b("Mikor melyik módszer", F.table(["Ezt látod a feladatban", "Ezt használd", "Figyelj"], e.choose.map(r => [M(r[0], "inline"), M(r[1], "inline"), has(r[2]) ? M(r[2], "inline") : ""]), { cap: "Mikor melyik módszer" }), "hlx f-ch") : "") +
      free.map(n => lxTableHTML(l, n)).join("") +
      ((e.notWhen || []).length ? F.b("Mikor nem alkalmazható?", '<ul class="f-pts hlx">' + e.notWhen.map(x => "<li>" + M(x, "inline") + "</li>").join("") + "</ul>") : "");
    return F.sec({ id: "igy", i: 4, n: "Így oldd meg", t: "Így oldd meg", k: "Milyen sorrendben haladj, és melyik módszert válaszd?", mn, as: l.check ? F.box("Így ellenőrizd a megoldást", M(l.check)) : "" });
  }
  /* Gyakorlás: összefoglalás, felidézés, a nehezebb feladatok; oldalt a témák saját feladatai */
  function lxEllenorizd(l) {
    const id = l.id, home = lxCardHome(l), sc = l.selfcheck || [], T = lxTopics(l), pts = lxSummaryItems(l);
    const item = (k, q, a) => { const v = quick[k];
      return '<li><details class="lx-rc" data-q="' + k + '"><summary><span>' + q + '</span><span class="lx-rc-s" role="status">' + (v ? (v === "ok" ? "Tudtam" : "Még nem") : "Válasz") + '</span></summary>' +
        '<div class="lx-rc-b">' + a + '<p class="lx-rc-a"><button type="button" class="btn secondary small" data-act="rc-mark" data-v="ok">Tudtam</button><button type="button" class="btn secondary small" data-act="rc-mark" data-v="bad">Még nem</button></p></div></details></li>'; };
    const rc = sc.map((q, i) => item(id + ":" + i, M(q[0], "inline"), M(q[1])))
      .concat((l.cards || []).map((c, i) => home[i] === -2 ? "" : item(id + ":k" + i, "Mondd ki fejből: " + M(c[0], "inline"), M(c[1], "card") + '<p><a href="' + lxHref(l, "k", i) + '" data-scroll="kf-' + id + "-" + i + '">Nézd meg a leckében</a></p>')));
    const inT = new Set(T.flatMap((t, i) => (t.n || []).length ? lxTopicProbs(l, i) : [])), list = PROBLEMS.filter(x => x.lesson.id === id && !inT.has(x.i)), lv = [1, 2, 3, 4].map(n => [n, list.filter(x => x.p.lvl === n)]).filter(g => g[1].length);
    const mn = (pts.length ? F.b("Összefoglalás", '<ul class="f-pts hlx">' + pts.map(x => "<li>" + M(x, "inline") + "</li>").join("") + "</ul>") : "") +
      (rc.length ? F.b("Mondd ki fejből", '<p class="lx-help">Először gondold végig, aztán nyisd ki a választ.</p><ul class="lx-recall">' + rc.join("") + "</ul>") : "") +
      (lv.length ? F.b("Feladatok", '<p class="lx-help">A segítség lépésenként nyílik; a teljes megoldás akkor, ha beírtad az eredményed (ezt nem mentjük) vagy végignézted a tippeket.</p>' + lv.map(g => "<h4>" + LVL[g[0]] + " (" + g[1].length + ")</h4>" + '<div class="problems">' + g[1].map(x => problemHTML(x, { noLvl: true, lazy: true })).join("") + "</div>").join("")) : "") +
      '<p class="lx-run"><a href="#/gyakorlas?lecke=' + id + '">5 feladatos gyakorlómenet ebből a leckéből</a></p>';
    const own = T.map((t, i) => [t, i]).filter(x => (x[0].n || []).length);
    return F.sec({ id: "ellenorizd", i: 1, n: "Gyakorlás", t: "Gyakorlás", k: "Megy már magadtól is?", mn, as: own.length ? F.box("Könnyebb feladatok a témáknál", "<ul>" + own.map(x => '<li><a href="#/tananyag/' + id + "/" + lxTid(x[1]) + '" data-scroll="sec-' + lxTid(x[1]) + '">' + M(x[0].r, "inline") + "</a></li>").join("") + "</ul>") : "" });
  }
  function lxFeladatok(l) {
    const main = xMain(l.id), side = xSide(l.id), SM = 6, ln = lxLinks(l);
    const row = (g, own) => { const ps = g.parts.filter(x => own ? x.tags[0] === l.id : x.tags.includes(l.id)), ok = ps.filter(x => xprob[x.key] === "ok").length, bad = ps.filter(x => xprob[x.key] === "bad").length;
      return lxRow("#/erettsegi?x=" + ps[0].key, "", esc(g.ex.label + ", " + g.t.part + ". rész, " + g.t.n + ". feladat"), (ps.length < g.t.parts.length ? ps.map(x => x.p.k + ")").join(" ") + " rész, " : "") + ps.reduce((a, x) => a + x.p.pts, 0) + " pont", ok ? ok + " / " + ps.length + " sikerült" : bad ? "Ismételd" : ""); };
    let h = main.length ? '<ul class="rows">' + main.map(g => row(g, true)).join("") + "</ul>" + (side.length ? '<p class="lx-note"><a href="#/erettsegi?lecke=' + l.id + '">Ahol ez is kell: ' + side.length + " további feladat</a></p>" : "")
      : side.length ? "<p>A 2024–2026-os feladatsorokban ez a lecke nem fő téma, de ezekben a feladatokban kell:</p>" + '<ul class="rows">' + side.slice(0, SM).map(g => row(g, false)).join("") + "</ul>" + (side.length > SM ? '<p class="lx-note"><a href="#/erettsegi?lecke=' + l.id + '">Mind a ' + side.length + " feladat</a></p>" : "")
      : '<p>A 2024–2026-os feladatsorokban nincs ide tartozó feladat. <a href="#/erettsegi?tema=' + l.topic + '">A témakör érettségi feladatai</a></p>';
    if (SHARED_REVIEW) h += '<p class="lx-note"><a href="' + esc(reviewHref(l.topic, l.id)) + '">Ismétlés PDF ebből a leckéből</a></p>';
    return F.sec({ id: "feladatok", i: 5, n: "Érettségi", t: "Érettségi feladatok", k: main.length ? main.length + " hivatalos feladatnak ez a fő témája." : "",
      mn: F.b("Hivatalos feladatok", h) + (ln.length ? F.b("Kapcsolódó leckék", '<ul class="rows">' + ln.map(x => lxRow("#/tananyag/" + x[0], BY_ID[x[0]].num, esc(BY_ID[x[0]].title), M(x[1], "inline"), getStatus(x[0]) === 3 ? "Kész" : "")).join("") + "</ul>") : "") });
  }
  const LX_BODY = { lenyeg: lxLenyeg, igy: lxIgy, ellenorizd: lxEllenorizd, feladatok: lxFeladatok };

  /* ---------- egy képlet egyszer: a kártyák a fogalmakhoz kötve ----------
     Minden képletkártya ahhoz a fogalomhoz kerül, amelynek a meghatározásában a képlet szerepel (vagy azonos a neve);
     ott csak a kártya számpéldája és függvénytáblázat-jelzése jelenik meg, a képlet nem ismétlődik. Ami egyik fogalomhoz sem
     tartozik, „További képletek és tételek” címmel egyszer szerepel. Kézi döntés: CARD_HOME (index: fogalom, -1: önálló, -2: kihagyva,
     mert a lecke máshol már pontosan így tartalmazza). */
  const CARD_HOME = window.CARD_HOME || {};
  const lxSp = t => String(window.texToSpeech ? window.texToSpeech(t) : t).toLowerCase().replace(/\s+/g, " ").trim();
  const lxMath = s => [...String(s || "").matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g)].map(m => m[1] || m[2]);
  const lxPlain = s => String(s || "").replace(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g, " ").replace(/<[^>]+>/g, " ").toLowerCase().replace(/[^a-záéíóöőúüű0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  const lxName = s => lxPlain(String(s || "").replace(/\((emelt|emelt def\.)\)/g, " "));
  const lxWords = s => lxPlain(s).split(" ").filter(w => w.length >= 4);
  const LX_HOME = {};
  function lxCardHome(l) {
    if (LX_HOME[l.id]) return LX_HOME[l.id];
    const cs = l.cards || [], co = l.concepts || [];
    const cSp = co.map(c => lxMath(c[0] + " " + c[1]).map(lxSp).join(" | "));
    const cW = co.map(c => new Set(lxWords(c[0] + " " + c[1])));
    const r = cs.map((k, i) => {
      const o = CARD_HOME[l.id + ":" + i]; if (o !== undefined) return o;
      const nm = lxName(k[0]), fs = lxMath(k[1]).map(lxSp).filter(x => x.length >= 6), w = lxWords(k[1]);
      let best = -1, score = 0;
      co.forEach((c, j) => {
        let sc = 0;
        if (fs.length && fs.every(f => cSp[j].includes(f))) sc = 3;
        else if (nm && lxName(c[0]) === nm) sc = 2.5;
        else if (!fs.length && w.length) { const hit = w.filter(x => cW[j].has(x)).length / w.length; if (hit >= 0.75) sc = 2 + hit / 10; }
        if (sc > score) { score = sc; best = j; }
      });
      return best;
    });
    return (LX_HOME[l.id] = r);
  }
  // a fogalom bővebb magyarázata: érthetőbben, példa, jó tudni. A példa saját dobozban látszik; az „Érthetőbben” akkor, ha nincs kis ábra (különben az ábra magyaráz);
  // a többi egy „Bővebben” sor mögött nyílik; a „Részletesen” link leckénként egyszer (refs)
  function lxPlus(p, noteEx, refs, hasFig) {
    p = p || {};
    const ex = [p.p, noteEx].filter(Boolean), sec = (lab, html) => '<div class="kc-s"><h4>' + lab + "</h4>" + html + "</div>";
    let top = "", more = "";
    if (p.m) { if (hasFig) more += sec("Érthetőbben", M(p.m)); else top = '<div class="kc-e">' + M(p.m) + "</div>"; }
    if (p.j && p.j.length) more += sec("Jó tudni", '<ul class="f-pts">' + p.j.map(x => "<li>" + M(x, "inline") + "</li>").join("") + "</ul>");
    if (p.ref && BY_ID[p.ref] && !(refs && refs.has(p.ref))) { if (refs) refs.add(p.ref); more += '<p>Részletesen: <a href="#/tananyag/' + p.ref + '">' + esc(BY_ID[p.ref].num + " " + BY_ID[p.ref].title) + "</a></p>"; }
    return top + (ex.length ? '<div class="kc-p"><h4>Példa</h4>' + ex.map(x => "<p>" + M(x, "inline") + "</p>").join("") + "</div>" : "") +
      (more ? '<details class="kc-m"><summary>' + (p.m && hasFig ? "Bővebben, egyszerű szavakkal" : "Jó tudni még") + "</summary>" + more + "</details>" : "");
  }
  // áttekintő táblázatok (window.MTABLES): "+" igen, "-" nem, "+ szöveg" / "- szöveg" jelölés magyarázattal
  // egy hosszabb cella egyszer szerepel: az alatta levő azonos cellákkal összevonva (rowspan), távolabb visszautalással
  function lxTBody(t, cell) {
    const R = t.rows, span = R.map(r => r.map(() => 1));
    for (let j = 1; j < (R[0] || []).length; j++) for (let i = R.length - 1; i > 0; i--) if (R[i][j] === R[i - 1][j] && strip(R[i][j]).length >= 20) { span[i - 1][j] += span[i][j]; span[i][j] = 0; }
    return R.map((r, i) => "<tr>" + r.map((c, j) => {
      if (!j) return '<th scope="row">' + M(c, "inline") + "</th>";
      if (!span[i][j]) return "";
      const k = strip(c).length >= 20 ? R.findIndex((q, x) => x < i && q[j] === c) : -1;
      return "<td" + (span[i][j] > 1 ? ' rowspan="' + span[i][j] + '"' : "") + ">" + (k >= 0 ? "Ugyanaz, mint fent: " + M(R[k][0], "inline") : cell(c, t)) + "</td>";
    }).join("") + "</tr>").join("");
  }
  function lxTableHTML(l, i) {
    const cell = (v, o) => {
      const m = /^([+-])(?:\s+(.*))?$/.exec(v);
      if (!m) return M(v, "inline");
      const yes = m[1] === "+", w = o.sign ? (yes ? "+" : "−") : o.mark ? (yes ? "marad" : "megfordul") : (yes ? "igen" : "nem");
      const lab = '<span class="mt-c ' + (yes ? "y" : "n" + (o.sign || o.mark ? " w" : "")) + (o.sign ? " s" : "") + '">' + w + "</span>";
      return lab + (m[2] ? '<span class="mt-x">' + M(m[2], "inline") + "</span>" : "");
    };
    const t = window.MTABLES[l.id][i], hid = "mt-" + l.id + "-" + i;
    return '<div class="f-b mt"><h3 id="' + hid + '">' + esc(t.t) + "</h3>" +
      (t.intro ? '<p class="lx-note">' + M(t.intro, "inline") + "</p>" : "") +
      '<div class="mt-wrap f-tw" role="region" tabindex="0" aria-labelledby="' + hid + '"><table class="mt-t f-t n' + t.head.length + (t.sign ? " mt-sign" : "") + '"><thead><tr>' + t.head.map(h => '<th scope="col">' + M(h, "inline") + "</th>").join("") + "</tr></thead><tbody>" +
      lxTBody(t, cell) + "</tbody></table></div>" +
      (t.tip ? '<p class="mt-tip"><span class="lx-lbl">Jó tudni</span>' + M(t.tip, "inline") + "</p>" : "") + "</div>";
  }
  // egy fogalom: meghatározás, mellette kis ábra (58b–58f), alatta példa és nyitható kiegészítés; a képlete a jobb oldali dobozban van
  function lxConcept(l, j, refs) {
    const c = l.concepts[j], id = l.id, plus = (window.CONCEPT_PLUS || {})[id] || {};
    const noteEx = lxCardHome(l).map((hm, i) => hm === j && NOTES[id + ":" + i] ? NOTES[id + ":" + i][1] : "").filter(Boolean)[0] || "";
const fig = window.kisabraHTML(id + ":" + j);
    return '<div class="f-b f-c kc hlx' + (fig ? " kc-f" : "") + '" id="fo-' + id + "-" + j + '" tabindex="-1"><div class="kc-d"><h3>' + M(c[0], "inline") + '</h3><div class="f-cd">' + M(c[1]) + "</div></div>" + fig + '<div class="kc-x">' + lxPlus(plus[c[0]], noteEx, refs, !!fig) + "</div></div>";
  }
  // minden képlet, ami a Fogalmak és képletek fejezetben megjelenik (felolvasott alakban)
  function lxShownSpeech(l) {
    const home = lxCardHome(l);
    return (l.concepts || []).flatMap(c => lxMath(c[0] + " " + c[1])).concat((l.cards || []).filter((c, i) => home[i] !== -2).flatMap(c => lxMath(c[1]))).map(lxSp).join(" | ");
  }
  // összefoglaló: kimarad az a pont, amely csak a fent már szereplő képleteket ismétli
  function lxSummaryItems(l) {
    const items = [...String(l.summary || "").matchAll(/<li>([\s\S]*?)<\/li>/g)].map(m => m[1]);
    const shown = lxShownSpeech(l);
    return items.filter(x => {
      const fs = lxMath(x).map(lxSp).filter(f => f.length >= 4); if (!fs.length) return true;
      const rest = lxPlain(x).split(" ").filter(w => w.length >= 3).length;
      return !(fs.every(f => shown.includes(f)) && rest <= 5);
    });
  }
  // jelölések: kimarad a sor, amely egy fent már szereplő képletet ismétel
  function lxNotationHTML(l) {
    const n = X(l).notation; if (!n || !n.length) return "";
    const shown = (l.concepts || []).flatMap(c => lxMath(c[1])).concat((l.cards || []).flatMap(c => lxMath(c[1]))).map(lxSp).join(" | ");
    const rows = n.filter(r => !lxMath(r[0] + " " + r[1]).some(f => /=/.test(f) && lxSp(f).length >= 6 && shown.includes(lxSp(f))));
    return rows.length ? F.b("", ERS.more("Jelölések, amelyekkel találkozol", F.table(["Jel", "Mit jelent?"], rows.map(r => [M(r[0], "inline"), M(r[1], "inline")]), { cap: "Jelölések" })), "lx-jel") : "";
  }

  const LX_TICK = '<span class="lx-ck" aria-hidden="true">✓</span>';
  function pageLesson(id) {
    const l = BY_ID[id];
    if (!l) return pageNotFound();
    const t = topicOf(l.topic), S = lxSecs(l), seen = lxSeen(l), s = getStatus(l.id), nextL = PATH[PATH.indexOf(l) + 1];
    lastLesson = l.id; store.set("lastlesson", l.id);
    setTitle(l.num + " " + l.title);
    const left = remainingMinutes(l);
    const im = V.key(id, TIMG[l.topic]);
    let h = '<div class="lx" data-lid="' + id + '"><header class="lx-head">' + V.pic(im, "(max-width:1000px) 100vw,440px", 1) + crumbs([["Tananyag", "#/tananyag"], [t.num + ". " + t.short, "#/tananyag/tema/" + t.id], [l.num + " " + l.title]]) +
      '<h1 class="lesson-h1">' + esc(l.title).replace(/(Függvény|Differenciál)(?=[a-zé])/, "$1&shy;") + '</h1><p class="standfirst">' + M(l.blurb || "", "inline") + '</p><p class="lx-meta' + (s === 3 ? " ok" : "") + '">' + l.num + ". lecke. " + (s === 3 ? "A lecke kész." : left ? "Kb. " + left + " perc van hátra." : "Minden részét elolvastad.") + "</p></header>";
    h += '<nav class="lx-map" aria-label="A lecke részei"><div class="lx-ml" id="lx-ml"><ol>' +
      S.map(x => '<li><a href="#/tananyag/' + id + "/" + x[0] + '" data-scroll="sec-' + x[0] + '" data-sec="' + x[0] + '"' + (seen.includes(x[0]) ? ' class="seen"' : "") + ">" + M(x[1], "inline") + LX_TICK + (seen.includes(x[0]) ? '<span class="sr-only"> (kész)</span>' : "") + "</a></li>").join("") +
      '</ol></div></nav><div class="lx-main">' + hlBarHTML();
    const refs = new Set(); // a „Részletesen” link leckénként egyszer
    S.forEach(x => { h += x[3] != null ? lxTopic(l, x, refs) : LX_BODY[x[0]](l); });
    const isDone = s === 3;
    h += '<section class="lx-end" aria-labelledby="end-h"><h2 id="end-h">' + (isDone ? "Ez a lecke kész" : "Végeztél a leckével?") + '</h2><div class="btnrow">' +
      (!isDone ? '<button type="button" class="btn" data-act="lx-done" data-lesson="' + id + '">' + (nextL ? "Kész, tovább: " + esc(nextL.title) : "Kész") + "</button>" : nextL ? '<a class="btn" href="#/tananyag/' + nextL.id + '">Tovább: ' + esc(nextL.title) + "</a>" : "") +
      '<button type="button" class="btn ghost" data-act="lx-learn" data-lesson="' + id + '">Még tanulom</button></div></section>';
    return h + "</div></div>";
  }
  function lxGo(tg) {
    const dd = tg.closest("details") || (tg.matches(".example") ? tg.querySelector("details") : null); if (dd && !dd.open) dd.open = true;
    tg.scrollIntoView({ block: "start" });
    const hh = /^H[2-4]$/.test(tg.tagName) ? tg : tg.querySelector("h2");
    if (hh) { hh.setAttribute("tabindex", "-1"); hh.focus({ preventScroll: true }); }
  }
  // megjelenítés után: vázlat, ugrólinkek, fejezetenkénti nézet, olvasási haladás
  function wireLesson(l, target, anchor) {
    if (LESSON_IO) { LESSON_IO.disconnect(); LESSON_IO = null; }
    const root = app.querySelector(".lx"); if (!root) return;
    hlLesson(root, l);
    const S = lxSecs(l), ids = S.map(x => x[0]);
    root.addEventListener("click", e => {
      const a = e.target.closest && e.target.closest("a[data-scroll]"); if (!a) return;
      const tg = document.getElementById(a.dataset.scroll); if (!tg) return;
      e.preventDefault(); lxGo(tg);
    });
    const links = [...root.querySelectorAll(".lx-ml a[data-sec]")];
    const finish = sid => {
      const ch = Array.isArray(chs[l.id]) ? chs[l.id] : [];
      const had = lxSeen(l).includes(sid);
      if (!ch.includes(sid)) { chs[l.id] = ch.concat(sid); store.set("ch", chs); }
      startLesson(l.id);
      ((S.find(x => x[0] === sid) || [])[2] || []).forEach(k => markStep(l.id, k));
      if (S.every(x => x[3] == null || chs[l.id].includes(x[0]))) ["fogalmak", "peldak", "hibak"].forEach(k => markStep(l.id, k)); // minden téma kész
      if (!had && getStatus(l.id) < 3 && lxSeen(l).length === S.length) setStatus(l.id, 3); // minden része kész: a lecke is az (mint a töriben)
      links.forEach(a => { if (a.dataset.sec === sid && !a.classList.contains("seen")) { a.classList.add("seen"); a.insertAdjacentHTML("beforeend", '<span class="sr-only"> (kész)</span>'); } });
    };
    // régi fejezet- és lépésazonosító, horgony (pl. kf-…) vagy szakasz
    let sid = lxAlias(l, target);
    let anc = anchor ? document.getElementById(anchor) : null;
    if (anc && anc.closest(".lxc")) sid = anc.closest(".lxc").dataset.sec; // régi /tananyag/kf-… link: ahol a képlet most van
    if (!sid && target && document.getElementById(target)) { anc = document.getElementById(target); const x = anc.closest(".lxc"); sid = x ? x.dataset.sec : ""; }
    if (sid && !ids.includes(sid)) sid = "";
    /* fejezetenkénti nézet (alapból egy szakasz, „Kész, következő” gombbal); az URL a látott szakaszt követi */
    const ch = ERS.chapters.mount(root, { seen: lxSeen(l), start: sid, end: ".lx-end", onFinish: finish, href: x => "#/tananyag/" + l.id + "/" + x });
    const tg = anc || (sid && sid !== "lenyeg" ? document.getElementById("sec-" + sid) : null);
    if (tg) { if (ch) ch.reveal(tg); setTimeout(() => lxGo(tg), 0); }
    if (!("IntersectionObserver" in window)) return;
    let cur = null;
    const setCur = x => {
      if (x === cur) return; cur = x;
      links.forEach(a => a.dataset.sec === x ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));

      const k = /^tananyag/.test(x) ? "fogalmak" : ((S.find(q => q[0] === x) || [])[2] || [])[0];
      if (k && lastStep[l.id] !== k) { lastStep[l.id] = k; store.set("laststep", lastStep); }
    };
    const io = new IntersectionObserver(ents => ents.forEach(en => { if (en.isIntersecting && !en.target.hidden) setCur(en.target.dataset.sec); }), { rootMargin: "-30% 0px -60% 0px" });
    const io2 = new IntersectionObserver(ents => ents.forEach(en => { if (en.isIntersecting) { const x = en.target.closest(".lxc"); if (x && (x.dataset.sec !== "ellenorizd" || ERS.chapters.pref() === "all")) finish(x.dataset.sec); io2.unobserve(en.target); } }), { rootMargin: "-35% 0px -8% 0px" });
    const seen0 = lxSeen(l);
    root.querySelectorAll(".lxc").forEach(x => { io.observe(x); const en = x.querySelector(".lxc-end"); if (en && !seen0.includes(x.dataset.sec)) io2.observe(en); });
    LESSON_IO = { disconnect() { io.disconnect(); io2.disconnect(); } };
  }

  /* ---------- kiemelések (ugyanaz a rendszer, mint a töri és az irodalom oldalon) ----------
     Képletek (narancs): a lecke kártyáin szereplő képletek; Tételek, szabályok (kék): nevezetes tételek, elvek;
     Fogalmak (lila): a lecke fogalmai; Kulcsgondolatok (sárga aláhúzás): a szöveg kiemelt mondatrészei.
     Minden kategória ki-be kapcsolható, az „Átfutás” a többi szöveget elhalványítja. */
  const HL_CATS = ["ev", "nv", "fo", "km"];
  const HL_LAB = { ev: "Képletek", nv: "Tételek, szabályok", fo: "Fogalmak", km: "Kulcsgondolatok" };
  const HL_THM = ["Pitagorasz-tétel", "Thalész-tétel", "Thalész-kör", "koszinusztétel", "szinusztétel", "befogótétel", "magasságtétel", "skatulyaelv", "megoldóképlet", "Hérón-képlet", "Viète-formulák", "Viète-formula",
    "de Morgan-azonosságok", "de Morgan-azonosság", "de Morgan-szabály", "mérlegelv", "láncszabály", "szorzatszabály", "hányadosszabály", "hatványszabály", "összegszabály", "Newton–Leibniz-tétel", "háromszög-egyenlőtlenség",
    "Pascal-háromszög", "logikai szita", "szitaformula", "komplementer-módszer", "komplementer módszer", "binomiális tétel", "számelmélet alaptétele", "teljes indukció", "indirekt bizonyítás", "kerületi szögek tétele",
    "középponti és kerületi szögek tétele", "szögfelezőtétel", "húrnégyszögek tétele", "érintőnégyszögek tétele", "érintőszakaszok tétele", "Bolzano-tétel", "összegképlet", "törlesztőképlet", "hatványazonosságok",
    "nevezetes azonosságok", "logaritmus azonosságai", "teljes valószínűség tétele", "Bayes-tétel", "Venn-diagram", "Euler-egyenes", "Feuerbach-kör", "Steiner-tétel"];
  const HL_SKIP = "figcaption,a,button,h1,h2,h3,h4,h5,summary,code,svg,label,input,textarea,select,.hl,.chip,.lx-lbl,.m-tag,.mf,.mathblock,.katex,dt,.bv-k,.sr-only,.lvl,.tag,.lx-steps>li>b,.f-cau li>p:first-child>b,.f-t th";
  const hlEscR = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const hlPat = v => hlEscR(v).replace(/a$/, "[aá]").replace(/e$/, "[eé]").replace(/[-–]/g, "[-–]");
  function hlGroup(list, tail) {
    const vs = [...new Set(list.filter(v => v && v.length >= 3).map(v => v.trim()))].sort((a, b) => b.length - a.length);
    if (!vs.length) return null;
    const one = vs.map(v => new RegExp("^" + hlPat(v) + "$", "iu"));
    return { re: new RegExp("(^|[^\\p{L}\\p{N}])(" + vs.map(hlPat).join("|") + ")(\\p{L}{0," + tail + "})(?![\\p{L}\\p{N}])", "giu"), key: w => { for (let i = 0; i < vs.length; i++) if (one[i].test(w)) return vs[i].toLowerCase(); return w.toLowerCase(); } };
  }
  function hlScan(g, s) { const out = []; if (!g) return out; g.re.lastIndex = 0; let m; while ((m = g.re.exec(s))) { const a = m.index + m[1].length; out.push([a, a + m[2].length + m[3].length, g.key(m[2])]); } return out; }
  const HL_FO_STOP = new Set(["emelt", "emelt def.", "definíció", "definíciók", "példák", "példa", "tulajdonságok", "jelölések", "miért?", "műveletek", "alapösszefüggések", "összefüggések", "csoportosítás", "rendszer", "speciális értékek", "hasznos azonosságok",
    "nevezetes értékek", "testek részei", "irányítás", "alkalmazás szélsőértékre", "alapfogalom", "axióma", "megadási módok", "átlók száma", "szögösszegek", "szögek", "távolság", "összeg", "számtani", "mértani", "koordináták", "koordinátákból", "kétértelmű eset", "nagyságrendi viszony", "sorrend", "változás szorzóval", "vagy", "akkor", "csak akkor", "megengedő", "pont", "egyenes", "egyenesek", "modell", "megoldás"]);
  const HL_HEAD_STOP = new Set(["módszer", "módszere", "tétele", "tétel", "alak", "alakja", "száma", "eset", "értékek", "részei", "tag", "képlet", "egyenlet", "egyenlőtlenség", "függvény", "függvények", "halmaz", "szám", "pont", "él", "kör", "gráf", "gráfok", "sorozat", "sor", "vektor", "azonosságok", "határérték", "összege", "tulajdonság", "alakítás", "átalakítás", "modell", "szabályok", "megoldás", "egyenesek", "egyenes"]);
  function hlTerms(l) {
    const out = [];
    const add = t => { t = t.replace(/\s+/g, " ").replace(/[:.–-]+$/, "").trim(); if (t.length >= 4 && t.length <= 42 && /^\p{L}/u.test(t) && !HL_FO_STOP.has(t.toLowerCase())) out.push(t); };
    (l.concepts || []).forEach(c => String(c[0] || "").replace(/\$[^$]*\$/g, " ").replace(/<[^>]+>/g, " ").replace(/\((emelt|emelt def\.)\)/g, " ").replace(/„[^”]{0,14}”/g, " ").replace(/[()„”"]/g, ",").split(/[,/;]|\s[–-]\s|\s+és\s+/).forEach(t => {
      add(t);
      const w = t.trim().split(/\s+/);
      if (w.length >= 2 && w.length <= 4) { const h = w[w.length - 1]; if (h.length >= 6 && !HL_HEAD_STOP.has(h.toLowerCase()) && /^[a-záéíóöőúüű-]+$/.test(h) && !/(ben|ban|ból|ből|nál|nél|hoz|hez|höz|ra|re|val|vel|ja|je|a|e)$/.test(h)) add(h); }
    }));
    return out;
  }
  const hlNorm = s => String(s || "").toLowerCase().replace(/\s+/g, " ").trim();
  function hlApply(root, P) {
    const ev = [], seen = { nv: {}, fo: {}, ev: {} };
    const w = document.createTreeWalker(root, 5, { acceptNode: n => {
      if (n.nodeType === 3) return n.nodeValue.trim() ? 1 : 3;
      if (n.matches(".mf,.mathblock")) { ev.push(["m", n]); return 2; }
      if (n.tagName === "STRONG" || n.tagName === "B") { if (!n.closest(HL_SKIP)) ev.push(["b", n]); return 2; }
      return n.matches(HL_SKIP) ? 2 : 3;
    } });
    while (w.nextNode()) if (w.currentNode.nodeType === 3) ev.push(["t", w.currentNode]);
    ev.forEach(e => {
      if (e[0] === "m") { const k = hlNorm(e[1].getAttribute("aria-label")); if (!k) return; const x = P.ev[k] ? k : P.evl.find(y => k.includes(y)); if (x && !seen.ev[x]) { seen.ev[x] = 1; e[1].classList.add("hl", "hl-ev"); } return; }
      if (e[0] === "b") {
        const el = e[1], t = el.textContent.replace(/\s+/g, " ").trim(), nx = el.nextSibling;
        if (!t || /[:：]$/.test(t) || (nx && nx.nodeType === 3 && /^\s*:/.test(nx.nodeValue)) || el.querySelector(".mathblock")) return;
        let c = "km";
        for (const g of ["nv", "fo"]) { const hs = hlScan(P[g], t); let cov = 0; hs.forEach(h => { cov += h[1] - h[0]; }); if (hs.length && cov >= t.length * 0.6) { hs.forEach(h => { seen[g][h[2]] = 1; }); c = g; break; } }
        el.classList.add("hl", "hl-" + c); return;
      }
      const node = e[1], s = node.nodeValue, R = [];
      ["nv", "fo"].forEach(g => hlScan(P[g], s).forEach(h => R.push([h[0], h[1], g, h[2]])));
      if (!R.length) return;
      R.sort((a, b) => a[0] - b[0] || (b[1] - b[0]) - (a[1] - a[0]));
      const keep = []; let end = -1;
      R.forEach(r => { if (r[0] < end || seen[r[2]][r[3]]) return; seen[r[2]][r[3]] = 1; keep.push(r); end = r[1]; });
      if (!keep.length) return;
      const fr = document.createDocumentFragment(); let last = 0;
      keep.forEach(r => { if (r[0] > last) fr.appendChild(document.createTextNode(s.slice(last, r[0]))); const sp = document.createElement("span"); sp.className = "hl hl-" + r[2]; sp.textContent = s.slice(r[0], r[1]); fr.appendChild(sp); last = r[1]; });
      if (last < s.length) fr.appendChild(document.createTextNode(s.slice(last)));
      node.parentNode.replaceChild(fr, node);
    });
  }
  function hlLesson(root, l) {
    const evk = {};
    (l.cards || []).forEach(c => { const v = String(c[1] || ""); const parts = [...v.matchAll(/\$([^$]+)\$/g)].map(m => m[1]); parts.forEach(t => { if (t.replace(/\s/g, "").length >= 4) evk[hlNorm(window.texToSpeech ? window.texToSpeech(t) : t)] = 1; }); });
    const terms = hlTerms(l), thmL = HL_THM.map(x => x.toLowerCase());
    const P = { nv: hlGroup(HL_THM, 6), fo: hlGroup(terms.filter(x => !thmL.includes(x.toLowerCase())), 6), ev: evk, evl: Object.keys(evk).filter(y => y.length >= 14).sort((a, b) => b.length - a.length) };
    root.querySelectorAll(".hlx").forEach(x => { try { hlApply(x, P); } catch (e) { /* kiemelés nélkül is olvasható */ } });
    hlSync(root);
  }
  function hlPrefs() { const v = store.get("hl", null); return v && Array.isArray(v.off) ? v : { off: [] }; }
  function hlRootSync() { const p = hlPrefs(), r = document.documentElement; HL_CATS.forEach(c => r.classList.toggle("hlo-" + c, p.off.includes(c))); return p; }
  // a kapcsolósáv egyetlen összecsukott „Kiemelések” sor (mint a töriben)
  function hlBarHTML() {
    return '<details class="hl-dd"><summary><svg class="hl-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 4.5 5 5-8.8 8.8-5.6.6.6-5.6z"/><path d="M4 21h7"/></svg>Kiemelések</summary><div class="hl-bar" role="group" aria-label="Kiemelések">' +
      '<button type="button" class="hl-t hl-sk" data-hl="skim" aria-pressed="false"><svg class="hl-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>Átfutás</button><div class="hl-ts">' +
      HL_CATS.map(c => '<button type="button" class="hl-t" data-hl="' + c + '" aria-pressed="true"><i class="hl-sw hl-sw-' + c + '" aria-hidden="true"></i><span class="hl-tl">' + HL_LAB[c] + '</span><span class="hl-n"></span></button>').join("") +
      "</div></div></details>";
  }
  function hlSync(root) {
    const p = hlRootSync(); document.documentElement.classList.remove("hl-skim");
    root.querySelectorAll(".hl-bar .hl-t").forEach(b => {
      const c = b.dataset.hl; if (c === "skim") { b.setAttribute("aria-pressed", "false"); return; }
      const n = root.querySelectorAll(".hlx .hl-" + c).length;
      b.hidden = !n; b.querySelector(".hl-n").textContent = n; b.setAttribute("aria-pressed", String(!p.off.includes(c)));
    });
  }
  hlRootSync();
  document.addEventListener("click", e => {
    const b = e.target.closest ? e.target.closest(".hl-t") : null; if (!b) return;
    const c = b.dataset.hl, r = document.documentElement;
    if (c === "skim") { const on = !r.classList.contains("hl-skim"); r.classList.toggle("hl-skim", on); document.querySelectorAll(".hl-sk").forEach(x => x.setAttribute("aria-pressed", String(on))); return; }
    const p = hlPrefs(), i = p.off.indexOf(c); if (i >= 0) p.off.splice(i, 1); else p.off.push(c);
    store.set("hl", p); hlRootSync();
    document.querySelectorAll('.hl-t[data-hl="' + c + '"]').forEach(x => x.setAttribute("aria-pressed", String(!p.off.includes(c))));
  });

  /* ---------- gyakorlómenetek ---------- */
  function filterProblems(o) {
    return PROBLEMS.filter(x => (!o.tema || x.lesson.topic === o.tema) && (!o.szint || String(x.p.lvl) === String(o.szint)) && (!o.lecke || x.lesson.id === o.lecke));
  }
  function pickRun(pool, mode) {
    if (mode === "ismetlendo") return shuffle(pool.filter(x => isReview(x.key))).slice(0, RUN_LEN);
    const rev = shuffle(pool.filter(x => isReview(x.key)));
    const fresh = shuffle(pool.filter(x => !probState(x.key) || !probState(x.key).a));
    const rest = pool.filter(x => !rev.includes(x) && !fresh.includes(x)).sort((a, b) => (prob[a.key].t || 0) - (prob[b.key].t || 0));
    return rev.slice(0, 2).concat(fresh, rev.slice(2), rest).slice(0, RUN_LEN);
  }
  function examPick() {
    // vizsgaszerű vegyes menet: 10 feladat a hivatalos témakör-arányok szerint (2-3-2-2-1), főleg közepes és nehéz
    // egy helyre egy 16 pontos, II. részes feladat kerül (ha van), a témakörének kvótája eggyel csökken
    const counts = { t1: 2, t2: 3, t3: 2, t4: 2, t5: 1 };
    const big = shuffle(PROBLEMS.filter(x => x.p.lvl === 4))[0];
    let out = big ? [big] : [];
    if (big) counts[big.lesson.topic] = Math.max(0, counts[big.lesson.topic] - 1);
    TOPICS.forEach(t => {
      const pool = PROBLEMS.filter(x => x.lesson.topic === t.id && x.p.lvl !== 4);
      const hard = shuffle(pool.filter(x => x.p.lvl >= 2)), easy = shuffle(pool.filter(x => x.p.lvl < 2));
      out = out.concat(hard.concat(easy).slice(0, counts[t.id]));
    });
    return out;
  }
  function startRun(keys, title, kind, back) {
    if (!keys.length) return false;
    run = { keys, i: 0, res: {}, title, kind: kind || "normal", started: Date.now(), back: back || "#/gyakorlas" };
    store.set("run", run);
    location.hash = "#/gyakorlas/menet";
    return true;
  }
  function runTitle(o) {
    const parts = [];
    if (o.lecke && BY_ID[o.lecke]) parts.push(BY_ID[o.lecke].num + " " + BY_ID[o.lecke].title);
    else if (o.tema) parts.push(topicOf(o.tema).num + ". " + topicOf(o.tema).short); else parts.push("Minden témakör");
    if (o.szint) parts.push(LVL[o.szint].toLowerCase());
    if (o.mod === "ismetlendo") parts.push("ismétlendők");
    return parts.join(", ");
  }
  function pagePractice(params) {
    setTitle("Gyakorlás");
    const o = { tema: params.get("tema") || "", szint: params.get("szint") || "", mod: params.get("mod") || "", lecke: params.get("lecke") || "" };
    if (o.lecke && !BY_ID[o.lecke]) o.lecke = "";
    if (o.tema && !topicOf(o.tema)) o.tema = "";
    if (o.lecke && BY_ID[o.lecke]) o.tema = BY_ID[o.lecke].topic;
    const pool = filterProblems(o);
    const st = probStats(pool);
    const nx = nextLesson(), live = run && run.i < run.keys.length, first = live || o.tema || o.szint || o.mod || o.lecke, H = first ? "h1" : "h2";
    let h = "<" + H + ' id="gym-h">Gyakorlómenet</' + H + '><p>Öt feladat egymás után. A menetbe előbb az ismétlendő és a még meg nem oldott feladatok kerülnek. A végén látod, mi sikerült, és a hibásakat azonnal újra megoldhatod.</p>';
    if (live) h += '<div class="notice"><p><b>Félbehagyott menet:</b> ' + esc(run.title) + ", " + run.i + " / " + run.keys.length + ' feladat kész</p><div class="btnrow"><a class="btn" href="#/gyakorlas/menet">Folytatás</a><button type="button" class="btn ghost" data-act="run-end">Lezárás és eredmény</button></div></div>';
    h += '<form class="filters" id="pfilter">' + (o.lecke ? '<input type="hidden" name="lecke" value="' + esc(o.lecke) + '"><p class="ui" style="flex-basis:100%">Lecke: <strong>' + esc(BY_ID[o.lecke].num + " " + BY_ID[o.lecke].title) + '</strong> <a href="#/gyakorlas">minden lecke</a></p>' : '<label for="f-tema">Témakör' + topicSelect("f-tema", o.tema) + "</label>") +
      '<label for="f-szint">Szint<select id="f-szint" name="szint"><option value="">Mind</option>' + [1, 2, 3, 4].map(n => '<option value="' + n + '"' + (String(n) === o.szint ? " selected" : "") + ">" + LVL[n] + "</option>").join("") + "</select></label>" +
      '<label for="f-mod">Feladatok<select id="f-mod" name="mod"><option value="">Új és ismétlendő előnyben</option><option value="ismetlendo"' + (o.mod === "ismetlendo" ? " selected" : "") + ">Csak az ismétlendők</option></select></label></form>";
    h += '<p class="small muted">' + st.total + " feladat ebben a válogatásban" + (st.att ? "; megpróbáltál " + st.att + "-et, sikerült " + st.ok + ", ismétlendő " + st.rev : "") + ".</p>";
    const can = o.mod === "ismetlendo" ? st.rev > 0 : st.total > 0;
    h += '<div class="btnrow"><button type="button" class="btn" data-act="run-start" data-q="' + esc(new URLSearchParams(Object.entries(o).filter(e => e[1])).toString()) + '"' + (can ? "" : " disabled") + ">" + RUN_LEN + " feladatos menet indítása</button>" +
      (st.rev && o.mod !== "ismetlendo" ? '<a class="btn ghost" href="#/gyakorlas?' + new URLSearchParams(Object.entries(Object.assign({}, o, { mod: "ismetlendo" })).filter(e => e[1])).toString() + '">Csak az ismétlendők (' + st.rev + ")</a>" : "") + "</div>";
    if (!can && o.mod === "ismetlendo") h += '<p class="muted">Ebben a válogatásban nincs ismétlendő feladat.</p>';
    /* a ritkábban kellő részek lenyitható sorokban, a lap végén */
    const mix = '<p>10 feladat mind az öt témakörből, a hivatalos írásbeli irányadó arányai szerint (20–25–20–20–15%), főleg közepes és nehéz szinten, mérve az eltelt időt. Ez gyakorlás, nem hivatalos feladatsor és nincs pontozás: a valódi vizsgára a <a href="' + window.SOURCES[4].url + '" target="_blank" rel="noopener">hivatalos régi feladatsorokkal</a> készülj.</p><div class="btnrow"><button type="button" class="btn ghost" data-act="exam-start">Vegyes menet indítása</button></div>';
    h += V.fold([{ t: "Vizsgaszerű vegyes menet", s: "10 feladat mind az öt témakörből, időméréssel", h: mix },
      { t: "Ismétlés és feladatlista", s: "Hivatalos feladatok témakörönként, vagy az összes saját feladat egy listában", h: V.rows([rowO(esc(reviewHref()), "Ismétlés", "A kiválasztott témakörök hivatalos feladatai" + (SHARED_REVIEW ? ", PDF-ben" : "")), rowO("#/gyakorlas/lista" + (o.tema ? "?tema=" + o.tema : ""), "Az összes feladat listában", "Témakör és szint szerint szűrhető")], 1) }]);
    const form = '<section class="eg-rm eg-lt n" aria-labelledby="gym-h">' + h + "</section>", rv = probStats(PROBLEMS).rev;
    const time = V.time({ [first ? "h" : "h1"]: "Mennyi időd van gyakorolni?",
      5: [rowO("#/kepletek", "Képletek átnézése", "Mit kell fejből tudni, és mi van benne a függvénytáblában")],
      15: (rv ? [rowO("#/gyakorlas?mod=ismetlendo", "Az ismétlendő feladatok", rv + " feladat vár újrapróbálásra")] : []).concat([rowO("#/erettsegi?allapot=uj", "Egy érettségi részfeladat", "Hivatalos pontozással, megoldással"), rowO("#/szobeli", "Egy szóbeli tétel", "Mondd fel a vázlata alapján")]),
      45: (nx ? [rowO("#/tananyag/" + nx.id, esc(nx.title), "A következő lecke végig")] : []).concat([rowO("#/gyakorlas?tema=" + (nx ? nx.topic : TOPICS[0].id), "Öt feladatos menet", "A mostani témakörödből"), rowO("#/erettsegi", "Néhány érettségi feladat", "Témakörönként vagy feladatsoronként, megoldással")]),
      180: [rowO("#/proba", "Próbaérettségi", "Egy teljes feladatsor időre, pontozással")] });
    const pick = V.band("lt", "<h2>Vagy válassz magad</h2>" + V.tiles([{ img: "bizonyitas", href: "#/erettsegi", t: "Érettségi feladatok", s: "2024–2026, " + XPARTS.length + " részfeladat, hivatalos pontozással" }, { img: "derivalt", href: "#/proba", t: "Próbaérettségi", s: "Egy teljes feladatsor időre, pontozással" }, { img: "logika", href: "#/szobeli", t: "Szóbeli tételek", s: "A szóbeli tételek vázlatai" }]));
    return { html: first ? form + time + pick : time + pick + form, topic: o.tema || null };
  }
  function pageRun() {
    if (!run || !run.keys.length) { location.replace("#/gyakorlas"); return { html: "", topic: null }; }
    if (run.i >= run.keys.length) { location.replace("#/gyakorlas/eredmeny"); return { html: "", topic: null }; }
    setTitle("Gyakorlómenet");
    const x = PROB[run.keys[run.i]];
    let h = '<div class="page">' + crumbs([["Gyakorlás", "#/gyakorlas"], ["Menet: " + run.title]]);
    h += '<div class="run-head"><h1>' + (run.i + 1) + ". feladat / " + run.keys.length + '</h1><ol class="dots" aria-label="A menet állása">' + run.keys.map((k, i) => {
      const r = run.res[k]; return '<li class="' + (r || (i === run.i ? "cur" : "")) + '"><span class="sr-only">' + (i + 1) + ". " + (r === "ok" ? "sikerült" : r === "bad" ? "nem sikerült" : r === "skip" ? "kihagyva" : i === run.i ? "aktuális" : "hátravan") + "</span></li>";
    }).join("") + "</ol>" + (run.kind === "vizsga" ? '<p class="muted ui" id="timer"></p>' : "") + "</div>";
    h += problemHTML(x, { inRun: true, showLesson: true, hl: 2 });
    h += '<div class="assess run-assess ui"><span>Megoldottad? Nézd meg a megoldást, és értékeld magad őszintén.</span><div class="btnrow"><button type="button" class="btn" data-act="run-ok">Sikerült</button><button type="button" class="btn ghost" data-act="run-bad">Nem sikerült</button><button type="button" class="linkbtn" data-act="run-skip">Kihagyom</button></div></div>';
    h += '<p class="ui"><button type="button" class="linkbtn" data-act="run-end">Menet lezárása most</button></p>';
    return { html: h + "</div>", topic: x.lesson.topic };
  }
  function pageRunResult() {
    if (!run) { location.replace("#/gyakorlas"); return { html: "", topic: null }; }
    setTitle("A menet eredménye");
    const keys = run.keys;
    const ok = keys.filter(k => run.res[k] === "ok"), bad = keys.filter(k => run.res[k] === "bad"), skipped = keys.filter(k => !run.res[k] || run.res[k] === "skip");
    const mins = Math.round(((run.ended || Date.now()) - run.started) / 60000);
    let h = '<div class="page">' + crumbs([["Gyakorlás", "#/gyakorlas"], ["Eredmény"]]);
    h += '<section class="prose"><h1>A menet eredménye</h1><p class="lead">' + esc(run.title) + "</p><p>Megpróbáltál <strong>" + (ok.length + bad.length) + "</strong> feladatot " + keys.length + "-ből, ebből <strong>" + ok.length + "</strong> sikerült." +
      (bad.length ? " <strong>" + bad.length + "</strong> feladatot érdemes újra megoldani." : "") + (run.kind === "vizsga" ? " Eltelt idő: kb. " + mins + " perc." : "") + "</p></section>";
    const row = (k, label, cls) => { const x = PROB[k]; return '<li><span class="res ' + cls + '">' + label + '</span><div><div class="rq">' + M(x.p.q, "inline") + '</div><div class="small muted">' + lessonLink(x.lesson, "ellenorizd") + ", " + LVL[x.p.lvl] + "</div></div></li>"; };
    h += '<ol class="result-list">' + keys.map(k => run.res[k] === "ok" ? row(k, "Sikerült", "ok") : run.res[k] === "bad" ? row(k, "Ismételd", "bad") : row(k, "Nem próbáltad", "skip")).join("") + "</ol>";
    h += '<div class="btnrow">' + (bad.length || skipped.length ? '<button type="button" class="btn" data-act="run-retry">' + (bad.length ? "Hibás feladatok újra (" + bad.length + ")" : "Kihagyottak újra (" + skipped.length + ")") + "</button>" : "") +
      '<button type="button" class="btn ghost" data-act="run-again">Új menet ugyanígy</button><a class="btn ghost" href="#/gyakorlas">Vissza a gyakorláshoz</a></div>';
    if (bad.length) {
      h += '<section class="block"><h2 class="section-title">Mi okozta a hibát?</h2><p class="prose">Jelöld meg minden elrontott feladatnál, hol akadtál el. A javaslat megmutatja, melyik lecke melyik részét érdemes átnézni, és bekerül az ismétlési javaslataid közé is.</p>' +
        bad.map(k => '<div class="diag-item"><div class="rq"><strong>' + esc(PROB[k].lesson.num) + ".</strong> " + M(PROB[k].p.q, "inline") + "</div>" + diagHTML(PROB[k], prob[k] ? prob[k].m : null) + "</div>").join("") + "</section>";
    }
    h += suggestionsHTML(reviewSuggestions(5));
    return { html: h + "</div>", topic: null };
  }
  function pageProblemList(params) {
    setTitle("Összes feladat");
    const top0 = params.get("tema") || "", top = topicOf(top0) ? top0 : "", lvl = params.get("szint") || "";
    let h = '<div class="page">' + crumbs([["Gyakorlás", "#/gyakorlas"], ["Összes feladat"]]);
    h += '<section class="prose"><h1>Összes feladat</h1><p class="lead">Böngészéshez. Értékelés után a feladat állapota itt és a menetekben is frissül.</p></section>';
    h += '<form class="filters" id="lfilter"><label for="l-tema">Témakör' + topicSelect("l-tema", top) + '</label><label for="l-szint">Szint<select id="l-szint" name="szint"><option value="">Mind</option>' + [1, 2, 3, 4].map(n => '<option value="' + n + '"' + (String(n) === lvl ? " selected" : "") + ">" + LVL[n] + "</option>").join("") + "</select></label></form>";
    const list = filterProblems({ tema: top, szint: lvl });
    h += '<p class="count">' + list.length + " feladat</p><div class=\"problems\">" + list.map(x => problemHTML(x, { showLesson: true, hl: 2 })).join("") + "</div>";
    return { html: h + "</div>", topic: top || null };
  }

  /* ---------- képlettár ---------- */
  /* ---------- fejből vagy függvénytáblából? (data/memo.js) ---------- */
  const MEMO_T = {
    t: ["Függvénytáblában", "Benne van a függvénytáblában: az írásbelin kikeresheted."],
    bt: ["Függvénytábla + bizonyítás", "Benne van a függvénytáblában, de a követelmény a bizonyítását is kéri: azt fejből kell tudnod."],
    dt: ["Definíció – függvénytáblában", "Benne van a függvénytáblában, de a szóbelin pontosan ki kell mondanod."],
    b: ["Fejből + bizonyítás", "Nincs a függvénytáblában, és a követelmény a bizonyítását is kéri."],
    d: ["Definíció – fejből", "Nincs a függvénytáblában; pontosan ki kell tudnod mondani."],
    f: ["Fejből", "Nincs a függvénytáblában: tanuld meg, vagy tudd levezetni."],
    e: ["Gondolatmenet – értsd meg", "Nem kikeresendő képlet: a lényegét kell értened."]
  };
  const MEMO_ORDER = ["t", "bt", "dt", "f", "b", "d", "e"];
  // jelölés: kód, OH-pont (ha van), oldal a függvénytáblában (ha benne van)
  function memoOf(key) {
    const [id, i] = key.split(":"); const m = (window.MEMO || {})[id]; const c = m && m[+i]; if (!c) return null;
    const p = c.split(":"), k = p[0];
    return { k, r: k === "b" || k === "bt" ? p[1] : null, page: k === "bt" ? p[2] : (k === "t" || k === "dt") ? p[1] : null };
  }
  const inTable = m => m && (m.k === "t" || m.k === "bt" || m.k === "dt");
  function memoTagHTML(key) {
    const m = memoOf(key); if (!m) return "";
    const t = MEMO_T[m.k];
    return '<div class="memo-row"><span class="memo memo-' + m.k + '" title="' + esc(t[1]) + '">' + t[0] + "</span>" +
      (m.page ? '<span class="memo-page" title="' + esc(window.MEMO_SOURCE || "") + '">Fgv. ' + esc(m.page) + ". o.</span>" : "") +
      (m.r ? '<span class="memo-oh">OH ' + esc(m.r.replace(/-[KE]\d+$/, "")) + "</span>" : "") + "</div>";
  }
  function memoCounts(list) { const c = {}; MEMO_ORDER.forEach(k => { c[k] = 0; }); list.forEach(x => { const m = memoOf(x.key); if (m) c[m.k]++; }); return c; }
  function pageFormulas(params) {
    setTitle("Képlettár");
    const top0 = params.get("tema") || "", top = topicOf(top0) ? top0 : "";
    const list = CARDS.filter(x => !top || x.lesson.topic === top);
    let h = '<div class="page">' + crumbs([["Képlettár"]]);
    h += '<section class="prose"><h1>Képlettár</h1><p class="lead">Az összes lecke képlet- és fogalomkártyája: mit kell fejből tudni, és mit kereshetsz ki a függvénytáblázatban.</p></section>';
    const mem = params.get("mem") || "";
    const memOk = key => { if (!mem) return true; const m = memoOf(key); if (!m) return false; return mem === "fejbol" ? ["b", "d", "f", "bt", "dt"].includes(m.k) : mem === "tabla" ? inTable(m) : mem === "nincs" ? ["b", "d", "f"].includes(m.k) : mem === "bizonyit" ? (m.k === "b" || m.k === "bt") : m.k === "e"; };
    const cnt = memoCounts(list), nIn = list.filter(x => inTable(memoOf(x.key))).length;
    h += '<details class="sec memo-help" id="fejbol"' + (mem ? "" : " open") + '><summary><h2 class="sec-sum">Mit kell fejből tudni, és mit kereshetsz ki?</h2></summary>' +
      '<div class="prose"><p>A jelölések az Oktatási Hivatal <strong>' + esc(window.MEMO_SOURCE || "") + '</strong> kiadására vonatkoznak; minden kártyánál ott a függvénytábla oldalszáma (Fgv.). ' + nIn + " / " + list.length + " kártya tartalma megtalálható benne. Ha más kiadást használsz, ellenőrizd a sajátodban.</p>" +
      '<p><strong>Írásbelin</strong> a saját függvénytáblázatodat használhatod (akár többet is), de nem lehet benne jegyzet, cetli vagy könyvjelző. <strong>Az emelt szóbelin</strong> a vizsgaszervező ad képlettárat; a definíciót, a tételt és a bizonyítását viszont neked kell kimondanod – ezért a függvénytáblában szereplő, de bizonyítandó tételeket és a definíciókat is meg kell tanulnod. A keresgélés is időbe kerül: a sokszor használt képleteket érdemes akkor is fejből tudni, ha kikereshetők.</p>' +
      '<ul class="memo-legend">' + MEMO_ORDER.map(k => '<li><span class="memo memo-' + k + '">' + MEMO_T[k][0] + '</span> <span class="ml-n">' + cnt[k] + " kártya</span> " + MEMO_T[k][1] + "</li>").join("") + "</ul>" +
      '<p class="muted small">A „bizonyítás” jelölés a hivatalos részletes követelmények szövegén alapul („Bizonyítsa”, „Igazolja”).</p></div></details>';
    h += '<form class="filters" id="kfilter"><label for="k-tema">Témakör' + topicSelect("k-tema", top) + '</label><label for="k-mem">Mutasd<select id="k-mem" name="mem">' +
      [["", "Mind"], ["nincs", "Nincs a függvénytáblában (fejből)"], ["tabla", "Benne van a függvénytáblában"], ["bizonyit", "Bizonyítandó tételek"], ["fejbol", "Szóbelire fejből (definíció, bizonyítás)"], ["ert", "Gondolatmenetek"]].map(o => '<option value="' + o[0] + '"' + (o[0] === mem ? " selected" : "") + ">" + o[1] + "</option>").join("") + "</select></label></form>";
    let shown = 0, body = "";
    TOPICS.filter(t => !top || t.id === top).forEach(t => {
      let th = "";
      lessonsOf(t.id).forEach(l => {
        const cs = (l.cards || []).map((c, i) => [c, l.id + ":" + i]).filter(x => memOk(x[1])); shown += cs.length;
        if (cs.length) th += '<div class="block-sm" data-fl-sub><h3 class="h-small">' + lessonLink(l, "tananyag") + '</h3><div class="cards">' + cs.map(x => '<div class="kq" data-fq="' + esc(ERS.util.norm(strip(x[0][0]) + " " + strip(x[0][1]) + " " + l.num + " " + l.title)) + '">' + cardFlipHTML(x[0], x[1], true) + "</div>").join("") + "</div></div>";
      });
      if (th) body += '<details class="ers-flg"><summary><span class="ers-flg-t">' + t.num + ". " + esc(t.title) + '</span><span class="ers-flg-c" data-fl-c></span></summary><div class="ers-flg-b">' + th + "</div></details>";
    });
    // kulcsszavas keresés a kártyák szövegében (a témakör- és „Mutasd” szűrő fent, ez a böngészőben szűr tovább)
    if (shown) h += '<div class="ers-flwrap" id="kqfl">' + ERS.filter.formHTML({ id: "kq", aria: "Keresés a kártyákban", label: "Keresés a kártyák szövegében (pl. szinusztétel, szórás)", value: params.get("q") || "" }) + body + "</div>";
    else h += '<p class="muted ui">Ebben a szűrésben nincs kártya.</p>';
    return { html: h + "</div>", topic: top || null };
  }
  /* Ismétlés: a régi kártyás oldal helyén (a régi #/ismetles könyvjelzők is ide jönnek) */
  function pageReview() {
    setTitle("Ismétlés");
    let h = '<div class="page">' + crumbs([["Ismétlés"]]);
    h += '<section class="prose"><h1>Ismétlés</h1><p class="lead">Az ismétlés témakörönkénti feladatgyűjtő lett: kiválasztod a témaköröket, és összegyűjti hozzájuk a hivatalos érettségi feladatokat' + (SHARED_REVIEW ? ", átlátható, letölthető PDF-ben, a megoldások helyével." : ".") + "</p>" +
      (SHARED_REVIEW ? '<div class="btnrow"><a class="btn" href="' + esc(reviewHref()) + '">Témakörök kiválasztása</a></div>' : "<p>Ebben a változatban a témakör feladatait az Érettségi feladatok oldalon találod. A PDF-feladatsor a közös érettségi oldal Ismétlés részében készíthető.</p>") + "</section>";
    const row = (href, k, t, small) => '<li><a class="row" href="' + esc(href) + '"><span class="row-k">' + k + '</span><span class="row-t">' + t + "<small>" + small + '</small></span><span class="row-m"><span class="row-a" aria-hidden="true"></span></span></a></li>';
    h += '<section class="block"><h2 class="section-title">Témakörök</h2><ol class="rows">' + TOPICS.map(t => { const n = XPARTS.filter(x => x.topics.includes(t.id)).length; return n ? row(reviewHref(t.id), (Number(t.num) < 10 ? "0" : "") + t.num, esc(t.title), n + " hivatalos részfeladat") : ""; }).join("") + "</ol></section>";
    return { html: h + "</div>", topic: null };
  }

  /* ---------- keresés ---------- */
  function pageSearch(params) {
    setTitle("Keresés");
    const q = (params.get("q") || "").trim();
    let h = '<div class="page">' + crumbs([["Keresés"]]);
    h += '<section class="prose"><h1>Keresés' + (q ? ": „" + esc(q) + "”" : "") + "</h1>" + '<form id="sform" class="sform" role="search"><label for="s-q">Fogalom, képlet vagy feladat, például: diszkrimináns, Thalész, szórás</label><span class="xq-row"><input id="s-q" name="q" type="search" value="' + esc(q) + '" autocomplete="off"><button type="submit" class="btn">Keresés</button></span></form></section>';
    if (!q) return h + "</div>";
    const nq = norm(q);
    const res = [];
    // ha a keresett szóban van ékezet, ékezethelyesen keresünk („kör” ne adja ki a „korábbi”-t); ékezet nélkül mindent elfogad
    const exact = norm(q) !== q.toLowerCase().trim(), lq = q.toLowerCase().trim();
    const hit = text => exact ? strip(text).toLowerCase().includes(lq) : norm(text).includes(nq);
    const snippet = (html, n) => snippetX(html, n, exact ? lq : "");
    PATH.forEach(l => {
      if (hit(l.title) || hit(l.blurb)) res.push([3, "Lecke", lessonLink(l), hit(l.blurb) ? snippet(l.blurb, nq) : M(l.blurb || "", "inline")]);
      (l.concepts || []).forEach((c, i) => { if (hit(c[0]) || hit(c[1])) res.push([2, "Fogalom, " + l.num + " " + l.title, '<a href="' + lxHref(l, "f", i) + '">' + M(c[0], "inline") + "</a>", snippet(c[1], nq)]); });
      (l.cards || []).forEach((c, i) => { if (hit(c[0]) || hit(c[1])) res.push([2, "Képlet, " + l.num + " " + l.title, '<a href="' + lxHref(l, "k", i) + '">' + M(c[0], "inline") + "</a>", M(c[1], "inline")]); });
      const e0 = l.x || {};
      if (e0.plain && hit(e0.plain)) res.push([2, "Magyarázat, " + l.num + " " + l.title, '<a href="#/tananyag/' + l.id + '/lenyeg">Először egyszerűen</a>', snippet(e0.plain, nq)]);
      (e0.choose || []).forEach(c => { if (hit(c[0]) || hit(c[1])) res.push([2, "Módszerválasztás, " + l.num + " " + l.title, '<a href="#/tananyag/' + l.id + '/igy">' + M(c[1], "inline") + "</a>", snippet(c[0], nq)]); });
      (e0.steps || []).forEach(c => { if (hit(c[0]) || hit(c[1])) res.push([1, "Módszer lépése, " + l.num + " " + l.title, '<a href="#/tananyag/' + l.id + '/igy">' + M(c[0], "inline") + "</a>", snippet(c[1], nq)]); });
      (l.mistakes || []).forEach((m, i) => { const t0 = Array.isArray(m) ? m.join(" ") : m; if (hit(t0)) res.push([1, "Gyakori hiba, " + l.num + " " + l.title, '<a href="' + lxHref(l, "h", i) + '">' + M(Array.isArray(m) ? m[0] : m, "inline") + "</a>", ""]); });
      (l.examples || []).forEach((e, i) => { if (hit(e.title) || hit(e.q)) res.push([1, "Kidolgozott példa, " + l.num + " " + l.title, '<a href="' + lxHref(l, "p", i) + '">' + M(e.title, "inline") + "</a>", ""]); });
    });
    XPARTS.forEach(x => { if (exact ? hit([x.t.intro, x.p.pre, x.p.q].join(" ")) : xHay(x).includes(nq)) res.push([1, "Érettségi feladat, " + xLabel(x), '<a href="#/erettsegi?x=' + x.key + '">' + esc(x.tags.map(g => BY_ID[g].title).join(", ")) + "</a>", snippet([x.p.q, x.p.pre, x.t.intro].find(t0 => t0 && hit(t0)) || x.p.q, nq)]); });
    window.EXAM.oralTopics.forEach((o, i) => { const v = ORAL[i]; if (!v) return; const all = [o[0], v.d, v.t, v.b, v.f, v.a].join(" "); if (hit(all)) res.push([2, "Szóbeli tétel " + (i + 1) + ".", '<a href="#/szobeli/' + (i + 1) + '">' + esc(o[0]) + "</a>", snippet([v.d, v.t, v.b, v.f, v.a].find(x => hit(x)) || v.t, nq)]); });
    REQS.forEach(r => { if (hit(r.text) || hit(r.secTitle) || norm(r.id) === nq || norm("oh " + r.sec) === nq || norm(r.sec) === nq) res.push([1, "Hivatalos követelmény", ohNum(r.sec) + " " + reqTag(r.level) + " " + esc(r.secTitle), esc(r.text) + ", " + lessonsForReq(r.id).map(l => lessonLink(l, null, true)).join(", ")]); });
    res.sort((a, b) => b[0] - a[0]);
    h += '<p class="count" aria-live="polite">' + res.length + " találat</p>";
    if (!res.length) h += '<p>Próbálj rövidebb vagy más szót, vagy nézd át a <a href="#/tananyag">tananyag tartalomjegyzékét</a>.</p>';
    h += '<ul class="results">' + res.slice(0, 150).map(r => '<li><span class="kind">' + esc(r[1]) + '</span><div class="rt">' + r[2] + "</div>" + (r[3] ? '<div class="small muted">' + r[3] + "</div>" : "") + "</li>").join("") + "</ul></div>";
    return h;
  }
  // a találat helye az eredeti szövegben: betűnként hasonlítunk, mert norm() a képletjeleket is kiveszi, és elcsúszna a kiemelés
  const plainIdx = (s, nq) => Array.from(s, ch => ch.length === 1 ? (ch.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") || " ").charAt(0) : "  ").join("").indexOf(nq);
  // keresési kivonat: a képleteket ($…$) nem vágjuk el és nem bontjuk szét, hanem KaTeX-szel jelenítjük meg
  function snippet(html, nq) { return snippetX(html, nq, ""); }
  function snippetX(html, nq, lq) {
    const s = String(html || "").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    const segs = []; s.replace(/\$\$[^$]+\$\$|\$[^$]+\$/g, (m, off) => { segs.push([off, off + m.length]); return m; });
    const inSeg = x => segs.find(g => x > g[0] && x < g[1]);
    let i = lq ? s.toLowerCase().indexOf(lq) : plainIdx(s, nq); if (i >= 0 && inSeg(i)) i = -1; // képleten belüli találatot nem jelölünk
    let a = i < 0 ? 0 : Math.max(0, i - 60), b = i < 0 ? Math.min(s.length, 170) : Math.min(s.length, i + nq.length + 90);
    let g; if ((g = inSeg(a))) a = g[0]; if ((g = inSeg(b))) b = g[1];
    const mark = i < 0 ? null : [i, i + nq.length];
    let out = "", pos = a;
    const text = (x, y) => { if (y <= x) return; if (mark && mark[0] >= x && mark[1] <= y) out += esc(s.slice(x, mark[0])) + "<mark>" + esc(s.slice(mark[0], mark[1])) + "</mark>" + esc(s.slice(mark[1], y)); else out += esc(s.slice(x, y)); };
    segs.filter(g2 => g2[0] >= a && g2[1] <= b).forEach(g2 => { text(pos, g2[0]); out += s.slice(g2[0], g2[1]); pos = g2[1]; });
    text(pos, b);
    return (a ? "…" : "") + M(out, "inline") + (b < s.length ? "…" : "");
  }

  /* ---------- haladás ---------- */
  function progressCounts() {
    return { lessons: Object.keys(status).filter(k => status[k] > 0).length, probs: Object.keys(prob).length, cards: Object.keys(cards).length };
  }
  function exportData() {
    const data = { status, steps, laststep: lastStep, prob, cards, lastlesson: lastLesson, ftab, plan, xprob, ch: chs, quick, proba };
    return JSON.stringify({ app: "emelt-matek", version: 1, saved: new Date().toISOString(), data }, null, 1);
  }
  function parseImport(text) {
    let o; try { o = JSON.parse(text); } catch (e) { return { error: "Ez nem érvényes mentési kód (nem olvasható JSON)." }; }
    if (!o || o.app !== "emelt-matek" || !o.data || typeof o.data !== "object") return { error: "Ez nem ennek az oldalnak a mentése." };
    const d = o.data, obj = v => v && typeof v === "object" && !Array.isArray(v);
    if (!obj(d.status || {}) || !obj(d.prob || {}) || !obj(d.cards || {}) || !obj(d.steps || {})) return { error: "A mentés sérült: hiányzó vagy hibás részek." };
    // csak ismert leckék, feladatok és kártyák kerülnek be
    const pick = (src, ok) => Object.fromEntries(Object.entries(src || {}).filter(([k]) => ok(k)));
    return { data: {
      status: pick(d.status, k => BY_ID[k] && [0, 1, 2, 3].includes(d.status[k])),
      steps: Object.fromEntries(Object.entries(pick(d.steps, k => BY_ID[k] && Array.isArray(d.steps[k]))).map(([k, v]) => [k, v.filter((x, i, a) => STEPS.includes(x) && a.indexOf(x) === i)])),
      laststep: pick(d.laststep, k => BY_ID[k]),
      prob: pick(d.prob, k => PROB[k] && obj(d.prob[k])),
      cards: pick(d.cards, k => CARD[k] && obj(d.cards[k]) && Number.isInteger(d.cards[k].box) && d.cards[k].box >= 1 && d.cards[k].box <= 5 && Number.isFinite(d.cards[k].due)),
      lastlesson: BY_ID[d.lastlesson] ? d.lastlesson : null,
      ftab: pick(d.ftab, k => CARD[k] && d.ftab[k] === true),
      xprob: pick(d.xprob, k => XP[k] && (d.xprob[k] === "ok" || d.xprob[k] === "bad")),
      ch: Object.fromEntries(Object.entries(pick(d.ch, k => BY_ID[k] && Array.isArray(d.ch[k]))).map(([k, v]) => [k, v.filter(x => typeof x === "string" && /^[a-z]+(-\d{1,2})?$/.test(x))])),
      quick: pick(d.quick, k => /^[a-z0-9-]+:k?\d+$/.test(k) && BY_ID[k.split(":")[0]] && (d.quick[k] === "ok" || d.quick[k] === "bad")),
      plan: planOk(d.plan) && parseDay(d.plan.exam) && parseDay(d.plan.start) ? d.plan : null,
      proba: prClean(d.proba)
    }, saved: o.saved && !isNaN(new Date(o.saved)) ? o.saved : null };
  }
  let pendingImport = null, flash = "";
  async function saveFile(name, text) {
    // a claude.ai-on közzétett oldalon a mentést a platform kínálja fel; helyben egyszerű letöltés
    try {
      if (window.claude && typeof window.claude.use === "function") {
        const dl = await window.claude.use("downloads");
        if (dl) { await dl.save({ filename: name, data: text }); return "saved"; }
      }
    } catch (e) { if (e && e.code === "declined") return "declined"; }
    try {
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "application/json" })); a.download = name;
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); return "saved";
    } catch (e) { return "failed"; }
  }
  /* ---------- tanulási terv a vizsga napjáig ---------- */
  // 2027. május–júniusi vizsgaidőszak: matematika írásbeli 2027. május 4., kedd 9:00 (1/2026. (VII. 31.) OGYM rendelet 2. melléklete)
  const EXAM_DEFAULT = "2027-05-04";
  const isoDay = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const parseDay = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
  const mondayOf = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const huDay = d => d.toLocaleDateString("hu-HU", { month: "long", day: "numeric" });
  const huDayNoDot = d => huDay(d).replace(/\.$/, "");
  const huNum = x => String(x).replace(".", ",");
  const daysTo = d => Math.ceil((d - new Date(new Date().toDateString())) / DAY);
  // becsült tanulási idő percben: elmélet + kidolgozott példák + a feladatok egy része
  function lessonMinutes(l) {
    const pt = PROBLEMS.filter(x => x.lesson === l).reduce((a, x) => a + (x.p.t || 5), 0);
    return Math.round((40 + 7 * (l.examples || []).length + 0.8 * pt) / 5) * 5;
  }
  const planDone = l => getStatus(l.id) >= 2 || stepsDone(l.id).length === STEPS.length;
  function remainingMinutes(l) { return planDone(l) ? 0 : Math.round(lessonMinutes(l) * (1 - 0.8 * stepsDone(l.id).length / STEPS.length)); }
  function buildPlan(exam, hours, reviewWeeks) {
    const start = mondayOf(new Date()), examD = parseDay(exam);
    const studyEnd = addDays(mondayOf(examD), -7 * reviewWeeks);
    const W = Math.max(1, Math.round((studyEnd - start) / (7 * DAY)));
    const cap = hours * 60, todo = STUDY_ORDER.filter(l => !planDone(l));
    const weeks = Array.from({ length: W }, () => []);
    let cum = 0, total = 0;
    todo.forEach(l => { const m = remainingMinutes(l); total += m; weeks[Math.min(W - 1, Math.floor(cum / cap))].push(l.id); cum += m; });
    return { exam, hours, review: reviewWeeks, created: isoDay(new Date()), start: isoDay(start), weeks, total, need: Math.ceil(total / W / 60 * 2) / 2 };
  }
  function planState() {
    if (!plan) return null;
    const start = parseDay(plan.start), examD = parseDay(plan.exam);
    const wi = Math.floor((mondayOf(new Date()) - start) / (7 * DAY));
    const behind = plan.weeks.slice(0, Math.max(0, wi)).flat().filter(id => BY_ID[id] && !planDone(BY_ID[id]));
    const cur = wi >= 0 && wi < plan.weeks.length ? plan.weeks[wi].filter(id => BY_ID[id]) : [];
    return { start, examD, wi, behind, cur, inReview: wi >= plan.weeks.length };
  }
  function planCardHTML() {
    const examD = parseDay(plan ? plan.exam : EXAM_DEFAULT), left = daysTo(examD);
    if (left < 0) return "";
    if (!plan) return '<section class="feature plan-cta"><p class="eyebrow">Még ' + left + ' nap a vizsgáig</p><p>Az írásbeli ' + examD.getFullYear() + ". " + huDayNoDot(examD) + '-én lesz. Mennyi idő jut egy-egy témára? Készíts tervet: a hátralévő leckéket hetekre osztjuk.</p><div class="btnrow"><a class="btn ghost" href="#/terv">Tanulási terv készítése</a></div></section>';
    const st = planState();
    let h = '<section class="feature plan-card" aria-labelledby="plan-h"><p class="eyebrow">Tanulási terv, még ' + left + ' nap</p><h2 id="plan-h">' + (st.inReview ? "Ismétlési hetek" : "Ezen a héten") + "</h2>";
    if (st.inReview) h += '<p>A leckék végére értél a tervben. Most vegyes menetek, régi érettségi feladatsorok és az ismétlendő feladatok jönnek.</p>';
    else if (st.cur.length) h += '<ul class="plan-list">' + st.cur.map(id => { const l = BY_ID[id]; return '<li class="' + (planDone(l) ? "done" : "") + '"><a href="#/tananyag/' + id + '">' + esc(l.num + " " + l.title) + "</a></li>"; }).join("") + "</ul>";
    else h += "<p>Erre a hétre nincs új lecke a tervben.</p>";
    if (st.behind.length) h += '<p class="plan-behind">Lemaradás: ' + st.behind.length + " lecke a korábbi hetekből.</p>";
    return h + '<div class="btnrow"><a class="btn ghost" href="#/terv">A teljes terv</a></div></section>';
  }
  function pagePlan() {
    setTitle("Tanulási terv");
    // új tervnél a heti óraszám a közös tervből jön (napi perc a matekra × heti napok), ha be van állítva
    const obp = ERS.profile.get(), obs = obp && obp.onboarded && obp.subjects.indexOf("e") >= 0 ? (ERS.onboard.split(obp) || {}).e : 0;
    const p = plan || { exam: EXAM_DEFAULT, hours: obs ? Math.max(1, Math.min(40, Math.round(obs * obp.days / 30) / 2)) : 5, review: 3 };
    const examD = parseDay(p.exam), left = daysTo(examD);
    let h = '<div class="page">' + crumbs([["Haladás", "#/haladas"], ["Tanulási terv"]]);
    h += '<section class="prose"><h1>Tanulási terv a vizsga napjáig</h1><p class="lead">Megadod, mikor vizsgázol és hetente nagyjából mennyi időd van; a még nem befejezett leckéket a javasolt tanulási sorrendben (az előismeretek előre kerülnek) hetekre osztjuk. A vizsga előtti utolsó hetek ismétlésre maradnak.</p></section>';
    let form = '<form class="plan-form" id="planform"><label for="pl-exam">A vizsga napja<input type="date" id="pl-exam" name="exam" value="' + esc(p.exam) + '" required></label>' +
      '<label for="pl-hours">Heti tanulási idő (óra)<input type="number" id="pl-hours" name="hours" min="1" max="40" step="0.5" value="' + p.hours + '" required></label>' +
      '<label for="pl-rev">Ismétlésre hagyott hetek<select id="pl-rev" name="review">' + [0, 1, 2, 3, 4, 5, 6].map(n => '<option value="' + n + '"' + (n === +p.review ? " selected" : "") + ">" + n + "</option>").join("") + "</select></label>" +
      '<div class="btnrow"><button type="submit" class="btn">' + (plan ? "Újratervezés a mostani állapotból" : "Terv elkészítése") + "</button>" + (plan ? '<button type="button" class="btn ghost" data-act="plan-delete">Terv törlése</button>' : "") + "</div>" +
      '<p class="muted small">A 2027. tavaszi matematika írásbeli 2027. május 4-én, kedden 9 órakor kezdődik (a 2026/2027. tanév rendjéről szóló rendelet szerint); az emelt szóbelik június 2. és 9. között lesznek. Őszi vizsgához vagy más dátumhoz írd át a napot.</p></form>';
    if (!plan) return h + form + "</div>";
    const st = planState();
    h += '<section class="feature"><p class="eyebrow">' + (left >= 0 ? "Még " + left + " nap a vizsgáig" : "A vizsga napja elmúlt") + "</p>" +
      "<p>A terv " + plan.created.replace(/-/g, ". ") + ". állapot szerint " + plan.weeks.flat().length + " leckét oszt el " + plan.weeks.length + " hétre, összesen kb. " + Math.round(plan.total / 60) + " óra tanulással." + (plan.need > plan.hours ? ' <strong>A heti ' + plan.hours + " óra ehhez kevés: kb. " + huNum(plan.need) + " óra kellene hetente</strong>, különben az utolsó tanulási hétre túl sok lecke jut." : "") + "</p>" +
      (st.behind.length ? '<p class="plan-behind">Lemaradás: ' + st.behind.length + " lecke a korábbi hetekből (" + st.behind.map(id => BY_ID[id].num).join(", ") + '). Az „Újratervezés” gombbal a maradékot újraosztjuk.</p>' : (st.wi > 0 ? '<p class="plan-ok">Tartod a tervet.</p>' : "")) +
      '<p class="muted small">Egy lecke akkor számít késznek, ha minden fejezetét végigcsináltad, vagy az állapotát „Gyakorlom” vagy „Kész” értékre állítottad. A becsült idő a lecke példáinak és feladatainak becsült idejéből számolódik, ezért csak tájékoztató.</p></section>';
    // az üres heteknek egy-egy teljes hivatalos feladatsort adunk (a legrégebbitől)
    const spare = {}; { const papers = EXAMS.slice().reverse(); let pi = 0; plan.weeks.forEach((w, i) => { if (!w.some(id => BY_ID[id]) && i >= st.wi && papers[pi]) spare[i] = papers[pi++]; }); }
    h += '<ol class="plan-weeks">' + plan.weeks.map((w, i) => {
      const ws = addDays(st.start, 7 * i), we = addDays(ws, 6), cur = i === st.wi, past = i < st.wi;
      const ls = w.filter(id => BY_ID[id]), mins = ls.reduce((a, id) => a + lessonMinutes(BY_ID[id]), 0), done = ls.filter(id => planDone(BY_ID[id])).length;
      const body = ls.length ? '<ul class="plan-list">' + ls.map(id => { const l = BY_ID[id]; return '<li class="' + (planDone(l) ? "done" : past ? "late" : "") + '"><a href="#/tananyag/' + id + '">' + esc(l.num + " " + l.title) + '</a> <span class="muted small">kb. ' + lessonMinutes(l) + " perc</span></li>"; }).join("") + "</ul>" : (spare[i] ? '<p class="small">Tartalék hét: írj próbaérettségit egy teljes feladatsorból 240 perc alatt – <a href="#/proba/' + spare[i].id + '">' + esc(spare[i].label) + '</a> –, és javítsd ki a hivatalos útmutató részpontjai szerint.</p>' : '<p class="muted small">Szabad hét – ismételj vagy oldj meg vegyes menetet.</p>');
      return '<li class="pw' + (cur ? " current" : "") + (past ? " past" : "") + '"><details' + (cur || (!past && i < st.wi + 2) ? " open" : "") + '><summary><span class="pw-h">' + (i + 1) + ". hét, " + huDay(ws) + " – " + huDay(we) + (cur ? ", <strong>most</strong>" : "") + '</span><span class="pw-m">' + done + "/" + ls.length + " kész, kb. " + huNum(Math.round(mins / 60 * 2) / 2) + " óra</span></summary>" + body + "</details></li>";
    }).join("") + "</ol>";
    if (plan.review > 0) {
      const rs = addDays(st.start, 7 * plan.weeks.length);
      h += '<section class="block"><h2 class="section-title">Ismétlési hetek (' + plan.review + "), " + huDay(rs) + " – " + huDay(addDays(parseDay(plan.exam), -1)) + '</h2><ul class="rule-list">' +
        '<li><strong>Hetente legalább egy teljes, régi emelt szintű feladatsor</strong> 240 perc alatt, utána javítás a hivatalos útmutató szerint. <a href="#/erettsegi">A hat hivatalos feladatsor itt</a>, <a href="https://www.oktatas.hu/kozneveles/erettsegi/feladatsorok" rel="noopener" target="_blank">további feladatsorok (oktatas.hu)</a></li>' +
        '<li><strong>Vizsgaszerű vegyes menetek</strong> a témakör-arányok szerint, időméréssel. <a href="#/gyakorlas">Gyakorlás</a></li>' +
        '<li><strong>Az ismétlendőnek jelölt feladatok</strong> és a Haladás oldalon javasolt témák. <a href="#/gyakorlas?mod=ismetlendo">Ismétlendő feladatok</a></li>' +
        '<li><strong>Kártyák naponta</strong>, főleg a fejből tudandók. <a href="#/kepletek?mem=fejbol">Fejből tudandó kártyák</a></li>' +
        '<li><strong>Szóbeli:</strong> tételenként definíció, tétel és bizonyítás hangosan elmondva. <a href="#/szobeli">Szóbeli tételvázlatok</a></li></ul></section>';
    }
    h += '<details class="sec plan-settings"><summary><h2 class="sec-sum">A terv beállításai: vizsganap ' + esc(plan.exam.replace(/-/g, ". ")) + ".; heti " + plan.hours + " óra; " + plan.review + " ismétlési hét</h2></summary>" + form + "</details>";
    return h + "</div>";
  }

  function alertMsg(form, text) { let m = form.querySelector(".form-msg"); if (!m) { m = document.createElement("p"); m.className = "form-msg"; m.setAttribute("role", "alert"); form.appendChild(m); } m.textContent = text; }
  function pageProgress() {
    setTitle("Haladás");
    const c = [0, 0, 0, 0]; PATH.forEach(l => c[getStatus(l.id)]++);
    const ps = probStats(PROBLEMS);
    let h = "";
    const xok = XPARTS.filter(x => xprob[x.key] === "ok").length, xbad = XPARTS.filter(x => xprob[x.key] === "bad").length;
    const nx = nextLesson(), sug = reviewSuggestions(8);
    h += V.band("lt", (flash ? '<p class="flash" role="status">' + esc(flash) + "</p>" : "") + "<h1>" + c[3] + " lecke kész az " + V.bol(PATH.length) + '</h1><p class="eg-su">A sáv minden darabja egy lecke. A haladásod csak ebben a böngészőben tárolódik. <button type="button" class="linkbtn" data-act="jump" data-target="ers-bk-h">Mentés és visszatöltés</button></p>' + V.legend() +
      V.prog(TOPICS.map(t => ({ href: "#/tananyag/tema/" + t.id, t: esc(t.short), segs: lessonsOf(t.id).map(l => getStatus(l.id) === 3 ? "d" : nx && nx.id === l.id ? "c" : "") })))) +
      V.band("dk", '<div class="eg-k2"><div><h2 id="gy-h">Ezt érdemes átnézni</h2><p>A „Nem sikerült” és az ismétlendőnek jelölt feladataid alapján. Ha megjelölted, hol akadtál el, a javaslat oda visz.' + (ps.rev ? ' <a href="#/gyakorlas?mod=ismetlendo">Újra gyakorlom az ismétlendőket</a>' : "") + "</p></div>" +
        (sug.length ? V.rows(sug.map(x => rowO("#/tananyag/" + x.l.id + "/" + (lxAlias(x.l, x.step) || "igy"), esc(x.l.title), x.n + " ismétlendő feladat" + (x.bad ? ", " + x.bad + " utoljára nem sikerült" : ""), esc(lxSecT(x.l, x.step))))) : '<p class="eg-su">Még nincs mit ismételni. Az elrontott és ismétlendőnek jelölt feladatok leckéi itt jelennek meg.</p>') + "</div>", 'aria-labelledby="gy-h"') +
      '<section class="eg-rm eg-lt"><div class="page">';
    flash = "";
    h += '<section class="block" aria-labelledby="hal-n"><h2 class="section-title" id="hal-n">Számokban</h2><dl class="hal-n">' +
      "<div><dt>Kész leckék</dt><dd><b>" + c[3] + "/" + PATH.length + "</b></dd></div>" +
      "<div><dt>Érettségi részfeladatok</dt><dd><b>" + xok + "/" + XPARTS.length + "</b> sikerült" + (xbad ? ', <a href="#/erettsegi?allapot=bad">' + xbad + " nem sikerült</a>" : "") + "</dd></div>" +
      "<div><dt>Saját feladatok</dt><dd><b>" + ps.ok + "/" + ps.total + "</b> sikerült" + (ps.rev ? ', <a href="#/gyakorlas?mod=ismetlendo">' + ps.rev + " ismétlendő</a>" : "") + "</dd></div>" + prLast() + "</dl></section>";
    h += '<section class="block" aria-labelledby="xp-h"><h2 class="section-title" id="xp-h">Érettségi részfeladatok témakörönként</h2><p class="small muted">Amelyeknél jelölted, hogy sikerült. <a href="#/erettsegi?allapot=uj">A még nem jelöltek</a></p>' +
      TOPICS.map(t => { const tl = XPARTS.filter(x => x.topics.includes(t.id)), ok = tl.filter(x => xprob[x.key] === "ok").length; return '<div class="bar-row"><a href="#/erettsegi?tema=' + t.id + '">' + esc(t.title) + "</a>" + bar(ok, tl.length) + "<span>" + ok + "/" + tl.length + "</span></div>"; }).join("") + "</section>";
    h += '<section class="block" aria-labelledby="ls-h"><h2 class="section-title" id="ls-h">Leckék</h2><ul class="lx-recall">' + TOPICS.map(t => {
      const ls = lessonsOf(t.id), d = ls.filter(l => getStatus(l.id) === 3).length;
      return '<li><details class="lx-rc"><summary><span>' + esc(t.title) + '</span><span class="lx-rc-s">' + d + "/" + ls.length + " kész</span></summary>" + '<ol class="rows">' + ls.map(l => { const st = probStats(PROBLEMS.filter(x => x.lesson.id === l.id)), k = lxSeen(l).length;
        return lxRow("#/tananyag/" + l.id, "", esc(l.title), k + "/" + lxSecs(l).length + " rész, " + st.ok + "/" + st.total + " saját feladat", STATUS[getStatus(l.id)] === STATUS[0] ? "" : STATUS[getStatus(l.id)]); }).join("") + "</ol></details></li>";
    }).join("") + '</ul><form id="stform" class="stform"><label for="st-l">Lecke<select id="st-l">' + PATH.map(l => '<option value="' + l.id + '">' + esc(l.num + " " + l.title) + "</option>").join("") + '</select></label><label for="st-v">Állapota<select id="st-v" data-status="' + PATH[0].id + '">' +
      STATUS.map((nm, i) => '<option value="' + i + '"' + (i === getStatus(PATH[0].id) ? " selected" : "") + ">" + nm + '</option>').join("") + '</select></label><span class="small" id="st-msg" role="status"></span></form></section>';
    const cnt = progressCounts();
    h += '<section class="prose" aria-labelledby="ers-bk-h"><h2 class="section-title" id="ers-bk-h">Közös mentőfájl (mindhárom tantárgy)</h2><div id="ers-bk"></div></section>';
    h += '<section class="prose"><details class="lx-rc"><summary><span>Csak a matek mentése és visszatöltése</span></summary><div class="lx-rc-b"><p>A haladásod csak ebben a böngészőben van. Ha gépet vagy böngészőt váltasz, vagy törlöd a böngészési adatokat, előtte mentsd el. A mentés egy kis JSON-fájl (vagy egy szövegként másolható mentési kód), amelyet később itt visszatölthetsz.</p>' +
      '<p class="small muted">Most mentve lenne: ' + cnt.lessons + " lecke állapota, " + cnt.probs + " feladat eredménye és a többi jelölésed.</p>" +
      '<div class="btnrow"><button class="btn" type="button" data-act="export-file">Mentés fájlba</button><button class="btn ghost" type="button" data-act="export-code" aria-expanded="false" aria-controls="export-box">Mentési kód mutatása</button></div>' +
      '<div id="export-box" hidden><label for="export-text">Mentési kód – jelöld ki és másold egy biztonságos helyre</label><textarea id="export-text" rows="5" readonly></textarea><div class="btnrow"><button class="btn ghost small" type="button" data-act="export-copy">Másolás a vágólapra</button></div></div>' +
      '<p class="small" id="export-msg" aria-live="polite"></p>' +
      '<h3>Visszatöltés</h3><p class="small muted">A visszatöltés felülírja az ebben a böngészőben lévő haladást.</p>' +
      '<div class="import-row"><label for="import-file">Mentett fájl kiválasztása</label><input id="import-file" type="file" accept=".json,application/json"></div>' +
      '<div><label for="import-text">vagy illeszd be a mentési kódot</label><textarea id="import-text" rows="3"></textarea></div>' +
      '<div class="btnrow"><button class="btn ghost" type="button" data-act="import-check">Visszatöltés…</button></div>' +
      '<div id="import-confirm" class="confirm" role="group" aria-labelledby="import-q" hidden><p id="import-q"></p><div class="btnrow"><button class="btn warn" type="button" data-act="import-do">Igen, betöltöm</button><button class="btn ghost" type="button" data-act="import-cancel">Mégse</button></div></div>' +
      '<p class="small" id="import-msg" aria-live="polite"></p></div></details></section>';
    h += '<section class="prose" aria-labelledby="reset-h"><h2 class="section-title" id="reset-h">Újrakezdés</h2><p>Itt törölheted az összes jelölésedet: leckeállapotokat, lépéseket, feladateredményeket, ismétlendő jelöléseket és a többi beállítást. Ezt nem lehet visszavonni, ezért előtte érdemes menteni.</p>' +
      '<div class="btnrow"><button class="btn warn" data-act="reset1" type="button" aria-controls="reset2" aria-expanded="false">Összes jelölés törlése…</button></div>' +
      '<div id="reset2" class="confirm" role="group" aria-labelledby="reset-q" hidden><p id="reset-q"><strong>Biztosan törlöd az összes jelölést?</strong> Elvész ' + cnt.lessons + " lecke állapota, " + cnt.probs + ' feladat eredménye és minden más jelölésed. Ez nem vonható vissza.</p><div class="btnrow"><button class="btn warn" data-act="reset3" type="button">Igen, mindent törlök</button><button class="btn ghost" data-act="reset4" type="button">Mégse</button><button class="btn ghost" data-act="export-file" type="button">Előbb mentek</button></div></div>' +
      '<p class="small" id="reset-msg" aria-live="polite"></p></section>';
    return h + "</div></section>";
  }

  /* ---------- követelmények, vizsga, források ---------- */
  // A követelmény tanulási állapota: a hozzá rendelt leckék közül a legelőrehaladottabbé
  const reqState = id => lessonsForReq(id).reduce((m, l) => Math.max(m, getStatus(l.id)), 0);
  let reqFilter = { q: "", tema: "", szint: "", allapot: "" };
  function pageRequirements(params) {
    setTitle("Követelmények");
    ["q", "tema", "szint", "allapot"].forEach(k => { if (params && params.get(k) !== null) reqFilter[k] = params.get(k); });
    const missing = REQS.filter(r => !lessonsForReq(r.id).length);
    const nK = REQS.filter(r => r.level === "K").length, nE = REQS.filter(r => r.level === "E").length;
    let h = '<div class="page" id="reqroot">' + crumbs([["Követelmények és lefedettség"]]);
    h += '<section class="prose"><h1>Követelmények és lefedettség</h1><p class="lead">A hivatalos részletes vizsgakövetelmény mind a ' + REQS.length + ' pontja, a hivatalos sorrendben és számozással, mellette a feldolgozó lecke.</p>' +
      "<p>" + reqTag("K") + " középszintű követelmény (" + nK + " pont): az emelt szintű vizsgának is része, ott nehezebb feladatokban. " + reqTag("E") + " kifejezetten emelt szintű többletkövetelmény (" + nE + " pont).</p>" +
      "<p>" + (missing.length ? '<strong class="warn-text">' + missing.length + " pont nincs leckéhez rendelve.</strong>" : "Mind a " + REQS.length + " pont legalább egy leckéhez hozzá van rendelve.") + "</p>" +
      '<p class="srcline">Forrás: <a href="' + window.SOURCES[0].url + '" target="_blank" rel="noopener">' + esc(window.SOURCES[0].name) + "</a>. Ellenőrizve: " + fmtDate(window.CHECKED) + "</p></section>";
    h += '<aside class="legend" aria-label="A számozás magyarázata"><p><strong>Kétféle szám szerepel az oldalon.</strong></p><ul>' +
      "<li>" + ohNum("5.2") + " – a <strong>hivatalos követelménypont</strong> száma az Oktatási Hivatal dokumentumában. Mellette a „2. középszintű pont” azt jelzi, hogy az adott alfejezet hányadik mondata (a középszintű vagy az emelt szintű oszlopban).</li>" +
      '<li><span class="lnum">5.3. lecke</span> – az oldal <strong>saját leckeszáma</strong>, a tanulási sorrend szerint. Egy OH-pontot több lecke is feldolgozhat, és egy lecke több OH-pontot is. Például a valószínűség-számítás az OH 5.2 pont, de nálunk az 5.3. és 5.4. lecke.</li></ul></aside>';
    h += '<form class="filters reqfilters" id="reqfilter" role="search" aria-label="Követelmények szűrése">' +
      '<label for="r-q" class="grow">Kulcsszó<input id="r-q" name="q" type="search" value="' + esc(reqFilter.q) + '" placeholder="pl. Thalész, szórás, OH 3.3.1" autocomplete="off"></label>' +
      '<label for="r-tema">Témakör' + topicSelect("r-tema", reqFilter.tema) + "</label>" +
      '<label for="r-szint">Szint<select id="r-szint" name="szint"><option value="">Mind</option><option value="K"' + (reqFilter.szint === "K" ? " selected" : "") + '>Középszint</option><option value="E"' + (reqFilter.szint === "E" ? " selected" : "") + ">Emelt többlet</option></select></label>" +
      '<label for="r-allapot">Tanulási állapot<select id="r-allapot" name="allapot"><option value="">Mind</option>' + STATUS.map((n, i) => '<option value="' + i + '"' + (reqFilter.allapot === String(i) ? " selected" : "") + ">" + n + "</option>").join("") + "</select></label>" +
      '<button type="button" class="btn ghost small" data-act="req-clear">Szűrők törlése</button><button type="button" class="btn ghost small" data-fl-all>Összes kinyitása</button></form>' +
      '<p class="count" id="req-count" aria-live="polite"></p><p class="small muted">A tanulási állapot a ponthoz rendelt leckék közül a legelőrehaladottabbé.</p>';
    TOPICS.forEach(t => {
      const rs = REQS.filter(r => r.topic === t.id);
      h += '<details class="ers-flg reqsec" data-topic="' + t.id + '"><summary><span class="ers-flg-t">' + t.num + ". " + esc(t.title) + '</span><span class="ers-flg-c" data-fl-c></span></summary><div class="ers-flg-b"><div class="tablewrap"><table class="reqtable"><thead><tr><th scope="col">OH-pont</th><th scope="col">Szint</th><th scope="col">Követelmény</th><th scope="col">Lecke (saját szám)</th><th scope="col">Állapot</th></tr></thead><tbody>' +
        rs.map(r => {
          const ls = lessonsForReq(r.id); const st = reqState(r.id);
          const hay = norm([r.id, "oh " + r.sec, r.secTitle, r.text, ls.map(l => l.num + " " + l.title).join(" ")].join(" "));
          return '<tr class="' + (ls.length ? "" : "miss") + '" data-topic="' + r.topic + '" data-level="' + r.level + '" data-state="' + st + '" data-hay="' + esc(hay) + '"><td class="num" data-label="OH-pont">' + ohNum(r.sec) + '<span class="small muted d-block">' + reqSub(r.id) + '</span></td><td data-label="Szint">' + reqTag(r.level) + '</td><td data-label="Követelmény"><span class="small muted">' + esc(r.secTitle) + "</span><br>" + esc(r.text) + '</td><td data-label="Lecke">' + (ls.length ? ls.map(l => lessonLink(l, null, true)).join("<br>") : "Nincs lefedve") + '</td><td data-label="Állapot"><span class="ls s' + st + '">' + STATUS[st] + "</span></td></tr>";
        }).join("") +
        "</tbody></table></div></div></details>";
    });
    h += '<p class="muted" id="req-none" hidden>Nincs a szűrőknek megfelelő követelmény. Próbálj rövidebb kulcsszót, vagy töröld a szűrőket.</p>';
    return h + "</div>";
  }
  function applyReqFilter(initial) {
    const f = reqFilter, nq = norm(f.q || "").trim();
    let shown = 0;
    document.querySelectorAll(".reqtable tbody tr").forEach(tr => {
      const ok = (!f.tema || tr.dataset.topic === f.tema) && (!f.szint || tr.dataset.level === f.szint) && (f.allapot === "" || tr.dataset.state === f.allapot) && (!nq || tr.dataset.hay.includes(nq));
      tr.hidden = !ok; if (ok) shown++;
    });
    // témakörcsoportok: üres rejtve, darabszám, szűrésnél a találatos nyitva, alaphelyzetben mobilon csukva
    ERS.filter.sync(document.getElementById("reqroot"), { item: ".reqtable tbody tr", active: !!(nq || f.tema || f.szint || f.allapot !== ""), initial: !!initial });
    const c = document.getElementById("req-count"); if (c) c.textContent = shown + " / " + REQS.length + " követelménypont látszik";
    const none = document.getElementById("req-none"); if (none) none.hidden = shown > 0;
  }
  function pageExam() {
    setTitle("A vizsga");
    const E = window.EXAM;
    let h = '<div class="page">' + crumbs([["A vizsga"]]);
    h += '<section class="prose"><h1>A vizsga</h1><p class="lead">Ha tudod, hogyan épül fel a vizsga, jobban be tudod osztani az idődet és a gyakorlást. Az adatok a hivatalos vizsgaleírásból származnak.</p></section>';
    h += '<div class="onecol"><section><h2 class="section-title">Írásbeli: ' + E.written.minutes + " perc, " + E.written.points + " pont</h2><ul>" + E.written.parts.map(p => "<li><strong>" + p.name + " (" + p.points + " pont):</strong> " + esc(p.text) + "</li>").join("") + "</ul><p>" + esc(E.written.textual) + "</p><p><strong>Segédeszközök:</strong> " + esc(E.written.tools) + "</p></section>" +
      '<section><h2 class="section-title">Irányadó tartalmi arányok</h2><div class="tablewrap"><table><tbody>' + E.written.ratios.map(r => "<tr><td>" + esc(r[0]) + '</td><td class="num">' + r[1] + "%</td></tr>").join("") + '</tbody></table></div><p class="small muted">Hozzávetőleges arányok: sok feladat több témakört érint, és a választható feladatok miatt eltolódhatnak.</p><p><a href="#/gyakorlas">Vizsgaszerű vegyes menet ezekkel az arányokkal</a></p></section></div>';
    h += '<section class="block"><h2 class="section-title">Szóbeli: ' + E.oral.minutes + " perc, " + E.oral.points + ' pont</h2><p class="prose">' + esc(E.oral.text) + '</p><div class="tablewrap narrow"><table><thead><tr><th>Értékelési szempont</th><th>Pont</th></tr></thead><tbody>' + E.oral.scoring.map(r => "<tr><td>" + esc(r[0]) + '</td><td class="num">' + r[1] + "</td></tr>").join("") + "</tbody></table></div><p>" + esc(E.oral.total) + "</p></section>";
    h += '<section class="block"><h2 class="section-title">Emelt szintű szóbeli tételcímek</h2><p class="small muted prose">A 2026. októberi vizsgaidőszak hivatalos tételcímei, mellettük a kapcsolódó leckék. A 2027. május–júniusi tételcímek ' + fmtDate(window.CHECKED) + '-án még nem jelentek meg; a Hivatal legalább 60 nappal a vizsgaidőszak előtt teszi közzé őket. <a href="' + window.SOURCES[2].url + '" target="_blank" rel="noopener">Hivatalos PDF</a></p>' +
      '<div class="tablewrap"><table><thead><tr><th>#</th><th>Tétel</th><th>Leckék</th></tr></thead><tbody>' + E.oralTopics.map((o, i) => '<tr><td class="num">' + (i + 1) + ".</td><td>" + esc(o[0]) + (ORAL[i] ? ' <a class="small" href="#/szobeli/' + (i + 1) + '">Tételvázlat</a>' : "") + "</td><td>" + o[1].filter(x => BY_ID[x]).map(x => lessonLink(BY_ID[x])).join("<br>") + "</td></tr>").join("") + "</tbody></table></div></section>";
    h += '<section class="block" aria-labelledby="strat-h"><h2 class="section-title" id="strat-h">Vizsgastratégia: így szerezz pontot</h2><div class="twocol">' +
      '<div><h3>Az írásbeli idejének beosztása</h3><ul class="rule-list">' +
      '<li><strong>Az első percekben olvasd át a II. rész öt feladatát</strong>, és döntsd el, melyiket hagyod ki: azt, amelyiknél a legkevesebb részt tudnád biztosan megoldani. A kihagyott feladat sorszámát be kell írnod a feladatlapra.</li>' +
      '<li><strong>Tervezz feladatonként időt</strong> a pontszám arányában, és hagyj a végére ellenőrzést. Egy részfeladatnál ne ragadj le: lépj tovább, és térj vissza rá.</li>' +
      '<li><strong>Gyakorold teljes feladatsoron is:</strong> a <a href="#/proba">próbaérettségi</a> 240 perces órával végigvezet egy teljes hivatalos feladatsoron, a végén részenként és témakörönként látod az eredményt. A <a href="#/erettsegi">hat hivatalos feladatsor</a> egyben is megnyitható, a tanulási terv tartalékheteibe pedig be is osztja őket.</li></ul></div>' +
      '<div><h3>Ami a javítókulcs szerint pontot ér</h3><ul class="rule-list">' +
      '<li><strong>A gondolatmenet, nem csak a végeredmény:</strong> a részpontok a lépésekért járnak (felírt összefüggés, egyenlet, helyettesítés). Írd le, honnan jön egy szám.</li>' +
      '<li><strong>Válaszmondat, mértékegység, kerekítés:</strong> szöveges feladatnál írd le a választ a kérdés szavaival, mértékegységgel, a kért pontossággal.</li>' +
      '<li><strong>Ellenőrzés és kikötés:</strong> értelmezési tartomány, hamis gyök kizárása, behelyettesítés – ezekért gyakran külön pont jár.</li>' +
      '<li><strong>Indoklás:</strong> ha a feladat azt kéri, hogy „igazolja” vagy „indokolja”, a tétel megnevezése vagy a következtetés kimondása is pontot ér.</li></ul>' +
      '<p class="small muted">Minden érettségi feladat megoldásánál látod a hivatalos részpontokat; ezekből derül ki leginkább, mire figyel a javító.</p></div></div></section>';
    h += '<section class="block"><h2 class="section-title">Innen tovább</h2><ul class="quicklinks plain-list"><li><a href="#/szobeli">Szóbeli tételvázlatok</a></li><li><a href="#/erettsegi">Hivatalos érettségi feladatok</a></li><li><a href="#/proba">Próbaérettségi</a></li><li><a href="#/terv">Tanulási terv</a></li><li><a href="#/kovetelmenyek">Követelmények és lefedettség</a></li></ul></section>';
    h += '<section class="prose"><h2 class="section-title">A hivatalos kompetencia-leírás röviden</h2><ul>' + (window.COMPETENCES || []).map(c => "<li><strong>" + esc(c[0]) + ":</strong> " + esc(c[1]) + "</li>").join("") + "</ul></section>";
    return h + "</div>";
  }
  /* ---------- szóbeli tételvázlatok (data/oral.js) ---------- */
  const ORAL = window.ORAL || [];
    function pageOral(sel) {
    setTitle("Szóbeli tételek");
    const E = window.EXAM, n = Number(sel) || 0;
    let h = '<div class="page">' + crumbs([["A vizsga", "#/vizsga"], ["Szóbeli tételvázlatok"]]);
    h += '<section class="prose"><h1>Szóbeli tételek</h1><p class="lead">Mind a 25 tételhez egy vázlat a felelet kötelező elemeivel: definíció, tétel és bizonyítás, kitűzött feladattípus, alkalmazás vagy matematikatörténeti vonatkozás. A vázlat kiindulópont: a feleletet a saját szavaiddal, a leckék alapján bővítsd ki.</p>' +
      '<p class="small muted">Pontozás: definíció 2, tétel 2, bizonyítás 4, feladat 8, alkalmazás vagy matematikatörténet 4 pont, a többi a felelet felépítésére és az előadásmódra jár (összesen ' + E.oral.points + ' pont). A tételcímek a 2026. októberi vizsgaidőszakéi; a 2027. tavaszi címeket a Hivatal később teszi közzé.</p></section>';
    h += '<ol class="oral-list">' + E.oralTopics.map((o, i) => {
      const v = ORAL[i]; if (!v) return "";
      const ls = o[1].filter(x => BY_ID[x]);
      const src = v.src && BY_ID[v.src[0]] ? '<a href="#/tananyag/' + v.src[0] + "/" + v.src[1] + '">' + esc(BY_ID[v.src[0]].num + " " + BY_ID[v.src[0]].title + ", " + lxSecT(BY_ID[v.src[0]], v.src[1])) + "</a>" : "";
      return '<li id="tetel-' + (i + 1) + '"><details class="sec oral"' + (n === i + 1 ? " open" : "") + '><summary><h2 class="sec-sum"><span class="oral-n">' + (i + 1) + ".</span> <span>" + esc(o[0]) + "</span></h2></summary>" +
        '<dl class="oral-dl"><div><dt>Definíció</dt><dd>' + M(v.d, "inline") + "</dd></div>" +
        "<div><dt>Tétel</dt><dd>" + M(v.t, "inline") + "</dd></div>" +
        "<div><dt>A bizonyítás vázlata</dt><dd>" + M(v.b, "inline") + (src ? '<span class="oral-src">Részletesen: ' + src + "</span>" : "") + "</dd></div>" +
        "<div><dt>Kitűzött feladat – jellemző típus</dt><dd>" + M(v.f, "inline") + "</dd></div>" +
        "<div><dt>Alkalmazás, matematikatörténet</dt><dd>" + M(v.a, "inline") + "</dd></div>" +
        "<div><dt>Kapcsolódó leckék</dt><dd>" + ls.map(x => lessonLink(BY_ID[x])).join(", ") + "</dd></div></dl></details></li>";
    }).join("") + "</ol>";
    return h + "</div>";
  }
  /* ---------- hivatalos érettségi feladatok témakörönként (data/exams/*.js) ---------- */
  // A feladat az eredeti feladatlapról készült képen látszik, egy gombnyomásra a PDF megfelelő oldalán is
  // (assets/erettsegi, data/exams/pages.js). A gépelt szöveg (data/exams/<id>.js) nem jelenik meg: csak a kereséshez és a
  // besoroláshoz kell. Részfeladat-kulcs: <feladatsor>-<feladat><rész>, pl. „25okt-5b”. A tags első eleme a fő altéma (lecke).
  const EXAMS = (window.EXAMS || []).slice().sort((a, b) => b.id.localeCompare(a.id)); // a legfrissebb elöl
  const EXAM_SOL = window.EXAM_SOL || {};
  const EXAM_PAGES = window.EXAM_PAGES || {};
  const XDIR = "assets/erettsegi/";
  const XPARTS = [];
  EXAMS.forEach(ex => ex.tasks.forEach(t => t.parts.forEach((p, pi) => {
    const tags = (p.tags || []).filter(g => BY_ID[g]);
    /* a rész témaköre a fő (első) címkéé: a további címkék csak a megoldásban használt eszközök, nem sorolják át a feladatot */
    XPARTS.push({ key: ex.id + "-" + t.n + p.k, ex, t, p, pi, tags, topics: tags.length ? [BY_ID[tags[0]].topic] : [] });
  })));
  const XP = Object.fromEntries(XPARTS.map(x => [x.key, x]));
  let xprob = objGet("xprob"); // részfeladatonként: "ok" | "bad" (önértékelés)
  const xLabel = x => x.ex.label + ", " + x.t.n + ". feladat " + x.p.k + ")";
  const xHay = x => x.hay || (x.hay = norm([x.t.intro, x.p.pre, x.p.q, x.ex.label, x.tags.map(g => BY_ID[g].title).join(" ")].join(" ")));
  // a lecke részfeladatai: amelyeknek ez a fő altémája, elöl; azon belül a legfrissebb feladatsor elöl
  const xLessonParts = lid => XPARTS.filter(x => x.tags.includes(lid)).sort((a, b) => (a.tags[0] !== lid) - (b.tags[0] !== lid));
  const xStateText = k => xprob[k] === "ok" ? "Sikerült" : xprob[k] === "bad" ? "Nem sikerült – ismételd" : "";
  const xDone = list => list.filter(x => xprob[x.key] === "ok").length;
  // részfeladatok feladatonként csoportosítva, az első előfordulás sorrendjében
  function xByTask(list) {
    const m = new Map();
    list.forEach(x => { const k = x.ex.id + "-" + x.t.n; if (!m.has(k)) m.set(k, { ex: x.ex, t: x.t, parts: [] }); m.get(k).parts.push(x); });
    return [...m.values()];
  }
  const xCountTxt = list => xByTask(list).length + " feladat, " + list.length + " részfeladat" + (xDone(list) ? ", " + xDone(list) + " sikerült" : "");
  const xPdf = (ex, which, page) => { const pg = EXAM_PAGES[ex.id]; return pg ? XDIR + "pdf/" + pg[which + "Pdf"] + (page ? "#page=" + page : "") : "#"; };
  const xUtPage = x => ((EXAM_PAGES[x.ex.id] || {}).ut || {})[x.t.n + x.p.k];
  // a megoldásba ágyazott ábra (pl. betűjelekkel ellátott rajz): <!--fig:azonosító-->
  function xFigHTML(id) {
    const f = (window.EXAM_FIGS || {})[id]; if (!f) return "";
    const tbl = /^\s*<table/.test(f.html);
    return '<figure class="xf' + (tbl ? " xf-tbl" : "") + '" style="max-width:' + (f.w || 360) + 'px">' + (tbl ? '<div class="tablewrap">' + f.html + "</div>" : f.html) + "</figure>";
  }
  const xSolHTML = x => M((EXAM_SOL[x.ex.id] || {})[x.t.n + x.p.k] || "<p>Ehhez a részhez még nincs kidolgozott megoldás.</p>").replace(/<!--fig:([\w-]+)-->/g, (_, id) => xFigHTML(id));
  // lépcsőzetes segítség egy hivatalos részfeladathoz: 1. pont, rész, fő téma, a pontozás lépésszáma; 2. a fő téma leckéjének lényege;
  // 3. a kidolgozott megoldás bekezdései egyenként (a hivatalos részpontokkal); 4. a teljes megoldás „Más út”-tal és válasszal
  function xLadderHTML(x) {
    const full = xSolHTML(x), tpl = document.createElement("template"); tpl.innerHTML = full;
    const main = BY_ID[x.tags[0]], others = x.tags.slice(1).map(g => BY_ID[g]).filter(Boolean), nPt = tpl.content.querySelectorAll(".pt").length;
    const steps = [];
    [...tpl.content.children].forEach(el => {
      const t = (el.textContent || "").trim();
      if (/^(Válasz|Más út)/.test(t)) return;
      if (el.tagName === "FIGURE" && steps.length) { steps[steps.length - 1].html += el.outerHTML; return; }
      steps.push({ label: (steps.length + 1) + ".", html: el.outerHTML });
    });
    const read = "<p><b>" + x.p.k + ") rész, " + x.p.pts + " pont.</b> " + (x.t.part === "I" ? "I. rész: mind a négy feladat kötelező." : "II. rész: az öt feladatból négyet kell választanod.") + "</p>" +
      (main ? "<p>Fő témája: " + lessonLink(main) + (others.length ? "; érinti még: " + others.map(l => lessonLink(l)).join(", ") : "") + ".</p>" : "") +
      (nPt > 1 ? "<p>A hivatalos pontozás " + nPt + " részre bontja a pontokat: ennyi kulcslépést vár a javító, mindegyiket írd le.</p>" : "");
    const hint = main && LENYEG[main.id] ? "<p><b>A lecke lényege:</b> " + lenyegHTML(main) + "</p><p class=\"small\">" + lessonLink(main) + "</p>" : "";
    return ERS.ladder.html({ id: "matek:x:" + x.key, level: 4, title: x.p.k + ") – segítség lépésenként", lead: "Előbb próbáld meg papíron. Ha elakadsz, mindig csak a következő lépcsőt nyisd ki: feladatértelmezés, első támpont, a megoldás lépései egyenként, teljes megoldás.",
      read, hint, steps: steps.length >= 2 ? steps : [], full, fullLabel: "Teljes megoldás a hivatalos pontozással" });
  }
  function xPartRow(x, hl) {
    const up = xUtPage(x);
    return '<div class="xprow' + (hl ? " hl" : "") + '"><div class="xprow-h"><span class="xp-k">' + x.p.k + ')</span><span class="pmeta">' + x.p.pts + ' pont</span>' + (hl ? '<span class="xp-hl">ide tartozik</span>' : "") +
      '<span class="xp-st" role="status" data-xst="' + x.key + '" data-v="' + (xprob[x.key] || "") + '">' + esc(xStateText(x.key)) + '</span><button type="button" class="btn ghost small" data-act="xsol" data-x="' + x.key + '" aria-controls="xsol-' + x.key + '" aria-expanded="false">Segítség és megoldás</button></div>' +
      '<div class="solution xsol" id="xsol-' + x.key + '" hidden data-xsol="' + x.key + '"><div class="xlad"></div>' +
      (up ? '<p class="srcline"><a href="' + xPdf(x.ex, "ut", up) + '" target="_blank" rel="noopener">Javítási útmutató, ' + up + ". oldal</a></p>" : "") +
      '<div class="assess ui"><span>Hogy ment?</span><button type="button" class="btn small" data-act="x-ok" data-x="' + x.key + '">Sikerült</button><button type="button" class="btn ghost small" data-act="x-bad" data-x="' + x.key + '">Nem sikerült</button></div></div></div>';
  }
  // egy feladat kártyája: az eredeti oldal képe, PDF-gombok, részenként megoldás; rel: a kiemelendő részek (ide tartoznak)
  function xTaskHTML(g, o) {
    o = o || {};
    const ex = g.ex, t = g.t, pg = EXAM_PAGES[ex.id] || {}, imgs = (pg.tasks || {})[t.n] || [];
    const all = t.parts.map(p => XP[ex.id + "-" + t.n + p.k]);
    const rel = new Set(o.all ? [] : (g.parts || []).map(x => x.key));
    const fp = imgs.length ? imgs[0].page : null, up = xUtPage(all[0]);
    let h = '<article class="problem xtask" id="x-' + ex.id + "-" + t.n + '"><div class="problem-head"><span class="xp-src">' + esc(ex.label) + ", " + t.n + '. feladat</span><span class="xpart-tag">' + t.part + '. rész</span><span class="pmeta">' + t.parts.reduce((a, p) => a + p.pts, 0) + " pont</span>" +
      (rel.size && rel.size < all.length ? '<span class="xp-rel">' + esc(o.relLabel || "Ide tartozik") + ": " + all.filter(x => rel.has(x.key)).map(x => x.p.k + ")").join(", ") + "</span>" : "") + "</div>";
    h += imgs.map((im, i) => '<figure class="xpage"><a href="' + XDIR + "img/" + im.img + '" target="_blank" rel="noopener" title="Megnyitás teljes méretben"><img src="' + XDIR + "img/" + im.img + '" width="' + im.w + '" height="' + im.h + '" loading="lazy" decoding="async" alt="' +
      esc(ex.label + ", " + t.n + ". feladat: az eredeti feladatlap " + im.page + ". oldala" + (imgs.length > 1 ? " (" + (i + 1) + "/" + imgs.length + ")" : "")) + '"></a></figure>').join("");
    if (!imgs.length) h += '<p class="small muted">Az eredeti oldal képe nem érhető el; nyisd meg a PDF-et.</p>';
    h += '<div class="btnrow xpdf">' + (fp ? '<a class="btn ghost small" href="' + xPdf(ex, "fl", fp) + '" target="_blank" rel="noopener">Feladatlap PDF, ' + fp + ". oldal</a>" : "") +
      (up ? '<a class="btn ghost small" href="' + xPdf(ex, "ut", up) + '" target="_blank" rel="noopener">Javítási útmutató PDF, ' + up + ". oldal</a>" : "") + "</div>";
    h += '<div class="xparts">' + all.map(x => xPartRow(x, rel.size && rel.size < all.length && rel.has(x.key))).join("") + "</div>";
    if (o.tags !== false) { const tg = [...new Set(all.flatMap(x => x.tags))]; const chip = id => '<a class="chip-link" href="#/erettsegi?lecke=' + id + '">' + esc(BY_ID[id].num + " " + BY_ID[id].title) + "</a>"; h += '<p class="xp-tags small"><span class="muted">Fő témája:</span> ' + chip(tg[0]) + (tg.length > 1 ? '<span class="muted">érinti még:</span> ' + tg.slice(1).map(chip).join("") : "") + "</p>"; }
    return h + "</article>";
  }
  /* ---------- próbaérettségi: egy teljes hivatalos feladatsor 240 perc alatt, utána önjavítás a hivatalos részpontokkal ----------
     emm.proba: { [feladatsor]: { start, skip (a kihagyott II. részes feladat, 5–9), finished, scores { "<feladat><rész>": pont }, result } }.
     A feladatonkénti „Sikerült / Nem sikerült” jelöléseket (emm.xprob) nem írja át. */
  const PR_MIN = (window.EXAM && window.EXAM.written && window.EXAM.written.minutes) || 240;
  const PR_MAX = (window.EXAM && window.EXAM.written && window.EXAM.written.points) || 115;
  const prExam = id => EXAMS.find(e => e.id === id) || null;
  const prII = ex => ex.tasks.filter(t => t.part === "II");
  const prPts = t => t.parts.reduce((a, p) => a + p.pts, 0);
  // a beszámított részfeladatok: az I. rész mind, a II. részből a kihagyott feladat nélkül (4 × 16 pont)
  const prCounted = (ex, skip) => XPARTS.filter(x => x.ex === ex && (x.t.part === "I" || x.t.n !== skip));
  // betöltéskor és visszatöltéskor csak az érvényes bejegyzések maradnak meg
  function prClean(v) {
    const out = {};
    if (!isObj(v)) return out;
    Object.keys(v).forEach(id => {
      const ex = prExam(id), e0 = v[id];
      if (!ex || !isObj(e0) || !Number.isFinite(e0.start) || e0.start <= 0) return;
      const o = { start: e0.start };
      if (Number.isInteger(e0.skip) && prII(ex).some(t => t.n === e0.skip)) o.skip = e0.skip;
      if (o.skip && Number.isFinite(e0.finished) && e0.finished >= o.start) o.finished = e0.finished;
      if (o.finished && isObj(e0.scores)) {
        const sc = {};
        Object.keys(e0.scores).forEach(k => { const x = XP[id + "-" + k], s = e0.scores[k]; if (x && x.t.n !== o.skip && Number.isInteger(s) && s >= 0 && s <= x.p.pts) sc[k] = s; });
        o.scores = sc;
      }
      if (o.finished && Number.isInteger(e0.result) && e0.result >= 0 && e0.result <= PR_MAX) o.result = e0.result;
      out[id] = o;
    });
    return out;
  }
  let proba = prClean(store.get("proba", {}));
  const prSave = () => store.set("proba", proba);
  function prScore(ex, e0) {
    const list = prCounted(ex, e0.skip), sc = e0.scores || {};
    let got = 0, miss = 0;
    list.forEach(x => { const v = sc[x.t.n + x.p.k]; if (Number.isInteger(v)) got += v; else miss++; });
    return { got, miss, list };
  }
  function prLast() {
    const ex = EXAMS.filter(e => proba[e.id] && proba[e.id].result != null).sort((a, b) => (proba[b.id].start || 0) - (proba[a.id].start || 0))[0];
    return ex ? '<div><dt>Legutóbbi próba</dt><dd><a href="#/proba/' + ex.id + '"><b>' + prScore(ex, proba[ex.id]).got + "/" + PR_MAX + "</b> pont</a>, " + esc(ex.label) + "</dd></div>" : "";
  }
  const prSumTxt = s => "Eddig " + s.got + " / " + PR_MAX + " pont" + (s.miss ? ", még " + s.miss + " részfeladat pontozatlan" : ", minden részfeladat pontozva");
  function prStatusTxt(ex) {
    const e0 = proba[ex.id];
    if (!e0) return "Még nem írtad meg";
    if (e0.result != null) return "Eredmény: " + prScore(ex, e0).got + " / " + PR_MAX + " pont";
    if (e0.finished) return "Beadva, pontozásra vár";
    return Date.now() > e0.start + PR_MIN * 60000 ? "Folyamatban (lejárt az idő)" : "Folyamatban";
  }
  // óra: a kezdés időbélyegéből számol, így az oldal elhagyása után is fut; lejártkor csak jelez, nem zár le
  const prSaid = {};
  const prHMS = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 3600) + ":" + String(Math.floor(s / 60) % 60).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
  function prTick() {
    const el = document.getElementById("pr-clock"); if (!el) return;
    const id = el.dataset.sor, e0 = proba[id]; if (!e0) return;
    const total = PR_MIN * 60, left = (e0.start - Date.now()) / 1000 + total, late = left <= 0;
    el.classList.toggle("late", late);
    const ct = el.querySelector(".pr-ct"); if (ct) ct.textContent = late ? "Lejárt az idő, túllépés: " + prHMS(-left) : "Hátralévő idő: " + prHMS(left);
    const bi = el.querySelector(".pr-cbar i"); if (bi) bi.style.width = Math.min(100, Math.max(0, (total - left) / total * 100)) + "%";
    const say = document.getElementById("pr-say"), k = id + ":" + e0.start;
    if (say && !late && left <= 300 && !prSaid[k + ":5"]) { prSaid[k + ":5"] = 1; say.textContent = "Figyelem: legfeljebb 5 perc van hátra."; }
    if (say && late && !prSaid[k + ":0"]) { prSaid[k + ":0"] = 1; say.textContent = "Lejárt a " + PR_MIN + " perc. Fejezd be, és add be a dolgozatot."; }
  }
  const prImgs = (ex, t) => {
    const imgs = ((EXAM_PAGES[ex.id] || {}).tasks || {})[t.n] || [];
    return imgs.length ? imgs.map((im, i) => '<figure class="xpage"><a href="' + XDIR + "img/" + im.img + '" target="_blank" rel="noopener" title="Megnyitás teljes méretben"><img src="' + XDIR + "img/" + im.img + '" width="' + im.w + '" height="' + im.h + '" loading="lazy" decoding="async" alt="' +
      esc(t.n + ". feladat: az eredeti feladatlap " + im.page + ". oldala" + (imgs.length > 1 ? " (" + (i + 1) + "/" + imgs.length + ")" : "")) + '"></a></figure>').join("") +
      '<p class="small pr-flpdf"><a href="' + xPdf(ex, "fl", imgs[0].page) + '" target="_blank" rel="noopener">Feladatlap PDF, ' + imgs[0].page + ". oldal</a></p>"
      : '<p class="small muted">Az eredeti oldal képe nem érhető el; nyisd meg a <a href="' + xPdf(ex, "fl") + '" target="_blank" rel="noopener">feladatlap PDF-jét</a>.</p>';
  };
  const PR_CONF = {
    fin: ["Biztosan beadod?", "Beadás után a pontozás jön; a feladatokat ott is meg tudod nézni.", "Igen, beadom", "btn"],
    res: ["Néhány részfeladatnál üres a mező.", "", "Igen, mutasd az eredményt", "btn"],
    again: ["Biztosan elölről kezded?", "Ennek a feladatsornak a próbaérettségije (az idő, a választás és a pontok) törlődik. A feladatonkénti jelöléseid megmaradnak.", "Igen, elölről kezdem", "btn warn"]
  };
  const prConfirm = (kind, ex) => { const c = PR_CONF[kind]; return '<div id="pr-c-' + kind + '" class="confirm" role="group" aria-labelledby="pr-cq-' + kind + '" hidden><p id="pr-cq-' + kind + '"><strong>' + esc(c[0]) + '</strong> <span class="pr-cx">' + esc(c[1]) + '</span></p><div class="btnrow"><button class="' + c[3] + '" type="button" data-act="pr-' + kind + '-do" data-sor="' + ex.id + '">' + esc(c[2]) + '</button><button class="btn ghost" type="button" data-act="pr-cancel" data-c="' + kind + '">Mégse</button></div></div>'; };
  const prHead = (ex, t, extra) => '<div class="problem-head"><span class="xp-src">' + t.n + '. feladat</span><span class="xpart-tag">' + t.part + '. rész</span><span class="pmeta">' + prPts(t) + " pont</span>" + (extra || "") + "</div>";
  function pageProba(id) {
    setTitle("Próbaérettségi");
    const ex = id ? prExam(id) : null;
    if (id && !ex) return pageNotFound();
    if (!ex) return prListHTML();
    setTitle("Próbaérettségi – " + ex.label);
    const e0 = proba[ex.id];
    if (!e0) return prStartHTML(ex);
    if (!e0.finished) return prWriteHTML(ex, e0);
    if (e0.result == null) return prScoreHTML(ex, e0);
    return prResultHTML(ex, e0);
  }
  function prListHTML() {
    let h = '<div class="page">' + crumbs([["Érettségi feladatok", "#/erettsegi"], ["Próbaérettségi"]]);
    h += '<section class="prose"><h1>Próbaérettségi</h1><p class="lead">Írj meg egy teljes hivatalos emelt szintű feladatsort úgy, mint a vizsgán: ' + PR_MIN + " perc, " + PR_MAX + ' pont, fut az óra, a feladatokat az eredeti feladatlapon látod. Beadás után a hivatalos javítási-értékelési útmutató részpontjai alapján kijavítod, és részenként, témakörönként látod, hol vesztettél pontot.</p></section>';
    h += '<ul class="pr-sets">' + EXAMS.map(e => { const e0 = proba[e.id]; return '<li><a href="#/proba/' + e.id + '">' + esc(e.label) + '</a><span class="small muted">' + esc(e.date) + (e.code ? ", " + esc(e.code) : "") + '</span><span class="pr-st' + (e0 ? (e0.result != null ? " done" : " run") : "") + '">' + esc(prStatusTxt(e)) + "</span></li>"; }).join("") + "</ul>";
    h += '<p class="small muted prose">A próbaérettségi nem írja át a feladatonkénti „Sikerült / Nem sikerült” jelöléseidet; azokat az <a href="#/erettsegi">Érettségi feladatok</a> oldalon állíthatod. Forrás: Oktatási Hivatal, emelt szintű matematika írásbeli feladatlapok és javítási-értékelési útmutatók (2024. május – 2026. október).</p>';
    return h + "</div>";
  }
  function prStartHTML(ex) {
    const W = window.EXAM.written;
    let h = '<div class="page">' + crumbs([["Próbaérettségi", "#/proba"], [ex.label]]);
    h += '<section class="prose"><h1>' + esc(ex.label) + ': próbaérettségi</h1><p class="lead">Emelt szintű írásbeli: ' + W.minutes + " perc, " + W.points + " pont. Az óra az indítás pillanatától számol, akkor is, ha közben bezárod az oldalt.</p></section>";
    h += '<section class="block pr-rules" aria-labelledby="pr-rules-h"><h2 class="section-title" id="pr-rules-h">Így zajlik</h2><ul class="rule-list">' + W.parts.map(p => "<li><strong>" + esc(p.name) + " (" + p.points + " pont):</strong> " + esc(p.text) + "</li>").join("") +
      "<li><strong>Segédeszközök:</strong> " + esc(W.tools) + "</li>" +
      "<li><strong>Papíron dolgozz,</strong> mint a vizsgán. Az oldal szól, ha 5 perc maradt, és ha lejárt az idő, de semmit nem zár le helyetted.</li>" +
      "<li><strong>Beadás után</strong> a hivatalos javítási-értékelési útmutató részpontjai alapján pontozod magad, aztán részenként és témakörönként látod az eredményt.</li></ul>" +
      '<div class="btnrow"><button type="button" class="btn" data-act="pr-start" data-sor="' + ex.id + '">Indítás – ' + W.minutes + ' perc</button><a class="btn ghost" href="#/proba">Másik feladatsor</a></div></section>';
    return h + "</div>";
  }
  function prWriteHTML(ex, e0) {
    const I = ex.tasks.filter(t => t.part === "I"), II = prII(ex);
    let h = '<div class="page pr-page">' + crumbs([["Próbaérettségi", "#/proba"], [ex.label]]);
    h += '<section class="prose"><h1>' + esc(ex.label) + ': próbaérettségi</h1><p class="lead">Dolgozz papíron. A feladatokat az eredeti feladatlapon látod; a képre koppintva teljes méretben nyílik meg.</p></section>';
    h += '<div class="pr-clock" id="pr-clock" data-sor="' + ex.id + '"><span class="pr-ct" role="timer">Hátralévő idő: ' + prHMS((e0.start - Date.now()) / 1000 + PR_MIN * 60) + '</span><span class="pr-cbar" aria-hidden="true"><i></i></span><button type="button" class="btn ghost small" data-act="jump" data-target="pr-end-h">Beadás</button></div><p class="sr-only" role="status" id="pr-say"></p>';
    h += '<p class="ui"><a href="' + xPdf(ex, "fl") + '" target="_blank" rel="noopener">A teljes feladatlap (PDF)</a></p>';
    h += '<section class="block" aria-labelledby="pr-h1"><h2 class="section-title" id="pr-h1">I. rész <span class="count">' + I.reduce((a, t) => a + prPts(t), 0) + ' pont, mind a négy feladat kötelező</span></h2><div class="problems">' + I.map(t => '<article class="problem xtask pr-task">' + prHead(ex, t) + prImgs(ex, t) + "</article>").join("") + "</div></section>";
    h += '<section class="block" aria-labelledby="pr-h2"><h2 class="section-title" id="pr-h2">II. rész <span class="count">' + II.length + " × 16 pont, " + (II.length - 1) + ' feladatot kell megoldanod</span></h2><div class="problems">' + II.map(t => '<article class="problem xtask pr-task' + (t.n === e0.skip ? " pr-skipped" : "") + '" data-prt="' + t.n + '">' + prHead(ex, t, '<span class="pr-skiptag"' + (t.n === e0.skip ? "" : " hidden") + ">ezt hagyod ki</span>") + prImgs(ex, t) + "</article>").join("") + "</div></section>";
    h += '<section class="block pr-end" aria-labelledby="pr-end-h"><h2 class="section-title" id="pr-end-h" tabindex="-1">Beadás</h2><p id="pr-skip-q">Melyik feladatot hagyod ki a II. részből? A vizsgán ezt a sorszámot a kijelölt négyzetbe írod; ha üresen marad, az utolsó feladatot nem értékelik.</p>' +
      '<div class="diag-opts pr-skips" role="group" aria-labelledby="pr-skip-q">' + II.map(t => '<button type="button" class="chip' + (e0.skip === t.n ? " on" : "") + '" data-act="pr-skip" data-sor="' + ex.id + '" data-n="' + t.n + '" aria-pressed="' + (e0.skip === t.n) + '">' + t.n + ". feladat</button>").join("") + "</div>" +
      '<p class="small" id="pr-skip-msg" role="status">' + (e0.skip ? "Kihagyod: " + e0.skip + ". feladat." : "") + "</p>" +
      '<div class="btnrow"><button type="button" class="btn" data-act="pr-fin" data-sor="' + ex.id + '"' + (e0.skip ? "" : " disabled") + ' aria-describedby="pr-fin-h">Beadom</button><button type="button" class="btn ghost" data-act="pr-again" data-sor="' + ex.id + '">Elölről kezdem</button></div>' +
      '<p class="small muted" id="pr-fin-h">' + (e0.skip ? "Beadás után a hivatalos útmutató alapján pontozod magad." : "A beadáshoz előbb jelöld meg, melyik feladatot hagyod ki.") + "</p>" + prConfirm("fin", ex) + prConfirm("again", ex) + "</section>";
    return h + "</div>";
  }
  function prScoreHTML(ex, e0) {
    const sc = e0.scores || {}, tasks = ex.tasks.filter(t => t.part === "I" || t.n !== e0.skip);
    let h = '<div class="page pr-page">' + crumbs([["Próbaérettségi", "#/proba"], [ex.label]]);
    h += '<section class="prose"><h1>' + esc(ex.label) + ' – pontozás</h1><p class="lead">Javítsd ki a dolgozatodat a hivatalos javítási-értékelési útmutató szerint. Részfeladatonként írd be, hány pontot értél el; a megoldást és a részpontokat a „Megoldás és pontozás” alatt találod.</p>' +
      "<p>A II. részből a " + e0.skip + '. feladatot hagytad ki, az nem számít. <a href="' + xPdf(ex, "ut") + '" target="_blank" rel="noopener">A teljes javítási útmutató (PDF)</a></p></section>';
    ["I", "II"].forEach(pt => {
      h += '<section class="block" aria-labelledby="pr-s' + pt + '"><h2 class="section-title" id="pr-s' + pt + '">' + pt + '. rész</h2><div class="problems">' + tasks.filter(t => t.part === pt).map(t => {
        return '<article class="problem xtask pr-task">' + prHead(ex, t) + '<details class="pr-fold"><summary><span>A feladat szövege</span></summary>' + prImgs(ex, t) + "</details>" +
          '<div class="pr-parts">' + t.parts.map(p => {
            const x = XP[ex.id + "-" + t.n + p.k], k = t.n + p.k, v = sc[k], up = xUtPage(x), fid = "prx-" + k;
            return '<div class="pr-prow"><div class="pr-inrow"><label for="' + fid + '"><span class="sr-only">' + t.n + ". feladat </span><span class=\"xp-k\">" + p.k + ')</span> elért pont</label><input id="' + fid + '" type="number" inputmode="numeric" min="0" max="' + p.pts + '" step="1" data-prx="' + k + '" data-sor="' + ex.id + '" value="' + (Number.isInteger(v) ? v : "") + '" aria-describedby="' + fid + '-h"><span class="small muted" id="' + fid + '-h">0–' + p.pts + " pont</span></div>" +
              '<details class="pr-sol" data-prsol="' + x.key + '"><summary><span>Megoldás és pontozás</span></summary><div class="pr-solb solution sol-body"></div><p class="srcline">A gondolatmenet és a részpontok az Oktatási Hivatal javítási-értékelési útmutatóját követik' + (up ? ' (<a href="' + xPdf(ex, "ut", up) + '" target="_blank" rel="noopener">PDF, ' + up + ". oldal</a>)" : "") + ", a megfogalmazás saját.</p></details></div>";
          }).join("") + "</div></article>";
      }).join("") + "</div></section>";
    });
    h += '<section class="block pr-sumbar" aria-labelledby="pr-sum-h"><h2 class="section-title" id="pr-sum-h">Összesítés</h2><p class="pr-sum" id="pr-sum" role="status">' + esc(prSumTxt(prScore(ex, e0))) + "</p>" +
      '<div class="btnrow"><button type="button" class="btn" data-act="pr-res" data-sor="' + ex.id + '">Eredmény</button><button type="button" class="btn ghost" data-act="pr-again" data-sor="' + ex.id + '">Elölről kezdem</button></div>' + prConfirm("res", ex) + prConfirm("again", ex) + "</section>";
    return h + "</div>";
  }
  function prResultHTML(ex, e0) {
    const s = prScore(ex, e0), sc = e0.scores || {}, got = x => sc[x.t.n + x.p.k] || 0, pct = Math.round(s.got / PR_MAX * 100);
    const row = (lab, g, m) => "<li><span class=\"pr-bl\">" + lab + '</span><span class="pr-bv">' + g + " / " + m + " pont</span>" + bar(g, m) + "</li>";
    const sumOf = l => [l.reduce((a, x) => a + got(x), 0), l.reduce((a, x) => a + x.p.pts, 0)];
    let h = '<div class="page pr-page">' + crumbs([["Próbaérettségi", "#/proba"], [ex.label]]);
    h += '<section class="prose"><h1>' + esc(ex.label) + ' – eredmény</h1></section>';
    h += '<div class="pr-total"><p class="pr-big"><b>' + s.got + "</b> / " + PR_MAX + ' pont</p><p class="pr-pct">' + pct + "%, emelt szintű írásbeli, önjavítással</p></div>";
    const p1 = sumOf(s.list.filter(x => x.t.part === "I")), p2 = sumOf(s.list.filter(x => x.t.part === "II"));
    h += '<section class="block" aria-labelledby="pr-r1"><h2 class="section-title" id="pr-r1">Részenként</h2><ul class="pr-bars">' + row("I. rész", p1[0], p1[1]) + row("II. rész (a " + e0.skip + ". feladat nélkül)", p2[0], p2[1]) + "</ul></section>";
    h += '<section class="block" aria-labelledby="pr-r2"><h2 class="section-title" id="pr-r2">Témakörönként</h2><ul class="pr-bars">' + TOPICS.map(t => { const l = s.list.filter(x => x.topics[0] === t.id); if (!l.length) return ""; const v = sumOf(l); return row('<a href="#/erettsegi?tema=' + t.id + '">' + t.num + ". " + esc(t.short) + "</a>", v[0], v[1]); }).join("") + '</ul><p class="small muted">Minden részfeladat a fő témájánál számít.</p></section>';
    const weak = s.list.filter(x => got(x) < x.p.pts * 0.6).sort((a, b) => (b.p.pts - got(b)) - (a.p.pts - got(a)));
    h += '<section class="block" aria-labelledby="pr-r3"><h2 class="section-title" id="pr-r3">Ezeket ismételd át</h2>' + (weak.length ? '<p class="small muted prose">Ahol a pontok 60%-ánál kevesebbet értél el, leckénként; elöl azok, ahol a legtöbbet vesztetted.</p><ul class="pr-weak">' + [...new Set(weak.map(x => x.tags[0]))].map(id => '<li><span>' + (BY_ID[id] ? lessonLink(BY_ID[id]) : "Egyéb") + ': ' + weak.filter(x => x.tags[0] === id).map(x => '<a href="#/erettsegi?x=' + x.key + '">' + x.t.n + ". feladat " + x.p.k + ')</a> (' + got(x) + "/" + x.p.pts + " pont)").join(", ") + "</span></li>").join("") + "</ul>" : '<p>Minden részfeladatnál megszerezted a pontok legalább 60%-át.</p>') + "</section>";
    h += '<section class="block prose" aria-labelledby="pr-r4"><h2 class="section-title" id="pr-r4">Tájékoztató</h2><p>' + esc((window.EXAM.oral && window.EXAM.oral.total) || "") + " Ez a próba csak az írásbelit méri; a szóbeli " + ((window.EXAM.oral && window.EXAM.oral.points) || 35) + " pontjáért a <a href=\"#/szobeli\">szóbeli tételvázlatokkal</a> készülhetsz.</p><p class=\"small muted\">Az eredmény annyira pontos, amennyire szigorúan követted a javítókulcsot. A feladatonkénti „Sikerült / Nem sikerült” jelöléseidet a próba nem változtatja meg.</p></section>";
    h += '<div class="btnrow"><button type="button" class="btn ghost" data-act="pr-edit" data-sor="' + ex.id + '">Pontok javítása</button><button type="button" class="btn ghost" data-act="pr-again" data-sor="' + ex.id + '">Újra megírom</button><a class="btn ghost" href="#/proba">Másik feladatsor</a></div>' + prConfirm("again", ex);
    return h + "</div>";
  }
  function pageExams(params) {
    setTitle("Érettségi feladatok");
    const f = { tema: params.get("tema") || "", lecke: params.get("lecke") || "", sor: params.get("sor") || "", resz: params.get("resz") || "", allapot: params.get("allapot") || "", pont: params.get("pont") || "", q: (params.get("q") || "").trim(), x: params.get("x") || "" };
    if (!["uj", "bad", "ok"].includes(f.allapot)) f.allapot = "";
    if (!["1", "2", "3"].includes(f.pont)) f.pont = "";
    if (f.lecke && !BY_ID[f.lecke]) f.lecke = "";
    if (f.tema && !topicOf(f.tema)) f.tema = "";
    if (f.sor && !EXAMS.some(e => e.id === f.sor)) f.sor = "";
    if (f.resz !== "I" && f.resz !== "II") f.resz = "";
    if (f.lecke) f.tema = BY_ID[f.lecke].topic;
    const any = f.tema || f.lecke || f.sor || f.resz || f.allapot || f.pont || f.q || XP[f.x];
    const tp = f.tema ? topicOf(f.tema) : null, ls = f.lecke ? BY_ID[f.lecke] : null, ex = f.sor ? EXAMS.find(e => e.id === f.sor) : null;
    const cr = [["Érettségi feladatok", any ? "#/erettsegi" : null]];
    if (tp) cr.push([tp.num + ". " + tp.short, ls ? "#/erettsegi?tema=" + tp.id : null]);
    if (ls) cr.push([ls.num + " " + ls.title, null]);
    if (ex && !tp) cr.push([ex.label, null]);
    if (!tp && !ex && any) cr.push([XP[f.x] ? xLabel(XP[f.x]) : "Keresés", null]);
    const one = XP[f.x] && !(f.tema || f.lecke || f.sor || f.resz || f.allapot || f.pont || f.q);
    let h = '<div class="page">' + crumbs(cr);
    h += '<section class="prose"><h1>' + (one ? esc(xLabel(XP[f.x])) : ls ? esc(ls.num + " " + ls.title) : tp ? esc(tp.num + ". " + tp.title) : ex ? esc(ex.label) + " – emelt szintű írásbeli" : "Hivatalos érettségi feladatok") + "</h1>" +
      (any ? "" : '<p class="lead">A 2024. májusi és a 2026. októberi vizsga közötti hat emelt szintű írásbeli feladatsor mind az 54 feladata, témakörök és azon belül altémák (leckék) szerint. A feladatot az eredeti feladatlapon látod, egy gombnyomással a PDF megfelelő oldalán is; minden részéhez kidolgozott megoldás tartozik a hivatalos pontozással.</p>') + "</section>";
    const lopts = (tp ? lessonsOf(tp.id) : PATH).filter(l => XPARTS.some(x => x.tags.includes(l.id)));
    if (!one) h += '<form class="filters" id="xfilter" role="search"><label for="x-tema">Témakör' + topicSelect("x-tema", f.tema) + "</label>" +
      '<label for="x-lecke">Lecke<select id="x-lecke" name="lecke"><option value="">Mind</option>' + lopts.map(l => '<option value="' + l.id + '"' + (l.id === f.lecke ? " selected" : "") + ">" + esc(l.num + " " + l.title) + "</option>").join("") + "</select></label>" +
      '<label for="x-sor" class="x-half">Feladatsor<select id="x-sor" name="sor"><option value="">Mind</option>' + EXAMS.map(e => '<option value="' + e.id + '"' + (e.id === f.sor ? " selected" : "") + ">" + esc(e.label) + "</option>").join("") + "</select></label>" +
      '<label for="x-resz" class="x-half">Rész<select id="x-resz" name="resz"><option value="">Mind</option><option value="I"' + (f.resz === "I" ? " selected" : "") + '>I. rész</option><option value="II"' + (f.resz === "II" ? " selected" : "") + ">II. rész</option></select></label>" +
      '<label for="x-allapot" class="x-half">Állapot<select id="x-allapot" name="allapot"><option value="">Mind</option>' + [["uj", "még nem jelöltem"], ["bad", "nem sikerült"], ["ok", "sikerült"]].map(o => '<option value="' + o[0] + '"' + (f.allapot === o[0] ? " selected" : "") + ">" + o[1] + "</option>").join("") + "</select></label>" +
      '<label for="x-pont" class="x-half">Pontszám<select id="x-pont" name="pont"><option value="">Mind</option>' + [["1", "legfeljebb 5 pont"], ["2", "6–10 pont"], ["3", "11 pont felett"]].map(o => '<option value="' + o[0] + '"' + (f.pont === o[0] ? " selected" : "") + ">" + o[1] + "</option>").join("") + "</select></label>" +
      '<label for="x-q" class="xq">Keresés a feladatok szövegében<span class="xq-row"><input id="x-q" name="q" type="search" value="' + esc(f.q) + '" placeholder="pl. kör, szórás, deltoid" autocomplete="off"><button type="submit" class="btn small">Keresés</button></span></label></form>';
    if (any) h += '<p class="small muted prose">Koppints a képre a nagyításhoz. A megoldások az Oktatási Hivatal javítási-értékelési útmutatójának gondolatmenetét és részpontjait követik, saját megfogalmazásban; ha az útmutató több megoldási utat is elfogad, a „Más út” jelzi.</p>';
    if (!any) {
      h += '<section class="block"><h2 class="section-title">Témakörök és altémák</h2><p class="small muted prose">Egy feladat több altémához is tartozhat (például egy valószínűség-számítási részhez kombinatorika is kell); ilyenkor mindegyik altémánál megtalálod, és kiemelve látod, melyik része tartozik oda. A szám az altéma feladatainak száma.</p>';
      TOPICS.forEach(t => {
        const tl = XPARTS.filter(x => x.topics.includes(t.id));
        const rows = lessonsOf(t.id).map(l => [l, XPARTS.filter(x => x.tags.includes(l.id))]);
        const has = rows.filter(r => r[1].length), none = rows.filter(r => !r[1].length);
        h += '<section class="xtopic"><h3 class="xtopic-h"><a href="#/erettsegi?tema=' + t.id + '">' + t.num + ". " + esc(t.title) + '</a> <span class="count">' + xCountTxt(tl) + "</span></h3>" +
          '<ul class="xsub">' + has.map(r => '<li><a href="#/erettsegi?lecke=' + r[0].id + '">' + esc(r[0].num + " " + r[0].title) + '</a><span class="xsub-n" title="feladat">' + xByTask(r[1]).length + "</span>" + (xDone(r[1]) ? '<span class="xsub-ok" title="Sikerült részfeladat">' + xDone(r[1]) + " ✓</span>" : "") + "</li>").join("") + "</ul>" +
          (none.length ? '<p class="small muted xnone">Nincs feladat ezekből a 2024–2026-os sorokban: ' + none.map(r => esc(r[0].num + " " + r[0].title)).join(", ") + ".</p>" : "") + "</section>";
      });
      h += "</section>";
      h += '<section class="block"><h2 class="section-title">A feladatsorok egyben</h2><p class="small muted prose">Ha egy teljes vizsgát szeretnél megírni: 240 perc, az I. rész 4 feladata kötelező, a II. rész 5 feladatából 4-et kell választani. A <a href="#/proba">próbaérettségi</a> ezt órával, önjavítással és részletes eredménnyel vezeti végig.</p><ul class="xpapers">' +
        EXAMS.map(e => { const pl = XPARTS.filter(x => x.ex === e); return '<li><a href="#/erettsegi?sor=' + e.id + '">' + esc(e.label) + '</a><span class="small muted">' + esc(e.date.replace(e.label, "").trim() || e.date) + (e.code ? ", " + e.code : "") + (xDone(pl) ? ", " + xDone(pl) + "/" + pl.length + " részfeladat sikerült" : "") + '</span><span class="xpapers-pdf small"><a href="' + xPdf(e, "fl") + '" target="_blank" rel="noopener">feladatlap (PDF)</a>, <a href="' + xPdf(e, "ut") + '" target="_blank" rel="noopener">javítási útmutató (PDF)</a>, <a href="#/proba/' + e.id + '">próbaérettségi</a></span></li>'; }).join("") + "</ul></section>";
      h += '<p class="small muted prose">Forrás: Oktatási Hivatal, emelt szintű matematika írásbeli feladatlapok és javítási-értékelési útmutatók (2024. május – 2026. október). A feladatok az eredeti feladatlapok oldalai; a megoldások az útmutatók gondolatmenetét és részpontjait követik, saját megfogalmazásban. A vizsgán mindig az útmutató az irányadó.</p>';
      return { html: h + "</div>", topic: null };
    }
    if (XP[f.x] && !(f.tema || f.sor || f.resz || f.q)) {
      const x = XP[f.x];
      h += '<div class="problems">' + xTaskHTML({ ex: x.ex, t: x.t, parts: [x] }, { relLabel: "Keresett rész" }) + '</div><p class="ui"><a href="#/erettsegi?sor=' + x.ex.id + '">A teljes feladatsor: ' + esc(x.ex.label) + "</a></p>";
      return { html: h + "</div>", topic: x.topics[0] || null };
    }
    const nq = f.q ? norm(f.q).replace(/[^\p{L}\p{N}\s.,-]/gu, "").trim() : "";
    const list = f.q && !nq ? [] : XPARTS.filter(x => (!f.lecke || x.tags.includes(f.lecke)) && (!f.tema || x.topics.includes(f.tema)) && (!f.sor || x.ex.id === f.sor) && (!f.resz || x.t.part === f.resz) && (!nq || xHay(x).includes(nq)) && (!f.allapot || (f.allapot === "uj" ? !xprob[x.key] : xprob[x.key] === f.allapot)) && (!f.pont || (f.pont === "1" ? x.p.pts <= 5 : f.pont === "2" ? x.p.pts >= 6 && x.p.pts <= 10 : x.p.pts >= 11)));
    const rl = nq ? "Találat" : "Ide tartozik";
    h += '<p class="count" aria-live="polite">' + xCountTxt(list) + "</p>";
    if (!list.length) h += '<div class="empty"><p>Ebben a szűrésben nincs feladat.</p><a class="btn ghost small" href="#/erettsegi">Szűrők törlése</a></div>';
    else if (ex && !f.tema && !nq) {
      // feladatsor-nézet: a vizsga sorrendjében, minden rész kiemelés nélkül
      h += '<p class="ui xpapers-pdf"><a href="' + xPdf(ex, "fl") + '" target="_blank" rel="noopener">A teljes feladatlap (PDF)</a>, <a href="' + xPdf(ex, "ut") + '" target="_blank" rel="noopener">A teljes javítási útmutató (PDF)</a></p>';
      h += '<div class="problems">' + xByTask(list).map(g => xTaskHTML(g, { all: true })).join("") + "</div>";
    } else if (ls) {
      const main = xByTask(list).filter(g => g.parts.some(x => x.tags[0] === ls.id)), side = xByTask(list).filter(g => !g.parts.some(x => x.tags[0] === ls.id));
      h += '<p class="ui"><a href="#/tananyag/' + ls.id + '">A lecke megnyitása: ' + esc(ls.num + " " + ls.title) + "</a></p>";
      if (main.length) h += '<section class="block"><h2 class="section-title">Ez a lecke a fő témájuk <span class="count">' + main.length + "</span></h2><div class=\"problems\">" + main.map(g => xTaskHTML(g, { relLabel: rl })).join("") + "</div></section>";
      if (side.length) h += '<section class="block"><h2 class="section-title">Egy részük ehhez a leckéhez tartozik <span class="count">' + side.length + "</span></h2><div class=\"problems\">" + side.map(g => xTaskHTML(g, { relLabel: rl })).join("") + "</div></section>";
    } else {
      // témakör → altéma szerint; egy feladat egyszer szerepel: az első kiemelt részének altémájánál (a kiválasztott vagy a saját fő témakörben)
      const home = x => { const g = f.tema ? x.tags.find(t0 => BY_ID[t0].topic === f.tema) : x.tags[0]; return BY_ID[g]; };
      const groups = xByTask(list).map(g => Object.assign(g, { home: home(g.parts[0]) }));
      TOPICS.filter(t => !f.tema || t.id === f.tema).forEach(t => {
        const inT = groups.filter(g => g.home.topic === t.id); if (!inT.length) return;
        if (!f.tema) h += '<h2 class="section-title xgroup-t">' + t.num + ". " + esc(t.title) + ' <span class="count">' + inT.length + " feladat</span></h2>";
        lessonsOf(t.id).forEach(l => {
          const gs = inT.filter(g => g.home === l); if (!gs.length) return;
          h += '<section class="block xgroup"><h3 class="xgroup-h"><a href="#/erettsegi?lecke=' + l.id + '">' + esc(l.num + " " + l.title) + '</a> <span class="count">' + gs.length + "</span></h3><div class=\"problems\">" + gs.map(g => xTaskHTML(g, { relLabel: rl })).join("") + "</div></section>";
        });
      });
    }
    return { html: h + "</div>", topic: f.tema || null };
  }

  /* Kézikönyv: a leckékből és a keresőből elérhető segédoldalak egy helyen (nem fő menüpont) */
  function pageHandbook() {
    setTitle("Kézikönyv");
    const it = [["#/kepletek", "Képlettár", "A képletek témakörönként, a saját leckéjükhöz kötve."], ["#/kovetelmenyek", "Követelmények", "A 2024-es vizsgakövetelmény sorai, és melyik lecke tanítja őket."], ["#/vizsga", "A vizsga", "Felépítés, pontozás, időbeosztás."], ["#/forrasok", "Források", "Honnan származnak a feladatok és az adatok."]];
    return '<div class="page prose"><h1>Kézikönyv</h1><ul class="kk">' + it.map(x => '<li><a href="' + x[0] + '">' + esc(x[1]) + "</a><span>" + esc(x[2]) + "</span></li>").join("") + "</ul></div>";
  }
  function pageSources() {
    setTitle("Források");
    let h = '<div class="page">' + crumbs([["Források"]]);
    h += '<section class="prose"><h1>Források</h1><p class="lead">A tananyag a hivatalos, aktuális vizsgakövetelményre épül. Az alábbi forrásokat ' + fmtDate(window.CHECKED) + '-án ellenőriztem.</p></section>';
    h += '<ol class="rule-list prose">' + window.SOURCES.map(s => '<li class="source"><h2>' + esc(s.name) + "</h2>" + (s.outdated ? '<p class="note">Már nem hatályos, csak tájékoztatásul.</p>' : "") + '<p class="url"><a href="' + s.url + '" target="_blank" rel="noopener">' + esc(s.url) + "</a></p><p>" + esc(s.note) + '</p><p class="srcline">Ellenőrizve: ' + fmtDate(s.checked) + "</p></li>").join("") + "</ol>";
    h += '<section class="prose"><h2 class="section-title">Hogyan készült a tananyag?</h2><p>A követelménypontok szövege szó szerint a hivatalos dokumentumból származik. A magyarázatok, kidolgozott példák, a leckék saját gyakorlófeladatai („További gyakorlás”) és ábrái saját készítésűek.</p><p>Az <a href="#/erettsegi">Érettségi feladatok</a> rész a 2024. május és 2026. október közötti hat hivatalos emelt szintű írásbeli feladatsor feladatait tartalmazza. A feladatokat az Oktatási Hivatal eredeti feladatlapjának oldalain látod (képként, és egy gombnyomással a feladatlap, illetve a javítási útmutató PDF-jének megfelelő oldalán). A megoldások a hivatalos javítási-értékelési útmutatók gondolatmenetét és részpontjait követik, saját megfogalmazásban; a számításokat újraellenőriztük. A témakör- és altéma-besorolás saját.</p><p>Ha ellentmondást találsz egy lecke és a hivatalos dokumentum között, mindig a hivatalos dokumentum a mérvadó.</p></section>';
    return h + "</div>";
  }
  function pageNotFound() {
    setTitle("Nem található");
    return '<div class="page prose"><h1>Ez az oldal nem található</h1><p>A cím hibás vagy elavult.</p><p class="btnrow"><a class="btn primary" href="#/">Kezdőlap</a> <a class="btn ghost" href="#/tananyag">Tananyag</a> <a class="btn ghost" href="#/kereses">Keresés</a></p></div>';
  }

  function xFilterGo(form) {
    const fd = new FormData(form); const p = new URLSearchParams();
    fd.forEach((v, k) => { v = String(v).trim(); if (v) p.set(k, v); });
    location.hash = "#/erettsegi" + (p.toString() ? "?" + p : "");
  }
  /* ---------- útválasztás ---------- */
  let timerId = null;
  let prevRoute = "", curRoute = "";
  const ROUTE_NAMES = ["tananyag", "kezikonyv", "gyakorlas", "kepletek", "ismetles", "kereses", "haladas", "terv", "kovetelmenyek", "vizsga", "szobeli", "erettsegi", "proba", "forrasok"];
  let firstRoute = true; // betöltéskor a fókusz a lap elején marad (az első Tab a fejlécre visz)
  function route() {
    // régi (azóta átnevezett/törölt) feladatokra mutató félbehagyott menet
    if (run && !run.keys.every(k => PROB[k])) { run = null; store.set("run", null); }
    let raw = location.hash.replace(/^#\/?/, "");
    /* régi címek (könyvjelző, PDF „Megoldás online”, telepített app parancsikonja) → egységes #/tananyag/… */
    const old = raw.split("?"), op = old[0].split("/").filter(Boolean);
    let nu = null;
    if (op[0] === "temak") nu = ["tananyag"].concat(op.slice(1));
    else if (op[0] === "tema") nu = ["tananyag", "tema"].concat(op.slice(1));
    else if (op[0] === "lecke") nu = ["tananyag"].concat(op.slice(1));
    else if (op[0] && BY_ID[op[0]] && !ROUTE_NAMES.includes(op[0])) nu = ["tananyag"].concat(op);
    else if (op[0] && topicOf(op[0]) && !ROUTE_NAMES.includes(op[0])) nu = ["tananyag", "tema", op[0]];
    if (nu) { raw = nu.join("/") + (old[1] != null ? "?" + old[1] : ""); history.replaceState(null, "", "#/" + raw); }
    const [pathPart, query] = raw.split("?");
    const parts = pathPart.split("/").filter(Boolean);
    const params = new URLSearchParams(query || "");
    prevRoute = curRoute; curRoute = parts[0] || "";
    if (LESSON_IO) { LESSON_IO.disconnect(); LESSON_IO = null; }
    let html, topic = null, lesson = null, r;
    try {
    switch (parts[0] || "") {
      case "": html = pageHome(); break;
      case "tananyag":
        if (!parts[1]) html = pagePath();
        else if (parts[1] === "tema") { html = pageTopic(parts[2]); topic = topicOf(parts[2]) ? parts[2] : null; }
        else { html = pageLesson(parts[1], parts[2]); if (BY_ID[parts[1]]) { lesson = parts[1]; topic = BY_ID[lesson].topic; } }
        break;
      case "kezikonyv": html = pageHandbook(); break;
      case "gyakorlas":
        r = parts[1] === "menet" ? pageRun() : parts[1] === "eredmeny" ? pageRunResult() : parts[1] === "lista" ? pageProblemList(params) : pagePractice(params);
        html = r.html; topic = r.topic; break;
      case "kepletek": r = pageFormulas(params); html = r.html; topic = r.topic; break;
      case "ismetles": r = pageReview(); html = r.html; topic = r.topic; break;
      case "kereses": html = pageSearch(params); break;
      case "haladas": html = pageProgress(); break;
      case "terv": html = pagePlan(); break;
      case "kovetelmenyek": html = pageRequirements(params); break;
      case "vizsga": html = pageExam(); break;
      case "szobeli": html = parts[1] && !(/^[1-9]\d*$/.test(parts[1]) && ORAL[parts[1] - 1]) ? pageNotFound() : pageOral(parts[1]); break;
      case "erettsegi": if (parts[1]) { html = pageNotFound(); break; } r = pageExams(params); html = r.html; topic = r.topic; break;
      case "proba": html = pageProba(parts[1]); break;
      case "forrasok": html = pageSources(); break;
      default: html = pageNotFound();
    }
    } catch (err) {
      try { console.error(err); } catch (e) { /* */ }
      topic = null; lesson = null;
      html = '<div class="page"><section class="prose"><h1>Hiba történt</h1><p class="lead">Ezt az oldalt nem sikerült megjeleníteni. Lehet, hogy egy régi vagy hibás hivatkozásról jöttél.</p><p class="ui"><a href="#/">Főoldal</a>, <a href="#/tananyag">Tananyag</a>, <a href="#/haladas">Haladás (mentés, törlés)</a></p></section></div>';
      setTitle("Hiba");
    }
    if (!html) return;
    app.innerHTML = html;
    { const pg = app.querySelector(":scope>.page"), n = parts[0], a = parts[1];
      if (pg && ((n === "erettsegi" || n === "proba") && !a || n === "szobeli")) V.wrap(pg, { k: "ls" });
      else if (pg && n === "tananyag" && a === "tema" && TIMG[parts[2]]) V.wrap(pg, { k: "he", img: TIMG[parts[2]], stop: "ul" }); }
    { const f = document.querySelector("footer.site"), o = f.querySelector(".eg-cr"); if (o) o.remove(); f.insertAdjacentHTML("afterbegin", V.credits()); }
    if (parts[0] === "kovetelmenyek") applyReqFilter(true);
    if (parts[0] === "kepletek") { const kr = document.getElementById("kqfl"); if (kr) ERS.filter.mount(kr, { noun: "kártya", onChange: q => { const p = new URLSearchParams(location.hash.split("?")[1] || ""); if (q) p.set("q", q); else p.delete("q"); try { history.replaceState(null, "", "#/kepletek" + (p.toString() ? "?" + p : "")); } catch (e) { /* beágyazás */ } } }); }
    if (parts[0] === "haladas") { const bk = document.getElementById("ers-bk"); if (bk) ERS.backup.panel(bk); if (params.get("r") === "mentes") { const m = document.getElementById("ers-bk-h"); if (m) { m.setAttribute("tabindex", "-1"); setTimeout(() => { m.scrollIntoView(); m.focus({ preventScroll: true }); }, 0); } } }
    { const obm = app.querySelector(".ers-ob-mount"); if (obm) { ERS.onboard.card(obm, "e"); obm.onsaved = route; } }
    app.querySelectorAll(".problem[data-key] .ers-lad").forEach(mountProbLadder);
    // ábrák csatolása
    app.querySelectorAll && app.querySelectorAll("[data-viz]").forEach(fig => { const v = vizList(window.VISUALS && window.VISUALS[fig.dataset.viz])[Number(fig.dataset.vi) || 0]; if (v) { try { v.mount(fig.querySelector(".viz-body")); mountTry(fig, fig.dataset.viz, v); } catch (e) { /* az ábra nélkül is olvasható */ } } });
    // vizsgaszerű menet órája
    if (timerId) { clearInterval(timerId); timerId = null; }
    if (parts[0] === "gyakorlas" && parts[1] === "menet" && run && run.kind === "vizsga") {
      const tick = () => { const el = document.getElementById("timer"); if (!el) return; const s = Math.floor((Date.now() - run.started) / 1000); el.textContent = "Eltelt idő: " + Math.floor(s / 60) + " perc " + String(s % 60).padStart(2, "0") + " mp, ajánlott tempó: kb. 10–15 perc feladatonként"; };
      tick(); timerId = setInterval(tick, 1000);
    }
    // próbaérettségi órája (csak az írási szakaszban van #pr-clock)
    if (parts[0] === "proba" && document.getElementById("pr-clock")) { prTick(); timerId = setInterval(prTick, 1000); }
    window.scrollTo(0, 0); if (!(parts[0] === "haladas" && params.get("r") === "mentes") && !firstRoute) app.focus({ preventScroll: true });
    firstRoute = false;
    // a keresőikonról jövet rögtön lehet gépelni; találatlistánál a fókusz a lap elején marad
    if (parts[0] === "kereses" && !params.get("q")) { const si = document.getElementById("s-q"); if (si) si.focus(); }
    if (refocus) { const rf = document.querySelector("#" + refocus[0] + ' [name="' + refocus[1] + '"]'); refocus = null; if (rf) rf.focus(); }
    if (parts[0] === "szobeli" && parts[1]) { const el = document.getElementById("tetel-" + parts[1]); if (el) el.scrollIntoView({ block: "start" }); }
    if (lesson && app.querySelector(".lx")) wireLesson(BY_ID[lesson], parts[2] || "", parts[3] || "");
  }

  /* ---------- események ---------- */
  function refreshProblemUI(key) {
    document.querySelectorAll('[data-pstate="' + key + '"]').forEach(el => { el.textContent = probResultText(key); });
    document.querySelectorAll('[data-act="p-later"][data-key="' + key + '"]').forEach(b => { b.textContent = isReview(key) ? "Levétel az ismétlésről" : "Ismétlésre jelölöm"; });
  }
  let refocus = null; // szűrőváltás után ugyanarra a mezőre tesszük vissza a fókuszt
  document.addEventListener("change", e => {
    const t = e.target;
    if (t.form && ["xfilter", "pfilter", "kfilter", "lfilter"].includes(t.form.id) && t.name) refocus = [t.form.id, t.name];
    if (t.id === "st-l") { const v = document.getElementById("st-v"); v.dataset.status = t.value; v.value = String(getStatus(t.value)); document.getElementById("st-msg").textContent = ""; }
    else if (t.dataset.status) {
      setStatus(t.dataset.status, Number(t.value));
      const m = document.getElementById("st-msg"); if (m) m.textContent = "Mentve.";
    } else if (t.dataset && t.dataset.ftab) {
      if (t.checked) ftab[t.dataset.ftab] = true; else delete ftab[t.dataset.ftab];
      store.set("ftab", ftab);
    } else if (t.form && t.form.id === "reqfilter") {
      reqFilter[t.name] = t.value; applyReqFilter();
    } else if (t.form && t.form.id === "xfilter" && t.tagName === "SELECT") {
      if (t.name === "tema") { const ls0 = t.form.querySelector("[name=lecke]"); if (ls0) ls0.value = ""; }
      xFilterGo(t.form);
    } else if (t.form && ["pfilter", "kfilter", "lfilter"].includes(t.form.id)) {
      const fd = new FormData(t.form); const p = new URLSearchParams();
      fd.forEach((v, k) => { if (v) p.set(k, v); });
      const base = t.form.id === "pfilter" ? "gyakorlas" : t.form.id === "lfilter" ? "gyakorlas/lista" : "kepletek";
      location.hash = "#/" + base + (p.toString() ? "?" + p : "");
    }
  });
  document.addEventListener("input", e => {
    const t = e.target;
    if (t.dataset && t.dataset.prx) {
      const e0 = proba[t.dataset.sor], x = XP[t.dataset.sor + "-" + t.dataset.prx]; if (!e0 || !x || !e0.finished) return;
      const raw = String(t.value).trim(), ok = raw === "" || (/^\d+$/.test(raw) && Number(raw) <= x.p.pts);
      if (ok) t.removeAttribute("aria-invalid"); else { t.setAttribute("aria-invalid", "true"); return; }
      e0.scores = isObj(e0.scores) ? e0.scores : {};
      if (raw === "") delete e0.scores[t.dataset.prx]; else e0.scores[t.dataset.prx] = Number(raw);
      prSave();
      const sm = document.getElementById("pr-sum"); if (sm) sm.textContent = prSumTxt(prScore(x.ex, e0));
    }
    else if (t.dataset && t.dataset.draft) { drafts[t.dataset.draft] = t.value; if (t.value.trim()) unlockSolution(t.dataset.draft); }
    else if (t.form && t.form.id === "reqfilter") { reqFilter[t.name] = t.value; applyReqFilter(); }
  });
  document.addEventListener("toggle", e => {
    const ps = e.target.dataset && e.target.dataset.prsol;
    if (ps && e.target.open && XP[ps]) { const bd = e.target.querySelector(".pr-solb"); if (bd && !bd.firstChild) bd.innerHTML = xSolHTML(XP[ps]); }
  }, true);

  // próbaérettségi gombjai
  function prClick(b, act) {
    const id = b.dataset.sor, ex = id ? prExam(id) : null, e0 = id ? proba[id] : null;
    const conf = (kind, text) => { const c = document.getElementById("pr-c-" + kind); if (!c) return; if (text != null) c.querySelector(".pr-cx").textContent = text; c.hidden = false; const y = c.querySelector("button"); if (y) y.focus(); };
    if (act === "pr-start") { if (!ex) return; proba[id] = { start: Date.now() }; prSave(); route(); }
    else if (act === "pr-skip") {
      const n = Number(b.dataset.n); if (!e0 || e0.finished || !prII(ex).some(t => t.n === n)) return;
      e0.skip = n; prSave();
      document.querySelectorAll('[data-act="pr-skip"]').forEach(c => { const on = Number(c.dataset.n) === n; c.classList.toggle("on", on); c.setAttribute("aria-pressed", String(on)); });
      document.querySelectorAll("[data-prt]").forEach(a => { const on = Number(a.dataset.prt) === n; a.classList.toggle("pr-skipped", on); const tg = a.querySelector(".pr-skiptag"); if (tg) tg.hidden = !on; });
      const m = document.getElementById("pr-skip-msg"); if (m) m.textContent = "Kihagyod: " + n + ". feladat.";
      const fb = document.querySelector('[data-act="pr-fin"]'); if (fb) fb.disabled = false;
      const fh = document.getElementById("pr-fin-h"); if (fh) fh.textContent = "Beadás után a hivatalos útmutató alapján pontozod magad.";
    }
    else if (act === "pr-fin") { if (e0 && e0.skip) conf("fin"); }
    else if (act === "pr-again") conf("again");
    else if (act === "pr-res") {
      if (!e0 || !e0.finished) return;
      const s = prScore(ex, e0);
      if (!s.miss) { e0.result = s.got; prSave(); route(); return; }
      conf("res", s.miss + " részfeladatnál nincs beírva pont; ezeket 0 pontnak számolom. Később a „Pontok javítása” gombbal pótolhatod.");
    }
    else if (act === "pr-cancel") {
      const c = document.getElementById("pr-c-" + b.dataset.c); if (c) c.hidden = true;
      const tr = document.querySelector('[data-act="pr-' + b.dataset.c + '"]'); if (tr) tr.focus();
    }
    else if (act === "pr-fin-do") { if (!e0 || !e0.skip) return; e0.finished = Date.now(); prSave(); route(); }
    else if (act === "pr-res-do") { if (!e0 || !e0.finished) return; e0.result = prScore(ex, e0).got; prSave(); route(); }
    else if (act === "pr-again-do") { if (!ex) return; delete proba[id]; prSave(); route(); }
    else if (act === "pr-edit") { if (!e0) return; delete e0.result; prSave(); route(); }
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    const act = b.dataset.act, key = b.dataset.key;
    if (!act) return;
    if (act === "p-ok" || act === "p-bad" || act === "p-later") {
      recordProblem(key, act === "p-ok" ? "ok" : act === "p-bad" ? "bad" : "later");
      if (act !== "p-later") unlockSolution(key);
      refreshProblemUI(key);
      if (act !== "p-later") document.querySelectorAll('[data-diagslot="' + key + '"]').forEach(el => { el.innerHTML = act === "p-bad" ? diagHTML(PROB[key], prob[key].m) : '<p class="ok-note small">Ha még bizonytalan vagy, oldj meg egy nehezebb feladatot is.</p>'; });
    } else if (act === "xsol") {
      const x = XP[b.dataset.x]; const box = b.closest(".xprow") && b.closest(".xprow").querySelector(".xsol"); if (!x || !box) return;
      const lad = box.querySelector(".xlad"); if (lad && !lad.firstChild) { lad.innerHTML = xLadderHTML(x); ERS.ladder.mount(lad, { id: "matek:x:" + x.key }); }
      box.hidden = !box.hidden; b.setAttribute("aria-expanded", String(!box.hidden)); b.textContent = box.hidden ? "Segítség és megoldás" : "Segítség elrejtése";
    } else if (act && act.indexOf("pr-") === 0) {
      prClick(b, act);
    } else if (act === "x-ok" || act === "x-bad") {
      const k = b.dataset.x; if (!XP[k]) return; xprob[k] = act === "x-ok" ? "ok" : "bad"; store.set("xprob", xprob);
      document.querySelectorAll('[data-xst="' + k + '"]').forEach(el => { el.textContent = xStateText(k); el.dataset.v = xprob[k]; });
    } else if (act === "diag") {
      const i = Number(b.dataset.i), s0 = prob[key] || { a: 0, c: 0, last: null, rev: true, t: Date.now() };
      s0.m = i; prob[key] = s0; store.set("prob", prob);
      const wrap = b.closest(".diag");
      wrap.querySelectorAll('[data-act="diag"]').forEach(c => { const on = Number(c.dataset.i) === i; c.classList.toggle("on", on); c.setAttribute("aria-pressed", String(on)); });
      wrap.querySelector(".diag-out").innerHTML = diagAdvice(PROB[key], i);
    } else if (act === "jump") {
      const t = document.getElementById(b.dataset.target); if (t) { const dd = t.closest("details"); if (dd && !dd.open) dd.open = true; t.scrollIntoView({ block: "start" }); t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    } else if (act === "req-clear") {
      reqFilter = { q: "", tema: "", szint: "", allapot: "" };
      const f = document.getElementById("reqfilter"); if (f) { f.reset(); f.querySelectorAll("input,select").forEach(x => { x.value = ""; }); }
      applyReqFilter();
    } else if (act === "flip") {
      const f = b.querySelector(".front"), k = b.querySelector(".back");
      const flipped = f.hidden; f.hidden = !flipped; k.hidden = flipped; b.setAttribute("aria-pressed", String(!flipped));
    } else if (act === "rc-mark") {
      const rc = b.closest(".lx-rc"); if (!rc) return;
      const v = b.dataset.v === "ok" ? "ok" : "bad"; quick[rc.dataset.q] = v; store.set("quick", quick);
      const stt = rc.querySelector(".lx-rc-s"); if (stt) stt.textContent = v === "ok" ? "Tudtam" : "Még nem";
    } else if (act === "p-help") {
      const box = b.closest(".plad"), x = PROB[key]; if (!box || !x) return;
      box.innerHTML = probLadHTML(key, x.p); const lad = box.querySelector(".ers-lad"); if (lad) { mountProbLadder(lad); const f = lad.querySelector("button, summary"); if (f) f.focus(); }
    } else if (act === "lx-done") {
      const lid = b.dataset.lesson, l = BY_ID[lid]; if (!l) return;
      STEPS.forEach(k => markStep(lid, k)); setStatus(lid, 3);
      chs[lid] = [...new Set((Array.isArray(chs[lid]) ? chs[lid] : []).concat(lxSecs(l).map(x => x[0])))]; store.set("ch", chs);
      const nxt = PATH[PATH.indexOf(l) + 1];
      location.hash = nxt ? "#/tananyag/" + nxt.id : "#/tananyag";
    } else if (act === "lx-learn") {
      const was = getStatus(b.dataset.lesson) === 3; setStatus(b.dataset.lesson, 1);
      if (was) route(); else b.textContent = "A lecke folyamatban marad";
    } else if (act === "run-start") {
      const p = new URLSearchParams(b.dataset.q || ""); const o = Object.fromEntries(p.entries());
      const keys = pickRun(filterProblems(o), o.mod).map(x => x.key);
      startRun(keys, runTitle(o), "normal", "#/gyakorlas?" + p.toString());
      run.filter = o; store.set("run", run);
    } else if (act === "exam-start") {
      startRun(examPick().map(x => x.key), "Vizsgaszerű vegyes menet", "vizsga");
    } else if (act === "run-ok" || act === "run-bad" || act === "run-skip") {
      const k = run.keys[run.i];
      run.res[k] = act === "run-ok" ? "ok" : act === "run-bad" ? "bad" : "skip";
      if (act !== "run-skip") recordProblem(k, run.res[k]);
      run.i++; if (run.i >= run.keys.length) run.ended = Date.now();
      store.set("run", run);
      location.hash = run.i >= run.keys.length ? "#/gyakorlas/eredmeny" : "#/gyakorlas/menet";
      if (location.hash === "#/gyakorlas/menet") route();
    } else if (act === "run-end") {
      run.i = run.keys.length; run.ended = Date.now(); store.set("run", run); location.hash = "#/gyakorlas/eredmeny";
    } else if (act === "run-retry") {
      const bad = run.keys.filter(k => run.res[k] === "bad");
      const keys = bad.length ? bad : run.keys.filter(k => !run.res[k] || run.res[k] === "skip");
      startRun(keys, run.title.replace(/ · újra$/, "") + " · újra", run.kind === "vizsga" ? "normal" : run.kind, run.back);
    } else if (act === "run-again") {
      if (run.kind === "vizsga") startRun(examPick().map(x => x.key), "Vizsgaszerű vegyes menet", "vizsga");
      else { const o = run.filter || {}; startRun(pickRun(filterProblems(o), o.mod).map(x => x.key), runTitle(o), "normal", run.back); run.filter = o; store.set("run", run); }
    }
    else if (act === "plan-delete") { plan = null; store.set("plan", null); route(); }
    else if (act === "reset1") { const c = document.getElementById("reset2"); c.hidden = false; b.setAttribute("aria-expanded", "true"); const y = c.querySelector('[data-act="reset4"]'); if (y) y.focus(); }
    else if (act === "reset4") { document.getElementById("reset2").hidden = true; const r = document.querySelector('[data-act="reset1"]'); if (r) { r.setAttribute("aria-expanded", "false"); r.focus(); } }
    else if (act === "reset3") {
      status = {}; steps = {}; lastStep = {}; prob = {}; cards = {}; run = null; lastLesson = null; ftab = {}; plan = null; xprob = {}; chs = {}; quick = {}; proba = {};
      ["status", "steps", "laststep", "prob", "cards", "run", "lastlesson", "ftab", "plan", "xprob", "ch", "quick", "proba"].forEach(k => store.set(k, k === "run" || k === "lastlesson" || k === "plan" ? null : {}));
      flash = "Minden jelölés törölve. Tiszta lappal kezdhetsz."; route();
    }
    else if (act === "export-file") {
      const name = "emelt-matek-haladas-" + new Date().toISOString().slice(0, 10) + ".json";
      const m = document.getElementById("export-msg");
      saveFile(name, exportData()).then(r => { if (m) m.textContent = r === "saved" ? "A mentés elkészült: " + name : r === "declined" ? "A mentést elutasítottad; a mentési kódot is használhatod." : "A fájlmentés itt nem működik – használd a mentési kódot."; });
    }
    else if (act === "export-code") {
      const box = document.getElementById("export-box"), ta = document.getElementById("export-text");
      box.hidden = !box.hidden; b.setAttribute("aria-expanded", String(!box.hidden)); b.textContent = box.hidden ? "Mentési kód mutatása" : "Mentési kód elrejtése";
      if (!box.hidden) { ta.value = exportData(); ta.focus(); ta.select(); }
    }
    else if (act === "export-copy") {
      const ta = document.getElementById("export-text"), m = document.getElementById("export-msg");
      const done = ok => { if (m) m.textContent = ok ? "A mentési kód a vágólapon van." : "Nem sikerült másolni – jelöld ki a szöveget, és másold kézzel."; };
      try { navigator.clipboard.writeText(ta.value).then(() => done(true), () => { ta.select(); done(false); }); } catch (e) { ta.select(); done(false); }
    }
    else if (act === "import-check") {
      const m = document.getElementById("import-msg"), file = document.getElementById("import-file"), txt = document.getElementById("import-text");
      const go = text => {
        const r = parseImport(text);
        if (r.error) { pendingImport = null; m.textContent = r.error; const c0 = document.getElementById("import-confirm"); if (c0) c0.hidden = true; return; }
        pendingImport = r.data; m.textContent = "";
        const c = document.getElementById("import-confirm");
        document.getElementById("import-q").innerHTML = "<strong>Biztosan betöltöd?</strong> A mentés" + (r.saved ? " (" + esc(new Date(r.saved).toLocaleString("hu-HU")) + ")" : "") + " " + Object.keys(r.data.status).filter(k => r.data.status[k] > 0).length + " lecke állapotát, " + Object.keys(r.data.prob).length + " feladat eredményét tartalmazza. A jelenlegi haladásod helyére kerül.";
        c.hidden = false; const y = c.querySelector('[data-act="import-cancel"]'); if (y) y.focus();
      };
      if (file && file.files && file.files[0]) { const fr = new FileReader(); fr.onload = () => go(String(fr.result || "")); fr.onerror = () => { m.textContent = "A fájlt nem sikerült beolvasni."; }; fr.readAsText(file.files[0]); }
      else if (txt && txt.value.trim()) go(txt.value.trim());
      else m.textContent = "Válassz ki egy mentett fájlt, vagy illeszd be a mentési kódot.";
    }
    else if (act === "import-cancel") { pendingImport = null; document.getElementById("import-confirm").hidden = true; }
    else if (act === "import-do") {
      if (!pendingImport) return;
      const d = pendingImport; pendingImport = null;
      status = d.status; steps = d.steps; lastStep = d.laststep; prob = d.prob; cards = d.cards; lastLesson = d.lastlesson; run = null;
      ftab = d.ftab || {}; plan = d.plan || null; xprob = d.xprob || {}; chs = d.ch || {}; quick = d.quick || {}; store.set("ftab", ftab); store.set("plan", plan); store.set("xprob", xprob); store.set("ch", chs); store.set("quick", quick);
      proba = d.proba || {}; store.set("proba", proba);
      store.set("status", status); store.set("steps", steps); store.set("laststep", lastStep); store.set("prob", prob); store.set("cards", cards); store.set("lastlesson", lastLesson); store.set("run", null);
      flash = "A haladás visszatöltve a mentésből."; route();
    }
  });
  document.addEventListener("submit", e => {
    if (e.target.id === "planform") {
      e.preventDefault();
      const fd = new FormData(e.target), exam = String(fd.get("exam") || ""), hours = Math.max(1, Math.min(40, Number(fd.get("hours")) || 5)), rv = Math.max(0, Math.min(6, Number(fd.get("review")) || 0));
      const d = parseDay(exam);
      if (!d || daysTo(d) < 7) { alertMsg(e.target, "Adj meg egy legalább egy héttel későbbi vizsganapot."); return; }
      if (Math.round((addDays(mondayOf(d), -7 * rv) - mondayOf(new Date())) / (7 * DAY)) < 1) { alertMsg(e.target, "Ennyi ismétlési hét után nem maradna idő új leckékre: válassz kevesebb ismétlési hetet."); return; }
      plan = buildPlan(exam, hours, rv); store.set("plan", plan); route(); return;
    }
    e.preventDefault();
    const f = e.target;
    if (f.id === "xfilter") { xFilterGo(f); return; }
    if (f.id === "sform") { const v = f.q.value.trim(); location.hash = "#/kereses" + (v ? "?q=" + encodeURIComponent(v) : ""); }
  });


  const skip = document.querySelector("a.skip");
  if (skip) skip.addEventListener("click", e => { e.preventDefault(); app.focus(); app.scrollIntoView(); });

  // ha a böngésző nem enged menteni (pl. letiltott sütik), szólunk, hogy a haladás nem marad meg
  (function () {
    let ok = false; try { localStorage.setItem("emm.__t", "1"); localStorage.removeItem("emm.__t"); ok = true; } catch (e) { /* */ }
    if (!ok) { const w = document.createElement("p"); w.className = "storage-warn"; w.setAttribute("role", "note"); w.textContent = "A böngésződ most nem engedi a mentést, ezért a haladásod az oldal bezárásakor elvész. Ha meg akarod tartani, a Haladás oldalon mentsd ki."; document.body.insertBefore(w, document.body.firstChild); }
  })();

  const typingSel = "textarea, input[type=text], input[type=number], input[type=search]";
  document.addEventListener("focusin", e => { if (e.target.matches && e.target.matches(typingSel)) document.body.classList.add("typing"); });
  document.addEventListener("focusout", e => { if (e.target.matches && e.target.matches(typingSel)) document.body.classList.remove("typing"); });
  window.addEventListener("hashchange", route);
  ERS.setExam("e", ERS.exams.e || EXAM_DEFAULT);
  /* másik fül (pl. a közös oldal) írt: újraolvasás, hogy a következő mentés ne írja felül; az áttekintő oldalak frissülnek */
  ERS.sync.watch(["emm."], () => {
    status = objGet("status"); steps = objGet("steps"); lastStep = objGet("laststep"); prob = objGet("prob"); cards = objGet("cards");
    ftab = objGet("ftab"); xprob = objGet("xprob"); chs = objGet("ch"); quick = objGet("quick");
    plan = store.get("plan", null); if (plan !== null && !planOk(plan)) plan = null;
    proba = prClean(store.get("proba", {}));
    const ae = document.activeElement, typing = ae && ae.matches && ae.matches(typingSel);
    if (!typing && (["", "haladas", "terv", "kepletek"].includes(curRoute) || /^#\/proba\/?$/.test(location.hash))) route();
  });
  route();
  ERS.backup.reminder();
})();

