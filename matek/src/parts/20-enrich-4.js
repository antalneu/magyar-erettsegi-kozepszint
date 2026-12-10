
/* Bővített tananyag – 2. témakör (2. rész): hatvány és gyök, logaritmus, algebrai kifejezések */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"hatvany-gyok": {
  learn: {
    aims: [R`a hatványt egész és racionális kitevőre értelmezni, és tudni, miért éppen így (permanencia elv);`, R`a hatványozás és a gyökvonás azonosságaival kifejezéseket egyszerűsíteni;`, R`gyökjel alól kihozni, gyökjel alá bevinni és a nevezőt gyökteleníteni;`, R`emelt szinten: az azonosságokat egész kitevőre, illetve a négyzetgyökre bizonyítani.`],
    exam: R`Az azonosságokra minden exponenciális, logaritmusos és gyökös egyenlet épül. A szóbelin az 5. tétel a hatványozásról szól, bizonyítással.`
  },
  plain: R`<p>A hatvány eredetileg ismételt szorzás: $2^3=2\cdot2\cdot2$. De mit jelentsen $2^0$, $2^{-3}$ vagy $2^{\frac12}$? Ezeket úgy definiáljuk, hogy a jól bevált szabályok (pl. $a^n\cdot a^m=a^{n+m}$) továbbra is igazak maradjanak – ez a <strong>permanencia elv</strong>.</p><p>Ebből jön, hogy $2^0=1$ (mert $\frac{2^3}{2^3}=1$), $2^{-3}=\frac1{2^3}$ (mert $2^{-3}\cdot2^3=2^0=1$), és $2^{\frac12}=\sqrt2$ (mert $\left(2^{\frac12}\right)^2=2^1$).</p><p>A gyökvonás a hatványozás „visszafelé” iránya: $\sqrt[n]a$ az a szám, amelynek $n$-edik hatványa $a$. Gyökös kifejezéseket általában úgy a legkönnyebb egyszerűsíteni, ha törtkitevős hatvánnyá írjuk őket.</p>`,
  notation: [[R`$a^n$`, R`hatvány: $a$ az alap, $n$ a kitevő`], [R`$a^{-n}$`, R`$\frac1{a^n}$ ($a\ne0$) – pozitív szám, ha $a>0$`], [R`$a^{\frac pq}$`, R`$\sqrt[q]{a^p}$ ($a>0$, $q\ge2$ egész)`], [R`$\sqrt[n]a$`, R`$n$-edik gyök; páros $n$-nél csak $a\ge0$-ra, és értéke $\ge0$`], [R`$|a|$`, R`abszolútérték; $\sqrt{a^2}=|a|$`]],
  choose: [
    [R`törtkitevő vagy negatív kitevő számértéke`, R`$a^{\frac pq}=\left(\sqrt[q]a\right)^p$, $a^{-n}=\frac1{a^n}$`, R`előbb a gyököt vond, aztán hatványozz – kisebb számokkal`],
    [R`több hatvány, különböző alapok`, R`közös prímalapra írás: $4=2^2$, $\frac18=2^{-3}$`, R`azonos alapú hatványok kitevői adódnak össze`],
    [R`gyökös kifejezés egyszerűsítése`, R`törtkitevős alak, kitevők összeadása`, R`$x>0$ kikötés`],
    [R`gyökös összeg, pl. $\sqrt{50}+\sqrt{18}$`, R`kihozatal a gyökjel alól: $\sqrt{25\cdot2}=5\sqrt2$`, R`csak azonos gyökös tagok vonhatók össze`],
    [R`gyök a nevezőben`, R`bővítés: $\sqrt a$-val vagy a konjugálttal ($\sqrt a\pm b$)`, R`$(x-y)(x+y)=x^2-y^2$`],
    [R`két gyökös szám összehasonlítása`, R`közös hatványra emelés (pozitív számoknál)`, R`a hatványozás pozitív számokon monoton`]
  ],
  notWhen: [R`Az azonosságok összegre nem érvényesek: $(a+b)^n\ne a^n+b^n$, $\sqrt{a+b}\ne\sqrt a+\sqrt b$.`, R`Törtkitevőt negatív alapra nem értelmezünk.`],
  steps: [
    [R`Írd át a gyököket törtkitevőre`, R`<p>$\sqrt x=x^{\frac12}$, $\sqrt[3]{x^2}=x^{\frac23}$, $\frac1{\sqrt x}=x^{-\frac12}$.</p>`],
    [R`Bonts prímhatványokra`, R`<p>A számokat írd ugyanazon prím hatványaként, amennyire lehet: $8=2^3$, $\frac1{27}=3^{-3}$.</p>`],
    [R`Használd az azonosságokat`, R`<p>Azonos alap szorzásánál a kitevők összeadódnak, osztásánál kivonódnak, hatvány hatványánál szorzódnak.</p>`],
    [R`Írd vissza a kért alakba`, R`<p>Ha gyökös alakot kérnek: $x^{\frac56}=\sqrt[6]{x^5}$. Ha pozitív kitevőt: $x^{-2}=\frac1{x^2}$.</p>`],
    [R`Ellenőrizz számpéldán`, R`<p>Helyettesíts egy kényelmes pozitív számot (pl. $x=64$) az eredeti és a kapott alakba.</p>`]
  ],
  exMeta: [
    { goal: R`Három törtkitevős hatvány értéke.`, data: R`$a^{\frac pq}=\left(\sqrt[q]a\right)^p$, $a^{-r}=\frac1{a^r}$.`, why: R`Előbb gyököt vonunk (kis számot kapunk), utána hatványozunk – így nem kell nagy számokkal számolni.`, check: R`$4^{\frac32}=8$, tehát $8^{\frac23}=4$ valóban: $4^3=64=8^2$ ✓.` },
    { goal: R`$a^na^m=a^{n+m}$ igazolása $n>0$, $m<0$ esetén.`, data: R`$a^{-k}=\frac1{a^k}$ definíció; a pozitív egész kitevős azonosságok már ismertek.`, why: R`A negatív kitevőt a definíció szerint törtté írjuk, és a pozitív kitevős esetre vezetjük vissza; három eset van aszerint, melyik kitevő nagyobb.`, check: R`$a=2$, $n=5$, $m=-2$: $32\cdot\frac14=8=2^3$ ✓.` },
    { goal: R`$\sqrt{ab}=\sqrt a\sqrt b$ igazolása $a,b\ge0$ esetén.`, data: R`A négyzetgyök definíciója: $\sqrt c$ az a nemnegatív szám, amelynek a négyzete $c$.`, why: R`A definíció két feltételt kér (nemnegatív, és a négyzete $ab$); ha mindkettő teljesül, a szám csak $\sqrt{ab}$ lehet.`, check: R`$\sqrt{4\cdot9}=6=2\cdot3$ ✓.` },
    { goal: R`A gyökös tört egyszerűbb alakja.`, data: R`$\sqrt[3]{x^2}=x^{\frac23}$, $\sqrt x=x^{\frac12}$, $\sqrt[6]x=x^{\frac16}$.`, why: R`Különböző gyökkitevőket törtkitevőkkel tudunk közös nevezőre hozni.`, check: R`$x=64$: $\frac{16\cdot8}{2}=64$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Gyökvonás azonosságai együtt",
      q: R`Számítsd ki számológép nélkül: $\left(\sqrt[3]{54}-\sqrt[3]{16}\right)\cdot\sqrt[3]4$.`,
      goal: R`A kifejezés pontos értéke.`,
      data: R`$\sqrt[3]a\cdot\sqrt[3]b=\sqrt[3]{ab}$ (nemnegatív $a,b$); $54\cdot4=216=6^3$, $16\cdot4=64=4^3$.`,
      why: R`Külön-külön a köbgyökök nem egészek, de a zárójel felbontása után a szorzatok teljes köbök lesznek.`,
      steps: [R`Bontsuk fel a zárójelet: $\sqrt[3]{54}\cdot\sqrt[3]4-\sqrt[3]{16}\cdot\sqrt[3]4$.`, R`Az azonosság szerint: $\sqrt[3]{216}-\sqrt[3]{64}$.`, R`$\sqrt[3]{216}=6$, mert $6^3=216$; $\sqrt[3]{64}=4$, mert $4^3=64$.`, R`Eredmény: $6-4=2$.`],
      check: R`Közelítő értékekkel: $(3{,}780-2{,}520)\cdot1{,}587\approx2{,}00$ ✓.`,
      ans: R`$2$` }
  ],
  mistakeWhy: [
    [R`$(a+b)^2=(a+b)(a+b)$, a kifejtésben a vegyes szorzatok ($2ab$) is megjelennek.`, R`Hatványazonosságot csak szorzatra és hányadosra használj.`],
    [R`A gyökvonás sem „bontható szét” összegre: $\sqrt{25}=5$, de $\sqrt9+\sqrt{16}=7$.`, R`Gyökös összeget csak kihozatallal és összevonással egyszerűsíts.`],
    [R`$\sqrt{\ }$ értéke mindig nemnegatív, míg $x$ lehet negatív: $\sqrt{(-3)^2}=3$.`, R`Írd $|x|$-nek, hacsak nincs kikötve, hogy $x\ge0$.`],
    [R`A negatív kitevő reciprokot jelent, nem negatív előjelet.`, R`$a^{-n}=\frac1{a^n}$ – pozitív alapnál pozitív szám.`],
    [R`Negatív alapnál a törtkitevő nem egyértelmű (pl. $\frac13=\frac26$ más eredményt adna).`, R`Páratlan gyököt negatív számból gyökjellel írj, ne törtkitevővel.`]
  ],
  sumTable: [[R`$a^0$, $a^{-n}$, $a^{p/q}$`, R`$1$; $\frac1{a^n}$; $\sqrt[q]{a^p}$`, R`$a\ne0$; $a>0$`], [R`azonos alap`, R`kitevők $+$, $-$, $\cdot$`, R`csak szorzat, hányados, hatvány`], [R`gyök a nevezőben`, R`bővítés (konjugált)`, R`–`], [R`$\sqrt{x^2}$`, R`$|x|$`, R`–`]],
  pMeta: [
    { t: 3, pts: 2, diag: [[R`Nem írtam a számokat 2 hatványaként.`, "modszer"], [R`A negatív kitevővel rosszul számoltam.`, "hibak"]] },
    { t: 3, pts: 3, diag: [[R`Nem tudtam kihozni a gyökjel alól.`, "peldak"], [R`Nem tudtam gyökteleníteni.`, "modszer"]] },
    { t: 3, pts: 3, diag: [[R`Nem jutott eszembe a konjugált.`, "modszer"], [R`A nevezőt rosszul szoroztam ki.`, "hibak"]] },
    { t: 4, pts: 4, diag: [[R`Nem tudtam, milyen hatványra emeljek.`, "modszer"], [R`Nem indokoltam, miért marad meg a sorrend.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Írd fel $2^x$ alakban: $\dfrac{4^3\cdot\sqrt8}{16^{-\frac12}}$.`,
      hints: [R`$4^3=2^6$, $\sqrt8=2^{\frac32}$, $16^{-\frac12}=2^{-2}$.`, R`Osztásnál a kitevők kivonódnak: $-(-2)=+2$.`],
      sol: R`$\dfrac{2^6\cdot2^{\frac32}}{2^{-2}}=2^{6+\frac32+2}=2^{\frac{19}2}$. Ellenőrzés: $2^{9{,}5}\approx724{,}08$ és $\frac{64\cdot2{,}828}{0{,}25}\approx724{,}08$ ✓.`,
      diag: [[R`Nem tudtam a gyököt hatványként felírni.`, "fogalmak"], [R`A negatív kitevős nevezővel rosszul osztottam.`, "hibak"]] },
    { lvl: 3, t: 5, pts: 4, q: R`Igazold, hogy $\sqrt{7+4\sqrt3}=2+\sqrt3$!`,
      hints: [R`Emeld négyzetre a jobb oldalt.`, R`A négyzetgyök definíciója szerint két dolgot kell ellenőrizni: a nemnegativitást és a négyzetet.`],
      sol: R`$(2+\sqrt3)^2=4+4\sqrt3+3=7+4\sqrt3$. Mivel $2+\sqrt3>0$, és a négyzete $7+4\sqrt3$, a négyzetgyök definíciója szerint $\sqrt{7+4\sqrt3}=2+\sqrt3$.`,
      diag: [[R`Nem tudtam, hogyan kezdjek hozzá.`, "modszer"], [R`Kihagytam, hogy a jobb oldal pozitív.`, "hibak"]] }
  ]
},

"logaritmus": {
  learn: {
    aims: [R`a logaritmust definiálni, és a definícióból egyszerű értékeket kiszámolni;`, R`tetszőleges alapú logaritmust számológéppel kiszámolni ($\lg$ és áttérés);`, R`a logaritmus azonosságaival kifejezéseket átalakítani;`, R`emelt szinten: az azonosságokat és az áttérés szabályát bizonyítani.`],
    exam: R`A logaritmus az exponenciális egyenletek („hány év alatt…”) eszköze, és önálló azonosságos feladatok is vannak. A szóbelin a 6. tétel.`
  },
  plain: R`<p>A logaritmus egy kérdésre adott válasz: <strong>„milyen kitevőre kell emelni az alapot, hogy a megadott számot kapjuk?”</strong> Például $\log_2 8=3$, mert $2^3=8$.</p><p>Mivel a logaritmus kitevő, a szabályai a hatványozás szabályaiból jönnek: szorzáskor a kitevők összeadódnak, ezért a szorzat logaritmusa a logaritmusok összege; hatványozáskor a kitevő szorzódik, ezért a hatvány logaritmusa szorzóként jön ki.</p><p>A számológépen általában csak $\lg$ (10-es alap) és $\ln$ van. Más alapú logaritmust áttéréssel számolunk: $\log_2 12=\frac{\lg12}{\lg2}$.</p>`,
  notation: [[R`$\log_ab$`, R`$a$ alapú logaritmus $b$: az a kitevő, amelyre $a^x=b$`], [R`$a$`, R`alap: $a>0$, $a\ne1$`], [R`$b$`, R`argumentum (amiből logaritmust veszünk): $b>0$`], [R`$\lg b$`, R`10-es alapú logaritmus`], [R`$\ln b$`, R`$e\approx2{,}718$ alapú (természetes) logaritmus`]],
  choose: [
    [R`„mennyi $\log_ab$?” egyszerű számokkal`, R`definíció: írd fel $b$-t $a$ hatványaként`, R`tört és gyök is lehet: $\frac19=3^{-2}$, $2=4^{\frac12}$`],
    [R`nem „szép” érték kell`, R`áttérés: $\log_ab=\frac{\lg b}{\lg a}$`, R`kerekíts a végén`],
    [R`logaritmusok összege, különbsége, szorzója`, R`azonosságok: összeg ↔ szorzat, különbség ↔ hányados, szorzó ↔ hatvány`, R`azonos alap kell`],
    [R`különböző alapú logaritmusok szorzata, hányadosa`, R`áttérés közös (pl. 10-es) alapra`, R`–`],
    [R`„hány jegyű” egy nagy hatvány`, R`$\lg$ egészrésze $+1$`, R`pozitív számra`]
  ],
  notWhen: [R`Az azonosságok összegre nem érvényesek: $\log(x+y)$ nem bontható.`, R`Negatív szám vagy 0 logaritmusa nem értelmezett.`],
  steps: [
    [R`Írd fel a feltételeket`, R`<p>Alap: $a>0$, $a\ne1$; argumentum: $b>0$. Ezek nélkül a kifejezés nem értelmes.</p>`],
    [R`Próbáld a definíciót`, R`<p>Ha $b$ az alap egy „szép” hatványa, közvetlenül leolvasható: $\log_{\frac12}8=-3$, mert $\left(\frac12\right)^{-3}=8$.</p>`],
    [R`Alakíts azonosságokkal`, R`<p>Ugyanazon alapú tagokat vonj össze: $\log_69+2\log_62=\log_6(9\cdot4)$. A szorzót előbb vidd fel kitevőbe.</p>`],
    [R`Térj át, ha kell`, R`<p>Különböző alapoknál vagy számológépes számolásnál: $\log_ab=\frac{\lg b}{\lg a}$.</p>`],
    [R`Ellenőrizz hatványozással`, R`<p>Ha $\log_ab=c$, akkor $a^c$-nek $b$-t kell adnia.</p>`]
  ],
  exMeta: [
    { goal: R`Négy logaritmus pontos értéke.`, data: R`$32=2^5$, $\frac19=3^{-2}$, $8=\left(\frac12\right)^{-3}$, $0{,}001=10^{-3}$.`, why: R`Mind a négy argumentum az alap egész kitevős hatványa, így a definícióból azonnal adódik a válasz.`, check: R`Visszahatványozva: $2^5=32$, $3^{-2}=\frac19$ stb. ✓.` },
    { goal: R`$\log_212$ négy tizedesjegyre.`, data: R`$\lg12\approx1{,}07918$, $\lg2\approx0{,}30103$.`, why: R`A 12 nem a 2 egész kitevős hatványa, ezért számológéppel, áttéréssel számolunk.`, check: R`$2^3=8<12<16=2^4$, tehát az eredmény 3 és 4 közé esik ✓.` },
    { goal: R`Két logaritmusos kifejezés értéke.`, data: R`Azonosságok; áttérés 10-es alapra.`, why: R`Az elsőben az alapok egyeznek, ezért összevonhatunk; a másodikban különböző alapok vannak, ezért közös alapra térünk át.`, check: R`$6^2=36$ ✓; számológéppel $\log_427\cdot\log_916\approx2{,}377\cdot1{,}262\approx3{,}00$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Számolás egyetlen ismert logaritmusból",
      q: R`Tudjuk, hogy $\lg2\approx0{,}3010$. Számítsd ki ennek segítségével $\lg5$, $\lg8$, $\lg0{,}25$ és $\log_25$ közelítő értékét!`,
      goal: R`Négy logaritmus értéke csak $\lg2$ felhasználásával.`,
      data: R`$5=\frac{10}2$, $8=2^3$, $0{,}25=2^{-2}$; $\lg10=1$.`,
      why: R`Az azonosságokkal minden szám, amely 2 és 10 hatványaiból szorzással, osztással felépül, visszavezethető $\lg2$-re.`,
      steps: [R`$\lg5=\lg\frac{10}2=\lg10-\lg2\approx1-0{,}3010=0{,}6990$.`, R`$\lg8=\lg2^3=3\lg2\approx0{,}9030$.`, R`$\lg0{,}25=\lg2^{-2}=-2\lg2\approx-0{,}6020$.`, R`$\log_25=\dfrac{\lg5}{\lg2}\approx\dfrac{0{,}6990}{0{,}3010}\approx2{,}322$.`],
      check: R`Számológéppel: $\lg5=0{,}69897$, $\log_25=2{,}3219$ ✓; és $2^{2{,}322}\approx5{,}00$ ✓.`,
      ans: R`$\lg5\approx0{,}699$; $\lg8\approx0{,}903$; $\lg0{,}25\approx-0{,}602$; $\log_25\approx2{,}322$.` }
  ],
  mistakeWhy: [
    [R`A szorzat logaritmusa bontható, mert $a^x\cdot a^y=a^{x+y}$; összegre nincs ilyen hatványazonosság.`, R`Az azonosságoknál mindig keresd a szorzatot vagy hányadost az argumentumban.`],
    [R`$\frac{\log_ax}{\log_ay}$ éppen az áttérési képlet, tehát $\log_yx$-et ad.`, R`Hányados logaritmusa: különbség. Logaritmusok hányadosa: áttérés.`],
    [R`$x^2>0$ negatív $x$-re is, de $\log_ax$ ott nem értelmes.`, R`Ha $x$ negatív is lehet: $\log_ax^2=2\log_a|x|$.`],
    [R`Ha nem teljesülnek a feltételek, a kifejezésnek nincs értéke, és az egyenleteknél hamis gyököket kaphatsz.`, R`Minden logaritmusnál írd fel: alap $>0$, $\ne1$; argumentum $>0$.`]
  ],
  sumTable: [[R`definíció`, R`$\log_ab=c\iff a^c=b$`, R`$a>0$, $a\ne1$, $b>0$`], [R`szorzat, hányados`, R`összeg, különbség`, R`azonos alap`], [R`hatvány`, R`$\log_ax^k=k\log_ax$`, R`$x>0$`], [R`áttérés`, R`$\frac{\lg b}{\lg a}$`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem tudtam a számot az alap hatványaként felírni.`, "fogalmak"]] },
    { t: 3, pts: 3, diag: [[R`A gyököt nem írtam hatványként.`, "peldak"], [R`Az azonosságok irányát összekevertem.`, "fogalmak"]] },
    { t: 6, pts: 5, diag: [[R`Nem jutott eszembe az áttérés.`, "modszer"], [R`Nem vettem észre, hogy a tagok kiejtik egymást.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Számítsd ki: (a) $\log_354-\log_32$; (b) $2^{\log_27+1}$.`,
      hints: [R`(a) Különbség → hányados logaritmusa.`, R`(b) $2^{x+1}=2^x\cdot2$, és $2^{\log_27}=7$.`],
      sol: R`(a) $\log_3\frac{54}2=\log_327=3$. (b) $2^{\log_27+1}=2^{\log_27}\cdot2=7\cdot2=14$.`,
      diag: [[R`Nem a hányados szabályát használtam.`, "fogalmak"], [R`Nem tudtam, mennyi $2^{\log_27}$.`, "fogalmak"]] },
    { lvl: 3, t: 4, pts: 4, q: R`Hány jegyű a $2^{100}$ (10-es számrendszerben)?`,
      hints: [R`Egy $N$ pozitív egész pontosan akkor $k$ jegyű, ha $10^{k-1}\le N<10^k$, azaz $k-1\le\lg N<k$.`, R`$\lg2^{100}=100\lg2$.`],
      sol: R`$\lg2^{100}=100\cdot\lg2\approx100\cdot0{,}30103=30{,}103$. Tehát $10^{30}\le2^{100}<10^{31}$, a szám 31 jegyű.`,
      diag: [[R`Nem tudtam, hogyan függ a jegyek száma a lg-től.`, "modszer"], [R`30 jegyűnek vettem (eggyel elszámoltam).`, "hibak"]] }
  ]
},

"algebrai-kifejezesek": {
  learn: {
    aims: [R`a nevezetes azonosságokat mindkét irányban (kifejtés és szorzattá alakítás) használni;`, R`algebrai kifejezéseket kiemeléssel, csoportosítással szorzattá alakítani;`, R`algebrai törtekkel számolni, kikötéssel együtt;`, R`emelt szinten: polinom fokát és rendezett alakját megadni, $a^n-b^n$ és $a^{2n+1}+b^{2n+1}$ szorzattá alakítását alkalmazni.`],
    exam: R`Ritkán önálló feladat, de szinte minden egyenletben, egyenlőtlenségben és függvényvizsgálatban szükség van rá. Egy elrontott előjel vagy egy kihagyott kikötés több pontba kerülhet.`
  },
  plain: R`<p>Az algebrai átalakítások célja, hogy egy kifejezést <strong>kezelhetőbb alakra</strong> hozzunk. A két irány:</p><ul><li><strong>kifejtés</strong> (zárójelbontás): szorzatból összeg – pl. $(x+3)^2=x^2+6x+9$;</li><li><strong>szorzattá alakítás</strong>: összegből szorzat – pl. $x^2-9=(x-3)(x+3)$.</li></ul><p>A szorzattá alakítás azért fontos, mert egy szorzat akkor és csak akkor 0, ha valamelyik tényezője 0 – így oldunk meg egyenleteket, és szorzat alakban egyszerűsíthetünk törteket. Összegből egyszerűsíteni soha nem szabad!</p>`,
  notation: [[R`$p(x)$`, R`polinom, pl. $3x^4-x+2$`], [R`$\deg p$`, R`a polinom foka: a legmagasabb nem nulla együtthatós tag kitevője`], [R`$a_n$`, R`főegyüttható (a legmagasabb fokú tag együtthatója)`], [R`kikötés`, R`azok az értékek, amelyeket a változó nem vehet fel (pl. a nevező nem 0)`]],
  choose: [
    [R`minden tagban van közös tényező`, R`kiemelés`, R`mindig ezzel kezdj`],
    [R`két négyzet különbsége`, R`$a^2-b^2=(a-b)(a+b)$`, R`négyzetek összegére ($a^2+b^2$) nincs valós felbontás`],
    [R`három tag: két négyzet és egy vegyes tag`, R`teljes négyzet: $a^2\pm2ab+b^2=(a\pm b)^2$`, R`a vegyes tag pontosan $2ab$ legyen`],
    [R`köbök összege vagy különbsége`, R`$a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)$`, R`–`],
    [R`négy tag`, R`csoportosítás párokba, majd közös tényező`, R`próbálj több párosítást`],
    [R`algebrai törtek összege`, R`közös nevező a nevezők szorzattá alakítása után`, R`kikötés: a nevezők nem 0`]
  ],
  notWhen: [R`Összegből nem lehet egyszerűsíteni: $\frac{x+3}{x+5}$ nem egyszerűsíthető.`],
  steps: [
    [R`Rendezd a kifejezést`, R`<p>Csökkenő hatványok szerint rendezve könnyebb észrevenni a mintákat.</p>`],
    [R`Emelj ki`, R`<p>Számot és változót is: $6x^3-9x^2=3x^2(2x-3)$.</p>`],
    [R`Keress nevezetes azonosságot`, R`<p>Két tag: különbség? köbök? Három tag: teljes négyzet? Ha nem, gyöktényezős alak a megoldóképletből.</p>`],
    [R`Törteknél: kikötés és közös nevező`, R`<p>Írd fel, mely értékeknél 0 a nevező, bontsd szorzattá a nevezőket, és a legkisebb közös többszöröst vedd közös nevezőnek.</p>`],
    [R`Ellenőrizz visszaszorzással`, R`<p>Vagy helyettesíts egy megengedett számot az eredeti és a kapott alakba.</p>`]
  ],
  exMeta: [
    { goal: R`A tört legegyszerűbb alakja.`, data: R`$x^2-9=(x-3)(x+3)$, $x^2+6x+9=(x+3)^2$.`, why: R`Csak közös tényezővel egyszerűsíthetünk, ezért előbb szorzattá alakítjuk a számlálót és a nevezőt.`, check: R`$x=2$: eredeti $\frac{-5}{25}=-\frac15$, egyszerűsített $\frac{-1}5$ ✓.` },
    { goal: R`A két tört különbsége egyszerűsített alakban.`, data: R`$x^2-1=(x-1)(x+1)$ a közös nevező.`, why: R`A második nevező tartalmazza az elsőt, így elég az első törtet bővíteni.`, check: R`$x=2$: $\frac21-\frac53=\frac13$, és $\frac1{2+1}=\frac13$ ✓.` },
    { goal: R`$6\mid7^{10}-1$ és $8\mid7^{10}-1$.`, data: R`$a^n-b^n=(a-b)(\dots)$, tehát $a-b\mid a^n-b^n$.`, why: R`Az azonosság szerint a különbség mindig osztható $a-b$-vel; a második részhez ügyesen választott alap ($49=7^2$) adja a 8-at.`, check: R`$7^{10}-1=282\,475\,248$, és ez osztható 48-cal ($=5\,884\,901\cdot48$) ✓.` },
    { goal: R`$x^5+32$ szorzattá alakítása.`, data: R`$32=2^5$; páratlan kitevőre $a^n+b^n$ osztható $(a+b)$-vel.`, why: R`Páratlan kitevős hatványok összegének felbontási képlete pontosan erre az esetre szól.`, check: R`$x=1$ helyettesítés: $33=3\cdot11$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Szorzattá alakítás csoportosítással",
      q: R`Alakítsd szorzattá: $x^3-2x^2-9x+18$. Milyen $x$ értékekre 0 a kifejezés?`,
      goal: R`Szorzat alak és a gyökök.`,
      data: R`Négy tag; az első kettőből $x^2$, a második kettőből $-9$ emelhető ki.`,
      why: R`Négytagú kifejezésnél a párokba csoportosítás gyakran közös tényezőt ad; utána a nevezetes azonosság befejezi a felbontást.`,
      steps: [R`$x^3-2x^2-9x+18=x^2(x-2)-9(x-2)$.`, R`Közös tényező $(x-2)$: $(x-2)(x^2-9)$.`, R`$x^2-9=(x-3)(x+3)$, így $(x-2)(x-3)(x+3)$.`, R`Szorzat akkor 0, ha valamelyik tényező 0: $x=2$, $x=3$ vagy $x=-3$.`],
      check: R`Visszaszorozva: $(x-2)(x^2-9)=x^3-9x-2x^2+18$ ✓; $x=3$: $27-18-27+18=0$ ✓.`,
      ans: R`$(x-2)(x-3)(x+3)$; a kifejezés $x\in\{-3;2;3\}$ esetén 0.` }
  ],
  mistakeWhy: [
    [R`$(a+b)^2=(a+b)(a+b)=a^2+ab+ba+b^2$.`, R`Bizonytalanság esetén szorozd ki tagonként.`],
    [R`Egyszerűsíteni csak a számláló és nevező egészét osztó tényezővel lehet; egy tag nem tényező.`, R`Előbb alakíts szorzattá, és csak azonos zárójeles tényezőt húzz ki.`],
    [R`A mínuszjel a teljes második számlálóra vonatkozik.`, R`Kivonás előtt tedd zárójelbe a második számlálót.`],
    [R`Az egyszerűsítés után eltűnhet a „veszélyes” tényező, de az eredeti kifejezés ott sem volt értelmezve.`, R`A kikötést az elején írd fel, és vidd végig a válaszig.`]
  ],
  sumTable: [[R`közös tényező`, R`kiemelés`, R`–`], [R`$a^2-b^2$`, R`$(a-b)(a+b)$`, R`–`], [R`$a^2\pm2ab+b^2$`, R`$(a\pm b)^2$`, R`–`], [R`$a^3\pm b^3$`, R`$(a\pm b)(a^2\mp ab+b^2)$`, R`–`], [R`négy tag`, R`csoportosítás`, R`–`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem emeltem ki először.`, "modszer"], [R`Nem ismertem fel a nevezetes azonosságot.`, "fogalmak"]] },
    { t: 3, pts: 3, diag: [[R`Nem tudtam a köbök különbségét felbontani.`, "fogalmak"], [R`Kihagytam a kikötést.`, "hibak"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam szorzattá alakítani.`, "peldak"], [R`Nem vizsgáltam az 5-ös maradékokat.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Egyszerűsítsd, és add meg a kikötést: $\dfrac{a^2-ab}{a^2-b^2}\cdot\dfrac{a+b}{a}$.`,
      hints: [R`$a^2-ab=a(a-b)$ és $a^2-b^2=(a-b)(a+b)$.`, R`A kikötéshez nézd meg mindkét nevezőt (és az egyszerűsített tényezőket is).`],
      sol: R`$\dfrac{a(a-b)}{(a-b)(a+b)}\cdot\dfrac{a+b}{a}=1$. Kikötés: $a\ne0$, $a\ne b$, $a\ne-b$ (különben valamelyik nevező 0).`,
      diag: [[R`Nem bontottam szorzattá a számlálót.`, "modszer"], [R`Hiányos lett a kikötés.`, "hibak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Bizonyítsd, hogy $2^{15}+1$ osztható 99-cel!`,
      hints: [R`$99=9\cdot11$, és ezek relatív prímek.`, R`$2^{15}+1=(2^3)^5+1=(2^5)^3+1$; páratlan kitevőre $a^n+b^n$ osztható $a+b$-vel.`, R`$2^3+1=9$ és $2^5+1=33$.`],
      sol: R`$2^{15}+1=(2^3)^5+1^5$, ami páratlan kitevő miatt osztható $2^3+1=9$-cel. Másrészt $2^{15}+1=(2^5)^3+1^3$, ami osztható $2^5+1=33$-mal, tehát 11-gyel is. Mivel $9$ és $11$ relatív prímek, a szám osztható $99$-cel. (Ellenőrzés: $2^{15}+1=32\,769=99\cdot331$.) Figyelem: $9\cdot33$-mal nem kell oszthatónak lennie, mert 9 és 33 nem relatív prímek.`,
      diag: [[R`Nem jutott eszembe a $2^{15}$ kétféle felírása.`, "modszer"], [R`Nem tudtam az $a^n+b^n$ felbontását.`, "fogalmak"], [R`9-et és 33-at szoroztam össze.`, "hibak"]] }
  ]
}

});
})();

