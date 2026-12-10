
/* Bővített tananyag – 2. témakör (4. rész): exponenciális és logaritmusos egyenletek, trigonometrikus egyenletek, egyenlőtlenségek, középértékek */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"exp-log-egyenletek": {
  learn: {
    aims: [R`exponenciális egyenletet közös alapra hozással, kiemeléssel, új ismeretlennel vagy logaritmálással megoldani;`, R`logaritmusos egyenletet kikötésekkel és ellenőrzéssel megoldani;`, R`exponenciális folyamatot (növekedés, bomlás, értékcsökkenés) $N_0q^t$ alakban felírni;`, R`„hány év alatt…” kérdésre logaritmussal válaszolni, a relációjel helyes kezelésével.`],
    exam: R`Az exponenciális folyamatok (kamat, népesség, bomlás) szinte minden évben előkerülnek közép- és emelt szinten is. Emelt szinten a logaritmusos egyenletnél a kikötés és az ellenőrzés külön pontot ér.`
  },
  plain: R`<p>Az exponenciális egyenletben az ismeretlen a <strong>kitevőben</strong> van. A legegyszerűbb, ha mindkét oldalt ugyanazon alap hatványaként írjuk fel – ekkor a kitevők egyenlők. Ha ez nem megy, mindkét oldal logaritmusát vesszük, és a kitevő „lejön” szorzóként.</p><p>Az <strong>exponenciális folyamatokban</strong> egy mennyiség egyenlő időközönként ugyanannyi<em>szorosára</em> változik: évi 3%-os növekedésnél minden évben $1{,}03$-szorosára. $t$ év után tehát $N_0\cdot1{,}03^t$ lesz. Felezési időnél minden $T$ idő alatt a felére csökken.</p><p>Logaritmusos egyenletnél azért kell kikötés, mert negatív számnak és a nullának nincs logaritmusa – az átalakítások során viszont ilyen „megoldások” is bejöhetnek.</p>`,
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
  plain: R`<p>A szögfüggvények <strong>periodikusak</strong>: a szinusz és a koszinusz $2\pi$ (360°) után, a tangens $\pi$ (180°) után ismétli magát. Ezért egy trigonometrikus egyenletnek általában végtelen sok megoldása van – elég egy perióduson belül megtalálni őket, és hozzáadni a periódus egész számú többszöröseit.</p><p>Egy perióduson belül a $\sin x=a$ egyenletnek (ha $|a|<1$) <strong>két</strong> megoldása van, mert az egységkörön két pontnak van ugyanakkora $y$ koordinátája: az egyik $\alpha$, a másik $\pi-\alpha$. Koszinusznál a két pont $x$ koordinátája egyezik: $\alpha$ és $-\alpha$.</p>`,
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
    { lvl: "kozep", title: "Kétszeres szög az argumentumban",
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
  plain: R`<p>Két szám „közepe” sokféleképpen értelmezhető. A <strong>számtani közép</strong> az átlag, a <strong>mértani közép</strong> az a szám, amelyet kétszer összeszorozva ugyanazt kapjuk, mint a két szám szorzatát (pl. egy téglalappal azonos területű négyzet oldala). A <strong>harmonikus közép</strong> az átlagsebességnél jön elő, a <strong>négyzetes közép</strong> a szórásnál.</p><p>A legfontosabb tény: a mértani közép soha nem nagyobb a számtaninál. Ebből jön a gyakorlati szabály: ha két pozitív szám <strong>összege rögzített</strong>, a szorzatuk akkor a legnagyobb, ha egyenlők – ezért a legnagyobb területű téglalap adott kerület mellett a négyzet.</p>`,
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
    { lvl: "kozep", title: "Átlagsebesség – a harmonikus közép",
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

