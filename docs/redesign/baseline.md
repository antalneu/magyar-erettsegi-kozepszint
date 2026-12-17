# Baseline before the redesign

Measured on 2026-12-17 from a fresh build of `magyar-erettsegi-kozepszint@d9804f9` and `tori-erettsegi@0c3a8d9` (branch history of `claude/erettsegi-platform-redesign-z36f4g`). Reproduce with the Phase 0 commands in `REDESIGN-PROMPT.md` §9, then `node scripts/audit-clutter.mjs --lessons all` (raw data: `build/reports/clutter.json`, not committed).

## Test suite

| Test | Result | Note |
|---|---|---|
| `validate.mjs` | pass |  |
| `check_official.mjs` | pass |  |
| `check-learn.mjs` | pass |  |
| `check-shared.mjs` | pass |  |
| `smoke.mjs` | pass (flaky) | Failed once in the full run with „Keresés „petofi”: NaN találat”: the first search reads the status line before the lazily loaded search chunk has arrived. Passes when run alone. Known timing flake, not a content error; to be hardened (wait for a numeric status) when the search UI is rebuilt in Phase 3. |
| `check-srs.mjs` | pass |  |
| `check-interactive.mjs` | pass |  |
| `check-review.mjs` | pass |  |
| `check-pwa.mjs` | pass |  |
| `check-proba.mjs` | pass |  |
| `a11y.mjs (axe-core 4.x)` | pass | 0 violations, 1280 px light and 390 px dark |
| `audit-clutter.mjs --lessons all` | ran | numbers below |
| `töri validate.py` | pass | 0 errors, 0 warnings (needs `pip install pymupdf`) |
| `töri smoke.py` | pass | 0 errors, 65 routes × 3 widths × 2 modes (needs `pip install playwright==1.63.0`, matching the Node Playwright, so it finds `/opt/pw-browsers`) |

## Lessons (audit-clutter, „Teljes lecke egyben”, 1280 px)

| Subject | Lessons | Screens avg (max) | Numbered sections avg (max) | Recap/self-check blocks avg | Font sizes in body avg (max) | Uppercase elements avg (max) | Repeated text units avg (max) |
|---|---|---|---|---|---|---|---|
| Magyar | 47 | 31.2 (39.5) | 11.1 (14) | 10.8 (11) | 15.8 (17) | 102.8 (132) | 13.7 (28) |
| Töri | 44 | 28.2 (32.5) | 12.0 (12) | 8.0 (8) | 16.5 (18) | 72.1 (78) | 1.3 (4) |
| Matek | 52 | 24.6 (37.9) | 10.3 (11) | 4.0 (4) | 15.1 (17) | 146.0 (202) | 27.3 (53) |
| **All** | 143 | 27.9 | 11.1 | 7.5 | 15.7 | 109.0 | 14.8 (max 53) |

## Pages (390 px phone / 1280 px desktop)

| Page | Screens 390 | Screens 1280 | Clickable | Nav controls 390 | Font sizes | Uppercase | Emoji | Repeated units |
|---|---|---|---|---|---|---|---|---|
| Kezdőoldal | 6.2 | 4 | 26 | 10 | 8 | 12 | 0 | 0 |
| Ismétlés | 5.6 | 3.8 | 201 | 9 | 8 | 13 | 0 | 0 |
| Magyar: kezdőlap | 7.4 | 5.4 | 46 | 17 | 8 | 16 | 0 | 0 |
| Magyar: tananyag | 5.9 | 4.2 | 45 | 19 | 7 | 14 | 0 | 0 |
| Magyar: gyakorlás | 3.1 | 1.8 | 26 | 15 | 7 | 6 | 0 | 0 |
| Magyar: érettségi | 6.6 | 4.7 | 75 | 15 | 6 | 11 | 0 | 0 |
| Magyar: szóbeli | 8.1 | 5.8 | 113 | 15 | 10 | 6 | 0 | 0 |
| Magyar: szerzők | 9.4 | 7.2 | 111 | 15 | 5 | 7 | 0 | 0 |
| Töri: kezdőlap | 6.3 | 4.9 | 51 | 17 | 9 | 14 | 0 | 0 |
| Töri: tananyag | 11.8 | 7.7 | 72 | 15 | 8 | 18 | 0 | 2 |
| Töri: gyakorlás | 3.8 | 2.3 | 30 | 15 | 6 | 6 | 0 | 0 |
| Töri: érettségi | 2.9 | 1.8 | 25 | 15 | 6 | 6 | 0 | 0 |
| Töri: szóbeli | 12.5 | 4.3 | 74 | 15 | 8 | 7 | 0 | 0 |
| Matek: kezdőlap | 7.6 | 5.8 | 47 | 16 | 7 | 17 | 0 | 0 |
| Matek: tananyag | 7.2 | 4.5 | 75 | 16 | 5 | 7 | 0 | 0 |
| Matek: érettségi | 5.3 | 3.2 | 102 | 16 | 7 | 8 | 0 | 0 |

The emoji column counts pictographs in the visible text only; the drawer item „🗂️ Ismétlés” is inside the closed drawer, so it is not counted here (see `audit-visual.md`).

## Size budget (sources; per §2.5 these must not grow)

| File | KB |
|---|---|
| `app/app.js` | 411.6 |
| `app/styles.css` | 189.8 |
| `../tori-erettsegi/src/app.js` | 331.8 |
| `../tori-erettsegi/src/styles.css` | 174.9 |
| `shared/ers-core.js` | 61.7 |
| `shared/ers-core.css` | 11.4 |
| `portal/index.html` | 40.0 |
| `matek/src/parts/03-layout.css` | 77.2 |
| `matek/src/parts/04-weights.css` | 49.9 |
| `matek/src/parts/05-lx.css` | 92.4 |
| `matek/src/parts/63-app.js` | 240.8 |

Built output (`build/combined`): portal `index.html` 112.6 KB, `ismetles.html` 133.1 KB, `magyar/index.html` 1340.2 KB (core data embedded), `tori/index.html` 891.1 KB, `matek/index.html` 286.6 KB + `matek/js/app.*.js` 241 KB, shared `ers-core.js` 61.7 KB and `ers-core.css` 11.4 KB. PWA install: 11 files (0.6 MB); first open per subject: magyar 15 files (4.7 MB), töri 29 (5.2 MB), matek 8 (2.7 MB), review 5 (0.6 MB).

## Screenshots

`docs/redesign/before/` holds the first screen of 12 key screens at 390 and 1280 px, light and dark (48 JPEGs, made with `node scripts/redesign-shots.mjs --out docs/redesign/before`): portal, the three subject homes, a lesson per subject (Petőfi Sándor, A szabadságharc, Valószínűség), a work page (Szeptember végén), a töri tétel (M11), an official task (24maj-I-sz-03), Ismétlés and a mock exam result (magyar 24maj).

## Per lesson

| Subject | Lesson | Screens | Sections | Recap/self-check | Font sizes | Uppercase | Repeated units | Most repeated |
|---|---|---|---|---|---|---|---|---|
| Magyar | Szövegértés: olvasási stratégiák és az I. felada | 25.2 | 8 | 11 | 15 | 88 | 10 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Vörösmarty Mihály | 32.5 | 14 | 11 | 17 | 97 | 16 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Petőfi Sándor | 31 | 14 | 11 | 17 | 96 | 16 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Arany János | 35.2 | 14 | 11 | 17 | 96 | 15 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Jókai Mór | 29.5 | 12 | 10 | 16 | 95 | 12 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Mikszáth Kálmán | 28.8 | 13 | 11 | 17 | 95 | 14 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Ady Endre | 30.1 | 14 | 11 | 17 | 99 | 17 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Babits Mihály | 31.5 | 14 | 11 | 17 | 97 | 13 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Kosztolányi Dezső | 31.7 | 14 | 11 | 17 | 97 | 13 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Herczeg Ferenc | 30.4 | 13 | 11 | 17 | 94 | 8 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | József Attila | 31.2 | 14 | 11 | 17 | 97 | 16 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Régi magyar irodalom: Janus Pannonius, Balassi B | 39.5 | 12 | 10 | 15 | 129 | 25 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Csokonai Vitéz Mihály és a felvilágosodás | 34.1 | 14 | 11 | 17 | 98 | 14 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Berzsenyi Dániel és Kölcsey Ferenc | 32.9 | 14 | 11 | 17 | 114 | 26 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | A Nyugat és a modernség: Juhász Gyula, Tóth Árpá | 32.7 | 13 | 11 | 16 | 116 | 22 | 5× 2 rövid kérdés ehhez a részhez ellenőrzés után megmutatjuk a helyes vá |
| Magyar | A 20. század első felének prózája: Móricz Zsigmo | 30.4 | 12 | 11 | 16 | 102 | 14 | 5× 2 rövid kérdés ehhez a részhez ellenőrzés után megmutatjuk a helyes vá |
| Magyar | Líra a két világháború között és a háborúban: Sz | 33 | 13 | 11 | 16 | 120 | 28 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | A 20. század második fele: Pilinszky, Weöres, Na | 32.4 | 12 | 11 | 16 | 120 | 23 | 5× 2 rövid kérdés ehhez a részhez ellenőrzés után megmutatjuk a helyes vá |
| Magyar | A 20. századi határon túli magyar irodalom | 34.1 | 13 | 11 | 16 | 132 | 24 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | A kortárs magyar irodalom | 29.3 | 12 | 11 | 16 | 89 | 11 | 5× 2 rövid kérdés ehhez a részhez ellenőrzés után megmutatjuk a helyes vá |
| Magyar | Az antikvitás és a Biblia | 33.3 | 12 | 11 | 16 | 104 | 13 | 5× 2 rövid kérdés ehhez a részhez ellenőrzés után megmutatjuk a helyes vá |
| Magyar | A realizmus: európai regény és a magyar próza –  | 31.1 | 11 | 10 | 15 | 103 | 10 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Világirodalom: a modernség a szimbolizmustól az  | 33.2 | 12 | 11 | 16 | 103 | 9 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Színház és dráma a világirodalomban: Szophoklész | 30.8 | 12 | 11 | 16 | 98 | 10 | 5× 2 rövid kérdés ehhez a részhez ellenőrzés után megmutatjuk a helyes vá |
| Magyar | Magyar dráma: Katona József, Madách Imre, Örkény | 30.2 | 12 | 11 | 16 | 97 | 12 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Az irodalom határterületei és a regionális iroda | 30.6 | 11 | 10 | 15 | 97 | 11 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Műnemek, műfajok, verstan és poétikai alapfogalm | 33.5 | 12 | 11 | 16 | 111 | 12 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Világirodalmi korszakok a középkortól a felvilág | 31 | 11 | 10 | 15 | 101 | 14 | 6× 2 rövid kérdés ehhez a részhez ellenőrzés után megmutatjuk a helyes vá |
| Magyar | A romantika: európai irodalom és a magyar reform | 32.4 | 12 | 11 | 16 | 103 | 11 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | A kommunikáció: tényezők, funkciók, pragmatika é | 33 | 9 | 11 | 15 | 108 | 10 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | A magyar nyelv története: rokonság, korszakok, n | 30.7 | 9 | 11 | 15 | 109 | 11 | 6× 2 rövid kérdés ehhez a részhez ellenőrzés után megmutatjuk a helyes vá |
| Magyar | Ember és nyelvhasználat: jelek, nyelvváltozatok, | 31 | 8 | 10 | 14 | 107 | 9 | 5× 2 rövid kérdés ehhez a részhez ellenőrzés után megmutatjuk a helyes vá |
| Magyar | A nyelvi rendszer I.: nyelvi szintek és hangtan | 31 | 8 | 10 | 14 | 110 | 14 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Helyesírás és központozás a gyakorlatban | 30.8 | 8 | 11 | 14 | 105 | 12 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | A nyelvi rendszer II.: szóelemek és szófajok | 32.5 | 9 | 11 | 15 | 118 | 13 | 6× 2 rövid kérdés ehhez a részhez ellenőrzés után megmutatjuk a helyes vá |
| Magyar | A nyelvi rendszer III.: szószerkezetek, mondatré | 34.6 | 10 | 11 | 15 | 118 | 14 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | A szöveg: szövegösszefüggés, szerkezet, szövegtí | 32.9 | 9 | 11 | 15 | 108 | 11 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | A retorika alapjai: a beszéd felépítése és az ér | 31.3 | 8 | 10 | 14 | 104 | 9 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Stílus és jelentés: szójelentés, stílusárnyalato | 32.5 | 8 | 10 | 14 | 109 | 10 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Stíluseszközök: szóképek, alakzatok, hangszimbol | 33.1 | 9 | 11 | 16 | 109 | 15 | 6× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Digitális kommunikáció: új szóbeliség, internete | 31.1 | 9 | 11 | 15 | 100 | 11 | 5× 2 rövid kérdés ehhez a részhez ellenőrzés után megmutatjuk a helyes vá |
| Magyar | A szövegalkotás alapjai és az értékelési szempon | 25.6 | 9 | 11 | 16 | 88 | 10 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Műértelmező szövegalkotás: lírai mű értelmezése | 27.7 | 9 | 11 | 16 | 92 | 11 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Műértelmező szövegalkotás: novella, regényrészle | 27.6 | 9 | 11 | 16 | 91 | 10 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Témakifejtő dolgozat/esszé: motívum, toposz, tém | 28 | 9 | 11 | 16 | 92 | 12 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | Témakifejtő dolgozat/esszé: egy életmű témája, e | 27.2 | 9 | 11 | 16 | 91 | 11 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Magyar | A szóbeli vizsga: tételkifejtés és felelettechni | 26.5 | 8 | 10 | 15 | 85 | 14 | 5× a megoldás akkor nyílik meg ha legalább pár szót írtál |
| Töri | Népuralom Athénban: hogyan működött a demokrácia | 27.1 | 12 | 8 | 18 | 70 | 1 | 2× kr e 508kleiszthenész reformjai  a demokrácia kezdete |
| Töri | Oszlopok, boltívek, amfiteátrumok: a görög és a  | 26.1 | 12 | 8 | 16 | 70 | 0 |  |
| Töri | Egy Istenben hinni: a zsidó vallás és a kereszté | 28.5 | 12 | 8 | 17 | 72 | 1 | 2× kr u 30 körüljézus kereszthalála jeruzsálemben |
| Töri | Mohamed, a Korán és az arab hódítás | 26.3 | 12 | 8 | 17 | 69 | 1 | 2× 711az arabok átkelnek az ibériaifélszigetre |
| Töri | Földesúr, jobbágy, polgár: falu és város a közép | 25.8 | 12 | 8 | 16 | 68 | 2 | 2× 1347a nagy pestisjárvány kitörése európában |
| Töri | Pápa, püspök, szerzetes: az egyház a középkorban | 26.6 | 12 | 8 | 16 | 72 | 2 | 2× 529 körülszent benedek megalapítja a monte cassinói kolostort |
| Töri | Román, gótikus vagy reneszánsz? Építészeti stílu | 25.7 | 11 | 8 | 15 | 71 | 0 |  |
| Töri | A honfoglalás és a kalandozások | 27.1 | 12 | 8 | 17 | 71 | 1 | 2× 900pannónia a dunántúl elfoglalása |
| Töri | Géza és Szent István: így született a keresztény | 27.3 | 12 | 8 | 18 | 69 | 1 | 2× 997/10001038i szent istván uralkodása |
| Töri | Az Aranybulla és IV. Béla: válság és újjáépítés | 27.9 | 12 | 8 | 18 | 70 | 0 |  |
| Töri | I. Károly: a királyi hatalom újjáépítése | 28 | 12 | 8 | 18 | 70 | 2 | 2× 1312a rozgonyi csata győzelem az abák felett |
| Töri | Zsigmondtól Mátyásig: törökellenes harcok és Mát | 29.9 | 12 | 8 | 16 | 73 | 1 | 2× 14581490mátyás uralkodása |
| Töri | Új világ a láthatáron: felfedezések és a korai k | 27.7 | 12 | 8 | 16 | 72 | 0 |  |
| Töri | Reformáció, katolikus megújulás és barokk | 29.3 | 12 | 8 | 16 | 73 | 0 |  |
| Töri | Mohácstól a három részre szakadásig | 29.2 | 12 | 8 | 17 | 76 | 0 |  |
| Töri | Erdély, a népek és vallások földje | 26.6 | 12 | 8 | 17 | 71 | 1 | 2× 16131629bethlen gábor fejedelemsége  erdély aranykora |
| Töri | Rákóczi szabadságharca és az ország újranépesülé | 28.2 | 12 | 8 | 16 | 72 | 3 | 2× 1686buda visszafoglalása a töröktől |
| Töri | Alkotmányos monarchia, köztársaság és a felvilág | 30.3 | 12 | 8 | 16 | 74 | 1 | 2× 1689az angol jognyilatkozat  az alkotmányos monarchia alapja |
| Töri | Mária Terézia és II. József reformjai | 26 | 12 | 8 | 16 | 71 | 2 | 2× 17401780mária terézia uralkodása |
| Töri | Liberalizmus, nacionalizmus, konzervativizmus: a | 25.5 | 12 | 8 | 16 | 72 | 0 |  |
| Töri | Gőzgéptől az elektromosságig: az ipari forradalo | 26.9 | 12 | 8 | 16 | 74 | 1 | 2× 1913ford bevezeti a mozgó futószalagot |
| Töri | A reformkor: Széchenyi és Kossuth vitája | 28.4 | 12 | 8 | 15 | 74 | 1 | 2× 18321836az első reformországgyűlés pozsonyban |
| Töri | 1848. március 15. és az áprilisi törvények | 25.1 | 12 | 8 | 16 | 73 | 1 | 2× 1848 március 15a pesti forradalom |
| Töri | A szabadságharc 1848–1849 | 27.3 | 12 | 8 | 17 | 73 | 4 | 2× 1848 szeptember 29a pákozdi csata |
| Töri | Polgári nemzetállamok és a marxizmus | 27.8 | 12 | 8 | 15 | 73 | 1 | 2× 18611865az amerikai polgárháború |
| Töri | A kiegyezés és a dualista állam | 28 | 12 | 8 | 18 | 74 | 2 | 2× 18511859a bachkorszak neoabszolutizmus |
| Töri | Gazdaság és társadalom a dualizmus korában | 26.8 | 12 | 8 | 15 | 73 | 0 |  |
| Töri | A Nagy Háború: az első világháború | 31 | 12 | 8 | 18 | 69 | 2 | 2× 1914 július 28a monarchia hadat üzen szerbiának |
| Töri | Forradalmak és ellenforradalom 1918–1920 | 27.8 | 12 | 8 | 16 | 69 | 2 | 2× 1918 november 16a népköztársaság kikiáltása |
| Töri | Trianon: a békediktátum és következményei | 29.4 | 12 | 8 | 17 | 72 | 3 | 3× a térkép magyarázata mit figyelj meg → |
| Töri | Két totális diktatúra: a náci Németország és a S | 31 | 12 | 8 | 16 | 70 | 1 | 2× 1935a nürnbergi faji törvények |
| Töri | Konszolidáció és kultúrpolitika a Horthy-korszak | 30.9 | 12 | 8 | 16 | 70 | 4 | 2× 1920a numerus clausus törvény |
| Töri | A második világháború: kitörés, hadviselők, jell | 32.5 | 12 | 8 | 17 | 70 | 1 | 2× 1941 június 22németország megtámadja a szovjetuniót |
| Töri | Magyarország a második világháborúban: revíziótó | 30.4 | 12 | 8 | 17 | 70 | 4 | 2× 1943 januára 2 magyar hadsereg veresége a donnál |
| Töri | A holokauszt Európában és Magyarországon | 29.3 | 12 | 8 | 16 | 70 | 0 |  |
| Töri | A hidegháború: két világrend szemben | 31.3 | 12 | 8 | 17 | 77 | 0 |  |
| Töri | A Rákosi-diktatúra: terror és mindennapok | 30.3 | 12 | 8 | 16 | 78 | 0 |  |
| Töri | Az 1956-os forradalom és szabadságharc | 27.3 | 12 | 8 | 16 | 72 | 2 | 2× 1956 október 25a kossuth téri sortűz |
| Töri | A kádári diktatúra és a „kádári alku” | 28 | 12 | 8 | 16 | 75 | 2 | 2× 1958nagy imre és társainak kivégzése |
| Töri | A kétpólusú világ vége | 29.8 | 12 | 8 | 16 | 77 | 1 | 2× 1990 október 3németország újraegyesítése |
| Töri | A rendszerváltoztatás és a piacgazdaság | 27.3 | 12 | 8 | 16 | 76 | 2 | 2× 1989 június 16nagy imre és társainak újratemetése |
| Töri | Hogyan működik az állam és az Európai Unió? | 28.6 | 12 | 8 | 17 | 73 | 2 | 2× 1992a maastrichti szerződés az európai unió létrehozása |
| Töri | Népesség és népmozgások 1945-től napjainkig | 27.3 | 12 | 8 | 16 | 72 | 1 | 2× 2015az európai migrációs válság |
| Töri | Határon túli magyarok és hazai nemzetiségek napj | 27.2 | 12 | 8 | 17 | 71 | 0 |  |
| Matek | Halmazok és halmazműveletek | 30.5 | 10 | 4 | 15 | 175 | 39 | 8× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Számosság | 18.4 | 10 | 4 | 15 | 106 | 18 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Matematikai logika | 25.7 | 10 | 4 | 15 | 154 | 31 | 6× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Bizonyítási módszerek | 28.9 | 11 | 4 | 15 | 169 | 35 | 7× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Kombinatorika | 29.4 | 11 | 4 | 15 | 174 | 40 | 8× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Binomiális tétel | 18.6 | 10 | 4 | 16 | 110 | 20 | 6× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Gráfok | 29 | 11 | 4 | 15 | 170 | 34 | 8× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Számolás, arányosság, százalék | 25.4 | 10 | 4 | 15 | 147 | 25 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Oszthatóság és prímek | 26.2 | 11 | 4 | 16 | 150 | 26 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Számrendszerek | 18.6 | 10 | 4 | 17 | 134 | 18 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Számhalmazok | 23.1 | 11 | 4 | 15 | 150 | 19 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Hatvány és gyök | 24.7 | 10 | 4 | 15 | 153 | 27 | 6× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Logaritmus | 23.2 | 10 | 4 | 16 | 140 | 27 | 6× a gondolatmenet és a részpontok az oktatási hivatal javításiértékelési |
| Matek | Algebrai kifejezések | 20.6 | 10 | 4 | 15 | 138 | 17 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Egyenletmegoldási módszerek | 26.1 | 10 | 4 | 15 | 154 | 35 | 7× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Elsőfokú egyenletek | 24.2 | 10 | 4 | 15 | 138 | 32 | 6× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Másodfokú egyenletek | 25.8 | 11 | 4 | 15 | 176 | 31 | 8× a gondolatmenet és a részpontok az oktatási hivatal javításiértékelési |
| Matek | Gyökös és abszolútértékes egyenletek | 20.1 | 10 | 4 | 15 | 143 | 20 | 6× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Exponenciális és logaritmusos egyenletek | 26.1 | 10 | 4 | 16 | 160 | 39 | 8× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Trigonometrikus egyenletek | 22.2 | 10 | 4 | 15 | 142 | 24 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Egyenlőtlenségek | 26.5 | 11 | 4 | 15 | 177 | 34 | 7× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Középértékek | 23 | 10 | 4 | 15 | 134 | 27 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | A függvény fogalma | 25 | 10 | 4 | 15 | 147 | 23 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Alapfüggvények | 26.4 | 11 | 4 | 15 | 158 | 28 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Függvénytranszformációk | 21.5 | 11 | 4 | 15 | 134 | 19 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Függvények jellemzése | 24.7 | 10 | 4 | 15 | 140 | 24 | 6× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Sorozatok | 26.5 | 10 | 4 | 15 | 149 | 27 | 7× a gondolatmenet és a részpontok az oktatási hivatal javításiértékelési |
| Matek | Számtani és mértani sorozat | 26.2 | 11 | 4 | 15 | 161 | 27 | 6× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Végtelen mértani sor | 17.3 | 10 | 4 | 15 | 107 | 16 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Kamat és járadék | 21.2 | 10 | 4 | 15 | 122 | 24 | 7× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Határérték, folytonosság | 21.7 | 10 | 4 | 15 | 128 | 23 | 7× a gondolatmenet és a részpontok az oktatási hivatal javításiértékelési |
| Matek | Differenciálszámítás | 23.7 | 10 | 4 | 15 | 141 | 25 | 6× a gondolatmenet és a részpontok az oktatási hivatal javításiértékelési |
| Matek | Függvényvizsgálat | 26.5 | 11 | 4 | 15 | 145 | 33 | 7× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Integrálszámítás | 24.6 | 10 | 4 | 16 | 144 | 26 | 6× a gondolatmenet és a részpontok az oktatási hivatal javításiértékelési |
| Matek | Térelemek, távolság, szög | 22.1 | 10 | 4 | 15 | 139 | 20 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Nevezetes ponthalmazok | 20.4 | 10 | 4 | 15 | 123 | 19 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Egybevágóság | 20 | 10 | 4 | 15 | 117 | 18 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Hasonlóság | 20.7 | 10 | 4 | 15 | 134 | 17 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Háromszögek | 26 | 11 | 4 | 16 | 159 | 28 | 6× a gondolatmenet és a részpontok az oktatási hivatal javításiértékelési |
| Matek | Négyszögek, sokszögek | 23.6 | 10 | 4 | 15 | 138 | 25 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | A kör | 25.4 | 10 | 4 | 15 | 152 | 25 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Vektorok | 21.3 | 10 | 4 | 15 | 131 | 18 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Szögfüggvények | 24.5 | 11 | 4 | 15 | 145 | 21 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Szinusz- és koszinusztétel | 23.3 | 11 | 4 | 15 | 136 | 27 | 5× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Pont és egyenes a koordinátasíkon | 25.7 | 11 | 4 | 15 | 150 | 25 | 6× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Kör és parabola a koordinátasíkon | 23.3 | 10 | 4 | 15 | 144 | 25 | 6× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Kerület, terület | 22.7 | 10 | 4 | 15 | 137 | 27 | 6× a gondolatmenet és a részpontok az oktatási hivatal javításiértékelési |
| Matek | Felszín, térfogat | 24.3 | 10 | 4 | 15 | 149 | 28 | 6× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Adatok ábrázolása | 28 | 10 | 4 | 15 | 140 | 35 | 9× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Statisztikai mutatók | 34.4 | 11 | 4 | 15 | 169 | 52 | 11× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Valószínűség | 37.9 | 11 | 4 | 15 | 202 | 53 | 12× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
| Matek | Nevezetes eloszlások | 31.6 | 11 | 4 | 14 | 155 | 44 | 10× ha elakadsz mindig csak a következő lépcsőt nyisd ki feladatértelmezés |
