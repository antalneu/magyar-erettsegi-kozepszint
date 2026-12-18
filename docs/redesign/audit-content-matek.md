# Audit: matek lesson content (Phase 1, „Content: matek”)

Read-only audit of the 52 emelt matek lessons against `REDESIGN-PROMPT.md` §5.3 (matek shape), §6 and §10. All numbers come from the sources in `matek/src/parts/` (loaded in Node with the same merge order as `63-app.js:6-41`: `LESSONS` → `ENRICH` → `FIX`) and from the built baseline `build/combined/matek/` measured with Playwright in „Teljes lecke egyben” mode. My DOM extraction reproduces `build/reports/clutter.json` `dupUnits` exactly for 52/52 lessons, so the attributions below add up to the baseline numbers.

## Summary

- **98.5 % of the matek „repeated text units” are UI help, not content.** Of the 1,420 repeated units (27.3 per lesson), 1,052 come from the help ladder under each **practice problem**, 244 from the official-task source line, and 103 from „Koppints a képre a nagyításhoz.”. Only 21 are repeated content. The brief says the ladder text repeats „under every worked example”. That is not quite right: the 12× in „Valószínűség” comes from the 12 practice problems in Önellenőrzés (`63-app.js:453-455`). Worked examples use a different control (a `<details>` with 7 fixed labels, `63-app.js:375-381`).
- **Formulas are shown 2–4 times per page, and `audit-clutter` cannot see it.** The card backs are `<span>`s, which the metric does not count. Rendered: 407 formula strings appear in two or more sections; 237 of them are in both Fogalmak and Képletkártyák. Every one of the 224 cards is also in the Képlettár. Card titles show up three times: Képletkártyák front, Összefoglalás „Tudod fejből ezeket a képleteket?”, and Képlettár.
- **The Képlettár links to the wrong place.** Every card block links to `#/lecke/<id>/osszegzes` (`63-app.js:1239`), which opens Összefoglalás, not where the formula is taught. Search card hits do the same (`63-app.js:1275`). The anchors needed for a correct link already exist: `fo-<id>-<j>` and `fk-<id>-<i>`, built by `lxFormulaIndex` at `63-app.js:855`.
- **Every lesson has more than 3 worked examples:** 4–6 each, 233 in total. 156 are shown and 77 sit in a fold. 53 were added by enrichment, one per lesson (`sin-cos-tetel` got two).
- **„Érettségi feladatok” often shows other lessons' tasks.** In 29 lessons at least one of the ≤ 4 official tasks shown has its main topic (`tags[0]`) in another lesson. In `masodfoku`, `logaritmus`, `hatvany-gyok`, `derivalt`, `szogfuggvenyek`, `hatarertek`, `ponthalmazok` and six others, **all** the tasks shown belong to another lesson.
- **Dead and stale code and data.** `ENRICH[*].sumTable` exists for all 52 lessons but is never rendered. `stepContent`, `keyFormulasHTML` and `KEY_CARDS` (`63-app.js:506-512`, `609-651`) have no callers. The Fogalmak note at `63-app.js:721` promises „A Képlettárban azt is jelölheted, megtalálod-e őket a függvénytáblázatban.”, but no `data-ftab` control is rendered anywhere. `emm.ftab` is still written by `63-app.js:2023-2025`, but nothing on the page can trigger that code.

---

## 1. Field → section map

Section names are as rendered by `lxChaptersM` (`63-app.js:675-689`): 11 numbered chapters in three phases, 10 when a lesson has no `MTABLES`. „Target” means the §5.3 matek template: **Lényeg / Tananyag (Fogalmak és képletek → Szemléltetés → Mikor melyik módszer) / Így csináld / Ellenőrizd magad / Érettségi feladatok / Kapcsolódik**.

| Field (part) | Renders today (`63-app.js` unless noted) | Target | Note |
|---|---|---|---|
| `LENYEG[id]` (`62-lenyeg.js`) | header standfirst `894`; again as rung 1 of every practice ladder `471` and rung 2 of every official ladder `1639`; static page `scripts/static-pages.mjs:147` | **Lényeg** (lead sentence) | The ladder copies stop once the ladder stops quoting the lesson to itself. |
| `blurb` (`09-15`) | header „Benne:” `894`; lesson lists `340`; search `1273` | Lényeg points, merged with `aims` | 82 % of its content words are also in `goal`, 72 % in `aims`. |
| `x.learn.exam` (enrich) | Bevezetés „Így kérdezik az érettségin” `706` + the stat line from `lxExamStats` `695` | **Lényeg**: „Az érettségin így kérdezik” line | Keep the stat, but count only main-tag tasks (see §5). |
| `x.learn.aims` | Bevezetés „Mit fogsz megtanulni?” `707` | **Lényeg** 3–5 points | |
| `goal` + `reqs` (`07-reqs.js`) | Bevezetés fold „Mit kér a hivatalos követelmény?” `709-713` | Lényeg: one line of OH numbers linking to Követelmények; drop the `goal` prose | The `goal` prose is a third listing of the same topics. |
| `PREREQ`/`PREREQ_SOFT` `50-58` | `prereqHTML` `329` inside Bevezetés | Lényeg: one line of links | |
| `x.plain` | Bevezetés „Először egyszerűen” `705` | **Tananyag** opening paragraph | It teaches; it is not a recap. |
| `concepts` | Fogalmak `lxConceptsHTML` `840-853` | **Tananyag › Fogalmak és képletek** | 313 concepts. |
| `CONCEPT_PLUS` (`61-concept-plus.js`) `m`/`p`/`j`/`ref` | „Érthetőbben / Példa / Jó tudni / Részletesen” box `lxPlusHTML` `810` | Tananyag, under the concept | 308 entries. 12 `ref` → links (Kapcsolódik or inline). |
| `cards` + `CARD_HOME` (`61:1894`, 60 overrides) | Fogalmak: 205 cards attached to a concept, where only the memo tag and possibly the note example show (`848`); 18 standalone `fblock`s „További képletek és tételek” `851`; 1 skipped (`kombinatorika:5` = −2). Összefoglalás index of titles `746`. Felidézés „Képletkártyák” (title + formula + notes) `757`. Képlettár `1239`. Search `1275` | **Tananyag** once, with a stable anchor. Képlettár links there. Drop the Felidézés copy and the Összefoglalás index | Card order is a storage key (§1.1). |
| `FORMULA_NOTES` (`31-cardinfo.js`, 161 notes) | `n[1]` „Példa” under the concept, only for the first attached card that has a note (`845`). `n[0]`+`n[1]` in standalone `fblock`s (`500`) and on **every** card back (`495-498`) | Tananyag, under the formula, once | 150 `n[0]` „Jelölések” texts appear **only** on card backs, and about 23 `n[1]` examples never reach Fogalmak. Removing the cards without moving these texts loses content. |
| `MEMO` (`32-fejbol.js`) | memo tag under the concept `848`, in `fblock`, in Képlettár | Tananyag (one tag per formula) and the Képlettár filter | |
| `x.notation` | fold „Jelölések és változók”, filtered `875` | merge into Tananyag (or into `n[0]`) | 29 formulas overlap concepts in the data. |
| `MTABLES` (`60-mtables.js`, 23 tables in 18 lessons) | „Áttekintő táblázat” `823` | **Tananyag › Mikor melyik módszer** (comparison tables) | Overlaps `choose`; the README calls this a deliberate „képlet csak egyszer” exception. |
| `VISUALS` (`58-visuals.js`, 62 figures) + `TRY` `550-587` | „Szemléltetés”, „Próbáld ki” `723`, `588` | **Tananyag › Szemléltetés** | |
| `x.choose`, `x.notWhen` (29 lessons) | „Mikor melyik módszer?” `725-727` | **Tananyag › Mikor melyik módszer** | |
| `x.sumTable` (52 lessons) | **not rendered**; only in dead `stepContent` `646` | drop, or merge unique rows into `choose` | 27 formulas are shared with `choose`. |
| `x.steps` | „Módszer lépésről lépésre” `729` | **Így csináld** (the method) | |
| `method` | fold „A módszer röviden (összefoglaló)” `730` in all 52 lessons | drop | A second telling of `x.steps`. |
| `examples` (+ `exMeta`, `exAdd`, `FIX.exLvl` 16) | „Kidolgozott példák” `732-738`: the first example per level is shown, the rest go in `ERS.more` „További N kidolgozott példa” | **Így csináld**, ≤ 3 | §4 |
| `mistakes` (+ `mistakeWhy`, `mistakesAdd` ×4) | „Gyakori hibák” `740` | woven into the examples and method steps | §5.3: no separate list. |
| `check` | „Így ellenőrizd magad” under Gyakori hibák `741` | Így csináld: the last step of the method | It is a checking procedure, not a self-check. |
| `summary` | Összefoglalás `lx-take`, minus formula-only items (`lxSummaryItems` `865`) | **Lényeg** (non-formula points) or drop | 202 points become 149 after filtering. |
| `lxFormulaIndex` (card titles) | Összefoglalás „Tudod fejből ezeket a képleteket?” `746` | **Ellenőrizd magad**: „Képletek fejből” recall items | |
| `links` | Összefoglalás „Kapcsolódó leckék” `747` | **Kapcsolódik** | |
| `selfcheck` (+ `selfAdd` ×1) | Felidézés questions `749-755` (`emm.quick`) | **Ellenőrizd magad**, first | Only 100 in total, 1–3 per lesson. |
| `practice` (167 lesson + 104 `ENRICH.pAdd` + 44 `FIX.pAdd`; `pMeta`, `FIX.p`, `40-answers.js`) | Önellenőrzés „Saját feladatok szintenként” `759-766`, one ladder each `444-459` | **Ellenőrizd magad**, after recall | 315 problems. |
| `EXAMS`/`EXAM_SOL`/`EXAM_PAGES`/`EXAM_FIGS` (`41-55`) via `xLessonParts` | Önellenőrzés „Hivatalos érettségi feladatok” `767-770` (max 4 tasks) | **Érettségi feladatok** | §5 |
| `lx-end`, `lessonnav` | „Végeztél a leckével?”, status select, next lesson twice, run and official-task buttons `917-927` | one closing row | |
| `ORAL` (`33-oral.js`) | `linkOral` `328` turns „szóbeli … N. tétel” into links | unchanged | Not audited further. |

**Dead or unused paths.** `stepContent` (`609-651`) and the helpers only it uses (`learnHTML` `513`, `plainHTML` `518`, `notationHTML` `522`, `methodHTML` `526`, `sumTableHTML` `540`, `keyFormulasHTML`/`KEY_CARDS` `506-512`) have no callers. The README's „Ezt kell tudni … kulcsképletek” block does not render in the live lesson.

### 1.1 Saved progress and URLs that depend on section, step or index ids

| Key | Content | Depends on | Migration need |
|---|---|---|---|
| `emm.steps` | `{lesson: [step keys]}` from `STEPS` `80-83` (`attekintes, fogalmak, modszer, peldak, hibak, osszegzes, gyakorlas`) | section → step mapping (`lxChaptersM` `c.step`); `markStep` `121` | A lesson counts as done at 7 steps in the portal (`portal/index.html:268`, `length >= 7`), in `planDone` (`1369`), on the lesson end (`916`) and on the Haladás page (`1467`, „n/7”). The home page draws 7 step dots (`238-239`), and its copy says „Minden lecke 7 lépés: …” (`298`). The new sections must keep writing all 7 legacy keys, or all of these must change together. |
| `emm.ch` | `{lesson: [chapter ids]}` (`bevezetes, fogalmak, tablazat, szemleltetes, valasztas, modszer, peldak, hibak, osszefoglalas, felidezes, onellenorzes`) `671`, `949-956` | chapter ids | Old → new id table (e.g. `osszefoglalas`, `felidezes` → `ellenorizd`). |
| `emm.laststep` | `{lesson: step}` `973` | step keys | Map with the same table. |
| `emm.status`, `emm.lastlesson` | lesson id | lesson ids only | None, if ids stay. Read by the portal and `shared/ers-core.js:133`. |
| `emm.quick` | `"<lesson>:<i>"` → `ok`/`bad` | `selfcheck` order (lesson items then `selfAdd`) | Recall items must keep their order. New „Képletek fejből” items need a different key prefix. |
| `emm.prob`, `emm.run`, `erettsegi:ladder` (`matek:<lesson>:<i>`) | per practice problem | practice index after concatenating lesson → `ENRICH.pAdd` → `FIX.pAdd` | Never reorder. Moving surplus examples into practice must **append**. |
| `prob[key].m` (diagnosis) | index into `p.diag` or `DEFAULT_DIAG` `391-396`, whose targets are step keys (`fogalmak` 136, `modszer` 168, `peldak` 100, `hibak` 205 options in the data) | step keys → `#/lecke/<id>/<step>` `407` | Remap `hibak` (no longer a section) and the other targets to the new section ids. |
| `emm.ftab`, `emm.cards` (legacy) | `"<lesson>:<cardIndex>"` | card order; `FORMULA_NOTES`, `MEMO`, `CARD_HOME` use the same keys | Keep the card order. `ftab` currently has no UI (see Summary). |
| `emm.xprob`, `erettsegi:ladder` `matek:x:<part>` | official part keys `24maj-3b` | exam data | None. |
| URLs | `#/lecke/<id>`, `#/lecke/<id>/<chapter>`, `/<step>`, aliases `kell, kartyak, onellenorzes, osszefoglalo, kapcsolatok` (`84`), `kepletek` (`960`); static SEO pages `build/combined/matek/lecke/<id>.html` link to `../index.html#/lecke/<id>` | chapter, step and alias names | All of them go into the old → new redirect table. |

---

## 2. Repeated help text

**Per practice problem** (`problemHTML`, `63-app.js:444-459`; ladder markup `shared/ers-core.js:595-614`). In „Valószínűség” each string below appears 12 times; in total there are 315 instances in 52 lessons.

| Exact string | Source |
|---|---|
| „Ha elakadsz, mindig csak a következő lépcsőt nyisd ki: feladatértelmezés → első tipp → további tippek → teljes megoldás.” | `63-app.js:453` (`lead`) |
| „A teljes megoldás akkor nyílik meg, ha beírtad az eredményed vagy az első lépésed, vagy végignézted a tippeket.” | `63-app.js:455` (`gate.note`, hidden but in the DOM) |
| „1. Feladatértelmezés – még zárva”, „4. Teljes megoldás – még zárva” (also „2. Első támpont – még zárva”, which is under the 25-character limit) | `ers-core.js:575`, `600` |
| „Segítség lépésenként”, „Mutasd a feladatértelmezést”, „Teljes megoldás most”, „Elölről”, „2. tipp:” | `453`, `ers-core.js:606-612` |
| „Az eredményed vagy az első lépésed” + „(csak neked, nem mentjük)” | `452` |
| „Hogy ment?”, „Sikerült”, „Nem sikerült”, „Ismétlésre jelölöm”, „Még nem próbáltad” | `456`, `431-438` |
| Inside rung 1 (lazy): „Írd ki az adatokat és azt, amit keresel; utána döntsd el, melyik képlet vagy módszer köti össze őket.” + „A lecke lényege: …” | `472`, `471` |

**Per official part or task** (`xPartRow` `1644-1652`, `xTaskHTML` `1653-1671`): „A gondolatmenet és a részpontok az Oktatási Hivatal javítási-értékelési útmutatóját követik (PDF, N. oldal), a megfogalmazás saját. Ha az útmutató több megoldási utat is elfogad, a „Más út” jelzi.” (`1649`, 447 parts; it counts as a duplicate when two parts share a PDF page). „Koppints a képre a nagyításhoz.” (`1664`, 150 tasks). „Segítség és megoldás”, „Hogy ment?”, „Sikerült”, „Nem sikerült”. The official ladder lead „Előbb próbáld meg papíron. Ha elakadsz, …” (`1641`) is filled in lazily, so the metric does not see it.

**Per worked example** (`exampleHTML`, `370-383`; 233 examples, 6 of them in „Valószínűség”): „Lépésenkénti megoldás”, „Feladat”, „Mit kell kiszámítani vagy bizonyítani?”, „Adatok és összefüggések”, „Miért ezt a módszert választjuk?”, „A megoldás lépésenként”, „Ellenőrzés”, „Válasz”. These are `<span>` labels, so the metric skips them.

**Per card** (`495`; 224): „Fordítsd meg”, „Jelölések”, „Példa”.

**Once per lesson, identical in all 52 lessons (template filler).** These are the subtitles from `lxChaptersM` (`677-688`): „Miről szól a lecke, és mit kell biztosan tudnod belőle?”, „A pontos meghatározás, utána érthetőbben, példával – minden képlet csak itt szerepel.” (this claim is false, see §3), „Ábrán könnyebb megérteni: figyeld meg, mi változik, és mi marad ugyanaz.”, „Ha ezt látod a feladatban, ezt a módszert használd.”, „A megoldás menete, sorrendben.”, „Gondold végig magad, aztán nézd meg a megoldást lépésről lépésre.”, „Amin a legtöbben pontot veszítenek, és így ellenőrizheted magad.”, „A lecke kulcsgondolatai egy helyen.”, „Aktív ismétlés: mondd ki a választ, és csak utána fordítsd meg a kártyát.”, „Saját és hivatalos érettségi feladatok, könnyűtől a nehézig.”

The notes `721`, `736`, `746`, `756`, `757`, `763`, `766` also explain the interface. For example: „Kattints a kártyára: elöl a kérdés, hátul a válasz. Mindegyik megvan a Képlettárban is.”, „Mondd ki magadban mindegyiket. Ha valamelyik nem megy, kattints rá: odaugrunk, ahol a leckében szerepel.” and „Könnyűtől a nehézig haladunk: … Ha elakadsz, kérj tippet – egyszerre csak egyet. …”.

**Calls to action repeated within one lesson** (measured on `valoszinuseg`, `halmazok` and `vegtelen-sor`):
- the 5-problem practice run: 3 links („Gyakorlómenet”, „Gyakorold ezt a leckét egy 5 feladatos menetben”, „5 feladatos gyakorlómenet”);
- the official tasks: 5 links („13 érettségi feladat”, „Érettségi feladatok (13)”, „Megnézem őket →”, „Mind a 13 feladat ehhez a leckéhez”, „Érettségi feladatok ehhez (13)”);
- jumps to recall and self-check: 5;
- the next lesson: 2.

Counts per lesson (ladder / srcline / zoom) are in the table in §6.

---

## 3. Formula duplication

**Method.** I extracted every `$…$` and `$$…$$`, and every rendered KaTeX `annotation[encoding="application/x-tex"]`. I normalised the LaTeX: dropped `\left`/`\right`/spacing, mapped `\dfrac`/`\tfrac` → `\frac`, removed whitespace and trailing punctuation. I counted only „formulas”: at least 6 characters, containing `=`, `<`, `>`, `\le`, `\ge`, `\Leftrightarrow`, `\binom`, `\sum`, `\int` or `\lim`. This is a lower bound. For example, `P(AB)=P(A)\cdot P(B)` (card) and `P(AB)=P(A)P(B)` (summary) count as different formulas.

**Rendered page.** 407 formulas appear in two or more sections (672 extra occurrences, 7.8 per lesson). The most common section pairs:

| Sections | Formulas |
|---|---|
| Fogalmak + Képletkártyák | 237 |
| Fogalmak + Kidolgozott példák | 72 |
| Kidolgozott példák + Képletkártyák | 53 |
| Fogalmak + Mikor melyik | 34 |
| Fogalmak + Gyakori hibák | 32 |
| Képletkártyák + Mikor melyik | 27 |
| Fogalmak + Módszer | 23 |
| Bevezetés + Fogalmak | 18 |
| Fogalmak + Szemléltetés | 17 |
| Bevezetés + Képletkártyák | 15 |
| Képletkártyák + Összefoglalás | 14 |
| Fogalmak + Áttekintő táblázat | 14 |
| Lényeg (header) + Fogalmak / + Képletkártyák | 12 / 12 |

**Data fields** (practice excluded). 326 formulas appear in two or more fields. The top pairs:
- `cards`+`concepts`: 62
- `cardinfo`+`examples`: 45
- `concepts`+`summary`: 31
- `choose`+`concepts`: 29
- `concepts`+`notation`: 29
- `choose`+`sumTable`: 27
- `cards`+`choose`: 22
- `cards`+`summary`: 22
- `concepts`+`examples`: 21
- `concept_plus`+`concepts`: 20

**Képlettár.** All 224 cards appear in the Képlettár and again in their lesson's Felidézés. The Képlettár has no per-card link. Each lesson block links to `#/lecke/<id>/osszegzes`, which `wireLesson` resolves to the first chapter with step `osszegzes`, i.e. „Összefoglalás” (`63-app.js:960-961`). The formula itself is taught in Fogalmak.

**Concrete cases.**
- `halmazok`: `$|A\cup B|=|A|+|B|-|A\cap B|$` is in 4 places: the header (`LENYEG`), the concept text, `choose`, and card 0 (Képletkártyák back + Képlettár). The note example `$|A|=18$, $|B|=14$, $|A\cap B|=5$, így $|A\cup B|=18+14-5=27$.` appears under the concept („Példa”) and again on the card back.
- `masodfoku`: `$D=b^2-4ac$` is in 7 fields: `LENYEG`, `plain`, `concepts`, `cardinfo`, `summary` („$D=b^2-4ac$ dönti el a valós gyökök számát.”), `steps`, `MTABLES`. „Viète: $x_1+x_2=-\frac ba$, $x_1x_2=\frac ca$” is in concepts, card 2, summary and steps.
- `valoszinuseg`:
  - `$P(A+B)=P(A)+P(B)-P(AB)$` is in Fogalmak, „Mikor adunk össze, mikor szorzunk?” (`MTABLES`), Mikor melyik and Kidolgozott példák.
  - `$P(\overline A)=1-P(A)$` is in concepts, card 1, summary and `MTABLES`.
  - The card notes „Két kockával 7 az összeg: $\dfrac6{36}=\dfrac16$.” and „$1-\dfrac{25}{36}=\dfrac{11}{36}$” repeat worked example 0 („Két kocka”).
- `trig-egyenletek`: the card 0 note „$\sin x=\frac12$: $x=\frac\pi6+2k\pi$ vagy $x=\frac{5\pi}6+2k\pi$.” repeats worked examples 0 („Alapegyenlet”, $2\sin x=1$) and 2. The metric does catch this one: it accounts for 2 of the lesson's 3 content duplicates. The third is „Részletesen: 4.9 Szögfüggvények →”, which appears twice because two `CONCEPT_PLUS.ref` entries point to the same lesson.
- `szamtani-mertani`: the notes „$a_1=3$, $d=4$: $a_{20}=3+19\cdot4=79$.” and „$S_{20}=\dfrac{3+79}2\cdot20=820$.” are the full answer to worked example 0 („első tagja 3, differenciája 4. Mennyi a 20. tag és az első 20 tag összege?”).
- `kombinatorika`: `$\binom nk=\frac{n!}{k!(n-k)!}$` is in card, summary and 2 examples. `$V_n^k=\frac{n!}{(n-k)!}$` is in card and 2 examples.

The worked-example repeats inside examples are legitimate under §5.3 („kivétel … kidolgozott példa lépéseiben”). The repeats in Összefoglalás, Felidézés, header and notes are not.

Card notes that reuse a worked example's numbers: 36 matches in 20 lessons. `CONCEPT_PLUS.p` reusing an example: 18 matches in 16 lessons. See the per-lesson column in §6.

---

## 4. Worked examples

- **Totals:** 233 examples: 180 from the lessons and 53 from `ENRICH.exAdd`, one per lesson (`sin-cos-tetel` 2). `FIX.exLvl` re-levels 16 of them.
- **Per lesson:** 4 in 32 lessons, 5 in 15, and 6 in 5 (`masodfoku`, `magasabb-gyokos`, `exp-log-egyenletek`, `egyenlotlensegek`, `valoszinuseg`). **All 52 lessons exceed 3.**
- **Shown vs folded:** the first example of each level is shown (156); 77 are folded.
- **Per method:** examples carry no method tag. Each lesson has one step method (`x.steps`, 4–6 steps) and 4–8 `choose` rows. Judging by `why`, the examples spread over different `choose` rows. In `valoszinuseg`, for instance, they cover the klasszikus modell, visszatevés nélküli mintavétel, geometriai, feltételes, várható érték and unió. So no single method has more than 3 examples; the rule is broken per lesson section, not per method.

**Example vs practice.** These pairs use the same scenario or an almost identical setup. They are parallel tasks; keep them, but do not show both as „worked”:
- `exp-log-egyenletek` ex5 (`exAdd`, „Duplázódási idő és logaritmálás”) and practice 5 (`FIX.pAdd`) share the same data: „3 óránként megduplázódik … Kezdetben 500”. This is the only true re-use.
- `fuggvenyvizsgalat` ex2 / p5: a box folded from a 30 × 30 sheet vs a 30 × 20 sheet.
- `integral` ex2 / p4: `$y=x^2$` with `$y=x+2$` vs with `$y=2x$`.
- `penzugy` ex2 / p4: a loan repaid in 36 vs 24 monthly instalments at 1 %.
- `eloszlasok` ex2 / p8.
- `stat-mutatok` ex2 / p4.
- `valoszinuseg` ex0 / p6, p7: two dice.
- `szamtani-mertani` ex0 / p3.

**Example vs enrichment text.** Card notes and `CONCEPT_PLUS.p` reuse example numbers (§3), e.g. `masodfoku` note `2x^2-5x-3=0` = ex0, and `logaritmus` note `\log_232=5` = ex0.

---

## 5. Material that belongs to another lesson, and template filler

### Belongs to another lesson

- **Official tasks.** `xLessonParts` (`1606`) includes every part that has the lesson among its tags. After grouping by task, it sorts I-part tasks first (`762`), which pushes main-topic II-part tasks out of the first 4. As a result, in 29 lessons at least one of the shown tasks belongs to another lesson. Examples:
  - `masodfoku` shows 24maj-3 (main: valószínűség), 24okt-3 (trig-egyenletek), 24okt-4 (sin-cos-tetel) and 25maj-1 (szamtani-mertani). None of its 16 tagged tasks has it as the main topic.
  - `logaritmus` shows 4 tasks whose main topic is exp-log-egyenletek or szamtani-mertani.
  - The header count („13 érettségi feladat”, „6/6 érettségin volt belőle feladat”) also counts these tool-only tags.
- **The ladders quote the lesson summary.** Every practice ladder quotes the lesson's own `LENYEG` again (rung 1); every official ladder quotes the main lesson's `LENYEG` (rung 2).
- **The same concept name in two or three lessons.** Each covers a different angle, so cross-link them rather than copy:
  - „Monotonitás”: `fuggveny-jellemzes`, `sorozatok`, `fuggvenyvizsgalat`;
  - „Szélsőérték”: `fuggveny-jellemzes`, `fuggvenyvizsgalat`;
  - „Parabola (emelt)”: `ponthalmazok` (definition as a ponthalmaz), `koord-kor-parabola` (equation);
  - „Érintő”: `kor-geometria`, `koord-kor-parabola`;
  - „Hajlásszög”: `terelemek`, `koord-pont-egyenes`;
  - „Összetett függvény”: `fuggveny-fogalom`, `derivalt` (chain rule).
- **Requirement rows:** only `1.1.1-K2` is assigned to two lessons (`halmazok`, `ponthalmazok`).
- **Cross-references:** 12 `CONCEPT_PLUS.ref` links already point to the right home, e.g. `trig-egyenletek` → `szogfuggvenyek` and `eloszlasok` → `binomialis-tetel`.

### Template filler

- **11 numbered chapters in every lesson** (10 without a table), each with the generic subtitle quoted in §2.
- **„A módszer röviden (összefoglaló)”** in all 52 lessons restates `x.steps`. In `halmazok` the „belülről kifelé” rule appears in `steps`, `method` and `summary`. „add össze az összes tartományt – ki kell jönnie az alaphalmaz elemszámának” appears in `method` and `check`.
- **Bevezetés lists the topics three times:** `blurb` („Benne:”), `aims` and `goal`.
- **Összefoglalás is nearly empty once formula-only points are filtered out:**
  - 0 points in `eloszlasok`;
  - 1 point in `binomialis-tetel`, `alapfuggvenyek`, `vegtelen-sor`, `derivalt`, `terulet`;
  - 2 points in 13 lessons.

  What remains is the card-title index and „Kapcsolódó leckék”.
- **Felidézés has 1–3 questions** (100 in total). Lessons with a single question: `vegtelen-sor`, `penzugy`, `hatarertek`, `ponthalmazok`, `hasonlosag`, `sin-cos-tetel`, `koord-pont-egyenes`, `koord-kor-parabola`, `terulet`, `terfogat`, `stat-abrazolas`.
- **Thin Módszer:** `vektorok` (52 words), `negyszog-sokszog` (58).
- **No official tasks:** `szamossag`, `binomialis-tetel`, `vegtelen-sor`, `penzugy` and `egybevagosag` render a fallback paragraph instead. Section 5 should be dropped in these lessons.
- **Unused data:** `sumTable` is never rendered (all 52 lessons).
- **Self-check labelled as mistakes:** `check` („Így ellenőrizd magad”) is filed under „Gyakori hibák”.

---

## 6. Per-lesson table

Columns:
- „Repeated units” splits `clutter.json` `dupUnits` into help-ladder text, official source line, zoom hint and repeated content.
- „Formulas in ≥ 2 sections” is measured on the rendered page (lower bound, §3).
- „Card-note = worked ex.” counts `FORMULA_NOTES` examples that reuse a worked example's numbers.
- Flags:
  - `Össz≤1`: Összefoglalás keeps ≤ 1 point;
  - `Q1`: one recall question;
  - `M<60`: Módszer under 60 words;
  - `X0`: no official tasks;
  - `Xelse`: every official task shown belongs to another lesson;
  - `Tn`: number of `MTABLES` tables;
  - `Vn`: number of figures.

| No. | id | Screens | Sec. | Repeated units: total = ladder + srcline + zoom + content | Practice (L+E+F) | Official tasks shown / all (shown but main topic elsewhere) | Cards (on concept / own block / skipped) | Formulas in ≥ 2 sections / of which Fogalmak ∩ Képletkártyák | Worked ex. total (alap/közép/emelt) · shown + folded | Card-note = worked ex. | Flags |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1.1 | `halmazok` | 30.5 | 10 | 39 = 28 + 7 + 3 + 1 | 8 (5+2+1) | 4 / 6 (2) | 5 (4/1/0) | 13 / 13 | 5 (3/1/1) · 3+2 | 0 |  |
| 1.2 | `szamossag` | 18.4 | 10 | 18 = 16 + 0 + 0 + 2 | 5 (3+2+0) | 0 / 0 (0) | 4 (2/2/0) | 0 / 0 | 4 (1/1/2) · 3+1 | 0 | X0 |
| 1.3 | `logika` | 25.7 | 10 | 31 = 20 + 7 + 3 + 1 | 6 (4+2+0) | 4 / 6 (0) | 5 (3/2/0) | 1 / 0 | 4 (2/1/1) · 3+1 | 0 |  |
| 1.4 | `bizonyitas` | 28.9 | 11 | 35 = 24 + 8 + 3 + 0 | 7 (4+2+1) | 4 / 6 (3) | 4 (4/0/0) | 1 / 0 | 5 (1/1/3) · 3+2 | 0 | T1 V2 |
| 1.5 | `kombinatorika` | 29.4 | 11 | 40 = 28 + 8 + 3 + 1 | 8 (4+2+2) | 4 / 18 (0) | 6 (5/0/1) | 8 / 5 | 5 (2/1/2) · 3+2 | 0 | T2 |
| 1.6 | `binomialis-tetel` | 18.6 | 10 | 20 = 20 + 0 + 0 + 0 | 6 (3+2+1) | 0 / 0 (0) | 4 (4/0/0) | 9 / 5 | 4 (1/2/1) · 3+1 | 0 | Össz≤1 X0 |
| 1.7 | `grafok` | 29 | 11 | 34 = 28 + 3 + 3 + 0 | 8 (4+2+2) | 4 / 6 (0) | 6 (6/0/0) | 3 / 1 | 5 (2/1/2) · 3+2 | 0 | T1 |
| 2.1 | `arany-szazalek` | 25.4 | 10 | 25 = 16 + 6 + 3 + 0 | 5 (3+2+0) | 4 / 6 (2) | 5 (5/0/0) | 9 / 7 | 4 (2/1/1) · 3+1 | 0 |  |
| 2.2 | `oszthatosag` | 26.2 | 11 | 26 = 16 + 7 + 3 + 0 | 5 (3+2+0) | 4 / 8 (1) | 5 (5/0/0) | 9 / 6 | 4 (1/1/2) · 3+1 | 1 | T1 |
| 2.3 | `szamrendszerek` | 18.6 | 10 | 18 = 16 + 1 + 0 + 1 | 5 (3+2+0) | 1 / 1 (1) | 3 (1/2/0) | 3 / 3 | 5 (2/1/2) · 3+2 | 0 | Xelse |
| 2.4 | `szamhalmazok` | 23.1 | 11 | 19 = 16 + 2 + 0 + 1 | 5 (3+2+0) | 1 / 1 (1) | 5 (4/1/0) | 12 / 8 | 5 (2/1/2) · 3+2 | 1 | Xelse T1 V2 |
| 2.5 | `hatvany-gyok` | 24.7 | 10 | 27 = 20 + 5 + 2 + 0 | 6 (4+2+0) | 3 / 3 (3) | 5 (5/0/0) | 16 / 6 | 5 (1/1/3) · 3+2 | 0 | Xelse |
| 2.6 | `logaritmus` | 23.2 | 10 | 27 = 16 + 8 + 3 + 0 | 5 (3+2+0) | 4 / 7 (4) | 5 (5/0/0) | 14 / 6 | 4 (2/1/1) · 3+1 | 2 | Xelse |
| 2.7 | `algebrai-kifejezesek` | 20.6 | 10 | 17 = 16 + 1 + 0 + 0 | 5 (3+2+0) | 1 / 1 (1) | 5 (5/0/0) | 5 / 2 | 5 (2/1/2) · 3+2 | 1 | Xelse |
| 2.8 | `egyenlet-alapok` | 26.1 | 10 | 35 = 24 + 8 + 3 + 0 | 7 (3+2+2) | 4 / 5 (2) | 4 (3/1/0) | 7 / 2 | 5 (2/1/2) · 3+2 | 0 |  |
| 2.9 | `linearis` | 24.2 | 10 | 32 = 20 + 8 + 3 + 1 | 6 (3+2+1) | 4 / 4 (3) | 3 (2/1/0) | 3 / 0 | 4 (1/1/2) · 3+1 | 0 |  |
| 2.10 | `masodfoku` | 25.8 | 11 | 31 = 20 + 7 + 3 + 1 | 6 (3+2+1) | 4 / 16 (4) | 5 (4/1/0) | 19 / 13 | 6 (2/1/3) · 3+3 | 2 | Xelse T2 |
| 2.11 | `magasabb-gyokos` | 20.1 | 10 | 20 = 20 + 0 + 0 + 0 | 6 (4+2+0) | 1 / 1 (1) | 3 (3/0/0) | 13 / 8 | 6 (2/1/3) · 3+3 | 2 | Xelse |
| 2.12 | `exp-log-egyenletek` | 26.1 | 10 | 39 = 28 + 8 + 3 + 0 | 8 (3+2+3) | 4 / 6 (0) | 4 (4/0/0) | 11 / 7 | 6 (2/1/3) · 3+3 | 0 | V2 |
| 2.13 | `trig-egyenletek` | 22.2 | 10 | 24 = 16 + 3 + 2 + 3 | 5 (3+2+0) | 3 / 3 (1) | 4 (4/0/0) | 19 / 16 | 4 (1/2/1) · 3+1 | 4 |  |
| 2.14 | `egyenlotlensegek` | 26.5 | 11 | 34 = 24 + 7 + 3 + 0 | 7 (4+2+1) | 4 / 7 (3) | 4 (3/1/0) | 9 / 7 | 6 (1/1/4) · 3+3 | 0 | T1 |
| 2.15 | `kozepertekek` | 23 | 10 | 27 = 16 + 8 + 3 + 0 | 5 (3+2+0) | 4 / 7 (0) | 4 (4/0/0) | 10 / 2 | 4 (1/2/1) · 3+1 | 0 |  |
| 3.1 | `fuggveny-fogalom` | 25 | 10 | 23 = 16 + 5 + 2 + 0 | 5 (3+2+0) | 3 / 3 (0) | 5 (5/0/0) | 10 / 6 | 4 (1/1/2) · 3+1 | 2 |  |
| 3.2 | `alapfuggvenyek` | 26.4 | 11 | 28 = 16 + 7 + 3 + 2 | 5 (3+2+0) | 4 / 4 (1) | 5 (5/0/0) | 11 / 9 | 4 (1/1/2) · 3+1 | 0 | Össz≤1 T1 |
| 3.3 | `transzformaciok` | 21.5 | 11 | 19 = 16 + 2 + 0 + 1 | 5 (3+2+0) | 1 / 1 (1) | 4 (3/1/0) | 1 / 1 | 4 (2/1/1) · 3+1 | 1 | Xelse T1 |
| 3.4 | `fuggveny-jellemzes` | 24.7 | 10 | 24 = 20 + 3 + 1 + 0 | 6 (3+2+1) | 2 / 2 (0) | 4 (4/0/0) | 9 / 5 | 4 (1/1/2) · 3+1 | 1 | V2 |
| 3.5 | `sorozatok` | 26.5 | 10 | 27 = 16 + 8 + 3 + 0 | 5 (3+2+0) | 4 / 4 (0) | 4 (4/0/0) | 9 / 4 | 4 (1/1/2) · 3+1 | 1 | V2 |
| 3.6 | `szamtani-mertani` | 26.2 | 11 | 27 = 20 + 4 + 3 + 0 | 6 (3+2+1) | 4 / 6 (0) | 5 (5/0/0) | 15 / 7 | 5 (2/1/2) · 3+2 | 3 | T1 |
| 3.7 | `vegtelen-sor` | 17.3 | 10 | 16 = 16 + 0 + 0 + 0 | 5 (3+2+0) | 0 / 0 (0) | 2 (2/0/0) | 3 / 1 | 4 (1/1/2) · 3+1 | 0 | Össz≤1 Q1 X0 |
| 3.8 | `penzugy` | 21.2 | 10 | 24 = 24 + 0 + 0 + 0 | 7 (3+2+2) | 0 / 0 (0) | 3 (3/0/0) | 7 / 4 | 4 (2/1/1) · 3+1 | 0 | Q1 X0 |
| 3.9 | `hatarertek` | 21.7 | 10 | 23 = 16 + 6 + 1 + 0 | 5 (3+2+0) | 2 / 2 (2) | 3 (3/0/0) | 6 / 5 | 4 (1/2/1) · 3+1 | 0 | Q1 Xelse |
| 3.10 | `derivalt` | 23.7 | 10 | 25 = 16 + 7 + 2 + 0 | 5 (3+2+0) | 3 / 3 (3) | 5 (5/0/0) | 9 / 5 | 4 (1/2/1) · 3+1 | 1 | Össz≤1 Xelse |
| 3.11 | `fuggvenyvizsgalat` | 26.5 | 11 | 33 = 24 + 6 + 3 + 0 | 7 (3+2+2) | 4 / 8 (0) | 3 (3/0/0) | 10 / 5 | 4 (1/1/2) · 3+1 | 2 | T1 |
| 3.12 | `integral` | 24.6 | 10 | 26 = 16 + 7 + 3 + 0 | 5 (3+2+0) | 4 / 6 (0) | 4 (4/0/0) | 8 / 2 | 4 (1/2/1) · 3+1 | 0 |  |
| 4.1 | `terelemek` | 22.1 | 10 | 20 = 16 + 1 + 1 + 2 | 5 (3+2+0) | 2 / 2 (0) | 4 (4/0/0) | 3 / 1 | 5 (2/1/2) · 3+2 | 0 |  |
| 4.2 | `ponthalmazok` | 20.4 | 10 | 19 = 16 + 2 + 1 + 0 | 5 (3+2+0) | 2 / 2 (2) | 3 (3/0/0) | 1 / 0 | 4 (2/1/1) · 3+1 | 0 | Q1 Xelse |
| 4.3 | `egybevagosag` | 20 | 10 | 18 = 16 + 0 + 0 + 2 | 5 (3+2+0) | 0 / 0 (0) | 4 (2/2/0) | 0 / 0 | 4 (2/1/1) · 3+1 | 0 | X0 |
| 4.4 | `hasonlosag` | 20.7 | 10 | 17 = 16 + 1 + 0 + 0 | 5 (3+2+0) | 1 / 1 (0) | 5 (5/0/0) | 3 / 3 | 5 (2/1/2) · 3+2 | 0 | Q1 |
| 4.5 | `haromszogek` | 26 | 11 | 28 = 16 + 8 + 3 + 1 | 5 (3+2+0) | 4 / 7 (3) | 5 (4/1/0) | 7 / 5 | 4 (2/1/1) · 3+1 | 0 | T1 |
| 4.6 | `negyszog-sokszog` | 23.6 | 10 | 25 = 16 + 6 + 3 + 0 | 5 (3+2+0) | 4 / 4 (2) | 4 (4/0/0) | 4 / 4 | 4 (2/1/1) · 3+1 | 0 | M<60 |
| 4.7 | `kor-geometria` | 25.4 | 10 | 25 = 16 + 6 + 3 + 0 | 5 (3+2+0) | 4 / 4 (3) | 5 (5/0/0) | 8 / 2 | 5 (2/1/2) · 3+2 | 0 |  |
| 4.8 | `vektorok` | 21.3 | 10 | 18 = 16 + 1 + 0 + 1 | 5 (3+2+0) | 1 / 1 (1) | 5 (5/0/0) | 9 / 8 | 4 (1/1/2) · 3+1 | 0 | M<60 Xelse |
| 4.9 | `szogfuggvenyek` | 24.5 | 11 | 21 = 16 + 3 + 2 + 0 | 5 (3+2+0) | 3 / 3 (3) | 5 (5/0/0) | 5 / 4 | 4 (1/1/2) · 3+1 | 1 | Xelse T2 |
| 4.10 | `sin-cos-tetel` | 23.3 | 11 | 27 = 16 + 8 + 3 + 0 | 5 (3+2+0) | 4 / 6 (0) | 3 (2/1/0) | 11 / 7 | 4 (1/1/2) · 3+1 | 1 | Q1 T1 |
| 4.11 | `koord-pont-egyenes` | 25.7 | 11 | 25 = 20 + 3 + 2 + 0 | 6 (4+2+0) | 3 / 3 (1) | 5 (5/0/0) | 10 / 4 | 4 (1/1/2) · 3+1 | 5 | Q1 T2 |
| 4.12 | `koord-kor-parabola` | 23.3 | 10 | 25 = 20 + 3 + 2 + 0 | 6 (3+2+1) | 3 / 3 (0) | 4 (4/0/0) | 7 / 6 | 5 (1/1/3) · 3+2 | 2 | Q1 |
| 4.13 | `terulet` | 22.7 | 10 | 27 = 16 + 8 + 3 + 0 | 5 (3+2+0) | 4 / 9 (1) | 5 (5/0/0) | 5 / 3 | 4 (2/1/1) · 3+1 | 1 | Össz≤1 Q1 |
| 4.14 | `terfogat` | 24.3 | 10 | 28 = 20 + 5 + 3 + 0 | 6 (3+2+1) | 4 / 4 (0) | 5 (5/0/0) | 11 / 4 | 5 (2/1/2) · 3+2 | 0 | Q1 |
| 5.1 | `stat-abrazolas` | 28 | 10 | 35 = 32 + 2 + 1 + 0 | 9 (3+2+4) | 2 / 2 (0) | 4 (4/0/0) | 1 / 1 | 4 (2/1/1) · 3+1 | 0 | Q1 V2 |
| 5.2 | `stat-mutatok` | 34.4 | 11 | 52 = 40 + 9 + 3 + 0 | 11 (3+2+6) | 4 / 6 (1) | 4 (3/1/0) | 4 / 3 | 4 (2/1/1) · 3+1 | 0 | T1 V2 |
| 5.3 | `valoszinuseg` | 37.9 | 11 | 53 = 44 + 6 + 3 + 0 | 12 (4+2+6) | 4 / 13 (1) | 6 (6/0/0) | 16 / 8 | 6 (3/1/2) · 3+3 | 2 | T2 V3 |
| 5.4 | `eloszlasok` | 31.6 | 11 | 44 = 36 + 5 + 3 + 0 | 10 (3+2+5) | 4 / 6 (0) | 3 (3/0/0) | 10 / 3 | 4 (1/1/2) · 3+1 | 0 | Össz≤1 T1 V2 |
| | **Total** | 24.6 avg | 10.3 avg | 1420 = 1052 + 244 + 103 + 21 | 315 | 150 / 233 | 224 (205/18/1) | 407 / 237 | 233 · 156+77 | 36 | |

---

## 7. Recommendation

### 7.1 Section outline for a matek lesson (max 6, unnumbered)

1. **Lényeg**
   - `LENYEG` as the lead sentence.
   - 3–5 points written from `aims`, merged with `blurb` and with the non-formula `summary` points.
   - „Az érettségin így kérdezik:” from `learn.exam`, plus the stat counted on **main-tag** tasks only.
   - One line „Előtte:” with `PREREQ`/`PREREQ_SOFT` links.
   - One line of OH requirement numbers, linking to Kézikönyv › Követelmények.
   - Dropped: `goal` prose, the Összefoglalás section, „Tudom már: ugrás az önellenőrzésre →”.
2. **Tananyag**
   1. *Fogalmak és képletek.* `plain` as the opening paragraph. Then each `concept` with its `CONCEPT_PLUS` box. Each card's formula appears **once**, under its home concept (`lxCardHome` + `CARD_HOME`), with:
      - a stable anchor `kf-<lesson>-<cardIndex>`;
      - `FORMULA_NOTES` `n[0]` (Jelölések) and `n[1]` (Példa). Drop `n[1]` when it duplicates a worked example (36 cases) and link to that example instead;
      - the `MEMO` tag.

      Unique `notation` rows fold into `n[0]`. The 18 standalone cards stay in „További képletek”.
   2. *Szemléltetés:* `VISUALS` + `TRY`.
   3. *Mikor melyik módszer:* `choose` + `notWhen` + `MTABLES`. Where a table row and a `choose` row say the same thing, keep one. Delete `sumTable`, or merge its unique rows into `choose`.
3. **Így csináld**
   - `x.steps` with `check` as the last step; `method` is dropped.
   - At most 3 `examples`: the ones that best cover the `choose` rows most often examined.
   - Each `mistakes` item (with `mistakeWhy`) becomes an inline „Figyelj” note at the step where the mistake happens.
   - The other 1–3 examples per lesson (77 in total) are appended to `practice`, with their steps as hints and solution, or cut. Either way, log them in `facts-matek.md`.
4. **Ellenőrizd magad**
   - Recall first: `selfcheck` (keys unchanged), then „Képletek fejből”, which replaces Képletkártyák and the Összefoglalás index. The prompt is the card title; revealing it shows the formula and a link to `#kf-…`. No second copy of the notes.
   - Then `practice` by level, with one help-ladder explanation for the whole section (§7.2).
5. **Érettségi feladatok**
   - Only tasks where `tags[0] === lesson`.
   - Secondary-tag tasks become one link: „Ahol ez is kell: N feladat” → `#/gyakorlas` filter.
   - „Ismétlés PDF ebből a leckéből”.
   - The OH source line and the zoom hint appear once, at the top of the section.
   - Dropped in the 5 `X0` lessons.
6. **Kapcsolódik:** `links` + `CONCEPT_PLUS.ref`, as one line of links.

### 7.2 The help ladder as one control

- **Remove the per-problem lead.** Call `ERS.ladder.html` with `lead: ""` (or a new `compact: true`) in `problemHTML` (`63-app.js:453`) and `xLadderHTML` (`1641`). Explain the sequence once, at the top of Ellenőrizd magad, or rely on the existing self-explaining button labels („Mutasd a feladatértelmezést”, „Kérek egy támpontot”, „Mutasd a teljes megoldást”).
- **Render only opened rungs** (`shared/ers-core.js:597-601`), so the „– még zárva” headings disappear.
- **Insert the gate note into the DOM only when a gated click happens** (`ers-core.js:609`), instead of keeping it hidden in every ladder.
- **Show „(csak neked, nem mentjük)” once per section.**
- **Expected effect:** all 1,399 UI repeats go, leaving 21 content repeats, which the content agent removes.
- **Storage is unaffected:** keep `erettsegi:ladder` ids `matek:<lesson>:<i>` and `matek:x:<part>`.

### 7.3 The Képlettár links to the one teaching place

- In `pageFormulas` (`63-app.js:1239`) and search (`1275`), link each card to `#/tananyag/<id>/tananyag#kf-<id>-<i>`, resolved with `lxCardHome`. The resolution is already computed in `lxFormulaIndex` (`855`), which returns `fo-<id>-<j>` or `fk-<id>-<i>`.
- Label the link „Itt tanulod: <lecke szám> <cím>”.
- The −2 card (`kombinatorika:5`) links to the card that replaces it.
- The Képlettár remains a reference list outside the lesson; inside the lesson the formula exists once.
- Card order stays fixed, because `FORMULA_NOTES`, `MEMO`, `CARD_HOME`, `emm.ftab` and `emm.cards` are keyed by `lesson:cardIndex`.
- Either restore the function-table tick-box (`data-ftab`), or remove the stale promise at `721`.

### 7.4 Migration checklist for the Matek UI agent

- `emm.steps`: completing the new sections writes the 7 legacy step keys:
  - Lényeg → `attekintes`;
  - Tananyag → `fogalmak`;
  - Így csináld → `modszer`, `peldak`, `hibak`;
  - Ellenőrizd magad → `osszegzes`;
  - Érettségi feladatok or practice done → `gyakorlas`.
- `emm.ch` and `emm.laststep`: write an explicit old → new id table (old ids are listed in §1.1).
- `DEFAULT_DIAG` and the 609 `diag` options in the data (`fogalmak` 136, `modszer` 168, `peldak` 100, `hibak` 205): remap from step keys to the new sections. `hibak` → Így csináld.
- Redirect table: `#/lecke/<id>[/<chapter|step|alias>]` → `#/tananyag/<id>[/<section>]`, including the static pages' `#/lecke/<id>` links.
- `practice`: order is append-only.

---

## Not checked

- Whether every formula and definition is mathematically correct (fact checking is Phase 5), and requirement coverage (owned by the Requirements: matek agent).
- `33-oral.js` szóbeli content, exam solutions (`48-53`) and the próbaérettségi.
- Which 3 examples per lesson are pedagogically best: §7.1 gives the rule, not the per-lesson choice.
- The screen-reader effect of removing the ladder's „még zárva” headings.
- Whether the test suite (`check-learn.mjs`, `check-interactive.mjs`, `smoke.mjs`) asserts the current matek section structure.

Scratch scripts (for reproduction): `/tmp/claude-0/s/505900632984/scratchpad/p1/matek/` (`full.js` loader, `dom.mjs`/`dom2.mjs` Playwright extraction, `formulas.js`, `domf.js`, `expairs.js`, `table.js`).
