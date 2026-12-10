
/* Bővített tananyag – 2. témakör (3. rész): egyenletmegoldási módszerek, elsőfokú, másodfokú, gyökös és abszolútértékes egyenletek */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"egyenlet-alapok": {
  learn: {
    aims: [R`megadni egy egyenlet alaphalmazát és értelmezési tartományát;`, R`megkülönböztetni az ekvivalens és a következmény-átalakítást, és tudni, mikor kell ellenőrizni;`, R`elkerülni a gyökvesztést (kiemelés osztás helyett);`, R`új ismeretlent bevezetni, és értékkészlet-vizsgálattal kizárni a lehetetlen eseteket;`, R`szöveges feladatból egyenletet felírni, és a megoldást a szöveggel összevetni.`],
    exam: R`A javítókulcs sok egyenletes feladatnál külön pontot ad az értelmezési tartományra, az ellenőrzésre vagy az ekvivalenciára való hivatkozásra, és szöveges feladatnál a szöveges válaszra. Ezek „ingyen” pontok, ha rutinból leírod őket.`
  },
  plain: R`<p>Egyenletet megoldani azt jelenti: megkeresni az összes olyan számot (az alaphalmazból), amelyre az egyenlőség igaz. A megoldás során az egyenletet egyszerűbb alakokra hozzuk – a kérdés az, hogy egy-egy lépés megtartja-e a megoldásokat.</p><ul><li>Ha mindkét oldalhoz ugyanazt adjuk, vagy ugyanazzal a <strong>nem nulla számmal</strong> szorzunk, a megoldások nem változnak (<strong>ekvivalens</strong> lépés).</li><li>Ha négyzetre emelünk, vagy <strong>ismeretlent tartalmazó kifejezéssel</strong> szorzunk, új, hamis megoldások jöhetnek be – ezért a végén ellenőrizni kell.</li><li>Ha ismeretlent tartalmazó kifejezéssel <strong>osztunk</strong>, megoldás veszhet el – ezért inkább emeljünk ki.</li></ul>`,
  notation: [[R`$H$`, R`alaphalmaz: ahol a megoldást keressük (pl. $\mathbb R$, $\mathbb N$)`], [R`ÉT`, R`értelmezési tartomány: ahol az egyenlet mindkét oldala értelmes`], [R`ÉK`, R`értékkészlet: milyen értékeket vehet fel egy kifejezés`], [R`$M$`, R`megoldáshalmaz`], [R`$\iff$`, R`ekvivalens (oda-vissza következik)`], [R`$\Rightarrow$`, R`következik (csak egy irányban)`]],
  choose: [
    [R`törtes, gyökös, logaritmusos egyenlet`, R`ÉT felírása az elején`, R`nevező $\ne0$, páros gyök alatt $\ge0$, log argumentuma $>0$`],
    [R`szorzat $=0$, vagy szorzattá alakítható`, R`$ab=0\iff a=0$ vagy $b=0$`, R`előtte mindent egy oldalra rendezz`],
    [R`ismétlődő kifejezés ($2^x$ és $4^x$, $\sqrt x$ és $x$)`, R`új ismeretlen`, R`a $t$-re adódó értékeket az ÉK alapján szűrd, és helyettesíts vissza`],
    [R`nemnegatív tagok összege 0 (négyzet, gyök, abszolútérték)`, R`ÉK-vizsgálat: minden tag 0`, R`–`],
    [R`négyzetre emelés vagy ismeretlennel szorzás volt`, R`kötelező ellenőrzés az eredeti egyenletben`, R`hamis gyök kizárása`],
    [R`szöveges feladat`, R`ismeretlen jelentésének leírása, ÉT a szövegből, szöveges válasz`, R`darabszám: természetes szám`]
  ],
  notWhen: [R`Ismeretlent tartalmazó kifejezéssel osztani csak akkor szabad, ha előtte kikötjük, hogy nem nulla, és a nulla esetet külön megvizsgáljuk.`],
  steps: [
    [R`Alaphalmaz és értelmezési tartomány`, R`<p>Írd le a kikötéseket. Szöveges feladatnál: milyen számok értelmesek (pozitív, egész, egy határ alatt)?</p>`],
    [R`Gyors ÉK-vizsgálat`, R`<p>Lehet-e egyáltalán megoldás? Ha a bal oldal mindig nemnegatív, a jobb negatív, akkor nincs.</p>`],
    [R`Módszer kiválasztása`, R`<p>Szorzattá alakítás, új ismeretlen, mérlegelv, grafikus megoldás – a fenti táblázat szerint.</p>`],
    [R`Megoldás, a lépések jellegének figyelésével`, R`<p>Jelöld meg, ha következmény-átalakítást végeztél (négyzetre emelés, ismeretlennel szorzás).</p>`],
    [R`Ellenőrzés és válasz`, R`<p>Minden gyököt az eredeti egyenletbe helyettesíts, és nézd meg, benne van-e az ÉT-ben. Szöveges feladatnál válaszolj mondatban.</p>`]
  ],
  exMeta: [
    { goal: R`A törtes egyenlet összes megoldása.`, data: R`Mindkét nevező $x-1$, ezért $x\ne1$.`, why: R`A nevezővel szorzás egyszerűsíti az egyenletet, de következmény-átalakítás, így hamis gyök jöhet – ezt az ÉT kiszűri.`, check: R`$x=-1$ behelyettesítve mindkét oldal $-\frac12$ ✓.` },
    { goal: R`A diákjegyek száma.`, data: R`$f+d=25$, $2400f+1600d=44\,000$, $f,d\in\mathbb N$.`, why: R`Két ismeretlen és két feltétel → kétismeretlenes egyenletrendszer; a behelyettesítés itt a legrövidebb.`, check: R`Az összeg és a darabszám is stimmel, és mindkét szám természetes ✓.` },
    { goal: R`A gyökös egyenlet megoldásai.`, data: R`$\sqrt{x-5}$ miatt $x\ge5$, $\sqrt{3-x}$ miatt $x\le3$.`, why: R`Mielőtt bármit számolnánk, az ÉT-ből kiderül, hogy nincs olyan $x$, amelyre a bal oldal értelmes.`, check: R`Próba: $x=4$-re már az első gyök sem értelmes ($\sqrt{-1}$) ✓.` },
    { goal: R`Az első egyenlet számpárja és a második egyenlet gyökei.`, data: R`Teljes négyzet: $x^2-6x+9=(x-3)^2$, $y^2+4y+4=(y+2)^2$.`, why: R`Egy egyenlet két ismeretlennel általában végtelen sok megoldású, de itt az ÉK-vizsgálat (négyzetek nemnegatívak) egyetlen pontot ad. A másodiknál a csoportosítás vezet szorzathoz.`, check: R`$(3;-2)$: $9+4-18-8+13=0$ ✓; $x=2$: $8-8-2+2=0$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Új ismeretlen és értékkészlet",
      q: R`Oldd meg a valós számok halmazán: $4^x-3\cdot2^x-4=0$.`,
      goal: R`Az összes valós $x$, amelyre az egyenlet teljesül.`,
      data: R`$4^x=\left(2^x\right)^2$; $2^x>0$ minden valós $x$-re.`,
      why: R`A $2^x$ kifejezés és a négyzete szerepel benne, ezért $t=2^x$ helyettesítéssel másodfokú egyenletet kapunk. Az exponenciális függvény értékkészlete kiszűri a negatív $t$-t.`,
      steps: [R`Legyen $t=2^x$, ahol $t>0$. Ekkor $t^2-3t-4=0$.`, R`$(t-4)(t+1)=0$, így $t=4$ vagy $t=-1$.`, R`$t=-1$ nem lehet, mert $2^x>0$.`, R`$2^x=4=2^2$, tehát $x=2$.`],
      check: R`$4^2-3\cdot2^2-4=16-12-4=0$ ✓.`,
      ans: R`$x=2$` }
  ],
  mistakeWhy: [
    [R`Ha $x=0$, akkor $x$-szel osztani nem szabad, pedig a $0$ is megoldás lehet.`, R`Rendezz mindent egy oldalra, és emeld ki az ismeretlent.`],
    [R`Négyzetre emeléskor $a=-b$ is $a^2=b^2$-hez vezet, így a „rossz előjelű” megoldás is bejön.`, R`Következmény-átalakítás után mindig helyettesíts vissza az eredeti egyenletbe.`],
    [R`Egy darabszám, életkor, oldalhossz csak bizonyos számok közül kerülhet ki.`, R`Az ismeretlen bevezetésekor írd le az ÉT-t (pl. $d\in\mathbb N$).`],
    [R`A végén már nem látod, mely kifejezések voltak értelmezve – az ÉT az eredeti egyenletből jön.`, R`Az első sorod mindig a kikötés legyen.`]
  ],
  sumTable: [[R`törtes, gyökös, log`, R`ÉT az elején`, R`–`], [R`szorzat $=0$`, R`tényezőnként 0`, R`egy oldalra rendezve`], [R`ismétlődő kifejezés`, R`új ismeretlen`, R`ÉK szerint szűrj`], [R`négyzetre emelés`, R`ellenőrzés`, R`hamis gyök`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`$x$-szel osztottam, és elveszett a 0.`, "hibak"]] },
    { t: 5, pts: 4, diag: [[R`Nem tudtam a kétjegyű számot betűkkel felírni.`, "peldak"], [R`Nem ellenőriztem a szöveg alapján.`, "modszer"]] },
    { t: 4, pts: 4, diag: [[R`Négyzetre emeltem, és elakadtam.`, "modszer", R`Itt értékkészlet-vizsgálat kell`], [R`Nem tudtam, mit jelent, hogy a tagok nemnegatívak.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Oldd meg: $(x-2)(x+3)=2(x-2)$.`,
      hints: [R`Ne ossz $(x-2)$-vel! Rendezd egy oldalra.`, R`Emeld ki az $(x-2)$-t.`],
      sol: R`$(x-2)(x+3)-2(x-2)=0$, $(x-2)(x+3-2)=0$, $(x-2)(x+1)=0$, így $x=2$ vagy $x=-1$. Ha $(x-2)$-vel osztottunk volna, az $x=2$ megoldás elveszett volna.`,
      diag: [[R`Osztottam, és elveszett egy gyök.`, "hibak"], [R`Nem tudtam kiemelni.`, "peldak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Két csap együtt 6 óra alatt tölt meg egy medencét. Az egyik csap egyedül 5 órával gyorsabban töltené meg, mint a másik. Mennyi idő alatt tölti meg a medencét egyedül az egyik, illetve a másik csap?`,
      hints: [R`Legyen a gyorsabb csap ideje $x$ óra ($x>0$); a lassabbé $x+5$.`, R`Egy óra alatt a medence $\frac1x$, illetve $\frac1{x+5}$ részét töltik meg; együtt $\frac16$ részét.`],
      sol: R`$\frac1x+\frac1{x+5}=\frac16$, ÉT: $x>0$. Közös nevezővel: $6(x+5)+6x=x(x+5)$, $x^2-7x-30=0$, $(x-10)(x+3)=0$. A $-3$ nem felel meg az ÉT-nek, tehát $x=10$. A gyorsabb csap 10, a lassabb 15 óra alatt tölti meg egyedül. Ellenőrzés: $\frac1{10}+\frac1{15}=\frac{3+2}{30}=\frac16$ ✓.`,
      diag: [[R`Nem tudtam felírni a „teljesítményeket”.`, "peldak"], [R`A negatív megoldást nem zártam ki.`, "hibak"], [R`Nem tudtam a törtes egyenletet megoldani.`, "modszer"]] }
  ]
},

"linearis": {
  learn: {
    aims: [R`elsőfokú egyismeretlenes egyenletet biztosan megoldani, törtekkel is;`, R`kétismeretlenes lineáris rendszert behelyettesítéssel, egyenlő együtthatókkal és grafikusan megoldani;`, R`eldönteni, mikor van 0, 1 vagy végtelen sok megoldás;`, R`emelt szinten: paraméteres egyenletet esetszétválasztással és háromismeretlenes rendszert megoldani.`],
    exam: R`Szöveges feladatok (keverés, ár, mozgás) szinte mindig lineáris rendszerre vezetnek. Emelt szinten a paraméteres esetszétválasztás gyakori részfeladat.`
  },
  plain: R`<p>Az elsőfokú egyenletben az ismeretlen csak első hatványon szerepel. Rendezés után mindig $ax=b$ alakú lesz – és ennek megoldása attól függ, hogy $a$ nulla-e.</p><p>Két ismeretlenhez általában két független egyenlet kell. Grafikusan mindkét egyenlet egy egyenes, a megoldás a metszéspontjuk. Két egyenes metszheti egymást (egy megoldás), lehet párhuzamos (nincs megoldás), vagy egybeeshet (végtelen sok megoldás).</p><p>A <strong>paraméter</strong> egy rögzített, de ismeretlen szám. Ha vele osztanánk, előbb meg kell vizsgálni, nulla-e – ezért kell esetekre bontani.</p>`,
  notation: [[R`$ax=b$`, R`az elsőfokú egyenlet rendezett alakja`], [R`$p$, $a$, $m$`, R`paraméter: rögzített, de nem ismert szám`], [R`$(x;y)$`, R`rendezett számpár: a rendszer egy megoldása`], [R`$A(p)$, $B(p)$`, R`a paramétertől függő együtthatók`]],
  choose: [
    [R`törtes elsőfokú egyenlet`, R`szorzás a nevezők legkisebb közös többszörösével`, R`minden tagot szorozz`],
    [R`az egyik ismeretlen könnyen kifejezhető (pl. együtthatója 1)`, R`behelyettesítő módszer`, R`–`],
    [R`az együtthatók „szép” többszörösök`, R`egyenlő együtthatók módszere`, R`az egész egyenletet szorozd`],
    [R`„hány megoldása van”, „mikor nincs megoldás”`, R`az egyenesek helyzete: arányos együtthatók → párhuzamos vagy egybeeső`, R`a konstansokat is vizsgáld`],
    [R`paraméteres egyenlet`, R`$A(p)x=B(p)$, esetek: $A(p)\ne0$ / $A(p)=0$`, R`mindig foglald össze az eseteket`],
    [R`három ismeretlen, három egyenlet`, R`két egyenletpárból ugyanazt az ismeretlent kiejteni`, R`–`]
  ],
  steps: [
    [R`Rendezd az egyenleteket`, R`<p>Törtek eltüntetése, zárójelbontás, ismeretlenek balra, konstansok jobbra.</p>`],
    [R`Válassz módszert`, R`<p>Kifejezhető ismeretlen → behelyettesítés; szép együtthatók → egyenlő együtthatók.</p>`],
    [R`Ejtsd ki az egyik ismeretlent`, R`<p>Így egyismeretlenes egyenletet kapsz; ezt oldd meg.</p>`],
    [R`Helyettesíts vissza`, R`<p>A kapott értéket a legegyszerűbb eredeti egyenletbe írd.</p>`],
    [R`Ellenőrizz minden egyenletben`, R`<p>Különösen abban, amelyet nem használtál a visszahelyettesítéshez.</p>`]
  ],
  exMeta: [
    { goal: R`A rendszer megoldása.`, data: R`$3x+2y=16$, $5x-4y=1$.`, why: R`Az $y$ együtthatói $2$ és $-4$: az első egyenlet kétszerezésével az $y$ kiesik összeadáskor.`, check: R`Mindkét egyenletbe helyettesítve: $9+7=16$ ✓, $15-14=1$ ✓.` },
    { goal: R`A megoldás a paraméter minden értékére.`, data: R`Rendezve: $(a^2-1)x=a+1$.`, why: R`Az $x$ együtthatója nulla lehet ($a=\pm1$), ezért nem oszthatunk vele gondolkodás nélkül.`, check: R`$a=2$: $4x-2=x+1$, $x=1=\frac1{2-1}$ ✓.` },
    { goal: R`A háromismeretlenes rendszer megoldása.`, data: R`A $z$ együtthatói $+1$, $+1$, $-1$.`, why: R`A harmadik egyenletben $-z$ van, ezért mindkét másik egyenlethez hozzáadva a $z$ kiesik.`, check: R`Az első egyenlet is teljesül: $1+2+3=6$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Keverés kétismeretlenes rendszerrel",
      q: R`30%-os és 70%-os sóoldatból 10 liter 46%-os oldatot kell készíteni. Hány litert vegyünk az egyes oldatokból?`,
      goal: R`A két oldat szükséges mennyisége literben.`,
      data: R`Legyen $x$ a 30%-os, $y$ a 70%-os oldat mennyisége; $x+y=10$, és a só mennyisége: $0{,}3x+0{,}7y=0{,}46\cdot10=4{,}6$.`,
      why: R`Két ismeretlen és két feltétel (a térfogat és a só mennyisége); a térfogatból könnyen kifejezhető az egyik ismeretlen.`,
      steps: [R`$y=10-x$.`, R`$0{,}3x+0{,}7(10-x)=4{,}6$, azaz $0{,}3x+7-0{,}7x=4{,}6$.`, R`$-0{,}4x=-2{,}4$, $x=6$.`, R`$y=4$.`],
      check: R`Só: $0{,}3\cdot6+0{,}7\cdot4=1{,}8+2{,}8=4{,}6$ liter, ez a 10 liter 46%-a ✓.`,
      ans: R`6 liter 30%-os és 4 liter 70%-os oldat kell.` }
  ],
  mistakeWhy: [
    [R`Ha a paraméter értéke nullává teszi az együtthatót, az osztás értelmetlen, és ezt az esetet el is veszítenéd.`, R`Írd fel: „ha $A(p)\ne0$, …; ha $A(p)=0$, …”.`],
    [R`Az egyenlet csak akkor marad igaz, ha mindkét oldalt ugyanannyival szorozzuk.`, R`Szorzáskor húzz egy ívet minden tag fölé, hogy egyet se hagyj ki.`],
    [R`Ha két párból két különböző ismeretlen esik ki, mindkét kapott egyenletben három helyett továbbra is két-két ismeretlen marad, de nem ugyanaz a kettő.`, R`Döntsd el előre, melyik ismeretlent ejted ki, és mindkét párban azt.`]
  ],
  sumTable: [[R`$ax=b$`, R`$a\ne0$: $x=\frac ba$`, R`$a=0$: 0 vagy végtelen sok`], [R`2×2 rendszer`, R`behelyettesítés / egyenlő együtthatók`, R`–`], [R`nincs megoldás`, R`párhuzamos egyenesek`, R`arányos együtthatók, eltérő konstans`], [R`paraméter`, R`esetszétválasztás`, R`–`]],
  pMeta: [
    { t: 3, pts: 2, diag: [[R`Nem minden tagot szoroztam 12-vel.`, "hibak"], [R`A zárójel előtti mínuszt elrontottam.`, "hibak"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam, mikor nincs megoldás.`, "fogalmak"], [R`Az $m=4$ esetet nem zártam ki.`, "peldak"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam felírni a három egyenletet.`, "modszer"], [R`Elszámoltam a törtekkel.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 4, q: R`Oldd meg a $p$ valós paraméter minden értékére: $(p-3)x=p^2-9$.`,
      hints: [R`$p^2-9=(p-3)(p+3)$.`, R`Külön vizsgáld a $p=3$ esetet.`],
      sol: R`Ha $p\ne3$: $x=\frac{(p-3)(p+3)}{p-3}=p+3$. Ha $p=3$: $0\cdot x=0$, minden valós $x$ megoldás. (Olyan $p$ nincs, amelyre nincs megoldás.)`,
      diag: [[R`Nem vizsgáltam külön a $p=3$ esetet.`, "hibak"], [R`Nem tudtam, mit jelent a $0\cdot x=0$.`, "fogalmak"]] },
    { lvl: 3, t: 4, pts: 4, q: R`Oldd meg: $x+y=5$, $\ y+z=8$, $\ x+z=9$.`,
      hints: [R`Add össze mind a három egyenletet.`, R`$2(x+y+z)=22$.`],
      sol: R`Összeadva: $2(x+y+z)=22$, $x+y+z=11$. Ebből: $z=11-5=6$, $x=11-8=3$, $y=11-9=2$. Ellenőrzés: $3+2=5$ ✓, $2+6=8$ ✓, $3+6=9$ ✓.`,
      diag: [[R`Nem jutott eszembe az összeadás.`, "modszer"], [R`Hosszú behelyettesítésben elszámoltam.`, "hibak"]] }
  ]
},

"masodfoku": {
  learn: {
    aims: [R`másodfokú egyenletet megoldóképlettel, szorzattá alakítással és teljes négyzetté alakítással megoldani;`, R`a diszkriminánsból megmondani a valós gyökök számát;`, R`a gyöktényezős alakot felírni és használni;`, R`emelt szinten: a megoldóképletet és a Viète-formulákat levezetni, paraméteres, törtes egyenletet és egyszerű másodfokú rendszert megoldani.`],
    exam: R`Szinte minden feladatsorban van legalább egy másodfokú egyenlet, sokszor egy szöveges vagy geometriai feladat belsejében. A szóbelin a 7. tétel a megoldóképlet levezetése.`
  },
  plain: R`<p>A másodfokú egyenlet általános alakja $ax^2+bx+c=0$ ($a\ne0$). A megoldások száma a <strong>diszkriminánson</strong> múlik: $D=b^2-4ac$. Szemléletesen: a $y=ax^2+bx+c$ parabola $D>0$ esetén két pontban metszi az $x$-tengelyt, $D=0$ esetén érinti, $D<0$ esetén nem éri el.</p><p>A megoldóképlet a <strong>teljes négyzetté alakításból</strong> jön: az $x^2+px$ kifejezést egy teljes négyzetté egészítjük ki, és utána csak gyököt kell vonni. Ezt a lépést érdemes megérteni, mert a szélsőérték-feladatoknál is ezt használjuk.</p><p>A Viète-formulák szerint a gyökök összege $-\frac ba$, szorzata $\frac ca$ – így sokszor a gyökök kiszámolása nélkül is válaszolhatunk.</p>`,
  notation: [[R`$a$, $b$, $c$`, R`együtthatók: $a$ a négyzetes tagé ($a\ne0$), $b$ az elsőfokúé, $c$ a konstans`], [R`$D$`, R`diszkrimináns, $b^2-4ac$`], [R`$x_1$, $x_2$`, R`a gyökök (megoldások)`], [R`$\pm$`, R`„plusz-mínusz”: a két gyök egyszerre írva`], [R`$a(x-x_1)(x-x_2)$`, R`gyöktényezős alak`]],
  choose: [
    [R`hiányzik a konstans ($c=0$)`, R`kiemelés: $x(ax+b)=0$`, R`ne ossz $x$-szel`],
    [R`hiányzik az elsőfokú tag ($b=0$)`, R`$x^2=-\frac ca$, gyökvonás $\pm$-szal`, R`negatív jobb oldalnál nincs valós gyök`],
    [R`„szép” egész gyökök sejthetők`, R`szorzattá alakítás: két szám, összegük $-\frac ba$, szorzatuk $\frac ca$ (ha $a=1$)`, R`ellenőrizd visszaszorzással`],
    [R`általános eset`, R`megoldóképlet`, R`előjelek: $-b$!`],
    [R`csúcspont, legkisebb/legnagyobb érték`, R`teljes négyzetté alakítás`, R`–`],
    [R`gyökök összege, szorzata, négyzetösszege`, R`Viète-formulák`, R`előbb ellenőrizd: $D\ge0$`],
    [R`paraméteres egyenlet`, R`$a=0$ eset külön, majd $D$ vizsgálata`, R`–`]
  ],
  notWhen: [R`A megoldóképlet csak $a\ne0$ esetén használható – ha $a$ paraméter, az $a=0$ esetet külön kell megnézni.`, R`Viète-formulákból számolt eredmény értelmetlen, ha nincs valós gyök.`],
  steps: [
    [R`Rendezd $ax^2+bx+c=0$ alakra`, R`<p>Minden tag egy oldalra, csökkenő fokszám szerint. Írd ki $a$, $b$, $c$ értékét előjellel együtt.</p>`],
    [R`Keress gyors utat`, R`<p>Hiányzik $b$ vagy $c$? Látszik a szorzattá alakítás? Ha nem, jön a megoldóképlet.</p>`],
    [R`Számold ki a diszkriminánst`, R`<p>$D=b^2-4ac$. Negatív $b$-nél is $b^2$ pozitív! $D$ előjele megmutatja, hány gyök lesz.</p>`],
    [R`Alkalmazd a megoldóképletet`, R`<p>$x_{1,2}=\frac{-b\pm\sqrt D}{2a}$ – a teljes számlálót osztod $2a$-val.</p>`],
    [R`Ellenőrizz`, R`<p>Viète-tel: $x_1+x_2=-\frac ba$, $x_1x_2=\frac ca$; vagy visszahelyettesítéssel. Szöveges feladatnál vesd össze a szöveggel.</p>`]
  ],
  exMeta: [
    { goal: R`A gyökök és a szorzat alak.`, data: R`$a=2$, $b=-5$, $c=-3$.`, why: R`A gyökök nem ránézésre adódnak, ezért megoldóképlet; a gyöktényezős alakhoz a gyökök kellenek.`, check: R`Viète: $3+\left(-\frac12\right)=\frac52=-\frac ba$ ✓, $3\cdot\left(-\frac12\right)=-\frac32=\frac ca$ ✓.` },
    { goal: R`A téglalap két oldala.`, data: R`$a+b=17$ (a kerület fele), $ab=60$.`, why: R`Két ismeretlen, összeg és szorzat ismert – ez másodfokú egyenletre vezet (Viète szerint a két oldal a $t^2-17t+60=0$ gyökei).`, check: R`$2(5+12)=34$ és $5\cdot12=60$ ✓.` },
    { goal: R`$x_1^2+x_2^2$ és $\frac1{x_1}+\frac1{x_2}$.`, data: R`$x_1+x_2=3$, $x_1x_2=\frac12$.`, why: R`A gyökök irracionálisak lennének; a kért kifejezések viszont szimmetrikusak, így kifejezhetők összegükkel és szorzatukkal.`, check: R`A gyökök $\frac{3\pm\sqrt7}2$; számológéppel $2{,}823^2+0{,}177^2\approx8$ ✓.` },
    { goal: R`A törtes egyenlet megoldásai.`, data: R`$x^2-4=(x-2)(x+2)$ a közös nevező; ÉT: $x\ne\pm2$.`, why: R`A nevezőkkel szorzás következmény-átalakítás, ezért az ÉT-vel szűrünk.`, check: R`$x=0$ az eredetiben: $0-2=-2$ ✓.` },
    { goal: R`A paraméter azon értékei, amelyekre két különböző valós gyök van.`, data: R`$a=m$, $b=-4$, $c=1$; $D=16-4m$.`, why: R`A „két különböző valós gyök” feltétel a diszkrimináns pozitivitása, de csak ha az egyenlet tényleg másodfokú ($m\ne0$).`, check: R`$m=3$: $3x^2-4x+1=0$, gyökök $1$ és $\frac13$ ✓; $m=4$: $D=0$, csak egy gyök ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Teljes négyzetté alakítás",
      q: R`Alakítsd teljes négyzetté az $x^2-6x+5$ kifejezést! Ennek segítségével oldd meg az $x^2-6x+5=0$ egyenletet, és add meg a kifejezés legkisebb értékét!`,
      goal: R`A teljes négyzetes alak, a gyökök és a minimum.`,
      data: R`$x^2+px=\left(x+\frac p2\right)^2-\frac{p^2}4$; itt $p=-6$, $\frac p2=-3$.`,
      why: R`A teljes négyzetes alakból egyszerre olvasható le a megoldás (gyökvonással) és a legkisebb érték (a négyzet nemnegatív).`,
      steps: [R`$x^2-6x+5=(x-3)^2-9+5=(x-3)^2-4$.`, R`Egyenlet: $(x-3)^2=4$, így $x-3=2$ vagy $x-3=-2$.`, R`$x_1=5$, $x_2=1$.`, R`Mivel $(x-3)^2\ge0$, a kifejezés legkisebb értéke $-4$, és ezt $x=3$-nál veszi fel.`],
      check: R`Megoldóképlettel: $x=\frac{6\pm\sqrt{36-20}}2=\frac{6\pm4}2$, azaz 5 és 1 ✓. A minimumhely a két gyök számtani közepe: $\frac{1+5}2=3$ ✓.`,
      ans: R`$(x-3)^2-4$; $x_1=5$, $x_2=1$; a legkisebb érték $-4$ ($x=3$-nál).` }
  ],
  mistakeWhy: [
    [R`A képletben $-b$ szerepel; ha $b$ negatív, $-b$ pozitív.`, R`Írd fel külön: $b=-5$, $-b=5$.`],
    [R`A törtvonal a teljes számlálóra vonatkozik.`, R`Írd a $-b\pm\sqrt D$ kifejezést zárójelbe, vagy számold ki előbb a számlálót.`],
    [R`Ha $a=0$, az egyenlet elsőfokú, és a diszkriminánsnak nincs értelme.`, R`Paraméteres feladat első sora: „ha $a=0$, akkor…”.`],
    [R`A Viète-formulák a gyökökre vonatkoznak; ha nincs valós gyök, a „gyökök négyzetösszege” értelmetlen.`, R`Előbb mutasd meg, hogy $D\ge0$.`],
    [R`A nevezőt nullává tevő érték nem lehet megoldás, akkor sem, ha a rendezett egyenletnek gyöke.`, R`Írd fel az ÉT-t az elején, és a végén vesd össze vele a gyököket.`]
  ],
  sumTable: [[R`$c=0$`, R`kiemelés`, R`–`], [R`$b=0$`, R`$x^2=-\frac ca$`, R`$-\frac ca\ge0$`], [R`általános`, R`$\frac{-b\pm\sqrt D}{2a}$`, R`$a\ne0$`], [R`szélsőérték`, R`teljes négyzet`, R`–`], [R`összeg, szorzat`, R`Viète`, R`$D\ge0$`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem találtam a két számot.`, "modszer"], [R`Nem ismertem fel a teljes négyzetet.`, "fogalmak"]] },
    { t: 6, pts: 5, diag: [[R`Nem jutott eszembe a Viète-féle visszavezetés.`, "peldak"], [R`A behelyettesítésnél elszámoltam.`, "hibak"]] },
    { t: 8, pts: 6, diag: [[R`Nem tudtam a Viète-formulákat alkalmazni.`, "fogalmak"], [R`Nem ellenőriztem, van-e valós gyök.`, "hibak"], [R`Nem tudtam a $p$-ben másodfokú kifejezés minimumát megkeresni.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Írj fel egész együtthatós másodfokú egyenletet, amelynek gyökei $2$ és $-\frac32$!`,
      hints: [R`Gyöktényezős alak: $(x-2)\left(x+\frac32\right)=0$.`, R`Szorozd meg 2-vel, hogy egész együtthatókat kapj.`],
      sol: R`$(x-2)\left(x+\frac32\right)=0$, kétszerezve $(x-2)(2x+3)=0$, kifejtve $2x^2-x-6=0$. Ellenőrzés Viète-tel: $x_1+x_2=\frac12=-\frac{-1}2$ ✓, $x_1x_2=-3=\frac{-6}2$ ✓.`,
      diag: [[R`Nem tudtam a gyöktényezős alakot.`, "fogalmak"], [R`Előjelhibát vétettem a $\left(x+\frac32\right)$ tényezőben.`, "hibak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Az $m$ valós paraméter mely értékeire lesz az $x^2-(m+1)x+m=0$ egyenlet egyik gyöke a másiknak kétszerese?`,
      hints: [R`Próbáld szorzattá alakítani: $x=1$ gyök-e?`, R`$x^2-(m+1)x+m=(x-1)(x-m)$.`],
      sol: R`$x=1$ behelyettesítve $1-(m+1)+m=0$, tehát gyök; a gyöktényezős alak $(x-1)(x-m)=0$, a gyökök $1$ és $m$. Az egyik a másik kétszerese: $m=2$ vagy $1=2m$, azaz $m=\frac12$. Ellenőrzés: $m=2$: gyökök 1 és 2 ✓; $m=\frac12$: gyökök 1 és $\frac12$ ✓.`,
      diag: [[R`Viète-tel bonyolult egyenletrendszert kaptam, és elakadtam.`, "modszer", R`Először keress „szép” gyököt`], [R`Csak az egyik esetet vettem.`, "hibak"]] }
  ]
},

"magasabb-gyokos": {
  learn: {
    aims: [R`másodfokúra visszavezethető egyenleteket új ismeretlennel megoldani, és visszahelyettesíteni;`, R`gyökös egyenletet kikötéssel, a gyök elkülönítésével és négyzetre emeléssel megoldani;`, R`a hamis gyököket ellenőrzéssel kiszűrni;`, R`emelt szinten: két négyzetre emelést igénylő gyökös egyenletet és abszolútértékes egyenletet esetszétválasztással megoldani.`],
    exam: R`Emelt szinten gyakori részfeladat; a javítókulcs külön pontot ad a kikötésre és az ellenőrzésre. A legtöbb pont a hamis gyök bennhagyásán vész el.`
  },
  plain: R`<p>Ezek az egyenletek első ránézésre bonyolultak, de egy-két lépés után <strong>másodfokúvá</strong> válnak:</p><ul><li>ha az egyenletben egy kifejezés és annak négyzete szerepel, <strong>új ismeretlent</strong> vezetünk be;</li><li>ha négyzetgyök van benne, a gyököt egyedül hagyjuk az egyik oldalon, és <strong>négyzetre emelünk</strong>;</li><li>ha abszolútérték van benne, <strong>esetekre bontunk</strong> aszerint, hogy a belseje pozitív vagy negatív.</li></ul><p>A négyzetre emelés veszélyes lépés: a $-3$ és a $3$ négyzete is 9, így olyan „megoldások” is bejöhetnek, amelyek az eredeti egyenletet nem elégítik ki. Ezért itt az ellenőrzés kötelező.</p>`,
  notation: [[R`$t$`, R`új ismeretlen (pl. $t=x^2$, $t=\sqrt x$, $t=x^2+x$)`], [R`$\sqrt{f(x)}$`, R`négyzetgyök: értelmes, ha $f(x)\ge0$, és értéke mindig $\ge0$`], [R`$|f(x)|$`, R`abszolútérték: $f(x)$, ha $f(x)\ge0$; $-f(x)$, ha $f(x)<0$`], [R`töréspont`, R`ahol az abszolútérték belseje előjelet vált`]],
  choose: [
    [R`$x^4$ és $x^2$ (bikvadratikus)`, R`$t=x^2\ge0$`, R`negatív $t$ nem ad megoldást`],
    [R`$x$ és $\sqrt x$ együtt`, R`$t=\sqrt x\ge0$`, R`$x=t^2$ visszahelyettesítés`],
    [R`ismétlődő összetett kifejezés, pl. $(x^2+x)^2$ és $x^2+x$`, R`$t=x^2+x$`, R`minden $t$-hez másodfokú egyenlet`],
    [R`egy gyök és egy polinom`, R`gyök elkülönítése, kikötés a másik oldalra, négyzetre emelés`, R`ellenőrzés kötelező`],
    [R`két gyök`, R`az egyik gyököt elkülönítve négyzetre emelés, majd a maradékot elkülönítve még egyszer`, R`a második négyzetre emelés előtt is kikötés`],
    [R`abszolútérték`, R`töréspontok, intervallumonkénti esetek`, R`a megoldás essen az adott intervallumba`]
  ],
  notWhen: [R`Ha négyzetre emelés előtt a gyökkel egyenlő oldal negatív lehet, a kikötés nélkül hamis gyök marad bent.`],
  steps: [
    [R`Írd fel a kikötéseket`, R`<p>Gyök alatt $\ge0$; a gyökkel egyenlő oldal $\ge0$. Abszolútértéknél keresd meg a töréspontokat.</p>`],
    [R`Egyszerűsíts: új ismeretlen vagy a gyök elkülönítése`, R`<p>Új ismeretlennél írd le $t$ értékkészletét ($t\ge0$).</p>`],
    [R`Emelj négyzetre, vagy bontsd esetekre`, R`<p>$(a+b)^2=a^2+2ab+b^2$ – a kétszeres szorzat nem maradhat ki. Abszolútértéknél minden intervallumban hagyd el a jelet a megfelelő előjellel.</p>`],
    [R`Oldd meg a kapott (másodfokú) egyenletet`, R`<p>Új ismeretlennél helyettesíts vissza.</p>`],
    [R`Szűrj és ellenőrizz`, R`<p>Vesd össze a kikötésekkel és az intervallummal, majd helyettesíts az eredeti egyenletbe.</p>`]
  ],
  exMeta: [
    { goal: R`A negyedfokú egyenlet összes valós gyöke.`, data: R`Csak $x^4$ és $x^2$ szerepel; $t=x^2\ge0$.`, why: R`Az $x^4=(x^2)^2$ miatt az egyenlet $t$-ben másodfokú.`, check: R`$x=2$: $16-20+4=0$ ✓; $x=1$: $1-5+4=0$ ✓.` },
    { goal: R`A gyökös egyenlet megoldása.`, data: R`$\sqrt{x+3}\ge0$, ezért $x-3\ge0$ is kell.`, why: R`Egyetlen gyök van, és már el van különítve; négyzetre emelve másodfokú egyenletet kapunk.`, check: R`A hamis gyök ($x=1$) a kikötés ($x\ge3$) miatt is kiesik, nem csak behelyettesítéssel ✓.` },
    { goal: R`A két gyököt tartalmazó egyenlet megoldásai.`, data: R`$x\ge-1$; az egyik gyököt áttéve a jobb oldal $1+\sqrt{x+1}>0$.`, why: R`Két gyök esetén egy négyzetre emelés nem elég; az első után a megmaradt gyököt elkülönítjük, és új ismeretlennel folytatjuk.`, check: R`Mindkét gyök kielégíti az eredeti egyenletet ✓.` },
    { goal: R`Az abszolútértékes egyenlet megoldásai.`, data: R`Töréspontok: $x=1$ és $x=-2$, három intervallum.`, why: R`Minden intervallumban egyértelmű, milyen előjelű az abszolútértékek belseje, így elhagyhatók.`, check: R`$x=2$: $1+4=5$ ✓; $x=-3$: $4+1=5$ ✓.` },
    { goal: R`A negyedfokú egyenlet gyökei.`, data: R`$x^2+x$ ismétlődik.`, why: R`Kifejtve negyedfokú, nehezen kezelhető egyenletet kapnánk; az új ismeretlen két másodfokú egyenletre bontja.`, check: R`$x=2$: $(4+2)^2-8\cdot6+12=36-48+12=0$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: R`Új ismeretlen: $t=\sqrt x$`,
      q: R`Oldd meg: $x-5\sqrt x+6=0$.`,
      goal: R`Az egyenlet összes valós megoldása.`,
      data: R`ÉT: $x\ge0$. $x=\left(\sqrt x\right)^2$.`,
      why: R`$x$ és $\sqrt x$ egyszerre szerepel; $t=\sqrt x$ helyettesítéssel másodfokú egyenletet kapunk, négyzetre emelés nélkül.`,
      steps: [R`Legyen $t=\sqrt x\ge0$. Ekkor $t^2-5t+6=0$.`, R`$(t-2)(t-3)=0$, így $t=2$ vagy $t=3$; mindkettő nemnegatív.`, R`$\sqrt x=2\Rightarrow x=4$; $\sqrt x=3\Rightarrow x=9$.`],
      check: R`$x=4$: $4-10+6=0$ ✓; $x=9$: $9-15+6=0$ ✓.`,
      ans: R`$x=4$ és $x=9$.` }
  ],
  mistakeWhy: [
    [R`A kérdés $x$-re vonatkozik; $t$ csak segédmennyiség.`, R`Írd le a helyettesítést ($t=\dots$), és a végén mindig térj vissza.`],
    [R`$x^2$ nem lehet negatív, tehát $t=x^2<0$-hoz nincs valós $x$.`, R`$t$ értékkészletét írd fel a helyettesítéskor.`],
    [R`A négyzetre emelés következmény-átalakítás: a $-a=b$ esetek is bejönnek.`, R`Kikötéssel és behelyettesítéssel szűrj.`],
    [R`$(1+\sqrt u)^2=1+2\sqrt u+u$, a vegyes tag nem hagyható el.`, R`Négyzetre emelésnél írd ki a nevezetes azonosságot.`],
    [R`Egy intervallumban talált „megoldás”, amely nem abba az intervallumba esik, nem ad megoldást – ott más képlet érvényes.`, R`Minden esetnél írd mellé: „megfelel-e: …”.`]
  ],
  sumTable: [[R`$x^4$, $x^2$`, R`$t=x^2\ge0$`, R`–`], [R`$x$, $\sqrt x$`, R`$t=\sqrt x\ge0$`, R`–`], [R`$\sqrt{f}=g$`, R`négyzetre emelés`, R`$f\ge0$, $g\ge0$, ellenőrzés`], [R`$|f|$`, R`esetek a töréspontoknál`, R`intervallumba esik?`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`Nem helyettesítettem vissza.`, "hibak"], [R`Nem jutott eszembe a $t=x^2$.`, "modszer"]] },
    { t: 4, pts: 3, diag: [[R`Nem bontottam esetekre.`, "modszer"], [R`Nem ellenőriztem, hogy a megoldás a tartományba esik-e.`, "hibak"]] },
    { t: 4, pts: 4, diag: [[R`Bennhagytam a hamis gyököt.`, "hibak"], [R`Nem írtam fel a kikötést.`, "modszer"]] },
    { t: 7, pts: 5, diag: [[R`Nem jutott eszembe az $(x+y)^2$ és $(x-y)^2$.`, "peldak"], [R`Csak két megoldást találtam a négyből.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 6, pts: 5, q: R`Oldd meg: $|x^2-4|=3x$.`,
      hints: [R`A jobb oldal miatt $3x\ge0$, azaz $x\ge0$ kell.`, R`Két eset: $x^2-4\ge0$ és $x^2-4<0$.`],
      sol: R`Mivel $|x^2-4|\ge0$, csak $x\ge0$ lehet. 1. eset: $x^2-4\ge0$ (itt $x\ge2$): $x^2-3x-4=0$, $x=4$ vagy $x=-1$; csak $x=4$ jó. 2. eset: $x^2-4<0$ (itt $0\le x<2$): $-x^2+4=3x$, $x^2+3x-4=0$, $x=1$ vagy $x=-4$; csak $x=1$ jó. Ellenőrzés: $x=4$: $12=12$ ✓; $x=1$: $|-3|=3$ ✓.`,
      diag: [[R`Nem bontottam esetekre.`, "modszer"], [R`Nem szűrtem a megoldásokat az esetek tartománya szerint.`, "hibak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Oldd meg: $\sqrt{x+5}+\sqrt x=5$.`,
      hints: [R`Kikötés: $x\ge0$. Különítsd el az egyik gyököt: $\sqrt{x+5}=5-\sqrt x$.`, R`A jobb oldal nemnegatív kell legyen: $\sqrt x\le5$.`, R`Négyzetre emelve az $x$ kiesik: $x+5=25-10\sqrt x+x$.`],
      sol: R`Kikötés: $x\ge0$, és $5-\sqrt x\ge0$, azaz $x\le25$. $\sqrt{x+5}=5-\sqrt x$; négyzetre emelve: $x+5=25-10\sqrt x+x$, $10\sqrt x=20$, $\sqrt x=2$, $x=4$. Ellenőrzés: $\sqrt9+\sqrt4=3+2=5$ ✓.`,
      diag: [[R`Mindkét gyököt egyszerre emeltem négyzetre.`, "hibak", R`Előbb különíts el egy gyököt`], [R`Elhagytam a kétszeres szorzatot.`, "hibak"], [R`Nem ellenőriztem.`, "modszer"]] }
  ]
}

});
})();

