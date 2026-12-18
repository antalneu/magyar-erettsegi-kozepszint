# 1. fázis: megállapítások

A hét csak olvasó audit összegzése, a legsúlyosabbtól lefelé. Minden ponthoz tartozik a javítás a REDESIGN-PROMPT.md fogalmaival, és a fázis, amelyben megcsináljuk. A részletek, a számok forrása és a sorhivatkozások a jelentésekben vannak:

| Jelentés | Tárgy |
|---|---|
| [audit-ia.md](audit-ia.md) | útvonalak, navigáció, koppintásszám |
| [audit-visual.md](audit-visual.md) | „AI-szag”, tokenek, tipográfia, sötét mód |
| [audit-content-magyar.md](audit-content-magyar.md) | 47 magyar lecke |
| [audit-content-tori.md](audit-content-tori.md) | 44 töri lecke és a szóbeli tételek |
| [audit-content-matek.md](audit-content-matek.md) | 52 emelt matek lecke |
| [coverage-magyar.md](coverage-magyar.md), [coverage-tori.md](coverage-tori.md), [coverage-matek.md](coverage-matek.md) | követelmény-lefedettség (vázlat, szkriptből) |

Ellenőrzés: a jelentésekben nem találtam utasításnak szánt szöveget, gyanús parancsot vagy linket. Az ügynökök csak a saját kimeneti fájljukat írták; a nyers mérések a scratchpadben vannak, nem a tárolóban.

## A legfontosabb problémák

### 1. Egy lecke ugyanazt többször tanítja (§0, §5.3, §6)

- **Magyar:** leckénként 10–11 összefoglaló vagy önellenőrző blokk van: „Egy percben”, „Miről szól?”, legfeljebb hat lépéskvíz, „Összefoglalás”, „Felidézés”, „Megy már?”, „Kérdések a leckéből”, „Saját feladatok”. A 28 irodalomleckéből 26-ban az érettségi doboz az `examUse` tömörített másolata. A 45 hibadobozból 43 megismétel egy `mistakes` tételt.
- **Töri:** a 208 „Ezt kell tudni” évszámból 201 egy Idővonal-sor másolata. Egy dátum egy leckében akár 26-szor szerepel („1956. november 4.”). Átfogalmazott ismétlésből 1 094 majdnem azonos mondatpár van (leckénként 22 a medián). A Függetlenségi nyilatkozat a „Szabadságharc” leckében 10 részben szerepel.
- **Matek:** egy képlet 2–4-szer látszik egy oldalon (Fogalmak, Képletkártyák, Összefoglalás, Képlettár). 407 képlet legalább két részben szerepel. Mind az 52 leckében 4–6 kidolgozott példa van (összesen 233).

**Javítás (4. fázis, tartalmi ügynökök):** a §5.3 hatrészes sablon. A Lényeg az egyetlen összefoglaló. Az Ellenőrizd magad az egyetlen önellenőrzés (felidézés, aztán a régi kvíz- és feladatelemek a régi kulcsokkal). Töriben a dátum csak az Idővonalban szerepel; a kulcsdátumot `kulcs` jelölés mutatja, nem másolat. Matekban egy képlet egyszer szerepel, a Tananyag › Fogalmak és képletek részben; a Képlettár és a keresés oda mutat. Módszerenként legfeljebb 3 kidolgozott példa; a többi a gyakorlófeladatok **végére** kerül, sosem közéjük.

### 2. A mért ismétlődés nagy része felületi szöveg (§6, §10)

A matek 1 420 ismétlődő egységéből 1 052 a súgólétra szövege a gyakorlófeladatok alatt, 244 a hivatalos feladat forrássora, 103 a „Koppints a képre a nagyításhoz.”; tartalom csak 21. Magyarban leckénként 8–26 egység ilyen (súgó, kvízbevezető, versforrás-sor, a megoldását ismétlő tipp).

**Javítás (3. fázis):** a súgólétra egy közös komponens egyetlen vezérlővel („Következő lépés 2/3”), a magyarázó szöveg egyszer, a lecke elején vagy a Kézikönyvben. A forrássor rövid meta, nem bekezdés. Az `audit-clutter` mérőt kiegészítjük, hogy a kártyahátoldal-spanokat és a csak átfogalmazott ismétlést is lássa (most nem látja).

### 3. Élő zsákutca és eltérő útvonalak (§5, §2.2)

- Töriben a „Kezdés” gomb és a Mai terv első sora `#/tananyag/<id>/osszefoglalas`-ra visz, ha a következő lépés az 5. Ilyen rész nincs, ezért „Ez az oldal nem található” jelenik meg (`src/app.js:399`, `:455`).
- Az útvonalak tárgyanként eltérnek: lecke `#/tananyag/<id>` és `#/lecke/<id>`; követelmény `kovetelmeny` és `kovetelmenyek`; hivatalos feladat `#/erettsegi/<id>` és `?x=`; szűrőparaméterek angolul és magyarul.

**Javítás:** a hibát már a 3. fázis elején kijavítjuk (`osszefoglalas` → Ellenőrizd magad álnév), regressziós teszttel. Utána egységes útvonalak (§5.1) és egy átirányítási tábla; a teszt minden régi URL-t végigjár, a PDF-ek „Megoldás online” linkjeit is.

### 4. Négyféle navigáció egyszerre (§5.2)

Felső sáv (5 elem), fiók (13–16 elem, asztalin is), telefonos alsó sáv (4 + „Több”), lábléc (6–7 elem), és magyarban meg töriben egy rejtett fiókmásolat is. Telefonon a kezdőoldal első képernyőjén 9 navigációs vezérlő van, egy teljes leckében 23–27 navigációs link. A tárgyváltó csak a tárgy kezdőoldalára visz, és 720 px alatt el van rejtve.

**Javítás (3. fázis, keret):** négy fő menüpont (Ma, Tananyag, Gyakorlás, Haladás), a Kézikönyv másodlagos, a keresés egy koppintásra. Telefonon fejléc és alsó sáv, legfeljebb 8 navigációs vezérlő; asztalon nincs fiók. A tárgyváltó mindig látszik, és ugyanarra az oldalra visz a másik tárgyban, ha van megfelelője.

### 5. Az eltemetett gyakori feladatok (§5)

- A mentés a Haladás oldalon 6–9 telefonképernyőnyit lejjebb van, és két párhuzamos mentési rendszer is van.
- Az Ismétlés „Összegyűjtöm” gombja a 4,8. képernyőn van; a matekleckékből nincs Ismétlés-link.
- A töri próbaérettségire a kezdőoldalról nincs rövidítés.
- A Gyakorlás oldal egy nem létező „Feladatok” menüre hivatkozik.

**Javítás (3–4. fázis):** egy mentési rendszer, a beállításokból és a Haladásból egy koppintásra elérhetően. Az Ismétlés PDF minden lecke Érettségi feladatok részének alján és a kezdőoldalon is ott van. A Gyakorlás közös központ mindhárom tárgyban.

### 6. Rossz helyen levő tartalom (§0: „az adott tananyagban csak az adott tananyag”)

- Magyar: Zrínyi- és Balassi-portré az ir-poetika leckében; az ir-romantika és az ir-jokai más leckék szerzőit és műveit mutatja; 37 fogalmat több lecke is definiál (pl. „komikus eposz” ugyanazzal a definícióval az ir-csokonai és az ir-petofi leckében).
- Töri: 25 Idővonal-sor egy másik lecke anyaga. A lecke és a globális fogalomtár ugyanazt a fogalmat más szavakkal definiálja (393 fogalomból és 228 személyből egy sem azonos szövegű). A `glossify()` a globális definíciót teszi felugró ablakba, így egy oldalon kétféle definíció is megjelenik. Három fogalom (népköztársaság, integráció, kormányzó) más értelemben szerepel.
- Matek: 29 leckében az „Érettségi feladatok” más leckék feladatait mutatja; 13-ban mindegyik feladat máshová tartozik.

**Javítás (4. fázis):** egy fogalomnak egy gazdája van; máshol link. Töriben a leckebeli definíció marad (az a tanári hangsúlyú), a fogalomtár arra mutat. Matekban az érettségi feladat a `tags[0]` szerinti leckében jelenik meg, a többiben legfeljebb „Kapcsolódik” link.

### 7. Elrejtett, kötelező tartalom (§2.3–2.4, §6.2)

- Matek: 19 kötelező bizonyítás (Pitagorasz-tétel, szinusz- és koszinusztétel, megoldóképlet, számtani és mértani közép, logaritmus-azonosságok, terület- és csonkagúla-képletek stb.) csak az összecsukott „A módszer röviden (összefoglaló)” blokkban van.
- Töri: a tanári vázlat 194 pontjából 192 zárt „Bővebben” blokkban van. A `tanari-ppt` forrásbejegyzések mind csonkák, ezért a vázlatot a `877d358` commitból állították helyre (329 elem).
- Magyar: a `literature.interpretation` és a `literature.motifs` sehol nem jelenik meg, mert az őket kirajzoló kódot senki sem hívja.

**Javítás (4. fázis):** a bizonyítás a Tananyagba kerül, látható „Bizonyítás” lépéslétrával. A tanári hangsúlyú pontok a Lényegbe és a Tananyagba kerülnek, a csak Sárgakönyv-mélységű rész marad egy „Bővebben” blokkban. A nem megjelenő magyar mezőket átnézzük: ami tény és hiányzik, az bekerül, a többi törlődik.

### 8. Ami kivágáskor elveszne (§2.3)

Vannak tények, amelyek csak a sablonból kieső mezőkben élnek. Magyar: `examUse` 95, `interpretation` 76, `connections` 71, hibadobozok 45, `cards` 15. Matek: 150 „Jelölések” szöveg csak kártyahátoldalon van, és kb. 23 képletpélda soha nem jut el a Fogalmakig. Töri: a `osszefoglalas` mező 358 pontja nem jelenik meg, csak a keresés használja.

**Javítás (4. fázis):** minden tartalmi ügynök egy „csak itt élő tények” listával dolgozik (a jelentések 7. része). Mező csak akkor törölhető, ha az ott élő tényei átkerültek; az áthelyezéseket a `facts-<tárgy>.md` naplózza.

### 9. A mentett haladás tömbpozícióktól és régi részazonosítóktól függ (§2.1)

A `check.tasks` mellett tömbpozíció a magyar `check.quick` (`lid:q<i>`, ebből számol a témakör-statisztika, a szóbeli gyengeségtérkép és a vegyes kvíz is), a példák (`90+i`), a kártyák (`k<i>`), a célok és a minták. Töriben `quick["<lid>#gN"]`, `quiz["<lid>#qN"]` és `tasks["<lid>#fN"]`. Matekban `emm.quick`, a gyakorlófeladat-sorrend (lecke → `ENRICH.pAdd` → `FIX.pAdd`) és a kártyasorrend. A részazonosítók (`LS.ch`, `emm.ch`, `emm.steps`, `emm.laststep`, `tortkozep.v1` lépések) is változnak. Matekban a „lecke kész” szabály (7 lépés) hat helyen van leírva, a portálon is (`portal/index.html:268`). A diagnózis célpontjai is lépéskulcsok (`hibak` stb.).

**Javítás (3. fázis):** migrációs keret és a jelentésekben javasolt régi → új táblák. A teszt egy átalakítás előtti mentett állapotot tölt be, és ellenőrzi, hogy semmi nem veszett el. Tömbelemek sorrendje nem változik; új elem csak a végére kerül. A „kész” szabály egy helyen él (`shared/ers-core.js`).

### 10. Sablonszerű megjelenés, a v7 truffle.net-ből átvett kerete (§4, §7)

- Csupa nagybetűs, ritkított feliratok: 26/22/24 szabály (magyar/töri/matek), köztük a `.btn`, vagyis minden gomb. Egy teljes leckében 98/77/199 ilyen elem van.
- Szemöldökcímek, 01/02/03 számozás, ragyogás és színmező (ötször definiálva), üvegkártya színátmeneten, kártya a kártyában (a töri tételben 16 egymásba ágyazva), 48 egyoldalú színes csík egy matekleckében, ráhúzásra emelkedő kártyák, 0,6–1 mp-es animációk.
- A tárgyszín elszivárog: a magyar narancs színezi a haladást, a navigációt és a kijelölést mindhárom tárgyban. A matek saját színe lila.
- Tokenburjánzás: 32/31/49 betűméret, 12 betűvastagság, 46/39/20 árnyék, a térközök kb. 45%-a nincs a 4 px-es rácson. Ugyanaz a UI-blokk többször bemásolva.
- Tipográfia: 1280 px-en 73–85 karakteres sorok; a Geist dőltet a böngésző hamisítja (nincs dőlt betűfájl); a mértékegység előtt sehol nincs nem törő szóköz.
- A sablonteszten 12 képernyőből 9 elbukik.

**Javítás (2–3. fázis):** egy irány a két mintából (2. fázis), aztán a DESIGN.md v8 tokenjei egy helyen, a `shared/ers-core.css`-ben. Nagybetűs címke, szemöldökcím, ragyogás, üveg, egyoldalú csík és kártya a kártyában nincs. A tárgyszín csak kijelölésre, haladásra és fő műveletre használható. Legfeljebb 6 betűméret, 400/500 vastagság, 4 px-es rács, legfeljebb kb. 75 karakteres sorok. Műcím és idézet dőlt betűje valódi Literata dőlt; hamisított Geist dőlt nincs. A nem törő szóközt build-lépés teszi be.

### 11. A szóbeli tételek hosszúak és négyszer vázlatosak (§5.3, §6)

Egy töri tételben négy párhuzamos vázlat van (`szempontok`, `vazlat`, `idobeosztas`, `kidolgozas` címek). A vázlatmondatok 57%-a visszatér a mintafeleletben. Az M11 tétel 390 px-en 18,8 képernyő hosszú.

**Javítás (4. fázis):** egy vázlat (időbeosztással) és egy mintafelelet; a szempontok a vázlat fejlécei.

### 12. Kód és adat, amit senki nem használ

Ilyen a matek `sumTable` mezője (mind az 52 leckében) és a `stepContent`, `keyFormulasHTML`, `KEY_CARDS` függvények. Egy matekjegyzet egy nem létező függvénytáblázat-pipát ígér (`63-app.js:721`). Töriben ilyen a `bevezeto.szoveg` és az `attekintes.cel`.

**Javítás (4. fázis):** törlés, de csak azután, hogy a csak ott élő tények átkerültek (8. pont).

## Követelmény-lefedettség (vázlat)

- **Matek:** 273 sorból 258 (94,5%) tanítva abban a leckében, amely felsorolja; felsorolva 100%. A 15 részleges sor:
  - hiányzó vagy csak vázolt bizonyítások: végtelen sok prím, magasságpont- és súlypont-tétel, érintő ⟂ sugár, a Thalész-tétel megfordítása;
  - hiányzó fogalmak: testek csoportosítása, a terület és a térfogat szemléletes fogalma, ábrázolás értéktáblázatból, kvartilisek a statisztikai mutatók leckében;
  - kidolgozott példa nélküli készségek: adathalmazok összehasonlítása, statisztikai következtetés, számológép-használat, másodfokú és visszavezethető egyenletrendszerek.

  Négy sor valóban két leckében is szerepel. A hivatalos PDF nem volt letölthető (a proxy megszakította), ezért a `07-reqs.js` teljességét a 4. fázisban kell ellenőrizni.
- **Magyar:** 159 sorból 145 lefedve (91,2 %), 14 részben, hiányzó nincs; kézzel ellenőrizve 61 sor (38 %). Részleges: az ismeretterjesztő szöveg, a film- és műalkotásról szóló írás, a hozzászólás/pályázat (K-2-1, K-2-4, K-2-5); a memoriter (IR-1-alt-3, IR-3-alt-3) és az „olvasatok, vélemények” sorok (IR-1-alt-4, IR-4-alt-3, IR-7-alt-3); a szóbeli tételsor egyik leckében sincs. Ismétlés: a vizsgaszabályok a `#/vizsga` oldalon és az sz- leckékben is; az ir-romantika más leckék műveit sorolja; az ny- leckék a szövegben és a Fogalmakban kétszer tanítják ugyanazt. Ki nem írt mezők: `literature.interpretation`, `literature.motifs` (24 lecke). Részletek: `coverage-magyar.md`.
- **Töri:** 93 sorból 82 lefedve (88 %), 9 részben, 2 hiányzik. Hiányzik: az A-4.1 (szabályszerűségek) és a vizsgaarányok (VL-aranyok: 35–45 % / 17–23 %), mert a vizsgaszabályok csak a `tematika.vizsgaleiras` mezőben vannak, amelyet a vizsgaoldal betölt, de nem mutat; további 5 vizsgaszabály részleges. 15 lexikaelem (főleg az 1. témakörből) egyik leckében sincs. A 108 lenyitható „Bővebben” csoportból 43 kötelező anyagot rejt (§2.4); az `osszefoglalas` (44 lecke) és a `bevezeto.szoveg` sehol sem jelenik meg. Részletek: `coverage-tori.md`.

## Javítások a kiinduló állapothoz

- A `baseline.md` és a brief szerint emoji látszik a fiókban („🗂️ Ismétlés”). Valójában az `EMO_MAP` (`app/app.js:122`) saját SVG-ikonra cseréli. Képernyőn piktogramként csak ezek jelennek meg: töriben „▶ Indítás (15 perc)” és „ℹ️ Pontátváltás”, valamint a ✓ ~ ! önértékelő csempék. A forráskódban 36 emoji-kulcs van, ezért a „0 emoji” keresés most elbukik.
- A matek valószínűség-leckében a 12-szeres ismétlődés a 12 gyakorlófeladat alatt van, nem a kidolgozott példák alatt.
- A töri Sárgakönyv-hibák (1081, Buda 1849. május 29., 132 millió aranymárka) az adatban már javítva vannak; a hibás érték csak az 5 látható javítási megjegyzésben szerepel.
- A magyar füstteszt egyszer elbukott párhuzamos futásnál (keresési darab lassú betöltése). A 3. fázisban stabilabbá tesszük: megvárja a számszerű eredményt, a feltételt nem gyengítjük.

## Nem ellenőrizve (minden jelentésből)

- A Sárgakönyv és a 142 tanári PPTX nem érhető el. A töri tanári vázlat helyreállítása a git-előzményből történt, teljessége nem igazolt.
- A töri történeti pontossága a három ismert hibán túl, a magyar értelmezések pontossága és a matek képletek helyessége nincs ellenőrizve. Ez a 4. fázis tényellenőrzése, forrással naplózva.
- Offline működés (csak kódból), a generált PDF-ek, a próbaérettségi fázisképernyői, első látogatói koppintásszámok.
- Az impeccable detektor nincs a tárolóban; kontraszt az axe-on túl nincs mérve.
