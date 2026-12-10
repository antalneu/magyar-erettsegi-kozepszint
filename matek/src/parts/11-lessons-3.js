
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
    ["Új ismeretlen", R`Ismétlődő kifejezést új betűvel helyettesítünk: $4^x-3\cdot2^x-4=0$ esetén $t=2^x$.`],
    ["ÉK-vizsgálat", R`Ha egy kifejezés nem vehet fel bizonyos értékeket (pl. $\sqrt{\ }\ge0$, $x^2\ge0$, $|\sin x|\le1$), abból sokszor azonnal kiderül, hogy nincs megoldás, vagy hol lehet.`]
  ],
  method: R`<p><strong>Általános menet bármilyen egyenletnél:</strong></p><ol>
<li>Írd fel az alaphalmazt és az <strong>értelmezési tartományt</strong> (kikötések).</li>
<li>Nézd meg, segít-e ÉK-vizsgálat (pl. két nemnegatív tag összege 0).</li>
<li>Válassz módszert: szorzattá alakítás ($ab=0\iff a=0$ vagy $b=0$), új ismeretlen, mérlegelv.</li>
<li>Jegyezd fel, ha következmény-átalakítást végeztél (négyzetre emelés stb.).</li>
<li><strong>Ellenőrizz</strong>: a kapott gyökök benne vannak-e az ÉT-ben, és behelyettesítve igaz-e az eredeti egyenlet.</li>
<li>Szöveges feladatnál: a megoldás értelmes-e (pozitív, egész stb.), és szöveges választ adj.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Hamis gyök kizárása",
      q: R`Oldd meg a valós számok halmazán: $\dfrac{x^2}{x-1}=\dfrac1{x-1}$.`,
      steps: [R`ÉT: $x\ne1$.`, R`Szorozzunk $(x-1)$-gyel (következmény-átalakítás): $x^2=1$, tehát $x=1$ vagy $x=-1$.`, R`$x=1$ nincs az ÉT-ben – hamis gyök.`, R`Ellenőrzés $x=-1$: $\frac1{-2}=\frac1{-2}$. ✓`],
      ans: R`$x=-1$` },
    { lvl: "alap", title: "Szöveges feladat egyenletrendszerrel",
      q: R`Egy mozijegy felnőttnek 2400 Ft, diáknak 1600 Ft. Egy csoport 25 jegyet vett 44 000 Ft-ért. Hány diákjegyet vettek?`,
      steps: [R`Legyen $f$ a felnőtt-, $d$ a diákjegyek száma; $f,d\in\mathbb{N}$.`, R`$f+d=25$ és $2400f+1600d=44\,000$.`, R`Első egyenletből $f=25-d$; behelyettesítve: $60\,000-2400d+1600d=44\,000$, $800d=16\,000$, $d=20$.`, R`$f=5$. Ellenőrzés: $5\cdot2400+20\cdot1600=12\,000+32\,000=44\,000$. ✓ Mindkettő természetes szám, tehát a megoldás értelmes.`],
      ans: R`20 diákjegyet vettek.` },
    { lvl: "emelt", title: "ÉT-vizsgálat",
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
  check: R`<p>Helyettesíts vissza minden kapott értéket <strong>az eredeti egyenletbe</strong> (nem egy átalakított alakba). Az érettségin a javítókulcs pontot ad az ellenőrzésre vagy az ekvivalenciára való hivatkozásra.</p>`,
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
  method: R`<p><strong>Paraméteres elsőfokú egyenlet:</strong></p><ol>
<li>Rendezd $A(p)\cdot x=B(p)$ alakra, ahol $p$ a paraméter.</li>
<li>Ha $A(p)\ne0$: $x=\frac{B(p)}{A(p)}$, egyértelmű megoldás.</li>
<li>Ha $A(p)=0$: nézd meg $B(p)$-t – ha 0, minden $x$ megoldás, ha nem, nincs megoldás.</li>
<li>Foglald össze az eseteket.</li></ol>
<p><strong>Háromismeretlenes rendszer:</strong> két egyenletpárból ugyanazt az ismeretlent eltünteted, így kétismeretlenes rendszert kapsz; megoldod, majd visszahelyettesítesz.</p>`,
  examples: [
    { lvl: "alap", title: "Kétismeretlenes rendszer",
      q: R`Oldd meg: $3x+2y=16$, $\ 5x-4y=1$.`,
      steps: [R`Szorozd az első egyenletet 2-vel: $6x+4y=32$.`, R`Add hozzá a másodikat: $11x=33$, $x=3$.`, R`Visszahelyettesítve: $9+2y=16$, $y=3{,}5$.`, R`Ellenőrzés a 2. egyenletben: $15-14=1$. ✓`],
      ans: R`$x=3$, $y=3{,}5$` },
    { lvl: "emelt", title: "Paraméteres egyenlet",
      q: R`Oldd meg az $a$ valós paraméter minden értékére: $a^2x-a=x+1$.`,
      steps: [R`Rendezés: $(a^2-1)x=a+1$.`, R`Ha $a\ne\pm1$: $x=\dfrac{a+1}{(a-1)(a+1)}=\dfrac1{a-1}$.`, R`Ha $a=1$: $0\cdot x=2$, nincs megoldás.`, R`Ha $a=-1$: $0\cdot x=0$, minden valós szám megoldás.`],
      ans: R`$a\ne\pm1$: $x=\frac1{a-1}$; $a=1$: nincs megoldás; $a=-1$: minden $x\in\mathbb{R}$.` },
    { lvl: "emelt", title: "Háromismeretlenes rendszer",
      q: R`Oldd meg: $x+y+z=6$, $\ 2x-y+z=3$, $\ x+2y-z=2$.`,
      steps: [R`Első + harmadik: $2x+3y=8$ ($z$ kiesett).`, R`Második + harmadik: $3x+y=5$ ($z$ kiesett).`, R`$y=5-3x$, behelyettesítve: $2x+15-9x=8$, $x=1$, $y=2$.`, R`Az elsőből $z=6-1-2=3$.`, R`Ellenőrzés: $2-2+3=3$ ✓, $1+4-3=2$ ✓.`],
      ans: R`$x=1$, $y=2$, $z=3$` }
  ],
  mistakes: [
    R`Paraméteres egyenletnél a paraméterrel osztasz anélkül, hogy kikötnéd: nem nulla.`,
    R`Az egyenlő együtthatók módszerénél csak az egyik oldalt szorzod meg.`,
    R`Háromismeretlenes rendszernél két különböző ismeretlent ejtesz ki a két párban – akkor nem kapsz kétismeretlenes rendszert.`
  ],
  check: R`<p>Helyettesíts vissza minden eredeti egyenletbe – rendszernél mindegyikbe, nem csak abba, amelyikből visszaszámoltál. Paraméteresnél próbálj ki egy konkrét paraméterértéket.</p>`,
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
  summary: R`<ul><li>$ax=b$: $a\ne0$ → egy megoldás; $a=0$: $b=0$ → végtelen sok, $b\ne0$ → nincs.</li><li>Rendszer: behelyettesítés vagy egyenlő együtthatók; grafikusan egyenesek metszéspontja.</li><li>Paraméternél minden esetet külön vizsgálj.</li></ul>`,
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
    ["Teljes négyzetté alakítás", R`$x^2+px+q=\left(x+\frac p2\right)^2-\frac{p^2}4+q$. Így a csúcspont is leolvasható.`]
  ],
  method: R`<p><strong>A megoldóképlet levezetése (emelt, a szóbelin gyakran kérik):</strong></p><ol>
<li>Osszuk el $a$-val ($a\ne0$): $x^2+\frac bax+\frac ca=0$.</li>
<li>Teljes négyzetté alakítás: $\left(x+\frac b{2a}\right)^2-\frac{b^2}{4a^2}+\frac ca=0$, azaz $\left(x+\frac b{2a}\right)^2=\frac{b^2-4ac}{4a^2}$.</li>
<li>Ha $b^2-4ac<0$, a jobb oldal negatív, a bal nemnegatív – nincs valós megoldás.</li>
<li>Ha $b^2-4ac\ge0$: gyököt vonva $x+\frac b{2a}=\pm\frac{\sqrt{b^2-4ac}}{2a}$ (az $|2a|$ helyett írhatunk $2a$-t, mert a $\pm$ miatt mindegy).</li>
<li>Tehát $x_{1,2}=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$.</li></ol>
<p><strong>Viète igazolása:</strong> a két gyököt összeadva a gyökös tagok kiesnek: $\frac{-2b}{2a}=-\frac ba$; összeszorozva $\frac{b^2-(b^2-4ac)}{4a^2}=\frac ca$.</p>`,
  examples: [
    { lvl: "alap", title: "Megoldóképlet és gyöktényezős alak",
      q: R`Oldd meg: $2x^2-5x-3=0$, és írd fel a bal oldalt szorzat alakban.`,
      steps: [R`$a=2$, $b=-5$, $c=-3$; $D=25+24=49$.`, R`$x_{1,2}=\dfrac{5\pm7}4$: $x_1=3$, $x_2=-\frac12$.`, R`Gyöktényezős alak: $2(x-3)\left(x+\frac12\right)=(x-3)(2x+1)$.`],
      ans: R`$x_1=3$, $x_2=-\frac12$; $2x^2-5x-3=(x-3)(2x+1)$.` },
    { lvl: "alap", title: "Szöveges feladat",
      q: R`Egy téglalap területe $60\ \text{cm}^2$, kerülete $34$ cm. Mekkorák az oldalai?`,
      steps: [R`$a+b=17$, $ab=60$. Ebből $a(17-a)=60$, $a^2-17a+60=0$.`, R`$D=289-240=49$, $a=\frac{17\pm7}2$: $12$ vagy $5$.`, R`A másik oldal $5$ vagy $12$ – ugyanaz a téglalap.`],
      ans: R`5 cm és 12 cm.` },
    { lvl: "emelt", title: "Viète-formulák",
      q: R`A $2x^2-6x+1=0$ egyenlet gyökei $x_1,x_2$. Számítsd ki a gyökök kiszámítása nélkül: $x_1^2+x_2^2$ és $\frac1{x_1}+\frac1{x_2}$.`,
      steps: [R`$D=36-8>0$, tehát vannak valós gyökök.`, R`$x_1+x_2=3$, $x_1x_2=\frac12$.`, R`$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=9-1=8$.`, R`$\frac1{x_1}+\frac1{x_2}=\frac{x_1+x_2}{x_1x_2}=\dfrac3{\frac12}=6$.`],
      ans: R`$8$ és $6$.` },
    { lvl: "emelt", title: "Törtes egyenlet",
      q: R`Oldd meg: $\dfrac x{x-2}-\dfrac4{x+2}=\dfrac8{x^2-4}$.`,
      steps: [R`ÉT: $x\ne\pm2$. Közös nevező: $x^2-4$.`, R`$x(x+2)-4(x-2)=8$, $x^2-2x+8=8$, $x^2-2x=0$.`, R`$x(x-2)=0$: $x=0$ vagy $x=2$. A $2$ nincs az ÉT-ben.`, R`Ellenőrzés $x=0$: $0-2=-2$ és $\frac8{-4}=-2$. ✓`],
      ans: R`$x=0$` },
    { lvl: "emelt", title: "Paraméteres másodfokú egyenlet",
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
  check: R`<p>A gyököket helyettesítsd vissza, vagy ellenőrizz a Viète-formulákkal: a gyökök összege $-\frac ba$, szorzata $\frac ca$ kell legyen. A gyöktényezős alakot szorozd vissza.</p>`,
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
  summary: R`<ul><li>$D=b^2-4ac$ dönti el a valós gyökök számát.</li><li>$x_{1,2}=\frac{-b\pm\sqrt D}{2a}$; levezetése teljes négyzetté alakítással.</li><li>$ax^2+bx+c=a(x-x_1)(x-x_2)$.</li><li>Viète: $x_1+x_2=-\frac ba$, $x_1x_2=\frac ca$.</li><li>Paraméteresnél külön eset: $a=0$.</li></ul>`,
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
    ["Abszolútértékes egyenlet", R`Az abszolútérték definíciója szerint esetekre bontasz aszerint, hogy a belső kifejezés nemnegatív vagy negatív. Minden esetben a kapott megoldásnak az adott esethez tartozó tartományba kell esnie.`]
  ],
  method: R`<p><strong>Gyökös egyenlet biztos menete:</strong></p><ol>
<li>Kikötések: a gyök alatti kifejezés $\ge0$.</li>
<li>Különítsd el a gyököt az egyik oldalon. Ha a másik oldal ismeretlent tartalmaz, kösd ki, hogy $\ge0$.</li>
<li>Emelj négyzetre; ha még maradt gyök, különítsd el újra, és emelj ismét négyzetre.</li>
<li>Oldd meg, majd <strong>ellenőrizz az eredeti egyenletben</strong>.</li></ol>
<p><strong>Abszolútértékes egyenlet:</strong> keresd meg, hol vált előjelet minden abszolútérték belseje, ezek a pontok tartományokra bontják a számegyenest; minden tartományban hagyd el az abszolútértéket a megfelelő előjellel.</p>`,
  examples: [
    { lvl: "alap", title: "Bikvadratikus egyenlet",
      q: R`Oldd meg: $x^4-5x^2+4=0$.`,
      steps: [R`Legyen $t=x^2\ge0$: $t^2-5t+4=0$, $t=1$ vagy $t=4$.`, R`$x^2=1$: $x=\pm1$; $x^2=4$: $x=\pm2$.`],
      ans: R`$x\in\{-2;-1;1;2\}$` },
    { lvl: "alap", title: R`$\sqrt{x+b}=cx+d$ típus`,
      q: R`Oldd meg: $\sqrt{x+3}=x-3$.`,
      steps: [R`Kikötés: $x\ge-3$ és (mert a gyök nemnegatív) $x-3\ge0$, azaz $x\ge3$.`, R`Négyzetre emelve: $x+3=x^2-6x+9$, $x^2-7x+6=0$, $x=1$ vagy $x=6$.`, R`$x=1$ nem felel meg ($1<3$): $\sqrt4=2\ne-2$ – hamis gyök.`, R`$x=6$: $\sqrt9=3=6-3$. ✓`],
      ans: R`$x=6$` },
    { lvl: "emelt", title: "Két négyzetre emelés",
      q: R`Oldd meg: $\sqrt{2x+3}-\sqrt{x+1}=1$.`,
      steps: [R`Kikötés: $x\ge-1$.`, R`Rendezés: $\sqrt{2x+3}=1+\sqrt{x+1}$ (a jobb oldal pozitív, rendben).`, R`Négyzetre: $2x+3=1+2\sqrt{x+1}+x+1$, azaz $x+1=2\sqrt{x+1}$.`, R`Legyen $t=\sqrt{x+1}\ge0$: $t^2=2t$, $t=0$ vagy $t=2$, tehát $x=-1$ vagy $x=3$.`, R`Ellenőrzés: $x=-1$: $1-0=1$ ✓; $x=3$: $3-2=1$ ✓.`],
      ans: R`$x=-1$ és $x=3$.` },
    { lvl: "emelt", title: "Abszolútértékes egyenlet",
      q: R`Oldd meg: $|x-1|+|x+2|=5$.`,
      steps: [R`Töréspontok: $x=1$ és $x=-2$.`, R`$x\ge1$: $(x-1)+(x+2)=5$, $x=2$ (jó, $2\ge1$).`, R`$-2\le x<1$: $-(x-1)+(x+2)=3=5$ – ellentmondás, itt nincs megoldás.`, R`$x<-2$: $-(x-1)-(x+2)=5$, $-2x-1=5$, $x=-3$ (jó, $-3<-2$).`, R`Szemléletesen: a $1$-től és a $-2$-től mért távolságok összege 5; a két pont között ez mindig 3.`],
      ans: R`$x=-3$ és $x=2$.` },
    { lvl: "emelt", title: "Visszavezethető egyenlet",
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
  check: R`<p>Minden kapott megoldást az <strong>eredeti</strong> egyenletbe helyettesíts. Gyökös egyenletnél ez kötelező lépés, a javítókulcs pontot ad rá.</p>`,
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
  method: R`<p><strong>Exponenciális egyenlet – melyik módszer?</strong></p><ol>
<li>Közös alapra hozható? ($8=2^3$, $\frac1{9}=3^{-2}$, $\sqrt2=2^{1/2}$) → egyenlővé teszed a kitevőket.</li>
<li>Különböző kitevőjű, de azonos alapú tagok összege ($3^{x+1}+3^x$)? → emeld ki a legkisebb hatványt.</li>
<li>$a^{2x}$ és $a^x$ is szerepel? → új ismeretlen $t=a^x>0$.</li>
<li>Különböző alapok, nem hozhatók közös alapra? → vedd mindkét oldal logaritmusát.</li></ol>
<p><strong>Logaritmusos egyenletnél:</strong> kikötések → azonosságokkal egyetlen logaritmusra hozás mindkét oldalon → a definíció vagy a kölcsönös egyértelműség alkalmazása → ellenőrzés a kikötésekkel.</p>`,
  examples: [
    { lvl: "alap", title: "Kiemelés",
      q: R`Oldd meg: $3^{x+1}+3^x=108$.`,
      steps: [R`$3^{x+1}=3\cdot3^x$, tehát $3^x(3+1)=108$.`, R`$3^x=27=3^3$.`],
      ans: R`$x=3$` },
    { lvl: "alap", title: "Exponenciális folyamat",
      q: R`A szén-14 izotóp felezési ideje 5730 év. Mennyi idő alatt csökken a mennyisége az eredeti 30%-ára?`,
      steps: [R`Modell: $N(t)=N_0\cdot\left(\frac12\right)^{t/5730}$.`, R`Feltétel: $\left(\frac12\right)^{t/5730}=0{,}3$.`, R`Logaritmálva: $\frac t{5730}=\log_{0{,}5}0{,}3=\dfrac{\lg0{,}3}{\lg0{,}5}\approx1{,}737$.`, R`$t\approx5730\cdot1{,}737\approx9950$ év.`, R`Józan ész ellenőrzés: 1 felezési idő után 50%, 2 után 25% marad, a 30% a kettő között van, és $9950$ év tényleg $5730$ és $11\,460$ közé esik.`],
      ans: R`Kb. 9950 év alatt.` },
    { lvl: "emelt", title: "Új ismeretlen",
      q: R`Oldd meg: $4^x-3\cdot2^x-4=0$.`,
      steps: [R`$4^x=(2^x)^2$. Legyen $t=2^x>0$: $t^2-3t-4=0$.`, R`$t=4$ vagy $t=-1$. A $-1$ nem lehet, mert $2^x>0$.`, R`$2^x=4$, $x=2$.`],
      ans: R`$x=2$` },
    { lvl: "emelt", title: "Logaritmusos egyenlet",
      q: R`Oldd meg: $\log_2(x+1)+\log_2(x-1)=3$.`,
      steps: [R`Kikötés: $x+1>0$ és $x-1>0$, tehát $x>1$.`, R`Azonosság: $\log_2[(x+1)(x-1)]=3$, azaz $x^2-1=2^3=8$.`, R`$x=3$ vagy $x=-3$; a kikötés miatt csak $x=3$.`, R`Ellenőrzés: $\log_24+\log_22=2+1=3$. ✓`],
      ans: R`$x=3$` },
    { lvl: "emelt", title: "Exponenciális egyenletrendszer",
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
  summary: R`<ul><li>Közös alap → kitevők egyenlősége; kiemelés; új ismeretlen $t=a^x>0$; logaritmálás.</li><li>Logaritmusos egyenlet: kikötések először, ellenőrzés a végén.</li><li>Exponenciális folyamat: $N_0q^t$; felezési idő: $N_0\left(\frac12\right)^{t/T}$.</li></ul>`,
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
  method: R`<p><strong>Trigonometrikus egyenlet megoldása:</strong></p><ol>
<li>Ha több szögfüggvény szerepel, azonossággal hozd egyetlen szögfüggvényre (pl. $\sin^2x=1-\cos^2x$).</li>
<li>Ha egy szögfüggvény és a négyzete szerepel: új ismeretlen $t$, de $|t|\le1$ (szinusz, koszinusz esetén).</li>
<li>Ha szorzattá alakítható (pl. $\cos x$ kiemelhető), alakítsd szorzattá – ne ossz $\cos x$-szel!</li>
<li>Minden alapegyenletnél: egységkörön keresd meg az összes szöget egy perióduson belül, majd add hozzá a periódust.</li>
<li>Ha intervallum adott, válaszd ki a megfelelő $k$ értékeket.</li></ol>`,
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
  summary: R`<ul><li>$\sin x=a$: $\alpha+2k\pi$ és $\pi-\alpha+2k\pi$; $\cos x=a$: $\pm\alpha+2k\pi$; $\mathrm{tg}\,x=a$: $\alpha+k\pi$.</li><li>Egy szögfüggvényre hozd, új ismeretlen $|t|\le1$ feltétellel.</li><li>Ne ossz szögfüggvénnyel, emeld ki.</li></ul>`,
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
  method: R`<p><strong>Előjeltáblázatos módszer (törtes és szorzat alakú egyenlőtlenség):</strong></p><ol>
<li>Rendezd 0-ra: egyik oldalon egy tört vagy szorzat, a másikon 0.</li>
<li>Keresd meg minden tényező zérushelyét – ezek felosztják a számegyenest.</li>
<li>Minden tartományban határozd meg a tényezők előjelét, abból a szorzat/hányados előjelét.</li>
<li>Válaszd ki a kért előjelű tartományokat; a végpontoknál figyelj: a nevező zérushelye sosem lehet benne.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Másodfokú egyenlőtlenség",
      q: R`Oldd meg: $x^2-5x+6<0$.`,
      steps: [R`Zérushelyek: $x=2$, $x=3$.`, R`$a=1>0$, a parabola felfelé nyílik, a gyökök között negatív.`],
      ans: R`$2<x<3$, azaz $]2;3[$.` },
    { lvl: "emelt", title: "Törtes egyenlőtlenség",
      q: R`Oldd meg: $\dfrac{x-1}{x+2}\ge0$.`,
      steps: [R`Zérushelyek: számláló $x=1$, nevező $x=-2$ (ez sosem lehet megoldás).`, R`$x<-2$: $\frac{-}{-}>0$ ✓; $-2<x<1$: $\frac{-}{+}<0$; $x>1$: $\frac+{+}>0$ ✓; $x=1$: a tört 0 ✓.`],
      ans: R`$x<-2$ vagy $x\ge1$.` },
    { lvl: "emelt", title: "Négyzetgyökös egyenlőtlenség",
      q: R`Oldd meg: $\sqrt{x+2}>x$.`,
      steps: [R`ÉT: $x\ge-2$.`, R`Ha $x<0$: a bal oldal $\ge0>x$, tehát $[-2;0[$ minden eleme megoldás.`, R`Ha $x\ge0$: mindkét oldal nemnegatív, négyzetre emelhetünk (ekvivalens): $x+2>x^2$, $x^2-x-2<0$, $-1<x<2$; a feltétellel $[0;2[$.`, R`Összesítve: $[-2;2[$.`],
      ans: R`$-2\le x<2$` },
    { lvl: "emelt", title: "Logaritmusos és exponenciális",
      q: R`Oldd meg: (a) $\left(\frac12\right)^x>8$; (b) $\log_{\frac13}(x-1)\ge-2$.`,
      steps: [R`(a) $2^{-x}>2^3$; a $2^t$ növekvő, így $-x>3$, $x<-3$.`, R`(b) Kikötés: $x>1$. $-2=\log_{\frac13}9$. Az $\frac13$ alapú logaritmus csökkenő, ezért a reláció megfordul: $x-1\le9$, $x\le10$.`, R`(b) a kikötéssel: $1<x\le10$.`],
      ans: R`(a) $x<-3$; (b) $]1;10]$.` },
    { lvl: "emelt", title: "Trigonometrikus egyenlőtlenség",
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
  summary: R`<ul><li>Negatív számmal szorzás/osztás → reláció fordul.</li><li>Másodfokú: zérushelyek + parabola állása.</li><li>Törtes: előjeltáblázat, nevező zérushelye kizárva.</li><li>Exp./log.: $0<a<1$ alapnál fordul a reláció; log-nál kikötés.</li><li>Rendszer: metszet.</li></ul>`,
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
  method: R`<p><strong>A számtani és mértani közép közötti egyenlőtlenség bizonyítása (szóbelin gyakori!):</strong></p><ol>
<li>Legyen $a,b>0$. Kiindulunk egy biztosan igaz állításból: $(\sqrt a-\sqrt b)^2\ge0$.</li>
<li>Kifejtve: $a-2\sqrt{ab}+b\ge0$, azaz $a+b\ge2\sqrt{ab}$.</li>
<li>2-vel osztva: $\frac{a+b}2\ge\sqrt{ab}$.</li>
<li>Egyenlőség pontosan akkor van, ha $\sqrt a=\sqrt b$, vagyis $a=b$.</li></ol>
<p><strong>Szélsőérték-feladatnál:</strong> keresd a két pozitív mennyiséget, amelyek összege vagy szorzata állandó; írd fel az egyenlőtlenséget; és mutasd meg, hogy az egyenlőség (a szélsőérték) <em>meg is valósul</em> egy megengedett értéknél.</p>`,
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
  check: R`<p>Próbálj ki néhány értéket a szélsőérték közelében (pl. $x=1{,}5$; $2$; $2{,}5$): a minimumnál kisebbet nem szabad kapnod. A középértékeknél a sorrend mindig $H\le G\le A\le Q$.</p>`,
  practice: [
    { lvl: 1, q: R`Számítsd ki a 4 és a 9 számtani és mértani közepét.`, hints: [R`$G=\sqrt{36}$.`], sol: R`$A=6{,}5$, $G=6$.` },
    { lvl: 2, q: R`Bizonyítsd, hogy minden pozitív $x$-re $x+\dfrac1x\ge2$. Mikor van egyenlőség?`, hints: [R`$x\cdot\frac1x=1$ állandó.`],
      sol: R`$x+\frac1x\ge2\sqrt{x\cdot\frac1x}=2$. Egyenlőség $x=\frac1x$, azaz $x=1$ esetén.` },
    { lvl: 3, q: R`Egy $1\ \text{dm}^3$ térfogatú, négyzet alapú, felül nyitott dobozt készítünk. Mekkorák legyenek a méretei, hogy a legkevesebb anyag kelljen? (Használd a három tagra vonatkozó $\frac{u+v+w}3\ge\sqrt[3]{uvw}$ egyenlőtlenséget.)`,
      hints: [R`Alapél $a$, magasság $m$: $a^2m=1$, felszín $F=a^2+4am=a^2+\frac4a$.`, R`Írd fel: $a^2+\frac2a+\frac2a$ – három tag, szorzatuk állandó.`],
      sol: R`$F=a^2+\frac4a=a^2+\frac2a+\frac2a\ge3\sqrt[3]{a^2\cdot\frac2a\cdot\frac2a}=3\sqrt[3]4\approx4{,}76\ \text{dm}^2$. Egyenlőség: $a^2=\frac2a$, $a=\sqrt[3]2\approx1{,}26$ dm, $m=\frac1{a^2}=\frac{\sqrt[3]2}2\approx0{,}63$ dm. (Ellenőrizheted deriválással is.)` }
  ],
  summary: R`<ul><li>$H\le G\le A\le Q$, egyenlőség csak $a=b$ esetén.</li><li>$\frac{a+b}2\ge\sqrt{ab}$ bizonyítása: $(\sqrt a-\sqrt b)^2\ge0$.</li><li>Állandó összeg → maximális szorzat egyenlő tagoknál; állandó szorzat → minimális összeg egyenlő tagoknál.</li></ul>`,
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

