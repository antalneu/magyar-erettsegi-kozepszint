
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
  plain: R`<p>A <strong>számtani sorozatban</strong> mindig ugyanannyit <em>adunk hozzá</em> (ez a $d$ differencia): 3, 7, 11, 15, … A <strong>mértani sorozatban</strong> mindig ugyanannyival <em>szorzunk</em> (ez a $q$ hányados): 2, 6, 18, 54, …</p><p>Az $n$-edik taghoz az elsőből $n-1$ lépés vezet, ezért a képletekben $n-1$ szerepel: $a_n=a_1+(n-1)d$, illetve $a_n=a_1q^{n-1}$.</p><p>Az összegképletek ötlete: számtani sorozatnál az első és az utolsó, a második és az utolsó előtti stb. tagok összege mindig ugyanannyi, ezért az összeg „átlag szorozva darabszám”. Mértani sorozatnál az összeget $q$-val szorozva majdnem ugyanazt kapjuk, ezért kivonással szinte minden tag kiesik.</p>`,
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
  plain: R`<p>Hogyan lehet végtelen sok számot összeadni? Úgy, hogy egyre több tagot adunk össze ($S_1$, $S_2$, $S_3$, …), és megnézzük, közelít-e ez valamilyen számhoz. Ha igen, ez a szám a sor összege.</p><p>Mértani sornál ez pontosan akkor történik, ha a tagok egyre kisebbek, vagyis $|q|<1$. Ekkor $q^n$ a 0-hoz tart, és az összegképletből $\frac{a_1}{1-q}$ marad.</p><p>Szemléletes példa: $1+\frac12+\frac14+\frac18+\dots$ – minden lépésben a hátralévő út felét tesszük meg 2-ig, így egyre közelebb jutunk a 2-höz, de túl sosem lépünk rajta.</p>`,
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

