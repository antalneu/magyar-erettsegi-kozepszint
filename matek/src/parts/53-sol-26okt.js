
/* 2026. október – megoldások. Gondolatmenet és részpontok: hivatalos javítási-értékelési útmutató
   (e_mat_26okt_ut.pdf); a megfogalmazás saját. */
(function () {
const R = String.raw;
(window.EXAM_SOL = window.EXAM_SOL || {})["26okt"] = {
"1a": R`<p>A hatványozás azonosságaival: $(2^x)^2-10\cdot\dfrac{2^x}2=24$. <span class="pt">1 pont</span></p>
<p>Legyen $a=2^x$ ($a>0$): $a^2-5a-24=0$. <span class="pt">1 pont</span></p>
<p>A gyökök $a_1=8$ és $a_2=-3$. <span class="pt">1 pont</span></p>
<p>$2^x=8$-ból (a kölcsönös egyértelműség miatt) $x=3$. <span class="pt">1 pont</span></p>
<p>$2^x=-3$-nak nincs valós megoldása. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $64-10\cdot4=24$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $x=3$.</p>`,
"1b": R`<p>Egy szorzat pontosan akkor 0, ha valamelyik tényezője 0: $\dfrac12-\cos x=0$ vagy $\sin2x=0$. <span class="pt">1 pont</span></p>
<p>Az első esetben $\cos x=\dfrac12$, <span class="pt">1 pont</span></p>
<p>ami a $[0;\pi]$ intervallumon csak $x=\dfrac\pi3$. <span class="pt">1 pont</span></p>
<p>A második esetben $2x=k\pi$, <span class="pt">1 pont</span></p>
<p>azaz $x=k\cdot\dfrac\pi2$ ($k\in\mathbb Z$). <span class="pt">1 pont</span></p>
<p>Az intervallumon $x=0$, $x=\dfrac\pi2$, $x=\pi$. <span class="pt">2 pont</span></p>
<p>(Fokban megadott válaszért 1, a valós számok halmazán megadott válaszért 2 pont levonás.)</p>
<p><strong>Válasz:</strong> $x\in\left\{0;\ \dfrac\pi3;\ \dfrac\pi2;\ \pi\right\}$.</p>`,
"2a": R`<p>A 38 nem fordulhat elő, <span class="pt">1 pont</span></p>
<p>mert 3 teljesített út legfeljebb $3\cdot12=36$, 4 út legalább $4\cdot10=40$ pontot ér. <span class="pt">1 pont</span></p>
<p>A 68 előfordulhat, <span class="pt">1 pont</span></p>
<p>például 6 teljesített úttal, amelyből 4-et elsőre: $2\cdot10+4\cdot12=68$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 38 nem, 68 igen.</p>`,
"2b": R`<p>Minden sorban az X jel 3 helyre kerülhet. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Így a lehetőségek száma $3^{20}=3\,486\,784\,401$. <span class="pt">1 pont</span></p>
<p>Millióra kerekítve 3487 millió. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 3487 millió ($\approx3{,}487\cdot10^9$) kitöltés.</p>`,
"2c": R`<p>1. eset: mind a 20 utat teljesítette (200 pont); a többlet 18 pont 9 elsőre teljesített útból jön ($11\cdot10+9\cdot12=218$). <span class="pt">1 pont</span></p>
<p>A 9 út kiválasztása: $\binom{20}9=167\,960$ lehetőség. <span class="pt">1 pont</span></p>
<p>2. eset: 19 utat teljesített (190 pont); a többlet 28 pont 14 elsőre teljesített útból jön ($5\cdot10+14\cdot12=218$). <span class="pt">1 pont</span></p>
<p>A kihagyott út és a 14 út kiválasztása: $20\cdot\binom{19}{14}=232\,560$ lehetőség. <span class="pt">1 pont</span></p>
<p>18 vagy kevesebb teljesített úttal legfeljebb $18\cdot12=216$ pont érhető el, ez kevés. <span class="pt">1 pont</span></p>
<p>Összesen $167\,960+232\,560=400\,520$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 400 520-féleképpen.</p>`,
"3a": R`<p>A csúcs merőleges vetülete az alaplap középpontja, amely a négyzet csúcsaitól $\dfrac{4\sqrt2}2=2\sqrt2\approx2{,}83$ m-re van. <span class="pt">2 pont</span></p>
<p>A keresett $\alpha$ szögre $\operatorname{tg}\alpha=\dfrac{10}{2\sqrt2}\approx3{,}536$, <span class="pt">1 pont</span></p>
<p>$\alpha\approx74{,}2^\circ$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. $74{,}2^\circ$-os szöget zárnak be a talajjal.</p>`,
"3b": R`<p>Legyen az átlók metszéspontja $E$, az alapok felezőpontja $F$ (a 3 m-es alapon) és $G$ (a 2,5 m-esen). Az $FG$ szakasz átmegy $E$-n, és a trapéz magassága. Az $EFB$ és $ECG$ derékszögű háromszögek hegyesszögei $30^\circ$ és $60^\circ$ (az $E$-nél lévő szög a $120^\circ$ fele), a hosszabbik befogók $1{,}5$ m és $1{,}25$ m. <span class="pt">2 pont</span></p>
<p>$EB=\dfrac{1{,}5}{\sin60^\circ}=\sqrt3\approx1{,}73$ m és $EC=\dfrac{1{,}25}{\sin60^\circ}\approx1{,}44$ m. <span class="pt">1 pont</span></p>
<p>Az átló $1{,}73+1{,}44\approx3{,}17$ m (pontosan $\frac{11\sqrt3}6\approx3{,}18$ m). <span class="pt">1 pont</span></p>
<p>A rövidebb befogók: $EF\approx0{,}87$ m, $EG\approx0{,}72$ m. <span class="pt">1 pont</span></p>
<p>A magasság $0{,}87+0{,}72\approx1{,}59$ m, <span class="pt">1 pont</span></p>
<p>a terület $\dfrac{3+2{,}5}2\cdot1{,}59\approx4{,}37\ \text{m}^2$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $C$-ből a hosszabb alapra bocsátott merőlegessel egy $30^\circ$–$60^\circ$–$90^\circ$-os háromszög keletkezik, amelynek átfogója az átló, hosszabbik befogója $\frac{3+2{,}5}2=2{,}75$ m; a terület $\frac{e^2\sin120^\circ}2$ is lehet.</p>
<p><strong>Válasz:</strong> az átlók kb. $3{,}18$ m hosszúak, a terület kb. $4{,}37\ \text{m}^2$.</p>`,
"4a": R`<p>A csúcsos végükkel ejtettek közül 8 mm-ről 55% (11 db), 9 mm-ről 70% (14 db), 10 mm-ről 80% (16 db) repedt meg; összesen 41 tojás. <span class="pt">2 pont</span></p>
<p>$\dfrac{41}{60}\approx0{,}683$, azaz kb. $68{,}3\%$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 68,3%-uk repedt meg.</p>`,
"4b": R`<p>Minimum $55{,}29$ (≈ 55), maximum $69{,}59$ (≈ 70). <span class="pt">1 pont</span></p>
<p>Alsó kvartilis: a 15. és 16. adat átlaga, $\dfrac{59{,}03+59{,}49}2=59{,}26$ (≈ 59). <span class="pt">1 pont</span></p>
<p>Medián: a 30. és 31. adat átlaga, $\dfrac{61{,}03+61{,}38}2=61{,}205$ (≈ 61). <span class="pt">1 pont</span></p>
<p>Felső kvartilis: a 45. és 46. adat átlaga, $\dfrac{63{,}90+64{,}38}2=64{,}14$ (≈ 64). <span class="pt">1 pont</span></p>
<p>A dobozdiagram: <span class="pt">2 pont</span></p>
<svg class="ex-svg" viewBox="0 0 320 84" role="img" aria-label="Dobozdiagram: minimum 55,29, alsó kvartilis 59,26, medián 61,205, felső kvartilis 64,14, maximum 69,59 gramm">
<g stroke="currentColor" fill="none" stroke-width="1.5"><line x1="20" y1="60" x2="300" y2="60"/><line x1="20" y1="60" x2="20" y2="65"/><line x1="55" y1="60" x2="55" y2="65"/><line x1="90" y1="60" x2="90" y2="65"/><line x1="125" y1="60" x2="125" y2="65"/><line x1="160" y1="60" x2="160" y2="65"/><line x1="195" y1="60" x2="195" y2="65"/><line x1="230" y1="60" x2="230" y2="65"/><line x1="265" y1="60" x2="265" y2="65"/><line x1="300" y1="60" x2="300" y2="65"/>
<rect x="112.1" y="20" width="85.4" height="26"/><line x1="146.1" y1="20" x2="146.1" y2="46" stroke-width="2.5"/><line x1="42.6" y1="33" x2="112.1" y2="33"/><line x1="197.5" y1="33" x2="292.8" y2="33"/><line x1="42.6" y1="26" x2="42.6" y2="40"/><line x1="292.8" y1="26" x2="292.8" y2="40"/></g>
<g fill="currentColor" font-size="11" text-anchor="middle" font-family="sans-serif"><text x="20" y="78">54</text><text x="55" y="78">56</text><text x="90" y="78">58</text><text x="125" y="78">60</text><text x="160" y="78">62</text><text x="195" y="78">64</text><text x="230" y="78">66</text><text x="265" y="78">68</text><text x="300" y="78">70</text>
<text x="42.6" y="14">55,3</text><text x="112.1" y="14">59,3</text><text x="152" y="14">61,2</text><text x="197.5" y="14">64,1</text><text x="292.8" y="14">69,6</text></g></svg>
<p><strong>Válasz:</strong> min. 55,29 g; alsó kvartilis 59,26 g; medián 61,205 g; felső kvartilis 64,14 g; max. 69,59 g.</p>`,
"4c": R`<p>Komplementerrel: egy tojás $0{,}7$ valószínűséggel nem reped meg. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Egyik sem reped meg: $0{,}7^{10}\approx0{,}028$. <span class="pt">1 pont</span></p>
<p>Pontosan egy reped meg: $\binom{10}1\cdot0{,}3\cdot0{,}7^9\approx0{,}121$. <span class="pt">2 pont</span></p>
<p>$P=1-0{,}028-0{,}121\approx0{,}851$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. $0{,}851$ (binomiális eloszlás, $n=10$, $p=0{,}3$).</p>`,
"5a": R`<p>Jelölés: a körszelet húrja $AD$ (96 m, a téglalap egyik oldala), felezőpontja $M$, a kör középpontja $K$, a körív $AD$-től legtávolabbi pontja $N$. Ekkor $AM=48$ m. <span class="pt">1 pont</span></p>
<p>Az $AKM$ derékszögű háromszögben $KM=\sqrt{52^2-48^2}=20$ m. <span class="pt">1 pont</span></p>
<p>A körszelet magassága $MN=52-20=32$ m, így a téglalap másik oldala $140-32=108$ m. <span class="pt">1 pont</span></p>
<p>A téglalap területe $96\cdot108=10\,368\ \text{m}^2$. <span class="pt">1 pont</span></p>
<p>Legyen $\alpha=AKM\angle$: $\sin\alpha=\dfrac{48}{52}$, <span class="pt">1 pont</span></p>
<p>$\alpha\approx67{,}4^\circ$. <span class="pt">1 pont</span></p>
<p>Az $AKD$ körcikk területe $52^2\pi\cdot\dfrac{2\cdot67{,}4^\circ}{360^\circ}\approx3181\ \text{m}^2$. <span class="pt">1 pont</span></p>
<p>Az $AKD$ háromszög területe $\dfrac{96\cdot20}2=960\ \text{m}^2$. <span class="pt">1 pont</span></p>
<p>A körszelet $3181-960=2221\ \text{m}^2$. <span class="pt">1 pont</span></p>
<p>A tér területe $10\,368+2221\approx12\,589\ \text{m}^2$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> a körszelet a függvénytábla képletével $\frac12[r\,i-h(r-m)]$ vagy $\frac12r^2(2\alpha-\sin2\alpha)$ alakban is számolható.</p>
<p><strong>Válasz:</strong> a terület kb. $12\,590\ \text{m}^2$.</p>`,
"5b": R`<p>Korcsolyázó $\dfrac{11}{20}=0{,}55$ valószínűséggel. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Korcsolyázó és diákjegyes: $0{,}55\cdot0{,}65\approx0{,}358$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség kb. $0{,}358$.</p>`,
"5c": R`<p>Legyen $F$: fürdőbe ment, $\overline D$: nem diákjegyet vett. A feltételes valószínűség: $P(F\mid\overline D)=\dfrac{P(F\cap\overline D)}{P(\overline D)}$. <span class="pt">1 pont</span></p>
<p>$P(F\cap\overline D)=0{,}45\cdot0{,}6=0{,}27$. <span class="pt">1 pont</span></p>
<p>$P(\overline D)=0{,}45\cdot0{,}6+0{,}55\cdot0{,}35=0{,}4625$. <span class="pt">1 pont</span></p>
<p>$P(F\mid\overline D)=\dfrac{0{,}27}{0{,}4625}\approx0{,}584$. <span class="pt">1 pont</span></p>
<p>(Konkrét létszámmal számolva, ha nincs kimondva, hogy az eredmény független a létszámtól, legfeljebb 3 pont jár.)</p>
<p><strong>Válasz:</strong> kb. $0{,}584$.</p>`,
"6a": R`<p>Az állítás hamis. <span class="pt">1 pont</span></p>
<p>Ellenpélda: $a=1$, $b=4$: $\sqrt{1\cdot4}=2$ egész, de $\dfrac{1+4}2=2{,}5$ nem. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> hamis.</p>`,
"6b": R`<p>$cd=392=2^3\cdot7^2$. <span class="pt">1 pont</span></p>
<p>A 392 pozitív osztóinak száma $(3+1)(2+1)=12$. <span class="pt">1 pont</span></p>
<p>Ezek 6 osztópárt alkotnak $c\le d$-vel: $(1;392)$, $(2;196)$, $(4;98)$, $(7;56)$, $(8;49)$, $(14;28)$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 6 ilyen számpár van.</p>`,
"6c": R`<p>A mértani közép pontosan akkor egész, ha $12n$ négyzetszám (prímtényezős felbontásában minden kitevő páros). <span class="pt">1 pont</span></p>
<p>$12=2^2\cdot3$, ezért $n=3a^2$ alakú ($a$ pozitív egész), és $3a^2<100$. <span class="pt">2 pont</span></p>
<p>Innen $a^2<33{,}3$, <span class="pt">1 pont</span></p>
<p>tehát $a=1,2,3,4,5$, a számok $3, 12, 27, 48, 75$; összesen 5. <span class="pt">1 pont</span></p>
<p>(A számok indoklás nélküli felsorolása 3 pontot ér.)</p>
<p><strong>Válasz:</strong> 5 ilyen szám van.</p>`,
"6d": R`<p>Legyen a két szám $x$ és $y$: a számtani középből $x+y=18$. <span class="pt">1 pont</span></p>
<p>A harmonikus középből $\dfrac{2xy}{18}=6{,}75$, azaz $xy=60{,}75$. <span class="pt">1 pont</span></p>
<p>$x(18-x)=60{,}75$, rendezve $x^2-18x+60{,}75=0$. <span class="pt">1 pont</span></p>
<p>A gyökök $13{,}5$ és $4{,}5$, tehát a két szám $4{,}5$ és $13{,}5$. <span class="pt">2 pont</span></p>
<p>Ellenőrzés: számtani közép $9$, harmonikus közép $\dfrac{2\cdot4{,}5\cdot13{,}5}{18}=6{,}75$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a két szám $4{,}5$ és $13{,}5$.</p>`,
"7a": R`<table class="ex-table"><tr><th></th><th>határérték 0 ($H$)</th><th>korlátos ($K$)</th><th>szig. mon. csökken ($M$)</th><th>hova kerül</th></tr>
<tr><th>$a_n=-\frac1n$</th><td>igen</td><td>igen ($-1\le a_n<0$)</td><td>nem (nő)</td><td>$(H\cap K)\setminus M$</td></tr>
<tr><th>$b_n=0{,}4^n$</th><td>igen</td><td>igen</td><td>igen</td><td>$H\cap K\cap M$</td></tr>
<tr><th>$c_n=n^3$</th><td>nem</td><td>nem</td><td>nem (nő)</td><td>egyikben sem</td></tr></table>
<p>Sorozatonként 2 pont (1 pont, ha a három szempontból pontosan kettő szerint helyes). <span class="pt">6 pont</span></p>
<p><strong>Válasz:</strong> $a_n$ a $H\cap K$-ban, de $M$-en kívül; $b_n$ a hármas metszetben; $c_n$ mindhárom halmazon kívül.</p>`,
"7b": R`<p>Egy megfelelő sorozat: korlátos, szigorúan csökken, de nem 0-hoz tart, például $d_n=1+\dfrac1n$ (határértéke 1). (1 pont jár, ha a három tulajdonságból pontosan kettő teljesül.) <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> például $d_n=1+\dfrac1n$.</p>`,
"7c": R`<p>$n$-nel osztva: $e_n=\dfrac{a+\frac bn}{c+\frac dn}$; a számláló határértéke $a$, a nevezőé $c\ne0$, így a hányados határértéke $\dfrac ac$. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> $\lim e_n=\dfrac ac$.</p>`,
"7d": R`<p>A határérték $\dfrac ac$, így a valószínűség csak $a$-tól és $c$-től függ. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$a$ és $c$ is 9-féle: $9\cdot9=81$ eset. <span class="pt">1 pont</span></p>
<p>$\dfrac ac<0{,}35$, ha $a=1$ és $c\in\{3,\dots,9\}$; $a=2$ és $c\in\{6,7,8,9\}$; $a=3$ és $c=9$. <span class="pt">2 pont</span></p>
<p>Ez $7+4+1=12$ kedvező eset. <span class="pt">1 pont</span></p>
<p>$P=\dfrac{12}{81}\approx0{,}148$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac{12}{81}=\dfrac4{27}\approx0{,}148$.</p>`,
"8a": R`<p>Legyen a középső tag $a_2$, a differencia $d$: $a_1=a_2-d$, $a_3=a_2+d$. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Az összeg $3a_2=39$, így $a_2=13$. <span class="pt">1 pont</span></p>
<p>A mértani sorozat tagjai: $12-d$, $12$, $14+d$. <span class="pt">1 pont</span></p>
<p>Mértani sorozatban $(12-d)(14+d)=12^2$, <span class="pt">1 pont</span></p>
<p>rendezve $d^2+2d-24=0$. <span class="pt">1 pont</span></p>
<p>$d_1=4$: $a_1=9$, $a_2=13$, $a_3=17$. <span class="pt">1 pont</span></p>
<p>$d_2=-6$: $a_1=19$, $a_2=13$, $a_3=7$. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $8, 12, 18$ ($q=1{,}5$) és $18, 12, 8$ ($q=\frac23$) valóban mértani sorozatok. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $9, 13, 17$ vagy $19, 13, 7$.</p>`,
"8b": R`<p>Legyen az oldal $a$ (cm); jelölje $m$ a magasságot, $r$ és $R$ a beírt, illetve a köréírt kör sugarát, $T$ a területet. $m=\dfrac{\sqrt3}2a$. <span class="pt">1 pont</span></p>
<p>$r=\dfrac13m=\dfrac{\sqrt3}6a$. <span class="pt">1 pont</span></p>
<p>$R=\dfrac23m=\dfrac{\sqrt3}3a$. <span class="pt">1 pont</span></p>
<p>$T=\dfrac{\sqrt3}4a^2$. <span class="pt">1 pont</span></p>
<p>Mivel $R=2r$ és $m=3r$, az $r$, $R$, $m$ egy $r$ differenciájú számtani sorozat egymást követő tagjai. <span class="pt">1 pont</span></p>
<p>$T$ nem lehet az első tag (akkor $T=r-r=0$ lenne), így $T$ a negyedik: $T=m+r=\dfrac43m=\dfrac{2\sqrt3}3a$. <span class="pt">1 pont</span></p>
<p>Az egyenlet: $\dfrac{\sqrt3}4a^2=\dfrac{2\sqrt3}3a$. <span class="pt">1 pont</span></p>
<p>$\dfrac{\sqrt3}4a$-val osztva ($a>0$): $a=\dfrac83$ cm. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az oldal $\dfrac83\approx2{,}67$ cm.</p>`,
"9a": R`<p>A sánc teteje az $x=0$ helyen van: $f(0)=3{,}5$. <span class="pt">1 pont</span></p>
<p>Egy egység 10 m, tehát $3{,}5\cdot10=35$ m. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 35 méter magasan.</p>`,
"9b": R`<p>A terület (a grafikon a $[0;6]$-on az $x$ tengely fölött van): $\displaystyle\int_0^6(0{,}01x^3-0{,}8x+3{,}5)\,dx=$ <span class="pt">1 pont</span></p>
<p>$=\left[\dfrac{0{,}01x^4}4-0{,}4x^2+3{,}5x\right]_0^6$ <span class="pt">1 pont</span></p>
<p>$=\dfrac{0{,}01\cdot6^4}4-0{,}4\cdot6^2+3{,}5\cdot6-0$ <span class="pt">1 pont</span></p>
<p>$=9{,}84$ területegység. <span class="pt">1 pont</span></p>
<p>Egy területegység $10\cdot10=100\ \text{m}^2$, így kb. $984\ \text{m}^2$ anyag kell. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. $984\ \text{m}^2$.</p>`,
"9c": R`<p>Az érintési pont $(6;g(6))$, ahol $g(6)=2{,}16-4{,}8+3{,}5=0{,}86$. <span class="pt">1 pont</span></p>
<p>$g'(x)=0{,}03x^2-0{,}8$. <span class="pt">1 pont</span></p>
<p>A meredekség $g'(6)=1{,}08-0{,}8=0{,}28$. <span class="pt">1 pont</span></p>
<p>Az érintő: $y=0{,}28(x-6)+0{,}86$, azaz $y=0{,}28x-0{,}82$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $y=0{,}28x-0{,}82$.</p>`,
"9d": R`<p>A minimumhely $x=-\dfrac32$, ott a derivált 0. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$h'(x)=2ax+6$. <span class="pt">1 pont</span></p>
<p>$h'\!\left(-\frac32\right)=-3a+6=0$, így $a=2$ (és $h''=4>0$, valóban minimum). <span class="pt">1 pont</span></p>
<p>Két zérushely akkor van, ha a $2x^2+6x+c=0$ diszkriminánsa pozitív: $36-8c>0$, <span class="pt">1 pont</span></p>
<p>$c<4{,}5$, tehát $c\in\{1;2;3;4\}$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> teljes négyzetté alakítva $h(x)=a\left(x+\frac3a\right)^2+c-\frac9a$; a minimumhely $-\frac3a=-1{,}5$.</p>
<p><strong>Válasz:</strong> $a=2$, és $c$ értéke 1, 2, 3 vagy 4.</p>`
};
})();

