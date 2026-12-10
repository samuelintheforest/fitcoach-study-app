import { StudyChapter, Flashcard, QuizQuestion } from '../core/models/study.models';

export const PSZICHOLOGIA_CHAPTERS: StudyChapter[] = [
  {
    "id": "psz-ch-1",
    "subjectId": "pszichologia",
    "order": 1,
    "title": "A sportpszichológia alapjai és a személyiségtípusok",
    "subtitle": "Pszichológiai előképzettség az edzői munkában, a sportpszichológia területei és az alapvető vérmérsékleti típusok",
    "readMinutes": 7,
    "sections": [
      {
        "heading": "Miért elengedhetetlen a pszichológiai előképzettség az edző munkájában?",
        "paragraphs": [
          "A sportteljesítmény soha nem csupán izmok és ízületek mechanikus működése. Nádori László klasszikus felosztása szerint a teljesítmény két, egymással szoros kölcsönhatásban álló pilléren nyugszik: a fizikai-technikai **teljesítőképességen** (amely tanítási-képzési folyamat eredménye) és a pszichés-erkölcsi **teljesítőkészségen** (amely nevelési és lélektani folyamat eredménye). Az edző a mindennapi munkája során emberekkel, egyedi érzelemvilággal és motivációval rendelkező személyiségekkel dolgozik.",
          "A pszichológiai előképzettség abban segíti az edzőt, hogy pontosabban értse meg tanítványai viselkedésének, érzelmeinek, motivációjának és esetleges megtorpanásainak hátterét. Így képes lesz a kommunikációt, a hibajavítást, a bátorítást és a terhelésadagolást az egyes sportolók személyiségéhez igazítani, bizalmi légkört teremteni, valamint idejében felismerni a szorongás, a túledzettség vagy a kiégés korai jeleit."
        ],
        "bullets": [
          "**Egyéni bánásmód:** Ugyanaz a kritika az egyik sportolót feltüzeli, a másikat lebénítja – a pszichológiai tudás segít megtalálni a megfelelő hangnemet.",
          "**Motiváció és elköteleződés fenntartása:** Segít áthidalni a holtpontokat, a monotóniát és a kudarcok utáni mélypontokat.",
          "**Hatékony kommunikáció és konfliktuskezelés:** Támogatja az edző–sportoló kapcsolat építését és a csoporton belüli feszültségek konstruktív feloldását.",
          "**Krízishelyzetek kezelése:** Sérülések, vereségek, vizsga- vagy versenyhelyzetek lélektani támogatása, illetve annak felismerése, mikor szükséges szakember (sportpszichológus) bevonása."
        ],
        "callouts": [
          {
            "type": "tipp",
            "title": "A Fitness Company zsebkártya-módszere",
            "content": "A vizsgakérdések tanulásánál készíts 8–10 rövid, 2–4 mondatos fogalomkártyát, és napközben többször vedd elő őket! A rövid, ismételt előhívás sokkal stabilabb memórianyomot hoz létre, mint az egyszeri, hosszú magolás."
          }
        ]
      },
      {
        "heading": "Mire specializálódik a sportpszichológia szakterülete?",
        "paragraphs": [
          "A **sportpszichológia** az alkalmazott pszichológia egyik speciális ága, amely a sporttevékenység, az edzés és a versenyzés lélektani törvényszerűségeit vizsgálja, illetve gyakorlati mentális módszerekkel segíti a sportolók, edzők és rekreációs mozgók eredményességét és lelki jóllétét.",
          "Míg a versenysportban elsősorban a mentális állóképesség, a téthelyzetben való teljesítés és a csúcsforma pszichés oldalának kialakítása áll a középpontban, a fitnesz- és szabadidősportban a mozgáshoz való tartós kötődés, a testkép- és önbizalom-erősítés, valamint a stresszoldás kap kiemelt szerepet."
        ],
        "bullets": [
          "**Teljesítményoptimalizálás:** Koncentrációfejlesztés, mentális tréning, vizualizáció, önbizalom-építés és a rajtállapot (rajtkészség) szabályozása.",
          "**Stressz-, szorongás- és agressziókezelés:** Téthelyzetek, megfelelési kényszer és frusztrációk feldolgozása, relaxációs technikák tanítása.",
          "**Motiváció és célkitűzés:** Rövid és hosszú távú célok kialakítása, belső motiváció erősítése, lemorzsolódás megelőzése.",
          "**Csapatdinamika és kommunikáció:** Csapatkohézió építése, edző–sportoló kommunikáció és vezetői hatékonyság fejlesztése.",
          "**Pszichés rehabilitáció és prevenció:** Sportsérülés utáni lelki felépülés (újrasérüléstől való félelem oldása), túledzettség és kiégés (burnout) megelőzése."
        ],
        "callouts": [
          {
            "type": "figyelem",
            "title": "Edzői kompetenciahatár",
            "content": "Az edző pszichológiai ismeretei a megelőzésre, a mindennapi motiválásra és a támogató légkör megteremtésére szolgálnak. Mélyebb személyiségbeli elakadások, súlyos szorongás, depresszió vagy rajtapátia esetén mindig sportpszichológus vagy klinikai szakember bevonása szükséges!"
          }
        ]
      },
      {
        "heading": "A személyiség fogalma és összetevői",
        "paragraphs": [
          "A **személyiség** az egyén testi és lelki tulajdonságainak egyedi, megismételhetetlen, viszonylag állandó, mégis folyamatosan fejlődő és formálható, dinamikus rendszere. Ez a belső struktúra határozza meg, hogyan észleli az ember a világot, hogyan gondolkodik, mit érez, és miként reagál a különböző élet- és sporthelyzetekre.",
          "A személyiség két nagy tényezőcsoport kölcsönhatásából formálódik: az **öröklött biológiai adottságokból** (idegrendszeri sajátosságok, vérmérséklet) és a **környezeti, szociális, nevelési hatásokból** (család, iskola, edző, kortársak, egyéni élettapasztalatok). A sportpedagógia szempontjából kulcsfontosságú, hogy bár a biológiai alap adott, a jellem, az akaraterő, a szokások és a megküzdési stratégiák tudatos munkával egész életen át fejleszthetők."
        ],
        "bullets": [
          "**Temperamentum (vérmérséklet):** Főként öröklött, idegrendszeri alapú reakciómód (érzelmi reakciók gyorsasága, erőssége, tartóssága).",
          "**Jellem (karakter):** Nevelés és tapasztalat útján formálódó erkölcsi-akarati tulajdonságok (sportszerűség, kitartás, megbízhatóság, felelősségvállalás).",
          "**Képességek és készségek:** A feladatvégrehajtás fizikai, értelmi és mozgásos feltételei.",
          "**Énkép, értékrend és attitűdök:** Ahogyan a sportoló önmagát látja, ami számára fontos, és amilyen beállítódással a kihívásokhoz közeledik."
        ],
        "callouts": []
      },
      {
        "heading": "Alap személyiségtípusok (Hippokratész–Galénosz és introverzió–extraverzió)",
        "paragraphs": [
          "Az egyik legismertebb és az edzőképzésben is alapvető felosztás a **Hippokratész–Galénosz-féle négy vérmérsékleti (temperamentum-) típus**, amelyet később Pavlov idegrendszeri kutatásai és Hans Eysenck kétdimenziós (introverzió–extraverzió és érzelmi stabilitás–labilitás) modellje is tudományosan megerősített.",
          "Fontos szem előtt tartani, hogy a valóságban ritkán találkozunk teljesen „tiszta” típussal: a legtöbb emberben keverednek a vonások, csupán egy-egy jellemző dominál. A típusismeret célja nem a skatulyázás, hanem a hatékonyabb, személyre szabott edzői bánásmód."
        ],
        "bullets": [
          "**Szangvinikus (stabil extravertált – élénk, derűs):** Optimista, nyitott, társaságkedvelő, gyorsan lelkesedik és könnyen alkalmazkodik, jó a hangulatteremtő ereje. Kockázata a felszínesség, a figyelem elkalandozása és a monotónia nehezebb tűrése → *Edzői feladat:* változatos feladatokkal fókuszban tartani, segíteni a kitartó befejezést.",
          "**Kolerikus (labilis extravertált – lobbanékony, energikus):** Rendkívül céltudatos, ambiciózus, határozott, gyors reakciójú, természetes vezetői ambíciókkal. Kockázata a türelmetlenség, hirtelen harag, konfliktuskeresés és túlpörgés → *Edzői feladat:* higgadt, határozott keretek tartása, az energiák konstruktív célokra és önkontrollra irányítása.",
          "**Melankolikus (labilis introvertált – érzékeny, elemző):** Lelkiismeretes, alapos, precíz, mély érzésű, magas belső mércével dolgozik. Kockázata a túlzott önkritika, a szorongás, a kudarcok mély megélése és a lassabb feloldódás → *Edzői feladat:* biztonságos, támogató légkör, sok pozitív megerősítés, kíméletes és építő hibajavítás.",
          "**Flegmatikus (stabil introvertált – nyugodt, kiegyensúlyozott):** Higgadt, megbízható, kitartó, jól tűri a monotóniát és a stresszhelyzeteket, nehéz kihozni a sodrából. Kockázata a passzivitás, lassabb bemelegedés és alacsonyabb külső lelkesedés → *Edzői feladat:* aktívabb aktiválás, világos határidők, dinamikus ösztönzés.",
          "**Introvertált vs. extravertált beállítódás (Jung/Eysenck):** Az *extravertált* sportoló kifelé forduló, a társas ingerekből és a közönségből töltődik (gyakran csapatsportokban, csoportos órákon érzi jól magát), míg az *introvertált* befelé figyel, nyugodtabb környezetben, belső fókusz mellett nyújtja a legjobbját (gyakran egyéni, precíziós vagy állóképességi sportokban erős)."
        ],
        "callouts": [
          {
            "type": "pelda",
            "title": "Kétféle reakció ugyanarra a hibára",
            "content": "Ha egy csoportos edzésen nyilvánosan, éles hangon javítasz ki egy hibát, egy kolerikus sportoló esetleg dacosan vagy még nagyobb erőbedobással reagál, míg egy melankolikus vendég elszégyelli magát, leblokkol, és lehet, hogy többé nem jön vissza. A melankolikusnál különösen fontos a diszkrét, bátorító, négyszemközti visszajelzés!"
          }
        ]
      }
    ]
  },
  {
    "id": "psz-ch-2",
    "subjectId": "pszichologia",
    "order": 2,
    "title": "Motiváció, célkitűzés és a Maslow-piramis",
    "subtitle": "A célok tudatosítása, a sikerélmény pszichológiája, a szükséglethierarchia és a teljesítménymotivációs attitűdök",
    "readMinutes": 7,
    "sections": [
      {
        "heading": "Miért fontos tudatosítani a céljainkat? (A SMART elv)",
        "paragraphs": [
          "A **motiváció** az a belső (intrinzik – pl. mozgás öröme, fejlődés iránti vágy) vagy külső (extrinzik – pl. érem, dicséret, küllem) késztetés, amely cselekvésre indítja, irányítja és fenntartja a sportolót. A motiváció akkor válik tartós, cselekvő erővé, ha konkrét, tudatosan megfogalmazott **célokhoz** kapcsolódik.",
          "Az aerobik- és edzéselméleti módszertan is kiemeli: sokkal eredményesebb a munka olyan sportolókkal és fitneszvendégekkel, akik pontosan értik, mit és miért csinálnak. A tudatosított cél iránytűként működik: segít priorizálni, átlendít a fáradtságon vagy a holtpontokon, lehetővé teszi az edzésterv pontos felépítését, és objektíven mérhetővé teszi a haladást."
        ],
        "bullets": [
          "**S – Specifikus (konkrét):** Pontosan megfogalmazott cél (pl. nem „fittebb akarok lenni”, hanem „5 km-t szeretnék megállás nélkül lefutni”).",
          "**M – Mérhető:** Számokkal, idővel, ismétlésszámmal vagy teszteredménnyel ellenőrizhető.",
          "**A – Elérhető / Ambiciózus (Achievable):** Kihívást jelent, de a sportoló adottságaihoz és élethelyzetéhez mérten teljesíthető.",
          "**R – Reális / Releváns:** Valóban a sportoló saját belső vágyaival és értékrendjével összhangban álló cél.",
          "**T – Időhöz kötött (Time-bound):** Konkrét határidővel rendelkezik (pl. „12 héten belül”), amely struktúrát és lendületet ad.",
          "**Célszintek:** A távoli, nagy célokat mindig bontsuk le rövid távú **részcélokra** (heti/havi mérföldkövekre), és a puszta *eredménycélok* (helyezés, testsúly) mellett hangsúlyozzuk a sportoló által közvetlenül irányítható *folyamatcélokat* (heti 3 edzés, helyes guggolástechnika)."
        ],
        "callouts": [
          {
            "type": "tipp",
            "title": "Edzői célkitűző beszélgetés",
            "content": "Fogalmaztasd meg vendégeddel írásban is a 4–8 hetes reális céljait, majd néhány hét elteltével kérdezz rá, hol tart az úton! A nyomon követés megerősíti az elköteleződést és láthatóvá teszi az addigi fejlődést."
          }
        ]
      },
      {
        "heading": "Hogyan járul hozzá a sikerélmény a céljaink eléréséhez?",
        "paragraphs": [
          "A **sikerélmény** a célirányos erőfeszítés eredményeként megélt pozitív érzelmi visszajelzés. Biológiai szinten az agy jutalmazó rendszerét (dopaminfelszabadulás) aktiválja, pszichológiai szinten pedig növeli az **önbizalmat** és az **énhatékonyság** (self-efficacy) érzését – vagyis azt a belső hitet, hogy „képes vagyok megoldani a feladatot”.",
          "Ha a sportoló vagy fitneszvendég rendszeresen átél kisebb-nagyobb sikerélményeket a részcélok teljesítése során, csökken a szorongása, erősödik a belső motivációja, és örömmel tér vissza a következő edzésre. A tartós sikerélmény-hiány ezzel szemben gyors elkedvetlenedéshez, önbizalomvesztéshez és a sport abbahagyásához (lemorzsolódáshoz) vezet."
        ],
        "bullets": [
          "**Optimális kihívási szint:** A túl könnyű feladat nem ad valódi sikerélményt (unalmat okoz), a túl nehéz pedig kudarcot és frusztrációt szül – az edző művészete a kettő közötti fejlesztő sáv (Csíkszentmihályi-féle *flow*-csatorna) megtalálása.",
          "**Közbeeső részcélok:** Egy távoli cél (pl. 15 kg fogyás vagy bajnoki dobogó) esetén az apró részsikerek (első 2 kg, +5 fekvőtámasz, tisztább lépéskombináció) tartják fenn a lendületet.",
          "**Folyamatos pozitív visszacsatolás:** A konkrét, őszinte dicséret és a fejlődés tudatosítása felerősíti a sikerélmény hatását – különösen kezdők vagy szorongó tanítványok esetén."
        ],
        "callouts": []
      },
      {
        "heading": "A Maslow-féle szükségletpiramis egymásra épülő szintjei",
        "paragraphs": [
          "Abraham Maslow humanisztikus pszichológus híres **szükséglethierarchiája** (Maslow-piramis) az emberi motivációkat öt egymásra épülő szintre rendezi. Az elmélet alapelve, hogy az alsóbb négy szintet képező **hiányszükségletek** bizonyos fokú kielégítése alapozza meg a magasabb szintű, úgynevezett **növekedési szükségletek** (önmegvalósítás) megjelenését.",
          "Az edző számára a piramis gyakorlati iránytű: hiába várunk csúcsteljesítményt és kreatív önmegvalósítást egy sportolótól, ha közben éhes, kimerült (fiziológiai szint), nem érzi magát biztonságban a csoportban (biztonsági szint), vagy kiközösítve érzi magát (valahová tartozás szintje)."
        ],
        "bullets": [
          "**1. Fiziológiai (biológiai) szükségletek (alap):** Légzés, víz, táplálék, alvás, pihenés, hőszabályozás, alapvető mozgásigény. *Sportban:* megfelelő folyadékpótlás, táplálkozás, regeneráció, szellőztetett terem.",
          "**2. Biztonsági szükségletek:** Fizikai épség, sérülésmentesség, kiszámíthatóság, rend, érzelmi biztonság, félelemmentes légkör. *Sportban:* biztonságos gyakorlatválasztás, szabályok, következetes és támogató edzői jelenlét.",
          "**3. Szeretet és valahová tartozás (szociális) szükséglete:** Elfogadás, közösségi élmény, csapatszellem, barátságok, emberi kapcsolatok. *Sportban:* név szerinti megszólítás, befogadó csoportlégkör, csapatélmény.",
          "**4. Megbecsülés és elismerés (önbecsülés) szükséglete:** Mások elismerése (dicséret, tisztelet, eredmények) és belső kompetenciaérzés, önbizalom. *Sportban:* a fejlődés észrevétele, őszinte dicséret, elért teljesítmények ünneplése.",
          "**5. Önmegvalósítás szükséglete (csúcs):** A saját tehetség, képességek és lehetőségek teljes kibontakoztatása, kreativitás, csúcsélmény (flow), önmagunk meghaladása. *(Maslow későbbi bővítésében a megismerési/kognitív, esztétikai és önmagán túlmutató transzcendencia igényeket is említette.)*"
        ],
        "callouts": [
          {
            "type": "pelda",
            "title": "Maslow-piramis egy esti fitneszórán",
            "content": "Egy kezdő vendég az első óráján elsősorban a 2. (biztonság: „nem fogok lesérülni vagy nevetségessé válni?”) és a 3. szinten (tartozás: „befogadnak-e?”) mozog. Ha az edző mosolyogva üdvözli, bemutatkozik, néven szólítja és biztonságos alternatívát kínál a nehéz gyakorlatokra, máris megnyílik az út a 4–5. szintű fejlődés felé."
          }
        ]
      },
      {
        "heading": "Sikerorientált és kudarckerülő attitűd",
        "paragraphs": [
          "Atkinson teljesítménymotivációs modellje alapján a sportolók két alapvetően eltérő beállítódással (attitűddel) közelíthetnek a kihívásokhoz és a téthelyzetekhez: **sikerorientált (sikerkereső)** vagy **kudarckerülő** módon.",
          "A két attitűd közötti alapvető különbség abban rejlik, hogy a cselekvést a **siker elérésének öröme és a fejlődés vágya**, vagy pedig a **kudarctól, hibázástól és megszégyenüléstől való félelem** irányítja-e. Mindez látványosan megmutatkozik a célválasztásban, a hibákhoz való viszonyban és a téthelyzetben nyújtott teljesítményben."
        ],
        "bullets": [
          "**Sikerorientált (sikerkereső) attitűd:** A kihívást izgalmas lehetőségnek tekinti. Reális, közepesen nehéz, fejlesztő célokat választ (ahol kb. 50% a siker esélye). A kudarcot nem a saját értéktelensége bizonyítékaként, hanem tanulási visszajelzésként kezeli; belső kontrollos (saját munkájában látja a kulcsot), ezért vereség után is kitartó marad.",
          "**Kudarckerülő attitűd:** A hibázástól és a negatív megítéléstől fél. Gyakran *szélsőséges célokat* választ: vagy túl könnyűt (ahol garantált, hogy nem bukik el), vagy irreálisan nehezet (ahol a kudarc „bocsánatos”, hiszen senki nem várta el a sikert). Téthelyzetben feszült, leblokkol, hajlamos külső kifogásokat keresni, és hamarabb feladja.",
          "**Edzői átformálás:** A kudarckerülő sportolót ne eredménykényszerrel, hanem apró, biztosan teljesíthető részcélokkal, hibázást megengedő légkörrel és az *erőfeszítés* (nem kizárólag a győzelem) elismerésével segíthetjük át a sikerorientált gondolkodás felé."
        ],
        "callouts": [
          {
            "type": "figyelem",
            "title": "A kudarckerülő paradox célválasztása",
            "content": "Vizsgán gyakori kérdés! A kudarckerülő sportoló nemcsak a túl könnyű, hanem a megvalósíthatatlanul nehéz célokat is kedvelheti – mert ha egy világbajnoktól kap ki, az nem sérti az önértékelését, míg egy egyenlő erejű ellenfél elleni vereségtől retteg."
          }
        ]
      }
    ]
  },
  {
    "id": "psz-ch-3",
    "subjectId": "pszichologia",
    "order": 3,
    "title": "Szorongás, agresszió és stresszkezelés a sportban",
    "subtitle": "A szorongás jelei és elhárító mechanizmusai, az agresszió lélektana, a szimpatikus stresszreakció és az edzői stresszoldás eszközei",
    "readMinutes": 8,
    "sections": [
      {
        "heading": "Hogyan ismerhetjük fel a szorongást és milyen elhárító mechanizmusok léteznek?",
        "paragraphs": [
          "A **szorongás** olyan feszült, nyugtalan, fenyegetettség-érzéssel járó érzelmi állapot, amely valós vagy vélt veszély (pl. kudarc, megfelelési kényszer, megszégyenülés, sérülés) elővételezésekor lép fel. Megkülönböztetünk helyzetfüggő *állapotszorongást* (pl. verseny előtt) és tartós személyiségvonásként jelen lévő *vonásszorongást*.",
          "A sportoló szorongását az edző **testi (szomatikus)**, **lelki (kognitív)** és **viselkedéses** jelekből egyaránt felismerheti. Ha a belső feszültség túl erőssé válik, a psziché gyakran tudattalan **szorongás-elhárító (énvédő) mechanizmusokkal** (Sigmund Freud nyomán) próbálja megvédeni az énképét és csökkenteni a lelki fájdalmat."
        ],
        "bullets": [
          "**A szorongás testi jelei:** Fokozott izzadás, végtag- és kézremegés, szapora szívverés és felületes légzés, izommerevség/görcsösség, gyomorgörcs, hányinger, gyakori mosdólátogatás, sápadtság, alvás- vagy étvágyzavar.",
          "**A szorongás lelki és viselkedéses jelei:** Szétszórtság, feledékenység, bizonytalan fellépés, negatív belső monológ („úgysem fog menni”), ingerlékenység vagy visszahúzódás, pótcselekvések, darabos-koordinálatlan mozgás, kifogáskeresés a feladat vagy a verseny elkerülésére.",
          "**Elfojtás (represszió):** A kínos kudarcok, félelmek vagy fájdalmas emlékek kiszorítása a tudatból.",
          "**Tagadás (negáció):** A fenyegető valóság (pl. fáradtság, sérülés, gyengébb felkészültség) el nem fogadása.",
          "**Racionalizálás:** Logikusnak hangzó utólagos kifogások gyártása a kudarc megmagyarázására („rossz volt a pálya”, „fájt a cipőm”).",
          "**Projekció (kivetítés):** Saját hibáink, félelmeink vagy indulataink áthárítása másokra (bíróra, csapattársra, edzőre).",
          "**Regresszió:** Stressz hatására éretlenebb, gyermeki viselkedésre való visszacsúszás (duzzogás, hiszti, sírás, dacoskodás).",
          "**Áttolás (eltolás):** A felgyülemlett harag levezetése egy biztonságosabb célponton (pl. ütő eldobása, gyengébb társ bántása).",
          "**Kompenzáció / túlkompenzáció és reakcióképzés:** A vélt gyengeség túlzott ellensúlyozása, illetve a belső félelem leplezése ellentétes viselkedéssel (pl. túlzott magabiztossággal, nagyképűséggel).",
          "**Szublimáció (érett, konstruktív mechanizmus):** A belső feszültség és indulat társadalmilag hasznos, értékes tevékenységbe – például intenzív, sportszerű edzésmunkába – való átalakítása."
        ],
        "callouts": [
          {
            "type": "pelda",
            "title": "A három rajtállapot a Fitness Company Edzéselmélet jegyzete szerint",
            "content": "Verseny előtt a szorongás szintje alapján három állapot alakulhat ki: a **rajtkészség** az optimális, kontrollált izgalom; a **rajtláz** a túlzott szimpatikus túlsúly (remegés, idegesség, kapkodás, korai kifulladás – edzői támogatással és rituálékkal jól kezelhető); a **rajtapátia** pedig a gátlás, fásultság, kibúvókeresés állapota (személyiségbeli gyökerei miatt sportpszichológus segítsége szükséges)."
          }
        ]
      },
      {
        "heading": "Az agresszió pszichológiai értelmezése és a kiváltó stresszkeltő események",
        "paragraphs": [
          "Pszichológiai aspektusból az **agresszió** minden olyan szándékos fizikai, verbális vagy lelki megnyilvánulás, amely más személynek, tárgynak vagy akár önmagunknak (*autoagresszió*) kárt, fájdalmat, sérelmet kíván okozni. A sportban rendkívül fontos elhatárolni az **ellenséges agressziót** (célja a másik bántása, megalázása – elfogadhatatlan), az **instrumentális (eszközjellegű) agressziót** (kemény fizikai küzdelem egy cél elérése érdekében, amelynél fennáll a szabályszegés veszélye) és az **asszertivitást** (határozott, energikus, bátor, de maximálisan szabálykövető és tiszteletteljes küzdőszellem – ez a kívánatos sportolói magatartás!).",
          "Selye János stresszelmélete különbséget tesz a mozgósító, pozitív **eustressz** és a túlterhelő, kártékony **distressz** között. A frusztráció–agresszió összefüggés szerint, ha egy fontos cél elérésében tartós akadályba ütközünk, frusztráció keletkezik, amely a személyiségtípustól függően befelé fordulva **szorongásba**, kifelé fordulva pedig **agresszióba** csaphat át."
        ],
        "bullets": [
          "**Teljesítmény- és megfelelési stresszorok:** Irreálisan magas szülői, edzői vagy saját elvárások, nagy tétű verseny, bajnoki kiesés vagy vizsgahelyzet.",
          "**Kudarcok és akadályoztatás:** Tartós vereségsorozat, stagnálás, formahanyatlás, sérülés vagy az újrasérüléstől való félelem.",
          "**Társas és igazságtalansági stresszorok:** Igazságtalannak megélt bírói vagy edzői döntés, csapattársak közötti rivalizálás, konfliktus az edzővel, megszégyenítés.",
          "**Életvezetési és fizikai túlterhelés:** Túledzettség, alváshiány, kimerültség, valamint a sporton kívüli (iskolai, munkahelyi, családi, anyagi) problémák halmozódása."
        ],
        "callouts": []
      },
      {
        "heading": "A szimpatikus idegrendszer aktiválódása és a tartós stressz betegségei",
        "paragraphs": [
          "Amikor a szervezetet stresszinger éri, bekapcsol a vegetatív idegrendszer **szimpatikus ága**, elindítva az úgynevezett **„üss vagy fuss” (fight-or-flight)** vészreakciót. A mellékvesevelőből **adrenalin** és **noradrenalin** (majd elhúzódó stressznél a mellékvesekéregből **kortizol**) áramlik a véráramba, amely pillanatok alatt harcra vagy menekülésre készíti fel a testet.",
          "Rövid távon ez a reakció életmentő és a sportteljesítményt is segíti (ez a rajtkészség élettani alapja). Ha azonban a stresszkeltő események **tartósan fennállnak**, a szervezet nem tud visszatérni a regenerációt biztosító paraszimpatikus egyensúlyba, a kimerülés szakaszába jut, és súlyos **pszichoszomatikus (lelki eredetű testi)**, illetve mentális betegségek alakulhatnak ki."
        ],
        "bullets": [
          "**Szimpatikus aktiváció – keringés:** Megemelkedik a szívfrekvencia (pulzus), nő a vérnyomás, fokozódik a vérkeringés, a vér a vázizmok felé áramlik.",
          "**Szimpatikus aktiváció – légzés és anyagcsere:** Tágulnak a hörgők, emelkedik a légzésszám és az oxigénfelvétel; az adrenalin hatására a máj glikogénraktáraiból glükóz (vércukor) szabadul fel a véráramba a gyors energiaellátásért.",
          "**Szimpatikus aktiváció – emésztés és egyéb szervek:** Csökken az emésztőrendszer működése (szájszárazság, az így felszabaduló vér az izmokhoz jut), kitágulnak a pupillák, fokozódik az izzadás és az izomtónus.",
          "**Tartós stressz – szív- és érrendszeri betegségek:** Magas vérnyomás (hipertónia), érelmeszesedés, szívritmuszavarok, szívinfarktus és stroke fokozott kockázata.",
          "**Tartós stressz – emésztőrendszeri betegségek:** Gyomor- és nyombélfekély, reflux, krónikus gyomorhurut, irritábilis bél szindróma (IBS).",
          "**Tartós stressz – immun-, ideg-, hormon- és mozgásszervi zavarok:** Legyengült immunrendszer (gyakori fertőzések, allergiák, autoimmun fellángolások), alvászavar, migrén, szorongásos zavarok, depresszió, kiégés (burnout), tartós nyak-/hátizomfeszülés, 2-es típusú cukorbetegség, hormonális/menstruációs zavarok, bőrbetegségek (ekcéma, pikkelysömör)."
        ],
        "callouts": [
          {
            "type": "figyelem",
            "title": "Túledzettség és vegetatív egyensúly",
            "content": "Az Edzéselmélet jegyzet szerint a tartós komplex (fizikai + mentális) stressz a vegetatív idegrendszer zavarához, azaz túledzettséghez vezethet: a **basedovoid** típusnál a szimpatikus izgalmi tünetek (magas nyugalmi pulzus, nyugtalanság, alvászavar), míg az **addisonoid** típusnál a paraszimpatikus gátló tünetek (kedvetlenség, flegmatikus reakciók) kerülnek túlsúlyba."
          }
        ]
      },
      {
        "heading": "A sportoktató eszközei a stresszterhelés enyhítésére",
        "paragraphs": [
          "A rendszeres, mértékletes testmozgás önmagában is az egyik leghatékonyabb természetes stresszlevezető, hiszen lebontja a felhalmozódott stresszhormonokat és endorfinokat szabadít fel. A sportoktatónak azonban ezen túl is gazdag fizikai, mentális és pedagógiai eszköztára van arra, hogy csökkentse tanítványai feszültségét, és segítse a paraszimpatikus, regeneráló állapot elérését."
        ],
        "bullets": [
          "**Tudatos edzéstervezés és levezetés:** A terhelés és pihenés optimális aránya, fokozatosság, változatosság; az edzés végén kötelező, nyugtató levezetés (könnyű aerob mozgás, statikus nyújtás), amely visszabillenti a szervezetet paraszimpatikus túlsúlyba.",
          "**Légző- és relaxációs technikák:** Lassú, mély hasi légzés (hosszabb kilégzéssel), Jacobson-féle progresszív izomrelaxáció, Schultz-féle autogén tréning, vezetett nyújtás és csendes elcsendesedés.",
          "**Mentális eszközök és rituálék:** Pozitív vizualizáció (a sikeres végrehajtás elképzelése), figyelemelterelő verseny előtti rituálék (alapos bemelegítés, masszázs), pozitív önbeszéd.",
          "**Támogató pedagógiai légkör:** Reális részcélok, az eredménykényszer levétele, hibázást megengedő biztonságos közeg, őszinte dicséret, humor, jó hangulatú zene, edzés utáni közös „kibeszélés” és aktív meghallgatás.",
          "**Komplex regeneráció és szakmai háló:** Megfelelő alvásra, táplálkozásra, szaunára/masszázsra való figyelemfelhívás, súlyos esetekben pedig sportpszichológus bevonása."
        ],
        "callouts": [
          {
            "type": "tipp",
            "title": "A 4–6 légzéstechnika az edzés végén",
            "content": "Már 2–3 perc tudatos hasi légzés (4 másodperc belégzés orron, 6 másodperc lassú kilégzés szájon) a nyújtás végén mérhetően aktiválja a bolygóideget (nervus vagus), csökkenti a pulzust és segíti a vendégeket abban, hogy feltöltődve, oldottan távozzanak az óráról."
          }
        ]
      }
    ]
  },
  {
    "id": "psz-ch-4",
    "subjectId": "pszichologia",
    "order": 4,
    "title": "Sportpedagógia és edzői vezetési stílusok",
    "subtitle": "A sportpedagógiai műveltség jelentősége, a jó sportpedagógus ismérvei, vezetői képességek és a négy edzői stílus",
    "readMinutes": 7,
    "sections": [
      {
        "heading": "Miért fontos a sportpedagógiai felkészültség és milyen a jó sportpedagógus?",
        "paragraphs": [
          "A **sportpedagógia** a testnevelés és a sport területén zajló tudatos oktatási, nevelési és személyiségformálási folyamatok tudománya. Az edző munkája messze túlmutat a gyakorlatok bemutatásán és az ismétlésszámok diktálásán: értékrendet közvetít, életmódot formál, mozgást tanít és közösséget vezet.",
          "Sportpedagógiai ismeretek nélkül a legjobb saját sportmúlttal rendelkező edző sem tudja hatékonyan átadni a tudását, korosztályhoz és fejlettségi szinthez igazítani a módszereit, fenntartani a fegyelmet vagy motiválni a különböző személyiségű tanítványokat. A jó sportpedagógus szakmai tudása, emberi hitelessége és kommunikációs kultúrája egységet alkot."
        ],
        "bullets": [
          "**Szakmai felkészültség és igényesség:** Szilárd edzéselméleti, anatómiai és módszertani tudás, alapos órai felkészülés, folyamatos továbbképzés.",
          "**Hitelesség és példamutatás:** Maga is úgy él, ahogyan tanít (pontosság, sportszerűség, egészséges életvitel, etikus magatartás).",
          "**Empátia és emberismeret:** Érzékeny a tanítványok testi-lelki állapotára, felismeri egyéni igényeiket és gátlásaikat.",
          "**Világos, pozitív kommunikáció:** Összhangban lévő verbális és nonverbális kommunikáció (testbeszéd, szemkontaktus, mosoly – az Aerobik jegyzet szerint a vendégek már az első 20 másodpercben véleményt alkotnak rólunk!), rövid, egyértelmű instrukciók, bőséges pozitív visszacsatolás.",
          "**Következetesség, igazságosság és türelem:** Kiszámítható szabályok, részrehajlásmentes bánásmód, nyugodt, építő hibajavítás.",
          "**Kreativitás és rugalmasság:** Képes változatos, élményszerű foglalkozásokat tartani és rugalmasan reagálni a csoport pillanatnyi állapotára."
        ],
        "callouts": []
      },
      {
        "heading": "A jó vezetői képességek fontossága az edzői munkában",
        "paragraphs": [
          "Különösen csapatok és nagyobb edzéscsoportok esetében az edző **vezetői szerepet** is betölt. Egy csoportban eltérő személyiségű, ambíciójú, háttérrel és képességgel rendelkező emberek találkoznak: erős, hiteles vezetés nélkül a csapat könnyen szétesik, felerősödik a rivalizálás, eluralkodik a fegyelmezetlenség, és elmarad a közös eredmény.",
          "A valódi vezetői tekintély nem a hangoskodásból vagy félelemkeltésből fakad, hanem a szakmai hozzáértésből, a következetességből, a határozottságból és a tanítványok iránti őszinte felelősségvállalásból."
        ],
        "bullets": [
          "**Irány- és célkijelölés:** Világos jövőképet, közös célokat és érthető szabályrendszert ad a csapatnak.",
          "**Szerepek összehangolása:** Képes az egyéni erősségeket a közös cél szolgálatába állítani, hogy mindenki megtalálja a helyét.",
          "**Döntésképesség és felelősségvállalás:** Téthelyzetben, válságban vagy sérülésnél nyugodtan, határozottan dönt, és vállalja a felelősséget a csapatáért.",
          "**Konfliktuskezelés és inspiráció:** Idejében észreveszi és igazságosan kezeli a belső feszültségeket, nehéz helyzetben is lelkesíteni tudja a közösséget."
        ],
        "callouts": [
          {
            "type": "figyelem",
            "title": "Előkészület = hiteles vezetés",
            "content": "Az Aerobik jegyzet külön hangsúlyozza: nincs lehangolóbb egy kapkodva improvizáló edzőnél. Ha az óra előtt alaposan megtervezed az edzés célját, szerkezetét és eszközeit, magabiztosságot és kompetenciát sugárzol – ez a csoport bizalmának alapja!"
          }
        ]
      },
      {
        "heading": "A négy alapvető edzői stílus: harmonikus, normatív, liberális és autonóm",
        "paragraphs": [
          "A sportpedagógiai gyakorlatban négy meghatározó edzői/oktatói típust szokás megkülönböztetni annak alapján, hogyan viszonyul az edző a **követelményekhez (feladathoz)**, a **szabályokhoz**, az **emberi kapcsolatokhoz** és a **sportoló önállóságához**. A négy stílus ismerete segít az önreflexióban és abban, hogy a megfelelő helyzetben a leghatékonyabb megközelítést válasszuk."
        ],
        "bullets": [
          "**1. Harmonikus edzői típus:** Egyensúlyban egyesíti a magas szakmai igényességet (feladatközpontúság) és az emberséges, empatikus légkört (kapcsolatközpontúság). Világosak a céljai és a szabályai, következetes, ugyanakkor nyitott a sportolók véleményére, párbeszédet folytat, dicsér és támogat. Hosszú távon ez teremti meg a legstabilabb motivációt, bizalmat és csapatkohéziót.",
          "**2. Normatív edzői stílus:** Erősen szabály-, rendszer-, fegyelem- és teljesítményközpontú (tekintélyelvű/direktív jegyekkel). Az edző pontosan meghatározza az elvárásokat, a normákat és a végrehajtás módját, szigorúan számonkér, a döntéseket egyedül hozza meg; az egyéni igények és érzelmek másodlagosak. *Előnye:* gyors rendteremtés, magas fegyelem, balesetveszélyes vagy krízishelyzetben hatékony. *Hátránya:* tartósan alkalmazva elnyomja a kreativitást, növeli a szorongást és az edzőtől való függést.",
          "**3. Liberális oktatói attitűd:** Megengedő, ráhagyó (laissez-faire) stílus, kevés iránymutatással, laza keretekkel és gyenge kontrollal. Az edző nagy szabadságot ad a résztvevőknek, kerüli a szigorú szabályozást, a számonkérést és a konfliktusokat. *Előnye:* nagyon tapasztalt, belsőleg erősen motivált felnőttek kötetlen rekreációjánál jó hangulatot adhat. *Hátránya:* gyerekeknél, kezdőknél vagy csapatoknál bizonytalanságot, fegyelmezetlenséget, alacsony fejlődést, klikkesedést és akár balesetveszélyt okoz.",
          "**4. Autonóm típusú edző:** A sportoló tudatos **önállóságára, felelősségvállalására és belső motivációjára** építő, mentoráló stílus (nem tévesztendő össze az autokratikussal!). Partnerként kezeli a tanítványt, elmagyarázza a szakmai összefüggéseket, kérdezéssel gondolkodtatja, és fokozatosan átadja neki a döntési felelősséget (pl. egyéni edzésnapló, taktikai megoldások, terhelés-önmegfigyelés). Különösen érett, haladó és felnőtt sportolóknál rendkívül eredményes."
        ],
        "callouts": [
          {
            "type": "tipp",
            "title": "Ne keverd össze az autonóm és az autokratikus fogalmat!",
            "content": "Vizsgán gyakori csapda: az *autokratikus* parancsoló, egyeduralkodó stílust jelent (közel áll a szélsőséges normatívhoz), míg az **autonóm edző** éppen ellenkezőleg: a sportoló önállóságát, független döntéshozatalát és belső felelősségtudatát fejleszti!"
          }
        ]
      }
    ]
  },
  {
    "id": "psz-ch-5",
    "subjectId": "pszichologia",
    "order": 5,
    "title": "Korosztályos nevelés és sportolóvá nevelés",
    "subtitle": "Sportoktatás és sportolóvá nevelés különbsége, adottságok felismerése, valamint a 6–12, 12–18 éves és felnőtt korosztály pedagógiai feladatai",
    "readMinutes": 8,
    "sections": [
      {
        "heading": "Sportoktatás vagy sportolóvá nevelés? És miért kulcsfontosságú az adottságok felismerése?",
        "paragraphs": [
          "A **sportoktatás** szűkebb, elsősorban technikai-didaktikai tevékenység: egy adott sportág mozgásanyagának, szabályainak, technikájának és taktikájának megtanítását jelenti. Ezzel szemben a **sportolóvá nevelés** jóval tágabb, egész személyiséget átfogó pedagógiai folyamat: nemcsak sportmozgásokat tanít, hanem kialakítja a sportszerűséget (fair play), a kitartást, a kudarctűrést, az önfegyelmet, a csapatszellemet, az egészséges életmódot és a mozgás iránti élethosszig tartó belső igényt.",
          "Mindkét folyamat sikerének alapfeltétele, hogy az edző korán és pontosan felismerje tanítványa **fizikai és mentális adottságait**. A személyre szabott fejlesztés révén elkerülhető a túlterhelés, a folyamatos kudarcélmény és a tehetségek elkallódása, miközben a sportoló az erősségeire támaszkodva érhet el valódi sikereket."
        ],
        "bullets": [
          "**Fizikai adottságok felismerése:** Testalkat, növekedési ütem (biológiai vs. naptári életkor!), izomrost-arány, veleszületett gyorsaság, állóképesség, erő, hajlékonyság, egyensúly és koordinációs érzék.",
          "**Mentális adottságok felismerése:** Személyiségtípus, figyelmi és koncentrációs képesség, monotóniatűrés, stressz- és téttűrés, kreativitás, döntéshozatali gyorsaság, tanulási csatorna (vizuális, auditív, kinesztetikus), csapat- vagy egyéni sport iránti affinitás.",
          "**Gyakorlati haszna:** Optimális sportág- és posztválasztás, reális célkitűzés, biztonságos terhelésadagolás, hatékonyabb motiválás és a lemorzsolódás megelőzése."
        ],
        "callouts": [
          {
            "type": "pelda",
            "title": "A biológiai és naptári kor különbsége",
            "content": "Két 11 éves gyermek között akár 2–3 év biológiai érettségi eltérés is lehet. A korán érő (akcelerált) gyermek átmenetileg gyorsabbnak, erősebbnek tűnhet, míg a későn érő (retardált) társának esetleg kiváló koordinációja és játékolvasása van – az okos edző nem csupán az azonnali fizikai fölény alapján ítél!"
          }
        ]
      },
      {
        "heading": "Nevelési feladatok a 6–12 éves korosztályban (kisiskoláskor)",
        "paragraphs": [
          "A 6–12 éves életkor a mozgástanulás „aranykora”: a gyermekek természetes mozgásigénye hatalmas, utánzóképességük kiváló, koordinációjuk és ügyességük rendkívül gyorsan fejlődik. Ugyanakkor figyelmük még nem tartós, gyorsan fáradnak (bár gyorsan is regenerálódnak), az anaerob energianyerésük és a csontok növekedési centrumai még sérülékenyek, és erősen kötődnek a felnőtt tekintélyszemélyhez, az edzőhöz.",
          "Ebben a korban a legfőbb sportpedagógiai cél **a mozgás megszerettetése** és a sokoldalú fizikai-erkölcsi alapok lerakása – nem pedig a korai, egyoldalú élsport-specializáció vagy a túlzott győzelmi kényszer!"
        ],
        "bullets": [
          "**Élmény és játékosság:** Változatos, játékos, vidám feladatokkal lekötni a gyermekek figyelmét; kerülni a hosszú, monoton gyakorlást és a kizárólagos eredményhajszolást.",
          "**Sokoldalú alapozás:** Ügyesség, egyensúly, ritmusérzék, természetes mozgásformák (futás, ugrás, kúszás, labdakezelés) és helyes testtartás fejlesztése; nehéz súlyzós erőedzés és kimerítő anaerob terhelés kerülése.",
          "**Alapvető szokások és értékek kialakítása:** Pontosság, rendtartás, személyes higiénia, szabályok elfogadása, fair play, a győzelem és vereség helyes feldolgozása, társak tisztelete.",
          "**Sikerélmény és egészségtudatosság:** Minden gyermek kapjon dicséretet és sikerélményt; rövid, érthető tippekkel alapozzuk meg az egészséges életmódot (folyadékfogyasztás, helyes tartás, aktív szabadidő)."
        ],
        "callouts": [
          {
            "type": "figyelem",
            "title": "Élettani és figyelmi sajátosságok gyerekeknél",
            "content": "Az Aerobik jegyzet kiemeli: a 8–18 éves fiatalok jelentős részénél fordul elő tartáshiba (50–65%) és túlsúly (kb. 30%). Gyermekeknél mindig biztosíts gyakori ivásszünetet (könnyebben túlhevülnek), és azonnal állítsd meg a terhelést, ha sápadt száj–orr háromszöget látsz – ez a keringési túlterhelés jele!"
          }
        ]
      },
      {
        "heading": "Személyiségformáló nevelési helyzetek a 12–18 éves korosztályban (serdülő- és ifjúkor)",
        "paragraphs": [
          "A 12–18 éves időszak a legviharosabb, egyben legizgalmasabb személyiségformáló korszak. A hirtelen testi-hormonális változások átmenetileg megbonthatják a mozgáskoordinációt és bizonytalanná tehetik a testképet. Pszichésen az **identitáskeresés**, az önállósodási vágy, a felnőtt tekintélyek megkérdőjelezése, az érzelmi hullámzás és a **kortárscsoport (barátok, csapat)** erőteljes felértékelődése jellemzi ezt a kort.",
          "Ebben a korosztályban a legnagyobb a sportból való lemorzsolódás kockázata (tanulmányi terhek, más érdeklődési körök, megfelelési nyomás miatt), ezért az edző nevelői érzékenysége döntő jelentőségű."
        ],
        "bullets": [
          "**Partneri kommunikáció és hitelesség:** A gyermekkori utasítgatás már ellenállást vált ki – érvelő, tiszteletteljes, őszinte, következetes és hiteles felnőtt példaképre van szükségük.",
          "**Identitás, önbizalom és testkép támogatása:** A testi változások normalizálása, a gúnyolódás kizárása, az egyéni erősségek és a kemény munka elismerése.",
          "**Önállóság és felelősségvállalás nevelése:** A sportolók fokozatos bevonása a célkitűzésbe, edzésértékelésbe és a csapat szabályainak alakításába.",
          "**Kudarc-, siker- és konfliktuskezelés:** A vereségek méltósággal való elviselése, az elbizakodottság megelőzése, a kortársak közötti rivalizálás és klikkesedés kezelése.",
          "**Prevenció és életvezetés:** A káros szenvedélyek (dohányzás, alkohol, energiaital-túlzás, doppingszerek) elleni hiteles felvilágosítás, valamint a sport és a tanulás egyensúlyának támogatása."
        ],
        "callouts": []
      },
      {
        "heading": "Felnőtt sportolók nevelése: plusz lehetőségek a sportos életmód kialakításában",
        "paragraphs": [
          "A felnőtt korosztály (18 év felettiek, rekreációs és amatőr sportolók, idősebbek) saját, tudatos elhatározásból érkezik az edzésre – gyakran egészségmegőrzési, alakformálási, stresszoldási vagy közösségi céllal. Bár kialakult szokásaikon néha nehezebb változtatni, és gyakran küzdenek időhiánnyal vagy munkahelyi kimerültséggel, az edző számára **egyedülálló plusz nevelési lehetőségeket** kínálnak.",
          "A felnőttek érett gondolkodására, felelősségtudatára és saját egészségük iránti igényére építve a sportot az életminőség tartós emelésének eszközévé tehetjük."
        ],
        "bullets": [
          "**Tudatosságra és megértésre építés:** Érthetően megoszthatjuk velük az anatómiai, élettani, edzéselméleti és táplálkozási összefüggéseket (pl. miért fontos a pulzuszóna, a bemelegítés, a stretching, a regeneráció), így tudatos, belső meggyőződésből követik az ajánlásokat.",
          "**Holisztikus életmód-formálás:** Az edzésen túl segíthetünk a napi rutin átalakításában (táplálkozás, folyadékbevitel, minőségi alvás, munkahelyi stresszoldás, gerincvédelem, prevenció).",
          "**Partneri együttműködés és önirányítás:** Közös, reális célok kitűzése, visszajelzések beépítése, a saját test jelzéseinek (terhelhetőség, fáradtság) tudatos megismerése.",
          "**Közösségi erő és családi mintaközvetítés (multiplikátor hatás):** A felnőtt sportoló nemcsak saját életminőségét javítja, hanem pozitív, aktív életmódmintát ad gyermekeinek, párjának és környezetének is!"
        ],
        "callouts": [
          {
            "type": "tipp",
            "title": "Idősebb felnőttek motiválása",
            "content": "Idősebb vendégeknél (csökkenő izomtömeg, csontsűrűség és koordináció) különösen fontos a türelem, a hosszabb bemelegítés, az életkorhoz illő zene és a sikerélményt adó, egyszerűbb kombinációk. A sport számukra az önállóság megőrzését és értékes társas közösséget is jelent."
          }
        ]
      }
    ]
  },
  {
    "id": "psz-ch-6",
    "subjectId": "pszichologia",
    "order": 6,
    "title": "Módszertan, készségfejlesztés és csapatépítés",
    "subtitle": "A gazdag módszertani repertoár értéke, a készségfejlesztés pedagógiai lépései és a sikeres csapat formálása",
    "readMinutes": 7,
    "sections": [
      {
        "heading": "Miért fontos, hogy edzőként jól bevált módszertani repertoárral rendelkezzünk?",
        "paragraphs": [
          "A **módszertani repertoár** azoknak az oktatási, magyarázati, szemléltetési, hibajavítási, szervezési és motivációs eljárásoknak az összessége, amelyeket az edző magabiztosan és célzottan tud alkalmazni. Mivel nincs két egyforma sportoló vagy két teljesen egyforma edzésnap, egyetlen „sablonmódszer” soha nem lesz mindenkinél eredményes.",
          "A résztvevők eltérő korúak, edzettségi szintűek, személyiségtípusúak és tanulási stílusúak (van, aki látás – vizuális –, van, aki hallás – auditív –, és van, aki mozgásérzékelés – kinesztetikus – útján tanul gyorsabban). A sokoldalú módszertani eszköztár garantálja, hogy az edző minden helyzetben megtalálja a tanítványhoz vezető legrövidebb, legbiztonságosabb utat."
        ],
        "bullets": [
          "**Differenciálás és személyre szabás:** Különböző nehézségi szintek (progressziók/regressziók), eltérő magyarázatok és hibajavítási fogások alkalmazása ugyanazon az órán belül is.",
          "**Monotónia megtörése és motiváció:** A változatos gyakorlatok, eszközök, játékos elemek és edzésmódszerek ébren tartják az érdeklődést és megelőzik a kiégést.",
          "**Rugalmas reagálás váratlan helyzetekre:** Ha a csoport fáradtabb, kisebb a létszám, hiányzik egy eszköz vagy egy gyakorlat nem működik, a felkészült edző zökkenőmentesen tud váltani.",
          "**Hatékonyság és szakmai hitelesség:** Gyorsabb mozgástanulás, kevesebb sérülés, gördülékeny óravezetés és megerősödő bizalom az edző iránt."
        ],
        "callouts": [
          {
            "type": "tipp",
            "title": "A három alapvető didaktikai elv",
            "content": "Minden mozgástanítás és órafelépítés gerince a Fitness Company módszertanában is szereplő három örök szabály: **1. Az egyszerűtől a bonyolult felé**, **2. Az ismerttől az ismeretlen felé**, **3. A könnyűtől a nehéz felé**!"
          }
        ]
      },
      {
        "heading": "A készségfejlesztés pedagógiai menete",
        "paragraphs": [
          "A készség olyan magas szintre fejlesztett, **automatizált, gazdaságos és gördülékeny** mozgáscselekvés, amelynek végrehajtása már minimális tudatos figyelmet igényel. A készségfejlesztés szigorú pedagógiai és motoros tanulási törvényszerűségeket követ (amelyet az Edzéselmélet jegyzet a *kognitív → asszociatív → autonóm* fázisokkal és a *durva → finom → kreatív koordináció* lépéseivel is leír)."
        ],
        "bullets": [
          "**1. Ráhangolás, motiválás és célkitűzés:** A tanuló megérti és elfogadja, mi az új mozgás célja és haszna saját fejlődése szempontjából (fáradtságmentes állapotban, az edzés fő részének elején!).",
          "**2. Ismeretközlés – megnevezés, magyarázat és bemutatás (kognitív fázis):** Az edző megnevezi a mozgást, röviden elmagyarázza a lényegét (túl sok részlet nélkül), majd hibátlanul bemutatja (élőben, több szögből, videón) → kialakul a belső mozgáskép.",
          "**3. Első próbálkozások – durva koordinációs szint:** Könnyített feltételek (lassabb tempó, egyszerűbb szer, közvetlen segítségnyújtás, rész–egész bontás), biztonságos és támogató környezet. A mozgás még darabos; itt a fő, durva hibákat javítjuk ki bátorító módon.",
          "**4. Gyakorlás, pontosítás és hibajavítás – finom koordinációs szint (asszociatív fázis):** Sok ismétléssel a végrehajtás folyamatossá és zárttá válik. Több érzékszervi csatorna (verbális, vizuális, kinesztetikus – pl. tükör, videóelemzés) bevonásával csiszoljuk a részleteket, feltárva a hibák okait. Kerülni kell a még nem stabilizált mozgás túl korai éles téthelyzetbe vitelét!",
          "**5. Megszilárdítás és változó alkalmazás – kreatív koordinációs szint (autonóm fázis):** A készség automatizálódik, felszabadul a figyelem a taktikára és a környezetre. Nehezített, változó és versenyszituációkban gyakoroltatjuk a biztos, stabil alkalmazásért.",
          "**6. Ellenőrzés, értékelés és megerősítés:** Folyamatos pozitív visszacsatolás, a fejlődés tudatosítása; figyelemmel a **transzfer** (korábbi hasonló készség segítő hatása) és az **interferencia** (zavaró/gátló hatás) jelenségére."
        ],
        "callouts": [
          {
            "type": "figyelem",
            "title": "Hibajavítás előtt mindig keresd az okot!",
            "content": "Ne csak a tünetet kiabáld be! Ellenőrizd: megértette-e a feladatot a sportoló, elegendő-e az erőnléte/hajlékonysága, fél-e valamitől, vagy egy korábbi hibás beidegződés (interferencia) zavarja? Mindig erősítsd meg pozitívan, amint sikerült a korrekció!"
          }
        ]
      },
      {
        "heading": "Hogyan formáljunk csoportból csapatot? (Tuckman-fázisok)",
        "paragraphs": [
          "Nem minden együtt edző közösség csapat. A **csoport** csupán egy térben és időben együtt lévő, hasonló tevékenységet végző egyének összessége (ahol mindenki a saját célját nézi). A **csapat** ezzel szemben közös célért küzdő, egymásra utalt, összetartó közösség, ahol a kölcsönös támogatás révén **szinergia** jön létre – vagyis az egész többet ér, mint az egyes tagok teljesítményének puszta összege.",
          "Bruce Tuckman modellje szerint a csoportból való csapattá válás természetes, törvényszerű fejlődési szakaszokon megy keresztül, amelyekben az edzőnek mindig más-más támogató szerepe van:"
        ],
        "bullets": [
          "**1. Alakulás (Forming):** Ismerkedés, udvarias távolságtartás, bizonytalanság, erős támaszkodás az edzőre. *Edzői feladat:* biztonságos légkör, ismerkedés segítése, világos keretek és közös célok megadása.",
          "**2. Viharzás (Storming):** Felmerülnek az első súrlódások, szerepkonfliktusok, rivalizálás, határok tesztelése. *Edzői feladat:* ne ijedjen meg tőle – következetes, igazságos, nyílt konfliktuskezeléssel és párbeszéddel segítse át a csapatot ezen a természetes szakaszon!",
          "**3. Normázás (Norming):** Kialakulnak és elfogadottá válnak a közös szabályok, értékek, szerepek; erősödik a bizalom és a „mi-tudat”. *Edzői feladat:* a pozitív csapatnormák, közös hagyományok és együttműködés megerősítése.",
          "**4. Működés (Performing):** Magas összhang, kölcsönös bizalom, önálló problémamegoldás és csúcsteljesítmény. *Edzői feladat:* finomhangolás, autonómia támogatása, új kihívások biztosítása. *(5. Lezárás / Adjourning: szezon vagy projekt vége – közös értékelés és ünneplés.)*",
          "**Gyakorlati csapatépítő eszközök:** Közösen elfogadott célok és csapatkódex, tiszta szerepkörök, csapatépítő játékok és közös edzésen kívüli élmények, edzés utáni közös értékelés („kibeszélés”), a klikkesedés megelőzése és az egyéni hozzájárulások elismerése."
        ],
        "callouts": []
      },
      {
        "heading": "Egy jól funkcionáló, sikeres csapat jellemzői",
        "paragraphs": [
          "Egy sikeres, jól működő csapatot nem csupán az érmek száma, hanem a belső működésének minősége, ellenállóképessége és emberi légköre jellemez. Az ilyen közösség nemcsak a győzelmek pillanatában egységes, hanem akkor is összezár, amikor nehézség, sérülés vagy vereség éri."
        ],
        "bullets": [
          "**Közös, világos és mindenki által elfogadott célok:** Minden tag tudja, merre tartanak, és az egyéni ambícióját képes összehangolni a csapat érdekével.",
          "**Erős csapatszellem (kohézió) és pszichológiai biztonság:** Kölcsönös bizalom, tisztelet és elfogadás – a tagok mernek kérdezni, segítséget kérni és felvállalni a hibáikat anélkül, hogy megszégyenítéstől félnének.",
          "**Nyílt, őszinte és kétirányú kommunikáció:** A visszajelzések konstruktívak, az edző és a sportolók között élő párbeszéd működik.",
          "**Világos, elfogadott szereposztás:** Mindenki ismeri a saját feladatát, és elismeri a „háttérmunkát” végző csapattársak értékét is.",
          "**Konstruktív konfliktuskezelés:** A viták nem személyeskedésbe, hanem megoldáskeresésbe torkollnak.",
          "**Közös felelősségvállalás:** A sikert együtt ünneplik, kudarc esetén pedig nem bűnbakot keresnek, hanem közösen elemzik a tanulságokat.",
          "**Hiteles, támogató vezetés és folyamatos fejlődési igény:** A csapat képes tanulni, megújulni és tartósan magas színvonalon teljesíteni."
        ],
        "callouts": [
          {
            "type": "pelda",
            "title": "A „cserepad” próbája",
            "content": "Egy csapat valódi kohézióját legjobban a cserejátékosok vagy a gyengébb napot kifogó tagok viselkedésén lehet lemérni: egy sikeres csapatban a padról is őszintén buzdítják a pályán lévőket, és egy elrontott megoldás után azonnal támogatják, nem pedig hibáztatják egymást."
          }
        ]
      }
    ]
  }
];

export const PSZICHOLOGIA_FLASHCARDS: Flashcard[] = [
  {
    "id": "psz-fc-001",
    "subjectId": "pszichologia",
    "topic": "Sportpszichológia alapjai",
    "question": "Miben segítheti az edző munkáját a pszichológiai előképzettség?",
    "answer": "Segít megérteni a sportolók **érzelmeit, motivációját, tanulási folyamatait és viselkedését**, így az edző az egyéni személyiséghez tudja igazítani a kommunikációt, a terhelést és a hibajavítást. Támogatja a **bizalmi kapcsolat** építését, a konfliktuskezelést, valamint a szorongás, a túledzettség és a kiégés korai felismerését.",
    "tip": "Kapcsold össze Nádori elméletével: a teljesítmény a fizikai teljesítőképesség és a pszichés-nevelési hátterű teljesítőkészség egysége!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-002",
    "subjectId": "pszichologia",
    "topic": "Sportpszichológia alapjai",
    "question": "Ezen belül mire specializálódik a sportpszichológia szakterülete?",
    "answer": "A **sportpszichológia** az alkalmazott pszichológia azon ága, amely a sporttevékenység, az edzés és a versenyzés lélektani törvényszerűségeit vizsgálja és mentális eszközökkel támogatja a sportolót. Fő területei a **teljesítményoptimalizálás** (koncentráció, mentális tréning, rajtállapot-szabályozás), a **motiváció és célkitűzés**, a **stressz- és szorongáskezelés**, a csapatkohézió építése, valamint a sérülés utáni pszichés rehabilitáció és a kiégés megelőzése.",
    "tip": "Emeld ki, hogy a versenysport mellett a rekreációs/fitnesz sportban az egészséges életmódhoz való tartós kötődés erősítése is kulcsfeladata!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-003",
    "subjectId": "pszichologia",
    "topic": "Személyiség és típusok",
    "question": "Mit értünk a személyiség fogalma alatt?",
    "answer": "A **személyiség** az egyén testi és lelki tulajdonságainak egyedi, viszonylag állandó, mégis fejlődésre képes, **dinamikus rendszere**, amely meghatározza gondolkodását, érzelmeit és viselkedését. Az **öröklött biológiai adottságok** (temperamentum) és a **környezeti-nevelési hatások** (jellem, értékrend, szokások, tapasztalatok) kölcsönhatásából alakul ki.",
    "tip": "A három kulcsszó vizsgán: egyedi + viszonylag állandó + dinamikusan fejlődő/formálható (öröklés × környezet).",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-004",
    "subjectId": "pszichologia",
    "topic": "Személyiség és típusok",
    "question": "Milyen alap személyiségtípusokat ismerünk?",
    "answer": "A klasszikus **Hippokratész–Galénosz-féle 4 temperamentumtípus**: a **szangvinikus** (élénk, optimista, társaságkedvelő, stabil extravertált), a **kolerikus** (energikus, céltudatos, lobbanékony, labilis extravertált), a **melankolikus** (precíz, érzékeny, önkritikus, szorongásra hajlamos, labilis introvertált) és a **flegmatikus** (nyugodt, kitartó, nehezebben mozdítható, stabil introvertált). Emellett fontos az **introverzió–extraverzió** (befelé vs. kifelé fordulás) tengely is; a valóságban a legtöbb ember kevert típus.",
    "tip": "Mind a 4 típusnál tudj mondani 1 edzői trükköt: melankolikusnak sok bátorítás, kolerikusnak higgadt keretek, szangvinikusnak fókusz, flegmatikusnak aktív ösztönzés!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-005",
    "subjectId": "pszichologia",
    "topic": "Motiváció és célkitűzés",
    "question": "Miért fontos tudatosítani a céljainkat?",
    "answer": "A tudatosított cél **irányt, értelmet és fókuszt** ad az edzésmunkának, segít megtervezni a konkrét lépéseket és objektíven mérhetővé teszi a fejlődést. Fenntartja a **motivációt és elköteleződést** a fáradtság, a monotónia és a holtpontok idején is; különösen hatékony, ha a **SMART elv** (specifikus, mérhető, elérhető, reális, időhöz kötött) mentén, részcélokra bontva fogalmazzuk meg.",
    "tip": "Mindig egészítsd ki a hosszú távú eredménycélt rövid távú, közvetlenül irányítható folyamatcélokkal!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-006",
    "subjectId": "pszichologia",
    "topic": "Motiváció és célkitűzés",
    "question": "Hogyan járul hozzá a sikerélmény céljaink eléréséhez?",
    "answer": "A **sikerélmény** pozitív érzelmi megerősítést (jutalmazó hatást) nyújt, amely növeli az **önbizalmat** és az **énhatékonyság** érzését („képes vagyok rá”). A közbeeső részcélok elérésével átélt sikerek csökkentik a szorongást, fenntartják a **belső motivációt**, megelőzik a lemorzsolódást, és újabb, magasabb kihívások vállalására ösztönöznek.",
    "tip": "Edzőként az optimális kihívási szint (se túl könnyű, se túl nehéz) és a folyamatos, őszinte dicséret biztosítja a sikerélményt.",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-007",
    "subjectId": "pszichologia",
    "topic": "Motiváció és célkitűzés",
    "question": "Milyen egymásra épülő szintjei vannak a Maslow-féle szükséglet piramisnak?",
    "answer": "Alulról felfelé öt alapvető szint épül egymásra: **1. fiziológiai (biológiai) szükségletek** (táplálék, víz, alvás, mozgás), **2. biztonsági szükségletek** (fizikai-lelki biztonság, kiszámíthatóság), **3. szeretet és valahová tartozás** (elfogadás, közösség, csapat), **4. megbecsülés és elismerés** (dicséret, státusz, önbecsülés), és a csúcson az **5. önmegvalósítás** (tehetség kibontakoztatása, csúcsteljesítmény). Az alsóbb négy hiányszükséglet kielégítése teremti meg a felsőbb növekedési szint alapját.",
    "tip": "Ha egy sportoló fáradt vagy nem érzi magát biztonságban a csoportban (1–2. szint), nem várhatsz tőle kreatív csúcsteljesítményt (5. szint)!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-008",
    "subjectId": "pszichologia",
    "topic": "Motiváció és célkitűzés",
    "question": "Mi az alapvető különbség a sikerorientált és a kudarckerülő attitűd között?",
    "answer": "A **sikerorientált** sportolót a győzelem és a fejlődés öröme motiválja: reális, közepesen nehéz kihívásokat választ, a hibát tanulási lehetőségnek látja, belső kontrollos és kitartó. A **kudarckerülő** sportolót ezzel szemben a hibázástól és szégyentől való félelem vezérli: szélsőséges célokat választ (túl könnyűt a biztos sikerért, vagy irreálisan nehezet, hogy a kudarc menthető legyen), téthelyzetben leblokkol és gyakran külső kifogásokba menekül.",
    "tip": "Kudarckerülő tanítványnál ne az eredményt, hanem az erőfeszítést és a fejlődést dicsérd, és adj biztosan teljesíthető részcélokat!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-009",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "question": "Hogyan ismerhetjük fel, hogy a sportolónk szorong?",
    "answer": "A szorongásnak **testi (szomatikus)** jelei az izzadás, kéz-/végtagremegés, szapora pulzus és felületes légzés, izommerevség, gyomorgörcs, hányinger, sápadtság vagy alvászavar. **Lelki és viselkedéses** jelei a szétszórtság, feledékenység, bizonytalanság, negatív önbeszéd, ingerlékenység vagy visszahúzódás, pótcselekvések, görcsös-koordinálatlan mozgás és a feladat alóli kifogáskeresés.",
    "tip": "Figyelj a változásra: ha egy egyébként jó mozgású sportoló hirtelen merevvé, feledékennyé vagy szokatlanul hallgataggá válik, gyanakodj szorongásra!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-010",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "question": "Milyen szorongás elhárító mechanizmusokat ismerünk?",
    "answer": "A leggyakoribb tudattalan énvédő mechanizmusok az **elfojtás** (kínos élmények kiszorítása a tudatból), a **tagadás** (a valóság el nem fogadása), a **racionalizálás** (logikusnak tűnő kifogások gyártása), a **projekció** (saját hibák/indulatok másokra vetítése), a **regresszió** (éretlenebb viselkedésbe való visszacsúszás) és az **áttolás** (düh levezetése biztonságosabb célponton). Ide tartozik még a **kompenzáció**, a **reakcióképzés**, valamint a legérettebb, konstruktív forma: a **szublimáció** (a feszültség hasznos, pl. sportszerű edzésmunkába való átalakítása).",
    "tip": "Vizsgán legalább 5–6 mechanizmust tudj név szerint és egy rövid sportpéldával elmondani (pl. racionalizálás = „rossz volt a bíró/pálya”)!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-011",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "question": "Pszichológiai aspektusból mit jelent az agresszió?",
    "answer": "Pszichológiai értelemben az **agresszió** olyan szándékos fizikai, verbális vagy lelki cselekvés, amely más személynek, tárgynak vagy önmagunknak (**autoagresszió**) fájdalmat, kárt vagy sérelmet kíván okozni. A sportban megkülönböztetjük az elítélendő **ellenséges agressziót** (szándékos bántás), az **instrumentális agressziót** (kemény fellépés cél eléréséért) és a kívánatos **asszertivitást** (határozott, energikus, de maradéktalanul szabálykövető küzdőszellem).",
    "tip": "Az edző célja soha nem az ellenséges agresszió szítása, hanem az asszertív, szabálykövető küzdőszellem fejlesztése.",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-012",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "question": "Milyen stresszkeltő események vezetnek a szorongás, illetve az agresszió kialakulásához?",
    "answer": "Kiváltó **stresszorok** lehetnek az irreálisan magas edzői, szülői vagy saját elvárások, a nagy tétű versenyek, a tartós kudarcsorozat, a sérülések vagy az attól való félelem, valamint a túledzettség és alváshiány. Gyakori kiváltó még az igazságtalannak megélt bírói/edzői döntés, a csapaton belüli konfliktus, illetve a magánéleti/iskolai/munkahelyi problémák – a keletkező **frusztráció** befelé fordulva szorongáshoz, kifelé robbanva agresszióhoz vezethet.",
    "tip": "Említsd meg a frusztráció–agresszió kapcsolatot: amikor a sportoló céljának elérését valami blokkolja, a feszültség szorongásban vagy agresszióban tör utat.",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-013",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "question": "Mi történik a szervezetben, amikor stressz hatására aktiválódik a szimpatikus idegrendszer?",
    "answer": "Beindul az **„üss vagy fuss” (fight-or-flight)** vészreakció: a mellékvese **adrenalint** és **noradrenalint** juttat a vérbe. Ennek hatására **nő a pulzus és a vérnyomás**, a vér a vázizmokhoz áramlik, **tágulnak a hörgők és szaporább a légzés**, a máj tartalék glikogénjéből **vércukor** szabadul fel a gyors energiaellátásért, miközben az **emésztőrendszer működése csökken**, tágulnak a pupillák és fokozódik az izzadás.",
    "tip": "Ez a 4 szervrendszeres válasz pontosan megegyezik az Edzéselmélet jegyzet 14.3-as (Rajtállapot) fejezetével – dupla haszon a vizsgán!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-014",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "question": "Milyen betegségek alakulhatnak ki a szervezetünkben, ha a stresszkeltő események tartósan fennálnak?",
    "answer": "A krónikus stressz és a tartósan magas kortizolszint **pszichoszomatikus és szervi betegségekhez** vezet: **szív- és érrendszeri** problémák (magas vérnyomás, szívritmuszavar, érelmeszesedés, infarktus, stroke), **emésztőrendszeri** kórképek (gyomor- és nyombélfekély, reflux, IBS), valamint az **immunrendszer legyengülése** (gyakori fertőzések, allergiák, autoimmun fellángolások). Emellett gyakori az alvászavar, migrén, szorongásos zavar, **depresszió, kiégés (burnout)**, a 2-es típusú cukorbetegség, hormonális zavarok, bőrpanaszok és a krónikus izomfeszülés.",
    "tip": "Rendszerezd szervrendszerenként (keringés, emésztés, immunrendszer, idegrendszer/psziché, mozgásszerv/hormonrendszer), így könnyű hibátlanul felsorolni!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-015",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "question": "Milyen eszközei vannak egy sportoktatónak a stresszterhelés enyhítésére?",
    "answer": "Fizikai-edzésszervezési eszköz az **optimális terhelés–pihenés arány**, a változatosság, a játékosság és a paraszimpatikus túlsúlyt segítő **tudatos levezetés** (könnyű aerob mozgás, nyújtás). Mentális és pedagógiai eszközei a **légző- és relaxációs technikák** (mély hasi légzés, progresszív izomrelaxáció, autogén tréning), a pozitív vizualizáció, a biztonságos és hibázást megengedő légkör, a reális részcélok, az aktív meghallgatás, a humor és a zene – súlyos esetben pedig sportpszichológus bevonása.",
    "tip": "Három oszlopra bontva a legkönnyebb megjegyezni: 1. Edzésszervezés/levezetés, 2. Légzés/relaxáció/mentális technikák, 3. Támogató kommunikáció és légkör.",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-016",
    "subjectId": "pszichologia",
    "topic": "Sportpedagógia alapjai",
    "question": "Miért fontos, hogy egy edző rendelkezzen sportpedagógiai ismeretekkel?",
    "answer": "Mert az edző nem csupán fizikai gyakorlatokat diktál, hanem **tudatos oktatási, nevelési és személyiségformálási folyamatot** irányít. A sportpedagógiai ismeretek teszik lehetővé, hogy a tanítványok **életkorához, fejlettségi szintjéhez és egyéni sajátosságaihoz** igazítsa a módszereket, hiteles értékrendet közvetítsen, fenntartsa a motivációt és hatékonyan kezelje a pedagógiai és fegyelmi helyzeteket.",
    "tip": "Emlékezz: a kiváló saját sportmúlt még nem tesz senkit jó edzővé – a tudás átadásához és a személyiség formálásához sportpedagógia kell!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-017",
    "subjectId": "pszichologia",
    "topic": "Sportpedagógia alapjai",
    "question": "Milyen jellemzői vannak egy jó sportpedagógusnak?",
    "answer": "A jó sportpedagógust **magas szakmai felkészültség**, **hiteles példamutatás** (úgy él, ahogy tanít), **empátia**, türelem, következetesség és igazságosság jellemzi. Kiváló verbális és nonverbális **kommunikációs készséggel** rendelkezik, képes lelkesíteni és pozitívan visszajelezni, rugalmasan és kreatívan alkalmazkodik a csoporthoz, és folyamatosan képzi magát.",
    "tip": "Az Aerobik jegyzet szerint a vendégek már az első 20 másodpercben képet alkotnak rólad a testbeszéded, a mosolyod és a szemkontaktusod alapján!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-018",
    "subjectId": "pszichologia",
    "topic": "Vezetési stílusok",
    "question": "Miért fontos, hogy edzőként (főként csapatok esetén) rendelkezzünk jó vezetői képességekkel?",
    "answer": "Egy csapat különböző személyiségű, ambíciójú és képességű sportolókból áll, akiket **közös cél irányába kell összehangolni**. A jó vezetői képességek biztosítják a világos szabályokat és szereposztást, a hiteles szakmai-emberi tekintélyt, a határozott döntéshozatalt krízishelyzetben, valamint a belső konfliktusok igazságos kezelését – ezek nélkül a csoport fegyelme és kohéziója szétesik.",
    "tip": "A valódi vezetői tekintély nem félelemből, hanem szakmai kompetenciából, következetességből és a csapat iránti felelősségből fakad.",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-019",
    "subjectId": "pszichologia",
    "topic": "Vezetési stílusok",
    "question": "Mi jellemzi a harmónikus edzői típust?",
    "answer": "A **harmonikus edző** optimális egyensúlyban tartja a **szakmai igényességet (feladatközpontúságot)** és az **empatikus, támogató légkört (kapcsolatközpontúságot)**. Következetes és világos kereteket szab, ugyanakkor nyitott a párbeszédre, tiszteli a sportolók személyiségét, bátorít és bevonja őket a közös munkába – hosszú távon ez teremti meg a legmagasabb motivációt és csapatkohéziót.",
    "tip": "Kulcsszó: egyensúly a magas követelmény és az emberséges támogatás között!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-020",
    "subjectId": "pszichologia",
    "topic": "Vezetési stílusok",
    "question": "Mikor mondjuk egy edzőre, hogy normatív stílusú?",
    "answer": "Akkor, ha munkáját szigorú **szabály-, norma-, fegyelem- és teljesítményközpontúság** jellemzi: a döntéseket egyedül hozza meg, pontos végrehajtást és engedelmességet vár el, miközben az egyéni érzelmek és vélemények háttérbe szorulnak. Krízis- vagy balesetveszélyes helyzetekben, illetve gyors rendteremtésnél hasznos lehet, de kizárólagosan és tartósan alkalmazva **csökkenti a kreativitást és növeli a szorongást**.",
    "tip": "A normatív stílus erősen direktív/tekintélyelvű: minden előíráshoz és normához kötött.",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-021",
    "subjectId": "pszichologia",
    "topic": "Vezetési stílusok",
    "question": "Jellemezd a liberális oktatói attitűdöt!",
    "answer": "A **liberális (laissez-faire / ráhagyó)** oktató minimális irányítással és kontrollal dolgozik, nagy szabadságot ad a résztvevőknek, kerüli a szigorú szabályozást, a számonkérést és a konfrontációt. Tapasztalt, erősen motivált felnőttek kötetlen rekreációjában kellemes lehet, de gyerekeknél, kezdőknél vagy csapatoknál **bizonytalansághoz, fegyelmezetlenséghez, alacsony hatékonysághoz és akár sérülésveszélyhez** vezet.",
    "tip": "Ne téveszd össze a barátságos légkört a liberális ráhagyással: a jó edző barátságos, de tartja a biztonságos és szakmai kereteket!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-022",
    "subjectId": "pszichologia",
    "topic": "Vezetési stílusok",
    "question": "Mi jellemzi az autonóm típusú edzőt?",
    "answer": "Az **autonóm típusú edző** a sportoló **önállóságára, tudatosságára és belső felelősségvállalására** építő, mentoráló stílust képvisel. Partneri viszonyban megosztja a szakmai miérteket, kérdésekkel gondolkodtat, és fokozatosan átadja a döntési felelősséget a sportolónak, ami erősíti a **belső motivációt** és a stresszhelyzetben való önálló problémamegoldást.",
    "tip": "Vigyázz! Autonóm ≠ autokratikus! Az autonóm edző független, gondolkodó, felelős sportolót nevel.",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-023",
    "subjectId": "pszichologia",
    "topic": "Korosztályos nevelés",
    "question": "Mi a különbség a sportoktatás és a sportolóvá nevelés között?",
    "answer": "A **sportoktatás** szűkebb, technikai-didaktikai folyamat, amely egy adott sportág mozgásanyagának, szabályainak, technikájának és taktikájának megtanítására fókuszál. A **sportolóvá nevelés** ennél jóval tágabb, holisztikus személyiségformálás: a mozgástanításon túl kialakítja a **sportszerűséget (fair play), kitartást, kudarctűrést, önfegyelmet, csapatszellemet** és az egészséges, sportos életmód iránti tartós belső igényt.",
    "tip": "Rövid összefoglalás: sportoktatás = technika/mozgás megtanítása (teljesítőképesség); sportolóvá nevelés = teljes személyiség és sportolói attitűd formálása (teljesítőkészség).",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-024",
    "subjectId": "pszichologia",
    "topic": "Korosztályos nevelés",
    "question": "Miért fontos edzőként felismerni, hogy a sportolónknak milyen fizikai és mentális adottságai vannak a sport terén?",
    "answer": "A **fizikai adottságok** (testalkat, kondicionális alapok, koordináció, biológiai érettség) és a **mentális adottságok** (személyiségtípus, monotónia- és stressztűrés, figyelem, csapat- vagy egyéni beállítottság) felismerése teszi lehetővé a **személyre szabott edzéstervezést** és a megfelelő sportág- vagy posztválasztást. Segítségével reális célok tűzhetők ki, megelőzhető a túlterhelés és a sérülés, és maximalizálható a sikerélmény.",
    "tip": "Mindig figyelj a naptári és a biológiai életkor közötti eltérésre – különösen gyermek- és serdülőkorban!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-025",
    "subjectId": "pszichologia",
    "topic": "Korosztályos nevelés",
    "question": "Sportpedagógusként milyen nevelési feladataink vannak a 6-12 éves korosztályban?",
    "answer": "A legfőbb feladat a **mozgás megszerettetése** játékos, változatos, örömteli foglalkozásokkal és **sokoldalú alapozással** (a korai túlspecializáció és a túlzott győzelmi kényszer kerülése!). Emellett kiemelt cél az alapvető szokások és értékek (**pontosság, rend, higiénia, szabálytisztelet, fair play, társak elfogadása**) kialakítása, minden gyermek sikerélményhez juttatása és az egészséges életmód alapjainak lerakása.",
    "tip": "A 6–12 éves kor a mozgástanulás „aranykora”, de a gyerekek figyelme még rövid, és növekedési porcaik sérülékenyek – játékosság + sokoldalúság + biztonság!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-026",
    "subjectId": "pszichologia",
    "topic": "Korosztályos nevelés",
    "question": "Milyen személyiségformáló nevelési helyzetek merülnek fel a 12-18 éves korosztály esetén?",
    "answer": "A serdülő- és ifjúkort a hirtelen testi-hormonális változások, az **identitáskeresés**, az önállósodási törekvés, a tekintélyek megkérdőjelezése és a **kortárscsoport** felértékelődése jellemzi. Fontos nevelési feladat a **partneribb, hiteles kommunikáció**, a reális testkép és önbizalom erősítése, a felelősségvállalás fejlesztése, a győzelem/kudarc és a kortárs konfliktusok kezelése, a káros szenvedélyek (dohányzás, alkohol, dopping) megelőzése és a sportból való lemorzsolódás kivédése.",
    "tip": "A kamaszoknál a parancsolgatás ellenállást szül – az őszinte érvelés, a bevonás és a hiteles felnőtt példa működik igazán!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-027",
    "subjectId": "pszichologia",
    "topic": "Korosztályos nevelés",
    "question": "Felnőtt sportolókkal foglalkozva milyen plusz lehetőségeink vannak a személyiség sportos életmódra nevelésében?",
    "answer": "A felnőttek tudatos, önkéntes döntéssel érkeznek, így építhetünk az érett megértésükre: megoszthatjuk velük a **szakmai összefüggéseket** (élettan, pulzuszónák, regeneráció, táplálkozás), ami belső meggyőződésen alapuló életmódváltást eredményez. Partneri módon bevonhatjuk őket a célkitűzésbe, komplex **stresszoldó és egészségmegőrző** rutint alakíthatunk ki, ráadásul a felnőtt sportoló **multiplikátor hatással** pozitív mintát ad saját gyermekeinek és környezetének is.",
    "tip": "A felnőtteknek mindig mondd el a „miértet” (pl. miért jó a levezetés vagy a törzsizom-erősítés) – a megértés megsokszorozza az elköteleződést!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-028",
    "subjectId": "pszichologia",
    "topic": "Módszertan és készségfejlesztés",
    "question": "Miért fontos edzőként, hogy jól bevált módszertani repertoárral rendelkezzünk?",
    "answer": "Mert a tanítványok eltérő korúak, edzettségűek, személyiségűek és **tanulási stílusúak** (vizuális, auditív, kinesztetikus), ezért egyetlen sablonmódszer nem működik mindenkinél. A gazdag módszertani eszköztár lehetővé teszi a **differenciálást**, a **monotónia megtörését**, a váratlan helyzetekhez való rugalmas alkalmazkodást, a gyorsabb és biztonságosabb tanulást, valamint a magabiztos, hiteles óravezetést.",
    "tip": "Ha egy magyarázatot nem ért a vendég, ne hangosabban ismételd ugyanazt – válts módszert (bemutatás, könnyítés, hasonlat, tükör, rész–egész bontás)!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-029",
    "subjectId": "pszichologia",
    "topic": "Módszertan és készségfejlesztés",
    "question": "A készségfejlesztésnek mi a pedagógiai menete?",
    "answer": "1. **Ráhangolás, motiválás és célkitűzés** (értse meg, mit és miért tanul); 2. **Ismeretközlés** (megnevezés, tömör magyarázat és hibátlan bemutatás → belső mozgáskép); 3. **Első próbálkozások – durva koordináció** (könnyített feltételek, biztonság, fő hibák javítása); 4. **Gyakorlás és csiszolás – finom koordináció** (ismétlés, kinesztetikus tudatosítás, részletes hibajavítás); 5. **Megszilárdítás és alkalmazás – kreatív koordináció** (automatizálás, változó/nehezített és téthelyzetek); 6. **Folyamatos ellenőrzés, értékelés és pozitív megerősítés**.",
    "tip": "Végig alkalmazd a 3 didaktikai elvet: egyszerűtől a bonyolultig, ismerttől az ismeretlenig, könnyűtől a nehézig!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-030",
    "subjectId": "pszichologia",
    "topic": "Csapatépítés",
    "question": "Hogyan tudunk egy csoportból csapatot formálni?",
    "answer": "**Közös, mindenki által elfogadott célok és szabályok** kialakításával, tiszta és elismert **szerepkörök** kijelölésével, valamint nyílt, bizalmon alapuló kommunikáció megteremtésével. Fontos a **Tuckman-fázisok** (alakulás → viharzás → normázás → működés) tudatos vezetése, a konfliktusok konstruktív kezelése, a klikkesedés megelőzése, valamint a közös élmények (csapatépítő játékok, edzőtábor, edzés utáni kibeszélés) biztosítása.",
    "tip": "Csoport = egy helyen lévő egyének; Csapat = közös célért összefogó közösség, ahol szinergia (1 + 1 > 2) születik!",
    "isExamQuestion": true
  },
  {
    "id": "psz-fc-031",
    "subjectId": "pszichologia",
    "topic": "Csapatépítés",
    "question": "Hogyan jellemezhetünk egy jól funkcionáló, sikeres csapatot?",
    "answer": "Világos, **közösen vállalt célok**, erős **csapatszellem (kohézió)**, kölcsönös bizalom és **pszichológiai biztonság** jellemzi. Jellemzője még a nyílt, őszinte kommunikáció, a tiszta és elfogadott szereposztás, a konstruktív konfliktuskezelés, a **közös felelősségvállalás** (sikert együtt ünneplik, kudarcnál nem bűnbakot keresnek), valamint a hiteles, támogató vezetés és a folyamatos fejlődési igény.",
    "tip": "A sikeres csapat legbiztosabb próbája a kudarc és a nehéz helyzet: akkor is összezárnak és segítik egymást!",
    "isExamQuestion": true
  }
];

export const PSZICHOLOGIA_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    "id": "psz-q-001",
    "subjectId": "pszichologia",
    "topic": "Személyiség és típusok",
    "type": "multiple-choice",
    "question": "Egy tanítványod rendkívül precíz, lelkiismeretes, mély érzésű, de egy apró hiba után is erősen rágódik és könnyen elbizonytalanodik. Melyik klasszikus temperamentumtípus jellemzői dominálnak nála?",
    "options": [
      "Melankolikus",
      "Kolerikus",
      "Szangvinikus",
      "Flegmatikus"
    ],
    "correctIndex": 0,
    "explanation": "A melankolikus (labilis introvertált) típust a precizitás, alaposság és mély érzelemvilág mellett a fokozott önkritika és szorongási hajlam jellemzi; sok bátorításra és kíméletes visszajelzésre van szüksége."
  },
  {
    "id": "psz-q-002",
    "subjectId": "pszichologia",
    "topic": "Személyiség és típusok",
    "type": "multiple-choice",
    "question": "Melyik párosítás helyes a Hippokratész–Galénosz-féle típusok és az Eysenck-féle dimenziók között?",
    "options": [
      "Kolerikus – stabil introvertált",
      "Szangvinikus – stabil extravertált",
      "Flegmatikus – labilis extravertált",
      "Melankolikus – stabil extravertált"
    ],
    "correctIndex": 1,
    "explanation": "A szangvinikus stabil extravertált (élénk, kiegyensúlyozott, kifelé forduló), míg a kolerikus labilis extravertált, a flegmatikus stabil introvertált, a melankolikus pedig labilis introvertált."
  },
  {
    "id": "psz-q-003",
    "subjectId": "pszichologia",
    "topic": "Személyiség és típusok",
    "type": "true-false",
    "question": "Igaz vagy hamis? A személyiség kizárólag öröklött biológiai tulajdonságokból áll, ezért az edző nevelőmunkával nem tudja befolyásolni.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 1,
    "explanation": "Hamis. A személyiség az öröklött adottságok (temperamentum) és a környezeti-nevelési hatások dinamikus kölcsönhatásából alakul ki; a jellem, a szokások és a megküzdési módok egész életen át formálhatók."
  },
  {
    "id": "psz-q-004",
    "subjectId": "pszichologia",
    "topic": "Sportpszichológia alapjai",
    "type": "multiple-choice",
    "question": "Nádori László felosztása szerint a sportteljesítmény két alapvető összetevője:",
    "options": [
      "Az erő és a hajlékonyság",
      "Az extraverzió és az introverzió",
      "A teljesítőképesség és a teljesítőkészség",
      "A rajtláz és a rajtapátia"
    ],
    "correctIndex": 2,
    "explanation": "A teljesítőképesség (fizikai, technikai, taktikai tudás) képzési folyamat, míg a teljesítőkészség (hozzáállás, motiváció, életrendhez való viszony) nevelési folyamat eredménye; együtt határozzák meg a teljesítményt."
  },
  {
    "id": "psz-q-005",
    "subjectId": "pszichologia",
    "topic": "Motiváció és célkitűzés",
    "type": "multiple-choice",
    "question": "Melyik megfogalmazás felel meg leginkább a SMART célkitűzés elvének?",
    "options": [
      "„Idén szeretnék sokkal jobb formába lendülni és egészségesebben élni.”",
      "„Megpróbálok néha futni járni, ha lesz rá időm.”",
      "„Mindenkinél erősebb akarok lenni a teremben, amint lehet.”",
      "„A következő 10 hétben heti 3 edzéssel 10 perc alatt szeretném lefutni a 2 km-t.”"
    ],
    "correctIndex": 3,
    "explanation": "A helyes válaszban megfogalmazott cél specifikus (2 km futás), mérhető (10 perc alatt, heti 3 edzés), elérhető, reális és időhöz kötött (10 hét), így minden SMART-kritériumnak megfelel."
  },
  {
    "id": "psz-q-006",
    "subjectId": "pszichologia",
    "topic": "Motiváció és célkitűzés",
    "type": "multiple-choice",
    "question": "Mi a helyes, alulról felfelé haladó sorrend a Maslow-féle szükségletpiramisban?",
    "options": [
      "Fiziológiai → Biztonság → Szeretet/valahová tartozás → Megbecsülés/elismerés → Önmegvalósítás",
      "Biztonság → Fiziológiai → Önmegvalósítás → Tartozás → Elismerés",
      "Fiziológiai → Szeretet/tartozás → Biztonság → Megbecsülés → Önmegvalósítás",
      "Biztonság → Fiziológiai → Megbecsülés → Szeretet/tartozás → Önmegvalósítás"
    ],
    "correctIndex": 0,
    "explanation": "A Maslow-piramis öt egymásra épülő szintje alulról felfelé: fiziológiai → biztonsági → szeretet/valahová tartozás → megbecsülés/elismerés → önmegvalósítás."
  },
  {
    "id": "psz-q-007",
    "subjectId": "pszichologia",
    "topic": "Motiváció és célkitűzés",
    "type": "multiple-choice",
    "question": "Egy sportoló az edzésen mindig vagy rendkívül könnyű feladatot választ, vagy szándékosan irreálisan nehéz kihívást keres, a középszintű, valóban fejlesztő feladatokat viszont kerüli. Melyik attitűd jellemző rá?",
    "options": [
      "Sikerorientált attitűd",
      "Kudarckerülő attitűd",
      "Autonóm attitűd",
      "Asszertív attitűd"
    ],
    "correctIndex": 1,
    "explanation": "A kudarckerülő sportoló a szélsőséges célokat részesíti előnyben: a túl könnyűnél biztos a siker, az irreálisan nehéznél pedig a vereség nem sérti az önértékelését."
  },
  {
    "id": "psz-q-008",
    "subjectId": "pszichologia",
    "topic": "Motiváció és célkitűzés",
    "type": "multiple-choice",
    "question": "Csíkszentmihályi Mihály flow-elmélete szerint mi történik, ha egy feladat kihívási szintje tartósan jóval meghaladja a sportoló aktuális képességeit?",
    "options": [
      "Unalom és érdektelenség alakul ki",
      "Azonnali flow-élmény jön létre",
      "Szorongás és frusztráció alakul ki",
      "Automatikusan nő a belső motiváció"
    ],
    "correctIndex": 2,
    "explanation": "A flow a kihívás és a képességek magas szintű egyensúlyánál jön létre; a túl nagy kihívás szorongást, a túl alacsony kihívás pedig unalmat okoz."
  },
  {
    "id": "psz-q-009",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "type": "multiple-choice",
    "question": "Egy elveszített mérkőzés után a játékos azt mondja: „Csak azért kaptunk ki, mert csúszott a talaj és a bíró végig ellenünk fújt.” Melyik szorongás-elhárító mechanizmus jelenik meg itt leginkább?",
    "options": [
      "Szublimáció",
      "Regresszió",
      "Reakcióképzés",
      "Racionalizálás"
    ],
    "correctIndex": 3,
    "explanation": "A racionalizálás során az egyén utólagos, logikusnak tűnő kifogásokkal igyekszik megmagyarázni a kudarcát, hogy megvédje az önértékelését a szorongástól."
  },
  {
    "id": "psz-q-010",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "type": "multiple-choice",
    "question": "Melyik szorongás-elhárító mechanizmus tekinthető a legérettebb, konstruktív formának a sportban?",
    "options": [
      "Szublimáció",
      "Projekció",
      "Elfojtás",
      "Tagadás"
    ],
    "correctIndex": 0,
    "explanation": "A szublimáció során a belső feszültség és indulat társadalmilag értékes, hasznos tevékenységbe – például sportszerű, intenzív edzésmunkába – alakul át."
  },
  {
    "id": "psz-q-011",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "type": "multiple-choice",
    "question": "Egy versenyző a rajt előtt levert, passzív, pesszimista, képtelen bemelegedni, és különféle kifogásokat keres a versenyzés alóli kibúvásra. Milyen rajtállapotról van szó, és mi a helyes edzői lépés?",
    "options": [
      "Rajtkészség – nincs teendő, ez az optimális állapot",
      "Rajtapátia – személyiségbeli gyökerei miatt sportpszichológus bevonása javasolt",
      "Rajtláz – elég egy gyors figyelemelterelő bemelegítés",
      "Eustressz – növelni kell a tétet a motiválásához"
    ],
    "correctIndex": 1,
    "explanation": "A fásultság, félelem, passzivitás és kibúvókeresés a rajtapátia tipikus képe. A Fitness Company Edzéselmélet jegyzete szerint ennek oldásához külső szakember (sportpszichológus) segítsége szükséges."
  },
  {
    "id": "psz-q-012",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "type": "multiple-choice",
    "question": "Mi történik az emésztőrendszerrel és a máj glikogénraktáraival, amikor stressz hatására aktiválódik a szimpatikus idegrendszer?",
    "options": [
      "Az emésztés felgyorsul, a máj pedig elraktározza a vércukrot",
      "Mindkét folyamat teljesen leáll az adrenalin hatására",
      "Az emésztés működése csökken, a máj glikogénjéből pedig vércukor szabadul fel a véráramba",
      "A szimpatikus idegrendszer kizárólag a légzést befolyásolja"
    ],
    "correctIndex": 2,
    "explanation": "Szimpatikus aktivációkor (fight-or-flight) az emésztőrendszer működése csökken (a felszabaduló vér az izmokhoz áramlik), az adrenalin hatására pedig a máj tartalék glikogénje vércukorrá alakulva gyors energiát biztosít."
  },
  {
    "id": "psz-q-013",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "type": "true-false",
    "question": "Igaz vagy hamis? A sportban az asszertivitás az ellenséges agresszió szinonimája, ezért minden formáját tiltani kell az edzésen.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 1,
    "explanation": "Hamis. Az ellenséges agresszió a másik bántására irányul és elítélendő, míg az asszertivitás határozott, energikus, de 100%-ban szabálykövető és tiszteletteljes küzdőszellem, amelyet támogatunk."
  },
  {
    "id": "psz-q-014",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "type": "multiple-choice",
    "question": "Melyik betegségcsoport NEM tartozik a tartós, krónikus stressz tipikus következményei közé?",
    "options": [
      "Magas vérnyomás, szívritmuszavarok és szív-érrendszeri betegségek",
      "Gyomor- és nyombélfekély, reflux, irritábilis bél szindróma (IBS)",
      "Alvászavar, kiégés (burnout), depresszió és legyengült immunrendszer",
      "Veleszületett színvakság és genetikai csontfejlődési rendellenességek"
    ],
    "correctIndex": 3,
    "explanation": "A tartós stressz pszichoszomatikus és szervi betegségeket (keringési, emésztőrendszeri, immun-, hormon- és pszichés zavarokat) okozhat, a veleszületett genetikai eltéréseket azonban nem stressz váltja ki."
  },
  {
    "id": "psz-q-015",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "type": "multiple-choice",
    "question": "Az alábbiak közül melyik a legcélravezetőbb edzői eszköz az edzés végén a „felpörgött” sportoló paraszimpatikus regenerációjának elindítására?",
    "options": [
      "Könnyű aerob levezetés, statikus nyújtás, lassú hasi légzés és pozitív visszajelzés",
      "Egy váratlan, maximális intenzitású sprintverseny beiktatása",
      "A hibák szigorú, hangos felsorolása bemelegítés nélkül",
      "Az edzés hirtelen megszakítása levezetés nélkül"
    ],
    "correctIndex": 0,
    "explanation": "A könnyű levezetés, a nyújtás, a tudatos lassú légzés és a pozitív megerősítés segít a szimpatikus túlsúlyból visszatérni a regenerációt támogató paraszimpatikus állapotba."
  },
  {
    "id": "psz-q-016",
    "subjectId": "pszichologia",
    "topic": "Vezetési stílusok",
    "type": "multiple-choice",
    "question": "Melyik edzői stílusra jellemző, hogy egyensúlyban egyesíti a magas szakmai igényességet (feladatközpontúság) és az empatikus, támogató légkört (kapcsolatközpontúság)?",
    "options": [
      "Normatív stílus",
      "Harmonikus edzői típus",
      "Liberális attitűd",
      "Kudarckerülő típus"
    ],
    "correctIndex": 1,
    "explanation": "A harmonikus edzői típus egyszerre következetes, szakmailag igényes és emberséges, párbeszédre nyitott – hosszú távon ez a legstabilabb és legeredményesebb stílus."
  },
  {
    "id": "psz-q-017",
    "subjectId": "pszichologia",
    "topic": "Vezetési stílusok",
    "type": "multiple-choice",
    "question": "Egy edző partnerként kezeli tapasztalt tanítványait, elmagyarázza az edzéselvek miértjét, kérdezéssel gondolkodtatja őket, és fokozatosan átadja nekik a döntési felelősséget. Melyik típusba sorolható?",
    "options": [
      "Liberális attitűdű edző",
      "Normatív stílusú edző",
      "Autonóm típusú edző",
      "Autokratikus típusú edző"
    ],
    "correctIndex": 2,
    "explanation": "Az autonóm típusú edző a sportolók önállóságára, tudatosságára és belső felelősségvállalására nevel (nem tévesztendő össze az egyeduralkodó autokratikus stílussal!)."
  },
  {
    "id": "psz-q-018",
    "subjectId": "pszichologia",
    "topic": "Vezetési stílusok",
    "type": "multiple-choice",
    "question": "Milyen fő kockázattal jár a liberális (ráhagyó) oktatói attitűd kezdők vagy gyermekcsoportok edzésén?",
    "options": [
      "Túl merev fegyelem és túlzott teljesítménykényszer alakul ki",
      "Semmilyen kockázattal nem jár, mert minden korosztályban ideális",
      "A gyerekek túl gyorsan válnak önálló élversenyzőkké",
      "Bizonytalanság, fegyelmezetlenség, alacsony fejlődés és fokozott balesetveszély léphet fel"
    ],
    "correctIndex": 3,
    "explanation": "A liberális attitűd gyenge keretei és kontrollhiánya kezdőknél és gyerekeknél elbizonytalanodáshoz, rendetlenséghez, alacsony hatékonysághoz és akár sérülésveszélyhez vezet."
  },
  {
    "id": "psz-q-019",
    "subjectId": "pszichologia",
    "topic": "Vezetési stílusok",
    "type": "true-false",
    "question": "Igaz vagy hamis? Bár a normatív edzői stílus hosszú távon csökkentheti a kreativitást, balesetveszélyes vagy krízishelyzetekben az azonnali, határozott irányítás kifejezetten hasznos lehet.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 0,
    "explanation": "Igaz. A normatív stílus kizárólagosan és tartósan alkalmazva gátolja az önállóságot és növelheti a szorongást, de gyors rendteremtést vagy biztonságot igénylő helyzetekben hatékony eszköz."
  },
  {
    "id": "psz-q-020",
    "subjectId": "pszichologia",
    "topic": "Kommunikáció",
    "type": "multiple-choice",
    "question": "A Fitness Company Aerobik jegyzete szerint körülbelül mennyi idő alatt alkotnak az órán résztvevők első, meghatározó képet az edző kompetenciájáról a testbeszéde alapján?",
    "options": [
      "Az első 20 másodperc elteltével",
      "Csak az óra utolsó 10 percében",
      "Három hét közös edzés után",
      "Kizárólag a bizonyítvány megtekintése után"
    ],
    "correctIndex": 0,
    "explanation": "Az Aerobik jegyzet 3.2-es fejezete kiemeli: a résztvevők már az első 20 másodpercben véleményt alkotnak rólunk testtartásunk, mimikánk, gesztusaink és fellépésünk alapján."
  },
  {
    "id": "psz-q-021",
    "subjectId": "pszichologia",
    "topic": "Korosztályos nevelés",
    "type": "multiple-choice",
    "question": "Mi a legfőbb különbség a sportoktatás és a sportolóvá nevelés között?",
    "options": [
      "A sportoktatás csak felnőtteknek, a sportolóvá nevelés csak gyerekeknek szól",
      "A sportoktatás a sportági mozgás és technika megtanítására fókuszál, míg a sportolóvá nevelés a teljes személyiséget, értékrendet és sportos életmódot formálja",
      "A sportoktatás mindig csoportos, a sportolóvá nevelés mindig egyéni",
      "Nincs különbség, a két fogalom teljesen azonos"
    ],
    "correctIndex": 1,
    "explanation": "A sportoktatás szűkebb technikai-didaktikai folyamat, míg a sportolóvá nevelés holisztikus pedagógiai munka, amely a sportszerűséget, kitartást, kudarctűrést és egészséges életmódot is kialakítja."
  },
  {
    "id": "psz-q-022",
    "subjectId": "pszichologia",
    "topic": "Korosztályos nevelés",
    "type": "multiple-choice",
    "question": "Melyik a legfontosabb sportpedagógiai feladat a 6–12 éves korosztályban?",
    "options": [
      "Korai, egyoldalú specializáció és intenzív súlyzós erőedzés bevezetése",
      "A játékos elemek teljes elhagyása a szigorú taktikai fegyelem érdekében",
      "A mozgás megszerettetése, sokoldalú játékos alapozás, alapvető szokások és fair play kialakítása",
      "Kizárólag a legjobb 2–3 tehetség fejlesztése a többiek kárára"
    ],
    "correctIndex": 2,
    "explanation": "Kisiskoláskorban (6–12 év) a mozgás megszerettetése, a sokoldalú ügyesség- és koordinációfejlesztés, a sikerélmény és az alapvető szokások/értékek kialakítása a legfőbb cél; a korai túlspecializáció és nehéz súlyzós terhelés káros."
  },
  {
    "id": "psz-q-023",
    "subjectId": "pszichologia",
    "topic": "Korosztályos nevelés",
    "type": "multiple-choice",
    "question": "Egy 15 éves sportolód hirtelen nőtt 12 cm-t, mozgása átmenetileg ügyetlenebbé vált, és dacosan reagál a parancsolgató hangnemre. Mi a helyes edzői megközelítés ebben a korosztályban?",
    "options": [
      "Még szigorúbb büntetésekkel és nyilvános megszégyenítéssel kell fegyelmezni",
      "Figyelmen kívül kell hagyni a viselkedését és teljesen rá kell hagyni mindent",
      "Azonnal el kell tanácsolni a sporttól, mert elvesztette a tehetségét",
      "Partneribb, tiszteletteljes, érvelő kommunikációval, a testi változások normalizálásával és az önbizalom erősítésével támogatni"
    ],
    "correctIndex": 3,
    "explanation": "A 12–18 éves korosztályban a növekedési ugrás miatti átmeneti koordinációs zavar és az önállósodási igény teljesen természetes; hiteles, partneri kommunikációval és türelmes támogatással előzhető meg a lemorzsolódás."
  },
  {
    "id": "psz-q-024",
    "subjectId": "pszichologia",
    "topic": "Korosztályos nevelés",
    "type": "multiple-choice",
    "question": "Milyen sajátos „plusz lehetősége” van az edzőnek a felnőtt sportolók sportos életmódra nevelésében a gyerekekhez képest?",
    "options": [
      "A felnőttek érett megértésére építve átadhatók az élettani/életmódbeli összefüggések, és rajtuk keresztül a családjukra is pozitív mintát gyakorolhatunk",
      "A felnőttek nem igénylik a dicséretet és a pozitív visszajelzést",
      "A felnőtteknek nincs szükségük bemelegítésre és levezetésre",
      "A felnőtteknél tilos közös célokat kitűzni"
    ],
    "correctIndex": 0,
    "explanation": "A felnőttek önkéntesen, tudatosan sportolnak, ezért a szakmai „miértek” megértése tartós életmódváltáshoz vezet, ráadásul multiplikátor hatással pozitív példát adnak gyermekeiknek és környezetüknek is."
  },
  {
    "id": "psz-q-025",
    "subjectId": "pszichologia",
    "topic": "Módszertan és készségfejlesztés",
    "type": "multiple-choice",
    "question": "Mi a készségfejlesztés (mozgástanítás) helyes sorrendje a koordinációs szintek mentén?",
    "options": [
      "Finom koordináció → Durva koordináció → Kreatív koordináció",
      "Durva koordináció → Finom koordináció → Kreatív koordináció",
      "Kreatív koordináció → Durva koordináció → Finom koordináció",
      "Autonóm fázis → Kognitív fázis → Asszociatív fázis"
    ],
    "correctIndex": 1,
    "explanation": "A sportmozgások tanítása a durva koordinációs szinttől (ismeretközlés, könnyített próbálkozások) a finom koordináción át (részletek csiszolása) a kreatív koordinációs szintig (stabil, változó/téthelyzetbeli alkalmazás) halad."
  },
  {
    "id": "psz-q-026",
    "subjectId": "pszichologia",
    "topic": "Módszertan és készségfejlesztés",
    "type": "true-false",
    "question": "Igaz vagy hamis? A finom koordináció kialakítása közben szakmai hiba a még meg nem szilárdult új mozgást túl korán éles versenyhelyzetben alkalmaztatni, mert az hibás beidegződésekhez vezethet.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 0,
    "explanation": "Igaz. Az Edzéselmélet jegyzet hangsúlyozza, hogy a még nem stabilizált mozgás éles téthelyzetben történő alkalmazása kényszermegoldásokhoz és nehezen javítható hibás beidegződésekhez vezet."
  },
  {
    "id": "psz-q-027",
    "subjectId": "pszichologia",
    "topic": "Módszertan és készségfejlesztés",
    "type": "multiple-choice",
    "question": "Egy teniszező korábban magas szinten röplabdázott, így a fej fölötti nyitómozdulat segíti őt a teniszszerva gyorsabb elsajátításában. Minek nevezzük ezt a jelenséget?",
    "options": [
      "Interferencia",
      "Regresszió",
      "Transzfer",
      "Rajtapátia"
    ],
    "correctIndex": 2,
    "explanation": "A transzfer pozitív átvitel, amely során egy korábban finom koordinációs szintre fejlesztett, hasonló mozgásanyag segíti az új készség gyorsabb elsajátítását."
  },
  {
    "id": "psz-q-028",
    "subjectId": "pszichologia",
    "topic": "Csapatépítés",
    "type": "multiple-choice",
    "question": "Egy újonnan alakult csapatban néhány hét után kisebb viták, szerepkonfliktusok és rivalizálás jelenik meg az edzéseken. Tuckman modellje szerint melyik fázisban jár a csapat?",
    "options": [
      "Alakulás (Forming)",
      "Működés (Performing)",
      "Normázás (Norming)",
      "Viharzás (Storming)"
    ],
    "correctIndex": 3,
    "explanation": "A viharzás (Storming) a csapatfejlődés természetes második szakasza, ahol a szerepek és határok tisztázása közben konfliktusok jelennek meg; következetes, konstruktív edzői kezeléssel vezet át a normázásba."
  },
  {
    "id": "psz-q-029",
    "subjectId": "pszichologia",
    "topic": "Csapatépítés",
    "type": "multiple-choice",
    "question": "Az alábbiak közül melyik NEM jellemző egy jól funkcionáló, sikeres csapatra?",
    "options": [
      "Kudarc esetén gyors bűnbakkeresés és a hibázó tag kiközösítése",
      "Pszichológiai biztonság és őszinte, nyílt kommunikáció",
      "Világos, közösen elfogadott célok és tiszta szereposztás",
      "Közös felelősségvállalás és konstruktív konfliktuskezelés"
    ],
    "correctIndex": 0,
    "explanation": "Egy sikeres csapatban vereség esetén nem bűnbakot keresnek, hanem közösen vállalnak felelősséget és együtt tanulnak a hibákból."
  },
  {
    "id": "psz-q-030",
    "subjectId": "pszichologia",
    "topic": "Szorongás és stresszkezelés",
    "type": "multiple-choice",
    "question": "Melyik túledzettségi típusnál kerülnek túlsúlyba a paraszimpatikus gátló folyamatok (kedvetlenség, flegmatikus reakciók, pihenés iránti vágy), és mi szokta kiváltani?",
    "options": [
      "Basedovoid túledzettség – a fokozatosság hiánya",
      "Addisonoid túledzettség – nagy terjedelmű, monoton edzés és a regeneráció hiánya",
      "Rajtkészség – túlzott bemelegítés",
      "Szuperkompenzáció – túl sok alvás"
    ],
    "correctIndex": 1,
    "explanation": "Az addisonoid (paraszimpatikus túlsúlyú) túledzettséget nagy terjedelmű, monoton terhelés és regenerációhiány okozza, és flegmatikus reakciókkal, kedvetlenséggel jár; változatos, csökkentett terheléssel és őszinte edző–sportoló viszonnyal kezelhető."
  }
];
