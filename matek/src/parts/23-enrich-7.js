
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

