# Emelt szintű matematika – a közös oldal matek része

Egyetlen kész HTML-oldal (`index.html`) a hozzá tartozó képekkel és PDF-ekkel (`assets/erettsegi/img`, `assets/erettsegi/pdf`). Külön build nem kell hozzá; a `scripts/build-combined.mjs` másolja a közös oldal `matek/` mappájába.

## Tartalom

- 52 lecke öt témakörben, az Oktatási Hivatal 2024-től érvényes emelt szintű matematika-követelményei szerint. A lecke felépítése ugyanaz, mint a töri és az irodalom leckéké (lásd lent: *A lecke felépítése*).
- Saját gyakorlófeladatok, gyakorlómenetek, ismétlőkártyák (Leitner-rendszer), képlettár, tanulási terv a vizsga napjáig.
- A 2024–2026-os hat hivatalos emelt szintű feladatsor (2024 május és október, 2025 május és október, 2026 május és október). Feladatonként az eredeti feladatlap képe, kidolgozott megoldás, valamint a feladatlap és a javítási-értékelési útmutató PDF-je oldalra mutató hivatkozással.
- A vizsga felépítése, szóbeli tételvázlatok, a követelmények lefedettsége és a források.

## Adatok és tárolás

- Az adatok `window.*` globálisokban vannak a lap `<script>` blokkjaiban: `TOPICS`, `REQS`, `LESSONS`, `ENRICH`, `FIX`, `EXAMS`, `EXAM_SOL`, `EXAM_PAGES`, `VISUALS` és mások. A képletszedést a beágyazott KaTeX végzi (`window.MathRender`). A betű (Geist, SIL OFL 1.1; latin és latin-ext részhalmaz) a lapba van ágyazva, így hálózat nélkül is működik.
- A haladás a böngészőben tárolódik, `emm.` előtaggal: `status`, `steps`, `laststep`, `prob`, `cards`, `run`, `lastlesson`, `ftab`, `plan`, `xprob`, `ch` (leckénként az elolvasott fejezetek), `quick` (a felidéző kérdésekre adott „tudtam/nem tudtam”), `hl` (kikapcsolt kiemelési kategóriák), `theme`. A közös kezdőoldal az `emm.status`, `emm.steps` és `emm.lastlesson` kulcsokból számolja a matek haladását. Egy lecke akkor kész, ha mind a 7 lépés megvan, vagy az állapota „Gyakorlom” vagy „Tudom”.

## A lecke felépítése

A lecke egyetlen oldal, mint a töri és az irodalom oldalon (közös LX-leckerendszer). Bal oldalon (telefonon a lap tetején, lenyitható sávban) a fejezettérkép; a fejezetek három szakaszba tartoznak:

1. **Megértés:** Bevezetés, Fogalmak, Képletek és tételek, Szemléltetés.
2. **Alkalmazás:** Mikor melyik módszer?, Módszer lépésről lépésre, Kidolgozott példák, Gyakori hibák.
3. **Ismétlés:** Összefoglalás, Felidézés (kérdések fordítható válasszal és képletkártyák), Önellenőrzés (saját feladatok szintenként, hivatalos érettségi feladatok).

A fej alatt egy mondatban a lecke lényege áll, a legfontosabb rész kiemelve (`window.LENYEG`, 52 mondat). A Bevezetés az „Először egyszerűen” magyarázattal kezd, utána jön az „Ezt kell tudni” rész: kulcsképletek, „mikor melyiket?” és a fő fogalmak. Ezután következik, hogyan kérdezik az érettségin (hány feladatsorban volt), mit fogsz megtanulni, az előfeltételek és a hivatalos követelmény.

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
- **Felület:** Geist betű, fekete szöveg, kis nagybetűs gombok, a közös színpaletta jelentésekkel:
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
