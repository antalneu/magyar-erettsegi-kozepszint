
/* Bővített tananyag – 5. témakör: valószínűség-számítás, statisztika.
   Mezők: learn, plain, notation, choose, notWhen, steps, exMeta (a meglévő példák kiegészítése), exAdd (új példák),
   mistakeWhy (a meglévő hibák magyarázata), mistakesAdd, sumTable, pMeta (idő, pont, további tippek, hibadiagnózis), pAdd (új feladatok). */
(function () {
const R = String.raw;
Object.assign(window.ENRICH, {

"stat-abrazolas": {
  learn: {
    aims: [R`adatokat táblázatba rendezni, gyakoriságot és relatív gyakoriságot számolni;`, R`sok különböző adatot osztályokba sorolni;`, R`a feladathoz illő diagramot választani, és a választást egy mondattal indokolni;`, R`sodrófa-diagramot készíteni és két adathalmazt összehasonlítani vele;`, R`felismerni a félrevezető ábrázolást, és megmondani, hogyan javítható.`],
    exam: R`Szinte minden írásbeliben van egy statisztikai feladat: táblázat kiegészítése, kördiagram szögei, diagram értelmezése, emelt szinten sodrófa-diagramok összevetése. Ezek gyors, biztos pontok, ha a lépések rutinszerűek.`
  },
  plain: R`<p>Egy adathalmaz önmagában csak számok sora. Ahhoz, hogy lássunk benne valamit, <strong>összesítjük</strong> (hányszor fordul elő egy-egy érték) és <strong>lerajzoljuk</strong>.</p><p>A <strong>gyakoriság</strong> megmondja, hányszor fordult elő egy érték. A <strong>relatív gyakoriság</strong> ugyanezt arányként mutatja: a 40-ből 10 nem „10”, hanem a negyede, 25%. Az arány teszi összehasonlíthatóvá a különböző méretű csoportokat.</p><p>A diagram típusát mindig a kérdés dönti el: részek aránya egy egészen belül → kördiagram; kategóriák összevetése → oszlopdiagram; változás időben → vonaldiagram; az adatok eloszlása, terjedelme → sodrófa-diagram.</p>`,
  notation: [[R`$n$`, R`az adatok száma (a minta elemszáma)`], [R`$k_i$`, R`az $i$-edik érték vagy osztály gyakorisága (hányszor fordul elő)`], [R`$\dfrac{k_i}{n}$`, R`relatív gyakoriság, 0 és 1 közötti szám (százalékban is megadható)`], [R`$\min$, $\max$`, R`a legkisebb és a legnagyobb adat`], [R`$Q_1$, $Q_3$`, R`alsó és felső kvartilis: a rendezett adatsor alsó, illetve felső felének mediánja`], [R`$Q_3-Q_1$`, R`interkvartilis terjedelem: a középső 50% szélessége (a sodrófa „doboza”)`]],
  choose: [
    [R`„milyen arányban oszlik meg”, egy egész részei`, R`kördiagram, szög: $\frac{k_i}{n}\cdot360^\circ$`, R`csak akkor, ha a részek együtt kiadják az egészet (100%)`],
    [R`kategóriák vagy csoportok összehasonlítása`, R`oszlopdiagram`, R`a függőleges tengely 0-tól induljon, különben torzít`],
    [R`időben változó mennyiség (évek, hónapok)`, R`vonaldiagram`, R`az időtengely beosztása legyen egyenletes`],
    [R`sok számadat eloszlása, két csoport összevetése`, R`sodrófa-diagram (min, $Q_1$, medián, $Q_3$, max)`, R`rendezett adatokból dolgozz`],
    [R`sok különböző mért érték (magasság, idő)`, R`osztályba sorolás, majd oszlop- (gyakorisági) diagram`, R`az osztályok ne fedjék át egymást, és fedjenek le minden adatot`]
  ],
  notWhen: [R`Kördiagram nem jó, ha az adatok nem egy egész részei (pl. városok hőmérséklete).`, R`Vonaldiagram nem jó, ha a vízszintes tengelyen nem sorrendbe rakható mennyiség van (pl. kedvenc gyümölcs).`],
  steps: [
    [R`Olvasd ki, mi az adat és mi a kérdés`, R`<p>Mi egy adat (egy tanuló, egy nap, egy mérés)? Számok vagy kategóriák? A kérdés arányra, összehasonlításra vagy változásra vonatkozik? Ez dönti el a diagram típusát.</p>`],
    [R`Készíts gyakorisági táblázatot`, R`<p>Értékenként (vagy osztályonként) számold meg az előfordulásokat. <strong>Ellenőrzés:</strong> a gyakoriságok összege $n$.</p>`],
    [R`Számold ki a relatív gyakoriságokat`, R`<p>Minden gyakoriságot ossz el $n$-nel. Összegük 1 (vagy 100%) – ha nem jön ki, számolási hiba van (kerekítésnél legfeljebb néhány tized eltérés lehet).</p>`],
    [R`Ha kell, számold ki a diagram méreteit`, R`<p>Kördiagramnál a szög $\frac{k_i}{n}\cdot360^\circ$, összegük $360^\circ$. Sodrófánál rendezd az adatokat, és határozd meg az öt jellemző értéket. Alsó kvartilis: az alsó félhez tartozó adatok mediánja; felső kvartilis: a felső félé. (Páratlan elemszámnál a mediánt egyik félhez sem soroljuk – a tankönyvek ebben eltérhetnek, mindig a tanult módszert alkalmazd következetesen.)</p>`],
    [R`Rajzolj, és írd rá a feliratokat`, R`<p>Tengelyfeliratok, mértékegység, jelmagyarázat. Az ábra akkor jó, ha egy idegen is megérti magyarázat nélkül.</p>`],
    [R`Értelmezd egy-két mondatban`, R`<p>Mit mutat a diagram? Hol van a legtöbb adat, mekkora a szóródás, mi tér el? Sodrófánál hasonlítsd össze a mediánokat, a doboz szélességét és a terjedelmet.</p>`]
  ],
  exMeta: [
    { goal: R`A négy kategória kördiagramon mért középponti szöge.`, data: R`$n=40$ tanuló, gyakoriságok: 14, 10, 12, 4. Egy kategória szöge: $\frac{k}{n}\cdot360^\circ$.`, why: R`A kérdés egy egész (az osztály) részeinek arányáról szól, ezért kördiagram; egy tanulóra jutó szöggel a legegyszerűbb számolni.`, check: R`A szögek összege $360^\circ$, és a legnagyobb csoporthoz (busz) tartozik a legnagyobb szög.` },
    { goal: R`Felismerni, miben félrevezető az oszlopdiagram, és megmondani a javítást.`, data: R`A két bevétel: 102 és 108 millió Ft; a tengely 100-nál indul.`, why: R`A torzítás nagyságát csak úgy látjuk, ha összevetjük a valódi arányt ($\frac{108}{102}$) az oszlopok magasságának arányával.`, check: R`Ha a tengely 0-tól indul, az oszlopok aránya $108:102\approx1{,}06$ – ez egyezik a kb. 6%-os valódi növekedéssel.` },
    { goal: R`A két osztály eredményeinek összevetése a sodrófa-diagramok öt értéke alapján.`, data: R`A: 12, 25, 31, 36, 48; B: 20, 27, 30, 33, 40 (min, $Q_1$, medián, $Q_3$, max).`, why: R`A sodrófa-diagram egyszerre mutatja a „közepet” (medián) és a szóródást (doboz, terjedelem), ezért mindhármat érdemes összevetni.`, check: R`$Q_3-Q_1$: A-nál $36-25=11$, B-nél $33-27=6$; terjedelem: A-nál $48-12=36$, B-nél $40-20=20$.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Osztályba sorolt adatok",
      q: R`Egy 25 fős csoport testmagasságait (cm) osztályokba soroltuk: $[150;160[$: 3 fő, $[160;170[$: 9 fő, $[170;180[$: 10 fő, $[180;190[$: 3 fő. Add meg a relatív gyakoriságokat és a kördiagram szögeit! Melyik osztályba esik a medián?`,
      goal: R`Négy relatív gyakoriság, négy középponti szög, és annak az osztálynak a megnevezése, amelyben a medián van.`,
      data: R`$n=25$; gyakoriságok 3, 9, 10, 3. Relatív gyakoriság: $\frac{k}{25}$; szög: $\frac{k}{25}\cdot360^\circ$. A medián páratlan elemszámnál a rendezett sor középső, itt a 13. adata.`,
      why: R`Az osztályba sorolt adatoknál nem ismerjük az egyes értékeket, de a <strong>halmozott gyakoriságból</strong> (hány adat van egy osztály végéig) látszik, hova esik a 13. adat.`,
      steps: [R`Relatív gyakoriságok: $\frac3{25}=0{,}12$, $\frac9{25}=0{,}36$, $\frac{10}{25}=0{,}40$, $\frac3{25}=0{,}12$.`, R`Egy főre jutó szög: $\frac{360^\circ}{25}=14{,}4^\circ$. Szögek: $3\cdot14{,}4^\circ=43{,}2^\circ$, $9\cdot14{,}4^\circ=129{,}6^\circ$, $10\cdot14{,}4^\circ=144^\circ$, $43{,}2^\circ$.`, R`Halmozott gyakoriság: az első osztály végéig 3, a második végéig $3+9=12$, a harmadik végéig $12+10=22$ adat.`, R`A 13. adat már nincs az első 12 között, de benne van az első 22-ben, tehát a $[170;180[$ osztályban van.`],
      check: R`$0{,}12+0{,}36+0{,}40+0{,}12=1$ és $43{,}2+129{,}6+144+43{,}2=360$ ✓.`,
      ans: R`$0{,}12$; $0{,}36$; $0{,}40$; $0{,}12$; szögek $43{,}2^\circ$, $129{,}6^\circ$, $144^\circ$, $43{,}2^\circ$; a medián a $[170;180[$ cm osztályban van.` }
  ],
  mistakeWhy: [
    [R`A kördiagram azt sugallja, hogy a szeletek együtt egy egészet adnak; különálló mennyiségeknél ez értelmetlen.`, R`Kérdezd meg: kiadják-e a részek együtt a 100%-ot? Ha nem, oszlop- vagy vonaldiagramot válassz.`],
    [R`Minden adat pontosan egy kategóriába tartozik, így a relatív gyakoriságok összege mindig 1.`, R`Minden táblázat végén add össze a relatív gyakoriságokat; kerekítésnél legfeljebb kis eltérés megengedett.`],
    [R`A medián és a kvartilisek a rendezett sor helyén múlnak; rendezetlen sorban a „középső” adat bármi lehet.`, R`Az első lépés mindig a növekvő sorrendbe rendezés, és írd is le a rendezett sort.`],
    [R`Egy nem véletlenszerű minta (pl. csak sportolók) eltérhet a teljes sokaságtól, így a következtetés torz.`, R`Nézd meg, ki került a mintába, és mindenkinek volt-e esélye bekerülni.`]
  ],
  sumTable: [[R`egy egész részei`, R`kördiagram, $\frac{k}{n}\cdot360^\circ$`, R`a részek összege 100%`], [R`kategóriák összevetése`, R`oszlopdiagram`, R`tengely 0-tól`], [R`időbeli változás`, R`vonaldiagram`, R`egyenletes időtengely`], [R`eloszlás, szóródás`, R`sodrófa: min, $Q_1$, $Me$, $Q_3$, max`, R`rendezett adatsor`]],
  pMeta: [
    { t: 3, pts: 2, hints: [R`A kördiagram szöge a relatív gyakoriság $360^\circ$-szorosa.`], diag: [[R`Nem tudtam, mi a relatív gyakoriság.`, "fogalmak"], [R`A szöget rosszul számoltam ki.`, "peldak", R`Nézd meg az 1. példát: egy elemre jutó szög`]] },
    { t: 5, pts: 4, hints: [R`$Q_1$ a 4, 7, 8, 11 mediánja: a két középső átlaga.`], diag: [[R`Nem rendeztem sorba az adatokat.`, "hibak"], [R`Nem tudom, hogyan kell a kvartiliseket meghatározni.`, "modszer"], [R`Páros elemszámnál rosszul vettem a mediánt.`, "fogalmak"]] },
    { t: 4, pts: 3, hints: [R`Gondold végig: a sportcentrum látogatói jellemzőek-e a teljes lakosságra?`], diag: [[R`Nem tudtam, mi a véletlenszerű minta.`, "fogalmak"], [R`Nem láttam, hogy a minta torzít.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 6, pts: 5, q: R`Adatok: 8, 3, 12, 5, 2, 9, 7, 5, 8, 3, 6, 4. Add meg a sodrófa-diagram öt jellemző értékét és az interkvartilis terjedelmet!`,
      hints: [R`Rendezd sorba: 12 adat van, páros elemszám.`, R`A medián a 6. és 7. adat átlaga; az alsó fél az első 6 adat.`, R`Az alsó fél: 2, 3, 3, 4, 5, 5 – ennek mediánja a 3. és 4. adat átlaga.`],
      sol: R`Rendezve: 2, 3, 3, 4, 5, 5, 6, 7, 8, 8, 9, 12. Min 2, max 12. Medián: $\frac{5+6}2=5{,}5$. Alsó fél: 2, 3, 3, 4, 5, 5 → $Q_1=\frac{3+4}2=3{,}5$. Felső fél: 6, 7, 8, 8, 9, 12 → $Q_3=\frac{8+8}2=8$. Interkvartilis terjedelem: $8-3{,}5=4{,}5$. Ellenőrzés: $2\le3{,}5\le5{,}5\le8\le12$ ✓.`,
      diag: [[R`Páros elemszámnál nem tudtam, hogyan kell felezni.`, "modszer"], [R`Nem rendeztem az adatokat.`, "hibak"], [R`Nem tudtam, mi az interkvartilis terjedelem.`, "fogalmak"]] },
    { lvl: 3, t: 6, pts: 5, q: R`Egy újság azt ábrázolja, hogy egy cég bevétele 2-szeresére nőtt: a második évet jelképező pénzeszsák rajza kétszer olyan széles és kétszer olyan magas, mint az elsőé. Miért félrevezető ez? Hányszorosára kellene nagyítani a zsák oldalait, hogy a <em>terület</em> arányos legyen?`,
      hints: [R`Ha minden méret 2-szeres, hányszoros lesz a terület?`, R`A terület az oldal négyzetével arányos: $\lambda^2=2$.`],
      sol: R`Kétszeres szélesség és magasság mellett a rajz területe $2^2=4$-szeres, így a szem négyszeres növekedést lát (térhatású rajznál a térfogat még $2^3=8$-szoros is lehet). Arányos ábrázoláshoz a terület legyen 2-szeres: $\lambda^2=2$, azaz $\lambda=\sqrt2\approx1{,}41$-szeresére kell nagyítani az oldalakat. Még jobb megoldás az oszlopdiagram, ahol csak a magasság számít.`,
      diag: [[R`Nem tudtam, hogyan változik a terület nagyításnál.`, "fogalmak", R`A hasonlóság lecke: a terület $\lambda^2$-szeres`], [R`Nem ismertem fel a manipulációt.`, "fogalmak"]] }
  ]
},

"stat-mutatok": {
  learn: {
    aims: [R`kiszámolni az átlagot, a mediánt, a móduszt, a kvartiliseket és a terjedelmet;`, R`szórást számolni táblázattal és számológéppel;`, R`két csoport egyesített átlagát és a súlyozott átlagot helyesen kiszámolni;`, R`emelt szinten: átlagos abszolút eltérést számolni, és indokolni, melyik középérték jellemzi jobban az adatokat.`],
    exam: R`Közép- és emelt szinten is visszatérő feladat egy adatsor mutatóinak kiszámítása, hiányzó adat visszakeresése az átlagból, és a mutatók változása új adat hozzáadásakor. Emelt szinten indoklást is kérnek: „melyik középérték jellemzi jobban…?”.`
  },
  plain: R`<p>A statisztikai mutatók egy-egy számmal foglalják össze az adathalmazt. Két kérdésre felelnek:</p><ul><li><strong>Hol van a „közepe”?</strong> – átlag, medián, módusz (középértékek).</li><li><strong>Mennyire szórtak az adatok?</strong> – terjedelem, szórás, átlagos abszolút eltérés (szóródási mutatók).</li></ul><p>Az <strong>átlag</strong> minden adatot figyelembe vesz, ezért egyetlen nagyon nagy érték is elhúzza. A <strong>medián</strong> csak a sorrendet nézi: a rendezett sor közepe, egy kiugró érték alig mozdítja. A <strong>szórás</strong> azt méri, átlagosan mennyire térnek el az adatok az átlagtól – ha minden adat egyforma, 0.</p>`,
  notation: [[R`$x_1,\dots,x_n$`, R`az adatok; $n$ az adatok száma`], [R`$\bar x$`, R`az átlag (számtani közép), olvasd: „x felülvonás”`], [R`$x_i-\bar x$`, R`az $i$-edik adat eltérése az átlagtól (lehet negatív)`], [R`$\sigma$`, R`szórás (görög „szigma”); $\sigma^2$ a variancia, az eltérésnégyzetek átlaga`], [R`$w_i$`, R`súly a súlyozott átlagban (pl. hányszor számít egy jegy, hány kredit)`], [R`$\sum$`, R`összegzés jele: $\sum x_i=x_1+x_2+\dots+x_n$`]],
  choose: [
    [R`„átlagosan”, „egy főre jutó”`, R`számtani közép: $\bar x=\frac{\sum x_i}{n}$`, R`kiugró értékre érzékeny`],
    [R`kiugró érték van (bérek, árak, lakásméret)`, R`medián; indoklás: kevésbé érzékeny a szélsőséges adatokra`, R`rendezett adatsorból`],
    [R`kategóriaadat (szín, márka, sportág)`, R`módusz`, R`átlag és medián itt értelmetlen`],
    [R`két csoport együttes átlaga, eltérő létszám`, R`egyesített átlag: $\frac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$`, R`nem a két átlag egyszerű átlaga`],
    [R`az adatok nem egyformán számítanak (témazáró, kredit)`, R`súlyozott átlag: $\frac{\sum w_ix_i}{\sum w_i}$`, R`a nevezőben a súlyok összege áll`],
    [R`mennyire szórtak az adatok`, R`szórás: $\sigma=\sqrt{\frac{\sum(x_i-\bar x)^2}{n}}$; emelt: átlagos abszolút eltérés`, R`számológépen a $\sigma_n$ (nem az $s_{n-1}$)`]
  ],
  notWhen: [R`A két csoport átlagának egyszerű átlaga csak egyenlő létszámnál adja az együttes átlagot.`, R`Az eltérések sima összegével nem lehet szóródást mérni: ez mindig 0.`],
  steps: [
    [R`Rendezd az adatokat`, R`<p>A medián, a kvartilisek és a terjedelem csak rendezett sorból olvasható le. Írd le a rendezett sort – ez az ellenőrzésnél is segít.</p>`],
    [R`Számold ki az átlagot`, R`<p>$\bar x=\frac{x_1+\dots+x_n}{n}$. Gyakorisági táblázatnál minden értéket szorozz a gyakoriságával: $\bar x=\frac{\sum k_ix_i}{n}$.</p>`],
    [R`Olvasd le a medián helyét`, R`<p>Páratlan $n$: a $\frac{n+1}2$-edik adat. Páros $n$: az $\frac n2$-edik és az $\left(\frac n2+1\right)$-edik adat átlaga.</p>`],
    [R`Készíts eltéréstáblázatot a szóráshoz`, R`<p>Oszlopok: $x_i$, $x_i-\bar x$, $(x_i-\bar x)^2$. Az eltérések összege 0 – ez ellenőrzi az átlagot. A négyzetekkel tüntetjük el az előjelet, hogy a pozitív és negatív eltérések ne oltsák ki egymást.</p>`],
    [R`Átlagold a négyzeteket, és vonj gyököt`, R`<p>$\sigma^2=\frac{\sum(x_i-\bar x)^2}{n}$, majd $\sigma=\sqrt{\sigma^2}$. A gyökvonás miatt a szórás mértékegysége ugyanaz, mint az adatoké.</p>`],
    [R`Ellenőrizz, és értelmezz`, R`<p>Számológéppel nézd meg ($\sigma_n$). A szórás nem negatív, és nem nagyobb a terjedelemnél. Ha kérdezik, mondd ki, melyik középérték jellemzi jobban az adatokat, és miért.</p>`]
  ],
  exMeta: [
    { goal: R`Átlag, medián, módusz, terjedelem, kvartilisek és szórás.`, data: R`10 rendezett adat; $n=10$ páros, ezért a medián az 5. és 6. adat átlaga.`, why: R`A szóráshoz eltéréstáblázatot használunk, mert így minden lépés ellenőrizhető (az eltérések összege 0).`, check: R`Az eltérések összege: $-6-4-2-2-1+0+1+3+4+7=0$ ✓; $\sigma\approx3{,}69<13$ (terjedelem) ✓.` },
    { goal: R`A két osztály együttes átlaga.`, data: R`$n_1=20$, $\bar x_1=3{,}5$; $n_2=30$, $\bar x_2=4{,}0$.`, why: R`Az átlag mögött egy összeg áll: $\text{átlag}\cdot\text{létszám}$. Ezeket összeadva és a teljes létszámmal osztva kapjuk az együttes átlagot.`, check: R`Az eredmény a két átlag között van, és közelebb a nagyobb osztály átlagához (4,0) – ez így helyes.` },
    { goal: R`A tipikus bért jobban jellemző középérték kiválasztása és két átlagos abszolút eltérés.`, data: R`7 bér, ebből egy kiugró (2400). Átlagos abszolút eltérés: $\frac{\sum|x_i-c|}{n}$, $c$ az átlag, illetve a medián.`, why: R`A kiugró érték miatt az átlag és a medián messze kerül egymástól; ilyenkor a mediánt választjuk, és ezt a számokkal is alátámasztjuk.`, check: R`Az átlag fölött csak egy bér van (2400), ami mutatja, hogy az átlag nem „tipikus”. A mediántól mért eltérés valóban kisebb, ahogy az elmélet mondja.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Szórás gyakorisági táblázatból",
      q: R`Egy 20 fős csoport dolgozatjegyei: 2-es: 1 db, 3-as: 4 db, 4-es: 8 db, 5-ös: 7 db. Számítsd ki az átlagot, a mediánt és a szórást!`,
      goal: R`$\bar x$, a medián és $\sigma$.`,
      data: R`Értékek és gyakoriságok: $(2;1)$, $(3;4)$, $(4;8)$, $(5;7)$, $n=20$. A medián a 10. és 11. adat átlaga.`,
      why: R`Gyakorisági táblázatnál nem írjuk ki mind a 20 adatot: minden értéket a gyakoriságával szorzunk, a szórásnál pedig minden eltérésnégyzetet is.`,
      steps: [R`Átlag: $\bar x=\dfrac{2\cdot1+3\cdot4+4\cdot8+5\cdot7}{20}=\dfrac{81}{20}=4{,}05$.`, R`Medián: halmozott gyakoriság 1, 5, 13, 20 – a 10. és a 11. adat is 4-es, tehát a medián 4.`, R`Eltérések: $2-4{,}05=-2{,}05$; $3-4{,}05=-1{,}05$; $4-4{,}05=-0{,}05$; $5-4{,}05=0{,}95$.`, R`Eltérésnégyzetek a gyakorisággal szorozva: $1\cdot4{,}2025+4\cdot1{,}1025+8\cdot0{,}0025+7\cdot0{,}9025=4{,}2025+4{,}41+0{,}02+6{,}3175=14{,}95$.`, R`$\sigma^2=\frac{14{,}95}{20}=0{,}7475$, $\sigma=\sqrt{0{,}7475}\approx0{,}86$.`],
      check: R`A súlyozott eltérések összege: $1\cdot(-2{,}05)+4\cdot(-1{,}05)+8\cdot(-0{,}05)+7\cdot0{,}95=-2{,}05-4{,}2-0{,}4+6{,}65=0$ ✓. Számológépen statisztikai módban (gyakorisággal) ugyanez jön ki.`,
      ans: R`$\bar x=4{,}05$; medián 4; $\sigma\approx0{,}86$.` }
  ],
  mistakeWhy: [
    [R`A medián a <em>rendezett</em> sor közepe; rendezés nélkül csak a beírás sorrendjét látod.`, R`Mindig írd le a rendezett sort, mielőtt a középső elemet keresed.`],
    [R`A nagyobb csoport több adattal szerepel, ezért nagyobb súllyal kell számítania.`, R`Számold vissza az összegeket ($n\cdot\bar x$), add össze őket, és oszd el a teljes létszámmal.`],
    [R`Az átlagtól mért pozitív és negatív eltérések pontosan kioltják egymást, ezért az összegük 0.`, R`Emeld négyzetre az eltéréseket (szórás), vagy vedd az abszolút értéküket (átlagos abszolút eltérés).`],
    [R`A számológép $s$ (vagy $s_{n-1}$) gombja $n-1$-gyel oszt; az érettségin a definíció szerinti, $n$-nel osztott szórás kell.`, R`A $\sigma_n$ vagy $\sigma x$ értéket használd, és kis adatsoron ellenőrizd kézzel.`]
  ],
  mistakesAdd: [[R`Gyakorisági táblázatnál az értékek átlagát veszed, a gyakoriságokat figyelmen kívül hagyva.`, R`Ekkor minden értéket egyszer számolsz, pedig némelyik többször fordul elő.`, R`Minden értéket szorozz a gyakoriságával, és $n$-nel (a gyakoriságok összegével) ossz.`]],
  sumTable: [[R`átlag`, R`$\frac{\sum x_i}{n}$`, R`kiugró értékre érzékeny`], [R`medián`, R`rendezett sor közepe`, R`kiugró értékeknél jobb`], [R`egyesített átlag`, R`$\frac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$`, R`eltérő létszámnál is`], [R`szórás`, R`$\sqrt{\frac{\sum(x_i-\bar x)^2}{n}}$`, R`$\sigma_n$, nem $s_{n-1}$`]],
  pMeta: [
    { t: 3, pts: 3, hints: [R`Átlag: az összeg osztva 7-tel; medián: a rendezett sor 4. eleme.`], diag: [[R`Nem rendeztem sorba.`, "hibak"], [R`Összekevertem a mediánt és a móduszt.`, "fogalmak"]] },
    { t: 4, pts: 3, hints: [R`A nevező a súlyok összege: $2+2+1+1+1=7$.`], diag: [[R`Nem tudtam, mi a súlyozott átlag.`, "fogalmak"], [R`A nevezőbe a jegyek számát (5) írtam a súlyok összege helyett.`, "hibak"]] },
    { t: 6, pts: 5, hints: [R`$\sigma^2=\frac{\text{eltérésnégyzetek összege}}{n}$; ebből az összeg visszaszámolható.`], diag: [[R`Nem tudtam visszaszámolni az eltérésnégyzetek összegét.`, "modszer"], [R`Nem tudtam, hogyan változik az átlag.`, "peldak"], [R`A szórás definícióját nem ismertem pontosan.`, "fogalmak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Egy 24 fős csoport matekjegyeinek átlaga 3,5. Egy új tanuló érkezik, és vele együtt az átlag 3,56 lesz. Milyen jegyet hozott az új tanuló?`,
      hints: [R`Számold ki a jegyek összegét előtte és utána: létszám · átlag.`, R`Előtte $24\cdot3{,}5$, utána $25\cdot3{,}56$.`],
      sol: R`Előtte a jegyek összege $24\cdot3{,}5=84$. Utána $25\cdot3{,}56=89$. Az új tanuló jegye $89-84=5$. Ellenőrzés: $\frac{84+5}{25}=3{,}56$ ✓.`,
      diag: [[R`Nem jutott eszembe, hogy az átlagból az összeg számolható.`, "modszer"], [R`Az új létszámot (25) elfelejtettem.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Adatok: 2, 4, 4, 5, 10. (a) Számítsd ki az átlagot és a mediánt! (b) Számítsd ki az átlagtól és a mediántól mért átlagos abszolút eltérést! (c) Melyik középérték jellemzi jobban az adatokat? Indokolj!`,
      hints: [R`Átlag: $\frac{25}5$; medián: a 3. adat.`, R`Átlagos abszolút eltérés: $\frac{|2-c|+|4-c|+|4-c|+|5-c|+|10-c|}{5}$.`, R`A 10 kiugró érték – melyik középértéket húzza el?`],
      sol: R`(a) $\bar x=\frac{25}5=5$; medián 4. (b) Az átlagtól: $\frac{3+1+1+0+5}5=2$. A mediántól: $\frac{2+0+0+1+6}5=1{,}8$. (c) A medián (4), mert a 10-es kiugró érték az átlagot felfelé húzza: az 5 adatból 3 az átlag alatt van. Ezt a mediántól mért kisebb átlagos abszolút eltérés is mutatja.`,
      diag: [[R`Nem tudtam, mi az átlagos abszolút eltérés.`, "fogalmak"], [R`Nem tudtam indokolni a választást.`, "peldak", R`Nézd meg a bérek példáját`], [R`Abszolút érték nélkül adtam össze.`, "hibak"]] }
  ]
},

"valoszinuseg": {
  learn: {
    aims: [R`leírni egy kísérlet eseményterét, és eldönteni, egyformán valószínűek-e az elemi események;`, R`kiszámolni a valószínűséget a klasszikus és a geometriai modellben;`, R`a komplementer és az összeg szabályát használni („legalább egy”, „vagy”);`, R`felismerni a független eseményeket, és szorozni a valószínűségeket;`, R`emelt szinten: feltételes valószínűséget és várható értéket számolni.`],
    exam: R`Valószínűségi feladat minden írásbeliben van, gyakran egy szöveges feladat utolsó részeként. A pontok nagy része azon múlik, hogy jól írod-e le az eseményteret, és helyesen számolod-e meg az eseteket.`
  },
  plain: R`<p>A valószínűség egy 0 és 1 közötti szám, amely azt méri, mennyire várható egy esemény. A 0 lehetetlen, az 1 biztos esemény.</p><p>A legfontosabb modell a <strong>klasszikus</strong>: ha a kísérletnek véges sok, <em>egyformán valószínű</em> kimenetele van, akkor a valószínűség a kedvező esetek számának és az összes eset számának hányadosa. A nehézség ritkán az osztás – sokkal inkább az, hogy jól határozzuk meg, mi számít egy esetnek, és ne számoljunk semmit kétszer.</p><p>Sok kérdés könnyebb a „fordított” oldalról: ha azt kérdezik, „legalább egyszer”, egyszerűbb kiszámolni, hogy „egyszer sem”, és ezt kivonni 1-ből.</p>`,
  notation: [[R`$\Omega$`, R`eseménytér: az összes lehetséges kimenetel halmaza (görög „omega”)`], [R`$A$, $B$`, R`események (az eseménytér részhalmazai)`], [R`$P(A)$`, R`az $A$ esemény valószínűsége`], [R`$\overline A$`, R`$A$ komplementere: „$A$ nem következik be”`], [R`$A+B$`, R`„$A$ vagy $B$” (legalább az egyik) – az unió`], [R`$AB$`, R`„$A$ és $B$” (mindkettő) – a metszet`], [R`$P(A\mid B)$`, R`$A$ valószínűsége, ha tudjuk, hogy $B$ bekövetkezett`], [R`$E(X)$`, R`az $X$ mennyiség várható értéke`]],
  choose: [
    [R`véges sok, egyformán valószínű kimenetel`, R`klasszikus modell: $\frac{\text{kedvező}}{\text{összes}}$`, R`előbb ellenőrizd az egyforma valószínűséget`],
    [R`„legalább egy”, „legalább egyszer”`, R`komplementer: $1-P(\text{egy sem})$`, R`az „egy sem” legyen pontosan az ellentett esemény`],
    [R`„vagy” két esemény között`, R`$P(A+B)=P(A)+P(B)-P(AB)$`, R`kizáró eseményeknél $P(AB)=0$`],
    [R`egymás után, egymást nem befolyásoló kísérletek`, R`független események: szorzás, $P(AB)=P(A)P(B)$`, R`visszatevés nélküli húzásnál a lépések nem függetlenek`],
    [R`húzás visszatevés nélkül, „pontosan $k$”`, R`kombinációk: $\frac{\binom Mk\binom{N-M}{n-k}}{\binom Nn}$`, R`a sorrend nem számít`],
    [R`pont kiválasztása szakaszon, alakzatban`, R`geometriai valószínűség: $\frac{\text{kedvező mérték}}{\text{teljes mérték}}$`, R`hossz a hosszal, terület a területtel`],
    [R`„ha tudjuk, hogy…”, „feltéve, hogy…”`, R`feltételes valószínűség: $P(A\mid B)=\frac{P(AB)}{P(B)}$`, R`$P(B)>0$`],
    [R`„megéri-e”, „átlagosan mennyi”`, R`várható érték: $E(X)=\sum x_ip_i$`, R`a valószínűségek összege 1`]
  ],
  notWhen: [R`A klasszikus képlet nem használható, ha az esetek nem egyformán valószínűek (pl. két kocka dobásösszegei: a 7 hatszor gyakoribb, mint a 2).`, R`A szorzási szabály nem használható, ha az események nem függetlenek; ilyenkor a második lépés valószínűségét az első eredményéhez kell igazítani.`],
  steps: [
    [R`Írd le az eseményteret`, R`<p>Mi egy kimenetel? Számít-e a sorrend? Például két kockánál rendezett pár, ezért 36 eset van. Írd fel az összes eset számát.</p>`],
    [R`Ellenőrizd, egyformán valószínűek-e`, R`<p>Csak ekkor használható a „kedvező per összes”. Ha nem egyformák, válts finomabb eseménytérre (pl. összeg helyett rendezett párok).</p>`],
    [R`Döntsd el, egyszerűbb-e a komplementer`, R`<p>„Legalább egy”, „nem mind egyforma” jellegű kérdéseknél általában igen: $P(A)=1-P(\overline A)$.</p>`],
    [R`Számold meg a kedvező eseteket`, R`<p>Kombinatorikával: sorrendnél szorzás vagy variáció, kiválasztásnál kombináció. Geometriai modellnél hosszat vagy területet számolj.</p>`],
    [R`Kombináld az eseményeket`, R`<p>Kizáró esetek: összeadás. Független lépések: szorzás. „Vagy”: $P(A)+P(B)-P(AB)$. Feltételes: $\frac{P(AB)}{P(B)}$.</p>`],
    [R`Ellenőrizz`, R`<p>Az eredmény 0 és 1 közé esik? Reális a nagysága? Ha lehet, számold ki másik úton is (pl. komplementerrel vagy egy kisebb esetre kézzel).</p>`]
  ],
  exMeta: [
    { goal: R`Két valószínűség: összeg 7, illetve legalább egy hatos.`, data: R`Két megkülönböztethető kocka; az eseménytér rendezett párokból áll: $6\cdot6=36$ eset.`, why: R`Rendezett párokkal minden eset egyformán valószínű, így a klasszikus modell használható; a „legalább egy” miatt a második résznél a komplementer a rövidebb út.`, check: R`Közvetlen számolással: „legalább egy hatos” = első hatos (6 eset) + második hatos (6 eset) − mindkettő (1 eset) $=11$ eset ✓.` },
    { goal: R`Annak valószínűsége, hogy a 3 kihúzott golyó közül pontosan 2 piros.`, data: R`5 piros, 7 kék, összesen 12; 3-at húzunk visszatevés nélkül. A sorrend nem számít, ezért kombinációval számolunk.`, why: R`Visszatevés nélkül és sorrend nélkül minden 3 elemű részhalmaz egyformán valószínű, így a kedvező és az összes részhalmazt számoljuk meg.`, check: R`A lehetséges piros-darabszámok valószínűségei: $\frac{35}{220}$ (0), $\frac{105}{220}$ (1), $\frac{70}{220}$ (2), $\frac{10}{220}$ (3); összegük $\frac{220}{220}=1$ ✓.` },
    { goal: R`Annak valószínűsége, hogy a kiválasztott pont a középponttól legfeljebb 1 egységre esik.`, data: R`A négyzet területe $2^2=4$; a kedvező pontok az 1 sugarú körlapot alkotják, területe $1^2\pi=\pi$.`, why: R`A pontot „véletlenszerűen” választjuk egy síkidomból, ezért a valószínűség a területek aránya.`, check: R`$\frac\pi4\approx0{,}785$ 0 és 1 közé esik, és a kör tényleg kitölti a négyzet nagy részét ✓.` },
    { goal: R`$P(\text{mindkettő fiú}\mid\text{legalább egy fiú})$.`, data: R`Négy egyformán valószínű eset: FF, FL, LF, LL. $P(A\mid B)=\frac{P(AB)}{P(B)}$.`, why: R`A „tudjuk, hogy legalább az egyik fiú” mondat feltételt ad: az eseményteret a $B$-be tartozó esetekre szűkítjük.`, check: R`A szűkített eseménytér 3 egyformán valószínű esetéből (FF, FL, LF) 1 kedvező: $\frac13$ ✓.` },
    { goal: R`A nyeremény várható értéke, és ebből annak eldöntése, megéri-e a játék.`, data: R`Nyeremény: 900 Ft ($p=\frac16$), 300 Ft ($p=\frac16$), 0 Ft ($p=\frac46$); a részvétel 200 Ft.`, why: R`A „hosszú távon megéri-e” kérdésre a várható érték felel: ez az átlagos nyeremény sok játék után.`, check: R`A valószínűségek összege $\frac16+\frac16+\frac46=1$ ✓.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Két esemény uniója",
      q: R`Egy 30 fős osztályban 18-an tanulnak angolt, 12-en németet, és 5-en mindkettőt. Véletlenszerűen kiválasztunk egy tanulót. Mi a valószínűsége, hogy tanul angolt vagy németet? Függetlenek-e az „angolt tanul” és a „németet tanul” események?`,
      goal: R`$P(A+B)$, valamint annak eldöntése, hogy $P(AB)=P(A)P(B)$ teljesül-e.`,
      data: R`$P(A)=\frac{18}{30}$, $P(B)=\frac{12}{30}$, $P(AB)=\frac{5}{30}$. Általános összegszabály: $P(A+B)=P(A)+P(B)-P(AB)$.`,
      why: R`A két esemény nem kizáró (van, aki mindkettőt tanulja), ezért a sima összeadás kétszer számolná az 5 tanulót.`,
      steps: [R`$P(A+B)=\frac{18}{30}+\frac{12}{30}-\frac5{30}=\frac{25}{30}=\frac56$.`, R`Függetlenség: $P(A)\cdot P(B)=\frac{18}{30}\cdot\frac{12}{30}=\frac{216}{900}=0{,}24$.`, R`$P(AB)=\frac5{30}\approx0{,}167$. Mivel $0{,}167\ne0{,}24$, az események nem függetlenek.`],
      check: R`Halmazábrával: csak angol 13, csak német 7, mindkettő 5, egyik sem 5; $13+7+5+5=30$ ✓, és $13+7+5=25$ kedvező ✓.`,
      ans: R`$\frac56$; az események nem függetlenek.` }
  ],
  mistakeWhy: [
    [R`Két kockánál a 2-es összeg csak egyféleképpen jön ki, a 7-es hatféleképpen – ezek az „esetek” nem egyformán valószínűek.`, R`Mindig olyan eseményteret válassz, amelyben minden kimenetel egyformán valószínű (pl. rendezett párok).`],
    [R`Kizáró eseményeknél az egyik bekövetkezése kizárja a másikat, tehát erős függés van köztük; függetlenségnél az egyik nem befolyásolja a másikat.`, R`Kizáró: $P(AB)=0$. Független: $P(AB)=P(A)P(B)$. Ellenőrizd a definícióval, ne ránézésre dönts.`],
    [R`$P(A\mid B)$ a $B$-ben bekövetkező esetek közül nézi $A$-t, $P(B\mid A)$ fordítva; a kettő általában más szám.`, R`Írd le szavakkal: „mi a valószínűsége, hogy …, ha tudjuk, hogy …” – a „ha tudjuk” rész a nevezőbe kerül.`],
    [R`Visszatevés nélkül az összetétel minden húzás után változik, így a valószínűségek sem állandók.`, R`Visszatevés nélküli húzásnál kombinációkkal (hipergeometriai modell) számolj.`]
  ],
  sumTable: [[R`egyforma esetek`, R`$\frac{\text{kedvező}}{\text{összes}}$`, R`ellenőrizd az egyformaságot`], [R`„legalább egy”`, R`$1-P(\text{egy sem})$`, R`–`], [R`„vagy”`, R`$P(A)+P(B)-P(AB)$`, R`kizárónál $P(AB)=0$`], [R`független lépések`, R`$P(A)\cdot P(B)$`, R`visszatevéses húzás`], [R`„ha tudjuk, hogy”`, R`$\frac{P(AB)}{P(B)}$`, R`$P(B)>0$`], [R`„megéri-e”`, R`$\sum x_ip_i$`, R`$\sum p_i=1$`]],
  pMeta: [
    { t: 3, pts: 3, hints: [R`Egy dobásnál a „nem hatos” valószínűsége $\frac56$; a dobások függetlenek.`], diag: [[R`Nem jutott eszembe a komplementer.`, "modszer"], [R`A négy dobás valószínűségét összeadtam szorzás helyett.`, "hibak"]] },
    { t: 5, pts: 4, hints: [R`$\binom{18}4=3060$ és $\binom{30}4=27\,405$.`], diag: [[R`Nem tudtam, hogyan számoljam a kiválasztásokat.`, "fogalmak"], [R`Nem a komplementerrel számoltam, és elakadtam.`, "modszer"], [R`Kombinációt rosszul számoltam.`, "hibak"]] },
    { t: 4, pts: 3, hints: [R`Rajzold le a pálcát mint egy 0-tól 100-ig tartó szakaszt, és jelöld be a jó törési helyeket.`], diag: [[R`Nem ismertem fel, hogy geometriai valószínűség.`, "modszer"], [R`Csak az egyik oldali kedvező szakaszt vettem.`, "peldak"]] },
    { t: 8, pts: 6, hints: [R`Rajzolj valószínűségi fát: beteg/egészséges, majd pozitív/negatív.`], diag: [[R`Nem tudtam, mi a feltételes valószínűség.`, "fogalmak"], [R`A „pozitív” teljes valószínűségét rosszul számoltam.`, "peldak"], [R`$P(A\mid B)$-t és $P(B\mid A)$-t összekevertem.`, "hibak"]] }
  ],
  pAdd: [
    { lvl: 2, t: 4, pts: 3, q: R`Egy 10 cm oldalú, négyzet alakú céltáblára dobunk; a találat helye a táblán egyenletesen véletlen. A tábla közepén egy 4 cm sugarú kör van. Mi a valószínűsége, hogy a körbe találunk?`,
      hints: [R`Geometriai valószínűség: a két terület aránya.`, R`A kör területe $4^2\pi=16\pi$, a négyzeté $100$.`],
      sol: R`$P=\frac{16\pi}{100}\approx0{,}503$. Ellenőrzés: a kör átmérője 8 cm < 10 cm, tehát belefér a táblába, és a valószínűség 0 és 1 közé esik ✓.`,
      diag: [[R`Nem tudtam, mi a geometriai valószínűség.`, "fogalmak"], [R`A kör területét rosszul számoltam.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Egy dobozban 3 piros és 2 fehér golyó van. Visszatevés nélkül addig húzunk, amíg pirosat nem húzunk. Add meg a húzások számának eloszlását és várható értékét!`,
      hints: [R`Legfeljebb hány húzás kell? (Csak 2 fehér golyó van.)`, R`$P(X=2)=P(\text{1. fehér})\cdot P(\text{2. piros}\mid\text{1. fehér})=\frac25\cdot\frac34$.`, R`$E(X)=1\cdot P(X=1)+2\cdot P(X=2)+3\cdot P(X=3)$.`],
      sol: R`$X$ értékei 1, 2, 3. $P(X=1)=\frac35$. $P(X=2)=\frac25\cdot\frac34=\frac3{10}$. $P(X=3)=\frac25\cdot\frac14\cdot1=\frac1{10}$. Ellenőrzés: $\frac6{10}+\frac3{10}+\frac1{10}=1$ ✓. Várható érték: $E(X)=1\cdot\frac35+2\cdot\frac3{10}+3\cdot\frac1{10}=0{,}6+0{,}6+0{,}3=1{,}5$.`,
      diag: [[R`Nem láttam, hogy legfeljebb 3 húzás kell.`, "peldak"], [R`A második húzásnál nem vettem figyelembe, hogy kevesebb golyó maradt.`, "hibak"], [R`Nem tudom, hogyan kell várható értéket számolni.`, "fogalmak"]] }
  ]
},

"eloszlasok": {
  learn: {
    aims: [R`felismerni, mikor binomiális (visszatevéses, független ismétléses) és mikor hipergeometriai (visszatevés nélküli) a modell;`, R`megérteni, honnan jön a $\binom nk$ és a $p^k(1-p)^{n-k}$ szorzat a binomiális képletben;`, R`megérteni, mit számolnak a kombinációk a hipergeometriai képletben;`, R`„pontosan”, „legfeljebb”, „legalább” típusú valószínűségeket kiszámolni;`, R`kiszámolni és értelmezni a várható értéket ($np$, illetve $n\frac MN$).`],
    exam: R`Emelt szinten szinte minden évben van olyan feladat, amelyben ismételt kísérletek vagy húzások valószínűségét kell kiszámolni. A pontok egy részét azért kapod, hogy megnevezed és indokolod a modellt (visszatevéses vagy sem), és felírod a képletet a konkrét számokkal.`
  },
  plain: R`<p>Mindkét eloszlás ugyanarra a kérdésre felel: <strong>ha többször próbálkozunk (vagy több elemet húzunk), mennyi a valószínűsége, hogy pontosan $k$ „siker” lesz?</strong></p><p>A különbség az, hogy a próbálkozások függetlenek-e. Ha minden próbálkozásnál ugyanaz a siker esélye (kosárdobás, kockadobás, visszatevéses húzás), akkor <strong>binomiális</strong> eloszlásról beszélünk. Ha egy véges dobozból húzunk, és a kihúzott elemet nem tesszük vissza, akkor minden húzás megváltoztatja a doboz összetételét – ez a <strong>hipergeometriai</strong> eloszlás.</p><p>A <strong>várható érték</strong> azt mondja meg, hány siker jön ki átlagosan, ha a kísérletsorozatot nagyon sokszor megismételjük. Nem kell, hogy ez az érték egyetlen kísérletsorozatban pontosan kijöjjön.</p>`,
  notation: [[R`$n$`, R`a kísérletek (dobások, húzások) száma`], [R`$k$`, R`a sikerek száma, amelynek a valószínűségét keressük ($0\le k\le n$)`], [R`$p$`, R`egy kísérletben a siker valószínűsége (binomiális modell)`], [R`$1-p$`, R`egy kísérletben a kudarc valószínűsége`], [R`$X$`, R`valószínűségi változó: a sikerek száma; $P(X=k)$ annak valószínűsége, hogy éppen $k$ siker lesz`], [R`$\binom nk$`, R`„$n$ alatt a $k$”: ahányféleképpen $n$ elemből $k$-t kiválaszthatunk, $\binom nk=\frac{n!}{k!\,(n-k)!}$`], [R`$N$, $M$`, R`hipergeometriai modellben: a dobozban lévő összes elem, illetve ebből a „jó” elemek száma`], [R`$E(X)$`, R`várható érték: binomiálisnál $np$, hipergeometriainál $n\cdot\frac MN$`]],
  choose: [
    [R`ugyanaz a kísérlet ismétlődik, egymástól függetlenül (dobás, lövés, kérdések tippelése)`, R`binomiális: $P(X=k)=\binom nk p^k(1-p)^{n-k}$`, R`a siker valószínűsége minden kísérletben ugyanaz a $p$`],
    [R`húzás <strong>visszatevéssel</strong>`, R`binomiális, $p=\frac MN$`, R`minden húzás előtt ugyanaz a doboz`],
    [R`húzás <strong>visszatevés nélkül</strong> egy véges dobozból (lottó, kártya, küldöttség)`, R`hipergeometriai: $P(X=k)=\frac{\binom Mk\binom{N-M}{n-k}}{\binom Nn}$`, R`a húzás sorrendje nem számít`],
    [R`nagyon nagy készletből kevés elemet választunk`, R`a hipergeometriai jól közelíthető binomiálissal, $p=\frac MN$`, R`csak ha a feladat megengedi a közelítést`],
    [R`„legalább egy”`, R`$1-P(X=0)$`, R`mindkét modellben`],
    [R`„legfeljebb $k$”, „legalább $k$”`, R`több tag összege, vagy a komplementer tagjainak összege`, R`válaszd a kevesebb tagot`]
  ],
  notWhen: [R`A binomiális képlet nem jó, ha a kísérletek nem függetlenek, vagy a siker valószínűsége közben változik (visszatevés nélküli húzás).`, R`A hipergeometriai képlet nem jó, ha visszatesszük az elemeket, vagy ha végtelen sok (folytonosan ismételhető) kísérletről van szó.`],
  steps: [
    [R`Döntsd el a modellt, és írd le az indoklást`, R`<p>Kérdezd meg: változik-e a siker valószínűsége a kísérletek során? Ha nem (független ismétlés, visszatevés): binomiális. Ha igen (visszatevés nélküli húzás véges dobozból): hipergeometriai. Az érettségin ezt egy mondattal le is kell írni.</p>`],
    [R`Azonosítsd a paramétereket`, R`<p>Binomiálisnál $n$ és $p$. Hipergeometriainál $N$ (összes elem), $M$ (jó elemek), $n$ (húzások). Mindkettőnél: mi számít „sikernek”, és hány sikert kérdeznek ($k$)?</p>`],
    [R`Fordítsd le a kérdést $X$ értékeire`, R`<p>„Pontosan 3” → $P(X=3)$. „Legfeljebb 2” → $P(X=0)+P(X=1)+P(X=2)$. „Legalább 1” → $1-P(X=0)$. „Legalább 2” → $1-P(X=0)-P(X=1)$, ha ez rövidebb.</p>`],
    [R`Írd fel a képletet a konkrét számokkal`, R`<p>Binomiális: $\binom nk$ adja, hányféle sorrendben jöhet ki a $k$ siker, $p^k$ a sikerek, $(1-p)^{n-k}$ a kudarcok valószínűsége. Hipergeometriai: a számláló megszámolja a kedvező kiválasztásokat, a nevező az összeset.</p>`],
    [R`Számolj, és kerekíts a végén`, R`<p>A binomiális együtthatót és a hatványokat külön számold ki, és csak a végeredményt kerekítsd (3-4 tizedesjegyre).</p>`],
    [R`Ellenőrizz és értelmezz`, R`<p>A valószínűség 0 és 1 közé esik? Kis esetben az összes $k$ valószínűsége kiadja az 1-et? A várható érték ($np$ vagy $n\frac MN$) közelében vannak a legvalószínűbb értékek?</p>`]
  ],
  exMeta: [
    { goal: R`(1) Annak valószínűsége, hogy 10 dobásból pontosan 3 sikerül. (2) A sikeres dobások várható száma.`,
      data: R`Egy dobás sikerének valószínűsége $p=0{,}3$, a kudarcé $1-p=0{,}7$. A dobások száma $n=10$, a kérdezett sikerszám $k=3$.`,
      why: R`A kosaras minden dobásnál ugyanakkora (30%) eséllyel talál, és a dobások nem befolyásolják egymást. Ez független kísérletek ismétlése, tehát a sikerek száma binomiális eloszlású.`,
      steps: [
        R`<strong>Egy konkrét sorrend valószínűsége.</strong> Nézzük például azt, hogy az első 3 dobás sikerül, a többi 7 nem: S S S K K K K K K K. A függetlenség miatt a valószínűségek összeszorozhatók: $$0{,}3\cdot0{,}3\cdot0{,}3\cdot0{,}7\cdot\ldots\cdot0{,}7=0{,}3^3\cdot0{,}7^7.$$ A 3 sikeres dobás $0{,}3^3$-t, a <strong>maradék 7 dobás</strong> (amelyek mind sikertelenek, hiszen pontosan 3 siker kell) $0{,}7^7$-t ad.`,
        R`<strong>Hány ilyen sorrend van?</strong> A 3 sikeres dobás bármelyik 3 helyen lehet a 10 közül (pl. S K S K K S K K K K is jó). A 10 dobás sorszámai közül 3-at kell kiválasztanunk a sikereknek; a sorrend a kiválasztáson belül nem számít. Ez $$\binom{10}{3}=\frac{10\cdot9\cdot8}{3\cdot2\cdot1}=120$$ lehetőség. Minden ilyen sorrend valószínűsége ugyanaz, $0{,}3^3\cdot0{,}7^7$, mert csak a tényezők sorrendje más.`,
        R`<strong>Összeadjuk a 120 egyforma tagot</strong> (ezek kizáró esetek): $$P(X=3)=\binom{10}{3}\cdot0{,}3^3\cdot0{,}7^7.$$`,
        R`<strong>Kiszámoljuk a tényezőket.</strong> $0{,}3^3=0{,}027$; $0{,}7^7=0{,}0823543$ (számológéppel: $0{,}7$, majd $x^y$, 7). Így $$P(X=3)=120\cdot0{,}027\cdot0{,}0823543=3{,}24\cdot0{,}0823543\approx0{,}2668.$$ Csak a végén kerekítünk: $\approx0{,}267$, azaz kb. 26,7%.`,
        R`<strong>Várható érték.</strong> Binomiális eloszlásnál $E(X)=np=10\cdot0{,}3=3$. Ez azt jelenti, hogy ha a kosaras nagyon sok 10-es sorozatot dob, akkor sorozatonként átlagosan 3 találata lesz. Egy konkrét sorozatban lehet több vagy kevesebb is – a 3 találat valószínűsége is csak kb. 27%.`
      ],
      check: R`Az eredmény 0 és 1 közé esik. A $k=3$ a várható érték, ezért ennek kell a legvalószínűbbnek lennie: valóban $P(X=2)\approx0{,}233$ és $P(X=4)\approx0{,}200$ is kisebb. (Kipróbálhatod a Tananyag ábráján is: $n=10$, $p=0{,}3$.)`,
      ans: R`$P(X=3)=\binom{10}3\cdot0{,}3^3\cdot0{,}7^7\approx0{,}267$; átlagosan 3 sikeres dobás várható.` },
    { goal: R`Annak valószínűsége, hogy az 5 megjátszott számból pontosan 2 lesz a kihúzottak között.`,
      data: R`$N=90$ szám, ebből $M=5$-öt húznak ki („jó” számok), a többi $N-M=85$ „rossz”. A szelvényen $n=5$ szám van, a kérdés $k=2$ találat.`,
      why: R`A lottóhúzás visszatevés nélküli (egy szám csak egyszer jöhet ki), és a sorrend nem számít. Ezért a hipergeometriai modellt használjuk: a kedvező kiválasztásokat osztjuk az összes kiválasztással.`,
      steps: [
        R`<strong>Összes eset.</strong> A 90 számból 5-öt $\binom{90}{5}=43\,949\,268$-féleképpen lehet kiválasztani. Mind egyformán valószínű.`,
        R`<strong>A 2 találat helye.</strong> A megjátszott 5 számból 2-nek kell a kihúzottak közül valónak lennie. Hogy melyik 2 kihúzott számot találjuk el, az $\binom{5}{2}=10$-féle lehet.`,
        R`<strong>A 3 nem talált szám.</strong> A szelvény másik 3 száma a 85 ki nem húzott szám közül való: $\binom{85}{3}=\frac{85\cdot84\cdot83}{6}=98\,770$-féle lehet.`,
        R`<strong>Kedvező esetek.</strong> A két választás függetlenül kombinálható, ezért szorzunk: $10\cdot98\,770=987\,700$.`,
        R`<strong>Valószínűség.</strong> $$P(X=2)=\frac{\binom52\binom{85}3}{\binom{90}5}=\frac{987\,700}{43\,949\,268}\approx0{,}0225.$$`
      ],
      check: R`A számláló két kiválasztásában a „felső” számok összege $5+85=90=N$, az „alsó” számoké $2+3=5=n$ – ez a hipergeometriai képlet szerkezeti ellenőrzése. A 0 találat ($\approx0{,}746$) és az 1 találat ($\approx0{,}230$) után a 2 találat már ritka, ami a lottónál várható.`,
      ans: R`Kb. 2,25%.` },
    { goal: R`A „pontosan egy piros” valószínűsége kétféle húzási módnál.`,
      data: R`4 piros, 6 fehér, $N=10$; $n=3$ húzás; siker: piros, $k=1$. Visszatevéssel $p=\frac4{10}=0{,}4$.`,
      why: R`A feladat éppen a két modell különbségét mutatja: (a) visszatevéssel a húzások függetlenek → binomiális; (b) visszatevés nélkül → hipergeometriai.`,
      steps: [
        R`(a) A piros helye a 3 húzás közül $\binom31=3$-féle lehet; a piros valószínűsége 0,4, a két fehéré $0{,}6^2$: $$P=\binom31\cdot0{,}4\cdot0{,}6^2=3\cdot0{,}4\cdot0{,}36=0{,}432.$$`,
        R`(b) A 4 pirosból 1-et $\binom41=4$-féleképpen, a 6 fehérből 2-t $\binom62=15$-féleképpen választhatunk; az összes 3 elemű kiválasztás $\binom{10}3=120$: $$P=\frac{\binom41\binom62}{\binom{10}3}=\frac{4\cdot15}{120}=0{,}5.$$`
      ],
      check: R`A várható pirosszám mindkét esetben $3\cdot0{,}4=1{,}2$; a különbség az eloszlás alakjában van. Visszatevés nélkül kevésbé szórnak az eredmények, ezért nagyobb a várható értékhez közeli $k=1$ valószínűsége ✓.`,
      ans: R`(a) $0{,}432$; (b) $0{,}5$.` }
  ],
  exAdd: [
    { lvl: "kozep", title: "Küldöttség – mit számolnak a kombinációk?",
      q: R`Egy 20 fős osztályban 8 lány és 12 fiú van. Sorsolással 5 fős küldöttséget választanak. Mi a valószínűsége, hogy a küldöttségben pontosan 2 lány lesz? És annak, hogy legalább egy lány lesz? Hány lány várható a küldöttségben?`,
      goal: R`$P(X=2)$ és $P(X\ge1)$, ahol $X$ a küldöttségbe került lányok száma; valamint $E(X)$.`,
      data: R`$N=20$, „jó” elem (lány) $M=8$, többi $N-M=12$; kiválasztunk $n=5$ főt; a sorrend nem számít, egy ember csak egyszer kerülhet be.`,
      why: R`Egy embert nem lehet kétszer kisorsolni, tehát visszatevés nélküli kiválasztás: hipergeometriai modell. A „legalább egy” miatt a második résznél a komplementert használjuk.`,
      steps: [
        R`<strong>Összes küldöttség:</strong> 20 emberből 5-öt $\binom{20}5=15\,504$-féleképpen választhatunk.`,
        R`<strong>Kedvező küldöttség:</strong> a 8 lányból 2-t $\binom82=28$-féleképpen, és <em>emellé</em> a 12 fiúból a maradék 3 helyre 3-at $\binom{12}3=220$-féleképpen. Minden lánypárhoz bármelyik fiúhármas társítható, ezért szorzunk: $28\cdot220=6160$.`,
        R`$P(X=2)=\dfrac{\binom82\binom{12}3}{\binom{20}5}=\dfrac{6160}{15\,504}\approx0{,}397$.`,
        R`<strong>Legalább egy lány</strong> = nem csupa fiú. Csupa fiú: $\binom{12}5=792$ küldöttség, így $$P(X\ge1)=1-\frac{792}{15\,504}\approx1-0{,}051=0{,}949.$$`,
        R`<strong>Várható érték:</strong> $E(X)=n\cdot\frac MN=5\cdot\frac8{20}=2$. Átlagosan 2 lány kerül a küldöttségbe – annyi, amennyi az osztálybeli arányukból ($40\%$) következik.`
      ],
      check: R`A számlálóban $8+12=20$ és $2+3=5$ ✓. A legvalószínűbb lányszámnak a várható érték (2) közelében kell lennie – a 0,397 valóban nagy érték.`,
      ans: R`$P(X=2)\approx0{,}397$; $P(X\ge1)\approx0{,}949$; átlagosan 2 lány várható.` }
  ],
  mistakeWhy: [
    [R`Visszatevés nélkül minden húzás után változik a doboz összetétele, így a siker valószínűsége nem állandó $p$ – a binomiális képlet feltétele nem teljesül.`, R`Mindig írd le: „visszatevés nélkül → hipergeometriai” vagy „független ismétlés → binomiális”.`],
    [R`$p^k(1-p)^{n-k}$ csak <em>egy</em> konkrét sorrend valószínűsége; a sikerek sokféle helyen lehetnek.`, R`Kérdezd meg: hány helyre kerülhet a $k$ siker az $n$ közül? Ez $\binom nk$, ezzel szorozni kell.`],
    [R`„Legalább 2” azt jelenti: 2 vagy 3 vagy … vagy $n$; egyetlen tag ennek csak egy része.`, R`Fordítsd le $X$ értékeire, és ha sok tag lenne, használd a komplementert: $1-P(X=0)-P(X=1)$.`]
  ],
  mistakesAdd: [[R`A hipergeometriai képlet számlálójában összeadod a két kombinációt szorzás helyett.`, R`A lányok és a fiúk kiválasztása egyszerre történik: minden lányválasztáshoz bármelyik fiúválasztás társulhat, ezért a lehetőségek száma szorzat.`, R`Gondolj az „és” szóra: lányokat választok <em>és</em> fiúkat → szorzás.`], [R`A várható értéket egész számra kerekíted, vagy azt hiszed, hogy mindig pontosan ennyi siker lesz.`, R`A várható érték sok ismétlés átlaga; lehet tört is (pl. $np=2{,}5$), és egy konkrét sorozatban eltérhet tőle.`, R`Úgy fogalmazz: „átlagosan … siker várható”.`]],
  sumTable: [[R`független ismétlés, visszatevés`, R`binomiális: $\binom nk p^k(1-p)^{n-k}$`, R`állandó $p$`], [R`visszatevés nélküli húzás`, R`hipergeometriai: $\frac{\binom Mk\binom{N-M}{n-k}}{\binom Nn}$`, R`véges doboz`], [R`„legalább egy”`, R`$1-P(X=0)$`, R`–`], [R`várható érték`, R`$np$, illetve $n\frac MN$`, R`átlagos érték`]],
  pMeta: [
    { t: 3, pts: 3, hints: [R`$\binom63=20$, és minden 6 hosszú fej–írás sorozat valószínűsége $\left(\frac12\right)^6=\frac1{64}$.`], diag: [[R`Nem ismertem fel a binomiális modellt.`, "modszer"], [R`Kihagytam a binomiális együtthatót.`, "hibak"], [R`Nem értem, honnan jön a $\binom nk$.`, "peldak", R`Az 1. példa 2. lépése magyarázza`]] },
    { t: 6, pts: 5, hints: [R`$n=20$, $p=0{,}05$; $P(X=1)=\binom{20}1\cdot0{,}05\cdot0{,}95^{19}$.`], diag: [[R`A „legfeljebb 1”-et csak egy taggal számoltam.`, "hibak"], [R`Nem tudtam a paramétereket ($n$, $p$).`, "modszer"], [R`A hatványokat rosszul számoltam ki.`, "peldak"]] },
    { t: 8, pts: 6, hints: [R`$P(X=0)=\frac{\binom80\binom{24}4}{\binom{32}4}$, $P(X=1)=\frac{\binom81\binom{24}3}{\binom{32}4}$.`], diag: [[R`Binomiálissal számoltam, pedig nincs visszatevés.`, "hibak"], [R`Nem tudtam, mit jelentenek a kombinációk.`, "peldak", R`Nézd meg a küldöttség példát`], [R`Nem jutott eszembe a komplementer.`, "modszer"]] }
  ],
  pAdd: [
    { lvl: 2, t: 7, pts: 5, q: R`Egy 8 kérdéses tesztben minden kérdésnél 4 válasz közül pontosan egy jó. Valaki mindegyik kérdésnél véletlenszerűen tippel. Mi a valószínűsége, hogy legalább 6 jó válasza lesz? Hány jó válasz várható?`,
      hints: [R`Független tippek: binomiális, $n=8$, $p=\frac14$.`, R`„Legalább 6”: $P(X=6)+P(X=7)+P(X=8)$.`, R`$P(X=6)=\binom86\left(\frac14\right)^6\left(\frac34\right)^2=28\cdot\frac{9}{4^8}$.`],
      sol: R`Binomiális modell, $n=8$, $p=\frac14$, $1-p=\frac34$. Közös nevező $4^8=65\,536$. $P(X=6)=\binom86\cdot\frac{3^2}{4^8}=\frac{28\cdot9}{65\,536}=\frac{252}{65\,536}$; $P(X=7)=\binom87\cdot\frac{3}{4^8}=\frac{24}{65\,536}$; $P(X=8)=\frac1{65\,536}$. Összesen $\frac{277}{65\,536}\approx0{,}0042$, azaz kb. 0,4%. Várható érték: $np=8\cdot\frac14=2$ jó válasz.`,
      diag: [[R`Nem tudtam, hogy a „legalább 6” több tagot jelent.`, "modszer"], [R`A hatványokat nem jól párosítottam ($p^k$ és $(1-p)^{n-k}$).`, "peldak"], [R`Elfelejtettem a $\binom nk$ szorzót.`, "hibak"]] },
    { lvl: 3, t: 8, pts: 6, q: R`Egy 1000 darabos szállítmányban 50 hibás termék van. Véletlenszerűen kiválasztunk 10 terméket (visszatevés nélkül). (a) Mi a valószínűsége, hogy egyik sem hibás? (b) Számold ki ugyanezt binomiális közelítéssel is, és hasonlítsd össze! (c) Hány hibás termék várható a mintában?`,
      hints: [R`(a) Hipergeometriai: $\frac{\binom{950}{10}}{\binom{1000}{10}}$ – írd fel szorzatként: $\frac{950}{1000}\cdot\frac{949}{999}\cdot\ldots\cdot\frac{941}{991}$.`, R`(b) $p=\frac{50}{1000}=0{,}05$, $P(X=0)=0{,}95^{10}$.`],
      sol: R`(a) $P=\frac{\binom{950}{10}}{\binom{1000}{10}}=\frac{950}{1000}\cdot\frac{949}{999}\cdots\frac{941}{991}\approx0{,}5973$. (b) $0{,}95^{10}\approx0{,}5987$. A két érték csak a harmadik tizedesjegyben tér el, mert a minta (10) a sokasághoz (1000) képest kicsi: egy-egy húzás alig változtat az arányon. (c) $E(X)=n\cdot\frac MN=10\cdot\frac{50}{1000}=0{,}5$ – átlagosan fél hibás termék, azaz két mintából átlagosan egyben lesz egy.`,
      diag: [[R`Nem tudtam a hipergeometriai képletet kiszámolni nagy számokkal.`, "peldak"], [R`Nem értem, miért lehet közelíteni binomiálissal.`, "modszer"], [R`A várható érték nem egész, és ez összezavart.`, "hibak"]] }
  ],
  selfAdd: [[R`Mit jelent a binomiális képletben a $\binom nk$ tényező?`, R`Ahányféleképpen a $k$ sikeres kísérlet helye kiválasztható az $n$ kísérlet közül. Mindegyik sorrend valószínűsége $p^k(1-p)^{n-k}$.`], [R`Mit számol a $\binom Mk\binom{N-M}{n-k}$ szorzat?`, R`A kedvező kiválasztásokat: $k$ jó elemet az $M$ jó közül és $n-k$ rosszat az $N-M$ rossz közül; minden párosítás egy-egy kedvező eset.`]]
}

});
})();

