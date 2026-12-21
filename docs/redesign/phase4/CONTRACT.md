# 4. fázis: adatszerződés és szakasztérkép

Ez a dokumentum köti össze a 4. fázis hat munkatársát (REDESIGN-PROMPT.md §9). Ami itt áll, az kötelező; ha valami nem fér bele, a munkatárs megáll és jelzi a főszálnak, nem talál ki saját megoldást.

## 1. A lecke hat szakasza (mindhárom tárgyban azonos)

| Sorrend | Azonosító (URL) | Cím | Kötelező |
|---|---|---|---|
| 1 | `lenyeg` | Lényeg | igen |
| 2 | `tananyag` | Tananyag | igen |
| 3 | `igy` | Így csináld | igen |
| 4 | `ellenorizd` | Ellenőrizd magad | igen |
| 5 | `feladatok` | Érettségi feladatok | igen (ha nincs hivatalos feladat, egy mondat és a témakör feladatai) |
| 6 | `kapcsolodik` | Kapcsolódik | nem (csak ha van tartalma) |

- A szakaszok számozatlanok; nincs Megértés / Alkalmazás / Ismétlés csoport, nincs római szám, nincs „01” előtag.
- Útvonal: `#/tananyag/<lecke>/<szakasz>` (matekban a tárgy meglévő leckeútvonala + `/<szakasz>`). A fejezetenkénti nézet (ERS.chapters) és a „Teljes lecke egyben” nézet is a hat szakaszt mutatja.
- Egy szakaszon belül alcímek (h3) lehetnek; „Bővebben” összecsukás csak valódi mélységre (mintamegoldás, teljes szöveg, részletek), nem a fő tananyagra.
- Ellenőrizd magad az egyetlen önellenőrzés: kiváltja az Összefoglalás, Felidézés, Önellenőrzés, a fejezetenkénti kvízek és a „Megy már?” dobozokat. Ezek címei sehol nem jelennek meg többé.
- A súgószöveg („Először gondold végig, aztán nyisd ki…”) oldalanként egyszer.

DOM-szerződés (erre épül a `scripts/check-template.mjs`): minden szakasz `<section class="lxc" id="sec-<id>" data-sec="<id>">` egy `<h2>`-vel, a fenti sorrendben. „Teljes lecke egyben” módban (`localStorage['erettsegi:chapters'] = 'all'`) mind a DOM-ban van. Az oldalon pontosan egy `h2, h3, h4, summary` illeszkedik a `/ellenőrizd magad|önellenőrzés|felidézés|megy már|kérdések a leckéből|összefoglalás/i` mintára: az „Ellenőrizd magad” h2. A fejléc és az alsó sáv az `ERS.shell` része.

## 2. Mi hova kerül (mezőtérkép)

A mezők neve és alakja nem változik. Ami nem jelenik meg, az az adatban maradhat (a validátor nem követeli meg a megjelenítését).

### Magyar (`data/lessons/*.json`)

| Szakasz | Mezők |
|---|---|
| Lényeg | `oneMinute` (3–5 pont, az egyetlen összefoglaló), „Az érettségin így kérdezik”: `overview.examUse` (ha üres: az `erettsegi` fajtájú callout), előzmény: `overview.prereq` |
| Tananyag – irodalom | Kor és irányzat: `literature.context` → A szerző: `literature.career` (+`authors`) → A művek: `literature.works` lista, a művek oldalára mutató linkkel; az értelmezés (`literature.interpretation`, `motifs`) a mű oldalán él, a leckében csak egy-két mondat műveként; `fullTexts`, `samples` Bővebben alatt; `concepts` alcímként (Fogalmak) a végén |
| Tananyag – nyelv, szövegalkotás | `explanation` → `concepts` |
| Így csináld | `method` (vagy `methodShort`) → legfeljebb 3 `examples` → a `mistakes` a módszerbe/példákba szőve egy „Figyelj” listában; `writing` itt |
| Ellenőrizd magad | `check.quick`, `check.tasks`, `cards` (felidézés) egy blokkban |
| Érettségi feladatok | a leckéhez sorolt hivatalos feladatok + „Ismétlés PDF ebből a leckéből” (`ismetles.html?s=m&l=<id>`) |
| Kapcsolódik | `literature.connections`, a `[[lecke]]` hivatkozások listája |
| nem jelenik meg | `overview.goal`, `summary` (ha van benne egyedi tény, a tartalomíró a Lényegbe vagy a Tananyagba olvasztja, és a `summary` üres lista lesz) |

A `callouts` a `step` mezője szerint a szakaszába kerül (0 → Lényeg, 1 → Tananyag, 2–4 → Így csináld, 5–6 → Ellenőrizd magad). Ha egy callout ugyanazt mondja, mint egy másik mező, a tartalomíró törli az ismétlést (nem a calloutot kell megtartani).

### Töri (`src/data/leckek-*.json`)

| Szakasz | Mezők |
|---|---|
| Lényeg | `bevezeto.lenyeg` (kiemelt mondat) + `osszefoglalas` (3–5 pont, az egyetlen összefoglaló), `attekintes.erettsegi`, `attekintes.elofeltetelek` |
| Tananyag | `jellemzes` (elbeszélés; a `reszletek` ennek a végén Bővebben alatt) → Idővonal: `evszamok` (évszám**lista** csak itt; az elbeszélés mondataiban a fontos évszámok bent maradnak, mert évszám nélkül a történet nem követhető) → Okok és következmények: `miert`, `kovetkezmenyek` → Térkép: térképek, `atlasz`, `abrak` → Szereplők és fogalmak: `szemelyek`, `fogalmak` (egyszer) |
| Így csináld | `modszer` → legfeljebb 3 `peldak` → `hibak` beleszőve |
| Ellenőrizd magad | `onellenorzes` (gyors kérdések és saját feladatok) |
| Érettségi feladatok | a leckéhez sorolt hivatalos feladatok + „Ismétlés PDF ebből a leckéből” |
| Kapcsolódik | `osszefuggesek` (magyar és egyetemes), kapcsolódó leckék |
| nem jelenik meg | `attekintes.cel`, `bevezeto.szoveg`, a `bevezeto.evszamok / szemelyek / fogalmak` „Ezt kell tudni” doboz (ismétlés: ugyanez az Idővonalban és a Szereplők és fogalmakban van) |

### Matek (`matek/src/parts/09–15-lessons-*.js`, `16–30-enrich-*.js`, `61-concept-plus.js`, `62-lenyeg.js`)

| Szakasz | Mezők |
|---|---|
| Lényeg | `LENYEG[id]` (kiemelt mondat) + `summary` 3–5 pontban, „Az érettségin így kérdezik”: `ENRICH[id].learn.exam`, előzmények |
| Tananyag | Fogalmak és képletek: `concepts`, `plain`, a lecke képletei (`cards`, minden képlet egyszer, itt) → Szemléltetés: `VISUALS` + Próbáld ki → `MTABLES` táblázat → Mikor melyik módszer: `choose` |
| Így csináld | módszer: `ENRICH[id].steps` (lépéssor), alatta a `method` egyedi kiegészítése, ha van → legfeljebb 3 kidolgozott példa módszerenként (`examples` + az ENRICH példái; az `extra: true` jelölésű egyedi többletpéldák egy összecsukott „További kidolgozott példák” sorban) → `mistakes` beleszőve, `check` (így ellenőrizd a megoldást) |
| Ellenőrizd magad | `selfcheck`, `practice` szintenként, a `cards` mint felidézés (kérdés–válasz) |
| Érettségi feladatok | a hivatalos 2024–2026-os részfeladatok + „Ismétlés PDF ebből a leckéből” |
| Kapcsolódik | `links` |
| nem jelenik meg | `goal` (ami egyedi benne, a Lényegbe), a hivatalos követelménypontok listája a Lényeg alján egy összecsukott „Követelménypontok” sorba kerül |

## 3. Index szerint mentett tömbök: nem rendezhetők át, elem nem törölhető

A tanuló haladása ezekre index szerint hivatkozik. Szöveg javítható bennük, de a sorrend és a darabszám nem változik:

- magyar: `check.tasks` (`<lecke>:<index>`), `cards` (SRS kártyák), `check.quick`
- töri: `onellenorzes.*` elemek (`id` mező: marad), `peldak`, ha van `id`
- matek: `practice` (`<lecke>:<index>`), `cards` (`<lecke>:<index>`), `selfcheck`

Ha egy példa a „legfeljebb 3” szabály miatt kikerül az Így csináldból, és index szerint mentett tömbben van, nem törölni kell, hanem a felületen nem megjeleníteni (a felület dolga), vagy a tartalomíró átsorolja egy nem mentett mezőbe. Kétség esetén meghagyja és jelzi.

## 4. Haladás: a mentett lépések nem változnak

A 7 régi lépés (0–6) mentett formája marad. A szakaszok így teljesülnek:

| Szakasz | magyar `mner1:state.lessons[id].steps` | töri `tortkozep.v1.lessons[id].steps` | matek `emm.steps[id]` |
|---|---|---|---|
| Lényeg | 0 | 0 | `attekintes` |
| Tananyag | 1 | 1 | `fogalmak` |
| Így csináld | 2, 3, 4 | 2, 3, 4 | `modszer`, `peldak`, `hibak` |
| Ellenőrizd magad | 5, 6 | 5 | `osszegzes`, `gyakorlas` |
| Érettségi feladatok | – | – (a 6. lépés és a lecke vége: „Lecke kész” gomb, a lap alján) | – |

- Egy szakasz akkor kész, ha a hozzá tartozó minden lépés kész; a szakasz végére érve a felület az összes lépését jelöli. A lecke kész állapota (magyar `done`, töri 7 lépés, matek `status` 3) ugyanúgy számolódik, mint eddig.
- Fejezetenkénti haladás (magyar `mner1:learn.ch[id]`, töri `lessons[id].ch`, matek `emm.ch[id]`): `ERS.migrate` 1. lépés tárgyanként, „hat szakasz” névvel. Minden leckénél a régi azonosítók megmaradnak, és hozzákerülnek az új szakaszazonosítók azokra a szakaszokra, amelyeknek minden régi fejezete szerepelt (vagy minden lépése kész). Régi azonosító nem törlődik. A migráció idempotens, és csak a saját kulcsához nyúl.
- A régi fejezetazonosítók (URL-ben is) az új szakaszra mutatnak:
  - magyar: attekintes → lenyeg; kor, szerzo, muvek, versek, magyarazat, fogalmak, palya, temak, ertelmezes, szereplok → tananyag; modszer, peldak, elemzo, dolgozatok, hibak → igy; osszefoglalas, felidezes, onellenorzes → ellenorizd; erettsegi → feladatok; kapcsolodasok → kapcsolodik
  - töri: attekintes, korszak, reszletek → lenyeg; idovonal, okok, abrak, terkep, fogalmak, szereplok → tananyag; osszefuggesek → kapcsolodik; modszer, peldak, hibak → igy; osszefoglalas, felidezes, onellenorzes → ellenorizd; erettsegi → feladatok
  - matek: bevezetes, attekintes, kell → lenyeg; fogalmak, tablazat, szemleltetes, valasztas → tananyag; modszer, peldak, hibak → igy; osszefoglalas, osszegzes, osszefoglalo, kartyak, felidezes, onellenorzes, gyakorlas → ellenorizd; kapcsolatok → kapcsolodik

## 5. Méretkeret (JS+CSS, adat nélkül; a 4. fázis végén nem lehet nagyobb)

| Tárgy | Fájlok | Most |
|---|---|---|
| magyar | `app/app.js` + `app/styles.css` | 596 560 B |
| töri | `src/app.js` + `src/styles.css` | 499 460 B |
| matek | `matek/src/parts/{03-layout.css,04-weights.css,05-lx.css,56-speech.js,57-math-render.js,59-frame.js,60-mtables.js,62-lenyeg.js,63-app.js}` | 512 435 B |

## 6. Tulajdon

| Munkatárs | Saját fájljai | Más fájljához nem nyúl |
|---|---|---|
| Magyar felület | `app/app.js`, `app/styles.css`, `app/index.html`, `scripts/smoke.mjs`, `scripts/check-learn.mjs`, `scripts/check-interactive.mjs` (csak a szerkezetet kódoló részek) | adat, `shared/*`, `portal/*` |
| Töri felület | `../tori-erettsegi/src/app.js`, `src/styles.css`, `src/index.html`, `scripts/smoke.py` | adat, `src/shared/*` |
| Matek felület | `matek/src/parts/{03,04,05}*.css`, `56–60*.js`, `63-app.js`, `matek/src/shell.html` | lecke- és enrich-adat |
| Magyar tartalom | `data/lessons/*.json`, `data/works/*`, `data/oral*.json`, `docs/redesign/facts-magyar.md` | kód |
| Töri tartalom | `../tori-erettsegi/src/data/leckek-*.json`, `docs/redesign/facts-tori.md` (a töri repóban) | kód, `feladatok-*` |
| Matek tartalom | `matek/src/parts/09–30*.js`, `31-cardinfo.js`, `61-concept-plus.js`, `62-lenyeg.js`, `docs/redesign/facts-matek.md` | kód |

A főszálé: `shared/*`, `portal/*`, `scripts/build-combined.mjs`, `scripts/check-old-urls.mjs`, `scripts/check-migrate.mjs`, `scripts/audit-clutter.mjs`, `scripts/check-shared.mjs`, `scripts/a11y.mjs`, `scripts/validate.mjs`, `DESIGN.md`, `SCHEMA.md`. Ha a felületnek ezekben kell változás, a munkatárs a jelentésében pontosan leírja, a főszál végzi el.
