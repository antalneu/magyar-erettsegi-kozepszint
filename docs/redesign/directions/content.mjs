// Valódi tartalom a két irány mintaoldalaihoz (2. fázis). Minden szöveg a meglévő adatokból származik,
// rövidítve és átrendezve, új tény nélkül. Források: data/lessons/ir-petofi.json, data/curriculum.json,
// data/official/official.json, ../tori-erettsegi/src/data/leckek-ujkor.json, tematika.json, feladatok-index.json,
// matek/src/parts/15-lessons-7.js, 62-lenyeg.js, 42–45-exam-*.js.
// Jelölés: **félkövér**, *dőlt (műcím)*, ==kulcsmondat==, $…$ képlet, [szöveg](#cél).

export const SUBJECTS = {
  m: { key: 'm', name: 'Magyar nyelv és irodalom', short: 'Magyar', level: 'középszint' },
  t: { key: 't', name: 'Történelem', short: 'Töri', level: 'középszint' },
  e: { key: 'e', name: 'Matematika', short: 'Matek', level: 'emelt szint' }
};

// A Ma képernyő és a kezdőoldal állapota: elképzelt, de életszerű haladás egy decemberi napon.
export const TODAY = {
  date: 'december 17., csütörtök',
  examIn: 'Az írásbeliig 137 nap',
  plan: { m: 35, t: 20, e: 15 },
  subjects: {
    m: { next: 'Folytasd', lesson: 'Petőfi Sándor', where: 'Így csináld, 2. példa', done: 12, total: 47, topicLeft: 'Az életművek témakörből 3 lecke van hátra' },
    t: { next: 'Folytasd', lesson: 'A szabadságharc 1848–1849', where: 'Tananyag, Idővonal', done: 23, total: 44, topicLeft: 'Az újkor témakörből 4 lecke van hátra' },
    e: { next: 'Kezdd itt', lesson: 'Halmazok', where: 'Az első lecke', done: 0, total: 52, topicLeft: '' }
  },
  magyarPlan: [
    { title: 'Petőfi Sándor', what: 'Így csináld és Ellenőrizd magad', min: 20 },
    { title: '2 érettségi feladat a leckéből', what: '2024. október, 2. feladat; 2026. május, 6. feladat', min: 10 },
    { title: 'Vörösmarty Mihály', what: 'Ellenőrizd magad, a múlt heti lecke', min: 5 }
  ]
};

export const PETOFI = {
  subject: 'm',
  title: 'Petőfi Sándor',
  lead: 'Petőfi tájlírája, szerelmi és forradalmi költészete, valamint elbeszélő költeményei.',
  meta: ['kb. 45 perc', 'Életművek: kötelező szerző', 'Szóbeli: 2. tétel'],
  crumbs: ['Tananyag', 'Életművek a magyar irodalomból'],
  lenyeg: [
    'Petőfi Sándor (1823–1849) a magyar romantika és népiesség legnagyobb lírikusa; pályája alig hét év alatt bontakozott ki.',
    '==Nála a népiesség demokratikus program: a nép nyelve, formái és szemlélete kerül az irodalom középpontjába.==',
    '==Fő témái: az Alföld mint a szabadság tája, a hitvesi szerelem, a költő mint a nép vezetője és a forradalom.==',
    '1849. július 31-én a fehéregyházi (segesvári) csatában tűnt el.'
  ],
  exam: '**Írásbeli I.:** szerző–cím–műfaj–év táblázat (pl. *Az apostol* – elbeszélő költemény – 1848), versek csoportosítása témakör szerint, idézetfelismerés. **Szóbeli:** életmű-tétel memoriterrel.',
  prereq: [['A romantika: európai irodalom és a magyar reformkor', '#'], ['Műnemek, műfajok, verstan', '#']],
  kor: [
    'Petőfi a **reformkor** végének és az **1848–49-es forradalom és szabadságharc** költője. A reformkori közgondolkodás célja a polgári átalakulás, a jobbágyfelszabadítás és a nemzeti függetlenség volt. Az irodalomban ekkor erősödött meg a **népiesség**: a népdalok, népmesék gyűjtése és a népköltészet formáinak irodalmi felhasználása.',
    'Európában a romantika uralkodott, a költő szerepe a nemzet és az emberiség jövőjét látó próféta lett. Petőfi a romantikus szabadságeszményt demokratikus programmal kapcsolta össze.'
  ],
  periods: [
    ['1842–1845', 'Népies korszak', 'dalok, életképek, *János vitéz*'],
    ['1845–1846', 'Válság és gondolati líra', 'a *Felhők* versei'],
    ['1846–1849', 'Forradalmi korszak', 'világszabadság, *Nemzeti dal*, *Az apostol*; 1847-től a hitvesi líra']
  ],
  career: [
    ['1823', 'január 1-jén születik Kiskőrösön (Petrovics Sándor néven)'],
    ['1844', 'gyalog Pestre megy; Vörösmarty közbenjárására megjelennek a *Versek 1842–1844*'],
    ['1846', 'megszervezi a Tízek Társaságát; megismeri Szendrey Júliát'],
    ['1847', 'barátság Arany Jánossal; szeptember 8-án házasságot köt Szendrey Júliával'],
    ['1848', 'március 15-én a pesti forradalom egyik vezetője'],
    ['1849', 'Bem József segédtisztje Erdélyben; július 31-én eltűnik']
  ],
  works: [
    ['Az Alföld', '1844', 'tájleíró költemény'],
    ['János vitéz', '1845', 'elbeszélő költemény (népies)'],
    ['A XIX. század költői', '1847', 'ars poetica, programvers'],
    ['A Tisza', '1847', 'tájleíró költemény'],
    ['Szeptember végén', '1847', 'elégikus hitvesi dal'],
    ['Minek nevezzelek?', '1848', 'hitvesi szerelmes vers'],
    ['Nemzeti dal', '1848', 'forradalmi dal, közéleti vers'],
    ['Az apostol', '1848', 'elbeszélő költemény']
  ],
  method: [
    ['Helyezd el a pályán', 'Melyik korszakban írta? (lásd fent: A szerző)'],
    ['Nevezd meg a témakört', 'táj, szerelem, ars poetica, forradalom; sok vers kettőt is összekapcsol'],
    ['Figyeld a beszélőt', 'személyes, de mindig szerep is: a nép fia, a szerelmes férj, a forradalmár próféta'],
    ['Keresd az ellentéteket', 'hegyvidék – Alföld, jelen – jövő, ifjúság – öregség, rabság – szabadság'],
    ['Fogalmazz tézist', 'egy mondatban, és támaszd alá 2–3 szöveghellyel']
  ],
  example: {
    title: 'Idősíkok a Szeptember végénben',
    task: 'Milyen idősíkok és milyen ellentétek szervezik az első versszakot? Hogyan kapcsolódik a táj a lírai én helyzetéhez?',
    poem: ['Még nyílnak a völgyben a kerti virágok,', 'Még zöldel a nyárfa az ablak előtt,', 'De látod amottan a téli világot?', 'Már hó takará el a bérci tetőt.'],
    poemSource: 'Petőfi Sándor: Szeptember végén (1847)',
    notes: [
      [0, 'Jelen: „még” – virág, nyárfa'],
      [2, 'Közelgő jövő: „már” – tél, hó'],
      [3, 'Völgy – bérc, nyár – tél: fiatalság – öregség']
    ],
    steps: [
      '**Idősíkok:** a jelen (még nyílnak a virágok, még zöld a nyárfa) és a közelgő jövő (tél, hó a bérci tetőn). A „még” – „már” szópár jelzi az átmenetet.',
      '**Ellentétek:** völgy – bérc, nyár – tél, virág – hó; ezek a fiatalság – öregség, élet – halál ellentétét vetítik előre.',
      '**Táj és lírai én:** a táj **metafora**: a természet változása az emberi elmúlás képe. A lírai én a feleségéhez fordul („látod…?”), ezért a vers egyszerre elmúlásvers és hitvesi vers.'
    ],
    trap: 'Ne „boldog szerelmes versként” elemezd. Boldog házasság idején született, de fő témája az **elmúlás és a halál utáni hűség** kérdése; a hangulata elégikus.'
  },
  check: [
    ['Hol és mikor született Petőfi?', '1823. január 1-jén, Kiskőrösön. A család 1824-ben Kiskunfélegyházára költözött.'],
    ['Melyik Petőfi-mű komikus eposz?', '*A helység kalapácsa* (1844).'],
    ['Kihez szól a *Minek nevezzelek?*', 'Szendrey Júliához, a feleségéhez.'],
    ['Mit jelent a „lángoszlop” *A XIX. század költői* című versben?', 'A költő vezető szerepét: népét a Kánaán, az igazságos társadalom felé vezeti.'],
    ['Mikor írta a *Nemzeti dal*t?', '1848. március 13-án; március 15-én szavalta el.']
  ],
  tasks: [
    ['2024. október', 'I. irodalmi feladatlap, 2. feladat', 'Szerző, mű, műfaj, keletkezési idő táblázata', 4, 'ok'],
    ['2026. május', 'I. szövegértés, 5. feladat', 'Az új nemzedék közös és eltérő vonásai', 4, ''],
    ['2026. május', 'I. irodalmi feladatlap, 6. feladat', 'Szerzők és jellemző információk párosítása', 6, '']
  ],
  related: [['Arany János', 'lecke'], ['Vörösmarty Mihály', 'lecke'], ['Ady Endre', 'lecke'], ['Petőfi Sándor tájköltészete', '2. szóbeli tétel']]
};

export const SZABADSAGHARC = {
  subject: 't',
  title: 'A szabadságharc 1848–1849',
  lead: 'Végigköveted a szabadságharc fő eseményeit: a harcot a dinasztiával és a nemzetiségekkel, a tavaszi hadjáratot, a Függetlenségi nyilatkozatot és a leverést, térképen is.',
  meta: ['kb. 40 perc', 'Az újkor', 'Követelmény: 4.4'],
  crumbs: ['Tananyag', 'Az újkor'],
  lenyeg: [
    '1848 őszétől Magyarország **fegyverrel védte meg az áprilisi törvényeket** a dinasztiával szemben.',
    'Az okok: az udvar vissza akarta venni az áprilisi engedményeket; a nemzetiségek kollektív jogokat követeltek, a magyar vezetés a politikai nemzet elvét vallotta.',
    '==A **tavaszi hadjárat** sikerei után az osztrák és az orosz túlerő 1849 augusztusában leverte a szabadságharcot, és kegyetlen megtorlás következett.=='
  ],
  exam: 'Térképes és kronológiai feladatokban, valamint esszékben: a tavaszi hadjárat helyszínei, a nemzetiségi kérdés, a leverés okai.',
  teacher: 'A tanár szerint forrásból kell felismerned és **időrendbe tenned** a szabadságharc jelentős eseményeit (Jelačić támadása, Ferenc József trónra lépése, tavaszi hadjárat, trónfosztás, orosz beavatkozás, Világos).',
  prereq: [['1848. március 15. és az áprilisi törvények', '#']],
  narrative: [
    { p: 'Az áprilisi törvények után a bécsi udvar visszaszerezni igyekezett a magyar önállóságot, a nemzetiségek pedig a politikai nemzet elvével szemben saját nemzeti jogokat követeltek. 1848 nyarán szerb felkelés tört ki a Délvidéken, szeptember 11-én **Jelačić horvát bán** átlépte a határt. A kormány megkezdte a **honvédség** szervezését; Batthyány lemondása után a hatalmat az **Országos Honvédelmi Bizottmány** vette át **Kossuth** vezetésével. ==Szeptember 29-én Pákozdnál a honvédsereg megállította Jelačićot: a harc nyílt háborúvá vált a dinasztiával.==',
      notes: [['Josip Jelačić', 'horvát bán, az udvar oldalán támadott'], ['honvédség', 'az új magyar nemzeti hadsereg'], ['Országos Honvédelmi Bizottmány', '1848 őszétől a kormány helyett irányító testület'], ['Kossuth Lajos', 'az OHB elnöke, majd kormányzó-elnök']] },
    { p: 'A téli visszavonulás után (Windisch-Grätz bevonult Pestre, a kormány Debrecenbe költözött) a **tavaszi hadjárat** **Görgei Artúr** vezetésével sorozatos győzelmeket hozott (Isaszeg, Vác, Nagysalló, Komárom felmentése), Erdélyt **Bem József** szabadította fel. Az **olmützi alkotmányra** válaszul Debrecenben kimondták a Habsburg-ház trónfosztását. Május 21-én a honvédek visszafoglalták Budát.',
      notes: [['Görgei Artúr', 'a tavaszi hadjárat fővezére'], ['Bem József', 'az erdélyi hadsereg lengyel származású vezére'], ['olmützi alkotmány', 'felülről kiadott alkotmány, Magyarországot a birodalomba olvasztotta']] },
    { p: 'Ferenc József ekkor I. Miklós orosz cár segítségét kérte: júniusban mintegy 200 ezer orosz katona tört be. ==A túlerővel szemben a szabadságharc elbukott: Görgei Világosnál letette a fegyvert, Komárom október elején adta fel.== Haynau Aradon kivégeztette a honvédsereg 13 tábornokát, Pesten pedig Batthyány Lajost.',
      notes: [['Julius Haynau', 'a megtorlás végrehajtója'], ['megtorlás', 'a résztvevők megbüntetése: kivégzések, börtön']] }
  ],
  timeline: [
    ['1848-09-11', '1848. szeptember 11.', 'Jelačić átlépi a határt'],
    ['1848-09-29', '1848. szeptember 29.', 'Pákozd', true],
    ['1848-10-30', '1848. október 30.', 'Schwechat: vereség Bécs előtt'],
    ['1848-12-02', '1848. december 2.', 'Ferenc József trónra lép'],
    ['1849-01-05', '1849. január 5.', 'Windisch-Grätz Pesten; a kormány Debrecenbe költözik'],
    ['1849-02-26', '1849. február 26–27.', 'Kápolna: vereség'],
    ['1849-03-04', '1849. március 4.', 'Olmützi alkotmány'],
    ['1849-04-06', '1849. április 6.', 'Isaszeg, a tavaszi hadjárat'],
    ['1849-04-14', '1849. április 14.', 'Függetlenségi nyilatkozat, Debrecen', true],
    ['1849-05-21', '1849. május 21.', 'Buda visszafoglalása', true],
    ['1849-07-31', '1849. július 31.', 'Segesvár: vereség az orosz seregtől'],
    ['1849-08-13', '1849. augusztus 13.', 'Világos: fegyverletétel', true],
    ['1849-10-06', '1849. október 6.', 'Az aradi vértanúk és Batthyány kivégzése', true]
  ],
  causes: [
    ['Az udvar nem fogadta el véglegesen az áprilisi törvényeket, különösen az önálló hadügyet és pénzügyet.', 'Bécs Jelačićot támogatta, aki 1848 szeptemberében megtámadta az országot: megindult a fegyveres harc.'],
    ['A magyar politikai elit nem ismerte el a nemzetiségek kollektív jogait.', 'A szerbek, románok, horvátok és részben a szlovákok fegyvert fogtak, többnyire a Habsburgok oldalán.'],
    ['Az olmützi alkotmány megszüntette Magyarország önállóságát.', 'Válaszul a debreceni országgyűlés kimondta a Habsburg-ház trónfosztását.'],
    ['A tavaszi hadjárat után a Habsburg hadsereg egyedül nem tudta leverni a magyarokat.', 'Ferenc József orosz segítséget kért; a beavatkozás eldöntötte a háborút.']
  ],
  method: {
    title: 'Térképes feladat a szabadságharcról',
    steps: [
      'Olvasd el a jelmagyarázatot: mit jelölnek a nyilak, a kardok és a számok?',
      'Tájolj a biztos pontokhoz: Duna, Tisza, Pest-Buda, Balaton, Debrecen.',
      'Rendezd időrendbe a hadmozdulatokat: őszi védekezés → téli visszavonulás → tavaszi hadjárat → orosz beavatkozás és összeomlás.',
      'Kösd a helyszínhez a jellegzetességét: Debrecen – Függetlenségi nyilatkozat, Világos – fegyverletétel, Arad – kivégzések, Komárom – utolsó vár.'
    ]
  },
  check: [
    ['Hol és mikor győzték le Jelačić seregét?', 'Pákozdnál, 1848. szeptember 29-én.'],
    ['Ki vezette a tavaszi hadjáratot?', 'Görgei Artúr.'],
    ['Mit mondott ki a Függetlenségi nyilatkozat?', 'A Habsburg-ház trónfosztását és Magyarország függetlenségét (1849. április 14., Debrecen).'],
    ['Melyik nagyhatalom segítette a Habsburgokat a leverésben?', 'Az Orosz Birodalom (I. Miklós cár).'],
    ['Mi történt 1849. október 6-án?', 'Aradon kivégezték a 13 honvédtisztet, Pesten Batthyány Lajost.']
  ],
  tasksNote: 'A 2024–2026-os feladatsorokban nem volt önálló szabadságharcos feladat. Ezek a legközelebbiek:',
  tasks: [
    ['2024. október', 'I. rész, 6. feladat', 'Az 1848-as forradalom', 4, ''],
    ['2026. október', 'I. rész, 7. feladat', 'A kiegyezés', 6, ''],
    ['2025. május', 'I. rész, 3. feladat', 'Térképes minta: Mátyás háborúi', 4, '']
  ],
  related: [['1848. március 15. és az áprilisi törvények', 'lecke'], ['A kiegyezés és a dualista állam', 'lecke'], ['A kiegyezés', 'M7 szóbeli tétel']]
};

export const VALOSZINUSEG = {
  subject: 'e',
  title: 'Valószínűség',
  lead: 'Esemény és eseménytér, klasszikus és geometriai modell, mintavételek, független események, feltételes valószínűség és várható érték.',
  meta: ['kb. 50 perc', '5. témakör: Valószínűség-számítás, statisztika', 'Követelmény: 5.2'],
  crumbs: ['Tananyag', 'Valószínűség-számítás, statisztika'],
  lenyeg: [
    '==Klasszikus esetben a valószínűség a kedvező és az összes eset számának hányadosa.==',
    '„Legalább egy” kérdésnél a komplementer eseménnyel számolsz: $1-P(\\text{egy sem})$.',
    'Független lépéseknél szorzol, egymást kizáró eseteknél összeadsz.',
    'Emelt szinten a fogalmakat definiálnod is kell, és ismerned a feltételes valószínűséget.'
  ],
  exam: 'Szinte minden emelt feladatsorban van valószínűségi részfeladat, gyakran kombinatorikával együtt: 2024. május 3. a) kockapóker, 2024. október 7. a) szekrények.',
  prereq: [['Kombinatorika', '#'], ['Halmazok', '#']],
  concepts: [
    ['Klasszikus modell', 'Véges sok, egyformán valószínű elemi esemény esetén:', 'P(A)=\\dfrac{\\text{kedvező esetek száma}}{\\text{összes eset száma}}'],
    ['Komplementer', '$A$ nem következik be:', 'P(\\overline A)=1-P(A)'],
    ['Összeg', 'Legalább az egyik bekövetkezik; kizáró eseményeknél az utolsó tag nulla:', 'P(A+B)=P(A)+P(B)-P(AB)'],
    ['Független események', '$A$ és $B$ független, ha', 'P(AB)=P(A)\\cdot P(B)'],
    ['Feltételes valószínűség', '$A$ valószínűsége $B$ feltétel mellett, ha $P(B)>0$:', 'P(A\\mid B)=\\dfrac{P(AB)}{P(B)}'],
    ['Várható érték', '$X$ az $x_1,\\dots,x_k$ értékeket $p_1,\\dots,p_k$ valószínűséggel veszi fel:', 'E(X)=x_1p_1+\\dots+x_kp_k']
  ],
  geo: {
    title: 'Geometriai valószínűség',
    text: 'Egy 2 egység oldalú négyzetben véletlenszerűen választunk egy pontot. A középponttól legfeljebb 1 egységre eső pontok az 1 sugarú körlapot adják.',
    formula: 'P=\\dfrac{\\text{kedvező terület}}{\\text{teljes terület}}=\\dfrac{\\pi}{4}\\approx0{,}785'
  },
  method: [
    'Írd le az eseményteret: mi egy elemi esemény, és egyformán valószínűek-e?',
    'Számold meg a kedvező eseteket (kombinatorika), vagy mérd meg a kedvező tartományt.',
    '„Legalább egy” → komplementer.',
    'Független lépéseknél szorozz, kizáró eseteknél adj össze.',
    'Ellenőrizd: 0 és 1 közé esik-e, és reális-e az eredmény?'
  ],
  examples: [
    { title: 'Két kocka', q: 'Két szabályos dobókockával dobunk. Mi a valószínűsége, hogy az összeg 7? És hogy legalább az egyik hatos?',
      steps: ['Eseménytér: 36 rendezett pár, egyformán valószínűek.', 'Összeg 7: $(1;6),(2;5),\\dots,(6;1)$, 6 eset: $\\frac{6}{36}=\\frac16$.', 'Egyik sem hatos: $5\\cdot5=25$ eset, így legalább egy hatos: $1-\\frac{25}{36}=\\frac{11}{36}$.'],
      trap: 'Az összegek (2-től 12-ig) nem egyformán valószínűek, ezért nem ezek az elemi események.' },
    { title: 'Visszatevés nélküli mintavétel', q: 'Egy dobozban 5 piros és 7 kék golyó van. Hármat húzunk visszatevés nélkül. Mi a valószínűsége, hogy pontosan 2 piros?',
      steps: ['Összes eset: $\\binom{12}{3}=220$.', 'Kedvező: $\\binom52\\binom71=70$.', '$P=\\frac{70}{220}=\\frac{7}{22}\\approx0{,}318$.'],
      trap: 'Visszatevés nélküli húzásnál ne a visszatevéses képletet használd.' },
    { title: 'Feltételes valószínűség', q: 'Egy családban két gyerek van, és legalább az egyik fiú. Mi a valószínűsége, hogy mindkettő fiú?',
      steps: ['Eseménytér: FF, FL, LF, LL, mind $\\frac14$.', '$B$: legalább egy fiú, $P(B)=\\frac34$; $AB=\\{FF\\}$, $P(AB)=\\frac14$.', '$P(A\\mid B)=\\dfrac{1/4}{3/4}=\\frac13$, nem $\\frac12$.'],
      trap: '$P(A\\mid B)$ és $P(B\\mid A)$ nem ugyanaz.' }
  ],
  check: [
    ['Mikor használható a klasszikus modell?', 'Ha véges sok, egyformán valószínű elemi esemény van.'],
    ['Hogyan számolod a „legalább egy” esemény valószínűségét?', 'A komplementerrel: $1-P(\\text{egy sem})$.'],
    ['Lehet-e független két pozitív valószínűségű, egymást kizáró esemény?', 'Nem: náluk $P(AB)=0$, de $P(A)\\cdot P(B)>0$.'],
    ['Kockával négyszer dobunk. Mi a valószínűsége, hogy legalább egyszer hatos?', '$1-\\left(\\frac56\\right)^4=\\frac{671}{1296}\\approx0{,}518$.']
  ],
  tasks: [
    ['2024. május', 'I. rész, 3. a)', 'Kockapóker: az első dobás „Sor”', 5, 'ok'],
    ['2024. május', 'I. rész, 3. c)', 'Cinkelt kocka: a hatos valószínűsége', 4, ''],
    ['2024. október', 'II. rész, 7. a)', 'Üresen maradó szekrények', 6, 'fail'],
    ['2025. október', 'I. rész, 2. b)', 'Nyerő játékhajók', 3, '']
  ],
  related: [['Kombinatorika', 'lecke'], ['Nevezetes eloszlások', 'lecke'], ['Halmazok', 'lecke']]
};
