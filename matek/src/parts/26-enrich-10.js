
/* Bővített tananyag – 4. témakör (1. rész): térelemek, ponthalmazok, egybevágóság, hasonlóság */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"terelemek": {
  learn: {
    aims: [R`a szögpárokat (csúcsszög, mellékszög, váltószög, egyállású szög) felismerni és használni;`, R`két egyenes, egyenes és sík, két sík hajlásszögét meghatározni;`, R`pont–sík, egyenes–sík és kitérő egyenesek távolságát értelmezni és kiszámolni;`, R`a merőleges vetítést (szakasz hossza, síkidom területe) alkalmazni.`],
    exam: R`Térgeometriai feladatokban (gúla, kocka, hasáb) gyakran kérdezik egy él vagy lap hajlásszögét; ez a felszín- és térfogatszámítás előkészítő lépése. A szóbelin a 21. tétel része.`
  },
  plain: R`<p>A térben két egyenes nemcsak metsző vagy párhuzamos lehet, hanem <strong>kitérő</strong> is: nincs közös pontjuk, és nem is párhuzamosak (pl. egy kocka egy alsó és egy nem párhuzamos felső éle).</p><p>A hajlásszöget mindig visszavezetjük <strong>két metsző egyenes</strong> szögére. Kitérő egyeneseknél az egyiket eltoljuk, amíg metszi a másikat. Egyenes és sík esetén az egyenest a <strong>merőleges vetületével</strong> hasonlítjuk össze. Két sík szögét a metszésvonalukra merőleges egyenesek szöge adja.</p><p>A távolság mindig a <strong>legrövidebb</strong> összekötő szakasz hossza – ez az, amelyik mindkét alakzatra merőleges.</p>`,
  notation: [[R`$e\parallel f$`, R`párhuzamos`], [R`$e\perp f$`, R`merőleges`], [R`$\angle(e;S)$`, R`egyenes és sík hajlásszöge`], [R`$d(P;S)$`, R`pont és sík távolsága`], [R`$a'=a\cos\alpha$`, R`szakasz vetületének hossza`], [R`$T'=T\cos\alpha$`, R`síkidom vetületének területe`]],
  choose: [
    [R`párhuzamosokat metsző egyenes`, R`csúcs-, mellék-, váltó-, egyállású szögek`, R`–`],
    [R`kitérő egyenesek szöge`, R`párhuzamos eltolás, amíg metszik egymást`, R`hajlásszög $\le90^\circ$`],
    [R`egyenes és sík szöge`, R`az egyenes és a vetülete által bezárt szög, derékszögű háromszögben`, R`–`],
    [R`két sík szöge`, R`a metszésvonalra merőleges egyenesek a két síkban`, R`–`],
    [R`kitérő egyenesek távolsága`, R`közös merőleges, vagy keress olyan síkot, amely az egyiket tartalmazza és a másikkal párhuzamos: a távolság a másik egyenes egy pontjának távolsága ettől a síktól`, R`–`],
    [R`vetület hossza, területe`, R`$a\cos\alpha$, $T\cos\alpha$`, R`$\alpha$ a hajlásszög`]
  ],
  steps: [
    [R`Rajzolj és jelölj`, R`<p>Térbeli ábra, a betűzés pontosan (pl. kocka: $ABCD$ alul, $EFGH$ felül).</p>`],
    [R`Vezesd vissza síkbeli feladatra`, R`<p>Keress egy derékszögű háromszöget, amelyben a keresett szög vagy távolság szerepel (pl. él – vetület – magasság).</p>`],
    [R`Számold ki a szükséges oldalakat`, R`<p>Pitagorasz-tétel: lapátló $a\sqrt2$, testátló $a\sqrt3$.</p>`],
    [R`Szögfüggvény vagy vetítés`, R`<p>$\mathrm{tg}$, $\sin$, $\cos$ a derékszögű háromszögben; vetítésnél $\cos\alpha$.</p>`],
    [R`Ellenőrizd a tartományt`, R`<p>A hajlásszög $0^\circ$ és $90^\circ$ között van; ha tompaszög jön ki, a kiegészítő szöge a válasz.</p>`]
  ],
  exMeta: [
    { goal: R`A többi hét szög nagysága.`, data: R`Csúcsszögek egyenlők, mellékszögek összege $180^\circ$, váltószögek és egyállású szögek egyenlők.`, why: R`Párhuzamos egyenesek esetén a szögpárok tételei az összes szöget meghatározzák egy ismert szögből.`, check: R`$65^\circ+115^\circ=180^\circ$ ✓ (mellékszögek).` },
    { goal: R`A testátló és az alaplap hajlásszöge.`, data: R`A testátló vetülete az alaplapon a lapátló ($a\sqrt2$); a függőleges befogó $a$.`, why: R`Egyenes és sík szöge = az egyenes és a vetülete szöge; ez egy derékszögű háromszögben számolható.`, check: R`$\cos\alpha=\frac{a\sqrt2}{a\sqrt3}=\sqrt{\frac23}\approx0{,}8165$, $\alpha\approx35{,}26^\circ$ ✓.` },
    { goal: R`Az $AB$ és $CH$ kitérő egyenesek szöge és távolsága.`, data: R`$AB\parallel DC$; $CH$ a $CDHG$ lap átlója; $BC\perp AB$ és $BC\perp CDHG$ sík.`, why: R`Kitérő egyeneseknél az egyiket párhuzamosan eltoljuk; a távolságot a közös merőleges adja.`, check: R`A $DCH$ derékszögű, egyenlő szárú háromszögben a $C$-nél lévő szög $45^\circ$ ✓; $BC$ mindkét egyenesre merőleges, hossza 6 ✓.` },
    { goal: R`A szakasz vetületének hossza és a háromszög vetületének területe.`, data: R`$a'=a\cos\alpha$; $T'=T\cos\alpha$.`, why: R`Merőleges vetítéskor a hajlásszög irányában a méretek $\cos\alpha$-szorosukra változnak.`, check: R`$10\cos30^\circ\approx8{,}66<10$ ✓; $20\cos60^\circ=10$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Téglatest testátlója",
      q: R`Egy téglatest élei 3, 4 és 12 cm (az alaplap $3\times4$-es). Milyen hosszú a testátló, és mekkora szöget zár be az alaplappal?`,
      goal: R`A testátló hossza és az alaplappal bezárt hajlásszöge.`,
      data: R`Alaplap átlója (a testátló vetülete): $\sqrt{3^2+4^2}$; magasság: 12 cm.`,
      why: R`A testátló, a vetülete és a függőleges él derékszögű háromszöget alkot.`,
      steps: [R`Az alaplap átlója: $\sqrt{9+16}=5$ cm.`, R`A testátló: $\sqrt{5^2+12^2}=\sqrt{169}=13$ cm.`, R`A hajlásszög: $\mathrm{tg}\,\alpha=\frac{12}5=2{,}4$, így $\alpha\approx67{,}38^\circ$.`],
      check: R`$\sin\alpha=\frac{12}{13}\approx0{,}923$, és $\sin67{,}38^\circ\approx0{,}923$ ✓.`,
      ans: R`13 cm; kb. $67{,}38^\circ$.` }
  ],
  mistakeWhy: [
    [R`Az egyenes és a sík szöge a definíció szerint az egyenes és a vetülete szöge; bármely más síkbeli egyenessel nagyobb szöget kapnál.`, R`Rajzold be a vetületet, és abban a derékszögű háromszögben számolj.`],
    [R`Két tetszőleges pont távolsága általában nagyobb a legrövidebbnél.`, R`Keresd a közös merőlegest (vagy egy párhuzamos síkot).`],
    [R`A hajlásszög definíció szerint a két kiegészítő szög közül a nem tompa.`, R`Ha tompaszög jön ki, vond ki $180^\circ$-ból.`]
  ],
  sumTable: [[R`kitérő egyenesek szöge`, R`eltolás`, R`$\le90^\circ$`], [R`egyenes–sík szög`, R`vetülettel`, R`derékszögű háromszög`], [R`távolság`, R`közös merőleges`, R`legrövidebb szakasz`], [R`vetítés`, R`$\cdot\cos\alpha$`, R`hossz és terület`]],
  pMeta: [
    { t: 3, pts: 2, diag: [[R`Összekevertem a pótszöget és a kiegészítő szöget.`, "fogalmak"]] },
    { t: 5, pts: 4, diag: [[R`Nem a fél átlót vettem vetületnek.`, "peldak"], [R`Rossz szögfüggvényt használtam.`, "modszer"]] },
    { t: 10, pts: 6, diag: [[R`Nem tudtam visszavezetni pont–sík távolságra.`, "modszer"], [R`Nem ismertem fel a párhuzamos síkokat.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 6, pts: 4, q: R`Egy szabályos négyoldalú gúla alapéle 6 cm, oldaléle 5 cm. Mekkora szöget zár be egy oldallap az alaplappal?`,
      hints: [R`Az oldallap magassága: $\sqrt{5^2-3^2}$.`, R`A két sík szögét a metszésvonalra (alapélre) merőleges szakaszok adják: az oldallap magassága és a középpontból az alapél felezőpontjáig húzott 3 cm-es szakasz.`],
      sol: R`Az oldallap magassága $\sqrt{25-9}=4$ cm. A gúla talppontjából az alapél felezőpontjáig 3 cm. A hajlásszögre $\cos\alpha=\frac34$, így $\alpha\approx41{,}41^\circ$. (Ellenőrzés: a gúla magassága $\sqrt{16-9}=\sqrt7$, és $\mathrm{tg}\,\alpha=\frac{\sqrt7}3$ ugyanezt adja.)`,
      diag: [[R`Az oldalél és az alaplap szögét számoltam.`, "fogalmak"], [R`Nem a metszésvonalra merőleges szakaszokat vettem.`, "modszer"]] },
    { lvl: 3, t: 8, pts: 5, q: R`Mekkora szöget zár be egymással egy kocka két testátlója?`,
      hints: [R`Az $AG$ és $CE$ testátlók az $ACGE$ téglalap átlói; a téglalap oldalai $a$ és $a\sqrt2$.`, R`A két átló felezi egymást: a metszéspontjuk és két szomszédos csúcs háromszögének oldalai $\frac{a\sqrt3}2$, $\frac{a\sqrt3}2$, $a$.`],
      sol: R`A koszinusztétel az $\frac{a\sqrt3}2$, $\frac{a\sqrt3}2$, $a$ oldalú háromszögben: $a^2=2\cdot\frac{3a^2}4-2\cdot\frac{3a^2}4\cos\varphi$, azaz $1=\frac32(1-\cos\varphi)$, $\cos\varphi=\frac13$, $\varphi\approx70{,}53^\circ$. (A másik háromszögben $109{,}47^\circ$ jön ki, de a hajlásszög a nem tompa szög.)`,
      diag: [[R`Nem találtam síkmetszetet.`, "modszer"], [R`Tompaszöget adtam meg hajlásszögként.`, "hibak"]] }
  ]
},

"ponthalmazok": {
  learn: {
    aims: [R`a nevezetes ponthalmazokat (kör, gömb, felezőmerőleges, szögfelező, párhuzamos egyenespár, parabola) definíció alapján felismerni;`, R`több feltétel együttes teljesülését metszetként kezelni, és megvizsgálni a megoldások számát;`, R`koordináta-rendszerben egyenlettel, egyenlőtlenséggel megadott ponthalmazt ábrázolni.`],
    exam: R`Szerkesztési és koordinátageometriai feladatok alapja; a parabola definíciója és a „távolságok egyenlősége” egyenlet felírása emelt szinten gyakori.`
  },
  plain: R`<p>Egy ponthalmazt egy <strong>tulajdonság</strong> ad meg: azok a pontok, amelyekre igaz valami. Például „a $P$ ponttól 3 cm-re lévő pontok” egy kört alkotnak.</p><p>Ha több feltétel van, mindegyikhez megrajzoljuk a ponthalmazt, és a <strong>közös részüket</strong> (metszetüket) keressük. Ez lehet üres, egy pont, több pont vagy egy vonal is – ezt mindig meg kell vizsgálni.</p><p>Koordinátákkal a feltételt egyenletként írjuk fel: a távolság képletéből kiindulva.</p>`,
  notation: [[R`$\{P\mid\ldots\}$`, R`azon $P$ pontok halmaza, amelyekre …`], [R`$d(P;Q)$`, R`két pont távolsága: $\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}$`], [R`$d(P;e)$`, R`pont és egyenes távolsága`], [R`$\le$ / $<$`, R`a határ hozzátartozik / nem tartozik hozzá (folytonos / szaggatott vonal)`]],
  choose: [
    [R`adott ponttól adott távolságra`, R`kör (térben gömb)`, R`–`],
    [R`két ponttól egyenlő távolságra`, R`felezőmerőleges (térben felezőmerőleges sík)`, R`–`],
    [R`két metsző egyenestől egyenlő távolságra`, R`a két szögfelező egyenes`, R`–`],
    [R`egyenestől adott távolságra`, R`két párhuzamos egyenes`, R`–`],
    [R`ponttól és egyenestől egyenlő távolságra`, R`parabola`, R`a pont nincs az egyenesen`],
    [R`több feltétel`, R`metszet, a megoldások számának vizsgálata`, R`–`]
  ],
  steps: [
    [R`Bontsd feltételekre`, R`<p>Minden „és”-sel elválasztott feltétel külön ponthalmaz.</p>`],
    [R`Nevezd meg mindegyik ponthalmazt`, R`<p>Kör? Egyenes? Félsík? Parabola?</p>`],
    [R`Rajzold meg, vagy írd fel az egyenletét`, R`<p>Koordinátákkal: a távolságok egyenlőségét négyzetre emelve írd fel.</p>`],
    [R`Keresd a metszetet`, R`<p>Egyenletrendszer vagy rajz; ügyelj a határ hozzátartozására.</p>`],
    [R`Vizsgáld a megoldások számát`, R`<p>0, 1, 2 vagy végtelen sok – mitől függ?</p>`]
  ],
  exMeta: [
    { goal: R`A két feltételnek megfelelő pontok.`, data: R`Felezőmerőleges és egy 5 cm sugarú, $A$ középpontú kör; $AB=6$.`, why: R`A két feltétel két nevezetes ponthalmaz; a keresett pontok a metszetük.`, check: R`$3^2+4^2=5^2$ ✓ – a pontok valóban 5 cm-re vannak $A$-tól.` },
    { goal: R`A ponthalmaz ábrázolása.`, data: R`$x^2+y^2\le4$: körlap ($r=2$); $y\ge x$: az egyenes feletti félsík.`, why: R`Két egyenlőtlenség: két ponthalmaz metszete.`, check: R`A $(0;1)$ pont: $1\le4$ és $1\ge0$ ✓ benne van; területe $\frac{4\pi}2=2\pi$.` },
    { goal: R`A parabola egyenlete.`, data: R`$d(P;F)=\sqrt{x^2+(y-1)^2}$; $d(P;e)=|y+1|$.`, why: R`A definíciót egyenletként írjuk fel, majd négyzetre emeléssel egyszerűsítünk.`, check: R`A $(2;1)$ pont: $F$-től $2$, az egyenestől $2$ ✓, és $\frac14\cdot4=1$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Felezőmerőleges egyenlete",
      q: R`Írd fel azoknak a pontoknak az egyenletét, amelyek az $A(1;2)$ és a $B(5;4)$ ponttól egyenlő távolságra vannak!`,
      goal: R`Az $AB$ szakasz felezőmerőlegesének egyenlete.`,
      data: R`$d(P;A)=d(P;B)$; a távolság képlete.`,
      why: R`A feltétel a felezőmerőleges definíciója; a távolságok egyenlőségéből közvetlenül adódik az egyenlet.`,
      steps: [R`$(x-1)^2+(y-2)^2=(x-5)^2+(y-4)^2$ (a négyzetgyökök egyenlősége helyett a négyzeteké, mert mindkét oldal nemnegatív).`, R`Kibontva: $x^2-2x+1+y^2-4y+4=x^2-10x+25+y^2-8y+16$.`, R`Az $x^2$ és $y^2$ kiesik: $8x+4y=36$, azaz $2x+y=9$.`],
      check: R`A felezőpont $(3;3)$: $6+3=9$ ✓. Normálvektor $(2;1)\parallel\overrightarrow{AB}=(4;2)$ ✓.`,
      ans: R`$2x+y=9$` }
  ],
  mistakeWhy: [
    [R`Egy szög belsejében a száraktól egyenlő távolságra lévő pontok csak egy félegyenesen vannak; két teljes egyenes metszésekor viszont négy szögtartomány, így két szögfelező egyenes van.`, R`Gondold végig, a feladat szögtartományról vagy egyenesekről szól-e.`],
    [R`A metszet a helyzettől függően 0, 1 vagy 2 pont is lehet.`, R`Mindig írd le, hány megoldás van, és miért.`],
    [R`$\le$ esetén a határ is benne van, $<$ esetén nem.`, R`Rajzon: folytonos vagy szaggatott vonal.`]
  ],
  sumTable: [[R`ponttól adott távolság`, R`kör`, R`–`], [R`két ponttól egyenlő`, R`felezőmerőleges`, R`–`], [R`két egyenestől egyenlő`, R`szögfelezők`, R`–`], [R`ponttól és egyenestől egyenlő`, R`parabola`, R`–`], [R`több feltétel`, R`metszet`, R`megoldásszám!`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Csak egy egyenest adtam meg.`, "hibak"]] },
    { t: 5, pts: 4, diag: [[R`Nem bontottam esetekre az abszolútértéket.`, "modszer"]] },
    { t: 6, pts: 5, diag: [[R`A külső szögfelezőkről megfeledkeztem.`, "hibak"], [R`Nem tudtam, mi a beírt kör középpontja.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Ábrázold a $\{(x;y)\mid1\le x^2+y^2\le9\text{ és }x\ge0\}$ ponthalmazt, és számítsd ki a területét!`,
      hints: [R`$x^2+y^2\le9$: 3 sugarú körlap; $x^2+y^2\ge1$: az 1 sugarú körön kívül.`, R`$x\ge0$: a jobb félsík.`],
      sol: R`Félkörgyűrű az $y$-tengelytől jobbra, a határokkal együtt. Területe $\frac{9\pi-\pi}2=4\pi\approx12{,}57$ területegység.`,
      diag: [[R`Nem tudtam, mit jelent a két egyenlőtlenség együtt.`, "fogalmak"], [R`A teljes körgyűrű területét adtam meg.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 5, q: R`Hol vannak a síkban azok a pontok, amelyek az $A(0;0)$ ponttól kétszer olyan messze vannak, mint a $B(3;0)$ ponttól?`,
      hints: [R`Feltétel: $d(P;A)=2\,d(P;B)$; emeld négyzetre.`, R`Teljes négyzetté alakítás után egy kör egyenletét kapod.`],
      sol: R`$x^2+y^2=4\left[(x-3)^2+y^2\right]$, azaz $x^2+y^2=4x^2-24x+36+4y^2$, így $3x^2+3y^2-24x+36=0$, $x^2+y^2-8x+12=0$, $(x-4)^2+y^2=4$. A ponthalmaz a $(4;0)$ középpontú, 2 sugarú kör. Ellenőrzés: $(2;0)$: $2=2\cdot1$ ✓; $(6;0)$: $6=2\cdot3$ ✓.`,
      diag: [[R`Nem tudtam felírni a feltételt egyenletként.`, "modszer"], [R`Elrontottam a teljes négyzetté alakítást.`, "hibak"]] }
  ]
},

"egybevagosag": {
  learn: {
    aims: [R`a tengelyes és középpontos tükrözést, az eltolást és a forgatást ismerni, tulajdonságaikat (távolság- és szögtartás, irányítás) használni;`, R`a háromszögek egybevágóságának alapeseteit pontosan alkalmazni bizonyításban;`, R`transzformációkat koordinátákkal végrehajtani;`, R`szimmetriákat felismerni (tengelyes, középpontos, forgási).`],
    exam: R`Bizonyítási feladatokban (emelt írásbeli és szóbeli, 15. tétel) az egybevágó háromszögek keresése alapvető eszköz; koordinátás transzformációk a koordinátageometriában is előfordulnak.`
  },
  plain: R`<p>Két alakzat <strong>egybevágó</strong>, ha az egyik mozgatással (tükrözéssel, eltolással, forgatással és ezek egymásutánjával) a másikba vihető – vagyis „ugyanakkora és ugyanolyan alakú”.</p><p>A háromszögeknél nem kell mind a hat adatot (3 oldal, 3 szög) összevetni: néhány jól választott adat egyezése már biztosítja az egybevágóságot. Ezek az <strong>alapesetek</strong>.</p><p>Bizonyításnál a módszer: keress két háromszöget, amelyekben a bizonyítandó szakaszok vagy szögek szerepelnek, és mutasd meg, hogy egybevágók.</p>`,
  notation: [[R`$ABC\triangle\cong A'B'C'\triangle$`, R`a két háromszög egybevágó (a csúcsok sorrendje megfelel)`], [R`$T_e$`, R`tükrözés az $e$ tengelyre`], [R`$T_O$`, R`tükrözés az $O$ pontra`], [R`$\vec v$`, R`eltolás vektora`], [R`$R_{O,\alpha}$`, R`$O$ körüli $\alpha$ szögű forgatás (pozitív: az óramutatóval ellentétes)`]],
  choose: [
    [R`három oldal ismert`, R`oldal–oldal–oldal alapeset`, R`–`],
    [R`két oldal és a közbezárt szög`, R`oldal–szög–oldal`, R`közbezárt szög!`],
    [R`egy oldal és a rajta fekvő két szög`, R`szög–oldal–szög`, R`–`],
    [R`két oldal és a nagyobbikkal szemközti szög`, R`oldal–oldal–szög`, R`csak a nagyobbik oldallal szemköztire`],
    [R`koordinátás tükrözés, forgatás`, R`képletek: $T_x$: $(x;-y)$, $T_O$: $(-x;-y)$, $R_{+90^\circ}$: $(-y;x)$`, R`origó körül`]
  ],
  steps: [
    [R`Azonosítsd a két háromszöget`, R`<p>Amelyekben a bizonyítandó egyenlő szakaszok/szögek megfelelő helyen vannak.</p>`],
    [R`Gyűjtsd össze az egyenlő adatokat`, R`<p>Feltevésből, közös oldalból, csúcsszögből, váltószögből – mindegyiknél indoklással.</p>`],
    [R`Nevezd meg az alapesetet`, R`<p>Ellenőrizd, hogy a szög valóban a közbezárt (vagy a nagyobbik oldallal szemközti).</p>`],
    [R`Vond le a következtetést`, R`<p>Egybevágó háromszögekben a megfelelő oldalak és szögek egyenlők.</p>`]
  ],
  exMeta: [
    { goal: R`A $P$ pont képe három transzformációnál.`, data: R`$T_x$: $(x;y)\mapsto(x;-y)$; $T_O$: $(x;y)\mapsto(-x;-y)$; $R_{+90^\circ}$: $(x;y)\mapsto(-y;x)$.`, why: R`Koordinátákkal a transzformációk egyszerű képletekkel adhatók meg.`, check: R`Mindhárom kép távolsága az origótól $\sqrt{13}$, mint $P$-é ✓ (távolságtartás).` },
    { goal: R`A paralelogramma szemközti oldalainak egyenlősége.`, data: R`$AB\parallel CD$, $AD\parallel BC$, $AC$ közös oldal.`, why: R`Az átló két háromszögre bontja a paralelogrammát, amelyek egy oldalban és a rajta fekvő két szögben (váltószögek) megegyeznek.`, check: R`A következmény a szemközti szögek egyenlőségét is adja ✓.` },
    { goal: R`Két tengelyes tükrözés egymásutánja.`, data: R`A tengelyek $O$-ban metszik egymást, szögük $\alpha$.`, why: R`Minden pont $O$-tól való távolsága megmarad, és a két tükrözés szögelfordulásai összeadódnak.`, check: R`$\alpha=90^\circ$ esetén $180^\circ$-os forgatás, vagyis középpontos tükrözés – ez valóban ismert ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Középpontos tükrözés koordinátákkal",
      q: R`Az $A(1;1)$, $B(4;1)$, $C(2;3)$ háromszöget tükrözd a $K(3;0)$ pontra! Add meg a képháromszög csúcsait, és ellenőrizd, hogy $AB=A'B'$!`,
      goal: R`A képpontok koordinátái és a távolságtartás ellenőrzése.`,
      data: R`$K$ a $PP'$ szakasz felezőpontja, tehát $P'=2K-P$.`,
      why: R`A felezőpont képletéből közvetlenül kifejezhető a képpont.`,
      steps: [R`$A'=(2\cdot3-1;\ 2\cdot0-1)=(5;-1)$.`, R`$B'=(6-4;\ 0-1)=(2;-1)$, $C'=(6-2;\ 0-3)=(4;-3)$.`, R`$AB=|4-1|=3$; $A'B'=|2-5|=3$ ✓.`],
      check: R`$A$ és $A'$ felezőpontja $(3;0)=K$ ✓. $\overrightarrow{AB}=(3;0)$, $\overrightarrow{A'B'}=(-3;0)$: ellentétes vektorok, ahogy középpontos tükrözésnél várható ✓.`,
      ans: R`$A'(5;-1)$, $B'(2;-1)$, $C'(4;-3)$.` }
  ],
  mistakeWhy: [
    [R`Ha a szög nem a közbezárt, két különböző háromszög is lehet ugyanazokkal az adatokkal (a kétértelmű eset).`, R`Csak a közbezárt szöget, vagy a nagyobbik oldallal szemközti szöget fogadd el.`],
    [R`A síkban a középpontos tükrözés minden pontot $O$ körül $180^\circ$-kal forgat el – ez ugyanaz a leképezés.`, R`Használd bátran bármelyik leírást, amelyik kényelmesebb.`],
    [R`$+90^\circ$ (pozitív irány) az óramutató járásával ellentétes; képlete $(x;y)\mapsto(-y;x)$.`, R`Ellenőrizd egy egyszerű ponttal: $(1;0)\mapsto(0;1)$.`]
  ],
  sumTable: [[R`oldal–oldal–oldal`, R`3 oldal`, R`–`], [R`oldal–szög–oldal`, R`közbezárt szög`, R`–`], [R`szög–oldal–szög`, R`egy oldal, két rajta fekvő szög`, R`–`], [R`oldal–oldal–szög`, R`nagyobbik oldallal szemközti szög`, R`–`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Az átlókat nem vettem szimmetriatengelynek.`, "fogalmak"]] },
    { t: 3, pts: 3, diag: [[R`Az $y=x$ tükrözésnél nem cseréltem a koordinátákat.`, "modszer"]] },
    { t: 6, pts: 5, diag: [[R`Nem tudtam két háromszöget találni.`, "modszer"], [R`Nem neveztem meg az alapesetet.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Melyik egybevágósági transzformáció viszi az $A(1;0)$, $B(3;0)$, $C(1;2)$ háromszöget az $A'(0;1)$, $B'(0;3)$, $C'(-2;1)$ háromszögbe?`,
      hints: [R`Próbáld ki a $+90^\circ$-os forgatás képletét: $(x;y)\mapsto(-y;x)$.`, R`Ellenőrizd mindhárom csúcsra.`],
      sol: R`Az origó körüli $+90^\circ$-os forgatás: $(1;0)\mapsto(0;1)$, $(3;0)\mapsto(0;3)$, $(1;2)\mapsto(-2;1)$ ✓. (Az $y=x$-re tükrözés nem jó: $C$ képe $(2;1)$ lenne.)`,
      diag: [[R`Nem ismertem a forgatás képletét.`, "fogalmak"], [R`Csak egy csúcsra ellenőriztem.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Az $ABC$ háromszög $AB$ és $AC$ oldalára kifelé az $ABP$ és $ACQ$ szabályos háromszögeket rajzoljuk. Bizonyítsd, hogy $PC=BQ$!`,
      hints: [R`Vizsgáld az $APC$ és $ABQ$ háromszöget.`, R`$AP=AB$, $AC=AQ$; mekkora a $PAC$ és a $BAQ$ szög?`],
      sol: R`Az $APC$ és az $ABQ$ háromszögben: $AP=AB$ (az $ABP$ szabályos), $AC=AQ$ (az $ACQ$ szabályos), és a közbezárt szögek egyenlők: $PAC\angle=60^\circ+\alpha=BAQ\angle$. Oldal–szög–oldal alapján a két háromszög egybevágó, így megfelelő oldalaik is egyenlők: $PC=BQ$. (Másképpen: az $A$ körüli $60^\circ$-os forgatás $P$-t $B$-be, $C$-t $Q$-ba viszi.)`,
      diag: [[R`Nem találtam a megfelelő háromszögpárt.`, "modszer"], [R`Nem indokoltam a szögek egyenlőségét.`, "hibak"]] }
  ]
},

"hasonlosag": {
  learn: {
    aims: [R`a hasonlóság arányát meghatározni, és a háromszögek hasonlóságának alapeseteit alkalmazni;`, R`a hasonló alakzatok kerületének, területének és térfogatának arányát ($\lambda$, $\lambda^2$, $\lambda^3$) használni;`, R`a párhuzamos szelők tételét és a szögfelező tételt alkalmazni;`, R`hasonlósággal bizonyítani (pl. középvonal, magasság- és befogótétel).`],
    exam: R`Szinte minden geometriai feladatban előkerül (árnyék, térkép, csonkagúla, csonkakúp, poharak). A szóbelin a 15. tétel.`
  },
  plain: R`<p>Két alakzat <strong>hasonló</strong>, ha az egyik a másik nagyítása vagy kicsinyítése (esetleg mozgatással kombinálva). A szögek megmaradnak, a távolságok ugyanannyiszorosukra változnak: ez a $\lambda$ arány.</p><p>A legfontosabb következmény: ha a hosszak $\lambda$-szorosukra változnak, a területek $\lambda^2$-szeresükre, a térfogatok $\lambda^3$-szorosukra. Egy kétszer akkora kocka felülete négyszeres, térfogata nyolcszoros.</p><p>Háromszögeknél elég két szög egyezése a hasonlósághoz – ezért párhuzamos egyenesek és közös szögek esetén gyakran találunk hasonló háromszögeket.</p>`,
  notation: [[R`$\lambda$`, R`a hasonlóság aránya (képhossz : eredeti hossz)`], [R`$ABC\triangle\sim A'B'C'\triangle$`, R`a két háromszög hasonló`], [R`$\frac{T'}T=\lambda^2$`, R`területarány`], [R`$\frac{V'}V=\lambda^3$`, R`térfogatarány`]],
  choose: [
    [R`két szög egyezik (pl. párhuzamos egyenesek)`, R`szög–szög hasonlóság`, R`–`],
    [R`oldalak aránya egyezik`, R`oldalarányok összevetése`, R`megfelelő oldalak!`],
    [R`terület vagy térfogat aránya`, R`$\lambda^2$, $\lambda^3$`, R`hasonló alakzatok`],
    [R`szögfelező osztja a szemközti oldalt`, R`szögfelező tétel: az arány a két szomszédos oldal aránya`, R`belső szögfelező`],
    [R`szög szárait párhuzamosok metszik`, R`párhuzamos szelők tétele`, R`a csúcstól mért szakaszok`]
  ],
  steps: [
    [R`Keresd meg a hasonló alakzatokat`, R`<p>Háromszögeknél két egyenlő szög elég (közös szög, csúcsszög, váltószög, egyállású szög).</p>`],
    [R`Párosítsd a megfelelő oldalakat`, R`<p>Az egyenlő szögekkel szemközti oldalak felelnek meg egymásnak.</p>`],
    [R`Határozd meg $\lambda$-t`, R`<p>Két megfelelő ismert hossz hányadosa.</p>`],
    [R`Számolj a megfelelő hatvánnyal`, R`<p>Hossz: $\lambda$; terület: $\lambda^2$; térfogat: $\lambda^3$.</p>`]
  ],
  exMeta: [
    { goal: R`A fa magassága.`, data: R`Ember: 1,8 m magas, 2,4 m árnyék; fa: 16 m árnyék.`, why: R`A napsugarak párhuzamosak, így a két derékszögű háromszög szögei egyenlők: hasonlók.`, check: R`$\frac{1{,}8}{2{,}4}=0{,}75=\frac{12}{16}$ ✓.` },
    { goal: R`A folyadék térfogata 6 cm magasságnál.`, data: R`Teli pohár: 12 cm, 360 ml; a folyadék kisebb, hasonló kúpot alkot.`, why: R`A folyadék kúpja hasonló a pohár kúpjához, $\lambda=\frac6{12}$; térfogatnál $\lambda^3$ kell.`, check: R`$360\cdot\frac18=45$ ml ✓ – feleakkora magasság csak a térfogat nyolcada.` },
    { goal: R`A $c$ oldal két része.`, data: R`Szögfelező tétel: a részek aránya $b:a=9:6$; összegük $c=10$.`, why: R`A belső szögfelező a szemközti oldalt a szomszédos oldalak arányában osztja.`, check: R`$6:4=9:6=1{,}5$ ✓, és $6+4=10$ ✓.` },
    { goal: R`A szárak meghosszabbítása.`, data: R`Alapok: 10 és 4; a meghosszabbított szárak és az alapok két hasonló háromszöget adnak.`, why: R`A párhuzamos alapok miatt a kis és nagy háromszög hasonló, $\lambda=\frac4{10}$.`, check: R`$\frac4{4+6}=0{,}4$ ✓; $\frac{10/3}{10/3+5}=\frac{10}{25}=0{,}4$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Levágott háromszög területe",
      q: R`Egy háromszög területe $54\ \text{cm}^2$. Az egyik oldalával párhuzamos egyenes a másik két oldalt a szemközti csúcstól számítva $1:2$ arányban osztja. Mekkora a levágott kis háromszög és a megmaradó trapéz területe?`,
      goal: R`A két rész területe.`,
      data: R`$1:2$ arány: a kis háromszög oldala a teljes oldal $\frac13$-a, tehát $\lambda=\frac13$.`,
      why: R`A párhuzamos egyenes a csúcsnál lévő szöget közösen hagyja, így a levágott háromszög hasonló az eredetihez; területnél $\lambda^2$.`,
      steps: [R`$\lambda=\frac1{1+2}=\frac13$ (vigyázat: nem $\frac12$, mert az arány a két darabra vonatkozik).`, R`A kis háromszög területe: $54\cdot\left(\frac13\right)^2=54\cdot\frac19=6\ \text{cm}^2$.`, R`A trapéz területe: $54-6=48\ \text{cm}^2$.`],
      check: R`$6:54=1:9=\lambda^2$ ✓.`,
      ans: R`$6\ \text{cm}^2$ és $48\ \text{cm}^2$.` }
  ],
  mistakeWhy: [
    [R`A terület két irányban is nyúlik, ezért $\lambda\cdot\lambda=\lambda^2$-szeresére változik.`, R`Mindig kérdezd meg: hossz, terület vagy térfogat?`],
    [R`A tétel a csúcstól mért teljes szakaszokra mondja ki az arányt; a szár középső darabjai más arányt adnak.`, R`Írd fel a csúcstól mért hosszakkal.`],
    [R`A szögfelező tétel szerint a részek aránya a <em>szomszédos</em> oldalak aránya.`, R`A nagyobb oldal melletti rész a nagyobb – ellenőrizd ezzel.`]
  ],
  sumTable: [[R`hossz`, R`$\lambda$`, R`–`], [R`terület`, R`$\lambda^2$`, R`–`], [R`térfogat`, R`$\lambda^3$`, R`–`], [R`szögfelező`, R`$\frac{x}{y}=\frac{b}{a}$`, R`szomszédos oldalak`], [R`háromszögek`, R`két szög egyezése`, R`–`]],
  pMeta: [
    { t: 3, pts: 3, diag: [[R`A területnél nem a méretarány négyzetével szoroztam.`, "hibak"], [R`Elrontottam a mértékegység-átváltást.`, "peldak"]] },
    { t: 5, pts: 4, diag: [[R`$\lambda=\frac12$-del számoltam.`, "hibak"], [R`Nem tudtam, melyik arányt kérdezik.`, "fogalmak"]] },
    { t: 6, pts: 5, diag: [[R`Nem ismertem fel a középpontos hasonlóságot.`, "modszer"], [R`Nem indokoltam a párhuzamosságot.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Két hasonló test felszínének aránya $4:9$. A kisebbik térfogata $160\ \text{cm}^3$. Mekkora a nagyobbik térfogata?`,
      hints: [R`$\lambda^2=\frac94$, tehát $\lambda=\frac32$.`, R`Térfogatnál $\lambda^3$.`],
      sol: R`$\lambda^2=\frac94\Rightarrow\lambda=\frac32$. $V=160\cdot\left(\frac32\right)^3=160\cdot\frac{27}8=540\ \text{cm}^3$.`,
      diag: [[R`A felszínarányt használtam a térfogathoz.`, "hibak"], [R`Nem vontam gyököt az arányból.`, "modszer"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Az $ABCD$ trapézban $AB\parallel CD$, $AB=12$ cm, $CD=4$ cm. Az átlók metszéspontja $M$. Milyen arányban osztja $M$ az átlókat? Hány százaléka az $ABM$ háromszög területe a trapéz területének?`,
      hints: [R`$ABM\triangle\sim CDM\triangle$ (váltószögek, csúcsszögek), $\lambda=3$.`, R`Az $ABM$ és a $BCM$ háromszögnek közös a $B$-ből húzott magassága, alapjaik aránya $AM:MC$.`],
      sol: R`$ABM\triangle\sim CDM\triangle$, arány $\frac{12}4=3$, így $AM:MC=BM:MD=3:1$. Legyen $T_{CDM}=t$. Ekkor $T_{ABM}=9t$. A $BCM$ és $ABM$ háromszög $B$-ből húzott magassága közös, alapjaik $MC:AM=1:3$, így $T_{BCM}=3t$; hasonlóan $T_{ADM}=3t$. A trapéz területe $16t$, az $ABM$ aránya $\frac9{16}=56{,}25\%$.`,
      diag: [[R`Nem ismertem fel a hasonló háromszögeket.`, "modszer"], [R`A területarányt $\lambda$-val számoltam.`, "hibak"], [R`Nem tudtam a két oldalsó háromszög területét.`, "peldak"]] }
  ]
}

});
})();

