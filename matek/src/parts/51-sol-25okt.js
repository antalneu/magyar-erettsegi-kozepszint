
/* 2025. október – megoldások. Gondolatmenet és részpontok: hivatalos javítási-értékelési útmutató
   (e_mat_25okt_ut.pdf); a megfogalmazás saját. A 6. feladat betűjelei (A–H) a megoldásba ágyazott, betűzött kalap-ábrán szerepelnek (js/exam-figs.js). */
(function () {
const R = String.raw;
(window.EXAM_SOL = window.EXAM_SOL || {})["25okt"] = {
"1a": R`<p>$78\cdot3^{x-1}=26\cdot3^x$ és $9^{x+1}=9\cdot9^x$, így az egyenlet $9\cdot9^x+26\cdot3^x-3=0$. <span class="pt">1 pont</span></p>
<p>Mivel $9^x=(3^x)^2$, ez $3^x$-ben másodfokú: $9y^2+26y-3=0$, ahol $y=3^x$. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>A gyökök $y=-3$ és $y=\dfrac19$. <span class="pt">1 pont</span></p>
<p>$3^x=-3$-nak nincs megoldása ($3^x>0$). <span class="pt">1 pont</span></p>
<p>$3^x=\dfrac19$-ből $x=-2$. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $9^{-1}+78\cdot3^{-3}-3=\frac3{27}+\frac{78}{27}-\frac{81}{27}=0$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $x=-2$.</p>`,
"1b": R`<p>Legyen a hányados $q$: $b_5=b_2q^3$, azaz $162=48q^3$, <span class="pt">1 pont</span></p>
<p>így $q^3=3{,}375$, $q=1{,}5$. <span class="pt">1 pont</span></p>
<p>$b_1=\dfrac{48}{1{,}5}=32$. <span class="pt">1 pont</span></p>
<p>$b_n=32\cdot1{,}5^{n-1}>10^7$, azaz $1{,}5^{n-1}>312\,500$. <span class="pt">1 pont</span></p>
<p>Az $1{,}5$ alapú exponenciális (logaritmus)függvény szigorúan nő, <span class="pt">1 pont</span></p>
<p>ezért $n-1>\log_{1{,}5}312\,500\approx31{,}2$, <span class="pt">1 pont</span></p>
<p>vagyis $n>32{,}2$, tehát $n\ge33$. <span class="pt">1 pont</span></p>
<p>(Tagok felsorolásával vagy egyenlettel dolgozva, a szigorú monotonitásra való hivatkozás nélkül legfeljebb 6 pont jár.)</p>
<p><strong>Válasz:</strong> $n\ge33$ esetén ($b_{32}\approx9{,}2\cdot10^6$, $b_{33}\approx1{,}38\cdot10^7$).</p>`,
"2a": R`<p>Legyen az elővételben vett jegyek száma $x$, a helyszínieké $917-x$. <span class="pt">1 pont</span></p>
<p>$2500x+3000(917-x)=2\,380\,000$ <span class="pt">1 pont</span></p>
<p>$2\,751\,000-500x=2\,380\,000$, azaz $500x=371\,000$. <span class="pt">1 pont</span></p>
<p>$x=742$ jegy elővételben, <span class="pt">1 pont</span></p>
<p>és $917-742=175$ a helyszínen. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $2500\cdot742+3000\cdot175=1\,855\,000+525\,000=2\,380\,000$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 175-en vettek jegyet a helyszínen, 742-en elővételben.</p>`,
"2b": R`<p>Két hajót $\binom{40}2=780$-féleképpen húzhat ki (összes eset). <span class="pt">1 pont</span></p>
<p>Egy nyerőt és egy nem nyerőt $\binom51\binom{35}1=175$-féleképpen (kedvező esetek). <span class="pt">1 pont</span></p>
<p>$P=\dfrac{175}{780}=\dfrac{35}{156}\approx0{,}224$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $\dfrac5{40}\cdot\dfrac{35}{39}+\dfrac{35}{40}\cdot\dfrac5{39}$.</p>
<p><strong>Válasz:</strong> a valószínűség $\dfrac{35}{156}\approx0{,}224$.</p>`,
"2c": R`<p>Holtverseny nélkül $3!=6$ sorrend van. <span class="pt">1 pont</span></p>
<p>Holtverseny az 1–2. helyen: aszerint, ki a harmadik, 3 lehetőség. <span class="pt">1 pont</span></p>
<p>Holtverseny a 2–3. helyen: aszerint, ki az első, szintén 3 lehetőség. <span class="pt">1 pont</span></p>
<p>Hármas holtverseny: 1 lehetőség. <span class="pt">1 pont</span></p>
<p>Összesen $6+3+3+1=13$. <span class="pt">1 pont</span></p>
<p>(A lehetséges sorrendek rendezett, teljes felsorolása is teljes pontszámot ér.)</p>
<p><strong>Válasz:</strong> 13-féle sorrendben végezhetnek.</p>`,
"3a": R`<p>Rendszerezett felsorolás az utak hossza szerint:</p>
<p>3 élből álló utak: $ABDF$, $ACDF$, $ACEF$ (3 db).<br>4 élből álló utak: $ABCDF$, $ABCEF$, $ABDEF$, $ACBDF$, $ACDEF$, $ACEDF$ (6 db).<br>5 élből álló utak: $ABCDEF$, $ABCEDF$, $ABDCEF$, $ACBDEF$ (4 db). <span class="pt">4 pont</span></p>
<p>Összesen $3+6+4=13$ út. <span class="pt">1 pont</span></p>
<p>(Felsorolásnál 3–5 jó út 1, 6–8 jó út 2, 9–10 jó út 3, 11–12 jó út 4 pontot ér.)</p>
<p><em>Más út:</em> esetszétválasztás az első lépések szerint: $ABC\ldots$ 4, $ABD\ldots$ 3, $ACB\ldots$ 2, $ACD\ldots$ 2, $ACE\ldots$ 2; összesen 13.</p>
<p><strong>Válasz:</strong> 13 ilyen út van.</p>`,
"3b": R`<p>$a^2+2ab+b^2-c^2=(a+b)^2-c^2=$ <span class="pt">1 pont</span></p>
<p>$=(a+b+c)(a+b-c)$. <span class="pt">1 pont</span></p>
<p>A háromszög-egyenlőtlenség miatt $a+b>c$. <span class="pt">1 pont</span></p>
<p>Így mindkét tényező pozitív, a szorzat is pozitív, az állítás igaz. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> koszinusztétellel $a^2+2ab+b^2-c^2=2ab(1+\cos\gamma)>0$, mert háromszögben $\cos\gamma>-1$.</p>
<p><strong>Válasz:</strong> az állítás igaz.</p>`,
"3c": R`<p>A megfordítás: „Ha az $a$, $b$, $c$ pozitív számokra $a^2+2ab+b^2-c^2>0$, akkor van olyan háromszög, amelynek oldalai $a$, $b$, $c$ cm hosszúak.” <span class="pt">1 pont</span></p>
<p>A megfordítás hamis. <span class="pt">1 pont</span></p>
<p>Ellenpélda: $a=2$, $b=1$, $c=1$: $4+4+1-1=8>0$, de $b+c=a$ miatt nincs ilyen háromszög. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a megfordítás hamis.</p>`,
"4a": R`<p>Az $AB$ felezőpontja $F(-3;9)$. <span class="pt">1 pont</span></p>
<p>$\overrightarrow{AB}=(18;-24)$, így $f$ egy normálvektora $(3;-4)$. <span class="pt">1 pont</span></p>
<p>$f\colon 3x-4y=3\cdot(-3)-4\cdot9=-45$ (azaz $y=\frac34x+\frac{45}4$). <span class="pt">1 pont</span></p>
<p>Az $f$ irányszöge $\alpha$, ahol $\operatorname{tg}\alpha=\dfrac34$ (a meredekség), <span class="pt">1 pont</span></p>
<p>$\alpha\approx36{,}9^\circ$. <span class="pt">1 pont</span></p>
<p>Az $y$ tengellyel bezárt szög ennek pótszöge: $\approx53{,}1^\circ$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> a tengelymetszetek $(-15;0)$ és $(0;11{,}25)$, így $\operatorname{tg}\beta=\frac{15}{11{,}25}$, $\beta\approx53{,}1^\circ$.</p>
<p><strong>Válasz:</strong> $f\colon 3x-4y=-45$; az $y$ tengellyel kb. $53{,}1^\circ$-os szöget zár be.</p>`,
"4b": R`<p>Legyen a középpont $C(0;v)$; a kör egyenlete $x^2+(y-v)^2=26^2$. <span class="pt">1 pont</span></p>
<p>$P$ rajta van: $24^2+(6-v)^2=26^2$. <span class="pt">1 pont</span></p>
<p>$(6-v)^2=100$, így $6-v=10$ vagy $6-v=-10$. <span class="pt">1 pont</span></p>
<p>$v=-4$ vagy $v=16$. <span class="pt">1 pont</span></p>
<p>A kör egyenlete $x^2+(y+4)^2=676$ vagy $x^2+(y-16)^2=676$. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> két ilyen kör van: $x^2+(y+4)^2=26^2$ és $x^2+(y-16)^2=26^2$.</p>`,
"5a": R`<p>Átlag: $\dfrac{4+5+4+3+1+4}6=3{,}5$. <span class="pt">1 pont</span></p>
<p>Szórás: $\sqrt{\dfrac{1{,}5^2+4\cdot0{,}5^2+2{,}5^2}6}=\sqrt{\dfrac{19}{12}}\approx1{,}26$. <span class="pt">2 pont</span></p>
<p>(A pontok számológéppel helyesen kapott értékekért is járnak.)</p>
<p><strong>Válasz:</strong> az átlag $3{,}5$, a szórás $\approx1{,}26$.</p>`,
"5b": R`<p>Összesen $6^4=1296$ szám képezhető. <span class="pt">1 pont</span></p>
<p>Komplementerrel számolunk. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Csupa különböző jegyből álló: $6\cdot5\cdot4\cdot3=360$. <span class="pt">1 pont</span></p>
<p>Legalább két egyforma jegyet tartalmaz: $1296-360=936$. <span class="pt">1 pont</span></p>
<p>$\dfrac{936}{1296}\approx0{,}722$, azaz kb. $72{,}2\%$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> az összes szám kb. 72,2 százalékában.</p>`,
"5c": R`<p>Skatulyaelv: 6-féle érték van; 12 dobásnál még lehet mindegyikből pontosan 2, de $6\cdot2+1=13$ dobás között biztosan van 3 egyforma. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> $n=13$.</p>`,
"5d": R`<p>Legalább 2 dobás kell, és legkésőbb a 7. dobásnál biztosan lesz ismétlődés. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$P(n)$: pontosan $n$ dobás kell (az első $n-1$ különböző, az $n$-edik ismétel):
$$P(2)=\frac16,\ P(3)=\frac56\cdot\frac26=\frac5{18},\ P(4)=\frac56\cdot\frac46\cdot\frac36=\frac5{18},$$
$$P(5)=\frac{5\cdot4\cdot3\cdot4}{6^4}=\frac5{27},\ P(6)=\frac{5\cdot4\cdot3\cdot2\cdot5}{6^5}=\frac{25}{324},\ P(7)=\frac{5!}{6^5}=\frac5{324}.$$ <span class="pt">3 pont</span></p>
<p>A várható érték: $\displaystyle\sum_{i=2}^7 i\cdot P(i)=\frac{1223}{324}\approx3{,}775$. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> a dobások számának várható értéke $\dfrac{1223}{324}\approx3{,}775$.</p>`,
"6a": R`<p class="small muted">A megoldásban használt betűjelek (az eredeti ábrán nincsenek rajta):</p><!--fig:25okt-6-->
<p>A kalap belsejében két olyan pont van, ahol deltoidok teljes szöget töltenek ki (az ábrán). Az $A$, $B$, $C$ deltoid közös csúcsában három deltoid találkozik, mindegyik a két rövid oldala közti szögével; ez a szög $360^\circ:3=120^\circ$. <span class="pt">1 pont</span></p>
<p>Az $A$, $B$, $D$, $E$ közös csúcsában négy deltoid találkozik, mindegyik egy rövid és egy hosszú oldala közti szögével; a deltoid ilyen (egymással egyenlő) szögei $360^\circ:4=90^\circ$-osak. <span class="pt">1 pont</span></p>
<p>A negyedik szög $360^\circ-120^\circ-2\cdot90^\circ=60^\circ$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a deltoid szögei $60^\circ$, $90^\circ$, $120^\circ$ és $90^\circ$.</p>`,
"6b": R`<p>A kalap kerülete 6 hosszú és 8 rövid deltoidoldalból áll: $k=6\cdot(\text{hosszú})+8\cdot(\text{rövid})$. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Egy deltoid területe $\dfrac{\sqrt{1728}}8=\dfrac{24\sqrt3}8=3\sqrt3$. <span class="pt">1 pont</span></p>
<p>A szimmetriaátló két egybevágó „fél szabályos” háromszögre ($30^\circ$–$60^\circ$–$90^\circ$) bontja a deltoidot; ha a rövid oldal $x$, a hosszú $\sqrt3\,x$. <span class="pt">1 pont</span></p>
<p>A terület: $3\sqrt3=2\cdot\dfrac{x\cdot\sqrt3\,x}2=\sqrt3\,x^2$, <span class="pt">2 pont</span></p>
<p>így $x^2=3$, $x=\sqrt3$. <span class="pt">1 pont</span></p>
<p>$k=6\cdot\sqrt3\cdot\sqrt3+8\sqrt3=18+8\sqrt3$. <span class="pt">1 pont</span></p>
<p>(Közelítő értékek használatával legfeljebb 6 pont jár.)</p>
<p><strong>Válasz:</strong> a kalap kerülete $18+8\sqrt3$ egység.</p>`,
"6c": R`<p class="small muted">A megoldásban használt betűjelek (az eredeti ábrán nincsenek rajta):</p><!--fig:25okt-6-->
<p>A szomszédságok (az ábra betűivel): $A$, $B$, $C$ páronként szomszédos; $F$ csak $C$-vel; $G$ az $A$-val és $H$-val; $H$ csak $G$-vel; $D$ az $A$-val és $E$-vel; $E$ a $D$-vel és $B$-vel szomszédos.</p>
<p>$A$, $B$, $C$ három különböző színt kap, <span class="pt">1 pont</span></p>
<p>ez $3!=6$-féleképpen lehetséges. <span class="pt">1 pont</span></p>
<p>$F$ (nem lehet $C$ színű), $G$ (nem lehet $A$ színű) és $H$ (nem lehet $G$ színű) egyenként 2-féle. <span class="pt">1 pont</span></p>
<p>$D$ színe $B$ vagy $C$ színe lehet. Ha $D$ és $B$ azonos színű, $E$ 2-féle lehet. <span class="pt">1 pont</span></p>
<p>Ha $D$ a $C$ színét kapja, $E$ csak $A$ színű lehet: 1 eset. <span class="pt">1 pont</span></p>
<p>Összesen $6\cdot2^3\cdot(2+1)=144$ színezés. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 144-féleképpen.</p>`,
"7a": R`<p>Az üzemanyagköltség: $10\cdot1{,}2\cdot12=144$ dukát. <span class="pt">1 pont</span></p>
<p>A menetidő $\dfrac{10}{12}$ óra, <span class="pt">1 pont</span></p>
<p>a rezsiköltség $\dfrac{10}{12}\cdot90=75$ dukát. <span class="pt">1 pont</span></p>
<p>Összesen $144+75=219$ dukát. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 219 dukát.</p>`,
"7b": R`<p>$v$ km/h-val az üzemanyagköltség $10\cdot1{,}2v=12v$ dukát. <span class="pt">1 pont</span></p>
<p>A menetidő $\dfrac{10}v$ óra, <span class="pt">1 pont</span></p>
<p>a rezsiköltség $\dfrac{10}v\cdot90=\dfrac{900}v$ dukát. <span class="pt">1 pont</span></p>
<p>A teljes költség $12v+\dfrac{900}v$ dukát. <span class="pt">1 pont</span></p>
<p>Az $f(v)=12v+\dfrac{900}v$ ($v>0$) függvénynek ott lehet minimuma, ahol a deriváltja 0. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$f'(v)=12-\dfrac{900}{v^2}=0$, <span class="pt">1 pont</span></p>
<p>$v=\sqrt{75}=5\sqrt3\approx8{,}66$ km/h. <span class="pt">1 pont</span></p>
<p>$f'$ itt negatívból pozitívba vált (vagy $f''(v)=\dfrac{1800}{v^3}>0$), tehát ez abszolút minimum. <span class="pt">1 pont</span></p>
<p>A minimális költség $f(\sqrt{75})=120\sqrt3\approx208$ dukát. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> számtani–mértani közép: $12v+\dfrac{900}v\ge2\sqrt{12\cdot900}=120\sqrt3$, egyenlőség $12v=\dfrac{900}v$-nél.</p>
<p><strong>Válasz:</strong> kb. $8{,}66$ km/h-val; ekkor a költség kb. 208 dukát.</p>`,
"7c": R`<p>Az első úton $50\cdot1650=82\,500$ Ft-ot, <span class="pt">1 pont</span></p>
<p>a másodikon $70\cdot1500=105\,000$ Ft-ot fizettek. <span class="pt">1 pont</span></p>
<p>Az átlag $\dfrac{82\,500+105\,000}{120}=1562{,}5$ Ft. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> egy jegy átlagosan 1562,5 Ft-ba került (súlyozott átlag, nem a két átlag számtani közepe).</p>`,
"8a": R`<p>A zérushelyek ismeretében a parabola egyenlete $y=a(x+3)(x-4)$ alakú. <span class="pt">2 pont</span></p>
<p>$f(0)=6$: $6=-12a$, $a=-0{,}5$. <span class="pt">2 pont</span></p>
<p>A parabola egyenlete $y=-0{,}5(x+3)(x-4)=-0{,}5x^2+0{,}5x+6$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $y=-0{,}5x^2+0{,}5x+6$.</p>`,
"8b": R`<p>$g(4)=8-8-6=-6$, az érintési pont $E(4;-6)$. <span class="pt">1 pont</span></p>
<p>$g'(x)=x-2$, <span class="pt">1 pont</span></p>
<p>a meredekség $g'(4)=2$. <span class="pt">1 pont</span></p>
<p>Az érintő: $y+6=2(x-4)$, azaz $y=2x-14$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $y=2x-14$.</p>`,
"8c": R`<p>A metszéspontok első koordinátái: $-2x+2=0{,}5x^2-2x-6$. <span class="pt">1 pont</span></p>
<p>Rendezve $x^2=16$, <span class="pt">1 pont</span></p>
<p>tehát $x=-4$ és $x=4$. <span class="pt">1 pont</span></p>
<p>A $[-4;4]$ intervallumon az egyenes van felül: $\displaystyle T=\int_{-4}^4\big(-2x+2-(0{,}5x^2-2x-6)\big)\,dx=\int_{-4}^4(-0{,}5x^2+8)\,dx$ <span class="pt">1 pont</span></p>
<p>$=\left[-\dfrac{x^3}6+8x\right]_{-4}^4$ <span class="pt">1 pont</span></p>
<p>$=\left(-\dfrac{32}3+32\right)-\left(\dfrac{32}3-32\right)$ <span class="pt">1 pont</span></p>
<p>$=\dfrac{128}3\approx42{,}67$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a terület $\dfrac{128}3\approx42{,}67$ területegység.</p>`,
"9a": R`<p>$3\cdot(2+1+5+7)+7\cdot(4+6+3+9)=45+154=199$. <span class="pt">1 pont</span></p>
<p>Az ellenőrző számjegy az utolsó jegy: 9. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> 9.</p>`,
"9b": R`<p>Legyen a letakart jegy $x$: $3\cdot(x+4+6+7)+7\cdot(1+5+4+9)=$ <span class="pt">1 pont</span></p>
<p>$=3x+184$. <span class="pt">1 pont</span></p>
<p>Az ellenőrző jegy 7, tehát $3x+184$ 7-re, vagyis $3x$ 3-ra végződik. <span class="pt">1 pont</span></p>
<p>Számjegyre ez csak $x=1$-gyel teljesül ($3x\in\{0;3;\dots;27\}$). <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a letakart számjegy az 1.</p>`,
"9c": R`<p>$3\cdot(0+5+3+b)+7\cdot(2+6+a+b)=$ <span class="pt">1 pont</span></p>
<p>$=80+7a+10b$. <span class="pt">1 pont</span></p>
<p>A $80+10b$ 0-ra végződik, és az ellenőrző jegy $a$, ezért $7a$ utolsó jegye $a$. <span class="pt">1 pont</span></p>
<p>Ez teljesül $a=0$-ra ($7\cdot0=0$), <span class="pt">1 pont</span></p>
<p>és $a=5$-re ($7\cdot5=35$); más számjegyre nem. <span class="pt">1 pont</span></p>
<p>($b$ mindkét esetben tetszőleges.)</p>
<p><strong>Válasz:</strong> az ellenőrző számjegy 0 vagy 5 lehet.</p>`,
"9d": R`<p>Egy szám $0{,}985$ valószínűséggel hibátlan. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Egyik sem hibás: $0{,}985^{20}\approx0{,}739$. <span class="pt">1 pont</span></p>
<p>Pontosan egy hibás: $20\cdot0{,}985^{19}\cdot0{,}015\approx0{,}225$. <span class="pt">2 pont</span></p>
<p>Egynél több hibás: $1-0{,}739-0{,}225\approx0{,}036$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség kb. $0{,}036$ (binomiális eloszlás, $n=20$, $p=0{,}015$).</p>`
};
})();

