# Tényőrző napló: magyar leckék (4. fázis, tartalom)

A 4. fázis tartalmi átdolgozásának naplója (REDESIGN-PROMPT §6.2, CONTRACT §2). Leckénként felsorolja, mi került ki ismétlésként, mi olvadt össze, mi költözött át, és hol él tovább minden törölt tény. Évszám, név, cím és meghatározás nem változott; javítás csak igazolt hibára, forrással.

**Szabályok, amelyekhez tartottam magam**

- A `summary` mindenhol üres lista; egyedi tényei a `oneMinute`-ba vagy a Tananyag mezőibe kerültek.
- A Lényegben az `overview.examUse` marad; az ugyanazt mondó „Érettségin ez kell” callout kikerül.
- A „Gyakori hiba” callout és a vele egyező `mistakes` elem közül egy marad. A `validate.mjs` 2–4 calloutot kér; ahol a callout nem törölhető, a `mistakes` elem került ki (a hiányzó részletét a calloutba írtam).
- A memoriter szövege egyszer szerepel az Így csináldban: a memoriter calloutban. A `method` memoriter-javaslata és a példák megoldása nem másolja újra. *(Visszavonva a koordinátori átnézés után: a kidolgozott példák és a `method` kivett idézetei visszaálltak, mert a felület egyszerre egy szakaszt mutat. A sablonteszt csak a szó szerint azonos teljes egységet tiltja.)*
- Index szerint mentett tömb (`check.quick`, `check.tasks`, `cards`) sorrendje és darabszáma nem változott; legfeljebb egy `explain` rövidült saját mondattá. *(Frissítve: a rövidített `explain`-ek visszaálltak az eredeti szövegre.)*
- A „3 fölötti egyedi példa → `extra: true`” szabály: egyik leckében sincs 3-nál több kidolgozott példa (mind a 47-ben pontosan 3), ezért nem kellett alkalmazni.
- Ellenőrzés kötegenként: `scripts/facts`-szerű összevetés (a git HEAD és a munkapéldány évszámai, *címei*, **kiemelései** és tulajdonnevei leckénként); minden eltűnt elemet kézzel néztem meg, a lista csak címkéket és toldalékos alakokat tartalmazott (pl. „Érettségin”, „Jegyezd”), tényt nem.

**Mérés.** Az 1. köteg idején az `audit-clutter` a munkakönyvtár tükörpéldányán futott (a régi felület, a közös modul eltérése miatt). A 0b4cecd-re tekert munkakönyvtárban (új, hatszakaszos magyar felület) már közvetlenül fut a teljes build és a `check-template.mjs --only magyar`. Az új felületen az `audit-clutter` a magyar leckékben a kiinduló állapotban is csak 2 ismétlődő egységet talál (két szándékos versrefrén: *Őrizem a szemed*, *Szózat*), így a tartalmi ismétlést mezőszinten is mérem: a lecke mezőiben a közel azonos mondatpárok száma (Jaccard ≥ 0,5 vagy tartalmazás ≥ 0,8, az Ellenőrizd magad kérdésformái nélkül), a git HEAD és a munkapéldány között.

# 1. köteg: ir-ady … ir-drama-vilag

## ir-ady

- összevonva: `summary[0]` („Magyarság-verseiben az elmaradott ország… mély hazaszeretet áll”) → `oneMinute[1]` (a témák között: „a magyarság (az elmaradott ország ostorozása, mögötte hazaszeretet)”); a két példavers (*A magyar Ugaron*, *A Hortobágy poétája*) a Művek listán és a mű oldalán él. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” (Írásbeli I. párosítás, gondolattérkép Léda / Csinszka, versrészlet; szóbeli életmű-tétel memoriterrel) → megmarad: `overview.examUse`.
- törölve (ismétlés): `callouts` „Jegyezd meg: a szimbólum” („uralkodó kép: ugar, héja, éjszaka, kapu”; „a szimbólum többértelmű… táj – ország – lélek”) → megmarad: `method` 2. lépés, `mistakes` („A szimbólumot egyetlen jelentésre szűkíteni…”).
- törölve (ismétlés): `mistakes` „Léda és Csinszka összekeverése… Léda = Diósyné Brüll Adél, 1903–1912…; Csinszka = Boncza Berta, feleség 1915-től… (*A halottak élén*)” → megmarad: a „Gyakori hiba: Léda vagy Csinszka?” callout (ugyanaz, *Őrizem a szemed* példával), `concepts` Léda-versek / Csinszka-versek; *A halottak élén* (1918): `literature.career`, `concepts` háborús versek.
- törölve (ismétlés): `mistakes` „Az *Új versek* évszámát vagy jelentőségét elrontani → 1906: a modern magyar líra kezdete…” → megmarad: `oneMinute[0]`, `literature.career` („1906: *Új versek* – a modern magyar líra kezdete”).
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` (istenes versek) javító fele: az Isten-kép felsorolása („gyermekkori emlék, halál, remény jelképe”) → megmarad: `concepts` „istenes versek”; a mistakes-ben hivatkozás a Fogalmakra.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* törölve (ismétlés): `examples[2].solution` végéről a négysoros *Góg és Magóg…* idézet → megmarad: a „Memoriter: Góg és Magóg fia vagyok én…” callout (azonos szöveg, ugyanabban az Így csináld szakaszban).
- frissítve: a felület most egy összecsukott sorban mutatja a `literature.interpretation`-t és a `motifs`-ot, így ezek a tények látszanak. Az értelmezésből a lecke más mezőjében ismétlődő részek kikerültek (lásd az „Értelmezés” szakaszt lent); a fenti egyedi tények maradtak.

## ir-antik-biblia

- törölve (ismétlés): `summary[0]` (a bibliai műfajok: zsoltár, bölcsességirodalom, prófétai könyv, evangélium, példázat, apokalipszis) → megmarad: `concepts` „bibliai műfajok” (mind a hat benne van).
- törölve (ismétlés): `summary[1]` (a magyar irodalom újraírja az előképeket: Zrínyi, Janus Pannonius, Babits *Jónás könyve*) → megmarad: `literature.connections` (Zrínyi, Janus Pannonius, Babits *Jónás könyve* egy-egy sorban, hivatkozással), `method` 5. lépés. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb ugyanarról); a „Pénelopé → *Odüsszeia* → Homérosz → eposz” lánc: `method` 1. lépés.
- törölve (ismétlés): `callouts` „Az eposzi kellékek” (felsorolás, minta Homérosz és Vergilius) → megmarad: `concepts` „eposz és eposzi kellékek”; felidézésként `cards` (eposzi kellékek).
- összevonva: `mistakes` „Jónás történetét újszövetséginek… Babits *Jónás könyve* tehát ószövetségi történet parafrázisa” → a „Gyakori hiba: melyik szövetség?” callout (kiegészítve a Babits-mondattal).
- törölve (ismétlés): `method` vége „Feladatlapon: a bibliai történeteknél mindig ellenőrizd, melyik szövetséghez tartoznak…” → megmarad: a „Gyakori hiba: melyik szövetség?” callout és `overview.examUse` („vigyázz: Jónás története ószövetségi…”).
- rövidítve: `mistakes` (Iliász / Odüsszeia) javító fele: „Mindkettő 24 ének, hexameter.” → megmarad: `oneMinute[1]`, `concepts` „homéroszi eposzok”.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` (csattanó, refrén) javító fele: az eposzi kellékek ismételt felsorolása → megmarad: `concepts` „eposz és eposzi kellékek”; a hibában hivatkozás.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* törölve (ismétlés): `examples[2].solution` Prédikátor 1,2 idézete → megmarad: az „Idézet: a Prédikátor könyve” callout (azonos szöveg és forrás); a példában utalás rá, a 1,9 idézet marad.

## ir-arany

- törölve (ismétlés): `summary[0]` (sűrítés, kihagyás, párbeszéd, refrén; szókincs) → megmarad: `concepts` „balladai homály”, „refrén”; `mistakes` („három műnem határán… párbeszédek, sűrített konfliktus”); `method` 6. lépés (nyelv és forma); `overview.examUse` (sűrítés, párbeszédesség). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (ugyanaz, évszámmal és a 2025/2026-os feladatokkal).
- törölve (ismétlés): `callouts` „Jegyezd meg: a ballada” (három műnem határán; történelmi és lélektani típus példákkal) → megmarad: `concepts` „ballada”, „lélektani ballada”, „történelmi ballada”; `mistakes` („Arany minden balladáját »történelmi balladának«…”, „A ballada műfaját csak epikai műfajként…”).
- törölve (ismétlés): `mistakes` „Az Őszikéket Arany fiatalkori ciklusának hinni… 1877-től…” → megmarad: a „Gyakori hiba: Őszikék” callout (ugyanaz), `concepts` „Őszikék”.
- rövidítve: `literature.career` 1877: „főként a Margitszigeten” → megmarad: `concepts` „Őszikék”.
- rövidítve: `method` „Szóbeli tételnél: pályakép → téma → 2 mű → memoriter → kitekintés” → az általános felépítés megmarad: [[sz-szobeli]] („Az irodalmi felelet szerkezete”); a leckében csak az Arany-specifikus rész (2 mű részletesen, memoriter) és a hivatkozás.
- törölve (ismétlés): `method` végéről *A walesi bárdok* négysoros idézete → megmarad: a „Memoriter: A walesi bárdok” callout (azonos szöveg). A memoriter-javaslat listája marad.

## ir-babits

- áthelyezve: `summary[0]` kései ars poeticák → *Cigány a siralomházban*: `concepts` „ars poetica” (már ott volt); *Mint különös hírmondó…*: `concepts` „prófétai költőszerep” (már ott volt); *Csak posta voltál* (1932; értékőrzés, közvetítő szerep) → `concepts` „prófétai költőszerep” (új tagmondat; az évszám a lecke `check.tasks` megoldásában már szerepelt).
- áthelyezve: `summary[1]` *Timár Virgil fia* (1922) → `literature.career` (új „1922: *Timár Virgil fia* (regény)” tag); *Halálfiai* (1927) és a Dante-fordítás: `literature.career` (már ott volt).
- törölve (ismétlés): `summary[2]` (gégerák, 1938-as műtét, beszélgetőfüzetek) → megmarad: `literature.career` 1938. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (2024. május témakifejtő, 2026. október *Alkonyi prológus*, Jónás ószövetségi).
- törölve (ismétlés): `callouts` „Jegyezd meg: az ars poetica íve” (*In Horatium* → *A lírikus epilógja* → háborús versek → *Jónás könyve*, *Jónás imája*; „a változást mutasd meg”) → megmarad: `mistakes` („Az ars poeticákat egymás után felsorolni…”), `concepts` „ars poetica”, `method` vége („Esszében… mutasd meg a változást”).
- törölve (ismétlés): `mistakes` „A Jónás-történetet az Újszövetséghez sorolni… (2025. májusi feladatlap…)” → megmarad: a „Gyakori hiba: Ó- vagy Újszövetség?” callout (azonos szöveg a 2025-ös feladatlappal).
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` (fordítói munka) javító fele: a részek évszámai (*Pokol* 1913, *Purgatórium* 1920, *Paradicsom* 1923) → megmarad: `literature.career` 1913–1923.
- rövidítve: `mistakes` (*In Horatium* / *A lírikus epilógja* helye): „a *Levelek Iris koszorújából* (1909) kötetben” → megmarad: `concepts` „keretversek”, `literature.career` 1909.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* törölve (ismétlés): `examples[0].solution` *A lírikus epilógja* négysoros idézete → megmarad: a „Memoriter: A lírikus epilógja” callout (azonos szöveg).

## ir-berzsenyi-kolcsey

- összevonva: `summary[0]` (*Himnusz*: Cseke, 1823. január 22.; megjelent 1829; imádság, keretes szerkezet, bűn és bűnhődés; Erkel zenéjével 1844 nemzeti ének) → a dátumok: `literature.career` (1823. január 22.), `literature.context` (*Aurora*, 1829); imádság és keret: `concepts` „himnusz (műfaj)”, `examples[1]`; „Erkel Ferenc zenéjével (1844) nemzeti énekké vált” → `concepts` „himnusz (műfaj)” (új tagmondat).
- törölve (ismétlés): `summary[1]` (*Huszt* 1831 epigramma, cselekvésre szólít; *Vanitatum vanitas* 1823) → megmarad: `oneMinute[3]`, `literature.career` (1823, 1831), `mistakes` (*Huszt* epigramma, disztichon).
- törölve (ismétlés): `summary[2]` (felvilágosodás → reformkor; folytatójuk Vörösmarty) → megmarad: `literature.context` utolsó bekezdése, `literature.connections` (*Szózat*). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb, a 2024/2026-os feladatokkal).
- törölve (ismétlés): `callouts` „Kulcsadatok” (Berzsenyi 1776–1836, *Versei* 1813; Kölcsey 1790–1838, 1817 recenzió; *Himnusz* Cseke 1823. január 22., megjelent 1829, Erkel 1844; *Huszt* 1831 epigramma, disztichon) → megmarad: `literature.career` (minden évszám), `literature.context` (1829), a „Gyakori hiba: a Himnusz éve” callout (1844), `mistakes` és `method` 3. lépés (*Huszt*: epigramma, disztichon).
- összevonva: `mistakes` „A *Himnusz*t 1844-re datálni… először 1829-ben jelent meg (*Aurora*)… 1844 Erkel… (pályázat)” → a „Gyakori hiba: a Himnusz éve” callout (kiegészítve: „(pályázat)”); 1829, *Aurora*: `literature.context`.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` („barátok voltak”) javító fele: 1825-ös válasz és 1836-os emlékbeszéd → megmarad: `literature.career` (1825, 1836).
- törölve (ismétlés): `method` memoriter-javaslat alól a *Huszt* háromsoros idézete → megmarad: a „Memoriter: Huszt (zárás)” callout (azonos). *A közelítő tél* idézete marad (az 1. példa erre hivatkozik).

## ir-csokonai

- törölve (ismétlés): `summary[0]` (Lilla = Vajda Juliánna, 1797; *Lilla. Érzékeny dalok III könyvben* 1805; *A Reményhez* a csalódás verse) → megmarad: `literature.career` (1797, 1805), `concepts` „Lilla-ciklus”, `oneMinute[2]`.
- összevonva: `summary[1]` („pályája a magány, a szegénység és a meg nem értettség felé vezetett; *A tihanyi Ekhóhoz* a szentimentális magány-líra kiemelkedő darabja”) → `concepts` „szentimentalizmus” példája kiegészítve („*A tihanyi Ekhóhoz*: a pályája végén magányba, szegénységbe szorult, meg nem értett költő verse”). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (2025. október, *Tartózkodó kérelem*; Balassi–Csokonai összevetés).
- törölve (ismétlés): `callouts` „Kulcsadatok” (1773 Debrecen – 1805 Debrecen; 1797 Lilla; 1804 *Dorottya*; 1805 Lilla-kötet) → megmarad: `literature.career` (mind), `concepts` „komikus eposz” (1804), „Lilla-ciklus”.
- törölve (ismétlés): `mistakes` „Csokonait egyetlen stílusirányzathoz kötni… stílusszintézis…” → megmarad: a „Gyakori hiba: egy irányzat” callout (szó szerint ugyanaz); „a konkrét versszak alapján döntsd el”: `method` 3. lépés („Keresd a korstílusjegyeket – soronként!”).
- rövidítve: `mistakes` (Lilla-versek megjelenése): „ugyanekkor az *Ódák két könyvben* is” → megmarad: `literature.career` 1805.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` (Lilla valós személy): „1797 nyarán ismerte meg; kb. kilenc hónap; máshoz adták férjhez” → megmarad: `literature.career` 1797. A „komáromi kereskedő lánya” a hibában marad.
- törölve (ismétlés): `method` *A Reményhez* négysoros idézete → megmarad: a „Memoriter: A Reményhez” callout; a helyesírási megjegyzés utal rá. A *Tartózkodó kérelem* idézete marad. *(Frissítve: a helyesírási megjegyzés most önállóan megnevezi a verset és a „Főldiekkel” alakot, nem utal a calloutra.)*

## ir-drama-magyar

- törölve (ismétlés): `summary[0]` (a Tragédia 15 szín, bibliai keret, Ádám álma, a küzdés parancsa) → megmarad: `oneMinute[2]`, `concepts` „keretszínek és történeti színek”.
- törölve (ismétlés): `summary[1]` (drámaelemzés sorrendje: kor és színház → műfaj → szereplők → konfliktus → szerkezet → részlet → mai kérdés) → megmarad: `method` 1–7. lépés (ugyanez a sorrend, kifejtve). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb, 2024/2026-os példákkal).
- törölve (ismétlés): `callouts` „Kulcsévszámok” (*Bánk bán* 1814–1815, átdolgozás 1819, Kassa 1833; Tragédia 1859–1860, Nemzeti Színház 1883, Paulay Ede; *Tóték* 1964/1967) → megmarad: `literature.context` (1814, 1833, 1859–1860, 1883, Paulay), `literature.career` (1964, 1967), `concepts` „színházi cenzúra” (1819). A „1814–1815; átdolgozva 1819” a `literature.context`-be került (ott eddig csak 1814 állt).
- összevonva: `mistakes` „Az ember tragédiáját pesszimista műnek nevezed…” → a „Gyakori hiba: »pesszimista mű«” callout (kiegészítve: „A mű kérdése nyitott: a remény nem a sikerben, hanem a küzdésben van.”); az Úr szava: a memoriter callout.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` (Bánk bán bemutatása) javító fele: Pest 1839, 1848. március 15. → megmarad: `literature.context`.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` 1. lépés: a színháztörténeti adatok (1837, 1883) → megmarad: `literature.context`; a lépésben hivatkozás a Kor és irányzat részre.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* törölve (ismétlés): `examples[1].solution` „Mondottam, ember: küzdj és bízva bízzál!” idézete → megmarad: a „Memoriter: az Úr utolsó szava” callout; a példában utalás rá.

## ir-drama-vilag

- törölve (ismétlés): `summary[0]` (a drámaelemzés kulcsa: kor és színház → műfaj → szereplők → konfliktus → szerkezet → mai kérdés) → megmarad: `method` 1–7. lépés. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb, 2024–2026-os példákkal).
- törölve (ismétlés): `callouts` „Jegyezd meg” (katarzis; analitikus szerkezet: *Oidipusz király*, *Babaház*; Globe 1599; *Hamlet* Arany János 1867) → megmarad: `concepts` „katarzis”, „analitikus (retrospektív) szerkezet” (mindkét példával), `literature.context` (Globe, 1599), `literature.connections` és `mistakes` (Arany, *Hamlet*, 1867).
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve, szabály miatt: a „Tipp: a konfliktus egy mondatban” callout és a `method` 4. lépése szó szerint egyezett. A tipp nem törölhető (a `validate.mjs` legalább 2 calloutot kér, és már csak kettő maradt), ezért a `method` 4. lépése rövidült hivatkozássá („két érték ütközéseként, a mintamondat a tippben”); a tippből kikerült az *Antigoné*-példa → megmarad: `oneMinute[1]`, `concepts` „drámai konfliktus”, `examples[0]`.
- összevonva: `mistakes` „Az Antigonét úgy mutatod be, mintha Antigoné lenne a »jó«…” → a „Gyakori hiba: jó és gonosz” callout (kiegészítve: „Kreón szempontja a város rendje”).
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `check.quick[0].explain` (szó szerint a `literature.context` mondata: három szerző, három tragédia + szatírjáték) → saját rövid mondat; a tény megmarad: `literature.context`.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `check.quick[1].explain` (a mű oldalának jegyzetét másolta) → saját rövid mondat; a tény megmarad: a mű oldala (`workNotes`), `examples[0]`.

**1. köteg ellenőrzése.** `validate.mjs`: „Hibák: 0, figyelmeztetések: 39”; `check-learn.mjs`: „Hibák: 0, figyelmeztetések: 0”. `audit-clutter` a köteg 8 leckéjében: ismétlődő egység 120 → 115; ebből tartalmi (a felületi szövegek nélkül) 11 → 10; ezután még kivettem a példákból a *Lírikus epilógja* és a Madách-sor idézetét (a hatást a 2. köteg mérése mutatja). Ami maradt: a 2. példa megoldásának eleje a „Mintamegoldás eleje” dobozban és a megoldásban (felület, `exampleCard`), valamint az *Őrizem a szemed* első versszaka, amely a versben a végén megismétlődik (a vers szövege, fehérlistára való).


# 2. köteg: ir-hataron-tul … ir-lira-20

## ir-hataron-tul

- törölve (ismétlés): `summary[0]` (*Végvári versek* 1921; Áprily *Falusi elégia* 1921, klasszikus tájlíra; Dsida *Nagycsütörtök* 1933, vallásos formaművészet) → megmarad: `literature.career` (a kötetek évszámokkal), `concepts` „Végvári versek”, `method` 3. lépés (Áprily klasszikus formái, Dsida formakultúrája és vallásos hangja). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse`.
- törölve (ismétlés): `callouts` „Régiók és szerzők” (régiónkénti szerzőlista; Helikon: Marosvécs 1926; *Erdélyi Helikon* 1928–1944) → megmarad: `oneMinute[2]`, `oneMinute[3]` (a szerzők régiónként), `literature.context` (Marosvécs 1926, *Erdélyi Helikon* 1928–1944).
- törölve (ismétlés): `mistakes` „Minden határon túli szerzőt erdélyinek nevezel…” → megmarad: a „Gyakori hiba: »mind erdélyi«” callout (szó szerint ugyanaz).
- törölve (ismétlés): `mistakes` „A memoritert csak felmondod… mondd el, mi a részlet helye a műben” → megmarad: a „Tipp: memoriter” callout (ugyanez), `method` 6. lépés (szöveghű és kifejező előadás).
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` 6. lépés: „Tanáraid megadják, melyik vers… hiteles kiadásból” → megmarad: a „Tipp: memoriter” callout.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` (Áprily és Reményik életútja) javító fele: születési és halálozási adatok → megmarad: `literature.career`.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `check.quick[2].explain` (az `examples[1]` mondatát ismételte: 1907, Szatmárnémeti, 1938, Kolozsvár) → saját rövid mondat; a tények: `literature.career`.

## ir-hatarterulet

- `summary`: már üres volt.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb, 2025/2026-os példákkal).
- törölve (ismétlés): `callouts` „Jegyezd meg: a népballada” (névtelen, sok változat; három műnem; balladai homály, párbeszéd, ismétlés, hármasság, gondolatritmus; Kriza János *Vadrózsák* 1863) → megmarad: `concepts` „népköltészet”, „népballada”, „balladai homály”, „hármasság”, „gondolatritmus”; `method` A) 1. lépés és `literature.context` (Kriza, *Vadrózsák*, 1863); `oneMinute[1]`.
- törölve (ismétlés): `mistakes` „Az adaptációt csak hűség szerint értékeled…” → megmarad: a „Gyakori hiba: »a könyv jobb«” callout (szó szerint ugyanaz).
- rövidítve: `method` B) 5. lépés („mit tud jobban az egyik, mint a másik?”) → megmarad: a „Tipp: adaptáció négy kérdésben” callout 4. kérdése. A tipp nem törölhető (2 callout maradt, a `validate.mjs` legalább 2-t kér).
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` (csak tartalom) javító fele: a balladai eszközök felsorolása → megmarad: `method` A) 3–5. lépés, `concepts`.

## ir-herczeg

- törölve (ismétlés): `summary[0]` (*Pogányok*, *A hét sváb*, *Pro libertate!* mint a nemzeti múlt példái) → megmarad: `literature.career` (mindhárom évszámmal), `method` „A pálya két vonulata”, 3. lépés. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (2026. május, 2025. május; *Új Idők*, a szereplők).
- törölve (ismétlés): `callouts` „Kulcsadatok” (1863 Versec – 1954 Budapest; 1894 *Új Idők*, 1944-ig; 1904 *Bizánc*; 1919 *Az élet kapuja*, Nobel-jelölés 1925–1927) → megmarad: `literature.career` (mind), `oneMinute[2]`, `concepts` „Új Idők”.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve, szabály miatt: a „Tipp: valós vagy kitalált?” callout és a `method` 2. lépése ugyanazokat a neveket sorolta. A tipp marad (2 callout maradt), a `method` 2. lépése hivatkozik rá.
- összevonva: `mistakes` „Herceg Ferenc” írásmód, „Bakócz pápa lesz”, „a *Bizánc* regény” → a „Gyakori hibák” callout három pontja (kiegészítve: „régi családnévírás… betűhíven… helyesírási hiba”; „történelmi tragédia”; „X. Leó”, „Dózsa-féle keresztes had → parasztháború → Mohács”). A történelmi regények felsorolása (`mistakes` „Bizánc” javító fele) → megmarad: `literature.career`.
- rövidítve: `mistakes` (*Új Idők* helyett más lap) javító fele: „(1894)… 1944-ig” → megmarad: `literature.career`, `concepts` „Új Idők”, `oneMinute[2]`.
- javítás (szerkesztési maradvány): `concepts` „történelmi regény” végén magában álló „(1936).” → törölve; a meghatározáshoz nem tartozik, a *Pro libertate!* 1936-os éve megmarad: `literature.career`, `cards`. Forrás: a mező szövege (a zárójel előtt nincs mű, amelyre vonatkozna).
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `check.quick[5].explain` (a `samples[0]` mondatát ismételte) → saját rövid mondat, a tény (1514, Dózsa) megmarad.

## ir-jokai

- `summary` már üres volt, nem kellett hozzányúlni.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (hibajavítás, szerző–cím–műfaj táblázat, 2026. májusi szövegértés, szóbeli tétel).
- törölve (ismétlés): `callouts` „Jegyezd meg: hőstípusok” → megmarad: Timár mint megosztott hős: `mistakes` („egyszerűen jó hősnek…”), `oneMinute[3]`; Krisztyán Tódor mint démoni gonosz: `literature.interpretation`, `concepts` „démoni gonosz”, `examples[2]`; Noémi és Teréza mint a tisztaság és a jóság: `examples[2]`, `cards`, `literature.workNotes`.
- összevonva: `mistakes` „Timéa és Noémi szerepének összekeverése” → a „Gyakori hiba: Timéa vagy Noémi?” callout, kiegészítve a jellemzéssel: „(hideg, „alabástrom” szépség, kötelességtudó)”.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: a `method` 1. lépésében a négy szakasz műlistái és évszámai (*Hétköznapok* 1846, *Életképek* 1847, *Erdély aranykora*, *Törökvilág Magyarországon*, *Egy magyar nábob*, *Kárpáthy Zoltán*, *Az új földesúr*, *A kőszívű ember fiai*, *Fekete gyémántok*, *Az arany ember*, *Rab Ráby*, *Sárga rózsa*) → megmarad: `literature.career` (mind évszámmal). A szakaszolás megmaradt.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve, szabály miatt: a `method` 7. lépésének jelenetlistája és a „Szóbeli tételnél” mondata („Epikai műnél nincs kötelező memoriter…”) → megmarad: „Tipp: kulcsjelenetek” callout (2 callout maradt, ezért a tipp nem törölhető).

## ir-jozsef-attila

- törölve (ismétlés): `summary[0]` (*Külvárosi éj* 1932, tájlíra és szociális líra; a kommunista mozgalomhoz csatlakozás és eltávolodás) → megmarad: `oneMinute[2]`, `literature.career` (1930, 1932, „a 30-as évek közepén szakít a párttal”).
- törölve (ismétlés): `summary[1]` (*Óda* 1933 kozmikus szerelmi vers, *Eszmélet* 1933–34, *A Dunánál* 1936 közösségi óda) → megmarad: `oneMinute[3]`, `literature.career`, `literature.interpretation` („kozmikus… *Óda*”), a műlista (*Eszmélet* 1933–34), `examples[1]` („Közösségi óda”). *(Frissítve: a „kozmikus” jelző az értelmezésből is kikerült; megvan: `concepts` „óda”.)*
- törölve (ismétlés): `summary[2]` (1936 *Szép Szó*, *Nagyon fáj*) → megmarad: `literature.career`.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse`.
- törölve (ismétlés): `callouts` „Kulcsadatok” (1905. április 11. Budapest – 1937. december 3. Balatonszárszó; 1922 *Szépség koldusa*; 1925 *Tiszta szívvel* → nem lehet tanár; 1936 *A Dunánál*, *Szép Szó*) → megmarad: `literature.career` (mind), `cards[0]`, `cards[1]`.
- törölve (ismétlés): `mistakes` „*A Dunánál* műfaját dalnak vagy elégiának nevezni” → megmarad: „Gyakori hiba: műfaj” callout (óda, 1936, a 2024. októberi feladatlap).
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* törölve (ismétlés): `examples[0].solution` a *Tiszta szívvel* első strófájának idézete → megmarad: „Memoriter: Tiszta szívvel” callout, `literature.fullTexts`. A megoldás utal rá.

## ir-kortars

- törölve (ismétlés): `summary[0]` (Varró Dániel szül. 1977; hagyományos forma és mai nyelv; *Bögre azúr* 1999, *Túl a Maszat-hegyen* 2003, *Szívdesszert* 2007) → megmarad: `literature.career` (mind), `literature.context` („Visszatér a kötött forma és a nyelvi játék (pl. Varró Dániel)”), `oneMinute[3]`.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (1 tétel, szerző nélkül, két mű; Írásbeli II. bázisszöveg); a tétel elemei (világlátás, kifejezésmód, felvetett kérdés): `oneMinute[2]`, `method` 3–5. lépés, `cards[8]`.
- törölve (ismétlés): `callouts` „Jegyezd meg” (30 év, 1997; *Bögre azúr* 1999, *Túl a Maszat-hegyen* 2003, *Vonalkód* 2006, *A Gézagyerek* 2000) → megmarad: `oneMinute[0]`, `concepts` „kortárs mű”, `literature.career`, `examples[0]`, `check.tasks[0]`.
- összevonva: `mistakes` „Kortársnak nevezel minden ma élő szerzőt vagy minden 1945 utáni művet” → a „Gyakori hiba: „ma élő = kortárs”” callout (kiegészítve: „nem is az, hogy 1945 utáni-e”, „írás, bemutatás, megjelenés”).
- törölve (ismétlés): `mistakes` „általános erkölcsi tanulságot mondasz” → megmarad: „Tipp: konkrét kérdés” callout (ugyanaz a példa: *A Gézagyerek*, a jó szándék és a másság).
- rövidítve: `method` 1. lépés „A 2027-es vizsgán kb. 1997 utáni mű számít kortársnak.” → megmarad: `oneMinute[0]`, `concepts` „kortárs mű”.
- rövidítve: `method` 2. lépés „A követelmény „néhány” mű értelmezését kéri.” → megmarad: `mistakes` „Egyetlen művet ismersz…”.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `literature.context` első bekezdése (a kortárs fogalom meghatározása, 1997) → megmarad: `concepts` „kortárs mű” (szó szerint ugyanaz), `oneMinute[0]`; a context csak utal rá.

## ir-kosztolanyi

- törölve (ismétlés): `summary[0]` (*homo aestheticus*; *Az írástudatlanok árulása*, 1929, vita) → megmarad: `concepts` „homo aestheticus”, `cards[9]`, `literature.career` (1929, „nagy vihart kavaró Ady-bírálat”), `literature.interpretation` („Ady Endre: … 1929-es Ady-bírálata”).
- törölve (ismétlés): `summary[1]` (rák, szájüregi-gégedaganat; a kései nagy versek) → megmarad: `literature.career` („rákbetegség (szájüregi daganat)… ekkor írja kései nagy verseit”). A „gége” szó csak a summaryben volt; a career pontosabb, rövidebb alakja marad.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb, a *Hetedik ecloga* figyelmeztetéssel).
- törölve (ismétlés): `callouts` „Kulcsadatok” (1885 Szabadka – 1936 Budapest; 1908-tól *Nyugat*; 1910 *A szegény kisgyermek panaszai*; 1926 *Édes Anna*) → megmarad: `literature.career`, `oneMinute[0]`, `oneMinute[4]`, `cards[0]`.
- összevonva: `mistakes` „A *Halotti beszéd* (Kosztolányi, 1933) és a *Halotti beszéd és könyörgés* (12. század vége) összekeverése” → a „Gyakori hiba: két Halotti beszéd” callout, kiegészítve az évszámmal: „(1933)”.
- áthelyezve/törölve (ismétlés): `literature.context` „A két világháború között Kosztolányi a Pesti Hírlap munkatársa (1929-től) és a Magyar PEN Club első elnöke volt.” → megmarad: `literature.career` (1929: „a Pesti Hírlap munkatársa lesz”; „A Magyar PEN Club első elnöke”).

## ir-lira-20

- törölve (ismétlés): `summary[0]` (*Nem tudhatom…* 1944: a haza személyes fogalma a háború felülnézeti szemléletével szemben) → megmarad: `literature.interpretation` („Haza”), `examples[1].solution` (bombázó pilóta, „másnak” – „nekem”), a műlista leírása és a művek oldala (`data/works/lit-20-c.json`).
- törölve (ismétlés): `summary[1]` (közös erkölcsi kérdéseik: szabadság, közösség, emberi méltóság) → megmarad: `method` 2. lépés (a három szerző „alapkérdése”), `oneMinute[1–3]`.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb, évszámokkal).
- törölve (ismétlés): `callouts` „Radnóti utolsó éve” (1944. május Bor; *Hetedik ecloga* július, Lager Heidenau; szeptember 17. a tábor kiürítése; november Abda; 1946 exhumálás, bori notesz) → megmarad: `literature.career` (mind), `examples[0]` („Lager Heidenau, 1944. július”), `concepts` „bori notesz”, `oneMinute[3–4]`.
- összevonva: `mistakes` „Az eclogát szerelmes versnek vagy dalnak nevezni” → a „Gyakori hiba: műfajnevek” callout (kiegészítve: „gyakran párbeszédes”, „Radnóti a műfaj idilli világát fordítja szembe a háborúval”).
- összevonva: `mistakes` „A razglednicát versformának tekinteni” → ugyanez a callout (kiegészítve: „A cím ironikus: a képeslap általában üdvözlet, itt a halál híradása.”).
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* törölve (ismétlés): `examples[1].solution` a *Nem tudhatom…* első négy sorának idézete → megmarad: „Memoriter: Nem tudhatom…” callout, `literature.fullTexts`. A megoldás utal rá.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `check.quick[1].explain` „Szerb szó, jelentése képeslap.” (a `concepts` „razglednica” szó szerinti másolata) → saját mondat: „A szó képeslapot jelent; …”. A tény nem változott.

**2. köteg ellenőrzése** (a 0b4cecd-re tekert munkakönyvtárban). `validate.mjs`: „Hibák: 0, figyelmeztetések: 39”; `check-learn.mjs`: „Hibák: 0, figyelmeztetések: 0”; a három build hiba nélkül lefutott; `check-template.mjs --only magyar`: „SABLON: minden rendben (47 lecke, 1 tárgy)”. `audit-clutter` (új felület): a köteg 8 leckéjében 0 ismétlődő egység, előtte is 0. Mezőszintű közel azonos mondatpárok a köteg leckéiben: 184 → 89 (ir-hataron-tul 19 → 8, ir-hatarterulet 37 → 22, ir-herczeg 28 → 17, ir-jokai 15 → 7, ir-jozsef-attila 10 → 2, ir-kortars 30 → 10, ir-kosztolanyi 20 → 10, ir-lira-20 25 → 13); az 1. köteg 129 → 64. A megmaradt párok zöme szándékos: a `cards` és a `check.quick` kérdésformában ismétli a fogalmat, a `mistakes` figyelmeztetése a pályakép tényére épül, a művek oldala és a műlista egy-egy mondata összecseng.

Koordinátori kérésre (nem ismétlés): a `ny-helyesiras` `method` címe „Önellenőrzés az írásbelin” → „Visszaolvasás az írásbelin” (a sablonteszt egyetlen önellenőrző címet enged).

# 3. köteg: ir-masodik-felszazad … ir-regi-magyar

## ir-masodik-felszazad

- áthelyezve: `summary[0]` (a választható szerzők listája egy hasonló jelentőségű szerzővel bővíthető; a tanár, az iskola dönt) → `overview.examUse` „Szóbeli” pontja. Máshol nem szerepelt. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb, 2024–2025-ös példákkal).
- törölve (ismétlés): `callouts` „Öt szerző, egy-egy kulcsmű” (*Harmadnapon* 1959, *Bóbita* 1955, *Psyché* 1972, *Ki viszi át a Szerelmet* 1957, *Egyperces novellák* 1968, *Az ajtó* 1987) → megmarad: `oneMinute[1–4]` (mind évszámmal), `literature.career`.
- összevonva: `mistakes` „Az egyperces novellát egyszerű viccnek, anekdotának tekinteni” → a „Gyakori hiba: „ez csak egy vicc”” callout (kiegészítve: „hanem **groteszk**”); a „mit *nem* mond ki” fele megmarad: „Így fejts meg egy egypercest” tipp.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve, szabály miatt: a `method` 4. lépése a tipp három szempontját sorolta (szövegtípus, szerkezet, ami kimondatlan). A tipp nem törölhető (2 callout maradt), ezért a lépés hivatkozik rá; az elbeszélői nézőpont a lépésben maradt.
- törölve (ismétlés): a tipp „Idézni csak röviden szabad: ezek a művek nem közkincsek.” mondata és a `method` „**Ne idézz hosszan!** … saját szavaiddal” bekezdése → megmarad: `mistakes` „Hosszan idézni ezektől a szerzőktől” (ugyanez a tartalom). A `method` hivatkozásai ([[sz-muertelmezo-epika]], [[sz-muertelmezo-lira]]) megmaradtak. *(Frissítve: a `method` „Ne idézz hosszan!” bekezdése visszaállt a HEAD szövegére, mert a helyén utalás maradt volna; a tipp mondata továbbra sincs meg.)*
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `check.quick[0].explain` (szó szerint egyezett a `cards[9]` hátoldalával) → saját mondat; a tény (*Az ajtó*, 1987, Emerenc a házvezetőnő) megmarad.

## ir-mikszath

- törölve (ismétlés): `summary[0]` (sikertelen kezdés; 1878-tól *Szegedi Napló*; *A tót atyafiak* 1881, *A jó palócok* 1882) → megmarad: `literature.career` (1874 körül, 1878, 1881, 1882), `oneMinute[0]`.
- törölve (ismétlés): `summary[1]` (Mauks Ilona: 1873 titkos házasság, válás Mikszáth kezdeményezésére a nyomor miatt, 1882 újra házasság) → megmarad: `literature.career` (1873, 1875–76, 1882). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (szinte szó szerint ugyanaz, bővebb).
- törölve (ismétlés): `callouts` „Kulcsadatok” (1847. január 16. Szklabonya – 1910. május 28. Budapest; 1881, 1882; *Szent Péter esernyője* 1895; 1887-től képviselő) → megmarad: `literature.career`, `cards[0]`, `cards[1]`, `mistakes` (születési év), `method` 1. lépés.
- törölve (ismétlés): `mistakes` „*A tót atyafiak* és *A jó palócok* összekeverése” → megmarad: a „Gyakori hiba: két novelláskötet” callout (szó szerint ugyanaz; kiegészítve a „(tót)” szóval).
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve, szabály miatt: a `method` 2. lépése a tipp kérdéseit ismételte (kiszólás, elkalandozás, irónia és együttérzés). A tipp nem törölhető (2 callout maradt), a lépés hivatkozik rá; a „Ki mesél?” és a „miért kalandozik el” kérdés a lépésben maradt.
- nem nyúltam hozzá: a `method` 1. lépésének pályaszakaszai évszámokkal (a pályakép évszámait ismétli, de az elbeszélő szakaszolás része; koordinátori kérés: elbeszélő szövegből évszámot nem veszek ki).

## ir-nyugat

- áthelyezve: `summary[0]` pontos indulási dátuma („1908. január 1.”) és a megszűnés oka („Babits haláláig”) → `literature.context` („a **Nyugat** lett (1908. január 1. – 1941, Babits haláláig)”). A többi része (alapítók, Hatvany Lajos, az irodalmi érték mint mérce) → megmarad: `concepts` „Nyugat”, `oneMinute[0–1]`, `literature.context`.
- törölve (ismétlés): `summary[1]` (Tóth Árpád műfordító: Shelley, Keats, Poe, Wilde, *Örök virágok* 1923; tüdőbetegség, 42 évesen hal meg) → megmarad: `literature.career`. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb, évszámokkal).
- törölve (ismétlés): `callouts` „A Nyugat adatai” (1908. január 1. – 1941; alapítók, Hatvany; 1929-től Babits és Móricz, 1939-től Babits egyedül) → megmarad: `literature.context` (dátum, szerkesztők 1929, 1933, 1939), `concepts` „Nyugat”, `cards[0–1]`.
- összevonva: `mistakes` „Azt írni, hogy a Nyugatot Babits alapította” → a „Gyakori hiba: ki alapította?” callout (az alapítók és a szerkesztői évek a `literature.context`-ben és a `concepts`-ben vannak).
- összevonva: `mistakes` „Az *Esti sugárkoszorú*t szimbolista versnek nevezni” → ugyanez a callout, kiegészítve: „(alkony, fény–árnyék, elmosódó kontúrok, szinesztézia)”, „szimbolista inkább Ady lírája”.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* törölve (ismétlés): `examples[0].task` az *Esti sugárkoszorú* első versszakának idézete → megmarad: „Idézet: Esti sugárkoszorú” callout, `literature.fullTexts`. A feladat utal rá.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` 6. lépés „vele szemben állt a nemzeti-konzervatív irány ([[ir-herczeg]])” → megmarad: `literature.context` (ugyanez a mondat a hivatkozással), `literature.connections`.

## ir-petofi

- törölve (ismétlés): `summary[0]` (az Alföld mint a szabadság és a szülőföld jelképe; *Az Alföld*, *A Tisza*) → megmarad: `literature.interpretation` („Táj”), `oneMinute[2]`, `examples[2]`. *(Frissítve: az értelmezés „Táj” pontjából a szabadság-jelkép kikerült; megvan: `oneMinute[2]`, `concepts` „tájköltészet”.)*
- áthelyezve: `summary[1]` egyedi állítása („A magyar hitvesi líra megteremtője”; a Szendrey Júliához írt versek: beteljesülés és hűség) → `concepts` „hitvesi líra” meghatározása kiegészült vele. A versek (*Szeptember végén*, *Minek nevezzelek?*) → megmaradnak: `literature.interpretation` („Szerelem”).
- törölve (ismétlés): `summary[2]` (*A XIX. század költői* 1847, „lángoszlop”) → megmarad: `concepts` (ugyanez bővebben), `literature.interpretation` („Költői szerep”). *(Frissítve: az értelmezés „Költői szerep” pontjából a vátesz-szerep kikerült; megvan: `concepts`.)*
- törölve (ismétlés): `summary[3]` (világszabadság; *Nemzeti dal* 1848. március 13., a március 15-i forradalom jelképe) → megmarad: `literature.interpretation` („Forradalom, világszabadság”), `literature.career` (1848. március 15.), `examples[0]` (1848. március 13., „elhangzott 1848. március 15-én”).
- törölve (ismétlés): `summary[4]` (*János vitéz* népmesei, *Az apostol* tragikus, *A helység kalapácsa* komikus eposz) → megmarad: `literature.interpretation` („Epika”), a „Gyakori hiba: műfajok” callout.
- törölve (ismétlés): `summary[5]` (1849. július 31., fehéregyházi csata; az életmű mérce Aranynak, Adynak) → megmarad: `oneMinute[4]`, `literature.career`, `literature.connections` (Arany, Ady). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse`.
- törölve (ismétlés): `callouts` „Kulcsévszámok” (1823. január 1. Kiskőrös; 1844 *Az Alföld*, *A helység kalapácsa*; 1845 *János vitéz*; 1847 *A XIX. század költői*, szeptember 8. házasság, *Szeptember végén*; 1848. március 13. *Nemzeti dal*; 1849. július 31.) → megmarad: `literature.career` (mind, a március 13. kivételével), `examples[0]` és `check.tasks` (1848. március 13.), `concepts` (*A XIX. század költői* 1847), `check.quick[0]`.
- összevonva: `mistakes` „A *János vitézt* eposznak nevezni” → a „Gyakori hiba: műfajok” callout, kiegészítve: „az eposz hosszabb, nemzeti-történelmi tárgyú, kötelező kellékekkel”.
- törölve (ismétlés): a `method` „Memoriter-javaslat” blokkja végén a *Szeptember végén* első versszakának idézete → megmarad: „Memoriter: Szeptember végén” callout, `literature.fullTexts`. A javaslatlista megmaradt.

## ir-poetika

- törölve (ismétlés): `summary[0]` (az ars poetica téma, nem műfaj; a leggyakoribb lírai műfajok: dal, óda, elégia, epigramma) → megmarad: a „Gyakori hiba: ars poetica” callout, `concepts` (ars poetica), `oneMinute[1]` (a műfajok).
- áthelyezve: `summary[1]` szapphói strófája („három tizenegyes és egy adoniszi sor”) → `concepts` „strófaszerkezetek”, az alkaioszi strófa elé. A meghatározásban az alkaioszi strófa „szintén négysoros antik óda-strófa” volt, de az előtte álló négysoros strófa hiányzott; így a „szintén” is értelmet kapott. A disztichon (hexameter + pentameter) → megmarad: `concepts` „hexameter, pentameter, disztichon”, `mistakes` (disztichon, szonett). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb, a feladattípusok listájával).
- törölve (ismétlés): `callouts` „Jegyezd meg” (disztichon két sor; szonett 14 sor; felező nyolcas 4 | 4, felező tizenkettes 6 | 6; tercina aba bcb cdc; Balassi-strófa aab ccb ddb) → megmarad: `concepts` „hexameter, pentameter, disztichon”, „strófaszerkezetek”, „ütemhangsúlyos verselés”; `method` 3. és 4. rész; `mistakes` (disztichon, szonett); `check.quick[4]`.
- összevonva: `mistakes` „A szótaghosszt a betűk számából állapítja meg…” → a „Tipp: hosszú vagy rövid?” callout, kiegészítve: „(egy hangot jelöl)”, „a duplázott betű (*ssz*, *ggy*, *tt*) vagy két különböző mássalhangzó kettő”.
- törölve (ismétlés): `mistakes` „Az *ars poeticát* műfajként adja meg…” → megmarad: a „Gyakori hiba: ars poetica” callout (ugyanaz, a műfajlistával együtt), `concepts`.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve, szabály miatt: a `method` 2. rész 2. lépésének zárójele („*gy, sz, ny* = egy mássalhangzó; *ssz* = kettő”) → megmarad: a tipp (2 callout maradt, a tipp nem törölhető); a lépés hivatkozik rá.

## ir-proza-20

- törölve (ismétlés): `summary[0]` (Márai 1948-ban emigrált, itthon évtizedekig nem jelenhetett meg; az 1990-es évektől világsiker) → megmarad: `literature.career` (1948, 1989, „Művei az 1990-es évektől sorra jelennek meg itthon és külföldön”), `oneMinute[3]`. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb, évszámokkal).
- törölve (ismétlés): `callouts` „Három szerző, három látásmód” (Móricz 1879–1942, *Hét krajcár* 1908, *Úri muri* 1928, *Barbárok* 1932; Krúdy 1878–1933, *Szindbád ifjúsága* 1911, *A vörös postakocsi* 1913; Márai 1900–1989, *Egy polgár vallomásai*, *A gyertyák csonkig égnek* 1942) → megmarad: `literature.career` (mind), a látásmódok: `method` 1. lépés, `oneMinute[1–3]`.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: a „Három kérdés minden novellához” tipp zárójeles példái („időrend, kihagyás, emlékezés”; „krajcár, szíj, cédula, hajó”) → megmarad: `method` 3. és 4. lépés (ugyanezek, művekhez kötve). A tipp a három kérdést tartja meg.
- törölve (ismétlés): `mistakes` „Márait a Nyugat első nemzedékéhez sorolni” → megmarad: a „Gyakori hiba: nemzedékek” callout (ugyanaz, a születési évvel).

## ir-realizmus

- `summary`: már üres volt.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb, évszámokkal).
- törölve (ismétlés): `callouts` „Szerző – mű – hős” (Stendhal *Vörös és fekete* 1830 – Julien Sorel; Balzac *Goriot apó* 1835 – Rastignac; Flaubert *Bovaryné* 1857 – Emma; Gogol *A köpönyeg* 1842 – Akakij Akakijevics; Dosztojevszkij *Bűn és bűnhődés* 1866 – Raszkolnyikov) → megmarad: `literature.career` („Az európai realisták”, évszámokkal), `literature.interpretation` (a hősök), `examUse`, `cards`.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* összevonva: a `method` „**Gárdonyi-tételnél:** pálya → *Egri csillagok* → második mű → összegzés” bekezdése és a „Gárdonyi-tétel négy lépésben” tipp szinte szó szerint egyezett. A tipp nem törölhető (2 callout maradt), ezért a tipp kapta meg a `method` egyedi részeit („történelmi regény”, „összegzés: a nemzeti múlt és az erkölcsi példa írója”), a `method` hivatkozik rá.
- összevonva: `mistakes` „Gogol *A köpönyeg* című művét regénynek nevezni” → a „Gyakori hiba: műfaj és szerző” callout, kiegészítve: „(1842)”, „Gogol regénye a *Holt lelkek*”.
- összevonva: `mistakes` „Az *Ivan Iljics halálá*t Dosztojevszkijnek tulajdonítani” → ugyanez a callout, kiegészítve: „(1886)”, „kisregénye”, „az ő fő műve a *Bűn és bűnhődés*”.

## ir-regi-magyar

- `summary`: már üres volt.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (bővebb).
- törölve (ismétlés): `callouts` „Kulcsadatok” (Balassi-strófa aab ccb ddb; Zrínyi-strófa aaaa, négy felező tizenkettes; *Szigeti veszedelem* 1651, 15 ének, barokk eposz; Vizsolyi Biblia, Károli, 1590) → megmarad: `concepts` „Balassi-strófa”, „barokk eposz: a Szigeti veszedelem” (1651, 15 ének, Zrínyi-strófa), `mistakes` (a két strófa rímképlete), `oneMinute[1]` és `literature.context` (Károli 1590).
- összevonva: `mistakes` „A *Szigeti veszedelmet* elbeszélő költeménynek, hősét a költő nagyapjának vagy apjának mondja” → a „Gyakori hiba: Szigeti veszedelem” callout, kiegészítve: „(15 ének, eposzi kellékekkel, csodás elemekkel)”, „Ez a 2025. májusi hibajavító feladat csapdája is volt.”
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* törölve (ismétlés): `examples[1].solution` a *Szigeti veszedelem* második versszakának idézete → megmarad: „Memoriter: Szigeti veszedelem” callout. A megoldás utal rá; a `method` memoriter-javaslatának hivatkozása ehhez igazodott (a második versszak a memoriter-dobozban, az első az [[ir-poetika]] 2. példájában).
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* összevonva: a `method` 5. lépése és a `mistakes` „A barokkot és a reneszánszt csak évszámokkal különbözteti meg…” javító fele ugyanazt a két világképet sorolta. A jegyek a `method` 5. lépésébe kerültek (kiegészítve: „szépség, harmónia”, „pompa, ellentétek”); a `mistakes` javító fele hivatkozik rá, és megtartja a példákat (Balassi; Zrínyi, Pázmány).

**3. köteg ellenőrzése.** `validate.mjs`: „Hibák: 0, figyelmeztetések: 39”; `check-learn.mjs`: „Hibák: 0, figyelmeztetések: 0”; a három build hiba nélkül; `check-template.mjs --only magyar`: „SABLON: minden rendben (47 lecke, 1 tárgy)”. `audit-clutter` (új felület): a köteg leckéiben 0 ismétlődő egység (előtte is 0). Mezőszintű közel azonos mondatpárok: 180 → 97 (ir-masodik-felszazad 19 → 9, ir-mikszath 43 → 26, ir-nyugat 22 → 9, ir-petofi 16 → 8, ir-poetika 32 → 21, ir-proza-20 13 → 9, ir-realizmus 17 → 7, ir-regi-magyar 18 → 8). A mikszáth- és a poétika-leckében maradt a legtöbb pár: a `cards`, a `check.quick` és a `concepts` ugyanazt a fogalmat kérdezi, illetve a módszer pályaszakaszai évszámokkal (ezekhez kérésre nem nyúltam).

# 4. köteg: ir-romantika … ny-helyesiras

## ir-romantika

- törölve (ismétlés): `summary[0]` (középkor, nemzeti múlt, népköltészet; nemzeti mozgalmak) → megmarad: `oneMinute[3]`, `method` 4. és 6. lépés, `literature.interpretation` („Történelem és nemzet”, „Nép és népköltészet”).
- áthelyezve: `summary[1]` évszáma: *Childe Harold zarándokútja* (1812–1818) → `literature.context` (Anglia). A többi mű és évszám (*Anyegin* 1825–1833, *A párizsi Notre-Dame* 1831, *A nyomorultak* 1862) → megmarad: `literature.context`, `mistakes` (*Anyegin*), a műlista.
- törölve (ismétlés): `summary[2]` (az 1840-es évek népies romantikája: Petőfi, Arany; Jókai a szabadságharc után) → megmarad: `literature.context` („Fontos dátumok”), `mistakes` (a romantika a forradalom után is élt). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse`.
- törölve (ismétlés): `callouts` „A magyar romantika évszámai” (1821 ősze *Aurora*; 1823 *Himnusz*; 1825 *Zalán futása*; 1836 Kisfaludy Társaság, *Szózat*; 1848) → megmarad: `literature.context`, `oneMinute[4]`, `examples[2]`.
- összevonva: `mistakes` „Romantikus drámáról azt írni, hogy betartja a hármas egységet” → a „Gyakori hiba: hármas egység” callout, kiegészítve: „(és már Shakespeare)”, a *Hernani* 1830-as botránya.

## ir-vilag-kozepkor-felvilagosodas

- `summary`: már üres volt.
- törölve (ismétlés): `callouts` „Érettségin ez kell” (barokk-állítás, tercina és rímképlete, vers–műfaj–verselés–korstílus táblázat) → megmarad: `overview.examUse` (mindhárom, évszámokkal), `method` 6. lépés.
- törölve (ismétlés): `callouts` „Négy korszak egy-egy sorban” (középkor: Isten-központú, allegória, Dante; reneszánsz: ember-központú, humanizmus, Petrarca, Boccaccio, Cervantes; barokk: túlzás, ellentét, vanitas; felvilágosodás: értelem és érzelem, Voltaire, Goethe) → megmarad: `oneMinute[0–3]`, `literature.context`, `concepts` „barokk” (vanitas), `literature.interpretation`.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `examples[0].solution` „Tanulság” bekezdése (a hamis állítás a szomszédos korszaké; párban tanulás: reneszánsz ↔ barokk, klasszicizmus ↔ romantika) → megmarad: „Tanuld párban a korszakokat” tipp (ugyanez). A példában egy utaló mondat maradt.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* törölve (ismétlés): a `method` „Mintarészlet – tercina” idézete (Dante, *Pokol* I. ének, Babits fordítása) → megmarad: „Idézet: Dante tercinája” callout. A „Megfigyelés” (felén – lelém, láncrím) a `method`-ban maradt.

## ir-vilag-modern

- áthelyezve: `summary[0]` (Verlaine *Őszi chanson* 1866: hangulat és zene; Rimbaud *A részeg hajó* 1871: a lázadó, látnok költő) → `literature.context` („Szimbolizmus és impresszionizmus” bekezdés). Eddig csak a példákban és az Ellenőrizd feladataiban szerepelt.
- törölve (ismétlés): `summary[1]` (a kifejezésmód változása: realista → utalásos, jelképes → formabontó → példázatszerű, abszurd) → megmarad: `method` 4. lépés.
- törölve (ismétlés): `summary[2]` (fordítást olvasunk; a fordító neve és a jogállás idézéskor számít) → megmarad: `oneMinute[4]`, `method` 7. lépés, `mistakes` (nem közkincs fordítás). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (évszámokkal).
- törölve (ismétlés): `callouts` „Jegyezd meg: évszámok” (*A romlás virágai* 1857; futurista kiáltvány 1909; dada 1916, Zürich, Cabaret Voltaire; szürrealista kiáltvány 1924) → megmarad: `oneMinute[1–2]`, `literature.context`, `concepts` „futurizmus, dadaizmus, szürrealizmus”.
- összevonva: `mistakes` „A szimbólumot a metaforával vagy az allegóriával azonosítod” → a „Gyakori hiba: szimbólum = metafora?” callout (szó szerint ugyanaz; kiegészítve: „végigvitt kép”).
- összevonva: `mistakes` „A korstílust a mű elemzése nélkül… mutatod be” → a „Tipp: jegy + mű” callout (ugyanazok a párok; kiegészítve: „(*Zone*)”).

## ir-vorosmarty

- törölve (ismétlés): `summary[0]` (*Zalán futása* 1825, honfoglalási nemzeti eposz hexameterben; ezzel vált elismertté) → megmarad: `oneMinute[1]`, `literature.career` (1825, „országos hírnév”), `method` 6. lépés és `literature.interpretation` („Forma”: hexameter).
- áthelyezve: `summary[1]` forrásadata (Gergei Albert *Árgirus*-históriája) → `literature.career` (1830, *Csongor és Tünde*). Eddig a Tananyagban nem szerepelt, csak a `check.tasks`-ban és a `cards`-ban. A többi része (1830, megjelent 1831; filozofikus mesedráma a boldogság kereséséről) → megmarad: `literature.career`, `oneMinute[1]`, `concepts`. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Érettségin ez kell” → megmarad: `overview.examUse` (szinte szó szerint ugyanaz, bővebb).
- törölve (ismétlés): `mistakes` „A *Szózat*ot Kölcsey művének tulajdonítani vagy a *Himnusz*szal összekeverni” → megmarad: a „Ne keverd: Himnusz és Szózat” callout (ugyanez, a bemutató évével, 1843). Ebben a leckében nincs külön „Gyakori hiba” callout, ez a doboz tölti be a szerepét.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve, szabály miatt: a `method` 5. lépésének példája (*Gondolatok a könyvtárban*: kétségbeesés → cselekvés) → megmarad: „Tipp: keresd a fordulópontot” (ugyanez, *A vén cigány*nyal együtt). A tipp nem törölhető (3 callout maradt, de a lépés amúgy is csak ismételte).
- törölve (ismétlés): a `method` „Memoriter-javaslat” blokkja végén a *Szózat* első versszakának idézete → megmarad: „Memoriter: Szózat” callout, `literature.fullTexts`. A javaslatlista megmaradt.

## ny-alaktan-szofajok

- törölve (ismétlés): `summary[0]` (egyetlen, betűhíven kimásolt szó, pontosan a kért elemekkel) → megmarad: `method` szófaj-rész 6. lépése, `mistakes` „Többtagú kérésnél…”. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Pontosan a kért elemek” (érettségi doboz: példák a kért elemekre, *látnánk* = lát + ná + nk, 1 pont) → megmarad: `overview.examUse` (a példák évszámmal, „Egy helyes példa jellemzően 1 pont”), `method` 6. lépés (*látnánk*).
- törölve (ismétlés): `callouts` „A -t háromféle lehet” (tárgyrag *könyvet*, múlt idő jele *írt*, igenévképző *írt levél*) → megmarad: `mistakes` „A *-t* toldalékot mindig tárgyragnak nevezi” (ugyanezekkel a példákkal), `explanation[1]` (táblázat).
- összevonva: `mistakes` „Befejezett melléknévi igenévként múlt idejű igét ír be…” → az „Igenév helyett múlt idejű ige” callout (ugyanaz a példa; kiegészítve: „az útmutatók kifejezetten kizárják”). Az `examples[1]` tanulságából a „A múlt idejű igét nem fogadják el.” mondat kikerült → megmarad: ugyanez a callout.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve, szabály miatt: a „Kérdezz rá a szóra” tipp kérdéssora (melléknév, ige, határozószó) a `method` szófaj-részének 2. lépését ismételte. A tipp nem törölhető (2 callout maradt), ezért csak az egyedi része maradt meg benne (a kérdés a toldalék szerepét is eldönti: *mit?* → tárgyrag; *milyen?* → melléknév vagy melléknévi igenév), a kérdéssorra hivatkozik.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` „Többtagú kérésnél…” javító fele („Pontosan a kért elemekből álló szót keress: *látnánk*…”) → megmarad: `method` 6. lépés; az egyedi tanács (igekötő nélküli, képzetlen ige) a hibában maradt.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` szóelemzés 3–4. lépése: a kötőhangzó és „Ha rag után még toldalékot találtál…” → megmarad: `explanation[0]` (szöveg és rövid változat).
- rövidítve: `concepts` „a szófaji rendszer”: a három csoport tagjainak felsorolása → megmarad: `explanation[2]` (rövid változat, szöveg, táblázat). A fogalomban maradt, ami a magyarázatban nincs: toldalékolhatóság, a mondatszók példái, a módosítószó kettős besorolása.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `concepts` „névmások”: a fajták példái → megmarad: `explanation[3]` (szöveg és a „Párhuzamos névmássorok” táblázat). A *néhány* (határozatlan névmás) csak itt volt, a fogalomban maradt.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `concepts` „egyalakú, de többféle toldalék”: a *-t*, *-k*, *-i* szerepei példákkal → megmarad: `explanation[1]` (táblázat); a *-é* birtokjel (*Annáé*) → `explanation[1]` példája.

## ny-digitalis

- A lecke emojijai szándékosak (példaanyag), mind megmaradtak (gépi összevetéssel ellenőrizve: 7 előtte, 7 utána).
- törölve (ismétlés): `summary[0]` (a forráskritika szempontjai; URL és megtekintés dátuma; a plágium etikai vétség) → megmarad: `oneMinute[3–4]`, `explanation[2]` (rövid változat: plágium, hivatkozás; táblázat), „Forráskritika hat kérdésben” tipp. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Olvasd el a forrásadatokat” (érettségi doboz: forrásmegjelölés a feladatlapon, egész mondatban válaszolj, szóbelin 1 tétel) → megmarad: `overview.examUse` (évszámokkal), `method` („Válaszolj **egész mondatban**”).
- törölve (ismétlés): `callouts` „Emotikon és emoji” (Scott Fahlman 1982; Kurita Sigetaka 1999; a mimikát, hanglejtést pótolják) → megmarad: `concepts` „emotikon és emoji” (pontos dátummal: 1982. szeptember 19.), `explanation[0]` (rövid változat), `cards[4]`.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `examples[1].solution` tanulsága (a hivatkozás elemei) → megmarad: „A Google nem forrás” callout, `explanation[2]`.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `concepts` „az e-mail mint (fél)hivatalos műfaj”: a részek felsorolása példákkal → megmarad: `explanation[3]` (szöveg és „A hivatalos e-mail részei” táblázat, ugyanazokkal a példákkal). A kerülendő hibák és a címzésről szóló mondat a fogalomban maradt.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `concepts` „az előadás szemléltetése”: diánként egy gondolat, kulcsszavak, betűméret, kontraszt → megmarad: `explanation[3]` (szöveg, rövid változat). A többi szabály (dizájn, képek forrásmegjelöléssel, animáció, ne olvasd fel) a fogalomban maradt.

## ny-hangtan

- `summary`: már üres volt.
- törölve (ismétlés): `callouts` „Egy szó, a megadott szövegrészből” (érettségi doboz: jelölt teljes és részleges hasonulás, egyetlen szó, betűhíven, 1 pont) → megmarad: `overview.examUse` (évszámokkal, 1 pont), `mistakes` („egy szót írj”, „a megadott szövegegységből… betűhíven”).
- törölve (ismétlés): `callouts` „Zengőhangok: m, n, ny, l, r, j” (nem hasonulnak zöngésség szerint; *kenyérben, szemben* nem jó példa; a *h* pár nélküli zöngétlen) → megmarad: `mistakes` „Zöngésségi hasonulást keres zengőhangok mellett” (ugyanezekkel a példákkal), `explanation[2]` (rövid változat és táblázat: a *h* pár nélküli), `concepts` „a mássalhangzók rendszere”.
- összevonva: `mistakes` „Összekeveri az összeolvadást és a teljes hasonulást” → az „Összeolvadás ≠ teljes hasonulás” callout, kiegészítve: „a **meglévő** másik (*z + v* → *zz*)”, „mindkét hang eltűnik… (*t + j* → *tty*)”.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve, szabály miatt: `mistakes` „Írásban jelölt teljes hasonulásnak olyan szót ír…” javító fele („Magánhangzó után a *v* megmarad (*autóval*)…”) → megmarad: „Jelölt teljes hasonulás – gyorskeresés” tipp (2 callout maradt, a tipp nem törölhető). A *bot + val → bottal* példa a hibában maradt.

## ny-helyesiras

- koordinátori kérésre (nem ismétlés): a `method` címe „**Önellenőrzés az írásbelin – …**” → „**Visszaolvasás az írásbelin – …**” (a sablonteszt egyetlen önellenőrző/összefoglaló címet enged a leckében).
- `summary`: már üres volt.
- törölve (ismétlés): `callouts` „Az egész dolgozat számít” (12. kiadás, legfeljebb 8 pont, íráskép 2 pont, helyesírási szótár a teremben) → megmarad: `overview.examUse` (szó szerint ugyanez, a 2015-ös évszámmal), `oneMinute[4]`.
- törölve (ismétlés): `callouts` „Hibapont → vizsgapont” (súlyos hiba 2 vagy 3 hibapont, példákkal; 0–2 hibapont még 0, 3–4 hibapont −1 vizsgapont) → megmarad: `concepts` (a hibapontozásról szóló fogalom, ugyanezekkel a példákkal és a teljes átváltással), `check.quick[6]`.
- összevonva: `mistakes` „*dühvel*, *észvel*, *Kisssel* …”, „*higyjen*, *láson*, *olvason* …” és „*nemtudom, nemigaz* …” → „A leggyakoribb súlyos hibák” callout. A doboz eddig csak a négy javítást sorolta (*dühhel*, *Kiss-sel*, *higgyen*, *nem tudom*), amelyek a három hibában szó szerint benne voltak; most a három hiba szabálya és mintái (a felszólító mód mintái, a *nemsokára* kivétel, a 3 hibapont) is benne vannak. A `mistakes` 6 → 3 elem (a `validate.mjs` legalább 3-at kér).

**4. köteg ellenőrzése.** `validate.mjs`: „Hibák: 0, figyelmeztetések: 39”; `check-learn.mjs`: „Hibák: 0, figyelmeztetések: 0”; `build.mjs` és `build-matek.mjs` hiba nélkül. A `build-combined.mjs` a munkakönyvtárban leállt („A közös modul két példánya eltér: …/tori-erettsegi/src/shared/ers-core.js ≠ shared/ers-core.js”): a töri a 911894c-vel újabb közös modult kapott, mint ami a magyar 0b4cecd-ben van. A `shared/` nem az én fájlom, ezért a munkakönyvtár tükrében mértem, ahol ez az ellenőrzés csak figyelmeztet; ott a build lefutott, és `check-template.mjs --only magyar`: „SABLON: minden rendben (47 lecke, 1 tárgy)”. `audit-clutter` (új felület): a magyar leckékben összesen 2 ismétlődő egység (a két szándékos versrefrén), a köteg leckéiben 0. Mezőszintű közel azonos mondatpárok: 243 → 162 (ir-romantika 19 → 11, ir-vilag-kozepkor-felvilagosodas 15 → 8, ir-vilag-modern 23 → 10, ir-vorosmarty 14 → 10, ny-alaktan-szofajok 52 → 31, ny-digitalis 25 → 15, ny-hangtan 67 → 56, ny-helyesiras 28 → 21). A nyelvi leckékben a párok zöme a `concepts` és az `explanation` között van (a magyarázat rövid változata, szövege és táblázata ugyanazt a rendszert mutatja be, a fogalomtár pedig meghatározza); a validátor mindkettőt kéri, és a rövid változat a szöveg sűrítése, ezért ezeket csak ott rövidítettem, ahol a fogalom szó szerint a magyarázat felsorolását ismételte.

# 5. köteg: ny-kommunikacio … ny-szoveg

## ny-kommunikacio

- törölve (ismétlés): `summary[0]` (hat tényező; a beszédhelyzet a helyet, időt, a résztvevők viszonyát is magában foglalja) → megmarad: `oneMinute[0]`, `concepts` „a kommunikáció tényezői és a beszédhelyzet” (hely, idő, viszony, előzetes ismeretek).
- áthelyezve: `summary[1]` (a reklám felhívó; figyelmet kelt, érdeklődést, vágyat ébreszt, cselekvésre ösztönöz) → megmarad: `concepts` „a reklám működése” (AIDA); az egyedi „gyakran rejtett, manipulatív eszközökkel” rész ebbe a fogalomba került. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Az első szövegértési kérdés” (elsődleges funkció, műfaj, dialogikus/monologikus; a műfaji jegyhez példa jár) → megmarad: `overview.examUse` (évszámokkal), `method` D) 4. lépés (példa a szövegből, 2026. május).
- törölve (ismétlés): `callouts` „Tényező → funkció” (hat pár) → megmarad: `concepts` „a kommunikáció funkciói”, `explanation[0]` (rövid változat és tipp).
- összevonva: `mistakes` „A funkciót egyetlen kiragadott mondat alapján határozza meg…” → az „Egy mondatból ítélsz” callout (ugyanaz a példa és javítás).
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` B) 1. lépés tényező–funkció felsorolása → megmarad: `explanation[0]`, `concepts` „a kommunikáció funkciói”; B) 2. lépés („ismeretterjesztő interjúban lehet felkiáltás…”) → megmarad: „Egy mondatból ítélsz” callout.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` C) 1–2. lépés (ellenőrizhető-e; értékelő melléknév, *nyilván*, *szerintem*) → megmarad: „Tény vagy vélemény? Egy kérdés dönt” tipp; az egyedi *talán*, *úgy vélem* és az „adat, dátum, forrás” a módszerben maradt.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* áthelyezve: `mistakes` „Interjút és riportot összekever…” javításából „a válaszoló szakértelme, személyes élményei”, „leíró részek” → `method` D) 1–2. lépés; a javítás a lépésekre utal, a példával igazolás kérése maradt.
- kétes, nem nyúltam hozzá: `explanation[3].tip` ugyanazt mondja, mint a tipp callout; minden magyarázatnak van tippje, és a callout a ≥2 szabály miatt nem törölhető.

## ny-mondattan

- törölve (ismétlés): `summary[0]` (előbb tartalom, aztán forma; a kért szerkezet, a tagmondatok száma, az egyeztetés) → megmarad: `method` D) 1–4. lépés. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Szószerkezet = legalább két szó” (bővítmény és alaptag, *könyvet keresni*; 1 pont tartalom, 1 nyelvi megfelelés) → megmarad: `mistakes` „Szószerkezet helyett csak egy szót ír…” (ugyanazzal a példával), `overview.examUse` (pontozás), `method` D) cím.
- törölve (ismétlés): `callouts` „Következtető vagy magyarázó?” → megmarad: `explanation[4]` (mellérendelések táblázata), `mistakes` „Összekeveri a mellérendelő fajtákat…”, `check.quick[3]`.
- összevonva: `mistakes` „„2 tagmondatból álló…” helyett három tagmondatot ír…” → a „Számold meg az állítmányokat” callout; az egyedi „vagy vonatkozó névmással” és a *…azért volt sikeres, mert…* példa a calloutba került.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` tárgyi/alanyi mellékmondat javítása (*Azt hiszem… / Az a baj…* kérdezés) → megmarad: „Utalószó-próba” tipp; a mondás, gondolkodás igéiről szóló rész maradt.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` mellérendelő fajták javítása (példamondatok) → megmarad: `explanation[4]` táblázata (*Esett, ezért otthon maradtunk.*, *Otthon maradtunk, ugyanis esett.*).
- rövidítve: `method` A) 3. lépés „Egyetlen szó beírása nem szószerkezet – erre nem jár pont.” → megmarad: `mistakes` „Szószerkezet helyett csak egy szót ír…”.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` D) 3. lépés (több vagy kevesebb tagmondat: elveszik a nyelvi pont) → megmarad: „Számold meg az állítmányokat” callout.

## ny-nyelv-tarsadalom

- `summary`: már üres volt.
- törölve (ismétlés): `callouts` „A mellékletből dolgozz” (szöveg, táblázat, térkép a tétellapon; a melléklet példáin; szleng, tájszó, szakszó az I. feladatlapon) → megmarad: `overview.examUse` (ugyanezek, bővebben).
- törölve (ismétlés): `callouts` „Adatok, amiket kérdezhetnek” (13 nemzetiség, 2011. évi CLXXIX. törvény; Magyar Nyelvőr, Szarvas Gábor, 1872; tíz nyelvjárási régió) → megmarad: `concepts` „nemzetiségek nyelvhasználata Magyarországon” (a 13 nyelv felsorolásával), `explanation[3]`, `concepts` „nyelvi tervezés, nyelvpolitika, nyelvművelés” (1872, Szarvas Gábor), `concepts` „nyelvjárás és a nyelvjárási régiók” (a tíz régió nevével).
- összevonva: `mistakes` „A nyelvjárást „helytelen”, „parasztos” vagy „romlott” beszédnek nevezi” → „A nyelvjárás nem „helytelen”” callout (ugyanazok a minősítések, „illik-e a helyzethez”).
- törölve (ismétlés): `mistakes` köznyelv-hiba javításából „A regionális köznyelv a köznyelv tájanként színezett ejtésű változata.” → megmarad: `concepts` „nyelvváltozat, köznyelv, nyelvi norma”, `cards[3]`.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` kétnyelvűség-hiba javítása (szó szerinti fogalommeghatározás) → megmarad: `concepts` „a magyar nyelv a Kárpát-medencében, kétnyelvűség”.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` nyelvművelés-hiba javítása (tanácsadó, ismeretterjesztő; nyelvi tudatosság, a változatok megbecsülése) → megmarad: `concepts` „nyelvi tervezés, nyelvpolitika, nyelvművelés”.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` A) 3. lépés „legalább két-három példával” → megmarad: „Változat + két-három példa” tipp.

## ny-nyelvtortenet

- törölve (ismétlés): `summary[0]` (a rokonság bizonyítéka a szabályos hangmegfelelés és a nyelvtani egyezés; Sajnovics János 1770, Gyarmathi Sámuel 1799) → megmarad: `oneMinute[1]`, `mistakes` „„A magyar rokona a finn…””, `concepts` Sajnovics és Gyarmathi (*Demonstratio…* 1770, *Affinitas…* 1799). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Szóbeli tétel és szómagyarázat” (2–4 tétel; a kapott szövegből; idegen szavak jelentése) → megmarad: `overview.examUse` (évszámokkal és példaszavakkal).
- törölve (ismétlés): `callouts` „Három nyelvemlék, három évszám” (Tihanyi 1055, Halotti beszéd 1192–1195, Ómagyar Mária-siralom kb. 1300) → megmarad: `oneMinute[2]`, `mistakes` „Évszámok keverése…” (ugyanez a hármas, típussal), `concepts` a három nyelvemlékről, `check.tasks[0]`.
- összevonva: `mistakes` „A Tihanyi alapítólevelet „első magyar nyelvű szövegünknek” nevezni” → „A Tihanyi nem az első magyar szöveg” callout; az évszámok a „Évszámok keverése” hibában, az „első vers” a `concepts` „Ómagyar Mária-siralom” fogalomban él tovább.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` 1. lépés korszakhatárai (ómagyar 896–1526, középmagyar 1526–1772, újmagyar 1772–1920) → megmarad: „Korszakhatárok kapaszkodóval” tipp, `concepts` „nyelvtörténeti korszakok”. A Jókai-kódex és a nyomtatás évszámai az elbeszélő részben maradtak.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` 2. lépés nyelvemlékfajta-meghatározásai → megmarad: `explanation[1]` (rövid változat és szöveg), `concepts` „szórvány, glossza, szövegemlék”.

## ny-retorika

- `summary`: már üres volt.
- törölve (ismétlés): `callouts` „Érv kiemelése a szövegből” (I. feladatlap; saját szavakkal; két tartalmilag különböző, a szerző indoklása) → megmarad: `overview.examUse` (évszámokkal), `mistakes` „Az I. feladatlapon „két érv” helyett…”, `method` B) 3. lépés.
- törölve (ismétlés): `callouts` „Beszédfajták időirány szerint” → megmarad: `oneMinute[1]`, `explanation[0]` táblázata (idő, cél, példa), `check.tasks[0]`.
- összevonva: `mistakes` „Az érv helyett a tételt ismétli meg…” → „Érv helyett a tétel ismétlése” callout (ugyanaz a példa és a *mert*-próba); „az érv ok, tény vagy példa, új információval” → megmarad: `oneMinute[3]`.
- összevonva: `mistakes` „A szóbelin vázlat nélkül, felolvasva…” → „A felelet is retorika” tipp (kulcsszavas vázlat, *Először…, Másodszor…, Összegezve…*, bizottság, szünet – szó szerint ugyanaz). Maradt 3 hiba.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` beszédfajta-hiba javításának időirány-felsorolása → megmarad: `explanation[0]` táblázata, `oneMinute[1]`; a javítás most az ünnepi beszédre alkalmazza a próbát.

## ny-stilus

- `summary`: már üres volt.
- törölve (ismétlés): `callouts` „Stílusréteg + két jellemző” (szinte minden évben; a jellemző mellé szövegbeli példa, *szakszó: „paradigmaváltás”*) → megmarad: `overview.examUse` (évszámokkal), `mistakes` „A stílusréteg jellemzőinél általános… tulajdonságokat sorol” (ugyanazzal a példával), `method` A) 4. lépés.
- törölve (ismétlés): `callouts` „Többjelentésű vagy homonima?” (*fej*, *vár*; homonima gyakran más szófajú) → megmarad: `explanation[2]` (rövid változat, szöveg, példák), `concepts` „többjelentésű szó”, „azonos alakú szó (homonima)”, `cards[3]`, `mistakes` homonima-hiba (a szófajról szóló mondat).
- összevonva: `mistakes` „Az interjút automatikusan a társalgási stílusrétegbe sorolja…” → „Az interjú nem társalgási” callout; az egyedi „a társalgási a spontán, magánéleti beszélgetés stílusa” a calloutba került.
- összevonva: `mistakes` „Szinonimakérésnél olyan szót ad, amely… az adott mondatba nem illik” → „Próbáld ki a cserét” tipp; a rossz megoldásként említett *illetve* a tippbe került, a *körülbelül* a `method` B) 2. lépésében van.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` homonima-hiba javításának *fej*/*vár* példái → megmarad: `explanation[2]`, `method` C) rész.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` A) 5. lépés (interjú egy lapban → publicisztikai, tudományos téma esetén is) → megmarad: „Az interjú nem társalgási” callout; a 2026. májusi utalás maradt.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` B) 3. lépés („olvasd fel a mondatot a cserével”) → megmarad: tipp; a jelentés, szófaj, stílus feltétele maradt.

## ny-stiluseszkozok

- törölve (ismétlés): `summary[0]` (hasonlat *mint, akár, -ként*; metafora hasonlóság alapján, teljes vagy egyszerű) → megmarad: `oneMinute[1]`, `concepts` „hasonlat” (a *-ként* raggal), „metafora” (teljes és egyszerű metafora).
- törölve (ismétlés): `summary[1]` (hangutánzó *csobog*, hangulatfestő *ballag*; magas és mély magánhangzók) → megmarad: `concepts` „hangszimbolika, hangutánzás, hangulatfestés” (ugyanezekkel a példákkal). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Válaszd ki az eszközt – és magyarázd” (I. feladatlap: kiválasztás listából; II. feladatlap és szóbeli: a funkció ér pontot) → megmarad: `overview.examUse` (évszámokkal), `oneMinute[4]`, `mistakes` „Csak megnevezi az eszközt…”.
- törölve (ismétlés): `callouts` „Hasonlít vagy összetartozik?” (viszonyítószó → hasonlat; hasonlóság → metafora; összetartozás → metonímia) → megmarad: `method` A) 2–4. lépés (bővebb: *-ként, olyan*, anyag–tárgy, tartó–tartalom, szinekdoché), `mistakes` metonímia-hiba („hasonlít vagy összetartozik?”). Maradt 2 callout (memoriter, hiba).
- összevonva: `mistakes` „Szinesztézia helyett megszemélyesítést jelöl…” → „Megszemélyesítés vagy szinesztézia?” callout (ugyanazok a példák és indoklás).

## ny-szoveg

- áthelyezve: `summary[0]` (a szóbeli szöveg szövegfonetikai eszközei: hangsúly, hanglejtés, hangerő, szünet, tempó; az írottban az írásjelek pótolják) → `concepts` „szóbeliség és írásbeliség; szövegfonetikai eszközök”. A fogalomban eddig „ezeket az eszközöket az írásjelek pótolják” állt, de az eszközök felsorolása hiányzott; most ott van.
- törölve (ismétlés): `summary[1]` (az intertextualitás formái; Julia Kristeva, 1960-as évek második fele) → megmarad: `concepts` „szövegköziség (intertextualitás)” (ugyanez, bővebben), `oneMinute[3]`, `cards[9]`. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Téma és cím az I. feladatlapon” (téma egy összetett mondatban; 3–6 szavas cím; minden bekezdést fedjen le; szószám, tulajdonnév) → megmarad: `overview.examUse` (évszámokkal), `mistakes` téma- és címadási hiba, `method` C) 3–4. lépés, `concepts` „a cím szerepe”.
- törölve (ismétlés): `callouts` „Vissza- és előreutalás” (anafora *Kölcsey… Ő…*, katafora *Ezt jegyezd meg*) → megmarad: `concepts` „grammatikai kapcsolóelemek” (ugyanezekkel a példákkal), `cards[3]`.
- összevonva: `mistakes` „Az idézőjelet csak az idézet jelölésének tartja” → „Az idézőjel nem mindig idézet” callout (ugyanaz a három funkció, *„száműzetés”*, „pontot ér”); a fogalmi háttér a `concepts` „szóbeliség és írásbeliség…” fogalomban.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` B) 1–2. lépés (kötőszó–viszony párok; „amelyiknél a jelentés nem változik”) → megmarad: „Kötőszópróba” tipp, `cards[8]`; a *viszont*, *tehát*, *ugyanis* változatok a módszerben maradtak.

**5. köteg ellenőrzése.** `validate.mjs`: „Hibák: 0, figyelmeztetések: 39”; `check-learn.mjs`: „Hibák: 0, figyelmeztetések: 0”; `build.mjs` és `build-matek.mjs` hiba nélkül. A `build-combined.mjs` a munkakönyvtárban továbbra is a közös modul eltérése miatt áll le (lásd a 4. köteget); a tükörben a build lefutott, és `check-template.mjs --only magyar`: „SABLON: minden rendben (47 lecke, 1 tárgy)”. `audit-clutter` (új felület): a magyar leckékben összesen 2 ismétlődő egység (a két szándékos versrefrén), a köteg leckéiben 0. Mezőszintű közel azonos mondatpárok: 334 → 249 (ny-kommunikacio 37 → 32, ny-mondattan 41 → 31, ny-nyelv-tarsadalom 44 → 34, ny-nyelvtortenet 73 → 55, ny-retorika 33 → 25, ny-stilus 38 → 23, ny-stiluseszkozok 29 → 21, ny-szoveg 39 → 28). A maradék itt is főleg `concepts` ↔ `explanation`, illetve `oneMinute` ↔ `mistakes` pár: az egyperces összefoglaló és a „Figyelj” hiba ugyanarra a szabályra épül, de az egyik kimondja, a másik a tipikus tévedést javítja, ezért ezeket nem vontam össze.

# 6. köteg: sz-muertelmezo-epika … sz-temakifejto-motivum

## sz-muertelmezo-epika

- törölve (ismétlés): `summary[0]` (a fordulópont és a szerkezeti megoldás – ellenpontozás, keret, csattanó – kimutatása sokat ér) → megmarad: `concepts` „Szerkezet” (fordulópont, csattanó, keretes szerkezet, ellenpontozó szerkezet), `mistakes` „Kimarad a szerkezet…” (a leggyakrabban elhanyagolt szempont), `method` 1. és 3. lépés. A `summary` üres lista.
- törölve (ismétlés): `callouts` „A javító ezt keresi” (teljes válasz, pontos megértés, szöveghely, pontos fogalmak, következtetés; a tartalommondás egy szempontot sem teljesít) → megmarad: `method` „Hogyan pontoznak?” bekezdése (ugyanezek a szempontok a sávhatárokkal), `mistakes` „Tartalommondás…”, `method` 7. lépés.
- törölve (ismétlés): `callouts` „Direkt és indirekt jellemzés” → megmarad: `concepts` „Jellemzés (direkt és indirekt)”, `oneMinute[3]`, `mistakes` „A szereplők jellemzése csak direkt tulajdonságokkal…”.
- összevonva: `mistakes` „Az elbeszélő és a szerző összemosása („Mikszáth elmondja, hogy…”)” → „„Mikszáth elmondja, hogy…”” callout; a *mesélő* és a „milyen a hangja” a calloutba került.
- összevonva: `mistakes` „Drámarészletnél a szerzői utasítások figyelmen kívül hagyása” → „Drámarészletnél az instrukció is szöveg” tipp; az „idézd és értelmezd” a tippbe került.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` drámarészlet-bekezdés (az utasítás mint szöveg: mozgás, hallgatás, hangnem; a nyelvi és nem nyelvi jelek ellentmondása) → megmarad: tipp. A replikák, a konfliktus és a fordulópont a módszerben maradt.

## sz-muertelmezo-lira

- törölve (ismétlés): `summary[0]` (a pontokat a számozott szempontokra adott, szövegből igazolt válaszok hozzák) → megmarad: `oneMinute[4]`, `method` 1. lépés és „Hogyan pontoznak?” bekezdés.
- törölve (ismétlés): `summary[1]` (a motívum jelentése a versen belül alakulhat; olvasatok) → megmarad: `concepts` „Motívum, vezérmotívum”.
- áthelyezve: `summary[2]` (a tézis a bevezetés végén, a befejezés visszatér rá) → `method` 5. lépés („A bevezetés végén mondd ki”); a visszatérés a 7. lépésben már szerepelt.
- törölve (ismétlés): `summary[3]` (a „lehetséges tartalmi elemek” nem kötelező lista) → megmarad: `method` „Hogyan pontoznak?” („csak minták: más, a szövegből igazolt értelmezés is teljes értékű”). A `summary` üres lista.
- törölve (ismétlés): `callouts` „Mitől kerül a felső sávba a tartalom?” (minden szempont, szöveghely, szakszó funkcióval, következtetés és vélemény) → megmarad: `method` 1. lépés és „Hogyan pontoznak?”; az egyedi „a tárgyi tévedés… lejjebb visz” a `mistakes` „Pontatlan szakszóhasználat…” javításába került.
- áthelyezve: `callouts` „Beszédhelyzet – négy kérdés” (ki, kihez, milyen helyzetben, mikor és hol) → megmarad: `concepts` „Beszédhelyzet”, `oneMinute[1]`, `method` 3. lépés; az egyedi „a vers alapállása: emlékezés, vallomás, töprengés, számvetés vagy felszólítás” a fogalomba került.
- összevonva: `mistakes` „Versszakonkénti tartalommondás…” → „„Az első versszakban a költő elmondja…”” callout (ugyanaz a példa és javítás).
- összevonva: `mistakes` „Eszközlista funkció nélkül…” → „Eszköz + funkció egy mondatban” tipp („két ilyen mondat többet ér, mint öt puszta eszköznév”); „a feladatok a jelentésformáló szerepet kérik” → megmarad: `concepts` „Jelentésformáló (jelentésteremtő) szerep”.

## sz-szobeli

- `summary`: már üres volt.
- törölve (ismétlés): `callouts` „Mire figyel a bizottság?” (a tartalmi szempontok; a nyelvi minőség 10 pontja és szempontjai; a gyengébbik felelet lehúz) → megmarad: `concepts` „Tartalmi minőség (25 + 15 pont)”, „Nyelvi minőség (10 pont, a két feleletre együtt)” (szó szerint ugyanezek, „a gyengébb lehúzhatja az egészet”), `overview.examUse`.
- törölve (ismétlés): `callouts` „Mi nyilvános előre?” (témakörök, tételcímek legalább 60 nappal előtte; a feladatok csak a vizsgán) → megmarad: `concepts` „Tételsor, tételcím”, `overview.examUse`, `oneMinute[2]`, `cards[2]`.
- összevonva: `mistakes` „A nyelvi tételnél a melléklet kimarad…” → „Kimarad a melléklet” callout (ugyanaz a javítás); a „súlypont” megfogalmazás → megmarad: `oneMinute[3]`, `method` 5. rész 3. lépés.
- törölve (ismétlés): `mistakes` „Elakadáskor elhallgatás vagy töltelékszavak sora” → megmarad: `method` 7. rész „Ha elakadsz” (összegzés, következő vázlatpont, segítő kérdés), `methodShort`. A `mistakes` 6 → 4 elem.

## sz-szovegalkotas-alapjai

- törölve (ismétlés): `summary[0]` (az utolsó 15–20 perc az ellenőrzésé: szempontok, szerkezet, helyesírás, ebben a sorrendben) → megmarad: `method` 5. lépés (három kör ugyanebben a sorrendben), `oneMinute[4]`. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Így pontoz a javító” (témáról szól-e, különben 0; sávok 30–25 … 6–0, 5–4, 3–2, 1–0; a felső sávhoz minden szempont) → megmarad: `concepts` „Teljesítménytartomány (sáv)” (ugyanezek a sávok), `method` „Az értékelés logikája röviden” (a témavizsgálat és a 0 pont), `oneMinute[2]`, `concepts` „Feladatkiírás szempontjai”.
- törölve (ismétlés): `callouts` „ÁPM-bekezdés” → megmarad: `concepts` „Érvelő bekezdés (ÁPM-szerkezet)” (szó szerint ugyanez), `oneMinute[3]`, `mistakes` „Állítás bizonyíték nélkül…”, `method` 4. lépés.
- összevonva: `mistakes` „Kimarad a feladat egyik szempontja (legtöbbször az utolsó „Térjen ki…” rész)” → „Kimarad az utolsó szempont” callout (ugyanaz a javítás); „a felső sáv feltétele” → megmarad: `oneMinute[2]`.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `mistakes` terjedelmi hiba javításából „A biztonságos cél 550–750 szó” → megmarad: „Biztonságos szószám: 550–750” tipp.

## sz-szovegertes

- törölve (ismétlés): `summary[0]` (90 perc; 40 pont szövegértés-nyelv, 20 pont irodalom; kb. 60 perc szövegértés) → megmarad: `overview.examUse`, `oneMinute[0]`, `method` időterv-bevezetője.
- törölve (ismétlés): `summary[1]` (a válaszok helyesírása is beszámít a −8 pontos levonásba) → megmarad: `overview.examUse`, `mistakes` „Kétértelmű jelölés… helyesírási hibák a válaszokban”. A `summary` üres lista.
- áthelyezve: `callouts` „Mi ér pontot az I. feladatlapon?” egyedi része (tartalmában egyezzen a megoldókulccsal, a megfogalmazás lehet a tiéd; fél pont nincs) → `method` 4. lépés. A többi → megmarad: `method` 5. lépés (az üres válasz 0 pont, a tippelés nem von le), `mistakes` „Több választ írsz…” és `method` 3. lépés (csak az első megadott számú válasz számít).
- törölve (ismétlés): `callouts` „Három olvasásmód” → megmarad: `concepts` „Átfutó olvasás”, „Keresgélő (szelektív) olvasás”, „Részletező (értelmező) olvasás”, `oneMinute[2]`.
- összevonva: `mistakes` „Saját tudásból vagy a szöveg más részéből válaszolsz” → „Válasz háttértudásból” callout; a zárójeles szám → megmarad: `oneMinute[3]`, `concepts` „Keresgélő (szelektív) olvasás”.
- törölve (ismétlés): `concepts` „Szövegegység” mondata „a máshonnan vett – akár igaz – információ nem ér pontot” → megmarad: „Válasz háttértudásból” callout (szó szerint).

## sz-temakifejto-eletmu

- törölve (ismétlés): `summary[0]` (a változást jelző átvezetések teszik láthatóvá a fejlődésvonalat) → megmarad: „Átvezetés = lezárás + változás” tipp, `mistakes` „A művek egymás mellett állnak…”, `concepts` „Fejlődésvonal (ív)”. A `summary` üres lista.
- törölve (ismétlés): `callouts` „A két altípus sávfeltételei” (életmű: végigkövetés, eltérő korszakok, további szempontok; verstípus: különböző szerzők, sajátosságok, élethelyzet, képek; tárgyi pontosság) → megmarad: `method` „Hogyan pontoznak?” (szinte szó szerint ugyanez).
- törölve (ismétlés): `callouts` „Létösszegző vers” (visszatekintés, múlt és jelen szembesítése, mérlegvonás; önmegszólítás; évszak-, napszak-, utazás-, hajózáskép) → megmarad: `examples[1].solution` „A típus meghatározása” (mindezekkel, a képvilág példáival), `concepts` „Létösszegző (számvető) vers”, „Időszembesítés”, `method` 3. lépés.
- összevonva: `mistakes` „Életrajzi tartalommondás…” → „Életrajzi tartalommondás” callout; „a bekezdések súlya a műveken legyen” a calloutba került.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` 6. lépés átvezetés-példája (*a háború éveiben ez a magatartás megtörik…*) → megmarad: tipp (ugyanez a példa).

## sz-temakifejto-motivum

- törölve (ismétlés): `summary[0]` (a bevezetésben határozd meg a témát, toposzt, motívumot, és fogalmazz tézist) → megmarad: `method` 6. lépés („Bevezetés: a téma meghatározása + a választott művek bejelentése + tézis”), 2. és 5. lépés. A `summary` üres lista.
- törölve (ismétlés): `callouts` „Mi kell a legfelső sávhoz?” (illő művek a megkötések szerint; a téma jelentése minden műben; összevetés; hangulat, eszközök, vélemény, ha kérik; a műlista csak példa) → megmarad: `method` „Hogyan pontoznak?” (ugyanezek), `concepts` „Összevetés”, „Formai előírás”, `oneMinute[3]`.
- törölve (ismétlés): `callouts` „Motívum vagy toposz?” → megmarad: `concepts` „Motívum”, „Toposz” (szó szerint, bővebben).
- összevonva: `mistakes` „Kevesebb mű a kértnél, vagy két mű ugyanattól a szerzőtől…” → „Kevesebb mű vagy azonos szerző” callout; „ellenőrzéskor pipáld ki” és „ha az egyikről kevés derül ki” a calloutba került.
- *(Már nem érvényes: a HEAD szövege visszaállt, mert a helyén utalás maradt volna.)* rövidítve: `method` 4. lépés (a jelentéskártya sora; üres vagy azonos „jelentés” rovatnál művet cserélni) → megmarad: „Jelentéskártya” tipp (szó szerint), `cards[4]`.

**6. köteg ellenőrzése.** `validate.mjs`: „Hibák: 0, figyelmeztetések: 39” (a `methodShort` ≤ 60% szabály mind a 7 szövegalkotási leckében teljesül); `check-learn.mjs`: „Hibák: 0, figyelmeztetések: 0”; `build.mjs` és `build-matek.mjs` hiba nélkül; `build-combined.mjs` a munkakönyvtárban a közös modul miatt áll le, a tükörben lefutott; `check-template.mjs --only magyar`: „SABLON: minden rendben (47 lecke, 1 tárgy)”. `audit-clutter`: a magyar leckékben összesen 2 ismétlődő egység (a két refrén), a köteg leckéiben 0. Mezőszintű közel azonos mondatpárok: 122 → 89 (sz-muertelmezo-epika 18 → 10, sz-muertelmezo-lira 8 → 8, sz-szobeli 32 → 24, sz-szovegalkotas-alapjai 6 → 4, sz-szovegertes 13 → 11, sz-temakifejto-eletmu 23 → 17, sz-temakifejto-motivum 22 → 15). A maradék zöme `methodShort` ↔ `method`: a rövid módszer szándékosan a teljes módszer sűrítése, a validátor kéri.

# Utalások megszüntetése (koordinátori átnézés után)

Az alapnézet egyszerre egy szakaszt mutat, ezért a „lásd a tippet / a memoriter-dobozban / az idézetdobozt / fent / a módszer n. lépését” típusú utalás nem működik. Minden általam bevezetett ilyen utalást megszüntettem; a `[[id]]` linkek és a HEAD-ben is meglévő utalások maradtak.

- `examples`: 11 leckében a HEAD szövege tér vissza szó szerint (ir-ady, ir-antik-biblia, ir-babits, ir-drama-magyar, ir-jozsef-attila, ir-lira-20, ir-nyugat, ir-regi-magyar, ir-vilag-kozepkor-felvilagosodas, ny-alaktan-szofajok, ny-digitalis). A kivett idézetek visszakerültek.
- `check.quick[].explain`: 6 magyarázat tér vissza az eredetire (ir-drama-vilag ×2, ir-hataron-tul, ir-herczeg, ir-lira-20, ir-masodik-felszazad).
- `method`, `mistakes[].fix`, `concepts[].def`, `callouts[].text`, `literature.context`: 56 helyen a HEAD szövegrésze állt vissza (az utalást tartalmazó diff-darab). Két helyen saját rövid, önálló mondat került be: ny-alaktan-szofajok „a szófaji rendszer” meghatározása (a három csoport neve); ir-csokonai `method` helyesírási megjegyzése.
- A fenti kötegnaplóban a 68 érintett bejegyzés elején ez áll: „Már nem érvényes: a HEAD szövege visszaállt…”. 56 közülük korábbi rövidítés volt. Néhány bejegyzés „Frissítve” megjegyzést kapott.
- Ellenőrzés: saját keresőszkript (a HEAD-hez képest új „lásd / tipp / doboz / fent / módszer” töredékek). Eredménye 2 találat, mindkettő téves pozitív: ir-arany „és memoriter”, ir-masodik-felszazad „groteszk”.

# data/learn: stepQuiz `basis` indexek

A `data/learn/*.json` fájlok `basis` mezője a 0d49e5a állapot `mistakes[n]` / `callouts[n]` / `summary[n]` indexeire mutatott. A tény helyét most az átdolgozott lecke adja meg. Csak a `basis` mező változott; a git diff szerint más sor nem.

- 133 `basis` módosult 46 leckében. Típusonként: callouts 42, literature 2, mistakes 63, summary 26.
- A régi elemet a 0d49e5a szövege alapján kerestem meg: kulcsegyezés (mistake / title / term) vagy szóhasonlóság, a kétes eseteket kézzel. Ahol az elem törlődött, az új `basis` azt a mezőt adja meg, ahol a tény megmaradt (pl. `oneMinute[n]`, `concepts[n]`, `literature.career`).
- Két korábban is hibás `literature.interpretation` hivatkozás javult. ir-drama-vilag: `literature.workNotes.szophoklesz--antigone`. ir-vilag-modern: `literature.workNotes.charles-baudelaire--a-romlas-viragai`.
- Gépi ellenőrzés: minden index létezik a leckében (`check-basis.py` a scratch mappában). Kimenete: „basis-hivatkozás: 504, hibás: 0”.

# Értelmezés (`literature.interpretation`)

A felület most egy összecsukott sorban mutatja az `interpretation`-t és a `motifs`-ot. Az értelmezésből azt vettem ki, ami a lecke más mezőjében (`oneMinute`, `literature.context`, `literature.career`, `concepts`) érdemben ugyanúgy szerepel. Az egyedi rész maradt: szempontok, összefüggések, csak itt említett művek és nevek. Évszám, név és cím csak ott tűnt el, ahol a megnevezett mezőben megvan. 24 leckében van értelmezés; ebből 21-ben rövidítettem. Az ir-antik-biblia, az ir-arany és az ir-hataron-tul értelmezése változatlan, mert nem ismétli a többi mezőt.

## ir-ady

- törölve (ismétlés): `literature.interpretation` „lázadó, próféta” → megmarad: `oneMinute[2]` („a lázadó, újító, prófétai költő szerepét vállalja”).
- törölve (ismétlés): `literature.interpretation` „egyszerre ostorozó és szerető” (magyarság-kép) → megmarad: `oneMinute[1]` („az elmaradott ország ostorozása, mögötte hazaszeretet”).
- törölve (ismétlés): `literature.interpretation` a Léda-szerelem (harc, birtoklás, élet és halál határán álló szenvedély) és a Csinszka-versek (megtartó, csendes társ) jellemzése → megmarad: `concepts` „Léda-versek”, „Csinszka-versek”, `oneMinute[3]`. A kulcsversek (*Héja-nász az avaron*, *Őrizem a szemed*) és a szakításvers az értelmezésben maradtak.
- törölve (ismétlés): `literature.interpretation` „kereső viszony: gyermeki emlék, … a halál vagy a remény jelképe” → megmarad: `concepts` „istenes versek”. A „nem dogmatikus hit”, a „vigasz” és *A Sion-hegy alatt* képe maradt.
- törölve (ismétlés): `literature.interpretation` „a humánum őrzése, a pusztulás látomása (*Emlékezés egy nyár-éjszakára*)” → megmarad: `concepts` „háborús (háborúellenes) versek”. A magyarság féltése maradt.
- törölve (ismétlés): `literature.interpretation` „zeneiség” (a nyelvnél; a szimbólum, látomás, archaizálás csak felvezetésként maradt) → megmarad: `oneMinute[4]`.

## ir-babits

- törölve (ismétlés): `literature.interpretation` „A költői szerep alakulása” (esztéta → a béke szószólója → értékőrző, közvetítő → próféta) → megmarad: `oneMinute[1]`, `concepts` „ars poetica”, „prófétai költőszerep” (értékőrzés, közvetítő).
- törölve (ismétlés): `literature.interpretation` a gondolati líra kérdései (lét, megismerés, idő) és *A lírikus epilógja* ismeretelméleti kételye → megmarad: `concepts` „gondolati (filozófiai) líra”, „énbe zártság (szolipszizmus)”. Az *Esti kérdés* szerkezetéről szóló mondat maradt.
- törölve (ismétlés): `literature.interpretation` „mitológiai és bibliai utalások” → megmarad: `concepts` „poeta doctus”. A forma mint jelentéshordozó maradt.
- törölve (ismétlés): `literature.interpretation` „Erkölcs és felelősség” (a háborús versektől a *Jónás könyvé*ig az értelmiségi kötelessége) → megmarad: `concepts` „„írástudók árulása””, „háborúellenes (pacifista) líra”, `oneMinute[3]`.

## ir-berzsenyi-kolcsey

- törölve (ismétlés): `literature.interpretation` „a dicső múlt és az erkölcsileg romló jelen ellentéte” (*A magyarokhoz*) → megmarad: `oneMinute[1]`. A romlás belső okai és a tanító beszélő maradt.
- törölve (ismétlés): `literature.interpretation` „Horatius-i életeszmény: *Osztályrészem*” → megmarad: `concepts` „Horatius-i életeszmény (arany középszer)”.
- törölve (ismétlés): `literature.interpretation` „az ősz képei az elmúlás… élményét” (*A közelítő tél*) → megmarad: `oneMinute[1]` („az elmúlás elégiája”). A fiatalság elvesztése és a *Levéltöredék* maradt.
- törölve (ismétlés): `literature.interpretation` „időmértékes antik strófák (alkaioszi, aszklepiadészi, szapphói)” → megmarad: `concepts` „időmértékes verselés”, `oneMinute[0]`.
- törölve (ismétlés): `literature.interpretation` *Himnusz* „ima a nemzetért” (1823), *Huszt* (1831) a cselekvés programja, *Zrínyi dala* (1830) és *Zrínyi második éneke* (1838) a nemzethalál víziója → megmarad: `oneMinute[3]`, `concepts` „himnusz (műfaj)”, „nemzethalál-motívum” (évszámokkal). A *Himnusz* szerkezete maradt.
- törölve (ismétlés): `literature.interpretation` *Parainesis* (megj. 1837) → megmarad: `concepts` „parainesis”.
- törölve (ismétlés): `literature.interpretation` „a klasszicista kezdetektől… a romantika… felé” → megmarad: `oneMinute[2]`, `concepts` „romantika”. Kazinczy köre és az eredetiség maradt.

## ir-csokonai

- törölve (ismétlés): `literature.interpretation` „Stílusszintézis” (rokokó, szentimentalizmus, klasszicizmus, népiesség jegyei; egy versen belül is váltják egymást) → megmarad: `oneMinute[1]`, `concepts` „stílusszintézis”, „rokokó”, „szentimentalizmus”, „klasszicizmus”; a népiesség a „Humor és népiesség” pontban.
- törölve (ismétlés): `literature.interpretation` „a szerelem története… a csalódásig (*A Reményhez*)” → megmarad: `oneMinute[2]`. A *Tartózkodó kérelem*, a lemondás és a virág-, kert-, télképek maradtak.
- törölve (ismétlés): `literature.interpretation` „a felvilágosodás eszméi” (gondolati líra) → megmarad: `oneMinute[3]`. A versenkénti tartalom maradt.
- ir-antik-biblia, ir-arany, ir-hataron-tul: az értelmezést átnéztem; érdemi ismétlést nem találtam (a pontok szempontokat és összefüggéseket adnak, a fogalmak és a pályakép adatokat), nem nyúltam hozzá.

## ir-hatarterulet

- törölve (ismétlés): `literature.interpretation` 1. pont, a népballada meghatározása (verses, tragikus történet; kihagyásos előadás = balladai homály; párbeszéd; hármasság, gondolatritmus; epikus-lírai-drámai) → megmarad: `oneMinute[1]`, `concepts` „népballada”, „balladai homály”, „hármasság”, „gondolatritmus”. Ami csak itt volt (a közösség emlékezetében él, drámai jelenetek), egy mondatban maradt.
- törölve (ismétlés): `literature.interpretation` 4. pont, a slam poetry jegyei (élő előadás, ritmus, megszólítás) → megmarad: `concepts` „slam poetry”.

## ir-herczeg

- törölve (ismétlés): `literature.interpretation` „A történelem mint példázat”: „a nemzeti lét feltételeiről szólnak: összefogás vagy széthúzás” → megmarad: `oneMinute[3]`, `concepts` „történelmi példázat”. A korszakok felsorolása és a hűség/árulás, szövetséges/magárahagyottság pár maradt.
- törölve (ismétlés): `literature.interpretation` „A dzsentri rokonszenvező rajza”: humoros, anekdotikus hang, ellentét Mikszáthtal és Móriczcal → megmarad: `oneMinute[1]`, `concepts` „társadalmi regény”, „anekdotikus elbeszélésmód”. Maradt: „a hibák mulatságosak, nem végzetesek”.

## ir-jokai

- törölve (ismétlés): `literature.interpretation` „a jó és a rossz éles szembeállítása” → megmarad: `concepts` „romantikus regény”.
- törölve (ismétlés): `literature.interpretation` „Hőstípusok”: eszményített hős (Baradlay Richárd, Berend Iván), kettős hős (Timár) → megmarad: `concepts` „eszményített hős”, „démoni gonosz”, „megosztott hős”. Maradt: Krisztyán Tódor, Noémi.
- törölve (ismétlés): `literature.interpretation` „a polgári siker és a belső igazság ellentéte” → megmarad: `oneMinute[4]` (a pénz és a lelkiismeret ellentéte). A Midasz-motívum maradt.
- törölve (ismétlés): `literature.interpretation` „Elbeszélésmód”: mindentudó, kommentáló elbeszélő, anekdota, földrajzi és természettudományos kitérő → megmarad: `concepts` „mindentudó elbeszélő”. Maradt: humor, mesterségek leírása.

## ir-jozsef-attila

- törölve (ismétlés): `literature.interpretation` „A költői szerep”: *Tiszta szívvel* lázadó, *Thomas Mann üdvözlése* igazságkimondó humanista → megmarad: `concepts` „ars poetica”. Maradt: munkásosztály szószólója, a nép tanítója (*Születésnapomra*).
- törölve (ismétlés): `literature.interpretation` „Társadalom és táj”: külváros, éjszaka, *Külvárosi éj* → megmarad: `concepts` „tájlíra és szociális líra egysége”, `oneMinute[2]`. Maradt: *Reménytelenül*.
- törölve (ismétlés): `literature.interpretation` „Gondolati líra”: rend és szabadság, *Eszmélet*, *A Dunánál* → megmarad: `concepts` „gondolati líra”, `oneMinute[3]`.
- törölve (ismétlés): `literature.interpretation` „kozmikus” (*Óda*) → megmarad: `concepts` „óda”.
- törölve (ismétlés): `literature.interpretation` „Kései önelemzés” (bűntudat, magány, halálközelség, önmegszólítás, freudi szemlélet) → megmarad: `concepts` „létösszegző versek”, „önmegszólító vers”, „freudomarxizmus”, `oneMinute[3]`.
- törölve (ismétlés): `literature.interpretation` „pontos, tárgyias képek” → megmarad: `oneMinute[4]`.

## ir-kosztolanyi

- törölve (ismétlés): `literature.interpretation` „csodálatossá (*Hajnali részegség*, *Halotti beszéd*)” → megmarad: `oneMinute[3]`.
- törölve (ismétlés): `literature.interpretation` „(*A szegény kisgyermek panaszai*)”, „(Esti Kornél)” → megmarad: `concepts` „szerepvers, gyermeki nézőpont”, „alteregó”.
- törölve (ismétlés): `literature.interpretation` „a lélek mélyén lappangó indulatok” (*Édes Anna*) → megmarad: `oneMinute[4]`, `concepts` „lélektani regény”. Az úr–cseléd viszony és a *Pacsirta* maradt.

## ir-lira-20

- törölve (ismétlés): `literature.interpretation` Szabó Lőrinc „Én és világ”: az egyén szabadsága a társadalmi és magánéleti kötöttségekkel szemben → megmarad: `oneMinute[1]`, `concepts` „individualizmus, »magánbéke«”. Maradt: kiábrándult, ironikus válasz; *Semmiért egészen*.
- törölve (ismétlés): `literature.interpretation` „*Mozart hallgatása közben* létösszegző vers” → megmarad: `concepts` „létösszegző vers”. A zene mint az időn felülemelkedés maradt.
- törölve (ismétlés): `literature.interpretation` Radnóti „(ecloga, hexameter)” → megmarad: `oneMinute[3]`, `concepts` „ecloga”, „hexameter”.

## ir-masodik-felszazad

- törölve (ismétlés): `literature.interpretation` Pilinszky „a láger mint a teremtés megsebzése; passió-motívumok (szeg, kereszt, vér)” → megmarad: `concepts` „a láger mint »botrány«”, „tárgyias-szakrális líra”.
- törölve (ismétlés): `literature.interpretation` Weöres „a ritmus és a hangzás önálló jelentése”, „(*Bóbita*)”, „szerepjáték és álarc (*Psyché*)” → megmarad: `concepts` „formaművészet…”, „szerepvers, álarcos költészet”, `oneMinute[2]`.
- törölve (ismétlés): `literature.interpretation` Nagy László „a szépség és a méltóság védelmezője” → megmarad: `concepts` „mitikus-népi képvilág”.
- törölve (ismétlés): `literature.interpretation` Örkény: groteszk, tömörség, hivatalos szövegtípusok, az olvasó mint társszerző (a `concepts`-ben körülírva: az olvasónak kell kiegészítenie), ellenpontozás (*Meddig él egy fa?*) → megmarad: `oneMinute[3]`, `concepts` „groteszk”, „egyperces novella”, „ellenpontozó szerkezet”. Maradt: a háború, a hatalom, a kiszolgáltatottság.
- törölve (ismétlés): `literature.interpretation` Szabó Magda „első személyű vallomás; emlékezés és bűntudat” → megmarad: `concepts` „lélektani regény (Szabó Magda)”, `oneMinute[4]`.

## ir-mikszath

- törölve (ismétlés): `literature.interpretation` „Az elbeszélő” (csevegő, kerülgető, kiszóló, ironikus, de együttérző; anekdoták; később értelmet nyerő kitérők) → megmarad: `oneMinute[1]`, `concepts` „anekdotikus elbeszélésmód”, „kerülgető elbeszélés”, „elbeszélői kiszólás”, „irónia, humor”.
- törölve (ismétlés): `literature.interpretation` „a nép érzelmi világa, babonái, tragikus sorsai, balladai sűrítés” → megmarad: `oneMinute[2]`, `concepts` „balladisztikus novella”. A három novella tartalma maradt.
- törölve (ismétlés): `literature.interpretation` „Hiedelem és valóság” → megmarad: `concepts` „hiedelem és valóság” (véletlen esemény mint csoda; humor, de tisztelet a hit iránt).
- törölve (ismétlés): `literature.interpretation` „Gregorics Pál, Pongrácz István – a valóságtól elszakadt, rögeszmés figurák” → megmarad: `concepts` „különc hős”. Maradt: „egyszerre komikusak és szánalomra méltók”.

## ir-nyugat

- törölve (ismétlés): `literature.interpretation` „a független, minőségelvű irodalmi élet megteremtése” → megmarad: `oneMinute[0]` (egyetlen mércéje az irodalmi érték).
- törölve (ismétlés): `literature.interpretation` Juhász „a magány”, „impresszionista színekkel”, „az emlékké nemesedő szerelem” → megmarad: `oneMinute[3]`, `concepts` „impresszionizmus” (Juhász tájképei), „Anna-versek”.
- törölve (ismétlés): `literature.interpretation` Tóth Árpád „a rezignáció”, „impresszionista képalkotás, szinesztézia”, „kései létösszegzés (*Isten oltó-kése*)” → megmarad: `oneMinute[3]`, `concepts` „rezignáció”, „impresszionizmus”, „szinesztézia”, „létösszegző vers”.
- törölve (ismétlés): `literature.interpretation` Karinthy „a paródia stíluskritika” → megmarad: `concepts` „stílusparódia”.

## ir-petofi

- törölve (ismétlés): `literature.interpretation` „a népdal közvetlensége”, „bordalok”, „A népiesség nem egzotikum: a nép mint esztétikai és politikai érték.” → megmarad: `oneMinute[1]`, `concepts` „népiesség”, „dal”. Maradt: humor, életképek, *Egy estém otthon*.
- törölve (ismétlés): `literature.interpretation` „az Alföld a szabadság … képe (*Az Alföld*)” → megmarad: `oneMinute[2]`, `concepts` „tájköltészet”. Maradt: az otthon képe; *A Tisza*.
- törölve (ismétlés): `literature.interpretation` „a vátesz-költő, a nép vezetője (*A XIX. század költői*)” → megmarad: `oneMinute[2]`, `concepts` „ars poetica, programvers”, „látomásos (vátesz) költőszerep”. A „Szabadság, szerelem!” értékrend maradt.

## ir-poetika

- törölve (ismétlés): `literature.interpretation` „Ki beszél, kihez, milyen helyzetben?” → megmarad: `concepts` „poétikai alapfogalmak…” (beszédhelyzet).
- törölve (ismétlés): `literature.interpretation` a motívum és a toposz meghatározása → megmarad: `concepts` „poétikai alapfogalmak…” (motívum, toposz). A [[sz-temakifejto-motivum]] hivatkozás maradt (a lecke egyetlen ilyen linkje).

## ir-proza-20

- törölve (ismétlés): `literature.interpretation` Móricz „idealizálás nélkül (nyomor, ösztönök, erőszak)”, „a lélektani hitelesség”, „a dzsentri életforma kritikája”, „tömörség, balladai kihagyás, drámai párbeszéd” → megmarad: `oneMinute[1]`, `concepts` „realizmus (20. századi)”, „dzsentri”, „balladisztikus novella”. Maradt: szeretet és méltóság, a felőrölt hős, *Légy jó mindhalálig*, *Erdély*.
- törölve (ismétlés): `literature.interpretation` Krúdy „az idő és az emlékezés írója”, „lírai, zenei, hosszú mondatok”, az alteregók (Szindbád, Rezeda Kázmér) → megmarad: `oneMinute[2]`, `concepts` „emlékezés, belső idő”, „lírai próza”, „alteregó”.
- törölve (ismétlés): `literature.interpretation` Márai „(műveltség, munka, mérték, forma)” → megmarad: `concepts` „polgár, polgári értékrend”.

## ir-realizmus

- törölve (ismétlés): `literature.interpretation` „Illúzió és valóság” (Emma, bovaryzmus) → megmarad: `concepts` „bovaryzmus”, `oneMinute[2]`.
- törölve (ismétlés): `literature.interpretation` „A kisember kiszolgáltatottsága” (Akakij Akakijevics, bürokrácia) → megmarad: `concepts` „kisember”.
- törölve (ismétlés): `literature.interpretation` Gárdonyi „Romantika és realizmus ötvözése” → megmarad: `oneMinute[4]`.

## ir-regi-magyar

- törölve (ismétlés): `literature.interpretation` „büszkén hirdeti, hogy Pannónia is ad költőt” → megmarad: `concepts` „epigramma és elégia Janus Pannoniusnál”.
- törölve (ismétlés): `literature.interpretation` „a 16. századtól a magyar nyelv válik az irodalom nyelvévé (reformáció, Balassi)” → megmarad: `oneMinute[1]`, `concepts` „reformáció és anyanyelvűség”.
- törölve (ismétlés): `literature.interpretation` „(nótajelzések)” → megmarad: `concepts` „Balassi-strófa”. Az énekelt líra és az olvasásra szánt eposz szembeállítása maradt.

## ir-romantika

- törölve (ismétlés): `literature.interpretation` „(byroni hős)”, „(elvágyódás)”, „(fölösleges ember)” → megmarad: `oneMinute[2]`, `concepts` „byroni hős”, „világfájdalom”, „fölösleges ember”. A lázad – menekül – vergődik hármas maradt.
- törölve (ismétlés): `literature.interpretation` „Puskin elbeszélője” → megmarad: `concepts` „verses regény”.
- törölve (ismétlés): `literature.interpretation` „balladák, mesék (Grimm…)” → megmarad: `concepts` „népiesség, nemzeti romantika”.

## ir-vilag-kozepkor-felvilagosodas

- törölve (ismétlés): `literature.interpretation` Középkor „Isten-központú”, „a cél az üdvösség”, „allegória” → megmarad: `oneMinute[0]`, `concepts` „középkor”, „allegória”.
- törölve (ismétlés): `literature.interpretation` Reneszánsz „az evilági élet”, „harmónia, arány” → megmarad: `concepts` „reneszánsz”.
- törölve (ismétlés): `literature.interpretation` Barokk „Kifejezésmód: hatáskeltés, túlzás, ellentét, díszítettség, körmondatos retorika.” → megmarad: `oneMinute[2]`, `concepts` „barokk”.
- törölve (ismétlés): `literature.interpretation` Felvilágosodás „és megjavítható” → megmarad: `concepts` „felvilágosodás”.

## ir-vorosmarty

- törölve (ismétlés): `literature.interpretation` „Kétely és pesszimizmus”: „halad-e a világ?”, a két vers címe, a cselekvés vállalása → megmarad: `oneMinute[3]`. Maradt: a *Gondolatok* a munka mellett dönt.
- törölve (ismétlés): `literature.interpretation` „a szabadságharc pusztulását mitikus szintre emelik” → megmarad: `concepts` „látomás (vízió)”. A vihar és a tél képe maradt.
- törölve (ismétlés): `literature.interpretation` „rímtelen jambusok” → megmarad: `concepts` „rímtelen jambikus vers”.

# Összesítés

- 6 köteg, 47 lecke; mind a 47 lecke `summary` mezője üres lista.
- Törölt egységek: 222 (67 `summary`-pont, 93 callout, 62 `mistakes`-elem). Ezen felül eredetileg 63 mező rövidült; ebből 56-ot az utalásjavítás visszavont. A kidolgozott példák és a `check.quick` magyarázatai újra a HEAD szövegét adják. 13 tény került át másik mezőbe, és 1 javítás készült (ir-herczeg). Az ir-ady „kétes” bejegyzése (értelmezés) megoldódott; 1 „kétes” bejegyzés maradt (ny-kommunikacio).
- `audit-clutter`, magyar leckék: a régi felületen mért kiindulás 646 ismétlődő egység volt; az új, hat szakaszos felületen a kiindulás és a végállapot egyaránt 2 (a *Őrizem a szemed* és a *Szózat* szándékos refrénje).
- Mezőszintű közel azonos mondatpárok (saját mérés, mind a 47 lecke): 1192 → 750 az első körben, 814 az utalások visszaállítása és az értelmezés rövidítése után.
- `literature.interpretation`: 21 lecke rövidült (lásd fent). `data/learn`: 133 `basis` javítva, gépi ellenőrzés: 504 hivatkozás, 0 hibás.
- Végső futás a munkakönyvtárban (`/home/user/wt/m-content/magyar-erettsegi-kozepszint`). `validate.mjs`: „Hibák: 0, figyelmeztetések: 39”. `check-learn.mjs`: „Hibák: 0, figyelmeztetések: 0”. `build.mjs`, `build-matek.mjs` és `build-combined.mjs` hiba nélkül, tükör nélkül. `check-template.mjs --only magyar`: „SABLON: minden rendben (47 lecke, 1 tárgy)”. `audit-clutter`: a magyar leckékben 2 ismétlődő egység (a két szándékos refrén).
- Az indexelt tömbök (`check.tasks`, `cards`, `check.quick`) sorrendje és elemszáma változatlan; kidolgozott példa nem törlődött (mind a 47 leckében pontosan 3 van).

# Tényjavítások a témákra bontás után (2026. december)

A leckék `unverified` megjegyzéseinek ellenőrzésekor talált két biztos hiba. A kvízek kérdései, válaszai és sorrendje nem változott.

- **Örkény István: Tóték.** Volt: „kisregény 1964, dráma 1967”. Most: „kisregény 1966, dráma 1967” (`ir-masodik-felszazad`, `ir-drama-magyar`, `data/works/lit-hatar-a.json`, `data/authors/lit-20-c.json`). Forrás: [Tóték (kisregény)](https://hu.wikipedia.org/wiki/T%C3%B3t%C3%A9k_(kisreg%C3%A9ny)): a Kortárs 1966. augusztusi számában jelent meg, a darabot a Thália Színház 1967. február 24-én mutatta be.
- **Szabó Magda: Az ajtó.** Volt: Emerenc senkit nem enged be a lakásába. Most: szinte senkit, végül az írónő beléphet (`ir-masodik-felszazad`, `data/works/lit-20-c.json`). Forrás: [Az ajtó](https://hu.wikipedia.org/wiki/Az_ajt%C3%B3).

# Tényellenőrzés, második kör (2026. december)

A leckék 111 ellenőrizetlen (`unverified`) megjegyzéséből 58 igazolt vagy kijavított, ezek kikerültek a listából; 53 maradt (egy átfogalmazva). A kérdések, feladatok, kártyák száma és sorrendje nem változott. „Spenót” = [A magyar irodalom története](https://mek.oszk.hu/02200/02228/html/index.html) (akadémiai kézikönyv).

## Javított hibák

- **Mikszáth: Beszterce ostroma.** Volt: 1896. Most: 1894 (`ir-mikszath`, `data/works/lit-19-b.json`). Forrás: [Spenót IV.](https://mek.oszk.hu/02200/02228/html/04/413.html), Britannica. A könyv címlapján 1895 áll.
- **Jókai: Az új földesúr.** Volt: 1863. Most: 1862 (`ir-jokai`, `data/works/lit-19-b.json`). Forrás: [Spenót IV.](https://mek.oszk.hu/02200/02228/html/04/157.html) és az [1862-es kiadás](https://www.gutenberg.org/ebooks/43777) címlapja.
- **Illyés: Bartók.** Volt a leckében: 1956, a műadatlapon 1955. Most mindenhol 1955 (`ir-lira-20`). Forrás: [Hungarian Review](https://hungarianreview.com/article/illyes_bartok_elvis/) (1955-ben írta) és egy [zenetörténeti tanulmány](https://epa.hu/01500/01536/00022/pdf/UJ_1995_1996_233-244.pdf) (Színház és Mozi, 1955. október).
- **Kosztolányi és a PEN Club.** Volt: a Magyar PEN Club első elnöke. Most: az 1930-as évek elején az elnöke; az első elnök Rákosi Jenő volt (`ir-kosztolanyi`, `data/authors/lit-20-a.json`). Forrás: [Csapody Miklós tanulmánya](https://ojs.bibl.u-szeged.hu/index.php/iskolakultura/article/download/21910/21689/22344).
- **Kosztolányi: Esti Kornél.** Volt: 1933/1934. Most: 1933 (`ir-kosztolanyi`, `data/works/lit-20-a.json`), ahogy a szóbeli tételekben eddig is. Forrás: [Spenót V.](https://mek.oszk.hu/02200/02228/html/05/163.html).
- **Kölcsey követsége.** Volt: 1835-ben a megye visszahívja. Most: lemond, mert a megye új utasítása az örökváltság ellen szólt (`ir-berzsenyi-kolcsey`). Forrás: [Spenót III.](https://mek.oszk.hu/02200/02228/html/03/244.html).
- **Janus Pannonius: Pannonia dicsérete.** Volt: itáliai epigramma. Most: itthon született; a szöveg szerint Itália Pannóniából kap verseket (`ir-regi-magyar`, `data/works/lit-regi-a.json`). Forrás: a latin szöveg és Barrett kiadásának bevezetője ([The Epigrams, 94. sz.](https://warwick.ac.uk/fac/arts/ren/events/conferences/ianlsvacationschool/readings/jpbarrett.pdf)).
- **Janus Pannonius: Egy dunántúli mandulafáról.** Volt: a fa a tél végén virágzik. Most: télen (`ir-regi-magyar` 4. feladatának szövege, `data/works/lit-regi-a.json`). Forrás: [Spenót I.](https://mek.oszk.hu/02200/02228/html/01/151.html) („tél idején virágba borult mandulafa”).

## Pontosítások

- `ir-romantika`: Hugo a *Cromwell* előszavában a hely és az idő egységét veti el, a cselekményét megtartja ([szöveg](https://www.monadnock.net/hugo/preface-to-cromwell.html)).
- `ir-berzsenyi-kolcsey`: Berzsenyi házassága 1799. `ir-lira-20`: Szabó Lőrinc 1957-ben Kossuth-díjat kapott. `ir-hataron-tul`: Tamási Áron Farkaslakán született. Forrás: a szerzők magyar Wikipédia-szócikkei.

## Szöveggel igazolva, változatlan

- Teljes szövegből: *Úri muri* zárlata ([MEK](https://www.mek.oszk.hu/01400/01431/01431.rtf)), *Rokonok* főhőse és zárlata ([MEK](https://mek.oszk.hu/01100/01150/01150.htm)), *Hogy Júliára talála* ([MEK](https://mek.oszk.hu/00600/00609/00609.htm)), a *Dorottya* négy könyve ([MEK](https://mek.oszk.hu/00600/00636/html/dorottya.htm)). Kosztolányi minden idézett verssora egyezik az [összes versek](https://mek.oszk.hu/00700/00753/html/index.htm) szövegével.
- Spenótból: *Az estve* rousseau-i gondolata (III.), *Az írástudók árulása* 1928 és Benda (V.), a homo aestheticus (V.), a *Kései sirató* 1935 (VI.), a *Semmiért egészen* a *Te meg a világ* körében (VI.), az *Erdély* egyben 1935 (V.).
- A többi levett tétel (cselekmények, bemutatók, évszámok) az első körben a magyar Wikipédiával, Wikisource- és Gutenberg-szövegekkel egyezett.

## Nyitva maradt

53 megjegyzés: egy részük szerkesztői döntés (eltérő tankönyvi felosztás, évszám elhagyása), más részükhöz nem találtunk megbízható forrást (például Reményik verseinek éve, a *Boldog, szomorú dal* 1917-es keltezése, a *Pro libertate!* cselekménye, *A Gézagyerek* bemutatója). A lista: `node scripts/report-unverified.mjs`.
