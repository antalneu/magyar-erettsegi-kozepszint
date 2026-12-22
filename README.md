# Magyar érettségi – középszint

Önálló, egyfájlos tanulóoldal a középszintű magyar nyelv és irodalom érettségire: tananyag témakörönként, gyakorlás, hivatalos érettségi feladatsorok (2020–2026, mind a 14 középszintű sor, feladatonként témakörhöz és leckéhez sorolva, kidolgozott megoldással; a 2020–2023-as sorokból csak a ma is létező feladattípusok: szövegértés és egy mű értelmezése), szóbeli tételek kidolgozva, ábrákkal.

Élő változat (közös oldal a történelemmel és az emelt matekkal, a `gh-pages` ágról): https://antalneu.github.io/magyar-erettsegi-kozepszint/ – a magyar rész: https://antalneu.github.io/magyar-erettsegi-kozepszint/magyar/, a matek: https://antalneu.github.io/magyar-erettsegi-kozepszint/matek/

Önálló, egyfájlos változat: https://claude.ai/artifact/7J9gxriKE8w5U1qp6MNSWD

## Mi van benne?

- **Tananyag**: 47 lecke témákra bontva (lásd lent), részenként elmentett haladással. Az irodalmi leckék a műveket csak felsorolják, egy kattintás a mű saját elemzés-oldalára visz (adatlap korstílussal, versszöveg, elemzés vagy értelmezés, motívumok és kulcsok, kulcsrészletek, memoriter, felvetett kérdések vonatkozás szerint, kapcsolódások, drámánál a korabeli színház, szereplők, a 2024-es követelmény szerinti „Mit kérhet az érettségi?” ellenőrzőlista, fogalmazás); a nyelvi leckék Tananyag szakasza rendszerező táblázatokkal, példákkal és döntési tippekkel magyarázza el az anyagot.
- **Gyakorlás**: kvíz, memoriter, szövegalkotási műhely, önértékelő lapok.
- **Mű-oldalak** (`#/szerzok/mu/<mű>`): letisztult, legfeljebb hat fejezet. **A lényeg**: egy mondat a műről, szerző, keletkezés, műfaj, korstílus, téma, szerkezet, drámánál a színház a mű korában. **A vers szövege** (ha közkincs). **Elemzés**: versnél keletkezés, beszédhelyzet, forma (adatsorokban), a vers menete, képek, az értelmezés folytatása. Az első mondat csak a lényegben szerepel, a lecke jegyzete „Bővebben” alatt. **Motívumok és kulcsrészletek**, **Szereplők** (szereplőháló) és **Az érettségin**: tipp, legfeljebb 3 felvetett kérdés és 4 kapcsolódás (a többi összecsukva), memoriter (ha a vers szövege fent van, összecsukva), fogalmazás. A követelmény-ellenőrzőlista megszűnt. A régi fejezetazonosítók (`wk-szinhaz`, `wk-reszletek`, `wk-kerdesek`, `wk-kapcsolatok`, `wk-memoriter`, `wk-fogalmazas`) a helyükre került alcímeken megmaradtak.
- **Nyelvtan és szövegalkotás**: a nyelvi leckék minden témája 2–4 kiemelt ponttal indul (`short`), utána a táblázat, a példák és az „Így döntesz” szabály; a teljes magyarázat „Bővebben” alatt nyílik. A fogalmaknál az első mondat látszik. A szövegalkotási leckék módszere rövid lépéslistával kezdődik (`methodShort`), a részletes leírás lenyitható. A fogalmazás-útmutatók (`#/gyakorlas/fogalmazas/<típus>`) elöl csak a lényeget mutatják: „Ezt kéri a feladat”, a dolgozat felépítése, legfeljebb négy pontvesztés, a pontozás röviden; a kérdések, a lépések, a vázlatminta, a fordulatok és az ellenőrzőlista a „Bővebben” részben nyílnak.
- **Érettségi feladatok**: az Oktatási Hivatal 2020–2026-os középszintű feladatlapjai és javítási útmutatói. A 2024 óta nem létező feladattípusokat (érvelés, gyakorlati szövegalkotás, összehasonlító elemzés) a régi sorokból nem vettük át.
- **Próbaérettségi** (`#/proba`): a hat teljes, 2024 óta érvényes szerkezetű hivatalos feladatsor egyikének megírása a vizsga rendje szerint (I. feladatlap 90 perc, II. feladatlap 150 perc, órával), utána önpontozás a hivatalos megoldások és az értékelési sávok alapján, eredmény vizsgarészenként és témakörönként (lásd lent).
- **Szóbeli tételek**: az iskola 2027-es tételsora (20 irodalmi + 20 nyelvi tétel) – lényeg, vázlat, ábrák, kidolgozott felelet, fogalmak, kérdések válaszokkal, időzítős felmondás.
- **Lépcsőzetes segítség** a hivatalos feladatoknál: feladatértelmezés → első támpont → részlépések egyenként → teljes megoldás; interaktív mondatelemzés a mondattani leckében (12 saját gyakorlómondat, billentyűzettel is).
- **Kereshető, szűrhető, összecsukható** fogalomtár és követelménylista.
- Offline is működik, a haladás csak a böngészőben tárolódik (localStorage, `mner1:` előtag); mentőfájlba menthető és visszatölthető (lásd lent).

## A felület felépítése (2026. dec., „Együtt”)

Mindhárom tárgy ugyanazt a keretet használja (`ERS.shell`), részletesen a `DESIGN.md`-ben. Az alap sötét, a világos nézet kapcsolható; a képek forrása: `shared/img/FORRASOK.md`.

- **Négy fő menüpont:** Ma, Tananyag, Gyakorlás, Haladás; asztalon fent, telefonon az alsó sávban. Mellettük csak a tárgyváltó, a kereső és a beállítások. A keresőből nyílik a Kézikönyv (fogalmak, személyek, szerzők, követelmények). Fiókmenü nincs.
- **Témákra bontott leckék:** Áttekintés, 2–7 téma, (matekban) Így oldd meg, Gyakorlás, Érettségi. Minden téma egy képpel és egy kérdéssel nyit. Alapból egy rész látszik, az „Egy oldalon” kapcsoló az egészet mutatja, és a választás megmarad. A felosztás: `data/fejezetek.json`, a töri tárolóban `src/data/fejezetek.json`, matekban `matek/src/parts/62b-temak.js`; ellenőrzi: `check-chapters.mjs`.
- **Semmi nem szerepel kétszer:** a leckében egy összefoglaló (Áttekintés) van, témánként legfeljebb egy „Megy már?”; a `check-template.mjs` ezt mind a 143 leckén ellenőrzi. A kivett ismétlések naplója: `docs/redesign/facts-*.md`.
- **Régi címek:** minden korábbi útvonal és horgony a megfelelő új helyre visz (`check-old-urls.mjs`).

## Felépítés

| Mappa | Tartalom |
|---|---|
| `app/` | az alkalmazás (`index.html`, `app.js`, `styles.css`) – vanilla JS, hash-routeres SPA |
| `shared/` | a három tantárgy közös kódja (`ers-core.js` + `.css`: `window.ERS`) és a PDF-író (`ers-pdf.js`); a töri tárolóban `src/shared/` alatt pontos másolat |
| `portal/` | a közös kezdőoldal (`index.html`), a közös Ismétlés (`ismetles.html`), a service worker sablonja (`sw.js`) és a regisztráló `pwa.js` |
| `matek/` | az emelt matek forrása (`src/`) és leírása (`matek/README.md`) |
| `data/` | tananyag és adatok JSON-ban (leckék, szerzők, művek, szóbeli tételek, tanterv) |
| `assets/` | betűtípusok (SIL OFL) és képek |
| `src/` | a hivatalos feladatlapok PDF-jei és kinyert szövegük |
| `scripts/` | build, ellenőrzés, füstteszt |
| `tools/` | tartalomgeneráló és -ellenőrző segédszkriptek (Python) |

## Build

Node.js 18+ kell, külső csomag nem.

```bash
node scripts/validate.mjs   # adatellenőrzés (0 hiba legyen)
node scripts/build.mjs      # -> build/site/ (index.html + data/<darab>.<hash>.json + fonts/) és build/erettsegi-kozep-offline.html
```

A `build/site` változatban az adat tartalomhash-es darabokban van (`core` beágyazva; `tanulas`, `official`, `muvek`, `oral`, `ref`, `iras`, `kereso` külön fájlban), és csak akkor töltődik le, amikor egy útvonalnak kell. Az offline egyfájlos változat mindent beágyaz. A böngészős ellenőrzésekhez Playwright és Chrome szükséges.

## Közös oldal (magyar + töri + emelt matek egy címen)

A `portal/index.html` a három tantárgy közös kezdőoldala; a `scripts/build-combined.mjs` egy webhellyé fűzi össze a három kész oldalt. A sorrend:

```bash
cp shared/ers-core.js shared/ers-core.css ../tori-erettsegi/src/shared/   # a közös modul másolata a töribe
(cd ../tori-erettsegi && python3 scripts/build.py)       # töri -> ../tori-erettsegi/dist/site
node scripts/build.mjs                                   # magyar -> build/site
node scripts/build-matek.mjs                             # matek -> build/matek (lásd matek/README.md)
node scripts/build-combined.mjs [töri dist/site mappa]   # -> build/combined/{index.html, ismetles.html, shared/, review/, magyar/, tori/, matek/}
```

A `build-combined` leáll, ha a töri másolata vagy egy lapba ágyazott közös modul eltér a `shared/` forrástól (ilyenkor a tantárgy buildjét újra kell futtatni). A közös oldalon mindhárom tantárgy ugyanazt az egy `shared/ers-core.<hash>.js` fájlt tölti. Indexelhető, statikus leckeoldalak is készülnek (`magyar|tori|matek/lecke/<id>.html`, `sitemap.xml`, `robots.txt`).

A közös változatban a tantárgyváltó, a menü és a lábléc ugyanazon a címen a többi tantárgyra visz, az „érettségi” felirat a közös kezdőoldalra. A build ehhez minden tantárgyi oldalba beírja a `window.__SITE__ = { home, sibling, subjects }` objektumot; a `subjects` a három tantárgy (`k`: `m` magyar, `t` töri, `e` matek; `short`, `title`, `href`), a `sibling` a régi, kéttantárgyas változat kedvéért maradt. A kezdőoldal mindhárom tantárgy böngészőben tárolt haladását mutatja (matek: `emm.status`, `emm.steps`, `emm.lastlesson`), a témabeállítás (`erettsegi:theme`) közös. Az önálló buildek változatlanok.

### Telepíthető app (PWA)

A közös oldal telefonra telepíthető (ikon a kezdőképernyőn), és internet nélkül is működik. A `build-combined.mjs` ehhez a következőket állítja elő:

- `manifest.webmanifest`: név, ikonok (`assets/icons/`), gyorsindítók a tantárgyakhoz (a matekhoz is) és a szóbeli tételekhez;
- `sw.js`: a `portal/sw.js` sablonból, kiadásazonosítóval és útvonal→hash jegyzékkel. Telepítéskor csak a kezdőoldal és az ikonok töltődnek le (23 fájl, kb. 0,6 MB). Egy tantárgy (vagy a közös Ismétlés) fájljai akkor kerülnek a tárba, amikor először megnyitod (a lap `{warm: '<tantárgy>'}` üzenetet küld). A képek és a PDF-ek megnyitáskor, vagy tantárgyanként egyszerre, a kezdőoldal letöltés-gombjával. Új kiadásnál csak a megváltozott fájlok jönnek le újra, és csak a már használt tantárgyakból;
- `offline-assets.json`: a képek és PDF-ek listája méretekkel;
- `portal/pwa.js`: mind a négy oldalba beágyazva regisztrálja a service workert, és új kiadásnál „Új változat érhető el – Frissítés” értesítést mutat.

A kezdőoldal „Telepítés és offline” része mutatja az offline állapotot, Androidon telepítés gombot ad, iPhone-on lépésenkénti útmutatót. Beágyazott előnézetben (ahol a service worker nem fut) a nyilvános webcímre irányít.

iPhone-on a telepített app a Safaritól külön tárolja a haladást: átvitelhez a Haladás oldal mentőkódját kell használni.

Ha egy még meg nem nyitott tantárgyat (vagy az Ismétlést) internet nélkül nyitsz meg, a service worker „Nincs internetkapcsolat” oldalt ad (503). Az oldal megmondja, mi nincs még letöltve, és két gombot ad: „Kezdőoldal” és „Újrapróbálom”. Nem mutatja helyette csendben a kezdőoldalt.

Próba: `node scripts/check-pwa.mjs [--shots]`. Alútvonalon szolgálja ki az oldalt, mint a GitHub Pages, és ellenőrzi a telepíthetőséget, az internet nélküli betöltést, az offline csomagot, a frissítést és a beágyazott módot.

### Közös terv és eligazítás

Első alkalommal a kezdőoldal „Közös terv” része (vagy bármelyik tantárgy Mai terve mellett a „Beállítom” gomb) megkérdezi, mely tárgyakból készülsz, mennyi a napi időd és hány napot tanulsz egy héten. A napi idő a tárgyak között a hátralévő leckék és a vizsgáig hátralévő napok arányában oszlik meg (`ERS.onboard.split`). A tárgyak saját beállításai ezt mentésenként egyszer átveszik (töri: napi perc, heti cél; magyar: heti napok; matek: a tanulási terv heti óraszáma), utána a tantárgyban kézzel állított érték marad. Tárolás: `erettsegi:profile`, `erettsegi:adopt:<m|t|e>`. A magyar Mai terv a közös terv magyarra jutó percéhez igazodik. Ha a lépések összesen többet adnak ki, a lecke rövidebb részt kap, és a terv megmondja, mivel kezdd, ha csak annyi időd van. Aki még egy leckét sem nyitott meg, az „Így néz ki a vizsga” áttekintéssel kezd.

A kezdőoldalon az „Ismétlés PDF-ben” sor visz az Ismétlésre; a próbaérettségi és az Ismétlés a tárgyak Gyakorlás oldaláról is elérhető.

### Közös Ismétlés és PDF-feladatsor

Az `ismetles.html` a hivatalos érettségi feladatokból állít össze ismétlő feladatsort: kiválasztod a témaköröket, és a feladatokat átlátható, letölthető PDF-ben kapod meg. A tantárgyak Gyakorlás oldala, a leckék és a témakör-oldalak innen linkelik (`?s=m|t|e` előre kiválasztja a tárgyat, `&t=<témakör>` a témakört). Kártyás ismétlés nincs: a régi kártyaadat (`mner1:state.cards`, `tortkozep.v1.leitner`, `emm.cards`) a tárolóban és a mentőfájlban megmarad, de a felület már nem használja; a régi címek (`#/gyakorlas/kartyak`, matekban `#/ismetles`) rövid átirányító oldalt adnak.

- **Tantárgyak és témakörök:** tárgyanként a témakörök jelölőnégyzettel, a feladatszámmal, „Mind” és „Egyik sem” gombbal. A tárgyválasztás a közös profilban (`erettsegi:profile.review`) marad meg.
- **Leckék szerint:** a témakör alatti lenyíló részben a témakör feladataiban előforduló leckék (a feladat `lessons` mezője alapján, feladatszámmal). Ha egy témakörben leckét jelölsz be, onnan csak a kiválasztott leckék feladatai jönnek; a témakör négyzete ekkor félig jelölt, és ha újra bepipálod, megint az egész témakör jön. A csoport fejlécében, a PDF címoldalán, tartalomjegyzékében és a témakör-oldalon „Leckék: …” sor jelzi a szűkítést. A tantárgyak leckeoldalainak „Ismétlés PDF-ben” linkje a leckét is átadja (`?s=…&t=<témakör>&l=<lecke>[,<lecke>]`).
- **Matek részfeladatok a listában és a PDF-ben:** a feladatfájl részenként tárolja a betűjelet, a fő leckét, a rész leckéit (a fő lecke témakörében) és a pontot (`pt: [{k, l, ls, p}]`). A listában feladatonként „ide tartozik: b) és c) részfeladat (9 pont)” vagy „mind a 3 részfeladat ide tartozik” áll. A PDF-ben a kép fölötti „Részfeladatok” sáv soronként mutatja a betűjelet, a rész leckéit és pontját: ami a választott témakörhöz (leckeszűkítésnél a kiválasztott leckéhez) tartozik, színes jellel, a többi szürkén, a saját témakörének nevével. Ha csak egy része tartozik ide, a tartalomjegyzékben, a megoldókulcsban és a könyvjelzőben is ott a betűjel a feladatszám mögött („7. feladat b), c)”).
- **Magyar: a feladat a leckéi témakörében is megjelenik.** A feladat saját témaköre (pl. Szövegalkotás) mellett minden olyan témakörben szerepel, amelyhez a leckéi tartoznak (pl. egy Arany-műelemzés az Életművek alatt is; `topics` = saját + a leckék témakörei, `ltopic`: lecke → témakör). Ugyanezt a szabályt követi a magyar alkalmazás témakör-oldala és Ismétlés-oldala (`inTopic`). Témakörönként a leckelistában csak a témakör saját leckéi vannak.
- **Matek: 2015–2023-as emelt feladatsorok is.** A `matek/archiv/` mappában az Oktatási Hivatal 18 régebbi emelt szintű feladatsora (2015–2023, május és október; 162 feladat): `feladatok.json` (feladatsor, kód, feladatonként a kivágott kép, a feladatlap- és útmutató-oldal, részenként pont és címkék), `img/` (200 dpi-s kivágások a feladatlapról), `pdf/` (eredeti feladatlapok és javítási-értékelési útmutatók). Ezek csak az Ismétlésbe kerülnek (`review/archiv/e/…`); a matek alkalmazás érettségi oldala továbbra is a 2024 óta írt, kidolgozott sorokat mutatja. Részenként az első címke a fő címke: ez sorolja a részt (és így a feladatot) témakörbe. Leckébe a fő címke és a vele egy témakörbe tartozó mellékcímkék sorolják (pl. exponenciális egyenlet + logaritmus, függvényvizsgálat + derivált); a más témakörbe eső mellékcímke csak a megoldásban használt eszköz (így egy valószínűségi feladat mellékes másodfokú egyenlete nem teszi algebrai feladattá; ugyanez érvényes a 2024 utáni sorokra is). Mindegyik régi feladat témája benne van a 2024-től érvényes követelményekben (`matematika_2024_e.pdf`), ezért egyet sem kellett kivenni. Az ilyen feladat címe az Ismétlés listájában a feladatlap PDF-jét nyitja meg, a PDF-ben pedig csak az útmutató-oldal szerepel, „Megoldás online” link nincs. A régi feladatsorokat a Studium Generale témakörös gyűjteménye is feldolgozza, de az fizetős kiadvány, ezért az eredeti OH-feladatlapokból dolgoztunk.
- **Beállítások:** darabszám (1–40), rész (I./II.), feladatsorok (minden év, vagy csak a 2024 óta írt, a mostani követelmények szerinti sorok), „csak még meg nem oldott” (amelyikhez a tárgyban még nem jelöltél eredményt). Az **Összegyűjtöm** a kiválasztott témakörökből arányosan, véletlenszerűen válogat (témakörönként legalább egy feladat, ha jut).
- **Eredmény:** témakörönként csoportosítva, a csoport fejlécében a feladatszám és a pontösszeg; soronként feladatsor, sorszám, rész, pont és a javítási útmutató oldala, link a feladat oldalára, „Kiveszem”; „Újrasorsolás”.
- **PDF letöltése** (A4, `ismetles-<tárgyak>-<dátum>.pdf`):
  - címoldal a kiválasztott témakörökkel, a feladatszámmal, az összpontszámmal és rövid útmutatóval;
  - kattintható tartalomjegyzék (témakörönként, feladatonként oldalszámmal);
  - minden témakör új oldalon; feladatonként fejlécsáv (sorszám, tárgy, feladatsor, rész, pont), a hivatalos feladatlapról kivágott eredeti kép legfeljebb eredeti méretben, a magyar szövegértésnél a forrásszöveg egyszer, forrássor (Oktatási Hivatal, feladatlap-oldal);
  - „Megoldás:” a javítási-értékelési útmutató oldala (link a PDF-re, `#page=N`) és „Megoldás online” (a feladat oldala a kidolgozott megoldással);
  - a végén megoldókulcs-táblázat (feladatonként a feladatra visszaugró sorszám, útmutató-oldal, online link) és a felhasznált feladatsorok;
  - könyvjelzők a PDF-olvasó oldalsávjában (címoldal, tartalom, témakörök a feladatokkal, megoldókulcs);
  - ha egy feladatkép nem töltődik be (pl. internet nélkül, vagy az artifact-előnézetben, amely a fájlkorlát miatt nem tartalmaz minden képet), a PDF így is elkészül: a kép helyén a feladatlap neve és oldala áll, és az állapotsor jelzi, hány kép hiányzott;
  - élőfej és „n. oldal / összes” élőláb. Csak a projektben meglévő hivatalos feladatképek kerülnek bele, saját feladat nem; a PDF képekből áll, a szövege nem jelölhető ki.
- A PDF-író a közös `shared/ers-pdf.js` (canvas → JPEG-oldalak, `/Link` annotációk URI- és belső céllal, `/Outlines`).
- Az adatot a build írja: `review/tasks-<m|t|e>.<hash>.json` (feladatonként `year` is, a matek archív feladatoknál `arch: 1`). Hiányzó kép vagy PDF, ismeretlen lecke, címke nélküli részfeladat vagy a `matek/archiv` mappában maradt, sehol nem hivatkozott fájl esetén a build leáll.

### Mentés és visszatöltés

A kezdőoldalon és a három tantárgy Haladás oldalán: **Mentőfájl letöltése** (`erettsegi-mentes-ÉÉÉÉ-HH-NN.json`). A fájlban van mindhárom tantárgy haladása (a régi kártyaadattal együtt), a lecke- és feladatállapot, valamint a közös beállítások, SHA-256 és FNV ellenőrzőösszeggel. **Visszatöltés:**

- a sérült, módosított, csonka vagy idegen fájlt elutasítja, és ilyenkor a meglévő adatokhoz nem nyúl;
- tantárgyanként összevetést mutat (kész és elkezdett leckék, megoldott hivatalos feladatok, utolsó módosítás itt és a fájlban), és tantárgyanként választhatsz („megtartom” / „a fájlból”);
- felülírás előtt biztonsági másolatot készít, amely letölthető és visszaállítható;
- csendes felülírás nincs.

Ha 7 napja nem mentettél, de azóta tanultál, nem blokkoló emlékeztető jelenik meg („Mentés most” / „Később”, 3 nap halasztás). Egy másik fülben (vagy tantárgyban) történt írást a nyitott tantárgyi fülek a `storage` eseményből átveszik, így nem írják felül. Eszközök közti felhős szinkron nincs: a statikus oldal mögött nincs háttérszolgáltatás.

### Gyengeségtérkép

Mindkét tantárgy Szóbeli oldalán színes rács mutatja a tételeket: zöld = megy, sárga = bizonytalan, piros = még nem, szürke = nincs adat. A szín az önértékelésből, a felmondás / felelet-gyakorló eredményéből, (töriben) a tételhúzás-szimulátorból és a kapcsolódó leckék kérdéseiből számolódik. Alatta „Ezzel foglalkozz most” lista áll. A közös kód a két `app.js` `GY-BEGIN … GY-END` blokkja, a részletek a `SCHEMA.md`-ben. A kezdőoldal a tantárgyak `erettsegi:gy:*` összegzését mutatja.

### Próbaérettségi (magyar és matek)

Mindkét tárgyban a `#/proba` útvonalon, a Gyakorlás oldalról. A töri saját próbaérettségijének menetét követi: feladatsor-választó → indítás → írás órával → önpontozás → eredmény.

- **Közös szabályok:** az óra a kezdés időbélyegéből számol, ezért az oldal bezárása után is fut. 5 perccel a vége előtt és lejártkor a felolvasó (élő régió) szól, de az oldal semmit nem zár le. Írás közben a feladatok az eredeti feladatlap képeiként jelennek meg, a feladat címe, témaköre és megoldása nélkül. Beadni csak a kötelező választás után lehet. Fázisváltáskor (I. lap beadása, II. lap beadása, eredmény) az oldal a tetejére ugrik, a fókusz a címre kerül. Telefonon így nem a régi görgetési helyzetben, egy üres vagy félbevágott képernyőn marad. A pontozó mező csak 0 és a feladat pontszáma közötti egész számot ment, a hibás értéket jelöli (`aria-invalid`). A próba nem írja át a feladatonkénti „Sikerült / Nem sikerült” jelöléseket. Az újrakezdés (magyar: „Újrakezdés”, matek: „Elölről kezdem”, illetve „Újra megírom”) megerősítés után csak az adott feladatsor próbáját törli.
- **Magyar:** csak a 2024–2026-os hat teljes sor írható meg. A 2020–2023-as sorok régi szerkezetűek, és a megszűnt feladattípusok kimaradtak belőlük; az oldal ezt meg is mondja. Menete:
  - I. feladatlap 90 percig: a forrásszöveg, a szövegértési és az irodalmi feladatok;
  - beadás után a II. feladatlap 150 percig: a két szövegalkotási feladatból egyet kell választani, és a választott feladat a műhelyben (szószámlálóval) is megírható;
  - pontozás: az I. rész feladatonként; a II. rész a választott feladat értékelési sávjai szerint (tartalom 30, szerkezet 5, nyelvi igényesség 5 pont), levonással (helyesírás legfeljebb −8, íráskép legfeljebb −2);
  - eredmény /100-ból: vizsgarészenként (40/20/40) és témakörönként, a 60% alatti feladatok listája, és a középszintű százaléksávok tájékoztatásul.
- **Matek (emelt szint):** 240 perc, a hat hivatalos sor bármelyike. Menete:
  - írás közben a II. rész öt feladatából a kihagyottat kell megjelölni;
  - pontozás: az I. rész és a négy választott II. részes feladat részfeladatonként, mellettük a kidolgozott megoldás a hivatalos részpontokkal és az útmutató PDF-oldala;
  - eredmény /115-ből: rész szerint (51/64) és témakörönként, a gyenge részfeladatok leckelinkkel, „Pontok javítása” gomb;
  - emelt szintű jegysávot az oldal nem mutat, mert a projektben nincs rá forrás. A tájékoztató a 115 + 35 = 150 pontos összesítést írja ki.
- Tárolás: magyar `mner1:state.proba`, matek `emm.proba` (lásd `SCHEMA.md`). Mindkettő bekerül a közös mentőfájlba; a matek saját mentési kódjába is.

## Ellenőrzések

```bash
node scripts/validate.mjs           # adatellenőrzés
node scripts/check_official.mjs     # hivatalos feladatok, besorolás, megoldások
node scripts/check-learn.mjs        # leckekérdések
node scripts/check-shared.mjs       # a közös modul egységtesztjei (betűskála, formátumok, mentés, eligazítás, tárolt haladás átalakítása) – böngésző nélkül
node scripts/smoke.mjs              # magyar oldal, minden útvonal (build/site)
node scripts/check-srs.mjs          # közös mentés, visszatöltés, emlékeztető, fülek közti szinkron
node scripts/check-interactive.mjs  # lépcsőzetes segítség, mondatelemző, „Próbáld ki”, ok–okozati ábrák
node scripts/check-review.mjs       # közös Ismétlés: témakörök, szűrők, PDF (linkek, könyvjelzők), régi kártyás címek, eligazítás
node scripts/check-pwa.mjs          # telepíthetőség, tantárgyankénti előtöltés, offline, frissítés (build/combined)
node scripts/check-proba.mjs        # próbaérettségi (magyar + matek): óra, választás, pontozás, eredmény, tisztítás – 1280 és 390 px (build/combined)
node scripts/check-old-urls.mjs     # minden régi cím (PDF-linkek, PWA-parancsikonok, statikus leckék, régi útvonalak) értelmes helyre visz (build/combined)
node scripts/check-migrate.mjs      # az újratervezés előtti tárolt haladás (scripts/fixtures/) betöltése: semmi sem vész el, a haladás látszik (build/combined)
node scripts/check-chapters.mjs     # a témákra bontás: semmi nem maradt ki, semmi nincs kétszer, minden követelmény megvan
node scripts/check-template.mjs     # a lecke részei és témái, nincs ismétlődés, azonos navigáció a három tárgyban (build/combined)
node scripts/a11y.mjs               # axe-core (wcag2a/aa/21aa/22aa, kikapcsolt szabály nélkül), 1280 px világos és 390 px sötét
node scripts/audit-clutter.mjs --lessons all   # mérés: képernyőszám, szakaszok, betűméretek, ismétlődés (build/reports/clutter.json)
```

Az `a11y.mjs`-hez az axe-core kell: `npm i --no-save axe-core`, vagy `AXE_CORE=/út/axe.min.js`.

## Források és jogok

- A hivatalos feladatlapok és javítási-értékelési útmutatók az **Oktatási Hivatal** kiadványai (oktatas.hu), eredeti formában, hivatkozással szerepelnek.
- A teljes szöveggel közölt versek közkincsek; a szövegek az ELTE Verskorpuszból (a Magyar Elektronikus Könyvtár szövegei alapján) származnak.
- Betűtípus: Barlow – SIL Open Font License 1.1 (`assets/fonts/`).
