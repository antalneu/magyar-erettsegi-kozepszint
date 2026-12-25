# Tervezési rendszer – érettségi (10. változat, „Film”)

A 9. változatot („Együtt”) váltja. A diák 2026. december 22-én azt kérte, hogy a töri, a magyar és a matek leckék is a „Film” terv szerint épüljenek fel, mert az előző leckék a legrégebbi oldalra emlékeztették. Asztali gépen se legyen nagyítottnak érezhető, és könnyen lehessen belőle tanulni.

**Az egy szabály:** *egy lecke néhány témából áll, és minden téma egy jelenet: kép, egy kérdés, a legfontosabb mondat, aztán a részletek.* A felület fekete, a színt a képek és a sárga kiemelés adja.

**Sötét az alap.** A világos nézet a beállításokban és a lecke eszközsorában kapcsolható; olyankor a képes fej és a döntési sáv fekete marad, az olvasószöveg fehér lapon van.

**Világ:** festmények, metszetek és korabeli fotók a tananyagból: a segesvári csata, a Képes krónika, Dürer, Hokuszai, a Fortepan. A kép viszi a színt és a hangulatot, a felület csendes.

**Jel:** a szövegkiemelős sárga (`--hilite`) és a sárga jelzés ott, ahol tartasz (`--now`).

**Jellem:** higgadt, tágas, pontos.

## Felületek

| Felület | Felépítés |
|---|---|
| Kezdőoldal (portál) | „Nagy betűk”: tárgyanként egy sor hatalmas betűkkel, a nyitott sor (elsőnek az, ahol legutóbb jártál) kinyílik a képével, a folytatással és a leckénkénti haladással; negyedik sor az Ismétlés. A képek fekvők és szélétől széléig kitöltik a sávot (álló kép ide nem kerül), a sorok magassága a szövegből jön. Alatta a mai idő, az időválasztó, közös terv, telepítés és mentés |
| Ma | kép és a következő lecke → világos: „Ma három dolog vár” és mellette „Itt tartasz” → világosszürke: „Mit nézel át később?” |
| Tananyag | balra ragadós kép a nyitott témakörrel, jobbra lenyíló témakörök a leckékkel |
| Gyakorlás | világosszürke: „Mennyi időd van gyakorolni?” → világos: három képes csempe és sorok |
| Haladás | világos: „12 lecke kész a 47-ből”, leckénként egy szakaszból álló csíkok → világosszürke: „Ezt érdemes átnézni” → világos: a többi |
| Lecke | balra a részek számozott listája, jobbra a rész: nyitó sáv (sorszám, cím, vezető kérdés, kép), kiemelt mondat, anyag; mellette keskeny oszlop azzal, amit fejből kell tudni |
| Műelemzés | mint a lecke, kép nélküli fejjel |
| Témakör | fej (`he`): balra a cím világos alapon, jobbra a kép; alatta világos listák |
| Érettségi feladatok, próbák, szóbeli tételek | kettéosztva (`ls`): keskeny világosszürke rész balra (cím, mi ez, fő gomb), világos lista jobbra |
| Egy érettségi feladat | kettéosztva (`ts`): széles világosszürke rész a feladatlappal, világos rész a megoldással |
| Kézikönyv, keresés, beállítások, terv, vizsga, idővonal, kvíz, futó próba | világos olvasóoldal |

## Tokenek

Egy helyen élnek: `shared/ers-core.css`. Az alkalmazások nem definiálnak saját színt, betűméretet vagy árnyékot. A régi tokennevek (`--card`, `--accent`, `--muted` …) ezekre mutatnak, és a `.eg-dk`, `.eg-lt` sávokban újra kiértékelődnek; új kódban a lenti neveket írd.

### Színek

| Token | Szerep | Világos | Sötét |
|---|---|---|---|
| `--bg` | a lap | `#ffffff` | `#000000` |
| `--raised` | panel, vers, ábra | `#f3f3f1` | `#141414` |
| `--fill`, `--fill-2` | kitöltés, ráhúzás | `#eaeae7`, `#dcdcd8` | `#1f1f1f`, `#303030` |
| `--ink`, `--ink-2`, `--ink-3` | szöveg, másodlagos, halvány | `#101010`, `#3a3a38`, `#5a5a56` | `#f1f1ef`, `#dcdcd8`, `#b4b4af` |
| `--line`, `--line-2` | elválasztó, gomb- és mezőkeret | 15 %, 48 % fekete | 20 %, 49 % fehér |
| `--acc` | link, kijelölés, fókusz | `#101010` | `#ffffff` |
| `--done`, `--now`, `--rest` | kész, itt tartasz, hátravan | `#101010`, `#e0a800`, halvány | `#ffffff`, `#e9c84a`, halvány |
| `--hilite`, `--hilite-ink` | szövegkiemelő | `#ffe48f`, `#101010` | `#5b4a10`, `#ffffff` |
| `--ok`, `--bad`, `--warn` (`-soft`) | visszajelzés, mindig szóval vagy ikonnal együtt | | |

Tárgyankénti szín nincs: a tárgyat a képe különbözteti meg. A fő gomb világos részen tintaszínű, sötét részen fehér. Színátmenet csak képen van, a felirat olvashatóságáért.

### Betűk

- **Barlow** 400, 500, 600 mindennek (cím 500), **KaTeX** a képleteknek. Az oldallal együtt töltődik (`assets/fonts/`, SIL OFL 1.1).
- **Méretek:** `--t-s` 15, `--t-b` 18, `--t-m` 24, 28 (telefonos jelenetcím), `--t-l` 32, `--t-xl` 36–52 px, `--t-xxl` 46–108 px (csak a kezdőoldal tárgynevei; az ablak szélességét és magasságát is követi). A `check-shared` teszt ellenőrzi.
- Nagybetűs, ritkított címke és szemöldökcím nincs. Mondatkezdő nagybetű a címekben is.
- Szövegsor legfeljebb 44em. Címeken `text-wrap: balance`.
- **Magyar tipográfia:** „…” és »…«, gondolatjel, tizedesvessző, nem törő szóköz a szám és a mértékegység között, tegezés.
- Az adatokat vessző választja el („1492–1815, 7 lecke, 40 érettségi feladat”), nem középpont. A képletek szorzójele természetesen marad.

### Tér, sarok, mozgás

- Legnagyobb szélesség 1304 px; oldalmargó `--g` (18 px telefonon). Sávok belső tere 68 px, telefonon 34 px.
- Minden sarok szögletes. Árnyék csak a felugró elemeken.
- A listákat hajszálvonal (`--line`) tagolja; kártyarács nincs.
- Mozgás: `cubic-bezier(.2,.7,.2,1)`, 150 ms; csempe ráhúzásakor a kép 2,5 %-ot nő. Görgetésre előtűnő elem és oldalváltó animáció nincs. `prefers-reduced-motion` alatt semmi nem mozog.

## Keret

- **Fejléc:** mindig fekete, 64 px (telefonon 56); képes fej fölött átlátszó, görgetéskor kap hátteret. Szóvédjegy, tárgyváltó, a négy fő menüpont (Ma, Tananyag, Gyakorlás, Haladás), keresés, beállítások. Telefonon a négy menüpont az alsó sávban van, ikon nélkül, félkövér (600) szöveggel, az aktuális fehér, fölötte sárga vonallal; összesen legfeljebb 8 navigációs vezérlő.
- A tárgyváltó ugyanarra az oldalra visz a másik tárgyban, ha van megfelelője.
- **Lábléc:** a képek forrása, a feladatlapok forrása, hol van a haladás.

## Lecke

**Részek, mindig ebben a sorrendben:** Áttekintés, 2–7 téma, (matekban) Így oldd meg, Gyakorlás, Érettségi. A témák a lecke saját anyagából jönnek, a követelmény pontjai szerint:

| Tárgy | A felosztás helye |
|---|---|
| Magyar | `data/fejezetek.json` |
| Töri | `../tori-erettsegi/src/data/fejezetek.json` |
| Matek | `matek/src/parts/62b-temak.js` |

Ezek a fájlok csak sorszámokkal mutatnak a lecke meglévő adataira, így a tartalom egy helyen marad, és a mentett haladás kulcsai nem változnak. A `check-chapters` teszt ellenőrzi, hogy minden elem pontosan egy témában van, minden követelmény szerepel, és minden témának van szabályos vázlata.

- **Elrendezés:** minden részben ugyanaz a két oszlop: balra a blokk címe, jobbra a tartalma, a blokkok közt nagy térköz és egy hajszálvonal. Telefonon a cím a tartalom fölé kerül. Egy blokk egy dologról szól.
- **Áttekintés:** a lényeg egy mondatban, címke nélkül → „Ezt tanulod meg”: képes csempék, ha minden témának saját képe van, különben egyszerű lista (bal oldalt a téma, mellette a kérdése), nem üres kártyák → a korszak vagy a művek egy vonalon. Összecsukva: a lecke néhány mondatban, a kötelező nevek és adatok vagy a szerzők, a követelmények listája. A végén, hogy hogyan kérdezik.
- **Töri és magyar téma:** képes nyitó a témát összefogó kérdéssel → a legfontosabb mondat, címke nélkül → **a téma vázlata** → ami mást mond, mint a vázlat: ábra, térkép, táblázat, „Így döntesz”, művek → „Itt szoktak elcsúszni” (hiba és helyes párban) → „Ezt fejből tudd” sáv → „Megy már?” → a legvégén egyetlen összecsukott **„Részletesen”** sor, benne a teljes magyarázat. Nincs „Röviden” blokk. Elöl a vázlat pontjai és a rövid kifejtésük áll, hosszú folyó szöveg nem. Egyszerre egy kérdés látszik, a többi az „Előző” és a „Következő kérdés” gombbal jön.
- **Vázlat** (`va` a töri, `vz` a magyar `fejezetek.json`-jában): a téma formája az anyagtól függ, ezért nem egyforma minden oldal. Egy pont legfeljebb 24 szó, a kiemelés `==…==`. Alatta a kifejtése (`d`): minden ponthoz egy-két mondat (legfeljebb 48 szó), összevetésnél és ábránál 1–4 rövid bekezdés. Ez mondja el, mi történt pontosan, és miért fontos; a pontot nem ismétli.
  - `s`, történet: állomások egy vonalon, köztük a kötőszó („de”, „ezért”, „végül”). Az ok és a következmény így a történet része, nem külön „Ok” és „Következmény” címke.
  - `o` + `r`, két oldal szempontonként egymás mellett.
  - `p`, két–négy rész egymás mellett.
  - `e`, kidolgozott példa: a szó vagy mondat részei nagy betűvel, alattuk a szerepük, majd egy mondat tanulság (nyelvtan).
  - `a: 1`, maga az ábra a vázlat (töri).
- **Témanyitó képe:** gépen a jobb oldalon, 3:2 arányban, így a kép szinte teljesen látszik (álló kép keskenyebb), a bal szélén rövid átmenettel; telefonon teljes szélességben a cím fölött. Csíkra vágott kép nincs. Matekban a nyitó a régi.
- **Nyelvtan:** a vázlat alatt elöl állnak „A szabályok” is, mert a kidolgozott példa magában kevés.
- **Mű:** balra a cím, az év és a műfaj, jobbra egy mondat arról, hogy miről szól, alatta két–négy mondat arról, mit jelent (`interp`, verseknél az elemzés értelmezése), és a kulcsszavak. A felépítés a téma első művénél (vagy ha legfeljebb két mű van, mindkettőnél) nyitva, a többinél és a hosszabb elemzés a „Bővebben a műről” alatt.
- **Matek:** a matek leckék felépítése más (lásd lent), azt a töri és a magyar nem másolja.
- **Hosszú bekezdés:** 46 szónál hosszabb szöveget az `ERS.film.air` mondatvégen rövidebb gondolatokra tör. A szöveg betűre ugyanaz marad. A mintadolgozatok bekezdéseihez nem nyúl, mert azok a felépítést is tanítják.
- **Matek téma:** egy fogalom egy egység: cím, meghatározás, mellette (telefonon alatta) egy kis ábra, alatta külön panelben a példa. A bővebb magyarázat összecsukva nyitható. A mozgatható ábra, a kidolgozott példák, a gyakori hibák és a feladat külön, nagy címmel és nagy térközzel induló részek. Az Áttekintésben képes csempék mutatják, mit tanulsz meg.
- **Kis ábrák** (`matek/src/parts/58b–58f-kisabrak*.js`, kulcs: `lecke:fogalom sorszáma`): csak ott van, ahol a rajz többet mond a szövegnél. Egy ábra egy gondolat. Alapvonal szövegszínnel, a lényeg sárgával, a második elem kékkel, segédvonal vékonyan vagy szaggatva. Vonal nem mehet át feliraton, és a felirat nem lóghat ki. Az aláírás egy-két rövid mondat, és mindegyiknek van szöveges leírása a képernyőolvasónak.
- **„Takard le, felmondom”:** az „Ezt fejből tudd” sáv gombja letakarja a válaszokat, és egyenként fedi fel őket.
- **„Ezt fejből tudd” sáv:** évszámok (nagy számmal), személyek, fogalmak, külön csoportban. A kulcselem mindig nyitva, a többi „Még N évszám, név vagy fogalom” alatt. Matekban ez a keskeny oszlop: a képletek.
- **Ami nem nyomható, nem néz ki gombnak:** a művek kulcsszavai és a motívumok folyó szövegben állnak. Teli gomb csak a következő lépés; a beállítások („Sötét”, „Egy oldalon”) keretes, halk gombok. A képek nem nagyítódnak az egér alatt.
- **Váltás:** asztalon bal oldali ragadós lista, telefonon görgethető fülsor; előző és következő, számláló („2 / 7”). **Egy oldalon:** az egész lecke egyben, a választás megmarad.
- **Kiemelések:** kulcsmondat sárga alap, évszám, név félkövér, fogalom aláhúzott. Külön ki-be kapcsolhatók.
- **Régi címek:** a korábbi fejezet- és szakasznevek (`lxAlias`, a töriben `LX_ALIAS`) a megfelelő új részre visznek. A régi Tananyag pipája minden témát késznek jelöl.
- A lecke végén egy fő gomb: „Kész, tovább: …”.

Az elemek az `ERS.film` függvényeiből épülnek, a stílusuk `.f-*` (`shared/ers-core.css`):

| Függvény | Mit ad |
|---|---|
| `sec` | egy rész: képes nyitó, fő hasáb, keskeny oszlop; `wide: 1` esetén kétoszlopos blokkok a teljes szélességben |
| `key`, `b`, `box` | a legfontosabb mondat, egy blokk címmel, doboz a keskeny oszlopban |
| `map`, `flow` | követelménytérkép, korszak egy vonalon |
| `table`, `dl`, `kv` | táblázat, név és magyarázat lista, „kulcs: szöveg” pontok táblázatba |
| `more`, `two`, `rec` | „Még N” lenyíló, két hasáb, felidézés |
| `tiles`, `memo` | „Ezt tanulod meg” csempék, „Ezt fejből tudd” sáv csoportokkal |
| `wrong`, `quiz` | hiba és helyes párban, léptethető kérdéssor |
| `plan`, `why`, `deep` | a téma vázlata, ok és következmény sorok a részletek között, az összecsukott „Részletesen” sor |
| `air` | a hosszú bekezdések tördelése |

## Közös oldalelemek

Az oldalak az `ERS.view` függvényeiből épülnek (`shared/ers-core.js`), a stílusuk `.eg-*`.

| Függvény | Mit ad |
|---|---|
| `hero`, `band`, `bt` | képes fej, világosszürke (`dk`) vagy fehér (`lt`) sáv, gomb |
| `tiles`, `rows`, `stats` | képes csempék (telefonon a négyes csoport keskeny sor), hajszálvonalas sorok, név–érték lista csíkkal |
| `topics` | ragadós kép és lenyíló témakörök |
| `time` | időválasztó a Gyakorlás tetején |
| `prog`, `segs` | leckénként egy szakaszból álló haladáscsík |
| `wrap` | egy kész oldal kettéosztása világosszürke és fehér részre (`ls`, `ts`, `he`) |
| `pic`, `credits` | kép két méretben, és a lap alján a képek forrása |

- **Lenyíló sor:** mindegyik végén ugyanaz a kis nyíl áll, nyitva megfordul. A választómezők nyila is egységes.
- **Szűrők, űrlapok:** doboz nélkül, közvetlenül a lap hátterén.
- **Halvány kiemelés:** nagyobb sárgás felület (a „Jegyezd meg” doboz) a `--hilite-soft` színt kapja, nem a kiemelő teli sárgáját.

## Képek

Minden leckének saját képe van, a fájl neve a lecke azonosítója (`shared/img/<lecke>-800.webp` és `-1600.webp`). A témakörök és a csempék ezek közül választanak egyet.

- Tartalom: a lecke szerzője, korszaka, helyszíne vagy tárgya. Elvontabb témánál (nyelvtan, matek) hangulatban illő festmény vagy épület. A kép legyen önmagában is szép: szobor hátulról, poros műszer, gyenge fotó nem kerül be. Generált kép és 3D-tárgy nincs.
- **Csempeképek:** az „Ezt tanulod meg” minden csempéjén kép van, minden magyar és töri leckében. A `shared/img/temak.json` témánként ad kulcsot (`null`: a lecke saját képe), leckén belül egy kép csak egyszer szerepel. Lehet más lecke képe, fogalomkép (`f-…`), hangulatkép (`t-…`) vagy csak ide készült kép (`k-…`, egy méret, 800×560). A kép a témára utaljon, elvont témánál hasonlattal (érvelés: sakk, kohézió: szövőszék). A csempe fekvő (kb. 2:1), telefonon közel négyzetes: az arc mindkettőben látszódjon. Matekban a téma kis ábrája áll a csempén; ha egyik fogalmának sincs, a téma kap egyet (`58g-kisabrak-temak.js`). A `check-chapters` mindezt ellenőrzi.
- Jog: csak közkincs vagy szabad licenc, a forrás a `shared/img/FORRASOK.md` táblában. Minden használt kép forrása kiíródik a lap alján, a licenc linkkel.
- Adat: `shared/img/kepek.json`, soronként forrásszöveg, a kivágás helye (`object-position`), és álló képnél `1`. A build megáll, ha egy leckének nincs képe.
- **Téma nyitó sávja (`.f-op`).** Minden rész egy alacsony, világosszürke sávval kezdődik (gépen 228 px), hogy a váltás feltűnjön, de a tananyag rögtön alatta látszódjon: nagy sorszám (ugyanaz, mint a részek listájában), cím, kérdés, jobbra 36% szélesen a kép. Magyar, töri: a téma csempéjének képe, alatta „A képen: …”; ha a kép a fogalomképek közt is szerepelne, a mondata ide kerül, és lent nem ismétlődik (4 képtől a lenti képsor egyben marad). Matek: a lecke képének részenként más részlete. A Gyakorlás és az Érettségi sávja kép nélküli. A „Tovább” gombon a következő téma képe áll. Váltáskor a kép fél másodperc alatt jobbról kinyílik (csökkentett mozgásnál nem).
- **Vissza a leckében.** Részenkénti nézetben minden rész külön előzménybejegyzés: a böngésző Vissza gombja az előző részre visz (a görgetési hellyel együtt), és a lap nem épül újra. A sárga kiemelés névelő nélkül kezdődik.
- **Fejlécek: nincs nagy fekete felület.** A lecke, a tárgy kezdőlapja és a témakör fejléce kettéosztott: balra a szöveg a lap színén, jobbra a kép, sötétítés nélkül. A lecke képe a szélesség 40%-a, álló képnél 22%-a, hogy az arc ne vágódjon le. Telefonon a kép felül van, alatta a szöveg. A témák címe fölött nincs kép. Fekete csak a legfelső menüsor, és a portál nagybetűs sora.
- A nagyobb méret csak igény szerint töltődik; internet nélkül a kisebb jelenik meg.
- Ahol szöveg kerül képre (portál), a sötétítés a legvilágosabb képen is ≥ 4,5:1 kontrasztot ad a címnek, a leírásnak és a menünek. Az axe kép fölött nem mér, ezt külön kell ellenőrizni.
- Új képnél nézd meg a feliratot és a kivágást 390 és 1280 px-en is.

### Fogalomképek és ábrák a töriben

Ahol egy fogalmat látni kell (oszlop, boltív, amfiteátrum, céh, lövészárok, légihíd), a téma vázlata alatt „Képekben” rész áll. Adat: a töri repó `src/data/fogalomkepek.json` fájlja; `t`: témánként `[kulcs, név, mondat, feliratok]`, `ab`: az ábrák formája és képei. A képfájl `f-…-800.webp`, a forrása a `FORRASOK.md` külön táblájában.

- Csak valódi kép: fotó, festmény, metszet, plakát. Rajzolt pótlék nincs. A mondat azt mondja, mit nézz rajta, és honnan való.
- A felirat a képen (`[x%, y%, szöveg, 'b']`) csak épületrésznél vagy részletnél kell, képenként legfeljebb négy.
- **Az ábra a tartalomhoz igazodik, nincs közös sablon:** portrék egymás mellett (`tabla`), széles kép a főszereplővel (`fej`), kép és mellette a lista (`kep`, `mellett`), sötétített fotó előtt a hatalom lánca (`hatter`), képkártyák (`kartya`), két fél alkuja (`csere`), ülésrend (`patko`, `tanacs`), határvonal (`vam`), egymásba foglalt területek (`beagy`), lépcső (`lepcso`), idővonal (`vonal`), szintek (`piramis`), oszlopok (`sor`), tükör (`tukor`).
- **Nincs nyíl, keretes doboz és színes oldalsáv.** A kapcsolatot a szereplő saját mondata mondja ki, sárga szöveggel: „Király: kinevezi a miniszterelnököt”. A tagolás hajszálvonal, méret és hely.
- Ugyanaz a kép egy témán belül kétszer nem látszik.

## Térképek

A töri 17 saját térképe ugyanabban a fekete, letisztult világban van, mint az oldal. A rajz a töri repó `src/maps/` mappájában van, a színek a `src/styles.css` `--map-*` változóiban, külön a világos és a sötét témához.

- Lapos, tompa kitöltések, köztük vékony rés; keret, árnyék és textúra nincs. A tenger a legmélyebb, a semleges szárazföld eggyel világosabb.
- **Sárga csak a kulcselem:** az új határ, a frontvonal, a vasfüggöny. Minden más vonal fehér vagy tompa.
- Feliratok Barlow betűvel, normál nagybetűzéssel, a térképpel azonos színű szegéllyel. Telefonon az apró feliratok helyett fehér számok, a nevük a térkép alatt.
- A jelmagyarázat doboz nélkül, szögletes színmintákkal a térkép alatt áll. Telefonon a térkép a képernyő teljes szélességét kitölti.
- A térképlistán a kis képeken csak a rajz és az útvonalak látszanak, felirat és apró jel nem.

## Ikon

Az `É` három fehér sávja a három tantárgy, az ékezete a sárga kiemelővonás (`assets/icons/icon.svg`, a PNG-k ebből készülnek). Ugyanez a rajz van beágyazva lapikonként a három tárgy oldalába; ha változik, mindenhol cseréld.

## Szabályok

- Kontraszt ≥ 4,5:1 (szöveg), ≥ 3:1 (vonal, ikon); érintési célpont ≥ 44 px; látható fókusz; nincs vízszintes görgetés (a lecke fülsora és a széles táblázat kivétel). Az axe 0 hibát jelez 390 px sötétben és 1280 px világosban.
- A tárgyak Ma oldala telefonon legfeljebb 2,5 képernyő.
- Egy leckében minden tény egyszer szerepel. Kötelező anyag nem kerülhet csak lenyíló részbe.
- Nincs emoji, dekoratív ikon, ragyogás, jelvény, nyíl a gombon.
- A szöveg rövid, konkrét, tegező; a számok mellé kerül, mihez képest értendők.
- Sajátunkat nem nevezzük „hivatalosnak”; a szó csak az Oktatási Hivatal anyagaira áll.
