
/* Hivatalos követelmények – forrás: Oktatási Hivatal, MATEMATIKA részletes érettségi vizsgakövetelmény
   (közzététel: 2021. július 16., alkalmazás kezdete: 2022. január 1., a 2024. május-júniusi vizsgaidőszaktól érvényes).
   A követelmények szövegét a hivatalos dokumentumból vettük át, pontonként.
   level: "K" = középszintű követelmény (az emelt szintű vizsgának is része, ez az alapozás)
          "E" = kifejezetten emelt szintű többletkövetelmény */
window.CHECKED = "2026-10-16";

window.SOURCES = [
  {
    id: "oh-mat-2024",
    name: "Oktatási Hivatal – Matematika részletes érettségi vizsgakövetelmény (matematika_2024_e.pdf)",
    url: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/matematika_2024_e.pdf",
    note: "Közzététel: 2021. július 16. Alkalmazás kezdő dátuma: 2022. január 1. A 2024. május-júniusi vizsgaidőszaktól érvényes. 2026. október 16-án ez a hatályos dokumentum az OH vizsgakövetelmény-oldalán, a 2027. május-júniusi vizsgaidőszakra is ezt hivatkozzák. Ez a weboldal minden követelménypontja ebből származik.",
    checked: "2026-10-16",
    primary: true
  },
  {
    id: "oh-vizsgatargyak",
    name: "Oktatási Hivatal – Az érettségi vizsgatárgyak vizsgakövetelményei (2027. május-júniusi vizsgaidőszak)",
    url: "https://www.oktatas.hu/kozneveles/erettsegi/2027tavaszi_vizsgaidoszak/erettsegi_vizsgatargyak",
    note: "Megerősíti, hogy a matematikánál a matematika_2024_e.pdf az érvényes részletes követelmény. Idézi a 100/1997. Korm. rendelet 2. §-át és az Nkt. 6. § (1a) bekezdését, amely szerint a részletes vizsgakövetelményeket a Hivatal honlapján teszik közzé.",
    checked: "2026-10-16"
  },
  {
    id: "oh-szobeli-2026osz",
    name: "Oktatási Hivatal – Matematika emelt szintű szóbeli vizsga témakörei (tételek), 2026. október",
    url: "https://www.oktatas.hu/bin/content/dload/erettsegi/nyilvanos_anyagok_2026osz/1102_matem_emelt_szob_temakorok_2026okt.pdf",
    note: "A 2026. októberi vizsgaidőszak 25 emelt szintű szóbeli tételcíme. A 2027. májusi tételcímek ellenőrzéskor még nem jelentek meg (a Hivatal a vizsgaidőszak előtt legalább 60 nappal teszi közzé).",
    checked: "2026-10-16"
  },
  {
    id: "oh-minta",
    name: "Oktatási Hivatal – Mintafeladatok a 2024-től érvényes vizsgakövetelmények szerint (matematika emelt szint)",
    url: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/mintafeladatok_2024/mat_emelt_irasbeli_minta.pdf",
    note: "Hivatalos mintafeladatsor. Az oldal saját feladatai nem ebből másoltak; gyakorláshoz ajánljuk eredetiben.",
    checked: "2026-10-16"
  },
  {
    id: "oh-feladatsorok",
    name: "Oktatási Hivatal – Központi írásbeli feladatsorok, javítási-értékelési útmutatók",
    url: "https://www.oktatas.hu/kozneveles/erettsegi/feladatsorok",
    note: "A korábbi évek hivatalos emelt szintű feladatsorai javítókulccsal. A legjobb gyakorlóanyag a vizsga előtti hetekre. Az oldal „Érettségi feladatok” része a 2024. május – 2026. október közötti hat feladatsort tartalmazza témakörönként; a megoldások a javítási-értékelési útmutatók részpontjait követik, saját megfogalmazásban.",
    checked: "2026-10-16"
  },
  {
    id: "njt-40-2002",
    name: "40/2002. (V. 24.) OM rendelet az érettségi vizsga részletes követelményeiről (Nemzeti Jogszabálytár)",
    url: "https://njt.jog.gov.hu/jogszabaly/2002-40-20-45",
    note: "A feladatleírásban megadott kiindulópont. A Nemzeti Jogszabálytár utolsó időállapota: 2020. 02. 15. – 2020. 11. 29., azaz a rendelet ma már nem hatályos; a net.jogtar.hu link (docid=A0200040.OM) 2026. október 16-án 404-es hibát adott. A részletes követelményeket 2020 óta az Nkt. 6. § (1a) alapján az Oktatási Hivatal honlapján teszik közzé, ezért ott a mérvadó forrás.",
    checked: "2026-10-16",
    outdated: true
  }
];

window.EXAM = {
  written: {
    minutes: 240, points: 115,
    parts: [
      { name: "I. rész", points: 51, text: "4 feladat. Az emelt szintű követelmények alapján egyszerűbbnek számítanak, többnyire középszintű tudással is megoldhatók. Legalább három közülük több részkérdésből áll." },
      { name: "II. rész", points: 64, text: "5 darab 16 pontos feladat, ebből 4-et kell választanod és megoldanod; csak ez a 4 értékelhető. Legalább kettő gyakorlati helyzetből indul, ahol matematikai modellt kell alkotnod. A kimaradó feladat sorszámát a kijelölt négyzetbe kell beírnod, különben az utolsó feladat nem számít." }
    ],
    ratios: [
      ["Gondolkodási módszerek, halmazok, logika, kombinatorika, gráfok", 20],
      ["Számelmélet, algebra", 25],
      ["Függvények, az analízis elemei", 20],
      ["Geometria, koordinátageometria, trigonometria", 20],
      ["Valószínűség-számítás, statisztika", 15]
    ],
    tools: "Függvénytáblázat (akár többféle is), szöveges adatok tárolására és megjelenítésére nem alkalmas zsebszámológép, körző, vonalzó, szögmérő. Ezekről te gondoskodsz, és vizsga közben nem cserélhetitek őket.",
    textual: "A feladatok 30–40%-a szöveges, modellalkotást igénylő feladat."
  },
  oral: {
    minutes: 20, points: 35,
    text: "Központi tételsor alapján, legalább 20 tétellel. A tétel címében megadott témát szabad előadásban fejted ki. A feleletben kötelezően szerepel: egy általad választott definíció pontos kimondása; egy általad választott tétel pontos kimondása és bizonyítása; a kitűzött feladat megoldása; a téma alkalmazása (matematikán belül vagy kívül) vagy matematikatörténeti vonatkozása. Segédeszköz: a vizsgaszervező által adott képlettár, továbbá zsebszámológép, körző, vonalzó, szögmérő.",
    scoring: [
      ["Logikus felépítés, szerkesztettség, tartalmi gazdagság", 6],
      ["A felelet matematikai tartalmi helyessége", 4],
      ["A témához illő definíció helyes kimondása", 2],
      ["A témához illő tétel helyes kimondása", 2],
      ["A tétel helyes bizonyítása", 4],
      ["A kitűzött feladat helyes megoldása (csak segítséggel elkezdve legfeljebb 5)", 8],
      ["Alkalmazások vagy matematikatörténeti vonatkozás", 4],
      ["Matematikai nyelvhasználat", 2],
      ["Önálló, folyamatos előadásmód", 2],
      ["Kommunikáció (akkor is jár, ha nem volt szükség kérdésre)", 1]
    ],
    total: "Az írásbeli és a szóbeli pontszám együtt adja az eredményt (115 + 35 = 150 pont)."
  },
  // 2026. októberi emelt szintű szóbeli tételcímek (OH), a hozzájuk kapcsolódó leckékkel
  oralTopics: [
    ["Halmazok, halmazműveletek. Nevezetes ponthalmazok a síkban és a térben.", ["halmazok", "ponthalmazok"]],
    ["Racionális és irracionális számok. Műveletek a racionális és irracionális számok halmazán. Közönséges törtek és tizedes törtek. Halmazok számossága.", ["szamhalmazok", "szamossag"]],
    ["Oszthatóság, oszthatósági szabályok és tételek. Prímszámok. Számrendszerek.", ["oszthatosag", "szamrendszerek"]],
    ["A matematikai logika elemei. Logikai műveletek. Állítás és megfordítása, szükséges és elégséges feltételek, bemutatásuk tételek megfogalmazásában és bizonyításában.", ["logika", "bizonyitas"]],
    ["Hatványozás, a hatványfogalom kiterjesztése, a hatványozás azonosságai. Az n-edik gyök fogalma. A négyzetgyök azonosságai. Hatványfüggvények és a négyzetgyökfüggvény.", ["hatvany-gyok", "alapfuggvenyek"]],
    ["A logaritmus fogalma és azonosságai. Az exponenciális és a logaritmusfüggvény. Az inverzfüggvény.", ["logaritmus", "exp-log-egyenletek", "fuggveny-fogalom"]],
    ["Másodfokú egyenletek és egyenlőtlenségek. Másodfokúra visszavezethető egyenletek. Egyenletek ekvivalenciája, gyökvesztés, hamis gyök, ellenőrzés.", ["masodfoku", "egyenlet-alapok", "magasabb-gyokos"]],
    ["A leíró statisztika jellemzői, diagramok. Nevezetes középértékek.", ["stat-abrazolas", "stat-mutatok", "kozepertekek"]],
    ["Függvénytani alapismeretek, függvények tulajdonságai, határérték, folytonosság. Számsorozatok. A számtani sorozat, az első n tag összege.", ["fuggveny-fogalom", "fuggveny-jellemzes", "hatarertek", "sorozatok", "szamtani-mertani"]],
    ["Mértani sorozat, az első n tag összege, végtelen mértani sor. Kamatszámítás, gyűjtőjáradék, törlesztőrészlet. Exponenciális folyamatok a társadalomban és a természetben.", ["szamtani-mertani", "vegtelen-sor", "penzugy", "exp-log-egyenletek"]],
    ["A differenciálhányados fogalma, deriválási szabályok. A differenciálszámítás alkalmazásai (érintő, függvényvizsgálat, szélsőértékfeladatok).", ["derivalt", "fuggvenyvizsgalat"]],
    ["Derékszögű háromszögekre vonatkozó tételek. A hegyesszögek szögfüggvényei. Összefüggések a hegyesszögek szögfüggvényei között. A szögfüggvények általánosítása.", ["haromszogek", "szogfuggvenyek"]],
    ["Háromszögek nevezetes vonalai, pontjai és körei.", ["haromszogek"]],
    ["Összefüggések az általános háromszögek oldalai között, szögei között, oldalai és szögei között.", ["haromszogek", "sin-cos-tetel"]],
    ["Egybevágósági transzformációk, alakzatok egybevágósága. Szimmetria. Hasonlósági transzformációk. Hasonló síkidomok kerülete, területe, hasonló testek felszíne, térfogata. A hasonlóság alkalmazása síkgeometriai tételek bizonyításában.", ["egybevagosag", "hasonlosag"]],
    ["Konvex sokszögek tulajdonságai. Szabályos sokszögek. Gráfok.", ["negyszog-sokszog", "grafok"]],
    ["A kör és részei. Kerületi szög, középponti szög, látószög. Húrnégyszögek, érintőnégyszögek.", ["kor-geometria", "negyszog-sokszog"]],
    ["Vektorok, vektorműveletek. Vektorfelbontási tétel. Vektorok koordinátái. Skaláris szorzat.", ["vektorok"]],
    ["Szakaszok és egyenesek a koordinátasíkon. Párhuzamos és merőleges egyenesek. Elsőfokú egyenlőtlenségek, egyenletrendszerek grafikus megoldása.", ["koord-pont-egyenes", "linearis"]],
    ["A kör és a parabola elemi úton és a koordinátasíkon. Kör és egyenes, parabola és egyenes kölcsönös helyzete. Másodfokú egyenlőtlenségek grafikus megoldása.", ["koord-kor-parabola", "ponthalmazok", "egyenlotlensegek"]],
    ["Térelemek távolsága és szöge. Térbeli alakzatok. Felszín- és térfogatszámítás.", ["terelemek", "terfogat"]],
    ["Területszámítás elemi úton és az integrálszámítás felhasználásával.", ["terulet", "integral"]],
    ["Kombinációk. Binomiális tétel, a Pascal-háromszög. A valószínűség kiszámításának kombinatorikus modellje. A hipergeometrikus eloszlás.", ["kombinatorika", "binomialis-tetel", "valoszinuseg", "eloszlasok"]],
    ["Permutációk, variációk. A binomiális eloszlás. A valószínűség kiszámításának geometriai modellje.", ["kombinatorika", "eloszlasok", "valoszinuseg"]],
    ["Bizonyítási módszerek és bemutatásuk tételek bizonyításában.", ["bizonyitas"]]
  ]
};

window.COMPETENCES = [
  ["Gondolkodási módszerek, halmazok, logika, kombinatorika, gráfok", "Szövegben rejlő matematikai problémák észrevétele, modellalkotás, számolás és értelmezés; szabatos kijelentések és igazságértékük; a halmazfogalom alkalmazása; kombinatorikus gondolatmenetek; gráfok felhasználása. Emelt szinten: a halmazelmélet szerepe a matematika felépítésében."],
  ["Számelmélet, algebra", "Betűs kifejezések értelmezése és kezelése; egyenletek, egyenlőtlenségek és rendszereik felírása, megoldása (algebrai, grafikus, közelítő módszerek); eredmény becslése és ellenőrzése. Emelt szinten: összetettebb algebrai átalakítások."],
  ["Függvények, az analízis elemei", "Összefüggések függvényszerű megjelenítése, a függvény mint két halmaz közti hozzárendelés; a sorozat mint pozitív egészeken értelmezett függvény; számtani és mértani sorozat. Emelt szinten: az analízis alapelemei, függvényvizsgálat, szélsőérték, görbe alatti terület."],
  ["Geometria, koordinátageometria, trigonometria", "Tájékozódás síkban és térben, szimmetriák és arányok kihasználása, megfelelő ábra készítése, hossz-, terület-, felszín- és térfogatszámítás, mérési pontosság. Emelt szinten: a geometriai bizonyítások gondolatmenetének szabatos megfogalmazása."],
  ["Valószínűség-számítás, statisztika", "A statisztikai állítások természete, adatgyűjtés, szemléltetés, mutatók. Emelt szinten: véletlen jelenségek modellezése, számolás a valószínűségi modellben, a véletlen szerepe a mintavételben."]
];

window.TOPICS = [
  { id: "t1", num: "1", title: "Gondolkodási módszerek, halmazok, logika, kombinatorika, gráfok", short: "Halmazok, logika, kombinatorika, gráfok" },
  { id: "t2", num: "2", title: "Számelmélet, algebra", short: "Számelmélet, algebra" },
  { id: "t3", num: "3", title: "Függvények, az analízis elemei", short: "Függvények, analízis" },
  { id: "t4", num: "4", title: "Geometria, koordinátageometria, trigonometria", short: "Geometria" },
  { id: "t5", num: "5", title: "Valószínűség-számítás, statisztika", short: "Valószínűség, statisztika" }
];

/* [azonosító, alfejezet, alfejezet címe, szint, követelmény szövege] */
window.REQS = [
  // 1. Gondolkodási módszerek, halmazok, logika, kombinatorika, gráfok
  ["1.1-K1","1.1","Halmazok","K","Ismerje és használja a halmazok megadásának különböző módjait, a halmaz elemének fogalmát."],
  ["1.1-K2","1.1","Halmazok","K","Definiálja és alkalmazza gyakorlati és matematikai feladatokban a következő fogalmakat: halmazok egyenlősége, részhalmaz, üres halmaz, véges és végtelen halmaz, komplementer halmaz."],
  ["1.1.1-K1","1.1.1","Halmazműveletek","K","Ismerje és alkalmazza gyakorlati és matematikai feladatokban a következő műveleteket: unió, metszet, különbség."],
  ["1.1.1-K2","1.1.1","Halmazműveletek","K","Tudjon koordináta-rendszerben ábrázolni egyszerűbb ponthalmazokat."],
  ["1.1.1-E1","1.1.1","Halmazműveletek","E","Ismerje és alkalmazza a de Morgan azonosságokat."],
  ["1.1.2-K1","1.1.2","Számosság, részhalmazok","K","Tudja meghatározni véges halmazok elemeinek a számát."],
  ["1.1.2-K2","1.1.2","Számosság, részhalmazok","K","Tudja alkalmazni a logikai szita elvét két-három halmaz esetében."],
  ["1.1.2-E1","1.1.2","Számosság, részhalmazok","E","Ismerjen példát véges, megszámlálhatóan végtelen és nem megszámlálhatóan végtelen halmazra."],
  ["1.1.2-E2","1.1.2","Számosság, részhalmazok","E","Ismerje a megszámlálhatóan végtelen halmaz definícióját."],
  ["1.1.2-E3","1.1.2","Számosság, részhalmazok","E","Bizonyítsa egyszerűbb esetekben, hogy egy halmaz számossága megszámlálhatóan végtelen."],
  ["1.2-K1","1.2","Matematikai logika","K","Tudjon egyszerű matematikai szövegeket értelmezni."],
  ["1.2-K2","1.2","Matematikai logika","K","Értse és egyszerű feladatokban alkalmazza a tagadás műveletet."],
  ["1.2-K3","1.2","Matematikai logika","K","Ismerje az „és”, a „megengedő vagy” és a „kizáró vagy” logikai jelentését, tudja használni és összekapcsolni azokat a halmazműveletekkel."],
  ["1.2-K4","1.2","Matematikai logika","K","Tudja a „ha…akkor…” és az „akkor és csak akkor” típusú állítások igazságértékét megállapítani."],
  ["1.2-K5","1.2","Matematikai logika","K","Használja helyesen a „minden” és a „van olyan” kifejezéseket."],
  ["1.2.1-K1","1.2.1","Fogalmak, tételek és bizonyítások a matematikában","K","Tudjon definíciókat, tételeket pontosan megfogalmazni, valamint egyszerű állításokat, tételeket bizonyítani."],
  ["1.2.1-K2","1.2.1","Fogalmak, tételek és bizonyítások a matematikában","K","Képes legyen egy egyszerű állításról eldönteni, hogy igaz vagy hamis."],
  ["1.2.1-K3","1.2.1","Fogalmak, tételek és bizonyítások a matematikában","K","Tudja megfogalmazni egy állítás megfordítását."],
  ["1.2.1-E1","1.2.1","Fogalmak, tételek és bizonyítások a matematikában","E","Ismerje az alábbi bizonyítási típusokat és tudjon példát mondani alkalmazásukra: direkt és indirekt bizonyítás, skatulyaelv, teljes indukció."],
  ["1.2.1-E2","1.2.1","Fogalmak, tételek és bizonyítások a matematikában","E","Használja és alkalmazza feladatokban helyesen a szükséges, az elégséges, és a szükséges és elégséges feltétel fogalmát."],
  ["1.2.1-E3","1.2.1","Fogalmak, tételek és bizonyítások a matematikában","E","Tudja megfogalmazni konkrét esetekben tételek megfordítását."],
  ["1.3-K1","1.3","Kombinatorika","K","Tudjon egyszerű sorbarendezési, kiválasztási és egyéb kombinatorikai feladatokat megoldani."],
  ["1.3-K2","1.3","Kombinatorika","K","Tudja a kedvező esetek számát meghatározni a komplementer esetek segítségével is."],
  ["1.3-K3","1.3","Kombinatorika","K","Tudja kiszámolni a binomiális együtthatókat."],
  ["1.3-E1","1.3","Kombinatorika","E","Ismerje, bizonyítsa és alkalmazza a permutációk (ismétlés nélkül és ismétléssel), variációk (ismétlés nélkül és ismétléssel), kombinációk (ismétlés nélkül) kiszámítására vonatkozó képleteket."],
  ["1.3-E2","1.3","Kombinatorika","E","Ismerje és alkalmazza a binomiális tételt."],
  ["1.3-E3","1.3","Kombinatorika","E","Ismerje a Pascal-háromszöget és alapvető tulajdonságait."],
  ["1.4-K1","1.4","Gráfok","K","Tudjon konkrét szituációkat szemléltetni, és egyszerű feladatokat megoldani gráfok segítségével."],
  ["1.4-K2","1.4","Gráfok","K","Ismerje és alkalmazza a következő fogalmakat: pont, él, fokszám."],
  ["1.4-K3","1.4","Gráfok","K","Ismerje és alkalmazza gyakorlati feladatokban a gráf pontjainak fokszámösszege és éleinek száma közötti összefüggést."],
  ["1.4-E1","1.4","Gráfok","E","Definiálja és alkalmazza a következő fogalmakat: többszörös él, hurokél, séta, körséta, út, kör, összefüggő gráf, egyszerű gráf, teljes gráf, fa, komplementer gráf, izomorf gráfok."],
  ["1.4-E2","1.4","Gráfok","E","Ismerje az n pontú teljes gráf éleinek a számát."],
  ["1.4-E3","1.4","Gráfok","E","Ismerje a fa pontjai és élei száma közötti összefüggést."],
  ["1.4-E4","1.4","Gráfok","E","Bizonyítsa, hogy bármely (legalább kétpontú) egyszerű gráfban létezik két azonos fokszámú pont."],

  // 2. Számelmélet, algebra
  ["2.1-K1","2.1","Alapműveletek","K","Tudjon alapműveleteket biztonságosan elvégezni (zsebszámológéppel is)."],
  ["2.1-K2","2.1","Alapműveletek","K","Ismerje és használja feladatokban az alapműveletek műveleti azonosságait (kommutativitás, asszociativitás, disztributivitás)."],
  ["2.2-K1","2.2","A természetes számok halmaza, számelméleti ismeretek","K","Ismerje, tudja definiálni és alkalmazni az oszthatóság alapvető fogalmait (osztó, többszörös, prímszám, összetett szám)."],
  ["2.2-K2","2.2","A természetes számok halmaza, számelméleti ismeretek","K","Tudjon természetes számokat prímtényezőkre bontani, tudja adott számok legnagyobb közös osztóját és legkisebb közös többszörösét kiszámítani; tudja mindezeket egyszerű szöveges (gyakorlati) feladatok megoldásában alkalmazni."],
  ["2.2-K3","2.2","A természetes számok halmaza, számelméleti ismeretek","K","Definiálja és alkalmazza feladatokban a relatív prím számpár fogalmát."],
  ["2.2-E1","2.2","A természetes számok halmaza, számelméleti ismeretek","E","Tudja megfogalmazni a számelmélet alaptételét."],
  ["2.2-E2","2.2","A természetes számok halmaza, számelméleti ismeretek","E","Bizonyítsa, hogy végtelen sok prímszám van."],
  ["2.2.1-K1","2.2.1","Oszthatóság","K","Ismerje a 10 hatványaira, illetve a 2, 3, 4, 5, 6, 8, 9 számokra vonatkozó oszthatósági szabályokat, tudjon egyszerű oszthatósági feladatokat megoldani."],
  ["2.2.1-E1","2.2.1","Oszthatóság","E","Tudjon összetett oszthatósági feladatokat megoldani."],
  ["2.2.1-E2","2.2.1","Oszthatóság","E","Tudja meghatározni természetes számok pozitív osztóinak számát."],
  ["2.2.2-K1","2.2.2","Számrendszerek","K","Tudja a számokat átírni 10-es alapú számrendszerből n alapú (n ≤ 9) számrendszerbe és viszont. Ismerje a helyiértékes írásmódot."],
  ["2.2.2-E1","2.2.2","Számrendszerek","E","Tudjon n alapú (n ≤ 9) számrendszerben felírt számokat összeadni és kivonni."],
  ["2.3-K1","2.3","Racionális és irracionális számok","K","Tudja definiálni a racionális és irracionális számokat, és ismerje ezek kapcsolatát a tizedestörtekkel."],
  ["2.3-E1","2.3","Racionális és irracionális számok","E","Adott n (n ∈ ℕ) esetén tudja eldönteni, hogy √n irracionális szám-e."],
  ["2.3-E2","2.3","Racionális és irracionális számok","E","Bizonyítsa, hogy √2 irracionális szám."],
  ["2.3-E3","2.3","Racionális és irracionális számok","E","Tudja meghatározni tizedestört alakban megadott racionális szám közönséges tört alakját."],
  ["2.4-K1","2.4","Valós számok","K","Ismerje a valós számkör felépítését (ℕ, ℤ, ℚ, ℚ*, ℝ), valamint a valós számok és a számegyenes kapcsolatát."],
  ["2.4-K2","2.4","Valós számok","K","Tudjon ábrázolni számokat a számegyenesen."],
  ["2.4-K3","2.4","Valós számok","K","Ismerje és használja a nyílt és zárt intervallum fogalmát és jelölését."],
  ["2.4-K4","2.4","Valós számok","K","Ismerje az abszolútérték definícióját."],
  ["2.4-K5","2.4","Valós számok","K","Ismerje adott szám normálalakjának felírási módját, tudjon számolni a normálalakkal."],
  ["2.4-K6","2.4","Valós számok","K","Tudjon adott helyiértékre vonatkozóan helyesen kerekíteni."],
  ["2.4-E1","2.4","Valós számok","E","Tudja, hogy mit értünk adott műveletekre zárt számhalmazokon."],
  ["2.5-K1","2.5","Hatvány, gyök, logaritmus","K","Tudja értelmezni a hatványozást racionális kitevő esetén."],
  ["2.5-K2","2.5","Hatvány, gyök, logaritmus","K","Ismerje és használja a hatványozás azonosságait."],
  ["2.5-K3","2.5","Hatvány, gyök, logaritmus","K","Bizonyítsa a hatványozás azonosságait konkrét alap és pozitív egész kitevő esetén."],
  ["2.5-K4","2.5","Hatvány, gyök, logaritmus","K","Ismerje és alkalmazza a négyzetgyökvonás azonosságait."],
  ["2.5-K5","2.5","Hatvány, gyök, logaritmus","K","Definiálja és használja az n-edik gyök (ⁿ√a) fogalmát."],
  ["2.5-K6","2.5","Hatvány, gyök, logaritmus","K","Definiálja és használja feladatok megoldásában a logaritmus fogalmát."],
  ["2.5-K7","2.5","Hatvány, gyök, logaritmus","K","Tudja kiszámolni tetszőleges alapú logaritmus értékét 10-es alapú logaritmus segítségével."],
  ["2.5-E1","2.5","Hatvány, gyök, logaritmus","E","Ismerje a permanencia elvet."],
  ["2.5-E2","2.5","Hatvány, gyök, logaritmus","E","Tudja szemléletesen értelmezni az irracionális kitevőjű hatványt."],
  ["2.5-E3","2.5","Hatvány, gyök, logaritmus","E","Bizonyítsa a hatványozás azonosságait egész kitevő esetén."],
  ["2.5-E4","2.5","Hatvány, gyök, logaritmus","E","Bizonyítsa a négyzetgyökvonás azonosságait."],
  ["2.5-E5","2.5","Hatvány, gyök, logaritmus","E","Ismerje és alkalmazza a gyökvonás azonosságait."],
  ["2.5-E6","2.5","Hatvány, gyök, logaritmus","E","Ismerje, bizonyítsa és alkalmazza a szorzat, a hányados és a hatvány logaritmusára vonatkozó azonosságokat."],
  ["2.5-E7","2.5","Hatvány, gyök, logaritmus","E","Ismerje, bizonyítsa és alkalmazza a más alapú logaritmusra való áttérés szabályát."],
  ["2.6-E1","2.6","Betűkifejezések","E","Ismerje a polinom fokszámát, fokszám szerint rendezett alakját."],
  ["2.6.1-K1","2.6.1","Nevezetes azonosságok","K","Tudja alkalmazni feladatokban a következő kifejezések kifejtését, illetve szorzattá alakítását: (a + b)², (a − b)², a² − b²."],
  ["2.6.1-K2","2.6.1","Nevezetes azonosságok","K","Tudjon algebrai kifejezésekkel egyszerű műveleteket végrehajtani, algebrai kifejezéseket egyszerűbb alakra hozni (összevonás, szorzás, osztás, szorzattá alakítás kiemeléssel, nevezetes azonosságok alkalmazása)."],
  ["2.6.1-E1","2.6.1","Nevezetes azonosságok","E","Tudja alkalmazni feladatokban az aⁿ − bⁿ, illetve az a²ⁿ⁺¹ + b²ⁿ⁺¹ kifejezés szorzattá alakítását."],
  ["2.7-K1","2.7","Arányosság","K","Tudja az egyenes és a fordított arányosság definícióját és grafikus ábrázolásukat."],
  ["2.7-K2","2.7","Arányosság","K","Ismerje és tudja feladatokban alkalmazni az arányosság fogalmát."],
  ["2.7.1-K1","2.7.1","Százalékszámítás","K","Ismerje és tudja feladatokban alkalmazni a százalék fogalmát."],
  ["2.8-K1","2.8","Egyenletek, egyenletrendszerek, egyenlőtlenségek, egyenlőtlenség-rendszerek","K","Ismerje az alaphalmaz és a megoldáshalmaz fogalmát."],
  ["2.8-K2","2.8","Egyenletek, egyenletrendszerek, egyenlőtlenségek, egyenlőtlenség-rendszerek","K","Alkalmazza a különböző egyenletmegoldási módszereket: mérlegelv, grafikus megoldás, ekvivalens átalakítások, következményegyenletre vezető átalakítások, új ismeretlen bevezetése, értelmezési tartomány és értékkészlet vizsgálata."],
  ["2.8-K3","2.8","Egyenletek, egyenletrendszerek, egyenlőtlenségek, egyenlőtlenség-rendszerek","K","Tudja meghatározni szöveges feladatban szereplő változók értelmezési tartományát, és a feladat eredményét összevetni a feladat szövegével."],
  ["2.8.1-K1","2.8.1","Algebrai egyenletek, egyenletrendszerek","K","Alkalmazza az egyenleteket, egyenletrendszereket szöveges feladatok megoldásában."],
  ["2.8.1-E1","2.8.1","Algebrai egyenletek, egyenletrendszerek","E","Tudjon értelmezési tartomány, illetve értékkészlet-vizsgálattal, valamint szorzattá alakítással megoldható összetett feladatokat megoldani."],
  ["2.8.1.1-K1","2.8.1.1","Elsőfokú egyenletek, egyenletrendszerek","K","Tudjon elsőfokú, egyismeretlenes egyenleteket és elsőfokú, kétismeretlenes egyenletrendszereket megoldani."],
  ["2.8.1.1-E1","2.8.1.1","Elsőfokú egyenletek, egyenletrendszerek","E","Tudjon paraméteres elsőfokú egyenleteket megoldani."],
  ["2.8.1.1-E2","2.8.1.1","Elsőfokú egyenletek, egyenletrendszerek","E","Tudjon elsőfokú, háromismeretlenes egyenletrendszereket megoldani."],
  ["2.8.1.2-K1","2.8.1.2","Másodfokú egyenletek, egyenletrendszerek","K","Ismerje az egyismeretlenes másodfokú egyenlet általános alakját. Ismerje a másodfokú egyenlet diszkriminánsának fogalmát, és a diszkrimináns előjele és a (valós) megoldások száma közötti összefüggést."],
  ["2.8.1.2-K2","2.8.1.2","Másodfokú egyenletek, egyenletrendszerek","K","Ismerje és alkalmazza a másodfokú egyenlet megoldóképletét."],
  ["2.8.1.2-K3","2.8.1.2","Másodfokú egyenletek, egyenletrendszerek","K","Használja a teljes négyzetté alakítás módszerét."],
  ["2.8.1.2-K4","2.8.1.2","Másodfokú egyenletek, egyenletrendszerek","K","Alkalmazza feladatokban a gyöktényezős alakot."],
  ["2.8.1.2-K5","2.8.1.2","Másodfokú egyenletek, egyenletrendszerek","K","Tudjon másodfokú egyenletre vezető szöveges feladatokat megoldani."],
  ["2.8.1.2-E1","2.8.1.2","Másodfokú egyenletek, egyenletrendszerek","E","Igazolja a másodfokú egyenlet megoldóképletét."],
  ["2.8.1.2-E2","2.8.1.2","Másodfokú egyenletek, egyenletrendszerek","E","Igazolja és alkalmazza a gyökök és együtthatók közötti összefüggéseket."],
  ["2.8.1.2-E3","2.8.1.2","Másodfokú egyenletek, egyenletrendszerek","E","Tudjon másodfokú paraméteres egyenleteket megoldani."],
  ["2.8.1.2-E4","2.8.1.2","Másodfokú egyenletek, egyenletrendszerek","E","Tudjon törtes egyenleteket megoldani."],
  ["2.8.1.2-E5","2.8.1.2","Másodfokú egyenletek, egyenletrendszerek","E","Tudjon egyszerű másodfokú egyenletrendszereket megoldani."],
  ["2.8.1.3-K1","2.8.1.3","Magasabb fokú egyenletek","K","Tudjon egyszerű, másodfokúra visszavezethető egyenleteket megoldani."],
  ["2.8.1.3-E1","2.8.1.3","Magasabb fokú egyenletek","E","Tudjon másodfokúra visszavezethető egyenleteket, egyenletrendszereket megoldani."],
  ["2.8.1.4-K1","2.8.1.4","Négyzetgyökös egyenletek","K","Tudjon √(x + b) = cx + d típusú egyenleteket megoldani."],
  ["2.8.1.4-E1","2.8.1.4","Négyzetgyökös egyenletek","E","Tudjon legfeljebb két négyzetre emeléssel megoldható egyenleteket megoldani."],
  ["2.8.2.1-E1","2.8.2.1","Abszolútértékes egyenletek","E","Tudjon egyszerű abszolútértékes egyenleteket algebrai úton megoldani."],
  ["2.8.2.2-K1","2.8.2.2","Exponenciális egyenletek","K","Tudjon definíciók és azonosságok közvetlen alkalmazását igénylő exponenciális egyenleteket megoldani."],
  ["2.8.2.2-K2","2.8.2.2","Exponenciális egyenletek","K","Tudjon exponenciális folyamatokkal kapcsolatos problémákat felismerni, modellezni és megoldani."],
  ["2.8.2.2-E1","2.8.2.2","Exponenciális egyenletek","E","Tudjon exponenciális egyenleteket, egyenletrendszereket megoldani."],
  ["2.8.2.3-E1","2.8.2.3","Logaritmusos egyenletek","E","Tudjon egyszerű logaritmusos egyenleteket megoldani."],
  ["2.8.2.4-E1","2.8.2.4","Trigonometrikus egyenletek","E","Tudjon definíciók és azonosságok közvetlen alkalmazását igénylő, és másodfokúra visszavezethető trigonometrikus egyenleteket megoldani."],
  ["2.8.3-K1","2.8.3","Egyenlőtlenségek, egyenlőtlenségrendszerek","K","Tudjon egyszerű első- és másodfokú egyenlőtlenségeket megoldani."],
  ["2.8.3-E1","2.8.3","Egyenlőtlenségek, egyenlőtlenségrendszerek","E","Tudjon első és másodfokú egyenlőtlenség-rendszereket megoldani."],
  ["2.8.3-E2","2.8.3","Egyenlőtlenségek, egyenlőtlenségrendszerek","E","Tudjon egyszerű négyzetgyökös, abszolútértékes, törtes, exponenciális, logaritmusos és trigonometrikus egyenlőtlenségeket megoldani."],
  ["2.9-E1","2.9","Középértékek, egyenlőtlenségek","E","Ismerje két pozitív szám számított középértékeit (számtani, mértani, négyzetes, harmonikus), valamint a nagyságrendi viszonyaikra vonatkozó tételeket."],
  ["2.9-E2","2.9","Középértékek, egyenlőtlenségek","E","Bizonyítsa, hogy (a + b)/2 ≥ √(ab), ha a, b ∈ ℝ⁺."],
  ["2.9-E3","2.9","Középértékek, egyenlőtlenségek","E","Tudjon megoldani feladatokat számtani és mértani közép közötti összefüggés alapján."],

  // 3. Függvények, az analízis elemei
  ["3.1-K1","3.1","A függvény","K","Ismerje a függvény matematikai fogalmát és az alapvető függvénytani fogalmakat (értelmezési tartomány, hozzárendelés, képhalmaz, helyettesítési érték, értékkészlet)."],
  ["3.1-K2","3.1","A függvény","K","Tudjon szövegesen megfogalmazott függvényt képlettel megadni."],
  ["3.1-K3","3.1","A függvény","K","Tudjon helyettesítési értéket számítani, illetve tudja egyszerű függvények esetén f(x) = c alapján az x-et meghatározni."],
  ["3.1-K4","3.1","A függvény","K","Ismerje a kölcsönösen egyértelmű megfeleltetés fogalmát. Ismerje és alkalmazza a függvényeket gyakorlati problémák megoldásánál."],
  ["3.1-K5","3.1","A függvény","K","Tudjon kölcsönösen egyértelmű hozzárendelést megfordítani, és a megfordított hozzárendelést ábrázolni."],
  ["3.1-E1","3.1","A függvény","E","Ismerje az alapvető függvénytani fogalmak pontos definícióját."],
  ["3.1-E2","3.1","A függvény","E","Ismerje és alkalmazza a függvények összegének, különbségének, szorzatának és hányadosának a fogalmát. Ismerje és alkalmazza a függvények megszorításának (leszűkítésének) és kiterjesztésének fogalmát."],
  ["3.1-E3","3.1","A függvény","E","Ismerje és alkalmazza az inverzfüggvény fogalmát."],
  ["3.1-E4","3.1","A függvény","E","Ismerje az összetett függvény fogalmát, képzésének módját."],
  ["3.2-K1","3.2","Egyváltozós valós függvények","K","Ismerje, tudja ábrázolni és jellemezni az alábbi hozzárendeléssel megadott függvényeket: x ↦ ax + b, x ↦ x², x ↦ ax² + bx + c, x ↦ √x, x ↦ 1/x, x ↦ aˣ."],
  ["3.2-E1","3.2","Egyváltozós valós függvények","E","Ismerje, tudja ábrázolni és jellemezni az alábbi hozzárendeléssel megadott függvényeket: x ↦ xⁿ (n ∈ ℕ⁺), x ↦ |x|, x ↦ a/x, x ↦ sin x, x ↦ cos x, x ↦ tg x, x ↦ logₐ x."],
  ["3.2-E2","3.2","Egyváltozós valós függvények","E","Tudjon a felsorolt függvényekből összetett függvényeket képezni."],
  ["3.2.1-K1","3.2.1","A függvények grafikonja, függvénytranszformációk","K","Tudjon értéktáblázat és képlet alapján függvényt ábrázolni, illetve adatokat leolvasni a grafikonról."],
  ["3.2.1-K2","3.2.1","A függvények grafikonja, függvénytranszformációk","K","Tudjon néhány lépéses transzformációt igénylő függvényeket függvénytranszformációk segítségével ábrázolni: f(x) + c, f(x + c), c·f(x), |f(x)|."],
  ["3.2.1-E1","3.2.1","A függvények grafikonja, függvénytranszformációk","E","Tudja ábrázolni az alapvető függvények (3.2) transzformáltjainak grafikonját (c·f(x + b) + d, illetve c·f(ax) + d)."],
  ["3.2.2-K1","3.2.2","A függvények jellemzése","K","Tudjon egyszerű függvényeket jellemezni grafikon alapján értékkészlet, zérushely, növekedés, fogyás, szélsőérték szempontjából."],
  ["3.2.2-E1","3.2.2","A függvények jellemzése","E","Tudja jellemezni a függvényeket periodicitás, paritás, korlátosság szempontjából."],
  ["3.2.2-E2","3.2.2","A függvények jellemzése","E","Tudja meghatározni a függvények tulajdonságait az alapfüggvények ismeretében, transzformációk segítségével."],
  ["3.2.2-E3","3.2.2","A függvények jellemzése","E","Ismerje és alkalmazza a konvexitás és konkavitás fogalmát."],
  ["3.2.2-E4","3.2.2","A függvények jellemzése","E","Tudjon másodfokú függvényre vezető szélsőérték-feladatokat megoldani."],
  ["3.3-K1","3.3","Sorozatok","K","Ismerje a számsorozat fogalmát és használja a különböző megadási módjait (utasítás, képlet, rekurzív definíció)."],
  ["3.3-E1","3.3","Sorozatok","E","Tudjon sorozatot jellemezni (korlátosság, monotonitás)."],
  ["3.3-E2","3.3","Sorozatok","E","Ismerje a konvergencia szemléletes fogalmát, valamint ismerje és alkalmazza egyszerű sorozatokban a konvergens sorozat definícióját."],
  ["3.3-E3","3.3","Sorozatok","E","Alkalmazza egyszerű sorozatokban a konvergens sorozatok összegének, különbségének, szorzatának és hányadosának határértékére vonatkozó tételeket."],
  ["3.3.1-K1","3.3.1","Számtani és mértani sorozatok","K","Ismerje a számtani és a mértani sorozat általános tagjára vonatkozó összefüggéseket."],
  ["3.3.1-K2","3.3.1","Számtani és mértani sorozatok","K","Bizonyítsa a számtani és a mértani sorozat összegképletét."],
  ["3.3.1-K3","3.3.1","Számtani és mértani sorozatok","K","Tudjon olyan feladatokat megoldani a számtani és mértani sorozatok témaköréből, ahol a számtani, illetve mértani sorozat fogalmát és az aₙ-re, illetve az Sₙ-re vonatkozó összefüggéseket kell használni."],
  ["3.3.1-E1","3.3.1","Számtani és mértani sorozatok","E","Vezesse le a számtani és a mértani sorozat általános tagjára vonatkozó összefüggéseket."],
  ["3.3.2-E1","3.3.2","Végtelen mértani sor","E","Ismerje és alkalmazza egyszerű feladatokban a végtelen mértani sor fogalmát, összegét."],
  ["3.3.3-K1","3.3.3","Kamatos kamat, járadékszámítás","K","Tudja a kamatos kamat számítására vonatkozó képletet használni, s abból bármelyik ismeretlen adatot kiszámolni."],
  ["3.3.3-K2","3.3.3","Kamatos kamat, járadékszámítás","K","Tudjon gyűjtőjáradékot és törlesztőrészletet számolni."],
  ["3.3.3-K3","3.3.3","Kamatos kamat, járadékszámítás","K","Tudjon megtakarítási, befektetési és hitelfelvételi lehetőségekkel és azok kockázati tényezőivel kapcsolatos feladatokat megoldani."],
  ["3.4.1-E1","3.4.1","Határérték, folytonosság","E","Ismerje a végesben vett véges, a végtelenben vett véges és a tágabb értelemben vett határérték szemléletes fogalmát."],
  ["3.4.1-E2","3.4.1","Határérték, folytonosság","E","Ismerje a folytonosság szemléletes fogalmát."],
  ["3.4.2-E1","3.4.2","Differenciálszámítás","E","Tudja a differencia- és differenciálhányados definícióját. Alkalmazza az összeg-, a különbség-, a konstansszoros, a szorzat- és a hányadosfüggvény deriválási szabályait."],
  ["3.4.2-E2","3.4.2","Differenciálszámítás","E","Alkalmazza egyszerű esetekben az összetett függvény deriválási szabályát."],
  ["3.4.2-E3","3.4.2","Differenciálszámítás","E","Tudja bizonyítani, hogy (xⁿ)′ = n·xⁿ⁻¹ (n ∈ ℕ esetén). Ismerje a trigonometrikus függvények deriváltját."],
  ["3.4.2-E4","3.4.2","Differenciálszámítás","E","Alkalmazza a differenciálszámítást érintő egyenletének felírására, szélsőérték-feladatok megoldására és polinomfüggvények vizsgálatára (monotonitás, szélsőérték, konvexitás)."],
  ["3.4.3-E1","3.4.3","Integrálszámítás","E","Ismerje folytonos függvényekre a határozott integrál szemléletes fogalmát és tulajdonságait."],
  ["3.4.3-E2","3.4.3","Integrálszámítás","E","Ismerje a kétoldali közelítés módszerét, az integrálfüggvény fogalmát, a primitív függvény fogalmát, valamint a Newton–Leibniz-tételt."],
  ["3.4.3-E3","3.4.3","Integrálszámítás","E","Tudja polinomfüggvények, illetve a szinusz- és koszinuszfüggvény grafikonja alatti területet kiszámolni."],

  // 4. Geometria, koordinátageometria, trigonometria
  ["4.1-K1","4.1","Elemi geometria","K","Ismerje és használja megfelelően az alapfogalom, axióma, definiált fogalom, bizonyított tétel fogalmát."],
  ["4.1.1-K1","4.1.1","Térelemek","K","Ismerje a térelemeket és a szög fogalmát."],
  ["4.1.1-K2","4.1.1","Térelemek","K","Ismerje a szögek nagyság szerinti osztályozását és a nevezetes szögpárokat."],
  ["4.1.1-K3","4.1.1","Térelemek","K","Tudja a térelemek távolságára és szögére (pont és egyenes, pont és sík, párhuzamos egyenesek, párhuzamos síkok távolsága; két egyenes, egyenes és sík, két sík hajlásszöge) vonatkozó meghatározásokat."],
  ["4.1.1-E1","4.1.1","Térelemek","E","Tudja kitérő egyenesek távolságát és hajlásszögét meghatározni."],
  ["4.1.2-K1","4.1.2","A távolságfogalom segítségével definiált ponthalmazok","K","Ismerje a kör, gömb, szakaszfelező merőleges, szögfelező fogalmát."],
  ["4.1.2-K2","4.1.2","A távolságfogalom segítségével definiált ponthalmazok","K","Használja a fogalmakat feladatmegoldásokban."],
  ["4.1.2-E1","4.1.2","A távolságfogalom segítségével definiált ponthalmazok","E","Ismerje a parabola fogalmát."],
  ["4.2-E1","4.2","Geometriai transzformációk","E","Ismerje a geometriai transzformációk és a függvények kapcsolatát."],
  ["4.2.1-K1","4.2.1","Egybevágósági transzformációk","K","Ismerje a síkbeli egybevágósági transzformációk (eltolás, tengelyes tükrözés, középpontos tükrözés, pont körüli forgatás) leírását, tulajdonságaikat, és alkalmazza ezeket feladatokban."],
  ["4.2.1-K2","4.2.1","Egybevágósági transzformációk","K","Tudjon végrehajtani transzformációkat konkrét esetekben."],
  ["4.2.1-K3","4.2.1","Egybevágósági transzformációk","K","Ismerje és tudja alkalmazni feladatokban a háromszögek egybevágósági alapeseteit."],
  ["4.2.1-K4","4.2.1","Egybevágósági transzformációk","K","Ismerje fel és használja feladatokban a különböző alakzatok szimmetriáit."],
  ["4.2.1-E1","4.2.1","Egybevágósági transzformációk","E","Tudja pontosan megfogalmazni az egybevágósági transzformációk definícióit, a síkidomok egybevágóságának fogalmát, valamint a sokszögek egybevágóságának feltételét."],
  ["4.2.1-E2","4.2.1","Egybevágósági transzformációk","E","Ismerjen példákat a térbeli egybevágósági transzformációkra."],
  ["4.2.2-K1","4.2.2","Hasonlósági transzformációk","K","Ismerje a középpontos hasonlósági transzformáció leírását, tulajdonságait."],
  ["4.2.2-K2","4.2.2","Hasonlósági transzformációk","K","Alkalmazza a középpontos nagyítást, kicsinyítést egyszerű, gyakorlati feladatokban."],
  ["4.2.2-K3","4.2.2","Hasonlósági transzformációk","K","Ismerje és tudja alkalmazni feladatokban a háromszögek hasonlósági alapeseteit."],
  ["4.2.2-K4","4.2.2","Hasonlósági transzformációk","K","Ismerje fel a hasonló alakzatokat, tudja felírni a hasonlóság arányát."],
  ["4.2.2-K5","4.2.2","Hasonlósági transzformációk","K","Ismerje és alkalmazza feladatokban a hasonló síkidomok területének arányáról és a hasonló testek felszínének és térfogatának arányáról szóló tételeket."],
  ["4.2.2-E1","4.2.2","Hasonlósági transzformációk","E","Ismerje a középpontos hasonlósági transzformáció és a hasonlósági transzformáció definícióját."],
  ["4.2.2-E2","4.2.2","Hasonlósági transzformációk","E","Ismerje és alkalmazza a párhuzamos szelők tételét, a tétel megfordítását és a párhuzamos szelőszakaszok tételét."],
  ["4.2.2-E3","4.2.2","Hasonlósági transzformációk","E","Bizonyítsa és alkalmazza a belső szögfelező tételt."],
  ["4.2.3-E1","4.2.3","Egyéb transzformációk","E","Ismerje és alkalmazza feladatokban a merőleges vetítést."],
  ["4.3-K1","4.3","Síkbeli és térbeli alakzatok","K","Ismerje a síkidomok, testek csoportosítását különböző szempontok szerint."],
  ["4.3.1.1-K1","4.3.1.1","Háromszögek","K","Tudja csoportosítani a háromszögeket oldalak és szögek szerint."],
  ["4.3.1.1-K2","4.3.1.1","Háromszögek","K","Ismerje és alkalmazza az alapvető összefüggéseket háromszögek oldalai, szögei, oldalai és szögei között (háromszög-egyenlőtlenség, belső, illetve külső szögek összege, nagyobb oldallal szemben nagyobb szög van)."],
  ["4.3.1.1-K3","4.3.1.1","Háromszögek","K","Ismerje és alkalmazza speciális háromszögek tulajdonságait."],
  ["4.3.1.1-K4","4.3.1.1","Háromszögek","K","Ismerje és alkalmazza a háromszög nevezetes vonalaira, pontjaira és köreire vonatkozó definíciókat, tételeket (oldalfelező merőleges, szögfelező, magasságvonal, magasságpont, súlyvonal, súlypont, középvonal, körülírt, illetve beírt kör)."],
  ["4.3.1.1-K5","4.3.1.1","Háromszögek","K","Bizonyítsa az oldalfelező merőlegesek metszéspontjára, illetve a belső szögfelezők metszéspontjára vonatkozó tételt."],
  ["4.3.1.1-K6","4.3.1.1","Háromszögek","K","Ismerje és alkalmazza a Pitagorasz-tételt és megfordítását. Bizonyítsa a Pitagorasz-tételt."],
  ["4.3.1.1-E1","4.3.1.1","Háromszögek","E","Bizonyítsa a háromszög nevezetes vonalaira, pontjaira és köreire vonatkozó tételeket."],
  ["4.3.1.1-E2","4.3.1.1","Háromszögek","E","Bizonyítsa a Pitagorasz-tétel megfordítását."],
  ["4.3.1.1-E3","4.3.1.1","Háromszögek","E","Ismerje, bizonyítsa és alkalmazza a magasság- és a befogótételt."],
  ["4.3.1.2-K1","4.3.1.2","Négyszögek","K","Ismerje a speciális négyszögek fajtáit (trapéz, paralelogramma, deltoid, rombusz, téglalap, négyzet) és tulajdonságaikat, ismereteit alkalmazza egyszerű feladatokban."],
  ["4.3.1.2-K2","4.3.1.2","Négyszögek","K","Ismerje a konvex négyszög belső és külső szögeinek összegére vonatkozó tételeket, alkalmazza ezeket egyszerű feladatokban."],
  ["4.3.1.2-E1","4.3.1.2","Négyszögek","E","Bizonyítsa a húrnégyszögek és az érintőnégyszögek tételét, ismerje a tételek megfordítását. Ismereteit alkalmazza feladatok megoldásában."],
  ["4.3.1.3-K1","4.3.1.3","Sokszögek","K","Ismerje, bizonyítsa és alkalmazza konvex sokszögeknél az átlók számára, a belső és külső szögösszegre vonatkozó tételeket. Ismerje a szabályos sokszögek definícióját."],
  ["4.3.1.4-K1","4.3.1.4","Kör","K","Ismerje a kör részeit, ismereteit alkalmazza egyszerű feladatokban."],
  ["4.3.1.4-K2","4.3.1.4","Kör","K","Tudja és használja, hogy a kör érintője merőleges az érintési pontba húzott sugárra, és hogy külső pontból húzott érintőszakaszok egyenlő hosszúak."],
  ["4.3.1.4-K3","4.3.1.4","Kör","K","Tudjon szöget mérni fokban."],
  ["4.3.1.4-K4","4.3.1.4","Kör","K","Tudja és alkalmazza feladatokban, hogy a középponti szög arányos a körívvel és a hozzá tartozó körcikk területével."],
  ["4.3.1.4-K5","4.3.1.4","Kör","K","Ismerje és alkalmazza feladatokban a Thalész-tételt és megfordítását. Bizonyítsa a Thalész-tételt."],
  ["4.3.1.4-E1","4.3.1.4","Kör","E","Bizonyítsa, hogy a kör érintője merőleges az érintési pontba húzott sugárra, valamint hogy a külső pontból húzott érintőszakaszok egyenlő hosszúak."],
  ["4.3.1.4-E2","4.3.1.4","Kör","E","Tudjon szöget mérni radiánban."],
  ["4.3.1.4-E3","4.3.1.4","Kör","E","Bizonyítsa és alkalmazza feladatokban a kerületi és középponti szögek tételét és a kerületi szögek tételét."],
  ["4.3.1.4-E4","4.3.1.4","Kör","E","Ismerje és használja a látókör fogalmát."],
  ["4.3.1.4-E5","4.3.1.4","Kör","E","Bizonyítsa a Thalész-tétel megfordítását."],
  ["4.3.2-K1","4.3.2","Térbeli alakzatok","K","Ismerje a következő testeket és azok részeit, alkotóelemeit: hasáb, henger, gúla, kúp, gömb, csonkagúla, csonkakúp. Ismereteit alkalmazza egyszerű feladatokban."],
  ["4.4-K1","4.4","Vektorok síkban és térben","K","Ismerje és alkalmazza feladatokban a következő definíciókat, tételeket: vektor fogalma, abszolútértéke; nullvektor, ellentett vektor; vektorok összege, különbsége, vektor skalárszorosa."],
  ["4.4-K2","4.4","Vektorok síkban és térben","K","Ismerje és alkalmazza feladatokban a következő definíciókat, tételeket: vektor koordinátái; vektorok összegének, különbségének, skalárral való szorzatának koordinátái."],
  ["4.4-E1","4.4","Vektorok síkban és térben","E","Ismerje és alkalmazza a vektorműveletekre vonatkozó műveleti azonosságokat."],
  ["4.4-E2","4.4","Vektorok síkban és térben","E","Ismerje és alkalmazza a skaláris szorzat definícióját, tulajdonságait."],
  ["4.4-E3","4.4","Vektorok síkban és térben","E","Tudja koordinátáikkal adott vektorok hajlásszögét meghatározni."],
  ["4.4-E4","4.4","Vektorok síkban és térben","E","Ismerje az egyértelmű vektorfelbontás tételét."],
  ["4.4-E5","4.4","Vektorok síkban és térben","E","Ismerje és alkalmazza feladatokban a vektor 90°-os elforgatottjának koordinátáit, valamint a skalárszorzat kiszámítását vektorok koordinátáiból."],
  ["4.4-E6","4.4","Vektorok síkban és térben","E","Ismerje és bizonyítsa a skalárszorzat koordinátákból való kiszámítására vonatkozó tételt."],
  ["4.5-K1","4.5","Trigonometria","K","Tudja hegyesszögek szögfüggvényeit derékszögű háromszög oldalarányaival definiálni, ismereteit alkalmazza feladatokban."],
  ["4.5-K2","4.5","Trigonometria","K","Tudja származtatni tompaszögek szögfüggvényeit a kiegészítő szögek szögfüggvényeiből."],
  ["4.5-K3","4.5","Trigonometria","K","Tudja és alkalmazza a szögfüggvényekre vonatkozó alapvető összefüggéseket: pótszögek, kiegészítő szögek, sin²α + cos²α = 1, tg α = sin α / cos α."],
  ["4.5-K4","4.5","Trigonometria","K","Ismerje és alkalmazza a nevezetes szögek (30°, 45°, 60°) szögfüggvényeit."],
  ["4.5-K5","4.5","Trigonometria","K","Szögfüggvény értékének ismeretében tudja a szöget meghatározni számológép segítségével."],
  ["4.5-K6","4.5","Trigonometria","K","Ismerje és alkalmazza feladatokban a szinusz- és a koszinusztételt."],
  ["4.5-K7","4.5","Trigonometria","K","Bizonyítsa a szinusztételt."],
  ["4.5-E1","4.5","Trigonometria","E","Ismerje a szögfüggvények általános definícióját, és alkalmazza forgásszögekre a középszinten szereplő összefüggéseket."],
  ["4.5-E2","4.5","Trigonometria","E","Függvénytáblázat segítségével tudja alkalmazni egyszerű feladatokban az addíciós összefüggéseket (sin(α+β), cos(α+β), tg(α+β), sin 2α, cos 2α, tg 2α)."],
  ["4.5-E3","4.5","Trigonometria","E","Bizonyítsa a koszinusztételt."],
  ["4.6.1-K1","4.6.1","Pontok, vektorok","K","Tudja kiszámítani az AB vektor koordinátáit, abszolútértékét."],
  ["4.6.1-K2","4.6.1","Pontok, vektorok","K","Tudja kiszámítani két pont távolságát."],
  ["4.6.1-K3","4.6.1","Pontok, vektorok","K","Tudja kiszámítani szakasz felezőpontjának koordinátáit, és alkalmazza ezt feladatokban."],
  ["4.6.1-E1","4.6.1","Pontok, vektorok","E","Igazolja a szakasz felezőpontja és harmadoló pontjai koordinátáinak kiszámítására vonatkozó összefüggéseket."],
  ["4.6.1-E2","4.6.1","Pontok, vektorok","E","Igazolja és alkalmazza a háromszög súlypontjának koordinátáira vonatkozó összefüggést."],
  ["4.6.2-K1","4.6.2","Egyenes","K","Tudja felírni egyenesek egyenletét y = mx + b, illetve x = c alakban."],
  ["4.6.2-K2","4.6.2","Egyenes","K","Tudja kiszámítani egyenesek metszéspontjának koordinátáit."],
  ["4.6.2-K3","4.6.2","Egyenes","K","Ismerje meredekséggel megadott egyenesek párhuzamosságának és merőlegességének koordinátageometriai feltételeit."],
  ["4.6.2-K4","4.6.2","Egyenes","K","Tudjon megoldani egyszerű geometriai feladatokat koordinátageometriai eszközökkel."],
  ["4.6.2-E1","4.6.2","Egyenes","E","Tudja többféle alakban felírni és levezetni az egyenes egyenletét a síkban különböző kiindulási adatokból."],
  ["4.6.2-E2","4.6.2","Egyenes","E","Ismerje egyenesek párhuzamosságának és merőlegességének koordinátageometriai feltételeit."],
  ["4.6.2-E3","4.6.2","Egyenes","E","Tudja síkbeli egyenesek hajlásszögét meghatározni."],
  ["4.6.3-K1","4.6.3","Kör","K","Tudja felírni adott középpontú és sugarú kör egyenletét."],
  ["4.6.3-E1","4.6.3","Kör","E","Tudja levezetni a kör egyenletét."],
  ["4.6.3-E2","4.6.3","Kör","E","Ismerje a kör és a kétismeretlenes másodfokú egyenlet kapcsolatát."],
  ["4.6.3-E3","4.6.3","Kör","E","Tudja meghatározni kétismeretlenes másodfokú egyenletből a kör középpontját és sugarát."],
  ["4.6.3-E4","4.6.3","Kör","E","Tudja meghatározni kör és egyenes metszéspontját."],
  ["4.6.3-E5","4.6.3","Kör","E","Tudja felírni a kör adott pontjában húzott érintő egyenletét."],
  ["4.6.3-E6","4.6.3","Kör","E","Tudja meghatározni két kör kölcsönös helyzetét, metszéspontjait."],
  ["4.6.4-E1","4.6.4","Parabola","E","Tudja levezetni a parabola x² = 2py alakú egyenletét."],
  ["4.6.4-E2","4.6.4","Parabola","E","Tudjon feladatokat megoldani az y tengellyel párhuzamos tengelyű parabolákkal."],
  ["4.7-K1","4.7","Kerület, terület","K","Ismerje a kerület és a terület szemléletes fogalmát."],
  ["4.7-K2","4.7","Kerület, terület","K","Tudja kiszámítani a háromszög területét különböző adatokból: t = a·mₐ/2 = a·b·sin γ/2."],
  ["4.7-K3","4.7","Kerület, terület","K","Tudja kiszámítani nevezetes négyszögek, szabályos sokszögek, továbbá kör, körcikk, körszelet és körgyűrű kerületét és területét."],
  ["4.7-E1","4.7","Kerület, terület","E","Bizonyítsa a háromszög területének kiszámítására használt képleteket, továbbá ismerje és alkalmazza az alábbi összefüggéseket: t = s·r (bizonyítással), t = √(s(s−a)(s−b)(s−c))."],
  ["4.7-E2","4.7","Kerület, terület","E","Bizonyítsa nevezetes négyszögek és szabályos sokszögek területképleteit."],
  ["4.8-K1","4.8","Felszín, térfogat","K","Ismerje a felszín és a térfogat szemléletes fogalmát."],
  ["4.8-K2","4.8","Felszín, térfogat","K","Tudja kiszámítani hasáb, gúla, forgáshenger, forgáskúp, gömb, csonkagúla és csonkakúp felszínét és térfogatát egyszerű esetekben."],
  ["4.8-E1","4.8","Felszín, térfogat","E","Bizonyítsa a csonkagúla és a csonkakúp térfogatképletét."],

  // 5. Valószínűség-számítás, statisztika
  ["5.1.1-K1","5.1.1","Statisztikai adatok gyűjtése, rendszerezése, különböző ábrázolásai","K","Tudjon adott adathalmazt szemléltetni."],
  ["5.1.1-K2","5.1.1","Statisztikai adatok gyűjtése, rendszerezése, különböző ábrázolásai","K","Tudjon adathalmazt táblázatba rendezni és táblázattal megadott adatokat feldolgozni."],
  ["5.1.1-K3","5.1.1","Statisztikai adatok gyűjtése, rendszerezése, különböző ábrázolásai","K","Értse a véletlenszerű mintavétel fogalmát."],
  ["5.1.1-K4","5.1.1","Statisztikai adatok gyűjtése, rendszerezése, különböző ábrázolásai","K","Tudjon kördiagramot, oszlopdiagramot és sodrófa (box-plot) diagramot készíteni."],
  ["5.1.1-K5","5.1.1","Statisztikai adatok gyűjtése, rendszerezése, különböző ábrázolásai","K","Tudjon választani megfelelő diagramtípust egy adathalmaz ábrázolásához, és tudjon a választása mellett érvelni."],
  ["5.1.1-K6","5.1.1","Statisztikai adatok gyűjtése, rendszerezése, különböző ábrázolásai","K","Tudjon adott diagramról információt kiolvasni."],
  ["5.1.1-K7","5.1.1","Statisztikai adatok gyűjtése, rendszerezése, különböző ábrázolásai","K","Tudjon grafikus manipulációkat felismerni és javítani diagramok esetén."],
  ["5.1.1-K8","5.1.1","Statisztikai adatok gyűjtése, rendszerezése, különböző ábrázolásai","K","Ismerje és alkalmazza a következő fogalmakat: osztályba sorolás, gyakorisági diagram, relatív gyakoriság."],
  ["5.1.1-E1","5.1.1","Statisztikai adatok gyűjtése, rendszerezése, különböző ábrázolásai","E","Tudjon adathalmazokat összehasonlítani sodrófa-diagramok alapján."],
  ["5.1.2-K1","5.1.2","Nagy adathalmazok jellemzői, statisztikai mutatók","K","Ismerje és alkalmazza a következő fogalmakat: átlag, kvartilisek, medián, módusz, terjedelem, szórás."],
  ["5.1.2-K2","5.1.2","Nagy adathalmazok jellemzői, statisztikai mutatók","K","Tudja kiszámítani ismert átlagú adathalmazok egyesítésének átlagát."],
  ["5.1.2-K3","5.1.2","Nagy adathalmazok jellemzői, statisztikai mutatók","K","Tudja a szórást kiszámolni adott adathalmaz esetén a definíció alkalmazásával vagy számológéppel."],
  ["5.1.2-K4","5.1.2","Nagy adathalmazok jellemzői, statisztikai mutatók","K","Tudjon adathalmazokat összehasonlítani a tanult statisztikai mutatók segítségével."],
  ["5.1.2-E1","5.1.2","Nagy adathalmazok jellemzői, statisztikai mutatók","E","Ismerje és alkalmazza a következő fogalmakat: súlyozott számtani közép, átlagos abszolút eltérés."],
  ["5.1.2-E2","5.1.2","Nagy adathalmazok jellemzői, statisztikai mutatók","E","Tudjon választani az adathalmazt jól jellemző középértéket, és tudjon a választása mellett érvelni."],
  ["5.1.2-E3","5.1.2","Nagy adathalmazok jellemzői, statisztikai mutatók","E","Tudjon statisztikai adatokat értelmezni, értékelni, azokból tudjon statisztikai következtetéseket levonni."],
  ["5.2-K1","5.2","A valószínűség-számítás elemei","K","Ismerje és alkalmazza konkrét példák esetén a következő fogalmakat: esemény, eseménytér, elemi esemény, események összege és szorzata, esemény komplementere, egymást kizáró események, független események."],
  ["5.2-K2","5.2","A valószínűség-számítás elemei","K","Ismerje és alkalmazza a klasszikus (Laplace-) modellt. Tudja meghatározni esemény komplementerének a valószínűségét."],
  ["5.2-K3","5.2","A valószínűség-számítás elemei","K","Ismerje a szemléletes kapcsolatot a relatív gyakoriság és a valószínűség között."],
  ["5.2-K4","5.2","A valószínűség-számítás elemei","K","Ismerje és alkalmazza a geometriai valószínűség modelljét."],
  ["5.2-K5","5.2","A valószínűség-számítás elemei","K","Tudjon valószínűséget számítani visszatevéses és visszatevés nélküli mintavétel esetén."],
  ["5.2-K6","5.2","A valószínűség-számítás elemei","K","Ismerje és alkalmazza a várható érték fogalmát."],
  ["5.2-E1","5.2","A valószínűség-számítás elemei","E","Definiálja és alkalmazza a középszinten felsorolt fogalmakat. Definiálja és alkalmazza a feltételes valószínűség fogalmát."],
  ["5.2-E2","5.2","A valószínűség-számítás elemei","E","Tudja értelmezni a binomiális eloszlást (visszatevéses modell) és a hipergeometriai eloszlást (visszatevés nélküli modell). Tudjon ezek alkalmazásával konkrét valószínűségeket kiszámítani."]
];


;
window.LESSONS = [];
;

/* 1. témakör: Gondolkodási módszerek, halmazok, logika, kombinatorika, gráfok */
(function () {
const R = String.raw;
window.LESSONS.push(

{
  id: "halmazok", topic: "t1", title: "Halmazok és halmazműveletek",
  blurb: "Megadási módok, részhalmaz, komplementer, unió, metszet, különbség, de Morgan-azonosságok és a logikai szita.",
  reqs: ["1.1-K1","1.1-K2","1.1.1-K1","1.1.1-K2","1.1.1-E1","1.1.2-K1","1.1.2-K2"],
  goal: R`<p>Tudnod kell, hogyan adsz meg egy halmazt, mit jelent a részhalmaz és a komplementer, hogyan számolsz unióval, metszettel, különbséggel, és hogyan számolod meg két-három halmaz elemeit a <strong>logikai szitával</strong>.</p><p>Emelt szinten ehhez jön a <strong>de Morgan-azonosságok</strong> ismerete és használata, és a feladatok több ötletet kívánnak (például három halmazos szita hiányzó adatokkal).</p>`,
  concepts: [
    ["Halmaz, elem", R`A halmaz alapfogalom: nem definiáljuk, csak azt kötjük ki, hogy minden dologról egyértelműen eldönthető legyen, beletartozik-e. Jelölés: $a \in A$ („$a$ eleme $A$-nak”), $b \notin A$ („$b$ nem eleme”).`],
    ["Megadási módok", R`<strong>Felsorolással:</strong> $A=\{2;4;6\}$. <strong>Tulajdonsággal:</strong> $A=\{x \in \mathbb{N} \mid x \text{ páros és } x<7,\ x\neq 0\}$. <strong>Ábrával:</strong> Venn-diagram, számegyenes, koordináta-rendszer.`],
    ["Halmazok egyenlősége, részhalmaz", R`$A=B$, ha pontosan ugyanazok az elemeik. $A \subseteq B$, ha $A$ minden eleme $B$-nek is eleme. Valódi részhalmaz ($A \subset B$): részhalmaz, de nem egyenlő vele. Minden halmaz részhalmaza önmagának, és az üres halmaz ($\emptyset$) minden halmaznak részhalmaza.`],
    ["Véges és végtelen halmaz", R`Véges, ha elemeinek száma egy természetes szám (ezt $|A|$ jelöli), különben végtelen. Például $\{1;2;3\}$ véges, $\mathbb{N}$ végtelen.`],
    ["Komplementer", R`Egy rögzített alaphalmazon ($H$) belül $\overline{A}$ azoknak a $H$-beli elemeknek a halmaza, amelyek nincsenek $A$-ban. Alaphalmaz nélkül a komplementernek nincs értelme!`],
    ["Unió, metszet, különbség", R`$A\cup B$: legalább az egyikben benne van. $A \cap B$: mindkettőben benne van. $A \setminus B$: $A$-ban benne van, $B$-ben nincs. Ha $A\cap B=\emptyset$, a két halmaz <em>diszjunkt</em>.`],
    ["Ponthalmazok a koordináta-rendszerben", R`A sík pontjai is alkothatnak halmazt: $\{(x;y)\mid \text{feltétel}\}$. Egy egyenlet általában vonalat ad (pl. $y=x$ egyenes), egy egyenlőtlenség tartományt (pl. $y\ge x$: az egyenes és a fölötte lévő félsík). A halmazműveletek itt is ugyanazt jelentik: a metszet a <em>mindkét</em> feltételnek eleget tevő pontok, az unió a <em>legalább az egyiknek</em> eleget tevők. Ábrázoláskor a határvonalat folytonos vonallal rajzold, ha hozzátartozik ($\le$, $\ge$), és szaggatottal, ha nem ($<$, $>$).`],
    ["de Morgan-azonosságok (emelt)", R`$\overline{A\cup B}=\overline{A}\cap\overline{B}$ és $\overline{A\cap B}=\overline{A}\cup\overline{B}$. Szavakkal: „nem igaz, hogy valamelyikben benne van” ugyanaz, mint „egyikben sincs benne”.`],
    ["Logikai szita", R`Két halmazra: $|A\cup B|=|A|+|B|-|A\cap B|$. Háromra: $|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Két halmaz szitával",
      q: R`Egy 32 fős osztályban 18-an járnak úszni, 14-en kosarazni, és 5-en egyiket sem csinálják. Hányan űzik mindkét sportot?`,
      steps: [R`Először nézzük meg, mit kér a feladat: $|U\cap K|$-t, ahol $U$ az úszók, $K$ a kosarazók halmaza.`,
        R`Aki legalább az egyik sportot űzi: $|U\cup K| = 32-5=27$.`,
        R`Szitaformula: $|U\cup K|=|U|+|K|-|U\cap K|$, vagyis $27=18+14-|U\cap K|$.`,
        R`Ebből $|U\cap K|=18+14-27=5$.`,
        R`Ellenőrzés Venn-diagrammal: csak úszik $13$, csak kosarazik $9$, mindkettő $5$, egyik sem $5$: $13+9+5+5=32$. ✓`],
      ans: R`5 tanuló űzi mindkét sportot.` },
    { extra: true, lvl: "alap", title: "Halmazműveletek intervallumokkal",
      q: R`Legyen az alaphalmaz $\mathbb{R}$, $A=[-2;3[$, $B=]1;5]$. Add meg: $A\cap B$, $A\cup B$, $A\setminus B$, $\overline{A}$.`,
      steps: [R`Ábrázold a két intervallumot egy számegyenesen egymás fölött – így látod a közös részt.`,
        R`$A\cap B$: ahol mindkettő „be van satírozva”: $]1;3[$ (az 1 $B$-ből, a 3 $A$-ból hiányzik).`,
        R`$A\cup B=[-2;5]$.`,
        R`$A\setminus B$: $A$-nak az a része, ami nincs $B$-ben: $[-2;1]$ (az 1 benne van, mert $1\notin B$).`,
        R`$\overline{A}=]-\infty;-2[\ \cup\ [3;\infty[$.`],
      ans: R`$A\cap B=]1;3[$, $A\cup B=[-2;5]$, $A\setminus B=[-2;1]$, $\overline{A}=]-\infty;-2[\cup[3;\infty[$.` },
    { lvl: "emelt", title: "Három halmaz, hiányos adatok",
      q: R`Az 1-től 300-ig terjedő egész számok közül hány nem osztható sem 2-vel, sem 3-mal, sem 5-tel?`,
      steps: [R`Legyen $A_2, A_3, A_5$ a 2-vel, 3-mal, 5-tel osztható számok halmaza. A kérdés: $\left|\overline{A_2\cup A_3\cup A_5}\right|$ – ez de Morgan szerint épp $\left|\overline{A_2}\cap\overline{A_3}\cap\overline{A_5}\right|$.`,
        R`Elemszámok: $|A_2|=150$, $|A_3|=100$, $|A_5|=60$.`,
        R`Metszetek: mindkettővel osztható = a szorzatukkal osztható (mert relatív prímek): $|A_2\cap A_3|=50$, $|A_2\cap A_5|=30$, $|A_3\cap A_5|=20$, $|A_2\cap A_3\cap A_5|=10$.`,
        R`Szita: $|A_2\cup A_3\cup A_5|=150+100+60-50-30-20+10=220$.`,
        R`A komplementer: $300-220=80$.`,
        R`Ellenőrzés más úton: a 30-as „periódusban” a 2, 3, 5-höz relatív prímek száma $30\cdot\frac12\cdot\frac23\cdot\frac45=8$, és $300=10\cdot30$, tehát $10\cdot 8=80$. ✓`],
      ans: R`80 ilyen szám van.` }
  ],
  mistakes: [
    R`A szitánál kétszer számolod a közös részt (kihagyod a $-|A\cap B|$ tagot), vagy három halmaznál elfelejted visszaadni a hármas metszetet.`,
    R`A Venn-diagramot kívülről kezded kitölteni: a „18-an úsznak” <em>nem</em> azt jelenti, hogy 18-an csak úsznak.`,
    R`Intervallumoknál elnézed, hogy a végpont benne van-e: $A\setminus B$-nél a végpont pont akkor marad bent, ha $B$-ből hiányzik.`,
    R`Komplementert képzel alaphalmaz megnevezése nélkül.`,
    R`A $\subseteq$ és a $\in$ összekeverése: $\{2\}\subseteq\{1;2\}$, de $2\in\{1;2\}$.`
  ],
  check: R`<p>Intervallumoknál rajzolj számegyenest, és nézz meg egy-egy próbaszámot minden darabban (pl. benne van-e a $2$ az $A\cap B$-ben?).</p>`,
  practice: [
    { lvl: 1, q: R`Legyen $H=\{1;2;\dots;10\}$, $A=\{\text{páros számok}\}$, $B=\{\text{prímszámok}\}$. Sorold fel: $A\cap B$, $A\cup B$, $B\setminus A$, $\overline{A\cup B}$.`,
      hints: [R`Írd fel mindkét halmazt elemenként: $A=\{2;4;6;8;10\}$, $B=\{2;3;5;7\}$.`, R`A komplementert a $H$-hoz képest képezd.`],
      sol: R`$A\cap B=\{2\}$, $A\cup B=\{2;3;4;5;6;7;8;10\}$, $B\setminus A=\{3;5;7\}$, $\overline{A\cup B}=\{1;9\}$.` },
    { lvl: 2, q: R`Egy 120 fős évfolyamon 70-en tanulnak angolt, 50-en németet, 30-an franciát. Angolt és németet 20-an, angolt és franciát 15-en, németet és franciát 10-en, mindhármat 5-en tanulják. Hányan nem tanulnak egyik nyelvet sem?`,
      hints: [R`Használd a háromhalmazos szitát.`, R`$|A\cup N\cup F|=70+50+30-20-15-10+5$.`],
      sol: R`$|A\cup N\cup F|=70+50+30-20-15-10+5=110$, így $120-110=10$ tanuló nem tanul egyik nyelvet sem. Venn-diagrammal ellenőrizve: csak angol 40, csak német 25, csak francia 10, A–N 15, A–F 10, N–F 5, mind 5; összesen $110$. ✓` },
    { lvl: 2, q: R`Bizonyítsd Venn-diagrammal (tartományonként), hogy $\overline{A\cap B}=\overline{A}\cup\overline{B}$.`,
      hints: [R`Két halmaz a téglalapot 4 tartományra bontja: csak $A$, csak $B$, közös, egyik sem.`, R`Nézd meg mindkét oldalon, melyik tartományok tartoznak bele.`],
      sol: R`Jelölje 1: csak $A$, 2: közös, 3: csak $B$, 4: egyik sem. $A\cap B=\{2\}$, így $\overline{A\cap B}=\{1;3;4\}$. $\overline{A}=\{3;4\}$, $\overline{B}=\{1;4\}$, uniójuk $\{1;3;4\}$. A két oldal ugyanazokat a tartományokat tartalmazza, tehát egyenlők.` },
    { lvl: 2, q: R`Ábrázold a síkon: $H=\{(x;y)\mid 0\le x\le 3 \text{ és } y<x\}$. Melyik pont eleme $H$-nak: $P(2;1)$, $Q(1;1)$, $R(4;0)$?`,
      hints: [R`Előbb külön rajzold meg a $0\le x\le3$ sávot és az $y<x$ félsíkot (az $y=x$ egyenes alatt, szaggatott határral).`, R`A metszet a sávnak az $y=x$ egyenes alatti része. Egy pontnál mindkét feltételt ellenőrizd.`],
      sol: R`$H$ a $0\le x\le3$ sáv és az $y=x$ egyenes alatti nyílt félsík metszete; az $y=x$ határ nem tartozik hozzá, a két függőleges határ hozzátartozik (ahol az $y=x$ alatt van). $P(2;1)$: $0\le2\le3$ és $1<2$, tehát $P\in H$. $Q(1;1)$: $1<1$ hamis, tehát $Q\notin H$ (a határon van). $R(4;0)$: $4\le3$ hamis, tehát $R\notin H$.` },
    { lvl: 3, q: R`Egy felmérésben 100 diák vett részt. 60-an szeretik a matekot, 50-en a fizikát, 45-en a kémiát. Pontosan két tárgyat 35-en szeretnek, mindhármat 10-en. Hányan nem szeretik egyiket sem?`,
      hints: [R`Ha $x$-szel jelölöd a „pontosan kettő” tartományok összegét, a páronkénti metszetek összege $x+3\cdot10$, mert a hármas metszet mindhárom páros metszetben benne van.`, R`$\sum|A\cap B|=35+30=65$.`],
      sol: R`A páros metszetek összege: a pontosan kettőt szeretők mindegyike egy páros metszetben van, a mindhármat szeretők háromban: $35+3\cdot10=65$. Szita: $|M\cup F\cup K|=60+50+45-65+10=100$. Tehát mindenki szeret legalább egyet, egyiket sem szereti $0$ diák. Ellenőrzés: pontosan egyet szeretők száma $100-35-10=55$, és $55+2\cdot35+3\cdot10=155=60+50+45$. ✓` }
  ],
  summary: R`<ul><li>Halmazt felsorolással, tulajdonsággal vagy ábrával adhatsz meg.</li><li>Komplementer csak alaphalmazhoz képest értelmes.</li><li>de Morgan: a komplementer „megfordítja” az uniót és a metszetet.</li><li>Szita: összeadod az egyeseket, levonod a párosokat, visszaadod a hármast.</li></ul>`,
  cards: [
    [R`Logikai szita két halmazra`, R`$|A\cup B|=|A|+|B|-|A\cap B|$`],
    [R`Logikai szita három halmazra`, R`$|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$`],
    [R`de Morgan-azonosságok`, R`$\overline{A\cup B}=\overline{A}\cap\overline{B}$, $\quad\overline{A\cap B}=\overline{A}\cup\overline{B}$`],
    [R`$A\setminus B$ másképp`, R`$A\setminus B = A\cap\overline{B}$`],
    [R`Részhalmaz`, R`$A\subseteq B$, ha minden $x\in A$ esetén $x\in B$.`]
  ],
  selfcheck: [
    [R`Igaz-e, hogy $\emptyset\in\{1;2\}$?`, R`Nem. Az üres halmaz <em>részhalmaza</em> minden halmaznak ($\emptyset\subseteq\{1;2\}$), de nem eleme ennek a halmaznak.`],
    [R`Mikor igaz, hogy $A\cup B=A$?`, R`Pontosan akkor, ha $B\subseteq A$.`],
    [R`Hány részhalmaza van egy 4 elemű halmaznak?`, R`$2^4=16$, mert minden elemről egymástól függetlenül eldöntöd, beválasztod-e (lásd a Kombinatorika leckét).`]
  ],
  links: [["logika","Az „és”, „vagy”, „nem” logikai műveletek a metszetnek, uniónak, komplementernek felelnek meg."],["kombinatorika","A részhalmazok száma és a komplementer módszer kombinatorikai eszköz."],["valoszinuseg","Az események műveletei pontosan halmazműveletek."],["oszthatosag","Oszthatósági számlálásnál gyakran szitát használunk."]]
},

{
  id: "szamossag", topic: "t1", title: "Számosság",
  blurb: "Véges, megszámlálhatóan végtelen és nem megszámlálhatóan végtelen halmazok; bizonyítás kölcsönösen egyértelmű megfeleltetéssel.",
  reqs: ["1.1.2-E1","1.1.2-E2","1.1.2-E3"],
  goal: R`<p>Ez tiszta emelt szintű anyag. Tudnod kell <strong>példát mondani</strong> véges, megszámlálhatóan végtelen és nem megszámlálhatóan végtelen halmazra, <strong>pontosan kimondani</strong> a megszámlálhatóan végtelen halmaz definícióját, és <strong>egyszerű esetekben bizonyítani</strong>, hogy egy halmaz megszámlálhatóan végtelen.</p>`,
  concepts: [
    ["Kölcsönösen egyértelmű megfeleltetés (bijekció)", R`Két halmaz elemeit úgy párosítjuk, hogy mindkét halmaz minden eleméhez pontosan egy pár tartozzon. Ha van ilyen párosítás, a két halmaz <strong>egyenlő számosságú</strong>.`],
    ["Megszámlálhatóan végtelen halmaz – definíció", R`Egy halmaz megszámlálhatóan végtelen, ha elemei kölcsönösen egyértelműen megfeleltethetők a pozitív egész számoknak ($\mathbb{N}^+$).`],
    ["Nem megszámlálhatóan végtelen", R`Végtelen halmaz, amely nem megszámlálható. Példa: a valós számok halmaza $\mathbb{R}$, vagy akár a $]0;1[$ intervallum (Cantor átlós eljárása mutatja meg).`],
    ["Példák", R`Véges: $\{x\in\mathbb{Z}\mid x^2<10\}$ (7 elem). Megszámlálhatóan végtelen: $\mathbb{N}$, $\mathbb{Z}$, a páros számok, $\mathbb{Q}$. Nem megszámlálható: $\mathbb{R}$, az irracionális számok halmaza.`]
  ],
  method: "",
  examples: [
    { lvl: "emelt", title: "A páros pozitív egészek",
      q: R`Bizonyítsd, hogy a pozitív páros számok halmaza megszámlálhatóan végtelen.`,
      steps: [R`Párosítás: $n\mapsto 2n$ ($n\in\mathbb{N}^+$).`, R`Különböző $n$-ekhez különböző páros szám tartozik: ha $2n=2m$, akkor $n=m$.`, R`Minden pozitív páros szám $2k$ alakú, és ezt a $k$-adik sorszám kapja – nincs kihagyás.`, R`Érdekesség, amit a szóbelin el is mondhatsz: egy végtelen halmaz lehet egyenlő számosságú a saját valódi részhalmazával.`],
      ans: R`Az $n\mapsto 2n$ kölcsönösen egyértelmű megfeleltetés $\mathbb{N}^+$ és a pozitív párosak között.` },
    { lvl: "emelt", title: "Az egész számok sorba rendezése",
      q: R`Bizonyítsd, hogy $\mathbb{Z}$ megszámlálhatóan végtelen.`,
      steps: [R`Rendezzük sorba így: $0, 1, -1, 2, -2, 3, -3, \dots$`, R`Képlettel: az $n$-edik elem $n$ páros esetén $\frac n2$, $n$ páratlan esetén $-\frac{n-1}2$.`, R`Minden egész szám pontosan egyszer szerepel: a $k>0$ a $2k$-adik, a $-k$ a $(2k+1)$-edik, a $0$ az első.`],
      ans: R`A $0,1,-1,2,-2,\dots$ sorrend minden egészet pontosan egyszer felsorol.` },
    { lvl: "emelt", title: "A pozitív racionális számok",
      q: R`Mutasd meg, hogy a pozitív racionális számok halmaza megszámlálhatóan végtelen.`,
      steps: [R`Írd a $\frac pq$ törteket táblázatba: a $p$-edik sor $q$-adik helyére kerül $\frac pq$.`, R`Járd be a táblázatot átlósan: $\frac11;\ \frac21,\frac12;\ \frac31,\frac22,\frac13;\ \dots$ – minden átlón $p+q$ állandó, és véges sok elem van rajta.`, R`Hagyd ki azokat a törteket, amelyek nem tovább egyszerűsíthetetlenek (pl. $\frac22$), így egy szám sem ismétlődik.`, R`Minden pozitív racionális szám felírható egyszerűsíthetetlen $\frac pq$ alakban, és a $(p+q)$-adik átlón sorra kerül.`],
      ans: R`Az átlós bejárás sorba rendezi a pozitív racionális számokat, tehát megszámlálhatóan végtelen halmazt alkotnak.` }
  ],
  mistakes: [
    R`Azt hiszed, hogy „sűrű” halmaz (két eleme között mindig van harmadik) nem lehet megszámlálható. $\mathbb{Q}$ sűrű, mégis megszámlálható.`,
    R`A sorba rendezés nagyság szerint nem működik $\mathbb{Z}$-re vagy $\mathbb{Q}$-ra, mert nincs legkisebb elem / nincs „következő”. Ügyes sorrend kell.`,
    R`A definícióban kihagyod, hogy a megfeleltetésnek <em>kölcsönösen</em> egyértelműnek kell lennie (se ismétlés, se kihagyás).`
  ],
  check: R`<p>Teszteld a sorba rendezésedet: válassz egy tetszőleges elemet (pl. $-5$ vagy $\frac37$), és határozd meg, hányadik helyre kerül. Ha ezt mindig meg tudod mondani, nincs kihagyás.</p>`,
  practice: [
    { lvl: 1, q: R`Mondj példát véges, megszámlálhatóan végtelen és nem megszámlálhatóan végtelen halmazra!`,
      hints: [R`Gondolj a számhalmazokra: $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$.`],
      sol: R`Véges: a hét napjai. Megszámlálhatóan végtelen: $\mathbb{N}$, $\mathbb{Z}$ vagy $\mathbb{Q}$. Nem megszámlálhatóan végtelen: $\mathbb{R}$, vagy a $[0;1]$ intervallum.` },
    { lvl: 2, q: R`Bizonyítsd, hogy a 3-mal osztva 1 maradékot adó pozitív egészek halmaza megszámlálhatóan végtelen.`,
      hints: [R`Ezek a számok $3k+1$ alakúak.`, R`Melyik sorszámhoz rendeld az 1-et, a 4-et, a 7-et?`],
      sol: R`A halmaz $\{1;4;7;10;\dots\}$. Az $n\mapsto 3n-2$ ($n\in\mathbb{N}^+$) megfeleltetés: különböző $n$-ekhez különböző szám tartozik, és minden $3k+1$ ($k\ge0$) alakú szám a $(k+1)$-edik helyen áll. Tehát megszámlálhatóan végtelen.` },
    { lvl: 3, q: R`Bizonyítsd, hogy ha $A$ és $B$ megszámlálhatóan végtelen és diszjunkt halmazok, akkor $A\cup B$ is megszámlálhatóan végtelen.`,
      hints: [R`Írd fel $A$ elemeit $a_1,a_2,\dots$, $B$ elemeit $b_1,b_2,\dots$ sorozatként.`, R`„Fésüld össze” a két sorozatot, ahogy $\mathbb{Z}$-nél tettük.`],
      sol: R`Legyen $A=\{a_1,a_2,\dots\}$, $B=\{b_1,b_2,\dots\}$ egy-egy sorba rendezés. Rendezzük $A\cup B$-t így: $a_1,b_1,a_2,b_2,\dots$ Az $a_k$ a $(2k-1)$-edik, a $b_k$ a $2k$-adik helyre kerül. Mivel a halmazok diszjunktak és a felsorolások ismétlés nélküliek, minden elem pontosan egyszer szerepel. $A\cup B$ végtelen, mert tartalmazza $A$-t. Tehát megszámlálhatóan végtelen.` }
  ],
  summary: R`<ul><li>Emelt szintű anyag: a megszámlálhatóan végtelen halmaz definícióját pontosan, a „kölcsönösen egyértelmű” kitétellel együtt kell kimondanod.</li><li>A bizonyítás váza mindig ugyanaz: sorrend, nincs ismétlés, nincs kihagyás.</li><li>$\mathbb{R}$ nem megszámlálható voltát Cantor átlós eljárása mutatja meg, indirekt úton.</li></ul>`,
  cards: [
    [R`Megszámlálhatóan végtelen halmaz`, R`Elemei kölcsönösen egyértelműen megfeleltethetők a pozitív egészeknek (sorba rendezhetők).`],
    [R`$\mathbb{Z}$ sorba rendezése`, R`$0,1,-1,2,-2,3,-3,\dots$`],
    [R`$\mathbb{Q}^+$ sorba rendezése`, R`$\frac pq$-táblázat átlós bejárása, a nem egyszerűsített törteket kihagyva.`],
    [R`Nem megszámlálható halmaz`, R`$\mathbb{R}$, $]0;1[$, az irracionális számok halmaza.`]
  ],
  selfcheck: [
    [R`Megszámlálhatóan végtelen-e a négyzetszámok halmaza?`, R`Igen: $n\mapsto n^2$ kölcsönösen egyértelmű megfeleltetés $\mathbb{N}^+$ és a pozitív négyzetszámok között.`],
    [R`Miért nem megszámlálható az irracionális számok halmaza, ha $\mathbb{Q}$ az?`, R`Ha az irracionálisak is megszámlálhatók lennének, akkor $\mathbb{R}=\mathbb{Q}\cup(\mathbb{R}\setminus\mathbb{Q})$ két megszámlálható halmaz uniója lenne, tehát megszámlálható – de $\mathbb{R}$ nem az.`]
  ],
  links: [["szamhalmazok","A számhalmazok felépítése és a racionális/irracionális számok."],["halmazok","A halmazműveletek alapjai."],["fuggveny-fogalom","A kölcsönösen egyértelmű megfeleltetés a függvénytanban is kulcsfogalom."]]
},

{
  id: "logika", topic: "t1", title: "Matematikai logika",
  blurb: "Tagadás, „és”, „vagy”, „kizáró vagy”, „ha… akkor”, „akkor és csak akkor”, „minden” és „van olyan”.",
  reqs: ["1.2-K1","1.2-K2","1.2-K3","1.2-K4","1.2-K5"],
  goal: R`<p>Tudnod kell <strong>egyszerű matematikai szövegeket értelmezni</strong>, állítást <strong>tagadni</strong>, a <strong>logikai műveletek</strong> igazságértékét megállapítani és összekapcsolni őket a halmazműveletekkel, valamint helyesen használni a „minden” és a „van olyan” kifejezéseket.</p>`,
  concepts: [
    ["Állítás (kijelentés)", R`Olyan kijelentő mondat, amelyről egyértelműen eldönthető, hogy igaz vagy hamis. „$7$ prímszám” állítás (igaz). „$x>3$” önmagában nem állítás, mert $x$-től függ (ez nyitott mondat).`],
    ["Tagadás (negáció)", R`$\neg A$ pontosan akkor igaz, ha $A$ hamis. Halmazokkal: a komplementer.`],
    ["Konjunkció („és”)", R`$A\wedge B$ akkor és csak akkor igaz, ha mindkettő igaz. Halmazokkal: metszet.`],
    ["Diszjunkció (megengedő „vagy”)", R`$A\vee B$ akkor igaz, ha legalább az egyik igaz. Halmazokkal: unió. A matematikában a „vagy” alapértelmezésben megengedő!`],
    ["Kizáró vagy", R`Pontosan az egyik igaz. Halmazokkal: $(A\setminus B)\cup(B\setminus A)$ (szimmetrikus differencia).`],
    ["Implikáció („ha … akkor …”)", R`$A\Rightarrow B$ csak akkor hamis, ha $A$ igaz és $B$ hamis. Ha a feltétel hamis, az implikáció igaz! Halmazokkal: $A\Rightarrow B$ mindig igaz pontosan akkor, ha $A\subseteq B$.`],
    ["Ekvivalencia („akkor és csak akkor”)", R`$A\Leftrightarrow B$ akkor igaz, ha $A$ és $B$ igazságértéke megegyezik.`],
    ["Kvantorok", R`„Minden” ($\forall$) és „van olyan” ($\exists$). Tagadásuk: $\neg(\forall x: P(x))\equiv \exists x: \neg P(x)$, és $\neg(\exists x: P(x))\equiv\forall x:\neg P(x)$.`],
    [R`Igazságtáblázat`, R`<p>$i$ = igaz, $h$ = hamis.</p>
<div class="tablewrap"><table><thead><tr><th>$A$</th><th>$B$</th><th>$A\wedge B$</th><th>$A\vee B$</th><th>kizáró vagy</th><th>$A\Rightarrow B$</th><th>$A\Leftrightarrow B$</th></tr></thead><tbody>
<tr><td>i</td><td>i</td><td>i</td><td>i</td><td>h</td><td>i</td><td>i</td></tr>
<tr><td>i</td><td>h</td><td>h</td><td>i</td><td>i</td><td>h</td><td>h</td></tr>
<tr><td>h</td><td>i</td><td>h</td><td>i</td><td>i</td><td>i</td><td>h</td></tr>
<tr><td>h</td><td>h</td><td>h</td><td>h</td><td>h</td><td>i</td><td>i</td></tr></tbody></table></div>`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Kvantoros állítás tagadása",
      q: R`Tagadd az állítást: „Minden prímszám páratlan.” Melyik igaz, az eredeti vagy a tagadása?`,
      steps: [R`A gerinc: „minden … páratlan”. Tagadás: „Van olyan prímszám, amely nem páratlan”, azaz „Van páros prímszám.”`, R`Nem jó tagadás: „Minden prímszám páros.” – ez erősebb állítás, és szintén hamis.`, R`A $2$ páros prím, tehát a tagadás igaz, az eredeti hamis.`],
      ans: R`Tagadás: „Van olyan prímszám, amely páros.” Ez igaz (a $2$), az eredeti hamis.` },
    { lvl: "alap", title: "Implikáció igazságértéke",
      q: R`Igaz-e: „Ha egy szám osztható 6-tal, akkor osztható 3-mal.”? És a megfordítása?`,
      steps: [R`Ha $6\mid n$, akkor $n=6k=3\cdot(2k)$, tehát $3\mid n$. Az állítás igaz.`, R`Megfordítás: „Ha egy szám osztható 3-mal, akkor osztható 6-tal.” Ellenpélda: $9$. Hamis.`, R`Halmazokkal: a 6-tal oszthatók halmaza részhalmaza a 3-mal oszthatókénak, de fordítva nem.`],
      ans: R`Az állítás igaz, a megfordítása hamis.` },
    { lvl: "emelt", title: "Összetett állítás tagadása",
      q: R`Tagadd: „Minden valós $x$-hez van olyan valós $y$, hogy $x+y=0$ és $y>0$.” Döntsd el, melyik igaz.`,
      steps: [R`Szerkezet: $\forall x\ \exists y: (x+y=0 \wedge y>0)$.`, R`Tagadás lépésenként: $\exists x\ \forall y: \neg(x+y=0\wedge y>0)$, azaz $\exists x\ \forall y: (x+y\ne0 \vee y\le0)$.`, R`Szöveggel: „Van olyan valós $x$, hogy minden valós $y$-ra $x+y\neq0$ vagy $y\le 0$.”`, R`Az eredeti esetén $y=-x$ kellene, ami csak $x<0$-ra pozitív. Az $x=1$ ellenpélda: az egyetlen jó $y=-1$, ami nem pozitív. Tehát az eredeti hamis, a tagadás igaz.`],
      ans: R`A tagadás („Van olyan $x$, hogy minden $y$-ra $x+y\ne0$ vagy $y\le0$.”) igaz, például $x=1$ mutatja.` }
  ],
  mistakes: [
    R`A „minden … igaz” tagadását „minden … hamis”-nak írod. Helyesen: „van olyan, amelyre hamis”.`,
    R`Azt gondolod, hogy egy hamis feltételű implikáció hamis. A „Ha $2>3$, akkor a Hold sajtból van” logikailag igaz.`,
    R`A matematikai „vagy” a hétköznapi nyelvvel ellentétben megengedő: „$x>2$ vagy $x<5$” minden valós számra igaz.`,
    R`Az „és” tagadásánál „nem … és nem …”-t írsz – de Morgan szerint „nem … vagy nem …” kell.`
  ],
  check: R`<p>Állítás és tagadása: minden lehetséges esetben pontosan az egyiknek kell igaznak lennie. Próbáld ki egy-két konkrét példán. Igazságtáblában ellenőrizd, hogy a két oszlop minden sorban ellentétes.</p>`,
  practice: [
    { lvl: 1, q: R`Döntsd el, igaz-e: (a) „$5>3$ és $5$ páros.” (b) „$5>3$ vagy $5$ páros.” (c) „Ha $5$ páros, akkor $5>3$.”`,
      hints: [R`Állapítsd meg a két részállítás igazságértékét külön: $5>3$ igaz, „5 páros” hamis.`],
      sol: R`(a) hamis (az egyik tag hamis). (b) igaz (az egyik tag igaz). (c) igaz, mert a feltétel hamis.` },
    { lvl: 2, q: R`Írd fel a tagadását: „Van olyan diák az osztályban, aki minden dolgozatát ötösre írta.”`,
      hints: [R`Előbb a „van olyan”-t fordítsd meg, aztán a belső „minden”-t.`],
      sol: R`„Az osztály minden diákjának van legalább egy nem ötös dolgozata.” (Vagyis: nincs olyan diák, akinek minden dolgozata ötös.)` },
    { lvl: 2, q: R`Legyen $A=\{x\in\mathbb{R}\mid x>1\}$ és $B=\{x\in\mathbb{R}\mid x^2>1\}$. Melyik igaz: $x\in A\Rightarrow x\in B$, vagy $x\in B\Rightarrow x\in A$?`,
      hints: [R`$B=]-\infty;-1[\cup]1;\infty[$.`, R`Melyik halmaz részhalmaza a másiknak?`],
      sol: R`$B=]-\infty;-1[\cup]1;\infty[$, így $A\subseteq B$. Tehát $x\in A\Rightarrow x\in B$ igaz. A fordítottja hamis: $x=-2\in B$, de $-2\notin A$.` },
    { lvl: 3, q: R`Igazold igazságtáblával, hogy $A\Rightarrow B$ ugyanazt jelenti, mint $\neg B\Rightarrow\neg A$ (kontrapozíció), de mást, mint $B\Rightarrow A$.`,
      hints: [R`Négy sor van: ii, ih, hi, hh.`, R`$\neg B\Rightarrow\neg A$ csak akkor hamis, ha $\neg B$ igaz és $\neg A$ hamis, azaz $B$ hamis és $A$ igaz.`],
      sol: R`Sorok ($A$,$B$): ii: $A\Rightarrow B$ i, $\neg B\Rightarrow\neg A$ i, $B\Rightarrow A$ i. ih: h, h, i. hi: i, i, h. hh: i, i, i. Az első két oszlop minden sorban egyezik, a harmadik a 2. és 3. sorban eltér. Ezért a kontrapozíció egyenértékű az eredetivel, a megfordítás nem. Ezen alapul az indirekt bizonyítás.` }
  ],
  summary: R`<ul><li>Tagadás: az igazságérték megfordul. „Minden” ↔ „van olyan, amelyre nem”.</li><li>„És” = metszet, „vagy” = unió (megengedő), „nem” = komplementer.</li><li>Az implikáció a kontrapozíciójával egyenértékű, a megfordításával nem.</li></ul>`,
  cards: [
    [R`„Minden $x$-re $P(x)$” tagadása`, R`„Van olyan $x$, amelyre nem $P(x)$.”`],
    [R`„Van olyan $x$, amelyre $P(x)$” tagadása`, R`„Minden $x$-re nem $P(x)$.” (Egyik sem.)`],
    [R`$\neg(A\wedge B)$`, R`$\neg A\vee\neg B$`],
    [R`$\neg(A\Rightarrow B)$`, R`$A\wedge\neg B$`],
    [R`Mikor hamis $A\Rightarrow B$?`, R`Csak ha $A$ igaz és $B$ hamis.`]
  ],
  selfcheck: [
    [R`Mi a tagadása: „Minden négyzet téglalap.”?`, R`„Van olyan négyzet, amely nem téglalap.” (Ez hamis, az eredeti igaz.)`],
    [R`Melyik halmazművelet felel meg a kizáró vagynak?`, R`A szimmetrikus differencia: $(A\setminus B)\cup(B\setminus A)$.`],
    [R`Igaz-e: „Ha egy négyszög rombusz, akkor átlói merőlegesek.” És a megfordítása?`, R`Az állítás igaz. A megfordítás hamis: a deltoid átlói is merőlegesek, de nem minden deltoid rombusz.`]
  ],
  links: [["halmazok","A logikai műveletek a halmazműveletek megfelelői."],["bizonyitas","A megfordítás, szükséges és elégséges feltétel, indirekt bizonyítás."],["valoszinuseg","Az események összege és szorzata a „vagy” és „és” megfelelője."]]
},

{
  id: "bizonyitas", topic: "t1", title: "Bizonyítási módszerek",
  blurb: "Pontos megfogalmazás, megfordítás, szükséges és elégséges feltétel, direkt és indirekt bizonyítás, skatulyaelv, teljes indukció.",
  reqs: ["1.2.1-K1","1.2.1-K2","1.2.1-K3","1.2.1-E1","1.2.1-E2","1.2.1-E3"],
  goal: R`<p>Tudnod kell definíciót, tételt pontosan megfogalmazni, eldönteni egy állításról, hogy igaz-e, megfogalmazni a megfordítását, és emelt szinten ismerni és alkalmazni a <strong>direkt, indirekt bizonyítást, a skatulyaelvet és a teljes indukciót</strong>, valamint a <strong>szükséges, elégséges, szükséges és elégséges feltétel</strong> fogalmát.</p>`,
  concepts: [
    ["Definíció, tétel, bizonyítás", R`A <strong>definíció</strong> egy új fogalmat korábbiakkal határoz meg (pl. „Prímszám az a pozitív egész, amelynek pontosan két pozitív osztója van”). A <strong>tétel</strong> bizonyított igaz állítás. A <strong>bizonyítás</strong> logikai lépések sorozata a feltételből a következményig.`],
    ["Megfordítás", R`A „Ha $A$, akkor $B$” tétel megfordítása: „Ha $B$, akkor $A$”. A megfordítás nem mindig igaz! (Pitagorasz-tétel megfordítása igaz, a „ha $6\mid n$, akkor $3\mid n$” megfordítása hamis.)`],
    ["Szükséges és elégséges feltétel (emelt)", R`Ha $A\Rightarrow B$ igaz, akkor $A$ <strong>elégséges</strong> feltétele $B$-nek, és $B$ <strong>szükséges</strong> feltétele $A$-nak. Ha $A\Leftrightarrow B$, akkor szükséges és elégséges (azaz „akkor és csak akkor”).`],
    ["Direkt bizonyítás", R`A feltételből ismert tételek és azonosságok segítségével közvetlenül eljutunk az állításhoz.`],
    ["Indirekt bizonyítás", R`Feltesszük, hogy az állítás nem igaz, és ebből ellentmondásra jutunk. Példák: $\sqrt2$ irracionális, végtelen sok prím van.`],
    ["Skatulyaelv", R`Ha $n+1$ tárgyat $n$ skatulyába teszünk, akkor valamelyikbe legalább kettő kerül. Általánosan: $kn+1$ tárgynál valamelyikbe legalább $k+1$.`],
    ["Teljes indukció", R`Ha egy állítás igaz $n=1$-re (<em>kezdőlépés</em>), és abból, hogy igaz $n=k$-ra, következik, hogy igaz $n=k+1$-re is (<em>indukciós lépés</em>), akkor minden pozitív egész $n$-re igaz.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Direkt bizonyítás",
      q: R`Bizonyítsd, hogy két páratlan szám összege páros.`,
      steps: [R`Legyen a két páratlan szám $2k+1$ és $2m+1$, ahol $k,m\in\mathbb{Z}$.`, R`Összegük $2k+2m+2=2(k+m+1)$.`, R`Ez 2-nek egész számszorosa, tehát páros.`],
      ans: R`$(2k+1)+(2m+1)=2(k+m+1)$, ami páros.` },
    { lvl: "emelt", title: "Teljes indukció",
      q: R`Bizonyítsd, hogy minden pozitív egész $n$-re $1+3+5+\dots+(2n-1)=n^2$.`,
      steps: [R`<strong>Kezdőlépés:</strong> $n=1$: bal oldal $1$, jobb oldal $1^2=1$. ✓`, R`<strong>Feltevés:</strong> tegyük fel, hogy $n=k$-ra igaz: $1+3+\dots+(2k-1)=k^2$.`, R`<strong>Belátandó:</strong> $1+3+\dots+(2k-1)+(2k+1)=(k+1)^2$.`, R`A feltevés szerint a bal oldal $k^2+(2k+1)=(k+1)^2$. ✓`, R`A teljes indukció elve szerint az állítás minden $n\in\mathbb{N}^+$-ra igaz.`],
      ans: R`Az első $n$ páratlan szám összege $n^2$.` },
    { lvl: "emelt", title: "Skatulyaelv",
      q: R`Bizonyítsd, hogy bármely 11 egész szám között van kettő, amelyek különbsége osztható 10-zel.`,
      steps: [R`A skatulyák: a 10-zel való osztási maradékok, $0,1,\dots,9$ – ez 10 skatulya.`, R`A 11 számot a maradékuk szerint tesszük a skatulyákba.`, R`11 szám, 10 skatulya, tehát valamelyik skatulyába legalább kettő kerül: van két szám, $a$ és $b$, azonos maradékkal.`, R`Ekkor $a-b$ maradéka $0$, vagyis $10\mid a-b$.`],
      ans: R`A 10 maradékosztály miatt két szám azonos maradékot ad, és ezek különbsége osztható 10-zel.` },
    { extra: true, lvl: "emelt", title: "Szükséges vagy elégséges?",
      q: R`Egy négyszögre: „az átlói felezik egymást” szükséges, elégséges, vagy szükséges és elégséges feltétele annak, hogy téglalap legyen?`,
      steps: [R`Ha téglalap, akkor paralelogramma, és átlói felezik egymást. Tehát a feltétel <strong>szükséges</strong>.`, R`Fordítva: egy nem derékszögű paralelogramma átlói is felezik egymást, de nem téglalap. Tehát <strong>nem elégséges</strong>.`, R`Szükséges és elégséges feltétel például: „átlói felezik egymást és egyenlő hosszúak”.`],
      ans: R`Szükséges, de nem elégséges feltétel.` }
  ],
  mistakes: [
    R`A tételt a megfordításával bizonyítod. Ha a feladat „Ha $A$, akkor $B$”, a feltétel $A$, és $B$-ig kell eljutnod.`,
    R`Indukciónál a kezdőlépést kihagyod – nélküle a bizonyítás érvénytelen.`,
    R`Indukciós lépésben nem használod fel a feltevést, vagy épp a bizonyítandó $(k+1)$-es állításból indulsz ki.`,
    R`Konkrét példák kipróbálásával akarsz általános állítást bizonyítani. Példával csak <em>cáfolni</em> lehet (ellenpélda).`,
    R`Összekevered a szükségest és az elégségest. Segít: $A\Rightarrow B$ esetén „$A$ elég ahhoz, hogy $B$”; „$B$ nélkül nincs $A$”.`
  ],
  check: R`<p>Olvasd végig a bizonyításodat úgy, mintha valaki más írta volna: minden lépésnél kérdezd meg, „miért igaz ez?”. Ha egy lépéshez nem tudsz okot (definíciót, tételt, azonosságot) mondani, ott hiányzik valami. Indukciónál nézd meg, szerepel-e a kezdőlépés, a feltevés és a lépés, és hogy a lépésben ténylegesen felhasználtad-e a feltevést.</p>`,
  practice: [
    { lvl: 1, q: R`Fogalmazd meg a tétel megfordítását, és döntsd el, igaz-e: „Ha egy háromszög egyenlő oldalú, akkor minden szöge $60^\circ$.”`,
      hints: [R`Cseréld fel a feltételt és a következményt.`],
      sol: R`Megfordítás: „Ha egy háromszög minden szöge $60^\circ$, akkor egyenlő oldalú.” Igaz, mert egyenlő szögekkel szemben egyenlő oldalak vannak.` },
    { lvl: 2, q: R`Bizonyítsd teljes indukcióval, hogy minden pozitív egész $n$-re $6\mid n^3-n$.`,
      hints: [R`Kezdőlépés: $n=1$-re $0$, ami osztható 6-tal.`, R`$(k+1)^3-(k+1)=k^3-k+3k^2+3k=(k^3-k)+3k(k+1)$.`, R`$k(k+1)$ két szomszédos szám szorzata, tehát páros.`],
      sol: R`Kezdőlépés: $n=1$: $1-1=0$, és $6\mid0$. ✓ Feltevés: $6\mid k^3-k$. Lépés: $(k+1)^3-(k+1)=k^3+3k^2+3k+1-k-1=(k^3-k)+3k(k+1)$. Az első tag a feltevés szerint osztható 6-tal; a második tag $3\cdot k(k+1)$, ahol $k(k+1)$ páros, így $6\mid 3k(k+1)$. Az összeg is osztható 6-tal. Teljes indukcióval az állítás minden $n$-re igaz. (Direkt bizonyítás is van: $n^3-n=(n-1)n(n+1)$ három szomszédos szám szorzata.)` },
    { lvl: 2, q: R`Egy 30 fős osztályban bizonyítsd be, hogy van legalább 3 tanuló, aki ugyanabban a hónapban született.`,
      hints: [R`Hány skatulya van? Hány tárgy?`, R`Ha minden hónapban legfeljebb 2-en születtek volna, legfeljebb hány tanuló lehetne?`],
      sol: R`12 hónap a 12 skatulya. Ha minden hónapban legfeljebb 2 tanuló született volna, akkor legfeljebb $24$ tanuló lenne. De 30-an vannak, és $30>24$, tehát valamelyik hónapba legalább 3 tanuló esik.` },
    { lvl: 3, q: R`Bizonyítsd indirekt módon, hogy végtelen sok prímszám van.`,
      hints: [R`Tegyük fel, hogy csak véges sok prím van: $p_1,p_2,\dots,p_k$.`, R`Vizsgáld az $N=p_1p_2\cdots p_k+1$ számot.`],
      sol: R`Tegyük fel indirekt módon, hogy csak véges sok prím van: $p_1,\dots,p_k$. Legyen $N=p_1p_2\cdots p_k+1$. $N>1$, ezért van prímosztója, és ez a feltevés szerint valamelyik $p_i$. De $N$-et bármelyik $p_i$-vel osztva $1$ maradékot kapunk, tehát egyik $p_i$ sem osztója. Ellentmondás, tehát végtelen sok prím van.` }
  ],
  summary: R`<ul><li>A szóbelin a 25. tétel kifejezetten a bizonyítási módszerekről szól.</li><li>A tétel megfordítása külön állítás, lehet hamis.</li><li>A módszert a tétel alakja dönti el: $n$-től függő állítás → indukció, „nincs”, „nem lehet” → indirekt, „van kettő” → skatulyaelv, egyébként direkt.</li></ul>`,
  cards: [
    [R`Teljes indukció két lépése`, R`1. Kezdőlépés: igaz $n=1$-re. 2. Indukciós lépés: ha igaz $n=k$-ra, akkor igaz $n=k+1$-re.`],
    [R`Skatulyaelv`, R`Ha $n$ skatulyába $n+1$ tárgyat teszünk, valamelyikbe legalább kettő kerül.`],
    [R`$A\Rightarrow B$: melyik a szükséges feltétel?`, R`$B$ szükséges feltétele $A$-nak; $A$ elégséges feltétele $B$-nek.`],
    [R`Indirekt bizonyítás menete`, R`Feltesszük az állítás tagadását, és ellentmondásra jutunk.`]
  ],
  selfcheck: [
    [R`Szükséges vagy elégséges feltétele annak, hogy egy szám osztható legyen 4-gyel, hogy páros?`, R`Szükséges, de nem elégséges (a 6 páros, de nem osztható 4-gyel).`],
    [R`Miért nem bizonyítás, ha $n=1,2,\dots,10$-re kipróbálod az állítást?`, R`Mert végtelen sok $n$ van; véges sok példa nem zárja ki, hogy valamely nagyobb $n$-re hamis legyen.`],
    [R`Mondj egy tételt, amelynek a megfordítása is igaz!`, R`Pitagorasz-tétel; Thalész-tétel; „egy háromszög egyenlő szárú ⇔ van két egyenlő szöge”.`]
  ],
  links: [["logika","Az implikáció, megfordítás és tagadás logikai háttere."],["oszthatosag","A végtelen sok prím bizonyítása indirekt módszer."],["szamhalmazok",R`$\sqrt2$ irracionalitásának indirekt bizonyítása.`],["grafok","A két azonos fokszámú pont létezése skatulyaelvvel."],["szamtani-mertani","Az összegképletek indukcióval is bizonyíthatók."]]
},

{
  id: "kombinatorika", topic: "t1", title: "Kombinatorika",
  blurb: "Permutáció, variáció, kombináció (ismétléssel és anélkül), binomiális együtthatók, komplementer-módszer.",
  reqs: ["1.3-K1","1.3-K2","1.3-K3","1.3-E1"],
  goal: R`<p>Tudnod kell egyszerű sorbarendezési és kiválasztási feladatokat megoldani, a kedvező esetek számát a <strong>komplementer esetekkel</strong> is meghatározni, és binomiális együtthatót számolni.</p>`,
  concepts: [
    ["Ismétlés nélküli permutáció", R`$n$ különböző elem összes sorrendje: $P_n=n!=1\cdot2\cdots n$ (és $0!=1$).`],
    ["Ismétléses permutáció", R`$n$ elem, köztük $k_1,k_2,\dots,k_r$ egyforma csoportok: $P_n^{k_1,\dots,k_r}=\dfrac{n!}{k_1!\,k_2!\cdots k_r!}$.`],
    ["Ismétlés nélküli variáció", R`$n$ különböző elemből $k$ kiválasztása, a sorrend számít: $V_n^k=\dfrac{n!}{(n-k)!}=n(n-1)\cdots(n-k+1)$.`],
    ["Ismétléses variáció", R`$k$ helyre $n$-féle elemből választunk, egy elem többször is szerepelhet, a sorrend számít: $n^k$.`],
    ["Ismétlés nélküli kombináció", R`$n$ különböző elemből $k$ kiválasztása, a sorrend nem számít: $C_n^k=\binom nk=\dfrac{n!}{k!\,(n-k)!}$.`],
    ["Komplementer-módszer", R`Kedvező esetek = összes eset − kedvezőtlen esetek. Akkor jó, ha a kedvezőtlen esetek egyszerűbbek (pl. „legalább egy” helyett „egy sem”).`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Sorrend számít vagy nem?",
      q: R`Egy 20 fős osztályból (a) 3 fős küldöttséget, (b) elnököt, titkárt és pénztárost választunk. Hányféleképpen tehetjük meg?`,
      steps: [R`(a) A küldöttségben nincs sorrend: $\binom{20}{3}=\dfrac{20\cdot19\cdot18}{3\cdot2\cdot1}=1140$.`, R`(b) A tisztségek különböznek, tehát a sorrend számít: $20\cdot19\cdot18=6840$.`, R`Ellenőrzés: (b) $=$ (a) $\cdot 3!$, mert minden küldöttség tagjai $3!=6$-féleképpen oszthatók el a tisztségekre: $1140\cdot6=6840$. ✓`],
      ans: R`(a) 1140, (b) 6840.` },
    { extra: true, lvl: "alap", title: "Komplementer-módszer",
      q: R`Hány olyan négyjegyű szám van, amelyben van legalább egy 7-es számjegy?`,
      steps: [R`Összes négyjegyű szám: $9\cdot10\cdot10\cdot10=9000$ (az első jegy nem lehet 0).`, R`Kedvezőtlen: egyik jegy sem 7. Első jegy: 8-féle (nem 0, nem 7), a többi 9-féle: $8\cdot9^3=5832$.`, R`Kedvező: $9000-5832=3168$.`],
      ans: R`3168 ilyen szám van.` },
    { lvl: "emelt", title: "Ismétléses permutáció",
      q: R`Hányféleképpen rendezhetők sorba a MATEMATIKA szó betűi? És hány esetben áll a két T egymás mellett?`,
      steps: [R`10 betű: M 2-szer, A 3-szor, T 2-szer, E, I, K egyszer.`, R`Összes sorrend: $\dfrac{10!}{2!\cdot3!\cdot2!}=\dfrac{3628800}{24}=151200$.`, R`A két T-t „ragasszuk össze” egyetlen TT-blokká: így 9 egység van, M 2-szer, A 3-szor: $\dfrac{9!}{2!\cdot3!}=\dfrac{362880}{12}=30240$.`],
      ans: R`151 200 sorrend; ebből 30 240-ben áll a két T egymás mellett.` },
    { extra: true, lvl: "emelt", title: "A kombinációs képlet bizonyítása",
      q: R`Bizonyítsd, hogy $n$ különböző elemből $k$-t $\binom nk=\dfrac{n!}{k!(n-k)!}$-féleképpen választhatunk ki.`,
      steps: [R`Számoljuk meg kétféleképpen a $k$ elemű <em>sorba rendezett</em> kiválasztásokat (variációkat).`, R`Egyrészt: az első helyre $n$, a másodikra $n-1$, …, a $k$-adikra $n-k+1$ elem közül választhatunk: $V_n^k=\dfrac{n!}{(n-k)!}$.`, R`Másrészt: először kiválasztjuk a $k$ elemet sorrend nélkül ($C_n^k$-féleképpen), aztán sorba rendezzük őket ($k!$-féleképpen): $V_n^k=C_n^k\cdot k!$.`, R`A kettőt összevetve: $C_n^k=\dfrac{n!}{k!(n-k)!}$.`],
      ans: R`$C_n^k\cdot k!=V_n^k=\frac{n!}{(n-k)!}$, ebből következik a képlet.` }
  ],
  mistakes: [
    R`Nem döntöd el előre, hogy számít-e a sorrend – ez a leggyakoribb hiba. Kérdezd meg: ha felcserélek két kiválasztottat, más esetet kapok?`,
    R`Az első számjegy nem lehet 0 – erről sokszor megfeledkezünk.`,
    R`„Legalább egy” feladatnál összeadod az „egy”, „kettő”, … eseteket, és közben kettős számolás történik. A komplementer biztosabb.`,
    R`Ismétléses permutációnál elfelejtesz osztani az egyforma elemek csoportjainak faktoriálisaival.`
  ],
  check: R`<p>Kis esetre (pl. 3 vagy 4 elemre) írd fel az összes lehetőséget, és nézd meg, egyezik-e a képleted eredményével. Hasznos ellenőrzés: a variáció mindig $k!$-szorosa a megfelelő kombinációnak.</p>`,
  practice: [
    { lvl: 1, q: R`Hányféleképpen ülhet le 6 ember egy sorba 6 székre? És ha két barát mindenképp egymás mellett akar ülni?`,
      hints: [R`Első kérdés: permutáció.`, R`A két barátot tekintsd egy egységnek, de ők maguk 2-féleképpen ülhetnek.`],
      sol: R`$6!=720$. Ha a két barát egymás mellett ül: 5 egység $5!=120$-féleképpen, a barátok egymás közt $2$-féleképpen: $240$.` },
    { lvl: 2, q: R`Egy dobozban 5 piros és 7 kék golyó van. Hányféleképpen választhatunk ki 4 golyót úgy, hogy legalább egy piros legyen köztük? (A golyók megkülönböztethetők.)`,
      hints: [R`Összes: $\binom{12}{4}$.`, R`Kedvezőtlen: mind a 4 kék.`],
      sol: R`Összes: $\binom{12}{4}=495$. Csak kék: $\binom74=35$. Legalább egy piros: $495-35=460$.` },
    { lvl: 2, q: R`Hány 4 jegyű, különböző számjegyekből álló páros szám képezhető a $0,1,2,3,4,5$ számjegyekből?`,
      hints: [R`Az utolsó jegy páros: 0, 2 vagy 4. Válaszd szét a „0-ra végződik” és a „2-re vagy 4-re végződik” esetet.`, R`Ha nem 0 az utolsó jegy, az első jegy nem lehet 0 és nem lehet az utolsó jegy.`],
      sol: R`0-ra végződik: az első három helyre a maradék 5 jegyből: $5\cdot4\cdot3=60$. 2-re vagy 4-re végződik (2 eset): az első jegy nem 0 és nem az utolsó: 4-féle; a második: 4-féle; a harmadik: 3-féle: $2\cdot4\cdot4\cdot3=96$. Összesen $60+96=156$.` },
    { lvl: 3, q: R`Egy $5\times5$-ös négyzetrácson a bal alsó sarokból a jobb felsőbe megyünk, minden lépésben egy egységet jobbra (J) vagy felfelé (F). Hány út van? Hány olyan, amely átmegy a $(2;2)$ ponton?`,
      hints: [R`Minden út 5 J és 5 F lépésből áll – ez egy betűsorozat.`, R`A $(2;2)$-n átmenő út két részből áll: odáig, és onnan tovább.`],
      sol: R`Minden út egy 10 hosszú J/F sorozat, amelyben 5 J van: $\binom{10}{5}=252$. A $(2;2)$-ig: $\binom42=6$ út, onnan $(5;5)$-ig 3 J és 3 F: $\binom63=20$. Átmenő utak: $6\cdot20=120$.` }
  ],
  summary: R`<ul><li>Emelt szinten a permutáció, a variáció és az ismétlés nélküli kombináció képletét bizonyítani is kell.</li><li>A pontokat többnyire a modellezésen veszíted el: előbb írj fel egy-két konkrét esetet, és csak utána válassz képletet.</li><li>„Legalább egy” → komplementer.</li></ul>`,
  cards: [
    [R`Ismétlés nélküli permutáció`, R`$P_n=n!$`],
    [R`Ismétléses permutáció`, R`$\dfrac{n!}{k_1!\,k_2!\cdots k_r!}$`],
    [R`Ismétlés nélküli variáció`, R`$V_n^k=\dfrac{n!}{(n-k)!}$`],
    [R`Ismétléses variáció`, R`$n^k$`],
    [R`Kombináció`, R`$\binom nk=\dfrac{n!}{k!(n-k)!}$`],
    [R`Mikor kombináció és mikor variáció?`, R`Ha a sorrend nem számít: kombináció; ha számít: variáció.`]
  ],
  selfcheck: [
    [R`Mennyi $\binom{7}{0}$, $\binom71$, $\binom77$?`, R`$1$, $7$, $1$.`],
    [R`Hány 3 jegyű PIN-kód van a 0–9 számjegyekből, ha ismétlődhetnek?`, R`$10^3=1000$.`],
    [R`Miért igaz, hogy $\binom nk=\binom n{n-k}$?`, R`Mert $k$ elem kiválasztása ugyanaz, mint a kimaradó $n-k$ elem kiválasztása.`]
  ],
  links: [["binomialis-tetel","A binomiális együtthatók tulajdonságai és a Pascal-háromszög."],["valoszinuseg","A klasszikus valószínűség kombinatorikai számolásra épül."],["eloszlasok","A binomiális és hipergeometriai eloszlás képletében kombinációk szerepelnek."],["grafok",R`Az $n$ pontú teljes gráf éleinek száma $\binom n2$.`]]
},

{
  id: "binomialis-tetel", topic: "t1", title: "Binomiális tétel",
  blurb: "Az $(a+b)^n$ kifejtése, a Pascal-háromszög szerkezete és tulajdonságai.",
  reqs: ["1.3-E2","1.3-E3"],
  goal: R`<p>Emelt szinten ismerned és alkalmaznod kell a <strong>binomiális tételt</strong>, és ismerned a <strong>Pascal-háromszöget és alapvető tulajdonságait</strong>.</p>`,
  concepts: [
    ["Binomiális tétel", R`$$(a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k=\binom n0a^n+\binom n1a^{n-1}b+\dots+\binom nnb^n.$$ A $\sum$ jel összegzést jelent: $k$ végigfut $0$-tól $n$-ig.`],
    ["A $(k+1)$-edik tag", R`$T_{k+1}=\binom nk a^{n-k}b^k$. Figyelj: a sorszám eggyel nagyobb, mint $k$!`],
    ["Pascal-háromszög", R`A $n$-edik sorában (a csúcs a $0$. sor) a $\binom n0,\binom n1,\dots,\binom nn$ számok állnak. Minden belső szám a fölötte lévő kettő összege.`],
    ["Tulajdonságok", R`Szimmetria: $\binom nk=\binom n{n-k}$. Összegzés: $\binom nk+\binom n{k+1}=\binom{n+1}{k+1}$. Sorösszeg: $\sum_k\binom nk=2^n$. Váltakozó összeg: $\binom n0-\binom n1+\binom n2-\dots=0$ ($n\ge1$).`]
  ],
  method: "",
  examples: [
    { lvl: "emelt", title: "Kifejtés",
      q: R`Fejtsd ki: $(x-2)^4$.`,
      steps: [R`A Pascal-háromszög 4. sora: $1,4,6,4,1$.`, R`$a=x$, $b=-2$: $(x-2)^4=x^4+4x^3(-2)+6x^2(-2)^2+4x(-2)^3+(-2)^4$.`, R`$=x^4-8x^3+24x^2-32x+16$.`, R`Ellenőrzés $x=1$-gyel: bal oldal $(-1)^4=1$, jobb oldal $1-8+24-32+16=1$. ✓`],
      ans: R`$x^4-8x^3+24x^2-32x+16$` },
    { lvl: "emelt", title: "Konstans tag",
      q: R`Mi a konstans tag $\left(x^2+\dfrac1x\right)^9$ kifejtésében?`,
      steps: [R`Általános tag: $\binom9k(x^2)^{9-k}\left(\frac1x\right)^k=\binom9k x^{18-2k-k}=\binom9kx^{18-3k}$.`, R`Konstans tag: $18-3k=0$, azaz $k=6$.`, R`Együttható: $\binom96=\binom93=84$.`],
      ans: R`A konstans tag 84 (ez a 7. tag).` },
    { lvl: "emelt", title: "Pascal-háromszög azonossága",
      q: R`Igazold számolással, hogy $\binom nk+\binom n{k+1}=\binom{n+1}{k+1}$.`,
      steps: [R`$\binom nk+\binom n{k+1}=\dfrac{n!}{k!(n-k)!}+\dfrac{n!}{(k+1)!(n-k-1)!}$.`, R`Közös nevező $(k+1)!(n-k)!$: az első tört bővítése $(k+1)$-gyel, a másodiké $(n-k)$-val.`, R`$=\dfrac{n!\,[(k+1)+(n-k)]}{(k+1)!(n-k)!}=\dfrac{n!(n+1)}{(k+1)!(n-k)!}=\dfrac{(n+1)!}{(k+1)!\,(n-k)!}=\binom{n+1}{k+1}$.`],
      ans: R`Ezért a Pascal-háromszögben minden szám a fölötte lévő kettő összege.` }
  ],
  mistakes: [
    R`A negatív tag előjelét nem viszed a hatványba: $(x-2)^4$-ben $b=-2$, nem $2$.`,
    R`A $k$-adik tagnál $\binom nk$-t írsz, pedig az a $(k+1)$-edik tag együtthatója.`,
    R`$\left(\frac1x\right)^k$ kitevőjét pozitívnak veszed: ez $x^{-k}$.`
  ],
  check: R`<p>Helyettesíts $x=1$-et (vagy más könnyű számot) az eredeti kifejezésbe és a kifejtésbe: egyezniük kell. A Pascal-háromszög sorainak összege $2^n$ – ezzel a soraidat is ellenőrizheted.</p>`,
  practice: [
    { lvl: 1, q: R`Írd fel a Pascal-háromszög 6. sorát, és ellenőrizd az összegét!`,
      hints: [R`Az 5. sor: $1,5,10,10,5,1$.`],
      sol: R`$1,6,15,20,15,6,1$; összege $64=2^6$. ✓` },
    { lvl: 2, q: R`Mennyi $x^3$ együtthatója $(2x+1)^7$ kifejtésében?`,
      hints: [R`Általános tag: $\binom7k(2x)^{7-k}\cdot1^k$.`, R`$7-k=3$, tehát $k=4$.`],
      sol: R`$\binom74\cdot2^3=35\cdot8=280$.` },
    { lvl: 3, q: R`Mennyi a $\binom{10}{0}+\binom{10}{2}+\binom{10}{4}+\dots+\binom{10}{10}$ összeg?`,
      hints: [R`Írd fel $(1+1)^{10}$ és $(1-1)^{10}$ kifejtését.`, R`Add össze a kettőt.`],
      sol: R`$(1+1)^{10}=\sum\binom{10}k=1024$, $(1-1)^{10}=\sum(-1)^k\binom{10}k=0$. Összeadva a páratlan indexű tagok kiesnek: $2\sum_{k\text{ páros}}\binom{10}k=1024$, tehát az összeg $512$.` }
  ],
  summary: R`<ul><li>A kifejtésnek $n+1$ tagja van, és a tag sorszáma eggyel nagyobb, mint $k$.</li><li>Adott tagot vagy együtthatót az általános tagból keresel: a kitevőre írsz egyenletet.</li><li>Kis $n$-re a Pascal-háromszög sorából képlet nélkül is kifejtheted.</li></ul>`,
  cards: [
    [R`Binomiális tétel`, R`$(a+b)^n=\sum_{k=0}^n\binom nka^{n-k}b^k$`],
    [R`Pascal-háromszög képzési szabálya`, R`$\binom nk+\binom n{k+1}=\binom{n+1}{k+1}$`],
    [R`A Pascal-háromszög $n$-edik sorának összege`, R`$2^n$`],
    [R`Szimmetria`, R`$\binom nk=\binom n{n-k}$`]
  ],
  selfcheck: [
    [R`Hány tagja van $(a+b)^{12}$ kifejtésének?`, R`13.`],
    [R`Miért $2^n$ egy $n$ elemű halmaz részhalmazainak száma, a Pascal-háromszög szerint?`, R`$k$ elemű részhalmazból $\binom nk$ van, és $\sum_k\binom nk=(1+1)^n=2^n$.`]
  ],
  links: [["kombinatorika","A binomiális együttható jelentése: kiválasztások száma."],["eloszlasok","A binomiális eloszlás valószínűségei a binomiális tétel tagjai."],["algebrai-kifejezesek","Az $(a+b)^2$, $(a-b)^2$ nevezetes azonosságok a binomiális tétel speciális esetei."]]
},

{
  id: "grafok", topic: "t1", title: "Gráfok",
  blurb: "Pont, él, fokszám, a fokszámösszeg tétele, séta, út, kör, fa, teljes gráf, komplementer gráf, izomorfia.",
  reqs: ["1.4-K1","1.4-K2","1.4-K3","1.4-E1","1.4-E2","1.4-E3","1.4-E4"],
  goal: R`<p>Gráffal modellezhetsz ismeretségeket, mérkőzéseket, útvonalakat. Tudnod kell szituációkat <strong>gráffal szemléltetni</strong>, használni a pont, él, fokszám fogalmát és a <strong>fokszámösszeg = 2 · élszám</strong> összefüggést. Emelt szinten ehhez jön: többszörös él, hurokél, séta, körséta, út, kör, összefüggő, egyszerű, teljes gráf, fa, komplementer gráf, izomorf gráfok definíciója; az $n$ pontú teljes gráf élszáma; a fa pont- és élszáma közti összefüggés; és annak bizonyítása, hogy <strong>egyszerű gráfban van két azonos fokszámú pont</strong>.</p>`,
  concepts: [
    ["Gráf, pont, él, fokszám", R`A gráf pontokból és őket összekötő élekből áll. Egy pont fokszáma a belőle induló élvégek száma (a hurokél kettőt számít).`],
    ["Hurokél, többszörös él, egyszerű gráf", R`Hurokél: egy pontot önmagával köt össze. Többszörös él: két pont között több él. Egyszerű gráf: nincs benne sem hurokél, sem többszörös él.`],
    ["Séta, körséta, út, kör", R`Séta: élek egymáshoz csatlakozó sorozata (pontok, élek ismétlődhetnek). Körséta: zárt séta. Út: olyan séta, amelyben nincs ismétlődő pont. Kör: olyan zárt séta, amelyben él nem ismétlődik, és a kezdő- és végpont egybeesésén kívül pont sem ismétlődik (egyszerű gráfban legalább 3 éle van).`],
    ["Összefüggő gráf", R`Bármely két pontja között van út.`],
    ["Teljes gráf", R`Egyszerű gráf, amelyben bármely két pont össze van kötve. Az $n$ pontú teljes gráf éleinek száma $\binom n2=\dfrac{n(n-1)}2$.`],
    ["Fa", R`Összefüggő, körmentes gráf. Egy $n$ pontú fának pontosan $n-1$ éle van.`],
    ["Komplementer gráf", R`Ugyanazokon a pontokon azok az élek, amelyek az eredeti (egyszerű) gráfban nincsenek meg. A gráf és komplementere együtt a teljes gráfot adja.`],
    ["Izomorf gráfok", R`Két gráf izomorf, ha pontjaik kölcsönösen egyértelműen megfeleltethetők úgy, hogy két pont pontosan akkor szomszédos az egyikben, ha a megfelelőik a másikban.`],
    ["Fokszámösszeg tétele", R`Bármely gráfban a fokszámok összege az élek számának kétszerese. Következmény: a páratlan fokú pontok száma páros.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Kézfogások",
      q: R`Egy 8 fős társaságban mindenki mindenkivel egyszer kezet fog. Hány kézfogás történik?`,
      steps: [R`Gráf: pont = ember, él = kézfogás. Ez a 8 pontú teljes gráf.`, R`Minden pont fokszáma $7$, a fokszámösszeg $8\cdot7=56$.`, R`Élszám $=56:2=28$, vagy $\binom82=28$.`],
      ans: R`28 kézfogás.` },
    { lvl: "emelt", title: "Két azonos fokszámú pont",
      q: R`Bizonyítsd, hogy minden legalább kétpontú egyszerű gráfban van két azonos fokszámú pont.`,
      steps: [R`Legyen a pontok száma $n\ge2$. Egyszerű gráfban egy pont fokszáma $0,1,\dots,n-1$ lehet: ez $n$ lehetséges érték.`, R`A $0$ és az $n-1$ nem fordulhat elő egyszerre: ha valaki mindenkivel össze van kötve, akkor senki sem lehet izolált.`, R`Így a ténylegesen előforduló fokszámok legfeljebb $n-1$ különböző értéket vehetnek fel.`, R`$n$ pont, legfeljebb $n-1$ lehetséges érték: a skatulyaelv szerint két pontnak egyforma a fokszáma.`],
      ans: R`A skatulyaelvvel: $n$ pont, legfeljebb $n-1$ lehetséges fokszám.` }
  ],
  mistakes: [
    R`A fokszámösszeget egyenlőnek veszed az élszámmal – valójában a kétszerese.`,
    R`A hurokélet egyszer számolod a fokszámban; kettőt ér.`,
    R`Az út és a séta összekeverése: az útban nem ismétlődhet pont.`,
    R`Izomorfiánál csak az élszámot és a pontszámot nézed. Azonos fokszámsorozat is kell, de még az sem elég – a szomszédsági viszonyoknak is meg kell egyezniük.`
  ],
  check: R`<p>Rajzold le a gráfot, és számold meg külön a fokszámokat és az éleket: a fokszámösszegnek pontosan a kétszeresnek kell lennie. Fánál ellenőrizd: $n$ pont, $n-1$ él, és nincs kör.</p>`,
  practice: [
    { lvl: 1, q: R`Egy bajnokságon 10 csapat körmérkőzést játszik (mindenki mindenkivel egyszer). Hány mérkőzés lesz?`,
      hints: [R`10 pontú teljes gráf.`],
      sol: R`$\binom{10}2=45$ mérkőzés.` },
    { lvl: 2, q: R`Egy 7 pontú egyszerű gráfnak 15 éle van. Hány éle van a komplementerének?`,
      hints: [R`A gráf és komplementere együtt a teljes gráf.`],
      sol: R`$K_7$ élszáma $\binom72=21$, így a komplementernek $21-15=6$ éle van.` },
    { lvl: 2, q: R`Lehet-e egy 9 fős társaságban mindenkinek pontosan 3 ismerőse (az ismeretség kölcsönös)?`,
      hints: [R`Mennyi lenne a fokszámösszeg?`],
      sol: R`A fokszámösszeg $9\cdot3=27$ lenne, ami páratlan, de a fokszámösszeg mindig az élszám kétszerese, tehát páros. Nem lehet.` },
    { lvl: 3, q: R`Bizonyítsd, hogy egy $n$ pontú fának legalább két elsőfokú pontja (levele) van, ha $n\ge2$.`,
      hints: [R`Vegyél egy leghosszabb utat a fában.`, R`Mi lehet az út végpontjának szomszédja?`],
      sol: R`Vegyünk egy leghosszabb utat a fában, végpontjai $u$ és $v$ ($n\ge2$ és összefüggő, így van él, az út nem üres). Ha $u$-nak lenne az úton kívüli szomszédja, az utat meg lehetne hosszabbítani – ellentmondás. Ha $u$-nak lenne az úton lévő, de nem szomszédos szomszédja, kör keletkezne – ez fában nem lehet. Tehát $u$ foka 1, ugyanígy $v$-é is. Így legalább két levél van.` }
  ],
  summary: R`<ul><li>Gráffal ismeretségeket, mérkőzéseket, útvonalakat modellezel: először mindig azt döntsd el, mi a pont és mi az él.</li><li>Emelt szinten a definíciókat (séta, út, kör, fa, komplementer, izomorf gráf) pontosan kell tudnod, és bizonyítanod kell, hogy egyszerű gráfban van két azonos fokszámú pont.</li><li>A „nem létezik” válaszhoz indok kell: paritás, fokszám-korlát vagy skatulyaelv.</li></ul>`,
  cards: [
    [R`Fokszámösszeg tétele`, R`$\sum \deg(v)=2\cdot|E|$`],
    [R`$n$ pontú teljes gráf élszáma`, R`$\dfrac{n(n-1)}2$`],
    [R`$n$ pontú fa élszáma`, R`$n-1$`],
    [R`Fa definíciója`, R`Összefüggő, körmentes gráf.`],
    [R`Út és séta különbsége`, R`Az útban nem ismétlődik pont, a sétában igen.`],
    [R`Izomorf gráfok`, R`Pontjaik kölcsönösen egyértelműen megfeleltethetők úgy, hogy a szomszédság megmarad.`]
  ],
  selfcheck: [
    [R`Lehet-e egy gráfban pontosan 3 páratlan fokú pont?`, R`Nem, a páratlan fokú pontok száma mindig páros.`],
    [R`Egy 6 pontú, 5 élű gráf biztosan fa?`, R`Nem, csak ha összefüggő is (vagy körmentes is). Például egy háromszög + egy 3 pontú, 2 élű út nem összefüggő, 5 éle van, de nem fa.`]
  ],
  links: [["kombinatorika","A teljes gráf élszáma kombinációval számolható."],["bizonyitas","A gráfos bizonyítások gyakran skatulyaelvet vagy indirekt érvelést használnak."],["negyszog-sokszog",R`A sokszög átlóinak száma a teljes gráf élszámából következik: $\frac{n(n-1)}2-n$.`]]
}

);
})();


;

/* 2. témakör (első rész): Számelmélet, algebra – számok, műveletek, hatvány, gyök, logaritmus, kifejezések */
(function () {
const R = String.raw;
window.LESSONS.push(

{
  id: "arany-szazalek", topic: "t2", title: "Számolás, arányosság, százalék",
  blurb: "Műveleti azonosságok, biztos számolás számológéppel, egyenes és fordított arányosság, százalékláb és többlépéses változások.",
  reqs: ["2.1-K1","2.1-K2","2.7-K1","2.7-K2","2.7.1-K1"],
  goal: R`<p>Ezek alapozó, középszintű követelmények, de az emelt szintű feladatok II. részében szinte minden gyakorlati feladat épít rájuk (árváltozás, keverés, munkavégzés, méretarány). Tudnod kell <strong>biztosan számolni</strong> (számológéppel is), ismerni a <strong>műveleti azonosságokat</strong>, az <strong>egyenes és fordított arányosság</strong> definícióját és grafikonját, és magabiztosan <strong>százalékot számolni</strong>.</p>`,
  concepts: [
    ["Műveleti azonosságok", R`Kommutativitás: $a+b=b+a$, $ab=ba$. Asszociativitás: $(a+b)+c=a+(b+c)$, $(ab)c=a(bc)$. Disztributivitás: $a(b+c)=ab+ac$. Ezek miatt lehet zárójelet felbontani, kiemelni, „ügyesen” csoportosítani.`],
    ["Egyenes arányosság", R`$y$ egyenesen arányos $x$-szel, ha hányadosuk állandó: $\dfrac yx=k$, azaz $y=kx$ ($k\ne0$). Grafikonja origón átmenő egyenes (pozitív $x$-ekre félegyenes).`],
    ["Fordított arányosság", R`$y$ fordítottan arányos $x$-szel, ha szorzatuk állandó: $xy=k$, azaz $y=\dfrac kx$. Grafikonja hiperbola (gyakorlati feladatokban annak egyik ága).`],
    ["Százalék", R`$p\%=\dfrac p{100}$. Alap ($A$), százalékláb ($p$), százalékérték ($É$): $É=A\cdot\dfrac p{100}$.`],
    ["Változás szorzóval", R`$p\%$-os növekedés: szorzás $\left(1+\dfrac p{100}\right)$-zal; csökkenés: $\left(1-\dfrac p{100}\right)$-zal. Egymás utáni változásoknál a szorzók összeszorzódnak.`],
    ["Százalékpont", R`Két százalékos érték különbsége. Ha a kamat 4%-ról 5%-ra nő, az 1 százalékpontos, de 25%-os növekedés.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Áremelés, majd árcsökkentés",
      q: R`Egy termék árát 20%-kal megemelték, majd az új árat 20%-kal csökkentették. Hány százalékkal tér el a végső ár az eredetitől?`,
      steps: [R`Szorzók: $1{,}2$ és $0{,}8$.`, R`Teljes szorzó: $1{,}2\cdot0{,}8=0{,}96$.`, R`$0{,}96=1-0{,}04$, tehát 4%-kal kisebb.`, R`Itt érdemes megjegyezned: a két 20% nem „üti ki” egymást, mert más az alapjuk.`],
      ans: R`A végső ár 4%-kal alacsonyabb az eredetinél.` },
    { extra: true, lvl: "alap", title: "Visszaszámolás",
      q: R`Egy kabát 27%-os áfával 38 100 Ft. Mennyi a nettó (áfa nélküli) ára?`,
      steps: [R`Nettó $\cdot1{,}27=38\,100$.`, R`Nettó $=38\,100:1{,}27=30\,000$ Ft.`, R`Hibás út lenne $38\,100$ 27%-át levonni: ez $27\,813$ Ft-ot adna, mert az áfa a nettó árra vonatkozik.`],
      ans: R`30 000 Ft.` },
    { lvl: "emelt", title: "Fordított arányosság és vegyes feladat",
      q: R`6 egyformán dolgozó munkás egy munkát 12 nap alatt végez el. 4 nap után 2 további munkás csatlakozik. Hány nap alatt készül el a teljes munka?`,
      steps: [R`A munka mennyisége munkásnapban: $6\cdot12=72$.`, R`4 nap alatt elkészült $6\cdot4=24$ munkásnapnyi, maradt $48$.`, R`8 munkással a maradék $48:8=6$ nap (a munkások száma és az idő fordítottan arányos).`, R`Összesen $4+6=10$ nap.`],
      ans: R`10 nap alatt készül el.` }
  ],
  mistakes: [
    R`Egymás utáni százalékos változásokat összeadsz: $+20\%$ és $-20\%$ nem $0\%$.`,
    R`Visszaszámolásnál százalékot vonsz le osztás helyett.`,
    R`Összekevered a százalékpontot és a százalékot.`,
    R`Fordított arányosságnál „hármasszabállyal” egyenes arányként számolsz: több munkás → kevesebb idő!`
  ],
  check: R`<p>Becsüld meg előre az eredményt (nagyjából mennyi lehet), és nézd meg, reális-e. Visszaszámolásnál végezd el a műveletet előre is: $30\,000\cdot1{,}27=38\,100$ ✓.</p>`,
  practice: [
    { lvl: 1, q: R`Egy 45 000 Ft-os telefon árát 15%-kal csökkentik. Mennyi az új ár?`,
      hints: [R`A szorzó $0{,}85$.`], sol: R`$45\,000\cdot0{,}85=38\,250$ Ft.` },
    { lvl: 2, q: R`Egy város lakossága 3 éven át évente 2%-kal nőtt, majd 2 éven át évente 3%-kal csökkent. Összességében hány százalékkal változott? (Két tizedesjegyre kerekíts.)`,
      hints: [R`Teljes szorzó: $1{,}02^3\cdot0{,}97^2$.`],
      sol: R`$1{,}02^3\cdot0{,}97^2\approx1{,}061208\cdot0{,}9409\approx0{,}99849$. A lakosság kb. $0{,}15\%$-kal csökkent.` },
    { lvl: 3, q: R`Egy 40%-os alkoholtartalmú oldat 5 literéhez mennyi vizet kell önteni, hogy 25%-os legyen? És ha ehelyett 70%-os oldatot öntünk hozzá, mennyit kell, hogy 50%-os legyen?`,
      hints: [R`A tiszta alkohol mennyisége vízöntéskor nem változik: $5\cdot0{,}4=2$ liter.`, R`Második rész: $2+0{,}7x=0{,}5(5+x)$.`],
      sol: R`Víz: $2=0{,}25(5+x)$, így $5+x=8$, $x=3$ liter víz. Második: $2+0{,}7x=2{,}5+0{,}5x$, $0{,}2x=0{,}5$, $x=2{,}5$ liter 70%-os oldat. Ellenőrzés: $\dfrac{2+1{,}75}{7{,}5}=0{,}5$. ✓` }
  ],
  summary: R`<ul><li>A százalékok nem adhatók össze: minden változás a pillanatnyi értékre vonatkozik.</li><li>Visszafelé a szorzóval osztasz, nem százalékot vonsz le.</li><li>Százalékpont és százalék nem ugyanaz.</li></ul>`,
  cards: [
    [R`Egyenes arányosság`, R`$\dfrac yx=k$ állandó; $y=kx$`],
    [R`Fordított arányosság`, R`$x\cdot y=k$ állandó; $y=\dfrac kx$`],
    [R`$p\%$-os növekedés szorzója`, R`$1+\dfrac p{100}$`],
    [R`Százalékérték`, R`$É=A\cdot\dfrac p{100}$`],
    [R`Disztributivitás`, R`$a(b+c)=ab+ac$`]
  ],
  selfcheck: [
    [R`Ha egy ár 25%-kal nő, hány százalékos csökkenés hozza vissza az eredetire?`, R`$1{,}25\cdot x=1$, $x=0{,}8$, tehát 20%-os csökkenés.`],
    [R`Egyenes arányosság-e a négyzet oldala és területe?`, R`Nem: $t=a^2$, a hányados $a$ nem állandó.`]
  ],
  links: [["penzugy","A kamatos kamat ismételt százalékos növekedés."],["exp-log-egyenletek","Az exponenciális folyamatok ismétlődő százalékos változások."],["alapfuggvenyek","Az egyenes és fordított arányosság grafikonja: lineáris függvény és hiperbola."]]
},

{
  id: "oszthatosag", topic: "t2", title: "Oszthatóság és prímek",
  blurb: "Osztó, többszörös, prím, prímtényezős felbontás, lnko, lkkt, relatív prímek, oszthatósági szabályok, osztók száma, a számelmélet alaptétele.",
  reqs: ["2.2-K1","2.2-K2","2.2-K3","2.2-E1","2.2-E2","2.2.1-K1","2.2.1-E1","2.2.1-E2"],
  goal: R`<p>Tudnod kell az oszthatóság alapfogalmait, prímtényezőkre bontani, <strong>lnko-t és lkkt-t</strong> számolni (szöveges feladatban is), ismerni a <strong>relatív prím</strong> fogalmát és az oszthatósági szabályokat. Emelt szinten: kimondani a <strong>számelmélet alaptételét</strong>, bizonyítani, hogy <strong>végtelen sok prím</strong> van, összetett oszthatósági feladatokat megoldani és meghatározni a <strong>pozitív osztók számát</strong>.</p>`,
  concepts: [
    ["Osztó, többszörös", R`$a\mid b$ („$a$ osztója $b$-nek”), ha van olyan $k$ egész, hogy $b=k\cdot a$. Ekkor $b$ többszöröse $a$-nak.`],
    ["Prímszám, összetett szám", R`Prím az a pozitív egész, amelynek pontosan két pozitív osztója van (1 és önmaga). Az 1 nem prím és nem összetett. Összetett: 1-nél nagyobb, nem prím.`],
    ["Számelmélet alaptétele (emelt)", R`Minden 1-nél nagyobb egész szám felírható prímszámok szorzataként, és ez a felírás a tényezők sorrendjétől eltekintve egyértelmű.`],
    ["Legnagyobb közös osztó, legkisebb közös többszörös", R`$(a;b)$: a közös prímtényezők a <em>kisebbik</em> kitevőn. $[a;b]$: az összes előforduló prímtényező a <em>nagyobbik</em> kitevőn. Mindig igaz: $(a;b)\cdot[a;b]=a\cdot b$.`],
    ["Relatív prímek", R`$a$ és $b$ relatív prímek, ha $(a;b)=1$. Pl. $8$ és $15$. Ha $a\mid n$ és $b\mid n$ és relatív prímek, akkor $ab\mid n$.`],
    ["Oszthatósági szabályok", R`2, 5, 10: az utolsó jegy alapján. 4: az utolsó két jegyből álló szám osztható 4-gyel. 8: az utolsó három jegyből álló szám osztható 8-cal. $10^k$: az utolsó $k$ jegy 0. 3, 9: a számjegyösszeg osztható 3-mal, 9-cel. 6: osztható 2-vel és 3-mal.`],
    ["Pozitív osztók száma (emelt)", R`Ha $n=p_1^{\alpha_1}p_2^{\alpha_2}\cdots p_r^{\alpha_r}$, akkor a pozitív osztók száma $d(n)=(\alpha_1+1)(\alpha_2+1)\cdots(\alpha_r+1)$, mert minden prím kitevője $0$-tól $\alpha_i$-ig választható.`],
    ["Végtelen sok prímszám van (emelt)", R`Nincs legnagyobb prímszám: akármilyen véges listát írsz fel a prímekből, van olyan prím, amelyik kimaradt belőle.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Lnko és lkkt szöveges feladatban",
      q: R`Két busz egyszerre indul a végállomásról, az egyik 12, a másik 18 percenként. Mennyi idő múlva indulnak legközelebb egyszerre?`,
      steps: [R`Közös indulás akkor van, ha az eltelt idő mindkettő többszöröse: a legkisebb közös többszörös kell.`, R`$12=2^2\cdot3$, $18=2\cdot3^2$.`, R`$[12;18]=2^2\cdot3^2=36$.`],
      ans: R`36 perc múlva.` },
    { lvl: "emelt", title: "Osztók száma",
      q: R`Hány pozitív osztója van a 360-nak? Ebből hány páros?`,
      steps: [R`$360=2^3\cdot3^2\cdot5$.`, R`$d(360)=(3+1)(2+1)(1+1)=24$.`, R`Páros osztó: a 2 kitevője 1, 2 vagy 3 (3 lehetőség): $3\cdot3\cdot2=18$.`],
      ans: R`24 osztó, ebből 18 páros.` },
    { extra: true, lvl: "emelt", title: "Összetett oszthatóság",
      q: R`Bizonyítsd, hogy ha $n$ páratlan, akkor $8\mid n^2-1$.`,
      steps: [R`$n^2-1=(n-1)(n+1)$.`, R`Ha $n$ páratlan, $n-1$ és $n+1$ két szomszédos páros szám.`, R`Két szomszédos páros szám közül az egyik osztható 4-gyel, a másik 2-vel, így szorzatuk osztható $4\cdot2=8$-cal.`],
      ans: R`$(n-1)(n+1)$ két szomszédos páros szám szorzata, ezért osztható 8-cal.` }
  ],
  mistakes: [
    R`Az 1-et prímnek tekinted.`,
    R`Az lnko-nál a nagyobb kitevőt veszed (az az lkkt-hez kell).`,
    R`„Osztható 4-gyel és 6-tal, tehát 24-gyel” – hibás, mert 4 és 6 nem relatív prímek. Ellenpélda: 12.`,
    R`Az osztók számánál elfelejted, hogy a kitevő 0 is lehet, ezért $\alpha+1$ és nem $\alpha$ a tényező.`
  ],
  check: R`<p>Oszthatósági állításnál próbáld ki 2-3 konkrét számra – ha ott nem jön ki, a bizonyításod biztosan hibás.</p>`,
  practice: [
    { lvl: 1, q: R`Bontsd prímtényezőkre a 756-ot, és határozd meg $(756;588)$-at és $[756;588]$-at.`,
      hints: [R`$756=2^2\cdot3^3\cdot7$.`, R`$588=2^2\cdot3\cdot7^2$.`],
      sol: R`$756=2^2\cdot3^3\cdot7$, $588=2^2\cdot3\cdot7^2$. $(756;588)=2^2\cdot3\cdot7=84$, $[756;588]=2^2\cdot3^3\cdot7^2=5292$. Ellenőrzés: $84\cdot5292=444\,528=756\cdot588$. ✓` },
    { lvl: 2, q: R`Milyen számjegy állhat az $x$ helyén, ha a $\overline{52x4}$ négyjegyű szám osztható 12-vel?`,
      hints: [R`$12=3\cdot4$, relatív prímek.`, R`4-gyel: $\overline{x4}$ osztható 4-gyel. 3-mal: $5+2+x+4$ osztható 3-mal.`],
      sol: R`4-gyel osztható, ha $\overline{x4}$ osztható 4-gyel: $x\in\{0;2;4;6;8\}$. 3-mal: $11+x$ osztható 3-mal: $x\in\{1;4;7\}$. Közös: $x=4$. A szám $5244=12\cdot437$. ✓` },
    { lvl: 3, q: R`Melyik az a legkisebb pozitív egész, amelynek pontosan 12 pozitív osztója van?`,
      hints: [R`$12=12=6\cdot2=4\cdot3=3\cdot2\cdot2$ – ezek a lehetséges kitevő+1 felbontások.`, R`A nagyobb kitevő mindig a kisebb prímre kerüljön.`],
      sol: R`Lehetőségek: $p^{11}$: $2^{11}=2048$; $p^5q$: $2^5\cdot3=96$; $p^3q^2$: $2^3\cdot3^2=72$; $p^2qr$: $2^2\cdot3\cdot5=60$. A legkisebb a $60$ ($d(60)=3\cdot2\cdot2=12$ ✓).` }
  ],
  summary: R`<ul><li>Szöveges feladatban az „egyszerre, legközelebb újra” lkkt-t, a „legnagyobb egyforma részek” lnko-t kér.</li><li>Összetett osztónál relatív prím tényezőkre bontasz, és mindegyikre külön szabályt alkalmazol.</li><li>Végtelen sok prím van: indirekt úton bizonyítod (lásd a Bizonyítási módszerek leckét).</li></ul>`,
  cards: [
    [R`Számelmélet alaptétele`, R`Minden 1-nél nagyobb egész egyértelműen felírható prímek szorzataként (a sorrendtől eltekintve).`],
    [R`Pozitív osztók száma`, R`$n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}$ esetén $(\alpha_1+1)\cdots(\alpha_r+1)$`],
    [R`lnko és lkkt kapcsolata`, R`$(a;b)\cdot[a;b]=a\cdot b$`],
    [R`Oszthatóság 8-cal`, R`Az utolsó három jegyből álló szám osztható 8-cal.`],
    [R`Oszthatóság 9-cel`, R`A számjegyek összege osztható 9-cel.`]
  ],
  selfcheck: [
    [R`Relatív prímek-e a 35 és a 48?`, R`Igen: $35=5\cdot7$, $48=2^4\cdot3$, nincs közös prímtényező.`],
    [R`Miért van páratlan sok osztója egy négyzetszámnak?`, R`Mert minden kitevő páros, így minden $\alpha_i+1$ páratlan; páratlanok szorzata páratlan. (Másképp: az osztók párba állíthatók $d\leftrightarrow \frac nd$, kivéve $\sqrt n$-t.)`]
  ],
  links: [["bizonyitas","A végtelen sok prím indirekt bizonyítása és az indukciós oszthatósági bizonyítások."],["szamrendszerek","A helyiértékes írásmódra épülnek az oszthatósági szabályok."],["halmazok","Oszthatósági számlálás logikai szitával."]]
},

{
  id: "szamrendszerek", topic: "t2", title: "Számrendszerek",
  blurb: R`Helyiértékes írásmód, átváltás 10-es és $n$ alapú ($n\le9$) számrendszerek között, összeadás és kivonás $n$ alapú számrendszerben.`,
  reqs: ["2.2.2-K1","2.2.2-E1"],
  goal: R`<p>Tudnod kell a számokat <strong>átírni 10-es alapúból $n$ alapú ($n\le9$) számrendszerbe és viszont</strong>, és érteni a helyiértékes írásmódot.</p>`,
  concepts: [
    ["Helyiértékes írásmód", R`Egy számjegy értéke a helyétől függ. $n$ alapú számrendszerben a helyiértékek $n^0, n^1, n^2,\dots$, a számjegyek $0,1,\dots,n-1$. Például $2304_5=2\cdot5^3+3\cdot5^2+0\cdot5+4$.`],
    ["Átváltás 10-esbe", R`Szorozd minden jegyet a helyiértékével, és add össze.`],
    ["Átváltás $n$ alapúba", R`Ismételt maradékos osztás $n$-nel: a maradékok alulról felfelé olvasva adják a számjegyeket. (Vagy: a legnagyobb belefér helyiértéktől lefelé haladva.)`],
    ["Összeadás, kivonás $n$ alapban", R`Úgy, mint írásban 10-esben, de az átvitel $n$-nél történik: ha egy oszlop összege legalább $n$, leírod az $n$-nel csökkentett értéket és 1-et viszel; kivonásnál a kölcsön $n$-et ér.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "10-esből 7-esbe",
      q: R`Írd fel a 2026-ot 7-es számrendszerben.`,
      steps: [R`$2026:7=289$, maradék $3$.`, R`$289:7=41$, maradék $2$.`, R`$41:7=5$, maradék $6$.`, R`$5:7=0$, maradék $5$.`, R`Alulról felfelé: $5623_7$. Ellenőrzés: $5\cdot343+6\cdot49+2\cdot7+3=1715+294+14+3=2026$. ✓`],
      ans: R`$2026=5623_7$` },
    { lvl: "emelt", title: "Összeadás 5-ös számrendszerben",
      q: R`Végezd el 5-ös számrendszerben: $3421_5+1344_5$.`,
      steps: [R`Jobbról: $1+4=5=10_5$: leírok 0-t, viszek 1-et.`, R`$2+4+1=7=12_5$: leírok 2-t, viszek 1-et.`, R`$4+3+1=8=13_5$: leírok 3-at, viszek 1-et.`, R`$3+1+1=5=10_5$: leírok 0-t, viszek 1-et; végül leírom az 1-et.`, R`Eredmény: $10320_5$. Ellenőrzés 10-esben: $486+224=710$ és $10320_5=625+75+10=710$. ✓`],
      ans: R`$10320_5$` },
    { extra: true, lvl: "emelt", title: "Kivonás 6-os számrendszerben",
      q: R`Végezd el: $5203_6-1425_6$.`,
      steps: [R`Egyesek: $3-5$ nem megy, kölcsön ($6$): $9-5=4$.`, R`Hatosok: $0-1$ (kölcsön) $=-1$; újabb kölcsön: $-1+6-2=3$.`, R`Harminchatosok: $2-1=1$, $1-4$ nem megy, kölcsön: $7-4=3$.`, R`Kétszáztizenhatosok: $5-1-1=3$.`, R`Eredmény: $3334_6$. Ellenőrzés: $1155-377=778$, és $3\cdot216+3\cdot36+3\cdot6+4=778$. ✓`],
      ans: R`$3334_6$` }
  ],
  mistakes: [
    R`A maradékokat felülről lefelé olvasod össze – fordítva kell.`,
    R`$n$ alapú számban $n$ vagy nagyobb számjegyet írsz (pl. 5-ös számrendszerben „5”-öt).`,
    R`Az átvitelt 10-nél csinálod, nem $n$-nél.`
  ],
  check: R`<p>Mindig válts vissza 10-es számrendszerbe, és nézd meg, egyezik-e az eredeti számmal, illetve a 10-esben elvégzett művelet eredményével.</p>`,
  practice: [
    { lvl: 1, q: R`Írd fel a 100-at 3-as számrendszerben.`, hints: [R`$100:3=33$ maradék 1, $33:3=11$ maradék 0, …`],
      sol: R`$100=10201_3$. Ellenőrzés: $81+0+18+0+1=100$. ✓` },
    { lvl: 2, q: R`Melyik szám a nagyobb: $2110_3$ vagy $1022_4$?`, hints: [R`Váltsd mindkettőt 10-esbe.`],
      sol: R`$2110_3=54+9+3=66$, $1022_4=64+8+2=74$. A $1022_4$ a nagyobb.` },
    { lvl: 3, q: R`Melyik számrendszerben igaz, hogy $45+36=103$?`,
      hints: [R`Legyen az alap $n$; a jegyek miatt $n\ge7$.`, R`$(4n+5)+(3n+6)=n^2+3$.`],
      sol: R`$7n+11=n^2+3$, $n^2-7n-8=0$, $(n-8)(n+1)=0$, $n=8$. Ellenőrzés: $45_8=37$, $36_8=30$, $103_8=67$, és $37+30=67$. ✓` }
  ],
  summary: R`<ul><li>Emelt szinten $n$ alapban összeadni és kivonni is kell: az átvitel és a kölcsön $n$-et ér, nem 10-et.</li><li>Ismeretlen alapnál a helyiértékekből $n$-re egyenletet írsz; $n$ nagyobb a legnagyobb jegynél.</li><li>2-es és 4-es (8-as) alak között a bináris jegyek csoportosításával is válthatsz.</li></ul>`,
  cards: [
    [R`$\overline{a_ka_{k-1}\dots a_0}_n$ értéke`, R`$a_kn^k+a_{k-1}n^{k-1}+\dots+a_1n+a_0$`],
    [R`Átváltás $n$ alapúba`, R`Ismételt osztás $n$-nel; a maradékok fordított sorrendben.`],
    [R`Mennyi $1000_n$?`, R`$n^3$`]
  ],
  selfcheck: [
    [R`Mi a legnagyobb háromjegyű szám 4-es számrendszerben, 10-esben?`, R`$333_4=4^3-1=63$.`],
    [R`Páros-e $1101_2$? És $1101_3$?`, R`$1101_2=13$, páratlan. $1101_3=27+9+1=37$, páratlan.`]
  ],
  links: [["oszthatosag","Az oszthatósági szabályok a 10-es helyiértékes írásmódból következnek."],["szamtani-mertani","A helyiértékek mértani sorozatot alkotnak."]]
},

{
  id: "szamhalmazok", topic: "t2", title: "Számhalmazok",
  blurb: R`Számhalmazok felépítése, tizedestörtek, $\sqrt2$ irracionalitása, intervallumok, abszolútérték, normálalak, kerekítés, műveleti zártság.`,
  reqs: ["2.3-K1","2.3-E1","2.3-E2","2.3-E3","2.4-K1","2.4-K2","2.4-K3","2.4-K4","2.4-K5","2.4-K6","2.4-E1"],
  goal: R`<p>Tudnod kell definiálni a racionális és irracionális számokat és kapcsolatukat a tizedestörtekkel, ismerni a valós számkör felépítését, a számegyenest, az intervallumokat, az abszolútértéket, a normálalakot és a kerekítést. Emelt szinten: eldönteni, hogy $\sqrt n$ irracionális-e és tudni, mit jelent a <strong>műveletekre zárt</strong> számhalmaz.</p>`,
  concepts: [
    ["Számhalmazok", R`$\mathbb{N}$ természetes számok ($0,1,2,\dots$), $\mathbb{Z}$ egészek, $\mathbb{Q}$ racionálisak, $\mathbb{Q}^*$ irracionálisak, $\mathbb{R}$ valósak. $\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}$ és $\mathbb{R}=\mathbb{Q}\cup\mathbb{Q}^*$, $\mathbb{Q}\cap\mathbb{Q}^*=\emptyset$.`],
    ["Racionális szám", R`Felírható $\dfrac pq$ alakban, ahol $p\in\mathbb{Z}$, $q\in\mathbb{Z}\setminus\{0\}$. Tizedestört alakja véges vagy végtelen szakaszos.`],
    ["Irracionális szám", R`Valós szám, amely nem racionális. Tizedestört alakja végtelen, nem szakaszos. Példák: $\sqrt2$, $\pi$, $\lg3$.`],
    [R`Mikor irracionális $\sqrt n$? (emelt)`, R`Ha $n\in\mathbb{N}$, akkor $\sqrt n$ pontosan akkor racionális, ha $n$ négyzetszám; minden más esetben irracionális.`],
    ["Műveletekre zártság (emelt)", R`Egy halmaz zárt egy műveletre, ha bármely két elemén elvégezve a műveletet az eredmény is a halmazban van. $\mathbb{N}$ zárt az összeadásra, szorzásra, de nem a kivonásra. $\mathbb{Q}$ zárt a négy alapműveletre (nullával osztás kivételével). $\mathbb{Q}^*$ semmelyikre sem: $\sqrt2+(-\sqrt2)=0$, $\sqrt2\cdot\sqrt2=2$.`],
    ["Intervallumok", R`Zárt: $[a;b]=\{x\mid a\le x\le b\}$. Nyílt: $]a;b[$. Félig nyílt: $[a;b[$, $]a;b]$. Végtelen: $[a;\infty[$, $]-\infty;b[$ – a végtelennél mindig nyílt a zárójel.`],
    ["Abszolútérték", R`$|a|=a$, ha $a\ge0$, és $|a|=-a$, ha $a<0$. Szemléletesen: a szám távolsága a 0-tól a számegyenesen; $|a-b|$ az $a$ és $b$ távolsága.`],
    ["Normálalak", R`$a\cdot10^k$, ahol $1\le|a|<10$ és $k\in\mathbb{Z}$. Pl. $0{,}000\,345=3{,}45\cdot10^{-4}$.`]
  ],
  method: "",
  examples: [
    { extra: true, lvl: "emelt", title: "Szakaszos tizedestört",
      q: R`Írd fel közönséges tört alakban: $0{,}1\dot{6}$ (azaz $0{,}1666\dots$) és $2{,}\dot3\dot6$ (azaz $2{,}3636\dots$).`,
      steps: [R`$x=0{,}1666\dots$; $10x=1{,}666\dots$; $100x=16{,}666\dots$`, R`$100x-10x=15$, $x=\dfrac{15}{90}=\dfrac16$.`, R`$y=2{,}3636\dots$; $100y=236{,}3636\dots$; $100y-y=234$, $y=\dfrac{234}{99}=\dfrac{26}{11}$.`, R`Ellenőrzés: $26:11=2{,}3636\dots$ ✓`],
      ans: R`$\dfrac16$ és $\dfrac{26}{11}$.` },
    { lvl: "emelt", title: R`$\sqrt2$ irracionalitása`,
      q: R`Bizonyítsd, hogy $\sqrt2$ irracionális.`,
      steps: [R`Indirekt: tegyük fel, hogy $\sqrt2=\dfrac pq$, ahol $p,q$ pozitív egészek és a tört tovább nem egyszerűsíthető.`, R`Négyzetre emelve: $2q^2=p^2$. Tehát $p^2$ páros, így $p$ is páros (páratlan szám négyzete páratlan): $p=2k$.`, R`Visszahelyettesítve: $2q^2=4k^2$, $q^2=2k^2$, tehát $q$ is páros.`, R`De akkor $\frac pq$ egyszerűsíthető 2-vel – ellentmondás. Tehát $\sqrt2$ irracionális.`],
      ans: R`Indirekt bizonyítással: $p$ és $q$ is páros lenne, ellentmondva az egyszerűsíthetetlenségnek.` },
    { lvl: "alap", title: "Abszolútérték és intervallum",
      q: R`Ábrázold a számegyenesen és add meg intervallummal: $\{x\in\mathbb{R}\mid |x-3|\le2\}$.`,
      steps: [R`$|x-3|$ az $x$ távolsága a 3-tól.`, R`A 3-tól legfeljebb 2 távolságra lévő számok: $1\le x\le5$.`],
      ans: R`$[1;5]$` },
    { extra: true, lvl: "alap", title: "Normálalak és kerekítés",
      q: R`A Föld tömege kb. $5{,}97\cdot10^{24}$ kg, a Holdé $7{,}35\cdot10^{22}$ kg. Hányszorosa a Föld tömege a Holdénak? Az eredményt egészre kerekítsd.`,
      steps: [R`$\dfrac{5{,}97\cdot10^{24}}{7{,}35\cdot10^{22}}=\dfrac{5{,}97}{7{,}35}\cdot10^2\approx0{,}8122\cdot100=81{,}22$.`, R`Egészre kerekítve: 81.`],
      ans: R`Kb. 81-szerese.` }
  ],
  mistakes: [
    R`Azt hiszed, két irracionális szám összege mindig irracionális. Ellenpélda: $\sqrt2+(2-\sqrt2)=2$.`,
    R`A $0{,}\dot9$-t kisebbnek gondolod 1-nél. Valójában $0{,}\dot9=1$.`,
    R`$|x|$-et „mindig $x$-nek pozitív előjellel” olvasod: $|-a|$ nem mindig $a$ (ha $a<0$, akkor $-a$).`,
    R`A $\sqrt2$-es bizonyításban kihagyod, hogy a tört <em>egyszerűsíthetetlen</em> – enélkül nincs ellentmondás.`,
    R`Normálalakban $12\cdot10^3$-at írsz; a mantissza $1$ és $10$ közé kell essen: $1{,}2\cdot10^4$.`
  ],
  check: R`<p>Szakaszos tizedestörtnél oszd el a számlálót a nevezővel (számológéppel), és nézd meg, visszakapod-e a tizedestörtet. Intervallumnál próbálj ki egy belső pontot és a végpontokat.</p>`,
  practice: [
    { lvl: 1, q: R`Melyik halmazba tartoznak: $-7$, $\frac{12}4$, $\sqrt{16}$, $\sqrt{12}$, $0{,}\dot3$, $\pi$? (A legszűkebbet add meg.)`,
      hints: [R`$\frac{12}4=3$, $\sqrt{16}=4$.`, R`$12$ nem négyzetszám.`],
      sol: R`$-7\in\mathbb{Z}$, $\frac{12}4=3\in\mathbb{N}$, $\sqrt{16}=4\in\mathbb{N}$, $\sqrt{12}\in\mathbb{Q}^*$, $0{,}\dot3=\frac13\in\mathbb{Q}$, $\pi\in\mathbb{Q}^*$.` },
    { lvl: 2, q: R`Írd fel tört alakban: $0{,}2\dot4\dot5$ (azaz $0{,}24545\dots$).`,
      hints: [R`$10x=2{,}4545\dots$, $1000x=245{,}4545\dots$`],
      sol: R`$1000x-10x=243$, $x=\dfrac{243}{990}=\dfrac{27}{110}$. Ellenőrzés: $27:110=0{,}24545\dots$ ✓` },
    { lvl: 3, q: R`Bizonyítsd, hogy $\sqrt3$ irracionális, és hogy $1+\sqrt3$ is irracionális.`,
      hints: [R`Ugyanúgy, mint $\sqrt2$-nél: $3q^2=p^2$, tehát $3\mid p$.`, R`Ha $1+\sqrt3=r$ racionális lenne, akkor $\sqrt3=r-1$ is racionális lenne.`],
      sol: R`Tegyük fel, $\sqrt3=\frac pq$ egyszerűsíthetetlen. $3q^2=p^2$, így $3\mid p^2$, és mivel 3 prím, $3\mid p$: $p=3k$. Ekkor $3q^2=9k^2$, $q^2=3k^2$, így $3\mid q$. Ellentmondás. Ha $1+\sqrt3=r\in\mathbb{Q}$ lenne, akkor $\sqrt3=r-1\in\mathbb{Q}$ (mert $\mathbb{Q}$ zárt a kivonásra) – ellentmondás. Tehát $1+\sqrt3$ irracionális.` }
  ],
  summary: R`<ul><li>Emelt szinten bizonyítanod kell, hogy $\sqrt2$ irracionális, és szakaszos tizedestörtet közönséges törtté kell alakítanod.</li><li>Halmazba sorolás előtt egyszerűsíts, és a legszűkebb halmazt add meg.</li><li>Abszolútértékes feltételt távolságként olvass, és ábrázold számegyenesen.</li><li>Nagyon nagy vagy kicsi számokkal normálalakban számolj.</li></ul>`,
  cards: [
    [R`Racionális szám definíciója`, R`$\frac pq$ alakban felírható, $p\in\mathbb{Z}$, $q\in\mathbb{Z}\setminus\{0\}$.`],
    [R`Abszolútérték definíciója`, R`$|a|=a$, ha $a\ge0$; $|a|=-a$, ha $a<0$.`],
    [R`Normálalak`, R`$a\cdot10^k$, $1\le|a|<10$, $k\in\mathbb{Z}$.`],
    [R`Zárt halmaz egy műveletre`, R`A halmaz bármely két elemén elvégzett művelet eredménye is a halmazban van.`],
    [R`$\sqrt2$ irracionalitásának lényege`, R`$\sqrt2=\frac pq$ egyszerűsíthetetlen → $p$ és $q$ is páros → ellentmondás.`]
  ],
  selfcheck: [
    [R`Zárt-e $\mathbb{Z}$ az osztásra?`, R`Nem: $1:2=\frac12\notin\mathbb{Z}$.`],
    [R`Mennyi $|\sqrt5-3|$?`, R`$\sqrt5<3$, ezért $3-\sqrt5$.`],
    [R`Kerekítsd 3,4562-t századokra és a 47 350-et ezresekre!`, R`$3{,}46$ és $47\,000$.`]
  ],
  links: [["szamossag",R`$\mathbb{Q}$ megszámlálható, $\mathbb{R}$ nem.`],["bizonyitas",R`$\sqrt2$ irracionalitása az indirekt bizonyítás mintapéldája.`],["magasabb-gyokos","Abszolútértékes egyenletek."],["hatvany-gyok","A normálalak 10 hatványaival dolgozik."]]
},

{
  id: "hatvany-gyok", topic: "t2", title: "Hatvány és gyök",
  blurb: "A hatványfogalom kiterjesztése (permanencia elv), azonosságok és bizonyításuk, $n$-edik gyök, gyökvonás azonosságai.",
  reqs: ["2.5-K1","2.5-K2","2.5-K3","2.5-K4","2.5-K5","2.5-E1","2.5-E2","2.5-E3","2.5-E4","2.5-E5"],
  goal: R`<p>A hatványozás és a gyökvonás azonosságai nélkül nincs exponenciális, logaritmusos és gyökös egyenlet. Tudnod kell a hatványt <strong>racionális kitevőre</strong> értelmezni, az azonosságokat használni és <strong>konkrét alapra, pozitív egész kitevőre bizonyítani</strong>, a négyzetgyök azonosságait alkalmazni, az <strong>$n$-edik gyököt</strong> definiálni. Emelt szinten: a <strong>permanencia elv</strong>, az <strong>irracionális kitevőjű hatvány</strong> szemléletes értelmezése, az azonosságok bizonyítása <strong>egész kitevőre</strong>, a négyzetgyökvonás azonosságainak bizonyítása és az általános gyökvonási azonosságok. A szóbelin az 5. tétel.</p>`,
  concepts: [
    ["Pozitív egész kitevő", R`$a^n=\underbrace{a\cdot a\cdots a}_{n\text{ tényező}}$, ha $n\ge2$; $a^1=a$.`],
    ["Permanencia elv (emelt)", R`Egy fogalom kiterjesztésekor úgy definiáljuk az új eseteket, hogy a korábbi azonosságok érvényben maradjanak. Ebből adódik: $a^0=1$ ($a\neq0$), $a^{-n}=\dfrac1{a^n}$, $a^{\frac pq}=\sqrt[q]{a^p}$ ($a>0$).`],
    ["Hatványozás azonosságai", R`$a^n\cdot a^m=a^{n+m}$; $\dfrac{a^n}{a^m}=a^{n-m}$; $(a^n)^m=a^{nm}$; $(ab)^n=a^nb^n$; $\left(\dfrac ab\right)^n=\dfrac{a^n}{b^n}$.`],
    ["$n$-edik gyök", R`Ha $n$ páros és $a\ge0$: $\sqrt[n]a$ az a nemnegatív szám, amelynek $n$-edik hatványa $a$. Ha $n$ páratlan: $\sqrt[n]a$ az az (egyetlen) valós szám, amelynek $n$-edik hatványa $a$ (negatív $a$-ra is).`],
    ["Négyzetgyök azonosságai", R`$a,b\ge0$ esetén $\sqrt{ab}=\sqrt a\sqrt b$; $b>0$ esetén $\sqrt{\dfrac ab}=\dfrac{\sqrt a}{\sqrt b}$; és $\sqrt{a^2}=|a|$ minden valós $a$-ra.`],
    ["Gyökvonás azonosságai (emelt)", R`Nemnegatív $a,b$ esetén: $\sqrt[n]{ab}=\sqrt[n]a\sqrt[n]b$; $\sqrt[n]{\frac ab}=\frac{\sqrt[n]a}{\sqrt[n]b}$ ($b>0$); $(\sqrt[n]a)^k=\sqrt[n]{a^k}$; $\sqrt[k]{\sqrt[n]a}=\sqrt[nk]a$; $\sqrt[n]{a^m}=\sqrt[nk]{a^{mk}}$.`],
    ["Irracionális kitevő (emelt)", R`$2^{\sqrt2}$ értelmezése: $\sqrt2$-t racionális számokkal közelítjük alulról és felülről ($1{,}4<\sqrt2<1{,}5$; $1{,}41<\sqrt2<1{,}42$…), és $2^{\sqrt2}$ az a szám, amely a $2^{1{,}4},2^{1{,}41},\dots$ és a $2^{1{,}5},2^{1{,}42},\dots$ közé esik. ($a>0$ esetén értelmezzük.)`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Törtkitevő",
      q: R`Számítsd ki: $8^{\frac23}$, $27^{-\frac23}$, $\left(\frac{16}{81}\right)^{-\frac34}$.`,
      steps: [R`$8^{\frac23}=(\sqrt[3]8)^2=2^2=4$.`, R`$27^{-\frac23}=\dfrac1{(\sqrt[3]{27})^2}=\dfrac19$.`, R`$\left(\frac{16}{81}\right)^{-\frac34}=\left(\frac{81}{16}\right)^{\frac34}=\left(\frac32\right)^3=\frac{27}8$.`],
      ans: R`$4$, $\frac19$, $\frac{27}8$.` },
    { lvl: "emelt", title: "Azonosság bizonyítása negatív kitevőre",
      q: R`Bizonyítsd, hogy $a^n\cdot a^m=a^{n+m}$ akkor is igaz, ha $n>0$ és $m<0$ egészek ($a\ne0$).`,
      steps: [R`Legyen $m=-k$, $k>0$. Ekkor $a^n\cdot a^{-k}=\dfrac{a^n}{a^k}$ (a negatív kitevő definíciója szerint).`, R`Ha $n>k$: a törtből $k$ tényezővel egyszerűsítve $a^{n-k}=a^{n+m}$.`, R`Ha $n=k$: $\frac{a^n}{a^n}=1=a^0=a^{n+m}$.`, R`Ha $n<k$: egyszerűsítés után $\dfrac1{a^{k-n}}=a^{-(k-n)}=a^{n-k}=a^{n+m}$.`],
      ans: R`Mindhárom esetben $a^{n+m}$ adódik.` },
    { extra: true, lvl: "emelt", title: "Négyzetgyök azonosságának bizonyítása",
      q: R`Bizonyítsd, hogy $a,b\ge0$ esetén $\sqrt{ab}=\sqrt a\cdot\sqrt b$.`,
      steps: [R`$\sqrt a\cdot\sqrt b\ge0$, mert két nemnegatív szám szorzata.`, R`$\left(\sqrt a\cdot\sqrt b\right)^2=(\sqrt a)^2(\sqrt b)^2=ab$ (a $(xy)^2=x^2y^2$ azonosság miatt).`, R`Tehát $\sqrt a\sqrt b$ olyan nemnegatív szám, amelynek a négyzete $ab$ – a definíció szerint ez épp $\sqrt{ab}$.`],
      ans: R`A négyzetgyök definíciója szerint igazoltuk.` },
    { extra: true, lvl: "emelt", title: "Gyökös kifejezés egyszerűsítése",
      q: R`Hozd egyszerűbb alakra ($x>0$): $\dfrac{\sqrt[3]{x^2}\cdot\sqrt x}{\sqrt[6]{x}}$.`,
      steps: [R`Törtkitevőkkel: $\dfrac{x^{2/3}\cdot x^{1/2}}{x^{1/6}}$.`, R`Kitevők: $\frac23+\frac12-\frac16=\frac46+\frac36-\frac16=1$.`],
      ans: R`$x$` }
  ],
  mistakes: [
    R`$(a+b)^2=a^2+b^2$ – hibás! Az azonosságok szorzatra és hányadosra vonatkoznak, összegre nem.`,
    R`$\sqrt{a+b}=\sqrt a+\sqrt b$ – szintén hibás (pl. $\sqrt{9+16}=5\ne7$).`,
    R`$\sqrt{x^2}=x$ – csak $x\ge0$-ra igaz; általában $|x|$.`,
    R`$a^{-n}$-t negatív számnak gondolod: $2^{-3}=\frac18>0$.`,
    R`$(-8)^{\frac13}$: törtkitevőt csak pozitív alapra értelmezünk (a $\sqrt[3]{-8}=-2$ viszont létezik).`
  ],
  check: R`<p>Helyettesíts be egy konkrét értéket (pl. $x=4$ vagy $x=64$) az eredeti és az egyszerűsített kifejezésbe; számológéppel nézd meg, egyeznek-e.</p>`,
  practice: [
    { lvl: 1, q: R`Számítsd ki: $\left(\dfrac{2^{-3}\cdot4^2}{8^{-1}}\right)^{2}$.`,
      hints: [R`Minden számot írj 2 hatványaként: $4^2=2^4$, $8^{-1}=2^{-3}$.`],
      sol: R`$\dfrac{2^{-3}\cdot2^4}{2^{-3}}=2^{-3+4+3}=2^4$; négyzete $2^8=256$.` },
    { lvl: 2, q: R`Írd fel egyszerűbb alakban: $\sqrt{50}+\sqrt{18}-2\sqrt{8}$ és $\dfrac{6}{\sqrt3}$.`,
      hints: [R`Vigyél ki a gyökjel alól: $\sqrt{50}=5\sqrt2$.`, R`Gyöktelenítés: bővíts $\sqrt3$-mal.`],
      sol: R`$5\sqrt2+3\sqrt2-4\sqrt2=4\sqrt2$. $\dfrac6{\sqrt3}=\dfrac{6\sqrt3}3=2\sqrt3$.` },
    { lvl: 2, q: R`Gyöktelenítsd a nevezőt: $\dfrac{4}{\sqrt5-1}$.`,
      hints: [R`Bővíts a „konjugálttal”: $\sqrt5+1$.`, R`$(\sqrt5-1)(\sqrt5+1)=5-1$.`],
      sol: R`$\dfrac{4(\sqrt5+1)}{5-1}=\sqrt5+1$.` },
    { lvl: 3, q: R`Melyik a nagyobb: $\sqrt[3]{3}$ vagy $\sqrt{2}$? Indokold számológép nélkül!`,
      hints: [R`Emeld mindkettőt olyan hatványra, hogy egész számok jöjjenek ki: a 6. hatványra.`],
      sol: R`$(\sqrt[3]3)^6=3^2=9$, $(\sqrt2)^6=2^3=8$. Mivel mindkettő pozitív és a hatodik hatványozás pozitív számokon szigorúan növekvő, $\sqrt[3]3>\sqrt2$.` }
  ],
  summary: R`<ul><li>Emelt szinten a permanencia elvvel indokolod, mit jelent a nulla, a negatív és a törtkitevő.</li><li>Az azonosságokat pozitív egész kitevőre a definícióból, egész kitevőre esetszétválasztással bizonyítod (5. tétel).</li><li>Gyökös kifejezést törtkitevős alakban egyszerűsíts, a végén írd vissza a kért alakba.</li></ul>`,
  cards: [
    [R`$a^0$, $a^{-n}$, $a^{p/q}$`, R`$1$; $\dfrac1{a^n}$; $\sqrt[q]{a^p}$ ($a>0$)`],
    [R`Hatványozás azonosságai`, R`$a^na^m=a^{n+m}$, $\frac{a^n}{a^m}=a^{n-m}$, $(a^n)^m=a^{nm}$, $(ab)^n=a^nb^n$`],
    [R`$\sqrt{a^2}$`, R`$|a|$`],
    [R`Gyök a gyökből`, R`$\sqrt[k]{\sqrt[n]a}=\sqrt[nk]a$`],
    [R`Permanencia elv`, R`A fogalom kiterjesztésekor a régi azonosságok érvényben maradnak.`]
  ],
  selfcheck: [
    [R`Miért kell $a^0=1$-nek lennie a permanencia elv szerint?`, R`Mert $\frac{a^n}{a^n}=1$, és az azonosság szerint $\frac{a^n}{a^n}=a^{n-n}=a^0$.`],
    [R`Létezik-e $\sqrt[4]{-16}$? És $\sqrt[3]{-27}$?`, R`$\sqrt[4]{-16}$ nem létezik (páros gyök negatív számból), $\sqrt[3]{-27}=-3$.`]
  ],
  links: [["logaritmus","A logaritmus a hatványozás „megfordítása”, azonosságai a hatványozáséiból következnek."],["exp-log-egyenletek","Exponenciális egyenletekhez az azonosságok kellenek."],["alapfuggvenyek","A hatványfüggvények és a négyzetgyökfüggvény."],["algebrai-kifejezesek","Gyöktelenítés a nevezetes azonossággal."]]
},

{
  id: "logaritmus", topic: "t2", title: "Logaritmus",
  blurb: "A logaritmus definíciója, számolás 10-es alapú logaritmussal, a szorzat, hányados, hatvány logaritmusa, áttérés más alapra – bizonyításokkal.",
  reqs: ["2.5-K6","2.5-K7","2.5-E6","2.5-E7"],
  goal: R`<p>Tudnod kell <strong>definiálni a logaritmust</strong> és használni feladatokban, és bármilyen alapú logaritmust kiszámolni a 10-es alapú (lg) segítségével. Emelt szinten <strong>ismerned, bizonyítanod és alkalmaznod</strong> kell a szorzat, hányados és hatvány logaritmusára vonatkozó azonosságokat és a <strong>más alapra való áttérés</strong> szabályát.</p>`,
  concepts: [
    ["Definíció", R`Legyen $a>0$, $a\ne1$, $b>0$. $\log_ab$ az a kitevő, amelyre $a$-t emelve $b$-t kapunk: $a^{\log_ab}=b$.`],
    ["Jelölések", R`$\lg b=\log_{10}b$ (tízes alapú), $\ln b=\log_eb$ (természetes alapú, $e\approx2{,}718$).`],
    ["Azonosságok (emelt)", R`$x,y>0$: $\log_a(xy)=\log_ax+\log_ay$; $\log_a\dfrac xy=\log_ax-\log_ay$; $\log_a x^k=k\log_ax$ ($k\in\mathbb{R}$).`],
    ["Áttérés más alapra (emelt)", R`$\log_ab=\dfrac{\log_cb}{\log_ca}$ ($c>0$, $c\ne1$). Speciálisan: $\log_ab=\dfrac{\lg b}{\lg a}$ – így számolsz számológéppel.`],
    ["Speciális értékek", R`$\log_a1=0$, $\log_aa=1$, $\log_aa^k=k$.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Definíció alkalmazása",
      q: R`Számítsd ki: $\log_2 32$, $\log_3\dfrac19$, $\log_{\frac12}8$, $\lg0{,}001$.`,
      steps: [R`$2^5=32$, tehát $\log_232=5$.`, R`$3^{-2}=\frac19$, tehát $-2$.`, R`$\left(\frac12\right)^{-3}=8$, tehát $-3$.`, R`$10^{-3}=0{,}001$, tehát $-3$.`],
      ans: R`$5$, $-2$, $-3$, $-3$.` },
    { extra: true, lvl: "alap", title: "Számológéppel",
      q: R`Számítsd ki $\log_2 12$ értékét négy tizedesjegyre.`,
      steps: [R`$\log_212=\dfrac{\lg12}{\lg2}\approx\dfrac{1{,}07918}{0{,}30103}\approx3{,}5850$.`, R`Ellenőrzés: $2^{3{,}585}\approx12{,}0$. ✓`],
      ans: R`$\approx3{,}5850$` },
    { lvl: "emelt", title: "Azonosságok együtt",
      q: R`Számítsd ki: $\log_6 9+2\log_6 2$ és $\log_4 27\cdot\log_9 16$.`,
      steps: [R`$2\log_62=\log_64$, így $\log_69+\log_64=\log_636=2$.`, R`$\log_427=\dfrac{\lg27}{\lg4}=\dfrac{3\lg3}{2\lg2}$, $\log_916=\dfrac{4\lg2}{2\lg3}$.`, R`Szorzatuk: $\dfrac{3\lg3}{2\lg2}\cdot\dfrac{4\lg2}{2\lg3}=\dfrac{12}4=3$.`],
      ans: R`$2$ és $3$.` }
  ],
  mistakes: [
    R`$\log_a(x+y)=\log_ax+\log_ay$ – hibás! Az azonosság szorzatra szól.`,
    R`$\dfrac{\log_ax}{\log_ay}=\log_a\dfrac xy$ – hibás! A hányados logaritmusa különbség, a logaritmusok hányadosa áttérést jelent: $\frac{\log_ax}{\log_ay}=\log_yx$.`,
    R`$\log_ax^2=2\log_ax$ csak $x>0$-ra igaz; ha $x$ negatív is lehet, $2\log_a|x|$.`,
    R`Az értelmezési feltételek kihagyása: alap pozitív és nem 1, argumentum pozitív.`
  ],
  check: R`<p>Számológéppel is kiszámolhatod a kifejezés két oldalát.</p>`,
  practice: [
    { lvl: 1, q: R`Mennyi $\log_5125$, $\log_7 1$, $\log_4 2$, $\lg\sqrt{10}$?`, hints: [R`Írd fel a számot az alap hatványaként.`],
      sol: R`$3$; $0$; $\frac12$ (mert $4^{1/2}=2$); $\frac12$.` },
    { lvl: 2, q: R`Fejezd ki $\lg a$, $\lg b$, $\lg c$ segítségével: $\lg\dfrac{a^3\sqrt b}{c^2}$ ($a,b,c>0$).`,
      hints: [R`Hányados → különbség, szorzat → összeg, hatvány → szorzó.`],
      sol: R`$3\lg a+\frac12\lg b-2\lg c$.` },
    { lvl: 3, q: R`Bizonyítsd, hogy $\log_ab\cdot\log_ba=1$ ($a,b>0$, $a,b\neq1$), és számítsd ki: $\log_2 3\cdot\log_3 4\cdot\log_4 5\cdots\log_{31}32$.`,
      hints: [R`Térj át 10-es alapra mindkét tényezőben.`, R`A szorzatban minden lg egyszer a számlálóban, egyszer a nevezőben szerepel – kivéve az elsőt és az utolsót.`],
      sol: R`$\log_ab\cdot\log_ba=\frac{\lg b}{\lg a}\cdot\frac{\lg a}{\lg b}=1$. A szorzat: $\frac{\lg3}{\lg2}\cdot\frac{\lg4}{\lg3}\cdots\frac{\lg32}{\lg31}=\frac{\lg32}{\lg2}=\log_232=5$.` }
  ],
  summary: R`<ul><li>Emelt szinten az azonosságokat és az áttérést bizonyítani is kell: mind a hatványozás azonosságaiból és az exponenciális függvény kölcsönös egyértelműségéből következik.</li><li>Logaritmusok összegét, különbségét és szorzóját csak azonos alapnál vonhatod össze; különböző alapnál előbb térj át.</li><li>Minden logaritmusnál előbb írd fel a feltételeket, a végén hatványozással ellenőrizz.</li></ul>`,
  cards: [
    [R`A logaritmus definíciója`, R`$a^{\log_ab}=b$ ($a>0$, $a\neq1$, $b>0$)`],
    [R`Szorzat logaritmusa`, R`$\log_a(xy)=\log_ax+\log_ay$`],
    [R`Hányados logaritmusa`, R`$\log_a\frac xy=\log_ax-\log_ay$`],
    [R`Hatvány logaritmusa`, R`$\log_ax^k=k\log_ax$`],
    [R`Áttérés más alapra`, R`$\log_ab=\dfrac{\log_cb}{\log_ca}$`]
  ],
  selfcheck: [
    [R`Miért nem lehet a logaritmus alapja 1?`, R`Mert $1^c=1$ minden $c$-re: $b\ne1$-re nincs megoldás, $b=1$-re végtelen sok – nem lenne egyértelmű.`],
    [R`Mennyi $10^{\lg7}$ és $\lg10^7$?`, R`Mindkettő 7.`]
  ],
  links: [["hatvany-gyok","A logaritmus azonosságai a hatványozás azonosságaiból következnek."],["exp-log-egyenletek","Logaritmusos és exponenciális egyenletek."],["alapfuggvenyek","A logaritmusfüggvény az exponenciális függvény inverze."],["fuggveny-fogalom","Az inverzfüggvény fogalma."]]
},

{
  id: "algebrai-kifejezesek", topic: "t2", title: "Algebrai kifejezések",
  blurb: "Polinom foka, rendezett alak, kiemelés, nevezetes azonosságok, $a^n-b^n$ és $a^{2n+1}+b^{2n+1}$ szorzattá alakítása, algebrai törtek.",
  reqs: ["2.6-E1","2.6.1-K1","2.6.1-K2","2.6.1-E1"],
  goal: R`<p>Tudnod kell alkalmazni az <strong>$(a+b)^2$, $(a-b)^2$, $a^2-b^2$</strong> kifejtését és szorzattá alakítását, algebrai kifejezéseket egyszerűsíteni (összevonás, szorzás, osztás, kiemelés).</p>`,
  concepts: [
    ["Polinom (emelt)", R`$p(x)=a_nx^n+a_{n-1}x^{n-1}+\dots+a_1x+a_0$, ahol $a_n\ne0$. A polinom foka $n$. Fokszám szerint (csökkenő hatványok szerint) rendezett alak: a fenti sorrend.`],
    ["Nevezetes azonosságok", R`$(a+b)^2=a^2+2ab+b^2$; $(a-b)^2=a^2-2ab+b^2$; $a^2-b^2=(a-b)(a+b)$.`],
    ["További azonosságok", R`$(a+b)^3=a^3+3a^2b+3ab^2+b^3$; $a^3-b^3=(a-b)(a^2+ab+b^2)$; $a^3+b^3=(a+b)(a^2-ab+b^2)$.`],
    ["$a^n-b^n$ (emelt)", R`$a^n-b^n=(a-b)(a^{n-1}+a^{n-2}b+\dots+ab^{n-2}+b^{n-1})$ minden pozitív egész $n$-re.`],
    ["$a^{2n+1}+b^{2n+1}$ (emelt)", R`Páratlan kitevőre: $a^{2n+1}+b^{2n+1}=(a+b)(a^{2n}-a^{2n-1}b+\dots-ab^{2n-1}+b^{2n})$ (váltakozó előjellel). Páros kitevőnél $a+b$ nem emelhető ki; $a^2+b^2$ valós együtthatókkal nem bontható szorzattá.`],
    ["Algebrai tört", R`Egyszerűsíteni csak szorzattá alakítás után, közös <em>tényezővel</em> lehet. Kikötés: a nevező nem lehet 0.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Algebrai tört egyszerűsítése",
      q: R`Egyszerűsítsd: $\dfrac{x^2-9}{x^2+6x+9}$.`,
      steps: [R`Számláló: $(x-3)(x+3)$; nevező: $(x+3)^2$.`, R`Kikötés: $x\neq-3$.`, R`Egyszerűsítés $(x+3)$-mal: $\dfrac{x-3}{x+3}$.`],
      ans: R`$\dfrac{x-3}{x+3}$, ha $x\ne-3$.` },
    { extra: true, lvl: "alap", title: "Műveletek algebrai törtekkel",
      q: R`Végezd el: $\dfrac{2}{x-1}-\dfrac{x+3}{x^2-1}$.`,
      steps: [R`$x^2-1=(x-1)(x+1)$, ez a közös nevező. Kikötés: $x\ne\pm1$.`, R`$\dfrac{2(x+1)-(x+3)}{(x-1)(x+1)}=\dfrac{x-1}{(x-1)(x+1)}$.`, R`Egyszerűsítve: $\dfrac1{x+1}$.`],
      ans: R`$\dfrac1{x+1}$, ha $x\ne\pm1$.` },
    { lvl: "emelt", title: "$a^n-b^n$ alkalmazása oszthatóságra",
      q: R`Bizonyítsd, hogy $7^{10}-1$ osztható 6-tal és 8-cal is.`,
      steps: [R`$a^n-b^n$ mindig osztható $a-b$-vel: $7^{10}-1^{10}$ osztható $7-1=6$-tal.`, R`Másrészt $7^{10}-1=(7^2)^5-1=49^5-1$, ami osztható $49-1=48$-cal, tehát 8-cal is.`],
      ans: R`$7-1=6$ és $49-1=48$ osztója a kifejezésnek.` },
    { extra: true, lvl: "emelt", title: "$a^5+b^5$",
      q: R`Alakítsd szorzattá: $x^5+32$.`,
      steps: [R`$32=2^5$, tehát $x^5+2^5$, páratlan kitevő.`, R`$x^5+2^5=(x+2)(x^4-2x^3+4x^2-8x+16)$.`, R`Ellenőrzés $x=1$-re: $33=3\cdot(1-2+4-8+16)=3\cdot11$. ✓`],
      ans: R`$(x+2)(x^4-2x^3+4x^2-8x+16)$` }
  ],
  mistakes: [
    R`$(a+b)^2=a^2+b^2$ – a $2ab$ kimarad.`,
    R`Összegből egyszerűsítesz: $\frac{x+3}{x+5}\ne\frac35$. Csak közös tényezővel lehet!`,
    R`Kivonásnál a második tört számlálóját nem zárójelezed: $-(x+3)=-x-3$.`,
    R`Elfelejted a kikötést (a nevező nem lehet 0) – ez az egyszerűsítés után is érvényes marad.`
  ],
  check: R`<p>Szorzattá alakítás után szorozd vissza. Törteknél helyettesíts be egy megengedett számot (pl. $x=2$) az eredeti és a kapott kifejezésbe.</p>`,
  practice: [
    { lvl: 1, q: R`Alakítsd szorzattá: (a) $4x^2-25$, (b) $x^2-10x+25$, (c) $3x^3-12x$.`, hints: [R`(c)-nél előbb emelj ki.`],
      sol: R`(a) $(2x-5)(2x+5)$; (b) $(x-5)^2$; (c) $3x(x^2-4)=3x(x-2)(x+2)$.` },
    { lvl: 2, q: R`Egyszerűsítsd: $\dfrac{x^3-8}{x^2-4}$.`, hints: [R`$x^3-8=(x-2)(x^2+2x+4)$.`],
      sol: R`$\dfrac{(x-2)(x^2+2x+4)}{(x-2)(x+2)}=\dfrac{x^2+2x+4}{x+2}$, ha $x\ne\pm2$.` },
    { lvl: 3, q: R`Bizonyítsd, hogy $n^5-n$ minden pozitív egész $n$-re osztható 30-cal.`,
      hints: [R`$n^5-n=n(n^4-1)=n(n-1)(n+1)(n^2+1)$.`, R`2-vel és 3-mal osztható a három szomszédos szám szorzata miatt. 5-tel: vizsgáld a maradékokat.`],
      sol: R`$n^5-n=(n-1)n(n+1)(n^2+1)$. Három szomszédos szám szorzata osztható 2-vel és 3-mal. 5-tel: ha $n$ maradéka 0, 1 vagy 4, akkor $n$, $n-1$ vagy $n+1$ osztható 5-tel; ha 2 vagy 3, akkor $n^2+1$ maradéka $4+1=5$ ill. $9+1=10$, osztható 5-tel. Mivel 2, 3, 5 páronként relatív prímek, $30\mid n^5-n$.` }
  ],
  summary: R`<ul><li>Emelt szinten a polinom fokát és rendezett alakját, valamint $a^n-b^n$ és $a^{2n+1}+b^{2n+1}$ szorzattá alakítását kell ismerned.</li><li>Szorzattá alakításnál a kiemeléssel kezdj, utána keress nevezetes azonosságot, négy tagnál csoportosíts.</li><li>Algebrai törtnél a kikötést az eredeti nevezőből írd fel, és vidd végig a válaszig.</li></ul>`,
  cards: [
    [R`$(a\pm b)^2$`, R`$a^2\pm2ab+b^2$`],
    [R`$a^2-b^2$`, R`$(a-b)(a+b)$`],
    [R`$a^3-b^3$ és $a^3+b^3$`, R`$(a-b)(a^2+ab+b^2)$; $(a+b)(a^2-ab+b^2)$`],
    [R`$a^n-b^n$`, R`$(a-b)(a^{n-1}+a^{n-2}b+\dots+b^{n-1})$`],
    [R`Polinom foka`, R`A legmagasabb, nem nulla együtthatós tag kitevője.`]
  ],
  selfcheck: [
    [R`Hányad fokú $(x^2+1)(x^3-x)$?`, R`Ötödfokú.`],
    [R`Szorzattá alakítható-e valós együtthatókkal az $x^2+4$?`, R`Nem, mert $x^2+4>0$ mindig, nincs valós gyöke.`]
  ],
  links: [["masodfoku","A teljes négyzetté alakítás és a gyöktényezős alak."],["egyenlet-alapok","A szorzattá alakítás az egyik fő egyenletmegoldási módszer."],["binomialis-tetel","Az $(a+b)^n$ általános kifejtése."],["oszthatosag","Az $a^n-b^n$ szorzattá alakítás oszthatósági bizonyításokban."]]
}

);
})();


;

/* 2. témakör (második rész): Számelmélet, algebra – egyenletek, egyenlőtlenségek, középértékek */
(function () {
const R = String.raw;
window.LESSONS.push(

{
  id: "egyenlet-alapok", topic: "t2", title: "Egyenletmegoldási módszerek",
  blurb: "Alaphalmaz, megoldáshalmaz, mérlegelv, ekvivalens és következmény-átalakítások, új ismeretlen, értelmezési tartomány és értékkészlet vizsgálata, szöveges feladatok.",
  reqs: ["2.8-K1","2.8-K2","2.8-K3","2.8.1-K1","2.8.1-E1"],
  goal: R`<p>Ez a lecke az összes egyenlettípus közös „szerszámosládája”. Ismerned kell az <strong>alaphalmaz és megoldáshalmaz</strong> fogalmát, alkalmaznod a különböző módszereket (mérlegelv, grafikus megoldás, ekvivalens és következményegyenletre vezető átalakítás, új ismeretlen, értelmezési tartomány és értékkészlet vizsgálata), szöveges feladatban <strong>meghatároznod a változók értelmezési tartományát</strong> és az eredményt összevetni a szöveggel. Emelt szinten: <strong>ÉT- és ÉK-vizsgálattal, szorzattá alakítással</strong> megoldható összetett feladatok. A szóbelin a 7. tétel része (ekvivalencia, gyökvesztés, hamis gyök).</p>`,
  concepts: [
    ["Alaphalmaz, megoldáshalmaz", R`Az alaphalmaz azoknak a számoknak a halmaza, amelyek között a megoldást keressük (pl. $\mathbb{R}$, $\mathbb{N}$). A megoldáshalmaz az alaphalmaz azon elemei, amelyekre az egyenlet igaz.`],
    ["Értelmezési tartomány (ÉT)", R`Az alaphalmaz azon része, ahol az egyenlet mindkét oldala értelmezett (nevező $\ne0$, páros gyök alatt $\ge0$, logaritmus argumentuma $>0$).`],
    ["Ekvivalens átalakítás", R`Olyan lépés, amely nem változtatja meg a megoldáshalmazt: mindkét oldalhoz ugyanazt adni, nem nulla számmal szorozni (mérlegelv).`],
    ["Következményegyenlet", R`Olyan átalakítás, amely bővítheti a megoldáshalmazt: négyzetre emelés, ismeretlent tartalmazó kifejezéssel szorzás, logaritmusok „elhagyása”. Ilyenkor <strong>hamis gyök</strong> keletkezhet – ezért ellenőrizni kell!`],
    ["Gyökvesztés", R`Ha ismeretlent tartalmazó kifejezéssel osztasz ($x^2=3x$ → $x=3$), elveszhet egy gyök ($x=0$). Osztás helyett emelj ki!`],
    ["Új ismeretlen", R`Ismétlődő kifejezést új betűvel helyettesítünk: $(x^2+1)^2-4(x^2+1)-5=0$ esetén $t=x^2+1$.`],
    ["ÉK-vizsgálat", R`Ha egy kifejezés nem vehet fel bizonyos értékeket (pl. $\sqrt{\ }\ge0$, $x^2\ge0$, $|\sin x|\le1$), abból sokszor azonnal kiderül, hogy nincs megoldás, vagy hol lehet.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Hamis gyök kizárása",
      q: R`Oldd meg a valós számok halmazán: $\dfrac{x^2}{x-1}=\dfrac1{x-1}$.`,
      steps: [R`ÉT: $x\ne1$.`, R`Szorozzunk $(x-1)$-gyel (következmény-átalakítás): $x^2=1$, tehát $x=1$ vagy $x=-1$.`, R`$x=1$ nincs az ÉT-ben – hamis gyök.`, R`Ellenőrzés $x=-1$: $\frac1{-2}=\frac1{-2}$. ✓`],
      ans: R`$x=-1$` },
    { extra: true, lvl: "alap", title: "Szöveges feladat egyenletrendszerrel",
      q: R`Egy mozijegy felnőttnek 2400 Ft, diáknak 1600 Ft. Egy csoport 25 jegyet vett 44 000 Ft-ért. Hány diákjegyet vettek?`,
      steps: [R`Legyen $f$ a felnőtt-, $d$ a diákjegyek száma; $f,d\in\mathbb{N}$.`, R`$f+d=25$ és $2400f+1600d=44\,000$.`, R`Első egyenletből $f=25-d$; behelyettesítve: $60\,000-2400d+1600d=44\,000$, $800d=16\,000$, $d=20$.`, R`$f=5$. Ellenőrzés: $5\cdot2400+20\cdot1600=12\,000+32\,000=44\,000$. ✓ Mindkettő természetes szám, tehát a megoldás értelmes.`],
      ans: R`20 diákjegyet vettek.` },
    { extra: true, lvl: "emelt", title: "ÉT-vizsgálat",
      q: R`Oldd meg: $\sqrt{x-5}+\sqrt{3-x}=2$.`,
      steps: [R`ÉT: $x-5\ge0$ és $3-x\ge0$, azaz $x\ge5$ és $x\le3$.`, R`A két feltétel egyszerre nem teljesülhet: az ÉT üres.`],
      ans: R`Nincs megoldás.` },
    { lvl: "emelt", title: "ÉK-vizsgálat és szorzattá alakítás",
      q: R`Oldd meg a valós számpárok halmazán: $x^2+y^2-6x+4y+13=0$. És oldd meg: $x^3-2x^2-x+2=0$.`,
      steps: [R`Teljes négyzetté alakítás: $(x-3)^2+(y+2)^2=0$.`, R`Két nemnegatív szám összege csak akkor 0, ha mindkettő 0: $x=3$, $y=-2$.`, R`Második egyenlet csoportosítással: $x^2(x-2)-(x-2)=(x-2)(x^2-1)=(x-2)(x-1)(x+1)=0$.`, R`Szorzat akkor 0, ha valamelyik tényező 0: $x\in\{2;1;-1\}$.`],
      ans: R`$(3;-2)$, illetve $x\in\{-1;1;2\}$.` }
  ],
  mistakes: [
    R`Ismeretlennel osztasz, és elveszíted a gyököt: $x^2=3x$-ből ne „$x=3$” legyen, hanem $x(x-3)=0$.`,
    R`Következmény-átalakítás után nem ellenőrzöl, így bent marad a hamis gyök.`,
    R`Szöveges feladatnál negatív vagy tört megoldást elfogadsz, pedig darabszámról van szó.`,
    R`Az ÉT-t a végén próbálod kitalálni – írd fel az elején!`
  ],
  check: R`<p>Helyettesíts vissza minden kapott értéket <strong>az eredeti egyenletbe</strong> (nem egy átalakított alakba).</p>`,
  practice: [
    { lvl: 1, q: R`Oldd meg: $x^2=5x$.`, hints: [R`Ne ossz $x$-szel, emeld ki!`], sol: R`$x(x-5)=0$, így $x=0$ vagy $x=5$.` },
    { lvl: 2, q: R`Egy kétjegyű szám jegyeinek összege 11. Ha a jegyeket felcseréljük, 27-tel nagyobb számot kapunk. Melyik ez a szám?`,
      hints: [R`Legyen a szám $10a+b$, a felcserélt $10b+a$.`, R`$a+b=11$ és $(10b+a)-(10a+b)=27$, azaz $b-a=3$.`],
      sol: R`$a+b=11$, $9(b-a)=27$, $b-a=3$, így $b=7$, $a=4$. A szám 47. Ellenőrzés: $74-47=27$. ✓` },
    { lvl: 3, q: R`Oldd meg a valós számok halmazán: $\sqrt{x^2-4}+|x+2|=0$.`,
      hints: [R`Mindkét tag nemnegatív.`, R`Mindkettőnek 0-nak kell lennie.`],
      sol: R`Két nemnegatív tag összege csak akkor 0, ha mindkettő 0: $x^2-4=0$ és $x+2=0$. Közös megoldás: $x=-2$. Ellenőrzés: $\sqrt0+0=0$. ✓` }
  ],
  summary: R`<ul><li>Előbb ÉT, aztán megoldás, végül ellenőrzés.</li><li>Ekvivalens átalakítás: nem változik a megoldáshalmaz. Következmény-átalakítás: hamis gyök jöhet → ellenőrizz.</li><li>Ismeretlennel ne ossz – emelj ki.</li><li>ÉK-vizsgálat: nemnegatív tagok összege 0 → mind 0.</li></ul>`,
  cards: [
    [R`Ekvivalens átalakítás`, R`Nem változtatja meg a megoldáshalmazt (pl. mindkét oldalhoz hozzáadás, nem nulla számmal szorzás).`],
    [R`Hamis gyök oka`, R`Következmény-átalakítás (négyzetre emelés, ismeretlent tartalmazó kifejezéssel szorzás).`],
    [R`Gyökvesztés oka`, R`Ismeretlent tartalmazó kifejezéssel való osztás.`],
    [R`Szorzat nullára`, R`$a\cdot b=0\iff a=0$ vagy $b=0$`]
  ],
  selfcheck: [
    [R`Miért ekvivalens a $3x+6=12$ és az $x+2=4$?`, R`Mert a második az első 3-mal (nem nulla számmal) való osztásával keletkezett.`],
    [R`Miért kell ellenőrizni, ha négyzetre emeltünk?`, R`Mert $a=b$-ből következik $a^2=b^2$, de fordítva nem (pl. $a=-b$ esetén is igaz).`]
  ],
  links: [["masodfoku","A másodfokú egyenlet minden módszer alkalmazási terepe."],["magasabb-gyokos","Gyökös egyenleteknél kötelező az ellenőrzés."],["algebrai-kifejezesek","Szorzattá alakítás."],["fuggveny-fogalom","Grafikus megoldás: két függvény metszéspontja."]]
},

{
  id: "linearis", topic: "t2", title: "Elsőfokú egyenletek",
  blurb: "Egyismeretlenes elsőfokú egyenlet, kétismeretlenes rendszer (behelyettesítés, egyenlő együtthatók, grafikus), paraméteres egyenlet, háromismeretlenes rendszer.",
  reqs: ["2.8.1.1-K1","2.8.1.1-E1","2.8.1.1-E2"],
  goal: R`<p>Tudnod kell elsőfokú egyismeretlenes egyenletet és elsőfokú kétismeretlenes egyenletrendszert megoldani. Emelt szinten: <strong>paraméteres</strong> elsőfokú egyenlet és <strong>háromismeretlenes</strong> elsőfokú egyenletrendszer.</p>`,
  concepts: [
    ["Elsőfokú egyenlet", R`$ax+b=0$ alakra hozható. Ha $a\ne0$: egyetlen megoldás, $x=-\frac ba$. Ha $a=0$ és $b=0$: minden szám megoldás. Ha $a=0$, $b\ne0$: nincs megoldás.`],
    ["Behelyettesítő módszer", R`Az egyik egyenletből kifejezed az egyik ismeretlent, és beírod a másikba.`],
    ["Egyenlő együtthatók módszere", R`Az egyenleteket úgy szorzod, hogy az egyik ismeretlen együtthatói egymás ellentettjei legyenek, majd összeadod őket.`],
    ["Grafikus megoldás", R`Mindkét egyenlet egy-egy egyenes; a megoldás a metszéspont. Párhuzamos egyenesek → nincs megoldás; egybeesők → végtelen sok.`],
    ["Paraméter (emelt)", R`Olyan betű, amely rögzített, de ismeretlen szám. A megoldást a paraméter minden lehetséges értékére meg kell adni – ez esetszétválasztást jelent.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Kétismeretlenes rendszer",
      q: R`Oldd meg: $3x+2y=16$, $\ 5x-4y=1$.`,
      steps: [R`Szorozd az első egyenletet 2-vel: $6x+4y=32$.`, R`Add hozzá a másodikat: $11x=33$, $x=3$.`, R`Visszahelyettesítve: $9+2y=16$, $y=3{,}5$.`, R`Ellenőrzés a 2. egyenletben: $15-14=1$. ✓`],
      ans: R`$x=3$, $y=3{,}5$` },
    { lvl: "emelt", title: "Paraméteres egyenlet",
      q: R`Oldd meg az $a$ valós paraméter minden értékére: $a^2x-a=x+1$.`,
      steps: [R`Rendezés: $(a^2-1)x=a+1$.`, R`Ha $a\ne\pm1$: $x=\dfrac{a+1}{(a-1)(a+1)}=\dfrac1{a-1}$.`, R`Ha $a=1$: $0\cdot x=2$, nincs megoldás.`, R`Ha $a=-1$: $0\cdot x=0$, minden valós szám megoldás.`],
      ans: R`$a\ne\pm1$: $x=\frac1{a-1}$; $a=1$: nincs megoldás; $a=-1$: minden $x\in\mathbb{R}$.` },
    { extra: true, lvl: "emelt", title: "Háromismeretlenes rendszer",
      q: R`Oldd meg: $x+y+z=6$, $\ 2x-y+z=3$, $\ x+2y-z=2$.`,
      steps: [R`Első + harmadik: $2x+3y=8$ ($z$ kiesett).`, R`Második + harmadik: $3x+y=5$ ($z$ kiesett).`, R`$y=5-3x$, behelyettesítve: $2x+15-9x=8$, $x=1$, $y=2$.`, R`Az elsőből $z=6-1-2=3$.`, R`Ellenőrzés: $2-2+3=3$ ✓, $1+4-3=2$ ✓.`],
      ans: R`$x=1$, $y=2$, $z=3$` }
  ],
  mistakes: [
    R`Paraméteres egyenletnél a paraméterrel osztasz anélkül, hogy kikötnéd: nem nulla.`,
    R`Az egyenlő együtthatók módszerénél csak az egyik oldalt szorzod meg.`,
    R`Háromismeretlenes rendszernél két különböző ismeretlent ejtesz ki a két párban – akkor nem kapsz kétismeretlenes rendszert.`
  ],
  check: R`<p>Paraméteresnél próbálj ki egy konkrét paraméterértéket.</p>`,
  practice: [
    { lvl: 1, q: R`Oldd meg: $\dfrac{x-1}3-\dfrac{x+2}4=1$.`, hints: [R`Szorozz 12-vel.`],
      sol: R`$4(x-1)-3(x+2)=12$, $4x-4-3x-6=12$, $x=22$. Ellenőrzés: $7-6=1$. ✓` },
    { lvl: 2, q: R`Az $m$ paraméter mely értékére nincs megoldása a $2x+my=4$, $\ mx+8y=8$ rendszernek?`,
      hints: [R`Akkor nincs megoldás, ha az egyenesek párhuzamosak, de nem esnek egybe.`, R`Párhuzamosság: $\frac2m=\frac m8$.`],
      sol: R`Párhuzamosak, ha az együtthatók arányosak: $2\cdot8=m\cdot m$, $m=\pm4$. $m=4$: $2x+4y=4$ és $4x+8y=8$ – a második az első kétszerese, egybeesnek (végtelen sok megoldás). $m=-4$: $2x-4y=4$ és $-4x+8y=8$; az első $(-2)$-szerese $-4x+8y=-8$, ellentmond a $8$-nak. Tehát $m=-4$-re nincs megoldás.` },
    { lvl: 3, q: R`Három szám összege 30. Az első kétszerese 5-tel több a második és a harmadik összegénél, a harmadik pedig 3-mal kisebb az elsőnél. Melyek a számok?`,
      hints: [R`$x+y+z=30$, $2x=y+z+5$, $z=x-3$.`, R`Az első két egyenletből: $2x=30-x+5$.`],
      sol: R`$y+z=30-x$, így $2x=35-x$, $x=\frac{35}3$. $z=\frac{26}3$, $y=30-\frac{35}3-\frac{26}3=\frac{29}3$. Ellenőrzés: $2x=\frac{70}3$, $y+z+5=\frac{55}3+5=\frac{70}3$. ✓` }
  ],
  summary: R`<ul><li>Rendszernél behelyettesítéssel vagy egyenlő együtthatókkal ejts ki egy ismeretlent; grafikusan a megoldás az egyenesek metszéspontja.</li><li>Háromismeretlenes rendszert két kiejtéssel vezetsz vissza kétismeretlenesre.</li><li>Paraméternél minden esetet külön vizsgálj.</li></ul>`,
  cards: [
    [R`$ax=b$ megoldásai`, R`$a\ne0$: $x=\frac ba$. $a=0,b=0$: minden $x$. $a=0,b\ne0$: nincs.`],
    [R`Mikor nincs megoldása egy 2×2-es lineáris rendszernek?`, R`Ha a két egyenes párhuzamos, de nem esik egybe.`],
    [R`Háromismeretlenes rendszer stratégiája`, R`Két egyenletpárból ugyanazt az ismeretlent ejtsd ki → 2×2-es rendszer.`]
  ],
  selfcheck: [
    [R`Hány megoldása lehet egy elsőfokú kétismeretlenes egyenletrendszernek?`, R`0, 1 vagy végtelen sok.`],
    [R`Mi a $(k-2)x=k^2-4$ megoldása $k=2$ esetén?`, R`$0\cdot x=0$, minden valós szám megoldás.`]
  ],
  links: [["koord-pont-egyenes","A kétismeretlenes lineáris egyenlet egy egyenes egyenlete."],["egyenlet-alapok","Általános módszerek, ellenőrzés."],["egyenlotlensegek","Elsőfokú egyenlőtlenség-rendszerek."]]
},

{
  id: "masodfoku", topic: "t2", title: "Másodfokú egyenletek",
  blurb: "Általános alak, diszkrimináns, megoldóképlet és levezetése, teljes négyzet, gyöktényezős alak, Viète-formulák, paraméteres és törtes egyenletek, rendszerek.",
  reqs: ["2.8.1.2-K1","2.8.1.2-K2","2.8.1.2-K3","2.8.1.2-K4","2.8.1.2-K5","2.8.1.2-E1","2.8.1.2-E2","2.8.1.2-E3","2.8.1.2-E4","2.8.1.2-E5"],
  goal: R`<p>A másodfokú egyenlet az algebra „gerince”, rengeteg feladat ide vezet vissza. Tudnod kell az általános alakot, a <strong>diszkriminánst</strong> és a megoldások számával való kapcsolatát, a <strong>megoldóképletet</strong>, a teljes négyzetté alakítást, a gyöktényezős alakot és másodfokúra vezető szöveges feladatokat. Emelt szinten: a megoldóképlet <strong>igazolása</strong>, a <strong>gyökök és együtthatók közötti összefüggések</strong> (Viète-formulák) igazolása és alkalmazása, <strong>paraméteres</strong> és <strong>törtes</strong> egyenletek, egyszerű <strong>másodfokú egyenletrendszerek</strong>. A szóbelin a 7. tétel.</p>`,
  concepts: [
    ["Általános alak", R`$ax^2+bx+c=0$, ahol $a\ne0$.`],
    ["Diszkrimináns", R`$D=b^2-4ac$. $D>0$: két különböző valós gyök; $D=0$: egy (kettős) gyök; $D<0$: nincs valós gyök.`],
    ["Megoldóképlet", R`$$x_{1,2}=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$`],
    ["Gyöktényezős alak", R`Ha $x_1,x_2$ a gyökök: $ax^2+bx+c=a(x-x_1)(x-x_2)$.`],
    ["Viète-formulák (emelt)", R`$x_1+x_2=-\dfrac ba$, $\quad x_1x_2=\dfrac ca$.`],
    ["Teljes négyzetté alakítás", R`$x^2+px+q=\left(x+\frac p2\right)^2-\frac{p^2}4+q$. Így a csúcspont is leolvasható.`],
    ["Másodfokú egyenletrendszer (emelt)", R`Az egyik (általában az elsőfokú) egyenletből kifejezed az egyik ismeretlent, és behelyettesíted a másikba. Így egyismeretlenes másodfokú egyenletet kapsz.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Megoldóképlet és gyöktényezős alak",
      q: R`Oldd meg: $2x^2-5x-3=0$, és írd fel a bal oldalt szorzat alakban.`,
      steps: [R`$a=2$, $b=-5$, $c=-3$; $D=25+24=49$.`, R`$x_{1,2}=\dfrac{5\pm7}4$: $x_1=3$, $x_2=-\frac12$.`, R`Gyöktényezős alak: $2(x-3)\left(x+\frac12\right)=(x-3)(2x+1)$.`],
      ans: R`$x_1=3$, $x_2=-\frac12$; $2x^2-5x-3=(x-3)(2x+1)$.` },
    { extra: true, lvl: "alap", title: "Szöveges feladat",
      q: R`Egy téglalap területe $60\ \text{cm}^2$, kerülete $34$ cm. Mekkorák az oldalai?`,
      steps: [R`$a+b=17$, $ab=60$. Ebből $a(17-a)=60$, $a^2-17a+60=0$.`, R`$D=289-240=49$, $a=\frac{17\pm7}2$: $12$ vagy $5$.`, R`A másik oldal $5$ vagy $12$ – ugyanaz a téglalap.`],
      ans: R`5 cm és 12 cm.` },
    { lvl: "emelt", title: "Viète-formulák",
      q: R`A $2x^2-6x+1=0$ egyenlet gyökei $x_1,x_2$. Számítsd ki a gyökök kiszámítása nélkül: $x_1^2+x_2^2$ és $\frac1{x_1}+\frac1{x_2}$.`,
      steps: [R`$D=36-8>0$, tehát vannak valós gyökök.`, R`$x_1+x_2=3$, $x_1x_2=\frac12$.`, R`$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=9-1=8$.`, R`$\frac1{x_1}+\frac1{x_2}=\frac{x_1+x_2}{x_1x_2}=\dfrac3{\frac12}=6$.`],
      ans: R`$8$ és $6$.` },
    { extra: true, lvl: "emelt", title: "Törtes egyenlet",
      q: R`Oldd meg: $\dfrac x{x-2}-\dfrac4{x+2}=\dfrac8{x^2-4}$.`,
      steps: [R`ÉT: $x\ne\pm2$. Közös nevező: $x^2-4$.`, R`$x(x+2)-4(x-2)=8$, $x^2-2x+8=8$, $x^2-2x=0$.`, R`$x(x-2)=0$: $x=0$ vagy $x=2$. A $2$ nincs az ÉT-ben.`, R`Ellenőrzés $x=0$: $0-2=-2$ és $\frac8{-4}=-2$. ✓`],
      ans: R`$x=0$` },
    { extra: true, lvl: "emelt", title: "Paraméteres másodfokú egyenlet",
      q: R`Az $m$ valós paraméter mely értékeire van az $mx^2-4x+1=0$ egyenletnek két különböző valós gyöke?`,
      steps: [R`Ha $m=0$, az egyenlet $-4x+1=0$, elsőfokú, egy gyöke van – nem jó.`, R`Ha $m\ne0$: két különböző gyök $\iff D>0$: $16-4m>0$, $m<4$.`],
      ans: R`$m<4$ és $m\ne0$.` }
  ],
  mistakes: [
    R`$b$ előjelét elrontod: $-b$ ha $b=-5$, akkor $+5$.`,
    R`A $2a$-val csak a gyökös tagot osztod el, nem az egész számlálót.`,
    R`Paraméteres feladatnál nem vizsgálod az $a=0$ esetet (akkor nem másodfokú az egyenlet).`,
    R`Viète-formulát használsz anélkül, hogy ellenőriznéd, vannak-e valós gyökök ($D\ge0$).`,
    R`Törtes egyenletnél elfelejted kizárni a nevezőt nullává tevő értékeket.`
  ],
  check: R`<p>A gyöktényezős alakot szorozd vissza.</p>`,
  practice: [
    { lvl: 1, q: R`Oldd meg: $x^2-7x+10=0$, és határozd meg az $x^2+6x+9=0$ megoldásait.`, hints: [R`Az elsőnél keress két számot, amelyek összege 7, szorzata 10.`, R`A második teljes négyzet.`],
      sol: R`$(x-2)(x-5)=0$: $x=2$, $x=5$. A második: $(x+3)^2=0$, egyetlen (kettős) gyök: $x=-3$.` },
    { lvl: 2, q: R`Oldd meg a rendszert: $x+y=7$, $\ xy=12$. És: $x^2+y^2=25$, $\ x-y=1$.`,
      hints: [R`Az első: $x$ és $y$ a $t^2-7t+12=0$ gyökei.`, R`A második: $x=y+1$ helyettesítés.`],
      sol: R`Első: $t^2-7t+12=0$, $t\in\{3;4\}$: $(3;4)$ és $(4;3)$. Második: $(y+1)^2+y^2=25$, $2y^2+2y-24=0$, $y^2+y-12=0$, $y=3$ vagy $y=-4$; $(4;3)$ és $(-3;-4)$.` },
    { lvl: 3, q: R`A $p$ paraméter mely értékére lesz az $x^2+(p-2)x+p-3=0$ egyenlet gyökeinek négyzetösszege minimális? Mennyi ez a minimum?`,
      hints: [R`Viète: $x_1+x_2=2-p$, $x_1x_2=p-3$.`, R`$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$ – egy $p$-ben másodfokú kifejezés.`, R`Ne felejtsd ellenőrizni, hogy vannak-e valós gyökök.`],
      sol: R`$D=(p-2)^2-4(p-3)=p^2-8p+16=(p-4)^2\ge0$, tehát mindig vannak valós gyökök. $x_1^2+x_2^2=(2-p)^2-2(p-3)=p^2-6p+10=(p-3)^2+1$. Minimum $p=3$-nál, értéke $1$. Ellenőrzés: $p=3$: $x^2+x=0$, gyökök $0$ és $-1$, négyzetösszeg $1$. ✓` }
  ],
  summary: R`<ul><li>A megoldóképletet teljes négyzetté alakítással vezeted le (7. tétel); ugyanez az átalakítás adja a csúcspontot is.</li><li>Hiányos egyenletnél (nincs $b$ vagy $c$) kiemeléssel vagy gyökvonással gyorsabb.</li><li>Viète-tel a gyökök kiszámolása nélkül is válaszolhatsz, de csak ha $D\ge0$.</li><li>Paraméteresnél külön eset: $a=0$.</li></ul>`,
  cards: [
    [R`Megoldóképlet`, R`$x_{1,2}=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$`],
    [R`Diszkrimináns és gyökök száma`, R`$D>0$: 2; $D=0$: 1; $D<0$: 0 valós gyök.`],
    [R`Viète-formulák`, R`$x_1+x_2=-\frac ba$, $x_1x_2=\frac ca$`],
    [R`Gyöktényezős alak`, R`$a(x-x_1)(x-x_2)$`],
    [R`$x_1^2+x_2^2$ Viète-tel`, R`$(x_1+x_2)^2-2x_1x_2$`]
  ],
  selfcheck: [
    [R`Lehet-e egy másodfokú egyenletnek pontosan 3 megoldása?`, R`Nem, legfeljebb kettő.`],
    [R`Mit mond az, ha $a$ és $c$ ellentétes előjelű?`, R`$D=b^2-4ac>0$, tehát két különböző valós gyök van, és ezek ellentétes előjelűek ($x_1x_2=\frac ca<0$).`]
  ],
  links: [["alapfuggvenyek","A másodfokú függvény grafikonja, zérushelyek és csúcspont."],["egyenlotlensegek","Másodfokú egyenlőtlenségek."],["magasabb-gyokos","Másodfokúra visszavezethető egyenletek."],["fuggveny-jellemzes","Másodfokú szélsőérték-feladatok."]]
},

{
  id: "magasabb-gyokos", topic: "t2", title: "Gyökös és abszolútértékes egyenletek",
  blurb: "Új ismeretlen, magasabb fokú egyenletek és rendszerek, négyzetgyökös egyenletek egy és két négyzetre emeléssel, abszolútértékes egyenletek.",
  reqs: ["2.8.1.3-K1","2.8.1.3-E1","2.8.1.4-K1","2.8.1.4-E1","2.8.2.1-E1"],
  goal: R`<p>Tudnod kell <strong>egyszerű, másodfokúra visszavezethető</strong> egyenleteket és $\sqrt{x+b}=cx+d$ típusú egyenleteket megoldani. Emelt szinten: másodfokúra visszavezethető <strong>egyenletek és egyenletrendszerek</strong>, <strong>legfeljebb két négyzetre emeléssel</strong> megoldható gyökös egyenletek, és <strong>abszolútértékes egyenletek</strong> algebrai úton.</p>`,
  concepts: [
    ["Új ismeretlen bevezetése", R`Ha az egyenletben egy kifejezés és a négyzete szerepel ($x^4$ és $x^2$; $(x^2+x)^2$ és $x^2+x$), legyen $t$ az a kifejezés – másodfokú egyenletet kapsz $t$-re. A végén vissza kell helyettesítened!`],
    ["Négyzetgyökös egyenlet", R`A gyököt elkülönítve négyzetre emelsz. Feltételek: a gyök alatt $\ge0$, és a gyökkel egyenlő oldal is $\ge0$ (mert a négyzetgyök nemnegatív). Négyzetre emelés következmény-átalakítás → ellenőrizni kell.`],
    ["Abszolútértékes egyenlet", R`Az abszolútérték definíciója szerint esetekre bontasz aszerint, hogy a belső kifejezés nemnegatív vagy negatív. Minden esetben a kapott megoldásnak az adott esethez tartozó tartományba kell esnie.`],
    ["Másodfokúra visszavezethető egyenletrendszer (emelt)", R`Ha a két egyenletben $x$ és $y$ szerepe felcserélhető, legyen az új ismeretlen $s=x+y$ és $p=xy$ (ekkor $x^2+y^2=s^2-2p$). Ha $s$ és $p$ megvan, $x$ és $y$ a $t^2-st+p=0$ egyenlet két gyöke.`]
  ],
  method: "",
  examples: [
    { extra: true, lvl: "alap", title: "Bikvadratikus egyenlet",
      q: R`Oldd meg: $x^4-5x^2+4=0$.`,
      steps: [R`Legyen $t=x^2\ge0$: $t^2-5t+4=0$, $t=1$ vagy $t=4$.`, R`$x^2=1$: $x=\pm1$; $x^2=4$: $x=\pm2$.`],
      ans: R`$x\in\{-2;-1;1;2\}$` },
    { lvl: "alap", title: R`$\sqrt{x+b}=cx+d$ típus`,
      q: R`Oldd meg: $\sqrt{x+3}=x-3$.`,
      steps: [R`Kikötés: $x\ge-3$ és (mert a gyök nemnegatív) $x-3\ge0$, azaz $x\ge3$.`, R`Négyzetre emelve: $x+3=x^2-6x+9$, $x^2-7x+6=0$, $x=1$ vagy $x=6$.`, R`$x=1$ nem felel meg ($1<3$): $\sqrt4=2\ne-2$ – hamis gyök.`, R`$x=6$: $\sqrt9=3=6-3$. ✓`],
      ans: R`$x=6$` },
    { extra: true, lvl: "emelt", title: "Két négyzetre emelés",
      q: R`Oldd meg: $\sqrt{2x+3}-\sqrt{x+1}=1$.`,
      steps: [R`Kikötés: $x\ge-1$.`, R`Rendezés: $\sqrt{2x+3}=1+\sqrt{x+1}$ (a jobb oldal pozitív, rendben).`, R`Négyzetre: $2x+3=1+2\sqrt{x+1}+x+1$, azaz $x+1=2\sqrt{x+1}$.`, R`Legyen $t=\sqrt{x+1}\ge0$: $t^2=2t$, $t=0$ vagy $t=2$, tehát $x=-1$ vagy $x=3$.`, R`Ellenőrzés: $x=-1$: $1-0=1$ ✓; $x=3$: $3-2=1$ ✓.`],
      ans: R`$x=-1$ és $x=3$.` },
    { lvl: "emelt", title: "Abszolútértékes egyenlet",
      q: R`Oldd meg: $|x-1|+|x+2|=5$.`,
      steps: [R`Töréspontok: $x=1$ és $x=-2$.`, R`$x\ge1$: $(x-1)+(x+2)=5$, $x=2$ (jó, $2\ge1$).`, R`$-2\le x<1$: $-(x-1)+(x+2)=3=5$ – ellentmondás, itt nincs megoldás.`, R`$x<-2$: $-(x-1)-(x+2)=5$, $-2x-1=5$, $x=-3$ (jó, $-3<-2$).`, R`Szemléletesen: a $1$-től és a $-2$-től mért távolságok összege 5; a két pont között ez mindig 3.`],
      ans: R`$x=-3$ és $x=2$.` },
    { extra: true, lvl: "emelt", title: "Visszavezethető egyenlet",
      q: R`Oldd meg: $(x^2+x)^2-8(x^2+x)+12=0$.`,
      steps: [R`$t=x^2+x$: $t^2-8t+12=0$, $t=2$ vagy $t=6$.`, R`$x^2+x-2=0$: $x=1$ vagy $x=-2$.`, R`$x^2+x-6=0$: $x=2$ vagy $x=-3$.`],
      ans: R`$x\in\{-3;-2;1;2\}$` }
  ],
  mistakes: [
    R`Az új ismeretlen után nem helyettesítesz vissza – $t$ értékét adod meg $x$ helyett.`,
    R`$t=x^2$ esetén negatív $t$-ből is gyököt vonsz.`,
    R`Négyzetre emelés után nem ellenőrzöl: így marad bent a hamis gyök.`,
    R`$(1+\sqrt{x+1})^2$-et $1+(x+1)$-nek írod – a $2\sqrt{x+1}$ kétszeres szorzat kimarad.`,
    R`Abszolútértékes egyenletnél nem ellenőrzöd, hogy a megoldás az adott esethez tartozó tartományba esik-e.`
  ],
  check: R`<p>Minden kapott megoldást az <strong>eredeti</strong> egyenletbe helyettesíts.</p>`,
  practice: [
    { lvl: 1, q: R`Oldd meg: $x^4-13x^2+36=0$.`, hints: [R`$t=x^2$.`], sol: R`$t^2-13t+36=0$, $t=4$ vagy $t=9$; $x\in\{-3;-2;2;3\}$.` },
    { lvl: 1, q: R`Oldd meg: $|2x-3|=x+1$.`, hints: [R`Két eset: $x\ge1{,}5$ és $x<1{,}5$.`],
      sol: R`$x\ge1{,}5$: $2x-3=x+1$, $x=4$. $x<1{,}5$: $-2x+3=x+1$, $x=\frac23$. Mindkettő a saját tartományába esik. Ellenőrzés: $|5|=5$ ✓, $\left|-\frac53\right|=\frac53$ ✓.` },
    { lvl: 2, q: R`Oldd meg: $\sqrt{x+7}=x+1$.`, hints: [R`Kikötés: $x\ge-1$.`],
      sol: R`$x+7=x^2+2x+1$, $x^2+x-6=0$, $x=2$ vagy $x=-3$. $x=-3<-1$, hamis gyök. $x=2$: $\sqrt9=3$ ✓.` },
    { lvl: 3, q: R`Oldd meg a rendszert: $x^2+y^2=25$, $\ xy=12$.`,
      hints: [R`$(x+y)^2=x^2+y^2+2xy=49$, $(x-y)^2=25-24=1$.`],
      sol: R`$x+y=\pm7$, $x-y=\pm1$. A négy kombinációból: $(4;3)$, $(3;4)$, $(-3;-4)$, $(-4;-3)$. Mindegyikre $x^2+y^2=25$ és $xy=12$ ✓.` }
  ],
  summary: R`<ul><li>Új ismeretlen → másodfokú egyenlet → visszahelyettesítés.</li><li>Gyökös: kikötések, gyök elkülönítése, négyzetre emelés, kötelező ellenőrzés.</li><li>Abszolútértékes: esetszétválasztás a töréspontoknál, a megoldásnak a saját tartományába kell esnie.</li></ul>`,
  cards: [
    [R`$\sqrt{f(x)}=g(x)$ feltételei`, R`$f(x)\ge0$ és $g(x)\ge0$`],
    [R`$|f(x)|$ esetszétválasztása`, R`$f(x)\ge0$: $|f(x)|=f(x)$; $f(x)<0$: $|f(x)|=-f(x)$`],
    [R`Bikvadratikus egyenlet`, R`$ax^4+bx^2+c=0$; $t=x^2\ge0$ helyettesítéssel másodfokú.`]
  ],
  selfcheck: [
    [R`Miért nincs megoldása a $\sqrt{x}=-2$ egyenletnek?`, R`Mert a négyzetgyök értéke nemnegatív.`],
    [R`Hány megoldása van az $|x|=-x$ egyenletnek?`, R`Végtelen sok: minden $x\le0$ megoldás.`]
  ],
  links: [["masodfoku","A visszavezetés célja a másodfokú egyenlet."],["egyenlet-alapok","Következmény-átalakítás és hamis gyök."],["szamhalmazok","Az abszolútérték definíciója."],["egyenlotlensegek","Gyökös és abszolútértékes egyenlőtlenségek."]]
},

{
  id: "exp-log-egyenletek", topic: "t2", title: "Exponenciális és logaritmusos egyenletek",
  blurb: "Azonos alapra hozás, új ismeretlen, logaritmálás, logaritmusos egyenletek kikötésekkel, exponenciális növekedés és csökkenés modellezése.",
  reqs: ["2.8.2.2-K1","2.8.2.2-K2","2.8.2.2-E1","2.8.2.3-E1"],
  goal: R`<p>Tudnod kell a definíciók és azonosságok közvetlen alkalmazását igénylő <strong>exponenciális egyenleteket</strong> megoldani, és <strong>exponenciális folyamatokat</strong> (népességnövekedés, radioaktív bomlás, értékcsökkenés) felismerni, modellezni, megoldani. Emelt szinten: exponenciális egyenletek és <strong>egyenletrendszerek</strong>, valamint egyszerű <strong>logaritmusos egyenletek</strong>.</p>`,
  concepts: [
    ["Azonos alap", R`Az $a^x$ ($a>0$, $a\ne1$) függvény kölcsönösen egyértelmű, ezért $a^{f(x)}=a^{g(x)}\iff f(x)=g(x)$.`],
    ["Logaritmálás", R`Ha nem hozható közös alapra: $a^x=b\iff x=\log_ab=\dfrac{\lg b}{\lg a}$.`],
    ["Logaritmusos egyenlet kikötései", R`Minden logaritmus argumentuma pozitív, az alap pozitív és nem 1. Ha $\log_af(x)=\log_ag(x)$, akkor $f(x)=g(x)$ – de a kikötéseket ellenőrizni kell.`],
    ["Exponenciális folyamat", R`$N(t)=N_0\cdot q^t$, ahol $N_0$ a kezdőérték, $q$ az egységnyi idő alatti szorzó (pl. $1{,}03$ évi 3%-os növekedésnél). Felezési idő $T$ esetén $N(t)=N_0\cdot\left(\frac12\right)^{t/T}$.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Kiemelés",
      q: R`Oldd meg: $3^{x+1}+3^x=108$.`,
      steps: [R`$3^{x+1}=3\cdot3^x$, tehát $3^x(3+1)=108$.`, R`$3^x=27=3^3$.`],
      ans: R`$x=3$` },
    { extra: true, lvl: "alap", title: "Exponenciális folyamat",
      q: R`A szén-14 izotóp felezési ideje 5730 év. Mennyi idő alatt csökken a mennyisége az eredeti 30%-ára?`,
      steps: [R`Modell: $N(t)=N_0\cdot\left(\frac12\right)^{t/5730}$.`, R`Feltétel: $\left(\frac12\right)^{t/5730}=0{,}3$.`, R`Logaritmálva: $\frac t{5730}=\log_{0{,}5}0{,}3=\dfrac{\lg0{,}3}{\lg0{,}5}\approx1{,}737$.`, R`$t\approx5730\cdot1{,}737\approx9950$ év.`, R`Józan ész ellenőrzés: 1 felezési idő után 50%, 2 után 25% marad, a 30% a kettő között van, és $9950$ év tényleg $5730$ és $11\,460$ közé esik.`],
      ans: R`Kb. 9950 év alatt.` },
    { extra: true, lvl: "emelt", title: "Új ismeretlen",
      q: R`Oldd meg: $4^x-3\cdot2^x-4=0$.`,
      steps: [R`$4^x=(2^x)^2$. Legyen $t=2^x>0$: $t^2-3t-4=0$.`, R`$t=4$ vagy $t=-1$. A $-1$ nem lehet, mert $2^x>0$.`, R`$2^x=4$, $x=2$.`],
      ans: R`$x=2$` },
    { lvl: "emelt", title: "Logaritmusos egyenlet",
      q: R`Oldd meg: $\log_2(x+1)+\log_2(x-1)=3$.`,
      steps: [R`Kikötés: $x+1>0$ és $x-1>0$, tehát $x>1$.`, R`Azonosság: $\log_2[(x+1)(x-1)]=3$, azaz $x^2-1=2^3=8$.`, R`$x=3$ vagy $x=-3$; a kikötés miatt csak $x=3$.`, R`Ellenőrzés: $\log_24+\log_22=2+1=3$. ✓`],
      ans: R`$x=3$` },
    { extra: true, lvl: "emelt", title: "Exponenciális egyenletrendszer",
      q: R`Oldd meg: $2^x\cdot4^y=32$, $\ \dfrac{3^x}{9^y}=\dfrac13$.`,
      steps: [R`$2^{x+2y}=2^5$, tehát $x+2y=5$.`, R`$3^{x-2y}=3^{-1}$, tehát $x-2y=-1$.`, R`Összeadva: $2x=4$, $x=2$; $y=1{,}5$.`],
      ans: R`$x=2$, $y=1{,}5$` }
  ],
  mistakes: [
    R`$2^x+2^x=2^{2x}$ – hibás! $2^x+2^x=2\cdot2^x=2^{x+1}$.`,
    R`Új ismeretlennél nem dobod el a negatív $t$-t.`,
    R`Logaritmusos egyenletnél nem írsz kikötést, és bent marad egy olyan gyök, amelyre a logaritmus nem értelmezett.`,
    R`$\lg x^2=2\lg x$-et alkalmazod, és így elveszíted a negatív gyököt: $\lg x^2$ értelmezett $x<0$-ra is!`
  ],
  check: R`<p>Exponenciálisnál helyettesíts vissza; folyamatoknál nézd meg, hogy az eredmény nagyságrendje reális-e (pl. hány felezési idő telt el). Logaritmusosnál először a kikötést ellenőrizd, aztán a behelyettesítést.</p>`,
  practice: [
    { lvl: 1, q: R`Oldd meg: $5^{2x-1}=125$.`, hints: [R`$125=5^3$.`], sol: R`$2x-1=3$, $x=2$.` },
    { lvl: 2, q: R`Egy autó értéke évente 15%-kal csökken. Új korában 8 millió Ft. Hány év múlva lesz az értéke először 3 millió Ft alatt?`,
      hints: [R`$8\cdot0{,}85^n<3$.`, R`Logaritmálj; vigyázz: $\lg0{,}85<0$, osztásnál megfordul a relációjel.`],
      sol: R`$0{,}85^n<0{,}375$, $n\lg0{,}85<\lg0{,}375$, $n>\dfrac{\lg0{,}375}{\lg0{,}85}\approx\dfrac{-0{,}4260}{-0{,}0706}\approx6{,}04$. Tehát a 7. év végére. Ellenőrzés: $8\cdot0{,}85^6\approx3{,}02$, $8\cdot0{,}85^7\approx2{,}57$. ✓` },
    { lvl: 3, q: R`Oldd meg: $\lg^2x-\lg x^2-3=0$.`, hints: [R`$\lg x^2=2\lg x$, mert a kikötés $x>0$ (az első tag miatt).`, R`$t=\lg x$.`],
      sol: R`Kikötés: $x>0$. $t=\lg x$: $t^2-2t-3=0$, $t=3$ vagy $t=-1$. $x=1000$ vagy $x=0{,}1$. Ellenőrzés: $9-6-3=0$ ✓; $1+2-3=0$ ✓.` }
  ],
  summary: R`<ul><li>Közös alap → kitevők egyenlősége; kiemelés; új ismeretlen $t=a^x>0$; logaritmálás.</li><li>Logaritmusos egyenlet: kikötések először, ellenőrzés a végén.</li><li>Exponenciális folyamatnál az ismeretlen időt logaritmálással kapod.</li></ul>`,
  cards: [
    [R`$a^{f(x)}=a^{g(x)}$`, R`$\iff f(x)=g(x)$ ($a>0$, $a\ne1$)`],
    [R`$a^x=b$ megoldása`, R`$x=\log_ab=\dfrac{\lg b}{\lg a}$ ($b>0$)`],
    [R`Exponenciális folyamat képlete`, R`$N(t)=N_0\cdot q^t$`],
    [R`Felezési idő képlete`, R`$N(t)=N_0\cdot\left(\tfrac12\right)^{t/T}$`]
  ],
  selfcheck: [
    [R`Van-e megoldása a $2^x=-4$ egyenletnek?`, R`Nincs, mert $2^x>0$ minden $x$-re.`],
    [R`Mennyi idő alatt duplázódik meg egy évi 5%-kal növő mennyiség?`, R`$1{,}05^n=2$, $n=\frac{\lg2}{\lg1{,}05}\approx14{,}2$ év.`]
  ],
  links: [["logaritmus","A logaritmus azonosságai."],["hatvany-gyok","A hatványozás azonosságai."],["penzugy","A kamatos kamat exponenciális folyamat."],["alapfuggvenyek","Az exponenciális és a logaritmusfüggvény grafikonja."]]
},

{
  id: "trig-egyenletek", topic: "t2", title: "Trigonometrikus egyenletek",
  blurb: R`Alapegyenletek ($\sin x=a$, $\cos x=a$, $\mathrm{tg}\,x=a$) összes megoldása, másodfokúra visszavezethető és azonosságokat igénylő egyenletek.`,
  reqs: ["2.8.2.4-E1"],
  goal: R`<p>Emelt szinten tudnod kell <strong>definíciók és azonosságok közvetlen alkalmazását igénylő</strong>, valamint <strong>másodfokúra visszavezethető</strong> trigonometrikus egyenleteket megoldani. Kulcs: a periodicitás miatt <strong>végtelen sok megoldás</strong> van, ezeket az összes megoldást leíró képlettel kell megadnod (vagy adott intervallumban felsorolni).</p>`,
  concepts: [
    [R`$\sin x=a$ ($|a|\le1$)`, R`Ha $\alpha$ egy megoldás, akkor az összes: $x=\alpha+2k\pi$ és $x=\pi-\alpha+2k\pi$, $k\in\mathbb{Z}$.`],
    [R`$\cos x=a$ ($|a|\le1$)`, R`$x=\pm\alpha+2k\pi$, $k\in\mathbb{Z}$.`],
    [R`$\mathrm{tg}\,x=a$`, R`$x=\alpha+k\pi$, $k\in\mathbb{Z}$ (a tangens periódusa $\pi$).`],
    ["Hasznos azonosságok", R`$\sin^2x+\cos^2x=1$; $\sin2x=2\sin x\cos x$; $\cos2x=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1$.`],
    ["Nevezetes értékek", R`$\sin\frac\pi6=\frac12$, $\sin\frac\pi4=\frac{\sqrt2}2$, $\sin\frac\pi3=\frac{\sqrt3}2$; $\mathrm{tg}\,\frac\pi4=1$, $\mathrm{tg}\,\frac\pi3=\sqrt3$.`]
  ],
  method: "",
  examples: [
    { lvl: "emelt", title: "Alapegyenlet",
      q: R`Oldd meg a valós számok halmazán: $2\sin x=1$. Add meg a $[0;2\pi]$ intervallumba eső megoldásokat is.`,
      steps: [R`$\sin x=\frac12$. Az egységkörön két ilyen szög van egy körön belül: $\frac\pi6$ és $\pi-\frac\pi6=\frac{5\pi}6$.`, R`Összes megoldás: $x=\frac\pi6+2k\pi$ vagy $x=\frac{5\pi}6+2k\pi$, $k\in\mathbb{Z}$.`, R`$[0;2\pi]$-ben: $\frac\pi6$ és $\frac{5\pi}6$.`],
      ans: R`$x=\frac\pi6+2k\pi$ vagy $x=\frac{5\pi}6+2k\pi$ ($k\in\mathbb{Z}$).` },
    { lvl: "emelt", title: "Másodfokúra visszavezethető",
      q: R`Oldd meg: $2\cos^2x-\cos x-1=0$.`,
      steps: [R`$t=\cos x$, $|t|\le1$: $2t^2-t-1=0$, $t=1$ vagy $t=-\frac12$.`, R`$\cos x=1$: $x=2k\pi$.`, R`$\cos x=-\frac12$: $x=\pm\frac{2\pi}3+2k\pi$.`],
      ans: R`$x=2k\pi$ vagy $x=\pm\frac{2\pi}3+2k\pi$, $k\in\mathbb{Z}$.` },
    { lvl: "emelt", title: "Azonosság és szorzattá alakítás",
      q: R`Oldd meg: $\sin2x=\cos x$.`,
      steps: [R`$2\sin x\cos x-\cos x=0$, $\cos x(2\sin x-1)=0$.`, R`$\cos x=0$: $x=\frac\pi2+k\pi$.`, R`$\sin x=\frac12$: $x=\frac\pi6+2k\pi$ vagy $x=\frac{5\pi}6+2k\pi$.`, R`Ha $\cos x$-szel osztottál volna, a $\frac\pi2+k\pi$ megoldások elvesztek volna!`],
      ans: R`$x=\frac\pi2+k\pi$, $x=\frac\pi6+2k\pi$, $x=\frac{5\pi}6+2k\pi$ ($k\in\mathbb{Z}$).` }
  ],
  mistakes: [
    R`Csak egy megoldást adsz meg a $\sin x=a$ egyenletnek – két „ág” van.`,
    R`Elfelejted a periódust ($+2k\pi$, tangensnél $+k\pi$), és a $k\in\mathbb{Z}$ kiírását.`,
    R`$\cos x$-szel vagy $\sin x$-szel osztasz, és elveszíted a gyököket.`,
    R`$\cos x=2$ megoldását keresed – nincs, mert $|\cos x|\le1$.`,
    R`Fokot és radiánt keversz egy megoldáson belül.`
  ],
  check: R`<p>Helyettesíts vissza egy-két konkrét megoldást (pl. $k=0$ és $k=1$). Rajzold fel az egységkört vagy a függvény grafikonját, és nézd meg, egy perióduson belül annyi megoldást találtál-e, ahányszor a vízszintes egyenes metszi a grafikont.</p>`,
  practice: [
    { lvl: 1, q: R`Oldd meg: $\mathrm{tg}\,x=\sqrt3$.`, hints: [R`$\mathrm{tg}\,\frac\pi3=\sqrt3$, és a periódus $\pi$.`], sol: R`$x=\frac\pi3+k\pi$, $k\in\mathbb{Z}$.` },
    { lvl: 2, q: R`Oldd meg: $2\sin^2x+3\cos x-3=0$.`, hints: [R`$\sin^2x=1-\cos^2x$.`],
      sol: R`$2-2\cos^2x+3\cos x-3=0$, $2\cos^2x-3\cos x+1=0$, $\cos x=1$ vagy $\cos x=\frac12$. $x=2k\pi$ vagy $x=\pm\frac\pi3+2k\pi$.` },
    { lvl: 3, q: R`Hány megoldása van a $\cos2x=\sin x$ egyenletnek a $[0;2\pi]$ intervallumon? Add meg őket.`,
      hints: [R`$\cos2x=1-2\sin^2x$.`, R`$2\sin^2x+\sin x-1=0$.`],
      sol: R`$1-2\sin^2x=\sin x$, $2\sin^2x+\sin x-1=0$, $\sin x=\frac12$ vagy $\sin x=-1$. $[0;2\pi]$-ben: $\frac\pi6$, $\frac{5\pi}6$, $\frac{3\pi}2$ – három megoldás.` }
  ],
  summary: R`<ul><li>Szinusznál és koszinusznál egy perióduson belül általában két megoldás van, tangensnél egy.</li><li>Egy szögfüggvényre hozd, új ismeretlen $|t|\le1$ feltétellel.</li><li>Ne ossz szögfüggvénnyel, emeld ki.</li></ul>`,
  cards: [
    [R`$\sin x=a$ összes megoldása`, R`$x=\alpha+2k\pi$ vagy $x=\pi-\alpha+2k\pi$`],
    [R`$\cos x=a$ összes megoldása`, R`$x=\pm\alpha+2k\pi$`],
    [R`$\mathrm{tg}\,x=a$ összes megoldása`, R`$x=\alpha+k\pi$`],
    [R`$\cos2x$ három alakja`, R`$\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1$`]
  ],
  selfcheck: [
    [R`Hány megoldása van a $\sin x=0{,}3$ egyenletnek $[0;2\pi[$-ben?`, R`Kettő.`],
    [R`Mi a $\sin x=1$ összes megoldása?`, R`$x=\frac\pi2+2k\pi$ – itt a két „ág” egybeesik.`]
  ],
  links: [["szogfuggvenyek","A szögfüggvények általános definíciója, addíciós tételek."],["alapfuggvenyek","A trigonometrikus függvények grafikonja és periodicitása."],["egyenlotlensegek","Trigonometrikus egyenlőtlenségek."],["masodfoku","Másodfokúra visszavezetés."]]
},

{
  id: "egyenlotlensegek", topic: "t2", title: "Egyenlőtlenségek",
  blurb: "Első- és másodfokú egyenlőtlenségek és rendszereik, négyzetgyökös, abszolútértékes, törtes, exponenciális, logaritmusos és trigonometrikus egyenlőtlenségek.",
  reqs: ["2.8.3-K1","2.8.3-E1","2.8.3-E2"],
  goal: R`<p>Tudnod kell egyszerű <strong>első- és másodfokú egyenlőtlenségeket</strong> megoldani. Emelt szinten: első és másodfokú <strong>egyenlőtlenség-rendszerek</strong>, valamint egyszerű <strong>négyzetgyökös, abszolútértékes, törtes, exponenciális, logaritmusos és trigonometrikus</strong> egyenlőtlenségek.</p>`,
  concepts: [
    ["Mérlegelv egyenlőtlenségnél", R`Mindkét oldalhoz ugyanazt hozzáadhatod; pozitív számmal szorozhatsz. <strong>Negatív számmal szorzáskor vagy osztáskor a relációjel megfordul.</strong>`],
    ["Másodfokú egyenlőtlenség", R`$ax^2+bx+c>0$: keresd meg a zérushelyeket, és nézd meg a parabola állását. $a>0$ esetén a parabola a gyökökön kívül pozitív, közöttük negatív.`],
    ["Törtes egyenlőtlenség", R`$\frac{f(x)}{g(x)}\ge0$: előjeltáblázat. Ne szorozz a nevezővel, ha nem tudod az előjelét!`],
    ["Exponenciális / logaritmusos", R`$a>1$ alap: a függvény növekvő, a reláció megmarad. $0<a<1$ alap: csökkenő, a reláció megfordul. Logaritmusnál kikötés: argumentum $>0$.`],
    ["Rendszer", R`Az egyes egyenlőtlenségek megoldáshalmazainak <strong>metszete</strong>.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Másodfokú egyenlőtlenség",
      q: R`Oldd meg: $x^2-5x+6<0$.`,
      steps: [R`Zérushelyek: $x=2$, $x=3$.`, R`$a=1>0$, a parabola felfelé nyílik, a gyökök között negatív.`],
      ans: R`$2<x<3$, azaz $]2;3[$.` },
    { lvl: "emelt", title: "Törtes egyenlőtlenség",
      q: R`Oldd meg: $\dfrac{x-1}{x+2}\ge0$.`,
      steps: [R`Zérushelyek: számláló $x=1$, nevező $x=-2$ (ez sosem lehet megoldás).`, R`$x<-2$: $\frac{-}{-}>0$ ✓; $-2<x<1$: $\frac{-}{+}<0$; $x>1$: $\frac+{+}>0$ ✓; $x=1$: a tört 0 ✓.`],
      ans: R`$x<-2$ vagy $x\ge1$.` },
    { extra: true, lvl: "emelt", title: "Négyzetgyökös egyenlőtlenség",
      q: R`Oldd meg: $\sqrt{x+2}>x$.`,
      steps: [R`ÉT: $x\ge-2$.`, R`Ha $x<0$: a bal oldal $\ge0>x$, tehát $[-2;0[$ minden eleme megoldás.`, R`Ha $x\ge0$: mindkét oldal nemnegatív, négyzetre emelhetünk (ekvivalens): $x+2>x^2$, $x^2-x-2<0$, $-1<x<2$; a feltétellel $[0;2[$.`, R`Összesítve: $[-2;2[$.`],
      ans: R`$-2\le x<2$` },
    { extra: true, lvl: "emelt", title: "Logaritmusos és exponenciális",
      q: R`Oldd meg: (a) $\left(\frac12\right)^x>8$; (b) $\log_{\frac13}(x-1)\ge-2$.`,
      steps: [R`(a) $2^{-x}>2^3$; a $2^t$ növekvő, így $-x>3$, $x<-3$.`, R`(b) Kikötés: $x>1$. $-2=\log_{\frac13}9$. Az $\frac13$ alapú logaritmus csökkenő, ezért a reláció megfordul: $x-1\le9$, $x\le10$.`, R`(b) a kikötéssel: $1<x\le10$.`],
      ans: R`(a) $x<-3$; (b) $]1;10]$.` },
    { extra: true, lvl: "emelt", title: "Trigonometrikus egyenlőtlenség",
      q: R`Oldd meg a $[0;2\pi]$ intervallumon: $\sin x>\frac12$.`,
      steps: [R`Egyenlőség: $x=\frac\pi6$ és $x=\frac{5\pi}6$.`, R`A szinuszgörbe a két pont között van az $y=\frac12$ egyenes felett.`],
      ans: R`$\frac\pi6<x<\frac{5\pi}6$.` }
  ],
  mistakes: [
    R`Negatív számmal osztasz, és nem fordítod meg a relációt.`,
    R`Törtes egyenlőtlenségnél „keresztbe szorzol” a nevezővel, nem tudva az előjelét.`,
    R`$0<a<1$ alapú logaritmusnál vagy exponenciálisnál nem fordítod meg a relációt.`,
    R`Rendszernél uniót veszel metszet helyett.`,
    R`$x^2>4$ megoldását $x>2$-nek írod; helyesen $x<-2$ vagy $x>2$.`
  ],
  check: R`<p>Válassz egy-egy próbaszámot minden tartományból (a megoldásból és azon kívülről is), és helyettesítsd be az eredeti egyenlőtlenségbe. A határpontokat külön nézd meg.</p>`,
  practice: [
    { lvl: 1, q: R`Oldd meg: $3-2x\le7$.`, hints: [R`$-2x\le4$; osztásnál megfordul a reláció.`], sol: R`$x\ge-2$.` },
    { lvl: 2, q: R`Oldd meg a rendszert: $x^2-4x-5\le0$ és $2x-3>1$.`, hints: [R`Az első: $-1\le x\le5$. A második: $x>2$.`], sol: R`$[-1;5]\cap]2;\infty[=]2;5]$.` },
    { lvl: 2, q: R`Oldd meg: $|x-2|<3$.`, hints: [R`A 2-től mért távolság kisebb 3-nál.`], sol: R`$-1<x<5$.` },
    { lvl: 3, q: R`Oldd meg: $\dfrac{x^2-4}{x-1}\le0$.`, hints: [R`Tényezők: $(x-2)(x+2)$ a számlálóban, $(x-1)$ a nevezőben.`, R`Zérushelyek: $-2$, $1$, $2$.`],
      sol: R`Előjelek: $x<-2$: $\frac{(-)(-)}{-}<0$ ✓; $-2<x<1$: $\frac{(-)(+)}{-}>0$; $1<x<2$: $\frac{(-)(+)}{+}<0$ ✓; $x>2$: $>0$. Végpontok: $\pm2$ jó (0), $1$ nem. Megoldás: $x\le-2$ vagy $1<x\le2$.` }
  ],
  summary: R`<ul><li>Másodfokú: zérushelyek + parabola állása.</li><li>Törtes: előjeltáblázat, nevező zérushelye kizárva.</li><li>Exp./log.: $0<a<1$ alapnál fordul a reláció; log-nál kikötés.</li><li>Rendszer: metszet.</li></ul>`,
  cards: [
    [R`$ax^2+bx+c>0$, $a>0$, két gyök`, R`$x<x_1$ vagy $x>x_2$`],
    [R`$|x-a|<r$`, R`$a-r<x<a+r$`],
    [R`$a^{f(x)}>a^{g(x)}$, ha $0<a<1$`, R`$f(x)<g(x)$`],
    [R`Mikor fordul meg a relációjel?`, R`Negatív számmal szorzáskor/osztáskor, és csökkenő függvény alkalmazásakor.`]
  ],
  selfcheck: [
    [R`Mi az $x^2+1>0$ megoldáshalmaza?`, R`$\mathbb{R}$.`],
    [R`Szabad-e $\sqrt{x}<x-2$ esetén azonnal négyzetre emelni?`, R`Csak ha mindkét oldal nemnegatív; itt a jobb oldal negatív is lehet, ezért előbb ki kell kötni $x\ge2$-t (különben nincs megoldás).`]
  ],
  links: [["masodfoku","A zérushelyek a másodfokú egyenletből."],["alapfuggvenyek","A grafikus megoldás és a függvények monotonitása."],["trig-egyenletek","A trigonometrikus egyenlőtlenség határpontjai."],["koord-kor-parabola","Másodfokú egyenlőtlenségek grafikus megoldása."]]
},

{
  id: "kozepertekek", topic: "t2", title: "Középértékek",
  blurb: "Számtani, mértani, négyzetes és harmonikus közép, nagyságrendi viszonyaik, a számtani és mértani közép közötti egyenlőtlenség bizonyítása és alkalmazása.",
  reqs: ["2.9-E1","2.9-E2","2.9-E3"],
  goal: R`<p>Emelt szinten ismerned kell <strong>két pozitív szám középértékeit</strong> (számtani, mértani, négyzetes, harmonikus) és a nagyságrendi viszonyaikra vonatkozó tételeket; <strong>bizonyítanod kell</strong>, hogy $\frac{a+b}2\ge\sqrt{ab}$; és ezzel az összefüggéssel <strong>szélsőérték-feladatokat</strong> kell megoldanod.</p>`,
  concepts: [
    ["Középértékek ($a,b>0$)", R`Számtani: $A=\frac{a+b}2$. Mértani: $G=\sqrt{ab}$. Négyzetes: $Q=\sqrt{\frac{a^2+b^2}2}$. Harmonikus: $H=\frac2{\frac1a+\frac1b}=\frac{2ab}{a+b}$.`],
    ["Nagyságrendi viszony", R`$\min(a,b)\le H\le G\le A\le Q\le\max(a,b)$, és bármelyik két közép pontosan akkor egyenlő, ha $a=b$.`],
    ["Alkalmazás szélsőértékre", R`Ha két pozitív szám <strong>összege állandó</strong>, a szorzatuk akkor a legnagyobb, ha egyenlők. Ha a <strong>szorzatuk állandó</strong>, az összegük akkor a legkisebb, ha egyenlők.`]
  ],
  method: "",
  examples: [
    { lvl: "emelt", title: "A négy közép",
      q: R`Számítsd ki a 2 és a 8 számtani, mértani, harmonikus és négyzetes közepét, és ellenőrizd a sorrendet.`,
      steps: [R`$A=5$, $G=\sqrt{16}=4$, $H=\frac{2\cdot16}{10}=3{,}2$, $Q=\sqrt{\frac{4+64}2}=\sqrt{34}\approx5{,}83$.`, R`$2\le3{,}2\le4\le5\le5{,}83\le8$. ✓`],
      ans: R`$H=3{,}2$, $G=4$, $A=5$, $Q\approx5{,}83$.` },
    { lvl: "emelt", title: "Legnagyobb területű téglalap",
      q: R`Egy 40 m hosszú kerítéssel téglalap alakú területet kerítünk be. Mikor a legnagyobb a terület?`,
      steps: [R`Oldalak: $a,b>0$, $2a+2b=40$, $a+b=20$.`, R`$\sqrt{ab}\le\frac{a+b}2=10$, tehát $ab\le100$.`, R`Egyenlőség $a=b=10$ esetén – ez megengedett.`],
      ans: R`A $10\times10$-es négyzet, $100\ \text{m}^2$.` },
    { lvl: "emelt", title: "Összeg minimuma",
      q: R`Mi a $2x+\dfrac8x$ kifejezés legkisebb értéke, ha $x>0$?`,
      steps: [R`$2x>0$ és $\frac8x>0$, szorzatuk $16$ – állandó!`, R`$2x+\frac8x\ge2\sqrt{2x\cdot\frac8x}=2\cdot4=8$.`, R`Egyenlőség: $2x=\frac8x$, $x^2=4$, $x=2$ (pozitív).`],
      ans: R`A minimum 8, $x=2$-nél.` }
  ],
  mistakes: [
    R`Negatív számokra alkalmazod az egyenlőtlenséget – csak nemnegatív (mértani középnél) / pozitív számokra igaz.`,
    R`Nem ellenőrzöd, hogy az egyenlőség megvalósul-e. Ha nem, a becslés nem adja meg a szélsőértéket.`,
    R`Olyan két tagra alkalmazod, amelyek szorzata nem állandó – így a jobb oldal is függ $x$-től, nem kapsz számot.`
  ],
  check: R`<p>Próbálj ki néhány értéket a szélsőérték közelében (pl. $x=1{,}5$; $2$; $2{,}5$): a minimumnál kisebbet nem szabad kapnod.</p>`,
  practice: [
    { lvl: 1, q: R`Számítsd ki a 4 és a 9 számtani és mértani közepét.`, hints: [R`$G=\sqrt{36}$.`], sol: R`$A=6{,}5$, $G=6$.` },
    { lvl: 2, q: R`Bizonyítsd, hogy minden pozitív $x$-re $x+\dfrac1x\ge2$. Mikor van egyenlőség?`, hints: [R`$x\cdot\frac1x=1$ állandó.`],
      sol: R`$x+\frac1x\ge2\sqrt{x\cdot\frac1x}=2$. Egyenlőség $x=\frac1x$, azaz $x=1$ esetén.` },
    { lvl: 3, q: R`Egy $1\ \text{dm}^3$ térfogatú, négyzet alapú, felül nyitott dobozt készítünk. Mekkorák legyenek a méretei, hogy a legkevesebb anyag kelljen? (Használd a három tagra vonatkozó $\frac{u+v+w}3\ge\sqrt[3]{uvw}$ egyenlőtlenséget.)`,
      hints: [R`Alapél $a$, magasság $m$: $a^2m=1$, felszín $F=a^2+4am=a^2+\frac4a$.`, R`Írd fel: $a^2+\frac2a+\frac2a$ – három tag, szorzatuk állandó.`],
      sol: R`$F=a^2+\frac4a=a^2+\frac2a+\frac2a\ge3\sqrt[3]{a^2\cdot\frac2a\cdot\frac2a}=3\sqrt[3]4\approx4{,}76\ \text{dm}^2$. Egyenlőség: $a^2=\frac2a$, $a=\sqrt[3]2\approx1{,}26$ dm, $m=\frac1{a^2}=\frac{\sqrt[3]2}2\approx0{,}63$ dm. (Ellenőrizheted deriválással is.)` }
  ],
  summary: R`<ul><li>A számtani és mértani közép egyenlőtlenségét egy biztosan igaz négyzetből bizonyítod (szóbelin gyakori).</li><li>Állandó összeg → maximális szorzat egyenlő tagoknál; állandó szorzat → minimális összeg egyenlő tagoknál.</li><li>Szélsőértéknél mindig mutasd meg, hogy az egyenlőség elérhető.</li></ul>`,
  cards: [
    [R`Számtani és mértani közép`, R`$\frac{a+b}2\ge\sqrt{ab}$ ($a,b\ge0$)`],
    [R`Harmonikus közép`, R`$\frac{2ab}{a+b}$`],
    [R`Négyzetes közép`, R`$\sqrt{\frac{a^2+b^2}2}$`],
    [R`Közepek sorrendje`, R`$H\le G\le A\le Q$`]
  ],
  selfcheck: [
    [R`Miért kell az egyenlőség megvalósulását ellenőrizni?`, R`Mert a becslés csak alsó/felső korlátot ad; ha az egyenlőség nem teljesülhet, a valódi szélsőérték más.`],
    [R`Melyik közép az átlagsebesség, ha egy utat oda $v_1$, vissza $v_2$ sebességgel teszünk meg?`, R`A harmonikus közép.`]
  ],
  links: [["fuggveny-jellemzes","Másodfokú szélsőérték-feladatok."],["fuggvenyvizsgalat","Szélsőérték deriválással."],["stat-mutatok","Az átlag a számtani közép."]]
}

);
})();


;

/* 3. témakör: Függvények, az analízis elemei */
(function () {
const R = String.raw;
window.LESSONS.push(

{
  id: "fuggveny-fogalom", topic: "t3", title: "A függvény fogalma",
  blurb: "Értelmezési tartomány, képhalmaz, értékkészlet, helyettesítési érték, kölcsönösen egyértelmű függvény, műveletek függvényekkel, leszűkítés, inverz, összetett függvény.",
  reqs: ["3.1-K1","3.1-K2","3.1-K3","3.1-K4","3.1-K5","3.1-E1","3.1-E2","3.1-E3","3.1-E4"],
  goal: R`<p>Tudnod kell a függvény matematikai fogalmát és az alapvető függvénytani fogalmakat, szövegesen megadott függvényt képlettel felírni, helyettesítési értéket számolni és $f(x)=c$-ből $x$-et meghatározni, ismerni a kölcsönösen egyértelmű megfeleltetést, és egy ilyen hozzárendelést megfordítani, ábrázolni. Emelt szinten: a fogalmak <strong>pontos definíciója</strong>, függvények <strong>összege, különbsége, szorzata, hányadosa</strong>, <strong>leszűkítés és kiterjesztés</strong>, az <strong>inverzfüggvény</strong> és az <strong>összetett függvény</strong>.</p>`,
  concepts: [
    ["Függvény (pontos definíció)", R`Az $A$ halmazról a $B$ halmazba képező függvény olyan hozzárendelés, amely $A$ <strong>minden</strong> eleméhez $B$-nek <strong>pontosan egy</strong> elemét rendeli. Jelölés: $f\colon A\to B$, $x\mapsto f(x)$.`],
    ["Értelmezési tartomány, képhalmaz, értékkészlet", R`$D_f=A$: ahol értelmezett. $B$ a képhalmaz. Az értékkészlet $R_f=\{f(x)\mid x\in D_f\}\subseteq B$: a ténylegesen felvett értékek.`],
    ["Helyettesítési érték", R`$f(x_0)$: az $x_0$-hoz rendelt érték.`],
    ["Kölcsönösen egyértelmű (injektív) függvény", R`Különböző helyeken különböző értéket vesz fel: $x_1\ne x_2\Rightarrow f(x_1)\ne f(x_2)$. Grafikonon: minden vízszintes egyenes legfeljebb egyszer metszi.`],
    ["Műveletek függvényekkel (emelt)", R`$(f+g)(x)=f(x)+g(x)$, $(f\cdot g)(x)=f(x)g(x)$, $\left(\frac fg\right)(x)=\frac{f(x)}{g(x)}$ – értelmezési tartománya a közös rész, hányadosnál a $g(x)=0$ helyek nélkül.`],
    ["Leszűkítés, kiterjesztés (emelt)", R`$f$ leszűkítése egy $H\subseteq D_f$ halmazra: ugyanaz a hozzárendelés, csak $H$-n. Kiterjesztés ennek fordítottja. Például $x\mapsto x^2$ a $[0;\infty[$-re leszűkítve már kölcsönösen egyértelmű.`],
    ["Inverzfüggvény (emelt)", R`Ha $f$ kölcsönösen egyértelmű, inverze $f^{-1}\colon R_f\to D_f$, amelyre $f^{-1}(f(x))=x$. Grafikonja $f$ grafikonjának tükörképe az $y=x$ egyenesre.`],
    ["Összetett függvény (emelt)", R`$(f\circ g)(x)=f(g(x))$: előbb $g$-t, aztán $f$-et alkalmazzuk. $g$ a belső, $f$ a külső függvény. Általában $f\circ g\ne g\circ f$.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Szöveges függvény",
      q: R`Egy taxi alapdíja 1000 Ft, és kilométerenként 450 Ft-ot számol. Írd fel a fizetendő összeget a megtett út függvényében! Hány km-t utazott, aki 6400 Ft-ot fizetett?`,
      steps: [R`$f(x)=1000+450x$, $x\ge0$ (km).`, R`$f(x)=6400$: $450x=5400$, $x=12$.`],
      ans: R`$f(x)=450x+1000$; 12 km-t.` },
    { lvl: "emelt", title: "Inverz",
      q: R`Határozd meg $f(x)=2x-3$ ($x\in\mathbb{R}$) és $g(x)=x^2+1$ ($x\ge0$) inverzét.`,
      steps: [R`$y=2x-3\Rightarrow x=\frac{y+3}2$, tehát $f^{-1}(x)=\frac{x+3}2$, $x\in\mathbb{R}$.`, R`$g$ a $[0;\infty[$-en szigorúan nő, így kölcsönösen egyértelmű, $R_g=[1;\infty[$.`, R`$y=x^2+1\Rightarrow x=\sqrt{y-1}$ (mert $x\ge0$). $g^{-1}(x)=\sqrt{x-1}$, $x\ge1$.`, R`Ellenőrzés: $g(g^{-1}(x))=(x-1)+1=x$. ✓`],
      ans: R`$f^{-1}(x)=\frac{x+3}2$; $g^{-1}(x)=\sqrt{x-1}$, $x\ge1$.` },
    { extra: true, lvl: "emelt", title: "Összetett függvény",
      q: R`$f(x)=x^2$, $g(x)=x+1$. Add meg $f\circ g$ és $g\circ f$ hozzárendelési szabályát!`,
      steps: [R`$(f\circ g)(x)=f(x+1)=(x+1)^2$.`, R`$(g\circ f)(x)=g(x^2)=x^2+1$.`, R`$x=1$-re: $4\ne2$, tehát a sorrend számít.`],
      ans: R`$(x+1)^2$ és $x^2+1$.` }
  ],
  mistakes: [
    R`Olyan hozzárendelést tekintesz függvénynek, amely egy $x$-hez két értéket rendel (pl. kör grafikonja).`,
    R`Az értékkészletet összekevered a képhalmazzal.`,
    R`Nem kölcsönösen egyértelmű függvénynek „inverzét” képzed leszűkítés nélkül.`,
    R`Az $f^{-1}(x)$ jelölést $\frac1{f(x)}$-nek olvasod.`,
    R`Összetett függvénynél felcseréled a belső és a külső függvényt.`
  ],
  check: R`<p>Inverznél számold ki $f(f^{-1}(x))$-et vagy próbáld ki egy konkrét számon: $f(5)=7$ és $f^{-1}(7)=5$? Grafikonon: a két görbe szimmetrikus-e az $y=x$-re.</p>`,
  practice: [
    { lvl: 1, q: R`$f(x)=\dfrac{2x-1}{x+3}$. Mennyi $f(2)$? Mi az értelmezési tartomány? Hol veszi fel a függvény az 1 értéket?`,
      hints: [R`A nevező nem lehet 0.`, R`$\frac{2x-1}{x+3}=1$ → $2x-1=x+3$.`],
      sol: R`$f(2)=\frac35$. $D_f=\mathbb{R}\setminus\{-3\}$. $2x-1=x+3$, $x=4$.` },
    { lvl: 2, q: R`Add meg az $f(x)=\dfrac{x+1}{x-2}$ ($x\ne2$) függvény inverzét.`,
      hints: [R`$y(x-2)=x+1$; gyűjtsd az $x$-es tagokat egy oldalra.`],
      sol: R`$yx-2y=x+1$, $x(y-1)=2y+1$, $x=\frac{2y+1}{y-1}$. $f^{-1}(x)=\frac{2x+1}{x-1}$, $x\ne1$ (ez épp $f$ értékkészlete: $\mathbb{R}\setminus\{1\}$).` },
    { lvl: 3, q: R`$f(x)=\sqrt x$, $g(x)=4-x^2$. Add meg $f\circ g$ értelmezési tartományát és értékkészletét!`,
      hints: [R`$f(g(x))=\sqrt{4-x^2}$.`, R`A gyök alatt $\ge0$: $4-x^2\ge0$.`],
      sol: R`$(f\circ g)(x)=\sqrt{4-x^2}$. ÉT: $-2\le x\le2$. A gyök alatti kifejezés értékei $[0;4]$, így az értékkészlet $[0;2]$. (A grafikon egy félkör.)` }
  ],
  summary: R`<ul><li>Kölcsönösen egyértelmű → van inverz; grafikonja tükörkép az $y=x$-re.</li><li>Összetett függvénynél a sorrend számít.</li><li>Leszűkítéssel nem kölcsönösen egyértelmű függvényből is képezhető inverz.</li></ul>`,
  cards: [
    [R`Függvény definíciója`, R`Hozzárendelés, amely $A$ minden eleméhez $B$ pontosan egy elemét rendeli.`],
    [R`Inverzfüggvény feltétele`, R`A függvény kölcsönösen egyértelmű.`],
    [R`Inverz grafikonja`, R`Tükörkép az $y=x$ egyenesre.`],
    [R`Összetett függvény`, R`$(f\circ g)(x)=f(g(x))$`],
    [R`Értékkészlet`, R`$R_f=\{f(x)\mid x\in D_f\}$`]
  ],
  selfcheck: [
    [R`Kölcsönösen egyértelmű-e az $x\mapsto x^3$ függvény?`, R`Igen, szigorúan növekvő; inverze $x\mapsto\sqrt[3]x$.`],
    [R`Mi az $x\mapsto\sin x$ szokásos leszűkítése, amelyen van inverze?`, R`$\left[-\frac\pi2;\frac\pi2\right]$.`]
  ],
  links: [["alapfuggvenyek","Az alapfüggvények és inverzeik (pl. exponenciális–logaritmus)."],["transzformaciok","A függvénytranszformációk összetett függvények."],["szamossag","A kölcsönösen egyértelmű megfeleltetés a számosságnál is központi."],["derivalt","Az összetett függvény deriválása."]]
},

{
  id: "alapfuggvenyek", topic: "t3", title: "Alapfüggvények",
  blurb: "Lineáris, másodfokú, négyzetgyök-, reciprok-, hatvány-, abszolútérték-, exponenciális, logaritmus- és trigonometrikus függvények ábrázolása és jellemzése.",
  reqs: ["3.2-K1","3.2-E1","3.2-E2"],
  goal: R`<p>Tudnod kell ábrázolni és jellemezni: $x\mapsto ax+b$, $x^2$, $ax^2+bx+c$, $\sqrt x$, $\frac1x$, $a^x$. Emelt szinten: $x^n$ ($n\in\mathbb{N}^+$), $|x|$, $\frac ax$, $\sin x$, $\cos x$, $\mathrm{tg}\,x$, $\log_ax$, és ezekből <strong>összetett függvényeket</strong> képezni.</p>`,
  concepts: [
    ["Lineáris: $ax+b$", R`Egyenes; $a$ a meredekség (1 egység jobbra lépve ennyit lép fel/le), $b$ az $y$-tengelymetszet. $a>0$: növekvő, $a<0$: csökkenő, $a=0$: konstans.`],
    ["Másodfokú: $ax^2+bx+c$", R`Parabola. $a>0$: felfelé nyílik (minimuma van), $a<0$: lefelé (maximuma van). Csúcspont: $x_0=-\frac b{2a}$; teljes négyzetté alakítással $a(x-u)^2+v$, csúcs $(u;v)$.`],
    [R`$\sqrt x$`, R`$D=[0;\infty[$, $R=[0;\infty[$, szigorúan nő, az $x^2$ ($x\ge0$) inverze.`],
    [R`$\frac1x$ és $\frac ax$`, R`Hiperbola, $D=\mathbb{R}\setminus\{0\}$. $a>0$: az I. és III. negyedben, mindkét ágon csökkenő (de az egész ÉT-n nem monoton!). Páratlan függvény.`],
    ["$x^n$ (emelt)", R`$n$ páros: páros függvény, $[0;\infty[$-en nő, minimum 0-ban. $n$ páratlan: páratlan függvény, szigorúan nő.`],
    ["$|x|$ (emelt)", R`„V” alakú, minimum $(0;0)$, páros függvény.`],
    [R`$a^x$ ($a>0$, $a\ne1$)`, R`$D=\mathbb{R}$, $R=]0;\infty[$, átmegy a $(0;1)$ ponton. $a>1$: szigorúan nő; $0<a<1$: szigorúan csökken. Az $x$-tengely aszimptota.`],
    [R`$\log_ax$ (emelt)`, R`Az $a^x$ inverze. $D=]0;\infty[$, $R=\mathbb{R}$, átmegy az $(1;0)$ ponton. $a>1$: nő; $0<a<1$: csökken.`],
    [R`$\sin x$, $\cos x$ (emelt)`, R`$D=\mathbb{R}$, $R=[-1;1]$, periódus $2\pi$. $\sin$ páratlan, zérushelyei $k\pi$; $\cos$ páros, zérushelyei $\frac\pi2+k\pi$.`],
    [R`$\mathrm{tg}\,x$ (emelt)`, R`$D=\mathbb{R}\setminus\{\frac\pi2+k\pi\}$, $R=\mathbb{R}$, periódus $\pi$, páratlan, a periódusokon belül szigorúan nő, függőleges aszimptoták.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Másodfokú függvény jellemzése",
      q: R`Jellemezd az $f(x)=x^2-4x+3$ függvényt!`,
      steps: [R`Teljes négyzet: $f(x)=(x-2)^2-1$. Csúcs: $(2;-1)$.`, R`$D=\mathbb{R}$; $R=[-1;\infty[$.`, R`Zérushelyek: $(x-2)^2=1$, $x=1$ és $x=3$.`, R`$]-\infty;2]$-n szigorúan csökken, $[2;\infty[$-en szigorúan nő.`, R`Minimum: $x=2$-ben, értéke $-1$. Nincs maximuma.`],
      ans: R`Csúcs $(2;-1)$, zérushelyek $1$ és $3$, $R_f=[-1;\infty[$.` },
    { lvl: "emelt", title: "Logaritmusfüggvény",
      q: R`Jellemezd az $f(x)=\log_{\frac12}x$ függvényt, és add meg, hol pozitív!`,
      steps: [R`$D=]0;\infty[$, $R=\mathbb{R}$, zérushely $x=1$.`, R`Az alap $\frac12<1$, ezért szigorúan csökkenő.`, R`Így $f(x)>0\iff x<1$, azaz $0<x<1$.`, R`Nincs szélsőértéke, nem korlátos, konvex.`],
      ans: R`Szigorúan csökkenő, $0<x<1$ esetén pozitív.` },
    { extra: true, lvl: "emelt", title: "Összetett függvény képzése",
      q: R`Írd fel az $f(x)=\sin x$ és $g(x)=|x|$ függvényekből képzett $f\circ g$ és $g\circ f$ függvényt, és mondj egy-egy tulajdonságot!`,
      steps: [R`$(f\circ g)(x)=\sin|x|$: páros függvény (mert $|{-x}|=|x|$), nem periodikus.`, R`$(g\circ f)(x)=|\sin x|$: periódusa $\pi$, értékkészlete $[0;1]$.`],
      ans: R`$\sin|x|$ páros; $|\sin x|$ periódusa $\pi$.` }
  ],
  mistakes: [
    R`Az $\frac1x$ függvényt „csökkenőnek” mondod az egész ÉT-n – két különálló ágon csökken, de $-1<1$ és $\frac1{-1}<\frac11$.`,
    R`Az $a^x$ értékkészletébe a 0-t is beleveszed.`,
    R`A $\log_ax$ ÉT-jébe a 0-t vagy negatív számot veszel.`,
    R`A parabola csúcspontjának $x$-koordinátáját $\frac b{2a}$-nak írod (előjelhiba).`
  ],
  check: R`<p>Helyettesíts be néhány jellegzetes értéket (0, 1, -1, zérushely) és nézd meg, a grafikonod átmegy-e ezeken. Számológéppel értéktáblázatot is készíthetsz.</p>`,
  practice: [
    { lvl: 1, q: R`Írd fel annak a lineáris függvénynek a hozzárendelési szabályát, amely átmegy a $(1;3)$ és $(3;-1)$ pontokon.`,
      hints: [R`Meredekség: $\frac{-1-3}{3-1}$.`], sol: R`$m=-2$, $f(x)=-2x+5$. Ellenőrzés: $f(1)=3$, $f(3)=-1$. ✓` },
    { lvl: 2, q: R`Jellemezd a $g(x)=2^x-4$ függvényt (ÉT, ÉK, zérushely, monotonitás, előjel)!`,
      hints: [R`A $2^x$ grafikonját 4-gyel lefelé toltuk.`],
      sol: R`$D=\mathbb{R}$, $R=]-4;\infty[$, zérushely $x=2$, szigorúan nő, $x<2$-re negatív, $x>2$-re pozitív, az $y=-4$ vízszintes aszimptota.` },
    { lvl: 3, q: R`Határozd meg az $f(x)=\lg(x^2-4x+5)$ függvény értelmezési tartományát, értékkészletét és minimumát!`,
      hints: [R`$x^2-4x+5=(x-2)^2+1\ge1$.`, R`Az $\lg$ szigorúan nő.`],
      sol: R`$(x-2)^2+1\ge1>0$ minden $x$-re, így $D=\mathbb{R}$. Mivel $\lg$ szigorúan nő, a minimum ott van, ahol a belső kifejezés minimális: $x=2$, $f(2)=\lg1=0$. A belső kifejezés értékkészlete $[1;\infty[$, így $R_f=[0;\infty[$.` }
  ],
  summary: R`<ul><li>Minden alapfüggvénynél tudd: ÉT, ÉK, zérushely, monotonitás, szélsőérték, nevezetes pontok.</li><li>$a^x$ és $\log_ax$ egymás inverzei; $a>1$: nőnek, $0<a<1$: csökkennek.</li><li>Trigonometrikusak: $\sin$, $\cos$ periódusa $2\pi$, $\mathrm{tg}$-é $\pi$.</li></ul>`,
  cards: [
    [R`Parabola csúcsának $x$-koordinátája`, R`$x_0=-\dfrac b{2a}$`],
    [R`$a^x$ tulajdonságai`, R`$D=\mathbb{R}$, $R=]0;\infty[$, átmegy $(0;1)$-en.`],
    [R`$\log_ax$ tulajdonságai`, R`$D=]0;\infty[$, $R=\mathbb{R}$, átmegy $(1;0)$-n.`],
    [R`$\mathrm{tg}\,x$ periódusa és ÉT-je`, R`$\pi$; $\mathbb{R}\setminus\{\frac\pi2+k\pi\}$`],
    [R`$\sin x$ zérushelyei`, R`$x=k\pi$, $k\in\mathbb{Z}$`]
  ],
  selfcheck: [
    [R`Milyen $a$ esetén csökkenő az $x\mapsto a^x$?`, R`$0<a<1$.`],
    [R`Páros vagy páratlan az $x\mapsto x^3$?`, R`Páratlan: $(-x)^3=-x^3$.`]
  ],
  links: [["transzformaciok","Az alapfüggvények transzformáltjai."],["fuggveny-jellemzes","A jellemzés szempontjai részletesen."],["masodfoku","A másodfokú függvény zérushelyei."],["szogfuggvenyek","A szögfüggvények általános definíciója."]]
},

{
  id: "transzformaciok", topic: "t3", title: "Függvénytranszformációk",
  blurb: R`$f(x)+c$, $f(x+c)$, $c\cdot f(x)$, $|f(x)|$, $c\cdot f(x+b)+d$ és $c\cdot f(ax)+d$ grafikonja.`,
  reqs: ["3.2.1-K1","3.2.1-K2","3.2.1-E1"],
  goal: R`<p>Tudnod kell értéktáblázat és képlet alapján függvényt ábrázolni, a grafikonról adatokat leolvasni, és néhány lépéses transzformációval ($f(x)+c$, $f(x+c)$, $c\cdot f(x)$, $|f(x)|$) ábrázolni. Emelt szinten: $c\cdot f(x+b)+d$ és $c\cdot f(ax)+d$ alakú transzformáltak az összes alapfüggvényre.</p>`,
  concepts: [
    ["$f(x)+c$", R`Eltolás az $y$-tengely mentén $c$-vel (felfelé, ha $c>0$).`],
    ["$f(x+c)$", R`Eltolás az $x$-tengely mentén $-c$-vel: $c>0$ esetén <strong>balra</strong>! Pl. $(x-2)^2$ jobbra tolódik 2-vel.`],
    [R`$c\cdot f(x)$`, R`Nyújtás az $y$-tengely mentén $c$-szeresére; $c<0$ esetén tükrözés is az $x$-tengelyre.`],
    ["$|f(x)|$", R`Az $x$-tengely alatti részeket felfelé tükrözzük.`],
    ["$f(ax)$ (emelt)", R`Az $x$-tengely mentén $\frac1{|a|}$-szeresére változik ($|a|>1$: zsugorítás, $|a|<1$: nyújtás; $a<0$: tükrözés az $y$-tengelyre is). Pl. $\sin2x$ periódusa $\pi$.`],
    ["Sorrend (emelt)", R`$c\cdot f(x+b)+d$ esetén: 1. eltolás vízszintesen ($-b$), 2. nyújtás $c$-vel, 3. eltolás függőlegesen ($d$). Belülről kifelé haladj!`],
    ["Ábrázolás értéktáblázattal", R`Ha nem látod, melyik alapfüggvényből indulj, válassz néhány $x$ értéket, számítsd ki hozzájuk $f(x)$-et, ábrázold a pontokat, és kösd össze őket folytonos vonallal – de csak ott, ahol a függvény értelmezve van.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Másodfokú transzformált",
      q: R`Ábrázold és jellemezd: $f(x)=2(x-1)^2-3$.`,
      steps: [R`Alapfüggvény $x^2$, jobbra 1-gyel, kétszeres nyújtás, le 3-mal.`, R`Csúcs: $(1;-3)$; minimum $-3$; $R=[-3;\infty[$.`, R`Zérushelyek: $(x-1)^2=1{,}5$, $x=1\pm\sqrt{1{,}5}\approx1\pm1{,}22$.`],
      ans: R`Csúcs $(1;-3)$, felfelé nyíló, „karcsúbb” parabola.` },
    { extra: true, lvl: "alap", title: "Abszolútérték",
      q: R`Ábrázold: $g(x)=|x^2-4|$. Hány megoldása van a $|x^2-4|=3$ egyenletnek?`,
      steps: [R`$x^2-4$ parabola, zérushelyek $\pm2$, csúcs $(0;-4)$.`, R`A $[-2;2]$ közötti részt (ami a tengely alatt van) felfelé tükrözzük: csúcs $(0;4)$ lesz.`, R`Az $y=3$ egyenes 4 pontban metszi a grafikont (kettő a „púpon”, kettő a szárakon).`],
      ans: R`4 megoldás: $x=\pm1$ és $x=\pm\sqrt7$.` },
    { lvl: "emelt", title: "Trigonometrikus transzformált",
      q: R`Jellemezd: $h(x)=-2\sin(2x)+1$.`,
      steps: [R`$\sin(2x)$: periódus $\frac{2\pi}2=\pi$.`, R`$-2\cdot$: amplitúdó 2, tükrözve; $+1$: fel 1-gyel.`, R`Értékkészlet: $\sin(2x)\in[-1;1]$, így $h(x)\in[-1;3]$.`, R`Maximum 3, ha $\sin2x=-1$: $x=-\frac\pi4+k\pi$; minimum $-1$, ha $\sin2x=1$: $x=\frac\pi4+k\pi$.`],
      ans: R`Periódus $\pi$, $R=[-1;3]$, max. $x=-\frac\pi4+k\pi$, min. $x=\frac\pi4+k\pi$.` }
  ],
  mistakes: [
    R`$f(x+c)$-t $c$ irányába tolod el – ellenkező irányba kell!`,
    R`$f(2x)$-et nyújtásnak gondolod; valójában az $x$-tengely mentén zsugorítás (felére).`,
    R`Rossz sorrendben végzed a lépéseket: $2(x-1)^2$ nem ugyanaz, mint $(2x-1)^2$.`,
    R`$|f(x)|$ és $f(|x|)$ összekeverése: az utóbbinál a jobb oldali részt tükrözzük az $y$-tengelyre.`
  ],
  check: R`<p>Válassz egy pontot a grafikonodon, és számold ki a képletből is az értékét. Ha egyezik, jó irányba transzformáltál.</p>`,
  practice: [
    { lvl: 1, q: R`Hogyan kapjuk meg az $f(x)=(x+3)^2-2$ grafikonját az $x^2$-ből? Mi a csúcspont?`, hints: [R`$x+3$ → balra.`], sol: R`Balra 3-mal, le 2-vel; csúcs $(-3;-2)$.` },
    { lvl: 2, q: R`Ábrázold és jellemezd: $f(x)=\dfrac2{x-1}+1$.`, hints: [R`Alapfüggvény $\frac1x$; jobbra 1, kétszeres nyújtás, fel 1.`],
      sol: R`Hiperbola, aszimptoták: $x=1$ és $y=1$. $D=\mathbb{R}\setminus\{1\}$, $R=\mathbb{R}\setminus\{1\}$, mindkét ágon szigorúan csökken, zérushely: $\frac2{x-1}=-1$, $x=-1$.` },
    { lvl: 3, q: R`Add meg a $g(x)=3\cos\left(\frac x2-\frac\pi4\right)$ függvény periódusát, értékkészletét és maximumhelyeit!`,
      hints: [R`$\frac x2-\frac\pi4=\frac12\left(x-\frac\pi2\right)$.`, R`A koszinusz maximuma ott, ahol a belső kifejezés $2k\pi$.`],
      sol: R`Periódus: $\dfrac{2\pi}{\frac12}=4\pi$. $R=[-3;3]$. Maximum: $\frac x2-\frac\pi4=2k\pi$, $x=\frac\pi2+4k\pi$, $k\in\mathbb{Z}$.` }
  ],
  summary: R`<ul><li>A függvényértékre ható (külső) transzformáció úgy hat, ahogy várnád: eltol, nyújt, tükröz.</li><li>A zárójelen belüli (belső) transzformáció fordítva hat; több lépésnél belülről kifelé haladj.</li><li>Kövess végig jellemző pontokat.</li></ul>`,
  cards: [
    [R`$f(x-c)$, $c>0$`, R`Eltolás jobbra $c$-vel.`],
    [R`$c\cdot f(x)$, $c<0$`, R`$|c|$-szeres nyújtás + tükrözés az $x$-tengelyre.`],
    [R`$f(ax)$ hatása`, R`Az $x$-tengely mentén $\frac1{|a|}$-szeresére változik ($|a|>1$: zsugorítás, $|a|<1$: nyújtás); $a<0$ esetén tükrözés az $y$-tengelyre is.`],
    [R`$\sin(ax)$ periódusa`, R`$\dfrac{2\pi}{|a|}$`]
  ],
  selfcheck: [
    [R`Mi lesz az $x^2$ grafikonjából $f(x)=-(x-2)^2$?`, R`Jobbra 2-vel tolt, lefelé nyíló parabola, csúcs $(2;0)$.`],
    [R`Mi az $f(|x|)$ grafikonja?`, R`$f$ grafikonjának $x\ge0$ része és annak tükörképe az $y$-tengelyre.`]
  ],
  links: [["alapfuggvenyek","Az alapfüggvények, amelyeket transzformálunk."],["fuggveny-jellemzes","A tulajdonságok leolvasása transzformációk segítségével."],["egybevagosag","A geometriai transzformációk és a függvénytranszformációk kapcsolata."]]
},

{
  id: "fuggveny-jellemzes", topic: "t3", title: "Függvények jellemzése",
  blurb: "Értékkészlet, zérushely, monotonitás, szélsőérték, periodicitás, paritás, korlátosság, konvexitás, másodfokú szélsőérték-feladatok.",
  reqs: ["3.2.2-K1","3.2.2-E1","3.2.2-E2","3.2.2-E3","3.2.2-E4"],
  goal: R`<p>Tudnod kell egyszerű függvényeket grafikon alapján jellemezni: értékkészlet, zérushely, növekedés, fogyás, szélsőérték. Emelt szinten: <strong>periodicitás, paritás, korlátosság</strong>; a tulajdonságok meghatározása <strong>transzformációk segítségével</strong>; <strong>konvexitás és konkavitás</strong>; és <strong>másodfokú függvényre vezető szélsőérték-feladatok</strong>.</p>`,
  concepts: [
    ["Monotonitás", R`$f$ egy intervallumon szigorúan nő, ha $x_1<x_2\Rightarrow f(x_1)<f(x_2)$; szigorúan csökken, ha $f(x_1)>f(x_2)$.`],
    ["Szélsőérték", R`Abszolút maximum: $f(x_0)\ge f(x)$ minden $x\in D_f$-re. Helyi (lokális) maximum: egy környezetben a legnagyobb. Minimum hasonlóan.`],
    ["Paritás (emelt)", R`Páros: $f(-x)=f(x)$ (szimmetrikus az $y$-tengelyre). Páratlan: $f(-x)=-f(x)$ (szimmetrikus az origóra). Feltétel: az ÉT szimmetrikus a 0-ra.`],
    ["Periodicitás (emelt)", R`$f$ periodikus $p>0$ periódussal, ha $f(x+p)=f(x)$ minden $x$-re. A legkisebb ilyen $p$ a periódus.`],
    ["Korlátosság (emelt)", R`Felülről korlátos, ha van $K$, hogy $f(x)\le K$ mindenhol; alulról hasonlóan. Korlátos, ha mindkettő.`],
    ["Konvexitás (emelt)", R`Konvex egy intervallumon, ha bármely két pontját összekötő húr a grafikon fölött (nem alatta) halad. Konkáv, ha alatta. Pl. $x^2$ konvex, $\sqrt x$ konkáv.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Grafikon alapján",
      q: R`Jellemezd a $[-3;3]$-on értelmezett $f(x)=x^2-2|x|$ függvényt.`,
      steps: [R`$x\ge0$: $x^2-2x=(x-1)^2-1$; $x<0$: $(x+1)^2-1$.`, R`Zérushelyek: $-2$, $0$, $2$.`, R`Minimum $-1$ az $x=\pm1$ helyeken; maximum $f(\pm3)=3$; helyi maximum $f(0)=0$.`, R`Csökken $[-3;-1]$-en és $[0;1]$-en, nő $[-1;0]$-n és $[1;3]$-on. $R=[-1;3]$.`],
      ans: R`$R=[-1;3]$, min. $-1$ ($x=\pm1$), max. $3$ ($x=\pm3$).` },
    { extra: true, lvl: "emelt", title: "Paritás",
      q: R`Páros vagy páratlan: (a) $f(x)=x^3-x$; (b) $g(x)=x^2+\cos x$; (c) $h(x)=x^2+x$?`,
      steps: [R`(a) $f(-x)=-x^3+x=-f(x)$: páratlan.`, R`(b) $g(-x)=x^2+\cos x=g(x)$: páros.`, R`(c) $h(-1)=0$, $h(1)=2$: sem $h(-1)=h(1)$, sem $h(-1)=-h(1)$: egyik sem.`],
      ans: R`(a) páratlan, (b) páros, (c) egyik sem.` },
    { lvl: "emelt", title: "Szélsőérték-feladat",
      q: R`Egy folyó mellett téglalap alakú területet kerítünk el 100 m kerítéssel; a folyó felőli oldalra nem kell kerítés. Mekkora lehet a legnagyobb terület?`,
      steps: [R`A folyóra merőleges oldalak $x$, a párhuzamos $100-2x$; $0<x<50$.`, R`$T(x)=x(100-2x)=-2x^2+100x$.`, R`Csúcs: $x=-\frac{100}{2\cdot(-2)}=25$; ez az ÉT-ben van.`, R`$T(25)=25\cdot50=1250$.`],
      ans: R`$25\times50$ m-es téglalap, $1250\ \text{m}^2$.` }
  ],
  mistakes: [
    R`A szélsőérték <em>helyét</em> és <em>értékét</em> összekevered – mindkettőt meg kell adni.`,
    R`Szélsőérték-feladatnál nem nézed meg, hogy a csúcs a megengedett tartományba esik-e.`,
    R`Paritásnál egy-két példából vonsz le következtetést – általánosan kell igazolni $f(-x)$-szel.`,
    R`„Konvex” és „konkáv” felcserélése: konvex = felfelé „tálszerű”.`
  ],
  check: R`<p>Próbálj ki a szélsőhely két oldalán egy-egy értéket: a maximumnál mindkettőnek kisebbnek kell lennie. Paritásnál nézd meg a grafikon szimmetriáját.</p>`,
  practice: [
    { lvl: 1, q: R`Mi az $f(x)=-x^2+6x-5$ függvény maximuma, és hol veszi fel?`, hints: [R`$x_0=-\frac{6}{2\cdot(-1)}$.`], sol: R`$x_0=3$, $f(3)=-9+18-5=4$. Maximum 4, az $x=3$ helyen.` },
    { lvl: 2, q: R`Két pozitív szám összege 12. Mikor minimális a négyzeteik összege?`, hints: [R`$f(x)=x^2+(12-x)^2$, $0<x<12$.`],
      sol: R`$f(x)=2x^2-24x+144=2(x-6)^2+72$. Minimum $x=6$-nál: mindkét szám 6, a négyzetösszeg 72.` },
    { lvl: 3, q: R`Egy 20 cm átfogójú derékszögű háromszögbe téglalapot írunk úgy, hogy két oldala a befogókon legyen. A befogók 12 és 16 cm. Mekkora a legnagyobb téglalap területe?`,
      hints: [R`Helyezd koordináta-rendszerbe: a befogók a tengelyeken, az átfogó egyenese $\frac x{16}+\frac y{12}=1$.`, R`A téglalap csúcsa az átfogón: $y=12-\frac34x$.`],
      sol: R`$T(x)=x\left(12-\frac34x\right)=-\frac34x^2+12x$, $0<x<16$. Csúcs: $x=8$, $T(8)=8\cdot6=48\ \text{cm}^2$ (a háromszög területének fele).` }
  ],
  summary: R`<ul><li>A paritást általános $f(-x)$-szel vizsgáld, ne egy-két számmal.</li><li>Másodfokú szélsőérték: csúcspont, ellenőrizd az ÉT-t.</li><li>Szélsőérték-feladatnál a méreteket és a szélsőértéket is add meg.</li></ul>`,
  cards: [
    [R`Páros függvény`, R`$f(-x)=f(x)$; szimmetrikus az $y$-tengelyre.`],
    [R`Páratlan függvény`, R`$f(-x)=-f(x)$; szimmetrikus az origóra.`],
    [R`Konvex függvény`, R`A grafikon bármely két pontját összekötő húr nincs a grafikon alatt.`],
    [R`Periodikus függvény`, R`$f(x+p)=f(x)$ minden $x$-re.`]
  ],
  selfcheck: [
    [R`Lehet-e egy függvény páros és páratlan is?`, R`Igen, az azonosan 0 függvény (szimmetrikus ÉT-n).`],
    [R`Korlátos-e az $x\mapsto\frac1{1+x^2}$?`, R`Igen: $0<\frac1{1+x^2}\le1$.`]
  ],
  links: [["alapfuggvenyek","Az alapfüggvények tulajdonságai."],["transzformaciok","Tulajdonságok átvitele transzformációkkal."],["fuggvenyvizsgalat","Szélsőérték és konvexitás deriválással."],["kozepertekek","Szélsőérték közepek segítségével."]]
},

{
  id: "sorozatok", topic: "t3", title: "Sorozatok",
  blurb: "A sorozat fogalma és megadási módjai, monoton és korlátos sorozatok, a konvergencia szemléletes fogalma és definíciója, határérték-tételek.",
  reqs: ["3.3-K1","3.3-E1","3.3-E2","3.3-E3"],
  goal: R`<p>Ismerned kell a számsorozat fogalmát és megadási módjait (utasítás, képlet, rekurzió). Emelt szinten: sorozat jellemzése (<strong>korlátosság, monotonitás</strong>), a <strong>konvergencia</strong> szemléletes fogalma és definíciója egyszerű sorozatokra, és a konvergens sorozatok összegének, különbségének, szorzatának, hányadosának határértékére vonatkozó tételek alkalmazása.</p>`,
  concepts: [
    ["Sorozat", R`A pozitív egészeken értelmezett függvény: $n\mapsto a_n$. Megadás: képlettel ($a_n=2n+1$), rekurzióval ($a_1=1$, $a_{n+1}=2a_n+1$), utasítással („a prímszámok növekvő sorrendben”).`],
    ["Monotonitás (emelt)", R`Szigorúan növekvő, ha $a_{n+1}>a_n$ minden $n$-re. Vizsgálat: $a_{n+1}-a_n$ előjele, vagy pozitív tagoknál $\frac{a_{n+1}}{a_n}$ és 1 viszonya.`],
    ["Korlátosság (emelt)", R`Felülről korlátos, ha van $K$, hogy $a_n\le K$ minden $n$-re; alulról hasonlóan.`],
    ["Konvergencia (emelt)", R`Az $(a_n)$ sorozat határértéke $A$, ha bármely $\varepsilon>0$ számhoz van olyan $N$ küszöbindex, hogy $n>N$ esetén $|a_n-A|<\varepsilon$. Jelölés: $\lim_{n\to\infty}a_n=A$. Szemléletesen: a tagok egy idő után tetszőlegesen közel kerülnek $A$-hoz és ott is maradnak.`],
    ["Határérték-tételek (emelt)", R`Ha $a_n\to A$ és $b_n\to B$, akkor $a_n\pm b_n\to A\pm B$, $a_nb_n\to AB$, és ha $B\ne0$, $b_n\ne0$: $\frac{a_n}{b_n}\to\frac AB$.`],
    ["Nevezetes határértékek", R`$\frac1n\to0$; $q^n\to0$, ha $|q|<1$; konstans sorozat a konstanshoz tart.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Rekurzív sorozat",
      q: R`$a_1=2$, $a_{n+1}=3a_n-1$. Írd fel az első öt tagot!`,
      steps: [R`$a_2=5$, $a_3=14$, $a_4=41$, $a_5=122$.`],
      ans: R`$2;5;14;41;122$` },
    { lvl: "emelt", title: "Monotonitás, korlátosság, határérték",
      q: R`Vizsgáld az $a_n=\dfrac{2n+1}{n+1}$ sorozatot!`,
      steps: [R`Átalakítás: $a_n=\dfrac{2(n+1)-1}{n+1}=2-\dfrac1{n+1}$.`, R`$\frac1{n+1}$ szigorúan csökken, tehát $a_n$ szigorúan nő.`, R`Korlátok: $a_1=1{,}5$ a legkisebb, és $a_n<2$ minden $n$-re: $1{,}5\le a_n<2$.`, R`Határérték: $\frac1{n+1}\to0$, tehát $a_n\to2$.`, R`Definícióval: $|a_n-2|=\frac1{n+1}<\varepsilon\iff n>\frac1\varepsilon-1$. Pl. $\varepsilon=0{,}01$: $N=99$.`],
      ans: R`Szigorúan növő, korlátos, határértéke 2.` },
    { extra: true, lvl: "emelt", title: "Határérték-tételek",
      q: R`Számítsd ki: $\lim\limits_{n\to\infty}\dfrac{3n^2-n+5}{2n^2+7}$.`,
      steps: [R`Osszunk $n^2$-tel: $\dfrac{3-\frac1n+\frac5{n^2}}{2+\frac7{n^2}}$.`, R`A számláló $3$-hoz, a nevező $2$-höz tart (és $2\ne0$).`],
      ans: R`$\frac32$` }
  ],
  mistakes: [
    R`Rekurzív sorozatnál nem az előző tagot használod.`,
    R`Határértéknél „$\frac\infty\infty=1$”-et írsz – nem szabad, előbb oszd el a legmagasabb hatvánnyal.`,
    R`Azt hiszed, korlátos sorozat mindig konvergens: $(-1)^n$ korlátos, de nem konvergens.`,
    R`A definícióban a küszöbindexet $\varepsilon$-tól függetlennek gondolod.`
  ],
  check: R`<p>Számold ki számológéppel a sorozat néhány nagy indexű tagját (pl. $n=100$, $n=10\,000$), és nézd meg, közelít-e a kapott határértékhez.</p>`,
  practice: [
    { lvl: 1, q: R`Írd fel az $a_n=(-1)^n\cdot\dfrac1n$ sorozat első négy tagját. Monoton-e?`, hints: [R`Figyelj az előjelre.`],
      sol: R`$-1;\ \frac12;\ -\frac13;\ \frac14$. Nem monoton (váltakozó előjelű), de korlátos és 0-hoz tart.` },
    { lvl: 2, q: R`Számítsd ki: $\lim\limits_{n\to\infty}\dfrac{5n-2}{n^2+1}$ és $\lim\limits_{n\to\infty}\left(\dfrac23\right)^n\cdot(4+\frac1n)$.`, hints: [R`Az első: oszd el $n^2$-tel.`, R`$q^n\to0$, ha $|q|<1$.`],
      sol: R`Első: $\frac{\frac5n-\frac2{n^2}}{1+\frac1{n^2}}\to\frac01=0$. Második: $0\cdot4=0$.` },
    { lvl: 3, q: R`Igazold a definíció alapján, hogy $a_n=\dfrac{3n}{n+2}$ határértéke 3, és add meg a küszöbindexet $\varepsilon=0{,}001$-hez!`,
      hints: [R`$a_n-3=\frac{3n-3n-6}{n+2}=-\frac6{n+2}$.`],
      sol: R`$|a_n-3|=\frac6{n+2}<\varepsilon\iff n>\frac6\varepsilon-2$. Bármely $\varepsilon>0$-ra létezik ilyen küszöbindex, tehát a határérték 3. $\varepsilon=0{,}001$: $n>5998$, $N=5998$.` }
  ],
  summary: R`<ul><li>Sorozat = $\mathbb{N}^+$-on értelmezett függvény; képlet, rekurzió, utasítás.</li><li>Monotonitás: $a_{n+1}-a_n$ előjele.</li><li>Konvergencia: minden $\varepsilon$-hoz van küszöbindex.</li><li>Tört alakú sorozat: oszd el a legmagasabb hatvánnyal.</li></ul>`,
  cards: [
    [R`Konvergens sorozat definíciója`, R`$\forall\varepsilon>0\ \exists N$: $n>N\Rightarrow|a_n-A|<\varepsilon$`],
    [R`$q^n$ határértéke, ha $|q|<1$`, R`$0$`],
    [R`Hányados határértéke`, R`$\frac{a_n}{b_n}\to\frac AB$, ha $b_n\to B\ne0$`],
    [R`Szigorúan növekvő sorozat`, R`$a_{n+1}>a_n$ minden $n$-re`]
  ],
  selfcheck: [
    [R`Konvergens-e az $a_n=n^2$ sorozat?`, R`Nem, $+\infty$-be divergál (nem korlátos).`],
    [R`Mi a $\frac{n^3}{n^2+1}$ határértéke?`, R`Nincs véges határértéke, $+\infty$-be tart.`]
  ],
  links: [["szamtani-mertani","A két nevezetes sorozat."],["vegtelen-sor","A végtelen mértani sor összege határérték."],["hatarertek","Függvények határértéke."],["bizonyitas","Rekurzív sorozatokra vonatkozó állítások teljes indukcióval."]]
},

{
  id: "szamtani-mertani", topic: "t3", title: "Számtani és mértani sorozat",
  blurb: "Általános tag és levezetése, az első $n$ tag összegének képlete és bizonyítása, feladatok $a_n$-nel és $S_n$-nel.",
  reqs: ["3.3.1-K1","3.3.1-K2","3.3.1-K3","3.3.1-E1"],
  goal: R`<p>Tudnod kell a számtani és mértani sorozat általános tagjának képletét, <strong>bizonyítani az összegképleteket</strong>, és olyan feladatokat megoldani, ahol az $a_n$-re és $S_n$-re vonatkozó összefüggéseket kell használni. Emelt szinten <strong>le kell vezetned</strong> az általános tagra vonatkozó összefüggéseket is. A szóbelin a 9. és 10. tétel része.</p>`,
  concepts: [
    ["Számtani sorozat", R`Minden tag az előzőből ugyanannak a $d$ számnak (differencia) a hozzáadásával kapható: $a_{n+1}=a_n+d$.`],
    ["Általános tag – számtani", R`$a_n=a_1+(n-1)d$. Levezetés: $a_2=a_1+d$, $a_3=a_1+2d$, …, $a_n$-ig $(n-1)$-szer adjuk hozzá $d$-t (teljes indukcióval is igazolható).`],
    ["Összeg – számtani", R`$S_n=\dfrac{a_1+a_n}2\cdot n=\dfrac{2a_1+(n-1)d}2\cdot n$.`],
    ["Mértani sorozat", R`Olyan sorozat, amelyben a második tagtól kezdve bármelyik tag és az előtte álló tag hányadosa ugyanaz a $q$ szám (a hányados): $\dfrac{a_{n+1}}{a_n}=q$. Hányadost csak nem nulla számmal képezhetünk, ezért ez a definíció <strong>csak nem nulla tagú sorozatokra</strong> vonatkozik: $a_1\ne0$ és $q\ne0$. Ekkor $a_{n+1}=a_n\cdot q$, és minden tag $a_n=a_1q^{n-1}\ne0$.`],
    ["Mi van, ha $a_1=0$ vagy $q=0$?", R`<strong>$a_1=0$:</strong> a szorzási szabály a $0;0;0;\dots$ sorozatot adná. Itt egyik tagot sem oszthatod az előzővel ($\frac00$ nem értelmezett), és $q$ bármi lehetne, ezért ez nem mértani sorozat (ez egy állandó, tehát számtani sorozat $d=0$-val). <strong>$q=0$, $a_1\ne0$:</strong> a sorozat $a_1;0;0;\dots$ Az $\frac{a_2}{a_1}=0$ még értelmes, de $\frac{a_3}{a_2}=\frac00$ már nem, tehát ez sem mértani sorozat. Ezért kötjük ki a feladatokban, hogy a tagok nem nullák: például ha három számról azt kell eldönteni, mértani sorozatot alkotnak-e, a $b^2=ac$ feltétel nullákkal hamis megoldást adhat ($1;0;0$-ra is teljesül). Ha egy feladatban mégis megengedik a 0 hányadost, azt külön ki kell mondani.`],
    ["Összeg – mértani", R`$q\ne1$: $S_n=a_1\dfrac{q^n-1}{q-1}$; $q=1$: $S_n=na_1$.`],
    ["Közép-tulajdonság", R`Számtani: $a_n=\frac{a_{n-1}+a_{n+1}}2$. Mértani: $a_n^2=a_{n-1}a_{n+1}$ (pozitív tagoknál $a_n$ a szomszédok mértani közepe).`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Számtani sorozat",
      q: R`Egy számtani sorozat első tagja 3, differenciája 4. Mennyi a 20. tag és az első 20 tag összege?`,
      steps: [R`$a_{20}=3+19\cdot4=79$.`, R`$S_{20}=\frac{3+79}2\cdot20=820$.`],
      ans: R`$a_{20}=79$, $S_{20}=820$.` },
    { extra: true, lvl: "alap", title: "Mértani sorozat",
      q: R`Egy mértani sorozat első tagja 2, hányadosa 3. Mennyi a 6. tag és az első 6 tag összege?`,
      steps: [R`$a_6=2\cdot3^5=486$.`, R`$S_6=2\cdot\frac{3^6-1}{3-1}=729-1=728$.`, R`Ellenőrzés: $2+6+18+54+162+486=728$. ✓`],
      ans: R`$a_6=486$, $S_6=728$.` },
    { lvl: "emelt", title: "Egyenletrendszer $a_1$-re és $d$-re",
      q: R`Egy számtani sorozat 5. tagja 17, első 10 tagjának összege 185. Add meg az első tagot és a differenciát!`,
      steps: [R`$a_1+4d=17$ és $\frac{2a_1+9d}2\cdot10=185$, azaz $2a_1+9d=37$.`, R`Az első kétszeresét kivonva: $d=3$, $a_1=5$.`],
      ans: R`$a_1=5$, $d=3$.` },
    { extra: true, lvl: "emelt", title: "Számtani és mértani együtt",
      q: R`Három szám egy számtani sorozat egymást követő tagjai, összegük 15. Ha a harmadikhoz 4-et adunk, mértani sorozatot kapunk. Melyek a számok?`,
      steps: [R`Legyenek $5-d$, $5$, $5+d$ (a középső 5, mert az összeg $3\cdot5$).`, R`Mértani: $5-d$, $5$, $9+d$, tehát $25=(5-d)(9+d)$.`, R`$25=45+5d-9d-d^2$, $d^2+4d-20=0$, $d=-2\pm\sqrt{24}=-2\pm2\sqrt6$.`, R`$d=-2+2\sqrt6\approx2{,}90$: számok $\approx2{,}10;\ 5;\ 7{,}90$. $d=-2-2\sqrt6\approx-6{,}90$: $\approx11{,}90;\ 5;\ -1{,}90$.`, R`Ellenőrzés az első esetben: $(7-2\sqrt6)(7+2\sqrt6)=49-24=25$. ✓`],
      ans: R`$7-2\sqrt6;\ 5;\ 3+2\sqrt6$ vagy $7+2\sqrt6;\ 5;\ 3-2\sqrt6$.` }
  ],
  mistakes: [
    R`$a_n=a_1+nd$-t írsz $(n-1)d$ helyett.`,
    R`A mértani összegképletben $q^{n-1}$-et írsz $q^n$ helyett.`,
    R`$q=1$ esetén a képlettel osztasz nullával.`,
    R`A „hányadik tag” kérdésnél nem egész $n$-et fogadsz el.`,
    R`Mértani sorozatnál elfogadsz olyan megoldást, amelyben egy tag 0 (vagy $q=0$). A mértani sorozat minden tagja nullától különböző.`
  ],
  check: R`<p>Kis $n$-re (3-4 tag) írd ki a tagokat és add össze kézzel; vesd össze a képlettel. Mértani sorozatnál nézd meg, hogy a szomszédos tagok hányadosa valóban állandó, és hogy egyik tag sem 0.</p>`,
  practice: [
    { lvl: 1, q: R`Egy számtani sorozat 3. tagja 11, 8. tagja 31. Mennyi $d$ és $a_1$?`, hints: [R`$a_8-a_3=5d$.`], sol: R`$5d=20$, $d=4$, $a_1=11-8=3$.` },
    { lvl: 2, q: R`Egy mértani sorozat első tagja 5, harmadik tagja 45. Mennyi lehet az első 5 tag összege?`, hints: [R`$q^2=9$, két eset.`],
      sol: R`$q=3$: $S_5=5\cdot\frac{243-1}2=605$. $q=-3$: $S_5=5\cdot\frac{-243-1}{-4}=305$.` },
    { lvl: 3, q: R`Hány tagot kell összeadni a $7;11;15;\dots$ sorozatból, hogy az összeg meghaladja az 1000-et?`,
      hints: [R`$S_n=\frac{14+4(n-1)}2n=n(2n+5)$.`, R`$2n^2+5n-1000>0$.`],
      sol: R`$S_n=2n^2+5n>1000$. A $2n^2+5n-1000=0$ pozitív gyöke $\frac{-5+\sqrt{8025}}4\approx21{,}15$. Tehát $n=22$ tagot kell összeadni. Ellenőrzés: $S_{21}=21\cdot47=987$, $S_{22}=22\cdot49=1078$. ✓` }
  ],
  summary: R`<ul><li>Az összegképleteket bizonyítani is kell: Gauss-féle párosítás, illetve $qS_n-S_n$.</li><li>Feladatnál mindent $a_1$-gyel és $d$-vel/$q$-val fejezz ki.</li><li>Ha a tagok száma az ismeretlen, egyenletet vagy egyenlőtlenséget oldasz meg $n$-re, és $n$ pozitív egész.</li></ul>`,
  cards: [
    [R`Számtani sorozat általános tagja`, R`$a_n=a_1+(n-1)d$`],
    [R`Számtani sorozat összege`, R`$S_n=\dfrac{a_1+a_n}2\cdot n$`],
    [R`Mértani sorozat általános tagja`, R`$a_n=a_1q^{n-1}$`],
    [R`Mértani sorozat összege`, R`$S_n=a_1\dfrac{q^n-1}{q-1}$ ($q\ne1$)`],
    [R`Mértani sorozat: mi a kikötés?`, R`$a_1\ne0$ és $q\ne0$, így minden tag nullától különböző, és $\frac{a_{n+1}}{a_n}=q$ állandó.`]
  ],
  selfcheck: [
    [R`Mennyi az első 100 pozitív egész összege?`, R`$\frac{1+100}2\cdot100=5050$.`],
    [R`Mértani sorozat-e az $1;-2;4;-8$?`, R`Igen, $q=-2$.`],
    [R`Mértani sorozat-e a $3;0;0;0;\dots$ sorozat?`, R`Nem. A $\frac{a_3}{a_2}=\frac00$ hányados nem értelmezett; a mértani sorozat minden tagja nullától különböző ($a_1\ne0$, $q\ne0$).`]
  ],
  links: [["sorozatok","Sorozatok általános tulajdonságai."],["vegtelen-sor","A mértani sor összege, ha $|q|<1$."],["penzugy","Kamatos kamat és járadék: mértani sorozat."],["bizonyitas","Az általános tag teljes indukcióval igazolható."]]
},

{
  id: "vegtelen-sor", topic: "t3", title: "Végtelen mértani sor",
  blurb: "A végtelen mértani sor fogalma, konvergenciája és összege, alkalmazások.",
  reqs: ["3.3.2-E1"],
  goal: R`<p>Emelt szinten ismerned és alkalmaznod kell egyszerű feladatokban a <strong>végtelen mértani sor fogalmát és összegét</strong>. Tipikus alkalmazások: szakaszos tizedestört törtté alakítása, egymásba írt alakzatok összterülete, pattogó labda útja.</p>`,
  concepts: [
    ["Végtelen sor", R`Egy sorozat tagjainak „végtelen összege”: $a_1+a_2+a_3+\dots$ Értéke a részletösszegek sorozatának határértéke: $\sum_{k=1}^\infty a_k=\lim_{n\to\infty}S_n$, ha ez létezik.`],
    ["Végtelen mértani sor összege", R`Ha $|q|<1$: $$a_1+a_1q+a_1q^2+\dots=\frac{a_1}{1-q}.$$ Ha $|q|\ge1$ (és $a_1\ne0$), a sor nem konvergens. A mértani sorozat miatt itt is $a_1\ne0$ és $q\ne0$; ha egy feladatban mégis $q=0$ adódik, a „sor” csak $a_1+0+0+\dots=a_1$, és a képlet ezt is helyesen adja.`],
    ["Miért?", R`$S_n=a_1\frac{1-q^n}{1-q}$, és $|q|<1$ esetén $q^n\to0$, így $S_n\to\frac{a_1}{1-q}$.`]
  ],
  method: "",
  examples: [
    { lvl: "emelt", title: "Szakaszos tizedestört",
      q: R`Írd fel törtként a $0{,}\dot3$ és a $0{,}\dot1\dot2$ számot végtelen mértani sor segítségével.`,
      steps: [R`$0{,}333\dots=0{,}3+0{,}03+0{,}003+\dots$, $a_1=0{,}3$, $q=0{,}1$: $\frac{0{,}3}{0{,}9}=\frac13$.`, R`$0{,}1212\dots=0{,}12+0{,}0012+\dots$, $a_1=0{,}12$, $q=0{,}01$: $\frac{0{,}12}{0{,}99}=\frac{12}{99}=\frac4{33}$.`],
      ans: R`$\frac13$ és $\frac4{33}$.` },
    { lvl: "emelt", title: "Pattogó labda",
      q: R`Egy labdát 2 m magasról ejtünk le; minden pattanás után az előző magasság $\frac34$-ére emelkedik. Összesen mekkora utat tesz meg (elméletileg)?`,
      steps: [R`Lefelé először 2 m. Utána minden pattanás fel és le is: $2\cdot(1{,}5+1{,}125+\dots)$.`, R`A zárójelben végtelen mértani sor: $a_1=1{,}5$, $q=0{,}75$: összege $\frac{1{,}5}{0{,}25}=6$.`, R`Összesen: $2+2\cdot6=14$ m.`],
      ans: R`14 m.` },
    { extra: true, lvl: "emelt", title: "Egymásba írt négyzetek",
      q: R`Egy 4 cm oldalú négyzet oldalfelező pontjai újabb négyzetet határoznak meg, ennek oldalfelező pontjai újabbat, és így tovább. Mennyi az összes négyzet területének összege?`,
      steps: [R`Az új négyzet területe mindig a régi fele (oldala $\frac{\sqrt2}2$-szerese).`, R`Területek: $16, 8, 4, \dots$: $a_1=16$, $q=\frac12$.`, R`Összeg: $\frac{16}{1-\frac12}=32$.`],
      ans: R`$32\ \text{cm}^2$.` }
  ],
  mistakes: [R`$|q|\ge1$ esetén is alkalmazod a képletet.`, R`A pattogó labdánál elfelejted, hogy minden pattanás után a labda fel- és lefelé is megteszi az utat.`, R`A $q$-t rossz irányban számolod (az első tagot osztod a másodikkal).`],
  check: R`<p>Számold ki az első 5-10 tag összegét számológéppel: közelítenie kell a kapott értékhez (alulról, ha minden tag pozitív).</p>`,
  practice: [
    { lvl: 1, q: R`Mennyi $1+\frac12+\frac14+\frac18+\dots$?`, hints: [R`$a_1=1$, $q=\frac12$.`], sol: R`$\frac1{1-\frac12}=2$.` },
    { lvl: 2, q: R`Mennyi $6-2+\frac23-\frac29+\dots$?`, hints: [R`$q=-\frac13$.`], sol: R`$\frac6{1+\frac13}=\frac92$.` },
    { lvl: 3, q: R`Milyen $x$ értékekre konvergens az $1+(x-1)+(x-1)^2+\dots$ sor, és mennyi az összege? Mikor 3 az összege?`,
      hints: [R`$q=x-1$, feltétel $|x-1|<1$.`],
      sol: R`Konvergens, ha $|x-1|<1$, azaz $0<x<2$. Összege $\frac1{1-(x-1)}=\frac1{2-x}$. $\frac1{2-x}=3$, $x=\frac53$ (ez a $]0;2[$-ben van). ✓ (Az $x=1$ esetben $q=0$: ekkor a sor $1+0+0+\dots=1$, és a képlet is $\frac1{2-1}=1$-et ad.)` }
  ],
  summary: R`<ul><li>Szakaszos tizedestört, pattogó labda, egymásba írt alakzatok: mindig az első tagot és a hányadost keresd meg.</li><li>Geometriai feladatnál figyelj, hogy a sor az első alakzattól vagy csak a másodiktól indul.</li></ul>`,
  cards: [[R`Végtelen mértani sor összege`, R`$\dfrac{a_1}{1-q}$, ha $|q|<1$`], [R`A végtelen sor összegének jelentése`, R`A részletösszegek sorozatának határértéke.`]],
  selfcheck: [[R`Konvergens-e $1-1+1-1+\dots$?`, R`Nem, $q=-1$; a részletösszegek $1,0,1,0,\dots$ – nincs határérték.`]],
  links: [["szamtani-mertani","A mértani sorozat összegképlete."],["sorozatok","A határérték fogalma."],["szamhalmazok","Szakaszos tizedestörtek."]]
},

{
  id: "penzugy", topic: "t3", title: "Kamat és járadék",
  blurb: "Kamatos kamat bármely ismeretlenre, gyűjtőjáradék, hiteltörlesztés, megtakarítási és hitelfelvételi döntések kockázatokkal.",
  reqs: ["3.3.3-K1","3.3.3-K2","3.3.3-K3"],
  goal: R`<p>Ezek középszintű követelmények, de az emelt írásbeli II. részében gyakoriak a pénzügyi modellezési feladatok. Tudnod kell a <strong>kamatos kamat</strong> képletét használni és belőle bármelyik ismeretlent kiszámolni, <strong>gyűjtőjáradékot</strong> és <strong>törlesztőrészletet</strong> számolni, valamint <strong>megtakarítási, befektetési és hitelfelvételi</strong> lehetőségeket és kockázataikat összehasonlítani. A szóbelin a 10. tétel része.</p>`,
  concepts: [
    ["Kamatos kamat", R`$t_0$ összeg $p\%$-os éves kamattal $n$ év alatt: $t_n=t_0\cdot q^n$, ahol $q=1+\frac p{100}$.`],
    ["Gyűjtőjáradék", R`Minden év elején $a$ összeget fizetünk be, éves kamattényező $q$. Az $n$-edik év végén: $S=aq\cdot\dfrac{q^n-1}{q-1}$ (mértani sorozat összege). Ha év végén fizetünk be: $S=a\frac{q^n-1}{q-1}$.`],
    ["Törlesztőrészlet", R`$H$ hitel, periódusonkénti kamattényező $q$, $n$ egyenlő részlet a periódusok végén. A tartozás a végére nulla: $Hq^n=r\frac{q^n-1}{q-1}$, így $$r=H\cdot\frac{q^n(q-1)}{q^n-1}.$$`],
    ["THM, kockázat", R`A teljes hiteldíj mutató a kamaton felül minden költséget tartalmaz. Változó kamatozásnál a részlet nőhet. Befektetésnél a magasabb hozam általában nagyobb kockázattal jár; a megtakarítás reálértékét az infláció csökkenti.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Kamatos kamat",
      q: R`1 000 000 Ft-ot évi 4%-os kamatos kamatra teszünk. Mennyi lesz 5 év múlva? Hány év alatt nő 1,5 millióra?`,
      steps: [R`$t_5=1\,000\,000\cdot1{,}04^5\approx1\,216\,653$ Ft.`, R`$1{,}04^n=1{,}5$, $n=\frac{\lg1{,}5}{\lg1{,}04}\approx10{,}34$.`, R`Tehát a 11. év végére haladja meg (a kamatot évente írják jóvá).`],
      ans: R`$\approx1\,216\,653$ Ft; 11 év.` },
    { extra: true, lvl: "alap", title: "Gyűjtőjáradék",
      q: R`Minden év elején 200 000 Ft-ot teszünk be évi 5%-os kamatra. Mennyi lesz a számlán a 10. év végén?`,
      steps: [R`Az első befizetés 10 évet kamatozik: $200\,000\cdot1{,}05^{10}$; az utolsó 1 évet: $200\,000\cdot1{,}05$.`, R`Összeg: $200\,000\cdot1{,}05\cdot\frac{1{,}05^{10}-1}{0{,}05}\approx2\,641\,357$ Ft.`],
      ans: R`Kb. 2 641 357 Ft.` },
    { lvl: "emelt", title: "Törlesztőrészlet",
      q: R`3 millió Ft hitelt veszünk fel havi 1% kamattal, 36 egyenlő havi részletben (a hónapok végén) fizetjük vissza. Mennyi a havi részlet, és mennyit fizetünk vissza összesen?`,
      steps: [R`$q=1{,}01$, $n=36$, $q^{36}\approx1{,}430769$.`, R`$r=3\,000\,000\cdot\frac{1{,}430769\cdot0{,}01}{0{,}430769}\approx99\,643$ Ft.`, R`Összesen: $36\cdot99\,643\approx3\,587\,145$ Ft, azaz kb. 587 ezer Ft a kamat.`],
      ans: R`Kb. 99 643 Ft/hó; összesen kb. 3,59 millió Ft.` }
  ],
  mistakes: [R`Havi törlesztésnél éves kamattal számolsz.`, R`A gyűjtőjáradéknál elfelejted, hogy az első befizetés $n$, az utolsó csak 1 periódust kamatozik (év eleji befizetés).`, R`Ha $n$ nem egész, lefelé kerekítesz – a cél ilyenkor általában csak a következő egész periódusban teljesül.`, R`Kerekítést túl korán végzel: a $q^n$-t tartsd meg több tizedesjegyre.`],
  check: R`<p>Becsülj: a teljes visszafizetés legyen nagyobb a hitelnél, de ne irreálisan. Törlesztésnél egy-két hónapot végigszámolhatsz: tartozás · $q$ − részlet.</p>`,
  practice: [
    { lvl: 1, q: R`Mekkora éves kamatláb mellett nő 500 000 Ft 3 év alatt 595 508 Ft-ra?`, hints: [R`$q^3=\frac{595\,508}{500\,000}$.`], sol: R`$q^3=1{,}191016$, $q=\sqrt[3]{1{,}191016}\approx1{,}06$, tehát 6%.` },
    { lvl: 2, q: R`Egy gyerek születésekor és minden születésnapján (a 17.-kel bezárólag) 100 000 Ft-ot tesznek számlára évi 3%-os kamatra. Mennyi lesz a 18. születésnapján (befizetés nélkül)?`,
      hints: [R`18 befizetés, az elsőt 18 évig, az utolsót 1 évig kamatoztatják.`],
      sol: R`$100\,000\cdot1{,}03\cdot\frac{1{,}03^{18}-1}{0{,}03}\approx100\,000\cdot1{,}03\cdot23{,}4144\approx2\,411\,687$ Ft.` },
    { lvl: 3, q: R`Két ajánlat egy 2 000 000 Ft-os, 24 hónapos hitelre: (A) havi 1,2% kamat, 24 egyenlő részlet; (B) havi 0,9% kamat, de 80 000 Ft egyszeri kezelési díj azonnal. Melyik a kedvezőbb (összes kifizetés alapján)?`,
      hints: [R`Mindkettőnél számold ki a részletet a törlesztőképlettel.`],
      sol: R`(A) $q=1{,}012$, $q^{24}\approx1{,}3315$: $r\approx2\,000\,000\cdot\frac{1{,}3315\cdot0{,}012}{0{,}3315}\approx96\,404$ Ft, összesen $\approx2\,313\,700$ Ft. (B) $q=1{,}009$, $q^{24}\approx1{,}2399$: $r\approx2\,000\,000\cdot\frac{1{,}2399\cdot0{,}009}{0{,}2399}\approx93\,030$ Ft, összesen $\approx2\,232\,722+80\,000=2\,312\,722$ Ft. A (B) nagyon kicsivel (kb. 1000 Ft-tal) kedvezőbb, gyakorlatilag egyenértékűek. Kockázati szempont: ha a hitelt előbb visszafizetnéd, a kezelési díj már elveszett.` }
  ],
  summary: R`<ul><li>Időtengely + mindent egy időpontra vigyél.</li><li>A periódus és a kamatláb mindig ugyanarra az időegységre vonatkozzon.</li><li>Év eleji befizetésnél az első befizetés $n$, az utolsó 1 periódust kamatozik; év végi befizetésnél az utolsó nem kamatozik.</li><li>Ismeretlen futamidőnél logaritmálj, és felfelé kerekíts egész periódusra.</li></ul>`,
  cards: [[R`Kamatos kamat`, R`$t_n=t_0\left(1+\frac p{100}\right)^n$`], [R`Gyűjtőjáradék (év eleji befizetés)`, R`$S=aq\dfrac{q^n-1}{q-1}$`], [R`Törlesztőrészlet`, R`$r=H\dfrac{q^n(q-1)}{q^n-1}$`]],
  selfcheck: [[R`Ha a havi kamat 1%, nagyobb-e az éves kamat 12%-nál?`, R`Igen: $1{,}01^{12}\approx1{,}1268$, kb. 12,68%.`]],
  links: [["szamtani-mertani","A mértani sorozat összegképlete."],["exp-log-egyenletek","Az ismeretlen futamidő logaritmussal."],["arany-szazalek","Százalékos változás szorzóval."]]
},

{
  id: "hatarertek", topic: "t3", title: "Határérték, folytonosság",
  blurb: "Véges helyen vett véges határérték, végtelenben vett határérték, tágabb értelemben vett (végtelen) határérték, folytonosság szemléletesen.",
  reqs: ["3.4.1-E1","3.4.1-E2"],
  goal: R`<p>Emelt szinten ismerned kell a <strong>végesben vett véges</strong>, a <strong>végtelenben vett véges</strong> és a <strong>tágabb értelemben vett</strong> határérték szemléletes fogalmát, valamint a <strong>folytonosság</strong> szemléletes fogalmát. Ezekre épül a differenciálszámítás.</p>`,
  concepts: [
    ["Végesben vett véges határérték", R`$\lim_{x\to a}f(x)=A$: ha $x$ elég közel van $a$-hoz (de $x\ne a$), $f(x)$ tetszőlegesen közel kerül $A$-hoz. A függvénynek $a$-ban nem is kell értelmezettnek lennie!`],
    ["Végtelenben vett véges határérték", R`$\lim_{x\to\infty}f(x)=A$: ha $x$ elég nagy, $f(x)$ tetszőlegesen közel van $A$-hoz. Grafikonon: $y=A$ vízszintes aszimptota.`],
    ["Tágabb értelemben vett határérték", R`$\lim f(x)=\infty$ (vagy $-\infty$): $f(x)$ bármely korlátnál nagyobb lesz. Pl. $\lim_{x\to0^+}\frac1x=+\infty$ – függőleges aszimptota.`],
    ["Egyoldali határérték", R`$x\to a^+$ (jobbról) és $x\to a^-$ (balról). A határérték akkor létezik, ha a két egyoldali egyenlő.`],
    ["Folytonosság", R`$f$ folytonos az $a$ pontban, ha értelmezett ott, van határértéke, és $\lim_{x\to a}f(x)=f(a)$. Szemléletesen: a grafikon „ceruza felemelése nélkül” rajzolható meg az $a$ környezetében.`]
  ],
  method: "",
  examples: [
    { lvl: "emelt", title: "Hézagpont",
      q: R`Számítsd ki: $\lim\limits_{x\to2}\dfrac{x^2-4}{x-2}$.`,
      steps: [R`Behelyettesítve $\frac00$ – határozatlan.`, R`$\frac{(x-2)(x+2)}{x-2}=x+2$, ha $x\ne2$.`, R`$\lim_{x\to2}(x+2)=4$.`, R`A függvény $x=2$-ben nem értelmezett, ezért ott nem folytonos (a grafikon egy „lyukas” egyenes).`],
      ans: R`4` },
    { lvl: "emelt", title: "Végtelenben",
      q: R`Számítsd ki: $\lim\limits_{x\to\infty}\dfrac{3x+1}{x-2}$, és add meg a függvény aszimptotáit.`,
      steps: [R`Osztva $x$-szel: $\frac{3+\frac1x}{1-\frac2x}\to3$.`, R`Vízszintes aszimptota: $y=3$.`, R`$x\to2^+$: számláló $\to7$, nevező $\to0^+$: $+\infty$; $x\to2^-$: $-\infty$. Függőleges aszimptota: $x=2$.`],
      ans: R`$3$; aszimptoták: $y=3$ és $x=2$.` },
    { lvl: "emelt", title: "Folytonosság vizsgálata",
      q: R`Folytonos-e $x=0$-ban az $f(x)=\begin{cases}x+1,&x<0\\ x^2+1,&x\ge0\end{cases}$ függvény?`,
      steps: [R`Bal oldali határérték: $0+1=1$; jobb oldali: $0+1=1$.`, R`$f(0)=1$.`, R`A határérték létezik és egyenlő a helyettesítési értékkel.`],
      ans: R`Igen, folytonos.` }
  ],
  mistakes: [R`$\frac00$-t 0-nak vagy 1-nek veszed.`, R`Azt gondolod, a határérték csak ott létezhet, ahol a függvény értelmezett.`, R`Egyoldali határértékeknél nem nézed az előjelet ($+\infty$ vagy $-\infty$).`],
  check: R`<p>Számológéppel helyettesíts be $a$-hoz nagyon közeli értékeket (pl. $1{,}999$ és $2{,}001$) – közelíteni kell a kapott határértékhez.</p>`,
  practice: [
    { lvl: 1, q: R`Mennyi $\lim\limits_{x\to3}(x^2-2x)$?`, hints: [R`Polinom, folytonos – helyettesíts be.`], sol: R`$9-6=3$.` },
    { lvl: 2, q: R`Számítsd ki: $\lim\limits_{x\to1}\dfrac{x^2+x-2}{x^2-1}$.`, hints: [R`Számláló: $(x-1)(x+2)$.`], sol: R`$\frac{(x-1)(x+2)}{(x-1)(x+1)}=\frac{x+2}{x+1}\to\frac32$.` },
    { lvl: 3, q: R`Milyen $a$ esetén folytonos az $f(x)=\begin{cases}\frac{x^2-9}{x-3},&x\ne3\\ a,&x=3\end{cases}$ függvény?`, hints: [R`$\lim_{x\to3}$ értéke?`], sol: R`$\lim_{x\to3}(x+3)=6$, tehát $a=6$.` }
  ],
  summary: R`<ul><li>Határérték: mihez közelít $f(x)$, ha $x\to a$ (az $a$-beli érték nem számít).</li><li>$\frac00$ → szorzattá alakítás.</li><li>Folytonos: a határérték egyenlő a helyettesítési értékkel.</li><li>Aszimptoták: vízszintes ($x\to\pm\infty$), függőleges (végtelen határérték).</li></ul>`,
  cards: [[R`Folytonosság $a$-ban`, R`$\lim_{x\to a}f(x)=f(a)$`], [R`Vízszintes aszimptota`, R`$y=A$, ha $\lim_{x\to\pm\infty}f(x)=A$`], [R`$\lim_{x\to0^+}\frac1x$`, R`$+\infty$`]],
  selfcheck: [[R`Folytonos-e $\frac1x$ a teljes ÉT-jén?`, R`Igen, az ÉT minden pontjában folytonos ($0$ nincs az ÉT-ben).`]],
  links: [["sorozatok","A sorozatok határértéke."],["derivalt","A differenciálhányados határérték."],["alapfuggvenyek","Aszimptoták az alapfüggvényeknél."]]
},

{
  id: "derivalt", topic: "t3", title: "Differenciálszámítás",
  blurb: "Differenciahányados, differenciálhányados, deriválási szabályok, összetett függvény deriválása, $(x^n)'=nx^{n-1}$ bizonyítása, trigonometrikus függvények deriváltja.",
  reqs: ["3.4.2-E1","3.4.2-E2","3.4.2-E3"],
  goal: R`<p>Emelt szinten tudnod kell a <strong>differencia- és differenciálhányados definícióját</strong>, alkalmazni az összeg-, különbség-, konstansszoros-, szorzat- és hányadosszabályt, egyszerű esetekben az <strong>összetett függvény</strong> deriválási szabályát, <strong>bizonyítani</strong>, hogy $(x^n)'=nx^{n-1}$, és ismerni a trigonometrikus függvények deriváltját. A szóbelin a 11. tétel.</p>`,
  concepts: [
    ["Differenciahányados", R`$\dfrac{f(x)-f(a)}{x-a}$: az $(a;f(a))$ és $(x;f(x))$ pontokon átmenő szelő meredeksége (átlagos változási sebesség).`],
    ["Differenciálhányados (derivált)", R`$$f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}=\lim_{h\to0}\frac{f(a+h)-f(a)}h,$$ ha ez a határérték létezik és véges. Geometriailag: az érintő meredeksége; fizikailag: pillanatnyi sebesség.`],
    ["Deriválási szabályok", R`$(c)'=0$; $(cf)'=cf'$; $(f\pm g)'=f'\pm g'$; $(fg)'=f'g+fg'$; $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$.`],
    ["Összetett függvény", R`$\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$ – „külső derivált a belső helyen, szorozva a belső deriválttal”.`],
    ["Nevezetes deriváltak", R`$(x^n)'=nx^{n-1}$; $(\sin x)'=\cos x$; $(\cos x)'=-\sin x$; $(\mathrm{tg}\,x)'=\frac1{\cos^2x}$.`]
  ],
  method: "",
  examples: [
    { lvl: "emelt", title: "Definíció alapján",
      q: R`Határozd meg a definíció alapján $f(x)=x^2$ deriváltját az $a=3$ helyen.`,
      steps: [R`$\dfrac{x^2-9}{x-3}=x+3$ ($x\ne3$).`, R`$\lim_{x\to3}(x+3)=6$.`],
      ans: R`$f'(3)=6$` },
    { lvl: "emelt", title: "Szabályok",
      q: R`Deriváld: (a) $3x^4-5x^2+7$; (b) $x^2\sin x$; (c) $\dfrac{x}{x^2+1}$; (d) $\sin(3x^2)$.`,
      steps: [R`(a) $12x^3-10x$.`, R`(b) Szorzatszabály: $2x\sin x+x^2\cos x$.`, R`(c) Hányadosszabály: $\dfrac{(x^2+1)-x\cdot2x}{(x^2+1)^2}=\dfrac{1-x^2}{(x^2+1)^2}$.`, R`(d) Láncszabály: $\cos(3x^2)\cdot6x$.`],
      ans: R`(a) $12x^3-10x$; (b) $2x\sin x+x^2\cos x$; (c) $\frac{1-x^2}{(x^2+1)^2}$; (d) $6x\cos(3x^2)$.` },
    { lvl: "emelt", title: "Gyökfüggvény",
      q: R`Deriváld: $f(x)=\sqrt{x}$ ($x>0$) és $g(x)=(2x-1)^5$.`,
      steps: [R`$\sqrt x=x^{1/2}$; a hatványszabály racionális kitevőre is érvényes: $f'(x)=\frac12x^{-1/2}=\frac1{2\sqrt x}$.`, R`$g'(x)=5(2x-1)^4\cdot2=10(2x-1)^4$.`],
      ans: R`$\frac1{2\sqrt x}$; $10(2x-1)^4$.` }
  ],
  mistakes: [R`$(fg)'=f'g'$ – hibás, a szorzatszabály két tagú.`, R`Hányadosszabálynál felcseréled a számláló tagjainak sorrendjét (előjelhiba).`, R`Láncszabálynál elfelejted a belső függvény deriváltjával szorozni.`, R`$(\cos x)'=\sin x$ – helyesen $-\sin x$.`],
  check: R`<p>Számológéppel számold ki a differenciahányadost egy kicsi $h$-val (pl. $h=0{,}001$): $\frac{f(a+h)-f(a)}h$ – közel kell lennie a deriváltad $a$-beli értékéhez.</p>`,
  practice: [
    { lvl: 1, q: R`Deriváld: $f(x)=2x^3-4x+\frac1x$.`, hints: [R`$\frac1x=x^{-1}$.`], sol: R`$f'(x)=6x^2-4-\frac1{x^2}$.` },
    { lvl: 2, q: R`Deriváld: $f(x)=\cos^2x$ és $g(x)=\mathrm{tg}\,x$ (hányadosszabállyal).`, hints: [R`$\cos^2x=(\cos x)^2$: láncszabály.`, R`$\mathrm{tg}\,x=\frac{\sin x}{\cos x}$.`],
      sol: R`$f'(x)=2\cos x\cdot(-\sin x)=-\sin2x$. $g'(x)=\frac{\cos x\cos x-\sin x(-\sin x)}{\cos^2x}=\frac1{\cos^2x}$.` },
    { lvl: 3, q: R`Igazold a szorzatszabályt a differenciálhányados definíciója alapján!`,
      hints: [R`$f(x)g(x)-f(a)g(a)=f(x)g(x)-f(a)g(x)+f(a)g(x)-f(a)g(a)$.`, R`A deriválható függvény folytonos, ezért $g(x)\to g(a)$.`],
      sol: R`$\frac{f(x)g(x)-f(a)g(a)}{x-a}=\frac{f(x)-f(a)}{x-a}g(x)+f(a)\frac{g(x)-g(a)}{x-a}$. $x\to a$ esetén az első tag $f'(a)g(a)$-hoz tart (mert $g$ deriválható, így folytonos), a második $f(a)g'(a)$-hoz. Tehát $(fg)'(a)=f'(a)g(a)+f(a)g'(a)$.` }
  ],
  summary: R`<ul><li>Átlagos változás: differenciahányados; pillanatnyi változás: differenciálhányados.</li><li>Deriválás előtt bontsd a függvényt összegre, szorzatra, hányadosra vagy összetett függvényre, és ahhoz válassz szabályt.</li><li>A hatványszabályt pozitív egész kitevőre az $x^n-a^n$ szorzattá alakításával bizonyítod.</li></ul>`,
  cards: [[R`Differenciálhányados definíciója`, R`$f'(a)=\lim\limits_{x\to a}\dfrac{f(x)-f(a)}{x-a}$`], [R`Szorzatszabály`, R`$(fg)'=f'g+fg'$`], [R`Hányadosszabály`, R`$\left(\frac fg\right)'=\dfrac{f'g-fg'}{g^2}$`], [R`Láncszabály`, R`$(f\circ g)'(x)=f'(g(x))\cdot g'(x)$`], [R`$(\sin x)'$, $(\cos x)'$`, R`$\cos x$; $-\sin x$`]],
  selfcheck: [[R`Mit jelent geometriailag $f'(a)$?`, R`Az $f$ grafikonjához az $(a;f(a))$ pontban húzott érintő meredekségét.`], [R`Deriválható-e $|x|$ a 0-ban?`, R`Nem: a bal oldali differenciahányados $-1$-hez, a jobb oldali $1$-hez tart.`]],
  links: [["hatarertek","A derivált határérték."],["fuggvenyvizsgalat","A derivált alkalmazásai."],["algebrai-kifejezesek","Az $a^n-b^n$ azonosság a bizonyításban."],["integral","A primitív függvény a deriválás megfordítása."]]
},

{
  id: "fuggvenyvizsgalat", topic: "t3", title: "Függvényvizsgálat",
  blurb: "Érintő egyenlete, monotonitás és szélsőérték a derivált előjeléből, konvexitás a második deriváltból, polinomfüggvények teljes vizsgálata, szélsőérték-feladatok.",
  reqs: ["3.4.2-E4"],
  goal: R`<p>Emelt szinten alkalmaznod kell a differenciálszámítást <strong>érintő egyenletének felírására</strong>, <strong>szélsőérték-feladatok</strong> megoldására és <strong>polinomfüggvények vizsgálatára</strong> (monotonitás, szélsőérték, konvexitás). Ez az emelt írásbeli II. részének visszatérő 16 pontos feladattípusa.</p>`,
  concepts: [
    ["Érintő egyenlete", R`Az $(a;f(a))$ pontbeli érintő: $y-f(a)=f'(a)(x-a)$.`],
    ["Monotonitás", R`Ha egy intervallumon $f'(x)>0$, ott $f$ szigorúan nő; ha $f'(x)<0$, szigorúan csökken.`],
    ["Szélsőérték", R`Szükséges feltétel (deriválható függvénynél): $f'(a)=0$. Elégséges: $f'$ előjelet vált $a$-ban (+ → −: maximum, − → +: minimum), vagy $f'(a)=0$ és $f''(a)<0$ (max.), $f''(a)>0$ (min.).`],
    ["Konvexitás, inflexió", R`$f''>0$: konvex; $f''<0$: konkáv. Inflexiós pont: ahol a konvexitás megváltozik ($f''$ előjelet vált).`]
  ],
  method: "",
  examples: [
    { lvl: "emelt", title: "Érintő",
      q: R`Írd fel az $f(x)=x^3-3x^2+2$ grafikonjához az $x=1$ pontban húzott érintő egyenletét!`,
      steps: [R`$f(1)=0$.`, R`$f'(x)=3x^2-6x$, $f'(1)=-3$.`, R`$y-0=-3(x-1)$, azaz $y=-3x+3$.`],
      ans: R`$y=-3x+3$` },
    { lvl: "emelt", title: "Függvényvizsgálat",
      q: R`Vizsgáld az $f(x)=x^3-3x+1$ függvényt!`,
      steps: [R`$f'(x)=3x^2-3=3(x-1)(x+1)$, zérushelyei $\pm1$.`, R`$x<-1$: $f'>0$, nő; $-1<x<1$: $f'<0$, csökken; $x>1$: $f'>0$, nő.`, R`Helyi maximum: $x=-1$, $f(-1)=3$. Helyi minimum: $x=1$, $f(1)=-1$.`, R`$f''(x)=6x$: $x<0$ konkáv, $x>0$ konvex; inflexiós pont $(0;1)$.`, R`$\lim_{x\to\infty}f(x)=\infty$, $\lim_{x\to-\infty}f(x)=-\infty$, ezért nincs abszolút szélsőérték. Három zérushelye van (a helyi max. pozitív, a helyi min. negatív).`],
      ans: R`Helyi max. $(-1;3)$, helyi min. $(1;-1)$, inflexió $(0;1)$.` },
    { extra: true, lvl: "emelt", title: "Doboz térfogata",
      q: R`Egy $30\times30$ cm-es kartonlap sarkaiból egyforma $x$ cm oldalú négyzeteket vágunk ki, majd felül nyitott dobozt hajtogatunk. Mekkora $x$ esetén maximális a térfogat?`,
      steps: [R`$V(x)=x(30-2x)^2$, $0<x<15$.`, R`$V'(x)=(30-2x)^2-4x(30-2x)=(30-2x)(30-6x)$.`, R`Zérushelyek: $x=15$ (nincs az ÉT-ben) és $x=5$.`, R`$x<5$: $V'>0$; $5<x<15$: $V'<0$ – tehát $x=5$-ben maximum.`, R`$V(5)=5\cdot20^2=2000\ \text{cm}^3$.`],
      ans: R`$x=5$ cm, $V=2000\ \text{cm}^3$.` }
  ],
  mistakes: [R`$f'(a)=0$-ból automatikusan szélsőértéket gondolsz: $x^3$-nál $f'(0)=0$, de nincs szélsőérték.`, R`Csak a szélsőérték helyét adod meg, az értékét nem.`, R`Szélsőérték-feladatban nem vizsgálod, hogy a derivált zérushelye a megengedett tartományban van-e.`, R`Az érintőnél $f'(x)$-et írsz meredekségként $f'(a)$ helyett.`],
  check: R`<p>Számold ki a függvényértéket a szélsőhely két oldalán; ábrázold vázlatosan, és nézd meg, összhangban van-e a táblázatoddal.</p>`,
  practice: [
    { lvl: 1, q: R`Hol van az $f(x)=x^2-6x+4$ függvénynek szélsőértéke? Igazold deriválással!`, hints: [R`$f'(x)=2x-6$.`], sol: R`$f'(x)=0$: $x=3$; előtte negatív, utána pozitív: minimum, $f(3)=-5$.` },
    { lvl: 2, q: R`Írd fel az $f(x)=\frac1x$ grafikonjának a $(2;\frac12)$ pontbeli érintőjét!`, hints: [R`$f'(x)=-\frac1{x^2}$.`], sol: R`$f'(2)=-\frac14$; $y-\frac12=-\frac14(x-2)$, $y=-\frac14x+1$.` },
    { lvl: 3, q: R`Egy 10 cm sugarú gömbbe írható hengerek közül melyiknek a legnagyobb a térfogata?`,
      hints: [R`Ha a henger magasságának fele $h$, akkor $r^2=100-h^2$, $V=\pi r^2\cdot2h$.`, R`$V(h)=2\pi(100h-h^3)$, $0<h<10$.`],
      sol: R`$V'(h)=2\pi(100-3h^2)=0$, $h=\frac{10}{\sqrt3}$. Előtte $V'>0$, utána $<0$: maximum. Magasság $2h=\frac{20}{\sqrt3}\approx11{,}55$ cm, $r^2=100-\frac{100}3=\frac{200}3$, $r\approx8{,}16$ cm. $V=\pi\cdot\frac{200}3\cdot\frac{20}{\sqrt3}=\frac{4000\pi}{3\sqrt3}\approx2418\ \text{cm}^3$.` }
  ],
  summary: R`<ul><li>Szélsőértékhez az első derivált előjelváltása kell – az $f'=0$ önmagában kevés.</li><li>Zárt intervallumon a végpontokat is vizsgáld.</li><li>Szélsőérték-feladat: célfüggvény, ÉT, derivált, ellenőrzés, válasz.</li></ul>`,
  cards: [[R`Érintő egyenlete`, R`$y-f(a)=f'(a)(x-a)$`], [R`Szélsőérték elégséges feltétele`, R`$f'$ előjelet vált az $a$ helyen.`], [R`Konvexitás és második derivált`, R`$f''>0$: konvex; $f''<0$: konkáv.`]],
  selfcheck: [[R`Mi az inflexiós pont?`, R`Ahol a függvény konvexből konkávba (vagy fordítva) vált.`], [R`Van-e szélsőértéke $x^3$-nek 0-ban?`, R`Nincs, mert $f'(x)=3x^2$ nem vált előjelet.`]],
  links: [["derivalt","A deriválási szabályok."],["fuggveny-jellemzes","A jellemzés szempontjai."],["terfogat","Térgeometriai szélsőérték-feladatok."]]
},

{
  id: "integral", topic: "t3", title: "Integrálszámítás",
  blurb: "A határozott integrál szemléletes fogalma, kétoldali közelítés, integrálfüggvény, primitív függvény, Newton–Leibniz-tétel, területszámítás.",
  reqs: ["3.4.3-E1","3.4.3-E2","3.4.3-E3"],
  goal: R`<p>Emelt szinten ismerned kell folytonos függvényekre a <strong>határozott integrál szemléletes fogalmát és tulajdonságait</strong>, a <strong>kétoldali közelítés</strong> módszerét, az <strong>integrálfüggvény</strong> és a <strong>primitív függvény</strong> fogalmát, a <strong>Newton–Leibniz-tételt</strong>, és ki kell tudnod számolni polinomfüggvények, valamint a szinusz- és koszinuszfüggvény grafikonja alatti területet. A szóbelin a 22. tétel része.</p>`,
  concepts: [
    ["Kétoldali közelítés", R`Az $[a;b]$ intervallumot $n$ részre osztjuk. Minden részen a függvény legkisebb értékével (alsó összeg, $s_n$) és legnagyobb értékével (felső összeg, $S_n$) téglalapokat rajzolunk. A görbe alatti terület $s_n$ és $S_n$ közé esik.`],
    ["Határozott integrál", R`Ha a felosztást minden határon túl finomítva $s_n$ és $S_n$ ugyanahhoz a számhoz tart, ez a szám $\int_a^bf(x)\,dx$. Nemnegatív $f$ esetén ez a grafikon, az $x$-tengely és az $x=a$, $x=b$ egyenesek közti terület.`],
    ["Tulajdonságok", R`$\int_a^b(f+g)=\int_a^bf+\int_a^bg$; $\int_a^bcf=c\int_a^bf$; $\int_a^bf=\int_a^cf+\int_c^bf$. Ha $f<0$, az integrál negatív (a terület ellentettje).`],
    ["Primitív függvény", R`$F$ primitív függvénye $f$-nek, ha $F'=f$. Ha $F$ primitív függvény, akkor $F+C$ is az.`],
    ["Integrálfüggvény", R`$I(x)=\int_a^xf(t)\,dt$. Folytonos $f$ esetén $I'(x)=f(x)$, azaz az integrálfüggvény egy primitív függvény.`],
    ["Newton–Leibniz-tétel", R`Ha $f$ folytonos $[a;b]$-n és $F$ egy primitív függvénye, akkor $$\int_a^bf(x)\,dx=F(b)-F(a)=\big[F(x)\big]_a^b.$$`],
    ["Alap-primitív függvények", R`$\int x^n\,dx=\frac{x^{n+1}}{n+1}+C$ ($n\ne-1$); $\int\sin x\,dx=-\cos x+C$; $\int\cos x\,dx=\sin x+C$.`]
  ],
  method: "",
  examples: [
    { lvl: "emelt", title: "Polinom alatti terület",
      q: R`Mekkora az $f(x)=x^2$ grafikonja alatti terület a $[0;2]$ intervallumon?`,
      steps: [R`Primitív függvény: $F(x)=\frac{x^3}3$.`, R`$\int_0^2x^2\,dx=\frac83-0=\frac83$.`, R`Kétoldali közelítéssel is ellenőrizhető: 2 részre osztva $s_2=0\cdot1+1\cdot1=1$, $S_2=1+4=5$; a $\frac83\approx2{,}67$ közéjük esik.`],
      ans: R`$\frac83$ területegység.` },
    { lvl: "emelt", title: "Szinuszgörbe",
      q: R`Mekkora a $\sin x$ grafikonja és az $x$-tengely közti terület a $[0;\pi]$ és a $[0;2\pi]$ intervallumon?`,
      steps: [R`$\int_0^\pi\sin x\,dx=[-\cos x]_0^\pi=1-(-1)=2$.`, R`$[\pi;2\pi]$-n a görbe a tengely alatt van: $\int_\pi^{2\pi}\sin x\,dx=-2$.`, R`A terület $[0;2\pi]$-n: $2+|-2|=4$ (az integrál viszont 0).`],
      ans: R`2, illetve 4.` },
    { lvl: "emelt", title: "Két görbe közti terület",
      q: R`Mekkora az $y=x^2$ parabola és az $y=x+2$ egyenes által közrezárt terület?`,
      steps: [R`Metszéspontok: $x^2=x+2$, $x=-1$ és $x=2$.`, R`A két pont között az egyenes van felül.`, R`$\int_{-1}^2(x+2-x^2)\,dx=\left[\frac{x^2}2+2x-\frac{x^3}3\right]_{-1}^2=\frac{10}3-\left(-\frac76\right)=\frac92$.`],
      ans: R`$4{,}5$ területegység.` }
  ],
  mistakes: [R`A tengely alatti részeknél negatív integrált adsz meg területként.`, R`A primitív függvénynél $x^{n+1}$-et nem osztod $n+1$-gyel.`, R`$\int\sin x=\cos x$ – helyesen $-\cos x$.`, R`Két görbe közti területnél nem a felső mínusz alsó függvényt integrálod.`],
  check: R`<p>Deriváld vissza a primitív függvényt: az eredeti függvényt kell kapnod. A területet becsüld meg a rajzról (pl. téglalapokkal vagy háromszöggel).</p>`,
  practice: [
    { lvl: 1, q: R`Számítsd ki: $\int_1^3(2x+1)\,dx$.`, hints: [R`Primitív: $x^2+x$.`], sol: R`$[x^2+x]_1^3=12-2=10$.` },
    { lvl: 2, q: R`Mekkora az $f(x)=-x^2+4x$ grafikonja és az $x$-tengely közti terület?`, hints: [R`Zérushelyek: 0 és 4.`], sol: R`$\int_0^4(-x^2+4x)\,dx=\left[-\frac{x^3}3+2x^2\right]_0^4=-\frac{64}3+32=\frac{32}3$.` },
    { lvl: 3, q: R`Mekkora a $\cos x$ és a $\sin x$ grafikonja által a $\left[0;\frac\pi4\right]$-en közrezárt terület (az $y$-tengellyel együtt)?`, hints: [R`$\left[0;\frac\pi4\right]$-en $\cos x\ge\sin x$.`],
      sol: R`$\int_0^{\pi/4}(\cos x-\sin x)\,dx=[\sin x+\cos x]_0^{\pi/4}=\sqrt2-1\approx0{,}414$.` }
  ],
  summary: R`<ul><li>Határozott integrál: az alsó és felső közelítő összegek közös határértéke.</li><li>Newton–Leibniz: a határozott integrált egy primitív függvény értékeinek különbségéből számolod.</li><li>Tengely alatti rész negatív előjellel számít.</li><li>Két görbe közti területnél a felső függvényből vonod ki az alsót.</li></ul>`,
  cards: [[R`Newton–Leibniz-tétel`, R`$\int_a^bf(x)\,dx=F(b)-F(a)$, ahol $F'=f$`], [R`$\int x^n\,dx$`, R`$\frac{x^{n+1}}{n+1}+C$ ($n\ne-1$)`], [R`$\int\sin x\,dx$, $\int\cos x\,dx$`, R`$-\cos x+C$; $\sin x+C$`], [R`Primitív függvény`, R`$F$, amelyre $F'=f$.`]],
  selfcheck: [[R`Hány primitív függvénye van egy függvénynek?`, R`Végtelen sok, amelyek egy konstansban különböznek ($F+C$).`], [R`Mennyi $\int_{-1}^1x^3\,dx$, és miért?`, R`0, mert $x^3$ páratlan, a két rész kiegyenlíti egymást.`]],
  links: [["derivalt","A primitív függvény a derivált megfordítása."],["terulet","Területszámítás elemi úton."],["alapfuggvenyek","Az integrálandó függvények grafikonja."]]
}

);
})();


;

/* 4. témakör (első rész): Geometria – térelemek, ponthalmazok, transzformációk, háromszögek, sokszögek, kör */
(function () {
const R = String.raw;
window.LESSONS.push(

{
  id: "terelemek", topic: "t4", title: "Térelemek, távolság, szög",
  blurb: "Alapfogalom, axióma, definíció, tétel; szögek; pont, egyenes, sík távolsága és hajlásszöge; kitérő egyenesek; merőleges vetítés.",
  reqs: ["4.1-K1","4.1.1-K1","4.1.1-K2","4.1.1-K3","4.1.1-E1","4.2.3-E1"],
  goal: R`<p>Tudnod kell, mi az alapfogalom, axióma, definiált fogalom, bizonyított tétel; ismerni a térelemeket, a szög fogalmát, a szögek osztályozását és a nevezetes szögpárokat; és a térelemek <strong>távolságának és hajlásszögének</strong> meghatározását. Emelt szinten: <strong>kitérő egyenesek távolsága és hajlásszöge</strong>, valamint a <strong>merőleges vetítés</strong> alkalmazása. A szóbelin a 21. tétel része.</p>`,
  concepts: [
    ["Alapfogalom, axióma", R`Alapfogalom: nem definiáljuk (pont, egyenes, sík, illeszkedés). Axióma: bizonyítás nélkül elfogadott alapállítás (pl. két különböző ponton át pontosan egy egyenes húzható). Definiált fogalom: korábbiakkal meghatározott (pl. szakasz). Tétel: bizonyított állítás.`],
    ["Szögek", R`Hegyesszög ($0^\circ<\alpha<90^\circ$), derékszög, tompaszög, egyenesszög ($180^\circ$), homorú szög ($180^\circ<\alpha<360^\circ$), teljesszög. Nevezetes szögpárok: csúcsszögek (egyenlők), mellékszögek (összegük $180^\circ$), egyállású és váltószögek (párhuzamosoknál egyenlők), pótszögek ($90^\circ$), kiegészítő szögek ($180^\circ$).`],
    ["Távolság", R`Két alakzat távolsága a pontjaik közti távolságok legkisebbike. Pont és egyenes (sík) távolsága: a pontból húzott merőleges szakasz hossza. Párhuzamos egyenesek (síkok) távolsága: bármely pontból a másikra bocsátott merőleges hossza.`],
    ["Hajlásszög", R`Két metsző egyenes hajlásszöge a kisebbik általuk bezárt szög. Egyenes és sík hajlásszöge: az egyenes és a síkra eső merőleges vetülete által bezárt szög. Két sík hajlásszöge: a metszésvonalukra merőleges síkkal való metszésvonalak szöge.`],
    ["Kitérő egyenesek (emelt)", R`Nem metszik egymást és nem párhuzamosak. Hajlásszögük: az egyik egyenessel párhuzamosan a másikat metsző egyenest húzunk, és ezek szöge. Távolságuk: a normáltranszverzális (mindkettőre merőleges, mindkettőt metsző egyenes) két egyenes közé eső szakaszának hossza.`],
    ["Merőleges vetítés (emelt)", R`Egy pont síkra eső merőleges vetülete a pontból a síkra bocsátott merőleges talppontja. Egy $d$ hosszú szakasz vetülete, ha a síkkal $\alpha$ szöget zár be: $d\cos\alpha$. Egy sokszög vetületének területe: $T\cdot\cos\varphi$, ahol $\varphi$ a két sík hajlásszöge.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Szögpárok",
      q: R`Két párhuzamos egyenest egy harmadik metsz; az egyik keletkező szög $65^\circ$. Mekkorák a többi szögek?`,
      steps: [R`A csúcsszöge $65^\circ$, mellékszögei $115^\circ$.`, R`A másik párhuzamosnál az egyállású és váltószögek miatt ugyanígy: négy $65^\circ$-os és négy $115^\circ$-os szög.`],
      ans: R`Négy $65^\circ$-os és négy $115^\circ$-os szög.` },
    { extra: true, lvl: "alap", title: "Testátló és alaplap szöge",
      q: R`Mekkora szöget zár be egy kocka testátlója az alaplappal?`,
      steps: [R`Legyen az él $a$. A testátló alaplapra eső vetülete az alaplap átlója: $a\sqrt2$.`, R`A derékszögű háromszögben: $\mathrm{tg}\,\alpha=\frac a{a\sqrt2}=\frac1{\sqrt2}$.`, R`$\alpha\approx35{,}26^\circ$.`],
      ans: R`Kb. $35{,}26^\circ$.` },
    { lvl: "emelt", title: "Kitérő egyenesek",
      q: R`Egy $ABCDEFGH$ kocka ($ABCD$ az alaplap, $E,F,G,H$ rendre $A,B,C,D$ fölött) éle 6 cm. Határozd meg az $AB$ és $CH$ egyenesek hajlásszögét és távolságát!`,
      steps: [R`$AB\parallel DC$, ezért $AB$ és $CH$ hajlásszöge egyenlő $DC$ és $CH$ szögével.`, R`$DCGH$ négyzet, $CH$ az átlója: a szög $45^\circ$.`, R`Távolság: $AB\parallel DC$, ezért $AB$ párhuzamos a $CH$-t tartalmazó $DCGH$ síkkal. A $BC$ él merőleges erre a síkra, tehát merőleges $CH$-ra és $AB$-re is, és mindkettőt metszi: $BC$ a normáltranszverzális. A távolság $BC=6$ cm.`],
      ans: R`$45^\circ$ és 6 cm.` },
    { extra: true, lvl: "emelt", title: "Merőleges vetítés",
      q: R`Egy 10 cm hosszú szakasz $30^\circ$-os szöget zár be egy síkkal. Milyen hosszú a vetülete? Egy $20\ \text{cm}^2$ területű háromszög síkja $60^\circ$-ot zár be egy másik síkkal; mekkora a vetületének területe?`,
      steps: [R`Vetület: $10\cos30^\circ=5\sqrt3\approx8{,}66$ cm.`, R`Terület: $20\cdot\cos60^\circ=10\ \text{cm}^2$.`],
      ans: R`$\approx8{,}66$ cm; $10\ \text{cm}^2$.` }
  ],
  mistakes: [R`Egyenes és sík szögénél nem a vetülettel bezárt szöget veszed.`, R`Kitérő egyenesek távolságát két tetszőleges pontjuk távolságával számolod.`, R`A hajlásszöget $90^\circ$-nál nagyobbnak adod meg – a hajlásszög mindig $0^\circ$ és $90^\circ$ közötti.`],
  check: R`<p>Ellenőrizd, hogy a kiszámolt távolság kisebb vagy egyenlő bármely más, a két alakzat között mért szakasznál. A szögeknél nézd meg, hogy a háromszögben valóban a derékszöggel szemközti oldal-e az átfogó.</p>`,
  practice: [
    { lvl: 1, q: R`Mekkora egy szög, ha a pótszöge a kiegészítő szögének negyede?`, hints: [R`$90-x=\frac{180-x}4$.`], sol: R`$360-4x=180-x$, $x=60^\circ$.` },
    { lvl: 2, q: R`Egy négyzet alapú gúla alapéle 8 cm, magassága 6 cm. Mekkora szöget zár be az oldalél az alaplappal?`, hints: [R`Az oldalél vetülete a fél alapátló: $4\sqrt2$.`],
      sol: R`$\mathrm{tg}\,\alpha=\frac6{4\sqrt2}\approx1{,}0607$, $\alpha\approx46{,}69^\circ$.` },
    { lvl: 3, q: R`Egy $a$ élű kockában határozd meg két kitérő lapátló távolságát: $AF$ és $BG$ (jelölés, mint a kidolgozott példában).`,
      hints: [R`Keress olyan síkot, amely tartalmazza $AF$-et és párhuzamos $BG$-vel. Figyeld meg: $AH\parallel BG$.`, R`A keresett távolság a $B$ pont és az $AFH$ sík távolsága.`, R`Az $AFH$ és a $BDG$ sík párhuzamos, mindkettő merőleges az $EC$ testátlóra, és harmadolják azt.`],
      sol: R`$AH\parallel BG$, ezért $BG$ párhuzamos az $AFH$ síkkal, így a két kitérő egyenes távolsága egyenlő $B$ és az $AFH$ sík távolságával. Az $AFH$ és a $BDG$ sík párhuzamos (pl. $AF\parallel DG$, $AH\parallel BG$), mindkettő merőleges az $EC$ testátlóra, és az $a\sqrt3$ hosszú testátlót három egyenlő részre osztják. Mivel $B$ a $BDG$ síkon van, a keresett távolság a két sík távolsága: $\frac{a\sqrt3}3=\frac a{\sqrt3}$. (Koordinátákkal is ellenőrizhető: $A$ az origó, az $AFH$ sík egyenlete $-x-y+z=0$, a $B(a;0;0)$ pont távolsága $\frac a{\sqrt3}$.)` }
  ],
  summary: R`<ul><li>Távolság: a legrövidebb (merőleges) szakasz.</li><li>Egyenes–sík szöge: az egyenes és vetülete szöge.</li><li>Kitérő egyeneseknél párhuzamos eltolással mérjük a szöget; távolság a normáltranszverzálison.</li><li>Merőleges vetítésnél a hossz és a terület a hajlásszög koszinuszával szorzódik.</li></ul>`,
  cards: [[R`Kitérő egyenesek`, R`Nem metszők és nem párhuzamosak.`], [R`Egyenes és sík hajlásszöge`, R`Az egyenes és a síkra eső merőleges vetülete által bezárt szög.`], [R`Szakasz vetületének hossza`, R`$d\cdot\cos\alpha$`], [R`Axióma`, R`Bizonyítás nélkül elfogadott alapállítás.`]],
  selfcheck: [[R`Mekkora a csúcsszögek összege, ha az egyik $47^\circ$?`, R`$94^\circ$ (a csúcsszögek egyenlők).`], [R`Lehet-e két egyenes a térben se nem párhuzamos, se nem metsző?`, R`Igen, ezek a kitérő egyenesek.`]],
  links: [["terfogat","Térbeli alakzatok, felszín és térfogat."],["haromszogek","Pitagorasz-tétel a távolságszámításhoz."],["szogfuggvenyek","Szögszámítás derékszögű háromszögben."],["vektorok","Szögszámítás vektorokkal."]]
},

{
  id: "ponthalmazok", topic: "t4", title: "Nevezetes ponthalmazok",
  blurb: "Kör, gömb, szakaszfelező merőleges, szögfelező, parabola mint ponthalmaz; ponthalmazok ábrázolása koordináta-rendszerben.",
  reqs: ["4.1.2-K1","4.1.2-K2","4.1.2-E1","1.1.1-K2"],
  goal: R`<p>Ismerned kell a <strong>kör, gömb, szakaszfelező merőleges, szögfelező</strong> fogalmát mint ponthalmazt, használni őket feladatokban, és <strong>koordináta-rendszerben egyszerűbb ponthalmazokat ábrázolni</strong>. Emelt szinten: a <strong>parabola</strong> fogalma. A szóbelin az 1. és a 20. tétel része.</p>`,
  concepts: [
    ["Kör, gömb", R`Kör: a sík azon pontjai, amelyek egy adott ponttól (középpont) adott távolságra (sugár) vannak. Gömb: ugyanez a térben.`],
    ["Szakaszfelező merőleges", R`A sík azon pontjai, amelyek egy szakasz két végpontjától egyenlő távolságra vannak. (Térben: a felezőmerőleges sík.)`],
    ["Szögfelező", R`A szögtartomány azon pontjai, amelyek a szög két szárától egyenlő távolságra vannak. Két metsző egyenestől egyenlő távolságra lévő pontok: a két szögfelező egyenes.`],
    ["Parabola (emelt)", R`A sík azon pontjai, amelyek egy adott ponttól (fókusz) és egy rá nem illeszkedő egyenestől (vezéregyenes) egyenlő távolságra vannak. A fókusz és a vezéregyenes távolsága a paraméter ($p$).`],
    ["Ponthalmaz koordináta-rendszerben", R`Egyenlőtlenségekkel: pl. $y\ge x$ egy félsík; $x^2+y^2\le4$ egy körlap; $|x|\le1$ egy sáv. Metszet: mindkét feltétel; unió: legalább az egyik.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Két feltétel metszete",
      q: R`Hol vannak azok a pontok, amelyek az $A$ és $B$ ponttól egyenlő távolságra, és az $A$-tól 5 cm-re vannak, ha $AB=6$ cm?`,
      steps: [R`Első feltétel: $AB$ felezőmerőlegese. Második: $A$ körüli 5 cm sugarú kör.`, R`A felezőmerőleges $A$-tól 3 cm-re halad, a kör sugara 5 cm $>3$ cm, így két metszéspont van.`, R`Ezek $AB$ felezőpontjától $\sqrt{25-9}=4$ cm-re vannak.`],
      ans: R`Két pont, a felezőmerőlegesen, $AB$ felezőpontjától 4-4 cm-re.` },
    { extra: true, lvl: "alap", title: "Ponthalmaz a koordináta-rendszerben",
      q: R`Ábrázold: $\{(x;y)\mid x^2+y^2\le4\text{ és }y\ge x\}$.`,
      steps: [R`$x^2+y^2\le4$: origó középpontú, 2 sugarú körlap (határral).`, R`$y\ge x$: az $y=x$ egyenes és fölötte lévő félsík.`, R`A metszet: a körlap $y=x$ feletti fele (félkörlap).`],
      ans: R`Félkörlap az $y=x$ egyenes felett.` },
    { lvl: "emelt", title: "Parabola ponthalmazként",
      q: R`Írd fel azoknak a pontoknak az egyenletét, amelyek az $F(0;1)$ ponttól és az $y=-1$ egyenestől egyenlő távolságra vannak.`,
      steps: [R`$P(x;y)$ távolsága $F$-től: $\sqrt{x^2+(y-1)^2}$; az egyenestől: $|y+1|$.`, R`Egyenlőség és négyzetre emelés (mindkét oldal nemnegatív): $x^2+y^2-2y+1=y^2+2y+1$.`, R`$x^2=4y$, azaz $y=\frac{x^2}4$.`],
      ans: R`$y=\frac14x^2$ (parabola, $p=2$).` }
  ],
  mistakes: [R`A szögfelezőt a teljes egyenesnek veszed, pedig a szögtartományon belül csak egy félegyenes; két metsző egyenesnél viszont két szögfelező egyenes van.`, R`Ponthalmaz-metszetnél nem vizsgálod a megoldások számát.`, R`Egyenlőtlenségnél elfelejted eldönteni, hogy a határ is hozzátartozik-e.`],
  check: R`<p>Vegyél egy pontot a kapott halmazból és egyet kívülről, és ellenőrizd, hogy teljesíti-e / nem teljesíti-e a feltételeket.</p>`,
  practice: [
    { lvl: 1, q: R`Hol vannak azok a pontok a síkban, amelyek egy egyenestől 2 cm-re vannak?`, hints: [R`Mindkét oldalon.`], sol: R`Két, az egyenessel párhuzamos egyenes, attól 2-2 cm-re.` },
    { lvl: 2, q: R`Ábrázold: $\{(x;y)\mid |x|+|y|\le2\}$.`, hints: [R`Az első negyedben $x+y\le2$.`], sol: R`Egy négyzet(lap), csúcsai $(2;0)$, $(0;2)$, $(-2;0)$, $(0;-2)$.` },
    { lvl: 3, q: R`Egy háromszög síkjában hol vannak azok a pontok, amelyek mindhárom oldalegyenestől egyenlő távolságra vannak? Hány ilyen pont van?`,
      hints: [R`Két oldalegyenestől egyenlő távolságra: a két szögfelező egyenes.`, R`A belső és a külső szögfelezők metszéspontjai.`],
      sol: R`Négy ilyen pont van: a beírt kör középpontja (belső szögfelezők metszéspontja) és a három hozzáírt kör középpontja (egy belső és két külső szögfelező metszéspontja).` }
  ],
  summary: R`<ul><li>Minden feltételt fogalmazz át egy ismert ponthalmazzá; több feltételnél a metszetet keresd, és vizsgáld a megoldások számát.</li><li>Koordináta-rendszerben a távolságfeltételből egyenlet vagy egyenlőtlenség lesz.</li><li>Térben a kör helyett gömb, a felezőmerőleges helyett felezőmerőleges sík adódik.</li></ul>`,
  cards: [[R`Szakaszfelező merőleges mint ponthalmaz`, R`A szakasz két végpontjától egyenlő távolságra lévő pontok.`], [R`Parabola definíciója`, R`Egy ponttól (fókusz) és egy egyenestől (vezéregyenes) egyenlő távolságra lévő pontok a síkban.`], [R`Szögfelező mint ponthalmaz`, R`A szög száraitól egyenlő távolságra lévő pontok a szögtartományban.`]],
  selfcheck: [[R`Hol vannak a térben két ponttól egyenlő távolságra lévő pontok?`, R`A szakasz felezőmerőleges síkjában.`]],
  links: [["haromszogek","A körülírt és beírt kör középpontja ponthalmazokból."],["koord-kor-parabola","A kör és a parabola egyenlete."],["halmazok","Ponthalmazok metszete, uniója."]]
},

{
  id: "egybevagosag", topic: "t4", title: "Egybevágóság",
  blurb: "Eltolás, tengelyes és középpontos tükrözés, forgatás; tulajdonságaik, egybevágósági alapesetek, szimmetriák, pontos definíciók, térbeli példák.",
  reqs: ["4.2-E1","4.2.1-K1","4.2.1-K2","4.2.1-K3","4.2.1-K4","4.2.1-E1","4.2.1-E2"],
  goal: R`<p>Ismerned kell a síkbeli egybevágósági transzformációkat (eltolás, tengelyes tükrözés, középpontos tükrözés, pont körüli forgatás), tulajdonságaikat, végrehajtásukat; a háromszögek <strong>egybevágósági alapeseteit</strong> és az alakzatok szimmetriáit. Emelt szinten: a <strong>pontos definíciók</strong>, a síkidomok és sokszögek egybevágóságának feltétele, <strong>térbeli</strong> egybevágósági transzformációk, valamint a geometriai transzformációk és a <strong>függvények kapcsolata</strong>. A szóbelin a 15. tétel.</p>`,
  concepts: [
    ["Geometriai transzformáció (emelt)", R`A sík (tér) pontjainak önmagára való függvény: minden ponthoz egy képpontot rendel. Ezért „függvény”, és a függvénytan fogalmai (kölcsönösen egyértelmű, inverz, összetett függvény = transzformációk egymásutánja) itt is értelmesek.`],
    ["Egybevágósági transzformáció", R`Távolságtartó transzformáció: bármely két pont távolsága egyenlő a képeik távolságával. Szögtartó, egyenest egyenesbe visz.`],
    ["Definíciók (emelt)", R`<strong>Tengelyes tükrözés</strong> $t$ tengelyre: $t$ pontjai fixek, más $P$ képe $P'$, ha $t$ a $PP'$ szakasz felezőmerőlegese. <strong>Középpontos tükrözés</strong> $O$-ra: $O$ fix, más $P$ képe $P'$, ha $O$ a $PP'$ felezőpontja. <strong>Forgatás</strong> $O$ körül $\alpha$ szöggel: $O$ fix, $OP'=OP$ és $POP'\angle=\alpha$ (adott irányban). <strong>Eltolás</strong> $\vec v$ vektorral: $\overrightarrow{PP'}=\vec v$.`],
    ["Irányítás", R`Az eltolás, forgatás, középpontos tükrözés irányítástartó; a tengelyes tükrözés irányításváltó.`],
    ["Háromszögek egybevágósági alapesetei", R`Két háromszög egybevágó, ha (1) három oldaluk páronként egyenlő; (2) két oldaluk és az általuk közbezárt szög egyenlő; (3) egy oldaluk és a rajta fekvő két szög egyenlő; (4) két oldaluk és a nagyobbikkal szemközti szög egyenlő.`],
    ["Síkidomok egybevágósága (emelt)", R`Két síkidom egybevágó, ha van olyan egybevágósági transzformáció, amely az egyiket a másikba viszi. Két sokszög egybevágó, ha oldalaik és szögeik megfelelő sorrendben páronként egyenlők.`],
    ["Szimmetria", R`Tengelyesen szimmetrikus: van olyan tengely, amelyre tükrözve önmagába megy (pl. deltoid, szabályos sokszög). Középpontosan szimmetrikus: van ilyen középpont (paralelogramma, kör). Forgásszimmetrikus: valamilyen $0^\circ<\alpha<360^\circ$ forgatásra önmagába megy.`],
    ["Térbeli transzformációk (emelt)", R`Síkra tükrözés, egyenesre (tengelyre) tükrözés, pontra tükrözés, egyenes körüli forgatás, eltolás. Pl. a kocka síkra, tengelyre és középpontjára is szimmetrikus.`]
  ],
  method: "",
  examples: [
    { extra: true, lvl: "alap", title: "Transzformációk koordinátákkal",
      q: R`A $P(3;-2)$ pontot tükrözd az $x$-tengelyre, az origóra, majd forgasd el az origó körül $+90^\circ$-kal!`,
      steps: [R`$x$-tengelyre: $(3;2)$.`, R`Origóra: $(-3;2)$.`, R`$+90^\circ$ forgatás: $(x;y)\mapsto(-y;x)$: $(2;3)$.`],
      ans: R`$(3;2)$, $(-3;2)$, $(2;3)$.` },
    { lvl: "alap", title: "Bizonyítás egybevágósággal",
      q: R`Bizonyítsd, hogy a paralelogramma szemközti oldalai egyenlők.`,
      steps: [R`Legyen $ABCD$ paralelogramma, húzd be az $AC$ átlót.`, R`$ABC$ és $CDA$ háromszögben: $AC$ közös; $BAC\angle=DCA\angle$ (váltószögek, $AB\parallel DC$); $BCA\angle=DAC\angle$ (váltószögek, $BC\parallel AD$).`, R`Egy oldal és a rajta fekvő két szög egyenlő: a háromszögek egybevágók.`, R`Így $AB=CD$ és $BC=DA$.`],
      ans: R`Az $AC$ átló két egybevágó háromszögre bontja.` },
    { lvl: "emelt", title: "Két tükrözés egymásutánja",
      q: R`Mi lesz két egymást $O$-ban $\alpha$ szögben metsző tengelyre vett tengelyes tükrözés egymásutánja?`,
      steps: [R`Mindkét tükrözés $O$-t fixen hagyja és távolságtartó, így az eredmény is $O$-t fixen hagyó egybevágóság.`, R`Két irányításváltó egymásutánja irányítástartó.`, R`Egy $P$ pont $OP$ távolsága megmarad, és a szög a két tükrözés során összesen $2\alpha$-val fordul.`],
      ans: R`$O$ körüli $2\alpha$ szögű forgatás.` }
  ],
  mistakes: [R`„Két oldal és egy szög” mindig elég – nem! Csak a közbezárt szög vagy a nagyobbik oldallal szemközti szög.`, R`A középpontos tükrözést a $180^\circ$-os forgatástól különbözőnek gondolod – a síkban ugyanaz.`, R`Koordinátás forgatásnál rossz irányba forgatsz.`],
  check: R`<p>Koordinátás feladatnál ellenőrizd, hogy a kép távolsága a fixponttól (tengelytől) ugyanannyi. Bizonyításnál nézd meg, hogy a három egyenlő adat valóban egy alapesetnek felel meg.</p>`,
  practice: [
    { lvl: 1, q: R`Hány szimmetriatengelye van egy szabályos hatszögnek? És egy téglalapnak (ha nem négyzet)?`, hints: [R`Csúcsokon át és oldalfelező pontokon át.`], sol: R`Hatszög: 6; téglalap: 2.` },
    { lvl: 2, q: R`Az $A(1;2)$ pontot tükrözd az $y=x$ egyenesre, majd a kapott pontot told el a $\vec v(-3;1)$ vektorral. Hova kerül?`, hints: [R`$y=x$-re tükrözés: koordináták felcserélése.`], sol: R`$(2;1)$, majd $(-1;2)$.` },
    { lvl: 3, q: R`Bizonyítsd, hogy az egyenlő szárú háromszög alapon fekvő szögei egyenlők!`,
      hints: [R`Használd a szárak közti szög szögfelezőjét, vagy tükrözést.`],
      sol: R`Legyen $AC=BC$, és $f$ a $C$-nél lévő szög szögfelezője, amely $AB$-t $D$-ben metszi. $ACD$ és $BCD$ háromszögben $AC=BC$, $CD$ közös, $ACD\angle=BCD\angle$ – két oldal és a közbezárt szög egyenlő, tehát egybevágók. Így $CAD\angle=CBD\angle$, vagyis az alapon fekvő szögek egyenlők.` }
  ],
  summary: R`<ul><li>Bizonyításnál két háromszöget keresel, összegyűjtöd a három egyenlő adatot, és megnevezed az alapesetet.</li><li>Tengelyes tükrözés irányításváltó, a többi irányítástartó.</li><li>Koordinátás tükrözésnél és forgatásnál a pont koordinátáit cseréled, illetve előjelüket váltod.</li></ul>`,
  cards: [[R`Egybevágósági alapesetek`, R`SSS; két oldal + közbezárt szög; oldal + két rajta fekvő szög; két oldal + a nagyobbal szemközti szög.`], [R`Tengelyes tükrözés definíciója`, R`$t$ pontjai fixek; más $P$-re $t$ a $PP'$ felezőmerőlegese.`], [R`Két metsző tengelyre tükrözés egymásutánja`, R`Forgatás a metszéspont körül a tengelyek szögének kétszeresével.`], [R`$90^\circ$-os forgatás az origó körül`, R`$(x;y)\mapsto(-y;x)$`]],
  selfcheck: [[R`Irányítástartó-e a középpontos tükrözés?`, R`Igen (a síkban ez $180^\circ$-os forgatás).`], [R`Középpontosan szimmetrikus-e a szabályos háromszög?`, R`Nem (de $120^\circ$-os forgásszimmetriája van).`]],
  links: [["hasonlosag","A hasonlóság az egybevágóság általánosítása."],["transzformaciok","Függvénytranszformációk mint geometriai transzformációk."],["vektorok","Eltolás vektorral."],["haromszogek","Egybevágóságon alapuló bizonyítások."]]
},

{
  id: "hasonlosag", topic: "t4", title: "Hasonlóság",
  blurb: "Középpontos hasonlóság, hasonlósági alapesetek, terület- és térfogatarány, párhuzamos szelők tétele és megfordítása, belső szögfelező tétel.",
  reqs: ["4.2.2-K1","4.2.2-K2","4.2.2-K3","4.2.2-K4","4.2.2-K5","4.2.2-E1","4.2.2-E2","4.2.2-E3"],
  goal: R`<p>Ismerned kell a középpontos hasonlóság leírását és tulajdonságait, alkalmazni nagyításra, kicsinyítésre, a háromszögek <strong>hasonlósági alapeseteit</strong>, felismerni a hasonló alakzatokat, és alkalmazni a <strong>terület- és térfogatarányra</strong> vonatkozó tételeket. Emelt szinten: a középpontos hasonlóság és a hasonlósági transzformáció <strong>definíciója</strong>, a <strong>párhuzamos szelők tétele</strong>, megfordítása és a párhuzamos szelőszakaszok tétele, valamint a <strong>belső szögfelező tétel</strong> bizonyítása és alkalmazása.</p>`,
  concepts: [
    ["Középpontos hasonlóság (emelt def.)", R`Adott $O$ pont és $\lambda\ne0$ valós szám. $O$ képe önmaga; más $P$ képe az a $P'$, amelyre $\overrightarrow{OP'}=\lambda\overrightarrow{OP}$. $|\lambda|>1$: nagyítás, $|\lambda|<1$: kicsinyítés.`],
    ["Hasonlósági transzformáció (emelt def.)", R`Középpontos hasonlóság és egybevágósági transzformáció egymásutánja. Két alakzat hasonló, ha van olyan hasonlósági transzformáció, amely egyiket a másikba viszi.`],
    ["Tulajdonságok", R`Szögtartó, aránytartó; egyenest vele párhuzamos egyenesbe visz (középpontosnál); szakasz hossza $|\lambda|$-szorosára változik.`],
    ["Hasonlósági alapesetek", R`Két háromszög hasonló, ha (1) megfelelő oldalaik aránya egyenlő; (2) két oldal aránya és a közbezárt szög egyenlő; (3) két-két szögük egyenlő; (4) két oldal aránya és a nagyobbikkal szemközti szög egyenlő.`],
    ["Terület- és térfogatarány", R`Ha a hasonlóság aránya $\lambda$: kerületek aránya $\lambda$, területeké $\lambda^2$, testek felszínéé $\lambda^2$, térfogatáé $\lambda^3$.`],
    ["Párhuzamos szelők tétele (emelt)", R`Ha egy szög szárait párhuzamos egyenesekkel metsszük, akkor az egyik száron keletkező szakaszok aránya egyenlő a másik szár megfelelő szakaszainak arányával. Megfordítása: ha az arányok egyenlők, az egyenesek párhuzamosak. <strong>Párhuzamos szelőszakaszok tétele:</strong> a párhuzamosokból kimetszett szakaszok aránya egyenlő a csúcstól mért megfelelő szakaszok arányával.`],
    ["Belső szögfelező tétel (emelt)", R`A háromszög belső szögfelezője a szemközti oldalt a szomszédos oldalak arányában osztja: ha a $C$-nél lévő szögfelező $AB$-t $D$-ben metszi, akkor $\frac{AD}{DB}=\frac{AC}{BC}=\frac ba$.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Árnyék",
      q: R`Egy 1,8 m magas ember árnyéka 2,4 m, ugyanekkor egy fa árnyéka 16 m. Milyen magas a fa?`,
      steps: [R`A napsugarak párhuzamosak, a két derékszögű háromszög hasonló (két szögük egyenlő).`, R`$\frac x{16}=\frac{1{,}8}{2{,}4}$, $x=12$.`],
      ans: R`12 m.` },
    { extra: true, lvl: "alap", title: "Térfogatarány",
      q: R`Egy kúp alakú pohár 12 cm magas, színültig 360 ml fér bele. Mennyi folyadék van benne, ha 6 cm magasan áll?`,
      steps: [R`A folyadék kúpja hasonló a pohárhoz, arány $\lambda=\frac6{12}=\frac12$.`, R`Térfogatarány: $\lambda^3=\frac18$.`, R`$360\cdot\frac18=45$ ml.`],
      ans: R`45 ml.` },
    { lvl: "emelt", title: "Szögfelező tétel",
      q: R`Egy háromszög oldalai $a=6$, $b=9$, $c=10$ cm. A $C$ csúcsnál lévő belső szögfelező mekkora részekre osztja a $c$ oldalt?`,
      steps: [R`$\frac{AD}{DB}=\frac ba=\frac96=\frac32$.`, R`$AD+DB=10$, így $AD=6$, $DB=4$.`],
      ans: R`6 cm ($A$ felől) és 4 cm ($B$ felől).` },
    { extra: true, lvl: "emelt", title: "Párhuzamos szelőszakaszok",
      q: R`Egy trapéz párhuzamos oldalai 10 és 4 cm, szárai 6 és 5 cm. Mennyivel kell meghosszabbítani a szárakat (a rövidebb alap felől), hogy egyeneseik metsszék egymást?`,
      steps: [R`A szárak egyenesei $O$-ban metszik egymást. A rövidebb alap és a hosszabb alap a párhuzamos szelőszakaszok.`, R`Arány: $\frac4{10}=\frac25$. A 6 cm-es szár egyenesén: $\frac{x}{x+6}=\frac25$, $5x=2x+12$, $x=4$.`, R`Ellenőrzés: $\frac4{4+6}=0{,}4=\frac4{10}$ ✓. A másik száron: $\frac y{y+5}=\frac25$, $y=\frac{10}3$.`],
      ans: R`A 6 cm-es szárat 4 cm-rel, az 5 cm-est $\frac{10}3$ cm-rel kell meghosszabbítani.` }
  ],
  mistakes: [R`A területarányt a hasonlóság arányával egyenlőnek veszed – a négyzete!`, R`A párhuzamos szelőszakaszok tételét a szár középső szakaszaira alkalmazod: a szelőszakaszok aránya a <em>csúcstól mért</em> szakaszok arányával egyenlő.`, R`A szögfelező tételben az arányt fordítva írod fel: a szögfelező a nagyobb oldal felé eső részt nagyobbra vágja.`],
  check: R`<p>Ellenőrizd az arányokat: a kapott szakaszok aránya egyezik-e az elvárt aránnyal. Terület/térfogat esetén: kétszeres nagyítás → négyszeres terület, nyolcszoros térfogat.</p>`,
  practice: [
    { lvl: 1, q: R`Egy térkép méretaránya $1:25\,000$. Két pont távolsága a térképen 6,4 cm. Mekkora a valóságban? Egy $2\ \text{cm}^2$-es tó területe a valóságban?`, hints: [R`Területnél a négyzet.`], sol: R`$6{,}4\cdot25\,000=160\,000$ cm $=1{,}6$ km. $2\cdot25\,000^2\ \text{cm}^2=1{,}25\cdot10^9\ \text{cm}^2=0{,}125\ \text{km}^2$.` },
    { lvl: 2, q: R`Egy háromszög egyik oldalával párhuzamos egyenes a háromszöget két egyenlő területű részre bontja. Milyen arányban osztja ez az egyenes a másik két oldalt?`, hints: [R`A levágott kis háromszög hasonló, területaránya $\frac12$.`],
      sol: R`$\lambda^2=\frac12$, $\lambda=\frac1{\sqrt2}$. A csúcstól mért rész a teljes oldal $\frac{\sqrt2}2\approx0{,}707$-szerese; az osztási arány $\frac{1}{\sqrt2-1}=\sqrt2+1\approx2{,}414$ (csúcs felőli : alap felőli rész).` },
    { lvl: 3, q: R`Bizonyítsd, hogy a háromszög két oldalfelező pontját összekötő középvonal párhuzamos a harmadik oldallal, és fele akkora.`,
      hints: [R`Használd a párhuzamos szelők tételének megfordítását, vagy a középpontos hasonlóságot a csúcsból $\lambda=\frac12$-del.`],
      sol: R`Legyen $F$ az $AC$, $G$ a $BC$ felezőpontja. $\frac{CF}{CA}=\frac{CG}{CB}=\frac12$, ezért a $C$ középpontú, $\frac12$ arányú középpontos hasonlóság $A$-t $F$-be, $B$-t $G$-be viszi. Középpontos hasonlóságnál a kép egyenes párhuzamos az eredetivel, és a szakasz hossza a felére változik: $FG\parallel AB$ és $FG=\frac{AB}2$.` }
  ],
  summary: R`<ul><li>Párhuzamos egyenesek egyenlő szögeket adnak: ilyenkor hasonló háromszögeket keress.</li><li>Arányt mindig megfelelő oldalak között írj fel.</li><li>A belső szögfelező tételt a párhuzamos szelők tételéből bizonyítod.</li></ul>`,
  cards: [[R`Hasonló síkidomok területaránya`, R`$\lambda^2$`], [R`Hasonló testek térfogataránya`, R`$\lambda^3$`], [R`Belső szögfelező tétel`, R`$\dfrac{AD}{DB}=\dfrac{AC}{BC}$`], [R`Párhuzamos szelők tétele`, R`A szög szárain a párhuzamosok által kimetszett szakaszok aránya a két száron egyenlő.`], [R`Középpontos hasonlóság`, R`$\overrightarrow{OP'}=\lambda\overrightarrow{OP}$`]],
  selfcheck: [[R`Hasonló-e bármely két négyzet? Bármely két téglalap?`, R`Bármely két négyzet igen; két téglalap csak akkor, ha oldalaik aránya egyenlő.`]],
  links: [["egybevagosag","Egybevágósági transzformációk."],["haromszogek","Magasságtétel, befogótétel hasonlósággal."],["terfogat","Csonkagúla és csonkakúp térfogata hasonlósággal."],["vektorok","A középpontos hasonlóság vektorral írható le."]]
},

{
  id: "haromszogek", topic: "t4", title: "Háromszögek",
  blurb: "Csoportosítás, háromszög-egyenlőtlenség, szögösszegek, nevezetes vonalak, pontok és körök (bizonyításokkal), Pitagorasz-tétel és megfordítása, magasság- és befogótétel.",
  reqs: ["4.3-K1","4.3.1.1-K1","4.3.1.1-K2","4.3.1.1-K3","4.3.1.1-K4","4.3.1.1-K5","4.3.1.1-K6","4.3.1.1-E1","4.3.1.1-E2","4.3.1.1-E3"],
  goal: R`<p>Tudnod kell a síkidomok, testek csoportosítását, a háromszögek csoportosítását, az alapvető összefüggéseket (háromszög-egyenlőtlenség, szögösszegek, nagyobb oldallal szemben nagyobb szög), a speciális háromszögek tulajdonságait, a <strong>nevezetes vonalakat, pontokat, köröket</strong>, bizonyítani a <strong>körülírt és beírt kör</strong> középpontjára vonatkozó tételt és a <strong>Pitagorasz-tételt</strong>. Emelt szinten: a nevezetes vonalakra, pontokra, körökre vonatkozó <strong>összes tétel bizonyítása</strong>, a Pitagorasz-tétel <strong>megfordításának</strong> bizonyítása, a <strong>magasság- és befogótétel</strong>. A szóbelin a 12., 13. és 14. tétel.</p>`,
  concepts: [
    ["Csoportosítás", R`Oldalak szerint: általános, egyenlő szárú, szabályos. Szögek szerint: hegyesszögű, derékszögű, tompaszögű.`],
    ["Alapösszefüggések", R`Háromszög-egyenlőtlenség: bármely két oldal összege nagyobb a harmadiknál. Belső szögek összege $180^\circ$; egy külső szög a nem mellette fekvő két belső szög összege; a külső szögek összege $360^\circ$. Nagyobb oldallal szemben nagyobb szög van.`],
    ["Oldalfelező merőlegesek – körülírt kör", R`A három oldalfelező merőleges egy pontban metszi egymást; ez a körülírt kör középpontja. Derékszögű háromszögnél az átfogó felezőpontja.`],
    ["Belső szögfelezők – beírt kör", R`A három belső szögfelező egy pontban metszi egymást; ez a beírt kör középpontja.`],
    ["Magasságpont", R`A három magasságvonal egy pontban metszi egymást (magasságpont).`],
    ["Súlyvonalak – súlypont", R`A súlyvonal a csúcsot a szemközti oldal felezőpontjával köti össze. A három súlyvonal egy pontban metszi egymást, és ez a súlypont mindegyiket $2:1$ arányban osztja (a csúcs felől nagyobb rész).`],
    ["Középvonal", R`Két oldalfelező pontot összekötő szakasz; párhuzamos a harmadik oldallal és fele akkora.`],
    ["Pitagorasz-tétel és megfordítása", R`Derékszögű háromszögben $a^2+b^2=c^2$ ($c$ az átfogó). Megfordítva: ha egy háromszögben $a^2+b^2=c^2$, akkor a $c$-vel szemközti szög derékszög.`],
    ["Magasságtétel, befogótétel (emelt)", R`Derékszögű háromszögben az átfogóhoz tartozó magasság az átfogót $p$ és $q$ részekre osztja: $m^2=pq$ (magasságtétel), $a^2=cp$ és $b^2=cq$ (befogótétel, $p$ az $a$ befogó vetülete).`]
  ],
  method: "",
  examples: [
    { extra: true, lvl: "alap", title: "Szerkeszthetőség",
      q: R`Létezik-e háromszög 3, 5 és 9 cm-es oldalakkal? És 5, 7, 11 cm-rel? Ha igen, milyen a legnagyobb szöge?`,
      steps: [R`$3+5=8<9$: nem létezik.`, R`$5+7=12>11$ (a többi is teljesül): létezik.`, R`$5^2+7^2=74<121=11^2$: a legnagyobb szög tompaszög (koszinusztétellel is ellenőrizhető).`],
      ans: R`Az első nem, a második tompaszögű.` },
    { lvl: "alap", title: "Derékszögű háromszög adatai",
      q: R`Egy derékszögű háromszög befogói 6 és 8 cm. Számítsd ki az átfogót, az átfogóhoz tartozó magasságot, a befogók vetületeit, a körülírt és a beírt kör sugarát!`,
      steps: [R`$c=\sqrt{36+64}=10$.`, R`Terület kétféleképpen: $\frac{6\cdot8}2=\frac{10\cdot m}2$, $m=4{,}8$.`, R`Befogótétel: $36=10p$, $p=3{,}6$; $q=6{,}4$. Ellenőrzés: $m^2=pq=23{,}04$ ✓.`, R`Körülírt kör: $R=\frac c2=5$. Beírt kör: $r=\frac{a+b-c}2=2$ (vagy $t=rs$: $24=r\cdot12$).`],
      ans: R`$c=10$, $m=4{,}8$, $p=3{,}6$, $q=6{,}4$, $R=5$, $r=2$.` },
    { lvl: "emelt", title: "Súlypont",
      q: R`Egy háromszög súlyvonala 12 cm. Milyen messze van a súlypont a csúcstól és az oldaltól (a súlyvonal mentén)?`,
      steps: [R`A súlypont harmadolja a súlyvonalat, a csúcs felől a nagyobb rész.`],
      ans: R`8 cm a csúcstól, 4 cm az oldalfelező ponttól.` }
  ],
  mistakes: [R`A háromszög-egyenlőtlenségnél csak egy párt nézel (elég a két kisebb oldal összegét a legnagyobbal összevetni).`, R`A súlypont arányát fordítva írod ($1:2$ a csúcs felől).`, R`Pitagorasz-tételt nem derékszögű háromszögre alkalmazod.`, R`A befogótételben a befogót nem a saját vetületével párosítod.`],
  check: R`<p>Derékszögű háromszögnél mindig ellenőrizd: $p+q=c$, $m^2=pq$, $a^2+b^2=c^2$. A terület két képlettel számolva ugyanannyi legyen.</p>`,
  practice: [
    { lvl: 1, q: R`Egy egyenlő szárú háromszög alapja 10 cm, szára 13 cm. Mekkora az alaphoz tartozó magassága és a területe?`, hints: [R`A magasság felezi az alapot.`], sol: R`$m=\sqrt{169-25}=12$ cm; $T=60\ \text{cm}^2$.` },
    { lvl: 2, q: R`Egy derékszögű háromszögben az átfogóhoz tartozó magasság az átfogót 4 és 9 cm-es részekre osztja. Mekkorák az oldalak?`, hints: [R`$m^2=pq$, $a^2=cp$.`],
      sol: R`$c=13$, $m=6$, $a=\sqrt{13\cdot4}=2\sqrt{13}\approx7{,}21$, $b=\sqrt{13\cdot9}=3\sqrt{13}\approx10{,}82$ cm.` },
    { lvl: 3, q: R`Bizonyítsd, hogy a háromszög súlyvonalai egy pontban metszik egymást, és ez a pont harmadolja őket.`,
      hints: [R`Legyen $S$ két súlyvonal ($AF_a$ és $BF_b$) metszéspontja. Az $F_aF_b$ középvonal párhuzamos $AB$-vel és fele akkora.`, R`$ABS$ és $F_aF_bS$ háromszögek hasonlók.`],
      sol: R`Legyen $S$ az $AF_a$ és $BF_b$ súlyvonalak metszéspontja. $F_aF_b$ középvonal: $F_aF_b\parallel AB$, $F_aF_b=\frac{AB}2$. Az $ABS$ és $F_aF_bS$ háromszögek szögei egyenlők (csúcsszögek, váltószögek), tehát hasonlók, arányuk $2:1$. Így $AS:SF_a=2:1$ és $BS:SF_b=2:1$. Ugyanígy a $C$-ből induló súlyvonal is az $AF_a$-t $2:1$ arányban metszi – de ilyen pont az $AF_a$-n csak egy van, tehát mindhárom súlyvonal átmegy $S$-en.` }
  ],
  summary: R`<ul><li>A szóbelin a körülírt és a beírt kör létezését, a Pitagorasz-tételt és megfordítását, valamint a magasság- és befogótételt bizonyítani is kell.</li><li>Hogy a háromszög hegyes-, derék- vagy tompaszögű-e, a Pitagorasz-tétel megfordításával döntöd el.</li><li>Derékszögű háromszögben a terület kétféle felírása adja az átfogóhoz tartozó magasságot.</li></ul>`,
  cards: [[R`Pitagorasz-tétel`, R`$a^2+b^2=c^2$`], [R`Magasságtétel`, R`$m^2=p\cdot q$`], [R`Befogótétel`, R`$a^2=c\cdot p$, $b^2=c\cdot q$`], [R`Súlypont`, R`A súlyvonalakat $2:1$ arányban osztja (csúcs felől nagyobb).`], [R`Derékszögű háromszög beírt körének sugara`, R`$r=\dfrac{a+b-c}2$`]],
  selfcheck: [[R`Hol van a körülírt kör középpontja tompaszögű háromszögnél?`, R`A háromszögön kívül.`], [R`Melyik nevezetes pont van mindig a háromszög belsejében?`, R`A súlypont és a beírt kör középpontja.`]],
  links: [["sin-cos-tetel","Általános háromszögek: szinusz- és koszinusztétel."],["hasonlosag","A magasság- és befogótétel hasonlóságon alapul."],["ponthalmazok","Felezőmerőleges és szögfelező mint ponthalmaz."],["terulet","Háromszög területképletei."]]
},

{
  id: "negyszog-sokszog", topic: "t4", title: "Négyszögek, sokszögek",
  blurb: "Speciális négyszögek, szögösszeg, átlók száma, szabályos sokszögek, húrnégyszögek és érintőnégyszögek tétele és megfordítása.",
  reqs: ["4.3.1.2-K1","4.3.1.2-K2","4.3.1.2-E1","4.3.1.3-K1"],
  goal: R`<p>Ismerned kell a speciális négyszögeket (trapéz, paralelogramma, deltoid, rombusz, téglalap, négyzet) és tulajdonságaikat, a konvex négyszög szögösszegét, a konvex sokszögek <strong>átlóinak számát</strong>, belső és külső szögösszegét (bizonyítással), és a szabályos sokszög definícióját. Emelt szinten: a <strong>húrnégyszögek és érintőnégyszögek tételének bizonyítása</strong>, megfordításuk ismerete és alkalmazása. A szóbelin a 16. és a 17. tétel része.</p>`,
  concepts: [
    ["Speciális négyszögek", R`Trapéz: van két párhuzamos oldala. Paralelogramma: két-két párhuzamos oldal (szemközti oldalak és szögek egyenlők, átlók felezik egymást). Deltoid: két-két szomszédos oldal egyenlő (átlói merőlegesek, egyik szimmetriatengely). Rombusz: minden oldal egyenlő. Téglalap: minden szög derékszög. Négyzet: rombusz és téglalap is.`],
    ["Szögösszegek", R`Konvex $n$-szög belső szögeinek összege $(n-2)\cdot180^\circ$, külső szögeinek összege $360^\circ$. Négyszögnél $360^\circ$.`],
    ["Átlók száma", R`Konvex $n$-szögben $\dfrac{n(n-3)}2$. Bizonyítás: minden csúcsból $n-3$ átló indul (önmagába és a két szomszédba nem), így $n(n-3)$, de minden átlót kétszer számoltunk.`],
    ["Szabályos sokszög", R`Minden oldala és minden szöge egyenlő. Belső szöge $\frac{(n-2)\cdot180^\circ}n$.`],
    ["Húrnégyszög (emelt)", R`Négyszög, amelynek csúcsai egy körön vannak. Tétel: konvex húrnégyszögben a szemközti szögek összege $180^\circ$. Megfordítás: ha egy konvex négyszögben a szemközti szögek összege $180^\circ$, akkor húrnégyszög.`],
    ["Érintőnégyszög (emelt)", R`Négyszög, amelynek oldalai egy kör érintői. Tétel: a szemközti oldalak összege egyenlő: $a+c=b+d$. Megfordítás: ha egy konvex négyszögben $a+c=b+d$, akkor érintőnégyszög.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Szabályos sokszög",
      q: R`Hány oldalú az a szabályos sokszög, amelynek egy belső szöge $140^\circ$? Hány átlója van?`,
      steps: [R`Külső szög: $180^\circ-140^\circ=40^\circ$; a külső szögek összege $360^\circ$, így $n=\frac{360}{40}=9$.`, R`Átlók: $\frac{9\cdot6}2=27$.`],
      ans: R`Kilencszög, 27 átlóval.` },
    { extra: true, lvl: "alap", title: "Trapéz",
      q: R`Egy húrtrapéz alapjai 14 és 6 cm, szárai 5 cm. Mekkora a magassága és a területe?`,
      steps: [R`A szár vetülete az alapon: $\frac{14-6}2=4$.`, R`$m=\sqrt{25-16}=3$.`, R`$T=\frac{14+6}2\cdot3=30$.`],
      ans: R`$m=3$ cm, $T=30\ \text{cm}^2$.` },
    { lvl: "emelt", title: "Húrnégyszög és érintőnégyszög",
      q: R`Egy négyszög szögei sorban $70^\circ$, $95^\circ$, $110^\circ$, $85^\circ$. Húrnégyszög-e? Egy másik négyszög oldalai sorban 5, 7, 9, 7 cm. Érintőnégyszög-e?`,
      steps: [R`Szemközti szögek: $70+110=180$ és $95+85=180$ – a megfordítás szerint húrnégyszög.`, R`Szemközti oldalak: $5+9=14$, $7+7=14$ – ha a négyszög konvex, a megfordítás szerint érintőnégyszög.`],
      ans: R`Igen és igen (konvexitás esetén).` }
  ],
  mistakes: [R`Átlók számánál elfelejted a kettővel osztást.`, R`A húrnégyszög feltételét „bármely két szög összege $180^\circ$”-nak gondolod – csak a <em>szemközti</em> szögekre igaz.`, R`Érintőnégyszögnél a szomszédos oldalakat adod össze.`],
  check: R`<p>Kis $n$-re (négyszög: 2 átló, ötszög: 5) ellenőrizd a képletet. Szögeknél nézd meg, hogy összegük $(n-2)180^\circ$.</p>`,
  practice: [
    { lvl: 1, q: R`Mekkora egy szabályos 12-szög egy belső szöge, és hány átlója van?`, hints: [R`$\frac{(n-2)\cdot180}{n}$.`], sol: R`$\frac{10\cdot180}{12}=150^\circ$; $\frac{12\cdot9}2=54$ átló.` },
    { lvl: 2, q: R`Hány oldalú az a konvex sokszög, amelynek 35 átlója van?`, hints: [R`$\frac{n(n-3)}2=35$.`], sol: R`$n^2-3n-70=0$, $n=10$ (a $-7$ nem megoldás).` },
    { lvl: 3, q: R`Egy húrnégyszög egyik szöge $72^\circ$, egy másik $96^\circ$. Mekkorák lehetnek a többi szögek? Válaszd szét az eseteket!`,
      hints: [R`A két adott szög lehet szemközti vagy szomszédos.`, R`Szemközti szögek összege $180^\circ$.`],
      sol: R`Ha szemköztiek lennének, összegük $180^\circ$ lenne, de $72+96=168$ – tehát szomszédosak. A $72^\circ$-kal szemközti szög $108^\circ$, a $96^\circ$-kal szemközti $84^\circ$. A szögek sorban: $72^\circ, 96^\circ, 108^\circ, 84^\circ$.` }
  ],
  summary: R`<ul><li>Szabályos sokszögnél a külső szögből számolod ki az oldalszámot.</li><li>A húrnégyszög- és az érintőnégyszög-tételt bizonyítani is kell, és mindkettő megfordítva is igaz.</li><li>Trapéznál a szárból és az alapok különbségéből derékszögű háromszöget kapsz.</li></ul>`,
  cards: [[R`Konvex $n$-szög átlóinak száma`, R`$\dfrac{n(n-3)}2$`], [R`Belső szögösszeg`, R`$(n-2)\cdot180^\circ$`], [R`Húrnégyszög tétele`, R`Szemközti szögek összege $180^\circ$.`], [R`Érintőnégyszög tétele`, R`$a+c=b+d$`]],
  selfcheck: [[R`Húrnégyszög-e minden téglalap?`, R`Igen, szemközti szögeik összege $180^\circ$.`], [R`Érintőnégyszög-e minden rombusz?`, R`Igen, szemközti oldalaik összege egyenlő.`]],
  links: [["kor-geometria","A kerületi szögek tétele."],["grafok","Átlók száma és a teljes gráf élszáma."],["terulet","Négyszögek és szabályos sokszögek területe."]]
},

{
  id: "kor-geometria", topic: "t4", title: "A kör",
  blurb: "Körív, körcikk, érintő, fok és radián, középponti és kerületi szög tétele, látókör, Thalész-tétel és megfordítása.",
  reqs: ["4.3.1.4-K1","4.3.1.4-K2","4.3.1.4-K3","4.3.1.4-K4","4.3.1.4-K5","4.3.1.4-E1","4.3.1.4-E2","4.3.1.4-E3","4.3.1.4-E4","4.3.1.4-E5"],
  goal: R`<p>Ismerned kell a kör részeit, használni, hogy az <strong>érintő merőleges</strong> az érintési pontba húzott sugárra és a külső pontból húzott <strong>érintőszakaszok egyenlők</strong>, szöget mérni fokban, tudni, hogy a középponti szög arányos az ívvel és a körcikk területével, és ismerni, bizonyítani a <strong>Thalész-tételt</strong>. Emelt szinten: az érintőre vonatkozó tételek bizonyítása, <strong>radián</strong>, a <strong>kerületi és középponti szögek tétele</strong> és a <strong>kerületi szögek tétele</strong> (bizonyítással), a <strong>látókör</strong>, a Thalész-tétel megfordításának bizonyítása. A szóbelin a 17. tétel.</p>`,
  concepts: [
    ["A kör részei", R`Húr, átmérő, körív, körcikk (két sugár és ív), körszelet (húr és ív), körgyűrű, érintő, szelő.`],
    ["Érintő", R`A kör érintője merőleges az érintési pontba húzott sugárra. Külső pontból húzott két érintőszakasz egyenlő hosszú (szimmetria a középponton átmenő egyenesre).`],
    ["Radián (emelt)", R`Egy szög radiánban mért nagysága: az egységkör (1 sugarú kör) hozzá tartozó középponti ívének hossza. $180^\circ=\pi$ rad; $1\text{ rad}\approx57{,}3^\circ$.`],
    ["Ív és körcikk", R`$\alpha$ (fok) középponti szöghöz tartozó ív: $i=2r\pi\frac\alpha{360^\circ}$, körcikk: $t=r^2\pi\frac\alpha{360^\circ}$. Radiánban: $i=r\alpha$, $t=\frac{r^2\alpha}2=\frac{ri}2$.`],
    ["Kerületi és középponti szög tétele (emelt)", R`Egy körben az ugyanazon ívhez tartozó kerületi szög fele a középponti szögnek.`],
    ["Kerületi szögek tétele (emelt)", R`Ugyanazon ívhez tartozó kerületi szögek egyenlők. Speciálisan Thalész: a félkörívhez tartozó kerületi szög derékszög.`],
    ["Látókör (emelt)", R`Azon pontok halmaza a síkban, amelyekből egy adott $AB$ szakasz adott $\alpha$ szögben látszik ($0^\circ<\alpha<180^\circ$): két, az $AB$-re szimmetrikus körív ($A$ és $B$ nélkül). $\alpha=90^\circ$ esetén a Thalész-kör.`],
    ["Thalész-tétel és megfordítása", R`Ha egy kör átmérőjének két végpontját a kör egy további pontjával összekötjük, derékszögű háromszöget kapunk. Megfordítva: a derékszögű háromszög köré írt kör középpontja az átfogó felezőpontja.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Érintőszakasz",
      q: R`Egy 5 cm sugarú kör középpontjától 13 cm-re lévő pontból érintőt húzunk. Milyen hosszú az érintőszakasz?`,
      steps: [R`Az érintő merőleges a sugárra, így derékszögű háromszög keletkezik: átfogó 13, egyik befogó 5.`, R`$e=\sqrt{169-25}=12$.`],
      ans: R`12 cm.` },
    { extra: true, lvl: "alap", title: "Körcikk",
      q: R`Mekkora a 6 cm sugarú kör $75^\circ$-os középponti szögéhez tartozó ívének hossza és a körcikk területe?`,
      steps: [R`$i=2\cdot6\pi\cdot\frac{75}{360}=2{,}5\pi\approx7{,}85$ cm.`, R`$t=36\pi\cdot\frac{75}{360}=7{,}5\pi\approx23{,}56\ \text{cm}^2$.`],
      ans: R`$\approx7{,}85$ cm és $\approx23{,}56\ \text{cm}^2$.` },
    { lvl: "emelt", title: "Kerületi szög",
      q: R`Egy körben az $AB$ húrhoz tartozó középponti szög $110^\circ$. Mekkora szögben látszik az $AB$ húr a kör egy $C$ pontjából?`,
      steps: [R`Ha $C$ a nagyobbik íven van: kerületi szög $=\frac{110^\circ}2=55^\circ$.`, R`Ha a kisebbik íven: a másik ívhez tartozó középponti szög $250^\circ$, a kerületi szög $125^\circ$ (és $55+125=180$, húrnégyszög!).`],
      ans: R`$55^\circ$ vagy $125^\circ$, attól függően, melyik íven van $C$.` },
    { extra: true, lvl: "emelt", title: "Radián",
      q: R`Váltsd át: $135^\circ$ radiánba, $\frac{7\pi}6$ fokba. Mekkora az 1 rad középponti szöghöz tartozó ív egy 4 cm sugarú körben?`,
      steps: [R`$135\cdot\frac\pi{180}=\frac{3\pi}4$.`, R`$\frac{7\pi}6\cdot\frac{180}\pi=210^\circ$.`, R`$i=r\alpha=4$ cm.`],
      ans: R`$\frac{3\pi}4$; $210^\circ$; 4 cm.` }
  ],
  mistakes: [R`Kerületi szögnél nem nézed meg, melyik ívhez tartozik.`, R`Radiánnal számolva a fokos képletet használod (vagy fordítva).`, R`A Thalész-tételt nem derékszögű háromszögre alkalmazod: a köré írt kör középpontja csak derékszögűnél van az oldalon.`],
  check: R`<p>Fok–radián átváltásnál próbáld ki: $180^\circ=\pi$, $90^\circ=\frac\pi2$. Kerületi szögnél a két ív kerületi szögeinek összege $180^\circ$ kell legyen.</p>`,
  practice: [
    { lvl: 1, q: R`Mekkora a 10 cm átmérőjű kör $120^\circ$-os körcikkének területe?`, hints: [R`$r=5$.`], sol: R`$25\pi\cdot\frac13\approx26{,}18\ \text{cm}^2$.` },
    { lvl: 2, q: R`Egy körbe írt háromszög egyik oldala a kör átmérője, egy másik oldala a sugárral egyenlő. Mekkorák a háromszög szögei?`, hints: [R`Thalész: derékszögű.`, R`Az átfogó $2r$, egyik befogó $r$.`], sol: R`Derékszögű (Thalész), $\sin\alpha=\frac r{2r}=\frac12$: $30^\circ$, $60^\circ$, $90^\circ$.` },
    { lvl: 3, q: R`Hol vannak azok a pontok, amelyekből egy 6 cm-es $AB$ szakasz $60^\circ$-os szögben látszik? Mekkora a látókörív sugara?`,
      hints: [R`A középponti szög $120^\circ$.`, R`Az $OAB$ egyenlő szárú háromszögben a szárszög $120^\circ$.`],
      sol: R`Két, az $AB$-re szimmetrikus körív (végpontok nélkül). A középponti szög $2\cdot60^\circ=120^\circ$; az $OAB$ háromszögben $\frac{AB}2=r\sin60^\circ$, $3=r\frac{\sqrt3}2$, $r=2\sqrt3\approx3{,}46$ cm.` }
  ],
  summary: R`<ul><li>A kerületi és középponti szögek tételét három esetre bontva, a Thalész-tételt egyenlő szárú háromszögekkel bizonyítod.</li><li>Húrnál a középpontból húzott merőleges felezi a húrt – derékszögű háromszöget kapsz.</li><li>Ívhossznál és körcikknél fokban arányossággal, radiánban képlettel számolj.</li></ul>`,
  cards: [[R`Kerületi és középponti szög tétele`, R`A kerületi szög fele az ugyanazon ívhez tartozó középponti szögnek.`], [R`Thalész-tétel`, R`A félkörívhez tartozó kerületi szög derékszög.`], [R`Fok → radián`, R`$\alpha_{rad}=\alpha^\circ\cdot\dfrac\pi{180}$`], [R`Ívhossz és körcikk radiánban`, R`$i=r\alpha$, $t=\dfrac{r^2\alpha}2$`], [R`Látókör`, R`Azon pontok, amelyekből egy szakasz adott szögben látszik: két szimmetrikus körív.`]],
  selfcheck: [[R`Mekkora szögben látszik az átmérő a kör egy pontjából?`, R`$90^\circ$.`], [R`Mi a látókör $90^\circ$ esetén?`, R`Az $AB$ fölé írt Thalész-kör ($A$ és $B$ nélkül).`]],
  links: [["negyszog-sokszog","Húrnégyszög tétele a kerületi szögekből."],["haromszogek","Körülírt kör."],["koord-kor-parabola","A kör egyenlete."],["szogfuggvenyek","Radián az egységkörön."]]
}

);
})();


;

/* 4. témakör (második rész): vektorok, trigonometria, koordinátageometria, terület, térfogat */
(function () {
const R = String.raw;
window.LESSONS.push(

{
  id: "vektorok", topic: "t4", title: "Vektorok",
  blurb: R`Vektor, abszolútérték, műveletek, koordináták, műveleti azonosságok, vektorfelbontás, skaláris szorzat és koordinátás kiszámítása, $90^\circ$-os elforgatott.`,
  reqs: ["4.4-K1","4.4-K2","4.4-E1","4.4-E2","4.4-E3","4.4-E4","4.4-E5","4.4-E6"],
  goal: R`<p>Tudnod kell a vektor fogalmát, abszolútértékét, a nullvektort, ellentett vektort, az összeadást, kivonást, skalárral szorzást, és mindezek koordinátáit. Emelt szinten: a <strong>műveleti azonosságok</strong>, a <strong>skaláris szorzat</strong> definíciója, tulajdonságai, <strong>koordinátás kiszámítása (bizonyítással)</strong>, vektorok <strong>hajlásszöge</strong>, az <strong>egyértelmű vektorfelbontás</strong> tétele és a <strong>$90^\circ$-os elforgatott</strong> koordinátái. A szóbelin a 18. tétel.</p>`,
  concepts: [
    ["Vektor", R`Irányított szakasz; két vektor egyenlő, ha egyirányúak és egyenlő hosszúak. Abszolútértéke ($|\vec a|$) a hossza. Nullvektor: hossza 0, iránya tetszőleges. $\vec a$ ellentettje $-\vec a$: azonos hosszú, ellentétes irányú.`],
    ["Műveletek", R`Összeadás: paralelogramma- vagy háromszögszabály. Különbség: $\vec a-\vec b=\vec a+(-\vec b)$. Skalárszoros: $\lambda\vec a$ hossza $|\lambda||\vec a|$, iránya $\lambda>0$ esetén megegyezik, $\lambda<0$ esetén ellentétes.`],
    ["Műveleti azonosságok (emelt)", R`$\vec a+\vec b=\vec b+\vec a$; $(\vec a+\vec b)+\vec c=\vec a+(\vec b+\vec c)$; $\lambda(\vec a+\vec b)=\lambda\vec a+\lambda\vec b$; $(\lambda+\mu)\vec a=\lambda\vec a+\mu\vec a$; $\lambda(\mu\vec a)=(\lambda\mu)\vec a$.`],
    ["Koordináták", R`$\vec a=a_1\vec i+a_2\vec j$, jelölés $\vec a(a_1;a_2)$. $\vec a\pm\vec b=(a_1\pm b_1;a_2\pm b_2)$, $\lambda\vec a=(\lambda a_1;\lambda a_2)$, $|\vec a|=\sqrt{a_1^2+a_2^2}$.`],
    ["Vektorfelbontás (emelt)", R`Ha $\vec a$ és $\vec b$ nem párhuzamos síkbeli vektorok, akkor a sík minden $\vec c$ vektora egyértelműen felírható $\vec c=\alpha\vec a+\beta\vec b$ alakban.`],
    ["Skaláris szorzat (emelt)", R`$\vec a\cdot\vec b=|\vec a||\vec b|\cos\gamma$, ahol $\gamma$ a két vektor szöge. Tulajdonságai: kommutatív, disztributív, $\vec a\cdot\vec a=|\vec a|^2$, és két nem nulla vektor pontosan akkor merőleges, ha skaláris szorzatuk 0.`],
    ["Koordinátákból (emelt)", R`$\vec a\cdot\vec b=a_1b_1+a_2b_2$. Szög: $\cos\gamma=\dfrac{a_1b_1+a_2b_2}{|\vec a||\vec b|}$.`],
    [R`$90^\circ$-os elforgatott (emelt)`, R`$\vec a(a_1;a_2)$ pozitív irányú $90^\circ$-os elforgatottja $\vec a'(-a_2;a_1)$, negatív irányúé $(a_2;-a_1)$.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Műveletek koordinátákkal",
      q: R`$\vec a(3;4)$, $\vec b(-2;1)$. Számítsd ki: $\vec a+\vec b$, $2\vec a-3\vec b$, $|\vec a|$.`,
      steps: [R`$\vec a+\vec b=(1;5)$.`, R`$2\vec a-3\vec b=(6+6;8-3)=(12;5)$.`, R`$|\vec a|=\sqrt{9+16}=5$.`],
      ans: R`$(1;5)$, $(12;5)$, $5$.` },
    { lvl: "emelt", title: "Hajlásszög",
      q: R`Mekkora szöget zár be $\vec a(3;4)$ és $\vec b(-2;1)$? Add meg $\vec a$ $+90^\circ$-os elforgatottját is!`,
      steps: [R`$\vec a\cdot\vec b=-6+4=-2$.`, R`$\cos\gamma=\frac{-2}{5\sqrt5}\approx-0{,}1789$, $\gamma\approx100{,}3^\circ$.`, R`Elforgatott: $(-4;3)$. Ellenőrzés: $(3;4)\cdot(-4;3)=0$ – merőleges ✓, hossza 5 ✓.`],
      ans: R`$\approx100{,}3^\circ$; $(-4;3)$.` },
    { extra: true, lvl: "emelt", title: "Vektorfelbontás",
      q: R`Bontsd fel a $\vec c(4;7)$ vektort az $\vec a(1;2)$ és $\vec b(2;1)$ irányú összetevőkre!`,
      steps: [R`$\vec c=\alpha\vec a+\beta\vec b$: $\alpha+2\beta=4$, $2\alpha+\beta=7$.`, R`$\alpha=\frac{10}3$, $\beta=\frac13$.`, R`Ellenőrzés: $\frac{10}3(1;2)+\frac13(2;1)=(4;7)$ ✓.`],
      ans: R`$\vec c=\frac{10}3\vec a+\frac13\vec b$.` }
  ],
  mistakes: [R`A skaláris szorzatot vektornak gondolod – szám!`, R`A $90^\circ$-os elforgatásnál nem cseréled fel a koordinátákat, vagy rossz helyre teszed az előjelet.`, R`$\vec{AB}$ koordinátáinál $A-B$-t számolsz $B-A$ helyett.`],
  check: R`<p>Merőlegességet skaláris szorzattal ellenőrizz (0 kell). Vektorfelbontásnál helyettesítsd vissza az együtthatókat.</p>`,
  practice: [
    { lvl: 1, q: R`$A(2;-1)$, $B(5;3)$. Add meg $\overrightarrow{AB}$ koordinátáit és hosszát!`, hints: [R`$B-A$.`], sol: R`$(3;4)$, hossza 5.` },
    { lvl: 2, q: R`Milyen $k$ esetén merőleges egymásra $\vec a(k;3)$ és $\vec b(4;-2)$? És mikor párhuzamos?`, hints: [R`Merőleges: skaláris szorzat 0. Párhuzamos: koordináták arányosak.`], sol: R`Merőleges: $4k-6=0$, $k=1{,}5$. Párhuzamos: $\frac k4=\frac3{-2}$, $k=-6$.` },
    { lvl: 3, q: R`Igazold vektorokkal, hogy a rombusz átlói merőlegesek egymásra!`, hints: [R`Az átlók: $\vec a+\vec b$ és $\vec a-\vec b$, ahol $|\vec a|=|\vec b|$.`],
      sol: R`Az oldalvektorok $\vec a$, $\vec b$, $|\vec a|=|\vec b|$. Az átlók $\vec a+\vec b$ és $\vec a-\vec b$. Skaláris szorzatuk $|\vec a|^2-|\vec b|^2=0$, tehát merőlegesek.` }
  ],
  summary: R`<ul><li>Műveletek koordinátánként.</li><li>Két vektor szögét a skaláris szorzat két alakjából számolod.</li><li>Merőleges ⇔ skaláris szorzat 0.</li><li>Nem párhuzamos $\vec a,\vec b$ szerint minden vektor egyértelműen felbontható.</li><li>A koordinátás skaláris szorzat képletét a koszinusztételből bizonyítod.</li></ul>`,
  cards: [[R`Skaláris szorzat definíciója`, R`$\vec a\cdot\vec b=|\vec a||\vec b|\cos\gamma$`], [R`Skaláris szorzat koordinátákból`, R`$a_1b_1+a_2b_2$`], [R`Vektor hossza`, R`$\sqrt{a_1^2+a_2^2}$`], [R`$+90^\circ$-os elforgatott`, R`$(a_1;a_2)\mapsto(-a_2;a_1)$`], [R`Vektorfelbontás tétele`, R`Nem párhuzamos $\vec a,\vec b$ esetén $\vec c=\alpha\vec a+\beta\vec b$ egyértelműen.`]],
  selfcheck: [[R`Mikor negatív a skaláris szorzat?`, R`Ha a vektorok szöge tompaszög.`], [R`Mennyi $\vec a\cdot\vec a$?`, R`$|\vec a|^2$.`]],
  links: [["koord-pont-egyenes","Normálvektor és irányvektor."],["sin-cos-tetel","A koszinusztétel a bizonyításban."],["egybevagosag","Eltolás vektorral."],["hasonlosag","Középpontos hasonlóság vektorral."]]
},

{
  id: "szogfuggvenyek", topic: "t4", title: "Szögfüggvények",
  blurb: "Hegyesszögek szögfüggvényei, tompaszögek, összefüggések, nevezetes szögek, általános definíció forgásszögekre, addíciós tételek.",
  reqs: ["4.5-K1","4.5-K2","4.5-K3","4.5-K4","4.5-K5","4.5-E1","4.5-E2"],
  goal: R`<p>Tudnod kell a hegyesszögek szögfüggvényeit derékszögű háromszöggel definiálni és alkalmazni, a tompaszögekét a kiegészítő szögből származtatni, ismerni az alapösszefüggéseket és a nevezetes szögek értékeit, és számológéppel szöget meghatározni. Emelt szinten: a szögfüggvények <strong>általános definíciója</strong> forgásszögekre, és az <strong>addíciós összefüggések</strong> alkalmazása függvénytáblázattal. A szóbelin a 12. tétel.</p>`,
  concepts: [
    ["Hegyesszögek", R`Derékszögű háromszögben: $\sin\alpha=\frac{\text{szemközti befogó}}{\text{átfogó}}$, $\cos\alpha=\frac{\text{szomszédos befogó}}{\text{átfogó}}$, $\mathrm{tg}\,\alpha=\frac{\text{szemközti}}{\text{szomszédos}}$, $\mathrm{ctg}\,\alpha=\frac{\text{szomszédos}}{\text{szemközti}}$.`],
    ["Összefüggések", R`Pótszögek: $\sin(90^\circ-\alpha)=\cos\alpha$. Kiegészítő szögek: $\sin(180^\circ-\alpha)=\sin\alpha$, $\cos(180^\circ-\alpha)=-\cos\alpha$. $\sin^2\alpha+\cos^2\alpha=1$, $\mathrm{tg}\,\alpha=\frac{\sin\alpha}{\cos\alpha}$.`],
    ["Nevezetes szögek", R`$\sin30^\circ=\frac12$, $\sin45^\circ=\frac{\sqrt2}2$, $\sin60^\circ=\frac{\sqrt3}2$; $\cos30^\circ=\frac{\sqrt3}2$, $\cos45^\circ=\frac{\sqrt2}2$, $\cos60^\circ=\frac12$; $\mathrm{tg}\,30^\circ=\frac{\sqrt3}3$, $\mathrm{tg}\,45^\circ=1$, $\mathrm{tg}\,60^\circ=\sqrt3$.`],
    ["Általános definíció (emelt)", R`Forgassuk el az $\vec i$ egységvektort az origó körül $\alpha$ szöggel. A kapott egységvektor első koordinátája $\cos\alpha$, második $\sin\alpha$. $\mathrm{tg}\,\alpha=\frac{\sin\alpha}{\cos\alpha}$ ($\cos\alpha\ne0$).`],
    ["Előjelek negyedenként", R`I.: minden pozitív. II.: csak $\sin$. III.: csak $\mathrm{tg}$. IV.: csak $\cos$.`],
    ["Addíciós tételek (emelt)", R`$\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta$; $\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta$; $\mathrm{tg}(\alpha+\beta)=\frac{\mathrm{tg}\,\alpha+\mathrm{tg}\,\beta}{1-\mathrm{tg}\,\alpha\,\mathrm{tg}\,\beta}$. Kétszeres szögek: $\sin2\alpha=2\sin\alpha\cos\alpha$, $\cos2\alpha=\cos^2\alpha-\sin^2\alpha$, $\mathrm{tg}\,2\alpha=\frac{2\,\mathrm{tg}\,\alpha}{1-\mathrm{tg}^2\alpha}$.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Derékszögű háromszög",
      q: R`Egy 5 m hosszú létra a fal tövétől 1,5 m-re áll. Mekkora szöget zár be a talajjal, és milyen magasan éri a falat?`,
      steps: [R`$\cos\alpha=\frac{1{,}5}5=0{,}3$, $\alpha\approx72{,}54^\circ$.`, R`Magasság: $\sqrt{25-2{,}25}\approx4{,}77$ m.`],
      ans: R`$\approx72{,}5^\circ$, $\approx4{,}77$ m.` },
    { lvl: "emelt", title: "Forgásszögek",
      q: R`Számítsd ki: $\sin210^\circ$, $\cos300^\circ$, $\mathrm{tg}\,135^\circ$, $\sin(-60^\circ)$.`,
      steps: [R`$210^\circ$: III. negyed, redukált $30^\circ$, $\sin<0$: $-\frac12$.`, R`$300^\circ$: IV. negyed, redukált $60^\circ$, $\cos>0$: $\frac12$.`, R`$135^\circ$: II. negyed, redukált $45^\circ$, $\mathrm{tg}<0$: $-1$.`, R`$-60^\circ$: IV. negyed: $-\frac{\sqrt3}2$.`],
      ans: R`$-\frac12$, $\frac12$, $-1$, $-\frac{\sqrt3}2$.` },
    { extra: true, lvl: "emelt", title: "Addíciós tétel",
      q: R`Számítsd ki pontosan $\sin75^\circ$ értékét. Ha $\alpha$ hegyesszög és $\sin\alpha=\frac35$, mennyi $\sin2\alpha$ és $\cos2\alpha$?`,
      steps: [R`$\sin75^\circ=\sin(45^\circ+30^\circ)=\frac{\sqrt2}2\cdot\frac{\sqrt3}2+\frac{\sqrt2}2\cdot\frac12=\frac{\sqrt6+\sqrt2}4\approx0{,}9659$.`, R`$\cos\alpha=\sqrt{1-\frac9{25}}=\frac45$ (hegyesszög, pozitív).`, R`$\sin2\alpha=2\cdot\frac35\cdot\frac45=\frac{24}{25}$; $\cos2\alpha=\frac{16}{25}-\frac9{25}=\frac7{25}$.`],
      ans: R`$\frac{\sqrt6+\sqrt2}4$; $\frac{24}{25}$ és $\frac7{25}$.` }
  ],
  mistakes: [R`A számológép fok/radián üzemmódját nem ellenőrzöd.`, R`$\sin^2\alpha+\cos^2\alpha=1$-ből a gyökvonásnál nem gondolod végig az előjelet (negyed!).`, R`$\sin(\alpha+\beta)=\sin\alpha+\sin\beta$ – hibás.`, R`Tompaszög esetén a koszinuszt pozitívnak veszed.`],
  check: R`<p>Ellenőrizd: $\sin^2\alpha+\cos^2\alpha=1$ teljesül-e a kapott értékekre. Számológéppel is kiszámolhatod a pontos alakot.</p>`,
  practice: [
    { lvl: 1, q: R`Egy derékszögű háromszög átfogója 12 cm, egyik szöge $35^\circ$. Mekkorák a befogók?`, hints: [R`$a=c\sin35^\circ$.`], sol: R`$12\sin35^\circ\approx6{,}88$ cm, $12\cos35^\circ\approx9{,}83$ cm.` },
    { lvl: 2, q: R`Ha $\cos\alpha=-\frac5{13}$ és $\alpha$ tompaszög, mennyi $\sin\alpha$ és $\mathrm{tg}\,\alpha$?`, hints: [R`Tompaszögnél $\sin>0$.`], sol: R`$\sin\alpha=\frac{12}{13}$, $\mathrm{tg}\,\alpha=-\frac{12}5$.` },
    { lvl: 3, q: R`Igazold: $\dfrac{\sin2\alpha}{1+\cos2\alpha}=\mathrm{tg}\,\alpha$ (ahol mindkét oldal értelmezett).`, hints: [R`$1+\cos2\alpha=2\cos^2\alpha$.`], sol: R`$\frac{2\sin\alpha\cos\alpha}{2\cos^2\alpha}=\frac{\sin\alpha}{\cos\alpha}=\mathrm{tg}\,\alpha$.` }
  ],
  summary: R`<ul><li>Hegyesszögre: arányok a derékszögű háromszögben.</li><li>Általános definíció: az elforgatott egységvektor koordinátái.</li><li>Kiegészítő szögnél a szinusz marad, a koszinusz előjelet vált.</li><li>Addíciós tételek a függvénytáblázatban.</li></ul>`,
  cards: [[R`Trigonometrikus Pitagorasz`, R`$\sin^2\alpha+\cos^2\alpha=1$`], [R`$\sin(180^\circ-\alpha)$, $\cos(180^\circ-\alpha)$`, R`$\sin\alpha$; $-\cos\alpha$`], [R`$\sin(\alpha+\beta)$`, R`$\sin\alpha\cos\beta+\cos\alpha\sin\beta$`], [R`$\cos(\alpha+\beta)$`, R`$\cos\alpha\cos\beta-\sin\alpha\sin\beta$`], [R`Általános definíció`, R`Az $\alpha$-val elforgatott egységvektor: $(\cos\alpha;\sin\alpha)$.`]],
  selfcheck: [[R`Melyik negyedben negatív a szinusz és pozitív a koszinusz?`, R`IV.`], [R`Mennyi $\cos90^\circ$ és $\mathrm{tg}\,90^\circ$?`, R`$0$; a tangens nem értelmezett.`]],
  links: [["sin-cos-tetel","Általános háromszögek."],["trig-egyenletek","Trigonometrikus egyenletek."],["alapfuggvenyek","A trigonometrikus függvények."],["kor-geometria","Radián, egységkör."]]
},

{
  id: "sin-cos-tetel", topic: "t4", title: "Szinusz- és koszinusztétel",
  blurb: "Általános háromszögek számítása, a két tétel bizonyítása, a szinusztétel kétértelmű esete.",
  reqs: ["4.5-K6","4.5-K7","4.5-E3"],
  goal: R`<p>Tudnod kell a <strong>szinusz- és a koszinusztételt</strong> alkalmazni és a <strong>szinusztételt bizonyítani</strong>. Emelt szinten a <strong>koszinusztétel bizonyítása</strong> is követelmény. A szóbelin a 14. tétel része.</p>`,
  concepts: [
    ["Szinusztétel", R`$\dfrac a{\sin\alpha}=\dfrac b{\sin\beta}=\dfrac c{\sin\gamma}\ (=2R)$, ahol $R$ a körülírt kör sugara. Akkor használd, ha egy oldal és a szemközti szög ismert.`],
    ["Koszinusztétel", R`$c^2=a^2+b^2-2ab\cos\gamma$. Akkor használd, ha két oldal és a közbezárt szög, vagy mindhárom oldal ismert. $\gamma=90^\circ$ esetén a Pitagorasz-tétel.`],
    ["Kétértelmű eset", R`Ha két oldal és a kisebbikkel szemközti szög adott, a szinusztétel két szöget adhat ($\alpha$ és $180^\circ-\alpha$). Mindkettő jó, ha a szögösszeg $180^\circ$ alatt marad.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Koszinusztétel",
      q: R`Egy háromszögben $a=8$, $b=5$, $\gamma=60^\circ$. Számítsd ki a többi adatot!`,
      steps: [R`$c^2=64+25-2\cdot8\cdot5\cdot\frac12=49$, $c=7$.`, R`$\cos\alpha=\frac{b^2+c^2-a^2}{2bc}=\frac{25+49-64}{70}=\frac17$, $\alpha\approx81{,}79^\circ$.`, R`$\beta=180^\circ-60^\circ-81{,}79^\circ\approx38{,}21^\circ$.`],
      ans: R`$c=7$, $\alpha\approx81{,}8^\circ$, $\beta\approx38{,}2^\circ$.` },
    { lvl: "emelt", title: "Kétértelmű eset",
      q: R`$a=10$, $b=7$, $\beta=40^\circ$. Hány háromszög van? Add meg a hiányzó szögeket!`,
      steps: [R`$\sin\alpha=\frac{10\sin40^\circ}7\approx0{,}9183$.`, R`$\alpha_1\approx66{,}67^\circ$ vagy $\alpha_2\approx113{,}33^\circ$.`, R`Mindkettőnél $\alpha+\beta<180^\circ$: két háromszög van. $\gamma_1\approx73{,}33^\circ$, $\gamma_2\approx26{,}67^\circ$.`],
      ans: R`Két megoldás.` }
  ],
  mistakes: [R`Szinusztétellel számolt szögnél elfelejted a $180^\circ-\alpha$ lehetőséget.`, R`Koszinusztételnél a $-2ab\cos\gamma$ előjelét elrontod tompaszögnél.`, R`Számológépet radián módban használod.`],
  check: R`<p>A szögek összege $180^\circ$; a nagyobb oldallal szemben nagyobb szög legyen.</p>`,
  practice: [
    { lvl: 1, q: R`Egy háromszög oldalai 5, 7, 8. Mekkora a legnagyobb szöge?`, hints: [R`A legnagyobb oldallal (8) szemben.`], sol: R`$\cos\gamma=\frac{25+49-64}{70}=\frac17$, $\gamma\approx81{,}79^\circ$.` },
    { lvl: 2, q: R`Egy paralelogramma oldalai 6 és 10 cm, egyik szöge $120^\circ$. Mekkorák az átlói?`, hints: [R`A két átlóhoz $60^\circ$ és $120^\circ$ tartozik.`], sol: R`$e^2=36+100-120\cos120^\circ=196$, $e=14$; $f^2=136-120\cos60^\circ=76$, $f\approx8{,}72$ cm.` },
    { lvl: 3, q: R`Egy torony tetejét két, a toronnyal egy egyenesbe eső, egymástól 50 m-re lévő pontból $32^\circ$ és $45^\circ$ emelkedési szögben látjuk. Milyen magas a torony?`,
      hints: [R`A távolabbi pontnál $32^\circ$; a két pont és a toronycsúcs háromszögében a csúcsnál lévő szög $45^\circ-32^\circ=13^\circ$.`, R`Szinusztétel a közelebbi pont és a csúcs távolságára.`],
      sol: R`Legyen $P$ (távolabbi), $Q$ (közelebbi), $T$ a csúcs. $PQT$-ben $P$-nél $32^\circ$, $Q$-nál $135^\circ$, $T$-nél $13^\circ$. $QT=\frac{50\sin32^\circ}{\sin13^\circ}\approx117{,}8$ m. Magasság: $QT\sin45^\circ\approx83{,}3$ m.` }
  ],
  summary: R`<ul><li>Szinusztétel: oldal–szemközti szög párok aránya állandó ($2R$).</li><li>Koszinusztétel: két oldalból és a közbezárt szögből a harmadik oldal, három oldalból bármelyik szög.</li><li>Szinusztételnél figyelj a kétértelmű esetre.</li></ul>`,
  cards: [[R`Szinusztétel`, R`$\frac a{\sin\alpha}=\frac b{\sin\beta}=\frac c{\sin\gamma}=2R$`], [R`Koszinusztétel`, R`$c^2=a^2+b^2-2ab\cos\gamma$`], [R`Szög koszinusztétellel`, R`$\cos\gamma=\frac{a^2+b^2-c^2}{2ab}$`]],
  selfcheck: [[R`Miért biztonságosabb szöget koszinusztétellel számolni?`, R`Mert $0^\circ$ és $180^\circ$ között a koszinusz egyértelműen meghatározza a szöget, a szinusz nem.`]],
  links: [["szogfuggvenyek","A szögfüggvények."],["haromszogek","Háromszög-összefüggések, Pitagorasz."],["vektorok","A koszinusztétel vektoros bizonyítása."],["terulet",R`$t=\frac{ab\sin\gamma}2$.`]]
},

{
  id: "koord-pont-egyenes", topic: "t4", title: "Pont és egyenes a koordinátasíkon",
  blurb: "Szakasz hossza, felező- és harmadolópont, súlypont, az egyenes egyenletei, metszéspont, párhuzamosság, merőlegesség, hajlásszög.",
  reqs: ["4.6.1-K1","4.6.1-K2","4.6.1-K3","4.6.1-E1","4.6.1-E2","4.6.2-K1","4.6.2-K2","4.6.2-K3","4.6.2-K4","4.6.2-E1","4.6.2-E2","4.6.2-E3"],
  goal: R`<p>Tudnod kell kiszámítani az $\overrightarrow{AB}$ vektor koordinátáit és hosszát, két pont távolságát, a felezőpontot; felírni az egyenes egyenletét $y=mx+b$ és $x=c$ alakban, metszéspontot számolni, ismerni a párhuzamosság és merőlegesség feltételét meredekséggel, és koordinátageometriai eszközökkel feladatokat megoldani. Emelt szinten: a felező- és <strong>harmadolópont</strong> képletének igazolása, a <strong>súlypont</strong> koordinátái, az egyenes egyenletének <strong>többféle alakja és levezetése</strong>, a párhuzamosság és merőlegesség általános feltétele, és egyenesek <strong>hajlásszöge</strong>. A szóbelin a 19. tétel.</p>`,
  concepts: [
    ["Távolság, felezőpont", R`$d(A;B)=\sqrt{(b_1-a_1)^2+(b_2-a_2)^2}$. Felezőpont: $F\left(\frac{a_1+b_1}2;\frac{a_2+b_2}2\right)$.`],
    ["Harmadolópont, súlypont (emelt)", R`Az $A$-hoz közelebbi harmadolópont: $\frac{2\vec a+\vec b}3$. Súlypont: $S\left(\frac{a_1+b_1+c_1}3;\frac{a_2+b_2+c_2}3\right)$. Igazolás: helyvektorokkal, $\vec f=\vec a+\frac12(\vec b-\vec a)$, $\vec h=\vec a+\frac13(\vec b-\vec a)$; a súlypont a súlyvonalat $2:1$ arányban osztja.`],
    ["Iránytényezős alak", R`$y=mx+b$, $m=\mathrm{tg}\,\alpha$ a meredekség ($\alpha$ az irányszög), $b$ a tengelymetszet. Két pontból: $m=\frac{y_2-y_1}{x_2-x_1}$. Függőleges egyenes: $x=c$.`],
    ["Normálvektoros alak (emelt)", R`$\vec n(A;B)$ normálvektorú, $P_0(x_0;y_0)$-on átmenő egyenes: $Ax+By=Ax_0+By_0$. Levezetés: $P(x;y)$ pontosan akkor van az egyenesen, ha $\overrightarrow{P_0P}\perp\vec n$, azaz $\vec n\cdot\overrightarrow{P_0P}=0$.`],
    ["Irányvektoros alak (emelt)", R`$\vec v(v_1;v_2)$ irányvektor esetén a normálvektor $(v_2;-v_1)$, így $v_2x-v_1y=v_2x_0-v_1y_0$.`],
    ["Párhuzamosság, merőlegesség", R`Meredekséggel: párhuzamos ⇔ $m_1=m_2$; merőleges ⇔ $m_1m_2=-1$. Normálvektorral (emelt): párhuzamos ⇔ a normálvektorok párhuzamosak; merőleges ⇔ skaláris szorzatuk 0.`],
    ["Hajlásszög (emelt)", R`Normálvektorok (vagy irányvektorok) szögéből: $\cos\varphi=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1||\vec n_2|}$, vagy meredekséggel: $\mathrm{tg}\,\varphi=\left|\frac{m_2-m_1}{1+m_1m_2}\right|$.`]
  ],
  method: R`<p><strong>Tipikus koordinátageometriai feladat (pl. háromszög nevezetes vonalai):</strong></p><ol>
<li>Rajzolj ábrát a pontokkal.</li>
<li>Oldalfelező merőleges: a felezőpont és az oldalvektor mint normálvektor.</li>
<li>Magasságvonal: a csúcs és a szemközti oldal vektora mint normálvektor.</li>
<li>Súlyvonal: a csúcs és a szemközti oldal felezőpontja.</li>
<li>Metszéspont: egyenletrendszer.</li>
<li>Ellenőrzés: a kapott pont mindkét egyenletet kielégíti; a rajzon is ott van-e.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Szakasz, egyenes",
      q: R`$A(1;2)$, $B(7;-6)$. Add meg $AB$ hosszát, felezőpontját és az $AB$ egyenes egyenletét!`,
      steps: [R`$\overrightarrow{AB}=(6;-8)$, $|AB|=10$.`, R`$F(4;-2)$.`, R`$m=\frac{-8}6=-\frac43$; $y-2=-\frac43(x-1)$, azaz $4x+3y=10$.`, R`Ellenőrzés $B$-vel: $28-18=10$ ✓.`],
      ans: R`$10$; $F(4;-2)$; $4x+3y=10$.` },
    { lvl: "emelt", title: "Felezőmerőleges, harmadolópont, súlypont",
      q: R`$A(1;2)$, $B(7;-6)$, $C(4;7)$. Írd fel $AB$ felezőmerőlegesét, add meg az $A$-hoz közelebbi harmadolópontot és a háromszög súlypontját!`,
      steps: [R`Normálvektor $\overrightarrow{AB}=(6;-8)\parallel(3;-4)$, pont $F(4;-2)$: $3x-4y=12+8=20$.`, R`Harmadolópont: $\frac{2A+B}3=\left(\frac{9}3;\frac{-2}3\right)=\left(3;-\frac23\right)$.`, R`Súlypont: $\left(\frac{12}3;\frac33\right)=(4;1)$.`],
      ans: R`$3x-4y=20$; $\left(3;-\frac23\right)$; $S(4;1)$.` },
    { extra: true, lvl: "emelt", title: "Hajlásszög",
      q: R`Mekkora szöget zár be az $y=2x+1$ és az $y=-x+3$ egyenes? Hol metszik egymást?`,
      steps: [R`$\mathrm{tg}\,\varphi=\left|\frac{-1-2}{1+2\cdot(-1)}\right|=3$, $\varphi\approx71{,}57^\circ$.`, R`Metszéspont: $2x+1=-x+3$, $x=\frac23$, $y=\frac73$.`],
      ans: R`$\approx71{,}57^\circ$; $\left(\frac23;\frac73\right)$.` }
  ],
  mistakes: [R`A meredekség számításánál a különbségeket nem azonos sorrendben veszed.`, R`Merőlegességnél $m_2=-m_1$-et írsz $-\frac1{m_1}$ helyett.`, R`Függőleges egyenesnek meredekséget számolsz.`, R`A normálvektort irányvektorként használod.`],
  check: R`<p>Helyettesítsd be a pontokat az egyenletbe. Merőlegességnél ellenőrizd: $m_1m_2=-1$, vagy a normálvektorok skaláris szorzata 0.</p>`,
  practice: [
    { lvl: 1, q: R`Írd fel a $P(2;1)$ ponton átmenő, az $y=3x-1$ egyenessel párhuzamos és arra merőleges egyenes egyenletét!`, hints: [R`Párhuzamos: $m=3$; merőleges: $m=-\frac13$.`], sol: R`Párhuzamos: $y-1=3(x-2)$, $y=3x-5$. Merőleges: $y-1=-\frac13(x-2)$, $y=-\frac13x+\frac53$.` },
    { lvl: 2, q: R`Írd fel a $P(-1;4)$ ponton átmenő, az $A(2;1)$ és $B(6;3)$ pontokon átmenő egyenesre merőleges egyenes egyenletét! Hol metszi a két egyenes egymást, és milyen messze van $P$ az $AB$ egyenestől?`, hints: [R`$\overrightarrow{AB}=(4;2)\parallel(2;1)$: ez a keresett egyenes normálvektora.`, R`Az $AB$ egyenes normálvektora $(1;-2)$.`], sol: R`Keresett egyenes: $2x+y=2\cdot(-1)+4=2$. Az $AB$ egyenes: $x-2y=2-2=0$. Metszéspont: $x=2y$-t behelyettesítve $5y=2$, $y=0{,}4$, $x=0{,}8$: $M(0{,}8;0{,}4)$. A távolság $PM=\sqrt{1{,}8^2+3{,}6^2}=\sqrt{16{,}2}\approx4{,}02$ (képlettel: $\frac{|-1-8|}{\sqrt5}=\frac9{\sqrt5}\approx4{,}02$ ✓).` },
    { lvl: 2, q: R`Számítsd ki az $A(0;0)$, $B(6;0)$, $C(2;4)$ háromszög magasságpontját!`, hints: [R`$C$-ből induló magasság: $x=2$ (mert $AB$ vízszintes).`, R`$A$-ból induló magasság normálvektora $\overrightarrow{BC}=(-4;4)$.`],
      sol: R`$m_c$: $x=2$. $m_a$: normálvektor $(-4;4)\parallel(-1;1)$, $A$-n át: $-x+y=0$, $y=x$. Metszéspont: $M(2;2)$. Ellenőrzés $m_b$-vel: normálvektor $\overrightarrow{AC}=(2;4)\parallel(1;2)$, $B$-n át: $x+2y=6$; $M$: $2+4=6$ ✓.` },
    { lvl: 3, q: R`Mekkora a $P(5;5)$ pont távolsága a $3x+4y=10$ egyenestől? Vezesd le koordinátageometriai eszközökkel!`,
      hints: [R`Írd fel a $P$-n átmenő, az egyenesre merőleges egyenest (irányvektora a normálvektor).`, R`Keresd meg a talppontot, majd a távolságot.`],
      sol: R`Merőleges egyenes: irányvektor $(3;4)$, normálvektor $(4;-3)$: $4x-3y=5$. Metszéspont: $3x+4y=10$ és $4x-3y=5$: $x=2$, $y=1$. Távolság: $\sqrt{9+16}=5$. (Képlettel: $\frac{|15+20-10|}{5}=5$ ✓.)` }
  ],
  summary: R`<ul><li>Távolság Pitagorasszal, felezőpont átlaggal, súlypont három pont átlagával.</li><li>Egyenest egy pontból és egy irány- vagy normálvektorból írsz fel.</li><li>Párhuzamosságot és merőlegességet a meredekségekből vagy a normálvektorokból döntöd el.</li><li>Hajlásszög irány- vagy normálvektorok szögéből.</li></ul>`,
  cards: [[R`Két pont távolsága`, R`$\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$`], [R`Súlypont koordinátái`, R`$\left(\frac{x_1+x_2+x_3}3;\frac{y_1+y_2+y_3}3\right)$`], [R`Normálvektoros egyenlet`, R`$Ax+By=Ax_0+By_0$`], [R`Merőlegesség meredekséggel`, R`$m_1\cdot m_2=-1$`], [R`Harmadolópont ($A$-hoz közelebb)`, R`$\frac{2A+B}3$`]],
  selfcheck: [[R`Mi a meredeksége a $2x-5y=7$ egyenesnek?`, R`$y=\frac25x-\frac75$, tehát $\frac25$.`]],
  links: [["vektorok","Vektorok, skaláris szorzat."],["linearis","Metszéspont egyenletrendszerrel."],["koord-kor-parabola","Kör és egyenes."],["haromszogek","Nevezetes vonalak és pontok."]]
},

{
  id: "koord-kor-parabola", topic: "t4", title: "Kör és parabola a koordinátasíkon",
  blurb: "A kör egyenlete és levezetése, kétismeretlenes másodfokú egyenletből középpont és sugár, kör és egyenes, érintő, két kör helyzete, a parabola $x^2=2py$ egyenlete és alkalmazásai.",
  reqs: ["4.6.3-K1","4.6.3-E1","4.6.3-E2","4.6.3-E3","4.6.3-E4","4.6.3-E5","4.6.3-E6","4.6.4-E1","4.6.4-E2"],
  goal: R`<p>Tudnod kell felírni adott középpontú és sugarú <strong>kör egyenletét</strong>. Emelt szinten: a kör egyenletének <strong>levezetése</strong>, a kör és a kétismeretlenes másodfokú egyenlet kapcsolata, <strong>középpont és sugár</strong> kiolvasása, kör és egyenes <strong>metszéspontja</strong>, az <strong>érintő</strong> egyenlete, két kör <strong>kölcsönös helyzete</strong>; a parabola $x^2=2py$ egyenletének <strong>levezetése</strong> és feladatok $y$ tengellyel párhuzamos tengelyű parabolákkal. A szóbelin a 20. tétel.</p>`,
  concepts: [
    ["A kör egyenlete", R`$C(u;v)$ középpontú, $r$ sugarú kör: $(x-u)^2+(y-v)^2=r^2$. Levezetés: $P(x;y)$ a körön van $\iff$ $CP=r$ $\iff$ $\sqrt{(x-u)^2+(y-v)^2}=r$, és négyzetre emelés (mindkét oldal nemnegatív, ekvivalens).`],
    ["Kör és másodfokú egyenlet (emelt)", R`$x^2+y^2+Ax+By+C=0$ teljes négyzetté alakítva: $\left(x+\frac A2\right)^2+\left(y+\frac B2\right)^2=\frac{A^2+B^2}4-C$. Kör, ha a jobb oldal pozitív; pont, ha 0; üres halmaz, ha negatív. (Ha $x^2$ és $y^2$ együtthatója különböző, vagy van $xy$-os tag, nem kör.)`],
    ["Kör és egyenes (emelt)", R`Behelyettesítés → másodfokú egyenlet. $D>0$: két metszéspont (szelő), $D=0$: érintő, $D<0$: nincs közös pont.`],
    ["Érintő (emelt)", R`A kör $P_0$ pontjában húzott érintő normálvektora $\overrightarrow{CP_0}$: $\overrightarrow{CP_0}\cdot\overrightarrow{P_0P}=0$.`],
    ["Két kör (emelt)", R`$d$ a középpontok távolsága: $d>r_1+r_2$: kívül, nincs közös pont; $d=r_1+r_2$: kívülről érintik; $|r_1-r_2|<d<r_1+r_2$: két metszéspont; $d=|r_1-r_2|$: belülről érintik; $d<|r_1-r_2|$: egyik a másikban. Metszéspontok: a két egyenletet kivonva elsőfokú egyenletet (a közös húr egyenesét) kapunk.`],
    ["Parabola (emelt)", R`Fókusz $F\left(0;\frac p2\right)$, vezéregyenes $y=-\frac p2$: $\sqrt{x^2+\left(y-\frac p2\right)^2}=y+\frac p2$, négyzetre emelve $x^2=2py$. Eltolt alak: $y=\frac1{2p}(x-u)^2+v$, tengely $x=u$, csúcs $(u;v)$, fókusz $\left(u;v+\frac p2\right)$.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Kör egyenlete",
      q: R`Írd fel a $C(3;-2)$ középpontú, $A(6;2)$ ponton átmenő kör egyenletét!`,
      steps: [R`$r=CA=\sqrt{9+16}=5$.`, R`$(x-3)^2+(y+2)^2=25$.`],
      ans: R`$(x-3)^2+(y+2)^2=25$` },
    { lvl: "emelt", title: "Középpont, sugár, metszéspontok, érintő",
      q: R`Határozd meg az $x^2+y^2-6x+4y-12=0$ kör középpontját és sugarát, metszéspontjait az $y=x$ egyenessel, és a $P(6;2)$ pontbeli érintőjét!`,
      steps: [R`$(x-3)^2-9+(y+2)^2-4-12=0$: $(x-3)^2+(y+2)^2=25$. $C(3;-2)$, $r=5$.`, R`$y=x$: $(x-3)^2+(x+2)^2=25$, $2x^2-2x-12=0$, $x^2-x-6=0$, $x=3$ vagy $x=-2$. Pontok: $(3;3)$, $(-2;-2)$.`, R`$P(6;2)$ a körön van ($9+16=25$). Normálvektor $\overrightarrow{CP}=(3;4)$: $3x+4y=18+8=26$.`],
      ans: R`$C(3;-2)$, $r=5$; $(3;3)$ és $(-2;-2)$; érintő: $3x+4y=26$.` },
    { extra: true, lvl: "emelt", title: "Két kör",
      q: R`Hol metszi egymást az $x^2+y^2=25$ és az $(x-6)^2+y^2=25$ kör?`,
      steps: [R`$d=6<10=r_1+r_2$, és $d>0=|r_1-r_2|$: két metszéspont.`, R`Kivonva: $x^2-(x-6)^2=0$, $12x-36=0$, $x=3$.`, R`$9+y^2=25$, $y=\pm4$.`],
      ans: R`$(3;4)$ és $(3;-4)$.` },
    { extra: true, lvl: "emelt", title: "Parabola",
      q: R`Add meg az $x^2=8y$ parabola fókuszát és vezéregyenesét, majd a metszéspontjait az $y=x+6$ egyenessel!`,
      steps: [R`$2p=8$, $p=4$: $F(0;2)$, vezéregyenes $y=-2$.`, R`$x^2=8x+48$, $x^2-8x-48=0$, $x=12$ vagy $x=-4$.`, R`Pontok: $(12;18)$, $(-4;2)$. Ellenőrzés: $144=8\cdot18$ ✓, $16=8\cdot2$ ✓.`],
      ans: R`$F(0;2)$, $y=-2$; $(12;18)$ és $(-4;2)$.` }
  ],
  mistakes: [R`$(x+2)^2$-ből a középpont $x$-koordinátáját $+2$-nek olvasod (helyesen $-2$).`, R`Teljes négyzetté alakításnál nem vonod le a hozzáadott négyzeteket.`, R`Az érintőt nem a középpontból a pontba mutató vektorral (normálvektor) írod fel.`, R`A parabola paraméterét ($p$) összekevered a $2p$-vel.`],
  check: R`<p>A kapott pontokat helyettesítsd be a kör és az egyenes egyenletébe is. Érintőnél ellenőrizd, hogy a középpont távolsága az egyenestől épp $r$.</p>`,
  practice: [
    { lvl: 1, q: R`Mi a középpontja és sugara: $(x+1)^2+(y-4)^2=7$?`, hints: [R`Figyelj az előjelekre.`], sol: R`$C(-1;4)$, $r=\sqrt7$.` },
    { lvl: 2, q: R`Kör-e az $x^2+y^2+4x-2y+10=0$ egyenletű ponthalmaz?`, hints: [R`Alakítsd teljes négyzetté.`], sol: R`$(x+2)^2+(y-1)^2=4+1-10=-5<0$. Nem kör, a ponthalmaz üres.` },
    { lvl: 3, q: R`Milyen $b$ esetén érinti az $y=x+b$ egyenes az $x^2+y^2=8$ kört? Add meg az érintési pontokat!`, hints: [R`Behelyettesítés után $D=0$.`],
      sol: R`$x^2+(x+b)^2=8$, $2x^2+2bx+b^2-8=0$. $D=4b^2-8(b^2-8)=64-4b^2=0$, $b=\pm4$. $b=4$: $x=-2$, $y=2$; $b=-4$: $x=2$, $y=-2$.` }
  ],
  summary: R`<ul><li>A kör egyenlete a középponttól mért távolság képletének négyzetre emelt alakja.</li><li>Másodfokú kétismeretlenes egyenletből teljes négyzettel.</li><li>Kör–egyenes: behelyettesítés, diszkrimináns.</li><li>Érintő: normálvektor a sugárvektor.</li><li>Parabolánál a fókuszt és a vezéregyenest a $p$ paraméterből olvasod le.</li></ul>`,
  cards: [[R`Kör egyenlete`, R`$(x-u)^2+(y-v)^2=r^2$`], [R`Érintő a kör $P_0$ pontjában`, R`$\overrightarrow{CP_0}$ normálvektorú egyenes $P_0$-on át.`], [R`Parabola $x^2=2py$ fókusza és vezéregyenese`, R`$F(0;\frac p2)$, $y=-\frac p2$`], [R`Két kör kívülről érinti egymást`, R`$d=r_1+r_2$`]],
  selfcheck: [[R`Hány közös pontja lehet egy körnek és egy egyenesnek?`, R`0, 1 vagy 2.`]],
  links: [["koord-pont-egyenes","Egyenesek egyenlete."],["ponthalmazok","Kör és parabola mint ponthalmaz."],["masodfoku","A metszéspontok másodfokú egyenletből."],["kor-geometria","A kör elemi geometriája."]]
},

{
  id: "terulet", topic: "t4", title: "Kerület, terület",
  blurb: "Háromszög területképletei (bizonyítással, Hérón-képlet, $t=sr$), négyszögek, szabályos sokszögek, kör, körcikk, körszelet, körgyűrű.",
  reqs: ["4.7-K1","4.7-K2","4.7-K3","4.7-E1","4.7-E2"],
  goal: R`<p>Ismerned kell a kerület és terület szemléletes fogalmát, a háromszög területét különböző adatokból, a nevezetes négyszögek, szabályos sokszögek, kör, körcikk, körszelet, körgyűrű kerületét és területét. Emelt szinten: a háromszög területképleteinek <strong>bizonyítása</strong>, a $t=sr$ (bizonyítással) és a <strong>Hérón-képlet</strong>, valamint a négyszögek és szabályos sokszögek területképleteinek bizonyítása. A szóbelin a 22. tétel része.</p>`,
  concepts: [
    ["Háromszög", R`$t=\frac{a\cdot m_a}2=\frac{ab\sin\gamma}2=s\cdot r=\sqrt{s(s-a)(s-b)(s-c)}$, ahol $s=\frac{a+b+c}2$ a félkerület, $r$ a beírt kör sugara.`],
    ["Négyszögek", R`Téglalap $ab$; paralelogramma $a\cdot m_a=ab\sin\alpha$; trapéz $\frac{a+c}2m$; deltoid, rombusz $\frac{ef}2$ (átlók szorzatának fele).`],
    ["Szabályos $n$-szög", R`$n$ egybevágó egyenlő szárú háromszögre bontható: $t=n\cdot\frac{a\cdot\varrho}2$ ($\varrho$ a beírt kör sugara), vagy $t=n\cdot\frac{R^2\sin\frac{360^\circ}n}2$.`],
    ["Kör és részei", R`Kerület $2r\pi$, terület $r^2\pi$. Körcikk: $\frac{r^2\pi\alpha}{360^\circ}$. Körszelet: körcikk − háromszög $=\frac{r^2\pi\alpha}{360^\circ}-\frac{r^2\sin\alpha}2$. Körgyűrű: $(R^2-r^2)\pi$.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Hérón-képlet",
      q: R`Egy háromszög oldalai 13, 14, 15 cm. Mekkora a területe és a beírt kör sugara?`,
      steps: [R`$s=21$.`, R`$t=\sqrt{21\cdot8\cdot7\cdot6}=\sqrt{7056}=84$.`, R`$r=\frac ts=4$.`],
      ans: R`$84\ \text{cm}^2$, $r=4$ cm.` },
    { extra: true, lvl: "alap", title: "Szabályos hatszög",
      q: R`Mekkora a 4 cm oldalú szabályos hatszög területe?`,
      steps: [R`6 szabályos háromszögre bomlik: $6\cdot\frac{\sqrt3}4\cdot16=24\sqrt3\approx41{,}57$.`],
      ans: R`$24\sqrt3\approx41{,}57\ \text{cm}^2$.` },
    { lvl: "emelt", title: "Körszelet",
      q: R`Mekkora a 6 cm sugarú kör $60^\circ$-os középponti szögéhez tartozó körszelet területe?`,
      steps: [R`Körcikk: $36\pi\cdot\frac16=6\pi\approx18{,}85$.`, R`Háromszög: $\frac{36\sin60^\circ}2=9\sqrt3\approx15{,}59$.`, R`Körszelet: $6\pi-9\sqrt3\approx3{,}26$.`],
      ans: R`$\approx3{,}26\ \text{cm}^2$.` }
  ],
  mistakes: [R`A Hérón-képletben a kerületet használod a félkerület helyett.`, R`Körszeletnél a háromszöget hozzáadod a körcikkhez (kisebbik szeletnél kivonni kell).`, R`Rombusz területét $a^2$-nek veszed (csak négyzetnél igaz).`],
  check: R`<p>Ha lehet, számold ki a területet két különböző képlettel (pl. Hérón és $\frac{ab\sin\gamma}2$). A becslés is segít: a körszelet területe kisebb a körcikkénél.</p>`,
  practice: [
    { lvl: 1, q: R`Egy rombusz átlói 10 és 24 cm. Mekkora a területe és az oldala?`, hints: [R`Az átlók merőlegesen felezik egymást.`], sol: R`$t=\frac{240}2=120\ \text{cm}^2$; $a=\sqrt{25+144}=13$ cm.` },
    { lvl: 2, q: R`Egy háromszög két oldala 8 és 11 cm, közbezárt szögük $130^\circ$. Mekkora a területe?`, hints: [R`$t=\frac{ab\sin\gamma}2$.`], sol: R`$\frac{88\sin130^\circ}2\approx33{,}71\ \text{cm}^2$.` },
    { lvl: 3, q: R`Egy 10 cm sugarú körbe szabályos nyolcszöget írunk. Hány százaléka a nyolcszög területe a kör területének?`, hints: [R`8 háromszög, szárak $R=10$, szárszög $45^\circ$.`],
      sol: R`$t=8\cdot\frac{100\sin45^\circ}2=200\sqrt2\approx282{,}84$. Kör: $100\pi\approx314{,}16$. Arány: $\approx90{,}0\%$.` }
  ],
  summary: R`<ul><li>A háromszög területképletét az ismert adatok döntik el: alap és magasság, két oldal és a közbezárt szög, három oldal vagy a beírt kör sugara.</li><li>Bonyolult alakzatot háromszögekre, téglalapokra, körcikkekre bontasz, és a részeket összeadod vagy kivonod.</li><li>A négyszögek és a szabályos sokszögek képletei háromszögekre bontásból jönnek.</li></ul>`,
  cards: [[R`Hérón-képlet`, R`$t=\sqrt{s(s-a)(s-b)(s-c)}$`], [R`Beírt kör és terület`, R`$t=s\cdot r$`], [R`Háromszög két oldal és szög`, R`$t=\frac{ab\sin\gamma}2$`], [R`Trapéz területe`, R`$\frac{a+c}2\cdot m$`], [R`Körszelet`, R`$\frac{r^2\pi\alpha}{360^\circ}-\frac{r^2\sin\alpha}2$`]],
  selfcheck: [[R`Hányszorosára nő a kör területe, ha a sugara háromszorosára nő?`, R`Kilencszeresére.`]],
  links: [["integral","Görbe vonalú alakzatok területe integrállal."],["haromszogek","Magasságok, beírt kör."],["hasonlosag","Hasonló síkidomok területaránya."],["sin-cos-tetel","Háromszögek hiányzó adatai."]]
},

{
  id: "terfogat", topic: "t4", title: "Felszín, térfogat",
  blurb: "Hasáb, henger, gúla, kúp, gömb, csonkagúla, csonkakúp részei, felszíne, térfogata; a csonkagúla és csonkakúp térfogatképletének bizonyítása.",
  reqs: ["4.3.2-K1","4.8-K1","4.8-K2","4.8-E1"],
  goal: R`<p>Ismerned kell a hasábot, hengert, gúlát, kúpot, gömböt, csonkagúlát, csonkakúpot és részeiket, a felszín és térfogat szemléletes fogalmát, és ki kell tudnod számolni felszínüket, térfogatukat. Emelt szinten: a <strong>csonkagúla és csonkakúp térfogatképletének bizonyítása</strong>. A szóbelin a 21. tétel.</p>`,
  concepts: [
    ["Hasáb, henger", R`$V=T_{\text{alap}}\cdot m$. Henger: $V=r^2\pi m$, $A=2r^2\pi+2r\pi m$.`],
    ["Gúla, kúp", R`$V=\frac{T_{\text{alap}}\cdot m}3$. Kúp: $V=\frac{r^2\pi m}3$, palást $r\pi a$ ($a$ az alkotó), $A=r^2\pi+r\pi a$.`],
    ["Gömb", R`$V=\frac43r^3\pi$, $A=4r^2\pi$.`],
    ["Csonkagúla", R`$V=\frac m3\left(T+\sqrt{Tt}+t\right)$, ahol $T$ és $t$ a két alaplap területe.`],
    ["Csonkakúp", R`$V=\frac{m\pi}3(R^2+Rr+r^2)$, palást $(R+r)\pi a$, $A=R^2\pi+r^2\pi+(R+r)\pi a$.`],
    ["Testek részei", R`Alaplap, fedőlap, oldallap, palást, él, csúcs, magasság, alkotó (kúp, henger), testátló.`],
    ["Testek csoportosítása", R`A poliédert sokszöglapok határolják: ilyen a hasáb, a gúla és a csonkagúla. A forgástest egy síkidom tengely körüli megforgatásával keletkezik: ilyen az egyenes körhenger, az egyenes körkúp, a csonkakúp és a gömb.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Kúp",
      q: R`Egy kúp alapkörének sugara 3 cm, magassága 4 cm. Mekkora a térfogata és a felszíne?`,
      steps: [R`$V=\frac{9\pi\cdot4}3=12\pi\approx37{,}7\ \text{cm}^3$.`, R`Alkotó: $a=\sqrt{9+16}=5$.`, R`$A=9\pi+3\pi\cdot5=24\pi\approx75{,}4\ \text{cm}^2$.`],
      ans: R`$12\pi\ \text{cm}^3$, $24\pi\ \text{cm}^2$.` },
    { extra: true, lvl: "alap", title: "Gömb",
      q: R`Mekkora a 6 cm sugarú gömb térfogata és felszíne?`,
      steps: [R`$V=\frac43\cdot216\pi=288\pi\approx904{,}8\ \text{cm}^3$.`, R`$A=4\cdot36\pi=144\pi\approx452{,}4\ \text{cm}^2$.`],
      ans: R`$288\pi\ \text{cm}^3$, $144\pi\ \text{cm}^2$.` },
    { lvl: "emelt", title: "Csonkakúp",
      q: R`Egy vödör csonkakúp alakú: alsó sugara 2 dm, felső 5 dm, magassága 4 dm. Hány liter fér bele, és mekkora a palástja?`,
      steps: [R`$V=\frac{4\pi}3(25+10+4)=52\pi\approx163{,}4\ \text{dm}^3$, azaz kb. 163 liter.`, R`Alkotó: $a=\sqrt{16+(5-2)^2}=5$ dm.`, R`Palást: $(5+2)\pi\cdot5=35\pi\approx110\ \text{dm}^2$.`],
      ans: R`$\approx163$ liter; palást $35\pi\approx110\ \text{dm}^2$.` },
    { extra: true, lvl: "emelt", title: "Csonkagúla",
      q: R`Egy négyzet alapú csonkagúla alapélei 6 és 3 cm, magassága 4 cm. Mekkora a térfogata?`,
      steps: [R`$T=36$, $t=9$, $\sqrt{Tt}=18$.`, R`$V=\frac43(36+18+9)=84\ \text{cm}^3$.`],
      ans: R`$84\ \text{cm}^3$` }
  ],
  mistakes: [R`Gúlánál/kúpnál elfelejted a $\frac13$-ot.`, R`A kúp felszínénél a magasságot használod az alkotó helyett.`, R`Mértékegység-átváltás: $1\ \text{dm}^3=1$ liter, $1\ \text{m}^3=1000$ liter.`],
  check: R`<p>Becsülj: a csonkakúp térfogata a két „kör alapú henger” ($r^2\pi m$ és $R^2\pi m$) térfogata közé esik. Mértékegységeket mindig írd ki.</p>`,
  practice: [
    { lvl: 1, q: R`Egy 5 cm élű kocka testátlója és felszíne?`, hints: [R`$a\sqrt3$.`], sol: R`$5\sqrt3\approx8{,}66$ cm; $150\ \text{cm}^2$.` },
    { lvl: 2, q: R`Egy szabályos négyoldalú gúla alapéle 10 cm, oldaléle 13 cm. Mekkora a térfogata?`, hints: [R`Fél alapátló: $5\sqrt2$.`], sol: R`$m=\sqrt{169-50}=\sqrt{119}\approx10{,}91$; $V=\frac{100\cdot10{,}91}3\approx363{,}6\ \text{cm}^3$.` },
    { lvl: 3, q: R`Egy gömbbe írt kocka térfogata $64\ \text{cm}^3$. Mekkora a gömb térfogata? Hány százalékát tölti ki a kocka?`, hints: [R`A testátló a gömb átmérője.`],
      sol: R`$a=4$, testátló $4\sqrt3$, $R=2\sqrt3$. $V_g=\frac43(2\sqrt3)^3\pi=\frac43\cdot24\sqrt3\pi=32\sqrt3\pi\approx174{,}1\ \text{cm}^3$. Arány: $\frac{64}{174{,}1}\approx36{,}8\%$.` }
  ],
  summary: R`<ul><li>Hasáb és henger egyforma rétegekből áll; a gúla és a kúp térfogata az ugyanakkora alapú és magasságú hasáb harmada.</li><li>Hiányzó magasságot, alkotót síkmetszetben, derékszögű háromszögből számolsz.</li><li>Bizonyítás: két hasonló gúla különbsége.</li><li>Literhez előbb $\text{dm}^3$-re váltasz.</li></ul>`,
  cards: [[R`Gúla térfogata`, R`$V=\frac{T\cdot m}3$`], [R`Gömb térfogata és felszíne`, R`$\frac43r^3\pi$; $4r^2\pi$`], [R`Kúp felszíne`, R`$r^2\pi+r\pi a$`], [R`Csonkagúla térfogata`, R`$\frac m3(T+\sqrt{Tt}+t)$`], [R`Csonkakúp térfogata`, R`$\frac{m\pi}3(R^2+Rr+r^2)$`]],
  selfcheck: [[R`Hányszorosa a henger térfogata a vele azonos alapú és magasságú kúpénak?`, R`Háromszorosa.`]],
  links: [["hasonlosag","Hasonló testek térfogataránya."],["terelemek","Térelemek szöge, távolsága."],["fuggvenyvizsgalat","Térgeometriai szélsőérték-feladatok."],["terulet","Alaplapok területe."]]
}

);
})();


;

/* 5. témakör: Valószínűség-számítás, statisztika */
(function () {
const R = String.raw;
window.LESSONS.push(

{
  id: "stat-abrazolas", topic: "t5", title: "Adatok ábrázolása",
  blurb: "Táblázat, gyakoriság, relatív gyakoriság, osztályba sorolás, kör-, oszlop- és sodrófa-diagram, diagramválasztás, grafikus manipulációk, mintavétel.",
  reqs: ["5.1.1-K1","5.1.1-K2","5.1.1-K3","5.1.1-K4","5.1.1-K5","5.1.1-K6","5.1.1-K7","5.1.1-K8","5.1.1-E1"],
  goal: R`<p>Tudnod kell adathalmazt szemléltetni, táblázatba rendezni, érteni a <strong>véletlenszerű mintavételt</strong>, <strong>kör-, oszlop- és sodrófa (box-plot) diagramot</strong> készíteni, megfelelő diagramtípust választani és a választást indokolni, diagramról információt kiolvasni, <strong>grafikus manipulációkat</strong> felismerni és javítani, és használni az osztályba sorolás, gyakorisági diagram, relatív gyakoriság fogalmát. Emelt szinten: adathalmazok összehasonlítása <strong>sodrófa-diagramok</strong> alapján. A szóbelin a 8. tétel része.</p>`,
  concepts: [
    ["Gyakoriság, relatív gyakoriság", R`Gyakoriság: hányszor fordul elő egy érték. Relatív gyakoriság: gyakoriság osztva az adatok számával (gyakran százalékban).`],
    ["Osztályba sorolás", R`Sok különböző érték esetén intervallumokba (osztályokba) soroljuk az adatokat, és osztályonként adjuk meg a gyakoriságot. Az osztályok ne fedjék át egymást, és fedjenek le minden adatot.`],
    ["Diagramtípusok", R`<strong>Kördiagram:</strong> egy egész részeinek aránya (a középponti szög $\frac{\text{gyakoriság}}n\cdot360^\circ$). <strong>Oszlopdiagram:</strong> kategóriák összehasonlítása, gyakoriságok. <strong>Vonaldiagram:</strong> időbeli változás. <strong>Sodrófa (box-plot):</strong> minimum, alsó kvartilis, medián, felső kvartilis, maximum – az eloszlás terjedelmét és közepét mutatja.`],
    ["Véletlenszerű mintavétel", R`A teljes sokaságból úgy választunk mintát, hogy minden elemnek egyenlő esélye legyen bekerülni. Csak így lehet a mintából a sokaságra következtetni (pl. ne csak egy iskola diákjait kérdezd az ország véleményéről).`],
    ["Grafikus manipuláció", R`Félrevezető ábrázolás: nem nullától induló függőleges tengely, torzított arányú (térhatású) kördiagram, nem arányos méretű képek, egyenlőtlen beosztású tengely. Javítás: nullától induló tengely vagy jelzett tengelyszakadás, arányos ábrázolás.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Kördiagram",
      q: R`Egy 40 fős osztályban 14-en busszal, 10-en villamossal, 12-en gyalog, 4-en biciklivel járnak iskolába. Mekkora középponti szögek tartoznak a kategóriákhoz?`,
      steps: [R`Egy tanuló $\frac{360^\circ}{40}=9^\circ$.`, R`Busz $126^\circ$, villamos $90^\circ$, gyalog $108^\circ$, bicikli $36^\circ$.`, R`Ellenőrzés: $126+90+108+36=360$ ✓.`],
      ans: R`$126^\circ$, $90^\circ$, $108^\circ$, $36^\circ$.` },
    { extra: true, lvl: "alap", title: "Manipuláció felismerése",
      q: R`Egy cég bevétele 2025-ben 102, 2026-ban 108 millió Ft. Az oszlopdiagram függőleges tengelye 100-nál kezdődik, így a 2026-os oszlop négyszer olyan magas. Mi a probléma?`,
      steps: [R`A valódi növekedés $\frac{108}{102}\approx1{,}059$, kb. 6%.`, R`A 100-ról induló tengelyen az oszlopok magassága 2 és 8 egység – a négyszeres arány félrevezető.`, R`Javítás: a tengely induljon 0-tól, vagy jelezzük egyértelműen a tengelyszakadást.`],
      ans: R`A nem nullától induló tengely eltúlozza a kb. 6%-os növekedést.` },
    { lvl: "emelt", title: "Összehasonlítás sodrófa-diagrammal",
      q: R`Két osztály dolgozatpontszámai: A: min 12, $Q_1=25$, medián 31, $Q_3=36$, max 48. B: min 20, $Q_1=27$, medián 30, $Q_3=33$, max 40. Hasonlítsd össze őket!`,
      steps: [R`A mediánok közel vannak (31 és 30): a „tipikus” teljesítmény hasonló.`, R`Az interkvartilis terjedelem (doboz szélessége): A-nál $11$, B-nél $6$ – a B osztály középső fele sokkal egységesebb.`, R`A terjedelem: A-nál $36$, B-nél $20$ – az A osztályban nagyobbak a különbségek, a legjobb és a leggyengébb eredmény is ott született.`],
      ans: R`Hasonló középérték, de az A osztály eredményei jóval szórtabbak.` }
  ],
  mistakes: [R`Kördiagramot használsz olyan adatokra, amelyek nem egy egész részei (pl. különböző városok hőmérséklete).`, R`A relatív gyakoriságok összege nem 1 (100%) – számolási hiba.`, R`A sodrófa-diagramot rendezetlen adatokból készíted.`, R`Kis vagy nem véletlenszerű mintából általánosítasz.`],
  check: R`<p>A gyakoriságok összege az adatok száma, a relatív gyakoriságoké 1, a kördiagram szögeié $360^\circ$. Sodrófánál: min ≤ $Q_1$ ≤ medián ≤ $Q_3$ ≤ max.</p>`,
  practice: [
    { lvl: 1, q: R`Egy dobókockával 30-szor dobtunk; a hatosok száma 7. Mekkora a hatos relatív gyakorisága? Mekkora középponti szög tartozna hozzá kördiagramon?`, hints: [R`$\frac7{30}$.`], sol: R`$\frac7{30}\approx0{,}233\approx23{,}3\%$; $\frac7{30}\cdot360^\circ=84^\circ$.` },
    { lvl: 2, q: R`Adatok: 4, 8, 15, 16, 23, 42, 7, 11, 19. Add meg a sodrófa-diagram öt jellemző értékét!`, hints: [R`Rendezve: 4, 7, 8, 11, 15, 16, 19, 23, 42.`, R`Medián: az 5. elem. Alsó fél: 4, 7, 8, 11.`],
      sol: R`Rendezve: 4, 7, 8, 11, 15, 16, 19, 23, 42. Min 4, max 42, medián 15. Alsó fél (4, 7, 8, 11): $Q_1=7{,}5$. Felső fél (16, 19, 23, 42): $Q_3=21$.` },
    { lvl: 3, q: R`Egy felmérés egy sportcentrum látogatói között azt kérdezte, mennyit sportolnak hetente az emberek, és ebből a teljes lakosságra következtettek. Mi a hiba, és hogyan javítanád?`, hints: [R`Kik kerültek a mintába?`],
      sol: R`A minta nem véletlenszerű: a sportcentrum látogatói valószínűleg többet sportolnak az átlagnál, így a becslés felfelé torzít. Javítás: a teljes lakosságból véletlenszerűen (pl. lakcímlistából sorsolással) válassz mintát, és legyen elég nagy.` }
  ],
  summary: R`<ul><li>Gyakorisági táblázattal kezdesz; a relatív gyakoriság teszi összehasonlíthatóvá a különböző méretű csoportokat.</li><li>Kördiagram: arányok; oszlop: összehasonlítás; vonal: időbeli változás; sodrófa: eloszlás.</li><li>Sodrófán a mediánt, a doboz szélességét és a terjedelmet hasonlítod össze.</li><li>Manipuláció: tengely, arányok, torzítás.</li></ul>`,
  cards: [[R`Relatív gyakoriság`, R`$\dfrac{\text{gyakoriság}}{\text{összes adat}}$`], [R`Kördiagram középponti szöge`, R`$\dfrac{k}{n}\cdot360^\circ$`], [R`Sodrófa-diagram öt értéke`, R`Minimum, alsó kvartilis, medián, felső kvartilis, maximum.`], [R`Véletlenszerű minta`, R`A sokaság minden elemének egyenlő esélye van bekerülni.`]],
  selfcheck: [[R`Milyen diagram jó egy város havi középhőmérsékleteinek bemutatására?`, R`Vonaldiagram (időbeli változás) vagy oszlopdiagram.`]],
  links: [["stat-mutatok","Statisztikai mutatók."],["valoszinuseg","Relatív gyakoriság és valószínűség."],["arany-szazalek","Százalékszámítás."]]
},

{
  id: "stat-mutatok", topic: "t5", title: "Statisztikai mutatók",
  blurb: "Átlag, medián, módusz, kvartilisek, terjedelem, szórás, egyesített átlag, súlyozott átlag, átlagos abszolút eltérés, a megfelelő középérték kiválasztása, következtetések.",
  reqs: ["5.1.2-K1","5.1.2-K2","5.1.2-K3","5.1.2-K4","5.1.2-E1","5.1.2-E2","5.1.2-E3"],
  goal: R`<p>Ismerned kell az <strong>átlag, kvartilisek, medián, módusz, terjedelem, szórás</strong> fogalmát, kiszámolni egyesített adathalmaz átlagát, a szórást definícióval vagy számológéppel, és mutatókkal összehasonlítani adathalmazokat. Emelt szinten: <strong>súlyozott számtani közép</strong>, <strong>átlagos abszolút eltérés</strong>, a jól jellemző <strong>középérték kiválasztása</strong> és indoklása, statisztikai adatok értelmezése és <strong>következtetések</strong> levonása. A szóbelin a 8. tétel.</p>`,
  concepts: [
    ["Átlag (számtani közép)", R`$\bar x=\dfrac{x_1+x_2+\dots+x_n}n$.`],
    ["Medián", R`A nagyság szerint rendezett adatsor középső eleme (páros elemszámnál a két középső átlaga).`],
    ["Módusz", R`A leggyakoribb érték (lehet több is).`],
    ["Terjedelem", R`A legnagyobb és legkisebb adat különbsége.`],
    ["Szórás", R`$\sigma=\sqrt{\dfrac{(x_1-\bar x)^2+\dots+(x_n-\bar x)^2}n}$ – az átlagtól való eltérések négyzetes közepe.`],
    ["Súlyozott átlag (emelt)", R`$\bar x=\dfrac{w_1x_1+\dots+w_kx_k}{w_1+\dots+w_k}$, ahol $w_i$ a súlyok (pl. gyakoriságok, kreditek).`],
    ["Átlagos abszolút eltérés (emelt)", R`Az adatok egy középértéktől mért eltérései abszolútértékének átlaga: $\dfrac{|x_1-c|+\dots+|x_n-c|}n$, ahol $c$ általában az átlag (a mediántól mérve a lehető legkisebb értéket kapjuk). Mindig a feladat szövege szerint számolj.`],
    ["Középérték választása (emelt)", R`Kiugró értékek (pl. fizetések) esetén a medián jobban jellemzi a „tipikus” adatot, mint az átlag. Kategóriaadatoknál (pl. kedvenc szín) csak a módusz értelmes.`],
    ["Adathalmazok összehasonlítása, következtetés", R`Két adathalmazt egy középértékkel és egy szóródási mutatóval együtt hasonlíts össze: az egyik azt mutatja, hol van a közepük, a másik azt, mennyire egységesek.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Mutatók egy adatsoron",
      q: R`Adatok: 3, 5, 7, 7, 8, 9, 10, 12, 13, 16. Számítsd ki a mutatókat!`,
      steps: [R`Átlag: $\frac{90}{10}=9$. Medián: $\frac{8+9}2=8{,}5$. Módusz: 7. Terjedelem: $16-3=13$.`, R`Kvartilisek (alsó és felső fél mediánja): $Q_1=7$, $Q_3=12$.`, R`Eltérések: $-6,-4,-2,-2,-1,0,1,3,4,7$; négyzetek összege: $36+16+4+4+1+0+1+9+16+49=136$.`, R`$\sigma=\sqrt{13{,}6}\approx3{,}69$.`],
      ans: R`$\bar x=9$, medián $8{,}5$, módusz 7, terjedelem 13, $\sigma\approx3{,}69$.` },
    { extra: true, lvl: "alap", title: "Egyesített átlag",
      q: R`Az A osztály 20 tanulójának átlaga 3,5, a B osztály 30 tanulójáé 4,0. Mi a két osztály együttes átlaga?`,
      steps: [R`Összpontszámok: $20\cdot3{,}5=70$ és $30\cdot4=120$.`, R`$\frac{70+120}{50}=3{,}8$.`, R`Nem $3{,}75$ – a két átlag egyszerű átlaga hibás lenne, mert a csoportok különböző méretűek.`],
      ans: R`$3{,}8$` },
    { lvl: "emelt", title: "Átlagos abszolút eltérés, középérték választása",
      q: R`Egy kis cég 7 dolgozójának havi bére (ezer Ft): 450, 480, 500, 520, 530, 560, 2400. Melyik középérték jellemzi jobban a tipikus bért? Számítsd ki az átlagtól és a mediántól mért átlagos abszolút eltérést is!`,
      steps: [R`Átlag: $\frac{5440}7\approx777{,}1$. Medián: 520.`, R`A 2400-as kiugró érték felhúzza az átlagot; a dolgozók $\frac67$ része az átlag alatt keres. A medián jobban jellemzi a tipikus bért.`, R`Mediántól: $70+40+20+0+10+40+1880=2060$, $\frac{2060}7\approx294{,}3$.`, R`Átlagtól: $327{,}1+297{,}1+277{,}1+257{,}1+247{,}1+217{,}1+1622{,}9\approx3245{,}7$, $\frac{3245{,}7}7\approx463{,}7$.`, R`Valóban: a mediántól mért átlagos abszolút eltérés a kisebb.`],
      ans: R`A medián (520 ezer Ft) a jobb; átl. abs. eltérés a mediántól $\approx294$, az átlagtól $\approx464$ ezer Ft.` }
  ],
  mistakes: [R`A mediánt rendezetlen adatsorból olvasod ki.`, R`Egyesített átlagnál a két átlag egyszerű átlagát veszed.`, R`Szórásnál nem négyzetre emelsz, csak az eltéréseket adod össze (az mindig 0!).`, R`Számológépen a mintaszórást ($s$, $n-1$-gyel osztva) használod.`],
  check: R`<p>Az eltérések összege mindig 0 – ezzel ellenőrizheted az átlagot. A szórás nem lehet nagyobb a terjedelemnél és nem lehet negatív.</p>`,
  practice: [
    { lvl: 1, q: R`Egy tanuló jegyei: 5, 4, 4, 3, 5, 2, 4. Mennyi az átlaga, mediánja, módusza?`, hints: [R`Rendezd sorba.`], sol: R`Rendezve: 2,3,4,4,4,5,5. Átlag $\frac{27}7\approx3{,}86$, medián 4, módusz 4.` },
    { lvl: 2, q: R`Egy tantárgy félévi jegyét így számolják: témazárók (2-szeres súly): 4, 3; röpdolgozatok (1-szeres súly): 5, 5, 2. Mennyi a súlyozott átlag?`, hints: [R`$\frac{2\cdot4+2\cdot3+5+5+2}{2+2+1+1+1}$.`], sol: R`$\frac{8+6+12}7=\frac{26}7\approx3{,}71$.` },
    { lvl: 3, q: R`Öt szám átlaga 10, szórása 2. Hozzáveszünk egy hatodik számot, a 10-et. Hogyan változik az átlag és a szórás?`, hints: [R`Az átlag nem változik.`, R`A négyzetes eltérések összege $5\cdot4=20$ marad, de 6-tal osztunk.`],
      sol: R`Átlag: $\frac{50+10}6=10$, nem változik. Négyzetes eltérések összege: $5\cdot2^2=20$, az új szám eltérése 0. Új szórás: $\sqrt{\frac{20}6}\approx1{,}83$ – csökken.` }
  ],
  summary: R`<ul><li>Átlag, medián, módusz: középértékek; terjedelem, szórás, átlagos abszolút eltérés: szóródási mutatók.</li><li>Kiugró értékeknél a medián megbízhatóbb.</li><li>Két eltérő létszámú csoport együttes átlaga nem a két átlag egyszerű átlaga.</li><li>Szórást eltéréstáblázattal számolsz, és számológéppel ($\sigma_n$) ellenőrzöd.</li></ul>`,
  cards: [[R`Szórás`, R`$\sigma=\sqrt{\dfrac{\sum(x_i-\bar x)^2}n}$`], [R`Súlyozott átlag`, R`$\dfrac{\sum w_ix_i}{\sum w_i}$`], [R`Medián`, R`A rendezett adatsor középső eleme (páros $n$-nél a két középső átlaga).`], [R`Egyesített átlag`, R`$\dfrac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$`]],
  selfcheck: [[R`Mikor 0 a szórás?`, R`Ha minden adat egyenlő.`], [R`Hogyan változik az átlag és a szórás, ha minden adathoz 5-öt adunk?`, R`Az átlag 5-tel nő, a szórás nem változik.`]],
  links: [["stat-abrazolas","Ábrázolás, kvartilisek, sodrófa."],["kozepertekek","A számtani közép és a négyzetes közep."],["eloszlasok","Várható érték."]]
},

{
  id: "valoszinuseg", topic: "t5", title: "Valószínűség",
  blurb: "Esemény, eseménytér, műveletek, kizáró és független események, klasszikus és geometriai modell, mintavételek, relatív gyakoriság, várható érték, feltételes valószínűség.",
  reqs: ["5.2-K1","5.2-K2","5.2-K3","5.2-K4","5.2-K5","5.2-K6","5.2-E1"],
  goal: R`<p>Ismerned és alkalmaznod kell konkrét példákon: esemény, eseménytér, elemi esemény, események összege és szorzata, komplementer, egymást kizáró és független események; a <strong>klasszikus modellt</strong>, a komplementer valószínűségét, a relatív gyakoriság és a valószínűség kapcsolatát, a <strong>geometriai valószínűséget</strong>, a <strong>visszatevéses és visszatevés nélküli mintavételt</strong> és a <strong>várható értéket</strong>. Emelt szinten <strong>definiálnod</strong> is kell ezeket a fogalmakat, és ismerned a <strong>feltételes valószínűséget</strong>. A szóbelin a 23. és 24. tétel része.</p>`,
  concepts: [
    ["Eseménytér, esemény", R`Az eseménytér ($\Omega$) egy kísérlet lehetséges kimeneteleinek (elemi eseményeinek) halmaza. Esemény: az eseménytér részhalmaza. Biztos esemény: $\Omega$; lehetetlen: $\emptyset$.`],
    ["Műveletek", R`Összeg $A+B$: legalább az egyik bekövetkezik (unió). Szorzat $AB$: mindkettő bekövetkezik (metszet). Komplementer $\overline A$: $A$ nem következik be. Egymást kizáró: $AB=\emptyset$.`],
    ["Klasszikus modell", R`Ha véges sok, egyformán valószínű elemi esemény van: $P(A)=\dfrac{\text{kedvező esetek száma}}{\text{összes eset száma}}$.`],
    ["Alapszabályok", R`$0\le P(A)\le1$; $P(\overline A)=1-P(A)$; kizáró eseményekre $P(A+B)=P(A)+P(B)$; általában $P(A+B)=P(A)+P(B)-P(AB)$.`],
    ["Relatív gyakoriság és valószínűség", R`Sok ismétlésnél egy esemény relatív gyakorisága a valószínűsége körül ingadozik, és az ingadozás az ismétlésszám növelésével általában csökken.`],
    ["Geometriai valószínűség", R`Ha a kísérlet egy alakzat egy pontjának véletlen kiválasztása: $P=\dfrac{\text{kedvező tartomány mértéke}}{\text{teljes tartomány mértéke}}$, ahol a mérték hossz vagy terület.`],
    ["Független események", R`$A$ és $B$ független, ha $P(AB)=P(A)\cdot P(B)$.`],
    ["Feltételes valószínűség (emelt)", R`$A$ valószínűsége $B$ feltétel mellett: $P(A\mid B)=\dfrac{P(AB)}{P(B)}$, ha $P(B)>0$. Függetlenség esetén $P(A\mid B)=P(A)$.`],
    ["Várható érték", R`Ha egy $X$ mennyiség $x_1,\dots,x_k$ értékeket vesz fel $p_1,\dots,p_k$ valószínűséggel: $E(X)=x_1p_1+\dots+x_kp_k$ – sok ismétlés átlagos értéke.`]
  ],
  method: "",
  examples: [
    { lvl: "alap", title: "Két kocka",
      q: R`Két szabályos dobókockával dobunk. Mi a valószínűsége, hogy a dobott számok összege 7? És hogy legalább az egyik hatos?`,
      steps: [R`Eseménytér: 36 rendezett pár, egyformán valószínűek.`, R`Összeg 7: $(1;6),(2;5),\dots,(6;1)$ – 6 eset: $\frac6{36}=\frac16$.`, R`Egyik sem hatos: $5\cdot5=25$ eset. Legalább egy hatos: $1-\frac{25}{36}=\frac{11}{36}$.`],
      ans: R`$\frac16$ és $\frac{11}{36}$.` },
    { extra: true, lvl: "alap", title: "Visszatevés nélküli mintavétel",
      q: R`Egy dobozban 5 piros és 7 kék golyó van. Hármat húzunk visszatevés nélkül. Mi a valószínűsége, hogy pontosan 2 piros?`,
      steps: [R`Összes eset: $\binom{12}3=220$.`, R`Kedvező: 2 piros a 5-ből és 1 kék a 7-ből: $\binom52\binom71=70$.`, R`$P=\frac{70}{220}=\frac7{22}\approx0{,}318$.`],
      ans: R`$\frac7{22}\approx0{,}318$` },
    { extra: true, lvl: "alap", title: "Geometriai valószínűség",
      q: R`Egy 2 egység oldalú négyzetben véletlenszerűen kiválasztunk egy pontot. Mi a valószínűsége, hogy a középponttól legfeljebb 1 egységre van?`,
      steps: [R`Kedvező tartomány: az 1 sugarú, középpont körüli kör(lap), amely belefér a négyzetbe. Területe $\pi$.`, R`Teljes terület: 4.`],
      ans: R`$\frac\pi4\approx0{,}785$` },
    { lvl: "emelt", title: "Feltételes valószínűség",
      q: R`Egy családban két gyerek van, és tudjuk, hogy legalább az egyik fiú. Mi a valószínűsége, hogy mindkettő fiú? (A fiú és lány születését tekintsük egyformán valószínűnek és függetlennek.)`,
      steps: [R`Eseménytér: FF, FL, LF, LL – mind $\frac14$.`, R`$B$: legalább egy fiú: $\{FF,FL,LF\}$, $P(B)=\frac34$.`, R`$A$: mindkettő fiú; $AB=\{FF\}$, $P(AB)=\frac14$.`, R`$P(A\mid B)=\dfrac{\frac14}{\frac34}=\frac13$.`],
      ans: R`$\frac13$ (nem $\frac12$!).` },
    { extra: true, lvl: "emelt", title: "Várható érték",
      q: R`Egy játékban 200 Ft-ért egyszer dobhatsz egy kockával. Hatosnál 900 Ft-ot, ötösnél 300 Ft-ot kapsz, egyébként semmit. Megéri-e hosszú távon játszani?`,
      steps: [R`A nyeremény várható értéke: $900\cdot\frac16+300\cdot\frac16+0\cdot\frac46=200$ Ft.`, R`A nettó nyereség várható értéke: $200-200=0$ Ft.`],
      ans: R`Igazságos játék: hosszú távon átlagosan se nem nyersz, se nem veszítesz.` }
  ],
  mistakes: [R`Az elemi események nem egyformán valószínűek, mégis a klasszikus modellt alkalmazod (pl. két kockánál az összegeket tekinted eseteknek).`, R`Kizáró és független eseményeket összekevered. Két pozitív valószínűségű kizáró esemény sosem független!`, R`$P(A\mid B)$ és $P(B\mid A)$ összekeverése.`, R`Visszatevés nélküli húzásnál visszatevéses képletet használsz.`],
  check: R`<p>Az összes elemi esemény valószínűségének összege 1. Ha lehet, számold ki a komplementeren keresztül is. Számold ki egy egyszerűbb esetre is (kevesebb golyó), és nézd meg kézzel.</p>`,
  practice: [
    { lvl: 1, q: R`Egy kockával négyszer dobunk. Mi a valószínűsége, hogy legalább egyszer hatost dobunk?`, hints: [R`Komplementer: egyszer sem hatos.`], sol: R`$1-\left(\frac56\right)^4=1-\frac{625}{1296}=\frac{671}{1296}\approx0{,}518$.` },
    { lvl: 2, q: R`Egy 30 fős osztályból (12 fiú, 18 lány) véletlenszerűen kiválasztunk 4 tanulót. Mi a valószínűsége, hogy legalább egy fiú lesz köztük?`, hints: [R`Komplementer: mind lány.`], sol: R`$1-\frac{\binom{18}4}{\binom{30}4}=1-\frac{3060}{27405}\approx1-0{,}1117=0{,}888$.` },
    { lvl: 2, q: R`Egy 1 m-es pálcát véletlenszerű pontban kettétörünk. Mi a valószínűsége, hogy a hosszabbik darab legalább 70 cm?`, hints: [R`A törés helye a $[0;100]$ cm-en egyenletes; a hosszabbik darab $\ge70$, ha a törés $[0;30]$-ban vagy $[70;100]$-ban van.`], sol: R`Kedvező hossz: $30+30=60$ cm, összes: 100 cm: $P=0{,}6$.` },
    { lvl: 3, q: R`Egy betegség a lakosság 2%-át érinti. Egy teszt a betegek 95%-ánál pozitív, az egészségesek 10%-ánál is (tévesen) pozitív. Valaki tesztje pozitív. Mi a valószínűsége, hogy beteg?`,
      hints: [R`$P(\text{pozitív})=0{,}02\cdot0{,}95+0{,}98\cdot0{,}10$.`, R`$P(\text{beteg}\mid\text{pozitív})=\frac{P(\text{beteg és pozitív})}{P(\text{pozitív})}$.`],
      sol: R`$P(B\cdot\text{poz})=0{,}02\cdot0{,}95=0{,}019$. $P(\text{poz})=0{,}019+0{,}098=0{,}117$. $P(B\mid\text{poz})=\frac{0{,}019}{0{,}117}\approx0{,}162$. Csak kb. 16%, mert a betegség ritka – ezért kell megerősítő vizsgálat.` }
  ],
  summary: R`<ul><li>Klasszikus: kedvező/összes, egyformán valószínű elemi eseményeknél – előbb az eseményteret írod le.</li><li>„Legalább egy” → komplementer.</li><li>Geometriai: mértékek aránya.</li><li>Független lépéseknél szorzol, kizáró eseteknél összeadsz; „ha tudjuk, hogy…” → feltételes valószínűség.</li><li>„Megéri-e?” kérdésnél a várható értéket számolod.</li></ul>`,
  cards: [[R`Klasszikus valószínűség`, R`$P(A)=\dfrac{\text{kedvező}}{\text{összes}}$`], [R`Komplementer valószínűsége`, R`$P(\overline A)=1-P(A)$`], [R`Független események`, R`$P(AB)=P(A)\cdot P(B)$`], [R`Feltételes valószínűség`, R`$P(A\mid B)=\dfrac{P(AB)}{P(B)}$`], [R`Várható érték`, R`$E(X)=\sum x_ip_i$`], [R`$P(A+B)$ általában`, R`$P(A)+P(B)-P(AB)$`]],
  selfcheck: [[R`Lehet-e egy esemény valószínűsége 1,2?`, R`Nem, $0\le P\le1$.`], [R`Függetlenek-e a „páros” és a „hatos” események egy kockadobásnál?`, R`Nem: $P(AB)=\frac16$, de $P(A)P(B)=\frac12\cdot\frac16=\frac1{12}$.`]],
  links: [["kombinatorika","Esetek számlálása."],["halmazok","Események műveletei halmazműveletek."],["eloszlasok","Binomiális és hipergeometriai eloszlás."],["stat-abrazolas","Relatív gyakoriság."]]
},

{
  id: "eloszlasok", topic: "t5", title: "Nevezetes eloszlások",
  blurb: "Visszatevéses modell (binomiális eloszlás), visszatevés nélküli modell (hipergeometriai eloszlás), konkrét valószínűségek, várható érték.",
  reqs: ["5.2-E2"],
  goal: R`<p>Emelt szinten értelmezned kell a <strong>binomiális eloszlást</strong> (visszatevéses modell) és a <strong>hipergeometriai eloszlást</strong> (visszatevés nélküli modell), és ezek segítségével konkrét valószínűségeket kell kiszámolnod. A szóbelin a 23. és 24. tétel része.</p>`,
  concepts: [
    ["Binomiális eloszlás", R`Egy kísérletet $n$-szer függetlenül megismétlünk, egy esemény valószínűsége minden alkalommal $p$. Annak valószínűsége, hogy pontosan $k$-szor következik be: $$P(X=k)=\binom nkp^k(1-p)^{n-k},\quad k=0,1,\dots,n.$$ Visszatevéses húzás: $p=\frac MN$ ($N$ elemből $M$ kedvező). Várható érték: $np$.`],
    ["Hipergeometriai eloszlás", R`$N$ elemből $M$ kedvező (a többi $N-M$ nem). $n$-et húzunk visszatevés nélkül. Annak valószínűsége, hogy pontosan $k$ kedvező: $$P(X=k)=\frac{\binom Mk\binom{N-M}{n-k}}{\binom Nn}.$$ Várható érték: $n\frac MN$.`],
    ["Miért binomiális?", R`Egy konkrét sorrend (pl. $k$ siker, majd $n-k$ kudarc) valószínűsége $p^k(1-p)^{n-k}$ a függetlenség miatt, és a $k$ siker helyét $\binom nk$-féleképpen választhatjuk ki.`]
  ],
  method: "",
  examples: [
    { lvl: "emelt", title: "Binomiális",
      q: R`Egy kosaras 30% valószínűséggel dob hárompontost. 10 próbálkozásból mi a valószínűsége, hogy pontosan 3 sikerül? Hány sikeres dobás várható?`,
      steps: [R`Független ismétlések: $n=10$, $p=0{,}3$.`, R`$P(X=3)=\binom{10}3\cdot0{,}3^3\cdot0{,}7^7=120\cdot0{,}027\cdot0{,}0823543\approx0{,}267$.`, R`Várható érték: $np=3$.`],
      ans: R`$\approx0{,}267$; 3 sikeres dobás várható.` },
    { lvl: "emelt", title: "Hipergeometriai – ötöslottó",
      q: R`Az ötöslottón 90 számból 5-öt húznak. Mi a valószínűsége, hogy egy szelvénnyel pontosan 2 találatunk lesz?`,
      steps: [R`$N=90$, $M=5$ (a kihúzott számok), $n=5$ (a megjátszott számok), $k=2$.`, R`$P=\dfrac{\binom52\binom{85}3}{\binom{90}5}=\dfrac{10\cdot98\,770}{43\,949\,268}\approx0{,}0225$.`],
      ans: R`Kb. 2,25%.` },
    { extra: true, lvl: "emelt", title: "Ugyanaz kétféle modellben",
      q: R`Egy dobozban 4 piros és 6 fehér golyó van, hármat húzunk. Mi a valószínűsége, hogy pontosan egy piros lesz, (a) visszatevéssel, (b) visszatevés nélkül?`,
      steps: [R`(a) $n=3$, $p=0{,}4$: $\binom31\cdot0{,}4\cdot0{,}6^2=0{,}432$.`, R`(b) $\dfrac{\binom41\binom62}{\binom{10}3}=\dfrac{4\cdot15}{120}=0{,}5$.`],
      ans: R`(a) $0{,}432$; (b) $0{,}5$.` }
  ],
  mistakes: [R`Visszatevés nélküli húzásnál binomiális képletet használsz.`, R`A binomiális együtthatót kihagyod (csak egy sorrendet számolsz).`, R`„Legalább 2” esetén csak $P(X=2)$-t számolod.`],
  check: R`<p>Az összes $k$-ra vett valószínűségek összege 1. Kis esetre (pl. $n=2$) írd fel az összes lehetőséget fával.</p>`,
  practice: [
    { lvl: 1, q: R`Egy érmét 6-szor feldobunk. Mi a valószínűsége, hogy pontosan 3 fej lesz?`, hints: [R`$n=6$, $p=\frac12$.`], sol: R`$\binom63\cdot\frac1{2^6}=\frac{20}{64}=\frac5{16}\approx0{,}3125$.` },
    { lvl: 2, q: R`Egy termék 5%-a selejtes. 20 terméket véletlenszerűen (visszatevéssel, illetve nagy készletből) kiválasztunk. Mi a valószínűsége, hogy legfeljebb 1 selejtes?`, hints: [R`$P(X=0)+P(X=1)$.`], sol: R`$0{,}95^{20}+20\cdot0{,}05\cdot0{,}95^{19}\approx0{,}3585+0{,}3774=0{,}7358$.` },
    { lvl: 3, q: R`Egy 32 lapos magyar kártyában 8 piros lap van. 4 lapot osztanak. Mi a valószínűsége, hogy legalább 2 piros lesz?`, hints: [R`Hipergeometriai: $N=32$, $M=8$, $n=4$.`, R`$1-P(X=0)-P(X=1)$.`],
      sol: R`$\binom{32}4=35\,960$. $P(0)=\frac{\binom{24}4}{35960}=\frac{10\,626}{35\,960}\approx0{,}2955$. $P(1)=\frac{8\cdot\binom{24}3}{35960}=\frac{8\cdot2024}{35960}=\frac{16\,192}{35\,960}\approx0{,}4503$. $P(X\ge2)\approx1-0{,}2955-0{,}4503=0{,}2542$.` }
  ],
  summary: R`<ul><li>Független ismétlés vagy visszatevéses húzás → binomiális eloszlás.</li><li>Visszatevés nélküli húzás véges dobozból → hipergeometriai eloszlás.</li><li>A kérdést előbb $X$ értékeire fordítod le; „legalább egy” esetén a komplementerrel számolsz.</li><li>A várható érték az átlagos sikerszám sok ismétlés után.</li></ul>`,
  cards: [[R`Binomiális eloszlás`, R`$P(X=k)=\binom nkp^k(1-p)^{n-k}$`], [R`Hipergeometriai eloszlás`, R`$P(X=k)=\dfrac{\binom Mk\binom{N-M}{n-k}}{\binom Nn}$`], [R`Binomiális eloszlás várható értéke`, R`$np$`]],
  selfcheck: [[R`Ha a sokaság nagyon nagy a mintához képest, mit mondhatunk a két eloszlásról?`, R`A hipergeometriai eloszlás jól közelíthető a binomiálissal.`]],
  links: [["valoszinuseg","Alapfogalmak, várható érték."],["kombinatorika","Kombinációk."],["binomialis-tetel","A binomiális valószínűségek összege $(p+(1-p))^n=1$."]]
}

);
})();


;
window.ENRICH = {};
;

/* Bővített tananyag – 1. témakör (1. rész): halmazok, számosság, logika, bizonyítási módszerek */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"halmazok": {
  learn: {
    aims: [R`halmazt felsorolással, tulajdonsággal és ábrával megadni;`, R`unióval, metszettel, különbséggel, komplementerrel dolgozni számhalmazokon, intervallumokon és a síkon;`, R`két- és háromhalmazos szöveges feladatokat Venn-diagrammal és logikai szitával megoldani;`, R`emelt szinten: a de Morgan-azonosságokat használni és igazolni.`],
    exam: R`A „hányan…” típusú szöveges feladatok és az oszthatósági számlálások (pl. „hány szám nem osztható 2-vel, 3-mal…”) biztos pontok. Ugyanezek a műveletek jelennek meg a valószínűség-számításban (esemény = halmaz) és az egyenlőtlenségek megoldáshalmazában.`
  },
  plain: R`<p>Egy halmaz egyszerűen „dolgok gyűjteménye”: számoké, pontoké, tanulóké. A műveletek a hétköznapi kötőszavaknak felelnek meg:</p><ul><li><strong>unió</strong> ($\cup$) = „vagy”;</li><li><strong>metszet</strong> ($\cap$) = „és”;</li><li><strong>különbség</strong> ($\setminus$) = „de nem”;</li><li><strong>komplementer</strong> (felülvonás) = „nem”.</li></ul><p>Az elemek megszámlálására a <strong>logikai szita</strong> való.</p>`,
  notation: [[R`$a\in A$`, R`$a$ eleme az $A$ halmaznak; $a\notin A$: nem eleme`], [R`$A\subseteq B$`, R`$A$ részhalmaza $B$-nek (minden eleme $B$-ben is benne van)`], [R`$\emptyset$`, R`üres halmaz (egyetlen eleme sincs)`], [R`$|A|$`, R`az $A$ véges halmaz elemszáma`], [R`$H$`, R`alaphalmaz: ehhez képest képezzük a komplementert`], [R`$\overline A$`, R`$A$ komplementere: $H$ azon elemei, amelyek nincsenek $A$-ban`], [R`$[a;b]$, $]a;b[$`, R`zárt, illetve nyílt intervallum; a szögletes zárójel „befelé” nézése jelzi, hogy a végpont benne van`]],
  choose: [
    [R`két csoport, „mindkettő”, „egyik sem” – létszámok`, R`két halmaz szitája: $|A\cup B|=|A|+|B|-|A\cap B|$`, R`a „18-an úsznak” az összes úszót jelenti, nem csak azokat, akik csak úsznak`],
    [R`három csoport, páros és hármas átfedések`, R`Venn-diagram belülről kifelé, vagy háromhalmazos szita`, R`a hármas metszetet a végén vissza kell adni`],
    [R`„hány szám nem osztható sem … sem …”`, R`komplementer + szita; a metszet a legkisebb közös többszörössel osztható számok halmaza`, R`relatív prímeknél ez a szorzat, különben az lkkt`],
    [R`intervallumok műveletei`, R`számegyenes, a végpontokat külön vizsgálva`, R`különbségnél a végpont akkor marad, ha a kivont halmazból hiányzik`],
    [R`két halmazkifejezés egyenlőségének igazolása`, R`tartományokra bontott Venn-diagram, vagy de Morgan-azonosságok`, R`minden tartományt mindkét oldalon ellenőrizz`]
  ],
  notWhen: [R`A kéthalmazos szita nem elég, ha három halmaz átfedései is szerepelnek.`],
  steps: [
    [R`Nevezd meg a halmazokat és az alaphalmazt`, R`<p>Betűvel jelöld a csoportokat ($A$: angolosok, $N$: németesek), és írd le, mi az alaphalmaz. Ezzel a szöveg fordítása matematikára már félig kész.</p>`],
    [R`Fordítsd le a kérdést halmazműveletre`, R`<p>„Mindkettő” = metszet, „legalább az egyik” = unió, „egyik sem” = az unió komplementere, „csak az egyik” = különbség.</p>`],
    [R`Rajzolj Venn-diagramot, és töltsd ki belülről kifelé`, R`<p>Először a legtöbb halmaz közös része, majd a páronkénti metszetek „csak két halmazos” része, végül a „csak egy halmazos” részek, legvégül a körökön kívüli rész. Így egyetlen tartományt sem számolsz kétszer.</p>`],
    [R`Ismeretlent vezess be, ha kell`, R`<p>Ha egy tartomány nem ismert, jelöld $x$-szel, és a megadott összegekből írj fel egyenletet. Szitával: írd be a képletbe az ismert értékeket.</p>`],
    [R`Ellenőrizd az összeget`, R`<p>Az összes tartomány összege az alaphalmaz elemszáma. Ha valamelyik tartomány negatív lett, hibás a kitöltés.</p>`]
  ],
  exMeta: [
    { goal: R`A mindkét sportot űzők száma, $|U\cap K|$.`, data: R`$|H|=32$, $|U|=18$, $|K|=14$, egyik sem: 5. Szita: $|U\cup K|=|U|+|K|-|U\cap K|$.`, why: R`Két halmaz uniójának elemszáma és a két elemszám ismert, a metszet az egyetlen ismeretlen – erre való a szita.`, check: R`A négy tartomány összege $13+9+5+5=32$, és egyik sem negatív ✓.` },
    { goal: R`Négy halmazművelet eredménye intervallumként.`, data: R`$A=[-2;3[$, $B=]1;5]$, alaphalmaz $\mathbb R$.`, why: R`Intervallumoknál a számegyenes megmutatja az átfedést; a végpontokat egyesével döntjük el.`, check: R`Próbaszámok: $2\in A\cap B$ ✓; $1\in A\setminus B$, mert $1\notin B$ ✓; $3\in\overline A$, mert $3\notin A$ ✓.` },
    { goal: R`Azoknak az 1 és 300 közötti egészeknek a száma, amelyek egyik prímmel sem oszthatók.`, data: R`$|A_2|=150$, $|A_3|=100$, $|A_5|=60$; a metszetek a szorzatokkal oszthatók halmazai.`, why: R`A „sem…, sem…” az unió komplementere; a komplementer elemszáma $300-|A_2\cup A_3\cup A_5|$, az unióét pedig háromhalmazos szitával kapjuk.`, check: R`Más úton, a 30-as periódus alapján is 80 jön ki ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Három halmaz Venn-diagrammal, ismeretlennel",
      q: R`Egy 40 fős osztályban 22-en fociznak, 18-an kosaraznak, 15-en röplabdáznak. Focizik és kosarazik 8, focizik és röplabdázik 6, kosarazik és röplabdázik 5 tanuló. Ketten egyik sportot sem űzik. Hányan űzik mind a hármat? Hányan űznek pontosan egy sportot?`,
      goal: R`$|F\cap K\cap R|$ és a pontosan egy sportot űzők száma.`,
      data: R`$|F|=22$, $|K|=18$, $|R|=15$, $|F\cap K|=8$, $|F\cap R|=6$, $|K\cap R|=5$, $|F\cup K\cup R|=40-2=38$.`,
      why: R`A hármas metszet az egyetlen ismeretlen a háromhalmazos szitában; a „pontosan egy” kérdéshez pedig Venn-diagramot töltünk ki belülről kifelé.`,
      steps: [R`Szita: $38=22+18+15-8-6-5+x$, ahol $x=|F\cap K\cap R|$.`, R`$38=36+x$, így $x=2$.`, R`Csak két sport: $F\cap K$ csak: $8-2=6$; $F\cap R$ csak: $6-2=4$; $K\cap R$ csak: $5-2=3$.`, R`Csak egy sport: csak foci $22-6-4-2=10$, csak kosár $18-6-3-2=7$, csak röplabda $15-4-3-2=6$; összesen $23$.`],
      check: R`$2+6+4+3+10+7+6+2=40$ ✓, és minden tartomány nemnegatív.`,
      ans: R`2-en űzik mind a hármat; pontosan egy sportot 23-an.` }
  ],
  mistakeWhy: [
    [R`$|A|+|B|$ a metszet elemeit kétszer tartalmazza; háromhalmazos szitában a páros metszetek levonásakor a hármas metszet „eltűnik”, ezért vissza kell adni.`, R`Ellenőrizd egy elemre: egy mindhárom halmazban lévő elem a szitában $3-3+1=1$-szer számolódik.`],
    [R`A szöveg „18-an úsznak” adata a teljes úszóhalmaz, amelybe a többi sportot is űzők beletartoznak.`, R`Mindig a legbelső tartománnyal kezdd, és a külső tartományokba a különbséget írd.`],
    [R`$A\setminus B$-ben pontosan azok az $A$-beli elemek maradnak, amelyek nincsenek $B$-ben; egy végpont sorsa tehát $B$-n múlik.`, R`Minden végpontra külön kérdezd meg: benne van-e $A$-ban, és benne van-e $B$-ben?`],
    [R`A komplementer „az összes többi”, ami csak egy rögzített alaphalmazhoz képest értelmes.`, R`Írd le: „az alaphalmaz $H=\dots$”, és csak azután képezz komplementert.`],
    [R`A $\in$ egy elem és egy halmaz kapcsolata, a $\subseteq$ két halmazé.`, R`A bal oldalon elem áll? → $\in$. Halmaz áll (kapcsos zárójel)? → $\subseteq$.`]
  ],
  sumTable: [[R`„mindkettő”, „és”`, R`metszet $A\cap B$`, R`–`], [R`„legalább az egyik”, „vagy”`, R`unió; $|A|+|B|-|A\cap B|$`, R`közös részt egyszer`], [R`„egyik sem”`, R`$\overline{A\cup B}=\overline A\cap\overline B$`, R`alaphalmaz kell`], [R`három csoport`, R`Venn belülről kifelé / háromhalmazos szita`, R`hármas metszet vissza`]],
  pMeta: [
    { t: 3, pts: 4, diag: [[R`Nem tudtam a halmazokat felsorolni.`, "fogalmak"], [R`A komplementert nem a $H$-hoz képest képeztem.`, "hibak"]] },
    { t: 5, pts: 4, hints: [R`Az unió 110 fő; aki nincs benne, az nem tanul egyik nyelvet sem.`], diag: [[R`Nem ismertem a háromhalmazos szitát.`, "fogalmak"], [R`Elfelejtettem visszaadni a hármas metszetet.`, "hibak"], [R`Nem tudtam, hogyan töltsem ki a Venn-diagramot.`, "modszer"]] },
    { t: 5, pts: 4, diag: [[R`Nem tudtam, hogyan bizonyítsak Venn-diagrammal.`, "peldak"], [R`A komplementert rosszul olvastam le.`, "fogalmak"]] },
    { t: 5, pts: 4, diag: [[R`Nem tudtam ábrázolni az $y<x$ félsíkot.`, "fogalmak"], [R`A határvonalat rosszul döntöttem el.`, "hibak"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam, mennyi a páros metszetek összege.`, "peldak"], [R`A „pontosan kettő” és a páros metszet közti különbséget nem láttam.`, "hibak"], [R`Nem tudtam elindulni.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Az 1, 2, …, 100 számok közül hány nem osztható sem 4-gyel, sem 6-tal?`,
      hints: [R`Számold meg a 4-gyel, illetve 6-tal osztható számokat.`, R`Mindkettővel osztható = a legkisebb közös többszörösükkel, a 12-vel osztható.`, R`A végén vedd a komplementert.`],
      sol: R`4-gyel osztható: $\left\lfloor\frac{100}4\right\rfloor=25$. 6-tal osztható: $\left\lfloor\frac{100}6\right\rfloor=16$. Mindkettővel = 12-vel osztható: $\left\lfloor\frac{100}{12}\right\rfloor=8$ (nem 24-gyel, mert a 4 és a 6 nem relatív prímek!). Unió: $25+16-8=33$. Egyik sem: $100-33=67$.`,
      diag: [[R`A metszetet a 24-gyel osztható számokkal számoltam.`, "hibak", R`A metszet az lkkt-vel osztható számok halmaza`], [R`Nem jutott eszembe a komplementer.`, "modszer"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Igazold, hogy bármely $A$, $B$, $C$ halmazokra $A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C)$.`,
      hints: [R`Írd át a különbséget: $X\setminus Y=X\cap\overline Y$.`, R`Használd a de Morgan-azonosságot: $\overline{B\cup C}=\overline B\cap\overline C$.`],
      sol: R`Bal oldal: $A\setminus(B\cup C)=A\cap\overline{B\cup C}=A\cap\overline B\cap\overline C$ (de Morgan). Jobb oldal: $(A\cap\overline B)\cap(A\cap\overline C)=A\cap\overline B\cap\overline C$, mert a metszet felcserélhető és csoportosítható, és $A\cap A=A$. A két oldal egyenlő. Szavakkal: „$A$-ban van, de sem $B$-ben, sem $C$-ben nincs” ugyanaz, mint „$A$-ban van és nincs $B$-ben, és $A$-ban van és nincs $C$-ben”.`,
      diag: [[R`Nem tudtam, hogyan írjam át a különbséget.`, "fogalmak"], [R`Nem jutott eszembe a de Morgan-azonosság.`, "fogalmak"], [R`Nem tudom, hogyan kell halmazegyenlőséget bizonyítani.`, "modszer"]] }
  ]
},

"szamossag": {
  learn: {
    aims: [R`példát mondani véges, megszámlálhatóan végtelen és nem megszámlálhatóan végtelen halmazra;`, R`pontosan kimondani a megszámlálhatóan végtelen halmaz definícióját;`, R`kölcsönösen egyértelmű megfeleltetést (sorba rendezést) adni, és indokolni, hogy nincs ismétlés és nincs kihagyás.`],
    exam: R`Emelt szintű, főleg szóbeli anyag (2. tétel). Az írásbelin ritkán önálló feladat, de a definíció pontos kimondása és egy egyszerű bizonyítás (pl. $\mathbb Z$ megszámlálható) biztos pontot ér.`
  },
  plain: R`<p>Két véges halmazt úgy hasonlítunk össze, hogy megszámoljuk az elemeiket. Végtelen halmazoknál ez nem megy, ezért mást csinálunk: <strong>párokba állítjuk</strong> az elemeiket. Ha minden elemnek pontosan egy párja van a másik halmazban, akkor a két halmaz „ugyanakkora” – egyenlő számosságú.</p><p>Egy halmaz <strong>megszámlálhatóan végtelen</strong>, ha az elemei párba állíthatók az 1, 2, 3, … számokkal, azaz <em>sorba rendezhetők</em> úgy, hogy minden elem pontosan egyszer kerüljön sorra.</p>`,
  notation: [[R`$\mathbb N^+$`, R`a pozitív egész számok: 1, 2, 3, …`], [R`$n\mapsto f(n)$`, R`hozzárendelés: az $n$ sorszámhoz az $f(n)$ elemet rendeljük`], [R`bijekció`, R`kölcsönösen egyértelmű megfeleltetés: nincs ismétlés (injektív) és nincs kihagyás (szürjektív)`], [R`$\mathbb Z$, $\mathbb Q$, $\mathbb R$`, R`egész, racionális, valós számok halmaza`]],
  choose: [
    [R`„bizonyítsd, hogy megszámlálhatóan végtelen”`, R`adj képletet vagy sorrendet $n\mapsto\dots$, és indokold: nincs ismétlés, nincs kihagyás`, R`azt is mondd ki, hogy a halmaz végtelen`],
    [R`két irányban végtelen halmaz (pl. $\mathbb Z$)`, R`váltogatós sorrend: $0,1,-1,2,-2,\dots$`, R`nagyság szerinti sorrend nem működik`],
    [R`törtek, párok (pl. $\mathbb Q^+$)`, R`táblázat átlós bejárása`, R`az ismétlődő értékeket ki kell hagyni`],
    [R`két megszámlálható halmaz uniója`, R`„összefésülés”: $a_1,b_1,a_2,b_2,\dots$`, R`ha nem diszjunktak, az ismétlődőket hagyd ki`]
  ],
  notWhen: [R`A sorba rendezés nem működik a valós számokra vagy egy intervallum pontjaira: ezek nem megszámlálhatók.`],
  steps: [
    [R`Mutasd meg, hogy a halmaz végtelen`, R`<p>Például: tartalmaz egy ismert végtelen halmazt, vagy minden eleménél van nagyobb eleme.</p>`],
    [R`Adj sorrendet vagy képletet`, R`<p>Írd fel az első néhány elemet sorszámmal, és ha lehet, általános képlettel: az $n$-edik elem $f(n)$.</p>`],
    [R`Igazold, hogy nincs ismétlés`, R`<p>Különböző sorszámokhoz különböző elem tartozik: ha $f(n)=f(m)$, akkor $n=m$.</p>`],
    [R`Igazold, hogy nincs kihagyás`, R`<p>Egy tetszőleges elemről mondd meg, hányadik helyre kerül. Ha ezt bármely elemre meg tudod adni, mindegyik sorra kerül.</p>`],
    [R`Mondd ki a következtetést`, R`<p>„Ez kölcsönösen egyértelmű megfeleltetés $\mathbb N^+$ és a halmaz között, tehát a halmaz megszámlálhatóan végtelen.”</p>`]
  ],
  exMeta: [
    { goal: R`Kölcsönösen egyértelmű megfeleltetés $\mathbb N^+$ és a pozitív páros számok között.`, data: R`A pozitív páros számok $2k$ alakúak, $k\in\mathbb N^+$.`, why: R`A definíció megfeleltetést kér; az $n\mapsto2n$ képlet a legegyszerűbb, és mindkét tulajdonsága egy sorban igazolható.`, check: R`Próba: a 14 a 7. helyen áll, a 2 az elsőn – minden páros számnak van sorszáma ✓.` },
    { goal: R`$\mathbb Z$ elemeinek sorba rendezése ismétlés és kihagyás nélkül.`, data: R`$\mathbb Z$-nek nincs legkisebb eleme, ezért nem kezdhetjük „a legkisebbel”.`, why: R`A pozitív és negatív számokat felváltva vesszük, így mindkét irányban haladunk, és minden szám véges lépésben sorra kerül.`, check: R`A $-5$ a $2\cdot5+1=11$. helyen áll; a 4 a 8. helyen ✓.` },
    { goal: R`A pozitív racionális számok sorba rendezése.`, data: R`Minden pozitív racionális szám $\frac pq$ alakú egyszerűsíthetetlen tört, $p,q\in\mathbb N^+$.`, why: R`Egy sor vagy oszlop végtelen, ezért soronként haladva sosem érnénk a következő sorhoz; az átlókon viszont véges sok elem van.`, check: R`A $\frac37$ a $p+q=10$ összegű átlón van, és véges sok lépés után sorra kerül ✓.` }
  ],
  exAdd: [
    { extra: true, lvl: "kozep", title: "Két intervallum egyenlő számossága",
      q: R`Mutasd meg, hogy a $]0;1[$ és a $]0;2[$ intervallum egyenlő számosságú!`,
      goal: R`Kölcsönösen egyértelmű megfeleltetés a két intervallum között.`,
      data: R`A számosság-egyenlőséghez elég egy bijekció; a két intervallum hossza különbözik, de ez a számosságot nem befolyásolja.`,
      why: R`A kétszeresére nyújtás ($x\mapsto2x$) a $]0;1[$ minden pontját a $]0;2[$ egy pontjába viszi, és visszafelé a felezés pontosan megfordítja.`,
      steps: [R`Legyen $f(x)=2x$, ahol $x\in\,]0;1[$. Ekkor $0<x<1$ miatt $0<2x<2$, tehát $f(x)\in\,]0;2[$.`, R`Nincs ismétlés: ha $2x=2y$, akkor $x=y$.`, R`Nincs kihagyás: bármely $y\in\,]0;2[$ esetén $x=\frac y2\in\,]0;1[$ és $f(x)=y$.`, R`Tehát $f$ kölcsönösen egyértelmű, a két intervallum egyenlő számosságú.`],
      check: R`Próba: $y=1{,}5$-höz $x=0{,}75$ tartozik, és $2\cdot0{,}75=1{,}5$ ✓.`,
      ans: R`Az $x\mapsto2x$ bijekció $]0;1[$ és $]0;2[$ között, tehát egyenlő számosságúak (egyik sem megszámlálható).` }
  ],
  mistakeWhy: [
    [R`A sűrűség (két elem között mindig van harmadik) a nagyság szerinti sorrendről szól, a megszámlálhatóság egy tetszőleges sorrendről.`, R`Ne a nagyság szerinti sorrendből indulj, hanem keress ügyes bejárást ($\mathbb Q^+$: átlók).`],
    [R`$\mathbb Z$-nek nincs legkisebb eleme, $\mathbb Q$-ban egy számnak nincs „következője”, így nagyság szerint el sem lehet kezdeni a felsorolást.`, R`Váltogatós vagy átlós sorrendet használj.`],
    [R`Egy „sorrend”, amely kihagy elemeket, vagy egy elemet többször felsorol, nem bijekció.`, R`Mindkét tulajdonságot (nincs ismétlés, nincs kihagyás) külön mondatban igazold.`]
  ],
  sumTable: [[R`$\mathbb N$, páros számok, négyzetszámok`, R`képlet: $n\mapsto2n$, $n\mapsto n^2$`, R`megszámlálható`], [R`$\mathbb Z$`, R`$0,1,-1,2,-2,\dots$`, R`megszámlálható`], [R`$\mathbb Q^+$`, R`átlós bejárás`, R`megszámlálható`], [R`$\mathbb R$, intervallum`, R`nincs sorba rendezés`, R`nem megszámlálható`]],
  pMeta: [
    { t: 2, pts: 3, diag: [[R`Nem tudtam, mi a különbség a két végtelen fajta között.`, "fogalmak"]] },
    { t: 5, pts: 4, diag: [[R`Nem tudtam képletet adni.`, "peldak"], [R`Nem igazoltam, hogy nincs kihagyás.`, "modszer"]] },
    { t: 8, pts: 6, diag: [[R`Nem jutott eszembe az összefésülés.`, "peldak", R`Nézd meg $\mathbb Z$ sorba rendezését`], [R`Nem indokoltam, hogy minden elem pontosan egyszer szerepel.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 4, q: R`Bizonyítsd, hogy a negatív egész számok halmaza megszámlálhatóan végtelen!`,
      hints: [R`Melyik negatív számot rendelnéd az 1-hez, a 2-höz, a 3-hoz?`, R`Próbáld az $n\mapsto-n$ hozzárendelést.`],
      sol: R`A halmaz végtelen, mert minden $-k$ negatív egész után ott van a $-(k+1)$ is. Legyen $f(n)=-n$, $n\in\mathbb N^+$. Nincs ismétlés: $-n=-m\Rightarrow n=m$. Nincs kihagyás: a $-k$ ($k\in\mathbb N^+$) a $k$-adik helyen áll. Tehát kölcsönösen egyértelmű megfeleltetés, a halmaz megszámlálhatóan végtelen.`,
      diag: [[R`Nem tudtam, mit kell igazolni.`, "modszer"], [R`Nem írtam le, hogy a halmaz végtelen.`, "hibak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Legyen $K$ a $2$ pozitív egész kitevős hatványainak halmaza: $\{2;4;8;16;\dots\}$. Bizonyítsd, hogy $K$ és $\mathbb N^+\setminus K$ is megszámlálhatóan végtelen!`,
      hints: [R`$K$-ra: $n\mapsto2^n$.`, R`$\mathbb N^+\setminus K$ végtelen (pl. minden páratlan szám benne van). Egy végtelen pozitívegész-halmazt nagyság szerint sorba rendezhetsz: mindig a még fel nem sorolt legkisebb elemet vedd.`],
      sol: R`$K$: az $n\mapsto2^n$ megfeleltetés kölcsönösen egyértelmű, mert $2^n=2^m\Rightarrow n=m$, és minden $2^k$ a $k$-adik helyen áll. $\mathbb N^+\setminus K=\{1;3;5;6;7;9;\dots\}$ végtelen, mert minden páratlan szám benne van. Elemeit nagyság szerint sorolhatjuk fel: minden lépésben a még fel nem sorolt legkisebb elemet vesszük. Pozitív egészeknél ez működik, mert bármely $m$ elem előtt csak véges sok (legfeljebb $m-1$) kisebb pozitív egész van, így $m$ véges lépésen belül sorra kerül; ismétlés nincs, mert minden elemet egyszer veszünk. Tehát mindkét halmaz megszámlálhatóan végtelen.`,
      diag: [[R`Nem tudtam a komplementer halmazt sorba rendezni.`, "modszer"], [R`Nem indokoltam, miért működik a nagyság szerinti sorrend itt.`, "hibak"]] }
  ]
},

"logika": {
  learn: {
    aims: [R`eldönteni, mi állítás, és megállapítani az igazságértékét;`, R`összetett állítások („és”, „vagy”, „ha…akkor”, „akkor és csak akkor”) igazságértékét igazságtáblával meghatározni;`, R`állításokat – kvantoros („minden”, „van olyan”) állításokat is – helyesen tagadni;`, R`a logikai műveleteket a halmazműveletekkel összekapcsolni.`],
    exam: R`Az írásbeli első részében gyakori az igaz–hamis döntés és a „Fogalmazza meg a tagadását” típusú kérdés. A pontos szövegértés minden más feladatban is számít: egy rosszul értett „vagy” vagy „legalább” az egész megoldást elviheti.`
  },
  plain: R`<p>A matematikai logika a köznyelvi kötőszavakat pontosítja. Egy <strong>állítás</strong> vagy igaz, vagy hamis – nincs harmadik lehetőség.</p><p>A legtöbb hiba a <strong>tagadásnál</strong> történik. A „Minden diák szereti a matekot” tagadása nem az, hogy „Egy diák sem szereti”, hanem csak annyi: „Van olyan diák, aki nem szereti”. A tagadásnak ugyanis pontosan akkor kell igaznak lennie, amikor az eredeti hamis – és ehhez egyetlen kivétel is elég.</p>`,
  notation: [[R`$\neg A$`, R`„nem $A$” (tagadás)`], [R`$A\wedge B$`, R`„$A$ és $B$” (konjunkció)`], [R`$A\vee B$`, R`„$A$ vagy $B$”, megengedő vagy (diszjunkció)`], [R`$A\Rightarrow B$`, R`„ha $A$, akkor $B$” (implikáció); $A$ a feltétel, $B$ a következmény`], [R`$A\Leftrightarrow B$`, R`„$A$ akkor és csak akkor, ha $B$” (ekvivalencia)`], [R`$\forall x$`, R`„minden $x$-re” (univerzális kvantor)`], [R`$\exists x$`, R`„van olyan $x$” (egzisztenciális kvantor)`], [R`i, h`, R`igaz, hamis (igazságértékek)`]],
  choose: [
    [R`„Tagadd az állítást!”, kvantor van benne`, R`„minden” ↔ „van olyan…, amelyre nem”; „van olyan” ↔ „egyik sem”`, R`belülről is tagadni kell, ha több kvantor van`],
    [R`„és”, „vagy” tagadása`, R`de Morgan: $\neg(A\wedge B)=\neg A\vee\neg B$, $\neg(A\vee B)=\neg A\wedge\neg B$`, R`a kötőszó megfordul`],
    [R`„ha…akkor” tagadása`, R`$\neg(A\Rightarrow B)=A\wedge\neg B$`, R`a tagadás nem „ha…akkor” alakú!`],
    [R`összetett állítás igazságértéke`, R`igazságtábla, soronként`, R`$n$ részállításnál $2^n$ sor`],
    [R`igaz-e egy „ha…akkor” állítás általánosan`, R`bizonyítás, vagy egyetlen ellenpélda a cáfolathoz`, R`példák sora nem bizonyítás`]
  ],
  notWhen: [R`A köznyelvi „vagy” gyakran kizáró („teát vagy kávét kérsz?”), a matematikai „vagy” viszont megengedő – kizáró vagyot csak akkor használj, ha a szöveg kifejezetten kéri („pontosan az egyik”).`],
  steps: [
    [R`Bontsd részekre az állítást`, R`<p>Keresd meg a kvantorokat („minden”, „van olyan”) és a kötőszavakat („és”, „vagy”, „ha…akkor”). Írd fel jelekkel a szerkezetet, pl. $\forall x\ \exists y: (P\wedge Q)$.</p>`],
    [R`Tagadj kívülről befelé`, R`<p>Minden kvantort cserélj meg ($\forall\leftrightarrow\exists$), és a tagadást vidd tovább befelé. A belső „és”/„vagy” a de Morgan-szabály szerint fordul meg.</p>`],
    [R`Írd vissza magyar mondatra`, R`<p>Fogalmazz természetesen, de pontosan. Kerüld a kétértelmű „nem minden … nem” szerkezeteket.</p>`],
    [R`Döntsd el az igazságértéket`, R`<p>Kvantoros állításnál: „minden” típusút egy ellenpélda cáfol; „van olyan” típusút egy példa igazol.</p>`],
    [R`Ellenőrizd`, R`<p>Az állítás és a tagadása közül pontosan az egyik igaz. Ha mindkettőt igaznak (vagy hamisnak) találod, a tagadás hibás.</p>`]
  ],
  exMeta: [
    { goal: R`Az állítás tagadása és az igazságértékek eldöntése.`, data: R`Szerkezet: „minden prímszám páratlan”, azaz $\forall p$ prímre: $p$ páratlan.`, why: R`„Minden” típusú állítást egy kivétel cáfol, ezért a tagadás „van olyan…, amely nem…” alakú.`, check: R`Pontosan az egyik igaz: az eredeti hamis (a 2 miatt), a tagadás igaz ✓.` },
    { goal: R`Az implikáció és a megfordítása igazságértéke.`, data: R`$6\mid n$ ⇒ $3\mid n$; megfordítva $3\mid n$ ⇒ $6\mid n$.`, why: R`Általános implikációt bizonyítunk (direkt úton), a megfordítást pedig egy ellenpéldával cáfoljuk.`, check: R`Halmazos szemlélet: $\{6\text{-tal oszthatók}\}\subseteq\{3\text{-mal oszthatók}\}$, a fordított tartalmazás nem igaz ✓.` },
    { goal: R`Két kvantoros állítás tagadása és igazságértéke.`, data: R`$\forall x\ \exists y: (x+y=0\wedge y>0)$.`, why: R`Kívülről befelé haladva a kvantorok cserélődnek, a belső „és” de Morgan szerint „vagy”-gyá válik.`, check: R`Az $x=1$ példa a tagadást igazolja, tehát az eredeti hamis; a kettő közül pontosan egy igaz ✓.` }
  ],
  exAdd: [
    { extra: true, lvl: "kozep", title: "Kontrapozíció és megfordítás",
      q: R`Tekintsük az állítást: „Ha $n^2$ páros, akkor $n$ páros” ($n$ egész). Fogalmazd meg a megfordítását és a kontrapozícióját, és döntsd el mindhárom igazságértékét!`,
      goal: R`Három állítás megfogalmazása és igazságértéke.`,
      data: R`Megfordítás: $B\Rightarrow A$. Kontrapozíció: $\neg B\Rightarrow\neg A$, amely mindig ugyanazt jelenti, mint $A\Rightarrow B$.`,
      why: R`Az eredeti állítást nehéz közvetlenül igazolni, a kontrapozícióját viszont könnyű; mivel a kettő egyenértékű, elég azt bizonyítani.`,
      steps: [R`Megfordítás: „Ha $n$ páros, akkor $n^2$ páros.” Igaz: $n=2k\Rightarrow n^2=4k^2=2\cdot2k^2$.`, R`Kontrapozíció: „Ha $n$ páratlan, akkor $n^2$ páratlan.” Igaz: $n=2k+1\Rightarrow n^2=4k^2+4k+1=2(2k^2+2k)+1$.`, R`Az eredeti egyenértékű a kontrapozíciójával, tehát szintén igaz.`, R`Így az „$n^2$ páros $\Leftrightarrow$ $n$ páros” ekvivalencia is igaz.`],
      check: R`Próba: $n=6$: $n^2=36$ páros ✓; $n=7$: $n^2=49$ páratlan ✓. A példák nem bizonyítanak, de nem is cáfolnak.`,
      ans: R`Mindhárom állítás igaz; az eredetit a kontrapozíciója igazolja.` }
  ],
  mistakeWhy: [
    [R`A „minden … hamis” sokkal erősebb, mint a tagadás: ahhoz, hogy a „minden … igaz” megdőljön, elég egyetlen kivétel.`, R`A „minden” tagadása mindig „van olyan … , amelyre nem”.`],
    [R`Az implikáció csak azt ígéri, mi történik, ha a feltétel teljesül; ha nem teljesül, nem szegjük meg az ígéretet.`, R`Nézd meg az igazságtábla 3–4. sorát: hamis feltétel mellett az implikáció mindig igaz.`],
    [R`A matematikai „vagy” akkor is igaz, ha mindkét tag igaz.`, R`Ha kizáró vagy kell, a feladat külön jelzi („pontosan az egyik”).`],
    [R`Az „és” tagadásához elég, ha az egyik tag hamis, ezért „vagy” kell, nem „és”.`, R`Gondold végig halmazokkal: $\overline{A\cap B}=\overline A\cup\overline B$.`]
  ],
  mistakesAdd: [[R`A „ha $A$, akkor $B$” tagadását „ha $A$, akkor nem $B$” alakban írod.`, R`Ez is egy feltételes ígéret, amely $A$ hamissága esetén igaz lenne – a tagadásnak viszont ekkor hamisnak kellene lennie.`, R`A tagadás: „$A$ és nem $B$” – vagyis megtörtént a feltétel, és mégsem teljesült a következmény.`]],
  sumTable: [[R`„minden” tagadása`, R`„van olyan…, amelyre nem”`, R`–`], [R`„és” / „vagy” tagadása`, R`„nem… vagy nem…” / „nem… és nem…”`, R`de Morgan`], [R`„ha $A$, akkor $B$” tagadása`, R`„$A$ és nem $B$”`, R`–`], [R`$A\Rightarrow B$ egyenértékű alakja`, R`$\neg B\Rightarrow\neg A$`, R`a megfordítás nem egyenértékű`]],
  pMeta: [
    { t: 2, pts: 3, diag: [[R`Az implikáció igazságértékét rosszul döntöttem el.`, "fogalmak"], [R`Az „és”/„vagy” jelentését összekevertem.`, "fogalmak"]] },
    { t: 3, pts: 2, hints: [R`„Van olyan diák” tagadása: „minden diákra igaz, hogy nem…”; a „minden dolgozata ötös” tagadása: „van nem ötös dolgozata”.`], diag: [[R`Csak az egyik kvantort tagadtam.`, "modszer"], [R`„Egyik dolgozata sem ötös” lett a válaszom.`, "hibak"]] },
    { t: 4, pts: 3, diag: [[R`Nem tudtam megoldani az $x^2>1$ egyenlőtlenséget.`, "peldak"], [R`Nem tudtam, mi köze a részhalmaznak az implikációhoz.`, "fogalmak"]] },
    { t: 7, pts: 5, diag: [[R`Nem tudtam felírni az igazságtáblát.`, "modszer"], [R`Az implikációt rosszul töltöttem ki.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Tagadd az állítást, és döntsd el, melyik igaz: „Minden valós $x$-re $x^2>0$.”`,
      hints: [R`A tagadás „van olyan valós $x$, amelyre…” alakú.`, R`$x^2>0$ tagadása: $x^2\le0$.`],
      sol: R`Tagadás: „Van olyan valós $x$, amelyre $x^2\le0$.” Ez igaz: $x=0$-ra $x^2=0\le0$. Tehát az eredeti állítás hamis (a 0 kivétel), a tagadása igaz.`,
      diag: [[R`A $>$ tagadását $<$-nek írtam.`, "hibak", R`A $>$ tagadása $\le$`], [R`Nem tudtam a kvantort tagadni.`, "modszer"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Készítsd el a kizáró vagy igazságtábláját, és igazold, hogy ugyanazt jelenti, mint $(A\wedge\neg B)\vee(\neg A\wedge B)$. Milyen halmazművelet felel meg neki?`,
      hints: [R`Négy sor: ii, ih, hi, hh. A kizáró vagy akkor igaz, ha pontosan az egyik igaz.`, R`Számold ki soronként $A\wedge\neg B$-t és $\neg A\wedge B$-t, majd a „vagy”-ukat.`],
      sol: R`Sorok ($A$, $B$): ii: kizáró vagy h; $A\wedge\neg B$ h, $\neg A\wedge B$ h, „vagy” h. ih: i; i, h → i. hi: i; h, i → i. hh: h; h, h → h. A két oszlop minden sorban egyezik, tehát egyenértékűek. Halmazokkal: $(A\setminus B)\cup(B\setminus A)$, a szimmetrikus differencia.`,
      diag: [[R`Nem tudtam felírni a táblát.`, "modszer"], [R`A kizáró vagy és a megengedő vagy különbségét nem ismertem.`, "fogalmak"]] }
  ]
},

"bizonyitas": {
  learn: {
    aims: [R`definíciót és tételt pontosan megfogalmazni, és a tétel megfordítását felírni;`, R`eldönteni, hogy egy feltétel szükséges, elégséges, vagy szükséges és elégséges;`, R`direkt és indirekt bizonyítást írni;`, R`a skatulyaelvet és a teljes indukciót alkalmazni, a bizonyítás minden kötelező részével.`],
    exam: R`Az emelt szintű szóbeli minden tételében kell bizonyítani, az írásbeliben pedig gyakori az „Igazolja, hogy…” feladatrész. Bizonyításnál a pontozás a gondolatmenet lépéseit nézi: a kezdőlépés, az indukciós feltevés, a „tegyük fel indirekt módon” mondat külön-külön pontot ér.`
  },
  plain: R`<p>Bizonyítani azt jelenti, hogy egy állításról <strong>minden esetre</strong> megmutatjuk, hogy igaz – ismert tényekből, logikus lépésekkel. Néhány kipróbált példa ezért soha nem bizonyítás, de egyetlen ellenpélda elég a cáfolathoz.</p><p>A leggyakoribb módszerek a direkt és az indirekt bizonyítás, a skatulyaelv és a teljes indukció; lent mindegyiket pontosan is megfogalmazzuk.</p>`,
  notation: [[R`$A\Rightarrow B$`, R`$A$ a feltétel (elégséges $B$-hez), $B$ a következmény (szükséges $A$-hoz)`], [R`$A\Leftrightarrow B$`, R`$A$ szükséges és elégséges feltétele $B$-nek`], [R`$n=k$`, R`indukciós feltevés: feltesszük, hogy az állítás $k$-ra igaz`], [R`$n=k+1$`, R`indukciós lépés: ezt kell belátni a feltevés felhasználásával`], [R`$a\mid b$`, R`$a$ osztója $b$-nek`], [R`$\mathbb N^+$`, R`pozitív egészek; az indukció ezekre (vagy egy kezdőértéktől nagyobbakra) bizonyít`]],
  choose: [
    [R`képlet minden pozitív egész $n$-re (összeg, oszthatóság)`, R`teljes indukció`, R`kezdőlépés + feltevés + lépés + következtetés`],
    [R`„nem lehet”, „nincs olyan”, „végtelen sok”, irracionális`, R`indirekt bizonyítás`, R`a tagadást pontosan írd fel`],
    [R`„biztosan van kettő, amelyek…”`, R`skatulyaelv: határozd meg a skatulyákat`, R`több tárgy kell, mint skatulya`],
    [R`algebrai azonosság, paritás, egyszerű oszthatóság`, R`direkt bizonyítás általános alakkal ($2k$, $2k+1$, $3k+r$)`, R`ne konkrét számokkal`],
    [R`„igaz-e…?” általános állítás`, R`bizonyítás, vagy egy ellenpélda`, R`ellenpélda csak cáfolni tud`],
    [R`„szükséges vagy elégséges?”`, R`vizsgáld külön $A\Rightarrow B$-t és $B\Rightarrow A$-t`, R`egy irányhoz egy ellenpélda elég a cáfolathoz`]
  ],
  notWhen: [R`Teljes indukció csak egész számokon futó állításra használható (pl. valós $x$-re nem).`],
  steps: [
    [R`Írd le pontosan a feltételt és az állítást`, R`<p>„Feltétel: … Állítás: …” – különösen „ha…akkor” tételeknél. Ebből derül ki, honnan indulsz és hova kell eljutnod.</p>`],
    [R`Válassz módszert`, R`<p>A Tananyag „Mikor melyik módszer” táblázata szerint: $n$-től függő képlet → indukció; tagadó vagy végtelenséget állító tétel → indirekt; „van kettő” → skatulyaelv; egyébként direkt.</p>`],
    [R`Írd fel az általános alakot`, R`<p>Páros szám: $2k$; páratlan: $2k+1$; 3-mal osztva 1 maradékot adó: $3k+1$. Indirektnél: „Tegyük fel indirekt módon, hogy …” (a tagadás). Indukciónál: kezdőlépés a legkisebb szóba jövő $n$-re, majd az indukciós feltevés képlettel („Tegyük fel, hogy $n=k$-ra igaz: …”), és írd fel, mit kell belátnod $n=k+1$-re.</p>`],
    [R`Haladj lépésenként, minden lépést indokolva`, R`<p>Minden sorhoz tartozzon ok: definíció, azonosság, korábbi tétel vagy a feltevés.</p>`],
    [R`Zárd le a bizonyítást`, R`<p>Indukciónál: „a teljes indukció elve szerint minden $n$-re igaz”. Indirektnél: „ez ellentmondás, tehát az állítás igaz”. Skatulyánál: „valamelyik skatulyába legalább kettő kerül, ezért…”.</p>`]
  ],
  exMeta: [
    { goal: R`Két tetszőleges páratlan szám összegéről belátni, hogy páros.`, data: R`Páratlan szám általános alakja: $2k+1$ ($k\in\mathbb Z$); a páros szám 2-nek egész számú többszöröse.`, why: R`Az állítás minden páratlan számra szól, ezért általános alakkal kell számolni; konkrét számpéldák nem bizonyítanak.`, check: R`Próba: $3+7=10$ páros ✓ (ez nem bizonyítás, csak ellenőrzés).` },
    { goal: R`Az $1+3+\dots+(2n-1)=n^2$ képlet minden $n\in\mathbb N^+$-ra.`, data: R`Az $n$-edik páratlan szám $2n-1$; a következő, $(k+1)$-edik páratlan szám $2k+1$.`, why: R`Az állítás minden pozitív egészre szól, és $n$-ről $n+1$-re könnyű „továbblépni”: csak egy tag jön hozzá. Ez a teljes indukció tipikus esete.`, check: R`$n=4$: $1+3+5+7=16=4^2$ ✓.` },
    { goal: R`Bármely 11 egész között két olyan létezése, amelyek különbsége 10-zel osztható.`, data: R`A 10-zel való osztási maradék 10-féle lehet: $0,1,\dots,9$.`, why: R`„Van kettő, amelyek…” – létezést kell igazolni; a skatulyák a maradékok, mert két szám különbsége pontosan akkor osztható 10-zel, ha azonos a maradékuk.`, check: R`10 szám még nem elég: $0,1,\dots,9$ esetén nincs ilyen pár – ezért kell legalább 11 ✓.` },
    { goal: R`Annak eldöntése, hogy az „átlói felezik egymást” feltétel szükséges, elégséges vagy mindkettő a téglalapsághoz.`, data: R`$A$: a négyszög téglalap; $B$: átlói felezik egymást.`, why: R`A két irányt ($A\Rightarrow B$ és $B\Rightarrow A$) külön kell vizsgálni.`, check: R`A rombusz (nem négyzet) átlói is felezik egymást, de nem téglalap – a $B\Rightarrow A$ irány tényleg hamis ✓.` }
  ],
  exAdd: [
    { extra: true, lvl: "kozep", title: "Indirekt bizonyítás paritással",
      q: R`Bizonyítsd indirekt módon: ha $n$ egész szám és $n^2$ páros, akkor $n$ is páros.`,
      goal: R`Az implikáció igazolása ellentmondásra vezetéssel.`,
      data: R`Feltétel: $n^2$ páros. Állítás: $n$ páros. Páratlan szám alakja: $n=2k+1$.`,
      why: R`Az $n^2$-ről nehéz közvetlenül visszakövetkeztetni $n$-re, de ha feltesszük, hogy $n$ páratlan, könnyen kiszámolhatjuk $n^2$-et.`,
      steps: [R`Tegyük fel indirekt módon, hogy $n^2$ páros, de $n$ páratlan: $n=2k+1$.`, R`Ekkor $n^2=(2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1$.`, R`Ez páratlan szám, pedig a feltétel szerint $n^2$ páros. Ellentmondás.`, R`Tehát a feltevés hamis: $n$ páros.`],
      check: R`A bizonyítás minden kötelező eleme megvan: a tagadás pontos felírása, a levezetés és az ellentmondás kimondása ✓. Ez az állítás kell a $\sqrt2$ irracionalitásának bizonyításához.`,
      ans: R`Ha $n^2$ páros, akkor $n$ páros.` }
  ],
  mistakeWhy: [
    [R`A megfordítás külön állítás: ha azt bizonyítod, az eredeti tételről semmit nem mondtál.`, R`Írd le az elején: „Feltétel: … Bizonyítandó: …”, és onnan indulj.`],
    [R`Kezdőlépés nélkül az indukciós lépés „üresen” működhet: van olyan hamis állítás, amelyre a lépés igazolható.`, R`Mindig ellenőrizd a legkisebb $n$-re külön, számokkal.`],
    [R`Ha a lépésben nem használod a feltevést, az nem indukció; ha a bizonyítandóból indulsz ki, körben forog a gondolatmenet.`, R`Írd fel a $(k+1)$-es oldalt, és alakítsd át úgy, hogy megjelenjen benne a $k$-s kifejezés.`],
    [R`Végtelen sok esetet véges sok próba nem fed le; a kipróbált esetek után is lehet kivétel.`, R`Példákat csak ötletszerzésre vagy cáfolatra (ellenpélda) használj.`],
    [R`$A\Rightarrow B$ esetén $A$ biztosítja $B$-t (elégséges), $B$ nélkül pedig $A$ nem lehetséges (szükséges).`, R`Mondd ki hangosan: „Ha téglalap, akkor biztosan felezik egymást az átlók” → az átlós feltétel szükséges.`]
  ],
  sumTable: [[R`$n$-től függő képlet`, R`teljes indukció`, R`kezdőlépés is kell`], [R`„nincs”, „végtelen sok”, irracionális`, R`indirekt`, R`pontos tagadás`], [R`„van kettő, amelyek…”`, R`skatulyaelv`, R`tárgy > skatulya`], [R`általános azonosság`, R`direkt, általános alakkal`, R`nem konkrét számokkal`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem tudtam, mi a megfordítás.`, "fogalmak"], [R`A megfordítás igazságát nem indokoltam.`, "peldak"]] },
    { t: 8, pts: 6, diag: [[R`Kihagytam a kezdőlépést.`, "hibak"], [R`Nem tudtam a $(k+1)$-es kifejezést átalakítani.`, "peldak"], [R`Nem tudtam indokolni, miért osztható 6-tal.`, "modszer"]] },
    { t: 4, pts: 4, diag: [[R`Nem tudtam, mik a skatulyák.`, "modszer"], [R`Csak 2 tanulót mutattam ki 3 helyett.`, "fogalmak", R`Az általános skatulyaelv: $kn+1$ tárgy`]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam elindítani az indirekt bizonyítást.`, "modszer"], [R`Nem láttam, miért nem osztja egyik prím sem $N$-et.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 6, pts: 5, q: R`Egy 2 egység oldalú négyzetben elhelyezünk 5 pontot. Bizonyítsd, hogy van közöttük kettő, amelyek távolsága legfeljebb $\sqrt2$!`,
      hints: [R`Oszd fel a négyzetet 4 egybevágó kisebb négyzetre.`, R`Mekkora a távolság legfeljebb egy 1 egység oldalú négyzeten belül?`],
      sol: R`Osszuk fel a négyzetet a középvonalaival 4 darab 1 egység oldalú kis négyzetre (ezek a skatulyák; a határon lévő pontot bármelyik szomszédos kis négyzethez sorolhatjuk). 5 pont és 4 skatulya van, így valamelyik kis négyzetbe legalább 2 pont kerül. Egy 1 oldalú négyzet két pontjának távolsága legfeljebb az átló hossza, $\sqrt{1^2+1^2}=\sqrt2$. Tehát van két pont, amelyek távolsága legfeljebb $\sqrt2$.`,
      diag: [[R`Nem jutott eszembe, mik legyenek a skatulyák.`, "modszer"], [R`Nem tudtam a maximális távolságot indokolni.`, "peldak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Bizonyítsd teljes indukcióval: $1\cdot2+2\cdot3+\dots+n(n+1)=\dfrac{n(n+1)(n+2)}3$ minden $n\in\mathbb N^+$-ra.`,
      hints: [R`Kezdőlépés: $n=1$-re mindkét oldal 2.`, R`A lépésben a bal oldalhoz $(k+1)(k+2)$ adódik.`, R`Emeld ki $(k+1)(k+2)$-t: $\frac{k(k+1)(k+2)}3+(k+1)(k+2)=(k+1)(k+2)\left(\frac k3+1\right)$.`],
      sol: R`Kezdőlépés: $n=1$: bal oldal $1\cdot2=2$, jobb oldal $\frac{1\cdot2\cdot3}3=2$ ✓. Feltevés: $1\cdot2+\dots+k(k+1)=\frac{k(k+1)(k+2)}3$. Lépés: $1\cdot2+\dots+k(k+1)+(k+1)(k+2)=\frac{k(k+1)(k+2)}3+(k+1)(k+2)=(k+1)(k+2)\cdot\frac{k+3}3=\frac{(k+1)(k+2)(k+3)}3$, ami éppen az állítás $n=k+1$-re. A teljes indukció elve szerint minden $n\in\mathbb N^+$-ra igaz.`,
      diag: [[R`Nem tudtam összevonni a két tagot.`, "peldak"], [R`Nem írtam le, mit kell belátni $k+1$-re.`, "modszer"], [R`Kihagytam a kezdőlépést vagy a következtetést.`, "hibak"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 1. témakör (2. rész): kombinatorika, binomiális tétel, gráfok */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"kombinatorika": {
  learn: {
    aims: [R`három kérdéssel eldönteni, melyik képlet kell: mindet rendezem vagy kiválasztok? számít a sorrend? lehet ismétlés?`, R`a permutáció, variáció és kombináció képleteit alkalmazni, és emelt szinten bizonyítani;`, R`összetett feladatokat lépésekre (szorzás) vagy esetekre (összeadás) bontani;`, R`a komplementer módszert használni „legalább egy” típusú kérdéseknél.`],
    exam: R`Kombinatorika szinte minden írásbeliben van, önállóan vagy valószínűség-számítás részeként. A hibák többsége nem számolási, hanem modellezési: rossz döntés arról, számít-e a sorrend, vagy egy eset kétszer számolása.`
  },
  plain: R`<p>A kombinatorika a „hányféleképpen?” kérdésekre felel. Mielőtt bármilyen képletet használnál, három kérdést tegyél fel:</p><ol><li><strong>Mindet sorba rendezem, vagy csak néhányat választok?</strong></li><li><strong>Számít a sorrend?</strong> Ha felcserélek két kiválasztottat, más esetet kapok? (Dobogó: igen. Bizottság: nem.)</li><li><strong>Lehet ismétlés?</strong> (PIN-kód számjegyei: igen. Emberek: nem.)</li></ol><p>A legtöbb feladat lépésekre bontható. Ha egy döntés több lépésből áll („és”), a lehetőségek számát <strong>szorozzuk</strong>. Ha egymást kizáró esetekre bontjuk („vagy”), <strong>összeadjuk</strong>.</p>`,
  notation: [[R`$n!$`, R`$n$ faktoriális: $1\cdot2\cdots n$; $0!=1$`], [R`$P_n$`, R`$n$ különböző elem sorrendjeinek száma ($=n!$)`], [R`$V_n^k$`, R`$n$ elemből $k$ kiválasztása sorrenddel (variáció)`], [R`$C_n^k=\binom nk$`, R`$n$ elemből $k$ kiválasztása sorrend nélkül; olvasd: „$n$ alatt a $k$”`], [R`$n^k$`, R`ismétléses variáció: $k$ helyre egyenként $n$-féle választás`], [R`$\frac{n!}{k_1!\cdots k_r!}$`, R`ismétléses permutáció: $k_i$ egyforma elem csoportjai`]],
  choose: [
    [R`minden elemet sorba rendezünk (ültetés, betűk sorrendje)`, R`permutáció: $n!$; egyforma elemeknél $\frac{n!}{k_1!\cdots k_r!}$`, R`az egyforma elemek cseréje nem ad új esetet`],
    [R`kiválasztunk, és a szerepek különböznek (tisztségek, dobogó, kód)`, R`variáció: $\frac{n!}{(n-k)!}=n(n-1)\cdots(n-k+1)$`, R`egy elem csak egyszer`],
    [R`kiválasztunk, a sorrend nem számít (bizottság, lottó, kártyalapok)`, R`kombináció: $\binom nk$`, R`$\binom nk=\binom n{n-k}$`],
    [R`helyek, ahová ugyanazok az elemek többször is kerülhetnek (PIN, totó, kódok)`, R`ismétléses variáció: $n^k$`, R`ha van tiltott elem (első jegy nem 0), azt külön kezeld`],
    [R`„legalább egy”, „nem mind”`, R`komplementer: összes − kedvezőtlen`, R`a kedvezőtlen eset legyen pontosan a tagadás`],
    [R`„egymás mellett” / „nem egymás mellett”`, R`összeragasztás blokká / „rések” módszere`, R`a blokkon belüli sorrendet szorozd`]
  ],
  notWhen: [R`A kombinációs képlet nem jó, ha a kiválasztottak különböző szerepet kapnak – ilyenkor variáció kell (vagy kombináció szorozva a szerepek kiosztásával).`, R`Az $n^k$ nem jó, ha egy elem nem ismétlődhet.`],
  steps: [
    [R`Tisztázd, mi egy eset`, R`<p>Írj fel egy-két konkrét esetet (pl. „Anna–Béla–Cili mint elnök–titkár–pénztáros”). Ebből látszik, számít-e a sorrend.</p>`],
    [R`Tedd fel a három kérdést`, R`<p>Mind vagy néhány? Sorrend? Ismétlés? A válaszok kijelölik a képletet a Tananyag „Mikor melyik módszer” táblázatából.</p>`],
    [R`Bontsd lépésekre vagy esetekre`, R`<p>Lépések („először…, aztán…”) → szorzás. Kizáró esetek („vagy 0-ra végződik, vagy 2-re…”) → összeadás. Különleges helyekkel (első jegy, végződés) kezdd, mert ott van megkötés.</p>`],
    [R`Gondold végig a komplementert`, R`<p>„Legalább egy” kérdésnél általában egyszerűbb az „egy sem” eseteit megszámolni, és kivonni az összesből.</p>`],
    [R`Számolj, és ellenőrizz`, R`<p>Kis esetre írd fel az összes lehetőséget, vagy számold ki másik úton is (pl. variáció = kombináció $\cdot\,k!$).</p>`]
  ],
  exMeta: [
    { goal: R`A választások száma (a) sorrend nélkül, (b) különböző tisztségekkel.`, data: R`$n=20$ fő, $k=3$ kiválasztott.`, why: R`(a) a küldöttség tagjai egyenrangúak → kombináció; (b) a tisztségek különböznek → variáció.`, check: R`(b) $=$ (a) $\cdot\,3!$, hiszen egy küldöttség tagjai $3!$-féleképpen kaphatják meg a tisztségeket ✓.` },
    { goal: R`A legalább egy 7-est tartalmazó négyjegyű számok száma.`, data: R`Négyjegyű szám: első jegy 1–9, a többi 0–9.`, why: R`„Legalább egy 7-es” sok esetre bomlana (egy, kettő, három, négy 7-es), ezért a komplementert számoljuk: egyik jegy sem 7.`, check: R`Közvetlenül is megszámolható esetekre bontva: pontosan egy 7-es: 2673, kettő: 459, három: 35, négy: 1; összesen 3168 ✓.` },
    { goal: R`A MATEMATIKA szó betűinek sorrendjei, és azok, amelyekben a két T szomszédos.`, data: R`10 betű; M: 2, A: 3, T: 2, E, I, K: 1–1.`, why: R`Minden betűt sorba rendezünk, de vannak egyforma betűk → ismétléses permutáció. A „szomszédos” feltételt összeragasztással kezeljük.`, check: R`Arány: $\frac{30\,240}{151\,200}=0{,}2$, és valóban: a 10 hely közül két szomszédos helypár $9$-féle, az összes helypár $\binom{10}2=45$; $\frac9{45}=0{,}2$ ✓.` },
    { goal: R`A $\binom nk=\frac{n!}{k!(n-k)!}$ képlet bizonyítása.`, data: R`$V_n^k=\frac{n!}{(n-k)!}$ (sorrendes kiválasztás).`, why: R`Kétféle számolás ugyanarra a halmazra (a sorrendes kiválasztásokra): ha két úton számoljuk meg ugyanazt, a két eredmény egyenlő.`, check: R`$n=4$, $k=2$: $\binom42=6$ (AB, AC, AD, BC, BD, CD), és $\frac{4!}{2!\,2!}=6$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Kiválasztás és szerepkiosztás egyszerre",
      q: R`Egy 12 fős keretből 5 fős kezdőcsapatot választanak, és a kezdők közül egy csapatkapitányt is kijelölnek. Hányféleképpen lehetséges ez?`,
      goal: R`A (kezdőcsapat, kapitány) párok száma.`,
      data: R`$n=12$; 5 egyenrangú kezdő, közülük 1 kapitány.`,
      why: R`Két lépésből áll a döntés: előbb kiválasztjuk a kezdőket (sorrend nélkül), aztán közülük a kapitányt. A lépések lehetőségeit szorozzuk.`,
      steps: [R`Kezdőcsapat: $\binom{12}5=\frac{12\cdot11\cdot10\cdot9\cdot8}{5\cdot4\cdot3\cdot2\cdot1}=792$.`, R`Kapitány a kezdők közül: 5-féle.`, R`Szorzási szabály: $792\cdot5=3960$.`],
      check: R`Másik sorrendben: előbb a kapitány (12-féle), majd mellé a többi 4 kezdő a maradék 11-ből: $12\cdot\binom{11}4=12\cdot330=3960$ ✓.`,
      ans: R`3960-féleképpen.` }
  ],
  mistakeWhy: [
    [R`A sorrend számít-e kérdés dönti el, hogy variáció vagy kombináció kell; rossz döntésnél $k!$-szoros eltérés lesz.`, R`Írj fel két konkrét esetet, amelyek csak a sorrendben különböznek, és döntsd el, ugyanannak számítanak-e.`],
    [R`A 0-val kezdődő „négyjegyű szám” valójában háromjegyű.`, R`Az első jeggyel kezdd a számolást, és írd le: „első jegy: 9-féle (1–9)”.`],
    [R`Az „egy, kettő, három…” esetek összeszámolásánál könnyű egy esetet kihagyni vagy kétszer számolni.`, R`„Legalább egy” → számold a komplementert: „egy sem”.`],
    [R`Az egyforma betűk felcserélése ugyanazt a szót adja, ezért $n!$ ezeket többször számolja.`, R`Minden egyforma csoport faktoriálisával ossz.`]
  ],
  sumTable: [[R`mind sorba`, R`$n!$ / $\frac{n!}{k_1!\cdots}$`, R`egyforma elemek?`], [R`kiválasztás, sorrend számít`, R`$\frac{n!}{(n-k)!}$`, R`ismétlés nélkül`], [R`kiválasztás, sorrend nem számít`, R`$\binom nk$`, R`–`], [R`ismétlés megengedett, sorrend számít`, R`$n^k$`, R`–`], [R`„legalább egy”`, R`összes − „egy sem”`, R`–`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem jutott eszembe az összeragasztás.`, "modszer"], [R`Elfelejtettem, hogy a két barát helyet cserélhet.`, "hibak"]] },
    { t: 3, pts: 3, diag: [[R`Nem a komplementerrel számoltam.`, "modszer"], [R`Variációt használtam kombináció helyett.`, "hibak"]] },
    { t: 6, pts: 5, diag: [[R`Nem bontottam esetekre a végződés szerint.`, "modszer"], [R`Megengedtem a 0-t az első helyen.`, "hibak"]] },
    { t: 7, pts: 5, diag: [[R`Nem láttam, hogy egy út egy betűsorozat.`, "peldak"], [R`A két szakasz útjait összeadtam szorzás helyett.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`4 lány és 5 fiú sorba áll. Hányféleképpen tehetik meg, ha két lány nem állhat egymás mellett?`,
      hints: [R`Állítsd sorba először a fiúkat.`, R`5 fiú között és a két szélen összesen 6 „rés” van; a lányok ezek közül 4 különbözőbe állhatnak.`],
      sol: R`A fiúk sorrendje $5!=120$. Az 5 fiú 6 rést határoz meg (két szélső és 4 belső). A 4 lány 4 különböző résbe áll, és a sorrend számít: $6\cdot5\cdot4\cdot3=360$. Összesen $120\cdot360=43\,200$.`,
      diag: [[R`Nem jutott eszembe a rések módszere.`, "modszer"], [R`A lányok sorrendjét nem vettem figyelembe.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Hány olyan ötjegyű szám van, amelyben pontosan két 3-as számjegy szerepel?`,
      hints: [R`Bontsd két esetre: az első jegy 3-as, vagy nem 3-as.`, R`Ha az első jegy 3-as: a másik 3-as helye 4-féle, a maradék 3 jegy 9-féle (nem 3).`, R`Ha az első jegy nem 3-as: az első jegy 8-féle (nem 0, nem 3), a két 3-as helye $\binom42$-féle, a maradék 2 jegy 9-féle.`],
      sol: R`1. eset (első jegy 3): a második 3-as helye $4$-féle, a többi 3 hely $9^3=729$-féle: $4\cdot729=2916$. 2. eset (első jegy nem 3): első jegy 8-féle, a két 3-as helye $\binom42=6$-féle, a maradék két hely $9^2=81$-féle: $8\cdot6\cdot81=3888$. Összesen $2916+3888=6804$.`,
      diag: [[R`Nem bontottam esetekre az első jegy szerint.`, "modszer"], [R`Megengedtem a 0-t az első helyen.`, "hibak"], [R`A „nem 3-as” jegyek számát rosszul vettem (10 vagy 8).`, "hibak"]] }
  ]
},

"binomialis-tetel": {
  learn: {
    aims: [R`az $(a+b)^n$ kifejezést kifejteni a Pascal-háromszög vagy a binomiális együtthatók segítségével;`, R`egy kifejtés adott tagját vagy együtthatóját (pl. konstans tag, $x^5$ együtthatója) meghatározni;`, R`a Pascal-háromszög tulajdonságait (szimmetria, képzési szabály, sorösszeg) használni és igazolni.`],
    exam: R`Emelt szinten tipikus rövid feladat egy együttható kiszámítása vagy egy binomiális együtthatós összeg értéke. A szóbeli 23. tételéhez is tartozik.`
  },
  plain: R`<p>Ha egy kéttagú összeget hatványozunk, például $(a+b)^3=(a+b)(a+b)(a+b)$, minden zárójelből vagy $a$-t, vagy $b$-t választunk, és ezeket összeszorozzuk. Az $a^2b$ tag annyiszor jön ki, ahányféleképpen kiválaszthatjuk azt az egy zárójelet, amelyből $b$-t veszünk: $\binom31=3$-szor.</p><p>Általában az $a^{n-k}b^k$ tag együtthatója $\binom nk$ – ahányféleképpen az $n$ zárójel közül kiválasztható az a $k$, amelyikből $b$-t veszünk. Ezek az együtthatók a <strong>Pascal-háromszög</strong> sorai.</p>`,
  notation: [[R`$\binom nk$`, R`binomiális együttható, $\frac{n!}{k!(n-k)!}$`], [R`$\sum_{k=0}^n$`, R`összegzés $k=0$-tól $k=n$-ig`], [R`$T_{k+1}$`, R`a kifejtés $(k+1)$-edik tagja: $\binom nka^{n-k}b^k$`], [R`$a$, $b$`, R`a zárójel két tagja – előjellel együtt (pl. $(x-2)^4$-ben $b=-2$)`], [R`$n$`, R`a kitevő; a kifejtésnek $n+1$ tagja van`]],
  choose: [
    [R`teljes kifejtés kis $n$-re ($n\le6$)`, R`Pascal-háromszög sora, majd a hatványok`, R`a negatív tagot zárójelben hatványozd`],
    [R`egy adott tag vagy együttható (pl. $x^3$, konstans)`, R`általános tag $\binom nka^{n-k}b^k$, a kitevőre egyenlet`, R`$k$ egész, $0\le k\le n$`],
    [R`binomiális együtthatók összege`, R`$(1+1)^n$ és $(1-1)^n$ kifejtése`, R`$\sum\binom nk=2^n$`],
    [R`közelítő számolás, pl. $1{,}02^6$`, R`$(1+x)^n\approx1+nx+\binom n2x^2$`, R`kis $|x|$ esetén`]
  ],
  notWhen: [R`Ha a $k$-ra kapott egyenletnek nincs $0$ és $n$ közötti egész megoldása, akkor nincs ilyen tag (az együttható 0).`],
  steps: [
    [R`Azonosítsd $a$-t, $b$-t és $n$-et`, R`<p>Előjellel együtt: $(2x-3)^5$-ben $a=2x$, $b=-3$, $n=5$.</p>`],
    [R`Írd fel az általános tagot`, R`<p>$T_{k+1}=\binom nka^{n-k}b^k$. Ha $b$-ben $x$ szerepel tört alakban, írd hatványként: $\frac1x=x^{-1}$.</p>`],
    [R`Gyűjtsd össze $x$ kitevőjét`, R`<p>A hatványozás azonosságaival egyetlen kitevővé: pl. $(x^2)^{9-k}\cdot(x^{-1})^k=x^{18-3k}$.</p>`],
    [R`Oldd meg a feltételt $k$-ra`, R`<p>Konstans tag: kitevő $=0$; $x^5$-ös tag: kitevő $=5$. Ellenőrizd, hogy $k$ egész és $0\le k\le n$.</p>`],
    [R`Számold ki az együtthatót`, R`<p>$\binom nk$ szorozva $a$ és $b$ számszorzóinak megfelelő hatványaival (az előjellel együtt).</p>`]
  ],
  exMeta: [
    { goal: R`$(x-2)^4$ teljes kifejtése.`, data: R`$n=4$, $a=x$, $b=-2$; a Pascal-háromszög 4. sora: 1, 4, 6, 4, 1.`, why: R`Kis kitevőnél a Pascal-háromszögből gyorsan leolvashatók az együtthatók.`, check: R`$x=1$ helyettesítés: $(1-2)^4=1$ és $1-8+24-32+16=1$ ✓.` },
    { goal: R`$\left(x^2+\frac1x\right)^9$ kifejtésének konstans tagja.`, data: R`$a=x^2$, $b=x^{-1}$, $n=9$; általános tag $\binom9kx^{18-3k}$.`, why: R`A teljes kifejtés 10 tagból állna; az általános tag kitevőjéből közvetlenül megkapjuk a keresett $k$-t.`, check: R`$k=6$ egész és $0\le6\le9$ ✓; $\binom96=84$.` },
    { goal: R`A Pascal-háromszög képzési szabályának igazolása.`, data: R`$\binom nk=\frac{n!}{k!(n-k)!}$; közös nevező: $(k+1)!(n-k)!$.`, why: R`Két törtet összeadva közös nevezőre hozunk, és a számlálót kiemeléssel egyszerűsítjük.`, check: R`$n=4$, $k=1$: $\binom41+\binom42=4+6=10=\binom52$ ✓.` }
  ],
  exAdd: [
    { extra: true, lvl: "kozep", title: "Közelítés a binomiális tétellel",
      q: R`Számítsd ki $1{,}02^6$ közelítő értékét a binomiális tétel első három tagjával! Mekkora a következő (4.) tag, és ez mit mond a pontosságról?`,
      goal: R`$1{,}02^6$ közelítése és a hiba becslése.`,
      data: R`$1{,}02^6=(1+0{,}02)^6$; $a=1$, $b=0{,}02$, $n=6$.`,
      why: R`Ha $b$ kicsi, a $b^k$ hatványai gyorsan csökkennek, ezért az első néhány tag jól közelíti az egészet. (Így becsülhetők gyorsan a kamatos kamat jellegű hatványok is.)`,
      steps: [R`$(1+0{,}02)^6=\binom60+\binom61\cdot0{,}02+\binom62\cdot0{,}02^2+\binom63\cdot0{,}02^3+\dots$`, R`Első három tag: $1+6\cdot0{,}02+15\cdot0{,}0004=1+0{,}12+0{,}006=1{,}126$.`, R`A 4. tag: $\binom63\cdot0{,}02^3=20\cdot0{,}000008=0{,}00016$.`, R`A további tagok még kisebbek, így a közelítés hibája kb. $0{,}0002$.`],
      check: R`Számológéppel: $1{,}02^6=1{,}126162\ldots$; a közelítés valóban kb. $0{,}00016$-tal kisebb ✓.`,
      ans: R`$1{,}02^6\approx1{,}126$; a hiba kb. $0{,}00016$.` }
  ],
  mistakeWhy: [
    [R`A $b$ a zárójel második tagja előjellel együtt, így páratlan $k$-nál negatív lesz a tag.`, R`Írd fel külön: $a=\dots$, $b=\dots$ (előjellel), és zárójelben hatványozz.`],
    [R`A számozás $k=0$-val indul, ezért a $k$-hoz tartozó tag sorszáma $k+1$.`, R`„Hányadik tag?” kérdésnél mindig $k+1$-et válaszolj.`],
    [R`$\frac1x=x^{-1}$, tehát $\left(\frac1x\right)^k=x^{-k}$, nem $x^k$.`, R`Minden tört alakú $x$-et írj át negatív kitevős hatványra az elején.`]
  ],
  sumTable: [[R`teljes kifejtés`, R`Pascal-háromszög sora`, R`előjelek!`], [R`adott tag`, R`$\binom nka^{n-k}b^k$, kitevőre egyenlet`, R`$0\le k\le n$ egész`], [R`együtthatók összege`, R`$(1+1)^n=2^n$`, R`–`], [R`közelítés`, R`$1+nx+\binom n2x^2$`, R`kis $x$`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem tudtam a Pascal-háromszög képzési szabályát.`, "fogalmak"]] },
    { t: 4, pts: 3, diag: [[R`A $2x$-ből csak az $x$-et hatványoztam.`, "hibak"], [R`Nem tudtam felírni az általános tagot.`, "modszer"]] },
    { t: 6, pts: 4, diag: [[R`Nem jutott eszembe a $(1-1)^{10}$.`, "peldak"], [R`Nem értem, miért esnek ki a páratlan indexű tagok.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Mennyi $x^4$ együtthatója az $\left(x-\dfrac2x\right)^8$ kifejtésében?`,
      hints: [R`$a=x$, $b=-2x^{-1}$, $n=8$.`, R`Általános tag: $\binom8kx^{8-k}(-2)^kx^{-k}=\binom8k(-2)^kx^{8-2k}$.`, R`$8-2k=4$-ből $k=2$.`],
      sol: R`Általános tag: $\binom8k(-2)^kx^{8-2k}$. $x^4$: $8-2k=4$, $k=2$. Együttható: $\binom82\cdot(-2)^2=28\cdot4=112$. (Ez a 3. tag.)`,
      diag: [[R`A $-\frac2x$ hatványozásánál elrontottam az előjelet vagy a kitevőt.`, "hibak"], [R`Nem tudtam felírni az általános tagot.`, "modszer"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Határozd meg a $11^{10}$ utolsó két számjegyét a binomiális tétel segítségével (számológép nélkül)!`,
      hints: [R`$11^{10}=(10+1)^{10}$.`, R`A $10^2$-t vagy nagyobb hatványt tartalmazó tagok 100-zal oszthatók.`],
      sol: R`$11^{10}=(1+10)^{10}=1+\binom{10}1\cdot10+\binom{10}2\cdot10^2+\dots$. A harmadik tagtól minden tag osztható 100-zal, ezért nem befolyásolja az utolsó két jegyet. $1+10\cdot10=101$, ennek utolsó két jegye 01. Tehát $11^{10}$ utolsó két számjegye 0 és 1. (Ellenőrzés: $11^{10}=25\,937\,424\,601$.)`,
      diag: [[R`Nem jutott eszembe $11=10+1$ felbontása.`, "modszer"], [R`Nem láttam, mely tagok hagyhatók el.`, "peldak"]] }
  ]
},

"grafok": {
  learn: {
    aims: [R`hétköznapi helyzeteket (ismeretség, mérkőzés, úthálózat) gráffal modellezni;`, R`a fokszámösszeg tételével eldönteni, létezik-e egy gráf, és kiszámolni az élek számát;`, R`a teljes gráf és a fa élszámát használni;`, R`emelt szinten: a definíciókat (út, kör, fa, komplementer, izomorfia) pontosan kimondani és az alaptételeket bizonyítani.`],
    exam: R`Középszinten jellemzően egy-két rövid kérdés (mérkőzések, kézfogások száma, létezik-e gráf). Emelt szinten indoklást kérnek: miért nem létezik, miért van két azonos fokú pont, miért $n-1$ éle van egy fának.`
  },
  plain: R`<p>Egy gráf pontokból és vonalakból (élekből) áll. A pontok lehetnek emberek, városok, csapatok; az élek a kapcsolatok köztük. A <strong>fokszám</strong> megmondja, hány él indul ki egy pontból – például hány ismerőse van valakinek.</p>`,
  notation: [[R`$G$`, R`a gráf`], [R`$n$`, R`a pontok (csúcsok) száma`], [R`$e$ vagy $|E|$`, R`az élek száma`], [R`$\deg(v)$`, R`a $v$ pont fokszáma`], [R`$K_n$`, R`$n$ pontú teljes gráf`], [R`$\overline G$`, R`a $G$ egyszerű gráf komplementere`]],
  choose: [
    [R`„mindenki mindenkivel” (kézfogás, körmérkőzés)`, R`teljes gráf: $\binom n2=\frac{n(n-1)}2$ él`, R`egyszerű gráf`],
    [R`fokszámok adottak, „létezik-e?”`, R`fokszámösszeg paritása; egyszerű gráfban fok $\le n-1$`, R`páros összeg szükséges, de nem mindig elég`],
    [R`fokszámok adottak, élszám kell`, R`$e=\frac{\sum\deg}{2}$`, R`–`],
    [R`„bármely kettő között pontosan egy út”, körmentes összefüggő hálózat`, R`fa: $e=n-1$`, R`összefüggő és körmentes`],
    [R`„hány él hiányzik”, „hányan nem ismerik egymást”`, R`komplementer: $\binom n2-e$`, R`egyszerű gráfra`],
    [R`„van két egyforma…” egyszerű gráfban`, R`skatulyaelv a fokszámokra`, R`a 0 és $n-1$ nem lehet egyszerre`]
  ],
  notWhen: [R`A $\binom n2$ élszám csak egyszerű teljes gráfra igaz (többszörös élnél vagy hurokélnél nem).`, R`Az $n-1$ élszám csak fára igaz; összefüggő, de kört tartalmazó gráfnak több éle van.`],
  steps: [
    [R`Döntsd el, mi a pont és mi az él`, R`<p>Írd le szavakkal: „pont: ember; él: két ember ismeri egymást”. Ebből következik, hogy a gráf egyszerű-e.</p>`],
    [R`Rajzolj vázlatot`, R`<p>Kisebb esetekben a rajz azonnal megmutatja a szerkezetet; nagyobbaknál elég egy részlet.</p>`],
    [R`Írd fel a fokszámokat, és ellenőrizd a paritást`, R`<p>Páratlan fokszámösszeg → nincs ilyen gráf. Egyszerű gráfban egy fok sem lehet nagyobb $n-1$-nél.</p>`],
    [R`Számolj élszámot a megfelelő képlettel`, R`<p>$e=\frac{\sum\deg}2$; teljes gráfnál $\binom n2$; fánál $n-1$; komplementernél $\binom n2-e$.</p>`],
    [R`Létezésnél adj példát, nemlétezésnél indokot`, R`<p>Ha létezik, rajzolj egy konkrét gráfot, és számold meg rajta a fokokat. Ha nem, mondd ki, melyik feltétel sérül (paritás, fokszám-korlát, skatulyaelv).</p>`]
  ],
  exMeta: [
    { goal: R`A kézfogások száma.`, data: R`8 ember, mindenki mindenkivel pontosan egyszer.`, why: R`„Mindenki mindenkivel egyszer” → teljes gráf; az élszám kétféleképpen is számolható.`, check: R`A fokszámösszeg ($56$) és a $\binom82$ ugyanazt adja ✓.` },
    { goal: R`Két azonos fokszámú pont létezésének bizonyítása.`, data: R`$n$ pont, egyszerű gráf: a fokszám $0$ és $n-1$ közé esik.`, why: R`„Van kettő, amelyek…” → skatulyaelv. A kulcs, hogy a lehetséges értékek száma valójában csak $n-1$.`, check: R`Kis eset: 3 pontú út fokszámai 1, 2, 1 – valóban van két egyforma ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Hiányzó fokszám és egy példagráf",
      q: R`Egy 7 pontú egyszerű gráfnak 9 éle van. Hat pont fokszáma: 1, 2, 2, 3, 3, 4. Mennyi a hetedik pont fokszáma? Rajzolj egy ilyen gráfot!`,
      goal: R`A hiányzó fokszám és egy konkrét gráf.`,
      data: R`$e=9$, tehát $\sum\deg=18$; az ismert fokszámok összege $1+2+2+3+3+4=15$.`,
      why: R`A fokszámösszeg tétele azonnal megadja a hiányzó fokot; a létezést egy konkrét rajz igazolja.`,
      steps: [R`A hetedik pont fokszáma: $18-15=3$.`, R`Jelölje a pontokat: $A$ (4), $B$, $C$, $D$ (3–3–3), $E$, $F$ (2–2), $G$ (1).`, R`Élek: $AB$, $AC$, $AD$, $AE$, $BC$, $BF$, $CD$, $DF$, $EG$ – ez 9 él.`, R`Fokszámok ellenőrzése: $A$: 4; $B$: $A,C,F$ → 3; $C$: $A,B,D$ → 3; $D$: $A,C,F$ → 3; $E$: $A,G$ → 2; $F$: $B,D$ → 2; $G$: 1.`],
      check: R`A fokszámok összege $4+3+3+3+2+2+1=18=2\cdot9$ ✓, és nincs hurokél vagy többszörös él.`,
      ans: R`A hetedik pont foka 3; a fenti 9 élű gráf megfelel.` }
  ],
  mistakeWhy: [
    [R`Minden él két végpontjánál is számít a fokszámban, ezért az összeg kétszer tartalmaz minden élt.`, R`Mindig oszd el kettővel a fokszámösszeget.`],
    [R`A hurokél mindkét vége ugyanabban a pontban van, így két élvéget ad.`, R`Számold az élvégeket, ne az éleket.`],
    [R`A sétában ismétlődhet pont, az útban nem – a definíciók mást engednek meg.`, R`Útnál ellenőrizd, hogy minden pont legfeljebb egyszer szerepel.`],
    [R`Azonos pont- és élszámú gráfok szerkezete különbözhet (pl. 4 pontú csillag és 4 pontú út, mindkettő 3 éllel).`, R`Hasonlítsd össze a fokszámsorozatokat, és ha egyeznek, keress pontmegfeleltetést.`]
  ],
  sumTable: [[R`élszám a fokszámokból`, R`$\frac{\sum\deg}2$`, R`összeg páros`], [R`teljes gráf`, R`$\frac{n(n-1)}2$`, R`egyszerű`], [R`fa`, R`$n-1$ él`, R`összefüggő, körmentes`], [R`komplementer`, R`$\binom n2-e$`, R`egyszerű`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem ismertem fel a teljes gráfot.`, "modszer"]] },
    { t: 3, pts: 2, diag: [[R`Nem tudtam, mi a komplementer gráf.`, "fogalmak"]] },
    { t: 3, pts: 3, diag: [[R`Nem jutott eszembe a fokszámösszeg tétele.`, "fogalmak"], [R`Nem indokoltam meg a nemlétezést.`, "modszer"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam, honnan induljak.`, "peldak"], [R`Nem láttam, miért keletkezne kör.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Egy 10 pontú fában 4 elsőfokú pont van, a többi pont foka 2 vagy 3. Hány harmadfokú pont van?`,
      hints: [R`Hány éle van egy 10 pontú fának? Mennyi a fokszámösszeg?`, R`Legyen $t$ a harmadfokú pontok száma; a többi $6-t$ pont másodfokú.`],
      sol: R`A fának $10-1=9$ éle van, a fokszámösszeg $18$. A 4 levél $4$-et ad, a maradék 6 pont fokszámösszege $14$. Ha $t$ harmadfokú és $6-t$ másodfokú: $3t+2(6-t)=14$, ebből $t=2$. Tehát 2 harmadfokú pont van. (Ellenőrzés: $4\cdot1+4\cdot2+2\cdot3=18$ ✓.)`,
      diag: [[R`Nem tudtam a fa élszámát.`, "fogalmak"], [R`Nem írtam fel egyenletet.`, "modszer"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Hány páronként nem izomorf, 4 pontú, 3 élű egyszerű gráf van? Rajzold le őket, és indokold, hogy nem izomorfak!`,
      hints: [R`A fokszámösszeg 6. Milyen fokszámsorozatok jöhetnek szóba?`, R`Lehetséges: (3,1,1,1), (2,2,1,1), (2,2,2,0).`],
      sol: R`A fokszámösszeg $2\cdot3=6$. A lehetséges szerkezetek: (1) csillag: egy pont mindhárommal össze van kötve, fokszámok $3,1,1,1$; (2) út: $A$–$B$–$C$–$D$, fokszámok $2,2,1,1$; (3) háromszög és egy izolált pont, fokszámok $2,2,2,0$. Más nincs: egy 3 élű 4 pontú gráfban vagy van kör (akkor az csak háromszög lehet, és a 4. pont izolált), vagy körmentes, és akkor fa (3 él, 4 pont), ami csillag vagy út. A három gráf fokszámsorozata különböző, ezért páronként nem izomorfak. Tehát 3 ilyen gráf van.`,
      diag: [[R`Nem tudtam, mit jelent az izomorfia.`, "fogalmak"], [R`Kihagytam egy esetet.`, "peldak"], [R`Nem indokoltam, miért nincs több.`, "modszer"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 2. témakör (1. rész): arányosság, oszthatóság, számrendszerek, számhalmazok */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"arany-szazalek": {
  learn: {
    aims: [R`egymás utáni százalékos változásokat szorzóval kezelni;`, R`a végeredményből visszaszámolni az eredeti értéket;`, R`eldönteni, hogy két mennyiség egyenesen vagy fordítottan arányos, és ennek megfelelően számolni;`, R`megkülönböztetni a százalékot és a százalékpontot;`, R`keverési és munkavégzési feladatokat megoldani.`],
    exam: R`Az emelt szintű írásbeli szöveges feladatainak jó része árváltozással, kamattal, keveréssel vagy méretaránnyal indul. Ha a szorzós gondolkodás biztos, ezek a részpontok gyorsan és hibátlanul megszerezhetők.`
  },
  plain: R`<p>A százalék a „századrész”: $1\%=\frac1{100}$. A legbiztosabb módszer, ha minden százalékos változást <strong>szorzóval</strong> írunk le: ami 12%-kal nő, az az eredeti 112%-a lesz, tehát $1{,}12$-dal szorzódik; ami 8%-kal csökken, az $0{,}92$-vel.</p><p>Így az egymás utáni változásokat egyszerűen összeszorozzuk, és visszafelé is könnyű számolni: osztunk a szorzóval.</p>`,
  notation: [[R`$A$`, R`alap: amihez viszonyítunk (100%)`], [R`$p$`, R`százalékláb (a % jel előtti szám)`], [R`$É$`, R`százalékérték: $É=A\cdot\frac p{100}$`], [R`$q=1\pm\frac p{100}$`, R`szorzó (növekedési vagy csökkenési tényező)`], [R`$k$`, R`arányossági tényező: $y=kx$ vagy $xy=k$`], [R`százalékpont`, R`két százalékos érték különbsége`]],
  choose: [
    [R`„$p\%$-kal nő / csökken”`, R`szorzás $1+\frac p{100}$-zal, illetve $1-\frac p{100}$-zal`, R`mindig a pillanatnyi értékre vonatkozik`],
    [R`több egymás utáni változás`, R`a szorzók szorzata`, R`a százalékok nem adhatók össze`],
    [R`a változás utáni érték ismert, az eredeti kell`, R`osztás a szorzóval`, R`nem a százalék levonása`],
    [R`„hány százalékkal több / kevesebb, mint…”`, R`$\frac{\text{különbség}}{\text{alap}}\cdot100$`, R`az alap a „mint” utáni mennyiség`],
    [R`több munkás / gyorsabb gép → kevesebb idő`, R`fordított arányosság: a szorzat (munkásnap, km) állandó`, R`egyforma teljesítmény esetén`],
    [R`keverés`, R`a tiszta anyag mennyisége összeadódik: $c_1V_1+c_2V_2=c(V_1+V_2)$`, R`a koncentrációk nem adódnak össze`]
  ],
  notWhen: [R`A „hármasszabály” egyenes arányként csak akkor jó, ha a két mennyiség valóban egyenesen arányos.`, R`Százalékpontban megadott változást nem lehet szorzóként használni.`],
  steps: [
    [R`Keresd meg az alapot`, R`<p>Mihez viszonyítunk? „A 2026-os ár 8%-kal magasabb, mint a 2025-ös” → az alap a 2025-ös ár.</p>`],
    [R`Írd át a változásokat szorzókra`, R`<p>$+20\%\to1{,}2$; $-15\%\to0{,}85$; „háromszorosára nő” → $3$.</p>`],
    [R`Állítsd fel az egyenletet`, R`<p>Eredeti $\cdot\,q_1q_2\cdots=$ végső érték. Ha az eredeti ismeretlen, jelöld $x$-szel.</p>`],
    [R`Számolj, és csak a végén kerekíts`, R`<p>A szorzókat pontosan szorozd össze; a köztes kerekítés halmozódó hibát okoz.</p>`],
    [R`Fogalmazd meg és ellenőrizd a választ`, R`<p>Ha a teljes változás kérdés, a szorzóból vonj le 1-et: $0{,}96-1=-0{,}04$ → 4%-os csökkenés. Számolj vissza előre is.</p>`]
  ],
  exMeta: [
    { goal: R`A két változás együttes hatása százalékban.`, data: R`Szorzók: $+20\%\to1{,}2$, $-20\%\to0{,}8$.`, why: R`Egymás utáni változásoknál a második százalék már a megváltozott árra vonatkozik, ezért a szorzókat szorozzuk.`, check: R`Számpéldával: 1000 Ft → 1200 Ft → 960 Ft, ami 4%-kal kevesebb ✓.` },
    { goal: R`A nettó ár az áfás árból.`, data: R`Áfás ár $38\,100$ Ft, áfakulcs 27%, azaz szorzó $1{,}27$.`, why: R`Az áfát a nettó árra számolják, ezért a nettó ár az ismeretlen alap: visszafelé osztunk.`, check: R`$30\,000\cdot1{,}27=38\,100$ ✓.` },
    { goal: R`A teljes munka elkészülésének ideje.`, data: R`6 munkás 12 nap alatt; 4 nap után 8 munkás dolgozik.`, why: R`A munka mennyisége munkásnapban állandó; a létszám és az idő fordítottan arányos.`, check: R`Elvégzett munka: $6\cdot4+8\cdot6=24+48=72$ munkásnap ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Méretarány: hossz és terület",
      q: R`Egy turistatérkép méretaránya $1:25\,000$. (a) Két forrás távolsága a térképen 6,4 cm. Mekkora a valóságban? (b) Egy 2 km² területű tó mekkora a térképen?`,
      goal: R`(a) a valódi távolság km-ben; (b) a térképi terület cm²-ben.`,
      data: R`A hosszak aránya $1:25\,000$; a területek aránya ennek négyzete, $1:25\,000^2=1:625\,000\,000$. $1\text{ km}=100\,000\text{ cm}$.`,
      why: R`A térképi és valódi hossz egyenesen arányos. A terület két hossz szorzata, ezért a területarány a hosszarány négyzete.`,
      steps: [R`(a) $6{,}4\cdot25\,000=160\,000$ cm $=1{,}6$ km.`, R`(b) $2\text{ km}^2=2\cdot(100\,000\text{ cm})^2=2\cdot10^{10}\text{ cm}^2$.`, R`Térképen: $\dfrac{2\cdot10^{10}}{6{,}25\cdot10^8}=32$ cm².`],
      check: R`Egy $1\text{ km}\times1\text{ km}$-es négyzet a térképen $4\text{ cm}\times4\text{ cm}=16$ cm²; 2 km² tehát 32 cm² ✓.`,
      ans: R`(a) 1,6 km; (b) 32 cm².` }
  ],
  mistakeWhy: [
    [R`A második változás alapja már a megváltozott érték, nem az eredeti.`, R`Írd fel a szorzókat, és szorozd össze őket.`],
    [R`A százalékot a nettó (eredeti) árra számolták, a bruttó ár ennél nagyobb alap.`, R`Visszafelé mindig ossz a szorzóval.`],
    [R`A százalékpont két százalék különbsége, a százalékos változás egy arány.`, R`Kérdezd meg: két százalékérték különbsége kell (pont), vagy a változás aránya (%)?`],
    [R`Több munkás ugyanazt a munkát rövidebb idő alatt végzi el, ezért a szorzatuk állandó, nem a hányadosuk.`, R`Döntsd el előre: ha az egyik kétszeresére nő, a másik nő vagy csökken?`]
  ],
  sumTable: [[R`$p\%$ növekedés`, R`$\cdot\left(1+\frac p{100}\right)$`, R`–`], [R`$p\%$ csökkenés`, R`$\cdot\left(1-\frac p{100}\right)$`, R`–`], [R`visszaszámolás`, R`$:q$`, R`nem levonás`], [R`fordított arányosság`, R`$xy$ állandó`, R`egyforma teljesítmény`], [R`keverés`, R`$c_1V_1+c_2V_2=c(V_1+V_2)$`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem tudtam a szorzót felírni.`, "fogalmak"]] },
    { t: 4, pts: 3, diag: [[R`Összeadtam a százalékokat.`, "hibak"], [R`Nem tudtam a hatványokat kezelni.`, "modszer"]] },
    { t: 7, pts: 5, diag: [[R`Nem láttam, hogy a tiszta alkohol mennyisége állandó.`, "modszer"], [R`A koncentrációkat adtam össze.`, "hibak"], [R`Nem tudtam felírni az egyenletet.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Egy bolt a beszerzési árra 30% árrést tesz, majd egy akcióban az így kapott árat 20%-kal csökkenti. Hány százalékkal tér el az akciós ár a beszerzési ártól?`,
      hints: [R`Szorzók: $1{,}3$ és $0{,}8$.`],
      sol: R`$1{,}3\cdot0{,}8=1{,}04$. Az akciós ár 4%-kal magasabb a beszerzési árnál.`,
      diag: [[R`Kivontam: $30\%-20\%=10\%$.`, "hibak"], [R`Nem tudtam, mi az alap.`, "modszer"]] },
    { lvl: 3, t: 5, pts: 4, q: R`Egy termék árát kétszer egymás után ugyanannyi százalékkal csökkentették, és így összesen 19%-kal lett olcsóbb. Hány százalékos volt egy-egy csökkentés?`,
      hints: [R`Legyen a szorzó $q=1-\frac p{100}$; ekkor $q^2=0{,}81$.`],
      sol: R`$q^2=0{,}81$, és mivel $q>0$, $q=0{,}9$. Tehát $p=10$: mindkét alkalommal 10%-kal csökkentették. (A negatív gyök, $-0{,}9$, értelmetlen szorzó.) Ellenőrzés: $0{,}9\cdot0{,}9=0{,}81$ ✓. Figyelem: nem $9{,}5\%$!`,
      diag: [[R`A 19%-ot elfeleztem.`, "hibak"], [R`Nem tudtam egyenletet felírni a szorzóra.`, "modszer"]] }
  ]
},

"oszthatosag": {
  learn: {
    aims: [R`prímtényezőkre bontani, és ebből lnko-t, lkkt-t és az osztók számát meghatározni;`, R`az oszthatósági szabályokat használni, és összetett osztót relatív prím tényezőkre bontani;`, R`lnko- és lkkt-feladatokat felismerni szöveges helyzetekben;`, R`emelt szinten: oszthatósági állításokat bizonyítani (szorzattá alakítás, maradékok szerinti esetek).`],
    exam: R`Számelméleti feladat az emelt írásbelin rendszeresen van: osztók száma, ismeretlen számjegy, oszthatóság bizonyítása. A szóbelin a 3. tétel (számelmélet alaptétele, végtelen sok prím) tartozik ide.`
  },
  plain: R`<p>Minden 1-nél nagyobb egész szám prímszámok szorzatára bontható – ez a számok „építőkocka-készlete”, és egyértelmű.</p>`,
  notation: [[R`$a\mid b$`, R`$a$ osztója $b$-nek (van $k\in\mathbb Z$, hogy $b=ka$)`], [R`$(a;b)$`, R`legnagyobb közös osztó (lnko)`], [R`$[a;b]$`, R`legkisebb közös többszörös (lkkt)`], [R`$p_1^{\alpha_1}\cdots p_r^{\alpha_r}$`, R`prímtényezős felbontás: $p_i$ prímek, $\alpha_i$ kitevők`], [R`$d(n)$`, R`$n$ pozitív osztóinak száma`], [R`$n=3k+r$`, R`maradékos alak: $k$ egész, $r\in\{0;1;2\}$`]],
  choose: [
    [R`„egyszerre”, „legközelebb újra együtt”`, R`legkisebb közös többszörös`, R`–`],
    [R`„a lehető legnagyobb egyforma részekre”, „maradék nélkül szétosztani”`, R`legnagyobb közös osztó`, R`–`],
    [R`osztók száma, páros / négyzetszám osztók`, R`prímtényezős felbontás, $(\alpha_1+1)\cdots(\alpha_r+1)$`, R`megszorításnál a kitevők választását szűkítsd`],
    [R`ismeretlen számjegy, „osztható 12-vel / 15-tel / 36-tal”`, R`bontás relatív prím tényezőkre + szabályok`, R`$4\cdot6$ nem jó a 24-hez, mert nem relatív prímek`],
    [R`„bizonyítsd, hogy minden $n$-re $m\mid f(n)$”`, R`szorzattá alakítás (szomszédos számok), maradékos esetek, vagy indukció`, R`minden maradékosztályt vizsgálj`]
  ],
  notWhen: [],
  steps: [
    [R`Bonts prímtényezőkre`, R`<p>Kis prímekkel (2, 3, 5, 7, …) sorban osztva; a felbontást kitevős alakban írd fel.</p>`],
    [R`Olvasd ki a keresett mennyiséget`, R`<p>lnko: közös prímek, kisebb kitevő. lkkt: minden prím, nagyobb kitevő. Osztók száma: $(\alpha_i+1)$-ek szorzata.</p>`],
    [R`Összetett osztónál bonts relatív prím tényezőkre`, R`<p>$12=3\cdot4$, $36=4\cdot9$, $60=3\cdot4\cdot5$. Mindegyikre külön szabályt alkalmazz.</p>`],
    [R`Bizonyításnál válassz eszközt`, R`<p>Szorzattá alakítás (pl. $n^3-n=(n-1)n(n+1)$), szomszédos számok tulajdonságai (két szomszédos között mindig van páros; háromból egyik osztható 3-mal), vagy maradék szerinti esetek ($n=5k,5k+1,\dots$).</p>`],
    [R`Ellenőrizz`, R`<p>$(a;b)\cdot[a;b]=ab$; számjegyfeladatnál ellenőrizd a kapott számot osztással.</p>`]
  ],
  exMeta: [
    { goal: R`A legközelebbi közös indulás ideje.`, data: R`$12=2^2\cdot3$, $18=2\cdot3^2$.`, why: R`A közös indulás ideje mindkét időköz többszöröse, és a legkisebb ilyen kell → lkkt.`, check: R`$36:12=3$ és $36:18=2$ egész ✓; kisebb közös többszörös nincs (12, 24 nem osztható 18-cal).` },
    { goal: R`A 360 pozitív osztóinak és páros osztóinak száma.`, data: R`$360=2^3\cdot3^2\cdot5^1$.`, why: R`Egy osztó minden prímből $0$-tól a kitevőig bármennyit tartalmazhat; páros osztónál a 2 kitevője legalább 1.`, check: R`Páratlan osztók: $1\cdot3\cdot2=6$ (1, 3, 5, 9, 15, 45), és $18+6=24$ ✓.` },
    { goal: R`$8\mid n^2-1$ igazolása minden páratlan $n$-re.`, data: R`$n^2-1=(n-1)(n+1)$; $n$ páratlan, így $n\pm1$ páros.`, why: R`Szorzattá alakítva látszik, hogy két szomszédos páros szám szorzatáról van szó, és ezek 2-es tényezői összeadódnak.`, check: R`$n=7$: $48=8\cdot6$ ✓; $n=9$: $80=8\cdot10$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Lnko szöveges feladatban",
      q: R`Egy iskolai rendezvényre 84 almát és 126 körtét osztanak szét egyforma csomagokba úgy, hogy minden csomagban ugyanannyi alma és ugyanannyi körte legyen, és semmi ne maradjon. Legfeljebb hány csomag készülhet, és mi lesz egy csomagban?`,
      goal: R`A csomagok legnagyobb lehetséges száma és egy csomag tartalma.`,
      data: R`$84=2^2\cdot3\cdot7$, $126=2\cdot3^2\cdot7$.`,
      why: R`A csomagok száma mindkét gyümölcsszám osztója kell legyen, és a legnagyobb ilyen kell → lnko.`,
      steps: [R`$(84;126)=2\cdot3\cdot7=42$.`, R`42 csomag készülhet.`, R`Egy csomagban $84:42=2$ alma és $126:42=3$ körte.`],
      check: R`$42\cdot2=84$ és $42\cdot3=126$ ✓; több csomag nem lehet, mert 42-nél nagyobb közös osztó nincs.`,
      ans: R`42 csomag, mindegyikben 2 alma és 3 körte.` }
  ],
  mistakeWhy: [
    [R`A prímszám definíciója pontosan két pozitív osztót kíván; az 1-nek csak egy van.`, R`Az 1 se nem prím, se nem összetett – ez a számelmélet alaptételének egyértelműségéhez is kell.`],
    [R`A közös osztóban egy prím csak annyiszor lehet, ahányszor mindkét számban megvan.`, R`lnko → kisebb kitevő, lkkt → nagyobb kitevő.`],
    [R`A 4 és a 6 közös 2-es tényezője miatt a 12 már osztható mindkettővel, de 24-gyel nem.`, R`Csak relatív prím osztókat szorozz össze.`],
    [R`A 0 kitevő (a prím nem szerepel az osztóban) is egy lehetőség.`, R`Egy $p^\alpha$ tényezőből $\alpha+1$-féle választás van: $p^0,\dots,p^\alpha$.`]
  ],
  sumTable: [[R`„legközelebb együtt”`, R`lkkt: nagyobb kitevők`, R`–`], [R`„legnagyobb egyforma rész”`, R`lnko: kisebb kitevők`, R`–`], [R`osztók száma`, R`$\prod(\alpha_i+1)$`, R`prímtényezős alakból`], [R`összetett osztó`, R`relatív prím tényezők`, R`pl. $12=3\cdot4$`]],
  pMeta: [
    { t: 4, pts: 4, diag: [[R`A prímtényezős felbontás nem sikerült.`, "modszer"], [R`Összekevertem a kisebb és nagyobb kitevőt.`, "hibak"]] },
    { t: 4, pts: 3, diag: [[R`Nem bontottam 3-ra és 4-re.`, "modszer"], [R`Nem ismertem a 4-gyel való oszthatóság szabályát.`, "fogalmak"]] },
    { t: 7, pts: 5, diag: [[R`Nem tudtam, milyen alakú lehet a szám.`, "peldak"], [R`Nem a kisebb prímekre tettem a nagyobb kitevőt.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 4, q: R`Hány pozitív osztója van az $n=2^4\cdot3^2\cdot7$ számnak? Ezek közül hány négyzetszám?`,
      hints: [R`Osztók száma: $(4+1)(2+1)(1+1)$.`, R`Négyzetszám osztóban minden kitevő páros: a 2 kitevője 0, 2, 4; a 3-é 0, 2; a 7-é csak 0.`],
      sol: R`$d(n)=5\cdot3\cdot2=30$. Négyzetszám osztó: 2 kitevője $\{0;2;4\}$ (3-féle), 3 kitevője $\{0;2\}$ (2-féle), 7 kitevője $\{0\}$ (1-féle): $3\cdot2\cdot1=6$ négyzetszám osztó (1, 4, 16, 9, 36, 144).`,
      diag: [[R`Nem tudtam, mitől négyzetszám egy osztó.`, "fogalmak"], [R`Kihagytam a 0 kitevőt.`, "hibak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Bizonyítsd, hogy minden egész $n$-re $6\mid n^3+5n$!`,
      hints: [R`Írd át: $n^3+5n=(n^3-n)+6n$.`, R`$n^3-n=(n-1)n(n+1)$ három szomszédos egész szorzata.`],
      sol: R`$n^3+5n=(n^3-n)+6n=(n-1)n(n+1)+6n$. Három szomszédos egész között van páros és van 3-mal osztható, ezért a szorzatuk osztható 2-vel és 3-mal, és mivel ezek relatív prímek, 6-tal is. A $6n$ nyilván osztható 6-tal. Két 6-tal osztható szám összege is osztható 6-tal. Ellenőrzés: $n=2$: $8+10=18$ ✓.`,
      diag: [[R`Nem jutott eszembe az átírás.`, "modszer"], [R`Nem tudtam, miért osztható a szomszédos számok szorzata 6-tal.`, "peldak"], [R`Konkrét számokkal próbálkoztam bizonyítás helyett.`, "hibak"]] }
  ]
},

"szamrendszerek": {
  learn: {
    aims: [R`megérteni, mit jelent a helyiértékes írásmód tetszőleges alapban;`, R`10-es számrendszerből $n$ alapúba és vissza átváltani;`, R`emelt szinten: $n$ alapú számrendszerben írásban összeadni és kivonni;`, R`ismeretlen alapot egyenlettel meghatározni.`],
    exam: R`Rövid, jól pontozható feladat: átváltás, két szám összehasonlítása, vagy „melyik számrendszerben igaz…” típusú egyenlet.`
  },
  plain: R`<p>A 10-es számrendszerben a 352 azt jelenti: 3 százas, 5 tízes, 2 egyes. Más alapban ugyanez a gondolat, csak a „kötegek” mérete más: 5-ös számrendszerben egyesek, ötösök, huszonötösök, százhuszonötösök vannak.</p><p>Átváltásnál ezért vagy „szétszedjük” a számot ezekre a kötegekre (maradékos osztással), vagy visszafelé összerakjuk (szorzás és összeadás). Írásbeli összeadásnál pedig akkor van átvitel, amikor egy helyiértéken összegyűlik egy teljes köteg – $n$ alapban tehát $n$-nél, nem 10-nél.</p>`,
  notation: [[R`$\overline{a_k\dots a_1a_0}_n$`, R`$n$ alapú szám, jegyei $a_i\in\{0;1;\dots;n-1\}$`], [R`$n^i$`, R`az $i$-edik helyiérték (jobbról, 0-tól számozva)`], [R`$2304_5$`, R`az index jelzi az alapot; index nélkül 10-es számrendszer`]],
  choose: [
    [R`$n$ alapú számot 10-esbe`, R`jegyek · helyiértékek összege`, R`jobbról $n^0$-val kezdj`],
    [R`10-es számot $n$ alapúba`, R`ismételt maradékos osztás $n$-nel`, R`a maradékokat alulról felfelé`],
    [R`összeadás, kivonás $n$ alapban`, R`írásbeli művelet, átvitel / kölcsön $n$-nél`, R`ellenőrzés 10-esben`],
    [R`ismeretlen alap, „melyik számrendszerben igaz…”`, R`egyenlet $n$-re a helyiértékekből`, R`$n$ nagyobb a legnagyobb jegynél`],
    [R`2-es és 4-es (vagy 8-as) között`, R`a bináris jegyek kettesével (hármasával) csoportosítva`, R`$4=2^2$, $8=2^3$`]
  ],
  steps: [
    [R`Írd fel a helyiértékeket`, R`<p>$n^0=1$, $n^1$, $n^2$, … – amíg a szám nagyságrendjéig érsz.</p>`],
    [R`Válassz irányt`, R`<p>10-esbe: szorozz és adj össze. 10-esből: oszd el ismételten $n$-nel, és írd fel a maradékokat.</p>`],
    [R`Olvasd ki az eredményt`, R`<p>A maradékokat az utolsótól az elsőig olvasd. Minden jegy legyen kisebb $n$-nél.</p>`],
    [R`Műveletnél figyelj az átvitelre`, R`<p>Ha egy oszlop összege legalább $n$: írd le az $n$-nel csökkentett értéket, és vigyél 1-et. Kivonásnál a kölcsön $n$-et ér.</p>`],
    [R`Ellenőrizz 10-esben`, R`<p>Váltsd vissza az eredményt, és hasonlítsd össze a 10-esben elvégzett művelettel.</p>`]
  ],
  exMeta: [
    { goal: R`2026 felírása 7-es számrendszerben.`, data: R`Helyiértékek: $1,7,49,343$; $2401>2026$, így négyjegyű lesz.`, why: R`Ismételt maradékos osztás minden lépésben egy jegyet ad, a legkisebb helyiértéktől kezdve.`, check: R`Visszaváltva $1715+294+14+3=2026$ ✓.` },
    { goal: R`Két 5-ös számrendszerbeli szám összege 5-ös alakban.`, data: R`Az átvitel 5-nél történik.`, why: R`Az írásbeli összeadás algoritmusa minden alapban ugyanaz, csak a köteg mérete más.`, check: R`10-esben $486+224=710$ ✓.` },
    { goal: R`Két 6-os számrendszerbeli szám különbsége.`, data: R`A kölcsön 6-ot ér.`, why: R`Az írásbeli kivonás algoritmusa itt is működik, a kölcsönzéskor 6 egységet kapunk.`, check: R`10-esben $1155-377=778$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "2-es és 4-es számrendszer kapcsolata",
      q: R`Írd fel a 173-at 4-es és 2-es számrendszerben! Milyen kapcsolatot látsz a két alak között?`,
      goal: R`A 173 négyes és kettes alakja, és a kettő közti szabály.`,
      data: R`$4=2^2$; a 4-es helyiértékek: 1, 4, 16, 64; a 2-esek: 1, 2, 4, …, 128.`,
      why: R`Mivel $4=2^2$, minden 4-es jegy pontosan két bináris jegynek felel meg – ez gyors átváltást ad.`,
      steps: [R`4-es: $173:4=43$ m. 1; $43:4=10$ m. 3; $10:4=2$ m. 2; $2:4=0$ m. 2 → $2231_4$.`, R`2-es: $173=128+32+8+4+1$ → $10101101_2$.`, R`Csoportosítsd a bináris jegyeket jobbról kettesével: $10\,|\,10\,|\,11\,|\,01$.`, R`$10_2=2$, $10_2=2$, $11_2=3$, $01_2=1$ → $2231_4$.`],
      check: R`$2\cdot64+2\cdot16+3\cdot4+1=128+32+12+1=173$ ✓.`,
      ans: R`$173=2231_4=10101101_2$; a bináris jegyeket kettesével csoportosítva megkapjuk a 4-es jegyeket.` }
  ],
  mistakeWhy: [
    [R`Az első maradék az egyesek helyén álló jegy, tehát a szám végére kerül.`, R`Írd a maradékokat oszlopba, és alulról felfelé olvasd.`],
    [R`$n$ alapban a jegyek $0$-tól $n-1$-ig terjednek; az $n$ már egy „teljes köteg”.`, R`Ha $n$-et kapsz egy helyen, írj 0-t, és vigyél 1-et.`],
    [R`A 10-es átvitel a 10-es számrendszer sajátja.`, R`Írd fel a jobb szélre: „átvitel $n$-nél”, és minden oszlopnál nézd meg.`]
  ],
  sumTable: [[R`$n$ alapúból 10-esbe`, R`$\sum a_in^i$`, R`–`], [R`10-esből $n$ alapúba`, R`maradékos osztás, alulról felfelé`, R`–`], [R`művelet $n$ alapban`, R`átvitel/kölcsön $n$-nél`, R`ellenőrzés 10-esben`], [R`ismeretlen alap`, R`egyenlet $n$-re`, R`$n>$ legnagyobb jegy`]],
  pMeta: [
    { t: 3, pts: 2, diag: [[R`Rossz sorrendben olvastam a maradékokat.`, "hibak"]] },
    { t: 3, pts: 3, diag: [[R`Nem tudtam 10-esbe váltani.`, "modszer"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam egyenletet felírni az alapra.`, "modszer"], [R`Nem zártam ki a negatív vagy túl kicsi gyököt.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Végezd el 7-es számrendszerben a kivonást: $6543_7-2666_7$! Ellenőrizd 10-esben!`,
      hints: [R`Egyesek: $3-6$ nem megy, kölcsön: $10-6=4$ (7-esben a kölcsön 7-et ér: $3+7-6=4$).`, R`A következő oszlopokban is figyelj a kölcsönre.`],
      sol: R`Egyesek: $3+7-6=4$, kölcsön. Hetesek: $4-1=3$, $3-6$ nem megy: $3+7-6=4$, kölcsön. Negyvenkilences: $5-1=4$, $4-6$ nem megy: $4+7-6=5$, kölcsön. Háromszáznegyvenhármas: $6-1-2=3$. Eredmény: $3544_7$. Ellenőrzés: $6543_7=2334$, $2666_7=1028$, $2334-1028=1306$, és $3544_7=1029+245+28+4=1306$ ✓.`,
      diag: [[R`A kölcsönt 10-nek vettem.`, "hibak"], [R`Elfelejtettem levonni a kölcsönt a következő oszlopban.`, "peldak"]] },
    { lvl: 3, t: 5, pts: 4, q: R`Igazold, hogy bármely $n\ge3$ alapú számrendszerben $121_n$ négyzetszám! Melyik szám négyzete?`,
      hints: [R`Írd fel $121_n$ értékét: $1\cdot n^2+2\cdot n+1$.`, R`Ismerd fel a nevezetes azonosságot.`],
      sol: R`$121_n=n^2+2n+1=(n+1)^2$, ami az $n+1$ négyzete. $n\ge3$ kell, mert a 2-es jegy csak 2-nél nagyobb alapban szerepelhet. $n$ alapban az $n+1$ alakja $11_n$, tehát $121_n=(11_n)^2$ – ugyanaz, mint 10-esben a $11^2=121$.`,
      diag: [[R`Nem tudtam felírni az értékét $n$-nel.`, "modszer"], [R`Nem ismertem fel a teljes négyzetet.`, "peldak"]] }
  ]
},

"szamhalmazok": {
  learn: {
    aims: [R`a számhalmazokat ($\mathbb N$, $\mathbb Z$, $\mathbb Q$, $\mathbb Q^*$, $\mathbb R$) és kapcsolatukat ismerni;`, R`eldönteni, racionális vagy irracionális egy szám, és szakaszos tizedestörtet törtté alakítani;`, R`intervallummal, abszolútértékkel, normálalakkal és kerekítéssel biztosan dolgozni;`, R`emelt szinten: bizonyítani, hogy $\sqrt2$ irracionális, és érteni a műveleti zártságot.`],
    exam: R`Az első részben gyakori rövid kérdés (melyik halmazba tartozik, normálalak, intervallum). Emelt szinten a $\sqrt2$ irracionalitásának bizonyítása és a szakaszos tizedestört átírása is szerepelhet; a szóbelin a 2. tétel része.`
  },
  plain: R`<p>A számhalmazok egymásba épülnek: a természetes számokból a kivonás miatt jönnek a negatívak (egészek), az osztás miatt a törtek (racionálisak), végül a gyökvonás és a geometria (pl. a négyzet átlója) miatt az irracionálisak. Együtt adják a valós számokat – a számegyenes összes pontját.</p>`,
  notation: [[R`$\mathbb N$, $\mathbb Z$, $\mathbb Q$, $\mathbb R$`, R`természetes, egész, racionális, valós számok`], [R`$\mathbb Q^*$`, R`irracionális számok ($\mathbb R\setminus\mathbb Q$)`], [R`$0{,}1\dot6$`, R`szakaszos tizedestört: a pont jelzi az ismétlődő jegyet (szakaszt)`], [R`$[a;b]$, $]a;b[$`, R`zárt, illetve nyílt intervallum`], [R`$|a|$`, R`abszolútérték: távolság a 0-tól`], [R`$a\cdot10^k$`, R`normálalak, $1\le|a|<10$, $k\in\mathbb Z$`]],
  choose: [
    [R`szakaszos tizedestört → tört`, R`$x$-et 10 hatványaival szorozd, és vonj ki, hogy a szakasz kiessen`, R`a két szorzó különbsége a szakasz hossza`],
    [R`irracionális-e $\sqrt n$`, R`$n$ négyzetszám? Ha nem: irracionális`, R`$n\in\mathbb N$`],
    [R`„bizonyítsd, hogy irracionális”`, R`indirekt bizonyítás $\frac pq$ egyszerűsíthetetlen alakkal`, R`az egyszerűsíthetetlenség kell az ellentmondáshoz`],
    [R`$|x-a|\le r$ alakú feltétel`, R`távolság: $a-r\le x\le a+r$`, R`$<$ esetén nyílt intervallum`],
    [R`nagyon nagy vagy kicsi számok`, R`normálalak, hatványozás azonosságai`, R`a mantissza $1$ és $10$ közé essen`]
  ],
  steps: [
    [R`Döntsd el a szám típusát`, R`<p>Egyszerűsíts (pl. $\sqrt{16}=4$, $\frac{12}4=3$), és csak utána sorold halmazba – a legszűkebbet add meg.</p>`],
    [R`Szakaszos törtnél tüntesd el a szakaszt`, R`<p>Két szorzással a vesszőt a szakasz elé és mögé tolva, majd kivonva a végtelen rész kiesik.</p>`],
    [R`Abszolútértéknél gondolj távolságra`, R`<p>$|x-3|\le2$: „$x$ a 3-tól legfeljebb 2-re van”. Rajzolj számegyenest.</p>`],
    [R`Bizonyításnál indulj a tagadásból`, R`<p>„Tegyük fel, hogy $\sqrt n=\frac pq$, egyszerűsíthetetlen tört.” Négyzetre emelve oszthatósági ellentmondásra juss.</p>`],
    [R`Ellenőrizz`, R`<p>Tört alakot osztással, intervallumot próbaszámmal, normálalakot visszaszorzással.</p>`]
  ],
  exMeta: [
    { goal: R`Két szakaszos tizedestört közönséges tört alakja.`, data: R`$0{,}1\dot6$: egy jegy nem ismétlődik, egy igen; $2{,}\dot3\dot6$: kétjegyű szakasz.`, why: R`A végtelen tizedestörtet csak úgy kezelhetjük, ha kivonással eltüntetjük a végtelen ismétlődő részt.`, check: R`$1:6=0{,}1666\dots$ és $26:11=2{,}3636\dots$ ✓.` },
    { goal: R`Annak bizonyítása, hogy $\sqrt2$ nem írható fel két egész hányadosaként.`, data: R`Egyszerűsíthetetlen tört: $p$ és $q$ legnagyobb közös osztója 1.`, why: R`Közvetlenül nehéz megmutatni, hogy egy szám „nem” valamilyen alakú; indirekt módon a feltevésből ellentmondásra jutunk.`, check: R`A bizonyítás kulcspontja az egyszerűsíthetetlenség; nélküle nem lenne ellentmondás ✓.` },
    { goal: R`A $|x-3|\le2$ feltételt kielégítő számok intervalluma.`, data: R`$|x-3|$ az $x$ és a 3 távolsága.`, why: R`A távolságos szemlélettel számolás nélkül leolvasható az intervallum.`, check: R`Próba: $x=1$: $|1-3|=2\le2$ ✓; $x=6$: $3>2$, kívül van ✓.` },
    { goal: R`A két tömeg hányadosa egészre kerekítve.`, data: R`$5{,}97\cdot10^{24}$ kg és $7{,}35\cdot10^{22}$ kg.`, why: R`Normálalakban külön osztjuk a mantisszákat és külön a 10-hatványokat.`, check: R`$81\cdot7{,}35\cdot10^{22}\approx5{,}95\cdot10^{24}$ – közel van a Föld tömegéhez ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Racionális és irracionális szám összege",
      q: R`Bizonyítsd, hogy ha $r$ racionális és $s$ irracionális, akkor $r+s$ irracionális! Igaz-e ugyanez két irracionális számra?`,
      goal: R`Az állítás bizonyítása és a második kérdés eldöntése.`,
      data: R`$\mathbb Q$ zárt a kivonásra: két racionális szám különbsége racionális.`,
      why: R`„Irracionális” = „nem racionális”, ezért indirekt módon érdemes kezdeni: feltesszük, hogy az összeg racionális.`,
      steps: [R`Tegyük fel indirekt módon, hogy $r+s=t$ racionális.`, R`Ekkor $s=t-r$, ami két racionális szám különbsége, tehát racionális.`, R`Ez ellentmond annak, hogy $s$ irracionális. Tehát $r+s$ irracionális.`, R`Két irracionális szám összege lehet racionális: $\sqrt2+(-\sqrt2)=0$. Tehát a második állítás nem igaz.`],
      check: R`Példa az első állításra: $1+\sqrt2=2{,}414\dots$ valóban nem szakaszos ✓.`,
      ans: R`$r+s$ mindig irracionális; két irracionális szám összege viszont lehet racionális.` }
  ],
  mistakeWhy: [
    [R`Az irracionális számok halmaza nem zárt az összeadásra.`, R`Ellenőrizd ellenpéldával: $\sqrt2+(-\sqrt2)=0$.`],
    [R`A szakaszos tizedestört átírásával $x=0{,}\dot9$-ra $10x-x=9$, tehát $x=1$.`, R`Bízz az átírási módszerben, és ellenőrizd vele.`],
    [R`Negatív $a$-ra $|a|=-a$, ami pozitív; az előjel tehát a szám előjelén múlik.`, R`Mindig vizsgáld meg, milyen előjelű az abszolútérték belseje.`],
    [R`Egyszerűsíthető tört esetén $p$ és $q$ párossága nem okoz ellentmondást.`, R`Írd le a bizonyítás elején: „$\frac pq$ egyszerűsíthetetlen”.`],
    [R`A normálalak definíciója szerint a mantissza 1 és 10 közé esik.`, R`$12\cdot10^3=1{,}2\cdot10^4$: a vesszőt balra tolva a kitevő nő.`]
  ],
  sumTable: [[R`szakaszos tizedestört`, R`szorzás 10-hatványokkal és kivonás`, R`–`], [R`$\sqrt n$ irracionális`, R`ha $n$ nem négyzetszám`, R`$n\in\mathbb N$`], [R`$|x-a|\le r$`, R`$[a-r;a+r]$`, R`$r\ge0$`], [R`normálalak`, R`$a\cdot10^k$`, R`$1\le|a|<10$`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem egyszerűsítettem a számokat.`, "modszer"], [R`Nem tudtam, mi a racionális szám.`, "fogalmak"]] },
    { t: 4, pts: 3, diag: [[R`Rossz 10-hatványokkal szoroztam.`, "peldak"], [R`Nem egyszerűsítettem a törtet.`, "hibak"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam, hogyan kezdjem az indirekt bizonyítást.`, "peldak"], [R`A második részhez nem jutott eszembe a zártság.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Add meg intervallummal azokat a valós számokat, amelyekre $|2x-4|<6$!`,
      hints: [R`$|2x-4|=2|x-2|$, így a feltétel $|x-2|<3$.`, R`Ez azt jelenti: $x$ a 2-től 3-nál kisebb távolságra van.`],
      sol: R`$|2x-4|<6\iff2|x-2|<6\iff|x-2|<3\iff-1<x<5$. Intervallummal: $]-1;5[$ (nyílt, mert szigorú az egyenlőtlenség). Próba: $x=0$: $|-4|=4<6$ ✓; $x=5$: $|6|=6$, nem kisebb, ezért kívül van ✓.`,
      diag: [[R`Nem tudtam az abszolútértéket távolságként kezelni.`, "fogalmak"], [R`Zárt intervallumot írtam nyílt helyett.`, "hibak"]] },
    { lvl: 3, t: 5, pts: 4, q: R`Írd fel közönséges tört alakban a $0{,}\dot14285\dot7$ (azaz $0{,}142857142857\dots$) számot!`,
      hints: [R`A szakasz hossza 6 jegy, ezért $10^6$-nal szorozz.`, R`$10^6x-x=142\,857$.`],
      sol: R`$x=0{,}142857\dots$, $10^6x=142\,857{,}142857\dots$ Kivonva: $999\,999x=142\,857$, $x=\frac{142\,857}{999\,999}$. Mivel $999\,999=7\cdot142\,857$, $x=\frac17$. Ellenőrzés: $1:7=0{,}142857\dots$ ✓.`,
      diag: [[R`Rossz hatvánnyal szoroztam.`, "modszer"], [R`Nem tudtam egyszerűsíteni.`, "peldak"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 2. témakör (2. rész): hatvány és gyök, logaritmus, algebrai kifejezések */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"hatvany-gyok": {
  learn: {
    aims: [R`a hatványt egész és racionális kitevőre értelmezni, és tudni, miért éppen így (permanencia elv);`, R`a hatványozás és a gyökvonás azonosságaival kifejezéseket egyszerűsíteni;`, R`gyökjel alól kihozni, gyökjel alá bevinni és a nevezőt gyökteleníteni;`, R`emelt szinten: az azonosságokat egész kitevőre, illetve a négyzetgyökre bizonyítani.`],
    exam: R`Az azonosságokra minden exponenciális, logaritmusos és gyökös egyenlet épül. A szóbelin az 5. tétel a hatványozásról szól, bizonyítással.`
  },
  plain: R`<p>A hatvány eredetileg ismételt szorzás: $2^3=2\cdot2\cdot2$. De mit jelentsen $2^0$, $2^{-3}$ vagy $2^{\frac12}$? Ezeket úgy definiáljuk, hogy a jól bevált szabályok (pl. $a^n\cdot a^m=a^{n+m}$) továbbra is igazak maradjanak – ez a <strong>permanencia elv</strong>.</p><p>Ebből jön, hogy $2^0=1$ (mert $\frac{2^3}{2^3}=1$), $2^{-3}=\frac1{2^3}$ (mert $2^{-3}\cdot2^3=2^0=1$), és $2^{\frac12}=\sqrt2$ (mert $\left(2^{\frac12}\right)^2=2^1$).</p><p>A gyökvonás a hatványozás „visszafelé” iránya: $\sqrt[n]a$ az a szám, amelynek $n$-edik hatványa $a$.</p>`,
  notation: [[R`$a^n$`, R`hatvány: $a$ az alap, $n$ a kitevő`], [R`$a^{-n}$`, R`$\frac1{a^n}$ ($a\ne0$) – pozitív szám, ha $a>0$`], [R`$a^{\frac pq}$`, R`$\sqrt[q]{a^p}$ ($a>0$, $q\ge2$ egész)`], [R`$\sqrt[n]a$`, R`$n$-edik gyök; páros $n$-nél csak $a\ge0$-ra, és értéke $\ge0$`], [R`$|a|$`, R`abszolútérték; $\sqrt{a^2}=|a|$`]],
  choose: [
    [R`törtkitevő vagy negatív kitevő számértéke`, R`$a^{\frac pq}=\left(\sqrt[q]a\right)^p$, $a^{-n}=\frac1{a^n}$`, R`előbb a gyököt vond, aztán hatványozz – kisebb számokkal`],
    [R`több hatvány, különböző alapok`, R`közös prímalapra írás: $4=2^2$, $\frac18=2^{-3}$`, R`azonos alapú hatványok kitevői adódnak össze`],
    [R`gyökös kifejezés egyszerűsítése`, R`törtkitevős alak, kitevők összeadása`, R`$x>0$ kikötés`],
    [R`gyökös összeg, pl. $\sqrt{50}+\sqrt{18}$`, R`kihozatal a gyökjel alól: $\sqrt{25\cdot2}=5\sqrt2$`, R`csak azonos gyökös tagok vonhatók össze`],
    [R`gyök a nevezőben`, R`bővítés: $\sqrt a$-val vagy a konjugálttal ($\sqrt a\pm b$)`, R`$(x-y)(x+y)=x^2-y^2$`],
    [R`két gyökös szám összehasonlítása`, R`közös hatványra emelés (pozitív számoknál)`, R`a hatványozás pozitív számokon monoton`]
  ],
  notWhen: [],
  steps: [
    [R`Írd át a gyököket törtkitevőre`, R`<p>$\sqrt x=x^{\frac12}$, $\sqrt[3]{x^2}=x^{\frac23}$, $\frac1{\sqrt x}=x^{-\frac12}$.</p>`],
    [R`Bonts prímhatványokra`, R`<p>A számokat írd ugyanazon prím hatványaként, amennyire lehet: $8=2^3$, $\frac1{27}=3^{-3}$.</p>`],
    [R`Használd az azonosságokat`, R`<p>Azonos alap szorzásánál a kitevők összeadódnak, osztásánál kivonódnak, hatvány hatványánál szorzódnak.</p>`],
    [R`Írd vissza a kért alakba`, R`<p>Ha gyökös alakot kérnek: $x^{\frac56}=\sqrt[6]{x^5}$. Ha pozitív kitevőt: $x^{-2}=\frac1{x^2}$.</p>`],
    [R`Ellenőrizz számpéldán`, R`<p>Helyettesíts egy kényelmes pozitív számot (pl. $x=64$) az eredeti és a kapott alakba.</p>`]
  ],
  exMeta: [
    { goal: R`Három törtkitevős hatvány értéke.`, data: R`$a^{\frac pq}=\left(\sqrt[q]a\right)^p$, $a^{-r}=\frac1{a^r}$.`, why: R`Előbb gyököt vonunk (kis számot kapunk), utána hatványozunk – így nem kell nagy számokkal számolni.`, check: R`$4^{\frac32}=8$, tehát $8^{\frac23}=4$ valóban: $4^3=64=8^2$ ✓.` },
    { goal: R`$a^na^m=a^{n+m}$ igazolása $n>0$, $m<0$ esetén.`, data: R`$a^{-k}=\frac1{a^k}$ definíció; a pozitív egész kitevős azonosságok már ismertek.`, why: R`A negatív kitevőt a definíció szerint törtté írjuk, és a pozitív kitevős esetre vezetjük vissza; három eset van aszerint, melyik kitevő nagyobb.`, check: R`$a=2$, $n=5$, $m=-2$: $32\cdot\frac14=8=2^3$ ✓.` },
    { goal: R`$\sqrt{ab}=\sqrt a\sqrt b$ igazolása $a,b\ge0$ esetén.`, data: R`A négyzetgyök definíciója: $\sqrt c$ az a nemnegatív szám, amelynek a négyzete $c$.`, why: R`A definíció két feltételt kér (nemnegatív, és a négyzete $ab$); ha mindkettő teljesül, a szám csak $\sqrt{ab}$ lehet.`, check: R`$\sqrt{4\cdot9}=6=2\cdot3$ ✓.` },
    { goal: R`A gyökös tört egyszerűbb alakja.`, data: R`$\sqrt[3]{x^2}=x^{\frac23}$, $\sqrt x=x^{\frac12}$, $\sqrt[6]x=x^{\frac16}$.`, why: R`Különböző gyökkitevőket törtkitevőkkel tudunk közös nevezőre hozni.`, check: R`$x=64$: $\frac{16\cdot8}{2}=64$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Gyökvonás azonosságai együtt",
      q: R`Számítsd ki számológép nélkül: $\left(\sqrt[3]{54}-\sqrt[3]{16}\right)\cdot\sqrt[3]4$.`,
      goal: R`A kifejezés pontos értéke.`,
      data: R`$\sqrt[3]a\cdot\sqrt[3]b=\sqrt[3]{ab}$ (nemnegatív $a,b$); $54\cdot4=216=6^3$, $16\cdot4=64=4^3$.`,
      why: R`Külön-külön a köbgyökök nem egészek, de a zárójel felbontása után a szorzatok teljes köbök lesznek.`,
      steps: [R`Bontsuk fel a zárójelet: $\sqrt[3]{54}\cdot\sqrt[3]4-\sqrt[3]{16}\cdot\sqrt[3]4$.`, R`Az azonosság szerint: $\sqrt[3]{216}-\sqrt[3]{64}$.`, R`$\sqrt[3]{216}=6$, mert $6^3=216$; $\sqrt[3]{64}=4$, mert $4^3=64$.`, R`Eredmény: $6-4=2$.`],
      check: R`Közelítő értékekkel: $(3{,}780-2{,}520)\cdot1{,}587\approx2{,}00$ ✓.`,
      ans: R`$2$` }
  ],
  mistakeWhy: [
    [R`$(a+b)^2=(a+b)(a+b)$, a kifejtésben a vegyes szorzatok ($2ab$) is megjelennek.`, R`Hatványazonosságot csak szorzatra és hányadosra használj.`],
    [R`A gyökvonás sem „bontható szét” összegre: $\sqrt{25}=5$, de $\sqrt9+\sqrt{16}=7$.`, R`Gyökös összeget csak kihozatallal és összevonással egyszerűsíts.`],
    [R`$\sqrt{\ }$ értéke mindig nemnegatív, míg $x$ lehet negatív: $\sqrt{(-3)^2}=3$.`, R`Írd $|x|$-nek, hacsak nincs kikötve, hogy $x\ge0$.`],
    [R`A negatív kitevő reciprokot jelent, nem negatív előjelet.`, R`$a^{-n}=\frac1{a^n}$ – pozitív alapnál pozitív szám.`],
    [R`Negatív alapnál a törtkitevő nem egyértelmű (pl. $\frac13=\frac26$ más eredményt adna).`, R`Páratlan gyököt negatív számból gyökjellel írj, ne törtkitevővel.`]
  ],
  sumTable: [[R`$a^0$, $a^{-n}$, $a^{p/q}$`, R`$1$; $\frac1{a^n}$; $\sqrt[q]{a^p}$`, R`$a\ne0$; $a>0$`], [R`azonos alap`, R`kitevők $+$, $-$, $\cdot$`, R`csak szorzat, hányados, hatvány`], [R`gyök a nevezőben`, R`bővítés (konjugált)`, R`–`], [R`$\sqrt{x^2}$`, R`$|x|$`, R`–`]],
  pMeta: [
    { t: 3, pts: 2, diag: [[R`Nem írtam a számokat 2 hatványaként.`, "modszer"], [R`A negatív kitevővel rosszul számoltam.`, "hibak"]] },
    { t: 3, pts: 3, diag: [[R`Nem tudtam kihozni a gyökjel alól.`, "peldak"], [R`Nem tudtam gyökteleníteni.`, "modszer"]] },
    { t: 3, pts: 3, diag: [[R`Nem jutott eszembe a konjugált.`, "modszer"], [R`A nevezőt rosszul szoroztam ki.`, "hibak"]] },
    { t: 4, pts: 4, diag: [[R`Nem tudtam, milyen hatványra emeljek.`, "modszer"], [R`Nem indokoltam, miért marad meg a sorrend.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Írd fel $2^x$ alakban: $\dfrac{4^3\cdot\sqrt8}{16^{-\frac12}}$.`,
      hints: [R`$4^3=2^6$, $\sqrt8=2^{\frac32}$, $16^{-\frac12}=2^{-2}$.`, R`Osztásnál a kitevők kivonódnak: $-(-2)=+2$.`],
      sol: R`$\dfrac{2^6\cdot2^{\frac32}}{2^{-2}}=2^{6+\frac32+2}=2^{\frac{19}2}$. Ellenőrzés: $2^{9{,}5}\approx724{,}08$ és $\frac{64\cdot2{,}828}{0{,}25}\approx724{,}08$ ✓.`,
      diag: [[R`Nem tudtam a gyököt hatványként felírni.`, "fogalmak"], [R`A negatív kitevős nevezővel rosszul osztottam.`, "hibak"]] },
    { lvl: 3, t: 5, pts: 4, q: R`Igazold, hogy $\sqrt{7+4\sqrt3}=2+\sqrt3$!`,
      hints: [R`Emeld négyzetre a jobb oldalt.`, R`A négyzetgyök definíciója szerint két dolgot kell ellenőrizni: a nemnegativitást és a négyzetet.`],
      sol: R`$(2+\sqrt3)^2=4+4\sqrt3+3=7+4\sqrt3$. Mivel $2+\sqrt3>0$, és a négyzete $7+4\sqrt3$, a négyzetgyök definíciója szerint $\sqrt{7+4\sqrt3}=2+\sqrt3$.`,
      diag: [[R`Nem tudtam, hogyan kezdjek hozzá.`, "modszer"], [R`Kihagytam, hogy a jobb oldal pozitív.`, "hibak"]] }
  ]
},

"logaritmus": {
  learn: {
    aims: [R`a logaritmust definiálni, és a definícióból egyszerű értékeket kiszámolni;`, R`tetszőleges alapú logaritmust számológéppel kiszámolni ($\lg$ és áttérés);`, R`a logaritmus azonosságaival kifejezéseket átalakítani;`, R`emelt szinten: az azonosságokat és az áttérés szabályát bizonyítani.`],
    exam: R`A logaritmus az exponenciális egyenletek („hány év alatt…”) eszköze, és önálló azonosságos feladatok is vannak. A szóbelin a 6. tétel.`
  },
  plain: R`<p>A logaritmus egy kérdésre adott válasz: <strong>„milyen kitevőre kell emelni az alapot, hogy a megadott számot kapjuk?”</strong> Például $\log_2 8=3$, mert $2^3=8$.</p><p>Mivel a logaritmus kitevő, a szabályai a hatványozás szabályaiból jönnek: szorzáskor a kitevők összeadódnak, ezért a szorzat logaritmusa a logaritmusok összege; hatványozáskor a kitevő szorzódik, ezért a hatvány logaritmusa szorzóként jön ki.</p>`,
  notation: [[R`$\log_ab$`, R`$a$ alapú logaritmus $b$: az a kitevő, amelyre $a^x=b$`], [R`$a$`, R`alap: $a>0$, $a\ne1$`], [R`$b$`, R`argumentum (amiből logaritmust veszünk): $b>0$`], [R`$\lg b$`, R`10-es alapú logaritmus`], [R`$\ln b$`, R`$e\approx2{,}718$ alapú (természetes) logaritmus`]],
  choose: [
    [R`„mennyi $\log_ab$?” egyszerű számokkal`, R`definíció: írd fel $b$-t $a$ hatványaként`, R`tört és gyök is lehet: $\frac19=3^{-2}$, $2=4^{\frac12}$`],
    [R`nem „szép” érték kell`, R`áttérés: $\log_ab=\frac{\lg b}{\lg a}$`, R`kerekíts a végén`],
    [R`logaritmusok összege, különbsége, szorzója`, R`azonosságok: összeg ↔ szorzat, különbség ↔ hányados, szorzó ↔ hatvány`, R`azonos alap kell`],
    [R`különböző alapú logaritmusok szorzata, hányadosa`, R`áttérés közös (pl. 10-es) alapra`, R`–`],
    [R`„hány jegyű” egy nagy hatvány`, R`$\lg$ egészrésze $+1$`, R`pozitív számra`]
  ],
  notWhen: [],
  steps: [
    [R`Írd fel a feltételeket`, R`<p>Alap: $a>0$, $a\ne1$; argumentum: $b>0$. Ezek nélkül a kifejezés nem értelmes.</p>`],
    [R`Próbáld a definíciót`, R`<p>Ha $b$ az alap egy „szép” hatványa, közvetlenül leolvasható: $\log_{\frac12}8=-3$, mert $\left(\frac12\right)^{-3}=8$.</p>`],
    [R`Alakíts azonosságokkal`, R`<p>Ugyanazon alapú tagokat vonj össze: $\log_69+2\log_62=\log_6(9\cdot4)$. A szorzót előbb vidd fel kitevőbe.</p>`],
    [R`Térj át, ha kell`, R`<p>Különböző alapoknál vagy számológépes számolásnál: $\log_ab=\frac{\lg b}{\lg a}$.</p>`],
    [R`Ellenőrizz hatványozással`, R`<p>Ha $\log_ab=c$, akkor $a^c$-nek $b$-t kell adnia.</p>`]
  ],
  exMeta: [
    { goal: R`Négy logaritmus pontos értéke.`, data: R`$32=2^5$, $\frac19=3^{-2}$, $8=\left(\frac12\right)^{-3}$, $0{,}001=10^{-3}$.`, why: R`Mind a négy argumentum az alap egész kitevős hatványa, így a definícióból azonnal adódik a válasz.`, check: R`Visszahatványozva: $2^5=32$, $3^{-2}=\frac19$ stb. ✓.` },
    { goal: R`$\log_212$ négy tizedesjegyre.`, data: R`$\lg12\approx1{,}07918$, $\lg2\approx0{,}30103$.`, why: R`A 12 nem a 2 egész kitevős hatványa, ezért számológéppel, áttéréssel számolunk.`, check: R`$2^3=8<12<16=2^4$, tehát az eredmény 3 és 4 közé esik ✓.` },
    { goal: R`Két logaritmusos kifejezés értéke.`, data: R`Azonosságok; áttérés 10-es alapra.`, why: R`Az elsőben az alapok egyeznek, ezért összevonhatunk; a másodikban különböző alapok vannak, ezért közös alapra térünk át.`, check: R`$6^2=36$ ✓; számológéppel $\log_427\cdot\log_916\approx2{,}377\cdot1{,}262\approx3{,}00$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Számolás egyetlen ismert logaritmusból",
      q: R`Tudjuk, hogy $\lg2\approx0{,}3010$. Számítsd ki ennek segítségével $\lg5$, $\lg8$, $\lg0{,}25$ és $\log_25$ közelítő értékét!`,
      goal: R`Négy logaritmus értéke csak $\lg2$ felhasználásával.`,
      data: R`$5=\frac{10}2$, $8=2^3$, $0{,}25=2^{-2}$; $\lg10=1$.`,
      why: R`Az azonosságokkal minden szám, amely 2 és 10 hatványaiból szorzással, osztással felépül, visszavezethető $\lg2$-re.`,
      steps: [R`$\lg5=\lg\frac{10}2=\lg10-\lg2\approx1-0{,}3010=0{,}6990$.`, R`$\lg8=\lg2^3=3\lg2\approx0{,}9030$.`, R`$\lg0{,}25=\lg2^{-2}=-2\lg2\approx-0{,}6020$.`, R`$\log_25=\dfrac{\lg5}{\lg2}\approx\dfrac{0{,}6990}{0{,}3010}\approx2{,}322$.`],
      check: R`Számológéppel: $\lg5=0{,}69897$, $\log_25=2{,}3219$ ✓; és $2^{2{,}322}\approx5{,}00$ ✓.`,
      ans: R`$\lg5\approx0{,}699$; $\lg8\approx0{,}903$; $\lg0{,}25\approx-0{,}602$; $\log_25\approx2{,}322$.` }
  ],
  mistakeWhy: [
    [R`A szorzat logaritmusa bontható, mert $a^x\cdot a^y=a^{x+y}$; összegre nincs ilyen hatványazonosság.`, R`Az azonosságoknál mindig keresd a szorzatot vagy hányadost az argumentumban.`],
    [R`$\frac{\log_ax}{\log_ay}$ éppen az áttérési képlet, tehát $\log_yx$-et ad.`, R`Hányados logaritmusa: különbség. Logaritmusok hányadosa: áttérés.`],
    [R`$x^2>0$ negatív $x$-re is, de $\log_ax$ ott nem értelmes.`, R`Ha $x$ negatív is lehet: $\log_ax^2=2\log_a|x|$.`],
    [R`Ha nem teljesülnek a feltételek, a kifejezésnek nincs értéke, és az egyenleteknél hamis gyököket kaphatsz.`, R`Minden logaritmusnál írd fel: alap $>0$, $\ne1$; argumentum $>0$.`]
  ],
  sumTable: [[R`definíció`, R`$\log_ab=c\iff a^c=b$`, R`$a>0$, $a\ne1$, $b>0$`], [R`szorzat, hányados`, R`összeg, különbség`, R`azonos alap`], [R`hatvány`, R`$\log_ax^k=k\log_ax$`, R`$x>0$`], [R`áttérés`, R`$\frac{\lg b}{\lg a}$`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem tudtam a számot az alap hatványaként felírni.`, "fogalmak"]] },
    { t: 3, pts: 3, diag: [[R`A gyököt nem írtam hatványként.`, "peldak"], [R`Az azonosságok irányát összekevertem.`, "fogalmak"]] },
    { t: 6, pts: 5, diag: [[R`Nem jutott eszembe az áttérés.`, "modszer"], [R`Nem vettem észre, hogy a tagok kiejtik egymást.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Számítsd ki: (a) $\log_354-\log_32$; (b) $2^{\log_27+1}$.`,
      hints: [R`(a) Különbség → hányados logaritmusa.`, R`(b) $2^{x+1}=2^x\cdot2$, és $2^{\log_27}=7$.`],
      sol: R`(a) $\log_3\frac{54}2=\log_327=3$. (b) $2^{\log_27+1}=2^{\log_27}\cdot2=7\cdot2=14$.`,
      diag: [[R`Nem a hányados szabályát használtam.`, "fogalmak"], [R`Nem tudtam, mennyi $2^{\log_27}$.`, "fogalmak"]] },
    { lvl: 3, t: 4, pts: 4, q: R`Hány jegyű a $2^{100}$ (10-es számrendszerben)?`,
      hints: [R`Egy $N$ pozitív egész pontosan akkor $k$ jegyű, ha $10^{k-1}\le N<10^k$, azaz $k-1\le\lg N<k$.`, R`$\lg2^{100}=100\lg2$.`],
      sol: R`$\lg2^{100}=100\cdot\lg2\approx100\cdot0{,}30103=30{,}103$. Tehát $10^{30}\le2^{100}<10^{31}$, a szám 31 jegyű.`,
      diag: [[R`Nem tudtam, hogyan függ a jegyek száma a lg-től.`, "modszer"], [R`30 jegyűnek vettem (eggyel elszámoltam).`, "hibak"]] }
  ]
},

"algebrai-kifejezesek": {
  learn: {
    aims: [R`a nevezetes azonosságokat mindkét irányban (kifejtés és szorzattá alakítás) használni;`, R`algebrai kifejezéseket kiemeléssel, csoportosítással szorzattá alakítani;`, R`algebrai törtekkel számolni, kikötéssel együtt;`, R`emelt szinten: polinom fokát és rendezett alakját megadni, $a^n-b^n$ és $a^{2n+1}+b^{2n+1}$ szorzattá alakítását alkalmazni.`],
    exam: R`Ritkán önálló feladat, de szinte minden egyenletben, egyenlőtlenségben és függvényvizsgálatban szükség van rá. Egy elrontott előjel vagy egy kihagyott kikötés több pontba kerülhet.`
  },
  plain: R`<p>Az algebrai átalakítások célja, hogy egy kifejezést <strong>kezelhetőbb alakra</strong> hozzunk. A két irány:</p><ul><li><strong>kifejtés</strong> (zárójelbontás): szorzatból összeg – pl. $(x+3)^2=x^2+6x+9$;</li><li><strong>szorzattá alakítás</strong>: összegből szorzat – pl. $x^2-9=(x-3)(x+3)$.</li></ul><p>A szorzattá alakítás azért fontos, mert egy szorzat akkor és csak akkor 0, ha valamelyik tényezője 0 – így oldunk meg egyenleteket, és szorzat alakban egyszerűsíthetünk törteket.</p>`,
  notation: [[R`$p(x)$`, R`polinom, pl. $3x^4-x+2$`], [R`$\deg p$`, R`a polinom foka: a legmagasabb nem nulla együtthatós tag kitevője`], [R`$a_n$`, R`főegyüttható (a legmagasabb fokú tag együtthatója)`], [R`kikötés`, R`azok az értékek, amelyeket a változó nem vehet fel (pl. a nevező nem 0)`]],
  choose: [
    [R`minden tagban van közös tényező`, R`kiemelés`, R`mindig ezzel kezdj`],
    [R`két négyzet különbsége`, R`$a^2-b^2=(a-b)(a+b)$`, R`négyzetek összegére ($a^2+b^2$) nincs valós felbontás`],
    [R`három tag: két négyzet és egy vegyes tag`, R`teljes négyzet: $a^2\pm2ab+b^2=(a\pm b)^2$`, R`a vegyes tag pontosan $2ab$ legyen`],
    [R`köbök összege vagy különbsége`, R`$a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)$`, R`–`],
    [R`négy tag`, R`csoportosítás párokba, majd közös tényező`, R`próbálj több párosítást`],
    [R`algebrai törtek összege`, R`közös nevező a nevezők szorzattá alakítása után`, R`kikötés: a nevezők nem 0`]
  ],
  notWhen: [],
  steps: [
    [R`Rendezd a kifejezést`, R`<p>Csökkenő hatványok szerint rendezve könnyebb észrevenni a mintákat.</p>`],
    [R`Emelj ki`, R`<p>Számot és változót is: $6x^3-9x^2=3x^2(2x-3)$.</p>`],
    [R`Keress nevezetes azonosságot`, R`<p>Két tag: különbség? köbök? Három tag: teljes négyzet? Négy tag: csoportosíts, pl. $ax+ay+bx+by=(a+b)(x+y)$. Ha nem, gyöktényezős alak a megoldóképletből.</p>`],
    [R`Törteknél: kikötés és közös nevező`, R`<p>Írd fel, mely értékeknél 0 a nevező, bontsd szorzattá a nevezőket, és a legkisebb közös többszöröst vedd közös nevezőnek.</p>`],
    [R`Ellenőrizz visszaszorzással`, R`<p>Vagy helyettesíts egy megengedett számot az eredeti és a kapott alakba.</p>`]
  ],
  exMeta: [
    { goal: R`A tört legegyszerűbb alakja.`, data: R`$x^2-9=(x-3)(x+3)$, $x^2+6x+9=(x+3)^2$.`, why: R`Csak közös tényezővel egyszerűsíthetünk, ezért előbb szorzattá alakítjuk a számlálót és a nevezőt.`, check: R`$x=2$: eredeti $\frac{-5}{25}=-\frac15$, egyszerűsített $\frac{-1}5$ ✓.` },
    { goal: R`A két tört különbsége egyszerűsített alakban.`, data: R`$x^2-1=(x-1)(x+1)$ a közös nevező.`, why: R`A második nevező tartalmazza az elsőt, így elég az első törtet bővíteni.`, check: R`$x=2$: $\frac21-\frac53=\frac13$, és $\frac1{2+1}=\frac13$ ✓.` },
    { goal: R`$6\mid7^{10}-1$ és $8\mid7^{10}-1$.`, data: R`$a^n-b^n=(a-b)(\dots)$, tehát $a-b\mid a^n-b^n$.`, why: R`Az azonosság szerint a különbség mindig osztható $a-b$-vel; a második részhez ügyesen választott alap ($49=7^2$) adja a 8-at.`, check: R`$7^{10}-1=282\,475\,248$, és ez osztható 48-cal ($=5\,884\,901\cdot48$) ✓.` },
    { goal: R`$x^5+32$ szorzattá alakítása.`, data: R`$32=2^5$; páratlan kitevőre $a^n+b^n$ osztható $(a+b)$-vel.`, why: R`Páratlan kitevős hatványok összegének felbontási képlete pontosan erre az esetre szól.`, check: R`$x=1$ helyettesítés: $33=3\cdot11$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Szorzattá alakítás csoportosítással",
      q: R`Alakítsd szorzattá: $x^3-2x^2-9x+18$. Milyen $x$ értékekre 0 a kifejezés?`,
      goal: R`Szorzat alak és a gyökök.`,
      data: R`Négy tag; az első kettőből $x^2$, a második kettőből $-9$ emelhető ki.`,
      why: R`Négytagú kifejezésnél a párokba csoportosítás gyakran közös tényezőt ad; utána a nevezetes azonosság befejezi a felbontást.`,
      steps: [R`$x^3-2x^2-9x+18=x^2(x-2)-9(x-2)$.`, R`Közös tényező $(x-2)$: $(x-2)(x^2-9)$.`, R`$x^2-9=(x-3)(x+3)$, így $(x-2)(x-3)(x+3)$.`, R`Szorzat akkor 0, ha valamelyik tényező 0: $x=2$, $x=3$ vagy $x=-3$.`],
      check: R`Visszaszorozva: $(x-2)(x^2-9)=x^3-9x-2x^2+18$ ✓; $x=3$: $27-18-27+18=0$ ✓.`,
      ans: R`$(x-2)(x-3)(x+3)$; a kifejezés $x\in\{-3;2;3\}$ esetén 0.` }
  ],
  mistakeWhy: [
    [R`$(a+b)^2=(a+b)(a+b)=a^2+ab+ba+b^2$.`, R`Bizonytalanság esetén szorozd ki tagonként.`],
    [R`Egyszerűsíteni csak a számláló és nevező egészét osztó tényezővel lehet; egy tag nem tényező.`, R`Előbb alakíts szorzattá, és csak azonos zárójeles tényezőt húzz ki.`],
    [R`A mínuszjel a teljes második számlálóra vonatkozik.`, R`Kivonás előtt tedd zárójelbe a második számlálót.`],
    [R`Az egyszerűsítés után eltűnhet a „veszélyes” tényező, de az eredeti kifejezés ott sem volt értelmezve.`, R`A kikötést az elején írd fel, és vidd végig a válaszig.`]
  ],
  sumTable: [[R`közös tényező`, R`kiemelés`, R`–`], [R`$a^2-b^2$`, R`$(a-b)(a+b)$`, R`–`], [R`$a^2\pm2ab+b^2$`, R`$(a\pm b)^2$`, R`–`], [R`$a^3\pm b^3$`, R`$(a\pm b)(a^2\mp ab+b^2)$`, R`–`], [R`négy tag`, R`csoportosítás`, R`–`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem emeltem ki először.`, "modszer"], [R`Nem ismertem fel a nevezetes azonosságot.`, "fogalmak"]] },
    { t: 3, pts: 3, diag: [[R`Nem tudtam a köbök különbségét felbontani.`, "fogalmak"], [R`Kihagytam a kikötést.`, "hibak"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam szorzattá alakítani.`, "peldak"], [R`Nem vizsgáltam az 5-ös maradékokat.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Egyszerűsítsd, és add meg a kikötést: $\dfrac{a^2-ab}{a^2-b^2}\cdot\dfrac{a+b}{a}$.`,
      hints: [R`$a^2-ab=a(a-b)$ és $a^2-b^2=(a-b)(a+b)$.`, R`A kikötéshez nézd meg mindkét nevezőt (és az egyszerűsített tényezőket is).`],
      sol: R`$\dfrac{a(a-b)}{(a-b)(a+b)}\cdot\dfrac{a+b}{a}=1$. Kikötés: $a\ne0$, $a\ne b$, $a\ne-b$ (különben valamelyik nevező 0).`,
      diag: [[R`Nem bontottam szorzattá a számlálót.`, "modszer"], [R`Hiányos lett a kikötés.`, "hibak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Bizonyítsd, hogy $2^{15}+1$ osztható 99-cel!`,
      hints: [R`$99=9\cdot11$, és ezek relatív prímek.`, R`$2^{15}+1=(2^3)^5+1=(2^5)^3+1$; páratlan kitevőre $a^n+b^n$ osztható $a+b$-vel.`, R`$2^3+1=9$ és $2^5+1=33$.`],
      sol: R`$2^{15}+1=(2^3)^5+1^5$, ami páratlan kitevő miatt osztható $2^3+1=9$-cel. Másrészt $2^{15}+1=(2^5)^3+1^3$, ami osztható $2^5+1=33$-mal, tehát 11-gyel is. Mivel $9$ és $11$ relatív prímek, a szám osztható $99$-cel. (Ellenőrzés: $2^{15}+1=32\,769=99\cdot331$.) Figyelem: $9\cdot33$-mal nem kell oszthatónak lennie, mert 9 és 33 nem relatív prímek.`,
      diag: [[R`Nem jutott eszembe a $2^{15}$ kétféle felírása.`, "modszer"], [R`Nem tudtam az $a^n+b^n$ felbontását.`, "fogalmak"], [R`9-et és 33-at szoroztam össze.`, "hibak"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 2. témakör (3. rész): egyenletmegoldási módszerek, elsőfokú, másodfokú, gyökös és abszolútértékes egyenletek */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"egyenlet-alapok": {
  learn: {
    aims: [R`megadni egy egyenlet alaphalmazát és értelmezési tartományát;`, R`megkülönböztetni az ekvivalens és a következmény-átalakítást, és tudni, mikor kell ellenőrizni;`, R`elkerülni a gyökvesztést (kiemelés osztás helyett);`, R`új ismeretlent bevezetni, és értékkészlet-vizsgálattal kizárni a lehetetlen eseteket;`, R`szöveges feladatból egyenletet felírni, és a megoldást a szöveggel összevetni.`],
    exam: R`A javítókulcs sok egyenletes feladatnál külön pontot ad az értelmezési tartományra, az ellenőrzésre vagy az ekvivalenciára való hivatkozásra, és szöveges feladatnál a szöveges válaszra. Ezek „ingyen” pontok, ha rutinból leírod őket.`
  },
  plain: R`<p>Egyenletet megoldani azt jelenti: megkeresni az összes olyan számot (az alaphalmazból), amelyre az egyenlőség igaz. A megoldás során az egyenletet egyszerűbb alakokra hozzuk – a kérdés az, hogy egy-egy lépés megtartja-e a megoldásokat.</p>`,
  notation: [[R`$H$`, R`alaphalmaz: ahol a megoldást keressük (pl. $\mathbb R$, $\mathbb N$)`], [R`ÉT`, R`értelmezési tartomány: ahol az egyenlet mindkét oldala értelmes`], [R`ÉK`, R`értékkészlet: milyen értékeket vehet fel egy kifejezés`], [R`$M$`, R`megoldáshalmaz`], [R`$\iff$`, R`ekvivalens (oda-vissza következik)`], [R`$\Rightarrow$`, R`következik (csak egy irányban)`]],
  choose: [
    [R`törtes, gyökös, logaritmusos egyenlet`, R`ÉT felírása az elején`, R`nevező $\ne0$, páros gyök alatt $\ge0$, log argumentuma $>0$`],
    [R`szorzat $=0$, vagy szorzattá alakítható`, R`$ab=0\iff a=0$ vagy $b=0$`, R`előtte mindent egy oldalra rendezz`],
    [R`ismétlődő kifejezés ($2^x$ és $4^x$, $\sqrt x$ és $x$)`, R`új ismeretlen`, R`a $t$-re adódó értékeket az ÉK alapján szűrd, és helyettesíts vissza`],
    [R`nemnegatív tagok összege 0 (négyzet, gyök, abszolútérték)`, R`ÉK-vizsgálat: minden tag 0`, R`–`],
    [R`négyzetre emelés vagy ismeretlennel szorzás volt`, R`kötelező ellenőrzés az eredeti egyenletben`, R`hamis gyök kizárása`],
    [R`szöveges feladat`, R`ismeretlen jelentésének leírása, ÉT a szövegből, szöveges válasz`, R`darabszám: természetes szám`]
  ],
  notWhen: [R`Ismeretlent tartalmazó kifejezéssel osztani csak akkor szabad, ha előtte kikötjük, hogy nem nulla, és a nulla esetet külön megvizsgáljuk.`],
  steps: [
    [R`Alaphalmaz és értelmezési tartomány`, R`<p>Írd le a kikötéseket. Szöveges feladatnál: milyen számok értelmesek (pozitív, egész, egy határ alatt)?</p>`],
    [R`Gyors ÉK-vizsgálat`, R`<p>Lehet-e egyáltalán megoldás? Ha a bal oldal mindig nemnegatív, a jobb negatív, akkor nincs.</p>`],
    [R`Módszer kiválasztása`, R`<p>Szorzattá alakítás, új ismeretlen, mérlegelv, grafikus megoldás – a Tananyag „Mikor melyik módszer” táblázata szerint.</p>`],
    [R`Megoldás, a lépések jellegének figyelésével`, R`<p>Jelöld meg, ha következmény-átalakítást végeztél (négyzetre emelés, ismeretlennel szorzás).</p>`],
    [R`Ellenőrzés és válasz`, R`<p>Minden gyököt az eredeti egyenletbe helyettesíts, és nézd meg, benne van-e az ÉT-ben. Szöveges feladatnál válaszolj mondatban.</p>`]
  ],
  exMeta: [
    { goal: R`A törtes egyenlet összes megoldása.`, data: R`Mindkét nevező $x-1$, ezért $x\ne1$.`, why: R`A nevezővel szorzás egyszerűsíti az egyenletet, de következmény-átalakítás, így hamis gyök jöhet – ezt az ÉT kiszűri.`, check: R`$x=-1$ behelyettesítve mindkét oldal $-\frac12$ ✓.` },
    { goal: R`A diákjegyek száma.`, data: R`$f+d=25$, $2400f+1600d=44\,000$, $f,d\in\mathbb N$.`, why: R`Két ismeretlen és két feltétel → kétismeretlenes egyenletrendszer; a behelyettesítés itt a legrövidebb.`, check: R`Az összeg és a darabszám is stimmel, és mindkét szám természetes ✓.` },
    { goal: R`A gyökös egyenlet megoldásai.`, data: R`$\sqrt{x-5}$ miatt $x\ge5$, $\sqrt{3-x}$ miatt $x\le3$.`, why: R`Mielőtt bármit számolnánk, az ÉT-ből kiderül, hogy nincs olyan $x$, amelyre a bal oldal értelmes.`, check: R`Próba: $x=4$-re már az első gyök sem értelmes ($\sqrt{-1}$) ✓.` },
    { goal: R`Az első egyenlet számpárja és a második egyenlet gyökei.`, data: R`Teljes négyzet: $x^2-6x+9=(x-3)^2$, $y^2+4y+4=(y+2)^2$.`, why: R`Egy egyenlet két ismeretlennel általában végtelen sok megoldású, de itt az ÉK-vizsgálat (négyzetek nemnegatívak) egyetlen pontot ad. A másodiknál a csoportosítás vezet szorzathoz.`, check: R`$(3;-2)$: $9+4-18-8+13=0$ ✓; $x=2$: $8-8-2+2=0$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Új ismeretlen és értékkészlet",
      q: R`Oldd meg a valós számok halmazán: $(x^2+1)^2-4(x^2+1)-5=0$.`,
      goal: R`Az összes valós $x$, amelyre az egyenlet teljesül.`,
      data: R`Az $x^2+1$ kifejezés kétszer szerepel; $x^2+1\ge1$ minden valós $x$-re.`,
      why: R`Az $x^2+1$ kifejezés és a négyzete szerepel benne, ezért $t=x^2+1$ helyettesítéssel másodfokú egyenletet kapunk, és nem kell negyedfokúvá kifejteni. A kifejezés értékkészlete kiszűri az 1-nél kisebb $t$-t.`,
      steps: [R`Legyen $t=x^2+1$, ahol $t\ge1$. Ekkor $t^2-4t-5=0$.`, R`$(t-5)(t+1)=0$, így $t=5$ vagy $t=-1$.`, R`$t=-1$ nem lehet, mert $x^2+1\ge1$.`, R`$x^2+1=5$, azaz $x^2=4$, tehát $x=2$ vagy $x=-2$.`],
      check: R`$x=\pm2$: $x^2+1=5$, és $5^2-4\cdot5-5=25-20-5=0$ ✓.`,
      ans: R`$x=2$ vagy $x=-2$` }
  ],
  mistakeWhy: [
    [R`Ha $x=0$, akkor $x$-szel osztani nem szabad, pedig a $0$ is megoldás lehet.`, R`Rendezz mindent egy oldalra, és emeld ki az ismeretlent.`],
    [R`Négyzetre emeléskor $a=-b$ is $a^2=b^2$-hez vezet, így a „rossz előjelű” megoldás is bejön.`, R`Következmény-átalakítás után mindig helyettesíts vissza az eredeti egyenletbe.`],
    [R`Egy darabszám, életkor, oldalhossz csak bizonyos számok közül kerülhet ki.`, R`Az ismeretlen bevezetésekor írd le az ÉT-t (pl. $d\in\mathbb N$).`],
    [R`A végén már nem látod, mely kifejezések voltak értelmezve – az ÉT az eredeti egyenletből jön.`, R`Az első sorod mindig a kikötés legyen.`]
  ],
  sumTable: [[R`törtes, gyökös, log`, R`ÉT az elején`, R`–`], [R`szorzat $=0$`, R`tényezőnként 0`, R`egy oldalra rendezve`], [R`ismétlődő kifejezés`, R`új ismeretlen`, R`ÉK szerint szűrj`], [R`négyzetre emelés`, R`ellenőrzés`, R`hamis gyök`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`$x$-szel osztottam, és elveszett a 0.`, "hibak"]] },
    { t: 5, pts: 4, diag: [[R`Nem tudtam a kétjegyű számot betűkkel felírni.`, "peldak"], [R`Nem ellenőriztem a szöveg alapján.`, "modszer"]] },
    { t: 4, pts: 4, diag: [[R`Négyzetre emeltem, és elakadtam.`, "modszer", R`Itt értékkészlet-vizsgálat kell`], [R`Nem tudtam, mit jelent, hogy a tagok nemnegatívak.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Oldd meg: $(x-2)(x+3)=2(x-2)$.`,
      hints: [R`Ne ossz $(x-2)$-vel! Rendezd egy oldalra.`, R`Emeld ki az $(x-2)$-t.`],
      sol: R`$(x-2)(x+3)-2(x-2)=0$, $(x-2)(x+3-2)=0$, $(x-2)(x+1)=0$, így $x=2$ vagy $x=-1$. Ha $(x-2)$-vel osztottunk volna, az $x=2$ megoldás elveszett volna.`,
      diag: [[R`Osztottam, és elveszett egy gyök.`, "hibak"], [R`Nem tudtam kiemelni.`, "peldak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Két csap együtt 6 óra alatt tölt meg egy medencét. Az egyik csap egyedül 5 órával gyorsabban töltené meg, mint a másik. Mennyi idő alatt tölti meg a medencét egyedül az egyik, illetve a másik csap?`,
      hints: [R`Legyen a gyorsabb csap ideje $x$ óra ($x>0$); a lassabbé $x+5$.`, R`Egy óra alatt a medence $\frac1x$, illetve $\frac1{x+5}$ részét töltik meg; együtt $\frac16$ részét.`],
      sol: R`$\frac1x+\frac1{x+5}=\frac16$, ÉT: $x>0$. Közös nevezővel: $6(x+5)+6x=x(x+5)$, $x^2-7x-30=0$, $(x-10)(x+3)=0$. A $-3$ nem felel meg az ÉT-nek, tehát $x=10$. A gyorsabb csap 10, a lassabb 15 óra alatt tölti meg egyedül. Ellenőrzés: $\frac1{10}+\frac1{15}=\frac{3+2}{30}=\frac16$ ✓.`,
      diag: [[R`Nem tudtam felírni a „teljesítményeket”.`, "peldak"], [R`A negatív megoldást nem zártam ki.`, "hibak"], [R`Nem tudtam a törtes egyenletet megoldani.`, "modszer"]] }
  ]
},

"linearis": {
  learn: {
    aims: [R`elsőfokú egyismeretlenes egyenletet biztosan megoldani, törtekkel is;`, R`kétismeretlenes lineáris rendszert behelyettesítéssel, egyenlő együtthatókkal és grafikusan megoldani;`, R`eldönteni, mikor van 0, 1 vagy végtelen sok megoldás;`, R`emelt szinten: paraméteres egyenletet esetszétválasztással és háromismeretlenes rendszert megoldani.`],
    exam: R`Szöveges feladatok (keverés, ár, mozgás) szinte mindig lineáris rendszerre vezetnek. Emelt szinten a paraméteres esetszétválasztás gyakori részfeladat.`
  },
  plain: R`<p>Az elsőfokú egyenletben az ismeretlen csak első hatványon szerepel. Rendezés után mindig $ax=b$ alakú lesz – és ennek megoldása attól függ, hogy $a$ nulla-e.</p><p>Két ismeretlenhez általában két független egyenlet kell.</p>`,
  notation: [[R`$ax=b$`, R`az elsőfokú egyenlet rendezett alakja`], [R`$p$, $a$, $m$`, R`paraméter: rögzített, de nem ismert szám`], [R`$(x;y)$`, R`rendezett számpár: a rendszer egy megoldása`], [R`$A(p)$, $B(p)$`, R`a paramétertől függő együtthatók`]],
  choose: [
    [R`törtes elsőfokú egyenlet`, R`szorzás a nevezők legkisebb közös többszörösével`, R`minden tagot szorozz`],
    [R`az egyik ismeretlen könnyen kifejezhető (pl. együtthatója 1)`, R`behelyettesítő módszer`, R`–`],
    [R`az együtthatók „szép” többszörösök`, R`egyenlő együtthatók módszere`, R`az egész egyenletet szorozd`],
    [R`„hány megoldása van”, „mikor nincs megoldás”`, R`az egyenesek helyzete: arányos együtthatók → párhuzamos vagy egybeeső`, R`a konstansokat is vizsgáld`],
    [R`paraméteres egyenlet`, R`$A(p)x=B(p)$, esetek: $A(p)\ne0$ / $A(p)=0$`, R`mindig foglald össze az eseteket`],
    [R`három ismeretlen, három egyenlet`, R`két egyenletpárból ugyanazt az ismeretlent kiejteni`, R`–`]
  ],
  steps: [
    [R`Rendezd az egyenleteket`, R`<p>Törtek eltüntetése, zárójelbontás, ismeretlenek balra, konstansok jobbra.</p>`],
    [R`Válassz módszert`, R`<p>Kifejezhető ismeretlen → behelyettesítés; szép együtthatók → egyenlő együtthatók.</p>`],
    [R`Ejtsd ki az egyik ismeretlent`, R`<p>Így egyismeretlenes egyenletet kapsz; ezt oldd meg.</p>`],
    [R`Helyettesíts vissza`, R`<p>A kapott értéket a legegyszerűbb eredeti egyenletbe írd.</p>`],
    [R`Ellenőrizz minden egyenletben`, R`<p>Különösen abban, amelyet nem használtál a visszahelyettesítéshez.</p>`]
  ],
  exMeta: [
    { goal: R`A rendszer megoldása.`, data: R`$3x+2y=16$, $5x-4y=1$.`, why: R`Az $y$ együtthatói $2$ és $-4$: az első egyenlet kétszerezésével az $y$ kiesik összeadáskor.`, check: R`Mindkét egyenletbe helyettesítve: $9+7=16$ ✓, $15-14=1$ ✓.` },
    { goal: R`A megoldás a paraméter minden értékére.`, data: R`Rendezve: $(a^2-1)x=a+1$.`, why: R`Az $x$ együtthatója nulla lehet ($a=\pm1$), ezért nem oszthatunk vele gondolkodás nélkül.`, check: R`$a=2$: $4x-2=x+1$, $x=1=\frac1{2-1}$ ✓.` },
    { goal: R`A háromismeretlenes rendszer megoldása.`, data: R`A $z$ együtthatói $+1$, $+1$, $-1$.`, why: R`A harmadik egyenletben $-z$ van, ezért mindkét másik egyenlethez hozzáadva a $z$ kiesik.`, check: R`Az első egyenlet is teljesül: $1+2+3=6$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Keverés kétismeretlenes rendszerrel",
      q: R`30%-os és 70%-os sóoldatból 10 liter 46%-os oldatot kell készíteni. Hány litert vegyünk az egyes oldatokból?`,
      goal: R`A két oldat szükséges mennyisége literben.`,
      data: R`Legyen $x$ a 30%-os, $y$ a 70%-os oldat mennyisége; $x+y=10$, és a só mennyisége: $0{,}3x+0{,}7y=0{,}46\cdot10=4{,}6$.`,
      why: R`Két ismeretlen és két feltétel (a térfogat és a só mennyisége); a térfogatból könnyen kifejezhető az egyik ismeretlen.`,
      steps: [R`$y=10-x$.`, R`$0{,}3x+0{,}7(10-x)=4{,}6$, azaz $0{,}3x+7-0{,}7x=4{,}6$.`, R`$-0{,}4x=-2{,}4$, $x=6$.`, R`$y=4$.`],
      check: R`Só: $0{,}3\cdot6+0{,}7\cdot4=1{,}8+2{,}8=4{,}6$ liter, ez a 10 liter 46%-a ✓.`,
      ans: R`6 liter 30%-os és 4 liter 70%-os oldat kell.` }
  ],
  mistakeWhy: [
    [R`Ha a paraméter értéke nullává teszi az együtthatót, az osztás értelmetlen, és ezt az esetet el is veszítenéd.`, R`Írd fel: „ha $A(p)\ne0$, …; ha $A(p)=0$, …”.`],
    [R`Az egyenlet csak akkor marad igaz, ha mindkét oldalt ugyanannyival szorozzuk.`, R`Szorzáskor húzz egy ívet minden tag fölé, hogy egyet se hagyj ki.`],
    [R`Ha két párból két különböző ismeretlen esik ki, mindkét kapott egyenletben három helyett továbbra is két-két ismeretlen marad, de nem ugyanaz a kettő.`, R`Döntsd el előre, melyik ismeretlent ejted ki, és mindkét párban azt.`]
  ],
  sumTable: [[R`$ax=b$`, R`$a\ne0$: $x=\frac ba$`, R`$a=0$: 0 vagy végtelen sok`], [R`2×2 rendszer`, R`behelyettesítés / egyenlő együtthatók`, R`–`], [R`nincs megoldás`, R`párhuzamos egyenesek`, R`arányos együtthatók, eltérő konstans`], [R`paraméter`, R`esetszétválasztás`, R`–`]],
  pMeta: [
    { t: 3, pts: 2, diag: [[R`Nem minden tagot szoroztam 12-vel.`, "hibak"], [R`A zárójel előtti mínuszt elrontottam.`, "hibak"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam, mikor nincs megoldás.`, "fogalmak"], [R`Az $m=4$ esetet nem zártam ki.`, "peldak"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam felírni a három egyenletet.`, "modszer"], [R`Elszámoltam a törtekkel.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 4, q: R`Oldd meg a $p$ valós paraméter minden értékére: $(p-3)x=p^2-9$.`,
      hints: [R`$p^2-9=(p-3)(p+3)$.`, R`Külön vizsgáld a $p=3$ esetet.`],
      sol: R`Ha $p\ne3$: $x=\frac{(p-3)(p+3)}{p-3}=p+3$. Ha $p=3$: $0\cdot x=0$, minden valós $x$ megoldás. (Olyan $p$ nincs, amelyre nincs megoldás.)`,
      diag: [[R`Nem vizsgáltam külön a $p=3$ esetet.`, "hibak"], [R`Nem tudtam, mit jelent a $0\cdot x=0$.`, "fogalmak"]] },
    { lvl: 3, t: 4, pts: 4, q: R`Oldd meg: $x+y=5$, $\ y+z=8$, $\ x+z=9$.`,
      hints: [R`Add össze mind a három egyenletet.`, R`$2(x+y+z)=22$.`],
      sol: R`Összeadva: $2(x+y+z)=22$, $x+y+z=11$. Ebből: $z=11-5=6$, $x=11-8=3$, $y=11-9=2$. Ellenőrzés: $3+2=5$ ✓, $2+6=8$ ✓, $3+6=9$ ✓.`,
      diag: [[R`Nem jutott eszembe az összeadás.`, "modszer"], [R`Hosszú behelyettesítésben elszámoltam.`, "hibak"]] }
  ]
},

"masodfoku": {
  learn: {
    aims: [R`másodfokú egyenletet megoldóképlettel, szorzattá alakítással és teljes négyzetté alakítással megoldani;`, R`a diszkriminánsból megmondani a valós gyökök számát;`, R`a gyöktényezős alakot felírni és használni;`, R`emelt szinten: a megoldóképletet és a Viète-formulákat levezetni, paraméteres, törtes egyenletet és egyszerű másodfokú rendszert megoldani.`],
    exam: R`Szinte minden feladatsorban van legalább egy másodfokú egyenlet, sokszor egy szöveges vagy geometriai feladat belsejében. A szóbelin a 7. tétel a megoldóképlet levezetése.`
  },
  plain: R`<p>A megoldóképlet a <strong>teljes négyzetté alakításból</strong> jön: az $x^2+px$ kifejezést egy teljes négyzetté egészítjük ki, és utána csak gyököt kell vonni. Ezt a lépést érdemes megérteni, mert a szélsőérték-feladatoknál is ezt használjuk.</p>`,
  notation: [[R`$a$, $b$, $c$`, R`együtthatók: $a$ a négyzetes tagé ($a\ne0$), $b$ az elsőfokúé, $c$ a konstans`], [R`$D$`, R`diszkrimináns, $b^2-4ac$`], [R`$x_1$, $x_2$`, R`a gyökök (megoldások)`], [R`$\pm$`, R`„plusz-mínusz”: a két gyök egyszerre írva`], [R`$a(x-x_1)(x-x_2)$`, R`gyöktényezős alak`]],
  choose: [
    [R`hiányzik a konstans ($c=0$)`, R`kiemelés: $x(ax+b)=0$`, R`ne ossz $x$-szel`],
    [R`hiányzik az elsőfokú tag ($b=0$)`, R`$x^2=-\frac ca$, gyökvonás $\pm$-szal`, R`negatív jobb oldalnál nincs valós gyök`],
    [R`„szép” egész gyökök sejthetők`, R`szorzattá alakítás: két szám, összegük $-\frac ba$, szorzatuk $\frac ca$ (ha $a=1$)`, R`ellenőrizd visszaszorzással`],
    [R`általános eset`, R`megoldóképlet`, R`előjelek: $-b$!`],
    [R`csúcspont, legkisebb/legnagyobb érték`, R`teljes négyzetté alakítás`, R`–`],
    [R`gyökök összege, szorzata, négyzetösszege`, R`Viète-formulák`, R`előbb ellenőrizd: $D\ge0$`],
    [R`paraméteres egyenlet`, R`$a=0$ eset külön, majd $D$ vizsgálata`, R`–`]
  ],
  notWhen: [R`A megoldóképlet csak $a\ne0$ esetén használható – ha $a$ paraméter, az $a=0$ esetet külön kell megnézni.`, R`Viète-formulákból számolt eredmény értelmetlen, ha nincs valós gyök.`],
  steps: [
    [R`Rendezd $ax^2+bx+c=0$ alakra`, R`<p>Minden tag egy oldalra, csökkenő fokszám szerint. Írd ki $a$, $b$, $c$ értékét előjellel együtt.</p>`],
    [R`Keress gyors utat`, R`<p>Hiányzik $b$ vagy $c$? Látszik a szorzattá alakítás? Ha nem, jön a megoldóképlet.</p>`],
    [R`Számold ki a diszkriminánst`, R`<p>$D=b^2-4ac$. Negatív $b$-nél is $b^2$ pozitív! $D$ előjele megmutatja, hány gyök lesz.</p>`],
    [R`Alkalmazd a megoldóképletet`, R`<p>$x_{1,2}=\frac{-b\pm\sqrt D}{2a}$ – a teljes számlálót osztod $2a$-val.</p>`],
    [R`Ellenőrizz`, R`<p>Viète-tel: $x_1+x_2=-\frac ba$, $x_1x_2=\frac ca$; vagy visszahelyettesítéssel. Szöveges feladatnál vesd össze a szöveggel.</p>`]
  ],
  exMeta: [
    { goal: R`A gyökök és a szorzat alak.`, data: R`$a=2$, $b=-5$, $c=-3$.`, why: R`A gyökök nem ránézésre adódnak, ezért megoldóképlet; a gyöktényezős alakhoz a gyökök kellenek.`, check: R`Viète: $3+\left(-\frac12\right)=\frac52=-\frac ba$ ✓, $3\cdot\left(-\frac12\right)=-\frac32=\frac ca$ ✓.` },
    { goal: R`A téglalap két oldala.`, data: R`$a+b=17$ (a kerület fele), $ab=60$.`, why: R`Két ismeretlen, összeg és szorzat ismert – ez másodfokú egyenletre vezet (Viète szerint a két oldal a $t^2-17t+60=0$ gyökei).`, check: R`$2(5+12)=34$ és $5\cdot12=60$ ✓.` },
    { goal: R`$x_1^2+x_2^2$ és $\frac1{x_1}+\frac1{x_2}$.`, data: R`$x_1+x_2=3$, $x_1x_2=\frac12$.`, why: R`A gyökök irracionálisak lennének; a kért kifejezések viszont szimmetrikusak, így kifejezhetők összegükkel és szorzatukkal.`, check: R`A gyökök $\frac{3\pm\sqrt7}2$; számológéppel $2{,}823^2+0{,}177^2\approx8$ ✓.` },
    { goal: R`A törtes egyenlet megoldásai.`, data: R`$x^2-4=(x-2)(x+2)$ a közös nevező; ÉT: $x\ne\pm2$.`, why: R`A nevezőkkel szorzás következmény-átalakítás, ezért az ÉT-vel szűrünk.`, check: R`$x=0$ az eredetiben: $0-2=-2$ ✓.` },
    { goal: R`A paraméter azon értékei, amelyekre két különböző valós gyök van.`, data: R`$a=m$, $b=-4$, $c=1$; $D=16-4m$.`, why: R`A „két különböző valós gyök” feltétel a diszkrimináns pozitivitása, de csak ha az egyenlet tényleg másodfokú ($m\ne0$).`, check: R`$m=3$: $3x^2-4x+1=0$, gyökök $1$ és $\frac13$ ✓; $m=4$: $D=0$, csak egy gyök ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Teljes négyzetté alakítás",
      q: R`Alakítsd teljes négyzetté az $x^2-6x+5$ kifejezést! Ennek segítségével oldd meg az $x^2-6x+5=0$ egyenletet, és add meg a kifejezés legkisebb értékét!`,
      goal: R`A teljes négyzetes alak, a gyökök és a minimum.`,
      data: R`$x^2+px=\left(x+\frac p2\right)^2-\frac{p^2}4$; itt $p=-6$, $\frac p2=-3$.`,
      why: R`A teljes négyzetes alakból egyszerre olvasható le a megoldás (gyökvonással) és a legkisebb érték (a négyzet nemnegatív).`,
      steps: [R`$x^2-6x+5=(x-3)^2-9+5=(x-3)^2-4$.`, R`Egyenlet: $(x-3)^2=4$, így $x-3=2$ vagy $x-3=-2$.`, R`$x_1=5$, $x_2=1$.`, R`Mivel $(x-3)^2\ge0$, a kifejezés legkisebb értéke $-4$, és ezt $x=3$-nál veszi fel.`],
      check: R`Megoldóképlettel: $x=\frac{6\pm\sqrt{36-20}}2=\frac{6\pm4}2$, azaz 5 és 1 ✓. A minimumhely a két gyök számtani közepe: $\frac{1+5}2=3$ ✓.`,
      ans: R`$(x-3)^2-4$; $x_1=5$, $x_2=1$; a legkisebb érték $-4$ ($x=3$-nál).` }
  ],
  mistakeWhy: [
    [R`A képletben $-b$ szerepel; ha $b$ negatív, $-b$ pozitív.`, R`Írd fel külön: $b=-5$, $-b=5$.`],
    [R`A törtvonal a teljes számlálóra vonatkozik.`, R`Írd a $-b\pm\sqrt D$ kifejezést zárójelbe, vagy számold ki előbb a számlálót.`],
    [R`Ha $a=0$, az egyenlet elsőfokú, és a diszkriminánsnak nincs értelme.`, R`Paraméteres feladat első sora: „ha $a=0$, akkor…”.`],
    [R`A Viète-formulák a gyökökre vonatkoznak; ha nincs valós gyök, a „gyökök négyzetösszege” értelmetlen.`, R`Előbb mutasd meg, hogy $D\ge0$.`],
    [R`A nevezőt nullává tevő érték nem lehet megoldás, akkor sem, ha a rendezett egyenletnek gyöke.`, R`Írd fel az ÉT-t az elején, és a végén vesd össze vele a gyököket.`]
  ],
  sumTable: [[R`$c=0$`, R`kiemelés`, R`–`], [R`$b=0$`, R`$x^2=-\frac ca$`, R`$-\frac ca\ge0$`], [R`általános`, R`$\frac{-b\pm\sqrt D}{2a}$`, R`$a\ne0$`], [R`szélsőérték`, R`teljes négyzet`, R`–`], [R`összeg, szorzat`, R`Viète`, R`$D\ge0$`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem találtam a két számot.`, "modszer"], [R`Nem ismertem fel a teljes négyzetet.`, "fogalmak"]] },
    { t: 6, pts: 5, diag: [[R`Nem jutott eszembe a Viète-féle visszavezetés.`, "peldak"], [R`A behelyettesítésnél elszámoltam.`, "hibak"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam a Viète-formulákat alkalmazni.`, "fogalmak"], [R`Nem ellenőriztem, van-e valós gyök.`, "hibak"], [R`Nem tudtam a $p$-ben másodfokú kifejezés minimumát megkeresni.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Írj fel egész együtthatós másodfokú egyenletet, amelynek gyökei $2$ és $-\frac32$!`,
      hints: [R`Gyöktényezős alak: $(x-2)\left(x+\frac32\right)=0$.`, R`Szorozd meg 2-vel, hogy egész együtthatókat kapj.`],
      sol: R`$(x-2)\left(x+\frac32\right)=0$, kétszerezve $(x-2)(2x+3)=0$, kifejtve $2x^2-x-6=0$. Ellenőrzés Viète-tel: $x_1+x_2=\frac12=-\frac{-1}2$ ✓, $x_1x_2=-3=\frac{-6}2$ ✓.`,
      diag: [[R`Nem tudtam a gyöktényezős alakot.`, "fogalmak"], [R`Előjelhibát vétettem a $\left(x+\frac32\right)$ tényezőben.`, "hibak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Az $m$ valós paraméter mely értékeire lesz az $x^2-(m+1)x+m=0$ egyenlet egyik gyöke a másiknak kétszerese?`,
      hints: [R`Próbáld szorzattá alakítani: $x=1$ gyök-e?`, R`$x^2-(m+1)x+m=(x-1)(x-m)$.`],
      sol: R`$x=1$ behelyettesítve $1-(m+1)+m=0$, tehát gyök; a gyöktényezős alak $(x-1)(x-m)=0$, a gyökök $1$ és $m$. Az egyik a másik kétszerese: $m=2$ vagy $1=2m$, azaz $m=\frac12$. Ellenőrzés: $m=2$: gyökök 1 és 2 ✓; $m=\frac12$: gyökök 1 és $\frac12$ ✓.`,
      diag: [[R`Viète-tel bonyolult egyenletrendszert kaptam, és elakadtam.`, "modszer", R`Először keress „szép” gyököt`], [R`Csak az egyik esetet vettem.`, "hibak"]] }
  ]
},

"magasabb-gyokos": {
  learn: {
    aims: [R`másodfokúra visszavezethető egyenleteket új ismeretlennel megoldani, és visszahelyettesíteni;`, R`gyökös egyenletet kikötéssel, a gyök elkülönítésével és négyzetre emeléssel megoldani;`, R`a hamis gyököket ellenőrzéssel kiszűrni;`, R`emelt szinten: két négyzetre emelést igénylő gyökös egyenletet és abszolútértékes egyenletet esetszétválasztással megoldani.`],
    exam: R`Emelt szinten gyakori részfeladat; a javítókulcs külön pontot ad a kikötésre és az ellenőrzésre. A legtöbb pont a hamis gyök bennhagyásán vész el.`
  },
  plain: R`<p>A négyzetre emelés veszélyes lépés: a $-3$ és a $3$ négyzete is 9, így olyan „megoldások” is bejöhetnek, amelyek az eredeti egyenletet nem elégítik ki. Ezért itt az ellenőrzés kötelező.</p>`,
  notation: [[R`$t$`, R`új ismeretlen (pl. $t=x^2$, $t=\sqrt x$, $t=x^2+x$)`], [R`$\sqrt{f(x)}$`, R`négyzetgyök: értelmes, ha $f(x)\ge0$, és értéke mindig $\ge0$`], [R`$|f(x)|$`, R`abszolútérték: $f(x)$, ha $f(x)\ge0$; $-f(x)$, ha $f(x)<0$`], [R`töréspont`, R`ahol az abszolútérték belseje előjelet vált`]],
  choose: [
    [R`$x^4$ és $x^2$ (bikvadratikus)`, R`$t=x^2\ge0$`, R`negatív $t$ nem ad megoldást`],
    [R`$x$ és $\sqrt x$ együtt`, R`$t=\sqrt x\ge0$`, R`$x=t^2$ visszahelyettesítés`],
    [R`ismétlődő összetett kifejezés, pl. $(x^2+x)^2$ és $x^2+x$`, R`$t=x^2+x$`, R`minden $t$-hez másodfokú egyenlet`],
    [R`egy gyök és egy polinom`, R`gyök elkülönítése, kikötés a másik oldalra, négyzetre emelés`, R`ellenőrzés kötelező`],
    [R`két gyök`, R`az egyik gyököt elkülönítve négyzetre emelés, majd a maradékot elkülönítve még egyszer`, R`a második négyzetre emelés előtt is kikötés`],
    [R`abszolútérték`, R`töréspontok, intervallumonkénti esetek`, R`a megoldás essen az adott intervallumba`]
  ],
  notWhen: [R`Ha négyzetre emelés előtt a gyökkel egyenlő oldal negatív lehet, a kikötés nélkül hamis gyök marad bent.`],
  steps: [
    [R`Írd fel a kikötéseket`, R`<p>Gyök alatt $\ge0$; a gyökkel egyenlő oldal $\ge0$. Abszolútértéknél keresd meg a töréspontokat.</p>`],
    [R`Egyszerűsíts: új ismeretlen vagy a gyök elkülönítése`, R`<p>Új ismeretlennél írd le $t$ értékkészletét ($t\ge0$).</p>`],
    [R`Emelj négyzetre, vagy bontsd esetekre`, R`<p>$(a+b)^2=a^2+2ab+b^2$ – a kétszeres szorzat nem maradhat ki. Abszolútértéknél minden intervallumban hagyd el a jelet a megfelelő előjellel.</p>`],
    [R`Oldd meg a kapott (másodfokú) egyenletet`, R`<p>Új ismeretlennél helyettesíts vissza.</p>`],
    [R`Szűrj és ellenőrizz`, R`<p>Vesd össze a kikötésekkel és az intervallummal, majd helyettesíts az eredeti egyenletbe.</p>`]
  ],
  exMeta: [
    { goal: R`A negyedfokú egyenlet összes valós gyöke.`, data: R`Csak $x^4$ és $x^2$ szerepel; $t=x^2\ge0$.`, why: R`Az $x^4=(x^2)^2$ miatt az egyenlet $t$-ben másodfokú.`, check: R`$x=2$: $16-20+4=0$ ✓; $x=1$: $1-5+4=0$ ✓.` },
    { goal: R`A gyökös egyenlet megoldása.`, data: R`$\sqrt{x+3}\ge0$, ezért $x-3\ge0$ is kell.`, why: R`Egyetlen gyök van, és már el van különítve; négyzetre emelve másodfokú egyenletet kapunk.`, check: R`A hamis gyök ($x=1$) a kikötés ($x\ge3$) miatt is kiesik, nem csak behelyettesítéssel ✓.` },
    { goal: R`A két gyököt tartalmazó egyenlet megoldásai.`, data: R`$x\ge-1$; az egyik gyököt áttéve a jobb oldal $1+\sqrt{x+1}>0$.`, why: R`Két gyök esetén egy négyzetre emelés nem elég; az első után a megmaradt gyököt elkülönítjük, és új ismeretlennel folytatjuk.`, check: R`Mindkét gyök kielégíti az eredeti egyenletet ✓.` },
    { goal: R`Az abszolútértékes egyenlet megoldásai.`, data: R`Töréspontok: $x=1$ és $x=-2$, három intervallum.`, why: R`Minden intervallumban egyértelmű, milyen előjelű az abszolútértékek belseje, így elhagyhatók.`, check: R`$x=2$: $1+4=5$ ✓; $x=-3$: $4+1=5$ ✓.` },
    { goal: R`A negyedfokú egyenlet gyökei.`, data: R`$x^2+x$ ismétlődik.`, why: R`Kifejtve negyedfokú, nehezen kezelhető egyenletet kapnánk; az új ismeretlen két másodfokú egyenletre bontja.`, check: R`$x=2$: $(4+2)^2-8\cdot6+12=36-48+12=0$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: R`Új ismeretlen: $t=\sqrt x$`,
      q: R`Oldd meg: $x-5\sqrt x+6=0$.`,
      goal: R`Az egyenlet összes valós megoldása.`,
      data: R`ÉT: $x\ge0$. $x=\left(\sqrt x\right)^2$.`,
      why: R`$x$ és $\sqrt x$ egyszerre szerepel; $t=\sqrt x$ helyettesítéssel másodfokú egyenletet kapunk, négyzetre emelés nélkül.`,
      steps: [R`Legyen $t=\sqrt x\ge0$. Ekkor $t^2-5t+6=0$.`, R`$(t-2)(t-3)=0$, így $t=2$ vagy $t=3$; mindkettő nemnegatív.`, R`$\sqrt x=2\Rightarrow x=4$; $\sqrt x=3\Rightarrow x=9$.`],
      check: R`$x=4$: $4-10+6=0$ ✓; $x=9$: $9-15+6=0$ ✓.`,
      ans: R`$x=4$ és $x=9$.` }
  ],
  mistakeWhy: [
    [R`A kérdés $x$-re vonatkozik; $t$ csak segédmennyiség.`, R`Írd le a helyettesítést ($t=\dots$), és a végén mindig térj vissza.`],
    [R`$x^2$ nem lehet negatív, tehát $t=x^2<0$-hoz nincs valós $x$.`, R`$t$ értékkészletét írd fel a helyettesítéskor.`],
    [R`A négyzetre emelés következmény-átalakítás: a $-a=b$ esetek is bejönnek.`, R`Kikötéssel és behelyettesítéssel szűrj.`],
    [R`$(1+\sqrt u)^2=1+2\sqrt u+u$, a vegyes tag nem hagyható el.`, R`Négyzetre emelésnél írd ki a nevezetes azonosságot.`],
    [R`Egy intervallumban talált „megoldás”, amely nem abba az intervallumba esik, nem ad megoldást – ott más képlet érvényes.`, R`Minden esetnél írd mellé: „megfelel-e: …”.`]
  ],
  sumTable: [[R`$x^4$, $x^2$`, R`$t=x^2\ge0$`, R`–`], [R`$x$, $\sqrt x$`, R`$t=\sqrt x\ge0$`, R`–`], [R`$\sqrt{f}=g$`, R`négyzetre emelés`, R`$f\ge0$, $g\ge0$, ellenőrzés`], [R`$|f|$`, R`esetek a töréspontoknál`, R`intervallumba esik?`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem helyettesítettem vissza.`, "hibak"], [R`Nem jutott eszembe a $t=x^2$.`, "modszer"]] },
    { t: 4, pts: 3, diag: [[R`Nem bontottam esetekre.`, "modszer"], [R`Nem ellenőriztem, hogy a megoldás a tartományba esik-e.`, "hibak"]] },
    { t: 4, pts: 4, diag: [[R`Bennhagytam a hamis gyököt.`, "hibak"], [R`Nem írtam fel a kikötést.`, "modszer"]] },
    { t: 7, pts: 5, diag: [[R`Nem jutott eszembe az $(x+y)^2$ és $(x-y)^2$.`, "peldak"], [R`Csak két megoldást találtam a négyből.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 6, pts: 5, q: R`Oldd meg: $|x^2-4|=3x$.`,
      hints: [R`A jobb oldal miatt $3x\ge0$, azaz $x\ge0$ kell.`, R`Két eset: $x^2-4\ge0$ és $x^2-4<0$.`],
      sol: R`Mivel $|x^2-4|\ge0$, csak $x\ge0$ lehet. 1. eset: $x^2-4\ge0$ (itt $x\ge2$): $x^2-3x-4=0$, $x=4$ vagy $x=-1$; csak $x=4$ jó. 2. eset: $x^2-4<0$ (itt $0\le x<2$): $-x^2+4=3x$, $x^2+3x-4=0$, $x=1$ vagy $x=-4$; csak $x=1$ jó. Ellenőrzés: $x=4$: $12=12$ ✓; $x=1$: $|-3|=3$ ✓.`,
      diag: [[R`Nem bontottam esetekre.`, "modszer"], [R`Nem szűrtem a megoldásokat az esetek tartománya szerint.`, "hibak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Oldd meg: $\sqrt{x+5}+\sqrt x=5$.`,
      hints: [R`Kikötés: $x\ge0$. Különítsd el az egyik gyököt: $\sqrt{x+5}=5-\sqrt x$.`, R`A jobb oldal nemnegatív kell legyen: $\sqrt x\le5$.`, R`Négyzetre emelve az $x$ kiesik: $x+5=25-10\sqrt x+x$.`],
      sol: R`Kikötés: $x\ge0$, és $5-\sqrt x\ge0$, azaz $x\le25$. $\sqrt{x+5}=5-\sqrt x$; négyzetre emelve: $x+5=25-10\sqrt x+x$, $10\sqrt x=20$, $\sqrt x=2$, $x=4$. Ellenőrzés: $\sqrt9+\sqrt4=3+2=5$ ✓.`,
      diag: [[R`Mindkét gyököt egyszerre emeltem négyzetre.`, "hibak", R`Előbb különíts el egy gyököt`], [R`Elhagytam a kétszeres szorzatot.`, "hibak"], [R`Nem ellenőriztem.`, "modszer"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 2. témakör (4. rész): exponenciális és logaritmusos egyenletek, trigonometrikus egyenletek, egyenlőtlenségek, középértékek */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"exp-log-egyenletek": {
  learn: {
    aims: [R`exponenciális egyenletet közös alapra hozással, kiemeléssel, új ismeretlennel vagy logaritmálással megoldani;`, R`logaritmusos egyenletet kikötésekkel és ellenőrzéssel megoldani;`, R`exponenciális folyamatot (növekedés, bomlás, értékcsökkenés) $N_0q^t$ alakban felírni;`, R`„hány év alatt…” kérdésre logaritmussal válaszolni, a relációjel helyes kezelésével.`],
    exam: R`Az exponenciális folyamatok (kamat, népesség, bomlás) szinte minden évben előkerülnek közép- és emelt szinten is. Emelt szinten a logaritmusos egyenletnél a kikötés és az ellenőrzés külön pontot ér.`
  },
  plain: R`<p>Az exponenciális egyenletben az ismeretlen a <strong>kitevőben</strong> van. A legegyszerűbb, ha mindkét oldalt ugyanazon alap hatványaként írjuk fel – ekkor a kitevők egyenlők. Ha ez nem megy, mindkét oldal logaritmusát vesszük, és a kitevő „lejön” szorzóként.</p>`,
  notation: [[R`$N_0$`, R`kezdőérték (a folyamat elején, $t=0$-kor)`], [R`$q$`, R`időegységenkénti szorzó: $1+\frac p{100}$ vagy $1-\frac p{100}$`], [R`$t$`, R`eltelt idő (időegységben)`], [R`$T$`, R`felezési (vagy duplázódási) idő`], [R`$t=a^x$`, R`új ismeretlen; $t>0$`]],
  choose: [
    [R`a két oldal ugyanazon alap hatványa`, R`kitevők egyenlővé tétele`, R`$a>0$, $a\ne1$`],
    [R`azonos alap, eltérő kitevő, összeg ($3^{x+1}+3^x$)`, R`kiemelés a legkisebb hatvánnyal`, R`–`],
    [R`$a^{2x}$ és $a^x$ együtt`, R`$t=a^x>0$`, R`negatív $t$ elvetendő`],
    [R`különböző alapok, közös alap nincs`, R`logaritmálás: $x=\frac{\lg b}{\lg a}$`, R`$b>0$`],
    [R`logaritmusos egyenlet`, R`kikötés → azonosságokkal egy log mindkét oldalon → definíció`, R`a végén ellenőrzés a kikötéssel`],
    [R`„hány év/óra alatt lesz…”`, R`$N_0q^t=N$ vagy egyenlőtlenség, logaritmálás`, R`$\lg q<0$ esetén osztáskor fordul a reláció`]
  ],
  notWhen: [R`Az $\lg x^2=2\lg x$ átírás csak $x>0$ esetén ekvivalens; ha $x$ negatív is lehet, $2\lg|x|$ a helyes.`],
  steps: [
    [R`Kikötés (logaritmusnál)`, R`<p>Minden logaritmus argumentuma $>0$. Exponenciálisnál nincs kikötés, de az értékkészlet ($a^x>0$) segít.</p>`],
    [R`Egyszerűsíts`, R`<p>Közös alapra hozás, kiemelés, vagy logaritmus-azonosságok, amíg mindkét oldalon egyetlen hatvány vagy logaritmus marad.</p>`],
    [R`Szabadítsd ki az ismeretlent`, R`<p>Azonos alapnál a kitevők egyenlők; logaritmusnál a definíció ($\log_ab=c\iff b=a^c$) vagy logaritmálás.</p>`],
    [R`Oldd meg az új egyenletet`, R`<p>Gyakran elsőfokú vagy másodfokú; új ismeretlennél helyettesíts vissza.</p>`],
    [R`Ellenőrizz és értelmezz`, R`<p>Kikötés és behelyettesítés. Folyamatoknál: reális-e a nagyságrend (hány felezési idő, duplázódás)?</p>`]
  ],
  exMeta: [
    { goal: R`A $3^{x+1}+3^x=108$ megoldása.`, data: R`$3^{x+1}=3\cdot3^x$.`, why: R`Két, azonos alapú tag összege – közvetlenül nem hozható közös alapra, de kiemeléssel egyetlen hatvány marad.`, check: R`$3^4+3^3=81+27=108$ ✓.` },
    { goal: R`Az idő, amely alatt a C-14 mennyisége 30%-ra csökken.`, data: R`$T=5730$ év, $N(t)=N_0\cdot0{,}5^{t/T}$, a cél $\frac N{N_0}=0{,}3$.`, why: R`Az ismeretlen a kitevőben van, és a $0{,}3$ nem a $0{,}5$ szép hatványa, ezért logaritmálunk.`, check: R`$0{,}5^{1{,}737}\approx0{,}300$ ✓; az eredmény 1 és 2 felezési idő közé esik ✓.` },
    { goal: R`$4^x-3\cdot2^x-4=0$ megoldása.`, data: R`$4^x=(2^x)^2$, $2^x>0$.`, why: R`A $2^x$ és a négyzete szerepel: új ismeretlennel másodfokú egyenlet.`, check: R`$16-12-4=0$ ✓.` },
    { goal: R`A logaritmusos egyenlet megoldása.`, data: R`Kikötés: $x>1$; $\log_2u+\log_2v=\log_2(uv)$.`, why: R`A két logaritmust az azonossággal egyetlen logaritmussá vonjuk össze, majd a definícióval eltüntetjük.`, check: R`A $-3$ a kikötés miatt kiesik; behelyettesítve $\log_2(-2)$ nem is értelmes ✓.` },
    { goal: R`Az exponenciális egyenletrendszer megoldása.`, data: R`$4^y=2^{2y}$, $9^y=3^{2y}$.`, why: R`Mindkét egyenlet egy-egy közös alapra hozható, így két lineáris egyenletet kapunk.`, check: R`$2^2\cdot4^{1{,}5}=4\cdot8=32$ ✓; $\frac{9}{9^{1{,}5}}=\frac9{27}=\frac13$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Duplázódási idő és logaritmálás",
      q: R`Egy baktériumtenyészet egyedszáma 3 óránként megduplázódik. Kezdetben 500 baktérium van. Hány óra múlva lesz a számuk 20 000?`,
      goal: R`Az az idő (órában), amikor az egyedszám eléri a 20 000-et.`,
      data: R`$N(t)=500\cdot2^{t/3}$; a cél $N(t)=20\,000$.`,
      why: R`A szorzó (2) és az időegység (3 óra) adott, a kitevő ismeretlen; a 40 nem a 2 egész kitevős hatványa, ezért logaritmálunk.`,
      steps: [R`$500\cdot2^{t/3}=20\,000$, ezért $2^{t/3}=40$.`, R`Logaritmálva: $\frac t3=\log_240=\frac{\lg40}{\lg2}\approx\frac{1{,}6021}{0{,}3010}\approx5{,}322$.`, R`$t\approx3\cdot5{,}322\approx15{,}97$ óra.`],
      check: R`5 duplázódás (15 óra) után $500\cdot32=16\,000$, 6 után (18 óra) $32\,000$ – a 20 000 valóban 15 és 18 óra között van ✓.`,
      ans: R`Kb. 16 óra múlva.` }
  ],
  mistakeWhy: [
    [R`Azonos hatványok összegénél a hatványt szorozzuk 2-vel, nem a kitevőt.`, R`$2^x+2^x=2\cdot2^x=2^{x+1}$ – emeld ki a közös hatványt.`],
    [R`$2^x$ minden valós $x$-re pozitív, így negatív értéket nem vehet fel.`, R`Írd fel a helyettesítéskor: $t>0$.`],
    [R`Átalakítás után olyan érték is kijöhet, amelyre az eredeti logaritmus nem értelmes.`, R`Első sor: kikötés; utolsó sor: összevetés a kikötéssel.`],
    [R`$\lg x^2$ minden $x\ne0$-ra értelmes, de $2\lg x$ csak $x>0$-ra; az átírás elvesztheti a negatív megoldásokat.`, R`Ha $x$ negatív is lehet: $\lg x^2=2\lg|x|$.`]
  ],
  sumTable: [[R`közös alap`, R`kitevők egyenlők`, R`–`], [R`$a^{2x}$, $a^x$`, R`$t=a^x>0$`, R`–`], [R`különböző alapok`, R`logaritmálás`, R`–`], [R`log-egyenlet`, R`kikötés, egy log, definíció`, R`argumentum $>0$`], [R`folyamat`, R`$N_0q^t$`, R`$q<1$: fordul a reláció`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem írtam a 125-öt 5 hatványaként.`, "modszer"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam felírni a modellt.`, "peldak"], [R`Nem fordítottam meg a relációt.`, "hibak"], [R`Rosszul kerekítettem az évek számát.`, "peldak"]] },
    { t: 5, pts: 4, diag: [[R`Nem jutott eszembe az új ismeretlen.`, "modszer"], [R`Nem írtam kikötést.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Oldd meg: $2^{x+2}-2^x=24$.`,
      hints: [R`$2^{x+2}=4\cdot2^x$.`, R`Emeld ki a $2^x$-et.`],
      sol: R`$4\cdot2^x-2^x=3\cdot2^x=24$, így $2^x=8=2^3$, $x=3$. Ellenőrzés: $32-8=24$ ✓.`,
      diag: [[R`Nem jutott eszembe a kiemelés.`, "modszer"], [R`A $2^{x+2}$-t $2^x+2^2$-nek írtam.`, "hibak"]] },
    { lvl: 3, t: 5, pts: 4, q: R`Oldd meg: $\log_2x+\log_4x=6$.`,
      hints: [R`Kikötés: $x>0$.`, R`Térj át 2-es alapra: $\log_4x=\frac{\log_2x}{\log_24}=\frac{\log_2x}2$.`],
      sol: R`Kikötés: $x>0$. $\log_4x=\frac12\log_2x$, így $\frac32\log_2x=6$, $\log_2x=4$, $x=16$. Ellenőrzés: $\log_216+\log_416=4+2=6$ ✓.`,
      diag: [[R`Nem tudtam a két különböző alapot kezelni.`, "modszer"], [R`Az áttérési képletet rosszul írtam fel.`, "hibak"]] }
  ]
},

"trig-egyenletek": {
  learn: {
    aims: [R`a $\sin x=a$, $\cos x=a$, $\mathrm{tg}\,x=a$ alapegyenletek összes megoldását felírni;`, R`azonosságokkal egyetlen szögfüggvényre hozni az egyenletet;`, R`másodfokúra visszavezethető trigonometrikus egyenletet megoldani a $|t|\le1$ feltétellel;`, R`egy adott intervallumba eső megoldásokat kiválasztani.`],
    exam: R`Emelt szinten szinte minden évben van trigonometrikus egyenlet. A pontok egy részét az „összes megoldás” helyes felírása ($+2k\pi$, $k\in\mathbb Z$) és mindkét „ág” megtalálása adja.`
  },
  plain: R`<p>A szögfüggvények <strong>periodikusak</strong>: a szinusz és a koszinusz $2\pi$ (360°) után, a tangens $\pi$ (180°) után ismétli magát. Ezért egy trigonometrikus egyenletnek általában végtelen sok megoldása van – elég egy perióduson belül megtalálni őket, és hozzáadni a periódus egész számú többszöröseit.</p>`,
  notation: [[R`$k\in\mathbb Z$`, R`tetszőleges egész szám; minden $k$ egy-egy megoldást ad`], [R`$2k\pi$`, R`a szinusz és koszinusz periódusának többszörösei`], [R`$k\pi$`, R`a tangens periódusának többszörösei`], [R`$\alpha$`, R`egy (alap)megoldás, pl. a számológép által adott érték vagy nevezetes szög`], [R`$t=\sin x$`, R`új ismeretlen; $-1\le t\le1$`]],
  choose: [
    [R`$\sin x=a$`, R`$x=\alpha+2k\pi$ vagy $x=\pi-\alpha+2k\pi$`, R`$|a|\le1$, különben nincs megoldás`],
    [R`$\cos x=a$`, R`$x=\pm\alpha+2k\pi$`, R`$|a|\le1$`],
    [R`$\mathrm{tg}\,x=a$`, R`$x=\alpha+k\pi$`, R`minden valós $a$-ra van megoldás`],
    [R`$\sin^2$ és $\cos$ (vagy fordítva) vegyesen`, R`$\sin^2x=1-\cos^2x$, majd új ismeretlen`, R`$|t|\le1$`],
    [R`$\sin2x$, $\cos2x$ szerepel`, R`kétszeres szögek azonosságai`, R`–`],
    [R`közös szögfüggvény-tényező (pl. $\cos x$ mindkét tagban)`, R`kiemelés, szorzat $=0$`, R`ne ossz vele`],
    [R`$\sin(cx)=a$ alakú (pl. $\sin2x$)`, R`előbb $cx$-re oldd meg, aztán ossz $c$-vel – a periódus is osztódik`, R`–`]
  ],
  notWhen: [R`Szögfüggvénnyel osztani nem szabad, amíg nem zártad ki, hogy nulla – különben megoldások vesznek el.`],
  steps: [
    [R`Hozd egy szögfüggvényre`, R`<p>$\sin^2x+\cos^2x=1$, kétszeres szögek azonosságai. A cél: egyetlen fajta szögfüggvény (és ugyanaz a szög).</p>`],
    [R`Szorzattá alakítás vagy új ismeretlen`, R`<p>Közös tényezőt emelj ki; másodfokú alakban vezess be $t$-t, és szűrd a $|t|\le1$ feltétellel.</p>`],
    [R`Oldd meg az alapegyenleteket`, R`<p>Egységkörön vagy nevezetes szögekből: keresd meg egy perióduson belül az összes megoldást.</p>`],
    [R`Írd fel az összes megoldást`, R`<p>$+2k\pi$ (szinusz, koszinusz) vagy $+k\pi$ (tangens), és írd ki: $k\in\mathbb Z$.</p>`],
    [R`Intervallum esetén válogass`, R`<p>Helyettesíts be egymás után $k=0,\pm1,\dots$ értékeket, és tartsd meg az intervallumba esőket.</p>`]
  ],
  exMeta: [
    { goal: R`$2\sin x=1$ összes megoldása, és a $[0;2\pi]$-be esők.`, data: R`$\sin x=\frac12$; nevezetes szög: $\frac\pi6$.`, why: R`Alapegyenlet: az egységkörön két pont $y$ koordinátája $\frac12$.`, check: R`$\sin\frac{5\pi}6=\sin\left(\pi-\frac\pi6\right)=\frac12$ ✓.` },
    { goal: R`A másodfokú trigonometrikus egyenlet összes megoldása.`, data: R`$t=\cos x$, $|t|\le1$.`, why: R`Egyetlen szögfüggvény és a négyzete szerepel – új ismeretlennel másodfokú.`, check: R`$x=\frac{2\pi}3$: $2\cdot\frac14+\frac12-1=0$ ✓.` },
    { goal: R`$\sin2x=\cos x$ összes megoldása.`, data: R`$\sin2x=2\sin x\cos x$.`, why: R`Az azonosság után mindkét tagban szerepel $\cos x$, ezért kiemeléssel szorzattá alakítunk.`, check: R`$x=\frac\pi2$: $\sin\pi=0=\cos\frac\pi2$ ✓.` }
  ],
  exAdd: [
    { extra: true, lvl: "kozep", title: "Kétszeres szög az argumentumban",
      q: R`Oldd meg a valós számok halmazán: $\sin2x=\dfrac{\sqrt3}2$. Add meg a $[0;\pi]$ intervallumba eső megoldásokat is!`,
      goal: R`Az összes megoldás, és a $[0;\pi]$-be esők.`,
      data: R`$\sin u=\frac{\sqrt3}2$ megoldásai: $u=\frac\pi3+2k\pi$ vagy $u=\frac{2\pi}3+2k\pi$; itt $u=2x$.`,
      why: R`Előbb az argumentumra ($2x$) oldjuk meg az alapegyenletet, utána osztunk 2-vel – így a periódus is feleződik.`,
      steps: [R`$2x=\frac\pi3+2k\pi$ vagy $2x=\frac{2\pi}3+2k\pi$.`, R`2-vel osztva: $x=\frac\pi6+k\pi$ vagy $x=\frac\pi3+k\pi$, $k\in\mathbb Z$.`, R`$[0;\pi]$-ben ($k=0$): $\frac\pi6$ és $\frac\pi3$; $k=1$-re már $\pi$-nél nagyobbak adódnak.`],
      check: R`$\sin\left(2\cdot\frac\pi6\right)=\sin\frac\pi3=\frac{\sqrt3}2$ ✓; $\sin\frac{2\pi}3=\frac{\sqrt3}2$ ✓.`,
      ans: R`$x=\frac\pi6+k\pi$ vagy $x=\frac\pi3+k\pi$ ($k\in\mathbb Z$); a $[0;\pi]$-ben: $\frac\pi6$ és $\frac\pi3$.` }
  ],
  mistakeWhy: [
    [R`Egy perióduson belül a szinuszgörbe kétszer metszi a vízszintes egyenest.`, R`Mindig írd fel a második ágat is: $\pi-\alpha$.`],
    [R`A periodicitás miatt végtelen sok megoldás van; egy szám nem írja le mindet.`, R`Zárd minden megoldást $+2k\pi$-vel (tangensnél $+k\pi$-vel), és írd ki: $k\in\mathbb Z$.`],
    [R`Osztáskor elvesznek azok a megoldások, ahol az osztó szögfüggvény 0.`, R`Emeld ki a közös tényezőt, és a szorzat nullára vonatkozó szabályt használd.`],
    [R`A szinusz és a koszinusz értéke $-1$ és $1$ közé esik.`, R`Új ismeretlennél szűrj: $|t|\le1$.`],
    [R`A $\pi$-t és a $180°$-ot egy képletben keverve értelmetlen számot kapsz.`, R`Döntsd el az elején: fok vagy radián, és maradj annál.`]
  ],
  sumTable: [[R`$\sin x=a$`, R`$\alpha+2k\pi$, $\pi-\alpha+2k\pi$`, R`$|a|\le1$`], [R`$\cos x=a$`, R`$\pm\alpha+2k\pi$`, R`$|a|\le1$`], [R`$\mathrm{tg}\,x=a$`, R`$\alpha+k\pi$`, R`–`], [R`másodfokú alak`, R`$t=\sin x$ vagy $\cos x$`, R`$|t|\le1$`], [R`közös tényező`, R`kiemelés`, R`ne ossz`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Rossz periódust írtam ($2k\pi$).`, "fogalmak"]] },
    { t: 5, pts: 4, diag: [[R`Nem írtam át a $\sin^2x$-et.`, "modszer"], [R`Csak egy ágat adtam meg.`, "hibak"]] },
    { t: 7, pts: 5, diag: [[R`Nem tudtam a $\cos2x$ megfelelő alakját.`, "fogalmak"], [R`Kihagytam egy megoldást az intervallumban.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Oldd meg a $[0;2\pi]$ intervallumon: $2\cos x+\sqrt3=0$.`,
      hints: [R`$\cos x=-\frac{\sqrt3}2$.`, R`$\cos\frac\pi6=\frac{\sqrt3}2$; a negatív érték a II. és III. negyedben van.`],
      sol: R`$\cos x=-\frac{\sqrt3}2$. A koszinusz a II. és III. negyedben negatív: $x=\pi-\frac\pi6=\frac{5\pi}6$ és $x=\pi+\frac\pi6=\frac{7\pi}6$. (Az összes megoldás: $x=\pm\frac{5\pi}6+2k\pi$.)`,
      diag: [[R`Rossz negyedben kerestem a szöget.`, "fogalmak"], [R`Csak egy megoldást találtam.`, "hibak"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Oldd meg a valós számok halmazán: $\mathrm{tg}\,x=2\sin x$.`,
      hints: [R`Kikötés: $\cos x\ne0$. Írd fel: $\frac{\sin x}{\cos x}=2\sin x$.`, R`Rendezd 0-ra, és emeld ki a $\sin x$-et.`],
      sol: R`Kikötés: $\cos x\ne0$. $\frac{\sin x}{\cos x}-2\sin x=0$, $\sin x\left(\frac1{\cos x}-2\right)=0$. Vagy $\sin x=0$: $x=k\pi$ (itt $\cos x=\pm1\ne0$ ✓); vagy $\cos x=\frac12$: $x=\pm\frac\pi3+2k\pi$. Összesen: $x=k\pi$ vagy $x=\pm\frac\pi3+2k\pi$, $k\in\mathbb Z$.`,
      diag: [[R`$\sin x$-szel osztottam, és elvesztek a $k\pi$ megoldások.`, "hibak"], [R`Nem írtam kikötést a tangens miatt.`, "modszer"]] }
  ]
},

"egyenlotlensegek": {
  learn: {
    aims: [R`első- és másodfokú egyenlőtlenséget megoldani, a relációjel helyes kezelésével;`, R`másodfokú egyenlőtlenséget a parabola állása alapján megoldani;`, R`törtes és szorzat alakú egyenlőtlenséget előjeltáblázattal megoldani;`, R`emelt szinten: rendszereket, gyökös, abszolútértékes, exponenciális, logaritmusos és trigonometrikus egyenlőtlenségeket megoldani.`],
    exam: R`Egyenlőtlenség gyakran értelmezési tartomány vagy szöveges feltétel formájában jelenik meg. Emelt szinten tipikus hiba a csökkenő függvénynél vagy negatív szorzónál el nem fordított relációjel.`
  },
  plain: R`<p>Az egyenlőtlenség megoldása általában nem néhány szám, hanem egy egész <strong>intervallum</strong> (vagy intervallumok uniója). Az átalakítások ugyanazok, mint egyenleteknél, egy fontos kivétellel: <strong>negatív számmal szorozva vagy osztva a reláció megfordul</strong> (pl. $3>2$, de $-3<-2$).</p><p>Ugyanez igaz, ha egy csökkenő függvényt alkalmazunk mindkét oldalra (pl. $\frac12$ alapú logaritmus). A biztos módszer: a határpontokat (ahol egyenlőség van) kiszámoljuk, és utána megnézzük, melyik tartományban teljesül az egyenlőtlenség – ábrával vagy próbaszámmal.</p>`,
  notation: [[R`$<$, $\le$, $>$, $\ge$`, R`relációjelek; az egyenlőséget is megengedő ($\le$, $\ge$) jelnél a határpont is megoldás`], [R`$]a;b[$, $[a;b]$`, R`nyílt, illetve zárt intervallum`], [R`$\cup$`, R`unió: „vagy” – két különálló tartomány`], [R`$\cap$`, R`metszet: rendszernél mindkét feltétel`], [R`előjeltáblázat`, R`a tényezők előjele tartományonként`]],
  choose: [
    [R`elsőfokú`, R`rendezés; negatív együtthatóval osztva fordítsd a relációt`, R`–`],
    [R`másodfokú`, R`zérushelyek + parabola állása (vagy előjeltáblázat)`, R`$D<0$ esetén mindig azonos előjelű`],
    [R`tört vagy szorzat $\gtrless0$`, R`előjeltáblázat`, R`ne szorozz ismeretlen előjelű nevezővel`],
    [R`$|f(x)|<r$ vagy $>r$`, R`távolság / esetek`, R`$<$: egy intervallum, $>$: két tartomány`],
    [R`$\sqrt{f(x)}$ az egyik oldalon`, R`ÉT, előjel szerinti esetek, csak nemnegatív oldalak mellett négyzetre emelés`, R`–`],
    [R`exponenciális, logaritmusos`, R`közös alap, a monotonitás szerint`, R`$0<a<1$: fordul; log: argumentum $>0$`],
    [R`trigonometrikus`, R`határpontok az egyenletből, grafikon vagy egységkör alapján`, R`periódus`],
    [R`több feltétel egyszerre`, R`rendszer: a megoldáshalmazok metszete`, R`–`]
  ],
  steps: [
    [R`ÉT és rendezés`, R`<p>Írd fel a kikötéseket, és rendezd úgy, hogy az egyik oldalon 0 legyen (törtnél és szorzatnál ez kötelező).</p>`],
    [R`Határpontok`, R`<p>Oldd meg a hozzá tartozó egyenletet: ezek a pontok osztják tartományokra a számegyenest.</p>`],
    [R`Előjel tartományonként`, R`<p>Parabola állása, előjeltáblázat vagy próbaszám: hol teljesül az egyenlőtlenség?</p>`],
    [R`Határpontok külön`, R`<p>$\le$, $\ge$ esetén a zérushely benne van; a nevező zérushelye soha.</p>`],
    [R`Metszet az ÉT-vel, válasz intervallummal`, R`<p>Rendszernél metszet, „vagy”-nál unió. Írd fel intervallumokkal.</p>`]
  ],
  exMeta: [
    { goal: R`$x^2-5x+6<0$ megoldáshalmaza.`, data: R`Zérushelyek: 2 és 3; $a=1>0$.`, why: R`A felfelé nyíló parabola a két zérushely között van az $x$-tengely alatt.`, check: R`Próba: $x=2{,}5$: $6{,}25-12{,}5+6=-0{,}25<0$ ✓; $x=0$: $6>0$, nem megoldás ✓.` },
    { goal: R`$\frac{x-1}{x+2}\ge0$ megoldáshalmaza.`, data: R`Zérushelyek: 1 (számláló), $-2$ (nevező).`, why: R`A nevező előjele nem ismert, ezért előjeltáblázattal dolgozunk, nem szorzunk vele.`, check: R`$x=-3$: $\frac{-4}{-1}=4\ge0$ ✓; $x=0$: $-\frac12<0$ ✓.` },
    { goal: R`$\sqrt{x+2}>x$ megoldáshalmaza.`, data: R`ÉT: $x\ge-2$.`, why: R`Négyzetre emelni csak akkor szabad, ha mindkét oldal nemnegatív, ezért $x$ előjele szerint esetekre bontunk.`, check: R`$x=-1$: $1>-1$ ✓; $x=2$: $2>2$ hamis, tehát a 2 nincs benne ✓.` },
    { goal: R`Két egyenlőtlenség (exponenciális és logaritmusos) megoldása.`, data: R`$\frac12=2^{-1}$; $\log_{\frac13}9=-2$; kikötés: $x>1$.`, why: R`Közös alapra hozva a monotonitás dönti el, megmarad-e a reláció; a $\frac13$ alapú logaritmus csökkenő.`, check: R`(b) $x=10$: $\log_{\frac13}9=-2\ge-2$ ✓; $x=28$: $\log_{\frac13}27=-3<-2$, nem megoldás ✓.` },
    { goal: R`$\sin x>\frac12$ megoldása $[0;2\pi]$-ben.`, data: R`Határpontok: $\frac\pi6$, $\frac{5\pi}6$.`, why: R`A szinuszgörbe alakjából látszik, hol van a $\frac12$ fölött.`, check: R`$x=\frac\pi2$: $1>\frac12$ ✓; $x=\pi$: $0$, nem megoldás ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Másodfokú egyenlőtlenség rendezéssel",
      q: R`Oldd meg: $x^2\ge2x+3$.`,
      goal: R`Az egyenlőtlenség megoldáshalmaza intervallumokkal.`,
      data: R`Rendezve: $x^2-2x-3\ge0$; zérushelyek a $x^2-2x-3=0$ egyenletből.`,
      why: R`Egy oldalra rendezve egy felfelé nyíló parabola előjelét kell vizsgálni.`,
      steps: [R`$x^2-2x-3=(x-3)(x+1)$, zérushelyek: $-1$ és $3$.`, R`A parabola felfelé nyílik, a zérushelyeken kívül pozitív.`, R`A $\ge$ miatt a zérushelyek is megoldások.`],
      check: R`$x=0$: $0\ge3$ hamis ✓ (nincs a megoldásban); $x=4$: $16\ge11$ ✓; $x=-1$: $1\ge1$ ✓.`,
      ans: R`$x\le-1$ vagy $x\ge3$, azaz $]-\infty;-1]\cup[3;\infty[$.` }
  ],
  mistakeWhy: [
    [R`Negatív számmal szorozva a számegyenes „tükröződik”: ami nagyobb volt, kisebb lesz.`, R`Minden osztás előtt nézd meg az osztó előjelét.`],
    [R`Ha a nevező negatív, a keresztbe szorzás megfordítaná a relációt – de nem tudjuk előre.`, R`Rendezz 0-ra, és előjeltáblázatot használj.`],
    [R`$0<a<1$ esetén az $a^x$ és a $\log_ax$ csökkenő, így a nagyobb bemenethez kisebb érték tartozik.`, R`Írd le: „a függvény csökkenő, ezért a reláció megfordul”.`],
    [R`Rendszernél mindkét feltételnek egyszerre kell teljesülnie.`, R`Rajzold egymás alá a két megoldáshalmazt, és a közös részt vedd.`],
    [R`$x^2>4$ negatív $x$-ekre is teljesül (pl. $x=-3$).`, R`Gyökvonásnál gondolj az abszolútértékre: $x^2>4\iff|x|>2$.`]
  ],
  sumTable: [[R`negatív szorzó`, R`fordul a reláció`, R`–`], [R`másodfokú`, R`zérushely + parabola`, R`–`], [R`törtes`, R`előjeltáblázat`, R`nevező $\ne0$`], [R`exp., log.`, R`monotonitás`, R`$0<a<1$: fordul`], [R`rendszer`, R`metszet`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem fordítottam meg a relációt.`, "hibak"]] },
    { t: 4, pts: 4, diag: [[R`Uniót vettem metszet helyett.`, "hibak"], [R`Az első egyenlőtlenséget rosszul oldottam meg.`, "peldak"]] },
    { t: 2, pts: 2, diag: [[R`Nem értem az abszolútértéket távolságként.`, "fogalmak"]] },
    { t: 7, pts: 5, diag: [[R`Nem készítettem előjeltáblázatot.`, "modszer"], [R`Az 1-et is a megoldáshoz vettem.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Oldd meg: $2^{x-1}\le16$.`,
      hints: [R`$16=2^4$.`, R`A $2^t$ függvény növekvő, így a reláció megmarad.`],
      sol: R`$2^{x-1}\le2^4$; mivel a 2 alapú exponenciális függvény szigorúan növekvő, $x-1\le4$, azaz $x\le5$. Megoldás: $]-\infty;5]$.`,
      diag: [[R`Nem hoztam közös alapra.`, "modszer"], [R`Nem tudtam, megfordul-e a reláció.`, "fogalmak"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Oldd meg: $|x+1|>2x-4$.`,
      hints: [R`Töréspont: $x=-1$.`, R`$x\ge-1$: $x+1>2x-4$. $x<-1$: $-x-1>2x-4$.`],
      sol: R`1. eset, $x\ge-1$: $x+1>2x-4$, $x<5$; a feltétellel $-1\le x<5$. 2. eset, $x<-1$: $-x-1>2x-4$, $-3x>-3$, $x<1$; a feltétellel $x<-1$. Unió: $x<5$, azaz $]-\infty;5[$. Ellenőrzés: $x=4$: $5>4$ ✓; $x=5$: $6>6$ hamis ✓.`,
      diag: [[R`Nem bontottam esetekre.`, "modszer"], [R`Negatív számmal osztva nem fordítottam a relációt.`, "hibak"], [R`Nem metszettem az esetek feltételével.`, "peldak"]] }
  ]
},

"kozepertekek": {
  learn: {
    aims: [R`két pozitív szám számtani, mértani, harmonikus és négyzetes közepét kiszámolni;`, R`a közepek sorrendjét ismerni és alkalmazni;`, R`a számtani és mértani közép közötti egyenlőtlenséget bizonyítani;`, R`szélsőérték-feladatot megoldani a közepekkel, az egyenlőség esetének ellenőrzésével.`],
    exam: R`Emelt szinten a bizonyítás a szóbelin gyakori; az írásbelin szélsőérték-feladatokban használható gyors eszköz (állandó összeg vagy szorzat).`
  },
  plain: R`<p>Két szám „közepe” sokféleképpen értelmezhető. A <strong>számtani közép</strong> az átlag, a <strong>mértani közép</strong> az a szám, amelyet kétszer összeszorozva ugyanazt kapjuk, mint a két szám szorzatát (pl. egy téglalappal azonos területű négyzet oldala). A <strong>harmonikus közép</strong> az átlagsebességnél jön elő, a <strong>négyzetes közép</strong> a szórásnál.</p>`,
  notation: [[R`$A$`, R`számtani közép: $\frac{a+b}2$`], [R`$G$`, R`mértani közép: $\sqrt{ab}$`], [R`$H$`, R`harmonikus közép: $\frac{2ab}{a+b}$`], [R`$Q$`, R`négyzetes közép: $\sqrt{\frac{a^2+b^2}2}$`], [R`$a,b>0$`, R`a közepeket pozitív számokra értelmezzük`]],
  choose: [
    [R`két pozitív mennyiség, összegük állandó, szorzat maximuma kell`, R`$\sqrt{ab}\le\frac{a+b}2$`, R`az egyenlőség ($a=b$) legyen megengedett`],
    [R`két pozitív tag, szorzatuk állandó, összeg minimuma kell`, R`$a+b\ge2\sqrt{ab}$`, R`pl. $x+\frac cx$ alak`],
    [R`átlagsebesség oda-vissza azonos úton`, R`harmonikus közép`, R`nem a számtani!`],
    [R`három pozitív tag`, R`$\frac{u+v+w}3\ge\sqrt[3]{uvw}$`, R`állandó szorzat vagy összeg`],
    [R`bizonyítás`, R`kiindulás egy biztosan igaz állításból: $(\sqrt a-\sqrt b)^2\ge0$`, R`–`]
  ],
  notWhen: [R`Negatív számokra az egyenlőtlenség nem igaz (pl. $a=b=-1$: $A=-1$, $G=1$).`, R`Ha a tagok szorzata nem állandó, a becslés jobb oldala is függ az ismeretlentől, így nem ad szélsőértéket.`],
  steps: [
    [R`Azonosítsd a két (vagy három) pozitív mennyiséget`, R`<p>Például a téglalap két oldala, vagy egy kifejezés két tagja ($2x$ és $\frac8x$).</p>`],
    [R`Keress állandót`, R`<p>Az összegük vagy a szorzatuk állandó? Ez dönti el, melyik oldalra írod a becslést.</p>`],
    [R`Írd fel az egyenlőtlenséget`, R`<p>$\sqrt{ab}\le\frac{a+b}2$, a konkrét kifejezésekkel, és számold ki az állandó oldalt.</p>`],
    [R`Ellenőrizd az egyenlőség esetét`, R`<p>Egyenlőség csak $a=b$ esetén. Oldd meg az $a=b$ egyenletet, és nézd meg, megengedett-e a megoldás.</p>`],
    [R`Fogalmazd meg a választ`, R`<p>„A legnagyobb érték …, és ezt … esetén veszi fel.”</p>`]
  ],
  exMeta: [
    { goal: R`A 2 és 8 négy közepe, és a sorrend ellenőrzése.`, data: R`$a=2$, $b=8$.`, why: R`Közvetlen behelyettesítés a definíciókba; a sorrend ellenőrzése a tételt szemlélteti.`, check: R`$G^2=AH$ is igaz két számra: $16=5\cdot3{,}2$ ✓.` },
    { goal: R`A legnagyobb területű téglalap méretei.`, data: R`$a+b=20$ (állandó összeg).`, why: R`A terület a két oldal szorzata, az összegük rögzített – pontosan a számtani–mértani közép esete.`, check: R`Pl. $9\times11$: $99<100$; $8\times12$: $96<100$ ✓.` },
    { goal: R`$2x+\frac8x$ legkisebb értéke $x>0$ esetén.`, data: R`A két tag szorzata $2x\cdot\frac8x=16$ (állandó).`, why: R`Állandó szorzatú pozitív tagok összegének minimumát keressük.`, check: R`$x=1$: $10$; $x=3$: $6+\frac83\approx8{,}67$; mindkettő nagyobb 8-nál ✓.` }
  ],
  exAdd: [
    { extra: true, lvl: "kozep", title: "Átlagsebesség – a harmonikus közép",
      q: R`Egy autó A-ból B-be 60 km/h, visszafelé 40 km/h átlagsebességgel halad. Mekkora a teljes út átlagsebessége?`,
      goal: R`A teljes út átlagsebessége.`,
      data: R`Legyen az A–B távolság $s$ km. Átlagsebesség $=\frac{\text{teljes út}}{\text{teljes idő}}$.`,
      why: R`Az átlagsebesség nem a sebességek átlaga, mert a lassabb úton több időt tölt az autó. A teljes út és a teljes idő hányadosa a két sebesség harmonikus közepe lesz.`,
      steps: [R`Idő oda: $\frac s{60}$, vissza: $\frac s{40}$; összesen $\frac s{60}+\frac s{40}=\frac{2s+3s}{120}=\frac{5s}{120}=\frac s{24}$ óra.`, R`Teljes út: $2s$.`, R`Átlagsebesség: $\dfrac{2s}{\frac s{24}}=48$ km/h.`, R`Ez a harmonikus közép: $\frac{2\cdot60\cdot40}{60+40}=\frac{4800}{100}=48$.`],
      check: R`$s=120$ km: oda 2 óra, vissza 3 óra, 240 km 5 óra alatt → 48 km/h ✓; és $48<50$ (a számtani közép), ahogy a sorrend mondja ✓.`,
      ans: R`48 km/h (nem 50 km/h).` }
  ],
  mistakeWhy: [
    [R`A bizonyítás a $\sqrt a$ és $\sqrt b$ létezésén múlik; negatív számokra az állítás hamis is lehet.`, R`Mindig írd ki: „$a,b>0$”.`],
    [R`Ha az egyenlőség nem valósulhat meg a feltételek mellett, a becslés nem éles, és a valódi szélsőérték más.`, R`Oldd meg az $a=b$ egyenletet, és ellenőrizd a megoldást.`],
    [R`Ha a szorzat (vagy összeg) függ $x$-től, a becslés nem ad számot.`, R`Előbb alakítsd át a kifejezést úgy, hogy a tagok szorzata állandó legyen (pl. a 3. feladat: $\frac4a=\frac2a+\frac2a$).`]
  ],
  sumTable: [[R`állandó összeg`, R`szorzat max. $a=b$-nél`, R`$a,b>0$`], [R`állandó szorzat`, R`összeg min. $a=b$-nél`, R`$a,b>0$`], [R`átlagsebesség`, R`$H=\frac{2v_1v_2}{v_1+v_2}$`, R`azonos utak`], [R`sorrend`, R`$H\le G\le A\le Q$`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem tudtam a definíciókat.`, "fogalmak"]] },
    { t: 4, pts: 3, diag: [[R`Nem láttam, hogy a szorzat állandó.`, "modszer"], [R`Nem vizsgáltam az egyenlőség esetét.`, "hibak"]] },
    { t: 10, pts: 7, diag: [[R`Nem tudtam felírni a felszínt egy változóval.`, "peldak"], [R`Nem jutott eszembe a $\frac4a$ szétbontása.`, "modszer"], [R`Nem ellenőriztem az egyenlőség esetét.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Két pozitív szám szorzata 36. Legalább mennyi lehet az összegük, és mikor?`,
      hints: [R`$a+b\ge2\sqrt{ab}$.`],
      sol: R`$a+b\ge2\sqrt{36}=12$. Egyenlőség $a=b$ esetén: $a^2=36$, $a=b=6$. A legkisebb összeg 12, a 6 és 6 számpárnál.`,
      diag: [[R`Nem tudtam, melyik közepet használjam.`, "modszer"], [R`Nem adtam meg, mikor valósul meg.`, "hibak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Bizonyítsd, hogy két pozitív szám harmonikus közepe nem nagyobb a mértani közepüknél: $\dfrac{2ab}{a+b}\le\sqrt{ab}$.`,
      hints: [R`Mindkét oldal pozitív; oszd el mindkét oldalt $\sqrt{ab}$-vel.`, R`Ekvivalens átalakítással a számtani–mértani egyenlőtlenséghez jutsz.`],
      sol: R`$a,b>0$, így $\sqrt{ab}>0$ és $a+b>0$. Az állítás ekvivalens ezzel (szorzás $\frac{a+b}{\sqrt{ab}}>0$-val): $\frac{2ab}{\sqrt{ab}}\le a+b$, azaz $2\sqrt{ab}\le a+b$, vagyis $\sqrt{ab}\le\frac{a+b}2$. Ez a számtani és mértani közép közötti egyenlőtlenség, amely igaz. Mivel ekvivalens átalakításokat végeztünk, az eredeti állítás is igaz; egyenlőség pontosan $a=b$ esetén.`,
      diag: [[R`Nem tudtam visszavezetni az ismert egyenlőtlenségre.`, "modszer"], [R`Nem indokoltam, hogy az átalakítások ekvivalensek.`, "hibak"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 3. témakör (1. rész): függvényfogalom, alapfüggvények, transzformációk, jellemzés */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"fuggveny-fogalom": {
  learn: {
    aims: [R`eldönteni, hogy egy hozzárendelés függvény-e, és megadni az értelmezési tartományát és értékkészletét;`, R`szövegből függvényt felírni, helyettesítési értéket számolni és $f(x)=c$-ből $x$-et meghatározni;`, R`emelt szinten: függvényekkel műveleteket végezni, összetett függvényt képezni;`, R`kölcsönösen egyértelmű függvény inverzét meghatározni, szükség esetén leszűkítéssel.`],
    exam: R`A függvényfogalom minden függvényes feladat alapja: az értelmezési tartomány, az értékkészlet és az inverz önálló kérdésként is gyakori, emelt szinten az összetett függvény is.`
  },
  plain: R`<p>A függvény egy „gép”: bemenetként kap egy számot ($x$), és <strong>pontosan egy</strong> kimenetet ad ($f(x)$). Ha ugyanarra a bemenetre két különböző kimenet jöhetne, az nem függvény.</p><p>Az <strong>értelmezési tartomány</strong> azt mondja meg, milyen bemeneteket fogad el a gép (pl. negatív számból nem vonhat gyököt). Az <strong>értékkészlet</strong> azt, milyen kimenetek jönnek ki ténylegesen.</p><p>Az <strong>inverz</strong> a gépet visszafelé járatja: a kimenetből megmondja a bemenetet. Ez csak akkor lehetséges, ha különböző bemenetek mindig különböző kimenetet adnak (kölcsönösen egyértelmű függvény). Az <strong>összetett függvény</strong> két gép egymás után kapcsolva: $f(g(x))$-nél előbb $g$ dolgozik, aztán $f$.</p>`,
  notation: [[R`$f\colon A\to B$`, R`$f$ az $A$ halmazt a $B$ halmazba képezi`], [R`$D_f$`, R`értelmezési tartomány (ahol $f$ értelmezett)`], [R`$R_f$`, R`értékkészlet (a felvett értékek halmaza)`], [R`$f(x_0)$`, R`helyettesítési érték az $x_0$ helyen`], [R`$f^{-1}$`, R`az $f$ inverze – nem $\frac1f$!`], [R`$f\circ g$`, R`összetett függvény: $(f\circ g)(x)=f(g(x))$`]],
  choose: [
    [R`„mi az értelmezési tartomány?”`, R`kizárni: nevező $=0$, páros gyök alatt negatív, log argumentuma $\le0$`, R`a feltételek metszetét vedd`],
    [R`szöveges hozzárendelés`, R`képlet $f(x)=\dots$ és ÉT a szöveg alapján`, R`pl. idő, darabszám nem negatív`],
    [R`$f(x)=c$, „hol veszi fel…?”`, R`egyenlet megoldása $x$-re`, R`a megoldás legyen az ÉT-ben`],
    [R`inverz kell`, R`$y=f(x)$, $x$ kifejezése $y$-nal, betűcsere`, R`csak kölcsönösen egyértelmű $f$-re (vagy leszűkítve)`],
    [R`$f\circ g$, $g\circ f$`, R`behelyettesítés: a belső függvény kerül a külső változója helyére`, R`az ÉT a belső ÉT-jéből, ahol a belső érték a külső ÉT-jében van`]
  ],
  notWhen: [R`Nem kölcsönösen egyértelmű függvénynek (pl. $x^2$ az egész $\mathbb R$-en) nincs inverze; előbb le kell szűkíteni.`],
  steps: [
    [R`Olvasd ki a hozzárendelést`, R`<p>Szövegből: mi a bemenet, mi a kimenet, és mi a szabály? Írd fel képlettel.</p>`],
    [R`Határozd meg az értelmezési tartományt`, R`<p>Minden „veszélyes” műveletnél írj kikötést, majd vedd a feltételek metszetét.</p>`],
    [R`Számolj helyettesítési értéket vagy oldj meg egyenletet`, R`<p>$f(2)$: írd $x$ helyére a 2-t. $f(x)=c$: egyenlet $x$-re.</p>`],
    [R`Inverznél ellenőrizd a kölcsönös egyértelműséget`, R`<p>Szigorúan monoton függvény mindig kölcsönösen egyértelmű. Ha nem az, szűkítsd le egy monoton részre.</p>`],
    [R`Ellenőrizz`, R`<p>Inverz: $f(f^{-1}(x))=x$ egy számon. Összetett: számold ki $f(g(1))$-et két úton.</p>`]
  ],
  exMeta: [
    { goal: R`A díj képlete és a 6400 Ft-hoz tartozó távolság.`, data: R`Alapdíj 1000 Ft, km-enként 450 Ft.`, why: R`Állandó részhez arányos rész adódik → lineáris függvény; a második kérdés egy $f(x)=c$ egyenlet.`, check: R`$1000+450\cdot12=6400$ ✓.` },
    { goal: R`Két függvény inverze.`, data: R`$f$ lineáris ($a\ne0$), $g$ a $[0;\infty[$-re szűkített négyzetes függvény.`, why: R`Mindkettő szigorúan monoton a megadott ÉT-n, tehát kölcsönösen egyértelmű; $x$-et kifejezve kapjuk az inverzt.`, check: R`$f(5)=7$ és $f^{-1}(7)=5$ ✓; $g(2)=5$ és $g^{-1}(5)=2$ ✓.` },
    { goal: R`$f\circ g$ és $g\circ f$ hozzárendelési szabálya.`, data: R`$f(x)=x^2$ (külső vagy belső), $g(x)=x+1$.`, why: R`A definíció szerint behelyettesítünk; a két sorrend összevetése mutatja, hogy a kompozíció nem felcserélhető.`, check: R`$x=2$: $f(g(2))=f(3)=9=(2+1)^2$ ✓; $g(f(2))=5$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Értelmezési tartomány több feltételből",
      q: R`Add meg az $f(x)=\dfrac{\sqrt{x-2}}{x-5}$ függvény értelmezési tartományát, és számítsd ki $f(6)$ és $f(11)$ értékét!`,
      goal: R`$D_f$ és két helyettesítési érték.`,
      data: R`Gyök alatt: $x-2\ge0$; nevező: $x-5\ne0$.`,
      why: R`Két művelet korlátozza a bemenetet; mindkét feltételnek egyszerre kell teljesülnie, ezért metszetet veszünk.`,
      steps: [R`$x-2\ge0\iff x\ge2$.`, R`$x-5\ne0\iff x\ne5$.`, R`$D_f=[2;5[\,\cup\,]5;\infty[$.`, R`$f(6)=\frac{\sqrt4}{1}=2$; $f(11)=\frac{\sqrt9}6=\frac12$.`],
      check: R`$6$ és $11$ benne van az ÉT-ben ✓; $x=5$-re a nevező 0, $x=1$-re a gyök alatt negatív szám áll ✓.`,
      ans: R`$D_f=[2;\infty[\setminus\{5\}$; $f(6)=2$, $f(11)=\frac12$.` }
  ],
  mistakeWhy: [
    [R`A függvény definíciója szerint minden bemenethez pontosan egy kimenet tartozik; a kör egy $x$-hez két $y$-t rendel.`, R`Függőleges egyenes teszt: ha egy függőleges egyenes két pontban metszi a görbét, az nem függvény grafikonja.`],
    [R`A képhalmaz csak „ahová képezünk”, az értékkészlet a ténylegesen felvett értékek.`, R`Kérdezd meg: valóban felveszi-e a függvény ezt az értéket?`],
    [R`Ha két bemenethez ugyanaz a kimenet tartozik, visszafelé nem eldönthető, melyikhez kell menni.`, R`Előbb szűkíts le egy monoton részre (pl. $x\ge0$).`],
    [R`$f^{-1}$ az inverzfüggvény jele, nem a reciprok; $\frac1{f(x)}$-et $\left(f(x)\right)^{-1}$-ként írjuk.`, R`Olvasd: „$f$ inverze”.`],
    [R`$f(g(x))$-ben $g$ hat először (belül), $f$ utána.`, R`Írd fel lépésenként: „előbb $g$: …, aztán $f$: …”.`]
  ],
  sumTable: [[R`ÉT`, R`kikötések metszete`, R`–`], [R`$f(x)=c$`, R`egyenlet`, R`megoldás $\in D_f$`], [R`inverz`, R`$x$ kifejezése, betűcsere`, R`kölcsönösen egyértelmű`], [R`$f\circ g$`, R`$f(g(x))$`, R`$g$ belül`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem írtam ki az ÉT-t.`, "modszer"], [R`Az egyenletet rosszul rendeztem.`, "hibak"]] },
    { t: 4, pts: 4, diag: [[R`Nem tudtam kifejezni $x$-et.`, "peldak"], [R`Nem adtam meg az inverz ÉT-jét.`, "modszer"]] },
    { t: 5, pts: 4, diag: [[R`Rossz sorrendben helyettesítettem.`, "hibak"], [R`Nem tudtam az értékkészletet meghatározni.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 4, q: R`Legyen $f(x)=3x-1$ és $g(x)=x^2$. Számítsd ki $(f\circ g)(2)$ és $(g\circ f)(2)$ értékét, majd oldd meg az $f(g(x))=11$ egyenletet!`,
      hints: [R`$(f\circ g)(2)=f(g(2))=f(4)$.`, R`$f(g(x))=3x^2-1$.`],
      sol: R`$(f\circ g)(2)=f(4)=11$; $(g\circ f)(2)=g(5)=25$. $f(g(x))=3x^2-1=11$, $x^2=4$, $x=\pm2$.`,
      diag: [[R`Felcseréltem a belső és külső függvényt.`, "hibak"], [R`Csak a pozitív megoldást adtam meg.`, "hibak"]] },
    { lvl: 3, t: 5, pts: 4, q: R`Igazold, hogy az $f(x)=x^3+x$ ($x\in\mathbb R$) függvény kölcsönösen egyértelmű!`,
      hints: [R`Elég belátni, hogy szigorúan növekvő.`, R`Ha $x_1<x_2$, akkor $x_1^3<x_2^3$ (a köbfüggvény szigorúan nő).`],
      sol: R`Legyen $x_1<x_2$. Ekkor $x_1^3<x_2^3$, mert az $x\mapsto x^3$ szigorúan növekvő, és $x_1<x_2$. Két egyirányú egyenlőtlenséget összeadva $x_1^3+x_1<x_2^3+x_2$, azaz $f(x_1)<f(x_2)$. Tehát $f$ szigorúan növekvő, így különböző helyeken különböző értéket vesz fel: kölcsönösen egyértelmű.`,
      diag: [[R`Nem tudtam, hogyan kell kölcsönös egyértelműséget igazolni.`, "modszer"], [R`Csak néhány számot próbáltam ki.`, "hibak"]] }
  ]
},

"alapfuggvenyek": {
  learn: {
    aims: [R`az alapfüggvények grafikonját fejből felrajzolni, jellemző pontjaikkal;`, R`minden alapfüggvénynél megadni: ÉT, ÉK, zérushely, monotonitás, szélsőérték;`, R`emelt szinten: a hatvány-, abszolútérték-, trigonometrikus és logaritmusfüggvényeket is jellemezni, összetett függvényt képezni;`, R`egy grafikonról vagy két pontból felismerni a függvény típusát és paramétereit.`],
    exam: R`Az alapfüggvények ismerete minden függvényes, egyenletes és analízis-feladat előfeltétele. Közvetlen kérdés is gyakori: „Melyik grafikon tartozik a függvényhez?”, „Adja meg az értékkészletét!”.`
  },
  plain: R`<p>Az alapfüggvények a „betűk”, amelyekből minden bonyolultabb függvény felépül. Mindegyiknek van egy jellegzetes alakja: egyenes, parabola, félparabola ($\sqrt x$), hiperbola ($\frac1x$), exponenciális görbe, logaritmusgörbe, hullám (szinusz, koszinusz).</p><p>Ha ezeket fejből tudod – és tudod, hol metszik a tengelyeket, merre nőnek, hol vannak az aszimptotáik –, akkor a transzformációkkal bármelyik bonyolultabb függvényt gyorsan fel tudod rajzolni és jellemezni.</p>`,
  notation: [[R`$m$ vagy $a$`, R`a lineáris függvény meredeksége`], [R`$b$`, R`az $y$-tengelymetszet`], [R`$(u;v)$`, R`parabola csúcspontja`], [R`aszimptota`, R`egyenes, amelyhez a grafikon a végtelenben (vagy egy pont közelében) tetszőlegesen közel kerül; a grafikon akár metszheti is (pl. $y=0$ az $a^x$-nél)`], [R`periódus`, R`az a legkisebb $p>0$, amely után a függvény ismétlődik`]],
  choose: [
    [R`két pont, egyenes`, R`$m=\frac{y_2-y_1}{x_2-x_1}$, majd $b$ az egyik pontból`, R`$x_1\ne x_2$`],
    [R`parabola csúcsa, szélsőérték`, R`teljes négyzet vagy $x_0=-\frac b{2a}$`, R`$a>0$: minimum, $a<0$: maximum`],
    [R`két pont, exponenciális növekedés`, R`$f(x)=c\cdot a^x$: $c=f(0)$, $a$ a hányadosokból`, R`$a>0$, $a\ne1$`],
    [R`logaritmus- vagy exponenciális függvény monotonitása`, R`az alap: $a>1$ nő, $0<a<1$ csökken`, R`–`],
    [R`trigonometrikus függvény`, R`periódus, zérushelyek, szélsőértékek az egységkörről`, R`radiánban`]
  ],
  steps: [
    [R`Azonosítsd az alapfüggvényt`, R`<p>Milyen típus: lineáris, másodfokú, gyök, reciprok, exponenciális, logaritmus, trigonometrikus?</p>`],
    [R`Értelmezési tartomány és értékkészlet`, R`<p>Ezek az alapfüggvényekre fejből tudandók (pl. $a^x$: $\mathbb R\to\,]0;\infty[$).</p>`],
    [R`Nevezetes pontok`, R`<p>Tengelymetszetek, csúcs, $(0;1)$ az exponenciálisnál, $(1;0)$ a logaritmusnál.</p>`],
    [R`Monotonitás és szélsőérték`, R`<p>Hol nő, hol csökken? Van-e legkisebb, legnagyobb érték?</p>`],
    [R`Emelt: paritás, periodicitás, korlátosság, konvexitás`, R`<p>Rajzolj grafikont, és ellenőrizz képlettel ($f(-x)$, $f(x+p)$).</p>`]
  ],
  exMeta: [
    { goal: R`Az $x^2-4x+3$ teljes jellemzése.`, data: R`$a=1>0$, felfelé nyíló parabola.`, why: R`A teljes négyzetes alakból egyszerre olvasható le a csúcs, az értékkészlet és a monotonitás.`, check: R`$f(1)=0$, $f(3)=0$, $f(2)=-1$ ✓.` },
    { goal: R`A $\log_{\frac12}x$ jellemzése és a pozitív tartomány.`, data: R`Alap $\frac12<1$; $\log_{\frac12}1=0$.`, why: R`Csökkenő függvény a zérushelye előtt pozitív.`, check: R`$\log_{\frac12}\frac14=2>0$ ✓; $\log_{\frac12}4=-2<0$ ✓.` },
    { goal: R`A két összetett függvény és egy-egy tulajdonságuk.`, data: R`$\sin$ páratlan, $2\pi$ szerint periodikus; $|\cdot|$ páros.`, why: R`A belső és külső függvény tulajdonságaiból következtetünk az összetett függvényre.`, check: R`$\sin|{-1}|=\sin1=\sin|1|$ ✓; $|\sin(x+\pi)|=|-\sin x|=|\sin x|$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Exponenciális függvény két pontból",
      q: R`Egy $f(x)=c\cdot a^x$ alakú függvény grafikonja átmegy a $(0;3)$ és a $(2;12)$ ponton. Add meg $c$-t és $a$-t, majd számítsd ki $f(5)$-öt!`,
      goal: R`A két paraméter és $f(5)$.`,
      data: R`$f(0)=c\cdot a^0=c$; $f(2)=c\cdot a^2$.`,
      why: R`A $(0;\dots)$ pontból azonnal kijön $c$, mert $a^0=1$; a második pontból $a^2$, és $a>0$ miatt egyértelmű $a$.`,
      steps: [R`$f(0)=3$, tehát $c=3$.`, R`$3\cdot a^2=12$, $a^2=4$; mivel $a>0$, $a=2$.`, R`$f(x)=3\cdot2^x$, így $f(5)=3\cdot32=96$.`],
      check: R`$f(2)=3\cdot4=12$ ✓; a függvény szigorúan nő, mert $a=2>1$ ✓.`,
      ans: R`$c=3$, $a=2$; $f(5)=96$.` }
  ],
  mistakeWhy: [
    [R`A monotonitás az egész értelmezési tartományra szól; a két ág között a függvény „ugrik”.`, R`Mondd úgy: „a $]-\infty;0[$ és a $]0;\infty[$ intervallumon külön-külön csökkenő”.`],
    [R`Pozitív alap bármely hatványa pozitív, a 0-t sosem éri el.`, R`$R=]0;\infty[$ – nyílt intervallum.`],
    [R`A logaritmus a pozitív számokra értelmezett, mert $a^x>0$ minden $x$-re.`, R`$D=]0;\infty[$.`],
    [R`A csúcs $x$-koordinátája $-\frac b{2a}$; az előjel a teljes négyzetes alakból is látszik.`, R`Ellenőrizd: $x_0$ a két zérushely átlaga.`]
  ],
  sumTable: [[R`$ax+b$`, R`egyenes, $m=a$`, R`–`], [R`$ax^2+bx+c$`, R`parabola, csúcs $-\frac b{2a}$`, R`$a\ne0$`], [R`$a^x$`, R`$(0;1)$, $R=]0;\infty[$`, R`$a>0$, $a\ne1$`], [R`$\log_ax$`, R`$(1;0)$, $D=]0;\infty[$`, R`$a>0$, $a\ne1$`], [R`$\sin$, $\cos$, $\mathrm{tg}$`, R`periódus $2\pi$, $2\pi$, $\pi$`, R`radián`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem tudtam a meredekséget kiszámolni.`, "modszer"], [R`Elrontottam az előjelet.`, "hibak"]] },
    { t: 4, pts: 4, diag: [[R`Rossz értékkészletet adtam (0-t is beleírtam).`, "hibak"], [R`Nem tudtam a transzformációt.`, "fogalmak"]] },
    { t: 6, pts: 5, diag: [[R`Nem jutott eszembe a teljes négyzet.`, "modszer"], [R`Nem használtam a $\lg$ monotonitását.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Oldd meg grafikusan, és indokold, hogy nincs több megoldás: $2^x=3-x$.`,
      hints: [R`Rajzold fel a $2^x$ és a $3-x$ grafikonját.`, R`Próbáld az $x=1$-et.`, R`Egy szigorúan növő és egy szigorúan csökkenő függvény legfeljebb egyszer metszi egymást.`],
      sol: R`$x=1$: $2^1=2$ és $3-1=2$ ✓. A bal oldal szigorúan nő, a jobb oldal szigorúan csökken, ezért a két grafikonnak legfeljebb egy közös pontja van. Tehát az egyetlen megoldás $x=1$.`,
      diag: [[R`Nem tudtam a grafikonokat felrajzolni.`, "fogalmak"], [R`Nem indokoltam az egyértelműséget.`, "modszer"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Jellemezd az $f(x)=|x^2-2x-3|$ függvényt: zérushelyek, szélsőértékek, monotonitás!`,
      hints: [R`$x^2-2x-3=(x-1)^2-4$; zérushelyek $-1$ és $3$.`, R`A $]-1;3[$ szakasz az $x$-tengely alatt van – ezt tükrözzük.`],
      sol: R`$x^2-2x-3=(x-1)^2-4$, zérushelyek $-1$ és $3$. Az abszolútérték a két zérushely közötti részt felfelé tükrözi, a csúcs $(1;-4)$-ből $(1;4)$ lesz. Zérushelyek: $-1$ és $3$ (itt van a minimum, értéke 0). Helyi maximum: $x=1$-ben, értéke 4 (abszolút maximum nincs). Csökken: $]-\infty;-1]$ és $[1;3]$; nő: $[-1;1]$ és $[3;\infty[$. $R=[0;\infty[$.`,
      diag: [[R`Nem tudtam az abszolútérték hatását.`, "fogalmak"], [R`A helyi és abszolút szélsőértéket összekevertem.`, "hibak"]] }
  ]
},

"transzformaciok": {
  learn: {
    aims: [R`egy függvény grafikonját az alapfüggvényből eltolással, nyújtással, tükrözéssel előállítani;`, R`a transzformációk sorrendjét helyesen követni (belülről kifelé);`, R`a transzformált függvény tulajdonságait (csúcs, aszimptota, értékkészlet, periódus) leolvasni;`, R`grafikonhoz képletet, képlethez grafikont rendelni.`],
    exam: R`Szinte minden függvényes feladat első része egy transzformált függvény ábrázolása vagy jellemzése. Emelt szinten a periódus ($\sin2x$) és az $f(ax)$ típus is előfordul.`
  },
  plain: R`<p>A transzformációk az alapfüggvény grafikonját mozgatják. Két fajtájuk van:</p><ul><li><strong>Külső</strong> (a függvényértékre hat): $f(x)+d$ felfelé tol, $c\cdot f(x)$ függőlegesen nyújt. Ezek „úgy működnek, ahogy várnánk”.</li><li><strong>Belső</strong> (az $x$-re hat, a zárójelen belül): $f(x+b)$ vízszintesen tol, $f(ax)$ vízszintesen zsugorít. Ezek „fordítva” működnek: $f(x-2)$ <em>jobbra</em> tol, $f(2x)$ <em>összenyom</em>.</li></ul>`,
  notation: [[R`$f(x)+d$`, R`függőleges eltolás $d$-vel`], [R`$f(x+b)$`, R`vízszintes eltolás $-b$-vel`], [R`$c\cdot f(x)$`, R`függőleges nyújtás $c$-szeresére ($c<0$: tükrözés is)`], [R`$f(ax)$`, R`vízszintes zsugorítás $\frac1{|a|}$-szeresére`], [R`$|f(x)|$`, R`az $x$-tengely alatti rész tükrözése felfelé`], [R`$f(|x|)$`, R`a jobb oldali rész tükrözése az $y$-tengelyre`]],
  choose: [
    [R`$+d$ a függvényen kívül`, R`fel/le tolás`, R`$d>0$: fel`],
    [R`$x+b$ a zárójelben`, R`vízszintes eltolás`, R`$b>0$: balra!`],
    [R`szorzó a függvény előtt`, R`függőleges nyújtás, negatívnál tükrözés`, R`–`],
    [R`szorzó az $x$ előtt a zárójelben`, R`vízszintes zsugorítás; periódus $\frac{2\pi}{|a|}$`, R`$a<0$: tükrözés az $y$-tengelyre`],
    [R`több lépés: $c\cdot f(x+b)+d$`, R`sorrend: $x+b$ → $\cdot c$ → $+d$`, R`kövess egy jellemző pontot`],
    [R`$|f(x)|$ vagy $f(|x|)$`, R`tükrözés az $x$-, illetve az $y$-tengelyre`, R`ne keverd a kettőt`]
  ],
  steps: [
    [R`Keresd meg az alapfüggvényt`, R`<p>Pl. $-2\sqrt{x+1}+3$-ban a $\sqrt x$.</p>`],
    [R`Belső transzformációk`, R`<p>Ami a zárójelen belül van: eltolás (ellentétes irányba), zsugorítás.</p>`],
    [R`Külső transzformációk belülről kifelé`, R`<p>Előbb a szorzó (nyújtás, tükrözés), aztán az összeadás (eltolás).</p>`],
    [R`Kövess végig jellemző pontokat`, R`<p>Csúcs, $(0;0)$, $(1;1)$, aszimptota – mindegyiket lépésről lépésre mozgasd. Pl. $-2\sqrt{x+1}+3$: $(0;0)\to(-1;0)\to(-1;0)\to(-1;3)$; $(1;1)\to(0;1)\to(0;-2)\to(0;1)$.</p>`],
    [R`Olvasd le az új tulajdonságokat`, R`<p>ÉT, ÉK, zérushely, monotonitás, szélsőérték; trigonometrikusnál periódus és amplitúdó. Az előző példában $D=[-1;\infty[$, $R=]-\infty;3]$, szigorúan csökken.</p>`]
  ],
  exMeta: [
    { goal: R`$2(x-1)^2-3$ grafikonja és jellemzői.`, data: R`Alap: $x^2$; belső: $x-1$; külső: $\cdot2$, $-3$.`, why: R`A transzformációk sorrendjéből a csúcs közvetlenül adódik: $(0;0)\to(1;0)\to(1;0)\to(1;-3)$.`, check: R`$f(1)=-3$ ✓; $f(2)=2-3=-1$, és ez a csúcs mellett 1-gyel jobbra „kétszer olyan meredek” pont ✓.` },
    { goal: R`$|x^2-4|$ grafikonja és a $=3$ egyenlet megoldásainak száma.`, data: R`$x^2-4$ zérushelyei $\pm2$; a köztes rész negatív.`, why: R`Az abszolútérték a negatív részt tükrözi; a megoldások száma a vízszintes egyenessel vett metszéspontok száma.`, check: R`$|1-4|=3$ ✓, $|7-4|=3$ ✓.` },
    { goal: R`$-2\sin2x+1$ jellemzése.`, data: R`$\sin2x$ periódusa $\pi$; amplitúdó 2; eltolás $+1$.`, why: R`A belső szorzó a periódust, a külső szorzó az amplitúdót, a hozzáadott szám az eltolást adja.`, check: R`$x=-\frac\pi4$: $-2\sin\left(-\frac\pi2\right)+1=3$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Leírásból képlet",
      q: R`Az $x^2$ grafikonját 3-mal jobbra toljuk, tükrözzük az $x$-tengelyre, majd 4-gyel felfelé toljuk. Írd fel a kapott függvény képletét, és add meg a zérushelyeit és a szélsőértékét!`,
      goal: R`A képlet, a zérushelyek és a szélsőérték.`,
      data: R`Jobbra 3: $(x-3)^2$; tükrözés: $-(x-3)^2$; fel 4: $-(x-3)^2+4$.`,
      why: R`A lépéseket a leírt sorrendben, belülről kifelé visszük végig a képleten.`,
      steps: [R`$g(x)=-(x-3)^2+4$.`, R`Zérushely: $(x-3)^2=4$, $x-3=\pm2$, $x=1$ vagy $x=5$.`, R`Lefelé nyíló parabola, maximum a csúcsban: $(3;4)$.`],
      check: R`$g(1)=-4+4=0$ ✓, $g(5)=0$ ✓; a csúcs a két zérushely között középen van ✓.`,
      ans: R`$g(x)=-(x-3)^2+4$; zérushelyek 1 és 5; maximum 4 az $x=3$-ban.` }
  ],
  mistakeWhy: [
    [R`$f(x+c)$ az $x=-c$ helyen veszi fel az $f(0)$ értéket, ezért a grafikon $-c$ irányba mozdul.`, R`Keresd meg, hol lesz a zárójel belseje 0 – oda kerül az alapfüggvény „origója”.`],
    [R`$f(2x)$ az $x$-nél azt az értéket veszi fel, amit $f$ a $2x$-nél, tehát kétszer gyorsabban „fut”.`, R`Vízszintesen összenyomás; trigonometrikusnál a periódus feleződik.`],
    [R`$2(x-1)^2$-ben a $2$ a négyzet után szoroz, $(2x-1)^2$-ben előtte; más grafikont adnak.`, R`Írd fel a lépéseket külön sorokba.`],
    [R`$|f(x)|$ az értéket, $f(|x|)$ a bemenetet teszi pozitívvá.`, R`$|f(x)|$: alulról felfelé tükrözés; $f(|x|)$: jobb oldal tükrözése balra.`]
  ],
  sumTable: [[R`$f(x)+d$`, R`fel $d$-vel`, R`–`], [R`$f(x-c)$`, R`jobbra $c$-vel`, R`$c>0$`], [R`$c\,f(x)$`, R`nyújtás`, R`$c<0$: tükrözés`], [R`$f(ax)$`, R`zsugorítás $\frac1{|a|}$`, R`periódus osztódik`], [R`$|f(x)|$`, R`tükrözés felfelé`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Rossz irányba toltam.`, "hibak"]] },
    { t: 5, pts: 4, diag: [[R`Nem találtam meg az aszimptotákat.`, "fogalmak"], [R`Nem tudtam a zérushelyet kiszámolni.`, "peldak"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam a periódust.`, "fogalmak"], [R`Rosszul alakítottam át a zárójelet.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Ábrázold és jellemezd: $f(x)=|x-2|-1$. Add meg a zérushelyeit és a minimumát!`,
      hints: [R`Alap: $|x|$; jobbra 2, le 1.`, R`A „V” csúcsa $(2;-1)$.`],
      sol: R`A csúcs $(2;-1)$, a két szár meredeksége $\pm1$. Zérushelyek: $|x-2|=1$, $x=1$ vagy $x=3$. Minimum $-1$ az $x=2$ helyen. $]-\infty;2]$-n csökken, $[2;\infty[$-en nő; $R=[-1;\infty[$.`,
      diag: [[R`Balra toltam jobbra helyett.`, "hibak"], [R`Nem tudtam az $|x|$ alakját.`, "fogalmak"]] },
    { lvl: 3, t: 5, pts: 4, q: R`A $\log_2x$ grafikonját 2-vel balra toljuk, majd tükrözzük az $x$-tengelyre. Írd fel a kapott függvényt, és add meg az értelmezési tartományát, zérushelyét és monotonitását!`,
      hints: [R`Balra 2: $\log_2(x+2)$; tükrözés: $-\log_2(x+2)$.`, R`ÉT: $x+2>0$.`],
      sol: R`$h(x)=-\log_2(x+2)$. ÉT: $x>-2$ (az aszimptota $x=-2$). Zérushely: $\log_2(x+2)=0$, $x+2=1$, $x=-1$. A $\log_2$ nő, a tükrözés után szigorúan csökkenő. $R=\mathbb R$.`,
      diag: [[R`Rosszul írtam fel a balra tolást.`, "hibak"], [R`Az ÉT-t nem toltam el.`, "peldak"]] }
  ]
},

"fuggveny-jellemzes": {
  learn: {
    aims: [R`függvényt grafikon vagy képlet alapján jellemezni a szokásos szempontok szerint;`, R`emelt szinten: paritást, periodicitást, korlátosságot és konvexitást vizsgálni és igazolni;`, R`a transzformációk segítségével a tulajdonságokat gyorsan meghatározni;`, R`másodfokú függvényre vezető szélsőérték-feladatot megoldani, a tartomány határait is figyelembe véve.`],
    exam: R`A „Jellemezze a függvényt” és a másodfokú szélsőérték-feladat (legnagyobb terület, legkisebb költség) visszatérő elem, közép- és emelt szinten egyaránt.`
  },
  plain: R`<p>Egy függvény jellemzése olyan, mint egy személyleírás: megadjuk a legfontosabb tulajdonságait. Hol értelmezett, milyen értékeket vesz fel, hol metszi az $x$-tengelyt, hol nő és hol csökken, hol van a legkisebb és legnagyobb értéke.</p><p>Emelt szinten jönnek a „szimmetria” jellegű tulajdonságok: páros (tükrös az $y$-tengelyre), páratlan (középpontosan tükrös az origóra), periodikus (ismétlődik), korlátos (nem nő minden határon túl), konvex (felfelé „homorú”, mint egy tál).</p><p>Szélsőérték-feladatnál a valós helyzetet függvénnyel írjuk le, és a legnagyobb vagy legkisebb értékét keressük – másodfokú függvénynél a csúcspontban, ha az a megengedett tartományba esik.</p>`,
  notation: [[R`$x_0$`, R`szélsőérték helye`], [R`$f(x_0)$`, R`szélsőérték értéke`], [R`$f(-x)$`, R`paritás vizsgálatához: ezt hasonlítjuk $f(x)$-hez és $-f(x)$-hez`], [R`$p$`, R`periódus: $f(x+p)=f(x)$`], [R`$K$`, R`korlát: $|f(x)|\le K$`]],
  choose: [
    [R`„jellemezze”`, R`ÉT, ÉK, zérushely, monotonitás, szélsőérték (emelt: + paritás, periódus, korlátosság, konvexitás)`, R`helyet és értéket is adj meg`],
    [R`paritás kérdés`, R`$f(-x)$ kiszámítása általánosan`, R`az ÉT legyen szimmetrikus`],
    [R`transzformált alapfüggvény`, R`tulajdonságok átvitele a transzformációkkal`, R`–`],
    [R`„mikor maximális / minimális…” másodfokú képlettel`, R`csúcspont: $x_0=-\frac b{2a}$`, R`ellenőrizd, hogy $x_0$ megengedett`],
    [R`a csúcs kívül esik a tartományon`, R`a szélsőérték a tartomány valamelyik végpontjában van`, R`–`],
    [R`korlátosság`, R`becslés ($x^2\ge0$, $|\sin x|\le1$, közepek)`, R`–`]
  ],
  steps: [
    [R`Írd fel a függvényt és az ÉT-t`, R`<p>Szélsőérték-feladatnál a változó jelentéséből (hossz pozitív, nem nagyobb a falnál stb.).</p>`],
    [R`Hozd jól kezelhető alakra`, R`<p>Teljes négyzet, szakaszonkénti alak (abszolútérték), transzformált alapfüggvény.</p>`],
    [R`Olvasd le a tulajdonságokat`, R`<p>Csúcs → szélsőérték és monotonitás; zérushelyek; értékkészlet.</p>`],
    [R`Emelt tulajdonságok képlettel`, R`<p>$f(-x)$ a paritáshoz, $f(x+p)$ a periódushoz, becslés a korlátossághoz.</p>`],
    [R`Szélsőérték-feladatnál válaszolj a kérdésre`, R`<p>A méreteket és a szélsőértéket is add meg, mértékegységgel.</p>`]
  ],
  exMeta: [
    { goal: R`A $[-3;3]$-on értelmezett $x^2-2|x|$ jellemzése.`, data: R`$|x|$ miatt két ág: $x\ge0$ és $x<0$.`, why: R`Az abszolútérték miatt szakaszonként írjuk fel; a függvény páros, így elég az egyik oldalt vizsgálni és tükrözni.`, check: R`$f(-x)=x^2-2|x|=f(x)$, tehát páros, és a jellemzés valóban szimmetrikus ✓.` },
    { goal: R`Három függvény paritásának eldöntése.`, data: R`Páros: $f(-x)=f(x)$; páratlan: $f(-x)=-f(x)$.`, why: R`A definíciót általánosan, $f(-x)$ kiszámításával kell ellenőrizni; az „egyik sem” eset cáfolatához egy ellenpélda elég.`, check: R`$h$ grafikonja ($x^2+x$) csúcsa $\left(-\frac12;-\frac14\right)$, nem szimmetrikus az $y$-tengelyre ✓.` },
    { goal: R`A legnagyobb területű elkerített téglalap.`, data: R`Kerítés: $2x+(100-2x)=100$; terület $T(x)=x(100-2x)$, $0<x<50$.`, why: R`A terület egy változó másodfokú függvénye, negatív főegyütthatóval – a maximum a csúcsban van.`, check: R`$T(24)=24\cdot52=1248<1250$, $T(26)=26\cdot48=1248<1250$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Értékkészlet és korlátosság",
      q: R`Határozd meg az $f(x)=\dfrac3{x^2+1}$ ($x\in\mathbb R$) függvény értékkészletét és szélsőértékeit! Korlátos-e? Páros vagy páratlan?`,
      goal: R`$R_f$, a szélsőértékek, a korlátosság és a paritás.`,
      data: R`$x^2+1\ge1$ minden $x$-re, és $x^2+1$ tetszőlegesen nagy lehet.`,
      why: R`A nevező értékkészletéből következtetünk a tört értékkészletére: nagyobb nevezőhöz kisebb tört tartozik.`,
      steps: [R`$x^2+1\in[1;\infty[$.`, R`Ezért $\frac3{x^2+1}\in\,]0;3]$: a legnagyobb érték 3 (ha $x=0$), és a 0-t nem éri el, de bármilyen közel kerül hozzá.`, R`Maximum: 3 az $x=0$ helyen; minimum nincs.`, R`Korlátos: $0<f(x)\le3$.`, R`$f(-x)=\frac3{(-x)^2+1}=f(x)$: páros.`],
      check: R`$f(1)=1{,}5$, $f(10)=\frac3{101}\approx0{,}03$ – csökken, ahogy távolodunk a 0-tól, és pozitív marad ✓.`,
      ans: R`$R_f=]0;3]$; maximum 3 ($x=0$), minimum nincs; korlátos; páros.` }
  ],
  mistakeWhy: [
    [R`„A maximum 4” nem mondja meg, hol, „a maximum $x=3$-ban van” nem mondja meg, mennyi.`, R`Mindig: „a maximum helye …, értéke …”.`],
    [R`Ha a csúcs nem megengedett érték (pl. nagyobb a fal hosszánál), ott nem lehet a válasz.`, R`Írd fel az ÉT-t, és vesd össze vele a csúcsot.`],
    [R`Két példa nem zárja ki, hogy máshol nem teljesül a szimmetria.`, R`Számold ki $f(-x)$-et betűkkel.`],
    [R`A konvex grafikon „tál”, a húrjai a grafikon fölött vannak.`, R`Jegyezd meg: $x^2$ konvex, $\sqrt x$ konkáv.`]
  ],
  sumTable: [[R`szélsőérték másodfokúnál`, R`csúcs: $-\frac b{2a}$`, R`csúcs az ÉT-ben?`], [R`páros / páratlan`, R`$f(-x)=\pm f(x)$`, R`szimmetrikus ÉT`], [R`periódus`, R`$f(x+p)=f(x)$`, R`legkisebb $p>0$`], [R`korlátos`, R`becslés`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`A csúcs képletét rosszul alkalmaztam.`, "hibak"]] },
    { t: 4, pts: 4, diag: [[R`Nem tudtam felírni a függvényt.`, "modszer"], [R`Nem a teljes négyzetet használtam.`, "peldak"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam a téglalap csúcsát az átfogóhoz kötni.`, "peldak"], [R`Nem ellenőriztem az ÉT-t.`, "hibak"], [R`Nem tudtam a függvényt felírni.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Igazold, hogy az $f(x)=\dfrac x{x^2+1}$ függvény páratlan és korlátos: $|f(x)|\le\frac12$ minden valós $x$-re!`,
      hints: [R`Paritás: számold ki $f(-x)$-et.`, R`Korlátosság: a számtani–mértani közép szerint $x^2+1\ge2|x|$.`],
      sol: R`$f(-x)=\frac{-x}{x^2+1}=-f(x)$, és az ÉT $\mathbb R$, tehát páratlan. Mivel $(|x|-1)^2\ge0$, $x^2+1\ge2|x|$. Ezért $|f(x)|=\frac{|x|}{x^2+1}\le\frac{|x|}{2|x|}=\frac12$, ha $x\ne0$; $x=0$-ra $f(0)=0$. Egyenlőség $|x|=1$-nél: $f(1)=\frac12$, $f(-1)=-\frac12$.`,
      diag: [[R`Nem tudtam, hogyan becsüljem a törtet.`, "modszer"], [R`Csak számpéldákkal próbálkoztam.`, "hibak"]] },
    { lvl: 3, t: 7, pts: 6, q: R`Egy 30 m hosszú fal mellett téglalap alakú területet kerítünk el 40 m kerítéssel; a fal mentén nem kell kerítés. (a) Mekkora a legnagyobb terület? (b) És ha a fal csak 15 m hosszú (a fal menti oldal nem lehet hosszabb a falnál)?`,
      hints: [R`A fal menti oldal $x$, a két merőleges oldal $\frac{40-x}2$.`, R`$T(x)=x\cdot\frac{40-x}2$, a csúcs $x=20$.`, R`(b)-ben $0<x\le15$: a csúcs kívül esik.`],
      sol: R`$T(x)=\frac{x(40-x)}2=-\frac12x^2+20x$, csúcs $x=20$. (a) $0<x\le30$, a csúcs megengedett: $T(20)=20\cdot10=200\ \text{m}^2$ (20 m a fal mentén, 10–10 m merőlegesen). (b) $0<x\le15$: a csúcs ($x=20$) kívül esik, és a parabola $x<20$-ra nő, ezért a maximum a végpontban van: $x=15$, a merőleges oldalak $12{,}5$ m, $T=15\cdot12{,}5=187{,}5\ \text{m}^2$.`,
      diag: [[R`Nem tudtam felírni a területet egy változóval.`, "peldak"], [R`A (b)-ben is a csúcsot adtam meg.`, "hibak", R`Nézd meg, a csúcs a tartományba esik-e`], [R`Nem tudtam, mi a teendő, ha a csúcs kívül esik.`, "modszer"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 3. témakör (2. rész): sorozatok, számtani és mértani sorozat, végtelen mértani sor, kamat és járadék */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"sorozatok": {
  learn: {
    aims: [R`sorozatot képlettel, rekurzióval vagy utasítással megadni, és tagjait kiszámolni;`, R`emelt szinten: monotonitást és korlátosságot vizsgálni és igazolni;`, R`a konvergencia definícióját érteni, és egyszerű sorozatra a küszöbindexet megadni;`, R`tört alakú sorozatok határértékét a határérték-tételekkel kiszámolni.`],
    exam: R`Emelt szinten a sorozat monotonitásának, korlátosságának és határértékének vizsgálata önálló feladatrész lehet; a definícióval való igazolás (küszöbindex) is előfordul. Ez az analízis alapja.`
  },
  plain: R`<p>A sorozat számok végtelen, sorszámozott listája: első tag, második tag, harmadik tag, … Megadhatjuk képlettel (az $n$-edik tag közvetlenül számolható), vagy rekurzióval (minden tagot az előzőből kapunk).</p><p>Egy sorozat <strong>konvergens</strong>, ha a tagjai egy idő után egy számhoz, a határértékhez egyre közelebb kerülnek, és ott is maradnak. „Egyre közelebb” pontosan azt jelenti: bármilyen kicsi távolságot ($\varepsilon$) adunk meg, egy bizonyos sorszámtól kezdve minden tag ennél közelebb van a határértékhez.</p><p>Tört alakú sorozatnál a gyakorlati módszer: a számlálót és a nevezőt is elosztjuk $n$ legmagasabb hatványával, és felhasználjuk, hogy $\frac1n\to0$.</p>`,
  notation: [[R`$a_n$`, R`a sorozat $n$-edik tagja`], [R`$(a_n)$`, R`maga a sorozat`], [R`$a_{n+1}=f(a_n)$`, R`rekurzív megadás: a következő tag az előzőből`], [R`$\lim\limits_{n\to\infty}a_n=A$`, R`a sorozat határértéke $A$`], [R`$\varepsilon$`, R`tetszőlegesen kicsi pozitív szám (görög „epszilon”)`], [R`$N$`, R`küszöbindex: ettől kezdve minden tag $\varepsilon$-nál közelebb van $A$-hoz`]],
  choose: [
    [R`„monoton-e?”`, R`$a_{n+1}-a_n$ előjele; pozitív tagoknál $\frac{a_{n+1}}{a_n}$ és 1 viszonya`, R`minden $n$-re kell igazolni`],
    [R`„korlátos-e?”`, R`becslés, vagy átalakítás (pl. $2-\frac1{n+1}$)`, R`alsó és felső korlát is`],
    [R`tört alakú sorozat határértéke`, R`osztás $n$ legmagasabb (nevezőbeli) hatványával`, R`nem szabad $\frac\infty\infty=1$-et írni`],
    [R`$q^n$ szerepel`, R`$q^n\to0$, ha $|q|<1$`, R`–`],
    [R`„igazold definícióval”`, R`$|a_n-A|<\varepsilon$ megoldása $n$-re → küszöbindex`, R`minden $\varepsilon>0$-ra kell működnie`],
    [R`rekurzív sorozat tulajdonsága`, R`teljes indukció`, R`–`]
  ],
  notWhen: [R`A korlátosságból nem következik a konvergencia: $(-1)^n$ korlátos, de nem konvergens.`],
  steps: [
    [R`Írd fel az első néhány tagot`, R`<p>Látszik-e valamilyen viselkedés: nő, csökken, váltakozik, közelít valamihez?</p>`],
    [R`Alakítsd át, ha lehet`, R`<p>Tört alakú sorozatnál maradékos osztással: $\frac{2n+1}{n+1}=2-\frac1{n+1}$. Ebből a monotonitás és a korlát is látszik.</p>`],
    [R`Monotonitás`, R`<p>Vizsgáld $a_{n+1}-a_n$ előjelét általános $n$-re.</p>`],
    [R`Határérték`, R`<p>Ossz a legmagasabb hatvánnyal, és alkalmazd a határérték-tételeket.</p>`],
    [R`Definíciós igazolás (ha kérik)`, R`<p>$|a_n-A|<\varepsilon$ → oldd meg $n$-re → küszöbindex $N(\varepsilon)$.</p>`]
  ],
  exMeta: [
    { goal: R`Az első öt tag.`, data: R`$a_1=2$, $a_{n+1}=3a_n-1$.`, why: R`Rekurzív megadásnál csak lépésenként, az előző tagból számolhatunk.`, check: R`$3\cdot41-1=122$ ✓.` },
    { goal: R`Monotonitás, korlátosság, határérték, küszöbindex.`, data: R`$a_n=\frac{2n+1}{n+1}$.`, why: R`Az $a_n=2-\frac1{n+1}$ átalakítás után mindhárom tulajdonság egyszerre leolvasható.`, check: R`$a_{99}=\frac{199}{100}=1{,}99$, $|a_{99}-2|=0{,}01$ – a küszöb $N=99$ valóban a határ ✓.` },
    { goal: R`A tört határértéke.`, data: R`A számláló és a nevező is másodfokú.`, why: R`Közvetlenül $\frac\infty\infty$ alak lenne; $n^2$-tel osztva minden tag véges határértékű.`, check: R`$n=1000$: $\frac{2\,999\,005}{2\,000\,007}\approx1{,}4995$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Monotonitás hányadossal",
      q: R`Vizsgáld az $a_n=\dfrac n{2^n}$ sorozat monotonitását és korlátosságát!`,
      goal: R`Hol nő, hol csökken a sorozat, és milyen korlátok közé esik.`,
      data: R`Minden tag pozitív, ezért a $\frac{a_{n+1}}{a_n}$ hányadost 1-hez hasonlíthatjuk.`,
      why: R`Hatványos tagoknál a hányados egyszerűbb, mint a különbség: a $2^n$ kiesik.`,
      steps: [R`$\dfrac{a_{n+1}}{a_n}=\dfrac{n+1}{2^{n+1}}\cdot\dfrac{2^n}n=\dfrac{n+1}{2n}$.`, R`$\frac{n+1}{2n}\le1\iff n+1\le2n\iff n\ge1$, egyenlőség csak $n=1$-nél.`, R`Tehát $a_1=a_2=\frac12$, és $n\ge2$-től szigorúan csökken.`, R`Korlátok: minden tag pozitív, és a legnagyobb tag $\frac12$: $0<a_n\le\frac12$.`],
      check: R`$a_1=\frac12$, $a_2=\frac24=\frac12$, $a_3=\frac38=0{,}375$, $a_4=\frac4{16}=0{,}25$ ✓.`,
      ans: R`Az első két tag egyenlő, utána szigorúan csökken; $0<a_n\le\frac12$ (a sorozat 0-hoz tart).` }
  ],
  mistakeWhy: [
    [R`A rekurzió az előző tagra hivatkozik; ha mindig $a_1$-ből számolsz, egy másik sorozatot kapsz.`, R`Írj táblázatot: $n$, $a_n$, és minden sorban az előző sort használd.`],
    [R`A $\frac\infty\infty$ alak határozatlan: a számláló és a nevező „versenyén” múlik, hova tart.`, R`Mindig ossz a legmagasabb hatvánnyal, és csak utána vedd a határértéket.`],
    [R`A korlát csak azt mondja, hogy a tagok nem szöknek el, azt nem, hogy egy számhoz közelítenének.`, R`Konvergenciához a korlátosság szükséges, de nem elégséges.`],
    [R`Kisebb $\varepsilon$-hoz általában nagyobb küszöbindex tartozik.`, R`A küszöbindexet $\varepsilon$ függvényeként add meg: $N(\varepsilon)$.`]
  ],
  sumTable: [[R`monotonitás`, R`$a_{n+1}-a_n$ vagy $\frac{a_{n+1}}{a_n}$`, R`minden $n$-re`], [R`tört határértéke`, R`osztás $n^k$-nal`, R`–`], [R`$q^n$`, R`$\to0$`, R`$|q|<1$`], [R`definíció`, R`$|a_n-A|<\varepsilon$ → $N$`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Az előjeleket elrontottam.`, "hibak"], [R`Nem tudtam, mit jelent a monotonitás.`, "fogalmak"]] },
    { t: 4, pts: 4, diag: [[R`Nem a legmagasabb hatvánnyal osztottam.`, "modszer"], [R`Nem tudtam, hova tart $q^n$.`, "fogalmak"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam felírni $|a_n-3|$-at.`, "peldak"], [R`Nem tudtam, mi a küszöbindex.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Számítsd ki: $\lim\limits_{n\to\infty}\dfrac{n^2+1}{2n^2-n}$.`,
      hints: [R`Oszd el a számlálót és a nevezőt $n^2$-tel.`],
      sol: R`$\dfrac{1+\frac1{n^2}}{2-\frac1n}\to\dfrac{1+0}{2-0}=\dfrac12$.`,
      diag: [[R`$n$-nel osztottam $n^2$ helyett.`, "hibak"], [R`Nem ismertem a határérték-tételeket.`, "fogalmak"]] },
    { lvl: 3, t: 10, pts: 7, q: R`Legyen $a_1=1$ és $a_{n+1}=\sqrt{2+a_n}$. Bizonyítsd teljes indukcióval, hogy $0<a_n<2$ minden $n$-re, és hogy a sorozat szigorúan növekvő!`,
      hints: [R`Korlát: ha $0<a_k<2$, akkor $2<2+a_k<4$, és gyököt vonva…`, R`Monotonitás: $a_{n+1}>a_n\iff2+a_n>a_n^2$ (pozitív számok négyzetre emelése megtartja a relációt).`, R`$a_n^2-a_n-2=(a_n-2)(a_n+1)$.`],
      sol: R`Korlát: $n=1$: $0<1<2$ ✓. Ha $0<a_k<2$, akkor $2<2+a_k<4$, így $\sqrt2<a_{k+1}<2$, tehát $0<a_{k+1}<2$. Indukcióval minden $n$-re igaz. Monotonitás: mivel $a_n$ és $a_{n+1}$ pozitív, $a_{n+1}>a_n\iff2+a_n>a_n^2\iff(a_n-2)(a_n+1)<0$. Az első korlát miatt $a_n-2<0$ és $a_n+1>0$, tehát a szorzat negatív – a sorozat szigorúan növekvő. (Korlátos és monoton, ezért konvergens; a határértéke az $A=\sqrt{2+A}$ egyenletből $A=2$.)`,
      diag: [[R`Nem tudtam az indukciós lépést.`, "peldak"], [R`Nem tudtam, hogyan vizsgáljam a monotonitást rekurzív sorozatnál.`, "modszer"], [R`Kihagytam a kezdőlépést.`, "hibak"]] }
  ]
},

"szamtani-mertani": {
  learn: {
    aims: [R`a számtani és a mértani sorozat általános tagjának és összegének képletét alkalmazni;`, R`az összegképleteket bizonyítani, emelt szinten az általános tag képletét is levezetni;`, R`két adatból (két tag, tag és összeg) egyenletrendszerrel meghatározni $a_1$-et és $d$-t vagy $q$-t;`, R`„hányadik tag”, „hány tagot kell összeadni” típusú kérdéseket megoldani.`],
    exam: R`Közép- és emelt szinten is szinte minden évben van sorozatos feladat, gyakran szöveges köntösben (ülések száma soronként, megtakarítás, növekedés). A szóbelin a 9. és 10. tétel.`
  },
  plain: R`<p>A <strong>számtani sorozatban</strong> mindig ugyanannyit <em>adunk hozzá</em> (ez a $d$ differencia): 3, 7, 11, 15, … A <strong>mértani sorozatban</strong> mindig ugyanannyival <em>szorzunk</em> (ez a $q$ hányados): 2, 6, 18, 54, …</p><p>Az $n$-edik taghoz az elsőből $n-1$ lépés vezet, ezért a képletekben $n-1$ szerepel.</p>`,
  notation: [[R`$a_1$`, R`első tag`], [R`$d$`, R`differencia (számtani): $a_{n+1}-a_n$`], [R`$q$`, R`hányados (mértani): $\frac{a_{n+1}}{a_n}$; $q\ne0$`], [R`$a_n$`, R`$n$-edik tag`], [R`$S_n$`, R`az első $n$ tag összege`], [R`$n$`, R`tagok száma vagy sorszám – pozitív egész!`]],
  choose: [
    [R`állandó különbség (minden lépésben $+d$)`, R`számtani: $a_n=a_1+(n-1)d$, $S_n=\frac{a_1+a_n}2n$`, R`–`],
    [R`állandó hányados (minden lépésben $\cdot q$, százalékos változás)`, R`mértani: $a_n=a_1q^{n-1}$, $S_n=a_1\frac{q^n-1}{q-1}$`, R`$q\ne1$; $q=1$: $S_n=na_1$`],
    [R`két tag adott`, R`$a_k-a_j=(k-j)d$, illetve $\frac{a_k}{a_j}=q^{k-j}$`, R`mértaninál páros kitevőnél két előjel`],
    [R`tag és összeg adott`, R`egyenletrendszer $a_1$-re és $d$-re (vagy $q$-ra)`, R`–`],
    [R`„hányadik tag…”, „hány tagot…”`, R`egyenlet vagy egyenlőtlenség $n$-re`, R`$n$ pozitív egész – kerekíts megfelelően`],
    [R`három szomszédos tag`, R`középtag: $5-d$, $5$, $5+d$ vagy $\frac bq$, $b$, $bq$`, R`mértaninál nem nulla tagok`]
  ],
  notWhen: [R`A mértani összegképlet $q=1$ esetén nullával osztana – ekkor $S_n=na_1$.`, R`Mértani sorozatban egyik tag sem lehet 0 ($a_1\ne0$, $q\ne0$).`],
  steps: [
    [R`Döntsd el a sorozat típusát`, R`<p>Különbség vagy hányados állandó? Szöveges feladatban: „ugyanannyival több” → számtani; „ugyanannyiszor”, „$p\%$-kal” → mértani.</p>`],
    [R`Írd fel az adatokat $a_1$-gyel és $d$-vel (vagy $q$-val)`, R`<p>Minden ismert mennyiséget fejezz ki a két alapadattal: pl. $a_5=a_1+4d$, $S_{10}=5(2a_1+9d)$.</p>`],
    [R`Oldd meg az egyenletrendszert`, R`<p>Kivonással vagy osztással gyakran kiesik $a_1$.</p>`],
    [R`Számold ki a kérdezett mennyiséget`, R`<p>Tag, összeg, vagy $n$. Ha $n$ ismeretlen, egyenlet (mértaninál logaritmus), és $n$ egész kell legyen.</p>`],
    [R`Ellenőrizz`, R`<p>Írd ki az első néhány tagot, és nézd meg, teljesülnek-e a feltételek.</p>`]
  ],
  exMeta: [
    { goal: R`$a_{20}$ és $S_{20}$.`, data: R`$a_1=3$, $d=4$.`, why: R`Közvetlen képletalkalmazás; az összeghez előbb kell az utolsó tag.`, check: R`$S_{20}=\frac{2\cdot3+19\cdot4}2\cdot20=82\cdot10=820$ ✓.` },
    { goal: R`$a_6$ és $S_6$.`, data: R`$a_1=2$, $q=3$.`, why: R`Közvetlen képletalkalmazás; kevés tagnál kézzel is ellenőrizhető.`, check: R`A tagok összeadása is 728 ✓.` },
    { goal: R`$a_1$ és $d$ két feltételből.`, data: R`$a_5=17$, $S_{10}=185$.`, why: R`Mindkét adatot $a_1$-gyel és $d$-vel felírva lineáris egyenletrendszert kapunk.`, check: R`$a_5=5+12=17$ ✓; $S_{10}=\frac{10+27}2\cdot10=185$ ✓.` },
    { goal: R`A három szám.`, data: R`Összeg 15 → középső tag 5; mértani feltétel: $b^2=ac$.`, why: R`A szimmetrikus jelölés ($5-d$, $5$, $5+d$) egy ismeretlenre csökkenti a feladatot.`, check: R`Az első esetben az összeg $(7-2\sqrt6)+5+(3+2\sqrt6)=15$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Hány tagot kell összeadni? (mértani)",
      q: R`Hány tagot kell összeadni a $2+6+18+54+\dots$ sorozatból, hogy az összeg meghaladja a 10 000-et?`,
      goal: R`A legkisebb $n$, amelyre $S_n>10\,000$.`,
      data: R`Mértani sorozat: $a_1=2$, $q=3$; $S_n=2\cdot\frac{3^n-1}{3-1}=3^n-1$.`,
      why: R`Az összeg képlettel felírható $n$ függvényeként; az ismeretlen a kitevőben van, ezért logaritmussal oldjuk meg, és a végén egész $n$-re kerekítünk.`,
      steps: [R`$3^n-1>10\,000$, azaz $3^n>10\,001$.`, R`$n>\log_3 10\,001=\frac{\lg10\,001}{\lg3}\approx8{,}38$.`, R`A legkisebb egész: $n=9$.`],
      check: R`$S_8=3^8-1=6560<10\,000$, $S_9=3^9-1=19\,682>10\,000$ ✓.`,
      ans: R`9 tagot.` }
  ],
  mistakeWhy: [
    [R`Az első tagtól az $n$-edikig $n-1$ lépés van.`, R`Ellenőrizd $n=1$-re: $a_1=a_1+0\cdot d$ ✓.`],
    [R`Az összegképlet a $q^n$-t tartalmazza (az $(n+1)$-edik tag és $a_1$ hányadosa), az általános tag a $q^{n-1}$-et.`, R`Kis esetre ($n=2$) ellenőrizd: $S_2=a_1+a_1q=a_1\frac{q^2-1}{q-1}$ ✓.`],
    [R`$q=1$ esetén a képlet nevezője 0.`, R`Ilyenkor minden tag $a_1$, és $S_n=na_1$.`],
    [R`A sorszám csak pozitív egész lehet.`, R`Ha nem egész jön ki, a válasz „nincs ilyen tag”, vagy a kérdéstől függően felfelé kerekítünk.`],
    [R`A mértani sorozat definíciója hányadost használ, ami nullával nem képezhető.`, R`Zárd ki a 0 tagot és a $q=0$ esetet.`]
  ],
  sumTable: [[R`számtani`, R`$a_1+(n-1)d$; $\frac{a_1+a_n}2n$`, R`–`], [R`mértani`, R`$a_1q^{n-1}$; $a_1\frac{q^n-1}{q-1}$`, R`$q\ne1$, nem nulla tagok`], [R`két tag`, R`különbség / hányados`, R`–`], [R`ismeretlen $n$`, R`egyenlet, log`, R`$n\in\mathbb N^+$`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem tudtam két tagból $d$-t meghatározni.`, "modszer"], [R`$a_1$-et rosszul számoltam vissza.`, "hibak"]] },
    { t: 5, pts: 4, diag: [[R`Csak az egyik $q$-t vettem.`, "hibak"], [R`Az összegképletet rosszul alkalmaztam negatív $q$-ra.`, "peldak"]] },
    { t: 7, pts: 5, diag: [[R`Nem tudtam felírni $S_n$-t $n$-nel.`, "modszer"], [R`Rosszul kerekítettem $n$-et.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Egy számtani sorozat első tagja $-5$, differenciája 3. Hányadik tagja a 100? Mennyi az első ennyi tag összege?`,
      hints: [R`$-5+(n-1)\cdot3=100$.`, R`$S_n=\frac{a_1+a_n}2\cdot n$.`],
      sol: R`$(n-1)\cdot3=105$, $n-1=35$, $n=36$: a 100 a 36. tag. $S_{36}=\frac{-5+100}2\cdot36=95\cdot18=1710$.`,
      diag: [[R`$n$ helyett $n-1$-et adtam meg.`, "hibak"], [R`Nem tudtam felírni az egyenletet.`, "modszer"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Egy mértani sorozat első három tagjának összege 26, szorzata 216. Melyik ez a három szám?`,
      hints: [R`Jelöld a középső tagot $b$-vel: $\frac bq\cdot b\cdot bq=b^3=216$.`, R`$b=6$; a másik két tag összege 20.`],
      sol: R`$\frac bq\cdot b\cdot bq=b^3=216$, tehát $b=6$. $\frac6q+6q=20$, $6q^2-20q+6=0$, $3q^2-10q+3=0$, $q=3$ vagy $q=\frac13$. A számok: $2;6;18$ (vagy fordított sorrendben $18;6;2$). Ellenőrzés: $2+6+18=26$, $2\cdot6\cdot18=216$ ✓.`,
      diag: [[R`Nem jutott eszembe a szimmetrikus jelölés.`, "modszer"], [R`Csak egy $q$-t adtam meg.`, "hibak"]] }
  ]
},

"vegtelen-sor": {
  learn: {
    aims: [R`megérteni, mit jelent egy végtelen sor összege (a részletösszegek határértéke);`, R`eldönteni, konvergens-e egy végtelen mértani sor ($|q|<1$);`, R`kiszámolni az összegét: $\frac{a_1}{1-q}$;`, R`alkalmazni szakaszos tizedestörtre, egymásba írt alakzatokra, pattogó labdára.`],
    exam: R`Emelt szinten egy-egy rövid feladat vagy egy hosszabb feladat része (pl. egymásba írt alakzatok területösszege). A pontok egy része a $|q|<1$ feltétel kimondásán múlik.`
  },
  plain: R`<p>Hogyan lehet végtelen sok számot összeadni? Úgy, hogy egyre több tagot adunk össze ($S_1$, $S_2$, $S_3$, …), és megnézzük, közelít-e ez valamilyen számhoz. Ha igen, ez a szám a sor összege.</p>`,
  notation: [[R`$\sum_{k=1}^\infty a_k$`, R`végtelen sor: $a_1+a_2+a_3+\dots$`], [R`$S_n$`, R`$n$-edik részletösszeg (az első $n$ tag összege)`], [R`$S$`, R`a sor összege: $\lim S_n$`], [R`$|q|<1$`, R`a konvergencia feltétele mértani sornál`]],
  choose: [
    [R`végtelen mértani sor, $|q|<1$`, R`$S=\frac{a_1}{1-q}$`, R`$q$ a második és az első tag hányadosa`],
    [R`$|q|\ge1$`, R`nincs véges összeg (divergens)`, R`$a_1\ne0$`],
    [R`szakaszos tizedestört`, R`$a_1$ = az első szakasz, $q=10^{-k}$ ($k$ a szakasz hossza)`, R`–`],
    [R`egymásba írt alakzatok`, R`hasonlósági arány $\lambda$; hosszakra $q=\lambda$, területekre $q=\lambda^2$`, R`honnan indul a sor?`],
    [R`pattogó labda`, R`első esés + 2 · (felpattanások sora)`, R`fel és le is`],
    [R`$x$-től függő sor (pl. $1+x+x^2+\dots$)`, R`konvergencia: $|q(x)|<1$, összeg $\frac{a_1}{1-q(x)}$`, R`–`]
  ],
  steps: [
    [R`Azonosítsd az első tagot és a hányadost`, R`<p>$q=\frac{a_2}{a_1}$; ellenőrizd a következő tagpáron is.</p>`],
    [R`Ellenőrizd a konvergenciát`, R`<p>$|q|<1$? Ha nem, a sornak nincs véges összege.</p>`],
    [R`Gondold végig, honnan indul a sor`, R`<p>Az első alakzattól vagy csak a másodiktól? A labda első esése külön tag?</p>`],
    [R`Alkalmazd a képletet`, R`<p>$S=\frac{a_1}{1-q}$; negatív $q$-nál figyelj a nevezőre: $1-(-\frac13)=\frac43$.</p>`],
    [R`Ellenőrizz részletösszeggel`, R`<p>Az első 5–10 tag összege közelítsen a kapott értékhez.</p>`]
  ],
  exMeta: [
    { goal: R`Két szakaszos tizedestört törtalakja.`, data: R`$0{,}\dot3$: $a_1=0{,}3$, $q=0{,}1$; $0{,}\dot1\dot2$: $a_1=0{,}12$, $q=0{,}01$.`, why: R`A szakaszos tizedestört egy végtelen mértani sor: a szakaszok egyre kisebb helyiértéken ismétlődnek.`, check: R`$1:3=0{,}333\dots$ és $4:33=0{,}1212\dots$ ✓.` },
    { goal: R`A labda által megtett teljes út.`, data: R`Első esés 2 m; felpattanások: $1{,}5$; $1{,}125$; … ($q=0{,}75$).`, why: R`Az első esés után minden magasságot kétszer tesz meg a labda (fel és le), ezek mértani sort alkotnak.`, check: R`Az első néhány szakasz: $2+3+2{,}25+1{,}69+\dots$ – lassan közelít a 14-hez ✓.` },
    { goal: R`Az összes négyzet területének összege.`, data: R`$T_1=16$; minden új négyzet területe az előző fele.`, why: R`A területek mértani sorozatot alkotnak $q=\frac12$-del, ami kisebb 1-nél.`, check: R`Részletösszegek: $16$, $24$, $28$, $30$, $31$, … → 32 ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Akhilleusz és a teknős",
      q: R`Akhilleusz 10 m/s, a teknős 1 m/s sebességgel fut, a teknős 90 m előnnyel indul. Amíg Akhilleusz eléri a teknős kiindulási helyét, az továbbhalad, és így tovább. Mennyi idő alatt éri utol Akhilleusz a teknőst? Számold ki végtelen sorral és egyenlettel is!`,
      goal: R`Az utolérés ideje másodpercben.`,
      data: R`Az első szakasz: 90 m → 9 s. Ezalatt a teknős 9 m-t halad → 0,9 s, majd 0,9 m → 0,09 s, …`,
      why: R`A „szakaszokra bontás” egy végtelen mértani sort ad, amelynek összege véges – ez oldja fel Zénón paradoxonát.`,
      steps: [R`Az időszakaszok: $9+0{,}9+0{,}09+\dots$, $a_1=9$, $q=0{,}1$.`, R`$|q|<1$, ezért $S=\frac9{1-0{,}1}=\frac9{0{,}9}=10$ s.`, R`Egyenlettel: $10t=90+t$, $9t=90$, $t=10$ s.`],
      check: R`10 s alatt Akhilleusz 100 m-t, a teknős $90+10=100$ m-t tesz meg ✓.`,
      ans: R`10 másodperc alatt.` }
  ],
  mistakeWhy: [
    [R`$|q|\ge1$ esetén a tagok nem csökkennek, így a részletösszegek nem közelítenek véges számhoz.`, R`Mindig írd le: „$|q|<1$, tehát konvergens”.`],
    [R`Minden felpattanás után a labda ugyanakkora utat tesz meg lefelé is.`, R`Rajzold le a labda útját, és jelöld a fel- és lefelé szakaszokat.`],
    [R`$q$ a második tag osztva az elsővel; fordítva $\frac1q$-t kapnál.`, R`Ellenőrizd: $a_1\cdot q=a_2$.`]
  ],
  sumTable: [[R`végtelen mértani sor`, R`$\frac{a_1}{1-q}$`, R`$|q|<1$`], [R`szakaszos tizedestört`, R`$q=10^{-k}$`, R`–`], [R`területek`, R`$q=\lambda^2$`, R`–`], [R`labda`, R`$h_0+2\frac{h_1}{1-q}$`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem ismertem a képletet.`, "fogalmak"]] },
    { t: 3, pts: 3, diag: [[R`Rossz előjelű $q$-val számoltam.`, "hibak"], [R`Nem tudtam a $q$-t meghatározni.`, "modszer"]] },
    { t: 5, pts: 4, diag: [[R`Nem tudtam a konvergencia feltételét $x$-re.`, "modszer"], [R`Az abszolútértékes egyenlőtlenséget rosszul oldottam meg.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Írd fel közönséges tört alakban végtelen mértani sor segítségével: $0{,}\dot4\dot5$ (azaz $0{,}4545\dots$).`,
      hints: [R`$0{,}45+0{,}0045+0{,}000045+\dots$`, R`$a_1=0{,}45$, $q=0{,}01$.`],
      sol: R`$a_1=0{,}45$, $q=0{,}01$, $|q|<1$: $S=\frac{0{,}45}{0{,}99}=\frac{45}{99}=\frac5{11}$. Ellenőrzés: $5:11=0{,}4545\dots$ ✓.`,
      diag: [[R`Rossz hányadost vettem.`, "modszer"], [R`Nem egyszerűsítettem.`, "hibak"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Egy 10 cm oldalú négyzetbe kört írunk, a körbe négyzetet, abba megint kört, és így tovább. Mennyi az összes kör területének összege?`,
      hints: [R`Az első kör sugara 5 cm.`, R`A körbe írt négyzet átlója a kör átmérője, így oldala $\frac{10}{\sqrt2}$ – a négyzetek oldala minden lépésben $\frac1{\sqrt2}$-szeresére csökken.`, R`A területek aránya $\left(\frac1{\sqrt2}\right)^2=\frac12$.`],
      sol: R`Az első kör sugara 5 cm, területe $25\pi$. A következő négyzet oldala $\frac{10}{\sqrt2}$, a hozzá tartozó kör sugara $\frac5{\sqrt2}$ – a hosszak aránya $\frac1{\sqrt2}$, a területeké $\frac12$. A körterületek sora: $25\pi+12{,}5\pi+\dots$, $a_1=25\pi$, $q=\frac12$. Összeg: $\frac{25\pi}{1-\frac12}=50\pi\approx157{,}1\ \text{cm}^2$.`,
      diag: [[R`Nem tudtam a hasonlósági arányt.`, "peldak"], [R`A területarányt $\frac1{\sqrt2}$-nek vettem.`, "hibak", R`Területeknél a hosszarány négyzete`]] }
  ]
},

"penzugy": {
  learn: {
    aims: [R`a kamatos kamat képletéből bármelyik ismeretlent (kezdőtőke, kamatláb, futamidő, végösszeg) kiszámolni;`, R`gyűjtőjáradékot számolni év eleji és év végi befizetéssel, és tudni, miben különbözik a kettő;`, R`hitel törlesztőrészletét és a teljes visszafizetett összeget kiszámolni;`, R`megtakarítási és hitelajánlatokat összehasonlítani, és a kockázatokat megnevezni.`],
    exam: R`A 2024-től érvényes követelmények a kamatos kamatot, a gyűjtőjáradékot és a törlesztőrészletet kifejezetten kérik; az emelt írásbeli II. részében gyakoriak a pénzügyi modellezési feladatok.`
  },
  plain: R`<p>A <strong>kamatos kamat</strong> azt jelenti, hogy a kamatot hozzáírják a tőkéhez, és a következő évben már ez a nagyobb összeg kamatozik. Évi 4% mellett a pénz minden évben $1{,}04$-szeresére nő, $n$ év alatt $1{,}04^n$-szeresére – ez egy mértani sorozat.</p><p>A <strong>gyűjtőjáradéknál</strong> rendszeresen fizetünk be, és minden befizetés a saját idejéig kamatozik: az első a legtovább, az utolsó a legrövidebb ideig. A végösszeg ezért egy mértani sorozat tagjainak összege.</p><p>A <strong>hiteltörlesztés</strong> ennek a tükörképe: a bank pénzét kamatoztatjuk „ellenünk”, és egyenlő részletekkel fizetjük vissza. A részletet úgy választják, hogy az utolsó befizetés után éppen nulla legyen a tartozás.</p>`,
  notation: [[R`$t_0$, $H$`, R`kezdőtőke, illetve a hitel összege`], [R`$p$`, R`kamatláb egy periódusra (%)`], [R`$q=1+\frac p{100}$`, R`kamattényező (egy periódus alatti szorzó)`], [R`$n$`, R`periódusok (évek, hónapok) száma`], [R`$a$`, R`rendszeres befizetés összege`], [R`$r$`, R`törlesztőrészlet`], [R`THM`, R`teljes hiteldíj mutató: a kamaton felüli költségeket is tartalmazza`]],
  choose: [
    [R`egyszeri befizetés, kamatos kamat`, R`$t_n=t_0q^n$`, R`havi kamatnál havi $q$ és hónapszám`],
    [R`ismeretlen futamidő`, R`$q^n=\frac{t_n}{t_0}$, logaritmálás`, R`felfelé kerekíts egész periódusra`],
    [R`ismeretlen kamatláb`, R`$q=\sqrt[n]{\frac{t_n}{t_0}}$`, R`–`],
    [R`rendszeres befizetés periódus elején`, R`$S=aq\frac{q^n-1}{q-1}$`, R`az első $n$, az utolsó 1 periódust kamatozik`],
    [R`rendszeres befizetés periódus végén`, R`$S=a\frac{q^n-1}{q-1}$`, R`az utolsó nem kamatozik`],
    [R`hitel egyenlő részletekkel (periódus végén)`, R`$r=H\frac{q^n(q-1)}{q^n-1}$`, R`összes kifizetés: $nr$`],
    [R`két ajánlat összehasonlítása`, R`összes kifizetés (és az egyszeri díjak) összevetése`, R`kockázat: változó kamat, előtörlesztés, infláció`]
  ],
  notWhen: [R`Havi befizetésnél vagy törlesztésnél nem szabad az éves kamatlábbal számolni – a periódus és a kamatláb mindig ugyanarra az időegységre vonatkozzon.`],
  steps: [
    [R`Rajzolj időtengelyt`, R`<p>Jelöld, mikor és mennyi pénz mozog: befizetések, kifizetések, és melyik időpontban kérdezik az egyenleget.</p>`],
    [R`Rögzítsd a periódust és a kamattényezőt`, R`<p>Évi kamatnál évek és $q=1+\frac p{100}$; havi kamatnál hónapok és a havi kamatláb.</p>`],
    [R`Vigyél minden összeget ugyanarra az időpontra`, R`<p>Egy $k$ periódussal korábban befizetett $a$ összeg a végén $aq^k$-t ér.</p>`],
    [R`Add össze mértani sorozatként`, R`<p>Azonosítsd az első tagot, a hányadost ($q$) és a tagszámot, majd használd az összegképletet.</p>`],
    [R`Oldd meg a kérdezett ismeretlenre, és értelmezz`, R`<p>Futamidőnél logaritmus és kerekítés; ajánlatoknál az összes kifizetés összevetése és a kockázatok megnevezése.</p>`]
  ],
  exMeta: [
    { goal: R`A végösszeg 5 év után, és a 1,5 millióhoz szükséges idő.`, data: R`$t_0=1\,000\,000$, $q=1{,}04$.`, why: R`Egyszeri befizetés, éves jóváírás → kamatos kamat képlete; a második kérdésnél a kitevő az ismeretlen.`, check: R`$1{,}04^{10}\approx1{,}480<1{,}5$, $1{,}04^{11}\approx1{,}539>1{,}5$ ✓.` },
    { goal: R`A számla egyenlege a 10. év végén.`, data: R`$a=200\,000$, év eleji befizetés, $q=1{,}05$, $n=10$.`, why: R`Minden befizetés más ideig kamatozik; a végértékek mértani sorozatot alkotnak (az utolsó befizetésé $aq$, az elsőé $aq^{10}$).`, check: R`A befizetések összege 2 000 000 Ft; a kamat kb. 641 ezer Ft – reális 5%-nál 10 év alatt ✓.` },
    { goal: R`A havi részlet és a teljes visszafizetés.`, data: R`$H=3\,000\,000$, havi kamat 1% ($q=1{,}01$), $n=36$ hónap.`, why: R`A törlesztőképlet abból jön, hogy a hitel kamatozott értéke ($Hq^n$) egyenlő a részletek kamatozott értékeinek összegével.`, check: R`Az első hónap után a tartozás $3\,030\,000-99\,643=2\,930\,357$ Ft – csökken, tehát a részlet nagyobb a havi kamatnál (30 000 Ft) ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Havi megtakarítás hónap végén",
      q: R`Minden hónap végén 20 000 Ft-ot teszünk egy számlára, amely havi 0,5% kamatot fizet (havonta jóváírva). (a) Mennyi lesz a számlán 3 év múlva, közvetlenül az utolsó befizetés után? (b) Hány hónap kell ahhoz, hogy az egyenleg elérje az 1 000 000 Ft-ot?`,
      goal: R`(a) az egyenleg 36 hónap után; (b) a legkisebb hónapszám az 1 milliós célhoz.`,
      data: R`$a=20\,000$, $q=1{,}005$, hónap végi befizetés: $S_n=a\frac{q^n-1}{q-1}$.`,
      why: R`Az utolsó befizetés még nem kamatozik, az első $n-1$ hónapot kamatozik; a végértékek mértani sorozatot alkotnak. A (b)-ben az ismeretlen a kitevőben van, ezért logaritmus kell.`,
      steps: [R`(a) $S_{36}=20\,000\cdot\dfrac{1{,}005^{36}-1}{0{,}005}\approx20\,000\cdot39{,}336\approx786\,722$ Ft.`, R`(b) $20\,000\cdot\dfrac{1{,}005^n-1}{0{,}005}\ge1\,000\,000\iff1{,}005^n-1\ge0{,}25\iff1{,}005^n\ge1{,}25$.`, R`$n\ge\dfrac{\lg1{,}25}{\lg1{,}005}\approx44{,}74$, tehát 45 hónap.`],
      check: R`$S_{44}\approx981\,575$ Ft $<1\,000\,000$, $S_{45}\approx1\,006\,483$ Ft $\ge1\,000\,000$ ✓. A 36 befizetés összege 720 000 Ft, a kamat kb. 67 ezer Ft ✓.`,
      ans: R`(a) kb. 786 722 Ft; (b) 45 hónap (3 év 9 hónap).` }
  ],
  mistakeWhy: [
    [R`A havi kamatláb egy hónapra vonatkozik; az éves kamatlábbal 12-szer túl nagy szorzót kapnál.`, R`Írd fel: „periódus: hónap, $q=\dots$, $n=\dots$ hónap”.`],
    [R`Év eleji befizetésnél minden befizetés a saját évének végéig is kamatozik, ezért egy plusz $q$ szorzó van.`, R`Rajzold fel az időtengelyt, és számold meg, hány periódust kamatozik az első és az utolsó befizetés.`],
    [R`Ha 10,34 év kell, akkor 10 év után még nincs meg a cél; a kamatot csak az év végén írják jóvá.`, R`„Legalább” kérdésnél felfelé kerekíts egész periódusra, és ellenőrizd a két szomszédos értéket.`],
    [R`A hatványozás felerősíti a kerekítési hibát.`, R`$q^n$-t legalább 6 tizedesjegyre tartsd meg, és csak a végeredményt kerekítsd.`]
  ],
  sumTable: [[R`kamatos kamat`, R`$t_0q^n$`, R`azonos periódus`], [R`gyűjtőjáradék, eleji`, R`$aq\frac{q^n-1}{q-1}$`, R`–`], [R`gyűjtőjáradék, végi`, R`$a\frac{q^n-1}{q-1}$`, R`–`], [R`törlesztőrészlet`, R`$H\frac{q^n(q-1)}{q^n-1}$`, R`részlet a periódus végén`], [R`futamidő`, R`logaritmus`, R`felfelé kerekíts`]],
  pMeta: [
    { t: 3, pts: 3, hints: [R`Számológéppel: $1{,}191016^{\frac13}$.`], diag: [[R`Nem tudtam a kamattényezőt kifejezni.`, "modszer"], [R`A köbgyököt rosszul számoltam.`, "hibak"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam, hány befizetés van.`, "peldak"], [R`Év végi képlettel számoltam.`, "hibak"]] },
    { t: 10, pts: 7, diag: [[R`Nem tudtam a törlesztőképletet alkalmazni.`, "fogalmak"], [R`A kezelési díjat nem vettem figyelembe.`, "hibak"], [R`Nem tudtam összehasonlítani az ajánlatokat.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Hány év alatt duplázódik meg egy összeg évi 6%-os kamatos kamat mellett (évenkénti jóváírással)?`,
      hints: [R`$1{,}06^n\ge2$.`, R`$n\ge\frac{\lg2}{\lg1{,}06}$.`],
      sol: R`$1{,}06^n\ge2$, $n\ge\frac{\lg2}{\lg1{,}06}\approx11{,}9$. Évenkénti jóváírás miatt 12 év kell. Ellenőrzés: $1{,}06^{11}\approx1{,}898$, $1{,}06^{12}\approx2{,}012$ ✓.`,
      diag: [[R`Lefelé kerekítettem.`, "hibak"], [R`Nem tudtam logaritmálni.`, "modszer"]] },
    { lvl: 3, t: 8, pts: 6, q: R`1 000 000 Ft hitelt 24 egyenlő havi részletben (a hónapok végén) fizetünk vissza, havi 1% kamat mellett. Mekkora a havi részlet, mennyit fizetünk vissza összesen, és mennyi ebből a kamat?`,
      hints: [R`$q=1{,}01$, $n=24$, $q^{24}\approx1{,}269735$.`, R`$r=H\frac{q^n(q-1)}{q^n-1}$.`],
      sol: R`$q^{24}\approx1{,}269735$. $r=1\,000\,000\cdot\dfrac{1{,}269735\cdot0{,}01}{0{,}269735}\approx47\,073$ Ft. Összesen $24\cdot47\,073\approx1\,129\,763$ Ft, ebből a kamat kb. $129\,763$ Ft. Ellenőrzés: az első hónap kamata 10 000 Ft, a részlet ennél nagyobb, tehát a tartozás csökken ✓.`,
      diag: [[R`Éves kamattal számoltam.`, "hibak"], [R`Nem tudtam a képletet.`, "fogalmak"], [R`A hatványt túl korán kerekítettem.`, "hibak"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 3. témakör (3. rész): határérték és folytonosság, differenciálszámítás, függvényvizsgálat, integrálszámítás */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"hatarertek": {
  learn: {
    aims: [R`megérteni a végesben és végtelenben vett határérték, valamint a végtelen határérték szemléletes jelentését;`, R`$\frac00$ alakú határértéket szorzattá alakítással (vagy gyöktelenítéssel) kiszámolni;`, R`aszimptotákat határértékkel meghatározni;`, R`folytonosságot vizsgálni, akár paraméter meghatározásával.`],
    exam: R`Emelt szinten ritkán önálló feladat, de a deriválás és a függvényvizsgálat (aszimptoták, viselkedés a végtelenben) erre épül.`
  },
  plain: R`<p>A határérték azt írja le, <strong>mihez közelít</strong> a függvény értéke, ha $x$ egy adott számhoz (vagy a végtelenhez) közelít. Az, hogy maga a pont értelmezett-e, nem számít – csak a környezete.</p><p>Egy függvény <strong>folytonos</strong> egy pontban, ha ott a grafikonja „nem szakad meg”: a határérték megegyezik a függvényértékkel.</p>`,
  notation: [[R`$\lim\limits_{x\to a}f(x)=A$`, R`ha $x$ közelít $a$-hoz, $f(x)$ közelít $A$-hoz`], [R`$x\to a^+$, $x\to a^-$`, R`jobbról, illetve balról közelítünk`], [R`$\lim\limits_{x\to\infty}f(x)$`, R`viselkedés a végtelenben`], [R`$\pm\infty$`, R`a függvényérték minden határon túl nő (csökken)`], [R`$\frac00$`, R`határozatlan alak: átalakítás kell`]],
  choose: [
    [R`behelyettesítve véges szám jön ki, a függvény ott folytonos`, R`a határérték a helyettesítési érték`, R`–`],
    [R`$\frac00$ alak, polinomok`, R`szorzattá alakítás, egyszerűsítés`, R`$x\ne a$ miatt szabad egyszerűsíteni`],
    [R`$\frac00$ alak, gyökkel`, R`bővítés a konjugálttal`, R`–`],
    [R`$x\to\pm\infty$, tört`, R`osztás $x$ legmagasabb (nevezőbeli) hatványával`, R`vízszintes aszimptota`],
    [R`$\frac c0$, $c\ne0$`, R`egyoldali határértékek, előjelvizsgálat`, R`függőleges aszimptota`],
    [R`szakaszosan megadott függvény folytonossága`, R`bal és jobb oldali határérték, valamint a függvényérték összevetése`, R`mindhárom legyen egyenlő`]
  ],
  steps: [
    [R`Próbálj behelyettesíteni`, R`<p>Ha szám jön ki, és a függvény ott folytonos, kész. Ha $\frac00$ vagy $\frac c0$, tovább kell vizsgálni.</p>`],
    [R`$\frac00$ esetén alakíts át`, R`<p>Szorzattá alakítással vagy konjugálttal bővítve tüntesd el a nullát adó tényezőt.</p>`],
    [R`$\frac c0$ esetén nézd az előjeleket`, R`<p>Balról és jobbról külön: a nevező kis pozitív vagy kis negatív szám? Ebből jön $+\infty$ vagy $-\infty$.</p>`],
    [R`Végtelenben ossz a legmagasabb hatvánnyal`, R`<p>$\frac1x\to0$, $\frac1{x^2}\to0$ – a maradék adja a határértéket.</p>`],
    [R`Ellenőrizz számokkal`, R`<p>Helyettesíts be közeli értékeket ($a\pm0{,}001$) vagy nagy $x$-et.</p>`]
  ],
  exMeta: [
    { goal: R`$\lim_{x\to2}\frac{x^2-4}{x-2}$.`, data: R`Behelyettesítve $\frac00$.`, why: R`A számláló és a nevező közös tényezője $(x-2)$, amely egyszerűsíthető, mert a határértéknél $x\ne2$.`, check: R`$x=2{,}001$: $\frac{0{,}004001}{0{,}001}=4{,}001$ ✓.` },
    { goal: R`A határérték a végtelenben és az aszimptoták.`, data: R`$\frac{3x+1}{x-2}$; a nevező $x=2$-ben 0, a számláló ott 7.`, why: R`A végtelenbeli határérték a vízszintes, a nevező zérushelye körüli végtelen határérték a függőleges aszimptotát adja.`, check: R`$x=1000$: $\frac{3001}{998}\approx3{,}007$ ✓; $x=2{,}01$: $\frac{7{,}03}{0{,}01}=703$ ✓.` },
    { goal: R`A szakaszos függvény folytonossága a 0-ban.`, data: R`Két képlet: $x+1$ ($x<0$), $x^2+1$ ($x\ge0$).`, why: R`A „törésponton” mindkét oldali határértéket és a függvényértéket össze kell vetni.`, check: R`Mindhárom érték 1 ✓.` }
  ],
  exAdd: [
    { extra: true, lvl: "kozep", title: "Határérték gyöktelenítéssel",
      q: R`Számítsd ki: $\lim\limits_{x\to0}\dfrac{\sqrt{x+4}-2}{x}$.`,
      goal: R`A határérték értéke.`,
      data: R`Behelyettesítve $\frac{2-2}0=\frac00$; konjugált: $\sqrt{x+4}+2$.`,
      why: R`A gyökös különbség miatt nem látszik közös tényező; a konjugálttal bővítve a számlálóból $x$ lesz, ami egyszerűsíthető.`,
      steps: [R`$\dfrac{\sqrt{x+4}-2}{x}\cdot\dfrac{\sqrt{x+4}+2}{\sqrt{x+4}+2}=\dfrac{(x+4)-4}{x\left(\sqrt{x+4}+2\right)}=\dfrac{x}{x\left(\sqrt{x+4}+2\right)}$.`, R`$x\ne0$ miatt egyszerűsítve: $\dfrac1{\sqrt{x+4}+2}$.`, R`Ez $x=0$-ban folytonos, így a határérték $\frac1{2+2}=\frac14$.`],
      check: R`$x=0{,}000001$: $\frac{\sqrt{4{,}000001}-2}{0{,}000001}\approx0{,}25$ ✓.`,
      ans: R`$\frac14$` }
  ],
  mistakeWhy: [
    [R`$\frac00$ nem szám: a számláló és a nevező „sebességétől” függően bármi lehet.`, R`$\frac00$ esetén mindig alakíts át.`],
    [R`A határérték a pont környezetéről szól, magáról a pontról nem.`, R`Gondolj a „lyukas” grafikonra: a hiányzó pont felé tartunk.`],
    [R`A nevező előjele attól függ, melyik oldalról közelítünk.`, R`Írd fel külön $x\to a^-$ és $x\to a^+$ esetre.`]
  ],
  sumTable: [[R`folytonos pont`, R`behelyettesítés`, R`–`], [R`$\frac00$`, R`szorzattá alakítás / konjugált`, R`–`], [R`$\frac c0$`, R`egyoldali, $\pm\infty$`, R`függőleges aszimptota`], [R`$x\to\pm\infty$`, R`osztás a legmagasabb hatvánnyal`, R`vízszintes aszimptota`]],
  pMeta: [
    { t: 1, pts: 2, diag: [[R`Nem tudtam, hogy elég behelyettesíteni.`, "modszer"]] },
    { t: 4, pts: 3, diag: [[R`Nem tudtam szorzattá alakítani.`, "peldak"], [R`$\frac00$-t 0-nak vettem.`, "hibak"]] },
    { t: 4, pts: 4, diag: [[R`Nem tudtam, mi a folytonosság feltétele.`, "fogalmak"], [R`A határértéket rosszul számoltam.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Add meg az $f(x)=\dfrac{2x^2+1}{x^2-x}$ függvény határértékét a végtelenben, és a függvény összes aszimptotáját!`,
      hints: [R`Végtelenben: oszd el $x^2$-tel.`, R`A nevező zérushelyei: $x(x-1)=0$; nézd meg, a számláló ott 0-e.`],
      sol: R`$\lim_{x\to\pm\infty}\frac{2+\frac1{x^2}}{1-\frac1x}=2$, vízszintes aszimptota: $y=2$. A nevező 0, ha $x=0$ vagy $x=1$; a számláló itt $1$, illetve $3$ (nem 0), ezért mindkettő függőleges aszimptota: $x=0$ és $x=1$.`,
      diag: [[R`Nem tudtam a függőleges aszimptotát megtalálni.`, "modszer"], [R`Rossz hatvánnyal osztottam.`, "hibak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Az $f(x)=\begin{cases}ax+1,&x<1\\ x^2+b,&x\ge1\end{cases}$ függvényről tudjuk, hogy mindenhol folytonos, és $f(2)=7$. Mennyi $a$ és $b$?`,
      hints: [R`$f(2)$ a második képletből számolható.`, R`Folytonosság az 1-ben: $a\cdot1+1=1^2+b$.`],
      sol: R`$f(2)=4+b=7$, így $b=3$. Folytonosság $x=1$-ben: a bal oldali határérték $a+1$, a jobb oldali (és $f(1)$) $1+b=4$; tehát $a+1=4$, $a=3$. Más helyen a két képlet polinom, ott folytonos.`,
      diag: [[R`Rossz képletből számoltam $f(2)$-t.`, "hibak"], [R`Nem tudtam felírni a folytonosság feltételét.`, "fogalmak"]] }
  ]
},

"derivalt": {
  learn: {
    aims: [R`a differenciahányadost és a differenciálhányadost értelmezni (átlagos és pillanatnyi változás, szelő és érintő);`, R`a deriválási szabályokat (összeg, szorzat, hányados, láncszabály) biztosan alkalmazni;`, R`a nevezetes deriváltakat ($x^n$, $\sin$, $\cos$, $\mathrm{tg}$) használni;`, R`emelt szinten: a derivált definíciójával számolni, és az $(x^n)'=nx^{n-1}$ képletet bizonyítani.`],
    exam: R`A deriválás az emelt írásbeli egyik biztos 16 pontos feladatának (függvényvizsgálat, szélsőérték) eszköze. A szóbelin a 11. tétel.`
  },
  plain: R`<p>A derivált egy függvény <strong>pillanatnyi változási sebessége</strong>. Ha egy autó 2 óra alatt 120 km-t tesz meg, az <em>átlagsebessége</em> 60 km/h – ez a differenciahányados. A sebességmérő viszont a <em>pillanatnyi</em> sebességet mutatja: ehhez egyre rövidebb időközt nézünk, és a határértéket vesszük.</p><p>Geometriailag: a differenciahányados a grafikon két pontján átmenő <strong>szelő</strong> meredeksége; ha a két pont összeér, a szelőből <strong>érintő</strong> lesz, és ennek meredeksége a derivált.</p><p>A gyakorlatban nem a definícióval számolunk, hanem szabályokkal: a hatványfüggvény deriváltja $nx^{n-1}$, és a szorzatra, hányadosra, összetett függvényre egy-egy szabály vonatkozik.</p>`,
  notation: [[R`$\frac{f(x)-f(a)}{x-a}$`, R`differenciahányados (átlagos változás, szelő meredeksége)`], [R`$f'(a)$`, R`derivált az $a$ helyen (érintő meredeksége)`], [R`$f'(x)$`, R`deriváltfüggvény`], [R`$h$`, R`kis növekmény: $x=a+h$, $h\to0$`], [R`$f''(x)$`, R`második derivált (a derivált deriváltja)`]],
  choose: [
    [R`„a definíció alapján”`, R`$\lim\frac{f(x)-f(a)}{x-a}$, egyszerűsítés`, R`–`],
    [R`polinom, $x$ hatványai (törtkitevő, negatív kitevő is)`, R`$(x^n)'=nx^{n-1}$, tagonként`, R`$\sqrt x=x^{\frac12}$, $\frac1x=x^{-1}$`],
    [R`két függvény szorzata`, R`$(fg)'=f'g+fg'$`, R`két tag!`],
    [R`tört, változó a nevezőben`, R`$\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$`, R`a számlálóban a sorrend számít`],
    [R`„függvény a függvényben” ($\sin(3x^2)$, $(2x-1)^5$)`, R`láncszabály: $f'(g(x))\cdot g'(x)$`, R`ne feledd a belső deriváltat`],
    [R`átlagos vs. pillanatnyi sebesség`, R`differencia- vagy differenciálhányados?`, R`–`]
  ],
  notWhen: [R`A derivált nem létezik ott, ahol a grafikonnak „töréspontja” van (pl. $|x|$ a 0-ban), mert a bal és jobb oldali határérték különbözik.`],
  steps: [
    [R`Írd át a függvényt deriválható alakra`, R`<p>Gyökök és törtek hatványként: $\sqrt x=x^{\frac12}$, $\frac3{x^2}=3x^{-2}$.</p>`],
    [R`Azonosítsd a szerkezetet`, R`<p>Összeg? Szorzat? Hányados? Összetett? A legkülső művelet dönti el, melyik szabállyal kezdj.</p>`],
    [R`Alkalmazd a szabályt lépésenként`, R`<p>Írd fel külön $f$-et, $g$-t és a deriváltjaikat, majd illeszd be a szabályba.</p>`],
    [R`Egyszerűsíts`, R`<p>Vonj össze, emelj ki – a függvényvizsgálathoz szorzat alak a legjobb (a zérushelyek miatt).</p>`],
    [R`Ellenőrizz numerikusan`, R`<p>$\frac{f(a+0{,}001)-f(a)}{0{,}001}$ legyen közel $f'(a)$-hoz.</p>`]
  ],
  exMeta: [
    { goal: R`$f'(3)$ a definícióval, $f(x)=x^2$-re.`, data: R`$\frac{x^2-9}{x-3}$.`, why: R`A feladat a definíciót kéri; a $\frac00$ alakot szorzattá alakítással oldjuk fel.`, check: R`A szabállyal: $f'(x)=2x$, $f'(3)=6$ ✓.` },
    { goal: R`Négy függvény deriváltja.`, data: R`(a) polinom, (b) szorzat, (c) hányados, (d) összetett.`, why: R`Mindegyik egy-egy szabály tipikus esete; a szerkezet felismerése a lényeg.`, check: R`(c) $x=0$-ban $f'(0)=1$; numerikusan $\frac{f(0{,}001)-f(0)}{0{,}001}\approx0{,}999999$ ✓.` },
    { goal: R`A gyökfüggvény és egy hatvány deriváltja.`, data: R`$\sqrt x=x^{\frac12}$; $(2x-1)^5$: külső $u^5$, belső $2x-1$.`, why: R`Hatvány alakra írva a hatványszabály, összetett függvénynél a láncszabály alkalmazható.`, check: R`$x=4$: $f'(4)=\frac14$; numerikusan $\frac{\sqrt{4{,}001}-2}{0{,}001}\approx0{,}25$ ✓.` }
  ],
  exAdd: [
    { extra: true, lvl: "kozep", title: "Átlagsebesség és pillanatnyi sebesség",
      q: R`Egy szabadon eső test $t$ másodperc alatt kb. $s(t)=5t^2$ métert tesz meg. Mekkora az átlagsebessége a $[3;4]$ időközben, és mekkora a pillanatnyi sebessége a 3. másodpercben?`,
      goal: R`Átlagsebesség (m/s) a $[3;4]$-en és pillanatnyi sebesség $t=3$-kor.`,
      data: R`Átlagsebesség: $\frac{s(4)-s(3)}{4-3}$ (differenciahányados). Pillanatnyi: $s'(3)$.`,
      why: R`A két kérdés a derivált két arcát mutatja: az átlagos változást (szelő) és a pillanatnyit (érintő).`,
      steps: [R`$s(4)=80$, $s(3)=45$; átlagsebesség: $\frac{80-45}{1}=35$ m/s.`, R`$s'(t)=10t$, így $s'(3)=30$ m/s.`, R`Rövidebb időközre: $\frac{s(3{,}01)-s(3)}{0{,}01}=\frac{45{,}3005-45}{0{,}01}=30{,}05$ m/s – egyre közelebb a 30-hoz.`],
      check: R`Az átlagsebesség (35) nagyobb a kezdeti pillanatnyinál (30), mert a test gyorsul ✓.`,
      ans: R`35 m/s, illetve 30 m/s.` }
  ],
  mistakeWhy: [
    [R`A szorzat változásához mindkét tényező változása hozzájárul, ezért két tag van.`, R`Mondd magadban: „első deriválva a második, plusz első a második deriválttal”.`],
    [R`A hányadosszabály számlálójában a sorrend számít: $f'g-fg'$; felcserélve az előjel fordul.`, R`Írd fel külön $f$-et, $f'$-t, $g$-t, $g'$-t, és csak utána helyettesíts.`],
    [R`Összetett függvénynél a belső függvény is változik, és ez szorzóként jelenik meg.`, R`Minden „zárójelnél” kérdezd meg: mi van belül, és azt is deriváltam-e?`],
    [R`A koszinusz a $\left[0;\frac\pi2\right]$-en csökken, tehát a deriváltja ott negatív.`, R`$(\cos x)'=-\sin x$; ellenőrizd a grafikon meredekségével.`]
  ],
  sumTable: [[R`$x^n$`, R`$nx^{n-1}$`, R`bármely valós kitevőre (pozitív $x$)`], [R`szorzat`, R`$f'g+fg'$`, R`–`], [R`hányados`, R`$\frac{f'g-fg'}{g^2}$`, R`$g\ne0$`], [R`összetett`, R`$f'(g(x))\,g'(x)$`, R`–`], [R`$\sin$, $\cos$`, R`$\cos$, $-\sin$`, R`radián`]],
  pMeta: [
    { t: 2, pts: 3, diag: [[R`Az $\frac1x$-et nem írtam hatványként.`, "modszer"], [R`Előjelhibát vétettem.`, "hibak"]] },
    { t: 5, pts: 4, diag: [[R`Elfelejtettem a belső deriváltat.`, "hibak"], [R`A hányadosszabályt rosszul alkalmaztam.`, "fogalmak"]] },
    { t: 8, pts: 6, diag: [[R`Nem jutott eszembe a „bővítés nullával”.`, "peldak"], [R`Nem indokoltam a folytonosságot.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 4, q: R`Deriváld: (a) $f(x)=(x^2+1)^3$; (b) $g(x)=x\sqrt x$ ($x>0$).`,
      hints: [R`(a) láncszabály: külső $u^3$, belső $x^2+1$.`, R`(b) $x\sqrt x=x^{\frac32}$.`],
      sol: R`(a) $f'(x)=3(x^2+1)^2\cdot2x=6x(x^2+1)^2$. (b) $g(x)=x^{\frac32}$, $g'(x)=\frac32x^{\frac12}=\frac32\sqrt x$.`,
      diag: [[R`Nem szoroztam a belső deriválttal.`, "hibak"], [R`Nem írtam át hatványalakra.`, "modszer"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Az $f(x)=x^3-3x$ grafikonjának mely pontjaiban párhuzamos az érintő az $y=9x+1$ egyenessel? Írd fel ezeket az érintőket!`,
      hints: [R`Párhuzamos egyenesek meredeksége egyenlő: $f'(x)=9$.`, R`$3x^2-3=9$.`],
      sol: R`$f'(x)=3x^2-3=9$, $x^2=4$, $x=\pm2$. $f(2)=8-6=2$, $f(-2)=-8+6=-2$. Érintők: $y-2=9(x-2)$, azaz $y=9x-16$; és $y+2=9(x+2)$, azaz $y=9x+16$.`,
      diag: [[R`Nem tudtam, hogy a párhuzamosság egyenlő meredekséget jelent.`, "fogalmak"], [R`Csak az egyik pontot találtam meg.`, "hibak"]] }
  ]
},

"fuggvenyvizsgalat": {
  learn: {
    aims: [R`érintő egyenletét felírni adott pontban;`, R`a derivált előjeléből a monotonitást és a szélsőértékeket meghatározni, táblázattal;`, R`a második deriváltból a konvexitást és az inflexiós pontot meghatározni;`, R`szélsőérték-feladatot (térfogat, terület, költség) célfüggvénnyel és deriválással megoldani.`],
    exam: R`A polinomfüggvény vizsgálata és a deriválással megoldandó szélsőérték-feladat az emelt írásbeli II. részének rendszeres, jellemzően 16 pontos feladata.`
  },
  plain: R`<p>A derivált előjele megmondja, merre halad a függvény: ahol $f'>0$, ott nő, ahol $f'<0$, ott csökken. Ahol a függvény növekedésből csökkenésbe vált, ott <strong>helyi maximum</strong> van; fordítva <strong>helyi minimum</strong>. Ezeken a helyeken az érintő vízszintes, azaz $f'=0$.</p><p>De vigyázat: $f'=0$ még nem biztosítja a szélsőértéket (pl. $x^3$ a 0-ban csak „megpihen”, de tovább nő). Ezért mindig megnézzük, vált-e előjelet a derivált.</p><p>A második derivált a „görbületet” mutatja: ha pozitív, a grafikon felfelé hajlik (konvex, tál alakú), ha negatív, lefelé (konkáv).</p>`,
  notation: [[R`$f'(x)=0$`, R`stacionárius pont: vízszintes érintő`], [R`$f''(x)$`, R`második derivált – a görbület iránya`], [R`$y-f(a)=f'(a)(x-a)$`, R`az $a$ pontbeli érintő egyenlete`], [R`$\nearrow$, $\searrow$`, R`nő, csökken (táblázatban)`], [R`inflexiós pont`, R`ahol a konvexitás iránya vált`]],
  choose: [
    [R`„írd fel az érintőt”`, R`$y-f(a)=f'(a)(x-a)$`, R`$f(a)$ és $f'(a)$ is kell`],
    [R`„hol nő, hol csökken”, „szélsőérték”`, R`$f'$ zérushelyei, előjeltáblázat`, R`előjelváltás kell a szélsőértékhez`],
    [R`„konvex, konkáv, inflexió”`, R`$f''$ zérushelyei és előjele`, R`–`],
    [R`szöveges szélsőérték (doboz, kerítés)`, R`célfüggvény egy változóval, ÉT, derivált`, R`a zérushely legyen az ÉT-ben`],
    [R`abszolút szélsőérték zárt intervallumon`, R`helyi szélsőértékek + a végpontok értékei`, R`–`]
  ],
  notWhen: [R`$f'(a)=0$ önmagában nem elégséges a szélsőértékhez: kell az előjelváltás (vagy $f''(a)\ne0$).`],
  steps: [
    [R`Értelmezési tartomány`, R`<p>Polinomnál $\mathbb R$; szöveges feladatnál a változó lehetséges értékei. Teljes vizsgálatnál itt jön a függvény zérushelye (ha meghatározható) és a határértéke $\pm\infty$-ben is.</p>`],
    [R`Első derivált és zérushelyei`, R`<p>Alakítsd szorzattá – így könnyebb az előjel.</p>`],
    [R`Előjeltáblázat`, R`<p>Az $f'$ zérushelyei intervallumokra bontják az ÉT-t; mindegyikben egy próbaszámmal döntsd el az előjelet. Ebből: monotonitás, helyi maximum és minimum.</p>`],
    [R`Szélsőértékek értéke`, R`<p>Helyettesítsd vissza az eredeti függvénybe a szélsőhelyeket.</p>`],
    [R`Második derivált (ha kérik)`, R`<p>$f''$ előjele: konvex, konkáv; előjelváltás helyén inflexiós pont.</p>`],
    [R`Válasz és vázlat`, R`<p>Foglald össze a táblázat alapján, szöveges feladatnál válaszolj a kérdésre mértékegységgel.</p>`]
  ],
  exMeta: [
    { goal: R`Az $x=1$ pontbeli érintő egyenlete.`, data: R`$f(1)=0$; $f'(x)=3x^2-6x$.`, why: R`Az érintő egy pontján és meredekségén átmenő egyenes; a meredekség a derivált értéke abban a pontban.`, check: R`Az érintő átmegy az $(1;0)$ ponton: $-3+3=0$ ✓.` },
    { goal: R`Az $x^3-3x+1$ teljes vizsgálata.`, data: R`$f'(x)=3(x-1)(x+1)$, $f''(x)=6x$.`, why: R`A szorzat alakú deriváltból azonnal leolvasható az előjel minden intervallumon.`, check: R`$f(-2)=-1$, $f(0)=1$, $f(2)=3$ – a grafikon valóban felmegy 3-ig, lemegy $-1$-ig, majd újra nő ✓.` },
    { goal: R`A legnagyobb térfogatú doboz.`, data: R`$V(x)=x(30-2x)^2$, $0<x<15$.`, why: R`A térfogat egy változó harmadfokú függvénye; a maximumot a derivált zérushelyénél, előjelváltással igazolva találjuk.`, check: R`$V(4)=4\cdot22^2=1936$, $V(6)=6\cdot18^2=1944$ – mindkettő kisebb 2000-nél ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Negyedfokú polinom vizsgálata",
      q: R`Vizsgáld az $f(x)=x^4-2x^2$ függvényt: monotonitás, szélsőértékek, konvexitás!`,
      goal: R`A monotonitási intervallumok, a szélsőértékek helye és értéke, a konvexitás és az inflexiós pontok.`,
      data: R`$f'(x)=4x^3-4x=4x(x-1)(x+1)$; $f''(x)=12x^2-4$.`,
      why: R`A derivált szorzat alakjából négy intervallumra bontható az előjel; a második derivált a görbületet adja.`,
      steps: [R`$f'$ zérushelyei: $-1$, $0$, $1$.`, R`Előjel: $x<-1$: $-$ (csökken); $-1<x<0$: $+$ (nő); $0<x<1$: $-$ (csökken); $x>1$: $+$ (nő).`, R`Helyi (és abszolút) minimum: $x=\pm1$, $f(\pm1)=1-2=-1$. Helyi maximum: $x=0$, $f(0)=0$.`, R`$f''(x)=0\iff x^2=\frac13$, $x=\pm\frac1{\sqrt3}\approx\pm0{,}577$.`, R`$|x|>\frac1{\sqrt3}$: $f''>0$, konvex; $|x|<\frac1{\sqrt3}$: $f''<0$, konkáv. Inflexiós pontok: $x=\pm\frac1{\sqrt3}$, ahol $f=\frac19-\frac23=-\frac59$.`],
      check: R`A függvény páros, ezért a jellemzés szimmetrikus az $y$-tengelyre ✓; $f(2)=16-8=8>0$, a végtelenben a $x^4$ dominál ✓.`,
      ans: R`Minimum $-1$ az $x=\pm1$-ben, helyi maximum $0$ az $x=0$-ban; inflexió $x=\pm\frac1{\sqrt3}$-ban, ott $f=-\frac59$.` }
  ],
  mistakeWhy: [
    [R`$f'(a)=0$ csak azt jelenti, hogy az érintő vízszintes; a függvény ettől még tovább nőhet.`, R`Mindig készíts előjeltáblázatot, és nézd meg az előjelváltást.`],
    [R`A kérdés általában a szélsőérték értékére is vonatkozik.`, R`Helyettesítsd vissza a helyet az eredeti függvénybe.`],
    [R`A derivált zérushelye kívül eshet a feladat értelmes tartományán (pl. negatív hossz).`, R`Írd fel az ÉT-t, és vesd össze vele a zérushelyeket.`],
    [R`$f'(x)$ egy függvény, a meredekség viszont egy szám: $f'(a)$.`, R`Helyettesítsd be $a$-t a deriváltba, mielőtt az érintő egyenletébe írod.`]
  ],
  sumTable: [[R`érintő`, R`$y-f(a)=f'(a)(x-a)$`, R`–`], [R`monotonitás`, R`$f'$ előjele`, R`–`], [R`szélsőérték`, R`$f'=0$ és előjelváltás`, R`értékét is add meg`], [R`konvexitás`, R`$f''$ előjele`, R`–`], [R`szöveges szélsőérték`, R`célfüggvény, ÉT, $f'=0$`, R`zérushely az ÉT-ben`]],
  pMeta: [
    { t: 2, pts: 3, diag: [[R`Nem indokoltam előjelváltással.`, "modszer"]] },
    { t: 3, pts: 3, diag: [[R`$f'(x)$-et írtam meredekségként.`, "hibak"], [R`Nem tudtam deriválni az $\frac1x$-et.`, "peldak"]] },
    { t: 10, pts: 8, diag: [[R`Nem tudtam felírni a henger térfogatát egy változóval.`, "peldak"], [R`Nem ellenőriztem, hogy maximum-e.`, "modszer"], [R`Elszámoltam a gyökös kifejezéseket.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Az $f(x)=x^3-6x^2+9x$ grafikonjának mely pontjaiban vízszintes az érintő? Melyik pont helyi maximum, melyik helyi minimum?`,
      hints: [R`Vízszintes érintő: $f'(x)=0$.`, R`$f'(x)=3(x-1)(x-3)$.`],
      sol: R`$f'(x)=3x^2-12x+9=3(x-1)(x-3)$, zérushelyek 1 és 3. Előjel: $x<1$: $+$; $1<x<3$: $-$; $x>3$: $+$. Helyi maximum: $(1;4)$, helyi minimum: $(3;0)$.`,
      diag: [[R`Nem tudtam, mit jelent a vízszintes érintő.`, "fogalmak"], [R`Nem készítettem előjeltáblázatot.`, "modszer"]] },
    { lvl: 3, t: 10, pts: 7, q: R`Egy 600 m² területű téglalap alakú telket egy fal mellé terveznek; a fal menti oldalra nem kell kerítés, a másik háromra igen. Milyen méretek mellett lesz a legrövidebb a kerítés?`,
      hints: [R`A falra merőleges oldal $y$, a fal menti $x$; $xy=600$, a kerítés $K=x+2y$.`, R`$K(y)=\frac{600}y+2y$, $y>0$.`],
      sol: R`$x=\frac{600}y$, $K(y)=\frac{600}y+2y$, $y>0$. $K'(y)=-\frac{600}{y^2}+2=0$, $y^2=300$, $y=10\sqrt3\approx17{,}32$ m. Előtte $K'<0$, utána $K'>0$: minimum. $x=\frac{600}{10\sqrt3}=20\sqrt3\approx34{,}64$ m. A kerítés hossza $20\sqrt3+20\sqrt3=40\sqrt3\approx69{,}28$ m. (A fal menti oldal kétszer akkora, mint a merőleges.)`,
      diag: [[R`Nem tudtam a célfüggvényt felírni.`, "peldak"], [R`Nem tudtam a $\frac{600}y$ deriváltját.`, "fogalmak"], [R`Nem igazoltam, hogy minimum.`, "modszer"]] }
  ]
},

"integral": {
  learn: {
    aims: [R`megérteni a határozott integrált mint a kétoldali közelítés közös határértékét (terület);`, R`primitív függvényt keresni polinomokhoz, $\sin$-hoz és $\cos$-hoz;`, R`a Newton–Leibniz-tétellel határozott integrált számolni;`, R`görbe alatti és két görbe közötti területet kiszámolni, a tengely alatti részekre figyelve.`],
    exam: R`Emelt szinten rendszeresen előforduló feladatrész: terület kiszámítása integrállal, gyakran egy függvényvizsgálat folytatásaként. A szóbelin a 22. tétel.`
  },
  plain: R`<p>Az integrál egy <strong>terület</strong> kiszámítására szolgál: mekkora a grafikon és az $x$-tengely közti rész? Közelítő módszer: vékony téglalapokra bontjuk, és összeadjuk a területüket. Minél vékonyabbak a téglalapok, annál pontosabb – a határérték a pontos terület.</p><p>A meglepő tény (Newton–Leibniz-tétel): ezt a területet nem kell téglalapokkal kiszámolni. Elég egy olyan $F$ függvényt találni, amelynek a deriváltja az eredeti $f$ (ez a <strong>primitív függvény</strong>), és kiszámolni $F(b)-F(a)$-t. Az integrálás tehát a deriválás „megfordítása”.</p><p>Figyelem: ahol a grafikon a tengely alatt van, ott az integrál negatív – a területhez az abszolútértéke kell.</p>`,
  notation: [[R`$\int_a^bf(x)\,dx$`, R`határozott integrál $a$-tól $b$-ig`], [R`$F$`, R`primitív függvény: $F'=f$`], [R`$C$`, R`tetszőleges konstans (a primitív függvények egymástól ennyiben térnek el)`], [R`$\big[F(x)\big]_a^b$`, R`$F(b)-F(a)$ rövid jelölése`], [R`$s_n$, $S_n$`, R`alsó és felső közelítő összeg`]],
  choose: [
    [R`$\int_a^b$ polinom`, R`tagonként $\frac{x^{n+1}}{n+1}$, majd Newton–Leibniz`, R`–`],
    [R`$\sin$, $\cos$ integrálja`, R`$\int\sin x=-\cos x$, $\int\cos x=\sin x$`, R`radián`],
    [R`terület, a grafikon a tengely fölött`, R`$\int_a^bf$`, R`–`],
    [R`terület, a grafikon a tengely alatt is`, R`zérushelyeknél szétbontás, az alatti részek abszolútértéke`, R`az integrál és a terület itt különbözik`],
    [R`két görbe közti terület`, R`metszéspontok, $\int(\text{felső}-\text{alsó})$`, R`ha a két görbe sorrendje változik, bontsd szét`],
    [R`adott feltételű primitív függvény ($F(1)=5$)`, R`általános primitív $+C$, majd $C$ meghatározása`, R`–`]
  ],
  steps: [
    [R`Vázlat`, R`<p>Rajzold fel a görbét (görbéket), és jelöld a keresett területet.</p>`],
    [R`Határok`, R`<p>Zérushelyek, metszéspontok vagy a megadott intervallum végpontjai.</p>`],
    [R`Előjel ellenőrzése`, R`<p>A tengely felett vagy alatt van a görbe? Két görbénél melyik van felül?</p>`],
    [R`Primitív függvény`, R`<p>Tagonként; ellenőrizd visszaderiválással.</p>`],
    [R`Newton–Leibniz és válasz`, R`<p>$F(b)-F(a)$; területnél a negatív részek abszolútértékét vedd, és összegezd.</p>`]
  ],
  exMeta: [
    { goal: R`Az $x^2$ alatti terület a $[0;2]$-n.`, data: R`$F(x)=\frac{x^3}3$.`, why: R`A grafikon a teljes intervallumon a tengely fölött van, így a terület egyenlő a határozott integrállal.`, check: R`Visszaderiválva $F'(x)=x^2$ ✓; a kétoldali közelítés korlátai közé esik ✓.` },
    { goal: R`A szinuszgörbe alatti terület két intervallumon.`, data: R`$\int\sin x\,dx=-\cos x+C$; $[\pi;2\pi]$-n $\sin x\le0$.`, why: R`Ahol a görbe a tengely alatt van, az integrál negatív; a területhez külön kell számolni.`, check: R`A szimmetria miatt a két „púp” területe egyenlő ✓.` },
    { goal: R`A parabola és az egyenes közti terület.`, data: R`Metszéspontok: $-1$ és $2$; az egyenes van felül.`, why: R`Két görbe közti területnél a felső mínusz alsó függvényt integráljuk a metszéspontok között.`, check: R`$x=0$-ban $0+2>0^2$, tehát valóban az egyenes van felül ✓.` }
  ],
  exAdd: [
    { extra: true, lvl: "kozep", title: "Integrál és terület különbsége",
      q: R`Számítsd ki $\int_{-1}^2x^3\,dx$ értékét, és az $y=x^3$ grafikonja, az $x$-tengely és az $x=-1$, $x=2$ egyenesek által közrezárt terület nagyságát!`,
      goal: R`A határozott integrál értéke és a terület.`,
      data: R`$F(x)=\frac{x^4}4$; $x^3<0$, ha $x<0$, és $x^3>0$, ha $x>0$.`,
      why: R`A görbe a 0-ban átmetszi a tengelyt: az integrál az előjeles területek összege, a terület viszont a részek abszolútértékeinek összege.`,
      steps: [R`Integrál: $\left[\frac{x^4}4\right]_{-1}^2=\frac{16}4-\frac14=\frac{15}4=3{,}75$.`, R`Terület $[-1;0]$-n: $\left|\int_{-1}^0x^3\,dx\right|=\left|0-\frac14\right|=\frac14$.`, R`Terület $[0;2]$-n: $\int_0^2x^3\,dx=4$.`, R`Összes terület: $\frac14+4=\frac{17}4=4{,}25$.`],
      check: R`Az integrál a két rész különbsége: $4-\frac14=\frac{15}4$ ✓.`,
      ans: R`Az integrál $3{,}75$; a terület $4{,}25$ területegység.` }
  ],
  mistakeWhy: [
    [R`A tengely alatti részen a függvényértékek negatívak, ezért az integrál is negatív – a terület viszont pozitív.`, R`Bontsd szét a zérushelyeknél, és az alatti részek abszolútértékét vedd.`],
    [R`$\left(\frac{x^{n+1}}{n+1}\right)'=x^n$; az osztás nélkül $(n+1)x^n$ jönne ki.`, R`Mindig deriváld vissza a primitív függvényt.`],
    [R`$(-\cos x)'=\sin x$, tehát a $\sin x$ primitív függvénye $-\cos x$.`, R`Visszaderiválással ellenőrizd az előjelet.`],
    [R`Ha a felső és alsó függvényt felcseréled, negatív „területet” kapsz.`, R`Egy belső próbaszámmal döntsd el, melyik görbe van felül.`]
  ],
  sumTable: [[R`$\int x^n$`, R`$\frac{x^{n+1}}{n+1}+C$`, R`$n\ne-1$`], [R`$\int\sin$, $\int\cos$`, R`$-\cos$, $\sin$`, R`–`], [R`Newton–Leibniz`, R`$F(b)-F(a)$`, R`$f$ folytonos`], [R`terület`, R`$|$integrál$|$ szakaszonként`, R`zérushelyeknél bonts`], [R`két görbe`, R`$\int(\text{felső}-\text{alsó})$`, R`metszéspontok`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem tudtam a primitív függvényt.`, "fogalmak"]] },
    { t: 4, pts: 4, diag: [[R`Nem a zérushelyeket vettem határnak.`, "modszer"], [R`Elszámoltam a primitív függvény értékét.`, "hibak"]] },
    { t: 5, pts: 5, diag: [[R`Nem tudtam eldönteni, melyik görbe van felül.`, "modszer"], [R`A $\cos$ primitív függvényét rosszul írtam.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Add meg az $f(x)=6x^2-4x$ függvénynek azt a primitív függvényét, amelyre $F(1)=5$!`,
      hints: [R`Általános primitív függvény: $2x^3-2x^2+C$.`, R`Helyettesíts $x=1$-et, és oldd meg $C$-re.`],
      sol: R`$F(x)=2x^3-2x^2+C$. $F(1)=2-2+C=C=5$, tehát $F(x)=2x^3-2x^2+5$. Ellenőrzés: $F'(x)=6x^2-4x$ ✓.`,
      diag: [[R`Elfelejtettem a konstanst.`, "hibak"], [R`Nem tudtam integrálni.`, "fogalmak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Mekkora az $y=x^2$ parabola és az $y=2x$ egyenes által közrezárt síkidom területe?`,
      hints: [R`Metszéspontok: $x^2=2x$.`, R`A metszéspontok között melyik van felül? Próbáld $x=1$-gyel.`],
      sol: R`$x^2=2x\iff x(x-2)=0$, metszéspontok: $x=0$ és $x=2$. $x=1$-nél $2>1$, tehát az egyenes van felül. $T=\int_0^2(2x-x^2)\,dx=\left[x^2-\frac{x^3}3\right]_0^2=4-\frac83=\frac43$ területegység.`,
      diag: [[R`Nem a metszéspontokat vettem határnak.`, "modszer"], [R`Felcseréltem a felső és az alsó függvényt.`, "hibak"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 4. témakör (1. rész): térelemek, ponthalmazok, egybevágóság, hasonlóság */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"terelemek": {
  learn: {
    aims: [R`a szögpárokat (csúcsszög, mellékszög, váltószög, egyállású szög) felismerni és használni;`, R`két egyenes, egyenes és sík, két sík hajlásszögét meghatározni;`, R`pont–sík, egyenes–sík és kitérő egyenesek távolságát értelmezni és kiszámolni;`, R`a merőleges vetítést (szakasz hossza, síkidom területe) alkalmazni.`],
    exam: R`Térgeometriai feladatokban (gúla, kocka, hasáb) gyakran kérdezik egy él vagy lap hajlásszögét; ez a felszín- és térfogatszámítás előkészítő lépése. A szóbelin a 21. tétel része.`
  },
  plain: R`<p>A térben két egyenes nemcsak metsző vagy párhuzamos lehet, hanem <strong>kitérő</strong> is: nincs közös pontjuk, és nem is párhuzamosak (pl. egy kocka egy alsó és egy nem párhuzamos felső éle).</p><p>A hajlásszöget mindig visszavezetjük <strong>két metsző egyenes</strong> szögére. Kitérő egyeneseknél az egyiket eltoljuk, amíg metszi a másikat. Egyenes és sík esetén az egyenest a <strong>merőleges vetületével</strong> hasonlítjuk össze. Két sík szögét a metszésvonalukra merőleges egyenesek szöge adja.</p><p>A távolság mindig a <strong>legrövidebb</strong> összekötő szakasz hossza – ez az, amelyik mindkét alakzatra merőleges.</p>`,
  notation: [[R`$e\parallel f$`, R`párhuzamos`], [R`$e\perp f$`, R`merőleges`], [R`$\angle(e;S)$`, R`egyenes és sík hajlásszöge`], [R`$d(P;S)$`, R`pont és sík távolsága`], [R`$a'=a\cos\alpha$`, R`szakasz vetületének hossza`], [R`$T'=T\cos\alpha$`, R`síkidom vetületének területe`]],
  choose: [
    [R`párhuzamosokat metsző egyenes`, R`csúcs-, mellék-, váltó-, egyállású szögek`, R`–`],
    [R`kitérő egyenesek szöge`, R`párhuzamos eltolás, amíg metszik egymást`, R`hajlásszög $\le90^\circ$`],
    [R`egyenes és sík szöge`, R`az egyenes és a vetülete által bezárt szög, derékszögű háromszögben`, R`–`],
    [R`két sík szöge`, R`a metszésvonalra merőleges egyenesek a két síkban`, R`–`],
    [R`kitérő egyenesek távolsága`, R`közös merőleges, vagy keress olyan síkot, amely az egyiket tartalmazza és a másikkal párhuzamos: a távolság a másik egyenes egy pontjának távolsága ettől a síktól`, R`–`],
    [R`vetület hossza, területe`, R`$a\cos\alpha$, $T\cos\alpha$`, R`$\alpha$ a hajlásszög`]
  ],
  steps: [
    [R`Rajzolj és jelölj`, R`<p>Térbeli ábra, a betűzés pontosan (pl. kocka: $ABCD$ alul, $EFGH$ felül).</p>`],
    [R`Vezesd vissza síkbeli feladatra`, R`<p>Keress egy derékszögű háromszöget, amelyben a keresett szög vagy távolság szerepel (pl. él – vetület – magasság).</p>`],
    [R`Számold ki a szükséges oldalakat`, R`<p>Pitagorasz-tétel: lapátló $a\sqrt2$, testátló $a\sqrt3$.</p>`],
    [R`Szögfüggvény vagy vetítés`, R`<p>$\mathrm{tg}$, $\sin$, $\cos$ a derékszögű háromszögben; vetítésnél $\cos\alpha$.</p>`],
    [R`Ellenőrizd a tartományt`, R`<p>A hajlásszög $0^\circ$ és $90^\circ$ között van; ha tompaszög jön ki, a kiegészítő szöge a válasz.</p>`]
  ],
  exMeta: [
    { goal: R`A többi hét szög nagysága.`, data: R`Csúcsszögek egyenlők, mellékszögek összege $180^\circ$, váltószögek és egyállású szögek egyenlők.`, why: R`Párhuzamos egyenesek esetén a szögpárok tételei az összes szöget meghatározzák egy ismert szögből.`, check: R`$65^\circ+115^\circ=180^\circ$ ✓ (mellékszögek).` },
    { goal: R`A testátló és az alaplap hajlásszöge.`, data: R`A testátló vetülete az alaplapon a lapátló ($a\sqrt2$); a függőleges befogó $a$.`, why: R`Egyenes és sík szöge = az egyenes és a vetülete szöge; ez egy derékszögű háromszögben számolható.`, check: R`$\cos\alpha=\frac{a\sqrt2}{a\sqrt3}=\sqrt{\frac23}\approx0{,}8165$, $\alpha\approx35{,}26^\circ$ ✓.` },
    { goal: R`Az $AB$ és $CH$ kitérő egyenesek szöge és távolsága.`, data: R`$AB\parallel DC$; $CH$ a $CDHG$ lap átlója; $BC\perp AB$ és $BC\perp CDHG$ sík.`, why: R`Kitérő egyeneseknél az egyiket párhuzamosan eltoljuk; a távolságot a közös merőleges adja.`, check: R`A $DCH$ derékszögű, egyenlő szárú háromszögben a $C$-nél lévő szög $45^\circ$ ✓; $BC$ mindkét egyenesre merőleges, hossza 6 ✓.` },
    { goal: R`A szakasz vetületének hossza és a háromszög vetületének területe.`, data: R`$a'=a\cos\alpha$; $T'=T\cos\alpha$.`, why: R`Merőleges vetítéskor a hajlásszög irányában a méretek $\cos\alpha$-szorosukra változnak.`, check: R`$10\cos30^\circ\approx8{,}66<10$ ✓; $20\cos60^\circ=10$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Téglatest testátlója",
      q: R`Egy téglatest élei 3, 4 és 12 cm (az alaplap $3\times4$-es). Milyen hosszú a testátló, és mekkora szöget zár be az alaplappal?`,
      goal: R`A testátló hossza és az alaplappal bezárt hajlásszöge.`,
      data: R`Alaplap átlója (a testátló vetülete): $\sqrt{3^2+4^2}$; magasság: 12 cm.`,
      why: R`A testátló, a vetülete és a függőleges él derékszögű háromszöget alkot.`,
      steps: [R`Az alaplap átlója: $\sqrt{9+16}=5$ cm.`, R`A testátló: $\sqrt{5^2+12^2}=\sqrt{169}=13$ cm.`, R`A hajlásszög: $\mathrm{tg}\,\alpha=\frac{12}5=2{,}4$, így $\alpha\approx67{,}38^\circ$.`],
      check: R`$\sin\alpha=\frac{12}{13}\approx0{,}923$, és $\sin67{,}38^\circ\approx0{,}923$ ✓.`,
      ans: R`13 cm; kb. $67{,}38^\circ$.` }
  ],
  mistakeWhy: [
    [R`Az egyenes és a sík szöge a definíció szerint az egyenes és a vetülete szöge; bármely más síkbeli egyenessel nagyobb szöget kapnál.`, R`Rajzold be a vetületet, és abban a derékszögű háromszögben számolj.`],
    [R`Két tetszőleges pont távolsága általában nagyobb a legrövidebbnél.`, R`Keresd a közös merőlegest (vagy egy párhuzamos síkot).`],
    [R`A hajlásszög definíció szerint a két kiegészítő szög közül a nem tompa.`, R`Ha tompaszög jön ki, vond ki $180^\circ$-ból.`]
  ],
  sumTable: [[R`kitérő egyenesek szöge`, R`eltolás`, R`$\le90^\circ$`], [R`egyenes–sík szög`, R`vetülettel`, R`derékszögű háromszög`], [R`távolság`, R`közös merőleges`, R`legrövidebb szakasz`], [R`vetítés`, R`$\cdot\cos\alpha$`, R`hossz és terület`]],
  pMeta: [
    { t: 3, pts: 2, diag: [[R`Összekevertem a pótszöget és a kiegészítő szöget.`, "fogalmak"]] },
    { t: 5, pts: 4, diag: [[R`Nem a fél átlót vettem vetületnek.`, "peldak"], [R`Rossz szögfüggvényt használtam.`, "modszer"]] },
    { t: 10, pts: 6, diag: [[R`Nem tudtam visszavezetni pont–sík távolságra.`, "modszer"], [R`Nem ismertem fel a párhuzamos síkokat.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 6, pts: 4, q: R`Egy szabályos négyoldalú gúla alapéle 6 cm, oldaléle 5 cm. Mekkora szöget zár be egy oldallap az alaplappal?`,
      hints: [R`Az oldallap magassága: $\sqrt{5^2-3^2}$.`, R`A két sík szögét a metszésvonalra (alapélre) merőleges szakaszok adják: az oldallap magassága és a középpontból az alapél felezőpontjáig húzott 3 cm-es szakasz.`],
      sol: R`Az oldallap magassága $\sqrt{25-9}=4$ cm. A gúla talppontjából az alapél felezőpontjáig 3 cm. A hajlásszögre $\cos\alpha=\frac34$, így $\alpha\approx41{,}41^\circ$. (Ellenőrzés: a gúla magassága $\sqrt{16-9}=\sqrt7$, és $\mathrm{tg}\,\alpha=\frac{\sqrt7}3$ ugyanezt adja.)`,
      diag: [[R`Az oldalél és az alaplap szögét számoltam.`, "fogalmak"], [R`Nem a metszésvonalra merőleges szakaszokat vettem.`, "modszer"]] },
    { lvl: 3, t: 8, pts: 5, q: R`Mekkora szöget zár be egymással egy kocka két testátlója?`,
      hints: [R`Az $AG$ és $CE$ testátlók az $ACGE$ téglalap átlói; a téglalap oldalai $a$ és $a\sqrt2$.`, R`A két átló felezi egymást: a metszéspontjuk és két szomszédos csúcs háromszögének oldalai $\frac{a\sqrt3}2$, $\frac{a\sqrt3}2$, $a$.`],
      sol: R`A koszinusztétel az $\frac{a\sqrt3}2$, $\frac{a\sqrt3}2$, $a$ oldalú háromszögben: $a^2=2\cdot\frac{3a^2}4-2\cdot\frac{3a^2}4\cos\varphi$, azaz $1=\frac32(1-\cos\varphi)$, $\cos\varphi=\frac13$, $\varphi\approx70{,}53^\circ$. (A másik háromszögben $109{,}47^\circ$ jön ki, de a hajlásszög a nem tompa szög.)`,
      diag: [[R`Nem találtam síkmetszetet.`, "modszer"], [R`Tompaszöget adtam meg hajlásszögként.`, "hibak"]] }
  ]
},

"ponthalmazok": {
  learn: {
    aims: [R`a nevezetes ponthalmazokat (kör, gömb, felezőmerőleges, szögfelező, párhuzamos egyenespár, parabola) definíció alapján felismerni;`, R`több feltétel együttes teljesülését metszetként kezelni, és megvizsgálni a megoldások számát;`, R`koordináta-rendszerben egyenlettel, egyenlőtlenséggel megadott ponthalmazt ábrázolni.`],
    exam: R`Szerkesztési és koordinátageometriai feladatok alapja; a parabola definíciója és a „távolságok egyenlősége” egyenlet felírása emelt szinten gyakori.`
  },
  plain: R`<p>Egy ponthalmazt egy <strong>tulajdonság</strong> ad meg: azok a pontok, amelyekre igaz valami. Például „a $P$ ponttól 3 cm-re lévő pontok” egy kört alkotnak.</p><p>Ha több feltétel van, mindegyikhez megrajzoljuk a ponthalmazt, és a <strong>közös részüket</strong> (metszetüket) keressük. Ez lehet üres, egy pont, több pont vagy egy vonal is – ezt mindig meg kell vizsgálni.</p><p>Koordinátákkal a feltételt egyenletként írjuk fel: a távolság képletéből kiindulva.</p>`,
  notation: [[R`$\{P\mid\ldots\}$`, R`azon $P$ pontok halmaza, amelyekre …`], [R`$d(P;Q)$`, R`két pont távolsága: $\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}$`], [R`$d(P;e)$`, R`pont és egyenes távolsága`], [R`$\le$ / $<$`, R`a határ hozzátartozik / nem tartozik hozzá (folytonos / szaggatott vonal)`]],
  choose: [
    [R`adott ponttól adott távolságra`, R`kör (térben gömb)`, R`–`],
    [R`két ponttól egyenlő távolságra`, R`felezőmerőleges (térben felezőmerőleges sík)`, R`–`],
    [R`két metsző egyenestől egyenlő távolságra`, R`a két szögfelező egyenes`, R`–`],
    [R`egyenestől adott távolságra`, R`két párhuzamos egyenes`, R`–`],
    [R`ponttól és egyenestől egyenlő távolságra`, R`parabola`, R`a pont nincs az egyenesen`],
    [R`több feltétel`, R`metszet, a megoldások számának vizsgálata`, R`–`]
  ],
  steps: [
    [R`Bontsd feltételekre`, R`<p>Minden „és”-sel elválasztott feltétel külön ponthalmaz.</p>`],
    [R`Nevezd meg mindegyik ponthalmazt`, R`<p>Kör? Egyenes? Félsík? Parabola?</p>`],
    [R`Rajzold meg, vagy írd fel az egyenletét`, R`<p>Koordinátákkal: a távolságok egyenlőségét négyzetre emelve írd fel.</p>`],
    [R`Keresd a metszetet`, R`<p>Egyenletrendszer vagy rajz; ügyelj a határ hozzátartozására.</p>`],
    [R`Vizsgáld a megoldások számát`, R`<p>0, 1, 2 vagy végtelen sok – mitől függ?</p>`]
  ],
  exMeta: [
    { goal: R`A két feltételnek megfelelő pontok.`, data: R`Felezőmerőleges és egy 5 cm sugarú, $A$ középpontú kör; $AB=6$.`, why: R`A két feltétel két nevezetes ponthalmaz; a keresett pontok a metszetük.`, check: R`$3^2+4^2=5^2$ ✓ – a pontok valóban 5 cm-re vannak $A$-tól.` },
    { goal: R`A ponthalmaz ábrázolása.`, data: R`$x^2+y^2\le4$: körlap ($r=2$); $y\ge x$: az egyenes feletti félsík.`, why: R`Két egyenlőtlenség: két ponthalmaz metszete.`, check: R`A $(0;1)$ pont: $1\le4$ és $1\ge0$ ✓ benne van; területe $\frac{4\pi}2=2\pi$.` },
    { goal: R`A parabola egyenlete.`, data: R`$d(P;F)=\sqrt{x^2+(y-1)^2}$; $d(P;e)=|y+1|$.`, why: R`A definíciót egyenletként írjuk fel, majd négyzetre emeléssel egyszerűsítünk.`, check: R`A $(2;1)$ pont: $F$-től $2$, az egyenestől $2$ ✓, és $\frac14\cdot4=1$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Felezőmerőleges egyenlete",
      q: R`Írd fel azoknak a pontoknak az egyenletét, amelyek az $A(1;2)$ és a $B(5;4)$ ponttól egyenlő távolságra vannak!`,
      goal: R`Az $AB$ szakasz felezőmerőlegesének egyenlete.`,
      data: R`$d(P;A)=d(P;B)$; a távolság képlete.`,
      why: R`A feltétel a felezőmerőleges definíciója; a távolságok egyenlőségéből közvetlenül adódik az egyenlet.`,
      steps: [R`$(x-1)^2+(y-2)^2=(x-5)^2+(y-4)^2$ (a négyzetgyökök egyenlősége helyett a négyzeteké, mert mindkét oldal nemnegatív).`, R`Kibontva: $x^2-2x+1+y^2-4y+4=x^2-10x+25+y^2-8y+16$.`, R`Az $x^2$ és $y^2$ kiesik: $8x+4y=36$, azaz $2x+y=9$.`],
      check: R`A felezőpont $(3;3)$: $6+3=9$ ✓. Normálvektor $(2;1)\parallel\overrightarrow{AB}=(4;2)$ ✓.`,
      ans: R`$2x+y=9$` }
  ],
  mistakeWhy: [
    [R`Egy szög belsejében a száraktól egyenlő távolságra lévő pontok csak egy félegyenesen vannak; két teljes egyenes metszésekor viszont négy szögtartomány, így két szögfelező egyenes van.`, R`Gondold végig, a feladat szögtartományról vagy egyenesekről szól-e.`],
    [R`A metszet a helyzettől függően 0, 1 vagy 2 pont is lehet.`, R`Mindig írd le, hány megoldás van, és miért.`],
    [R`$\le$ esetén a határ is benne van, $<$ esetén nem.`, R`Rajzon: folytonos vagy szaggatott vonal.`]
  ],
  sumTable: [[R`ponttól adott távolság`, R`kör`, R`–`], [R`két ponttól egyenlő`, R`felezőmerőleges`, R`–`], [R`két egyenestől egyenlő`, R`szögfelezők`, R`–`], [R`ponttól és egyenestől egyenlő`, R`parabola`, R`–`], [R`több feltétel`, R`metszet`, R`megoldásszám!`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Csak egy egyenest adtam meg.`, "hibak"]] },
    { t: 5, pts: 4, diag: [[R`Nem bontottam esetekre az abszolútértéket.`, "modszer"]] },
    { t: 6, pts: 5, diag: [[R`A külső szögfelezőkről megfeledkeztem.`, "hibak"], [R`Nem tudtam, mi a beírt kör középpontja.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Ábrázold a $\{(x;y)\mid1\le x^2+y^2\le9\text{ és }x\ge0\}$ ponthalmazt, és számítsd ki a területét!`,
      hints: [R`$x^2+y^2\le9$: 3 sugarú körlap; $x^2+y^2\ge1$: az 1 sugarú körön kívül.`, R`$x\ge0$: a jobb félsík.`],
      sol: R`Félkörgyűrű az $y$-tengelytől jobbra, a határokkal együtt. Területe $\frac{9\pi-\pi}2=4\pi\approx12{,}57$ területegység.`,
      diag: [[R`Nem tudtam, mit jelent a két egyenlőtlenség együtt.`, "fogalmak"], [R`A teljes körgyűrű területét adtam meg.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 5, q: R`Hol vannak a síkban azok a pontok, amelyek az $A(0;0)$ ponttól kétszer olyan messze vannak, mint a $B(3;0)$ ponttól?`,
      hints: [R`Feltétel: $d(P;A)=2\,d(P;B)$; emeld négyzetre.`, R`Teljes négyzetté alakítás után egy kör egyenletét kapod.`],
      sol: R`$x^2+y^2=4\left[(x-3)^2+y^2\right]$, azaz $x^2+y^2=4x^2-24x+36+4y^2$, így $3x^2+3y^2-24x+36=0$, $x^2+y^2-8x+12=0$, $(x-4)^2+y^2=4$. A ponthalmaz a $(4;0)$ középpontú, 2 sugarú kör. Ellenőrzés: $(2;0)$: $2=2\cdot1$ ✓; $(6;0)$: $6=2\cdot3$ ✓.`,
      diag: [[R`Nem tudtam felírni a feltételt egyenletként.`, "modszer"], [R`Elrontottam a teljes négyzetté alakítást.`, "hibak"]] }
  ]
},

"egybevagosag": {
  learn: {
    aims: [R`a tengelyes és középpontos tükrözést, az eltolást és a forgatást ismerni, tulajdonságaikat (távolság- és szögtartás, irányítás) használni;`, R`a háromszögek egybevágóságának alapeseteit pontosan alkalmazni bizonyításban;`, R`transzformációkat koordinátákkal végrehajtani;`, R`szimmetriákat felismerni (tengelyes, középpontos, forgási).`],
    exam: R`Bizonyítási feladatokban (emelt írásbeli és szóbeli, 15. tétel) az egybevágó háromszögek keresése alapvető eszköz; koordinátás transzformációk a koordinátageometriában is előfordulnak.`
  },
  plain: R`<p>Két alakzat <strong>egybevágó</strong>, ha az egyik mozgatással (tükrözéssel, eltolással, forgatással és ezek egymásutánjával) a másikba vihető – vagyis „ugyanakkora és ugyanolyan alakú”.</p><p>A háromszögeknél nem kell mind a hat adatot (3 oldal, 3 szög) összevetni: néhány jól választott adat egyezése már biztosítja az egybevágóságot. Ezek az <strong>alapesetek</strong>.</p><p>Bizonyításnál a módszer: keress két háromszöget, amelyekben a bizonyítandó szakaszok vagy szögek szerepelnek, és mutasd meg, hogy egybevágók.</p>`,
  notation: [[R`$ABC\triangle\cong A'B'C'\triangle$`, R`a két háromszög egybevágó (a csúcsok sorrendje megfelel)`], [R`$T_e$`, R`tükrözés az $e$ tengelyre`], [R`$T_O$`, R`tükrözés az $O$ pontra`], [R`$\vec v$`, R`eltolás vektora`], [R`$R_{O,\alpha}$`, R`$O$ körüli $\alpha$ szögű forgatás (pozitív: az óramutatóval ellentétes)`]],
  choose: [
    [R`három oldal ismert`, R`oldal–oldal–oldal alapeset`, R`–`],
    [R`két oldal és a közbezárt szög`, R`oldal–szög–oldal`, R`közbezárt szög!`],
    [R`egy oldal és a rajta fekvő két szög`, R`szög–oldal–szög`, R`–`],
    [R`két oldal és a nagyobbikkal szemközti szög`, R`oldal–oldal–szög`, R`csak a nagyobbik oldallal szemköztire`],
    [R`koordinátás tükrözés, forgatás`, R`képletek: $T_x$: $(x;-y)$, $T_O$: $(-x;-y)$, $R_{+90^\circ}$: $(-y;x)$`, R`origó körül`]
  ],
  steps: [
    [R`Azonosítsd a két háromszöget`, R`<p>Amelyekben a bizonyítandó egyenlő szakaszok/szögek megfelelő helyen vannak.</p>`],
    [R`Gyűjtsd össze az egyenlő adatokat`, R`<p>Feltevésből, közös oldalból, csúcsszögből, váltószögből – mindegyiknél indoklással.</p>`],
    [R`Nevezd meg az alapesetet`, R`<p>Ellenőrizd, hogy a szög valóban a közbezárt (vagy a nagyobbik oldallal szemközti).</p>`],
    [R`Vond le a következtetést`, R`<p>Egybevágó háromszögekben a megfelelő oldalak és szögek egyenlők.</p>`]
  ],
  exMeta: [
    { goal: R`A $P$ pont képe három transzformációnál.`, data: R`$T_x$: $(x;y)\mapsto(x;-y)$; $T_O$: $(x;y)\mapsto(-x;-y)$; $R_{+90^\circ}$: $(x;y)\mapsto(-y;x)$.`, why: R`Koordinátákkal a transzformációk egyszerű képletekkel adhatók meg.`, check: R`Mindhárom kép távolsága az origótól $\sqrt{13}$, mint $P$-é ✓ (távolságtartás).` },
    { goal: R`A paralelogramma szemközti oldalainak egyenlősége.`, data: R`$AB\parallel CD$, $AD\parallel BC$, $AC$ közös oldal.`, why: R`Az átló két háromszögre bontja a paralelogrammát, amelyek egy oldalban és a rajta fekvő két szögben (váltószögek) megegyeznek.`, check: R`A következmény a szemközti szögek egyenlőségét is adja ✓.` },
    { goal: R`Két tengelyes tükrözés egymásutánja.`, data: R`A tengelyek $O$-ban metszik egymást, szögük $\alpha$.`, why: R`Minden pont $O$-tól való távolsága megmarad, és a két tükrözés szögelfordulásai összeadódnak.`, check: R`$\alpha=90^\circ$ esetén $180^\circ$-os forgatás, vagyis középpontos tükrözés – ez valóban ismert ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Középpontos tükrözés koordinátákkal",
      q: R`Az $A(1;1)$, $B(4;1)$, $C(2;3)$ háromszöget tükrözd a $K(3;0)$ pontra! Add meg a képháromszög csúcsait, és ellenőrizd, hogy $AB=A'B'$!`,
      goal: R`A képpontok koordinátái és a távolságtartás ellenőrzése.`,
      data: R`$K$ a $PP'$ szakasz felezőpontja, tehát $P'=2K-P$.`,
      why: R`A felezőpont képletéből közvetlenül kifejezhető a képpont.`,
      steps: [R`$A'=(2\cdot3-1;\ 2\cdot0-1)=(5;-1)$.`, R`$B'=(6-4;\ 0-1)=(2;-1)$, $C'=(6-2;\ 0-3)=(4;-3)$.`, R`$AB=|4-1|=3$; $A'B'=|2-5|=3$ ✓.`],
      check: R`$A$ és $A'$ felezőpontja $(3;0)=K$ ✓. $\overrightarrow{AB}=(3;0)$, $\overrightarrow{A'B'}=(-3;0)$: ellentétes vektorok, ahogy középpontos tükrözésnél várható ✓.`,
      ans: R`$A'(5;-1)$, $B'(2;-1)$, $C'(4;-3)$.` }
  ],
  mistakeWhy: [
    [R`Ha a szög nem a közbezárt, két különböző háromszög is lehet ugyanazokkal az adatokkal (a kétértelmű eset).`, R`Csak a közbezárt szöget, vagy a nagyobbik oldallal szemközti szöget fogadd el.`],
    [R`A síkban a középpontos tükrözés minden pontot $O$ körül $180^\circ$-kal forgat el – ez ugyanaz a leképezés.`, R`Használd bátran bármelyik leírást, amelyik kényelmesebb.`],
    [R`$+90^\circ$ (pozitív irány) az óramutató járásával ellentétes; képlete $(x;y)\mapsto(-y;x)$.`, R`Ellenőrizd egy egyszerű ponttal: $(1;0)\mapsto(0;1)$.`]
  ],
  sumTable: [[R`oldal–oldal–oldal`, R`3 oldal`, R`–`], [R`oldal–szög–oldal`, R`közbezárt szög`, R`–`], [R`szög–oldal–szög`, R`egy oldal, két rajta fekvő szög`, R`–`], [R`oldal–oldal–szög`, R`nagyobbik oldallal szemközti szög`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Az átlókat nem vettem szimmetriatengelynek.`, "fogalmak"]] },
    { t: 3, pts: 3, diag: [[R`Az $y=x$ tükrözésnél nem cseréltem a koordinátákat.`, "modszer"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam két háromszöget találni.`, "modszer"], [R`Nem neveztem meg az alapesetet.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Melyik egybevágósági transzformáció viszi az $A(1;0)$, $B(3;0)$, $C(1;2)$ háromszöget az $A'(0;1)$, $B'(0;3)$, $C'(-2;1)$ háromszögbe?`,
      hints: [R`Próbáld ki a $+90^\circ$-os forgatás képletét: $(x;y)\mapsto(-y;x)$.`, R`Ellenőrizd mindhárom csúcsra.`],
      sol: R`Az origó körüli $+90^\circ$-os forgatás: $(1;0)\mapsto(0;1)$, $(3;0)\mapsto(0;3)$, $(1;2)\mapsto(-2;1)$ ✓. (Az $y=x$-re tükrözés nem jó: $C$ képe $(2;1)$ lenne.)`,
      diag: [[R`Nem ismertem a forgatás képletét.`, "fogalmak"], [R`Csak egy csúcsra ellenőriztem.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Az $ABC$ háromszög $AB$ és $AC$ oldalára kifelé az $ABP$ és $ACQ$ szabályos háromszögeket rajzoljuk. Bizonyítsd, hogy $PC=BQ$!`,
      hints: [R`Vizsgáld az $APC$ és $ABQ$ háromszöget.`, R`$AP=AB$, $AC=AQ$; mekkora a $PAC$ és a $BAQ$ szög?`],
      sol: R`Az $APC$ és az $ABQ$ háromszögben: $AP=AB$ (az $ABP$ szabályos), $AC=AQ$ (az $ACQ$ szabályos), és a közbezárt szögek egyenlők: $PAC\angle=60^\circ+\alpha=BAQ\angle$. Oldal–szög–oldal alapján a két háromszög egybevágó, így megfelelő oldalaik is egyenlők: $PC=BQ$. (Másképpen: az $A$ körüli $60^\circ$-os forgatás $P$-t $B$-be, $C$-t $Q$-ba viszi.)`,
      diag: [[R`Nem találtam a megfelelő háromszögpárt.`, "modszer"], [R`Nem indokoltam a szögek egyenlőségét.`, "hibak"]] }
  ]
},

"hasonlosag": {
  learn: {
    aims: [R`a hasonlóság arányát meghatározni, és a háromszögek hasonlóságának alapeseteit alkalmazni;`, R`a hasonló alakzatok kerületének, területének és térfogatának arányát ($\lambda$, $\lambda^2$, $\lambda^3$) használni;`, R`a párhuzamos szelők tételét és a szögfelező tételt alkalmazni;`, R`hasonlósággal bizonyítani (pl. középvonal, magasság- és befogótétel).`],
    exam: R`Szinte minden geometriai feladatban előkerül (árnyék, térkép, csonkagúla, csonkakúp, poharak). A szóbelin a 15. tétel.`
  },
  plain: R`<p>Két alakzat <strong>hasonló</strong>, ha az egyik a másik nagyítása vagy kicsinyítése (esetleg mozgatással kombinálva). A szögek megmaradnak, a távolságok ugyanannyiszorosukra változnak: ez a $\lambda$ arány.</p><p>A legfontosabb következmény: ha a hosszak $\lambda$-szorosukra változnak, a területek $\lambda^2$-szeresükre, a térfogatok $\lambda^3$-szorosukra. Egy kétszer akkora kocka felülete négyszeres, térfogata nyolcszoros.</p><p>Háromszögeknél elég két szög egyezése a hasonlósághoz – ezért párhuzamos egyenesek és közös szögek esetén gyakran találunk hasonló háromszögeket.</p>`,
  notation: [[R`$\lambda$`, R`a hasonlóság aránya (képhossz : eredeti hossz)`], [R`$ABC\triangle\sim A'B'C'\triangle$`, R`a két háromszög hasonló`], [R`$\frac{T'}T=\lambda^2$`, R`területarány`], [R`$\frac{V'}V=\lambda^3$`, R`térfogatarány`]],
  choose: [
    [R`két szög egyezik (pl. párhuzamos egyenesek)`, R`szög–szög hasonlóság`, R`–`],
    [R`oldalak aránya egyezik`, R`oldalarányok összevetése`, R`megfelelő oldalak!`],
    [R`terület vagy térfogat aránya`, R`$\lambda^2$, $\lambda^3$`, R`hasonló alakzatok`],
    [R`szögfelező osztja a szemközti oldalt`, R`szögfelező tétel: az arány a két szomszédos oldal aránya`, R`belső szögfelező`],
    [R`szög szárait párhuzamosok metszik`, R`párhuzamos szelők tétele`, R`a csúcstól mért szakaszok`]
  ],
  steps: [
    [R`Keresd meg a hasonló alakzatokat`, R`<p>Háromszögeknél két egyenlő szög elég (közös szög, csúcsszög, váltószög, egyállású szög).</p>`],
    [R`Párosítsd a megfelelő oldalakat`, R`<p>Az egyenlő szögekkel szemközti oldalak felelnek meg egymásnak.</p>`],
    [R`Határozd meg $\lambda$-t`, R`<p>Két megfelelő ismert hossz hányadosa.</p>`],
    [R`Számolj a megfelelő hatvánnyal`, R`<p>Hossz: $\lambda$; terület: $\lambda^2$; térfogat: $\lambda^3$.</p>`]
  ],
  exMeta: [
    { goal: R`A fa magassága.`, data: R`Ember: 1,8 m magas, 2,4 m árnyék; fa: 16 m árnyék.`, why: R`A napsugarak párhuzamosak, így a két derékszögű háromszög szögei egyenlők: hasonlók.`, check: R`$\frac{1{,}8}{2{,}4}=0{,}75=\frac{12}{16}$ ✓.` },
    { goal: R`A folyadék térfogata 6 cm magasságnál.`, data: R`Teli pohár: 12 cm, 360 ml; a folyadék kisebb, hasonló kúpot alkot.`, why: R`A folyadék kúpja hasonló a pohár kúpjához, $\lambda=\frac6{12}$; térfogatnál $\lambda^3$ kell.`, check: R`$360\cdot\frac18=45$ ml ✓ – feleakkora magasság csak a térfogat nyolcada.` },
    { goal: R`A $c$ oldal két része.`, data: R`Szögfelező tétel: a részek aránya $b:a=9:6$; összegük $c=10$.`, why: R`A belső szögfelező a szemközti oldalt a szomszédos oldalak arányában osztja.`, check: R`$6:4=9:6=1{,}5$ ✓, és $6+4=10$ ✓.` },
    { goal: R`A szárak meghosszabbítása.`, data: R`Alapok: 10 és 4; a meghosszabbított szárak és az alapok két hasonló háromszöget adnak.`, why: R`A párhuzamos alapok miatt a kis és nagy háromszög hasonló, $\lambda=\frac4{10}$.`, check: R`$\frac4{4+6}=0{,}4$ ✓; $\frac{10/3}{10/3+5}=\frac{10}{25}=0{,}4$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Levágott háromszög területe",
      q: R`Egy háromszög területe $54\ \text{cm}^2$. Az egyik oldalával párhuzamos egyenes a másik két oldalt a szemközti csúcstól számítva $1:2$ arányban osztja. Mekkora a levágott kis háromszög és a megmaradó trapéz területe?`,
      goal: R`A két rész területe.`,
      data: R`$1:2$ arány: a kis háromszög oldala a teljes oldal $\frac13$-a, tehát $\lambda=\frac13$.`,
      why: R`A párhuzamos egyenes a csúcsnál lévő szöget közösen hagyja, így a levágott háromszög hasonló az eredetihez; területnél $\lambda^2$.`,
      steps: [R`$\lambda=\frac1{1+2}=\frac13$ (vigyázat: nem $\frac12$, mert az arány a két darabra vonatkozik).`, R`A kis háromszög területe: $54\cdot\left(\frac13\right)^2=54\cdot\frac19=6\ \text{cm}^2$.`, R`A trapéz területe: $54-6=48\ \text{cm}^2$.`],
      check: R`$6:54=1:9=\lambda^2$ ✓.`,
      ans: R`$6\ \text{cm}^2$ és $48\ \text{cm}^2$.` }
  ],
  mistakeWhy: [
    [R`A terület két irányban is nyúlik, ezért $\lambda\cdot\lambda=\lambda^2$-szeresére változik.`, R`Mindig kérdezd meg: hossz, terület vagy térfogat?`],
    [R`A tétel a csúcstól mért teljes szakaszokra mondja ki az arányt; a szár középső darabjai más arányt adnak.`, R`Írd fel a csúcstól mért hosszakkal.`],
    [R`A szögfelező tétel szerint a részek aránya a <em>szomszédos</em> oldalak aránya.`, R`A nagyobb oldal melletti rész a nagyobb – ellenőrizd ezzel.`]
  ],
  sumTable: [[R`hossz`, R`$\lambda$`, R`–`], [R`terület`, R`$\lambda^2$`, R`–`], [R`térfogat`, R`$\lambda^3$`, R`–`], [R`szögfelező`, R`$\frac{x}{y}=\frac{b}{a}$`, R`szomszédos oldalak`], [R`háromszögek`, R`két szög egyezése`, R`–`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`A területnél nem a méretarány négyzetével szoroztam.`, "hibak"], [R`Elrontottam a mértékegység-átváltást.`, "peldak"]] },
    { t: 5, pts: 4, diag: [[R`$\lambda=\frac12$-del számoltam.`, "hibak"], [R`Nem tudtam, melyik arányt kérdezik.`, "fogalmak"]] },
    { t: 6, pts: 5, diag: [[R`Nem ismertem fel a középpontos hasonlóságot.`, "modszer"], [R`Nem indokoltam a párhuzamosságot.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Két hasonló test felszínének aránya $4:9$. A kisebbik térfogata $160\ \text{cm}^3$. Mekkora a nagyobbik térfogata?`,
      hints: [R`$\lambda^2=\frac94$, tehát $\lambda=\frac32$.`, R`Térfogatnál $\lambda^3$.`],
      sol: R`$\lambda^2=\frac94\Rightarrow\lambda=\frac32$. $V=160\cdot\left(\frac32\right)^3=160\cdot\frac{27}8=540\ \text{cm}^3$.`,
      diag: [[R`A felszínarányt használtam a térfogathoz.`, "hibak"], [R`Nem vontam gyököt az arányból.`, "modszer"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Az $ABCD$ trapézban $AB\parallel CD$, $AB=12$ cm, $CD=4$ cm. Az átlók metszéspontja $M$. Milyen arányban osztja $M$ az átlókat? Hány százaléka az $ABM$ háromszög területe a trapéz területének?`,
      hints: [R`$ABM\triangle\sim CDM\triangle$ (váltószögek, csúcsszögek), $\lambda=3$.`, R`Az $ABM$ és a $BCM$ háromszögnek közös a $B$-ből húzott magassága, alapjaik aránya $AM:MC$.`],
      sol: R`$ABM\triangle\sim CDM\triangle$, arány $\frac{12}4=3$, így $AM:MC=BM:MD=3:1$. Legyen $T_{CDM}=t$. Ekkor $T_{ABM}=9t$. A $BCM$ és $ABM$ háromszög $B$-ből húzott magassága közös, alapjaik $MC:AM=1:3$, így $T_{BCM}=3t$; hasonlóan $T_{ADM}=3t$. A trapéz területe $16t$, az $ABM$ aránya $\frac9{16}=56{,}25\%$.`,
      diag: [[R`Nem ismertem fel a hasonló háromszögeket.`, "modszer"], [R`A területarányt $\lambda$-val számoltam.`, "hibak"], [R`Nem tudtam a két oldalsó háromszög területét.`, "peldak"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 4. témakör (2. rész): háromszögek, négyszögek és sokszögek, a kör */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"haromszogek": {
  learn: {
    aims: [R`a háromszög-egyenlőtlenséget és az oldalak–szögek kapcsolatát alkalmazni;`, R`a nevezetes vonalakat és pontokat (magasságpont, súlypont, beírt és körülírt kör középpontja) ismerni;`, R`a Pitagorasz-tételt, a magasságtételt és a befogótételt használni, megfordításukkal együtt;`, R`ezeket a tételeket bizonyítani.`],
    exam: R`Minden geometriai feladat építőköve. A szóbelin a 13. tétel (háromszögek nevezetes vonalai), a Pitagorasz-tétel (12. tétel) bizonyítása gyakran kerül elő.`
  },
  plain: R`<p>Nem bármely három szakaszból lehet háromszöget építeni: a két rövidebb együtt hosszabb kell legyen a leghosszabbnál – különben „nem érnek össze”.</p><p>A háromszög nevezetes vonalai egy-egy pontban metszik egymást: a <strong>súlyvonalak</strong> a súlypontban (ez harmadolja őket), a <strong>szögfelezők</strong> a beírt kör középpontjában, az <strong>oldalfelező merőlegesek</strong> a körülírt kör középpontjában, a <strong>magasságvonalak</strong> a magasságpontban.</p><p>Derékszögű háromszögben a Pitagorasz-tétel mellett a magasságtétel és a befogótétel is segít – ezek a magasság által létrehozott hasonló háromszögekből adódnak.</p>`,
  notation: [[R`$a,b,c$`, R`oldalak; $c$ derékszögűnél az átfogó`], [R`$m$, $m_c$`, R`magasság (a $c$ oldalhoz)`], [R`$p,q$`, R`a befogók vetületei az átfogón ($p+q=c$)`], [R`$S$`, R`súlypont`], [R`$r$, $R$`, R`beírt, körülírt kör sugara`], [R`$m^2=pq$, $a^2=cp$`, R`magasságtétel, befogótétel`]],
  choose: [
    [R`„létezik-e háromszög?”`, R`a két kisebb oldal összege nagyobb-e a legnagyobbnál`, R`–`],
    [R`„hegyes-, derék- vagy tompaszögű?”`, R`$a^2+b^2$ és $c^2$ összevetése ($c$ a legnagyobb)`, R`Pitagorasz megfordítása`],
    [R`derékszögű, két oldal ismert`, R`Pitagorasz-tétel`, R`csak derékszögűnél`],
    [R`derékszögű, az átfogó részei / magassága`, R`magasság- és befogótétel`, R`saját vetület!`],
    [R`súlyvonal részei`, R`a súlypont $2:1$ arányban osztja (a csúcs felől)`, R`–`],
    [R`beírt kör sugara derékszögűnél`, R`$r=\frac{a+b-c}2$ vagy $r=\frac Ts$`, R`–`]
  ],
  steps: [
    [R`Rajzolj, és jelöld az adatokat`, R`<p>Derékszögnél jelöld az átfogót és a vetületeket.</p>`],
    [R`Válaszd ki a megfelelő tételt`, R`<p>Ismert két befogó: Pitagorasz. Ismert vetület: befogó- vagy magasságtétel.</p>`],
    [R`Számolj pontos értékkel`, R`<p>Gyökös alakot tarts meg a végéig.</p>`],
    [R`Ellenőrizz egy másik összefüggéssel`, R`<p>Például a terület kétféle felírása: $\frac{ab}2=\frac{cm}2$.</p>`]
  ],
  exMeta: [
    { goal: R`A háromszögek létezése és a legnagyobb szög jellege.`, data: R`3, 5, 9; illetve 5, 7, 11.`, why: R`A háromszög-egyenlőtlenség dönt a létezésről, a Pitagorasz-tétel megfordítása a szög jellegéről.`, check: R`$3+5=8<9$ – nem létezik ✓; $25+49=74<121$ – tompaszögű ✓.` },
    { goal: R`Az átfogó, a magasság, a vetületek és a két körsugár.`, data: R`$a=6$, $b=8$; Pitagorasz, befogótétel, magasságtétel, Thalész-tétel.`, why: R`Derékszögű háromszögben ezek a tételek minden adatot megadnak a két befogóból.`, check: R`$p+q=3{,}6+6{,}4=10$ ✓; $\frac{6\cdot8}2=24=\frac{10\cdot4{,}8}2$ ✓; $r\cdot s=2\cdot12=24$ ✓.` },
    { goal: R`A súlypont távolsága a csúcstól és az oldalfelező ponttól.`, data: R`Súlyvonal: 12 cm; arány $2:1$.`, why: R`A súlypont harmadolja a súlyvonalat.`, check: R`$8+4=12$ ✓, $8:4=2:1$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Szabályos háromszög adatai",
      q: R`Egy szabályos háromszög oldala 6 cm. Mekkora a magassága, a területe, a beírt és a körülírt kör sugara?`,
      goal: R`$m$, $T$, $r$, $R$.`,
      data: R`Szabályos háromszögben a magasság egyben súlyvonal és szögfelező is; a beírt és körülírt kör középpontja a súlypont.`,
      why: R`A magasság egy derékszögű háromszöget vág le (átfogó 6, befogó 3); a súlypont harmadoló tulajdonsága adja a sugarakat.`,
      steps: [R`$m=\sqrt{6^2-3^2}=\sqrt{27}=3\sqrt3\approx5{,}20$ cm.`, R`$T=\frac{6\cdot3\sqrt3}2=9\sqrt3\approx15{,}59\ \text{cm}^2$.`, R`A súlypont a magasságot $2:1$ arányban osztja: $R=\frac23m=2\sqrt3\approx3{,}46$ cm, $r=\frac13m=\sqrt3\approx1{,}73$ cm.`],
      check: R`$T=r\cdot s=\sqrt3\cdot9=9\sqrt3$ ✓.`,
      ans: R`$m=3\sqrt3$ cm, $T=9\sqrt3\ \text{cm}^2$, $r=\sqrt3$ cm, $R=2\sqrt3$ cm.` }
  ],
  mistakeWhy: [
    [R`Ha a legnagyobb oldal kisebb a másik kettő összegénél, a többi egyenlőtlenség automatikusan teljesül.`, R`Csak a két kisebb oldal összegét vesd össze a legnagyobbal.`],
    [R`A súlypont a csúcshoz van távolabb: a súlyvonal $\frac23$-a a csúcs felőli rész.`, R`Jegyezd meg: „csúcstól kétszer annyi”.`],
    [R`A Pitagorasz-tétel csak derékszögű háromszögre igaz; általános esetben a koszinusztétel kell.`, R`Először győződj meg a derékszögről.`],
    [R`A befogótételben minden befogó a <em>saját</em> (hozzá csatlakozó) vetületével szerepel: $a^2=cp$.`, R`Rajzon jelöld, melyik vetület melyik befogóhoz tartozik.`]
  ],
  sumTable: [[R`létezés`, R`két kisebb összege > legnagyobb`, R`–`], [R`szög jellege`, R`$a^2+b^2$ és $c^2$ összevetése`, R`–`], [R`derékszögű`, R`Pitagorasz, $m^2=pq$, $a^2=cp$`, R`–`], [R`súlypont`, R`$2:1$`, R`csúcs felől`]],
  pMeta: [
    { t: 3, pts: 2, diag: [[R`Nem az alap felével számoltam.`, "hibak"]] },
    { t: 5, pts: 4, diag: [[R`Nem ismertem a magasság- és befogótételt.`, "fogalmak"], [R`Rossz vetületet párosítottam.`, "hibak"]] },
    { t: 10, pts: 7, diag: [[R`Nem tudtam elkezdeni a bizonyítást.`, "modszer"], [R`Nem indokoltam a hasonlóságot.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Egy derékszögű háromszög átfogója 25 cm, az egyik befogó vetülete az átfogón 9 cm. Számítsd ki a befogókat, az átfogóhoz tartozó magasságot és a területet!`,
      hints: [R`A másik vetület $25-9=16$ cm.`, R`$a^2=25\cdot9$, $b^2=25\cdot16$, $m^2=9\cdot16$.`],
      sol: R`$a=\sqrt{225}=15$ cm, $b=\sqrt{400}=20$ cm, $m=\sqrt{144}=12$ cm, $T=\frac{15\cdot20}2=150\ \text{cm}^2$. Ellenőrzés: $\frac{25\cdot12}2=150$ ✓; $15^2+20^2=625=25^2$ ✓.`,
      diag: [[R`Nem tudtam a befogótételt.`, "fogalmak"], [R`A befogót a másik vetülettel párosítottam.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Bizonyítsd, hogy egy derékszögű háromszögben a körülírt kör sugara $R=\frac c2$, a beírt kör sugara pedig $r=\frac{a+b-c}2$!`,
      hints: [R`$R$: Thalész-tétel.`, R`$r$: egy külső pontból húzott két érintőszakasz egyenlő; a derékszögű csúcsnál az érintőszakaszok hossza éppen $r$.`],
      sol: R`A derékszögű csúcs a Thalész-tétel megfordítása szerint az átfogó fölé írt körön van, így a körülírt kör középpontja az átfogó felezőpontja, $R=\frac c2$. A beírt kör a derékszögű csúcsnál a befogókat a csúcstól $r$ távolságra érinti (a középpont, a két érintési pont és a csúcs négyzetet alkot). Így az $A$ csúcsból húzott érintőszakaszok hossza $b-r$, a $B$-ből húzottaké $a-r$. Az átfogót ezek együtt adják: $c=(a-r)+(b-r)$, ahonnan $r=\frac{a+b-c}2$.`,
      diag: [[R`Nem ismertem az érintőszakaszok tulajdonságát.`, "fogalmak"], [R`Nem ismertem fel a négyzetet a derékszögű csúcsnál.`, "peldak"]] }
  ]
},

"negyszog-sokszog": {
  learn: {
    aims: [R`a négyszögfajtákat (trapéz, paralelogramma, rombusz, deltoid, téglalap, négyzet) és tulajdonságaikat ismerni;`, R`a sokszögek belső szögösszegét, átlóinak számát és a szabályos sokszögek szögeit kiszámolni;`, R`a húrnégyszög és az érintőnégyszög tételét (és megfordítását) alkalmazni.`],
    exam: R`Sokszögekkel kapcsolatos számolások (átlók száma, szögösszeg) gyakran az I. részben, a húr- és érintőnégyszögek bizonyítási, számítási feladatokban fordulnak elő. Szóbeli: 16. és 17. tétel.`
  },
  plain: R`<p>Egy $n$ oldalú konvex sokszög egy csúcsából húzott átlók $n-2$ háromszögre bontják, ezért a belső szögeinek összege $(n-2)\cdot180^\circ$. Egy csúcsból $n-3$ átló indul; $n$ csúcsból $n(n-3)$, de így minden átlót kétszer számoltunk – ezért osztunk 2-vel.</p><p>Egy négyszög <strong>húrnégyszög</strong>, ha köré kör írható; ez pontosan akkor igaz, ha a szemközti szögek összege $180^\circ$. <strong>Érintőnégyszög</strong>, ha kör írható bele; ez konvex négyszögnél pontosan akkor igaz, ha a szemközti oldalak összege egyenlő.</p>`,
  notation: [[R`$(n-2)\cdot180^\circ$`, R`belső szögek összege`], [R`$\frac{n(n-3)}2$`, R`átlók száma`], [R`$\frac{360^\circ}n$`, R`szabályos sokszög külső szöge`], [R`$\alpha+\gamma=\beta+\delta=180^\circ$`, R`húrnégyszög feltétele`], [R`$a+c=b+d$`, R`érintőnégyszög feltétele`]],
  choose: [
    [R`szabályos sokszög, adott belső szög`, R`külső szög: $180^\circ-\text{belső}$, $n=\frac{360^\circ}{\text{külső}}$`, R`–`],
    [R`átlók száma ismert`, R`$\frac{n(n-3)}2=d$ másodfokú egyenlet`, R`$n$ pozitív egész`],
    [R`trapéz magassága`, R`a szárból és az alapok különbségéből derékszögű háromszög`, R`–`],
    [R`köré írható-e kör?`, R`szemközti szögek összege`, R`–`],
    [R`beírható-e kör?`, R`szemközti oldalak összege`, R`konvex négyszög`]
  ],
  steps: [
    [R`Azonosítsd a sokszög fajtáját`, R`<p>Milyen tulajdonságok adottak (párhuzamos oldalak, egyenlő oldalak, szimmetria)?</p>`],
    [R`Írd fel a megfelelő képletet`, R`<p>Szögösszeg, átlószám, húr- vagy érintőnégyszög feltétele.</p>`],
    [R`Bonts háromszögekre`, R`<p>Trapéznál a magasságok, rombusznál az átlók derékszögű háromszögeket adnak.</p>`],
    [R`Ellenőrizd az értelmességet`, R`<p>$n$ egész és legalább 3; a szögek pozitívak.</p>`]
  ],
  exMeta: [
    { goal: R`Az oldalszám és az átlók száma.`, data: R`Belső szög $140^\circ$, külső szög $40^\circ$.`, why: R`A külső szögek összege mindig $360^\circ$, így egy külső szögből közvetlenül adódik $n$.`, check: R`$\frac{7\cdot180^\circ}9=140^\circ$ ✓; $\frac{9\cdot6}2=27$ ✓.` },
    { goal: R`A húrtrapéz magassága és területe.`, data: R`Alapok 14 és 6, szár 5; a szár vetülete $\frac{14-6}2=4$.`, why: R`A magasság a szárral és a vetülettel derékszögű háromszöget alkot.`, check: R`$3^2+4^2=5^2$ ✓; $\frac{14+6}2\cdot3=30$ ✓.` },
    { goal: R`Húrnégyszög-e, illetve érintőnégyszög-e.`, data: R`Szögek sorban 70°, 95°, 110°, 85°; oldalak sorban 5, 7, 9, 7.`, why: R`A húr- és érintőnégyszögek tételének megfordítása dönt.`, check: R`$70^\circ+110^\circ=180^\circ=95^\circ+85^\circ$ ✓; $5+9=14=7+7$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Rombusz átlói",
      q: R`Egy rombusz oldala 10 cm, egyik szöge $60^\circ$. Mekkorák az átlói és a területe?`,
      goal: R`A két átló hossza és a terület.`,
      data: R`A rombusz átlói merőlegesen felezik egymást, és felezik a szögeket.`,
      why: R`A $60^\circ$-os szög miatt a rövidebb átló két szabályos háromszögre bontja a rombuszt; a hosszabb átló a szabályos háromszög magasságának kétszerese.`,
      steps: [R`A rövidebb átló a $60^\circ$-os szög szárait köti össze: a háromszög két oldala 10, a közbezárt szög $60^\circ$, így szabályos – az átló 10 cm.`, R`A hosszabb átló a két szabályos háromszög magasságának összege: $2\cdot\frac{10\sqrt3}2=10\sqrt3\approx17{,}32$ cm.`, R`$T=\frac{e\cdot f}2=\frac{10\cdot10\sqrt3}2=50\sqrt3\approx86{,}60\ \text{cm}^2$.`],
      check: R`$T=a^2\sin60^\circ=100\cdot\frac{\sqrt3}2=50\sqrt3$ ✓; $5^2+(5\sqrt3)^2=100=10^2$ ✓.`,
      ans: R`$10$ cm és $10\sqrt3$ cm; $50\sqrt3\approx86{,}6\ \text{cm}^2$.` }
  ],
  mistakeWhy: [
    [R`$n(n-3)$-ban minden átlót mindkét végpontjánál számoltunk.`, R`Ellenőrizd négyszögön: $\frac{4\cdot1}2=2$ átló ✓.`],
    [R`Egy téglalapnál a szomszédos szögek összege is $180^\circ$, de egy általános húrnégyszögnél csak a szemköztieké.`, R`Szemközti szögeket vess össze: $\alpha+\gamma$ és $\beta+\delta$.`],
    [R`Az érintőnégyszög tétele a szemközti oldalakra vonatkozik (az érintőszakaszok miatt).`, R`Írd fel: $a+c=b+d$, ahol $a,b,c,d$ sorban következnek.`]
  ],
  sumTable: [[R`szögösszeg`, R`$(n-2)\cdot180^\circ$`, R`–`], [R`átlók`, R`$\frac{n(n-3)}2$`, R`–`], [R`külső szög (szabályos)`, R`$\frac{360^\circ}n$`, R`–`], [R`húrnégyszög`, R`szemközti szögek összege $180^\circ$`, R`–`], [R`érintőnégyszög`, R`szemközti oldalak összege egyenlő`, R`konvex`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Elfelejtettem 2-vel osztani.`, "hibak"]] },
    { t: 4, pts: 3, diag: [[R`Nem tudtam felírni az egyenletet.`, "modszer"], [R`A negatív gyököt is elfogadtam.`, "hibak"]] },
    { t: 6, pts: 4, diag: [[R`Nem vizsgáltam, hogy a két szög szemközti vagy szomszédos.`, "modszer"], [R`Nem ismertem a húrnégyszög tételét.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Egy szabályos sokszög belső szögeinek összege $1980^\circ$. Hány oldalú, és mekkora egy külső szöge?`,
      hints: [R`$(n-2)\cdot180^\circ=1980^\circ$.`, R`Külső szög: $\frac{360^\circ}n$.`],
      sol: R`$n-2=11$, $n=13$. Egy külső szög $\frac{360^\circ}{13}\approx27{,}69^\circ$ (belső szög $\approx152{,}31^\circ$).`,
      diag: [[R`Rossz képletet használtam a szögösszegre.`, "fogalmak"], [R`Összekevertem a belső és külső szöget.`, "hibak"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Egy húrtrapéz egyben érintőnégyszög is; alapjai 8 és 2 cm. Mekkora a szára, a magassága és a beírt kör sugara?`,
      hints: [R`Érintőnégyszög: a két szár összege $8+2=10$, a szárak egyenlők.`, R`A beírt kör átmérője a magasság.`],
      sol: R`Szár: $\frac{10}2=5$ cm. A szár vetülete $\frac{8-2}2=3$, így a magasság $\sqrt{25-9}=4$ cm. A beírt kör mindkét alapot érinti, ezért átmérője a magasság: $r=2$ cm. Ellenőrzés: $T=\frac{8+2}2\cdot4=20$, és $T=r\cdot s=2\cdot10=20$ ✓.`,
      diag: [[R`Nem tudtam használni az érintőnégyszög feltételét.`, "fogalmak"], [R`Nem jöttem rá, hogy az átmérő a magasság.`, "peldak"]] }
  ]
},

"kor-geometria": {
  learn: {
    aims: [R`a kör részeit (húr, ív, körcikk, körszelet, érintő) és tulajdonságaikat ismerni;`, R`a kerületi és középponti szögek tételét, a Thalész-tételt és a látókörívet alkalmazni;`, R`ívhosszt és körcikkterületet fokban és radiánban számolni;`, R`érintőszakasz hosszát, két kör közös érintőit kiszámolni.`],
    exam: R`A kerületi szögek tétele és a Thalész-tétel bizonyítási és számítási feladatok gyakori kulcsa. A radián a trigonometrikus függvényekhez és az analízishez is szükséges. Szóbeli: 17. tétel.`
  },
  plain: R`<p>A kör érintője merőleges az érintési pontba húzott sugárra – ebből sok derékszögű háromszög adódik.</p><p>Egy húr a kör középpontjából kétszer akkora szögben látszik, mint a kör bármely olyan pontjából, amely a húr által meghatározott nagyobbik íven van (a középponttal a húr azonos oldalán): ez a <strong>kerületi és középponti szögek tétele</strong>. Ha a húr átmérő, a középponti szög $180^\circ$, a kerületi szög $90^\circ$ – ez a Thalész-tétel.</p><p>A <strong>radián</strong> a szöget az ívhossz és a sugár hányadosával méri: $1$ rad az a szög, amelyhez sugárnyi ív tartozik. A teljes szög $2\pi$ rad.</p>`,
  notation: [[R`$i=r\alpha$`, R`ívhossz ($\alpha$ radiánban)`], [R`$T=\frac{r^2\alpha}2=\frac{ir}2$`, R`körcikk területe (radiánban)`], [R`$i=2r\pi\frac{\alpha^\circ}{360^\circ}$`, R`ívhossz fokban`], [R`$\pi\ \text{rad}=180^\circ$`, R`átváltás`], [R`$e=\sqrt{d^2-r^2}$`, R`érintőszakasz hossza ($d$: pont–középpont távolság)`]],
  choose: [
    [R`érintő, érintőszakasz`, R`érintő $\perp$ sugár, Pitagorasz`, R`–`],
    [R`húr és középponti szög`, R`egyenlő szárú háromszög, a magasság felezi`, R`–`],
    [R`húr látószöge a kerületről`, R`kerületi szög $=\frac12$ középponti`, R`melyik íven?`],
    [R`derékszög és kör`, R`Thalész-tétel (és megfordítása)`, R`–`],
    [R`ívhossz, körcikk`, R`arány a teljes körrel, vagy radiános képlet`, R`a mértékegység egyezzen`],
    [R`adott szögben látszó pontok`, R`látókörív`, R`két szimmetrikus ív`]
  ],
  steps: [
    [R`Rajzold be a középpontot és a sugarakat`, R`<p>A sugarak egyenlő szárú háromszögeket és derékszögeket hoznak létre.</p>`],
    [R`Keresd a megfelelő tételt`, R`<p>Érintő? Kerületi szög? Thalész? Ívhossz?</p>`],
    [R`Döntsd el a szög mértékegységét`, R`<p>Radián vagy fok – a képletet ehhez igazítsd.</p>`],
    [R`Vizsgáld meg az eseteket`, R`<p>Kerületi szögnél: melyik íven van a pont? Lehet két megoldás.</p>`]
  ],
  exMeta: [
    { goal: R`Az érintőszakasz hossza.`, data: R`$r=5$, a pont távolsága a középponttól 13.`, why: R`Az érintő merőleges a sugárra, így a sugár, az érintőszakasz és a középpont–pont szakasz derékszögű háromszöget alkot.`, check: R`$5^2+12^2=169=13^2$ ✓.` },
    { goal: R`Az ívhossz és a körcikk területe.`, data: R`$r=6$, $\alpha=75^\circ$.`, why: R`A körcikk a teljes kör $\frac{75}{360}$ része.`, check: R`$T=\frac{i\cdot r}2=\frac{7{,}854\cdot6}2\approx23{,}56$ ✓.` },
    { goal: R`A húr látószöge a kerületről.`, data: R`Középponti szög $110^\circ$.`, why: R`A kerületi szög a hozzá tartozó középponti szög fele; a két ív két különböző középponti szöget ad.`, check: R`$55^\circ+125^\circ=180^\circ$ – a két pont a húr végpontjaival húrnégyszöget alkot ✓.` },
    { goal: R`Átváltások és ívhossz radiánnal.`, data: R`$\pi\ \text{rad}=180^\circ$; $i=r\alpha$.`, why: R`Radiánban az ívhossz képlete a legegyszerűbb.`, check: R`$\frac{3\pi}4\cdot\frac{180^\circ}\pi=135^\circ$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Húr hossza és középponti szöge",
      q: R`Egy 10 cm sugarú körben egy húr a középponttól 6 cm távolságra van. Milyen hosszú a húr, és mekkora középponti szög tartozik hozzá?`,
      goal: R`A húr hossza és a középponti szög.`,
      data: R`A középpontból a húrra bocsátott merőleges felezi a húrt; a sugár 10, a merőleges 6.`,
      why: R`A két sugár és a húr egyenlő szárú háromszöget alkot, amelynek magassága két derékszögű háromszögre bontja.`,
      steps: [R`A félhúr: $\sqrt{10^2-6^2}=\sqrt{64}=8$ cm, így a húr $16$ cm.`, R`A középponti szög fele: $\cos\frac\varphi2=\frac6{10}=0{,}6$, $\frac\varphi2\approx53{,}13^\circ$.`, R`$\varphi\approx106{,}26^\circ$.`],
      check: R`$\sin53{,}13^\circ\approx0{,}8=\frac8{10}$ ✓.`,
      ans: R`16 cm; kb. $106{,}26^\circ$.` }
  ],
  mistakeWhy: [
    [R`Egy húrhoz két ív, így két különböző kerületi szög tartozik (összegük $180^\circ$).`, R`Rajzold be, melyik íven van a pont.`],
    [R`$i=r\alpha$ csak radiánban igaz; fokban $2r\pi\frac{\alpha}{360^\circ}$.`, R`A képlet mellé írd oda a mértékegységet.`],
    [R`A körülírt kör középpontja csak derékszögű háromszögnél esik az oldalra (az átfogó felezőpontjára).`, R`Thalészt csak derékszögnél vagy átmérőnél használd.`]
  ],
  sumTable: [[R`érintő`, R`$\perp$ sugár`, R`–`], [R`kerületi szög`, R`$\frac12$ középponti`, R`melyik ív?`], [R`Thalész`, R`átmérő $\leftrightarrow$ derékszög`, R`–`], [R`ívhossz`, R`$r\alpha$`, R`radián`], [R`körcikk`, R`$\frac{r^2\alpha}2$`, R`radián`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Az átmérőt sugárnak vettem.`, "hibak"]] },
    { t: 4, pts: 3, diag: [[R`Nem ismertem fel a Thalész-tételt.`, "fogalmak"], [R`Nem tudtam a szinuszt alkalmazni.`, "peldak"]] },
    { t: 7, pts: 5, diag: [[R`Csak egy ívet adtam meg.`, "hibak"], [R`Nem tudtam a középponti szöget meghatározni.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Két kör sugara 5 cm és 3 cm, középpontjaik távolsága 10 cm. Milyen hosszú a közös külső és a közös belső érintőszakasz?`,
      hints: [R`Toljuk el az érintőt a kisebbik kör középpontjáig: derékszögű háromszöget kapunk.`, R`Külső érintőnél a befogó $5-3$, belsőnél $5+3$.`],
      sol: R`Külső: $\sqrt{10^2-(5-3)^2}=\sqrt{96}=4\sqrt6\approx9{,}80$ cm. Belső: $\sqrt{10^2-(5+3)^2}=\sqrt{36}=6$ cm.`,
      diag: [[R`Nem tudtam, hogyan kapok derékszögű háromszöget.`, "modszer"], [R`Felcseréltem a különbséget és az összeget.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Bizonyítsd a kerületi és középponti szögek tételét abban az esetben, amikor a kör $O$ középpontja a kerületi szög egyik szárára esik!`,
      hints: [R`Legyen a kerületi szög csúcsa $C$, szárai $CA$ és $CB$, és $O$ legyen a $CB$ száron (vagyis $CB$ átmérő).`, R`Az $OAC$ háromszög egyenlő szárú; a $BOA$ szög ennek külső szöge.`],
      sol: R`Legyen $CB$ átmérő, és legyen $ACB\angle=\gamma$. Az $OAC$ háromszögben $OA=OC=r$, ezért egyenlő szárú: $OAC\angle=OCA\angle=\gamma$. A $BOA$ szög az $OAC$ háromszög $O$-nál lévő külső szöge, így egyenlő a két nem mellette fekvő belső szög összegével: $BOA\angle=\gamma+\gamma=2\gamma$. Tehát a középponti szög a kerületi szög kétszerese.`,
      diag: [[R`Nem ismertem fel az egyenlő szárú háromszöget.`, "peldak"], [R`Nem ismertem a külső szög tételét.`, "fogalmak"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 4. témakör (3. rész): vektorok, szögfüggvények, szinusz- és koszinusztétel */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"vektorok": {
  learn: {
    aims: [R`vektorműveleteket (összeadás, kivonás, számmal szorzás) geometriailag és koordinátákkal végezni;`, R`vektorokat adott irányú összetevőkre bontani;`, R`a skaláris szorzatot kiszámolni, és vele hajlásszöget, merőlegességet vizsgálni;`, R`vektorokkal geometriai állításokat bizonyítani.`],
    exam: R`A koordinátageometria alapja (irány- és normálvektor, felezőpont, súlypont); a skaláris szorzat merőlegesség- és szögszámításban jelenik meg. Szóbeli: 18. tétel.`
  },
  plain: R`<p>A vektor egy <strong>irányított szakasz</strong>: van hossza és iránya, de a helye nem számít – a párhuzamosan eltolt nyíl ugyanaz a vektor. Gondolj rá úgy, mint egy elmozdulásra: „3-at jobbra, 4-et fel”.</p><p>Két elmozdulás egymás után az összegvektor. Koordinátákkal minden művelet koordinátánként történik.</p><p>A <strong>skaláris szorzat</strong> egy szám, amely azt méri, mennyire mutat egy irányba a két vektor: pozitív, ha hegyesszöget zárnak be, nulla, ha merőlegesek, negatív, ha tompaszöget.</p>`,
  notation: [[R`$\vec a(a_1;a_2)$`, R`vektor koordinátákkal`], [R`$\overrightarrow{AB}=B-A$`, R`az $A$-ból $B$-be mutató vektor`], [R`$|\vec a|=\sqrt{a_1^2+a_2^2}$`, R`a vektor hossza`], [R`$\vec a\cdot\vec b=|\vec a||\vec b|\cos\varphi=a_1b_1+a_2b_2$`, R`skaláris szorzat`], [R`$\vec a'(-a_2;a_1)$`, R`$+90^\circ$-os elforgatott`]],
  choose: [
    [R`vektor két pont között`, R`$\overrightarrow{AB}=B-A$`, R`a végpontból a kezdőpont`],
    [R`hajlásszög`, R`$\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$`, R`–`],
    [R`merőlegesség`, R`$\vec a\cdot\vec b=0$`, R`nem nullvektorok`],
    [R`párhuzamosság`, R`a koordináták arányosak: $a_1b_2-a_2b_1=0$`, R`–`],
    [R`felbontás adott irányokra`, R`$\vec c=\lambda\vec a+\mu\vec b$, egyenletrendszer`, R`$\vec a$, $\vec b$ nem párhuzamos`],
    [R`geometriai bizonyítás`, R`oldalvektorok kifejezése, skaláris szorzat`, R`–`]
  ],
  steps: [
    [R`Írd fel a szükséges vektorokat`, R`<p>Pontokból: végpont mínusz kezdőpont.</p>`],
    [R`Végezd el a műveletet koordinátánként`, R`<p>Összeg, különbség, számszoros, skaláris szorzat.</p>`],
    [R`Értelmezd az eredményt`, R`<p>Skaláris szorzat előjele: hegyes / derék / tompa szög.</p>`],
    [R`Ellenőrizz`, R`<p>Például rajzon vagy egy másik képlettel (hossz, merőlegesség).</p>`]
  ],
  exMeta: [
    { goal: R`Összeg, lineáris kombináció és hossz.`, data: R`$\vec a(3;4)$, $\vec b(-2;1)$.`, why: R`Koordinátákkal minden művelet koordinátánként végezhető.`, check: R`$|\vec a|=\sqrt{9+16}=5$ ✓; $2\vec a-3\vec b=(6+6;\ 8-3)=(12;5)$ ✓.` },
    { goal: R`A hajlásszög és az elforgatott vektor.`, data: R`$\vec a\cdot\vec b=-6+4=-2$, $|\vec a|=5$, $|\vec b|=\sqrt5$.`, why: R`A skaláris szorzat kétféle felírásából kifejezhető a szög koszinusza.`, check: R`Negatív skaláris szorzat – tompaszög ✓. $(3;4)\cdot(-4;3)=0$ – az elforgatott valóban merőleges ✓.` },
    { goal: R`$\vec c$ felbontása $\vec a$ és $\vec b$ irányú összetevőkre.`, data: R`$\lambda(1;2)+\mu(2;1)=(4;7)$.`, why: R`A felbontás koordinátánként egy kétismeretlenes egyenletrendszert ad.`, check: R`$\frac{10}3(1;2)+\frac13(2;1)=\left(\frac{12}3;\frac{21}3\right)=(4;7)$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Háromszög szöge skaláris szorzattal",
      q: R`Az $A(1;1)$, $B(5;2)$, $C(2;5)$ háromszögben mekkora az $A$ csúcsnál lévő szög?`,
      goal: R`Az $\overrightarrow{AB}$ és $\overrightarrow{AC}$ vektor szöge.`,
      data: R`$\overrightarrow{AB}=(4;1)$, $\overrightarrow{AC}=(1;4)$.`,
      why: R`Az $A$-nál lévő szög a két $A$-ból induló oldalvektor hajlásszöge.`,
      steps: [R`$\overrightarrow{AB}\cdot\overrightarrow{AC}=4\cdot1+1\cdot4=8$.`, R`$|\overrightarrow{AB}|=|\overrightarrow{AC}|=\sqrt{17}$.`, R`$\cos\alpha=\frac8{\sqrt{17}\cdot\sqrt{17}}=\frac8{17}\approx0{,}4706$, $\alpha\approx61{,}93^\circ$.`],
      check: R`A két oldal egyenlő ($\sqrt{17}$), így a háromszög egyenlő szárú; $BC=\sqrt{9+9}=\sqrt{18}$, és a koszinusztétel: $18=17+17-34\cos\alpha$, $\cos\alpha=\frac{16}{34}=\frac8{17}$ ✓.`,
      ans: R`$\alpha\approx61{,}93^\circ$` }
  ],
  mistakeWhy: [
    [R`A skaláris szorzat a koordináták szorzatainak összege, tehát egyetlen szám, nem vektor.`, R`Ha vektort kapsz, nézd át: összegezted-e a szorzatokat?`],
    [R`$+90^\circ$-os forgatásnál $(a_1;a_2)\mapsto(-a_2;a_1)$; a koordináták helyet cserélnek, és az új első kap negatív előjelet.`, R`Ellenőrizd: az eredeti és a kép skaláris szorzata 0 legyen.`],
    [R`$\overrightarrow{AB}$ az $A$-ból $B$-be mutat, tehát $B$ koordinátáiból vonjuk ki $A$-éit.`, R`„Hova mínusz honnan.”`]
  ],
  sumTable: [[R`$\overrightarrow{AB}$`, R`$B-A$`, R`–`], [R`hossz`, R`$\sqrt{a_1^2+a_2^2}$`, R`–`], [R`skaláris szorzat`, R`$a_1b_1+a_2b_2$`, R`szám!`], [R`merőleges`, R`$\vec a\cdot\vec b=0$`, R`–`], [R`$+90^\circ$`, R`$(-a_2;a_1)$`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`$A-B$-t számoltam.`, "hibak"]] },
    { t: 4, pts: 3, diag: [[R`Nem tudtam a merőlegesség feltételét.`, "fogalmak"], [R`A párhuzamosság arányát rosszul írtam fel.`, "modszer"]] },
    { t: 6, pts: 4, diag: [[R`Nem tudtam az átlókat vektorokkal kifejezni.`, "peldak"], [R`Nem tudtam kibontani a skaláris szorzatot.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Egy paralelogramma három csúcsa $A(1;2)$, $B(6;3)$, $C(8;7)$. Add meg a negyedik csúcsot ($D$), és ellenőrizd, hogy az átlók felezik egymást!`,
      hints: [R`$\overrightarrow{AD}=\overrightarrow{BC}$.`, R`Az átlók felezőpontja: $\frac{A+C}2$ és $\frac{B+D}2$.`],
      sol: R`$\overrightarrow{BC}=(2;4)$, így $D=A+(2;4)=(3;6)$. Az $AC$ felezőpontja $(4{,}5;4{,}5)$, a $BD$ felezőpontja $\left(\frac{6+3}2;\frac{3+6}2\right)=(4{,}5;4{,}5)$ ✓.`,
      diag: [[R`Rossz csúcssorrendet feltételeztem.`, "hibak"], [R`Nem tudtam a vektoregyenlőséget felírni.`, "modszer"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Igazold vektorokkal, hogy az $ABC$ háromszög súlypontjának helyvektora $\vec s=\frac{\vec a+\vec b+\vec c}3$, ahol $\vec a,\vec b,\vec c$ a csúcsok helyvektorai!`,
      hints: [R`Az $F_a$ oldalfelező pont helyvektora $\frac{\vec b+\vec c}2$.`, R`A súlypont $AF_a$-n van, $A$-tól $\frac23$ résznyire.`],
      sol: R`$\vec f_a=\frac{\vec b+\vec c}2$. A súlypont az $AF_a$ súlyvonalat $2:1$ arányban osztja, így $\vec s=\vec a+\frac23\left(\vec f_a-\vec a\right)=\frac13\vec a+\frac23\cdot\frac{\vec b+\vec c}2=\frac{\vec a+\vec b+\vec c}3$. A kifejezés szimmetrikus, tehát a másik két súlyvonalon is ez a pont van.`,
      diag: [[R`Nem tudtam az osztópont helyvektorát.`, "fogalmak"], [R`Fordított arányt használtam.`, "hibak"]] }
  ]
},

"szogfuggvenyek": {
  learn: {
    aims: [R`a hegyesszögek szögfüggvényeit derékszögű háromszögben alkalmazni;`, R`a szögfüggvényeket tetszőleges forgásszögre értelmezni (egységkör), és a nevezetes szögek értékeit ismerni;`, R`az összefüggéseket ($\sin^2\alpha+\cos^2\alpha=1$, $\mathrm{tg}\,\alpha=\frac{\sin\alpha}{\cos\alpha}$) és az addíciós tételeket használni;`, R`trigonometrikus azonosságokat igazolni.`],
    exam: R`Szinte minden geometriai számításban előkerül, és a trigonometrikus egyenletek alapja. Szóbeli: 12. tétel.`
  },
  plain: R`<p>Derékszögű háromszögben a szögfüggvények oldalarányok: $\sin\alpha=\frac{\text{szemközti}}{\text{átfogó}}$, $\cos\alpha=\frac{\text{szomszédos}}{\text{átfogó}}$, $\mathrm{tg}\,\alpha=\frac{\text{szemközti}}{\text{szomszédos}}$.</p><p>Tetszőleges szögre az <strong>egységkört</strong> használjuk: az $\alpha$ szöggel elforgatott egységvektor végpontjának koordinátái $(\cos\alpha;\sin\alpha)$. Így negatív és $90^\circ$-nál nagyobb szögekre is értelmes – és az előjel a síknegyedtől függ.</p>`,
  notation: [[R`$\sin\alpha$, $\cos\alpha$`, R`az egységvektor $y$ és $x$ koordinátája`], [R`$\mathrm{tg}\,\alpha=\frac{\sin\alpha}{\cos\alpha}$`, R`tangens ($\cos\alpha\ne0$)`], [R`$\sin^2\alpha$`, R`$(\sin\alpha)^2$`], [R`$\sin(\alpha\pm\beta)$`, R`addíciós tételek`], [R`$\sin2\alpha=2\sin\alpha\cos\alpha$`, R`kétszeres szög`]],
  choose: [
    [R`derékszögű háromszög`, R`oldalarányok`, R`hegyesszög`],
    [R`$90^\circ$-nál nagyobb vagy negatív szög`, R`egységkör, visszavezetés hegyesszögre, előjel a negyed szerint`, R`–`],
    [R`egyik szögfüggvény ismert, a másik kell`, R`$\sin^2\alpha+\cos^2\alpha=1$`, R`előjel a negyedből!`],
    [R`$75^\circ$, $15^\circ$ pontos értéke`, R`addíciós tétel nevezetes szögekkel`, R`–`],
    [R`azonosság igazolása`, R`az egyik oldal átalakítása a másikká`, R`kikötések`]
  ],
  steps: [
    [R`Határozd meg a szög helyét`, R`<p>Hegyesszög? Melyik síknegyedben van? Előbb vonj le $360^\circ$ többszöröseit, hogy a szög $0^\circ$ és $360^\circ$ közé essen.</p>`],
    [R`Vezesd vissza nevezetes vagy hegyesszögre`, R`<p>$\sin(180^\circ-\alpha)=\sin\alpha$, $\cos(180^\circ-\alpha)=-\cos\alpha$, $\sin(-\alpha)=-\sin\alpha$ stb.</p>`],
    [R`Alkalmazd az összefüggéseket`, R`<p>Pitagoraszi azonosság, addíciós tételek.</p>`],
    [R`Döntsd el az előjelet`, R`<p>A negyed alapján (I.: mind pozitív; II.: csak $\sin$; III.: csak $\mathrm{tg}$; IV.: csak $\cos$).</p>`]
  ],
  exMeta: [
    { goal: R`A létra szöge és a falon elért magasság.`, data: R`Átfogó 5 m, a fal tövétől mért távolság 1,5 m.`, why: R`A létra, a fal és a talaj derékszögű háromszöget alkot; a szomszédos befogó és az átfogó ismert, ezért koszinusz.`, check: R`$\cos\alpha=0{,}3$, $\alpha\approx72{,}54^\circ$; $5\sin72{,}54^\circ\approx4{,}77$, és $\sqrt{25-2{,}25}=\sqrt{22{,}75}\approx4{,}77$ ✓.` },
    { goal: R`Négy forgásszög szögfüggvénye.`, data: R`$210^\circ=180^\circ+30^\circ$; $300^\circ=360^\circ-60^\circ$; $135^\circ=180^\circ-45^\circ$.`, why: R`Visszavezetjük nevezetes hegyesszögre, az előjelet a negyed adja.`, check: R`$210^\circ$ a III. negyedben: $\sin<0$ ✓; $300^\circ$ a IV.-ben: $\cos>0$ ✓.` },
    { goal: R`$\sin75^\circ$, valamint $\sin2\alpha$ és $\cos2\alpha$.`, data: R`$75^\circ=45^\circ+30^\circ$; $\sin\alpha=\frac35$, $\alpha$ hegyesszög, így $\cos\alpha=\frac45$.`, why: R`Az addíciós tételek nevezetes szögekre bontással pontos értéket adnak.`, check: R`$\frac{\sqrt6+\sqrt2}4\approx0{,}9659=\sin75^\circ$ ✓; $\left(\frac{24}{25}\right)^2+\left(\frac7{25}\right)^2=1$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Depressziós szög",
      q: R`Egy 30 m magas épület tetejéről egy autó $25^\circ$-os depressziós szögben (a vízszintes alatt) látszik. Milyen messze van az autó az épület tövétől?`,
      goal: R`Az autó vízszintes távolsága az épülettől.`,
      data: R`A depressziós szög váltószöge a talajnál lévő emelkedési szögnek: $25^\circ$; a szemközti befogó 30 m.`,
      why: R`Az épület, a talaj és a látóvonal derékszögű háromszöget alkot; ismert a szemközti befogó, keressük a szomszédost: tangens.`,
      steps: [R`A talajszinten, az autónál lévő szög $25^\circ$ (váltószög).`, R`$\mathrm{tg}\,25^\circ=\frac{30}d$, így $d=\frac{30}{\mathrm{tg}\,25^\circ}\approx\frac{30}{0{,}4663}$.`, R`$d\approx64{,}34$ m.`],
      check: R`$64{,}34\cdot\mathrm{tg}\,25^\circ\approx30$ ✓.`,
      ans: R`kb. 64,3 m` }
  ],
  mistakeWhy: [
    [R`Radián módban a $\sin30$ a 30 radián szinuszát adja (kb. $-0{,}988$).`, R`Számolás előtt nézd meg a kijelzőn: DEG vagy RAD.`],
    [R`A négyzetgyök két előjelű lehet; a helyes előjelet a szög negyede határozza meg.`, R`Írd le, melyik negyedben van a szög, mielőtt gyököt vonsz.`],
    [R`Például $\sin(30^\circ+60^\circ)=1$, de $\sin30^\circ+\sin60^\circ\approx1{,}37$.`, R`Használd az addíciós tételt: $\sin\alpha\cos\beta+\cos\alpha\sin\beta$.`],
    [R`A II. negyedben a koszinusz negatív.`, R`Tompaszögnél: $\cos\alpha<0$, $\mathrm{tg}\,\alpha<0$.`]
  ],
  sumTable: [[R`derékszögű háromszög`, R`oldalarányok`, R`–`], [R`forgásszög`, R`egységkör, negyed szerinti előjel`, R`–`], [R`$\sin^2+\cos^2=1$`, R`egyikből a másik`, R`előjel!`], [R`addíciós tétel`, R`pontos érték, azonosság`, R`–`]],
  pMeta: [
    { t: 3, pts: 2, diag: [[R`Felcseréltem a szinuszt és a koszinuszt.`, "fogalmak"]] },
    { t: 4, pts: 3, diag: [[R`Rossz előjelet adtam.`, "hibak"], [R`Nem a pitagoraszi azonosságot használtam.`, "modszer"]] },
    { t: 5, pts: 4, diag: [[R`Nem ismertem a kétszeres szög képleteit.`, "fogalmak"], [R`Nem tudtam, melyik oldalt alakítsam.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Ha $\mathrm{tg}\,\alpha=2$ és $0^\circ<\alpha<90^\circ$, mennyi $\sin\alpha$, $\cos\alpha$ és $\sin2\alpha$?`,
      hints: [R`$\sin\alpha=2\cos\alpha$; helyettesítsd be a $\sin^2\alpha+\cos^2\alpha=1$ azonosságba.`, R`Hegyesszög: mindkettő pozitív.`],
      sol: R`$4\cos^2\alpha+\cos^2\alpha=1$, $\cos^2\alpha=\frac15$, $\cos\alpha=\frac1{\sqrt5}\approx0{,}447$, $\sin\alpha=\frac2{\sqrt5}\approx0{,}894$. $\sin2\alpha=2\cdot\frac2{\sqrt5}\cdot\frac1{\sqrt5}=\frac45$.`,
      diag: [[R`Nem tudtam a tangensből kiindulni.`, "modszer"], [R`Negatív gyököt is megadtam.`, "hibak"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Igazold, hogy minden $\alpha$-ra $\sin3\alpha=3\sin\alpha-4\sin^3\alpha$!`,
      hints: [R`$\sin3\alpha=\sin(2\alpha+\alpha)$.`, R`$\cos2\alpha=1-2\sin^2\alpha$ és $\cos^2\alpha=1-\sin^2\alpha$.`],
      sol: R`$\sin3\alpha=\sin2\alpha\cos\alpha+\cos2\alpha\sin\alpha=2\sin\alpha\cos^2\alpha+(1-2\sin^2\alpha)\sin\alpha$<br>$=2\sin\alpha(1-\sin^2\alpha)+\sin\alpha-2\sin^3\alpha=3\sin\alpha-4\sin^3\alpha$.`,
      diag: [[R`Nem jutott eszembe $3\alpha=2\alpha+\alpha$.`, "modszer"], [R`Nem ismertem a $\cos2\alpha$ alakjait.`, "fogalmak"]] }
  ]
},

"sin-cos-tetel": {
  learn: {
    aims: [R`a szinusztételt és a koszinusztételt kimondani, bizonyítani és alkalmazni;`, R`eldönteni, melyik tételt kell használni az ismert adatok alapján;`, R`a szinusztétel kétértelmű esetét felismerni és kezelni;`, R`gyakorlati (földmérési, navigációs) feladatokat megoldani.`],
    exam: R`Az emelt írásbeli szinte minden geometriai feladatában szerepel, gyakran térgeometriai feladat részeként. Szóbeli: 14. tétel (bizonyítással).`
  },
  plain: R`<p>Általános (nem derékszögű) háromszögben a Pitagorasz-tétel helyett ezt a két tételt használjuk.</p><p>A <strong>koszinusztétel</strong> a Pitagorasz-tétel általánosítása: $c^2=a^2+b^2-2ab\cos\gamma$. Ha $\gamma=90^\circ$, a korrekciós tag 0, és visszakapjuk a Pitagorasz-tételt.</p><p>A <strong>szinusztétel</strong> azt mondja ki, hogy az oldalak úgy aránylanak, mint a szemközti szögek szinuszai. Szögszámításnál vigyázni kell: egy szinuszértékhez két szög tartozik ($\alpha$ és $180^\circ-\alpha$).</p>`,
  notation: [[R`$\frac a{\sin\alpha}=\frac b{\sin\beta}=\frac c{\sin\gamma}=2R$`, R`szinusztétel`], [R`$c^2=a^2+b^2-2ab\cos\gamma$`, R`koszinusztétel`], [R`$R$`, R`a körülírt kör sugara`], [R`$\cos\gamma=\frac{a^2+b^2-c^2}{2ab}$`, R`szög három oldalból`]],
  choose: [
    [R`két oldal és a közbezárt szög`, R`koszinusztétel → harmadik oldal`, R`–`],
    [R`három oldal`, R`koszinusztétel → szög (a legnagyobbal kezdd)`, R`–`],
    [R`egy oldal és két szög`, R`szinusztétel`, R`a harmadik szög: $180^\circ$-ból`],
    [R`két oldal és az egyikkel szemközti szög`, R`szinusztétel, de vizsgáld a második megoldást`, R`kétértelmű eset`],
    [R`körülírt kör sugara`, R`$2R=\frac a{\sin\alpha}$`, R`–`]
  ],
  notWhen: [R`Ha a szinusztétellel kapott $\sin$ érték 1-nél nagyobb, nincs ilyen háromszög.`],
  steps: [
    [R`Rajzolj, jelöld az ismert adatokat`, R`<p>Oldal a vele szemközti szöggel azonos betűvel.</p>`],
    [R`Válassz tételt`, R`<p>Közbezárt szög vagy három oldal: koszinusztétel. Szemközti párok: szinusztétel.</p>`],
    [R`Számolj`, R`<p>Kerekítés csak a végén; a köztes értékeket tartsd pontosan.</p>`],
    [R`Szinusztételnél vizsgáld a második szöget`, R`<p>$180^\circ-\alpha$ is megoldás lehet, ha a szögösszeg nem lépi túl a $180^\circ$-ot. Nagyobb oldallal szemben nagyobb szög van.</p>`],
    [R`Ellenőrizz`, R`<p>Szögösszeg $180^\circ$; a legnagyobb oldallal szemben a legnagyobb szög.</p>`]
  ],
  exMeta: [
    { goal: R`A harmadik oldal és a két hiányzó szög.`, data: R`$a=8$, $b=5$, $\gamma=60^\circ$ (közbezárt).`, why: R`Két oldal és a közbezárt szög ismert: a koszinusztétel adja a harmadik oldalt; utána a szögek koszinusztétellel (vagy szinusztétellel) számolhatók.`, check: R`$c^2=64+25-40=49$ ✓; $81{,}8^\circ+38{,}2^\circ+60^\circ=180^\circ$ ✓; a legnagyobb oldallal ($a=8$) szemben a legnagyobb szög ✓.` },
    { goal: R`A háromszögek száma és a hiányzó szögek.`, data: R`$a=10$, $b=7$, $\beta=40^\circ$ (a rövidebb oldallal szemközti szög).`, why: R`Két oldal és a rövidebbikkel szemközti szög a kétértelmű eset: a szinusztételből kapott $\alpha$ mellett $180^\circ-\alpha$ is lehetséges.`, check: R`$\sin\alpha=\frac{10\sin40^\circ}7\approx0{,}918$; $\alpha_1\approx66{,}7^\circ$, $\alpha_2\approx113{,}3^\circ$; mindkettőnél $\alpha+\beta<180^\circ$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Szinusztétel: egy oldal és két szög",
      q: R`Egy háromszögben $a=7$ cm, $\beta=50^\circ$, $\gamma=70^\circ$. Számítsd ki a többi oldalt és a körülírt kör sugarát!`,
      goal: R`$b$, $c$ és $R$.`,
      data: R`$\alpha=180^\circ-50^\circ-70^\circ=60^\circ$; szinusztétel.`,
      why: R`Egy oldal és az összes szög ismert: a szinusztétel minden oldalt megad, és a $2R$-et is.`,
      steps: [R`$\alpha=60^\circ$.`, R`$b=\frac{a\sin\beta}{\sin\alpha}=\frac{7\sin50^\circ}{\sin60^\circ}\approx6{,}19$ cm.`, R`$c=\frac{7\sin70^\circ}{\sin60^\circ}\approx7{,}60$ cm.`, R`$2R=\frac a{\sin\alpha}=\frac7{\sin60^\circ}\approx8{,}08$, $R\approx4{,}04$ cm.`],
      check: R`Koszinusztétellel: $b^2+c^2-2bc\cos60^\circ\approx38{,}34+57{,}69-47{,}03=49{,}0=a^2$ ✓.`,
      ans: R`$b\approx6{,}19$ cm, $c\approx7{,}60$ cm, $R\approx4{,}04$ cm.` },
    { extra: true, lvl: "emelt", title: "Három oldalból minden adat",
      q: R`Egy háromszög oldalai 5, 6 és 7 cm. Számítsd ki a szögeit, a területét és a körülírt kör sugarát!`,
      goal: R`A három szög, a terület és $R$.`,
      data: R`Három oldal: koszinusztétel; terület: $\frac12ab\sin\gamma$; $2R=\frac c{\sin\gamma}$.`,
      why: R`Három oldalból a koszinusztétel adja a szögeket (a legnagyobbal kezdünk, így a többi biztosan hegyesszög); a többi adat ebből következik.`,
      steps: [R`A legnagyobb szög a 7-tel szemközti: $\cos\gamma=\frac{25+36-49}{2\cdot5\cdot6}=\frac{12}{60}=0{,}2$, $\gamma\approx78{,}46^\circ$.`, R`$\sin\gamma=\sqrt{1-0{,}04}=\sqrt{0{,}96}=\frac{2\sqrt6}5\approx0{,}9798$.`, R`$\cos\alpha=\frac{36+49-25}{2\cdot6\cdot7}=\frac{60}{84}=\frac57$, $\alpha\approx44{,}42^\circ$ (az 5-tel szemközti); $\beta=180^\circ-\alpha-\gamma\approx57{,}12^\circ$.`, R`$T=\frac12\cdot5\cdot6\cdot\frac{2\sqrt6}5=6\sqrt6\approx14{,}70\ \text{cm}^2$.`, R`$R=\frac{7}{2\sin\gamma}=\frac{35}{4\sqrt6}\approx3{,}57$ cm.`],
      check: R`Hérón-képlettel: $s=9$, $T=\sqrt{9\cdot4\cdot3\cdot2}=\sqrt{216}=6\sqrt6$ ✓.`,
      ans: R`$\alpha\approx44{,}42^\circ$, $\beta\approx57{,}12^\circ$, $\gamma\approx78{,}46^\circ$; $T=6\sqrt6\approx14{,}70\ \text{cm}^2$; $R\approx3{,}57$ cm.` }
  ],
  mistakeWhy: [
    [R`$\sin\alpha=\sin(180^\circ-\alpha)$, ezért egy szinuszértékhez két szög tartozhat a háromszögben.`, R`Mindig vizsgáld meg a $180^\circ-\alpha$ lehetőségét is.`],
    [R`Tompaszögnél $\cos\gamma<0$, így $-2ab\cos\gamma$ pozitív: a szemközti oldal hosszabb lesz.`, R`Írd be zárójelben a negatív koszinuszt, és csak utána szorozz.`],
    [R`Fokban megadott szöget radián módban számolva teljesen rossz értéket kapsz.`, R`Ellenőrizd: $\sin30^\circ$-ra 0,5 jön-e ki.`]
  ],
  sumTable: [[R`2 oldal + közbezárt szög`, R`koszinusztétel`, R`–`], [R`3 oldal`, R`koszinusztétel`, R`legnagyobbal kezdd`], [R`1 oldal + 2 szög`, R`szinusztétel`, R`–`], [R`2 oldal + szemközti szög`, R`szinusztétel`, R`két megoldás?`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem a legnagyobb oldallal szemközti szöget számoltam.`, "modszer"]] },
    { t: 5, pts: 4, diag: [[R`A $120^\circ$ koszinuszát pozitívnak vettem.`, "hibak"], [R`Nem tudtam, melyik szöget használjam az átlóhoz.`, "peldak"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam felírni a háromszög szögeit.`, "modszer"], [R`Nem a megfelelő tételt választottam.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Két hajó egyszerre indul ugyanabból a kikötőből, 12 km/h, illetve 9 km/h sebességgel, egyenes pályán; irányaik $70^\circ$-os szöget zárnak be. Milyen messze lesznek egymástól 2 óra múlva?`,
      hints: [R`2 óra alatt 24 km-t, illetve 18 km-t tesznek meg.`, R`Két oldal és a közbezárt szög: koszinusztétel.`],
      sol: R`$d^2=24^2+18^2-2\cdot24\cdot18\cos70^\circ=900-864\cos70^\circ\approx900-295{,}5=604{,}5$, $d\approx24{,}59$ km.`,
      diag: [[R`Szinusztétellel próbálkoztam.`, "modszer"], [R`A sebességeket nem szoroztam az idővel.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Bizonyítsd, hogy bármely háromszögben $\frac a{\sin\alpha}=2R$, ahol $R$ a körülírt kör sugara! (Elég a hegyesszögű $\alpha$ esetét igazolni.)`,
      hints: [R`Húzd meg a $B$-n átmenő átmérőt; másik végpontja legyen $D$.`, R`A $BDC$ szög kerületi szög ugyanazon az íven, mint $\alpha$; a $BCD$ háromszög derékszögű (Thalész).`],
      sol: R`Legyen $BD$ a körülírt kör átmérője ($BD=2R$). Ha $\alpha$ hegyesszög, $D$ és $A$ a $BC$ húrnak ugyanazon az oldalán van, így a kerületi szögek tétele szerint $BDC\angle=\alpha$. A $BCD$ háromszögben $C$-nél derékszög van (Thalész), ezért $\sin\alpha=\frac{BC}{BD}=\frac a{2R}$, azaz $\frac a{\sin\alpha}=2R$. Ugyanez a többi oldalra is igaz, ebből következik a szinusztétel.`,
      diag: [[R`Nem jutott eszembe az átmérő behúzása.`, "modszer"], [R`Nem ismertem fel a kerületi szöget.`, "fogalmak"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 4. témakör (4. rész): koordinátageometria, kerület és terület, felszín és térfogat */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"koord-pont-egyenes": {
  learn: {
    aims: [R`két pont távolságát, szakasz felező- és osztópontját, a háromszög súlypontját kiszámolni;`, R`az egyenes egyenletét irányvektorral, normálvektorral és meredekséggel felírni;`, R`egyenesek párhuzamosságát, merőlegességét, metszéspontját és hajlásszögét meghatározni;`, R`pont és egyenes távolságát kiszámolni.`],
    exam: R`A koordinátageometriai feladat az emelt írásbeli állandó szereplője (gyakran 12–16 pont): háromszög nevezetes vonalai és pontjai, egyenesek kölcsönös helyzete. Szóbeli: 19. tétel.`
  },
  plain: R`<p>A koordinátageometria a geometriai alakzatokat számokkal és egyenletekkel írja le. Egy egyenes egyenlete olyan feltétel, amelyet az egyenes összes pontja teljesít, és más pont nem.</p><p>Az egyenest egy pontja és egy irány határozza meg. Az irányt megadhatjuk <strong>irányvektorral</strong> (az egyenessel párhuzamos), <strong>normálvektorral</strong> (rá merőleges) vagy <strong>meredekséggel</strong> (mennyit emelkedik, ha 1-et lépünk jobbra).</p><p>A normálvektoros alak a legkényelmesebb: ha $\vec n(A;B)$ normálvektor és $P_0(x_0;y_0)$ egy pont, akkor $Ax+By=Ax_0+By_0$.</p>`,
  notation: [[R`$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$`, R`két pont távolsága`], [R`$F\left(\frac{x_1+x_2}2;\frac{y_1+y_2}2\right)$`, R`felezőpont`], [R`$\vec n(A;B)$`, R`normálvektor; egyenlet: $Ax+By=C$`], [R`$m=\frac{y_2-y_1}{x_2-x_1}$`, R`meredekség; $y=mx+b$`], [R`$m_1m_2=-1$`, R`merőlegesség (nem függőleges egyenesekre)`], [R`$d(P;e)=\frac{|Ax_0+By_0-C|}{\sqrt{A^2+B^2}}$`, R`pont és egyenes távolsága`]],
  choose: [
    [R`két pont adott`, R`irányvektor $\overrightarrow{AB}$, ebből normálvektor (koordinátacsere, egy előjelváltás)`, R`–`],
    [R`párhuzamos egyenes adott ponton át`, R`ugyanaz a normálvektor (meredekség)`, R`–`],
    [R`merőleges egyenes`, R`az egyik irányvektora a másik normálvektora; $m_2=-\frac1{m_1}$`, R`–`],
    [R`felezőmerőleges`, R`felezőpont + normálvektor $\overrightarrow{AB}$`, R`–`],
    [R`metszéspont`, R`egyenletrendszer`, R`–`],
    [R`hajlásszög`, R`normál- (irány)vektorok szöge vagy $\mathrm{tg}\,\varphi=\left|\frac{m_1-m_2}{1+m_1m_2}\right|$`, R`$\le90^\circ$`]
  ],
  steps: [
    [R`Rajzolj vázlatot`, R`<p>A koordináta-rendszerben a pontok helye segít ellenőrizni az eredményt.</p>`],
    [R`Gyűjtsd össze, mi kell az egyeneshez`, R`<p>Egy pont és egy normálvektor (vagy meredekség).</p>`],
    [R`Írd fel az egyenletet`, R`<p>$Ax+By=Ax_0+By_0$.</p>`],
    [R`Oldd meg az egyenletrendszert`, R`<p>Metszéspontnál.</p>`],
    [R`Ellenőrizz behelyettesítéssel`, R`<p>Az egyenesre illeszkedő ismert pontok teljesítik-e az egyenletet?</p>`]
  ],
  exMeta: [
    { goal: R`A szakasz hossza, felezőpontja és az egyenes egyenlete.`, data: R`$A(1;2)$, $B(7;-6)$, $\overrightarrow{AB}=(6;-8)\parallel(3;-4)$, normálvektor $(4;3)$.`, why: R`Az irányvektorból egy koordinátacserével és előjelváltással normálvektort kapunk, amellyel az egyenlet azonnal felírható.`, check: R`$A$: $4+6=10$ ✓; $B$: $28-18=10$ ✓; $F(4;-2)$: $16-6=10$ ✓.` },
    { goal: R`Felezőmerőleges, harmadolópont, súlypont.`, data: R`Felezőpont $F(4;-2)$, normálvektor $(3;-4)$; harmadolópont: $A+\frac13\overrightarrow{AB}$; $S=\frac{A+B+C}3$.`, why: R`A felezőmerőleges normálvektora maga az $\overrightarrow{AB}$ (vagy vele párhuzamos).`, check: R`$F$: $12+8=20$ ✓; $S=\left(\frac{12}3;\frac33\right)=(4;1)$ ✓.` },
    { goal: R`A két egyenes szöge és metszéspontja.`, data: R`$m_1=2$, $m_2=-1$.`, why: R`Meredekségekből a hajlásszög tangense számolható; a metszéspont az egyenletrendszer megoldása.`, check: R`$\mathrm{tg}\,\varphi=\left|\frac{2-(-1)}{1+2\cdot(-1)}\right|=3$, $\varphi\approx71{,}57^\circ$ ✓; $\frac73=2\cdot\frac23+1$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Magasságvonal és terület",
      q: R`Az $A(-1;0)$, $B(3;2)$, $C(1;6)$ háromszögben írd fel a $C$-ből induló magasságvonal egyenletét, számítsd ki a magasság hosszát és a háromszög területét!`,
      goal: R`A $C$-hez tartozó magasságvonal, a magasság hossza és a terület.`,
      data: R`$\overrightarrow{AB}=(4;2)\parallel(2;1)$; ez a magasságvonal normálvektora. Az $AB$ egyenes normálvektora $(1;-2)$.`,
      why: R`A magasságvonal merőleges $AB$-re, ezért $\overrightarrow{AB}$ a normálvektora; a magasság hossza $C$ és az $AB$ egyenes távolsága.`,
      steps: [R`Magasságvonal: $2x+y=2\cdot1+6=8$.`, R`Az $AB$ egyenes: $x-2y=-1-0=-1$.`, R`Magasság: $d(C;AB)=\frac{|1-12+1|}{\sqrt{1+4}}=\frac{10}{\sqrt5}=2\sqrt5\approx4{,}47$.`, R`$AB=\sqrt{16+4}=2\sqrt5$; $T=\frac{2\sqrt5\cdot2\sqrt5}2=10$.`],
      check: R`$B$ az $AB$ egyenesen: $3-4=-1$ ✓. A terület koordinátás (trapéz)módszerrel: $\frac12|(-1)(2-6)+3(6-0)+1(0-2)|=\frac{20}2=10$ ✓.`,
      ans: R`$2x+y=8$; $m_c=2\sqrt5$; $T=10$.` }
  ],
  mistakeWhy: [
    [R`Ha a számlálóban $y_2-y_1$, a nevezőben $x_1-x_2$ áll, a meredekség előjele megfordul.`, R`Ugyanabban a sorrendben vond ki a koordinátákat.`],
    [R`$m_2=-m_1$ esetén a két egyenes egymás tükörképe, de nem merőleges (pl. $m=1$ és $m=-1$ véletlenül igen, $m=2$ és $m=-2$ már nem).`, R`Ellenőrizd: $m_1\cdot m_2=-1$.`],
    [R`Függőleges egyenesnél $x_2-x_1=0$, a meredekség nem értelmezett; egyenlete $x=c$.`, R`Használj normálvektoros alakot, ez minden egyenesre működik.`],
    [R`A normálvektor merőleges az egyenesre; irányvektorként használva merőleges egyenest kapsz.`, R`Írd az egyenletbe: $Ax+By=\ldots$ csak normálvektorral.`]
  ],
  sumTable: [[R`egyenes`, R`$Ax+By=Ax_0+By_0$`, R`$(A;B)$ normálvektor`], [R`párhuzamos`, R`azonos normálvektor`, R`–`], [R`merőleges`, R`irányvektor ↔ normálvektor`, R`–`], [R`metszéspont`, R`egyenletrendszer`, R`–`], [R`távolság`, R`$\frac{|Ax_0+By_0-C|}{\sqrt{A^2+B^2}}$`, R`–`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`A merőleges meredekségét $-3$-nak vettem.`, "hibak"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam, mi lesz a merőleges egyenes normálvektora.`, "modszer"], [R`Elszámoltam a metszéspontot.`, "peldak"]] },
    { t: 7, pts: 5, diag: [[R`Nem tudtam a magasságvonal normálvektorát.`, "fogalmak"], [R`Az egyenletrendszert rosszul oldottam meg.`, "peldak"]] },
    { t: 7, pts: 5, diag: [[R`Nem tudtam elindulni a merőleges egyenessel.`, "modszer"], [R`Nem a talppontig mértem a távolságot.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Milyen $a$ esetén párhuzamos, és milyen $a$ esetén merőleges egymásra az $ax+2y=5$ és a $3x-y=1$ egyenes?`,
      hints: [R`Normálvektorok: $(a;2)$ és $(3;-1)$.`, R`Párhuzamos: a normálvektorok párhuzamosak; merőleges: skaláris szorzatuk 0.`],
      sol: R`Párhuzamos: $(a;2)\parallel(3;-1)$, azaz $a\cdot(-1)-2\cdot3=0$, $a=-6$ (ekkor $-6x+2y=5$, $3x-y=-2{,}5$ – nem azonos egyenes ✓). Merőleges: $3a-2=0$, $a=\frac23$.`,
      diag: [[R`Nem ismertem fel a normálvektort az egyenletből.`, "fogalmak"], [R`Összekevertem a két feltételt.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Határozd meg az $A(0;0)$, $B(8;0)$, $C(2;6)$ háromszög köré írt kör középpontját és sugarát!`,
      hints: [R`A köré írt kör középpontja az oldalfelező merőlegesek metszéspontja.`, R`$AB$ felezőmerőlegese: $x=4$.`],
      sol: R`$AB$ felezőmerőlegese: $x=4$. $AC$ felezőpontja $(1;3)$, normálvektor $\overrightarrow{AC}=(2;6)\parallel(1;3)$: $x+3y=10$. Metszéspont: $4+3y=10$, $y=2$, $O(4;2)$. $R=OA=\sqrt{16+4}=2\sqrt5\approx4{,}47$. Ellenőrzés: $OB=\sqrt{16+4}$ ✓, $OC=\sqrt{4+16}$ ✓.`,
      diag: [[R`Nem tudtam, melyik nevezetes pont a középpont.`, "fogalmak"], [R`A felezőmerőleges egyenletét rosszul írtam fel.`, "peldak"]] }
  ]
},

"koord-kor-parabola": {
  learn: {
    aims: [R`a kör egyenletét felírni, és általános alakból középpontot, sugarat meghatározni (teljes négyzetté alakítással);`, R`kör és egyenes, két kör kölcsönös helyzetét és metszéspontjait meghatározni;`, R`a kör érintőjét felírni adott pontban;`, R`a tengelyponti parabola egyenletét, fókuszát és vezéregyenesét használni.`],
    exam: R`A kör egyenlete és az érintő felírása rendszeresen előfordul; emelt szinten a parabola és a paraméteres érintési feladat (diszkrimináns = 0) is. Szóbeli: 20. tétel.`
  },
  plain: R`<p>A kör azoknak a pontoknak a halmaza, amelyek a középponttól $r$ távolságra vannak. A távolság képletét négyzetre emelve kapjuk az egyenletet: $(x-u)^2+(y-v)^2=r^2$.</p><p>Ha az egyenletet kibontva kapjuk ($x^2+y^2+\ldots=0$), teljes négyzetté alakítással jutunk vissza a középpontos alakhoz.</p><p>Egy egyenes és egy kör közös pontjait egyenletrendszerrel keressük; a másodfokú egyenlet diszkriminánsa megmondja, hány közös pont van: 2 (szelő), 1 (érintő), 0 (nincs közös pontjuk).</p>`,
  notation: [[R`$(x-u)^2+(y-v)^2=r^2$`, R`$C(u;v)$ középpontú, $r$ sugarú kör`], [R`$x^2=2py$`, R`tengelyponti parabola, fókusz $F\left(0;\frac p2\right)$, vezéregyenes $y=-\frac p2$`], [R`$p$`, R`a parabola paramétere (fókusz és vezéregyenes távolsága)`], [R`$D$`, R`a metszéspontokat adó másodfokú egyenlet diszkriminánsa`]],
  choose: [
    [R`középpont és egy pont adott`, R`a sugár a két pont távolsága`, R`–`],
    [R`általános alak`, R`teljes négyzetté alakítás`, R`$r^2>0$ kell`],
    [R`metszéspontok egyenessel`, R`behelyettesítés, másodfokú egyenlet`, R`$D$ dönti el a számukat`],
    [R`érintő a kör egy pontjában`, R`normálvektor: $\overrightarrow{CP}$`, R`a pont a körön van`],
    [R`érintő paraméterrel ($y=x+b$)`, R`$D=0$`, R`–`],
    [R`két kör metszéspontja`, R`az egyenletek kivonása → egyenes, majd behelyettesítés`, R`–`]
  ],
  steps: [
    [R`Hozd középpontos alakra`, R`<p>Teljes négyzetté alakítás $x$-ben és $y$-ban; a hozzáadott számokat a jobb oldalon is add hozzá.</p>`],
    [R`Olvasd le $C$-t és $r$-t`, R`<p>$(x+2)^2$ esetén $u=-2$; ha $r^2\le0$, nem kör.</p>`],
    [R`Metszésnél helyettesíts be`, R`<p>Az egyenesből fejezd ki az egyik változót.</p>`],
    [R`Diszkriminánssal dönts`, R`<p>$D>0$: 2 pont; $D=0$: érintő; $D<0$: nincs közös pont.</p>`],
    [R`Ellenőrizz`, R`<p>A kapott pontok mindkét egyenletet teljesítik-e?</p>`]
  ],
  exMeta: [
    { goal: R`A kör egyenlete.`, data: R`$C(3;-2)$; $r=CA$.`, why: R`A sugár a középpont és egy körvonalon lévő pont távolsága.`, check: R`$A(6;2)$: $9+16=25$ ✓.` },
    { goal: R`Középpont, sugár, metszéspontok és érintő.`, data: R`Teljes négyzetté alakítás; $y=x$ behelyettesítése; $\overrightarrow{CP}=(3;4)$.`, why: R`A középpontos alakból leolvasható $C$ és $r$; az érintő normálvektora a középpontból az érintési pontba mutató vektor.`, check: R`$(3;3)$: $0+25=25$ ✓; $(-2;-2)$: $25+0=25$ ✓; $P$: $18+8=26$ ✓.` },
    { goal: R`A két kör metszéspontjai.`, data: R`$x^2+y^2=25$ és $(x-6)^2+y^2=25$.`, why: R`A két egyenletet kivonva a négyzetes tagok kiesnek, és egy egyenest (a közös húr egyenesét) kapunk.`, check: R`$(3;4)$: $9+16=25$ ✓ és $9+16=25$ ✓.` },
    { goal: R`A parabola fókusza, vezéregyenese és metszéspontjai.`, data: R`$x^2=8y$, $2p=8$, $p=4$.`, why: R`A tengelyponti alakból a paraméter, abból a fókusz és a vezéregyenes közvetlenül adódik.`, check: R`$(12;18)$: $144=8\cdot18$ ✓; $(-4;2)$: $16=8\cdot2$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Parabola érintője diszkriminánssal",
      q: R`Igazold, hogy az $y=x-1$ egyenes érinti az $x^2=4y$ parabolát, és add meg az érintési pontot!`,
      goal: R`Annak igazolása, hogy egyetlen közös pont van, és ennek koordinátái.`,
      data: R`$x^2=4y$; behelyettesítés: $y=x-1$.`,
      why: R`Egy (a parabola tengelyével nem párhuzamos) egyenes pontosan akkor érinti a parabolát, ha egyetlen közös pontjuk van, azaz a behelyettesítéssel kapott másodfokú egyenlet diszkriminánsa 0.`,
      steps: [R`$x^2=4(x-1)$, azaz $x^2-4x+4=0$.`, R`$D=16-16=0$ – egyetlen (kettős) gyök: az egyenes érintő.`, R`$x=2$, $y=2-1=1$: az érintési pont $(2;1)$.`],
      check: R`$(2;1)$ a parabolán: $4=4\cdot1$ ✓; az egyenesen: $1=2-1$ ✓.`,
      ans: R`Érinti; az érintési pont $(2;1)$.` }
  ],
  mistakeWhy: [
    [R`$(x+2)^2=(x-(-2))^2$, tehát $u=-2$.`, R`Mindig írd át $(x-u)^2$ alakra.`],
    [R`Ha a bal oldalhoz hozzáadsz egy négyzetet, az egyenlőség csak akkor marad igaz, ha a jobb oldalhoz is hozzáadod.`, R`Írd le külön lépésben: $x^2-6x=(x-3)^2-9$.`],
    [R`Az érintő merőleges a sugárra, ezért a $\overrightarrow{CP}$ vektor a normálvektora.`, R`Az érintőt mindig $\overrightarrow{CP}$-vel mint normálvektorral írd fel.`],
    [R`$x^2=2py$ alakban $p$ a fókusz–vezéregyenes távolság; $x^2=8y$ esetén $p=4$, nem 8.`, R`Írd fel külön: $2p=\ldots$, majd oszd el.`]
  ],
  sumTable: [[R`kör`, R`$(x-u)^2+(y-v)^2=r^2$`, R`–`], [R`általános alak`, R`teljes négyzet`, R`$r^2>0$`], [R`érintő`, R`normálvektor $\overrightarrow{CP}$`, R`–`], [R`közös pontok`, R`diszkrimináns`, R`–`], [R`parabola`, R`$x^2=2py$, $F\left(0;\frac p2\right)$`, R`–`]],
  pMeta: [
    { t: 1, pts: 2, diag: [[R`A középpont előjelét rosszul olvastam le.`, "hibak"]] },
    { t: 4, pts: 3, diag: [[R`Nem vettem észre, hogy $r^2$ negatív.`, "fogalmak"], [R`Elrontottam a teljes négyzetté alakítást.`, "hibak"]] },
    { t: 7, pts: 5, diag: [[R`Nem tudtam, hogy érintésnél $D=0$.`, "modszer"], [R`Elszámoltam a diszkriminánst.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Írd fel annak a körnek az egyenletét, amelynek egyik átmérője az $A(-2;1)$, $B(4;9)$ szakasz!`,
      hints: [R`A középpont az $AB$ felezőpontja.`, R`A sugár $\frac{AB}2$.`],
      sol: R`$C(1;5)$; $AB=\sqrt{36+64}=10$, $r=5$. Egyenlet: $(x-1)^2+(y-5)^2=25$. Ellenőrzés: $A$: $9+16=25$ ✓.`,
      diag: [[R`Az átmérőt vettem sugárnak.`, "hibak"], [R`Nem tudtam, hol a középpont.`, "fogalmak"]] },
    { lvl: 3, t: 9, pts: 6, q: R`A $P(7;1)$ pontból érintőket húzunk az $x^2+y^2=25$ körhöz. Határozd meg az érintési pontokat és az érintők egyenletét!`,
      hints: [R`Az $E(x_0;y_0)$ érintési pontban az érintő: $x_0x+y_0y=25$; ez átmegy $P$-n: $7x_0+y_0=25$.`, R`Oldd meg együtt az $x_0^2+y_0^2=25$ egyenlettel.`],
      sol: R`$y_0=25-7x_0$; $x_0^2+(25-7x_0)^2=25$, $50x_0^2-350x_0+600=0$, $x_0^2-7x_0+12=0$, $x_0=3$ vagy $4$. Érintési pontok: $(3;4)$ és $(4;-3)$. Érintők: $3x+4y=25$ és $4x-3y=25$. Ellenőrzés: $P$-re $21+4=25$ ✓, $28-3=25$ ✓.`,
      diag: [[R`Nem tudtam az érintő egyenletét általános pontban.`, "fogalmak"], [R`Nem tudtam az egyenletrendszert megoldani.`, "peldak"]] }
  ]
},

"terulet": {
  learn: {
    aims: [R`a háromszög területét többféleképpen kiszámolni ($\frac{am}2$, $\frac{ab\sin\gamma}2$, Hérón-képlet, $r\cdot s$, $\frac{abc}{4R}$);`, R`a négyszögek és szabályos sokszögek területét háromszögekre bontással meghatározni;`, R`a kör, a körcikk és a körszelet területét és kerületét számolni.`],
    exam: R`Szinte minden geometriai feladat végső kérdése egy terület; a különböző képletek közötti választás sok időt takarít meg. Szóbeli: 22. tétel.`
  },
  plain: R`<p>A <strong>kerület</strong> a síkidomot határoló vonal hossza. A <strong>terület</strong> mérőszáma azt mondja meg, hány egységnégyzettel (például 1 cm oldalú négyzettel) fedhető le a síkidom hézag és átfedés nélkül: egy 3 cm × 4 cm-es téglalap kerülete 14 cm, területe 12 cm². Egybevágó síkidomok területe egyenlő, és ha egy síkidomot részekre bontasz, a részek területe összeadódik.</p><p>A terület kiszámításának alapötlete a <strong>felbontás</strong>: bonyolultabb alakzatot háromszögekre, téglalapokra, körcikkekre bontunk.</p><p>A háromszögre több képlet van, attól függően, mi ismert: alap és magasság, két oldal és közbezárt szög, vagy mindhárom oldal (Hérón). A beírt kör sugara a $T=r\cdot s$ összefüggésből jön ($s$ a félkerület).</p><p>A körszelet a körcikkből a háromszöget levonva kapható (ha a középponti szög kisebb $180^\circ$-nál).</p>`,
  notation: [[R`$s=\frac{a+b+c}2$`, R`félkerület`], [R`$T=\sqrt{s(s-a)(s-b)(s-c)}$`, R`Hérón-képlet`], [R`$T=\frac{ab\sin\gamma}2$`, R`két oldal és a közbezárt szög`], [R`$T=r\cdot s$`, R`beírt kör sugarával`], [R`$T_{\text{cikk}}=r^2\pi\frac{\alpha}{360^\circ}$`, R`körcikk`], [R`$T_{\text{szelet}}=T_{\text{cikk}}-\frac{r^2\sin\alpha}2$`, R`körszelet ($\alpha<180^\circ$)`]],
  choose: [
    [R`alap és magasság`, R`$\frac{am}2$`, R`–`],
    [R`két oldal és a közbezárt szög`, R`$\frac{ab\sin\gamma}2$`, R`–`],
    [R`három oldal`, R`Hérón-képlet`, R`félkerület!`],
    [R`beírt kör sugara kell`, R`$r=\frac Ts$`, R`–`],
    [R`szabályos sokszög`, R`$n$ egybevágó háromszög a középpontból`, R`–`],
    [R`körszelet`, R`körcikk − háromszög`, R`$\alpha<180^\circ$`]
  ],
  steps: [
    [R`Bontsd részekre az alakzatot`, R`<p>Háromszögek, körcikkek, téglalapok.</p>`],
    [R`Válassz képletet a részekhez`, R`<p>Az ismert adatokhoz illőt.</p>`],
    [R`Számolj pontos értékkel`, R`<p>$\sqrt3$, $\pi$ maradjon meg a végéig.</p>`],
    [R`Add össze vagy vond ki`, R`<p>Ügyelj, mely részeket kell kivonni.</p>`],
    [R`Ellenőrizz egy másik módszerrel`, R`<p>Pl. Hérón helyett $\frac{am}2$.</p>`]
  ],
  exMeta: [
    { goal: R`A terület és a beírt kör sugara.`, data: R`$a=13$, $b=14$, $c=15$, $s=21$.`, why: R`Három oldal ismert, ezért a Hérón-képlet adja a területet; a beírt kör sugarát a $T=r\cdot s$ összefüggésből kapjuk.`, check: R`A 14-es oldalhoz tartozó magasság 12 (a 13-as oldalból $\sqrt{169-25}$), és $\frac{14\cdot12}2=84$ ✓.` },
    { goal: R`A szabályos hatszög területe.`, data: R`A hatszög 6 db 4 cm oldalú szabályos háromszögre bontható.`, why: R`A középpontot a csúcsokkal összekötve egybevágó szabályos háromszögeket kapunk.`, check: R`$6\cdot\frac{4^2\sqrt3}4=24\sqrt3\approx41{,}57$ ✓.` },
    { goal: R`A körszelet területe.`, data: R`$r=6$, $\alpha=60^\circ$; körcikk: $6\pi$; háromszög: $9\sqrt3$.`, why: R`A $60^\circ$-os középponti szög kisebb $180^\circ$-nál, ezért a szelet = körcikk − háromszög.`, check: R`$6\pi\approx18{,}85$; $9\sqrt3\approx15{,}59$; a különbség $\approx3{,}26$ ✓ (kicsi, mert a húr közel van az ívhez).` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Körbe írt szabályos háromszög",
      q: R`Egy 6 cm sugarú körbe szabályos háromszöget írunk. Mekkora a háromszög területe, és mekkora a körlapnak a háromszögön kívül eső része?`,
      goal: R`A háromszög területe és a maradék terület.`,
      data: R`Szabályos háromszögben $R=\frac23m$; $m=\frac{a\sqrt3}2$, tehát $a=R\sqrt3$.`,
      why: R`A körülírt kör sugarából az oldal kiszámolható; a maradék rész a kör és a háromszög területének különbsége.`,
      steps: [R`$a=6\sqrt3$ cm (mert $R=\frac{a\sqrt3}3$).`, R`$T_\triangle=\frac{a^2\sqrt3}4=\frac{108\sqrt3}4=27\sqrt3\approx46{,}77\ \text{cm}^2$.`, R`$T_{\text{kör}}=36\pi\approx113{,}10\ \text{cm}^2$.`, R`Maradék: $36\pi-27\sqrt3\approx66{,}33\ \text{cm}^2$.`],
      check: R`Három, a középpontból induló háromszögre bontva: $3\cdot\frac{6\cdot6\cdot\sin120^\circ}2=54\cdot\frac{\sqrt3}2=27\sqrt3$ ✓.`,
      ans: R`$27\sqrt3\approx46{,}77\ \text{cm}^2$; a maradék kb. $66{,}33\ \text{cm}^2$.` }
  ],
  mistakeWhy: [
    [R`A Hérón-képlet a félkerülettel működik; a kerülettel sokkal nagyobb (hibás) érték jön ki.`, R`Írd fel külön: $s=\frac{a+b+c}2$.`],
    [R`A kisebbik körszelet a körcikk része, a háromszög kívül esik rajta.`, R`Rajzold le, és döntsd el, hozzáadni vagy kivonni kell-e.`],
    [R`A rombusz területe $a^2\sin\alpha$ vagy $\frac{ef}2$; $a^2$ csak $90^\circ$-nál igaz.`, R`Használd az átlókat vagy a szöget.`]
  ],
  sumTable: [[R`háromszög, 3 oldal`, R`Hérón`, R`félkerület`], [R`2 oldal + szög`, R`$\frac{ab\sin\gamma}2$`, R`–`], [R`beírt kör`, R`$T=rs$`, R`–`], [R`szabályos sokszög`, R`$n$ háromszög`, R`–`], [R`körszelet`, R`cikk − háromszög`, R`$\alpha<180^\circ$`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Az átlók szorzatát nem osztottam 2-vel.`, "hibak"]] },
    { t: 3, pts: 3, diag: [[R`Nem ismertem a szinuszos területképletet.`, "fogalmak"], [R`A tompaszög szinuszát negatívnak vettem.`, "hibak"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam a nyolcszöget háromszögekre bontani.`, "modszer"], [R`A középponti szöget rosszul számoltam.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 4, q: R`Egy háromszög két oldala 10 és 12 cm, területe $30\ \text{cm}^2$. Mekkora lehet a két oldal által közbezárt szög?`,
      hints: [R`$30=\frac{10\cdot12\cdot\sin\gamma}2$.`, R`Egy szinuszértékhez két szög tartozik $0^\circ$ és $180^\circ$ között.`],
      sol: R`$\sin\gamma=\frac{60}{120}=\frac12$, ezért $\gamma=30^\circ$ vagy $\gamma=150^\circ$. Mindkét háromszög létezik, és mindkettő területe $30\ \text{cm}^2$.`,
      diag: [[R`Csak a hegyesszöget adtam meg.`, "hibak"], [R`Nem tudtam kifejezni a szöget.`, "modszer"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Két 6 cm sugarú kör középpontjainak távolsága 6 cm. Mekkora a két körlap közös részének területe?`,
      hints: [R`A két középpont és egy metszéspont szabályos háromszöget alkot.`, R`A közös rész két egybevágó körszeletből áll, mindegyikhez $120^\circ$-os középponti szög tartozik.`],
      sol: R`A középpontok és a metszéspontok távolsága mind 6 cm, így a közös húrhoz tartozó középponti szög $2\cdot60^\circ=120^\circ$. Egy körszelet: $36\pi\cdot\frac13-\frac{36\sin120^\circ}2=12\pi-9\sqrt3$. A közös rész: $2(12\pi-9\sqrt3)=24\pi-18\sqrt3\approx44{,}22\ \text{cm}^2$.`,
      diag: [[R`Nem tudtam meghatározni a középponti szöget.`, "modszer"], [R`Csak egy körszeletet számoltam.`, "hibak"], [R`Nem tudtam a körszelet képletét.`, "fogalmak"]] }
  ]
},

"terfogat": {
  learn: {
    aims: [R`a hasáb, henger, gúla, kúp, csonkagúla, csonkakúp és gömb felszínét és térfogatát kiszámolni;`, R`a szükséges hosszakat (magasság, alkotó, oldalmagasság) síkmetszetből, Pitagorasz-tétellel meghatározni;`, R`mértékegységeket átváltani (különösen térfogat ↔ liter);`, R`beírt és körülírt testekkel kapcsolatos feladatokat megoldani.`],
    exam: R`Az emelt írásbeli II. részében szinte mindig van térgeometriai feladat (gyakran 16 pontos), amely felszín- vagy térfogatszámításra fut ki. Szóbeli: 21. tétel.`
  },
  plain: R`<p>A <strong>térfogat</strong> mérőszáma azt mondja meg, hány egységkockával (például 1 cm élűvel) tölthető ki a test: egy 2 cm × 3 cm × 4 cm-es téglatestbe 24 darab fér, a térfogata 24 cm³.</p><p>A hasábok és hengerek térfogata „alapterület × magasság”: a test egyforma szeletekből áll. A gúla és a kúp ennek <strong>harmada</strong>, mert csúcsba futnak.</p><p>A felszín a határoló felületek területének összege. A kúp palástja kiterítve körcikk, amelynek sugara az <strong>alkotó</strong> (nem a magasság!).</p><p>A legtöbb feladat kulcsa egy jól választott <strong>síkmetszet</strong> (pl. a tengelyen átmenő metszet), amelyben derékszögű háromszögekből megkapjuk a hiányzó hosszakat.</p>`,
  notation: [[R`$T$, $t$`, R`alapterület (csonkatesteknél alsó és felső)`], [R`$m$`, R`magasság`], [R`$a$ (kúpnál)`, R`alkotó: $a=\sqrt{r^2+m^2}$`], [R`$V=\frac{T\cdot m}3$`, R`gúla, kúp`], [R`$V=\frac m3\left(T+\sqrt{Tt}+t\right)$`, R`csonkagúla, csonkakúp`], [R`$V=\frac43r^3\pi$, $A=4r^2\pi$`, R`gömb`]],
  choose: [
    [R`hasáb, henger`, R`$V=Tm$`, R`–`],
    [R`gúla, kúp`, R`$V=\frac{Tm}3$`, R`$\frac13$!`],
    [R`kúp felszíne`, R`$A=r^2\pi+r\pi a$`, R`alkotóval`],
    [R`csonkakúp, csonkagúla`, R`a csonkatest-képlet, vagy a nagy és kis test különbsége`, R`–`],
    [R`hiányzó magasság, alkotó, él`, R`síkmetszet, Pitagorasz`, R`–`],
    [R`űrtartalom literben`, R`$1\ \text{dm}^3=1$ liter`, R`előbb dm-re válts`]
  ],
  steps: [
    [R`Azonosítsd a testet és a képleteket`, R`<p>Milyen test? Mi kell: felszín, térfogat, vagy mindkettő?</p>`],
    [R`Készíts síkmetszetet`, R`<p>Tengelymetszet, átlós metszet – ebben keresd a derékszögű háromszögeket.</p>`],
    [R`Számold ki a hiányzó hosszakat`, R`<p>Magasság, alkotó, oldalmagasság.</p>`],
    [R`Helyettesíts a képletbe`, R`<p>Pontos értékkel ($\pi$, gyök), a kerekítés a végén.</p>`],
    [R`Mértékegység`, R`<p>cm³, dm³, liter – a kérdéshez igazítsd.</p>`]
  ],
  exMeta: [
    { goal: R`A kúp térfogata és felszíne.`, data: R`$r=3$, $m=4$; alkotó $a=\sqrt{9+16}=5$.`, why: R`A térfogathoz a magasság, a palásthoz az alkotó kell; az alkotó a tengelymetszet derékszögű háromszögéből jön.`, check: R`$V=\frac{9\pi\cdot4}3=12\pi$ ✓; $A=9\pi+3\cdot5\pi=24\pi$ ✓.` },
    { goal: R`A gömb térfogata és felszíne.`, data: R`$r=6$.`, why: R`Közvetlen képletalkalmazás.`, check: R`$V=\frac43\cdot216\pi=288\pi$ ✓; $A=4\cdot36\pi=144\pi$ ✓; $\frac VA=\frac r3=2$ ✓.` },
    { goal: R`A vödör űrtartalma és palástja.`, data: R`$R=5$, $r=2$, $m=4$ (dm); alkotó $\sqrt{4^2+3^2}=5$.`, why: R`Csonkakúp: a térfogathoz a csonkakúp-képlet, a palásthoz az alkotó kell (a tengelymetszet trapézából).`, check: R`$V=\frac{4\pi}3(25+10+4)=52\pi\approx163{,}4\ \text{dm}^3\approx163$ liter ✓; palást $\pi(5+2)\cdot5=35\pi$ ✓.` },
    { goal: R`A csonkagúla térfogata.`, data: R`$T=36$, $t=9$, $m=4$.`, why: R`A csonkagúla-képlet közvetlenül alkalmazható.`, check: R`Különbségként: a teljes gúla magassága 8 ($\lambda=\frac12$), $\frac{36\cdot8}3-\frac{9\cdot4}3=96-12=84$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Konzervdoboz",
      q: R`Egy henger alakú konzervdoboz alapkörének átmérője 8 cm, magassága 10 cm. Hány liter fér bele, és mennyi lemez kell az elkészítéséhez (a felszín)?`,
      goal: R`A térfogat literben és a felszín cm²-ben.`,
      data: R`$r=4$ cm, $m=10$ cm; $V=r^2\pi m$; $A=2r^2\pi+2r\pi m$.`,
      why: R`A henger egyforma körlapokból áll: térfogata alapterület × magasság; felszíne két alaplap és egy téglalappá kiteríthető palást.`,
      steps: [R`$V=16\pi\cdot10=160\pi\approx502{,}65\ \text{cm}^3$.`, R`$502{,}65\ \text{cm}^3\approx0{,}503\ \text{dm}^3\approx0{,}5$ liter.`, R`$A=2\cdot16\pi+2\cdot4\pi\cdot10=32\pi+80\pi=112\pi\approx351{,}86\ \text{cm}^2$.`],
      check: R`A palást kiterítve $8\pi\times10$-es téglalap: $80\pi$ ✓.`,
      ans: R`kb. 0,5 liter; kb. $352\ \text{cm}^2$ lemez.` }
  ],
  mistakeWhy: [
    [R`A gúla és a kúp térfogata az azonos alapú és magasságú hasáb, henger harmada.`, R`„Csúcsos test: harmad.”`],
    [R`A palást kiterítve körcikk, amelynek sugara az alkotó; a magasság a test belsejében van.`, R`Számold ki előre az alkotót: $a=\sqrt{r^2+m^2}$.`],
    [R`$1\ \text{dm}^3=1000\ \text{cm}^3=1$ liter; $1\ \text{m}^3=1000$ liter.`, R`A térfogat átváltásánál a hosszváltás köbével szorozz.`]
  ],
  sumTable: [[R`hasáb, henger`, R`$Tm$`, R`–`], [R`gúla, kúp`, R`$\frac{Tm}3$`, R`–`], [R`csonkatest`, R`$\frac m3(T+\sqrt{Tt}+t)$`, R`–`], [R`gömb`, R`$\frac43r^3\pi$; $4r^2\pi$`, R`–`], [R`kúp palástja`, R`$r\pi a$`, R`alkotó`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem tudtam a testátló képletét.`, "fogalmak"]] },
    { t: 5, pts: 4, diag: [[R`Nem a fél átlóval számoltam a magasságot.`, "peldak"], [R`Elfelejtettem a $\frac13$-ot.`, "hibak"]] },
    { t: 8, pts: 6, diag: [[R`Nem jöttem rá, hogy a testátló a gömb átmérője.`, "modszer"], [R`Elszámoltam a gömb térfogatát.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 6, pts: 5, q: R`Egy kúp palástja kiterítve $120^\circ$-os körcikk, amelynek sugara 9 cm. Mekkora a kúp alapkörének sugara, magassága és térfogata?`,
      hints: [R`A körcikk sugara az alkotó (9 cm), ívhossza az alapkör kerülete.`, R`$2r\pi=2\cdot9\pi\cdot\frac{120^\circ}{360^\circ}$.`],
      sol: R`Ívhossz: $18\pi\cdot\frac13=6\pi$, így $2r\pi=6\pi$, $r=3$ cm. $m=\sqrt{81-9}=\sqrt{72}=6\sqrt2\approx8{,}49$ cm. $V=\frac{9\pi\cdot6\sqrt2}3=18\sqrt2\pi\approx79{,}97\ \text{cm}^3$.`,
      diag: [[R`Nem tudtam, hogy a körcikk sugara az alkotó.`, "fogalmak"], [R`Az ívhosszt nem az alapkör kerületével azonosítottam.`, "modszer"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Egy hengerbe gömböt írunk úgy, hogy a gömb érinti a henger mindkét alaplapját és a palástját. Igazold, hogy a gömb térfogata és felszíne is a henger térfogatának, illetve felszínének $\frac23$ része!`,
      hints: [R`A henger sugara $r$, magassága $2r$.`, R`$V_h=r^2\pi\cdot2r$, $A_h=2r^2\pi+2r\pi\cdot2r$.`],
      sol: R`A henger sugara $r$, magassága $2r$. $V_h=2r^3\pi$, $V_g=\frac43r^3\pi$, $\frac{V_g}{V_h}=\frac{4/3}2=\frac23$. $A_h=2r^2\pi+4r^2\pi=6r^2\pi$, $A_g=4r^2\pi$, $\frac{A_g}{A_h}=\frac46=\frac23$. (Ez Arkhimédész híres eredménye.)`,
      diag: [[R`Nem tudtam a henger magasságát a gömb sugarával kifejezni.`, "modszer"], [R`A henger felszínéből kihagytam az alaplapokat.`, "hibak"]] }
  ]
}

});
})();


;

/* Bővített tananyag – 5. témakör: valószínűség-számítás, statisztika.
   Mezők: learn, plain, notation, choose, notWhen, steps, exMeta (a meglévő példák kiegészítése), exAdd (új példák),
   mistakeWhy (a meglévő hibák magyarázata), mistakesAdd, sumTable, pMeta (idő, pont, további tippek, hibadiagnózis), pAdd (új feladatok). */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"stat-abrazolas": {
  learn: {
    aims: [R`adatokat táblázatba rendezni, gyakoriságot és relatív gyakoriságot számolni;`, R`sok különböző adatot osztályokba sorolni;`, R`a feladathoz illő diagramot választani, és a választást egy mondattal indokolni;`, R`sodrófa-diagramot készíteni és két adathalmazt összehasonlítani vele;`, R`felismerni a félrevezető ábrázolást, és megmondani, hogyan javítható.`],
    exam: R`Szinte minden írásbeliben van egy statisztikai feladat: táblázat kiegészítése, kördiagram szögei, diagram értelmezése, emelt szinten sodrófa-diagramok összevetése. Ezek gyors, biztos pontok, ha a lépések rutinszerűek.`
  },
  plain: R`<p>Egy adathalmaz önmagában csak számok sora. Ahhoz, hogy lássunk benne valamit, <strong>összesítjük</strong> (hányszor fordul elő egy-egy érték) és <strong>lerajzoljuk</strong>.</p><p>A <strong>gyakoriság</strong> megmondja, hányszor fordult elő egy érték. A <strong>relatív gyakoriság</strong> ugyanezt arányként mutatja: a 40-ből 10 nem „10”, hanem a negyede, 25%. Az arány teszi összehasonlíthatóvá a különböző méretű csoportokat.</p><p>A diagram típusát mindig a kérdés dönti el: részek aránya egy egészen belül → kördiagram; kategóriák összevetése → oszlopdiagram; változás időben → vonaldiagram; az adatok eloszlása, terjedelme → sodrófa-diagram.</p>`,
  notation: [[R`$n$`, R`az adatok száma (a minta elemszáma)`], [R`$k_i$`, R`az $i$-edik érték vagy osztály gyakorisága (hányszor fordul elő)`], [R`$\dfrac{k_i}{n}$`, R`relatív gyakoriság, 0 és 1 közötti szám (százalékban is megadható)`], [R`$\min$, $\max$`, R`a legkisebb és a legnagyobb adat`], [R`$Q_1$, $Q_3$`, R`alsó és felső kvartilis: a rendezett adatsor alsó, illetve felső felének mediánja`], [R`$Q_3-Q_1$`, R`interkvartilis terjedelem: a középső 50% szélessége (a sodrófa „doboza”)`]],
  choose: [
    [R`„milyen arányban oszlik meg”, egy egész részei`, R`kördiagram, szög: $\frac{k_i}{n}\cdot360^\circ$`, R`csak akkor, ha a részek együtt kiadják az egészet (100%)`],
    [R`kategóriák vagy csoportok összehasonlítása`, R`oszlopdiagram`, R`a függőleges tengely 0-tól induljon, különben torzít`],
    [R`időben változó mennyiség (évek, hónapok)`, R`vonaldiagram`, R`az időtengely beosztása legyen egyenletes`],
    [R`sok számadat eloszlása, két csoport összevetése`, R`sodrófa-diagram (min, $Q_1$, medián, $Q_3$, max)`, R`rendezett adatokból dolgozz`],
    [R`sok különböző mért érték (magasság, idő)`, R`osztályba sorolás, majd oszlop- (gyakorisági) diagram`, R`az osztályok ne fedjék át egymást, és fedjenek le minden adatot`]
  ],
  notWhen: [R`Kördiagram nem jó, ha az adatok nem egy egész részei (pl. városok hőmérséklete).`, R`Vonaldiagram nem jó, ha a vízszintes tengelyen nem sorrendbe rakható mennyiség van (pl. kedvenc gyümölcs).`],
  steps: [
    [R`Olvasd ki, mi az adat és mi a kérdés`, R`<p>Mi egy adat (egy tanuló, egy nap, egy mérés)? Számok vagy kategóriák? A kérdés arányra, összehasonlításra vagy változásra vonatkozik? Ez dönti el a diagram típusát.</p>`],
    [R`Készíts gyakorisági táblázatot`, R`<p>Értékenként (vagy osztályonként) számold meg az előfordulásokat. <strong>Ellenőrzés:</strong> a gyakoriságok összege $n$.</p>`],
    [R`Számold ki a relatív gyakoriságokat`, R`<p>Minden gyakoriságot ossz el $n$-nel. Összegük 1 (vagy 100%) – ha nem jön ki, számolási hiba van (kerekítésnél legfeljebb néhány tized eltérés lehet).</p>`],
    [R`Ha kell, számold ki a diagram méreteit`, R`<p>Kördiagramnál a szög $\frac{k_i}{n}\cdot360^\circ$, összegük $360^\circ$. Sodrófánál rendezd az adatokat, és határozd meg az öt jellemző értéket. Alsó kvartilis: az alsó félhez tartozó adatok mediánja; felső kvartilis: a felső félé. (Páratlan elemszámnál a mediánt egyik félhez sem soroljuk – a tankönyvek ebben eltérhetnek, mindig a tanult módszert alkalmazd következetesen.)</p>`],
    [R`Rajzolj, és írd rá a feliratokat`, R`<p>Tengelyfeliratok, mértékegység, jelmagyarázat. Az ábra akkor jó, ha egy idegen is megérti magyarázat nélkül.</p>`],
    [R`Értelmezd egy-két mondatban`, R`<p>Mit mutat a diagram? Hol van a legtöbb adat, mekkora a szóródás, mi tér el? Sodrófánál hasonlítsd össze a mediánokat, a doboz szélességét és a terjedelmet.</p>`]
  ],
  exMeta: [
    { goal: R`A négy kategória kördiagramon mért középponti szöge.`, data: R`$n=40$ tanuló, gyakoriságok: 14, 10, 12, 4. Egy kategória szöge: $\frac{k}{n}\cdot360^\circ$.`, why: R`A kérdés egy egész (az osztály) részeinek arányáról szól, ezért kördiagram; egy tanulóra jutó szöggel a legegyszerűbb számolni.`, check: R`A szögek összege $360^\circ$, és a legnagyobb csoporthoz (busz) tartozik a legnagyobb szög.` },
    { goal: R`Felismerni, miben félrevezető az oszlopdiagram, és megmondani a javítást.`, data: R`A két bevétel: 102 és 108 millió Ft; a tengely 100-nál indul.`, why: R`A torzítás nagyságát csak úgy látjuk, ha összevetjük a valódi arányt ($\frac{108}{102}$) az oszlopok magasságának arányával.`, check: R`Ha a tengely 0-tól indul, az oszlopok aránya $108:102\approx1{,}06$ – ez egyezik a kb. 6%-os valódi növekedéssel.` },
    { goal: R`A két osztály eredményeinek összevetése a sodrófa-diagramok öt értéke alapján.`, data: R`A: 12, 25, 31, 36, 48; B: 20, 27, 30, 33, 40 (min, $Q_1$, medián, $Q_3$, max).`, why: R`A sodrófa-diagram egyszerre mutatja a „közepet” (medián) és a szóródást (doboz, terjedelem), ezért mindhármat érdemes összevetni.`, check: R`$Q_3-Q_1$: A-nál $36-25=11$, B-nél $33-27=6$; terjedelem: A-nál $48-12=36$, B-nél $40-20=20$.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Osztályba sorolt adatok",
      q: R`Egy 25 fős csoport testmagasságait (cm) osztályokba soroltuk: $[150;160[$: 3 fő, $[160;170[$: 9 fő, $[170;180[$: 10 fő, $[180;190[$: 3 fő. Add meg a relatív gyakoriságokat és a kördiagram szögeit! Melyik osztályba esik a medián?`,
      goal: R`Négy relatív gyakoriság, négy középponti szög, és annak az osztálynak a megnevezése, amelyben a medián van.`,
      data: R`$n=25$; gyakoriságok 3, 9, 10, 3. Relatív gyakoriság: $\frac{k}{25}$; szög: $\frac{k}{25}\cdot360^\circ$. A medián páratlan elemszámnál a rendezett sor középső, itt a 13. adata.`,
      why: R`Az osztályba sorolt adatoknál nem ismerjük az egyes értékeket, de a <strong>halmozott gyakoriságból</strong> (hány adat van egy osztály végéig) látszik, hova esik a 13. adat.`,
      steps: [R`Relatív gyakoriságok: $\frac3{25}=0{,}12$, $\frac9{25}=0{,}36$, $\frac{10}{25}=0{,}40$, $\frac3{25}=0{,}12$.`, R`Egy főre jutó szög: $\frac{360^\circ}{25}=14{,}4^\circ$. Szögek: $3\cdot14{,}4^\circ=43{,}2^\circ$, $9\cdot14{,}4^\circ=129{,}6^\circ$, $10\cdot14{,}4^\circ=144^\circ$, $43{,}2^\circ$.`, R`Halmozott gyakoriság: az első osztály végéig 3, a második végéig $3+9=12$, a harmadik végéig $12+10=22$ adat.`, R`A 13. adat már nincs az első 12 között, de benne van az első 22-ben, tehát a $[170;180[$ osztályban van.`],
      check: R`$0{,}12+0{,}36+0{,}40+0{,}12=1$ és $43{,}2+129{,}6+144+43{,}2=360$ ✓.`,
      ans: R`$0{,}12$; $0{,}36$; $0{,}40$; $0{,}12$; szögek $43{,}2^\circ$, $129{,}6^\circ$, $144^\circ$, $43{,}2^\circ$; a medián a $[170;180[$ cm osztályban van.` }
  ],
  mistakeWhy: [
    [R`A kördiagram azt sugallja, hogy a szeletek együtt egy egészet adnak; különálló mennyiségeknél ez értelmetlen.`, R`Kérdezd meg: kiadják-e a részek együtt a 100%-ot? Ha nem, oszlop- vagy vonaldiagramot válassz.`],
    [R`Minden adat pontosan egy kategóriába tartozik, így a relatív gyakoriságok összege mindig 1.`, R`Minden táblázat végén add össze a relatív gyakoriságokat; kerekítésnél legfeljebb kis eltérés megengedett.`],
    [R`A medián és a kvartilisek a rendezett sor helyén múlnak; rendezetlen sorban a „középső” adat bármi lehet.`, R`Az első lépés mindig a növekvő sorrendbe rendezés, és írd is le a rendezett sort.`],
    [R`Egy nem véletlenszerű minta (pl. csak sportolók) eltérhet a teljes sokaságtól, így a következtetés torz.`, R`Nézd meg, ki került a mintába, és mindenkinek volt-e esélye bekerülni.`]
  ],
  sumTable: [[R`egy egész részei`, R`kördiagram, $\frac{k}{n}\cdot360^\circ$`, R`a részek összege 100%`], [R`kategóriák összevetése`, R`oszlopdiagram`, R`tengely 0-tól`], [R`időbeli változás`, R`vonaldiagram`, R`egyenletes időtengely`], [R`eloszlás, szóródás`, R`sodrófa: min, $Q_1$, $Me$, $Q_3$, max`, R`rendezett adatsor`]],
  pMeta: [
    { t: 3, pts: 2, hints: [R`A kördiagram szöge a relatív gyakoriság $360^\circ$-szorosa.`], diag: [[R`Nem tudtam, mi a relatív gyakoriság.`, "fogalmak"], [R`A szöget rosszul számoltam ki.`, "peldak", R`Nézd meg az 1. példát: egy elemre jutó szög`]] },
    { t: 5, pts: 4, hints: [R`$Q_1$ a 4, 7, 8, 11 mediánja: a két középső átlaga.`], diag: [[R`Nem rendeztem sorba az adatokat.`, "hibak"], [R`Nem tudom, hogyan kell a kvartiliseket meghatározni.`, "modszer"], [R`Páros elemszámnál rosszul vettem a mediánt.`, "fogalmak"]] },
    { t: 4, pts: 3, hints: [R`Gondold végig: a sportcentrum látogatói jellemzőek-e a teljes lakosságra?`], diag: [[R`Nem tudtam, mi a véletlenszerű minta.`, "fogalmak"], [R`Nem láttam, hogy a minta torzít.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 6, pts: 5, q: R`Adatok: 8, 3, 12, 5, 2, 9, 7, 5, 8, 3, 6, 4. Add meg a sodrófa-diagram öt jellemző értékét és az interkvartilis terjedelmet!`,
      hints: [R`Rendezd sorba: 12 adat van, páros elemszám.`, R`A medián a 6. és 7. adat átlaga; az alsó fél az első 6 adat.`, R`Az alsó fél: 2, 3, 3, 4, 5, 5 – ennek mediánja a 3. és 4. adat átlaga.`],
      sol: R`Rendezve: 2, 3, 3, 4, 5, 5, 6, 7, 8, 8, 9, 12. Min 2, max 12. Medián: $\frac{5+6}2=5{,}5$. Alsó fél: 2, 3, 3, 4, 5, 5 → $Q_1=\frac{3+4}2=3{,}5$. Felső fél: 6, 7, 8, 8, 9, 12 → $Q_3=\frac{8+8}2=8$. Interkvartilis terjedelem: $8-3{,}5=4{,}5$. Ellenőrzés: $2\le3{,}5\le5{,}5\le8\le12$ ✓.`,
      diag: [[R`Páros elemszámnál nem tudtam, hogyan kell felezni.`, "modszer"], [R`Nem rendeztem az adatokat.`, "hibak"], [R`Nem tudtam, mi az interkvartilis terjedelem.`, "fogalmak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Egy újság azt ábrázolja, hogy egy cég bevétele 2-szeresére nőtt: a második évet jelképező pénzeszsák rajza kétszer olyan széles és kétszer olyan magas, mint az elsőé. Miért félrevezető ez? Hányszorosára kellene nagyítani a zsák oldalait, hogy a <em>terület</em> arányos legyen?`,
      hints: [R`Ha minden méret 2-szeres, hányszoros lesz a terület?`, R`A terület az oldal négyzetével arányos: $\lambda^2=2$.`],
      sol: R`Kétszeres szélesség és magasság mellett a rajz területe $2^2=4$-szeres, így a szem négyszeres növekedést lát (térhatású rajznál a térfogat még $2^3=8$-szoros is lehet). Arányos ábrázoláshoz a terület legyen 2-szeres: $\lambda^2=2$, azaz $\lambda=\sqrt2\approx1{,}41$-szeresére kell nagyítani az oldalakat. Még jobb megoldás az oszlopdiagram, ahol csak a magasság számít.`,
      diag: [[R`Nem tudtam, hogyan változik a terület nagyításnál.`, "fogalmak", R`A hasonlóság lecke: a terület $\lambda^2$-szeres`], [R`Nem ismertem fel a manipulációt.`, "fogalmak"]] }
  ]
},

"stat-mutatok": {
  learn: {
    aims: [R`kiszámolni az átlagot, a mediánt, a móduszt, a kvartiliseket és a terjedelmet;`, R`szórást számolni táblázattal és számológéppel;`, R`két csoport egyesített átlagát és a súlyozott átlagot helyesen kiszámolni;`, R`emelt szinten: átlagos abszolút eltérést számolni, és indokolni, melyik középérték jellemzi jobban az adatokat.`],
    exam: R`Közép- és emelt szinten is visszatérő feladat egy adatsor mutatóinak kiszámítása, hiányzó adat visszakeresése az átlagból, és a mutatók változása új adat hozzáadásakor. Emelt szinten indoklást is kérnek: „melyik középérték jellemzi jobban…?”.`
  },
  plain: R`<p>A statisztikai mutatók egy-egy számmal foglalják össze az adathalmazt. Két kérdésre felelnek:</p><ul><li><strong>Hol van a „közepe”?</strong> – átlag, medián, módusz (középértékek).</li><li><strong>Mennyire szórtak az adatok?</strong> – terjedelem, szórás, átlagos abszolút eltérés (szóródási mutatók).</li></ul><p>Az <strong>átlag</strong> minden adatot figyelembe vesz, ezért egyetlen nagyon nagy érték is elhúzza. A <strong>medián</strong> csak a sorrendet nézi: a rendezett sor közepe, egy kiugró érték alig mozdítja. A <strong>szórás</strong> azt méri, átlagosan mennyire térnek el az adatok az átlagtól – ha minden adat egyforma, 0.</p>`,
  notation: [[R`$x_1,\dots,x_n$`, R`az adatok; $n$ az adatok száma`], [R`$\bar x$`, R`az átlag (számtani közép), olvasd: „x felülvonás”`], [R`$x_i-\bar x$`, R`az $i$-edik adat eltérése az átlagtól (lehet negatív)`], [R`$\sigma$`, R`szórás (görög „szigma”); $\sigma^2$ a variancia, az eltérésnégyzetek átlaga`], [R`$w_i$`, R`súly a súlyozott átlagban (pl. hányszor számít egy jegy, hány kredit)`], [R`$\sum$`, R`összegzés jele: $\sum x_i=x_1+x_2+\dots+x_n$`]],
  choose: [
    [R`„átlagosan”, „egy főre jutó”`, R`számtani közép: $\bar x=\frac{\sum x_i}{n}$`, R`kiugró értékre érzékeny`],
    [R`kiugró érték van (bérek, árak, lakásméret)`, R`medián; indoklás: kevésbé érzékeny a szélsőséges adatokra`, R`rendezett adatsorból`],
    [R`kategóriaadat (szín, márka, sportág)`, R`módusz`, R`átlag és medián itt értelmetlen`],
    [R`két csoport együttes átlaga, eltérő létszám`, R`egyesített átlag: $\frac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$`, R`nem a két átlag egyszerű átlaga`],
    [R`az adatok nem egyformán számítanak (témazáró, kredit)`, R`súlyozott átlag: $\frac{\sum w_ix_i}{\sum w_i}$`, R`a nevezőben a súlyok összege áll`],
    [R`mennyire szórtak az adatok`, R`szórás: $\sigma=\sqrt{\frac{\sum(x_i-\bar x)^2}{n}}$; emelt: átlagos abszolút eltérés`, R`számológépen a $\sigma_n$ (nem az $s_{n-1}$)`]
  ],
  notWhen: [R`A két csoport átlagának egyszerű átlaga csak egyenlő létszámnál adja az együttes átlagot.`, R`Az eltérések sima összegével nem lehet szóródást mérni: ez mindig 0.`],
  steps: [
    [R`Rendezd az adatokat`, R`<p>A medián, a kvartilisek és a terjedelem csak rendezett sorból olvasható le. Írd le a rendezett sort – ez az ellenőrzésnél is segít.</p>`],
    [R`Számold ki az átlagot`, R`<p>$\bar x=\frac{x_1+\dots+x_n}{n}$. Gyakorisági táblázatnál minden értéket szorozz a gyakoriságával: $\bar x=\frac{\sum k_ix_i}{n}$.</p>`],
    [R`Olvasd le a medián helyét`, R`<p>Páratlan $n$: a $\frac{n+1}2$-edik adat. Páros $n$: az $\frac n2$-edik és az $\left(\frac n2+1\right)$-edik adat átlaga.</p>`],
    [R`Készíts eltéréstáblázatot a szóráshoz`, R`<p>Oszlopok: $x_i$, $x_i-\bar x$, $(x_i-\bar x)^2$. Az eltérések összege 0 – ez ellenőrzi az átlagot. A négyzetekkel tüntetjük el az előjelet, hogy a pozitív és negatív eltérések ne oltsák ki egymást.</p>`],
    [R`Átlagold a négyzeteket, és vonj gyököt`, R`<p>$\sigma^2=\frac{\sum(x_i-\bar x)^2}{n}$, majd $\sigma=\sqrt{\sigma^2}$. A gyökvonás miatt a szórás mértékegysége ugyanaz, mint az adatoké.</p>`],
    [R`Ellenőrizz, és értelmezz`, R`<p>Számológéppel nézd meg ($\sigma_n$). A szórás nem negatív, és nem nagyobb a terjedelemnél. Ha kérdezik, mondd ki, melyik középérték jellemzi jobban az adatokat, és miért.</p>`]
  ],
  exMeta: [
    { goal: R`Átlag, medián, módusz, terjedelem, kvartilisek és szórás.`, data: R`10 rendezett adat; $n=10$ páros, ezért a medián az 5. és 6. adat átlaga.`, why: R`A szóráshoz eltéréstáblázatot használunk, mert így minden lépés ellenőrizhető (az eltérések összege 0).`, check: R`Az eltérések összege: $-6-4-2-2-1+0+1+3+4+7=0$ ✓; $\sigma\approx3{,}69<13$ (terjedelem) ✓.` },
    { goal: R`A két osztály együttes átlaga.`, data: R`$n_1=20$, $\bar x_1=3{,}5$; $n_2=30$, $\bar x_2=4{,}0$.`, why: R`Az átlag mögött egy összeg áll: $\text{átlag}\cdot\text{létszám}$. Ezeket összeadva és a teljes létszámmal osztva kapjuk az együttes átlagot.`, check: R`Az eredmény a két átlag között van, és közelebb a nagyobb osztály átlagához (4,0) – ez így helyes.` },
    { goal: R`A tipikus bért jobban jellemző középérték kiválasztása és két átlagos abszolút eltérés.`, data: R`7 bér, ebből egy kiugró (2400). Átlagos abszolút eltérés: $\frac{\sum|x_i-c|}{n}$, $c$ az átlag, illetve a medián.`, why: R`A kiugró érték miatt az átlag és a medián messze kerül egymástól; ilyenkor a mediánt választjuk, és ezt a számokkal is alátámasztjuk.`, check: R`Az átlag fölött csak egy bér van (2400), ami mutatja, hogy az átlag nem „tipikus”. A mediántól mért eltérés valóban kisebb, ahogy az elmélet mondja.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Szórás gyakorisági táblázatból",
      q: R`Egy 20 fős csoport dolgozatjegyei: 2-es: 1 db, 3-as: 4 db, 4-es: 8 db, 5-ös: 7 db. Számítsd ki az átlagot, a mediánt és a szórást!`,
      goal: R`$\bar x$, a medián és $\sigma$.`,
      data: R`Értékek és gyakoriságok: $(2;1)$, $(3;4)$, $(4;8)$, $(5;7)$, $n=20$. A medián a 10. és 11. adat átlaga.`,
      why: R`Gyakorisági táblázatnál nem írjuk ki mind a 20 adatot: minden értéket a gyakoriságával szorzunk, a szórásnál pedig minden eltérésnégyzetet is.`,
      steps: [R`Átlag: $\bar x=\dfrac{2\cdot1+3\cdot4+4\cdot8+5\cdot7}{20}=\dfrac{81}{20}=4{,}05$.`, R`Medián: halmozott gyakoriság 1, 5, 13, 20 – a 10. és a 11. adat is 4-es, tehát a medián 4.`, R`Eltérések: $2-4{,}05=-2{,}05$; $3-4{,}05=-1{,}05$; $4-4{,}05=-0{,}05$; $5-4{,}05=0{,}95$.`, R`Eltérésnégyzetek a gyakorisággal szorozva: $1\cdot4{,}2025+4\cdot1{,}1025+8\cdot0{,}0025+7\cdot0{,}9025=4{,}2025+4{,}41+0{,}02+6{,}3175=14{,}95$.`, R`$\sigma^2=\frac{14{,}95}{20}=0{,}7475$, $\sigma=\sqrt{0{,}7475}\approx0{,}86$.`],
      check: R`A súlyozott eltérések összege: $1\cdot(-2{,}05)+4\cdot(-1{,}05)+8\cdot(-0{,}05)+7\cdot0{,}95=-2{,}05-4{,}2-0{,}4+6{,}65=0$ ✓. Számológépen statisztikai módban (gyakorisággal) ugyanez jön ki.`,
      ans: R`$\bar x=4{,}05$; medián 4; $\sigma\approx0{,}86$.` }
  ],
  mistakeWhy: [
    [R`A medián a <em>rendezett</em> sor közepe; rendezés nélkül csak a beírás sorrendjét látod.`, R`Mindig írd le a rendezett sort, mielőtt a középső elemet keresed.`],
    [R`A nagyobb csoport több adattal szerepel, ezért nagyobb súllyal kell számítania.`, R`Számold vissza az összegeket ($n\cdot\bar x$), add össze őket, és oszd el a teljes létszámmal.`],
    [R`Az átlagtól mért pozitív és negatív eltérések pontosan kioltják egymást, ezért az összegük 0.`, R`Emeld négyzetre az eltéréseket (szórás), vagy vedd az abszolút értéküket (átlagos abszolút eltérés).`],
    [R`A számológép $s$ (vagy $s_{n-1}$) gombja $n-1$-gyel oszt; az érettségin a definíció szerinti, $n$-nel osztott szórás kell.`, R`A $\sigma_n$ vagy $\sigma x$ értéket használd, és kis adatsoron ellenőrizd kézzel.`]
  ],
  mistakesAdd: [[R`Gyakorisági táblázatnál az értékek átlagát veszed, a gyakoriságokat figyelmen kívül hagyva.`, R`Ekkor minden értéket egyszer számolsz, pedig némelyik többször fordul elő.`, R`Minden értéket szorozz a gyakoriságával, és $n$-nel (a gyakoriságok összegével) ossz.`]],
  sumTable: [[R`átlag`, R`$\frac{\sum x_i}{n}$`, R`kiugró értékre érzékeny`], [R`medián`, R`rendezett sor közepe`, R`kiugró értékeknél jobb`], [R`egyesített átlag`, R`$\frac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$`, R`eltérő létszámnál is`], [R`szórás`, R`$\sqrt{\frac{\sum(x_i-\bar x)^2}{n}}$`, R`$\sigma_n$, nem $s_{n-1}$`]],
  pMeta: [
    { t: 3, pts: 3, hints: [R`Átlag: az összeg osztva 7-tel; medián: a rendezett sor 4. eleme.`], diag: [[R`Nem rendeztem sorba.`, "hibak"], [R`Összekevertem a mediánt és a móduszt.`, "fogalmak"]] },
    { t: 4, pts: 3, hints: [R`A nevező a súlyok összege: $2+2+1+1+1=7$.`], diag: [[R`Nem tudtam, mi a súlyozott átlag.`, "fogalmak"], [R`A nevezőbe a jegyek számát (5) írtam a súlyok összege helyett.`, "hibak"]] },
    { t: 6, pts: 5, hints: [R`$\sigma^2=\frac{\text{eltérésnégyzetek összege}}{n}$; ebből az összeg visszaszámolható.`], diag: [[R`Nem tudtam visszaszámolni az eltérésnégyzetek összegét.`, "modszer"], [R`Nem tudtam, hogyan változik az átlag.`, "peldak"], [R`A szórás definícióját nem ismertem pontosan.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Egy 24 fős csoport matekjegyeinek átlaga 3,5. Egy új tanuló érkezik, és vele együtt az átlag 3,56 lesz. Milyen jegyet hozott az új tanuló?`,
      hints: [R`Számold ki a jegyek összegét előtte és utána: létszám · átlag.`, R`Előtte $24\cdot3{,}5$, utána $25\cdot3{,}56$.`],
      sol: R`Előtte a jegyek összege $24\cdot3{,}5=84$. Utána $25\cdot3{,}56=89$. Az új tanuló jegye $89-84=5$. Ellenőrzés: $\frac{84+5}{25}=3{,}56$ ✓.`,
      diag: [[R`Nem jutott eszembe, hogy az átlagból az összeg számolható.`, "modszer"], [R`Az új létszámot (25) elfelejtettem.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Adatok: 2, 4, 4, 5, 10. (a) Számítsd ki az átlagot és a mediánt! (b) Számítsd ki az átlagtól és a mediántól mért átlagos abszolút eltérést! (c) Melyik középérték jellemzi jobban az adatokat? Indokolj!`,
      hints: [R`Átlag: $\frac{25}5$; medián: a 3. adat.`, R`Átlagos abszolút eltérés: $\frac{|2-c|+|4-c|+|4-c|+|5-c|+|10-c|}{5}$.`, R`A 10 kiugró érték – melyik középértéket húzza el?`],
      sol: R`(a) $\bar x=\frac{25}5=5$; medián 4. (b) Az átlagtól: $\frac{3+1+1+0+5}5=2$. A mediántól: $\frac{2+0+0+1+6}5=1{,}8$. (c) A medián (4), mert a 10-es kiugró érték az átlagot felfelé húzza: az 5 adatból 3 az átlag alatt van. Ezt a mediántól mért kisebb átlagos abszolút eltérés is mutatja.`,
      diag: [[R`Nem tudtam, mi az átlagos abszolút eltérés.`, "fogalmak"], [R`Nem tudtam indokolni a választást.`, "peldak", R`Nézd meg a bérek példáját`], [R`Abszolút érték nélkül adtam össze.`, "hibak"]] }
  ]
},

"valoszinuseg": {
  learn: {
    aims: [R`leírni egy kísérlet eseményterét, és eldönteni, egyformán valószínűek-e az elemi események;`, R`kiszámolni a valószínűséget a klasszikus és a geometriai modellben;`, R`a komplementer és az összeg szabályát használni („legalább egy”, „vagy”);`, R`felismerni a független eseményeket, és szorozni a valószínűségeket;`, R`emelt szinten: feltételes valószínűséget és várható értéket számolni.`],
    exam: R`Valószínűségi feladat minden írásbeliben van, gyakran egy szöveges feladat utolsó részeként. A pontok nagy része azon múlik, hogy jól írod-e le az eseményteret, és helyesen számolod-e meg az eseteket.`
  },
  plain: R`<p>A valószínűség egy 0 és 1 közötti szám, amely azt méri, mennyire várható egy esemény. A 0 lehetetlen, az 1 biztos esemény.</p><p>A legfontosabb modell a <strong>klasszikus</strong>: ha a kísérletnek véges sok, <em>egyformán valószínű</em> kimenetele van, akkor a valószínűség a kedvező esetek számának és az összes eset számának hányadosa. A nehézség ritkán az osztás – sokkal inkább az, hogy jól határozzuk meg, mi számít egy esetnek, és ne számoljunk semmit kétszer.</p><p>Sok kérdés könnyebb a „fordított” oldalról: ha azt kérdezik, „legalább egyszer”, egyszerűbb kiszámolni, hogy „egyszer sem”, és ezt kivonni 1-ből.</p>`,
  notation: [[R`$\Omega$`, R`eseménytér: az összes lehetséges kimenetel halmaza (görög „omega”)`], [R`$A$, $B$`, R`események (az eseménytér részhalmazai)`], [R`$P(A)$`, R`az $A$ esemény valószínűsége`], [R`$\overline A$`, R`$A$ komplementere: „$A$ nem következik be”`], [R`$A+B$`, R`„$A$ vagy $B$” (legalább az egyik) – az unió`], [R`$AB$`, R`„$A$ és $B$” (mindkettő) – a metszet`], [R`$P(A\mid B)$`, R`$A$ valószínűsége, ha tudjuk, hogy $B$ bekövetkezett`], [R`$E(X)$`, R`az $X$ mennyiség várható értéke`]],
  choose: [
    [R`véges sok, egyformán valószínű kimenetel`, R`klasszikus modell: $\frac{\text{kedvező}}{\text{összes}}$`, R`előbb ellenőrizd az egyforma valószínűséget`],
    [R`„legalább egy”, „legalább egyszer”`, R`komplementer: $1-P(\text{egy sem})$`, R`az „egy sem” legyen pontosan az ellentett esemény`],
    [R`„vagy” két esemény között`, R`$P(A+B)=P(A)+P(B)-P(AB)$`, R`kizáró eseményeknél $P(AB)=0$`],
    [R`egymás után, egymást nem befolyásoló kísérletek`, R`független események: szorzás, $P(AB)=P(A)P(B)$`, R`visszatevés nélküli húzásnál a lépések nem függetlenek`],
    [R`húzás visszatevés nélkül, „pontosan $k$”`, R`kombinációk: $\frac{\binom Mk\binom{N-M}{n-k}}{\binom Nn}$`, R`a sorrend nem számít`],
    [R`pont kiválasztása szakaszon, alakzatban`, R`geometriai valószínűség: $\frac{\text{kedvező mérték}}{\text{teljes mérték}}$`, R`hossz a hosszal, terület a területtel`],
    [R`„ha tudjuk, hogy…”, „feltéve, hogy…”`, R`feltételes valószínűség: $P(A\mid B)=\frac{P(AB)}{P(B)}$`, R`$P(B)>0$`],
    [R`„megéri-e”, „átlagosan mennyi”`, R`várható érték: $E(X)=\sum x_ip_i$`, R`a valószínűségek összege 1`]
  ],
  notWhen: [R`A klasszikus képlet nem használható, ha az esetek nem egyformán valószínűek (pl. két kocka dobásösszegei: a 7 hatszor gyakoribb, mint a 2).`, R`A szorzási szabály nem használható, ha az események nem függetlenek; ilyenkor a második lépés valószínűségét az első eredményéhez kell igazítani.`],
  steps: [
    [R`Írd le az eseményteret`, R`<p>Mi egy kimenetel? Számít-e a sorrend? Például két kockánál rendezett pár, ezért 36 eset van. Írd fel az összes eset számát.</p>`],
    [R`Ellenőrizd, egyformán valószínűek-e`, R`<p>Csak ekkor használható a „kedvező per összes”. Ha nem egyformák, válts finomabb eseménytérre (pl. összeg helyett rendezett párok).</p>`],
    [R`Döntsd el, egyszerűbb-e a komplementer`, R`<p>„Legalább egy”, „nem mind egyforma” jellegű kérdéseknél általában igen: $P(A)=1-P(\overline A)$.</p>`],
    [R`Számold meg a kedvező eseteket`, R`<p>Kombinatorikával: sorrendnél szorzás vagy variáció, kiválasztásnál kombináció. Geometriai modellnél hosszat vagy területet számolj.</p>`],
    [R`Kombináld az eseményeket`, R`<p>Kizáró esetek: összeadás. Független lépések: szorzás. „Vagy”: $P(A)+P(B)-P(AB)$. Feltételes: $\frac{P(AB)}{P(B)}$.</p>`],
    [R`Ellenőrizz`, R`<p>Az eredmény 0 és 1 közé esik? Reális a nagysága? Ha lehet, számold ki másik úton is (pl. komplementerrel vagy egy kisebb esetre kézzel).</p>`]
  ],
  exMeta: [
    { goal: R`Két valószínűség: összeg 7, illetve legalább egy hatos.`, data: R`Két megkülönböztethető kocka; az eseménytér rendezett párokból áll: $6\cdot6=36$ eset.`, why: R`Rendezett párokkal minden eset egyformán valószínű, így a klasszikus modell használható; a „legalább egy” miatt a második résznél a komplementer a rövidebb út.`, check: R`Közvetlen számolással: „legalább egy hatos” = első hatos (6 eset) + második hatos (6 eset) − mindkettő (1 eset) $=11$ eset ✓.` },
    { goal: R`Annak valószínűsége, hogy a 3 kihúzott golyó közül pontosan 2 piros.`, data: R`5 piros, 7 kék, összesen 12; 3-at húzunk visszatevés nélkül. A sorrend nem számít, ezért kombinációval számolunk.`, why: R`Visszatevés nélkül és sorrend nélkül minden 3 elemű részhalmaz egyformán valószínű, így a kedvező és az összes részhalmazt számoljuk meg.`, check: R`A lehetséges piros-darabszámok valószínűségei: $\frac{35}{220}$ (0), $\frac{105}{220}$ (1), $\frac{70}{220}$ (2), $\frac{10}{220}$ (3); összegük $\frac{220}{220}=1$ ✓.` },
    { goal: R`Annak valószínűsége, hogy a kiválasztott pont a középponttól legfeljebb 1 egységre esik.`, data: R`A négyzet területe $2^2=4$; a kedvező pontok az 1 sugarú körlapot alkotják, területe $1^2\pi=\pi$.`, why: R`A pontot „véletlenszerűen” választjuk egy síkidomból, ezért a valószínűség a területek aránya.`, check: R`$\frac\pi4\approx0{,}785$ 0 és 1 közé esik, és a kör tényleg kitölti a négyzet nagy részét ✓.` },
    { goal: R`$P(\text{mindkettő fiú}\mid\text{legalább egy fiú})$.`, data: R`Négy egyformán valószínű eset: FF, FL, LF, LL. $P(A\mid B)=\frac{P(AB)}{P(B)}$.`, why: R`A „tudjuk, hogy legalább az egyik fiú” mondat feltételt ad: az eseményteret a $B$-be tartozó esetekre szűkítjük.`, check: R`A szűkített eseménytér 3 egyformán valószínű esetéből (FF, FL, LF) 1 kedvező: $\frac13$ ✓.` },
    { goal: R`A nyeremény várható értéke, és ebből annak eldöntése, megéri-e a játék.`, data: R`Nyeremény: 900 Ft ($p=\frac16$), 300 Ft ($p=\frac16$), 0 Ft ($p=\frac46$); a részvétel 200 Ft.`, why: R`A „hosszú távon megéri-e” kérdésre a várható érték felel: ez az átlagos nyeremény sok játék után.`, check: R`A valószínűségek összege $\frac16+\frac16+\frac46=1$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Két esemény uniója",
      q: R`Egy 30 fős osztályban 18-an tanulnak angolt, 12-en németet, és 5-en mindkettőt. Véletlenszerűen kiválasztunk egy tanulót. Mi a valószínűsége, hogy tanul angolt vagy németet? Függetlenek-e az „angolt tanul” és a „németet tanul” események?`,
      goal: R`$P(A+B)$, valamint annak eldöntése, hogy $P(AB)=P(A)P(B)$ teljesül-e.`,
      data: R`$P(A)=\frac{18}{30}$, $P(B)=\frac{12}{30}$, $P(AB)=\frac{5}{30}$. Általános összegszabály: $P(A+B)=P(A)+P(B)-P(AB)$.`,
      why: R`A két esemény nem kizáró (van, aki mindkettőt tanulja), ezért a sima összeadás kétszer számolná az 5 tanulót.`,
      steps: [R`$P(A+B)=\frac{18}{30}+\frac{12}{30}-\frac5{30}=\frac{25}{30}=\frac56$.`, R`Függetlenség: $P(A)\cdot P(B)=\frac{18}{30}\cdot\frac{12}{30}=\frac{216}{900}=0{,}24$.`, R`$P(AB)=\frac5{30}\approx0{,}167$. Mivel $0{,}167\ne0{,}24$, az események nem függetlenek.`],
      check: R`Halmazábrával: csak angol 13, csak német 7, mindkettő 5, egyik sem 5; $13+7+5+5=30$ ✓, és $13+7+5=25$ kedvező ✓.`,
      ans: R`$\frac56$; az események nem függetlenek.` }
  ],
  mistakeWhy: [
    [R`Két kockánál a 2-es összeg csak egyféleképpen jön ki, a 7-es hatféleképpen – ezek az „esetek” nem egyformán valószínűek.`, R`Mindig olyan eseményteret válassz, amelyben minden kimenetel egyformán valószínű (pl. rendezett párok).`],
    [R`Kizáró eseményeknél az egyik bekövetkezése kizárja a másikat, tehát erős függés van köztük; függetlenségnél az egyik nem befolyásolja a másikat.`, R`Kizáró: $P(AB)=0$. Független: $P(AB)=P(A)P(B)$. Ellenőrizd a definícióval, ne ránézésre dönts.`],
    [R`$P(A\mid B)$ a $B$-ben bekövetkező esetek közül nézi $A$-t, $P(B\mid A)$ fordítva; a kettő általában más szám.`, R`Írd le szavakkal: „mi a valószínűsége, hogy …, ha tudjuk, hogy …” – a „ha tudjuk” rész a nevezőbe kerül.`],
    [R`Visszatevés nélkül az összetétel minden húzás után változik, így a valószínűségek sem állandók.`, R`Visszatevés nélküli húzásnál kombinációkkal (hipergeometriai modell) számolj.`]
  ],
  sumTable: [[R`egyforma esetek`, R`$\frac{\text{kedvező}}{\text{összes}}$`, R`ellenőrizd az egyformaságot`], [R`„legalább egy”`, R`$1-P(\text{egy sem})$`, R`–`], [R`„vagy”`, R`$P(A)+P(B)-P(AB)$`, R`kizárónál $P(AB)=0$`], [R`független lépések`, R`$P(A)\cdot P(B)$`, R`visszatevéses húzás`], [R`„ha tudjuk, hogy”`, R`$\frac{P(AB)}{P(B)}$`, R`$P(B)>0$`], [R`„megéri-e”`, R`$\sum x_ip_i$`, R`$\sum p_i=1$`]],
  pMeta: [
    { t: 3, pts: 3, hints: [R`Egy dobásnál a „nem hatos” valószínűsége $\frac56$; a dobások függetlenek.`], diag: [[R`Nem jutott eszembe a komplementer.`, "modszer"], [R`A négy dobás valószínűségét összeadtam szorzás helyett.`, "hibak"]] },
    { t: 5, pts: 4, hints: [R`$\binom{18}4=3060$ és $\binom{30}4=27\,405$.`], diag: [[R`Nem tudtam, hogyan számoljam a kiválasztásokat.`, "fogalmak"], [R`Nem a komplementerrel számoltam, és elakadtam.`, "modszer"], [R`Kombinációt rosszul számoltam.`, "hibak"]] },
    { t: 4, pts: 3, hints: [R`Rajzold le a pálcát mint egy 0-tól 100-ig tartó szakaszt, és jelöld be a jó törési helyeket.`], diag: [[R`Nem ismertem fel, hogy geometriai valószínűség.`, "modszer"], [R`Csak az egyik oldali kedvező szakaszt vettem.`, "peldak"]] },
    { t: 8, pts: 6, hints: [R`Rajzolj valószínűségi fát: beteg/egészséges, majd pozitív/negatív.`], diag: [[R`Nem tudtam, mi a feltételes valószínűség.`, "fogalmak"], [R`A „pozitív” teljes valószínűségét rosszul számoltam.`, "peldak"], [R`$P(A\mid B)$-t és $P(B\mid A)$-t összekevertem.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Egy 10 cm oldalú, négyzet alakú céltáblára dobunk; a találat helye a táblán egyenletesen véletlen. A tábla közepén egy 4 cm sugarú kör van. Mi a valószínűsége, hogy a körbe találunk?`,
      hints: [R`Geometriai valószínűség: a két terület aránya.`, R`A kör területe $4^2\pi=16\pi$, a négyzeté $100$.`],
      sol: R`$P=\frac{16\pi}{100}\approx0{,}503$. Ellenőrzés: a kör átmérője 8 cm < 10 cm, tehát belefér a táblába, és a valószínűség 0 és 1 közé esik ✓.`,
      diag: [[R`Nem tudtam, mi a geometriai valószínűség.`, "fogalmak"], [R`A kör területét rosszul számoltam.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Egy dobozban 3 piros és 2 fehér golyó van. Visszatevés nélkül addig húzunk, amíg pirosat nem húzunk. Add meg a húzások számának eloszlását és várható értékét!`,
      hints: [R`Legfeljebb hány húzás kell? (Csak 2 fehér golyó van.)`, R`$P(X=2)=P(\text{1. fehér})\cdot P(\text{2. piros}\mid\text{1. fehér})=\frac25\cdot\frac34$.`, R`$E(X)=1\cdot P(X=1)+2\cdot P(X=2)+3\cdot P(X=3)$.`],
      sol: R`$X$ értékei 1, 2, 3. $P(X=1)=\frac35$. $P(X=2)=\frac25\cdot\frac34=\frac3{10}$. $P(X=3)=\frac25\cdot\frac14\cdot1=\frac1{10}$. Ellenőrzés: $\frac6{10}+\frac3{10}+\frac1{10}=1$ ✓. Várható érték: $E(X)=1\cdot\frac35+2\cdot\frac3{10}+3\cdot\frac1{10}=0{,}6+0{,}6+0{,}3=1{,}5$.`,
      diag: [[R`Nem láttam, hogy legfeljebb 3 húzás kell.`, "peldak"], [R`A második húzásnál nem vettem figyelembe, hogy kevesebb golyó maradt.`, "hibak"], [R`Nem tudom, hogyan kell várható értéket számolni.`, "fogalmak"]] }
  ]
},

"eloszlasok": {
  learn: {
    aims: [R`felismerni, mikor binomiális (visszatevéses, független ismétléses) és mikor hipergeometriai (visszatevés nélküli) a modell;`, R`megérteni, honnan jön a $\binom nk$ és a $p^k(1-p)^{n-k}$ szorzat a binomiális képletben;`, R`megérteni, mit számolnak a kombinációk a hipergeometriai képletben;`, R`„pontosan”, „legfeljebb”, „legalább” típusú valószínűségeket kiszámolni;`, R`kiszámolni és értelmezni a várható értéket ($np$, illetve $n\frac MN$).`],
    exam: R`Emelt szinten szinte minden évben van olyan feladat, amelyben ismételt kísérletek vagy húzások valószínűségét kell kiszámolni. A pontok egy részét azért kapod, hogy megnevezed és indokolod a modellt (visszatevéses vagy sem), és felírod a képletet a konkrét számokkal.`
  },
  plain: R`<p>Mindkét eloszlás ugyanarra a kérdésre felel: <strong>ha többször próbálkozunk (vagy több elemet húzunk), mennyi a valószínűsége, hogy pontosan $k$ „siker” lesz?</strong></p><p>A különbség az, hogy a próbálkozások függetlenek-e. Ha minden próbálkozásnál ugyanaz a siker esélye (kosárdobás, kockadobás, visszatevéses húzás), akkor <strong>binomiális</strong> eloszlásról beszélünk. Ha egy véges dobozból húzunk, és a kihúzott elemet nem tesszük vissza, akkor minden húzás megváltoztatja a doboz összetételét – ez a <strong>hipergeometriai</strong> eloszlás.</p><p>A <strong>várható érték</strong> azt mondja meg, hány siker jön ki átlagosan, ha a kísérletsorozatot nagyon sokszor megismételjük. Nem kell, hogy ez az érték egyetlen kísérletsorozatban pontosan kijöjjön.</p>`,
  notation: [[R`$n$`, R`a kísérletek (dobások, húzások) száma`], [R`$k$`, R`a sikerek száma, amelynek a valószínűségét keressük ($0\le k\le n$)`], [R`$p$`, R`egy kísérletben a siker valószínűsége (binomiális modell)`], [R`$1-p$`, R`egy kísérletben a kudarc valószínűsége`], [R`$X$`, R`valószínűségi változó: a sikerek száma; $P(X=k)$ annak valószínűsége, hogy éppen $k$ siker lesz`], [R`$\binom nk$`, R`„$n$ alatt a $k$”: ahányféleképpen $n$ elemből $k$-t kiválaszthatunk, $\binom nk=\frac{n!}{k!\,(n-k)!}$`], [R`$N$, $M$`, R`hipergeometriai modellben: a dobozban lévő összes elem, illetve ebből a „jó” elemek száma`], [R`$E(X)$`, R`várható érték: binomiálisnál $np$, hipergeometriainál $n\cdot\frac MN$`]],
  choose: [
    [R`ugyanaz a kísérlet ismétlődik, egymástól függetlenül (dobás, lövés, kérdések tippelése)`, R`binomiális: $P(X=k)=\binom nk p^k(1-p)^{n-k}$`, R`a siker valószínűsége minden kísérletben ugyanaz a $p$`],
    [R`húzás <strong>visszatevéssel</strong>`, R`binomiális, $p=\frac MN$`, R`minden húzás előtt ugyanaz a doboz`],
    [R`húzás <strong>visszatevés nélkül</strong> egy véges dobozból (lottó, kártya, küldöttség)`, R`hipergeometriai: $P(X=k)=\frac{\binom Mk\binom{N-M}{n-k}}{\binom Nn}$`, R`a húzás sorrendje nem számít`],
    [R`nagyon nagy készletből kevés elemet választunk`, R`a hipergeometriai jól közelíthető binomiálissal, $p=\frac MN$`, R`csak ha a feladat megengedi a közelítést`],
    [R`„legalább egy”`, R`$1-P(X=0)$`, R`mindkét modellben`],
    [R`„legfeljebb $k$”, „legalább $k$”`, R`több tag összege, vagy a komplementer tagjainak összege`, R`válaszd a kevesebb tagot`]
  ],
  notWhen: [R`A binomiális képlet nem jó, ha a kísérletek nem függetlenek, vagy a siker valószínűsége közben változik (visszatevés nélküli húzás).`, R`A hipergeometriai képlet nem jó, ha visszatesszük az elemeket, vagy ha végtelen sok (folytonosan ismételhető) kísérletről van szó.`],
  steps: [
    [R`Döntsd el a modellt, és írd le az indoklást`, R`<p>Kérdezd meg: változik-e a siker valószínűsége a kísérletek során? Ha nem (független ismétlés, visszatevés): binomiális. Ha igen (visszatevés nélküli húzás véges dobozból): hipergeometriai. Az érettségin ezt egy mondattal le is kell írni.</p>`],
    [R`Azonosítsd a paramétereket`, R`<p>Binomiálisnál $n$ és $p$. Hipergeometriainál $N$ (összes elem), $M$ (jó elemek), $n$ (húzások). Mindkettőnél: mi számít „sikernek”, és hány sikert kérdeznek ($k$)?</p>`],
    [R`Fordítsd le a kérdést $X$ értékeire`, R`<p>„Pontosan 3” → $P(X=3)$. „Legfeljebb 2” → $P(X=0)+P(X=1)+P(X=2)$. „Legalább 1” → $1-P(X=0)$. „Legalább 2” → $1-P(X=0)-P(X=1)$, ha ez rövidebb.</p>`],
    [R`Írd fel a képletet a konkrét számokkal`, R`<p>Binomiális: $\binom nk$ adja, hányféle sorrendben jöhet ki a $k$ siker, $p^k$ a sikerek, $(1-p)^{n-k}$ a kudarcok valószínűsége. Hipergeometriai: a számláló megszámolja a kedvező kiválasztásokat, a nevező az összeset.</p>`],
    [R`Számolj, és kerekíts a végén`, R`<p>A binomiális együtthatót és a hatványokat külön számold ki, és csak a végeredményt kerekítsd (3-4 tizedesjegyre).</p>`],
    [R`Ellenőrizz és értelmezz`, R`<p>A valószínűség 0 és 1 közé esik? Kis esetben az összes $k$ valószínűsége kiadja az 1-et? A várható érték ($np$ vagy $n\frac MN$) közelében vannak a legvalószínűbb értékek?</p>`]
  ],
  exMeta: [
    { goal: R`(1) Annak valószínűsége, hogy 10 dobásból pontosan 3 sikerül. (2) A sikeres dobások várható száma.`,
      data: R`Egy dobás sikerének valószínűsége $p=0{,}3$, a kudarcé $1-p=0{,}7$. A dobások száma $n=10$, a kérdezett sikerszám $k=3$.`,
      why: R`A kosaras minden dobásnál ugyanakkora (30%) eséllyel talál, és a dobások nem befolyásolják egymást. Ez független kísérletek ismétlése, tehát a sikerek száma binomiális eloszlású.`,
      steps: [
        R`<strong>Egy konkrét sorrend valószínűsége.</strong> Nézzük például azt, hogy az első 3 dobás sikerül, a többi 7 nem: S S S K K K K K K K. A függetlenség miatt a valószínűségek összeszorozhatók: $$0{,}3\cdot0{,}3\cdot0{,}3\cdot0{,}7\cdot\ldots\cdot0{,}7=0{,}3^3\cdot0{,}7^7.$$ A 3 sikeres dobás $0{,}3^3$-t, a <strong>maradék 7 dobás</strong> (amelyek mind sikertelenek, hiszen pontosan 3 siker kell) $0{,}7^7$-t ad.`,
        R`<strong>Hány ilyen sorrend van?</strong> A 3 sikeres dobás bármelyik 3 helyen lehet a 10 közül (pl. S K S K K S K K K K is jó). A 10 dobás sorszámai közül 3-at kell kiválasztanunk a sikereknek; a sorrend a kiválasztáson belül nem számít. Ez $$\binom{10}{3}=\frac{10\cdot9\cdot8}{3\cdot2\cdot1}=120$$ lehetőség. Minden ilyen sorrend valószínűsége ugyanaz, $0{,}3^3\cdot0{,}7^7$, mert csak a tényezők sorrendje más.`,
        R`<strong>Összeadjuk a 120 egyforma tagot</strong> (ezek kizáró esetek): $$P(X=3)=\binom{10}{3}\cdot0{,}3^3\cdot0{,}7^7.$$`,
        R`<strong>Kiszámoljuk a tényezőket.</strong> $0{,}3^3=0{,}027$; $0{,}7^7=0{,}0823543$ (számológéppel: $0{,}7$, majd $x^y$, 7). Így $$P(X=3)=120\cdot0{,}027\cdot0{,}0823543=3{,}24\cdot0{,}0823543\approx0{,}2668.$$ Csak a végén kerekítünk: $\approx0{,}267$, azaz kb. 26,7%.`,
        R`<strong>Várható érték.</strong> Binomiális eloszlásnál $E(X)=np=10\cdot0{,}3=3$. Ez azt jelenti, hogy ha a kosaras nagyon sok 10-es sorozatot dob, akkor sorozatonként átlagosan 3 találata lesz. Egy konkrét sorozatban lehet több vagy kevesebb is – a 3 találat valószínűsége is csak kb. 27%.`
      ],
      check: R`Az eredmény 0 és 1 közé esik. A $k=3$ a várható érték, ezért ennek kell a legvalószínűbbnek lennie: valóban $P(X=2)\approx0{,}233$ és $P(X=4)\approx0{,}200$ is kisebb. (Kipróbálhatod a Tananyag ábráján is: $n=10$, $p=0{,}3$.)`,
      ans: R`$P(X=3)=\binom{10}3\cdot0{,}3^3\cdot0{,}7^7\approx0{,}267$; átlagosan 3 sikeres dobás várható.` },
    { goal: R`Annak valószínűsége, hogy az 5 megjátszott számból pontosan 2 lesz a kihúzottak között.`,
      data: R`$N=90$ szám, ebből $M=5$-öt húznak ki („jó” számok), a többi $N-M=85$ „rossz”. A szelvényen $n=5$ szám van, a kérdés $k=2$ találat.`,
      why: R`A lottóhúzás visszatevés nélküli (egy szám csak egyszer jöhet ki), és a sorrend nem számít. Ezért a hipergeometriai modellt használjuk: a kedvező kiválasztásokat osztjuk az összes kiválasztással.`,
      steps: [
        R`<strong>Összes eset.</strong> A 90 számból 5-öt $\binom{90}{5}=43\,949\,268$-féleképpen lehet kiválasztani. Mind egyformán valószínű.`,
        R`<strong>A 2 találat helye.</strong> A megjátszott 5 számból 2-nek kell a kihúzottak közül valónak lennie. Hogy melyik 2 kihúzott számot találjuk el, az $\binom{5}{2}=10$-féle lehet.`,
        R`<strong>A 3 nem talált szám.</strong> A szelvény másik 3 száma a 85 ki nem húzott szám közül való: $\binom{85}{3}=\frac{85\cdot84\cdot83}{6}=98\,770$-féle lehet.`,
        R`<strong>Kedvező esetek.</strong> A két választás függetlenül kombinálható, ezért szorzunk: $10\cdot98\,770=987\,700$.`,
        R`<strong>Valószínűség.</strong> $$P(X=2)=\frac{\binom52\binom{85}3}{\binom{90}5}=\frac{987\,700}{43\,949\,268}\approx0{,}0225.$$`
      ],
      check: R`A számláló két kiválasztásában a „felső” számok összege $5+85=90=N$, az „alsó” számoké $2+3=5=n$ – ez a hipergeometriai képlet szerkezeti ellenőrzése. A 0 találat ($\approx0{,}746$) és az 1 találat ($\approx0{,}230$) után a 2 találat már ritka, ami a lottónál várható.`,
      ans: R`Kb. 2,25%.` },
    { goal: R`A „pontosan egy piros” valószínűsége kétféle húzási módnál.`,
      data: R`4 piros, 6 fehér, $N=10$; $n=3$ húzás; siker: piros, $k=1$. Visszatevéssel $p=\frac4{10}=0{,}4$.`,
      why: R`A feladat éppen a két modell különbségét mutatja: (a) visszatevéssel a húzások függetlenek → binomiális; (b) visszatevés nélkül → hipergeometriai.`,
      steps: [
        R`(a) A piros helye a 3 húzás közül $\binom31=3$-féle lehet; a piros valószínűsége 0,4, a két fehéré $0{,}6^2$: $$P=\binom31\cdot0{,}4\cdot0{,}6^2=3\cdot0{,}4\cdot0{,}36=0{,}432.$$`,
        R`(b) A 4 pirosból 1-et $\binom41=4$-féleképpen, a 6 fehérből 2-t $\binom62=15$-féleképpen választhatunk; az összes 3 elemű kiválasztás $\binom{10}3=120$: $$P=\frac{\binom41\binom62}{\binom{10}3}=\frac{4\cdot15}{120}=0{,}5.$$`
      ],
      check: R`A várható pirosszám mindkét esetben $3\cdot0{,}4=1{,}2$; a különbség az eloszlás alakjában van. Visszatevés nélkül kevésbé szórnak az eredmények, ezért nagyobb a várható értékhez közeli $k=1$ valószínűsége ✓.`,
      ans: R`(a) $0{,}432$; (b) $0{,}5$.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Küldöttség – mit számolnak a kombinációk?",
      q: R`Egy 20 fős osztályban 8 lány és 12 fiú van. Sorsolással 5 fős küldöttséget választanak. Mi a valószínűsége, hogy a küldöttségben pontosan 2 lány lesz? És annak, hogy legalább egy lány lesz? Hány lány várható a küldöttségben?`,
      goal: R`$P(X=2)$ és $P(X\ge1)$, ahol $X$ a küldöttségbe került lányok száma; valamint $E(X)$.`,
      data: R`$N=20$, „jó” elem (lány) $M=8$, többi $N-M=12$; kiválasztunk $n=5$ főt; a sorrend nem számít, egy ember csak egyszer kerülhet be.`,
      why: R`Egy embert nem lehet kétszer kisorsolni, tehát visszatevés nélküli kiválasztás: hipergeometriai modell. A „legalább egy” miatt a második résznél a komplementert használjuk.`,
      steps: [
        R`<strong>Összes küldöttség:</strong> 20 emberből 5-öt $\binom{20}5=15\,504$-féleképpen választhatunk.`,
        R`<strong>Kedvező küldöttség:</strong> a 8 lányból 2-t $\binom82=28$-féleképpen, és <em>emellé</em> a 12 fiúból a maradék 3 helyre 3-at $\binom{12}3=220$-féleképpen. Minden lánypárhoz bármelyik fiúhármas társítható, ezért szorzunk: $28\cdot220=6160$.`,
        R`$P(X=2)=\dfrac{\binom82\binom{12}3}{\binom{20}5}=\dfrac{6160}{15\,504}\approx0{,}397$.`,
        R`<strong>Legalább egy lány</strong> = nem csupa fiú. Csupa fiú: $\binom{12}5=792$ küldöttség, így $$P(X\ge1)=1-\frac{792}{15\,504}\approx1-0{,}051=0{,}949.$$`,
        R`<strong>Várható érték:</strong> $E(X)=n\cdot\frac MN=5\cdot\frac8{20}=2$. Átlagosan 2 lány kerül a küldöttségbe – annyi, amennyi az osztálybeli arányukból ($40\%$) következik.`
      ],
      check: R`A számlálóban $8+12=20$ és $2+3=5$ ✓. A legvalószínűbb lányszámnak a várható érték (2) közelében kell lennie – a 0,397 valóban nagy érték.`,
      ans: R`$P(X=2)\approx0{,}397$; $P(X\ge1)\approx0{,}949$; átlagosan 2 lány várható.` }
  ],
  mistakeWhy: [
    [R`Visszatevés nélkül minden húzás után változik a doboz összetétele, így a siker valószínűsége nem állandó $p$ – a binomiális képlet feltétele nem teljesül.`, R`Mindig írd le: „visszatevés nélkül → hipergeometriai” vagy „független ismétlés → binomiális”.`],
    [R`$p^k(1-p)^{n-k}$ csak <em>egy</em> konkrét sorrend valószínűsége; a sikerek sokféle helyen lehetnek.`, R`Kérdezd meg: hány helyre kerülhet a $k$ siker az $n$ közül? Ez $\binom nk$, ezzel szorozni kell.`],
    [R`„Legalább 2” azt jelenti: 2 vagy 3 vagy … vagy $n$; egyetlen tag ennek csak egy része.`, R`Fordítsd le $X$ értékeire, és ha sok tag lenne, használd a komplementert: $1-P(X=0)-P(X=1)$.`]
  ],
  mistakesAdd: [[R`A hipergeometriai képlet számlálójában összeadod a két kombinációt szorzás helyett.`, R`A lányok és a fiúk kiválasztása egyszerre történik: minden lányválasztáshoz bármelyik fiúválasztás társulhat, ezért a lehetőségek száma szorzat.`, R`Gondolj az „és” szóra: lányokat választok <em>és</em> fiúkat → szorzás.`], [R`A várható értéket egész számra kerekíted, vagy azt hiszed, hogy mindig pontosan ennyi siker lesz.`, R`A várható érték sok ismétlés átlaga; lehet tört is (pl. $np=2{,}5$), és egy konkrét sorozatban eltérhet tőle.`, R`Úgy fogalmazz: „átlagosan … siker várható”.`]],
  sumTable: [[R`független ismétlés, visszatevés`, R`binomiális: $\binom nk p^k(1-p)^{n-k}$`, R`állandó $p$`], [R`visszatevés nélküli húzás`, R`hipergeometriai: $\frac{\binom Mk\binom{N-M}{n-k}}{\binom Nn}$`, R`véges doboz`], [R`„legalább egy”`, R`$1-P(X=0)$`, R`–`], [R`várható érték`, R`$np$, illetve $n\frac MN$`, R`átlagos érték`]],
  pMeta: [
    { t: 3, pts: 3, hints: [R`$\binom63=20$, és minden 6 hosszú fej–írás sorozat valószínűsége $\left(\frac12\right)^6=\frac1{64}$.`], diag: [[R`Nem ismertem fel a binomiális modellt.`, "modszer"], [R`Kihagytam a binomiális együtthatót.`, "hibak"], [R`Nem értem, honnan jön a $\binom nk$.`, "peldak", R`Az 1. példa 2. lépése magyarázza`]] },
    { t: 6, pts: 5, hints: [R`$n=20$, $p=0{,}05$; $P(X=1)=\binom{20}1\cdot0{,}05\cdot0{,}95^{19}$.`], diag: [[R`A „legfeljebb 1”-et csak egy taggal számoltam.`, "hibak"], [R`Nem tudtam a paramétereket ($n$, $p$).`, "modszer"], [R`A hatványokat rosszul számoltam ki.`, "peldak"]] },
    { t: 8, pts: 6, hints: [R`$P(X=0)=\frac{\binom80\binom{24}4}{\binom{32}4}$, $P(X=1)=\frac{\binom81\binom{24}3}{\binom{32}4}$.`], diag: [[R`Binomiálissal számoltam, pedig nincs visszatevés.`, "hibak"], [R`Nem tudtam, mit jelentenek a kombinációk.`, "peldak", R`Nézd meg a küldöttség példát`], [R`Nem jutott eszembe a komplementer.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 7, pts: 5, q: R`Egy 8 kérdéses tesztben minden kérdésnél 4 válasz közül pontosan egy jó. Valaki mindegyik kérdésnél véletlenszerűen tippel. Mi a valószínűsége, hogy legalább 6 jó válasza lesz? Hány jó válasz várható?`,
      hints: [R`Független tippek: binomiális, $n=8$, $p=\frac14$.`, R`„Legalább 6”: $P(X=6)+P(X=7)+P(X=8)$.`, R`$P(X=6)=\binom86\left(\frac14\right)^6\left(\frac34\right)^2=28\cdot\frac{9}{4^8}$.`],
      sol: R`Binomiális modell, $n=8$, $p=\frac14$, $1-p=\frac34$. Közös nevező $4^8=65\,536$. $P(X=6)=\binom86\cdot\frac{3^2}{4^8}=\frac{28\cdot9}{65\,536}=\frac{252}{65\,536}$; $P(X=7)=\binom87\cdot\frac{3}{4^8}=\frac{24}{65\,536}$; $P(X=8)=\frac1{65\,536}$. Összesen $\frac{277}{65\,536}\approx0{,}0042$, azaz kb. 0,4%. Várható érték: $np=8\cdot\frac14=2$ jó válasz.`,
      diag: [[R`Nem tudtam, hogy a „legalább 6” több tagot jelent.`, "modszer"], [R`A hatványokat nem jól párosítottam ($p^k$ és $(1-p)^{n-k}$).`, "peldak"], [R`Elfelejtettem a $\binom nk$ szorzót.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Egy 1000 darabos szállítmányban 50 hibás termék van. Véletlenszerűen kiválasztunk 10 terméket (visszatevés nélkül). (a) Mi a valószínűsége, hogy egyik sem hibás? (b) Számold ki ugyanezt binomiális közelítéssel is, és hasonlítsd össze! (c) Hány hibás termék várható a mintában?`,
      hints: [R`(a) Hipergeometriai: $\frac{\binom{950}{10}}{\binom{1000}{10}}$ – írd fel szorzatként: $\frac{950}{1000}\cdot\frac{949}{999}\cdot\ldots\cdot\frac{941}{991}$.`, R`(b) $p=\frac{50}{1000}=0{,}05$, $P(X=0)=0{,}95^{10}$.`],
      sol: R`(a) $P=\frac{\binom{950}{10}}{\binom{1000}{10}}=\frac{950}{1000}\cdot\frac{949}{999}\cdots\frac{941}{991}\approx0{,}5973$. (b) $0{,}95^{10}\approx0{,}5987$. A két érték csak a harmadik tizedesjegyben tér el, mert a minta (10) a sokasághoz (1000) képest kicsi: egy-egy húzás alig változtat az arányon. (c) $E(X)=n\cdot\frac MN=10\cdot\frac{50}{1000}=0{,}5$ – átlagosan fél hibás termék, azaz két mintából átlagosan egyben lesz egy.`,
      diag: [[R`Nem tudtam a hipergeometriai képletet kiszámolni nagy számokkal.`, "peldak"], [R`Nem értem, miért lehet közelíteni binomiálissal.`, "modszer"], [R`A várható érték nem egész, és ez összezavart.`, "hibak"]] }
  ],
  selfAdd: [[R`Mit jelent a binomiális képletben a $\binom nk$ tényező?`, R`Ahányféleképpen a $k$ sikeres kísérlet helye kiválasztható az $n$ kísérlet közül. Mindegyik sorrend valószínűsége $p^k(1-p)^{n-k}$.`], [R`Mit számol a $\binom Mk\binom{N-M}{n-k}$ szorzat?`, R`A kedvező kiválasztásokat: $k$ jó elemet az $M$ jó közül és $n-k$ rosszat az $N-M$ rossz közül; minden párosítás egy-egy kedvező eset.`]]
}

});
})();


;

/* Képletkártyák kiegészítése: mit jelentenek a jelölések, és egy rövid alkalmazás számokkal.
   Kulcs: leckeazonosító:kártya sorszáma (0-tól). A kártya szövege a leckefájlban marad változatlan. */
window.FORMULA_NOTES = (function () {
  const R = String.raw;
  return {
    "halmazok:0": [R`$|A|$ az $A$ halmaz elemeinek száma, $A\cap B$ a közös elemek halmaza.`, R`$A=\{1;2;3;4\}$, $B=\{3;4;5\}$: $|A\cup B|=4+3-2=5$.`],
    "halmazok:1": [R`Az egyes halmazok elemszámát összeadjuk, a páronkénti metszeteket levonjuk, a hármas metszetet visszaadjuk.`, R`Egy mindhárom halmazban lévő elem $3-3+1=1$-szer számolódik.`],
    "halmazok:2": [R`A felülvonás a komplementer: az alaphalmaz azon elemei, amelyek nincsenek a halmazban.`, R`$H=\{1;\dots;6\}$, $A=\{1;2\}$, $B=\{2;3\}$: $\overline{A\cup B}=\{4;5;6\}=\overline A\cap\overline B$.`],
    "halmazok:3": [R`$A\setminus B$: azok az elemek, amelyek $A$-ban benne vannak, $B$-ben nincsenek.`, R`$A=\{1;2;3\}$, $B=\{2;4\}$: $A\setminus B=\{1;3\}$.`],
    "kombinatorika:0": [R`$n!=1\cdot2\cdots n$, $n$ különböző elem összes sorrendje.`, R`5 könyv sorba rakása: $5!=120$-féle.`],
    "kombinatorika:1": [R`$n$ elem, amelyek között $k_1, k_2,\dots$ darab egyforma van.`, R`Az ANNA betűi: $\dfrac{4!}{2!\,2!}=6$ sorrend.`],
    "kombinatorika:2": [R`$n$ különböző elemből $k$-t választunk, és a sorrend számít; ismétlés nincs.`, R`10 futóból az első három hely: $\dfrac{10!}{7!}=10\cdot9\cdot8=720$.`],
    "kombinatorika:3": [R`$n$-féle elemből $k$ helyre, ismétlés megengedett, a sorrend számít.`, R`Két kockával dobva a dobáspárok száma: $6^2=36$.`],
    "kombinatorika:4": [R`„$n$ alatt a $k$”: $n$ elemből $k$ kiválasztása, a sorrend nem számít.`, R`$\dbinom52=\dfrac{5!}{2!\,3!}=10$ kétfős csapat 5 emberből.`],
    "binomialis-tetel:0": [R`$\binom nk$ a binomiális együttható; a $(k+1)$-edik tagban (a $k$ indexű tagban) $a$ kitevője $n-k$, $b$ kitevője $k$.`, R`$(a+b)^3=a^3+3a^2b+3ab^2+b^3$.`],
    "binomialis-tetel:1": [R`A Pascal-háromszögben minden szám a fölötte álló két szám összege.`, R`$\dbinom42+\dbinom43=6+4=10=\dbinom53$.`],
    "binomialis-tetel:2": [R`Az $n$-edik sor (a csúcs a 0. sor) számainak összege.`, R`$1+4+6+4+1=16=2^4$.`],
    "binomialis-tetel:3": [R`$k$ elem kiválasztása ugyanaz, mint a kimaradó $n-k$ elem kiválasztása.`, R`$\dbinom{10}{8}=\dbinom{10}{2}=45$.`],
    "grafok:0": [R`$\deg(v)$ a $v$ pont fokszáma, $|E|$ az élek száma; minden él két fokszámot ad.`, R`Fokszámok $3;2;2;1$: összegük 8, tehát 4 él van.`],
    "grafok:1": [R`Minden pont minden másikkal össze van kötve; ez $\binom n2$.`, R`$n=6$: $\dfrac{6\cdot5}2=15$ él.`],
    "grafok:2": [R`A fa összefüggő és körmentes gráf.`, R`12 pontú fának 11 éle van.`],
    "arany-szazalek:0": [R`$k$ az arányossági tényező; a két mennyiség hányadosa állandó.`, R`3 kg alma 900 Ft, akkor $k=300$, és 5 kg ára $300\cdot5=1500$ Ft.`],
    "arany-szazalek:1": [R`A két mennyiség szorzata állandó: ha az egyik kétszeres, a másik a fele.`, R`A $k$ itt az összes munka, például munkásnapban mérve.`],
    "arany-szazalek:2": [R`$p$ a százalékláb; csökkenésnél $1-\frac p{100}$.`, R`$20\%$-os emelés szorzója $1{,}2$; $15\%$-os csökkenésé $0{,}85$.`],
    "arany-szazalek:3": [R`$É$ a százalékérték, $A$ az alap, $p$ a százalékláb.`, R`$45\,000$ Ft $15\%$-a: $45\,000\cdot\dfrac{15}{100}=6750$ Ft.`],
    "arany-szazalek:4": [R`A szorzás tagonként végezhető el egy összegen.`, R`$3(x+4)=3x+12$.`],
    "oszthatosag:1": [R`$p_i$ a prímtényezők, $\alpha_i$ a kitevőik.`, R`$84=2^2\cdot3\cdot7$: $(2+1)(1+1)(1+1)=12$ osztó.`],
    "oszthatosag:2": [R`$(a;b)$ a legnagyobb közös osztó, $[a;b]$ a legkisebb közös többszörös.`, R`$(72;60)=12$, $[72;60]=360$, és $12\cdot360=4320=72\cdot60$.`],
    "szamrendszerek:0": [R`$a_i$ a számjegyek, $n$ a számrendszer alapja.`, R`$2304_5=2\cdot125+3\cdot25+0\cdot5+4=329$.`],
    "szamrendszerek:2": [R`Az $n$ alapú számrendszerben a $1000$ az alap harmadik hatványa.`, R`$1000_2=8$, $1000_5=125$.`],
    "szamhalmazok:0": [R`$p$ egész, $q$ nem nulla egész.`, R`$0{,}25=\dfrac14$, $-3=\dfrac{-3}{1}$.`],
    "szamhalmazok:1": [R`$|a|$ az $a$ távolsága a 0-tól a számegyenesen.`, R`$|-5|=5$, $|\sqrt5-3|=3-\sqrt5$.`],
    "szamhalmazok:2": [R`$a$ az együttható, $k$ egész kitevő.`, R`$0{,}0042=4{,}2\cdot10^{-3}$.`],
    "hatvany-gyok:0": [R`$a$ az alap; a negatív kitevő reciprokot, a törtkitevő gyököt jelent.`, R`$5^0=1$, $2^{-3}=\dfrac18$.`],
    "hatvany-gyok:1": [R`Azonos alapú hatványoknál a kitevőkkel számolunk.`, R`$2^3\cdot2^4=2^7=128$, $(3^2)^3=3^6=729$.`],
    "hatvany-gyok:2": [R`A négyzetgyök mindig nemnegatív, ezért abszolútérték kell.`, R`$\sqrt{(-3)^2}=\sqrt9=3=|-3|$.`],
    "hatvany-gyok:3": [R`A gyökkitevők összeszorzódnak.`, R`$\sqrt{\sqrt[3]{64}}=\sqrt[6]{64}=2$.`],
    "logaritmus:0": [R`$\log_ab$ az a kitevő, amelyre $a$-t emelve $b$-t kapunk.`, R`$\lg1000=3$, mert $10^3=1000$.`],
    "logaritmus:1": [R`Szorzat logaritmusa a logaritmusok összege ($x,y>0$).`, R`$\lg2+\lg5=\lg10=1$.`],
    "logaritmus:2": [R`Hányados logaritmusa a logaritmusok különbsége ($x,y>0$).`, R`$\lg 500-\lg 5=\lg 100=2$.`],
    "logaritmus:3": [R`A kitevő szorzóként kihozható ($x>0$).`, R`$\log_3 81=\log_3 3^4=4\log_3 3=4$.`],
    "logaritmus:4": [R`$c$ tetszőleges új alap (pl. 10); így a számológép $\lg$ gombjával számolhatsz.`, R`$\log_8 2=\dfrac{\lg2}{\lg8}=\dfrac13$.`],
    "algebrai-kifejezesek:0": [R`Két tag összegének (különbségének) négyzete.`, R`$x^2-6x+9=(x-3)^2$.`],
    "algebrai-kifejezesek:1": [R`Két négyzet különbsége szorzattá alakítható.`, R`$4x^2-25=(2x-5)(2x+5)$.`],
    "algebrai-kifejezesek:2": [R`Két köb különbsége és összege.`, R`$x^3-8=(x-2)(x^2+2x+4)$.`],
    "algebrai-kifejezesek:3": [R`Minden pozitív egész $n$-re kiemelhető az $a-b$ tényező.`, R`$5^3-2^3=117$ osztható $5-2=3$-mal.`],
    "egyenlet-alapok:3": [R`Egy szorzat pontosan akkor nulla, ha legalább egy tényezője nulla.`, R`$x(x-5)=0$, így $x=0$ vagy $x=5$.`],
    "linearis:0": [R`$a$ az ismeretlen együtthatója, $b$ a jobb oldal.`, R`$3x=12$: $x=4$; $0\cdot x=5$: nincs megoldás.`],
    "masodfoku:0": [R`$a,b,c$ az $ax^2+bx+c=0$ ($a\ne0$) egyenlet együtthatói; $b^2-4ac$ a diszkrimináns.`, R`$x^2+3x-10=0$: $x_{1,2}=\dfrac{-3\pm7}2$, azaz $2$ és $-5$.`],
    "masodfoku:1": [R`$D=b^2-4ac$; az előjele dönti el a valós gyökök számát.`, R`$x^2+6x+9=0$: $D=36-36=0$, egy (kétszeres) gyök.`],
    "masodfoku:2": [R`$x_1, x_2$ az $ax^2+bx+c=0$ gyökei.`, R`$x^2-7x+10=0$: $x_1+x_2=7$, $x_1x_2=10$ (a gyökök 2 és 5).`],
    "masodfoku:3": [R`$x_1, x_2$ a gyökök, $a$ a főegyüttható.`, R`$x^2-7x+10=(x-2)(x-5)$.`],
    "masodfoku:4": [R`A gyökök négyzetösszege a gyökök kiszámítása nélkül.`, R`$x_1+x_2=7$, $x_1x_2=10$: $49-20=29$.`],
    "magasabb-gyokos:0": [R`A gyök alatti kifejezés és a gyök értéke is nemnegatív.`, R`$\sqrt x=-2$-nek nincs megoldása, mert a jobb oldal negatív.`],
    "magasabb-gyokos:1": [R`Az abszolútérték-jelet az előjel szerint két esetre bontjuk.`, R`$|2x-3|=x+1$: $x\ge1{,}5$-re $x=4$, $x<1{,}5$-re $x=\frac23$.`],
    "magasabb-gyokos:2": [R`Csak páros kitevők szerepelnek; $t=x^2$ új ismeretlen.`, R`$x^4-10x^2+9=0$: $t=1$ vagy $t=9$, így $x\in\{-3;-1;1;3\}$.`],
    "exp-log-egyenletek:0": [R`Azonos alapú hatványok pontosan akkor egyenlők, ha a kitevők egyenlők.`, R`$5^{2x-1}=5^3$, tehát $2x-1=3$, $x=2$.`],
    "exp-log-egyenletek:1": [R`$\lg$ a 10-es alapú logaritmus.`, R`$2^x=12$: $x=\dfrac{\lg12}{\lg2}\approx3{,}585$.`],
    "exp-log-egyenletek:2": [R`$N_0$ a kezdeti érték, $q$ az időegységenkénti szorzó, $t$ az idő.`, R`Évi $5\%$-os növekedés: $q=1{,}05$; 10 év után $N_0\cdot1{,}05^{10}\approx1{,}63\,N_0$.`],
    "exp-log-egyenletek:3": [R`$T$ a felezési idő; $T$ idő alatt a mennyiség a felére csökken.`, R`$T=5730$ év, $t=11\,460$ év: $N=N_0\cdot\left(\frac12\right)^2=\frac{N_0}4$.`],
    "trig-egyenletek:0": [R`$\alpha$ egy megoldás (pl. $\alpha=\arcsin a$), $k$ tetszőleges egész.`, R`$\sin x=\frac{\sqrt2}2$: $x=\frac\pi4+2k\pi$ vagy $x=\frac{3\pi}4+2k\pi$.`],
    "trig-egyenletek:1": [R`$\alpha$ egy megoldás a $[0;\pi]$ intervallumból, $k$ egész.`, R`$\cos x=\frac12$: $x=\pm\frac\pi3+2k\pi$.`],
    "trig-egyenletek:2": [R`A tangens periódusa $\pi$, ezért itt $k\pi$ szerepel.`, R`$\mathrm{tg}\,x=\sqrt3$: $x=\frac\pi3+k\pi$.`],
    "trig-egyenletek:3": [R`Mindig azt az alakot válaszd, amelyben csak egyféle szögfüggvény marad.`, R`$\cos2x=\sin x$ esetén $1-2\sin^2x=\sin x$.`],
    "egyenlotlensegek:0": [R`$x_1<x_2$ a gyökök; felfelé nyíló parabola a gyökökön kívül pozitív.`, R`$x^2-x-6>0$: $x<-2$ vagy $x>3$.`],
    "egyenlotlensegek:1": [R`Az $x$ távolsága az $a$ ponttól kisebb $r$-nél.`, R`$|x-2|<3$: $-1<x<5$.`],
    "egyenlotlensegek:2": [R`Ha az alap 0 és 1 közé esik, a függvény csökken, a reláció megfordul.`, R`$\left(\frac12\right)^x>\left(\frac12\right)^3$: $x<3$.`],
    "kozepertekek:0": [R`$\frac{a+b}2$ a számtani, $\sqrt{ab}$ a mértani közép; egyenlőség csak $a=b$-nél.`, R`$a=4$, $b=9$: $6{,}5\ge6$.`],
    "kozepertekek:1": [R`$a,b>0$; átlagsebességnél használjuk.`, R`$30$ és $60$ km/h: $\dfrac{2\cdot30\cdot60}{90}=40$ km/h.`],
    "kozepertekek:2": [R`A négyzetek átlagának gyöke.`, R`$a=1$, $b=7$: $\sqrt{\dfrac{1+49}2}=5$.`],
    "kozepertekek:3": [R`$H$ harmonikus, $G$ mértani, $A$ számtani, $Q$ négyzetes közép.`, R`$1$ és $7$: $1{,}75\le\sqrt7\le4\le5$.`],
    "fuggveny-fogalom:3": [R`Előbb $g$-t alkalmazzuk, aztán az eredményre $f$-et.`, R`$f(x)=2x$, $g(x)=x+3$: $(f\circ g)(x)=2x+6$.`],
    "fuggveny-fogalom:4": [R`$D_f$ az értelmezési tartomány, $R_f$ a felvett értékek halmaza.`, R`$f(x)=x^2$, $D_f=\mathbb{R}$: $R_f=[0;\infty[$.`],
    "alapfuggvenyek:0": [R`$a,b$ az $ax^2+bx+c$ együtthatói; a csúcs $y$-koordinátája $f(x_0)$.`, R`$x^2-6x+5$: $x_0=3$, csúcs $(3;-4)$.`],
    "alapfuggvenyek:1": [R`$D$ az értelmezési tartomány, $R$ az értékkészlet ($a>0$, $a\ne1$).`, R`$2^x$ minden értéke pozitív, és $2^0=1$.`],
    "alapfuggvenyek:2": [R`A $\log_ax$ az $a^x$ inverze, ezért $D$ és $R$ helyet cserél.`, R`$\log_2 1=0$, $\log_2 8=3$.`],
    "alapfuggvenyek:3": [R`A tangens ott nem értelmezett, ahol a koszinusz 0.`, R`$\mathrm{tg}\,\frac\pi4=1$, de $\mathrm{tg}\,\frac\pi2$ nem értelmezett.`],
    "alapfuggvenyek:4": [R`$k$ tetszőleges egész szám.`, R`$\sin0=\sin\pi=\sin2\pi=0$.`],
    "transzformaciok:3": [R`$a$ a belső szorzó; nagyobb $|a|$ esetén sűrűbb hullám.`, R`$\sin(3x)$ periódusa $\dfrac{2\pi}3$.`],
    "fuggveny-jellemzes:0": [R`Az ellentett helyen ugyanaz az érték.`, R`$f(x)=x^4$: $f(-x)=x^4=f(x)$.`],
    "fuggveny-jellemzes:1": [R`Az ellentett helyen az ellentett érték.`, R`$f(x)=\frac1x$: $f(-x)=-\frac1x=-f(x)$.`],
    "fuggveny-jellemzes:3": [R`$p$ a periódus (pozitív szám).`, R`$\sin(x+2\pi)=\sin x$, a periódus $2\pi$.`],
    "sorozatok:0": [R`$A$ a határérték, $\varepsilon$ tetszőleges pozitív hibakorlát, $N$ a küszöbindex.`, R`$a_n=2-\frac1{n+1}$, $\varepsilon=0{,}01$: $N=99$ jó küszöbindex.`],
    "sorozatok:1": [R`$q$ rögzített szám, $n\to\infty$.`, R`$\left(\frac23\right)^{10}\approx0{,}017$, egyre közelebb a 0-hoz.`],
    "sorozatok:2": [R`$A$ és $B$ a két sorozat határértéke, $B\ne0$.`, R`$\dfrac{4n+1}{2n-3}\to\dfrac42=2$.`],
    "sorozatok:3": [R`Minden tag nagyobb az előzőnél.`, R`$a_n=2n+1$: $3;5;7;\dots$`],
    "szamtani-mertani:0": [R`$a_1$ az első tag, $d$ a különbség (differencia), $n$ a tag sorszáma.`, R`$a_1=5$, $d=3$: $a_{10}=5+9\cdot3=32$.`],
    "szamtani-mertani:1": [R`$S_n$ az első $n$ tag összege, $a_n$ az $n$-edik tag.`, R`$a_1=5$, $a_{10}=32$: $S_{10}=\dfrac{5+32}2\cdot10=185$.`],
    "szamtani-mertani:2": [R`$a_1$ az első tag, $q$ a hányados ($a_1\ne0$, $q\ne0$).`, R`$a_1=4$, $q=\frac52$: $a_3=4\cdot\frac{25}4=25$.`],
    "szamtani-mertani:3": [R`$S_n$ az első $n$ tag összege; $q=1$-re $S_n=na_1$.`, R`$a_1=1$, $q=3$: $S_9=\dfrac{3^9-1}2=9841$.`],
    "szamtani-mertani:4": [R`A hányados csak nem nulla tagokkal értelmezhető.`, R`$3;0;0;\dots$ nem mértani sorozat.`],
    "vegtelen-sor:0": [R`$a_1$ az első tag, $q$ a hányados; csak $|q|<1$ esetén konvergens.`, R`$1+\frac12+\frac14+\dots=\dfrac1{1-\frac12}=2$.`],
    "penzugy:0": [R`$t_0$ a kezdőtőke, $p$ az éves kamatláb, $n$ az évek száma.`, R`$500\,000\cdot1{,}1^2=605\,000$ Ft.`],
    "penzugy:1": [R`$a$ az évenkénti befizetés, $q=1+\frac p{100}$, $n$ a befizetések száma.`, R`$a=100\,000$, $q=1{,}1$, $n=2$: $S=100\,000\cdot1{,}1\cdot\dfrac{1{,}21-1}{0{,}1}=231\,000$ Ft.`],
    "penzugy:2": [R`$H$ a hitel összege, $q$ a havi kamattényező, $n$ a részletek száma.`, R`$H=210\,000$, $q=1{,}1$, $n=2$: $r=210\,000\cdot\dfrac{1{,}21\cdot0{,}1}{0{,}21}=121\,000$ Ft.`],
    "hatarertek:0": [R`A határérték létezik, és megegyezik a helyettesítési értékkel.`, R`$f(x)=x^2+1$: $\lim\limits_{x\to0}f(x)=1=f(0)$.`],
    "hatarertek:1": [R`$A$ véges szám, amelyhez a függvény a végtelenben közelít.`, R`$\dfrac{2x-5}{x+1}\to2$, ha $x\to\infty$: aszimptota $y=2$.`],
    "hatarertek:2": [R`Jobbról közelítve a 0-hoz a tört korlátlanul nő.`, R`$\frac1{0{,}001}=1000$, $\frac1{0{,}000001}=10^6$.`],
    "derivalt:0": [R`$f'(a)$ az érintő meredeksége az $a$ helyen; a tört a szelő meredeksége.`, R`$f(x)=x^2$, $a=1$: $\dfrac{x^2-1}{x-1}=x+1\to2$.`],
    "derivalt:1": [R`$f'$, $g'$ a két függvény deriváltja.`, R`$(x\cos x)'=\cos x-x\sin x$.`],
    "derivalt:2": [R`A számlálóban „deriváltszor nevező mínusz számlálószor derivált”.`, R`$\left(\dfrac1{x+1}\right)'=-\dfrac1{(x+1)^2}$.`],
    "derivalt:3": [R`A külső függvény deriváltját a belső helyen vesszük, és szorozzuk a belső deriváltjával.`, R`$(\sin3x^2)'=\cos(3x^2)\cdot6x$.`],
    "derivalt:4": [R`$x$ radiánban értendő.`, R`$(2\sin x)'=2\cos x$.`],
    "fuggvenyvizsgalat:0": [R`$(a;f(a))$ az érintési pont, $f'(a)$ a meredekség.`, R`$f(x)=x^2$, $a=1$: $y=2x-1$.`],
    "fuggvenyvizsgalat:2": [R`$f''$ a második derivált.`, R`$f(x)=x^3$: $f''(x)=6x$, $x>0$-ra konvex.`],
    "integral:0": [R`$F$ az $f$ egy primitív függvénye, $a$ és $b$ a határok.`, R`$\displaystyle\int_0^1x^2\,dx=\frac13$.`],
    "integral:1": [R`$C$ tetszőleges konstans; $n\ne-1$.`, R`$\displaystyle\int x^3\,dx=\frac{x^4}4+C$.`],
    "integral:2": [R`$C$ tetszőleges konstans.`, R`$\displaystyle\int_0^{\frac\pi2}\cos x\,dx=[\sin x]_0^{\frac\pi2}=1$.`],
    "terelemek:2": [R`$d$ a szakasz hossza, $\alpha$ a szakasz és a sík hajlásszöge.`, R`$6\cdot\cos60^\circ=3$ cm.`],
    "egybevagosag:3": [R`Az $(x;y)$ pont képe pozitív irányú $90^\circ$-os forgatásnál.`, R`$(1;4)\mapsto(-4;1)$.`],
    "hasonlosag:0": [R`$\lambda$ a hasonlóság aránya (a megfelelő szakaszok aránya).`, R`$\lambda=3$: a terület $9$-szeres.`],
    "hasonlosag:1": [R`$\lambda$ a hasonlóság aránya.`, R`$\lambda=2$: a térfogat $8$-szoros.`],
    "hasonlosag:2": [R`$CD$ a $C$ csúcsnál lévő belső szögfelező, $D$ az $AB$ oldalon van.`, R`$AC=6$, $BC=4$, $AB=5$: $AD=3$, $DB=2$.`],
    "hasonlosag:4": [R`$O$ a középpont, $\lambda$ az arány; $P'$ a $P$ képe.`, R`$\lambda=2$: minden pont kétszer olyan messze kerül $O$-tól.`],
    "haromszogek:0": [R`$a,b$ a befogók, $c$ az átfogó.`, R`$5^2+12^2=169=13^2$.`],
    "haromszogek:1": [R`$m$ az átfogóhoz tartozó magasság, $p,q$ az átfogó két szelete.`, R`$p=4$, $q=9$: $m=\sqrt{36}=6$.`],
    "haromszogek:2": [R`$p$ az $a$ befogó vetülete az átfogón.`, R`$c=5$, $a=3$: $p=\dfrac95=1{,}8$.`],
    "haromszogek:4": [R`$a,b$ befogók, $c$ átfogó.`, R`$6;8;10$: $r=\dfrac{6+8-10}2=2$.`],
    "negyszog-sokszog:0": [R`$n$ a csúcsok száma; minden csúcsból $n-3$ átló indul.`, R`$n=12$: $\dfrac{12\cdot9}2=54$ átló.`],
    "negyszog-sokszog:1": [R`$n$ az oldalak száma.`, R`Hatszög: $4\cdot180^\circ=720^\circ$.`],
    "negyszog-sokszog:3": [R`$a,b,c,d$ a négyszög oldalai sorban.`, R`$4;6;8;6$: $4+8=6+6$.`],
    "kor-geometria:2": [R`$\alpha^\circ$ a szög fokban, $\alpha_{rad}$ radiánban.`, R`$60^\circ=60\cdot\dfrac\pi{180}=\dfrac\pi3$.`],
    "kor-geometria:3": [R`$r$ a sugár, $\alpha$ a középponti szög radiánban.`, R`$r=2$, $\alpha=\pi$: $i=2\pi$, $t=2\pi$.`],
    "vektorok:0": [R`$|\vec a|$ a vektor hossza, $\gamma$ a két vektor szöge.`, R`$|\vec a|=2$, $|\vec b|=3$, $\gamma=60^\circ$: $2\cdot3\cdot\frac12=3$.`],
    "vektorok:1": [R`$\vec a(a_1;a_2)$ és $\vec b(b_1;b_2)$ koordinátái.`, R`$(2;1)\cdot(1;3)=2+3=5$.`],
    "vektorok:2": [R`$a_1, a_2$ a vektor koordinátái.`, R`$|(6;8)|=\sqrt{36+64}=10$.`],
    "vektorok:3": [R`Pozitív (az óramutatóval ellentétes) irányú forgatás.`, R`$(1;2)\mapsto(-2;1)$.`],
    "szogfuggvenyek:0": [R`Bármely $\alpha$ szögre igaz.`, R`$\sin\alpha=\frac35$ esetén $\cos^2\alpha=1-\frac9{25}=\frac{16}{25}$.`],
    "szogfuggvenyek:1": [R`$180^\circ-\alpha$ az $\alpha$ kiegészítő szöge.`, R`$\sin150^\circ=\sin30^\circ=\frac12$, $\cos150^\circ=-\frac{\sqrt3}2$.`],
    "szogfuggvenyek:2": [R`Addíciós tétel a szinuszra.`, R`$\sin105^\circ=\sin(60^\circ+45^\circ)=\dfrac{\sqrt6+\sqrt2}4$.`],
    "szogfuggvenyek:3": [R`Addíciós tétel a koszinuszra.`, R`$\cos90^\circ=\cos(60^\circ+30^\circ)=\frac14\sqrt3-\frac14\sqrt3=0$.`],
    "sin-cos-tetel:0": [R`$a,b,c$ az oldalak, $\alpha,\beta,\gamma$ a szemközti szögek, $R$ a körülírt kör sugara.`, R`$a=10$, $\alpha=30^\circ$: $2R=\dfrac{10}{0{,}5}=20$.`],
    "sin-cos-tetel:1": [R`$\gamma$ a $c$ oldallal szemközti szög.`, R`$a=3$, $b=5$, $\gamma=120^\circ$: $c^2=9+25+15=49$, $c=7$.`],
    "sin-cos-tetel:2": [R`Három oldalból a szög; a koszinusz egyértelműen megadja a szöget.`, R`$3;5;7$: $\cos\gamma=\dfrac{9+25-49}{30}=-\dfrac12$.`],
    "koord-pont-egyenes:0": [R`$(x_1;y_1)$ és $(x_2;y_2)$ a két pont.`, R`$A(0;0)$, $B(3;4)$: $\sqrt{9+16}=5$.`],
    "koord-pont-egyenes:1": [R`A három csúcs koordinátáinak átlaga.`, R`$(0;0)$, $(6;0)$, $(0;3)$: $S(2;1)$.`],
    "koord-pont-egyenes:2": [R`$(A;B)$ a normálvektor, $(x_0;y_0)$ az egyenes egy pontja.`, R`$\vec n(1;2)$, $P(3;1)$: $x+2y=5$.`],
    "koord-pont-egyenes:3": [R`$m_1, m_2$ a két egyenes meredeksége.`, R`$m_1=3$, a rá merőleges egyenesé $m_2=-\frac13$.`],
    "koord-pont-egyenes:4": [R`$A, B$ a szakasz végpontjainak koordinátái.`, R`$A(0;0)$, $B(6;3)$: $(2;1)$.`],
    "koord-kor-parabola:0": [R`$(u;v)$ a középpont, $r$ a sugár.`, R`$C(0;1)$, $r=2$: $x^2+(y-1)^2=4$.`],
    "koord-kor-parabola:2": [R`$p$ a fókusz és a vezéregyenes távolsága.`, R`$x^2=4y$: $p=2$, $F(0;1)$, vezéregyenes $y=-1$.`],
    "koord-kor-parabola:3": [R`$d$ a középpontok távolsága, $r_1, r_2$ a sugarak.`, R`$r_1=3$, $r_2=5$, $d=8$: kívülről érintik egymást.`],
    "terulet:0": [R`$a,b,c$ az oldalak, $s=\frac{a+b+c}2$ a fél kerület.`, R`$3;4;5$: $s=6$, $t=\sqrt{6\cdot3\cdot2\cdot1}=6$.`],
    "terulet:1": [R`$s$ a fél kerület, $r$ a beírt kör sugara.`, R`$t=6$, $s=6$: $r=1$.`],
    "terulet:2": [R`$a,b$ két oldal, $\gamma$ a közbezárt szögük.`, R`$a=8$, $b=11$, $\gamma=130^\circ$: $t\approx33{,}71$.`],
    "terulet:3": [R`$a,c$ a párhuzamos oldalak, $m$ a magasság.`, R`$a=14$, $c=6$, $m=3$: $t=30$.`],
    "terulet:4": [R`$r$ a sugár, $\alpha$ a középponti szög fokban (itt $\alpha\le180^\circ$).`, R`$r=2$, $\alpha=90^\circ$: $\pi-2\approx1{,}14$.`],
    "terfogat:0": [R`$T$ az alaplap területe, $m$ a magasság.`, R`$T=100$, $m\approx10{,}91$: $V\approx363{,}6$.`],
    "terfogat:1": [R`$r$ a gömb sugara.`, R`$r=3$: $V=36\pi$, $A=36\pi$.`],
    "terfogat:2": [R`$r$ az alapkör sugara, $a$ az alkotó.`, R`$r=5$, $a=13$: $25\pi+65\pi=90\pi$.`],
    "terfogat:3": [R`$T$ és $t$ a két alaplap területe, $m$ a magasság.`, R`$T=16$, $t=4$, $m=3$: $V=1\cdot(16+8+4)=28$.`],
    "terfogat:4": [R`$R, r$ a két alapkör sugara, $m$ a magasság.`, R`$R=2$, $r=1$, $m=3$: $V=7\pi$.`],
    "stat-abrazolas:0": [R`Egy érték előfordulásainak aránya az összes adathoz.`, R`30 dobásból 7 hatos: $\dfrac7{30}\approx0{,}233$.`],
    "stat-abrazolas:1": [R`$k$ a kategória gyakorisága, $n$ az adatok száma.`, R`20 tanulóból 5: $\dfrac5{20}\cdot360^\circ=90^\circ$.`],
    "stat-mutatok:0": [R`$x_i$ az adatok, $\bar x$ az átlaguk, $n$ az adatok száma.`, R`$2;4;6$: $\bar x=4$, $\sigma=\sqrt{\dfrac{4+0+4}3}\approx1{,}63$.`],
    "stat-mutatok:1": [R`$x_i$ az értékek, $w_i$ a súlyaik.`, R`$4$ és $3$ kétszeres, $5;5;2$ egyszeres súllyal: $\dfrac{26}7\approx3{,}71$.`],
    "stat-mutatok:3": [R`$n_1, n_2$ a csoportok mérete, $\bar x_1, \bar x_2$ az átlaguk.`, R`$\dfrac{10\cdot4+30\cdot2}{40}=2{,}5$.`],
    "valoszinuseg:0": [R`Csak akkor használható, ha az elemi események egyformán valószínűek.`, R`Kockával prímszámot dobunk: $\dfrac36=\dfrac12$.`],
    "valoszinuseg:1": [R`$\overline A$ az $A$ ellentett eseménye.`, R`Legalább egy hatos három dobásból: $1-\dfrac{125}{216}=\dfrac{91}{216}$.`],
    "valoszinuseg:2": [R`$AB$ az „$A$ és $B$ is bekövetkezik” esemény.`, R`Két érme, mindkettő fej: $\frac12\cdot\frac12=\frac14$.`],
    "valoszinuseg:3": [R`$P(A\mid B)$: $A$ valószínűsége, ha tudjuk, hogy $B$ bekövetkezett.`, R`Kockadobás, páros, feltéve, hogy $3$-nál nagyobb: $\dfrac{2/6}{3/6}=\dfrac23$.`],
    "valoszinuseg:4": [R`$x_i$ a lehetséges értékek, $p_i$ a valószínűségük.`, R`Érmedobás, fejnél 10 Ft: $10\cdot\frac12=5$ Ft.`],
    "valoszinuseg:5": [R`$A+B$: legalább az egyik bekövetkezik; $AB$: mindkettő.`, R`Kockadobás, páros vagy 5-nél nagyobb: $\frac36+\frac16-\frac16=\frac12$.`],
    "eloszlasok:0": [R`$n$ független kísérlet, $p$ a siker valószínűsége, $k$ a sikerek száma.`, R`$n=6$, $p=\frac12$, $k=3$: $\dbinom63\dfrac1{64}=\dfrac5{16}$.`],
    "eloszlasok:1": [R`$N$ elemből $M$ „jó”; $n$ elemet húzunk visszatevés nélkül, $k$ a jók száma.`, R`$N=10$, $M=4$, $n=2$, $k=0$: $\dfrac{15}{45}=\dfrac13$.`],
    "eloszlasok:2": [R`$n$ a kísérletek száma, $p$ a siker valószínűsége.`, R`$n=20$, $p=\frac14$: 5 siker várható.`]
  };
})();


;

/* Mit kell fejből tudni, és mit kereshetsz ki a függvénytáblában?
   A jelölések az Oktatási Hivatal OH-FGV912GY jelű függvénytáblázatára vonatkoznak
   (Függvénytáblázatok – matematikai, fizikai, kémiai, biológiai összefüggések, 2025; a szám a nyomtatott oldalszám).
   Kártyánként egy jelölés, a lecke kártyáinak sorrendjében:
     t:<oldal>            – benne van a függvénytáblában
     bt:<OH-pont>:<oldal> – benne van a függvénytáblában, de a követelmény a bizonyítását is kéri („Bizonyítsa”, „Igazolja”)
     dt:<oldal>           – definíció, benne van a függvénytáblában (a szóbelin pontosan ki kell mondanod)
     b:<OH-pont>          – nincs a függvénytáblában, és bizonyítani is tudnod kell: fejből
     d                    – definíció, nincs a függvénytáblában: fejből
     f                    – képlet, nincs a függvénytáblában: fejből (vagy vezesd le)
     e                    – gondolatmenet, szabály: nem kikeresendő, a lényegét kell értened
   tools/check-memo.js ellenőrzi, hogy minden kártyának van jelölése, és a hivatkozott OH-pont létezik. */
window.MEMO_SOURCE = "OH-FGV912GY függvénytáblázat (2025)";
window.MEMO = {
  "halmazok": ["t:11", "t:11", "t:10", "f", "dt:9"],
  "szamossag": ["d", "b:1.1.2-E3", "b:1.1.2-E3", "e"],
  "logika": ["e", "e", "t:12", "t:12", "t:12"],
  "bizonyitas": ["e", "e", "dt:12", "e"],
  "kombinatorika": ["bt:1.3-E1:13", "bt:1.3-E1:13", "bt:1.3-E1:13", "bt:1.3-E1:13", "bt:1.3-E1:14", "t:13"],
  "binomialis-tetel": ["t:28", "t:14", "t:14", "t:14"],
  "grafok": ["t:16", "t:16", "t:18", "dt:18", "dt:17", "dt:16"],
  "arany-szazalek": ["d", "d", "t:32", "f", "t:20"],
  "oszthatosag": ["t:22", "t:24", "f", "t:22", "t:22"],
  "szamrendszerek": ["t:21", "e", "e"],
  "szamhalmazok": ["dt:19", "dt:20", "dt:20", "d", "b:2.3-E2"],
  "hatvany-gyok": ["dt:24", "bt:2.5-E3:25", "f", "t:25", "e"],
  "logaritmus": ["dt:25", "bt:2.5-E6:25", "bt:2.5-E6:25", "bt:2.5-E6:25", "bt:2.5-E7:25"],
  "algebrai-kifejezesek": ["t:28", "t:28", "t:28", "t:28", "d"],
  "egyenlet-alapok": ["dt:29", "e", "e", "e"],
  "linearis": ["e", "e", "e"],
  "masodfoku": ["bt:2.8.1.2-E1:29", "t:29", "bt:2.8.1.2-E2:29", "t:29", "b:2.8.1.2-E2"],
  "magasabb-gyokos": ["e", "e", "e"],
  "exp-log-egyenletek": ["e", "t:25", "t:32", "t:171"],
  "trig-egyenletek": ["t:49", "t:49", "t:49", "t:49"],
  "egyenlotlensegek": ["e", "e", "e", "t:30"],
  "kozepertekek": ["bt:2.9-E2:30", "dt:30", "dt:30", "t:30"],
  "fuggveny-fogalom": ["d", "e", "e", "d", "d"],
  "alapfuggvenyek": ["f", "t:61", "t:61", "t:62", "t:61"],
  "transzformaciok": ["t:63", "t:63", "t:63", "f"],
  "fuggveny-jellemzes": ["d", "d", "d", "d"],
  "sorozatok": ["d", "f", "t:63", "d"],
  "szamtani-mertani": ["t:31", "bt:3.3.1-K2:31", "t:31", "bt:3.3.1-K2:31", "t:31"],
  "vegtelen-sor": ["t:31", "dt:31"],
  "penzugy": ["t:32", "t:32", "t:32"],
  "hatarertek": ["d", "d", "f"],
  "derivalt": ["dt:64", "t:64", "t:64", "t:64", "t:64"],
  "fuggvenyvizsgalat": ["t:64", "t:65", "t:65"],
  "integral": ["t:65", "t:65", "t:65", "d"],
  "terelemek": ["d", "dt:43", "f", "d"],
  "ponthalmazok": ["d", "dt:55", "d"],
  "egybevagosag": ["t:37", "d", "e", "f"],
  "hasonlosag": ["t:42", "t:45", "bt:4.2.2-E3:38", "t:37", "d"],
  "haromszogek": ["bt:4.3.1.1-K6:37", "bt:4.3.1.1-E3:38", "bt:4.3.1.1-E3:37", "bt:4.3.1.1-E1:36", "f"],
  "negyszog-sokszog": ["bt:4.3.1.3-K1:34", "bt:4.3.1.3-K1:34", "bt:4.3.1.2-E1:34", "bt:4.3.1.2-E1:35"],
  "kor-geometria": ["bt:4.3.1.4-E3:39", "bt:4.3.1.4-K5:38", "t:42", "t:42", "dt:39"],
  "vektorok": ["dt:52", "bt:4.4-E6:53", "t:53", "f", "e"],
  "szogfuggvenyek": ["t:47", "t:46", "t:48", "t:48", "dt:47"],
  "sin-cos-tetel": ["bt:4.5-K7:48", "bt:4.5-E3:48", "bt:4.5-E3:48"],
  "koord-pont-egyenes": ["t:53", "bt:4.6.1-E2:54", "t:54", "f", "bt:4.6.1-E1:53"],
  "koord-kor-parabola": ["t:55", "e", "t:55", "f"],
  "terulet": ["t:40", "bt:4.7-E1:40", "bt:4.7-E1:40", "bt:4.7-E2:41", "t:42"],
  "terfogat": ["t:44", "t:44", "t:44", "bt:4.8-E1:44", "bt:4.8-E1:44"],
  "stat-abrazolas": ["dt:72", "t:73", "dt:75", "d"],
  "stat-mutatok": ["dt:75", "t:30", "dt:74", "t:30"],
  "valoszinuseg": ["dt:67", "t:67", "dt:67", "dt:67", "dt:68", "t:67"],
  "eloszlasok": ["t:69", "t:69", "t:69"]
};


;

/* Emelt szintű szóbeli – tételvázlatok (a tanári felülvizsgálat 9. pontja).
   A window.EXAM.oralTopics 25 tételcíméhez, ugyanabban a sorrendben, egy-egy vázlat:
     d: egy pontos definíció; t: egy tétel kimondása; b: a bizonyítás vázlata;
     src: [lecke, lépés] – hol van a leckében a bizonyítás vagy a téma részletesen;
     f: jellemző kitűzött feladattípus; a: alkalmazás vagy matematikatörténeti vonatkozás.
   Matematikatörténeti adatot csak széles körben ismert tényként írunk le. */
(function () {
const R = String.raw;
window.ORAL = [
  { d: R`Az $A$ halmaz részhalmaza a $B$ halmaznak ($A\subseteq B$), ha $A$ minden eleme $B$-nek is eleme.`,
    t: R`De Morgan-azonosság: $\overline{A\cup B}=\overline A\cap\overline B$ (és $\overline{A\cap B}=\overline A\cup\overline B$).`,
    b: R`Kölcsönös tartalmazással: $x\in\overline{A\cup B}\iff x\notin A\cup B\iff x\notin A$ és $x\notin B\iff x\in\overline A\cap\overline B$. Mivel minden lépés „akkor és csak akkor”, a két halmaz elemei ugyanazok.`,
    src: ["halmazok", "fogalmak"],
    f: R`Logikai szitával megoldható szöveges feladat (hányan szeretik egyik tárgyat sem); ponthalmaz megadása (pl. két ponttól egyenlő távolságra lévő pontok).`,
    a: R`A halmazábrát John Venn 19. századi angol logikusról Venn-diagramnak nevezzük. A szerkesztések ponthalmazokra épülnek: a kör egy adott ponttól adott távolságra lévő pontok halmaza.` },
  { d: R`Racionális szám az, amely felírható $\frac pq$ alakban, ahol $p$ egész, $q$ pozitív egész.`,
    t: R`$\sqrt2$ irracionális szám. (A pozitív racionális számok halmaza megszámlálhatóan végtelen.)`,
    b: R`Indirekt: ha $\sqrt2=\frac pq$ egyszerűsíthetetlen tört, akkor $p^2=2q^2$, így $p$ páros, $p=2k$; ekkor $q^2=2k^2$, tehát $q$ is páros – ellentmondás az egyszerűsíthetetlenséggel.`,
    src: ["szamhalmazok", "peldak"],
    f: R`Szakaszos végtelen tizedes tört átírása közönséges törtté; annak eldöntése, hogy egy kifejezés racionális-e (pl. $1+\sqrt3$).`,
    a: R`Már az ókori görögök felfedezték, hogy a négyzet oldala és átlója összemérhetetlen. A végtelen halmazok számosságát Georg Cantor vizsgálta a 19. század végén.` },
  { d: R`Az $a$ egész osztója a $b$ egésznek ($a\mid b$), ha van olyan $k$ egész, hogy $b=ka$. Prímszám az a pozitív egész, amelynek pontosan két pozitív osztója van.`,
    t: R`Végtelen sok prímszám van.`,
    b: R`Indirekt: ha csak a $p_1,\dots,p_k$ prímek léteznének, akkor $N=p_1p_2\cdots p_k+1$-nek lenne prímosztója, de egyik $p_i$-vel osztva sem 0 a maradék (hanem 1) – ellentmondás.`,
    src: ["bizonyitas", "gyakorlas"],
    f: R`Legkisebb szám adott számú osztóval; oszthatóság igazolása (pl. $6\mid n^3+5n$); átváltás számrendszerek között.`,
    a: R`A bizonyítás Eukleidész Elemek című művében szerepel. A számítógépek kettes számrendszerben számolnak; a mai titkosítások egy része nagy prímszámok szorzatán alapul.` },
  { d: R`Az $A\Rightarrow B$ implikáció csak akkor hamis, ha $A$ igaz és $B$ hamis. Ilyenkor $A$ elégséges feltétele $B$-nek, $B$ szükséges feltétele $A$-nak.`,
    t: R`Az $A\Rightarrow B$ állítás egyenértékű a $\neg B\Rightarrow\neg A$ állítással (kontrapozíció).`,
    b: R`Igazságtáblával: a négy lehetséges értékpár közül mindkét állítás csak az ($A$ igaz, $B$ hamis) esetben hamis, a többi háromban mindkettő igaz.`,
    src: ["logika", "gyakorlas"],
    f: R`Állítás tagadása és megfordítása (pl. Thalész-tétel és megfordítása); döntés arról, hogy egy feltétel szükséges, elégséges vagy mindkettő.`,
    a: R`A logikai műveletek algebráját George Boole dolgozta ki a 19. században; ezen alapulnak a digitális áramkörök. Az indirekt bizonyítás a kontrapozíción alapul.` },
  { d: R`Ha $a>0$ és $n,p,q$ pozitív egészek: $a^{-n}=\frac1{a^n}$, $a^{p/q}=\sqrt[q]{a^p}$. Egy nemnegatív $a$ szám $n$-edik gyöke az a nemnegatív szám, amelynek $n$-edik hatványa $a$.`,
    t: R`$a,b\ge0$ esetén $\sqrt{ab}=\sqrt a\cdot\sqrt b$.`,
    b: R`$\sqrt a\cdot\sqrt b\ge0$, és négyzete $(\sqrt a)^2(\sqrt b)^2=ab$. A négyzetgyök definíciója szerint ez azt jelenti, hogy $\sqrt a\cdot\sqrt b=\sqrt{ab}$.`,
    src: ["hatvany-gyok", "fogalmak"],
    f: R`Kifejezések egyszerűsítése, gyöktelenítés, két gyökös kifejezés összehasonlítása számológép nélkül (pl. $\sqrt[3]3$ és $\sqrt2$).`,
    a: R`A hatványfogalom kiterjesztésénél a permanencia elv vezet: a régi azonosságok maradjanak érvényben. A normálalakot a természettudományok használják nagyon nagy és nagyon kicsi mennyiségekre.` },
  { d: R`$\log_ab$ ($a>0$, $a\ne1$, $b>0$) az a kitevő, amelyre $a$-t emelve $b$-t kapjuk: $a^{\log_ab}=b$.`,
    t: R`$\log_a(xy)=\log_ax+\log_ay$ ($x,y>0$).`,
    b: R`A definíció szerint $x=a^{\log_ax}$ és $y=a^{\log_ay}$, így $xy=a^{\log_ax+\log_ay}$. A logaritmus definíciója szerint tehát $\log_a(xy)=\log_ax+\log_ay$.`,
    src: ["logaritmus", "fogalmak"],
    f: R`Logaritmusos egyenlet kikötéssel és ellenőrzéssel; egy hatvány számjegyeinek száma ($2^{100}$); az exponenciális és a logaritmusfüggvény mint egymás inverze.`,
    a: R`A logaritmust a 17. század elején John Napier vezette be: táblázataival a szorzás összeadásra cserélhető, ami a csillagászati számításokat nagyon megkönnyítette. Logaritmikus skála a pH és a decibel.` },
  { d: R`Az $ax^2+bx+c=0$ ($a\ne0$) egyenlet diszkriminánsa $D=b^2-4ac$.`,
    t: R`Ha $D\ge0$, a gyökök $x_{1,2}=\frac{-b\pm\sqrt D}{2a}$; ha $D<0$, nincs valós gyök.`,
    b: R`Teljes négyzetté alakítás: $ax^2+bx+c=a\left[\left(x+\frac b{2a}\right)^2-\frac D{4a^2}\right]$. Ez 0, ha $\left(x+\frac b{2a}\right)^2=\frac D{4a^2}$; $D\ge0$ esetén gyököt vonva kapjuk a képletet.`,
    src: ["masodfoku", "fogalmak"],
    f: R`Paraméteres másodfokú egyenlet (gyökök négyzetösszege, Viète-formulák); gyökös egyenlet hamis gyökkel és ellenőrzéssel.`,
    a: R`A gyökök és együtthatók közötti összefüggéseket François Viète 16. századi francia matematikusról nevezték el. A ferdén elhajított test pályája (légellenállás nélkül) parabola.` },
  { d: R`Az $x_1,\dots,x_n$ adatok szórása $\sigma=\sqrt{\frac{(x_1-\bar x)^2+\dots+(x_n-\bar x)^2}n}$; a medián a nagyság szerint rendezett adatsor középső eleme (páros $n$-nél a két középső átlaga).`,
    t: R`Két nemnegatív szám számtani közepe nem kisebb a mértani közepüknél: $\frac{a+b}2\ge\sqrt{ab}$; egyenlőség csak $a=b$ esetén.`,
    b: R`$(\sqrt a-\sqrt b)^2\ge0$, kifejtve $a-2\sqrt{ab}+b\ge0$, azaz $\frac{a+b}2\ge\sqrt{ab}$; egyenlőség pontosan akkor, ha $\sqrt a=\sqrt b$.`,
    src: ["kozepertekek", "fogalmak"],
    f: R`Átlag, medián, szórás gyakorisági táblázatból; egy kiugró érték hatása; szélsőérték-feladat közepekkel (adott kerületű téglalapok közül a négyzet területe a legnagyobb).`,
    a: R`A statisztikai felmérések mintavételen alapulnak; a minta csak akkor képviseli a sokaságot, ha véletlenszerűen választják. Az átlagsebesség a sebességek harmonikus közepe (azonos utakon).` },
  { d: R`Az $(a_n)$ sorozat határértéke $A$, ha minden $\varepsilon>0$-hoz van olyan $N$, hogy $n>N$ esetén $|a_n-A|<\varepsilon$. Számtani sorozat: $a_{n+1}-a_n=d$ állandó.`,
    t: R`A számtani sorozat első $n$ tagjának összege $S_n=\frac{a_1+a_n}2\cdot n$.`,
    b: R`Írjuk fel az összeget kétszer, egyszer növekvő, egyszer csökkenő sorrendben, és adjuk össze tagonként: minden pár összege $a_1+a_n$ (mert $a_k+a_{n+1-k}=2a_1+(n-1)d$), és $n$ pár van, így $2S_n=n(a_1+a_n)$.`,
    src: ["szamtani-mertani", "fogalmak"],
    f: R`Határérték kiszámítása; hány tagot kell összeadni, hogy az összeg meghaladjon egy értéket; függvény jellemzése (monotonitás, szélsőérték, zérushely).`,
    a: R`Egyenletesen változó folyamatok (évente ugyanannyival növő termelés, egyenletesen gyorsuló mozgás) számtani sorozattal írhatók le.` },
  { d: R`Mértani sorozat: $a_1\ne0$ és $\frac{a_{n+1}}{a_n}=q$ állandó ($q\ne0$).`,
    t: R`$q\ne1$ esetén $S_n=a_1\frac{q^n-1}{q-1}$; $|q|<1$ esetén a végtelen mértani sor összege $\frac{a_1}{1-q}$.`,
    b: R`$qS_n=a_1q+\dots+a_1q^n$; ebből $S_n$-t kivonva a közbülső tagok kiesnek: $(q-1)S_n=a_1q^n-a_1$. $|q|<1$ esetén $q^n\to0$, így $S_n\to\frac{a_1}{1-q}$.`,
    src: ["szamtani-mertani", "fogalmak"],
    f: R`Törlesztőrészlet vagy gyűjtőjáradék kiszámítása; exponenciális folyamat (mikor éri el a lakosság az 50 000 főt?).`,
    a: R`A kamatos kamat, a hitelek és a megtakarítások mértani sorozattal számolhatók. A radioaktív bomlás exponenciális: a felezési időn alapul a radiokarbonos kormeghatározás.` },
  { d: R`Az $f$ függvény differenciálhányadosa az $a$ helyen $f'(a)=\lim\limits_{x\to a}\frac{f(x)-f(a)}{x-a}$, ha ez a határérték létezik és véges.`,
    t: R`$(x^n)'=nx^{n-1}$ minden pozitív egész $n$-re.`,
    b: R`$x^n-a^n=(x-a)(x^{n-1}+x^{n-2}a+\dots+a^{n-1})$, ezért $\frac{x^n-a^n}{x-a}=x^{n-1}+x^{n-2}a+\dots+a^{n-1}$. $x\to a$ esetén mind az $n$ tag $a^{n-1}$-hez tart, így a határérték $na^{n-1}$.`,
    src: ["derivalt", "fogalmak"],
    f: R`Szélsőérték-feladat (legnagyobb térfogatú henger a gömbben); függvényvizsgálat; érintő egyenlete.`,
    a: R`A differenciálszámítást Newton és Leibniz dolgozta ki egymástól függetlenül a 17. század második felében. A pillanatnyi sebesség az út–idő függvény deriváltja.` },
  { d: R`Derékszögű háromszögben egy hegyesszög szinusza a szöggel szemközti befogó és az átfogó hányadosa; általánosan $\sin\alpha$ az $\alpha$ szöggel elforgatott egységvektor második koordinátája.`,
    t: R`Pitagorasz-tétel: derékszögű háromszögben $a^2+b^2=c^2$.`,
    b: R`Egy $a+b$ oldalú négyzetet felbontunk négy, $a$ és $b$ befogójú derékszögű háromszögre és egy $c$ oldalú négyzetre: $(a+b)^2=4\cdot\frac{ab}2+c^2$, ebből $a^2+b^2=c^2$.`,
    src: ["haromszogek", "fogalmak"],
    f: R`Magasság- és befogótétel alkalmazása; szögfüggvények egymásból ($\sin^2\alpha+\cos^2\alpha=1$); tompaszög szögfüggvényei.`,
    a: R`A tételt az ókori görög Pitagorasz (Püthagorasz) nevéhez kötik. A megfordítás szerint a 3, 4, 5 egység oldalú háromszög derékszögű, így derékszög tűzhető ki a terepen.` },
  { d: R`A háromszög súlyvonala egy csúcsot a szemközti oldal felezőpontjával összekötő szakasz.`,
    t: R`A háromszög súlyvonalai egy pontban metszik egymást, és ez a pont mindegyiket $2:1$ arányban osztja (a csúcs felől).`,
    b: R`Két súlyvonal metszéspontja $S$. Az oldalfelező pontokat összekötő középvonal párhuzamos a harmadik oldallal és fele akkora, így a keletkező két háromszög hasonló, aránya $2:1$. Ugyanez a harmadik súlyvonallal is $2:1$ arányú osztópontot ad, ami csak $S$ lehet.`,
    src: ["haromszogek", "gyakorlas"],
    f: R`Súlypont koordinátái; derékszögű háromszög beírt és körülírt körének sugara; a beírt és a hozzáírt körök középpontjai.`,
    a: R`A háromszög alakú lemez tömegközéppontja a súlypont. Euler tétele szerint (nem szabályos háromszögben) a súlypont, a magasságpont és a körülírt kör középpontja egy egyenesre esik (Euler-egyenes).` },
  { d: R`Az $\alpha$ forgásszög szinusza és koszinusza az $\alpha$-val elforgatott egységvektor koordinátái.`,
    t: R`Koszinusztétel: bármely háromszögben $c^2=a^2+b^2-2ab\cos\gamma$.`,
    b: R`Vektorokkal: legyen $\vec a=\overrightarrow{CB}$, $\vec b=\overrightarrow{CA}$; ekkor $\overrightarrow{AB}=\vec a-\vec b$, és $c^2=(\vec a-\vec b)^2=a^2+b^2-2\vec a\cdot\vec b=a^2+b^2-2ab\cos\gamma$.`,
    src: ["sin-cos-tetel", "fogalmak"],
    f: R`Torony magasságának meghatározása két pontból (szinusztétel); paralelogramma átlói; háromszög szögeinek kiszámítása három oldalból.`,
    a: R`A földmérés régóta háromszögeléssel dolgozik: egy ismert hosszúságú alapvonalból és szögmérésekből számolja ki a távolságokat.` },
  { d: R`Az $O$ középpontú, $\lambda\ne0$ arányú középpontos hasonlóság a $P$ ponthoz azt a $P'$ pontot rendeli, amelyre $\overrightarrow{OP'}=\lambda\overrightarrow{OP}$.`,
    t: R`Hasonló síkidomok területének aránya a hasonlóság arányának négyzete.`,
    b: R`Háromszögre: a hasonlóság minden szakaszt $\lambda$-szorosára változtat, így az alap és a hozzá tartozó magasság is $\lambda$-szoros, a terület $\lambda^2$-szeres. Sokszög háromszögekre bontható, így rá is igaz.`,
    src: ["hasonlosag", "fogalmak"],
    f: R`Trapéz átlói által létrehozott háromszögek területaránya; a háromszöget két egyenlő területű részre osztó párhuzamos egyenes.`,
    a: R`A térképek és a makettek kicsinyítések: egy $1:10\,000$ méretarányú térképen a területek $1:10^8$ arányban kicsinyednek.` },
  { d: R`Egy sokszög konvex, ha bármely két pontját összekötő szakasz a sokszögben van. Egy gráfban egy pont fokszáma a belőle induló élek száma (a hurokél kettőnek számít).`,
    t: R`A konvex $n$-szög belső szögeinek összege $(n-2)\cdot180^\circ$. (Bármely gráfban a fokszámok összege az élszám kétszerese.)`,
    b: R`Egy csúcsból az összes átlót meghúzva a sokszög $n-2$ háromszögre bomlik, és ezek szögei együtt pontosan a sokszög belső szögeit adják.`,
    src: ["negyszog-sokszog", "fogalmak"],
    f: R`Átlók száma ($\frac{n(n-3)}2$); hány mérkőzés van egy körmérkőzéses bajnokságban; létezik-e adott fokszámsorozatú gráf.`,
    a: R`A gráfelmélet kezdetének Leonhard Euler königsbergi hidakról szóló 18. századi megoldását tekintik.` },
  { d: R`Kerületi szög: csúcsa a körön van, szárai a kört metszik (vagy egyik szára érinti). Húrnégyszög: olyan négyszög, amelynek van körülírt köre.`,
    t: R`Egy körben ugyanahhoz az ívhez tartozó kerületi szög fele a középponti szögnek. (Thalész-tétel: a félkörívhez tartozó kerületi szög derékszög.)`,
    b: R`Ha a középpont a kerületi szög egyik szárán van, az egyenlő szárú háromszög külső szögéből a középponti szög $2\gamma$. Általános esetben a középponton átmenő átmérővel két ilyen szögre bontjuk a szöget (összeg vagy különbség).`,
    src: ["kor-geometria", "gyakorlas"],
    f: R`Látókörív sugara; húrnégyszög hiányzó szögei; húrtrapéz, amely egyben érintőnégyszög.`,
    a: R`A Thalész-tételt az ókori görög Thalész nevéhez kötik. Egy szakasz ugyanabból a körívből ugyanakkora szögben látszik (látókörív).` },
  { d: R`Két vektor skaláris szorzata $\vec a\cdot\vec b=|\vec a||\vec b|\cos\gamma$, ahol $\gamma$ a két vektor szöge.`,
    t: R`Ha $\vec a(a_1;a_2)$ és $\vec b(b_1;b_2)$, akkor $\vec a\cdot\vec b=a_1b_1+a_2b_2$.`,
    b: R`$\vec a=a_1\vec i+a_2\vec j$, $\vec b=b_1\vec i+b_2\vec j$. A skaláris szorzat disztributív, és $\vec i\cdot\vec i=\vec j\cdot\vec j=1$, $\vec i\cdot\vec j=0$, így a szorzat $a_1b_1+a_2b_2$.`,
    src: ["vektorok", "fogalmak"],
    f: R`Merőlegesség és párhuzamosság feltétele; a rombusz átlóinak merőlegessége vektorokkal; a súlypont helyvektora.`,
    a: R`A fizikában a munka az erő és az elmozdulás skaláris szorzata: $W=\vec F\cdot\vec s$.` },
  { d: R`Egy egyenes normálvektora az egyenesre merőleges, nullvektortól különböző vektor; az egyenes meredeksége az irányszögének tangense.`,
    t: R`A $P_0(x_0;y_0)$ ponton átmenő, $\vec n(A;B)$ normálvektorú egyenes egyenlete $Ax+By=Ax_0+By_0$.`,
    b: R`A $P(x;y)$ pont pontosan akkor van az egyenesen, ha $\overrightarrow{P_0P}$ merőleges $\vec n$-re, azaz $\vec n\cdot\overrightarrow{P_0P}=A(x-x_0)+B(y-y_0)=0$.`,
    src: ["koord-pont-egyenes", "fogalmak"],
    f: R`Pont és egyenes távolsága; háromszög köré írt körének középpontja az oldalfelező merőlegesekből; egyenletrendszer grafikus megoldása.`,
    a: R`A koordinátageometria René Descartes 17. századi munkásságához kötődik. Elsőfokú egyenlőtlenségrendszerek grafikus megoldásával optimalizálási feladatok is megoldhatók.` },
  { d: R`A parabola azon pontok halmaza a síkban, amelyek egy adott ponttól (fókusz) és egy rá nem illeszkedő egyenestől (vezéregyenes) egyenlő távolságra vannak.`,
    t: R`Az $(u;v)$ középpontú, $r$ sugarú kör egyenlete $(x-u)^2+(y-v)^2=r^2$.`,
    b: R`A $P(x;y)$ pont pontosan akkor van a körön, ha a középponttól mért távolsága $r$: $\sqrt{(x-u)^2+(y-v)^2}=r$; mindkét oldal nemnegatív, így négyzetre emelve ekvivalens egyenletet kapunk.`,
    src: ["koord-kor-parabola", "fogalmak"],
    f: R`Külső pontból húzott érintők; egyenes és kör közös pontjainak száma a diszkriminánsból; másodfokú egyenlőtlenség grafikus megoldása.`,
    a: R`A parabolatükör a tengelyével párhuzamosan beérkező sugarakat a fókuszba veri vissza (parabolaantenna, reflektor).` },
  { d: R`Egy egyenes és egy (őt metsző, rá nem merőleges) sík hajlásszöge az egyenes és a síkra eső merőleges vetülete által bezárt szög.`,
    t: R`A csonkagúla térfogata $V=\frac m3\left(T+\sqrt{Tt}+t\right)$, ahol $T$ és $t$ az alaplapok területe, $m$ a magasság.`,
    b: R`Egészítsük ki a csonkagúlát gúlává; a levágott kis gúla hasonló a nagyhoz. A területek aránya miatt a magasságok aránya $\sqrt{T}:\sqrt t$; a térfogat a két gúla térfogatának különbsége, és ezt rendezve kapjuk a képletet.`,
    src: ["terfogat", "fogalmak"],
    f: R`Gúla alakú sátor magassága, felszíne, térfogata, lapjainak hajlásszöge; kocka testátlóinak szöge; gömbbe írt kocka.`,
    a: R`Arkhimédész megmutatta, hogy a gömb térfogata és felszíne is a köré írt henger térfogatának, illetve felszínének $\frac23$ része.` },
  { d: R`Az $F$ függvény az $f$ primitív függvénye egy intervallumon, ha ott $F'=f$.`,
    t: R`A háromszög területe két oldal és a közbezárt szög ismeretében $t=\frac{ab\sin\gamma}2$. (Newton–Leibniz-tétel: $\int_a^bf(x)\,dx=F(b)-F(a)$.)`,
    b: R`Az $a$ oldalhoz tartozó magasság a $b$ oldalból és a $\gamma$ szögből: $m_a=b\sin\gamma$ (tompaszögnél is, mert $\sin(180^\circ-\gamma)=\sin\gamma$). Így $t=\frac{a\cdot m_a}2=\frac{ab\sin\gamma}2$.`,
    src: ["terulet", "fogalmak"],
    f: R`Két görbe által közrezárt terület integrállal; szabályos sokszög területe; két kör közös részének területe.`,
    a: R`Arkhimédész a parabolaszelet területét a kimerítés módszerével határozta meg, ami az integrálszámítás egyik előfutára.` },
  { d: R`$n$ különböző elem $k$-ad osztályú (ismétlés nélküli) kombinációja az $n$ elemből kiválasztott $k$ elemű részhalmaz.`,
    t: R`$n$ elem $k$-ad osztályú kombinációinak száma $\binom nk=\frac{n!}{k!(n-k)!}$.`,
    b: R`A sorrendet is figyelembe véve $k$ elemet $\frac{n!}{(n-k)!}$-féleképpen választhatunk (variáció). Minden $k$ elemű részhalmaz $k!$-féle sorrendben szerepel ezek között, ezért a részhalmazok száma $\frac{n!}{k!(n-k)!}$.`,
    src: ["kombinatorika", "fogalmak"],
    f: R`Lottó-valószínűség (hipergeometriai eloszlás); binomiális együttható kifejtésben ($x$-től független tag); a Pascal-háromszög azonosságai.`,
    a: R`A Pascal-háromszöget Blaise Pascal 17. századi francia matematikusról nevezték el. Az ötöslottó találati valószínűségei hipergeometriai eloszlással számolhatók.` },
  { d: R`$n$ különböző elem egy permutációja az elemek egy sorba rendezése. Geometriai valószínűség: $P(A)=\frac{\text{a kedvező tartomány mértéke}}{\text{a teljes tartomány mértéke}}$.`,
    t: R`Ha $n$ elem között $k_1,\dots,k_r$ egyforma van, ismétléses permutációik száma $\frac{n!}{k_1!\cdots k_r!}$.`,
    b: R`Ha az egyforma elemeket megkülönböztetjük, $n!$ sorrend van. Egy ismétléses sorrend ezek közül $k_1!\cdots k_r!$-szor fordul elő (az egyforma elemek egymás közti cseréi), ezért osztunk.`,
    src: ["kombinatorika", "fogalmak"],
    f: R`Tippeléssel kitöltött teszt (binomiális eloszlás); pálca véletlen kettétörése; négyzetben véletlenül választott pont.`,
    a: R`A valószínűségszámítás kezdetét Pascal és Fermat 17. századi, szerencsejátékokról folytatott levelezéséhez kötik.` },
  { d: R`Teljes indukció: ha egy állítás igaz $n=1$-re, és bármely $k$-ra igaz voltából következik, hogy $(k+1)$-re is igaz, akkor minden pozitív egész $n$-re igaz.`,
    t: R`Bármely legalább kétpontú egyszerű gráfban van két azonos fokszámú pont.`,
    b: R`$n$ pontú egyszerű gráfban a fokszámok $0,1,\dots,n-1$ lehetnek, de 0 és $n-1$ egyszerre nem fordulhat elő (aki mindenkivel össze van kötve, az mellett nincs izolált pont). Így legfeljebb $n-1$ különböző érték jut $n$ pontra: a skatulyaelv szerint kettő egyenlő.`,
    src: ["bizonyitas", "fogalmak"],
    f: R`Összegképlet igazolása teljes indukcióval; skatulyaelves bizonyítás; indirekt bizonyítás (pl. $\sqrt3$ irracionális).`,
    a: R`A skatulyaelvet Dirichlet-elvnek is nevezik. Eukleidész a prímek végtelenségét indirekt módon bizonyította.` }
];
})();


;
window.FIX = {};
;

/* 1. témakör – javítások a tanári felülvizsgálat alapján (lásd js/app.js, FIX).
   p[i]: a lecke i-edik (végleges sorszámú) feladata. sol: teljes, érettségi formájú megoldás részpontokkal
   (<span class="pt">n pont</span>, összegük = a feladat pontszáma) és „Válasz:” mondattal; hints: hozzáfűzött tipp. */
(function () {
const R = String.raw;
window.FIX["halmazok"] = { p: {
  4: { sol: R`<p>Jelölje $M$, $F$, $K$ a matekot, fizikát, kémiát szeretők halmazát. A páronkénti metszetek összegében a pontosan két tárgyat szeretők egyszer, a mindhármat szeretők háromszor szerepelnek: $|M\cap F|+|M\cap K|+|F\cap K|=35+3\cdot10=65$. <span class="pt">2 pont</span></p><p>A logikai szita három halmazra: $|M\cup F\cup K|=60+50+45-65+10=100$. <span class="pt">2 pont</span></p><p>Ellenőrzés: pontosan egy tárgyat $100-35-10=55$ diák szeret, és $55+2\cdot35+3\cdot10=155=60+50+45$ ✓. Mivel $|M\cup F\cup K|=100$, mind a 100 diák szeret legalább egy tárgyat. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> egyik tárgyat sem szereti $0$ diák.</p>` },
  6: { sol: R`<p>A különbséget metszetként írjuk: $X\setminus Y=X\cap\overline Y$. Bal oldal: $A\setminus(B\cup C)=A\cap\overline{B\cup C}=A\cap\overline B\cap\overline C$ (de Morgan-azonosság). <span class="pt">2 pont</span></p><p>Jobb oldal: $(A\setminus B)\cap(A\setminus C)=(A\cap\overline B)\cap(A\cap\overline C)=A\cap\overline B\cap\overline C$, mert a metszet felcserélhető, csoportosítható, és $A\cap A=A$. <span class="pt">2 pont</span></p><p>A két oldal ugyanarra a halmazra egyszerűsödött. Szavakkal: „$A$-ban van, de sem $B$-ben, sem $C$-ben” ugyanaz, mint „$A$-ban van és nincs $B$-ben, és $A$-ban van és nincs $C$-ben”. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> az azonosság minden $A$, $B$, $C$ halmazra teljesül.</p>` }
} };
window.FIX["szamossag"] = { p: {
  2: { sol: R`<p>Mivel $A$ és $B$ megszámlálhatóan végtelen, elemeik ismétlés nélkül sorba rendezhetők: $A=\{a_1,a_2,\dots\}$, $B=\{b_1,b_2,\dots\}$. <span class="pt">2 pont</span></p><p>Rendezzük $A\cup B$ elemeit felváltva: $a_1,b_1,a_2,b_2,\dots$ Ekkor $a_k$ a $(2k-1)$-edik, $b_k$ a $2k$-adik helyre kerül, tehát minden elemnek van sorszáma. <span class="pt">2 pont</span></p><p>A halmazok diszjunktak és a felsorolások ismétlés nélküliek, így minden elem pontosan egyszer szerepel: a megfeleltetés kölcsönösen egyértelmű $\mathbb N^+$ és $A\cup B$ között. $A\cup B$ végtelen is, mert tartalmazza $A$-t. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $A\cup B$ megszámlálhatóan végtelen.</p>` },
  4: { sol: R`<p>$K$: az $n\mapsto2^n$ megfeleltetés kölcsönösen egyértelmű $\mathbb N^+$ és $K$ között, mert $2^n=2^m\Rightarrow n=m$, és $K$ minden eleme $2^k$ alakú valamilyen $k\in\mathbb N^+$-ra. <span class="pt">2 pont</span></p><p>$\mathbb N^+\setminus K=\{1;3;5;6;7;9;\dots\}$ végtelen, mert minden páratlan szám benne van (egyik sem 2-hatvány). <span class="pt">1 pont</span></p><p>Elemeit nagyság szerint soroljuk fel: minden lépésben a még fel nem sorolt legkisebbet vesszük. Bármely $m$ elem előtt legfeljebb $m-1$ kisebb pozitív egész van, így $m$ véges sok lépésen belül sorra kerül, és egyik elem sem ismétlődik. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $K$ és $\mathbb N^+\setminus K$ is megszámlálhatóan végtelen.</p>` }
} };
window.FIX["logika"] = { p: {
  3: { sol: R`<p>Igazságtábla az $(A;B)$ értékpárokra, soronként $A\Rightarrow B$; $\neg B\Rightarrow\neg A$; $B\Rightarrow A$:</p><p>(i; i): i; i; i. (i; h): h; h; i. (h; i): i; i; h. (h; h): i; i; i. <span class="pt">3 pont</span></p><p>Az első két oszlop minden sorban megegyezik, tehát $A\Rightarrow B$ és $\neg B\Rightarrow\neg A$ egyenértékű. A harmadik oszlop a 2. és a 3. sorban eltér, tehát a megfordítás nem egyenértékű vele. Ezen alapul az indirekt bizonyítás. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a kontrapozíció ugyanazt jelenti, mint az eredeti állítás, a megfordítás nem.</p>` },
  5: { sol: R`<p>Igazságtábla az $(A;B)$ értékpárokra, soronként: kizáró vagy; $A\wedge\neg B$; $\neg A\wedge B$; ezek „vagy”-a:</p><p>(i; i): h; h; h; h. (i; h): i; i; h; i. (h; i): i; h; i; i. (h; h): h; h; h; h. <span class="pt">3 pont</span></p><p>Az első és az utolsó oszlop minden sorban egyezik, tehát a két kifejezés egyenértékű. <span class="pt">1 pont</span></p><p>Halmazokkal: $(A\setminus B)\cup(B\setminus A)$, azaz a két halmaz szimmetrikus differenciája. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a kizáró vagy egyenértékű $(A\wedge\neg B)\vee(\neg A\wedge B)$-vel, és a szimmetrikus differencia felel meg neki.</p>` }
} };
window.FIX["bizonyitas"] = { p: {
  3: { sol: R`<p>Indirekt feltevés: csak véges sok prím van, legyenek ezek $p_1,p_2,\dots,p_k$. <span class="pt">1 pont</span></p><p>Tekintsük az $N=p_1p_2\cdots p_k+1$ számot. $N>1$, ezért van prímosztója. <span class="pt">2 pont</span></p><p>A feltevés szerint ez a prímosztó valamelyik $p_i$. <span class="pt">1 pont</span></p><p>De $N$-et bármelyik $p_i$-vel osztva $1$ a maradék, tehát egyik $p_i$ sem osztója $N$-nek. Ez ellentmondás, tehát a feltevés hamis. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> végtelen sok prímszám van.</p>` },
  5: { sol: R`<p>Kezdőlépés, $n=1$: bal oldal $1\cdot2=2$, jobb oldal $\frac{1\cdot2\cdot3}3=2$ ✓. <span class="pt">1 pont</span></p><p>Indukciós feltevés: valamely $k\ge1$-re $1\cdot2+\dots+k(k+1)=\frac{k(k+1)(k+2)}3$. <span class="pt">1 pont</span></p><p>Indukciós lépés: a bal oldalhoz $(k+1)(k+2)$ adódik, így $\frac{k(k+1)(k+2)}3+(k+1)(k+2)=(k+1)(k+2)\left(\frac k3+1\right)=\frac{(k+1)(k+2)(k+3)}3$, ami éppen az állítás $n=k+1$-re. <span class="pt">3 pont</span></p><p>A teljes indukció elve szerint az állítás minden pozitív egész $n$-re igaz. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> az összegképlet minden $n\in\mathbb N^+$-ra teljesül.</p>` }
} };
window.FIX["kombinatorika"] = { p: {
  1: { sol: R`<p>A sorrend nem számít, ezért kombinációval számolunk. Mind a 12 golyóból 4-et $\binom{12}4=495$-féleképpen választhatunk.</p><p>A „legalább egy piros” tagadása: mind a 4 kék, ez $\binom74=35$ lehetőség. Komplementer módszerrel: $495-35=460$.</p><p><strong>Válasz:</strong> 460-féleképpen választhatunk úgy, hogy legyen piros golyó.</p>` },
  3: { sol: R`<p>Minden út 10 lépés, ebből 5 jobbra (J) és 5 felfelé (F); az út egyértelműen megadható azzal, hogy a 10 lépés közül melyik 5 a J: $\binom{10}5=252$ út. <span class="pt">2 pont</span></p><p>A $(2;2)$ ponton átmenő út két részből áll: a $(0;0)$-ból $(2;2)$-be $\binom42=6$ út, onnan $(5;5)$-be 3 J és 3 F lépés, $\binom63=20$ út. <span class="pt">2 pont</span></p><p>A két rész egymástól függetlenül választható, ezért a szorzási szabály szerint $6\cdot20=120$ út megy át a ponton. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> összesen 252 út van, ebből 120 megy át a $(2;2)$ ponton.</p>` },
  5: { sol: R`<p>Két esetet különböztetünk meg aszerint, hogy az első jegy 3-as-e (az első jegy nem lehet 0).</p><p>1. eset: az első jegy 3. A másik 3-as helye 4-féle, a maradék 3 helyre 3-astól különböző jegy kerül, ez $9^3=729$-féle: $4\cdot729=2916$ szám. <span class="pt">2 pont</span></p><p>2. eset: az első jegy nem 3. Ez 8-féle lehet (nem 0 és nem 3), a két 3-as helye a maradék 4 helyből $\binom42=6$-féle, a másik két helyre $9^2=81$-féle: $8\cdot6\cdot81=3888$ szám. <span class="pt">3 pont</span></p><p>Az esetek kizárják egymást, ezért összeadjuk őket: $2916+3888=6804$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> 6804 olyan ötjegyű szám van, amelyben pontosan két 3-as szerepel.</p>` }
} };
window.FIX["binomialis-tetel"] = { p: {
  1: { sol: R`<p>A binomiális tétel szerint a kifejtés általános tagja $\binom7k(2x)^{7-k}\cdot1^k$. Az $x^3$-ös tagban $7-k=3$, tehát $k=4$.</p><p>Ennek a tagnak az együtthatója $\binom74\cdot2^3=35\cdot8=280$.</p><p><strong>Válasz:</strong> $x^3$ együtthatója $280$.</p>` },
  2: { sol: R`<p>A binomiális tétel $a=b=1$-re: $(1+1)^{10}=\sum_{k=0}^{10}\binom{10}k=1024$. <span class="pt">1 pont</span></p><p>$a=1$, $b=-1$ esetén: $(1-1)^{10}=\sum_{k=0}^{10}(-1)^k\binom{10}k=0$. <span class="pt">1 pont</span></p><p>A két egyenlőséget összeadva a páratlan indexű tagok kiesnek, a párosak kétszer szerepelnek: $2\left(\binom{10}0+\binom{10}2+\dots+\binom{10}{10}\right)=1024$, ezért az összeg $512$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> az összeg $512$.</p>` },
  4: { sol: R`<p>$11^{10}=(1+10)^{10}=1+\binom{10}1\cdot10+\binom{10}2\cdot10^2+\dots+10^{10}$. <span class="pt">1 pont</span></p><p>A harmadik tagtól kezdve minden tag osztható $10^2=100$-zal, ezért ezek nem befolyásolják az utolsó két jegyet. <span class="pt">2 pont</span></p><p>Az első két tag: $1+10\cdot10=101$, ennek 100-as maradéka 1, tehát az utolsó két jegy 0 és 1. (Ellenőrzés: $11^{10}=25\,937\,424\,601$.) <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $11^{10}$ utolsó két számjegye 01.</p>` }
} };
window.FIX["grafok"] = { p: {
  1: { hints: [R`$K_7$ élszáma $\binom72$.`], sol: R`<p>Egy 7 pontú gráf és komplementere együtt kiadja a 7 pontú teljes gráfot, és nincs közös élük. $K_7$ élszáma $\binom72=21$.</p><p>Ezért a komplementer élszáma $21-15=6$.</p><p><strong>Válasz:</strong> a komplementernek 6 éle van.</p>` },
  2: { hints: [R`A fokszámösszeg mindig páros, mert az élszám kétszerese.`], sol: R`<p>Ábrázoljuk a társaságot gráffal: a pontok az emberek, az élek az ismeretségek. Ha mindenkinek 3 ismerőse lenne, a fokszámösszeg $9\cdot3=27$ volna.</p><p>A fokszámösszeg azonban mindig az élszám kétszerese, tehát páros, a 27 pedig páratlan. Ez ellentmondás.</p><p><strong>Válasz:</strong> nem lehet, hogy mind a 9 embernek pontosan 3 ismerőse legyen.</p>` },
  3: { sol: R`<p>Vegyünk a fában egy leghosszabb utat, végpontjai legyenek $u$ és $v$. Ilyen út van, mert a fa véges és összefüggő, és $n\ge2$ miatt van éle, így $u\ne v$. <span class="pt">2 pont</span></p><p>Ha $u$-nak lenne az úton kívüli szomszédja, azzal az utat meg lehetne hosszabbítani, ami ellentmond annak, hogy leghosszabb. <span class="pt">2 pont</span></p><p>Ha $u$-nak lenne az úton lévő, de nem szomszédos szomszédja, akkor kör keletkezne, ami fában nem lehet. <span class="pt">1 pont</span></p><p>Tehát $u$ egyetlen szomszédja az úton következő pont, foka 1; ugyanígy $v$ foka is 1. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> minden legalább két pontú fának van legalább két elsőfokú pontja.</p>` },
  5: { sol: R`<p>A fokszámösszeg az élszám kétszerese: $2\cdot3=6$. <span class="pt">1 pont</span></p><p>Három szerkezet jöhet szóba: (1) csillag, egy pont mindhárommal össze van kötve, fokszámok $3,1,1,1$; (2) út $A$–$B$–$C$–$D$, fokszámok $2,2,1,1$; (3) háromszög és egy izolált pont, fokszámok $2,2,2,0$. <span class="pt">2 pont</span></p><p>Más nincs: ha van kör, az 3 éllel csak háromszög lehet, és a 4. pont izolált; ha nincs kör, akkor a 4 pontú, 3 élű gráf fa, ami csillag vagy út. <span class="pt">1 pont</span></p><p>Izomorf gráfok fokszámsorozata megegyezik; a három gráfé különböző, ezért páronként nem izomorfak. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> 3 ilyen gráf van.</p>` }
} };
/* ---------- új feladatok (felülvizsgálat 6. pont: az 1. témakör bővítése) ---------- */
const add = (id, list) => { const f = window.FIX[id] = window.FIX[id] || {}; f.pAdd = (f.pAdd || []).concat(list); };
add("halmazok", [
  { lvl: 2, t: 5, pts: 4, q: R`Egy 32 fős osztályban 18-an tanulnak angolul, 15-en németül, 6-an egyiket sem. Hányan tanulják mindkét nyelvet? Hányan tanulnak csak angolul?`,
    hints: [R`Legalább egy nyelvet $32-6=26$ tanuló tanul.`, R`Logikai szita: $|A\cup N|=|A|+|N|-|A\cap N|$.`],
    sol: R`<p>Legalább egy nyelvet $32-6=26$ tanuló tanul, tehát $|A\cup N|=26$.</p><p>A logikai szita szerint $26=18+15-|A\cap N|$, így $|A\cap N|=7$. Csak angolul $18-7=11$ tanuló tanul. Ellenőrzés: $11+7+(15-7)+6=32$ ✓.</p><p><strong>Válasz:</strong> 7 tanuló tanulja mindkét nyelvet, 11 csak angolul.</p>`,
    diag: [[R`A két létszámot egyszerűen összeadtam.`, "fogalmak"]] }
]);
add("bizonyitas", [
  { lvl: 3, t: 6, pts: 5, q: R`Bizonyítsd, hogy ha az $1, 2, \dots, 10$ számok közül bárhogyan kiválasztunk 6-ot, akkor lesz köztük kettő, amelyek összege 11!`,
    hints: [R`Párosítsd a számokat úgy, hogy minden pár összege 11 legyen.`, R`5 pár van; skatulyaelv.`],
    sol: R`<p>Osszuk a számokat öt párba úgy, hogy minden pár összege 11 legyen: $\{1;10\}$, $\{2;9\}$, $\{3;8\}$, $\{4;7\}$, $\{5;6\}$. Ezek lesznek a skatulyák. <span class="pt">2 pont</span></p><p>A 6 kiválasztott szám mindegyike pontosan egy párba tartozik; 6 számot 5 párba osztva a skatulyaelv szerint valamelyik párból mindkét szám ki van választva. <span class="pt">2 pont</span></p><p>Ennek a két számnak az összege 11. (5 szám kiválasztásánál ez nem biztos: pl. 1, 2, 3, 4, 5.) <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> 6 kiválasztott szám között mindig van kettő, amelyek összege 11.</p>`,
    diag: [[R`Nem jöttem rá, mik legyenek a skatulyák.`, "peldak"]] }
]);
add("kombinatorika", [
  { lvl: 3, t: 7, pts: 5, q: R`Egy 10 fős társaságból 4 fős csapatot választanak, és a csapat tagjai közül egy kapitányt is kijelölnek. Hányféleképpen tehetik ezt meg, ha Anna és Béla nem lehet egyszerre a csapatban?`,
    hints: [R`Először számold össze az összes lehetőséget: csapat kiválasztása, majd kapitány.`, R`Vond le azokat, ahol Anna és Béla is benne van: a maradék 2 helyre 8 emberből választunk.`],
    sol: R`<p>Megszorítás nélkül: a 4 fős csapat $\binom{10}4=210$-féle, a kapitány 4-féle, összesen $210\cdot4=840$ lehetőség. <span class="pt">2 pont</span></p><p>Rossz esetek: Anna és Béla is a csapatban van; a további 2 tag $\binom82=28$-féle, a kapitány 4-féle: $28\cdot4=112$. <span class="pt">2 pont</span></p><p>Komplementer módszerrel: $840-112=728$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> 728-féleképpen választhatják ki a csapatot és a kapitányt.</p>`,
    diag: [[R`A kapitány kiválasztását elfelejtettem.`, "hibak"]] }
]);
add("binomialis-tetel", [
  { lvl: 3, t: 6, pts: 5, q: R`Mennyi az $x$-től független tag az $\left(x+\frac2x\right)^6$ kifejtésében?`,
    hints: [R`Az általános tag: $\binom6k x^{6-k}\left(\frac2x\right)^k$.`, R`Az $x$ kitevője $6-2k$; ez legyen 0.`],
    sol: R`<p>A binomiális tétel szerint az általános tag $\binom6k x^{6-k}\left(\frac2x\right)^k=\binom6k2^kx^{6-2k}$, $k=0,1,\dots,6$. <span class="pt">2 pont</span></p><p>Az $x$-től független tagban $6-2k=0$, azaz $k=3$. <span class="pt">1 pont</span></p><p>Ez a tag $\binom63\cdot2^3=20\cdot8=160$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> az $x$-től független tag 160.</p>`,
    diag: [[R`Az $\frac2x$ hatványánál elfelejtettem a $2^k$-t.`, "hibak"]] }
]);
add("grafok", [
  { lvl: 2, t: 4, pts: 4, q: R`Egy 6 csapatos bajnokságban mindenki mindenkivel egyszer játszik. Hány mérkőzés lesz összesen? Ha eddig 9 mérkőzést játszottak le, és mindegyik csapat ugyanannyi mérkőzésen van túl, hány mérkőzést játszott eddig egy-egy csapat?`,
    hints: [R`A csapatok a gráf pontjai, a mérkőzések az élek: teljes gráf.`, R`A fokszámok összege az élszám kétszerese.`],
    sol: R`<p>A csapatok a pontok, a mérkőzések az élek; a teljes bajnokság a 6 pontú teljes gráf, élszáma $\binom62=15$.</p><p>9 lejátszott mérkőzés esetén a fokszámok összege $2\cdot9=18$; ha mindegyik csapat ugyanannyit játszott, egy csapat $\frac{18}6=3$ mérkőzésen van túl.</p><p><strong>Válasz:</strong> összesen 15 mérkőzés lesz; eddig mindegyik csapat 3 mérkőzést játszott.</p>`,
    diag: [[R`A fokszámösszeget az élszámmal tévesztettem össze.`, "fogalmak"]] }
]);

/* ---------- 16 pontos, II. részes feladatok (felülvizsgálat 5. pont) ---------- */
add("kombinatorika", [
  { lvl: 4, t: 40, pts: 16, q: R`Egy 8 fős baráti társaság (4 lány és 4 fiú, köztük Anna és Bence) moziba megy, és egy sorban 8 egymás melletti széket kapnak.<br>a) Hányféleképpen ülhetnek le?<br>b) Hányféleképpen ülhetnek le, ha lányok és fiúk felváltva ülnek?<br>c) Hányféleképpen ülhetnek le, ha Anna és Bence egymás mellett szeretne ülni?<br>d) A szünetben sorsolással 3 fős csoportot választanak, akik a többieknek is pattogatott kukoricát hoznak. Mi a valószínűsége, hogy a csoportban lány és fiú is lesz?`,
    hints: [R`a) 8 különböző ember sorba rendezése.`, R`b) Kezdhet lány vagy fiú; utána a lányok és a fiúk egymás között is sorba rendeződnek.`, R`c) Kezeld Annát és Bencét egy „blokkként”, amelyen belül 2-féle a sorrend.`, R`d) Komplementer: a csoport csupa lány vagy csupa fiú.`],
    sol: R`<p>a) 8 különböző ember sorba rendezése ismétlés nélküli permutáció: $8!=40\,320$. <span class="pt">2 pont</span></p><p>b) Az első széken ülhet lány vagy fiú (2 lehetőség), és ezzel a „lány–fiú” minta rögzített. <span class="pt">1 pont</span></p><p>A 4 lány a saját 4 helyén $4!$, a 4 fiú a sajátján $4!$-féleképpen ülhet: $2\cdot4!\cdot4!=2\cdot24\cdot24=1152$. <span class="pt">3 pont</span></p><p>c) Annát és Bencét egy egységnek tekintve 7 „egység” sorba rendezése $7!$-féle, a blokkon belül a sorrend 2-féle. <span class="pt">2 pont</span></p><p>$2\cdot7!=10\,080$. <span class="pt">2 pont</span></p><p>d) 3 fős csoportot $\binom83=56$-féleképpen választhatunk, mindegyik egyformán valószínű. <span class="pt">2 pont</span></p><p>Komplementer: csupa lány $\binom43=4$, csupa fiú $\binom43=4$ csoport, összesen 8. <span class="pt">2 pont</span></p><p>$P=1-\frac8{56}=\frac67\approx0{,}857$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a) $40\,320$; b) $1152$; c) $10\,080$; d) $\frac67\approx0{,}857$.</p>`,
    diag: [[R`A b) részben kihagytam, hogy fiú is kezdhet.`, "hibak"], [R`A c) részben elfelejtettem, hogy Anna és Bence helyet cserélhet.`, "hibak"], [R`A d) részben nem a komplementerrel számoltam, és eltévedtem.`, "modszer"]] }
]);
add("grafok", [
  { lvl: 4, t: 40, pts: 16, q: R`Egy 6 fős társaság tagjai elmondták, hány ismerősük van a társaságban: 5, 4, 3, 3, 2, 1. (Az ismeretség kölcsönös.)<br>a) Hány ismeretség van a társaságban?<br>b) Rajzolj egy gráfot, amely megfelel a fenti adatoknak!<br>c) Bizonyítsd, hogy nem létezik olyan 6 fős társaság, amelyben az ismerősök száma 5, 5, 4, 3, 2, 1!<br>d) A társaságból véletlenszerűen kiválasztunk két embert. Mi a valószínűsége, hogy ismerik egymást (az eredeti, 5, 4, 3, 3, 2, 1 fokszámú társaságban)?`,
    hints: [R`a) A fokszámok összege az élszám kétszerese.`, R`b) Az 5 fokú pont mindenkit ismer; utána a 4 fokú pontnak még 3 ismerős kell.`, R`c) Ha két ember mindenkit ismer, mennyi lehet a legkisebb fokszám?`, R`d) Az ismeretségek száma osztva az összes párral, $\binom62$-vel.`],
    sol: R`<p>a) A fokszámok összege $5+4+3+3+2+1=18$, és ez az élszám kétszerese. <span class="pt">2 pont</span></p><p>Tehát 9 ismeretség van. <span class="pt">1 pont</span></p><p>b) Jelölje a pontokat $A,B,C,D,E,F$ (fokszámuk sorban 5, 4, 3, 3, 2, 1). Élek: $A$ mindenkivel ($AB$, $AC$, $AD$, $AE$, $AF$), továbbá $BC$, $BD$, $BE$, $CD$. <span class="pt">3 pont</span></p><p>Ellenőrzés: $A$: 5, $B$: $A,C,D,E$ → 4, $C$: $A,B,D$ → 3, $D$: $A,B,C$ → 3, $E$: $A,B$ → 2, $F$: $A$ → 1 ✓; az élek száma 9 ✓. <span class="pt">2 pont</span></p><p>c) Indirekt: tegyük fel, hogy létezik ilyen társaság. A két 5 fokú ember a többi 5 embert mind ismeri. <span class="pt">2 pont</span></p><p>Ekkor mindenki más legalább ezt a két embert ismeri, tehát mindenkinek legalább 2 ismerőse van; ez ellentmond annak, hogy valakinek csak 1 ismerőse van. (A fokszámösszeg, 20, páros, ezért a paritás itt nem segít.) <span class="pt">3 pont</span></p><p>d) Két embert $\binom62=15$-féleképpen választhatunk, ebből 9 pár ismeri egymást. <span class="pt">2 pont</span></p><p>$P=\frac9{15}=0{,}6$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a) 9 ismeretség van; b) például a fenti gráf; c) ilyen társaság nem létezik; d) a valószínűség $0{,}6$.</p>`,
    diag: [[R`A c) részben csak a fokszámösszeg paritását néztem.`, "hibak"], [R`A b) részben nem tudtam szisztematikusan felépíteni a gráfot.`, "peldak"]] }
]);
})();


;

/* 2. témakör – javítások a tanári felülvizsgálat alapján (lásd js/app.js, FIX).
   p[i]: a lecke i-edik (végleges sorszámú) feladata. sol: teljes, érettségi formájú megoldás részpontokkal
   (<span class="pt">n pont</span>, összegük = a feladat pontszáma) és „Válasz:” mondattal; hints: hozzáfűzött tipp. */
(function () {
const R = String.raw;
window.FIX["arany-szazalek"] = { p: {
  1: { hints: [R`Egymás utáni százalékos változásoknál a szorzók összeszorzódnak, nem a százalékok adódnak össze.`],
    sol: R`<p>A 2%-os növekedés szorzója $1{,}02$, a 3%-os csökkenésé $0{,}97$. Az öt év teljes szorzója: $1{,}02^3\cdot0{,}97^2\approx1{,}061208\cdot0{,}9409\approx0{,}99849$.</p><p>A szorzó 1-nél kisebb, tehát csökkenés történt: $1-0{,}99849=0{,}00151$, azaz kb. $0{,}15\%$.</p><p><strong>Válasz:</strong> a lakosság összességében kb. $0{,}15\%$-kal csökkent.</p>` },
  2: { sol: R`<p>Az oldatban $5\cdot0{,}4=2$ liter tiszta alkohol van; vízöntéskor ez nem változik. <span class="pt">1 pont</span></p><p>Ha $x$ liter vizet öntünk hozzá ($x>0$): $2=0{,}25(5+x)$, ebből $5+x=8$, $x=3$. <span class="pt">2 pont</span></p><p>Ha $y$ liter 70%-os oldatot öntünk hozzá ($y>0$): $2+0{,}7y=0{,}5(5+y)$, azaz $0{,}2y=0{,}5$, $y=2{,}5$. Ellenőrzés: $\frac{2+1{,}75}{7{,}5}=0{,}5$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> 3 liter vizet, illetve $2{,}5$ liter 70%-os oldatot kell hozzáönteni.</p>` },
  3: { hints: [R`Az akciós ár a beszerzési ár $1{,}3\cdot0{,}8$-szorosa.`],
    sol: R`<p>A 30%-os árrés szorzója $1{,}3$, a 20%-os árcsökkentésé $0{,}8$. Az akciós ár a beszerzési ár $1{,}3\cdot0{,}8=1{,}04$-szorosa.</p><p>Az $1{,}04$-szoros 4%-kal több az eredetinél. (Nem 10%, mert a 20%-ot már a megemelt árból vonják le.)</p><p><strong>Válasz:</strong> az akciós ár 4%-kal magasabb a beszerzési árnál.</p>` },
  4: { hints: [R`Ha egy-egy csökkentés $p\%$-os volt, a két csökkentés együttes szorzója $\left(1-\frac p{100}\right)^2$.`],
    sol: R`<p>Legyen egy csökkentés $p\%$-os, szorzója $q=1-\frac p{100}$, ahol $0<q<1$. Két csökkentés után az ár az eredeti $q^2$-szerese, és ez a 19%-os csökkenés miatt $0{,}81$. <span class="pt">2 pont</span></p><p>$q^2=0{,}81$, és $q>0$ miatt $q=0{,}9$ (a $-0{,}9$ nem lehet szorzó), tehát $p=10$. Ellenőrzés: $0{,}9\cdot0{,}9=0{,}81$ ✓. (Nem $9{,}5\%$: a második csökkentés már a kisebb árból számolódik.) <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> mindkét alkalommal 10%-kal csökkentették az árat.</p>` }
} };
window.FIX["oszthatosag"] = { p: {
  2: { sol: R`<p>Ha $n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}$, akkor osztóinak száma $(\alpha_1+1)\cdots(\alpha_r+1)$. Ez akkor 12, ha a kitevők eggyel növelt értékeinek szorzata $12$, $6\cdot2$, $4\cdot3$ vagy $3\cdot2\cdot2$. <span class="pt">2 pont</span></p><p>A legkisebb számot úgy kapjuk, ha a legnagyobb kitevő a legkisebb prímre kerül: $2^{11}=2048$; $2^5\cdot3=96$; $2^3\cdot3^2=72$; $2^2\cdot3\cdot5=60$. <span class="pt">2 pont</span></p><p>Ezek közül a legkisebb a 60; ellenőrzés: $d(60)=3\cdot2\cdot2=12$ ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a 60 a legkisebb pozitív egész, amelynek pontosan 12 pozitív osztója van.</p>` },
  4: { sol: R`<p>Átalakítás: $n^3+5n=(n^3-n)+6n=(n-1)n(n+1)+6n$. <span class="pt">2 pont</span></p><p>Három szomszédos egész között van páros és van 3-mal osztható, ezért $(n-1)n(n+1)$ osztható 2-vel és 3-mal, és mivel 2 és 3 relatív prímek, 6-tal is. <span class="pt">2 pont</span></p><p>$6n$ osztható 6-tal, és két 6-tal osztható szám összege is osztható 6-tal. Ellenőrzés: $n=2$: $8+10=18$ ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> $n^3+5n$ minden egész $n$-re osztható 6-tal.</p>` }
} };
window.FIX["szamrendszerek"] = { p: {
  1: { hints: [R`$2110_3=2\cdot27+1\cdot9+1\cdot3+0$.`],
    sol: R`<p>Mindkét számot 10-es számrendszerbe váltjuk a helyiértékek alapján: $2110_3=2\cdot3^3+1\cdot3^2+1\cdot3+0=54+9+3=66$.</p><p>$1022_4=1\cdot4^3+0\cdot4^2+2\cdot4+2=64+8+2=74$.</p><p>$74>66$.</p><p><strong>Válasz:</strong> a $1022_4$ a nagyobb.</p>` },
  2: { sol: R`<p>Legyen az alap $n$. A 6-os számjegy miatt $n\ge7$. <span class="pt">1 pont</span></p><p>Helyiértékekkel: $(4n+5)+(3n+6)=n^2+0\cdot n+3$, azaz $n^2-7n-8=0$. <span class="pt">2 pont</span></p><p>$(n-8)(n+1)=0$, ebből $n=8$ (a $-1$ nem lehet alap). Ellenőrzés: $45_8=37$, $36_8=30$, $103_8=67$, és $37+30=67$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a 8-as számrendszerben.</p>` },
  4: { sol: R`<p>Az alapnak legalább 3-nak kell lennie, mert a 2-es számjegy csak 2-nél nagyobb alapban fordulhat elő. <span class="pt">1 pont</span></p><p>A helyiértékek szerint $121_n=1\cdot n^2+2\cdot n+1$. <span class="pt">1 pont</span></p><p>Ez teljes négyzet: $n^2+2n+1=(n+1)^2$. Az $n+1$ alakja $n$ alapban $11_n$, tehát $121_n=(11_n)^2$, ugyanúgy, mint 10-esben $11^2=121$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $121_n$ minden $n\ge3$ alapban négyzetszám, az $n+1$ (azaz $11_n$) négyzete.</p>` }
} };
window.FIX["szamhalmazok"] = { p: {
  1: { hints: [R`Vond ki egymásból a két egyenletet: a végtelen szakasz kiesik.`],
    sol: R`<p>Legyen $x=0{,}24545\dots$ Ekkor $10x=2{,}4545\dots$ és $1000x=245{,}4545\dots$; a két szám tizedesvessző utáni része megegyezik.</p><p>Kivonva: $1000x-10x=990x=243$, így $x=\frac{243}{990}=\frac{27}{110}$ (9-cel egyszerűsítve). Ellenőrzés: $27:110=0{,}24545\dots$ ✓</p><p><strong>Válasz:</strong> $0{,}2\dot4\dot5=\frac{27}{110}$.</p>` },
  2: { sol: R`<p>Indirekt feltevés: $\sqrt3=\frac pq$, ahol $p,q$ pozitív egészek és a tört egyszerűsíthetetlen. Négyzetre emelve: $3q^2=p^2$. <span class="pt">1 pont</span></p><p>Ekkor $3\mid p^2$, és mivel 3 prím, $3\mid p$, azaz $p=3k$. Behelyettesítve $3q^2=9k^2$, $q^2=3k^2$, így $3\mid q$ is. <span class="pt">2 pont</span></p><p>Tehát $p$ és $q$ is osztható 3-mal, ami ellentmond az egyszerűsíthetetlenségnek: $\sqrt3$ irracionális. <span class="pt">1 pont</span></p><p>Ha $1+\sqrt3=r$ racionális lenne, akkor $\sqrt3=r-1$ is racionális lenne, mert két racionális szám különbsége racionális. Ez ellentmondás, tehát $1+\sqrt3$ irracionális. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $\sqrt3$ és $1+\sqrt3$ is irracionális.</p>` },
  4: { sol: R`<p>Legyen $x=0{,}142857142857\dots$ A szakasz 6 jegyű, ezért $10^6$-nal szorzunk: $10^6x=142\,857{,}142857\dots$ <span class="pt">1 pont</span></p><p>Kivonva: $999\,999x=142\,857$, $x=\frac{142\,857}{999\,999}$. <span class="pt">2 pont</span></p><p>Mivel $999\,999=7\cdot142\,857$, $x=\frac17$. Ellenőrzés: $1:7=0{,}142857\dots$ ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a szám $\frac17$.</p>` }
} };
window.FIX["hatvany-gyok"] = { p: {
  1: { sol: R`<p>Kivisszük a teljes négyzet tényezőket a gyökjel alól: $\sqrt{50}=5\sqrt2$, $\sqrt{18}=3\sqrt2$, $2\sqrt8=4\sqrt2$, így $5\sqrt2+3\sqrt2-4\sqrt2=4\sqrt2$.</p><p>A törtet $\sqrt3$-mal bővítjük: $\frac6{\sqrt3}=\frac{6\sqrt3}3=2\sqrt3$.</p><p><strong>Válasz:</strong> $4\sqrt2$, illetve $2\sqrt3$.</p>` },
  2: { sol: R`<p>A nevező konjugáltjával, $\sqrt5+1$-gyel bővítünk; a nevezőben nevezetes szorzat keletkezik: $(\sqrt5-1)(\sqrt5+1)=5-1=4$.</p><p>$\frac{4(\sqrt5+1)}4=\sqrt5+1$.</p><p><strong>Válasz:</strong> $\frac4{\sqrt5-1}=\sqrt5+1$.</p>` },
  3: { hints: [R`$(\sqrt[3]3)^6=3^2$ és $(\sqrt2)^6=2^3$.`],
    sol: R`<p>Mindkét szám pozitív. A 6. hatványra emelés a pozitív számokon szigorúan növekvő, ezért a sorrend nem változik. <span class="pt">2 pont</span></p><p>$(\sqrt[3]3)^6=3^2=9$ és $(\sqrt2)^6=2^3=8$, és $9>8$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $\sqrt[3]3$ a nagyobb.</p>` },
  5: { sol: R`<p>A négyzetgyök definíciója szerint $\sqrt{7+4\sqrt3}=2+\sqrt3$ pontosan akkor igaz, ha $2+\sqrt3\ge0$ és $(2+\sqrt3)^2=7+4\sqrt3$. <span class="pt">1 pont</span></p><p>$(2+\sqrt3)^2=4+4\sqrt3+3=7+4\sqrt3$. <span class="pt">2 pont</span></p><p>$2+\sqrt3>0$, tehát mindkét feltétel teljesül. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> az egyenlőség igaz.</p>` }
} };
window.FIX["logaritmus"] = { p: {
  1: { hints: [R`$\sqrt b=b^{1/2}$, így $\lg\sqrt b=\frac12\lg b$.`],
    sol: R`<p>A hányados logaritmusa a logaritmusok különbsége: $\lg\frac{a^3\sqrt b}{c^2}=\lg(a^3\sqrt b)-\lg c^2$.</p><p>A szorzat logaritmusa összeg, a hatványé szorzás: $\lg a^3+\lg b^{1/2}-\lg c^2=3\lg a+\frac12\lg b-2\lg c$.</p><p><strong>Válasz:</strong> $3\lg a+\frac12\lg b-2\lg c$.</p>` },
  2: { sol: R`<p>Áttérés 10-es alapra: $\log_ab=\frac{\lg b}{\lg a}$, $\log_ba=\frac{\lg a}{\lg b}$; a feltételek miatt $\lg a\ne0$ és $\lg b\ne0$. <span class="pt">1 pont</span></p><p>A szorzat: $\frac{\lg b}{\lg a}\cdot\frac{\lg a}{\lg b}=1$. <span class="pt">1 pont</span></p><p>A szorzatban minden tényezőt átírunk: $\frac{\lg3}{\lg2}\cdot\frac{\lg4}{\lg3}\cdots\frac{\lg32}{\lg31}$; az első számlálótól kezdve minden lg egyszer számlálóban, egyszer nevezőben szerepel, így $\frac{\lg32}{\lg2}$ marad. <span class="pt">2 pont</span></p><p>$\frac{\lg32}{\lg2}=\log_232=5$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> az azonosság igaz, a szorzat értéke 5.</p>` },
  3: { sol: R`<p>(a) A különbség a hányados logaritmusa: $\log_354-\log_32=\log_3\frac{54}2=\log_327=3$, mert $3^3=27$.</p><p>(b) A hatványozás azonossága és a logaritmus definíciója szerint: $2^{\log_27+1}=2^{\log_27}\cdot2=7\cdot2=14$.</p><p><strong>Válasz:</strong> (a) 3; (b) 14.</p>` },
  4: { sol: R`<p>Egy $N$ pozitív egész pontosan akkor $k$ jegyű, ha $10^{k-1}\le N<10^k$, azaz $k-1\le\lg N<k$. <span class="pt">1 pont</span></p><p>$\lg2^{100}=100\lg2\approx100\cdot0{,}30103=30{,}103$. <span class="pt">2 pont</span></p><p>Tehát $30\le\lg2^{100}<31$, azaz $10^{30}\le2^{100}<10^{31}$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a $2^{100}$ 31 jegyű.</p>` }
} };
window.FIX["algebrai-kifejezesek"] = { p: {
  1: { hints: [R`$x^2-4=(x-2)(x+2)$; a kikötéseket a szorzattá alakított nevezőből olvasd le.`],
    sol: R`<p>Kikötés: a nevező nem lehet 0, azaz $x\ne2$ és $x\ne-2$.</p><p>Szorzattá alakítás: $x^3-8=(x-2)(x^2+2x+4)$ és $x^2-4=(x-2)(x+2)$. Egyszerűsítve $(x-2)$-vel: $\frac{x^2+2x+4}{x+2}$.</p><p><strong>Válasz:</strong> $\frac{x^3-8}{x^2-4}=\frac{x^2+2x+4}{x+2}$, ha $x\ne\pm2$.</p>` },
  2: { sol: R`<p>Szorzattá alakítás: $n^5-n=n(n^4-1)=(n-1)n(n+1)(n^2+1)$. <span class="pt">1 pont</span></p><p>Három szomszédos egész, $(n-1)n(n+1)$, szorzata osztható 2-vel és 3-mal is. <span class="pt">2 pont</span></p><p>5-tel: ha $n$ 5-ös maradéka 0, 1 vagy 4, akkor $n$, $n-1$ vagy $n+1$ osztható 5-tel; ha 2 vagy 3, akkor $n^2+1$ maradéka $4+1=5$, illetve $9+1=10$, ami osztható 5-tel. <span class="pt">2 pont</span></p><p>2, 3 és 5 páronként relatív prímek, ezért a szorzat osztható $2\cdot3\cdot5=30$-cal. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> $n^5-n$ minden pozitív egész $n$-re osztható 30-cal.</p>` },
  4: { sol: R`<p>$99=9\cdot11$, és 9 és 11 relatív prímek, ezért elég megmutatni, hogy a szám 9-cel és 11-gyel is osztható. <span class="pt">1 pont</span></p><p>$2^{15}+1=(2^3)^5+1^5$; páratlan kitevőre $a^n+b^n$ osztható $a+b$-vel, így osztható $2^3+1=9$-cel. <span class="pt">2 pont</span></p><p>$2^{15}+1=(2^5)^3+1^3$, ami osztható $2^5+1=33$-mal, tehát 11-gyel is. Ellenőrzés: $2^{15}+1=32\,769=99\cdot331$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $2^{15}+1$ osztható 99-cel.</p>` }
} };
window.FIX["egyenlet-alapok"] = { p: {
  1: { sol: R`<p>Legyen a szám $10a+b$, ahol $a$ és $b$ számjegyek, $a\ne0$; a felcserélt szám $10b+a$.</p><p>A feltételek: $a+b=11$ és $(10b+a)-(10a+b)=27$, azaz $9(b-a)=27$, $b-a=3$.</p><p>A két egyenletet összeadva $2b=14$, $b=7$, ebből $a=4$. Ellenőrzés: $4+7=11$ ✓, $74-47=27$ ✓.</p><p><strong>Válasz:</strong> a szám 47.</p>` },
  2: { sol: R`<p>Értelmezési tartomány: $x^2-4\ge0$, azaz $x\le-2$ vagy $x\ge2$. <span class="pt">1 pont</span></p><p>Mindkét tag nemnegatív, összegük csak akkor 0, ha mindkettő 0: $x^2-4=0$ és $x+2=0$. <span class="pt">2 pont</span></p><p>A második egyenletből $x=-2$, ez az elsőt is kielégíti, és benne van az ÉT-ben. Ellenőrzés: $\sqrt0+|0|=0$ ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> az egyetlen megoldás $x=-2$.</p>` },
  4: { sol: R`<p>Legyen a gyorsabb csap ideje $x$ óra ($x>0$), a lassabbé $x+5$ óra. Egy óra alatt a medence $\frac1x$, illetve $\frac1{x+5}$ részét töltik meg, együtt a $\frac16$ részét: $\frac1x+\frac1{x+5}=\frac16$. <span class="pt">2 pont</span></p><p>Szorozva $6x(x+5)>0$-val: $6(x+5)+6x=x(x+5)$, azaz $x^2-7x-30=0$. <span class="pt">2 pont</span></p><p>$(x-10)(x+3)=0$; a $-3$ nem felel meg ($x>0$), tehát $x=10$, és a lassabb csap ideje 15 óra. Ellenőrzés: $\frac1{10}+\frac1{15}=\frac{3+2}{30}=\frac16$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> az egyik csap 10 óra, a másik 15 óra alatt tölti meg egyedül a medencét.</p>` }
} };
window.FIX["linearis"] = { p: {
  2: { sol: R`<p>Jelölje a számokat $x$, $y$, $z$: $x+y+z=30$, $2x=y+z+5$, $z=x-3$. <span class="pt">1 pont</span></p><p>Az első egyenletből $y+z=30-x$, ezt a másodikba írva $2x=35-x$, $x=\frac{35}3$. <span class="pt">2 pont</span></p><p>$z=x-3=\frac{26}3$, $y=30-\frac{35}3-\frac{26}3=\frac{29}3$. Ellenőrzés: $\frac{35+29+26}3=30$ ✓, $2x=\frac{70}3$ és $y+z+5=\frac{55}3+5=\frac{70}3$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a számok $\frac{35}3$, $\frac{29}3$ és $\frac{26}3$.</p>` },
  4: { sol: R`<p>A három egyenletet összeadva minden ismeretlen kétszer szerepel: $2(x+y+z)=22$, azaz $x+y+z=11$. <span class="pt">2 pont</span></p><p>Ebből kivonva egyenként az eredeti egyenleteket: $z=11-5=6$, $x=11-8=3$, $y=11-9=2$. <span class="pt">1 pont</span></p><p>Ellenőrzés: $3+2=5$ ✓, $2+6=8$ ✓, $3+6=9$ ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> $x=3$, $y=2$, $z=6$.</p>` }
} };
window.FIX["masodfoku"] = { p: {
  2: { sol: R`<p>Valós gyökök léte: $D=(p-2)^2-4(p-3)=p^2-8p+16=(p-4)^2\ge0$, tehát minden $p$-re vannak valós gyökök. <span class="pt">2 pont</span></p><p>Viète-formulák: $x_1+x_2=2-p$, $x_1x_2=p-3$, így $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=(2-p)^2-2(p-3)=p^2-6p+10$. <span class="pt">2 pont</span></p><p>Teljes négyzetté alakítva $(p-3)^2+1$, ennek minimuma $p=3$-nál $1$. Ellenőrzés: $p=3$-ra $x^2+x=0$, a gyökök $0$ és $-1$, négyzetösszegük $1$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $p=3$ esetén minimális a gyökök négyzetösszege, a minimum $1$.</p>` },
  4: { sol: R`<p>$x=1$ behelyettesítve: $1-(m+1)+m=0$, tehát $x=1$ minden $m$-re gyök. <span class="pt">1 pont</span></p><p>A gyöktényezős alak: $(x-1)(x-m)=0$, a gyökök $1$ és $m$. <span class="pt">2 pont</span></p><p>Az egyik a másik kétszerese: $m=2\cdot1$, azaz $m=2$, vagy $1=2m$, azaz $m=\frac12$. Ellenőrzés: $m=2$-re a gyökök 1 és 2 ✓; $m=\frac12$-re 1 és $\frac12$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $m=2$ vagy $m=\frac12$.</p>` }
} };
window.FIX["magasabb-gyokos"] = { p: {
  2: { hints: [R`Négyzetre emelés után másodfokú egyenletet kapsz; a kapott gyököket vesd össze a kikötéssel.`],
    sol: R`<p>Kikötés: $x+7\ge0$, és a jobb oldal a négyzetgyök értéke, ezért $x+1\ge0$, azaz $x\ge-1$.</p><p>Négyzetre emelve: $x+7=x^2+2x+1$, $x^2+x-6=0$, $(x+3)(x-2)=0$, $x=2$ vagy $x=-3$.</p><p>$x=-3<-1$, ez hamis gyök. Ellenőrzés $x=2$-re: $\sqrt9=3=2+1$ ✓.</p><p><strong>Válasz:</strong> az egyetlen megoldás $x=2$.</p>` },
  3: { hints: [R`Ha $x+y=s$ és $x-y=d$, akkor $x=\frac{s+d}2$, $y=\frac{s-d}2$.`],
    sol: R`<p>$(x+y)^2=x^2+y^2+2xy=25+24=49$ és $(x-y)^2=x^2+y^2-2xy=25-24=1$. <span class="pt">2 pont</span></p><p>Tehát $x+y=\pm7$ és $x-y=\pm1$; a négy kombinációból $x=\frac{s+d}2$, $y=\frac{s-d}2$: $(4;3)$, $(3;4)$, $(-3;-4)$, $(-4;-3)$. <span class="pt">2 pont</span></p><p>Ellenőrzés: mindegyikre $x^2+y^2=25$ és $xy=12$ ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a megoldások $(4;3)$, $(3;4)$, $(-3;-4)$ és $(-4;-3)$.</p>` },
  5: { sol: R`<p>Kikötés: $x\ge0$. Az egyik gyököt elkülönítve $\sqrt{x+5}=5-\sqrt x$; a jobb oldal nemnegatív kell legyen, így $x\le25$. <span class="pt">1 pont</span></p><p>Négyzetre emelve: $x+5=25-10\sqrt x+x$, az $x$ kiesik: $10\sqrt x=20$. <span class="pt">2 pont</span></p><p>$\sqrt x=2$, $x=4$, ami megfelel a kikötéseknek. Ellenőrzés: $\sqrt9+\sqrt4=3+2=5$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> az egyetlen megoldás $x=4$.</p>` }
} };
window.FIX["exp-log-egyenletek"] = { p: {
  2: { sol: R`<p>Kikötés: $x>0$. Ekkor $\lg x^2=2\lg x$. <span class="pt">1 pont</span></p><p>Új ismeretlen: $t=\lg x$, így $t^2-2t-3=0$, $(t-3)(t+1)=0$, $t=3$ vagy $t=-1$. <span class="pt">2 pont</span></p><p>$\lg x=3$-ból $x=1000$, $\lg x=-1$-ből $x=0{,}1$; mindkettő pozitív. Ellenőrzés: $9-6-3=0$ ✓; $1+2-3=0$ ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> $x=1000$ vagy $x=0{,}1$.</p>` },
  3: { sol: R`<p>A hatványozás azonossága szerint $2^{x+2}=4\cdot2^x$, így az egyenlet $4\cdot2^x-2^x=3\cdot2^x=24$.</p><p>$2^x=8=2^3$, és mivel a $2^x$ függvény kölcsönösen egyértelmű, $x=3$. Ellenőrzés: $2^5-2^3=32-8=24$ ✓.</p><p><strong>Válasz:</strong> $x=3$.</p>` },
  4: { sol: R`<p>Kikötés: $x>0$. <span class="pt">1 pont</span></p><p>Áttérés 2-es alapra: $\log_4x=\frac{\log_2x}{\log_24}=\frac{\log_2x}2$, így az egyenlet $\frac32\log_2x=6$. <span class="pt">2 pont</span></p><p>$\log_2x=4$, $x=16$. Ellenőrzés: $\log_216+\log_416=4+2=6$ ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> $x=16$.</p>` }
} };
window.FIX["trig-egyenletek"] = { p: {
  1: { hints: [R`$\cos x$-re másodfokú egyenletet kapsz: $2\cos^2x-3\cos x+1=0$.`],
    sol: R`<p>$\sin^2x=1-\cos^2x$ beírásával: $2-2\cos^2x+3\cos x-3=0$, azaz $2\cos^2x-3\cos x+1=0$.</p><p>A megoldóképlettel $\cos x=1$ vagy $\cos x=\frac12$; mindkettő a $[-1;1]$ intervallumba esik.</p><p>$\cos x=1$: $x=2k\pi$; $\cos x=\frac12$: $x=\pm\frac\pi3+2k\pi$, $k\in\mathbb Z$. Ellenőrzés $x=\frac\pi3$-ra: $2\cdot\frac34+\frac32-3=0$ ✓.</p><p><strong>Válasz:</strong> $x=2k\pi$ vagy $x=\pm\frac\pi3+2k\pi$, ahol $k\in\mathbb Z$.</p>` },
  2: { sol: R`<p>$\cos2x=1-2\sin^2x$ beírásával: $1-2\sin^2x=\sin x$, azaz $2\sin^2x+\sin x-1=0$. <span class="pt">2 pont</span></p><p>$\sin x$-re másodfokú: $\sin x=\frac12$ vagy $\sin x=-1$. <span class="pt">1 pont</span></p><p>A $[0;2\pi]$ intervallumban: $\sin x=\frac12$-ből $x=\frac\pi6$ vagy $x=\frac{5\pi}6$; $\sin x=-1$-ből $x=\frac{3\pi}2$. Ellenőrzés $x=\frac{3\pi}2$-re: $\cos3\pi=-1=\sin\frac{3\pi}2$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> három megoldás van: $\frac\pi6$, $\frac{5\pi}6$ és $\frac{3\pi}2$.</p>` },
  4: { sol: R`<p>Kikötés: $\cos x\ne0$. Ekkor $\frac{\sin x}{\cos x}=2\sin x$, rendezve $\sin x\left(\frac1{\cos x}-2\right)=0$. <span class="pt">2 pont</span></p><p>Szorzat akkor 0, ha valamelyik tényezője 0. $\sin x=0$: $x=k\pi$, itt $\cos x=\pm1\ne0$ ✓. <span class="pt">1 pont</span></p><p>$\frac1{\cos x}=2$, azaz $\cos x=\frac12$: $x=\pm\frac\pi3+2k\pi$. Ellenőrzés $x=\frac\pi3$-ra: $\sqrt3=2\cdot\frac{\sqrt3}2$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $x=k\pi$ vagy $x=\pm\frac\pi3+2k\pi$, ahol $k\in\mathbb Z$.</p>` }
} };
window.FIX["egyenlotlensegek"] = { p: {
  1: { hints: [R`A rendszer megoldása a két megoldáshalmaz metszete.`],
    sol: R`<p>Első egyenlőtlenség: $x^2-4x-5=(x+1)(x-5)\le0$. A főegyüttható pozitív, ezért a parabola a két gyök között van a tengely alatt: $-1\le x\le5$.</p><p>Második: $2x>4$, azaz $x>2$.</p><p>A rendszer megoldása a metszet: $[-1;5]\cap\,]2;\infty[\,=\,]2;5]$. Ellenőrzés: $x=5$: $0\le0$ és $7>1$ ✓; $x=2$: $3>1$ hamis, ezért a 2 nem megoldás ✓.</p><p><strong>Válasz:</strong> $2<x\le5$, azaz $x\in\,]2;5]$.</p>` },
  2: { hints: [R`$|x-a|<r\iff a-r<x<a+r$.`],
    sol: R`<p>$|x-2|$ az $x$ távolsága a 2-től a számegyenesen; ez kisebb 3-nál, ha $2-3<x<2+3$.</p><p>Tehát $-1<x<5$.</p><p><strong>Válasz:</strong> $x\in\,]-1;5[$.</p>` },
  3: { sol: R`<p>Kikötés: $x\ne1$. Szorzattá alakítva: $\frac{(x-2)(x+2)}{x-1}\le0$; a tényezők zérushelyei $-2$, $1$, $2$. <span class="pt">1 pont</span></p><p>Előjeltáblázat: $x<-2$: $\frac{(-)(-)}{(-)}<0$ ✓; $-2<x<1$: $\frac{(-)(+)}{(-)}>0$; $1<x<2$: $\frac{(-)(+)}{(+)}<0$ ✓; $x>2$: $>0$. <span class="pt">2 pont</span></p><p>Végpontok: $x=\pm2$-ben a tört értéke 0, ezek megoldások; $x=1$ nincs az ÉT-ben. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $x\le-2$ vagy $1<x\le2$, azaz $x\in\,]-\infty;-2]\cup\,]1;2]$.</p>` },
  5: { sol: R`<p>Az abszolút érték miatt a töréspont $x=-1$, két esetet vizsgálunk. <span class="pt">1 pont</span></p><p>1. eset, $x\ge-1$: $x+1>2x-4$, $x<5$; a feltétellel $-1\le x<5$. <span class="pt">2 pont</span></p><p>2. eset, $x<-1$: $-x-1>2x-4$, $-3x>-3$, $x<1$; a feltétellel $x<-1$. A két eset uniója: $x<5$. Ellenőrzés: $x=4$: $5>4$ ✓; $x=5$: $6>6$ hamis ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $x<5$, azaz $x\in\,]-\infty;5[$.</p>` }
} };
window.FIX["kozepertekek"] = { p: {
  1: { hints: [R`Alkalmazd a számtani és mértani közép közötti egyenlőtlenséget az $x$ és $\frac1x$ számokra.`],
    sol: R`<p>$x>0$ esetén $x$ és $\frac1x$ is pozitív, ezért alkalmazható rájuk a számtani és mértani közép közötti egyenlőtlenség: $\frac{x+\frac1x}2\ge\sqrt{x\cdot\frac1x}=1$.</p><p>Kettővel szorozva: $x+\frac1x\ge2$. Egyenlőség akkor van, ha a két szám egyenlő: $x=\frac1x$, azaz $x=1$ (mert $x>0$).</p><p><strong>Válasz:</strong> az egyenlőtlenség minden pozitív $x$-re igaz, egyenlőség pontosan $x=1$ esetén áll fenn.</p>` },
  2: { sol: R`<p>Legyen az alapél $a$, a magasság $m$ (dm, $a,m>0$). A térfogat $a^2m=1$, így $m=\frac1{a^2}$. A felül nyitott doboz felszíne $F=a^2+4am=a^2+\frac4a$. <span class="pt">2 pont</span></p><p>Három pozitív tagra bontjuk úgy, hogy szorzatuk állandó legyen: $F=a^2+\frac2a+\frac2a\ge3\sqrt[3]{a^2\cdot\frac2a\cdot\frac2a}=3\sqrt[3]4\approx4{,}76$. <span class="pt">2 pont</span></p><p>Egyenlőség akkor van, ha a három tag egyenlő: $a^2=\frac2a$, $a=\sqrt[3]2\approx1{,}26$ dm. <span class="pt">2 pont</span></p><p>$m=\frac1{a^2}=\frac{\sqrt[3]2}2\approx0{,}63$ dm, vagyis a magasság az alapél fele. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> az alapél kb. $1{,}26$ dm, a magasság kb. $0{,}63$ dm legyen; ekkor kb. $4{,}76\ \text{dm}^2$ anyag kell.</p>` },
  3: { hints: [R`Egyenlőség a két közép között akkor van, ha a két szám egyenlő.`],
    sol: R`<p>Pozitív számokra $a+b\ge2\sqrt{ab}$ (a számtani és mértani közép közötti egyenlőtlenség kétszerese). Itt $ab=36$, ezért $a+b\ge2\sqrt{36}=12$.</p><p>Egyenlőség $a=b$ esetén van: $a^2=36$, $a=b=6$; ekkor az összeg valóban 12.</p><p><strong>Válasz:</strong> az összeg legalább 12, és ezt a 6 és 6 számpárnál éri el.</p>` },
  4: { sol: R`<p>$a,b>0$, így $\sqrt{ab}>0$ és $a+b>0$. <span class="pt">1 pont</span></p><p>Az állítást a pozitív $\frac{a+b}{\sqrt{ab}}$-vel szorozva ekvivalens alakot kapunk: $\frac{2ab}{\sqrt{ab}}\le a+b$, azaz $2\sqrt{ab}\le a+b$. <span class="pt">2 pont</span></p><p>Ez a számtani és mértani közép közötti egyenlőtlenség, $\sqrt{ab}\le\frac{a+b}2$, ami igaz. Mivel ekvivalens átalakításokat végeztünk, az eredeti állítás is igaz; egyenlőség pontosan $a=b$ esetén van. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> két pozitív szám harmonikus közepe nem nagyobb a mértani közepüknél.</p>` }
} };
/* ---------- új szöveges, modellalkotó feladatok (felülvizsgálat 7. pont) ---------- */
const add = (id, list) => { const f = window.FIX[id] = window.FIX[id] || {}; f.pAdd = (f.pAdd || []).concat(list); };
add("egyenlet-alapok", [
  { lvl: 2, t: 5, pts: 4, q: R`Egy kerékpáros A-ból B-be átlagosan 18 km/h, visszafelé 12 km/h sebességgel haladt. Az oda-vissza út összesen 5 óráig tartott. Milyen messze van egymástól A és B? Mekkora volt a teljes útra számított átlagsebesség?`,
    hints: [R`Legyen a távolság $d$ km; az idő $=\frac{\text{út}}{\text{sebesség}}$.`, R`$\frac d{18}+\frac d{12}=5$.`],
    sol: R`<p>Legyen A és B távolsága $d$ km ($d>0$). Az odaút ideje $\frac d{18}$, a visszaúté $\frac d{12}$ óra, így $\frac d{18}+\frac d{12}=5$.</p><p>36-tal szorozva: $2d+3d=180$, $d=36$. Ellenőrzés: $2+3=5$ óra ✓.</p><p>Az átlagsebesség az összes út osztva az összes idővel: $\frac{72}5=14{,}4$ km/h (nem a két sebesség számtani közepe).</p><p><strong>Válasz:</strong> A és B távolsága 36 km, az átlagsebesség $14{,}4$ km/h.</p>`,
    diag: [[R`Az átlagsebességet a két sebesség számtani közepeként számoltam.`, "hibak"]] }
]);
add("linearis", [
  { lvl: 2, t: 5, pts: 4, q: R`Egy színházban a felnőttjegy 3000 Ft, a diákjegy 1800 Ft. Egy előadásra 250 jegyet adtak el, összesen 618 000 Ft-ért. Hány diákjegy kelt el?`,
    hints: [R`Két ismeretlen: $x$ felnőtt- és $y$ diákjegy.`, R`$x+y=250$ és $3000x+1800y=618\,000$.`],
    sol: R`<p>Legyen $x$ a felnőtt-, $y$ a diákjegyek száma (nemnegatív egészek): $x+y=250$ és $3000x+1800y=618\,000$.</p><p>Az elsőből $x=250-y$; behelyettesítve $750\,000-3000y+1800y=618\,000$, $1200y=132\,000$, $y=110$, így $x=140$. Ellenőrzés: $140\cdot3000+110\cdot1800=420\,000+198\,000=618\,000$ ✓.</p><p><strong>Válasz:</strong> 110 diákjegy (és 140 felnőttjegy) kelt el.</p>`,
    diag: [[R`Nem tudtam felírni a második egyenletet.`, "peldak"]] }
]);
add("masodfoku", [
  { lvl: 3, t: 7, pts: 5, q: R`Egy $24\ \text{m}\times16\ \text{m}$-es téglalap alakú kert köré mindenhol egyforma szélességű járdát építenek. A járda területe $176\ \text{m}^2$. Milyen széles a járda?`,
    hints: [R`Legyen a járda szélessége $x$ m; a kert és a járda együtt $(24+2x)\times(16+2x)$-es téglalap.`, R`A járda területe a nagy és a kis téglalap területének különbsége.`],
    sol: R`<p>Legyen a járda szélessége $x$ méter ($x>0$). A kert a járdával együtt $(24+2x)$ m $\times$ $(16+2x)$ m-es téglalap. <span class="pt">1 pont</span></p><p>A járda területe: $(24+2x)(16+2x)-24\cdot16=176$, azaz $4x^2+80x=176$. <span class="pt">2 pont</span></p><p>$x^2+20x-44=0$, $(x+22)(x-2)=0$; a $-22$ nem felel meg ($x>0$), tehát $x=2$. Ellenőrzés: $28\cdot20-384=560-384=176$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a járda 2 m széles.</p>`,
    diag: [[R`A járda szélességét csak egyszer adtam hozzá az oldalakhoz.`, "hibak"]] }
]);
add("egyenlotlensegek", [
  { lvl: 2, t: 5, pts: 4, q: R`Egy mobilszolgáltatónál az A csomag havi díja 3000 Ft, és percenként 20 Ft-ot kell fizetni; a B csomag havi díja 5000 Ft, percdíja 8 Ft. Havonta hány beszélt perctől olcsóbb a B csomag? (A percdíjat egész percekre számlázzák.)`,
    hints: [R`$x$ perc esetén a költség: A: $3000+20x$, B: $5000+8x$.`, R`Oldd meg az $5000+8x<3000+20x$ egyenlőtlenséget, és vedd figyelembe, hogy $x$ egész.`],
    sol: R`<p>$x$ beszélt perc esetén ($x\ge0$ egész) a havi költség: A: $3000+20x$, B: $5000+8x$ Ft.</p><p>A B akkor olcsóbb, ha $5000+8x<3000+20x$, azaz $2000<12x$, $x>166{,}\dot6$. Az egész számok közül $x\ge167$. Ellenőrzés: 167 percnél A: $6340$ Ft, B: $6336$ Ft ✓; 166 percnél A: $6320$, B: $6328$ Ft.</p><p><strong>Válasz:</strong> havi 167 perctől olcsóbb a B csomag.</p>`,
    diag: [[R`Rossz irányú egyenlőtlenséget írtam fel.`, "modszer"]] }
]);
add("exp-log-egyenletek", [
  { lvl: 2, t: 5, pts: 4, q: R`Egy baktériumtenyészet egyedszáma 3 óránként megduplázódik; kezdetben 500 baktérium van. Hány baktérium lesz 1 nap múlva? Hány óra múlva éri el az egyedszám az 1 milliót?`,
    hints: [R`$t$ óra múlva az egyedszám $N(t)=500\cdot2^{t/3}$.`, R`$500\cdot2^{t/3}=10^6$-ból $2^{t/3}=2000$; vegyél logaritmust.`],
    sol: R`<p>A modell: $t$ óra múlva $N(t)=500\cdot2^{t/3}$ baktérium van ($t\ge0$). 1 nap = 24 óra: $N(24)=500\cdot2^8=128\,000$.</p><p>$500\cdot2^{t/3}=10^6$, $2^{t/3}=2000$, $\frac t3=\log_22000=\frac{\lg2000}{\lg2}\approx10{,}97$, így $t\approx32{,}9$ óra.</p><p><strong>Válasz:</strong> 1 nap múlva $128\,000$ baktérium lesz; kb. $32{,}9$ óra múlva éri el az 1 milliót.</p>`,
    diag: [[R`A $2^{24}$-nel számoltam $2^8$ helyett.`, "hibak"]] },
  { lvl: 3, t: 8, pts: 6, q: R`Egy gyógyszer koncentrációja a vérben óránként 15%-kal csökken; a beadás után közvetlenül $80\ \text{mg/l}$. (a) Mennyi lesz a koncentráció 5 óra múlva? (b) Mennyi idő múlva csökken $20\ \text{mg/l}$ alá?`,
    hints: [R`A csökkenés szorzója $0{,}85$: $c(t)=80\cdot0{,}85^t$.`, R`(b) $0{,}85^t<0{,}25$; logaritmálásnál figyelj: $\lg0{,}85<0$, a reláció megfordul.`],
    sol: R`<p>Modell: $t$ óra múlva a koncentráció $c(t)=80\cdot0{,}85^t$ mg/l ($t\ge0$). <span class="pt">1 pont</span></p><p>(a) $c(5)=80\cdot0{,}85^5\approx35{,}5$ mg/l. <span class="pt">2 pont</span></p><p>(b) $80\cdot0{,}85^t<20$, $0{,}85^t<0{,}25$. Mindkét oldal 10-es alapú logaritmusát véve: $t\cdot\lg0{,}85<\lg0{,}25$; mivel $\lg0{,}85<0$, osztáskor a reláció megfordul: $t>\frac{\lg0{,}25}{\lg0{,}85}\approx8{,}53$. <span class="pt">3 pont</span></p><p><strong>Válasz:</strong> (a) kb. $35{,}5\ \text{mg/l}$; (b) kb. $8{,}53$ óra (8 óra 32 perc) múlva csökken $20\ \text{mg/l}$ alá.</p>`,
    diag: [[R`Logaritmáláskor nem fordítottam meg a relációjelet.`, "hibak"], [R`Lineáris csökkenéssel számoltam.`, "fogalmak"]] }
]);

/* ---------- 16 pontos, II. részes feladatok (felülvizsgálat 5. pont) ---------- */
add("exp-log-egyenletek", [
  { lvl: 4, t: 40, pts: 16, q: R`Egy város lakossága 2020 elején 40 000 fő volt, és azóta évente 1,5%-kal nő.<br>a) Hány lakosa lesz a városnak 2030 elején, ha a növekedés üteme nem változik?<br>b) Melyik év elején haladja meg először a lakosság az 50 000 főt?<br>c) A szomszédos város lakossága 2020 elején 52 000 fő volt, és évente 0,5%-kal csökken. Melyik év elején lesz először több lakosa az első városnak, mint a szomszédosnak?<br>d) Hány százalékos éves növekedés kellett volna ahhoz, hogy az első város lakossága már 2030 elejére elérje az 50 000 főt?`,
    hints: [R`$n$ év múlva a lakosság $40\,000\cdot1{,}015^n$.`, R`b) $1{,}015^n>1{,}25$; logaritmálj.`, R`c) $40\,000\cdot1{,}015^n>52\,000\cdot0{,}995^n$, azaz $\left(\frac{1{,}015}{0{,}995}\right)^n>1{,}3$.`, R`d) $q^{10}=1{,}25$.`],
    sol: R`<p>a) Modell: $n$ év múlva a lakosság $L(n)=40\,000\cdot1{,}015^n$. <span class="pt">1 pont</span></p><p>$L(10)=40\,000\cdot1{,}015^{10}\approx46\,422$ fő. <span class="pt">2 pont</span></p><p>b) $40\,000\cdot1{,}015^n>50\,000$, $1{,}015^n>1{,}25$, $n>\frac{\lg1{,}25}{\lg1{,}015}\approx14{,}99$. <span class="pt">2 pont</span></p><p>A legkisebb egész $n=15$: ellenőrzés $L(14)\approx49\,270$, $L(15)\approx50\,009$ ✓, tehát 2035 elején. <span class="pt">2 pont</span></p><p>c) A szomszéd város lakossága $S(n)=52\,000\cdot0{,}995^n$. Feltétel: $40\,000\cdot1{,}015^n>52\,000\cdot0{,}995^n$, azaz $\left(\frac{1{,}015}{0{,}995}\right)^n>1{,}3$. <span class="pt">2 pont</span></p><p>$n>\frac{\lg1{,}3}{\lg\frac{1{,}015}{0{,}995}}\approx13{,}18$, így $n=14$. <span class="pt">2 pont</span></p><p>Ellenőrzés: $n=13$-ra $48\,542<48\,720$, $n=14$-re $49\,270>48\,476$ ✓; tehát 2034 elején. <span class="pt">1 pont</span></p><p>d) A keresett éves szorzó $q$: $40\,000\cdot q^{10}=50\,000$, $q^{10}=1{,}25$, $q=\sqrt[10]{1{,}25}\approx1{,}0226$. <span class="pt">3 pont</span></p><p>Ez kb. $2{,}26\%$-os éves növekedés. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a) kb. $46\,422$ fő; b) 2035 elején; c) 2034 elején; d) kb. $2{,}26\%$-os éves növekedés kellett volna.</p>`,
    diag: [[R`Lineáris növekedéssel számoltam (évente ugyanannyi fő).`, "fogalmak"], [R`A logaritmusos egyenlőtlenségnél elakadtam.`, "modszer"], [R`Nem ellenőriztem a kerekítés után kapott évet.`, "hibak"]] }
]);
add("egyenlet-alapok", [
  { lvl: 4, t: 40, pts: 16, q: R`Egy kirándulócsoport 72 000 Ft-ért bérel buszt, a költséget egyenlő részekben osztják el egymás között.<br>a) Ha 4-gyel többen lennének, fejenként 1500 Ft-tal kevesebbet kellene fizetniük. Hányan vannak?<br>b) Fejenként mennyit fizetnek?<br>c) A busz legfeljebb 50 utast vihet. Hány olyan létszám van 1 és 50 között, amelynél a fejenkénti busz-költség pontosan kerek százas (egész Ft-ban, 100-zal osztható)?<br>d) Egy másik alkalommal a busz ugyanennyibe kerül, és mindenki fizet még 1200 Ft múzeumi belépőt. Hány résztvevő esetén lesz a fejenkénti teljes költség legfeljebb 3000 Ft? Ezek közül melyik létszámoknál lesz a busz-költség kerek százas?`,
    hints: [R`a) $\frac{72\,000}x-\frac{72\,000}{x+4}=1500$, ahol $x$ pozitív egész.`, R`c) $\frac{72\,000}n$ pontosan akkor osztható 100-zal, ha $\frac{720}n$ egész, azaz $n\mid720$.`, R`c) $720=2^4\cdot3^2\cdot5$; sorold fel az 50-nél nem nagyobb osztóit.`, R`d) $\frac{72\,000}n+1200\le3000$ és $n\le50$.`],
    sol: R`<p>a) Legyen a létszám $x$ ($x$ pozitív egész). A feltétel: $\frac{72\,000}x-\frac{72\,000}{x+4}=1500$. <span class="pt">2 pont</span></p><p>$x(x+4)$-gyel szorozva: $72\,000\cdot4=1500x(x+4)$, azaz $x^2+4x-192=0$. <span class="pt">2 pont</span></p><p>$(x-12)(x+16)=0$, a pozitív megoldás $x=12$. <span class="pt">1 pont</span></p><p>b) Fejenként $\frac{72\,000}{12}=6000$ Ft-ot fizetnek. (Ellenőrzés: 16 főnél $4500$ Ft, ami $1500$ Ft-tal kevesebb ✓.) <span class="pt">1 pont</span></p><p>c) $\frac{72\,000}n=100\cdot\frac{720}n$, ez pontosan akkor kerek százas, ha $n$ osztója 720-nak. <span class="pt">2 pont</span></p><p>$720=2^4\cdot3^2\cdot5$; 50-nél nem nagyobb osztói: 1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 30, 36, 40, 45, 48. <span class="pt">2 pont</span></p><p>Ez 20 létszám. <span class="pt">1 pont</span></p><p>d) $\frac{72\,000}n+1200\le3000$, $\frac{72\,000}n\le1800$, $n\ge40$; a busz miatt $n\le50$, tehát $40\le n\le50$. <span class="pt">3 pont</span></p><p>Ezek közül a c) rész szerint kerek százas a busz-költség $n=40$ (1800 Ft), $n=45$ (1600 Ft) és $n=48$ (1500 Ft) esetén. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a) 12-en vannak; b) fejenként 6000 Ft-ot fizetnek; c) 20 ilyen létszám van; d) 40 és 50 fő között, ezek közül 40, 45 és 48 főnél kerek százas a busz-költség.</p>`,
    diag: [[R`Az a) részben nem tudtam felírni az egyenletet.`, "peldak"], [R`A c) részben nem jöttem rá, hogy az osztókat kell keresni.`, "modszer"], [R`A d) részben elfelejtettem a felső korlátot (50 fő).`, "hibak"]] }
]);
})();


;

/* 3. témakör – javítások a tanári felülvizsgálat alapján (lásd js/app.js, FIX).
   p[i]: a lecke i-edik (végleges sorszámú) feladata. sol: teljes, érettségi formájú megoldás részpontokkal
   (<span class="pt">n pont</span>, összegük = a feladat pontszáma) és „Válasz:” mondattal; hints: hozzáfűzött tipp. */
(function () {
const R = String.raw;
window.FIX["fuggveny-fogalom"] = { p: {
  1: { hints: [R`Az inverz értelmezési tartománya az eredeti függvény értékkészlete.`],
    sol: R`<p>Az $f$ kölcsönösen egyértelmű (az $\frac{x+1}{x-2}=1+\frac3{x-2}$ alakból látszik, hogy minden értéket legfeljebb egyszer vesz fel). Írjuk $y=\frac{x+1}{x-2}$, és fejezzük ki $x$-et: $y(x-2)=x+1$.</p><p>$yx-2y=x+1$, $x(y-1)=2y+1$, és $y\ne1$ esetén $x=\frac{2y+1}{y-1}$. Az $y=1$ értéket $f$ nem veszi fel, így $f$ értékkészlete $\mathbb R\setminus\{1\}$.</p><p>A változókat visszacserélve: $f^{-1}(x)=\frac{2x+1}{x-1}$, $x\ne1$. Ellenőrzés: $f(0)=-\frac12$ és $f^{-1}\!\left(-\frac12\right)=\frac{0}{-\frac32}=0$ ✓.</p><p><strong>Válasz:</strong> $f^{-1}(x)=\frac{2x+1}{x-1}$, értelmezési tartománya $\mathbb R\setminus\{1\}$.</p>` },
  2: { sol: R`<p>$(f\circ g)(x)=f(g(x))=\sqrt{4-x^2}$. <span class="pt">1 pont</span></p><p>Értelmezési tartomány: a gyökjel alatt nemnegatív szám áll, $4-x^2\ge0$, azaz $-2\le x\le2$. <span class="pt">1 pont</span></p><p>$x\in[-2;2]$ esetén $4-x^2$ minden értéket felvesz a $[0;4]$ intervallumból (0-t $x=\pm2$-ben, 4-et $x=0$-ban), a négyzetgyökfüggvény ezt a $[0;2]$ intervallumra képezi. (A grafikon egy origó középpontú, 2 sugarú félkör.) <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $D_{f\circ g}=[-2;2]$, $R_{f\circ g}=[0;2]$.</p>` },
  3: { sol: R`<p>A belső függvényt számoljuk ki először: $(f\circ g)(2)=f(g(2))=f(4)=3\cdot4-1=11$, és $(g\circ f)(2)=g(f(2))=g(5)=25$. (A kettő különbözik: a kompozíció nem felcserélhető.)</p><p>$f(g(x))=3x^2-1$, így az egyenlet $3x^2-1=11$, $x^2=4$, $x=\pm2$. Ellenőrzés: $f(g(\pm2))=f(4)=11$ ✓.</p><p><strong>Válasz:</strong> $(f\circ g)(2)=11$, $(g\circ f)(2)=25$, az egyenlet megoldásai $x=2$ és $x=-2$.</p>` },
  4: { sol: R`<p>Elég belátni, hogy $f$ szigorúan növekvő, mert akkor különböző helyeken különböző értéket vesz fel. Legyen $x_1<x_2$. <span class="pt">1 pont</span></p><p>A köbfüggvény szigorúan növekvő, ezért $x_1^3<x_2^3$; továbbá $x_1<x_2$. <span class="pt">1 pont</span></p><p>A két egyirányú egyenlőtlenséget összeadva $x_1^3+x_1<x_2^3+x_2$, azaz $f(x_1)<f(x_2)$: $f$ szigorúan növekvő, tehát kölcsönösen egyértelmű. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> az $f(x)=x^3+x$ függvény kölcsönösen egyértelmű.</p>` }
} };
window.FIX["alapfuggvenyek"] = { p: {
  1: { hints: [R`Zérushely: $2^x=4=2^2$.`],
    sol: R`<p>A $g$ grafikonja a $2^x$ grafikonjának 4 egységgel lefelé tolt képe. Ezért $D_g=\mathbb R$, az értékkészlet $]-4;\infty[$, és az $y=-4$ egyenes vízszintes aszimptota.</p><p>Zérushely: $2^x-4=0$, $2^x=2^2$, $x=2$. Mivel $2^x$ szigorúan nő, $g$ is szigorúan nő; így $x<2$-re $g(x)<0$, $x>2$-re $g(x)>0$.</p><p><strong>Válasz:</strong> $D=\mathbb R$, $R=]-4;\infty[$, zérushely $x=2$, szigorúan növekvő, $x<2$-re negatív, $x>2$-re pozitív.</p>` },
  2: { sol: R`<p>Teljes négyzetté alakítás: $x^2-4x+5=(x-2)^2+1\ge1>0$ minden valós $x$-re, ezért $D_f=\mathbb R$. <span class="pt">2 pont</span></p><p>A belső kifejezés értékkészlete $[1;\infty[$ (az 1-et $x=2$-ben veszi fel, és minden nagyobb értéket is). Az $\lg$ szigorúan növekvő, így $R_f=[\lg1;\infty[=[0;\infty[$. <span class="pt">2 pont</span></p><p>A minimum ott van, ahol a belső kifejezés minimális: $x=2$-ben, $f(2)=\lg1=0$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> $D_f=\mathbb R$, $R_f=[0;\infty[$, a minimum helye $x=2$, értéke $0$.</p>` },
  4: { sol: R`<p>$x^2-2x-3=(x-1)^2-4$; zérushelyei $-1$ és $3$, a parabola csúcsa $(1;-4)$. <span class="pt">1 pont</span></p><p>Az abszolút érték a $]-1;3[$ intervallumon az $x$-tengely alatti részt felfelé tükrözi: a csúcs képe $(1;4)$. Zérushelyek: $-1$ és $3$, itt van a minimum, értéke $0$. <span class="pt">2 pont</span></p><p>Helyi maximum $x=1$-ben, értéke 4; abszolút maximum nincs, mert a függvény felülről nem korlátos. Csökken: $]-\infty;-1]$ és $[1;3]$; nő: $[-1;1]$ és $[3;\infty[$; $R_f=[0;\infty[$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> zérushelyek $-1$ és $3$ (itt minimum, értéke 0), helyi maximum $(1;4)$; csökken $]-\infty;-1]$-en és $[1;3]$-on, nő $[-1;1]$-en és $[3;\infty[$-en.</p>` }
} };
window.FIX["transzformaciok"] = { p: {
  1: { hints: [R`Az aszimptoták is eltolódnak: a függőleges $x=1$, a vízszintes $y=1$ lesz.`],
    sol: R`<p>Az $\frac1x$ grafikonját 1-gyel jobbra toljuk, az $y$ tengely mentén kétszeresére nyújtjuk, majd 1-gyel feltoljuk. Hiperbolát kapunk, aszimptotái $x=1$ és $y=1$.</p><p>$D_f=\mathbb R\setminus\{1\}$, $R_f=\mathbb R\setminus\{1\}$; mindkét ágán szigorúan csökken. Zérushely: $\frac2{x-1}=-1$, $x-1=-2$, $x=-1$; az $y$ tengelyt $f(0)=-1$-ben metszi.</p><p><strong>Válasz:</strong> hiperbola $x=1$ és $y=1$ aszimptotákkal; $D=R=\mathbb R\setminus\{1\}$, mindkét ágon szigorúan csökkenő, zérushelye $x=-1$.</p>` },
  2: { sol: R`<p>A belső függvény $\frac x2-\frac\pi4=\frac12\left(x-\frac\pi2\right)$: a $\cos$ grafikonja az $x$ tengely mentén kétszeresére nyúlik, és $\frac\pi2$-vel jobbra tolódik. A periódus $\frac{2\pi}{1/2}=4\pi$. <span class="pt">2 pont</span></p><p>A $\cos$ értékkészlete $[-1;1]$, a háromszoros nyújtás után $R_g=[-3;3]$. <span class="pt">1 pont</span></p><p>Maximum ott van, ahol a koszinusz értéke 1: $\frac x2-\frac\pi4=2k\pi$, azaz $x=\frac\pi2+4k\pi$, $k\in\mathbb Z$; itt $g(x)=3$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a periódus $4\pi$, az értékkészlet $[-3;3]$, a maximumhelyek $x=\frac\pi2+4k\pi$ ($k\in\mathbb Z$), a maximum 3.</p>` },
  4: { sol: R`<p>2-vel balra tolás: $\log_2(x+2)$; tükrözés az $x$ tengelyre: $h(x)=-\log_2(x+2)$. <span class="pt">1 pont</span></p><p>Értelmezési tartomány: $x+2>0$, azaz $x>-2$; a függőleges aszimptota $x=-2$. <span class="pt">1 pont</span></p><p>Zérushely: $\log_2(x+2)=0$, $x+2=1$, $x=-1$. A $\log_2$ szigorúan nő, a tükrözés után $h$ szigorúan csökkenő; $R_h=\mathbb R$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $h(x)=-\log_2(x+2)$, $D_h=]-2;\infty[$, zérushelye $x=-1$, szigorúan csökkenő.</p>` }
} };
window.FIX["fuggveny-jellemzes"] = { p: {
  1: { hints: [R`Alakítsd teljes négyzetté a kapott másodfokú kifejezést.`],
    sol: R`<p>Legyen az egyik szám $x$, a másik $12-x$, ahol $0<x<12$. A négyzetösszeg $f(x)=x^2+(12-x)^2=2x^2-24x+144$.</p><p>Teljes négyzetté alakítva $f(x)=2(x-6)^2+72$; ez $x=6$-nál minimális, és $6$ beleesik a $]0;12[$ intervallumba. A minimum $72$.</p><p><strong>Válasz:</strong> akkor minimális, ha mindkét szám 6; ekkor a négyzetösszeg 72.</p>` },
  2: { sol: R`<p>Helyezzük a háromszöget koordináta-rendszerbe: a derékszögű csúcs az origó, a befogók a tengelyeken (16 cm az $x$, 12 cm az $y$ tengelyen). Az átfogó egyenese $\frac x{16}+\frac y{12}=1$, azaz $y=12-\frac34x$. <span class="pt">2 pont</span></p><p>A téglalap egyik csúcsa az átfogón van: oldalai $x$ és $12-\frac34x$, területe $T(x)=x\left(12-\frac34x\right)=-\frac34x^2+12x$, ahol $0<x<16$. <span class="pt">2 pont</span></p><p>A lefelé nyíló parabola csúcsa $x=-\frac{12}{2\cdot(-3/4)}=8$, ami az intervallumban van; $T(8)=8\cdot6=48$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a legnagyobb téglalap $8\ \text{cm}\times6\ \text{cm}$-es, területe $48\ \text{cm}^2$ (a háromszög területének fele).</p>` },
  4: { sol: R`<p>Legyen a fal menti oldal $x$, a két falra merőleges oldal $\frac{40-x}2$. A terület $T(x)=x\cdot\frac{40-x}2=-\frac12x^2+20x$, a parabola csúcsa $x=20$-nál van. <span class="pt">2 pont</span></p><p>(a) A feltétel $0<x\le30$; a csúcs ebben benne van, így a maximum $T(20)=20\cdot10=200$. <span class="pt">2 pont</span></p><p>(b) Most $0<x\le15$; a csúcs kívül esik, és a parabola $x<20$-ra növekvő, ezért a maximum a végpontban van: $x=15$, a merőleges oldalak $12{,}5$ m, $T=15\cdot12{,}5=187{,}5$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> (a) $200\ \text{m}^2$ (20 m a fal mentén, 10–10 m merőlegesen); (b) $187{,}5\ \text{m}^2$ (15 m a fal mentén, $12{,}5$–$12{,}5$ m merőlegesen).</p>` }
} };
window.FIX["sorozatok"] = { p: {
  1: { sol: R`<p>Első határérték: a számlálót és a nevezőt $n^2$-tel osztva $\frac{\frac5n-\frac2{n^2}}{1+\frac1{n^2}}$; a számláló 0-hoz, a nevező 1-hez tart, így a hányados határértéke $\frac01=0$.</p><p>Második: $\left(\frac23\right)^n\to0$, mert $\left|\frac23\right|<1$, és $4+\frac1n\to4$. Szorzat határértéke a határértékek szorzata: $0\cdot4=0$.</p><p><strong>Válasz:</strong> mindkét határérték $0$.</p>` },
  2: { hints: [R`$|a_n-3|=\frac6{n+2}<\varepsilon$ akkor teljesül, ha $n+2>\frac6\varepsilon$.`],
    sol: R`<p>$a_n-3=\frac{3n-3(n+2)}{n+2}=-\frac6{n+2}$, így $|a_n-3|=\frac6{n+2}$. <span class="pt">2 pont</span></p><p>$\frac6{n+2}<\varepsilon\iff n>\frac6\varepsilon-2$. Bármely $\varepsilon>0$-hoz van ilyen küszöbindex ($N\ge\frac6\varepsilon-2$), tehát a definíció szerint $\lim a_n=3$. <span class="pt">2 pont</span></p><p>$\varepsilon=0{,}001$: $n>6000-2=5998$, a küszöbindex $N=5998$. Ellenőrzés: $n=5999$-re $\frac6{6001}<0{,}001$ ✓, $n=5998$-ra $\frac6{6000}=0{,}001$, ami nem kisebb ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a határérték 3; $\varepsilon=0{,}001$-hez a küszöbindex $N=5998$ (minden $n>5998$-ra $|a_n-3|<0{,}001$).</p>` },
  3: { hints: [R`Ha $n\to\infty$, akkor $\frac1n\to0$ és $\frac1{n^2}\to0$.`],
    sol: R`<p>A számlálót és a nevezőt is $n^2$-tel, a legnagyobb kitevőjű taggal osztjuk: $\frac{n^2+1}{2n^2-n}=\frac{1+\frac1{n^2}}{2-\frac1n}$.</p><p>$\frac1{n^2}\to0$ és $\frac1n\to0$, ezért a hányados határértéke $\frac{1+0}{2-0}=\frac12$.</p><p><strong>Válasz:</strong> a határérték $\frac12$.</p>` },
  4: { sol: R`<p>Korlátosság indukcióval. Kezdőlépés: $a_1=1$, $0<1<2$ ✓. <span class="pt">1 pont</span></p><p>Indukciós lépés: ha $0<a_k<2$, akkor $2<2+a_k<4$, gyököt vonva (a gyökfüggvény szigorúan nő) $\sqrt2<a_{k+1}<2$, tehát $0<a_{k+1}<2$. Így minden $n$-re $0<a_n<2$. <span class="pt">2 pont</span></p><p>Monotonitás: $a_n$ és $a_{n+1}$ pozitív, ezért $a_{n+1}>a_n\iff a_{n+1}^2>a_n^2\iff2+a_n>a_n^2\iff(a_n-2)(a_n+1)<0$. <span class="pt">2 pont</span></p><p>Az első rész szerint $a_n-2<0$ és $a_n+1>0$, tehát a szorzat negatív, a sorozat szigorúan növekvő. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> minden $n$-re $0<a_n<2$, és a sorozat szigorúan növekvő. (Korlátos és monoton, ezért konvergens; határértéke az $A=\sqrt{2+A}$ egyenletből $A=2$.)</p>` }
} };
window.FIX["szamtani-mertani"] = { p: {
  1: { hints: [R`$a_3=a_1q^2$, így $q^2=9$, $q=3$ vagy $q=-3$; mindkét esetben használd az összegképletet.`],
    sol: R`<p>$a_3=a_1q^2$, tehát $5q^2=45$, $q^2=9$, így $q=3$ vagy $q=-3$.</p><p>$q=3$: $S_5=5\cdot\frac{3^5-1}{3-1}=5\cdot\frac{242}2=605$. $q=-3$: $S_5=5\cdot\frac{(-3)^5-1}{-3-1}=5\cdot\frac{-244}{-4}=305$. Ellenőrzés: $5-15+45-135+405=305$ ✓.</p><p><strong>Válasz:</strong> az első 5 tag összege 605 (ha $q=3$) vagy 305 (ha $q=-3$).</p>` },
  2: { sol: R`<p>A sorozat számtani: $a_1=7$, $d=4$. Az összegképlet: $S_n=\frac{2a_1+(n-1)d}2\cdot n=\frac{14+4(n-1)}2\cdot n=n(2n+5)$. <span class="pt">2 pont</span></p><p>A feltétel: $2n^2+5n>1000$. A $2n^2+5n-1000=0$ egyenlet pozitív gyöke $\frac{-5+\sqrt{8025}}4\approx21{,}15$; a parabola felfelé nyílik, így a pozitív egészek közül $n\ge22$ jó. <span class="pt">2 pont</span></p><p>Ellenőrzés: $S_{21}=21\cdot47=987<1000$, $S_{22}=22\cdot49=1078>1000$ ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> legalább 22 tagot kell összeadni.</p>` },
  4: { sol: R`<p>Jelölje a középső tagot $b$, a kvócienst $q$ ($b\ne0$, $q\ne0$); a három tag $\frac bq$, $b$, $bq$. Szorzatuk $b^3=216$, így $b=6$. <span class="pt">2 pont</span></p><p>A másik két tag összege $26-6=20$: $\frac6q+6q=20$, szorozva $q$-val: $6q^2-20q+6=0$, azaz $3q^2-10q+3=0$. <span class="pt">2 pont</span></p><p>$q=3$ vagy $q=\frac13$, a számok $2;6;18$, illetve $18;6;2$. Ellenőrzés: $2+6+18=26$, $2\cdot6\cdot18=216$ ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a három szám 2, 6 és 18 (növekvő vagy csökkenő sorrendben).</p>` }
} };
window.FIX["vegtelen-sor"] = { p: {
  1: { hints: [R`Konvergens, mert $|q|<1$; az összeg $\frac{a_1}{1-q}$.`],
    sol: R`<p>A sor mértani: $a_1=6$, $q=\frac{-2}6=-\frac13$. Mivel $|q|<1$, a sor konvergens.</p><p>Az összeg $\frac{a_1}{1-q}=\frac6{1+\frac13}=\frac6{4/3}=\frac92$.</p><p><strong>Válasz:</strong> a sor összege $\frac92=4{,}5$.</p>` },
  2: { hints: [R`Az összeg $\frac{a_1}{1-q}=\frac1{1-(x-1)}$.`],
    sol: R`<p>A sor mértani, $a_1=1$, $q=x-1$. Végtelen mértani sor akkor konvergens, ha $|q|<1$: $|x-1|<1$, azaz $0<x<2$. <span class="pt">1 pont</span></p><p>Az összeg $\frac1{1-(x-1)}=\frac1{2-x}$. (Az $x=1$ esetben $q=0$, a sor $1+0+0+\dots=1$, és a képlet is 1-et ad.) <span class="pt">1 pont</span></p><p>$\frac1{2-x}=3$, $2-x=\frac13$, $x=\frac53$; ez a $]0;2[$ intervallumban van, tehát megfelel. Ellenőrzés: $q=\frac23$, $\frac1{1-2/3}=3$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a sor $0<x<2$ esetén konvergens, összege $\frac1{2-x}$; az összeg $x=\frac53$-nál 3.</p>` },
  4: { sol: R`<p>Az első kör a 10 cm oldalú négyzetbe írt kör, sugara 5 cm, területe $25\pi\ \text{cm}^2$. <span class="pt">1 pont</span></p><p>A körbe írt négyzet átlója a kör átmérője, 10 cm, így oldala $\frac{10}{\sqrt2}$; a következő kör sugara $\frac5{\sqrt2}$. Minden lépésben a hosszak $\frac1{\sqrt2}$-szeresükre, a területek $\frac12$-szeresükre változnak. <span class="pt">2 pont</span></p><p>A körterületek végtelen mértani sort alkotnak: $a_1=25\pi$, $q=\frac12$, $|q|<1$, összegük $\frac{25\pi}{1-\frac12}=50\pi\approx157{,}1$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a körök területének összege $50\pi\approx157{,}1\ \text{cm}^2$.</p>` }
} };
window.FIX["penzugy"] = { p: {
  1: { hints: [R`Az összeg mértani sorozat: $100\,000\cdot(1{,}03^{18}+1{,}03^{17}+\dots+1{,}03)$.`],
    sol: R`<p>18 befizetés történik (születéskor és az 1.–17. születésnapon). Az elsőt 18 évig, az utolsót 1 évig kamatoztatják, így a 18. születésnapon az egyenleg $100\,000\cdot(1{,}03^{18}+1{,}03^{17}+\dots+1{,}03)$.</p><p>Ez mértani sorozat összege ($a_1=1{,}03$, $q=1{,}03$, $n=18$): $100\,000\cdot1{,}03\cdot\frac{1{,}03^{18}-1}{0{,}03}\approx100\,000\cdot1{,}03\cdot23{,}4144\approx2\,411\,687$.</p><p><strong>Válasz:</strong> a 18. születésnapon kb. $2\,411\,687$ Ft lesz a számlán.</p>` },
  2: { hints: [R`Hasonlítsd össze az összes kifizetést: $24\cdot r$, a (B)-nél ehhez jön a kezelési díj.`], sol: R`<p>A törlesztőrészlet képlete: $r=H\frac{q^n(q-1)}{q^n-1}$, itt $H=2\,000\,000$, $n=24$. <span class="pt">1 pont</span></p><p>(A) $q=1{,}012$, $q^{24}\approx1{,}3315$: $r\approx2\,000\,000\cdot\frac{1{,}3315\cdot0{,}012}{0{,}3315}\approx96\,404$ Ft. Összesen $24\cdot r\approx2\,313\,699$ Ft. <span class="pt">2 pont</span></p><p>(B) $q=1{,}009$, $q^{24}\approx1{,}2399$: $r\approx2\,000\,000\cdot\frac{1{,}2399\cdot0{,}009}{0{,}2399}\approx93\,030$ Ft. A részletek összege $\approx2\,232\,722$ Ft, a kezelési díjjal $\approx2\,312\,722$ Ft. <span class="pt">3 pont</span></p><p>Összevetés: a (B) kb. 1000 Ft-tal kevesebb, a különbség az összeghez képest elenyésző. Ha a hitelt idő előtt visszafizetnénk, a (B) kezelési díja már elveszett, ami az (A) mellett szól. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> az összes kifizetés alapján a (B) ajánlat kb. 1000 Ft-tal kedvezőbb, a két ajánlat gyakorlatilag egyenértékű.</p>` },
  4: { sol: R`<p>A törlesztőrészlet képlete $r=H\frac{q^n(q-1)}{q^n-1}$; itt $H=1\,000\,000$, $q=1{,}01$, $n=24$, $q^{24}\approx1{,}269735$. <span class="pt">2 pont</span></p><p>$r=1\,000\,000\cdot\frac{1{,}269735\cdot0{,}01}{0{,}269735}\approx47\,073$ Ft. <span class="pt">2 pont</span></p><p>Összesen $24\cdot r\approx1\,129\,763$ Ft, ebből a kamat $1\,129\,763-1\,000\,000\approx129\,763$ Ft. Ellenőrzés: az első hónap kamata $10\,000$ Ft, a részlet ennél nagyobb, tehát a tartozás csökken ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a havi részlet kb. $47\,073$ Ft, összesen kb. $1\,129\,763$ Ft-ot fizetünk vissza, ebből kb. $129\,763$ Ft a kamat.</p>` }
} };
window.FIX["hatarertek"] = { p: {
  1: { hints: [R`Egyszerűsíts $(x-1)$-gyel; ez $x\ne1$ esetén megengedett, a határértékhez pedig csak $x\ne1$ értékek kellenek.`],
    sol: R`<p>$x=1$-ben a tört „$\frac00$” alakú, ezért szorzattá alakítunk: $x^2+x-2=(x-1)(x+2)$, $x^2-1=(x-1)(x+1)$.</p><p>$x\ne1$ esetén egyszerűsíthetünk: $\frac{x+2}{x+1}$, ami folytonos $x=1$-ben, így a határérték $\frac{1+2}{1+1}=\frac32$.</p><p><strong>Válasz:</strong> a határérték $\frac32$.</p>` },
  2: { hints: [R`$x\ne3$ esetén $\frac{x^2-9}{x-3}=x+3$.`],
    sol: R`<p>$x\ne3$ esetén a függvény képlettel adott, ott folytonos (racionális törtfüggvény, a nevező nem 0). Kérdés a folytonosság $x=3$-ban. <span class="pt">1 pont</span></p><p>$x\ne3$ esetén $\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}=x+3$, így $\lim_{x\to3}f(x)=6$. <span class="pt">2 pont</span></p><p>A folytonossághoz a határértéknek egyenlőnek kell lennie a helyettesítési értékkel: $a=6$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> $a=6$ esetén folytonos a függvény.</p>` },
  4: { sol: R`<p>$f(2)$ a második képletből számolható: $4+b=7$, így $b=3$. <span class="pt">1 pont</span></p><p>$x<1$ és $x>1$ esetén $f$ polinom, ott folytonos; kérdés az $x=1$ hely. <span class="pt">1 pont</span></p><p>A bal oldali határérték $\lim_{x\to1^-}(ax+1)=a+1$, a jobb oldali határérték és a helyettesítési érték $1+b=4$. Folytonosság: $a+1=4$, $a=3$. <span class="pt">3 pont</span></p><p><strong>Válasz:</strong> $a=3$ és $b=3$.</p>` }
} };
window.FIX["derivalt"] = { p: {
  2: { sol: R`<p>A differenciahányados átalakítása (hozzáadunk és levonunk $f(a)g(x)$-et): $\frac{f(x)g(x)-f(a)g(a)}{x-a}=\frac{f(x)-f(a)}{x-a}\cdot g(x)+f(a)\cdot\frac{g(x)-g(a)}{x-a}$. <span class="pt">2 pont</span></p><p>$x\to a$ esetén $\frac{f(x)-f(a)}{x-a}\to f'(a)$, és $g(x)\to g(a)$, mert a deriválható $g$ folytonos $a$-ban. <span class="pt">2 pont</span></p><p>$\frac{g(x)-g(a)}{x-a}\to g'(a)$, így a határértékek összegére és szorzatára vonatkozó tételek szerint a differenciahányados határértéke $f'(a)g(a)+f(a)g'(a)$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $(fg)'(a)=f'(a)g(a)+f(a)g'(a)$, ami a szorzatszabály.</p>` },
  4: { sol: R`<p>Párhuzamos egyenesek meredeksége egyenlő; az érintő meredeksége $f'(x)$, így $f'(x)=9$ kell. <span class="pt">1 pont</span></p><p>$f'(x)=3x^2-3=9$, $x^2=4$, $x=2$ vagy $x=-2$. <span class="pt">1 pont</span></p><p>Az érintési pontok: $f(2)=8-6=2$, $f(-2)=-8+6=-2$, azaz $(2;2)$ és $(-2;-2)$. <span class="pt">1 pont</span></p><p>Az érintők: $y-2=9(x-2)$, azaz $y=9x-16$; és $y+2=9(x+2)$, azaz $y=9x+16$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a $(2;2)$ és a $(-2;-2)$ pontban; az érintők egyenlete $y=9x-16$ és $y=9x+16$.</p>` }
} };
window.FIX["fuggvenyvizsgalat"] = { p: {
  1: { hints: [R`Az érintő egyenlete: $y-f(a)=f'(a)(x-a)$.`],
    sol: R`<p>$f'(x)=-\frac1{x^2}$, így az érintő meredeksége $f'(2)=-\frac14$.</p><p>Az érintő egyenlete $y-\frac12=-\frac14(x-2)$, rendezve $y=-\frac14x+1$. Ellenőrzés: $x=2$-re $y=\frac12$ ✓.</p><p><strong>Válasz:</strong> az érintő egyenlete $y=-\frac14x+1$.</p>` },
  2: { sol: R`<p>Modell: legyen a henger magasságának fele $h$ (cm), sugara $r$. A gömb középpontja a henger tengelyének felezőpontja, ezért Pitagorasz-tétellel $r^2+h^2=10^2$, azaz $r^2=100-h^2$. <span class="pt">2 pont</span></p><p>Célfüggvény: $V(h)=\pi r^2\cdot2h=2\pi(100h-h^3)$, értelmezési tartomány: $0<h<10$. <span class="pt">1 pont</span></p><p>Deriválás: $V'(h)=2\pi(100-3h^2)$; $V'(h)=0$, ha $h=\frac{10}{\sqrt3}$ (a negatív gyök nincs az ÉT-ben). <span class="pt">2 pont</span></p><p>Előjelvizsgálat: $0<h<\frac{10}{\sqrt3}$-ra $V'>0$ (nő), $\frac{10}{\sqrt3}<h<10$-re $V'<0$ (csökken), tehát $h=\frac{10}{\sqrt3}$-ban abszolút maximum van. <span class="pt">1 pont</span></p><p>A méretek: magasság $2h=\frac{20}{\sqrt3}\approx11{,}55$ cm, $r^2=100-\frac{100}3=\frac{200}3$, $r\approx8{,}16$ cm; a térfogat $V=\pi\cdot\frac{200}3\cdot\frac{20}{\sqrt3}=\frac{4000\pi}{3\sqrt3}\approx2418\ \text{cm}^3$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a legnagyobb térfogatú henger magassága $\frac{20}{\sqrt3}\approx11{,}55$ cm, sugara $\approx8{,}16$ cm, térfogata $\approx2418\ \text{cm}^3$.</p>` },
  4: { sol: R`<p>Modell: a falra merőleges oldal $y$, a fal menti $x$ (méter, $x,y>0$); $xy=600$, a kerítés hossza $K=x+2y$. <span class="pt">1 pont</span></p><p>Célfüggvény: $x=\frac{600}y$, $K(y)=\frac{600}y+2y$, $y>0$. <span class="pt">1 pont</span></p><p>$K'(y)=-\frac{600}{y^2}+2=0$, $y^2=300$, $y=10\sqrt3\approx17{,}32$ (a negatív gyök nem jó). <span class="pt">2 pont</span></p><p>Előtte $K'<0$, utána $K'>0$, tehát itt abszolút minimum van. <span class="pt">1 pont</span></p><p>$x=\frac{600}{10\sqrt3}=20\sqrt3\approx34{,}64$ m; a kerítés hossza $20\sqrt3+2\cdot10\sqrt3=40\sqrt3\approx69{,}28$ m. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a fal menti oldal $20\sqrt3\approx34{,}64$ m, a rá merőleges oldalak $10\sqrt3\approx17{,}32$ m hosszúak legyenek; ekkor kb. $69{,}28$ m kerítés kell.</p>` }
} };
window.FIX["integral"] = { p: {
  1: { hints: [R`A $[0;4]$ intervallumon a függvény nemnegatív, ezért a terület egyenlő a határozott integrállal.`],
    sol: R`<p>Zérushelyek: $-x^2+4x=-x(x-4)=0$, $x=0$ és $x=4$. A lefelé nyíló parabola a kettő között az $x$ tengely fölött van, ezért a terület a határozott integrál.</p><p>$\int_0^4(-x^2+4x)\,dx=\left[-\frac{x^3}3+2x^2\right]_0^4=-\frac{64}3+32=\frac{32}3$.</p><p><strong>Válasz:</strong> a terület $\frac{32}3\approx10{,}67$ területegység.</p>` },
  2: { hints: [R`$(\sin x+\cos x)'=\cos x-\sin x$, ez a primitív függvény.`], sol: R`<p>A $\left[0;\frac\pi4\right]$ intervallumon $\cos x\ge\sin x$ (a két grafikon $\frac\pi4$-ben metszi egymást), ezért a terület $\int_0^{\pi/4}(\cos x-\sin x)\,dx$. <span class="pt">2 pont</span></p><p>Primitív függvény: $\sin x+\cos x$. <span class="pt">1 pont</span></p><p>$\left[\sin x+\cos x\right]_0^{\pi/4}=\left(\frac{\sqrt2}2+\frac{\sqrt2}2\right)-(0+1)=\sqrt2-1\approx0{,}414$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a terület $\sqrt2-1\approx0{,}414$ területegység.</p>` },
  4: { sol: R`<p>Metszéspontok: $x^2=2x\iff x(x-2)=0$, $x=0$ és $x=2$. <span class="pt">1 pont</span></p><p>A két metszéspont között az egyenes van felül (pl. $x=1$-nél $2>1$), ezért $T=\int_0^2(2x-x^2)\,dx$. <span class="pt">2 pont</span></p><p>$\left[x^2-\frac{x^3}3\right]_0^2=4-\frac83=\frac43$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a közrezárt terület $\frac43$ területegység.</p>` }
} };
/* ---------- új szöveges, modellalkotó feladatok (felülvizsgálat 7. pont) ---------- */
const add = (id, list) => { const f = window.FIX[id] = window.FIX[id] || {}; f.pAdd = (f.pAdd || []).concat(list); };
add("szamtani-mertani", [
  { lvl: 3, t: 7, pts: 5, q: R`Egy kisvállalkozás az első évben 1200 terméket ad el, és ezután minden évben 150-nel többet, mint az előzőben. Hányadik évben adnak el először 3000-nél több terméket? Hány terméket adnak el összesen az első 10 évben?`,
    hints: [R`Az éves eladások számtani sorozatot alkotnak: $a_1=1200$, $d=150$.`, R`$a_n=1200+150(n-1)>3000$; az összeghez $S_{10}=\frac{a_1+a_{10}}2\cdot10$.`],
    sol: R`<p>Modell: az $n$-edik év eladása $a_n=1200+150(n-1)$, számtani sorozat ($n\ge1$ egész). <span class="pt">1 pont</span></p><p>$1200+150(n-1)>3000$, $n-1>12$, $n>13$, tehát $n=14$. Ellenőrzés: $a_{13}=3000$ (nem több), $a_{14}=3150$ ✓. <span class="pt">2 pont</span></p><p>$a_{10}=1200+9\cdot150=2550$, $S_{10}=\frac{1200+2550}2\cdot10=18\,750$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a 14. évben adnak el először 3000-nél többet; az első 10 évben összesen $18\,750$ terméket.</p>`,
    diag: [[R`Az $a_{13}=3000$-et már jónak vettem, pedig 3000-nél több kell.`, "hibak"]] }
]);
add("penzugy", [
  { lvl: 3, t: 8, pts: 6, q: R`Valaki 5 éven át minden hónap végén ugyanannyi pénzt tesz takarékszámlára, havi $0{,}4\%$-os kamatos kamat mellett. Mekkora összeget kell havonta befizetnie, hogy az utolsó befizetés után 3 millió Ft legyen a számlán? Mennyi ebből a kamat?`,
    hints: [R`Az utolsó befizetés nem kamatozik, az első 59 hónapig: $S=a(1+q+\dots+q^{59})$, $q=1{,}004$.`, R`Mértani sorozat összege: $S=a\cdot\frac{q^{60}-1}{q-1}$.`],
    sol: R`<p>Modell: havi $a$ Ft befizetés, $q=1{,}004$, $n=60$ hónap. A hónap végi befizetések közül az utolsó nem kamatozik, az első 59 hónapig, így $S=a(1+q+q^2+\dots+q^{59})$. <span class="pt">2 pont</span></p><p>Mértani sorozat összegével: $S=a\cdot\frac{q^{60}-1}{q-1}$, és ez legyen $3\,000\,000$; $q^{60}\approx1{,}27064$. <span class="pt">2 pont</span></p><p>$a=\frac{3\,000\,000\cdot0{,}004}{1{,}27064-1}\approx44\,339$ Ft. A befizetések összege $60\cdot a\approx2\,660\,354$ Ft, a kamat kb. $339\,646$ Ft. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> havonta kb. $44\,339$ Ft-ot kell befizetni; a 3 millióból kb. $339\,646$ Ft a kamat.</p>`,
    diag: [[R`Az év eleji befizetés képletét használtam (egy $q$ szorzóval többet).`, "hibak"], [R`Évi kamattal számoltam havi helyett.`, "fogalmak"]] }
]);
add("fuggveny-jellemzes", [
  { lvl: 3, t: 8, pts: 6, q: R`Egy mozi 1200 Ft-os jegyár mellett előadásonként átlagosan 300 nézőt vonz. A tapasztalat szerint minden 50 Ft-os áremelés 10 nézővel csökkenti a nézőszámot. Mekkora jegyár mellett lesz a legnagyobb a bevétel, és mennyi ez a bevétel?`,
    hints: [R`$x$ darab 50 Ft-os emelés után a jegyár $1200+50x$, a nézőszám $300-10x$.`, R`A bevétel $B(x)=(1200+50x)(300-10x)$, egy lefelé nyíló parabola; keresd a csúcsát.`],
    sol: R`<p>Modell: $x$ darab 50 Ft-os áremelés után a jegyár $1200+50x$ Ft, a nézőszám $300-10x$; értelmezési tartomány $0\le x\le30$ egész. <span class="pt">2 pont</span></p><p>A bevétel $B(x)=(1200+50x)(300-10x)=-500x^2+3000x+360\,000$. <span class="pt">1 pont</span></p><p>A lefelé nyíló parabola csúcsa $x=-\frac{3000}{2\cdot(-500)}=3$, ami egész és az ÉT-ben van. <span class="pt">2 pont</span></p><p>A jegyár $1200+150=1350$ Ft, a nézőszám 270, a bevétel $1350\cdot270=364\,500$ Ft. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> 1350 Ft-os jegyár mellett lesz a legnagyobb a bevétel: $364\,500$ Ft.</p>`,
    diag: [[R`Nem tudtam felírni a bevételt egy változóval.`, "peldak"]] }
]);
add("fuggvenyvizsgalat", [
  { lvl: 3, t: 10, pts: 7, q: R`Egy $30\ \text{cm}\times20\ \text{cm}$-es téglalap alakú kartonlap négy sarkából egyforma, $x$ cm oldalú négyzeteket vágunk ki, majd a széleket felhajtva felül nyitott dobozt készítünk. Mekkora $x$ esetén lesz a doboz térfogata a legnagyobb? Mekkora ez a térfogat?`,
    hints: [R`A doboz alapja $(30-2x)\times(20-2x)$-es, magassága $x$; $0<x<10$.`, R`$V(x)=4x^3-100x^2+600x$, $V'(x)=12x^2-200x+600$.`],
    sol: R`<p>Modell: a doboz magassága $x$, alapja $(30-2x)$ cm $\times$ $(20-2x)$ cm, így $V(x)=x(30-2x)(20-2x)$, értelmezési tartomány $0<x<10$. <span class="pt">2 pont</span></p><p>$V(x)=4x^3-100x^2+600x$, $V'(x)=12x^2-200x+600=4(3x^2-50x+150)$. <span class="pt">1 pont</span></p><p>$V'(x)=0$: $x=\frac{50\pm\sqrt{700}}6$; az ÉT-be csak $x=\frac{50-\sqrt{700}}6=\frac{25-5\sqrt7}3\approx3{,}92$ esik (a másik gyök kb. $12{,}74$). <span class="pt">2 pont</span></p><p>Ennél kisebb $x$-re $V'>0$, nagyobbra $V'<0$, tehát itt abszolút maximum van; $V(3{,}92)\approx3{,}92\cdot22{,}15\cdot12{,}15\approx1056$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $x\approx3{,}92$ cm esetén a legnagyobb a térfogat, kb. $1056\ \text{cm}^3$.</p>`,
    diag: [[R`Az értelmezési tartományt nem vettem figyelembe, és a 12,74-et is elfogadtam.`, "hibak"], [R`Nem igazoltam, hogy maximum.`, "modszer"]] }
]);

/* ---------- 16 pontos, II. részes feladatok (felülvizsgálat 5. pont) ---------- */
add("fuggvenyvizsgalat", [
  { lvl: 4, t: 45, pts: 16, q: R`Egy üzem napi nyeresége (ezer Ft-ban) a termelt mennyiség $x$ (száz darab) függvényében $P(x)=-x^3+9x^2-15x-10$, ahol $0\le x\le8$.<br>a) Mennyi a nyereség, ha nem termelnek, illetve ha 200 darabot termelnek?<br>b) Hol növekvő és hol csökkenő a függvény? Mekkora termelés mellett maximális a nyereség, és mennyi a maximum?<br>c) Hol van a függvény inflexiós pontja? Mit jelent ez a nyereség változására nézve?<br>d) Írd fel a függvény grafikonjának $x=2$ abszcisszájú pontjához tartozó érintőjének egyenletét! Mit mutat az érintő meredeksége?`,
    hints: [R`a) Helyettesítsd be az $x=0$ és $x=2$ értéket.`, R`b) $P'(x)=-3x^2+18x-15=-3(x-1)(x-5)$; vizsgáld az előjelét és a végpontokat.`, R`c) $P''(x)=-6x+18$.`, R`d) $y-P(2)=P'(2)(x-2)$.`],
    sol: R`<p>a) $P(0)=-10$: termelés nélkül 10 ezer Ft a veszteség (állandó költségek). <span class="pt">1 pont</span></p><p>$P(2)=-8+36-30-10=-12$: 200 darabnál 12 ezer Ft a veszteség. <span class="pt">1 pont</span></p><p>b) $P'(x)=-3x^2+18x-15=-3(x-1)(x-5)$, zérushelyei 1 és 5. <span class="pt">2 pont</span></p><p>Előjel: $[0;1[$-en $P'<0$, $]1;5[$-ön $P'>0$, $]5;8]$-on $P'<0$; tehát $P$ csökken $[0;1]$-en, nő $[1;5]$-ön, csökken $[5;8]$-on. <span class="pt">2 pont</span></p><p>Helyi maximum $x=5$-ben: $P(5)=-125+225-75-10=15$; a végpontokban $P(0)=-10$, $P(8)=-66$, így ez az abszolút maximum: 500 darabnál 15 ezer Ft. <span class="pt">2 pont</span></p><p>c) $P''(x)=-6x+18$, zérushelye $x=3$, ahol $P''$ előjelet vált (pozitívból negatívba): inflexiós pont, $P(3)=-1$. <span class="pt">2 pont</span></p><p>Itt a legnagyobb a $P'$, vagyis 300 darab körül nő a nyereség a leggyorsabban ($P'(3)=12$ ezer Ft/száz darab). <span class="pt">2 pont</span></p><p>d) $P'(2)=-3\cdot1\cdot(-3)=9$, $P(2)=-12$; az érintő: $y+12=9(x-2)$, azaz $y=9x-30$. <span class="pt">3 pont</span></p><p>A meredekség azt mutatja, hogy 200 darab körül 100 darabbal többet termelve a nyereség kb. 9 ezer Ft-tal nő. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a) $-10$ és $-12$ ezer Ft; b) csökken $[0;1]$-en és $[5;8]$-on, nő $[1;5]$-ön, a maximum 500 darabnál 15 ezer Ft; c) inflexiós pont $(3;-1)$, itt nő a leggyorsabban a nyereség; d) $y=9x-30$, a meredekség kb. 9 ezer Ft növekedést jelent 100 darabonként.</p>`,
    diag: [[R`A végpontokban nem néztem meg a függvényértéket.`, "hibak"], [R`Az inflexiós pont jelentését nem tudtam értelmezni.`, "fogalmak"], [R`Az érintő egyenletében $P(2)$ helyett $P'(2)$-t írtam.`, "peldak"]] }
]);
add("penzugy", [
  { lvl: 4, t: 40, pts: 16, q: R`Egy család 10 millió Ft lakáshitelt vesz fel 20 évre, havi $0{,}5\%$-os kamatra; a hitelt havi egyenlő részletekben, a hónapok végén törlesztik.<br>a) Mekkora a havi törlesztőrészlet?<br>b) Mennyit fizetnek vissza összesen, és ebből mennyi a kamat?<br>c) Mennyivel lenne nagyobb a havi részlet, ha 15 év alatt fizetnék vissza a hitelt? Mennyit spórolnának így összesen?<br>d) A 20 éves konstrukcióban mennyi tartozásuk marad 10 év (120 részlet) után?`,
    hints: [R`a) $r=H\frac{q^n(q-1)}{q^n-1}$, $q=1{,}005$, $n=240$.`, R`c) Ugyanez $n=180$-nal; a megtakarítás a két összes kifizetés különbsége.`, R`d) A tartozás felkamatozott értékéből vond le a befizetett részletek felkamatozott összegét: $Hq^{120}-r\frac{q^{120}-1}{q-1}$.`],
    sol: R`<p>a) A törlesztőrészlet képlete $r=H\frac{q^n(q-1)}{q^n-1}$; itt $H=10^7$, $q=1{,}005$, $n=240$, $q^{240}\approx3{,}3102$. <span class="pt">2 pont</span></p><p>$r\approx10^7\cdot\frac{3{,}3102\cdot0{,}005}{2{,}3102}\approx71\,643$ Ft. <span class="pt">2 pont</span></p><p>b) Összesen $240\cdot r\approx17\,194\,345$ Ft-ot fizetnek vissza. <span class="pt">2 pont</span></p><p>Ebből a kamat kb. $7\,194\,345$ Ft. <span class="pt">1 pont</span></p><p>c) $n=180$-nal: $r'\approx84\,386$ Ft, ez kb. $12\,743$ Ft-tal több havonta. <span class="pt">2 pont</span></p><p>Összesen $180\cdot r'\approx15\,189\,423$ Ft-ot fizetnének, így kb. $2\,004\,922$ Ft-ot spórolnának. <span class="pt">2 pont</span></p><p>d) 10 év után a felvett összeg felkamatozott értékéből le kell vonni a 120 befizetett részlet felkamatozott értékét (mértani sorozat összege): $B=Hq^{120}-r\cdot\frac{q^{120}-1}{q-1}$. <span class="pt">3 pont</span></p><p>$B\approx10^7\cdot1{,}8194-71\,643\cdot\frac{0{,}8194}{0{,}005}\approx6\,453\,142$ Ft. (A tartozás kevesebb mint felével csökkent, mert az első években a részlet nagy része kamat.) <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a) kb. $71\,643$ Ft; b) kb. $17\,194\,345$ Ft, ebből kb. $7\,194\,345$ Ft kamat; c) kb. $12\,743$ Ft-tal nagyobb részlet, kb. $2\,004\,922$ Ft megtakarítás; d) kb. $6\,453\,142$ Ft tartozás marad.</p>`,
    diag: [[R`Éves kamattal és évekkel számoltam havi helyett.`, "fogalmak"], [R`A d) részben a befizetéseket nem kamatoztattam fel.`, "hibak"]] }
]);
})();


;

/* 4. témakör – javítások a tanári felülvizsgálat alapján (lásd js/app.js, FIX).
   p[i]: a lecke i-edik (végleges sorszámú) feladata. sol: teljes, érettségi formájú megoldás részpontokkal
   (<span class="pt">n pont</span>, összegük = a feladat pontszáma) és „Válasz:” mondattal; hints: hozzáfűzött tipp. */
(function () {
const R = String.raw;
window.FIX["terelemek"] = { p: {
  1: { hints: [R`A keresett szög a magasság, a fél alapátló és az oldalél alkotta derékszögű háromszögben van.`],
    sol: R`<p>Az oldalél és az alaplap szöge az oldalél és az alaplapra eső merőleges vetülete által bezárt szög. A gúla csúcsa az alap középpontja fölött van, így a vetület a fél alapátló: $\frac{8\sqrt2}2=4\sqrt2$ cm.</p><p>A magasság, a fél alapátló és az oldalél derékszögű háromszöget alkot: $\mathrm{tg}\,\alpha=\frac6{4\sqrt2}\approx1{,}0607$, $\alpha\approx46{,}69^\circ$.</p><p><strong>Válasz:</strong> az oldalél kb. $46{,}69^\circ$-os szöget zár be az alaplappal.</p>` },
  2: { sol: R`<p>$AH\parallel BG$, ezért a $BG$ egyenes párhuzamos az $AFH$ síkkal; így a két kitérő egyenes távolsága egyenlő a $BG$ egyenes bármely pontjának, például $B$-nek, az $AFH$ síktól mért távolságával. <span class="pt">2 pont</span></p><p>Az $AFH$ és a $BDG$ sík párhuzamos ($AF\parallel DG$, $AH\parallel BG$), és mindkettő merőleges az $EC$ testátlóra. <span class="pt">2 pont</span></p><p>A két sík az $a\sqrt3$ hosszú testátlót három egyenlő részre osztja; $B$ a $BDG$ síkon van, tehát a keresett távolság a két sík távolsága: $\frac{a\sqrt3}3=\frac a{\sqrt3}$. (Koordinátákkal: $A$ az origó, az $AFH$ sík egyenlete $-x-y+z=0$, a $B(a;0;0)$ pont távolsága $\frac{|-a|}{\sqrt3}=\frac a{\sqrt3}$ ✓.) <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a két kitérő lapátló távolsága $\frac{a\sqrt3}3$.</p>` },
  4: { sol: R`<p>Az $AG$ és $CE$ testátlók az $ACGE$ téglalap átlói (oldalai $a$ és $a\sqrt2$), és felezik egymást a $K$ pontban. <span class="pt">1 pont</span></p><p>Az $AKE$ háromszög oldalai $\frac{a\sqrt3}2$, $\frac{a\sqrt3}2$ és $AE=a$. A koszinusztétel szerint $a^2=2\cdot\frac{3a^2}4-2\cdot\frac{3a^2}4\cos\varphi$. <span class="pt">2 pont</span></p><p>$1=\frac32(1-\cos\varphi)$, $\cos\varphi=\frac13$, $\varphi\approx70{,}53^\circ$. A másik szög $180^\circ-70{,}53^\circ=109{,}47^\circ$; két egyenes hajlásszöge a nem tompa szög. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a két testátló hajlásszöge kb. $70{,}53^\circ$ ($\cos\varphi=\frac13$).</p>` }
} };
window.FIX["ponthalmazok"] = { p: {
  1: { hints: [R`A ponthalmaz szimmetrikus mindkét tengelyre, ezért elég az első síknegyedben ábrázolni, majd tükrözni.`],
    sol: R`<p>Az $|x|$ és $|y|$ miatt a ponthalmaz mindkét koordinátatengelyre szimmetrikus. Az első síknegyedben ($x,y\ge0$) a feltétel $x+y\le2$: az $x+y=2$ egyenes alatti háromszög, csúcsai $(0;0)$, $(2;0)$, $(0;2)$.</p><p>Tükrözve a többi negyedbe egy négyzetlapot kapunk, amelynek csúcsai $(2;0)$, $(0;2)$, $(-2;0)$, $(0;-2)$; a határ is hozzátartozik.</p><p><strong>Válasz:</strong> a ponthalmaz a $(2;0)$, $(0;2)$, $(-2;0)$, $(0;-2)$ csúcsú négyzetlap (határával együtt).</p>` },
  2: { sol: R`<p>Két metsző egyenestől egyenlő távolságra lévő pontok halmaza a két egyenes által bezárt szögek két szögfelező egyenese. <span class="pt">1 pont</span></p><p>A keresett pontok mindhárom oldalegyenestől egyenlő távolságra vannak, tehát két-két oldalegyeneshez tartozó szögfelezők közös pontjai: a belső és külső szögfelezők metszéspontjai. <span class="pt">2 pont</span></p><p>A három belső szögfelező metszéspontja a beírt kör középpontja; egy belső és a két másik csúcsnál lévő külső szögfelező metszéspontja egy-egy hozzáírt kör középpontja. Más pont nincs: két szögfelező metszéspontján a harmadik is átmegy, és párhuzamos szögfelező-pár nem ad pontot. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> négy ilyen pont van: a beírt kör és a három hozzáírt kör középpontja.</p>` },
  4: { sol: R`<p>A $P(x;y)$ pontra a feltétel $d(P;A)=2\,d(P;B)$; mindkét oldal nemnegatív, így négyzetre emelve ekvivalens: $x^2+y^2=4\left[(x-3)^2+y^2\right]$. <span class="pt">2 pont</span></p><p>Rendezve: $3x^2+3y^2-24x+36=0$, $x^2+y^2-8x+12=0$, teljes négyzetté alakítva $(x-4)^2+y^2=4$. <span class="pt">2 pont</span></p><p>Ez a $(4;0)$ középpontú, 2 sugarú kör. Ellenőrzés: $(2;0)$: $2=2\cdot1$ ✓; $(6;0)$: $6=2\cdot3$ ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a pontok a $(4;0)$ középpontú, 2 egység sugarú körön vannak.</p>` }
} };
window.FIX["egybevagosag"] = { p: {
  1: { hints: [R`Az eltolás a vektor koordinátáit adja hozzá a pont koordinátáihoz.`],
    sol: R`<p>Az $y=x$ egyenesre tükrözés a két koordinátát felcseréli: $A(1;2)$ képe $A'(2;1)$.</p><p>A $\vec v(-3;1)$ vektorral eltolva a koordinátákhoz hozzáadjuk a vektor koordinátáit: $A''(2-3;1+1)=(-1;2)$.</p><p><strong>Válasz:</strong> a pont a $(-1;2)$ pontba kerül.</p>` },
  2: { hints: [R`Az $ACD$ és $BCD$ háromszögekre alkalmazd az egybevágóság egyik alapesetét.`],
    sol: R`<p>Legyen $AC=BC$, és $f$ a $C$ csúcsnál lévő szög szögfelezője, amely az $AB$ oldalt $D$-ben metszi. <span class="pt">1 pont</span></p><p>Az $ACD$ és $BCD$ háromszögben $AC=BC$, $CD$ közös oldal, és $ACD\angle=BCD\angle$ (szögfelező). <span class="pt">2 pont</span></p><p>Két oldal és a közbezárt szög egyenlő, ezért a két háromszög egybevágó; egybevágó háromszögek megfelelő szögei egyenlők: $CAD\angle=CBD\angle$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> az egyenlő szárú háromszög alapon fekvő szögei egyenlők.</p>` },
  4: { sol: R`<p>Vizsgáljuk az $APC$ és az $ABQ$ háromszöget. <span class="pt">1 pont</span></p><p>$AP=AB$, mert az $ABP$ háromszög szabályos; $AC=AQ$, mert az $ACQ$ háromszög szabályos. <span class="pt">2 pont</span></p><p>A közbezárt szögek: $PAC\angle=60^\circ+\alpha=BAQ\angle$, ahol $\alpha$ a háromszög $A$-nál lévő szöge. <span class="pt">1 pont</span></p><p>Két oldal és a közbezárt szög egyenlő, ezért a két háromszög egybevágó, így megfelelő oldalaik is egyenlők: $PC=BQ$. (Másképpen: az $A$ körüli $60^\circ$-os forgatás $P$-t $B$-be, $C$-t $Q$-ba viszi.) <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $PC=BQ$.</p>` }
} };
window.FIX["hasonlosag"] = { p: {
  1: { hints: [R`Hasonló síkidomok területaránya a hasonlóság arányának négyzete.`],
    sol: R`<p>A párhuzamos egyenes által levágott kis háromszög hasonló az eredetihez (szögeik egyenlők). Területe az eredeti fele, ezért a hasonlóság aránya: $\lambda^2=\frac12$, $\lambda=\frac1{\sqrt2}=\frac{\sqrt2}2\approx0{,}707$.</p><p>A csúcstól mért szakasz tehát a teljes oldal $\frac{\sqrt2}2$-szerese, a maradék rész $1-\frac{\sqrt2}2$-szerese. Az arányuk $\frac{\sqrt2/2}{1-\sqrt2/2}=\frac1{\sqrt2-1}=\sqrt2+1\approx2{,}414$.</p><p><strong>Válasz:</strong> az egyenes a másik két oldalt (a csúcs felőli rész : az alap felőli rész) $(\sqrt2+1):1\approx2{,}414:1$ arányban osztja.</p>` },
  2: { hints: [R`Középpontos hasonlóságnál a kép egyenes párhuzamos az eredetivel, a szakaszok hossza $|\lambda|$-szorosára változik.`],
    sol: R`<p>Legyen $F$ az $AC$, $G$ a $BC$ oldal felezőpontja. <span class="pt">1 pont</span></p><p>$\frac{CF}{CA}=\frac{CG}{CB}=\frac12$, ezért a $C$ középpontú, $\lambda=\frac12$ arányú középpontos hasonlóság $A$-t $F$-be, $B$-t $G$-be viszi, azaz az $AB$ szakasz képe $FG$. <span class="pt">2 pont</span></p><p>Középpontos hasonlóságnál a kép egyenes párhuzamos az eredetivel, és a szakasz hossza $\lambda$-szorosára változik: $FG\parallel AB$ és $FG=\frac{AB}2$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a középvonal párhuzamos a harmadik oldallal, és hossza annak fele.</p>` },
  4: { sol: R`<p>$AB\parallel CD$, ezért $ABM\triangle\sim CDM\triangle$ (váltószögek és csúcsszögek egyenlők), a hasonlóság aránya $\frac{12}4=3$; így $AM:MC=BM:MD=3:1$. <span class="pt">2 pont</span></p><p>Legyen $T_{CDM}=t$; ekkor $T_{ABM}=3^2t=9t$. A $BCM$ és az $ABM$ háromszög $B$-ből húzott magassága közös, alapjaik aránya $MC:AM=1:3$, így $T_{BCM}=3t$; ugyanígy $T_{ADM}=3t$. <span class="pt">2 pont</span></p><p>A trapéz területe $9t+3t+3t+t=16t$, ebből az $ABM$ háromszögé $\frac9{16}=56{,}25\%$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> $M$ mindkét átlót $3:1$ arányban osztja (a hosszabb alap felől), az $ABM$ háromszög területe a trapéz területének $56{,}25\%$-a.</p>` }
} };
window.FIX["haromszogek"] = { p: {
  1: { hints: [R`Az átfogó $c=p+q=13$; a befogókat a befogótételből kapod.`],
    sol: R`<p>Az átfogó $c=p+q=4+9=13$ cm. A magasságtétel szerint $m^2=pq=36$, $m=6$ cm.</p><p>A befogótétel szerint $a^2=cp=52$, $a=2\sqrt{13}\approx7{,}21$ cm, és $b^2=cq=117$, $b=3\sqrt{13}\approx10{,}82$ cm. Ellenőrzés: $52+117=169=13^2$ ✓.</p><p><strong>Válasz:</strong> az átfogó 13 cm, a befogók $2\sqrt{13}\approx7{,}21$ cm és $3\sqrt{13}\approx10{,}82$ cm (az átfogóhoz tartozó magasság 6 cm).</p>` },
  2: { sol: R`<p>Legyen $S$ az $AF_a$ és $BF_b$ súlyvonalak metszéspontja. <span class="pt">1 pont</span></p><p>$F_aF_b$ középvonal, ezért $F_aF_b\parallel AB$ és $F_aF_b=\frac{AB}2$. <span class="pt">2 pont</span></p><p>Az $ABS$ és $F_aF_bS$ háromszög szögei egyenlők (csúcsszögek, illetve váltószögek), tehát hasonlók, arányuk $2:1$; így $AS:SF_a=2:1$ és $BS:SF_b=2:1$. <span class="pt">2 pont</span></p><p>Ugyanígy a $C$-ből induló súlyvonal is az $AF_a$ súlyvonalat a $2:1$ arányú osztópontban metszi. Ilyen pont az $AF_a$ szakaszon csak egy van, $S$, tehát mindhárom súlyvonal átmegy $S$-en, és $S$ mindegyiket harmadolja. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a súlyvonalak egy pontban metszik egymást, és ez a pont mindegyiket $2:1$ arányban (a csúcs felől) osztja.</p>` },
  4: { sol: R`<p>A derékszögű csúcsból az átfogó $90^\circ$-ban látszik, ezért a Thalész-tétel megfordítása szerint a csúcs az átfogó mint átmérő fölé írt körön van. <span class="pt">1 pont</span></p><p>Ez a kör a háromszög körülírt köre, középpontja az átfogó felezőpontja, sugara $R=\frac c2$. <span class="pt">1 pont</span></p><p>A beírt kör középpontja, a két befogón lévő érintési pont és a derékszögű csúcs négyzetet alkot (két derékszög az érintési pontokban, egy a csúcsnál, és két szomszédos oldal $r$), ezért a derékszögű csúcsból húzott érintőszakaszok hossza $r$. <span class="pt">2 pont</span></p><p>Egy külső pontból húzott két érintőszakasz egyenlő hosszú, így az $A$-ból húzottak $b-r$, a $B$-ből húzottak $a-r$ hosszúak. Az átfogót ezek együtt adják: $c=(a-r)+(b-r)$, ebből $r=\frac{a+b-c}2$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> derékszögű háromszögben $R=\frac c2$ és $r=\frac{a+b-c}2$.</p>` }
} };
window.FIX["negyszog-sokszog"] = { p: {
  1: { hints: [R`A kapott $n^2-3n-70=0$ egyenletnek csak a 3-nál nagyobb egész gyöke jó.`],
    sol: R`<p>Egy konvex $n$-szög átlóinak száma $\frac{n(n-3)}2$, így $\frac{n(n-3)}2=35$, azaz $n^2-3n-70=0$.</p><p>$(n-10)(n+7)=0$, $n=10$ vagy $n=-7$; az oldalszám pozitív egész, tehát $n=10$. Ellenőrzés: $\frac{10\cdot7}2=35$ ✓.</p><p><strong>Válasz:</strong> a sokszög 10 oldalú.</p>` },
  2: { sol: R`<p>A húrnégyszögek tétele szerint a szemközti szögek összege $180^\circ$. Ha a két adott szög szemközti lenne, összegük $180^\circ$ volna, de $72^\circ+96^\circ=168^\circ$, tehát szomszédosak. <span class="pt">2 pont</span></p><p>A $72^\circ$-kal szemközti szög $180^\circ-72^\circ=108^\circ$, a $96^\circ$-kal szemközti $180^\circ-96^\circ=84^\circ$. Ellenőrzés: $72+96+108+84=360$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a másik két szög $108^\circ$ és $84^\circ$; a szögek körbejárási sorrendben $72^\circ$, $96^\circ$, $108^\circ$, $84^\circ$.</p>` },
  4: { sol: R`<p>Érintőnégyszögben a szemközti oldalak összege egyenlő: a két szár összege $8+2=10$ cm; húrtrapézban a szárak egyenlők, így egy szár 5 cm. <span class="pt">2 pont</span></p><p>A szár vetülete a hosszabb alapon $\frac{8-2}2=3$ cm, a magasság Pitagorasz-tétellel $\sqrt{5^2-3^2}=4$ cm. <span class="pt">2 pont</span></p><p>A beírt kör mindkét párhuzamos alapot érinti, ezért átmérője a magasság: $r=2$ cm. Ellenőrzés: $T=\frac{8+2}2\cdot4=20$ és $T=r\cdot s=2\cdot10=20$ ✓. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a szár 5 cm, a magasság 4 cm, a beírt kör sugara 2 cm.</p>` }
} };
window.FIX["kor-geometria"] = { p: {
  2: { sol: R`<p>A kerületi szögek tétele szerint azok a pontok, amelyekből $AB$ $60^\circ$-ban látszik, két, az $AB$ egyenesére szimmetrikus körívet alkotnak (a végpontok nélkül): ez a látókörív. <span class="pt">2 pont</span></p><p>A hozzá tartozó középponti szög $2\cdot60^\circ=120^\circ$. Az $OAB$ egyenlő szárú háromszögben a szárszög $120^\circ$, az alap fele $3$ cm, és $3=r\sin60^\circ$. <span class="pt">2 pont</span></p><p>$r=\frac3{\sqrt3/2}=2\sqrt3\approx3{,}46$ cm. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a pontok az $AB$-re szimmetrikus két látókörívön vannak (a végpontok nélkül); az ívek sugara $2\sqrt3\approx3{,}46$ cm.</p>` },
  4: { sol: R`<p>Legyen a kerületi szög csúcsa $C$, szárai $CA$ és $CB$, és legyen $CB$ átmérő (az $O$ középpont a $CB$ száron van); jelölje $\gamma=ACB\angle$. <span class="pt">1 pont</span></p><p>Az $OAC$ háromszögben $OA=OC=r$, tehát egyenlő szárú, így $OAC\angle=OCA\angle=\gamma$. <span class="pt">2 pont</span></p><p>A $BOA$ szög az $OAC$ háromszög $O$-nál lévő külső szöge, ezért egyenlő a két nem mellette fekvő belső szög összegével: $BOA\angle=\gamma+\gamma=2\gamma$. <span class="pt">2 pont</span></p><p>A $BOA$ szög éppen az $AB$ ívhez tartozó középponti szög. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> ebben az esetben is a középponti szög a kerületi szög kétszerese.</p>` }
} };
window.FIX["vektorok"] = { p: {
  1: { hints: [R`$\vec a\cdot\vec b=a_1b_1+a_2b_2$.`],
    sol: R`<p>Két (nem nullvektor) vektor pontosan akkor merőleges, ha skaláris szorzatuk 0: $4k+3\cdot(-2)=0$, $k=1{,}5$.</p><p>Párhuzamosak, ha koordinátáik arányosak: $\frac k4=\frac3{-2}$, $k=-6$. Ellenőrzés: $(-6;3)=-\frac32\cdot(4;-2)$ ✓.</p><p><strong>Válasz:</strong> $k=1{,}5$ esetén merőlegesek, $k=-6$ esetén párhuzamosak.</p>` },
  2: { hints: [R`$(\vec a+\vec b)\cdot(\vec a-\vec b)=|\vec a|^2-|\vec b|^2$.`],
    sol: R`<p>Legyenek a rombusz egy csúcsból induló oldalvektorai $\vec a$ és $\vec b$; rombuszban $|\vec a|=|\vec b|$. <span class="pt">1 pont</span></p><p>Az átlóvektorok: $\vec a+\vec b$ és $\vec a-\vec b$. <span class="pt">1 pont</span></p><p>Skaláris szorzatuk $(\vec a+\vec b)\cdot(\vec a-\vec b)=|\vec a|^2-|\vec b|^2=0$; két nem nullvektor skaláris szorzata pontosan akkor 0, ha merőlegesek. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a rombusz átlói merőlegesek egymásra.</p>` },
  4: { sol: R`<p>Az $F_a$ oldalfelező pont helyvektora $\vec f_a=\frac{\vec b+\vec c}2$. <span class="pt">1 pont</span></p><p>A súlypont az $AF_a$ súlyvonalat $A$-tól számítva $2:1$ arányban osztja, így $\vec s=\vec a+\frac23\left(\vec f_a-\vec a\right)$. <span class="pt">2 pont</span></p><p>$\vec s=\frac13\vec a+\frac23\cdot\frac{\vec b+\vec c}2=\frac{\vec a+\vec b+\vec c}3$. A kifejezés a három csúcsban szimmetrikus, tehát a másik két súlyvonal harmadolópontja is ez. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a súlypont helyvektora $\vec s=\frac{\vec a+\vec b+\vec c}3$.</p>` }
} };
window.FIX["szogfuggvenyek"] = { p: {
  1: { hints: [R`$\sin^2\alpha=1-\cos^2\alpha=1-\frac{25}{169}$.`],
    sol: R`<p>$\sin^2\alpha=1-\cos^2\alpha=1-\frac{25}{169}=\frac{144}{169}$. Tompaszögre $\sin\alpha>0$, így $\sin\alpha=\frac{12}{13}$.</p><p>$\mathrm{tg}\,\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac{12/13}{-5/13}=-\frac{12}5$.</p><p><strong>Válasz:</strong> $\sin\alpha=\frac{12}{13}$, $\mathrm{tg}\,\alpha=-\frac{12}5$.</p>` },
  2: { hints: [R`$\sin2\alpha=2\sin\alpha\cos\alpha$.`],
    sol: R`<p>A kétszeres szögekre: $\sin2\alpha=2\sin\alpha\cos\alpha$ és $1+\cos2\alpha=1+(2\cos^2\alpha-1)=2\cos^2\alpha$. <span class="pt">2 pont</span></p><p>A bal oldal tehát $\frac{2\sin\alpha\cos\alpha}{2\cos^2\alpha}$; ahol mindkét oldal értelmezett, ott $\cos\alpha\ne0$, így egyszerűsíthetünk: $\frac{\sin\alpha}{\cos\alpha}=\mathrm{tg}\,\alpha$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> az azonosság igaz, ahol mindkét oldal értelmezett.</p>` },
  4: { sol: R`<p>Az addíciós tétel szerint $\sin3\alpha=\sin(2\alpha+\alpha)=\sin2\alpha\cos\alpha+\cos2\alpha\sin\alpha$. <span class="pt">1 pont</span></p><p>$\sin2\alpha=2\sin\alpha\cos\alpha$ és $\cos2\alpha=1-2\sin^2\alpha$ beírásával: $2\sin\alpha\cos^2\alpha+(1-2\sin^2\alpha)\sin\alpha$. <span class="pt">2 pont</span></p><p>$\cos^2\alpha=1-\sin^2\alpha$ felhasználásával: $2\sin\alpha(1-\sin^2\alpha)+\sin\alpha-2\sin^3\alpha=3\sin\alpha-4\sin^3\alpha$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> minden $\alpha$-ra $\sin3\alpha=3\sin\alpha-4\sin^3\alpha$.</p>` }
} };
window.FIX["sin-cos-tetel"] = { p: {
  1: { hints: [R`Mindkét átló egy-egy háromszögben a $6$ és $10$ cm-es oldallal szemben van: koszinusztétel.`],
    sol: R`<p>A paralelogramma szomszédos szögei $120^\circ$ és $60^\circ$. Az egyik átló a $120^\circ$-os, a másik a $60^\circ$-os szöggel szemben van a 6 és 10 cm oldalú háromszögben.</p><p>Koszinusztétellel: $e^2=36+100-2\cdot6\cdot10\cos120^\circ=136+60=196$, $e=14$ cm; $f^2=136-120\cos60^\circ=76$, $f=\sqrt{76}\approx8{,}72$ cm.</p><p><strong>Válasz:</strong> az átlók 14 cm és $\sqrt{76}\approx8{,}72$ cm hosszúak.</p>` },
  2: { sol: R`<p>Legyen $P$ a távolabbi, $Q$ a közelebbi pont, $T$ a torony csúcsa. A $PQT$ háromszögben $P$-nél $32^\circ$, $Q$-nál $180^\circ-45^\circ=135^\circ$, így $T$-nél $13^\circ$ van. <span class="pt">2 pont</span></p><p>Szinusztétel: $\frac{QT}{\sin32^\circ}=\frac{50}{\sin13^\circ}$, $QT=\frac{50\sin32^\circ}{\sin13^\circ}\approx117{,}8$ m. <span class="pt">2 pont</span></p><p>A torony magassága a $Q$-nál $45^\circ$-os derékszögű háromszögből: $m=QT\sin45^\circ\approx83{,}3$ m. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a torony kb. $83{,}3$ m magas.</p>` },
  4: { sol: R`<p>Legyen $BD$ a körülírt kör $B$-n átmenő átmérője, $BD=2R$. <span class="pt">1 pont</span></p><p>Ha $\alpha$ hegyesszög, $D$ és $A$ a $BC$ húr ugyanazon oldalán van, ezért a kerületi szögek tétele szerint $BDC\angle=BAC\angle=\alpha$. <span class="pt">2 pont</span></p><p>A $BCD$ háromszögben $C$-nél derékszög van (Thalész-tétel), így $\sin\alpha=\frac{BC}{BD}=\frac a{2R}$. <span class="pt">2 pont</span></p><p>Átrendezve $\frac a{\sin\alpha}=2R$; ugyanez a másik két oldalra is igaz, ebből következik a szinusztétel. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> $\frac a{\sin\alpha}=2R$.</p>` }
} };
window.FIX["koord-pont-egyenes"] = { p: {
  3: { sol: R`<p>A $P$-n átmenő, az adott egyenesre merőleges egyenes irányvektora az egyenes $(3;4)$ normálvektora, így normálvektora $(4;-3)$: $4x-3y=4\cdot5-3\cdot5=5$. <span class="pt">2 pont</span></p><p>A talppont a két egyenes metszéspontja: $3x+4y=10$ és $4x-3y=5$, ebből $x=2$, $y=1$, a talppont $T(2;1)$. <span class="pt">2 pont</span></p><p>A távolság $PT=\sqrt{3^2+4^2}=5$. (A pont–egyenes távolság képletével: $\frac{|15+20-10|}{5}=5$ ✓.) <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a pont távolsága az egyenestől 5 egység.</p>` },
  5: { sol: R`<p>A köré írt kör középpontja az oldalfelező merőlegesek metszéspontja. Az $AB$ oldal felezőpontja $(4;0)$, felezőmerőlegese $x=4$. <span class="pt">2 pont</span></p><p>Az $AC$ felezőpontja $(1;3)$, normálvektora $\overrightarrow{AC}=(2;6)\parallel(1;3)$, így felezőmerőlegese $x+3y=1+9=10$. <span class="pt">2 pont</span></p><p>A metszéspont: $4+3y=10$, $y=2$, $O(4;2)$; a sugár $R=OA=\sqrt{16+4}=2\sqrt5\approx4{,}47$. Ellenőrzés: $OB=\sqrt{16+4}$ ✓, $OC=\sqrt{4+16}$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a köré írt kör középpontja $(4;2)$, sugara $2\sqrt5\approx4{,}47$ egység.</p>` }
} };
window.FIX["koord-kor-parabola"] = { p: {
  1: { hints: [R`$x^2+4x=(x+2)^2-4$ és $y^2-2y=(y-1)^2-1$.`],
    sol: R`<p>Teljes négyzetté alakítás: $(x+2)^2-4+(y-1)^2-1+10=0$, azaz $(x+2)^2+(y-1)^2=-5$.</p><p>A bal oldal két négyzet összege, tehát nemnegatív, a jobb oldal negatív: nincs olyan pont, amely kielégítené az egyenletet.</p><p><strong>Válasz:</strong> nem kör, a ponthalmaz üres.</p>` },
  2: { hints: [R`$2x^2+2bx+b^2-8=0$ diszkriminánsa $64-4b^2$.`],
    sol: R`<p>Az egyenes pontosan akkor érinti a kört, ha egy közös pontjuk van. Behelyettesítve: $x^2+(x+b)^2=8$, $2x^2+2bx+b^2-8=0$. <span class="pt">1 pont</span></p><p>Egy megoldás akkor van, ha a diszkrimináns 0: $D=4b^2-8(b^2-8)=64-4b^2=0$, $b=\pm4$. <span class="pt">2 pont</span></p><p>$b=4$: $x=-\frac{2b}{4}=-2$, $y=2$; $b=-4$: $x=2$, $y=-2$. Ellenőrzés: $(-2)^2+2^2=8$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $b=4$ esetén a $(-2;2)$, $b=-4$ esetén a $(2;-2)$ pontban érinti az egyenes a kört.</p>` },
  4: { sol: R`<p>Az origó középpontú, 5 sugarú kör $E(x_0;y_0)$ pontjában az érintő egyenlete $x_0x+y_0y=25$ (normálvektora $\overrightarrow{OE}$). Ez átmegy $P(7;1)$-en: $7x_0+y_0=25$. <span class="pt">2 pont</span></p><p>$y_0=25-7x_0$-t a kör egyenletébe írva: $x_0^2+(25-7x_0)^2=25$, $50x_0^2-350x_0+600=0$, $x_0^2-7x_0+12=0$. <span class="pt">2 pont</span></p><p>$x_0=3$ vagy $x_0=4$, az érintési pontok $(3;4)$ és $(4;-3)$; az érintők $3x+4y=25$ és $4x-3y=25$. Ellenőrzés: $P$-re $21+4=25$ ✓, $28-3=25$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> az érintési pontok $(3;4)$ és $(4;-3)$, az érintők egyenlete $3x+4y=25$ és $4x-3y=25$.</p>` }
} };
window.FIX["terulet"] = { p: {
  1: { hints: [R`$\sin130^\circ=\sin50^\circ\approx0{,}766$.`],
    sol: R`<p>Két oldal és a közbezárt szög ismeretében $t=\frac{ab\sin\gamma}2$.</p><p>$t=\frac{8\cdot11\cdot\sin130^\circ}2=44\sin130^\circ\approx44\cdot0{,}766\approx33{,}71$.</p><p><strong>Válasz:</strong> a háromszög területe kb. $33{,}71\ \text{cm}^2$.</p>` },
  2: { hints: [R`Egy háromszög területe $\frac{R^2\sin45^\circ}2$.`],
    sol: R`<p>A nyolcszöget a középpontból 8 egybevágó egyenlő szárú háromszögre bontjuk; száraik $R=10$ cm, szárszögük $\frac{360^\circ}8=45^\circ$. <span class="pt">2 pont</span></p><p>A nyolcszög területe $8\cdot\frac{100\sin45^\circ}2=200\sqrt2\approx282{,}84\ \text{cm}^2$. <span class="pt">2 pont</span></p><p>A kör területe $100\pi\approx314{,}16\ \text{cm}^2$, az arány $\frac{200\sqrt2}{100\pi}=\frac{2\sqrt2}\pi\approx0{,}900$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a nyolcszög területe a kör területének kb. $90{,}0\%$-a.</p>` },
  4: { sol: R`<p>A két középpont és bármelyik metszéspont távolsága 6 cm, így a középpontok és egy metszéspont szabályos háromszöget alkotnak. <span class="pt">1 pont</span></p><p>A közös húrhoz tartozó középponti szög mindkét körben $2\cdot60^\circ=120^\circ$; a közös rész két egybevágó, $120^\circ$-os körszeletből áll. <span class="pt">2 pont</span></p><p>Egy körszelet területe: körcikk mínusz háromszög, $36\pi\cdot\frac{120^\circ}{360^\circ}-\frac{36\sin120^\circ}2=12\pi-9\sqrt3$. <span class="pt">2 pont</span></p><p>A közös rész: $2(12\pi-9\sqrt3)=24\pi-18\sqrt3\approx44{,}22$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a közös rész területe $24\pi-18\sqrt3\approx44{,}22\ \text{cm}^2$.</p>` }
} };
window.FIX["terfogat"] = { p: {
  1: { hints: [R`A magasság, a fél alapátló és az oldalél derékszögű háromszöget alkot.`],
    sol: R`<p>A gúla csúcsa az alap középpontja fölött van; a fél alapátló $\frac{10\sqrt2}2=5\sqrt2$ cm. Pitagorasz-tétellel $m=\sqrt{13^2-(5\sqrt2)^2}=\sqrt{169-50}=\sqrt{119}\approx10{,}91$ cm.</p><p>$V=\frac{T\cdot m}3=\frac{100\sqrt{119}}3\approx363{,}6$.</p><p><strong>Válasz:</strong> a gúla térfogata kb. $363{,}6\ \text{cm}^3$.</p>` },
  2: { hints: [R`$a=4$ cm, a testátló $a\sqrt3$, a gömb sugara ennek fele.`], sol: R`<p>A kocka éle $a=\sqrt[3]{64}=4$ cm. A gömbbe írt kocka testátlója a gömb átmérője: $4\sqrt3$, így $R=2\sqrt3$ cm. <span class="pt">2 pont</span></p><p>$V_g=\frac43R^3\pi=\frac43\cdot24\sqrt3\,\pi=32\sqrt3\,\pi\approx174{,}1\ \text{cm}^3$. <span class="pt">2 pont</span></p><p>A kitöltés aránya $\frac{64}{32\sqrt3\,\pi}=\frac2{\sqrt3\,\pi}\approx0{,}368$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a gömb térfogata $32\sqrt3\,\pi\approx174{,}1\ \text{cm}^3$, ennek kb. $36{,}8\%$-át tölti ki a kocka.</p>` },
  4: { sol: R`<p>A gömb érinti a két alaplapot és a palástot, ezért a henger sugara a gömb $r$ sugara, magassága $2r$. <span class="pt">1 pont</span></p><p>Térfogatok: $V_h=r^2\pi\cdot2r=2r^3\pi$, $V_g=\frac43r^3\pi$, $\frac{V_g}{V_h}=\frac{4/3}2=\frac23$. <span class="pt">2 pont</span></p><p>Felszínek: $A_h=2r^2\pi+2r\pi\cdot2r=6r^2\pi$, $A_g=4r^2\pi$, $\frac{A_g}{A_h}=\frac46=\frac23$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a gömb térfogata és felszíne is a henger térfogatának, illetve felszínének $\frac23$ része (Arkhimédész tétele).</p>` }
} };
/* ---------- 16 pontos, II. részes feladatok (felülvizsgálat 5. pont) ---------- */
const add = (id, list) => { const f = window.FIX[id] = window.FIX[id] || {}; f.pAdd = (f.pAdd || []).concat(list); };
add("terfogat", [
  { lvl: 4, t: 40, pts: 16, q: R`Egy sátor szabályos négyoldalú gúla alakú; alapéle $2{,}4$ m, oldaléle $2$ m.<br>a) Milyen magas a sátor?<br>b) Hány négyzetméter ponyva kell a sátor elkészítéséhez, ha az alaplapot is ponyva borítja (a varrási ráhagyástól eltekintünk)?<br>c) Mekkora a sátor térfogata?<br>d) Mekkora szöget zár be az oldallap és az oldalél az alaplappal?`,
    hints: [R`a) A magasság, a fél alapátló ($1{,}2\sqrt2$ m) és az oldalél derékszögű háromszöget alkot.`, R`b) Az oldallap magassága: $\sqrt{2^2-1{,}2^2}$.`, R`c) $V=\frac{T\cdot m}3$.`, R`d) Az oldallap hajlásszögénél a magasság és a fél alapél, az oldalélnél a magasság és a fél alapátló a befogók.`],
    sol: R`<p>a) A gúla csúcsa az alap középpontja fölött van. A fél alapátló $\frac{2{,}4\sqrt2}2=1{,}2\sqrt2\approx1{,}697$ m. <span class="pt">1 pont</span></p><p>Pitagorasz-tétellel: $m=\sqrt{2^2-(1{,}2\sqrt2)^2}=\sqrt{4-2{,}88}=\sqrt{1{,}12}\approx1{,}06$ m. <span class="pt">2 pont</span></p><p>b) Az oldallapok egyenlő szárú háromszögek; magasságuk $m_o=\sqrt{2^2-1{,}2^2}=\sqrt{2{,}56}=1{,}6$ m. <span class="pt">2 pont</span></p><p>A ponyva: $4\cdot\frac{2{,}4\cdot1{,}6}2+2{,}4^2=7{,}68+5{,}76=13{,}44\ \text{m}^2$. <span class="pt">2 pont</span></p><p>c) $V=\frac{2{,}4^2\cdot\sqrt{1{,}12}}3=\frac{5{,}76\cdot1{,}0583}3\approx2{,}03\ \text{m}^3$. <span class="pt">3 pont</span></p><p>d) Az oldallap és az alaplap hajlásszöge a gúla magassága és a fél alapél által meghatározott derékszögű háromszögben: $\mathrm{tg}\,\alpha=\frac{1{,}0583}{1{,}2}$, $\alpha\approx41{,}4^\circ$. <span class="pt">3 pont</span></p><p>Az oldalél és az alaplap hajlásszöge (az oldalél vetülete a fél alapátló): $\mathrm{tg}\,\beta=\frac{1{,}0583}{1{,}697}$, $\beta\approx31{,}9^\circ$. <span class="pt">3 pont</span></p><p><strong>Válasz:</strong> a) kb. $1{,}06$ m; b) $13{,}44\ \text{m}^2$ ponyva; c) kb. $2{,}03\ \text{m}^3$; d) az oldallap kb. $41{,}4^\circ$-os, az oldalél kb. $31{,}9^\circ$-os szöget zár be az alaplappal.</p>`,
    diag: [[R`Az oldalél vetületének a fél alapélt vettem a fél alapátló helyett.`, "hibak"], [R`Az oldallap magasságát összekevertem a gúla magasságával.`, "fogalmak"]] }
]);
add("koord-kor-parabola", [
  { lvl: 4, t: 40, pts: 16, q: R`Adott az $A(1;1)$, $B(7;3)$ és $C(3;-5)$ pont.<br>a) Igazold, hogy az $ABC$ háromszög derékszögű és egyenlő szárú! Mekkora a területe?<br>b) Írd fel a háromszög köré írt körének egyenletét!<br>c) Írd fel az $A$ csúcshoz tartozó magasságvonal egyenletét!<br>d) Írd fel a köré írt kör $A$ pontbeli érintőjének egyenletét!`,
    hints: [R`a) $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ esetén $A$-nál derékszög van.`, R`b) Thalész-tétel: a köré írt kör középpontja az átfogó felezőpontja.`, R`c) A magasságvonal merőleges $BC$-re, normálvektora $\overrightarrow{BC}$.`, R`d) Az érintő merőleges a középpontból $A$-ba mutató sugárra.`],
    sol: R`<p>a) $\overrightarrow{AB}=(6;2)$, $\overrightarrow{AC}=(2;-6)$; skaláris szorzatuk $12-12=0$, tehát $A$-nál derékszög van. <span class="pt">2 pont</span></p><p>$|AB|=|AC|=\sqrt{40}$, tehát egyenlő szárú is; a terület $\frac{\sqrt{40}\cdot\sqrt{40}}2=20$ területegység. <span class="pt">2 pont</span></p><p>b) Thalész-tétel szerint a köré írt kör középpontja a $BC$ átfogó felezőpontja: $K(5;-1)$. <span class="pt">2 pont</span></p><p>A sugár $\frac{|BC|}2=\frac{\sqrt{16+64}}2=\sqrt{20}$; a kör egyenlete $(x-5)^2+(y+1)^2=20$. Ellenőrzés: $A$: $16+4=20$ ✓. <span class="pt">2 pont</span></p><p>c) A magasságvonal átmegy $A$-n és merőleges $BC$-re; normálvektora $\overrightarrow{BC}=(-4;-8)\parallel(1;2)$. <span class="pt">1 pont</span></p><p>Egyenlete: $x+2y=1+2=3$. <span class="pt">2 pont</span></p><p>d) Az érintő merőleges a $KA$ sugárra, így normálvektora $\overrightarrow{KA}=(-4;2)\parallel(2;-1)$. <span class="pt">3 pont</span></p><p>Egyenlete: $2x-y=2-1=1$. Ellenőrzés: $A$-ra $2-1=1$ ✓. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> a) derékszögű és egyenlő szárú, területe 20; b) $(x-5)^2+(y+1)^2=20$; c) $x+2y=3$; d) $2x-y=1$.</p>`,
    diag: [[R`A köré írt kör középpontját az oldalfelező merőlegesekkel kerestem, és elszámoltam.`, "modszer"], [R`Az érintőnél az irányvektort és a normálvektort összekevertem.`, "hibak"]] }
]);
})();


;

/* 5. témakör – javítások és új feladatok a tanári felülvizsgálat alapján (lásd js/app.js, FIX).
   p[i]: a lecke i-edik (végleges sorszámú) feladata; pAdd: új feladatok a lista VÉGÉRE (a kulcsuk így stabil).
   Részpontok: <span class="pt">n pont</span>, összegük = a feladat pontszáma. Minden szám kóddal újraszámolva. */
(function () {
const R = String.raw;
const add = (id, list) => { const f = window.FIX[id] = window.FIX[id] || {}; f.pAdd = (f.pAdd || []).concat(list); };
window.FIX["stat-abrazolas"] = { p: {
  2: { sol: R`<p>A minta nem véletlenszerű: csak a sportcentrum látogatói kerültek bele, akik valószínűleg többet sportolnak az átlagnál, ezért a becslés felfelé torzít. <span class="pt">2 pont</span></p><p>Javítás: a teljes lakosságból kell véletlenszerűen (például lakcímlistából sorsolással) mintát választani, és a minta legyen elég nagy. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a minta torzított, mert nem a teljes lakosságot képviseli; véletlenszerű, elég nagy mintára van szükség.</p>` },
  4: { sol: R`<p>Ha a rajz szélessége és magassága is kétszeres, a területe $2^2=4$-szeres, így a szem négyszeres növekedést lát (térhatású rajznál a „térfogat” akár $2^3=8$-szoros is lehet). <span class="pt">2 pont</span></p><p>Arányos ábrázoláshoz a területnek kell kétszeresnek lennie: ha az oldalak $\lambda$-szorosukra változnak, a terület $\lambda^2$-szeresére, így $\lambda^2=2$. <span class="pt">2 pont</span></p><p>$\lambda=\sqrt2\approx1{,}41$. Még jobb az oszlopdiagram, ahol csak az oszlop magassága hordoz információt. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> az ábra négyszeres növekedést sugall; az oldalakat csak $\sqrt2\approx1{,}41$-szeresükre kellene nagyítani.</p>` }
} };
window.FIX["stat-mutatok"] = { p: {
  1: { sol: R`<p>A súlyozott átlagban minden jegy a súlyával szorozva szerepel, és a súlyok összegével osztunk: $\frac{2\cdot4+2\cdot3+1\cdot5+1\cdot5+1\cdot2}{2+2+1+1+1}$.</p><p>$\frac{8+6+12}7=\frac{26}7\approx3{,}71$.</p><p><strong>Válasz:</strong> a súlyozott átlag $\frac{26}7\approx3{,}71$.</p>` },
  2: { sol: R`<p>Az átlag: az öt szám összege $5\cdot10=50$, a hatodikkal $60$, így az új átlag $\frac{60}6=10$, nem változik. <span class="pt">1 pont</span></p><p>A szórás négyzete az átlagtól vett eltérések négyzetének átlaga, ezért az öt szám eltérésnégyzeteinek összege $5\cdot2^2=20$. <span class="pt">2 pont</span></p><p>Az új szám eltérése 0, így az összeg 20 marad, de már 6-tal osztunk: $\sigma'=\sqrt{\frac{20}6}\approx1{,}83$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> az átlag 10 marad, a szórás kb. $1{,}83$-ra csökken.</p>` },
  4: { sol: R`<p>(a) $\bar x=\frac{2+4+4+5+10}5=\frac{25}5=5$; a rendezett adatsor középső eleme, a medián 4. <span class="pt">2 pont</span></p><p>(b) Az átlagtól: $\frac{3+1+1+0+5}5=2$. A mediántól: $\frac{2+0+0+1+6}5=1{,}8$. <span class="pt">2 pont</span></p><p>(c) A medián, mert a 10 kiugró érték az átlagot felfelé húzza: az 5 adatból 3 az átlag alatt van. Ezt a mediántól mért kisebb átlagos abszolút eltérés is mutatja. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> (a) átlag 5, medián 4; (b) 2, illetve $1{,}8$; (c) a medián jellemzi jobban az adatokat.</p>` }
} };
window.FIX["valoszinuseg"] = { p: {
  1: { sol: R`<p>A „legalább egy fiú” komplementere: mind a 4 kiválasztott lány. A kiválasztás sorrendje nem számít, minden 4 fős csoport egyformán valószínű.</p><p>$P(\text{mind lány})=\frac{\binom{18}4}{\binom{30}4}=\frac{3060}{27\,405}\approx0{,}1117$, így $P(\text{legalább egy fiú})\approx1-0{,}1117=0{,}888$.</p><p><strong>Válasz:</strong> kb. $0{,}888$ annak a valószínűsége, hogy lesz fiú a kiválasztottak között.</p>` },
  2: { sol: R`<p>Geometriai valószínűség: a törés helye a 100 cm-es pálca bármely pontja lehet, egyenletes eloszlással.</p><p>A hosszabbik darab akkor legalább 70 cm, ha a törés valamelyik végtől legfeljebb 30 cm-re van: ez $30+30=60$ cm hosszú rész. $P=\frac{60}{100}=0{,}6$.</p><p><strong>Válasz:</strong> a valószínűség $0{,}6$.</p>` },
  3: { sol: R`<p>Valószínűségi fa: beteg ($0{,}02$) vagy egészséges ($0{,}98$), majd pozitív vagy negatív teszt. $P(\text{beteg és pozitív})=0{,}02\cdot0{,}95=0{,}019$. <span class="pt">2 pont</span></p><p>$P(\text{pozitív})=0{,}019+0{,}98\cdot0{,}10=0{,}019+0{,}098=0{,}117$. <span class="pt">2 pont</span></p><p>$P(\text{beteg}\mid\text{pozitív})=\frac{0{,}019}{0{,}117}\approx0{,}162$. Csak kb. 16%, mert a betegség ritka, és az egészségesek közül sokan kapnak téves pozitív eredményt. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> pozitív teszt esetén kb. $0{,}162$ annak a valószínűsége, hogy az illető beteg.</p>` },
  5: { sol: R`<p>Mivel csak 2 fehér golyó van, legkésőbb a 3. húzásra pirosat húzunk: $X$ értékei 1, 2, 3. <span class="pt">1 pont</span></p><p>$P(X=1)=\frac35$; $P(X=2)=\frac25\cdot\frac34=\frac3{10}$; $P(X=3)=\frac25\cdot\frac14\cdot1=\frac1{10}$. Ellenőrzés: $\frac6{10}+\frac3{10}+\frac1{10}=1$ ✓. <span class="pt">3 pont</span></p><p>$E(X)=1\cdot\frac35+2\cdot\frac3{10}+3\cdot\frac1{10}=0{,}6+0{,}6+0{,}3=1{,}5$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> $P(X=1)=0{,}6$, $P(X=2)=0{,}3$, $P(X=3)=0{,}1$; a várható érték $1{,}5$ húzás.</p>` }
} };
window.FIX["eloszlasok"] = { p: {
  1: { sol: R`<p>A selejtes darabok száma binomiális eloszlású: $n=20$, $p=0{,}05$ (a húzások függetlenek). „Legfeljebb 1” azt jelenti: 0 vagy 1 selejtes.</p><p>$P(X=0)=0{,}95^{20}\approx0{,}3585$; $P(X=1)=\binom{20}1\cdot0{,}05\cdot0{,}95^{19}\approx0{,}3774$. Összegük $\approx0{,}7358$.</p><p><strong>Válasz:</strong> kb. $0{,}736$ annak a valószínűsége, hogy legfeljebb 1 selejtes lesz.</p>` },
  2: { sol: R`<p>Visszatevés nélküli húzás, ezért hipergeometriai eloszlás: $N=32$, $M=8$ piros, $n=4$. A „legalább 2” komplementere: 0 vagy 1 piros. <span class="pt">2 pont</span></p><p>$\binom{32}4=35\,960$; $P(0)=\frac{\binom{24}4}{35\,960}=\frac{10\,626}{35\,960}\approx0{,}2955$; $P(1)=\frac{8\cdot\binom{24}3}{35\,960}=\frac{16\,192}{35\,960}\approx0{,}4503$. <span class="pt">3 pont</span></p><p>$P(X\ge2)\approx1-0{,}2955-0{,}4503=0{,}2542$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> kb. $0{,}254$ annak a valószínűsége, hogy legalább 2 piros lap lesz.</p>` },
  4: { sol: R`<p>(a) Visszatevés nélkül: $P=\frac{\binom{950}{10}}{\binom{1000}{10}}=\frac{950}{1000}\cdot\frac{949}{999}\cdots\frac{941}{991}\approx0{,}5973$. <span class="pt">2 pont</span></p><p>(b) Binomiális közelítéssel $p=\frac{50}{1000}=0{,}05$: $P(X=0)=0{,}95^{10}\approx0{,}5987$. <span class="pt">1 pont</span></p><p>A két érték csak a harmadik tizedesjegyben tér el, mert a minta (10) a sokasághoz (1000) képest kicsi, egy-egy húzás alig változtat a hibásak arányán. <span class="pt">1 pont</span></p><p>(c) $E(X)=n\cdot\frac MN=10\cdot\frac{50}{1000}=0{,}5$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> (a) kb. $0{,}597$; (b) kb. $0{,}599$, a közelítés jó; (c) átlagosan $0{,}5$ hibás termék várható a mintában.</p>` }
} };

/* ---------- új feladatok (felülvizsgálat 6. pont: valószínűség-statisztika bővítése) ---------- */
add("stat-abrazolas", [
  { lvl: 1, t: 3, pts: 2, q: R`Egy 25 fős osztály matekjegyei: 5-ös 4 tanuló, 4-es 8, 3-as 7, 2-es 5, 1-es 1. Mekkora a 4-esek relatív gyakorisága, és mekkora középponti szög tartozik hozzájuk a kördiagramon?`,
    hints: [R`Relatív gyakoriság: $\frac{\text{gyakoriság}}{\text{összes}}$.`, R`A középponti szög a teljes szög ugyanakkora része: $\frac8{25}\cdot360^\circ$.`],
    sol: R`<p>A 4-esek relatív gyakorisága $\frac8{25}=0{,}32$, azaz 32%.</p><p>A kördiagramon a középponti szög a relatív gyakorisággal arányos: $0{,}32\cdot360^\circ=115{,}2^\circ$.</p><p><strong>Válasz:</strong> a relatív gyakoriság $0{,}32$, a középponti szög $115{,}2^\circ$.</p>`,
    diag: [[R`Nem a teljes létszámmal osztottam.`, "fogalmak"]] },
  { lvl: 2, t: 5, pts: 4, q: R`20 diáktól megkérdezték, hány órát aludtak az előző éjjel: 5 órát 2-en, 6 órát 5-en, 7 órát 8-an, 8 órát 4-en, 9 órát 1 diák. Add meg a móduszt, a mediánt és az átlagot!`,
    hints: [R`A medián a nagyság szerint rendezett adatsor 10. és 11. elemének átlaga.`, R`Átlag gyakorisági táblázatból: $\frac{\sum x_i k_i}{\sum k_i}$.`],
    sol: R`<p>Módusz: a leggyakoribb érték, a 7 óra (8 diák).</p><p>Medián: 20 adat esetén a rendezett sor 10. és 11. elemének átlaga. A kumulált gyakoriságok: 2, 7, 15, 19, 20, így a 8.–15. elem 7, tehát a 10. és a 11. is 7; a medián 7 óra.</p><p>Átlag: $\frac{5\cdot2+6\cdot5+7\cdot8+8\cdot4+9\cdot1}{20}=\frac{137}{20}=6{,}85$ óra.</p><p><strong>Válasz:</strong> a módusz és a medián 7 óra, az átlag $6{,}85$ óra.</p>`,
    diag: [[R`A mediánnál nem rendeztem az adatokat, vagy a 10. helyet rosszul kerestem.`, "fogalmak"], [R`Az átlagnál nem szoroztam a gyakorisággal.`, "peldak"]] },
  { lvl: 2, t: 6, pts: 4, q: R`Egy felmérésben 40 dolgozó napi munkába járási idejét osztályokba sorolták: 0–10 perc: 6 fő, 10–20 perc: 15 fő, 20–30 perc: 11 fő, 30–40 perc: 8 fő. (a) Melyik osztályba esik a medián? (b) Becsüld meg az átlagos utazási időt az osztályközepek segítségével! (c) A dolgozók hány százaléka utazik legalább 30 percet?`,
    hints: [R`A medián a 20. és 21. adat átlaga; számold a kumulált gyakoriságokat.`, R`Osztályközepek: 5, 15, 25, 35 perc.`],
    sol: R`<p>(a) A kumulált gyakoriságok: 6, 21, 32, 40. A 20. és a 21. adat is a 10–20 perces osztályba esik, így a medián is.</p><p>(b) Osztályközepekkel: $\frac{5\cdot6+15\cdot15+25\cdot11+35\cdot8}{40}=\frac{810}{40}=20{,}25$ perc. Ez csak becslés, mert az osztályokon belüli pontos értékeket nem ismerjük.</p><p>(c) $\frac8{40}=0{,}2$, azaz 20%.</p><p><strong>Válasz:</strong> (a) a 10–20 perces osztályba; (b) kb. $20{,}25$ perc; (c) 20%.</p>`,
    diag: [[R`Nem tudtam, hogyan kell osztályokba sorolt adatokból átlagot becsülni.`, "fogalmak"]] },
  { lvl: 3, t: 7, pts: 5, q: R`Egy cég két egymást követő évben 52, illetve 56 millió Ft bevételt ért el. A reklámban oszlopdiagram mutatja ezt, de a függőleges tengely 50 millió Ft-nál kezdődik. (a) Hányszor magasabbnak látszik a második oszlop az elsőnél? (b) Hány százalékos a valódi növekedés? (c) Hogyan kellene helyesen ábrázolni?`,
    hints: [R`Az 50-nél kezdődő tengelyen az oszlopok látható magassága $52-50$, illetve $56-50$.`, R`A valódi növekedés: $\frac{56}{52}$-szeres.`],
    sol: R`<p>(a) A látható oszlopmagasságok $52-50=2$ és $56-50=6$ egység, így a második oszlop háromszor olyan magasnak látszik. <span class="pt">2 pont</span></p><p>(b) $\frac{56}{52}\approx1{,}077$, tehát a valódi növekedés kb. $7{,}7\%$. <span class="pt">2 pont</span></p><p>(c) A tengelynek 0-tól kell indulnia (vagy a megszakítást jól láthatóan jelölni kell), hogy az oszlopmagasságok aránya a valódi arányt mutassa. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> (a) háromszor magasabbnak látszik; (b) a valódi növekedés kb. $7{,}7\%$; (c) 0-tól induló tengellyel.</p>`,
    diag: [[R`Nem vettem észre, hogy a tengely nem 0-tól indul.`, "hibak"]] }
]);
add("stat-mutatok", [
  { lvl: 2, t: 4, pts: 3, q: R`Számítsd ki a 3, 7, 8, 10, 12 adatsor átlagát, mediánját és az átlagtól mért átlagos abszolút eltérését!`,
    hints: [R`Az adatok nagyság szerint rendezettek; a medián a középső elem.`, R`Átlagos abszolút eltérés: $\frac{\sum|x_i-\bar x|}{n}$.`],
    sol: R`<p>Átlag: $\frac{3+7+8+10+12}5=\frac{40}5=8$; a medián a középső elem, 8.</p><p>Az átlagtól vett eltérések abszolút értéke: 5, 1, 0, 2, 4; átlaguk $\frac{12}5=2{,}4$.</p><p><strong>Válasz:</strong> az átlag és a medián 8, az átlagos abszolút eltérés $2{,}4$.</p>`,
    diag: [[R`Az eltéréseket előjellel adtam össze.`, "hibak"]] },
  { lvl: 2, t: 6, pts: 4, q: R`Egy kockával 10-szer dobtunk; az eredmények gyakorisága: 1-es 2-szer, 2-es 3-szor, 3-as 3-szor, 4-es 2-szer. Számítsd ki a dobott számok átlagát és szórását!`,
    hints: [R`Átlag: $\frac{1\cdot2+2\cdot3+3\cdot3+4\cdot2}{10}$.`, R`Szórásnégyzet: $\frac{\sum k_i(x_i-\bar x)^2}{n}$.`],
    sol: R`<p>Átlag: $\bar x=\frac{1\cdot2+2\cdot3+3\cdot3+4\cdot2}{10}=\frac{25}{10}=2{,}5$.</p><p>Az eltérésnégyzetek: $(1-2{,}5)^2=2{,}25$, $(2-2{,}5)^2=0{,}25$, $(3-2{,}5)^2=0{,}25$, $(4-2{,}5)^2=2{,}25$. Gyakorisággal súlyozva: $\sigma^2=\frac{2\cdot2{,}25+3\cdot0{,}25+3\cdot0{,}25+2\cdot2{,}25}{10}=\frac{10{,}5}{10}=1{,}05$.</p><p>$\sigma=\sqrt{1{,}05}\approx1{,}02$.</p><p><strong>Válasz:</strong> az átlag $2{,}5$, a szórás kb. $1{,}02$.</p>`,
    diag: [[R`Nem szoroztam a gyakorisággal.`, "peldak"], [R`Elfelejtettem gyököt vonni.`, "hibak"]] },
  { lvl: 3, t: 7, pts: 5, q: R`Egy 30 fős osztály matematika-átlaga $3{,}8$. A 12 fiú átlaga $3{,}5$. (a) Mennyi a lányok átlaga? (b) Az osztályba érkezik egy új lány, akinek a jegye 5. Mennyi lesz az osztály átlaga?`,
    hints: [R`Az átlagból a jegyek összege visszaszámolható: $30\cdot3{,}8$.`, R`A lányok jegyeinek összege az osztály összegéből a fiúk összegét levonva adódik.`],
    sol: R`<p>Az osztály jegyeinek összege $30\cdot3{,}8=114$, a fiúké $12\cdot3{,}5=42$. <span class="pt">2 pont</span></p><p>(a) A 18 lány jegyeinek összege $114-42=72$, átlaguk $\frac{72}{18}=4$. <span class="pt">1 pont</span></p><p>(b) Az új összeg $114+5=119$, a létszám 31, az átlag $\frac{119}{31}\approx3{,}84$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> (a) a lányok átlaga 4; (b) az új osztályátlag kb. $3{,}84$.</p>`,
    diag: [[R`A két csoport átlagát egyszerűen átlagoltam, a létszámokkal nem súlyoztam.`, "hibak"]] },
  { lvl: 3, t: 8, pts: 5, q: R`Egy dolgozat pontszámainak átlaga 40, szórása 8. A tanár minden pontszámot $1{,}2$-szeresére emel, majd mindenkinek ad még 2 pontot. Mennyi lesz az új átlag és az új szórás? Indokold!`,
    hints: [R`Ha $y_i=ax_i+b$, akkor $\bar y=a\bar x+b$.`, R`Az átlagtól vett eltérések: $y_i-\bar y=a(x_i-\bar x)$; a $b$ kiesik.`],
    sol: R`<p>Az új pontszámok $y_i=1{,}2x_i+2$. Az átlag: $\bar y=\frac{\sum(1{,}2x_i+2)}n=1{,}2\cdot\frac{\sum x_i}n+2=1{,}2\cdot40+2=50$. <span class="pt">2 pont</span></p><p>Az eltérések: $y_i-\bar y=1{,}2x_i+2-(1{,}2\bar x+2)=1{,}2(x_i-\bar x)$; az eltolás kiesik, a szorzás minden eltérést $1{,}2$-szeresére változtat. <span class="pt">2 pont</span></p><p>Így $\sigma_y=\sqrt{\frac{\sum1{,}44(x_i-\bar x)^2}n}=1{,}2\cdot\sigma_x=1{,}2\cdot8=9{,}6$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> az új átlag 50 pont, az új szórás $9{,}6$ pont.</p>`,
    diag: [[R`A szóráshoz is hozzáadtam a 2 pontot.`, "hibak"]] },
  { lvl: 3, t: 7, pts: 5, q: R`Az 4, 7, $x$, 9, 10 adatok átlaga 8. Mennyi $x$? Add meg az adatsor mediánját és szórását!`,
    hints: [R`Az adatok összege $5\cdot8=40$.`, R`A mediánhoz rendezd nagyság szerint az adatokat.`],
    sol: R`<p>Az adatok összege $5\cdot8=40$, így $4+7+x+9+10=40$, $x=10$. <span class="pt">1 pont</span></p><p>Rendezve: 4, 7, 9, 10, 10; a medián a középső, 9. <span class="pt">1 pont</span></p><p>Az átlagtól vett eltérések: $-4$, $-1$, $1$, $2$, $2$; négyzeteik összege $16+1+1+4+4=26$. <span class="pt">2 pont</span></p><p>$\sigma=\sqrt{\frac{26}5}=\sqrt{5{,}2}\approx2{,}28$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> $x=10$, a medián 9, a szórás kb. $2{,}28$.</p>`,
    diag: [[R`A mediánt rendezés nélkül olvastam le.`, "hibak"]] }
]);
add("valoszinuseg", [
  { lvl: 2, t: 4, pts: 3, q: R`Két szabályos dobókockával dobunk. Mi a valószínűsége, hogy a dobott számok szorzata páros?`,
    hints: [R`A szorzat pontosan akkor páratlan, ha mindkét szám páratlan.`, R`Komplementer: $1-P(\text{mindkettő páratlan})$.`],
    sol: R`<p>A szorzat akkor és csak akkor páratlan, ha mindkét dobott szám páratlan. Ennek valószínűsége a két kocka függetlensége miatt $\frac36\cdot\frac36=\frac14$.</p><p>Komplementer módszerrel: $P(\text{páros szorzat})=1-\frac14=\frac34$.</p><p><strong>Válasz:</strong> a valószínűség $\frac34$.</p>`,
    diag: [[R`Azt gondoltam, mindkét számnak párosnak kell lennie.`, "hibak"]] },
  { lvl: 2, t: 5, pts: 4, q: R`Két szabályos dobókockával dobunk, és tudjuk, hogy a dobott számok összege 8. Mi a valószínűsége, hogy mindkét szám páros?`,
    hints: [R`Írd fel az összes 8 összegű dobáspárt (sorrend számít).`, R`Feltételes valószínűség: a kedvező esetek számát a feltételnek megfelelő esetek számával osztjuk.`],
    sol: R`<p>A feltételnek megfelelő (egyformán valószínű) kimenetelek: $(2;6)$, $(3;5)$, $(4;4)$, $(5;3)$, $(6;2)$, összesen 5.</p><p>Ezek közül mindkét szám páros: $(2;6)$, $(4;4)$, $(6;2)$, 3 eset. $P=\frac35$.</p><p><strong>Válasz:</strong> a keresett feltételes valószínűség $\frac35=0{,}6$.</p>`,
    diag: [[R`A 36 összes esettel osztottam, nem a feltételnek megfelelőkkel.`, "fogalmak"]] },
  { lvl: 3, t: 8, pts: 6, q: R`Egy játékban 200 Ft a részvételi díj. Két kockával dobunk: ha az összeg 12, 3000 Ft-ot, ha 11, 1000 Ft-ot fizetnek ki, egyébként semmit. Mennyi a játékos nyereségének várható értéke (a részvételi díjat levonva)? Megéri-e sokszor játszani?`,
    hints: [R`$P(\text{összeg}=12)=\frac1{36}$, $P(\text{összeg}=11)=\frac2{36}$.`, R`A nyereség lehetséges értékei: $2800$, $800$ és $-200$ Ft.`],
    sol: R`<p>Az összeg 12, ha $(6;6)$: $P=\frac1{36}$; 11, ha $(5;6)$ vagy $(6;5)$: $P=\frac2{36}$; minden más esetben $\frac{33}{36}$. <span class="pt">2 pont</span></p><p>A nyereség (a díjjal csökkentve) $2800$, $800$ vagy $-200$ Ft. <span class="pt">1 pont</span></p><p>$E=2800\cdot\frac1{36}+800\cdot\frac2{36}-200\cdot\frac{33}{36}=\frac{2800+1600-6600}{36}=-\frac{2200}{36}\approx-61{,}1$ Ft. <span class="pt">2 pont</span></p><p>A várható érték negatív: sok játék után átlagosan játékonként kb. 61 Ft-ot veszítünk, tehát nem éri meg. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a nyereség várható értéke kb. $-61{,}1$ Ft, ezért hosszú távon nem éri meg játszani.</p>`,
    diag: [[R`A részvételi díjat elfelejtettem levonni.`, "hibak"], [R`A 11-es összeget csak egy esetnek számoltam.`, "peldak"]] },
  { lvl: 3, t: 8, pts: 6, q: R`Egy gyár termékeinek 60%-át az A, 40%-át a B gép készíti. Az A gép termékeinek 3%-a, a B gépéinek 5%-a hibás. (a) Mi a valószínűsége, hogy egy véletlenszerűen kiválasztott termék hibás? (b) Egy kiválasztott termékről kiderül, hogy hibás. Mi a valószínűsége, hogy az A gép készítette?`,
    hints: [R`Rajzolj valószínűségi fát: először a gép, utána hibás vagy jó.`, R`(b) $P(A\mid H)=\frac{P(A\text{ és }H)}{P(H)}$.`],
    sol: R`<p>Valószínűségi fa: $P(A\text{ és hibás})=0{,}6\cdot0{,}03=0{,}018$, $P(B\text{ és hibás})=0{,}4\cdot0{,}05=0{,}02$. <span class="pt">2 pont</span></p><p>(a) A teljes valószínűség tétele szerint $P(H)=0{,}018+0{,}02=0{,}038$. <span class="pt">2 pont</span></p><p>(b) $P(A\mid H)=\frac{0{,}018}{0{,}038}=\frac9{19}\approx0{,}474$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> (a) $0{,}038$, azaz $3{,}8\%$; (b) kb. $0{,}474$.</p>`,
    diag: [[R`A (b) részben a $0{,}03$-at adtam meg válaszként.`, "fogalmak"]] },
  { lvl: 3, t: 6, pts: 5, q: R`Egy 10 cm oldalú négyzetben véletlenszerűen választunk egy pontot (minden pont egyformán valószínű). Mi a valószínűsége, hogy a pont (a) a négyzet középpontjától 5 cm-nél kisebb távolságra van; (b) a négyzet mindegyik oldalától legalább 1 cm-re van?`,
    hints: [R`Geometriai valószínűség: a kedvező tartomány területe osztva a négyzet területével.`, R`(a) a beírt kör belseje; (b) egy kisebb, $8\times8$-as négyzet.`],
    sol: R`<p>Geometriai valószínűség: $P=\frac{\text{kedvező terület}}{\text{teljes terület}}$, a négyzet területe $100\ \text{cm}^2$. <span class="pt">1 pont</span></p><p>(a) A kedvező pontok az 5 cm sugarú, a négyzetbe írt kör belsejében vannak: $P=\frac{25\pi}{100}=\frac\pi4\approx0{,}785$. <span class="pt">2 pont</span></p><p>(b) A kedvező pontok egy $8\times8$-as négyzetet töltenek ki: $P=\frac{64}{100}=0{,}64$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> (a) $\frac\pi4\approx0{,}785$; (b) $0{,}64$.</p>`,
    diag: [[R`A (b) részben csak 1 cm-t vontam le az oldalakból, nem 2-t.`, "hibak"]] }
]);
add("eloszlasok", [
  { lvl: 2, t: 5, pts: 4, q: R`Egy tesztben 5 kérdés van, mindegyiknél 4 válasz közül egy helyes. Valaki minden kérdésnél tippel. Mi a valószínűsége, hogy pontosan 2 válasza helyes?`,
    hints: [R`A helyes válaszok száma binomiális eloszlású: $n=5$, $p=\frac14$.`, R`$P(X=2)=\binom52\left(\frac14\right)^2\left(\frac34\right)^3$.`],
    sol: R`<p>A tippek egymástól függetlenek, mindegyik $\frac14$ valószínűséggel helyes, ezért a helyes válaszok száma binomiális eloszlású: $n=5$, $p=\frac14$.</p><p>$P(X=2)=\binom52\cdot\left(\frac14\right)^2\cdot\left(\frac34\right)^3=10\cdot\frac1{16}\cdot\frac{27}{64}=\frac{270}{1024}\approx0{,}264$.</p><p><strong>Válasz:</strong> kb. $0{,}264$ annak a valószínűsége, hogy pontosan 2 válasz helyes.</p>`,
    diag: [[R`Elfelejtettem a $\binom52$ szorzót.`, "hibak"]] },
  { lvl: 3, t: 7, pts: 5, q: R`Az előző 5 kérdéses tesztben (4 válaszlehetőség, egy helyes) legalább 3 helyes válasz kell a sikerhez. Mi a valószínűsége, hogy aki minden kérdésnél tippel, sikeres lesz? Hány helyes válasz várható tippeléssel?`,
    hints: [R`$P(X\ge3)=P(X=3)+P(X=4)+P(X=5)$.`, R`Binomiális eloszlás várható értéke: $np$.`],
    sol: R`<p>A helyes válaszok száma binomiális: $n=5$, $p=\frac14$. <span class="pt">1 pont</span></p><p>$P(X=3)=10\cdot\frac1{64}\cdot\frac9{16}=\frac{90}{1024}$, $P(X=4)=5\cdot\frac1{256}\cdot\frac34=\frac{15}{1024}$, $P(X=5)=\frac1{1024}$. <span class="pt">2 pont</span></p><p>$P(X\ge3)=\frac{106}{1024}\approx0{,}104$. <span class="pt">1 pont</span></p><p>$E(X)=np=5\cdot\frac14=1{,}25$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> tippeléssel kb. $0{,}104$ a siker valószínűsége, és átlagosan $1{,}25$ helyes válasz várható.</p>`,
    diag: [[R`Csak $P(X=3)$-at számoltam ki.`, "hibak"]] },
  { lvl: 3, t: 8, pts: 6, q: R`Egy 25 fős osztályban 10 lány és 15 fiú van. Sorsolással 4 fős csoportot választanak egy versenyre. Mi a valószínűsége, hogy legalább 2 lány lesz a csoportban? Hány lány várható a csoportban?`,
    hints: [R`Visszatevés nélküli választás: hipergeometriai eloszlás, $N=25$, $M=10$, $n=4$.`, R`Komplementer: 0 vagy 1 lány; a várható érték $n\cdot\frac MN$.`],
    sol: R`<p>Egy ember nem kerülhet kétszer a csoportba, ezért a lányok száma hipergeometriai eloszlású: $N=25$, $M=10$, $n=4$; a csoportok száma $\binom{25}4=12\,650$. <span class="pt">1 pont</span></p><p>Komplementer: $P(X=0)=\frac{\binom{15}4}{12\,650}=\frac{1365}{12\,650}$, $P(X=1)=\frac{10\cdot\binom{15}3}{12\,650}=\frac{4550}{12\,650}$. <span class="pt">2 pont</span></p><p>$P(X\ge2)=1-\frac{5915}{12\,650}=\frac{6735}{12\,650}\approx0{,}532$. <span class="pt">1 pont</span></p><p>$E(X)=n\cdot\frac MN=4\cdot\frac{10}{25}=1{,}6$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> kb. $0{,}532$ annak a valószínűsége, hogy legalább 2 lány lesz a csoportban; átlagosan $1{,}6$ lány várható.</p>`,
    diag: [[R`Binomiális eloszlással számoltam visszatevés nélküli választásnál.`, "fogalmak"]] },
  { lvl: 3, t: 7, pts: 5, q: R`Egy urnában 6 piros és 4 kék golyó van. Három golyót húzunk (a) visszatevéssel; (b) visszatevés nélkül. Mindkét esetben mi a valószínűsége, hogy pontosan 2 piros lesz?`,
    hints: [R`(a) binomiális: $n=3$, $p=0{,}6$.`, R`(b) hipergeometriai: $\frac{\binom62\binom41}{\binom{10}3}$.`],
    sol: R`<p>(a) Visszatevéssel a húzások függetlenek, a pirosak száma binomiális: $n=3$, $p=\frac6{10}=0{,}6$. <span class="pt">1 pont</span></p><p>$P(X=2)=\binom32\cdot0{,}6^2\cdot0{,}4=3\cdot0{,}36\cdot0{,}4=0{,}432$. <span class="pt">2 pont</span></p><p>(b) Visszatevés nélkül hipergeometriai: $P(X=2)=\frac{\binom62\binom41}{\binom{10}3}=\frac{15\cdot4}{120}=0{,}5$. <span class="pt">2 pont</span></p><p><strong>Válasz:</strong> (a) $0{,}432$; (b) $0{,}5$.</p>`,
    diag: [[R`A két modellt összekevertem.`, "fogalmak"]] },
  { lvl: 3, t: 9, pts: 6, q: R`Egy kosárlabdázó büntetődobásainak 80%-a sikeres, a dobások egymástól függetlenek. 10 dobásból (a) mi a valószínűsége, hogy legalább 9 sikeres; (b) melyik a legvalószínűbb sikeres dobásszám; (c) hány sikeres dobás várható?`,
    hints: [R`A sikeres dobások száma binomiális: $n=10$, $p=0{,}8$.`, R`(b) Számold ki $P(X=k)$-t $k=7$, $8$, $9$-re, és hasonlítsd össze.`],
    sol: R`<p>A sikeres dobások száma binomiális eloszlású: $n=10$, $p=0{,}8$. <span class="pt">1 pont</span></p><p>(a) $P(X=10)=0{,}8^{10}\approx0{,}1074$, $P(X=9)=10\cdot0{,}8^9\cdot0{,}2\approx0{,}2684$, összegük $\approx0{,}3758$. <span class="pt">2 pont</span></p><p>(b) $P(X=7)\approx0{,}2013$, $P(X=8)=45\cdot0{,}8^8\cdot0{,}2^2\approx0{,}3020$, $P(X=9)\approx0{,}2684$; a valószínűségek 8-ig nőnek, utána csökkennek, így a legvalószínűbb érték 8. <span class="pt">2 pont</span></p><p>(c) $E(X)=np=10\cdot0{,}8=8$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> (a) kb. $0{,}376$; (b) 8 sikeres dobás; (c) 8 sikeres dobás várható.</p>`,
    diag: [[R`A „legalább 9”-nél csak a 9-et számoltam.`, "hibak"]] }
]);

/* ---------- 16 pontos, II. részes feladatok (felülvizsgálat 5. pont) ---------- */
add("stat-mutatok", [
  { lvl: 4, t: 40, pts: 16, q: R`Egy webáruház 20 napon át feljegyezte a napi reklamációk számát. 0 reklamáció 4 napon, 1 reklamáció 6 napon, 2 reklamáció 5 napon, 3 reklamáció 3 napon, 4 reklamáció 2 napon volt.<br>a) Határozd meg a napi reklamációszám átlagát, mediánját és móduszát!<br>b) Számítsd ki a napi reklamációszám szórását!<br>c) A 20 nap közül véletlenszerűen kiválasztunk két különböző napot. Mi a valószínűsége, hogy mindkét napon legalább 3 reklamáció volt?<br>d) A következő 5 napon a vezetőség becslése szerint minden nap – a többitől függetlenül – $0{,}25$ valószínűséggel lesz legalább 3 reklamáció. Mi a valószínűsége, hogy az 5 nap közül legfeljebb egy ilyen nap lesz?`,
    hints: [R`a) Kumulált gyakoriságok: 4, 10, 15, 18, 20; a medián a 10. és 11. adat átlaga.`, R`b) $\sigma^2=\overline{x^2}-\bar x^2$, ahol $\overline{x^2}=\frac{\sum k_ix_i^2}{20}$.`, R`c) A legalább 3 reklamációs napok száma $3+2=5$; két napot $\binom{20}2$-féleképpen választhatunk.`, R`d) Binomiális eloszlás: $n=5$, $p=0{,}25$; $P(X\le1)=P(X=0)+P(X=1)$.`],
    sol: R`<p>a) Átlag: $\bar x=\frac{0\cdot4+1\cdot6+2\cdot5+3\cdot3+4\cdot2}{20}=\frac{33}{20}=1{,}65$. <span class="pt">2 pont</span></p><p>A kumulált gyakoriságok 4, 10, 15, 18, 20, így a 10. adat 1, a 11. adat 2: a medián $1{,}5$. A módusz 1 (6 nap). <span class="pt">2 pont</span></p><p>b) $\overline{x^2}=\frac{0+6+20+27+32}{20}=\frac{85}{20}=4{,}25$. <span class="pt">2 pont</span></p><p>$\sigma^2=4{,}25-1{,}65^2=1{,}5275$, $\sigma\approx1{,}24$. <span class="pt">2 pont</span></p><p>c) Legalább 3 reklamáció $3+2=5$ napon volt. Két különböző nap kiválasztása $\binom{20}2=190$-féle, a kedvező $\binom52=10$-féle. <span class="pt">2 pont</span></p><p>$P=\frac{10}{190}=\frac1{19}\approx0{,}053$. <span class="pt">2 pont</span></p><p>d) A „rossz” napok száma binomiális eloszlású, $n=5$, $p=0{,}25$: $P(X=0)=0{,}75^5\approx0{,}2373$, $P(X=1)=5\cdot0{,}25\cdot0{,}75^4\approx0{,}3955$. <span class="pt">3 pont</span></p><p>$P(X\le1)\approx0{,}6328$. <span class="pt">1 pont</span></p><p><strong>Válasz:</strong> a) átlag $1{,}65$, medián $1{,}5$, módusz 1; b) a szórás kb. $1{,}24$; c) $\frac1{19}\approx0{,}053$; d) kb. $0{,}633$.</p>`,
    diag: [[R`A mediánnál a 10. és 11. adatot rosszul kerestem meg.`, "fogalmak"], [R`A szórásnál nem súlyoztam a gyakorisággal.`, "peldak"], [R`A d) részben nem ismertem fel a binomiális modellt.`, "modszer"]] }
]);
add("valoszinuseg", [
  { lvl: 4, t: 40, pts: 16, q: R`Egy dobozban 5 piros és 3 kék golyó van.<br>a) Két golyót húzunk visszatevés nélkül. Mi a valószínűsége, hogy a két golyó egyszínű?<br>b) Egy vásári játékban 300 Ft a tét: két golyót húzunk visszatevés nélkül, ha egyszínűek, 500 Ft-ot nyerünk (és a tétet visszakapjuk), különben a tét elvész. Mennyi a játékos nyereségének várható értéke egy játékban?<br>c) Mennyi lenne az egyszínű húzás valószínűsége, ha visszatevéssel húznánk?<br>d) A b) részbeli játékban (visszatevés nélküli húzás, 300 Ft tét) mekkora nyereményt kellene fizetni egyszínű húzásért, hogy a játék igazságos legyen, azaz a nyereség várható értéke 0 legyen?`,
    hints: [R`a) $\frac{\binom52+\binom32}{\binom82}$.`, R`b) A nyereség $+500$ Ft vagy $-300$ Ft.`, R`c) Visszatevéssel a húzások függetlenek: $\left(\frac58\right)^2+\left(\frac38\right)^2$.`, R`d) Legyen a nyeremény $x$: $x\cdot P(\text{egyszínű})-300\cdot P(\text{nem egyszínű})=0$.`],
    sol: R`<p>a) Két golyót $\binom82=28$-féleképpen húzhatunk. Egyszínű: két piros $\binom52=10$, két kék $\binom32=3$ módon. <span class="pt">2 pont</span></p><p>$P(\text{egyszínű})=\frac{13}{28}\approx0{,}464$. <span class="pt">1 pont</span></p><p>b) A nyereség $+500$ Ft $\frac{13}{28}$ valószínűséggel, $-300$ Ft $\frac{15}{28}$ valószínűséggel. <span class="pt">2 pont</span></p><p>$E=500\cdot\frac{13}{28}-300\cdot\frac{15}{28}=\frac{6500-4500}{28}=\frac{2000}{28}\approx71{,}4$ Ft. <span class="pt">2 pont</span></p><p>c) Visszatevéssel a húzások függetlenek: $\left(\frac58\right)^2+\left(\frac38\right)^2=\frac{25+9}{64}=\frac{17}{32}\approx0{,}531$. <span class="pt">3 pont</span></p><p>d) Legyen a nyeremény $x$ Ft. Igazságos a játék, ha $x\cdot\frac{13}{28}-300\cdot\frac{15}{28}=0$. <span class="pt">3 pont</span></p><p>$13x=4500$, $x=\frac{4500}{13}\approx346{,}2$ Ft. <span class="pt">3 pont</span></p><p><strong>Válasz:</strong> a) $\frac{13}{28}\approx0{,}464$; b) kb. $71{,}4$ Ft, a játék a játékosnak kedvez; c) $\frac{17}{32}\approx0{,}531$; d) kb. 346 Ft-os nyeremény mellett lenne igazságos.</p>`,
    diag: [[R`A visszatevéses és a visszatevés nélküli modellt összekevertem.`, "fogalmak"], [R`A várható értéknél a tétet nem vettem figyelembe.`, "hibak"]] }
]);
})();

/* ---------- a kidolgozott példák szintjének újrabesorolása (felülvizsgálat 10. pont) ----------
   Minden leckében legyen alapozó példa; a sorrend alapozó → közepes → érettségi szint.
   (Az összes témakör besorolása itt van egy helyen; a kulcs a példa végleges sorszáma.) */
(function () {
  const lv = (id, map) => { const f = window.FIX[id] = window.FIX[id] || {}; f.exLvl = Object.assign(f.exLvl || {}, map); };
  lv("szamossag", { 0: "alap" });                       // páros pozitív egészek: egyszerű megfeleltetés
  lv("binomialis-tetel", { 0: "alap", 1: "kozep" });    // (x−2)^4 kifejtése; konstans tag
  lv("trig-egyenletek", { 0: "alap", 1: "kozep" });     // 2 sin x = 1; másodfokúra visszavezethető
  lv("kozepertekek", { 0: "alap", 2: "kozep" });        // a négy közép kiszámítása; összeg minimuma
  lv("vegtelen-sor", { 0: "alap" });                    // szakaszos tizedestört
  lv("hatarertek", { 0: "alap", 1: "kozep" });          // hézagpont; határérték a végtelenben
  lv("derivalt", { 0: "alap", 1: "kozep" });            // definíció alapján x²; deriválási szabályok
  lv("fuggvenyvizsgalat", { 0: "alap" });               // érintő egyenlete
  lv("integral", { 0: "alap", 1: "kozep" });            // x² alatti terület; szinuszgörbe
  lv("eloszlasok", { 0: "alap" });                      // binomiális eloszlás közvetlen alkalmazása
})();


;

/* Válaszmondatok a közepes és nehéz feladatok teljes megoldásához (a tanári felülvizsgálat 2. észrevétele):
   ahol a megoldás amúgy teljes, csak a szöveges válasz hiányzott, a megoldás végére kerül egy „Válasz:” mondat.
   Kulcs: a feladat végleges sorszáma; a megoldás szövege nem változik, csak kiegészül. */
(function () {
const R = String.raw;
const ans = (id, i, text) => { const f = window.FIX[id] = window.FIX[id] || {}; f.p = f.p || {}; f.p[i] = Object.assign(f.p[i] || {}, { ans: text }); };
ans("halmazok", 1, R`10 tanuló nem tanul egyik nyelvet sem.`);
ans("halmazok", 2, R`a két oldal ugyanazokat a tartományokat tartalmazza, tehát $\overline{A\cap B}=\overline A\cup\overline B$.`);
ans("halmazok", 3, R`$P\in H$, $Q\notin H$, $R\notin H$.`);
ans("halmazok", 5, R`67 szám nem osztható sem 4-gyel, sem 6-tal.`);
ans("szamossag", 1, R`a 3-mal osztva 1 maradékot adó pozitív egészek halmaza megszámlálhatóan végtelen.`);
ans("szamossag", 3, R`a negatív egészek halmaza megszámlálhatóan végtelen.`);
ans("logika", 1, R`„Az osztály minden diákjának van legalább egy nem ötös dolgozata.”`);
ans("logika", 2, R`az $x\in A\Rightarrow x\in B$ állítás igaz, a megfordítása hamis.`);
ans("logika", 4, R`a tagadás: „Van olyan valós $x$, amelyre $x^2\le0$.” – ez igaz, tehát az eredeti állítás hamis.`);
ans("bizonyitas", 1, R`$n^3-n$ minden pozitív egész $n$-re osztható 6-tal.`);
ans("bizonyitas", 2, R`a 30 fős osztályban van legalább 3 tanuló, aki ugyanabban a hónapban született.`);
ans("bizonyitas", 4, R`az 5 pont között mindig van kettő, amelyek távolsága legfeljebb $\sqrt2$.`);
ans("kombinatorika", 2, R`156 ilyen szám képezhető.`);
ans("kombinatorika", 4, R`$43\,200$-féleképpen állhatnak sorba.`);
ans("binomialis-tetel", 3, R`$x^4$ együtthatója $112$.`);
ans("grafok", 4, R`a fában 2 harmadfokú pont van.`);
ans("oszthatosag", 1, R`csak a 4 állhat az $x$ helyén (a szám 5244).`);
ans("oszthatosag", 3, R`$n$-nek 30 pozitív osztója van, ezek közül 6 négyzetszám.`);
ans("szamrendszerek", 3, R`$6543_7-2666_7=3544_7$ (10-esben $2334-1028=1306$).`);
ans("szamhalmazok", 3, R`a megoldáshalmaz a $]-1;5[$ nyílt intervallum.`);
ans("hatvany-gyok", 4, R`a kifejezés értéke $2^{19/2}$.`);
ans("algebrai-kifejezesek", 3, R`a kifejezés értéke 1, ha $a\ne0$, $a\ne b$ és $a\ne-b$.`);
ans("egyenlet-alapok", 3, R`a megoldások $x=2$ és $x=-1$.`);
ans("linearis", 1, R`$m=-4$ esetén nincs megoldása a rendszernek ($m=4$-re végtelen sok van).`);
ans("linearis", 3, R`$p\ne3$ esetén $x=p+3$; $p=3$ esetén minden valós szám megoldás.`);
ans("masodfoku", 1, R`az első rendszer megoldásai $(3;4)$ és $(4;3)$, a másodiké $(4;3)$ és $(-3;-4)$.`);
ans("masodfoku", 3, R`például $2x^2-x-6=0$.`);
ans("magasabb-gyokos", 4, R`a megoldások $x=4$ és $x=1$.`);
ans("exp-log-egyenletek", 1, R`az autó értéke a 7. év végén lesz először 3 millió Ft alatt.`);
ans("trig-egyenletek", 3, R`a $[0;2\pi]$ intervallumon a megoldások $\frac{5\pi}6$ és $\frac{7\pi}6$.`);
ans("egyenlotlensegek", 4, R`$x\le5$, azaz $x\in\,]-\infty;5]$.`);
ans("alapfuggvenyek", 3, R`az egyenlet egyetlen megoldása $x=1$.`);
ans("transzformaciok", 3, R`a zérushelyek $x=1$ és $x=3$, a minimum $-1$ az $x=2$ helyen.`);
ans("fuggveny-jellemzes", 3, R`$f$ páratlan, és minden valós $x$-re $|f(x)|\le\frac12$.`);
ans("szamtani-mertani", 3, R`a 100 a sorozat 36. tagja, az első 36 tag összege 1710.`);
ans("vegtelen-sor", 3, R`$0{,}\dot4\dot5=\frac5{11}$.`);
ans("penzugy", 3, R`évenkénti jóváírással 12 év alatt duplázódik meg az összeg.`);
ans("hatarertek", 3, R`a határérték a végtelenben 2; az aszimptoták $y=2$, $x=0$ és $x=1$.`);
ans("derivalt", 1, R`$f'(x)=-\sin2x$, $g'(x)=\frac1{\cos^2x}$.`);
ans("derivalt", 3, R`(a) $f'(x)=6x(x^2+1)^2$; (b) $g'(x)=\frac32\sqrt x$.`);
ans("fuggvenyvizsgalat", 3, R`az érintő az $(1;4)$ és a $(3;0)$ pontban vízszintes; $(1;4)$ helyi maximum, $(3;0)$ helyi minimum.`);
ans("integral", 3, R`$F(x)=2x^3-2x^2+5$.`);
ans("terelemek", 3, R`az oldallap és az alaplap hajlásszöge kb. $41{,}41^\circ$.`);
ans("ponthalmazok", 3, R`a ponthalmaz félkörgyűrű, területe $4\pi\approx12{,}57$ területegység.`);
ans("egybevagosag", 3, R`az origó körüli $+90^\circ$-os forgatás.`);
ans("hasonlosag", 3, R`a nagyobbik test térfogata $540\ \text{cm}^3$.`);
ans("haromszogek", 3, R`a befogók 15 cm és 20 cm, a magasság 12 cm, a terület $150\ \text{cm}^2$.`);
ans("negyszog-sokszog", 3, R`a sokszög 13 oldalú, egy külső szöge kb. $27{,}69^\circ$.`);
ans("kor-geometria", 1, R`a háromszög szögei $30^\circ$, $60^\circ$ és $90^\circ$.`);
ans("kor-geometria", 3, R`a közös külső érintőszakasz $4\sqrt6\approx9{,}80$ cm, a közös belső 6 cm hosszú.`);
ans("vektorok", 3, R`a negyedik csúcs $D(3;6)$, és az átlók felezőpontja közös, $(4{,}5;4{,}5)$.`);
ans("szogfuggvenyek", 3, R`$\sin\alpha=\frac2{\sqrt5}\approx0{,}894$, $\cos\alpha=\frac1{\sqrt5}\approx0{,}447$, $\sin2\alpha=\frac45$.`);
ans("sin-cos-tetel", 3, R`a két hajó kb. $24{,}59$ km-re lesz egymástól.`);
ans("koord-pont-egyenes", 1, R`a keresett egyenes $2x+y=2$; a két egyenes metszéspontja $M(0{,}8;0{,}4)$, és $P$ távolsága az $AB$ egyenestől $\frac9{\sqrt5}\approx4{,}02$.`);
ans("koord-pont-egyenes", 2, R`a háromszög magasságpontja $M(2;2)$.`);
ans("koord-pont-egyenes", 4, R`$a=-6$ esetén párhuzamosak, $a=\frac23$ esetén merőlegesek.`);
ans("koord-kor-parabola", 3, R`a kör egyenlete $(x-1)^2+(y-5)^2=25$.`);
ans("terulet", 3, R`a közbezárt szög $30^\circ$ vagy $150^\circ$.`);
ans("terfogat", 3, R`az alapkör sugara 3 cm, a magasság $6\sqrt2\approx8{,}49$ cm, a térfogat $18\sqrt2\,\pi\approx79{,}97\ \text{cm}^3$.`);
ans("stat-abrazolas", 1, R`minimum 4, alsó kvartilis $7{,}5$, medián 15, felső kvartilis 21, maximum 42.`);
ans("stat-abrazolas", 3, R`minimum 2, alsó kvartilis $3{,}5$, medián $5{,}5$, felső kvartilis 8, maximum 12; az interkvartilis terjedelem $4{,}5$.`);
ans("stat-mutatok", 3, R`az új tanuló 5-ös jegyet hozott.`);
ans("valoszinuseg", 4, R`a kör eltalálásának valószínűsége $\frac{16\pi}{100}\approx0{,}503$.`);
ans("eloszlasok", 3, R`a legalább 6 jó válasz valószínűsége $\frac{277}{65\,536}\approx0{,}0042$; tippeléssel átlagosan 2 jó válasz várható.`);
})();

