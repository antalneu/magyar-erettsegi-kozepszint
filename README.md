# Magyar érettségi – középszint

Önálló, egyfájlos tanulóoldal a középszintű magyar nyelv és irodalom érettségire: tananyag témakörönként, gyakorlás, hivatalos érettségi feladatsorok (2020–2026, mind a 14 középszintű sor, feladatonként témakörhöz és leckéhez sorolva, kidolgozott megoldással; a 2020–2023-as sorokból csak a ma is létező feladattípusok: szövegértés és egy mű értelmezése), szóbeli tételek kidolgozva, ábrákkal.

Élő változat (közös oldal a történelemmel és az emelt matekkal, a `gh-pages` ágról): https://antalneu.github.io/magyar-erettsegi-kozepszint/ – a magyar rész: https://antalneu.github.io/magyar-erettsegi-kozepszint/magyar/, a matek: https://antalneu.github.io/magyar-erettsegi-kozepszint/matek/

Önálló, egyfájlos változat: https://claude.ai/artifact/7J9gxriKE8w5U1qp6MNSWD

## Mi van benne?

- **Tananyag**: leckék egy oldalon (áttekintés, pályakép-idővonal, fogalmak, versek, mintadolgozatok, önellenőrzés), állapotjelölővel (Még nem kezdtem el / Tanulom / Kész). Az irodalmi leckék a műveket csak felsorolják, egy kattintás a mű saját elemzés-oldalára visz (adatlap korstílussal, versszöveg, elemzés vagy értelmezés, motívumok és kulcsok, kulcsrészletek, memoriter, felvetett kérdések vonatkozás szerint, kapcsolódások, drámánál a korabeli színház, szereplők, a 2024-es követelmény szerinti „Mit kérhet az érettségi?” ellenőrzőlista, fogalmazás); a nyelvi leckéknek „A tananyag” fejezete rendszerező táblázatokkal, példákkal és döntési tippekkel magyarázza el az anyagot.
- **Gyakorlás**: kvíz, kártyák, memoriter, szövegalkotási műhely, önértékelő lapok.
- **Érettségi feladatok**: az Oktatási Hivatal 2020–2026-os középszintű feladatlapjai és javítási útmutatói. A 2024 óta nem létező feladattípusokat (érvelés, gyakorlati szövegalkotás, összehasonlító elemzés) a régi sorokból nem vettük át.
- **Szóbeli tételek**: az iskola 2027-es tételsora (20 irodalmi + 20 nyelvi tétel) – lényeg, vázlat, ábrák, kidolgozott felelet, fogalmak, kérdések válaszokkal, időzítős felmondás.
- Offline is működik, a haladás csak a böngészőben tárolódik (localStorage, `mner1:` előtag).

## Felépítés

| Mappa | Tartalom |
|---|---|
| `app/` | az alkalmazás (`index.html`, `app.js`, `styles.css`) – vanilla JS, hash-routeres SPA |
| `data/` | tananyag és adatok JSON-ban (leckék, szerzők, művek, szóbeli tételek, tanterv) |
| `assets/` | betűtípusok (SIL OFL) és képek |
| `src/` | a hivatalos feladatlapok PDF-jei és kinyert szövegük |
| `scripts/` | build, ellenőrzés, füstteszt |
| `tools/` | tartalomgeneráló és -ellenőrző segédszkriptek (Python) |

## Build

Node.js 18+ kell, külső csomag nem.

```bash
node scripts/validate.mjs   # adatellenőrzés (0 hiba legyen)
node scripts/build.mjs      # -> build/site/index.html és build/erettsegi-kozep-offline.html
```

A füstteszthez (`scripts/smoke.mjs`) Playwright és Chrome szükséges.

## Közös oldal (magyar + töri + emelt matek egy címen)

A `portal/index.html` a három tantárgy közös kezdőoldala; a `scripts/build-combined.mjs` egy webhellyé fűzi össze a három kész oldalt. A matek oldal (`matek/`, lásd `matek/README.md`) kész HTML, külön build nem kell hozzá:

```bash
node scripts/build.mjs                                   # magyar -> build/site
(cd ../tori-erettsegi && python3 scripts/build.py)       # töri -> ../tori-erettsegi/dist/site
node scripts/build-combined.mjs [töri dist/site mappa]   # -> build/combined/{index.html, magyar/, tori/, matek/}
```

A közös változatban a tantárgyváltó, a menü és a lábléc ugyanazon a címen a többi tantárgyra visz, az „érettségi” felirat a közös kezdőoldalra. A build ehhez minden tantárgyi oldalba beírja a `window.__SITE__ = { home, sibling, subjects }` objektumot; a `subjects` a három tantárgy (`k`: `m` magyar, `t` töri, `e` matek; `short`, `title`, `href`), a `sibling` a régi, kéttantárgyas változat kedvéért maradt. A kezdőoldal mindhárom tantárgy böngészőben tárolt haladását mutatja (matek: `emm.status`, `emm.steps`, `emm.lastlesson`), a témabeállítás (`erettsegi:theme`) közös. Az önálló buildek változatlanok.

### Telepíthető app (PWA)

A közös oldal telefonra telepíthető (ikon a kezdőképernyőn), és internet nélkül is működik. A `build-combined.mjs` ehhez a következőket állítja elő:

- `manifest.webmanifest`: név, ikonok (`assets/icons/`), gyorsindítók a tantárgyakhoz (a matekhoz is) és a szóbeli tételekhez;
- `sw.js`: a `portal/sw.js` sablonból, kiadásazonosítóval. Telepítéskor a négy HTML-oldal (kezdőoldal, magyar, töri, matek) és az ikonok töltődnek le (kb. 14 MB). A képek és a PDF-ek megnyitáskor kerülnek a tárba, vagy egyszerre, a kezdőoldal „Képek és feladatlapok letöltése” gombjával. Ami egy új kiadásban megváltozott, az automatikusan cserélődik;
- `offline-assets.json`: a képek és PDF-ek listája méretekkel;
- `portal/pwa.js`: mind a négy oldalba beágyazva regisztrálja a service workert, és új kiadásnál „Új változat érhető el – Frissítés” értesítést mutat.

A kezdőoldal „Telepítsd a telefonodra” része mutatja az offline állapotot, Androidon telepítés gombot ad, iPhone-on lépésenkénti útmutatót. Beágyazott előnézetben (ahol a service worker nem fut) a nyilvános webcímre irányít.

iPhone-on a telepített app a Safaritól külön tárolja a haladást: átvitelhez a Haladás oldal mentőkódját kell használni.

Próba: `node scripts/check-pwa.mjs [--shots]`. Alútvonalon szolgálja ki az oldalt, mint a GitHub Pages, és ellenőrzi a telepíthetőséget, az internet nélküli betöltést, az offline csomagot, a frissítést és a beágyazott módot.

### Gyengeségtérkép

Mindkét tantárgy Szóbeli oldalán színes rács mutatja a tételeket: zöld = megy, sárga = bizonytalan, piros = még nem, szürke = nincs adat. A szín az önértékelésből, a felmondás / felelet-gyakorló eredményéből, (töriben) a tételhúzás-szimulátorból és a kapcsolódó leckék kérdéseiből számolódik. Alatta „Ezzel foglalkozz most” lista áll. A közös kód a két `app.js` `GY-BEGIN … GY-END` blokkja, a részletek a `SCHEMA.md`-ben. A kezdőoldal a tantárgyak `erettsegi:gy:*` összegzését mutatja.

## Források és jogok

- A hivatalos feladatlapok és javítási-értékelési útmutatók az **Oktatási Hivatal** kiadványai (oktatas.hu), eredeti formában, hivatkozással szerepelnek.
- A teljes szöveggel közölt versek közkincsek; a szövegek az ELTE Verskorpuszból (a Magyar Elektronikus Könyvtár szövegei alapján) származnak.
- Betűtípusok: Geist (felület és olvasószöveg), Geist Mono, Literata (versek, idézetek) – SIL Open Font License 1.1 (`assets/fonts/`).
