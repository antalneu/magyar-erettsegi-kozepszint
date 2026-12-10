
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
  method: R`<p><strong>Sodrófa-diagram készítése:</strong></p><ol>
<li>Rendezd növekvő sorrendbe az adatokat.</li>
<li>Határozd meg: minimum, maximum, medián.</li>
<li>Alsó kvartilis: az alsó félhez tartozó adatok mediánja; felső kvartilis: a felső félé. (Páratlan elemszámnál a mediánt egyik félhez sem soroljuk – a tankönyvek ebben eltérhetnek, mindig a tanult módszert alkalmazd következetesen.)</li>
<li>Rajzold fel: számegyenes fölött doboz a két kvartilis között, benne a medián vonala, „bajuszok” a minimumig és maximumig.</li>
<li>Összehasonlításnál: medián (közép), doboz szélessége (a középső 50% szóródása), terjedelem.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Kördiagram",
      q: R`Egy 40 fős osztályban 14-en busszal, 10-en villamossal, 12-en gyalog, 4-en biciklivel járnak iskolába. Mekkora középponti szögek tartoznak a kategóriákhoz?`,
      steps: [R`Egy tanuló $\frac{360^\circ}{40}=9^\circ$.`, R`Busz $126^\circ$, villamos $90^\circ$, gyalog $108^\circ$, bicikli $36^\circ$.`, R`Ellenőrzés: $126+90+108+36=360$ ✓.`],
      ans: R`$126^\circ$, $90^\circ$, $108^\circ$, $36^\circ$.` },
    { lvl: "alap", title: "Manipuláció felismerése",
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
  summary: R`<ul><li>Relatív gyakoriság = gyakoriság / adatok száma.</li><li>Kördiagram: arányok; oszlop: összehasonlítás; vonal: időbeli változás; sodrófa: eloszlás.</li><li>Sodrófa: min, $Q_1$, medián, $Q_3$, max.</li><li>Manipuláció: tengely, arányok, torzítás.</li></ul>`,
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
    ["Középérték választása (emelt)", R`Kiugró értékek (pl. fizetések) esetén a medián jobban jellemzi a „tipikus” adatot, mint az átlag. Kategóriaadatoknál (pl. kedvenc szín) csak a módusz értelmes.`]
  ],
  method: R`<p><strong>Szórás kiszámítása táblázattal:</strong></p><ol>
<li>Számold ki az átlagot.</li>
<li>Minden adatnál írd fel az eltérést az átlagtól ($x_i-\bar x$), és ennek négyzetét.</li>
<li>Add össze a négyzeteket, oszd el $n$-nel (ez a variancia).</li>
<li>Vonj gyököt.</li>
<li>Számológéppel ellenőrizd (statisztikai mód, a $\sigma_n$ vagy $\sigma x$ érték kell, nem az $s_{n-1}$!).</li></ol>`,
  examples: [
    { lvl: "alap", title: "Mutatók egy adatsoron",
      q: R`Adatok: 3, 5, 7, 7, 8, 9, 10, 12, 13, 16. Számítsd ki a mutatókat!`,
      steps: [R`Átlag: $\frac{90}{10}=9$. Medián: $\frac{8+9}2=8{,}5$. Módusz: 7. Terjedelem: $16-3=13$.`, R`Kvartilisek (alsó és felső fél mediánja): $Q_1=7$, $Q_3=12$.`, R`Eltérések: $-6,-4,-2,-2,-1,0,1,3,4,7$; négyzetek összege: $36+16+4+4+1+0+1+9+16+49=136$.`, R`$\sigma=\sqrt{13{,}6}\approx3{,}69$.`],
      ans: R`$\bar x=9$, medián $8{,}5$, módusz 7, terjedelem 13, $\sigma\approx3{,}69$.` },
    { lvl: "alap", title: "Egyesített átlag",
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
  summary: R`<ul><li>Átlag, medián, módusz: középértékek; terjedelem, szórás, átlagos abszolút eltérés: szóródási mutatók.</li><li>Kiugró értékeknél a medián megbízhatóbb.</li><li>Egyesített átlag = összes összeg / összes elemszám.</li><li>Szórás: eltérések négyzetes közepe.</li></ul>`,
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
  method: R`<p><strong>Valószínűségi feladat menete:</strong></p><ol>
<li>Írd le az eseményteret: mi egy elemi esemény? (Pl. két dobás rendezett pár → 36 eset.) Ellenőrizd, egyformán valószínűek-e.</li>
<li>Számold meg a kedvező eseteket (kombinatorika!), vagy mérd meg a kedvező tartományt.</li>
<li>„Legalább egy” → komplementer: $1-P(\text{egy sem})$.</li>
<li>Független lépéseknél szorozz; kizáró eseteknél adj össze.</li>
<li>Józan ész: $0$ és $1$ közé esik-e az eredmény, és reális-e?</li></ol>`,
  examples: [
    { lvl: "alap", title: "Két kocka",
      q: R`Két szabályos dobókockával dobunk. Mi a valószínűsége, hogy a dobott számok összege 7? És hogy legalább az egyik hatos?`,
      steps: [R`Eseménytér: 36 rendezett pár, egyformán valószínűek.`, R`Összeg 7: $(1;6),(2;5),\dots,(6;1)$ – 6 eset: $\frac6{36}=\frac16$.`, R`Egyik sem hatos: $5\cdot5=25$ eset. Legalább egy hatos: $1-\frac{25}{36}=\frac{11}{36}$.`],
      ans: R`$\frac16$ és $\frac{11}{36}$.` },
    { lvl: "alap", title: "Visszatevés nélküli mintavétel",
      q: R`Egy dobozban 5 piros és 7 kék golyó van. Hármat húzunk visszatevés nélkül. Mi a valószínűsége, hogy pontosan 2 piros?`,
      steps: [R`Összes eset: $\binom{12}3=220$.`, R`Kedvező: 2 piros a 5-ből és 1 kék a 7-ből: $\binom52\binom71=70$.`, R`$P=\frac{70}{220}=\frac7{22}\approx0{,}318$.`],
      ans: R`$\frac7{22}\approx0{,}318$` },
    { lvl: "alap", title: "Geometriai valószínűség",
      q: R`Egy 2 egység oldalú négyzetben véletlenszerűen kiválasztunk egy pontot. Mi a valószínűsége, hogy a középponttól legfeljebb 1 egységre van?`,
      steps: [R`Kedvező tartomány: az 1 sugarú, középpont körüli kör(lap), amely belefér a négyzetbe. Területe $\pi$.`, R`Teljes terület: 4.`],
      ans: R`$\frac\pi4\approx0{,}785$` },
    { lvl: "emelt", title: "Feltételes valószínűség",
      q: R`Egy családban két gyerek van, és tudjuk, hogy legalább az egyik fiú. Mi a valószínűsége, hogy mindkettő fiú? (A fiú és lány születését tekintsük egyformán valószínűnek és függetlennek.)`,
      steps: [R`Eseménytér: FF, FL, LF, LL – mind $\frac14$.`, R`$B$: legalább egy fiú: $\{FF,FL,LF\}$, $P(B)=\frac34$.`, R`$A$: mindkettő fiú; $AB=\{FF\}$, $P(AB)=\frac14$.`, R`$P(A\mid B)=\dfrac{\frac14}{\frac34}=\frac13$.`],
      ans: R`$\frac13$ (nem $\frac12$!).` },
    { lvl: "emelt", title: "Várható érték",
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
  summary: R`<ul><li>Klasszikus: kedvező/összes, egyformán valószínű elemi eseményeknél.</li><li>$P(\overline A)=1-P(A)$; „legalább egy” → komplementer.</li><li>Geometriai: mértékek aránya.</li><li>Független: $P(AB)=P(A)P(B)$; feltételes: $P(A\mid B)=\frac{P(AB)}{P(B)}$.</li><li>Várható érték: $\sum x_ip_i$.</li></ul>`,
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
  method: R`<ol><li>Visszateszünk-e (vagy független ismétlésekről van szó)? → binomiális. Nem teszünk vissza, véges sokaságból húzunk? → hipergeometriai.</li><li>Azonosítsd a paramétereket: $n$, $p$ (illetve $N$, $M$, $n$).</li><li>„Pontosan $k$” → egy tag; „legfeljebb $k$” → több tag összege; „legalább egy” → $1-P(X=0)$.</li></ol>`,
  examples: [
    { lvl: "emelt", title: "Binomiális",
      q: R`Egy kosaras 30% valószínűséggel dob hárompontost. 10 próbálkozásból mi a valószínűsége, hogy pontosan 3 sikerül? Hány sikeres dobás várható?`,
      steps: [R`Független ismétlések: $n=10$, $p=0{,}3$.`, R`$P(X=3)=\binom{10}3\cdot0{,}3^3\cdot0{,}7^7=120\cdot0{,}027\cdot0{,}0823543\approx0{,}267$.`, R`Várható érték: $np=3$.`],
      ans: R`$\approx0{,}267$; 3 sikeres dobás várható.` },
    { lvl: "emelt", title: "Hipergeometriai – ötöslottó",
      q: R`Az ötöslottón 90 számból 5-öt húznak. Mi a valószínűsége, hogy egy szelvénnyel pontosan 2 találatunk lesz?`,
      steps: [R`$N=90$, $M=5$ (a kihúzott számok), $n=5$ (a megjátszott számok), $k=2$.`, R`$P=\dfrac{\binom52\binom{85}3}{\binom{90}5}=\dfrac{10\cdot98\,770}{43\,949\,268}\approx0{,}0225$.`],
      ans: R`Kb. 2,25%.` },
    { lvl: "emelt", title: "Ugyanaz kétféle modellben",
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
  summary: R`<ul><li>Binomiális (visszatevéses, független): $\binom nkp^k(1-p)^{n-k}$, várható érték $np$.</li><li>Hipergeometriai (visszatevés nélküli): $\frac{\binom Mk\binom{N-M}{n-k}}{\binom Nn}$.</li></ul>`,
  cards: [[R`Binomiális eloszlás`, R`$P(X=k)=\binom nkp^k(1-p)^{n-k}$`], [R`Hipergeometriai eloszlás`, R`$P(X=k)=\dfrac{\binom Mk\binom{N-M}{n-k}}{\binom Nn}$`], [R`Binomiális eloszlás várható értéke`, R`$np$`]],
  selfcheck: [[R`Ha a sokaság nagyon nagy a mintához képest, mit mondhatunk a két eloszlásról?`, R`A hipergeometriai eloszlás jól közelíthető a binomiálissal.`]],
  links: [["valoszinuseg","Alapfogalmak, várható érték."],["kombinatorika","Kombinációk."],["binomialis-tetel","A binomiális valószínűségek összege $(p+(1-p))^n=1$."]]
}

);
})();

