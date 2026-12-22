# Emelt szintű matematika – a közös oldal matek része

A forrás a `src/` mappában van, a kész oldalt a `scripts/build-matek.mjs` állítja elő a `build/matek/` mappába (a képek és PDF-ek: `assets/erettsegi/img`, `assets/erettsegi/pdf`). A `scripts/build-combined.mjs` innen másolja a közös oldal `matek/` mappájába.

## Forrás és build

- `src/shell.html`: a lap váza; a `<!--@part NN-név-->` helyőrzők helyére kerülnek a részek.
- `src/parts.json`: a részek sorrendje (`file`), a blokk fajtája (`tag`: `script` vagy `style`) és a csoport (`group`): `boot`, `css`, `katex-css`, `katex-js`, `data`, `exams`, `app`.
- `src/parts/*.js|css`: a részek. A fontosabbak: `07–40` adatok (leckék, bővítések, javítások), `41–55` hivatalos feladatsorok és megoldások, `58-visuals.js` (interaktív ábrák), `59-frame.js` (közös keret), `60-mtables.js`, `61-concept-plus.js`, `62-lenyeg.js`, `63-app.js` (az alkalmazás).
- `node scripts/build-matek.mjs`: a `katex-css`, `katex-js`, `data`, `exams` és `app` csoport külön, tartalomhash-es fájlba kerül (`build/matek/js/<csoport>.<hash>.js|css`, `<script defer>`), így a böngésző és a service worker külön gyorsítótárazza, és új kiadásnál csak a megváltozott fájl töltődik le újra. A sorrend a lapon megmarad (a `defer` szkriptek a dokumentum sorrendjében futnak).
- `node scripts/build-matek.mjs --inline`: minden a lapba ágyazva, egyetlen fájl (internet nélkül, fájlként is megnyitható).

A korábbi, a scratchpadon kívül tartott patch-szkriptek (`matek_lx.py`, `lenyeg.js`, `fogalom_plus.js`, `tablak.js`, `viz_plus.js`) eredménye már benne van a `src/parts/` fájlokban; ezeket közvetlenül kell szerkeszteni.

## Tartalom

- 52 lecke öt témakörben, az Oktatási Hivatal 2024-től érvényes emelt szintű matematika-követelményei szerint. A lecke felépítése ugyanaz, mint a töri és az irodalom leckéké (lásd lent: *A lecke felépítése*).
- Saját gyakorlófeladatok, gyakorlómenetek, képlettár, tanulási terv a vizsga napjáig. Az Ismétlés a közös oldalon témakörönként hivatalos feladatokat gyűjt PDF-be; a régi `#/ismetles` cím erre mutató átirányító oldal.
- A 2024–2026-os hat hivatalos emelt szintű feladatsor (2024 május és október, 2025 május és október, 2026 május és október). Feladatonként az eredeti feladatlap képe, kidolgozott megoldás, valamint a feladatlap és a javítási-értékelési útmutató PDF-je oldalra mutató hivatkozással.
- Próbaérettségi (`#/proba`): egy teljes hivatalos feladatsor 240 perc alatt, órával; a II. rész kihagyott feladatának megjelölése, majd önjavítás részfeladatonként a hivatalos részpontokkal, eredmény részenként és témakörönként (lásd a fő `README.md`-ben).
- A vizsga felépítése, szóbeli tételvázlatok, a követelmények lefedettsége és a források.

## Adatok és tárolás

- Az adatok `window.*` globálisokban vannak a lap `<script>` blokkjaiban: `TOPICS`, `REQS`, `LESSONS`, `ENRICH`, `FIX`, `EXAMS`, `EXAM_SOL`, `EXAM_PAGES`, `VISUALS` és mások. A képletszedést a beágyazott KaTeX végzi (`window.MathRender`). A betű (Geist, SIL OFL 1.1; latin és latin-ext részhalmaz) a lapba van ágyazva (`src/parts/01-fonts-geist.css`).
- A haladás a böngészőben tárolódik, `emm.` előtaggal: `status`, `steps`, `laststep`, `prob`, `cards` (a régi kártyás ismétlés adata: már nem használt, megőrzött), `run`, `lastlesson`, `ftab`, `plan`, `xprob`, `proba` (próbaérettségi, lásd `SCHEMA.md`), `ch` (leckénként az elolvasott fejezetek), `quick` (a felidéző kérdésekre adott „tudtam/nem tudtam”), `hl` (kikapcsolt kiemelési kategóriák), `theme`. A közös kezdőoldal az `emm.status`, `emm.steps` és `emm.lastlesson` kulcsokból számolja a matek haladását. Egy lecke akkor kész, ha mind a 7 lépés megvan, vagy az állapota „Gyakorlom” vagy „Tudom”.

## A lecke felépítése

A lecke egyetlen oldal, mint a töri és az irodalom oldalon (közös LX-leckerendszer). Bal oldalon (telefonon a lap tetején, lenyitható sávban) a fejezettérkép; a fejezetek három szakaszba tartoznak:

1. **Megértés:** Bevezetés, Fogalmak és képletek, Áttekintő táblázat (ahol van), Szemléltetés.
2. **Alkalmazás:** Mikor melyik módszer?, Módszer lépésről lépésre, Kidolgozott példák, Gyakori hibák.
3. **Ismétlés:** Összefoglalás, Felidézés (kérdések fordítható válasszal és képletkártyák), Önellenőrzés (saját feladatok szintenként, hivatalos érettségi feladatok).

A fej alatt egy mondatban a lecke lényege áll, a legfontosabb rész kiemelve (`window.LENYEG`, 52 mondat). A Bevezetés az „Először egyszerűen” magyarázattal kezd, utána jön az „Ezt kell tudni” rész: kulcsképletek, „mikor melyiket?” és a fő fogalmak. Ezután következik, hogyan kérdezik az érettségin (hány feladatsorban volt), mit fogsz megtanulni, az előfeltételek és a hivatalos követelmény.

**Fogalmak és képletek:** egy fejezet, amelyben minden fogalom alatt ott vannak a hozzá tartozó kártyaképletek és tételek. A képletek tehát nem egy külön fejezetben ismétlődnek. A fogalmak többségénél (308 fogalomnál a 313-ból) a definíció alatt egy kiemelt doboz magyarázza tovább. A doboz részei:

- *Érthetőbben:* a definíció hétköznapi nyelven;
- *Példa:* egy kidolgozott eset;
- *Jó tudni:* következmények és tipikus csapdák, például hogy szigorúan növekvő sorozatnál az első tag alsó korlát, csökkenőnél felső korlát;
- *Részletesen:* ahol kell, hivatkozás arra a leckére, amely a témát bővebben tárgyalja.

Azok a kártyák, amelyek egyik fogalomhoz sem tartoznak, a fejezet végére, a „További képletek és tételek” részbe kerülnek. A jelöléstáblázat és az összefoglalás kihagyja azokat a képleteket, amelyek a fejezetben már szerepeltek.

- Az adatok a `window.CONCEPT_PLUS` objektumban vannak (leckénként, a fogalom pontos nevével).
- A `window.CARD_HOME` objektum a kártyák elhelyezését bírálja felül, ahol az automatikus párosítás (azonos képlet, azonos név, közös szavak) nem jó. A kulcsa `lecke:kártyaindex`, az értéke a fogalom indexe; a `-1` a „További képletek” részt jelenti, a `-2` pedig azt, hogy a kártya kimarad, mert egy másik kártya ugyanezt mondja.

Az elv: egy képlet egy leckén belül csak egyszer jelenjen meg. Kivétel, ha a megismétlés a megértéshez kell, például egy kidolgozott példa lépéseiben.

**Áttekintő táblázat:** 18 leckében egy-két egyszerű táblázat foglalja össze, amit egymás mellett érdemes látni. Például a kombinatorikában: melyik esetben számít a sorrend, lehet-e ismétlés, és milyen kulcsszavak utalnak erre a feladat szövegében. A többi téma: valószínűség (mikor adunk össze, mikor szorzunk), nevezetes eloszlások, számtani és mértani sorozat, függvénytranszformációk, alapfüggvények, nevezetes szögek és előjelek, statisztikai mutatók, diszkrimináns és megoldási módok, a relációjel megfordulása, a háromszög nevezetes pontjai, a szinusz- vagy a koszinusztétel választása, egyenesek helyzete, a derivált jelentése, számhalmazok zártsága, bizonyítási módok, gráfok, oszthatóság. Az adatok a `window.MTABLES` objektumban vannak. A cellákban a `+` „igen”, a `-` „nem” jelölést ad, utána magyarázat is állhat. A `sign` beállítású táblázat előjeleket (+/−), a `mark` beállítású „marad / megfordul” jelölést mutat. Telefonon a széles táblázat vízszintesen görgethető, az első oszlop helyben marad. A táblázatokban a képletek a gyors összevetés kedvéért szerepelnek; ez a „képlet csak egyszer” elv tudatos kivétele.

**Szemléltetés:** interaktív ábrák csúszkákkal és választókkal; egy leckében több is lehet (*Szemléltetés 1/3* és így tovább). Négy újabb ábra kifejezetten egy-egy nehezebb fogalmat szemléltet:

- *Monotonitás és korlátosság* (Sorozatok): öt sorozat a korlátaival. A teli vonal jelzi azt a korlátot, amelyet a sorozat el is ér, a szaggatott azt, amelyet nem. Az ábrán látszik, hogy monoton sorozatnál az első tag mindig az egyik korlát.
- *Konvexitás húrral* (Függvények jellemzése): két pont között a húr a grafikon fölött vagy alatt halad, vagy metszi azt (inflexió).
- *Szórás* (Statisztikai mutatók): három adatsor ugyanazzal az átlaggal és terjedelemmel, de más szórással. Látszanak az eltérések, és az átlag ± szórás sáv.
- *Feltételes valószínűség területtel* (Valószínűség): területmodell a szorzási szabályhoz, a teljes valószínűséghez és a Bayes-tételhez.

**Kiemelések:** ugyanaz a rendszer, mint a másik két tantárgynál; kategóriánként ki-be kapcsolható, az „Átfutás” a többi szöveget elhalványítja.

- *Képletek* (narancs): a lecke kártyaképletei, első előfordulásukkor.
- *Tételek, szabályok* (kék): nevezetes tételek és elvek.
- *Fogalmak* (lila): a lecke fogalmai.
- *Kulcsgondolatok* (sárga aláhúzás): a szövegben félkövérrel szedett részek.

**Haladás:** egy fejezet akkor kész, ha végigolvastad. Ha egy lépés (pl. „fogalmak”) minden fejezete kész, a régi 7 lépéses `emm.steps` is frissül, így a kezdőoldal, a Haladás oldal és a közös kezdőoldal ugyanúgy számol. A régi lépés-linkek (`#/lecke/<id>/<lépés>`) az adott lépés első fejezetéhez görgetnek. A lecke végén a „Lecke kész” gomb minden lépést teljesítettnek jelöl.

A rendszer stílusai a töri `src/styles.css` közös LX- és kiemelő szabályaiból származnak, a matek tokenjeire állítva. A lapban a „Lecke: egy oldal, három szakasz, kiemelések” megjegyzéssel kezdődő `<style>` blokkban vannak.

## Kapcsolat a közös oldallal

A lap a tantárgyi prototípusból készült. A tartalma és a működése változatlan, a kinézete viszont ugyanaz, mint a magyar és a töri oldalé:

- **Fejléc:** sötét kapszula logóval, „Matek” felirattal, fő menüponttal (Kezdőlap, Tananyag, Gyakorlás, Feladatok, Képlettár), keresővel, témaváltóval és menügombbal. Az aktív menüpontot narancs pötty jelzi.
- **Navigáció:** teljes képernyős menü három csoporttal (Tanulás, Saját, Vizsga) és a többi tantárgy linkjével. Telefonon alsó gyorssáv is van.
- **Felület:** Barlow betű (a címek Jost), fekete szöveg, kis nagybetűs gombok, a közös színpaletta jelentésekkel:
  - krém: „ezt tudnod kell” és haladás;
  - homok: tanulási célok, megjegyzések;
  - égszínkék: magyarázat, tipp;
  - lila: önellenőrzés;
  - rózsa: tipikus hibák;
  - acél: előfeltételek.
- **Tantárgyszín:** a matek saját színe az ibolya (`--subj`). Ez adja a háttér derengését és az ábrák (`.viz`, `.xf`, `.ex-svg`) kiemelőszínét. A gombok és a linkek, mint a másik két tantárgynál, feketék (sötét módban fehérek).
- **Kezdőlap:** a magyar főoldal felépítését követi:
  - bevezető tantárgyváltóval;
  - „Következő lecke” kártya;
  - Tanulási terv, Haladás és Tananyag szakasz;
  - Kézikönyv;
  - „A vizsga” sáv.
- **Sötét mód:** a közös `erettsegi:theme` beállítást követi; a váltó ezt is írja.

A közös réteg a lapban két helyen van: a „régi 600/700-as vastagságok helyett 500” megjegyzéssel kezdődő `<style>` blokkban és az `ERETTSEGI_SWITCH` függvényt tartalmazó `<script>` blokkban, amely a fejléc, a menü és az alsó sáv kódja. A tantárgyváltó és a lábléc tantárgylinkjei a `window.__SITE__.subjects` listából készülnek, ezt a build adja át. Önállóan megnyitva a lap a nyilvános közös oldalra mutat. A régi stílusszabályok a közös réteg alatt maradtak, a közös réteg ezeket írja felül.
