
/* Bővített tananyag – 4. témakör (4. rész): koordinátageometria, kerület és terület, felszín és térfogat */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"koord-pont-egyenes": {
  learn: {
    aims: [R`két pont távolságát, szakasz felező- és osztópontját, a háromszög súlypontját kiszámolni;`, R`az egyenes egyenletét irányvektorral, normálvektorral és meredekséggel felírni;`, R`egyenesek párhuzamosságát, merőlegességét, metszéspontját és hajlásszögét meghatározni;`, R`pont és egyenes távolságát kiszámolni.`],
    exam: R`A koordinátageometriai feladat az emelt írásbeli állandó szereplője (gyakran 12–16 pont): háromszög nevezetes vonalai és pontjai, egyenesek kölcsönös helyzete. Szóbeli: 19. tétel.`
  },
  plain: R`<p>A koordinátageometria a geometriai alakzatokat számokkal és egyenletekkel írja le. Egy egyenes egyenlete olyan feltétel, amelyet az egyenes összes pontja teljesít, és más pont nem.</p><p>Az egyenest egy pontja és egy irány határozza meg. Az irányt megadhatjuk <strong>irányvektorral</strong> (az egyenessel párhuzamos), <strong>normálvektorral</strong> (rá merőleges) vagy <strong>meredekséggel</strong> (mennyit emelkedik, ha 1-et lépünk jobbra).</p><p>A normálvektoros alak a legkényelmesebb: ha $\vec n(A;B)$ normálvektor és $P_0(x_0;y_0)$ egy pont, akkor $Ax+By=Ax_0+By_0$.</p>`,
  notation: [[R`$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$`, R`két pont távolsága`], [R`$F\left(\frac{x_1+x_2}2;\frac{y_1+y_2}2\right)$`, R`felezőpont`], [R`$\vec n(A;B)$`, R`normálvektor; egyenlet: $Ax+By=C$`], [R`$m=\frac{y_2-y_1}{x_2-x_1}$`, R`meredekség; $y=mx+b$`], [R`$m_1m_2=-1$`, R`merőlegesség (nem függőleges egyenesekre)`], [R`$d(P;e)=\frac{|Ax_0+By_0-C|}{\sqrt{A^2+B^2}}$`, R`pont és egyenes távolsága`]],
  choose: [
    [R`két pont adott`, R`irányvektor $\overrightarrow{AB}$, ebből normálvektor (koordinátacsere, egy előjelváltás)`, R`–`],
    [R`párhuzamos egyenes adott ponton át`, R`ugyanaz a normálvektor (meredekség)`, R`–`],
    [R`merőleges egyenes`, R`az egyik irányvektora a másik normálvektora; $m_2=-\frac1{m_1}$`, R`–`],
    [R`felezőmerőleges`, R`felezőpont + normálvektor $\overrightarrow{AB}$`, R`–`],
    [R`metszéspont`, R`egyenletrendszer`, R`–`],
    [R`hajlásszög`, R`normál- (irány)vektorok szöge vagy $\mathrm{tg}\,\varphi=\left|\frac{m_1-m_2}{1+m_1m_2}\right|$`, R`$\le90^\circ$`]
  ],
  steps: [
    [R`Rajzolj vázlatot`, R`<p>A koordináta-rendszerben a pontok helye segít ellenőrizni az eredményt.</p>`],
    [R`Gyűjtsd össze, mi kell az egyeneshez`, R`<p>Egy pont és egy normálvektor (vagy meredekség).</p>`],
    [R`Írd fel az egyenletet`, R`<p>$Ax+By=Ax_0+By_0$.</p>`],
    [R`Oldd meg az egyenletrendszert`, R`<p>Metszéspontnál.</p>`],
    [R`Ellenőrizz behelyettesítéssel`, R`<p>Az egyenesre illeszkedő ismert pontok teljesítik-e az egyenletet?</p>`]
  ],
  exMeta: [
    { goal: R`A szakasz hossza, felezőpontja és az egyenes egyenlete.`, data: R`$A(1;2)$, $B(7;-6)$, $\overrightarrow{AB}=(6;-8)\parallel(3;-4)$, normálvektor $(4;3)$.`, why: R`Az irányvektorból egy koordinátacserével és előjelváltással normálvektort kapunk, amellyel az egyenlet azonnal felírható.`, check: R`$A$: $4+6=10$ ✓; $B$: $28-18=10$ ✓; $F(4;-2)$: $16-6=10$ ✓.` },
    { goal: R`Felezőmerőleges, harmadolópont, súlypont.`, data: R`Felezőpont $F(4;-2)$, normálvektor $(3;-4)$; harmadolópont: $A+\frac13\overrightarrow{AB}$; $S=\frac{A+B+C}3$.`, why: R`A felezőmerőleges normálvektora maga az $\overrightarrow{AB}$ (vagy vele párhuzamos).`, check: R`$F$: $12+8=20$ ✓; $S=\left(\frac{12}3;\frac33\right)=(4;1)$ ✓.` },
    { goal: R`A két egyenes szöge és metszéspontja.`, data: R`$m_1=2$, $m_2=-1$.`, why: R`Meredekségekből a hajlásszög tangense számolható; a metszéspont az egyenletrendszer megoldása.`, check: R`$\mathrm{tg}\,\varphi=\left|\frac{2-(-1)}{1+2\cdot(-1)}\right|=3$, $\varphi\approx71{,}57^\circ$ ✓; $\frac73=2\cdot\frac23+1$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Magasságvonal és terület",
      q: R`Az $A(-1;0)$, $B(3;2)$, $C(1;6)$ háromszögben írd fel a $C$-ből induló magasságvonal egyenletét, számítsd ki a magasság hosszát és a háromszög területét!`,
      goal: R`A $C$-hez tartozó magasságvonal, a magasság hossza és a terület.`,
      data: R`$\overrightarrow{AB}=(4;2)\parallel(2;1)$; ez a magasságvonal normálvektora. Az $AB$ egyenes normálvektora $(1;-2)$.`,
      why: R`A magasságvonal merőleges $AB$-re, ezért $\overrightarrow{AB}$ a normálvektora; a magasság hossza $C$ és az $AB$ egyenes távolsága.`,
      steps: [R`Magasságvonal: $2x+y=2\cdot1+6=8$.`, R`Az $AB$ egyenes: $x-2y=-1-0=-1$.`, R`Magasság: $d(C;AB)=\frac{|1-12+1|}{\sqrt{1+4}}=\frac{10}{\sqrt5}=2\sqrt5\approx4{,}47$.`, R`$AB=\sqrt{16+4}=2\sqrt5$; $T=\frac{2\sqrt5\cdot2\sqrt5}2=10$.`],
      check: R`$B$ az $AB$ egyenesen: $3-4=-1$ ✓. A terület koordinátás (trapéz)módszerrel: $\frac12|(-1)(2-6)+3(6-0)+1(0-2)|=\frac{20}2=10$ ✓.`,
      ans: R`$2x+y=8$; $m_c=2\sqrt5$; $T=10$.` }
  ],
  mistakeWhy: [
    [R`Ha a számlálóban $y_2-y_1$, a nevezőben $x_1-x_2$ áll, a meredekség előjele megfordul.`, R`Ugyanabban a sorrendben vond ki a koordinátákat.`],
    [R`$m_2=-m_1$ esetén a két egyenes egymás tükörképe, de nem merőleges (pl. $m=1$ és $m=-1$ véletlenül igen, $m=2$ és $m=-2$ már nem).`, R`Ellenőrizd: $m_1\cdot m_2=-1$.`],
    [R`Függőleges egyenesnél $x_2-x_1=0$, a meredekség nem értelmezett; egyenlete $x=c$.`, R`Használj normálvektoros alakot, ez minden egyenesre működik.`],
    [R`A normálvektor merőleges az egyenesre; irányvektorként használva merőleges egyenest kapsz.`, R`Írd az egyenletbe: $Ax+By=\ldots$ csak normálvektorral.`]
  ],
  sumTable: [[R`egyenes`, R`$Ax+By=Ax_0+By_0$`, R`$(A;B)$ normálvektor`], [R`párhuzamos`, R`azonos normálvektor`, R`–`], [R`merőleges`, R`irányvektor ↔ normálvektor`, R`–`], [R`metszéspont`, R`egyenletrendszer`, R`–`], [R`távolság`, R`$\frac{|Ax_0+By_0-C|}{\sqrt{A^2+B^2}}$`, R`–`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`A merőleges meredekségét $-3$-nak vettem.`, "hibak"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam, mi lesz a merőleges egyenes normálvektora.`, "modszer"], [R`Elszámoltam a metszéspontot.`, "peldak"]] },
    { t: 7, pts: 5, diag: [[R`Nem tudtam a magasságvonal normálvektorát.`, "fogalmak"], [R`Az egyenletrendszert rosszul oldottam meg.`, "peldak"]] },
    { t: 7, pts: 5, diag: [[R`Nem tudtam elindulni a merőleges egyenessel.`, "modszer"], [R`Nem a talppontig mértem a távolságot.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Milyen $a$ esetén párhuzamos, és milyen $a$ esetén merőleges egymásra az $ax+2y=5$ és a $3x-y=1$ egyenes?`,
      hints: [R`Normálvektorok: $(a;2)$ és $(3;-1)$.`, R`Párhuzamos: a normálvektorok párhuzamosak; merőleges: skaláris szorzatuk 0.`],
      sol: R`Párhuzamos: $(a;2)\parallel(3;-1)$, azaz $a\cdot(-1)-2\cdot3=0$, $a=-6$ (ekkor $-6x+2y=5$, $3x-y=-2{,}5$ – nem azonos egyenes ✓). Merőleges: $3a-2=0$, $a=\frac23$.`,
      diag: [[R`Nem ismertem fel a normálvektort az egyenletből.`, "fogalmak"], [R`Összekevertem a két feltételt.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Határozd meg az $A(0;0)$, $B(8;0)$, $C(2;6)$ háromszög köré írt kör középpontját és sugarát!`,
      hints: [R`A köré írt kör középpontja az oldalfelező merőlegesek metszéspontja.`, R`$AB$ felezőmerőlegese: $x=4$.`],
      sol: R`$AB$ felezőmerőlegese: $x=4$. $AC$ felezőpontja $(1;3)$, normálvektor $\overrightarrow{AC}=(2;6)\parallel(1;3)$: $x+3y=10$. Metszéspont: $4+3y=10$, $y=2$, $O(4;2)$. $R=OA=\sqrt{16+4}=2\sqrt5\approx4{,}47$. Ellenőrzés: $OB=\sqrt{16+4}$ ✓, $OC=\sqrt{4+16}$ ✓.`,
      diag: [[R`Nem tudtam, melyik nevezetes pont a középpont.`, "fogalmak"], [R`A felezőmerőleges egyenletét rosszul írtam fel.`, "peldak"]] }
  ]
},

"koord-kor-parabola": {
  learn: {
    aims: [R`a kör egyenletét felírni, és általános alakból középpontot, sugarat meghatározni (teljes négyzetté alakítással);`, R`kör és egyenes, két kör kölcsönös helyzetét és metszéspontjait meghatározni;`, R`a kör érintőjét felírni adott pontban;`, R`a tengelyponti parabola egyenletét, fókuszát és vezéregyenesét használni.`],
    exam: R`A kör egyenlete és az érintő felírása rendszeresen előfordul; emelt szinten a parabola és a paraméteres érintési feladat (diszkrimináns = 0) is. Szóbeli: 20. tétel.`
  },
  plain: R`<p>A kör azoknak a pontoknak a halmaza, amelyek a középponttól $r$ távolságra vannak. A távolság képletét négyzetre emelve kapjuk az egyenletet: $(x-u)^2+(y-v)^2=r^2$.</p><p>Ha az egyenletet kibontva kapjuk ($x^2+y^2+\ldots=0$), teljes négyzetté alakítással jutunk vissza a középpontos alakhoz.</p><p>Egy egyenes és egy kör közös pontjait egyenletrendszerrel keressük; a másodfokú egyenlet diszkriminánsa megmondja, hány közös pont van: 2 (szelő), 1 (érintő), 0 (nincs közös pontjuk).</p>`,
  notation: [[R`$(x-u)^2+(y-v)^2=r^2$`, R`$C(u;v)$ középpontú, $r$ sugarú kör`], [R`$x^2=2py$`, R`tengelyponti parabola, fókusz $F\left(0;\frac p2\right)$, vezéregyenes $y=-\frac p2$`], [R`$p$`, R`a parabola paramétere (fókusz és vezéregyenes távolsága)`], [R`$D$`, R`a metszéspontokat adó másodfokú egyenlet diszkriminánsa`]],
  choose: [
    [R`középpont és egy pont adott`, R`a sugár a két pont távolsága`, R`–`],
    [R`általános alak`, R`teljes négyzetté alakítás`, R`$r^2>0$ kell`],
    [R`metszéspontok egyenessel`, R`behelyettesítés, másodfokú egyenlet`, R`$D$ dönti el a számukat`],
    [R`érintő a kör egy pontjában`, R`normálvektor: $\overrightarrow{CP}$`, R`a pont a körön van`],
    [R`érintő paraméterrel ($y=x+b$)`, R`$D=0$`, R`–`],
    [R`két kör metszéspontja`, R`az egyenletek kivonása → egyenes, majd behelyettesítés`, R`–`]
  ],
  steps: [
    [R`Hozd középpontos alakra`, R`<p>Teljes négyzetté alakítás $x$-ben és $y$-ban; a hozzáadott számokat a jobb oldalon is add hozzá.</p>`],
    [R`Olvasd le $C$-t és $r$-t`, R`<p>$(x+2)^2$ esetén $u=-2$; ha $r^2\le0$, nem kör.</p>`],
    [R`Metszésnél helyettesíts be`, R`<p>Az egyenesből fejezd ki az egyik változót.</p>`],
    [R`Diszkriminánssal dönts`, R`<p>$D>0$: 2 pont; $D=0$: érintő; $D<0$: nincs közös pont.</p>`],
    [R`Ellenőrizz`, R`<p>A kapott pontok mindkét egyenletet teljesítik-e?</p>`]
  ],
  exMeta: [
    { goal: R`A kör egyenlete.`, data: R`$C(3;-2)$; $r=CA$.`, why: R`A sugár a középpont és egy körvonalon lévő pont távolsága.`, check: R`$A(6;2)$: $9+16=25$ ✓.` },
    { goal: R`Középpont, sugár, metszéspontok és érintő.`, data: R`Teljes négyzetté alakítás; $y=x$ behelyettesítése; $\overrightarrow{CP}=(3;4)$.`, why: R`A középpontos alakból leolvasható $C$ és $r$; az érintő normálvektora a középpontból az érintési pontba mutató vektor.`, check: R`$(3;3)$: $0+25=25$ ✓; $(-2;-2)$: $25+0=25$ ✓; $P$: $18+8=26$ ✓.` },
    { goal: R`A két kör metszéspontjai.`, data: R`$x^2+y^2=25$ és $(x-6)^2+y^2=25$.`, why: R`A két egyenletet kivonva a négyzetes tagok kiesnek, és egy egyenest (a közös húr egyenesét) kapunk.`, check: R`$(3;4)$: $9+16=25$ ✓ és $9+16=25$ ✓.` },
    { goal: R`A parabola fókusza, vezéregyenese és metszéspontjai.`, data: R`$x^2=8y$, $2p=8$, $p=4$.`, why: R`A tengelyponti alakból a paraméter, abból a fókusz és a vezéregyenes közvetlenül adódik.`, check: R`$(12;18)$: $144=8\cdot18$ ✓; $(-4;2)$: $16=8\cdot2$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Parabola érintője diszkriminánssal",
      q: R`Igazold, hogy az $y=x-1$ egyenes érinti az $x^2=4y$ parabolát, és add meg az érintési pontot!`,
      goal: R`Annak igazolása, hogy egyetlen közös pont van, és ennek koordinátái.`,
      data: R`$x^2=4y$; behelyettesítés: $y=x-1$.`,
      why: R`Egy (a parabola tengelyével nem párhuzamos) egyenes pontosan akkor érinti a parabolát, ha egyetlen közös pontjuk van, azaz a behelyettesítéssel kapott másodfokú egyenlet diszkriminánsa 0.`,
      steps: [R`$x^2=4(x-1)$, azaz $x^2-4x+4=0$.`, R`$D=16-16=0$ – egyetlen (kettős) gyök: az egyenes érintő.`, R`$x=2$, $y=2-1=1$: az érintési pont $(2;1)$.`],
      check: R`$(2;1)$ a parabolán: $4=4\cdot1$ ✓; az egyenesen: $1=2-1$ ✓.`,
      ans: R`Érinti; az érintési pont $(2;1)$.` }
  ],
  mistakeWhy: [
    [R`$(x+2)^2=(x-(-2))^2$, tehát $u=-2$.`, R`Mindig írd át $(x-u)^2$ alakra.`],
    [R`Ha a bal oldalhoz hozzáadsz egy négyzetet, az egyenlőség csak akkor marad igaz, ha a jobb oldalhoz is hozzáadod.`, R`Írd le külön lépésben: $x^2-6x=(x-3)^2-9$.`],
    [R`Az érintő merőleges a sugárra, ezért a $\overrightarrow{CP}$ vektor a normálvektora.`, R`Az érintőt mindig $\overrightarrow{CP}$-vel mint normálvektorral írd fel.`],
    [R`$x^2=2py$ alakban $p$ a fókusz–vezéregyenes távolság; $x^2=8y$ esetén $p=4$, nem 8.`, R`Írd fel külön: $2p=\ldots$, majd oszd el.`]
  ],
  sumTable: [[R`kör`, R`$(x-u)^2+(y-v)^2=r^2$`, R`–`], [R`általános alak`, R`teljes négyzet`, R`$r^2>0$`], [R`érintő`, R`normálvektor $\overrightarrow{CP}$`, R`–`], [R`közös pontok`, R`diszkrimináns`, R`–`], [R`parabola`, R`$x^2=2py$, $F\left(0;\frac p2\right)$`, R`–`]],
  pMeta: [
    { t: 1, pts: 2, diag: [[R`A középpont előjelét rosszul olvastam le.`, "hibak"]] },
    { t: 4, pts: 3, diag: [[R`Nem vettem észre, hogy $r^2$ negatív.`, "fogalmak"], [R`Elrontottam a teljes négyzetté alakítást.`, "hibak"]] },
    { t: 7, pts: 5, diag: [[R`Nem tudtam, hogy érintésnél $D=0$.`, "modszer"], [R`Elszámoltam a diszkriminánst.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Írd fel annak a körnek az egyenletét, amelynek egyik átmérője az $A(-2;1)$, $B(4;9)$ szakasz!`,
      hints: [R`A középpont az $AB$ felezőpontja.`, R`A sugár $\frac{AB}2$.`],
      sol: R`$C(1;5)$; $AB=\sqrt{36+64}=10$, $r=5$. Egyenlet: $(x-1)^2+(y-5)^2=25$. Ellenőrzés: $A$: $9+16=25$ ✓.`,
      diag: [[R`Az átmérőt vettem sugárnak.`, "hibak"], [R`Nem tudtam, hol a középpont.`, "fogalmak"]] },
    { lvl: 3, t: 9, pts: 6, q: R`A $P(7;1)$ pontból érintőket húzunk az $x^2+y^2=25$ körhöz. Határozd meg az érintési pontokat és az érintők egyenletét!`,
      hints: [R`Az $E(x_0;y_0)$ érintési pontban az érintő: $x_0x+y_0y=25$; ez átmegy $P$-n: $7x_0+y_0=25$.`, R`Oldd meg együtt az $x_0^2+y_0^2=25$ egyenlettel.`],
      sol: R`$y_0=25-7x_0$; $x_0^2+(25-7x_0)^2=25$, $50x_0^2-350x_0+600=0$, $x_0^2-7x_0+12=0$, $x_0=3$ vagy $4$. Érintési pontok: $(3;4)$ és $(4;-3)$. Érintők: $3x+4y=25$ és $4x-3y=25$. Ellenőrzés: $P$-re $21+4=25$ ✓, $28-3=25$ ✓.`,
      diag: [[R`Nem tudtam az érintő egyenletét általános pontban.`, "fogalmak"], [R`Nem tudtam az egyenletrendszert megoldani.`, "peldak"]] }
  ]
},

"terulet": {
  learn: {
    aims: [R`a háromszög területét többféleképpen kiszámolni ($\frac{am}2$, $\frac{ab\sin\gamma}2$, Hérón-képlet, $r\cdot s$, $\frac{abc}{4R}$);`, R`a négyszögek és szabályos sokszögek területét háromszögekre bontással meghatározni;`, R`a kör, a körcikk és a körszelet területét és kerületét számolni.`],
    exam: R`Szinte minden geometriai feladat végső kérdése egy terület; a különböző képletek közötti választás sok időt takarít meg. Szóbeli: 22. tétel.`
  },
  plain: R`<p>A <strong>kerület</strong> a síkidomot határoló vonal hossza. A <strong>terület</strong> mérőszáma azt mondja meg, hány egységnégyzettel (például 1 cm oldalú négyzettel) fedhető le a síkidom hézag és átfedés nélkül: egy 3 cm × 4 cm-es téglalap kerülete 14 cm, területe 12 cm². Egybevágó síkidomok területe egyenlő, és ha egy síkidomot részekre bontasz, a részek területe összeadódik.</p><p>A terület kiszámításának alapötlete a <strong>felbontás</strong>: bonyolultabb alakzatot háromszögekre, téglalapokra, körcikkekre bontunk.</p><p>A háromszögre több képlet van, attól függően, mi ismert: alap és magasság, két oldal és közbezárt szög, vagy mindhárom oldal (Hérón). A beírt kör sugara a $T=r\cdot s$ összefüggésből jön ($s$ a félkerület).</p><p>A körszelet a körcikkből a háromszöget levonva kapható (ha a középponti szög kisebb $180^\circ$-nál).</p>`,
  notation: [[R`$s=\frac{a+b+c}2$`, R`félkerület`], [R`$T=\sqrt{s(s-a)(s-b)(s-c)}$`, R`Hérón-képlet`], [R`$T=\frac{ab\sin\gamma}2$`, R`két oldal és a közbezárt szög`], [R`$T=r\cdot s$`, R`beírt kör sugarával`], [R`$T_{\text{cikk}}=r^2\pi\frac{\alpha}{360^\circ}$`, R`körcikk`], [R`$T_{\text{szelet}}=T_{\text{cikk}}-\frac{r^2\sin\alpha}2$`, R`körszelet ($\alpha<180^\circ$)`]],
  choose: [
    [R`alap és magasság`, R`$\frac{am}2$`, R`–`],
    [R`két oldal és a közbezárt szög`, R`$\frac{ab\sin\gamma}2$`, R`–`],
    [R`három oldal`, R`Hérón-képlet`, R`félkerület!`],
    [R`beírt kör sugara kell`, R`$r=\frac Ts$`, R`–`],
    [R`szabályos sokszög`, R`$n$ egybevágó háromszög a középpontból`, R`–`],
    [R`körszelet`, R`körcikk − háromszög`, R`$\alpha<180^\circ$`]
  ],
  steps: [
    [R`Bontsd részekre az alakzatot`, R`<p>Háromszögek, körcikkek, téglalapok.</p>`],
    [R`Válassz képletet a részekhez`, R`<p>Az ismert adatokhoz illőt.</p>`],
    [R`Számolj pontos értékkel`, R`<p>$\sqrt3$, $\pi$ maradjon meg a végéig.</p>`],
    [R`Add össze vagy vond ki`, R`<p>Ügyelj, mely részeket kell kivonni.</p>`],
    [R`Ellenőrizz egy másik módszerrel`, R`<p>Pl. Hérón helyett $\frac{am}2$.</p>`]
  ],
  exMeta: [
    { goal: R`A terület és a beírt kör sugara.`, data: R`$a=13$, $b=14$, $c=15$, $s=21$.`, why: R`Három oldal ismert, ezért a Hérón-képlet adja a területet; a beírt kör sugarát a $T=r\cdot s$ összefüggésből kapjuk.`, check: R`A 14-es oldalhoz tartozó magasság 12 (a 13-as oldalból $\sqrt{169-25}$), és $\frac{14\cdot12}2=84$ ✓.` },
    { goal: R`A szabályos hatszög területe.`, data: R`A hatszög 6 db 4 cm oldalú szabályos háromszögre bontható.`, why: R`A középpontot a csúcsokkal összekötve egybevágó szabályos háromszögeket kapunk.`, check: R`$6\cdot\frac{4^2\sqrt3}4=24\sqrt3\approx41{,}57$ ✓.` },
    { goal: R`A körszelet területe.`, data: R`$r=6$, $\alpha=60^\circ$; körcikk: $6\pi$; háromszög: $9\sqrt3$.`, why: R`A $60^\circ$-os középponti szög kisebb $180^\circ$-nál, ezért a szelet = körcikk − háromszög.`, check: R`$6\pi\approx18{,}85$; $9\sqrt3\approx15{,}59$; a különbség $\approx3{,}26$ ✓ (kicsi, mert a húr közel van az ívhez).` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Körbe írt szabályos háromszög",
      q: R`Egy 6 cm sugarú körbe szabályos háromszöget írunk. Mekkora a háromszög területe, és mekkora a körlapnak a háromszögön kívül eső része?`,
      goal: R`A háromszög területe és a maradék terület.`,
      data: R`Szabályos háromszögben $R=\frac23m$; $m=\frac{a\sqrt3}2$, tehát $a=R\sqrt3$.`,
      why: R`A körülírt kör sugarából az oldal kiszámolható; a maradék rész a kör és a háromszög területének különbsége.`,
      steps: [R`$a=6\sqrt3$ cm (mert $R=\frac{a\sqrt3}3$).`, R`$T_\triangle=\frac{a^2\sqrt3}4=\frac{108\sqrt3}4=27\sqrt3\approx46{,}77\ \text{cm}^2$.`, R`$T_{\text{kör}}=36\pi\approx113{,}10\ \text{cm}^2$.`, R`Maradék: $36\pi-27\sqrt3\approx66{,}33\ \text{cm}^2$.`],
      check: R`Három, a középpontból induló háromszögre bontva: $3\cdot\frac{6\cdot6\cdot\sin120^\circ}2=54\cdot\frac{\sqrt3}2=27\sqrt3$ ✓.`,
      ans: R`$27\sqrt3\approx46{,}77\ \text{cm}^2$; a maradék kb. $66{,}33\ \text{cm}^2$.` }
  ],
  mistakeWhy: [
    [R`A Hérón-képlet a félkerülettel működik; a kerülettel sokkal nagyobb (hibás) érték jön ki.`, R`Írd fel külön: $s=\frac{a+b+c}2$.`],
    [R`A kisebbik körszelet a körcikk része, a háromszög kívül esik rajta.`, R`Rajzold le, és döntsd el, hozzáadni vagy kivonni kell-e.`],
    [R`A rombusz területe $a^2\sin\alpha$ vagy $\frac{ef}2$; $a^2$ csak $90^\circ$-nál igaz.`, R`Használd az átlókat vagy a szöget.`]
  ],
  sumTable: [[R`háromszög, 3 oldal`, R`Hérón`, R`félkerület`], [R`2 oldal + szög`, R`$\frac{ab\sin\gamma}2$`, R`–`], [R`beírt kör`, R`$T=rs$`, R`–`], [R`szabályos sokszög`, R`$n$ háromszög`, R`–`], [R`körszelet`, R`cikk − háromszög`, R`$\alpha<180^\circ$`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Az átlók szorzatát nem osztottam 2-vel.`, "hibak"]] },
    { t: 3, pts: 3, diag: [[R`Nem ismertem a szinuszos területképletet.`, "fogalmak"], [R`A tompaszög szinuszát negatívnak vettem.`, "hibak"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam a nyolcszöget háromszögekre bontani.`, "modszer"], [R`A középponti szöget rosszul számoltam.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 4, q: R`Egy háromszög két oldala 10 és 12 cm, területe $30\ \text{cm}^2$. Mekkora lehet a két oldal által közbezárt szög?`,
      hints: [R`$30=\frac{10\cdot12\cdot\sin\gamma}2$.`, R`Egy szinuszértékhez két szög tartozik $0^\circ$ és $180^\circ$ között.`],
      sol: R`$\sin\gamma=\frac{60}{120}=\frac12$, ezért $\gamma=30^\circ$ vagy $\gamma=150^\circ$. Mindkét háromszög létezik, és mindkettő területe $30\ \text{cm}^2$.`,
      diag: [[R`Csak a hegyesszöget adtam meg.`, "hibak"], [R`Nem tudtam kifejezni a szöget.`, "modszer"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Két 6 cm sugarú kör középpontjainak távolsága 6 cm. Mekkora a két körlap közös részének területe?`,
      hints: [R`A két középpont és egy metszéspont szabályos háromszöget alkot.`, R`A közös rész két egybevágó körszeletből áll, mindegyikhez $120^\circ$-os középponti szög tartozik.`],
      sol: R`A középpontok és a metszéspontok távolsága mind 6 cm, így a közös húrhoz tartozó középponti szög $2\cdot60^\circ=120^\circ$. Egy körszelet: $36\pi\cdot\frac13-\frac{36\sin120^\circ}2=12\pi-9\sqrt3$. A közös rész: $2(12\pi-9\sqrt3)=24\pi-18\sqrt3\approx44{,}22\ \text{cm}^2$.`,
      diag: [[R`Nem tudtam meghatározni a középponti szöget.`, "modszer"], [R`Csak egy körszeletet számoltam.`, "hibak"], [R`Nem tudtam a körszelet képletét.`, "fogalmak"]] }
  ]
},

"terfogat": {
  learn: {
    aims: [R`a hasáb, henger, gúla, kúp, csonkagúla, csonkakúp és gömb felszínét és térfogatát kiszámolni;`, R`a szükséges hosszakat (magasság, alkotó, oldalmagasság) síkmetszetből, Pitagorasz-tétellel meghatározni;`, R`mértékegységeket átváltani (különösen térfogat ↔ liter);`, R`beírt és körülírt testekkel kapcsolatos feladatokat megoldani.`],
    exam: R`Az emelt írásbeli II. részében szinte mindig van térgeometriai feladat (gyakran 16 pontos), amely felszín- vagy térfogatszámításra fut ki. Szóbeli: 21. tétel.`
  },
  plain: R`<p>A <strong>térfogat</strong> mérőszáma azt mondja meg, hány egységkockával (például 1 cm élűvel) tölthető ki a test: egy 2 cm × 3 cm × 4 cm-es téglatestbe 24 darab fér, a térfogata 24 cm³.</p><p>A hasábok és hengerek térfogata „alapterület × magasság”: a test egyforma szeletekből áll. A gúla és a kúp ennek <strong>harmada</strong>, mert csúcsba futnak.</p><p>A felszín a határoló felületek területének összege. A kúp palástja kiterítve körcikk, amelynek sugara az <strong>alkotó</strong> (nem a magasság!).</p><p>A legtöbb feladat kulcsa egy jól választott <strong>síkmetszet</strong> (pl. a tengelyen átmenő metszet), amelyben derékszögű háromszögekből megkapjuk a hiányzó hosszakat.</p>`,
  notation: [[R`$T$, $t$`, R`alapterület (csonkatesteknél alsó és felső)`], [R`$m$`, R`magasság`], [R`$a$ (kúpnál)`, R`alkotó: $a=\sqrt{r^2+m^2}$`], [R`$V=\frac{T\cdot m}3$`, R`gúla, kúp`], [R`$V=\frac m3\left(T+\sqrt{Tt}+t\right)$`, R`csonkagúla, csonkakúp`], [R`$V=\frac43r^3\pi$, $A=4r^2\pi$`, R`gömb`]],
  choose: [
    [R`hasáb, henger`, R`$V=Tm$`, R`–`],
    [R`gúla, kúp`, R`$V=\frac{Tm}3$`, R`$\frac13$!`],
    [R`kúp felszíne`, R`$A=r^2\pi+r\pi a$`, R`alkotóval`],
    [R`csonkakúp, csonkagúla`, R`a csonkatest-képlet, vagy a nagy és kis test különbsége`, R`–`],
    [R`hiányzó magasság, alkotó, él`, R`síkmetszet, Pitagorasz`, R`–`],
    [R`űrtartalom literben`, R`$1\ \text{dm}^3=1$ liter`, R`előbb dm-re válts`]
  ],
  steps: [
    [R`Azonosítsd a testet és a képleteket`, R`<p>Milyen test? Mi kell: felszín, térfogat, vagy mindkettő?</p>`],
    [R`Készíts síkmetszetet`, R`<p>Tengelymetszet, átlós metszet – ebben keresd a derékszögű háromszögeket.</p>`],
    [R`Számold ki a hiányzó hosszakat`, R`<p>Magasság, alkotó, oldalmagasság.</p>`],
    [R`Helyettesíts a képletbe`, R`<p>Pontos értékkel ($\pi$, gyök), a kerekítés a végén.</p>`],
    [R`Mértékegység`, R`<p>cm³, dm³, liter – a kérdéshez igazítsd.</p>`]
  ],
  exMeta: [
    { goal: R`A kúp térfogata és felszíne.`, data: R`$r=3$, $m=4$; alkotó $a=\sqrt{9+16}=5$.`, why: R`A térfogathoz a magasság, a palásthoz az alkotó kell; az alkotó a tengelymetszet derékszögű háromszögéből jön.`, check: R`$V=\frac{9\pi\cdot4}3=12\pi$ ✓; $A=9\pi+3\cdot5\pi=24\pi$ ✓.` },
    { goal: R`A gömb térfogata és felszíne.`, data: R`$r=6$.`, why: R`Közvetlen képletalkalmazás.`, check: R`$V=\frac43\cdot216\pi=288\pi$ ✓; $A=4\cdot36\pi=144\pi$ ✓; $\frac VA=\frac r3=2$ ✓.` },
    { goal: R`A vödör űrtartalma és palástja.`, data: R`$R=5$, $r=2$, $m=4$ (dm); alkotó $\sqrt{4^2+3^2}=5$.`, why: R`Csonkakúp: a térfogathoz a csonkakúp-képlet, a palásthoz az alkotó kell (a tengelymetszet trapézából).`, check: R`$V=\frac{4\pi}3(25+10+4)=52\pi\approx163{,}4\ \text{dm}^3\approx163$ liter ✓; palást $\pi(5+2)\cdot5=35\pi$ ✓.` },
    { goal: R`A csonkagúla térfogata.`, data: R`$T=36$, $t=9$, $m=4$.`, why: R`A csonkagúla-képlet közvetlenül alkalmazható.`, check: R`Különbségként: a teljes gúla magassága 8 ($\lambda=\frac12$), $\frac{36\cdot8}3-\frac{9\cdot4}3=96-12=84$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Konzervdoboz",
      q: R`Egy henger alakú konzervdoboz alapkörének átmérője 8 cm, magassága 10 cm. Hány liter fér bele, és mennyi lemez kell az elkészítéséhez (a felszín)?`,
      goal: R`A térfogat literben és a felszín cm²-ben.`,
      data: R`$r=4$ cm, $m=10$ cm; $V=r^2\pi m$; $A=2r^2\pi+2r\pi m$.`,
      why: R`A henger egyforma körlapokból áll: térfogata alapterület × magasság; felszíne két alaplap és egy téglalappá kiteríthető palást.`,
      steps: [R`$V=16\pi\cdot10=160\pi\approx502{,}65\ \text{cm}^3$.`, R`$502{,}65\ \text{cm}^3\approx0{,}503\ \text{dm}^3\approx0{,}5$ liter.`, R`$A=2\cdot16\pi+2\cdot4\pi\cdot10=32\pi+80\pi=112\pi\approx351{,}86\ \text{cm}^2$.`],
      check: R`A palást kiterítve $8\pi\times10$-es téglalap: $80\pi$ ✓.`,
      ans: R`kb. 0,5 liter; kb. $352\ \text{cm}^2$ lemez.` }
  ],
  mistakeWhy: [
    [R`A gúla és a kúp térfogata az azonos alapú és magasságú hasáb, henger harmada.`, R`„Csúcsos test: harmad.”`],
    [R`A palást kiterítve körcikk, amelynek sugara az alkotó; a magasság a test belsejében van.`, R`Számold ki előre az alkotót: $a=\sqrt{r^2+m^2}$.`],
    [R`$1\ \text{dm}^3=1000\ \text{cm}^3=1$ liter; $1\ \text{m}^3=1000$ liter.`, R`A térfogat átváltásánál a hosszváltás köbével szorozz.`]
  ],
  sumTable: [[R`hasáb, henger`, R`$Tm$`, R`–`], [R`gúla, kúp`, R`$\frac{Tm}3$`, R`–`], [R`csonkatest`, R`$\frac m3(T+\sqrt{Tt}+t)$`, R`–`], [R`gömb`, R`$\frac43r^3\pi$; $4r^2\pi$`, R`–`], [R`kúp palástja`, R`$r\pi a$`, R`alkotó`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Nem tudtam a testátló képletét.`, "fogalmak"]] },
    { t: 5, pts: 4, diag: [[R`Nem a fél átlóval számoltam a magasságot.`, "peldak"], [R`Elfelejtettem a $\frac13$-ot.`, "hibak"]] },
    { t: 8, pts: 6, diag: [[R`Nem jöttem rá, hogy a testátló a gömb átmérője.`, "modszer"], [R`Elszámoltam a gömb térfogatát.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 6, pts: 5, q: R`Egy kúp palástja kiterítve $120^\circ$-os körcikk, amelynek sugara 9 cm. Mekkora a kúp alapkörének sugara, magassága és térfogata?`,
      hints: [R`A körcikk sugara az alkotó (9 cm), ívhossza az alapkör kerülete.`, R`$2r\pi=2\cdot9\pi\cdot\frac{120^\circ}{360^\circ}$.`],
      sol: R`Ívhossz: $18\pi\cdot\frac13=6\pi$, így $2r\pi=6\pi$, $r=3$ cm. $m=\sqrt{81-9}=\sqrt{72}=6\sqrt2\approx8{,}49$ cm. $V=\frac{9\pi\cdot6\sqrt2}3=18\sqrt2\pi\approx79{,}97\ \text{cm}^3$.`,
      diag: [[R`Nem tudtam, hogy a körcikk sugara az alkotó.`, "fogalmak"], [R`Az ívhosszt nem az alapkör kerületével azonosítottam.`, "modszer"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Egy hengerbe gömböt írunk úgy, hogy a gömb érinti a henger mindkét alaplapját és a palástját. Igazold, hogy a gömb térfogata és felszíne is a henger térfogatának, illetve felszínének $\frac23$ része!`,
      hints: [R`A henger sugara $r$, magassága $2r$.`, R`$V_h=r^2\pi\cdot2r$, $A_h=2r^2\pi+2r\pi\cdot2r$.`],
      sol: R`A henger sugara $r$, magassága $2r$. $V_h=2r^3\pi$, $V_g=\frac43r^3\pi$, $\frac{V_g}{V_h}=\frac{4/3}2=\frac23$. $A_h=2r^2\pi+4r^2\pi=6r^2\pi$, $A_g=4r^2\pi$, $\frac{A_g}{A_h}=\frac46=\frac23$. (Ez Arkhimédész híres eredménye.)`,
      diag: [[R`Nem tudtam a henger magasságát a gömb sugarával kifejezni.`, "modszer"], [R`A henger felszínéből kihagytam az alaplapokat.`, "hibak"]] }
  ]
}

});
})();

