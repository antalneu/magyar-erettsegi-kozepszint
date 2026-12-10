
/* 2026. május – megoldások. Gondolatmenet és részpontok: hivatalos javítási-értékelési útmutató
   (e_mat_26maj_ut.pdf); a megfogalmazás saját. */
(function () {
const R = String.raw;
(window.EXAM_SOL = window.EXAM_SOL || {})["26maj"] = {
"1a": R`<p>Az első egyenlőtlenségben a négyzetre emelés után: $x^2-2x-15\le x^2-4x+4$. <span class="pt">1 pont</span></p>
<p>Innen $2x\le19$, azaz $x\le9{,}5$. <span class="pt">1 pont</span></p>
<p>A $2x^2-9x-18=0$ egyenlet gyökei $-1{,}5$ és $6$. <span class="pt">1 pont</span></p>
<p>A főegyüttható pozitív (felfelé nyíló parabola; ábra is elfogadható), <span class="pt">1 pont</span></p>
<p>így a második egyenlőtlenség megoldása $x\le-1{,}5$ vagy $x\ge6$. <span class="pt">1 pont</span></p>
<p>A két megoldáshalmaz metszete: $x\le-1{,}5$ vagy $6\le x\le9{,}5$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $x\in\,]-\infty;-1{,}5]\cup[6;9{,}5]$.</p>`,
"1b": R`<p>Ha Döme $x$ kg almát vett, akkor $x-1$ kg mandarint ($x>1$); 1 kg alma $\dfrac{21}x$, 1 kg mandarin $\dfrac{20}{x-1}$ peták. Az egyenlet: $\dfrac{21}x+\dfrac{20}{x-1}=14$. <span class="pt">2 pont</span></p>
<p>A közös nevezővel szorozva: $21(x-1)+20x=14x(x-1)$. <span class="pt">1 pont</span></p>
<p>Rendezve $14x^2-55x+21=0$. <span class="pt">1 pont</span></p>
<p>$x=3{,}5$ kg alma, <span class="pt">1 pont</span></p>
<p>1 kg alma ára $\dfrac{21}{3{,}5}=6$ peták. <span class="pt">1 pont</span></p>
<p>A másik gyök, $x=\dfrac37$ nem jó, mert $x>1$ kell. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: 2,5 kg mandarin, kilója $14-6=8$ peták, ára $2{,}5\cdot8=20$ peták ✓. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az alma kilónkénti árával ($y$): $\dfrac{21}y-\dfrac{20}{14-y}=1$, ebből $y^2-55y+294=0$, $y=6$ (a 49 nem jó).</p>
<p><strong>Válasz:</strong> 3,5 kg almát vett, 1 kg alma 6 petákba került.</p>`,
"2a": R`<p>1957-től 2026-ig 69 év telt el. <span class="pt">1 pont</span></p>
<p>$f(69)=32\cdot0{,}5^{\frac{69}{29}}\approx$ <span class="pt">1 pont</span></p>
<p>$\approx6{,}15$ gramm. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 6,15 gramm maradt meg 2026-ra.</p>`,
"2b": R`<p>Egy év alatt a tömeg $\dfrac{f(1)}{f(0)}=0{,}5^{\frac1{29}}$-szeresére változik. <span class="pt">1 pont</span></p>
<p>$0{,}5^{\frac1{29}}\approx0{,}976$. <span class="pt">1 pont</span></p>
<p>Tehát évente kb. $100\%-97{,}6\%=2{,}4\%$-kal csökken. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az évi szorzó 69 év adataiból is kiszámolható: $\sqrt[69]{6{,}15/32}\approx0{,}976$ (az első pont ekkor is jár).</p>
<p><strong>Válasz:</strong> évente kb. 2,4%-kal.</p>`,
"2c": R`<p>Legyen $t$ a kibocsátástól 2026-ig eltelt évek száma: $33{,}3=50\cdot0{,}5^{\frac t{29}}$. <span class="pt">1 pont</span></p>
<p>$0{,}666=0{,}5^{\frac t{29}}$ <span class="pt">1 pont</span></p>
<p>$\dfrac t{29}=\log_{0{,}5}0{,}666$ <span class="pt">1 pont</span></p>
<p>$t=29\cdot\dfrac{\lg0{,}666}{\lg0{,}5}\approx17$. <span class="pt">1 pont</span></p>
<p>Tehát $2026-17=2009$-ben. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 2009-ben kerülhetett a környezetbe.</p>`,
"3a": R`<p>A 300-ig: 2-vel 150, 3-mal 100, 5-tel 60 szám osztható. <span class="pt">1 pont</span></p>
<p>2-vel és 3-mal (6-tal) 50, 2-vel és 5-tel (10-zel) 30, 3-mal és 5-tel (15-tel) 20. <span class="pt">1 pont</span></p>
<p>Mindhárommal (30-cal) 10. <span class="pt">1 pont</span></p>
<p>Logikai szitával a 2, 3 vagy 5 valamelyikével oszthatók száma: $150+100+60-(50+30+20)+10=220$. <span class="pt">1 pont</span></p>
<p>Egyikkel sem osztható: $300-220=80$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> 1-től 30-ig 8 ilyen szám van (1, 7, 11, 13, 17, 19, 23, 29), és ez 30-as blokkonként ismétlődik: $8\cdot10=80$. Helyesen kitöltött Venn-diagram is teljes értékű.</p>
<p><strong>Válasz:</strong> 80 ilyen elem van.</p>`,
"3b": R`<p>A szorzat pontosan akkor osztható 2-vel, de 4-gyel nem, ha a három szám közül pontosan egy páros, és az nem osztható 4-gyel; a másik kettő páratlan. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>A 4-gyel nem osztható páros számok: $2, 6, 10, \ldots, 298$; ez 75 szám. <span class="pt">1 pont</span></p>
<p>A 150 páratlan közül kettőt $\binom{150}2=11\,175$-féleképpen választhatunk. <span class="pt">1 pont</span></p>
<p>Összesen $75\cdot11\,175=838\,125$ részhalmaz. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 838 125 ilyen részhalmaz van.</p>`,
"3c": R`<p>Egy 299 elemű részhalmaz egyetlen elem elhagyásával keletkezik, ezért 300 ilyen részhalmaz van. <span class="pt">1 pont</span></p>
<p>$H$ elemeinek összege $\dfrac{300\cdot301}2=45\,150$, páros. A részhalmaz összege tehát akkor páros, ha páros számot hagyunk el. <span class="pt">1 pont</span></p>
<p>150 páros szám van, így 150 megfelelő részhalmaz. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 150 ilyen részhalmaz van.</p>`,
"4a": R`<p>Koszinusztétel az $ABD$ háromszögben: $AB^2=35^2+40^2-2\cdot35\cdot40\cos120^\circ=1225+1600+1400$ <span class="pt">1 pont</span></p>
<p>$=4225$, így $AB=65$ cm. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $AB=\sqrt{4225}=65$ cm, ahogy állítottuk.</p>`,
"4b": R`<p>Pitagorasz-tétel az $ABC$ háromszögben: $BC=\sqrt{65^2-39^2}=$ <span class="pt">1 pont</span></p>
<p>$=52$ cm. <span class="pt">1 pont</span></p>
<p>$T_{ABC}=\dfrac{39\cdot52}2=1014\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>$T_{ABD}=\dfrac{35\cdot40\cdot\sin120^\circ}2\approx606{,}2\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>$T_{ADBC}=1014-606{,}2\approx407{,}8\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a konkáv négyszög területe kb. $407{,}8\ \text{cm}^2$.</p>`,
"4c": R`<p>Érintőnégyszögben a szemközti oldalak összege egyenlő: $a+c=b+d$. <span class="pt">1 pont</span></p>
<p>Ezért $s=\dfrac{a+b+c+d}2=a+c$, és így $s-a=c$. <span class="pt">2 pont</span></p>
<p>Ugyanígy $s-b=d$, $s-c=a$, $s-d=b$. <span class="pt">1 pont</span></p>
<p>A húrnégyszög-képletbe írva: $T=\sqrt{(s-a)(s-b)(s-c)(s-d)}=\sqrt{cdab}=\sqrt{abcd}$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> bicentrikus négyszögben $T=\sqrt{abcd}$.</p>`,
"4d": R`<p>Érintőnégyszög, tehát $EF+GH=FG+HE$: $HE=21+42-56=7$ cm. <span class="pt">1 pont</span></p>
<p>$T=\sqrt{21\cdot56\cdot42\cdot7}=588\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>(Mértékegység nélküli válaszokért a feladatban összesen 1 pont levonás.)</p>
<p><strong>Válasz:</strong> a négyszög területe $588\ \text{cm}^2$.</p>`,
"5a": R`<p>Legyen a középső tag $a$; a három tag $a-6$, $a$, $a+6$, átlaguk $a$. <span class="pt">1 pont</span></p>
<p>A szórás: $\sqrt{\dfrac{(-6)^2+0^2+6^2}3}$ <span class="pt">1 pont</span></p>
<p>$=\sqrt{\dfrac{72}3}=\sqrt{24}=2\sqrt6$. <span class="pt">1 pont</span></p>
<p>(Egy konkrét sorozatra való ellenőrzés csak 1 pontot ér.)</p>
<p><strong>Válasz:</strong> bármely három egymást követő tag szórása $2\sqrt6$.</p>`,
"5b": R`<p>$S_n=\dfrac{2\cdot2+(n-1)\cdot(-0{,}2)}2\cdot n$, és a feltétel: $|S_n|=n$. <span class="pt">1 pont</span></p>
<p>1. eset: $S_n=n$. 2-vel szorozva és $n$-nel osztva: $4-0{,}2(n-1)=2$, <span class="pt">1 pont</span></p>
<p>így $0{,}2n=2{,}2$, $n=11$. <span class="pt">1 pont</span></p>
<p>2. eset: $S_n=-n$, ekkor $4-0{,}2(n-1)=-2$, <span class="pt">1 pont</span></p>
<p>így $0{,}2n=6{,}2$, $n=31$. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $S_{11}=\frac{2+0}2\cdot11=11$ és $S_{31}=\frac{2+(-4)}2\cdot31=-31$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $n=11$ vagy $n=31$.</p>`,
"5c": R`<p>Legyen a két szám $a,b>0$: $\dfrac{a+b}2=5$ és $\dfrac{2ab}{a+b}=4{,}8$. <span class="pt">2 pont</span></p>
<p>Az elsőből $a+b=10$, a másodikba írva $\dfrac{2ab}{10}=4{,}8$, <span class="pt">1 pont</span></p>
<p>azaz $ab=24$, vagyis $a(10-a)=24$. <span class="pt">1 pont</span></p>
<p>Rendezve $a^2-10a+24=0$. <span class="pt">1 pont</span></p>
<p>A gyökök 4 és 6, tehát a két szám 4 és 6. <span class="pt">1 pont</span></p>
<p>A négyzetes közép $\sqrt{\dfrac{4^2+6^2}2}=\sqrt{26}\approx5{,}1$. <span class="pt">1 pont</span></p>
<p><em>Megjegyzés:</em> a számokat ki sem kell számolni: $a^2+b^2=(a+b)^2-2ab=100-48=52$.</p>
<p><strong>Válasz:</strong> a négyzetes közép $\sqrt{26}\approx5{,}1$.</p>`,
"6a": R`<p>Az állítás igaz. <span class="pt">1 pont</span></p>
<p>Ha minden fokszám legalább 2, a fokszámösszeg legalább 18, tehát legalább 9 él van. <span class="pt">1 pont</span></p>
<p>A kilencpontú fának 8 éle van; ennél több élű összefüggő gráf nem lehet fa, tehát van benne kör. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> kör nélküli összefüggő gráf fa, és minden fának van elsőfokú pontja.</p>
<p><strong>Válasz:</strong> igaz.</p>`,
"6b": R`<p>A megfordítás: „Ha egy (kilencpontú, összefüggő, egyszerű) gráfban van kör, akkor minden pontjának fokszáma legalább 2.” <span class="pt">1 pont</span></p>
<p>A megfordítás hamis. <span class="pt">1 pont</span></p>
<p>Ellenpélda: egy háromszög, amelynek egyik csúcsához egy további 6 pontból álló út csatlakozik (összesen 9 pont); ebben van kör, de az út végpontja elsőfokú. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a megfordítás hamis.</p>`,
"6c": R`<p>Tegyük fel, hogy Balázs és Attila csak egymással játszott; akkor a többi 7 versenyző egyikükkel sem. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>A többi 7 egymás között legfeljebb $\binom72=21$ meccset játszhatott, <span class="pt">1 pont</span></p>
<p>így összesen legfeljebb $21+1=22$ mérkőzés lehetett. <span class="pt">1 pont</span></p>
<p>De 23 mérkőzés volt, ez ellentmondás. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> a 23 élű gráf fokszámösszege 46, de így legfeljebb $2\cdot1+7\cdot6=44$ lehetne.</p>
<p><strong>Válasz:</strong> nem lehetséges.</p>`,
"6d": R`<p>Összesen $\binom92=36$ mérkőzés van. <span class="pt">1 pont</span></p>
<p>23 mérkőzést $\binom{36}{23}$-féleképpen választhatunk (összes eset). <span class="pt">1 pont</span></p>
<p>Két balkezes $\binom32=3$ meccsen játszik egymással; kedvező, ha a 23 meccs a többi 33 közül kerül ki. <span class="pt">1 pont</span></p>
<p>A kedvező esetek száma $\binom{33}{23}$. <span class="pt">1 pont</span></p>
<p>$P=\dfrac{\binom{33}{23}}{\binom{36}{23}}=\dfrac{13\cdot12\cdot11}{36\cdot35\cdot34}=\dfrac{143}{3570}\approx0{,}0401$. <span class="pt">1 pont</span></p>
<p>Mivel $\dfrac1{30}\approx0{,}0333<0{,}0401$, az állítás nem igaz. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> nem igaz: a valószínűség kb. $0{,}040$, ami nagyobb $\frac1{30}$-nál.</p>`,
"7a": R`<p>A) $7-x^2$ mindenütt konkáv; D) $(x-7)^3$ második deriváltja $6(x-7)<0$, ha $x<7$; E) $\frac1{x-7}$ második deriváltja $\frac2{(x-7)^3}<0$, ha $x<7$. A B) a negatív félegyenesen konkáv, de $[0;7[$-en konvex; a C) konvex.</p>
<p>A, D, E – minden helyes betűjel 1 pont, minden téves 1 pont levonás. <span class="pt">3 pont</span></p>
<p><strong>Válasz:</strong> A, D és E.</p>`,
"7b": R`<p>Az $[1;7]$-en a parabola az $x$ tengely fölött van, a terület $\displaystyle\int_1^7x^2\,dx=\left[\frac{x^3}3\right]_1^7$ <span class="pt">1 pont</span></p>
<p>$=\dfrac{343}3-\dfrac13=114$. <span class="pt">1 pont</span></p>
<p>Ha a felező egyenes $x=p$, akkor $\displaystyle\int_1^px^2\,dx=\frac{p^3-1}3$ <span class="pt">1 pont</span></p>
<p>$=57$. <span class="pt">1 pont</span></p>
<p>$p^3=172$, $p=\sqrt[3]{172}\approx5{,}56$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az $x=\sqrt[3]{172}\approx5{,}56$ egyenletű egyenes.</p>`,
"7c": R`<p>Mivel 1-ben és 7-ben szélsőérték van, $g'(1)=g'(7)=0$. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$g'(x)=3x^2+2bx+c$. <span class="pt">1 pont</span></p>
<p>$3+2b+c=0$ és $147+14b+c=0$. <span class="pt">1 pont</span></p>
<p>A két egyenlet különbsége $144+12b=0$, így $b=-12$. <span class="pt">1 pont</span></p>
<p>Visszahelyettesítve $c=21$. <span class="pt">1 pont</span></p>
<p>$g''(x)=6x-24$, <span class="pt">1 pont</span></p>
<p>$g''(1)=-18<0$ és $g''(7)=18>0$, tehát 1 lokális maximumhely, 7 lokális minimumhely. <span class="pt">1 pont</span></p>
<p>$g(1)=1-12+21+d=6$, így $d=-4$. <span class="pt">1 pont</span></p>
<p>(A maximumhely kiválasztása arra hivatkozva is elfogadható, hogy pozitív főegyütthatós harmadfokú függvénynél a kisebbik szélsőértékhely a maximum.)</p>
<p><strong>Válasz:</strong> $b=-12$, $c=21$, $d=-4$, azaz $g(x)=x^3-12x^2+21x-4$.</p>`,
"8a": R`<p>A külső sugár 50 cm, a belső $50-20=30$ cm. <span class="pt">1 pont</span></p>
<p>A terület $(50^2-30^2)\pi\cdot\dfrac{36^\circ}{360^\circ}=$ <span class="pt">1 pont</span></p>
<p>$=160\pi\approx503\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a körgyűrűcikk területe $160\pi\approx503\ \text{cm}^2$.</p>`,
"8b": R`<p>$1000\cdot0{,}4+2000\cdot0{,}1+3000\cdot0{,}3+4000\cdot0{,}2=2300$. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> a nyeremény várható értéke 2300 Ft.</p>`,
"8c": R`<p>6000 Ft (sorrendtől eltekintve) háromféleképpen jöhet ki. $2000+2000+2000$: $0{,}1^3=0{,}001$. <span class="pt">1 pont</span></p>
<p>$3000+2000+1000$, $3!$ sorrendben: $6\cdot0{,}3\cdot0{,}1\cdot0{,}4=0{,}072$. <span class="pt">2 pont</span></p>
<p>$4000+1000+1000$, 3 sorrendben: $3\cdot0{,}2\cdot0{,}4\cdot0{,}4=0{,}096$. <span class="pt">2 pont</span></p>
<p>Összesen $0{,}001+0{,}072+0{,}096=0{,}169$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség $0{,}169$.</p>`,
"8d": R`<p>Legyen az 1000 Ft-os nyeremény új valószínűsége $p$; a 2000 Ft-osé $0{,}5-p$ (az összeg 1 marad). (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$1000p+2000(0{,}5-p)+3000\cdot0{,}3+4000\cdot0{,}2=2500$ <span class="pt">1 pont</span></p>
<p>$2700-1000p=2500$ <span class="pt">1 pont</span></p>
<p>$p=0{,}2$, <span class="pt">1 pont</span></p>
<p>és a 2000 Ft-os nyereményé $0{,}5-0{,}2=0{,}3$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az 1000 Ft-os nyeremény valószínűsége 0,2, a 2000 Ft-osé 0,3 legyen.</p>`,
"9a": R`<p>Legyen $F$ az $AB$ felezőpontja. A körív sugara Pitagorasz-tétellel $FC=\sqrt{30^2+40^2}=50$ cm. <span class="pt">1 pont</span></p>
<p>A $CD$ ívhez tartozó $\alpha$ középponti szögre $\operatorname{tg}\dfrac\alpha2=\dfrac{40}{30}$, <span class="pt">1 pont</span></p>
<p>így $\alpha\approx106{,}3^\circ$. <span class="pt">1 pont</span></p>
<p>A körcikk területe $50^2\pi\cdot\dfrac{106{,}3}{360}\approx2319\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>Az $FCD$ háromszög területe $\dfrac{80\cdot30}2=1200\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>A körszelet $2319-1200=1119\ \text{cm}^2$, az alaplap $80\cdot30+1119=3519\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>A térfogat $3519\cdot35\approx123\,165\ \text{cm}^3\approx$ <span class="pt">1 pont</span></p>
<p>$\approx123$ liter. (Kerekítés nélkül vagy rossz kerekítéssel ez a pont nem jár.) <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az alaplap a körcikk és a $BCF$, $AFD$ háromszögek ($2\cdot\frac{40\cdot30}2=1200$) összege: $2319+1200=3519$.</p>
<p><strong>Válasz:</strong> kb. 123 liter.</p>`,
"9b": R`<p>Az alapélek $a$ és $b$: $35ab=126\,000$, <span class="pt">1 pont</span></p>
<p>így $ab=3600$, $b=\dfrac{3600}a$. <span class="pt">1 pont</span></p>
<p>A felszín $A=ab+2\cdot35a+2\cdot35b=3600+70a+\dfrac{252\,000}a$. <span class="pt">1 pont</span></p>
<p>Vizsgáljuk az $f(a)=3600+70a+\dfrac{252\,000}a$ ($a>0$) függvényt; minimuma ott lehet, ahol $f'(a)=0$. <span class="pt">1 pont</span></p>
<p>$f'(a)=70-\dfrac{252\,000}{a^2}=0$, <span class="pt">1 pont</span></p>
<p>$a=60$ cm ($a>0$). <span class="pt">1 pont</span></p>
<p>$0<a<60$-ra $f'<0$, $a>60$-ra $f'>0$ (vagy $f''(a)=\dfrac{504\,000}{a^3}>0$), tehát abszolút minimum. <span class="pt">1 pont</span></p>
<p>Ekkor $b=\dfrac{3600}{60}=60$ cm. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $70\left(a+\dfrac{3600}a\right)\ge70\cdot2\sqrt{3600}=8400$ (számtani–mértani közép), egyenlőség $a=\dfrac{3600}a$-nál.</p>
<p><strong>Válasz:</strong> mindkét alapél 60 cm legyen (négyzet alapú doboz).</p>`
};
})();

