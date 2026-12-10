
/* 2025. május – megoldások. Gondolatmenet és részpontok: hivatalos javítási-értékelési útmutató
   (e_mat_25maj_ut.pdf); a megfogalmazás saját. */
(function () {
const R = String.raw;
(window.EXAM_SOL = window.EXAM_SOL || {})["25maj"] = {
"1a": R`<p>Legyenek a novemberi árak $x\le y\le z$ (Ft). Az egyenletrendszer:
$$x+y+z=45\,000,\quad 0{,}5x+0{,}8y+z=37\,000,\quad 1{,}3x+y+z=48\,000.$$ <span class="pt">2 pont</span></p>
<p>A harmadikból az elsőt kivonva $0{,}3x=3000$, így $x=10\,000$. <span class="pt">1 pont</span></p>
<p>Az elsőből a másodikat kivonva $0{,}5x+0{,}2y=8000$, azaz $5000+0{,}2y=8000$, így $y=15\,000$. <span class="pt">1 pont</span></p>
<p>Az első egyenletből $z=45\,000-10\,000-15\,000=20\,000$. <span class="pt">1 pont</span></p>
<p>Az árak tehát 10 000 Ft, 15 000 Ft és 20 000 Ft. <span class="pt">1 pont</span></p>
<p>Ellenőrzés a szöveg alapján: $5000+12\,000+20\,000=37\,000$ ✓, $13\,000+15\,000+20\,000=48\,000$ ✓. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a cipők novemberi ára 10 000 Ft, 15 000 Ft és 20 000 Ft volt.</p>`,
"1b": R`<p>Legyen a számtani sorozat differenciája $d$; a négy szám $3$, $3+d$, $3+2d$, $25$. <span class="pt">1 pont</span></p>
<p>Az utolsó három mértani sorozat, így $\dfrac{3+2d}{3+d}=\dfrac{25}{3+2d}$, azaz $(3+2d)^2=25(3+d)$. <span class="pt">1 pont</span></p>
<p>$9+12d+4d^2=75+25d$, rendezve $4d^2-13d-66=0$. <span class="pt">2 pont</span></p>
<p>A gyökök $d_1=6$ és $d_2=-2{,}75$. <span class="pt">1 pont</span></p>
<p>A két szám vagy $9$ és $15$, vagy $0{,}25$ és $-2{,}5$. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $3, 9, 15$ számtani ($d=6$), $9, 15, 25$ mértani ($q=\frac53$); $3; 0{,}25; -2{,}5$ számtani ($d=-2{,}75$), $0{,}25; -2{,}5; 25$ mértani ($q=-10$). <span class="pt">1 pont</span></p>
<p><em>Más út:</em> a mértani hányadossal ($q$) a számok $3$, $\frac{25}{q^2}$, $\frac{25}q$, $25$, és $3q^2-25q+50=0$; vagy $b=2a-3$ és $b^2=25a$-ból $4a^2-37a+9=0$.</p>
<p><strong>Válasz:</strong> a két szám 9 és 15, vagy 0,25 és $-2{,}5$.</p>`,
"2a": R`<p>$P(8)=\dfrac E{1+1{,}5\cdot2^{-0{,}05\cdot8}}=140$. <span class="pt">1 pont</span></p>
<p>$E=140\cdot(1+1{,}5\cdot2^{-0{,}4})\approx299$, vagyis kb. 300 egyed. (Nem egész válaszért legfeljebb 1 pont jár.) <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> az eltartóképesség kb. 299 (≈ 300) egyed.</p>`,
"2b": R`<p>$P(0)=\dfrac{1500}{1+k\cdot2^0}=\dfrac{1500}{1+k}=200$, <span class="pt">1 pont</span></p>
<p>ahonnan $1+k=7{,}5$, $k=6{,}5$. <span class="pt">1 pont</span></p>
<p>$P(5)=\dfrac{1500}{1+6{,}5\cdot2^{-5c}}=350$, <span class="pt">1 pont</span></p>
<p>így $1+6{,}5\cdot2^{-5c}=\dfrac{1500}{350}=\dfrac{30}7$, <span class="pt">1 pont</span></p>
<p>$2^{-5c}=\dfrac{23/7}{6{,}5}=\dfrac{46}{91}\approx0{,}5055$. <span class="pt">1 pont</span></p>
<p>$-5c=\log_2 0{,}5055\approx-0{,}9842$, <span class="pt">1 pont</span></p>
<p>$c\approx0{,}197$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $k=6{,}5$ és $c\approx0{,}197$.</p>`,
"2c": R`<p>Igazolandó, hogy minden $t\ge0$-ra $\dfrac E{1+k\cdot2^{-ct}}\le E$. <span class="pt">1 pont</span></p>
<p>A $k\cdot2^{-ct}$ pozitív, mert $k>0$, és a 2 bármely valós kitevős hatványa pozitív. <span class="pt">1 pont</span></p>
<p>Így a nevező $1+k\cdot2^{-ct}>1$. <span class="pt">1 pont</span></p>
<p>Egy pozitív $E$-t 1-nél nagyobb számmal osztva $E$-nél kisebb számot kapunk, tehát $P(t)<E$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a modell szerint $P(t)<E$ minden $t$-re, tehát az egyedszám sosem haladja meg az eltartóképességet.</p>`,
"3a": R`<p>$a_2=a_1+2$, $a_3=a_2+3=a_1+5$, $a_4=a_3+4=a_1+9$. <span class="pt">2 pont</span></p>
<p>A négyszög szögösszege: $4a_1+16=360$. <span class="pt">1 pont</span></p>
<p>$a_1=86$. <span class="pt">1 pont</span></p>
<p>A szögek: $86^\circ$, $88^\circ$, $91^\circ$, $95^\circ$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $86^\circ$, $88^\circ$, $91^\circ$ és $95^\circ$.</p>`,
"3b": R`<p>Szinusztétel az $ABC$ háromszögben: $\dfrac{\sin BCA\angle}{\sin70^\circ}=\dfrac{18}{20}$. <span class="pt">1 pont</span></p>
<p>$BCA\angle\approx57{,}75^\circ$ (tompaszög nem lehet: a rövidebb, 18 cm-es oldallal szemközti szög kisebb, mint a 20 cm-essel szemközti $70^\circ$). <span class="pt">1 pont</span></p>
<p>$CAB\angle\approx180^\circ-70^\circ-57{,}75^\circ=52{,}25^\circ$, és $DAC\angle\approx90^\circ-52{,}25^\circ=37{,}75^\circ$. <span class="pt">1 pont</span></p>
<p>Koszinusztétel az $ABC$ háromszögben: $BC^2=20^2+18^2-2\cdot20\cdot18\cos52{,}25^\circ\approx283{,}2$, <span class="pt">1 pont</span></p>
<p>$BC\approx16{,}83$ cm. <span class="pt">1 pont</span></p>
<p>Koszinusztétel az $ACD$ háromszögben: $CD^2=20^2+15^2-2\cdot20\cdot15\cos37{,}75^\circ\approx150{,}6$, <span class="pt">1 pont</span></p>
<p>$CD\approx12{,}27$ cm. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $BD=\sqrt{15^2+18^2}\approx23{,}43$, $\operatorname{tg}ABD\angle=\frac{15}{18}$; $BC$ a koszinusztételből adódó másodfokú egyenletből ($BC^2-12{,}31\,BC-76=0$), majd $CD$ a $DBC$ háromszögből. (Mértékegység nélküli válaszokért összesen 1 pont levonás.)</p>
<p><strong>Válasz:</strong> $BC\approx16{,}83$ cm, $CD\approx12{,}27$ cm.</p>`,
"4a": R`<p>A középpont az $AB$ szakasz felezőmerőlegesének és az $y$ tengelynek a metszéspontja. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>Az $AB$ felezőpontja $F(6;10)$. <span class="pt">1 pont</span></p>
<p>$\overrightarrow{AB}=(2;-8)$ a felezőmerőleges normálvektora (vagy $(1;-4)$). <span class="pt">1 pont</span></p>
<p>A felezőmerőleges egyenlete: $x-4y=6-40=-34$. <span class="pt">1 pont</span></p>
<p>$x=0$-nál $y=8{,}5$, a középpont $K(0;8{,}5)$. <span class="pt">1 pont</span></p>
<p>A sugár: $r=KA=\sqrt{5^2+5{,}5^2}=\sqrt{55{,}25}\approx7{,}43$. <span class="pt">1 pont</span></p>
<p>A kör egyenlete: $x^2+(y-8{,}5)^2=55{,}25$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> $K(0;v)$-re $KA=KB$: $25+(14-v)^2=49+(6-v)^2$, ebből $16v=136$, $v=8{,}5$.</p>
<p><strong>Válasz:</strong> $x^2+(y-8{,}5)^2=55{,}25$.</p>`,
"4b": R`<p>A tengelypont $B(7;6)$, így $y=\dfrac1{2p}(x-7)^2+6$. <span class="pt">1 pont</span></p>
<p>Az $A$ pontot behelyettesítve: $14=\dfrac1{2p}(5-7)^2+6$. <span class="pt">1 pont</span></p>
<p>$8=\dfrac4{2p}$, <span class="pt">1 pont</span></p>
<p>$p=\dfrac14$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> a fókusz $\left(7;6+\frac p2\right)$, a vezéregyenes $y=6-\frac p2$; $A$ egyenlő távolságra van tőlük.</p>
<p><strong>Válasz:</strong> $p=\dfrac14$.</p>`,
"5a": R`<p>Legyen a fiúk száma $n$, a lányoké $510-n$. <span class="pt">1 pont</span></p>
<p>A 13 az $n$-nek $\dfrac{13}n\cdot100$ százaléka, a 20 az $(510-n)$-nek $\dfrac{20}{510-n}\cdot100$ százaléka. <span class="pt">2 pont</span></p>
<p>A lányoknál 3-mal nagyobb a százalék: $\dfrac{1300}n+3=\dfrac{2000}{510-n}$. <span class="pt">1 pont</span></p>
<p>A nevezőkkel szorozva: $1300(510-n)+3n(510-n)=2000n$. <span class="pt">1 pont</span></p>
<p>Rendezve: $n^2+590n-221\,000=0$. <span class="pt">1 pont</span></p>
<p>Pozitív gyöke $n=260$ (a másik $-850$). <span class="pt">1 pont</span></p>
<p>260 fiú és 250 lány jár az iskolába. <span class="pt">1 pont</span></p>
<p>Ellenőrzés: $13$ a $260$-nak $5\%$-a, $20$ a $250$-nek $8\%$-a, és $5+3=8$ ✓. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> az $n\cdot\frac p{100}=13$, $(510-n)\cdot\frac{p+3}{100}=20$ egyenletrendszerből $17p^2+59p-130=0$, $p=5$.</p>
<p><strong>Válasz:</strong> 260 fiú és 250 lány.</p>`,
"5b": R`<p>Kedvező esetek: 1 fiú a 13-ból és 2 lány a 20-ból: $\binom{13}1\binom{20}2=2470$. <span class="pt">2 pont</span></p>
<p>Összes eset: $\binom{33}3=5456$. <span class="pt">1 pont</span></p>
<p>$P=\dfrac{2470}{5456}\approx0{,}453$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> sorrendben: $3\cdot\dfrac{13}{33}\cdot\dfrac{20}{32}\cdot\dfrac{19}{31}\approx0{,}453$.</p>
<p><strong>Válasz:</strong> a valószínűség kb. $0{,}453$.</p>`,
"5c": R`<p>Mivel vannak kitűnők, a legnagyobb átlag 5,0; a terjedelem miatt a legkisebb $5-2{,}4=2{,}6$. <span class="pt">1 pont</span></p>
<p>A sodrófadiagram öt értéke: minimum 2,6; alsó kvartilis 3,3; medián 4,0; felső kvartilis 4,6; maximum 5,0. (A módusz, az átlag és a szórás nem kell hozzá.) <span class="pt">2 pont</span></p>
<svg class="ex-svg" viewBox="0 0 320 84" role="img" aria-label="Sodrófadiagram: minimum 2,6, alsó kvartilis 3,3, medián 4,0, felső kvartilis 4,6, maximum 5,0">
<g stroke="currentColor" fill="none" stroke-width="1.5"><line x1="20" y1="60" x2="300" y2="60"/><line x1="20" y1="60" x2="20" y2="65"/><line x1="76" y1="60" x2="76" y2="65"/><line x1="132" y1="60" x2="132" y2="65"/><line x1="188" y1="60" x2="188" y2="65"/><line x1="244" y1="60" x2="244" y2="65"/><line x1="300" y1="60" x2="300" y2="65"/>
<rect x="204.8" y="20" width="72.8" height="26"/><line x1="244" y1="20" x2="244" y2="46" stroke-width="2.5"/><line x1="165.6" y1="33" x2="204.8" y2="33"/><line x1="277.6" y1="33" x2="300" y2="33"/><line x1="165.6" y1="26" x2="165.6" y2="40"/><line x1="300" y1="26" x2="300" y2="40"/></g>
<g fill="currentColor" font-size="11" text-anchor="middle" font-family="sans-serif"><text x="20" y="78">0</text><text x="76" y="78">1</text><text x="132" y="78">2</text><text x="188" y="78">3</text><text x="244" y="78">4</text><text x="300" y="78">5</text>
<text x="165.6" y="14">2,6</text><text x="204.8" y="14">3,3</text><text x="244" y="14">4,0</text><text x="277.6" y="14">4,6</text></g></svg>
<p><strong>Válasz:</strong> a sodrófa „bajusza” 2,6-tól 5,0-ig tart, a doboz 3,3-tól 4,6-ig, a mediánvonal 4,0-nál van.</p>`,
"6a": R`<p>A négy függvény tulajdonságai:</p>
<table class="ex-table"><tr><th></th><th>szig. mon. nő ($M$)</th><th>konvex ($K$)</th><th>alulról korlátos ($A$)</th><th>hova kerül</th></tr>
<tr><th>$f(x)=\sin x$</th><td>nem</td><td>nem</td><td>igen ($\ge-1$)</td><td>csak $A$</td></tr>
<tr><th>$g(x)=\frac1x$</th><td>nem</td><td>nem (a negatív félen konkáv)</td><td>nem</td><td>egyikben sem</td></tr>
<tr><th>$h(x)=2^x$</th><td>igen</td><td>igen</td><td>igen ($>0$)</td><td>$M\cap K\cap A$</td></tr>
<tr><th>$i(x)=\sqrt x$</th><td>igen</td><td>nem (konkáv)</td><td>igen ($\ge0$)</td><td>$(M\cap A)\setminus K$</td></tr></table>
<p>Minden helyesen elhelyezett függvény 1 pont. <span class="pt">4 pont</span></p>
<p><strong>Válasz:</strong> $f$ csak az $A$-ban, $g$ a halmazokon kívül, $h$ a hármas metszetben, $i$ az $M\cap A$-ban, de a $K$-n kívül.</p>`,
"6b": R`<p>A $(K\cap A)\setminus M$ az a tartomány, amely $K$-ban és $A$-ban benne van, $M$-ben nincs. Ennek satírozása. <span class="pt">1 pont</span></p>
<p>Egy megfelelő függvény: például $j\colon\mathbb R\to\mathbb R$, $x\mapsto x^2$ (konvex, alulról korlátos, de nem monoton) vagy $x\mapsto\left(\frac12\right)^x$. (1 pont jár, ha a megadott függvény a három szempontból csak kettőnek felel meg.) <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> például $j(x)=x^2$.</p>`,
"6c": R`<p>A grafikon felfelé nyíló parabola, tengelypontja $(2;-1)$, így a szabály $x\mapsto(x-2)^2-1$. <span class="pt">2 pont</span></p>
<p>$(x-2)^2-1=x^2-4x+3$, <span class="pt">1 pont</span></p>
<p>tehát $b=-4$ és $c=3$. <span class="pt">1 pont</span></p>
<p><em>Más út:</em> deriválttal: $2\cdot2+b=0$, és $2^2+2b+c=-1$.</p>
<p><strong>Válasz:</strong> $b=-4$, $c=3$.</p>`,
"6d": R`<p>$\displaystyle\int_0^p\sin x\,dx=\Big[-\cos x\Big]_0^p$ <span class="pt">1 pont</span></p>
<p>$=-\cos p-(-\cos0)=\dfrac12$, <span class="pt">1 pont</span></p>
<p>ahonnan $1-\cos p=\dfrac12$, $\cos p=\dfrac12$. <span class="pt">1 pont</span></p>
<p>A $[0;2\pi]$ intervallumon $p_1=\dfrac\pi3$ <span class="pt">1 pont</span></p>
<p>és $p_2=\dfrac{5\pi}3$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $p=\dfrac\pi3$ vagy $p=\dfrac{5\pi}3$.</p>`,
"7a": R`<p>Legyen a magasság $m$ dm. A költség: $6^2\cdot4+4\cdot6m\cdot3\le300$. (Egyenlettel számolva is járnak a pontok.) <span class="pt">2 pont</span></p>
<p>$144+72m\le300$, így $m\le\dfrac{156}{72}=\dfrac{13}6$. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> a magasság legfeljebb $\dfrac{13}6\approx2{,}17$ dm.</p>`,
"7b": R`<p>Legyen az alapél $a$, a magasság $b$ (dm). A költség $4a^2+12ab=300$. <span class="pt">1 pont</span></p>
<p>Innen $b=\dfrac{300-4a^2}{12a}=\dfrac{25}a-\dfrac a3$. <span class="pt">1 pont</span></p>
<p>A térfogat $V=a^2b=25a-\dfrac{a^3}3$. <span class="pt">1 pont</span></p>
<p>Az $f(a)=25a-\dfrac{a^3}3$ ($a>0$) függvénynek ott lehet szélsőértéke, ahol a deriváltja 0. (Ez a pont akkor is jár, ha csak a megoldásból derül ki.) <span class="pt">1 pont</span></p>
<p>$f'(a)=25-a^2$. <span class="pt">1 pont</span></p>
<p>$f'(a)=0$-ból ($a>0$) $a=5$, és $b=5-\frac53=\dfrac{10}3$. <span class="pt">1 pont</span></p>
<p>$f''(a)=-2a<0$ (vagy $f'$ előjele $+$-ból $-$-ba vált), tehát maximum. <span class="pt">1 pont</span></p>
<p>Az alapél 5 dm, a magasság $\frac{10}3$ dm (a térfogat $\frac{250}3\ \text{dm}^3$). <span class="pt">1 pont</span></p>
<p><em>Más út:</em> számtani–mértani közép a $4a^2$, $6ab$, $6ab$ tagokra; egyenlőség $a^2=\frac32ab$, azaz $b=\frac23a$ esetén. (Mértékegység nélküli válaszokért összesen 1 pont levonás.)</p>
<p><strong>Válasz:</strong> az alapél 5 dm, a magasság $\dfrac{10}3\approx3{,}33$ dm.</p>`,
"7c": R`<p>Legyen először az alaplap kék. Minden oldallap piros, illetve minden oldallap kék: 1-1 lehetőség. <span class="pt">1 pont</span></p>
<p>Egy, illetve három piros oldallap: forgatással mindegyik egyféle, 1-1 lehetőség. <span class="pt">1 pont</span></p>
<p>Két piros oldallap: 2 lehetőség (szomszédosak vagy szemköztiek). <span class="pt">1 pont</span></p>
<p>Ez kék alaplappal 6, piros alaplappal ugyanígy 6, összesen 12 színezés. <span class="pt">1 pont</span></p>
<p>(A lehetőségek rendezett, teljes felsorolása is teljes pontszámot ér.)</p>
<p><strong>Válasz:</strong> 12 különböző színezésű doboz készíthető.</p>`,
"8a": R`<p>Nem lehetséges. <span class="pt">1 pont</span></p>
<p>Az ötpontú fának 4 éle van. <span class="pt">1 pont</span></p>
<p>Az ötpontú teljes gráfnak $\binom52=10$ éle van. <span class="pt">1 pont</span></p>
<p>$G$ komplementerének $10-4=6$ éle van, így nem lehet fa (annak 4 éle lenne). <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> nem lehetséges.</p>`,
"8b": R`<p>Zöld élek (osztópárok): 1–2, 1–3, 1–4, 1–5, 1–6, 2–4, 2–6, 3–6; a többi 7 él piros. (Ábra vagy felsorolás.) <span class="pt">1 pont</span></p>
<p>Három pontot $\binom63=20$-féleképpen választhatunk. <span class="pt">1 pont</span></p>
<p>Egyszínű háromszögek: zöld 1-2-4, 1-2-6, 1-3-6; piros 2-3-5, 3-4-5, 4-5-6; ez 6 kedvező eset. <span class="pt">2 pont</span></p>
<p>$P=\dfrac6{20}=0{,}3$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> a valószínűség $0{,}3$.</p>`,
"8c": R`<p>A húzások száma 3, 4 vagy 5 lehet. 3 húzás kell, ha a 2. és 3. golyó színe megegyezik az elsőével: $P(3)=\dfrac25\cdot\dfrac14=\dfrac1{10}$. <span class="pt">1 pont</span></p>
<p>4 húzás kell, ha a 4. golyó zöld és előtte pontosan két zöld és egy piros volt (PZZZ, ZPZZ, ZZPZ), vagy fordítva pirossal: 6 sorrend. <span class="pt">1 pont</span></p>
<p>Mindegyik valószínűsége $\dfrac{3\cdot3\cdot2\cdot1}{6\cdot5\cdot4\cdot3}=\dfrac1{20}$, így $P(4)=\dfrac6{20}=\dfrac3{10}$. <span class="pt">1 pont</span></p>
<p>5 húzás kell, ha az első négy között 2 zöld és 2 piros van. <span class="pt">1 pont</span></p>
<p>$P(5)=\dfrac{\binom32\binom32}{\binom64}=\dfrac9{15}=\dfrac35$ (vagy $1-P(3)-P(4)$). <span class="pt">1 pont</span></p>
<p>A várható érték: $3\cdot\dfrac1{10}+4\cdot\dfrac3{10}+5\cdot\dfrac35=4{,}5$. <span class="pt">2 pont</span></p>
<p><strong>Válasz:</strong> a húzások számának várható értéke $4{,}5$.</p>`,
"9a": R`<p>A (2) és a (4) kizárja egymást: a 20-szal osztható szám 0-ra végződik, így jegyeinek szorzata 0. <span class="pt">1 pont</span></p>
<p>Ezért (1)-nek és (3)-nak teljesülnie kell: a szám húszjegyű, jegyeinek összege 20. <span class="pt">1 pont</span></p>
<p>Ezek közül a legnagyobb a $992\underbrace{00\ldots0}_{17}$ (elöl a lehető legnagyobb jegyek). <span class="pt">1 pont</span></p>
<p>Ez 20-szal is osztható (két 0-ra végződik), a jegyek szorzata 0, tehát pontosan három tulajdonság teljesül. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $99\,200\,000\,000\,000\,000\,000$ (992 után 17 nulla).</p>`,
"9b": R`<p>Először $|\overline A|$-t (7-est nem tartalmazók) számoljuk: az első jegy 8-féle (nem 0 és nem 7), <span class="pt">1 pont</span></p>
<p>a többi 19 jegy 9-féle, így $|\overline A|=8\cdot9^{19}\approx1{,}08\cdot10^{19}$. <span class="pt">1 pont</span></p>
<p>Az összes húszjegyű szám $|H|=9\cdot10^{19}$. <span class="pt">1 pont</span></p>
<p>$|A|=|H|-|\overline A|\approx9\cdot10^{19}-1{,}08\cdot10^{19}=7{,}92\cdot10^{19}$, <span class="pt">1 pont</span></p>
<p>tehát $|A|>|\overline A|$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $|A|$ a nagyobb.</p>`,
"9c": R`<p>Komplementerrel: $P(\text{van 7-es})=1-P(\text{nincs 7-es})$. <span class="pt">1 pont</span></p>
<p>$P(\text{nincs 7-es})=\dfrac{8\cdot9^{n-1}}{9\cdot10^{n-1}}=\dfrac89\cdot0{,}9^{n-1}$. <span class="pt">1 pont</span></p>
<p>Az egyenlőtlenség: $1-\dfrac89\cdot0{,}9^{n-1}>0{,}99$. <span class="pt">1 pont</span></p>
<p>Rendezve: $0{,}9^{n-1}<\dfrac9{800}$. <span class="pt">1 pont</span></p>
<p>A $\log_{0{,}9}$ függvény szigorúan csökken, ezért (megfordul a reláció) <span class="pt">1 pont</span></p>
<p>$n>\log_{0{,}9}\dfrac9{800}+1\approx43{,}59$, <span class="pt">1 pont</span></p>
<p>tehát $n\ge44$. <span class="pt">1 pont</span></p>
<p><strong>Válasz:</strong> $n\ge44$ (minden legalább 44 jegyű számhosszra).</p>`
};
})();

