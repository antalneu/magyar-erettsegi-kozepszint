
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
  method: R`<p><strong>Százalékos feladatok biztos módszere – szorzóval:</strong></p><ol>
<li>Döntsd el, mi az alap (mihez viszonyítunk). „Mennyivel több, mint X?” – az alap X.</li>
<li>Minden változást írj át szorzóra: $+12\%\to1{,}12$, $-8\%\to0{,}92$.</li>
<li>Több lépésnél szorozd össze a szorzókat; a végén vond le az 1-et, ha a teljes százalékos változás kell.</li>
<li>Ha a végeredményből kell visszaszámolni, <em>oszd</em> el a szorzóval (ne vonj le százalékot!).</li></ol>
<p><strong>Arányossági feladatnál</strong> előbb döntsd el: ha az egyik mennyiség kétszeresére nő, a másik kétszeresére nő (egyenes) vagy felére csökken (fordított)?</p>`,
  examples: [
    { lvl: "alap", title: "Áremelés, majd árcsökkentés",
      q: R`Egy termék árát 20%-kal megemelték, majd az új árat 20%-kal csökkentették. Hány százalékkal tér el a végső ár az eredetitől?`,
      steps: [R`Szorzók: $1{,}2$ és $0{,}8$.`, R`Teljes szorzó: $1{,}2\cdot0{,}8=0{,}96$.`, R`$0{,}96=1-0{,}04$, tehát 4%-kal kisebb.`, R`Itt érdemes megjegyezned: a két 20% nem „üti ki” egymást, mert más az alapjuk.`],
      ans: R`A végső ár 4%-kal alacsonyabb az eredetinél.` },
    { lvl: "alap", title: "Visszaszámolás",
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
  summary: R`<ul><li>Százalékos változás = szorzás $\left(1\pm \frac{p}{100}\right)$-zal; több lépésnél szorozz.</li><li>Visszafelé: osztás a szorzóval.</li><li>Egyenes arányosság: $\frac yx$ állandó, grafikon origón átmenő egyenes.</li><li>Fordított arányosság: $xy$ állandó, grafikon hiperbola.</li></ul>`,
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
    ["Pozitív osztók száma (emelt)", R`Ha $n=p_1^{\alpha_1}p_2^{\alpha_2}\cdots p_r^{\alpha_r}$, akkor a pozitív osztók száma $d(n)=(\alpha_1+1)(\alpha_2+1)\cdots(\alpha_r+1)$, mert minden prím kitevője $0$-tól $\alpha_i$-ig választható.`]
  ],
  method: R`<p><strong>Összetett oszthatósági feladat (pl. „bizonyítsd, hogy $6\mid\dots$”):</strong></p><ol>
<li>Bontsd az osztót relatív prím tényezőkre: $6=2\cdot3$, $12=3\cdot4$, $15=3\cdot5$.</li>
<li>Mutasd meg külön az oszthatóságot mindegyikkel (gyakran szorzattá alakítással vagy maradékok szerinti esetszétválasztással).</li>
<li>Szomszédos számok szorzata: két szomszédos között mindig van páros; háromból egyik osztható 3-mal.</li>
<li>Maradékos esetszétválasztás: $n=3k$, $3k+1$, $3k+2$ – mindegyikre nézd meg a kifejezést.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Lnko és lkkt szöveges feladatban",
      q: R`Két busz egyszerre indul a végállomásról, az egyik 12, a másik 18 percenként. Mennyi idő múlva indulnak legközelebb egyszerre?`,
      steps: [R`Közös indulás akkor van, ha az eltelt idő mindkettő többszöröse: a legkisebb közös többszörös kell.`, R`$12=2^2\cdot3$, $18=2\cdot3^2$.`, R`$[12;18]=2^2\cdot3^2=36$.`],
      ans: R`36 perc múlva.` },
    { lvl: "emelt", title: "Osztók száma",
      q: R`Hány pozitív osztója van a 360-nak? Ebből hány páros?`,
      steps: [R`$360=2^3\cdot3^2\cdot5$.`, R`$d(360)=(3+1)(2+1)(1+1)=24$.`, R`Páros osztó: a 2 kitevője 1, 2 vagy 3 (3 lehetőség): $3\cdot3\cdot2=18$.`],
      ans: R`24 osztó, ebből 18 páros.` },
    { lvl: "emelt", title: "Összetett oszthatóság",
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
  check: R`<p>Lnko és lkkt után ellenőrizd: $(a;b)\cdot[a;b]=a\cdot b$. Oszthatósági állításnál próbáld ki 2-3 konkrét számra – ha ott nem jön ki, a bizonyításod biztosan hibás.</p>`,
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
  summary: R`<ul><li>Számelmélet alaptétele: egyértelmű prímtényezős felbontás.</li><li>lnko: közös prímek, kisebb kitevő; lkkt: minden prím, nagyobb kitevő.</li><li>Osztók száma: $(\alpha_1+1)\cdots(\alpha_r+1)$.</li><li>Összetett osztóval: bontsd relatív prím tényezőkre.</li><li>Végtelen sok prím van (indirekt bizonyítás, lásd a Bizonyítási módszerek leckét).</li></ul>`,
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
  goal: R`<p>Tudnod kell a számokat <strong>átírni 10-es alapúból $n$ alapú ($n\le9$) számrendszerbe és viszont</strong>, és érteni a helyiértékes írásmódot. Emelt szinten <strong>$n$ alapú számrendszerben összeadni és kivonni</strong> is tudnod kell.</p>`,
  concepts: [
    ["Helyiértékes írásmód", R`Egy számjegy értéke a helyétől függ. $n$ alapú számrendszerben a helyiértékek $n^0, n^1, n^2,\dots$, a számjegyek $0,1,\dots,n-1$. Például $2304_5=2\cdot5^3+3\cdot5^2+0\cdot5+4$.`],
    ["Átváltás 10-esbe", R`Szorozd minden jegyet a helyiértékével, és add össze.`],
    ["Átváltás $n$ alapúba", R`Ismételt maradékos osztás $n$-nel: a maradékok alulról felfelé olvasva adják a számjegyeket. (Vagy: a legnagyobb belefér helyiértéktől lefelé haladva.)`],
    ["Összeadás, kivonás $n$ alapban", R`Úgy, mint írásban 10-esben, de az átvitel $n$-nél történik: ha egy oszlop összege legalább $n$, leírod az $n$-nel csökkentett értéket és 1-et viszel; kivonásnál a kölcsön $n$-et ér.`]
  ],
  method: R`<p><strong>Átváltás 10-esből $n$ alapúba – maradékos osztással:</strong></p><ol>
<li>Oszd el a számot $n$-nel, írd fel a hányadost és a maradékot.</li>
<li>A hányadossal ismételd, amíg 0 nem lesz a hányados.</li>
<li>A maradékokat <strong>az utolsótól az elsőig</strong> olvasd össze.</li>
<li>Ellenőrzésként váltsd vissza 10-esbe.</li></ol>`,
  examples: [
    { lvl: "alap", title: "10-esből 7-esbe",
      q: R`Írd fel a 2026-ot 7-es számrendszerben.`,
      steps: [R`$2026:7=289$, maradék $3$.`, R`$289:7=41$, maradék $2$.`, R`$41:7=5$, maradék $6$.`, R`$5:7=0$, maradék $5$.`, R`Alulról felfelé: $5623_7$. Ellenőrzés: $5\cdot343+6\cdot49+2\cdot7+3=1715+294+14+3=2026$. ✓`],
      ans: R`$2026=5623_7$` },
    { lvl: "alap", title: "2-esből 10-esbe",
      q: R`Mennyi $101101_2$ tízes számrendszerben?`,
      steps: [R`Helyiértékek jobbról: $1,2,4,8,16,32$.`, R`$1\cdot32+0\cdot16+1\cdot8+1\cdot4+0\cdot2+1\cdot1=45$.`],
      ans: R`$45$` },
    { lvl: "emelt", title: "Összeadás 5-ös számrendszerben",
      q: R`Végezd el 5-ös számrendszerben: $3421_5+1344_5$.`,
      steps: [R`Jobbról: $1+4=5=10_5$: leírok 0-t, viszek 1-et.`, R`$2+4+1=7=12_5$: leírok 2-t, viszek 1-et.`, R`$4+3+1=8=13_5$: leírok 3-at, viszek 1-et.`, R`$3+1+1=5=10_5$: leírok 0-t, viszek 1-et; végül leírom az 1-et.`, R`Eredmény: $10320_5$. Ellenőrzés 10-esben: $486+224=710$ és $10320_5=625+75+10=710$. ✓`],
      ans: R`$10320_5$` },
    { lvl: "emelt", title: "Kivonás 6-os számrendszerben",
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
  summary: R`<ul><li>$n$ alapban a jegyek $0\dots n-1$, a helyiértékek $n$ hatványai.</li><li>Átváltás $n$-be: maradékos osztás, a maradékok alulról felfelé.</li><li>Átváltás 10-esbe: jegy × helyiérték összege.</li><li>Összeadásnál/kivonásnál az átvitel $n$-et ér.</li></ul>`,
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
  goal: R`<p>Ez a lecke a számfogalom alapjait rendszerezi. Tudnod kell definiálni a racionális és irracionális számokat és kapcsolatukat a tizedestörtekkel, ismerni a valós számkör felépítését, a számegyenest, az intervallumokat, az abszolútértéket, a normálalakot és a kerekítést. Emelt szinten: eldönteni, hogy $\sqrt n$ irracionális-e, <strong>bizonyítani, hogy $\sqrt2$ irracionális</strong>, végtelen szakaszos tizedestörtet közönséges törtté alakítani, és tudni, mit jelent a <strong>műveletekre zárt</strong> számhalmaz.</p>`,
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
  method: R`<p><strong>Végtelen szakaszos tizedestört átírása közönséges törtté (emelt):</strong></p><ol>
<li>Legyen $x$ a szám. Szorozd meg 10 olyan hatványával, hogy a tizedesvessző a szakasz elé kerüljön.</li>
<li>Szorozd meg 10 olyan hatványával is, hogy a vessző egy szakasszal arrébb kerüljön.</li>
<li>Vond ki a kettőt egymásból: a végtelen „farok” kiesik.</li>
<li>Oszd el, és egyszerűsítsd a törtet.</li></ol>`,
  examples: [
    { lvl: "emelt", title: "Szakaszos tizedestört",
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
    { lvl: "alap", title: "Normálalak és kerekítés",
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
  summary: R`<ul><li>$\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}$, $\mathbb{R}=\mathbb{Q}\cup\mathbb{Q}^*$.</li><li>Racionális ⇔ véges vagy végtelen szakaszos tizedestört.</li><li>$\sqrt n$ ($n\in\mathbb{N}$) racionális ⇔ $n$ négyzetszám.</li><li>$|a|$ a 0-tól mért távolság; $|a-b|$ két szám távolsága.</li><li>$\mathbb{Q}$ zárt a négy alapműveletre, $\mathbb{Q}^*$ egyikre sem.</li></ul>`,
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
  method: R`<p><strong>Hatványos kifejezés egyszerűsítése:</strong></p><ol>
<li>Írj minden gyököt törtkitevős hatvánnyá: $\sqrt[3]{x^2}=x^{2/3}$.</li>
<li>Bontsd a számokat prímhatványokra: $8=2^3$, $\frac1{27}=3^{-3}$.</li>
<li>Alkalmazd az azonosságokat azonos alapú hatványokra.</li>
<li>A végén írd vissza a kért alakba (gyök vagy pozitív kitevő).</li></ol>
<p><strong>Azonosság bizonyítása pozitív egész kitevőre</strong> (pl. $a^n a^m=a^{n+m}$): írd ki a definíció szerint a tényezőket: $n$ darab $a$ szorozva $m$ darab $a$-val – a szorzás asszociativitása miatt ez $n+m$ darab $a$ szorzata.</p>`,
  examples: [
    { lvl: "alap", title: "Törtkitevő",
      q: R`Számítsd ki: $8^{\frac23}$, $27^{-\frac23}$, $\left(\frac{16}{81}\right)^{-\frac34}$.`,
      steps: [R`$8^{\frac23}=(\sqrt[3]8)^2=2^2=4$.`, R`$27^{-\frac23}=\dfrac1{(\sqrt[3]{27})^2}=\dfrac19$.`, R`$\left(\frac{16}{81}\right)^{-\frac34}=\left(\frac{81}{16}\right)^{\frac34}=\left(\frac32\right)^3=\frac{27}8$.`],
      ans: R`$4$, $\frac19$, $\frac{27}8$.` },
    { lvl: "emelt", title: "Azonosság bizonyítása negatív kitevőre",
      q: R`Bizonyítsd, hogy $a^n\cdot a^m=a^{n+m}$ akkor is igaz, ha $n>0$ és $m<0$ egészek ($a\ne0$).`,
      steps: [R`Legyen $m=-k$, $k>0$. Ekkor $a^n\cdot a^{-k}=\dfrac{a^n}{a^k}$ (a negatív kitevő definíciója szerint).`, R`Ha $n>k$: a törtből $k$ tényezővel egyszerűsítve $a^{n-k}=a^{n+m}$.`, R`Ha $n=k$: $\frac{a^n}{a^n}=1=a^0=a^{n+m}$.`, R`Ha $n<k$: egyszerűsítés után $\dfrac1{a^{k-n}}=a^{-(k-n)}=a^{n-k}=a^{n+m}$.`],
      ans: R`Mindhárom esetben $a^{n+m}$ adódik.` },
    { lvl: "emelt", title: "Négyzetgyök azonosságának bizonyítása",
      q: R`Bizonyítsd, hogy $a,b\ge0$ esetén $\sqrt{ab}=\sqrt a\cdot\sqrt b$.`,
      steps: [R`$\sqrt a\cdot\sqrt b\ge0$, mert két nemnegatív szám szorzata.`, R`$\left(\sqrt a\cdot\sqrt b\right)^2=(\sqrt a)^2(\sqrt b)^2=ab$ (a $(xy)^2=x^2y^2$ azonosság miatt).`, R`Tehát $\sqrt a\sqrt b$ olyan nemnegatív szám, amelynek a négyzete $ab$ – a definíció szerint ez épp $\sqrt{ab}$.`],
      ans: R`A négyzetgyök definíciója szerint igazoltuk.` },
    { lvl: "emelt", title: "Gyökös kifejezés egyszerűsítése",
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
  summary: R`<ul><li>Permanencia elv: $a^0=1$, $a^{-n}=\frac1{a^n}$, $a^{p/q}=\sqrt[q]{a^p}$ – így maradnak érvényben az azonosságok.</li><li>Az azonosságok szorzatra, hányadosra, hatványra szólnak, összegre nem.</li><li>$\sqrt{a^2}=|a|$.</li><li>Gyökös kifejezést törtkitevővel könnyebb egyszerűsíteni.</li></ul>`,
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
  goal: R`<p>Tudnod kell <strong>definiálni a logaritmust</strong> és használni feladatokban, és bármilyen alapú logaritmust kiszámolni a 10-es alapú (lg) segítségével. Emelt szinten <strong>ismerned, bizonyítanod és alkalmaznod</strong> kell a szorzat, hányados és hatvány logaritmusára vonatkozó azonosságokat és a <strong>más alapra való áttérés</strong> szabályát. A szóbelin a 6. tétel.</p>`,
  concepts: [
    ["Definíció", R`Legyen $a>0$, $a\ne1$, $b>0$. $\log_ab$ az a kitevő, amelyre $a$-t emelve $b$-t kapunk: $a^{\log_ab}=b$.`],
    ["Jelölések", R`$\lg b=\log_{10}b$ (tízes alapú), $\ln b=\log_eb$ (természetes alapú, $e\approx2{,}718$).`],
    ["Azonosságok (emelt)", R`$x,y>0$: $\log_a(xy)=\log_ax+\log_ay$; $\log_a\dfrac xy=\log_ax-\log_ay$; $\log_a x^k=k\log_ax$ ($k\in\mathbb{R}$).`],
    ["Áttérés más alapra (emelt)", R`$\log_ab=\dfrac{\log_cb}{\log_ca}$ ($c>0$, $c\ne1$). Speciálisan: $\log_ab=\dfrac{\lg b}{\lg a}$ – így számolsz számológéppel.`],
    ["Speciális értékek", R`$\log_a1=0$, $\log_aa=1$, $\log_aa^k=k$.`]
  ],
  method: R`<p><strong>Azonosság bizonyításának mintája (szorzat logaritmusa):</strong></p><ol>
<li>A definíció szerint $x=a^{\log_ax}$ és $y=a^{\log_ay}$.</li>
<li>Szorozva: $xy=a^{\log_ax}\cdot a^{\log_ay}=a^{\log_ax+\log_ay}$ (hatványozás azonossága).</li>
<li>Másrészt $xy=a^{\log_a(xy)}$.</li>
<li>Az $a^t$ függvény kölcsönösen egyértelmű (szigorúan monoton), ezért a kitevők egyenlők: $\log_a(xy)=\log_ax+\log_ay$.</li></ol>
<p>Ugyanígy bizonyítod a hányadosra; a hatványnál $x^k=\left(a^{\log_ax}\right)^k=a^{k\log_ax}$. Az áttérésnél: $b=a^{\log_ab}$, vedd mindkét oldal $c$ alapú logaritmusát: $\log_cb=\log_ab\cdot\log_ca$.</p>`,
  examples: [
    { lvl: "alap", title: "Definíció alkalmazása",
      q: R`Számítsd ki: $\log_2 32$, $\log_3\dfrac19$, $\log_{\frac12}8$, $\lg0{,}001$.`,
      steps: [R`$2^5=32$, tehát $\log_232=5$.`, R`$3^{-2}=\frac19$, tehát $-2$.`, R`$\left(\frac12\right)^{-3}=8$, tehát $-3$.`, R`$10^{-3}=0{,}001$, tehát $-3$.`],
      ans: R`$5$, $-2$, $-3$, $-3$.` },
    { lvl: "alap", title: "Számológéppel",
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
  check: R`<p>Hatványozással ellenőrizz: ha $\log_ab=c$, akkor $a^c$-nek $b$-t kell adnia. Számológéppel is kiszámolhatod a kifejezés két oldalát.</p>`,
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
  summary: R`<ul><li>$\log_ab=c\iff a^c=b$ ($a>0$, $a\ne1$, $b>0$).</li><li>Szorzat → összeg, hányados → különbség, hatvány → szorzó.</li><li>Áttérés: $\log_ab=\frac{\lg b}{\lg a}$.</li><li>A bizonyítások a hatványozás azonosságaira és az exponenciális függvény kölcsönös egyértelműségére épülnek.</li></ul>`,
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
  goal: R`<p>Az algebrai átalakítások minden egyenletnél, függvényvizsgálatnál előkerülnek. Tudnod kell alkalmazni az <strong>$(a+b)^2$, $(a-b)^2$, $a^2-b^2$</strong> kifejtését és szorzattá alakítását, algebrai kifejezéseket egyszerűsíteni (összevonás, szorzás, osztás, kiemelés). Emelt szinten: a <strong>polinom fokszáma és rendezett alakja</strong>, valamint az <strong>$a^n-b^n$ és $a^{2n+1}+b^{2n+1}$</strong> szorzattá alakítása.</p>`,
  concepts: [
    ["Polinom (emelt)", R`$p(x)=a_nx^n+a_{n-1}x^{n-1}+\dots+a_1x+a_0$, ahol $a_n\ne0$. A polinom foka $n$. Fokszám szerint (csökkenő hatványok szerint) rendezett alak: a fenti sorrend.`],
    ["Nevezetes azonosságok", R`$(a+b)^2=a^2+2ab+b^2$; $(a-b)^2=a^2-2ab+b^2$; $a^2-b^2=(a-b)(a+b)$.`],
    ["További azonosságok", R`$(a+b)^3=a^3+3a^2b+3ab^2+b^3$; $a^3-b^3=(a-b)(a^2+ab+b^2)$; $a^3+b^3=(a+b)(a^2-ab+b^2)$.`],
    ["$a^n-b^n$ (emelt)", R`$a^n-b^n=(a-b)(a^{n-1}+a^{n-2}b+\dots+ab^{n-2}+b^{n-1})$ minden pozitív egész $n$-re.`],
    ["$a^{2n+1}+b^{2n+1}$ (emelt)", R`Páratlan kitevőre: $a^{2n+1}+b^{2n+1}=(a+b)(a^{2n}-a^{2n-1}b+\dots-ab^{2n-1}+b^{2n})$ (váltakozó előjellel). Páros kitevőnél $a+b$ nem emelhető ki; $a^2+b^2$ valós együtthatókkal nem bontható szorzattá.`],
    ["Algebrai tört", R`Egyszerűsíteni csak szorzattá alakítás után, közös <em>tényezővel</em> lehet. Kikötés: a nevező nem lehet 0.`]
  ],
  method: R`<p><strong>Szorzattá alakítás sorrendje – ezt érdemes mindig így végiggondolnod:</strong></p><ol>
<li><strong>Kiemelés:</strong> van-e közös tényező? $6x^3-9x^2=3x^2(2x-3)$.</li>
<li><strong>Nevezetes azonosság:</strong> két tag → $a^2-b^2$, $a^3\pm b^3$; három tag → teljes négyzet?</li>
<li><strong>Csoportosítás:</strong> négy tagnál párosíts: $ax+ay+bx+by=(a+b)(x+y)$.</li>
<li><strong>Másodfokú tag:</strong> gyöktényezős alak a megoldóképletből.</li>
<li>Ellenőrzés: szorozd vissza.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Algebrai tört egyszerűsítése",
      q: R`Egyszerűsítsd: $\dfrac{x^2-9}{x^2+6x+9}$.`,
      steps: [R`Számláló: $(x-3)(x+3)$; nevező: $(x+3)^2$.`, R`Kikötés: $x\neq-3$.`, R`Egyszerűsítés $(x+3)$-mal: $\dfrac{x-3}{x+3}$.`],
      ans: R`$\dfrac{x-3}{x+3}$, ha $x\ne-3$.` },
    { lvl: "alap", title: "Műveletek algebrai törtekkel",
      q: R`Végezd el: $\dfrac{2}{x-1}-\dfrac{x+3}{x^2-1}$.`,
      steps: [R`$x^2-1=(x-1)(x+1)$, ez a közös nevező. Kikötés: $x\ne\pm1$.`, R`$\dfrac{2(x+1)-(x+3)}{(x-1)(x+1)}=\dfrac{x-1}{(x-1)(x+1)}$.`, R`Egyszerűsítve: $\dfrac1{x+1}$.`],
      ans: R`$\dfrac1{x+1}$, ha $x\ne\pm1$.` },
    { lvl: "emelt", title: "$a^n-b^n$ alkalmazása oszthatóságra",
      q: R`Bizonyítsd, hogy $7^{10}-1$ osztható 6-tal és 8-cal is.`,
      steps: [R`$a^n-b^n$ mindig osztható $a-b$-vel: $7^{10}-1^{10}$ osztható $7-1=6$-tal.`, R`Másrészt $7^{10}-1=(7^2)^5-1=49^5-1$, ami osztható $49-1=48$-cal, tehát 8-cal is.`],
      ans: R`$7-1=6$ és $49-1=48$ osztója a kifejezésnek.` },
    { lvl: "emelt", title: "$a^5+b^5$",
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
  summary: R`<ul><li>Szorzattá alakítás: kiemelés → nevezetes azonosság → csoportosítás.</li><li>$a^n-b^n$ mindig osztható $(a-b)$-vel; páratlan $n$-re $a^n+b^n$ osztható $(a+b)$-vel.</li><li>Törtet csak közös tényezővel egyszerűsíts, és írd ki a kikötést.</li></ul>`,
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

