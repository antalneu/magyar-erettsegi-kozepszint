
/* 2024. május – megoldások. A gondolatmenet és a részpontok a hivatalos javítási-értékelési útmutatót
   (e_mat_24maj_ut.pdf) követik, a megfogalmazás saját. Az útmutató gyakran több megoldási utat is elfogad;
   itt általában egy szerepel, a többit „Más út” jelzi. */
(function () {
const R = String.raw;
(window.EXAM_SOL = window.EXAM_SOL || {})["24maj"] = {
"1a": R`<p>A logaritmus miatt $x-2>0$ és $2x+8>0$ kell, vagyis $x>2$. (Ez a pont akkor is jár, ha a végén behelyettesítéssel ellenőrzöl.) <span class="pt">1 pont</span></p>
<p>Írjuk a 3-at logaritmusként: $3=\log_2 8$. <span class="pt">1 pont</span></p>
<p>Az összeg logaritmusa: $\log_2 8+\log_2(x-2)=\log_2(8x-16)$, így $\log_2(8x-16)=\log_2(2x+8)$. <span class="pt">1 pont</span></p>
<p>A $\log_2$ függvény kölcsönösen egyértelmű, ezért $8x-16=2x+8$. <span class="pt">1 pont</span></p>
<p>Innen $x=4$. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $3+\log_2 2=4$ és $\log_2 16=4$ ✓ (vagy hivatkozás arra, hogy az értelmezési tartományon ekvivalens lépéseket tettünk). <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $x=4$.</p>`,
"1b": R`<p>A metszéspont első koordinátájára $2^{x-3}=2^x-7$. <span class="pt">1 pont</span></p>
<p>Mivel $2^{x-3}=\dfrac{2^x}{8}$, az egyenlet $\dfrac{2^x}{8}=2^x-7$. <span class="pt">1 pont</span></p>
<p>Rendezve $\dfrac78\cdot2^x=7$, azaz $2^x=8$. <span class="pt">1 pont</span></p>
<p>Az exponenciális függvény kölcsönösen egyértelmű, így $x=3$. <span class="pt">1 pont</span></p>
<p>A második koordináta: $f(3)=2^0=1$ (és $g(3)=8-7=1$ is). <span class="pt">1 pont</span></p>
<p><em>Más út:</em> a két grafikon felrajzolása (2 + 1 pont), a metszéspont leolvasása (1 pont) és ellenőrzése behelyettesítéssel (1 pont).</p>
<p><strong>Válasz:</strong> a metszéspont $M(3;1)$.</p>`,
"1c": R`<p>Az egyjegyű pozitív prímek: $D_h=\{2;3;5;7\}$. <span class="pt">1 pont</span></p>
<p>A $h$ szigorúan nő, tehát kölcsönösen egyértelmű, van inverze; az inverz értelmezési tartománya a $h$ értékkészlete. (Ez a pont akkor is jár, ha a gondolat csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$h(2)=2^{-1}=0{,}5$, $h(3)=1$, $h(5)=4$, $h(7)=16$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az inverzfüggvény értelmezési tartománya $\{0{,}5;\ 1;\ 4;\ 16\}$.</p>`,
"2a": R`<p>A hétjegyű kettes számrendszerbeli szám első jegye 1, a 0-k csak a többi 6 helyre kerülhetnek.</p>
<p>0 darab 0-val: 1 szám (1111111). <span class="pt">1 pont</span></p>
<p>Egy 0-val: a 0 a 6 hely bármelyikén lehet, 6 szám. <span class="pt">1 pont</span></p>
<p>Két 0-val: a két hely $\binom62=15$-féleképpen választható. <span class="pt">1 pont</span></p>
<p>Összesen $1+6+15=22$. <span class="pt">1 pont</span></p>
<p>(Teljes pontszám jár a számok rendezett felsorolásáért is, ha a válasz helyes.)</p>
<p><strong>Válasz:</strong> 22 ilyen szám van.</p>`,
"2b": R`<p>Komplementerrel számolunk: azokat a részhalmazokat vonjuk le, amelyekben sem az 1, sem a 2 nincs benne. (Ez a pont akkor is jár, ha a gondolat csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$H=\{1;2;\dots;9\}$-nek $\binom94=126$ négyelemű részhalmaza van. <span class="pt">1 pont</span></p>
<p>Ezek közül $\binom74=35$-ben nincs sem 1, sem 2 (a maradék 7 elemből választunk). <span class="pt">1 pont</span></p>
<p>A megfelelők száma $126-35=91$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az 1-et tartalmazók száma $\binom83=56$, az 1-et nem, de a 2-t tartalmazóké $\binom73=35$, összesen $56+35=91$.</p>
<p><strong>Válasz:</strong> 91 ilyen részhalmaz van.</p>`,
"2c": R`<p>A megfordítás: „Ha $A\cap B=\emptyset$, akkor $A=\overline B$.” <span class="pt">1 pont</span></p>
<p>A megfordítás hamis. <span class="pt">1 pont</span></p>
<p>Ellenpélda: $A=\{1\}$, $B=\{2\}$. A metszetük üres, de $\overline B=H\setminus\{2\}$ nem egyenlő $\{1\}$-gyel. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a megfordítás hamis (diszjunkt halmazok nem feltétlenül egymás komplementerei).</p>`,
"3a": R`<p>Öt kockával $6^5=7776$ egyenlően valószínű kimenetel van. <span class="pt">1 pont</span></p>
<p>Sor kétféle lehet: 1-2-3-4-5 vagy 2-3-4-5-6. (Ez a pont akkor is jár, ha a gondolat csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Mindkét számötös $5!=120$-féle sorrendben jöhet ki. <span class="pt">1 pont</span></p>
<p>A kedvező esetek száma $2\cdot120=240$. <span class="pt">1 pont</span></p>
<p>$P=\dfrac{240}{7776}=\dfrac5{162}\approx0{,}031$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac5{162}\approx0{,}031$.</p>`,
"3b": R`<p>A két kockával 36-féle (egyenlően valószínű) dobás lehetséges. <span class="pt">1 pont</span></p>
<p>Full House vagy Royal pontosan akkor lesz, ha a két kockán azonos szám áll (két 3-as: Royal, más pár: Full House). Ez 6 kedvező dobás. <span class="pt">1 pont</span></p>
<p>$P=\dfrac6{36}=\dfrac16$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az első kocka bármi lehet, a másodiknak ugyanazt kell mutatnia: $\dfrac16$.</p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac16$.</p>`,
"3c": R`<p>A komplementer esemény: egyik dobás sem 6-os; ennek valószínűsége $(1-p)^2$. <span class="pt">1 pont</span></p>
<p>$(1-p)^2=1-0{,}64=0{,}36$. <span class="pt">1 pont</span></p>
<p>Mivel $0\le p\le1$, $1-p=0{,}6$. <span class="pt">1 pont</span></p>
<p>$p=0{,}4$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $2p(1-p)+p^2=0{,}64$, azaz $p^2-2p+0{,}64=0$; ennek 1-nél nem nagyobb gyöke $0{,}4$ (a másik $1{,}6$).</p>
<p><strong>Válasz:</strong> $p=0{,}4$.</p>`,
"4a": R`<p>Az $ABC$ háromszög a négyzet fele. <span class="pt">1 pont</span></p>
<p>Az $AFC$ háromszög az $ABC$ fele: $C$-ből húzott magasságuk közös, alapjaik aránya $AF:AB=1:2$. <span class="pt">1 pont</span></p>
<p>Az $AFQ$ háromszög az $AFC$ háromnegyede: $F$-ből húzott magasságuk közös, alapjaik aránya $AQ:AC=9:12=3:4$. <span class="pt">1 pont</span></p>
<p>Tehát $T_{AFQ}=\dfrac12\cdot\dfrac12\cdot\dfrac34\,T_{ABCD}=\dfrac3{16}\,T_{ABCD}$. <span class="pt">1 pont</span></p>
<p>(Ha konkrét oldalhosszal számolsz, és nem jelzed, hogy ez az általánosság rovására nem megy, legfeljebb 3 pont jár.)</p>
<p><strong>Válasz:</strong> az $AFQ$ háromszög területe a négyzet területének $\dfrac3{16}$ része.</p>`,
"4b": R`<p>$AF=12$, $AC=24\sqrt2$, és az arányokból $AP=\dfrac4{12}AC=8\sqrt2$, $AQ=\dfrac9{12}AC=18\sqrt2$. <span class="pt">2 pont</span></p>
<p>A $PAF$ szög $45^\circ$ (az átló felezi a derékszöget). Koszinusztétel a $PAF$ háromszögben: $FP^2=(8\sqrt2)^2+12^2-2\cdot8\sqrt2\cdot12\cdot\cos45^\circ=128+144-192=80$. <span class="pt">1 pont</span></p>
<p>$FP=\sqrt{80}=4\sqrt5$ ✓. <span class="pt">1 pont</span></p>
<p>Koszinusztétel az $AFQ$ háromszögben: $QF^2=(18\sqrt2)^2+12^2-2\cdot18\sqrt2\cdot12\cdot\cos45^\circ=648+144-432=360$. <span class="pt">1 pont</span></p>
<p>$QF=\sqrt{360}=6\sqrt{10}$ ✓. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $P$-ből és $Q$-ból merőlegest állítva $AB$-re egyenlő szárú derékszögű háromszögek keletkeznek ($AT=TP=8$, $AU=UQ=18$), majd Pitagorasz-tétel: $FP=\sqrt{8^2+4^2}$, $QF=\sqrt{18^2+6^2}$. (Közelítő értékekkel számolva legfeljebb 4 pont jár.)</p>
<p><strong>Válasz:</strong> $FP=4\sqrt5$ és $QF=6\sqrt{10}$, ahogy állítottuk.</p>`,
"4c": R`<p>A két háromszög $Q$-nál lévő szöge közös ($A$, $P$, $Q$ egy egyenesen, $P$ az $A$ és $Q$ között van). <span class="pt">1 pont</span></p>
<p>A közös szöget közrefogó oldalak aránya: $\dfrac{AQ}{QF}=\dfrac{18\sqrt2}{6\sqrt{10}}=\dfrac3{\sqrt5}$ és $\dfrac{QF}{PQ}=\dfrac{6\sqrt{10}}{10\sqrt2}=\dfrac3{\sqrt5}$ (itt $PQ=\dfrac5{12}\cdot24\sqrt2=10\sqrt2$). <span class="pt">2 pont</span></p>
<p>Egy szögük egyenlő, és az azt közrefogó oldalak aránya megegyezik, ezért $AQF\triangle\sim FQP\triangle$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> mindkét háromszög oldalainak aránya $2:\sqrt{10}:3\sqrt2$; vagy koszinusztétellel $\cos PFQ=\dfrac{\sqrt2}2$, tehát van mindkettőben $45^\circ$-os szög a közös $Q$-beli szög mellett.</p>
<p><strong>Válasz:</strong> a két háromszög hasonló (szög és két oldal aránya egyezik).</p>`,
"5a": R`<p>$a_n=\dfrac{n+4}n=1+\dfrac4n$. <span class="pt">1 pont</span></p>
<p>$\lim\limits_{n\to\infty}\dfrac4n=0$, ezért $\lim\limits_{n\to\infty}a_n=1+0=1$. <span class="pt">2 pont</span></p>
<p><em>Más út:</em> definícióval: tetszőleges $\varepsilon>0$-ra $\left|a_n-1\right|=\dfrac4n<\varepsilon$, ha $n>\dfrac4\varepsilon$.</p>
<p><strong>Válasz:</strong> a határérték 1.</p>`,
"5b": R`<p>$a_n=1+\dfrac4n$. <span class="pt">1 pont</span></p>
<p>Az $n$ sorozat szigorúan nő, ezért $\dfrac1n$, így $\dfrac4n$ is szigorúan csökken. <span class="pt">1 pont</span></p>
<p>Tehát $a_n=1+\dfrac4n$ szigorúan monoton csökkenő. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $a_{n+1}-a_n=\dfrac4{n+1}-\dfrac4n=\dfrac{-4}{n(n+1)}<0$.</p>
<p><strong>Válasz:</strong> az állítás igaz, a sorozat szigorúan csökken.</p>`,
"5c": R`<p>$\dfrac{(n+4)!}{n!}=(n+4)(n+3)(n+2)(n+1)$, így az egyenlet $(n+4)(n+3)(n+2)(n+1)=24(n+1)(n+3)$. <span class="pt">1 pont</span></p>
<p>Mivel $n>0$, oszthatunk $(n+1)(n+3)$-mal: $(n+4)(n+2)=24$. <span class="pt">1 pont</span></p>
<p>$n^2+6n-16=0$. <span class="pt">1 pont</span></p>
<p>A gyökök $2$ és $-8$; pozitív egész csak $n=2$. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $\dfrac{6!}{2!}=360$ és $24\cdot3\cdot5=360$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $n=2$.</p>`,
"5d": R`<p>$f(x)=24(x+1)(x+3)=24x^2+96x+72$. <span class="pt">1 pont</span></p>
<p>A felfelé nyíló parabola zérushelyei $-3$ és $-1$; köztük a grafikon az $x$ tengely alatt van. A terület: $\displaystyle\int_{-3}^{-1}(24x^2+96x+72)\,dx$. <span class="pt">1 pont</span></p>
<p>Primitív függvény: $8x^3+48x^2+72x$. <span class="pt">1 pont</span></p>
<p>$(-8+48-72)-(-216+432-216)=-32-0=-32$. <span class="pt">1 pont</span></p>
<p>Mivel a síkidom az $x$ tengely alatt van, a területe 32. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a terület 32 területegység.</p>`,
"6a": R`<p>A napi felülések egy $d=5$ differenciájú számtani sorozat egymást követő tagjai, az első 14 tag összege 1001. (Ez a pont akkor is jár, ha a gondolat csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$S_{14}=\dfrac{2a_1+13\cdot5}2\cdot14=1001$. <span class="pt">1 pont</span></p>
<p>$2a_1+65=143$. <span class="pt">1 pont</span></p>
<p>$a_1=39$. <span class="pt">1 pont</span></p>
<p>$a_{14}=39+13\cdot5=104$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az első napon 39, az utolsón 104 felülést végzett.</p>`,
"6b": R`<p>Legyen az első kör átlagsebessége $v$ km/h; a másodiké $v-3{,}5$. <span class="pt">1 pont</span></p>
<p>Az időtartamok: $\dfrac{5{,}25}v$ és $\dfrac{5{,}25}{v-3{,}5}$ óra. <span class="pt">1 pont</span></p>
<p>A teljes 10,5 km-t 12 km/h átlagsebességgel $\dfrac{10{,}5}{12}=0{,}875$ óra alatt futotta. <span class="pt">1 pont</span></p>
<p>Az egyenlet: $\dfrac{5{,}25}v+\dfrac{5{,}25}{v-3{,}5}=0{,}875$, azaz $\dfrac1v+\dfrac1{v-3{,}5}=\dfrac16$. <span class="pt">1 pont</span></p>
<p>A nevezőkkel szorozva: $6(v-3{,}5)+6v=v(v-3{,}5)$. <span class="pt">1 pont</span></p>
<p>Rendezve: $v^2-15{,}5v+21=0$. <span class="pt">1 pont</span></p>
<p>A gyökök $14$ és $1{,}5$. <span class="pt">1 pont</span></p>
<p>$v=1{,}5$ nem jó, mert akkor a második kör sebessége negatív lenne. <span class="pt">1 pont</span></p>
<p>Tehát $v=14$ km/h és $v-3{,}5=10{,}5$ km/h. Ellenőrzés: $0{,}375+0{,}5=0{,}875$ óra ✓. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az első kör ideje $t$, a másodiké $0{,}875-t$; $\dfrac{5{,}25}t-3{,}5=\dfrac{5{,}25}{0{,}875-t}$, ebből $t=0{,}375$. A két kör átlagsebessége az egyes körök sebességének harmonikus közepe – erre tanult ismeretként hivatkozni is lehet.</p>
<p><strong>Válasz:</strong> az első körben 14 km/h, a másodikban 10,5 km/h volt az átlagsebessége.</p>`,
"6c": R`<p>Két különböző pozitív szám esetén $H<G<A$ (harmonikus &lt; mértani &lt; számtani közép). <span class="pt">2 pont</span></p>
<p>(1 pont jár, ha csak az egyik reláció helyes.)</p>
<p><strong>Válasz:</strong> „Két különböző pozitív valós szám <strong>mértani</strong> közepe mindig nagyobb, mint a <strong>harmonikus</strong> közepe, de kisebb, mint a <strong>számtani</strong> közepe.”</p>`,
"7a": R`<p>Egy homokszem térfogata $\dfrac43\pi\cdot0{,}1^3\approx0{,}00419\ \text{mm}^3$. <span class="pt">1 pont</span></p>
<p>A homok térfogata $0{,}6\cdot2\ \text{dl}=1{,}2\ \text{dl}=0{,}12\ \text{dm}^3=120\,000\ \text{mm}^3$. <span class="pt">2 pont</span></p>
<p>A szemek száma $\approx\dfrac{120\,000}{0{,}00419}\approx28{,}6$ millió. <span class="pt">1 pont</span></p>
<p>Millióra kerekítve 29 millió. (Kerekítés nélkül vagy rossz kerekítéssel ez a pont nem jár.) <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 29 millió homokszem van a pohárban.</p>`,
"7b": R`<p>Az alapkör sugara $1{,}55$ m. <span class="pt">1 pont</span></p>
<p>A magasság $m=\sqrt{1{,}8^2-1{,}55^2}\approx0{,}915$ m. <span class="pt">1 pont</span></p>
<p>$V=\dfrac{1{,}55^2\pi\cdot0{,}915}3\approx2{,}3\ \text{m}^3$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a homokkupac térfogata kb. $2{,}3\ \text{m}^3$.</p>`,
"7c": R`<p>Legyen a sugár $r$, a magasság $m$; az alkotó miatt $r^2+m^2=1{,}8^2$, így $r^2=3{,}24-m^2$. <span class="pt">1 pont</span></p>
<p>$V=\dfrac{r^2\pi m}3=\dfrac\pi3(3{,}24m-m^3)$. <span class="pt">1 pont</span></p>
<p>A $V\colon\,]0;1{,}8[\,\to\mathbb R$ függvénynek ott lehet maximuma, ahol a deriváltja 0. (Ez a pont akkor is jár, ha a gondolat csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$V'(m)=\dfrac\pi3(3{,}24-3m^2)=0$. <span class="pt">1 pont</span></p>
<p>$m=\sqrt{1{,}08}\approx1{,}04$ m (mert $m>0$). <span class="pt">1 pont</span></p>
<p>Itt $V'$ pozitívból negatívba vált (vagy $V''(m)=-2\pi m<0$), tehát ez abszolút maximum. <span class="pt">1 pont</span></p>
<p>$r=\sqrt{3{,}24-1{,}08}=\sqrt{2{,}16}\approx1{,}47$ m. <span class="pt">1 pont</span></p>
<p>$V_{\max}\approx2{,}35\ \text{m}^3$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az alkotó és az alaplap hajlásszögével ($\alpha$) $r=1{,}8\cos\alpha$, $m=1{,}8\sin\alpha$; a maximum $\operatorname{tg}\alpha=\dfrac1{\sqrt2}$-nél van. (Mértékegység nélküli válaszokért összesen 1 pont levonás.)</p>
<p><strong>Válasz:</strong> $r\approx1{,}47$ m, $m\approx1{,}04$ m, a maximális térfogat kb. $2{,}35\ \text{m}^3$.</p>`,
"8a": R`<p>Teljes négyzetté alakítva: $(x-2)^2+(y-6)^2=13+4+36=53$. <span class="pt">1 pont</span></p>
<p>A sugár $\sqrt{53}$. <span class="pt">1 pont</span></p>
<p>A középpont $(2;6)$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $r=\sqrt{53}\approx7{,}28$, $K(2;6)$.</p>`,
"8b": R`<p>Az oldalak a két pont távolságának képletével: $AB=9\sqrt2$, $CD=5\sqrt2$, $AD=BC=\sqrt{106}$. <span class="pt">2 pont</span></p>
<p>$D$-ből merőlegest bocsátunk $AB$-re, a talppont $T$. Az $ATD$ derékszögű háromszögben $TD$ a trapéz magassága, az $A$-nál lévő szög a trapéz alapon fekvő szöge. <span class="pt">1 pont</span></p>
<p>A szimmetria miatt $AT=\dfrac{AB-CD}2=2\sqrt2$. <span class="pt">1 pont</span></p>
<p>$m=\sqrt{AD^2-AT^2}=\sqrt{106-8}=\sqrt{98}=7\sqrt2\approx9{,}90$. <span class="pt">1 pont</span></p>
<p>$\cos\alpha=\dfrac{AT}{AD}=\dfrac{2\sqrt2}{\sqrt{106}}\approx0{,}2747$ (vagy $\operatorname{tg}\alpha=\dfrac{7\sqrt2}{2\sqrt2}=3{,}5$). <span class="pt">1 pont</span></p>
<p>$\alpha\approx74{,}05^\circ$. <span class="pt">1 pont</span></p>
<p>A hegyesszögek $\approx74{,}05^\circ$-osak, a tompaszögek $\approx180^\circ-74{,}05^\circ=105{,}95^\circ$-osak. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az átlók ($AC$ függőleges, $BD$ vízszintes) merőlegesek, ezért a terület $\dfrac{14\cdot14}2=98$; ebből $\dfrac{(9\sqrt2+5\sqrt2)m}2=98$ adja $m$-et, a szöget pedig koszinusztétel vagy skaláris szorzat.</p>
<p><strong>Válasz:</strong> $m=7\sqrt2\approx9{,}90$; a szögek kb. $74{,}05^\circ$, $74{,}05^\circ$, $105{,}95^\circ$, $105{,}95^\circ$.</p>`,
"8c": R`<p>Az 53-at két egész szám négyzetösszegeként kell felírni: $0+53$, $1+52$, $4+49$, $9+44$, $16+37$, $25+28$ közül csak $4+49$ jó, tehát a koordináták négyzetei 4 és 49. <span class="pt">2 pont</span></p>
<p>Az $x$ így négyféle lehet: $2$, $-2$, $7$, $-7$. <span class="pt">1 pont</span></p>
<p>Mindegyikhez két $y$ tartozik (pl. $x=2$-höz $y=\pm7$). <span class="pt">1 pont</span></p>
<p>Összesen 8 pont: $(\pm2;\pm7)$, $(\pm7;\pm2)$. <span class="pt">1 pont</span></p>
<p>(A 8 pont indoklás nélküli felsorolása 3 pontot ér; további 2 pont jár annak igazolásáért, hogy több nincs.)</p>
<p><strong>Válasz:</strong> 8 ilyen pont van.</p>`,
"9a": R`<p>A $k$ pontú teljes gráfnak $\dfrac{k(k-1)}2$, a $2k$ pontúnak $\dfrac{2k(2k-1)}2$ éle van. <span class="pt">1 pont</span></p>
<p>$\dfrac{k(k-1)}2+\dfrac{2k(2k-1)}2=697$. <span class="pt">1 pont</span></p>
<p>Rendezve: $5k^2-3k-1394=0$. <span class="pt">1 pont</span></p>
<p>A negatív gyök ($-16{,}4$) nem megoldás. <span class="pt">1 pont</span></p>
<p>$k=17$ (ellenőrzés: $136+561=697$ ✓). <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $k=17$.</p>`,
"9b": R`<p>A bajnokságban $\binom62=15$ mérkőzés van. <span class="pt">1 pont</span></p>
<p>Ebből 3-at $\binom{15}3=455$-féleképpen sorsolhatnak (összes eset). <span class="pt">1 pont</span></p>
<p>Kedvező: a mindhárom meccsen szereplő csapat 6-féle, és az ő 5 meccséből 3-at $\binom53=10$-féleképpen választhatunk; $6\cdot10=60$ eset. (Egy csapat legfeljebb egy ilyen hármasban lehet a „közös” csapat, így nincs kétszer számolt eset.) <span class="pt">2 pont</span></p>
<p>$P=\dfrac{60}{455}=\dfrac{12}{91}\approx0{,}132$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> gráffal: a második él $\dfrac8{14}$, a harmadik $\dfrac3{13}$ valószínűséggel csatlakozik a közös csúcshoz: $\dfrac47\cdot\dfrac3{13}=\dfrac{12}{91}$.</p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac{12}{91}\approx0{,}132$.</p>`,
"9c": R`<p>Hatpontú gráfban (pontok: emberek, élek: kézfogások) a fokszámok 0 és 5 között vannak, de 0 és 5 egyszerre nem fordulhat elő. Így az öt különböző fokszám vagy $0;1;2;3;4$, vagy $1;2;3;4;5$. <span class="pt">2 pont</span></p>
<p>Első eset: a 4-es fokú pont a 0-s kivételével mindenkivel, a 3-as fokú a 0-s és 1-es kivételével mindenkivel össze van kötve. <span class="pt">1 pont</span></p>
<p>Ekkor a hatodik pont foka csak 2 lehet, az élek száma $\dfrac{0+1+2+2+3+4}2=6$. <span class="pt">1 pont</span></p>
<p>Második eset: az 5-ös fokú mindenkivel, a 4-es fokú az 1-es kivételével mindenkivel, a 3-as fokú az 1-es és 2-es kivételével mindenkivel össze van kötve. <span class="pt">1 pont</span></p>
<p>Ekkor a hatodik pont foka csak 3 lehet, az élek száma $\dfrac{1+2+3+3+4+5}2=9$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 6 vagy 9 kézfogás történhetett.</p>`
};
})();

