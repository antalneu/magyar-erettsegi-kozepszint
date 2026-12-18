# Audit: töri lesson and oral-topic content

Phase 1, row „Content: töri” of `REDESIGN-PROMPT.md` §9. Read-only audit of `tori-erettsegi@0c3a8d9` (the baseline build). Sources read: the 44 lessons in `src/data/leckek-*.json` (assembled as the build does: `tematika.json` metadata + `miniquiz/<id>.json` + `abrak/<id>.json`), `idovonal.json`, `fogalomtar.json`, `szemelyek.json`, `terkepek.json`, `szobeli.json`, `tematika.json`, the lesson and tétel renderers in `src/app.js`, `build/reports/clutter.json`, the built site in `build/combined/tori/` (Playwright, 390 and 1280 px, `erettsegi:chapters = all`), and, read-only, `git show 877d358` (the commit that added the teacher-slide content). All counts below were produced by scripts over the data; the method is in Appendix C. Hungarian text is quoted exactly.

## 0. The findings that matter most

1. **The same date is taught up to 26 times in one lesson.** 201 of the 208 „Ezt kell tudni” dates are copies of an Idővonal row in the same lesson, and 461 of the 585 Idővonal rows reappear elsewhere in the rendered lesson. In the 30 lessons that have day-level dates, 196 of 329 such dates appear in two or more sections. Worst case: „1956. november 4.” appears 26 times in 16 sections of `hideghaboru-1956`. `audit-clutter` sees only 56 of these repeats, because it matches identical text only.
2. **Facts are repeated across sections in reworded form, not only as dates.** The fuzzy pass finds 1,094 near-duplicate sentence pairs across the 44 lessons, a median of 22 per lesson. The biggest overlaps are between „Ezt kell tudni” and Idővonal (100 pairs), „Ezt kell tudni” and Szereplők és fogalmak (91), and the per-section „Ellenőrizd magad” quizzes and Gyakori hibák (87). In „A szabadságharc”, the Függetlenségi nyilatkozat (1849. április 14., Debrecen, trónfosztás) is stated in 10 sections.
3. **The `tanari-ppt` source entries cannot be used as a checklist.** All 43 entries have the identical, truncated `allitas` „A tanár órai vázlatai (a pirossal kiemelt részek): ” with nothing after the colon. I rebuilt the teacher-derived content from commit `877d358`: 329 items (194 points, 69 terms, 25 people, 41 dates). Of the 194 points, **192 sit inside closed „Bővebben” folds** today. The 42 „Tanári tipp” boxes are visible. Appendix A is the item-by-item checklist.
4. **A lesson defines its terms twice, with different wording.** Every lesson term or person that also exists in the global lists is worded differently: 0 of the 393 matching terms and 0 of the 228 matching people are identical. `glossify()` puts the *global* definition as a popup into every section except Szereplők és fogalmak, so a student meets both definitions on one page. Three of them use a different sense, for example „népköztársaság” (1918 vs 1949).
5. **A tétel has four parallel outlines and then repeats itself.** Each tétel carries `szempontok` (4), `vazlat` (11–13), `idobeosztas` (7–8) and `kidolgozas` headings (6–7): four outlines of the same answer. 57 % of outline sentences reappear in the model answer, and 64 % of the cause-and-effect bubbles repeat the outline or answer. M11 is 15,866 px at 390 px (18.8 screens), and its outline starts only after 1,164 px of chrome.

## 1. Field → section map (lesson view, `src/app.js`)

The lesson is built by `lxChaptersT()` (app.js:554–572) and `lxBodyT()` (691–723), with the header in `viewLesson()` (735–741) and the per-step quizzes injected at 754–758. Current chapter order (all 44 lessons; `kozepkor-epiteszeti-stilusok` has no „Ábrákon”): attekintes, idovonal, okok, abrak, terkep, osszefuggesek, fogalmak, modszer, peldak, hibak, felidezes, onellenorzes. That is 12 numbered sections plus 6 „Ellenőrizd magad” blocks, verified in the browser on all 44 lessons.

| Field | Renders today as (app.js) | Target in §5.3 (töri shape) | Note |
|---|---|---|---|
| `bevezeto.lenyeg` | header standfirst (738) | **Lényeg**, opening line | keep; it repeats key dates (e.g. „1849 augusztusában”), so strip day dates |
| `bevezeto.szoveg` | not rendered (fallback only if `jellemzes` is empty, 637; comment 621) | drop | dead data; same content as `jellemzes` |
| `bevezeto.evszamok` | A lényeg › „Ezt kell tudni” › Évszámok (628–629) | **drop**; mark these rows `kulcs` in Idővonal | 201/208 duplicate an Idővonal date; only 109/208 coincide with an `idovonal.json` `kulcs:true` entry, so the two „key” notions need to be unified |
| `bevezeto.szemelyek`, `bevezeto.fogalmak` | „Ezt kell tudni” › links to `#/tananyag/<id>/fogalmak#sz-<i>` / `#fo-<i>` (626, 630–631) | drop; they already drive the „kulcs” ordering in Szereplők és fogalmak (`keyFirst`, 618, 704–706) | all 418 resolve to a lesson entry, so no third wording is shown, but the names appear twice |
| `bevezeto.helyszinek` | „Ezt kell tudni” › Helyszínek line (632) | **Térkép** sub-section | |
| `attekintes.cel` | not rendered anywhere | drop (or fold into the Lényeg opening line) | dead data |
| `attekintes.erettsegi` | A lényeg › „Így kérdezik az érettségin” (640) | **Lényeg** › one line „Az érettségin így kérdezik”; the task citations go to **Érettségi feladatok** | 44/44 cite official tasks (129 citations) that section 5 lists anyway |
| `attekintes.elofeltetelek` | closed fold „Előzmények és a kerettanterv követelményei” (633–635, 642) | **Lényeg**, one line of links | |
| kerettanterv lexika (`tematika.json` via `lessonLexika`, 807–817) | same closed fold, chips | drop from the lesson; it belongs to the coverage matrix | about 37 chips per lesson (1,626 total), restating dates, names and terms a third time |
| `jellemzes` | A lényeg, main text with `==key sentence==` marks (637) | **Tananyag** › narrative | 29 lessons have 3–7 paragraphs (SCHEMA asks for 1–2); later paragraphs restate earlier facts |
| `reszletek` with `tipus:"tipp"` | A lényeg › `aside.ln-tipp`, always visible (624, 638) | **Lényeg**, visible note under „Az érettségin így kérdezik” | 42 boxes; must stay visible (§6.2) |
| `reszletek` (other groups) | A lényeg › 108 closed `details.ers-more` „Bővebben” folds (641; `ERS.more`, ers-core.js:471) | **Tananyag** › one „Bővebben” fold at the end, Sárgakönyv depth only | holds 192 of the 194 teacher-slide points, which must move out (§4) |
| `evszamok` | Idővonal: era strip, proportional axis and list (`lxTimeline` 605–613, `lxEraT` 596–600) | **Tananyag** › Idővonal, the only place for dates | 12 duplicate `ev` rows; 25 rows owned by another lesson (§7) |
| `miert`, `kovetkezmenyek` | Okok és következmények, `lxCause` figure (680–690) | **Tananyag** › Okok és következmények | keep the figure; take the dates out of the sentences |
| `abrak` (lepes 1) | „Ábrákon” section (`abrakHTML(l,0)`, 697) | **Tananyag**, each figure next to the paragraph it explains | 87 figures: 50 at step 1, 37 appended to later steps (755) |
| `abrak` (lepes > 1) | appended at the end of Módszer, Gyakori hibák or Felidézés (755) | same as above | |
| `terkepek.json` (via `lessonMaps`, 553), `atlasz` | Térképen / Az atlaszban (698–701) | **Tananyag** › Térkép | 23 lessons have a drawn map; all 44 have atlas pages |
| `osszefuggesek.magyar/.egyetemes` | „Magyar és egyetemes összefüggések” (702) | **Kapcsolódik**: one line of links | prose about other lessons, average 872 characters |
| `szemelyek`, `fogalmak` | Szereplők és fogalmak (703–707); the largest section (6.79 phone screens in „A szabadságharc”) | **Tananyag** › Szereplők és fogalmak, each once | see §3 for the overlap with the global lists |
| `modszer` | Módszer (708–711) + link to the `gyakorlas.json` module | **Így csináld** | lesson-specific (6–12 % Jaccard between lessons of one type), so keep |
| `peldak` | Kidolgozott példák (712; `stepPeldak` 1399–1402) | **Így csináld**, worked examples (2 per lesson) | |
| `hibak` | Gyakori hibák (713; `stepHibak` 1403–1405) | **Így csináld**, woven into the examples | 284 items; 87 near-duplicate pairs with the quizzes |
| `osszefoglalas` | **not rendered**: `case 'osszefoglalas'` exists (714) but no chapter is created (568); used only by search (2994) and lexika matching (809) | source for the 3–5 **Lényeg** points, then drop | 358 points; the old `/osszefoglalas` URL redirects to Felidézés (792) |
| `onellenorzes.gyors` | Felidézés flip cards (715–719) | **Ellenőrizd magad**, first (recall) | 275 cards; key `tortkozep.v1.quick["<lid>#gN"]` |
| `miniquiz` (`miniquiz/<id>.json`) | 6 „Ellenőrizd magad” blocks, one after the last chapter of each step (`QUIZ` 349–350, rendered 756–757) | **Ellenőrizd magad**, second | 424 items; key `quiz["<lid>#qN"]`; the step-0 quiz renders after „Összefüggések”, far from the dates it tests |
| `onellenorzes.feladatok` | Önellenőrzés › Saját feladatok (`stepFeladatok` 1406–1417) | **Ellenőrizd magad**, last | 140 tasks; key `tasks["<lid>#fN"]`; order is fixed (§2.1) |
| official tasks (`tasksForLesson`) | header button (740), map entry (747), Önellenőrzés list (1418–1419), end button (765) | **Érettségi feladatok** | listed four times today |
| `forrasok`, `ellenorizetlen` | not rendered | stay in the data; `ellenorizetlen` feeds the facts log | |

**Saved progress that depends on section ids** (all under `tortkozep.v1.`; validation at app.js:150):

- `lessons[<lid>].ch`: the list of chapter ids seen. Today's values are `attekintes, idovonal, okok, abrak, terkep, osszefuggesek, fogalmak, modszer, peldak, hibak, felidezes, onellenorzes`, plus the legacy `korszak, reszletek → attekintes` and `szereplok → fogalmak` (`LX_ALIAS`, 574; `lxSeen`, 575). Every one of these needs an entry in the new alias table.
- `lessons[<lid>].steps`: integers 0–6. „Done” means `steps.length >= 7` (243). Progress is `steps/7` (245, 361, 2875–2893), and minutes left come from `stepMinutes` per step (354–359). A step is ticked when the *last* chapter of that step is seen (783–790), and „Lecke kész” writes `[0..6]` (769). With 6 sections the 7-step model breaks, so either keep a hidden 7-step mapping (proposal in §8) or migrate `steps` to the new section set while treating `[0..6]` as done.
- `STEP_SLUGS` (63) builds hrefs from step numbers in the daily plan (399), „Folytasd” (455) and the Haladás weak list (2859, via `miniquiz.lepes`). It still contains `osszefoglalas`.
- `quick`, `tasks` and `quiz` use stable per-item ids (`#gN`, `#fN`, `#qN`, plus the old `lid:index` migration at 205–216). They survive a merge as long as the ids are kept. The weakness map reads `quiz` (2701).
- Deep links: `#/tananyag/<lid>/<chapter>` (the smoke test walks `/attekintes`, `/fogalmak`, `/felidezes`, `/korszak`, `/szereplok#sz-0`). The anchors `#sz-<i>` and `#fo-<i>` are *list indices* (626, 704–706) and break when the lists are de-duplicated or reordered, so keep index aliases or move to name slugs. `data-scroll="erettsegi-feladatok"` is used at 740, 747 and 1418.
- Side note: search sends every `idovonal.json` event to `#/tananyag/<lecke>/fogalmak` (2997), not to Idővonal.

## 2. Date duplication

**Method.** Day-level dates („1849. április 14.”, also „április 14-én”, with the year taken from context) were extracted from every rendered unit: one unit per sentence-list item, figure, quiz item or task. For year-level rows, the exact `ev` string of each Idővonal row was searched in every other rendered section. Month-only phrases („1849 augusztusában”) and the text inside map SVGs are not counted, so the numbers are a floor.

**Totals.**
- „Ezt kell tudni” (`bevezeto.evszamok`): 201 of 208 dates are verbatim Idővonal dates of the same lesson. The 7 that are not: `kozepkor-aranybulla-tatarjaras` „1235–1270”, „1241. április 11.”; `koraujkor-reformacio-katolikus-megujulas` „1545–1563”; `koraujkor-mohacs-harom-reszre-szakadas` „1526. augusztus 29.”; `vilaghaboruk-holokauszt` „1938–1941”; `hideghaboru-rakosi-diktatura` „1945. november 4.”; `jelenkor-hataron-tuli-magyarok-nemzetisegek` „1946”. Moving these into Idővonal is part of the fix.
- Idővonal: the date of 461 of the 585 rows appears at least once more outside Idővonal.
- Where the repeats land: Szereplők és fogalmak 277, „Ezt kell tudni” 223, Okok és következmények 200, Önellenőrzés 189, the narrative 149, the step-0 quiz 146, „Bővebben” 117, Gyakori hibák 112, Felidézés 111, Kidolgozott példák 102, Ábrákon 94 and Térképen 86 (counts of Idővonal rows recurring in that section).
- Day-level: 30 lessons have them. 196 of their 329 distinct dates appear in at least two sections.
- `audit-clutter` reports 56 repeated units for all of töri (dupTop is almost always an „Ezt kell tudni” row that is worded exactly like its Idővonal row), so it misses most of this.

**The brief's example, „A szabadságharc” (`ujkor-szabadsagharc`)**, as rendered units and sections:
- „1848. szeptember 29.”: 12× in 10 sections (narrative, „Ezt kell tudni”, Idővonal, Ábrákon, Térképen, Szereplők és fogalmak, Kidolgozott példák, Ellenőrizd magad, Felidézés ×2, Önellenőrzés ×2)
- „1849. április 14.”: 22× in 14 sections (incl. „Ezt kell tudni” ×2, Szereplők és fogalmak ×3, Gyakori hibák ×2, Önellenőrzés ×3)
- „1849. május 21.”: 9× in 8 sections
- „1849. augusztus 13.”: 15× in 11 sections
- „1849. október 6.”: 14× in 13 sections

**Worst cases elsewhere.**
- `hideghaboru-1956` „1956. november 4.”: 26× in 16 sections; „1956. október 23.”: 20× in 17 sections; „1956. november 1.”: 19× in 12 sections.
- `ujkor-1848-forradalom-aprilisi-torvenyek` „1848. március 15.”: 19× in 13 sections.
- `vilaghaboruk-forradalmak-1918-1920` „1919. március 21.”: 16× in 12 sections.
- `hideghaboru-ketpolusu-vilag-felbomlasa` „1989. november 9.”: 15× in 13 sections.
- Year-level: `koraujkor-mohacs-harom-reszre-szakadas` „1526” in 15 sections, `kozepkor-hunyadiak-torokellenes-harcok` „1456” in 15 sections, `okor-athen-demokracia` „Kr. e. 508” in 11 sections.

**Duplicate rows inside `evszamok`** (12 rows in 11 lessons):
- The same event twice:
  - `ujkor-dualizmus-gazdasag-tarsadalom` „1868” („A népiskolai törvény; a nemzetiségi törvény; a horvát–magyar kiegyezés” / „Nemzetiségi törvény (Eötvös), népiskolai törvény, horvát–magyar kiegyezés”) and „1873” („Budapest egyesítése (Pest, Buda, Óbuda)” / „Buda, Pest és Óbuda egyesítése: Budapest”).
  - `ujkor-szabadsagharc` „1849. január 5.” ×2: Pest's occupation is stated in both rows, the second as „(az osztrák hadsereg bevonulása Pestre január 4–5.)”.
- Different events on the same date or year, which should be merged into one row: `koraujkor-felfedezesek-korai-kapitalizmus` 1492, `koraujkor-maria-terezia-ii-jozsef` 1784, `vilaghaboruk-forradalmak-1918-1920` „1918. november 13.”, `vilaghaboruk-totalis-diktaturak` 1933, `vilaghaboruk-konszolidacio-kulturpolitika` 1921, `hideghaboru-ketpolusu-vilag` 1948 and 1955, `hideghaboru-rakosi-diktatura` 1947, `hideghaboru-1956` „1956. október 30.”.

**Facts repeated in other words.** The near-duplicate pass (Appendix C) finds 1,094 sentence pairs across lessons; per-lesson counts are in the §7 table. The largest section pairs:

| Section pair | Pairs |
|---|---|
| „Ezt kell tudni” ↔ Idővonal | 100 |
| „Ezt kell tudni” ↔ Szereplők és fogalmak | 91 |
| Ellenőrizd magad ↔ Gyakori hibák | 87 |
| Felidézés ↔ Szereplők és fogalmak | 42 |
| Ellenőrizd magad ↔ Szereplők és fogalmak | 41 |
| Ellenőrizd magad ↔ Felidézés | 31 |
| Idővonal ↔ Szereplők és fogalmak | 31 |
| Okok és következmények ↔ Önellenőrzés | 29 |

An example that the pass misses because the wording differs: in „A szabadságharc” the 200,000 recruits appear 4 times:
- `jellemzes` ¶3: „A július 5-én összeült első népképviseleti országgyűlés megszavazta az újoncok toborzását.”
- „Bővebben” › „A belső feszültségek”, Sárgakönyv point: „**1848 júliusában** az országgyűlés Kossuth kérésére **200 ezer fős** honvédsereg felállítását szavazta meg.”
- the same group, teacher point: „1848 júliusában Pesten összeült az első népképviseleti országgyűlés, és Kossuth javaslatára megszavazta 200 ezer újonc kiállítását (július 11.).”
- Idővonal: „1848. július 11. – Az országgyűlés megszavazza a 200 ezer újoncot”.

**Per lesson.** The „most-repeated date” column counts all rendered occurrences, Idővonal included.

| Lesson | Idővonal rows | „Ezt kell tudni” dates (all also in Idővonal) | Idővonal rows whose date recurs elsewhere | Day-level dates in ≥ 2 sections / all | Most-repeated date | Duplicate `ev` inside `evszamok` |
|---|---|---|---|---|---|---|
| `okor-athen-demokracia` | 9 | 4/4 | 7/9 | 0/0 | Kr. e. 508 (11× in 11 sections) | – |
| `okor-gorog-romai-epiteszet` | 13 | 4/4 | 7/13 | 0/0 | Kr. u. 80 (4× in 4 sections) | – |
| `okor-zsido-vallas-keresztenyseg` | 9 | 5/5 | 7/9 | 0/0 | 313 (14× in 13 sections) | – |
| `kozepkor-iszlam-arab-hoditas` | 9 | 4/4 | 8/9 | 0/0 | 732 (18× in 16 sections) | – |
| `kozepkor-uradalom-es-varos` | 6 | 3/3 | 5/6 | 0/0 | 1351 (9× in 7 sections) | – |
| `kozepkor-egyhaz-szerzetesseg` | 11 | 5/5 | 10/11 | 0/0 | 1054 (12× in 11 sections) | – |
| `kozepkor-epiteszeti-stilusok` | 10 | 4/4 | 7/10 | 0/0 | 1140–1144 (6× in 6 sections) | – |
| `kozepkor-honfoglalas-kalandozasok` | 9 | 5/5 | 9/9 | 1/2 | 907. július 4. (3× in 3 sections) | – |
| `kozepkor-allamalapitas` | 9 | 4/4 | 8/9 | 1/3 | 1001. január 1. (4× in 4 sections) | – |
| `kozepkor-aranybulla-tatarjaras` | 11 | 2/4 (not in Idővonal: 1235–1270, 1241. április 11.) | 10/11 | 1/1 | 1241. április 11. (8× in 8 sections) | – |
| `kozepkor-anjou-karoly` | 12 | 5/5 | 10/12 | 0/0 | 1301 (12× in 10 sections) | – |
| `kozepkor-hunyadiak-torokellenes-harcok` | 20 | 5/5 | 19/20 | 3/10 | 1458. január 24. (3× in 3 sections) | – |
| `koraujkor-felfedezesek-korai-kapitalizmus` | 10 | 4/4 | 9/10 | 0/0 | 1492 (16× in 13 sections) | 1492 ×2 |
| `koraujkor-reformacio-katolikus-megujulas` | 14 | 4/5 (not in Idővonal: 1545–1563) | 14/14 | 0/1 | 1572. augusztus 24. (1× in 1 sections) | – |
| `koraujkor-mohacs-harom-reszre-szakadas` | 12 | 4/5 (not in Idővonal: 1526. augusztus 29.) | 12/12 | 1/1 | 1526. augusztus 29. (7× in 7 sections) | – |
| `koraujkor-erdely` | 12 | 5/5 | 12/12 | 0/0 | 1568 (13× in 11 sections) | – |
| `koraujkor-rakoczi-ujranepesules` | 14 | 5/5 | 13/14 | 0/0 | 1711 (18× in 14 sections) | – |
| `koraujkor-alkotmanyos-allamok-felvilagosodas` | 16 | 5/5 | 14/16 | 1/3 | 1789. augusztus 26. (5× in 5 sections) | – |
| `koraujkor-maria-terezia-ii-jozsef` | 12 | 5/5 | 11/12 | 0/0 | 1767 (16× in 11 sections) | 1784 ×2 |
| `ujkor-uj-eszmek` | 8 | 4/4 | 6/8 | 3/3 | 1848. március 15. (4× in 3 sections) | – |
| `ujkor-ipari-forradalom` | 13 | 4/4 | 9/13 | 0/0 | 1769 (7× in 6 sections) | – |
| `ujkor-reformkor` | 16 | 5/5 | 14/16 | 0/1 | 1848. március 15. (1× in 1 sections) | – |
| `ujkor-1848-forradalom-aprilisi-torvenyek` | 5 | 3/3 | 5/5 | 6/10 | 1848. március 15. (19× in 13 sections) | – |
| `ujkor-szabadsagharc` | 18 | 5/5 | 13/18 | 16/21 | 1849. április 14. (22× in 14 sections) | 1849. január 5. ×2 |
| `ujkor-polgari-nemzetallam-marxizmus` | 17 | 5/5 | 17/17 | 2/2 | 1871. január 18. (6× in 5 sections) | – |
| `ujkor-kiegyezes-dualista-allam` | 12 | 5/5 | 10/12 | 4/4 | 1867. június 8. (5× in 5 sections) | – |
| `ujkor-dualizmus-gazdasag-tarsadalom` | 13 | 4/4 | 11/13 | 0/0 | 1868 (14× in 10 sections) | 1868 ×2; 1873 ×2 |
| `vilaghaboruk-elso-vilaghaboru` | 20 | 5/5 | 19/20 | 7/7 | 1914. június 28. (6× in 6 sections) | – |
| `vilaghaboruk-forradalmak-1918-1920` | 15 | 5/5 | 7/15 | 13/20 | 1919. március 21. (16× in 12 sections) | 1918. november 13. ×2 |
| `vilaghaboruk-trianon` | 8 | 4/4 | 6/8 | 2/8 | 1920. június 4. (13× in 9 sections) | – |
| `vilaghaboruk-totalis-diktaturak` | 22 | 5/5 | 12/22 | 10/16 | 1933. január 30. (6× in 6 sections) | 1933 ×2 |
| `vilaghaboruk-konszolidacio-kulturpolitika` | 17 | 5/5 | 12/17 | 1/1 | 1938. november 2. (5× in 5 sections) | 1921 ×2 |
| `vilaghaboruk-masodik-vilaghaboru` | 21 | 6/6 | 15/21 | 19/30 | 1939. szeptember 1. (14× in 10 sections) | – |
| `vilaghaboruk-magyarorszag-haboruban` | 16 | 6/6 | 11/16 | 13/22 | 1944. október 15. (16× in 9 sections) | – |
| `vilaghaboruk-holokauszt` | 11 | 4/5 (not in Idővonal: 1938–1941) | 9/11 | 8/18 | 1944. március 19. (9× in 7 sections) | – |
| `hideghaboru-ketpolusu-vilag` | 15 | 6/6 | 11/15 | 5/13 | 1961. augusztus 13. (6× in 6 sections) | 1948 ×2; 1955 ×2 |
| `hideghaboru-rakosi-diktatura` | 14 | 4/5 (not in Idővonal: 1945. november 4.) | 9/14 | 10/14 | 1949. május 15. (4× in 4 sections) | 1947 ×2 |
| `hideghaboru-1956` | 18 | 5/5 | 10/18 | 17/23 | 1956. november 4. (26× in 16 sections) | 1956. október 30. ×2 |
| `hideghaboru-kadar-korszak` | 18 | 5/5 | 13/18 | 5/7 | 1988. május 22. (4× in 4 sections) | – |
| `hideghaboru-ketpolusu-vilag-felbomlasa` | 18 | 5/5 | 11/18 | 17/24 | 1989. november 9. (15× in 13 sections) | – |
| `hideghaboru-rendszervaltoztatas` | 17 | 5/5 | 14/17 | 17/30 | 1989. október 23. (13× in 11 sections) | – |
| `jelenkor-alaptorveny-europai-unio` | 13 | 5/5 | 9/13 | 6/16 | 1950. május 9. (5× in 3 sections) | – |
| `jelenkor-nepesseg-nepmozgasok` | 14 | 5/5 | 9/14 | 5/12 | 2001. szeptember 11. (7× in 5 sections) | – |
| `jelenkor-hataron-tuli-magyarok-nemzetisegek` | 8 | 4/5 (not in Idővonal: 1946) | 7/8 | 2/6 | 1946. február 27. (5× in 4 sections) | – |

## 3. People and terms

| | Lesson entries | Same name in the global list | Identical wording | Not in the global list |
|---|---|---|---|---|
| `szemelyek` → `szemelyek.json` (187) | 402 | 228 | **0** | 174 |
| `fogalmak` → `fogalomtar.json` (420) | 735 | 393 | **0** | 342 |

- **Two definitions on one page.** `glossify()` (app.js:780, 1307–1345) turns up to 30 term mentions per section into buttons that open the `fogalomtar.json` definition. It skips only `#sec-fogalmak`, so the lesson's own definition and the differently worded global one both appear in the same lesson.
- **Different sense, not just different wording.** In these cases the popup contradicts the lesson:
  - `vilaghaboruk-forradalmak-1918-1920` „népköztársaság”: the lesson says „Az 1918. november 16-án kikiáltott magyar állam neve; polgári demokratikus köztársaság, amely 1919. március 21-ig állt fenn.”, the glossary says „A kommunista rendszerek államformája (1949-től Magyarország neve), a tényleges hatalom egy pártnál volt.”
  - `jelenkor-nepesseg-nepmozgasok` „integráció”: „Itt: a bevándorlók beilleszkedése a befogadó társadalomba (nyelv, munka, jogrend elfogadása).” vs „Különböző egységek (államok, csoportok) egyesülése, szoros együttműködése; …”.
  - „kormányzó” in `vilaghaboruk-forradalmak-1918-1920` and `vilaghaboruk-konszolidacio-kulturpolitika` (the Horthy-era office) vs the glossary's general sense with Hunyadi János as its example.
- **Years.** 124 people have an `evek` string that differs from the global one. Almost all are format or granularity differences: „Kr. e. kb. 495–429” vs „Kr. e. 495 k. – Kr. e. 429”; lesson „13. sz.” vs global „1225 k. – 1274”; reign vs lifespan. 15 lesson entries have no year at all, e.g. „19. század” for Móga János, Dembinszki Henrik and Alfred Windisch-Grätz. One is a real conflict: `koraujkor-alkotmanyos-allamok-felvilagosodas` „Maximilien Robespierre” `evek` „1793–1794” (the period of the Terror, shown as if it were his life), vs global „1758–1794”.
- **The same person or term in several lessons.** 57 people appear in more than one lesson: Kossuth Lajos 5×; Eötvös József and Horthy Miklós 4×; Deák Ferenc, Batthyány Lajos, Tisza István, Lenin and I. Károly 3×. 79 terms appear in more than one lesson: „nemzetállam” 4×; „tized”, „kormányzó”, „nemzetiség”, „emancipáció” and „antiszemitizmus” 3×. The lesson texts describe the person's role *in that lesson* (Kossuth: Pesti Hírlap in `ujkor-reformkor`, the Kasszandra-levél in `ujkor-kiegyezes-dualista-allam`), which is the right split: role in the lesson, biography in Személyek. The terms are generic definitions repeated with new wording each time.
- **Global lists that miss the lesson.** For 109 lesson entries the matching global record's `leckek` does not list that lesson (e.g. `kozepkor-egyhaz-szerzetesseg` „tized”, `kozepkor-uradalom-es-varos` „I. (Nagy) Lajos”), so the glossary cannot link back to it.
- **Recommendation for the rewrite.** One canonical definition per term lives in `fogalomtar.json`. The lesson keeps only what is specific to the lesson, or links to the glossary. `glossify` must not open a popup for a term that the lesson itself defines. Homonyms („népköztársaság”, „integráció”, „kormányzó”) get separate glossary entries.

## 4. Teacher emphasis inventory

### 4.1 „Tanári tipp” (42 groups in 42 lessons)

- Every group has `cim` „Tanári tipp: erre figyelj az érettségin” and `tipus:"tipp"`. It renders as a visible `aside.ln-tipp` in A lényeg (app.js:624, 638); I checked 42 of 42 in the browser, none folded.
- No group in `okor-athen-demokracia` and `jelenkor-nepesseg-nepmozgasok`.
- Two lessons have two points (‖ separates them in the table). Several tips reference *other* lessons, e.g. `vilaghaboruk-masodik-vilaghaboru`: „… mert a hidegháborúnál visszaköszönnek (egyetemes és magyar leckében is)”.
- The table also shows, per lesson, the teacher-slide items reconstructed in §4.2 and where they render today.

| Lesson | „Tanári tipp” box (verbatim, rendered visibly in A lényeg › `aside.ln-tipp`) | Slide-derived items (877d358): points / terms / people / dates | Where they are today |
|---|---|---|---|
| `okor-athen-demokracia` | **none** | 2 / 1 / 0 / 0 | A lényeg › Bővebben 2, Szereplők és fogalmak 1 |
| `okor-gorog-romai-epiteszet` | A tanár szerint a görög „kultúrát” (építészetet) önmagában vagy a rómaival összevonva szeretik kérdezni, **képek alapján**. Gyakorold az épületek, oszloprendek felismerését. | 3 / 1 / 0 / 0 | A lényeg › Bővebben 3, Szereplők és fogalmak 1 |
| `okor-zsido-vallas-keresztenyseg` | A tanár szerint a kereszténységnél a **pálfordulás** és **Jézus tanításai** folyamatosan visszatérő elemek. ‖ Jézus életének eseményeit szöveg vagy festmény alapján kell felismerni. | 6 / 3 / 0 / 0 | A lényeg › Bővebben 6, Szereplők és fogalmak 3 |
| `kozepkor-iszlam-arab-hoditas` | A tanár szerint erősen ajánlott tudni az iszlám **öt parancsolatát** (fejből és forrás alapján is), és Mohamed **életállomásait** képekről felismerni. | 1 / 0 / 0 / 0 | A lényeg › Bővebben 1 |
| `kozepkor-uradalom-es-varos` | A tanár szerint erősen ajánlott tudni: az **uradalom részeit** és jellemzőit ábra alapján; a **középkori város felépítését és 7 kiváltságát**; a **céhek** működését (a tanárnál piros betűs!); a **hűbérúr és a vazallus** kapcsolatát. | 3 / 2 / 0 / 0 | A lényeg › Bővebben 3, Szereplők és fogalmak 2 |
| `kozepkor-egyhaz-szerzetesseg` | A tanár szerint erősen ajánlott tudni a **keresztény egyház hierarchiáját** (pápa – érsek – püspök – plébános, mellettük a káptalan). | 1 / 0 / 0 / 0 | A lényeg › Bővebben 1 |
| `kozepkor-epiteszeti-stilusok` | A tanár szerint erősen ajánlott tudni a **3 stílusirányzatot** (román, gótikus, reneszánsz): képekről kell felismerni őket a jellemzőikkel együtt. | 1 / 0 / 0 / 0 | A lényeg › Bővebben 1 |
| `kozepkor-honfoglalas-kalandozasok` | Esszénél a tanár szerint a honfoglalásnál a tér a **Vereckei-hágó** és a Kárpát-medence, az idő **895–896**. | 2 / 0 / 0 / 0 | A lényeg › Bővebben 2 |
| `kozepkor-allamalapitas` | Esszénél a tanár szerint I. Istvánnál a tér lehet **Esztergom**, mint koronázási helyszín és egyházi központ, valamint **két másik egyházmegye** megnevezése (pl. Kalocsa, Veszprém). | 2 / 0 / 1 / 0 | A lényeg › Bővebben 2, Szereplők és fogalmak 1 |
| `kozepkor-aranybulla-tatarjaras` | Esszénél a tanár szerint IV. Bélánál a tér **Muhi**, valamint más helyszínek (pl. a Vereckei-hágó, **Trau**). | 3 / 2 / 0 / 0 | A lényeg › Bővebben 3, Szereplők és fogalmak 2 |
| `kozepkor-anjou-karoly` | Esszénél a tanár szerint I. Károlynál és Mátyásnál a térnél **2 helyszínt** kérnek (a „Magyar Királyság” nem számít). ‖ Erősen ajánlott az **atlasz**: nagy segítség a rövid feladatokban és az esszékben is. | 1 / 1 / 0 / 0 | A lényeg › Bővebben 1, Szereplők és fogalmak 1 |
| `kozepkor-hunyadiak-torokellenes-harcok` | Esszénél Mátyásnál a térnél **2 helyszínt** kérnek (a „Magyar Királyság” nem számít). Használd az atlaszt. | 6 / 1 / 0 / 3 | A lényeg › Bővebben 6, Idővonal 3, Szereplők és fogalmak 1 |
| `koraujkor-felfedezesek-korai-kapitalizmus` | A tanár szerint alaposan tudd a **manufaktúrák jellemzőit**, és ismerd fel őket akkor is, ha a feladat összekeveri őket a céhekkel. ‖ Tudd a középkori **kereskedelmi útvonalak** helyét, és hogy hogyan változtak a földrajzi felfedezések után (atlasz). | 2 / 1 / 0 / 0 | A lényeg › Bővebben 2, Szereplők és fogalmak 1 |
| `koraujkor-reformacio-katolikus-megujulas` | A tanár szerint alaposan tudd a **katolikus megújulás** és a **protestáns vallások** (lutheránus, református, antitrinitárius/unitárius, anglikán) jellemzőit és elterjedésük helyszíneit. ‖ Tudd a **barokk stílus** jellemzőit is (képről felismerés). | 5 / 2 / 2 / 0 | A lényeg › Bővebben 5, Szereplők és fogalmak 4 |
| `koraujkor-mohacs-harom-reszre-szakadas` | A tanár szerint tudd az **1521–1566 közötti háborús időszakot**: a csatákat és várostromokat térképről és forrásból is fel kell ismerni (pl. a várvédő, a résztvevők neve vagy a csata menete alapján). | 3 / 2 / 0 / 0 | A lényeg › Bővebben 3, Szereplők és fogalmak 2 |
| `koraujkor-erdely` | A tanár szerint tudd az **Erdélyi Fejedelemséget etnikailag**: a lakosok helyét, vallását, foglalkozását (volt már esszétéma!). ‖ Tudd a reformáció és az ellenreformáció megjelenését a három részre szakadt ország területein. | 4 / 0 / 1 / 2 | A lényeg › Bővebben 4, Idővonal 2, Szereplők és fogalmak 1 |
| `koraujkor-rakoczi-ujranepesules` | A tanár szerint Magyarország benépesítésénél alaposan tudd a **népeket, jellemzőiket(!) és helyüket**, magadtól és atlasz vagy forrás segítségével is. ‖ Az egész **Rákóczi-szabadságharcot** tudd az előzményektől a szatmári békéig. | 5 / 4 / 0 / 1 | A lényeg › Bővebben 5, Szereplők és fogalmak 4, Idővonal 1 |
| `koraujkor-alkotmanyos-allamok-felvilagosodas` | A tanár szerint az **Emberi és polgári jogok nyilatkozatát** gyakran kérdezik a felvilágosodással összefüggésben, ezért olvasd át a pontjait. ‖ A **felvilágosodás gondolkodóit**, műveiket és gondolataikat mindig forrás keretében kérdezik, önmagukban vagy más leckével (pl. az angol alkotmányos monarchiával) összekötve. | 3 / 1 / 0 / 2 | A lényeg › Bővebben 3, Idővonal 2, Szereplők és fogalmak 1 |
| `koraujkor-maria-terezia-ii-jozsef` | A tanár szerint Mária Terézia és II. József **összes rendeletét** fel kell ismerni forrás alapján. ‖ Minden rendeletnél tudj az **előzmény – tartalom – cél – következmény** szempontokból legalább 1-1 elemet: az esszében a tény és a megállapítás miatt ez kell. | 5 / 2 / 0 / 0 | A lényeg › Bővebben 4, Szereplők és fogalmak 2, Ábrákon 1 |
| `ujkor-uj-eszmek` | A tanár szerint az **eszméket** (liberalizmus, nacionalizmus, konzervativizmus, szocializmus) és jellemzőiket gyakran kérdezik forrás alapján, és esszé is lehet belőlük. Forrásból kell felismerned és megkülönböztetned őket. | 5 / 0 / 0 / 0 | A lényeg › Bővebben 5 |
| `ujkor-ipari-forradalom` | A tanár szerint az első és a második ipari forradalom **vívmányait és szakszavait** (futószalag, tömegtermelés, gőzhajó, gyár mint új üzemforma) kérdezik a rövid feladatokban. | 3 / 1 / 0 / 0 | A lényeg › Bővebben 3, Szereplők és fogalmak 1 |
| `ujkor-reformkor` | A tanár szerint **Széchenyi és Kossuth** reformkori programját, tevékenységét és nézeteit alaposan tudd: mit és miért akartak megvalósítani, mit tettek meg. Ezek **külön-külön esszétémák** is, nem csak feladatok. | 7 / 3 / 0 / 3 | A lényeg › Bővebben 7, Szereplők és fogalmak 3, Idővonal 3 |
| `ujkor-1848-forradalom-aprilisi-torvenyek` | A tanár szerint az **áprilisi törvények tartalmát**, fogalmait és céljait alaposan tudd: mely pontok szolgálták a **polgári átalakulást**, és melyek **Magyarország önállóságát a Habsburg Birodalmon belül**. ‖ Forrásból kell felismerned és időrendbe tenned a szabadságharc fontos eseményeit (áprilisi törvények, Jellasics támadása, trónfosztás stb.). | 3 / 1 / 0 / 0 | A lényeg › Bővebben 2, Fejléc standfirst 1, Szereplők és fogalmak 1 |
| `ujkor-szabadsagharc` | A tanár szerint forrásból kell felismerned és **időrendbe tenned** a szabadságharc jelentős eseményeit (Jellasics támadása, Ferenc József trónra lépése, tavaszi hadjárat, trónfosztás, orosz beavatkozás, Világos). | 4 / 0 / 1 / 1 | A lényeg › Bővebben 4, Szereplők és fogalmak 1, Idővonal 1 |
| `ujkor-polgari-nemzetallam-marxizmus` | A tanár szerint a **krími háborút** (elég a léte és a következménye), valamint a **solferinói** és a **königgrätzi** csatát azért is érdemes tudni, mert fordulópontok a magyar történelemben is: lépések a kiegyezés felé. ‖ Az **1871-es versailles-i császárkiáltás** és Elzász-Lotaringia elcsatolása az első lépés az első világháború felé: meghatározta a következő 40 év francia–német viszonyát. | 4 / 0 / 0 / 0 | A lényeg › Bővebben 4 |
| `ujkor-kiegyezes-dualista-allam` | A tanár szerint a dualizmus feladatai és esszéi **nem annyira az adatokra, hanem a folyamatokra** kérdeznek rá: mi változott és miért (pl. a gazdaság átalakulása, kivándorlás, a társadalmi csoportok jellemzői). ‖ Nagyon gyakori a **szöveges forrásos feladat**, ezért erősen ajánlott a tankönyvi forrásokat átolvasni. | 7 / 2 / 1 / 2 | A lényeg › Bővebben 7, Szereplők és fogalmak 3, Idővonal 2 |
| `ujkor-dualizmus-gazdasag-tarsadalom` | A tanár szerint itt **a folyamatokat** kérdezik: hogyan alakult át a gazdaság, miért vándoroltak ki sokan, melyek a társadalmi csoportok (torlódó társadalom) jellemzői. Gyakori a szöveges forrás. ‖ A tér megadásához jó tudni: Magyarország az Osztrák–Magyar Monarchia része volt (1867–1918), a magyar ipar Budapestre koncentrálódott. | 6 / 0 / 0 / 0 | A lényeg › Bővebben 6 |
| `vilaghaboruk-elso-vilaghaboru` | A tanár szerint tudd a **szövetségi rendszerek kialakulását**, a résztvevő országokat és jellemzőiket: ezeket szöveges forrásból és térképről is fel kell ismerni, a feladatok folyamatosan országokra kérdeznek rá. ‖ Fontos még a háború első éveinek eseményei, gazdasági és hadi jellemzői (nézd át a **Schlieffen-tervet**!), valamint a háborút lezáró béke pontjai és következményei. ‖ Erősen ajánlott az **atlasz** használata. | 6 / 1 / 2 / 2 | A lényeg › Bővebben 6, Szereplők és fogalmak 3, Idővonal 2 |
| `vilaghaboruk-forradalmak-1918-1920` | A tanár szerint Trianon a fejezet legfontosabb része, de az utóbbi egy-két évben egyre többször kérdeznek a fejezet többi leckéjére is (őszirózsás forradalom, Tanácsköztársaság, ellenforradalom), ezeket is rendesen tanuld meg. | 8 / 2 / 1 / 2 | A lényeg › Bővebben 8, Szereplők és fogalmak 3, Idővonal 2 |
| `vilaghaboruk-trianon` | A tanár szerint a trianoni béke **pontjai**, **lakossági, gazdasági és etnikai következményei**, valamint az, hogy **melyik terület melyik államhoz került**, gyakori feladat és esszétéma. | 3 / 1 / 0 / 0 | A lényeg › Bővebben 3, Szereplők és fogalmak 1 |
| `vilaghaboruk-totalis-diktaturak` | A tanár szerint a náci Németország és a Szovjetunió a feladatokban gyakori (szöveges források, fényképek), és esszétéma is. A németeknél pl. a propaganda, a nácizmus vagy az 1938–39-es terjeszkedés, Sztálinnál a terror, az ideológia vagy a gazdaság. ‖ Aki alaposan megtanulja a sztálini Szovjetuniót, az a Rákosi-diktatúra kétharmadát is tudja. | 6 / 4 / 1 / 4 | A lényeg › Bővebben 6, Szereplők és fogalmak 5, Idővonal 4 |
| `vilaghaboruk-konszolidacio-kulturpolitika` | Esszében a tanár szerint a bethleni konszolidáció **mindkét részéből** (politikai és gazdasági) 3–3 elemet kérnek. A térnél csak akkor kapsz pontot, ha **utalsz a trianoni területveszteségre**. ‖ A dualizmusban megtanult **torlódó társadalom** rétegeit itt is szöveges forrásból kell felismerni. ‖ A forrásokat (földreform, törvények, oktatás, revízió) felismerés és értelmezés szintjén tudd. | 8 / 7 / 1 / 3 | A lényeg › Bővebben 8, Szereplők és fogalmak 8, Idővonal 3 |
| `vilaghaboruk-masodik-vilaghaboru` | A tanár szerint gyakori esszétéma **a háború kirobbanása és előzményei**. Tudd a háború **fordulópontjait** is. ‖ A **zsidóság kiirtásának folyamata** gyakori feladat és esszétéma. ‖ A **három konferenciát** (Teherán, Jalta, Potsdam) és döntéseiket alaposan tudd, mert a hidegháborúnál visszaköszönnek (egyetemes és magyar leckében is). | 7 / 5 / 1 / 3 | A lényeg › Bővebben 7, Szereplők és fogalmak 6, Idővonal 3 |
| `vilaghaboruk-magyarorszag-haboruban` | Esszében a tanár szerint gyakran visszatér **1944–45 eseményei** (nyilas rémuralom, magyar holokauszt). Az időnél **két, lehetőleg napra pontos dátum** kell! ‖ Volt már esszétéma az **1941-es hadba lépés** és a **területi revíziók 1938–1941 között** is. ‖ Az 1939–41-es és az 1944–45-ös szöveges forrásokat olvasd át, a feladatok és az esszé miatt is. | 9 / 2 / 2 / 2 | A lényeg › Bővebben 9, Szereplők és fogalmak 4, Idővonal 2 |
| `vilaghaboruk-holokauszt` | A tanár szerint a **zsidóság kiirtásának folyamata** gyakori feladat és esszétéma. A magyar vonatkozásnál két napra pontos dátumot kérnek, pl. 1944. március 19. (német megszállás), május 15. (a deportálások kezdete), július 7. (Horthy leállítja a deportálást), október 15–16. (nyilas hatalomátvétel). | 4 / 1 / 2 / 0 | A lényeg › Bővebben 4, Szereplők és fogalmak 3 |
| `hideghaboru-ketpolusu-vilag` | A tanár szerint ebben a leckében három külön téma van: **a két tömb kialakulása**, **a két tömb jellemzői** és **a hidegháború válságai**. Mindhárom lehet önálló feladat, sőt esszé is. ‖ Használd a **térképet** (atlasz): a tömbök, a vasfüggöny és a válsággócok helye sok feladatban segít. | 5 / 1 / 2 / 0 | A lényeg › Bővebben 5, Szereplők és fogalmak 3 |
| `hideghaboru-rakosi-diktatura` | Esszében a tanár szerint gyakori: **Rákosi terrorja**, **Rákosi gazdaságpolitikája** (ezt külön kiemelte!), valamint az **1956-os forradalom előzményei és első napja**. Gyakran **két helyszínt** is kérnek. ‖ A fogalmakat (állampárt, személykultusz, tervgazdálkodás, kollektivizálás, kirakatper…) forrásban fel kell ismerned, és az esszében használnod is kell őket. ‖ Aki alaposan megtanulja a sztálini Szovjetuniót, az a Rákosi-diktatúra nagy részét is tudja, mert a módszerek ugyanazok. | 7 / 6 / 0 / 1 | A lényeg › Bővebben 7, Szereplők és fogalmak 6, Idővonal 1 |
| `hideghaboru-1956` | Esszében gyakori: **az 1956-os forradalom előzményei és első napja**, vagy **a legfontosabb események és fordulópontok**. Gyakran **két helyszínt** kérnek (pl. Műegyetem, Bem-szobor, Rádió, Kossuth tér, Corvin köz). ‖ A **16 pont** három csoportjából (nemzeti függetlenség, politikai demokrácia, gazdasági-szociális követelések) legalább 1–1 konkrét pontot tudj felsorolni. | 6 / 1 / 1 / 3 | A lényeg › Bővebben 6, Idővonal 3, Szereplők és fogalmak 2 |
| `hideghaboru-kadar-korszak` | Esszében a tanár tapasztalata szerint általában **két témakört vonnak össze**, a feladatleírás megnevezi őket. Egyetlen kivétel volt eddig: **a Kádár-rendszer bukása (1988–89)**, ezt alaposan tudd. ‖ A **kádári gazdaságpolitika és hatása a mindennapokra** a leggyakoribb feladattéma (karikatúrák és szöveges források alapján). | 5 / 2 / 3 / 4 | A lényeg › Bővebben 5, Szereplők és fogalmak 5, Idővonal 4 |
| `hideghaboru-ketpolusu-vilag-felbomlasa` | A tanár szerint **a Szovjetunió felbomlása** és **Jugoszlávia felbomlása** külön-külön is lehet feladat és esszé. Fontos még **Németország újraegyesítése** és a rendszerváltások felismerése országonként. ‖ Ennél a témakörnél különösen ajánlott a **térkép** használata. | 8 / 2 / 3 / 2 | A lényeg › Bővebben 8, Szereplők és fogalmak 5, Idővonal 2 |
| `hideghaboru-rendszervaltoztatas` | A tanár szerint a rendszerváltás **fogalmait** (rendszerváltás, jogállam, többpártrendszer, privatizáció, népszavazás…) fel kell ismerni, és az esszében használni is kell őket. ‖ Gyakori esszétéma: **a rendszerváltás gazdasági oldala**, valamint **a magyar országgyűlés és a választási rendszer**. | 5 / 1 / 0 / 1 | A lényeg › Bővebben 5, Szereplők és fogalmak 1, Idővonal 1 |
| `jelenkor-alaptorveny-europai-unio` | A tanár szerint gyakori esszétéma: **az Európai Unió** (bevételek, kiadások, költségvetés) és **a magyar országgyűlés a választási rendszerrel**. | 6 / 2 / 0 / 0 | A lényeg › Bővebben 6, Szereplők és fogalmak 2 |
| `jelenkor-nepesseg-nepmozgasok` | **none** | 0 / 0 / 0 / 0 |  |
| `jelenkor-hataron-tuli-magyarok-nemzetisegek` | A tanár szerint a határon túli magyaroknál a **fogalmakat** (autonómia, asszimiláció, diszkrimináció, szegregáció, önrendelkezés, lakosságcsere) és a **neveket** kérdezik, valamint azt, hogy a dokumentumokat forrás alapján felismerd (pl. lakosságcsere-egyezmény, Beneš-dekrétumok). | 4 / 1 / 0 / 0 | A lényeg › Bővebben 4, Szereplők és fogalmak 1 |

### 4.2 `forrasok` entries with `"hol": "tanari-ppt"` (43 lessons)

- **The entries are empty.** All 43 have the same `allitas`, „A tanár órai vázlatai (a pirossal kiemelt részek): ”, with nothing after the colon, so they do not say which facts came from the slides.
- **Reconstruction.** I rebuilt the list from history (read-only `git show`): commit `877d358` („Töri: kiegészítések a tanári órai vázlatok (piros kiemelések) alapján, 43 lecke”) added:
  - a group „A tanári vázlat kiegészítései” to each lesson (194 points);
  - 69 terms, 25 people and 41 dates.
- **Later moves.** Commit `ad5e4b1` then distributed the 194 points into thematic `reszletek` groups („Nincs külön „A tanári vázlat kiegészítései” blokk”), and `f3467e8` removed some repeats.
- **Where they are now.** I located every one of the 329 items in today's data (every match ≥ 0.8 token containment; 0 not found):

| Today | Items |
|---|---|
| A lényeg › „Bővebben” (closed `<details>`, 0 of 108 open by default) | **192** points |
| Szereplők és fogalmak | 69 terms + 25 people |
| Idővonal | 41 dates |
| Ábrákon (`koraujkor-maria-terezia-ii-jozsef`: „Halálos ágyán (1790) II. József …”) | 1 point |
| header standfirst (`ujkor-1848-forradalom-aprilisi-torvenyek`: „Az **április 11-én** V. Ferdinánd által szentesített törvényekkel …”) | 1 point |

- **Consequence for the rewrite.** §6.2 asks that every `tanari-ppt` fact stays *visible*. Today 192 of them are folded. The rewrite must move them into the narrative, Idővonal or Szereplők és fogalmak (or decide explicitly that a „Bővebben” fold counts as visible). **Appendix A is the checklist:** every point verbatim, grouped by its current location, plus the terms, people and dates.
- **Smaller sets of teacher-sourced items.**
  - 10 `forrasok` entries name the slides with specific facts, e.g. `ujkor-szabadsagharc`: „Schwechat, Kápolna, Váci kiáltvány, Segesvár, Temesvár, szegedi nemzetiségi törvény, honvédség és bankjegy” (hol: „tanári anyag (10. évf. 7/2–3), saját szavakkal; …”). The others are in `kozepkor-epiteszeti-stilusok`, `koraujkor-felfedezesek-korai-kapitalizmus`, `koraujkor-reformacio-katolikus-megujulas`, `koraujkor-mohacs-harom-reszre-szakadas`, `ujkor-uj-eszmek`, `ujkor-ipari-forradalom`, `ujkor-reformkor`, `ujkor-1848-forradalom-aprilisi-torvenyek`, `ujkor-polgari-nemzetallam-marxizmus` and `ujkor-dualizmus-gazdasag-tarsadalom`.
  - 50 `ellenorizetlen` items mention the teacher (§5).

## 5. `ellenorizetlen` and the known Sárgakönyv errors

**`ellenorizetlen`.** 125 items in 39 lessons (full text in Appendix B), plus 7 in `tematika.json` and 6 in `szobeli.json`. They fall into three kinds:
- „not web-verified, kept in the lesson”, for example `kozepkor-allamalapitas` on the várispánság and primogenitúra, and `koraujkor-reformacio-katolikus-megujulas` on the Index and inquisition. These facts *are shown to students*, so the facts reviewer should sample them first.
- „teacher claim not taken over”: 50 items mention the teacher.
- 16 conflicts that were resolved in favour of standard knowledge:
  - `hideghaboru-ketpolusu-vilag` (US fleet vs Soviet forces in Greece);
  - `hideghaboru-rakosi-diktatura` („fekete Volga”);
  - `hideghaboru-ketpolusu-vilag-felbomlasa` (NATO 1991);
  - `vilaghaboruk-magyarorszag-haboruban` (Munich 1939 → 1938; Soviet withdrawal 1989 → 1991);
  - `koraujkor-mohacs-harom-reszre-szakadas` (Buda „1541. aug. 29.” not used);
  - `koraujkor-erdely` (Kápolnai unió 1437 not used);
  - `koraujkor-maria-terezia-ii-jozsef` (1781 vs 1785; the Hungarian 1785 kept);
  - `koraujkor-rakoczi-ujranepesules` (population figure).

  These belong in `facts-tori.md` as logged decisions.

**Known Sárgakönyv errors (§6.1).** The data is correct everywhere:
- **Horvátország 1081.** The wrong year appears only inside a visible correction note in `kozepkor-aranybulla-tatarjaras` › „Bővebben” › „Szent László és Könyves Kálmán”: „László **1091-ben** megszállta Horvátország jelentős részét … *(A Sárgakönyv itt 1081-et ír – ez elírás.)*”
- **Buda 29 May 1849.** No occurrence. „1849. május 21.” is consistent in all 8 places (lesson, `idovonal.json`, `tematika.json` ×2, `terkepek.json`, miniquiz, abrak). The only „május 29” in the data is Konstantinople, 1453 (correct).
- **132 million gold marks.** Only inside the note in `vilaghaboruk-trianon` › „A Párizs környéki békék”: „… **132 milliárd aranymárka** jóvátételt írt elő … *(A Sárgakönyvben „132 millió” szerepel – ez elírás.)*”
- Three further visible Sárgakönyv correction notes: `ujkor-polgari-nemzetallam-marxizmus` (Dunant „orvosnak írja”), `vilaghaboruk-forradalmak-1918-1920` (Vörös Őrség vs Vörös Hadsereg) and `hideghaboru-1956` (ENSZ „belügynek”).

These five notes are student-facing. Since the student owns and uses the Sárgakönyv they are useful, but they should also be logged in `facts-tori.md`. Keep them in „Bővebben” next to the fact they correct.

## 6. Oral topics (`#/szobeli/<id>`, `viewSzobeli`, app.js:2713–2747)

**Structure today, M11 at 390 px** (Playwright; total 15,866 px = 18.8 screens):

| Block (render order) | px | screens |
|---|---|---|
| crumbs, h1, chips | 130 | 0.15 |
| self-rating widget „Hogy megy ez a tétel?” | 174 | 0.21 |
| notice („A cím az iskolád kihirdetett témakörlistájából való …”) | 119 | 0.14 |
| „A tétel szempontjai” (4 items) | 329 | 0.39 |
| „Felelet-gyakorló mód” | 244 | 0.29 |
| highlight bar | 168 | 0.20 |
| **„Vázlat” + „15 perces felelet”** (grid, stacked on a phone) | 2,904 | 3.44 |
| „Kidolgozott tétel” (6 headed paragraphs) | 4,376 | 5.19 |
| „Okok és következmények” (figure + explanations) | 2,005 | 2.38 |
| „Szereplők és kapcsolataik” (network + list) | 2,315 | 2.74 |
| „Kulcsfogalmak / Évszámok / Személyek” + „Várható forrástípusok / Tipikus kérdések / Tipikus hibák” | 2,028 | 2.40 |
| „Kapcsolódó leckék”, prev/next | 147 | 0.17 |

The outline starts at 1,164 px, so on a phone it is not in the first screen.

**All 20 tételek have the same shape.** Each has `szempontok` 4, `vazlat` 11–13, `idobeosztas` 7–8, `kidolgozas` 6–7 sections, `evszamok` 6–13, `fogalmak` 14–24, `szemelyek` 2–12, `szereplok.p` 7–9, `okokozat` 11–12 bubbles, `kerdesek` 5 and `hibak` 5–6, about 13–15k characters of data per tétel.

**Repetition inside a tétel** (all 20):
- **Four outlines of the same answer.** `szempontok` (4) → `vazlat` (12 labelled bullets, e.g. „**Belső okok:** …”) → `kidolgozas` headings (M11: „Bevezetés, Okok és előzmények, Október 23. és a harcok, A forradalom győzelme, A szabadságharc leverése, Megtorlás, jelentőség, összegzés”) → `idobeosztas` (M11: „1–4 Belső és nemzetközi okok”, „4–7 16 pont …” …).
- 353 of 619 outline sentences (57 %) reappear in the model answer. Example, M11 outline „Rajk újratemetése (1956. október 6.).” and answer „… Rajk László újratemetése (1956. október 6.) néma tüntetéssé vált.”
- 211 of 328 cause-and-effect bubble texts (64 %) repeat a sentence of the outline or the answer. Example, M11 bubble „Az SZKP XX. kongresszusa (1956. február) Hruscsov titkos beszéde leleplezte Sztálin bűneit …” and answer „… az SZKP XX. kongresszusán (1956. február) Hruscsov titkos beszédében leleplezte Sztálin bűneit …”.
- 188 of the 201 `evszamok` entries (94 %) are already in the outline and 179 (89 %) in the answer. The separate „Évszámok” list is a third copy.
- 137 of 164 network names (84 %) are also in the „Személyek” name list.

**Repetition between a tétel and its lessons:**
- 155 of 201 tétel dates are also in the linked lessons' Idővonal.
- 215 of 786 model-answer sentences (27 %) near-duplicate a sentence of a linked lesson. Some overlap is inherent, since a tétel is a spoken synthesis of the lessons.
- The duplicated definitions come from the lists, not the answer: the tétel's `fogalmak`/`szemelyek` are bare names, while the lessons carry the definitions.

**Proposed outline-first tétel page** (one template for magyar and töri, §5.4):
1. Title, two chips (magyar/egyetemes, 1849 előtt/után), and one line of notice text (shortened from 2 sentences).
2. **Vázlat**, in the first screen. The 6–7 `kidolgozas` sections become the outline's headings. Under each heading go the `vazlat` bullets that belong to it, with the minutes from `idobeosztas` aligned at the right („1–4. perc”). This merges `szempontok`, `vazlat` and `idobeosztas` into one outline: `szempontok` (4 exam aspects) become a tag on the matching heading, not a separate card.
3. **Kidolgozás, section by section.** Each outline heading opens its `kidolgozas` paragraph (closed on a phone, open on desktop), keeping its one `==kulcsmondat==`. Outline bullets that only restate the paragraph are cut.
4. **Okok és következmények**, once: the `okokozat` figure with labels. The explanation text is kept only where it adds to the answer.
5. **Szereplők**, once: the network. The separate „Személyek” name list is dropped.
6. **Felelés**: practice mode, self-rating, simulator link, `forrastipusok`, `kerdesek`, `hibak`. The `evszamok` and `fogalmak` lists become one compact strip linking to Idővonal and Fogalomtár, or are dropped (94 % of the dates are already in the outline).
7. **Kapcsolódik**: the linked lessons (`leckek`).

Saved state is keyed by tétel id (`oral`, `rate`, `szim`), so this restructure needs no migration.

## 7. Content that belongs to another lesson, and template filler

**Belongs to another lesson.**
- 25 Idővonal rows describe an event that `idovonal.json` assigns to a different lesson (same date, matching event text). Examples:
  - `hideghaboru-1956` „1989. június 16.” → `hideghaboru-rendszervaltoztatas`;
  - `hideghaboru-kadar-korszak` „1958” → `hideghaboru-1956`;
  - `vilaghaboruk-elso-vilaghaboru` „1919. június 28.” → `vilaghaboruk-trianon`;
  - `ujkor-uj-eszmek` „1789” → `koraujkor-alkotmanyos-allamok-felvilagosodas`.

  The full list is in the table below. Each becomes a link, or stays only when the lesson needs it as context, and then without its own explanation.
- In-text pointers that admit the content lives elsewhere:
  - `ujkor-uj-eszmek` „… a Polgári nemzetállam és marxizmus lecke tárgyalja.”
  - `ujkor-ipari-forradalom` „(lásd a dualizmus kori gazdaságról szóló leckét)”
  - `vilaghaboruk-masodik-vilaghaboru` „(részletesen a Holokauszt leckében)”
  - `hideghaboru-kadar-korszak` „(részletesen a Rendszerváltoztatás leckében)”
- Teacher points copied into two lessons: the krími háború point is in both `ujkor-polgari-nemzetallam-marxizmus` and `ujkor-kiegyezes-dualista-allam` (Appendix A).
- **`osszefuggesek` (44/44 lessons, average 872 characters)** is by design prose about other lessons („Mi történt közben Magyarországon és a világban?”). In §5.3 terms it is the optional „Kapcsolódik” line of links.

**Template filler** (present because the template has a slot, not because the lesson needs it). The same in every lesson:
- 12 numbered chapters, each with a fixed subtitle such as „Mi mikor történt, és milyen sorrendben?” or „Amin a legtöbben pontot veszítenek.”;
- 3 phase banners (`LX_PH`, „Megértés / Alkalmazás / Ismétlés”);
- the era strip „Hol tartunk a korszakok sorában?”;
- the kerettanterv chip fold;
- `bevezeto.szoveg`, `attekintes.cel` and `osszefoglalas` kept in the data but never rendered;
- 8 self-check blocks: 6 per-step „Ellenőrizd magad” + Felidézés + Önellenőrzés, about 19 items per lesson;
- a separate Gyakori hibák list (6–7 per lesson) that 87 quiz items restate as true/false.

`modszer` is *not* filler: it is lesson-specific. The table gives the per-lesson volumes these slots generate:

| Lesson | Screens (1280) | Dates owned by another lesson (`idovonal.json`) | `osszefuggesek` chars | Self-check items today: miniquiz / Felidézés / Önellenőrzés | `hibak` | `peldak` | Kerettanterv chips | Near-duplicate sentence pairs |
|---|---|---|---|---|---|---|---|---|
| `okor-athen-demokracia` | 27.1 | – | 597 | 10 / 6 / 3 | 7 | 2 | 27 | 13 |
| `okor-gorog-romai-epiteszet` | 26.1 | Kr. e. 776 → `okor-athen-demokracia` | 675 | 10 / 6 / 3 | 6 | 2 | 41 | 15 |
| `okor-zsido-vallas-keresztenyseg` | 28.5 | – | 531 | 10 / 6 / 3 | 7 | 2 | 51 | 22 |
| `kozepkor-iszlam-arab-hoditas` | 26.3 | – | 713 | 10 / 6 / 3 | 7 | 2 | 30 | 29 |
| `kozepkor-uradalom-es-varos` | 25.8 | 1351 → `kozepkor-anjou-karoly` | 1008 | 10 / 6 / 3 | 8 | 2 | 32 | 15 |
| `kozepkor-egyhaz-szerzetesseg` | 26.6 | 997/1000–1038 → `kozepkor-allamalapitas`; 1083 → `kozepkor-allamalapitas` | 1200 | 10 / 6 / 3 | 7 | 2 | 45 | 25 |
| `kozepkor-epiteszeti-stilusok` | 25.7 | – | 1083 | 10 / 6 / 3 | 6 | 2 | 25 | 13 |
| `kozepkor-honfoglalas-kalandozasok` | 27.1 | – | 740 | 10 / 6 / 3 | 6 | 2 | 34 | 16 |
| `kozepkor-allamalapitas` | 27.3 | – | 698 | 10 / 6 / 3 | 6 | 2 | 41 | 19 |
| `kozepkor-aranybulla-tatarjaras` | 27.9 | – | 864 | 10 / 6 / 3 | 7 | 2 | 38 | 9 |
| `kozepkor-anjou-karoly` | 28 | – | 959 | 10 / 6 / 3 | 7 | 2 | 39 | 15 |
| `kozepkor-hunyadiak-torokellenes-harcok` | 29.9 | – | 1034 | 10 / 7 / 3 | 7 | 2 | 55 | 17 |
| `koraujkor-felfedezesek-korai-kapitalizmus` | 27.7 | 1453 → `kozepkor-hunyadiak-torokellenes-harcok` | 820 | 10 / 6 / 3 | 6 | 2 | 25 | 34 |
| `koraujkor-reformacio-katolikus-megujulas` | 29.3 | 1568 → `koraujkor-erdely` | 1162 | 10 / 6 / 3 | 7 | 2 | 34 | 30 |
| `koraujkor-mohacs-harom-reszre-szakadas` | 29.2 | – | 580 | 10 / 7 / 3 | 7 | 2 | 30 | 27 |
| `koraujkor-erdely` | 26.6 | 1541 → `koraujkor-mohacs-harom-reszre-szakadas` | 572 | 10 / 6 / 3 | 6 | 2 | 31 | 48 |
| `koraujkor-rakoczi-ujranepesules` | 28.2 | 1664 → `koraujkor-mohacs-harom-reszre-szakadas` | 698 | 10 / 6 / 3 | 6 | 2 | 33 | 36 |
| `koraujkor-alkotmanyos-allamok-felvilagosodas` | 30.3 | – | 738 | 10 / 7 / 3 | 7 | 2 | 48 | 39 |
| `koraujkor-maria-terezia-ii-jozsef` | 26 | – | 748 | 10 / 6 / 3 | 6 | 2 | 22 | 44 |
| `ujkor-uj-eszmek` | 25.5 | 1789 → `koraujkor-alkotmanyos-allamok-felvilagosodas`; 1830–1848 → `ujkor-reformkor` | 971 | 9 / 7 / 3 | 5 | 2 | 30 | 26 |
| `ujkor-ipari-forradalom` | 26.9 | – | 1030 | 9 / 7 / 3 | 5 | 2 | 23 | 8 |
| `ujkor-reformkor` | 28.4 | – | 1042 | 9 / 7 / 3 | 6 | 2 | 40 | 17 |
| `ujkor-1848-forradalom-aprilisi-torvenyek` | 25.1 | – | 851 | 9 / 7 / 3 | 5 | 2 | 27 | 17 |
| `ujkor-szabadsagharc` | 27.3 | – | 703 | 9 / 7 / 3 | 6 | 2 | 36 | 64 |
| `ujkor-polgari-nemzetallam-marxizmus` | 27.8 | 1867 → `ujkor-kiegyezes-dualista-allam` | 998 | 9 / 7 / 3 | 6 | 2 | 45 | 25 |
| `ujkor-kiegyezes-dualista-allam` | 28 | 1853–1856 → `ujkor-polgari-nemzetallam-marxizmus` | 1242 | 9 / 7 / 3 | 5 | 2 | 38 | 35 |
| `ujkor-dualizmus-gazdasag-tarsadalom` | 26.8 | 1867 → `ujkor-kiegyezes-dualista-allam` | 1143 | 9 / 7 / 3 | 5 | 2 | 41 | 16 |
| `vilaghaboruk-elso-vilaghaboru` | 31 | 1878 → `ujkor-polgari-nemzetallam-marxizmus`; 1917 → `vilaghaboruk-totalis-diktaturak`; 1919. június 28. → `vilaghaboruk-trianon` | 1231 | 9 / 5 / 3 | 7 | 2 | 39 | 37 |
| `vilaghaboruk-forradalmak-1918-1920` | 27.8 | – | 741 | 9 / 5 / 3 | 7 | 2 | 27 | 30 |
| `vilaghaboruk-trianon` | 29.4 | – | 1019 | 12 / 5 / 3 | 6 | 2 | 30 | 27 |
| `vilaghaboruk-totalis-diktaturak` | 31 | 1938 → `vilaghaboruk-masodik-vilaghaboru` | 875 | 9 / 5 / 3 | 7 | 2 | 60 | 14 |
| `vilaghaboruk-konszolidacio-kulturpolitika` | 30.9 | 1929 → `vilaghaboruk-totalis-diktaturak` | 903 | 10 / 5 / 3 | 7 | 2 | 43 | 36 |
| `vilaghaboruk-masodik-vilaghaboru` | 32.5 | 1945. február → `hideghaboru-ketpolusu-vilag` | 789 | 10 / 5 / 3 | 8 | 2 | 59 | 20 |
| `vilaghaboruk-magyarorszag-haboruban` | 30.4 | – | 865 | 10 / 5 / 3 | 7 | 2 | 62 | 51 |
| `vilaghaboruk-holokauszt` | 29.3 | 1944. március 19. → `vilaghaboruk-magyarorszag-haboruban` | 1161 | 9 / 5 / 3 | 7 | 2 | 38 | 16 |
| `hideghaboru-ketpolusu-vilag` | 31.3 | – | 1088 | 10 / 7 / 4 | 8 | 2 | 50 | 30 |
| `hideghaboru-rakosi-diktatura` | 30.3 | 1953 → `hideghaboru-ketpolusu-vilag` | 857 | 10 / 7 / 4 | 7 | 2 | 48 | 14 |
| `hideghaboru-1956` | 27.3 | 1989. június 16. → `hideghaboru-rendszervaltoztatas` | 742 | 10 / 6 / 3 | 6 | 2 | 35 | 14 |
| `hideghaboru-kadar-korszak` | 28 | 1958 → `hideghaboru-1956`; 1975 → `hideghaboru-ketpolusu-vilag-felbomlasa`; 1989. június 16. → `hideghaboru-rendszervaltoztatas` | 678 | 9 / 7 / 4 | 6 | 2 | 41 | 16 |
| `hideghaboru-ketpolusu-vilag-felbomlasa` | 29.8 | – | 841 | 10 / 7 / 4 | 7 | 2 | 40 | 31 |
| `hideghaboru-rendszervaltoztatas` | 27.3 | – | 706 | 9 / 7 / 4 | 6 | 2 | 45 | 23 |
| `jelenkor-alaptorveny-europai-unio` | 28.6 | – | 744 | 9 / 7 / 4 | 7 | 2 | 16 | 28 |
| `jelenkor-nepesseg-nepmozgasok` | 27.3 | – | 906 | 9 / 7 / 4 | 6 | 2 | 13 | 11 |
| `jelenkor-hataron-tuli-magyarok-nemzetisegek` | 27.2 | – | 800 | 8 / 7 / 4 | 6 | 2 | 19 | 22 |

## 8. Recommendation: the töri lesson in the §5.3 template

At most six top-level sections, unnumbered. The fields feeding each:

| # | Section | Fed by | Removed or folded |
|---|---|---|---|
| 1 | **Lényeg** | `bevezeto.lenyeg` (opening line); 3–5 points condensed from `osszefoglalas` without dates; one line „Az érettségin így kérdezik” from `attekintes.erettsegi` (without task codes); the **Tanári tipp**, visible, directly under that line; `attekintes.elofeltetelek` as one line of links | „Ezt kell tudni” (`bevezeto.evszamok/szemelyek/fogalmak`), `bevezeto.szoveg`, `attekintes.cel`, the kerettanterv chip fold, `bevezeto.helyszinek` (→ Térkép) |
| 2 | **Tananyag** | **Narrative:** `jellemzes` with its `==` key sentences, trimmed to 1–2 paragraphs plus the requirement-relevant teacher points; `abrak` inline beside the paragraph each one explains. **Idővonal:** `evszamok`, de-duplicated (merge same-date rows, add the 7 „Ezt kell tudni”-only dates), with `kulcs` marks from `idovonal.json` reconciled with the old „Ezt kell tudni” picks; the only place for day-level dates. **Okok és következmények:** `miert` + `kovetkezmenyek` (the `lxCause` figure), dates removed. **Térkép:** `terkepek.json` figure(s), `atlasz`, `bevezeto.helyszinek`. **Szereplők és fogalmak:** `szemelyek` (role in this lesson) + `fogalmak` (lesson-specific sense or a link to `fogalomtar.json`), each once | separate „Ábrákon” section; dates in the Szereplők and Fogalmak texts; glossary popups for terms the lesson defines |
| — | **„Bővebben”** (one fold, end of Tananyag) | the Sárgakönyv-derived `reszletek` groups, minus the slide-derived points and minus points that restate the narrative, Idővonal or Szereplők; the 5 Sárgakönyv correction notes stay beside their facts | the 108 per-group folds become one |
| 3 | **Így csináld** | `modszer`; `peldak` (2 per lesson); `hibak` woven into the example steps where the mistake happens | Gyakori hibák as a separate list; hibak restated by quiz items |
| 4 | **Ellenőrizd magad** | `onellenorzes.gyors` (recall first), then `miniquiz`, then `onellenorzes.feladatok`; keys `#gN`/`#qN`/`#fN` unchanged, feladatok order unchanged; quiz items that duplicate a recall card or each other are hidden, not deleted, so that saved keys keep meaning | 6 per-step quiz blocks, Felidézés and Önellenőrzés as separate blocks |
| 5 | **Érettségi feladatok** | `tasksForLesson` + help ladder + „Ismétlés PDF ebből a leckéből”; the task citations from `attekintes.erettsegi` | the header button, map entry and end button that repeat the list |
| 6 | **Kapcsolódik** (optional) | `osszefuggesek` reduced to links; the 25 other-lesson timeline rows and the in-text pointers as links | the `osszefuggesek` prose |

**What goes into „Bővebben”:**
- **in:** the Sárgakönyv-based `reszletek` points that serve no requirement row and are not stated elsewhere (568 points in 108 groups today, before removing the 194 slide points and the repeats);
- **out:** anything from the teacher's slides, which must stay visible (§6.2);
- **out:** any date, which belongs in Idővonal.

**Decisions for the main session:**
1. **Dates in the narrative.** Taken literally, §5.3 allows a date only in Idővonal. A history narrative without years reads badly. Suggested rule: day-level dates only in Idővonal; the narrative may name the year once where the sentence needs it, and each such year links to its Idővonal row. The no-repetition check then whitelists „year in narrative + same year in Idővonal”.
2. **Do closed „Bővebben” folds count as „visible”** for teacher facts? This audit assumes not.
3. **Progress mapping.** Keep a hidden 7-step mapping so that `steps`, `lessonDone` and `lessonPct` keep working:
   - Lényeg + Tananyag ticks steps 0 and 1;
   - Így csináld ticks 2, 3 and 4;
   - Ellenőrizd magad ticks 5;
   - „Lecke kész” ticks 6.

   Old `ch` values map as follows:
   - `attekintes`, `korszak`, `reszletek` → Lényeg;
   - `idovonal`, `okok`, `abrak`, `terkep`, `fogalmak`, `szereplok` → Tananyag;
   - `osszefuggesek` → Kapcsolódik;
   - `modszer`, `peldak`, `hibak` → Így csináld;
   - `felidezes`, `onellenorzes`, `osszefoglalas` → Ellenőrizd magad.

   A section counts as seen if any of its old ids was seen. Old URLs map the same way, and `#sz-<i>`/`#fo-<i>` keep working as index aliases.

## What I could not check

- **The Sárgakönyv and the teacher's 142 PPTX files are not available.** The teacher inventory is reconstructed from git history (`877d358`). Whether that commit captured every red-marked point on the slides cannot be checked without them. The same applies to which `reszletek` points came from the Sárgakönyv rather than from earlier work. Ask the student to upload both again if the rewrite needs that certainty.
- **Historical accuracy beyond the three named errors** was not re-verified; the `ellenorizetlen` items are listed, not checked.
- **Requirement coverage**, i.e. which `reszletek` points serve a requirement row, belongs to the requirements agent.
- **Detection limits.** Near-duplicate detection is heuristic: precision was spot-checked on `ujkor-szabadsagharc` and `hideghaboru-1956`, recall is unknown (it missed the reworded 200,000-recruits case). Date extraction ignores month-only phrases and map SVG labels.

## Appendix A. Teacher-slide checklist (from commit `877d358`, located in today's data)

Each `[ ]` point must remain visible in its lesson after the rewrite (§6.2). Below each lesson: the `reszletek` group the point sits in today, then the terms, people and dates the same commit added. The „Tanári tipp” texts are in the §4.1 table.


#### `okor-athen-demokracia`

- A lényeg › Bővebben › „A demokrácia felé vezető lépések”:
  - [ ] **Szolón** (Kr. e. 594) eltörölte az adósrabszolgaságot, és a polgárokat vagyonuk szerint négy osztályba sorolta. A jogok és kötelességek a vagyontól függtek: ez a **timokrácia**.
  - [ ] A demokrácia virágkora a **Kr. e. 5. század**, Periklész kora. Bírálói szerint Periklész befolyása olyan nagy volt, hogy szinte egyedül irányította Athént.
- Terms → Szereplők és fogalmak: timokrácia

#### `okor-gorog-romai-epiteszet`

- A lényeg › Bővebben › „Görög kultúra az épületek mögött”:
  - [ ] A **hellenizmus** Nagy Sándor hódításai után a görög, makedón és keleti kultúra keveredése volt. Központja **Alexandria**, híres világítótornya (Pharosz) a világ hét csodájának egyike; hellenisztikus alkotás a **Laokoón-szoborcsoport** is.
- A lényeg › Bővebben › „Róma: jog és városi élet”:
  - [ ] A római szórakozás helyszínei: a **Colosseum** (amfiteátrum, gladiátorjátékok) és a **Circus Maximus**, Róma legnagyobb kocsiversenypályája.
  - [ ] **Pannónia** határát a Duna menti **limes** védte. Városai: Aquincum (Óbuda), Savaria (Szombathely), **Scarbantia** (Sopron), **Arrabona** (Győr), **Sopianae** (Pécs). A **romanizáció** során a meghódított népek átvették a latin nyelvet, a római szokásokat és kultúrát.
- Terms → Szereplők és fogalmak: hellenizmus

#### `okor-zsido-vallas-keresztenyseg`

- A lényeg › Bővebben › „A zsidó nép története”:
  - [ ] A zsidó vallás (**judaizmus**) szent iratai: a **Tóra** (Mózes öt könyve), a próféták könyvei és a **zsoltárok**. A próféták szerint az idegen istenek tisztelete bűnhődést hoz; a Jahvéhoz való visszatérés megszilárdította a szigorú egyistenhitet.
- A lényeg › Bővebben › „A kereszténység terjedése”:
  - [ ] Jézus tanításai, amelyek a feladatokban folyton visszatérnek: a bosszúállás és az erőszak tilalma; a megbocsátás és a szenvedés vállalása; Isten és az ember (még az ellenség) szeretete; az üdvözülés és a bűnbocsánat; a végítélet.
  - [ ] Jézus életének eseményeit szövegből vagy festményekről is fel kell ismerni: születés (**Szűz Mária**), utolsó vacsora, keresztre feszítés, feltámadás, mennybemenetel.
  - [ ] A „**pálfordulás**”: a keresztényüldöző Saul a damaszkuszi úton megtért, és Pál apostolként a pogányok térítője lett.
  - [ ] Az Újszövetség utolsó könyve a **Jelenések könyve** (Apokalipszis), a végítélet látomása.
  - [ ] A legnagyobb **keresztényüldözést** Diocletianus császár indította (303-tól); Constantinus 313-ban a milánói rendelettel engedélyezte a keresztény vallás szabad gyakorlását.
- Terms → Szereplők és fogalmak: judaizmus; Tóra; pálfordulás

#### `kozepkor-iszlam-arab-hoditas`

- A lényeg › Bővebben › „A kora középkor többi nagy birodalma”:
  - [ ] Az iszlám keresztény, zsidó és beduin hagyományokat ötvöz: a **Bibliát** is szent könyvnek tekinti, de elveti a Szentháromságot, Jézust pedig prófétának tartja. A hagyomány szerint a Korán kinyilatkoztatásait Gábriel arkangyal adta át Mohamednek.

#### `kozepkor-uradalom-es-varos`

- A lényeg › Bővebben › „A feudalizmus vázlata”:
  - [ ] Hűbériség: a király vagy egy nagyúr földet és kiváltságot adományozott, cserébe katonai szolgálatot és hivatalviselést várt. A kezdetben csak élethosszig vagy a szolgálat idejére szóló birtok (**benefícium**) később örökölhetővé vált (**feudum**). A **hűbéreskü** során a hűbérúr (senior) és a **vazallus** kölcsönös hűséget fogadott. A nagyhűbéresek maguk is adományoztak: így jött létre a **hűbéri lánc**.
  - [ ] Gazdálkodás: a kora középkorban (5–11. sz.) az uradalmak **önellátók** voltak. A késő középkorban (12–15. sz.) a felesleget piacra vitték, így erősödött az árutermelés. A **nehézeke** a kemény talajt is mélyen feltörte.
- A lényeg › Bővebben › „A középkori város”:
  - [ ] A középkori város hét kiváltsága: **egyösszegű adózás**, **árumegállító jog**, **önigazgatás**, **vásártartás**, **szabad plébánosválasztás**, **szabad bíróválasztás** és **városfal** emelése.
- Terms → Szereplők és fogalmak: vazallus; hűbéreskü

#### `kozepkor-egyhaz-szerzetesseg`

- A lényeg › Bővebben › „A szerzetesek szerepe és a parasztság helyzete”:
  - [ ] Az Árpád-kori Magyarországon megtelepedett szerzetesrendek között a bencések, ciszterciek és pálosok mellett ott voltak a **premontreiek** is (pl. Ócsa), később a ferencesek és a domonkosok.

#### `kozepkor-epiteszeti-stilusok`

- A lényeg › Bővebben › „Tudomány és kultúra a stílusok mögött”:
  - [ ] Európai példák. Román stílus: a Maria Laach-i bencés kolostortemplom, a hildesheimi Szent Mihály-templom; Magyarországon pl. Ják és az **ócsai premontrei** templom. Gótikus stílus: a londoni **Westminster** apátsági templom, a **sienai** dóm.

#### `kozepkor-honfoglalas-kalandozasok`

- A lényeg › Bővebben › „Mit tudunk az őstörténetről?”:
  - [ ] A magyar őstörténet kutatásának forrásai: régészet, **nyelvészet**, **néprajz**, **embertan** és az írott források (korabeli és későbbi).
- A lényeg › Bővebben › „A honfoglaló magyarok társadalma”:
  - [ ] A kalandozások céljai: zsákmányszerzés, a támadások megelőzése, **felderítés**, és harc külföldi uralkodók szövetségeseként.

#### `kozepkor-allamalapitas`

- A lényeg › Bővebben › „Géza és István – a részletek”:
  - [ ] A hagyomány szerint Vajkot **Adalbert** prágai püspök keresztelte meg István névre.
  - [ ] A koronát II. Szilveszter pápától **Asztrik** apát (később érsek) hozta. Istvánt 1000 karácsonyán (vagy 1001. január 1-jén) **Esztergomban** koronázták meg, a későbbi koronázó- és temetkezési hely azonban **Székesfehérvár** lett.
- People → Szereplők és fogalmak: Asztrik (10–11. század)

#### `kozepkor-aranybulla-tatarjaras`

- A lényeg › Bővebben › „Szent László és Könyves Kálmán”:
  - [ ] III. Béla (1172–1196) megalapította a **királyi kancelláriát**: ez a hivatal adta ki az okleveleket és intézte az írásbeli ügyeket.
- A lényeg › Bővebben › „II. András és az Aranybulla utóélete”:
  - [ ] II. András nagy birtokadományai és költséges halicsi hadjáratai miatt a **várjobbágyok** és a **szerviensek** (királyi szolgák) helyzete romlott. A királynét, Gertrúdot 1213-ban meggyilkolták (erről szól Katona József *Bánk bán* című drámája).
- A lényeg › Bővebben › „IV. Béla és az Árpád-kor vége”:
  - [ ] IV. Béla a tatárok elől a dalmát tengerparti **Trau** (Trogir) várába menekült.
- Terms → Szereplők és fogalmak: kancellária; várjobbágy

#### `kozepkor-anjou-karoly`

- A lényeg › Bővebben › „A tartományurak és a reformok részletei”:
  - [ ] A 14. századtól erősödtek a **mezővárosok**: kiváltságokkal (pl. vásártartás, egyösszegű adózás) rendelkező, de fallal nem védett, földesúri függésben maradt települések, lakóik többnyire mezőgazdaságból éltek.
- Terms → Szereplők és fogalmak: mezőváros

#### `kozepkor-hunyadiak-torokellenes-harcok`

- A lényeg › Bővebben › „Luxemburgi Zsigmond kormányzása”:
  - [ ] Luxemburgi Zsigmond 1405-ben a **Garai–Cillei** bárói ligával szövetkezett, majd 1408-ban ennek megerősítésére megalapította a **Sárkányos Lovagrendet**.
  - [ ] Zsigmond támogatta a szabad királyi városokat és a bányavárosokat: **városi kiváltságokat** adományozott (árumegállító jog, vásártartás, városfal), **egységes mértékegységeket** vezetett be, és 1395-ben **Óbudán** egyetemet alapított.
  - [ ] Zsigmond törökellenes védelme: déli végvárrendszer (központja Nándorfehérvár), ütközőállamok (Szerbia), és az 1397-es **temesvári országgyűlés** döntése a **telekkatonaságról**: a nemeseknek minden 20 jobbágytelek után egy könnyűlovast kellett kiállítaniuk. Ez nem bizonyult elég hatékonynak.
- A lényeg › Bővebben › „Erdély 1437-ben és az oszmánok”:
  - [ ] Az Oszmán Birodalom központja **Kis-Ázsia** volt. A muszlim szultán korlátlan hatalommal uralkodott, és az államszervezet a folytonos hódításra épült.
- A lényeg › Bővebben › „A Hunyadiak és a bárók”:
  - [ ] Hunyadi János **hosszú hadjáratának** (1443–44) célja **Drinápoly** (a török főváros) elérése volt. Nem jutott el odáig, de több győzelmet aratott.
  - [ ] Mátyás **központosított** monarchiája a tőle függő hivatalnokokra, a **köznemességre** és a városokra támaszkodott. Udvarának humanista történetírói **Antonio Bonfini** és **Galeotto Marzio** voltak.
- Terms → Szereplők és fogalmak: telekkatonaság
- Dates → Idővonal: 1395: Zsigmond egyetemet alapít Óbudán; 1397: A temesvári országgyűlés: a telekkatonaság bevezetése; 1408: A Sárkányos Lovagrend megalapítása

#### `koraujkor-felfedezesek-korai-kapitalizmus`

- A lényeg › Bővebben › „A korai kapitalizmus működése”:
  - [ ] A kapitalizmus = **piacgazdaság**: a piac (kereslet és kínálat) a gazdaság fő mozgatója, a hangsúly a termelésbe fektetett tőkén van.
- A lényeg › Bővebben › „Okok és eszközök”:
  - [ ] A felfedezések után a kereskedelem súlypontja a Földközi-tengerről az Atlanti-óceán partjára került. Nyugat-Európa iparcikkeket adott Közép-Európának, onnan mezőgazdasági termékeket kapott: ez a nemzetközi munkamegosztás.
- Terms → Szereplők és fogalmak: piacgazdaság

#### `koraujkor-reformacio-katolikus-megujulas`

- A lényeg › Bővebben › „Luther útja és a német reformáció”:
  - [ ] Az **evangélikus** (lutheránus) tanítás: hit általi üdvözülés, a Biblia az egyetlen tekintély, anyanyelvű istentisztelet. Elveti a búcsúcédulákat, az egyház gazdagságát és a pápa hatalmát, az egyházi birtokok világi kézbe kerülnek (szekularizáció).
  - [ ] A **református** (kálvinista) tanítás: **predesztináció** (eleve elrendelés), dísztelen templomok, egyházi hierarchia nélkül; a gyülekezetet a választott **presbitérium** irányítja. Fontos az iskoláztatás és a dolgos, takarékos élet, és elismeri a zsarnokkal szembeni ellenállás jogát.
  - [ ] Az **anabaptisták** (újrakeresztelők) csak a felnőttkori keresztséget fogadták el. Az antitrinitáriusokat (unitáriusokat) szinte mindenütt üldözték, kivéve Lengyelországot és Erdélyt.
- A lényeg › Bővebben › „A katolikus megújulás és a vallásháborúk”:
  - [ ] Angliában **I. Erzsébet** (1558–1603) uralkodása alatt szilárdult meg az anglikán egyház.
- A lényeg › Bővebben › „A reformáció Magyarországon”:
  - [ ] Magyarországon **Dévai Bíró Mátyást** „magyar Lutherként” emlegették. **Sylvester János** 1541-ben Sárvár-Újszigeten kiadta az **Újtestamentum** első teljes magyar fordítását. Nyomdák alakultak (Sárvár, Sárospatak, Debrecen). A reformáció főleg Erdélyben, a hódoltságban, a Királyság keleti részén, valamint a szász és a felvidéki városokban terjedt el.
- Terms → Szereplők és fogalmak: presbitérium; anabaptizmus
- People → Szereplők és fogalmak: I. Erzsébet (1533–1603; angol királynő 1558–1603); Dévai Bíró Mátyás (kb. 1500–1545)

#### `koraujkor-mohacs-harom-reszre-szakadas`

- A lényeg › Bővebben › „A végvárak és az 1552-es év”:
  - [ ] A végvárak jó része egyszerű **palánkvár** volt: földdel töltött, fából és cölöpökből épített fal.
  - [ ] A hódoltság közigazgatása: **vilajet** (élén a beglerbég vagy pasa), azon belül **szandzsák** (élén a bég). A nem muszlim alattvalók, a **ráják** fizették a **haradzsot** (állami fejadót). A török katonaság: **szpáhik** (lovasok, szolgálati birtokkal) és **janicsárok** (gyalogság).
- A lényeg › Bővebben › „Mohács után”:
  - [ ] Az **iszlám** öt alappillére: a hitvallás (egy Isten, Allah, és prófétája, Mohamed), a napi ötszöri ima Mekka felé fordulva, az alamizsna, a böjt a ramadán hónapjában és a zarándoklat Mekkába.
- Terms → Szereplők és fogalmak: ráják; palánkvár

#### `koraujkor-erdely`

- A lényeg › Bővebben › „Erdély rendjei és vallásai”:
  - [ ] Erdély rendjei, a „**három nemzet**”: a magyar nemesség, a székely előkelők (**lófők**) és a szász polgárság. Szövetségük a **kápolnai unióval** (1437) kezdődött a Budai Nagy Antal-féle parasztfelkelés idején. Csak nekik volt politikai joguk.
  - [ ] A **románok** nem alkottak rendet: nem volt saját területük (magyar vármegyékben és a szászok földjén éltek), sokan pásztorkodtak (juh, kecske), ortodox vallásúak voltak, és nem volt politikai képviseletük.
  - [ ] **Debrecen**, a „kálvinista Róma” a magyar reformátusság központja lett.
  - [ ] Az ellenreformáció vezéralakja, **Pázmány Péter** esztergomi érsek 1635-ben **Nagyszombatban** egyetemet alapított.
- People → Szereplők és fogalmak: Pázmány Péter (1570–1637; esztergomi érsek 1616-tól)
- Dates → Idővonal: 1437: Kápolnai unió: a három rendi nemzet szövetsége; 1635: Pázmány Péter egyetemet alapít Nagyszombatban

#### `koraujkor-rakoczi-ujranepesules`

- A lényeg › Bővebben › „A 17. századi előzmények”:
  - [ ] A visszafoglalt területek a bécsi **Udvari Kamara** irányítása alá kerültek. Az **Újszerzeményi Bizottság** (az 1680-as évek végétől) vizsgálta a birtokjogot. Aki nem tudta okirattal igazolni, vagy nem fizette meg a **fegyverváltságot** (a birtok értékének 10%-át), elveszíthette birtokát, és sok föld idegen kézbe került.
  - [ ] Az 1687-es pozsonyi országgyűlésen a rendek elismerték a Habsburg-ház fiágának örökös királyságát, és lemondtak az Aranybulla **ellenállási záradékáról**.
  - [ ] Erdély a **Diploma Leopoldinummal** (1691) került Habsburg-uralom alá. A rendi jogokat és a négy bevett vallást elismerték, de az országot Bécsből irányították.
- A lényeg › Bővebben › „A Rákóczi-szabadságharc részletei”:
  - [ ] Rákóczi 1703-ban Lengyelországból, **Kárpátalja** felől tért vissza. A család egyik központja **Sárospatak** volt, ahol az 1708-as országgyűlés felszabadította a katonáskodó jobbágyokat. A **Délvidéken** a szerbek a Habsburgok oldalán harcoltak a kurucok ellen.
- A lényeg › Bővebben › „Újranépesülés és gazdaság a 18. században”:
  - [ ] A 18. századi betelepítés és bevándorlás után Magyarország **etnikailag heterogén** (soknemzetiségű) ország lett, a magyarság a lakosság felénél kisebb arányra esett vissza.
- Terms → Szereplők és fogalmak: fegyverváltság; ellenállási záradék; Diploma Leopoldinum; etnikailag heterogén
- Dates → Idővonal: 1691: Diploma Leopoldinum: Erdély a Habsburgok uralma alá kerül

#### `koraujkor-alkotmanyos-allamok-felvilagosodas`

- A lényeg › Bővebben › „A francia forradalom és Napóleon – részletek”:
  - [ ] A jakobinus diktatúra (Robespierre) bukása után a **Direktórium** (1795–1799) kormányzott. Napóleon 1799-ben államcsínnyel vette át a hatalmat, 1804-ben császár lett, 1814-ben megbukott.
- A lényeg › Bővebben › „Az angol forradalom szereplői”:
  - [ ] Anglia és Skócia 1707-ben egyesült Nagy-Britanniává, 1801-ben pedig Írországgal is (Nagy-Britannia és Írország Egyesült Királysága).
- A lényeg › Bővebben › „Az amerikai függetlenség útja”:
  - [ ] Az amerikai alkotmány (1787) szerint a kongresszus két háza a **képviselőház** (a lakosság arányában választják) és a **szenátus** (minden tagállam 2 szenátort küld). A szabadságjogokat (vallás-, szólás-, sajtószabadság) az alkotmány első kiegészítései (Bill of Rights, 1791) garantálják.
- Terms → Szereplők és fogalmak: Direktórium
- Dates → Idővonal: 1707: Anglia és Skócia egyesülése (Nagy-Britannia); 1795–1799: A Direktórium kormányzása Franciaországban

#### `koraujkor-maria-terezia-ii-jozsef`

- A lényeg › Bővebben › „Mária Terézia”:
  - [ ] A **Pragmatica Sanctio** (1722–23, III. Károly) szerint Ausztria és Magyarország „**oszthatatlanul és elválaszthatatlanul**” együtt öröklődik, a leányágon is.
  - [ ] Az úrbéri rendelet (**Urbárium**, 1767) előzménye a jobbágyfelkelés veszélye volt. Maximálta a jobbágyterheket (robot, kilenced), és elkülönítette a majorsági és az úrbéres földet. Következménye a feudális viszonyok rögzítése lett.
  - [ ] A **Ratio Educationis** (1777) egységes tanügyi rendelet volt a népiskolától az egyetemig, állami tantervekkel és új tantárgyakkal (pl. történelem). A jobbágyokat is utasította, hogy iskolába járassák gyermekeiket, de tényleges tankötelezettség nem valósult meg.
- A lényeg › Bővebben › „II. József egyházpolitikája és rendeletei”:
  - [ ] II. József **nyelvrendelete** (1784) a közigazgatás nyelvévé a latin helyett a németet tette. Érve az volt, hogy a latin **holt nyelv**: senki sem beszéli anyanyelveként.
- Ábrákon (`abrak`):
  - [ ] Halálos ágyán (1790) II. József a türelmi, a jobbágy- és a lelkészi rendelet kivételével visszavonta rendeleteit.
- Terms → Szereplők és fogalmak: Urbárium; holt nyelv

#### `ujkor-uj-eszmek`

- A lényeg › Bővebben › „Az eszmék közelebbről”:
  - [ ] A **felvilágosodás** a 18. században Angliából indult, és Franciaországban érte el csúcspontját. Az ész erejébe vetett hittel készítette elő a 19. század eszméit.
  - [ ] A nacionalizmus két szinten jelent meg. **Kulturálisan**: a nemzeti nyelvért folyó küzdelem, a történelmi múlt kutatása, a hagyományok, népzene, néptánc, irodalom ápolása. **Politikailag**: az egységes, független nemzetállam megteremtése, ez közös cél volt a liberalizmussal.
  - [ ] A konzervativizmus jelszava lehetne: „régiből, ami jó, megtartani, s egyszerre javítani”. Nem gyökeres változást, hanem lassú, fokozatos reformokat akart.
  - [ ] A forradalmi hullámok: az **1820-as években** Spanyolország, Itália (Nápoly, Piemont) és Görögország (szabadságharc a török ellen); **1830-ban** a párizsi júliusi forradalom, Belgium függetlenné válása és a lengyel felkelés; **1848-ban** a „népek tavasza”.
  - [ ] A munkásság érdekeit képviselő **szocializmust** és **marxizmust** (Marx és Engels: *Kommunista kiáltvány*, 1848) a Polgári nemzetállam és marxizmus lecke tárgyalja.

#### `ujkor-ipari-forradalom`

- A lényeg › Bővebben › „Az első ipari forradalom részletei”:
  - [ ] Időrend: az **első ipari forradalom** a 18. század második felében Angliában indult (textilipar, gőzgép, vasút, gőzhajó), a **második** a 19. század második felében, főleg Németországban és az USA-ban (elektromosság, vegyipar, robbanómotor, acél, autó).
- A lényeg › Bővebben › „A második ipari forradalom és a nagytőke”:
  - [ ] Az autógyártás húzóágazat lett: a robbanómotorhoz benzin kellett, ez felpörgette a kőolaj-finomítást. A **Ford T-modell** (tervezésében **Galamb József** is részt vett) futószalagon készült, de igazi tömegtermék csak a két világháború között lett.
  - [ ] A második ipari forradalom végére a szabadversenyes kapitalizmust a **monopolkapitalizmus** váltotta fel: néhány óriásvállalat határozta meg a piacot és az árakat.
- Terms → Szereplők és fogalmak: monopolkapitalizmus

#### `ujkor-reformkor`

- A lényeg › Bővebben › „Előzmények: konjunktúra és válság”:
  - [ ] 1831-ben a **kolerajárvány** idején a parasztok mérgezésnek hitték a fertőtlenítést, és a Felvidéken **kolerafelkelés** tört ki. A nemesség ebből látta, hogy a jobbágykérdést rendezni kell (érdekegyesítés).
- A lényeg › Bővebben › „Széchenyi István”:
  - [ ] **Széchenyi** tevékenysége: a pesti **kaszinó** (1827), lóversenyek, gőzhajózás, folyószabályozás, a Vaskapu hajózhatóvá tétele, a Lánchíd, az **Óbudai Hajógyár** kezdeményezése. Főnemesként saját vagyonát is befektette. Programja a gazdaság felől érvelt, és a Habsburgokkal jó viszonyra törekedett, mert félt a forradalomtól és Oroszországtól.
  - [ ] A *Hitel* (1830) szerint a fejlődés fő akadálya az ősiség és a hitelhiány. Széchenyi azt javasolta, hogy nem nemes is birtokolhasson földet (**jus proprietatis**, birtokbírhatás joga), mert a nemesi vámmentesség és kiváltságok gátolják a jövedelmező gazdálkodást.
- A lényeg › Bővebben › „Kossuth és a politikai küzdelmek”:
  - [ ] **Kossuth** az 1832–36-os országgyűlésen a távollévő főrendek követeként vett részt, és **Országgyűlési Tudósításaival** lett ismert. **1841–1844** között a **Pesti Hírlapot** szerkesztette. A **Védegylet** (1844) tagjai vállalták, hogy 6 évig csak hazai iparcikket vesznek, ha az kapható. Céljuk a hazai ipar védelme és az örökös tartományoktól való függés csökkentése volt.
  - [ ] Kossuth célja azonos volt Széchenyiével (polgárosodó, erős Magyarország), de a politikai átalakítást, a szabadságjogokat (törvény előtti egyenlőség, sajtószabadság) és a parasztság bevonását (érdekegyesítés) is sürgette.
  - [ ] Az **önkéntes örökváltság** alapján a jobbágy a földesúrral kötött szabad megállapodással megválthatta szolgáltatásait és telkét. 1840-ben törvény lett, de pénz híján csak nagyon kevesen éltek vele, és a jobbágyság nagy része addigra már zsellér volt.
  - [ ] **Wesselényi Miklós** *Balítéletekről* (1833) című műve a nemesi előjogok feladását és a jobbágyság helyzetének javítását sürgette.
- Terms → Szereplők és fogalmak: kolerafelkelés; jus proprietatis; tőkés gazdaság
- Dates → Idővonal: 1827: Széchenyi megalapítja a pesti kaszinót; 1831: Kolerajárvány és felvidéki kolerafelkelés; 1841–1844: Kossuth a Pesti Hírlap szerkesztője

#### `ujkor-1848-forradalom-aprilisi-torvenyek`

- A lényeg › Bővebben › „Március 15. és az áprilisi törvények részletei”:
  - [ ] A forradalom és szabadságharc időkerete: **1848. március 15. – 1849. augusztus 13.** A szabadságharc Jellasics támadásával kezdődött (1848. szeptember 11.).
  - [ ] Az áprilisi törvények hiányosságai: nem rendezték pontosan Ausztria és Magyarország viszonyát (közös hadsereg, külügy, pénzügy); a nemzetiségi kérdéssel nem foglalkoztak; a jobbágyfelszabadítás nem terjedt ki a majorsági földeken élő zsellérekre.
- Fejléc standfirst (`bevezeto.lenyeg`):
  - [ ] Az **április 11-én** V. Ferdinánd által szentesített törvényekkel Magyarország **alkotmányos monarchia** lett, felelős kormánnyal.
- Terms → Szereplők és fogalmak: alkotmányos monarchia

#### `ujkor-szabadsagharc`

- A lényeg › Bővebben › „A belső feszültségek”:
  - [ ] 1848 júliusában Pesten összeült az első népképviseleti országgyűlés, és Kossuth javaslatára megszavazta 200 ezer újonc kiállítását (július 11.).
- A lényeg › Bővebben › „A harcok részletei”:
  - [ ] Ferenc Józsefet (1848. december 2.) nem koronázták meg magyar királlyá, ezért a magyar országgyűlés nem ismerte el törvényes uralkodónak.
  - [ ] A Debrecenben ülésező országgyűlés 1849. április 14-én kimondta a Habsburg-ház **trónfosztását** (**detronizáció**), és kiadta a Függetlenségi nyilatkozatot.
  - [ ] Az orosz beavatkozó sereget **Paszkevics** herceg, tábornagy vezette.
- People → Szereplők és fogalmak: Ivan Paszkevics (1782–1856)
- Dates → Idővonal: 1848. július 11.: Az országgyűlés megszavazza a 200 ezer újoncot

#### `ujkor-polgari-nemzetallam-marxizmus`

- A lényeg › Bővebben › „Az egyesítések részletei”:
  - [ ] A **krími háborúban** (1853–1856) Oroszország a török tengerszorosokon (**Boszporusz**, **Dardanellák**) át a Földközi-tengerre akart kijutni. Nagy-Britannia és Franciaország az európai egyensúly védelmében Törökország mellé állt, és Oroszország vereséget szenvedett. Ausztria nem segítette Oroszországot, ezért elszigetelődött.
  - [ ] Itália egyesítése: az „alulról jövő”, forradalmi út (Mazzini, Garibaldi) 1848–49-ben kudarcot vallott. A sikeres, „felülről jövő”, dinasztikus út a **Szárd–Piemonti Királyságé** volt (II. Viktor Emánuel király, Cavour miniszterelnök), francia segítséggel (Solferino, 1859), amit Garibaldi déli hadjárata (1860) egészített ki.
  - [ ] A porosz győzelmek okai: gyorsabb mozgósítás (vasút), nagyobb létszám (**általános hadkötelezettség**), modern **hátultöltős** puskák és jobb hadvezetés.
- A lényeg › Bővebben › „Társadalom és eszmék”:
  - [ ] A polgári nemzetállamban nőtt az állam szerepe: bővült az **államapparátus**, és az állam ellenőrzése alá vonta az oktatást (tantervek, tanárképzés).

#### `ujkor-kiegyezes-dualista-allam`

- A lényeg › Bővebben › „A neoabszolutizmus részletei”:
  - [ ] A szabadságharc után Haynau irányította a **megtorlást** (1849–50). A Bach-korszakban (1851–1859) a központosított önkényuralmat a katonaság, a titkosrendőrség és a vidéki csendőrség (zsandárság) tartotta fenn. A hivatalokban gyakran magyarul sem tudó idegen tisztviselők, a „**Bach-huszárok**” dolgoztak.
- A lényeg › Bővebben › „Út a kiegyezéshez”:
  - [ ] A **krími háborúban** (1853–1856) Ausztria nem támogatta Oroszországot, így elvesztette fontos szövetségesét. Ezután jöttek a vereségek: **Solferino** (1859) és **Königgrätz** (1866). A **Schmerling-provizórium** (1861–1865) idején ismét önkényuralom volt.
  - [ ] A Monarchia közös uralkodója Ferenc József (1867–1916), majd IV. Károly (1916–1918) volt. 1892-től a közös pénz a **korona** lett (Magyarországon 1927-ig volt használatban).
- A lényeg › Bővebben › „Pártok és kormányzás a dualizmus korában”:
  - [ ] A kiegyezés után folytatódott a polgári átalakulás: a hatalmi ágak szétválasztása, független bíróságok (sajtóperekben esküdtszék), szabadabb sajtó. Az 1868-as népiskolai törvény (Eötvös József) a 6–12 évesek számára **tankötelezettséget** írt elő.
  - [ ] A Függetlenségi Párt jelszava: „**Nem engedünk 48-ból!**”, vagyis az 1848-as önállóság helyreállítását követelték. Az ellenzék fő parlamenti eszköze az **obstrukció** volt (a döntés elodázása végtelen beszédekkel).
  - [ ] A **véderővita** (1889) a közös hadsereg ügyében tört ki. A nemzeti sérelmek miatt Tisza Kálmán 1890-ben lemondott.
  - [ ] **Apponyi Albert** az ellenzék egyik vezetője volt, kultuszminiszterként pedig kötelezővé tette a magyar nyelv oktatását a nemzetiségi és egyházi népiskolákban (**Lex Apponyi**, 1907).
- Terms → Szereplők és fogalmak: Bach-huszárok; véderővita
- People → Szereplők és fogalmak: Apponyi Albert (1846–1933)
- Dates → Idővonal: 1853–1856: A krími háború: Ausztria elveszíti orosz szövetségesét; 1889: A véderővita

#### `ujkor-dualizmus-gazdasag-tarsadalom`

- A lényeg › Bővebben › „Mezőgazdaság, közlekedés, pénz”:
  - [ ] A fejlődés feltételei: a gazdasági kiegyezés (közös vámterület, biztos felvevőpiac a Monarchiában), az állami támogatás, az olcsó munkaerő, a külföldi tőke beáramlása és a valutareform (1892: aranyalapú **korona**).
  - [ ] Mezőgazdaság: a mocsarak **lecsapolása** és a folyószabályozás növelte a szántóterületet. Terjedt a **kukorica**, a burgonya és a cukorrépa, a termelés főleg a Monarchián belüli exportra irányult.
  - [ ] Ipar: az **élelmiszeripar** vezetett (malomipar, ebben Budapest a világ egyik legnagyobb központja volt; cukor-, szesz-, húsipar). A vasútépítés fellendítette a **szénbányászatot**, a vaskohászatot és a gépgyártást (Budapest, **Borsod**). Megjelentek a nagybankok és a budapesti **tőzsde**. A magyar ipar erősen Budapestre koncentrálódott.
- A lényeg › Bővebben › „Társadalom és kultúra”:
  - [ ] A horvát–magyar kiegyezés (1868): Horvátország megtartotta területi autonómiáját és saját országgyűlését (**szábor**), amely képviselőket küldött a magyar országgyűlésbe is. A **bánt** a magyar miniszterelnök javaslatára az uralkodó nevezte ki. 1881-ben a **Határőrvidéket** is Horvát–Szlavónországhoz csatolták.
  - [ ] Nemzetiségpolitika: a kormányok célja a magyar nemzetállam volt, a nemzetiségek lassú asszimilációjával, főleg az oktatáson keresztül. Az 1868-as nemzetiségi törvény többszöri megsértése rontotta a viszonyt.
- A lényeg › Bővebben › „Népesség és Budapest”:
  - [ ] A millenniumi Budapest: sugaras vasúthálózat (Keleti, Nyugati pályaudvar), új hidak (**Margit híd**, Ferenc József híd, **Erzsébet híd**), Vajdahunyad vára, **Halászbástya**, **Országház**, **Vígszínház**, **Szépművészeti Múzeum**, földalatti (1896), kávéházak, kiadók.

#### `vilaghaboruk-elso-vilaghaboru`

- A lényeg › Bővebben › „A háború előzményei”:
  - [ ] A **három császár szövetsége** (1873) a Német Császárságot, az Osztrák–Magyar Monarchiát és az Orosz Birodalmat fogta össze. A balkáni osztrák–orosz ellentétek, főleg az 1877–78-as orosz–török háború után, szétzilálták.
  - [ ] A **hármas szövetséghez** 1883-ban titokban **Románia** is csatlakozott, 1916-ban mégis az antant oldalán lépett háborúba.
  - [ ] Az **imperializmus** korára a világ felosztása befejeződött. A régi gyarmattartók (Nagy-Britannia, legfontosabb gyarmataival, **Indiával** és **Egyiptommal**, valamint Franciaország) mellett a későn érkezők (Németország, Olaszország) csak mások rovására szerezhettek területet. Franciaország politikáját a németekkel szembeni **revans** határozta meg.
- A lényeg › Bővebben › „A hadszínterek részletei”:
  - [ ] 1917 februárjában (az új naptár szerint márciusban) Oroszországban polgári demokratikus forradalom tört ki: II. Miklós lemondott, és **Ideiglenes Kormány** alakult. 1917-ben **Görögország** is az antant oldalán lépett háborúba.
- A lényeg › Bővebben › „A háború vége és a békék”:
  - [ ] A párizsi békekonferencia „négy nagyja”: **Clemenceau** (Franciaország), **Wilson** (USA), **Lloyd George** (Nagy-Britannia) és **Orlando** (Olaszország).
  - [ ] A versailles-i béke Németországgal (1919): a **Saar-vidék** 15 évre népszövetségi igazgatás alá került, szénbányái Franciaországé lettek; a **lengyel folyosó** a tengerhez kötötte az újjászülető **Lengyelországot**, **Danzig** szabad város lett; tilos volt egyesülni Ausztriával (Anschluss); a hadsereg létszámát 100 ezer főben korlátozták.
- Terms → Szereplők és fogalmak: három császár szövetsége
- People → Szereplők és fogalmak: David Lloyd George (1863–1945; brit miniszterelnök 1916–1922); Vittorio Emanuele Orlando (1860–1952; olasz miniszterelnök 1917–1919)
- Dates → Idővonal: 1873: A három császár szövetsége; 1883: Románia titokban csatlakozik a hármas szövetséghez

#### `vilaghaboruk-forradalmak-1918-1920`

- A lényeg › Bővebben › „Az őszirózsás forradalom és a Tanácsköztársaság – részletek”:
  - [ ] A Károlyi-kormány programja: a polgári szabadságjogok kiterjesztése (általános választójog), **pacifista** (minden háborút elutasító) külpolitika, 1919 februárjában földreformtörvény. Ennek végrehajtása azonban alig kezdődött el.
  - [ ] A **demarkációs vonalakat** a cseh, román és szerb csapatok sorra túllépték, és a szervezett hadsereg nélküli ország nem tudta megállítani őket.
  - [ ] A **Vix-jegyzék** (1919. március 20.) semleges zónát jelölt ki a magyar és a román csapatok között, a magyar csapatoknak a Tiszántúl nagy részéből ki kellett vonulniuk. A kormány ezt nem fogadta el, és lemondott.
  - [ ] A Tanácsköztársaság közigazgatása a **tanácsrendszer** volt: a helyi tanácsok a Forradalmi Kormányzótanácsnak voltak alárendelve, a hatalmi ágakat nem választották szét. A földet nem osztották ki, hanem állami gazdaságokat, szövetkezeteket szerveztek.
  - [ ] Clemenceau **1919. június 13-i jegyzéke**: a magyar Vörös Hadsereg vonuljon ki a Felvidékről, cserébe a románok kiürítik a Tiszántúlt. A magyar csapatok kivonultak, a románok viszont maradtak.
- A lényeg › Bővebben › „Az ellenforradalom és a Horthy-rendszer kezdete”:
  - [ ] 1919 novemberében az antant diplomatája, **Sir George Clerk** közvetítésével a román csapatok elhagyták Budapestet, és **november 16-án** Horthy Miklós bevonult a fővárosba.
  - [ ] A **fehérterror** idején a tiszti különítmények, főleg a **Dunántúlon**, önkényes kivégzésekkel torolták meg a Tanácsköztársaság valódi és vélt támogatóit.
  - [ ] A **kormányzó** jogköre: kinevezte és felmentette a miniszterelnököt, aláírta és kihirdette a törvényeket (egyszer visszaküldhette őket), bizonyos esetekben feloszlathatta az országgyűlést, képviselte az országot, és ő volt a hadsereg legfőbb hadura.
- Terms → Szereplők és fogalmak: tanácsrendszer; demarkációs vonal
- People → Szereplők és fogalmak: Gömbös Gyula (1886–1936; miniszterelnök 1932–1936)
- Dates → Idővonal: 1919. június 13.: Clemenceau jegyzéke: a Vörös Hadsereg kivonul a Felvidékről; 1919. november 16.: Horthy Miklós bevonul Budapestre

#### `vilaghaboruk-trianon`

- A lényeg › Bővebben › „A trianoni béke következményei”:
  - [ ] A határváltozások következményei. **Lakosság**: soknemzetiségű utódállamok jöttek létre, a határokat nem etnikai elv szerint húzták meg, színmagyar területeket is elcsatoltak. **Gazdaság**: elveszett a nyersanyagok (fa, érc, só) nagy része, megszakadtak a régi piacok és közlekedési kapcsolatok. **Etnikai**: Magyarország szinte egynemzetiségű **nemzetállammá** vált.
  - [ ] Horvátországgal együtt számolva az ország területének kb. **71%-a** került idegen uralom alá.
  - [ ] Katonai korlátozások: megszűnt az általános hadkötelezettség, a hadsereg legfeljebb 35 ezer zsoldosból állhatott, nehézfegyvert, harckocsit és katonai repülőgépet nem tarthatott.
- Terms → Szereplők és fogalmak: nemzetállam

#### `vilaghaboruk-totalis-diktaturak`

- A lényeg › Bővebben › „A Szovjetunió”:
  - [ ] A **Szovjetunió** 1922 decemberében alakult meg (oroszul rövidítve SZSZSZR, cirill betűkkel CCCP), és 1991-ig állt fenn.
  - [ ] A sztálini diktatúra eszközei: **pártállam**, élén a **pártfőtitkárral** (Sztálin 1922-től töltötte be ezt a posztot); állandó **ellenségkeresés** és **koholt vádak** (koncepciós perek); kiterjedt **besúgórendszer**; az **ifjúság ideológiai átnevelése** (Komszomol); **teljes foglalkoztatottság**; munkaverseny (**sztahanovizmus**); a parasztság kényszerítése a **kolhozokba**.
- A lényeg › Bővebben › „Olaszország és Németország”:
  - [ ] A náci állam a **Harmadik Birodalom** nevet viselte (az első a Német-római Birodalom, 962–1806, a második a Német Császárság, 1871–1918). Fontos eszméje a **pángermanizmus**, vagyis hogy minden német egy államban éljen.
  - [ ] A náci állam eszközei: **propagandaminisztérium** (Goebbels), a szakszervezetek helyett **Német Munkafront**, a **Hitlerjugend** (az ifjúság ideológiai és katonai nevelése). A válságból a közmunkák (autópálya-építés), a fegyverkezés és az állami irányítású külkereskedelem (**Neuer Plan**, 1934) vezette ki az országot, a munkanélküliség gyorsan csökkent.
  - [ ] Mussolini címe **Duce** (vezér) volt, 1922 és 1943 között kormányzott.
  - [ ] Hitler terjeszkedése: 1935-ben a **Saar-vidék** népszavazással visszatért Németországhoz; 1936-ban létrejött a **Berlin–Róma tengely**; 1938-ban következett az Anschluss és a müncheni egyezmény; 1939 márciusában Hitler megszállta Csehországot (**Cseh–Morva Protektorátus**), Szlovákia német bábállam lett.
- Terms → Szereplők és fogalmak: pártállam; Hitlerjugend; pángermanizmus; Berlin–Róma tengely
- People → Szereplők és fogalmak: Joseph Goebbels (1897–1945; propagandaminiszter 1933–1945)
- Dates → Idővonal: 1922. december: A Szovjetunió megalakulása; 1935. január: A Saar-vidék népszavazással visszatér Németországhoz; 1936. október: A Berlin–Róma tengely létrejötte; 1939. március 15.: Hitler megszállja Csehországot (Cseh–Morva Protektorátus)

#### `vilaghaboruk-konszolidacio-kulturpolitika`

- A lényeg › Bővebben › „Gazdaság és társadalom”:
  - [ ] **Teleki Pál** első kormánya (1920–21): **Nagyatádi Szabó István** földreformja szerény földosztást hozott, a **numerus clausus** (1920) pedig az egyetemi felvételt a „népfajok” országos arányához kötötte, ami főleg a zsidó fiatalokat sújtotta. Teleki IV. Károly első visszatérési kísérlete (1921 tavasza) után lemondott.
  - [ ] Az „**őrségváltás**” jelszava, főleg az 1930-as években, a zsidó származású értelmiség háttérbe szorítását és új, „keresztény-nemzeti” középosztállyal való felváltását hirdette.
  - [ ] Bethlen politikai konszolidációja: a **Bethlen–Peyer-paktum** (1921) szerint az **MSZDP** legálisan működhetett, de lemondott a vasutasok, postások, közalkalmazottak és mezőgazdasági munkások szervezéséről, a kommunistákkal való kapcsolatról és a külföldi kormányellenes propagandáról. Az új választójog **cenzusos** lett (vagyoni és műveltségi feltételekhez kötött), és a nagyvárosokat kivéve **nyílt** szavazással választottak. Az eredmény a **korlátozott parlamentarizmus**: erős, nehezen leváltható kormánypárt és gyenge ellenzék.
  - [ ] Gazdasági konszolidáció: 1922-ben az ország belépett a **Népszövetségbe**, 1924-ben kb. 250 millió aranykorona értékű népszövetségi kölcsönt kapott. Szerkezetváltás indult: fejlődött a könnyűipar (textil-, konzervipar) és a villamosipar, a turizmus is (pl. a **lillafüredi** Palotaszálló). Az ország **agrár-ipari** országgá vált.
  - [ ] A kormánynak a **repatriáltakat** is el kellett helyeznie, vagyis az elcsatolt területekről menekülteket (a „vagonlakókat”).
  - [ ] Külpolitika: a kisantant és mögötte Franciaország szűkre szabta a mozgásteret. Az első áttörés az **olasz–magyar örökbarátsági szerződés** volt (1927).
  - [ ] Az 1930-as években: Gömbös Gyula **Nemzeti Munkaterve** (1932, 95 pontos, nagyrészt meg nem valósult program), Darányi Kálmán **győri programja** (1938 márciusa, egymilliárd pengős fegyverkezési és fejlesztési terv).
- A lényeg › Bővebben › „Az iskolarendszer a Horthy-korban”:
  - [ ] A korszak eszméi: **irredentizmus** és revízió; Klebelsberg **neonacionalizmusa**, amely a nemzet felemelkedését a kultúrán és az oktatáson keresztül, a **kultúrfölény** révén kereste; a **leventemozgalom** a fiúk kötelező testnevelési és katonai előképzése volt (1921-től).
- Terms → Szereplők és fogalmak: Bethlen–Peyer-paktum; cenzusos választójog; korlátozott parlamentarizmus; neonacionalizmus; leventemozgalom; repatriáltak; őrségváltás
- People → Szereplők és fogalmak: Nagyatádi Szabó István (1863–1924)
- Dates → Idővonal: 1927. április: Olasz–magyar örökbarátsági szerződés; 1932. október: Gömbös Nemzeti Munkaterve; 1938. március: A győri program (fegyverkezés)

#### `vilaghaboruk-masodik-vilaghaboru`

- A lényeg › Bővebben › „A hadszínterek”:
  - [ ] Előzmények: 1934-ben az ausztriai nemzetiszocialista puccs még kudarcot vallott. 1936-ban létrejött a **Berlin–Róma tengely**, 1938-ban következett az Anschluss és a müncheni egyezmény, 1939 márciusában pedig Csehország megszállása (**Cseh–Morva Protektorátus**). A sikerek oka a nyugati hatalmak **megbékítési politikája** (appeasement) volt.
  - [ ] A háború ürügye: Hitler követelte **Danzig** (Gdańsk) szabad várost és a „lengyel folyosón” át vezető utat. Szeptember 1-jén Németország, szeptember 17-én a Szovjetunió támadta meg Lengyelországot, a Molotov–Ribbentrop-paktum titkos záradéka szerint.
  - [ ] 1941 decemberében a németeket **Moszkva** előtt megállították: a villámháború első nagy kudarca a keleti fronton.
  - [ ] A Csendes-óceánon az USA a Midway-i csata (1942) után „**szigetről szigetre**” haladva szorította vissza Japánt. Afrikából a szövetségesek 1943 májusára kiszorították a német–olasz erőket. A nyugati szövetséges haderők főparancsnoka **Eisenhower** tábornok volt.
- A lényeg › Bővebben › „A háború vége és a felelősségre vonás”:
  - [ ] Új típusú háború: nem alakult ki állóháború, a front országokon és városokon vonult át. Tankok, repülőgépek, rakéták, végül atombomba; a városok bombázása tömegesen ölt meg civileket.
  - [ ] A népirtás lépései: a zsidók összeírása, megbélyegzése **sárga csillaggal**, **gettókba** zárása, majd **deportálása** marhavagonokban a **koncentrációs** és **megsemmisítő táborokba** (pl. **Auschwitz-Birkenau**). Ott a munkaképtelennek ítélteket (betegeket, időseket, gyerekeket) azonnal gázkamrába küldték. A táborokat az **SS** őrizte, a megszállt területeken a **Gestapo** (titkosrendőrség) vadászott rájuk. A többségi társadalom nagy része félt vagy közömbös maradt, de voltak, akik életük kockáztatásával mentették az üldözötteket (részletesen a Holokauszt leckében).
  - [ ] A győztesek a legyőzött országokban **Szövetséges Ellenőrző Bizottságot (SZEB)** állítottak fel; Magyarországon a szovjet elnök szava volt a döntő.
- Terms → Szereplők és fogalmak: koncentrációs tábor; megsemmisítő tábor (haláltábor); gettó; Gestapo; Szövetséges Ellenőrző Bizottság (SZEB)
- People → Szereplők és fogalmak: Dwight D. Eisenhower (1890–1969; amerikai elnök 1953–1961)
- Dates → Idővonal: 1936. október: A Berlin–Róma tengely létrejötte; 1939. március 15.: Csehország megszállása (Cseh–Morva Protektorátus); 1941. december: A németek vereségre Moszkva előtt

#### `vilaghaboruk-magyarorszag-haboruban`

- A lényeg › Bővebben › „Teleki és Kállay politikája”:
  - [ ] A revízió lépései: az **első bécsi döntés** (1938. november 2.) a Felvidék déli sávját juttatta vissza; 1939 márciusában Magyarország megszállta **Kárpátalját**; a **második bécsi döntés** (1940. augusztus 30.) Észak-Erdélyt a **Székelyfölddel** együtt adta vissza (Teleki-kormány); 1941 áprilisában, Jugoszlávia lerohanása után a **Bácska**, a **baranyai háromszög**, a **Muraköz** és a **Muravidék** következett (Bárdossy-kormány).
  - [ ] **Teleki Pál** politikája: a szélsőjobb visszaszorítása, nyitás a Nyugat felé, a német támogatás megtartása a revízióhoz, de a német befolyás csökkentése. 1939 szeptemberében **fegyveres semlegességet** hirdetett, nem engedte át a német csapatokat, és befogadta a lengyel menekülteket.
  - [ ] 1940 decemberében Magyarország **örökbarátsági szerződést** kötött Jugoszláviával. Amikor Hitler 1941 áprilisában magyar részvételt követelt a jugoszláviai hadjáratban, Teleki öngyilkos lett (április 3.).
  - [ ] A Szovjetunió elleni háborúval (1941. június 27.) Horthy és a tisztikar egy része a bolsevizmus elleni harc és a revízió miatt rokonszenvezett. A kezdeti német sikerek népszerűvé tették a háborút, a veszteségek és halálhírek nyomán viszont nőtt az elégedetlenség.
- A lényeg › Bővebben › „A háború vége Magyarországon”:
  - [ ] 1944. március 19-én a **Margaréta-hadművelettel** a németek megszállták Magyarországot. A politikát Hitler megbízottja, **Edmund Veesenmayer** irányította. A **Gestapo** és **Adolf Eichmann** különítménye a magyar csendőrséggel és hivatalokkal együttműködve deportálta a vidéki zsidóságot.
  - [ ] Moszkvában 1944. október 11-én aláírták az **előzetes fegyverszüneti egyezményt**, de Horthy október 15-i kiugrási kísérlete kudarcba fulladt.
  - [ ] Hadszínterek Magyarországon: a **debreceni páncéloscsata** (1944 októbere, a Hortobágy környékén), Budapest ostroma (1944 december – 1945 február), a Balaton és **Székesfehérvár** környéki harcok (1945 január–március, az utolsó nagy német ellentámadás).
  - [ ] A Vörös Hadsereg kettős szerepe: katonailag **felszabadította** az országot a német megszállás és a nyilas uralom alól, de **megszállóként** is viselkedett (erőszak, fosztogatás, elhurcolás **málenkij robotra**). A szovjet csapatok 1991-ig maradtak az országban.
  - [ ] Az embermentők közül kiemelkedik **Raoul Wallenberg** svéd diplomata, aki védleveleket adott ki, és védett házakat tartott fenn Budapesten.
- Terms → Szereplők és fogalmak: Gestapo; antiszemitizmus
- People → Szereplők és fogalmak: Raoul Wallenberg (1912–?); Adolf Eichmann (1906–1962)
- Dates → Idővonal: 1940. december 12.: Magyar–jugoszláv örökbarátsági szerződés; 1944. október 11.: Előzetes fegyverszüneti egyezmény Moszkvában

#### `vilaghaboruk-holokauszt`

- A lényeg › Bővebben › „Nyilas uralom és háborús bűnök”:
  - [ ] A nyilas uralom (1944. október 16-tól) eszméje, a **hungarizmus** mindenkit a „nemzetközösségnek” rendelt alá, és elvetette az egyéni jogokat. A vasútvonalak nagy része már használhatatlan volt, ezért a nyilasok a budapesti zsidókat helyben gyilkolták, sokukat a **Dunába lőtték**.
  - [ ] A háborús bűnök közé tartoztak a tömeges kivégzések is, például a lengyel tisztek lemészárlása **Katynban** (1940, a szovjet NKVD műve).
- A lényeg › Bővebben › „Embermentők és a többségi társadalom”:
  - [ ] A budapesti embermentők között volt **Giorgio Perlasca** olasz kereskedő, aki spanyol diplomatának kiadva magát mentett zsidókat, és **Slachta Margit** szerzetesnő, akinek rendje üldözötteket bújtatott.
  - [ ] A többségi társadalom nagy része félt vagy közömbös maradt.
- Terms → Szereplők és fogalmak: hungarizmus
- People → Szereplők és fogalmak: Giorgio Perlasca (1910–1992); Slachta Margit (1884–1974)

#### `hideghaboru-ketpolusu-vilag`

- A lényeg › Bővebben › „Az új világrend”:
  - [ ] A **nyugati tömb** a vasfüggönytől nyugatra fekvő demokratikus államok és az USA szövetsége volt (1947–1991). Közös vonásaik: köztársaság vagy alkotmányos monarchia, a **hatalmi ágak szétválasztása**, érvényesülő szabadságjogok, **piacgazdaság** bő árukínálattal, és széles **középosztály**.
  - [ ] A **keleti (szovjet) tömb** országaiban 1945 után előbb koalíciós „látszatdemokrácia” működött. A kommunisták **földosztással** nyerték meg a parasztságot, aztán lépésről lépésre felszámolták a többi pártot.
  - [ ] **Jugoszlávia** kivétel volt. **Tito** nem tűrte a szovjet irányítást, ezért **1948-ban** Sztálin szakított vele, és a keleti propaganda árulóként, az „imperialisták láncos kutyájaként” támadta. Jugoszlávia kommunista diktatúra maradt, de Moszkvától függetlenül.
  - [ ] A hidegháború első válságai közül kettő: **Irán** (1946), ahol a szovjet csapatok a megállapodás ellenére sem vonultak ki, és csak az USA és az ENSZ nyomására távoztak; és **Görögország**, ahol a kommunisták és a kormány polgárháborújában (1946–1949) az USA a **Truman-elv** alapján a kormányt segítette.
  - [ ] Az USA-ban a feketék egyenjogúságáért harcoló **polgárjogi mozgalmat** **Martin Luther King** vezette, erőszakmentes eszközökkel (1968-ban meggyilkolták).
- Terms → Szereplők és fogalmak: kapitalizmus
- People → Szereplők és fogalmak: Leonyid Brezsnyev (1906–1982; az SZKP vezetője 1964–1982); Martin Luther King (1929–1968)

#### `hideghaboru-rakosi-diktatura`

- A lényeg › Bővebben › „Az átmenet évei”:
  - [ ] Az **1945. novemberi** választást a **Független Kisgazdapárt** nyerte (57%), de a **Szövetséges Ellenőrző Bizottság (SZEB)** szovjet elnöke, **Vorosilov** marsall nyomására koalíciós kormány alakult, és a kommunisták megkapták a belügyminisztériumot (a rendőrséget).
  - [ ] A kommunista vezetők két csoportja: a **moszkoviták** (Rákosi, Gerő, Révai, Farkas Mihály) a Szovjetunióban töltötték a Horthy-korszakot, és élvezték Moszkva bizalmát; a **hazai kommunisták** (pl. Rajk László, Kádár János) illegalitásban szervezkedtek.
  - [ ] A **szalámitaktika** eszközei a vezetők elleni lejárató kampány, a beépített emberek és a koholt vádak voltak. Az 1946 márciusában alakult **Baloldali Blokk** (MKP, SZDP, Nemzeti Parasztpárt és a szakszervezetek) kikényszerítette a jobboldali kisgazda képviselők kizárását. 1947 elején „köztársaság-ellenes összeesküvés” vádjával kisgazda politikusokat tartóztattak le.
  - [ ] Az **MKP** a kékcédulás csalással is csak kb. 22%-ot ért el 1947-ben, a demokratikus pártok együtt többségben maradtak: a kommunista hatalomátvétel tehát nem a választók döntése volt.
  - [ ] **1948 júniusában** a kommunista és a szociáldemokrata párt egyesüléséből létrejött a **Magyar Dolgozók Pártja (MDP)** Rákosi vezetésével. Ez lett az **állampárt**: az egyetlen ténylegesen működő párt, amely minden hatalmat a kezében tartott.
  - [ ] Gazdaság: a hároméves terv (1947–1949) után az első **ötéves terv** (1950–1954) az erőltetett nehézipart fejlesztette. Szocialista iparvárosok épültek: **Sztálinváros** (ma Dunaújváros), és ide sorolják **Leninvárost** (ma Tiszaújváros) is, bár ez a nevet csak 1970-ben kapta.
- A lényeg › Bővebben › „A Rákosi-rendszer mindennapjai”:
  - [ ] A diktatúra eszközei: Rákosi **személykultusza**, állandó **ellenségkeresés** („kulák”, „klerikális reakció”, „imperialista ügynök”), az **ifjúság ideológiai átnevelése** (úttörőmozgalom, DISZ), a **teljes foglalkoztatottság** (mindenkinek kötelező volt dolgozni, de alacsony bérért).
- Terms → Szereplők és fogalmak: állampárt; személykultusz; kommunizmus; Baloldali Blokk; kirakatper; teljes foglalkoztatottság
- Dates → Idővonal: 1948. június: Az MKP és az SZDP egyesülése: létrejön a Magyar Dolgozók Pártja (MDP)

#### `hideghaboru-1956`

- A lényeg › Bővebben › „Az előzmények és a forradalom”:
  - [ ] Nemzetközi háttér: 1955-ben az **NSZK** a **NATO** tagja lett, erre válaszul alakult meg a **Varsói Szerződés**. 1956 februárjában az SZKP **XX. kongresszusán** **Hruscsov** titkos beszédben leleplezte Sztálin bűneit.
  - [ ] 1956 tavaszán hivatalosan is elismerték, hogy a **Rajk-per** koholt vádakon alapuló **kirakatper** volt. Júliusban Rákosit leváltották, utóda **Gerő Ernő** lett. **Rajk László újratemetése** (1956. október 6.) százezres néma tüntetéssé vált.
- A lényeg › Bővebben › „A forradalom napjai”:
  - [ ] Október 23-án a tüntetők a **Petőfi-szobortól** a **Bem-szoborhoz** vonultak. A kivágott közepű **lyukas zászló** a forradalom jelképe lett. A tömeg egy része a Parlamenthez ment, más része a **Városligetben** ledöntötte a Sztálin-szobrot.
  - [ ] A fegyveres felkelők fő központjai: Pesten a **Corvin köz** és a **Tűzoltó utca**, Budán a **Széna tér**.
  - [ ] Október 25-én, a Kossuth téri sortűz napján Gerőt leváltották, és **Kádár János** lett a párt első titkára.
  - [ ] A **szuezi válság** (október 29-től) lekötötte a nyugati nagyhatalmak figyelmét, és az USA jelezte, hogy nem avatkozik be Magyarországon. Ez szabad kezet adott a Szovjetuniónak a november 4-i támadáshoz.
- Terms → Szereplők és fogalmak: lyukas zászló
- People → Szereplők és fogalmak: Nyikita Hruscsov (1894–1971; az SZKP első titkára 1953–1964)
- Dates → Idővonal: 1956. február: Az SZKP XX. kongresszusa: Hruscsov leleplezi Sztálin bűneit; 1956. október 6.: Rajk László újratemetése – néma tömegtüntetés; 1956. október 29.: A szuezi válság kezdete (Izrael megtámadja Egyiptomot)

#### `hideghaboru-kadar-korszak`

- A lényeg › Bővebben › „A „puha diktatúra” mindennapjai”:
  - [ ] Az **új gazdasági mechanizmus** (1968) fő kidolgozója **Nyers Rezső** volt, a bevezetéskor **Fock Jenő** volt a miniszterelnök. A merev tervutasítás helyett a vállalatok és a téeszek nagyobb önállóságot kaptak, és reálisabb terveket készítettek. Az ellátás javult, de **Brezsnyev** és a hazai keményvonalasok nyomására a reformot 1972–73-tól visszafogták.
  - [ ] Az **olajválságok** (1973, 1979) után a nyugati országok korszerűsítették gazdaságukat, a szocialista tömb azonban nem. Magyarország nyugati hitelekből tartotta fenn az életszínvonalat, ahelyett hogy fejlesztett volna. Az adósság gyorsan nőtt, a kamatokra is új hitel kellett (**adósságspirál**). 1982-ben az ország belépett az **IMF**-be (Nemzetközi Valutaalap).
  - [ ] Társadalom: a **GYES** (gyermekgondozási segély, 1967) a gyermekvállalást ösztönözte, és bővült a bölcsőde- és óvodahálózat. Közben nőtt a válások, az **alkoholizmus** és az **öngyilkosságok** száma, 1981-től pedig csökkent az ország népessége.
  - [ ] Életmód: **panellakások** a lakótelepeken, háztartási gépek (hűtő, mosógép, tévé), nyári üdülés, úttörőtáborok. Ekkor épültek az első **autópálya**-szakaszok is.
  - [ ] A rendszer bukása (részletesen a Rendszerváltoztatás leckében): Kádárt 1988 májusában leváltották. 1989 januárjában **Pozsgay Imre** népfelkelésnek nevezte 1956-ot. **Június 16-án** a **Hősök terén** újratemették Nagy Imrét és társait, itt mondott beszédet **Orbán Viktor**. Júliusban a Legfelsőbb Bíróság hatályon kívül helyezte az ítéleteket, ugyanazon a napon halt meg Kádár János. **1989. október 23-án** a **Kossuth téren** kikiáltották a Magyar Köztársaságot.
- Terms → Szereplők és fogalmak: GYES (gyermekgondozási segély); tervgazdálkodás
- People → Szereplők és fogalmak: Fock Jenő (1916–2001; miniszterelnök 1967–1975); Leonyid Brezsnyev (1906–1982; az SZKP vezetője 1964–1982); Orbán Viktor (szül. 1963)
- Dates → Idővonal: 1967: A GYES bevezetése; 1973: Az első olajválság; a reform visszafogása; 1989. június 16.: Nagy Imre és társai újratemetése a Hősök terén; 1989. október 23.: A Magyar Köztársaság kikiáltása a Kossuth téren

#### `hideghaboru-ketpolusu-vilag-felbomlasa`

- A lényeg › Bővebben › „A Nyugat átalakulása”:
  - [ ] Az **olajválságok** (1973, 1979) idején az arab olajtermelő országok drasztikusan emelték az árakat. A nyugati országok takarékossággal és korszerűsítéssel alkalmazkodtak, a keleti tömbben elmaradtak a reformok, és az országok eladósodtak.
  - [ ] A nyugati politikát az 1980-as években **Ronald Reagan** és **Margaret Thatcher** brit miniszterelnök kemény szovjetellenes, piacpárti irányvonala jellemezte. A hidegháború **George Bush** (id.) amerikai elnök idején ért véget (máltai csúcstalálkozó, 1989).
  - [ ] A **hippimozgalom** (1960-as évek) fiataljai elutasították a fogyasztói társadalom értékeit, békét és szabadságot hirdettek, és tiltakoztak a vietnami háború ellen.
- A lényeg › Bővebben › „A Szovjetunió és az enyhülés”:
  - [ ] **Brezsnyev** korszaka (1964–1982) a „**pangás**” időszaka volt: a vezetés elutasította a reformokat, és részben visszatértek a sztálini vonások.
  - [ ] Lengyelországban **Gdańskban** 1970-ben véresen leverték a munkások sztrájkját. 1980-ban itt alakult meg a **Szolidaritás** független szakszervezet, vezetője **Lech Wałęsa** volt.
  - [ ] **Kína** 1949-től **Mao Ce-tung** vezetésével kommunista állam lett, de az 1960-as évektől szembefordult a Szovjetunióval, így a keleti tábor sem volt egységes.
- A lényeg › Bővebben › „A kelet-európai rendszerváltások”:
  - [ ] **Csehszlovákia** 1993. január 1-jén békésen kettévált **Csehországra** és **Szlovákiára**.
  - [ ] Jugoszlávia sokszínű ország volt etnikailag, vallásilag (ortodox, katolikus, muszlim) és kulturálisan (cirill és latin betű). 1991-ben kivált **Szlovénia** és **Horvátország**, majd **Macedónia** és **Bosznia-Hercegovina**, Szerbia és **Montenegró** együtt maradt. A **délszláv háború** (1991–1995) volt a felbomlás legvéresebb része.
- Terms → Szereplők és fogalmak: olajválság; pangás
- People → Szereplők és fogalmak: Margaret Thatcher (1925–2013; brit miniszterelnök 1979–1990); George Bush (id.) (1924–2018; amerikai elnök 1989–1993); Mao Ce-tung (1893–1976)
- Dates → Idővonal: 1973: Az első olajválság; 1993. január 1.: Csehszlovákia kettéválása (Csehország és Szlovákia)

#### `hideghaboru-rendszervaltoztatas`

- A lényeg › Bővebben › „Az átalakulás évei”:
  - [ ] A rendszerváltás után a **népszuverenitás** kétféleképpen érvényesül: közvetlenül **népszavazással**, közvetve a választott képviselők által.
  - [ ] A „**négyigenes népszavazást**” (1989. november 26.) az SZDSZ és a Fidesz kezdeményezte. Eredménye szerint a köztársasági elnököt csak a parlamenti választások után választják meg, így elmaradt Pozsgay Imre közvetlen megválasztása.
  - [ ] Gazdasági következmények: a **KGST** felbomlásával (1991) a kivitel Nyugat felé fordult, és Németország lett a legfontosabb partner. A **privatizáció** sok visszaéléssel járt. A kötött árak megszűnésével megjelent az **infláció** és a **munkanélküliség**, ez főleg az idősebb és a képzetlen munkavállalókat sújtotta. Beáramlott a külföldi tőke (bankok, üzemek), a téeszek többsége felbomlott.
  - [ ] Társadalom: a pártszervezetek kiszorultak a munkahelyekről, az egyházak szabadon működhettek, és sok civil szervezet alakult.
- A lényeg › Bővebben › „A Kádár-rendszer válsága”:
  - [ ] Nagy Imre és társai újratemetése (1989. június 16.) a **Hősök terén** volt. A köztársaságot **1989. október 23-án** a Parlament erkélyéről, a **Kossuth térre** kiáltották ki.
- Terms → Szereplők és fogalmak: népszavazás
- Dates → Idővonal: 1989. november 26.: A „négyigenes” népszavazás

#### `jelenkor-alaptorveny-europai-unio`

- A lényeg › Bővebben › „Az Európai Unió”:
  - [ ] Az **Európai Tanács** (a tagállamok állam- vagy kormányfői) az EU csúcsszerve, amely a fő politikai irányokat jelöli ki. Az **Európai Unió Tanácsa** (a szakminiszterek, témánként változó összetételben) az Európai Parlamenttel együtt fogadja el a jogszabályokat.
  - [ ] A Tanács gyakran **minősített többséggel** dönt: a tagállamok legalább 55%-ának (27-ből 15-nek) kell támogatnia a javaslatot, **és** ezeknek együtt az EU népességének legalább 65%-át kell képviselniük.
  - [ ] Az uniós költségvetésből a **regionális** és **kohéziós** támogatások a fejletlenebb térségek felzárkózását segítik (pl. utak, környezetvédelem, munkahelyteremtés), a **közös agrárpolitika** a vidéki életforma megtartását szolgálja. A fejlettebb országok **nettó befizetők** (a legnagyobb Németország), a kevésbé fejlettek nettó haszonélvezők, de a befizetők cégei az ő piacaikon is terjeszkednek.
- A lényeg › Bővebben › „A választási rendszer és az intézmények”:
  - [ ] Az Alaptörvény szerinti **állampolgári kötelességek**: **közteherviselés** (adófizetés), **honvédelmi kötelezettség**, a szülők kötelessége gyermekeik iskoláztatása, a nagykorú gyermekeké pedig rászoruló szüleikről gondoskodni.
  - [ ] Az **alapvető jogok biztosának** két helyettese van: az egyik a jövő nemzedékek érdekeit, a másik a hazai nemzetiségek jogait védi.
  - [ ] Az **Alkotmánybírósághoz** fordulhat a köztársasági elnök (még a törvény kihirdetése előtt), a Kormány, a képviselők egynegyede, a Kúria elnöke, a legfőbb ügyész, az alapvető jogok biztosa, valamint bárki, akit alaptörvény-ellenes jogszabály alkalmazása miatt jogsérelem ért (alkotmányjogi panasz).
- Terms → Szereplők és fogalmak: minősített többség (EU); nettó befizető

#### `jelenkor-hataron-tuli-magyarok-nemzetisegek`

- A lényeg › Bővebben › „A határon túli magyarság”:
  - [ ] Csehszlovákiában a **reszlovakizáció** során (1946–1948) sok magyar szlováknak vallotta magát, hogy elkerülje a kitelepítést és a jogfosztást. A kitelepítetteknek ingóságaik nagy részét hátra kellett hagyniuk.
  - [ ] A szovjet típusú diktatúrák kiépülése után a nyílt üldözés enyhült, de a határon túli magyarok kiszolgáltatottak maradtak.
  - [ ] A **délszláv háború** (1991–1995) idején sok vajdasági magyar Magyarországra költözött. A vajdasági magyarság száma azóta is erősen csökken.
- A lényeg › Bővebben › „Nemzetiségek és romák Magyarországon”:
  - [ ] A **romák** nem egységes csoport: foglalkozásuk, helyzetük és lakóhelyük szerint is különböznek. A rendszerváltás után a szakképzetlen roma munkavállalók tömegesen veszítették el munkájukat. A szegénység, az alacsony iskolázottság és a diszkrimináció ma is fontos belpolitikai kérdés, a felzárkózás kulcsa az oktatás.
- Terms → Szereplők és fogalmak: reszlovakizáció

## Appendix B. `ellenorizetlen`, per lesson (verbatim)


**`okor-athen-demokracia`** (0) – none

**`okor-gorog-romai-epiteszet`** (0) – none

**`okor-zsido-vallas-keresztenyseg`** (0) – none

**`kozepkor-iszlam-arab-hoditas`** (0) – none

**`kozepkor-uradalom-es-varos`** (1)
- A magyar szabad királyi városok példái (Buda, Pozsony, Kassa) – általánosan ismert, de ebben a körben sem sikerült webes forrással igazolni (a Genova–levantei kereskedelem részt igazoltuk).

**`kozepkor-egyhaz-szerzetesseg`** (0) – none

**`kozepkor-epiteszeti-stilusok`** (1)
- Webes forrással nem ellenőrzött: a dongaboltozat, keresztboltozat, humanizmus és perspektíva fogalmak meghatározása (tanári diából és tankönyvi ismeretből, saját szavakkal); a reneszánsz képzőművészet jellemzői.

**`kozepkor-honfoglalas-kalandozasok`** (2)
- A vérszerződés tartalma (Álmos fejedelemmé választása) Anonymus krónikás hagyományán alapul; webes forrással nem ellenőriztem, ezért a szöveg hagyományként említi.
- Őshaza/Magna Hungaria (Urál-vidék) és az eredetmondák (csodaszarvas, turulmonda) tanári és tankönyvi hagyomány; webes forrással nem ellenőriztem, ezért a szöveg hagyományként említi.

**`kozepkor-allamalapitas`** (4)
- Az Intelmek idézetének pontos magyar fordítási szövege (több fordítás létezik); webes forrással nem vetettem össze.
- A vármegye nemesi vármegyévé alakulásának ideje (13–14. század) általános tankönyvi megállapítás, külön nem ellenőriztem.
- A tanár (és a tankönyvek) szerint összesen 10 egyházmegye (2 érsekség + 8 püspökség), a királyi birtok 2/3-a: az angol Wikipédia „legalább egy érsekség, hat püspökség” adatot ad, a 2/3 arányt nem erősíti meg, ezért a leckébe nem írtam be számot.
- Webes forrással nem ellenőrzött, tanári diából és tankönyvi ismeretből átvett tételek: a várispánság, várjobbágyok és várnép fogalma; az 1038–1077-es időkeret a trónviszályok korára; a primogenitúra/szeniorátus magyarázata saját szavakkal.

**`kozepkor-aranybulla-tatarjaras`** (2)
- A tanár diája szerint 1267-ben székesfehérvári törvénynapokon, megyénként választott követekkel képviseltethették magukat a szerviensek; az angol Wikipédia esztergomi találkozót említ, ezért ezt a részletet nem vettem be.
- Webes forrással nem ellenőrzött: a regálé fogalmának meghatározása (tanári diából és tankönyvi ismeretből, saját szavakkal); a „szerviensek helyzete a nemesség felé közeledik” megfogalmazás az 1267-es tételnél.

**`kozepkor-anjou-karoly`** (3)
- A harmincad pontos mértéke („harmincadrésze körüli”) tankönyvi magyarázat, külön nem ellenőrizve. (A kapuadó porta-meghatározása ellenőrizve.)
- A tanár diája szerint a Bécset elkerülő kereskedelmi út terve „sikertelen” volt; a webes források csak a megállapodást említik, a végeredményt nem ellenőriztem, ezért a leckében csak a megállapodás szerepel.
- A banderiális hadsereg és a nemesfém-monopólium részletei a tanári diából: az en.wikipedia nem említi, külön forrással nem ellenőriztem; a lecke csak a bányabér harmadát állítja (1327, ellenőrizve).

**`kozepkor-hunyadiak-torokellenes-harcok`** (2)
- A janicsár és a szpáhi definíciója és a „füstpénz” elnevezés („füst” = háztartás) tankönyvi tudás; a háztartásonkénti adózás (1467) ellenőrizve.
- A „központosított rendi monarchia” fogalmának meghatározása a tanári diából és tankönyvi ismeretből, saját szavakkal; webes forrással nem ellenőriztem.

**`koraujkor-felfedezesek-korai-kapitalizmus`** (2)
- Spanyolország egyesítésének (Kasztília–Aragónia, 1479) évszámát nem vettük fel.
- Nem ellenőrizve webes forrással (tanári anyag és tankönyvi alapismeret): az 1453-as Konstantinápoly-elfoglalás hatása a levantei kereskedelemre és az itáliai városokra; a gentry/yeoman fogalma; a konkvisztádor fogalma; a karavella, iránytű, asztrolábium szerepe a Tengerész Henrik-féle vállalkozásokban.

**`koraujkor-reformacio-katolikus-megujulas`** (1)
- Nem ellenőrizve webes forrással (tanári anyag és tankönyvi alapismeret): szekularizáció, Index és inkvizíció, peregrináció fogalma; a két szín alatti áldozás az evangélikusoknál; a hugenották fogalma; a tridenti zsinat és a jezsuiták kapcsolata a „hibák” között.

**`koraujkor-mohacs-harom-reszre-szakadas`** (2)
- Buda elfoglalásának pontos napját (a tanár: 1541. aug. 29.) nem vettük fel, a webes forrás szerint az augusztus 21-i csata után szállták meg.
- Nem ellenőrizve webes forrással (tanári anyag és tankönyvi alapismeret): rákosi végzés (1505) és a Habsburg–Jagelló szerződés (1515) tartalma, Werbőczy Hármaskönyvének 1514-es dátuma, Szondi György és Drégely, Temesvár/Szolnok 1552, haradzs, rendi dualizmus és a központi hivatalok, végvári vitézek.

**`koraujkor-erdely`** (2)
- A Kápolnai unió (1437) a tanári anyagban szerepel, de webes forrással nem sikerült igazolni, ezért nem vettük fel.
- Nem ellenőrizve webes forrással (tanári anyag, tankönyvi alapismeret): a székelyek katolikus, a magyarok református többsége, a szultáni megerősítés (athnamé) és évi adó részletei, a II. Rákóczi György-féle lengyel hadjárat, az Apafi-kor.

**`koraujkor-rakoczi-ujranepesules`** (3)
- A kuruc rézpénz elértéktelenedését a javítási útmutató csak „saját pénzverés” és finanszírozási nehézség formában említi.
- Nem ellenőrizve webes forrással (tanári anyag): az Újszerzeményi Bizottság működésének részletei (fegyverváltság, igazolás), a vetési és gyulai pátens (1703), a sárospataki országgyűlés (1708), a szatmári béke vallásszabadság- és bizottságmegszüntető pontja, a tokaj-hegyaljai felkelés (1697), az újranépesülés gazdasági következményei (kapásnövények, vetésforgó), a nemzetiségek jellemzői (csonka társadalom), Nagyharsány mint a 2. mohácsi csata helyszíne, a Temesköz 1699-es sorsa.
- Eltérés: en.wikipedia szerint 1787-re kb. 8 millió; a tanári anyag és az OH-TOR10TB tankönyv (107–108. o.) szerint a század végére megkétszereződött, megközelítve a 10 milliót – nálunk ez utóbbi szerepel.

**`koraujkor-alkotmanyos-allamok-felvilagosodas`** (1)
- Nem ellenőrizve webes forrással (tanári anyag/tankönyvi alapismeret): Voltaire deizmusa, a toryk és whigek társadalmi háttere, a 1789. augusztus 4-i „csodák éjszakája”, a közteherviselés és a Szent Szövetség részletei, a Montesquieu-féle cenzusos képviseleti rendszer.

**`koraujkor-maria-terezia-ii-jozsef`** (5)
- A vámrendelet évszáma (1754) webes forrással nem igazolt (közismert tankönyvi adat); a többi rendelet évszáma és a visszavonás három kivétele ellenőrizve (lásd forrasok).
- A kerületi beosztás és a nemesség összeírása miatti tiltakozás részleteit külön nem ellenőriztem.
- Nem vettük fel, mert webes forrással nem igazoltuk (tanári anyag): a Carolina Resolutio (1731), a Szent Korona Budára vitele (1790), a „jobbágy” elnevezés eltörlése és a szabad házasodás a jobbágyrendeletben, a Ratio Educationis részletei (tanári képesítés, új tantárgyak, jobbágygyerekek iskoláztatása), az úrbéri rendelet földtípusai (úrbéres és majorsági), a koporsós temetés eltörlése.
- Eltérés: az en.wikipedia II. József-szócikke a jobbágyság eltörlését 1781-re teszi, a magyar tankönyvi (és a lecke) évszám 1785 – a magyar kerettantervi adatot tartjuk.
- A tanári lista „vetési pátens” fogalmát egyik általam ismert forrásban sem tudtam azonosítani, ezért nem vettem fel.

**`ujkor-uj-eszmek`** (1)
- A nemzetek gazdagsága 1776-os megjelenése: közismert adat, ebben a futásban külön webes ellenőrzés nélkül.

**`ujkor-ipari-forradalom`** (2)
- A tanár az ipari forradalom kezdetét az 1780-as évekre teszi, a leckénk kb. 1760-ra (watti gőzgép 1769); a kettő a szakirodalomban egyaránt elfogadott, nem hiba.
- Ellenőrizetlen (webes megerősítés nélkül, tanári diából/közismeretből): 1881 (budapesti telefonközpont, Puskás Tivadar), Fulton, Bessemer, Siemens, Martin, Otto, Galamb József, Bell szerepe, 1689-es jognyilatkozat, bekerítések.

**`ujkor-reformkor`** (4)
- Életévek (Wesselényi, Kölcsey, József nádor nádorsága) és Széchenyi „legnagyobb magyar” jelzője: közismert adatok, külön webes ellenőrzés nélkül.
- Kossuth 1847-es Pest megyei követsége: közismert, külön nem ellenőrzött.
- Dessewffy Emil életévei nincsenek megadva.
- Ellenőrizetlen (webes megerősítés nélkül): Batthyány, Eötvös, Petőfi életévei, Pest–Vác vasút 1846, Wesselényi pere 1834, 1790/91-es törvény részletei, a jakobinus kivégzettek pontos száma (a Wikipedia-oldal szövege nem egyértelmű; a tanári dia szerint öten).

**`ujkor-1848-forradalom-aprilisi-torvenyek`** (3)
- A 12 pont teljes felsorolása (közkincs dokumentum, emlékezet alapján összefoglalva, nem szó szerint).
- Kossuth (pénzügy) és Széchenyi (közlekedés) miniszteri tárcái, a márciusi ifjak névsora (Jókai, Vasvári, Irinyi), életévek: közismert, külön webes ellenőrzés nélkül.
- Szemere és Mészáros életévei, a március 14-i felsőházi elfogadás részletei: tanári anyagból átvett/közismert adat, webes ellenőrzés nélkül.

**`ujkor-szabadsagharc`** (4)
- A Függetlenségi nyilatkozat helyszíne a debreceni református nagytemplom, és hogy Görgei az orosz csapatok előtt tette le a fegyvert (az angol szócikk csak annyit ír, hogy a csapatok többnyire az oroszok előtt adták meg magukat): közismert, de ebben a futásban szó szerint nem igazolt.
- A nemzetiségi törvény Szegeden való elfogadása: a dátum igazolt, a helyszín nem.
- Móga, Dembinszki, Windisch-Grätz életévei nincsenek megadva; a bankjegy-kibocsátás pontos dátumát nem közöljük (a tanár június 17-et ír, ellenőrizetlen).
- Tanári dia: Batthyány május 16-i honvédség-rendelete: közismert, webes ellenőrzés nélkül.

**`ujkor-polgari-nemzetallam-marxizmus`** (3)
- Az USA déli államaiban kialakult faji szegregáció részletei (az angol szócikk-kivonat nem tárgyalta).
- Az olasz egység Piemont vezetésével, a 19. század közepén – évszám nélkül, külön ellenőrzés nélkül.
- III. Napóleon és I. Vilmos életévei, 1898 (OSZDMP): a tanári anyagban szerepelnek, külön nem ellenőriztem őket.

**`ujkor-kiegyezes-dualista-allam`** (3)
- Tisza István életévei és miniszterelnöki évei (itt csak „20. század eleje”), a főrendiház/képviselőház elnevezés, valamint hogy a titkos szavazás csak néhány városban érvényesült: közismert, ebben a futásban külön nem ellenőrzött.
- A Magyarországi Szociáldemokrata Párt alapításának éve – szándékosan kimaradt.
- Tanári diából, webes megerősítés nélkül: felirati és határozati irányzat (Deák, Teleki László) és az 1861-es országgyűlés, a Bach-korszak részletei, Schwarzenberg/Windisch-Grätz elképzelései, Kossuth dunai konföderációs terve (1862), a húsvéti cikk részletei.

**`ujkor-dualizmus-gazdasag-tarsadalom`** (6)
- Weiss Manfréd csepeli gyárának története (konzervgyárból hadiipari üzem) és életévei – a webes oldal nem volt elérhető.
- Semmelweis Ignác életévei és felfedezésének leírása – közismert, külön webes ellenőrzés nélkül.
- A népiskolai törvény tankötelezettségi korhatára (6–12 év): a jogtár-hivatkozás megvan, a szöveget ebben a futásban nem olvastuk el.
- A MÁV szerepe a vasutak államosításában, az iparfejlesztési törvények és a fiumei kikötő fejlesztése – évszám nélkül szerepelnek, külön nem ellenőrzött.
- A Millennium kapcsán a földalatti vasút említése; Herzl Tivadar szerepe (emelt lexika) – közismert, külön nem ellenőrzött.
- Tanári diából, webes megerősítés nélkül: kamatbiztosítási törvény, védvámrendszer, hitbizomány/társadalmi rétegek, Fővárosi Közmunkák Tanácsa, 1873, tiszaeszlári per (1883), memorandumper (1892–94), Lex Apponyi (1907).

**`vilaghaboruk-elso-vilaghaboru`** (2)
- Három császár szövetsége (1873) – nem ellenőriztem, ezért nem vettem fel.
- Bismarck és Clemenceau életrajzi évei (általános ismeret, külön forrással nem ellenőrizve).

**`vilaghaboruk-forradalmak-1918-1920`** (3)
- A KMP alapításának pontos napja (1918. november 24.) nincs a leckében – csak „1918 novemberében” szerepel.
- Az a tétel, hogy a tanácsköztársaság a társadalmasított földet nem osztotta fel a parasztok között, általánosan elfogadott tankönyvi tény; a webes forrás csak a 40 ha feletti birtokok társadalmasítását igazolta közvetlenül.
- Hadik és Linder életévei (általános ismeret, nem ellenőrizve).

**`vilaghaboruk-trianon`** (4)
- A vörös térkép elkészítésének pontos éve és a kisantant szerződéseinek pontos dátumai nem szerepelnek a leckében (csak „1920–1921”).
- A területveszteség pontos km²-adata a Trianon előtti országra (Horvátország nélkül) nem ellenőrzött, ezért kerekítve („kb. kétharmad”) szerepel.
- A Trianon utáni menekültek száma („több százezer”) és a „Nem, nem, soha!” jelszó nem webes forrással ellenőrzött.
- A tanári diák szerint Trianon „12 feladat, esszé, szóbeli” anyag: nem ellenőriztem külön, a követelmény szövegét sem idéztem hozzá.

**`vilaghaboruk-totalis-diktaturak`** (2)
- A szereplők életévei, Mussolini 1922-es hatalomra jutása, a NEP 1921-es bevezetése, Himmler SS-vezetői szerepe és az NKVD megnevezése nem webes forrással külön ellenőrzött, általánosan ismert adatok.
- A fasizmus kezdeti fajelmélet-mentessége (tanári dia): nem ellenőriztem, ezért nem vettem fel.

**`vilaghaboruk-konszolidacio-kulturpolitika`** (4)
- Klebelsberg iskolaépítési programjának pontos számadatai (tantermek, tanítói lakások száma) a források eltérése miatt nem szerepelnek, csak „több ezer” jelleggel utal rá a lecke.
- Weiss Manfréd, Richter Gedeon és Szent-Györgyi életévei nem webes forrással ellenőrzött, általánosan ismert adatok.
- Szálasi életévei (általános ismeret).
- A bolettarendszer, a Márciusi Front, a biatorbágyi merénylet (1931), Károlyi Gyula kormánya (1931–32), a római jegyzőkönyvek (1934) és a bledi egyezmény: a tanári anyagban szerepelnek, külön nem dolgoztam fel őket (az 5.5-ös követelmény az 1920-as évekről szól).

**`vilaghaboruk-masodik-vilaghaboru`** (3)
- De Gaulle Szabad Franciaország mozgalmának és Mussolini 1943-as bukásának részletei, valamint a szereplők életévei nem webes forrással külön ellenőrzött, általánosan ismert adatok.
- A sztálingrádi csata befejezésének napja (február 2.) a webes forrásban csak „1943. február elején”-ként szerepelt.
- Kölcsönbérleti törvény (1941. március), Eisenhower szerepe a marokkói partraszállásban, porajmos, a SZEB megalakulása, a balti államok 1940-es szovjet megszállása, Pétain/Rommel/Montgomery életévei: nem ellenőrzött, ezért nem vagy csak életévként (általános ismeret) szerepelnek.

**`vilaghaboruk-magyarorszag-haboruban`** (6)
- Bajcsy-Zsilinszky Endre kivégzésének körülményei, Szálasi és Veesenmayer életévei, valamint az Árpád-vonal leírása nem webes forrással ellenőrzött, általánosan ismert adatok.
- A Szolyva gyűjtőtáborra (lexika) és az 1944–1945-ös délvidéki/erdélyi magyarellenes atrocitások áldozatszámaira vonatkozó adatokat nem ellenőriztük, ezért számadat nélkül szerepelnek.
- A Duna-hidak felrobbantásának részletei nem webes forrással ellenőrzöttek.
- A tanári diák szerint a második zsidótörvény 6%-os kvótát és az első vallási alapú meghatározást tartalmazott: az USHMM-forrás ezt nem erősítette meg, nem vettem fel.
- Lakatos Géza hivatali idejének kezdete (aug. 29.) a Sztójay-oldal szerint ellenőrzött, a vége (okt. 16.) a tanári dián szerepel.
- A tanári vázlat szerint a müncheni konferencia 1939-ben volt; helyesen 1938. szeptember 29–30. A vázlat szerint a szovjet csapatok 1989-ig maradtak; a kivonulás 1991 júniusában fejeződött be. A leckében a helyes adatok szerepelnek.

**`vilaghaboruk-holokauszt`** (3)
- A kb. 1,5 millió gyermekáldozat, az április 16-i magyar emléknap, az 1948-as népirtás-egyezmény, Eichmann 1960-as elfogása, Dánia mentőakciója, Wallenberg, Apor Vilmos (születési év) és Richter Gedeon életrajzi adatai, valamint Treblinka mint haláltábor nem webes forrással külön ellenőrzött, általánosan ismert adatok.
- A tanári diák Alapy Gáspárt (komáromi polgármester) és a sárga csillag 1941. szeptember 19-i bevezetését említik: nem ellenőriztem, ezért nem vettem fel.
- Eichmann és Szenes Hanna életévei: Szenes Wikipedia-forrásból; Eichmann életévei általános ismeret.

**`hideghaboru-ketpolusu-vilag`** (5)
- Hruscsov szerepe a berlini fal jóváhagyásában és Kennedy tengeri zárlata Kuba ellen: általánosan ismert, de külön forrással nem ellenőriztük.
- Ausztria semlegessége (1955-ös államszerződés) – a példafeladatban; külön nem ellenőrizve.
- Az űrhajós neve (Armstrong) az Apollo–11-nél: a forrás csak az évet és az eseményt igazolta, ezért nem szerepel név.
- A Hruscsov jóváhagyta a berlini falat állítás továbbra is külön nem ellenőrzött.
- A tanári vázlat szerint Görögországban az USA flottája szorította vissza a szovjet haderőt. Ez pontatlan: Görögországban nem állt szovjet haderő, a polgárháborúban az USA a Truman-elv alapján pénzzel és fegyverrel segítette a kormányt. Ezért nem vettem át.

**`hideghaboru-rakosi-diktatura`** (6)
- Vorosilov a magyarországi SZEB elnöke volt – a név a kerettantervi lexikában szerepel, a tisztséget külön forrással nem ellenőriztük.
- A szerzetesrendek feloszlatásának évét (1950 vagy 1948) a források eltérően adják meg, ezért évszám nélkül szerepel.
- Sulyok Dezső (lexika) szerepét nem sikerült ellenőrizni, ezért kimaradt a személyek közül.
- A B-listázás A/B/C kategóriái, az államosítási hullámok pontos dátumai, a Ratkó-korszak részletei, Hegedűs András, Nagy Ferenc lemondásának körülményei: a tanári anyagban szerepelnek, külön nem dolgoztam fel őket.
- A tanári lista a „fekete Volgát” az ÁVH autójaként említi. A Volga típust azonban csak 1956-tól gyártották, a „fekete Volga” későbbi városi legenda, ezért a leckébe nem vettem át.
- A tanári vázlat a forint bevezetését 1946 februárjára teszi. A helyes dátum 1946. augusztus 1. (februárban a köztársaságot kiáltották ki), ezért a lecke dátuma maradt.

**`hideghaboru-1956`** (2)
- Iván Kovács László és Pongrátz Gergely szerepe (Corvin közi parancsnokok) – a nevek a kerettantervi lexikából; külön forrással nem ellenőriztük, ezért csak a legáltalánosabb szerep szerepel.
- A salgótarjáni sortűz pontos napja (december 8.) nem ellenőrzött, ezért csak „december” szerepel.

**`hideghaboru-kadar-korszak`** (4)
- A téeszesítés lezárulásának éve (1961) külön forrással nem ellenőrizve, ezért csak a kezdő év (1959) szerepel.
- A KISZ alapításának éve nem ellenőrzött, ezért évszám nélkül szerepel.
- Eocénprogram, pufajkások, az ENSZ-főtitkár 1963-as látogatása, Monor (1985), „legvidámabb barakk”: a tanári anyagban szerepelnek, külön nem dolgoztam fel őket.
- A tanári vázlat szerint Kádár az IMF-től vett fel hiteleket az 1970-es években. Magyarország azonban csak 1982-ben lett az IMF tagja, a korábbi hitelek nyugati bankoktól származtak, ezért a leckében így szerepel.

**`hideghaboru-ketpolusu-vilag-felbomlasa`** (5)
- A KGST megszűnésének pontos napja (1991. június 28.) nem ellenőrzött; csak az év szerepel.
- Reagan fegyverkezési politikájának („csillagháborús terv”) részletei nem ellenőrzöttek, ezért csak általánosan szerepel.
- A Szovjetunió helyén létrejött 15 utódállam száma általánosan ismert, külön nem ellenőrizve.
- Carter-doktrína, COCOM-lista, a kulturális forradalom adatai, SALT I, atomcsend-egyezmény (1963), a Gorbacsov–Reagan csúcstalálkozók helyszínei: a tanári anyagban szerepelnek, külön nem dolgoztam fel őket.
- A tanári vázlat szerint a NATO 1991-ben avatkozott be a délszláv háborúba. A NATO légicsapásai Boszniában 1994–1995-ben, Koszovóban 1999-ben voltak, ezért ezt az évszámot nem vettem át.

**`hideghaboru-rendszervaltoztatas`** (4)
- A szovjet csapatok kivonulásának pontos napja (1991. június 19.) nem ellenőrzött, ezért csak az év szerepel. A „négyigenes” népszavazás napja (1989. november 26.) azóta igazolt (https://en.wikipedia.org/wiki/1989_Hungarian_referendum), de a leckében nem szerepel.
- Munkanélküliségi és inflációs számadatok szándékosan kimaradtak (nem ellenőrizve).
- Az Antall-kormány gazdasági számadatai (a forrás szerint a munkanélküliség 14%-ra nőtt, az infláció évi 23–35% volt; a leckébe számot nem tettem), kárpótlási jegy felső határa, átalakulási törvény, Állami Vagyonügynökség, Csurka/MIÉP, NATO-tagság (1999. márc. 12.), az első Orbán-kormány, 2006 őszi események részletes napjai: tanári állítások, külön forrással nem ellenőriztem, nem vettem át.
- A tanári vázlat szerint az MSZP 1989 novemberében alakult, és elnöke Horn Gyula volt. Az MSZP valójában 1989 októberében alakult, első elnöke Nyers Rezső volt, Horn Gyula 1990-től vezette. Ezért a lecke a helyes adatot tartalmazza.

**`jelenkor-alaptorveny-europai-unio`** (4)
- A konstruktív bizalmatlansági indítvány, a Kúria és az Állami Számvevőszék szerepe általános alkotmányjogi ismeret, a hatályos szöveg vonatkozó cikkeit külön nem kértük le.
- Az Alaptörvény 2026-os (tizenhetedik) módosítása egy későbbi új alkotmányra is utal; a lecke a 2026. október 1-jei hatályos állapotot tükrözi, a későbbi változásokat figyelni kell.
- A tanári vázlat a minősített többséget „55% VAGY 65%” formában írja. A szabály valójában mindkét feltételt egyszerre követeli meg (55% ÉS 65%), a lecke így tartalmazza.
- Az 1995-ös bővítés pontos dátuma, Magyarország 1994-es csatlakozási kérelme és az 1998-as tárgyalások: a tanári anyagban szerepelnek, külön nem dolgoztam fel őket.

**`jelenkor-nepesseg-nepmozgasok`** (5)
- A Ratkó-féle népesedéspolitikai intézkedések pontos évei külön nem ellenőrzöttek; a politika tartalmát a K2413-as feladatlap igazolja.
- A népesség szinten tartásához szükséges kb. 2,1-es termékenység általános demográfiai ismeret, külön nem ellenőrizve.
- A 2015-ös migrációs válságról és a 2004 utáni kivándorlásról szándékosan nem közöltünk számadatot (nem ellenőrizve).
- A 2025-ös/2026 eleji KSH-adatok (népesség kb. 9,49 millió, termékenység 1,31, kb. 72 ezer élveszületés) előzetes becslések; a végleges KSH-adatok kissé eltérhetnek. A KSH oldalát közvetlenül nem értük el, az adatokat az MTI KSH-ra hivatkozó közléséből ellenőriztük.
- Tanári állítások, amelyeket nem vettem át, mert külön forrással nem ellenőriztem vagy vitatott/értékítéletet tartalmaz: Fukuyama és Huntington elméletei, Oroszország 2014-es/2022-es lépései, Hongkong 1997 és Makaó 1999 átadása, „no-go zóna” fogalma, a bevándorlás hatásairól szóló értékelő megállapítások, párizsi/brüsszeli/nizzai/berlini/manchesteri terrortámadások dátumai.

**`jelenkor-hataron-tuli-magyarok-nemzetisegek`** (6)
- Esterházy János életrajzi részletei (a háború utáni elítélése és börtönhalála) külön forrással nem ellenőrzöttek; csak a kerettantervi név és a legáltalánosabb szerep szerepel.
- A délvidéki megtorlások (Csúrog, Járek) és a romániai munkatáborok (Duna-delta) részletei nem ellenőrzöttek, ezért csak említés szintjén szerepelnek.
- A falurombolás tervének részletei általánosan ismertek, külön nem ellenőrizve.
- A 13 nemzetiség felsorolása a nemzetiségi törvény melléklete szerint általánosan ismert; a forrás csak a számukat (13) igazolta.
- Az ukrajnai kisebbségi oktatási törvény (2017) részletei nem ellenőrzöttek, ezért évszám nélkül szerepel.
- Tanári állítások, amelyeket nem vettem át, mert külön forrással nem ellenőriztem (a marosvásárhelyi 1990. márciusi események és a potsdami/magyarországi német kitelepítés oldala nem volt elérhető): kassai program, marosvásárhelyi „fekete március”, Magyarok Világszövetsége, Duna TV 1992, Kárpátaljai Magyar Főiskola 1996, 1961-es romaszövetség-megszüntetés, a roma foglalkoztatottság 60%/20%-os adata, a kisebbségi törvény 1993-as dátuma, a kettős állampolgárságról szóló 2004-es és 2010-es döntés.

## Appendix C. Method

The scripts are scratch files, not committed. They load the lessons exactly as `scripts/build.py` `collect()` does. Each rendered place is a (section, field, text) unit following the §1 map; `bevezeto.szoveg`, `osszefoglalas` and `attekintes.cel` are flagged „not rendered”.

- **Dates.** Day-level dates: regex for `YYYY. hónap D.` and for `hónap D-án/-én/.`, with the year taken from the nearest preceding year in the same unit, else from a unique full date in the lesson. Year rows: exact `ev` string match.
- **Near-duplicates.** Sentence split, stop-word removal, 6-character stems. A pair counts if it shares ≥ 5 stems with ≥ 0.75 containment and ≥ 0.4 Jaccard (oral: ≥ 0.6 containment).
- **People and terms.** Exact accent-folded name match.
- **Teacher items.** `git show 877d358^` vs `877d358` for each `leckek-*.json`; each item located by exact name/date or ≥ 0.8 stem containment.
- **Browser checks.** Playwright over `build/combined`: the block heights in §6, and for all 44 lessons the tip boxes, the fold count, and the absence of `osszefoglalas` and `bevezeto.szoveg`.
