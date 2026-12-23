
window.MTABLES = {"kombinatorika": [{"t": "Melyik képletet használd?", "intro": "Két kérdés dönt: <strong>számít-e a sorrend</strong>, és <strong>ismétlődhet-e</strong> egy elem. Kérdezd meg magadtól: ha két elemet felcserélek, új eset lesz-e?", "head": ["Neve", "Számít a sorrend?", "Ismétlődhet?", "Darabszám", "Tipikus példa"], "rows": [["Ismétlés nélküli permutáció<small>mind az $n$ különböző elem</small>", "+", "-", "$n!$", "5 ember sorba állítása: $5!=120$"], ["Ismétléses permutáció<small>mind az $n$ elem, de vannak egyformák</small>", "+ az egyformák cseréje nem új eset", "+ egyforma elemek vannak", "$\\dfrac{n!}{k_1!\\,k_2!\\cdots k_r!}$", "az AABBB betűk sorrendjei: $\\dfrac{5!}{2!\\,3!}=10$"], ["Ismétlés nélküli variáció<small>$k$ elem az $n$-ből</small>", "+", "-", "$\\dfrac{n!}{(n-k)!}$", "10 futóból az 1–2–3. hely: $10\\cdot9\\cdot8=720$"], ["Ismétléses variáció<small>$k$ elem az $n$-ből</small>", "+", "+", "$n^k$", "4 jegyű PIN-kód: $10^4=10\\,000$"], ["Ismétlés nélküli kombináció<small>$k$ elem az $n$-ből</small>", "-", "-", "$\\dbinom nk$", "5 lottószám a 90-ből: $\\dbinom{90}{5}$"]], "tip": "A permutáció „mindenki sorba áll”, a variáció „néhányan kapnak különböző helyet”, a kombináció „néhányat csak kiválasztunk”."}, {"t": "Kulcsszavak a feladat szövegében", "head": ["Ha ezt olvasod", "Ezt jelenti"], "rows": [["sorba rendez, rangsor, sorrend, különböző tisztségek (elnök, titkár), szám jegyei", "a sorrend <strong>számít</strong>"], ["kiválaszt, csoport, bizottság, csapat, kézben lévő lapok, részhalmaz", "a sorrend <strong>nem számít</strong>"], ["visszatevéssel, többször is választható, egy jegy többször is szerepelhet", "lehet <strong>ismétlés</strong>"], ["„és”, „majd”: egymás utáni döntések", "a lehetőségek számát <strong>összeszorozzuk</strong>"], ["„vagy”: egymást kizáró esetek", "az esetek számát <strong>összeadjuk</strong>"], ["„legalább egy”", "összes eset − azok, ahol egy sincs (komplementer)"]]}], "valoszinuseg": [{"t": "Mikor adunk össze, mikor szorzunk?", "intro": "A lecke jelölésével $A+B$: „$A$ vagy $B$” (legalább az egyik), $AB$: „$A$ és $B$” (mindkettő).", "head": ["Mit keresel?", "Mikor használható?", "Szabály"], "rows": [["$A$ vagy $B$", "kizáró események (nem következhetnek be egyszerre)", "$P(A+B)=P(A)+P(B)$"], ["$A$ vagy $B$", "mindig", "$P(A+B)=P(A)+P(B)-P(AB)$"], ["$A$ és $B$", "független események", "$P(AB)=P(A)\\cdot P(B)$"], ["$A$ és $B$", "mindig", "$P(AB)=P(A)\\cdot P(B\\mid A)$"], ["$A$ nem következik be", "mindig", "$P(\\overline A)=1-P(A)$"], ["legalább egy bekövetkezik", "mindig", "$1-P(\\text{egyik sem})$"]], "tip": "A kizáró és a független nem ugyanaz: két pozitív valószínűségű kizáró esemény sosem független, hiszen ha az egyik bekövetkezik, a másik biztosan nem."}, {"t": "Melyik modell illik a feladathoz?", "head": ["Modell", "Mikor?", "Hogyan számolsz?"], "rows": [["Klasszikus", "véges sok, egyformán valószínű kimenetel (kocka, érme, kártya, sorsolás)", "kedvező esetek száma osztva az összes esetek számával"], ["Geometriai", "a kimenetel egy szakasz, terület vagy térfogat egy pontja, „véletlenszerűen” választva", "kedvező hossz (terület) osztva a teljes hosszal (területtel)"], ["Visszatevéses húzás", "a húzások függetlenek, a valószínűség nem változik", "binomiális eloszlás (Nevezetes eloszlások lecke)"], ["Visszatevés nélküli húzás", "minden húzás után kevesebb golyó marad", "kombinációkkal: hipergeometriai eloszlás"]]}], "eloszlasok": [{"t": "Binomiális vagy hipergeometriai?", "intro": "A kérdés mindig ugyanaz: $n$ próbából (húzásból) hány lesz „jó”. Az dönt, hogy <strong>visszatesszük-e</strong> a kihúzott elemet.", "head": ["", "Binomiális", "Hipergeometriai"], "rows": [["Mikor?", "visszatevéssel húzunk, vagy ugyanazt a kísérletet függetlenül ismételjük", "visszatevés nélkül húzunk egy véges sokaságból"], ["Mi változik húzásonként?", "semmi: a „jó” valószínűsége mindig $p$", "a „jó” valószínűsége húzásról húzásra változik"], ["Adatok", "$n$ próba, $p$ valószínűség", "$N$ elem, közte $K$ jó, $n$ húzás"], ["Várható érték", "$np$", "$n\\cdot\\dfrac KN$"], ["Példa", "10-szer dobunk kockával, hány hatos lesz", "20 alkatrészből 4 hibás, 5-öt kiveszünk, hány hibás lesz köztük"]], "tip": "A két várható érték ugyanaz, ha $p=\\dfrac KN$; a különbség a szórásban és a pontos valószínűségekben van."}], "szamtani-mertani": [{"t": "Számtani és mértani sorozat egymás mellett", "head": ["", "Számtani sorozat", "Mértani sorozat"], "rows": [["Szomszédos tagok", "a különbségük állandó: $d$", "a hányadosuk állandó: $q$ (és egyik tag sem 0)"], ["Hogyan kapod a következőt?", "hozzáadsz $d$-t", "megszorzod $q$-val"], ["Középső tag", "a két szomszéd számtani közepe", "abszolút értéke a két szomszéd mértani közepe"], ["Növekvő, ha…", "$d>0$", "$a_1>0$ és $q>1$, vagy $a_1<0$ és $0<q<1$"], ["Nem monoton, ha…", "soha (ha $d=0$, állandó)", "$q<0$ (váltakozó előjelű)"], ["A pontjai a grafikonon", "egy egyenesen vannak", "egy exponenciális görbén vannak ($q>0$ esetén)"], ["Tipikus feladat", "egyenletesen növő mennyiség: ülések soronként, havi egyenlő megtakarítás", "százalékos változás: kamatos kamat, szaporodás, értékcsökkenés"]]}], "transzformaciok": [{"t": "Mit csinál a grafikonnal?", "intro": "Az $f$ grafikonjából indulunk ki; $c>0$ szám.", "head": ["Ha ezt írod", "A grafikon ezt csinálja", "Példa"], "rows": [["$f(x)+c$", "$c$-vel <strong>felfelé</strong> tolódik ($f(x)-c$: lefelé)", "$x^2+3$"], ["$f(x+c)$", "$c$-vel <strong>balra</strong> tolódik ($f(x-c)$: jobbra)", "$(x+2)^2$: a csúcs a $-2$-ben"], ["$c\\cdot f(x)$", "függőlegesen $c$-szeresére nyúlik ($0<c<1$: összenyomódik)", "$2\\sin x$: az értékkészlet $[-2;2]$"], ["$f(c\\cdot x)$", "vízszintesen $\\frac1c$-szeresére húzódik össze", "$\\sin 2x$: a periódus $\\pi$"], ["$-f(x)$", "tükröződik az $x$ tengelyre", "$-x^2$: lefelé nyíló parabola"], ["$f(-x)$", "tükröződik az $y$ tengelyre", "$2^{-x}$: csökkenő exponenciális"], ["$|f(x)|$", "az $x$ tengely alatti része az $x$ tengelyre tükröződik (felülre kerül)", "$|x^2-4|$"]], "tip": "Ami az $x$ mellett, a függvény belsejében van, az vízszintesen hat, és „fordítva”: $+2$ balra visz. Ami kívül van, az függőlegesen hat, és „egyenesen”: $+3$ felfelé visz."}], "alapfuggvenyek": [{"t": "Az alapfüggvények tulajdonságai egy táblázatban", "head": ["Függvény", "Értelmezési tartomány", "Értékkészlet", "Monotonitás", "Paritás"], "rows": [["$x^2$", "$\\mathbb R$", "$[0;\\infty[$", "$]-\\infty;0]$-n csökken, $[0;\\infty[$-en nő", "páros"], ["$x^3$", "$\\mathbb R$", "$\\mathbb R$", "szigorúan nő", "páratlan"], ["$|x|$", "$\\mathbb R$", "$[0;\\infty[$", "$]-\\infty;0]$-n csökken, $[0;\\infty[$-en nő", "páros"], ["$\\sqrt x$", "$[0;\\infty[$", "$[0;\\infty[$", "szigorúan nő", "egyik sem"], ["$\\dfrac1x$", "$x\\ne0$", "$y\\ne0$", "$]-\\infty;0[$-n és $]0;\\infty[$-en külön-külön csökken", "páratlan"], ["$a^x$ ($a>1$)", "$\\mathbb R$", "$]0;\\infty[$", "szigorúan nő", "egyik sem"], ["$\\log_a x$ ($a>1$)", "$]0;\\infty[$", "$\\mathbb R$", "szigorúan nő", "egyik sem"], ["$\\sin x$", "$\\mathbb R$", "$[-1;1]$", "periodikus, periódusa $2\\pi$", "páratlan"], ["$\\cos x$", "$\\mathbb R$", "$[-1;1]$", "periodikus, periódusa $2\\pi$", "páros"], ["$\\mathrm{tg}\\,x$", "$x\\ne\\frac\\pi2+k\\pi$", "$\\mathbb R$", "periodikus, periódusa $\\pi$", "páratlan"]], "tip": "Ha $0<a<1$, az $a^x$ és a $\\log_a x$ szigorúan csökken; a többi tulajdonságuk ugyanaz. Az $\\dfrac1x$ nem csökkenő az egész értelmezési tartományán: $-1<1$, de $\\dfrac1{-1}<\\dfrac11$."}], "szogfuggvenyek": [{"t": "Nevezetes szögek szögfüggvényei", "head": ["$\\alpha$", "0°", "30°", "45°", "60°", "90°"], "rows": [["$\\sin\\alpha$", "$0$", "$\\dfrac12$", "$\\dfrac{\\sqrt2}2$", "$\\dfrac{\\sqrt3}2$", "$1$"], ["$\\cos\\alpha$", "$1$", "$\\dfrac{\\sqrt3}2$", "$\\dfrac{\\sqrt2}2$", "$\\dfrac12$", "$0$"], ["$\\mathrm{tg}\\,\\alpha$", "$0$", "$\\dfrac{\\sqrt3}3$", "$1$", "$\\sqrt3$", "nincs értelmezve"]], "tip": "A szinusz sora $\\dfrac{\\sqrt0}2,\\dfrac{\\sqrt1}2,\\dfrac{\\sqrt2}2,\\dfrac{\\sqrt3}2,\\dfrac{\\sqrt4}2$ – így könnyű megjegyezni; a koszinusz ugyanez visszafelé."}, {"t": "Előjelek a négy síknegyedben", "head": ["", "I. (0°–90°)", "II. (90°–180°)", "III. (180°–270°)", "IV. (270°–360°)"], "rows": [["$\\sin\\alpha$", "+", "+", "-", "-"], ["$\\cos\\alpha$", "+", "-", "-", "+"], ["$\\mathrm{tg}\\,\\alpha$", "+", "-", "+", "-"]], "sign": true, "tip": "A szinusz az egységkörön a pont $y$, a koszinusz az $x$ koordinátája: ahol az $y$ pozitív (felső félsík), ott a szinusz pozitív."}], "stat-mutatok": [{"t": "Melyik mutató mit mér?", "head": ["Mutató", "Mit mutat meg?", "Érzékeny a kiugró adatra?", "Mikor jó választás?"], "rows": [["Átlag", "az adatok „egyensúlyi pontja”", "+", "kiugró adat nélküli, nagyjából szimmetrikus adatoknál"], ["Medián", "a nagyság szerint rendezett adatok középső eleme", "-", "ha vannak kiugró adatok (pl. fizetések, lakásárak)"], ["Módusz", "a leggyakoribb érték", "-", "kategóriáknál (kedvenc szín, márka) és gyakorisági kérdésnél"], ["Terjedelem", "a legnagyobb és a legkisebb adat különbsége", "+ nagyon", "gyors, durva képhez a szóródásról"], ["Szórás", "mennyire térnek el az adatok az átlagtól (négyzetes közép)", "+", "az átlag mellé, a szóródás pontos mértékeként"], ["Átlagos abszolút eltérés", "az átlagtól való eltérések abszolút értékének átlaga", "+ kevésbé, mint a szórás", "szemléletes szóródásmérték"]], "tip": "Egy nagyon nagy adat az átlagot és a szórást elhúzza, a mediánt és a móduszt nem. Ha az átlag jóval nagyobb a mediánnál, valószínűleg van néhány kiugróan nagy adat."}], "masodfoku": [{"t": "Mit árul el a diszkrimináns?", "intro": "Az $ax^2+bx+c=0$ ($a\\ne0$) egyenletnél $D=b^2-4ac$.", "head": ["Diszkrimináns", "Valós megoldások", "A parabola és az $x$ tengely"], "rows": [["$D>0$", "két különböző", "két pontban metszi"], ["$D=0$", "egy (kettős gyök)", "érinti (a csúcs a tengelyen van)"], ["$D<0$", "nincs valós megoldás", "nem metszi"]]}, {"t": "Melyik megoldási mód a leggyorsabb?", "head": ["Az egyenlet alakja", "Megoldás"], "rows": [["$ax^2+bx=0$ (nincs konstans tag)", "kiemelés: $x(ax+b)=0$, egyik gyök mindig $0$"], ["$ax^2+c=0$ (nincs elsőfokú tag)", "rendezés és gyökvonás: $x^2=-\\frac ca$; csak akkor van megoldás, ha ez nem negatív"], ["szorzattá alakítható, pl. $(x-2)(x+5)=0$", "a szorzat akkor 0, ha valamelyik tényező 0"], ["$x^4$, $x^2$ szerepel benne, vagy ismétlődő kifejezés", "új ismeretlen bevezetése, pl. $y=x^2$"], ["egyik sem", "megoldóképlet"]]}], "egyenlotlensegek": [{"t": "Mikor fordul meg a relációjel?", "head": ["Ezt csinálod mindkét oldallal", "A relációjel"], "rows": [["hozzáadsz vagy kivonsz egy számot (kifejezést)", "+"], ["pozitív számmal szorzol vagy osztasz", "+"], ["negatív számmal szorzol vagy osztasz", "-"], ["ismeretlent tartalmazó kifejezéssel szorzol", "<strong>nem szabad</strong> – előbb vizsgáld a kifejezés előjelét (esetszétválasztás)"], ["két azonos alapú hatványról a kitevőkre térsz át, és az alap $a>1$", "+"], ["két azonos alapú hatványról a kitevőkre térsz át, és $0<a<1$", "-"], ["két azonos alapú logaritmusról az argumentumokra térsz át, és $a>1$", "+ a pozitív argumentumot (értelmezési tartomány) külön ellenőrizd"], ["két azonos alapú logaritmusról az argumentumokra térsz át, és $0<a<1$", "-"], ["négyzetre emelsz", "+ csak ha mindkét oldal nemnegatív"], ["mindkét oldal reciprokát veszed (azonos előjelű oldalak)", "-"]], "mark": true}], "haromszogek": [{"t": "A háromszög nevezetes pontjai", "head": ["Pont", "Mely vonalak metszéspontja?", "Ami különleges benne"], "rows": [["Súlypont", "a súlyvonalaké (csúcsot a szemközti oldal felezőpontjával összekötő szakaszok)", "a súlyvonalakat $2:1$ arányban osztja, a csúcstól mérve a hosszabb rész; mindig a háromszögön belül van"], ["Magasságpont", "a magasságvonalaké", "hegyesszögű háromszögben belül, derékszögűben a derékszögű csúcsban, tompaszögűben kívül van"], ["A körülírt kör középpontja", "az oldalfelező merőlegeseké", "mindhárom csúcstól egyenlő távol van; derékszögű háromszögben az átfogó felezőpontja (Thalész)"], ["A beírt kör középpontja", "a belső szögfelezőké", "mindhárom oldaltól egyenlő távol van; mindig belül van"]], "tip": "Szabályos háromszögben mind a négy pont egybeesik."}], "sin-cos-tetel": [{"t": "Melyik tételt használd?", "head": ["Ami adott", "Amit keresel", "Ezt használd"], "rows": [["derékszögű háromszög", "oldal vagy szög", "szögfüggvények, Pitagorasz-tétel"], ["két szög és egy oldal", "egy másik oldal", "szinusztétel (a harmadik szög: $180°$ − a másik kettő)"], ["két oldal és a közbezárt szög", "a harmadik oldal", "koszinusztétel"], ["három oldal", "egy szög", "koszinusztétel; érdemes a leghosszabb oldallal szemközti, legnagyobb szöggel kezdeni"], ["két oldal és az egyikkel szemközti szög", "a másikkal szemközti szög", "szinusztétel – vigyázz: 0, 1 vagy 2 megoldás lehet"]], "tip": "Ha szinusztétellel szöget számolsz, a $\\sin\\beta$ értékhez két szög is tartozhat ($\\beta$ és $180°-\\beta$). Ellenőrizd, hogy a szögösszeg $180°$ alatt marad-e, és hogy a nagyobb oldallal szemben van-e a nagyobb szög."}], "koord-pont-egyenes": [{"t": "Két egyenes kölcsönös helyzete", "intro": "$m$: meredekség, $\\mathbf n$: normálvektor, $\\mathbf v$: irányvektor.", "head": ["Helyzet", "Meredekséggel", "Normálvektorral"], "rows": [["párhuzamos (vagy egybeeső)", "$m_1=m_2$", "$\\mathbf n_1$ és $\\mathbf n_2$ egymás számszorosai"], ["merőleges", "$m_1\\cdot m_2=-1$", "$\\mathbf n_1\\cdot\\mathbf n_2=0$"], ["metsző", "$m_1\\ne m_2$", "a normálvektorok nem számszorosai egymásnak"]], "tip": "Függőleges egyenesnek nincs meredeksége, ezért ilyenkor a normálvektoros feltétel a biztos. A metszéspontot a két egyenlet egyenletrendszerként való megoldása adja."}, {"t": "Mi adott, és mit írj fel?", "head": ["Adott", "Az egyenes egyenlete"], "rows": [["egy pont és a normálvektor", "normálvektoros egyenlet"], ["egy pont és az irányvektor", "irányvektorból normálvektor: $\\mathbf v(v_1;v_2)$-ből $\\mathbf n(v_2;-v_1)$"], ["egy pont és a meredekség (vagy az irányszög)", "$y-y_0=m(x-x_0)$; a meredekség $m=\\mathrm{tg}\\,\\alpha$"], ["két pont", "a két pont különbségvektora irányvektor"], ["egy pont és egy vele párhuzamos egyenes", "a normálvektor ugyanaz"], ["egy pont és egy rá merőleges egyenes", "a másik egyenes normálvektora lesz az irányvektor"]]}], "fuggvenyvizsgalat": [{"t": "Mit árul el a derivált?", "head": ["Ha", "Akkor a függvény"], "rows": [["$f'(x)>0$ egy intervallumon", "ott szigorúan nő"], ["$f'(x)<0$ egy intervallumon", "ott szigorúan csökken"], ["$f'(x_0)=0$, és $f'$ előjele $+$-ból $-$-ba vált", "$x_0$-ban helyi maximuma van"], ["$f'(x_0)=0$, és $f'$ előjele $-$-ból $+$-ba vált", "$x_0$-ban helyi minimuma van"], ["$f'(x_0)=0$, de $f'$ nem vált előjelet", "nincs szélsőértéke (pl. $x^3$ a $0$-ban)"], ["$f''(x)>0$ egy intervallumon", "ott konvex"], ["$f''(x)<0$ egy intervallumon", "ott konkáv"], ["$f''$ előjelet vált $x_0$-ban", "$x_0$ inflexiós pont"]], "tip": "Az $f'(x_0)=0$ önmagában nem elég a szélsőértékhez – mindig nézd meg az előjelváltást (táblázattal vagy a második deriválttal)."}], "szamhalmazok": [{"t": "Melyik számhalmaz melyik műveletre zárt?", "intro": "Zárt egy műveletre: a halmaz két elemén elvégezve az eredmény is a halmazban marad (osztásnál 0-val nem osztunk).", "head": ["Halmaz", "Összeadás", "Kivonás", "Szorzás", "Osztás"], "rows": [["természetes számok, $\\mathbb N$", "+", "- pl. $2-5=-3$", "+", "- pl. $2:5=0{,}4$"], ["egész számok, $\\mathbb Z$", "+", "+", "+", "- pl. $2:5=0{,}4$"], ["racionális számok, $\\mathbb Q$", "+", "+", "+", "+"], ["valós számok, $\\mathbb R$", "+", "+", "+", "+"], ["irracionális számok", "- $\\sqrt2+(-\\sqrt2)=0$", "- $\\sqrt2-\\sqrt2=0$", "- $\\sqrt2\\cdot\\sqrt2=2$", "- $\\sqrt2:\\sqrt2=1$"]], "tip": "A „nem” mellett egy ellenpélda áll: egyetlen ellenpélda elég annak megmutatására, hogy a halmaz nem zárt."}], "bizonyitas": [{"t": "Melyik bizonyítási módot válaszd?", "head": ["Módszer", "Mikor érdemes?", "Hogyan indul?"], "rows": [["Direkt bizonyítás", "a feltételből lépésenként eljuthatsz az állításig", "„Tudjuk, hogy …, ebből következik, hogy …”"], ["Indirekt bizonyítás", "az állítás tagadása könnyebben kezelhető: „nincs”, „végtelen sok”, „irracionális”", "„Tegyük fel, hogy az állítás nem igaz” – és ellentmondásra jutunk"], ["Teljes indukció", "az állítás minden pozitív egész $n$-re szól", "igazoljuk $n=1$-re, majd megmutatjuk, hogy ha $n$-re igaz, akkor $n+1$-re is"], ["Skatulyaelv", "„biztosan van két olyan …”", "a dobozok és a tárgyak megkeresése: több tárgy, mint doboz"], ["Ellenpélda", "egy általános állítást kell cáfolni", "egyetlen esetet mutatunk, amelyre az állítás nem teljesül"]]}], "grafok": [{"t": "Gráfok: amit fejből kell tudni", "head": ["Kérdés", "Válasz"], "rows": [["Mennyi a fokszámok összege?", "az élek számának kétszerese – ezért a páratlan fokú csúcsok száma mindig páros"], ["Mikor van zárt Euler-vonal (minden élen pontosan egyszer, vissza a kezdőpontba)?", "ha a gráf összefüggő (az élek egy darabban vannak), és minden csúcs foka páros"], ["Mikor van nyitott Euler-vonal?", "ha összefüggő, és pontosan két páratlan fokú csúcs van – ezekben kezdődik és végződik"], ["Mi a fa?", "összefüggő, körmentes gráf; $n$ csúcsú fának $n-1$ éle van"], ["Hány éle van az $n$ csúcsú teljes gráfnak?", "$\\dbinom n2=\\dfrac{n(n-1)}2$"]]}], "oszthatosag": [{"t": "Oszthatósági szabályok", "head": ["Osztó", "Mikor osztható vele egy szám?", "Példa"], "rows": [["2, 5, 10", "ha az utolsó jegye osztható vele (2: páros; 5: 0 vagy 5; 10: 0)", "$1\\,235$ osztható 5-tel"], ["4, 25", "ha az utolsó két jegyéből álló szám osztható vele", "$1\\,316$: $16$ osztható 4-gyel"], ["8, 125", "ha az utolsó három jegyéből álló szám osztható vele", "$5\\,128$: $128$ osztható 8-cal"], ["3, 9", "ha a számjegyeinek összege osztható vele", "$4\\,518$: $4+5+1+8=18$, osztható 9-cel"], ["6", "ha 2-vel és 3-mal is osztható", "$4\\,518$ osztható 6-tal"], ["12, 15, 18 …", "bontsd két relatív prím osztóra: 12 = 3 · 4, 15 = 3 · 5, 18 = 2 · 9", "12-vel osztható, ha 3-mal és 4-gyel is"]], "tip": "A 12-nél nem jó a 2 · 6 felbontás: a 6 osztható 2-vel, így pl. a 18 osztható 2-vel és 6-tal is, mégsem osztható 12-vel."}]};

;

window.CONCEPT_PLUS = {
"halmazok": {
"Halmaz, elem": {
"m": "Egy halmazt kizárólag az elemei határoznak meg: a felsorolás sorrendje és az ismétlés nem számít, így $\\{1;2;3\\}=\\{3;1;2\\}=\\{1;1;2;3\\}$.",
"p": "„A magas emberek” nem halmaz, mert nem dönthető el egyértelműen, ki magas; „a 180 cm-nél magasabb emberek” viszont már halmaz.",
"j": [
"Egy halmaz eleme lehet halmaz is: $\\{\\{1\\};2\\}$-nek két eleme van, az $\\{1\\}$ halmaz és a $2$.",
"Az $\\in$ elemre vonatkozik, a $\\subseteq$ részhalmazra: $1\\in\\{1;2\\}$, de $\\{1\\}\\subseteq\\{1;2\\}$."
]
},
"Megadási módok": {
"m": "Végtelen halmazt nem lehet felsorolni, ezért tulajdonsággal adjuk meg. A $\\mid$ jelet így olvasd: „azok az …, amelyekre igaz, hogy …”.",
"p": "$\\{x\\in\\mathbb{Z}\\mid -2\\le x<2\\}=\\{-2;-1;0;1\\}$ – a $-2$ benne van, a $2$ nincs."
},
"Halmazok egyenlősége, részhalmaz": {
"m": "A $\\subseteq$ jel olyan, mint a $\\le$: az egyenlőséget is megengedi; a $\\subset$ olyan, mint a $<$. Két halmaz pontosan akkor egyenlő, ha kölcsönösen részhalmazai egymásnak ($A\\subseteq B$ és $B\\subseteq A$) – egyenlőséget gyakran így bizonyítunk.",
"p": "$\\{1;2\\}\\subset\\{1;2;3\\}$, de $\\{1;4\\}\\not\\subseteq\\{1;2;3\\}$, mert a $4$ kimarad.",
"j": [
"Miért részhalmaza $\\emptyset$ minden halmaznak? Mert nincs olyan eleme, amely ne lenne benne $B$-ben – a feltétel „üresen” teljesül.",
"Egy $n$ elemű halmaznak $2^n$ részhalmaza van: minden elemről külön eldöntöd, beleveszed-e."
]
},
"Véges és végtelen halmaz": {
"j": [
"Végtelen halmazok „méretét” a számosság hasonlítja össze – kiderül, hogy nem minden végtelen halmaz egyforma nagy."
],
"ref": "szamossag"
},
"Komplementer": {
"m": "A komplementer mindig „valamihez képest” értendő: ugyanannak a halmaznak más alaphalmazban más a komplementere.",
"p": "$A$ = a páros számok. Ha $H=\\{1;2;\\dots;10\\}$, akkor $\\overline A=\\{1;3;5;7;9\\}$; ha $H=\\mathbb{N}$, akkor $\\overline A$ az összes páratlan természetes szám.",
"j": [
"$\\overline{\\overline A}=A$, $\\ A\\cup\\overline A=H$, $\\ A\\cap\\overline A=\\emptyset$."
]
},
"Unió, metszet, különbség": {
"m": "Gondolj két átfedő körre: az unió a két kör együtt, a metszet a közös rész (a „lencse”), a különbség az egyik kör a lencse nélkül.",
"p": "$A=\\{1;2;3;4\\}$, $B=\\{3;4;5\\}$: $A\\cup B=\\{1;2;3;4;5\\}$, $A\\cap B=\\{3;4\\}$, $A\\setminus B=\\{1;2\\}$, $B\\setminus A=\\{5\\}$.",
"j": [
"Az unió és a metszet felcserélhető, a különbség nem: általában $A\\setminus B\\ne B\\setminus A$.",
"$A\\cap B\\subseteq A\\subseteq A\\cup B$ mindig igaz.",
"Disztributivitás: $A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)$, és ugyanez a két jelet felcserélve is."
]
},
"Ponthalmazok a koordináta-rendszerben": {
"p": "$\\{(x;y)\\mid y\\ge x \\text{ és } x\\le 2\\}$: az $y=x$ egyenes fölötti zárt félsík és az $x=2$ egyenestől balra eső zárt félsík közös része – egy végtelen „ék”.",
"j": [
"Próbapont: egy pont pontosan akkor eleme a halmaznak, ha a koordinátáit behelyettesítve a feltétel igaz – így gyorsan ellenőrizheted, jó oldalt satíroztál-e."
]
},
"de Morgan-azonosságok (emelt)": {
"m": "A komplementer „megfordítja” a műveletet: az unióból metszet, a metszetből unió lesz. Ugyanez a logikában: „nem igaz, hogy $A$ és $B$” ugyanaz, mint „nem $A$ vagy nem $B$”.",
"j": [
"Venn-diagramon ellenőrizheted: satírozd be külön a bal és a jobb oldalt – ugyanazt a tartományt kapod."
],
"ref": "logika"
},
"Logikai szita": {
"m": "Ha egyszerűen összeadod az elemszámokat, a metszetben lévő elemeket kétszer számolod – ezért egyszer le kell vonni őket. Három halmaznál a hármas metszet elemeit háromszor adtad hozzá és a páronkénti metszetekkel háromszor vontad le, így egyszer sem számoltad – ezért vissza kell adni.",
"j": [
"Ha az a kérdés, hány elem nincs egyik halmazban sem: $|H|-|A\\cup B|$."
]
}
},
"szamossag": {
"Kölcsönösen egyértelmű megfeleltetés (bijekció)": {
"m": "Nem kell megszámolni, elég párba állítani: ha egy teremben minden széken pontosan egy ember ül, és senki sem áll, akkor ugyanannyi ember van, mint szék – számolás nélkül is tudjuk.",
"j": [
"Végtelen halmaz lehet egyenlő számosságú egy valódi részhalmazával – véges halmaznál ez lehetetlen."
]
},
"Megszámlálhatóan végtelen halmaz – definíció": {
"j": [
"Megszámlálhatóan végtelen halmaz minden végtelen részhalmaza is megszámlálhatóan végtelen.",
"Két megszámlálható halmaz uniója is megszámlálható: felváltva veszed az elemeiket – így látszik, hogy $\\mathbb{Z}$ is az."
]
},
"Nem megszámlálhatóan végtelen": {
"m": "Cantor ötlete: tegyük fel, hogy a $]0;1[$ számai felsorolhatók. Írjuk egymás alá a tizedestört alakjukat, és készítsünk egy új számot, amelynek $n$-edik jegye eltér az $n$-edik szám $n$-edik jegyétől (pl. ha az a jegy $5$, írjunk $4$-et, különben $5$-öt). Ez a szám mindegyik listaelemtől különbözik legalább egy jegyben, mégis $]0;1[$-beli – tehát a lista nem lehetett teljes.",
"j": [
"Ez indirekt bizonyítás: a „van teljes lista” feltevésből jutunk ellentmondásra.",
"Mivel $\\mathbb{Q}$ megszámlálható, de $\\mathbb{R}$ nem, az irracionális számok „sokkal többen vannak”, mint a racionálisak."
]
}
},
"logika": {
"Állítás (kijelentés)": {
"m": "Kérdés, felszólítás vagy véleményt kifejező mondat nem állítás. Nyitott mondatból kétféleképp lesz állítás: ha a változó helyére konkrét értéket írunk ($5>3$ igaz), vagy ha kvantort teszünk elé („minden $x$-re $x>3$” hamis)."
},
"Tagadás (negáció)": {
"p": "„$x>3$” tagadása „$x\\le3$” – a határ (a $3$) a tagadásba kerül át.",
"j": [
"Kétszeres tagadás: $\\neg\\neg A$ ugyanaz, mint $A$."
]
},
"Konjunkció („és”)": {
"j": [
"„$2<x<5$” valójában konjunkció: $x>2$ és $x<5$; a megoldáshalmaz a két feltétel halmazának metszete."
]
},
"Diszjunkció (megengedő „vagy”)": {
"p": "„A $6$ osztható $2$-vel vagy $3$-mal” igaz – pedig mindkét tagja teljesül.",
"j": [
"„$x<1$ vagy $x>4$”: a két intervallum uniója (egyenlőtlenségek megoldásánál gyakori)."
]
},
"Kizáró vagy": {
"p": "„Levest vagy desszertet kérsz?” – a hétköznapi „vagy” sokszor kizáró; a matematikában ezt külön jelezzük: „vagy …, vagy …, de nem mindkettő”."
},
"Implikáció („ha … akkor …”)": {
"m": "Gondolj egy ígéretre: „Ha esik, viszem az esernyőt.” Csak akkor szegtem meg, ha esik, és nincs nálam esernyő. Ha nem esik, akármit csinálok, nem hazudtam – ezért hamis feltételnél az implikáció igaz.",
"j": [
"$A\\Rightarrow B$ egyenértékű a kontrapozíciójával, $\\neg B\\Rightarrow\\neg A$-val (ha nincs nálam esernyő, akkor nem esik). A megfordítás ($B\\Rightarrow A$) viszont nem egyenértékű vele!",
"$A\\Rightarrow B$ egyenértékű $\\neg A\\vee B$-vel."
]
},
"Ekvivalencia („akkor és csak akkor”)": {
"m": "Két irányú implikáció: $A\\Leftrightarrow B$ ugyanaz, mint $(A\\Rightarrow B)\\wedge(B\\Rightarrow A)$. Bizonyításnál ezért mindkét irányt külön kell igazolni.",
"p": "„Egy egész szám pontosan akkor páros, ha a négyzete páros” – mindkét irány igaz."
},
"Kvantorok": {
"p": "„Minden prím páratlan” tagadása: „van olyan prím, amelyik páros” – ez igaz (a $2$), tehát az eredeti állítás hamis.",
"j": [
"Egy „minden” állítás cáfolatához elég egyetlen ellenpélda; egy „van olyan” állítás igazolásához elég egyetlen példa.",
"A kvantorok sorrendje számít: „minden számhoz van nála nagyobb” igaz, „van olyan szám, amely mindegyiknél nagyobb” hamis."
]
}
},
"bizonyitas": {
"Definíció, tétel, bizonyítás": {
"j": [
"A definíciót nem bizonyítjuk (megállapodás), a tételt igen. „Definíció szerint” csak arra mondható, ami a definícióban áll."
]
},
"Megfordítás": {
"m": "A tétel és a megfordítása két külön állítás: az egyik igazságából semmi sem következik a másikra. Ha mindkettő igaz, egyetlen „akkor és csak akkor” tételként mondhatod ki.",
"p": "„Ha egy szám 4-re végződik, akkor páros” igaz; a megfordítása („ha egy szám páros, akkor 4-re végződik”) hamis – ellenpélda: $6$."
},
"Szükséges és elégséges feltétel (emelt)": {
"m": "Elégséges = „ennyi már elég hozzá”; szükséges = „enélkül biztosan nem megy”. Ha $6\\mid n$, akkor $3\\mid n$: a $6$-tal való oszthatóság elégséges a $3$-mal való oszthatósághoz, a $3$-mal való oszthatóság pedig szükséges a $6$-tal való oszthatósághoz (de nem elégséges: a $9$ osztható $3$-mal, $6$-tal nem).",
"j": [
"„Szükséges vagy elégséges feltétele-e $B$ az $A$-nak?” – írd fel mindkét irányú implikációt, és döntsd el, melyik igaz."
]
},
"Direkt bizonyítás": {
"p": "Két páratlan szám összege páros: $(2k+1)+(2m+1)=2(k+m+1)$."
},
"Indirekt bizonyítás": {
"m": "Akkor érdemes, ha az állítás „nem létezik”, „nem lehet”, „végtelen sok” típusú – ilyenkor a tagadása egy kézzelfogható feltevést ad, amellyel számolni lehet.",
"p": "$\\sqrt2$ irracionális: tegyük fel, hogy $\\sqrt2=\\frac pq$ egyszerűsíthetetlen tört. Ekkor $p^2=2q^2$, így $p$ páros, $p=2r$; ebből $q^2=2r^2$, tehát $q$ is páros – ellentmondás, hiszen a tört egyszerűsíthetetlen volt.",
"j": [
"Az első mondatot pontosan írd le: mit teszel fel (az állítás tagadását – kvantoros állításnál a tagadás szabályai szerint)."
]
},
"Skatulyaelv": {
"m": "A lényeg a skatulyák ügyes megválasztása: a „tárgyakat” és a „skatulyákat” a feladat ritkán mondja ki, neked kell kitalálni őket (maradékok, fokszámok, hónapok…).",
"p": "13 ember közül biztosan van kettő, aki ugyanabban a hónapban született (13 tárgy, 12 skatulya). Bármely 6 egész szám között van kettő, amelyek különbsége osztható 5-tel (5-féle maradék lehet).",
"j": [
"Az elv csak azt mondja ki, hogy létezik ilyen skatulya – azt nem, hogy melyik az."
]
},
"Teljes indukció": {
"m": "Dominóelv: ha az első dominó eldől, és bármelyik dominó eldőlése magával rántja a következőt, akkor mind eldől. A kezdőlépés az első lökés, az indukciós lépés a dominók egymásra hatása.",
"p": "$1+2+\\dots+n=\\frac{n(n+1)}2$. Kezdőlépés: $n=1$-re $1=1$. Lépés: ha $1+\\dots+k=\\frac{k(k+1)}2$, akkor $1+\\dots+k+(k+1)=\\frac{k(k+1)}2+(k+1)=\\frac{(k+1)(k+2)}2$, ami éppen az állítás $n=k+1$-re.",
"j": [
"A kezdőlépés nem hagyható el: az indukciós lépés hamis állításra is működhet (pl. „$n=n+1$”-ből „$n+1=n+2$” következik).",
"Nem muszáj $1$-től kezdeni: ha az állítás $n\\ge4$-re szól, a kezdőlépés $n=4$."
]
}
},
"kombinatorika": {
"Ismétlés nélküli permutáció": {
"m": "Az első helyre $n$ elem közül választhatsz, a másodikra már csak $n-1$ közül, és így tovább – a lehetőségek összeszorzódnak (szorzási szabály).",
"j": [
"$0!=1$, mert $0$ elemet pontosan egyféleképpen lehet sorba rakni; ezzel a megállapodással a képletek $k=0$-ra és $k=n$-re is működnek.",
"Kerek asztalnál (ha csak az számít, ki kinek a szomszédja) $(n-1)!$ az ültetések száma: egy embert rögzítünk, a többieket hozzá képest rakjuk sorba."
]
},
"Ismétléses permutáció": {
"m": "Tegyél úgy, mintha minden elem különböző lenne: ez $n!$ sorrend. Csakhogy egy egyforma csoport elemeit egymás között felcserélve ugyanazt a sorrendet kapod, tehát minden sorrendet $k_1!\\,k_2!\\cdots k_r!$-szor számoltál – ezért osztunk.",
"j": [
"Ilyen az is, amikor rácson csak jobbra és felfelé lépve jutsz el egyik sarokból a szemköztibe: 3 jobbra és 2 felfelé lépésnél $\\frac{5!}{3!\\,2!}=10$ útvonal van."
]
},
"Ismétlés nélküli variáció": {
"m": "Ugyanaz a szorzási szabály, mint a permutációnál, csak $k$ hely után megállsz: $n\\cdot(n-1)\\cdots(n-k+1)$ – ez éppen $k$ tényező.",
"j": [
"$k=n$ esetén permutációt kapsz: $V_n^n=n!$."
]
},
"Ismétléses variáció": {
"m": "Minden helyre egymástól függetlenül választasz $n$ lehetőség közül, és $k$ hely van: $n\\cdot n\\cdots n=n^k$.",
"j": [
"Az alap az, amiből választasz, a kitevő a helyek száma: $n$ betűből $k$ hosszú szó $n^k$-féle, nem $k^n$."
]
},
"Ismétlés nélküli kombináció": {
"m": "Válaszd ki a $k$ elemet sorrenddel ($V_n^k$-féleképpen), majd vedd figyelembe, hogy ugyanazt a $k$ elemet $k!$-féle sorrendben választhattad – így $\\binom nk=\\frac{V_n^k}{k!}$.",
"j": [
"Gyors számolás: $\\binom{10}3=\\frac{10\\cdot9\\cdot8}{3\\cdot2\\cdot1}=120$ – a számlálóban $k$ tényező lefelé, a nevezőben $k!$."
]
},
"Komplementer-módszer": {
"j": [
"A „legalább egy”, „legalább kettő” típusú kérdéseknél gondolj először erre."
]
}
},
"binomialis-tetel": {
"Binomiális tétel": {
"j": [
"Minden tagban a kitevők összege $n$; $a$ kitevője lépésenként csökken, $b$-é nő. A kifejtésnek $n+1$ tagja van.",
"$(a-b)^n$ esetén a tagok előjele váltakozik ($b$ helyére $-b$ kerül)."
]
},
"A $(k+1)$-edik tag": {
"p": "$(x+2)^6$ 3. tagja ($k=2$): $\\binom62x^4\\cdot2^2=15\\cdot4\\,x^4=60x^4$.",
"j": [
"Ha egy adott hatvány (pl. $x^4$) együtthatóját keresed, írd fel az általános tagot, és a kitevőből határozd meg $k$-t."
]
},
"Pascal-háromszög": {
"m": "Az $n$-edik sor számai éppen $(a+b)^n$ együtthatói: $1$; $1\\ 1$; $1\\ 2\\ 1$; $1\\ 3\\ 3\\ 1$; $1\\ 4\\ 6\\ 4\\ 1$; … Így kis $n$-re képlet nélkül is felírhatod a kifejtést."
},
"Tulajdonságok": {
"m": "Mindegyik mögött kombinatorikai ok van. Szimmetria: $k$ elem kiválasztása ugyanaz, mint a kimaradó $n-k$ elem kiválasztása. Sorösszeg: egy $n$ elemű halmaznak $2^n$ részhalmaza van (minden elem benne van vagy nincs), és $\\binom nk$ közülük a $k$ eleműek. Összegzés: jelöljünk ki egy elemet az $n+1$ közül – a $k+1$ elemű részhalmazok vagy tartalmazzák ($\\binom nk$ ilyen van), vagy nem ($\\binom n{k+1}$).",
"j": [
"A sorösszeg a tétel $(1+1)^n=2^n$, a váltakozó összeg az $(1-1)^n=0$ esete."
]
}
},
"grafok": {
"Gráf, pont, él, fokszám": {
"p": "Egy osztály barátságai: a tanulók a pontok, két tanuló között él van, ha barátok; egy tanuló fokszáma a barátai száma.",
"j": [
"A gráfot nem a rajz határozza meg, hanem az, hogy mely pontok között van él – ugyanaz a gráf sokféleképpen lerajzolható."
]
},
"Hurokél, többszörös él, egyszerű gráf": {
"j": [
"Egyszerű $n$ pontú gráfban egy pont fokszáma legfeljebb $n-1$."
]
},
"Séta, körséta, út, kör": {
"m": "A séta a legmegengedőbb (pont és él is ismétlődhet), az út a legszigorúbb (pont sem ismétlődhet). A kör „zárt út”: visszaérsz a kiindulópontba, de közben egyetlen pontot sem érintesz kétszer.",
"p": "Az $A$–$B$–$C$–$A$–$D$ bejárás séta, de nem út ($A$ kétszer szerepel); az $A$–$B$–$C$–$D$ út; az $A$–$B$–$C$–$A$ kör."
},
"Összefüggő gráf": {
"m": "Szemléletesen: a gráf „egy darabból áll”. Ha nem összefüggő, részekre (komponensekre) esik, amelyek között nincs él.",
"j": [
"Egy $n$ pontú összefüggő gráfnak legalább $n-1$ éle van."
]
},
"Teljes gráf": {
"m": "Minden pont mindegyik másikkal össze van kötve, tehát minden pont foka $n-1$. A fokszámok összege $n(n-1)$, és mivel így minden élt kétszer számoltunk, az élszám $\\frac{n(n-1)}2$."
},
"Fa": {
"m": "A fa a „legtakarékosabb” összefüggő gráf: bármely élét elhagyva szétesik, bármely új élt hozzávéve kör keletkezik. Bármely két pontja között pontosan egy út vezet.",
"j": [
"Minden legalább 2 pontú fának van legalább két elsőfokú pontja (levele).",
"Ha egy összefüggő gráfnak $n$ pontja és $n-1$ éle van, akkor fa."
]
},
"Komplementer gráf": {
"m": "Ha $G$-nek $n$ pontja és $e$ éle van, komplementerének $\\binom n2-e$ éle van, és egy $d$ fokú pont foka a komplementerben $n-1-d$.",
"p": "Egy 5 pontú, 4 élű gráf komplementerének $10-4=6$ éle van."
},
"Izomorf gráfok": {
"m": "Két izomorf gráf ugyanaz a gráf, csak másképp lerajzolva. Izomorfiához szükséges (de nem elégséges), hogy egyezzen a pontok és az élek száma, valamint a fokszámok sorozata.",
"j": [
"Ha a fokszámsorozat eltér, a gráfok biztosan nem izomorfak – ez a leggyorsabb cáfolat."
]
},
"Fokszámösszeg tétele": {
"m": "Minden élnek két vége van, és mindkét vég egy-egy pont fokszámába számít bele – így a fokszámok összeadásakor minden élt pontosan kétszer számolunk.",
"j": [
"Ezért nincs olyan gráf, amelynek fokszámai $3;3;2;1$: az összeg $9$, páratlan.",
"Egyszerű gráfban mindig van két azonos fokú pont (skatulyaelv: a $0$ és az $n-1$ fok nem fordulhat elő egyszerre)."
]
}
},
"arany-szazalek": {
"Műveleti azonosságok": {
"p": "$25\\cdot37\\cdot4=(25\\cdot4)\\cdot37=3700$; $98\\cdot7=(100-2)\\cdot7=686$.",
"j": [
"A kivonás és az osztás nem felcserélhető és nem csoportosítható: $8-(3-1)\\ne(8-3)-1$.",
"Számológéppel: a gép tartja a műveleti sorrendet, ezért a tört számlálóját és nevezőjét tedd zárójelbe. $\\frac{12+18}{4+6}$ helyesen $(12+18):(4+6)=3$; zárójel nélkül a gép $12+\\frac{18}4+6=22{,}5$-öt számol. Előre becsüld meg, nagyjából mennyi jön ki."
]
},
"Egyenes arányosság": {
"m": "Ha az egyik mennyiség kétszeresére (háromszorosára…) nő, a másik is kétszeresére (háromszorosára…) nő. A $k$ azt mutatja meg, mennyi $y$ jut egységnyi $x$-re (pl. az egységár).",
"j": [
"Nem elég, hogy „mindkettő nő”: $y=x+5$ esetén mindkettő nő, mégsem egyenesen arányosak (a grafikon nem megy át az origón)."
]
},
"Fordított arányosság": {
"m": "Ha az egyik mennyiség kétszeresére nő, a másik a felére csökken. Tipikus helyzet: ugyanazt a munkát több munkás rövidebb idő alatt végzi el – itt $k$ az összes munka."
},
"Százalék": {
"m": "A $p\\%$ azt jelenti: „az alap $p$ századrésze”. Mindig tisztázd, mihez viszonyítasz – az alap az a mennyiség, amely a $100\\%$.",
"p": "Ha 24 fő a létszám $30\\%$-a, akkor az alap $A=\\frac{24}{0{,}3}=80$ fő.",
"j": [
"Egy szám $p\\%$-a ugyanannyi, mint $p$-nek a szám-százaléka: az $50$ $8\\%$-a $=$ a $8$ $50\\%$-a $=4$."
]
},
"Változás szorzóval": {
"m": "A szorzó azt mondja meg, hányszorosára változik a mennyiség: $20\\%$-os emelés után az eredeti $120\\%$-a lesz, ez $1{,}2$-szeres.",
"j": [
"Visszafelé osztunk: ha az emelés utáni ár $6000$ Ft és az emelés $20\\%$ volt, az eredeti ár $\\frac{6000}{1{,}2}=5000$ Ft (és nem $6000\\cdot0{,}8$)."
]
},
"Százalékpont": {
"p": "Ha egy párt támogatottsága $20\\%$-ról $30\\%$-ra nő, az $10$ százalékpontos, de $50\\%$-os növekedés.",
"j": [
"A százalékpont kivonással, a százalékos változás osztással (a régi értékhez viszonyítva) jön ki."
]
}
},
"oszthatosag": {
"Osztó, többszörös": {
"m": "Az $a\\mid b$ egy állítás (igaz vagy hamis), nem művelet: $3\\mid12$ igaz, a $\\frac{12}3$ viszont egy szám.",
"j": [
"Minden egész osztója a $0$-nak ($0=0\\cdot a$), de a $0$ csak a $0$-nak osztója.",
"Ha $a\\mid b$ és $a\\mid c$, akkor $a\\mid b+c$ és $a\\mid b-c$ – bizonyításoknál ezt használod a legtöbbször."
]
},
"Prímszám, összetett szám": {
"m": "Az $1$-et azért nem tekintjük prímnek, mert akkor a prímtényezős felbontás nem lenne egyértelmű: $6=2\\cdot3=1\\cdot2\\cdot3=1\\cdot1\\cdot2\\cdot3=\\dots$",
"j": [
"Elég a $\\sqrt n$-nél nem nagyobb prímekkel kipróbálni, hogy $n$ osztható-e velük: ha egyikkel sem, akkor $n$ prím. Pl. $97$ nem osztható $2$-vel, $3$-mal, $5$-tel, $7$-tel, tehát prím.",
"A $2$ az egyetlen páros prím."
]
},
"Számelmélet alaptétele (emelt)": {
"m": "Az „egyértelmű” a lényeg: akárhogyan bontod tényezőkre, ugyanazokat a prímeket kapod ugyanannyiszor. Ezért lehet a prímtényezős alakból leolvasni az osztókat, az lnko-t és az lkkt-t.",
"p": "$84=2^2\\cdot3\\cdot7$ – akár a $4\\cdot21$, akár a $6\\cdot14$ szorzatból indulsz."
},
"Legnagyobb közös osztó, legkisebb közös többszörös": {
"m": "A közös osztóban egy prím csak annyiszor lehet, ahányszor mindkét számban megvan – ezért a kisebbik kitevő. A közös többszörösben minden prímnek annyiszor kell szerepelnie, hogy mindkét számot „lefedje” – ezért a nagyobbik kitevő.",
"p": "$72=2^3\\cdot3^2$, $60=2^2\\cdot3\\cdot5$: $(72;60)=2^2\\cdot3=12$, $[72;60]=2^3\\cdot3^2\\cdot5=360$.",
"j": [
"Prímtényezők nélkül is megy: $(a;b)=(b;a-b)$, tehát a nagyobbikból a kisebbiket ismételten levonva (euklideszi algoritmus) is eljutsz az lnko-hoz."
]
},
"Relatív prímek": {
"m": "A relatív prím a két számra együtt vonatkozik, egyiknek sem kell prímnek lennie: $8=2^3$ és $15=3\\cdot5$ nem prímek, de nincs közös prímtényezőjük.",
"j": [
"Miért kell a relatív prím feltétel? $4\\mid12$ és $6\\mid12$, mégis $24\\nmid12$ – mert $4$ és $6$ nem relatív prímek. Ezért a $12$-vel való oszthatóságot $3\\cdot4$-re bontva vizsgáljuk, nem $2\\cdot6$-ra.",
"Két szomszédos egész szám mindig relatív prím."
]
},
"Oszthatósági szabályok": {
"m": "Az ok a helyiértékekben van: a $10$ osztható $2$-vel és $5$-tel, ezért csak az utolsó jegy számít; a $100$ osztható $4$-gyel, ezért az utolsó két jegy. A $10$, $100$, $1000$, … mind $1$ maradékot ad $9$-cel (és $3$-mal) osztva, ezért a szám ugyanannyi maradékot ad, mint a számjegyösszege.",
"j": [
"A $9$-es szabály a maradékot is megadja: $5824$ jegyeinek összege $19$, ez $9$-cel osztva $1$ maradékot ad, tehát $5824$ is.",
"$11$-gyel: a jegyek jobbról vett váltakozó összege ($+,-,+,\\dots$) osztható $11$-gyel. Pl. $918\\,082$: $2-8+0-8+1-9=-22$, tehát osztható."
]
},
"Pozitív osztók száma (emelt)": {
"j": [
"Egy szám osztóinak száma pontosan akkor páratlan, ha négyzetszám: az osztók párba állíthatók ($d\\leftrightarrow\\frac nd$), és csak $\\sqrt n$-nek nincs párja."
]
},
"Végtelen sok prímszám van (emelt)": {
"m": "Bizonyítás (indirekt): tegyük fel, hogy csak véges sok prím van: $p_1,p_2,\\dots,p_n$. Legyen $N=p_1p_2\\cdots p_n+1$. Mivel $N>1$, van prímosztója. A felsorolt prímek mindegyikével osztva viszont $N$ maradéka $1$, tehát egyik sem osztója. Így $N$ prímosztója nincs a listán – ez ellentmondás.",
"p": "Az $N$ maga nem feltétlenül prím: $2\\cdot3\\cdot5\\cdot7\\cdot11\\cdot13+1=30\\,031=59\\cdot509$, de az $59$ és az $509$ valóban új prím."
}
},
"szamrendszerek": {
"Helyiértékes írásmód": {
"m": "A 10-es rendszerben megszoktad, hogy $10$ egyes $=1$ tízes. $n$ alapban $n$ darab egységből lesz egy következő helyiérték – ezért nem lehet $n$ vagy annál nagyobb számjegy.",
"j": [
"$10$-nél nagyobb alapnál betűket használunk: a 16-os rendszerben $A=10,\\dots,F=15$.",
"$n$ alapban egy szám pontosan akkor osztható $n$-nel, ha az utolsó jegye $0$ – ahogy 10-esben a 10-zel."
]
},
"Átváltás 10-esbe": {
"j": [
"Gyorsabban (Horner-módszer): balról haladva az eddigi eredményt szorozd $n$-nel, és add hozzá a következő jegyet. $2304_5$: $2\\to2\\cdot5+3=13\\to13\\cdot5+0=65\\to65\\cdot5+4=329$."
]
},
"Átváltás $n$ alapúba": {
"m": "Az első maradék az utolsó jegy (az egyesek helye), mert az első osztás azt mutatja meg, mennyi „marad ki” a teljes $n$-esekből – ezért kell alulról felfelé olvasni.",
"p": "$45$ kettes számrendszerbe: $45:2=22$, maradék $1$; $22:2=11$, m. $0$; $11:2=5$, m. $1$; $5:2=2$, m. $1$; $2:2=1$, m. $0$; $1:2=0$, m. $1$. Alulról felfelé: $45=101101_2$."
},
"Összeadás, kivonás $n$ alapban": {
"p": "$34_5+23_5$: egyesek: $4+3=7=1\\cdot5+2$ → leírod a $2$-t, viszel $1$-et; ötösök: $3+2+1=6=1\\cdot5+1$ → leírod az $1$-et, viszel $1$-et. Eredmény: $112_5$ (ellenőrzés: $19+13=32=25+5+2$)."
}
},
"szamhalmazok": {
"Számhalmazok": {
"j": [
"Egy szám több halmazba is beletartozik: a $-3$ egész, racionális és valós is."
]
},
"Racionális szám": {
"m": "Miért szakaszos a tizedestört? Írásbeli osztásnál $q$-val osztva csak $0,1,\\dots,q-1$ maradék lehet, ezért legfeljebb $q$ lépés után egy maradék megismétlődik – onnantól a jegyek is ismétlődnek.",
"p": "$x=0{,}3636\\dots$ esetén $100x-x=36$, tehát $x=\\frac{36}{99}=\\frac4{11}$.",
"j": [
"Egy racionális számnak végtelen sok tört alakja van ($\\frac12=\\frac24=\\frac36$), de csak egy egyszerűsíthetetlen (pozitív nevezővel)."
]
},
"Irracionális szám": {
},
"Mikor irracionális $\\sqrt n$? (emelt)": {
"p": "$\\sqrt{49}=7$ racionális; $\\sqrt{50}=5\\sqrt2$ irracionális, mert $50$ nem négyzetszám.",
"j": [
"A bizonyítás ugyanaz, mint $\\sqrt2$-nél, a prímtényezős felbontással: egy négyzetszámban minden prím kitevője páros."
]
},
"Műveletekre zártság (emelt)": {
"j": [
"$\\mathbb{Z}$ zárt az összeadásra, a kivonásra és a szorzásra, de az osztásra nem ($1:2\\notin\\mathbb{Z}$)."
]
},
"Intervallumok": {
"m": "Számegyenesen a hozzátartozó végpontot tömör pöttyel, a kimaradót üres karikával jelöljük.",
"j": [
"A $\\infty$ nem szám, így nem lehet „benne” az intervallumban – ezért a végtelennél mindig nyílt a zárójel."
]
},
"Abszolútérték": {
"m": "Az abszolútérték „leveszi az előjelet”. A definíció $|a|=-a$ ága negatív $a$-ra pozitív számot ad: $|-5|=-(-5)=5$. Betűs kifejezésnél ezért mindig a belső kifejezés előjelét kell vizsgálni.",
"p": "$|x-3|=2$: azok a számok, amelyek a $3$-tól $2$ távolságra vannak, tehát $x=1$ vagy $x=5$.",
"j": [
"$|ab|=|a|\\cdot|b|$, de összegre csak egyenlőtlenség igaz: $|a+b|\\le|a|+|b|$ (háromszög-egyenlőtlenség)."
]
},
"Normálalak": {
"m": "A kitevő megmondja, hány helyiértékkel kell a tizedesvesszőt jobbra (pozitív $k$) vagy balra (negatív $k$) tolni.",
"j": [
"Szorzásnál a mantisszák összeszorzódnak, a kitevők összeadódnak: $(3\\cdot10^4)\\cdot(5\\cdot10^{-7})=15\\cdot10^{-3}=1{,}5\\cdot10^{-2}$ – a végén igazítsd vissza normálalakra."
]
}
},
"hatvany-gyok": {
"Pozitív egész kitevő": {
"j": [
"$(-2)^4=16$, de $-2^4=-16$: zárójel nélkül előbb hatványozunk, csak utána jön az előjel.",
"Negatív szám páros kitevőjű hatványa pozitív, páratlan kitevőjűé negatív."
]
},
"Permanencia elv (emelt)": {
"j": [
"Törtkitevőnél azért kell $a>0$, mert pl. $(-8)^{\\frac13}=-2$ lenne, de $(-8)^{\\frac26}=\\sqrt[6]{64}=2$ – pedig $\\frac13=\\frac26$."
]
},
"Hatványozás azonosságai": {
"m": "Mindegyik a definícióból „kiszámolható”: $a^2\\cdot a^3=(a\\cdot a)\\cdot(a\\cdot a\\cdot a)=a^5$ – a tényezők száma összeadódik; a szorzás asszociativitása miatt általában is $n$ darab $a$ szorozva $m$ darab $a$-val $n+m$ darab $a$ szorzata.",
"j": [
"Közös alapra hozás: $4^x=2^{2x}$, $\\frac18=2^{-3}$, $\\sqrt2=2^{\\frac12}$."
]
},
"$n$-edik gyök": {
"m": "Páros gyökkitevőnél azért kell $a\\ge0$, mert minden valós szám páros hatványa nemnegatív; és mivel pozitív $a$-hoz két ilyen szám is tartozik ($\\pm$), a gyök ezek közül a nemnegatívat jelenti.",
"p": "$\\sqrt[3]{-27}=-3$, mert $(-3)^3=-27$; $\\sqrt[4]{-16}$ nincs értelmezve; $\\sqrt9=3$ (és nem $\\pm3$).",
"j": [
"Az $x^2=9$ egyenletnek két megoldása van ($\\pm3$), a $\\sqrt9$ viszont egyetlen szám: $3$."
]
},
"Négyzetgyök azonosságai": {
"j": [
"Gyöktelenítés: $\\frac1{\\sqrt3}=\\frac{\\sqrt3}3$; $\\frac1{\\sqrt5-\\sqrt2}=\\frac{\\sqrt5+\\sqrt2}3$ – bővítés úgy, hogy $(\\sqrt5-\\sqrt2)(\\sqrt5+\\sqrt2)=3$ legyen a nevező.",
"Bevitel a gyökjel alá és kihozatal: $3\\sqrt2=\\sqrt{18}$, $\\sqrt{75}=5\\sqrt3$."
]
},
"Gyökvonás azonosságai (emelt)": {
"m": "Legegyszerűbb, ha minden gyököt törtkitevőként írsz ($\\sqrt[n]a=a^{\\frac1n}$), és onnan a hatványozás azonosságai mindent elintéznek: $\\sqrt[k]{\\sqrt[n]a}=\\left(a^{\\frac1n}\\right)^{\\frac1k}=a^{\\frac1{nk}}$.",
"p": "$\\sqrt[3]{4}\\cdot\\sqrt[6]{2}=2^{\\frac23}\\cdot2^{\\frac16}=2^{\\frac56}=\\sqrt[6]{32}$."
},
"Irracionális kitevő (emelt)": {
"m": "Ugyanaz az ötlet, mint a tizedestörteknél: ha a kitevőt egyre pontosabban közelítjük, a hatványok is egyre közelebb kerülnek egy számhoz – ez lesz $2^{\\sqrt2}\\approx2{,}665$. Azért működik, mert $a>1$ esetén $a^x$ szigorúan nő, így az alsó közelítések hatványai alulról, a felsőké felülről szorítják közre az értéket."
}
},
"logaritmus": {
"Definíció": {
"p": "$\\log_3\\frac19=-2$, mert $3^{-2}=\\frac19$; $\\log_4 2=\\frac12$, mert $4^{\\frac12}=2$.",
"j": [
"Miért $a\\ne1$? Mert az $1$ minden hatványa $1$, így pl. $\\log_1 5$-höz nem lenne kitevő. Miért $b>0$? Mert $a^x$ mindig pozitív.",
"Visszafelé is igaz: $\\log_a(a^x)=x$ – a logaritmus és a hatványozás „kioltja” egymást."
]
},
"Jelölések": {
"j": [
"A számológépen általában csak $\\lg$ (log) és $\\ln$ gomb van – más alapú logaritmust áttéréssel számolsz."
]
},
"Azonosságok (emelt)": {
"m": "Bizonyítás (szorzatra): a definíció szerint $x=a^{\\log_ax}$ és $y=a^{\\log_ay}$, így $xy=a^{\\log_ax}\\cdot a^{\\log_ay}=a^{\\log_ax+\\log_ay}$. Másrészt $xy=a^{\\log_a(xy)}$. Az $a^t$ függvény kölcsönösen egyértelmű (szigorúan monoton), ezért a kitevők egyenlők: $\\log_a(xy)=\\log_ax+\\log_ay$. Ugyanígy bizonyítod a hányadosra; a hatványnál $x^k=\\left(a^{\\log_ax}\\right)^k=a^{k\\log_ax}$.",
"j": [
"Összegre nincs azonosság: $\\log_a(x+y)\\ne\\log_ax+\\log_ay$.",
"Páros kitevőnél vigyázz: ha $x$ negatív is lehet, akkor $\\log_a x^2=2\\log_a|x|$."
]
},
"Áttérés más alapra (emelt)": {
"m": "Bizonyítás: $b=a^{\\log_ab}$; vedd mindkét oldal $c$ alapú logaritmusát: $\\log_cb=\\log_ab\\cdot\\log_ca$.",
"j": [
"Következmény: $\\log_ab=\\frac1{\\log_ba}$, pl. $\\log_8 2=\\frac1{\\log_2 8}=\\frac13$."
]
},
"Speciális értékek": {
"m": "Ezek közvetlenül a definícióból jönnek: $a^0=1$, ezért $\\log_a1=0$; $a^1=a$, ezért $\\log_aa=1$.",
"j": [
"Ha $a>1$: $0<b<1$ esetén $\\log_ab<0$, $b>1$ esetén $\\log_ab>0$."
]
}
},
"algebrai-kifejezesek": {
"Polinom (emelt)": {
"p": "$p(x)=-2x^3+x-5$: foka $3$, főegyütthatója $-2$, konstans tagja $-5$, az $x^2$-es tag együtthatója $0$.",
"j": [
"Ha $p(c)=0$, akkor $p(x)$ osztható $(x-c)$-vel – a gyökből tényezőt kapsz.",
"Polinomok szorzatának foka a fokszámok összege."
]
},
"Nevezetes azonosságok": {
"m": "$(a+b)^2$ egy $a+b$ oldalú négyzet területe: két négyzetre ($a^2$ és $b^2$) és két $a\\times b$-s téglalapra bontható – innen a $2ab$ tag, amelyet a leggyakrabban kifelejtenek.",
"j": [
"Visszafelé is használd (szorzattá alakítás): $x^2-6x+9=(x-3)^2$, $9x^2-4=(3x-2)(3x+2)$.",
"Fejszámolás: $49\\cdot51=(50-1)(50+1)=2499$."
]
},
"További azonosságok": {
"m": "Az $a^3\\pm b^3$ felbontásnál az első tényezőben ugyanaz az előjel áll, mint az eredetiben; a második tényező középső tagja ellentétes előjelű, és ez a tényező valós számokkal tovább nem bontható.",
"j": [
"Az $(a+b)^3$ együtthatói $1;3;3;1$ – a Pascal-háromszög 3. sora."
]
},
"$a^n-b^n$ (emelt)": {
"m": "Ha beszorzod, a második tényező tagjai párosával kiejtik egymást, és csak $a^n$ és $-b^n$ marad."
},
"$a^{2n+1}+b^{2n+1}$ (emelt)": {
"j": [
"Egész $a$, $b$ esetén $a+b\\mid a^{2n+1}+b^{2n+1}$: pl. $2^9+1=513$ osztható $2+1=3$-mal."
]
},
"Algebrai tört": {
"m": "Egyszerűsíteni csak szorzatból lehet, összegből nem: $\\frac{x+3}{x}\\ne3$, de $\\frac{x(x+3)}{x}=x+3$ ($x\\ne0$).",
"p": "$\\frac{x^2-9}{x^2+3x}=\\frac{(x-3)(x+3)}{x(x+3)}=\\frac{x-3}x$, kikötés: $x\\ne0$ és $x\\ne-3$ – a kikötést mindig az eredeti nevezőből írd fel!"
}
},
"egyenlet-alapok": {
"Alaphalmaz, megoldáshalmaz": {
"p": "$2x=3$ megoldáshalmaza $\\mathbb{Z}$-n üres, $\\mathbb{R}$-en $\\{1{,}5\\}$ – ugyanaz az egyenlet, más alaphalmaz, más eredmény."
},
"Értelmezési tartomány (ÉT)": {
"p": "$\\sqrt{x-2}+\\frac1{x-5}=\\lg(8-x)$: $x\\ge2$, $x\\ne5$ és $x<8$, tehát az ÉT: $[2;5[\\,\\cup\\,]5;8[$."
},
"Ekvivalens átalakítás": {
"m": "Mint egy mérleg: ha mindkét serpenyőbe ugyanazt teszed, vagy mindkettő tartalmát ugyanannyiszorosára változtatod, az egyensúly megmarad – és a lépés visszafelé is elvégezhető, ezért megoldást sem nyersz, sem vesztesz.",
"j": [
"Nullával szorozni nem ekvivalens: $0=0$ minden $x$-re igaz lenne."
]
},
"Következményegyenlet": {
"m": "Négyzetre emeléskor $A=B$-ből $A^2=B^2$ lesz, ami azt jelenti: $A=B$ vagy $A=-B$ – a második esetből jönnek a hamis gyökök.",
"p": "$\\sqrt{x}=-2$-nek nincs megoldása, négyzetre emelve mégis $x=4$ jön ki – ez hamis gyök, mert $\\sqrt4=2\\ne-2$."
},
"Új ismeretlen": {
"j": [
"Mindig írd fel, milyen értéket vehet fel az új ismeretlen ($t=2^x>0$, $t=\\sin x\\in[-1;1]$, $t=x^2\\ge0$) – így azonnal kiszűröd a használhatatlan megoldásokat."
]
},
"ÉK-vizsgálat": {
"p": "$\\sqrt{x-1}+(x-1)^2=0$: mindkét tag nemnegatív, ezért mindkettő $0$, tehát $x=1$. A $\\sin x=2$ egyenletnek nincs megoldása, mert $|\\sin x|\\le1$."
}
},
"linearis": {
"Elsőfokú egyenlet": {
"p": "$2(x-1)=2x-2$ azonosság (minden szám megoldás), $2x+1=2x+3$ ellentmondás (nincs megoldás) – rendezés után $0\\cdot x=0$, illetve $0\\cdot x=2$ marad."
},
"Behelyettesítő módszer": {
"p": "$y=2x-1$ és $3x+y=9$: $3x+(2x-1)=9$, így $x=2$ és $y=3$.",
"j": [
"Akkor kényelmes, ha valamelyik ismeretlen együtthatója $1$ vagy $-1$."
]
},
"Egyenlő együtthatók módszere": {
"p": "$2x+3y=12$ és $5x-3y=9$: összeadva $7x=21$, így $x=3$ és $y=2$."
},
"Grafikus megoldás": {
"m": "Egy egyenlet egy egyenes, amelynek minden pontja kielégíti az egyenletet; a rendszer megoldása az a pont, amely mindkét egyenletet kielégíti, vagyis mindkét egyenesen rajta van.",
"j": [
"Rendezd mindkettőt $y=mx+b$ alakra: egyenlő meredekség, különböző $b$ → párhuzamosak (nincs megoldás); egyenlő $m$ és $b$ → egybeesnek (végtelen sok megoldás)."
]
},
"Paraméter (emelt)": {
"p": "$(a-2)x=a^2-4$: ha $a\\ne2$, akkor $x=a+2$; ha $a=2$, akkor $0\\cdot x=0$, és minden $x$ megoldás.",
"j": [
"A veszélyes eset mindig az, amikor paraméteres kifejezéssel osztanál – azt az értéket külön vizsgáld."
]
}
},
"masodfoku": {
"Általános alak": {
"j": [
"Ha $a=0$, az egyenlet elsőfokú – paraméteres feladatban ezt külön esetként kell vizsgálni.",
"Hiányos alakok képlet nélkül: $x^2-5x=0\\Rightarrow x(x-5)=0$; $x^2-9=0\\Rightarrow x=\\pm3$."
]
},
"Diszkrimináns": {
"m": "A megoldóképletben $\\sqrt D$ áll: negatív számból nem vonhatsz gyököt (nincs valós gyök), $D=0$-nál a $\\pm$ ugyanazt adja (egy gyök), $D>0$-nál két különböző értéket. Grafikusan: a parabola $D>0$-nál két pontban metszi, $D=0$-nál érinti az $x$ tengelyt, $D<0$-nál nem éri el.",
"j": [
"Ha $a$ és $c$ ellentétes előjelű, akkor $D=b^2-4ac>0$ biztosan – két gyök van."
]
},
"Megoldóképlet": {
"m": "Levezetés (szóbeli): osszuk el $a$-val ($a\\ne0$): $x^2+\\frac bax+\\frac ca=0$. Teljes négyzetté alakítva $\\left(x+\\frac b{2a}\\right)^2-\\frac{b^2}{4a^2}+\\frac ca=0$, azaz $\\left(x+\\frac b{2a}\\right)^2=\\frac{b^2-4ac}{4a^2}$. Ha $b^2-4ac<0$, a jobb oldal negatív, a bal nemnegatív – nincs valós megoldás. Ha $b^2-4ac\\ge0$, gyököt vonva $x+\\frac b{2a}=\\pm\\frac{\\sqrt{b^2-4ac}}{2a}$ (az $|2a|$ helyett írhatunk $2a$-t, mert a $\\pm$ miatt mindegy), és ebből adódik a képlet.",
"j": [
"$-\\frac b{2a}$ a két gyök átlaga – ez a parabola tengelye (a csúcspont első koordinátája)."
]
},
"Gyöktényezős alak": {
"m": "Egy szorzat pontosan akkor $0$, ha valamelyik tényezője $0$ – ezért olvashatók le belőle a gyökök. Visszafelé: ha ismered a gyököket, felírhatod az egyenletet.",
"p": "Melyik egyenlet gyökei a $2$ és a $-5$? $(x-2)(x+5)=x^2+3x-10=0$.",
"j": [
"Egyszerűsítéshez is jó: $\\frac{x^2-5x+6}{x-2}=\\frac{(x-2)(x-3)}{x-2}=x-3$ ($x\\ne2$)."
]
},
"Viète-formulák (emelt)": {
"m": "A gyöktényezős alakot kibontva $a(x-x_1)(x-x_2)=ax^2-a(x_1+x_2)x+ax_1x_2$; ezt $ax^2+bx+c$-vel összevetve adódik mindkét képlet. Másik út: a megoldóképlet két gyökét összeadva a gyökös tagok kiesnek: $\\frac{-2b}{2a}=-\\frac ba$; összeszorozva $\\frac{b^2-(b^2-4ac)}{4a^2}=\\frac ca$.",
"j": [
"A gyökök kiszámolása nélkül dönthetsz az előjelükről: ha $\\frac ca<0$, a gyökök ellentétes előjelűek."
]
},
"Teljes négyzetté alakítás": {
"m": "A cél, hogy $x$ csak egy helyen szerepeljen. $x^2+px$ éppen $\\left(x+\\frac p2\\right)^2$ kifejtésének eleje, csak a $\\frac{p^2}4$ hiányzik – ezt hozzáadjuk és le is vonjuk.",
"j": [
"Ha $x^2$ együtthatója nem $1$, előbb emeld ki: $2x^2+8x+1=2(x^2+4x)+1=2(x+2)^2-7$."
]
},
"Másodfokú egyenletrendszer (emelt)": {
"p": "$x^2+y=7$ és $y-x=1$: a másodikból $y=x+1$, ezt az elsőbe írva $x^2+x-6=0$, tehát $x=2$ vagy $x=-3$. A megoldások: $(2;3)$ és $(-3;-2)$.",
"j": [
"A megoldás számpár: minden kapott $x$-hez számold ki a hozzá tartozó $y$-t is, és mindkét egyenletben ellenőrizd."
]
}
},
"magasabb-gyokos": {
"Új ismeretlen bevezetése": {
"j": [
"Írd fel előre, milyen értéket vehet fel $t$: $t=x^2$ esetén $t\\ge0$, így a negatív $t$ megoldások nem adnak $x$-et."
]
},
"Négyzetgyökös egyenlet": {
"m": "A második feltétel ($g(x)\\ge0$) azért kell, mert négyzetre emeléskor a $\\sqrt{f(x)}=-g(x)$ egyenlet megoldásai is „bekerülnek”. Ha ezt előre kikötöd, a hamis gyököket azonnal kiszűrheted – ellenőrizni akkor is érdemes.",
"j": [
"Két gyökös tagnál: az egyiket különítsd el, emelj négyzetre, majd a megmaradó gyököt különítsd el, és emelj újra négyzetre."
]
},
"Abszolútértékes egyenlet": {
"m": "Az abszolútérték ott „vált”, ahol a belseje $0$ (töréspont). A töréspontok a számegyenest intervallumokra bontják, és mindegyiken elhagyható az abszolútérték-jel (előjelváltással vagy anélkül).",
"j": [
"$|f(x)|=c$: ha $c<0$, nincs megoldás; ha $c\\ge0$, akkor $f(x)=c$ vagy $f(x)=-c$.",
"$|f(x)|=|g(x)|\\iff f(x)=g(x)$ vagy $f(x)=-g(x)$."
]
},
"Másodfokúra visszavezethető egyenletrendszer (emelt)": {
"p": "$x+y+xy=11$ és $xy(x+y)=30$: $s+p=11$, $sp=30$, ezért $s=5$, $p=6$ vagy $s=6$, $p=5$. Az első eset: $t^2-5t+6=0$, ebből $(2;3)$ és $(3;2)$; a második: $t^2-6t+5=0$, ebből $(1;5)$ és $(5;1)$.",
"j": [
"Ha $s^2-4p<0$, az adott $s$, $p$ párhoz nincs valós megoldás."
]
}
},
"exp-log-egyenletek": {
"Azonos alap": {
"m": "Mivel $a^x$ szigorúan monoton, különböző kitevőkhöz különböző értékek tartoznak – ezért ha két azonos alapú hatvány egyenlő, a kitevőknek is egyenlőknek kell lenniük.",
"p": "$8^x=\\frac14$: $2^{3x}=2^{-2}$, tehát $3x=-2$, $x=-\\frac23$."
},
"Logaritmálás": {
"j": [
"Bármelyik alapú logaritmust veheted mindkét oldalon (a $\\lg$ a legkényelmesebb), de csak pozitív kifejezés logaritmusa értelmezett.",
"Két különböző alap: $2^x=3^{x-1}$ → $x\\lg2=(x-1)\\lg3$ → $x=\\frac{\\lg3}{\\lg3-\\lg2}\\approx2{,}71$."
]
},
"Logaritmusos egyenlet kikötései": {
"p": "$\\lg x+\\lg(x-3)=1$: kikötés $x>3$. $\\lg\\big(x(x-3)\\big)=1$ → $x^2-3x-10=0$ → $x=5$ vagy $x=-2$; a $-2$ nem felel meg a kikötésnek, tehát $x=5$.",
"j": [
"Az azonosságok bővíthetik az értelmezési tartományt: $\\lg x+\\lg(x-3)$ csak $x>3$-ra értelmes, $\\lg\\big(x(x-3)\\big)$ már $x<0$-ra is – ezért a kikötést az eredeti egyenletből írd fel."
]
},
"Exponenciális folyamat": {
"m": "Egyenlő időközönként ugyanannyiszorosára változik a mennyiség (nem ugyanannyival, mint a lineáris növekedésnél). $q>1$: növekedés, $0<q<1$: csökkenés.",
"j": [
"Az ismeretlen időt logaritmussal számolod: évi $5\\%$-os növekedésnél mikor duplázódik? $1{,}05^t=2$, $t=\\frac{\\lg2}{\\lg1{,}05}\\approx14{,}2$ év."
]
}
},
"trig-egyenletek": {
"$\\sin x=a$ ($|a|\\le1$)": {
"m": "Egységkörön: az $y=a$ vízszintes egyenes két pontban metszi a kört – az egyik $\\alpha$, a másik ennek az $y$ tengelyre vett tükörképe, $\\pi-\\alpha$. Mindkettőhöz hozzáadjuk a teljes körbefordulásokat ($2k\\pi$).",
"j": [
"$|a|>1$ esetén nincs megoldás. $a=\\pm1$ vagy $a=0$ esetén a két ág összeolvad: $\\sin x=1\\Rightarrow x=\\frac\\pi2+2k\\pi$; $\\sin x=0\\Rightarrow x=k\\pi$."
]
},
"$\\cos x=a$ ($|a|\\le1$)": {
"m": "Egységkörön az $x=a$ függőleges egyenes metszi a kört; a két metszéspont egymás tükörképe az $x$ tengelyre, ezért a szögek $\\alpha$ és $-\\alpha$."
},
"$\\mathrm{tg}\\,x=a$": {
"m": "A tangens minden valós értéket felvesz, ezért itt nincs feltétel $a$-ra. Az egységkörön a két megoldás egymással átellenes pont ($\\alpha$ és $\\alpha+\\pi$), ezért elég egy ág $k\\pi$ periódussal.",
"j": [
"Kikötés: $x\\ne\\frac\\pi2+k\\pi$, mert ott a tangens nincs értelmezve."
]
},
"Hasznos azonosságok": {
"m": "A cél: egyetlen szögfüggvényre (és egyetlen szögre) hozni az egyenletet. Ha $\\sin^2x$ és $\\cos x$ szerepel, írd át $\\sin^2x=1-\\cos^2x$-szel; ha $\\sin2x$ és $\\sin x$, bontsd ki $\\sin2x$-et, és emelj ki.",
"p": "$\\sin2x=\\sin x$: $2\\sin x\\cos x-\\sin x=0$, $\\sin x\\,(2\\cos x-1)=0$, tehát $\\sin x=0$ vagy $\\cos x=\\frac12$.",
"ref": "szogfuggvenyek"
},
"Nevezetes értékek": {
"j": [
"Memóriatrükk: $\\sin\\frac\\pi6$, $\\sin\\frac\\pi4$, $\\sin\\frac\\pi3$ rendre $\\frac{\\sqrt1}2$, $\\frac{\\sqrt2}2$, $\\frac{\\sqrt3}2$; a koszinusz ugyanez fordított sorrendben."
],
"ref": "szogfuggvenyek"
}
},
"egyenlotlensegek": {
"Mérlegelv egyenlőtlenségnél": {
"m": "Miért fordul meg? $2<3$, de $(-1)$-gyel szorozva $-2>-3$: a negatív számmal szorzás a számegyenest a $0$-ra tükrözi, ezért a sorrend megfordul.",
"j": [
"Ismeretlent tartalmazó kifejezéssel ne szorozz, ha nem tudod az előjelét – vizsgálj eseteket, vagy rendezz $0$-ra és készíts előjeltáblázatot."
]
},
"Másodfokú egyenlőtlenség": {
"m": "Rajzolj vázlatot: a felfelé nyíló parabola ($a>0$) a két zérushely között a tengely alatt, azokon kívül fölötte van; a lefelé nyílónál ($a<0$) fordítva.",
"p": "$-x^2+x+6\\ge0$: zérushelyek $-2$ és $3$, a parabola lefelé nyílik, tehát $-2\\le x\\le3$.",
"j": [
"Ha $D<0$ és $a>0$: $ax^2+bx+c>0$ minden $x$-re igaz, $ax^2+bx+c<0$ soha."
]
},
"Törtes egyenlőtlenség": {
"m": "Egy tört előjele csak a számláló és a nevező előjelétől függ: pozitív, ha egyeznek, negatív, ha eltérnek. Ezért nem kell beszorozni – elég a zérushelyeket megkeresni, és intervallumonként összevetni az előjeleket.",
"j": [
"Előbb rendezz $0$-ra: $\\frac3x>1$ helyett $\\frac{3-x}x>0$."
]
},
"Exponenciális / logaritmusos": {
"p": "$\\log_{\\frac12}(x-1)>-2$: kikötés $x>1$; a függvény csökkenő, ezért a reláció fordul: $x-1<\\left(\\frac12\\right)^{-2}=4$, tehát $1<x<5$."
},
"Rendszer": {
"p": "$x>-1$, $x\\le4$ és $x\\ne2$ együtt: $]-1;2[\\,\\cup\\,]2;4]$."
}
},
"kozepertekek": {
"Középértékek ($a,b>0$)": {
"m": "Mindegyik közép a két szám közé esik, de mást őriz meg: a számtani az összeget ($a+b=A+A$), a mértani a szorzatot ($ab=G\\cdot G$), a négyzetes a négyzetösszeget, a harmonikus a reciprokok összegét.",
"p": "Az $a\\times b$-s téglalappal egyenlő területű négyzet oldala a mértani közép ($G$), az egyenlő kerületűé a számtani közép ($A$). Mivel $A\\ge G$, az egyenlő kerületű négyzet területe legalább akkora, mint a téglalapé.",
"j": [
"Több számra is értelmezzük: $n$ pozitív szám mértani közepe $\\sqrt[n]{a_1a_2\\cdots a_n}$."
]
},
"Nagyságrendi viszony": {
"m": "A legfontosabb láncszem bizonyítása: $\\frac{a+b}2-\\sqrt{ab}=\\frac{(\\sqrt a-\\sqrt b)^2}2\\ge0$, és egyenlőség csak $\\sqrt a=\\sqrt b$, azaz $a=b$ esetén van."
},
"Alkalmazás szélsőértékre": {
"j": [
"Mindig mondd ki, hogy az egyenlőség valóban elérhető (például 40 méter kerítésnél $a=b=10$ m megengedett) – különben csak felső becslésed van, nem maximumod."
]
}
},
"fuggveny-fogalom": {
"Függvény (pontos definíció)": {
"m": "A definíció két dolgot kér. „Minden”: az $A$ egyetlen eleme sem maradhat érték nélkül. „Pontosan egy”: egyetlen elemhez sem tartozhat két érték. Az viszont megengedett, hogy két különböző $x$-hez ugyanaz az érték tartozzon.",
"p": "Az „ember $\\mapsto$ születési éve” függvény (mindenkinek pontosan egy születési éve van); az „ember $\\mapsto$ testvére” nem az (lehet, hogy nincs testvére, vagy több is van).",
"j": [
"Grafikonon: egy görbe pontosan akkor függvény grafikonja, ha minden függőleges egyenes legfeljebb egyszer metszi. Az $x^2+y^2=1$ kör ezért nem függvény grafikonja."
]
},
"Értelmezési tartomány, képhalmaz, értékkészlet": {
"m": "A képhalmaz a „megengedett” értékek halmaza (a megadáskor jelöljük ki, gyakran $\\mathbb{R}$), az értékkészlet a ténylegesen felvett értékeké – ez kisebb is lehet.",
"p": "$f\\colon\\mathbb{R}\\to\\mathbb{R}$, $x\\mapsto x^2+1$: a képhalmaz $\\mathbb{R}$, az értékkészlet $[1;\\infty[$.",
"j": [
"Ha a feladat nem adja meg az ÉT-t, a legbővebb halmazt vesszük, ahol a képlet értelmes (nevező $\\ne0$, páros gyök alatt $\\ge0$, logaritmusban $>0$)."
]
},
"Helyettesítési érték": {
"p": "$f(x)=x^2-3x$: $f(2)=4-6=-2$, $f(-1)=1+3=4$, $f(a+1)=(a+1)^2-3(a+1)=a^2-a-2$.",
"j": [
"Grafikonon $f(x_0)$ az $x_0$ fölötti (vagy alatti) grafikonpont második koordinátája."
]
},
"Kölcsönösen egyértelmű (injektív) függvény": {
"m": "Az értékből „visszakövetkeztethető” a hely: ha ismered $f(x)$-et, egyértelműen tudod $x$-et is. Ezért csak ilyen függvénynek van inverze.",
"p": "Az $x\\mapsto2x+1$ kölcsönösen egyértelmű; az $x\\mapsto x^2$ nem, mert $f(-2)=f(2)=4$.",
"j": [
"Minden szigorúan monoton függvény kölcsönösen egyértelmű. Fordítva nem igaz: az $\\frac1x$ kölcsönösen egyértelmű, de az egész ÉT-jén nem monoton."
]
},
"Műveletek függvényekkel (emelt)": {
"p": "$f(x)=\\sqrt x$, $g(x)=x-2$: az $\\frac fg$ értelmezési tartománya $[0;\\infty[\\,\\setminus\\{2\\}$."
},
"Leszűkítés, kiterjesztés (emelt)": {
"m": "Leszűkítéssel akkor élünk, ha egy függvény nem kölcsönösen egyértelmű, mégis inverzre van szükség: kiválasztunk egy darabot, ahol már az.",
"j": [
"Így születik a $\\sqrt x$ (az $x^2$ inverze a $[0;\\infty[$-en), és a trigonometrikus egyenletek „alapmegoldása” is egy leszűkített függvény inverzéből jön (pl. a $\\sin x$ a $\\left[-\\frac\\pi2;\\frac\\pi2\\right]$-en)."
]
},
"Inverzfüggvény (emelt)": {
"m": "Az inverz „visszacsinálja” a függvényt: ha $f$ az $x$-et $y$-ba viszi, akkor $f^{-1}$ az $y$-t viszi vissza $x$-be. Ezért az ÉT és az értékkészlet szerepet cserél.",
"p": "$f(x)=2x+3$ inverze: $y=2x+3$-ból $x=\\frac{y-3}2$, tehát $f^{-1}(x)=\\frac{x-3}2$.",
"j": [
"Képlettel: fejezd ki $x$-et $y$-nal, majd cseréld fel a két betűt.",
"Miért tükrözés az $y=x$ egyenesre? Ha $(a;b)$ rajta van $f$ grafikonján, akkor $(b;a)$ rajta van $f^{-1}$ grafikonján – és ez a két pont egymás tükörképe az $y=x$ egyenesre."
]
},
"Összetett függvény (emelt)": {
"m": "Gondolj egy gépsorra: $x$ először a $g$ gépbe megy, és a kijövő $g(x)$ megy tovább az $f$ gépbe. Ezért $g(x)$-nek benne kell lennie $f$ értelmezési tartományában.",
"p": "$f(x)=\\sqrt x$, $g(x)=x-4$: $(f\\circ g)(x)=\\sqrt{x-4}$ (ÉT: $x\\ge4$), $(g\\circ f)(x)=\\sqrt x-4$ (ÉT: $x\\ge0$) – a kettő különbözik."
}
},
"alapfuggvenyek": {
"Lineáris: $ax+b$": {
"p": "$y=-2x+3$: az $y$ tengelyt a $3$-nál metszi, jobbra egyet lépve kettőt lép le, zérushelye $x=1{,}5$.",
"j": [
"Két pontból a meredekség: $a=\\frac{y_2-y_1}{x_2-x_1}$."
]
},
"Másodfokú: $ax^2+bx+c$": {
"m": "Minden parabola az $x^2$ grafikonjából kapható eltolással és nyújtással – a csúcsos alak $a(x-u)^2+v$ ezt meg is mutatja: $u$-val jobbra, $v$-vel fel, $a$-szoros nyújtás.",
"j": [
"$|a|$ a „szélességet” adja: $|a|>1$ esetén keskenyebb, $|a|<1$ esetén szélesebb, mint az $x^2$ grafikonja.",
"A zérushelyek (ha vannak) szimmetrikusan helyezkednek el a csúcs első koordinátája körül."
]
},
"$\\sqrt x$": {
"j": [
"Grafikonja az $x^2$ jobb oldali felének tükörképe az $y=x$ egyenesre; konkáv, vagyis egyre lassabban nő."
]
},
"$\\frac1x$ és $\\frac ax$": {
"m": "„Mindkét ágon csökkenő, de nem monoton”: $-1<1$, és $\\frac1{-1}=-1<1=\\frac11$ – a két ág között tehát „nő”. A monotonitást mindig egy intervallumon vizsgáljuk, és a $0$ kettévágja az ÉT-t.",
"j": [
"Aszimptoták: az $x$ tengely ($y=0$) és az $y$ tengely ($x=0$); a grafikon egyiket sem éri el.",
"$a<0$ esetén a grafikon a II. és IV. negyedben van, és mindkét ágon nő."
]
},
"$x^n$ (emelt)": {
"j": [
"Mindegyik átmegy az $(1;1)$ ponton; páros $n$-re a $(-1;1)$, páratlanra a $(-1;-1)$ ponton is. $|x|<1$ esetén a nagyobb kitevő kisebb értéket ad ($x^4<x^2$), $|x|>1$ esetén nagyobbat."
]
},
"$|x|$ (emelt)": {
"j": [
"$|x|=\\sqrt{x^2}$.",
"A $0$-ban folytonos, de nem deriválható: a „V” csúcsában nincs egyértelmű érintő."
]
},
"$a^x$ ($a>0$, $a\\ne1$)": {
"m": "Egyenlő lépésekben ugyanannyiszorosára változik: ha $x$ $1$-gyel nő, az érték $a$-szorosára változik. Ezért nő „robbanásszerűen” ($a>1$), vagy fogy egyre lassabban ($0<a<1$).",
"j": [
"$\\left(\\frac1a\\right)^x=a^{-x}$, ezért $2^x$ és $\\left(\\frac12\\right)^x$ grafikonja egymás tükörképe az $y$ tengelyre."
]
},
"$\\log_ax$ (emelt)": {
"m": "Az $a^x$ grafikonjának tükörképe az $y=x$ egyenesre – ezért cserél szerepet az ÉT és az értékkészlet, a $(0;1)$ pontból $(1;0)$ lesz, a vízszintes aszimptotából pedig függőleges ($x=0$).",
"j": [
"Nagyon lassan nő: $\\lg x=3$-hoz $x=1000$, $\\lg x=6$-hoz már $x=10^6$ kell."
]
},
"$\\sin x$, $\\cos x$ (emelt)": {
"m": "Az egységkörön körbeforgó pont koordinátái: a $\\cos x$ az első, a $\\sin x$ a második koordináta. Egy teljes kör $2\\pi$ – ezért ennyi a periódus.",
"j": [
"A koszinusz grafikonja a szinuszé $\\frac\\pi2$-vel balra tolva: $\\cos x=\\sin\\left(x+\\frac\\pi2\\right)$."
]
},
"$\\mathrm{tg}\\,x$ (emelt)": {
"m": "$\\mathrm{tg}\\,x=\\frac{\\sin x}{\\cos x}$, ezért ott nincs értelmezve, ahol $\\cos x=0$ – éppen ezeken a helyeken vannak a függőleges aszimptoták."
}
},
"transzformaciok": {
"$f(x)+c$": {
"m": "Minden függvényérték $c$-vel nagyobb lesz, így minden pont $c$-vel feljebb kerül (negatív $c$ esetén lejjebb)."
},
"$f(x+c)$": {
"m": "Miért balra? Az $f(x+c)$ az $x$ helyen azt az értéket veszi fel, amit $f$ az $x+c$ helyen – vagyis mindent $c$-vel „korábban” ér el. Pl. $x^2$ csúcsa a $0$-ban van, $(x+3)^2$ csúcsa ott, ahol $x+3=0$, azaz $x=-3$-ban.",
"j": [
"Gyors szabály: a csúcs (vagy bármely jellemző pont) oda kerül, ahol a zárójel belseje az eredeti helyet adja."
]
},
"$c\\cdot f(x)$": {
"m": "Minden függvényérték $c$-szeresére változik, a zérushelyek viszont helyben maradnak (mert $c\\cdot0=0$).",
"p": "$2\\sin x$ értékkészlete $[-2;2]$, zérushelyei ugyanott vannak, mint a $\\sin x$-éi."
},
"$|f(x)|$": {
"m": "Ahol $f(x)\\ge0$, ott semmi sem változik; ahol $f(x)<0$, ott $|f(x)|=-f(x)$, ami az $x$ tengelyre vett tükrözés.",
"j": [
"Az $f(|x|)$ más: ott a jobb oldali rész ($x\\ge0$) marad, és a bal oldalra annak tükörképe kerül az $y$ tengelyre."
]
},
"$f(ax)$ (emelt)": {
"m": "Az $f(ax)$ ugyanazt az értéket, amelyet $f$ az $x$ helyen vesz fel, már az $\\frac xa$ helyen eléri – ezért $|a|>1$ esetén minden „hamarabb” történik, és a grafikon vízszintesen összenyomódik."
},
"Sorrend (emelt)": {
"p": "$2(x-1)^2+3$ az $x^2$-ből: $1$-gyel jobbra, $2$-szeres nyújtás az $y$ tengely mentén, $3$-mal fel. A csúcs: $(1;3)$.",
"j": [
"Ha a belső kifejezés $ax+b$ alakú, előbb emeld ki $a$-t: $\\sin(2x-\\pi)=\\sin\\left(2\\left(x-\\frac\\pi2\\right)\\right)$ – tehát $\\frac\\pi2$-vel kell jobbra tolni, nem $\\pi$-vel."
]
},
"Ábrázolás értéktáblázattal": {
"p": "$f(x)=x^2-2x$: az $x=-1;0;1;2;3$ helyeken az értékek $3;0;-1;0;3$. A táblázatból látszik a csúcs $(1;-1)$ és a két zérushely, a $0$ és a $2$.",
"j": [
"Az $x$ értékeket a fontos helyek (zérushely, csúcs, törés, szakadás) köré válaszd, ne csak pozitív számokat próbálj."
]
}
},
"fuggveny-jellemzes": {
"Monotonitás": {
"m": "Szigorúan nő: ha jobbra lépsz, a grafikon mindig feljebb van. A monotonitás intervallumra vonatkozik, nem egy pontra: azt mondjuk, „a $]-\\infty;0]$ intervallumon csökken”.",
"j": [
"A (nem szigorúan) monoton növekedés a vízszintes szakaszt is megengedi: $x_1<x_2\\Rightarrow f(x_1)\\le f(x_2)$.",
"Két növekvő függvény összege is növekvő; egy növekvő és egy csökkenő függvény összegéről általában semmi sem mondható."
]
},
"Szélsőérték": {
"m": "Különböztesd meg a szélsőérték helyét ($x_0$) és értékét ($f(x_0)$): „a függvénynek az $x_0=2$ helyen minimuma van, a minimum értéke $-1$”.",
"p": "$f(x)=-(x-1)^2+5$ a $[-1;4]$ intervallumon: maximumhelye $x=1$, értéke $5$; minimuma a végpontban van: $f(4)=-4$ (mert $f(-1)=1$).",
"j": [
"Zárt intervallumon a legnagyobb és a legkisebb érték a végpontban is lehet – ezt mindig ellenőrizd.",
"Egy belső pontban lévő abszolút szélsőérték egyben helyi is, de egy helyi maximum nem feltétlenül a legnagyobb érték."
]
},
"Paritás (emelt)": {
"m": "Páros: a grafikon bal fele a jobb fele tükörképe. Páratlan: a grafikont az origó körül $180^\\circ$-kal elforgatva önmagát kapjuk. A legtöbb függvény se nem páros, se nem páratlan!",
"p": "$f(x)=x^2+x$: $f(-x)=x^2-x$, ami sem $f(x)$, sem $-f(x)$.",
"j": [
"Ha egy páratlan függvény a $0$-ban értelmezett, átmegy az origón: $f(0)=-f(0)$, tehát $f(0)=0$.",
"A $\\sqrt x$ se nem páros, se nem páratlan, mert az ÉT-je nem szimmetrikus a $0$-ra."
]
},
"Periodicitás (emelt)": {
"m": "A grafikon egy $p$ szélességű darabja ismétlődik végtelen sokszor. Ha $p$ jó, akkor $2p$, $3p$, … is jó eltolás, ezért a legkisebbet nevezzük periódusnak.",
"j": [
"A konstans függvény minden $p>0$-ra teljesíti a feltételt, de nincs legkisebb ilyen $p$ – ezért nincs periódusa."
]
},
"Korlátosság (emelt)": {
"m": "Felülről korlátos: van egy vízszintes egyenes ($y=K$), amely fölé a grafikon sosem megy. Alulról korlátos: van egy ($y=k$), amely alá sosem megy. A korlát nem egyértelmű: ha $K$ felső korlát, minden nála nagyobb szám is az.",
"p": "$x^2$ alulról korlátos ($0$ alsó korlát), felülről nem. $\\sin x$ korlátos: $-1\\le\\sin x\\le1$. $\\frac1{x^2+1}$ korlátos: $0<\\frac1{x^2+1}\\le1$.",
"j": [
"Ha egy függvénynek van minimuma, akkor alulról korlátos (a minimum egy alsó korlát). Fordítva nem: $2^x$ alulról korlátos ($0$), de minimuma nincs, mert a $0$-t sosem veszi fel.",
"Ha $f$ egy $[a;b]$ intervallumon szigorúan nő, akkor ott $f(a)$ a legkisebb és $f(b)$ a legnagyobb értéke, tehát korlátos: $f(a)\\le f(x)\\le f(b)$. Csökkenő függvénynél fordítva.",
"Zárt intervallumon folytonos függvény mindig korlátos, sőt felveszi a legnagyobb és a legkisebb értékét is (Weierstrass-tétel)."
]
},
"Konvexitás (emelt)": {
"m": "Konvex = „felfelé görbül”, mint egy tál; konkáv = „lefelé görbül”, mint egy domb. Konvex függvénynél a meredekség egyre nő, konkávnál egyre csökken.",
"j": [
"Deriválható függvénynél: $f''>0$ esetén konvex, $f''<0$ esetén konkáv; ahol a görbület vált, ott inflexiós pont van (pl. $x^3$ a $0$-ban)."
],
"ref": "fuggvenyvizsgalat"
}
},
"sorozatok": {
"Sorozat": {
"m": "A sorozat egy „számozott lista”: $a_1$ az első tag, $a_2$ a második, és így tovább. Mivel függvény, ábrázolható is – de grafikonja nem összefüggő vonal, hanem az $n=1,2,3,\\dots$ helyek fölötti pontok sora.",
"p": "A fenti rekurzív sorozat tagjai $1;3;7;15;\\dots$ – képlettel megadva $a_n=2^n-1$.",
"j": [
"Rekurzív megadásnál egy tag kiszámításához az összes előzőt ki kell számolni; a képlettel (explicit módon) megadott sorozat bármelyik tagja közvetlenül kiszámolható."
]
},
"Monotonitás (emelt)": {
"m": "Ugyanaz, mint a függvényeknél, de elég az egymás utáni tagokat összehasonlítani: ha minden tag nagyobb az előzőnél, akkor minden későbbi tag nagyobb minden korábbinál.",
"p": "$a_n=\\frac n{n+1}$: $a_{n+1}-a_n=\\frac{n+1}{n+2}-\\frac n{n+1}=\\frac1{(n+1)(n+2)}>0$, tehát szigorúan növekvő.",
"j": [
"A váltakozó előjelű sorozat (pl. $(-1)^n$) nem monoton."
]
},
"Korlátosság (emelt)": {
"m": "Szemléletesen: a sorozat összes tagja egy sávba esik – van egy szám, amely fölé (felső korlát), és egy, amely alá (alsó korlát) egyik tag sem kerül. A sorozat korlátos, ha alulról és felülről is korlátos.",
"p": "A monotonitásnál vizsgált sorozat ($\\frac12;\\frac23;\\frac34;\\dots$) szigorúan nő, ezért az első tag, $\\frac12$ alsó korlát; minden tag kisebb $1$-nél, tehát $1$ felső korlát. A sorozat korlátos: $\\frac12\\le a_n<1$.",
"j": [
"<strong>Növekvő sorozatnál az első tag alsó korlát</strong>, mert minden későbbi tag nagyobb nála ($a_1<a_2<a_3<\\dots$) – sőt ez a legnagyobb alsó korlát. <strong>Csökkenő sorozatnál az első tag felső korlát.</strong>",
"Monoton sorozatnál tehát csak a „másik” korlátot kell keresni: növekvőnél a felsőt, csökkenőnél az alsót.",
"A korlát nem egyértelmű: ha $K$ felső korlát, minden nála nagyobb szám is az. Gyakran a legkisebb felső korlátot (a pontos felső határt) keressük – a fenti példában ez az $1$, pedig egyik tag sem éri el.",
"Minden konvergens sorozat korlátos: egy idő után a tagok a határérték közelében maradnak, előtte pedig csak véges sok tag van. Fordítva nem igaz: a $(-1)^n$ korlátos, de nem konvergens.",
"Monoton és korlátos sorozat mindig konvergens: a növekvő, felülről korlátos sorozat a legkisebb felső korlátjához tart.",
"Nem korlátos például az $a_n=n^2$ (felülről nem) és az $a_n=(-2)^n$ (egyik irányból sem)."
]
},
"Konvergencia (emelt)": {
"m": "Az $\\varepsilon$ a „tűrés”: akármilyen keskeny sávot rajzolsz az $A$ köré (szélessége $2\\varepsilon$), egy idő után – az $N$-edik tag után – az összes tag a sávban van. Minél kisebb az $\\varepsilon$, általában annál nagyobb $N$ kell.",
"j": [
"A küszöbindex nem egyértelmű: ha $N$ jó, minden nagyobb szám is jó – elég egyet megadni.",
"A nem konvergens sorozat divergens: tarthat a $+\\infty$-hez ($a_n=n$), vagy „ugrálhat” ($(-1)^n$).",
"Egy sorozatnak legfeljebb egy határértéke lehet."
]
},
"Határérték-tételek (emelt)": {
"m": "A tételek miatt nem kell minden sorozatot az $\\varepsilon$-os definícióval vizsgálni: a bonyolult sorozatot ismert, egyszerű sorozatokból (pl. $\\frac1n\\to0$) rakjuk össze.",
"j": [
"Csak akkor használhatók, ha a részek külön-külön konvergensek: az $\\frac nn$ számlálója és nevezője sem konvergens, ezért előbb át kell alakítani (itt egyszerűsíteni)."
]
},
"Nevezetes határértékek": {
"j": [
"$|q|>1$ esetén $q^n$ nem konvergens; $q=1$ esetén $1$-hez tart; $q=-1$ esetén ugrál ($-1;1;-1;\\dots$).",
"$\\frac1{n^k}\\to0$ minden pozitív $k$-ra."
]
}
},
"szamtani-mertani": {
"Számtani sorozat": {
"m": "Egyenletes lépésekben halad: a grafikonja egy egyenesre illeszkedő pontsor, mert $a_n$ az $n$ lineáris függvénye ($d$ meredekséggel).",
"j": [
"$d>0$: szigorúan nő; $d<0$: szigorúan csökken; $d=0$: állandó."
]
},
"Általános tag – számtani": {
"j": [
"Két tetszőleges tag között: $a_n=a_k+(n-k)d$, pl. $a_{10}=a_4+6d$. Ha két tag ismert, ebből $d$ azonnal kijön."
]
},
"Összeg – számtani": {
"m": "Gauss ötlete: írd fel az összeget előre és visszafelé is, és add össze a két sort tagonként. Minden pár összege $a_1+a_n$, és $n$ pár van – ez $2S_n$, tehát $S_n=\\frac{a_1+a_n}2\\cdot n$.",
"p": "$1+2+\\dots+100=\\frac{1+100}2\\cdot100=5050$.",
"j": [
"Szavakkal: az összeg = (első és utolsó tag átlaga) × (a tagok száma)."
]
},
"Mértani sorozat": {
"m": "A mértani sorozat lépésenként ugyanannyiszorosára változik, ahogy a számtani ugyanannyival. Ez az exponenciális növekedés „sorozat-változata”.",
"j": [
"$a_1>0$ és $q>1$: nő; $a_1>0$ és $0<q<1$: csökken; $q<0$: váltakozó előjelű, nem monoton."
]
},
"Összeg – mértani": {
"m": "Levezetés: $S_n=a_1+a_1q+\\dots+a_1q^{n-1}$, ezt $q$-val szorozva $qS_n=a_1q+\\dots+a_1q^n$. A két sort kivonva szinte minden tag kiesik: $qS_n-S_n=a_1q^n-a_1$, innen $S_n=a_1\\frac{q^n-1}{q-1}$.",
"j": [
"$q<1$ esetén a vele egyenlő $a_1\\frac{1-q^n}{1-q}$ alak kényelmesebb (pozitív számlálóval és nevezővel számolsz)."
]
},
"Közép-tulajdonság": {
"p": "Ha $x$, $12$, $18$ számtani sorozat, akkor $12=\\frac{x+18}2$, így $x=6$. Ha $4$, $y$, $25$ pozitív tagú mértani sorozat, akkor $y=\\sqrt{4\\cdot25}=10$.",
"j": [
"Nemcsak a közvetlen szomszédokra igaz: $a_n=\\frac{a_{n-k}+a_{n+k}}2$, illetve $a_n^2=a_{n-k}\\,a_{n+k}$."
]
}
},
"vegtelen-sor": {
"Végtelen sor": {
"m": "Végtelen sok számot nem lehet szó szerint összeadni – ezért az összeget határértékként értelmezzük: kiszámoljuk az első $n$ tag összegét ($S_n$), és megnézzük, mihez közelít, ha $n$ minden határon túl nő.",
"p": "$0{,}9+0{,}09+0{,}009+\\dots$: $S_1=0{,}9$, $S_2=0{,}99$, $S_3=0{,}999$, … $\\to1$, tehát $0{,}999\\ldots=1$.",
"j": [
"Ha a tagok nem tartanak $0$-hoz, a sor biztosan nem konvergens. Fordítva nem igaz: $1+\\frac12+\\frac13+\\dots$ tagjai $0$-hoz tartanak, mégis végtelen az összeg."
]
},
"Végtelen mértani sor összege": {
"j": [
"Szakaszos tizedestört átírása: $0{,}\\overline{27}=0{,}27+0{,}0027+\\dots=\\frac{0{,}27}{1-0{,}01}=\\frac{27}{99}=\\frac3{11}$."
]
}
},
"penzugy": {
"Kamatos kamat": {
"m": "Minden évben az addigi teljes összeg (a korábbi kamatokkal együtt) kamatozik – a kamat is kamatozik, ezért az összeg mértani sorozat szerint nő, nem számtani szerint.",
"p": "$100\\,000$ Ft évi $5\\%$-kal: egyszerű kamattal 10 év után $150\\,000$ Ft lenne, kamatos kamattal $100\\,000\\cdot1{,}05^{10}\\approx162\\,889$ Ft.",
"j": [
"Ha évente többször tőkésítenek (pl. havonta), a periódusonkénti kamatláb $\\frac p{12}\\,\\%$, a periódusok száma $12n$."
]
},
"Gyűjtőjáradék": {
"m": "Minden befizetés más ideig kamatozik: év eleji befizetésnél az első $n$ évig, az utolsó $1$ évig. A végösszeg ezért egy mértani sorozat összege: $aq+aq^2+\\dots+aq^n$.",
"j": [
"Az év eleji befizetés végösszege pontosan $q$-szorosa az év végiének, mert minden befizetés egy évvel tovább kamatozik."
]
},
"Törlesztőrészlet": {
"m": "Mindent ugyanarra az időpontra, a futamidő végére számolunk át: a hitel $n$ periódus alatt $Hq^n$-re nőne, a befizetett részletek pedig a kamataikkal együtt egy gyűjtőjáradékot alkotnak. A kettőnek egyeznie kell.",
"j": [
"Az összes visszafizetett pénz $n\\cdot r$; ebből $n\\cdot r-H$ a kamat."
]
},
"THM, kockázat": {
"p": "Ha egy megtakarítás évi $6\\%$-ot hoz, de az infláció $4\\%$, a reálérték csak kb. $\\frac{1{,}06}{1{,}04}\\approx1{,}019$-szeresére, azaz kb. $1{,}9\\%$-kal nő."
}
},
"hatarertek": {
"Végesben vett véges határérték": {
"m": "A határérték azt írja le, hová „tart” a függvény a pont körül – hogy magában a pontban mi történik (vagy értelmezett-e ott egyáltalán), az nem számít.",
"j": [
"$\\frac00$ alakú kifejezésnél alakíts szorzattá és egyszerűsíts – utána már behelyettesíthetsz."
]
},
"Végtelenben vett véges határérték": {
"j": [
"Racionális törtfüggvénynél: ha a számláló és a nevező foka egyenlő, a határérték a főegyütthatók hányadosa; ha a nevezőé nagyobb, a határérték $0$."
]
},
"Tágabb értelemben vett határérték": {
"j": [
"A $\\infty$ nem szám: a „$\\lim=\\infty$” azt jelenti, hogy nincs véges határérték, de a függvény egy jól meghatározott irányba „elszáll”."
]
},
"Egyoldali határérték": {
"p": "$\\frac1x$ a $0$-ban jobbról $+\\infty$-hez, balról $-\\infty$-hez tart – mivel a kettő különbözik, $\\lim_{x\\to0}\\frac1x$ nem létezik. Hasonlóan: $\\frac{|x|}x$ jobbról $1$-hez, balról $-1$-hez tart."
},
"Folytonosság": {
"m": "Három feltétel, és mindhárom elromolhat: a függvény nincs értelmezve a pontban (lyuk); nincs határértéke (ugrás, mert a két egyoldali határérték eltér); vagy a határérték létezik, de nem egyenlő a függvényértékkel (a pont „el van mozdítva”).",
"j": [
"Az alapfüggvények az értelmezési tartományuk minden pontjában folytonosak; folytonos függvények összege, szorzata, hányadosa (ahol értelmezett) és kompozíciója is folytonos.",
"Zárt intervallumon folytonos függvény $f(a)$ és $f(b)$ között minden értéket felvesz (Bolzano-tétel) – ha $f(a)$ és $f(b)$ ellentétes előjelű, van zérushely."
]
}
},
"derivalt": {
"Differenciahányados": {
"m": "Ugyanaz, mint az átlagsebesség: a változás osztva az eltelt idővel (vagy az $x$ változásával). Grafikonon a két pontot összekötő szelő meredeksége.",
"p": "$f(x)=x^2$ az $[1;3]$ intervallumon: $\\frac{9-1}{3-1}=4$."
},
"Differenciálhányados (derivált)": {
"m": "Ha a második pontot egyre közelebb visszük az elsőhöz, a szelő egyre jobban „rásimul” a görbére, és a határhelyzete az érintő. A derivált tehát egy pont körüli „pillanatnyi” meredekség.",
"j": [
"Ha $f$ deriválható $a$-ban, akkor ott folytonos is; fordítva nem igaz (az $|x|$ a $0$-ban).",
"A deriváltfüggvény ($f'$) minden $x$-hez az ottani érintő meredekségét rendeli."
]
},
"Deriválási szabályok": {
"p": "$(3x^2-5x+7)'=6x-5$; $\\left(\\frac x{x+1}\\right)'=\\frac{1\\cdot(x+1)-x\\cdot1}{(x+1)^2}=\\frac1{(x+1)^2}$.",
"j": [
"A szorzat deriváltja nem a deriváltak szorzata: $(x\\cdot x)'=2x$, de $x'\\cdot x'=1$.",
"A hányadosszabály számlálójában a sorrend számít (elöl $f'g$), a nevező a $g$ négyzete."
]
},
"Összetett függvény": {
"m": "Ha a belső függvény $g'$-szer olyan gyorsan változik, mint $x$, a külső pedig $f'$-ször olyan gyorsan, mint a belső, akkor az egész $f'\\cdot g'$-szer olyan gyorsan.",
"p": "$\\left((2x+1)^5\\right)'=5(2x+1)^4\\cdot2=10(2x+1)^4$.",
"j": [
"Felismerés: ha egy alapfüggvényben $x$ helyén egy kifejezés áll, láncszabály kell – pl. $\\sin(3x)$, $\\sqrt{x^2+1}$, $(x^2-1)^3$."
]
},
"Nevezetes deriváltak": {
"m": "Bizonyítás ($(x^n)'=nx^{n-1}$, $n\\in\\mathbb{N}^+$): a differenciahányados $\\dfrac{x^n-a^n}{x-a}$; az $x^n-a^n=(x-a)(x^{n-1}+x^{n-2}a+\\dots+a^{n-1})$ azonossággal egyszerűsítve ($x\\ne a$) $x^{n-1}+x^{n-2}a+\\dots+a^{n-1}$ marad, és $x\\to a$ esetén mind az $n$ tag $a^{n-1}$-hez tart, tehát $f'(a)=na^{n-1}$.",
"j": [
"Az $(x^n)'=nx^{n-1}$ törtkitevőre és negatív kitevőre is igaz: $(\\sqrt x)'=\\left(x^{\\frac12}\\right)'=\\frac1{2\\sqrt x}$, $\\left(\\frac1x\\right)'=(x^{-1})'=-\\frac1{x^2}$."
]
}
},
"fuggvenyvizsgalat": {
"Érintő egyenlete": {
"m": "Ez az egyenes pont-meredekség alakja: az érintő átmegy az $(a;f(a))$ ponton, és a meredeksége $f'(a)$.",
"j": [
"Lépések: 1) $f(a)$, 2) $f'(x)$ és $f'(a)$, 3) behelyettesítés. Vízszintes érintő ott van, ahol $f'(a)=0$."
]
},
"Monotonitás": {
"m": "Ha egy intervallumon minden érintő „felfelé” mutat (pozitív a meredeksége), a függvény ott nő.",
"j": [
"A monotonitási intervallumokhoz keresd meg $f'$ zérushelyeit, és vizsgáld $f'$ előjelét az általuk határolt intervallumokon (táblázat).",
"Ha $f'\\ge0$ és csak elszigetelt pontokban $0$, a függvény még szigorúan nő: $x^3$ deriváltja a $0$-ban $0$, mégis mindenhol nő."
]
},
"Szélsőérték": {
"m": "Szélsőértéknél (belső pontban) az érintő vízszintes – ezért szükséges, hogy $f'(a)=0$. De nem elégséges: $x^3$-nál $f'(0)=0$, mégsincs szélsőérték, mert $f'$ nem vált előjelet (előtte is, utána is pozitív).",
"j": [
"Zárt intervallumon a végpontokat is meg kell vizsgálni."
]
},
"Konvexitás, inflexió": {
"m": "$f''$ az $f'$ deriváltja: ha $f''>0$, a meredekség nő, a görbe „felfelé kanyarodik” (konvex).",
"j": [
"Inflexiós pontban $f''(a)=0$ (ha létezik), de ez sem elégséges: $x^4$-nél $f''(0)=0$, mégis végig konvex."
]
}
},
"integral": {
"Kétoldali közelítés": {
"m": "A görbe vonalú alakzat területét téglalapokkal „szorítjuk közre”: az alsó összeg biztosan kevesebb, a felső biztosan több a valódi területnél. Finomabb felosztásnál a kettő közelebb kerül egymáshoz.",
"p": "$f(x)=x^2$ a $[0;1]$-en, $n=2$: $s_2=\\frac12\\cdot0+\\frac12\\cdot\\frac14=\\frac18$, $S_2=\\frac12\\cdot\\frac14+\\frac12\\cdot1=\\frac58$. A pontos érték, $\\frac13$, valóban közéjük esik."
},
"Határozott integrál": {
"j": [
"Az integrál előjeles terület: ahol a grafikon az $x$ tengely alatt van, ott negatívan számít. Ha a valódi területet kérdezik, ezeket a részeket külön kell kiszámolni, abszolút értékben."
]
},
"Tulajdonságok": {
"j": [
"Ha $a=b$, az integrál $0$; a határok felcserélése előjelet vált: $\\int_b^af=-\\int_a^bf$."
]
},
"Primitív függvény": {
"m": "A primitív függvény keresése a deriválás „visszafelé”: azt a függvényt keressük, amelynek a deriváltja az adott függvény. Mivel a konstans deriváltja $0$, a primitív függvény csak egy konstans erejéig egyértelmű.",
"p": "$f(x)=3x^2$ primitív függvényei: $x^3$, $x^3+5$, $x^3-\\pi$, … – általában $x^3+C$.",
"j": [
"Mindig ellenőrizhetsz: deriváld a kapott függvényt, és az eredetit kell kapnod."
]
},
"Integrálfüggvény": {
"m": "$I(x)$ a görbe alatti terület $a$-tól $x$-ig. Ha $x$-et egy kicsit, $h$-val növeled, a terület körülbelül egy $h$ szélességű, $f(x)$ magasságú csíkkal nő – ezért a terület változási sebessége éppen $f(x)$."
},
"Newton–Leibniz-tétel": {
"m": "A határozott integrálhoz (területhez) nem kell téglalapokkal közelíteni: elég egy primitív függvény két végpontbeli értékének különbsége. A $C$ konstans a kivonásnál kiesik, ezért bármelyik primitív függvény jó.",
"p": "Az $y=x$ és az $y=x^2$ közötti terület: a metszéspontok $0$ és $1$, köztük $x\\ge x^2$, tehát $\\int_0^1(x-x^2)\\,dx=\\left[\\frac{x^2}2-\\frac{x^3}3\\right]_0^1=\\frac16$."
},
"Alap-primitív függvények": {
"j": [
"Lineáris belső függvénynél osztani kell a belső deriválttal: $\\int\\cos(2x)\\,dx=\\frac{\\sin2x}2+C$, $\\int(3x+1)^4\\,dx=\\frac{(3x+1)^5}{15}+C$.",
"Az $n=-1$ eset azért kimarad, mert ott a nevező $0$ lenne: $\\int\\frac1x\\,dx=\\ln|x|+C$."
]
}
},
"terelemek": {
"Alapfogalom, axióma": {
"m": "Valahol el kell kezdeni: ha mindent korábbi fogalmakkal akarnánk definiálni, végtelen láncot kapnánk. Ezért néhány fogalmat (pont, egyenes, sík) alapnak fogadunk el, és a tulajdonságaikat axiómák rögzítik.",
"j": [
"Szóbelin a sorrend: alapfogalom → axióma → definíció → tétel → bizonyítás."
]
},
"Szögek": {
"p": "Két párhuzamos egyenest egy harmadik metsz: ha az egyik szög $70^\\circ$, akkor a vele egyállású szög és a váltószöge is $70^\\circ$, a mellékszöge $110^\\circ$.",
"j": [
"A pótszög $90^\\circ$-ra, a kiegészítő szög $180^\\circ$-ra egészít ki: a $35^\\circ$ pótszöge $55^\\circ$, kiegészítő szöge $145^\\circ$."
]
},
"Távolság": {
"m": "A távolság mindig a legrövidebb út, és ez a merőleges: a merőleges szakasz egy derékszögű háromszög befogója, bármely más szakasz az átfogó – az pedig hosszabb.",
"j": [
"Kör és vele közös pont nélküli egyenes távolsága: a középpont és az egyenes távolsága mínusz a sugár."
]
},
"Hajlásszög": {
"m": "A hajlásszög mindig $0^\\circ$ és $90^\\circ$ közé esik (a kisebbik szög). Egyenes és sík szögénél azért kell a vetület, mert az egyenes a sík különböző egyeneseivel különböző szögeket zár be – ezek közül a vetülettel bezárt a legkisebb.",
"j": [
"Párhuzamos egyenesek hajlásszöge $0^\\circ$; a síkra merőleges egyenes hajlásszöge $90^\\circ$."
]
},
"Kitérő egyenesek (emelt)": {
"p": "Kockában az alaplap egyik éle és a fedőlap egy rá merőleges, vele közös csúcs nélküli éle kitérő; hajlásszögük $90^\\circ$, távolságuk az élhossz.",
"j": [
"A távolságot a közös merőleges (normáltranszverzális) adja – szemléletesen a „legrövidebb híd” a két egyenes között."
]
},
"Merőleges vetítés (emelt)": {
"m": "A vetület „árnyék”: ha fentről merőlegesen világítunk, egy ferde szakasz árnyéka rövidebb nála. A szakasz, az árnyéka és a végpontból a síkra bocsátott merőleges derékszögű háromszöget alkot, amelyben a vetület a szög melletti befogó.",
"j": [
"Ha a szakasz párhuzamos a síkkal, a vetülete ugyanolyan hosszú ($\\cos0^\\circ=1$); ha merőleges rá, a vetülete egy pont ($\\cos90^\\circ=0$)."
]
}
},
"ponthalmazok": {
"Kör, gömb": {
"m": "A kör (a térben a gömb) pontosan azokból a pontokból áll, amelyek a középponttól $r$ távolságra vannak. A belső pontok távolsága kisebb $r$-nél, a külsőké nagyobb.",
"j": [
"Szerkesztési feladatban az „adott ponttól adott távolságra van” feltétel mindig kört ad."
]
},
"Szakaszfelező merőleges": {
"m": "Miért egyenes? Ha $P$ egyenlő távolságra van $A$-tól és $B$-től, akkor az $ABP$ háromszög egyenlő szárú, és a csúcsából húzott magasság felezi az alapot – tehát $P$ az $AB$ felezőpontjában állított merőlegesen van.",
"j": [
"A háromszög oldalfelező merőlegesei ezért egy pontban metszik egymást: ez a pont mindhárom csúcstól egyenlő távolságra van (a körülírt kör középpontja)."
]
},
"Szögfelező": {
"m": "Pont és szár távolsága a merőleges szakasz hossza. A szögfelező egy pontjából a két szárra bocsátott merőlegesek egyenlők, mert a két keletkező derékszögű háromszög egybevágó.",
"j": [
"A háromszög belső szögfelezőinek metszéspontja mindhárom oldaltól egyenlő távolságra van: ez a beírt kör középpontja."
]
},
"Parabola (emelt)": {
"m": "Minden pontja ugyanolyan messze van a fókusztól, mint a vezéregyenestől. A csúcs a fókusz és a vezéregyenes között félúton van, mindkettőtől $\\frac p2$ távolságra.",
"j": [
"A parabolatükör a tengellyel párhuzamosan érkező sugarakat a fókuszba veri vissza – innen a „fókusz” név."
],
"ref": "koord-kor-parabola"
},
"Ponthalmaz koordináta-rendszerben": {
"p": "$x^2+y^2\\le4$ és $y\\ge0$ együtt: a $2$ sugarú, origó középpontú körlap felső fele.",
"j": [
"Az $|x|\\le1$ a $-1\\le x\\le1$ feltétel: két függőleges egyenes közötti sáv. Az $|x|+|y|\\le1$ egy csúcsára állított négyzet, csúcsai $(\\pm1;0)$ és $(0;\\pm1)$."
]
}
},
"egybevagosag": {
"Geometriai transzformáció (emelt)": {
"m": "A transzformáció egy szabály, amely a sík minden pontját valahová áthelyezi. Ugyanúgy függvény, mint az $f(x)=2x$, csak számok helyett pontokhoz rendel pontokat.",
"j": [
"Fixpont: amelyet a transzformáció helyben hagy (tükrözésnél a tengely pontjai, forgatásnál a középpont)."
]
},
"Egybevágósági transzformáció": {
"m": "Szemléletesen: az alakzatot „kivágjuk és máshová tesszük” (esetleg megfordítva) – sem a mérete, sem az alakja nem változik.",
"j": [
"Minden síkbeli egybevágósági transzformáció előáll legfeljebb három tengelyes tükrözés egymásutánjaként."
]
},
"Definíciók (emelt)": {
"j": [
"A középpontos tükrözés ugyanaz, mint a $180^\\circ$-os forgatás a középpont körül.",
"Két párhuzamos tengelyre való tükrözés egymásutánja eltolás: a tengelyekre merőlegesen, a távolságuk kétszeresével."
]
},
"Irányítás": {
"m": "Irányítás: a háromszög csúcsainak körüljárási iránya ($A\\to B\\to C$ az óramutatóval egyező vagy ellentétes). A tengelyes tükrözés ezt megfordítja, mint a tükörkép: a jobb kézből bal kéz lesz.",
"j": [
"Két irányításváltó transzformáció egymásutánja irányítástartó – ezért lesz két tükrözésből forgatás vagy eltolás."
]
},
"Háromszögek egybevágósági alapesetei": {
"m": "Az alapesetek azt mondják meg, mely adatok határozzák meg egyértelműen a háromszöget: ezekből az adatokból csak egyféle (egymással egybevágó) háromszög szerkeszthető.",
"j": [
"Miért kell a 4. esetben a „nagyobbikkal szemközti” szög? Ha a kisebbik oldallal szemközti szög adott, két különböző háromszög is lehet – ez a szinusztétel kétértelmű esete.",
"Három szög egyenlősége nem elég, az csak hasonlóságot jelent."
],
"ref": "sin-cos-tetel"
},
"Síkidomok egybevágósága (emelt)": {
"j": [
"Sokszögeknél az oldalak egyenlősége önmagában nem elég: egy négyzet és egy ugyanakkora oldalú rombusz oldalai egyenlők, mégsem egybevágók – a szögeknek is egyezniük kell."
]
},
"Szimmetria": {
"p": "A négyzetnek 4 szimmetriatengelye van, középpontosan szimmetrikus, és $90^\\circ$-os forgatásra is önmagába megy; a szabályos háromszögnek 3 tengelye van, de középpontosan nem szimmetrikus.",
"j": [
"A szabályos $n$-szögnek $n$ szimmetriatengelye van; középpontosan szimmetrikus, ha $n$ páros."
]
},
"Térbeli transzformációk (emelt)": {
"j": [
"A kockának 9 szimmetriasíkja van: 3 a lapokkal párhuzamos, 6 két szemközti élen átmenő."
]
}
},
"hasonlosag": {
"Középpontos hasonlóság (emelt def.)": {
"m": "Mint egy vetítő: a középpontból ($O$) induló félegyeneseken minden pont $|\\lambda|$-szor messzebb kerül. Negatív $\\lambda$ esetén a kép az $O$ túloldalára kerül.",
"j": [
"$\\lambda=-1$ a középpontos tükrözés, $\\lambda=1$ az identitás (minden pont helyben marad)."
]
},
"Hasonlósági transzformáció (emelt def.)": {
"m": "A hasonló alakzatok „ugyanolyan alakúak”, csak a méretük és a helyzetük lehet más: a középpontos hasonlóság a méretet, az egybevágóság a helyzetet állítja be.",
"j": [
"Bármely két kör, bármely két négyzet és bármely két szabályos háromszög hasonló; két téglalap viszont csak akkor, ha oldalaik aránya egyezik."
]
},
"Tulajdonságok": {
"j": [
"Hasonló háromszögekben nemcsak az oldalak, hanem minden megfelelő szakasz (magasság, súlyvonal, beírt kör sugara) aránya $\\lambda$."
]
},
"Hasonlósági alapesetek": {
"p": "Ha egy háromszögben az egyik oldallal párhuzamos egyenest húzunk, a levágott kis háromszög hasonló az eredetihez: a két új szög egyállású szög, tehát egyenlő.",
"j": [
"A gyakorlatban a „két szög egyenlő” eset a leggyakoribb: keress közös szöget, csúcsszöget, váltó- vagy egyállású szögeket."
]
},
"Terület- és térfogatarány": {
"m": "A terület két irányban nyúlik ($\\lambda\\cdot\\lambda$), a térfogat háromban ($\\lambda\\cdot\\lambda\\cdot\\lambda$). Egy kétszeres élű kockát $2\\cdot2\\cdot2=8$ eredeti kocka tölt ki.",
"j": [
"Visszafelé: ha a térfogatarány $27$, a hasonlóság aránya $\\sqrt[3]{27}=3$, a felszíneké $9$."
]
},
"Párhuzamos szelők tétele (emelt)": {
"p": "Egy szög egyik szárán $OA=4$, $AB=6$, a másikon $OA'=6$; ha $AA'\\parallel BB'$, akkor $A'B'=9$, mert $\\frac46=\\frac69$.",
"j": [
"Vigyázz: a párhuzamos szakaszok aránya ($\\frac{AA'}{BB'}$) a csúcstól mért teljes szakaszok arányával ($\\frac{OA}{OB}$) egyenlő, nem a szár darabjainak arányával ($\\frac{OA}{AB}$)."
]
},
"Belső szögfelező tétel (emelt)": {
"m": "A szemközti oldal két darabja úgy aránylik egymáshoz, mint a két szomszédos oldal: a hosszabb oldal felőli darab a hosszabb. Bizonyítás párhuzamossal: húzz $B$-n át párhuzamost a $CD$ szögfelezővel; ez az $AC$ egyenesét $E$-ben metszi. $CEB\\angle=ACD\\angle$ (egyállású), $CBE\\angle=DCB\\angle$ (váltószög) és $ACD\\angle=DCB\\angle$ (szögfelező), ezért $CEB\\triangle$ egyenlő szárú: $CE=CB=a$. A párhuzamos szelők tétele az $A$ csúcsú szögre: $\\frac{AD}{DB}=\\frac{AC}{CE}=\\frac ba$.",
"j": [
"Bizonyítás területtel: az $ADC$ és $DBC$ háromszögnek közös a $C$-ből induló magassága, így területük aránya $\\frac{AD}{DB}$; ugyanakkor $\\frac12b\\cdot CD\\sin\\frac\\gamma2$ és $\\frac12a\\cdot CD\\sin\\frac\\gamma2$ a területük, tehát az arány $\\frac ba$ is."
]
}
},
"haromszogek": {
"Csoportosítás": {
"j": [
"Az oldalakból is eldönthető: ha $c$ a legnagyobb oldal, akkor $a^2+b^2>c^2$ esetén hegyesszögű, $a^2+b^2=c^2$ esetén derékszögű, $a^2+b^2<c^2$ esetén tompaszögű."
]
},
"Alapösszefüggések": {
"m": "Háromszög-egyenlőtlenség szemléletesen: két pont között az egyenes út a legrövidebb – $A$-ból $B$-be közvetlenül rövidebb, mint $C$-n keresztül.",
"p": "$3$, $4$ és $8$ hosszú szakaszokból nem lehet háromszöget szerkeszteni, mert $3+4<8$.",
"j": [
"Elég azt ellenőrizni, hogy a két kisebb oldal összege nagyobb-e a legnagyobbnál.",
"A külső szög tétele a szögösszegből jön: $\\alpha+\\beta+\\gamma=180^\\circ$ és $\\gamma+\\gamma'=180^\\circ$, tehát $\\gamma'=\\alpha+\\beta$."
]
},
"Oldalfelező merőlegesek – körülírt kör": {
"m": "Az oldalfelező merőleges minden pontja a két végponttól egyenlő távolságra van; a metszéspont ezért mindhárom csúcstól egyenlő távolságra van – ez a körülírt kör középpontja, a távolság a sugár ($R$). (Két felezőmerőleges biztosan metszi egymást, mert nem párhuzamosak.)",
"j": [
"Hegyesszögű háromszögben a középpont belül, derékszögűben az átfogón, tompaszögűben kívül van."
]
},
"Belső szögfelezők – beírt kör": {
"m": "A szögfelező minden pontja a két szártól egyenlő távolságra van; a metszéspont ezért mindhárom oldaltól egyenlő távolságra van – ez a beírt kör középpontja, a távolság a sugár ($r$).",
"j": [
"A beírt kör középpontja mindig a háromszög belsejében van."
]
},
"Magasságpont": {
"m": "Bizonyítás (emelt): húzz mindhárom csúcson át párhuzamost a szemközti oldallal. A keletkező nagy háromszög oldalainak felezőpontja éppen $A$, $B$ és $C$ (a paralelogrammák szemközti oldalai egyenlők). Az eredeti háromszög magasságvonalai merőlegesek a nagy háromszög oldalaira, és átmennek a felezőpontjukon, tehát ezek a nagy háromszög oldalfelező merőlegesei – azokról pedig tudjuk, hogy egy pontban metszik egymást.",
"j": [
"Hegyesszögű háromszögben belül, derékszögűben a derékszögű csúcsban, tompaszögűben kívül van (ott a magasságvonalak meghosszabbításai metszik egymást)."
]
},
"Súlyvonalak – súlypont": {
"m": "A súlypont a háromszög „egyensúlyi pontja”: ha kartonból kivágod, a súlypontban alátámasztva vízszintesen egyensúlyban marad. A $2:1$ arány azt jelenti, hogy a súlypont a súlyvonal oldal felőli harmadolópontja. A bizonyítás kulcsa (emelt): két súlyvonal talppontját összekötve középvonalat kapsz, amely párhuzamos a harmadik oldallal és fele akkora. Így a két súlyvonal metszéspontjánál két hasonló háromszög keletkezik, arányuk $2:1$. A részletes levezetés az Ellenőrizd magad gyakorlófeladatai között van.",
"p": "Ha egy súlyvonal $12$ cm, a súlypont a csúcstól $8$ cm-re, az oldal felezőpontjától $4$ cm-re van.",
"j": [
"A három súlyvonal a háromszöget hat egyenlő területű részre bontja."
]
},
"Középvonal": {
"m": "A középvonal által levágott kis háromszög az eredeti fele akkora mása (hasonlóság, $\\lambda=\\frac12$) – ezért párhuzamos a harmadik oldallal és fele akkora.",
"j": [
"A három középvonal az eredeti háromszöget négy egybevágó, az eredetihez hasonló háromszögre bontja."
]
},
"Pitagorasz-tétel és megfordítása": {
"m": "Szemléletesen: az átfogóra rajzolt négyzet területe egyenlő a két befogóra rajzolt négyzet területének összegével. Bizonyítás: egy $a+b$ oldalú négyzetet kétféleképpen bontunk fel: 4 egybevágó derékszögű háromszögre és egy $c$ oldalú négyzetre, illetve 4 háromszögre, egy $a$ és egy $b$ oldalú négyzetre. A 4 háromszöget elhagyva $c^2=a^2+b^2$. Megfordítás: szerkesszünk egy $a$, $b$ befogójú derékszögű háromszöget; átfogója a tétel szerint $\\sqrt{a^2+b^2}=c$. A két háromszög három oldala egyenlő, tehát egybevágók, így az eredetiben is derékszög van.",
"p": "Érdemes felismerni a pitagoraszi számhármasokat: $3;4;5$, $5;12;13$, $8;15;17$ és ezek többszöröseit ($6;8;10$).",
"j": [
"A megfordítással dönthető el, hogy egy háromszög derékszögű-e: a $7;24;25$ oldalú derékszögű, mert $49+576=625$."
]
},
"Magasságtétel, befogótétel (emelt)": {
"m": "Mindkettő abból következik, hogy az átfogóhoz tartozó magasság a háromszöget két, az eredetihez hasonló kisebb derékszögű háromszögre bontja – a megfelelő oldalak arányából adódnak a képletek: $\\frac mp=\\frac qm$, ebből $m^2=pq$; $\\frac pa=\\frac ac$, ebből $a^2=cp$.",
"j": [
"A befogótételből a Pitagorasz-tétel is kijön: $a^2+b^2=cp+cq=c(p+q)=c^2$."
]
}
},
"negyszog-sokszog": {
"Speciális négyszögek": {
"m": "A négyszögek „családfája”: a négyzet a legspeciálisabb – egyszerre téglalap, rombusz, paralelogramma, deltoid és trapéz is. Ami egy tágabb csoportra igaz, az a szűkebbre is igaz.",
"j": [
"A rombusz olyan paralelogramma, amely deltoid is – ezért az átlói merőlegesek és felezik egymást.",
"A definíció szerint a paralelogramma is trapéz, hiszen van két párhuzamos oldala."
]
},
"Szögösszegek": {
"m": "Egy csúcsból az összes átlót behúzva az $n$-szög $n-2$ háromszögre bomlik, és mindegyik szögösszege $180^\\circ$.",
"j": [
"Külső szögösszeg: ha körbesétálsz a sokszög kerületén, minden csúcsnál a külső szöggel fordulsz – a végére pontosan egy teljes fordulatot ($360^\\circ$) teszel."
]
},
"Átlók száma": {
"p": "Hány oldalú az a konvex sokszög, amelynek 20 átlója van? $\\frac{n(n-3)}2=20\\Rightarrow n^2-3n-40=0\\Rightarrow n=8$."
},
"Szabályos sokszög": {
"p": "A szabályos hatszög belső szöge $\\frac{4\\cdot180^\\circ}6=120^\\circ$, külső szöge $\\frac{360^\\circ}6=60^\\circ$.",
"j": [
"A szabályos hatszög 6 szabályos háromszögre bontható, oldala egyenlő a körülírt kör sugarával."
]
},
"Húrnégyszög (emelt)": {
"m": "Miért $180^\\circ$? A két szemközti szög kerületi szög, és a hozzájuk tartozó két ív együtt a teljes kört adja: a középponti szögeik összege $360^\\circ$, a kerületi szögeké ennek a fele.",
"j": [
"Minden téglalap és minden egyenlő szárú trapéz húrnégyszög; a nem téglalap paralelogramma nem az."
]
},
"Érintőnégyszög (emelt)": {
"m": "Külső pontból húzott két érintőszakasz egyenlő, így minden csúcsból két egyenlő érintőszakasz indul. Az $a+c$ és a $b+d$ összeg is ugyanazt a négy érintőszakasz-hosszt tartalmazza, ezért egyenlők.",
"j": [
"Minden rombusz (így minden négyzet) és minden deltoid érintőnégyszög."
]
}
},
"kor-geometria": {
"A kör részei": {
"j": [
"Körcikk: „pizzaszelet” (két sugár és egy ív határolja); körszelet: a húr által levágott rész (húr és ív határolja).",
"Az átmérő a kör leghosszabb húrja."
]
},
"Érintő": {
"m": "Az érintőnek egyetlen közös pontja van a körrel. Bizonyítás (emelt, indirekt): ha az $E$ pontbeli érintő nem lenne merőleges az $OE$ sugárra, akkor az $O$-ból rá bocsátott merőleges $T$ talppontja $E$-től különbözne, és $OT<OE=r$ lenne (a befogó rövidebb az átfogónál). Ekkor $T$ a kör belsejében lenne, és az egyenes két pontban metszené a kört – ez ellentmondás.",
"j": [
"Külső pontból húzott érintőszakasz hossza Pitagorasz-tétellel $\\sqrt{d^2-r^2}$, ahol $d$ a pont és a középpont távolsága.",
"Az érintőszakaszok egyenlőségének bizonyítása (emelt): a $P$ pontból húzott érintők érintési pontja legyen $E_1$ és $E_2$. Az $OE_1P$ és az $OE_2P$ háromszög derékszögű, átfogójuk közös ($OP$), egyik befogójuk egyenlő ($r$), tehát egybevágók, így $PE_1=PE_2$."
]
},
"Radián (emelt)": {
"m": "A radián a szöget „hosszban” méri: az egységkör kerülete $2\\pi$, ezért $360^\\circ=2\\pi$ rad. Így a szög és az ív kapcsolata a lehető legegyszerűbb: $i=r\\alpha$.",
"j": [
"Gyakori értékek: $30^\\circ=\\frac\\pi6$, $45^\\circ=\\frac\\pi4$, $60^\\circ=\\frac\\pi3$, $90^\\circ=\\frac\\pi2$."
]
},
"Ív és körcikk": {
"m": "Az ív és a körcikk egyenesen arányos a középponti szöggel: az $\\frac\\alpha{360^\\circ}$ arány megmondja, a teljes kör hányad részéről van szó.",
"p": "Egy $60^\\circ$-os, $6$ cm sugarú körcikk íve $12\\pi\\cdot\\frac16=2\\pi\\approx6{,}28$ cm, területe $36\\pi\\cdot\\frac16=6\\pi\\approx18{,}85\\ \\text{cm}^2$."
},
"Kerületi és középponti szög tétele (emelt)": {
"m": "Ha a középpont a kerületi szög szárai között van, húzd be a csúcson átmenő átmérőt: két egyenlő szárú háromszög keletkezik (a szárak sugarak). Mindegyik külső szöge – a középponti szög egy-egy része – a kerületi szög megfelelő részének kétszerese. A másik két eset: ha a középpont a kerületi szög egyik szárán van, az $OCB$ háromszög egyenlő szárú, és a középponti szög ennek külső szöge, $2\\gamma$; ha a középpont a szögtartományon kívül van, ugyanígy az átmérővel, de különbséggel.",
"p": "Ha egy ívhez tartozó középponti szög $100^\\circ$, akkor minden hozzá tartozó kerületi szög $50^\\circ$."
},
"Kerületi szögek tétele (emelt)": {
"j": [
"Egy húr a kör két különböző ívén lévő pontokból általában különböző szögben látszik, és ez a két szög $180^\\circ$-ra egészíti ki egymást (ezért húrnégyszög a négyszög)."
]
},
"Látókör (emelt)": {
"m": "A kerületi szögek tételéből: egy körív minden pontjából az $AB$ húr ugyanakkora szögben látszik. Ezért az „$\\alpha$ szögben látszik” feltétel körívet ad – és az $AB$ egyenes másik oldalán ennek tükörképét.",
"j": [
"Szerkesztéskor a körív középpontja az $AB$ felezőmerőlegesén van, és a hozzá tartozó középponti szög $2\\alpha$."
]
},
"Thalész-tétel és megfordítása": {
"m": "Kösd össze a $C$ pontot a középponttal: két egyenlő szárú háromszög keletkezik (a szárak sugarak). Az alapon fekvő szögeik egyenlők, a nagy háromszög szögösszegéből $2\\alpha+2\\beta=180^\\circ$, tehát a $C$-nél lévő szög $\\alpha+\\beta=90^\\circ$. A megfordítás bizonyítása (emelt): legyen az $ABC$ háromszögben $C$-nél derékszög, és tükrözd $C$-t az $AB$ átfogó $F$ felezőpontjára. Az $ACBC^{\\prime}$ négyszög átlói felezik egymást, tehát paralelogramma, és mivel van derékszöge, téglalap. A téglalap átlói egyenlők, ezért $FA=FB=FC$: a $C$ pont rajta van az $AB$ átmérőjű körön.",
"j": [
"A Thalész-tétel a kerületi és középponti szög tételének speciális esete: az átmérőhöz tartozó középponti szög $180^\\circ$, a kerületi szög ennek a fele.",
"Alkalmazás: derékszög szerkesztése, illetve külső pontból érintő szerkesztése – az érintési pont azon a Thalész-körön van, amelynek átmérője a pontot a középponttal összekötő szakasz."
]
}
},
"vektorok": {
"Vektor": {
"m": "A vektor nem egy konkrét szakasz, hanem egy „eltolás”: mennyit és merre kell mozdulni. Ezért minden egyenlő hosszú, egyirányú irányított szakasz ugyanazt a vektort jelöli, bárhol van is.",
"j": [
"Egy pont helyvektora az origóból a pontba mutató vektor – koordinátái megegyeznek a pont koordinátáival."
]
},
"Műveletek": {
"m": "Összeadás: előbb az egyik eltolást végzed el, utána a másikat – az összeg a kettő együtt (háromszögszabály). Közös kezdőpontból felmérve az $\\vec a-\\vec b$ a $\\vec b$ végpontjából az $\\vec a$ végpontjába mutat.",
"p": "$\\overrightarrow{AB}=\\vec b-\\vec a$, ahol $\\vec a$ és $\\vec b$ az $A$ és a $B$ pont helyvektora."
},
"Műveleti azonosságok (emelt)": {
"j": [
"Ezek miatt lehet a vektorokkal ugyanúgy számolni, mint a számokkal: zárójelet felbontani, kiemelni, rendezni."
]
},
"Koordináták": {
"p": "$\\vec a(3;-1)$, $\\vec b(-2;4)$: $\\vec a+\\vec b=(1;3)$, $2\\vec a-\\vec b=(8;-6)$, $|\\vec a|=\\sqrt{10}$.",
"j": [
"Az $\\vec i(1;0)$ és a $\\vec j(0;1)$ egységvektorok; az $\\vec a(a_1;a_2)$ azt jelenti: $a_1$-et lépünk jobbra és $a_2$-t fel."
]
},
"Vektorfelbontás (emelt)": {
"m": "A sík kétdimenziós: két nem párhuzamos irány már „kifeszíti”, vagyis bármely vektor elérhető úgy, hogy az egyik irányban $\\alpha$-t, a másikban $\\beta$-t lépünk. A koordináták is ilyen felbontást adnak, $\\vec i$ és $\\vec j$ szerint.",
"p": "$\\vec c(5;1)$ felbontása $\\vec a(1;1)$ és $\\vec b(1;-1)$ szerint: $\\alpha+\\beta=5$ és $\\alpha-\\beta=1$, tehát $\\vec c=3\\vec a+2\\vec b$."
},
"Skaláris szorzat (emelt)": {
"m": "A skaláris szorzat egy szám, amely azt méri, mennyire mutat a két vektor „egy irányba”: hegyesszögnél pozitív, derékszögnél $0$, tompaszögnél negatív.",
"j": [
"Szemléletesen: $\\vec a\\cdot\\vec b$ az $|\\vec a|$ és a $\\vec b$ vektor $\\vec a$ egyenesére eső (előjeles) vetületének szorzata.",
"A $(\\vec a\\cdot\\vec b)\\vec c$ egy $\\vec c$ irányú vektor, az $\\vec a(\\vec b\\cdot\\vec c)$ pedig $\\vec a$ irányú – a zárójelek nem helyezhetők át."
]
},
"Koordinátákból (emelt)": {
"m": "Bizonyítás: ha a vektorok párhuzamosak vagy valamelyik nullvektor, külön ellenőrizhető. Egyébként vegyük fel őket közös kezdőpontból: $\\vec a$, $\\vec b$ és $\\vec a-\\vec b$ háromszöget alkot. Koszinusztétel: $|\\vec a-\\vec b|^2=|\\vec a|^2+|\\vec b|^2-2|\\vec a||\\vec b|\\cos\\gamma$. Koordinátákkal: $(a_1-b_1)^2+(a_2-b_2)^2=a_1^2+a_2^2+b_1^2+b_2^2-2|\\vec a||\\vec b|\\cos\\gamma$. Kifejtve és egyszerűsítve: $-2a_1b_1-2a_2b_2=-2|\\vec a||\\vec b|\\cos\\gamma$, tehát $|\\vec a||\\vec b|\\cos\\gamma=a_1b_1+a_2b_2$.",
"p": "$\\vec a(1;2)$ és $\\vec b(4;-2)$: $\\vec a\\cdot\\vec b=4-4=0$, tehát merőlegesek.",
"j": [
"Szög: $\\vec a(1;0)$ és $\\vec b(1;1)$ esetén $\\cos\\gamma=\\frac1{1\\cdot\\sqrt2}$, tehát $\\gamma=45^\\circ$."
]
},
"$90^\\circ$-os elforgatott (emelt)": {
"m": "Ellenőrzés skaláris szorzattal: $(a_1;a_2)\\cdot(-a_2;a_1)=-a_1a_2+a_2a_1=0$, tehát valóban merőleges, és a hossza is ugyanaz.",
"j": [
"Így kapod egy egyenes normálvektorát az irányvektorából (és fordítva)."
],
"ref": "koord-pont-egyenes"
}
},
"szogfuggvenyek": {
"Hegyesszögek": {
"m": "Hasonló derékszögű háromszögekben az oldalarányok azonosak, ezért ezek az arányok csak a szögtől függenek – így tekinthetők a szög függvényének.",
"p": "Egy $5$ m hosszú létra a talajjal $70^\\circ$-os szöget zár be: a falon $5\\sin70^\\circ\\approx4{,}70$ m magasra ér.",
"j": [
"Mivel a befogó rövidebb az átfogónál, hegyesszögre $0<\\sin\\alpha<1$ és $0<\\cos\\alpha<1$; a tangens bármilyen pozitív szám lehet.",
"Szög visszakeresése számológéppel: ha $\\cos\\alpha=0{,}3$, a $\\cos^{-1}$ gomb adja meg a szöget: $\\alpha\\approx72{,}54^\\circ$ (a gép fok, azaz DEG módban legyen). A $\\sin^{-1}$ gomb pozitív értékre mindig hegyesszöget ad; ha a szög tompaszög is lehet, a másik megoldás $180^\\circ-\\alpha$."
]
},
"Összefüggések": {
"m": "A $\\sin^2\\alpha+\\cos^2\\alpha=1$ a Pitagorasz-tétel egységnyi átfogójú derékszögű háromszögben (vagy az egységkörön: a pont távolsága az origótól $1$).",
"j": [
"Egy szögfüggvényből a többi: ha $\\cos\\alpha=\\frac{12}{13}$ és $\\alpha$ hegyesszög, akkor $\\sin\\alpha=\\sqrt{1-\\frac{144}{169}}=\\frac5{13}$ és $\\mathrm{tg}\\,\\alpha=\\frac5{12}$."
]
},
"Nevezetes szögek": {
"m": "Két háromszögből olvashatók le: a szabályos háromszög felezésével kapott $30^\\circ$–$60^\\circ$–$90^\\circ$-os háromszögből (oldalai $1$, $\\sqrt3$, $2$) és az egyenlő szárú derékszögű háromszögből (oldalai $1$, $1$, $\\sqrt2$)."
},
"Általános definíció (emelt)": {
"m": "A derékszögű háromszöges definíció csak hegyesszögre működik; az egységvektoros bármilyen szögre (tompaszögre, negatív szögre, $360^\\circ$-nál nagyobbra) értelmes, és hegyesszögre ugyanazt adja."
},
"Előjelek negyedenként": {
"m": "Az előjel a forgatott egységvektor koordinátáinak előjele: a $\\cos$ az első (vízszintes), a $\\sin$ a második (függőleges) koordináta, a tangens a kettő hányadosa."
},
"Addíciós tételek (emelt)": {
"j": [
"Ezekből jön a többi azonosság: $\\beta=\\alpha$ helyettesítéssel a kétszeres szögek, $\\beta=90^\\circ$ vagy $180^\\circ$ helyettesítéssel a pót- és kiegészítő szögekre vonatkozó összefüggések.",
"Gyakori hiba: $\\sin(\\alpha+\\beta)\\ne\\sin\\alpha+\\sin\\beta$ (pl. $\\sin90^\\circ=1$, de $\\sin45^\\circ+\\sin45^\\circ=\\sqrt2$)."
]
}
},
"sin-cos-tetel": {
"Szinusztétel": {
"m": "Szavakkal: a háromszög oldalai úgy aránylanak egymáshoz, mint a velük szemközti szögek szinuszai – nagyobb szöggel szemben nagyobb oldal van. A közös arány a körülírt kör átmérője. A magasságos bizonyításban tompaszögnél a kiegészítő szög szinuszát használod, ami ugyanannyi; a harmadik oldalpárra ugyanígy.",
"p": "$a=8$, $\\alpha=35^\\circ$, $\\beta=65^\\circ$: $b=\\frac{8\\sin65^\\circ}{\\sin35^\\circ}\\approx12{,}64$.",
"j": [
"Bizonyítás vázlata: a $C$-ből induló magasság kétféleképpen felírva $m=b\\sin\\alpha=a\\sin\\beta$, ebből $\\frac a{\\sin\\alpha}=\\frac b{\\sin\\beta}$."
]
},
"Koszinusztétel": {
"m": "Az általánosított Pitagorasz-tétel: a $-2ab\\cos\\gamma$ tag „javítja” a Pitagorasz-tételt, ha $\\gamma$ nem derékszög. Hegyesszögnél $c^2<a^2+b^2$, tompaszögnél $c^2>a^2+b^2$ (mert ott $\\cos\\gamma<0$). Bizonyítás vektorokkal: legyen $\\vec a=\\overrightarrow{CB}$, $\\vec b=\\overrightarrow{CA}$. Ekkor $\\overrightarrow{AB}=\\vec a-\\vec b$, és $c^2=(\\vec a-\\vec b)^2=a^2+b^2-2\\vec a\\cdot\\vec b=a^2+b^2-2ab\\cos\\gamma$. Koordinátákkal: $C=(0;0)$, $B=(a;0)$, $A=(b\\cos\\gamma;b\\sin\\gamma)$; $c^2=(a-b\\cos\\gamma)^2+b^2\\sin^2\\gamma=a^2+b^2-2ab\\cos\\gamma$.",
"j": [
"Döntési szabály: ha ismert egy oldal és a vele szemközti szög → szinusztétel; ha nincs ilyen pár (két oldal és a közbezárt szög, vagy három oldal) → koszinusztétel.",
"Három oldalból a legnagyobb oldallal szemközti szöggel kezdd: a koszinusz előjele megmutatja, tompaszög-e – utána a többi szögnél már nincs kétértelműség."
]
},
"Kétértelmű eset": {
"m": "Az ok: a szinusz nem határozza meg egyértelműen a szöget, mert $\\sin\\alpha=\\sin(180^\\circ-\\alpha)$. Szerkesztéskor: a megadott oldal végpontja körüli kör két pontban is metszheti a szög másik szárát.",
"p": "$a=6$, $b=8$, $\\alpha=40^\\circ$: $\\sin\\beta=\\frac{8\\sin40^\\circ}6\\approx0{,}857$, így $\\beta\\approx59^\\circ$ vagy $\\beta\\approx121^\\circ$. Mindkettő lehetséges ($40^\\circ+121^\\circ<180^\\circ$), tehát két különböző háromszög van.",
"j": [
"Ha a nagyobbik oldallal szemközti szög adott, nincs kétértelműség: a kisebbik oldallal szemközti szög csak hegyesszög lehet."
]
}
},
"koord-pont-egyenes": {
"Távolság, felezőpont": {
"m": "A távolság képlete a Pitagorasz-tétel: a koordináták különbségei egy derékszögű háromszög befogói, a távolság az átfogó. A felezőpont koordinátái a végpontok koordinátáinak átlagai.",
"j": [
"Ha a felezőpont és az egyik végpont ismert, a másik végpont koordinátánként $B=2F-A$."
]
},
"Harmadolópont, súlypont (emelt)": {
"j": [
"Általános osztópont: az $AB$ szakaszt $A$ felől $m:n$ arányban osztó pont helyvektora $\\frac{n\\vec a+m\\vec b}{m+n}$ – a közelebbi végpont kapja a nagyobb súlyt."
]
},
"Iránytényezős alak": {
"m": "Az $m$ megmondja, mennyit lép fel (vagy le) az egyenes, ha egyet jobbra lépsz; a $b$ azt, hol metszi az $y$ tengelyt.",
"p": "Az $A(1;2)$ és $B(3;8)$ ponton átmenő egyenes: $m=\\frac{8-2}{3-1}=3$, és $2=3\\cdot1+b$-ből $b=-1$, tehát $y=3x-1$.",
"j": [
"A függőleges egyenesnek ($x=c$) nincs meredeksége – ezért általánosabb a normálvektoros alak, amely ezt is leírja."
]
},
"Normálvektoros alak (emelt)": {
"m": "A normálvektor az egyenesre merőleges vektor, és az egyenletből azonnal leolvasható: az $Ax+By=C$ egyenes egyik normálvektora $(A;B)$.",
"j": [
"Egy pont akkor van az egyenesen, ha a koordinátáit behelyettesítve egyenlőséget kapsz."
]
},
"Irányvektoros alak (emelt)": {
"p": "$\\vec v(2;5)$ irányvektor és $P_0(1;-1)$: a normálvektor $(5;-2)$, az egyenlet $5x-2y=5\\cdot1-2\\cdot(-1)=7$.",
"j": [
"Két pontból az irányvektor: $\\overrightarrow{AB}$."
]
},
"Párhuzamosság, merőlegesség": {
"m": "Merőlegesnél a meredekségek egymás „negatív reciprokai”: ha az egyik egyenes $2$-t lép fel egy lépésre, a rá merőleges $\\frac12$-et lép le. Ok: az $(1;m)$ irányvektor $90^\\circ$-os elforgatottja $(-m;1)$, ennek meredeksége $-\\frac1m$.",
"j": [
"A függőleges és a vízszintes egyenes merőleges, de erre az $m_1m_2=-1$ nem alkalmazható (a függőlegesnek nincs meredeksége)."
]
},
"Hajlásszög (emelt)": {
"p": "$y=2x$ és $y=3x$: $\\mathrm{tg}\\,\\varphi=\\left|\\frac{3-2}{1+6}\\right|=\\frac17$, tehát $\\varphi\\approx8{,}1^\\circ$.",
"j": [
"Az abszolút érték azért kell, mert a hajlásszög a két szög közül a kisebbik ($0^\\circ$ és $90^\\circ$ közé esik)."
]
}
},
"koord-kor-parabola": {
"A kör egyenlete": {
"j": [
"Egy pont a körön belül van, ha $(x-u)^2+(y-v)^2<r^2$, kívül, ha $(x-u)^2+(y-v)^2>r^2$.",
"Origó középpontú kör: $x^2+y^2=r^2$."
]
},
"Kör és másodfokú egyenlet (emelt)": {
"p": "$x^2+y^2+4x-10y+20=0$: $(x+2)^2-4+(y-5)^2-25+20=0$, azaz $(x+2)^2+(y-5)^2=9$ – a középpont $(-2;5)$, a sugár $3$."
},
"Kör és egyenes (emelt)": {
"p": "$x^2+y^2=25$ és $y=x+1$: $x^2+(x+1)^2=25\\Rightarrow x^2+x-12=0\\Rightarrow x=3$ vagy $x=-4$; a metszéspontok $(3;4)$ és $(-4;-3)$.",
"j": [
"Számolás nélkül is dönthetsz: ha a középpont és az egyenes távolsága kisebb $r$-nél, szelő; egyenlő vele, érintő; nagyobb, nincs közös pont."
]
},
"Érintő (emelt)": {
"p": "Az $x^2+y^2=25$ kör $P_0(3;4)$ pontjában a normálvektor $\\overrightarrow{CP_0}=(3;4)$, az érintő egyenlete $3x+4y=25$.",
"j": [
"Origó középpontú körnél általában: a $P_0(x_0;y_0)$ pontbeli érintő $x_0x+y_0y=r^2$."
]
},
"Két kör (emelt)": {
"m": "Képzeld el a két kört a középpontjaikat összekötő egyenes mentén: a sugarak összegét és különbségét kell a középpontok távolságával összevetni – mint két érme egymáshoz képesti helyzeténél."
},
"Parabola (emelt)": {
"m": "Az $x^2=2py$ egyenletben minél nagyobb a $p$, annál laposabb a parabola, és annál messzebb van a fókusz a csúcstól.",
"j": [
"Az $y=ax^2$ parabolánál $a=\\frac1{2p}$, tehát a fókusz a $\\left(0;\\frac1{4a}\\right)$ pontban van."
]
}
},
"terulet": {
"Háromszög": {
"m": "Mindegyik ugyanazt a területet adja, csak más adatokból – a feladat adatai döntik el, melyiket használod. Oldal és magasság → $\\frac{am_a}2$; két oldal és a közbezárt szög → $\\frac{ab\\sin\\gamma}2$; három oldal → Hérón-képlet; beírt kör → $t=s\\cdot r$. Bizonyítások: $t=\\frac{ab\\sin\\gamma}2$, mert $m_a=b\\sin\\gamma$ (derékszögű háromszögből) és $t=\\frac{a\\cdot m_a}2$. $t=sr$: a beírt kör középpontját a csúcsokkal összekötve három háromszöget kapunk, magasságuk $r$: $t=\\frac{ar}2+\\frac{br}2+\\frac{cr}2=sr$."
},
"Négyszögek": {
"m": "Minden képlet téglalapra vagy háromszögekre vezethető vissza: a paralelogrammáról egy háromszöget levágva és áttolva téglalap lesz ($a\\cdot m_a$); két egybevágó trapézból paralelogramma rakható ($\\frac{a+c}2m$). A trapézt az egyik átló két háromszögre is bontja: $\\frac{am}2+\\frac{cm}2$. A deltoidot a szimmetriaátló két egybevágó háromszögre bontja, mindkettő alapja $f$, magasságaik összege $e$: $\\frac{ef}2$.",
"j": [
"Az $\\frac{ef}2$ képlet minden olyan négyszögre igaz, amelynek átlói merőlegesek (deltoid, rombusz, négyzet)."
]
},
"Szabályos $n$-szög": {
"p": "Az $a$ oldalú szabályos hatszög 6 szabályos háromszögből áll: $t=6\\cdot\\frac{\\sqrt3}4a^2=\\frac{3\\sqrt3}2a^2$."
},
"Kör és részei": {
"m": "A körszelet a körcikkből úgy kapható, hogy levonjuk a két sugár és a húr alkotta háromszöget – az $\\frac{r^2\\sin\\alpha}2$ éppen ennek a területe (két oldal és a közbezárt szög képletével).",
"j": [
"$180^\\circ$-nál nagyobb középponti szögnél a háromszöget hozzá kell adni – mivel ekkor $\\sin\\alpha<0$, a képlet ezt automatikusan elvégzi."
],
"ref": "kor-geometria"
}
},
"terfogat": {
"Hasáb, henger": {
"m": "A hasáb (és a henger) minden, az alaplappal párhuzamos metszete egybevágó az alaplappal – „egyforma rétegekből áll”, ezért a térfogata alapterület × magasság.",
"j": [
"A henger palástja kiterítve téglalap: egyik oldala a magasság, a másik az alapkör kerülete – ezért a területe $2r\\pi m$."
]
},
"Gúla, kúp": {
"m": "Az $\\frac13$ szemléletesen: egy kocka felbontható három egybevágó gúlára, amelyek közös csúcsa a kocka egyik csúcsa, alaplapjaik pedig az ezt a csúcsot nem tartalmazó három lap – mindegyik térfogata a kocka harmada.",
"j": [
"A kúp palástja kiterítve körcikk, amelynek sugara az alkotó ($a$), íve az alapkör kerülete ($2r\\pi$) – a területe ezért $\\frac{2r\\pi\\cdot a}2=r\\pi a$."
]
},
"Gömb": {
"j": [
"Ha a sugár kétszeresére nő, a felszín $4$-szeresére, a térfogat $8$-szorosára nő.",
"Arkhimédész észrevétele: a gömb térfogata a köré írt henger térfogatának ($r^2\\pi\\cdot2r=2r^3\\pi$) a $\\frac23$-a."
]
},
"Csonkagúla": {
"m": "A csonkagúla egy nagy gúla, amelyből levágtak egy kisebb, hozzá hasonló gúlát – a térfogata a kettő különbsége, a képlet ennek rendezett alakja. Bizonyítás (emelt): egészítsük ki a csonkagúlát teljes gúlává; a kiegészítő kis gúla magassága $x$, a nagyé $m+x$. A kis gúla hasonló a nagyhoz, a területek aránya a magasságok arányának négyzete: $\\frac tT=\\left(\\frac x{m+x}\\right)^2$, így $\\frac{\\sqrt t}{\\sqrt T}=\\frac x{m+x}$, ebből $x=\\frac{m\\sqrt t}{\\sqrt T-\\sqrt t}$. $V=\\frac{T(m+x)}3-\\frac{tx}3=\\frac{Tm}3+\\frac{(T-t)x}3$, és $(T-t)x=(\\sqrt T-\\sqrt t)(\\sqrt T+\\sqrt t)\\cdot\\frac{m\\sqrt t}{\\sqrt T-\\sqrt t}=m(\\sqrt{Tt}+t)$. Tehát $V=\\frac m3(T+\\sqrt{Tt}+t)$. A csonkakúpnál $T=R^2\\pi$, $t=r^2\\pi$, $\\sqrt{Tt}=Rr\\pi$.",
"j": [
"$t=0$ esetén (ha a fedőlap egyetlen pont) visszakapod a gúla térfogatát: $\\frac{T\\cdot m}3$."
]
},
"Csonkakúp": {
"j": [
"$r=0$ esetén a kúp, $r=R$ esetén a henger térfogatát adja – így ellenőrizheted, jól emlékszel-e a képletre."
]
},
"Testek részei": {
"j": [
"A kocka testátlója $a\\sqrt3$, a téglatesté $\\sqrt{a^2+b^2+c^2}$ (kétszer alkalmazott Pitagorasz-tétel)."
]
},
"Testek csoportosítása": {
"m": "Más szempont az alak: a hasábnak és a hengernek két párhuzamos, egybevágó alaplapja van; a gúla és a kúp egy csúcsba fut össze; ha ezeket az alaplappal párhuzamosan elvágod, csonkagúlát, illetve csonkakúpot kapsz.",
"j": [
"Az egyenes hasáb oldalélei merőlegesek az alaplapra; a szabályos hasáb egyenes, és az alaplapja szabályos sokszög. A téglatest és a kocka is hasáb."
]
}
},
"stat-abrazolas": {
"Gyakoriság, relatív gyakoriság": {
"m": "A gyakoriság darabszám, a relatív gyakoriság arány – az utóbbi teszi összehasonlíthatóvá a különböző méretű adathalmazokat (pl. két eltérő létszámú osztály eredményeit).",
"j": [
"A relatív gyakoriságok összege mindig $1$ (azaz $100\\%$), a gyakoriságoké az adatok száma.",
"Kumulált gyakoriság: az adott értéknél nem nagyobb adatok száma – ebből olvasható le a medián és a kvartilisek helye."
]
},
"Osztályba sorolás": {
"p": "Testmagasságok osztályai: $150$–$159$, $160$–$169$, $170$–$179$ cm; minden adat pontosan egy osztályba kerül. Hisztogramon az osztályok oszlopai hézag nélkül, egymás mellett állnak.",
"j": [
"Osztályba sorolás után az egyes adatok elvesznek: az átlagot ilyenkor az osztályközepekkel, súlyozott átlaggal becsüljük."
]
},
"Diagramtípusok": {
"m": "A diagram típusát a kérdés dönti el: arányt mutatni → kör; összehasonlítani → oszlop; időbeli változást → vonal; az eloszlás közepét és szóródását → sodrófa.",
"p": "Sodrófa: a doboz a középső $50\\%$ adatot fogja közre (az alsó és a felső kvartilis között), a benne lévő vonal a medián, a „bajuszok” a minimumig és a maximumig érnek.",
"j": [
"Az alsó kvartilis a rendezett adatsor alsó felének, a felső kvartilis a felső felének a mediánja."
]
},
"Véletlenszerű mintavétel": {
"m": "A cél, hogy a minta „kicsiben” olyan legyen, mint a teljes sokaság. Ha bizonyos csoportok nagyobb eséllyel kerülnek be (torzított minta), a következtetés hamis lesz – akármilyen nagy is a minta.",
"p": "Egy online szavazás nem véletlen minta: csak azok szavaznak, akik látják, és akiket érdekel a téma."
},
"Grafikus manipuláció": {
"p": "Ha az oszlopdiagram függőleges tengelye $95$-nél kezdődik, a $96$-os és a $98$-as oszlop közti különbség háromszorosnak látszik, pedig csak kb. $2\\%$.",
"j": [
"Képes diagramnál, ha egy kép oldalait kétszeresére nagyítják, a területe négyszeres lesz – a szem a területet érzékeli, így a különbség eltúlzottnak tűnik."
]
}
},
"stat-mutatok": {
"Átlag (számtani közép)": {
"m": "Az átlag az az érték, amelyet minden adat felvenne, ha az összeget egyenlően osztanánk szét. Az átlagtól mért eltérések összege mindig $0$.",
"j": [
"Ha minden adathoz $c$-t adunk, az átlag $c$-vel nő; ha minden adatot $k$-val szorzunk, az átlag is $k$-szorosára változik.",
"Egy kiugró érték erősen elhúzza az átlagot: az $1;2;3;4;100$ átlaga $22$."
]
},
"Medián": {
"p": "$3;7;1;9;4$ rendezve $1;3;4;7;9$, a medián $4$. A $2;5;8;10$ mediánja $\\frac{5+8}2=6{,}5$.",
"j": [
"A medián nem érzékeny a kiugró értékekre: az $1;2;3;4;100$ mediánja $3$.",
"Az adatok legalább fele nem nagyobb a mediánnál, és legalább fele nem kisebb nála.",
"A medián a rendezett adatsort két félre osztja; a két fél mediánja az alsó és a felső kvartilis ($Q_1$ és $Q_3$). A három érték együtt négy, nagyjából egyenlő elemszámú részre bontja az adatokat."
]
},
"Módusz": {
"p": "A $2;3;3;5;5;7$ adatsornak két módusza van: a $3$ és az $5$."
},
"Terjedelem": {
"j": [
"Csak a két szélső adattól függ, ezért egyetlen kiugró érték nagyon megnöveli – a szóródást pontosabban a szórás méri."
]
},
"Szórás": {
"m": "A szórás azt méri, átlagosan mennyire térnek el az adatok az átlagtól. A négyzetre emelés két okból kell: a pozitív és a negatív eltérések ne oltsák ki egymást, és a nagy eltérések jobban számítsanak. A gyökvonás a végén visszahozza az eredeti mértékegységet.",
"p": "A $4;4;4;4$ szórása $0$ (nincs eltérés). Az $1;3;5;7$ átlaga $4$, eltérései $-3;-1;1;3$, így $\\sigma=\\sqrt{\\frac{9+1+1+9}4}=\\sqrt5\\approx2{,}24$.",
"j": [
"Ha minden adathoz $c$-t adunk, a szórás nem változik; ha minden adatot $k$-val szorzunk, a szórás $|k|$-szorosára változik.",
"A szórás négyzete a variancia ($\\sigma^2$)."
]
},
"Súlyozott átlag (emelt)": {
"m": "Amelyik adatnak nagyobb a súlya, az többször „számít”: mintha minden $x_i$-t $w_i$-szer írtunk volna le, és ezek közönséges átlagát vennénk."
},
"Átlagos abszolút eltérés (emelt)": {
"p": "Az $1;3;5;7$ átlaga $4$, az átlagtól mért átlagos abszolút eltérés $\\frac{3+1+1+3}4=2$ (a szórás ugyanitt $\\approx2{,}24$).",
"j": [
"Mindig legfeljebb akkora, mint a szórás: az egyik az eltérések számtani, a másik a négyzetes közepe – és $A\\le Q$."
]
},
"Középérték választása (emelt)": {
"p": "Egy cég 9 dolgozója havi $400$ ezer, a vezetője $4$ millió forintot keres: az átlag $760$ ezer, a medián $400$ ezer forint – a medián írja le jobban a tipikus fizetést."
},
"Adathalmazok összehasonlítása, következtetés": {
"p": "Két töltőgép mérései: $498;500;502$ g, illetve $490;500;510$ g. Mindkettő átlaga $500$ g, de a szórás $\\approx1{,}63$ g és $\\approx8{,}16$ g: az első gép egyenletesebben tölt.",
"j": [
"Következtetésnél (emelt) csak azt állítsd, amit az adatok megmutatnak: kis vagy egyoldalú mintából nem lehet az egész csoportra következtetni, és ha két mennyiség együtt változik, abból még nem következik, hogy az egyik okozza a másikat."
]
}
},
"valoszinuseg": {
"Eseménytér, esemény": {
"p": "Kockadobásnál $\\Omega=\\{1;2;3;4;5;6\\}$; a „páros számot dobunk” esemény a $\\{2;4;6\\}$ részhalmaz.",
"j": [
"Egy $n$ elemű eseménytérnek $2^n$ eseménye van (ennyi részhalmaza)."
]
},
"Műveletek": {
"m": "Az eseményekkel ugyanúgy számolunk, mint a halmazokkal: az összeg az unió, a szorzat a metszet – csak a jelölés más.",
"p": "Kockadobásnál $A$ = páros, $B$ = $3$-nál nagyobb: $A+B=\\{2;4;5;6\\}$, $AB=\\{4;6\\}$, $\\overline A=\\{1;3;5\\}$.",
"ref": "halmazok"
},
"Klasszikus modell": {
"m": "A feltétel kulcsfontosságú: csak akkor oszthatunk, ha minden elemi esemény ugyanolyan valószínű. Két kocka összegénél a $2$ és a $7$ nem egyformán valószínű – ezért a $36$ rendezett pár az elemi esemény, nem a $11$-féle összeg.",
"j": [
"A kedvező és az összes eset megszámolása kombinatorikai feladat."
],
"ref": "kombinatorika"
},
"Alapszabályok": {
"m": "A $P(A+B)$ képlet a logikai szita: a közös részt ($AB$) kétszer számolnánk, ezért egyszer levonjuk.",
"p": "32 lapos magyar kártyából pirosat vagy ászt húzunk: $\\frac8{32}+\\frac4{32}-\\frac1{32}=\\frac{11}{32}$.",
"j": [
"„Legalább egy” típusú kérdésnél a komplementer a legegyszerűbb: annak esélye, hogy 4 dobásból legalább egy hatos, $1-\\left(\\frac56\\right)^4\\approx0{,}518$."
]
},
"Relatív gyakoriság és valószínűség": {
"m": "A valószínűség a relatív gyakoriság „hosszú távú” értéke: egy érmével 10 dobásból könnyen lehet 7 fej, de 10 000 dobásnál a fejek aránya már nagyon közel lesz a feléhez.",
"j": [
"A véletlennek nincs memóriája: ha ötször egymás után fej jött ki, a következő dobásnál is $\\frac12$ a fej valószínűsége."
]
},
"Geometriai valószínűség": {
"p": "Egy $10$ cm-es szakaszon véletlenszerűen pontot választunk: annak esélye, hogy a felezőponttól legfeljebb $2$ cm-re esik, $P=\\frac4{10}=0{,}4$."
},
"Független események": {
"m": "Független: az egyik bekövetkezése nem változtat a másik esélyén. Ilyen két külön kockadobás – de nem ilyen két visszatevés nélküli húzás.",
"p": "Két kockával mindkettő hatos: $\\frac16\\cdot\\frac16=\\frac1{36}$.",
"j": [
"Ne keverd a kizáró eseményekkel: két pozitív valószínűségű, egymást kizáró esemény sosem független – ha az egyik bekövetkezik, a másik biztosan nem."
]
},
"Feltételes valószínűség (emelt)": {
"m": "A feltétel „leszűkíti az eseményteret”: ha tudjuk, hogy $B$ bekövetkezett, már csak $B$-n belül számolunk, és azt nézzük, $B$-nek mekkora része tartozik $A$-hoz is.",
"p": "Kockadobás, $B$ = páros, $A$ = $4$-nél nagyobb: $P(A\\mid B)=\\frac{P(\\{6\\})}{P(\\{2;4;6\\})}=\\frac{1/6}{1/2}=\\frac13$ – a három páros szám közül egy nagyobb $4$-nél.",
"j": [
"Általában $P(A\\mid B)\\ne P(B\\mid A)$: annak esélye, hogy egy pozitív teszt mellett valaki beteg, egészen más, mint annak, hogy egy beteg tesztje pozitív.",
"Átrendezve a szorzási szabályt kapjuk: $P(AB)=P(B)\\cdot P(A\\mid B)$ – visszatevés nélküli húzásoknál így szorozzuk egymás után a valószínűségeket."
]
},
"Várható érték": {
"m": "Nem feltétlenül felvehető érték: kockadobásnál $E=\\frac{1+2+\\dots+6}6=3{,}5$, pedig $3{,}5$-öt nem lehet dobni. Azt mutatja meg, mennyi az eredmények átlaga sok ismétlés után.",
"p": "$100$ Ft-ért dobhatsz egy kockával, hatosnál $500$ Ft-ot kapsz. A nyereséged várható értéke $\\frac16\\cdot400+\\frac56\\cdot(-100)=-\\frac{100}6\\approx-16{,}7$ Ft – hosszú távon veszítesz."
}
},
"eloszlasok": {
"Binomiális eloszlás": {
"m": "Három feltétel kell hozzá: rögzített számú ($n$) kísérlet, a kísérletek függetlenek, és a „siker” valószínűsége mindig ugyanaz ($p$). Ilyen a visszatevéses húzás vagy az ismételt kockadobás.",
"p": "Egy kockával 5-ször dobunk; annak valószínűsége, hogy pontosan 2 hatos lesz: $\\binom52\\left(\\frac16\\right)^2\\left(\\frac56\\right)^3=10\\cdot\\frac{125}{7776}\\approx0{,}161$.",
"j": [
"A $k=0,1,\\dots,n$ értékek valószínűségeinek összege $1$ – ez éppen a binomiális tétel: $\\big(p+(1-p)\\big)^n=1$."
],
"ref": "binomialis-tetel"
},
"Hipergeometriai eloszlás": {
"m": "A képlet a klasszikus valószínűség: az összes eset $\\binom Nn$ (ennyiféleképpen húzhatunk $n$ elemet), a kedvező esetekben a $k$ kedvezőt az $M$ kedvezőből, a maradék $n-k$-t a többi $N-M$ elemből választjuk.",
"p": "Egy dobozban $10$ golyó van, ebből $4$ piros. Visszatevés nélkül $3$-at húzva pontosan $2$ piros: $\\frac{\\binom42\\binom61}{\\binom{10}3}=\\frac{6\\cdot6}{120}=0{,}3$.",
"j": [
"Ha $N$ sokkal nagyobb $n$-nél, a visszatevés alig számít, és a hipergeometriai eloszlás jól közelíthető a $p=\\frac MN$ paraméterű binomiálissal."
]
}
}
};
window.CARD_HOME = {"halmazok:4": 2, "logika:0": 7, "logika:1": 7, "kombinatorika:3": 3, "kombinatorika:5": -2, "grafok:2": 5, "grafok:4": 2, "oszthatosag:4": 5, "szamhalmazok:3": 4, "algebrai-kifejezesek:0": 1, "algebrai-kifejezesek:3": 3, "algebrai-kifejezesek:4": 0, "linearis:0": 0, "linearis:1": 3, "magasabb-gyokos:0": 1, "magasabb-gyokos:1": 2, "magasabb-gyokos:2": 0, "exp-log-egyenletek:1": 1, "egyenlotlensegek:0": 1, "egyenlotlensegek:2": 3, "egyenlotlensegek:3": 0, "kozepertekek:0": 1, "fuggveny-fogalom:1": 6, "alapfuggvenyek:4": 8, "transzformaciok:1": 2, "fuggveny-jellemzes:2": 5, "sorozatok:0": 3, "sorozatok:1": 5, "sorozatok:2": 4, "penzugy:1": 1, "hatarertek:1": 1, "derivalt:3": 3, "fuggvenyvizsgalat:1": 2, "terelemek:2": 5, "ponthalmazok:0": 1, "ponthalmazok:1": 3, "ponthalmazok:2": 2, "egybevagosag:0": 4, "haromszogek:1": 8, "haromszogek:2": 8, "negyszog-sokszog:2": 4, "kor-geometria:1": 7, "kor-geometria:2": 2, "vektorok:4": 4, "szogfuggvenyek:2": 5, "szogfuggvenyek:3": 5, "koord-pont-egyenes:0": 0, "koord-pont-egyenes:1": 1, "koord-pont-egyenes:3": 5, "koord-pont-egyenes:4": 1, "terulet:0": 0, "terulet:1": 0, "terulet:2": 0, "terulet:3": 1, "terfogat:0": 1, "stat-abrazolas:0": 0, "stat-abrazolas:1": 2, "stat-abrazolas:3": 3, "valoszinuseg:0": 2, "eloszlasok:2": 0};

;

/* A lecke lényege egy mondatban (a lecke fejlécében, kiemelt kulcsrésszel). A **…** rész sárga kiemelést kap. */
window.LENYEG = {
  "halmazok": "A halmazműveleteket (unió, metszet, különbség, komplementer) Venn-diagramon a legkönnyebb átlátni, a darabszámokat pedig a **logikai szita** adja.",
  "szamossag": "Két halmaz akkor egyenlő számosságú, ha **kölcsönösen egyértelmű megfeleltetés** létesíthető köztük; így látható be, hogy a racionális számok megszámlálhatóan, a valós számok viszont nem megszámlálhatóan végtelen sokan vannak.",
  "logika": "A logikai műveletek igazságértéke **igazságtáblázatból** olvasható le; a leggyakoribb csapda, hogy a „ha $A$, akkor $B$” állítás csak akkor hamis, ha $A$ igaz és $B$ hamis.",
  "bizonyitas": "Egy állítást közvetlenül, indirekt úton (a tagadásából ellentmondásra jutva) vagy teljes indukcióval bizonyíthatsz, de mindig azzal kezdd, hogy **pontosan leírod, mi a feltétel és mi az állítás**.",
  "kombinatorika": "Minden „hányféleképpen?” kérdés **három kérdéssel** dől el: mindet sorba rendezed vagy csak néhányat választasz, számít-e a sorrend, és lehet-e ismétlés – a válaszokból tudod, melyik képlet kell.",
  "binomialis-tetel": "Az $(a+b)^n$ kifejtésében az $a^{n-k}b^k$ tag együtthatója $\\binom nk$, ezért az együtthatók sorban **a Pascal-háromszög $n$-edik sorát** adják.",
  "grafok": "Minden gráfban **a fokszámok összege az élek számának kétszerese**, ezért a páratlan fokú pontok száma mindig páros; erre a tényre sok gráfos feladat épül.",
  "arany-szazalek": "Százalékszámításnál mindig az legyen az első kérdésed, hogy **mi a 100%, mihez viszonyítasz**; minden változást szorzóval írj le, és egymás utáni változásoknál a szorzók összeszorzódnak.",
  "oszthatosag": "Minden 1-nél nagyobb egész szám **egyértelműen felbontható prímszámok szorzatára**; ebből a felbontásból számolod a legnagyobb közös osztót, a legkisebb közös többszöröst és az osztók számát.",
  "szamrendszerek": "A $b$ alapú számrendszerben minden helyiérték **$b$ valamelyik hatványa**: tízesbe a helyiértékek szerint összegezve váltasz át, tízesből pedig $b$-vel ismételten osztva, a maradékokat alulról felfelé olvasva.",
  "szamhalmazok": "A számhalmazok egymásba ágyazódnak ($\\mathbb N\\subset\\mathbb Z\\subset\\mathbb Q\\subset\\mathbb R$), és **egy szám akkor racionális, ha felírható két egész szám hányadosaként** – tizedes tört alakja véges vagy végtelen szakaszos.",
  "hatvany-gyok": "A hatványozás azonosságai törtkitevőre is érvényesek, mert $a^{\\frac pq}=\\sqrt[q]{a^p}$; **páros kitevőjű gyök alatt nem állhat negatív szám, és az értéke sem negatív**.",
  "logaritmus": "**$\\log_a b$ az a kitevő, amelyre $a$-t emelve $b$-t kapod**; az azonosságai a hatványozás azonosságaiból következnek, és csak pozitív szám logaritmusa értelmezett ($a>0$, $a\\ne1$).",
  "algebrai-kifejezesek": "Az algebrai kifejezéseket **a nevezetes azonosságokkal és kiemeléssel** alakítod szorzattá vagy egyszerűbb alakra; törtes kifejezésnél előbb mindig írd fel, mikor lenne nulla a nevező.",
  "egyenlet-alapok": "Egyenletmegoldáskor **ekvivalens átalakításokra** törekedj; ha nem ekvivalens lépést teszel (négyzetre emelés, szorzás ismeretlent tartalmazó kifejezéssel), a kapott gyököket ellenőrizned kell, és mindig figyelj az értelmezési tartományra.",
  "linearis": "Az elsőfokú egyenletet a **mérlegelvvel** oldod meg: mindkét oldalon ugyanazt a műveletet végzed; szöveges feladatnál az a döntő lépés, hogy pontosan megnevezed, mi az ismeretlen.",
  "masodfoku": "Az $ax^2+bx+c=0$ egyenlet valós megoldásainak számát **a diszkrimináns előjele** dönti el; a gyököket a megoldóképlet adja, az összegüket és a szorzatukat a Viète-formulák.",
  "magasabb-gyokos": "Gyökös egyenletnél a négyzetre emelés hamis gyököt hozhat, ezért **minden kapott gyököt ellenőrizni kell** (vagy előre kikötni, hogy mindkét oldal nemnegatív); abszolútértékes egyenletnél esetszétválasztással dolgozol.",
  "exp-log-egyenletek": "Exponenciális egyenletnél **közös alapra hozol**, vagy mindkét oldal logaritmusát veszed; logaritmusos egyenletnél a megoldás előtt kikötöd, hogy minden logaritmus argumentuma pozitív.",
  "trig-egyenletek": "A trigonometrikus egyenleteknek a periodicitás miatt **általában végtelen sok megoldásuk van**: az alapmegoldás mellé mindig írd oda a periódust ($k\\cdot 2\\pi$ vagy $k\\cdot\\pi$, $k\\in\\mathbb Z$), és nézd meg, nincs-e egy perióduson belül második megoldás is.",
  "egyenlotlensegek": "Egyenlőtlenségnél **negatív számmal szorozva vagy osztva megfordul a reláció**; a másodfokú és a törtes egyenlőtlenségeket a zérushelyek és az előjelvizsgálat segítségével oldod meg.",
  "kozepertekek": "Nemnegatív számok **számtani közepe mindig legalább akkora, mint a mértani közepük**, és egyenlőség csak akkor áll fenn, ha a számok egyenlők; ezzel szélsőérték-feladatok is megoldhatók.",
  "fuggveny-fogalom": "A függvény **az értelmezési tartomány minden eleméhez pontosan egy elemet rendel**; a függvényt az értelmezési tartomány, a képhalmaz és a hozzárendelési szabály együtt határozza meg.",
  "alapfuggvenyek": "Az alapfüggvények (lineáris, másodfokú, abszolútérték-, gyök-, reciprok-, exponenciális, logaritmus- és trigonometrikus függvény) **grafikonját és fő tulajdonságait fejből kell tudnod**, mert a többi függvény ezekből épül fel transzformációkkal.",
  "transzformaciok": "**A változón végzett transzformáció „fordítva” hat**: $f(x+c)$ grafikonja $c>0$ esetén $c$-vel balra tolódik, míg a függvényértéken végzett $f(x)+c$ a várt irányba, $c$-vel felfelé.",
  "fuggveny-jellemzes": "Egy függvény jellemzésekor **mindig ugyanazokat a szempontokat** nézed végig: értelmezési tartomány, értékkészlet, zérushely, monotonitás, szélsőérték, paritás, periodicitás, korlátosság.",
  "sorozatok": "A sorozat **a pozitív egész számokon értelmezett függvény**; megadhatod képlettel vagy rekurzióval, és vizsgálhatod a monotonitását, a korlátosságát és a határértékét.",
  "szamtani-mertani": "A számtani sorozatban a szomszédos tagok **különbsége**, a mértaniban a **hányadosa** állandó; ebből következik az $n$-edik tag és az első $n$ tag összegének képlete.",
  "vegtelen-sor": "A végtelen mértani sor **pontosan akkor konvergens, ha $|q|<1$**, és ekkor az összege $\\dfrac{a_1}{1-q}$.",
  "penzugy": "Kamatos kamatnál a tőke minden időszakban **ugyanazzal a szorzóval** ($1+\\frac{p}{100}$) nő, ezért a pénzügyi feladatok – gyűjtőjáradék, törlesztőrészlet – mértani sorozatra vezetnek.",
  "hatarertek": "A határérték azt mondja meg, **mihez közelednek a függvényértékek**, ha $x$ egy adott helyhez vagy a végtelenhez tart; a függvény ott folytonos, ahol a határértéke megegyezik a helyettesítési értékével.",
  "derivalt": "A derivált **a függvény pillanatnyi változási sebessége**, geometriailag az érintő meredeksége; a deriválási szabályokkal (összeg, szorzat, hányados, összetett függvény) bármely elemi függvényt deriválhatsz.",
  "fuggvenyvizsgalat": "Függvényvizsgálatnál **az első derivált előjele adja a monotonitást és a szélsőértékeket**, a második deriválté a konvexitást és az inflexiós pontokat; az eredményeket táblázatba foglalod.",
  "integral": "A határozott integrál **a függvénygörbe alatti előjeles terület**, és a Newton–Leibniz-tétel szerint egy primitív függvénnyel számolható: $\\int_a^b f(x)\\,dx=F(b)-F(a)$.",
  "terelemek": "Térelemek távolsága **a közéjük húzható merőleges szakasz hossza**, a hajlásszögüket a merőleges vetület segítségével kapod; a térbeli feladatot szinte mindig síkbeli háromszögekre bontod.",
  "ponthalmazok": "A nevezetes ponthalmazok (kör, szakaszfelező merőleges, szögfelező, parabola) **egy-egy távolságfeltételből** adódnak; a feladatokban jellemzően ezek metszetét keresed.",
  "egybevagosag": "Az egybevágósági transzformációk (tengelyes és középpontos tükrözés, eltolás, forgatás) **megtartják a távolságot és a szöget**; két háromszög egybevágóságát a négy egybevágósági alapeset valamelyikével bizonyítod.",
  "hasonlosag": "Hasonló alakzatokban **a megfelelő szakaszok aránya állandó** ($\\lambda$), a területek aránya $\\lambda^2$, a térfogatoké $\\lambda^3$; két háromszög hasonlóságát a szögeik vagy az oldalaik aránya alapján mutatod meg.",
  "haromszogek": "A háromszöges feladatok kulcsa, hogy **felismerd, melyik nevezetes vonal vagy tétel kell**: Pitagorasz-tétel, magasságtétel, befogótétel, súlyvonal, szögfelező, beírt vagy köré írt kör.",
  "negyszog-sokszog": "Az $n$ oldalú konvex sokszög belső szögeinek összege $(n-2)\\cdot180^\\circ$, átlóinak száma $\\frac{n(n-3)}{2}$; a négyszögeknél **a különleges tulajdonságok** (párhuzamos oldalak, egyenlő átlók, húr- vagy érintőnégyszög) döntik el, mi használható.",
  "kor-geometria": "A kör feladataiban **a kerületi és a középponti szög kapcsolata** (a kerületi szög az ugyanahhoz az ívhez tartozó középponti szög fele), a Thalész-tétel és az, hogy az érintő merőleges az érintési pontba húzott sugárra, adja a legtöbb megoldást.",
  "vektorok": "A vektor hosszal és iránnyal adott mennyiség; koordinátákkal az összeadás és a számmal szorzás koordinátánként történik, **a skaláris szorzat** pedig megmutatja, merőleges-e két vektor, és mekkora a hajlásszögük.",
  "szogfuggvenyek": "A szögfüggvényeket **az egységkörön** értelmezzük, így minden szögre érvényesek; a legfontosabb összefüggés $\\sin^2\\alpha+\\cos^2\\alpha=1$, az előjelet pedig a síknegyed dönti el.",
  "sin-cos-tetel": "**Az ismert adatok döntik el, melyik tétel kell**: két oldal és a közbezárt szög vagy három oldal esetén koszinusztétel, egy oldal és két szög vagy két oldal és az egyikkel szemközti szög esetén szinusztétel.",
  "koord-pont-egyenes": "Az egyenes egyenletét **egy pontjából és az irányából** (normálvektor, irányvektor vagy meredekség) írod fel; két egyenes metszéspontja egy egyenletrendszer megoldása, merőlegességük a meredekségek szorzatából ($m_1m_2=-1$) látszik.",
  "koord-kor-parabola": "A kör egyenlete $(x-u)^2+(y-v)^2=r^2$: **a középpont és a sugár leolvasásához teljes négyzetté alakítasz**; a kör és az egyenes közös pontjainak számát a behelyettesítés után kapott másodfokú egyenlet diszkriminánsa adja.",
  "terulet": "A sokszögek területét **háromszögekre bontva** számolhatod ($T=\\frac{a\\cdot m_a}{2}=\\frac{ab\\sin\\gamma}{2}$); összetett alakzatnál részekre bontasz, vagy egy nagyobb idom területéből vonod ki a hiányzó részt.",
  "terfogat": "A hasáb és a henger térfogata **alapterület szorozva a magassággal**, a gúláé és a kúpé ennek harmada; a felszínhez a test határoló lapjainak (felületeinek) területét adod össze.",
  "stat-abrazolas": "Az adatok ábrázolásánál **az adatok típusa dönti el a diagramot** (oszlop-, kör-, vonaldiagram, hisztogram, sodrófa-diagram); az érettségin pontos leolvasást és helyes következtetést várnak az ábráról.",
  "stat-mutatok": "A középértékek (átlag, medián, módusz) **az adatok közepét**, a szóródási mutatók (terjedelem, szórás) **az adatok szétszórtságát** írják le; a szórás az átlagtól mért eltérések négyzetei átlagának gyöke.",
  "valoszinuseg": "Klasszikus esetben **a valószínűség a kedvező és az összes eset számának hányadosa**; „legalább egy” kérdésnél a komplementer eseménnyel, független eseményeknél a valószínűségek szorzatával számolsz.",
  "eloszlasok": "Ha egy kísérletet $n$-szer egymástól függetlenül megismételsz, és a siker valószínűsége mindig $p$, a sikerek száma **binomiális eloszlású**: $P(X=k)=\\binom nk p^k(1-p)^{n-k}$; visszatevés nélküli húzásnál hipergeometriai eloszlás kell."
};

;
/* A leckék témák szerinti részei. Témánként: r a rész neve, c a címe, q a vezérkérdés, l a legfontosabb mondat;
   a számok a lecke meglévő adatainak sorszámai: k követelmény, f fogalom, ka önálló képletkártya, t táblázat, g ábra,
   p kidolgozott példa, h gyakori hiba, n gyakorlófeladat. Ami nincs témához kötve (táblázat, feladat), az az „Így oldd meg”,
   illetve a Gyakorlás részben jelenik meg. Ellenőrzés: scripts/check-chapters.mjs */
window.TEMAK = {
"halmazok": [{"r":"Alapok","q":"Mikor mondhatjuk, hogy valami eleme egy halmaznak, és mikor részhalmaz?","c":"A halmaz és megadása","l":"Az $\\in$ ==egy elem és egy halmaz==, a $\\subseteq$ ==két halmaz kapcsolatát== írja le.","k":[0,1],"f":[0,1,2,3],"h":[4]},{"r":"Műveletek","q":"Hogyan írod le halmazokkal azt, hogy „mindkettő”, „legalább az egyik” vagy „egyik sem”?","c":"Unió, metszet, különbség, komplementer","l":"A komplementernek ==csak alaphalmazzal együtt== van értelme; intervallumoknál a végpontokat mindig külön döntsd el.","k":[2,4],"f":[5,4,7],"ka":[3],"p":[1],"h":[2,3],"n":[0,2,6]},{"r":"Ponthalmazok","q":"Milyen alakzatot ad egy egyenlet, és milyet egy egyenlőtlenség?","c":"Ponthalmazok a síkon","l":"Az egyenlet általában ==vonalat==, az egyenlőtlenség ==tartományt== jelöl ki a koordináta-rendszerben.","k":[3],"f":[6],"g":[0],"n":[3]},{"r":"Logikai szita","q":"Hogyan számolod meg az elemeket úgy, hogy semmit ne számolj kétszer?","c":"Elemszám és logikai szita","l":"Az összeadott elemszámokból ==le kell vonni azt, amit kétszer számoltál==; a Venn-diagramot belülről kifelé töltsd ki.","k":[5,6],"f":[8],"p":[0,2,3],"h":[0,1],"n":[1,4,5,7]}],
"szamossag": [{"r":"Bijekció","q":"Hogyan hasonlítasz össze két végtelen halmazt?","c":"Kölcsönösen egyértelmű megfeleltetés","l":"Két halmaz akkor egyenlő számosságú, ha az elemeik ==hiánytalanul és ismétlés nélkül párba állíthatók==.","k":[0],"f":[0],"p":[3],"h":[2]},{"r":"Megszámlálható","q":"Mikor állíthatók sorba egy végtelen halmaz elemei?","c":"Megszámlálhatóan végtelen halmazok","l":"Elég ==egyetlen olyan sorrendet== megadni, amelyben minden elem pontosan egyszer kerül sorra.","k":[1,2],"f":[1,3],"ka":[0,1,2],"g":[0],"p":[0,1,2],"h":[1],"n":[1,2,3,4]},{"r":"Nem megszámlálható","q":"Van-e a végtelennél is „nagyobb” végtelen?","c":"Nem megszámlálhatóan végtelen halmazok","l":"==A racionális számok sorba rendezhetők, a valós számok nem==: a sűrűség nem dönti el a számosságot.","k":[0],"f":[2],"h":[0],"n":[0]}],
"logika": [{"r":"Állítások","q":"Mit tekintünk állításnak, és mi lesz a tagadása?","c":"Állítás és tagadás","l":"Egy állítás és a tagadása közül ==mindig pontosan az egyik igaz==.","k":[0,1],"f":[0,1,8],"g":[0]},{"r":"És, vagy","q":"Mikor igaz egy „és”-sel vagy „vagy”-gyal összekapcsolt állítás?","c":"„És”, „vagy”, kizáró „vagy”","l":"Tagadáskor ==az „és” „vagy”-ra változik, a „vagy” pedig „és”-re==.","k":[2],"f":[2,3,4],"ka":[2],"h":[2,3],"n":[0,2,5]},{"r":"Ha… akkor","q":"Mikor hamis egy „ha $A$, akkor $B$” állítás?","c":"Következtetés és ekvivalencia","l":"A „ha $A$, akkor $B$” egyetlen esetben hamis: ==ha $A$ igaz, $B$ pedig hamis==.","k":[3],"f":[5,6],"ka":[3],"p":[1,3],"h":[1,4],"n":[3]},{"r":"Minden, van olyan","q":"Hogyan tagadsz egy „minden…” kezdetű mondatot?","c":"A „minden” és a „van olyan”","l":"A „minden” tagadása ==„van olyan, amelyikre nem”==, a „van olyan” tagadása ==„egyikre sem”==.","k":[4],"f":[7],"p":[0,2],"h":[0],"n":[1,4]}],
"bizonyitas": [{"r":"Tétel és megfordítás","q":"Igaz marad-e egy tétel, ha megcseréled a feltételt és az állítást?","c":"Tétel, megfordítás, szükséges és elégséges feltétel","l":"Ha $A\\Rightarrow B$ igaz, akkor ==$A$ elégséges feltétele $B$-nek==, ==$B$ pedig szükséges feltétele $A$-nak==; a megfordítást külön kell bizonyítani.","k":[0,1,2,4,5],"f":[0,1,2],"p":[3],"h":[0,4],"n":[0]},{"r":"Direkt","q":"Hogyan jutsz el a feltételtől az állításig?","c":"Direkt bizonyítás","l":"Általános alakkal számolj: ==néhány kipróbált példa nem bizonyítás==.","k":[3],"f":[3],"p":[0],"h":[3]},{"r":"Indirekt","q":"Mit tehetsz, ha közvetlenül nem tudod belátni az állítást?","c":"Indirekt bizonyítás","l":"==Tedd fel az állítás tagadását==, és vezesd le, hogy ebből ellentmondás következik.","k":[3],"f":[4],"p":[4],"n":[3]},{"r":"Skatulyaelv","q":"Honnan tudhatod biztosan, hogy van két egyforma?","l":"Ha több elem van, mint skatulya, akkor valamelyik skatulyába ==legalább kettő kerül==.","k":[3],"f":[5],"g":[1],"p":[2],"n":[2,4,6]},{"r":"Indukció","q":"Hogyan bizonyítasz be végtelen sok állítást két lépésben?","c":"Teljes indukció","l":"==A kezdőlépés és az indukciós lépés együtt== bizonyít; bármelyik hiányzik, a bizonyítás nem teljes.","k":[3],"f":[6],"g":[0],"p":[1],"h":[1,2],"n":[1,5]}],
"kombinatorika": [{"r":"Sorba rendezés","q":"Hányféle sorrendje lehet néhány elemnek?","c":"Permutáció","l":"Különböző elemeknek ==$n!$ sorrendje van==; az egyforma elemek sorrendjeivel osztani kell.","k":[0,3],"f":[0,1],"p":[2],"h":[3],"n":[0,3,4]},{"r":"Számít a sorrend","q":"Mit számolsz, ha kiválasztasz, és a szerepek is különböznek?","c":"Variáció","l":"Ha a sorrend számít, ==helyenként haladj==, és minden helyre írd fel, hányféle elem kerülhet oda.","k":[0,3],"f":[2,3],"h":[1],"n":[2,5]},{"r":"Nem számít a sorrend","q":"Mit számolsz, ha csak az a fontos, kik vannak a csoportban?","c":"Kombináció","l":"Ha a sorrend nem számít, ==a kiválasztások száma $\\binom nk$==.","k":[2,3],"f":[4],"g":[0],"p":[0,3,4],"h":[0],"n":[6]},{"r":"Komplementer","q":"Mikor egyszerűbb azt megszámolni, ami nem felel meg?","c":"Komplementer-módszer","l":"„Legalább egy” kérdésnél ==vond ki az összes esetből== azokat, amelyekben egy sincs.","k":[1],"f":[5],"p":[1],"h":[2],"n":[1,7]}],
"binomialis-tetel": [{"r":"A tétel","q":"Hogyan bontod fel $(a+b)^n$-t szorozgatás nélkül?","c":"A binomiális tétel","l":"Az $a$ kitevője tagonként eggyel csökken, a $b$-é eggyel nő, ==az együtthatók pedig $\\binom nk$ értékei==.","k":[0],"f":[0],"p":[0,3],"h":[0],"n":[4]},{"r":"Egy adott tag","q":"Hogyan találod meg egyetlen tag együtthatóját?","c":"Egy kiválasztott tag","l":"==Írd fel az általános tagot==, gyűjtsd össze $x$ kitevőjét, és abból számold ki $k$-t.","k":[0],"f":[1],"p":[1],"h":[1,2],"n":[1,3,5]},{"r":"Pascal-háromszög","q":"Milyen szabály szerint épülnek fel az együtthatók sorai?","c":"A Pascal-háromszög","l":"Minden belső szám ==a fölötte álló két szám összege==, az $n$-edik sor összege pedig $2^n$.","k":[1],"f":[2,3],"g":[0],"p":[2],"n":[0,2]}],
"grafok": [{"r":"Pont, él, fokszám","q":"Hogyan rajzolsz le egy ismeretségi vagy mérkőzési hálózatot?","l":"Minden él két végpontnál számít, ezért ==a fokszámok összege az élek számának kétszerese==.","k":[0,1,2,3],"f":[0,1,8],"g":[0],"p":[2],"h":[0,1],"n":[1,2,7]},{"r":"Teljes gráf","q":"Hány él kell, ha mindenki mindenkivel össze van kötve?","c":"Teljes gráf és komplementer","l":"Az $n$ pontú teljes gráfnak ==$\\frac{n(n-1)}{2}$ éle van==; ami ebből hiányzik, az a komplementer gráf éle.","k":[4,6],"f":[4,6],"p":[0,1],"n":[0,6]},{"r":"Út, kör, fa","q":"Mikor juthatsz el bármely pontból bármelyik másikba pontosan egyféleképpen?","l":"A fa összefüggő és nincs benne kör, ezért mindig ==eggyel kevesebb éle van, mint pontja==.","k":[3,5],"f":[2,3,5],"t":[0],"h":[2],"n":[3,4]},{"r":"Izomorf gráfok","q":"Mikor ugyanaz két különbözően lerajzolt gráf?","l":"Két gráf akkor izomorf, ha ==a pontjaik úgy párosíthatók==, hogy az élek is egymásnak feleljenek meg.","k":[3],"f":[7],"h":[3],"n":[5]}],
"arany-szazalek": [{"r":"Műveletek","q":"Milyen szabályokkal könnyítheted meg a számolást?","c":"Műveleti azonosságok","l":"A sorrend és a csoportosítás összeadásnál és szorzásnál szabadon változtatható, ==kivonásnál és osztásnál nem==.","k":[0,1],"f":[0]},{"r":"Arányosság","q":"Hogyan változik az egyik mennyiség, ha a másikat megduplázod?","c":"Egyenes és fordított arányosság","l":"Egyenes arányosságnál ==a hányados==, fordított arányosságnál ==a szorzat állandó==.","k":[2,3],"f":[1,2],"p":[2,3],"h":[3]},{"r":"Százalék","q":"Mi a 100%, amihez viszonyítasz?","c":"Százalékszámítás","l":"==Minden változást szorzóval írj le==; az egymás utáni változások szorzói összeszorzódnak.","k":[4],"f":[3,4,5],"g":[0],"p":[0,1],"h":[0,1,2],"n":[0,1,2,3,4]}],
"oszthatosag": [{"r":"Prímfelbontás","q":"Miből épül fel minden 1-nél nagyobb egész szám?","c":"Osztó, prím, prímfelbontás","l":"A prímtényezős felbontás ==a sorrendtől eltekintve egyértelmű==, és az 1 nem prím.","k":[0,3,4],"f":[0,1,2,7],"h":[0]},{"r":"Közös osztó, többszörös","q":"Mikor kell a közös osztó, és mikor a közös többszörös?","c":"Legnagyobb közös osztó, legkisebb közös többszörös","l":"Az lnko-hoz ==a közös prímek kisebb==, az lkkt-hez ==az összes prím nagyobb kitevőjét== vedd.","k":[1,2],"f":[3,4],"g":[0],"p":[0,3],"h":[1],"n":[0]},{"r":"Oszthatósági szabályok","q":"Hogyan látod meg osztás nélkül, hogy osztható-e egy szám?","l":"Összetett osztónál bontsd az osztót ==relatív prím tényezőkre==, és külön ellenőrizd mindegyiket.","k":[5,6],"f":[5],"t":[0],"p":[2],"h":[2],"n":[1,4]},{"r":"Osztók száma","q":"Hány osztója van egy számnak?","c":"A pozitív osztók száma","l":"A prímfelbontás ==minden kitevőjéhez adj egyet==, és szorozd össze a kapott számokat.","k":[7],"f":[6],"p":[1],"h":[3],"n":[2,3]}],
"szamrendszerek": [{"r":"Helyiértékek","q":"Mennyit ér egy számjegy, ha az alap nem tíz?","c":"Helyiértékek, átváltás tízesbe","l":"Az $n$ alapú szám jegyeit az ==$n$ hatványaival szorozd==, és add össze; csak $n$-nél kisebb számjegyek szerepelhetnek benne.","k":[0],"f":[0,1],"ka":[0,2],"h":[1],"n":[1,2,4]},{"r":"Átváltás tízesből","q":"Hogyan írod át a tízes alapú számot más alapúba?","l":"Ossz ismételten az új alappal, és ==a maradékokat alulról felfelé== olvasd össze.","k":[0],"f":[2],"g":[0],"p":[0,3],"h":[0],"n":[0]},{"r":"Összeadás, kivonás","q":"Mikor kell átvinni egyet, ha nem tízes a rendszer?","c":"Összeadás és kivonás","l":"==Az átvitel az alapnál történik==: $n$ darab egyes ér egyet a következő helyiértéken.","k":[1],"f":[3],"p":[1,2],"h":[2],"n":[3]}],
"szamhalmazok": [{"r":"Számhalmazok","q":"Hogyan ágyazódnak egymásba a számhalmazok?","c":"A számhalmazok felépítése","l":"Minden természetes szám ==egész, minden egész racionális, és minden racionális szám valós==.","k":[4,10],"f":[0,4],"t":[0],"g":[0],"n":[0]},{"r":"Racionális, irracionális","q":"Miről ismered fel, hogy egy szám nem írható fel törtként?","c":"Racionális és irracionális számok","l":"A racionális szám ==két egész szám hányadosa==; tizedes tört alakja véges vagy végtelen szakaszos.","k":[0,1,2,3],"f":[1,2,3],"ka":[4],"p":[0,1,4],"h":[0,1,3],"n":[1,2,4]},{"r":"Abszolútérték, intervallum","q":"Mit jelent a távolság a számegyenesen?","c":"Abszolútérték és intervallum","l":"$|x-a|$ az $x$ és az $a$ ==távolsága a számegyenesen==, ezért sosem negatív.","k":[5,6,7],"f":[5,6],"g":[1],"p":[2],"h":[2],"n":[3]},{"r":"Normálalak","q":"Hogyan írsz le egy nagyon nagy vagy nagyon kicsi számot?","c":"Normálalak, kerekítés","l":"Normálalakban az első tényező abszolútértéke ==legalább 1, de 10-nél kisebb==.","k":[8,9],"f":[7],"p":[3],"h":[4]}],
"hatvany-gyok": [{"r":"A hatvány","q":"Mit jelent a nulla, a negatív és a tört kitevő?","c":"A hatvány értelmezése","l":"Az új kitevőket úgy értelmezzük, hogy ==a régi azonosságok érvényben maradjanak==.","k":[0,5,6],"f":[0,1,6],"p":[0],"h":[3,4]},{"r":"Azonosságok","q":"Mit tehetsz a kitevőkkel szorzáskor, osztáskor, hatványozáskor?","c":"A hatványozás azonosságai","l":"Az azonosságok szorzatra és hányadosra szólnak, ==összegre nem==.","k":[1,2,7],"f":[2],"p":[1],"h":[0],"n":[0,4]},{"r":"Gyökök","q":"Mikor értelmezhető egy gyök, és mennyi az értéke?","c":"Négyzetgyök és $n$-edik gyök","l":"Páros gyök alatt nem állhat negatív szám, és ==$\\sqrt{x^2}=|x|$==.","k":[3,4,8,9],"f":[3,4,5],"g":[0],"p":[2,3,4],"h":[1,2],"n":[1,2,3,5]}],
"logaritmus": [{"r":"A fogalom","q":"Melyik kitevőre kell emelni az alapot?","c":"A logaritmus fogalma","l":"$\\log_a b$ ==egy kitevő==: az, amelyre $a$-t emelve $b$-t kapsz.","k":[0],"f":[0,1,4],"g":[0],"p":[0],"h":[3],"n":[0]},{"r":"Azonosságok","q":"Mi lesz a szorzatból, ha a logaritmusát veszed?","c":"A logaritmus azonosságai","l":"==A szorzat logaritmusa összeg, a hányadosé különbség==, a hatványé szorzat; összeg logaritmusára nincs ilyen szabály.","k":[2],"f":[2],"p":[2,3],"h":[0,2],"n":[1,3]},{"r":"Más alap","q":"Hogyan számolsz ki számológéppel bármilyen alapú logaritmust?","c":"Áttérés más alapra","l":"Az új alapú logaritmusok hányadosát kell venni: ==$\\log_a b=\\frac{\\lg b}{\\lg a}$==.","k":[1,3],"f":[3],"p":[1],"h":[1],"n":[2,4]}],
"algebrai-kifejezesek": [{"r":"Polinomok","q":"Mit árul el egy polinom foka?","l":"A polinom foka ==a legmagasabb kitevő==, amelynek az együtthatója nem nulla.","k":[0],"f":[0]},{"r":"Azonosságok","q":"Hogyan ismered fel, hogy egy kifejezés szorzattá alakítható?","c":"Nevezetes azonosságok","l":"==Előbb emelj ki==, utána keress nevezetes azonosságot; az $(a+b)^2$-ből sose hagyd ki a $2ab$-t.","k":[1,3],"f":[1,2,3,4],"g":[0],"p":[2,3,4],"h":[0],"n":[0,2,4]},{"r":"Algebrai törtek","q":"Mikor egyszerűsíthetsz egy betűs törtet?","l":"==Csak szorzótényezővel egyszerűsíthetsz==, és a kikötést az eredeti nevezőre írd fel.","k":[2],"f":[5],"p":[0,1],"h":[1,2,3],"n":[1,3]}],
"egyenlet-alapok": [{"r":"Alaphalmaz","q":"Milyen számok közt keresed a megoldást?","c":"Alaphalmaz és értelmezési tartomány","l":"Az értelmezési tartományt ==az elején írd fel==, a megoldásokat pedig hasonlítsd össze vele.","k":[0,2],"f":[0,1],"p":[2],"h":[3]},{"r":"Átalakítások","q":"Melyik lépés után kell mindenképp ellenőrizned?","c":"Ekvivalens átalakítás, hamis gyök","l":"Négyzetre emelés után ==hamis gyök jelenhet meg==, ismeretlennel osztva pedig ==gyök veszhet el==.","k":[1],"f":[2,3,4],"ka":[3],"p":[0],"h":[0,1],"n":[0,3]},{"r":"Módszerek","q":"Mit tehetsz, ha a mérlegelv nem elég?","c":"Új ismeretlen, értékkészlet","l":"Nézd meg, ==van-e ismétlődő kifejezés==, vagy olyan tagok összege nulla-e, amelyek külön-külön nem lehetnek negatívak.","k":[1,4],"f":[5,6],"g":[0],"p":[3,4],"n":[2]},{"r":"Szöveges feladat","q":"Hogyan lesz a mondatokból egyenlet?","c":"Szöveges feladatok","l":"Először ==írd le, mit jelöl az ismeretlen==, a végén pedig a szöveg szerint is ellenőrizz.","k":[3],"p":[1],"h":[2],"n":[1,4,5,6]}],
"linearis": [{"r":"Egy ismeretlen","q":"Hány megoldása lehet az $ax=b$ egyenletnek?","c":"Elsőfokú egyenlet","l":"==Ha $a\\ne0$, egy megoldás van==; ha $a=0$, akkor vagy egy sincs, vagy minden szám megoldás.","k":[0],"f":[0],"n":[0]},{"r":"Egyenletrendszer","q":"Melyik módszerrel ejted ki az egyik ismeretlent?","c":"Egyenletrendszer két ismeretlennel","l":"Mindkét módszer célja ugyanaz: ==egyetlen egyenlet egyetlen ismeretlennel==.","k":[0],"f":[1,2,3],"g":[0],"p":[0,3],"h":[1],"n":[5]},{"r":"Paraméter","q":"Mit teszel, ha az együttható is ismeretlen?","c":"Paraméteres egyenlet","l":"Osztás előtt mindig nézd meg külön azt az esetet, ==amikor az együttható nulla==.","k":[1],"f":[4],"p":[1],"h":[0],"n":[1,3]},{"r":"Három ismeretlen","q":"Hogyan vezetsz vissza három egyenletet kettőre?","c":"Egyenletrendszer három ismeretlennel","l":"Két különböző egyenletpárból ==ugyanazt az ismeretlent== ejtsd ki.","k":[2],"ka":[2],"p":[2],"h":[2],"n":[2,4]}],
"masodfoku": [{"r":"Megoldóképlet","q":"Hány megoldása van, és hogyan számolod ki?","c":"Diszkrimináns és megoldóképlet","l":"==Rendezd nullára==, számold ki a $D=b^2-4ac$ értékét, és csak utána használd a képletet.","k":[0,1,5],"f":[0,1,2],"t":[0],"g":[0],"p":[0,1],"h":[0,1]},{"r":"Teljes négyzet, gyöktényezők","q":"Milyen alakba írva látszik azonnal a megoldás?","c":"Teljes négyzet és gyöktényezős alak","l":"A gyöktényezős alakból ==a gyökök==, a teljes négyzetből ==a csúcspont== olvasható le.","k":[2,3],"f":[5,3],"p":[5],"n":[0]},{"r":"Viète-formulák","q":"Mit tudhatsz a gyökökről anélkül, hogy kiszámolnád őket?","c":"A gyökök és az együtthatók","l":"A gyökök ==összege $-\\frac ba$, szorzata $\\frac ca$==, ha vannak valós gyökök.","k":[6],"f":[4],"ka":[4],"p":[2],"h":[3],"n":[3]},{"r":"Szöveges, törtes, paraméteres","q":"Mire kell külön figyelned törtnél, paraméternél és szöveges feladatnál?","c":"Összetettebb feladatok","l":"Törtnél ==a nevező nem lehet nulla==, paraméternél pedig az $a=0$ esetet külön kell vizsgálni.","k":[4,7,8,9],"f":[6],"p":[3,4],"h":[2,4],"n":[1,2,4,5]}],
"magasabb-gyokos": [{"r":"Új ismeretlen","q":"Hogyan lesz másodfokú egy negyedfokú egyenletből?","c":"Új ismeretlen bevezetése","l":"Az új ismeretlen kiszámolása után mindig ==helyettesíts vissza az eredetire==.","k":[0,1],"f":[0,3],"p":[0,4,5],"h":[0,1],"n":[0,3]},{"r":"Gyökös egyenlet","q":"Miért kell minden gyököt ellenőrizni?","c":"Négyzetgyökös egyenlet","l":"A négyzetre emelés ==hamis gyököt hozhat==, ezért helyettesítsd vissza az eredeti egyenletbe.","k":[2,3],"f":[1],"p":[1,2],"h":[2,3],"n":[2,5]},{"r":"Abszolútértékes egyenlet","q":"Hány esetre bontod szét az egyenletet?","l":"Ott bonts esetekre, ahol az abszolútértéken belül előjelváltás van, és ==minden megoldást a saját tartományában ellenőrizz==.","k":[4],"f":[2],"g":[0],"p":[3],"h":[4],"n":[1,4]}],
"exp-log-egyenletek": [{"r":"Exponenciális egyenlet","q":"Mit tehetsz, ha az ismeretlen a kitevőben van?","c":"Exponenciális egyenletek","l":"Ha közös alapra tudod hozni a két oldalt, ==a kitevők is egyenlők==; ha nem, vedd mindkét oldal logaritmusát.","k":[0,2],"f":[0,1],"g":[0],"p":[0,2,4],"h":[0,1],"n":[0,3]},{"r":"Logaritmusos egyenlet","q":"Mit kell kikötnöd, mielőtt nekikezdesz?","c":"Logaritmusos egyenletek","l":"Minden logaritmus ==argumentuma legyen pozitív==; a kikötést az első sorba írd.","k":[3],"f":[2],"p":[3],"h":[2,3],"n":[2,4]},{"r":"Növekedés, bomlás","q":"Hogyan számolod ki, mikor feleződik vagy duplázódik valami?","c":"Exponenciális folyamatok","l":"Ha egy mennyiség egyenlő idők alatt mindig ugyanannyiszorosára változik, ==az $N_0q^t$ képlet== írja le.","k":[1],"f":[3],"g":[1],"p":[1,5],"n":[1,5,6,7]}],
"trig-egyenletek": [{"r":"Alapegyenletek","q":"Miért van végtelen sok megoldás?","c":"Az alapegyenletek","l":"A megoldásokhoz ==mindig írd oda a periódust==: szinusznál és koszinusznál $2k\\pi$, tangensnél $k\\pi$, ahol $k\\in\\mathbb Z$.","k":[0],"f":[0,1,2,4],"g":[0],"p":[0,3],"h":[0,1,3,4],"n":[0,3]},{"r":"Visszavezetés","q":"Hogyan lesz egyetlen szögfüggvény az egyenletben?","c":"Visszavezetés azonosságokkal","l":"Hozd egy szögfüggvényre vagy alakítsd szorzattá; ==szögfüggvénnyel ne ossz==, mert gyököt veszíthetsz.","k":[0],"f":[3],"p":[1,2],"h":[2],"n":[1,2,4]}],
"egyenlotlensegek": [{"r":"Elsőfokú, abszolútértékes","q":"Mikor fordul meg a relációjel?","c":"Mérlegelv és abszolútérték","l":"Negatív számmal szorozva vagy osztva ==a relációjel megfordul==.","k":[0,1],"f":[0,4],"ka":[1],"t":[0],"h":[0,3],"n":[0,2,5,6]},{"r":"Másodfokú","q":"Hol van a parabola a tengely fölött?","c":"Másodfokú egyenlőtlenség","l":"==Keresd meg a zérushelyeket==, és a parabola állásából olvasd le, hol pozitív és hol negatív.","k":[0,1],"f":[1],"p":[0,5],"h":[4],"n":[1]},{"r":"Törtes","q":"Miért nem szorozhatsz egyszerűen a nevezővel?","c":"Törtes egyenlőtlenség","l":"A nevező előjele nem ismert, ezért ==rendezz nullára, és készíts előjeltáblázatot==.","k":[2],"f":[2],"g":[0],"p":[1],"h":[1],"n":[3]},{"r":"Gyökös, exponenciális, logaritmusos","q":"Hogyan szól bele az alap a relációjel irányába?","c":"További egyenlőtlenségek","l":"Ha az alap 0 és 1 között van, a függvény csökken, ezért ==a relációjel megfordul==.","k":[2],"f":[3],"p":[2,3,4],"h":[2],"n":[4]}],
"kozepertekek": [{"r":"A négy közép","q":"Hányféle „átlaga” lehet két számnak?","c":"A négy középérték","l":"Pozitív számokra a sorrend mindig: ==harmonikus, mértani, számtani, négyzetes==; egyenlőség csak egyenlő számoknál van.","k":[0,1],"f":[0,1],"g":[0],"p":[0,3],"h":[0],"n":[0,4]},{"r":"Szélsőérték","q":"Hogyan találod meg a legnagyobb vagy legkisebb értéket deriválás nélkül?","c":"Szélsőérték középértékekkel","l":"Állandó összegnél a szorzat, állandó szorzatnál az összeg becsülhető, és ==az egyenlőség esetét mindig ellenőrizd==.","k":[2],"f":[2],"p":[1,2],"h":[1,2],"n":[1,2,3]}],
"fuggveny-fogalom": [{"r":"Mi a függvény?","q":"Mikor függvény egy hozzárendelés?","c":"A függvény fogalma","l":"Az értelmezési tartomány minden eleméhez ==pontosan egy érték== tartozik.","k":[0,1,5],"f":[0,1,5],"p":[0,3],"h":[0,1]},{"r":"Helyettesítési érték","q":"Mennyi a függvényérték egy adott helyen, és hol vesz fel egy adott értéket?","c":"Helyettesítési érték, műveletek","l":"Az $f(3)$ kiszámítása ==behelyettesítés==, az $f(x)=3$ megoldása ==egyenlet==.","k":[2,6],"f":[2,4],"n":[0]},{"r":"Inverz","q":"Mikor fordítható meg egy hozzárendelés?","c":"Kölcsönösen egyértelmű függvény, inverz","l":"==Csak kölcsönösen egyértelmű függvénynek van inverze==; a grafikonja az eredeti tükörképe az $y=x$ egyenesre.","k":[3,4,7],"f":[3,6],"g":[0],"p":[1],"h":[2,3],"n":[1,4]},{"r":"Összetett függvény","q":"Melyik függvényt alkalmazod először?","l":"Az $f(g(x))$-ben ==előbb a belső $g$, utána a külső $f$== dolgozik; a sorrend nem cserélhető fel.","k":[8],"f":[7],"p":[2],"h":[4],"n":[2,3]}],
"alapfuggvenyek": [{"r":"Lineáris, másodfokú","q":"Mit árul el az egyenes meredeksége és a parabola csúcsa?","c":"Lineáris és másodfokú függvény","l":"Az egyenesnél ==a meredekséget==, a parabolánál ==a csúcspontot== keresd meg először.","k":[0],"f":[0,1],"p":[0],"h":[3],"n":[0]},{"r":"Gyök, reciprok, hatvány","q":"Hol nincs értelmezve a függvény?","c":"Gyök-, reciprok-, hatvány- és abszolútérték-függvény","l":"A gyökfüggvény ==csak nemnegatív számokra==, a reciprokfüggvény ==csak nullától különböző számokra== értelmezett.","k":[0,1],"f":[2,3,4,5],"h":[0],"n":[4]},{"r":"Exponenciális, logaritmus","q":"Mikor nő és mikor csökken?","c":"Exponenciális és logaritmusfüggvény","l":"Ha az alap 1-nél nagyobb, ==mindkettő nő==; ha 0 és 1 közötti, ==mindkettő csökken==.","k":[0,1,2],"f":[6,7],"p":[1,2,3],"h":[1,2],"n":[1,2,3]},{"r":"Trigonometrikus","q":"Mi ismétlődik, és milyen gyakran?","c":"Trigonometrikus függvények","l":"A szinusz és a koszinusz periódusa ==$2\\pi$, a tangensé $\\pi$==.","k":[0,1],"f":[8,9],"t":[0],"g":[0]}],
"transzformaciok": [{"r":"Eltolás","q":"Merre mozdul a grafikon?","l":"A függvényértékhez adott szám fel-le, a változóhoz adott szám ==ellenkező irányba==, jobbra-balra tol.","k":[0,1],"f":[6,0,1],"g":[0],"p":[0],"h":[0],"n":[0,3]},{"r":"Nyújtás, tükrözés","q":"Mit csinál a szorzó a függvény előtt és a változó előtt?","c":"Nyújtás, zsugorítás, tükrözés","l":"A függvény előtti szorzó ==függőlegesen nyújt==, a változó előtti szorzó ==vízszintesen zsugorít==.","k":[1,2],"f":[2,3,4],"ka":[3],"t":[0],"p":[1],"h":[1,3]},{"r":"Több lépés","q":"Milyen sorrendben végzed el a lépéseket?","c":"Több lépés egymás után","l":"==Belülről kifelé haladj==: előbb a változón, utána a függvényértéken végzett lépések jönnek.","k":[1,2],"f":[5],"p":[2,3],"h":[2],"n":[1,2,4]}],
"fuggveny-jellemzes": [{"r":"Menet, szélsőérték","q":"Hol nő, hol csökken, és hol a legnagyobb?","c":"Monotonitás és szélsőérték","l":"A szélsőértéknek ==helye és értéke is van==: mindkettőt add meg.","k":[0],"f":[0,1],"g":[0],"p":[0],"h":[0],"n":[0]},{"r":"Paritás, periódus, korlát","q":"Milyen szabályosságot mutat a függvény?","c":"Paritás, periodicitás, korlátosság","l":"A paritást ==általános $x$-szel kell igazolni==, egy-két kipróbált érték nem elég.","k":[1,2],"f":[2,3,4],"p":[1,3],"h":[2],"n":[3]},{"r":"Konvexitás","q":"Merre görbül a grafikon?","c":"Konvex és konkáv","l":"Konvex függvénynél ==a húr a grafikon fölött halad==, konkávnál alatta.","k":[3],"f":[5],"g":[1],"h":[3]},{"r":"Szélsőérték-feladat","q":"Mikor lesz a legnagyobb vagy a legkisebb?","c":"Szélsőérték-feladatok","l":"Írj fel egyváltozós másodfokú függvényt, és nézd meg, hogy ==a csúcs a megengedett tartományba esik-e==.","k":[4],"p":[2],"h":[1],"n":[1,2,4,5]}],
"sorozatok": [{"r":"Megadás","q":"Hogyan adod meg egy sorozat tagjait?","c":"A sorozat és megadása","l":"Rekurziónál minden tagot ==az előző tagból== számolsz, képletnél ==közvetlenül a sorszámból==.","k":[0],"f":[0],"p":[0],"h":[0],"n":[0]},{"r":"Monotonitás, korlátosság","q":"Nő vagy csökken, és van-e határa?","c":"Monotonitás és korlátosság","l":"A monotonitást ==két szomszédos tag különbségéből== vagy pozitív tagoknál a hányadosából olvasd le.","k":[1],"f":[1,2],"g":[0],"p":[1,3],"h":[2],"n":[4]},{"r":"Határérték","q":"Mihez közelednek a tagok?","c":"Konvergencia és határérték","l":"Tört alakú sorozatnál ossz végig ==a nevező legmagasabb hatványával==, és csak utána következtess.","k":[2,3],"f":[3,4,5],"g":[1],"p":[2],"h":[1,3],"n":[1,2,3]}],
"szamtani-mertani": [{"r":"Számtani sorozat","q":"Mi állandó, ha mindig ugyanannyit adsz hozzá?","l":"Az $n$-edik tagig $n-1$ lépés vezet, ezért a differenciát ==$(n-1)$-gyel szorozd==.","k":[0,3],"f":[0,1,2],"p":[0,2],"h":[0,3],"n":[0,2,3]},{"r":"Mértani sorozat","q":"Mi állandó, ha mindig ugyanannyival szorzol?","l":"==A tagoknál $q^{n-1}$, az összegképletben $q^n$== szerepel, és $q=1$ esetén külön képlet kell.","k":[1,3],"f":[3,4,5],"p":[1,4],"h":[1,2,4],"n":[1,4]},{"r":"A kettő együtt","q":"Honnan tudod, melyikkel van dolgod?","c":"Számtani és mértani sorozat együtt","l":"Három szomszédos tagnál ==a középső a két szélső számtani==, illetve pozitív tagoknál mértani közepe.","k":[2],"f":[6],"t":[0],"g":[0],"p":[3],"n":[5]}],
"vegtelen-sor": [{"r":"Az összeg","q":"Hogyan lehet végtelen sok szám összege véges?","c":"A végtelen mértani sor összege","l":"Csak akkor van véges összeg, ==ha $|q|<1$==; ezt számolás előtt ellenőrizd.","k":[0],"f":[0,1,2],"g":[0],"h":[0,2],"n":[0,1,2]},{"r":"Alkalmazások","q":"Hol bukkan fel végtelen mértani sor egy feladatban?","c":"Tizedes törtek, alakzatok, pattogó labda","l":"Keresd meg ==az első tagot== és azt, ==hányszorosára változik lépésenként== a mennyiség.","k":[0],"p":[0,1,2,3],"h":[1],"n":[3,4]}],
"penzugy": [{"r":"Kamatos kamat","q":"Mennyi lesz a pénzed néhány év múlva?","l":"A tőke minden időszakban ==ugyanazzal a szorzóval nő==; százalékokat ne adj össze.","k":[0],"f":[0],"p":[0],"h":[2,3],"n":[0,3]},{"r":"Gyűjtőjáradék","q":"Mennyi gyűlik össze, ha rendszeresen félreteszel?","l":"Az első befizetés kamatozik a legtovább, az utolsó a legrövidebb ideig; az összegük ==mértani sorozat==.","k":[1],"f":[1],"g":[0],"p":[1,3],"h":[1],"n":[1,5]},{"r":"Törlesztőrészlet","q":"Mennyit fizetsz vissza havonta egy hitelnél?","l":"==Havi törlesztéshez havi kamat kell==: a hitelt és a részleteket ugyanarra az időpontra számold át.","k":[1],"f":[2],"p":[2],"h":[0],"n":[4,6]},{"r":"Ajánlatok","q":"Melyik ajánlat éri meg jobban?","c":"THM, kockázat, összehasonlítás","l":"Ajánlatoknál ==az összes kifizetést hasonlítsd össze==, ne csak a havi részletet.","k":[2],"f":[3],"n":[2]}],
"hatarertek": [{"r":"Végesben","q":"Mihez közelít a függvény, ha közelítesz egy számhoz?","c":"Határérték egy adott helyen","l":"A $\\frac00$ nem eredmény: ==előbb alakíts át, egyszerűsíts==, utána helyettesíts be.","k":[0],"f":[0,3],"p":[0,3],"h":[0,1],"n":[0,1]},{"r":"Végtelenben","q":"Mi történik nagyon nagy $x$ esetén?","c":"Határérték a végtelenben","l":"Törtnél ossz végig ==a nevező legmagasabb hatványával==; ami $\\frac1x$-szel arányos, az nullához tart.","k":[0],"f":[1,2],"g":[0],"p":[1],"h":[2],"n":[3]},{"r":"Folytonosság","q":"Mikor rajzolható meg a grafikon egy ponton át megszakítás nélkül?","l":"Egy pontban akkor folytonos, ha ==a bal és a jobb oldali határérték is megegyezik== a helyettesítési értékkel.","k":[1],"f":[4],"p":[2],"n":[2,4]}],
"derivalt": [{"r":"A derivált","q":"Milyen gyorsan változik a függvény egy pillanatban?","c":"A derivált fogalma","l":"A differenciahányados ==a szelő, a derivált az érintő meredeksége==.","k":[0],"f":[0,1],"g":[0],"p":[0,3]},{"r":"Szabályok","q":"Hogyan deriválsz hatványt, szorzatot, hányadost?","c":"Deriválási szabályok","l":"Szorzatnál és hányadosnál ==nem elég külön deriválni a két részt==: a szabály tagjait és előjelét pontosan írd fel.","k":[0,2],"f":[2,4],"p":[1],"h":[0,1,3],"n":[0,2,4]},{"r":"Összetett függvény","q":"Mit teszel, ha egy függvény belsejében is függvény van?","c":"Összetett függvény deriváltja","l":"A külső függvény deriváltját mindig ==szorozd meg a belső függvény deriváltjával==.","k":[1],"f":[3],"p":[2],"h":[2],"n":[1,3]}],
"fuggvenyvizsgalat": [{"r":"Érintő","q":"Hogyan írod fel a grafikon érintőjét egy pontban?","c":"Az érintő egyenlete","l":"A meredekség ==a derivált értéke az adott helyen==, vagyis $f'(a)$, nem maga $f'(x)$.","k":[0],"f":[0],"p":[0],"h":[3],"n":[1,3]},{"r":"Menet és szélsőérték","q":"Mit mutat az első derivált előjele?","c":"Monotonitás és szélsőérték","l":"Szélsőérték ott van, ==ahol a derivált előjelet vált==; az $f'(a)=0$ önmagában kevés.","k":[0],"f":[1,2],"t":[0],"g":[0],"h":[0,1],"n":[0]},{"r":"Konvexitás","q":"Merre görbül a grafikon, és hol változik meg?","c":"Konvexitás, teljes vizsgálat","l":"Pozitív második deriváltnál a függvény ==konvex, negatívnál konkáv==, az előjelváltás helyén inflexió van.","k":[0],"f":[3],"p":[1,3]},{"r":"Szélsőérték-feladat","q":"Hogyan lesz a dobozból vagy a kerítésből függvény?","c":"Szöveges szélsőérték-feladatok","l":"Írd fel a célfüggvényt ==egyetlen változóval==, add meg a tartományát, és csak azután deriválj.","k":[0],"p":[2],"h":[2],"n":[2,4,5,6]}],
"integral": [{"r":"Téglalapok","q":"Hogyan mérhető meg egy görbe alatti terület?","c":"Terület téglalapokkal","l":"A határozott integrál ==előjeles terület==: a tengely fölött pozitív, alatta negatív.","k":[0,1],"f":[0,1,2],"g":[0]},{"r":"Primitív függvény","q":"Mi a deriválás megfordítása?","l":"Az $F$ akkor primitív függvénye $f$-nek, ==ha $F'=f$==; ezt mindig ellenőrizheted visszaderiválással.","k":[1],"f":[3,4,6],"h":[1,2],"n":[3]},{"r":"Kiszámítás","q":"Hogyan lesz a primitív függvényből szám?","c":"Newton–Leibniz-tétel","l":"==Helyettesítsd be a felső határt==, és ==vond ki belőle== az alsó határnál kapott értéket.","k":[1,2],"f":[5],"p":[0],"n":[0]},{"r":"Terület","q":"Mikor nem egyezik meg az integrál és a terület?","c":"Területszámítás integrállal","l":"A zérushelyeknél és a metszéspontoknál ==bonts szét==, és minden rész területét pozitív számként add össze.","k":[2],"p":[1,2,3],"h":[0,3],"n":[1,2,4]}],
"terelemek": [{"r":"Alapfogalmak, szögek","q":"Milyen szögek egyenlők, és melyek egészítik ki egymást?","c":"Alapfogalmak és szögpárok","l":"A párhuzamosokat metsző egyenesnél csak ==egyenlő vagy egymást $180^\\circ$-ra kiegészítő szögek== keletkeznek.","k":[0,1,2],"f":[0,1],"p":[0],"n":[0]},{"r":"Távolság és szög","q":"Melyik szakaszt és melyik szöget kell keresned?","c":"Térelemek távolsága és hajlásszöge","l":"A távolság ==mindig merőleges szakasz hossza==, a hajlásszög pedig legfeljebb $90^\\circ$.","k":[3],"f":[2,3],"g":[0],"p":[1,4],"h":[0,2],"n":[1,3,4]},{"r":"Kitérő egyenesek","q":"Mekkora a szögük, ha nem is találkoznak?","l":"==Told el az egyiket párhuzamosan==, amíg metszi a másikat; a távolságuk a közös merőleges szakasz hossza.","k":[4],"f":[4],"p":[2],"h":[1],"n":[2]},{"r":"Merőleges vetítés","q":"Mekkora lesz egy szakasz vagy síkidom árnyéka?","l":"A vetület a hossz vagy a terület ==$\\cos\\alpha$-szorosa==.","k":[5],"f":[5],"p":[3]}],
"ponthalmazok": [{"r":"Kör, felező egyenesek","q":"Hol vannak azok a pontok, amelyek ugyanolyan messze vannak valamitől?","c":"Kör, felezőmerőleges, szögfelező","l":"Minden nevezetes ponthalmaz ==egy távolságfeltétel==: egy ponttól, két ponttól vagy két egyenestől mérsz.","k":[0,1],"f":[0,1,2],"p":[0,3],"h":[0,1],"n":[0,2,4]},{"r":"Parabola","q":"Mi van egyenlő távolságra egy ponttól és egy egyenestől?","l":"A parabola minden pontja ==ugyanolyan messze van a fókusztól, mint a vezéregyenestől==.","k":[2],"f":[3],"g":[0],"p":[2]},{"r":"Koordináta-rendszerben","q":"Hogyan ábrázolsz egyenlőtlenséggel megadott ponthalmazt?","c":"Ponthalmazok a koordináta-rendszerben","l":"==Rajzold meg előbb a határvonalat==, döntsd el, hozzátartozik-e, és egy ponttal ellenőrizd az oldalt.","k":[3],"f":[4],"p":[1],"h":[2],"n":[1,3]}],
"egybevagosag": [{"r":"Transzformációk","q":"Mi marad változatlan tükrözéskor, forgatáskor, eltoláskor?","c":"Egybevágósági transzformációk","l":"==A távolságok és a szögek megmaradnak==; a tengelyes tükrözés a körüljárás irányát megfordítja.","k":[0,1,5,6],"f":[0,1,2,3,7],"ka":[2],"p":[2]},{"r":"Koordinátákkal","q":"Hová kerül egy pont a tükrözés vagy a forgatás után?","c":"Transzformációk koordinátákkal","l":"Origó körüli $90^\\circ$-os forgatásnál ==a két koordináta helyet cserél==, és az egyik előjele megváltozik.","k":[2],"ka":[3],"g":[0],"p":[0,3],"h":[1,2],"n":[1,3]},{"r":"Egybevágó háromszögek","q":"Melyik három adat elég ahhoz, hogy két háromszög egybevágó legyen?","l":"Két oldal és egy szög csak akkor elég, ==ha a szög a két oldal közti==, vagy a nagyobbik oldallal szemközti.","k":[3],"f":[4,5],"p":[1],"h":[0],"n":[2,4]},{"r":"Szimmetria","q":"Milyen transzformáció viszi önmagába az alakzatot?","l":"A tengelyes szimmetriát tükrözés, a középpontosat ==$180^\\circ$-os forgatás== mutatja meg.","k":[4],"f":[6],"n":[0]}],
"hasonlosag": [{"r":"Nagyítás, kicsinyítés","q":"Mi változik és mi marad ugyanaz nagyításkor?","c":"Középpontos hasonlóság","l":"==A szögek megmaradnak==, minden hossz ugyanannyiszorosára változik.","k":[0,1,5],"f":[0,1,2],"g":[0],"n":[0]},{"r":"Hasonló háromszögek","q":"Miről látod, hogy két háromszög hasonló?","l":"==Két egyenlő szögpár már elég==; az arányt mindig megfelelő oldalak közt írd fel.","k":[2,3],"f":[3],"p":[0],"n":[1,2]},{"r":"Terület, térfogat","q":"Hányszoros a terület, ha a hossz kétszeres?","c":"Terület és térfogat aránya","l":"A terület ==$\\lambda^2$-szeresére, a térfogat $\\lambda^3$-szorosára== változik.","k":[4],"f":[4],"p":[1,4],"h":[0],"n":[3,4]},{"r":"Szelők, szögfelező","q":"Milyen arányban vágja szét az egyenes az oldalakat?","c":"Párhuzamos szelők, szögfelező tétel","l":"A szögfelező a szemközti oldalt ==a szomszédos oldalak arányában== osztja.","k":[6,7],"f":[5,6],"p":[2,3],"h":[1,2]}],
"haromszogek": [{"r":"Csoportok, alaptételek","q":"Mikor létezik egy háromszög, és milyen fajta?","c":"Csoportosítás, alapösszefüggések","l":"Három szakaszból akkor lesz háromszög, ha ==a két rövidebb összege nagyobb a leghosszabbnál==.","k":[0,1,2,3],"f":[0,1],"p":[0,3],"h":[0]},{"r":"Nevezetes vonalak","q":"Mi hol metszi egymást, és mire jó?","c":"Nevezetes vonalak és pontok","l":"Az oldalfelező merőlegesek ==a köré írt==, a szögfelezők ==a beírt kör középpontját== adják.","k":[4,5,7],"f":[2,3,4,5,6],"t":[0],"g":[0],"p":[2],"h":[1],"n":[2]},{"r":"Pitagorasz-tétel","q":"Hogyan kapod meg a hiányzó oldalt?","l":"==Csak derékszögű háromszögben érvényes==, és az átfogó a derékszöggel szemközti oldal.","k":[6,8],"f":[7],"ka":[4],"h":[2],"n":[0,4]},{"r":"Magasság- és befogótétel","q":"Mire való az átfogóhoz tartozó magasság?","c":"Magasságtétel, befogótétel","l":"A befogót mindig ==a saját vetületével== párosítsd.","k":[9],"f":[8],"p":[1],"h":[3],"n":[1,3]}],
"negyszog-sokszog": [{"r":"Négyszögek","q":"Miben különbözik a trapéz, a paralelogramma, a rombusz és a deltoid?","c":"Speciális négyszögek","l":"==A tulajdonságok öröklődnek==: a négyzet egyszerre téglalap, rombusz és paralelogramma.","k":[0],"f":[0],"p":[1,3]},{"r":"Sokszögek","q":"Mennyi a szögek összege, és hány átló van?","c":"Sokszögek szögei és átlói","l":"Egy csúcsból húzott átlók ==$n-2$ háromszögre== bontják a sokszöget.","k":[1,3],"f":[1,2,3],"g":[0],"p":[0],"h":[0],"n":[0,1,3]},{"r":"Húr- és érintőnégyszög","q":"Mikor rajzolható kör egy négyszög köré vagy bele?","c":"Húrnégyszög, érintőnégyszög","l":"Húrnégyszögben ==a szemközti szögek összege $180^\\circ$==, érintőnégyszögben a szemközti oldalak összege egyenlő.","k":[2],"f":[4,5],"p":[2],"h":[1,2],"n":[2,4]}],
"kor-geometria": [{"r":"Kör és érintő","q":"Mit tudsz az érintőről és a sugárról?","c":"A kör részei, érintő","l":"Az érintő ==merőleges az érintési pontba húzott sugárra==, így derékszögű háromszög keletkezik.","k":[0,1,5],"f":[0,1],"p":[0,4],"n":[3]},{"r":"Ív, körcikk","q":"Mekkora darabja a körnek egy adott szög?","c":"Ívhossz, körcikk, radián","l":"Az ív hossza és a körcikk területe ==egyenesen arányos a középponti szöggel==.","k":[2,3,6],"f":[2,3],"p":[1,3],"h":[1],"n":[0]},{"r":"Kerületi szögek","q":"Mekkora szögben látszik egy húr a körvonalról?","c":"Kerületi és középponti szög","l":"A kerületi szög ==fele az ugyanahhoz az ívhez tartozó középponti szögnek==.","k":[7,8],"f":[4,5,6],"g":[0],"p":[2],"h":[0],"n":[2,4]},{"r":"Thalész-tétel","q":"Honnan látszik derékszögben a kör átmérője?","l":"Ha az egyik oldal a köré írt kör átmérője, ==a vele szemközti szög derékszög==; ez megfordítva is igaz.","k":[4,9],"f":[7],"h":[2],"n":[1]}],
"vektorok": [{"r":"Műveletek","q":"Hogyan adsz össze két irányított szakaszt?","c":"Vektorok és műveletek","l":"Az összeadás és a számmal szorzás ==koordinátánként== történik.","k":[0,1,2],"f":[0,1,2],"g":[0]},{"r":"Koordináták, felbontás","q":"Hogyan írod le egy vektort számokkal?","c":"Koordináták, vektorfelbontás","l":"Az $\\overrightarrow{AB}$ koordinátáit a ==végpont mínusz kezdőpont== adja.","k":[1,5,6],"f":[3,4,7],"p":[0,2],"h":[1,2],"n":[0,3,4]},{"r":"Skaláris szorzat","q":"Mit árul el két vektor szorzata a szögükről?","l":"A skaláris szorzat szám; ==ha nulla==, és egyik vektor sem nullvektor, akkor ==merőlegesek==.","k":[3,4,7],"f":[5,6],"p":[1,3],"h":[0],"n":[1,2]}],
"szogfuggvenyek": [{"r":"Hegyesszögek","q":"Milyen oldalak aránya a szinusz, a koszinusz és a tangens?","c":"Hegyesszögek szögfüggvényei","l":"Derékszögű háromszögben a szögfüggvény ==két oldal hányadosa==, és csak a szögtől függ.","k":[0,3,4],"f":[0,2],"t":[0],"p":[0,3],"h":[0],"n":[0]},{"r":"Összefüggések","q":"Hogyan kapod meg az egyik szögfüggvényből a másikat?","l":"A $\\sin^2\\alpha+\\cos^2\\alpha=1$ gyökvonásánál ==az előjelet a szög nagysága dönti el==.","k":[1,2],"f":[1],"h":[1,3],"n":[1,3]},{"r":"Forgásszögek","q":"Mit jelent a szinusz $90^\\circ$ fölött?","c":"Forgásszögek az egységkörön","l":"Az egységkör pontjának ==első koordinátája a koszinusz, a második a szinusz==.","k":[5],"f":[3,4],"t":[1],"g":[0],"p":[1]},{"r":"Addíciós tételek","q":"Hogyan számolod ki két szög összegének szinuszát?","l":"Az összeg szinusza ==nem a szinuszok összege==.","k":[6],"f":[5],"p":[2],"h":[2],"n":[2,4]}],
"sin-cos-tetel": [{"r":"Koszinusztétel","q":"Mit tehetsz, ha nem derékszögű a háromszög?","l":"==Két oldalból és a közbezárt szögből== a harmadik oldalt, három oldalból bármelyik szöget megkapod.","k":[0,2],"f":[1],"ka":[2],"g":[0],"p":[0,3],"h":[1,2],"n":[0,1,3]},{"r":"Szinusztétel","q":"Milyen arányban állnak az oldalak?","l":"Az oldalak úgy aránylanak egymáshoz, mint ==a velük szemközti szögek szinuszai==.","k":[0,1],"f":[0],"p":[2],"n":[2,4]},{"r":"Két megoldás","q":"Mikor lesz két különböző háromszög?","c":"A kétértelmű eset","l":"Ha szinusztétellel szöget számolsz, vizsgáld meg ==a $180^\\circ-\\alpha$ lehetőséget is==.","k":[0],"f":[2],"p":[1],"h":[0]}],
"koord-pont-egyenes": [{"r":"Pontok, szakaszok","q":"Hogyan számolsz távolságot koordinátákból?","c":"Távolság, felezőpont, súlypont","l":"A felezőpont a két végpont ==koordinátáinak átlaga==, a súlypont a három csúcsé.","k":[0,1,2,3,4],"f":[0,1],"p":[1]},{"r":"Az egyenes egyenlete","q":"Mire van szükséged egy egyenes felírásához?","l":"==Egy pont és egy irány mindig elég==; a függőleges egyenesnek nincs meredeksége, az egyenlete $x=c$.","k":[5,9],"f":[2,3,4],"t":[1],"g":[0],"p":[0],"h":[0,2,3]},{"r":"Párhuzamos, merőleges","q":"Hogyan függ össze két egyenes meredeksége?","c":"Párhuzamos és merőleges egyenesek","l":"Párhuzamosnál ==a meredekségek egyenlők==, merőlegesnél ==a szorzatuk $-1$==.","k":[7,10,11],"f":[5,6],"t":[0],"p":[2],"h":[1],"n":[0,1,4]},{"r":"Háromszögek a síkon","q":"Hogyan oldasz meg geometriai feladatot egyenletekkel?","c":"Metszéspont, összetett feladatok","l":"A metszéspont a két egyenletből álló ==egyenletrendszer megoldása==.","k":[6,8],"p":[3],"n":[2,3,5]}],
"koord-kor-parabola": [{"r":"A kör egyenlete","q":"Hogyan olvasod le a középpontot és a sugarat?","l":"==Alakíts teljes négyzetté==, és figyelj az előjelre: $(x+2)^2$-nél a középpont első koordinátája $-2$.","k":[0,1,2,3],"f":[0,1],"p":[0],"h":[0,1],"n":[0,1,3]},{"r":"Kör és egyenes","q":"Hány közös pontjuk lehet?","c":"Kör és egyenes, érintő","l":"A behelyettesítés után kapott másodfokú egyenlet ==diszkriminánsa== megmondja a közös pontok számát.","k":[4,5],"f":[2,3],"g":[0],"p":[1],"h":[2],"n":[2,4,5]},{"r":"Két kör","q":"Metszik, érintik vagy elkerülik egymást?","l":"Hasonlítsd össze ==a középpontok távolságát a sugarak összegével és különbségével==.","k":[6],"f":[4],"p":[2]},{"r":"Parabola","q":"Hol van a fókusz és a vezéregyenes?","c":"A parabola egyenlete","l":"Az $x^2=2py$ alakban $p$ ==a fókusz és a vezéregyenes távolsága==.","k":[7,8],"f":[5],"p":[3,4],"h":[3]}],
"terulet": [{"r":"Háromszög","q":"Melyik adatokból melyik képlettel számolsz?","c":"A háromszög területe","l":"==Nézd meg, mit ismersz==: magasságot, két oldalt és a közbezárt szöget, három oldalt vagy a beírt kör sugarát.","k":[0,1,3],"f":[0],"p":[0],"h":[0],"n":[1,3]},{"r":"Négyszögek, sokszögek","q":"Hogyan bontod háromszögekre az alakzatot?","c":"Négyszögek és szabályos sokszögek","l":"Szabályos $n$-szög ==$n$ egybevágó egyenlő szárú háromszögből== áll.","k":[2,4],"f":[1,2],"p":[1,3],"h":[2],"n":[0,2]},{"r":"Kör és részei","q":"Mekkora a körből levágott darab?","c":"Kör, körcikk, körszelet","l":"A kisebbik körszelet ==a körcikk és a háromszög területének különbsége==.","k":[2],"f":[3],"g":[0],"p":[2],"h":[1],"n":[4]}],
"terfogat": [{"r":"Hasáb, henger","q":"Hogyan számolod egy test térfogatát és felszínét?","c":"Hasáb, henger és a testek részei","l":"Hasábnál és hengernél a térfogat ==az alapterület és a magasság szorzata==.","k":[0,1,2],"f":[6,5,0],"p":[4],"h":[2],"n":[0]},{"r":"Gúla, kúp","q":"Miért van ott az egyharmad?","l":"A csúcsban végződő testek térfogata az ugyanolyan alapú és magasságú hasáb vagy henger ==harmada==.","k":[2],"f":[1],"g":[0],"p":[0],"h":[0,1],"n":[1,3,5]},{"r":"Gömb","q":"Mi köze a gömbnek a köré írt hengerhez?","l":"A gömbnél egyetlen adat, ==a sugár elég== a felszínhez és a térfogathoz.","k":[2],"f":[2],"p":[1],"n":[2,4]},{"r":"Csonkatestek","q":"Mi marad, ha levágod a csúcsot?","c":"Csonkagúla, csonkakúp","l":"A csonkatest ==egy nagy és egy levágott kis hasonló test különbsége==.","k":[2,3],"f":[3,4],"p":[2,3]}],
"stat-abrazolas": [{"r":"Táblázat, gyakoriság","q":"Hogyan rendezed az összegyűjtött adatokat?","c":"Gyakoriság, osztályok, mintavétel","l":"A relatív gyakoriságok összege ==mindig 1, vagyis 100%==.","k":[1,2,7],"f":[0,1,3],"p":[3],"h":[1,3],"n":[0,7]},{"r":"Kör-, oszlop-, vonaldiagram","q":"Melyik diagram illik az adatokhoz?","c":"Diagramtípusok","l":"Kördiagramot csak akkor használj, ==ha az adatok egy egész részei==.","k":[0,3,4,5],"f":[2],"g":[0],"p":[0],"h":[0],"n":[2,5]},{"r":"Sodrófa-diagram","q":"Hogyan mutatod meg öt számmal az egész adatsort?","l":"==Előbb rendezd növekvő sorba== az adatokat, csak utána keresd a mediánt és a kvartiliseket.","k":[3,8],"p":[2],"h":[2],"n":[1,3,6]},{"r":"Becsapós ábrák","q":"Hogyan csap be egy diagram?","c":"Grafikus manipuláció","l":"Mindig nézd meg, ==honnan indul a tengely==, és egyenletes-e a beosztása.","k":[6],"f":[4],"g":[1],"p":[1],"n":[4,8]}],
"stat-mutatok": [{"r":"Középértékek","q":"Melyik szám jellemzi legjobban az adatokat?","c":"Átlag, medián, módusz","l":"Kiugró értéknél ==a medián mond többet, mint az átlag==; a mediánhoz rendezni kell az adatokat.","k":[0,5],"f":[0,1,2,7],"t":[0],"g":[0],"h":[0,4],"n":[0,9]},{"r":"Szóródás","q":"Mennyire szóródnak az adatok?","c":"Terjedelem, szórás, átlagos eltérés","l":"A szórás az átlagtól mért eltérések ==négyzetének átlagából vont gyök==.","k":[2,4],"f":[3,4,6],"g":[1],"p":[0,2,3],"h":[2,3],"n":[2,4,5,6,8]},{"r":"Súlyozott, egyesített átlag","q":"Hogyan átlagolsz, ha nem minden adat számít ugyanannyit?","c":"Súlyozott és egyesített átlag","l":"Két csoport közös átlagához ==a létszámokkal kell súlyozni==.","k":[1,4],"f":[5],"ka":[3],"p":[1],"h":[1],"n":[1,3,7]},{"r":"Összehasonlítás","q":"Mit mondanak a mutatók két csoportról?","c":"Adathalmazok összehasonlítása","l":"Az összehasonlításhoz ==egy középértéket és egy szóródási mutatót== is említs.","k":[3,6],"f":[8],"n":[10]}],
"valoszinuseg": [{"r":"Események","q":"Mi történhet, és hogyan írod le?","c":"Események és műveletek","l":"==Az „és” a szorzatot, a „vagy” az összeget jelenti==; egymást kizáró események valószínűsége összeadható.","k":[0,2],"f":[0,1,3,4],"g":[0],"p":[5]},{"r":"Klasszikus modell","q":"Hány kedvező eset van az összesből?","l":"A képlet csak akkor használható, ==ha minden elemi esemény egyformán valószínű==.","k":[1,4],"f":[2],"p":[0,1],"h":[0,3],"n":[0,1,6]},{"r":"Független, feltételes","q":"Befolyásolja-e az egyik esemény a másikat?","c":"Független és feltételes valószínűség","l":"==Függetlenségnél a valószínűségek szorozhatók==; feltételesnél a feltétel leszűkíti az összes esetet.","k":[6],"f":[6,7],"t":[0],"g":[1,2],"p":[3],"h":[1,2],"n":[3,7,9,11]},{"r":"Geometriai valószínűség","q":"Mit tehetsz, ha végtelen sok kimenetel van?","l":"Hosszakat vagy területeket hasonlíts össze: ==a kedvező rész és az egész aránya== a valószínűség.","k":[3],"f":[5],"p":[2],"n":[2,4,10]},{"r":"Várható érték","q":"Mennyit nyersz átlagosan?","l":"Minden értéket ==szorozz meg a valószínűségével, és add össze== a szorzatokat.","k":[5],"f":[8],"p":[4],"n":[5,8]}],
"eloszlasok": [{"r":"Binomiális","q":"Hányszor sikerül, ha sokszor ismétled?","c":"Binomiális eloszlás","l":"Független ismétléseknél ==a sikerek helyét is ki kell választani==, ezért kell a $\\binom nk$ szorzó.","k":[0],"f":[2,0],"g":[0],"p":[0],"h":[1,4],"n":[0,3,5,9]},{"r":"Hipergeometriai","q":"Mi változik, ha nem teszed vissza?","c":"Hipergeometriai eloszlás","l":"A számlálóban ==a két kombinációt szorozni kell==, mert mindkét csoportból egyszerre választasz.","k":[0],"f":[1],"p":[1,3],"h":[3],"n":[2,7]},{"r":"Melyik kell?","q":"Visszateszed vagy nem?","c":"Melyik modell kell?","l":"==Visszatevésnél binomiális, visszatevés nélkül hipergeometriai==; „legalább” kérdésnél több tag kell.","k":[0],"t":[0],"g":[1],"p":[2],"h":[0,2],"n":[1,4,6,8]}]
};
