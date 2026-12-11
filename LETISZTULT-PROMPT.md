# Letisztult tananyag és bővebb matek Ismétlés – prompt

Ez a prompt a diák 2026. decemberi kérését foglalja össze egy végrehajtható feladatlistába. A kérés lényege: **a matek Ismétlés kapjon több hivatalos feladatot, és pontosabban kövesse a témaköröket; a töri lecke és a magyar műelemzés, nyelvtan és szövegalkotás rész legyen rövidebb, átláthatóbb, csak a lényeggel és több kiemeléssel.**

## Közös szabályok

- **Csak a lényeg.** Ami nem kell az érettségihez, és nem segíti a megértést, az kikerül az oldalról, vagy összecsukva, „Bővebben” alá kerül. Egy dolog egyszer szerepeljen egy oldalon.
- **Mi számít lényegnek:**
  - a hivatalos (2024-től érvényes) középszintű követelmény;
  - töriben a diák által feltöltött tanári anyag (a piros jelölésű PPT-tartalom);
  - a hivatalos érettségi feladatok.
- **Kiemelés.** A kulcsmondatok, évszámok, nevek és fogalmak a meglévő kiemelőrendszerrel (`==…==`, `**…**`, `hlx`) legyenek kiemelve. Kiemelés csak ott, ahol tényleg a lényeg van.
- **Szöveg.**
  - Saját megfogalmazás, rövid mondatok, tegező hangnem.
  - Nincs kitalált tény, és ami nem hivatalos, azt nem nevezzük hivatalosnak.
  - Rövidítéskor tartalmi hiba nem kerülhet be: évszám, név, definíció nem változik.
- **Adatmegőrzés.** A tárolt haladás (fejezetpipák, lecke kész, kártyaadatok, `triedTasks`) nem veszhet el. Ha egy fejezet megszűnik vagy összeolvad, a régi azonosítója a helyére mutasson.
- **Kinézet.** Az Anthropic `frontend-design` skillje szerint kell dolgozni:
  - egy markáns elem legyen, a többi visszafogott;
  - nincs sablonos kártyahalom, és nincs csupa nagybetűs címke mindenhol;
  - a szerkezeti elem (számozás, keret) csak akkor szerepel, ha információt hordoz;
  - a mobilnézet (390 px), a sötét mód és a billentyűzetfókusz működjön.
- **Ellenőrzés.**
  - Minden szakasz után build és a teljes tesztsor: magyar `check-*`, `smoke`, `a11y` (0 axe-hiba), töri `smoke.py` és `validate.py`.
  - Képernyőkép 390 és 1280 px-en.
  - Ahol a tesztek a régi szerkezetre épültek, ott a teszteket is frissíteni kell.

## 1. Matek: a feladatok témakörei (hiba)

**A hiba:** az Ismétlésben témakört választva idegen feladatok is jöttek. Az ok: egy feladat minden olyan témakörbe bekerült, amelyet bármelyik részének bármelyik címkéje érintett. Ha például egy valószínűségi feladat c) részében egy másodfokú egyenletet kell megoldani, a feladat az algebra témakörbe is bekerült.

**A javítás:**
- **Fő címke.** Minden feladatrész első címkéje a fő címke: ez mondja meg, miről szól a rész. A többi címke csak mellékes eszköz. A feladat témakörei és az Ismétlés leckeszűkítése csak a fő címkéket veszi figyelembe.
- **Címkeellenőrzés.**
  - Mind az 54 (2024–2026-os) feladat minden részének címkéit át kell nézni a feladat szövege alapján: jó-e a fő címke, és nincs-e felesleges mellékcímke.
  - Ahol kell, javítani kell (`matek/src/parts/42–47-exam-*.js`).
- **Teszt:** minden Ismétlés-feladat témaköre egyezzen valamelyik részének fő címkéjével. Egy témakör kiválasztásakor ne jöjjön olyan feladat, amelynek egyik része sem szól arról a témakörről.

## 2. Matek: több hivatalos feladat az Ismétlésben

**Mit kért a diák:** a studiumgenerale.hu feladatait is használjuk.

**Mi derült ki:** az oldalon nincs ingyenes online feladat. A „2012–20XX Emelt szint” kiadványuk fizetős, és az Oktatási Hivatal korábbi hivatalos érettségi feladatait gyűjti össze témakörök szerint. A kiadványt nem másoljuk.

**Helyette:** ugyanezeket a hivatalos feladatokat az Oktatási Hivatal eredeti PDF-jeiből vesszük. A forrás a Klett nyilvános tükre (rbkltt.hu), ahol az eredeti fájlnevű feladatlapok és útmutatók elérhetők.

**Teendők:**
- **Letöltés:** a 2015–2023-as emelt szintű matek feladatlapok (`e_mat_YYmaj|okt_fl.pdf`) és javítási útmutatók (`_ut.pdf`), minden elérhető május és október.
- **Feladatképek:**
  - feladatonként kép a feladatlapról, 200 dpi, a fej- és lábléc nélkül;
  - a pontozótábla maradjon rajta, a nagy üres részek tűnjenek el;
  - a meglévő képekkel azonos stílusban.
- **Besorolás és szűrés:**
  - minden feladatrész kapjon fő címkét (leckét) és legfeljebb két mellékcímkét, a feladat szövege alapján;
  - ami a 2024-es követelményben már nem szerepel, vagy egyik leckébe sem illik, az kimarad, és ezt dokumentáljuk.
- **Megjelenítés:**
  - az Ismétlés témakör- és leckeválasztója, a feladatlista és a PDF ezeket is használja;
  - a forrásjelölés: „2019. május (hivatalos feladatlap)”;
  - a link a feladatlap PDF-jének adott oldalára, a megoldás az útmutató oldalára mutasson;
  - ahol nincs útmutató, ott ezt jelezni kell.
- **Hely:** a régi feladatsorok a matek app érettségi oldalára nem kerülnek be (ott kidolgozott megoldás is van), csak az Ismétlésbe. Ezt jelezni kell.
- **Teszt:** minden új feladatnak legyen képe, PDF-oldala és fő címkéje, és a témakörszűrés rájuk is pontos legyen.

## 3. Töri: egybefüggőbb, rövidebb lecke

**A gond:**
- a Bevezetés ugyanazt mondja el, mint „A korszak részletesen”;
- az „Okok és következmények” kétszer jelenik meg (az áttekintő ábra és a részletes lánc ugyanazt sorolja);
- túl sok a fejezet és a szöveg.

**Új szerkezet (megértés):**
1. **A lényeg** – egyetlen nyitófejezet, a Bevezetés és a korszak-fejezet összevonásával:
   - egy rövid, kiemelt összefoglaló a jellemzésből;
   - „Ezt kell tudni” rész (évszámok, személyek, fogalmak) a követelmény szerint;
   - a tanári anyag (tipp) kiemelve;
   - a Sárgakönyv-részletek „Bővebben” alatt, összecsukva;
   - „Így kérdezik az érettségin” egy sorban.
2. **Okok és következmények** – egyszer, egyetlen ábrán: okok → esemény → következmények, teljes, rövid mondatokkal. A rövidített duplikátum megszűnik.
3. **Idővonal, Ábrákon, Térképen, Szereplők és fogalmak** – a meglévők, de a szereplők és a fogalmak egy fejezetben.

**Alkalmazás és ismétlés:** a meglévő fejezetek (Módszer, Kidolgozott példák, Gyakori hibák, Felidézés, Önellenőrzés), rövidebb bevezető szövegekkel.

**Haladás:** a régi fejezetazonosítók (`attekintes`, `korszak`, `szereplok`, `fogalmak`) az új fejezetre mutatnak, a pipák megmaradnak.

**Kinézet:**
- a töri lecke kapjon új, a korszakhoz illő, visszafogott arculatot a frontend-design skill szerint;
- kevesebb doboz, tisztább tipográfia, egy markáns elem: az ok–okozat ábra.

**Jobb ábrák:**
- a meglévő ábratípusok (szerkezet, piramis, folyamat, összevetés, adat) újrarajzolva: tisztább vonalak, olvashatóbb feliratok, sötét módban is jó kontraszt;
- az ok–okozat ábra legyen a lecke fő ábrája.

**Teszt:** minden leckében egyszer szerepeljen az „Okok és következmények”, és ne legyen külön Bevezetés és korszak-fejezet.

## 4. Magyar: műelemzés

**A gond:** a mű-oldalon túl sok a fejezet (legfeljebb 12), és ismétlődik a tartalom: az értelmezés, „A leckéből” és a követelmény-ellenőrzőlista ugyanazt hozza.

**Új szerkezet:**
1. **A lényeg:**
   - egy mondatban a mű lényege, kiemelve;
   - szerző, keletkezés, műfaj;
   - korstílus, téma és szerkezet.
2. **Elemzés:**
   - versnél beszédhelyzet, menet, forma és képek, tömören;
   - prózánál és drámánál értelmezés;
   - a lecke-jegyzet csak összecsukva, ha új információt hoz.
3. **Motívumok és kulcsrészletek** – egy fejezetben.
4. **Szereplők** – ahol van szereplőháló.
5. **Az érettségin:**
   - érettségi tipp;
   - a felvetett kérdések (legfeljebb 3);
   - a kapcsolódások (legfeljebb 4);
   - a memoriter;
   - fogalmazás erről a műről.

A színház a korban rész a lényegbe kerül. A követelmény-ellenőrzőlista megszűnik.

**Haladás:** a régi fejezethivatkozások (`data-scroll="wk-…"`) az új helyükre mutassanak.

## 5. Magyar: nyelvtan

**A gond:** a 13 nyelvi lecke (`ny-*`) magyarázata hosszú, egy-egy lecke kb. 35 ezer karakter.

**Teendők:**
- **Rövid magyarázat:**
  - minden leckéhez új, rövid magyarázat (`short`), alfejezetenként 2–4 rövid bekezdés vagy lista;
  - több `==kiemelés==` és **félkövér** kulcsfogalom;
  - az alfejezeteknek kb. a harmada maradjon.
- **A hosszú szöveg:** a régi hosszú magyarázat egy „Bővebben” blokkba kerül, összecsukva.
- **Fogalmak:** a fogalmak definíciója legyen egy mondat.
- **Tartalom:** a példák és az ellenőrző kérdések maradnak.

## 6. Magyar: szövegalkotás

**A gond:** a szövegalkotás rész túl sok szöveg, és nem épül a lényegre.

**Teendők:**
- **Típusútmutatók:** a 6 fogalmazástípus útmutatója legyen letisztult:
  - egy „Ezt kéri a feladat” sor;
  - egy 4–6 lépéses felépítés;
  - „Ezen veszítesz pontot” (legfeljebb 4);
  - a pontozás röviden;
  - kiemelésekkel.
- **Leckék:** a szövegalkotási leckék (`sz-*`) magyarázata ugyanúgy rövidüljön, mint a nyelvtan: rövid változat elöl, a hosszú „Bővebben” alatt.

## 7. Lezárás

- **Dokumentáció:** README és SCHEMA (új mezők: `short`, matek régi feladatsorok, fő címke).
- **Közzététel:**
  - commit és push mindkét repóban a `claude/erettsegi-platform-redesign-z36f4g` ágra;
  - gh-pages frissítése;
  - a közös oldal (artifact) újraközzététele.
