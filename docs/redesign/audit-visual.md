# Audit: visual slop and craft (Phase 1)

**Scope.** Every screen in `docs/redesign/before/` (12 screens × 390/1280 × light/dark), the stylesheets of all five systems (magyar `app/styles.css`, töri `src/styles.css`, matek `matek/src/parts/01–05`, `shared/ers-core.css`, portal `portal/index.html` + `portal/ismetles.html`) and the UI strings in `app/app.js`, töri `src/app.js`, `shared/ers-core.js`, `matek/src/parts/5x–6x`.

**Method.** I went through unslop `signs.md` group by group. impeccable `critique`, `audit`, `craft-floor`, `typeset` and `layout` served as checklists. The impeccable detector is not vendored, so it did not run (degraded, single-context review). Computed styles come from Playwright on `build/combined`:
- the 12 screens at 1280 light, 390 light and 390 dark;
- the three lessons again in „Teljes lecke egyben” view;
- the drawer opened in each subject.

Token counts come from a CSS parser that drops `@font-face` and comments. The scripts are in the scratchpad and were not committed.

> **Correction to `baseline.md` and the brief (§3).** The drawer item „🗂️ Ismétlés” does **not** render an emoji. `app/app.js:122` (`EMO_MAP`) maps 36 emoji keys to the project's own SVG icons, so `EMO('🗂️')` at `app/app.js:692` outputs the `layers` SVG. I opened the drawer in all three subjects and found 0 pictographs visible. The emoji live only in the source, as lookup keys. The pictographs that **do** render are listed in §1.4.

---

## 1. Signs found

Format: **sign** — where — screens — fix (in the brief's terms).

### 1.1 Uppercase tracked labels (unslop: Type; brief §4 „No uppercase labels”, §10 target 0)

All of the following use `text-transform: uppercase`, and almost all add `letter-spacing: .06–.08em` at 11–12 px. Measured counts:
- per page outside lessons: 6–17;
- per full lesson: magyar Petőfi 98, töri Szabadságharc 77, matek Valószínűség 199 (of which `span.ex-label` 42 and `span.m-tag` 36).

Fix for every item below: sentence case, letter-spacing 0, `text-transform: none`, and hierarchy from size and colour only. Most of these labels should be deleted, not restyled (see 1.2).

**magyar `app/styles.css`** (26 rules)

| Line | Selector |
|---|---|
| 821 | `.kicker,.eyebrow,.crumbs,.label` (.75rem, .07em) |
| 873 | `.foot-links a` |
| 880 | `.dr-k` |
| 884 | `.drawer .nav .navgroup` |
| 896 | `.dr-xk` |
| 910 | `.btn` (every button, .75rem, .07em) |
| 929 | `.segbtn` |
| 993 | `thead th` |
| 1091 | `.ch-n` |
| 1149 | `.lesson-grid>.lsnav::before` („A lecke részei”) |
| 1162 | `.oneminute h2` |
| 1166 | `.goals h2,.goals h3` |
| 1175 | `.authorcard dt` |
| 1217 | `.okey .okl` |
| 1304 | `.lx-mt-c` |
| 1310 | `.lx-phl` (.6875rem, .08em) |
| 1328 | `.lx-phase b` |
| 1341 | `.lx-lbl` (.6875rem, .08em) |
| 1466 | `.lx-wt li.h` |
| 1524 | `.lx-next .row-k` |
| 1756 | `details.lx-pd .inner>h4` |
| 2097 | `.offpick h3` |
| 2149 | `.fg-tk` |
| 2270 | `.wk-facts dt` |
| 2291 | `.wk-asp` |
| 2326 | `.sample-fold .sf-k` |

Tracked but not uppercase:
- 709 `.memo .gap` (.06em);
- 1157 `.lsec>h2::before` (.07em, this rule also prints the section number).

**töri `src/styles.css`** (22 rules)

| Line | Selector |
|---|---|
| 632 | `.map-watch h2.lx-lbl` |
| 664 | `.kicker,.eyebrow,.crumbs,.label` |
| 711 | `.dr-k` |
| 717 | `#drawer-nav .nav-group` |
| 725 | `.dr-xk` |
| 739 | `.btn` |
| 770 | `thead th` |
| 872 | `.ch-n` |
| 907 | `#step-body .card h3` |
| 911 | `details.must>summary` |
| 951 | `.site-foot nav a` |
| 1010 | `.lx-mt-c` |
| 1016 | `.lx-phl` |
| 1034 | `.lx-phase b` |
| 1047 | `.lx-lbl` |
| 1158 | `.lx-wt li.h` |
| 1216 | `.lx-next .row-k` |
| 1448 | `details.lx-pd .inner>h4` |
| 1836 | `.cc-evl` |
| 1916 | `.eb-exl` |
| 1937 | `.ek-lbl` |
| 1982 | `.kulcs` |

Tracked map labels: 600 and 602 (`.nmap .m-lbl.big/.country/.sea`, .06–.08em). These are cartographic, so they are acceptable inside the map figure.

**matek** (24 rules)
- `03-layout.css`: 134 `.toc-title`, 157 `.eyebrow`, 526 `.ex-label`, 547 `.fn-l`, 559 `.m-tag`, 760 `.intoc-title,.keybox-title`, 883 `.oral-dl dt`.
- `04-weights.css`:
  - 205 `.eyebrow,.crumbs,.label,.toc-title,.ex-label,.m-tag,.fn-l,.intoc-title,.keybox-title,.oral-dl dt,.dr-k,.dr-xk`
  - 278 `.drawer .nav .navgroup`
  - 335 `.btn`
  - 352 `details.reveal > summary`
  - 378 `.card .k`
  - 488 `.tag` (tracked .07em, no uppercase)
  - 514 `.tablewrap thead th, …`
  - 527 `.foot-links a`
- `05-lx.css`: 26 `.lx-mt-c`, 32 `.lx-phl`, 50 `.lx-phase b`, 63 `.lx-lbl`, 189 `.lx-wt li.h`, 247 `.lx-next .row-k`, 314 `.bv-ch`, 332 `.lx-head .kicker`, 415 `.cx-l`, 439 `.mt-t thead th`.
- Uppercase written into the data rather than CSS: `span.tag.K` „ALAP”.

**shared `ers-core.css`**: 127 `.ers-ob .ers-ob-h`.

**portal `index.html`**: 62 `.label`, 107 `.btn`, 133 `footer nav a`.

**ismetles PDF**: `portal/ismetles.html:574` (`sname.toUpperCase()`) prints subject names in capitals in the generated PDF.

**Negative tracking on small text** (unslop: „never negative on small text”):
- magyar: `.brand .logo` 87 (14 px, −.02em), `.btn` 167 (15 px, −.011em, later overridden), `.badge` 189, `.tile strong` 217, `.rmeta` 233, `.stats dd small` 346, `.quicklinks strong` 399;
- töri: 196, 316, 345, 607.

Fix: 0.

### 1.2 Eyebrows and kickers above headings (craft-floor: *ban*)

| Where | Screens | Fix |
|---|---|---|
| Portal hero `span.label` „Érettségi · 2027” (`portal/index.html:62`) | 01 | Delete. The countdown belongs in the body line. |
| Subject homes `span.label` „Középszintű érettségi” / „Emelt szintű érettségi” | 02, 03, 04 | Delete. The level goes into the header subject name. |
| Lesson kicker `p.kicker` „Irodalom · 17. lecke”, „4. korszak · 1830–1896 · 24. lecke”, „5. témakör · 5.3. lecke · OH 5.2”. Generated at `app/app.js:1918`, töri `app.js` (4 `kicker` sites), `matek/src/parts/63-app.js` (1 `kicker`, 6 `eyebrow`). Styled at `app/styles.css:821–823` and `05-lx.css:332`. | 05, 06, 07 | Delete. Keep at most one quiet meta line *under* the title. |
| Work kicker „Versanalízis · Elégikus hitvesi dal” (`app/app.js:2777`) | 08 | Delete. The genre goes into the meta line. |
| „Következő lecke” over the stage-card title | 02–04 | Delete. The card's position says it. |
| Breadcrumb used as an eyebrow: „Próbaérettségi” alone above the h1 (12); „Kezdőoldal · mindhárom tantárgy” above „Ismétlés” (11). In 05–07 and 10, uppercase breadcrumbs of 2–3 levels wrap to 2 lines on a phone. | 05–07, 10–12 | One sentence-case back link, or nothing. |
| Labels inside boxes: `.lx-lbl` „A LÉNYEG EGY MONDATBAN” (08); `.oneminute h2` „Egy percben” is an **h2 rendered at 12 px/400 uppercase** above h3s at 17 px/500 (`app/styles.css:1162`, also 525). `.goals h2,.goals h3` at 1166. | 05, 08 | Make real headings in the scale, or drop the label. |

### 1.3 Section numbers 01/02/03 (craft-floor: only if the sequence carries information)

All of the following go: unnumbered sections (brief §10 „≤ 6, unnumbered”), and lists without numbers unless order matters.
- **Lesson chapters**: `.lxc-n` in Geist Mono, with roman phase labels „I. MEGÉRTÉS / II. ALKALMAZÁS / III. ISMÉTLÉS” (`LX_ROMAN` at `app/app.js:1549`, töri `app.js:550`, `63-app.js:659`; `pad2` at `app/app.js:1551`). Seen on 05, 06, 07: 11–14 numbers in the rail.
- **Fake numerals in the lesson map**: „É ÉRETTSÉGI” as a fourth phase numeral, and „→” used as an item number for „Érettségi feladatok (3)”. Screens 05–07.
- **Work page contents** 01–05 (08), and `span.lxc-n` before every h2.
- **Other generators**:
  - `.lsec>h2::before{content:attr(data-n)}` (`app/styles.css:1157`);
  - `.lx-take li::before` `decimal-leading-zero` (`app/styles.css:1346`, töri 1052, `05-lx.css:68`);
  - zero-padded rows on list pages: `app/app.js:1004` (home quick links), 2412 (mock list), 2863 (review), 2959, 3067 (essay samples), töri `app.js:489`.
- **Matek help ladder**: 48 numbered circles `span.ers-lad-n` in one lesson. The ladder is to stay, but as one control (brief §3).

### 1.4 Emoji, pictographs and glyphs used as icons (brief §7.1 „Zero emoji”, §10 target 0)

Rendered in the UI:

| Glyph | Where | Screens | Fix |
|---|---|---|---|
| „▶ Indítás (15 perc)” (U+25B6) | töri `src/app.js:2093` | 09 (visible) | Lucide `play` or no icon |
| „ℹ️ Pontátváltás:” (U+2139 U+FE0F) | töri `src/app.js:1625` | töri exam pages | Delete the icon. The bold lead word is enough. |
| Self-rating glyph tiles „✓ Megy”, „~ Bizonytalan”, „! Még nem”, „·” in coloured squares | `GY_LV` at `app/app.js:426` and töri `app.js:1207` (shared GY block) | 09 | Word plus a small status dot, or Lucide `check` / `circle-dashed` / `alert-circle` at 18 px in text colour |
| „↗” suffix on external links | `app/app.js:706`, töri `src/index.html:35` („Irodalom ↗”), töri `app.js:435` | footers | Lucide `arrow-up-right` or nothing |
| „←” / „→” in button text („← Petőfi Sándor”, „← M10”, „M12 →”) | work and tétel pages | 08, 09 | Lucide `arrow-left` / `arrow-right` |
| „✔” ×6 in lesson content | `data/lessons/sz-szovegalkotas-alapjai.json:263` | magyar lesson | A real checklist or words |

In source only (they do not render, but the „0 emoji” check will grep source):
- `EMO_MAP` with 36 emoji keys at `app/app.js:122`;
- calls at 125–148, 682–687, 692 (the „🗂️ Ismétlés” drawer item), 1913 („⏱️”), 1926 („🖨️ Nyomtatás”), 2618–2640 (tétel section icons 📄 🗂️ 🧭 📖 🔑 ✅ ❓ 🔗);
- `LSTAT` ⚪🟡🟢 at `app/app.js:827`, which is dead (never output).

Fix: key the icons by name (`SV('layers')`) and delete `EMO_MAP`.

Content, not UI (keep):
- emoji discussed as language in `data/lessons/ny-digitalis.json` and `data/oral.json` / `oral_new_nyelv.json`;
- „↔” (U+2194, which the regex counts as pictographic) ~60× as a contrast arrow in lesson text.

Exclude both from the acceptance check by path.

Icon-set inconsistency: magyar and töri drawers have one SVG set (24 px viewBox, 1.6 stroke, `currentColor`). The matek drawer has **no icons** (verified in the open drawer). `.tile strong .i` puts an icon in a lilac padded tile (`app/styles.css:2003`), which is a coloured icon box.

### 1.5 Gradients, glows, coloured fields, glass (unslop: Surfaces; brief §7.1 „no glows… no glass as decoration”)

| Sign | Where | Screens | Fix |
|---|---|---|---|
| **Page-top glow** `--u-page-glow`, two radial washes per theme | magyar `app/styles.css:1865/1869`, töri 1559/1563/1567, matek `04-weights.css:148/176`, portal `--glow` `index.html:144/153`. Applied to `body` and `.drawer .panel` at `app/styles.css:1942–1943`. | all 12, light and dark (peach, slate or lavender haze behind the header) | Delete. Flat neutral `--bg`. |
| **Coloured field** `--u-field` (three-layer radial + linear gradient) behind the „folytasd” card | magyar 1866/1870, töri 1560/1564/1568, matek 149/177, portal `--field-m/t/e` 145–147. Used by `.stage` (`app/styles.css:1947`), `.band.tint::before` (1961) and the portal `.subj.m/.t/.e` (74–76, 177–179). | 01–04 | Delete. The card sits on the page; the accent appears only on the primary button and the progress line. |
| **Band glow** `--u-band-glow` in the dark „Haladás” band | `.band:not(.tint)::before` (`app/styles.css:1958/1962`, töri 1647/1651, matek `04-weights.css:591/592`); portal `.band::before` 189 (blue and orange glows) | homes and portal below the fold | Delete the band. A section with a hairline. |
| **Glass as decoration** (backdrop-filter rules: magyar 20, töri 21, matek 6, portal 3) | `.stage-card` (`app/styles.css:1031` then 1948, blur 16→18 px, saturate 1.5), portal `.card` 84/182, `.capsule` 832/1975, `.bottomnav,.tabbar` 123/903/1991, `.toast` 1234/2055, `.today-bar` 2059, `.lx-map` 1300, töri `.tl-era` 497, `.exam-clock` 484 | 01–04 (glass card on a gradient), header and bottom bar everywhere | Opaque surfaces. A blur only on the sticky bars, where content actually scrolls under them. |
| **Coloured shadows** | `.stage-card` `rgba(40,30,25,.45)` (1948) and hover `rgba(60,30,10,.4)` (1032); matek `04-weights.css:560` (violet-tinted); portal 180/182 `rgba(30,25,20,.55)` | 01–04 | Neutral, small, or none |
| **Glossy button** `--u-btn-shadow` with `inset 0 1px 0 rgba(255,255,255,.08)` | `app/styles.css:1915`, portal 183 | every primary button | Flat fill |
| **Gradient logo mark**: a three-colour `conic-gradient` dot | `portal/index.html:51` `.brand i` | 01, 11 | Wordmark alone, or one solid dot |
| Gradient fades on rows | `.fg-sablon li` (`app/styles.css:2169`), `.xprow.hl` (`03-layout.css:986`, `04-weights.css:425`) | matek, essay workshop | Tint or nothing |
| **Matek violet**: `--subj:#6a55b5` / `#a898e6` (`04-weights.css:127/158`), lavender glow and field, portal `--violet` | 01, 04, 07 | The stereotypical AI violet. Choose matek's accent in Phase 2 (§7.1). |

### 1.6 Card-in-card nesting (craft-floor: „nested cards are always wrong”)

| Where | Screens | Measured |
|---|---|---|
| Portal: tinted subject card `.subj` → glass `.card` → progress | 01 | 3 of 3 |
| Homes: `.stage` (field) → `.stage-card` | 02–04 | 1 per page |
| Töri tétel: `section.card.sz-ccsec > li.cc-li` (cause and effect cards inside a card), plus stacked cards for Szempontok, Felelet-gyakorló mód, Vázlat, 15 perces felelet and Kidolgozott tétel | 09 | 28 boxes, 16 nested |
| Töri lesson: `section.quiz-sec > div.quiz.card > li` | 06 (full view) | depth 2, 9 + 4 |
| Magyar lesson: `section.sq > label.opt` (40 quiz options as boxes inside a quiz box), `div.card.example > div.solution` | 05 (full view) | 115 boxes in one lesson |
| Matek: `div.mistakes > li.mcard`, `figure.viz > div.viz-note` | 07 (full view) | 73 boxes |

Fix: sections separated by whitespace and a hairline. A card only where the thing is an object (lesson, task, tétel).

### 1.7 Same-size card grids

- Portal: three equal subject cards, `repeat(3,minmax(0,1fr))` with `min-height:420px` (`portal/index.html:72–73`). Screen 01.
- `.quicklinks` `repeat(3,…)` (`app/styles.css:397`, töri 341).
- `.grid` / `.notebooks` auto-fill tiles (214, 419).
- The Kiemelések chip row of four equal pills (05–08).

Fix: on the portal, one row per subject, or the continuing subject large and the others as rows.

### 1.8 Badges and pills

| Where | Screens |
|---|---|
| `.badge` (`app/styles.css:189`; 72 uses in `app/app.js`): black „Kötelező szerző”, „Új” (6 in Petőfi), and „2024. május”, „I. – Szövegértési-nyelvi”, „3.”, „2 pont”, „Új” on one task | 05, 10 |
| `.chip` (71 uses in töri `app.js`; 42 in the Szabadságharc lesson): „magyar”, „1849 után”, „Szabad témakör” | 06, 09 |
| matek `span.chip` „Gyakran jön az érettségin” (999 px, orange), `.ohnum` „OH 5.2”, `.tag.K` „ALAP”, `.lvl.l1–l4`, `span.sz-num` „M11” | 07, 09 |
| Count pills on the highlight chips („Évszámok 48”, „Fogalmak 42”) | 05–08 |
| `.ers-tag` (`shared/ers-core.css:16`) | dialogs |

Fix: meta as one quiet text line („2024. május · I. feladatlap · 3. feladat · 2 pont”). The bare „3.” on 10 means nothing.

### 1.9 One-sided border bars (craft-floor: refuse)

Counts: magyar 17 rules, töri 13, matek 31.

Most visible:
- `.wk-hero` 5 px orange bar on a cream field with the orange label „A LÉNYEG EGY MONDATBAN” (`app/styles.css:2308`, screen 08);
- `.fg-kell` 4 px (2449);
- `.net-card` 3 px (1714; töri 1406);
- töri `.cc-li` 4 px (1813), `.ln-tipp` 3 px orange (1991), `.cx-ef` (2032; 5 in 06);
- matek:
  - `.mathblock` (`03-layout.css:338`, `04-weights.css:427`; 10 per lesson);
  - `.ex-goal/.ex-data/.ex-why/.ex-check` (`03-layout.css:591–593`, `04-weights.css:417–419`; 24 per lesson);
  - `.keybox` 4 px (777), `.continue`, `.note`, `.mistakes`, `.checkhow`, `.hint`, `.feature`, `.xprow.hl`.

Valószínűség in full view has 48 side bars.

Fix: full hairline, a tint, or a leading word.

### 1.10 Hover lifts

| Lift | Where |
|---|---|
| `translateY(-2px)` | `.tile:hover,a.cardlink:hover .card` (`app/styles.css:2001`, töri 1690); `.stage-card:hover` (1032, töri 814, matek `04-weights.css:560`) |
| `translateY(-3px)` | portal `.subj:hover` (`index.html:180`, also 77) |
| `-1px` | `.lx-rc:not(.open):hover` (2012), `.gy-tile:hover` (1814), `.resume:hover` (372), `.tile:hover` (216) |
| Arrow nudge `translateX(3px)` | 1061, 2009, töri 841 |

Fix: a surface step on hover. No movement.

### 1.11 Motion: decorative, long or layout-animating

`transition: all` appears **0 times** in every file.

The infinite animation is the `.ers-spin` loading spinner (`shared/ers-core.css:47`), which is legitimate.

Decorative:
- **Scroll reveal** `.rv.wait/.rv.in`: opacity .8 s, transform .9 s (`app/styles.css:1002–1003`). Used 9× in `app/app.js`, 8× töri, 3× portal (`.rv` .7 s, `portal/index.html:135`).
- **Route fade-rise** on every navigation: `main.enter>*` .6 s (1004), redefined .4 s (2062), töri .45 s (784).
- **Header slide-in** `dockin` .6 s (832).
- **Progress grow** .7 s, .9 s, 1 s (242, 949, 2027; portal 88).
- **Ring** 1 s (338).

Layout properties animated:
- `width`: `.dots li` (1039, 2028), `.topsearch input` (846, 1982), `.lx-bar>span` (1295), matek `.sdots i`;
- `block-size` on `details::details-content` (2077–2078).

Durations and keyframes:
- 23 distinct durations in magyar (.03 s–1 s), 22 in töri;
- 16 keyframes in magyar, with `enter` defined twice;
- 17 in töri, with `enter` and `fade` defined twice.

Fix: one easing, 150–250 ms, transform and opacity only. No scroll reveal and no route animation.

### 1.12 Other template tells

**Centred stacked hero** (eyebrow → h1 → greeting → 2–3 buttons): portal, the three homes, Ismétlés (01–04, 11).

**Greeting line** „Jó estét.” in every hero (01–04).

**Three equal pill buttons in the portal hero**: „Ismétlés: feladatsor PDF-ben”, „Magyar próbaérettségi”, „Matek próbaérettségi”. No primary action, and töri próba is missing.

**The same action twice on the first screen**: on 02, „ELSŐ LECKE” (hero) and „MEGNYITÁS” (stage card) both open the same first lesson. Generic labels: „MEGNYITÁS”, „KEZDÉS”, „RÉSZLETEK”, „MIND”, „Több” (brief §4: buttons name the action).

**The home's primary label differs by subject**: „Első lecke” / „Kezdés” / „Kezdés az első leckével” + „Inkább témát választok”.

**Step dots without meaning** („••••••••”, 8, 12 or 7 dots) on the stage card (02–04).

**Filler sentences that explain the interface** (§7.4):
- „Kattints egy színre a ki- vagy bekapcsolásához. Az Átfutás elhalványítja a többi szöveget, így csak a kiemelt részek maradnak élesek.” (06–08). On a phone it should say „Koppints”.
- „A jelölésed a gyengeségtérképbe kerül.” (09)
- „A feladat az eredeti feladatlapról kivágott kép. Koppints rá a teljes méretű nézethez. A feladat szövege kereshető, felolvastatható formában a lenti feladatlap-PDF-ben is megvan.” (10)
- „Három tantárgy egy helyen: leckék, gyakorlás, hivatalos feladatsorok és a haladásod.” (01)

**Accent leak**: the shared UI block paints the irodalom orange `var(--p-orange)` (68 uses across the three stylesheets) on every subject's
- active top-nav dot (`app/styles.css:1980`, töri 1669),
- active bottom-bar icon (1996, töri 1685),
- progress line (2027, töri 1716),
- current step dot (2029),
- „Tanulom” state,
- `::selection` (1944),
- portal progress bar for all three subjects (`portal/index.html:185`).

Töri and matek therefore show orange selection and progress next to their own slate and violet dots (03, 06, 09 bottom bar). This breaks §7.1 (one accent per subject).

**Mixed radii** on one control row: 8 px `.btn` next to the `.ers-btn` 999 px pill „Teljes lecke egyben” (`shared/ers-core.css:4`), a 4 px badge, 3 px highlight chips and 999 px count chips (05–07). Dialogs are 14 px (`app/styles.css:2052`) against 20 px for `.ers-dlg` (`shared/ers-core.css:24`).

**Four ad-hoc button styles in one row**: filled, tinted, outlined and pill on 05–07, all uppercase.

**Hero metric template** on 12: „72 / 100” at 40 px/650 with its caption floating on the baseline.

**4 px grid**: 42–46 % of the px spacing values are off the grid. They follow a 2 px rhythm instead: 6, 10, 14, 18 and 22 px.

| Stylesheet | Off-grid uses |
|---|---|
| magyar | 562 of 1260 |
| töri | 488 of 1052 |
| matek | 181 of 428 |
| shared | 46 of 112 |
| portal | 26 of 72 |

**Alignment drift between subjects** at 1280:
- the subject switcher sits at y = 156 px in magyar and töri but 172 px in matek;
- the lesson rail starts at x = 168 in magyar and töri and 156 in matek;
- the töri header capsule is 780 px wide with a search icon; magyar and matek are 820 px with an inline search field.

---

## 2. Token sprawl per stylesheet

Distinct values in declarations (custom-property definitions are counted separately):

| | magyar `app/styles.css` | töri `src/styles.css` | matek `03+04+05` | shared `ers-core.css` | portal `index.html` | `ismetles.html` |
|---|---|---|---|---|---|---|
| Lines / KB | 2463 / 190 | 2184 / 175 | 2280 / 220 incl. inlined fonts | 132 / 11 | `<style>` in 429 lines | 741 (mostly JS) |
| Font sizes | **32** | 31 | **49** (rem + px + em + `--step-*`) | 12 (px) | 9 | 5 |
| Font weights | **12** (300, 400, 450, 500, 520, 550, 560, 580, 600, 620, 650, 700) | 12 (+750) | 4 (400, 500, 600, 700) | 3 | 2 | 3 |
| Line heights | **25** | 18 | 14 | 6 | 5 | 1 |
| Letter-spacings | **26** (−.045em … +.08em) | 26 | 19 | 2 | 5 | 0 |
| Radii | 30 (0–16 px in 1 px steps, .22em, 50 %, 999 px, 6 tokens) | 32 | 24 | 8 | 8 | 4 |
| Box-shadows | **46** | 39 | 20 | 2 | 7 | 0 |
| Literal colours outside tokens | 102 (34 hex) | 93 (12 hex) | 47 (10 hex) | 14 (all hard-coded fallbacks) | 22 | 2 |
| Colour values inside tokens | 193 | 231 | 185 | 0 | 85 | 0 |
| Custom-property names | 151 | 171 | 112 | 0 | 36 | 0 |
| z-index values | 12 (−1 … 100) | 12 | 10 | 1 (9990) | 3 | 0 |
| Durations | 23 | 22 | 16 | 2 | 9 | 1 |
| Easings | 3 tokens (2 curves) + `ease` | same | 2 tokens + `ease` | `linear` | 2 tokens + `ease` | 2 |
| Keyframes | 16 (`enter` ×2) | 17 (`enter`, `fade` ×2) | 6 | 1 | 3 | 0 |
| Uppercase rules | 26 | 22 | 24 | 1 | 3 | 0 |
| Backdrop-filter rules | 20 | 21 | 6 | 0 | 3 | 0 |

**Worst offenders**
- **Half-pixel font sizes** from a v6 scale: .9688rem (15.5 px), .9063rem (14.5 px), .8438rem (13.5 px), 1.0313rem (16.5 px), 1.0938rem, .7188rem, .7813rem. They render as 15.5008 px, 13.5008 px and so on. A lesson in full view uses 17 sizes in magyar, 17 in töri and 15 in matek (§10 target ≤ 4).
- **Odd variable-font weights** (450, 520, 550, 560, 580, 620, 650). Six distinct weights render in the Petőfi lesson.
- **Shared tokens with three name dialects**: magyar `--bg2/--line2/--sans`, töri `--bg-2/--line-2/--f-sans/--radius-s`, matek `--surface/--text/--line-strong/--font-ui/--radius`. The UI block defines both `--line2` and `--line-2` to serve both.
- **`shared/ers-core.css` has no tokens of its own.** Every colour is a literal fallback (`#000` ×19, `#e6e6e6` ×12, `#fff` ×11, `#666` ×11), and every size is in px while the apps use rem.
- **Off-grid spacing** values 6, 10, 14, 18 and 22 px: 135, 125, 100, 71 and 38 uses in magyar.

**Duplicated blocks**
- **UI block**: `/* UI-BEGIN */ … /* UI-END */` is byte-identical in magyar 1885–2086 and töri 1574–1775 (202 lines, 19.4 KB each). Matek re-implements it inside `04-weights.css` (capsule 220, bottomnav 296, stage-card 559, band 591).
- **LX block**: `/* LX-BEGIN */ … /* LX-END */` is magyar 1274–1861 (588 lines, 44.8 KB) and töri 980–1553 (574 lines, 43.8 KB). 517 of 529 rules are identical. They have drifted:
  - magyar has `.lx-flow`, `.lx-c/.lx-e/.lx-ar` (cause → effect);
  - töri has `.lx-rc-s`;
  - `DESIGN.md` still says „betűre azonos”, which is no longer true.

  **Matek `05-lx.css` is a third copy**: 419 rules, 249 identical to both, 238 of 364 selectors shared.
- **UI-SUBJ glow and field tokens** exist five times: magyar 1862–1884, töri 1556–1573, matek `04-weights.css:148–150/176–178`, portal 144–154 and ismetles. Magyar's copy has a dead `prefers-color-scheme` variant; töri has three variants.
- **Three generations inside each big stylesheet**:
  - magyar: 1–798 is the pre-Truffle base (pill buttons, 600–650 weights); 799–1006 is v7 „Truffle-réteg”; 1007–1273 has new components; then LX, UI-SUBJ, UI, and 2087–2463 holds later additions.
  - Selectors redefined across generations, magyar / töri / matek:

    | Selector | magyar | töri | matek |
    |---|---|---|---|
    | `.btn` | 3× (167, 910, 1965) | 3× | 2× |
    | `.capsule` | 4× | 2× | 1× |
    | `.bottomnav` | 4× | — | 3× |
    | `.stage-card` | 3× | 3× | 2× |
    | `.toast` | 3× | 4× | — |
    | `.oneminute h2` | 2× (525 and 1162) | — | — |
  - The dark tokens are declared at `app/styles.css:34`, again in UI-SUBJ, again in UI, plus dead `@media (prefers-color-scheme:dark)` copies. All apps set `data-theme` explicitly (`app/app.js:676`, töri `app.js:230`, `00-theme-boot.js`).
- **Matek's own system**: `03-layout.css:5–30` declares Literata body, „Source Sans 3” UI (never shipped), `--accent:#2b5c76`, a 4 px radius and a fluid `--step-*` scale. `04-weights.css` then overrides it all to Geist/Truffle. Both layers ship.
- **Fonts are shipped three ways**:
  - matek inlines Geist (`01-fonts-geist.css`, ~59 KB base64) and Geist Mono (`05-lx.css:3–4`, ~60 KB);
  - magyar ships Literata as static 400, 400i and 600;
  - töri ships Literata as a variable font.
- **JS duplicates**: the GY (weakness map) block at `app/app.js:424` and töri `app.js:1205`; the HL (highlights) block; `LX_ROMAN` in all three apps.

---

## 3. Per-screen critique (390 px first, then 1280)

**01 Portal** (6.2 phone screens)
- **Job**: open the subject I am studying, or continue. Not obvious in 5 s: the first screen has an eyebrow, a greeting and three equal pills („Ismétlés: feladatsor PDF-ben”, „Magyar próbaérettségi”, „Matek próbaérettségi”). The first subject card starts at y≈556 and its „MEGNYITÁS” sits at the fold.
- **No „Folytasd”** for a returning student.
- **Hierarchy**: three same-size gradient cards (peach, steel, lavender) with glass cards inside and three identical uppercase buttons. Nothing leads.
- **Competition**: the three pills compete with the subject choice, which is the real job. Töri's próba is missing from the pills.

**02 Magyar home** (7.4 screens)
- **Job**: continue today's study. The answer is visible, but twice. „ELSŐ LECKE” (hero) and the stage card's „MEGNYITÁS” open the same lesson.
- **Hierarchy and density**: eyebrow and greeting („Jó estét. Még 137 nap az írásbeliig. Mára kb. 23 perc tanulást terveztünk.”) push the card down. The card's metadata („Szövegértés – az I. feladatlap szövegértési-nyelvi része · Még nem kezdted el · kb. 40 perc”) repeats the title.
- On a phone the bottom bar covers the „Mai terv” heading at the fold. 17 navigation controls.

**03 Töri home** (6.3 screens)
- The same template with a slate field. The primary label is „KEZDÉS”, a different verb for the same act.
- 12 unlabelled step dots.
- „Az írásbeli: 2027. május 5. (szerda), 9:00.” is a centred display line competing with the card.
- At 1280 the capsule has a search icon instead of the field, so the header differs from the other two subjects.

**04 Matek home** (7.6 screens)
- Two full-width stacked uppercase buttons on a phone („KEZDÉS AZ ELSŐ LECKÉVEL”, „INKÁBB TÉMÁT VÁLASZTOK”, the second hedging), then the same lesson again in a lavender field.
- Below the fold a centred claim paragraph („A teljes hivatalos követelményrendszer…”).
- The switcher sits 16 px lower than on the other subjects.
- The most template-like of the three homes, because of the violet.

**05 Magyar lesson, Petőfi** (31 screens in full view)
- **Job**: learn Petőfi. In 5 s on a phone there is **no lesson text in the first screen**. In order the screen shows:
  - an uppercase two-line breadcrumb;
  - the kicker;
  - the title and lead;
  - three badges;
  - three differently styled uppercase exam buttons;
  - a progress line;
  - the „Hol tartasz ezzel a leckével?” selector;
  - „01 Bevezetés FEJEZETEK”.
- At 1280 the Kiemelések panel comes before any content.
- **Competition**: the exam and PDF actions outrank learning. The rail has 14 numbered items plus the roman phases, „É” and „→”. „Egy percben” is a 12 px uppercase h2.

**06 Töri lesson, A szabadságharc** (27.3 screens)
- The lead paragraph is the best text on the screen, but it is a bold wall: four phrases in 600 weight on a yellow underline in three lines (`.bv-lenyeg strong`).
- The meta line „2/14 érettségin volt belőle feladat” does not say what 14 counts.
- The same three uppercase buttons, then a Kiemelések box with the filler instructions.
- Breadcrumb „KEZDŐLAP › TANANYAG › 4. AZ ÚJKOR” in uppercase.

**07 Matek lesson, Valószínűség** (37.9 screens)
- The kicker carries an „OH 5.2” badge. The orange „Gyakran jön az érettségin” pill. „13 ÉRETTSÉGI FELADAT” full width with „GYAKORLÓMENET” and „KÁRTYÁK” below.
- In full view: 199 uppercase elements, 48 side-bar boxes and 48 numbered ladder circles.
- **Density** is highest of the three subjects. The worked example (the content) drowns in labelled sub-boxes (goal, data, why, check).

**08 Work page, Szeptember végén** (8.4 screens)
- **Job**: read and analyse the poem. The poem text is about 2 screens down.
- Before it: a kicker; an h1 in synthesised Geist oblique; an outlined back button; a numbered 01–05 contents card; the Kiemelések card; „01 A lényeg”; an orange side-bar box with an uppercase orange label.
- The one good moment: the Literata sentence „A vers a hitvesi líra egyik csúcsa…” and the Literata poem block. That is the signature to grow.

**09 Töri tétel, M11** (18.8 screens)
- **Job**: rehearse a 15-minute answer. Not obvious: outline, self-rating, practice mode, outline again, the 15-minute answer and the full answer are stacked as six cards.
- The badge „M11”, three chips, glyph-icon tiles ✓ ~ ! and a filler note come before the topic points.
- 96 pills, 16 nested cards. „▶ Indítás (15 perc)” is the only visible pictograph on the site.
- The cause and effect cards inside the card are a good diagram but sit at depth 2.

**10 Official task, 24maj I/3** (2.8 screens)
- **Job**: solve the task. The scan (the content) sits under:
  - an uppercase breadcrumb that wraps and starts its second line with „›”;
  - five badges, including the bare „3.”;
  - an underlined wall of „Kapcsolódó lecke” links;
  - a collapsed source text;
  - a filler paragraph about the image.
- Then the uppercase „FELADATLAP PDF (6. OLDAL)”.
- Dark mode turns the scan into a light-grey slab (§4).

**11 Ismétlés** (5.6 screens, 201 clickable)
- **Job**: build a PDF. The primary action („Összegyűjtöm”) is about 5 screens down.
- A centred hero with the eyebrow „KEZDŐOLDAL · MINDHÁROM TANTÁRGY” (the link underlined inside the uppercase label) and a three-line explanatory lead.
- Native checkboxes (2 px squares) inside 999 px pills, beside uppercase „MIND” / „EGYIK SEM”. Three radii in one control group.
- The Truffle label | content split turns into a long form on a phone.

**12 Mock result** (3.4 screens)
- **Job**: score and what to revise. The score reads, but in the hero-metric template: „72 / 100” at 650 weight with the caption floating on its baseline.
- Durations are formatted as clock times: „munkaidő: I. feladatlap 95:00, II. feladatlap 152:00”.
- A 13 px „Tájékoztató:” paragraph runs to 121 characters per line at 1280.
- The bars are indented 72 px from their heading.
- The next step („Ezeket ismételd át”) is the third section, below the fold.
- Fractions are formatted two ways on one screen: „72 / 100” and „29/40”.

---

## 4. Dark mode

**Partly designed, not inverted.** Each subject has its own near-black steps:
- magyar warm: `--bg #0b0b0b`, `--card #151514`, `--bg2 #1b1a19`, `--sunk #121211`;
- töri cool: `#0b0b0c`, `#151617`;
- matek violet: `#0b0b0c`, `#161519`.

Hairlines are 8–9 % white. The intent is right.

Problems seen in the dark screenshots:
1. **Pure white text** (`--ink:#ffffff`) on `#0b0b0b`, about 19.6:1. This causes halation in long reading. Primary text should be an off-white step, around 90 % (for example `#ebebeb`), with muted text around 60 %.
2. **The header loses its form.** The capsule `rgba(26,26,26,.86)` on `#0b0b0b` (`--dock`, `app/styles.css:46`) keeps only a 7 % hairline. The heavy black dock of light mode is nearly invisible in dark mode, so the header changes character between modes (all dark screenshots).
3. **The brightest object on each screen is a button.** The primary button flips to `rgba(255,255,255,.9)`, so „ELSŐ LECKE”, „3 ÉRETTSÉGI FELADAT” and „13 ÉRETTSÉGI FELADAT” outshine the content (02, 05, 07).
4. **The glows and fields stay.** Brown (150,85,60), slate and violet page-top glows, plus muddy brown, teal and purple stage fields and portal cards (01, 02–04 dark).
5. **Depth is drawn with shadows** `rgba(0,0,0,.5–.9)` that cannot show on near-black (`--u-shadow-*` dark, `app/styles.css:1924–1926`). The glass card `rgba(22,22,22,.7)` is almost the page colour, so the stage card reads only by its hairline.
6. **The scanned task image is only dimmed**: `brightness(.88)` (`app/styles.css:676`; töri 467). The result is a large light-grey rectangle on black (10 dark). It needs a framed „paper” treatment or a deliberate light plate.
7. **Duplicated and dead dark declarations** (§2). This makes dark-mode fixes error-prone.

---

## 5. Typography

**Families and where each is used**

| Family | Used for | Measured counts |
|---|---|---|
| **Geist** (variable 100–900, normal style only) | all UI and body text, in all five systems | — |
| **Geist Mono** | section numbers `.lxc-n`, map numbers `.lx-mt-n`, phase numerals, timeline years `.lx-tl-y`, axis labels `.lx-axis text` (11 px), `decimal-leading-zero` counters | 57 elements in the Petőfi lesson, 74 in the töri lesson. Mostly a „technical” costume for numbering (craft-floor), not data. |
| **Literata** | poems, blockquotes, memoriter, `.wk-hero-t` („A lényeg egy mondatban”) | magyar and töri only; 54 elements in Petőfi |
| **KaTeX** | maths | matek only |

Matek's dead layer still declares Literata and „Source Sans 3” (`03-layout.css:19–20`).

**Measure at 1280 px**
- The lesson column is `--text:42.5rem` (680 px) with body text at 17 px Geist and 1.65 line height.
- Plain paragraphs run **73–85 characters per line**: töri 73–78, matek 72–78, magyar up to 85. Medians across all long paragraphs are 60 (töri), 62 (magyar) and 72 (matek), lower only because many paragraphs sit in narrower boxes.
- Small muted 13 px text is set at 672–840 px width and runs 85–121 characters per line (12 „Tájékoztató”, highlight instructions).
- Target 60–72: about 36rem at 17 px, or 18 px body in the current column.
- On a phone the measure is 28–34 characters (17–19 px in about 342 px). That is fine.

**Heading weights**: h1 36 px/400; h2 26/400 (lessons), 22/400 (tétel and result), 24/400 (portal cards), 18/400 (home sections); h3 17/500. This is good and restrained.

Exceptions:
- „Egy percben” is an h2 at 12 px/400 uppercase (`.oneminute h2`, `app/styles.css:1162`), so the heading levels are inverted;
- the v6 layer declares 650/620/600 headings that are later overridden (`app/styles.css:59–62`);
- in the töri lead, 600-weight phrases on highlights make a bold wall (06);
- „72 / 100” is set at 650 (12).

Rendered weights per page:
- magyar lesson: 400, 500, 520, 550, 600, 650;
- töri tétel: 400, 500, 550, 560, 600, 650, 700.

§7.1 allows 400 and 500, with 600 rarely.

**Italic**: work titles (`em.hl-nv`, `i`) and the 36 px h1 „Szeptember végén” are italic in **Geist, which has no italic face shipped**. Every build declares only `font-style:normal` for Geist, so these are browser-synthesised obliques. Literata italic is shipped in magyar and töri but used only inside poems. For titles, use Literata italic or quotation marks.

**Hungarian typography**

| Check | Result |
|---|---|
| Quotation marks | **Correct**. Visible text on all 12 screens has 0 “ and 0 straight quotes, and uses „…”. The sources contain no “ at all; matek's escaped `\"` are HTML attributes. |
| Non-breaking space before units | **None.** 0 non-breaking spaces on any screen. Number + unit pairs with a normal space: portal 24 (for example „137 nap”, „0 / 47 lecke kész”), magyar home 22, matek home 17, töri home 13; also „kb. 45 perc” and „2 pont”. Needs `&nbsp;` in the generators. |
| Title Case | None in the source strings. But CSS uppercase turns every button and label into all caps („A TÉMAKÖR ÖSSZES FELADATA (33)”, „KEZDÉS AZ ELSŐ LECKÉVEL”, „FELADATLAP PDF (6. OLDAL)”). Accented caps (Ő, Ű, Á) at .07em tracking are the least readable Hungarian setting. |
| Periods on button labels | None found. |
| Number formats | Fractions are mixed: „0 / 47”, „0/14”, „72 / 100”, „29/40”. Durations are written as clock times: „95:00”, „152:00” (should read „1 óra 35 perc”). The minus sign is correct („−2 pont”), and so are the en dashes („1848–1849”). |
| Copy | Greeting „Jó estét.”. „Kattints” on a phone. Filler instructions (§1.12). |

**`text-wrap`**:
- `balance`: 2 rules in magyar, 3 in töri, 1 in matek;
- `pretty`: 2 in magyar, 3 in töri, 0 in matek.

---

## 6. What to keep (matches brief §3)

- **The monochrome base**: white and near-black surfaces, black and white alpha greys (`--u-line`, `--u-fill-1…3`), hairline borders, and headings at 400/500. This is the restraint §3 asks to keep; the noise sits on top of it (glows, fields, glass, uppercase).
- **Geist for the UI and Literata for poems.** The Literata poem block and the Literata one-sentence summary on 08 are the most crafted things on the site and the natural irodalom signature.
- **Hungarian punctuation is already right**: „…”, en dashes, the minus sign, and no Title Case in the strings.
- **One SVG icon set** (`SV()` in `app/app.js`, 24 px viewBox, 1.6 stroke, `currentColor`) in magyar and töri. Keep it, extend it to matek, and remove the emoji keys.
- **The highlight system** (Évszámok / Szerzők, művek / Fogalmak / Kulcsgondolatok, with „Átfutás”) as a reading aid. Restyle the chips without count pills and delete the instruction sentence.
- **The content figures**: the töri cause and effect cards and maps (06, 09), the character network, the KaTeX formulas, the official task scan, and the simple single-series result bars with right-aligned numbers (12).
- **Craft details already present**:
  - visible focus rings (`:focus-visible` everywhere);
  - 44 px targets (`--tap`);
  - `prefers-reduced-motion` in every stylesheet;
  - `tabular-nums` (34 rules in magyar);
  - `text-wrap: balance` on magyar headings;
  - `transition: all` used nowhere;
  - one easing family per system;
  - press feedback by scale only (`.btn:active scale(.97)`).
- **Dark mode with its own near-black steps per subject.** Keep the idea; fix §4.

---

## 7. Template test (unslop)

**It fails on 9 of the 12 screens.** Swap „érettségi” for any other study or fitness or finance app and these screens still fit:
- portal;
- the three homes;
- the top of the three lessons;
- Ismétlés;
- the mock result.

Why:
- The chrome comes from truffle.net: the dark floating pill dock, the centred eyebrow + h1 + two buttons hero, the gradient field with a glass card and step dots. `DESIGN.md` v7 says so explicitly („a tokenek a referencia valódi CSS-éből származnak”). The patterns belong to a product-marketing site, not to exam study.
- The uppercase tracked labels, the badges, the side-bar callouts and the hero-metric score are generic SaaS vocabulary.
- The subject identity reduces to a tint (peach, steel, lavender), and matek's lavender is the most generic choice possible.
- Nothing in the first screen of a home or a lesson shows a poem, a map, a date line or a formula.

The screens that pass are those where content leads:
- 08, from the Literata sentence and poem down;
- 09's cause and effect diagram;
- 10's original task scan.

The redesign should invert the ratio: quiet, unbranded chrome, and the first screen of each lesson and home carrying the subject's own object (the poem, the timeline or map, the formula and graph), as §7.3 proposes.

---

### Not checked

- impeccable detector and live overlay: not vendored.
- Contrast ratios beyond axe (baseline: 0 violations).
- Pages other than the 12 screens; lessons only for the three named ones.
- Full-page screenshots: I relied on first screens plus computed probes.
- Dark 1280 only visually, not probed.
