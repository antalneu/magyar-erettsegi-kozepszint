
/* Bővített tananyag – 4. témakör (2. rész): háromszögek, négyszögek és sokszögek, a kör */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"haromszogek": {
  learn: {
    aims: [R`a háromszög-egyenlőtlenséget és az oldalak–szögek kapcsolatát alkalmazni;`, R`a nevezetes vonalakat és pontokat (magasságpont, súlypont, beírt és körülírt kör középpontja) ismerni;`, R`a Pitagorasz-tételt, a magasságtételt és a befogótételt használni, megfordításukkal együtt;`, R`ezeket a tételeket bizonyítani.`],
    exam: R`Minden geometriai feladat építőköve. A szóbelin a 13. tétel (háromszögek nevezetes vonalai), a Pitagorasz-tétel (12. tétel) bizonyítása gyakran kerül elő.`
  },
  plain: R`<p>Nem bármely három szakaszból lehet háromszöget építeni: a két rövidebb együtt hosszabb kell legyen a leghosszabbnál – különben „nem érnek össze”.</p><p>A háromszög nevezetes vonalai egy-egy pontban metszik egymást: a <strong>súlyvonalak</strong> a súlypontban (ez harmadolja őket), a <strong>szögfelezők</strong> a beírt kör középpontjában, az <strong>oldalfelező merőlegesek</strong> a körülírt kör középpontjában, a <strong>magasságvonalak</strong> a magasságpontban.</p><p>Derékszögű háromszögben a Pitagorasz-tétel mellett a magasságtétel és a befogótétel is segít – ezek a magasság által létrehozott hasonló háromszögekből adódnak.</p>`,
  notation: [[R`$a,b,c$`, R`oldalak; $c$ derékszögűnél az átfogó`], [R`$m$, $m_c$`, R`magasság (a $c$ oldalhoz)`], [R`$p,q$`, R`a befogók vetületei az átfogón ($p+q=c$)`], [R`$S$`, R`súlypont`], [R`$r$, $R$`, R`beírt, körülírt kör sugara`], [R`$m^2=pq$, $a^2=cp$`, R`magasságtétel, befogótétel`]],
  choose: [
    [R`„létezik-e háromszög?”`, R`a két kisebb oldal összege nagyobb-e a legnagyobbnál`, R`–`],
    [R`„hegyes-, derék- vagy tompaszögű?”`, R`$a^2+b^2$ és $c^2$ összevetése ($c$ a legnagyobb)`, R`Pitagorasz megfordítása`],
    [R`derékszögű, két oldal ismert`, R`Pitagorasz-tétel`, R`csak derékszögűnél`],
    [R`derékszögű, az átfogó részei / magassága`, R`magasság- és befogótétel`, R`saját vetület!`],
    [R`súlyvonal részei`, R`a súlypont $2:1$ arányban osztja (a csúcs felől)`, R`–`],
    [R`beírt kör sugara derékszögűnél`, R`$r=\frac{a+b-c}2$ vagy $r=\frac Ts$`, R`–`]
  ],
  steps: [
    [R`Rajzolj, és jelöld az adatokat`, R`<p>Derékszögnél jelöld az átfogót és a vetületeket.</p>`],
    [R`Válaszd ki a megfelelő tételt`, R`<p>Ismert két befogó: Pitagorasz. Ismert vetület: befogó- vagy magasságtétel.</p>`],
    [R`Számolj pontos értékkel`, R`<p>Gyökös alakot tarts meg a végéig.</p>`],
    [R`Ellenőrizz egy másik összefüggéssel`, R`<p>Például a terület kétféle felírása: $\frac{ab}2=\frac{cm}2$.</p>`]
  ],
  exMeta: [
    { goal: R`A háromszögek létezése és a legnagyobb szög jellege.`, data: R`3, 5, 9; illetve 5, 7, 11.`, why: R`A háromszög-egyenlőtlenség dönt a létezésről, a Pitagorasz-tétel megfordítása a szög jellegéről.`, check: R`$3+5=8<9$ – nem létezik ✓; $25+49=74<121$ – tompaszögű ✓.` },
    { goal: R`Az átfogó, a magasság, a vetületek és a két körsugár.`, data: R`$a=6$, $b=8$; Pitagorasz, befogótétel, magasságtétel, Thalész-tétel.`, why: R`Derékszögű háromszögben ezek a tételek minden adatot megadnak a két befogóból.`, check: R`$p+q=3{,}6+6{,}4=10$ ✓; $\frac{6\cdot8}2=24=\frac{10\cdot4{,}8}2$ ✓; $r\cdot s=2\cdot12=24$ ✓.` },
    { goal: R`A súlypont távolsága a csúcstól és az oldalfelező ponttól.`, data: R`Súlyvonal: 12 cm; arány $2:1$.`, why: R`A súlypont harmadolja a súlyvonalat.`, check: R`$8+4=12$ ✓, $8:4=2:1$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Szabályos háromszög adatai",
      q: R`Egy szabályos háromszög oldala 6 cm. Mekkora a magassága, a területe, a beírt és a körülírt kör sugara?`,
      goal: R`$m$, $T$, $r$, $R$.`,
      data: R`Szabályos háromszögben a magasság egyben súlyvonal és szögfelező is; a beírt és körülírt kör középpontja a súlypont.`,
      why: R`A magasság egy derékszögű háromszöget vág le (átfogó 6, befogó 3); a súlypont harmadoló tulajdonsága adja a sugarakat.`,
      steps: [R`$m=\sqrt{6^2-3^2}=\sqrt{27}=3\sqrt3\approx5{,}20$ cm.`, R`$T=\frac{6\cdot3\sqrt3}2=9\sqrt3\approx15{,}59\ \text{cm}^2$.`, R`A súlypont a magasságot $2:1$ arányban osztja: $R=\frac23m=2\sqrt3\approx3{,}46$ cm, $r=\frac13m=\sqrt3\approx1{,}73$ cm.`],
      check: R`$T=r\cdot s=\sqrt3\cdot9=9\sqrt3$ ✓.`,
      ans: R`$m=3\sqrt3$ cm, $T=9\sqrt3\ \text{cm}^2$, $r=\sqrt3$ cm, $R=2\sqrt3$ cm.` }
  ],
  mistakeWhy: [
    [R`Ha a legnagyobb oldal kisebb a másik kettő összegénél, a többi egyenlőtlenség automatikusan teljesül.`, R`Csak a két kisebb oldal összegét vesd össze a legnagyobbal.`],
    [R`A súlypont a csúcshoz van távolabb: a súlyvonal $\frac23$-a a csúcs felőli rész.`, R`Jegyezd meg: „csúcstól kétszer annyi”.`],
    [R`A Pitagorasz-tétel csak derékszögű háromszögre igaz; általános esetben a koszinusztétel kell.`, R`Először győződj meg a derékszögről.`],
    [R`A befogótételben minden befogó a <em>saját</em> (hozzá csatlakozó) vetületével szerepel: $a^2=cp$.`, R`Rajzon jelöld, melyik vetület melyik befogóhoz tartozik.`]
  ],
  sumTable: [[R`létezés`, R`két kisebb összege > legnagyobb`, R`–`], [R`szög jellege`, R`$a^2+b^2$ és $c^2$ összevetése`, R`–`], [R`derékszögű`, R`Pitagorasz, $m^2=pq$, $a^2=cp$`, R`–`], [R`súlypont`, R`$2:1$`, R`csúcs felől`]],
  pMeta: [
    { t: 3, pts: 2, diag: [[R`Nem az alap felével számoltam.`, "hibak"]] },
    { t: 5, pts: 4, diag: [[R`Nem ismertem a magasság- és befogótételt.`, "fogalmak"], [R`Rossz vetületet párosítottam.`, "hibak"]] },
    { t: 10, pts: 7, diag: [[R`Nem tudtam elkezdeni a bizonyítást.`, "modszer"], [R`Nem indokoltam a hasonlóságot.`, "peldak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Egy derékszögű háromszög átfogója 25 cm, az egyik befogó vetülete az átfogón 9 cm. Számítsd ki a befogókat, az átfogóhoz tartozó magasságot és a területet!`,
      hints: [R`A másik vetület $25-9=16$ cm.`, R`$a^2=25\cdot9$, $b^2=25\cdot16$, $m^2=9\cdot16$.`],
      sol: R`$a=\sqrt{225}=15$ cm, $b=\sqrt{400}=20$ cm, $m=\sqrt{144}=12$ cm, $T=\frac{15\cdot20}2=150\ \text{cm}^2$. Ellenőrzés: $\frac{25\cdot12}2=150$ ✓; $15^2+20^2=625=25^2$ ✓.`,
      diag: [[R`Nem tudtam a befogótételt.`, "fogalmak"], [R`A befogót a másik vetülettel párosítottam.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Bizonyítsd, hogy egy derékszögű háromszögben a körülírt kör sugara $R=\frac c2$, a beírt kör sugara pedig $r=\frac{a+b-c}2$!`,
      hints: [R`$R$: Thalész-tétel.`, R`$r$: egy külső pontból húzott két érintőszakasz egyenlő; a derékszögű csúcsnál az érintőszakaszok hossza éppen $r$.`],
      sol: R`A derékszögű csúcs a Thalész-tétel megfordítása szerint az átfogó fölé írt körön van, így a körülírt kör középpontja az átfogó felezőpontja, $R=\frac c2$. A beírt kör a derékszögű csúcsnál a befogókat a csúcstól $r$ távolságra érinti (a középpont, a két érintési pont és a csúcs négyzetet alkot). Így az $A$ csúcsból húzott érintőszakaszok hossza $b-r$, a $B$-ből húzottaké $a-r$. Az átfogót ezek együtt adják: $c=(a-r)+(b-r)$, ahonnan $r=\frac{a+b-c}2$.`,
      diag: [[R`Nem ismertem az érintőszakaszok tulajdonságát.`, "fogalmak"], [R`Nem ismertem fel a négyzetet a derékszögű csúcsnál.`, "peldak"]] }
  ]
},

"negyszog-sokszog": {
  learn: {
    aims: [R`a négyszögfajtákat (trapéz, paralelogramma, rombusz, deltoid, téglalap, négyzet) és tulajdonságaikat ismerni;`, R`a sokszögek belső szögösszegét, átlóinak számát és a szabályos sokszögek szögeit kiszámolni;`, R`a húrnégyszög és az érintőnégyszög tételét (és megfordítását) alkalmazni.`],
    exam: R`Sokszögekkel kapcsolatos számolások (átlók száma, szögösszeg) gyakran az I. részben, a húr- és érintőnégyszögek bizonyítási, számítási feladatokban fordulnak elő. Szóbeli: 16. és 17. tétel.`
  },
  plain: R`<p>Egy $n$ oldalú konvex sokszög egy csúcsából húzott átlók $n-2$ háromszögre bontják, ezért a belső szögeinek összege $(n-2)\cdot180^\circ$. Egy csúcsból $n-3$ átló indul; $n$ csúcsból $n(n-3)$, de így minden átlót kétszer számoltunk – ezért osztunk 2-vel.</p><p>Egy négyszög <strong>húrnégyszög</strong>, ha köré kör írható; ez pontosan akkor igaz, ha a szemközti szögek összege $180^\circ$. <strong>Érintőnégyszög</strong>, ha kör írható bele; ez konvex négyszögnél pontosan akkor igaz, ha a szemközti oldalak összege egyenlő.</p>`,
  notation: [[R`$(n-2)\cdot180^\circ$`, R`belső szögek összege`], [R`$\frac{n(n-3)}2$`, R`átlók száma`], [R`$\frac{360^\circ}n$`, R`szabályos sokszög külső szöge`], [R`$\alpha+\gamma=\beta+\delta=180^\circ$`, R`húrnégyszög feltétele`], [R`$a+c=b+d$`, R`érintőnégyszög feltétele`]],
  choose: [
    [R`szabályos sokszög, adott belső szög`, R`külső szög: $180^\circ-\text{belső}$, $n=\frac{360^\circ}{\text{külső}}$`, R`–`],
    [R`átlók száma ismert`, R`$\frac{n(n-3)}2=d$ másodfokú egyenlet`, R`$n$ pozitív egész`],
    [R`trapéz magassága`, R`a szárból és az alapok különbségéből derékszögű háromszög`, R`–`],
    [R`köré írható-e kör?`, R`szemközti szögek összege`, R`–`],
    [R`beírható-e kör?`, R`szemközti oldalak összege`, R`konvex négyszög`]
  ],
  steps: [
    [R`Azonosítsd a sokszög fajtáját`, R`<p>Milyen tulajdonságok adottak (párhuzamos oldalak, egyenlő oldalak, szimmetria)?</p>`],
    [R`Írd fel a megfelelő képletet`, R`<p>Szögösszeg, átlószám, húr- vagy érintőnégyszög feltétele.</p>`],
    [R`Bonts háromszögekre`, R`<p>Trapéznál a magasságok, rombusznál az átlók derékszögű háromszögeket adnak.</p>`],
    [R`Ellenőrizd az értelmességet`, R`<p>$n$ egész és legalább 3; a szögek pozitívak.</p>`]
  ],
  exMeta: [
    { goal: R`Az oldalszám és az átlók száma.`, data: R`Belső szög $140^\circ$, külső szög $40^\circ$.`, why: R`A külső szögek összege mindig $360^\circ$, így egy külső szögből közvetlenül adódik $n$.`, check: R`$\frac{7\cdot180^\circ}9=140^\circ$ ✓; $\frac{9\cdot6}2=27$ ✓.` },
    { goal: R`A húrtrapéz magassága és területe.`, data: R`Alapok 14 és 6, szár 5; a szár vetülete $\frac{14-6}2=4$.`, why: R`A magasság a szárral és a vetülettel derékszögű háromszöget alkot.`, check: R`$3^2+4^2=5^2$ ✓; $\frac{14+6}2\cdot3=30$ ✓.` },
    { goal: R`Húrnégyszög-e, illetve érintőnégyszög-e.`, data: R`Szögek sorban 70°, 95°, 110°, 85°; oldalak sorban 5, 7, 9, 7.`, why: R`A húr- és érintőnégyszögek tételének megfordítása dönt.`, check: R`$70^\circ+110^\circ=180^\circ=95^\circ+85^\circ$ ✓; $5+9=14=7+7$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Rombusz átlói",
      q: R`Egy rombusz oldala 10 cm, egyik szöge $60^\circ$. Mekkorák az átlói és a területe?`,
      goal: R`A két átló hossza és a terület.`,
      data: R`A rombusz átlói merőlegesen felezik egymást, és felezik a szögeket.`,
      why: R`A $60^\circ$-os szög miatt a rövidebb átló két szabályos háromszögre bontja a rombuszt; a hosszabb átló a szabályos háromszög magasságának kétszerese.`,
      steps: [R`A rövidebb átló a $60^\circ$-os szög szárait köti össze: a háromszög két oldala 10, a közbezárt szög $60^\circ$, így szabályos – az átló 10 cm.`, R`A hosszabb átló a két szabályos háromszög magasságának összege: $2\cdot\frac{10\sqrt3}2=10\sqrt3\approx17{,}32$ cm.`, R`$T=\frac{e\cdot f}2=\frac{10\cdot10\sqrt3}2=50\sqrt3\approx86{,}60\ \text{cm}^2$.`],
      check: R`$T=a^2\sin60^\circ=100\cdot\frac{\sqrt3}2=50\sqrt3$ ✓; $5^2+(5\sqrt3)^2=100=10^2$ ✓.`,
      ans: R`$10$ cm és $10\sqrt3$ cm; $50\sqrt3\approx86{,}6\ \text{cm}^2$.` }
  ],
  mistakeWhy: [
    [R`$n(n-3)$-ban minden átlót mindkét végpontjánál számoltunk.`, R`Ellenőrizd négyszögön: $\frac{4\cdot1}2=2$ átló ✓.`],
    [R`Egy téglalapnál a szomszédos szögek összege is $180^\circ$, de egy általános húrnégyszögnél csak a szemköztieké.`, R`Szemközti szögeket vess össze: $\alpha+\gamma$ és $\beta+\delta$.`],
    [R`Az érintőnégyszög tétele a szemközti oldalakra vonatkozik (az érintőszakaszok miatt).`, R`Írd fel: $a+c=b+d$, ahol $a,b,c,d$ sorban következnek.`]
  ],
  sumTable: [[R`szögösszeg`, R`$(n-2)\cdot180^\circ$`, R`–`], [R`átlók`, R`$\frac{n(n-3)}2$`, R`–`], [R`külső szög (szabályos)`, R`$\frac{360^\circ}n$`, R`–`], [R`húrnégyszög`, R`szemközti szögek összege $180^\circ$`, R`–`], [R`érintőnégyszög`, R`szemközti oldalak összege egyenlő`, R`konvex`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Elfelejtettem 2-vel osztani.`, "hibak"]] },
    { t: 4, pts: 3, diag: [[R`Nem tudtam felírni az egyenletet.`, "modszer"], [R`A negatív gyököt is elfogadtam.`, "hibak"]] },
    { t: 6, pts: 4, diag: [[R`Nem vizsgáltam, hogy a két szög szemközti vagy szomszédos.`, "modszer"], [R`Nem ismertem a húrnégyszög tételét.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 3, pts: 3, q: R`Egy szabályos sokszög belső szögeinek összege $1980^\circ$. Hány oldalú, és mekkora egy külső szöge?`,
      hints: [R`$(n-2)\cdot180^\circ=1980^\circ$.`, R`Külső szög: $\frac{360^\circ}n$.`],
      sol: R`$n-2=11$, $n=13$. Egy külső szög $\frac{360^\circ}{13}\approx27{,}69^\circ$ (belső szög $\approx152{,}31^\circ$).`,
      diag: [[R`Rossz képletet használtam a szögösszegre.`, "fogalmak"], [R`Összekevertem a belső és külső szöget.`, "hibak"]] },
    { lvl: 3, t: 7, pts: 5, q: R`Egy húrtrapéz egyben érintőnégyszög is; alapjai 8 és 2 cm. Mekkora a szára, a magassága és a beírt kör sugara?`,
      hints: [R`Érintőnégyszög: a két szár összege $8+2=10$, a szárak egyenlők.`, R`A beírt kör átmérője a magasság.`],
      sol: R`Szár: $\frac{10}2=5$ cm. A szár vetülete $\frac{8-2}2=3$, így a magasság $\sqrt{25-9}=4$ cm. A beírt kör mindkét alapot érinti, ezért átmérője a magasság: $r=2$ cm. Ellenőrzés: $T=\frac{8+2}2\cdot4=20$, és $T=r\cdot s=2\cdot10=20$ ✓.`,
      diag: [[R`Nem tudtam használni az érintőnégyszög feltételét.`, "fogalmak"], [R`Nem jöttem rá, hogy az átmérő a magasság.`, "peldak"]] }
  ]
},

"kor-geometria": {
  learn: {
    aims: [R`a kör részeit (húr, ív, körcikk, körszelet, érintő) és tulajdonságaikat ismerni;`, R`a kerületi és középponti szögek tételét, a Thalész-tételt és a látókörívet alkalmazni;`, R`ívhosszt és körcikkterületet fokban és radiánban számolni;`, R`érintőszakasz hosszát, két kör közös érintőit kiszámolni.`],
    exam: R`A kerületi szögek tétele és a Thalész-tétel bizonyítási és számítási feladatok gyakori kulcsa. A radián a trigonometrikus függvényekhez és az analízishez is szükséges. Szóbeli: 17. tétel.`
  },
  plain: R`<p>A kör érintője merőleges az érintési pontba húzott sugárra – ebből sok derékszögű háromszög adódik.</p><p>Egy húr a kör középpontjából kétszer akkora szögben látszik, mint a kör bármely olyan pontjából, amely a húr által meghatározott nagyobbik íven van (a középponttal a húr azonos oldalán): ez a <strong>kerületi és középponti szögek tétele</strong>. Ha a húr átmérő, a középponti szög $180^\circ$, a kerületi szög $90^\circ$ – ez a Thalész-tétel.</p><p>A <strong>radián</strong> a szöget az ívhossz és a sugár hányadosával méri: $1$ rad az a szög, amelyhez sugárnyi ív tartozik. A teljes szög $2\pi$ rad.</p>`,
  notation: [[R`$i=r\alpha$`, R`ívhossz ($\alpha$ radiánban)`], [R`$T=\frac{r^2\alpha}2=\frac{ir}2$`, R`körcikk területe (radiánban)`], [R`$i=2r\pi\frac{\alpha^\circ}{360^\circ}$`, R`ívhossz fokban`], [R`$\pi\ \text{rad}=180^\circ$`, R`átváltás`], [R`$e=\sqrt{d^2-r^2}$`, R`érintőszakasz hossza ($d$: pont–középpont távolság)`]],
  choose: [
    [R`érintő, érintőszakasz`, R`érintő $\perp$ sugár, Pitagorasz`, R`–`],
    [R`húr és középponti szög`, R`egyenlő szárú háromszög, a magasság felezi`, R`–`],
    [R`húr látószöge a kerületről`, R`kerületi szög $=\frac12$ középponti`, R`melyik íven?`],
    [R`derékszög és kör`, R`Thalész-tétel (és megfordítása)`, R`–`],
    [R`ívhossz, körcikk`, R`arány a teljes körrel, vagy radiános képlet`, R`a mértékegység egyezzen`],
    [R`adott szögben látszó pontok`, R`látókörív`, R`két szimmetrikus ív`]
  ],
  steps: [
    [R`Rajzold be a középpontot és a sugarakat`, R`<p>A sugarak egyenlő szárú háromszögeket és derékszögeket hoznak létre.</p>`],
    [R`Keresd a megfelelő tételt`, R`<p>Érintő? Kerületi szög? Thalész? Ívhossz?</p>`],
    [R`Döntsd el a szög mértékegységét`, R`<p>Radián vagy fok – a képletet ehhez igazítsd.</p>`],
    [R`Vizsgáld meg az eseteket`, R`<p>Kerületi szögnél: melyik íven van a pont? Lehet két megoldás.</p>`]
  ],
  exMeta: [
    { goal: R`Az érintőszakasz hossza.`, data: R`$r=5$, a pont távolsága a középponttól 13.`, why: R`Az érintő merőleges a sugárra, így a sugár, az érintőszakasz és a középpont–pont szakasz derékszögű háromszöget alkot.`, check: R`$5^2+12^2=169=13^2$ ✓.` },
    { goal: R`Az ívhossz és a körcikk területe.`, data: R`$r=6$, $\alpha=75^\circ$.`, why: R`A körcikk a teljes kör $\frac{75}{360}$ része.`, check: R`$T=\frac{i\cdot r}2=\frac{7{,}854\cdot6}2\approx23{,}56$ ✓.` },
    { goal: R`A húr látószöge a kerületről.`, data: R`Középponti szög $110^\circ$.`, why: R`A kerületi szög a hozzá tartozó középponti szög fele; a két ív két különböző középponti szöget ad.`, check: R`$55^\circ+125^\circ=180^\circ$ – a két pont a húr végpontjaival húrnégyszöget alkot ✓.` },
    { goal: R`Átváltások és ívhossz radiánnal.`, data: R`$\pi\ \text{rad}=180^\circ$; $i=r\alpha$.`, why: R`Radiánban az ívhossz képlete a legegyszerűbb.`, check: R`$\frac{3\pi}4\cdot\frac{180^\circ}\pi=135^\circ$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Húr hossza és középponti szöge",
      q: R`Egy 10 cm sugarú körben egy húr a középponttól 6 cm távolságra van. Milyen hosszú a húr, és mekkora középponti szög tartozik hozzá?`,
      goal: R`A húr hossza és a középponti szög.`,
      data: R`A középpontból a húrra bocsátott merőleges felezi a húrt; a sugár 10, a merőleges 6.`,
      why: R`A két sugár és a húr egyenlő szárú háromszöget alkot, amelynek magassága két derékszögű háromszögre bontja.`,
      steps: [R`A félhúr: $\sqrt{10^2-6^2}=\sqrt{64}=8$ cm, így a húr $16$ cm.`, R`A középponti szög fele: $\cos\frac\varphi2=\frac6{10}=0{,}6$, $\frac\varphi2\approx53{,}13^\circ$.`, R`$\varphi\approx106{,}26^\circ$.`],
      check: R`$\sin53{,}13^\circ\approx0{,}8=\frac8{10}$ ✓.`,
      ans: R`16 cm; kb. $106{,}26^\circ$.` }
  ],
  mistakeWhy: [
    [R`Egy húrhoz két ív, így két különböző kerületi szög tartozik (összegük $180^\circ$).`, R`Rajzold be, melyik íven van a pont.`],
    [R`$i=r\alpha$ csak radiánban igaz; fokban $2r\pi\frac{\alpha}{360^\circ}$.`, R`A képlet mellé írd oda a mértékegységet.`],
    [R`A körülírt kör középpontja csak derékszögű háromszögnél esik az oldalra (az átfogó felezőpontjára).`, R`Thalészt csak derékszögnél vagy átmérőnél használd.`]
  ],
  sumTable: [[R`érintő`, R`$\perp$ sugár`, R`–`], [R`kerületi szög`, R`$\frac12$ középponti`, R`melyik ív?`], [R`Thalész`, R`átmérő $\leftrightarrow$ derékszög`, R`–`], [R`ívhossz`, R`$r\alpha$`, R`radián`], [R`körcikk`, R`$\frac{r^2\alpha}2$`, R`radián`]],
  pMeta: [
    { t: 2, pts: 2, diag: [[R`Az átmérőt sugárnak vettem.`, "hibak"]] },
    { t: 4, pts: 3, diag: [[R`Nem ismertem fel a Thalész-tételt.`, "fogalmak"], [R`Nem tudtam a szinuszt alkalmazni.`, "peldak"]] },
    { t: 7, pts: 5, diag: [[R`Csak egy ívet adtam meg.`, "hibak"], [R`Nem tudtam a középponti szöget meghatározni.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 5, pts: 4, q: R`Két kör sugara 5 cm és 3 cm, középpontjaik távolsága 10 cm. Milyen hosszú a közös külső és a közös belső érintőszakasz?`,
      hints: [R`Toljuk el az érintőt a kisebbik kör középpontjáig: derékszögű háromszöget kapunk.`, R`Külső érintőnél a befogó $5-3$, belsőnél $5+3$.`],
      sol: R`Külső: $\sqrt{10^2-(5-3)^2}=\sqrt{96}=4\sqrt6\approx9{,}80$ cm. Belső: $\sqrt{10^2-(5+3)^2}=\sqrt{36}=6$ cm.`,
      diag: [[R`Nem tudtam, hogyan kapok derékszögű háromszöget.`, "modszer"], [R`Felcseréltem a különbséget és az összeget.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Bizonyítsd a kerületi és középponti szögek tételét abban az esetben, amikor a kör $O$ középpontja a kerületi szög egyik szárára esik!`,
      hints: [R`Legyen a kerületi szög csúcsa $C$, szárai $CA$ és $CB$, és $O$ legyen a $CB$ száron (vagyis $CB$ átmérő).`, R`Az $OAC$ háromszög egyenlő szárú; a $BOA$ szög ennek külső szöge.`],
      sol: R`Legyen $CB$ átmérő, és legyen $ACB\angle=\gamma$. Az $OAC$ háromszögben $OA=OC=r$, ezért egyenlő szárú: $OAC\angle=OCA\angle=\gamma$. A $BOA$ szög az $OAC$ háromszög $O$-nál lévő külső szöge, így egyenlő a két nem mellette fekvő belső szög összegével: $BOA\angle=\gamma+\gamma=2\gamma$. Tehát a középponti szög a kerületi szög kétszerese.`,
      diag: [[R`Nem ismertem fel az egyenlő szárú háromszöget.`, "peldak"], [R`Nem ismertem a külső szög tételét.`, "fogalmak"]] }
  ]
}

});
})();

