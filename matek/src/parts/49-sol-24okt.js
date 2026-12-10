
/* 2024. október – megoldások. Gondolatmenet és részpontok: hivatalos javítási-értékelési útmutató
   (e_mat_24okt_ut.pdf); a megfogalmazás saját. */
(function () {
const R = String.raw;
(window.EXAM_SOL = window.EXAM_SOL || {})["24okt"] = {
"1a": R`<p>Az állítás igaz. <span class="pt">1 pont</span></p>
<p>Indoklás: ha $a>6$ és $b>8$, akkor $\dfrac{a+b}2>\dfrac{6+8}2=7$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> igaz.</p>`,
"1b": R`<p>A megfordítás: „Ha $a$ és $b$ számtani közepe nagyobb 7-nél, akkor $a>6$ és $b>8$.” <span class="pt">1 pont</span></p>
<p>A megfordítás hamis. <span class="pt">1 pont</span></p>
<p>Ellenpélda: $a=5$, $b=11$: a számtani közép 8, de $a>6$ nem teljesül. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a megfordítás hamis.</p>`,
"1c": R`<p>A harmonikus közép $\dfrac2{\frac17+\frac1x}$ (vagy $\dfrac{2\cdot7x}{7+x}$), így $\dfrac2{\frac17+\frac1x}=10$, $x>0$. <span class="pt">1 pont</span></p>
<p>Átalakítva: $\dfrac{14x}{x+7}=10$. <span class="pt">1 pont</span></p>
<p>$14x=10x+70$. <span class="pt">1 pont</span></p>
<p>$x=17{,}5$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $x=17{,}5$.</p>`,
"1d": R`<p>Egy „és” kapcsolat csak úgy igaz, ha minden tagja igaz: $A\wedge\neg B$ igaz, tehát $A$ igaz és $B$ hamis. Az $A\vee\neg C$ ekkor $A$ miatt már igaz, így $C$-ről semmit nem tudunk.</p>
<p>$A$: biztosan igaz. <span class="pt">1 pont</span></p>
<p>$B$: biztosan hamis. <span class="pt">1 pont</span></p>
<p>$C$: nem lehet eldönteni. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $A$ biztosan igaz, $B$ biztosan hamis, $C$ logikai értéke nem dönthető el.</p>`,
"2a": R`<p>Az adatok: $T(0)=75$, $H=25$, $t=15$, $c=-0{,}209$. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$T(15)=25+(75-25)\cdot2^{-0{,}209\cdot15}$ <span class="pt">1 pont</span></p>
<p>$=25+50\cdot2^{-3{,}135}\approx$ <span class="pt">1 pont</span></p>
<p>$\approx30{,}7$ °C. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> negyedóra múlva kb. $30{,}7$ °C-os lesz a kávé.</p>`,
"2b": R`<p>$25{,}5=25+50\cdot2^{-0{,}209t}$ <span class="pt">1 pont</span></p>
<p>$0{,}01=2^{-0{,}209t}$ <span class="pt">1 pont</span></p>
<p>$-0{,}209t=\log_2 0{,}01=\dfrac{\lg0{,}01}{\lg2}\approx-6{,}644$ <span class="pt">1 pont</span></p>
<p>$t\approx31{,}8$ perc. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 32 perc múlva hűl le $25{,}5$ °C-ra.</p>`,
"2c": R`<p>$40=H+(85-H)\cdot2^{-0{,}209\cdot10}$ <span class="pt">1 pont</span></p>
<p>$2^{-2{,}09}\approx0{,}235$, így $40=H+(85-H)\cdot0{,}235$. <span class="pt">1 pont</span></p>
<p>$40=0{,}765H+19{,}975$ <span class="pt">1 pont</span></p>
<p>$H\approx26{,}2$ °C. <span class="pt">1 pont</span></p>
<p>(Ha több válasz mértékegység nélkül szerepel, a feladatban összesen 1 pont levonás.)</p>
<p><strong>Válasz:</strong> a szoba hőmérséklete kb. $26{,}2$ °C.</p>`,
"3a": R`<p>I. eset: $2\sin^2x+7\sin x+1=5$, azaz $2\sin^2x+7\sin x-4=0$. <span class="pt">1 pont</span></p>
<p>Ez $\sin x$-ben másodfokú, gyökei $0{,}5$ és $-4$. <span class="pt">1 pont</span></p>
<p>II. eset: $2\sin^2x+7\sin x+1=-5$, azaz $2\sin^2x+7\sin x+6=0$. <span class="pt">1 pont</span></p>
<p>Gyökei $-1{,}5$ és $-2$. <span class="pt">1 pont</span></p>
<p>Mivel $-1\le\sin x\le1$, csak $\sin x=0{,}5$ lehetséges. <span class="pt">1 pont</span></p>
<p>$x=\dfrac\pi6+2k\pi$ vagy $x=\dfrac{5\pi}6+2k\pi$, $k\in\mathbb Z$. <span class="pt">2 pont</span></p>
<p>Ellenőrzés behelyettesítéssel ($\left|2\cdot\frac14+\frac72+1\right|=5$ ✓) vagy ekvivalens lépésekre hivatkozva. <span class="pt">1 pont</span></p>
<p>(Fokban megadott vagy periódus nélküli válaszért 1-1 pont levonás.)</p>
<p><strong>Válasz:</strong> $x=\dfrac\pi6+2k\pi$ vagy $x=\dfrac{5\pi}6+2k\pi$ ($k\in\mathbb Z$).</p>`,
"3b": R`<p>A $\left[\frac\pi6;\frac{5\pi}6\right]$ intervallumon $\sin x>0$, így a terület $\displaystyle T=\int_{\pi/6}^{5\pi/6}\sin x\,dx$. <span class="pt">1 pont</span></p>
<p>$=\Big[-\cos x\Big]_{\pi/6}^{5\pi/6}$ <span class="pt">1 pont</span></p>
<p>$=-\left(-\dfrac{\sqrt3}2\right)-\left(-\dfrac{\sqrt3}2\right)$ <span class="pt">1 pont</span></p>
<p>$=\sqrt3\approx1{,}73$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a terület $\sqrt3\approx1{,}73$ területegység.</p>`,
"4a": R`<p>A $120^\circ$-os szög a legnagyobb, így a leghosszabb, $c=a+8$ oldallal szemközt van. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Koszinusztétel: $(a+8)^2=a^2+(a+4)^2-2a(a+4)\cos120^\circ$. <span class="pt">1 pont</span></p>
<p>Mivel $\cos120^\circ=-\frac12$, rendezve: $2a^2-4a-48=0$, azaz $a^2-2a-24=0$. <span class="pt">2 pont</span></p>
<p>Pozitív gyöke $a=6$ (a $-4$ nem lehet oldalhossz). <span class="pt">1 pont</span></p>
<p>Az oldalak 6, 10 és 14 cm (a háromszög-egyenlőtlenség teljesül; ellenőrzés: $36+100+60=196=14^2$ ✓). <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az oldalak 6 cm, 10 cm és 14 cm.</p>`,
"4b": R`<p>A leghosszabb oldal $c=a+8=24$, így a másik kettő 16 cm és 20 cm. <span class="pt">1 pont</span></p>
<p>A félkerület $s=\dfrac{16+20+24}2=30$ cm. <span class="pt">1 pont</span></p>
<p>Hérón-képlettel: $T=\sqrt{s(s-a)(s-b)(s-c)}=\sqrt{30\cdot14\cdot10\cdot6}$ <span class="pt">2 pont</span></p>
<p>$=60\sqrt7\approx158{,}7\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> koszinusztétellel a 16 cm-rel szemközti szög $\cos\alpha=0{,}75$, $\alpha\approx41{,}4^\circ$, és $T=\dfrac{24\cdot20\cdot\sin\alpha}2$; vagy a 24 cm-es oldalhoz tartozó magasság Pitagorasz-tétellel ($m=\sqrt{175}$).</p>
<p><strong>Válasz:</strong> a terület $60\sqrt7\approx158{,}7\ \text{cm}^2$.</p>`,
"4c": R`<p>A leghosszabb oldal $c$, ezért a háromszög pontosan akkor létezik, ha $a+b>c$ (a többi egyenlőtlenség magától teljesül). <span class="pt">1 pont</span></p>
<p>$a+(a+4)>a+8$, <span class="pt">1 pont</span></p>
<p>ahonnan $a>4$. <span class="pt">1 pont</span></p>
<p>A kerület $K=3a+12>3\cdot4+12=24$ cm. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> minden ilyen háromszögben $a>4$, ezért a kerület valóban nagyobb 24 cm-nél.</p>`,
"5a": R`<p>Átlag: $\dfrac{1+2+2+3+3+3}6=\dfrac73\approx2{,}33$. <span class="pt">1 pont</span></p>
<p>Szórás: $\sqrt{\dfrac{\left(\frac43\right)^2+2\left(\frac13\right)^2+3\left(\frac23\right)^2}6}=\sqrt{\dfrac59}=\dfrac{\sqrt5}3\approx0{,}745$. <span class="pt">2 pont</span></p>
<p>(A pontok számológéppel helyesen kapott értékekért is járnak.)</p>
<p><strong>Válasz:</strong> az átlag $\frac73\approx2{,}33$, a szórás $\approx0{,}745$.</p>`,
"5b": R`<p>Az 1-es a hat dobás bármelyike lehet: 6 lehetőség. <span class="pt">1 pont</span></p>
<p>A maradék öt helyből a két 2-es helye $\binom52=10$-féle (a többi helyen 3-as áll). <span class="pt">1 pont</span></p>
<p>Összesen $6\cdot10=60$. (Ismétléses permutációval: $\dfrac{6!}{2!\cdot3!}=60$.) <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 60 ilyen dobássorozat van.</p>`,
"5c": R`<p>Az összes eset 36. <span class="pt">1 pont</span></p>
<p>A szorzat pontosan akkor osztható 2-vel, de 4-gyel nem, ha az egyik szám páros, de 4-gyel nem osztható (2 vagy 6), a másik páratlan (1, 3 vagy 5). <span class="pt">1 pont</span></p>
<p>A két szám kétféle sorrendben jöhet: $2\cdot2\cdot3=12$ kedvező eset. <span class="pt">2 pont</span></p>
<p>$P=\dfrac{12}{36}=\dfrac13$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> komplementerrel: $1-\dfrac14-\dfrac16-\dfrac14=\dfrac13$ (két páratlan; egy 4-es és egy páratlan; két páros). A 6×6-os szorzattábla rendezett kitöltése is teljes értékű.</p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac13$.</p>`,
"5d": R`<p>A $B\cap C$ halmaz üres: ha $k=z$, a szorzat $k^2$, ami nem prím. Ezért mindkét tartomány üres (satírozandó), amely $B$-hez és $C$-hez is tartozik ($A\cap B\cap C$ és $(B\cap C)\setminus A$).</p>
<p>A többi hat tartomány egy-egy jó számpárral:</p>
<table class="ex-table"><tr><th>tartomány</th><th>példa</th><th>indok</th></tr>
<tr><td>csak $A$</td><td>$(1;4)$</td><td>összeg 5 prím, szorzat 4, $k\ne z$</td></tr>
<tr><td>csak $B$</td><td>$(1;3)$</td><td>szorzat 3 prím, összeg 4</td></tr>
<tr><td>csak $C$</td><td>$(2;2)$</td><td>összeg 4, szorzat 4</td></tr>
<tr><td>$A\cap B$, nem $C$</td><td>$(1;2)$</td><td>összeg 3, szorzat 2 prím</td></tr>
<tr><td>$A\cap C$, nem $B$</td><td>$(1;1)$</td><td>összeg 2 prím, szorzat 1</td></tr>
<tr><td>egyikben sem</td><td>$(2;4)$</td><td>összeg 6, szorzat 8</td></tr></table>
<p>Helyesen kitöltött halmazábra. <span class="pt">5 pont</span></p>
<p>(8 jó tartomány: 5 pont; 7: 4 pont; 5–6: 3 pont; 3–4: 2 pont; 1–2: 1 pont. Egy nem üres tartomány akkor jó, ha van benne jó és nincs benne rossz számpár; üres tartomány akkor, ha be van satírozva.)</p>
<p><strong>Válasz:</strong> a $B\cap C$ (két tartomány) üres; a többi tartományba például a táblázat számpárjai kerülnek.</p>`,
"6a": R`<p>A háromszög területe $\dfrac{12^2\sin75^\circ}2\approx69{,}5\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>Az $OCD$ körcikk területe $\dfrac{75}{360}\cdot8^2\pi\approx41{,}9\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>A szürke rész területe $69{,}5-41{,}9\approx27{,}6\ \text{cm}^2$. <span class="pt">1 pont</span></p>
<p>Koszinusztétellel $AB=\sqrt{12^2+12^2-2\cdot12\cdot12\cos75^\circ}\approx$ <span class="pt">1 pont</span></p>
<p>$\approx14{,}6$ cm. <span class="pt">1 pont</span></p>
<p>A $CD$ ív hossza $\dfrac{75}{360}\cdot2\cdot8\pi\approx10{,}5$ cm. <span class="pt">1 pont</span></p>
<p>$CA=DB=12-8=4$ cm. <span class="pt">1 pont</span></p>
<p>A kerület $14{,}6+4+10{,}5+4\approx33{,}1$ cm. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a terület kb. $27{,}6\ \text{cm}^2$, a kerület kb. $33{,}1$ cm.</p>`,
"6b": R`<p>A $B$-ből az $OA$ egyenesére bocsátott merőleges hossza $12\sin75^\circ\approx11{,}6$ cm. <span class="pt">1 pont</span></p>
<p>A forgástest két, közös alapkörű forgáskúp egyesítése: az alapkör sugara $\approx11{,}6$ cm, a magasságok összege $OA=12$ cm (a talppont $O$-tól $12\cos75^\circ\approx3{,}1$ cm-re, az $OA$ szakaszon van). <span class="pt">2 pont</span></p>
<p>$V=\dfrac{r^2\pi\cdot12}3\approx1690\ \text{cm}^3$ (11,6-del számolva $\approx1691$, pontosan $576\pi\sin^2 75^\circ\approx1688\ \text{cm}^3$). <span class="pt">1 pont</span></p>
<p>(Ha több válasz mértékegység nélkül szerepel, a 6. feladatban összesen 1 pont levonás.)</p>
<p><strong>Válasz:</strong> a forgástest térfogata kb. $1690\ \text{cm}^3$.</p>`,
"6c": R`<p>Az ábrán az $O$-ból induló szakasz a körcikket két kisebb körcikkre, a szürke részt két darabra vágja. Szomszédos: a két belső rész egymással, a két külső rész egymással, és mindegyik belső rész a mellette lévő külsővel. Az átlósan elhelyezkedő részek csak egy pontban érintkeznek, így nem szomszédosak (a négy tartomány „körbe” van kötve).</p>
<p>Két szomszédos tartományt (pl. a bal belsőt és a jobb belsőt) $3\cdot2=6$-féleképpen színezhetünk. <span class="pt">1 pont</span></p>
<p>Ha a jobb külső rész színe megegyezik a bal belsőével, akkor a bal külső rész 2-féle lehet. <span class="pt">1 pont</span></p>
<p>Ha a jobb külső rész a harmadik színt kapja, akkor a bal külső rész színe egyértelmű (a jobb belsővel azonos). <span class="pt">1 pont</span></p>
<p>Összesen $6\cdot(2+1)=18$ színezés. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> két színnel $3\cdot2=6$, három színnel $3\cdot2\cdot2=12$ színezés, összesen 18. A rendezett felsorolás is teljes értékű.</p>
<p><strong>Válasz:</strong> 18-féleképpen.</p>`,
"7a": R`<p>Az üresen maradó három szekrényt vizsgáljuk; bármely három egyforma valószínűséggel marad üresen; az összes eset $\binom{36}3=7140$. <span class="pt">1 pont</span></p>
<p>Egy sorból hármat $\binom{12}3=220$-féleképpen, így $A$-hoz $3\cdot220=660$ kedvező eset tartozik. <span class="pt">1 pont</span></p>
<p>$P(A)=\dfrac{660}{7140}\approx0{,}092$. <span class="pt">1 pont</span></p>
<p>Három különböző sorból egy-egy szekrény: $12^3=1728$ eset. <span class="pt">1 pont</span></p>
<p>$P(B)=\dfrac{1728}{7140}\approx0{,}242$. <span class="pt">1 pont</span></p>
<p>Tehát $B$ valószínűsége a nagyobb. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> sorrendben húzva $P(A)=\dfrac{11}{35}\cdot\dfrac{10}{34}$, $P(B)=\dfrac{24}{35}\cdot\dfrac{12}{34}$.</p>
<p><strong>Válasz:</strong> a $B$ esemény valószínűsége nagyobb ($\approx0{,}242$ vs. $\approx0{,}092$).</p>`,
"7b": R`<p>A leghosszabb pálca a téglatest testátlója mentén fér el. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$d=\sqrt{20^2+35^2+30^2}=\sqrt{2525}\approx$ <span class="pt">1 pont</span></p>
<p>$\approx50$ cm. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 50 cm hosszú pálca fér el.</p>`,
"7c": R`<p>A kulcsok $4!=24$-féleképpen oszthatók ki. <span class="pt">1 pont</span></p>
<p>Mind a négyen a saját kulcsukat kapják: 1 eset. <span class="pt">1 pont</span></p>
<p>Pontosan hárman nem kaphatják vissza a sajátjukat, mert akkor a negyedik is a sajátját kapná. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Ha pontosan ketten kapják vissza, a másik kettő egymásét kapja. <span class="pt">1 pont</span></p>
<p>A két „szerencsés” lány $\binom42=6$-féleképpen választható. <span class="pt">1 pont</span></p>
<p>Kedvező esetek: $1+6=7$. <span class="pt">1 pont</span></p>
<p>$P=\dfrac7{24}\approx0{,}292$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac7{24}\approx0{,}292$.</p>`,
"8a": R`<p>1 tonna $=1\,000\,000$ g. <span class="pt">1 pont</span></p>
<p>35 g-ban 1000 mag van, így $\dfrac{1\,000\,000}{35}\cdot1000\approx28{,}57$ millió mag. <span class="pt">1 pont</span></p>
<p>Normálalakban kb. $2{,}857\cdot10^7$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. $2{,}857\cdot10^7$ mag.</p>`,
"8b": R`<p>Egy rész $1000:8=125$ kg. <span class="pt">1 pont</span></p>
<p>Az idő $8\cdot\left(\dfrac{125^2}{40}+90\right)=3845$ perc. <span class="pt">1 pont</span></p>
<p>$3845:60\approx64$ óra. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> kb. 64 óra alatt végez.</p>`,
"8c": R`<p>$n$ részre osztva egy rész $\dfrac{1000}n$ kg. <span class="pt">1 pont</span></p>
<p>A teljes idő $n\left(\dfrac1{40}\cdot\dfrac{1000^2}{n^2}+90\right)=\dfrac{25\,000}n+90n$ perc. <span class="pt">2 pont</span></p>
<p>Vizsgáljuk az $f\colon\mathbb R^+\to\mathbb R$, $f(x)=\dfrac{25\,000}x+90x$ függvényt; minimuma ott lehet, ahol a deriváltja 0. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$f'(x)=-\dfrac{25\,000}{x^2}+90=0$ <span class="pt">1 pont</span></p>
<p>$x=\sqrt{\dfrac{25\,000}{90}}=\dfrac{50}3\approx16{,}67$. <span class="pt">1 pont</span></p>
<p>Ennél kisebb $x$-re $f'<0$, nagyobbra $f'>0$ (vagy $f''(x)=\dfrac{50\,000}{x^3}>0$), így ez abszolút minimumhely. <span class="pt">1 pont</span></p>
<p>Mivel $n$ egész, a minimum $n=16$-nál vagy $n=17$-nél van. <span class="pt">1 pont</span></p>
<p>$f(16)=3002{,}5$ és $f(17)\approx3000{,}6$, tehát $n=17$ a legjobb. <span class="pt">1 pont</span></p>
<p>Ekkor az idő $\approx3000{,}6$ perc $\approx50$ óra. <span class="pt">1 pont</span></p>
<p><em>Megjegyzés:</em> deriválás nélkül is megy: $\dfrac{25\,000}x+90x\ge2\sqrt{25\,000\cdot90}=3000$ (számtani–mértani közép), egyenlőség $x=\frac{50}3$-nál; ezután ugyanígy kell a két szomszédos egészet összehasonlítani.</p>
<p><strong>Válasz:</strong> 17 egyenlő részre kell osztani; a minimális idő kb. 50 óra.</p>`,
"9a": R`<p>$\left|2\cdot\left(-\frac12\right)^n\right|<10^{-7}$, <span class="pt">1 pont</span></p>
<p>azaz $\dfrac1{2^{n-1}}<10^{-7}$, vagyis $10^7<2^{n-1}$. <span class="pt">1 pont</span></p>
<p>A $\log_2$ függvény szigorúan nő, ezért <span class="pt">1 pont</span></p>
<p>$\log_2 10^7<n-1$, <span class="pt">1 pont</span></p>
<p>$n>\log_2 10^7+1\approx24{,}3$. <span class="pt">1 pont</span></p>
<p>A legkisebb ilyen egész $n=25$. <span class="pt">1 pont</span></p>
<p>(Az első 25 tag észszerű kerekítéssel való kiszámítása is teljes értékű, ha a válasz helyes.)</p>
<p><strong>Válasz:</strong> $n=25$.</p>`,
"9b": R`<p>Az első tag $a_1=2\cdot\left(-\frac12\right)=-1$, <span class="pt">1 pont</span></p>
<p>a hányados $q=-\dfrac12$. <span class="pt">1 pont</span></p>
<p>$S_{10}=a_1\cdot\dfrac{q^{10}-1}{q-1}=(-1)\cdot\dfrac{\frac1{1024}-1}{-\frac32}=-\dfrac{1023}{1024}\cdot\dfrac23=-\dfrac{2046}{3072}$ <span class="pt">1 pont</span></p>
<p>$=-\dfrac{341}{512}$ (a 341 és az 512 relatív prímek, mert 512 a 2 hatványa, 341 páratlan). <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $S_{10}=-\dfrac{341}{512}$.</p>`,
"9c": R`<p>Behelyettesítve: $2b_{n+2}-b_{n+1}-b_n=2\left[2\left(-\frac12\right)^{n+2}+2\right]-\left[2\left(-\frac12\right)^{n+1}+2\right]-\left[2\left(-\frac12\right)^n+2\right]$. <span class="pt">2 pont</span></p>
<p>A konstansok: $4-2-2=0$. A hatványokat $\left(-\frac12\right)^n$-nel kifejezve: $4\cdot\frac14\left(-\frac12\right)^n-2\cdot\left(-\frac12\right)\left(-\frac12\right)^n-2\left(-\frac12\right)^n$. <span class="pt">2 pont</span></p>
<p>Kiemelve: $\left(-\frac12\right)^n\cdot(1+1-2)$ <span class="pt">1 pont</span></p>
<p>$=0$ minden $n$-re. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $b_n=a_n+2$, és $2a_{n+2}-a_{n+1}-a_n=a_n\left(2\cdot\frac14+\frac12-1\right)=0$; vagy átrendezve $b_{n+2}=\dfrac{b_{n+1}+b_n}2$ (minden tag az előző kettő számtani közepe).</p>
<p><strong>Válasz:</strong> az egyenlőség minden pozitív egész $n$-re teljesül.</p>`
};
})();

