
/* Bővített tananyag – 3. témakör (3. rész): határérték és folytonosság, differenciálszámítás, függvényvizsgálat, integrálszámítás */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"hatarertek": {
  learn: {
    aims: [R`megérteni a végesben és végtelenben vett határérték, valamint a végtelen határérték szemléletes jelentését;`, R`$\frac00$ alakú határértéket szorzattá alakítással (vagy gyöktelenítéssel) kiszámolni;`, R`aszimptotákat határértékkel meghatározni;`, R`folytonosságot vizsgálni, akár paraméter meghatározásával.`],
    exam: R`Emelt szinten ritkán önálló feladat, de a deriválás és a függvényvizsgálat (aszimptoták, viselkedés a végtelenben) erre épül.`
  },
  plain: R`<p>A határérték azt írja le, <strong>mihez közelít</strong> a függvény értéke, ha $x$ egy adott számhoz (vagy a végtelenhez) közelít. Az, hogy maga a pont értelmezett-e, nem számít – csak a környezete.</p><p>Például $\frac{x^2-4}{x-2}$ az $x=2$-ben nem értelmezett (0-val osztanánk), de minden más helyen ugyanaz, mint $x+2$. Ezért ha $x$ a 2-höz közelít, a függvényérték a 4-hez közelít: a grafikon egy egyenes, amelyből egyetlen pont hiányzik.</p><p>Egy függvény <strong>folytonos</strong> egy pontban, ha ott a grafikonja „nem szakad meg”: a határérték megegyezik a függvényértékkel.</p>`,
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
    { lvl: "kozep", title: "Határérték gyöktelenítéssel",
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
    { lvl: "kozep", title: "Átlagsebesség és pillanatnyi sebesség",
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
    [R`Értelmezési tartomány`, R`<p>Polinomnál $\mathbb R$; szöveges feladatnál a változó lehetséges értékei.</p>`],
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
    { lvl: "kozep", title: "Integrál és terület különbsége",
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

