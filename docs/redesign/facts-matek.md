# Tényőrző napló: matek (4. fázis, „Matek tartalom”)

A 31-cardinfo.js új, rövid számpéldái saját számítások (nem forrásból valók); a főszál mindet újraszámolta.

Ez a napló a `matek/src/parts/09–15-lessons-*.js`, `17–30-enrich-*.js`, `31-cardinfo.js`, `61-concept-plus.js` és `62-lenyeg.js` 4. fázisbeli változásait rögzíti leckénként (REDESIGN-PROMPT §6.2, CONTRACT §2–3).

Jelölések:
- „törölve (ismétlés): „…” → megmarad: <mező>”: ugyanez a tény vagy képlet a megnevezett mezőben él tovább.
- „összevonva”: két mező azonos tartalma egy helyre került.
- „áthelyezve: … → …”: a tartalom szó szerint vagy rövidítve átkerült.
- „extra”: a kidolgozott példa egyedi, ezért nem töröltem, hanem `extra: true` jelölést kapott (a felület a „További kidolgozott példák” összecsukott sorban mutatja).
- „javítás: régi → új, forrás: …”: igazolt hiba javítása.
- „kétes, nem nyúltam hozzá: …”.

Mezőnevek: `C<n>` = `concepts[n]`, `C<n>+m/p/j` = a `CONCEPT_PLUS` „Érthetőbben / Példa / Jó tudni” sora, `K<n>` = `cards[n]`, `N<n>` = `FORMULA_NOTES["<lecke>:<n>"]`, `S<n>` = `ENRICH.steps[n]` (az Így csináld módszere), `CH<n>` = `ENRICH.choose[n]`, `NW` = `ENRICH.notWhen`, `E<n>` = `examples[n]`, `XA<n>` = `ENRICH.exAdd[n]`, `M<n>` = `mistakes[n]`.

Közös döntések (minden leckére):
- A `method` mező tartalma a `steps` (Így csináld) rövid ismétlése volt (az audit szerint mind az 52 leckében). Ahol a `method` minden mondata megvan a `steps`-ben, a `method` üres lett; az egyedi mondatokat a `steps` megfelelő lépésébe, a bizonyításokat a tétel fogalmához (Tananyag) tettem.
- A `practice`, `selfcheck`, `cards` (és az `ENRICH.pAdd`, `FIX`) sorrendje és darabszáma nem változott; ezt minden köteg után szkript ellenőrzi (`inv.js`).
- Kidolgozott példa törlésekor a hozzá tartozó `ENRICH.exMeta` elemet is töröltem (index szerint illeszkedik); a `FIX.exLvl` indexeit nem toltam el.

# 1. köteg: halmazok, szamossag, logika, bizonyitas, kombinatorika, binomialis-tetel, grafok, arany-szazalek

## halmazok

- törölve (ismétlés): LENYEG képlete „$|A\cup B|=|A|+|B|-|A\cap B|$” → megmarad: C8 „Logikai szita”, K0
- törölve (ismétlés): summary „$A\subseteq B$: $A$ minden eleme $B$-ben is benne van; $\emptyset$ minden halmaz részhalmaza.” → megmarad: C2 „Halmazok egyenlősége, részhalmaz”, K4
- törölve (ismétlés): summary „Venn-diagramot mindig belülről kifelé tölts ki.” → megmarad: S2
- törölve (ismétlés): goal „Az érettségin a halmazok szinte mindig egy szöveges feladat „csontvázaként” jelennek meg: hányan járnak angolra is…, hány szám osztható 3-mal vagy 5-tel.” → megmarad: learn.exam
- törölve (ismétlés): plain műveletmeghatározásai („legalább az egyik halmazban benne van” stb.) → megmarad: C5 „Unió, metszet, különbség”, C4 „Komplementer”; a kötőszó-megfeleltetés (vagy, és, de nem, nem) a plainben maradt
- törölve (ismétlés): plain „ha két csoport létszámát összeadjuk, a közös részt kétszer számoltuk – ezért egyszer le kell vonni” → megmarad: C8+m
- törölve (ismétlés): C8+j „Feladatban a hármas metszetből indulj, és a Venn-diagramot belülről kifelé töltsd ki.” → megmarad: S2
- törölve (ismétlés): CH0 képlete „$|A\cup B|=|A|+|B|-|A\cap B|$” → megmarad: C8, K0; CH0 feltétele „a „18-an úsznak” az összes úszót jelenti…” → megmarad: M1 (+mistakeWhy)
- törölve (ismétlés): CH1 feltétele „a hármas metszetet a végén vissza kell adni” → megmarad: M0 (+mistakeWhy), C8+m
- törölve (ismétlés): NW „Komplementer csak megnevezett alaphalmazon belül képezhető.” → megmarad: C4, M3
- összevonva: method (5 lépés) → S0–S4; az egyetlen többlet („legvégül a körökön kívüli rész”) bekerült S2-be; a method üres
- törölve (ismétlés): check „Venn-diagramnál add össze az összes tartomány számát: ki kell jönnie az alaphalmaz elemszámának.” → megmarad: S4
- törölve (ismétlés): E2 „Ponthalmazok metszete a síkon” (sáv és félsík metszete, próbapontok) és a hozzá tartozó exMeta[2] → megmarad: practice[3] (ugyanez a feladattípus teljes megoldással), C6 „Ponthalmazok a koordináta-rendszerben” (+C6+p, C6+j a próbapontról)
- extra: E1 „Halmazműveletek intervallumokkal” (egyedi: végpontok vizsgálata); főpéldák: E0 (alap), XA0 (közép), E3 (emelt)
- átírva: N0 példája („$|A|=18$, $|B|=14$… $=27$”, az E0 kidolgozott példa számai) → a C5+p már meglévő halmazai ($A=\{1;2;3;4\}$, $B=\{3;4;5\}$, $A\cup B=\{1;2;3;4;5\}$, $A\cap B=\{3;4\}$) szitával: $4+3-2=5$; új tény nincs
- átírva: N1 példája („$70+50+30-20-15-10+5=110$”, a practice[1] megoldása) → a képlet jelentése „egy mindhárom halmazban lévő elem $3-3+1=1$-szer számolódik” (a mistakeWhy[0]-ból)

## szamossag

- törölve (ismétlés): summary „Két halmaz egyenlő számosságú, ha van köztük kölcsönösen egyértelmű megfeleltetés.” → megmarad: LENYEG, C0
- törölve (ismétlés): summary „Megszámlálhatóan végtelen = kölcsönösen egyértelműen megfeleltethető $\mathbb{N}^+$-nak, azaz sorba rendezhető.” → megmarad: C1, K0
- törölve (ismétlés): summary „$\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$ megszámlálható; $\mathbb{R}$ nem.” → megmarad: C3 „Példák”, LENYEG
- összevonva: summary „Bizonyításnál: adj sorrendet…” + C1+m „A bizonyítás mindig ugyanaz…” → summary 2. pontja; a lépések részletesen: S0–S4
- áthelyezve: goal „Ez tiszta emelt szintű anyag… pontosan kimondani a … definícióját” → summary 1. pontja; C2 „Cantor átlós eljárása” + C2+j „indirekt bizonyítás” → summary 3. pontja (rövidítve, a forrásmezők maradnak)
- törölve (ismétlés): goal „A szóbelin a 2. tétel (…) része.” → megmarad: learn.exam
- törölve (ismétlés): plain „Meglepő módon ilyen a páros számok, az egészek és a racionális számok halmaza is. A valós számok viszont nem rendezhetők így sorba.” → megmarad: C3 „Példák”, LENYEG
- törölve (ismétlés): C1 „Szemléletesen: az elemeket sorba lehet rendezni (első, második, harmadik, …) úgy, hogy egy se maradjon ki.” → megmarad: plain („sorba rendezhetők úgy, hogy minden elem pontosan egyszer kerüljön sorra”)
- törölve (ismétlés): C1+m „A bizonyítás mindig ugyanaz: adj meg egy sorrendet…” → megmarad: S1–S3, summary 2. pont
- törölve (ismétlés): C0+p „$\mathbb{N}^+$ és a pozitív páros számok: az $n\mapsto 2n$ párosításban…” → megmarad: E0 „A páros pozitív egészek” (ugyanez a párosítás bizonyítással); C0+j („valódi részhalmazával egyenlő számosságú”) maradt
- törölve (ismétlés): CH0 feltétele „azt is mondd ki, hogy a halmaz végtelen” → megmarad: S0
- törölve (ismétlés): CH1 sorrendje „$0,1,-1,2,-2,\dots$” → megmarad: K1, E1; CH1 feltétele „nagyság szerinti sorrend nem működik” → megmarad: M1
- összevonva: method (4 lépés) → S0–S3; nincs benne többlet; a method üres
- extra: XA0 „Két intervallum egyenlő számossága” (egyedi: két nem megszámlálható halmaz bijekciója); főpéldák: E0, E1, E2

## logika

- törölve (ismétlés): summary „$A\Rightarrow B$ csak akkor hamis, ha $A$ igaz és $B$ hamis.” → megmarad: LENYEG, C5, K4
- törölve (ismétlés): summary „$A\Leftrightarrow B$ igaz, ha egyforma az igazságértékük.” → megmarad: C6
- átírva szóra: summary „$A\Rightarrow B$ egyenértékű $\neg B\Rightarrow\neg A$-val, de nem a megfordításával.” → „Az implikáció a kontrapozíciójával egyenértékű, a megfordításával nem.”; a képlet megmarad: C5+j
- törölve (ismétlés): goal „Az érettségin a logika rendszerint igaz–hamis kérdésekben és állítások tagadásában jelenik meg, de minden feladat szövegének pontos értelmezéséhez kell.” → megmarad: learn.exam
- törölve (ismétlés): plain „A „ha…akkor” (implikáció) csak egyetlen esetben hamis… az ígéretet nem szegtük meg, ezért az állítás igaz.” → megmarad: C5, C5+m (ígéret-hasonlat), LENYEG
- törölve (ismétlés): C1+m „A tagadás nem az „ellenkező véglet”: „minden hattyú fehér” tagadása… „van olyan hattyú, amelyik nem fehér”.” → megmarad: plain („Minden diák szereti a matekot” tagadása), M0
- törölve (ismétlés): CH1 képletei „$\neg(A\wedge B)=\neg A\vee\neg B$, $\neg(A\vee B)=\neg A\wedge\neg B$” → megmarad: K2 (az „és” tagadása), S1; a „vagy” tagadása szóban: method → S1 „A belső „és”/„vagy” a de Morgan-szabály szerint fordul meg”, M3
- törölve (ismétlés): CH2 képlete „$\neg(A\Rightarrow B)=A\wedge\neg B$” → megmarad: K3; CH2 feltétele „a tagadás nem „ha…akkor” alakú!” → megmarad: MA0
- áthelyezve: method igazságtáblázata (és, vagy, kizáró vagy, implikáció, ekvivalencia) → új C8 „Igazságtáblázat” a concepts végén (Tananyag); a concepts indexei 0–7 nem változtak, a CARD_HOME érvényes
- összevonva: method tagadási lépései („gerinc”, „minden” → „van olyan … amelyre nem”, „és”/„vagy” de Morgan, „ha … akkor” tagadása, ellenőrzés) → S0–S4, K0–K3, MA0; a method üres
- extra: XA0 „Kontrapozíció és megfordítás” (egyedi: kontrapozíció kidolgozva); főpéldák: E0, E1, E2

## bizonyitas

- áthelyezve: goal „a 25. tétel kifejezetten a bizonyítási módszerekről szól” → summary 1. pontja
- törölve (ismétlés): summary „$A\Rightarrow B$: $A$ elégséges $B$-hez, $B$ szükséges $A$-hoz.” → megmarad: C2, K2
- törölve (ismétlés): summary „Indirekt: tagadás → ellentmondás.” → megmarad: C4, K3
- törölve (ismétlés): summary „Skatulyaelv: $n+1$ tárgy, $n$ skatulya → valahol legalább kettő.” → megmarad: C5, K1
- törölve (ismétlés): summary „Indukció: kezdőlépés + (igaz $k$-ra ⇒ igaz $k+1$-re).” → megmarad: C6, K0
- összevonva: summary új 3. pontja a CH0–CH3 és S1 módszerválasztásának egymondatos összefoglalása (új tény nélkül)
- törölve (ismétlés): goal „Az emelt szintű szóbelin minden tételben ki kell mondanod és be kell bizonyítanod egy tételt… Az írásbelin is gyakori, hogy „Igazolja, hogy…”.” → megmarad: learn.exam; a 25. tétel → summary
- törölve (ismétlés): plain módszer-meghatározásai (direkt, indirekt, skatulyaelv, teljes indukció dominósorral) → megmarad: C3, C4 (+K3), C5 (+K1), C6 (+C6+m dominóelv, K0)
- törölve (ismétlés): CH1 feltétele „a tagadást pontosan írd fel” → megmarad: C4+j
- törölve (ismétlés): CH4 feltétele „ellenpélda csak cáfolni tud” → megmarad: plain, M3
- törölve (ismétlés): NW „Skatulyaelv csak létezést mutat meg…” → rokon állítás: C5+j (melyik skatulyában van a két elem, azt az elv nem mondja meg)
- összevonva: method (teljes indukció négy része, az indirekt bizonyítás első és utolsó mondata) → S2 (kiegészítve a kezdőlépéssel és az indukciós feltevéssel), S4 (lezáró mondatok), K0, CH0 feltétele; a method üres
- extra: E3 „Szükséges vagy elégséges?” és XA0 „Indirekt bizonyítás paritással” (mindkettő egyedi; az indirekt bizonyításra a Tananyagban C4+p a $\sqrt2$ példa); főpéldák: E0 (direkt), E1 (indukció), E2 (skatulyaelv)

## kombinatorika

- törölve (ismétlés): summary képletei „Permutáció: $n!$; egyforma elemeknél $\frac{n!}{k_1!\cdots k_r!}$”, „Variáció: $\frac{n!}{(n-k)!}$; ismétléssel $n^k$”, „Kombináció: $\binom nk=\frac{n!}{k!(n-k)!}$” → megmarad: C0–C4, K0–K4
- törölve (ismétlés): summary „Először döntsd el: mindet rendezem vagy kiválasztok, számít-e a sorrend, lehet-e ismétlés.” → megmarad: LENYEG, plain, S1
- áthelyezve: goal „Emelt szinten a permutációk, variációk … és az ismétlés nélküli kombinációk képleteit ismerned, bizonyítanod és alkalmaznod kell.” → summary 1. pontja (a goalból törölve)
- összevonva: summary 2. pontja a learn.exam („a hibák többsége … modellezési”) és S0 („Írj fel egy-két konkrét esetet”) rövid összefoglalása
- törölve (ismétlés): goal „A kombinatorika az írásbeli egyik leggyakoribb témája, és a valószínűség-számítás alapja.” → megmarad: learn.exam
- törölve (ismétlés): CH0 képletei („$n!$”, „$\frac{n!}{k_1!\cdots k_r!}$”) és CH1 képlete („$\frac{n!}{(n-k)!}=n(n-1)\cdots(n-k+1)$”) → megmarad: C0, C1, C2, K0–K2; a sorokban a módszer neve maradt
- törölve (ismétlés): C4+j „Döntő kérdés: ha a kiválasztottak egyenrangúak (csapat, bizottság, lottószámok), kombináció; ha szerepük vagy sorrendjük van…, variáció.” → megmarad: NW (első), K5, CH1–CH2
- törölve (ismétlés): C5+p „Hány 4 jegyű PIN-kódban van legalább egy 7-es? … $10\,000-6561=3439$.” → megmarad: E1 „Komplementer-módszer” (ugyanez a feladattípus: négyjegyű számok legalább egy 7-essel, $9000-5832=3168$)
- összevonva: method (döntési fa: permutáció / variáció / kombináció / ismétléses variáció, szorzás és összeadás, komplementer) → S1–S3 és CH0–CH4; a method üres
- extra: E1 „Komplementer-módszer” és E3 „A kombinációs képlet bizonyítása” (egyediek; a bizonyítás gondolatmenete a Tananyagban is ott van: C4+m); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## binomialis-tetel

- törölve (ismétlés): summary „$(a+b)^n=\sum_{k=0}^n\binom nka^{n-k}b^k$.” → megmarad: C0, K0
- törölve (ismétlés): summary „A $(k+1)$-edik tag $\binom nka^{n-k}b^k$.” → megmarad: C1
- törölve (ismétlés): summary „Pascal-háromszög: szimmetrikus, belső szám = fölötte lévő kettő összege, $n$-edik sor összege $2^n$.” → megmarad: C2, C3, K1–K3
- összevonva: summary új pontjai a C0+j, C1, CH1 és C2+m szóbeli összefoglalása (képlet nélkül)
- törölve (ismétlés): goal „Tipikus feladat: egy kifejtés adott tagjának vagy együtthatójának meghatározása… A szóbelin a 23. tétel része.” → megmarad: learn.exam
- törölve (ismétlés): C0+m „Ha $(a+b)^n$-t $n$ tényezős szorzatként bontod ki… ez $\binom nk$.” → megmarad: plain (ugyanez a gondolat az $(a+b)^3$ példájával)
- törölve (ismétlés): CH1 képlete „$\binom nka^{n-k}b^k$” → megmarad: C1; CH2 feltétele „$\sum\binom nk=2^n$” → megmarad: C3, K2
- összevonva: method (adott tag meghatározása négy lépésben) → S1–S4; a method üres
- extra: XA0 „Közelítés a binomiális tétellel” (egyedi, CH3); főpéldák: E0 (alap), E1 (közép), E2 (emelt) a FIX.exLvl szerint

## grafok

- törölve (ismétlés): summary „Fokszámösszeg $=2\cdot$ élszám; a páratlan fokú pontok száma páros.” → megmarad: LENYEG, C8, K0
- törölve (ismétlés): summary „$K_n$ élszáma $\frac{n(n-1)}2$.” → megmarad: C4, K1
- törölve (ismétlés): summary „Fa: összefüggő, körmentes; $n$ pont, $n-1$ él.” → megmarad: C5, K2, K3
- törölve (ismétlés): summary „Komplementer: a teljes gráf hiányzó élei.” → megmarad: C6
- összevonva: summary „Egyszerű gráfban mindig van két azonos fokszámú pont (skatulyaelv).” → summary 2. pontja (a goal emelt szintű listájával együtt); a tétel: C8+j, E2
- törölve (ismétlés): plain „A legfontosabb összefüggés: minden él két pontot köt össze… a fokszámok összege mindig az élek számának kétszerese – tehát páros szám.” → megmarad: C8, C8+m, LENYEG
- törölve (ismétlés): CH0 „$\binom n2=\frac{n(n-1)}2$” → megmarad: C4, K1; CH2 „$e=\frac{\sum\deg}{2}$” → megmarad: C8, K0; CH4 „$\binom n2-e$” → megmarad: C6+m; CH5 feltétele „a 0 és $n-1$ nem lehet egyszerre” → megmarad: C8+j, E2
- törölve (ismétlés): S3 képletlistája („$e=\frac{\sum\deg}2$; teljes gráfnál $\binom n2$; fánál $n-1$; komplementernél $\binom n2-e$”) → megmarad: C8/K0, C4/K1, C5/K2, C6+m; S3 szóban hivatkozik rájuk
- összevonva: method (pont és él, egyszerű-e a gráf, paritás, élszám, létezés/nemlétezés) → S0–S4; a többlet („paritás, skatulyaelv, fokszám-korlát”) bekerült S4-be; a method üres
- törölve (ismétlés): C4+p „Egy 10 fős társaságban mindenki mindenkivel kezet fog: $\binom{10}2=45$ kézfogás.” → megmarad: E0 „Kézfogások” (ugyanez 8 fővel, 28)
- törölve (ismétlés): E1 „Létezik-e ilyen gráf?” (fokszámösszeg paritása) és exMeta[1] → megmarad: C8+j (ugyanez az érvelés a $3;3;2;1$ sorozattal), S2, selfcheck[0]
- törölve (ismétlés): E3 „Fa élszáma” (12 település, 11 út) és exMeta[3] → megmarad: C5+m („Bármely két pontja között pontosan egy út vezet”), CH3, K2 és N2 („12 pontú fának 11 éle van”)
- főpéldák: E0 (alap), XA0 (közép), E2 (emelt, a kötelező bizonyítás); extra nincs

## arany-szazalek

- törölve (ismétlés): LENYEG képlete „$p\%$-os növelés után az érték az eredeti $\left(1+\frac{p}{100}\right)$-szorosa” → megmarad: C4, K2; a LENYEG szóban mondja („szorzóval”)
- törölve (ismétlés): summary „Százalékos változás = szorzás $\left(1\pm \frac{p}{100}\right)$-zal; több lépésnél szorozz.” → megmarad: C4, K2, LENYEG
- törölve (ismétlés): summary „Egyenes arányosság: $\frac yx$ állandó, grafikon origón átmenő egyenes.” és „Fordított arányosság: $xy$ állandó, grafikon hiperbola.” → megmarad: C1, C2, K0, K1
- áthelyezve: plain „A gyakori hiba az, hogy a százalékokat összeadjuk – pedig minden változás a pillanatnyi értékre vonatkozik…” → summary 1. pontja; C5 „Százalékpont” → summary 3. pontja (röviden)
- törölve (ismétlés): plain arányosság-magyarázata („kétszeresére nőve a másik is kétszeresére nő… felére csökken”, ár és mennyiség, munkások és idő) → megmarad: C1+m, C2+m
- törölve (ismétlés): CH0 képletei „$1+\frac p{100}$”, „$1-\frac p{100}$” → megmarad: C4, K2; CH0–CH2 feltételei („mindig a pillanatnyi értékre vonatkozik”, „a százalékok nem adhatók össze”, „nem a százalék levonása”) → megmarad: M0, M1 (+mistakeWhy), summary
- törölve (ismétlés): C4+p „$20\%$-os emelés, majd $20\%$-os csökkentés: $1{,}2\cdot0{,}8=0{,}96$… nem kapod vissza az eredeti árat!” → megmarad: E0 „Áremelés, majd árcsökkentés” (ugyanez a feladat)
- összevonva: method (alap, szorzók, szorzás, visszaosztás) → S0–S4; az arányossági döntés („kétszeresére nő vagy felére csökken?”) → megmarad: M3 mistakeWhy; a method üres
- átírva: N1 példája („6 munkás 12 nap: $k=72$, 8 munkás … 9 nap”, az E2 kidolgozott példa számai) → a képlet jelentése („A $k$ itt az összes munka, például munkásnapban mérve.”, a C2+m alapján)
- extra: E1 „Visszaszámolás” (áfa; a Tananyagban C4+j hasonló visszaosztás); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

# 2. köteg: oszthatosag, szamrendszerek, szamhalmazok, hatvany-gyok, logaritmus, algebrai-kifejezesek, egyenlet-alapok, linearis (+ kombinatorika kártyapélda)

## kombinatorika

- törölve (ismétlés): kártyapélda kombinatorika:3 „4 jegyű PIN-kód: $10^4=10\,000$.” → megmarad: a „Melyik képletet használd?” táblázat (60-mtables.js) azonos cellája; helyette rövid egyedi szám: „Két kockával dobva a dobáspárok száma: $6^2=36$.”

## oszthatosag

- törölve (ismétlés): summary „Számelmélet alaptétele: egyértelmű prímtényezős felbontás.” → megmarad: LENYEG, C2, K0
- törölve (ismétlés): summary „lnko: közös prímek, kisebb kitevő; lkkt: minden prím, nagyobb kitevő.” → megmarad: C3, S1, M1
- törölve (ismétlés): summary „Osztók száma: $(\alpha_1+1)\cdots(\alpha_r+1)$.” → megmarad: C6, K1
- összevonva: summary új 1. pontja CH0–CH1 szöveges jeleinek összefoglalása; a 2. és 3. pont megmaradt (átfogalmazva)
- törölve (ismétlés): plain felsorolása (lnko: közös kockák kisebb kitevővel; lkkt: minden kocka nagyobb kitevővel; osztó: kitevő 0-tól a teljesig) → megmarad: C3+m, C6
- törölve (ismétlés): CH2 képlete „$(\alpha_1+1)\cdots(\alpha_r+1)$” → megmarad: C6, K1 (a sorban „osztószám-képlet”)
- törölve (ismétlés): CH3 feltétele „$4\cdot6$ nem jó a 24-hez, mert nem relatív prímek” és NW „„Osztható $a$-val és $b$-vel ⇒ osztható $ab$-vel” csak relatív prím $a$, $b$ esetén igaz.” → megmarad: M2, C4, C4+j
- törölve (ismétlés): check „Lnko és lkkt után ellenőrizd: $(a;b)\cdot[a;b]=a\cdot b$.” → megmarad: S4, C3, K2
- áthelyezve: method „Szomszédos számok szorzata: két szomszédos között mindig van páros; háromból egyik osztható 3-mal.” → S3
- összevonva: method többi része (relatív prím tényezőkre bontás, külön oszthatóság, maradékos esetszétválasztás) → S2, S3; a method üres
- extra: E2 „Összetett oszthatóság” (egyedi); főpéldák: E0 (alap), XA0 (közép), E1 (emelt)
- törölve (ismétlés): kártyapélda oszthatosag:1 „$360=2^3\cdot3^2\cdot5$: $(3+1)(2+1)(1+1)=24$ osztó.” → megmarad: E1; helyette a C2+p $84=2^2\cdot3\cdot7$ felbontásából: 12 osztó
- törölve (ismétlés): kártyapélda oszthatosag:2 „$(12;18)=6$, $[12;18]=36$…” → megmarad: E0 ($[12;18]=36$); helyette a C3+p számai ($72$, $60$)
- kétes: a „végtelen sok prím” bizonyítása (2.2-E2, 3. tétel) csak a Bizonyítási módszerek practice[3] megoldásában szerepel; a lecke linkel rá – a főszál döntse el, kell-e Tananyag-fogalom

## szamrendszerek

- törölve (ismétlés): summary „$n$ alapban a jegyek $0\dots n-1$, a helyiértékek $n$ hatványai.” → megmarad: C0, LENYEG
- törölve (ismétlés): summary „Átváltás $n$-be: maradékos osztás, a maradékok alulról felfelé.” és „Átváltás 10-esbe: jegy × helyiérték összege.” → megmarad: LENYEG, C1, C2, S1–S2
- áthelyezve: goal „Emelt szinten $n$ alapú számrendszerben összeadni és kivonni is tudnod kell.” → summary 1. pontja (a goalból törölve); CH3 és CH4 tartalma a 2–3. pontban összefoglalva
- törölve (ismétlés): E1 „2-esből 10-esbe” ($101101_2=45$) és exMeta[1] → megmarad: C2+p (ugyanez a számpár: $45=101101_2$), C1 (+Horner C1+j), E0 ellenőrzése (10-esbe váltás)
- extra: E3 „Kivonás 6-os számrendszerben” (egyedi); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)
- törölve (ismétlés): CH1 feltétele „a maradékokat alulról felfelé” → megmarad: S2, M0, C2+m
- törölve (ismétlés): method (maradékos osztás, ismétlés, alulról felfelé olvasás, visszaváltás) → megmarad: S1, S2, S4, C2; a method üres
- törölve (ismétlés): kártyapélda szamrendszerek:0 „$5623_7=5\cdot343+6\cdot49+2\cdot7+3=2026$.” → megmarad: E0 ellenőrzése; helyette C0/C1+j száma: $2304_5=329$

## szamhalmazok

- törölve (ismétlés): summary „$\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}$, $\mathbb{R}=\mathbb{Q}\cup\mathbb{Q}^*$.” → megmarad: C0, LENYEG
- törölve (ismétlés): summary „Racionális ⇔ véges vagy végtelen szakaszos tizedestört.” → megmarad: C1, C2, LENYEG
- törölve (ismétlés): summary „$\sqrt n$ ($n\in\mathbb{N}$) racionális ⇔ $n$ négyzetszám.” → megmarad: C3, CH1
- törölve (ismétlés): summary „$|a|$ a 0-tól mért távolság; $|a-b|$ két szám távolsága.” → megmarad: C6, K1
- törölve (ismétlés): summary „$\mathbb{Q}$ zárt a négy alapműveletre, $\mathbb{Q}^*$ egyikre sem.” → megmarad: C4, MTABLES
- áthelyezve: goal emelt mondata ($\sqrt2$ irracionalitásának bizonyítása, szakaszos tizedestört) → summary 1. pontja; a $\sqrt n$ és a zártság a goalban maradt; summary 2–4. pontja S0, S2/CH3, CH4 összefoglalása
- törölve (töltelék): goal „Ez a lecke a számfogalom alapjait rendszerezi.”
- törölve (ismétlés): plain „Egy szám pontosan akkor racionális, ha tizedestört alakja véges vagy ismétlődő (szakaszos). Az irracionálisak végtelen, nem ismétlődő tizedestörtek.” → megmarad: C1, C2, LENYEG
- törölve (ismétlés): plain „Az abszolútérték egy szám távolsága a 0-tól; $|a-b|$ pedig két szám távolsága… sok egyenlőtlenséget azonnal megold.” → megmarad: C6, S2, CH3
- törölve (ismétlés): C0+m „Minden bővítés egy műveletet tesz korlátlanul elvégezhetővé…” → megmarad: plain (ugyanez: kivonás → egészek, osztás → racionálisak, gyökvonás → irracionálisak)
- törölve (ismétlés): C2+j „Racionális és irracionális szám összege mindig irracionális: ha $r+i=s$ racionális lenne, akkor $i=s-r$ is az lenne.” → megmarad: XA0 (ugyanez a bizonyítás)
- törölve (ismétlés): method (szakaszos tizedestört átírása: két szorzás 10 hatványaival, kivonás, egyszerűsítés) → megmarad: S1, CH0, E0, C1+p; a method üres
- törölve (ismétlés): kártyapélda szamhalmazok:2 „$5{,}97\cdot10^{24}$ kg (a Föld tömege)” → megmarad: E3; a $0{,}0042$ példa maradt
- extra: E0 „Szakaszos tizedestört” és E3 „Normálalak és kerekítés” (egyediek); főpéldák: E2 (alap), XA0 (közép), E1 (emelt, $\sqrt2$)

## hatvany-gyok

- törölve (ismétlés): LENYEG „(például $a^n\cdot a^m=a^{n+m}$)” → megmarad: C2, K1
- törölve (ismétlés): summary „Permanencia elv: $a^0=1$, $a^{-n}=\frac1{a^n}$, $a^{p/q}=\sqrt[q]{a^p}$…” → megmarad: C1, K0, plain
- törölve (ismétlés): summary „Az azonosságok szorzatra, hányadosra, hatványra szólnak, összegre nem.” → megmarad: M0, M1
- törölve (ismétlés): summary „$\sqrt{a^2}=|a|$.” → megmarad: C4, K2, M2
- összevonva: summary 2. pontja a goal (bizonyítás pozitív egész / egész kitevőre), C2+m és E1 összefoglalása; 3. pontja S0+S3
- törölve (ismétlés): plain „Gyökös kifejezéseket általában úgy a legkönnyebb egyszerűsíteni, ha törtkitevős hatvánnyá írjuk őket.” → megmarad: summary 3. pontja, S0, C5+m
- törölve (ismétlés): C1+m „Miért $a^0=1$? … $a^{\frac1q}=\sqrt[q]a$.” → megmarad: plain 2. bekezdése (ugyanez a három levezetés $a=2$-vel)
- törölve (ismétlés): method első négy pontja (törtkitevőre írás, prímhatványok, azonosságok, visszaírás) → megmarad: S0–S3
- áthelyezve: method bizonyítása („$n$ darab $a$ szorozva $m$ darab $a$-val – a szorzás asszociativitása miatt ez $n+m$ darab $a$ szorzata”) → C2+m (összevonva a meglévő $a^2\cdot a^3$ levezetéssel); a method üres
- törölve (ismétlés): NW „Az azonosságok összegre nem érvényesek: $(a+b)^n\ne a^n+b^n$, $\sqrt{a+b}\ne\sqrt a+\sqrt b$.” → megmarad: M0, M1
- törölve (ismétlés): NW „Törtkitevőt negatív alapra nem értelmezünk.” → megmarad: M4, C1+j
- törölve (ismétlés): C2+j „Összegre nincs ilyen azonosság: $(a+b)^2\ne a^2+b^2$ és $2^3+2^4\ne2^7$.” → megmarad: M0
- törölve (ismétlés): C4+j „Összegre nem igaz: $\sqrt{9+16}=5\ne3+4$.” → megmarad: M1 (ugyanez a számpélda)
- törölve (ismétlés): kártyapélda hatvany-gyok:0 „$8^{\frac23}=\sqrt[3]{8^2}=4$” → megmarad: E0
- extra: E2 „Négyzetgyök azonosságának bizonyítása” és E3 „Gyökös kifejezés egyszerűsítése” (egyediek); főpéldák: E0 (alap), XA0 (közép), E1 (emelt)

## logaritmus

- törölve (ismétlés): summary „$\log_ab=c\iff a^c=b$ ($a>0$, $a\ne1$, $b>0$).” → megmarad: C0, K0, LENYEG
- törölve (ismétlés): summary „Szorzat → összeg, hányados → különbség, hatvány → szorzó.” → megmarad: C2, K1–K3, plain
- törölve (ismétlés): summary „Áttérés: $\log_ab=\frac{\lg b}{\lg a}$.” → megmarad: C3, K4
- összevonva: summary 1. pontja a régi 4. pont („A bizonyítások a hatványozás azonosságaira … épülnek”) és a goal emelt bizonyítási követelménye; 2. pont CH2–CH3, 3. pont S0+S4
- törölve (ismétlés): goal „A szóbelin a 6. tétel.” → megmarad: learn.exam
- törölve (ismétlés): plain „A számológépen általában csak $\lg$ és $\ln$ van. Más alapú logaritmust áttéréssel számolunk: $\log_2 12=\frac{\lg12}{\lg2}$.” → megmarad: C1+j, C3, E1
- törölve (ismétlés): C0+m „A logaritmus egy kérdésre felel: „hányadik hatványra kell emelni $a$-t…”” → megmarad: plain 1. bekezdése
- törölve (ismétlés): C2+m „Mindegyik a hatványozás azonosságaiból jön, hiszen a logaritmus kitevő…” → megmarad: plain 2. bekezdése
- áthelyezve: method (az azonosságok és az áttérés bizonyítása) → C2+m (szorzat, hányados, hatvány) és C3+m (áttérés), szövegük változatlan; a method üres
- törölve (ismétlés): CH0 feltételének példái „$\frac19=3^{-2}$, $2=4^{\frac12}$” → megmarad: C0+p
- törölve (ismétlés): CH1 képlete „$\log_ab=\frac{\lg b}{\lg a}$” → megmarad: C3, K4
- törölve (ismétlés): NW „Az azonosságok összegre nem érvényesek: $\log(x+y)$ nem bontható.” → megmarad: M0, C2+j
- törölve (ismétlés): NW „Negatív szám vagy 0 logaritmusa nem értelmezett.” → megmarad: M3, C0+j, S0
- törölve (ismétlés): check „Hatványozással ellenőrizz: ha $\log_ab=c$, akkor $a^c$-nek $b$-t kell adnia.” → megmarad: S4
- törölve (ismétlés): kártyapélda logaritmus:0 „$\log_2 32=5$, mert $2^5=32$.” → megmarad: E0; helyette rövid egyedi szám ($\lg1000=3$)
- törölve (ismétlés): kártyapélda logaritmus:1 „$\log_6 9+\log_6 4=\log_6 36=2$.” → megmarad: E2; helyette XA0 tényéből ($\lg5=\lg10-\lg2$)
- törölve (ismétlés): kártyapélda logaritmus:4 „$\log_2 12=\dfrac{\lg12}{\lg2}\approx3{,}585$.” → megmarad: E1; helyette C3+j értéke ($\log_8 2=\frac13$)
- extra: E1 „Számológéppel” (egyedi); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## algebrai-kifejezesek

- törölve (ismétlés): summary „$a^n-b^n$ mindig osztható $(a-b)$-vel; páratlan $n$-re $a^n+b^n$ osztható $(a+b)$-vel.” → megmarad: C3, C4, K3
- törölve (ismétlés): summary „Törtet csak közös tényezővel egyszerűsíts, és írd ki a kikötést.” → megmarad: C5, M1, M3 (a kikötés a 3. pontban maradt)
- áthelyezve: goal emelt mondata (polinom foka, rendezett alak, $a^n-b^n$, $a^{2n+1}+b^{2n+1}$) → summary 1. pontja (a goalból törölve)
- törölve (ismétlés): goal „Az algebrai átalakítások minden egyenletnél, függvényvizsgálatnál előkerülnek.” → megmarad: learn.exam
- törölve (ismétlés): plain „Összegből egyszerűsíteni soha nem szabad!” és NW „Összegből nem lehet egyszerűsíteni: $\frac{x+3}{x+5}$ nem egyszerűsíthető.” → megmarad: M1 (ugyanez a tört), C5, C5+m
- törölve (ismétlés): CH1–CH3 képletei („$a^2-b^2=(a-b)(a+b)$”, „$a^2\pm2ab+b^2=(a\pm b)^2$”, „$a^3\pm b^3=…$”) → megmarad: C1, C2, K0–K2; a sorokban az azonosság neve maradt
- áthelyezve: method „Csoportosítás: négy tagnál párosíts: $ax+ay+bx+by=(a+b)(x+y)$.” → S2
- törölve (ismétlés): method többi pontja (kiemelés $6x^3-9x^2=3x^2(2x-3)$, nevezetes azonosság, gyöktényezős alak, visszaszorzás) → megmarad: S1, S2, S4, CH0; a method üres
- törölve (ismétlés): kártyapélda algebrai-kifejezesek:0 „$(x+3)^2=x^2+6x+9$.” → megmarad: plain; helyette C1+j példája visszafelé
- törölve (ismétlés): kártyapélda algebrai-kifejezesek:3 „$7^{10}-1$ osztható $7-1=6$-tal.” → megmarad: E2; helyette rövid egyedi szám ($5^3-2^3=117=3\cdot39$)
- extra: E1 „Műveletek algebrai törtekkel” és E3 „$a^5+b^5$” (egyediek); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## egyenlet-alapok

- törölve (ismétlés): plain felsorolása (ekvivalens lépés; négyzetre emelés / ismeretlennel szorzás → hamis gyök; ismeretlennel osztás → gyökvesztés) → megmarad: C2, C3, C4, K0–K2, summary 2–3. pontja
- törölve (ismétlés): method (ÉT, ÉK-vizsgálat, módszerválasztás $ab=0$-val, következmény-átalakítás jelölése, ellenőrzés, szöveges válasz) → megmarad: S0–S4, K3, CH5; a method üres
- törölve (ismétlés): C5+p „A fenti egyenletben $t=2^x>0$ mellett $t^2-3t-4=0$… $x=2$.” → megmarad: XA0 (ugyanez az egyenlet teljes megoldással)
- törölve (ismétlés): CH1 képlete „$ab=0\iff a=0$ vagy $b=0$” → megmarad: K3
- törölve (ismétlés): check „Az érettségin a javítókulcs pontot ad az ellenőrzésre vagy az ekvivalenciára való hivatkozásra.” → megmarad: learn.exam
- extra: E1 „Szöveges feladat egyenletrendszerrel” (egyedi; az egyenletrendszer módszere az Elsőfokú egyenletek leckéé) és E2 „ÉT-vizsgálat”; főpéldák: E0 (alap), XA0 (közép), E3 (emelt)

## linearis

- törölve (ismétlés): summary „$ax=b$: $a\ne0$ → egy megoldás; $a=0$: $b=0$ → végtelen sok, $b\ne0$ → nincs.” → megmarad: C0, K0
- összevonva: summary 2. pontja K2/CH5 rövid összefoglalása; az 1. és 3. pont megmaradt
- törölve (ismétlés): plain „Grafikusan mindkét egyenlet egy egyenes, a megoldás a metszéspontjuk. Két egyenes metszheti egymást…, lehet párhuzamos…, vagy egybeeshet…” → megmarad: C3, C3+m, K1
- törölve (ismétlés): plain „A paraméter egy rögzített, de ismeretlen szám. Ha vele osztanánk, előbb meg kell vizsgálni, nulla-e – ezért kell esetekre bontani.” → megmarad: C4, C4+j
- törölve (ismétlés): method (paraméteres egyenlet $A(p)x=B(p)$ esetei; háromismeretlenes rendszer két kiejtéssel) → megmarad: C0, C4, CH4, K2, CH5; a method üres
- törölve (ismétlés): check „Helyettesíts vissza minden eredeti egyenletbe – rendszernél mindegyikbe…” → megmarad: S4
- extra: E2 „Háromismeretlenes rendszer” (egyedi); főpéldák: E0 (alap), XA0 (közép), E1 (emelt)

# 3. köteg: masodfoku, magasabb-gyokos, exp-log-egyenletek, trig-egyenletek, egyenlotlensegek, kozepertekek

## masodfoku

- törölve (ismétlés): LENYEG „($D=b^2-4ac$)” → megmarad: C1, K1
- törölve (ismétlés): summary „$D=b^2-4ac$ dönti el a valós gyökök számát.” → megmarad: LENYEG, C1, K1
- törölve (ismétlés): summary képletei „$x_{1,2}=\frac{-b\pm\sqrt D}{2a}$”, „$ax^2+bx+c=a(x-x_1)(x-x_2)$”, „Viète: $x_1+x_2=-\frac ba$, $x_1x_2=\frac ca$” → megmarad: C2–C4, K0, K2, K3; a „levezetése teljes négyzetté alakítással” az 1. pontban maradt
- összevonva: summary 2–3. pontja CH0–CH1 és CH5 (+NW2) szóbeli összefoglalása
- törölve (ismétlés): plain 1. bekezdése (általános alak, $D=b^2-4ac$, a parabola és az $x$-tengely helyzete) → megmarad: C0, C1, C1+m
- törölve (ismétlés): plain „A Viète-formulák szerint a gyökök összege $-\frac ba$, szorzata $\frac ca$…” → megmarad: C4, K2, summary 3. pontja
- áthelyezve: method „A megoldóképlet levezetése” (öt lépés) → C2+m; a korábbi C2+m („A képlet a teljes négyzetté alakítás általános eredménye…”) ennek rövid változata volt, beleolvadt
- áthelyezve: method „Viète igazolása” (összeg és szorzat a megoldóképletből) → C4+m második mondata; a method üres
- törölve (ismétlés): S3 képlete „$x_{1,2}=\frac{-b\pm\sqrt D}{2a}$” és S4 képletei „$x_1+x_2=-\frac ba$, $x_1x_2=\frac ca$” → megmarad: C2, C4, K0, K2
- törölve (ismétlés): check „A gyököket helyettesítsd vissza, vagy ellenőrizz a Viète-formulákkal: a gyökök összege $-\frac ba$, szorzata $\frac ca$ kell legyen.” → megmarad: S4, C4
- törölve (ismétlés): C5+p „$x^2-6x+5=(x-3)^2-9+5=(x-3)^2-4$: a csúcspont $(3;-4)$, a legkisebb érték $-4$.” → megmarad: XA0 (ugyanez az átalakítás és a legkisebb érték)
- törölve (ismétlés): kártyapéldák masodfoku:0 és :3 ($2x^2-5x-3$ megoldása és gyöktényezős alakja) → megmarad: E0; helyettük a C3+p ($2$ és $-5$) és a K2 kártyapélda ($2$ és $5$) gyökei
- törölve (ismétlés): kártyapélda masodfoku:4 „$x_1+x_2=3$, $x_1x_2=\frac12$: $9-1=8$.” → megmarad: E2; helyette a K2 kártyapélda számai ($7$, $10$)
- extra: E1 „Szöveges feladat”, E3 „Törtes egyenlet”, E4 „Paraméteres másodfokú egyenlet” (egyediek); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## magasabb-gyokos

- törölve (ismétlés): plain bevezetője és felsorolása (új ismeretlen; gyök elkülönítése és négyzetre emelés; esetekre bontás) → megmarad: summary, C0–C2
- törölve (ismétlés): method (kikötések, gyök elkülönítése, ismételt négyzetre emelés, ellenőrzés; abszolútérték töréspontjai) → megmarad: S0–S4, C1, C1+j, C2+m, CH3–CH5; a method üres
- törölve (ismétlés): check „Gyökös egyenletnél ez kötelező lépés, a javítókulcs pontot ad rá.” → megmarad: learn.exam, LENYEG, plain
- törölve (ismétlés): kártyapélda magasabb-gyokos:0 „$\sqrt{x+3}=x-3$-nál $x\ge3$ kell, ezért az $x=1$ hamis gyök.” → megmarad: E1; helyette az Egyenletmegoldási módszerek C3+p egyenlete
- törölve (ismétlés): kártyapélda magasabb-gyokos:2 „$x^4-5x^2+4=0$…” → megmarad: E0; helyette rövid egyedi szám ($x^4-10x^2+9=0$)
- extra: E0 „Bikvadratikus egyenlet”, E2 „Két négyzetre emelés”, E4 „Visszavezethető egyenlet” (egyediek); főpéldák: E1 (alap, $\sqrt{x+b}=cx+d$), XA0 (közép), E3 (emelt, abszolútérték)

## exp-log-egyenletek

- törölve (ismétlés): summary képletei „$N_0q^t$; felezési idő: $N_0\left(\frac12\right)^{t/T}$” → megmarad: C3, K2, K3; a pont szóban maradt (C3+j, CH5)
- törölve (ismétlés): plain 2. bekezdése (egyenlő időközönként ugyanannyiszorosára; $N_0\cdot1{,}03^t$; felezési idő) → megmarad: C3, C3+m, K2, K3
- törölve (ismétlés): plain 3. bekezdése (logaritmusos egyenletnél kikötés, mert negatív számnak és nullának nincs logaritmusa…) → megmarad: C2, C2+j, S0
- törölve (ismétlés): method (közös alap, kiemelés, $t=a^x>0$, logaritmálás; logaritmusos egyenlet menete) → megmarad: CH0–CH4, S0–S3; a method üres
- törölve (ismétlés): CH3 képlete „$x=\frac{\lg b}{\lg a}$” → megmarad: C1, K1
- extra: E1 „Exponenciális folyamat”, E2 „Új ismeretlen” (ugyanaz az egyenlet, mint az Egyenletmegoldási módszerek XA0-jában), E4 „Exponenciális egyenletrendszer”; főpéldák: E0 (alap), XA0 (közép), E3 (emelt)
- kétes: E2 „Új ismeretlen” ($4^x-3\cdot2^x-4=0$) szó szerint ugyanaz a feladat, mint egyenlet-alapok XA0 – leckék közötti ismétlés, itt extra jelölést kapott

## trig-egyenletek

- törölve (ismétlés): summary képletei „$\sin x=a$: $\alpha+2k\pi$ és $\pi-\alpha+2k\pi$; $\cos x=a$: $\pm\alpha+2k\pi$; $\mathrm{tg}\,x=a$: $\alpha+k\pi$” → megmarad: C0–C2, K0–K2; a pont szóban maradt
- törölve (ismétlés): CH0–CH2 képletei → megmarad: C0–C2, K0–K2; a sorokban az ágak száma és a periódus maradt
- törölve (ismétlés): plain 2. bekezdése (egységkörön két pont: $\alpha$ és $\pi-\alpha$; koszinusznál $\alpha$ és $-\alpha$) → megmarad: C0+m, C1+m
- törölve (ismétlés): method (egy szögfüggvényre hozás, $|t|\le1$, kiemelés osztás helyett, periódus, intervallum) → megmarad: S0–S4, CH3, CH5, NW; a method üres
- törölve (ismétlés): kártyapélda trig-egyenletek:0 „$\sin x=\frac12$: $x=\frac\pi6+2k\pi$ vagy $x=\frac{5\pi}6+2k\pi$.” → megmarad: E0, E2; helyette C4 nevezetes értéke ($\sin\frac\pi4=\frac{\sqrt2}2$)
- törölve (ismétlés): kártyapélda trig-egyenletek:1 „$\cos x=-\frac12$: $x=\pm\frac{2\pi}3+2k\pi$.” → megmarad: E1; helyette a C3+p-ben szereplő $\cos x=\frac12$ megoldása
- extra: XA0 „Kétszeres szög az argumentumban” (egyedi); főpéldák: E0 (alap, FIX), E1 (közép, FIX), E2 (emelt)

## egyenlotlensegek

- törölve (ismétlés): summary „Negatív számmal szorzás/osztás → reláció fordul.” → megmarad: LENYEG, C0, K3, plain
- törölve (ismétlés): method (előjeltáblázat: 0-ra rendezés, zérushelyek, előjelek tartományonként, végpontok) → megmarad: C2, C2+m, S0–S4; a method üres
- törölve (ismétlés): C2+p „$\frac{x-1}{x+2}\le0$: … Megoldás: $-2<x\le1$.” → megmarad: E1 (ugyanez a tört, ugyanaz az előjeltáblázat)
- törölve (ismétlés): kártyapélda egyenlotlensegek:0 „$x^2-5x+6>0$: $x<2$ vagy $x>3$.” → megmarad: E0; helyette a C1+p zérushelyei ($-2$, $3$)
- extra: E2, E3, E4 (egyediek); főpéldák: E0 (alap), XA0 (közép), E1 (emelt)

## kozepertekek

- törölve (ismétlés): summary „$H\le G\le A\le Q$, egyenlőség csak $a=b$ esetén.” → megmarad: C1, K3
- törölve (ismétlés): summary képlete „$\frac{a+b}2\ge\sqrt{ab}$ bizonyítása: $(\sqrt a-\sqrt b)^2\ge0$” → megmarad: C1+m, K0, CH4; a pont szóban maradt
- összevonva: summary 3. pontja C2+j („Mindig mondd ki, hogy az egyenlőség valóban elérhető”) rövid összefoglalása
- törölve (ismétlés): plain 2. bekezdése („a mértani közép soha nem nagyobb a számtaninál… a legnagyobb területű téglalap adott kerület mellett a négyzet”) → megmarad: LENYEG, C1, C2, C0+p
- törölve (ismétlés): method (a számtani–mértani egyenlőtlenség bizonyítása $(\sqrt a-\sqrt b)^2\ge0$-ból; szélsőérték menete) → megmarad: C1+m (ugyanez a bizonyítás), CH4, S0–S4; a method üres
- törölve (ismétlés): C2+p „$40$ m kerítéssel bekerített téglalap: $a+b=20$ … $100\ \text{m}^2$, amikor $a=b=10$ m” → megmarad: E1 (ugyanez a feladat); E1 nem törölhető, mert a FIX.exLvl a 2. indexű példára hivatkozik
- törölve (ismétlés): check „A középértékeknél a sorrend mindig $H\le G\le A\le Q$.” → megmarad: C1, K3
- törölve (ismétlés): kártyapélda kozepertekek:1 „$60$ és $40$ km/h: … $=48$ km/h.” → megmarad: XA0; helyette rövid egyedi szám ($30$ és $60$ km/h → $40$ km/h)
- törölve (ismétlés): kártyapéldák kozepertekek:2 és :3 ($2$ és $8$ közepei) → megmarad: E0; helyettük az $1$ és $7$ közepei ($H=1{,}75$, $G=\sqrt7$, $A=4$, $Q=5$)
- extra: XA0 „Átlagsebesség – a harmonikus közép” (egyedi); főpéldák: E0 (alap, FIX), E1 (emelt), E2 (közép, FIX)

# 4. köteg: fuggveny-fogalom, alapfuggvenyek, transzformaciok, fuggveny-jellemzes, sorozatok, szamtani-mertani

## fuggveny-fogalom

- törölve (ismétlés): summary „Függvény: az ÉT minden eleméhez pontosan egy érték.” → megmarad: LENYEG, C0, K0
- törölve (ismétlés): summary képlete „$(f\circ g)(x)=f(g(x))$” → megmarad: C7, K3; a „sorrend számít” szóban maradt
- törölve (ismétlés): method „Inverzfüggvény meghatározása” (kölcsönös egyértelműség, $x$ kifejezése $y$-nal, betűcsere, $D_{f^{-1}}=R_f$, ellenőrzés) → megmarad: C6, C6+m, C6+j, CH3, S3, S4; a method üres
- törölve (ismétlés): kártyapélda fuggveny-fogalom:3 „$f(x)=x^2$, $g(x)=x+1$: $(f\circ g)(x)=(x+1)^2$.” → megmarad: E2; helyette rövid egyedi példa
- extra: E2 „Összetett függvény” (egyedi); főpéldák: E0 (alap), XA0 (közép), E1 (emelt)

## alapfuggvenyek

- törölve (ismétlés): method („Függvény jellemzésének szempontjai”: ÉT, ÉK, zérushely, monotonitás, szélsőérték, emelt tulajdonságok; jellemző pontok, aszimptoták) → megmarad: S0–S4, summary 1. pontja, LENYEG; a method üres
- törölve (ismétlés): kártyapélda alapfuggvenyek:0 „$x^2-4x+3$: $x_0=2$, csúcs $(2;-1)$.” → megmarad: E0; helyette a Másodfokú egyenletek XA0 parabolája
- extra: E2 „Összetett függvény képzése” (egyedi); főpéldák: E0 (alap), XA0 (közép), E1 (emelt)
- kétes: az MTABLES „Az alapfüggvények tulajdonságai” táblázat azonos cellái ($x^2$ és $|x|$ monotonitása; $\sin$ és $\cos$ periódusa; „szigorúan nő”) különböző függvények valódi adatai, nem szöveg-ismétlés; a 60-mtables.js nem ennek az ágnak a fájlja – nem módosítottam

## transzformaciok

- törölve (ismétlés): summary képletei „$+d$ fel, $\cdot c$ nyújtás, $|\cdot|$ felfelé tükrözés”, „$x+b$ → eltolás $-b$-vel, $ax$ → zsugorítás $\frac1{|a|}$-szorosra” → megmarad: C0–C4, plain felsorolása, K0–K2; a pontok szóban maradtak (+C5 sorrendje)
- törölve (ismétlés): plain „Miért fordítva? Mert $f(x-2)$ az $x=2$-nél veszi fel azt az értéket, amit $f$ a 0-nál…” → megmarad: C1+m
- áthelyezve: method példája ($g(x)=-2\sqrt{x+1}+3$ jellemző pontjainak útja és az új tulajdonságok) → S3 és S4; a lépések (alapfüggvény, belső, külső) → megmarad: S0–S2; a method üres
- törölve (ismétlés): CH3 képlete „periódus $\frac{2\pi}{|a|}$” → megmarad: K3
- törölve (ismétlés): kártyapélda transzformaciok:3 „$\sin(2x)$ periódusa $\dfrac{2\pi}2=\pi$.” → megmarad: E2; helyette rövid egyedi példa
- extra: E1 „Abszolútérték” (egyedi); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## fuggveny-jellemzes

- törölve (ismétlés): summary „Jellemzés: ÉT, ÉK, zérushely, monotonitás, szélsőérték; emelten paritás, periodicitás, korlátosság, konvexitás.” → megmarad: LENYEG, CH0
- törölve (ismétlés): summary képletei „Páros: $f(-x)=f(x)$; páratlan: $f(-x)=-f(x)$.” → megmarad: C2, K0, K1; helyette CH1 szóbeli tanulsága
- összevonva: summary 3. pontja S4 rövid összefoglalása
- törölve (ismétlés): method „Másodfokú szélsőérték-feladat” (változó, ÉT a szövegből, csúcs $x_0=-\frac b{2a}$, végpont, válasz) → megmarad: S0, S1, S4, CH3, CH4; a method üres
- törölve (ismétlés): kártyapéldák fuggveny-jellemzes:0 ($x^2+\cos x$) és :1 ($x^3-x$) → megmarad: E1 (b) és (a); helyettük rövid egyedi példák ($x^4$, $\frac1x$)
- extra: E1 „Paritás” (egyedi); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## sorozatok

- törölve (ismétlés): method (tört alakú sorozat: osztás a legmagasabb hatvánnyal, $\frac1n\to0$, határérték-tételek; definíciós igazolás) → megmarad: S3, S4, CH2, CH4, C4, C5; a method üres
- törölve (ismétlés): kártyapélda sorozatok:2 „$\dfrac{3n^2-n+5}{2n^2+7}\to\dfrac32$.” → megmarad: E2; helyette rövid egyedi példa
- extra: E2 „Határérték-tételek” (egyedi); főpéldák: E0 (alap), XA0 (közép), E1 (emelt)

## szamtani-mertani

- törölve (ismétlés): summary „Számtani: $a_n=a_1+(n-1)d$, $S_n=\frac{a_1+a_n}2n$.” (= a „Melyik képlet?” táblázat számtani sora) → megmarad: C1, C2, K0, K1
- törölve (ismétlés): summary „Mértani: $a_n=a_1q^{n-1}$, $S_n=a_1\frac{q^n-1}{q-1}$ ($q\ne1$).” → megmarad: C3, C5, K2, K3
- összevonva: summary 3. pontja CH4/S3 rövid összefoglalása
- törölve (ismétlés): CH0 és CH1 képletei → megmarad: C1, C2, C5, K0–K3; a sorokban a sorozat típusa maradt
- törölve (ismétlés): plain képletei „$a_n=a_1+(n-1)d$, illetve $a_n=a_1q^{n-1}$” → megmarad: C1, C3, K0, K2
- törölve (ismétlés): plain „Az összegképletek ötlete: … átlag szorozva darabszám … kivonással szinte minden tag kiesik.” → megmarad: C2+m, C2+j, C5+m
- törölve (ismétlés): method „Az összegképletek bizonyítása” (Gauss-ötlet; $qS_n-S_n$) → megmarad: C2+m, C5+m (ugyanez a két levezetés); „mindent $a_1$ és $d$ segítségével” → megmarad: summary 2. pontja, S1; a method üres
- törölve (ismétlés): kártyapéldák szamtani-mertani:0–3 ($a_{20}=79$, $S_{20}=820$, $a_6=486$, $S_6=728$) → megmarad: E0, E1; helyettük az E2 ($a_1=5$, $d=3$, $S_{10}=185$), a C6+p ($4;10;25$) sorozatainak értékei, valamint egy rövid egyedi szám ($a_1=1$, $q=3$: $S_9=9841$)
- extra: E1 „Mértani sorozat” és E3 „Számtani és mértani együtt” (egyediek); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## vegtelen-sor

- törölve (ismétlés): summary „Konvergens, ha $|q|<1$; összege $\frac{a_1}{1-q}$.” → megmarad: LENYEG, C1, K0
- törölve (ismétlés): summary „A sor összege a részletösszegek határértéke.” → megmarad: C0, K1, plain
- áthelyezve: method „Geometriai feladatnál figyelj, hogy a sor az első alakzattól vagy csak a másodiktól indul.” → summary 2. pontja; summary 1. pontja CH2–CH4 összefoglalása
- törölve (ismétlés): plain 2. bekezdése (mértani sornál $|q|<1$, $q^n\to0$, összeg $\frac{a_1}{1-q}$) → megmarad: C2, C1, LENYEG
- törölve (ismétlés): method többi része ($a_1$ és $q$ azonosítása, $|q|<1$ ellenőrzése, képlet) → megmarad: CH0, CH1, C1; a method üres
- törölve (ismétlés): CH0 és CH5 képlete „$\frac{a_1}{1-q}$” → megmarad: C1, K0
- törölve (ismétlés): C1+p „Egy labdát $2$ m magasról ejtünk le… $=14$ m.” → megmarad: E1 „Pattogó labda” (ugyanez a feladat)
- extra: E2 „Egymásba írt négyzetek” (egyedi); főpéldák: E0 (alap, FIX), XA0 (közép), E1 (emelt)

## penzugy

- törölve (ismétlés): summary képletei „Kamatos kamat: $t_0q^n$”, „Gyűjtőjáradék (év eleji befizetés): $aq\frac{q^n-1}{q-1}$”, „Törlesztőrészlet: $r=H\frac{q^n(q-1)}{q^n-1}$” → megmarad: C0–C2, K0–K2
- összevonva: summary 2–4. pontja NW, CH3–CH4 és CH1 szóbeli összefoglalása; az időtengelyes pont megmaradt
- törölve (ismétlés): method „Pénzügyi feladat menete” (időtengely, periódus és kamattényező, egy időpontra vitel, mértani összeg, logaritmálás) → megmarad: summary, NW, CH1, S0–S4; a method üres
- törölve (ismétlés): CH0, CH3, CH5 képletei → megmarad: C0–C2, K0–K2 (az év végi befizetés CH4 képlete egyedi, maradt)
- törölve (ismétlés): kártyapéldák penzugy:0–2 ($1\,216\,653$ Ft, $2\,641\,357$ Ft, $99\,643$ Ft) → megmarad: E0, E1, E2; helyettük rövid, fejben ellenőrizhető egyedi számok (10%, 2 periódus)
- extra: E1 „Gyűjtőjáradék” (egyedi); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## hatarertek

- törölve (ismétlés): summary képlete „$\lim_{x\to a}f(x)=f(a)$” → megmarad: C4, K0; a pont szóban maradt
- törölve (ismétlés): plain „Például $\frac{x^2-4}{x-2}$ az $x=2$-ben nem értelmezett…” → megmarad: E0 (ugyanez a függvény)
- törölve (ismétlés): C0+p „$f(x)=\frac{x^2-4}{x-2}$ a $2$-ben nem értelmezett… $\lim_{x\to2}f(x)=4$” → megmarad: E0
- törölve (ismétlés): method (behelyettesítés, $\frac00$ → szorzattá alakítás, végtelenben osztás, $\frac c0$ → egyoldali határértékek) → megmarad: CH0–CH4; a method üres
- törölve (ismétlés): kártyapélda hatarertek:1 „$\dfrac{3x+1}{x-2}\to3$…” → megmarad: E1; helyette rövid egyedi példa
- extra: XA0 „Határérték gyöktelenítéssel” (egyedi); főpéldák: E0 (alap, FIX), E1 (közép, FIX), E2 (emelt)

## derivalt

- törölve (ismétlés): summary képletei („$f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$”, szorzat-, hányados-, láncszabály, $(x^n)'$, $(\sin x)'$, $(\cos x)'$) → megmarad: C1–C4, K0–K4
- összevonva: summary pontjai CH5, a method „Deriválás a gyakorlatban” mondata és a method bizonyításának szóbeli összefoglalása
- áthelyezve: method „$(x^n)'=nx^{n-1}$ bizonyítása” → C4+m (szövege változatlan); a method üres
- törölve (ismétlés): CH0–CH4 képletei → megmarad: C1–C4, K0–K3; a sorokban a szabály neve maradt
- törölve (ismétlés): kártyapéldák derivalt:0–2 (E0 $a=3$; E1 (b) $x^2\sin x$; E1 (c) $\frac x{x^2+1}$) → megmarad: E0, E1; helyettük rövid egyedi példák
- extra: XA0 „Átlagsebesség és pillanatnyi sebesség” (egyedi); főpéldák: E0 (alap, FIX), E1 (közép, FIX), E2 (emelt)

## fuggvenyvizsgalat

- törölve (ismétlés): summary „Érintő: $y-f(a)=f'(a)(x-a)$.” → megmarad: C0, K0
- törölve (ismétlés): summary „$f'>0$: nő; $f'<0$: csökken; előjelváltás: szélsőérték.” és „$f''>0$: konvex; $f''<0$: konkáv.” → megmarad: LENYEG, C1–C3, K1, K2, MTABLES
- összevonva: summary 1–2. pontja NW és CH4 rövid összefoglalása; a szélsőérték-feladatos pont megmaradt
- törölve (ismétlés): method (polinom teljes vizsgálata; szélsőérték-feladat menete) → megmarad: S0–S4, CH1–CH4, summary 3. pontja; a method üres
- törölve (ismétlés): CH0 képlete → megmarad: C0, K0
- törölve (ismétlés): C2+p „$f(x)=x^3-3x$: $f'(x)=3x^2-3=0$… helyi maximum…” → megmarad: E1 (ugyanez a függvény és előjeltáblázat)
- törölve (ismétlés): kártyapélda fuggvenyvizsgalat:0 „$f(x)=x^3-3x^2+2$, $a=1$: $y=-3x+3$.” → megmarad: E0; helyette rövid egyedi példa
- extra: E2 „Doboz térfogata” (egyedi); főpéldák: E0 (alap, FIX), XA0 (közép), E1 (emelt)

## integral

- törölve (ismétlés): summary képletei „$\int_a^bf=F(b)-F(a)$” és „$\int(\text{felső}-\text{alsó})$” → megmarad: C5, K0, CH4; a pontok szóban maradtak
- törölve (ismétlés): method „Területszámítás integrállal” (rajz, metszéspontok, tengely alatti rész, felső − alsó, Newton–Leibniz) → megmarad: CH2–CH4, C2, C5; a method üres
- törölve (ismétlés): C1+p „$\int_0^{2\pi}\sin x\,dx=0$, pedig … a terület … $4$.” → megmarad: E1 „Szinuszgörbe”
- törölve (ismétlés): kártyapéldák integral:0 ($\int_0^2x^2=\frac83$) és :2 ($\int_0^\pi\sin x=2$) → megmarad: E0, E1; helyettük rövid egyedi példák
- extra: XA0 „Integrál és terület különbsége” (egyedi); főpéldák: E0 (alap, FIX), E1 (közép, FIX), E2 (emelt)

# Javítás a koordinátor kérésére: nincs „lásd …” utalás, az Így csináld szakasz önálló

## halmazok

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## szamossag

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## logika

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## bizonyitas

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## kombinatorika

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## binomialis-tetel

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## grafok

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek
- visszaállítva: S3 eredeti szövege („$e=\frac{\sum\deg}2$; teljes gráfnál $\binom n2$; fánál $n-1$; komplementernél $\binom n2-e$.”) – a „Tananyag élszámképletével” utalás kikerült

## arany-szazalek

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## oszthatosag

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## szamrendszerek

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## logaritmus

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## algebrai-kifejezesek

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## egyenlet-alapok

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## exp-log-egyenletek

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## trig-egyenletek

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## transzformaciok

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## szamtani-mertani

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## vegtelen-sor

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## penzugy

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## derivalt

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## fuggvenyvizsgalat

- visszaállítva: a „Melyik módszer?” (choose) táblázat sorai az eredeti szövegre (képletek és feltételek is), mert az Így csináld szakasz önállóan látszik; a korábbi „CH… képlete/feltétele törölve” sorok érvénytelenek

## masodfoku

- visszaállítva: S3 „$x_{1,2}=\frac{-b\pm\sqrt D}{2a}$ – a teljes számlálót osztod $2a$-val.” és S4 Viète-képletei az eredeti szövegre (önálló Így csinált lépés)

# 5. köteg: terelemek, ponthalmazok, egybevagosag, hasonlosag, haromszogek, negyszog-sokszog, kor-geometria

## terelemek

- törölve (ismétlés): summary képletei „$d\cos\alpha$”, „$T\cos\varphi$” → megmarad: C5, K2, CH5; a pont szóban maradt
- törölve (ismétlés): method (ábra, síkmetszet vagy derékszögű háromszög, vetítés, kitérő egyenesek eltolása, Pitagorasz és szögfüggvények) → megmarad: CH1–CH4, S0–S4, C3, C4; a method üres
- törölve (ismétlés): C3+p „A kocka testátlója és az alaplap: … $\mathrm{tg}\,\alpha=\frac1{\sqrt2}$…” → megmarad: E1 „Testátló és alaplap szöge” (ugyanez a számolás)
- törölve (ismétlés): kártyapélda terelemek:2 „$10\cdot\cos30^\circ=5\sqrt3\approx8{,}66$ cm.” → megmarad: E3; helyette rövid egyedi szám
- extra: E1 „Testátló és alaplap szöge” és E3 „Merőleges vetítés” (egyediek); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## ponthalmazok

- törölve (ismétlés): summary definíciói („Kör/gömb: adott ponttól adott távolság”, „Felezőmerőleges: két ponttól egyenlő távolság”, „Szögfelező: két szártól egyenlő távolság”, „Parabola: fókusztól és vezéregyenestől egyenlő távolság”) → megmarad: C0–C3, K0–K2, CH0–CH4
- összevonva: summary pontjai a method (átfogalmazás, metszet, diszkusszió), C4/XA0 és CH0–CH1 rövid összefoglalása
- törölve (ismétlés): method (feltételek átfogalmazása ponthalmazzá, berajzolás, metszet, diszkusszió) → megmarad: summary 1. pontja, CH5, S0–S4; a method üres
- extra: E1 „Ponthalmaz a koordináta-rendszerben” (egyedi); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## egybevagosag

- törölve (ismétlés): summary „Egybevágóság = távolságtartó transzformáció.” → megmarad: C1, LENYEG
- törölve (ismétlés): summary „Négy alapeset: SSS, SZS…, SSZ…, OSzO…” → megmarad: C4, K0, CH0–CH3
- törölve (ismétlés): summary „A transzformáció a sík pontjain értelmezett függvény.” → megmarad: C0
- összevonva: summary 1. és 3. pontja a method (bizonyítás egybevágósággal; koordinátás képletek) és CH4 rövid összefoglalása; az irányítás pontja megmaradt
- törölve (ismétlés): method (bizonyítás egybevágósággal három lépésben; tükrözés és forgatás képletei) → megmarad: summary 1. pontja, CH4 (ugyanezek a képletek), K3; a method üres
- törölve (ismétlés): kártyapélda egybevagosag:3 „$(3;-2)\mapsto(2;3)$.” → megmarad: E0; helyette rövid egyedi példa
- extra: E0 „Transzformációk koordinátákkal” (egyedi); főpéldák: E1 (alap), XA0 (közép), E2 (emelt)

## hasonlosag

- törölve (ismétlés): summary „Hasonlóság: szögtartó, aránytartó.” → megmarad: C2
- törölve (ismétlés): summary „Alapesetek: oldalarányok; két oldal aránya + közbezárt szög; két szög; …” → megmarad: C3, CH0–CH1
- törölve (ismétlés): summary „Terület $\lambda^2$, térfogat $\lambda^3$.” → megmarad: LENYEG, C4, K0, K1
- törölve (ismétlés): summary „Szögfelező tétel: $\frac{AD}{DB}=\frac ba$.” → megmarad: C6, K2
- összevonva: summary pontjai CH0, CH1 és a method rövid összefoglalása
- áthelyezve: method „A belső szögfelező tétel bizonyítása” (párhuzamossal) → C6+m (a CP-ben eddig csak a területes bizonyítás volt, C6+j); a method üres
- törölve (ismétlés): kártyapéldák hasonlosag:1 (kúp alakú pohár, $\frac18$) és :2 ($AC=9$, $BC=6$, $AB=10$) → megmarad: E1, E2; helyettük rövid egyedi számok
- extra: E1 „Térfogatarány” és E3 „Párhuzamos szelőszakaszok” (egyediek); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## haromszogek

- törölve (ismétlés): summary „Háromszög-egyenlőtlenség, szögösszeg $180^\circ$, külső szög tétele.” → megmarad: C1
- törölve (ismétlés): summary „Felezőmerőlegesek → körülírt kör; szögfelezők → beírt kör; súlyvonalak → súlypont ($2:1$); magasságok → magasságpont.” → megmarad: C2–C5, K3
- törölve (ismétlés): summary képletei „Pitagorasz és megfordítása; $m^2=pq$, $a^2=cp$.” → megmarad: C7, C8, K0–K2
- összevonva: summary pontjai a method címe (szóbeli bizonyítások), CH1 és az E1 területes lépésének rövid összefoglalása
- áthelyezve: method „Pitagorasz” és „Megfordítás” bizonyítása → C7+m; a „nem párhuzamosak” megjegyzés → C2+m
- törölve (ismétlés): method „Körülírt kör”, „Beírt kör”, „Magasság- és befogótétel” bizonyítása → megmarad: C2+m, C3+m, C8+m (ugyanez a gondolatmenet); a method üres; a két aránypár ($\frac mp=\frac qm$, $\frac pa=\frac ac$) → C8+m
- törölve (ismétlés): kártyapéldák haromszogek:0 ($6;8;10$) és :2 ($c=10$, $a=6$, $p=3{,}6$) → megmarad: E1; helyettük a C7+p számhármasai ($5;12;13$, $3;4;5$)
- extra: E0 „Szerkeszthetőség” (egyedi); főpéldák: E1 (alap), XA0 (közép), E2 (emelt)

## negyszog-sokszog

- törölve (ismétlés): summary képletei „Belső szögösszeg $(n-2)180^\circ$, külső $360^\circ$, átlók $\frac{n(n-3)}2$.” → megmarad: C1, C2, K0, K1
- törölve (ismétlés): summary „Húrnégyszög ⇔ szemközti szögek összege $180^\circ$.” és „Konvex négyszög érintőnégyszög ⇔ szemközti oldalainak összege egyenlő.” → megmarad: C4, C5, K2, K3
- összevonva: summary pontjai CH0, a method (bizonyítások) és CH2 rövid összefoglalása
- törölve (ismétlés): method „A húrnégyszög-tétel bizonyítása” és „Az érintőnégyszög-tétel bizonyítása” → megmarad: C4+m, C5+m (ugyanez a két gondolatmenet); a method üres
- törölve (ismétlés): kártyapélda negyszog-sokszog:3 „$5;7;9;7$: $5+9=7+7$.” → megmarad: E2; helyette rövid egyedi példa
- extra: E1 „Trapéz” (egyedi); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## kor-geometria

- törölve (ismétlés): summary „Érintő ⟂ sugár; érintőszakaszok egyenlők.” → megmarad: C1, CH0
- törölve (ismétlés): summary képletei „$180^\circ=\pi$ rad; $i=r\alpha$, $t=\frac{r^2\alpha}2$” → megmarad: C2, C3, K2, K3
- törölve (ismétlés): summary „Kerületi szög = középponti szög fele; azonos ívhez tartozó kerületi szögek egyenlők.” és „Thalész: átmérő fölötti kerületi szög derékszög.” → megmarad: C4, C5, C7, K0, K1
- összevonva: summary pontjai a method (bizonyítások), CH1 és CH4 rövid összefoglalása
- áthelyezve: method kerületi szög tételének 1. és 3. esete → C4+m (a 2. eset már ott volt); a Thalész-tétel bizonyítása → megmarad: C7+m; a method üres
- törölve (ismétlés): kártyapéldák kor-geometria:2 ($135^\circ=\frac{3\pi}4$) és :3 ($r=4$, $\alpha=1$) → megmarad: E3; helyettük rövid egyedi számok
- extra: E1 „Körcikk” és E3 „Radián” (egyediek); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

# 6. köteg: vektorok, szogfuggvenyek, sin-cos-tetel, koord-pont-egyenes, koord-kor-parabola, terulet, terfogat, stat-abrazolas, stat-mutatok, valoszinuseg, eloszlasok

## vektorok

- törölve (ismétlés): summary „$\vec a\cdot\vec b=|\vec a||\vec b|\cos\gamma=a_1b_1+a_2b_2$” → megmarad: C5, C6, K0, K1; helyette szóbeli pont
- törölve (ismétlés): summary „$90^\circ$-os elforgatott: $(-a_2;a_1)$” → megmarad: C7, K3
- áthelyezve: method „A koordinátás skaláris szorzat bizonyítása” (4 lépés, koszinusztétellel) → C6 „Koordinátákból (emelt)” CP m; a method üres
- törölve (ismétlés): kártyapéldák vektorok:1 „$(3;4)\cdot(-2;1)=-6+4=-2$” (→ megmarad: E1), :2 „$|(3;4)|=5$” (→ megmarad: E0), :3 „$(3;4)\mapsto(-4;3)$” (→ megmarad: E1); helyettük rövid egyedi számok
- extra: E2 „Vektorfelbontás” (egyedi); főpéldák: E0 (alap), XA0 (közép), E1 (emelt)

## szogfuggvenyek

- törölve (ismétlés): summary „$\sin^2+\cos^2=1$” → megmarad: C1, K0, LENYEG
- törölve (ismétlés): method „Tetszőleges szög szögfüggvénye” (negyed → előjel, redukált szög) → megmarad: S0–S3, E1; a „$360^\circ$ többszöröseinek levonása” lépés áthelyezve S0-ba; a method üres
- törölve (ismétlés): C3 CP p „$\sin210^\circ=-\frac12$ és $\cos210^\circ=-\frac{\sqrt3}2$…” → megmarad: E1 ($\sin210^\circ$ III. negyed, redukált $30^\circ$)
- törölve (ismétlés): kártyapélda szogfuggvenyek:2 „$\sin75^\circ=\sin(45^\circ+30^\circ)=\dfrac{\sqrt6+\sqrt2}4$” → megmarad: E2; helyette $\sin105^\circ$
- extra: E2 „Addíciós tétel” (egyedi); főpéldák: E0 (alap), XA0 (közép), E1 (emelt)

## sin-cos-tetel

- törölve (ismétlés): summary „$c^2=a^2+b^2-2ab\cos\gamma$” → megmarad: C1, K1, PLAIN; helyette szóbeli pont
- törölve (ismétlés): method szinusztétel-bizonyítása → megmarad: C0 CP j „Bizonyítás vázlata…”; a tompaszögre és a harmadik párra vonatkozó mondat áthelyezve C0 CP m-be
- áthelyezve: method koszinusztétel-bizonyításai (vektorokkal, koordinátákkal) → C1 „Koszinusztétel” CP m
- törölve (ismétlés): method „Melyik tétel kell?” → megmarad: C1 CP j „Döntési szabály…”, CH0–CH3, S1; a method üres
- törölve (ismétlés): kártyapéldák sin-cos-tetel:1 ($a=8$, $b=5$, $\gamma=60^\circ$, $c=7$) és :2 ($5;7;8$, $\cos=\frac17$) → megmarad: E0; helyettük rövid egyedi számok
- extra: XA1 „Három oldalból minden adat” (egyedi); főpéldák: E0 (alap), XA0 (közép), E1 (emelt)

## koord-pont-egyenes

- törölve (ismétlés): summary „$y=mx+b$; normálvektoros alak $Ax+By=C$” és „Párhuzamos: $m_1=m_2$; merőleges: $m_1m_2=-1$” → megmarad: fogalmak, K2, K3, CH1–CH2; helyettük szóbeli pontok
- törölve (ismétlés): kártyapéldák koord-pont-egyenes:0 (→ megmarad: E0), :1, :2, :4 (→ megmarad: E1); helyettük rövid egyedi számok
- extra: E2 „Hajlásszög” (egyedi); főpéldák: E0 (alap), XA0 (közép), E1 (emelt); a method (nevezetes vonalak) egyedi, megmaradt

## koord-kor-parabola

- törölve (ismétlés): summary „Kör: $(x-u)^2+(y-v)^2=r^2$” → megmarad: C0, K0, PLAIN; és „Parabola: $x^2=2py$, fókusz…, vezéregyenes…” → megmarad: C5, K2; helyettük szóbeli pontok
- törölve (ismétlés): method „Kör és egyenes metszéspontja” (kifejezés, behelyettesítés, diszkrimináns, ellenőrzés) → megmarad: S2–S4, CH2, C2; a method üres
- törölve (ismétlés): kártyapéldák koord-kor-parabola:0 ($C(3;-2)$, $r=5$ → megmarad: E0) és :2 ($x^2=8y$ → megmarad: E3); helyettük rövid egyedi számok
- extra: E2 „Két kör” és E3 „Parabola” (egyediek); főpéldák: E0 (alap), XA0 (közép), E1 (emelt)

## terulet

- törölve (ismétlés): summary képletei (háromszög négy alakja, trapéz, deltoid, körcikk, körszelet) → megmarad: C0, C1, C3, K0–K4, CH0–CH5; helyettük szóbeli pontok
- áthelyezve: method bizonyításai ($t=\frac{ab\sin\gamma}2$, $t=sr$) → C0 „Háromszög” CP m; (trapéz átlóval, deltoid) → C1 „Négyszögek” CP m; a method üres
- törölve (ismétlés): kártyapéldák terulet:0 és :1 ($13;14;15$, $t=84$, $r=4$ → megmarad: E0) és :4 ($r=6$, $60^\circ$ → megmarad: E2); helyettük rövid egyedi számok
- extra: E1 „Szabályos hatszög” (egyedi); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## terfogat

- törölve (ismétlés): summary képletei ($Tm$, $\frac{Tm}3$, $\frac43r^3\pi$, csonkagúla, csonkakúp) → megmarad: C0–C4, K0–K4, CH0–CH3; helyettük szóbeli pontok (S1–S2, CH5 összefoglalása)
- áthelyezve: method „A csonkagúla térfogatképletének bizonyítása” → C3 „Csonkagúla” CP m; a method üres
- törölve (ismétlés): kártyapéldák terfogat:1 (→ megmarad: E1), :2 (→ megmarad: E0), :3 (→ megmarad: E3), :4 (→ megmarad: E2); helyettük rövid egyedi számok
- extra: E1 „Gömb” és E3 „Csonkagúla” (egyediek); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## stat-abrazolas

- törölve (ismétlés): summary „Relatív gyakoriság = gyakoriság / adatok száma” → megmarad: C0, K0; és „Sodrófa: min, $Q_1$, medián, $Q_3$, max” → megmarad: C2, K2, CH3; helyettük szóbeli pontok
- törölve (ismétlés): method „Sodrófa-diagram készítése” (rendezés, öt érték, rajz, összehasonlítás) → megmarad: S3, S5, C2 CP p; a kvartilisek meghatározása (páratlan elemszám szabályával) áthelyezve S3-ba; a method üres
- törölve (ismétlés): kártyapélda stat-abrazolas:1 „40 tanulóból 14: …$=126^\circ$” → megmarad: E0 (busz $126^\circ$); helyette rövid egyedi szám
- extra: E1 „Manipuláció felismerése” (egyedi); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## stat-mutatok

- törölve (ismétlés): summary „Egyesített átlag = összes összeg / összes elemszám” → megmarad: K3, CH3, E1; és „Szórás: eltérések négyzetes közepe” → megmarad: C4; helyettük szóbeli pontok
- törölve (ismétlés): method „Szórás kiszámítása táblázattal” (átlag, eltérések, négyzetek, $n$-nel osztás, gyök, számológép $\sigma_n$) → megmarad: S1, S3–S5, CH5; a method üres
- törölve (ismétlés): kártyapélda stat-mutatok:3 „$\dfrac{20\cdot3{,}5+30\cdot4}{50}=3{,}8$” → megmarad: E1; helyette rövid egyedi szám
- extra: E1 „Egyesített átlag” (egyedi); főpéldák: E0 (alap), XA0 (közép), E2 (emelt)

## valoszinuseg

- törölve (ismétlés): summary képletei „$P(\overline A)=1-P(A)$”, „$P(AB)=P(A)P(B)$”, „$P(A\mid B)=\frac{P(AB)}{P(B)}$”, „$\sum x_ip_i$” → megmarad: C3, C6, C7, C8, K1–K4, CH1, CH3, CH6, CH7; helyettük szóbeli pontok
- törölve (ismétlés): method „Valószínűségi feladat menete” (eseménytér, kedvező esetek, komplementer, szorzás/összeadás, józan ész) → megmarad: S0–S5; a method üres
- törölve (ismétlés): C5 CP p „Egy $1$ m oldalú négyzetbe … beírt körbe esik, $\frac\pi4$” → megmarad: E2 (2 egység oldalú négyzet, 1 sugarú kör, $\frac\pi4$); helyette rövid egyedi szakaszos példa
- törölve (ismétlés): kártyapéldák valoszinuseg:0 és :1 (→ megmarad: E0), :3 (→ megmarad: E3), :4 (→ megmarad: E4); helyettük rövid egyedi számok
- extra: E1 „Visszatevés nélküli mintavétel”, E2 „Geometriai valószínűség”, E4 „Várható érték” (egyediek); főpéldák: E0 (alap), XA0 (közép), E3 (emelt)

## eloszlasok

- törölve (ismétlés): summary képletei (binomiális $\binom nkp^k(1-p)^{n-k}$, $np$; hipergeometriai tört) → megmarad: C0, C1, K0–K2, CH0, CH2; helyettük szóbeli pontok
- törölve (ismétlés): method (modellválasztás, paraméterek, „pontosan/legfeljebb/legalább”) → megmarad: CH0–CH2, CH4–CH5, S0–S2; a method üres
- törölve (ismétlés): kártyapéldák eloszlasok:1 (→ megmarad: E2 (b)) és :2 (→ megmarad: E0); helyettük rövid egyedi számok
- extra: E2 „Ugyanaz kétféle modellben” (egyedi); főpéldák: E0 (FIX.exLvl szerint), XA0 (közép), E1 (emelt)
