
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
  method: R`<p><strong>Inverzfüggvény meghatározása:</strong></p><ol>
<li>Ellenőrizd, hogy $f$ kölcsönösen egyértelmű (ha nem, szűkítsd le).</li>
<li>Írd fel: $y=f(x)$, és fejezd ki $x$-et $y$-nal.</li>
<li>Cseréld fel a betűket: $f^{-1}(x)=\dots$</li>
<li>$D_{f^{-1}}=R_f$ és $R_{f^{-1}}=D_f$.</li>
<li>Ellenőrzés: $f(f^{-1}(x))=x$.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Szöveges függvény",
      q: R`Egy taxi alapdíja 1000 Ft, és kilométerenként 450 Ft-ot számol. Írd fel a fizetendő összeget a megtett út függvényében! Hány km-t utazott, aki 6400 Ft-ot fizetett?`,
      steps: [R`$f(x)=1000+450x$, $x\ge0$ (km).`, R`$f(x)=6400$: $450x=5400$, $x=12$.`],
      ans: R`$f(x)=450x+1000$; 12 km-t.` },
    { lvl: "emelt", title: "Inverz",
      q: R`Határozd meg $f(x)=2x-3$ ($x\in\mathbb{R}$) és $g(x)=x^2+1$ ($x\ge0$) inverzét.`,
      steps: [R`$y=2x-3\Rightarrow x=\frac{y+3}2$, tehát $f^{-1}(x)=\frac{x+3}2$, $x\in\mathbb{R}$.`, R`$g$ a $[0;\infty[$-en szigorúan nő, így kölcsönösen egyértelmű, $R_g=[1;\infty[$.`, R`$y=x^2+1\Rightarrow x=\sqrt{y-1}$ (mert $x\ge0$). $g^{-1}(x)=\sqrt{x-1}$, $x\ge1$.`, R`Ellenőrzés: $g(g^{-1}(x))=(x-1)+1=x$. ✓`],
      ans: R`$f^{-1}(x)=\frac{x+3}2$; $g^{-1}(x)=\sqrt{x-1}$, $x\ge1$.` },
    { lvl: "emelt", title: "Összetett függvény",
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
  summary: R`<ul><li>Függvény: az ÉT minden eleméhez pontosan egy érték.</li><li>Kölcsönösen egyértelmű → van inverz; grafikonja tükörkép az $y=x$-re.</li><li>$(f\circ g)(x)=f(g(x))$, a sorrend számít.</li><li>Leszűkítéssel nem kölcsönösen egyértelmű függvényből is képezhető inverz.</li></ul>`,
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
  method: R`<p><strong>Függvény jellemzésének szempontjai – mindig ebben a sorrendben haladj:</strong></p><ol>
<li>Értelmezési tartomány.</li><li>Értékkészlet.</li><li>Zérushely(ek).</li><li>Monotonitás (hol nő, hol csökken).</li><li>Szélsőérték (hely és érték).</li><li>Emelt: paritás, periodicitás, korlátosság, konvexitás.</li></ol>
<p>Ábrázolásnál keress jellemző pontokat (tengelymetszetek, csúcs, $(0;1)$, $(1;0)$), és ügyelj az aszimptotákra.</p>`,
  examples: [
    { lvl: "alap", title: "Másodfokú függvény jellemzése",
      q: R`Jellemezd az $f(x)=x^2-4x+3$ függvényt!`,
      steps: [R`Teljes négyzet: $f(x)=(x-2)^2-1$. Csúcs: $(2;-1)$.`, R`$D=\mathbb{R}$; $R=[-1;\infty[$.`, R`Zérushelyek: $(x-2)^2=1$, $x=1$ és $x=3$.`, R`$]-\infty;2]$-n szigorúan csökken, $[2;\infty[$-en szigorúan nő.`, R`Minimum: $x=2$-ben, értéke $-1$. Nincs maximuma.`],
      ans: R`Csúcs $(2;-1)$, zérushelyek $1$ és $3$, $R_f=[-1;\infty[$.` },
    { lvl: "emelt", title: "Logaritmusfüggvény",
      q: R`Jellemezd az $f(x)=\log_{\frac12}x$ függvényt, és add meg, hol pozitív!`,
      steps: [R`$D=]0;\infty[$, $R=\mathbb{R}$, zérushely $x=1$.`, R`Az alap $\frac12<1$, ezért szigorúan csökkenő.`, R`Így $f(x)>0\iff x<1$, azaz $0<x<1$.`, R`Nincs szélsőértéke, nem korlátos, konvex.`],
      ans: R`Szigorúan csökkenő, $0<x<1$ esetén pozitív.` },
    { lvl: "emelt", title: "Összetett függvény képzése",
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
    ["Sorrend (emelt)", R`$c\cdot f(x+b)+d$ esetén: 1. eltolás vízszintesen ($-b$), 2. nyújtás $c$-vel, 3. eltolás függőlegesen ($d$). Belülről kifelé haladj!`]
  ],
  method: R`<p><strong>Ábrázolás lépésenként, pl. $g(x)=-2\sqrt{x+1}+3$:</strong></p><ol>
<li>Azonosítsd az alapfüggvényt: $\sqrt x$.</li>
<li>„Belső” transzformációk ($x$-re hatnak): $x+1$ → balra 1-gyel.</li>
<li>„Külső” transzformációk az értékre: $\cdot(-2)$ → kétszeres nyújtás és tükrözés az $x$-tengelyre; $+3$ → fel 3-mal.</li>
<li>Kövess végig egy-két jellemző pontot: $(0;0)\to(-1;0)\to(-1;0)\to(-1;3)$; $(1;1)\to(0;1)\to(0;-2)\to(0;1)$.</li>
<li>Olvasd le az új tulajdonságokat: $D=[-1;\infty[$, $R=]-\infty;3]$, szigorúan csökken.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Másodfokú transzformált",
      q: R`Ábrázold és jellemezd: $f(x)=2(x-1)^2-3$.`,
      steps: [R`Alapfüggvény $x^2$, jobbra 1-gyel, kétszeres nyújtás, le 3-mal.`, R`Csúcs: $(1;-3)$; minimum $-3$; $R=[-3;\infty[$.`, R`Zérushelyek: $(x-1)^2=1{,}5$, $x=1\pm\sqrt{1{,}5}\approx1\pm1{,}22$.`],
      ans: R`Csúcs $(1;-3)$, felfelé nyíló, „karcsúbb” parabola.` },
    { lvl: "alap", title: "Abszolútérték",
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
  summary: R`<ul><li>Külső (érték) transzformációk: $+d$ fel, $\cdot c$ nyújtás, $|\cdot|$ felfelé tükrözés.</li><li>Belső ($x$-re ható): $x+b$ → eltolás $-b$-vel, $ax$ → zsugorítás $\frac1{|a|}$-szorosra.</li><li>Kövess végig jellemző pontokat.</li></ul>`,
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
  method: R`<p><strong>Másodfokú szélsőérték-feladat (pl. legnagyobb terület):</strong></p><ol>
<li>Válassz változót ($x$), és írd fel a vizsgált mennyiséget $x$ függvényeként.</li>
<li>Add meg az $x$ lehetséges értékeit (ÉT a feladat szövegéből).</li>
<li>Hozd teljes négyzetes alakra vagy számold ki a csúcsot: $x_0=-\frac b{2a}$.</li>
<li>Ellenőrizd, hogy $x_0$ benne van-e az ÉT-ben; ha nincs, a szélsőérték a tartomány szélén van.</li>
<li>Válaszolj a kérdésre (méretek és a szélsőérték is).</li></ol>`,
  examples: [
    { lvl: "alap", title: "Grafikon alapján",
      q: R`Jellemezd a $[-3;3]$-on értelmezett $f(x)=x^2-2|x|$ függvényt.`,
      steps: [R`$x\ge0$: $x^2-2x=(x-1)^2-1$; $x<0$: $(x+1)^2-1$.`, R`Zérushelyek: $-2$, $0$, $2$.`, R`Minimum $-1$ az $x=\pm1$ helyeken; maximum $f(\pm3)=3$; helyi maximum $f(0)=0$.`, R`Csökken $[-3;-1]$-en és $[0;1]$-en, nő $[-1;0]$-n és $[1;3]$-on. $R=[-1;3]$.`],
      ans: R`$R=[-1;3]$, min. $-1$ ($x=\pm1$), max. $3$ ($x=\pm3$).` },
    { lvl: "emelt", title: "Paritás",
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
  summary: R`<ul><li>Jellemzés: ÉT, ÉK, zérushely, monotonitás, szélsőérték; emelten paritás, periodicitás, korlátosság, konvexitás.</li><li>Páros: $f(-x)=f(x)$; páratlan: $f(-x)=-f(x)$.</li><li>Másodfokú szélsőérték: csúcspont, ellenőrizd az ÉT-t.</li></ul>`,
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
  method: R`<p><strong>Tört alakú sorozat határértéke:</strong></p><ol>
<li>Oszd el a számlálót és a nevezőt $n$ legmagasabb, a nevezőben szereplő hatványával.</li>
<li>Használd: $\frac1n\to0$, $\frac1{n^2}\to0$.</li>
<li>Alkalmazd a határérték-tételeket.</li></ol>
<p><strong>Konvergencia igazolása definícióval:</strong> számold ki $|a_n-A|$-t, oldd meg a $|a_n-A|<\varepsilon$ egyenlőtlenséget $n$-re, és add meg a küszöbindexet.</p>`,
  examples: [
    { lvl: "alap", title: "Rekurzív sorozat",
      q: R`$a_1=2$, $a_{n+1}=3a_n-1$. Írd fel az első öt tagot!`,
      steps: [R`$a_2=5$, $a_3=14$, $a_4=41$, $a_5=122$.`],
      ans: R`$2;5;14;41;122$` },
    { lvl: "emelt", title: "Monotonitás, korlátosság, határérték",
      q: R`Vizsgáld az $a_n=\dfrac{2n+1}{n+1}$ sorozatot!`,
      steps: [R`Átalakítás: $a_n=\dfrac{2(n+1)-1}{n+1}=2-\dfrac1{n+1}$.`, R`$\frac1{n+1}$ szigorúan csökken, tehát $a_n$ szigorúan nő.`, R`Korlátok: $a_1=1{,}5$ a legkisebb, és $a_n<2$ minden $n$-re: $1{,}5\le a_n<2$.`, R`Határérték: $\frac1{n+1}\to0$, tehát $a_n\to2$.`, R`Definícióval: $|a_n-2|=\frac1{n+1}<\varepsilon\iff n>\frac1\varepsilon-1$. Pl. $\varepsilon=0{,}01$: $N=99$.`],
      ans: R`Szigorúan növő, korlátos, határértéke 2.` },
    { lvl: "emelt", title: "Határérték-tételek",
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
  method: R`<p><strong>Az összegképletek bizonyítása (szóbelin és írásbelin is):</strong></p><ol>
<li><strong>Számtani</strong> – Gauss-ötlet: írd fel $S_n$-t kétszer, egyszer növekvő, egyszer csökkenő sorrendben, és add össze a kettőt tagonként. Minden pár összege $a_1+a_n$ (mert $a_k+a_{n+1-k}=2a_1+(n-1)d$), $n$ pár van: $2S_n=n(a_1+a_n)$.</li>
<li><strong>Mértani</strong>: $S_n=a_1+a_1q+\dots+a_1q^{n-1}$. Szorozd $q$-val: $qS_n=a_1q+\dots+a_1q^n$. Kivonva: $qS_n-S_n=a_1q^n-a_1$, így $q\ne1$ esetén $S_n=a_1\frac{q^n-1}{q-1}$.</li></ol>
<p><strong>Feladatmegoldásnál:</strong> írj fel mindent $a_1$ és $d$ (vagy $q$) segítségével, így két ismeretlenes egyenletrendszert kapsz.</p>`,
  examples: [
    { lvl: "alap", title: "Számtani sorozat",
      q: R`Egy számtani sorozat első tagja 3, differenciája 4. Mennyi a 20. tag és az első 20 tag összege?`,
      steps: [R`$a_{20}=3+19\cdot4=79$.`, R`$S_{20}=\frac{3+79}2\cdot20=820$.`],
      ans: R`$a_{20}=79$, $S_{20}=820$.` },
    { lvl: "alap", title: "Mértani sorozat",
      q: R`Egy mértani sorozat első tagja 2, hányadosa 3. Mennyi a 6. tag és az első 6 tag összege?`,
      steps: [R`$a_6=2\cdot3^5=486$.`, R`$S_6=2\cdot\frac{3^6-1}{3-1}=729-1=728$.`, R`Ellenőrzés: $2+6+18+54+162+486=728$. ✓`],
      ans: R`$a_6=486$, $S_6=728$.` },
    { lvl: "emelt", title: "Egyenletrendszer $a_1$-re és $d$-re",
      q: R`Egy számtani sorozat 5. tagja 17, első 10 tagjának összege 185. Add meg az első tagot és a differenciát!`,
      steps: [R`$a_1+4d=17$ és $\frac{2a_1+9d}2\cdot10=185$, azaz $2a_1+9d=37$.`, R`Az első kétszeresét kivonva: $d=3$, $a_1=5$.`],
      ans: R`$a_1=5$, $d=3$.` },
    { lvl: "emelt", title: "Számtani és mértani együtt",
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
  summary: R`<ul><li>Számtani: $a_n=a_1+(n-1)d$, $S_n=\frac{a_1+a_n}2n$.</li><li>Mértani: $a_n=a_1q^{n-1}$, $S_n=a_1\frac{q^n-1}{q-1}$ ($q\ne1$).</li><li>Bizonyítás: Gauss-féle párosítás, illetve $qS_n-S_n$.</li><li>Feladatnál mindent $a_1$-gyel és $d$-vel/$q$-val fejezz ki.</li></ul>`,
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
  method: R`<ol><li>Azonosítsd az első tagot ($a_1$) és a hányadost ($q$) – ehhez osszd el a második tagot az elsővel.</li><li>Ellenőrizd: $|q|<1$?</li><li>Alkalmazd: $S=\frac{a_1}{1-q}$.</li><li>Geometriai feladatnál figyelj, hogy a sor az első alakzattól vagy csak a másodiktól indul.</li></ol>`,
  examples: [
    { lvl: "emelt", title: "Szakaszos tizedestört",
      q: R`Írd fel törtként a $0{,}\dot3$ és a $0{,}\dot1\dot2$ számot végtelen mértani sor segítségével.`,
      steps: [R`$0{,}333\dots=0{,}3+0{,}03+0{,}003+\dots$, $a_1=0{,}3$, $q=0{,}1$: $\frac{0{,}3}{0{,}9}=\frac13$.`, R`$0{,}1212\dots=0{,}12+0{,}0012+\dots$, $a_1=0{,}12$, $q=0{,}01$: $\frac{0{,}12}{0{,}99}=\frac{12}{99}=\frac4{33}$.`],
      ans: R`$\frac13$ és $\frac4{33}$.` },
    { lvl: "emelt", title: "Pattogó labda",
      q: R`Egy labdát 2 m magasról ejtünk le; minden pattanás után az előző magasság $\frac34$-ére emelkedik. Összesen mekkora utat tesz meg (elméletileg)?`,
      steps: [R`Lefelé először 2 m. Utána minden pattanás fel és le is: $2\cdot(1{,}5+1{,}125+\dots)$.`, R`A zárójelben végtelen mértani sor: $a_1=1{,}5$, $q=0{,}75$: összege $\frac{1{,}5}{0{,}25}=6$.`, R`Összesen: $2+2\cdot6=14$ m.`],
      ans: R`14 m.` },
    { lvl: "emelt", title: "Egymásba írt négyzetek",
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
  summary: R`<ul><li>Konvergens, ha $|q|<1$; összege $\frac{a_1}{1-q}$.</li><li>A sor összege a részletösszegek határértéke.</li></ul>`,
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
  method: R`<p><strong>Pénzügyi feladat menete:</strong></p><ol>
<li>Rajzolj időtengelyt: mikor, mennyit fizetnek be vagy ki.</li>
<li>Határozd meg a periódust (év, hónap) és a periódusonkénti kamattényezőt (havi kamatnál $q=1+\frac p{100}$ a havi kamatlábbal!).</li>
<li>Minden összeget vigyél ugyanarra az időpontra (általában a végére) $q$ megfelelő hatványával.</li>
<li>A mértani sorozat összegképletével add össze.</li>
<li>Ismeretlen kitevőnél ($n$) logaritmálj.</li></ol>`,
  examples: [
    { lvl: "alap", title: "Kamatos kamat",
      q: R`1 000 000 Ft-ot évi 4%-os kamatos kamatra teszünk. Mennyi lesz 5 év múlva? Hány év alatt nő 1,5 millióra?`,
      steps: [R`$t_5=1\,000\,000\cdot1{,}04^5\approx1\,216\,653$ Ft.`, R`$1{,}04^n=1{,}5$, $n=\frac{\lg1{,}5}{\lg1{,}04}\approx10{,}34$.`, R`Tehát a 11. év végére haladja meg (a kamatot évente írják jóvá).`],
      ans: R`$\approx1\,216\,653$ Ft; 11 év.` },
    { lvl: "alap", title: "Gyűjtőjáradék",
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
  summary: R`<ul><li>Kamatos kamat: $t_0q^n$.</li><li>Gyűjtőjáradék (év eleji befizetés): $aq\frac{q^n-1}{q-1}$.</li><li>Törlesztőrészlet: $r=H\frac{q^n(q-1)}{q^n-1}$.</li><li>Időtengely + mindent egy időpontra vigyél.</li></ul>`,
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
  method: R`<ol><li>Próbáld behelyettesíteni $a$-t. Ha értelmes számot kapsz és a függvény ott folytonos, az a határérték.</li><li>Ha $\frac00$ alakot kapsz: alakítsd szorzattá és egyszerűsíts.</li><li>Végtelenben: oszd el a legmagasabb hatvánnyal (mint sorozatoknál).</li><li>Ha $\frac c0$ ($c\ne0$): vizsgáld az egyoldali határértékeket ($\pm\infty$).</li></ol>`,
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
  summary: R`<ul><li>Határérték: mihez közelít $f(x)$, ha $x\to a$ (az $a$-beli érték nem számít).</li><li>$\frac00$ → szorzattá alakítás.</li><li>Folytonos: $\lim_{x\to a}f(x)=f(a)$.</li><li>Aszimptoták: vízszintes ($x\to\pm\infty$), függőleges (végtelen határérték).</li></ul>`,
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
  method: R`<p><strong>$(x^n)'=nx^{n-1}$ bizonyítása ($n\in\mathbb{N}^+$):</strong></p><ol>
<li>Differenciahányados: $\dfrac{x^n-a^n}{x-a}$.</li>
<li>Az $x^n-a^n=(x-a)(x^{n-1}+x^{n-2}a+\dots+xa^{n-2}+a^{n-1})$ azonossággal egyszerűsítve ($x\ne a$): $x^{n-1}+x^{n-2}a+\dots+a^{n-1}$.</li>
<li>$x\to a$ esetén mind az $n$ tag $a^{n-1}$-hez tart.</li>
<li>Tehát $f'(a)=na^{n-1}$.</li></ol>
<p><strong>Deriválás a gyakorlatban:</strong> bontsd a függvényt összegre, szorzatra, hányadosra, összetett függvényre, és alkalmazd a megfelelő szabályt.</p>`,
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
  summary: R`<ul><li>$f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$ – az érintő meredeksége.</li><li>Szorzat: $f'g+fg'$; hányados: $\frac{f'g-fg'}{g^2}$; lánc: $f'(g(x))g'(x)$.</li><li>$(x^n)'=nx^{n-1}$, $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$.</li></ul>`,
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
  method: R`<p><strong>Polinomfüggvény teljes vizsgálata:</strong></p><ol>
<li>ÉT (polinomnál $\mathbb{R}$), zérushelyek (ha meghatározhatók), határérték $\pm\infty$-ben.</li>
<li>$f'(x)$ és zérushelyei.</li>
<li>Táblázat: $f'$ előjele a zérushelyek közötti intervallumokon → monotonitás, szélsőértékek (hely és érték!).</li>
<li>$f''(x)$ előjele → konvexitás, inflexiós pont.</li>
<li>Vázlatos grafikon a táblázat alapján.</li></ol>
<p><strong>Szélsőérték-feladat:</strong> célfüggvény felírása egy változóval → ÉT → derivált zérushelye → ellenőrzés (előjelváltás vagy $f''$) → válasz.</p>`,
  examples: [
    { lvl: "emelt", title: "Érintő",
      q: R`Írd fel az $f(x)=x^3-3x^2+2$ grafikonjához az $x=1$ pontban húzott érintő egyenletét!`,
      steps: [R`$f(1)=0$.`, R`$f'(x)=3x^2-6x$, $f'(1)=-3$.`, R`$y-0=-3(x-1)$, azaz $y=-3x+3$.`],
      ans: R`$y=-3x+3$` },
    { lvl: "emelt", title: "Függvényvizsgálat",
      q: R`Vizsgáld az $f(x)=x^3-3x+1$ függvényt!`,
      steps: [R`$f'(x)=3x^2-3=3(x-1)(x+1)$, zérushelyei $\pm1$.`, R`$x<-1$: $f'>0$, nő; $-1<x<1$: $f'<0$, csökken; $x>1$: $f'>0$, nő.`, R`Helyi maximum: $x=-1$, $f(-1)=3$. Helyi minimum: $x=1$, $f(1)=-1$.`, R`$f''(x)=6x$: $x<0$ konkáv, $x>0$ konvex; inflexiós pont $(0;1)$.`, R`$\lim_{x\to\infty}f(x)=\infty$, $\lim_{x\to-\infty}f(x)=-\infty$, ezért nincs abszolút szélsőérték. Három zérushelye van (a helyi max. pozitív, a helyi min. negatív).`],
      ans: R`Helyi max. $(-1;3)$, helyi min. $(1;-1)$, inflexió $(0;1)$.` },
    { lvl: "emelt", title: "Doboz térfogata",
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
  summary: R`<ul><li>Érintő: $y-f(a)=f'(a)(x-a)$.</li><li>$f'>0$: nő; $f'<0$: csökken; előjelváltás: szélsőérték.</li><li>$f''>0$: konvex; $f''<0$: konkáv.</li><li>Szélsőérték-feladat: célfüggvény, ÉT, derivált, ellenőrzés, válasz.</li></ul>`,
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
  method: R`<p><strong>Területszámítás integrállal:</strong></p><ol>
<li>Rajzold fel a görbét (görbéket), keresd meg a metszéspontokat (határok).</li>
<li>Nézd meg, hol van a görbe az $x$-tengely felett és alatt – ahol alatta van, az integrál negatív, a területhez az abszolútértéke kell.</li>
<li>Két görbe közti terület: $\int_a^b(\text{felső}-\text{alsó})\,dx$.</li>
<li>Keress primitív függvényt, alkalmazd a Newton–Leibniz-tételt.</li></ol>`,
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
  summary: R`<ul><li>Határozott integrál: az alsó és felső közelítő összegek közös határértéke.</li><li>Newton–Leibniz: $\int_a^bf=F(b)-F(a)$.</li><li>Tengely alatti rész negatív előjellel számít.</li><li>Két görbe: $\int(\text{felső}-\text{alsó})$.</li></ul>`,
  cards: [[R`Newton–Leibniz-tétel`, R`$\int_a^bf(x)\,dx=F(b)-F(a)$, ahol $F'=f$`], [R`$\int x^n\,dx$`, R`$\frac{x^{n+1}}{n+1}+C$ ($n\ne-1$)`], [R`$\int\sin x\,dx$, $\int\cos x\,dx$`, R`$-\cos x+C$; $\sin x+C$`], [R`Primitív függvény`, R`$F$, amelyre $F'=f$.`]],
  selfcheck: [[R`Hány primitív függvénye van egy függvénynek?`, R`Végtelen sok, amelyek egy konstansban különböznek ($F+C$).`], [R`Mennyi $\int_{-1}^1x^3\,dx$, és miért?`, R`0, mert $x^3$ páratlan, a két rész kiegyenlíti egymást.`]],
  links: [["derivalt","A primitív függvény a derivált megfordítása."],["terulet","Területszámítás elemi úton."],["alapfuggvenyek","Az integrálandó függvények grafikonja."]]
}

);
})();

