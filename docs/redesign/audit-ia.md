# Audit: information architecture and navigation

Phase 1, read-only. Measured on the baseline `build/combined` (no rebuild) with Playwright/Chromium, service workers blocked, at 390 × 844 and 1280 × 800. Scratch scripts: `/tmp/claude-0/s/505900632984/scratchpad/p1/ia/` (`nav.cjs`, `routes.cjs`, `taps.cjs`, `maps.cjs`, `tori-plan.cjs`, `homes.cjs`; raw output `nav.txt`, `routes.txt`, `nav.json`, `routes.json`).

File references: `M` = `app/app.js`, `T` = `../tori-erettsegi/src/app.js`, `E` = `matek/src/parts/63-app.js`, `EF` = `matek/src/parts/59-frame.js`, `C` = `shared/ers-core.js`.

## Top findings

1. **A live dead end on the töri home.** „Kezdés” (the primary button) and the first „Mai terv” row link to `#/tananyag/<lecke>/osszefoglalas`. This happens whenever the next unfinished step is 5, for example after reading up to „Gyakori hibák”. Töri has no `osszefoglalas` chapter, so the page shows „Ez az oldal nem található”. Verified with saved state `{steps:[0..4], ch:[…hibak]}`. The cause: `T:399` builds the link from `STEP_SLUGS[5]` (`T:63`), while `LX_ALIAS` (`T:574`) has no entry for `osszefoglalas`, and `viewLesson` throws `NotFound` (`T:729`). The stage card „Folytatás” (`lessonHrefT`, `T:455`) hits the same 404 for saves that have `steps` but no `ch`. Magyar handles the same slug with a fallback (`M:1905`).
2. **Three overlapping navigations on every page, plus two hidden copies.**
   - What you see: a top bar (5), a drawer (13 magyar / 16 töri / 13 matek items), a bottom bar on phones (4 + „Több”) and a footer (6–7).
   - Magyar and töri also keep a hidden copy of the whole drawer in the DOM (`#sidenav`, 13 or 16 links, `display:none` at both widths; `M:761`, `T:3068`).
   - The menu button stays visible at 1280 px, so the drawer runs alongside the top nav on desktop.
3. **Route and parameter names differ by subject.**
   - Lessons: `#/tananyag/<id>` vs matek `#/lecke/<id>`, plus bare `#/<id>`.
   - Topics: `#/tananyag/tema/<id>` vs `#/tema/<id>`.
   - Requirements: `#/kovetelmeny` vs `#/kovetelmenyek`.
   - Official tasks: `#/erettsegi/<id>` vs matek `#/erettsegi?x=<id>`.
   - Filter parameters: magyar uses `topic`, `lesson`, `set`, `part`, `status`, `pts`; töri uses `temakor`, `lecke`, `sor`, `resz`, `allapot`, `pont`; matek uses `tema`, `lecke`, `sor`, `resz`, `allapot`, `pont`.
4. **The subject switcher keeps nobody on the equivalent page.**
   - It points to subject homes only (`__SITE__.subjects`, `scripts/build-combined.mjs`).
   - It exists only in the home intro, and is hidden below 720 px (`app/styles.css:1027`).
   - On a phone, switching from magyar Szóbeli to töri Szóbeli takes 4 taps.
5. **Common tasks are buried.**
   - Backup sits 6–9 phone screens down on Haladás, which offers two parallel backup systems.
   - The Ismétlés „Összegyűjtöm” button is at screen 4.8.
   - Matek „Valószínűség” is at screen 7.5 of Tananyag.
   - Matek lessons have no Ismétlés link at all.
   - Töri has no portal shortcut to its próbaérettségi.
   - The Gyakorlás hubs point to a menu called „Feladatok”, which does not exist.

---

## 1. Route inventory

The routers:
- **Magyar:**
  - `parseHash` at `M:719`; the `ROUTES` table at `M:732–736`; `render` at `M:738`.
  - Unknown routes throw `nf()`, which shows „Hoppá, ez nem sikerült” (`M:816`).
  - At startup, `#nev` is redirected to `#/nev` (`M:3731`).
- **Töri:**
  - The `routes` object at `T:257–264`; `parseHash` at `T:265`, which strips a second `#` as an in-page anchor; `render` at `T:276`.
  - Unknown routes show „Ez az oldal nem található”.
  - A hash that does not start with `#/` is ignored on `hashchange` (`T:3074`) and opens the home on first load (`T:267`).
- **Matek:**
  - The `route()` switch at `E:1924–1960`.
  - Unknown routes show „Ez az oldal nem található” (`E:1911`).
  - Matek is lenient inside lessons (an unknown step goes to the first unread chapter) and inside Gyakorlás (an unknown sub-route shows the hub).

Status column: ✓ renders; ⚠ renders with a notice or a silent fallback; ✗ shows the error page (all measured, `routes.txt`).

### 1.1 Magyar (`magyar/index.html`)

| Route pattern | Params | Page | Handler | Status |
|---|---|---|---|---|
| `#/` | — | Kezdőlap (h1 „Magyar nyelv és irodalom”) | `viewHome` M:955 | ✓ |
| `#/tananyag` | `?terulet=irodalom\|nyelv\|szoveg` | Tananyag (areas → topic cards, „Áttekintő térképek”) | `viewTananyag` M:1022 | ✓ (unknown area: ⚠ notice) |
| `#/tananyag/tema/<topic>` | e.g. `ir-t1` | Témakör page | `viewTopic` M:1043 | ✓ |
| `#/tananyag/korszakok` | — | Korszaktérkép | `viewEras` M:3366 (dispatched at M:1024) | ✓ |
| `#/tananyag/<lecke>` | `?f=<term>` focuses a concept | Lesson | `viewLesson` M:1899 | ✓ |
| `#/tananyag/<lecke>/<chapter>` | chapters `attekintes kor szerzo muvek versek magyarazat fogalmak modszer peldak elemzo dolgozatok hibak kapcsolodasok osszefoglalas felidezes onellenorzes` (`lxChapters` M:1732) | Lesson, scrolled to the chapter; the URL follows the chapter shown (`ERS.chapters`, C:385) | M:1899 | ✓; a chapter the lesson lacks gives ✗ „Nincs ilyen rész ebben a leckében” (e.g. `ir-petofi/magyarazat`) |
| Legacy lesson slugs | `egyben` → whole lesson; `palya` → `szerzo`/`kor`; `temak`, `ertelmezes`, `szereplok` → `muvek`; `osszefoglalas` (missing) → `felidezes`/`onellenorzes`; `erettsegi` → opens the „Érettségi feladatok” fold | Lesson | M:1902–1906 | ✓ |
| `#/gyakorlas` | — | Gyakorlás hub | `viewGyakorlas` M:2833 | ✓ |
| `#/gyakorlas/kartyak` (legacy cards) | `?tema=`, `?tipus=` ignored | „Ismétlés” redirect page | M:2835 → `viewReview` M:2857 | ✓ |
| `#/gyakorlas/diagnozis` | `?n=<node>&v=<i>` | „Hol akadtál el?” | `viewDiag` M:2867 | ✓ |
| `#/gyakorlas/onertekeles[/<rubric>]` | `muertelmezo\|temakifejto\|szobeli` | Önértékelés | `viewRubric` M:2883 | ✓ |
| `#/gyakorlas/kviz` | `?terulet=`, `?csak=megnyitott` | Vegyes kvíz | `viewQuiz` M:2906 | ✓ |
| `#/gyakorlas/feladatok` | `?szint=`, `?allapot=` | Gyakorlófeladatok (lesson `check.tasks`) | `viewAllTasks` M:3258 | ✓ |
| `#/gyakorlas/muhely` | `?feladat=<taskId>`, `?mu=<work>`, `?minta=<essay>`, `?tipus=`, `?cel=szabad` | Szövegalkotás-műhely | `viewMuhely` M:2943 | ✓ |
| `#/gyakorlas/fogalmazas[/<tipus>[/minta/<id>]]` | tipus `vers proza drama motivum eletmu` | Fogalmazás guides and sample essays | `viewFogalmazas` M:3100, `viewFgGuide` M:3129, `viewMinta` M:3169 | ✓ |
| `#/gyakorlas/memoriter` | `?i=<n>&mod=elso\|eltuno&lvl=` | Memoriter-gyakorló | `viewMemoriter` M:3231 | ✓ |
| `#/ismetles` | — | „Ismétlés” redirect page (button → `../ismetles.html?s=m`) | `viewReview` M:2857 | ✓ (legacy only; the menus skip it, M:698) |
| `#/erettsegi` | `topic lesson era set part status pts q csop(sor\|tipus) szk mind` | Official tasks: a chooser with no filter, a list with a filter | `viewErettsegi` M:2129 | ✓ |
| `#/erettsegi/<taskId>` | e.g. `24maj-I-sz-03` | Official task | `viewOffTask` M:2258 | ✓ |
| `#/proba[/<set>]` | sets `20maj`…`26okt` | Próbaérettségi list, then the set (start, I, II, score, result phases come from saved state, not the URL) | `viewProba` M:2406 | ✓; pre-2024 sets ⚠ „nem írható meg” |
| `#/szobeli` | — | Szóbeli tételek (40) | `viewSzobeli` M:2532 | ✓ |
| `#/szobeli/<nyelv\|irodalom>/<n>` | `?mod=felmondas` (timer) | Tétel | M:2535 | ✓ |
| `#/szerzok[/<author>]` | `?q=` | Szerzők és művek | `viewSzerzok` M:2785 | ✓ |
| `#/szerzok/mu/<work>` | — | Work page | `viewWork` M:2729 | ✓ |
| `#/fogalomtar` | `?q=`, `?tema=` | Fogalomtár | `viewFogalomtar` M:2808 | ✓ |
| `#/kovetelmeny` | `?q=`, `?terulet=` | Követelménytábla | `viewKovetelmeny` M:3388 | ✓ |
| `#/haladas` | — | Haladás (plus backup and settings) | `viewHaladas` M:3268 | ✓ |
| `#/terv` | — | Tanulási terv | `viewTerv` M:3339 | ✓ |
| `#/vizsga` | — | A vizsga (strategy and exam map) | `viewVizsga` M:3312 | ✓ |
| `#/kereses` | `?q=` | Keresés | `viewKereses` M:3496 | ✓ |
| `#tananyag`, `#szobeli` … (no slash) | — | Redirected to `#/…` at startup | M:3731 | ✓ |
| Other subjects' routes (`#/lecke/…`, `#/temak`, `#/kovetelmenyek`, `#/kepletek`, `#/idovonal`, `#/felmeres`, `#/forrasok`) | — | — | — | ✗ |

### 1.2 Töri (`tori/index.html`)

| Route pattern | Params | Page | Handler | Status |
|---|---|---|---|---|
| `#/` | — | Kezdőlap („Történelem”) | `viewHome` T:459 | ✓ |
| `#/tananyag` | in-page anchor `#/tananyag#tk-t4` | Tananyag (all 44 lessons by era, 11.8 phone screens) | `viewTananyag` T:504 | ✓ |
| `#/tananyag/tema/<tk>` | `t1`…`t7` | Korszak page with its tasks | `viewTema` T:522 | ✓ |
| `#/tananyag/<lecke>` | — | Lesson | `viewLesson` T:724 | ✓ |
| `#/tananyag/<lecke>/<chapter>` | `attekintes idovonal okok abrak terkep osszefuggesek fogalmak modszer peldak hibak felidezes onellenorzes` (`lxChaptersT` T:554) | Lesson, scrolled to the chapter | T:724 | ✓ |
| Legacy slugs | `korszak`, `reszletek` → `attekintes`; `szereplok` → `fogalmak` (`LX_ALIAS` T:574) | Lesson | T:727 | ✓ |
| **Broken slugs** | `osszefoglalas` (generated by the app itself, T:399, T:455), `erettsegi`, `egyben` | — | T:729 | **✗ 404** |
| `#/gyakorlas` | — | Gyakorlás hub | `viewGyakorlas` T:1647 | ✓ |
| `#/gyakorlas/kartyak` (legacy) | `?ma=1` ignored | „Ismétlés” redirect page | T:1649 → `viewReview` T:1713 | ✓ |
| `#/gyakorlas/evszam` | `?temakor=` | Évszám-gyakorló | `viewEvszam` T:1724 | ✓ |
| `#/gyakorlas/diagnozis` | — | Hibadiagnózis | `viewDiagnozis` T:1760 | ✓ |
| `#/gyakorlas/mintaesszek[/<id>]` | `me01`… | Mintaesszék | `viewMintaesszek` T:1908 | ✓ |
| `#/gyakorlas/esszeiro[/<taskId>]` | `?temakor lecke hossz allapot csop` | Esszéíró | `viewEsszeiro` T:1934 | ✓ |
| `#/gyakorlas/<tipus>` | `forras terkep tablazat kep rovid kifejtos` (`src/data/gyakorlas.json`) | Feladattípus guide; `kifejtos` = „Esszéírás: felépítés és pontozás” | `viewTipus` T:1677, `viewEsszeUtmutato` T:1840 | ✓ |
| `#/ismetles` | — | „Ismétlés” redirect page (the drawer link is rewritten to `../ismetles.html?s=t`, T:3073) | T:259 → T:1713 | ✓ |
| `#/felmeres[/<tk>]` | — | Témakör-felmérés | `viewFelmeres` T:1787 | ✓ |
| `#/proba[/<sor>]` | `20maj`…`26okt` | Próbaérettségi | `viewProba` T:2009 | ✓ |
| `#/erettsegi` | `csop temakor lecke sor resz allapot pont altema q mind` (a `lecke` filter rewrites the URL to add `temakor`, T:1549) | Hivatalos feladatok | `viewErettsegi` T:1490 | ✓ |
| `#/erettsegi/<taskId>` | `K2412-01` … | Official task | `viewTask` T:1558 | ✓ |
| `#/szobeli` | — | Szóbeli tételek (20) | `viewSzobeli` T:2713 | ✓ |
| `#/szobeli/<id>` | `e1…e8`, `m1…m12`; `?gyakorlo=1` | Tétel (M11: 18.8 phone screens) | T:2721 | ✓ |
| `#/szobeli/huzas` | — | Tételhúzás-szimulátor | `viewSzim` T:2580 | ✓ |
| `#/idovonal` | `?temakor tema hely kulcs` | Idővonal | `viewIdovonal` T:2763 | ✓ |
| `#/fogalomtar`, `#/szemelyek` | `?q`, `?temakor` | Lexicons | `lexView` T:2793, T:2807, T:2811 | ✓ |
| `#/terkepek[/<map>]` | e.g. `trianon` | Térképek és ábrák | `viewTerkepek` T:2817 | ✓ |
| `#/kovetelmeny` | `?q`, `?temakor` | Követelménytábla | `viewKovetelmeny` T:1446 | ✓ |
| `#/haladas`, `#/terv`, `#/vizsga` | — | — | T:2869, T:2952, T:2937 | ✓ |
| `#/kereses` | `?q`, `?t=<type>` | Keresés | `viewKereses` T:3015 | ✓ |
| `#tananyag`, `#main` (no slash) | — | Ignored on `hashchange`, so the previous page stays; on first load they open the home | T:267, T:3074 | ⚠ |

### 1.3 Matek (`matek/index.html`)

| Route pattern | Params | Page | Handler | Status |
|---|---|---|---|---|
| `#/` | — | Kezdőlap („Matematika”) | `pageHome` E:200 | ✓ |
| `#/temak` | — | Tananyag (all 52 lessons) | `pagePath` E:342 | ✓ |
| `#/tema/<topic>` | `t1`…`t5` | Topic page with a sidebar TOC | `pageTopic` E:349 | ✓ |
| `#/<topic>` (bare) | `t5` | Topic page | E:1955 default | ✓ (legacy) |
| `#/lecke/<lecke>` | — | Lesson | `pageLesson` E:883 | ✓ |
| `#/<lecke>` (bare) | `valoszinuseg` | Lesson | E:1955 default | ✓ (legacy) |
| `#/lecke/<lecke>/<chapter>` | `bevezetes fogalmak tablazat szemleltetes valasztas modszer peldak hibak osszefoglalas felidezes onellenorzes` (`lxChaptersM` E:675) | Lesson at the chapter | `wireLesson` E:935 | ✓ |
| Legacy step slugs | `attekintes osszegzes gyakorlas` (`STEPS` E:80); `kell kartyak onellenorzes osszefoglalo kapcsolatok` (`STEP_ALIAS` E:84); `kepletek` → `fogalmak` (E:960); unknown → first unread chapter | Lesson | E:958–962 | ✓ |
| `#/gyakorlas` | `?tema szint mod=ismetlendo lecke` | Gyakorlás: a 5-problem run builder, **not a hub** | `pagePractice` E:1122 | ✓ |
| `#/gyakorlas/menet`, `/eredmeny` | — | Active run and its result (without a run: silently the hub) | E:1146, E:1160 | ✓/⚠ |
| `#/gyakorlas/lista` | `?tema`, `?szint` | Összes feladat | `pageProblemList` E:1180 | ✓ |
| `#/kepletek` | `?tema`, `?mem=fejbol\|tabla\|nincs\|bizonyit`, `?q` | Képlettár | `pageFormulas` E:1218 | ✓ |
| `#/ismetles` | — | „Ismétlés” redirect page | `pageReview` E:1249 | ✓ (legacy; `EF:68`) |
| `#/erettsegi` | `tema lecke sor resz allapot pont q x=<exam>-<n><part>` | Official tasks; **`?x=` is the task deep link** (PDF links use it) | `pageExams` E:1824 | ✓ |
| `#/erettsegi/<anything>` | — | Path ignored; the hub opens | E:1951 | ⚠ |
| `#/proba[/<exam>]` | `24maj`…`26okt` | Próbaérettségi | `pageProba` E:1744 | ✓; pre-2024 ✗ |
| `#/szobeli[/<n>]` | n = 1…25 scrolls to `#tetel-n` on one page | Szóbeli tételek | `pageOral` E:1567, E:1987 | ✓ |
| `#/kovetelmenyek` | `?q tema szint allapot` | Követelmények és lefedettség | `pageRequirements` E:1494 | ✓ |
| `#/haladas`, `#/terv`, `#/vizsga`, `#/forrasok` | — | — | E:1442, E:1401, E:1539, E:1903 | ✓ |
| `#/kereses` | `?q` | Keresés | `pageSearch` E:1260 | ✓ |
| `#/tananyag`, `#/tananyag/<id>`, `#/kovetelmeny` | — | — | — | ✗ (the §5.1 targets do not exist yet) |

### 1.4 Portal and Ismétlés

| URL | Params | Page | Source |
|---|---|---|---|
| `index.html` | none (no hash routes; in-page anchors `#terv`, `#app`, `#mentes`) | Portal | `portal/index.html` |
| `ismetles.html` | `?s=m\|t\|e` (one subject for this visit), `&t=<topic>` (pre-ticks a topic, needs `s`), `&l=<lesson>[,<lesson>]` (pre-ticks lessons in the topic) | Shared Ismétlés and PDF builder | `portal/ismetles.html:157–170` |

---

## 2. Which navigations list each route

### 2.1 The navigations

| Navigation | Magyar | Töri | Matek |
|---|---|---|---|
| Top nav (desktop only) | Kezdőlap · Tananyag · Gyakorlás · Érettségi · **Szóbeli** (`TOPNAV` M:703) | Kezdőlap · Tananyag · Gyakorlás · Érettségi · **Szóbeli** (`src/index.html`) | Kezdőlap · Tananyag · Gyakorlás · Érettségi · **Képlettár** (`matek/src/shell.html`) |
| Header buttons | Menü (at every width) · search (desktop input `#topq`, phone dialog) · theme | Menü · search (a **link** to `#/kereses`) · theme | Menü · search (a toggle that opens a form) · theme |
| Brand „érettségi” | → portal | → portal | → portal |
| Bottom bar (phone) | Kezdőlap · Tananyag · Gyakorlás · Érettségi · Több (M:711) | same (`.tabbar`) | same (EF:53) |
| Drawer, group „Tanulás” | Kezdőlap, Tananyag, Gyakorlás, **„🗂️ Ismétlés”** (emoji, M:692), Érettségi feladatok, Próbaérettségi, Szóbeli tételek | same, without the emoji | same |
| Drawer, group „Saját” | Tanulási terv, Haladás | same | same |
| Drawer, group „Kézikönyv” | Szerzők és művek, Fogalomtár, Követelménytábla, A vizsga | Idővonal, Térképek, Személyek, Fogalomtár, A vizsga, Követelménytábla, **Keresés** | Képlettár, Követelmények és lefedettség, A vizsga, **Források** |
| Drawer footer | „Minden tantárgy”, plus „Másik tantárgy” × 2 | same | same |
| Drawer items in total | 13 + 3 | **16** + 3 | 13 + 3 |
| Hidden side nav (`display:none` at both widths) | `#sidenav` = the drawer again (13) | `.sidenav` = the drawer again (16) | — |
| Footer | Minden tantárgy · Történelem · Matematika (emelt szint) · Keresés · „Haladás mentése” · A vizsga | Minden tantárgy · Irodalom · Matematika · Keresés · Haladás mentése · A vizsga | Minden tantárgy · Magyar · Történelem · Követelmények és lefedettség · Források · Keresés · Haladás mentése |
| Subject switch (home intro only, hidden < 720 px) | Történelem · Matek | Irodalom · Matek | Irodalom · Történelem |
| Home shortcut list | „Kézikönyv”: Szóbeli tételek, Ismétlés, Szerzők és művek, Fogalomtár, Korszaktérkép, Vizsgastratégia (M:1003) | „Gyűjtemény”: Témakör-felmérés, Esszéíró, Próbaérettségi, Szóbeli, Idővonal, Térképek, Fogalomtár, Személyek (T:472) | „Kézikönyv” section (Képlettár, Szóbeli tételvázlatok, Követelmények…) |
| Portal | 3 subject cards, header subject links ×3, footer ×3; quick links: „Ismétlés: feladatsor PDF-ben”, „Magyar próbaérettségi”, „Matek próbaérettségi” (`portal/index.html:222`) | — | — |

### 2.2 Where each page can be reached from

Key: TN = top nav, BB = bottom bar, DR = drawer, FT = footer, HM = home shortcut, GY = Gyakorlás hub, PT = portal, L = in-lesson link.

| Destination | Magyar | Töri | Matek |
|---|---|---|---|
| Kezdőlap | TN, BB, DR, crumbs (töri) | TN, BB, DR, crumbs | TN, BB, DR |
| Tananyag | TN, BB, DR, home hero button, crumbs | TN, BB, DR, home hero button, crumbs | TN, BB, DR, crumbs |
| Gyakorlás | TN, BB, DR | TN, BB, DR | TN, BB, DR, L („Gyakorlómenet”) |
| Érettségi feladatok | TN, BB, DR, GY banner, L | TN, BB, DR, GY banner, L | TN, BB, DR, L |
| Ismétlés (PDF) | DR, HM, GY, L, PT | DR, GY, L, PT | DR, PT (**no lesson link**) |
| Próbaérettségi | DR, Érettségi page (screen 1.4), PT | DR, GY (screen 4), HM | DR, Érettségi page (screen 5), PT |
| Szóbeli | TN, DR, HM, L badge, PWA shortcut | TN, DR, HM, PWA shortcut | DR, HM |
| Képlettár / Fogalomtár | DR, HM | DR, HM | **TN**, DR, HM, L |
| Haladás | DR, HM „Részletek”, FT „Haladás mentése” | same | DR, HM, FT |
| Tanulási terv | DR | DR, HM FAQ | DR, HM |
| Keresés | header, FT | header, **DR**, FT | header, FT |
| A vizsga | DR, HM, FT | DR, FT | DR, HM |
| Követelmény | DR, Tananyag „Áttekintő térképek” | DR | DR, FT, HM |
| Források | — | — | DR, FT |
| Korszaktérkép | Tananyag, HM, author box in a lesson | — | — |
| Témakör-felmérés | — | GY, HM only | — |
| Diagnózis / memoriter / kvíz / feladatok | GY only | diagnózis and évszám: GY only | lista: link at the bottom of Gyakorlás |
| Other subjects | DR ×2, FT ×2, switch (desktop home), brand → portal | same | same |

### 2.3 Duplicates and counts

All numbers below were measured. „Chrome” means the header, top nav, bottom bar, crumbs, lesson map, chapter stepper and footer. The `navLinks` column uses the `audit-clutter` selector, and my run matches `clutter.json` exactly for every page in it.

| Page | Width | Chrome controls on the page | Chrome in the first screen | `navLinks` (clutter.json) | Same destination twice on one viewport |
|---|---|---|---|---|---|
| Magyar home | 390 | 15 | 9 | 17 (17) | Tananyag: bottom bar + hero button; Haladás and A vizsga: home + footer |
| Töri home | 390 | 15 | 9 | 17 (17) | Tananyag: bottom bar + hero; Keresés: header + footer |
| Matek home | 390 | 16 | 9 | 16 (16) | Tananyag, Gyakorlás, Érettségi: bottom bar + home rows |
| Magyar lesson (Petőfi) | 390 | 20 | 12 | 27 (—) | Tananyag: crumbs + bottom bar |
| Töri lesson (A szabadságharc) | 390 | 21 | 14 | 23 (—) | Kezdőlap and Tananyag: crumbs + bottom bar |
| Matek lesson (Valószínűség) | 390 | 21 | 13 | 25 (—) | Tananyag: crumbs + bottom bar |
| Magyar home | 1280 | 16 | 10 | 18 (18) | Tananyag: top nav + hero; Szóbeli: top nav + home; other subjects: switch + footer |
| Töri home | 1280 | 17 | 11 | 19 (19) | same, plus Keresés: header + footer |
| Matek home | 1280 | 18 | 11 | 18 (18) | Tananyag, Gyakorlás, Érettségi, Képlettár: top nav + home rows |
| Magyar lesson | 1280 | 34 | 27 | 41 (40 in „all” mode) | Tananyag: top nav + crumbs; „Érettségi feladatok”: lesson map + lesson header button |
| Töri lesson | 1280 | 33 | 26 | 35 (34) | Kezdőlap and Tananyag: top nav + crumbs; `…/onellenorzes`: lesson map + header button |
| Matek lesson | 1280 | 32 | 24 | 36 (35) | Tananyag: top nav + crumbs; `…/onellenorzes` ×3, `…/felidezes` ×2 |

Lesson averages in `clutter.json` (1280, „all” mode): magyar 36.5 (29–40), töri 34.0, matek 34.1. The §10 target is ≤ 8 on a phone. Today a subject home already shows 9 chrome controls in the first screen of a phone, and 15–17 on the whole page.

**The lesson outline is rendered once in the DOM.** It is one `.lx-ml` list with 14, 12 or 11 links, shown as a „Fejezetek” toggle on phones and expanded on desktop.

What does repeat:
- the „Kész, következő …” stepper after every chapter (27, 23 or 21 `.ers-chn` buttons in the DOM);
- the „N érettségi feladat” jump in the lesson header and again in the map;
- the hidden `#sidenav` copy of the drawer.

Matek topic pages add a seventh navigation: a sidebar „Tartalomjegyzék” (`renderSidebar` E:178), visible at both widths with 10 links.

---

## 3. Inconsistencies between the subjects

| Aspect | Magyar | Töri | Matek |
|---|---|---|---|
| Lesson route | `#/tananyag/<id>` | `#/tananyag/<id>` | `#/lecke/<id>`, bare `#/<id>` |
| Topic route | `#/tananyag/tema/<id>` | `#/tananyag/tema/<id>` | `#/tema/<id>`, bare `#/<id>` |
| Tananyag route | `#/tananyag` | `#/tananyag` | `#/temak` |
| Requirements | `#/kovetelmeny`, label „Követelménytábla” | `#/kovetelmeny`, „Követelménytábla” | `#/kovetelmenyek`, „Követelmények és lefedettség” |
| Task page | `#/erettsegi/<id>` | `#/erettsegi/<id>` | `#/erettsegi?x=<id>` |
| Task filter params | `topic lesson set part status pts` (English) | `temakor lecke sor resz allapot pont` | `tema lecke sor resz allapot pont` |
| Lesson chapter IDs | first chapter `attekintes`, plus `osszefoglalas` | `attekintes`, no `osszefoglalas` | `bevezetes`, plus `osszefoglalas` |
| Tétel route | `#/szobeli/<nyelv\|irodalom>/<n>` (own page) | `#/szobeli/<e1\|m11>` (own page) | `#/szobeli/<n>` (anchor on one long page) |
| Fifth top-nav item | Szóbeli | Szóbeli | Képlettár |
| Kézikönyv order | …, Követelménytábla, A vizsga | …, A vizsga, Követelménytábla, Keresés | Képlettár, Követelmények…, A vizsga, Források |
| Search control | input + dialog (`data-act="opensearch"`) | a link to the `#/kereses` page | a toggle opening an inline form |
| Gyakorlás | a hub of tiles: „Fogalmazás · Ismétlés · Feladatok a leckékből” | a hub: „Esszé · Feladattípusok · Ismétlés · Próbavizsga” | a problem-run builder („5 feladatos menet indítása”); no próba, no szóbeli, no Ismétlés |
| Home section names | Mai terv, Haladás, Tananyag, Soron következő, **Kézikönyv**, A vizsga, Gyakori kérdések | Mai terv, Haladás, **Korszakok**, Soron következő, **Gyűjtemény**, Gyakori kérdések | **Így haladj**, **Tanulási terv**, Haladás, Tananyag, Kézikönyv, A vizsga |
| Home primary button | „Folytatás” / „Első lecke” | „Kezdés” (starts Mai terv) / „Folytatom a mai tervet” | „Folytatás” / „Kezdés az első leckével” |
| Lesson header shortcuts | „N érettségi feladat”, „A témakör összes feladata (N)”, „Ismétlés PDF-ben” | same | „N érettségi feladat”, „Gyakorlómenet”, „Kártyák” (no Ismétlés) |
| Mock exam on Érettségi page | yes (top) | **no** | yes (screen 5) |
| Portal próbaérettségi shortcut | yes | **no** | yes |
| Ismétlés drawer icon | emoji „🗂️” (M:692) | SVG | none |
| Haladás backup | subject backup („Mentés JSON-fájlba”, „Mentés kódként”) **plus** the shared „Mentőfájl letöltése” | „Letöltés JSON-fájlként”, „Másolható kód”, plus shared | „Mentés fájlba”, „Mentési kód mutatása”, plus shared |
| Standalone sibling link | `claude.ai/artifact/SXfVD1Dqa9eX6ZyD7LSEJ4` (M:706) | `claude.ai/artifact/S4AbdkHpxUq9HyJiTwNy1j` (T:431) | the public GitHub Pages URL (EF:5) |
| Desktop sidebar | none | none | yes, on topic pages |

Copy mismatch: both Gyakorlás hubs open with „A hivatalos érettségi feladatsorok a **Feladatok** menüben vannak” (M:2849, T:1658). No menu is called „Feladatok”: the bottom bar says „Érettségi” and the drawer says „Érettségi feladatok”.

---

## 4. Dead ends, loops and hidden pages

1. **Töri `#/tananyag/<id>/osszefoglalas` gives a 404, and it is generated by the app.**
   - It comes from „Kezdés” and the Mai terv row (T:399) whenever the next step is 5.
   - It also comes from the „Folytatás” stage card and every lesson row of Tananyag (`lessonHrefT` T:455) for saves with `steps` but no `ch`.
   - Measured: the Tananyag row for A szabadságharc pointed at `/osszefoglalas`.
   - Fix now: add `osszefoglalas: 'felidezes'` to `LX_ALIAS`.
2. **Töri `#/tananyag/<id>/erettsegi` and `/egyben` give a 404,** but the same links work in magyar (M:1906, M:1902). Cross-subject links with the magyar shape will break.
3. **Redirect pages are an extra hop.** `#/ismetles` and `#/gyakorlas/kartyak` (all subjects) are pages whose only job is „Témakörök kiválasztása” → `ismetles.html`. Only old bookmarks reach them; they should become real redirects.
4. **Ismétlés has no way back.** `ismetles.html` reached from a lesson only offers the portal and the subject homes; returning to the lesson needs the browser's back button. „Összegyűjtöm” sits at screen 4.8 on a phone.
5. **Matek silent fallbacks.**
   - `#/gyakorlas/menet` and `/eredmeny` without a run open the hub.
   - `#/erettsegi/<id>` ignores the id.
   - Unknown chapter slugs open the first unread chapter.
   - Graceful, but they hide broken links from tests.
6. **Offline.**
   - A static lesson page (`*/lecke/<id>.html`) opened offline is not in `FILES` (excluded in `scripts/build-combined.mjs`, „statikus leckeoldalak … nem kerülnek az offline tárba”). The service worker then silently serves the portal (`portal/sw.js:141`).
   - On the offline page, „Újrapróbálom” rebuilds the URL from the path only (`sw.js:111`), so a deep link's hash is lost and the retry opens the subject home.
7. **Pages reachable from only one hidden place:**
   - töri `#/felmeres` (Gyakorlás „Próbavizsga” section at screen 4, and the home „Gyűjtemény”);
   - töri `#/gyakorlas/evszam` and `#/gyakorlas/diagnozis`;
   - töri `#/szobeli/huzas` (only from the Szóbeli list);
   - magyar `#/gyakorlas/memoriter`, `/diagnozis`, `/feladatok` and `/kviz` (Gyakorlás tiles only; kviz also from the home when today's plan is done);
   - magyar `#/tananyag/korszakok`;
   - matek `#/gyakorlas/lista` (one link at the bottom of Gyakorlás);
   - matek `#/forrasok` (drawer and footer).
8. **Pages too long to have an obvious next step:**
   - töri tétel M11: 18.8 phone screens;
   - töri Tananyag: 11.8;
   - magyar Szóbeli: 8.1;
   - matek Haladás: 9.5, with the shared backup at screen 8.6.
9. **The magyar lesson end** („Végeztél a leckével?”, M:2040) offers „Vissza: Összefoglalás” → `/osszefoglalas`. For lessons without that chapter it lands on Felidézés or Önellenőrzés, so the label is wrong.
10. **Next steps are mismatched.** The töri Gyakorlás offers Próbaérettségi, but the töri Érettségi page does not. Magyar and matek are the other way round.

---

## 5. Taps to the 10 most common tasks (phone, 390 px)

Counting rules:
- Taps only; typing is noted as „+ type”; „(scr N)” means the target sits at about phone screen N.
- The state was seeded with a lesson in progress in each subject.
- „From portal” means the portal first screen, with the subject cards at screen 1.7 (magyar), 2.1 (töri) and further down (matek).

| # | Task | From subject home (current path) | Taps | From portal | Taps |
|---|---|---|---|---|---|
| 1 | Continue where I left off | magyar „Folytatás” (scr 1.3); töri stage „Folytatás” (scr 1.7; **can 404**, §4.1); matek „Folytatás” (scr 1.3) | 1 | Subject card → „Folytatás”. The card shows „Folytasd: <lecke>” but opens the subject home | 2 |
| 2 | Open a specific lesson | **Magyar Petőfi:** BB Tananyag → „Életművek a magyar irodalomból – kötelező szerzők” (scr 2.2) → Petőfi. Or search → „petofi” + type → suggestion (2). **Töri A szabadságharc:** BB Tananyag → row (scr 1.5 here; deeper in the 11.8-screen list otherwise). **Matek Valószínűség:** BB Tananyag → row at **scr 7.5** | 3 / 2 / 2 | +1 | 4 / 3 / 3 |
| 3 | Open the official tasks of a lesson | Task 2, then „N érettségi feladat” in the lesson header (scr 1.6–1.7) | 4 / 3 / 3 | +1 | 5 / 4 / 4 |
| 4 | Build an Ismétlés PDF for one topic | Több → Ismétlés → tick topic → „Összegyűjtöm” (scr ~4.8) → „PDF letöltése”. From a magyar or töri lesson: „Ismétlés PDF-ben” (topic and lesson preset) → „Összegyűjtöm” → „PDF letöltése” = 3. Matek lesson: no link | 5 | „Ismétlés: feladatsor PDF-ben” → tick topic → „Összegyűjtöm” → „PDF letöltése” | 4 |
| 5 | Start a próbaérettségi | Több → Próbaérettségi → set → „Indítás – 240 perc” (magyar) / „Indítás – 180 perc” (töri) / „Indítás – …” (matek) | 4 | Magyar and matek: quick link → set → Indítás = 3. **Töri:** card → Több → Próbaérettségi → set → Indítás = 5 | 3 / 5 / 3 |
| 6 | Open an oral topic | Több → Szóbeli tételek → tétel (töri M11 at scr 2.6); desktop: TN „Szóbeli” → tétel = 2; matek: Több → Szóbeli → tap (anchor) | 3 | +1, or the PWA shortcut „Magyar szóbeli” / „Töri szóbeli” → tétel = 2 | 4 |
| 7 | Look up a term / formula | Search icon + type → result (magyar, töri, matek); or Több → Fogalomtár / Képlettár (+ type). Desktop matek: TN „Képlettár” = 1 | 2 | +1 | 3 |
| 8 | See my progress | Több → Haladás; or the home „Részletek” (scr 3) = 1 + scroll | 2 | The portal „Haladás” section is a summary only (scr ~5), no tap | 0 (summary) / 3 (detail) |
| 9 | Make a backup | Több → Haladás → „Mentőfájl letöltése” at **scr 7.3 / 6.1 / 8.6**, below a second, subject-only backup. Or the footer „Haladás mentése” → scroll → button | 3 | „Mentőfájl letöltése” at scr 6.2 | 1 (+ long scroll) |
| 10 | Switch subject on the equivalent page (e.g. magyar Szóbeli → töri Szóbeli) | Több → „Másik tantárgy · Történelem” (opens töri **home**) → Több → Szóbeli tételek. Desktop: Menü → Történelem → TN Szóbeli = 3. There is no switcher on non-home pages, and the home switcher is hidden on phones | 4 | n/a | — |

---

## 6. External entry points that must keep working

| Entry point | URLs it uses | Source |
|---|---|---|
| PWA manifest | `start_url ./index.html`, `scope ./`; shortcuts `./magyar/index.html`, `./tori/index.html`, `./matek/index.html`, `./tori/index.html#/szobeli`, `./magyar/index.html#/szobeli` | `scripts/build-combined.mjs` (`manifest.shortcuts`) |
| Static lesson pages | 48 + 45 + 53 pages (`<subj>/lecke/<id>.html`, plus `index.html`). Buttons: magyar `../index.html#/tananyag/<id>` and `#/erettsegi?lesson=<id>`; töri `#/tananyag/<id>` and `#/erettsegi?lecke=<id>`; **matek `#/lecke/<id>` and bare `#/erettsegi`** (no lesson filter). Breadcrumbs `../../index.html`, `../index.html`. In-text `[[id]]` → `<id>.html` | `scripts/static-pages.mjs:62, 93, 118, 144, 158` |
| `sitemap.xml` | 150 URLs: portal, the three subject homes and all static lesson pages under `https://antalneu.github.io/magyar-erettsegi-kozepszint/` | `scripts/static-pages.mjs:165–169` |
| Ismétlés PDF links („Megoldás online ›”, clickable) | absolute `<origin>/magyar/index.html#/erettsegi/<taskId>`, `<origin>/tori/index.html#/erettsegi/<taskId>`, `<origin>/matek/index.html#/erettsegi?x=<exam>-<n><part>` (archived matek tasks: the útmutató PDF `#page=` instead). Printed PDFs live forever, so these three shapes need permanent redirects | `scripts/review-data.mjs` (`href:`), `portal/ismetles.html:611–661` (`abs(t.href)`), `shared/ers-pdf.js:104` |
| Subject links in the app → Ismétlés | `../ismetles.html?s=m\|t\|e[&t=<topic>[&l=<lesson>]]` | M:670, T:1712, E:86 |
| Portal → apps | `magyar/index.html`, `tori/index.html`, `matek/index.html`, `magyar/index.html#/proba`, `matek/index.html#/proba`, `ismetles.html`, `ismetles.html?s=<k>` | `portal/index.html:213–222, 284, 314` |
| `window.__SITE__` | apps: `{home:'../index.html', subjects:[{href:'../magyar/index.html'},…], review:'../ismetles.html', sibling}`; portal: the same with `href` without `../`. Used by the brand, drawer, footer and switch | `scripts/build-combined.mjs` (`site()`, `portalERS`) |
| Standalone fallbacks | magyar → `claude.ai/artifact/SXfVD1Dqa9eX6ZyD7LSEJ4`; töri → `claude.ai/artifact/S4AbdkHpxUq9HyJiTwNy1j`; matek → `https://antalneu.github.io/magyar-erettsegi-kozepszint/` + `index.html`, `magyar/index.html`, `tori/index.html` | M:706, T:431, EF:5–12 |
| Offline page | Links to `BASE` (portal) and `BASE + path` („Újrapróbálom”) | `portal/sw.js:106–112` |
| Links in data | magyar `[[lecke-id]]` (551), `[[w:work]]` (363), `[[a:author]]` → `#/tananyag/<id>`, `#/szerzok/mu/<id>`, `#/szerzok/<id>` (`refLink` M:213); `data/lessons/sz-szobeli.json:258` contains the literal text „#/szobeli”. Töri `src/data/gyakorlas.json` `"link"`: `#/fogalomtar`, `#/gyakorlas/evszam`, `#/szemelyek`, `#/gyakorlas/forras\|terkep\|tablazat\|kep\|rovid\|kifejtos`, `#/vizsga`. Matek data parts: none | data files |
| Tests asserting routes | `scripts/smoke.mjs` (≈100 magyar routes, including `#/gyakorlas/kartyak?tema=ir-t1`, `#/tananyag/ir-arany/erettsegi`, `/egyben`, `#/szobeli/nyelv/1.5` → error); `check-interactive.mjs` (`#/lecke/hasonlosag/szemleltetes`, `#/erettsegi?x=25maj-1a`, `#/tananyag/ny-mondattan/elemzo`, `#/gyakorlas/esszeiro/K2412-13`, `#/gyakorlas/lista`); `check-proba.mjs` (`#/proba/25maj`, `#/proba/25okt`, `#/vizsga`); `check-pwa.mjs` (`#/temak`, `#/szobeli/m11`, `#/terkepek/trianon`, `ismetles.html`); `check-review.mjs` (`#/gyakorlas/kartyak`, `#/ismetles`, `ismetles.html?s=m\|t\|e`, `?s=t&t=`); `check-srs.mjs` (`#/erettsegi/K2011-02`, `#/haladas`); `a11y.mjs` (`#/lecke/halmazok`, `#/kovetelmenyek`, `#/kepletek`, `#/idovonal`, `#/proba/24maj…26okt`); `redesign-shots.mjs`; töri `scripts/smoke.py:61` (`#/tananyag#tk-t5`, `…/korszak`, `…/szereplok`, `#/felmeres/t4`, `#/gyakorlas/kartyak?ma=1`, `#/szobeli/huzas`, `#/kereses?q=kisantant&t=Lecke`) | — |

---

## 7. Draft old → new route map (§5.1)

New skeleton, the same in every subject:
- `#/` Ma;
- `#/tananyag[/<témakör>|/<lecke>[/<szakasz>]]`;
- `#/gyakorlas[/…]`;
- `#/haladas`;
- `#/kezikonyv/<…>`;
- `#/kereses`.

Proposed sub-paths are marked *(proposal)*. Section names follow §5.3: `lenyeg`, `tananyag`, `igy-csinald`, `ellenorizd`, `erettsegi`, `kapcsolodik`.

Machine-readable form for the redirect test: `subject | old pattern | new target`. `{x}` is copied, and query keys are mapped as noted.

| Subj | Old pattern | New target | Home |
|---|---|---|---|
| * | `#/` | `#/` | Ma |
| m,t | `#/tananyag` (`?terulet=`) | `#/tananyag` (`?terulet=`) | Tananyag |
| e | `#/temak` | `#/tananyag` | Tananyag |
| m,t | `#/tananyag/tema/{id}` | `#/tananyag/tema/{id}` | Tananyag |
| e | `#/tema/{id}`, bare `#/{topicId}` | `#/tananyag/tema/{id}` | Tananyag |
| m,t | `#/tananyag/{lecke}` (`?f=`) | `#/tananyag/{lecke}` (`?f=`) | Tananyag |
| e | `#/lecke/{lecke}`, bare `#/{lessonId}` | `#/tananyag/{lecke}` | Tananyag |
| m | `/{lecke}/attekintes` | `/{lecke}/lenyeg` | Tananyag |
| m | `/{lecke}/kor\|szerzo\|muvek\|versek\|magyarazat\|fogalmak\|palya\|temak\|ertelmezes\|szereplok` | `/{lecke}/tananyag` | Tananyag |
| m | `/{lecke}/modszer\|peldak\|elemzo\|dolgozatok\|hibak` | `/{lecke}/igy-csinald` | Tananyag |
| m | `/{lecke}/osszefoglalas\|felidezes\|onellenorzes` | `/{lecke}/ellenorizd` | Tananyag |
| m | `/{lecke}/kapcsolodasok` | `/{lecke}/kapcsolodik` | Tananyag |
| m,t | `/{lecke}/erettsegi` | `/{lecke}/erettsegi` | Tananyag |
| m | `/{lecke}/egyben` | `#/tananyag/{lecke}` (the whole page) | Tananyag |
| t | `/{lecke}/attekintes\|korszak\|reszletek` | `/{lecke}/lenyeg` | Tananyag |
| t | `/{lecke}/idovonal\|okok\|abrak\|terkep\|osszefuggesek\|fogalmak\|szereplok` | `/{lecke}/tananyag` (anchor to the sub-block) | Tananyag |
| t | `/{lecke}/modszer\|peldak\|hibak` | `/{lecke}/igy-csinald` | Tananyag |
| t | `/{lecke}/felidezes\|onellenorzes\|osszefoglalas` | `/{lecke}/ellenorizd` | Tananyag |
| e | `#/lecke/{l}/bevezetes\|attekintes\|kell` | `#/tananyag/{l}/lenyeg` | Tananyag |
| e | `#/lecke/{l}/fogalmak\|tablazat\|szemleltetes\|valasztas\|kepletek` | `#/tananyag/{l}/tananyag` | Tananyag |
| e | `#/lecke/{l}/modszer\|peldak\|hibak` | `#/tananyag/{l}/igy-csinald` | Tananyag |
| e | `#/lecke/{l}/osszefoglalas\|osszegzes\|osszefoglalo\|kapcsolatok\|felidezes\|kartyak\|gyakorlas\|onellenorzes` | `#/tananyag/{l}/ellenorizd` | Tananyag |
| m | `#/tananyag/korszakok` | `#/kezikonyv/korszakok` *(proposal; or a Tananyag view)* | Kézikönyv |
| * | `#/gyakorlas` | `#/gyakorlas` (the hub) | Gyakorlás |
| m,t | `#/erettsegi` (+ filters) | `#/gyakorlas/feladatok` with unified params: `topic\|temakor\|tema` → `tema`, `lesson\|lecke` → `lecke`, `set\|sor` → `sor`, `part\|resz` → `resz`, `status\|allapot` → `allapot`, `pts\|pont` → `pont`; keep `q csop szk era altema mind` | Gyakorlás |
| e | `#/erettsegi` (+ `tema lecke sor resz allapot pont q`) | `#/gyakorlas/feladatok` (same) | Gyakorlás |
| m,t | `#/erettsegi/{taskId}` | `#/gyakorlas/feladatok/{taskId}` | Gyakorlás |
| e | `#/erettsegi?x={xid}` | `#/gyakorlas/feladatok/{xid}` | Gyakorlás |
| * | `#/proba[/{set}]` | `#/gyakorlas/proba[/{set}]` | Gyakorlás |
| m | `#/szobeli`, `#/szobeli/{kind}/{n}` (`?mod=felmondas`) | `#/gyakorlas/szobeli[/{kind}/{n}]` | Gyakorlás |
| t | `#/szobeli[/{id}]` (`?gyakorlo=1`), `#/szobeli/huzas` | `#/gyakorlas/szobeli[/{id}]`, `#/gyakorlas/szobeli/huzas` | Gyakorlás |
| e | `#/szobeli[/{n}]` | `#/gyakorlas/szobeli[/{n}]` | Gyakorlás |
| * | `#/ismetles`, `#/gyakorlas/kartyak` (any query) | `../ismetles.html?s={k}` (a direct redirect, no intermediate page) | Gyakorlás |
| m | `#/gyakorlas/fogalmazas…`, `/muhely`, `/onertekeles…` | the same paths under `#/gyakorlas` (essay workshop) | Gyakorlás |
| m | `#/gyakorlas/kviz`, `/memoriter`, `/diagnozis`, `/feladatok` | unchanged under `#/gyakorlas`; **flag**: `/feladatok` (lesson `check.tasks`) collides with the proposed `feladatok` = official tasks, so rename it to `/sajat-feladatok` *(proposal)* | Gyakorlás |
| t | `#/gyakorlas/{tipus}`, `/kifejtos`, `/esszeiro…`, `/mintaesszek…`, `/evszam`, `/diagnozis` | unchanged | Gyakorlás |
| t | `#/felmeres[/{tk}]` | `#/gyakorlas/felmeres[/{tk}]` | Gyakorlás |
| e | `#/gyakorlas?…`, `/menet`, `/eredmeny`, `/lista` | `#/gyakorlas/menet…` *(proposal: the run builder moves off the hub root)* | Gyakorlás |
| * | `#/haladas` | `#/haladas` | Haladás |
| * | `#/terv` | `#/haladas` (anchor to the plan settings) | Haladás |
| m | `#/szerzok[/{a}]`, `#/szerzok/mu/{w}` | `#/kezikonyv/szerzok[/{a}]`, `#/kezikonyv/mu/{w}` *(proposal; work pages may stay addressable from lessons)* | Kézikönyv |
| m,t | `#/fogalomtar` (`?q`, `?tema\|temakor`) | `#/kezikonyv/fogalomtar` | Kézikönyv |
| t | `#/idovonal`, `#/terkepek[/{id}]`, `#/szemelyek` | `#/kezikonyv/idovonal`, `/terkepek[/{id}]`, `/szemelyek` | Kézikönyv |
| e | `#/kepletek` (`?tema`, `?mem`, `?q`) | `#/kezikonyv/kepletek` | Kézikönyv |
| m,t | `#/kovetelmeny` | `#/kezikonyv/kovetelmenyek` | Kézikönyv |
| e | `#/kovetelmenyek` | `#/kezikonyv/kovetelmenyek` | Kézikönyv |
| * | `#/vizsga` | `#/kezikonyv/vizsga` | Kézikönyv |
| e | `#/forrasok` | `#/kezikonyv/forrasok` *(flag: not in the §5.1 list; keep as a sub-page of Követelmények)* | Kézikönyv |
| * | `#/kereses?q=` (töri `&t=`) | `#/kereses?q=` | Search |
| m | `#tananyag`-style (no slash) | `#/…` (keep M:3731 for all subjects) | — |

Routes with no clean home, to decide in Phase 2:
- matek `#/gyakorlas` today is a run builder, not a hub;
- magyar `#/gyakorlas/feladatok` collides with the proposed official-tasks path;
- töri `#/tananyag/<id>/erettsegi` and `/egyben` 404 today and should be added rather than mapped;
- `#/forrasok` exists only in matek;
- the subject-only backups on each Haladás page should be dropped in favour of the shared one, without deleting keys (§2.1).

## What could not be checked

- Service-worker behaviour was read from code, not exercised: offline fallback, and loss of the hash on „Újrapróbálom”.
- PDF link targets were read from `review-data.mjs`; no PDF was generated.
- The próbaérettségi phase screens (I, II, score, result) were not walked through.
- Tap counts assume one seeded in-progress lesson. A first visit changes task 1 („Első lecke” / „Kezdés az első leckével”).
