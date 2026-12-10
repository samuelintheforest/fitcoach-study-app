import { StudyChapter, Flashcard, QuizQuestion } from '../core/models/study.models';

export const EDZESELMELET_CHAPTERS: StudyChapter[] = [
  {
    "id": "edz-ch-1",
    "subjectId": "edzeselmelet",
    "order": 1,
    "title": "Az edzéselmélet kialakulása",
    "subtitle": "2 rész · ~2 perc",
    "readMinutes": 2,
    "sections": [
      {
        "heading": "1.1 Alapelvek",
        "paragraphs": [
          "A tudomány, mint az emberi ismeretek szisztematizált rendszere, két fő ágra, elméleti és alkalmazott tudományokra osztható.",
          "Az alkalmazott tudomány két alkategóriája a társadalom- és a természettudományok voltak, majd a XX. század bővülő és összekapcsolódó ismeretei egy újabb alkategóriát hívtak életre: a határtudományokat (interdiszciplináris tudományokat). Ezek jellemzője, hogy több tudományág eredményeit, fogalmait ötvözik és bővítik tovább.",
          "A határtudományokhoz tartozik a testnevelés- és sporttudomány is, melyen belül számos alrendszert (vagyis: tantárgyat) különböztethetünk meg. Ezek egyike az általános edzéselmélet, mely a képzés céljának megfelelően ma már két fő területre fókuszál: a korábban szinte kizárólagosan oktatott versenysport-edzéselmélet mellett a piaci igények (a fitnesz- és wellnessirányzatok előretörése, tömegsportban és szabadidősportban résztvevők létszámnövekedése) megteremtették a rekreáció-edzéselmélet kialakulásának és oktatásának feltételeit is."
        ]
      },
      {
        "heading": "1.1 Alapelvek (2. rész)",
        "paragraphs": [
          "A Fitness Company oktatási anyagában a sportági alapműveltség részét képező általános edzéselmélet, és az aerobik, testépítő-, fitnesz és személyi edzői tanfolyamok anyagához szorosan kapcsolódó speciális edzéselmélet és rekreáció-edzéselmélet külön jegyzetben található. Ennek az az oka, hogy a „klasszikus” (általános) edzéselméletben leírtak a fitnesztermi vendégek esetében helyenként módosítást (szemléletváltást) igényelnek.",
          "Ha bárhol ellentmondásba ütközöl, ennek függvényében vesd össze a két jegyzetben leírtakat. (A jobb megértést segíti továbbá, ha magad elé képzeled a két „célszemélyt”: egy versenysportolót és egy átlagos fitnesztermi vendéget!)"
        ]
      }
    ]
  },
  {
    "id": "edz-ch-2",
    "subjectId": "edzeselmelet",
    "order": 2,
    "title": "Az edzés",
    "subtitle": "7 rész · ~4 perc",
    "readMinutes": 4,
    "sections": [
      {
        "heading": "2.1 Az edzés fogalma",
        "paragraphs": [
          "„Az edzés a teljesítményfokozás tudományosan irányított folyamata, amelynek során tervszerűen alakítjuk a sportoló teljesítőképességét (…) és teljesítőkészségét, hogy ezzel sportágában, versenyszámában eredményt érjen el.”[Nádori László: Az edzés elmélete és módszertana] „Az edzés a sportoló magasabb (sport)teljesítménycélok eléréséért folytatott tevékenységének szervezett, a célok által meghatározott testgyakorlatokból, elméleti képzésből és környezeti hatásokból álló egysége.” [Dubecz József: Általános edzéselmélet és módszertan] A két definíció keletkezése között több mint 40 év telt el. A ’80-as évekig a sportot elsősorban a teljesítményközpontúság dominálta, és az edzőképzésben a kiváló versenyzők nevelésére alkalmas sportszakember-gárda létrehozása volt a legfőbb feladat. Nem véletlen tehát, hogy az első definíció központi eleme a tudományosan irányított teljesítményfokozás (=élsport). A 2000es évek elejétől azonban fokozatosan megerősödött a szabadidősport dominanciája (fitnesz, wellness, outdoor, kalandsport stb. irányzatok megjelenése), amely az edzés fogalmának átértelmezésével, valamint az edzőképzés rendszerének átszerveződésével és az edzéselmélet tantárgy anyagának bővülésével járt. Így a 2009-ben megjelent második definíció szövege jobban jellemzi napjaink heterogén összetételű, él- és amatőr sportolókat (így pl. a fitnesztermet látogató vendégeket, az egészség-megőrzési céllal testmozgást végzőket stb.) egyaránt magába foglaló, fizikálisan aktív rétegét."
        ]
      },
      {
        "heading": "2.2 Edzésfeladatok",
        "paragraphs": [
          "A komplex edzői munka a következő főbb területekből áll:"
        ],
        "bullets": [
          "a fizikai és pszichikai terhelések útján történő fejlesztés (pl. erő, állóképesség, hajlékonyság, koncentrációs képesség, fáradtság- és monotonitástűrő képesség stb.);",
          "az adott sportágra jellemző mozgástechnika és taktika oktatása;",
          "szellemi (értelmi) nevelés (pl. alapvető edzéselvek, élettani összefüggések, önálló döntéshozatal stresszhelyzetben, „nyerő” kombinációk és stratégiák kidolgozása stb.);",
          "személyiségformálás (pl. etika, sportszerű viselkedés, önuralom, csapatszellem stb.);",
          "a sportolást támogató életmód és életszemlélet kialakítása (minőségi táplálkozás, megfelelő pihenés, stresszoldás, kiegészítő terápiák alkalmazása, egészségre káros szokások (pl. dohányzás) mellőzése stb.)."
        ]
      },
      {
        "heading": "2.3 Edzésrendszerek",
        "paragraphs": [
          "Edzésrendszernek nevezzük a teljesítményfokozás vagy az elért teljesítményszint fenntartása érdekében végzett, egymásra épülő edzések és versenyek sorozatát. Az edzésrendszert alkotó edzések lehetnek pl. alapozó (erőnléti, állóképességi), sportági mozgástechnikát csiszoló, taktikai, versenyfelkészítő, regeneráló-levezető stb. tréningek.",
          "Az edzésrendszer különböző szakaszokra (ciklusokra, periódusokra) bontható, melyeket részletesen az 5. fejezetben („Edzéstervezés, edzésperiodizáció”) mutatunk be."
        ]
      },
      {
        "heading": "2.4 Edzésmódszerek",
        "paragraphs": [
          "Edzésmódszernek nevezünk valamely meghatározott tulajdonság fejlesztésére szolgáló eljárást. Pl. a hosszú távú állóképesség fejlesztésére alkalmazhatjuk a tartós módszert, gyorsaságfejlesztésre az ismétléses módszert, általános erőfejlesztésre a piramis módszert stb."
        ]
      },
      {
        "heading": "2.5 Edzéseszközök a teljesítményfokozás érdekében",
        "paragraphs": [
          "„A sportoló teljesítményének fokozásában és megtartásában szerepet játszó"
        ],
        "bullets": [
          "testgyakorlatokat, versenyeket, ismereteket (technikai, taktikai, egészségügyi stb.),",
          "ellenőrző próbákat, teszteket, értékelési eljárásokat,",
          "segédeszközöket (szőnyeg, bábu, súlyzó, gumikötél stb.) és",
          "a természet erőit, erőforrásait nevezzük edzéseszközöknek.” [Nádori] Edzéseszköznek számít tehát a hagyományos kéziszerek, edzőberendezések mellett minden olyan „kézzel-foghatatlan” dolog is, mint a mentális felkészülés (pl. autogén tréning, relaxáció, figyelemfókuszálási technikák); a hideg, a szembeszél, a meleg, a nagy páratartalom, a magaslati edzőtáborozás speciális környezetei feltételei; minden olyan adat, információ, vizsgálati eredmény, tudományos felfedezés, amelynek birtokában javul a felkészülés hatékonysága; minden olyan műszer (pl. pulzusmérő óra), mérőeszköz (pl. GPS, radar), szer, készítmény, amely a sportoló fejlődését, teljesítőképességének javulását hivatott támogatni. Az (illegális) edzéseszközökhöz sorolható a fentieken túl a dopping minden formája."
        ]
      },
      {
        "heading": "2.6 Edzésdokumentáció",
        "paragraphs": [
          "„Az edzésdokumentáció az elvégzett edzésre utaló adatok, versenyeredmények szisztematikus gyűjtése, feldolgozásra előkészítése azzal a céllal, hogy a sportoló edzettségének, teljesítményének mindenkori értékelését megkönnyítsük.” [Nádori] Ahhoz, hogy a sportoló edzettségi szintjében bekövetkezett változások (fejlődés, stagnálás, hanyatlás) időben felismerhetők, tárgyilagosan elemezhetők legyenek, azok előidéző okait kideríthessük, így a jól bevált módszerek megismételhetővé, a hibák pedig a későbbiekben elkerülhetővé váljanak, pontosan tudni kell, hogyan zajlott a felkészülés. Ennek érdekében edzésnaplót, valamint verseny- vagy mérkőzésjegyzőkönyvet kell vezetni minden eseményről.",
          "Az adatokat további statisztikák készítése céljából célszerű táblázatos formában (pl. Excel) is gyűjteni.",
          "A versenyző vagy edzője által vezetett edzésnapló minden elvégzett tréningről az alábbi adatokat tartalmazza:"
        ],
        "bullets": [
          "az egyes edzések időpontja és időtartama, típusa/edzéscélja (pl."
        ]
      },
      {
        "heading": "2.6 Edzésdokumentáció (2. rész)",
        "paragraphs": [
          "erőfejlesztő, állóképességi, technikai stb.),"
        ],
        "bullets": [
          "az edzés szakaszainak pontos leírása (bemelegítés jellege és/vagy gyakorlatai; főrész jellege, edzésmódszer, edzéseszközök; levezetés jellege és/vagy gyakorlatai);",
          "az egyes edzésszakaszok terjedelme (megtett táv, felemelt súlyok összmennyisége, elvégzett gyakorlatok száma stb.)",
          "edzésintenzitási adatok (sebesség, fordulatszám, ellenállás, sorozat, ismétlésszám, súly, szívfrekvencia stb.), terhelési és pihenő szakaszok aránya;",
          "az edzést befolyásoló körülmények (időjárási- és terepviszonyok, sportoló állapota stb.) A verseny- és mérkőzésjegyzőkönyveket a rendező megbízottja vezeti és tölti ki, de a sportoló edzője/kísérője is feljegyezheti a számára fontos információkat, pl.:",
          "kezdési időpont (versenyszámonként), környezeti jellemzők (pl. szembeszél/menetszél, levegő vagy víz hőmérséklete, egyéb eredményt befolyásoló tényezők stb.);",
          "a versenyző, a győztes és/vagy a főbb riválisok rész- és végeredményei;",
          "a versenyző szubjektív érzései (rajtláz, elfáradási tünetek jellege és megjelenésük stb.);",
          "az edző rövid összegzése (pozitív tapasztalat, hibák és azok lehetséges okai stb.)."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-3",
    "subjectId": "edzeselmelet",
    "order": 3,
    "title": "Edzettség, teljesítmény, terhelés",
    "subtitle": "23 rész · ~16 perc",
    "readMinutes": 16,
    "sections": [
      {
        "heading": "3.1.1 Az edzettség fogalma",
        "paragraphs": [
          "„Az edzettség az edzés- és versenyterhelések hatására kialakuló állapot; speciális sportbeli teljesítőképesség. (…) Az edzettség abba az irányba változik, amelyikbe az edzés tereli. (…) Az edzéselméleti alapelv az, hogy a folyamatos edzés, az egyén teljesítőképességéhez szabott növekvő terhelés kedvezően befolyásolja az edzettséget. Az edzettségben létrejött változás azonban nem jelentkezik törvényszerűen teljesítményváltozásban. (…) A teljesítmény egyes összetevőit időszakonként hangsúlyosan kell fejleszteni, még akkor is, ha ez a versenyteljesítmény átmeneti gyengüléséhez vezet.” [Nádori] Hogyan értsük mindezt? Az alapvető kondicionális képességek fejlesztése (pl. erő) gyakran szembemegy az egyes speciális sportképességek (pl.",
          "magasfokú mozgáskoordináció) fejlesztésével. Vegyük példának a tornát, ahol mindkettőre nagy szükség van (sőt, ezen kívülpl. robbanékonyságra, hajlékonyságra is). Az alapozó időszak az izomerő fejlesztésére koncentrál – enélkül a sportoló nem tudná végrehajtani pl.",
          "a nehéz tartásos elemeket, egyensúlygyakorlatokat. Ezt az időszakot a versenyteljesítmény szempontjából nézve nem nevezhetnénk túl sikeresnek, mert a formagyakorlat végrehajtási színvonala nem emelkedik (sőt, a mozdulatok kivitelezésének módja, „finomsága” még kissé romolhat is). Az edzettség növekedését követő fázisban a hangsúly átkerül a speciális versenyképességek fejlesztésére."
        ]
      },
      {
        "heading": "3.1.1 Az edzettség fogalma (2. rész)",
        "paragraphs": [
          "Ekkor lehet tovább csiszolni a technikát, melynek alapja, hogy az erőszint növekedésének következtében a sportoló könnyedebben hajtja végre a nehéz elemeket, így több lehetősége van a végrehajtás pontosságára, a mozgások harmonikus kivitelezésére koncentrálni. Az erőszint fejlődése lehetővé teszi további különleges elemek betanulását, amely a versenygyakorlat nehézségi szintjének, értékének növekedésével jár. „Az edzettség és a versenyteljesítmény javulása, változása tehát fáziseltolódással jellemezhető.”[Nádori] Az edzettség fogalma alatt"
        ],
        "bullets": [
          "a) a versenysportban az adott sportágban elért (és a korosztály átlagához viszonyított) jó teljesítőképességet;",
          "b) a szabadidősportban pedig az egyéni adottságok (pl. nem, életkor) figyelembevételével elérhető fittséget (optimális fizikai és pszichikai teljesítőképességet) értjük. Az edzettség mindkét esetben (szabadidősport és versenysport) igen komplex állapot. Többféle összetevőből áll, melyek sportáganként változó arányban veszik ki részüket az optimális végeredményből: pl. egy sakkozónál a pszichikai, egy ökölvívónál pedig a motorikus képességeknek van nagyobb jelentősége, egy sumózónál pedig a testalkat is döntő fontosságú tényező."
        ]
      },
      {
        "heading": "3.1.2 Az edzettség összetevői",
        "paragraphs": [
          "Az edzettség legfontosabb összetevői a következők [Nádori alapján]:",
          "Látható, hogy az edzettség részben a felkészülés, részben örökletes tényezők függvénye.",
          "Természetesen önmagához (egyéni adottságaihoz) viszonyítva, tudatosan szervezett életvitellel és rendszeres, jól felépített testmozgási programmal bárki elérhet egy jó edzettségi szintet."
        ],
        "bullets": [
          "motorikus összetevők (erő, állóképesség, hajlékonyság, gyorsaság, koordináció stb.)",
          "pszichikai összetevők (személyiség, tanult viselkedésminták, beidegződések, stressztűrés stb.)",
          "élettani összetevők (anyagcsere, izomregeneráció, immunrendszer működése stb.)",
          "testalkat (testmagasság, testsúly, csontozat-, izomtömeg-, testzsír-arány, erősíthetőség stb.)."
        ]
      },
      {
        "heading": "3.1.2 Az edzettség összetevői (2. rész)",
        "paragraphs": [
          "Az élversenyzői karrierhez azonban ennél többre van szükség: ahol századmásodperceken múlik a győzelem, ott a (doppingot, mint illegális módszert nem számítva) legtökéletesebb edzésfelkészülés is kevés, ha a genetikai adottságok nem támogatják az adott sporttevékenység legmagasabb szintű végrehajtását.",
          "Ezért fontos a versenysportolói pályafutás legelején (ideális esetben 9-10 éves korban) egy komplex vizsgálat elvégzése, amely a testalkaton (várható testmagasság, izom- és csonttömeg aránya, erősíthetőség, hízásra való hajlam stb.) kívül az aerob kapacitás mértékét és fejleszthetőségét, esetleg a mentális képességeket is felméri és azok várható határait megbecsli.",
          "A szabadidősportban ezeknek az információknak kisebb jelentősége van: legfőképpen a gyermekkori sportágválasztást segíthetik elő. Ha olyan mozgásformát ajánlunk a gyermeknek, amelyhez jó adottságai vannak, akkor abban valószínűleg több sikerélményt szerez, és remélhetőleg szívesen, rendszeresen, és hosszú távon fogja űzni az általa is kedvelt sporttevékenységet."
        ]
      },
      {
        "heading": "3.2.1 A teljesítmény és annak összetevői",
        "paragraphs": [
          "A sportoló aktuális teljesítményszintje a fentiekben felsorolt edzettségi összetevők",
          "„A teljesítmény a személyiség működési színvonalát teljes összetettségében tükröző, adott időpontra értelmezett megnyilvánulása. (…) A teljesítmény alapja a kialakult edzettségi szint, de a pillanatnyi környezeti körülmények befolyásolják a tudatosan szabályozott tevékenység látható színvonalát. A sportteljesítmény alakulásában a természeti és szociális környezet hatása az átlagot meghaladó módon jelentkezik, és az edzettség határait szélesebb sávban mutatja.” [Dubecz] „Teljesítmény-összetevőn a sportoló személyéhez kapcsolódó, edzéssel befolyásolható tulajdonságot, illetve tulajdonságok együttesét értjük, amely meghatározott szerepet játszik az adott sportteljesítményben. A sportteljesítmény elemzésében két alapvető összetevőt kell figyelembe vennünk. Az egyik a sportoló teljesítőképessége, a másik pedig a teljesítőkészsége.",
          "Sportteljesítmény szempontjából a teljesítőképesség és a teljesítőkészség egymással kölcsönös összefüggésben állnak, együtt fejtik kihatásukat az edzés és a versenyzés folyamatában; a csúcsteljesítmény eléréséhez mindkét összetevő magas színvonala szükséges."
        ],
        "bullets": [
          "kölcsönhatásának,",
          "azok pillanatnyi állapotának és",
          "az adott sportágban betöltött fontosságának függvénye, mint ahogy azt „Az edzettség fogalma” alcím utolsó bekezdésében, a sakkozó, ökölvívó és sumózó példájával már alátámasztottuk.",
          "Teljesítőképességen a fizikai képességet (erőt, mozgásgyorsaságot, állóképességet, hajlékonyságot stb.), továbbá a sportág technikájában, taktikájában nyújtott teljesítményeket (…), egyéb ismereteket, értelmi képességeket, illetve ezek együttesét értjük.",
          "A sportoló teljesítőkészsége tükrözi edzőjéhez, továbbá sportágához, környezetéhez, életrendjéhez való viszonyát.” [Nádori] A teljesítőképesség tehát egy hosszabb-rövidebb képzési (tanulási-tanítási) folyamat, a teljesítőkészség pedig egy nevelési folyamat eredménye. Mindkét összetevő fejlesztése fontos edzői feladat, de a fejlesztés sikere vagy kudarca nem csak az edzőn múlik: a teljesítőképességet pl. a genetikai adottságok, valamint a környezeti-szociális körülmények, a teljesítőkészséget pedig a „hozott minták” (szülőktől átvett erkölcsi-etikai alapelvek, beállítódások stb.) nagymértékben befolyásolják."
        ]
      },
      {
        "heading": "3.2.2 Az edzettség ellenőrzése",
        "paragraphs": [
          "Az edzettségi összetevők rendszeres mérése és azok összefüggéseinek elemzése nélkül a sportoló teljesítménye és sportformája csupán a véletlenen múlik, illetve az edzéstervezés is csak ötletszerűen, nem pedig tényekre és adatokra alapozottan történik. Enélkül az élsportban lehetetlen a tartósan kiegyensúlyozott, magas szintű forma elérése.",
          "Az edzettség- és teljesítménydiagnosztikai eljárások főbb csoportjai a következők:",
          "Az egyes tesztek eredményét nem csak külön-külön, de együttesen is javasolt értékelni, mivel gyakran előfordul, hogy az egyik (mérési) területen tapasztalt „gyengeségre” a másik mérés eredménye ad magyarázatot."
        ],
        "bullets": [
          "motorikus próbák (a kondicionális képességek, a koordinációs képességek és a sportági technika felmérése);",
          "sportorvosi tesztek (a keringési és légzési rendszer, az izomrendszer és az anyagcsere élettani teljesítőképességének meghatározása);",
          "pszichológiai tesztek (az intelligencia felmérése, a személyiség és gondolkodásmód megismerése, a szenzomotorikus teljesítmény (pl. reakcióidő) meghatározása);",
          "versenyteljesítmény-megfigyelések (mérkőzésen, versenyen, téthelyzetekben nyújtott teljesítmény összetevőinek feltárása, tanulmányozása)."
        ]
      },
      {
        "heading": "3.3.1 Az edzésterhelés fogalma",
        "paragraphs": [
          "Edzésterhelésnek nevezzük a külső (környezeti) és belső (fiziológiai, pszichikai stb.) ingerek révén kiváltott hatást.",
          "A sportbeli teljesítőképességet elsősorban mozgásingerrel lehet fejleszteni, de bizonyos esetekben más jellegű ingerek alkalmazása is szükséges lehet. Például nagy pszichés megterhelést, koncentrálóképességet igénylő sportágakban az idegrendszert is fel kell készíteni a terhelésre speciális ingerek (fény, hő, zaj stb.) alkalmazásával."
        ],
        "bullets": [
          "A külső ingerek (külső edzésterhelés) körébe tartozik pl. az elvégzett edzésmunka, az alkalmazott edzéseszközök (sportszerek, terepviszonyok, hőmérséklet stb.) és egyéb környezeti adottságok/körülmények: a helyszín, csapattársak tevékenysége, a nézők viselkedése, az edző kiabálása stb.",
          "Belső ingert (belső terhelést) jelentenek azok a fiziológiai, biokémiai elváltozások (pl. izomfáradtság, sérülés, izzadás, tejsavképződés stb.) és pszichikai folyamatok (pl. izgalom, pánik, közömbösség, agresszió stb.), amelyek a külső terhelés következtében jönnek létre."
        ]
      },
      {
        "heading": "3.3.1 Az edzésterhelés fogalma (2. rész)",
        "paragraphs": [
          "Ingernek nevezzük a környezet valamennyi olyan hatását, elváltozását, amely az ingerelhető szöveteket ingerületbe hozza, tehát a szervezetben bármiféle változást idéz elő. (Ingernek számít tehát az információ is: egy rossz hír is, vagy váratlan esemény, amely a versenyzőt kizökkenti a nyugalmából.) Ahhoz, hogy az inger bármiféle reakciót váltson ki az ingerelt sejtekben vagy szövetekben, el kell érnie egy maghatározott erősséget és időtartamot (amely sejt- és szövettípustól függően különböző lehet). Azt a legkisebb ingererősséget, amely az ingerelt szervben vagy sejtben választ vált ki, reakcióküszöbnek vagy ingerküszöbnek nevezzük.",
          "Azonos külső terhelés nem eredményez mindig azonos belső terhelést. Más szóval: ugyanaz a személy nem reagál ugyanolyan belső terheléssel a külső terhelésekre, mert reakciói az aktuális egyéni terhelhetőségétől, pillanatnyi fizikai és lelkiállapotától függnek. Nem elhanyagolhatók a szociális és környezeti hatások sem: családi helyzet, érzelmi háttér, edző-tanítvány kapcsolat, csapat esetében a rivalizációk, konfliktusok, vagy a támogatólégkör."
        ]
      },
      {
        "heading": "3.3.2 A terhelés összetevői",
        "paragraphs": [
          "A terhelés összetevőinek ismerete, megfelelő értelmezése és alkalmazása elengedhetetlen a hatékony edzésmódszerek kiválasztásához, valamint a sportoló adottságainak és a kijelölt edzéscéloknak megfelelő edzésprogram kialakításához. 1) Intenzitás: az edzés hatására létrejövő külső és belső ingerek erőssége. Az edzés intenzitása az alábbi összetevőktől függ:",
          "A sportoló egyéni terhelhetőségéhez viszonyítva több intenzitásfokozat különböztethető meg:",
          "Az erőedzések során például az edzés intenzitásának mutatója meghatározható a felemelt súly összegének és az elvégzett gyakorlatok számának hányadosával. Állóképességi sportokban a megtett távolság és a megtételhez szükséges idő adja meg az intenzitást (méter/sec, vagy km/óra), de figyelembe vehető a mozgásgyorsaság (lépésszám, pedálfordulat, kar-vagy evezőcsapásszám) is. 2) Ingersűrűség: a terhelési és pihenési fázis közötti időbeli viszony (az egyes edzéseken, illetve az edzésperiódusokban)."
        ],
        "bullets": [
          "az időegység alatt végzett mozdulat vagy mozgás gyorsasága és gyakorisága;",
          "valamely komplex mozgás végrehajtásának sebessége;",
          "a felemelt súly nagysága;",
          "ellenállás (ellenfél, szer) nagysága;",
          "az időegységre jutó munkateljesítmény nagysága.",
          "határterhelés;",
          "maximális terhelés (az egyéni maximum 90-100%-a);",
          "szubmaximális terhelés (az egyéni maximum 80-90%-a);",
          "közepes terhelés (az egyéni maximum 70-80%-a);",
          "könnyű terhelés (az egyéni maximum 50-70%-a);",
          "csekély (nem hatásos) terhelés (az egyéni maximum 50%-a alatt)."
        ]
      },
      {
        "heading": "3.3.2 A terhelés összetevői (2. rész)",
        "paragraphs": [
          "Az egyes edzéseket tekintve a gyakorlatok közötti pihenőidő hosszát értjük alatta. Az edzésperiódust tekintve az edzések között eltelt pihenőidő (órák, napok) hosszát jelenti. 3) Időtartam: az egyes izolált ingerek hatásának időtartama.",
          "Az erőedzésben pl. egy sorozat végrehajtásának időtartamát, ciklikus terhelés esetén pl. egy résztáv (200 méter, 1000 méter stb.) időtartamát értjük alatta. Mind a maximálerő fejlesztésénél (izomfeszülés időtartama), mind a hosszútávú állóképesség fejlesztésénél (folyamatos terhelés időtartama) nagy jelentőséggel bír. 4) Terjedelem: az edzésben alkalmazott valamennyi inger időtartama, illetve az ismétlések száma.",
          "A terjedelem – sportágtól függően – különböző mennyiségi mutatókat takar: a megtett kilométerek számát, a felemelt súlyok összegét, a gyakorlatelemek (koreográfia) ismétlésének számát stb. 5) Edzésgyakoriság Az edzések terjedelmének és intenzitásának figyelembevételével tervezhető meg az edzésgyakoriság (heti edzésszám). Korcsoportonként (kategóriánként) általánosságban a következő edzésgyakoriság javasolt:"
        ]
      },
      {
        "heading": "3.3.2 A terhelés összetevői (3. rész)",
        "paragraphs": [
          "Alapszabályként jegyezzük meg a következőket:"
        ],
        "bullets": [
          "kezdők: heti 3-4 edzés,",
          "haladók: heti 5-7 edzés,",
          "élsportolók: heti 8-12 edzés.",
          "az edzések terjedelme (hossza) annál kisebb, minél magasabb azok intenzitása;",
          "minél nagyobb az edzés intenzitása, annál kisebb az ingersűrűség (hosszabb a pihenőidő)."
        ]
      },
      {
        "heading": "3.3.3 A terheléshez való alkalmazkodás (adaptáció), az edzettség kialakulása",
        "paragraphs": [
          "Alkalmazkodásnak nevezzük az élő szervezetek azon tulajdonságát, mellyel testalkatuk, működésük, teljesítményük, magatartásmódjuk megváltoztatásával igazodnak a változó életfeltételekhez. Ennek az alkalmazkodásnak a célja, hogy fenntartsa a szervezet dinamikus egyensúlyi állapotát, melyet homeosztázisnak nevezünk.",
          "A homeosztázis gondoskodik az élő szervezet működési állapotának állandóságáról (testhőmérséklet, vérnyomás, a vér glükóz-, enzim- és hormonszintje stb.). A homeosztázis egyben az immunrendszer működésének is az alapja. A környezet és az életmód átalakulása, megváltozása stressz-hatásként jelentkezik a szervezetben, és beindítja azokat az alkalmazkodási folyamatokat, amelyek megváltoztatják a szervezet működési szintjét.",
          "A stressz fogalma a ’30-as években Selye János kutatói munkássága nyomán vált ismerté. Selye azt vetette fel, hogy bizonyos hatások, melyek az érzelmi, vegetatív életünkre hatnak, nagyon komolyan és károsan befolyásolják szerveink működését. Elsők között kezdte tudományosan vizsgálni a psziché és a test kapcsolatát. Definíciója szerint a stressz a szervezet nem specifikus válasza bármilyen ingerre, igénybevételre."
        ]
      },
      {
        "heading": "3.3.3 A terheléshez való alkalmazkodás (adaptáció), az edzettség kialakulása (2. rész)",
        "paragraphs": [
          "Selye szerint a tartósan fennálló külső behatás – a szervezet homeosztázisra (állandóságra) való törekvésének köszönhetően – új egyensúlyi helyzetet teremt a szervezetben, amelyet ő heterosztázisnak nevezett el. A változások lehetnek funkcionálisak (működésbeliek) vagy egyes szerveket, szervrendszereket érintők (élettaniak, anatómiaiak); eredményüket tekintve pedig negatívak (leépülés) vagy pozitívak (felépülés, fejlődés).",
          "Sportalkalmazkodásnak nevezzük az egyénnek, szervezetének, szervrendszereinek minden olyan szerkezeti és működési válaszát (pl. sportszív kialakulása, izomhipertrófia, gyorsabb anyagcsere, általános teljesítménynövekedés, jobb taktikai-stratégiai képességek, nagyobb koncentrálóképesség, társakhoz való alkalmazkodás stb.), amely edzések és versenyek következtében jön létre. Az edzésalkalmazkodás megjelenéséhez megfelelő ingergyakoriságra, intenzitásra és terjedelemre van szükség. Minél inkább eltávolodik az edzésadagolás az optimális értékektől, annál mérsékeltebb az edzéshatás.",
          "Az alkalmazkodás, az edzettségi állapot javulása nem közvetlenül a sporttevékenység végzése alatt jön létre, hanem annak következményeként: a szervezet a testmozgást követő pihenő szakaszban túlkompenzál, vagyis magasabb szintre helyezi a teljesítőképesség szintjét. A megfelelő adaptációban döntő fontosságú a terhelés és a pihenés kedvező változása (optimális aránya, időtartama). Ha a szervezetnek nincs ideje a regenerálódásra, a sportoló a rendszeres megterhelések hatására kimerülhet, túledzetté válhat, így nem tudja megfelelően elvégezni sem a kijelölt edzésfeladatokat, sem a mindennapos tevékenységét."
        ]
      },
      {
        "heading": "3.3.3 A terheléshez való alkalmazkodás (adaptáció), az edzettség kialakulása (3. rész)",
        "paragraphs": [
          "A következő (4.) fejezetben a „Szuperkompenzáció” címszó alatt részletesen bemutatjuk a túlkompenzálás (szuperkompenzáció) jelenségét; az edzettség kialakulásának megértéséhez azonban röviden összefoglaljuk a terhelés alatt és után végbemenő folyamatokat:",
          "Az alkalmazkodási folyamatok az alábbi lépcsőkben mennek végbe, amennyiben az edzésterhelés módja, mértéke és időtartama (amely alatt jelen esetben az edzések rendszerességét, és az edzéssel eltöltött hetek, hónapok számát értjük) megfelelő:",
          "Ezek a változások átmenetiek, stabilizálódásukhoz hosszabb időszakra (minimum 6-12 hónapra) van szükség."
        ],
        "bullets": [
          "az anyagcsere rövidtávú változásai 2-3 héten belül jelentkeznek (pl. lebontás-emésztés);",
          "a biológiai, testi változások 4-6 hét után szemmel láthatók (pl. fogyás, tónusosabb izomzat);",
          "a központi idegrendszer alkalmazkodása kb. 3-6 hónapot vesz igénybe (pl. jobb mozgáskoordináció, percepció)."
        ]
      },
      {
        "heading": "3.3.3 A terheléshez való alkalmazkodás (adaptáció), az edzettség kialakulása (4. rész)",
        "paragraphs": [
          "A rövid távú változások megszilárdulását hosszú távú adaptációnak nevezzük, amely kettős pozitív hatással bír:"
        ],
        "bullets": [
          "a teljesítménytartalékok megnövekednek (ezáltal a teljesítőképesség is nő);",
          "a teljesítménytartalékok akaratlagos kiürítése, kimerítése a tevékenység során erősebbé válik. A teljesítménytartalékok kimerítésében az edzett atléták elérik a 90-95%-ot, míg az aluledzett atléták csupán 70%-ig képesek „lemeríteni” a szervezetüket."
        ]
      },
      {
        "heading": "3.3.4 Elfáradás",
        "paragraphs": [
          "Az elfáradás természetes jelenség, amely egyrészt a szervezet védelmét biztosítja a túlterhelések ellen, másrészt az adaptációs folyamatok beindulását idézi elő.",
          "A sporttevékenység végrehajtása során a fáradtság (nagyobbrészt a spottevékenység jellegétől függően) különböző formákban jelentkezhet:",
          "a központi idegrendszer által kibocsátott mozgásvezérlő impulzusok terjedési sebességének csökkenése (lassabb reagálás);"
        ],
        "bullets": [
          "izomfáradtság: a vázizomzat csökkent működése;",
          "mentális (szellemi) fáradtság: a koncentrálóképesség csökkenése;",
          "érzékszervi fáradtság: az érzékelés, az észlelés korlátozottsága (pl. vizuális, akusztikai);",
          "motoros (koordinációs) fáradtság:",
          "emocionális fáradtság: az akaraterőt szabályozó rendszer működésének átmeneti hanyatlása (csökkent motiváció a feladatok végrehajtásában, ismétlésében)."
        ]
      },
      {
        "heading": "3.3.4 Elfáradás (2. rész)",
        "paragraphs": [
          "A fáradtság kiváltó okai többek között az alábbiak lehetnek:",
          "a közvetítőanyagokként szereplő adrenalin és noradrenalin, valamint a központi idegrendszerben ható dopamin);",
          "Az elfáradást a kiváltó okok szerint rendszerezve megkülönböztethetünk általános (központi) fáradást és helyi (perifériás) fáradást. Az edzetlen személyeknél az elfáradást elsősorban központi (idegrendszeri, ingerület-átviteli) tényezők váltják ki. Az edzett sportolók jobban képesek mozgósítani energiatartalékaikat (és akaraterejüket), ezért az általános fáradáson túllépve képesek a perifériás fáradásig eljutni, és így a szervezetben sokkal jelentősebb anyagcsere-változásokat előidézni (nagyobb hőtermelődés, magasabb tejsavszint stb.)."
        ],
        "bullets": [
          "az energiatartalékok csökkenése (pl. kreatinfoszfát, glikogén);",
          "az anyagcsere-folyamatok köztes- és végtermékeinek felhalmozása (pl. tejsav, karbamid);",
          "az enzimaktivitás gátlása, amely a túlsavasodás és az enzimkoncentráció változása következtében jelentkezik;",
          "elektrolit-eltolódás (az extra- és intracelluláris ionok arányának változása);",
          "állandó, erős igénybevétel esetén a hormontermelődés csökkenése (pl.",
          "változás a sejtalkotókban (pl. mitokondriumokban) és a sejtmagban;",
          "a túl intenzív terhelés következtében a központi idegrendszerben fellépő gátló folyamatok stb."
        ]
      },
      {
        "heading": "3.3.4 Elfáradás (3. rész)",
        "paragraphs": [
          "A fáradtság foka szubjektív és objektív jelek alapján állapítható meg.Szintjének megbecslésének és mérésének a túlterhelés elkerülése, és az ennek következtében előforduló fáradásos sérülések megelőzése érdekében van nagy jelentősége. Elsősorban az edző feladata, felelőssége szemmel kísérni a vizuális jelek megjelenését és változásait, valamint a mérőműszerek (pl. pulzusmérő óra) által kijelzett értékeket.",
          "A szubjektív (látható) tünetek a következők:",
          "Az objektív (mérhető) mutatók a következők lehetnek:"
        ],
        "bullets": [
          "izomfájdalom,",
          "légszomj,",
          "látászavar,",
          "fülzúgás,",
          "émelygés,",
          "a bőrszín változásai (sápadtság, kivörösödés),",
          "túlzott verejtékezés,",
          "a teljesítőkészség csökkenése, a külső ingerek iránti apátia (közöny),",
          "a mozgás-kivitelezés minőségének romlása stb."
        ]
      },
      {
        "heading": "3.3.4 Elfáradás (4. rész)",
        "paragraphs": [],
        "bullets": [
          "csökkenő sportteljesítmény (sebesség, izomerő stb.),",
          "megemelkedett ingerküszöb (pl. pszichés, érzékszervi, fájdalominger),",
          "magas szívfrekvencia,",
          "izomremegés,",
          "elektrolit-eltolódás,",
          "tejsav-koncentráció megnövekedése,",
          "megváltozott pH-érték,",
          "glikogénkoncentráció csökkenése,",
          "agyi folyamatok aktivitásváltozása (EEG),",
          "figyelem és felfogóképesség (reakcióidő, koncentráció) csökkenése stb."
        ]
      },
      {
        "heading": "3.3.5 Az elfáradás szakaszai (munkabírási fázisok)",
        "paragraphs": [
          "Az elfáradási folyamat három szakaszra bontható, melyek egymásba történő átalakulása folyamatos átmenettel történik, azaz nincs közöttük éles határvonal.",
          "Első fázis (alapmunkabírási szakasz):a sportoló minden különösebb erőfeszítés nélkül képes a munka intenzitását fenntartani, a fáradásnak semmiféle szubjektív és objektív jele nincs.",
          "Második fázis (kiegyenlített szakasz): a feladat végrehajtása a sportoló részéről egyre több erőfeszítést igényel; a munka intenzitása, a teljesítmény az előbbivel azonos szinten marad, mivel a fellépő fáradságérzést a sportoló akarati erőfeszítésekkel képes kiegyenlíteni."
        ]
      },
      {
        "heading": "3.3.5 Az elfáradás szakaszai (munkabírási fázisok) (2. rész)",
        "paragraphs": [
          "Harmadik fázis (kiegyenlítetlen szakasz): a teljesítmény az akarati erőfeszítések ellenére is csökkenő tendenciát mutat; a primer biológiai folyamatok jelentősen befolyásolják, korlátozzák a teljesítményt.",
          "Elfáradás, munkabírás Alap munkabírási fázis Kiegyenlített fázis Kiegyenlítetlen fázis t, idő"
        ]
      },
      {
        "heading": "3.3.6 A túledzettség",
        "paragraphs": [
          "A teljesítőképesség és teljesítőkészség tartós vagy átmeneti csökkenése, amely a sportolóra nehezedő komplex terhelés (fizikai, mentális) és egyéb környezeti és szociális hatás (magánélet, munka, tanulás, verseny, edző által elvárt jó teljesítmény stb.) következtében alakul ki, és a vegetatív idegrendszer működésének zavarában nyilvánul meg. Kialakulásának okától függően két típusa különböztethető meg: az egyikben a szimpatikus idegrendszeri hatások (basedovoid túledzettség), a másik fajtájában pedig a paraszimpatikus idegrendszeri hatások (addisonoid túledzettség) dominálnak. 1) Basedovoid túledzettség esetén a szimpatikus idegrendszer irányítása alatt álló izgalmi folyamatok kerülnek túlsúlyba: megemelkedik az alapanyagcsere, megnő a szív- és légzésfrekvencia, a sportoló „hiperaktív” személyre jellemző tüneteket mutat stb.",
          "A szimpatikus idegrendszeri hátterű túledzettség általában akkor alakul ki, ha fokozatosság nélkül, hirtelen nagy intenzitású edzéseket kap a sportoló. Megszüntetéséhez a korábbi edzésterhelés gyökeres megváltoztatása szükséges. Az új edzési, terhelési szisztémára történő áttérés akár hónapokat is igénybe vehet.",
          "2) Addisonoid túledzettség esetén a paraszimpatikus idegrendszer irányítása alatt álló gátló folyamatok kerülnek túlsúlyba: pihenés iránti vágy, flegmatikus reakciók (kedvetlenség), terhelést követően a szívfrekvencia gyors csökkenése stb."
        ]
      },
      {
        "heading": "3.3.6 A túledzettség (2. rész)",
        "paragraphs": [
          "A paraszimpatikus idegrendszeri hátterű túledzettség elsősorban akkor fordul elő, ha",
          "Megszüntetése érdekében folyamatos (tovább)edzés javasolt, de csökkentett és változatos terheléssel.",
          "Túledzés fajtája Tünetek Basedovoid Addisonoid (szimpatikus hatások túlsúlya) (paraszimpatikus hatások túlsúlya) szívdobogás, enyhe fáradékonyság, gyorsult nyugalmi pulzus, normális étvágy, éjszakai izzadás, változatlan testsúly, csökkent étvágy és testsúly, normális anyagcsere, szapora légzés, terhelés után gyors zavart mozgáskoordináció, izomremegés, pulzusmegnyugvás, flegmatikus reakciók belső nyugtalanság Diagnosztizálása könnyű → nehéz → betegnek, fáradtnak érzi magát a a kondicionális mutatók nem sportoló változnak, koordinációs zavarok lehetségesek Esetleges okai a fokozatosság hiánya helytelen edzésszerkezet: nagy terjedelmű edzés, monoton edzés, regeneráció hiánya Kezelése 8-16 napos mérsékelt edzésű terhelés, az edzésterhelés gyökeres megváltoztatása, változatos edzésprogram, szakszerű edzéstervezés, környezetváltozás, változatosság, kielégítő alvás őszinte edző-sportoló viszony"
        ],
        "bullets": [
          "a sportoló igen nagy terjedelmű edzéseket végez,",
          "monoton jellegűek a terhelések (hosszú időn át mindig ugyanaz, ugyanúgy, ugyanott),",
          "a terhelések között nincs megfelelő idő a teljes regenerálódásra."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-4",
    "subjectId": "edzeselmelet",
    "order": 4,
    "title": "Az edzéselvek",
    "subtitle": "22 rész · ~16 perc",
    "readMinutes": 16,
    "sections": [
      {
        "heading": "Az edzéselvek",
        "paragraphs": [
          "A jelenleg publikált és oktatott edzéselvek nem alkotnak lezárt rendszert. A sporttudományos kutatások eredményei, a gyakorlati tapasztalatok, a pedagógiai, pszichológiai, élettani, biokémiai és biomechanikai tudományos vizsgálatok eredményei módosíthatnak egyes alapelveket, illetve újak létrejöttéhez járulhatnak hozzá.",
          "Az itt ismertetett elvek szerves egységben érvényesülnek, és mindig az adott sportágra, sportolóra, helyzetre adaptálva, egymással összehangoltan (azaz az ellentmondások teljes kiküszöbölésével) alkalmazandók.",
          "Az elvek számozása nem jelent ragsort vagy fontossági sorrendet, – mindegyik egyformán fontos, és egyik elv figyelembe vétele a másik elv megvalósulását is támogatja."
        ]
      },
      {
        "heading": "4.1 Szuperkompenzáció",
        "paragraphs": [
          "Az edzéssel történő teljesítőképesség növelésének alapfeltétele egy bizonyos ingerszint túllépése, vagyis az egyén állapotához viszonyítva megfelelően magas terhelésintenzitás elérése. A terhelés során az energia-és anyagveszteséggel járó testi leépítési folyamatok dominálnak és jelentős elfáradás lép fel. Az ezt követő pihenési fázisban zajlik az energiaraktárak feltöltése, méghozzá a terhelés előtti kiinduló állapotnál magasabb szintre. Tehát a testi le-és felépítő (katabolikus és anabolikus) folyamatok egyensúlyi állapotának „megzavarása” váltja ki az alkalmazkodási reakciót. Ezt nevezzük szuperkompenzációnak.",
          "A fent leírt szuperkompenzáció nem más, mint a szervezet egyfajta védekező mechanizmusa a túlterhelések ellen, melynek következtében a test egy újabb, erősebb struktúra és nagyobb energiaraktárak felépítésével készül fel a következő túlterhelésekre.",
          "Ha a terhelési impulzusok hosszabb időn keresztül és rendszeresen jelentkeznek, az összegződő ingerek hatására létrejönnek az érintett szervek alkalmazkodási reakciói. Például a vérben megnő az oxigénszállításért felelős hemoglobin mennyisége, a bal szívkamra falvastagsága és belső üregének átmérője megnő, a munkában résztvevő izmok keresztmetszete megnövekszik (hipertrófia), az anyagcsere felgyorsul, stb. Ez eredményezi a teljesítőképesség növekedését, amely pl. nagyobb izomerőben és/vagy gyorsaságban, jobb állóképességben, hajlékonyságban, robbanékonyságban stb. nyilvánul meg. Ezt az összetett jelenséget nevezzük edzéshatásnak."
        ]
      },
      {
        "heading": "4.1 Szuperkompenzáció (2. rész)",
        "paragraphs": [
          "Ha az intenzitás túl alacsony és a szükséges ingerszintet nem éri el, nem jönnek létre az alkalmazkodási reakciók. Az edzés ebben az esetben a teljesítménynövelés szempontjából nem hatékony. Ezzel szemben, ha a túl magas terhelésintenzitással edzünk és így folyamatosan túl magas ingert közlünk a szervezettel, a pozitív alkalmazkodási reakciók nem jönnek létre és ez könnyen testi károsodásokhoz vezethet.",
          "Az edzésprogramok megtervezésekor mindig szem előtt kell tartanunk az alábbi szempontokat:"
        ],
        "bullets": [
          "A szuperkompenzáció a test védekezési reakciója egy újabb magas terhelés ellen. Ha a további terhelések elmaradnak, a teljesítmény az eredeti szintre süllyed vissza. Akkor alkalmazzuk megfelelően a szuperkompenzáció elvét, ha a következő edzésingert az alkalmazkodási folyamat csúcspontján kapja a szervezet.",
          "A testnek nem csak edzésre, hanem pihenésre is szüksége van. A túl gyakori és túlságosan intenzív tréning nem ad lehetőséget a testnek a tökéletes regenerálódásra."
        ]
      },
      {
        "heading": "4.1 Szuperkompenzáció (3. rész)",
        "paragraphs": [],
        "bullets": [
          "Minél magasabb az egyéni teljesítőképesség szintje, annál alacsonyabb a várható teljesítménynövekedés.",
          "Az edzésterhelést mindig az egyén aktuális terhelhetőségi állapotához kell igazítanunk.",
          "Az edzések végrehajtása közben a fáradtság növekedésével fordított arányban csökken a teljesítőképesség (és nő a sérülésveszély), amit a terhelés adagolásakor figyelembe kell vennünk."
        ]
      },
      {
        "heading": "4.1 Szuperkompenzáció (4. rész)",
        "paragraphs": [
          "Edzettségi állapot növekedése Teljesítményszint + Optimálisan érkező edzésingerek hatására létrejövő teljesítménynövekedés t, idő _ + Kiinduló edzettségi állapot Túlkompenzálás, szuperkompenzáció Csúcspont, itt kell elindítani Edzésinger az újabb terhelést Edzéshatás lecsengése, visszaesés a kiinduló helyzetre t, idő Helyreállítódás _ Edzés, Pihenés, terhelés, regeneráció, elfáradás, kompenzáció, katabolikus anabolikus folyamatok folyamatok A vízszintes tengely (t) a kiinduló edzettségi állapotot mutatja. A rézsútosan emelkedő, érintőleges szaggatott vonal az edzettségi állapot változásának irányát jelzi. Maga a függvény (cikcakkos görbe) a teljesítőképesség változásait, az edzéshatást tükrözi.",
          "Egyetlen edzés hatását a felnagyított ábra segítségével elemezhetjük részletesen:"
        ],
        "bullets": [
          "Ugyanaz a terhelés különböző személyeknél más és más elfáradási és alkalmazkodási reakciókat eredményezhet, de ugyanazon személyből is eltérő reakciókat válthat ki az egyes edzések során (az egyén kipihentségéből és pillanatnyi fizikai és pszichés állapotától függően).",
          "A terhelés során a görbe lefelé indul el (=elfáradás, katabolikus folyamatok);",
          "az edzést követő pihenő alatt zajlik a regeneráció, az energiaraktárak feltöltése (=kompenzáció, anabolikus folyamatok), amit a görbe felfelé induló íve jelez;",
          "amikor az ív kezdődő ellaposodása arra utal, hogy a testben lezajlottak a válaszreakciók, el kell indítani a következő terhelést. Ha ez nem történne meg, akkor a görbe felfelé mutató íve a csúcspontot elérve lefelé indulna (pontozott ív), ami az edzéshatás lecsengését, kioltását eredményezné."
        ]
      },
      {
        "heading": "4.1 Szuperkompenzáció (5. rész)",
        "paragraphs": [
          "Mindez a napi munkában nem ilyen egyszerűen nyomon követhető, hiszen minden edzés különböző edzésreakciókat vált ki az edzés időtartamától, intenzitásától, a terhelés jellegétől, az igénybe vett izomcsoportok számától stb. függően. Mindez eltérő szuperkompenzációs időt feltételez. Például egy könnyű (reggeli) aerob tréninget már aznap délután követhet egy újabb terhelés. Egy közepesen nehéz edzés hatása a jól edzett sportolónál – megfelelő pihenést, feltöltést feltételezve – másnapra „beérik”, az egyén újra terhelhető. Aerob határterhelést követő napon csak könnyű/közepes intenzitású tréning javasolt. Egy nagy súlyokkal végzett, megerőltető edzés után az érintett izomcsoportokat 2-3 napig pihentetni kell (aerob jellegű mozgás közepes intenzitással végezhető, illetve a terhelésből kihagyott, „pihent” izmok erősítése megtörténhet).",
          "Teljesítményszint + Edzettségi állapot stagnálása t, idő Túl ritka edzésingerek _",
          "Teljesítményszint + t, idő Edzettségi állapot csökkenése _ Túl sűrű edzésingerek A fenti ábrákból következik, hogy optimális fejlődést csak akkor érhetünk el, ha megfelelő időzítéssel adagoljuk a terhelést és a pihenést. A következő edzésterhelést az alkalmazkodási fázis legfelsőbb pontjára kell időzíteni."
        ]
      },
      {
        "heading": "4.1 Szuperkompenzáció (6. rész)",
        "paragraphs": [],
        "bullets": [
          "a) Optimális teljesítménynövekedés A fent leírtaknak megfelelően az optimális teljesítménynövekedés folyamata grafikusan a következőképpen ábrázolható:",
          "b) Stagnáló teljesítményszint Amennyiben az edzések időben túlságosan ritkán követik egymást, rendszeres edzés hatására sem jön létre teljesítményjavulás. Az egyik edzés által kiváltott alkalmazkodás már \"lecseng\", azaz a szervezet teljesítőképessége visszaáll az eredeti szintre, amikor a következő edzésingert közöljük. Az eredmény a teljesítményszint stagnálása:",
          "c) Csökkenő teljesítőképesség Ha az egyes edzésingerek annyira sűrűn követik egymást, hogy a szervezetnek nem jut ideje a kompenzációra (pihenésre, feltöltődésre), a testet túlságosan kimerült állapotban éri a következő edzésadag, így a teljesítőképesség az alábbi görbén látható módon csökkenni fog:"
        ]
      },
      {
        "heading": "4.2 Hatékony terhelési inger",
        "paragraphs": [
          "A hatékony terhelés elve kimondja, hogy az edzésingernek egy bizonyos intenzitásküszöböt el kell érni ahhoz, hogy bármiféle alkalmazkodási folyamatot váltson ki, vagyis az edzés hatékony legyen. Az ingerek nagysága szerint megkülönböztetünk négy különböző erősségű ingert:",
          "Fontos, hogy a terhelési inger a sportoló aktuális teljesítőképességéhez, edzettségi állapotához igazodjon. Például az aerob állóképességi edzés esetében akkor hatékony az edzés, ha az inger eléri vagy meghaladja a szív és vérkeringési rendszer maximális kapacitásának 50%-át; erőállóképesség fejlesztésekor pedig akkor optimális a terhelés, ha az 1 RM (egyszeri, maximális súllyal végzett ismétlés során végzett erőkifejtés) 50-60%-ának megfelelő súllyal dolgozunk."
        ],
        "bullets": [
          "a küszöb alatti inger hatástalan;",
          "a küszöb feletti gyenge inger a működési szint emelkedését mutatja;",
          "a küszöb feletti erős inger fiziológiás és anatómiai változást eredményez;",
          "a túlságosan erős inger funkciókárosodást (pl. izomrost-szakadás, túlzott mértékű savasodás, fáradásos sérülés stb.) vált ki."
        ]
      },
      {
        "heading": "4.3 Állandóan fokozódó terhelés",
        "paragraphs": [
          "Ha a terhelési inger hosszú időn keresztül azonos szinten marad, akkor a szervezet előbb vagy utóbb teljesen alkalmazkodik ennek az ingernek a nagysághoz. Ennek az lesz a következménye, hogy nem jelent többé küszöb feletti ingert, sőt előbb utóbb küszöb alatti inger lesz, ami a szervezetből nem vált ki adaptációt, tehát a teljesítmény nem fog tovább növekedni.",
          "Ebből az a következtetés vonható le, hogy az edzésterhelést bizonyos időközönként fokozatosan emelni kell. A terhelési inger emelése történhet fokozatosan vagy ugrásszerűen – hogy melyik módot választjuk, az a biológiai életkor, az edzésmúlt, az aktuális edzettségi szint stb. függvénye.",
          "A fokozatos terhelésnövelés megvalósítása könnyebb és biztonságosabb, a teljesítményjavulás pedig hosszútávon kiszámíthatóbb. Ekkor a terhelés emelése kisebb lépésekben történik."
        ]
      },
      {
        "heading": "4.3 Állandóan fokozódó terhelés (2. rész)",
        "paragraphs": [
          "Egyszerre lehetőleg csak egy bizonyos terhelési komponenst (összetevőt) változtassunk meg. Az összetevők változtatását a következő sorrendben célszerű kivitelezni: a heti edzésszám növelése, az egy edzésen belüli edzésterjedelem növelése, a pihenők csökkentése, az edzés intenzitásának növelése. Ha a lista végére értünk (egymás után, sorban mindegyiket megváltoztattuk), akkor újra elölről kezdhető a kör.",
          "Az ugrásszerű emeléshez jó alap-edzettségi állapot szükséges. Ha a külső terhelési inger hirtelen megemelkedik, az további követelményeket támaszt a szervezet alkalmazkodóképességével szemben. Az így kiprovokált adaptáció lezajlásához és a magasabb edzettségi szint stabilizálódásához hosszabb időre van szükség, mintha kisebb lépésekben haladnánk előre. Az adaptációs folyamat során egyes sportképességek a többi rovására fognak javulni (pl. gyorsan nő az erő, drasztikusan romlik a hajlékonyság). Az ugrásszerű terhelésemelést körültekintően kell megtervezni és végrehajtani, nehogy sérüléshez vagy túledzéshez vezessen, amely kényszerpihenőt vagy a teljesítmény instabillá válását eredményezheti."
        ]
      },
      {
        "heading": "4.4 Formaidőzítés",
        "paragraphs": [
          "A formaidőzítés lényege, hogy az éves edzésprogram egy meghatározott időszakát (pl. egy fontos versenysorozatot) kijelölve kiemelten törekszünk a sportformát befolyásoló kedvező feltételek megteremtésére, valamint a kedvezőtlen hatások kiküszöbölésére. Ezt szolgálhatja pl. egy edzőtáborozás, amely a leendő versenyhelyszínhez hasonló környezeti feltételekkel rendelkezik. Az edzőtáborozás kiemeli a sportolót a hétköznapi környezetből, segíti a nemkívánatos hatások kiküszöbölését és a versenyre (és csapatsportok esetén a társakra) való ráhangolódást.",
          "Természetesen csak azt lehet mozgósítani, ami rendelkezésre áll. Így a formaidőzítés során nem történhetnek alapvető változtatások az addig végzett edzésprogramban és a sportoló edzettségében. Kiemelt jelentősége van az egyéni bánásmódnak (edző – versenyző kapcsolat!), mivel a pszichés reakciók (idegesség, izgalom, rajtláz) ismerete és befolyásolhatósága nagyban hozzájárulhat a formaidőzítés sikeréhez. Minél több formaidőzítésen esett túl a versenyző, annál jobban megismeri saját maga „alarm-reakcióit”, és évről-évre jobban tudja uralni a helyzetet (szükség esetén sportpszichológiai módszerek is igénybe vehetők). Az így szerzett tapasztalatok segítik a következő évad versenyeire való eredményesebb felkészülést."
        ]
      },
      {
        "heading": "4.5 Az edzésterhelés változtatása",
        "paragraphs": [
          "A tartalmukban (intenzitás, időtartam, edzésmódszer, alkalmazott edzéseszközök stb.) változatlan terhelések egy idő után könnyen teljesíthetők lesznek és az általuk kifejtett edzéshatás is egyre kisebb lesz. Ez elegendő a sportteljesítmény szinten tartásához, azonban a további teljesítménynövekedéshez nem elegendő. A monotóniát egy-egy erősebb ingert jelentő edzésterheléssel lehet megtörni, amelyet elérhetünk a gyakorlatok intenzitásának (és ezzel összefüggésben azok terjedelmének) változtatásával, a korábban végzett gyakorlatok módosításával (pl. a gyakorlat-végrehajtás dinamikájának vagy a pihenő időtartamának megváltoztatásával), vagy a gyakorlatok cseréjével (edzésprogram-módosítás), illetve más edzéseszközök (pl. kézi súlyzó helyett rugalmas ellenállás) alkalmazásával.",
          "A csúcsteljesítmény elérésében a variáció elve fontos szerepet játszik, mivel minden sportág bizonyos specifikusságot von maga után, ami korlátozza az alkalmazható edzésmódszereket – amelynek következtében úgynevezett „teljesítménygát” alakulhat ki. Azonban arra ügyelnünk kell, hogy ezek a változtatások csak egy bizonyos határon belül lehetségesek és válnak hatékonnyá (pl. hosszútávfutót csupán a változatosság kedvéért ne eddzünk nagy súlyokkal combizom-fejlesztés címén; testépítőknél a tömegnövelési időszakban ne alkalmazzunk funkcionális tréninget (szálkásításkor azonban érdemes beiktatni!)). A változtatások során legyünk célorientáltak, és az eredeti edzéscélnak megfelelő, a sportági teljesítmény növekedését elősegítő módosításokat hajtsunk végre.",
          "A hatékony ingert jelentő edzések során a szimpatikus idegrendszer működése fokozódik (lásd a „Sportélettan” jegyzetben!), amely a sportolót egy magasabb teljesítményt lehetővé tevő fizikálispszichés állapotba hozza. Ezzel szemben a huzamosabb időn át végzett monoton edzések paraszimpatikus idegrendszeri hatást váltanak ki, amely a későbbiekben addisonoid túledzettség kialakulásához vezethet (lásd a 3. fejezetben)."
        ]
      },
      {
        "heading": "4.6 A terhelés és pihenés optimális arányának kialakítása",
        "paragraphs": [
          "Amint a szuperkompenzációs alapelv leírásából már kiderült, egy hatékony edzés után a szervezet regenerálódása érdekében szükség van bizonyos pihenőre ahhoz, hogy a sportoló a következő edzést pihent állapotban, feltöltött energiaraktárakkal, azaz kedvező feltételek mellett tudja elkezdeni. Az alkalmazkodási folyamatok elősegítésében döntő fontosságú annak megértése, hogy a terhelés és pihenés elválaszthatatlan egységet alkot. Ez a biológiai alapja a szuperkompenzációnak, amelynek egyik kulcskérdése a hatékony edzés utáni helyreállítódási folyamatok időigénye.",
          "A terhelés az energiatartalékok kimerülése következtében elfáradási folyamatot vált ki, ezzel a szervezet működési szintje időlegesen csökken. Ez a jelenség az alkalmazkodási folyamatok beindulásának fő ingere. Ez az inger azonban csak a pihenő fázisban váltódik ki.",
          "A szervezetkülönböző energiaraktárainak feltöltéséhez a biológiai igénybevételtől függően eltérő hosszúságú időre van szükség. A teljes regenerálódási idő akár 5-7 napnál is tovább tarthat, ha a terhelés az elektrolit- és hormonháztartást is erősen igénybe veszi, vagy ha a mitokondriumfehérjék károsodást szenvednek (pl. maratoni futás). A pihenés időtartamának meghatározása nem egyszerű feladat: az edző és sportoló gyakorlati tapasztalatain túl a sportoló szubjektív érzéseit („ólomból vannak a lábaim”, „hiába alszom eleget, mégis fáradt vagyok”, „egyfolytában éhes vagyok” stb.), a terhelés típusát, a terhelést megelőző pihenést valamint a mikrocikluson belüli edzések terjedelmét is figyelembe kell venni."
        ]
      },
      {
        "heading": "4.7 Ismétlés és folyamatosság",
        "paragraphs": [
          "Az alkalmazkodási folyamatok lezajlásához, az optimális edzettségi állapot kialakulásához a terhelés többszöri (és rendszeres) ismétlésére van szükség. Ez a szervezet működési rendszerein belül az alkalmazkodási folyamatok egész sorát fogja elindítani. Az adaptációt akkor tekinthetjük befejezettnek, ha a központi idegrendszer (mint fő irányító) alkalmazkodik a magasabb igénybevételhez, amely maga után vonja a többi működési rendszer (légző-, szív és keringési, anyagcsere-, hormon-, mozgató-, és immunrendszer) alkalmazkodását is. A magasabb igénybevétel az energiaraktárak magasabb szintre történő feltöltését is kiváltja.",
          "A stabil alkalmazkodás több fokozatban valósul meg. Kézzelfogható változások eléréséhez egyéntől függően legalább 4-6 hetes rendszeres edzésterhelésre (egy mezociklusra) van szükség.",
          "A magasabb teljesítményszint elérése hosszú távú alkalmazkodást igényel, amelyet a 4-6 hetes mezociklusok többszöri megismétlésével érhetünk el."
        ]
      },
      {
        "heading": "4.8 Periodizáció és ciklikusság",
        "paragraphs": [
          "Egy sportoló nem tud egész évben csúcsteljesítményt nyújtani, mivel az egyéni maximális teljesítmény fenntartásának időtartama behatárolt. Ha a sportoló huzamosabb időn át túl magas fizikai és pszichés terhelést kap, előfordulhat, hogy szervezetében a felépítő és lebontó folyamatok aránya felborul, és negatívvá válik – ez azonban a terhelés változatossá tételével megakadályozható.",
          "Amennyiben az adott évet (szezont) az egyes felkészülési szakaszok edzéscéljának megfelelően periódusokra osztjuk, rövid-, közép- és hosszútávon is tervezhetővé válik a teljesítőképesség. Meghatározható, mely időszakokban várunk teljesítménynövekedést, mettől meddig tervezzük annak szinten tartását, a versenyszezon lezárultával pedig engedélyezhetjük a teljesítmény bizonyos mértékű csökkentését. Ez lehetővé teszi a terhelés és pihenés megfelelő arányának, ritmusának kialakítását, valamint a formaidőzítést. Így egyrészt elkerülhetővé válik a túledzettség, másrészt egységnyi időn belül magasabb teljesítmény érhető el."
        ]
      },
      {
        "heading": "4.9 Az egyéni sajátosságok figyelembevétele",
        "paragraphs": [
          "A sportolók teljesítményének alakulására egyre több befolyásoló tényező hat, ezért fontos, hogy a teljesítménynövelés során az egyéni adottságokat is figyelembe vegyük. Ide tartoznak a motorikus képességek (erő, állóképesség, gyorsaság stb.), a testalkat és az edzhetőség, a lelki és szellemi képességek, valamint a szociális és környezeti hatások (neveltetés, beállítódás, motiváció, értelmi képességek; éghajlat, hőmérséklet stb.). Végül nem elhanyagolható tényező a biológiai életkor. Ezek ismeretében célszerű az egyéniségnek és az életkornak megfelelően alkalmazni az edzéselveket, módszereket."
        ]
      },
      {
        "heading": "4.10 Növekvő specializálódás",
        "paragraphs": [
          "A szervezet alkalmazkodási folyamatainak szempontjából megkülönböztethetünk specifikus és nem specifikus terhelési ingereket. Különböző speciális állóképességet igényel a hosszútávfutó, a sífutó, az országúti kerékpáros és a hosszútávúszó. A terhelésben résztvevő izmok alkalmazkodnak a sportágra jellemző mozgásfolyamathoz és az igénybevételhez, és ennek megfelelően alakul a sportágra jellemző oxigénfelvétel értéke és szívműködés.",
          "Nem véletlen, hogy az egyes sportágak élversenyzőinek alkata, izomzati jellemzői és oxigénfelvételi értékei hasonlóságot mutatnak. Ez nemcsak a sportág-specifikus terhelésnek, hanem a sportági követelményeknek következtében kialakuló „természetes kiválasztódásnak” is betudható. A közepes szint elérhető akkor is, ha a versenyző genetikai adottságai alapján nem felel meg az adott sportág követelményeinek (pl. úszáshoz hosszú végtagok, könnyű csontszerkezet; tornához alacsony termet; vízilabdához erős csontozat és nagy test stb.). Ekkor az örökletes tulajdonságok meglétének hiányát a szorgalmasan végzett edzésmunka kompenzálja – egy bizonyos szint eléréséig. Kiemelkedő teljesítmény azonban csak akkor érhető el, ha a genetikailag determinált tényezők (testalkat, anyagcsere, izomrost-összetétel) is hozzájárulnak a sportág-specifikus képességek magas szintre fejlesztéséhez.",
          "Minden sportolónak szüksége van bizonyos fokú állóképességre és erőre (amely nem specifikus). Ez a két „létfontosságú” képesség kialakulása már gyermekkorban elkezdődik a rendszeres fizikai aktivitás és játékos sporttevékenységek végzése során. A megfelelő időben történő sportági orientáció (pl.: labdajátékok; küzdősportok; úszás vagy atlétika stb.) – amennyiben az egyéni adottságok és érdeklődés figyelembevételével történik – már előkészítheti a későbbi versenyfelkészülés sikerességét. A hosszú éveken át ismétlődő versenyfelkészülés eredményeképpen az alapképességek megszilárdulnak, így egyre kevesebb időt kell fordítani a nem specifikus alap-állóképesség és erő fejlesztésére, és ezzel szemben egyre több idő jut (és szükséges) a magas szintű sportági technika és az ezt támogató sportág-specifikus képességek fejlesztésére. (Ezért mondják, hogy a fiatal kezdő még „erőből”, a rutinos versenyző pedig „technikából” hajtja végre ugyanazt a feladatot.)"
        ]
      },
      {
        "heading": "4.11 Optimális edzésráfordítás",
        "paragraphs": [
          "Lehetséges-e az állandó javulás? Képesek vagyunk-e folyamatos és optimálisan adagolt edzéssel képességeinket állandóan javítani?",
          "A válasz egyrészt igen, hiszen mindig vannak gyengébb pontok a teljesítményünket meghatározó tényezők között, melyeket javítani lehet. Másrészt azonban az egyes részterületek határtalan fejlesztése nem lehetséges. Az egyes kondicionális tényezők fejleszthetősége ugyanis örökletesen meghatározott.",
          "Korlátaink meghatározásának egyszerű szabálya a következő:20% edzésráfordítással elérhetjük személyes teljesítőképességünk 80%-át. A maradék 20% eléréséhez az edzésre fordított időt és energiát nagymértékben meg kell növelnünk."
        ]
      },
      {
        "heading": "4.11 Optimális edzésráfordítás (2. rész)",
        "paragraphs": [
          "Teljesítményszint 100% Személyes teljesítménypotenciál (örökletesen meghatározott) 80% Optimális edzésráfordítás és edzettségi állapot 20% Edzésráfordítás, t, idő A teljesítőképesség maximális szintre történő emelésének (az egyéni szint 80%-a fölé) a versenysportban van jelentősége. A cél elérhető a sport előtérbe helyezésével: főállású sportolóként, vagy a munkát az edzésnek alárendelve, hogy a napi egy(-két) edzés és a megfelelő pihenés biztosított legyen. A szabadidős sporttevékenységek során szükségtelen csúcsteljesítményre törekedni, hiszen az elsőszámú cél az egészség megőrzése és az általános kondíció fejlesztése."
        ]
      },
      {
        "heading": "4.12 Az edzéscél és a terhelés összehangolása",
        "paragraphs": [
          "A szervezet alkalmazkodási folyamatai a terhelés módjától függnek. A szervezet csak az inger jellegének megfelelő irányban alkalmazkodik. Az izom rövid ideig tartó feszülési ingerre megvastagodással reagál, sokáig tartó állandó jellegű terhelésre az anyagcsere folyamatok megváltozásával válaszol.",
          "A 60-90 perces futás a hosszú távú állóképességet fejleszti, és nem a futógyorsaságot, robbanékonyságot. Negyven perc súlyzózás alacsony ismétlésszám (1-3), nagy súly (1 RM 90100%-a) és hosszú pihenőidő alkalmazása mellett a maximál-erő fejlesztését célozza, és nem a gyorserőét, robbanékonyságét, vagy pedig az erő-állóképességét. A terhelés összetevőit tehát a felkészülés céljának figyelembevételével kell meghatározni."
        ]
      },
      {
        "heading": "4.13 A pillanatnyi forma figyelembevétele",
        "paragraphs": [
          "Az előre megtervezett terhelést az edzést végző személy aktuális teljesítményszintjének figyelembevételével kell módosítani, amennyiben szükséges. A legszakszerűbb felkészítés sem zárhatja ki a váratlan eseményeket.",
          "Nem várt betegség, lelki trauma, izgalom, környezetváltozás, nem megfelelő étrend vagy pihenés – mindezek visszavethetik a sportoló teljesítményét, a hatás erősségétől függően egy-egy edzés erejéig, vagy hosszabb időre is. Ekkor szükségessé válik a terhelés módosítása (pl. az intenzitás vagy időtartam csökkentésével)."
        ]
      },
      {
        "heading": "4.14 Az egész éves terhelés fontossága",
        "paragraphs": [
          "Az amerikai szakirodalomban „use or loose” – „használd, vagy elveszíted”– alapelvként ismert szabály elnevezés tartalmazza a lényeget: mindenféle szervezet, így az emberi szervezet is akkor fejlődik és működik optimálisan, ha az állandóan és folyamatosan magas szinten funkcionál. A rendszeres sportcélja a testállandó dolgoztatása, intenzív használata. Az edzések hatására létrejövő alkalmazkodási reakciók csak akkor tarthatók fenn, ha rendszeresen edzünk, és a terhelés mértéke – az életkor előrehaladtával szükségessé váló csökkenést kivéve – az egyéni teljesítőképesség szintjéhez viszonyítva nem változik.",
          "A teljesítményszint értelemszerűen csökkenni fog akkor, ha a sportoló felhagy a rendszeres versenyzéssel, és a továbbiakban szabadidős sporttevékenységet végez (ekkor az élsportból az amatőr sportba történő „átvezetést” is alaposan meg kell tervezni, és ügyelni kell a fokozatos átállásra). A korábbi sportképességek helyett más képességek fejlesztése kerülhet előtérbe (pl. egykori vízilabdázó teniszezni, kerékpározni kezd). A volt versenyzők esetében ügyelni kell arra, hogy „fejben is átálljanak”, és elfogadják azt, hogy az új mozgásformában nem képesek (és nem is kell) ugyanolyan teljesítményt és technikát elvárni maguktól."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-5",
    "subjectId": "edzeselmelet",
    "order": 5,
    "title": "Edzéstervezés és edzésperiodizáció",
    "subtitle": "6 rész · ~6 perc",
    "readMinutes": 6,
    "sections": [
      {
        "heading": "5.1 Edzéstervezés",
        "paragraphs": [
          "Az edzéstervezés az edző számára nagy idő- és munkaigényű folyamat. Ez nem csak az egyéni sportágak estében van így (ahol egy edzőnek 10-15, vagy még több sportoló felkészítése jut osztályrészül), hanem a csapatok esetében is, ahol – az egyéni versenyzőkhöz hasonlóan – eltérő edzettségi állapotú és adottságú versenyzőkről van szó, akiket ráadásul különböző szerepek (pl. csatár, hátvéd, kapus) betöltésére kell felkészíteni.",
          "Az edzéstervezés folyamata a következő:"
        ],
        "bullets": [
          "Állapotelemzés (a sportoló jelenlegi edzettségi szintjének, egészségi állapotának, elért teljesítményeinek, a felkészülést befolyásoló anyagi, szociális és környezeti körülményeknek, elfoglaltságának stb. felmérése);",
          "A tervezés alatt álló időszakban elérendő célok kijelölése;",
          "A tervezés alatt álló időszak (pl. egy év) többrétegű felosztása terhelési ciklusokra (mikro-, mezo- és makrociklus), illetve edzésperiódusokra (időszakokra), pl. alapozó, formába hozó és versenyidőszak – ezáltal megoldható a változó, de egymásra épülő edzésprogramok elkészítése, rendszerbe illesztése."
        ]
      },
      {
        "heading": "5.2 Edzésperiodizáció",
        "paragraphs": [
          "A sportoló fejlődését biztosító edzésrendszer általában 1 éves egységekből épül fel, és a bajnokságot/fő versenyt követő átmeneti időszakot (pihenőidőszakot) követően kezdődnek – amely nem feltétlenül a naptári év kezdetén (januárban), hanem az adott sportág felkészülési szezonjának elején indul. Ezen túl az éves programot alkotó kisebb periódusok/ciklusok hosszának és tartalmának is alkalmazkodnia kell a sportág éves versenynaptárához."
        ],
        "bullets": [
          "a) Bizonyos sportágak versenyrendszere évente két fontos megmérettetésre épül (úszók, teniszezők, asztaliteniszezők, vívók, birkózók, ökölvívók, testépítők, atléták a fedett pályás versenyszámok esetén stb.) – ekkor az edzésrendszerben két féléves, egymással szorosan összefüggő időszak követi egymást minden évben.",
          "b) Más sportágakban korcsolyázás, szezononként jégkorongozás, egy kiemelt sportlövészet, verseny/bajnokság íjászat, evezés, van kajakozás, (síelés, kenuzás, vitorlázás, öttusa, atlétika, tízpróba stb.) – ekkor a felkészülést az évenként egyszeri csúcsforma köré kell felépíteni.",
          "c) Két vagy több évet átfogó periódusokat csak nagy vonalakban, a távlati célok kijelölésekor érdemes felvázolni, pl. ha azt tervezzük, hogy sportolónkat a serdülő bajnokságból hogyan „léptetjük fel” fokozatosan a felnőtt versenyrendszerbe."
        ]
      },
      {
        "heading": "5.2.1 Edzésciklusok (makro-, mezo-, mikrociklus)",
        "paragraphs": [
          "Az edzés, a versenyzés és a pihenés megfelelő arányának megteremtése, valamint a formaidőzítés érdekében az éves felkészülést rövidebb-hosszabb ciklusokból állítjuk össze. A ciklusok szerkezete, tartalma a felkészülés egyes szakaszaiban (periódusaiban) megjelölt céloknak megfelelően áll össze.",
          "Az egyes felkészülési periódusokban megadott cél teljesítésének időigényétől függően egy-egy mezociklus hossza igen eltérő. Az alapozó időszak az évi egy versenyszezonnal rendelkező sportágak esetében akár 24 hét (azaz 6 hónap) is lehet. A formába hozó időszak leggyakrabban 24 (esetleg 6) hét, a versenyidőszaké pedig 8-16 hét között változhat. Az átmeneti időszak általában 2-4 hétig tart. Az időtartamok hosszában megjelenő szélsőségeket az egyes sportágak versenyrendszerének sajátosságai indokolják, amelyek következtében a mezociklusok tagolása eltérhet az itt megadott példáktól. Gondoljunk pl. a labdarúgásra, ahol tavasszal kezdődik, és késő ősszel ér véget a bajnoki idény: ez lenne a tulajdonképpeni „versenyidőszak”, amelyben egybemosódik a formába hozó és formában tartó periódus. A pihenési időszak – ha van is, – igen rövid, mivel a focisták számára szinte az egész tél alapozással telik."
        ],
        "bullets": [
          "a) Makrociklus Az éves edzésprogram a sportágtól függően egy vagy két makrociklusból áll (lásd feljebb, az „Edzésperiodizáció” alcím a) és b) pontja alatt). Az edzésperiodizáció könnyebb megértése érdekében a továbbiakban maradjuk az évenként egy kiemelt versenyre épülő sportok példájánál. Ebben az esetben tehát a makrociklus időtartama egy év. A makrociklus során egyik megvalósítandó edzéscélt követi a másik, például: • alapképességek fejlesztése → sportág-specifikus képességek fejlesztése, versenyekre való felkészülés → a csúcsforma elérése és versenyzés → pihenés (pl. tánc, torna sportágak esetén); vagy: • alapozás → versenyekre való felkészülés → versenyzés → pihenés (pl. hosszútávfutás, erőemelés sportágak esetén).",
          "b) Mezociklus A makrociklus a fenti edzéscéloknak megfelelően különböző hosszúságú edzésperiódusokra bontható, ezeket nevezzük mezociklusoknak. A makrociklust tehát annyi mezociklusra kell bontanunk, ahány különböző felkészülési szakaszt (periódust) szeretnénk kialakítani. A mezociklusok elnevezése a következő: • alapozó időszak (cél: alapképességek fejlesztése és megszilárdítása), • formába hozó időszak (cél: sportág-specifikus fejlesztés), • formában tartó időszak vagy versenyidőszak (cél: versenyzés), • átmeneti időszak (cél: regeneráció, pihenés a következő idény megkezdéséig).",
          "c) Mikrociklus A felkészülés legkisebb szakaszait mikrociklusnak nevezzük, melyek hossza általában egy hét, de sportágtól függően 10 nap vagy ritkább esetben 14 nap (két hét) is lehet. A mikrociklusok az éves edzésprogram fontos alapegységei, melyek tervezésekor ügyelnünk kell a terhelés és pihenés (azaz: a nehéz és könnyű edzések) megfelelő arányának betartására – ezen múlik a szervezet megfelelő adaptációja, vagy a nemkívánatos túledzettség kialakulása. Egy mikrociklus a klasszikus edzéselmélet szerint 2-3 erős, 2-3 maximális és 1-2 határterhelést foglalhat magába. (Ezek a számok a versenyzők felkészülésére vonatkoznak, így a rekreáció-edzéselméletben, szabadidő-sportolók esetében nem helytállóak!)",
          "d) Edzésegységek A mikrociklusokalapelemei az egyes edzések. Az edzések száma nem jelzi egyértelműen a mikrociklus (napokban mért) hosszát, hiszen egy napra két edzésegység is juthat, pl. reggel állóképességi edzés (futás, úszás stb.), délután pedig erőfejlesztés (súlyzós köredzés, funkcionális tréning stb.)."
        ]
      },
      {
        "heading": "5.2.2 Az egyes edzésperiódusok főbb jellemzői",
        "paragraphs": [
          "A fentiekben leírt edzésperiódusok (mezociklusok) tartalma és edzéscélja a felkészülés vagy versenyidény előrehaladtának függvényében folyamatosan változik. A periódusok az alábbi sorrendben és ismérvekkel követik egymást: 1) Alapozó időszak (tiszta felkészülés):",
          "Az alapozó időszak első részét",
          "Az alapozó időszak második részében"
        ],
        "bullets": [
          "megteremti a versenyév sikeres teljesítésének fizikai, technikai, taktikai és pszichikai feltételeit;",
          "lényege a mozgástanulás és a komplex erőgyűjtés.",
          "a növekvő terjedelem,",
          "a sokoldalú gyakorlatok, és",
          "a mérsékelt intenzitás jellemzi.",
          "fokozódik az edzések speciális jellege,",
          "az edzések terjedelmecsökken, intenzitása növekszik,",
          "a programban kevesebb sokoldalú gyakorlat, több speciális gyakorlat szerepel."
        ]
      },
      {
        "heading": "5.2.2 Az egyes edzésperiódusok főbb jellemzői (2. rész)",
        "paragraphs": [
          "2) Formába hozó időszak (vegyes felkészülés):",
          "A formaidőzítés szempontjából döntő jelentőségű az utolsó 10-14 nap edzésmunkája: van, akit az utolsó héten már nem szabad jelentősen terhelni, inkább pihentetni kell; van, aki a pihenőtől leenged, ezért a verseny előtti héten már fokozatosan növekvő intenzitású edzésmunkát kell végeznie; és van olyan sportoló, aki igényli a pihenést, ugyanakkor szüksége van a verseny előtt néhány nappal egy intenzív lökésszerű terhelésre, amely a szervezetét készenléti állapotba hozza.",
          "3) Formában tartó időszak (versenyidőszak):"
        ],
        "bullets": [
          "átmenet az alapozó szakasz és a versenyidény között;",
          "időtartama általában 2-4 hét;",
          "a legfontosabb tényező az edzésintenzitás (a versenyidőszakéhoz hasonló);",
          "az elért teljesítőképességet sportág-specifikussá alakítja;",
          "kialakítja a versenyidőszak heti terhelési edzésrendjét;",
          "ebben az időszakban már nem szabad új mozgásokat tanítani, csak az alapozó időszakban tanultakat csiszolni;",
          "a felkészülés során olyan edzéseszközöket, edzésmódszereket kell alkalmazni, melyek a legjobban megfelelnek a versenyszám jellegének;",
          "az edzések lehetőleg abban az időpontban, olyan éghajlati körülmények között történjenek, mint amilyen a verseny helyszínén várható.",
          "kritikus eleme a formaidőzítés, melynek célja, hogy a sportoló az adott időben a lehető legjobb teljesítményét nyújtsa;",
          "a versenyzőnek nemcsak fizikálisan, de pszichésen is csúcson kell lennie (fontos az edző és a sportoló kapcsolata: emberismeret, bizalom, elfogadás stb.);",
          "a formaidőzítésen túl arról is gondoskodni kell, hogy a megszerzett edzettség a megfelelő szinten maradjon."
        ]
      },
      {
        "heading": "5.2.2 Az egyes edzésperiódusok főbb jellemzői (3. rész)",
        "paragraphs": [
          "4) Átmeneti időszak (aktív pihenés):"
        ],
        "bullets": [
          "átvezetés, kapcsolat az elmúlt és a következő sportidény között;",
          "a sportolónak testileg és lelkileg is ki kell kapcsolnia (az eredeti sportágtól eltérő, de szívesen űzött, szórakozást is nyújtó mozgásos tevékenységgel, masszázzsal stb.)."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-6",
    "subjectId": "edzeselmelet",
    "order": 6,
    "title": "Egy edzés szerkezete",
    "subtitle": "5 rész · ~5 perc",
    "readMinutes": 5,
    "sections": [
      {
        "heading": "Egy edzés szerkezete",
        "paragraphs": [
          "A különböző sportágak edzésegységeinek (tehát az egyes edzéseknek) tartalma jelentősen eltérhet egymástól, azonban az edzés felépítése a főbb szerkezeti egységeket tekintve mindig ugyanúgy épül fel:"
        ],
        "bullets": [
          "bemelegítés,",
          "fő rész,",
          "levezetés."
        ]
      },
      {
        "heading": "6.1 Bemelegítés",
        "paragraphs": [
          "A bemelegítés célja a szív és vérkeringési rendszer, az aktív és passzív mozgatórendszer (az izmok és ízületek), valamint az idegrendszer előkészítése a terhelésre. A bemelegítés tehát nemcsak fizikális, hanem pszichés ráhangolódást is jelent. A bemelegítés hossza és felépítése attól függ, hogy milyen jellegű lesz a fő rész, mennyi előkészítést igényel az ott végrehajtandó feladatok pontos és sérülésmentes kivitelezése.",
          "A bemelegítés alatt ügyelni kell az intenzitás lassú és fokozatos növelésére, az egyszerűbb feladatoktól az összetettebb gyakorlatokra való megfelelő átmenet kialakítására és a szisztematikusságra. Például az átmozgató gyakorlatoknál vagy felülről lefelé, vagy lentről felfelé haladunk végig az ízületeken, nem pedig össze-vissza; először végrehajtunk minden állásban vagy ülésben végzett átmozgató gyakorlatot és csak ezt követően váltunk testhelyzetet stb. Nagyon fontos az egyéni igények figyelembevétele is: vannak olyan sportolók, akiknek sokkal hosszabb időre van szükségük a megfelelő fizikai és mentális felkészültségi állapot kialakításához, így az ő bemelegítésüket személyre kell szabni.",
          "A versenyfelkészítési céllal végzett edzések bemelegítésének szerkezete általában az alábbi séma szerint áll össze:"
        ],
        "bullets": [
          "lassú, egyenletes tempóban végrehajtott átmozgatás, ízületről ízületre haladva;",
          "alacsony intenzitásról a közepesig növekvő keringésfokozó munka ciklikus mozgások, pl. járások, futások, szökdelések alkalmazásával;",
          "általános és speciális gimnasztikai szabadgyakorlatok;",
          "mérsékelttől a közepesen magas intenzitásig növekvő keringésfokozó munka, ciklikus és a ciklikus mozgások kombinált végrehajtásával;",
          "a fő rész tartalmához alkalmazkodó egyszerű erőfejlesztő gyakorlatok a sérülésmentes gyakorlat-végrehajtás előkészítésére;",
          "a fő részhez kapcsolódó speciális gimnasztika és egyéb előkészítő gyakorlatok (pl. dinamikus nyújtás);",
          "a fő rész aktuális képzési feladatához szükséges rávezető mozgásminták, gyakorlatok és versenyelemek."
        ]
      },
      {
        "heading": "6.2 Fő rész",
        "paragraphs": [
          "A fő rész tartalma függ az adott sportágtól, az edzést végzők életkorától és motivációjától (pl. gyermek, serdülő, felnőtt, szenior; verseny-felkészülési vagy egészségmegőrző céllal végzett edzés stb.), valamit attól is, hogy a felkészülés mely szakaszában vagyunk és mi az aktuális edzéscél (pl. a versenysportban: erő-állóképesség fejlesztése / technika csiszolása / versenyszituációban történő gyakorlás; az egészségmegőrző edzések során lehet pl. testsúly csökkentése / állóképesség fejlesztése és arányos izomzat kialakítása / hajlékonyság fokozása és koordinációs képességek javítása).",
          "Az edzés fő része az edzésprogramban meghatározott terhelési paraméterekkel (intenzitás, terjedelem, edzéseszközök stb.) végrehajtott szisztematikus munka, pontosan körülírt képzési feladattal. A fő résznek nem meghatározható a „szokásos időtartama” (hossza), mivel az az igénybevétel mértékétől függ. Minél intenzívebb, fizikailag és mentálisan megterhelőbb (pl. nagy összpontosítást igénylő) feladatokból áll, annál rövidebb ideig várható el a sportolótól a megfelelő minőségű végrehajtás. A teljes edzés időtartama ettől nem lesz rövidebb, mert a nehéz, koncentrált munkavégzést igénylő fő részek előkészítése (bemelegítés) és feldolgozása (levezetés) viszont arányosan hosszabb, mint egy „átlagos” edzésé.",
          "A fő részben végrehajtott feladatok általában az alábbi sorrendiségben követik egymást:"
        ],
        "bullets": [
          "általános és speciális képességfejlesztő gyakorlatok, egymásra épülő, növekvő nehézségi szintű rendszerben;",
          "új elemek (technikai, taktikai, koreográfia) betanulása, betanítása (alapelveit, sorrendiségét lásd a „Mozgástanítás” című fejezetben), ismétlések által történő megszilárdítása;",
          "az újonnan tanult részek beillesztése a meglévő mozgásrepertoárba, különböző feladathelyzetekben történő alkalmazás;",
          "verseny- vagy mérkőzésszituációkban történő gyakorlás (nem minden edzésen kerül rá sor)."
        ]
      },
      {
        "heading": "6.3 Levezetés",
        "paragraphs": [
          "Ahogy a bemelegítés, úgy a levezetés tartalma is a fő résztől függ. Minél összetettebbek és megerőltetőbbek voltak a fő részben végrehajtott sportmozgások és feladatok, annál alaposabb „feldolgozást” igényelnek a mozgatórendszer, a keringési és légzési rendszer és az idegrendszer szintjén. Egy 45 perces könnyű gyaloglást követően elegendő 5-8 perces nyújtás az érintett izomcsoportokra, egy versenyszerű gyakorlást követően azonban nemcsak hosszabb stretchingre, de ezt megelőzően egy könnyű aerob levezetésre, majd a nyújtást követően egy alapos masszázsra vagy szaunázásra, sőt, akár egy koncentrációs gyakorlatra (pl. a gyakorlatok gyenge pontjainak gondolatban végzett kijavítására és a helyes mozgásminták megerősítésére) is szükség lehet.",
          "A levezetés pszichés szempontból is fontos: a sportolóknak vagy résztvevőknek jó hangulatban (pozitív megerősítésekkel) kell távozniuk az edzésről. Ez különösen fontos akkor, amikor a fő részben új, nehéz (esetleg veszélyes) feladatokat hajtott végre a sportoló, amelyek első alkalommal nem sikerültek, nem sikerülhettek tökéletesen. De ugyanekkora jelentősége van a szabadidősportban is, amikor egy kezdő, edzetlen, ügyetlen résztvevő először végzi el az adott edzésprogramot, főleg, ha csoportos edzésen vett részt, ahol nála jobb képességű résztvevőkkel is találkozott.",
          "Jó feladat-végrehajtás, sikerélménnyel zárult edzés esetén a „felpörgött” sportoló megfelelő ellazulását kell segíteni. A szimpatikus idegrendszer túlsúlyával szemben egy nyugodt, paraszimpatikus túlsúlyú, a regenerációs folyamatokat elősegítő állapot elérésére kell törekedni."
        ]
      },
      {
        "heading": "6.3 Levezetés (2. rész)",
        "paragraphs": [
          "A levezetés nem feltétlenül az edzőteremben ér véget, mivel a mozgással végrehajtott szakaszt követően több kiegészítő módszer is alkalmazható, mint pl. az autogén tréning vagy más mentális technikák alkalmazása; szauna, masszázs, más vizes kezelések; pakolások, növényi hatóanyaggal végzett terápiák; antigravitációs testhelyzetek; légző gyakorlatok stb.",
          "Csapatsportok esetén fontos az edzésen történtek „kibeszélése”, gyermekek esetén pedig a játékos feladatokkal, oldott és kötetlen hangulatban történő befejezés.",
          "A levezetés tehát (akár az itt felsoroltaktól eltérő sorrendben) a következő részekből áll(hat) össze:"
        ],
        "bullets": [
          "játékos feladatok, mozgásos játékok;",
          "egyénileg végzett feladat-végrehajtás lassabb tempóban, koncentrálva (a helyes mozdulatsor megerősítése);",
          "alacsony intenzitáson végzett, könnyű, ciklikus (aerob) mozgás;",
          "statikus nyújtó gyakorlatok (egyedül vagy társ segítségével);",
          "megbeszélés, az edzés értékelése;",
          "relaxáció;",
          "masszázs, szauna, fürdő stb.;",
          "videó-elemzés, edzésadatok feldolgozása (pl. pulzusgörbe, edzésadatokból készített statisztikák stb.) egyénileg vagy csoportosan."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-7",
    "subjectId": "edzeselmelet",
    "order": 7,
    "title": "A mozgásszerkezet",
    "subtitle": "4 rész · ~2 perc",
    "readMinutes": 2,
    "sections": [
      {
        "heading": "A mozgásszerkezet",
        "paragraphs": [
          "„Mozgásszerkezeten valamely mozgásforma fázisainak és ritmusának összekapcsolását értjük.” [Nádori]"
        ]
      },
      {
        "heading": "7.1 A mozgásszerkezet összetevői",
        "paragraphs": [
          "A mozgások a térben elhelyezhetők, időtartamuk mérhető, dinamikájuk jól érzékelhető. E három paraméter segítségével bármely mozgás, gyakorlat leírható, jellemezhető. A három összetevő a következőképpen áll össze egy szerkezetté:"
        ],
        "bullets": [
          "Térbeliség: a test kiinduló és befejező helyzete a talajhoz és a szerhez viszonyítva; a testrészek egymáshoz viszonyított helyzete és annak változása; a mozgás iránya, kiterjedése, formája stb.",
          "Időbeliség: a mozgásvégrehajtás időtartama; a mozgás sebessége; a fontos testpontok gyorsulásai stb.",
          "Dinamika: az izom által kifejtett erő; a külső ellenállások hatóereje és azok kölcsönhatása a mozgás létrehozásában és befolyásolásában."
        ]
      },
      {
        "heading": "7.2 A mozgásvégrehajtás szakaszai",
        "paragraphs": [
          "A mozgások végrehajtása közben három szakasz különíthető el:",
          "Az egyszerűbb szerkezetű folyamatos (ciklikus) mozgásoknál az előkészítő és befejező egység összefolyik, így a háromfázisú mozgást két szakaszból állónak érzékeljük."
        ],
        "bullets": [
          "előkészítő szakasz (kiindulási helyzet felvétele, izmok előfeszülése),",
          "fő szakasz (a sportmozgás vagy gyakorlat végrehajtása),",
          "befejező szakasz (a mozgás befejezése, végpozíció)."
        ]
      },
      {
        "heading": "7.3 A mozgások csoportosítása a mozgásszerkezet alapján",
        "paragraphs": [
          "1) A ciklikus mozgások jellemzője a mozgásfázisok folyamatos ismétlődése: egyik fázis befejező szakasza a következő fázis előkészítő szakaszába megy át „törés” nélkül. Ilyen mozgás pl. a futás, az evezés, a kerékpározás. 2) Az egyszeri aciklikus mozgásoknál jól látható a mozdulat előkészítéséből, végrehajtásából és befejezéséből álló (egy darab) mozgásfázis, amely nem, vagy csak egy bizonyos szünet után ismétlődik meg. Ebbe a kategóriába tartozik többek között a helyből dobás, helyből el- vagy felugrás, vagy egy-egy önálló tornaelem (egy hátra szaltó, egyszeri helyben fordulat, egy spárgaugrás stb.). 3) Az összetett aciklikus mozgások különböző (önálló) mozgásfázisok összekapcsolásával jönnek létre, és három alcsoportjuk létezik:"
        ],
        "bullets": [
          "egyszeri aciklikus mozgásfázisok összekapcsolásával létrejövő összetett aciklikus mozgás, mint pl. a szertorna gyakorlat (egy szaltó + egy láblendítés + egy mérlegállás stb.;",
          "ciklikus és egyszeri aciklikus mozgásfázis összekapcsolásával létrejövő összetett aciklikus mozgás, mint pl. a távolugrás (futómozgás + ugrás), a gerelyhajítás (futómozgás + dobás) stb.;",
          "az előző kettő alcsoport kombinációja, ahol különböző ciklikus és egymással összekapcsolt egyszeri aciklikus mozgáselemek állnak össze folyamatosan végrehajtott mozgásprogrammá (pl. aerobik, műkorcsolya, RSG, torna vagy tánc versenygyakorlatok és koreográfiák)."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-8",
    "subjectId": "edzeselmelet",
    "order": 8,
    "title": "A motoros képességek rendszere",
    "subtitle": "5 rész · ~3 perc",
    "readMinutes": 3,
    "sections": [
      {
        "heading": "A motoros képességek rendszere",
        "paragraphs": [
          "A 3. fejezetben a teljesítmény összetevőinek elemzésekor már röviden definiáltuk a képesség és a készség fogalmát, és szó esett a teljesítményben betöltött szerepükről is. Ezt a gondolatmenetet kell tovább folytatnunk a sportképességek rendszerének részletes áttekintéséhez."
        ]
      },
      {
        "heading": "8.1 Képességek és készségek kapcsolata a mozgásvégrehajtásban",
        "paragraphs": [
          "Mindenfajta sporttevékenység sikeres végrehajtásához többféle képesség együttes igénybevételére van szükség. Minél összetettebb a mozgás, annál többfélére, például:",
          "A képesség az egyén alapvető jellemvonása, amelyen edzéssel csak bizonyos mértékben lehet változtatni, mivel genetikailag kódolt tulajdonságokról van szó.",
          "Ezzel szemben a mozgáskészség egy tanult viselkedésforma, amely rendszeres gyakorlás eredményeként alakul ki."
        ],
        "bullets": [
          "motoros képességekre (állóképesség, erő, hajlékonyság, gyorsaság stb.), amelyek a mozgás-kivitelezés színvonalát,",
          "emocionális-affektív képességekre (öröm/harag, önkontroll, szabálytisztelet, motiváció stb.), amelyek az érzelmi reakciók jellegét, mélységét, és",
          "kognitív képességekre (érzékelés, észlelés, emlékezés, analizálás, kombinálás, döntés stb.), amelyek a gondolkodás és szituációk megoldásának minőségét határozzák meg."
        ]
      },
      {
        "heading": "8.1 Képességek és készségek kapcsolata a mozgásvégrehajtásban (2. rész)",
        "paragraphs": [
          "Vegyünk példaként egy aerobik versenygyakorlatot! Ugyanazt a koreográfiát azonos ideje tanuló, egyformán szorgalmasan gyakorló, mozgáskészségét (a mozdulatok kivitelezésének pontosságát, finomságát, harmóniáját, összetettségét stb.) tekintve hasonló szinten álló két sportoló közül az fog győzni, akinek aerob és anaerob kapacitása, izomereje, mozgásgyorsasága, ízületi hajlékonysága, robbanékonysága, ritmustartó képessége stb. jobb a társáénál. Hiába képes a koreográfia készségszintű végrehajtására („csukott szemmel is képes vagyok megcsinálni”), ha genetikai adottságai lekorlátozzák a motorikus teljesítményét – bármennyi kemény edzésmunka is áll mögötte! Természetesen a „vesztes” sportoló állóképessége, erőszintje, hajlékonysága, gyorsasága sokkal jobb, mint egy hasonló adottságokkal született, inaktív (rendszeres edzésmunkát nem végző) személyé, de van egy teljesítményhatár, amit nem fog tudni átlépni a genetikai korlátok miatt (ezért fontos a gyermekkori sportágválasztás, a serdülőkori kiválasztás).",
          "A képességek kemény munkával elérhető, de át nem léphető „elvi” határát genetikai potenciálnak nevezzük. Az edzettségi állapot fejlesztése közben minél közelebb érünk ehhez a határvonalhoz, annál több befektetett munkát igényel a teljesítőképesség javítása, és mégis annál kisebb lépésekkel haladunk előre. Ezt a törvényszerűséget fogalmazza meg a 4. fejezet 11. pontjában az optimális edzésráfordítás alapelve. Az alapszint (edzetlen állapot) közelében viszonylag kevés és könnyű munkával látványos fejlődés produkálható: ha egy kezdő heti három alkalommal edz egy éven át, több képesség tekintetében is ugrásszerű változást fogunk tapasztalni. Magas képességszinten már csak speciális edzéseszközök (terhelés-élettani felmérések, pszichológiai módszerek, speciális ruházat és felszerelés, tapasztalt szakemberek közreműködése, edzőtáborozás stb.) segítségével lehet „kipréselni” újabb és újabb maximumot a sportolóból, de a fejlődésnek az időkorlát (a sportoló kiöregedése), a motivációhiány (a versenyző kiégése, elfáradása), az egészségi állapot romlása (sérülés, műtét), finanszírozási problémák stb. vethetnek véget. A cél és a tét ismeretében kell eldönteni, mekkora árat érdemes és szabad fizetni a várható (de nem garantálható) sikerekért."
        ]
      },
      {
        "heading": "8.2 A motoros képességek rendszere",
        "paragraphs": [
          "A sporttevékenység elemzése szempontjából a legfontosabb képességcsoport a motorikus képességek, melyek két nagyobb, és egy besorolás szempontjából vitatott területre bonthatók:",
          "Az ízületi mozgékonyságot egyes szerzők a kondicionális képességek közé sorolják, a szakirodalom jelentős része azonban önálló (sem a kondicionális, sem a koordinációs kategóriába nem tartozó) képességként tünteti fel."
        ],
        "bullets": [
          "kondicionális képességek: állóképesség, erő, gyorsaság;",
          "koordinációs képességek: egyensúly, térbeli tájékozódó képesség, mozgásérzékelés (kinesztézis), reagálási képesség, ritmusképesség, gyorsasági koordináció;",
          "ízületi mozgékonyság (hajlékonyság, lazaság)."
        ]
      },
      {
        "heading": "8.3 A motoros képességeket befolyásoló fő szervrendszerek",
        "paragraphs": [
          "Minden egyes sportképességnek megvan a maga „uralkodó” szervrendszere. Annak ellenére, hogy minden mozgás, sporttevékenység végrehajtásához több szervrendszer összehangolt működése szükséges, mégis az egyes képességekhez tartozó kiemelt szervrendszer működési szintje határozza meg elsősorban az adott képességben elérhető teljesítmény színvonalát. A képesség – szervrendszer párok a következők:",
          "állóképesség → anyagcsere erő → mozgatórendszer gyorsaság → központi idegrendszer koordinációs képességek → központi idegrendszer ízületi mozgékonyság → mozgatórendszer A következő három fejezetben áttekintjük a három képességcsoport (kondicionális képességek, koordinációs képességek, ízületi mozgékonyság) összetevőit, valamint egyenként sorra vesszük a csoportokba tartozó sportképességeket."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-9",
    "subjectId": "edzeselmelet",
    "order": 9,
    "title": "Kondicionális képességek: állóképesség, erő, gyorsaság",
    "subtitle": "34 rész · ~20 perc",
    "readMinutes": 20,
    "sections": [
      {
        "heading": "Kondicionális képességek: állóképesség, erő, gyorsaság",
        "paragraphs": [
          "„Kondicionális képességnek nevezzük a sportteljesítmény feltételeként szereplő testi képességek azon csoportját, amelyekbe elsősorban az erő, a gyorsaság és az állóképesség tartozik.” [Nádori] Bár az elméleti oktatásban – a tanulás megkönnyítése érdekében – az egyes képességeket különkülön elemezzük, a gyakorlatban mindig kevert formában találkozunk velük. A kondicionális képességek alapja, kiindulópontja az izom-összehúzódás:",
          "A fenti gondolatmenetből kiderül, hogy mindhárom képességet jelentősen befolyásolja az izomtevékenység „minősége”, melyet az alábbi tényezők határoznak meg:",
          "Ezek az élettani tényezők az egyes kondicionális képességekben különböző hangsúlyt kapnak: az erő nagysága elsősorban a kontraktilitási tényezőktől, az állóképesség az izom-anyagcsere minőségétől, a gyorsaság pedig az idegimpulzusok terjedési sebességétől függ. Az edzések során mindhárom tényező egyénre jellemző módon és arányban, de nagyjából párhuzamosan fejlődik egy adott szint eléréséig. Azonban „egy bizonyos fejlettségi szinten túl valamelyik előnyben részesített funkció további fejlesztése korlátozni fogja a többi biológiai funkció fejlődését”. [Nádori] A fentiek értelmében tehát egyszerre maximumot nyújtani a súlyzós tréningben, az állóképességi edzéseken és a gyorsaságfejlesztésben kivitelezhetetlen feladat. Egy preferált funkció „csúcsra járatása” magával vonja a másik két területen nyújtott teljesítmény romlását."
        ],
        "bullets": [
          "amikor az erőről beszélünk, akkor az izomerőt, az erőkifejtés mértékét elemezzük;",
          "ha az erőkifejtés hosszabb időn át zajlik, vagy többször ismétlődik, akkor az állóképesség tanulmányozása kerül előtérbe;",
          "amennyiben a végrehajtás sebessége lényeges tényező, akkor a gyorsaság összetevőit kell számba vennünk.",
          "kontraktilitás (lassú és gyors rostok aránya, izomrostok száma, keresztmetszete);",
          "anyagcsere (izom energianyerése: aerob, anaerob laktacid vagy anaerob alaktacid);",
          "idegimpulzus felvétel/leadás (a gerincvelőn át az agyból érkező vagy agyba futó ingerek terjedési sebessége)."
        ]
      },
      {
        "heading": "Kondicionális képességek: állóképesség, erő, gyorsaság (2. rész)",
        "paragraphs": [
          "Ezt a törvényszerűséget írja le a Hill-tétel, mely a következőket rögzíti:",
          "A három kondicionális képesség egymáshoz viszonyított arányának összes lehetséges változatát sorra véve az alábbi kombinációk, azaz speciális (komplex) kondicionális képességek alakíthatók ki az edzések függvényében: Hosszútávú állóképesség Középtávú állóképesség (Erő-állóképesség + Gyorsasági állóképesség) Rövidtávú állóképesség Gyorsasági állóképesség Erő-állóképesség Maximál-erő Mozgásgyorsaság Gyorserő"
        ],
        "bullets": [
          "a legnagyobb erő és a legnagyobb gyorsaság szorzata állandó (Pmax x Vmax);",
          "a legnagyobb erő és a legnagyobb állóképességi teljesítmény szorzata (Pmax x tmax) is állandó; valamint",
          "a legnagyobb gyorsaság és a legnagyobb állóképességi teljesítmény szorzata (Vmax x tmax) is állandó egy izomra, azonos izomtevékenységre vonatkoztatva."
        ]
      },
      {
        "heading": "9.1 Az állóképesség",
        "paragraphs": [
          "„A szervezet fáradással szembeni ellenálló képességét hosszan tartó sportbeli erőkifejtések során állóképességnek nevezzük.” [Nádori] A kitűnő állóképességű sportolóra az alábbi tulajdonságok jellemzők:"
        ],
        "bullets": [
          "gazdaságos mozgásvégrehajtás,",
          "jó mozgástechnika, jó koordináció,",
          "a terhelésintenzitás állandó szinten tartása (pl. ciklikus sportágakban),",
          "jó monotónia-tűrés (hosszú időtartamú terhelésnél),",
          "a keringési és légzési rendszer magas szintű működése,",
          "gyors anyagcsere,",
          "a terheléseket követő gyors regeneráció."
        ]
      },
      {
        "heading": "9.1.1 Az állóképesség kategorizálása",
        "paragraphs": [
          "Az állóképességet többféleképpen is kategorizálhatjuk:",
          "Az alábbiakban áttekintjük mind a négyféle felosztást.",
          "9.1.1.1 Aerob és anaerob állóképesség Aerob állóképességi terhelés közben az izmoknak elegendő oxigén áll rendelkezésre a glikogén és a zsírsavak oxidatív úton történő lebontásához. Ezek az anyagok az izomsejtekben található mitokondriumokban széndioxidra és vízre bomlanak le, majd a végtermékek kiválasztódnak a szervezetben (a víz pl. izzadás és vizelet formájában, a széndioxid pedig a kilégzéssel távozik)."
        ],
        "bullets": [
          "vizsgálhatjuk az anyagcsere-folyamatok szempontjából (aerob és anaerob állóképesség),",
          "az igénybe vett izmok mennyiségét tekintve (általános és lokális állóképesség),",
          "a terhelés időtartama alapján (rövid-, közép- és hosszútávú állóképesség),",
          "vagy a többi kondicionális képességgel fennálló kapcsolat szerint."
        ]
      },
      {
        "heading": "9.1.1 Az állóképesség kategorizálása (2. rész)",
        "paragraphs": [
          "Az aerob (oxidatív) úton történő energianyerés órákig képes biztosítani a mozgáshoz szükséges energiát.",
          "Amíg a terhelésintenzitás olyan mértékű, hogy az energianyerés tisztán aerob anyagcsere folyamatok útján megy végbe, oxigén steady-state-ről beszélünk (steady-state: állandóság, egyensúlyi állapot), amely azt jelenti, hogy a szervezet oxigénfelvétele és az oxigén-felhasználása egyensúlyban van. Az oxigén steady-state állapotot a sportoló edzés közben éri el, mivel a mozgás megkezdését követően a légzőrendszer, valamint a szív és keringési rendszer alkalmazkodása néhány percet igényel. (Az alkalmazkodási reakció ingere a megnövekedett izommunka, amelyhez több oxigénre van szükség; válaszként megemelkedik a pulzusszám és a légzésfrekvencia, gyorsul az anyagcsere).",
          "A kardiovaszkuláris rendszer megkésett válaszreakciója oxigénhiányt idéz elő, amelyet oxigénadósságnak nevezünk. A terhelés befejeződése után a szervezet a nyugalmi oxigénfelvételi értéknél nagyobb mennyiségű oxigént vesz fel, hogy az edzés megkezdésekor keletkezett oxigénadósságot kiegyenlítse. Ez az oka annak, hogy terhelést követően a pulzusszám csak lassan, fokozatosan csökken a nyugalmi érték közelébe."
        ]
      },
      {
        "heading": "9.1.1 Az állóképesség kategorizálása (3. rész)",
        "paragraphs": [
          "Anaerob állóképességi terhelés során a munka intenzitása eléri azt a szintet, ahol a keringési rendszer már nem képes elegendő mennyiségű oxigént szállítani az izmok működéséhez, így a szervezet oxigénhiányos, anaerob üzemmódba kapcsol át, ahol az izmok elsősorban szénhidrátok (glükóz, izomglikogén) lebontásából nyerik a munkavégzéshez szükséges energiát.",
          "A folyamat egyik melléktermékeként tejsav (laktát) keletkezik, amely az izomrostok között felhalmozódó anyagcsere-melléktermékként hozzájárul az erős fáradtságérzet kialakulásához.",
          "Ezt neveztük anaerob laktacid energianyerési módnak, amely csupán néhány percig tartható fent; ezt követően a terhelés intenzitása lecsökken annak érdekében, hogy a szervezet elegendő oxigénhez juthasson az aerob üzemmódra való átkapcsolással."
        ]
      },
      {
        "heading": "9.1.1 Az állóképesség kategorizálása (4. rész)",
        "paragraphs": [
          "Amennyiben az anaerob munkavégzés eléri a maximális intenzitást, néhány másodperc erejéig az izomsejtekben tárolt ATP lebontása (ATP → ADP+P), majd reszintézise (ADP és CP felhasználásával történő felépítése) szolgáltatja a mozgáshoz szükséges energiát. Ebben az esetben nem keletkezik tejsav, így az anaerob energianyerő folyamatok e típusát anaerob alaktacid energianyerési módnak nevezzük.",
          "Ez a legpazarlóbb, leggazdaságtalanabb energianyerési út, amely csupán 10-15 másodpercig tartó izomműködést tesz lehetővé.",
          "Az aerob vagy anaerob energianyerési mód a legtöbb esetben kiegészíti egymást az edzés során."
        ]
      },
      {
        "heading": "9.1.1 Az állóképesség kategorizálása (5. rész)",
        "paragraphs": [
          "Mindkét folyamatnak vannak előnyei és úgynevezett „hátrányai”, melyet az alábbi táblázatban foglaltunk össze: ANAEROB ENERGIANYERÉS AEROB ENERGIANYERÉS ELŐNYÖK HÁTRÁNYOK ELŐNYÖK HÁTRÁNYOK",
          "9.1.1.3 Rövid-, közép- és hosszútávú állóképesség Hosszútávú állóképességről beszélünk 15-30 percet meghaladó, folyamatos intenzitású, a teljesítmény csökkenése nélkül fenntartható munka esetén. Az edzés csaknem kizárólag aerob pulzus-zónában történik, és leglényegesebb pontja a megfelelő edzésintenzitás kiválasztása, az oxigén steady-state állapot megtalálása, ahol az intenzitás kellően magas a megfelelő teljesítmény eléréséhez, de nem olyan magas, hogy tejsav-felhalmozódást indítson be. Jellemző versenyszáma pl. a maratoni futás, az országúti versenykerékpározás.",
          "A középtávú állóképességi terhelés időtartama 2-9 perc közötti, a terhelés jellege miatt igazi „gyilkos iram”: a munkát viszonylag magas intenzitáson, jelentős anaerob energiafelhasználási hányad mellett kell végezni úgy, hogy a teljesítmény ne csökkenjen. Mind az erő-állóképességi, mind a gyorsasági állóképességi edzettségnek magas szintűnek kell lennie a jó középtávú teljesítmény eléréséhez. Jellemző versenyszáma pl. a 800-1500 méteres síkfutás, a 200-400 méteres úszás."
        ]
      },
      {
        "heading": "9.1.1 Az állóképesség kategorizálása (6. rész)",
        "paragraphs": [
          "A rövidtávú állóképességre 45 másodperc és 2 perc közötti erőkifejtéseknél van szükség, ahol igen magas az anaerob, és nagyon alacsony az aerob energiafolyamatok részesedése az anyagcserében. A mozgás idegimpulzusok felvétele és leadása szempontjából (a nagy mozgásfrekvencia miatt) a központi idegrendszer számára nagy megterhelést jelent. Jellemző versenyszáma pl. a 60 méteres síkfutás.",
          "9.1.1.4 Az állóképesség kategorizálása más kondicionális képességekhez való viszonya alapján Az erő-állóképesség a szervezet fáradással szembeni ellenálló-képessége a hosszan tartó, viszonylag nagy erőkifejtések során. E képességre a nagy ellenállást igénylő aciklikus sportágakban (pl. küzdősportok, szertorna), a középtávú állóképességi sportágakban (pl. 1500m síkfutás, 400m vegyes úszás), valamint a hosszú távú állóképességi sportágakban is szükség van.",
          "A gyorsasági állóképesség fáradással szemben fellépő ellenálló-képességet jelent a nagy sebességű mozgások vagy mozdulatok többször ismételt végrehajtása során. A rövid időtartamú, ciklikus sportágakban (pl. 200m síkfutás) van nagy jelentősége. A gyorsasági állóképességi teljesítmény csökkenésében az idegrendszer elfáradása is fontos szerepet játszik."
        ]
      },
      {
        "heading": "9.1.1 Az állóképesség kategorizálása (7. rész)",
        "paragraphs": [
          "Az alap-állóképesség, mint a fáradással szembeni ellenálló-képesség egy olyan, sportágtól független képesség, ahol a szervezet sok izomcsoport igénybevétele mellett intenzitáscsökkenés nélkül képes ellenállni az elfáradásnak bármilyen jellegű terhelés esetén.",
          "is"
        ],
        "bullets": [
          "gyorsan",
          "a szervezet rövid",
          "a szervezet hosszú",
          "15-20 perc működésbe lép",
          "maximális intenzitást tesz lehetővé ideig bírja a terhelést",
          "tejsav keletkezésével jár",
          "a zsírraktárokat nem érinti, szénhidrátokat használ fel ideig bírja a terhelést"
        ]
      },
      {
        "heading": "9.1.1 Az állóképesség kategorizálása (8. rész)",
        "paragraphs": [],
        "bullets": [
          "nem keletkezik a teljesítményt csökkentő elteltével lép működésbe",
          "csak alacsony anyagcsere- vagy melléktermék",
          "közepes",
          "az energianyerés elsősorban zsírsavak intenzitás esetén működik lebontásával történik 9.1.1.2 Lokális és általános állóképesség A mozgásban résztvevő izmok arányát figyelembe véve lokális (helyi) és általános állóképességet különböztetünk meg. Amennyiben a mozgáshoz az összes vázizom kb. 15%-ánál (1/7-ed részénél) kevesebb izom összehúzódásra van szükség, az edzés csupán lokális hatást vált ki, mivel az érintett izmok többlet-oxigénigénye viszonylag csekély, így a kardiopulmonális (keringési és légzési) rendszer oxigénszállító kapacitását nem veszi túlságosan igénybe. Ebből adódóan a lokális állóképességet az érintett izom „adottságai” befolyásolják, pl. annak hajszálérhálózata, az izomsejtekben a mioglobin mennyisége, az aerob illetve anaerob energiatermelő folyamatokhoz szükséges enzimállomány, valamint a foszfát és glikogénraktárak nagysága. A vázizomzat 15%-nál nagyobb igénybevételénél beszélünk általános állóképességről, ahol a teljesítményt (dinamikus erőkifejtés esetén) a lokális izommunkától eltérően más tényezők befolyásolják, pl. a kardiopulmonális rendszer kapacitása, az anyagcsere és a sportág-specifikus koordináció."
        ]
      },
      {
        "heading": "9.1.2 Állóképesség-fejlesztő módszerek",
        "paragraphs": [
          "A tartós módszerek jellemzője a nagyobbrészt aerob energiaellátás, a hosszú időtartam, és a ciklikus mozgások alkalmazása. E csoportba tartozik az egyenletes iramot vagy pulzusszámot alkalmazó maratoni módszer, illetve a váltakozó iramot és szívfrekvenciát alkalmazó iramjáték vagy fartlek módszer.",
          "Az intervallumos edzésmódszerek jellemzője a terhelési és pihenő szakaszok tervszerű, szabályos váltakozása, ahol a pihenő szakasz során nem teljes, hanem csak részleges pihenőt alkalmazunk (tehát: teljes leállás helyett alacsonyabb intenzitást). E csoportba tartozik a kisebb intenzitásbeli különbségeket (közepes vagy közepesen magas intenzitású, hosszabb terhelési szakaszokat és alacsony vagy közepes intenzitású pihenő szakaszokat) tartalmazó extenzív intervall (pl. hosszú- és középtávú intervall edzések), valamint a nagy intenzitásbeli különbségeket (magas vagy nagyon magas intenzitású, rövidebb terhelési szakaszokat és közepes vagy alacsony intenzitású, a terhelésnél hosszabb pihenőket) tartalmazó intenzív intervall (pl. mini-, rövidtávú vagy középtávú intervall edzések). A módszer alapvető szabálya, hogy az újabb terhelési szakasz legalább 120 ütés/perces pulzusnál elkezdődjön, hogy a sportoló semmiképp ne kerüljön edzés alatt a teljes helyreállítódás és regeneráció fázisába.",
          "Az ismétléses módszer az intenzív intervallumos módszerhez hasonló, de a terhelési szakaszok intenzitása eléri az egyéni maximális értéket, így a pihenő szakaszokban teljes pihenőt (leállást) engedélyezünk a sportolónak (amely általában részleges pihenőre vált, ahogy a pulzusszám jelentősen csökkenni kezd). E módszer a gyorsasági állóképesség fejlesztéséhez alkalmazható."
        ]
      },
      {
        "heading": "9.1.2 Állóképesség-fejlesztő módszerek (2. rész)",
        "paragraphs": [
          "A verseny- vagy ellenőrző módszer lényege, hogy a fiziológiai, technikai és pszichés feltételek a lehető legjobban közelítsék meg a verseny feltételeit. Ezzel a módszerrel egy speciális képesség, a verseny-állóképesség fejlesztésére törekszünk."
        ]
      },
      {
        "heading": "9.1.3 Az állóképességi terhelés során alkalmazott pulzus-célzónák",
        "paragraphs": [
          "Az állóképességi edzések intenzitásának meghatározására szolgáló pulzus-célzónák alsó és felső határértékeit az egyéni maximális pulzusszám (HRmax) bizonyos százalékában adjuk meg. A szakirodalomban a HRmax 50%-ától (amely alatt az edzés semmiféle ingert nem jelent a szervezet számára) a HRmax 100%-áig terjedő skálának többféle felosztási módja is megtalálható. Az utóbbi években egyre inkább a legegyszerűbb, tízesével növekvő (ötzónás) felosztási mód terjedt el, amelyhez a következő edzéscélok kapcsolhatók:"
        ],
        "bullets": [
          "HRmax 50-60%-a között: nagyon könnyű intenzitási zóna → regeneráló edzés, preventív vagy rehabilitációs céllal végzett testmozgás;",
          "HRmax 60-70%-a között: könnyű intenzitási zóna → zsírégető tréning, alap-állóképesség fejlesztés, edzetlen és kezdő személyek edzése;",
          "HRmax 70-80%-a kötött: mérsékelt (közepes) intenzitási zóna → hosszútávú állóképesség fejlesztése, edzett sportolók alapozó edzése;",
          "HRmax 80-90%-a között: magas (szubmaximális) intenzitási zóna → egy edzésen belül többször ismétlődő anaerob terhelésekhez megfelelő zóna (pl. középtávú intervall, fartlek);",
          "HRmax 90-100-a között: nagyon magas (maximális) intenzitási zóna → egy edzésen belül kevés, nagyon rövid, maximális sebesség/ellenállás/intenzitás mellett végrehajtott, vagy a végkimerülés elérését célzó feladatok végrehajtásához (gyorsaság, robbanékonyság fejlesztése; ismétléses módszerrel végrehajtott edzés)."
        ]
      },
      {
        "heading": "9.2 Az erő",
        "paragraphs": [
          "„Izomerőn a külső erők és a mozgás közben fellépő belső erők, ellenállások legyőzésének képességét értjük az izomzat aktív erőkifejtésének (rövidülés és feszültségnövekedés) segítségével.” [Nádori] Az erőkifejtés nagyságát két tényező határozza meg:"
        ],
        "bullets": [
          "a gerincvelő elülső szarvából érkező ingerület jellege, erőssége;",
          "az izom tömege (izomrostok összetétele, száma, keresztmetszete) és az ingerületre adott válasza (hosszváltozása)."
        ]
      },
      {
        "heading": "9.2.1 Az izom hosszváltozása az erőkifejtés során",
        "paragraphs": [
          "Az összehúzódási ingerre az izom háromféleképpen reagálhat: hosszváltozás nélkül megfeszülhet (1), illetve hosszának változtatásával megrövidülhet (2), vagy megnyúlhat (3).",
          "Tekintsük át a három folyamatot, és kategorizáljuk az izommunka típusait!",
          "Izometriás izommunkáról beszélünk, ha az izom hossza nem változik (izo=állandó, metria=hossz vagy távolság). Tehát az eredési és tapadási pontok nem közelednek egymáshoz, viszont az izom az ellenállás nagyságától függő mértékben megfeszül (megtartja a súlyt, a pozíciót, az ízületi szöget)."
        ]
      },
      {
        "heading": "9.2.1 Az izom hosszváltozása az erőkifejtés során (2. rész)",
        "paragraphs": [
          "Anizometriás izommunkáról beszélünk, ha az izom hossza megváltozik (an-izo=nem állandó, metria=hossz): megnő vagy csökken, annak függvényében, hogy az ellene ható erőket legyőzi (=megrövidülés, összehúzódás), vagy enged az ellene ható erőknek (=megnyúlás).",
          "Egyes szakirodalmak az anizometriás izommunkát izotóniás izommunkaként említik (izo=állandó, tónia=tónus, feszülés). Más szerzők azért nem tartják megfelelőnek az „izotónia” (állandó feszülés) kifejezést, mert a sporttevékenységek során nagyon ritkán fordul elő, hogy rövidülés vagy megnyúlás során az izom feszülése állandó (képzeljünk el példának egy álló helyzetben, súlyzórúddal végzett bicepszgyakorlatot, ahol folyamatosan változik az izmok feszülése attól függően, hogy az alkar leengedett, vízszintes, vagy csaknem függőleges pozícióban van). Ha tehát más forrásokban izotóniás koncentrikus és izotóniás excentrikus erőkifejtésről olvasunk, akkor azt az anizometriás koncentrikus és anizometriás excentrikus erőkifejtés szinonimájaként értelmezhetjük."
        ],
        "bullets": [
          "Az ellenállást legyőzve az izom eredési és tapadási pontjai közelednek egymáshoz; ezt az erőkifejtési módot anizometriás koncentrikus izommunkának nevezzük (koncentrikus=a középponthoz közeledő).",
          "Az ellenállásnak engedve az izom eredési és tapadási pontjai távolodnak egymástól; ezt az erőkifejtési módot anizometriás excentrikus izommunkának nevezzük (excentrikus=a középponttól távolodó)."
        ]
      },
      {
        "heading": "9.2.2 Statikus és dinamikus erőkifejtés",
        "paragraphs": [
          "Statikus erőkifejtésről beszélünk, amikor az izommunka (erőkifejtés) során nem történik elmozdulás az érintett ízületben. Az izmok számára ez a helyzet mégsem jelent ellazult, nyugalmi állapotot, mivel hosszváltozás nélkül is létrejöhet erőkifejtés, ha az izomtónus (vagyis az izomfeszülés) fokozódik. Ebből következik, hogy statikus erőkifejtést izometriás izommunkával hozhatunk létre.",
          "Dinamikus erőkifejtésről beszélünk, ha az izommunka (erőkifejtés) során elmozdulás történik az érintett ízületben. Az ízület csak akkor mozdul el/meg, ha az őt mozgató (áthidaló) izmok is megmozdulnak: összehúzódnak vagy megnyúlnak. Ebből következik, hogy dinamikus erőkifejtést anizometriás (más néven: izotóniás) izommunkával hozhatunk létre, és két fajtája létezik: dinamikus koncentrikus (elmozdulás, amely rövidüléssel jár) és dinamikus excentrikus (elmozdulás, amely megnyúlással jár)."
        ]
      },
      {
        "heading": "9.2.3 Az izommunkát befolyásoló belső és külső erők",
        "paragraphs": [
          "Belső erőnek nevezzük az agyból érkező összehúzódási ingerek, ingersorozatok következtében létrejövő kontrakciót, tehát az izom által kifejtett erőt.",
          "Külső erőnek számít az izmok által legyőzendő minden (külső) ellenállás, mint például a súlyzók, a nagy tömegű tárgyak, az ellenfelek súlya, a súrlódás vagy tapadás, a gravitáció, a légellenállás stb.",
          "Ha elkezdjük elemezni a belső és külső erők egymáshoz való viszonyát, ismét az izometriás (vagyis statikus) és anizometriás (vagyis dinamikus) erőkifejtésnél lyukadunk ki:"
        ],
        "bullets": [
          "Ha a külső erő (=külső ellenállás) kisebb, mint a belső erő (izomerő), akkor az izom győz, és létrejön a kontrakció. Az izom összehúzódik, és felemeli, elmozdítja a külső ellenállást. Ez a jelenség a már ismert anizometriás (vagy: dinamikus) koncentrikus izommunka."
        ]
      },
      {
        "heading": "9.2.3 Az izommunkát befolyásoló belső és külső erők (2. rész)",
        "paragraphs": [
          "Ez a folyamat a korábban leírt anizomertiás (vagy: dinamikus) excentrikus izommunka."
        ],
        "bullets": [
          "Ha a külső erő és a belső erő ugyanakkora, akkor az izom megfeszül, de nem képes legyőzni a külső ellenállást (tehát nem következik be összehúzódás), viszont az izom – amíg el nem fárad – képes ellenállni a külső erőnek, tehát akár növekvő feszülés árán is megtartja egy darabig a statikus helyzetet. Ezt neveztük izometriás (avagy statikus) izommunkának.",
          "Ha a külső erő nagyobb, mint a belső erő, akkor az ellenállás győz, vagyis az izom megnyúlik (ha nem ezt teszi, akkor megsérül vagy elszakad), így enged a külső erőnek."
        ]
      },
      {
        "heading": "9.2.4 Relatív és abszolút erő",
        "paragraphs": [
          "Relatív erőről beszélünk, ha az erőkifejtés nagyságát a sportoló testtömegéhez viszonyítjuk.",
          "Két sportoló erejének ilyen módon történő „megkülönböztetése” elsősorban a súlycsoportos sportágakban fontos. Két azonos súlycsoportba tartozó erőemelő közül egyértelműen annak van nagyobb esélye a győzelemre, aki a fekvenyomást nagyobb súllyal képes végrehajtani (pl. 150kg felemelt súly, 80kg testtömeg = 1,875kg relatív erő; 130kg felemelt súly, 80kg testtömeg = 1,625kg relatív erő).",
          "A testtömeg növekedésével a relatív erő rohamosan csökken, vagyis a kisebb testsúlyú sportoló nagyobb relatív (egységnyi testtömeghez viszonyított) erőkifejtésre képes, mint nagyobb tömegű társa."
        ]
      },
      {
        "heading": "9.2.4 Relatív és abszolút erő (2. rész)",
        "paragraphs": [
          "Abszolút erőről beszélünk, ha csak az erőkifejtés nagyságát vesszük figyelembe. Az erőkifejtés és az eredményesség értékelésének ilyen fajta szemléletmódja a súlycsoport nélküli sportágakban, pl. az atlétikai dobószámokban, a sumóban, bizonyos csapatsportokban (jégkorong, vízilabda) gyakori, ahol a kisebb testtömegű versenyzőnél a hiányzó erőt részben pótolhatja a mozgástechnika, a jó taktika, a lendület, a gyorsaság, a versenyrutin stb.",
          "A testtömeg növekedésével az abszolút erő is növekszik, vagyis a nagyobb összsúlyú sportoló nagyobb súlyteljesítmény (erőmaximum) kifejtésére képes."
        ]
      },
      {
        "heading": "9.2.5 A reaktív erő (pliometrikus erő)",
        "paragraphs": [
          "A külső és belső erők (mint hatás és ellenhatás) következtében létrejövő erőkifejtést nevezzük reaktív erőnek.",
          "Reaktív erőkifejtés során a megnyúlás közben megfeszülő izom utánaengedő/fékező munkát végez, melyből hirtelen átkapcsol legyőző munkamódra – tehát a dinamikus excentrikus izommunkát egy igen gyors dinamikus koncentrikus izomösszehúzódás követi. Ez az erőkifejtési mód az egyes izmok összegzett erejénél nagyobb, robbanékony teljesítményt tesz lehetővé.",
          "A reaktív erő fejlesztésének egyik legismertebb gyakorlata a guggolásból felugrás, vagy ennek összetettebb változata, a négyütemű fekvőtámasz. Ez az erőkifejési mód többek között a kosárés röplabdában, tornában, könnyűatlétikában fordul elő."
        ]
      },
      {
        "heading": "9.2.6 Lokális és általános erő",
        "paragraphs": [
          "A lokális és általános erő megkülönböztetésének az erő-állóképesség fejlesztése kapcsán van jelentősége (az erő-állóképességről a következő bekezdésben, az „Az erő kategorizálása más kondicionális képességekhez való viszonya alapján” alcím alatt olvashatunk részletesen).",
          "Amennyiben a mozgáshoz az összes vázizom 1/7-ed részénél kevesebb izom összehúzódására van szükség, az edzés lokális hatást vált ki, amely az egy-egy izomcsoportra (vagy egy antagonista és egy szinergista izompárra) összpontosuló helyi erő-állóképesség fejlesztésében játszik szerepet.",
          "A vázizomzat 1/7-ed részénél nagyobb izomtömeg munkája esetén általános erőről beszélünk, amely az általános erő-állóképességet fejleszti."
        ]
      },
      {
        "heading": "9.2.7 Az erő kategorizálása más kondicionális képességekhez való viszonya alapján",
        "paragraphs": [
          "A maximális erő az az izomerő, amelyet az izom (az aktuális edzettségi állapottól függően) a lehető legnagyobb számú izomrost egyidejű összehúzódása révén képes kifejteni. Maximális erőre nagy ellenállások gyors (1) vagy tartós (2) legyőzésekor van szükség, így fejlesztésére olyan gyakorlatok alkalmasak, ahol az izomfeszülés mértéke (1) és időtartama (2) is a lehető legnagyobb.",
          "A gyorserő az idegrendszernek és az izomrendszernek olyan (összehangolt) képessége, amellyel viszonylag nagy ellenállást nagy gyorsaságú összehúzódással győz le. Gyorsasági erőre olyan ciklikus és aciklikus sportágakban van szükség, ahol az eldobásnak, elrugaszkodásnak, rajtnak, fékezésnek nagy szerepe van a teljesítményben.",
          "Az erő-állóképesség a szervezet elfáradással szembeni ellen-állóképessége a hosszan tartó, viszonylag nagy erőkifejtések során. Olyan nagy ellenállású, és hosszabb időtartamú ciklikus és aciklikus sportágakban, mint például az országúti kerékpározás, evezés, ökölvívás, birkózás az erőfejlesztést az állóképesség fejlesztésével összhangban kell végezni, és figyelmet kell fordítani a mozgáskoordináció javítására, amely gazdaságosabb izomműködést, ezáltal jobb teljesítményt eredményez."
        ]
      },
      {
        "heading": "9.2.8 Erőfejlesztő módszerek és eszközök",
        "paragraphs": [
          "A testépítés sportág kialakulásával az erőfejlesztő módszerek skálája és kidolgozottsága a többszörösére bővült. A módszereket az alábbiak szerint csoportosíthatjuk:",
          "Az erőfejlesztő eszközök két fő csoportba sorolhatók:",
          "Az egyes módszereket és eszközöket a testépítő és fitneszoktatók speciális (sportági) edzéselméletet tartalmazó jegyzetében mutatjuk be részletesen; további szabadgyakorlatok találhatók emellett a gimnasztika jegyzetben és az aerobikoktatók számára készült sportági jegyzetben is."
        ],
        "bullets": [
          "dinamikus módszerek,",
          "statikus módszerek,",
          "ellentétes módszerek (maximális erőkifejtésről gyorsasági erőkifejtésre való hirtelen átkapcsolás),",
          "reaktív módszerek (sportág-specifikus előlendületek szimulációja).",
          "külső ellenállással szemben végzett gyakorlatok (társ súlya, szabad súlyok, lapsúlyos gépek, rugalmas ellenállást biztosító eszközök, környezeti tényezők: közegellenállás, gravitáció stb.),",
          "saját testsúly legyőzésével végzett gyakorlatok (szabadgyakorlatok)."
        ]
      },
      {
        "heading": "9.2.9 Az erőedzés során alkalmazott intenzitási szintek",
        "paragraphs": [
          "Fejlesztendő képesség Max. terhelés %-a Ismétlésszám maximális erő 1-3 szubmaximális erő explozív erő 3-8 gyorserő erő-állóképesség 15 felett állóképességi jelleg"
        ]
      },
      {
        "heading": "9.3 A gyorsaság",
        "paragraphs": [
          "A gyorsaság adott feltételek mellett történő nagy sebességű mozgásvégrehajtást jelent, amely elsősorban az idegrendszeri szabályozó folyamatok függvénye. A gyorsaság fogalma általánosságban nem értelmezhető, mindig valamilyen összefüggésben (pl. gyorsasági állóképesség, gyorserő stb.) tudjuk jól definiálni."
        ]
      },
      {
        "heading": "9.3.1 A gyorsaságot befolyásoló főbb tényezők",
        "paragraphs": [
          "A gyorsasági teljesítmény több tényező vagy körülmény függvénye. Az idegrendszeri szabályozó folyamatok működési „színvonala” egyrészt genetikusan meghatározott, másrészt bizonyos életkorokban jól fejleszthető (pl. a gyorsasági koordináció 6-9 éves kor között, majd a serdülőkor befejeztével; a reakcióképesség 7 éves kortól; a szituációkban történő reagálás 11 éves kortól stb.).",
          "Felnőtt sportolók esetében a gyorsaságot a dinamikus sztereotípiák biztosítják, amelyek alatt a cselekvések szinte automatizáltan lezajló folyamatát értjük. Ez a mozgástanulás finom koordinációs szintjén megy végbe (lásd később a „Mozgástanítás” című fejezetben), ahol a sportoló a számtalanszor ismételt, tudatába jól bevésődött mozdulatsort minimális tudati kontrollal, szinte gondolkodás nélkül, de nagy pontossággal hajtja végre. A dinamikus sztereotípiáknak különösen nagy jelentősége van a változó szituációs játék (mérkőzések) során, ahol a kezdőknek gondolkozniuk kell, hogy az ellenfél mozgására hogyan reagáljanak, a tapasztalt játékosoknak azonban gyorsan beugrik a lehetséges megoldás vagy válaszcselekvés.",
          "A gyorsasági teljesítményt – mivel idegrendszeri befolyás alatt áll – nagyban meghatározza a mozgást végző személy pihentségi állapota, legyen szó akár fizikai, akár mentális kipihentségről. Ebből következik, hogy a gyorsaságfejlesztő gyakorlatokat csak pihent állapotban, a maximális koncentrálóképesség megléte esetén érdemes végrehajtani. Az egyes mikrociklusokon belül tehát a pihenőnapot követő napra, vagy alacsony intenzitású, könnyű edzést követő napra kell időzíteni a fejlesztést."
        ]
      },
      {
        "heading": "9.3.1 A gyorsaságot befolyásoló főbb tényezők (2. rész)",
        "paragraphs": [
          "A gyorsaság csak ismételt rövid idejű munkavégzés mellett (kezdőknél 5-10mp, haladóknál 1020mp) tartható fent. A gyakorlás lehetőleg aktív pihenőkkel (a megfelelő bemelegítettség megőrzése érdekében), és rugalmas időtartamban történjen, mivel a gyorsaságfejlesztést csak addig érdemes végezni, amíg a végrehajtás tempója maximális és egyenletes, tehát nem lassul le a sportoló. Mindezek feltételezik a magas szintű edzettségi állapot meglétét.",
          "A megerőltető gyorsasági edzés a fentieken kívül nagyfokú motivációt, elszánt és céltudatos munkát igényel az edzést végző személy részéről."
        ]
      },
      {
        "heading": "9.3.2 A gyorsaság fajtái, megjelenési formái",
        "paragraphs": [
          "Gyorsulási képesség alatt azt értjük, „amikor nyugalomból vagy viszonylag lassú mozgásból olyan hosszan tartó, magas iramba váltunk át, amely maximális sebességet eredményez.” [Nádori] A (fel)gyorsulási képességnek például az atlétikai sprintszámokban, vagy a labdajátékok többségében (ahol a játékidő nagy részében folyamatos a gyorsítás és lassítás) van jelentősége.",
          "A lokomotorikus (helyzetváltoztató) gyorsaság a ciklikus mozgásokban a lehető legnagyobb sebességgel történő előrehaladást jelenti (ezt megelőzően szükség van a maximális sebesség elérésére, amelyet a gyorsulási képesség befolyásol). A képesség jelentősége az atlétikai futószámokban, úszásban, kajak-kenuban, országúti kerékpározásban nagy, ahol a teljesítmény szoros összefüggésben van a megtett úttal, az eltelt idővel, illetve a mozgásfrekvenciával.",
          "A maximális gyorsaság a lokomotorikus mozgások végrehajtása során elért legnagyobb sebességet jelenti. Szerepe az atlétikai sprint és ugrószámokban, valamint a nagypályás labdajátékokban jelentős."
        ]
      },
      {
        "heading": "9.3.2 A gyorsaság fajtái, megjelenési formái (2. rész)",
        "paragraphs": [
          "A mozdulatgyorsaság a test valamely részének – elsősorban a végtagoknak – meghatározott céllal történő nagy sebességű mozgatása. Míg a gyorsulás, a lokomotorikus és a maximális gyorsaság esetében az egész test nagy sebességű mozgatásáról beszéltünk, a mozdulatgyorsaság esetében bizonyos testpontok vagy sportszerek nagy sebességre való gyorsítása a cél, mint például az atlétikai dobószámokban (diszkosz, gerely stb.), a szertornában (pl. lólengés), az RSGben (pl. szalaggyakorlat), a küzdősportokban (ütések vagy rúgások).",
          "Az akció- vagy reakciógyorsaság (helyzetgyorsaság) a változó (váratlan) helyzetekben történő gyors döntési és válaszadási képességet jelenti."
        ]
      },
      {
        "heading": "9.3.3 A gyorsaság kategorizálása más sportképességekhez való viszonya alapján",
        "paragraphs": [
          "A gyorsaságnak más sportképességekkel való összefonódását tekintve megemlítendő a gyorsasági állóképesség (lásd a 9.1 alfejezetben), a gyorserő (lásd a 9.2 alfejezetben) és a gyorsasági koordináció (összefoglaló elnevezés; részletesen lásd az előző bekezdésekben, lokomotorikus gyorsaság, mozdulatgyorsaság és reakciógyorsaság címszó alatt), amelyek fogalmi meghatározását az előzőekben olvashattuk."
        ]
      },
      {
        "heading": "9.3.4 A gyorsaságfejlesztés során alkalmazott intenzitási szintek és módszerek",
        "paragraphs": [
          "A gyorsaság fejlesztésére vonatkozóan a 9.1 alfejezetben (ismétléses módszer; maximális intenzitás a HRmax 90-100%-án) és a 9.2 alfejezetben (explozív erő a max. terhelés 90%-án, gyorserő a max. terhelés 80%-án) találunk útmutatást."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-10",
    "subjectId": "edzeselmelet",
    "order": 10,
    "title": "Koordináció (ügyesség)",
    "subtitle": "7 rész · ~2 perc",
    "readMinutes": 2,
    "sections": [
      {
        "heading": "Koordináció (ügyesség)",
        "paragraphs": [
          "„Ügyességen olyan összetett koordinációs képességet értünk, amely lehetővé teszi a sportmozgások, feladatok gyors, célszerű megoldását. Az ügyességben különösen a mozgásszabályozó, alkalmazkodó- és átállító-, valamint a mozgástanulási képesség jut elsőrangú szerephez.” [Nádori] A koordinációs képességek működési szintje elsősorban az érzékszervek és a központi idegrendszer közti szabályozási folyamatok összehangoltságának függvénye."
        ]
      },
      {
        "heading": "10.1 Az ügyesség jellemzői",
        "paragraphs": [
          "Az ügyességet az jellemzi, hogy az adott feladatban milyen sikeres a megoldás, illetve milyen színvonalon meg végbe a bonyolult mozgáskoordináció.",
          "Az ügyességet befolyásolja a gazdaságos mozgásvégrehajtás, mely szerint a feladatot a kellő (éppen elegendő, de nem túlzott) erőfeszítéssel hajtsuk végre.",
          "Az ügyes sportolót gyors tanulás és hibajavítás jellemzi, mellyel a mozgás-kivitelezés színvonalát látványosan képes javítani."
        ]
      },
      {
        "heading": "10.1 Az ügyesség jellemzői (2. rész)",
        "paragraphs": [
          "További fontos jellemző a gyors helyzetfelismerés, ahol a sportoló a rendelkezésre álló mozgástudást (technikát) sikeresen tudja alkalmazni az adott szituációban."
        ]
      },
      {
        "heading": "10.2 A koordinációs képességek kategóriái",
        "paragraphs": [
          "Gyorsasági koordináció: a mozgások nagy sebességgel történő (pontos) végrehajtása.",
          "Állóképességi koordináció: hosszan tartó sporttevékenységek során az elfáradással szemben megtartott rendezett mozgás.",
          "Mozgásérzékelés: a pontos és hatékony mozgásvégrehajtás érdekében a megfelelő helyen a megfelelő nagyságú izomerő vagy lendület közlése (belső érzékelés)."
        ]
      },
      {
        "heading": "10.2 A koordinációs képességek kategóriái (2. rész)",
        "paragraphs": [
          "Térbeli tájékozódó képesség: a test térbeli elhelyezkedésének helyes megítélése (külső érzékelés).",
          "Egyensúlyozó képesség: a belső fül félkörös ívjárataiból (Corti-féle szerv) és az izomorsókból (feszülés-érzékelők) érkező jelzések megfelelő feldolgozása a központi idegrendszerben, amely a testhelyzet stabilizálását (statikus egyensúlyozó képesség) vagy folyamatos megtartását (dinamikus egyensúlyozó képesség) teszi lehetővé.",
          "Ritmusképesség: a mozgásokban rejlő ritmus érzékelése, megtartása, a mozgásfolyamat időbeli és dinamikai rendjének felfogása."
        ]
      },
      {
        "heading": "10.2 A koordinációs képességek kategóriái (3. rész)",
        "paragraphs": [
          "Reakcióképesség: meghatározott jelekre történő gyors és célszerű válaszadás."
        ]
      },
      {
        "heading": "10.3 A koordináció/ügyesség fejlesztésének eljárásai",
        "paragraphs": [
          "A sokféle lehetőség közül a leggyakrabban alkalmazottakat soroljuk fel:"
        ],
        "bullets": [
          "szokatlan kiinduló helyzetek alkalmazása;",
          "a gyakorlatok tükörkép-szerű végrehajtása (ellentétes oldalra, ill. az ügyetlenebb kézzel vagy lábbal);",
          "a megszokott iram megváltoztatása (a mozgásvégrehajtás felgyorsítása);",
          "megváltozott szerek vagy szituációk (más labda, több ellenfél, kisebb pálya stb.);",
          "improvizálásra, új mozgássor létrehozására való felszólítás;",
          "különböző stílusú ellenfelek váltogatása."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-11",
    "subjectId": "edzeselmelet",
    "order": 11,
    "title": "Ízületi mozgékonyság (hajlékonyság)",
    "subtitle": "3 rész · ~2 perc",
    "readMinutes": 2,
    "sections": [
      {
        "heading": "Ízületi mozgékonyság (hajlékonyság)",
        "paragraphs": [
          "„A hajlékony sportoló a mozgásait viszonylag nagy mozgáskiterjedéssel, amplitúdóval tudja végrehajtani. A hajlékonyságra tehát legjellemzőbb a laza ízület. Ezért a hajlékonyság az érintett sportmozgásokban leginkább szerepet játszó ízületek mozgáskiterjedésével mérhető.",
          "Mértékegysége a szögfok.” [Nádori]"
        ]
      },
      {
        "heading": "11.1 A hajlékonyságfokozó gyakorlatok csoportosítása",
        "paragraphs": [
          "Aktív hajlékonyságról beszélünk, ha saját erőnkkel hozunk létre az ízületben elmozdulást. Az aktív hajlékonyságot tovább bonthatjuk aktív dinamikus mozgásvégrehajtásra (társ segítsége nélkül emelt vagy lendített, majd leengedett láb, pl. „high kick” elem a versenyaerobikban) és aktív statikus mozgásvégrehajtásra (megemelt láb megtartása a lehető legmagasabb ponton, pl. állóspárga). Az aktív hajlékonyságot az izomerő is befolyásolja.",
          "Passzív hajlékonyságnak nevezzük, amikor az ízületi nyújtás társ közreműködésével vagy más külső erő segítségével jön létre. Tovább bontható passzív dinamikus mozgásvégrehajtásra (a társ állóspárgába emeli a sportoló lábát és folyamatosan rugóztatja vagy emeli kissé magasabbra) és passzív statikus mozgásvégrehajtásra (a társ a lehető legmagasabb pontig emeli a sportoló lábát, és ott tartja)."
        ]
      },
      {
        "heading": "11.2 A hajlékonyságot befolyásoló tényezők",
        "paragraphs": [
          "A hajlékonyság mértéke több belső és külső feltételtől függ, melyek a következők:"
        ],
        "bullets": [
          "az izmok elasztikussága (bizonyos mértékig fejleszthető), az ízületeket áthidaló szalagok rugalmassága (genetikailag meghatározott);",
          "az ízületet alkotó csontok alakja, elhelyezkedése, ízesülése (kötött, zárt – nyitott, laza ízület);",
          "ellazulási képesség (pszichés állapot függvénye, gyakorlással javítható);",
          "technikai felkészültség, begyakorlottság (a mozgások erőltetése, a görcsös végrehajtás fokozza az izomtónust, csökkenti a mozgás amplitúdóját);",
          "külső környezeti hőmérséklet (a melegben optimális az izmok megnyúló képessége, hidegben csökken);",
          "belső hőmérséklet (elsősorban a bemelegítettség határozza meg);",
          "napszak (a csaknem mozdulatlan fekvés miatt reggel, felkelés után merevebbek az ízületek);",
          "életkor (a gyermekek ízületei rugalmasabbak, az időskorral egyre merevebbé válnak);",
          "gyakorlás mennyisége (rendszeres nyújtással javítható az állapot);",
          "izomtömeg, fő sportág (a statikus, nagy erőkifejtés fokozza az izomtónust, csökkenti a hajlékonyságot)."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-12",
    "subjectId": "edzeselmelet",
    "order": 12,
    "title": "Mozgástanítás",
    "subtitle": "13 rész · ~8 perc",
    "readMinutes": 8,
    "sections": [
      {
        "heading": "Mozgástanítás",
        "paragraphs": [
          "A mozgástanítás/mozgástanulás célja a mozgáskészségek kialakítása, finomítása, megszilárdítása, alkalmazása és megtartása.",
          "A mozgástanulás nem különíthető el a „mindennapi” tanulástól, mivel a mozgáskészségek a sportolók egyéniségének függvényében alakulnak ki (pl. csapatjátékos vagy egyéni munkára alkalmas; versengő vagy kudarckerülő; domináns vagy háttérbe húzódó; alapos vagy felületes; szorgalmas vagy lusta; kitartó vagy türelmetlen; „bevállalós” vagy megfontolt stb.).",
          "A tanulási folyamat eredményeképpen a sportoló az adott feladatokat a mozgásfolyamat optimális szabályozásával (gazdaságos munkavégzés, technikailag magas szintű végrehajtás, a lehetséges megoldások közül a lehető legoptimálisabb kiválasztása, rövid reakcióidő stb.) képes megoldani."
        ]
      },
      {
        "heading": "12.1 A mozgástanítás és -tanulás alapvető feltételei",
        "paragraphs": [],
        "bullets": [
          "fizikális és mentális feltételek (megfelelő életkor, testi és szellemi érettség stb.);",
          "biológiai feltételek (az idegrendszer megfelelő szintű működése; a látó-, halló-, tapintó-, egyensúlyi és mozgásszervek összehangolt munkája);",
          "társadalmi feltételek (családi, iskolai, sportegyesületi stb. környezet hatása);",
          "motiváció, beállítódás (meghatározott célok, és azok elérésére való törekvés);",
          "nyelv/szaknyelv, szókincs (a mozgások tudatos, gondolati kialakítása, az edzői útmutatás megfelelő értelmezése stb.);",
          "a feladat megértése (a cselekvés céljának pontos ismerete: mit, mivel, hogyan kell végrehajtani)."
        ]
      },
      {
        "heading": "12.2 A motoros tanulás fejlődési fokozatai",
        "paragraphs": [],
        "bullets": [
          "1. Kognitív fázis A tanuló szempontjából a legfontosabb a végrehajtandó feladat helyes értelmezése. A végrehajtás folyamata állandóan változik, mert sokféle megoldást kipróbál a feladat megoldásához. A fejlődés ugrásszerű, látványos.",
          "2. Asszociatív fázis A tanuló megtalálja a feladatmegoldás leghatékonyabb módját. Teljesítménye egyre inkább tökéletesedik, a végrehajtási folyamat állandósul, mindig ugyanúgy megy végbe.",
          "3. Autonóm fázis A készség automatikussá válik, a feladat végrehajtásának figyelemigénye az ismétlések számával fordított arányban egyre csökken. Az így felszabaduló kapacitás pl. a technika tökéletesítésére vagy a feladatmegoldási idő csökkentésére fordítható. Az itt leírt fejlődési fokozatok figyelembevételével, azokkal teljes összhangban kell végezni a mozgások betanítását, betanulását."
        ]
      },
      {
        "heading": "12.3 Sportmozgások tanításának lépései",
        "paragraphs": [
          "A tanulóban kialakul a mozgás durva, pontatlan képe, amely azért tökéletlen, mert egyelőre csak látásélménnyel rendelkezik, és hiányoznak az adott mozgáshoz tartozó kinesztetikus érzetek. Ha már rendelkezik hasonló mozgástapasztalattal, annak kinesztetikus „élményét” próbálja összeilleszteni az új feladattal (amely néha segíti, néha pedig kifejezetten hátráltatja a tanulást).",
          "A feladat megértését és a mozgás elképzelését követően kerülhet sor az első próbálkozásra.",
          "Ilyenkor a mozgás darabos, részekre bomlik. Minél bonyolultabb a feladat, annál több próbálkozás szükséges az első teljes mozdulatsor végrehajtásához."
        ]
      },
      {
        "heading": "12.3 Sportmozgások tanításának lépései (2. rész)",
        "paragraphs": [
          "A tanulás első szakaszában könnyített feltételek mellett végeztessük a feladatot. Ilyen lehet a közvetlen segítségnyújtás (pl. kézen átfordulás közben az átlendülés segítése), a könnyített szerek használata (pl. alacsony gerenda), az ütem megadása számolással vagy tapssal, azonos szituációkban történő végrehajtás (pl. mindig ugyanonnan jön a labda, az ellenfél) stb. Emellett nagyon fontos, hogy a tanuló kellőképpen pihenten, motiváltan érkezzen az edzésre, és az új mozgások tanítására az edzés fő részének első felében kerüljön sor.",
          "Ügyeljünk a balesetbiztonságra, a sérülési lehetőségek minimalizálására (ízületi bandázsok, egyéb védőfelszerelések, matracok elhelyezése, megfelelő sportfelszerelés használata stb.).",
          "Teremtsük meg a lehető legoptimálisabb környezeti feltételeket (zavaró zaj- és fény- és hőhatás minimalizálása, „közönség” eltávolítása, megjegyzések kerülése, támogató légkör stb.)."
        ]
      },
      {
        "heading": "12.3 Sportmozgások tanításának lépései (3. rész)",
        "paragraphs": [
          "Figyeljük, vegyük észre és korrigáljuk a leggyakrabban előforduló végrehajtási hibákat:",
          "A visszaesés oka lehet az egyénhez mérten túlzott versenyterhelés is. A finom koordináció kialakítása közben nem szabad a még meg nem szilárdult mozgásokat éles helyzetekben alkalmazni, mert az kényszermegoldásokhoz, hibás beidegződések kialakulásához vezethet. Egy másik, durva szakmai hiba a finom koordináció fejlesztése közben azzal ellentétes hatású edzésmunka (pl. koncentrált erőfejlesztés vagy állóképességi alapozás) végeztetése.",
          "Például az alapozó időszak intenzív képességfejlesztését követően a megnövekedett erőszintet (izomtömeget) újra „finomhangolni” kell a formába hozó időszakban, vagyis a nagyobb erőhöz, mozgásgyorsasághoz kell igazítani a mozgás végrehajtását."
        ],
        "bullets": [
          "felesleges, hibás vagy ellentétes irányú erőközlés vagy lendület;",
          "a mozgásrészek hibás indítása, összekapcsolása;",
          "a folyamatosság hiánya, megtorpanások a mozgás során;",
          "eltérések a mozgásterjedelemben (túlzott vagy mérsékelt lendület, hibás mozgásív);",
          "elérések az ismételt végrehajtások során (állandóság hiánya);",
          "ritmushibák (a szükségesnél gyorsabb vagy lassabb tempó);",
          "nem odaillő mozgásminták (korábban tanult hasonló mozdulat „beemelése”);",
          "rossz beidegződések megjelenése (tanult vagy önkéntelen mozdulat, pl. félelem vagy fájdalom miatt)."
        ]
      },
      {
        "heading": "12.3 Sportmozgások tanításának lépései (4. rész)",
        "paragraphs": [
          "Még profi sportoló esetében is kialakulhat váratlan blokk (nagy tét; sérüléstől való félelem; mérkőzés híres ellenféllel; prémium miatti szorongás; konfliktus az edzővel; magánéleti problémák stb.), amelyek leküzdésében sportpszichológus nyújthat segítséget.",
          "A kreatív koordinációs szint elérésével kialakul a magas szintű sportági technika, amely az élvonalbeli sikeres pályafutás alapfeltétele."
        ],
        "bullets": [
          "1. Durva koordinációs szint A tanulás akkor lesz hatékony, ha a tanuló megérti és elfogadja a tanulás célját, a megfelelő összefüggésben látja az adott feladatot, és felismeri, hogy mi az új mozgás szerepe saját sportteljesítményének fejlesztésében. A feladat megértéséhez világos ismeretközlésre van szükség, melynek során az oktató • megnevezi az új mozgást (annak mozgáskapcsolatait, előfordulási helyzeteit); • elmagyarázza a feladat lényeges elemeit (a részletek felsorolása nélkül); • bemutatja a feladatot a lehető legtöbb vagy legmegfelelőbb oktatástechnikai lehetőség felhasználásával (rajz, videofilm, élő gyakorlatbemutatás stb.).",
          "2. Finom koordinációs szint Amikor az ismétlések között nem látható lényeges különbség, a végrehajtás egyre folyamatosabbá válik, és kialakul a mozgás zártsága (a mozgás kezdete, a folyamata és a befejezés egyértelműen felismerhető), sor kerülhet a részletek csiszolására. A tanuló figyelmét irányítsuk a mozgás azon részeire, amelyek nagyobb összpontosítást, jobb kidolgozottságot igényelnek. Használjunk minél több csatornát (verbális, vizuális, kinesztetikus stb.) az információ átadására. Ismertessük a mozgás mélyebb hátterét (anatómiai, eszköztechnikai, biomechanikai stb.), és fogalmaztassuk meg a tanulóval saját kinesztetikus érzeteit is (pl. mely ponton érzi, hogy nem ura a mozgásnak, mely ízületben érzi a blokkot/feszülést/fájdalmat stb.). Ebben a szakaszban a sportolónak egyre inkább gondolkodva kell tanulnia és gyakorolnia. Teljesítményében stagnálás vagy visszaesés is mutatkozhat, főleg a monotonitást, részletekbe menő (aprólékos) munkát rosszul tűrő személyiségek esetében. Ennek elkerülésére vessünk be minél több eszközt és módszert, amelyek motiváló hatásúak vagy változatosságot visznek az edzésbe. Ilyenek lehetnek például: • videofelvétel készítése a sportolóról mozgáselemzés céljából; • változó helyeken, változó ellenfelekkel vagy társakkal történő gyakorlás, könnyített vagy nehezebb szerek, eszközök alkalmazása; • a hibák, félelmek, negatív sztereotípiák felfedése, kibeszélése, megoldása vagy kiküszöbölése.",
          "3. Kreatív koordinációs szint A tanulás harmadik szakaszának azt nevezzük, amikor a finom koordináció alkalmazása szokatlan, nehéz, változó feltételek mellett is sikeresen megy végbe. A mozgásszerkezet végrehajtása tökéletes, a mozgásrészek összekapcsolása harmonikus és folyamatos, a végrehajtás versenykörülmények között is stabil. Csak igen nagy téthelyzetben fordul elő egy-egy hiba. A gyakoroltatást ilyenkor nehezített és versenyszituációkban kell folytatni, elősegítve az állandó stabil teljesítmény létrejöttét. Fontos a megfelelő kvalitású ellenfelek vagy partnerek kiválasztása, akik saját, magas szintű technikai felkészültségükből kifolyólag soha nem próbált, új helyzeteket idézhetnek elő, próbára téve ezzel a sportoló reakciógyorsaságát, problémamegoldó képességét. Minél több új ingerrel, váratlan helyzettel, szokatlan versenyzési stílussal rendelkező partnerrel találkozik, annál több megoldási mintát raktározhat el a memóriájában. Visszaesés ezen a szinten is előfordulhat."
        ]
      },
      {
        "heading": "12.4 A hibajavítás módszerei",
        "paragraphs": [
          "A mozgáshibák javítására többféle lehetőség van az edző tapasztalata, gyakorlata és a versenyző személyisége függvényében. A hiba javítását azonban az okok feltárásával kell kezdeni:"
        ],
        "bullets": [
          "világosan megértette-e a sportoló az elvégzendő feladatot?",
          "jól „rakta össze” gondolatban a mozgást, helyes-e a mozgás elképzelése?",
          "a sportoló erőnléte lehetővé teszi-e a kívánt mozgás megfelelő végrehajtását?"
        ]
      },
      {
        "heading": "12.4 A hibajavítás módszerei (2. rész)",
        "paragraphs": [],
        "bullets": [
          "fél-e valami miatt?",
          "zavarja-e a mozgásvégrehajtást valamilyen hibás beidegződés?",
          "nem szokatlan-e a használt sportszer, vagy a környezet?"
        ]
      },
      {
        "heading": "12.4 A hibajavítás módszerei (3. rész)",
        "paragraphs": [
          "Ezt követően több megoldás közül választhatunk a hiba kijavításához:"
        ],
        "bullets": [
          "van-e valamilyen más zavaró hatás (fájdalom, sérülés, gátlás stb.).",
          "a helyes mozgás ismételt elmagyarázása, bemutatása;",
          "a mozgás egyszerűsítése, könnyítése;",
          "a figyelem elterelése a hibát kiváltó okokról, gondolatokról;",
          "kényszerítő helyzet alkalmazása;",
          "fárasztással a felesleges izomfeszülések mérséklése, kiküszöbölése;",
          "az utánzás előtérbe helyezése;",
          "helyes és helytelen végrehajtási mód szembe állítása;",
          "a végrehajtás eltúlzása;",
          "mozgásrészek külön gyakorlása, majd összeillesztése (rész-egész módszer);",
          "tükör használata az azonnali visszacsatoláshoz;",
          "a hibás mozgásról készült videofelvétel elemzése;",
          "önbizalom megerősítése;",
          "motiváltság növelése stb."
        ]
      },
      {
        "heading": "12.5 Transzfer és interferencia",
        "paragraphs": [
          "A mozgástanulás durva és finom koordinációs szakaszainak, illetve a hibák lehetséges okainak tárgyalása során szó esett két lehetséges hatásról, amelyek a mozgástanulást pozitív vagy negatív irányban befolyásolhatják.",
          "Új készségek kifejlődése, új mozgások tanulása során gátló hatásúak lehetnek az éppen tanult mozgáshoz részben hasonló, vagy azzal ellentétes készségek, mozgásminták. Ez a jelenség az interferencia. A gátló hatás már a tanulás során is jelentkezhet, de felléphet később, az alkalmazás fázisában is.",
          "Amennyiben az újonnan elsajátítandó és egy korábban tanult készség egymáshoz közel áll, mozgásanyaguk egymáshoz hasonló, transzfer keletkezik, amely elősegíti az új mozgásanyag gyorsabb elsajátítását. Sikeres transzfer általában akkor jön létre, amikor a sportoló az érintett mozgásokkal már eljutott a finom koordináció szakaszába."
        ]
      },
      {
        "heading": "12.6 Mozgástechnika",
        "paragraphs": [
          "Mozgástechnikán a sportági és képességfejlesztő mozgások olyan formáit értjük, amelyek lehetővé teszik a speciális (az adott sportágra jellemző) célok eredményes megvalósítását.",
          "A kitűnő technikai kivitelezés alapfeltétele:",
          "A jó mozgástechnika az adott sportmozgás készségszintű végrehajtása esetén nyilvánulhat meg."
        ],
        "bullets": [
          "a sportágra jellemző kondicionális képességek megfelelő szintje,",
          "a mozgás végrehajtásához szükséges koordinációs képességek megléte,",
          "bizonyos sportok esetén a jó hajlékonyság,",
          "kellő versenytapasztalat,",
          "optimális fizikai és pszichés állapot (pihentség, koncentráltság, motiváció stb.), vagyis a pillanatnyi sportforma."
        ]
      },
      {
        "heading": "12.6 Mozgástechnika (2. rész)",
        "paragraphs": [
          "A készségszintű megvalósítás azt jelenti, hogy a sportoló a cselekvéseket automatizáltan, gyorsan, gazdaságosan, gördülékenyen, magas színvonalú eredményességgel hajtja végre.",
          "A technikai készségeknek több fajtája létezik. A legmagasabb mozgástechnikai szinttel rendelkező sportolók ezek mindegyikében járatosak:",
          "A ciklikus, aciklikus és összetett mozgások részletes meghatározását a 7. fejezet utolsó bekezdésében olvashattad „7.3 A mozgások csoportosítása a mozgásszerkezet alapján” címszó alatt."
        ],
        "bullets": [
          "zárt készségek (előre ismert mozgásminta, határozott eleje és vége van),",
          "nyílt készségek (előre nem ismert mozgás, váratlan eseményre történő reagálás),",
          "ciklikus mozgások,",
          "egyszeri aciklikus mozgások,",
          "összetett aciklikus mozgások,",
          "nem állandó jellegű mozgások."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-13",
    "subjectId": "edzeselmelet",
    "order": 13,
    "title": "Stratégia és taktika",
    "subtitle": "5 rész · ~2 perc",
    "readMinutes": 2,
    "sections": [
      {
        "heading": "Stratégia és taktika",
        "paragraphs": [
          "A stratégia a célok kitűzését és ezek elérésének átfogó tervezését jelenti, a taktika pedig a célok megvalósításának a megszervezését jelenti.",
          "A taktika a sportoló azon cselekvéseinek a rendszere, amellyel a rendelkezésre álló mozgástechnikai tudást és kondicionális képességeket valamely cél elérése érdekében fel tudja használni.",
          "A taktikai feladat olyan problémahelyzet, amelynek megoldása a sportolóktól döntést igényel."
        ]
      },
      {
        "heading": "Stratégia és taktika (2. rész)",
        "paragraphs": [
          "A sportolónak arra kell törekednie, hogy olyan versenyhelyzeteket alakítson ki, amelyben saját sikere a valószínűbb.",
          "A taktikai cselekvés olyan mozgásos tevékenység, amelynek folyamán a sportoló választási lehetőségekkel áll szemben és a sikeres megoldást a helyes döntés teszi lehetővé."
        ]
      },
      {
        "heading": "13.1 A taktika oktatása",
        "paragraphs": [
          "A taktikai képzés alapvető céljaként a sportolók döntési képességének fejlesztését jelölhetjük meg. Az oktatás során versenyhelyzetekhez kapcsolunk különböző megoldási formákat, az úgynevezett dinamikus játék-sztereotipeket. A gyakorlás célja, hogy a sportoló játék közben ismerje fel és találja meg a probléma megoldásának legjobban megfelelő taktikai eszközt, megoldást.",
          "A taktikai képességek elsajátításának három szintjét különböztetjük meg:",
          "A taktikai oktatáshoz nem csupán gyakorlati, hanem elméleti képzést is kell kapcsolnunk."
        ],
        "bullets": [
          "a megtanult megoldások helyzetnek megfelelő adekvát alkalmazása (alapszintű játékintelligencia);",
          "a megtanult megoldások új kombinációkba való kapcsolása (magas szintű játékintelligencia);",
          "az új kombinációk alkalmazás közben eredeti, egyéni megoldások létrehozása (igen magas szintű kreativitás és intelligencia)."
        ]
      },
      {
        "heading": "13.1 A taktika oktatása (2. rész)",
        "paragraphs": [
          "Mindkét képzéstípus lényege a „Mit? Mikor? Miért? Hogyan?” kérdésekre adható megoldási lehetőségek bemutatása a logikus, rendszerezett, stratégiai gondolkozás megalapozásával és fejlesztésével.",
          "A taktikai képzés során többek között az alábbi módszerek alkalmazhatók külön-külön és egymással kombinálva:",
          "Módszertanilag fontos a taktikai cselekvések több szériában, kisebb ismétlésszámmal végzett, rövidebb időtartamú gyakoroltatása, a sportolók figyelmének maximális fenntartása, az optimális gyorsaság és pontosság megkövetelése. A tapasztalatok azt mutatják, hogy a konkrét játékhelyzetekre vonatkozóan célravezetőbb néhány, és nem a legnagyobb számú megoldási variáció betanítása. Az emberi agy működéséből kifolyólag ugyanis a reakcióidő jelentősen meghosszabbodik, minél több megoldási változat közül kell választani. A sportoló taktikai képességeinek fejlődése előbb-utóbb úgyis lehetővé teszi a megtanult néhány megoldási variáció újabb változatainak létrehozását."
        ],
        "bullets": [
          "egész – rész – egész módszer;",
          "megoldási sablonok kidolgozása adott szituációra és ellenfélre;",
          "akcióvezetés mindkét oldalra/irányba;",
          "hely, helyzet, idő, sebesség, intenzitás, ritmus sokoldalú variálása;",
          "példaképek, ellenfelek játékának elemzése videofelvételről;",
          "más területekről vett példák és módszerek elemzése (hadviselés, menedzsment) stb."
        ]
      },
      {
        "heading": "13.2 Sportágcsoportok",
        "paragraphs": [
          "Az oktatás anyagának összeállításakor figyelembe kell venni a sportági jellegzetességeket.",
          "Alkalmazott taktika szempontjából a különböző sportágak a következőképpen csoportosíthatók:"
        ],
        "bullets": [
          "közvetlen kapcsolat nélküli sportok (atlétikai ügyességi számok, íjászat, műkorcsolya, torna stb.);",
          "ciklikus sportok (atlétika futószámok, evezés, úszás, országúti kerékpározás stb.);",
          "páros küzdősportok (birkózás, ökölvívás, judo stb.);",
          "sportjátékok (kosárlabda, kézilabda, labdarúgás, vízilabda, röplabda stb.)."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-14",
    "subjectId": "edzeselmelet",
    "order": 14,
    "title": "A versenyzés",
    "subtitle": "8 rész · ~4 perc",
    "readMinutes": 4,
    "sections": [
      {
        "heading": "A versenyzés",
        "paragraphs": [
          "A versenyzés a sportolók, csapatok azonos feltételekkel történő, meghatározott sportági szabályok szerinti vetélkedése, amelyre az edzéseken, versenyeken abból a célból készülnek fel, hogy a többi résztvevőt legyőzzék."
        ]
      },
      {
        "heading": "14.1 A versenyek fajtái",
        "paragraphs": [
          "A versenyszerű edzések (edzőmérkőzések) olyan vetélkedések, amely alkalmával az edzéseken a versenynek, mérkőzésnek megfelelő körülmények között kerül sor a felkészülés eredményeinek ellenőrzésére, a képességek, a taktikai és technikai ismeretek komplex alkalmazására vagy elmaradt versenymérkőzés pótlására.",
          "A felkészülési versenyek azok a rendezvények, amelyeken egy előre meghatározott technikai, taktikai feladat teljesítése vagy a sportforma alakulásának ellenőrzése a cél.",
          "A fő versenyek azok a küzdelmek, amelyek alkalmával az alapvető cél a pontszerzés, a nevezési szint elérése, a válogatottba való bekerülés stb."
        ]
      },
      {
        "heading": "14.1 A versenyek fajtái (2. rész)",
        "paragraphs": [
          "Célversenynek nevezzük a felkészülési év azon egy-három legjelentősebb versenyét, amelyeken a csúcsformában levő sportoló az adott év legjobb teljesítményével a lehető legjobb helyezés elérésére törekszik.",
          "Az egyéb versenyek közé tartoznak a formaellenőrző, felmérő (tesztelési célból végzett), osztályozó, pénzdíjas, emlékversenyek, barátságos mérkőzések stb."
        ]
      },
      {
        "heading": "14.2 A versenyzés edzésmódszertani funkciói",
        "paragraphs": [
          "A felkészülést tulajdonképpen a versenyek vezérlik. A felkészülés rendszerének kialakítása, az edzésperiodizáció az adott sportoló számára elérhető versenynaptári események időpontjának maximális figyelembe vételével, azok által meghatározva történik. Ha a versenynaptár folyamatos versenyzési alkalmakat biztosít, akkor rendszeres és folyamatos lesz a felkészülés is.",
          "A bajnoki és versenyrendszer a szűrés és kiválasztás, továbbá a válogatás eszköze is lehet.",
          "A versenyeken a sportoló lényegesen jobban kiaknázza, felhasználja rendelkezésre álló energiáit, mint a legerősebb edzéseken. Versenykörülmények között ugyanis a pszichikai tényezők felszabadítják a nehezen mozgósítható tartalékokat, és ez hozzájárul az nagy terhelés és rendkívül magas elvárások melletti jó teljesítőképesség kialakulásához."
        ]
      },
      {
        "heading": "14.2 A versenyzés edzésmódszertani funkciói (2. rész)",
        "paragraphs": [
          "A legtöbb sportolónak csak a versenyeken van lehetősége olyan tapasztalatokat szerezni, ahol hozzá hasonló képességű, egyenlő erejű ellenfelekkel veheti fel a küzdelmet (egy klubon belül ritkán találhatunk több hasonló életkorú, súlycsoportú, kvalitású, versenytapasztalatú sportolót).",
          "A rendszeres versenyzés tehát – a megfelelő felkészülési programmal együtt – folyamatos fejlődést és motivációt tesz lehetővé."
        ]
      },
      {
        "heading": "14.3 A rajtállapot",
        "paragraphs": [
          "Az egyes versenyzők – személyiségük, felkészültségük és versenytapasztalataik függvényében – különbözőképpen reagálnak a rajt előtt fellépő külső (ellenfél, néző, versenybírók, média, helyszín, környezet és időjárás stb.) és belső (félelem, szorongás, bizonytalanság stb.) ingerekre.",
          "Az izgalmi állapot bizonyos mértékig előnyös, hiszen a szimpatikus idegrendszer fokozott működése elősegíti a megfelelő teljesítmény elérését a következő főbb pontokon:",
          "A rajthelyzetnek azonban több fajtája létezik: a rajtkészség, a rajtláz és a rajtapátia, melyek közül csak az első idéz elő pozitív hatásokat, a két utóbbi azonban különböző mértékben rontja a teljesítményt. Lásd az összefoglaló táblázatot a következő oldalon."
        ],
        "bullets": [
          "keringési rendszer: nő a szívfrekvencia, fokozódik a vérkeringés, nő a vérnyomás;",
          "légzőrendszer: emelkedik a légzésszám, és ezáltal az oxigénfelvétel;",
          "emésztőrendszer: csökken a működése, az így felszabaduló vérmennyiség az izmokhoz áramlik;",
          "hormonrendszer: fokozódik a mellékvese adrenalin-kiválasztása, melynek hatására a máj tartalék glikogénje a véráramba kerül és vércukorrá alakul a gyors energiaellátás biztosítása érdekében."
        ]
      },
      {
        "heading": "14.3 A rajtállapot (2. rész)",
        "paragraphs": [
          "RAJTKÉSZSÉG RAJTLÁZ RAJTAPÁTIA fizikai a szervrendszerek túlzott szimpatikus"
        ],
        "bullets": [
          "lusta, fáradt; tünetek helyzetnek megfelelő idegrendszeri hatás:",
          "hányás, hasmenés, működése szédülés, látási-hallási",
          "magas pulzusszám, zavarok;",
          "izzadás stb.,",
          "szélsőséges",
          "végtagremegés, megnyilvánulások,",
          "gyengeségérzés az alsó mint pl. sírás vagy végtagokban nevetés;"
        ]
      },
      {
        "heading": "14.3 A rajtállapot (3. rész)",
        "paragraphs": [],
        "bullets": [
          "túlmozgás, támadó viselkedés pszichés enyhe izgalom, idegesség, önkontroll félelem, rossz hangulat, tünetek nyugtalan-vidám hiánya, feledékenység, fáradt, passzív, várakozás, optimális szétszórtság, bizonytalan pesszimista, képtelen koncentráció, önuralom, fellépés, nyugtalanság, bemelegedni, indokokat jó formában érzi magát pótcselekvések keres a versenyzés alóli kibúvásra versenyzői jól szervezett küzdelem, zavart cselekvés, nem látja nem képes energikusan magatartás taktikai terv szerinti meg a helyzeteket, elveszti küzdeni, belassul, nem cselekvés, ura a a taktikai fonalat, primitív hajtja ki magát, helyzetnek, megoldásokat alkalmaz, a rendelkezésre álló erők alacsony készségszinten ésszerű felhasználása, az túlpörgi magát, idő előtt előnyös pozíciót kifullad, koordinálatlan a észreveszi és jól mozgása, görcsös, merev, kihasználja, a várt teljesítményt elégedetlen önmagával, logika nélkül cselekszik, teljesít nem hallja meg az edzői utasításokat nyújtja vagy felülteljesíti A rajtláz a megfelelő edzői hozzáállással (határozott és pozitív kommunikáció, támogató magatartás, a versenyző képességeibe vetett bizalom érzékeltetése stb.), figyelem-elterelő „rituálékkal” (alaposabb bemelegítés, masszíroztatás, fejben történő gyakorlás, pozitív megerősítést szolgáló pszichoterápiás gyakorlatok végzése stb.) és a versenyrutin megszerzésével általában jól kezelhető. A rajtapátia oldásához külső segítségre (pl. sportpszichológus) van szükség, és még ekkor sem biztosítható az optimális rajtállapot elérése, mivel a probléma a sportoló személyiségében gyökerezik."
        ]
      }
    ]
  },
  {
    "id": "edz-ch-15",
    "subjectId": "edzeselmelet",
    "order": 15,
    "title": "Dopping",
    "subtitle": "7 rész · ~6 perc",
    "readMinutes": 6,
    "sections": [
      {
        "heading": "Dopping",
        "paragraphs": [
          "Doppingnak minősül minden olyan, a sportoló által igénybe vett kémiai és/vagy biológiai szer vagy beavatkozás, amelynek hatására az emberi teljesítmény a szervezet genetikailag meghatározott természetes lehetőségeit meghaladó módon fejlődik vagy alakul. [Dubecz] Doppingnak számít minden, ami a WADA doppinglistáján szerepel. A doppinglista az interneten mindenki számára elérhető."
        ]
      },
      {
        "heading": "15.1 A doppingszerek csoportosítása",
        "paragraphs": [
          "Az eddig megismert teljesítményfokozó szerek és módszerek két fő csoportba, a klasszikus és az újabb típusú dopping kategóriájába sorolhatók. A két csoport közti lényeges különbség, hogy a klasszikus szereket közvetlenül a verseny előtt alkalmazzák, míg az újabb típusokat a felkészülés során vetik be a lehető legmagasabb sportági teljesítményszint kialakítása érdekében.",
          "Klasszikus szernek számítanak a központi idegrendszer stimulánsai, a szimpatomimetikumok, az idegrendszeri stimulánsok és a fájdalomcsillapítók/narkotikumok.",
          "Az újabb típusú szerek vagy módszerek közé tartoznak hormonkészítmények, a bétablokkolók, a vérdopping, a genotropin-peptid hormonok, a diuretikumok, a géndopping."
        ]
      },
      {
        "heading": "15.2 Anyagok és hatásmechanizmusaik",
        "paragraphs": [
          "Korábban ez edzettségi csúcsidőszakban levett saját vér visszaadásával történt a doppingolás; költséges módszer volt, használata közben számos komplikáció fordult elő. Ez a módszer ma már könnyen kimutatható, ezért sem alkalmazzák. A vérdopping napjainkban a mellékvese-hormon, az erythropoetin (EPO) használatával történik, amely a vérképző szervek működésének serkentésével váltja ki ugyanazt a hatást. Előszeretettel alkalmazzák az aerob állóképességet igénylő sportágakban (sífutás, kerékpározás, hosszútávfutás, úszás, evezés stb.).",
          "A gyógyszeresen adagolt EPO kockázata (a szervezet által termelt mennyiséggel szemben), hogy kívülről beavatkozik a természetes vérképző folyamatokba, és gyors változást idéz elő a vér összetételében. A vér besűrűsödése és a haematokrit-érték drasztikus megemelkedése a szervezetben mikrotrombózisok kialakulásával járhat, amely életveszélyes állapot, egyes esetekben gyors halált idézhet elő."
        ],
        "bullets": [
          "1. Központi idegrendszeri stimulánsok (amfetamin-származékok, koka, alkohol) Pozitív hatásuk a fáradtságérzet kitolódása, éberség és munkakedv növelése, vidám hangulat kialakulása. Növelik az aerob állóképességet és gyorsítják a terhelés utáni regenerációt. Hatásuk rövid ideig tart. Rontják a megfigyelő- és ítélőképességet, túlzott ingerlékenységet idéznek elő. Utóhatásuk alvászavar, álmatlanság, szédülés, vérnyomás- és pulzusszámemelkedés, anyagcsere fokozódása, tartós teljesítménycsökkenés, megnövekedett izomtónus, vizelési nehézségek, rövidebb véralvadási idő, esetleg dühkitörés. Egymást követő versenynapokon nem alkalmazható. Gyakori alkalmazkodásuk végkimerüléshez, halálhoz vezethet.",
          "2. Szimpatomimetikumok (efedrin-fenil származékok, koffein, pervitin, coramin) Érfal- és hörgőtérfogat-tágító hatásuknak köszönhetően jelentősen növelik a keringési- és légzőrendszer teljesítményét, ezáltal javítják az aerob kapacitást. Szedésük élénkítő és szellemi izgató hatással jár. Mellékhatásuk heves szívdobogás, aritmia, megemelkedett vérnyomás, fejfájás, szédülés, nyugtalanság, álmatlanság, izomremegés, bőrirritációk. Hatóanyagaik alapján e csoportba tartoznak az asztmagyógyszerek és bizonyos fogyasztószerek is.",
          "3. Idegrendszeri stimulánsok (sztrichnin-származékok, jumex, nialamox) Gyorsabb izom-összehúzódást tesz lehetővé, ezáltal növeli az izomrendszer teljesítményét, ugyanis javítja a központi idegrendszer és az izmok közötti ingerületátvitelt, és serkenti a mozgásszabályozásért felelős extrapiramidális rendszer működését is. Elsősorban robbanékony erőt igénylő sportágakban használták/ják, ahol gyors és nagy erejű izomkontrakciókra van szükség. A „javasolt” mennyiség túllépése mérgezést okoz. Mellékhatásként vérnyomás-problémák és izomremegés jelentkezhetnek.",
          "4. Fájdalomcsillapítók, narkotikumok, analgetikumok (ópium-, morfin-, kodein-származékok, hidroklorid és vegyületei, kortikoszteroid-keverékek) A felsorolt szerek megfelelő kombinációja hörgőtágító, tejsavszint- és fájdalomérzetcsökkentő hatást vált ki, így lehetővé teszi az erősen oxigénhiányos állapotban történő megfeszített munkavégzést és a savasodással járó izomfájdalom elviselését. Használatuk jellemzően a küzdősportolók és a középtávú versenyzők (kajak-kenu, evezés, futás, úszás) esetén fordul elő. A fájdalomcsillapítókat emellett a túlterhelésből, izomsérülésből adódó fájdalom- és gyulladáscsökkentésre is használják. A szer használatának megszüntetése (a sportoláshoz) elégtelen légzőszervi teljesítményt és komoly pszichés elvonási tüneteket okoz.",
          "5. Tesztoszteron-származékok, anabolikus szteroidok A férfi nemi hormonok fokozzák a fehérjék beépülését az izomba, csökkentik az aminosavfelhasználást, serkentik a csontképződést, összességében tehát növelik az izomerőt és a csontozat teherbíró képességét. Teljesítményfokozó hatásuk markánsan jelentkezik a női sportolóknál, de a férfiak körében is közkedvelt a nagy izomtömeget igénylő sportágakban. Mellékhatásuk felsorolása több oldalt tenne ki, ezért csak a legkárosabbakat említjük: személyiségzavarok, dühkitörések, agresszió, szívbetegségek és szívroham nagy kockázata, erős (állandó) fejfájás, megemelkedett vérnyomás, magas koleszterinszint, májműködési zavarok, májkárosodás és májdaganatok kialakulásának nagy kockázata, gyomorfájdalmak, gyomorvérzés, vesekárosodás, ivarszervek működésének zavarai (impotencia, terméketlenség), prosztata-megnagyobbodás, gyakori izom-, és szalagsérülések elhúzódó gyógyulási idővel stb. Rendszeres használatuk jellemző külső megjelenést alakít ki: kopaszodás, a nőknél erősödő arcszőrzet és markáns arccsontozat, a szemfehérje sárga elszíneződése, a férfiaknál az emlőnövekedés, nőknél a mellek ellaposodása, az ödéma miatt puffadt arc és „tuskólábak”, duzzadt nyelv, rekedtes hang, sárgás bőrelszíneződés, vörös bőrfoltok, bőrkiütések és pattanások, pergamenszerű, repedezett bőrfelület, a szúrások helyén izomcsomók, vadhús-kinövések (a szereknek létezik injekcióval adagolható és szájon át szedhető változata).",
          "6. Béta-blokkolók A keringési rendszer béta-receptorain keresztül hatva paraszimpatikus irányba tolják el a szervezet működését, azaz csökkentik a nyugalmi és terheléses szívfrekvenciát, a szívizom-kontrakciók erejét, a perctérfogatot, keringés az oxigénfelvételét, az izomrostok összehúzódási sebességét, a légzésfrekvenciát, ezáltal csökkentik a rajtlázat, a szívdobogásérzést, az izgalmat. Olyan sportágakban alkalmazzák, ahol a győzelemhez nem anaerob teljesítményre, hanem pontosságra, nyugalomra és hidegvérre van szükség, mint pl. a sportlövészet és az íjászat.",
          "7. Vérdopping (EPO) A keringő vér mennyiségének növelésével fokozza a szervezet oxigénfelvevő kapacitását, ezáltal jelentősen megnöveli az aerob teljesítményt."
        ]
      },
      {
        "heading": "15.2 Anyagok és hatásmechanizmusaik (2. rész)",
        "paragraphs": [],
        "bullets": [
          "8. Genotropin-peptid hormonok (ACTH, HCG, STH, TSH, inzulin, IGF) A szervezetben természetes úton termelődő hormonok mesterséges (peptidkötésű) kópiái, amelyek az eredeti hormon hatásának megfelelően működnek: serkentik az izomszövet növekedését, a fehérjebeépítést, valamint a sejtek anyagcseréjét a szénhidrátforgalom és a zsíranyagcsere szabályozásával. Mesterséges bevitelük csökkenti vagy megállíthatja szervezet sajáthormon-termelését, így felboríthatja a belső hormonális- és anyagcsere-szabályozást, amely kómát vagy halált idézhet elő.",
          "9. Diuretikumok (vízhajtók) A vízhajtók szedése nem vált ki közvetlen doppinghatást, viszont a súlycsoportos sportágakban, ahol gyors fogyasztásra van szükség, a test víztartalmának gyors csökkentésével kisebb testtömeg, a „színpadi” sportokban pedig látványos „szálkás” megjelenés érhető el használatukkal. Szedésük vese-, máj- és idegrendszeri (érzékelési, gondolkodási, viselkedési) problémákat okozhat.",
          "10. Géndopping A hivatalos források még csak a nagyállat-kísérletek eredményességéről számolnak be, de valószínűsíthető, hogy már embereken is történtek RNS- és DNS-manipulációk. A géndopping lényege a sejtek örökítőanyag- szerkezetének módosítása, amely bizonyos szövetek fejlődésének és működésének jelentős megváltoz(tat)ását idézi elő. A doppingfejlesztési technika és tudás jóval az ellenőrzést végző szakemberek előtt jár, így csak sejtésünk lehet arról, hogy egy-egy hihetetlen teljesítmény mögött milyen hormon- és izomrendszeri, anyagcsere, esetleg idegrendszeri „fejlesztések” állhatnak. Az emberi génkísérletek későbbi mellékhatásairól valószínűleg még a beavatkozást végző személyeknek sincsenek pontos információi."
        ]
      },
      {
        "heading": "15.3 Doppingellenőrzési eljárás",
        "paragraphs": [
          "Az ellenőrzésről a sportoló hivatalos értesítést kap, melyen kötelező megjelennie. A szigorú protokoll szerint nyert vizelet- vagy vérmintákat az ellenőrzést végző személyek előtt a sportoló saját kezűleg zárja sorszámmal ellátott „A” és „B” jelű üvegekbe. Mindent lepecsételnek, majd a sportoló saját aláírásával hitelesíti a csomagokat. A minták az előre kijelölt laborba kerülnek elemzésre. Későbbi (újra)elemzés céljából öt évig kötelezően megőrzik őket.",
          "Felhasznált irodalom Nádori László: Az edzés elmélete és módszertana. Magyar Testnevelési Egyetem, 1991.",
          "Dubecz József: Általános edzéselmélet és módszertan. Középfokú jegyzet. Budapest, 2009."
        ]
      },
      {
        "heading": "15.3 Doppingellenőrzési eljárás (2. rész)",
        "paragraphs": [
          "Szatmári Zoltán (szerk.): Sport, életmód, egészség. Akadémiai Kiadó, 2009.",
          "Edzéselmélet. Tanfolyami jegyzet. Fitness Company, 2000.",
          "A jegyzet elkészítéséhez felhasznált szakkönyvek mellett az alábbi munkákat ajánljuk figyelmedbe ismereteid bővítése céljából: Dr. Harsányi László: Edzéstudomány I-II. Dialóg Campus Kiadó, 2000."
        ]
      },
      {
        "heading": "15.3 Doppingellenőrzési eljárás (3. rész)",
        "paragraphs": [
          "Dr. Riegler Endre: Az általános edzéselmélet és módszertan alapjai I-II-III.rész. Budapest, 2004."
        ]
      }
    ]
  }
];

export const EDZESELMELET_FLASHCARDS: Flashcard[] = [
  {
    "id": "edz-fc-001",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Melyek a sport területei?",
    "answer": "A sport három fő területe a **teljesítménysport** (verseny- és élsport), a **„fun” sportok** (szabadidős, élmény- és kalandsportok), valamint a **fitness sportok** (egészség- és rekreációs sportok). Ezek célrendszerükben, terhelési szintjükben és edzésmódszertanukban is eltérnek egymástól.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-002",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi jellemzi a teljesítménysportot?",
    "answer": "A **teljesítménysport** (verseny- és élsport) legfőbb célja a **teljesítményfokozás**, a csúcsteljesítmény és a kiemelkedő versenyeredmények elérése. Tudományosan irányított, szigorúan periodizált, nagy terjedelmű és intenzitású (akár határterhelésig menő) felkészülés jellemzi, amelynek a sportoló az életmódját is alárendeli.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-003",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi jellemzi a “fun” sportok területét?",
    "answer": "A **„fun” sportok** (élmény-, szabadidő-, outdoor és kalandsportok) középpontjában a **szórakozás, az élményszerzés, a szabadságérzet** és a közösségi kikapcsolódás áll. A résztvevőket nem a szigorú versenyeredmény vagy a maximális teljesítmény elérése, hanem az örömteli mozgás és az aktív feltöltődés motiválja.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-004",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi jellemzi a fitness sportok területét?",
    "answer": "A **fitness sportok** (egészség- és rekreációs sportok) elsődleges célja az **egészségmegőrzés, a jó közérzet (wellness), az optimális fizikai-pszichikai fittség** és az általános kondíció fejlesztése. Nem csúcsteljesítményre törekszik, hanem az egyéni adottságokhoz (nem, életkor, edzettség) igazított, biztonságos, rendszeres testmozgásra épít.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-005",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Melyek az emberi lény különböző aspektusai a sport szempontjából?",
    "answer": "A sport szempontjából az embert három fő aspektusból vizsgáljuk: mint **biológiai lényt** (testi felépítés és élettani működés), mint **lelki, szellemi (pszichoszociális) lényt** (érzelmek, gondolkodás, személyiség, társas kapcsolatok), valamint e kettő egységeként mint **sportoló embert**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-006",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mit jelent, hogy az ember biológiai lény?",
    "answer": "Az ember mint **biológiai lény** élő, önfenntartó szervezet, amely meghatározott **anatómiai felépítéssel** (csont-, ízületi, izom- és szervrendszerek) és **élettani működéssel** (anyagcsere, keringés, légzés, idegi-hormonális szabályozás) rendelkezik. A sportedzés közvetlenül erre a biológiai rendszerre hat mozgásingerekkel, működésbeli és szerkezeti alkalmazkodást kiváltva.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-007",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mit jelent, hogy az ember lelki, szellemi lény?",
    "answer": "Az ember mint **lelki, szellemi lény** tudattal, **érzelmekkel, akaraterővel, motivációval, gondolkodással és egyedi személyiséggel** rendelkezik, továbbá társas közösségekben él. A sportteljesítményt a testi adottságok mellett alapvetően meghatározzák ezek a pszichikai és szociális tényezők (pl. koncentráció, stressztűrés, teljesítőkészség).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-008",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mit jelent az, hogy sportoló ember?",
    "answer": "A **sportoló ember** a biológiai és a lelki-szellemi lény egységének olyan megnyilvánulása, aki tudatosan és rendszeresen végez **mozgásos sporttevékenységet** egészségmegőrzés, élményszerzés vagy teljesítményfokozás céljából. Az edzői munka mindig ebben a komplex testi-lelki-szellemi egységben fejleszti és neveli az egyént.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-009",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Melyek a főbb sporttudományok?",
    "answer": "A **testnevelés- és sporttudomány** interdiszciplináris (határ)tudomány, amely több tudományág eredményeit ötvözi. Főbb alrendszerei a **sportanatómia (funkcionális anatómia)**, a **sportélettan**, a **sportorvostan**, a **sportbiokémia**, a **biomechanika**, a **sportpszichológia**, a **sportpedagógia**, a **sportszociológia**, valamint az **edzéselmélet** (általános, speciális és rekreáció-edzéselmélet).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-010",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi az anatómia?",
    "answer": "Az **anatómia** (bonctan) az élő szervezet, az **emberi test szerkezeti felépítését** tárgyaló biológiai tudományág. Vizsgálja a szervezet alkotórészeit (sejtek, szövetek, szervek, szervrendszerek), azok alakját, elhelyezkedését és egymáshoz való illeszkedését.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-011",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi a funkcionális anamtómia?",
    "answer": "A **funkcionális anatómia** az emberi test szerkezeti felépítését (különösen a csont-, ízületi és izomrendszert) szorosan a **működésével (funkciójával) és a mozgásvégrehajtással** összefüggésben vizsgálja. Alapvető a sportmozgások elemzéséhez, a helyes mozgástechnika oktatásához és a sérülések megelőzéséhez.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-012",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi az élettan?",
    "answer": "Az **élettan** (fiziológia) az élő szervezet **életjelenségeivel és működésével** foglalkozó tudományág. Azt vizsgálja, hogyan működnek együtt a sejtek, szövetek és szervrendszerek (keringés, légzés, anyagcsere, ideg- és hormonrendszer) a szervezet belső egyensúlyának (**homeosztázisának**) fenntartása érdekében.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-013",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi a sportélettan?",
    "answer": "A **sportélettan** az élettan alkalmazott területe, amely a **fizikai terhelés, a rendszeres edzés és a versenyzés** hatására a szervezetben bekövetkező azonnali (akut) válaszreakciókat és hosszú távú (krónikus) **alkalmazkodási (adaptációs) folyamatokat** vizsgálja.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-014",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mely orvostudományi területek kapcsolódnak a sportedzéshez?",
    "answer": "A sportedzéshez elsősorban a **sportorvostan** (sportegészségügy, teljesítménydiagnosztika), a **traumatológia és sportsebészet** (sérülések ellátása), az **ortopédia** (mozgásszervi eltérések), a **rehabilitáció és fizioterápia**, a **kardiológia**, a **belgyógyászat** és a **táplálkozástudomány** kapcsolódik.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-015",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mely szakterületek foglalkoznak az emberrel mint biológiai lénnyel?",
    "answer": "Az emberrel mint **biológiai lénnyel** a természet- és orvostudományi szakterületek foglalkoznak: **anatómia** (funkcionális anatómia), **élettan** (sportélettan), **biokémia**, **biomechanika**, **sportorvostan**, **antropometria**, **genetika** és **táplálkozástudomány**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-016",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mely szakterületek fogalkoznak az emberrel mint lelki, szellemi lénnyel?",
    "answer": "Az emberrel mint **lelki, szellemi (és társas) lénnyel** a társadalom- és humántudományi szakterületek foglalkoznak: **pszichológia** (sportpszichológia), **pedagógia** (sportpedagógia), **szociológia** (sportszociológia), valamint a **filozófia** és a **sportetika**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-017",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi a pszichológia fogalma?",
    "answer": "A **pszichológia** (lélektan) az emberi **lelki jelenségekkel, viselkedéssel, érzelmi és megismerési (kognitív) folyamatokkal**, valamint a személyiség fejlődésével és működésével foglalkozó tudományág.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-018",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi a sportpszichológia fogalma?",
    "answer": "A **sportpszichológia** a pszichológia alkalmazott ága, amely a **sporttevékenység (edzés, versenyzés) során fellépő lelki folyamatokat**, a sportoló személyiségét, motivációját, stressz- és rajtállapot-kezelését, koncentrációját, valamint a mentális felkészülés eszközeit vizsgálja.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-019",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi a pedagógia fogalma?",
    "answer": "A **pedagógia** (neveléstudomány) az ember **tervszerű, tudatos nevelésének, oktatásának és képzésének** elméletével, törvényszerűségeivel és gyakorlati módszereivel foglalkozó tudományág.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-020",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi a sportpedagógia fogalma?",
    "answer": "A **sportpedagógia** a pedagógia azon ága, amely a **testnevelés és a sportedzés során zajló oktatási (mozgástanítási) és nevelési (személyiségformáló)** folyamatok törvényszerűségeivel, valamint az edző–sportoló kapcsolat nevelő hatásával foglalkozik.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-021",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi a szociológia fogalma?",
    "answer": "A **szociológia** (társadalomtudomány) az emberi **társadalom szerkezetével, működésével, a társas csoportokkal**, közösségekkel és az egyének közötti társadalmi kölcsönhatásokkal foglalkozó tudományág.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-022",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása és sporttudományok",
    "question": "Mi a sportszociológia fogalma?",
    "answer": "A **sportszociológia** a szociológia speciális területe, amely a **sport társadalmi szerepét, hatását és szervezeti rendszerét**, továbbá a sporton belüli közösségi folyamatokat (pl. csapatkohézió, edző–tanítvány és sportoló–néző viszony, sportolási szokások) vizsgálja.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-023",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma és edzésfeladatok",
    "question": "Mi az edzéselmélet?",
    "answer": "Az **edzéselmélet** a testnevelés- és sporttudomány (interdiszciplináris határtudomány) egyik legfontosabb alrendszere, amely az **edzés és a teljesítményfokozás törvényszerűségeit, alapelveit, módszereit, eszközeit és tervezését** rendszerezi. Ma már két fő területre fókuszál: a **versenysport-edzéselméletre** és a szabadidősportot kiszolgáló **rekreáció-edzéselméletre**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-024",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma és edzésfeladatok",
    "question": "Mit jelent az általános edzéselmélet fogalma? Mi tartozik ide?",
    "answer": "Az **általános edzéselmélet** a sportági alapműveltség részét képező, minden sportágra érvényes elméleti ismereteket foglalja össze. Ide tartozik az **edzés, edzettség, teljesítmény és terhelés** rendszere, az **adaptáció és szuperkompenzáció**, az **edzéselvek**, az **edzéstervezés és periodizáció**, egy **edzés szerkezete**, a **motoros képességek** (állóképesség, erő, gyorsaság, koordináció, hajlékonyság), a **mozgástanítás**, a **taktika**, a **versenyzés** és a **dopping**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-025",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma és edzésfeladatok",
    "question": "Mit jelent a speciális edzéselmélet fogalma?",
    "answer": "A **speciális edzéselmélet** az általános edzéselmélet törvényszerűségeit **egy adott sportág vagy mozgásforma** (pl. aerobik, testépítés, fitnesz, személyi edzés, úszás) sajátos követelményeire és célközönségére alkalmazza. A fitnesz- és rekreációs területen a klasszikus versenysport-szemlélet helyenként módosítását, szemléletváltást is magában foglalja.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-026",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma és edzésfeladatok",
    "question": "Mi az, hogy sportedzés?",
    "answer": "**Nádori László** szerint a sportedzés a **teljesítményfokozás tudományosan irányított folyamata**, amely tervszerűen alakítja a sportoló **teljesítőképességét** és **teljesítőkészségét** az eredményesség érdekében. **Dubecz József** korszerűbb definíciója szerint a magasabb sportteljesítmény-célok eléréséért folytatott, **szervezett testgyakorlatokból, elméleti képzésből és környezeti hatásokból álló egység**, amely az él- és szabadidősportolókra egyaránt érvényes.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-027",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma és edzésfeladatok",
    "question": "Melyek a sportedzés jellemzői?",
    "answer": "A sportedzés **tudományosan irányított, célirányos, tervszerű és rendszeres** (folyamatos) folyamat. Komplex módon fejleszti a fizikai-motoros képességeket, a mozgástechnikát, a taktikát és a személyiséget, továbbá **egyénre szabott**, **periodizált**, valamint **ellenőrizhető és dokumentálható**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-028",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma és edzésfeladatok",
    "question": "Melyek a korszerű fitness tréning ismérvei? (stabil pontok)",
    "answer": "A korszerű fitness tréning ismérvei (stabil pontjai): **egészségközpontú és biztonságos** (sérülésmegelőző, ízületkímélő), **egyénre szabott** (életkor, nem, edzettségi szint, egyéni cél és pillanatnyi állapot figyelembevétele), **tervszerű és fokozatos** (edzéselvekre épülő), **komplex és sokoldalú** (kondicionális és koordinációs képességek harmonikus fejlesztése), valamint **változatos, motiváló** és az **egészséges életmódot** támogató.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-029",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma és edzésfeladatok",
    "question": "Melyek az edzés területei, más szóval melyek edzésefaladatok?",
    "answer": "A komplex edzői munka öt fő **edzésfeladata** (területe): 1) a **fizikai és pszichikai terhelések** útján történő képességfejlesztés (erő, állóképesség, hajlékonyság, koncentráció, fáradtság- és monotonitástűrés); 2) a sportági **mozgástechnika és taktika** oktatása; 3) **szellemi (értelmi) nevelés**; 4) **személyiségformálás**; 5) a sportolást támogató **életmód és életszemlélet** kialakítása.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-030",
    "subjectId": "edzeselmelet",
    "topic": "Edzettség és ellenőrzése",
    "question": "Melyek az edzettség összetevői?",
    "answer": "**Nádori** alapján az edzettség négy fő összetevője: 1) **motorikus összetevők** (erő, állóképesség, hajlékonyság, gyorsaság, koordináció); 2) **pszichikai összetevők** (személyiség, tanult viselkedésminták, beidegződések, stressztűrés); 3) **élettani összetevők** (anyagcsere, izomregeneráció, immunrendszer működése); 4) **testalkat** (testmagasság, testsúly, csontozat-, izomtömeg-, testzsír-arány, erősíthetőség).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-031",
    "subjectId": "edzeselmelet",
    "topic": "Edzettség és ellenőrzése",
    "question": "Melyek az edzettség ellenőrzésének eszközei?",
    "answer": "Az edzettség- és teljesítménydiagnosztikai eljárások négy fő csoportja: 1) **motorikus próbák** (kondicionális és koordinációs képességek, sportági technika felmérése); 2) **sportorvosi tesztek** (keringési, légzési, izomrendszer és anyagcsere élettani vizsgálata); 3) **pszichológiai tesztek** (intelligencia, személyiség, szenzomotorikus teljesítmény, pl. reakcióidő); 4) **versenyteljesítmény-megfigyelések** (téthelyzetben nyújtott teljesítmény elemzése).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-032",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma és edzésfeladatok",
    "question": "Mit jelent a fizikai terhelés?",
    "answer": "A **fizikai terhelés** az edzés során alkalmazott mozgásingerek összessége, amely a sportoló **motorikus (kondicionális és koordinációs) képességeit** – például az erőt, az állóképességet, a gyorsaságot, a hajlékonyságot – és a szervezet élettani szervrendszereit veszi igénybe a fejlődés érdekében.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-033",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma és edzésfeladatok",
    "question": "Mit jelent a pszichés terhelés?",
    "answer": "A **pszichés (pszichikai) terhelés** az edzés és versenyzés során a sportoló **idegrendszerét, mentális és érzelmi kapacitását** érő igénybevétel. Magában foglalja a **koncentrációs képesség**, a **fáradtság- és monotonitástűrés**, a stresszhelyzeti döntéshozatal, valamint a külső-belső téthelyzeti nyomás elviselésének fejlesztését.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-034",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma és edzésfeladatok",
    "question": "Mit jelentenek a viselkedésbeli edzésfeladatok?",
    "answer": "A **viselkedésbeli edzésfeladatok** a sportoló **személyiségformálására és társas magatartásának alakítására** irányulnak. Ide tartozik az **etika**, a **sportszerű viselkedés (fair play)**, az **önuralom**, a fegyelem, a **csapatszellem**, valamint a szabályok, a társak és az ellenfél tiszteletének kialakítása.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-035",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma és edzésfeladatok",
    "question": "Mit jelent az edzés nevelő hatása?",
    "answer": "Az edzés **nevelő hatása** egyszerre jelenti a **szellemi (értelmi) nevelést** (edzéselvek, élettani összefüggések megismerése, önálló döntéshozatal stresszhelyzetben, nyerő stratégiák kidolgozása) és a **személyiségformálást** (akaraterő, kitartás, önuralom, sportszerűség). E nevelési folyamat eredményeként alakul ki a sportoló **teljesítőkészsége**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-036",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma és edzésfeladatok",
    "question": "Mit jelent az edzés életmódra gyakorolt hatása?",
    "answer": "Az edzés elősegíti a **sportolást támogató egészséges életmód és életszemlélet** kialakítását. Ez magában foglalja a **minőségi táplálkozást**, a **megfelelő pihenést**, a hatékony **stresszoldást**, a kiegészítő regeneráló terápiák alkalmazását, valamint az **egészségre káros szokások** (pl. dohányzás) mellőzését.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-037",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mi az edzésterhelés?",
    "answer": "**Edzésterhelésnek** nevezzük a **külső** (környezeti, pl. elvégzett edzésmunka, edzéseszközök, terepviszonyok, hőmérséklet) és **belső** (fiziológiai, biokémiai, pszichikai) **ingerek révén kiváltott hatást**, amely a sportoló szervezetét az edzés során éri.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-038",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mi az edzésigénybevétel?",
    "answer": "Az **edzésigénybevétel** (belső terhelés) a sportoló szervezetének a külső edzésterhelésre adott **egyéni fiziológiai, biokémiai és pszichikai válaszreakciója** (pl. pulzusemelkedés, tejsavképződés, izzadás, izomfáradtság, pszichés feszültség). Mértéke az egyéni terhelhetőségtől és a pillanatnyi fizikai-lelki állapottól függ.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-039",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mi a különbség az edzésterhelés és az igénybevétel között?",
    "answer": "A külső **edzésterhelés** az objektíven mérhető elvégzett munka (pl. megtett táv, felemelt súly, sebesség, pihenőidő), míg az **edzésigénybevétel** (belső terhelés) a szervezet erre adott egyéni élettani és pszichikai reakciója. **Azonos külső terhelés nem eredményez mindig azonos belső igénybevételt** sem különböző személyeknél, sem ugyanazon sportolónál eltérő napokon.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-040",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Melyek az edzésterhelés összetevői?",
    "answer": "Az edzésterhelés öt fő összetevője: 1) **intenzitás** (ingerek erőssége); 2) **ingersűrűség** (terhelés és pihenés időbeli viszonya); 3) **időtartam** (egyes izolált ingerek hatásának ideje); 4) **terjedelem** (az összes inger időtartama vagy az ismétlések száma); 5) **edzésgyakoriság** (heti edzésszám).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-041",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mi az inger fogalma?",
    "answer": "**Ingernek** nevezzük a környezet valamennyi olyan hatását, elváltozását, amely az ingerelhető szöveteket **ingerületbe hozza**, tehát a szervezetben bármiféle változást idéz elő. A sportban a mozgásinger mellett ingernek számít az információ (pl. rossz hír, váratlan esemény) és a speciális környezeti hatás (fény, hő, zaj) is.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-042",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent a külső inger fogalma a sportban?",
    "answer": "A **külső inger** (külső edzésterhelés) körébe tartozik az **elvégzett edzésmunka**, az alkalmazott **edzéseszközök** (sportszerek, ellenállás, terepviszonyok, hőmérséklet) és egyéb **környezeti körülmények** (helyszín, csapattársak tevékenysége, a nézők viselkedése, az edző kiabálása).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-043",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent a belső inger fogalma a sportban?",
    "answer": "A **belső inger** (belső terhelés) mindazon **fiziológiai, biokémiai elváltozások** (pl. izomfáradtság, sérülés, izzadás, tejsavképződés) és **pszichikai folyamatok** (pl. izgalom, pánik, közömbösség, agresszió), amelyek a külső terhelés következtében a szervezeten belül jönnek létre.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-044",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent az ingerküszöb kifejezés?",
    "answer": "Az **ingerküszöb** (reakcióküszöb) az a **legkisebb ingererősség** (és minimális időtartam), amely az ingerelt sejtben, szövetben vagy szervben már **válaszreakciót** vált ki. A sportedzés csak akkor hatékony, ha a terhelési inger eléri vagy meghaladja az egyéni ingerküszöböt.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-045",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent az edzésintenzítás?",
    "answer": "Az **edzésintenzitás** az edzés hatására létrejövő külső és belső ingerek erőssége, vagyis az **időegységre jutó munkateljesítmény nagysága**. Függ a mozgás gyorsaságától és gyakoriságától, a felemelt súly vagy ellenállás nagyságától; erőedzésnél pl. az összsúly és gyakorlatszám hányadosával, állóképességi sportban sebességgel (m/s, km/h) vagy mozgásfrekvenciával mérhető.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-046",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent az ingerintenzítás?",
    "answer": "Az **ingerintenzitás** egy-egy **izolált edzésinger (egyetlen gyakorlat, sorozat, résztáv vagy mozdulat) erősségét** fejezi ki a sportoló egyéni maximális teljesítőképességéhez (pl. 1 RM, maximális sebesség vagy pulzus) viszonyítva. Meghatározza, hogy az adott inger küszöb alatti, optimális vagy túl erős terhelést jelent-e.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-047",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent az ingersűrűség fogalma?",
    "answer": "Az **ingersűrűség** a **terhelési és pihenési fázis közötti időbeli viszony**. Egy edzésen belül a gyakorlatok közötti **pihenőidő hosszát**, míg egy edzésperiódusban az **egyes edzések között eltelt pihenőidőt** (órák, napok) jelenti; alapszabály, hogy minél nagyobb az intenzitás, annál kisebb az ingersűrűség (hosszabb a pihenő).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-048",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent az edzés időtartam kifejezés?",
    "answer": "Az **időtartam** (ingeridőtartam) az **egyes izolált ingerek hatásának időtartama**. Erőedzésben például egy sorozat végrehajtásának (izomfeszülésének) idejét, ciklikus terhelésnél egy résztáv (pl. 200 m, 1000 m) vagy a folyamatos állóképességi terhelés időtartamát értjük alatta.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-049",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent az edzésterjedelem kifejezés?",
    "answer": "Az **edzésterjedelem** az edzésben alkalmazott **valamennyi inger összidőtartama, illetve az ismétlések száma** (az elvégzett munka mennyiségi mutatója). Sportágtól függően a megtett kilométerek számát, a felemelt súlyok összegét vagy a gyakorlatelemek ismétlésszámát takarja; minél magasabb az intenzitás, annál kisebb a terjedelem.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-050",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent az edzésgyakoriság kifejezés?",
    "answer": "Az **edzésgyakoriság** a meghatározott időegységre (jellemzően egy hétre) eső **edzések számát** jelenti, amelyet a terjedelem és az intenzitás figyelembevételével tervezünk meg. Általános ajánlás szerint **kezdőknek heti 3–4**, **haladóknak heti 5–7**, **élsportolóknak pedig heti 8–12 edzés** javasolt.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-051",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Melyek az edzésintenzítás fokozatai?",
    "answer": "A sportoló egyéni terhelhetőségéhez (maximumához) viszonyítva hat intenzitásfokozatot különböztetünk meg: **csekély (alacsony, nem hatásos)** (50% alatt), **könnyű** (50–70%), **közepes** (70–80%), **szubmaximális** (80–90%), **maximális** (90–100%) terhelés, valamint **határterhelés**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-052",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent az alacsony vagy csekély edzésintenzítás?",
    "answer": "A **csekély (alacsony) edzésintenzitás** az egyéni maximális teljesítőképesség **50%-a alatti** terhelés. Teljesítménynövelés szempontjából **nem hatásos** (küszöb alatti inger), így elsősorban bemelegítésre, levezetésre vagy aktív regenerációra alkalmas.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-053",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent a könnyű edzésintenzítás?",
    "answer": "A **könnyű edzésintenzitás** az egyéni maximum **50–70%-ának** megfelelő terhelési tartomány. Kezdőknél, alapozó és regeneráló edzéseken, illetve az aerob alap-állóképesség kíméletes fejlesztése során alkalmazzák.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-054",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent a közepes edzésintenzítás?",
    "answer": "A **közepes edzésintenzitás** az egyéni maximum **70–80%-a** közötti terhelés. Hatékonyan fejleszti az aerob állóképességet és az erő-állóképességet, továbbá nagyobb terjedelem mellett lehetővé teszi a sportági technika stabilizálását.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-055",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent a szubmaximális edzésintenzítás?",
    "answer": "A **szubmaximális edzésintenzitás** az egyéni maximum **80–90%-át** kitevő erős terhelés. Jelentős élettani és anatómiai alkalmazkodást (pl. izomhipertrófia, anaerob kapacitás és versenyspecifikus állóképesség fejlődése) vált ki, ugyanakkor kisebb terjedelmet és hosszabb regenerációt igényel.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-056",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent a maximális edzésintenzítás?",
    "answer": "A **maximális edzésintenzitás** az egyéni maximum **90–100%-ának** megfelelő csúcsterhelés. Elsősorban a **maximálerő** (pl. 1–3 ismétlés, 90–100% 1 RM) és a **maximális gyorsaság** fejlesztésében alkalmazzák, rövid időtartam és hosszú pihenők (alacsony ingersűrűség) mellett.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-057",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Mit jelent a határterhelés kifejezés?",
    "answer": "A **határterhelés** a legmagasabb intenzitási fokozat, amely a sportoló **aktuális biológiai és pszichikai teljesítőképességének végső határát** éri el (teljes kimerülésig tartó csúcsigénybevétel). Kizárólag edzett versenyzőknél, ritkán (mikrociklusonként legfeljebb 1–2 alkalommal) alkalmazható, és utána fokozott regeneráció (könnyű/közepes tréning vagy pihenő) szükséges.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-058",
    "subjectId": "edzeselmelet",
    "topic": "Az edzésterhelés és összetevői",
    "question": "Hogyan szól a Roux-szabály?",
    "answer": "A **Roux-szabály** (biológiai ingertörvény, amely a **hatékony terhelési inger** négy fokozatának alapja) kimondja: a **küszöb alatti inger hatástalan**; a **küszöb feletti gyenge inger** a működési szint fenntartását, enyhe emelkedését mutatja; a **küszöb feletti erős inger** fiziológiás és anatómiai változást (fejlődést) eredményez; míg a **túlságosan erős inger funkciókárosodást** (pl. izomrost-szakadás, fáradásos sérülés) vált ki.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-059",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mit jelenet a homeosztázis kifejezés?",
    "answer": "A **homeosztázis** az élő szervezet **dinamikus egyensúlyi állapota**, amely gondoskodik a belső működési állapot állandóságáról (pl. testhőmérséklet, vérnyomás, a vér glükóz-, enzim- és hormonszintje). A homeosztázis egyben az **immunrendszer működésének** is az alapja.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-060",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mit jelent a stressz kifejezés?",
    "answer": "**Selye János** definíciója szerint a **stressz** a szervezet **nem specifikus válasza bármilyen ingerre, igénybevételre**. A környezet vagy életmód megváltozása stresszhatásként megbontja a homeosztázist, és beindítja az alkalmazkodási folyamatokat, amelyek tartós külső hatásra új egyensúlyi helyzetet (**heterosztázist**) teremtenek.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-061",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Hogyan kell értelmezni a stresszt a sportedzés esetén?",
    "answer": "A sportedzésben a terhelés tudatosan adagolt, **pozitív stresszhatásként** jelenik meg, amely kibillenti a szervezetet a homeosztázisból, és elindítja a fejlődést eredményező **alkalmazkodási (adaptációs) és szuperkompenzációs** folyamatokat. Ha azonban a terhelés túlzott vagy nincs megfelelő pihenés, negatív stresszé (leépüléshez, kimerüléshez, túledzettséghez vezető hatássá) válik.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-062",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mit jelent az adaptáció kifejezés?",
    "answer": "Az **adaptáció (alkalmazkodás)** az élő szervezetek azon tulajdonsága, mellyel **testalkatuk, működésük, teljesítményük és magatartásmódjuk megváltoztatásával** igazodnak a változó életfeltételekhez. Célja a szervezet dinamikus egyensúlyának (**homeosztázis**) fenntartása, illetve tartós hatásra új egyensúlyi szint (**heterosztázis**) létrehozása.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-063",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mit jelent a sportadaptáció kifejezés?",
    "answer": "A **sportadaptáció (sportalkalmazkodás)** az egyén szervezetének és szervrendszereinek minden olyan **szerkezeti és működési válasza** (pl. sportszív, izomhipertrófia, gyorsabb anyagcsere, jobb koordináció, nagyobb koncentráció), amely **edzések és versenyek következtében** jön létre. Az anyagcsere-változások 2–3 hét, a testi változások 4–6 hét, az idegrendszeri adaptáció 3–6 hónap, a hosszú távú stabilizálódás pedig 6–12 hónap alatt alakul ki.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-064",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mit jelent a szuperkompenzáció kifejezés a sportban?",
    "answer": "A **szuperkompenzáció (túlkompenzálás)** a szervezet védekező mechanizmusa a terhelések ellen: a küszöb feletti edzésinger okozta leépülés és elfáradás után a pihenő szakaszban a szervezet **a kiinduló állapotnál magasabb szintre tölti fel energiaraktárait** és épít erősebb struktúrát. Ez a katabolikus–anabolikus egyensúly megbontásából fakadó jelenség a teljesítménynövekedés biológiai alapja.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-065",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Hogy néz ki a szuperkompenzációs görbe?",
    "answer": "A **szuperkompenzációs görbe** vízszintes tengelye az időt (t) és a **kiinduló edzettségi szintet**, függőleges tengelye a **teljesítményszintet** mutatja. Az edzésinger hatására a görbe a kiinduló szint **alá süllyed** (elfáradás), majd a pihenő alatt **felfelé ível** és a kiinduló szint **fölé emelkedik** (szuperkompenzációs csúcs); ha itt nem érkezik újabb terhelés, a görbe **visszaesik** a kiinduló szintre.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-066",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Melyek a szuperkompenzációs folyamat egyes szakaszai?",
    "answer": "A szuperkompenzációs folyamat négy fő szakasza: 1) **edzés/terhelés és elfáradás** (katabolikus folyamatok, teljesítménycsökkenés); 2) **pihenés, regeneráció / kompenzáció** (anabolikus folyamatok, helyreállítódás a kiinduló szintre); 3) **túlkompenzálás / szuperkompenzáció** (emelkedés a kiinduló szint fölé, csúcspont – az újabb terhelés ideális ideje); 4) **az edzéshatás lecsengése** (újabb inger hiányában visszaesés a kiinduló állapotra).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-067",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mit jelent a regenerálódás kifejezés?",
    "answer": "A **regenerálódás** (helyreállítódás) az edzést követő **pihenési fázisban zajló anabolikus folyamat**, amelynek során a szervezet **feltölti a kimerült energiaraktárakat** és helyreállítja az igénybe vett szervrendszerek működését. Időtartama a terhelés jellegétől függ: könnyű aerob edzés után néhány óra, nagy súlyos erősítés után 2–3 nap, rendkívüli terhelés (pl. maraton) után akár 5–7 nap is lehet.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-068",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mit jelent a szuperkompenzáció lecsengése?",
    "answer": "A **szuperkompenzáció lecsengése** akkor következik be, ha az alkalmazkodási folyamat csúcspontján **elmarad az újabb edzésinger**. Ilyenkor a görbe a csúcspontról ismét lefelé indul, az edzéshatás kioltódik, és a szervezet teljesítőképessége **visszaesik az eredeti, kiinduló szintre**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-069",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mit jelentenek a katabolikus folyamatok a szervezetben?",
    "answer": "A **katabolikus (lebontó) folyamatok** a terhelés során domináló, **energia- és anyagveszteséggel járó testi leépítési folyamatok** (pl. energiaraktárak kiürülése, szöveti mikrosérülések). Ezek okozzák az elfáradást és a teljesítményszint átmeneti csökkenését, de egyben elindítják az adaptációs reakciót.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-070",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mit jelentenek az anabolikus folyamatok a testben?",
    "answer": "Az **anabolikus (felépítő) folyamatok** az edzést követő **pihenési és regenerációs fázisban** zajló építő folyamatok, amelyek során a test **feltölti az energiaraktárakat**, fehérjéket épít be és erősebb struktúrákat hoz létre. Ezek biztosítják a helyreállítódást (kompenzációt) és a kiinduló szint fölé történő szuperkompenzációt.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-071",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mi okozza a teljesítmény növekedését?",
    "answer": "Az **optimális teljesítménynövekedést** az okozza, ha a küszöb feletti edzésingerek **megfelelő időzítéssel**, mindig az előző edzés kiváltotta **szuperkompenzáció csúcspontján** érik a szervezetet. Így a terhelés és pihenés optimális arányával az edzettségi szint folyamatosan, lépcsőzetesen emelkedik.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-072",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mi okozza a teljesítmény stagnálását?",
    "answer": "A **teljesítmény stagnálását** elsősorban a **túlságosan ritka edzésingerek** okozzák: az előző edzés alkalmazkodási hatása már **lecseng**, a teljesítőképesség visszaáll az eredeti szintre, mire a következő inger érkezik. Stagnáláshoz vezet az is, ha a terhelés hosszú időn át **változatlan** (monoton) marad, így többé nem jelent küszöb feletti ingert.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-073",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mi okozza a teljesítmény csökkenését?",
    "answer": "A **teljesítmény csökkenését** az okozza, ha az edzésingerek **túlságosan sűrűn** követik egymást (vagy tartósan túl nagy intenzitásúak), így a szervezetnek **nincs ideje a kompenzációra és regenerálódásra**. A következő terhelés mindig kimerült, a kiinduló szint alatti állapotban éri a testet, ami kimerüléshez és túledzettséghez vezet.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-074",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mit jelenet a funcionális (fiziológiai) változás a sportban?",
    "answer": "A **funkcionális (fiziológiai, működésbeli) változás** a szervek és szervrendszerek **működésének hatékonyabbá válását** jelenti a rendszeres sportedzés hatására. Ilyen például az **anyagcsere felgyorsulása**, a vér oxigénszállító **hemoglobin-mennyiségének növekedése**, a nyugalmi pulzus csökkenése és a központi idegrendszeri **mozgáskoordináció javulása**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-075",
    "subjectId": "edzeselmelet",
    "topic": "Alkalmazkodás (adaptáció) és szuperkompenzáció",
    "question": "Mit jelenet az anatómiai (formai, szerkezeti) változás a sportban?",
    "answer": "Az **anatómiai (formai, szerkezeti) változás** a küszöb feletti erős és tartós edzésingerek hatására a szövetekben és szervekben létrejövő **mérhető szerkezeti átalakulás**. Ilyen például a munkában részt vevő **izmok keresztmetszetének növekedése (izomhipertrófia)**, valamint a **sportszív** kialakulása (a bal szívkamra falvastagságának és belső üregének megnagyobbodása).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-076",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Hogyan zajlik az elfáradás folyamata a sportedzés vagy sportverseny során?",
    "answer": "Az **elfáradás** természetes élettani folyamat, amely egyrészt **védi a szervezetet a túlterhelések ellen**, másrészt **beindítja az adaptációs folyamatokat**. A terhelés során az energiaraktárak csökkenése és az anyagcsere-termékek felhalmozódása következtében folyamatos átmenettel halad át három szakaszon: az **alapmunkabírási**, a **kiegyenlített** és a **kiegyenlítetlen (letörési)** fázison.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-077",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Hogya néz ki az elfáradási görbe?",
    "answer": "Az **elfáradási (munkabírási) görbe** vízszintes tengelyén az idő (t), függőleges tengelyén a munkabírás/teljesítmény szerepel. Az első két fázisban (**alapmunkabírási** és **kiegyenlített** szakasz) a görbe **vízszintes** marad (a teljesítmény nem csökken), majd a harmadik (**kiegyenlítetlen / letörési**) fázisban **lefelé hajlik**, jelezve a teljesítőképesség visszaesését.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-078",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Melyek az elfáradás egyes szakaszai?",
    "answer": "Az elfáradási folyamat három, egymásba éles határvonal nélkül átmenő szakaszra (munkabírási fázisra) bontható: 1) **első fázis – alapmunkabírási szakasz**; 2) **második fázis – kiegyenlített (kompenzációs) szakasz**; 3) **harmadik fázis – kiegyenlítetlen (letörési) szakasz**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-079",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Mit jelent az alapmunkabírási fázis?",
    "answer": "Az **alapmunkabírási fázis** (első szakasz) az elfáradás kezdeti periódusa, amelyben a sportoló **minden különösebb erőfeszítés nélkül** képes fenntartani a munka intenzitását. Ebben a szakaszban a fáradásnak még **semmiféle szubjektív és objektív jele nincs**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-080",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Mit jelent a kiegyenlített (kompenzációs) fázis?",
    "answer": "A **kiegyenlített (kompenzációs) fázis** (második szakasz) során a feladat végrehajtása már **egyre több erőfeszítést igényel**, és megjelenik a fáradtságérzés. A munka intenzitása és a teljesítmény azonban még azonos szinten marad, mert a sportoló **akarati erőfeszítésekkel képes kiegyenlíteni** a fellépő fáradást.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-081",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Mit jelent a letörési fázis?",
    "answer": "A **letörési fázis** (a jegyzetben: **harmadik, kiegyenlítetlen szakasz**) az a szakasz, amelyben a teljesítmény **az akarati erőfeszítések ellenére is csökkenő tendenciát mutat**. Ekkor a **primer biológiai folyamatok** (energiaraktárak kimerülése, savasodás, központi idegrendszeri gátlás) már jelentősen korlátozzák a teljesítményt.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-082",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Melyek az elfáradás alapformái?",
    "answer": "Az elfáradás öt alapformája: 1) **izomfáradtság**; 2) **mentális (szellemi) fáradtság**; 3) **érzékszervi fáradtság**; 4) **motoros (koordinációs) fáradtság** (a mozgásvezérlő impulzusok terjedési sebességének csökkenése); 5) **emocionális fáradtság**. Kiváltó okai szerint emellett **általános (központi)** és **helyi (perifériás)** fáradást is megkülönböztetünk.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-083",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Mit jelent az izomfáradtság?",
    "answer": "Az **izomfáradtság** a **vázizomzat csökkent működését**, összehúzódási képességének és erőkifejtésének átmeneti visszaesését jelenti. Kialakulásában fő szerepet játszik a lokális energiatartalékok (kreatinfoszfát, glikogén) csökkenése és az anyagcsere-termékek (pl. tejsav) felhalmozódása.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-084",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Mit jelent a szellemi fáradtság?",
    "answer": "A **szellemi (mentális) fáradtság** a **koncentrálóképesség, a figyelem és a kognitív (taktikai, döntéshozatali) teljesítmény csökkenését** jelenti a tartós idegrendszeri igénybevétel következtében.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-085",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Mit jelent az emócionális fáradtáság?",
    "answer": "Az **emocionális fáradtság** az **akaraterőt szabályozó rendszer működésének átmeneti hanyatlása**, amely a feladatok végrehajtása és ismétlése iránti **csökkent motivációban** (kedvetlenségben, apátiában) nyilvánul meg.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-086",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Mit jelent az érzékszervi fáradtság?",
    "answer": "Az **érzékszervi fáradtság** az **érzékelés és az észlelés korlátozottságát** jelenti (pl. vizuális vagy akusztikai ingerek pontatlanabb, lassabb feldolgozása). Ennek következtében romlik a tájékozódás, a ritmusérzék és a reakcióidő.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-087",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Melyek a fáradtság kiváltó okai?",
    "answer": "A fáradtság főbb kiváltó okai: az **energiatartalékok csökkenése** (kreatinfoszfát, glikogén); az **anyagcsere köztes- és végtermékeinek felhalmozódása** (tejsav, karbamid); az **enzimaktivitás gátlása** (túlsavasodás miatt); **elektrolit-eltolódás**; a **hormontermelődés csökkenése** (adrenalin, noradrenalin, dopamin); a **sejtalkotók (pl. mitokondriumok) és sejtmag változásai**; valamint a **központi idegrendszeri gátló folyamatok**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-088",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Melyek az elfáradás szubjektív jelei?",
    "answer": "Az elfáradás **szubjektív (látható) jelei**: **izomfájdalom, légszomj, látászavar, fülzúgás, émelygés**, a **bőrszín változásai** (sápadtság, kivörösödés), **túlzott verejtékezés**, a **teljesítőkészség csökkenése és apátia (közöny)**, valamint a **mozgás-kivitelezés minőségének romlása**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-089",
    "subjectId": "edzeselmelet",
    "topic": "Az elfáradás",
    "question": "Melyek az elfáradás objektív mutatói?",
    "answer": "Az elfáradás **objektív (mérhető) mutatói**: **csökkenő sportteljesítmény** (sebesség, izomerő), **megemelkedett ingerküszöb** (pszichés, érzékszervi, fájdalominger), **magas szívfrekvencia**, **izomremegés**, **elektrolit-eltolódás**, **megnövekedett tejsav-koncentráció**, **megváltozott pH-érték**, **glikogénkoncentráció csökkenése**, az **agyi folyamatok aktivitásváltozása (EEG)**, valamint a **figyelem és reakcióidő romlása**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-090",
    "subjectId": "edzeselmelet",
    "topic": "Túlterhelés és túledzettség",
    "question": "Mit jelent a túlterhelés fogalma?",
    "answer": "A **túlterhelés** egy **akut (rövid távú, átmeneti)** kimerülési állapot, amely akkor lép fel, ha az alkalmazott edzésterhelés meghaladja a sportoló aktuális terhelhetőségét és nincs elegendő idő a regenerálódásra. Rövid távú teljesítménycsökkenést vagy fáradásos sérülést okozhat, de célzott pihenéssel és terheléscsökkentéssel néhány nap alatt rendezhető.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-091",
    "subjectId": "edzeselmelet",
    "topic": "Túlterhelés és túledzettség",
    "question": "Mit jelent a túledzés fogalma?",
    "answer": "A **túledzés (túledzettség)** a **teljesítőképesség és teljesítőkészség tartós vagy elhúzódó csökkenése**, amely a sportolóra nehezedő komplex fizikai, mentális, környezeti és szociális terhelés következtében alakul ki, és a **vegetatív idegrendszer működésének zavarában** nyilvánul meg.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-092",
    "subjectId": "edzeselmelet",
    "topic": "Túlterhelés és túledzettség",
    "question": "Milyen tényezők okozhatják a túledzést?",
    "answer": "A túledzést kiválthatják **edzésmódszertani hibák** – a fokozatosság hiánya (hirtelen nagy intenzitás), helytelen edzésszerkezet, túl nagy terjedelmű vagy monoton edzések, a teljes regeneráció hiánya –, valamint **egyéb környezeti és szociális stresszorok** (magánéleti gondok, munka, tanulás, túl sok verseny, az edző vagy környezet túlzott teljesítményelvárása).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-093",
    "subjectId": "edzeselmelet",
    "topic": "Túlterhelés és túledzettség",
    "question": "Mi a különbség a túlterhelés és a túledzés között?",
    "answer": "A **túlterhelés** rövid távú, átmeneti kifáradási állapot, amely néhány napos pihenéssel és regenerációval gyorsan megszüntethető. A **túledzés (túledzettség)** ezzel szemben krónikus, elhúzódó teljesítmény- és teljesítőkészség-csökkenéssel, valamint **vegetatív idegrendszeri zavarral** járó állapot, amelynek kezelése heteket–hónapokat és az edzésrendszer átszervezését igényli.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-094",
    "subjectId": "edzeselmelet",
    "topic": "Túlterhelés és túledzettség",
    "question": "Melyek a túledzés fajtái?",
    "answer": "A túledzettségnek a vegetatív idegrendszeri túlsúly alapján két fajtája van: a **basedovoid túledzettség**, amelyben a **szimpatikus idegrendszeri** (izgalmi) hatások dominálnak, és az **addisonoid túledzettség**, amelyben a **paraszimpatikus idegrendszeri** (gátló) hatások kerülnek túlsúlyba.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-095",
    "subjectId": "edzeselmelet",
    "topic": "Túlterhelés és túledzettség",
    "question": "Mi jellemzi az addinozoid túledzést?",
    "answer": "Az **addisonoid túledzettség** esetén a **paraszimpatikus idegrendszer gátló folyamatai** dominálnak, főként nagy terjedelmű, monoton és kevés regenerációval járó edzések következtében. Tünetei az **enyhe fáradékonyság, pihenés iránti vágy, flegmatikus reakciók (kedvetlenség) és terhelés utáni gyors pulzusmegnyugvás**, miközben az étvágy, testsúly és anyagcsere normális marad – ezért **nehéz diagnosztizálni** (koordinációs zavarok előfordulhatnak).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-096",
    "subjectId": "edzeselmelet",
    "topic": "Túlterhelés és túledzettség",
    "question": "Mi jellemzi a bazedovoid túledzést?",
    "answer": "A **basedovoid túledzettség** esetén a **szimpatikus idegrendszer izgalmi folyamatai** kerülnek túlsúlyba, jellemzően a fokozatosság hiánya (hirtelen nagy intenzitású edzések) miatt. Tünetei a **megemelkedett alapanyagcsere, gyorsult nyugalmi pulzus, szívdobogás, szapora légzés, éjszakai izzadás, csökkent étvágy és testsúly, izomremegés, zavart mozgáskoordináció és belső nyugtalanság**; **könnyű diagnosztizálni**, mert a sportoló betegnek, fáradtnak érzi magát.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-097",
    "subjectId": "edzeselmelet",
    "topic": "Túlterhelés és túledzettség",
    "question": "Mit kell tenni addinozoid túledzés esetén?",
    "answer": "**Addisonoid túledzettség** esetén **folyamatos továbbedzés javasolt csökkentett és változatos terheléssel**, valamint a korábbi helytelen edzésszerkezet és **edzésterhelés gyökeres megváltoztatása**. Elengedhetetlen a **monotónia megtörése**, a **szakszerű edzéstervezés**, a megfelelő regenerációs idők beiktatása és az **őszinte edző–sportoló viszony** megteremtése.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-098",
    "subjectId": "edzeselmelet",
    "topic": "Túlterhelés és túledzettség",
    "question": "Mit kell tenni bazedovoid túledzés esetén?",
    "answer": "**Basedovoid túledzettség** esetén **8–16 napos mérsékelt terhelésű (csökkentett intenzitású) időszak**, **változatos edzésprogram**, **környezetváltozás** és **kielégítő alvás/pihenés** szükséges. A tartós rendeződéshez a korábbi, fokozatosság nélküli edzésterhelés **gyökeres megváltoztatása** és új terhelési szisztémára való áttérés kell, amely akár hónapokat is igénybe vehet.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-099",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselvek",
    "question": "Mit jelent az, hogy edzéselv?",
    "answer": "Az **edzéselvek** a sporttudományos kutatások és gyakorlati tapasztalatok alapján megfogalmazott **általános érvényű törvényszerűségek és irányelvek**, amelyek a hatékony edzéstervezést és teljesítményfokozást vezérlik. Nem alkotnak lezárt rendszert, **szerves egységben**, egymással összehangoltan, mindig az adott sportágra, sportolóra és helyzetre adaptálva alkalmazandók.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-100",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselvek",
    "question": "Mit jelent a fokozatosság elve?",
    "answer": "A **fokozatosság (állandóan fokozódó terhelés) elve** kimondja, hogy a folyamatos fejlődéshez az edzésterhelést időről időre **kisebb lépésekben, biztonságosan növelni kell**, különben a szervezet alkalmazkodik és a terhelés küszöb alatti ingerré válik. Egyszerre lehetőleg csak egy terhelési összetevőt emeljünk, a következő sorrendben: 1) **heti edzésszám növelése**, 2) **edzésterjedelem növelése**, 3) **pihenők csökkentése**, 4) **edzésintenzitás növelése**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-101",
    "subjectId": "edzeselmelet",
    "topic": "Edzéselvek",
    "question": "Mit jelent a speciális terhelés elve?",
    "answer": "A **speciális terhelés (növekvő specializálódás és az edzéscél–terhelés összehangolása) elve** kimondja, hogy a szervezet alkalmazkodása mindig a terhelési inger jellegének megfelelő irányban zajlik. A terhelés összetevőit a sportág és a felkészülés konkrét céljához kell igazítani, mert az izmok, az oxigénfelvétel és a szívműködés a sportág-specifikus mozgásfolyamathoz alkalmazkodnak. Az alapképességek megszilárdulásával egyre nagyobb szerepet kap a magas szintű sportági technika és a sportág-specifikus képességek fejlesztése.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-102",
    "subjectId": "edzeselmelet",
    "topic": "Edzéselvek",
    "question": "Mit jelent a terhelés és pihenés szisztematikus váltakozásának alapelve?",
    "answer": "A **terhelés és pihenés elválaszthatatlan egységet** alkot, ami a **szuperkompenzáció** biológiai alapja. A terhelés az energiatartalékok kimerülése révén elfáradást okoz (ez az adaptáció fő ingere), ám maga az alkalmazkodás és az energiaraktárak magasabb szintre való feltöltése csak a **pihenő fázisban** zajlik le. A pihenőidőt az igénybevétel típusa, a mikrociklus terjedelme és a sportoló szubjektív érzései alapján kell beállítani, hogy a következő edzésre regenerált, feltöltött állapotban kerüljön sor.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-103",
    "subjectId": "edzeselmelet",
    "topic": "Edzéselvek",
    "question": "Mit jelent az egész életen át tartó sportolás alapelve?",
    "answer": "Az **egész életen át tartó sportolás (egész éves terhelés) elve** az amerikai szakirodalomban **„use or lose” („használd, vagy elveszíted”)** szabályként ismert: az emberi szervezet csak akkor működik és fejlődik optimálisan, ha folyamatosan, rendszeresen aktív. Az edzések hatására létrejövő **alkalmazkodási reakciók** csak rendszeres, az életkorhoz igazított terheléssel tarthatók fenn. A versenysport lezárása után a fokozatos átvezetéssel és szabadidős sporttevékenységgel őrizhető meg a testi-lelki egészség.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-104",
    "subjectId": "edzeselmelet",
    "topic": "Edzéselvek",
    "question": "Mit jelent az ösztönösség elve az edzésben?",
    "answer": "Az **ösztönösség elve** azt jelenti, hogy a tapasztalt, jó testtudattal rendelkező sportoló és edző képes felismerni és értelmezni a szervezet **szubjektív belső jelzéseit** (pl. fáradtság, kipihentség, izomfeszülés, terhelhetőség, motiváció). A megtervezett edzésprogramot ezen visszajelzések és a gyakorlati tapasztalatok alapján rugalmasan finomhangoljuk, hogy a terhelés és a regeneráció optimális összhangban maradjon. Alkalmazása kellő edzésmúltat és magas szintű önismeretet feltételez.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-105",
    "subjectId": "edzeselmelet",
    "topic": "Edzéselvek",
    "question": "Mit jelent a megfelelő igénybevétel alapelve?",
    "answer": "A **megfelelő igénybevétel (hatékony terhelési inger) elve** kimondja, hogy az edzésingernek el kell érnie egy adott **intenzitásküszöböt** ahhoz, hogy alkalmazkodási folyamatot váltson ki. A **küszöb alatti inger** hatástalan, a **küszöb feletti gyenge inger** a működési szintet emeli, a **küszöb feletti erős inger** fiziológiás és anatómiai változásokat hoz létre, míg a **túlságosan erős inger** funkciókárosodást (sérülést) okoz. A terhelést mindig az egyén aktuális teljesítőképességéhez kell igazítani (pl. aerob edzésnél legalább a szív-keringési kapacitás 50%-a, erő-állóképességnél az 1 RM 50–60%-a).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-106",
    "subjectId": "edzeselmelet",
    "topic": "Edzéselvek",
    "question": "Mit jelent a ciklusalakítás alapelve?",
    "answer": "A **ciklusalakítás (periodizáció és ciklikusság) alapelve** abból indul ki, hogy egy sportoló nem képes egész évben csúcsteljesítményt nyújtani, mert a maximális forma fenntartásának ideje behatárolt. Az edzésévet az aktuális edzéscéloknak megfelelő szakaszokra (**periódusokra**) és egymásra épülő **terhelési ciklusokra** (makro-, mezo-, mikrociklus) osztjuk, tervezve a fejlesztés, a szinten tartás és a regeneráció váltakozását. Ez teszi lehetővé a **formaidőzítést**, a **túledzettség** elkerülését és a magasabb teljesítmény elérését.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-107",
    "subjectId": "edzeselmelet",
    "topic": "Edzéselvek",
    "question": "Mit jelent az állandóan fokozódó terhelés elve?",
    "answer": "Ha a terhelési inger hosszú időn át változatlan marad, a szervezet alkalmazkodik hozzá, így az **küszöb alatti ingerré** válik, és a teljesítmény nem növekszik tovább. Ezért a terhelést időközönként emelni kell – biztonságosan **fokozatosan** vagy jó alapedzettségnél körültekintően **ugrásszerűen**. Fokozatos emeléskor egyszerre csak egy összetevőt célszerű növelni, a következő sorrendben: **heti edzésszám növelése → edzésterjedelem növelése → pihenők csökkentése → intenzitás növelése**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-108",
    "subjectId": "edzeselmelet",
    "topic": "Edzéselvek",
    "question": "Mit jelent a terhelés változtatásának elve?",
    "answer": "A tartalmukban változatlan, **monoton terhelések** egy idő után csak szinten tartásra elegendők, **teljesítménygát** kialakulásához, sőt paraszimpatikus hatású (**addisonoid**) túledzettséghez vezethetnek. A monotónia célorientált **variációval** törhető meg: az intenzitás és terjedelem módosításával, a végrehajtás dinamikájának vagy a pihenőidőnek a változtatásával, a gyakorlatok cseréjével, illetve új **edzéseszközök** alkalmazásával. A változtatásoknak azonban mindig a sportág jellegén és az eredeti edzéscél keretein belül kell maradniuk.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-109",
    "subjectId": "edzeselmelet",
    "topic": "Edzéselvek",
    "question": "Mit jelent az ismétlés és folyamatosság elve?",
    "answer": "Az optimális edzettségi állapot kialakulásához a terhelés **többszöri és rendszeres ismétlésére** van szükség, amely beindítja a szervezet alkalmazkodási láncolatát. Az adaptáció akkor tekinthető befejezettnek, ha a **központi idegrendszer** is alkalmazkodik a magasabb igénybevételhez, ami maga után vonja a légző-, keringési, anyagcsere-, hormon-, mozgató- és immunrendszer átalakulását. Kézzelfogható változásokhoz legalább **4–6 hét** rendszeres edzés (egy **mezociklus**) szükséges, a hosszú távú fejlődés pedig e ciklusok ismétlésével érhető el.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-110",
    "subjectId": "edzeselmelet",
    "topic": "Edzéselvek",
    "question": "Mit jelent az optimális edzésráfordítás elve?",
    "answer": "Az egyes kondicionális képességek fejleszthetősége örökletesen korlátozott (**genetikai potenciál**), ezért határtalan fejlődés nem lehetséges. Az **optimális edzésráfordítás** szabálya szerint **20% edzésráfordítással** elérhető a személyes teljesítőképesség **80%-a**, míg a maradék 20% megszerzéséhez az edzésre fordított időt és energiát nagymértékben meg kell növelni. A 80% feletti csúcsteljesítmény elérése ezért a **versenysportban** lényeges, míg a **szabadidősportban** az egészségmegőrzés és az általános kondíció a fő cél.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-111",
    "subjectId": "edzeselmelet",
    "topic": "Edzéselvek",
    "question": "Mit jelent a pillanatnyi forma figyelembe vételének elve?",
    "answer": "Az előre megtervezett edzésterhelést szükség esetén mindig az edzést végző személy **aktuális (pillanatnyi) teljesítményszintjéhez** kell igazítani. Váratlan hatások – például betegség, lelki trauma, izgalom, környezetváltozás, elégtelen étrend vagy pihenés – átmenetileg vagy hosszabb időre visszavethetik a teljesítményt. Ilyenkor a terhelést módosítani kell (pl. az **intenzitás** vagy az **időtartam** csökkentésével) a túlterhelés és a sérülések elkerülése érdekében.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-112",
    "subjectId": "edzeselmelet",
    "topic": "Teljesítmény",
    "question": "Melyek a sportteljesítmény összetevői?",
    "answer": "Nádori László meghatározása szerint a sportteljesítmény elemzésében két alapvető, edzéssel befolyásolható összetevőt különböztetünk meg: a sportoló **teljesítőképességét** és **teljesítőkészségét**. A teljesítőképesség egy képzési (tanulási-tanítási), a teljesítőkészség pedig egy nevelési folyamat eredménye. A két összetevő kölcsönös összefüggésben hat, és a csúcsteljesítményhez mindkettő magas színvonala szükséges.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-113",
    "subjectId": "edzeselmelet",
    "topic": "Teljesítmény",
    "question": "Mit jelent a teljesítő képesség?",
    "answer": "Nádori meghatározása szerint **teljesítőképességen** a sportoló **fizikai képességeit** (erő, mozgásgyorsaság, állóképesség, hajlékonyság stb.), a sportág **technikájában és taktikájában** nyújtott teljesítményét, továbbá egyéb ismereteit, értelmi képességeit és ezek együttesét értjük. Egy hosszabb-rövidebb **képzési (tanulási-tanítási) folyamat** eredményeként alakul ki, de jelentősen befolyásolják a **genetikai adottságok** és a környezeti-szociális körülmények is.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-114",
    "subjectId": "edzeselmelet",
    "topic": "Teljesítmény",
    "question": "Mit jelent a teljesítő készség?",
    "answer": "Nádori meghatározása szerint a sportoló **teljesítőkészsége** az edzőjéhez, sportágához, környezetéhez és életrendjéhez való viszonyát (pl. hozzáállás, motiváció, elkötelezettség, fegyelem) tükrözi. A teljesítőkészség egy **nevelési folyamat** eredménye, amelyet a családból „hozott minták” (erkölcsi-etikai alapelvek, beállítódások) is nagymértékben meghatároznak. A csúcsteljesítmény eléréséhez a magas teljesítőképesség mellett elengedhetetlen a magas fokú teljesítőkészség is.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-115",
    "subjectId": "edzeselmelet",
    "topic": "Edzéseszközök",
    "question": "Mit jelent az, hogy edzéseszköz?",
    "answer": "Nádori meghatározása szerint **edzéseszköznek** nevezzük a sportoló teljesítményének fokozásában és megtartásában szerepet játszó **testgyakorlatokat**, versenyeket, ismereteket, **ellenőrző próbákat**, teszteket, **segédeszközöket** és a **természet erőit**, erőforrásait. A hagyományos sportszerek és edzőberendezések mellett tehát ide tartoznak a mentális technikák, a mérőműszerek, a tudományos információk, sőt illegális edzéseszközként a dopping is.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-116",
    "subjectId": "edzeselmelet",
    "topic": "Edzéseszközök",
    "question": "Melyek az edzéseszközök?",
    "answer": "Nádori rendszerezése alapján az edzéseszközök fő csoportjai: 1) **testgyakorlatok**, **versenyek** és **ismeretek** (technikai, taktikai, egészségügyi); 2) **ellenőrző próbák**, tesztek és értékelési eljárások; 3) **segédeszközök** és berendezések (pl. szőnyeg, bábu, súlyzó, gumikötél, mérőműszerek: pulzusmérő óra, GPS, radar); 4) a **természet erői** (időjárási, klimatikus és magaslati hatások) és a **mentális felkészülés** eszközei (pl. autogén tréning, relaxáció).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-117",
    "subjectId": "edzeselmelet",
    "topic": "Edzéseszközök",
    "question": "Melyek a természet erői amelyek a sportedzésben alkalmazhatóak?",
    "answer": "A sportedzésben teljesítményfokozó és alkalmazkodást serkentő edzéseszközként alkalmazható **természeti erők**: a **hideg**, a **meleg**, a **szembeszél**, a **nagy páratartalom**, a változatos **terepviszonyok**, a levegő, a víz és a napfény hatásai, valamint a **magaslati edzőtáborozás** speciális környezeti feltételei. Tudatos alkalmazásuk fokozza a szervezet alkalmazkodóképességét és segíti a versenyhelyszín klimatikus körülményeire való felkészülést.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-118",
    "subjectId": "edzeselmelet",
    "topic": "Edzéseszközök",
    "question": "Milyen fajtái vannak a testgyakorlatoknak?",
    "answer": "A **testgyakorlatokat** céljuk alapján **általános képző (sokoldalú)** és **speciális (sportág-specifikus)** – ezen belül előkészítő/rávezető, képességfejlesztő és versenygyakorlatok – csoportjára bonthatjuk. Mozgásszerkezetük szerint **ciklikus**, **egyszeri aciklikus** és **összetett aciklikus** gyakorlatokat, az ellenállás jellege szerint pedig **saját testsúlyos szabadgyakorlatokat** és **külső ellenállással** (szerekkel, gépekkel, társsal) végzett gyakorlatokat különböztetünk meg.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-119",
    "subjectId": "edzeselmelet",
    "topic": "Versenyzés",
    "question": "Milyen versenyfeladatokat ismersz?",
    "answer": "A versenyek fajtái eltérő versenyfeladatokat szolgálnak: a **versenyszerű edzések (edzőmérkőzések)** a felkészülés ellenőrzését és a képességek komplex alkalmazását, a **felkészülési versenyek** egy kijelölt technikai-taktikai feladat teljesítését vagy a sportforma ellenőrzését célozzák. A **fő versenyek** feladata a pontszerzés, szintteljesítés vagy válogatás, a **célversenyeké** az éves csúcsformában elérhető legjobb eredmény, míg az **egyéb versenyek** közé a formaellenőrző, felmérő, osztályozó, pénzdíjas, emlékversenyek és barátságos mérkőzések tartoznak.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-120",
    "subjectId": "edzeselmelet",
    "topic": "Edzéseszközök",
    "question": "Milyen teljesítményfokozó pszichológia eszközöket ismersz?",
    "answer": "A teljesítményfokozó mentális és pszichológiai eszközök közé tartozik az **autogén tréning**, a **relaxáció**, a **figyelemfókuszálási technikák** és a **koncentrációs (mentális/fejben végzett) gyakorlás** a helyes mozgásminták megerősítésére. Emellett fontos eszköz a **pozitív megerősítést** szolgáló pszichoterápiás gyakorlás, a **légzőgyakorlatok**, a rajtlázat oldó figyelemelterelő rituálék, valamint az edző támogató kommunikációja és szükség esetén a **sportpszichológus** közreműködése.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-121",
    "subjectId": "edzeselmelet",
    "topic": "Diagnosztika és prognosztika",
    "question": "Milyen teljesítményellenőrző módszereket ismersz?",
    "answer": "Az edzettség- és teljesítménydiagnosztikai eljárások négy fő csoportja: 1) **motorikus próbák** (kondicionális és koordinációs képességek, sportági technika felmérése); 2) **sportorvosi tesztek** (a keringési, légzési, izomrendszer és az anyagcsere élettani teljesítőképességének meghatározása); 3) **pszichológiai tesztek** (intelligencia, személyiség, gondolkodásmód, szenzomotorikus teljesítmény, pl. reakcióidő); 4) **versenyteljesítmény-megfigyelések** (mérkőzésen, téthelyzetben nyújtott teljesítmény elemzése).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-122",
    "subjectId": "edzeselmelet",
    "topic": "Edzéseszközök",
    "question": "Mit jelent a magaslati edzés fogalma?",
    "answer": "A **magaslati edzés** a természet erőit hasznosító speciális edzéseszköz, amely során a sportoló tengerszint feletti magasabb (jellemzően 1800–2500 m körüli) környezetben, alacsonyabb parciális oxigénnyomás mellett készül. A ritkább levegő okozta enyhe oxigénhiány fokozott **vörösvértest- és hemoglobintermelésre** (természetes eritropoetin-hatás) készteti a szervezetet. A tengerszintre visszatérve ez növeli a vér oxigénszállító kapacitását és javítja az **aerob állóképességi teljesítményt**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-123",
    "subjectId": "edzeselmelet",
    "topic": "Edzésfeladatok",
    "question": "Milyen edzésfeladatokat tudnál felsorolni?",
    "answer": "A komplex edzői munka öt fő **edzésfeladata**: 1) **fizikai és pszichikai terhelések** útján történő fejlesztés (erő, állóképesség, hajlékonyság, koncentráció, fáradtság- és monotonitástűrés); 2) a sportágra jellemző **mozgástechnika és taktika** oktatása; 3) **szellemi (értelmi) nevelés** (edzéselvek, élettani ismeretek, önálló döntéshozatal); 4) **személyiségformálás** (etika, sportszerűség, önuralom, csapatszellem); 5) a **sportolást támogató életmód és életszemlélet** kialakítása (táplálkozás, pihenés, stresszoldás, káros szokások kerülése).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-124",
    "subjectId": "edzeselmelet",
    "topic": "Diagnosztika és prognosztika",
    "question": "Mit jelent a sportban a diagnosztika (állapotfelmérés) kifejezés?",
    "answer": "A **diagnosztika (állapotfelmérés)** a sportoló aktuális edzettségi szintjének, egészségi, fizikai, élettani, technikai és pszichikai állapotának, valamint a felkészülést befolyásoló környezeti tényezőknek a rendszeres, méréseken alapuló feltárása. Eszközei a motorikus próbák, sportorvosi és pszichológiai tesztek, valamint a versenymegfigyelések. A diagnosztika a **tényekre és adatokra épülő edzéstervezés** alapja.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-125",
    "subjectId": "edzeselmelet",
    "topic": "Diagnosztika és prognosztika",
    "question": "Mit jelent a sportban a prognosztika (előrejelzés) kifejezés?",
    "answer": "A **prognosztika (előrejelzés)** a diagnosztikai vizsgálatok, a genetikai adottságok (pl. várható testmagasság, csont- és izomtömeg aránya, erősíthetőség, aerob kapacitás fejleszthetősége) és az edzésdokumentáció alapján végzett szakmai becslés a sportoló várható fejlődésére és teljesítményhatáraira. Kiemelt szerepe van a gyermekkori **sportágválasztásban**, a tehetségkiválasztásban (ideális esetben 9–10 éves korban) és a távlati **edzéstervezésben**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-126",
    "subjectId": "edzeselmelet",
    "topic": "Edzésszervezés",
    "question": "Mit jelent a sportban az edzésszervezés?",
    "answer": "Az **edzésszervezés** a sportedzések és a teljes felkészülési folyamat tervszerű megtervezése, előkészítése, irányítása és lebonyolítása a kijelölt edzéscélok hatékony elérése érdekében. Magában foglalja az időbeosztás, a helyszín, a **szerek és edzéseszközök**, a csoportbeosztás, a balesetbiztonság, valamint az edzésciklusok és az edzésegységek (bemelegítés, fő rész, levezetés) összehangolását, továbbá az **edzésdokumentáció** (edzésnapló, jegyzőkönyvek) vezetését.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-127",
    "subjectId": "edzeselmelet",
    "topic": "Izomtevékenység",
    "question": "Mik határozzák meg az izomtevékenység minőségét?",
    "answer": "A kondicionális képességeket alapvetően befolyásoló **izomtevékenység minőségét** három élettani tényező határozza meg: 1) a **kontraktilitás** (elsősorban az erő nagyságát befolyásolja), 2) az izmok **anyagcseréje** (elsősorban az állóképességet határozza meg), valamint 3) az **idegimpulzus-felvétel és -leadás** sebessége (elsősorban a gyorsaságot szabja meg). Egy adott fejlettségi szinten túl az egyik funkció túlzott előtérbe helyezése korlátozza a másik kettő fejlődését (**Hill-tétel**).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-128",
    "subjectId": "edzeselmelet",
    "topic": "Izomtevékenység",
    "question": "Mit jelent az izom kontraktilitása?",
    "answer": "Az izom **kontraktilitása** (összehúzódóképessége) az izomszövet azon szerkezeti és működési jellemzőit foglalja magában, amelyek az izom-összehúzódás erejét meghatározzák. Elsősorban a **lassú és gyors izomrostok arányától**, az **izomrostok számától** és az izom **keresztmetszetétől** függ. A kondicionális képességek közül az **erő** nagysága függ elsősorban a kontraktilitási tényezőktől.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-129",
    "subjectId": "edzeselmelet",
    "topic": "Izomtevékenység",
    "question": "Mit jelent az izmok anyagcseréje?",
    "answer": "Az **izmok anyagcseréje** az izommunka során zajló **energianyerési folyamatok** összességét és minőségét jelenti. Az izom energianyerése a terhelés jellegétől függően három úton valósulhat meg: **aerob** (oxidatív), **anaerob laktacid** (tejsavképződéssel járó) vagy **anaerob alaktacid** (ATP–CP alapú) módon. A kondicionális képességek közül elsősorban az **állóképesség** függ az izom-anyagcsere minőségétől.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-130",
    "subjectId": "edzeselmelet",
    "topic": "Izomtevékenység",
    "question": "Mit jelenet az izmok ideg-impulzus leadási képessége?",
    "answer": "Az izmok **idegimpulzus-felvételi és -leadási képessége** a gerincvelőn keresztül az agyból az izmokhoz érkező, illetve onnan az agyba visszafutó ingerek **terjedési sebességét** és az ingerületátvitel hatékonyságát jelenti. Az izom-összehúzódás nagyságát és gyorsaságát döntően meghatározza a gerincvelő elülső szarvából érkező ingerület jellege és erőssége. A kondicionális képességek közül elsősorban a **gyorsaság** függ az idegimpulzusok terjedési sebességétől.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-131",
    "subjectId": "edzeselmelet",
    "topic": "Kondicionális képességek",
    "question": "Mit jelent a kondíció kifejezés?",
    "answer": "A **kondíció** a sportoló vagy szabadidő-sportoló aktuális fizikai teljesítőképességének, teherbírásának és edzettségi állapotának összefoglaló megnevezése. Alapját a **kondicionális képességek** (állóképesség, erő, gyorsaság) fejlettsége és az ezeket biztosító szervrendszerek (anyagcsere, keringési-légzési, mozgató- és idegrendszer) működési színvonala adja. Tervszerű, rendszeres edzésmunkával fejleszthető és tartható fenn.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-132",
    "subjectId": "edzeselmelet",
    "topic": "Kondicionális képességek",
    "question": "Melyek a kondícionális képességek?",
    "answer": "Nádori László meghatározása szerint a **kondicionális képességek** a sportteljesítmény feltételeként szereplő testi képességek azon csoportja, amelybe elsősorban az **állóképesség**, az **erő** és a **gyorsaság** tartozik. (Az **ízületi mozgékonyságot/hajlékonyságot** egyes szerzők szintén ide sorolják, de a szakirodalom nagy része önálló motoros képességként tartja számon.) A gyakorlatban többnyire kombinált formában (pl. erő-állóképesség, gyorserő, gyorsasági állóképesség) jelennek meg.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-133",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség",
    "question": "Mit jelent az állóképesség fogalma?",
    "answer": "Nádori definíciója szerint „a szervezet **fáradással szembeni ellenálló képességét** hosszan tartó sportbeli erőkifejtések során **állóképességnek** nevezzük”. A jó állóképességű sportolót gazdaságos mozgásvégrehajtás, jó technika és koordináció, az intenzitás állandó szinten tartása, jó monotonitástűrés, a keringési és légzési rendszer magas szintű működése, gyors anyagcsere és gyors regeneráció jellemzi.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-134",
    "subjectId": "edzeselmelet",
    "topic": "Erő",
    "question": "Mit jelent az erő fogalma a sportban?",
    "answer": "Nádori meghatározása szerint „**izomerőn** a **külső erők** és a mozgás közben fellépő **belső erők**, ellenállások legyőzésének képességét értjük az izomzat aktív erőkifejtésének (**rövidülés és feszültségnövekedés**) segítségével”. Az erőkifejtés nagyságát a gerincvelő elülső szarvából érkező **ingerület** jellege és erőssége, valamint az **izom tömege** (rostösszetétel, rostszám, keresztmetszet) és hosszváltozása határozza meg.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-135",
    "subjectId": "edzeselmelet",
    "topic": "Gyorsaság",
    "question": "Mit jelent a gyorsaság fogalma a sportban?",
    "answer": "A **gyorsaság** adott feltételek mellett történő **nagy sebességű mozgásvégrehajtást** jelent, amely elsősorban az **idegrendszeri szabályozó folyamatok** függvénye. Általánosságban önmagában nem értelmezhető pontosan, mindig valamilyen konkrét összefüggésben (pl. gyorserő, gyorsasági állóképesség, reakciógyorsaság) definiáljuk. Felnőtt sportolóknál a gyorsaságot a gyakorlással automatizált **dinamikus sztereotípiák** biztosítják.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-136",
    "subjectId": "edzeselmelet",
    "topic": "Hajlékonyság",
    "question": "Mit jelent a hajlékonyság fogalma a sportban?",
    "answer": "Nádori szerint a **hajlékony** sportoló a mozgásait viszonylag **nagy mozgáskiterjedéssel (amplitúdóval)** képes végrehajtani, amire a laza ízület a legjellemzőbb. A hajlékonyság (**ízületi mozgékonyság**) tehát a sportmozgásokban szerepet játszó ízületek mozgáskiterjedésével mérhető, **mértékegysége a szögfok**. Megkülönböztetünk **aktív** (saját izomerővel) és **passzív** (külső erővel, társsal létrehozott) hajlékonyságot.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-137",
    "subjectId": "edzeselmelet",
    "topic": "Koordináció",
    "question": "Mit jelent a koordináció fogalma a sportban?",
    "answer": "Nádori definíciója szerint a **koordináció (ügyesség)** olyan összetett képesség, amely lehetővé teszi a sportmozgások és feladatok **gyors, célszerű megoldását**, különösen a mozgásszabályozó, alkalmazkodó-, átállító- és mozgástanulási képesség révén. Működési szintje elsősorban az **érzékszervek** és a **központi idegrendszer** közötti szabályozási folyamatok összehangoltságától függ. Jellemzője a gazdaságos mozgásvégrehajtás, a gyors tanulás és hibajavítás, valamint a gyors helyzetfelismerés.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-138",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség fajtái",
    "question": "Melyek az állóképesség fajtái?",
    "answer": "Az állóképességet négy fő szempont szerint osztályozzuk: 1) **anyagcsere szerint**: **aerob** és **anaerob** (laktacid, alaktacid); 2) az **igénybe vett izomtömeg alapján**: **lokális** (<15%, azaz <1/7) és **általános** (>15%); 3) **időtartam szerint**: **rövidtávú** (45 mp–2 perc), **középtávú** (2–9 perc) és **hosszútávú** (15–30 perc felett); 4) **más képességekhez való viszonya alapján**: **alap-állóképesség**, **erő-állóképesség** és **gyorsasági állóképesség** (valamint sportági szempontból általános és speciális állóképesség).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-139",
    "subjectId": "edzeselmelet",
    "topic": "Erő fajtái",
    "question": "Melyek az erő fajtái?",
    "answer": "Az erőt többféle szempont szerint csoportosítjuk: 1) **más kondicionális képességekhez viszonyítva**: **maximális erő**, **gyorserő** (explozív erő) és **erő-állóképesség**; 2) **testtömeghez viszonyítva**: **abszolút** és **relatív erő**; 3) az **izommunka/elmozdulás módja szerint**: **statikus** (izometriás), **dinamikus** (anizometriás koncentrikus és excentrikus) és **reaktív (pliometrikus) erő**; 4) az **igénybe vett izomtömeg alapján**: **lokális** (<1/7) és **általános** (>1/7) erő.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-140",
    "subjectId": "edzeselmelet",
    "topic": "Gyorsaság fajtái",
    "question": "Melyek a gyorsaság fajtái?",
    "answer": "A gyorsaság fő fajtái, megjelenési formái: 1) **gyorsulási (felgyorsulási) képesség**; 2) **lokomotorikus (helyzetváltoztató) gyorsaság**; 3) **maximális gyorsaság**; 4) **mozdulatgyorsaság**; 5) **akció- vagy reakciógyorsaság (helyzetgyorsaság)**. Más sportképességekkel való összefonódása alapján megkülönböztetjük a **gyorsasági állóképességet**, a **gyorserőt** és a **gyorsasági koordinációt** is.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-141",
    "subjectId": "edzeselmelet",
    "topic": "Koordináció",
    "question": "Melyek a koordináció összetevői?",
    "answer": "A koordinációs képességek fő kategóriái (összetevői): **egyensúlyozó képesség** (statikus és dinamikus), **térbeli tájékozódó képesség**, **mozgásérzékelés (kinesztézis)**, **reakcióképesség**, **ritmusképesség**, **gyorsasági koordináció** és **állóképességi koordináció**. Ezek összehangolt működése biztosítja a sportmozgások pontos, gazdaságos és szituációhoz alkalmazkodó végrehajtását.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-142",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség fajtái",
    "question": "Mi az, hogy általános állóképesség?",
    "answer": "**Általános állóképességről** akkor beszélünk, ha a mozgás során az összes vázizomzat **15%-ánál (1/7-ed részénél) nagyobb** izomtömeg vesz részt a munkavégzésben. Teljesítményét dinamikus erőkifejtésnél elsősorban a **kardiopulmonális (keringési és légzési) rendszer kapacitása**, az **anyagcsere** és a sportág-specifikus koordináció határozza meg. (Sportágtól független, sok izomcsoportot megmozgató formája az **alap-állóképesség**.)",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-143",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség fajtái",
    "question": "Mi az, hogy speciális állóképesség?",
    "answer": "A **speciális állóképesség** egy adott sportág vagy versenyszám jellegzetes mozgásszerkezetéhez, terhelési intenzitásához, időtartamához és anyagcseréjéhez alkalmazkodott fáradással szembeni ellenálló képesség (pl. a hosszútávfutó, a sífutó, az úszó vagy a kerékpáros sajátos állóképessége). Az általános (alap-) állóképességre épül, és a **növekvő specializálódás** során, sportág-specifikus terhelésekkel és **verseny- (ellenőrző) módszerrel** (verseny-állóképesség) fejlesztjük.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-144",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség fajtái",
    "question": "Mit jelenet az erőállóképeség?",
    "answer": "Az **erő-állóképesség** a szervezet fáradással szembeni ellenálló képessége a **hosszan tartó, viszonylag nagy erőkifejtések** során. Kiemelt jelentősége van a nagy ellenállást igénylő aciklikus sportágakban (pl. küzdősportok, szertorna), a középtávú (pl. 1500 m síkfutás, 400 m vegyes úszás) és a hosszútávú sportágakban (pl. evezés, országúti kerékpározás). Fejlesztése jellemzően **15 feletti ismétlésszámmal** és az 1 RM kb. 50–60%-a körüli terheléssel történik.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-145",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség fajtái",
    "question": "Mit jelenet a gyorsasági állóképesség?",
    "answer": "A **gyorsasági állóképesség** a fáradással szemben fellépő ellenálló képesség **nagy sebességű mozgások vagy mozdulatok többször ismételt** végrehajtása során. Elsősorban a rövid időtartamú, ciklikus sportágakban (pl. 200 m síkfutás) van nagy jelentősége, fejlesztésére pedig az **ismétléses módszer** a legalkalmasabb. Teljesítménycsökkenésében az anyagcsere-folyamatok mellett az **idegrendszer elfáradása** is fontos szerepet játszik.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-146",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség fajtái",
    "question": "Mi az, hogy lokális állóképesség?",
    "answer": "**Lokális (helyi) állóképességről** akkor beszélünk, ha a mozgáshoz az összes vázizomzat **kb. 15%-ánál (1/7-ed részénél) kevesebb** izom összehúzódása szükséges. Mivel az érintett izmok többlet-oxigénigénye csekély, a kardiopulmonális rendszert nem terheli jelentősen, így a teljesítményt az izom helyi adottságai – a **hajszálérhálózat**, a **mioglobin-mennyiség**, az **enzimállomány**, valamint a helyi **foszfát- és glikogénraktárak** nagysága – határozzák meg.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-147",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség fajtái",
    "question": "Mit jelent az aerob állóképesség?",
    "answer": "**Aerob állóképességi** terhelés közben az izmoknak **elegendő oxigén** áll rendelkezésre a glikogén és főként a **zsírsavak oxidatív** (mitokondriális) lebontásához, amely szén-dioxid és víz keletkezésével jár, teljesítménycsökkentő tejsav nélkül. Az **oxigén steady-state** (egyensúlyi) állapotban az oxigénfelvétel és -felhasználás egyensúlyban van, így ez az energianyerési mód alacsony vagy közepes intenzitáson órákon át fenntartható (kb. 15–20 perc elteltével lép teljes mértékben működésbe).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-148",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség fajtái",
    "question": "Mit jelent az anaerob állóképesség?",
    "answer": "**Anaerob állóképességi** terhelésnél a munka intenzitása meghaladja a keringési rendszer oxigénszállító kapacitását, ezért a szervezet **oxigénhiányos (anaerob)** üzemmódra vált. Két formája az **anaerob alaktacid** (ATP–CP alapú, tejsavmentes, 10–15 mp-es maximális munka) és az **anaerob laktacid** (szénhidrátbontásból nyert energia, **tejsav/laktát** felhalmozódásával, amely csak néhány percig tartható fenn, mielőtt az erős fáradás intenzitáscsökkenésre kényszerít).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-149",
    "subjectId": "edzeselmelet",
    "topic": "Erő fajtái",
    "question": "Mit jelent a maximál erő?",
    "answer": "A **maximális erő** az az izomerő, amelyet az izom az aktuális edzettségi állapottól függően a **lehető legnagyobb számú izomrost egyidejű összehúzódása** révén képes kifejteni. Nagy ellenállások gyors vagy tartós legyőzéséhez szükséges, ezért fejlesztésére olyan gyakorlatok alkalmasak, ahol az izomfeszülés mértéke és időtartama maximális (az 1 RM **90–100%-a**, **1–3 ismétlésszám**, hosszú pihenőidő).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-150",
    "subjectId": "edzeselmelet",
    "topic": "Erő fajtái",
    "question": "Mit jelent a relítav erő?",
    "answer": "**Relatív erőről** beszélünk, ha az erőkifejtés nagyságát a sportoló **testtömegéhez viszonyítjuk** (felemelt súly / testtömeg, pl. 150 kg / 80 kg = 1,875 kg relatív erő). Elsősorban a **súlycsoportos sportágakban** és a saját testsúly legyőzését igénylő sportokban fontos. A testtömeg növekedésével a relatív erő rohamosan csökken, tehát a kisebb testsúlyú sportoló egységnyi testtömegre vetítve nagyobb erőkifejtésre képes nagyobb tömegű társánál.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-151",
    "subjectId": "edzeselmelet",
    "topic": "Izommunka típusai",
    "question": "Mit jelent a statikus erő?",
    "answer": "A **statikus erő (statikus erőkifejtés)** olyan izommunka, amely során **nem történik elmozdulás** az érintett ízületben, és az izom hossza nem változik (**izometriás izommunka**). Ilyenkor a külső ellenállás és a belső izomerő megegyezik: az eredési és tapadási pontok nem közelednek és nem távolodnak, de az **izomtónus (izomfeszülés)** növelésével az izom megtartja a súlyt, a pozíciót vagy az ízületi szöget.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-152",
    "subjectId": "edzeselmelet",
    "topic": "Gyorsaság fajtái",
    "question": "Mit jelent a lokomotorikus gyorsaság?",
    "answer": "A **lokomotorikus (helyzetváltoztató) gyorsaság** a **ciklikus mozgásokban** az egész testtel történő, lehető **legnagyobb sebességű előrehaladást** jelenti (amelyhez előbb a gyorsulási képesség révén kell elérni a csúcssebességet). Kiemelt szerepe van az atlétikai futószámokban, úszásban, kajak-kenuban és országúti kerékpározásban, ahol a teljesítmény a megtett úttal, az eltelt idővel és a mozgásfrekvenciával áll szoros összefüggésben.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-153",
    "subjectId": "edzeselmelet",
    "topic": "Gyorsaság fajtái",
    "question": "Mit jelent a reakciógyorsaság?",
    "answer": "Az **akció- vagy reakciógyorsaság (helyzetgyorsaság)** a változó, váratlan helyzetekben és meghatározott jelekre történő **gyors döntési és célszerű válaszadási képességet** jelenti. Elsősorban a központi idegrendszer ingerfeldolgozási sebességétől, a pihentségi állapottól és a gyakorlással kialakított **dinamikus sztereotípiáktól** függ. Különösen jelentős a rajtoknál, küzdősportokban és a labdajátékokban.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-154",
    "subjectId": "edzeselmelet",
    "topic": "Gyorsaság fajtái",
    "question": "Mit jelent a mozdulatgyorsaság?",
    "answer": "A **mozdulatgyorsaság** a test valamely részének – elsősorban a **végtagoknak** – meghatározott céllal történő **nagy sebességű mozgatása**. Míg a lokomotorikus és maximális gyorsaság az egész test haladására vonatkozik, addig a mozdulatgyorsaság célja egyes testpontok vagy sportszerek nagy sebességre való gyorsítása (pl. atlétikai dobószámok, szertorna lólengés, RSG szalaggyakorlat, küzdősportok ütései és rúgásai).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-155",
    "subjectId": "edzeselmelet",
    "topic": "Gyorsaság fajtái",
    "question": "Mit jelent a gyorsulási képesség?",
    "answer": "Nádori definíciója szerint a **gyorsulási (felgyorsulási) képesség** azt jelenti, amikor „**nyugalomból vagy viszonylag lassú mozgásból** olyan hosszan tartó, magas iramba váltunk át, amely **maximális sebességet** eredményez”. Meghatározó jelentősége van az atlétikai sprintszámokban és a labdajátékok többségében, ahol a játékidő során folyamatos a megindulás, a gyorsítás és a lassítás.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-156",
    "subjectId": "edzeselmelet",
    "topic": "Gyorsaság fajtái",
    "question": "Mit jelenet a maximális gyorsaság?",
    "answer": "A **maximális gyorsaság** a **lokomotorikus (helyzetváltoztató) mozgások** végrehajtása során elért **legnagyobb sebességet** jelenti. Elérését a gyorsulási képesség alapozza meg, és rövid ideig (az anaerob alaktacid energianyerés és az idegrendszeri frissesség korlátai között) tartható fenn. Szerepe az atlétikai sprint- és ugrószámokban, valamint a nagypályás labdajátékokban különösen jelentős.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-157",
    "subjectId": "edzeselmelet",
    "topic": "Mozgásszerkezet",
    "question": "Mit jelent a mozgásdinamika?",
    "answer": "A **mozgásdinamika** a mozgásszerkezet egyik alapvető összetevője (a térbeliség és az időbeliség mellett). Az **izom által kifejtett belső erő**, a **külső ellenállások hatóereje** (pl. gravitáció, súrlódás, sportszer, ellenfél) és ezek kölcsönhatásának összességét jelenti a mozgás létrehozásában és befolyásolásában. Meghatározza a mozgásvégrehajtás erőközlésének ritmusát, hatékonyságát és gazdaságosságát.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-158",
    "subjectId": "edzeselmelet",
    "topic": "Mozgásszerkezet",
    "question": "Mit jelent a sportban a lendület?",
    "answer": "A **lendület** a mozgó test vagy testrész tömegének és sebességének szorzataként jelentkező, a mozgás során átadható erő- és mozgási impulzus, amely segíti a külső ellenállások legyőzését, az elrugaszkodást vagy a mozgáskiterjedés növelését. A pontos mozgásvégrehajtáshoz a **mozgásérzékelés** révén a megfelelő pillanatban és irányban kell közölni a lendületet (pl. dobások, ugrások, reaktív előlendületek). A túlzott vagy hibás irányú lendület azonban végrehajtási hibához és sérüléshez vezethet.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-159",
    "subjectId": "edzeselmelet",
    "topic": "Koordináció",
    "question": "Mit jelent az egyensúlyozó képesség?",
    "answer": "Az **egyensúlyozó képesség** a belső fül **félkörös ívjárataiból** (a jegyzet megjelölésében a belső fül egyensúlyérzékelő szervéből) és az **izomorsókból** (feszülés-érzékelők) érkező jelzések megfelelő feldolgozása a központi idegrendszerben. Két formája a testhelyzet rögzített stabilizálását biztosító **statikus egyensúlyozó képesség**, valamint a mozgás közbeni folyamatos egyensúlymegtartást lehetővé tevő **dinamikus egyensúlyozó képesség**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-160",
    "subjectId": "edzeselmelet",
    "topic": "Koordináció",
    "question": "Mit jelent térbeli tájékozódó képesség?",
    "answer": "A **térbeli tájékozódó képesség** a test és a testrészek **térbeli elhelyezkedésének**, mozgásirányának és a környezethez (talajhoz, szerhez, társakhoz, ellenfelekhez) viszonyított helyzetének **helyes megítélése (külső érzékelés)**. Kulcsfontosságú koordinációs képesség mind az akrobatikus és technikai sportágakban (pl. torna, műugrás), mind a változó szituációjú labdajátékokban és küzdősportokban.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-161",
    "subjectId": "edzeselmelet",
    "topic": "Koordináció",
    "question": "Mit jelent a ritmusérzék?",
    "answer": "A **ritmusérzék (ritmusképesség)** a mozgásokban rejlő **ritmus érzékelése és megtartása**, valamint a mozgásfolyamat **időbeli és dinamikai rendjének** felfogása. Egyaránt alapvető a zenére végzett sportágakban (pl. aerobik, RSG, tánc, műkorcsolya) és a ciklikus vagy összetett sportmozgások (pl. futás, gátfutás, távolugrás nekifutása) gazdaságos fáziskapcsolásában.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-162",
    "subjectId": "edzeselmelet",
    "topic": "Koordináció",
    "question": "Mit jelent a kinesztézis fogalma?",
    "answer": "A **kinesztézis (mozgásérzékelés)** a test belső receptorain keresztül megvalósuló **belső érzékelés**, amely a pontos és hatékony mozgásvégrehajtás érdekében lehetővé teszi, hogy a megfelelő helyen a **megfelelő nagyságú izomerőt vagy lendületet** közöljük. A mozgástanulás során a kezdeti látásélmény után a kinesztetikus érzetek kialakulása és tudatosítása alapozza meg a **finom koordináció** szintjét.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-163",
    "subjectId": "edzeselmelet",
    "topic": "Hajlékonyság",
    "question": "Mit jelent a statikus hajlékonyság fogalma?",
    "answer": "A **statikus hajlékonyság** az ízület elmozdulás és rugózás nélküli, **megnyújtott végpozícióban** való megtartásának képessége. Két változata van: **aktív statikus** végrehajtáskor saját izomerővel tartjuk meg a végtagot a legmagasabb ponton (pl. állóspárga), míg **passzív statikus** végrehajtáskor társ vagy külső erő emeli és tartja meg az ízületet a maximális nyújtási helyzetben.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-164",
    "subjectId": "edzeselmelet",
    "topic": "Hajlékonyság",
    "question": "Mit jelent a dinamikus hajlékonyság fogalma?",
    "answer": "A **dinamikus hajlékonyság** az ízületek **mozgás közben** – emeléssel, lendítéssel vagy rugózással – elérhető nagy mozgáskiterjedését (amplitúdóját) jelenti. Két formája az **aktív dinamikus** végrehajtás (saját erővel, társ segítsége nélkül végzett emelés vagy lendítés, pl. „high kick” elem a versenyaerobikban) és a **passzív dinamikus** végrehajtás (társ vagy külső erő által végzett folyamatos emelés, rugóztatás).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-165",
    "subjectId": "edzeselmelet",
    "topic": "Hajlékonyság",
    "question": "Mit jelent az ízületi mozgákonyság fogalma?",
    "answer": "Az **ízületi mozgékonyság (hajlékonyság, lazaság)** a motoros képességek egyike (amelyet a szakirodalom jelentős része önálló, sem a kondicionális, sem a koordinációs csoportba nem sorolt képességként kezel). Azt fejezi ki, hogy a sportmozgásokban részt vevő ízületek mekkora **mozgáskiterjedéssel (amplitúdóval)** képesek elmozdulni; mértékegysége a **szögfok**, meghatározó szervrendszere pedig a **mozgatórendszer**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-166",
    "subjectId": "edzeselmelet",
    "topic": "Hajlékonyság",
    "question": "Milyen tényezők befolyásolják a hajlékonyságot?",
    "answer": "A hajlékonyságot meghatározó belső és külső tényezők: az **izmok elasztikussága** és az **ízületi szalagok rugalmassága**, a **csontok alakja és ízesülése** (kötött vagy laza ízület), az **ellazulási képesség** és a **technikai felkészültség** (görcsösség csökkenti az amplitúdót). Emellett jelentősen befolyásolja a **külső és belső hőmérséklet** (bemelegítettség), a **napszak** (reggel merevebbek az ízületek), az **életkor**, a **rendszeres nyújtás mennyisége**, valamint az **izomtömeg és a fő sportág** jellege.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-167",
    "subjectId": "edzeselmelet",
    "topic": "Motoros képességek",
    "question": "Milyen biológiai rendszerek fejlettsége határozza meg az állóképességet?",
    "answer": "A motoros képességekhez rendelt szervrendszerek közül az állóképesség „uralkodó” rendszere az **anyagcsere** (aerob és anaerob energianyerő folyamatok, enzimállomány, energiaraktárak). Emellett az általános állóképességet döntően meghatározza a **kardiopulmonális (szív- és vérkeringési, valamint légző-) rendszer** oxigénfelvevő és -szállító kapacitása, helyi szinten pedig az izmok hajszálérhálózata és mioglobintartalma.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-168",
    "subjectId": "edzeselmelet",
    "topic": "Motoros képességek",
    "question": "Milyen biológiai rendszerek fejlettsége határozza meg az erő képességeket?",
    "answer": "Az erő képességek elsődleges, „uralkodó” szervrendszere a **mozgatórendszer** – ezen belül a vázizomzat **kontraktilitása** (izomrostok száma, keresztmetszete, lassú és gyors rostok aránya, valamint a csont- és ínrendszer teherbírása). Emellett az erőkifejtés mértékét alapvetően meghatározza a **központi és környéki idegrendszer** működése (a gerincvelő elülső szarvából érkező ingerület jellege, erőssége és az izomrostok egyidejű aktiválása).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-169",
    "subjectId": "edzeselmelet",
    "topic": "Motoros képességek",
    "question": "Milyen biológiai rendszerek fejlettsége határozza meg a gyorsaságot?",
    "answer": "A gyorsaság „uralkodó” biológiai rendszere a **központi idegrendszer**, mivel a gyorsasági teljesítmény elsősorban az **idegimpulzusok felvételének, feldolgozásának és leadásának sebességétől**, valamint a szabályozási folyamatoktól és a dinamikus sztereotípiáktól függ. Kiegészítő szerepe van a **mozgatórendszernek** (gyors izomrostok aránya, kontraktilitás) és rövid távon az **anaerob alaktacid anyagcserének** (ATP–CP raktárak).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-170",
    "subjectId": "edzeselmelet",
    "topic": "Motoros képességek",
    "question": "Milyen biológiai rendszerek fejlettsége határozza meg a hajlékonyságot?",
    "answer": "A hajlékonyság (ízületi mozgékonyság) „uralkodó” szervrendszere a **mozgatórendszer**: passzív oldalról az **ízületet alkotó csontok alakja**, ízesülése, az ízületi tok és a **szalagok rugalmassága**, aktív oldalról pedig az **izmok elasztikussága**, tömege és tónusa. Másodlagosan az **idegrendszer** is befolyásolja a pszichés állapotból eredő ellazulási képességen és az izomtónus szabályozásán keresztül.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-171",
    "subjectId": "edzeselmelet",
    "topic": "Motoros képességek",
    "question": "Milyen biológiai rendszerek fejlettsége határozza meg a koordinációt?",
    "answer": "A koordinációs képességek (ügyesség) „uralkodó” szervrendszere a **központi idegrendszer**, működési szintje pedig elsősorban az **érzékszervek** (látás, hallás, tapintás, a belső fül egyensúlyérzékelő szerve és az izmokban lévő feszülés-érzékelő izomorsók) és a központi idegrendszer közötti szabályozási folyamatok összehangoltságától függ. A pontos kivitelezéshez emellett a **perifériás idegrendszer** és a **mozgatórendszer** összehangolt munkája is szükséges.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-172",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "question": "Melyek az állóképességfejlesztés módszerei?",
    "answer": "Az állóképesség fejlesztésének négy fő módszercsoportja: 1) **tartós módszerek** (egyenletes iramú maratoni módszer és váltakozó iramú iramjáték/fartlek); 2) **intervallumos (szakaszos) edzésmódszerek** (extenzív és intenzív intervall); 3) **ismétléses módszer** (maximális intenzitású szakaszok teljes pihenővel); 4) **verseny- vagy ellenőrző módszer** (a verseny feltételeit modellező terhelés).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-173",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "question": "Mit jelent a tartós módszer?",
    "answer": "A **tartós módszer** jellemzője a megszakítás nélküli, **hosszú időtartamú**, **ciklikus mozgásokkal** végzett terhelés, amely során az energianyerés nagyobbrészt **aerob** úton valósul meg. E csoportba tartozik az egyenletes iramot vagy pulzusszámot alkalmazó **maratoni módszer** (extenzív és intenzív változattal), valamint a váltakozó iramot és szívfrekvenciát alkalmazó **iramjáték (fartlek)**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-174",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "question": "Mit jelent az extenzív tartós módszer?",
    "answer": "Az **extenzív tartós módszer** megszakítás nélküli, **hosszú időtartamú**, **alacsony vagy könnyű intenzitású** (jellemzően a HRmax 60–70%-a körüli), tisztán **aerob** energiaellátású ciklikus terhelés. Elsősorban az **alap- és hosszútávú állóképesség** fejlesztésére, a **zsírégetésre** (zsíranyagcsere fokozására), a kapillarizáció javítására és a szív-keringési rendszer gazdaságos működésének megalapozására szolgál.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-175",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "question": "Mit jelent az intenzív tartós módszer?",
    "answer": "Az **intenzív tartós módszer** megszakítás nélküli, folyamatos, de az extenzívnél **rövidebb időtartamú** és **magasabb (mérsékelt–szubmaximális)** intenzitású (jellemzően a HRmax 75–85%-a körül, az anaerob küszöb közelében zajló) terhelés. Elsősorban az edzett sportolók **hosszú- és középtávú állóképességének** fejlesztését, a szénhidrát-anyagcsere hatékonyságának fokozását és az anaerob küszöb kitolását szolgálja.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-176",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "question": "Mit jelent az intervall tréning kifejezés?",
    "answer": "Az **intervall tréning (intervallumos edzésmódszer)** lényege a **terhelési és pihenő szakaszok tervszerű, szabályos váltakozása**, ahol a pihenőidőben teljes leállás helyett csak **részleges (aktív) pihenőt** alkalmazunk alacsonyabb intenzitáson. Alapszabálya, hogy az újabb terhelési szakasz legalább **120 ütés/perces pulzusnál** induljon el, így a szervezet nem jut el a teljes regenerációig, összességében viszont hosszabb ideig terhelhető magas intenzitással.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-177",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "question": "Milyen intervall edzés fajtákat ismersz?",
    "answer": "Az intervallumos edzés két fő fajtája: 1) **extenzív intervall** (kisebb intenzitásbeli különbségek: közepes/közepesen magas, hosszabb terhelési szakaszok és alacsony/közepes pihenők – pl. hosszú- és középtávú intervall); 2) **intenzív intervall** (nagy intenzitásbeli különbségek: magas/nagyon magas, rövidebb terhelési szakaszok és a terhelésnél hosszabb pihenők – pl. mini-, rövid- és középtávú intervall). Anyagcsere-jellegük szerint **aerob** és **anaerob intervall** edzést is megkülönböztetünk.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-178",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "question": "Mit jelent a fartlek edzés?",
    "answer": "A **fartlek (iramjáték)** a **tartós módszerek** közé tartozó edzésforma, amely folyamatos, megszakítás nélküli mozgás közben **váltakozó iramot és szívfrekvenciát** alkalmaz. A tempóváltások a terepviszonyokhoz és a sportoló aktuális állapotához igazodva, nem szigorúan kötött időtartamokkal zajlanak. Hatékonyan fejleszti az aerob–anaerob átmenetet és megtöri az állóképességi edzések monotóniáját.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-179",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "question": "Mi a különbség a fartlek és az intervall tréning között?",
    "answer": "Az **intervall tréningben** a terhelési és a részleges pihenő szakaszok **előre pontosan megtervezett, szabályos** időtartamúak, távolságúak és intenzitásúak (a következő terhelés pl. 120 ütés/perc pulzusnál kezdődik). Ezzel szemben a **fartlek (iramjáték)** a tartós módszerek közé tartozik, ahol a tempó- és pulzusváltások **kötetlenebbek, játékosabbak**, és gyakran a terep adottságaihoz vagy a sportoló pillanatnyi érzéseihez igazodnak.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-180",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "question": "Mit jelent az ismétléses edzés?",
    "answer": "Az **ismétléses edzésmódszer** az intenzív intervallhoz hasonló, de a terhelési szakaszok intenzitása eléri az **egyéni maximális értéket** (HRmax 90–100%), ezért a pihenő szakaszokban **teljes pihenőt (leállást)** engedélyezünk (amely a pulzus jelentős csökkenésekor részleges pihenőre vált). A teljes regeneráció biztosítja a maximális végrehajtási minőséget; e módszer elsősorban a **gyorsaság** és a **gyorsasági állóképesség** fejlesztésére szolgál.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-181",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "question": "Mit jelent a versenymódszer?",
    "answer": "A **verseny- vagy ellenőrző módszer** lényege, hogy az edzés fiziológiai, technikai, taktikai és pszichés feltételei a **lehető legjobban megközelítsék a valódi verseny körülményeit**. Ezzel a módszerrel egy speciális képesség, a **verseny-állóképesség** fejlesztésére, valamint a sportoló komplex versenykészségének ellenőrzésére törekszünk.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-182",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "question": "Mit jelent az aerob intervall edzésmódszer?",
    "answer": "Az **aerob intervall edzésmódszer** (jellemzően **extenzív intervall**) szabályosan váltakozó, közepes vagy közepesen magas intenzitású (főként az **aerob pulzuszónában**, kb. HRmax 70–85% között végzett) terhelési szakaszokból és alacsonyabb intenzitású, részleges pihenőkből áll. Mivel az oxigénellátás nagyrészt fedezi az energiaigényt, elsősorban a **szív- és keringési rendszer teljesítőképességét**, a maximális oxigénfelvételt és az **aerob állóképességet** fejleszti.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-183",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "question": "Mit jelent az anaerob intervall edzésmódszer?",
    "answer": "Az **anaerob intervall edzésmódszer** (jellemzően **intenzív intervall**) nagy intenzitásbeli különbségekkel dolgozik: rövidebb, **magas vagy nagyon magas intenzitású** (HRmax 80–90% feletti, oxigénhiányos) terhelési szakaszokat a terhelésnél hosszabb, alacsony/közepes intenzitású, részleges pihenők követnek. Jelentős tejsavképződéssel jár, így elsősorban az **anaerob állóképességet**, a **laktát-toleranciát** és a rövid- illetve középtávú állóképességet fejleszti.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-184",
    "subjectId": "edzeselmelet",
    "topic": "Kardiotréning és pulzus",
    "question": "Mit jelent az a szó, hogy “kardio”?",
    "answer": "A **„kardio”** (a görög *kardia* = szív szóból) a **szívre**, illetve a **szív- és vérkeringési (kardiovaszkuláris) rendszerre** utaló kifejezés. A sport- és fitneszszaknyelvben azokat a mozgásformákat, edzésmódszereket és gépeket jelöli, amelyek fő célja a keringési és légzési rendszer edzése és az állóképesség fejlesztése.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-185",
    "subjectId": "edzeselmelet",
    "topic": "Kardiotréning és pulzus",
    "question": "Mit jelent a kardiotréning kifejezés?",
    "answer": "A **kardiotréning** a **szív- és vérkeringési rendszer**, valamint a **légzőrendszer** teljesítőképességének fejlesztésére irányuló, tervszerű, pulzuskontrollált **állóképességi edzés**. Nagy izomcsoportokat megmozgató, jellemzően **ciklikus mozgásokkal** (pl. futás, kerékpározás, evezés, step, elliptikus tréner), a céloknak megfelelő **pulzus-célzónában** végzik az egészségmegőrzés, a zsírégetés, a regeneráció vagy az állóképesség növelése érdekében.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-186",
    "subjectId": "edzeselmelet",
    "topic": "Kardiotréning és pulzus",
    "question": "Mit jelent a pulzus kifejezés?",
    "answer": "A **pulzus (szívfrekvencia, HR)** a **percenkénti szívverések (kamrai összehúzódások) számát** jelenti, amely az artériákon végighaladó lökéshullámként tapintható vagy műszerrel mérhető (**ütés/perc**, bpm). A sportedzésben az egyik legfontosabb, objektív élettani mutató a belső igénybevétel, az edzésintenzitás és a regeneráltság megítélésére.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-187",
    "subjectId": "edzeselmelet",
    "topic": "Kardiotréning és pulzus",
    "question": "Milyen pulzusértékeket hasznáélunk a sportedzés során?",
    "answer": "A sportedzés tervezésében és ellenőrzésében leggyakrabban az **ébredési pulzust**, a **nyugalmi pulzust (HRnyug)**, a **maximálpulzust (HRmax)**, a **munkapulzust (terheléses pulzust)**, a **pulzustartalékot** (HRmax − HRnyug), a **pulzus-célzónát** (célpulzus-tartományt), valamint a terhelés utáni **megnyugvási pulzust** (pulzusmegnyugvást) használjuk.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-188",
    "subjectId": "edzeselmelet",
    "topic": "Kardiotréning és pulzus",
    "question": "Mi az ébredési pulzus?",
    "answer": "Az **ébredési pulzus** a reggel, közvetlenül felébredés után, még **fekvő helyzetben**, bármilyen fizikai vagy pszichés terhelés előtt mért legalacsonyabb szívfrekvencia. Megbízható jelzője a szervezet aktuális **regeneráltsági és egészségi állapotának**: ha több napon át 5–10 ütés/perccel meghaladja a megszokott egyéni értéket, az kezdődő betegségre, kimerültségre, stresszre vagy **túledzettségre** utalhat.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-189",
    "subjectId": "edzeselmelet",
    "topic": "Kardiotréning és pulzus",
    "question": "Mi a nyugalmi pulzus?",
    "answer": "A **nyugalmi pulzus** a teljes testi és lelki nyugalomban mért percenkénti szívverések száma, amely felnőtteknél átlagosan **60–80 ütés/perc**. A rendszeres állóképességi edzések hatására a keringési rendszer gazdaságosabbá válik (nő a verőtérfogat és az izmok oxigénkihasználása), ami a nyugalmi pulzus jelentős csökkenésével (**sportbradycardia**, akár 40–50 ütés/perc körüli értékkel) jár.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-190",
    "subjectId": "edzeselmelet",
    "topic": "Kardiotréning és pulzus",
    "question": "Mit jelent a maximálpulzus?",
    "answer": "A **maximálpulzus (HRmax)** az a legmagasabb percenkénti szívverésszám, amelyet a szervezet maximális terhelés (végkimerülés) során elérni képes. Egyéni adottság, amely az életkor előrehaladtával fokozatosan csökken; pontosan sportorvosi terheléses vizsgálattal mérhető, becslésére a **220 − életkor** ökölszabályt használják. Az állóképességi **pulzus-célzónák** határértékeit a HRmax százalékában adjuk meg.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-191",
    "subjectId": "edzeselmelet",
    "topic": "Pulzus-célzónák",
    "question": "Mit jelent a pulzuscélzóna kifejezés?",
    "answer": "A **pulzus-célzóna** az állóképességi edzések intenzitásának meghatározására szolgáló, alsó és felső határértékkel kijelölt szívfrekvencia-tartomány, amelyet az egyéni **maximális pulzusszám (HRmax)** százalékában (50% és 100% között) adunk meg. A kitűzött edzéscél (pl. regeneráció, zsírégetés, alap- vagy hosszútávú állóképesség, anaerob terhelés) határozza meg, melyik zónában kell végezni az edzést a kívánt alkalmazkodás eléréséhez.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-192",
    "subjectId": "edzeselmelet",
    "topic": "Pulzus-célzónák",
    "question": "Milyen intenzítási fokozatokat ismersz?",
    "answer": "Az edzésterhelés összetevőinél **csekély** (<50%), **könnyű** (50–70%), **közepes** (70–80%), **szubmaximális** (80–90%), **maximális** (90–100%) és **határterhelés** fokozatot különböztetünk meg. Az állóképességi edzések elterjedt, **ötzónás pulzus-célzóna** felosztása szerint pedig: **nagyon könnyű** (HRmax 50–60%), **könnyű** (60–70%), **mérsékelt/közepes** (70–80%), **magas/szubmaximális** (80–90%) és **nagyon magas/maximális** (90–100%) intenzitási zónát ismerünk.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-193",
    "subjectId": "edzeselmelet",
    "topic": "Pulzus-célzónák",
    "question": "Mire jó a regenerációs célpulzus zónában zajló edzés?",
    "answer": "A **regenerációs (nagyon könnyű) célpulzus-zóna** a **HRmax 50–60%-a** közé esik. Elsősorban **regeneráló edzésekre** (aktív pihenésre, a szervezet terhelés utáni helyreállítódásának gyorsítására), valamint **preventív** (egészségmegőrző) vagy **rehabilitációs** céllal végzett, kímélő testmozgásra alkalmas.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-194",
    "subjectId": "edzeselmelet",
    "topic": "Pulzus-célzónák",
    "question": "Mire jó az aerob pulzuscélzónában zajló edzés?",
    "answer": "Az **aerob pulzus-célzóna** (összességében a **HRmax 60–80%-a**) a szív- és keringési rendszer, valamint az oxidatív anyagcsere fejlesztésére szolgál. Alsó sávja, a **60–70%-os** (könnyű) zóna a **zsírégető tréningre**, az **alap-állóképesség** fejlesztésére és edzetlen kezdők edzésére, míg a **70–80%-os** (mérsékelt/közepes) zóna a **hosszútávú állóképesség** fejlesztésére és az edzett sportolók alapozó edzésére ideális.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-195",
    "subjectId": "edzeselmelet",
    "topic": "Pulzus-célzónák",
    "question": "Mire jó az anaerob pulzuscélzónában zajló edzés?",
    "answer": "Az **anaerob pulzus-célzóna** a **HRmax 80–100%-át** foglalja magában. A **80–90%-os** (magas/szubmaximális) zóna az edzésen belül többször ismétlődő **anaerob terhelésekhez** (pl. középtávú intervall, fartlek, laktát-tolerancia fejlesztése), míg a **90–100%-os** (nagyon magas/maximális) zóna kevés, nagyon rövid, maximális sebességű/ellenállású feladatokra – a **gyorsaság**, a **robbanékonyság** fejlesztésére és az **ismétléses módszer** végrehajtására – szolgál.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-196",
    "subjectId": "edzeselmelet",
    "topic": "Pulzus-célzónák",
    "question": "Mi a célpulzuszóna kiszámításának ökölszabálya?",
    "answer": "Az **ökölszabály** első lépésben az életkor alapján megbecsüli az elméleti maximálpulzust: **HRmax = 220 − életkor** (nőknél egyes források 226 − életkor képletet használnak). Ezután a HRmax értékét megszorozzuk a választott edzéscél **intenzitási százalékával** (pl. 60–70% zsírégetéshez, 70–80% állóképességhez) a célzóna alsó és felső határának megadásához. Egyszerű módszer, de nem veszi figyelembe az egyéni nyugalmi pulzust és edzettségi szintet.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-197",
    "subjectId": "edzeselmelet",
    "topic": "Pulzus-célzónák",
    "question": "Hogyan szól a Karvonen-egyenlet?",
    "answer": "A **Karvonen-egyenlet** a célpulzus pontosabb kiszámítását teszi lehetővé, mert a **maximálpulzus (HRmax)** mellett a sportoló egyéni **nyugalmi pulzusát (HRnyug)** – vagyis a **pulzustartalékot** (HRmax − HRnyug) és az edzettségi szintet – is figyelembe veszi. Képlete: **Célpulzus = (HRmax − HRnyug) × intenzitás% + HRnyug** (pl. 70%-os intenzitásnál a szorzó 0,7).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-198",
    "subjectId": "edzeselmelet",
    "topic": "Pulzus-célzónák",
    "question": "Mit jelent az Own Zone kifejezés?",
    "answer": "Az **Own Zone** (a Polar pulzusmérő rendszerekből ismert fogalom) a sportoló **aktuális napi fizikai és pszichés állapotához** automatikusan igazított, személyre szabott **aerob pulzus-célzónát** jelenti. A készülék a bemelegítés első néhány (kb. 5) perce során elemzi a **szívfrekvencia-variabilitást (HRV)** és a pulzus emelkedését, majd ez alapján állítja be az aznapi biztonságos és hatékony edzésintenzitási tartományt (jellemzően a HRmax kb. 65–85%-a között).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-199",
    "subjectId": "edzeselmelet",
    "topic": "Kardiotréning és pulzus",
    "question": "Mit jelent a pulzusmegnyugvás kifejezés?",
    "answer": "A **pulzusmegnyugvás** a fizikai terhelés befejezését követően a megemelkedett szívfrekvencia **nyugalmi érték irányába történő csökkenésének** folyamata és mértéke (gyakran 1–3 perccel a leállás után mérve). A gyors pulzusmegnyugvás általában jó keringési-légzési edzettségre és az oxigénadósság hatékony kiegyenlítésére utal, míg a lassú megnyugvás fáradtságot vagy túlterhelést jelezhet (kivétel az **addisonoid túledzettség**, ahol a paraszimpatikus túlsúly miatt szintén gyors pulzuscsökkenés tapasztalható).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-200",
    "subjectId": "edzeselmelet",
    "topic": "Kardiotréning és pulzus",
    "question": "Milyen elemekből áll egy modern pulzusmérő készülék?",
    "answer": "Egy modern sport-pulzusmérő készülék két fő elemből áll: 1) a mellkason viselt, **elektródákkal ellátott jeladó övből (mellkaspánt és jeladó egység)**, amely EKG-pontossággal érzékeli a szív elektromos impulzusait és vezeték nélkül továbbítja azokat; 2) a csuklón viselt **vevőegységből (karóra/kijelző)**, amely feldolgozza és megjeleníti az aktuális pulzust, a célzónát és az edzésadatokat. (A legújabb készülékek optikai csuklós szenzorral, GPS-szel és adatátviteli funkcióval is kiegészülhetnek.)",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-201",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség és energianyerés",
    "question": "Mit jelent a steady state kifejezés?",
    "answer": "Az **oxigén steady-state** (állandóság, egyensúlyi állapot) azt a terhelésintenzitást jelenti, amely mellett az energianyerés tisztán **aerob** anyagcsere-folyamatok útján megy végbe, vagyis a szervezet **oxigénfelvétele és oxigén-felhasználása egyensúlyban van**. Ezt az állapotot a sportoló edzés közben éri el, miután a légzőrendszer, valamint a szív- és keringési rendszer néhány perc alatt alkalmazkodik a megnövekedett izommunkához.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-202",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség és energianyerés",
    "question": "Mi jellemzi a jó állóképességű sportolót?",
    "answer": "A kitűnő állóképességű sportolót a **gazdaságos mozgásvégrehajtás**, a **jó mozgástechnika és koordináció**, valamint a **terhelésintenzitás állandó szinten tartása** (pl. ciklikus sportágakban) jellemzi. Emellett jellemző rá a **jó monotóniatűrés**, a **keringési és légzési rendszer magas szintű működése**, a **gyors anyagcsere** és a terheléseket követő **gyors regeneráció**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-203",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség és energianyerés",
    "question": "Mit jelent az oxigénadósság?",
    "answer": "Az **oxigénadósság** a kardiovaszkuláris és légzőrendszer megkésett alkalmazkodása miatt a mozgás megkezdésekor kialakuló **oxigénhiány**, amely a fokozott izommunka és a keringés alkalmazkodása közti néhány perces késésből adódik. A terhelés befejeződése után a szervezet a nyugalmi értéknél nagyobb mennyiségű oxigént vesz fel ennek kiegyenlítésére, ezért csökken a pulzusszám csak lassan, fokozatosan a nyugalmi érték közelébe.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-204",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség és energianyerés",
    "question": "Melyek az aerob energianyerő folyamatok előnyei?",
    "answer": "Az **aerob energianyerés** fő előnyei, hogy a szervezet **hosszú ideig** (akár órákig) bírja a terhelést, és **nem keletkezik teljesítményt csökkentő anyagcsere-melléktermék** (a glikogén és a zsírsavak szén-dioxidra és vízre bomlanak). Emellett az energianyerés elsősorban **zsírsavak oxidatív lebontásával** történik.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-205",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség és energianyerés",
    "question": "Melyek az aerob energianyerő folyamatok hátrányai?",
    "answer": "Az **aerob energianyerés** hátrányai, hogy teljes mértékben csak **15–20 perc elteltével lép működésbe**, továbbá tisztán csak **alacsony vagy közepes intenzitás** esetén működik. Maximális vagy nagyon magas terhelésintenzitás fedezésére önmagában nem alkalmas.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-206",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség és energianyerés",
    "question": "Melyek az anaerob energianyerő folyamatok előnyei?",
    "answer": "Az **anaerob energianyerés** fő előnyei, hogy **gyorsan működésbe lép** (azonnal képes energiát szolgáltatni), és **maximális intenzitást tesz lehetővé**. Ezáltal nagy erejű, nagy sebességű, robbanékony sportteljesítmények kivitelezését biztosítja.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-207",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség és energianyerés",
    "question": "Melyek az anaerob energianyerő folyamatok hátrányai?",
    "answer": "Az **anaerob energianyerés** hátrányai, hogy a szervezet csak **rövid ideig bírja a terhelést** (alaktacid úton 10–15 másodpercig, laktacid úton néhány percig), az anaerob laktacid folyamat **tejsav (laktát) keletkezésével** jár, amely erős fáradtságérzetet okoz. Továbbá a **zsírraktárokat nem érinti**, elsősorban szénhidrátokat (glükózt, izomglikogént), illetve alaktacid úton ATP–CP-t használ fel.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-208",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség és energianyerés",
    "question": "Mi a hosszútávú állóképesség fogalma?",
    "answer": "A **hosszútávú állóképesség** a **15–30 percet meghaladó**, folyamatos intenzitású, a teljesítmény csökkenése nélkül fenntartható munkavégzés képessége. Szinte kizárólag **aerob pulzuszónában** zajlik, kulcsa az **oxigén steady-state** megtalálása tejsav-felhalmozódás nélkül (pl. maratoni futás, országúti versenykerékpározás).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-209",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség és energianyerés",
    "question": "Mi a középtávú állóképesség fogalma?",
    "answer": "A **középtávú állóképesség** **2–9 perc közötti** időtartamú, viszonylag magas intenzitású („gyilkos iramú”), jelentős **anaerob energiafelhasználási hányad** melletti, teljesítménycsökkenés nélküli munkavégzést jelent. Magas szintű **erő-állóképességi** és **gyorsasági állóképességi** edzettséget igényel (pl. 800–1500 m síkfutás, 200–400 m úszás).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-210",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség és energianyerés",
    "question": "Mi a rövidtávú állóképesség fogalma?",
    "answer": "A **rövidtávú állóképesség** a **45 másodperc és 2 perc közötti** erőkifejtéseknél szükséges képesség, ahol **igen magas az anaerob** és nagyon alacsony az aerob energiafolyamatok részesedése az anyagcserében. A nagy mozgásfrekvencia miatt az idegimpulzusok felvétele és leadása a **központi idegrendszer** számára is nagy megterhelést jelent (a jegyzet példája: 60 m síkfutás, ill. rövidtávú intenzív versenyszámok).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-211",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Mi határozza meg az erőkifejtés mértékét?",
    "answer": "Az **erőkifejtés nagyságát** két alapvető tényező határozza meg: egyrészt a **gerincvelő elülső szarvából érkező ingerület jellege és erőssége**, másrészt az **izom tömege** (az izomrostok összetétele, száma, keresztmetszete) és az ingerületre adott **válasza (hosszváltozása)**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-212",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Mit jelent az izometriás izommunka?",
    "answer": "**Izometriás izommunkáról** beszélünk, ha az erőkifejtés során **az izom hossza nem változik** (*izo* = állandó, *metria* = hossz/távolság). Az eredési és tapadási pontok nem közelednek egymáshoz, de az izom az ellenállás nagyságától függő mértékben **megfeszül** (megtartja a súlyt, a pozíciót, az ízületi szöget).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-213",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Mit jelent az anizometriás izommunka?",
    "answer": "**Anizometriás izommunkáról** beszélünk, ha az erőkifejtés során **az izom hossza megváltozik** (*an-izo* = nem állandó, *metria* = hossz): megrövidül az ellenállást legyőzve (**koncentrikus**), vagy megnyúlik az ellenállásnak engedve (**excentrikus**). Egyes szakirodalmak **izotóniás izommunkaként** is említik.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-214",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Mit jelent a koncentrikus izommunka?",
    "answer": "Az **anizometriás (dinamikus) koncentrikus izommunka** során a belső erő nagyobb a külső ellenállásnál, így az izom **legyőzi az ellenállást**, **megrövidül** (összehúzódik), és eredési, illetve tapadási pontjai **közelednek egymáshoz** (*koncentrikus* = a középponthoz közeledő).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-215",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Mit jelent az excentrikus izommunka?",
    "answer": "Az **anizometriás (dinamikus) excentrikus izommunka** során a külső erő nagyobb a belső erőnél, így az izom **enged az ellenállásnak**, feszülés közben **megnyúlik**, és eredési, illetve tapadási pontjai **távolodnak egymástól** (*excentrikus* = a középponttól távolodó).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-216",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Mit jelent a statikus erőkifejtés?",
    "answer": "**Statikus erőkifejtésről** beszélünk, amikor az izommunka során **nem történik elmozdulás az érintett ízületben**, de az izom nincs ellazult állapotban, hanem hosszváltozás nélkül, az **izomtónus (izomfeszülés) fokozódásával** tart ellen. Statikus erőkifejtést **izometriás izommunkával** hozhatunk létre, amikor a külső és a belső erő egyenlő.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-217",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Mit jelent a dinamikus erőkifejtés?",
    "answer": "**Dinamikus erőkifejtésről** beszélünk, ha az izommunka során **elmozdulás történik az érintett ízületben**, mert az ízületet áthidaló izmok összehúzódnak vagy megnyúlnak. **Anizometriás (izotóniás) izommunkával** jön létre; két fajtája a **dinamikus koncentrikus** (rövidüléssel járó) és a **dinamikus excentrikus** (megnyúlással járó) erőkifejtés.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-218",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Mit jelent a belső erő?",
    "answer": "**Belső erőnek** nevezzük az agyból érkező összehúzódási ingerek, ingersorozatok következtében létrejövő **kontrakciót**, tehát magát az **izom által kifejtett erőt**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-219",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Mit jelent a külső erő?",
    "answer": "**Külső erőnek** számít az izmok által legyőzendő minden **külső ellenállás**. Ide tartoznak például a súlyzók, a nagy tömegű tárgyak, az ellenfelek súlya, a **súrlódás** vagy tapadás, a **gravitáció** és a **légellenállás**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-220",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Mit jelent a kontrakció fogalma?",
    "answer": "A **kontrakció** az izom aktív **összehúzódása** (feszülésfokozódása), amely az agyból és a gerincvelőből érkező összehúzódási ingerek, ingersorozatok hatására jön létre. Ha a belső erő (izomerő) nagyobb, mint a külső ellenállás, a kontrakció során az izom megrövidülve felemeli vagy elmozdítja a külső ellenállást.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-221",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Mit jelent a pliometrius erő?",
    "answer": "A **reaktív (pliometrikus) erő** a külső és belső erők (hatás–ellenhatás) következtében létrejövő erőkifejtés: a megnyúlás közben megfeszülő izom fékező (**dinamikus excentrikus**) munkából hirtelen legyőző (**dinamikus koncentrikus**) összehúzódásba vált át. Ez az egyes izmok összegzett erejénél nagyobb, **robbanékony** teljesítményt tesz lehetővé (pl. guggolásból felugrás, négyütemű fekvőtámasz).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-222",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Melyek az erőfejlesztés módszere?",
    "answer": "Az erőfejlesztő módszerek négy fő csoportja: a **dinamikus módszerek**, a **statikus módszerek**, az **ellentétes módszerek** (maximális erőkifejtésről gyorsasági erőkifejtésre való hirtelen átkapcsolás) és a **reaktív módszerek** (sportág-specifikus előlendületek szimulációja).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-223",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Melyek az erőfejlesztés eszközei?",
    "answer": "Az erőfejlesztő eszközök két fő csoportba sorolhatók: a **külső ellenállással szemben végzett gyakorlatok** (társ súlya, szabad súlyok, lapsúlyos gépek, rugalmas ellenállást biztosító eszközök, környezeti tényezők: közegellenállás, gravitáció stb.) és a **saját testsúly legyőzésével végzett gyakorlatok** (szabadgyakorlatok).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-224",
    "subjectId": "edzeselmelet",
    "topic": "Erő és erőfejlesztés",
    "question": "Milyen élettani hatásokat eredményez az erőedzés?",
    "answer": "A tervezett, rendszeres erőedzés hatására **izomhipertrófia** (főként a gyors rostok keresztmetszetének és a **myofibrillumok vastagságának** növekedése), **fokozódó fehérjeszintézis**, az **anyagcsere-kapacitás növekedése** és a **fáradékonyság csökkenése** alakul ki. Emellett javul a központi idegrendszer beidegző-vezérlő funkciója (több izomrost egyidejű bekapcsolása, nő az izomtónus és az erő), valamint erősödik a csontozat teherbíró képessége is.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-225",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Mi a mozgástanítás célja?",
    "answer": "A **mozgástanítás/mozgástanulás célja** a **mozgáskészségek kialakítása, finomítása, megszilárdítása, alkalmazása és megtartása**. Eredményeképpen a sportoló a mozgásfolyamat optimális szabályozásával (gazdaságos, technikailag magas szintű végrehajtás, optimális megoldásválasztás, rövid reakcióidő) képes megoldani a feladatokat.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-226",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Melyek a mozgástanítás feltételei?",
    "answer": "A mozgástanítás és -tanulás hat alapvető feltétele: a **fizikális és mentális feltételek** (életkor, testi-szellemi érettség), a **biológiai feltételek** (idegrendszer és érzékszervek, mozgásszervek összehangolt működése), a **társadalmi feltételek** (család, iskola, egyesület), a **motiváció és beállítódás**, a **nyelv/szaknyelv és szókincs**, valamint a **feladat megértése** (mit, mivel, hogyan kell végrehajtani).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-227",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Mit jelent a mozgástanulásban a kognitív fázis?",
    "answer": "A motoros tanulás első fejlődési fokozata a **kognitív fázis**, amelyben a tanuló számára a legfontosabb a végrehajtandó **feladat helyes értelmezése**. A végrehajtás folyamata állandóan változik, mert a tanuló sokféle megoldást kipróbál, miközben a **fejlődés ugrásszerű és látványos**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-228",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Mit jelent a mozgástanulásban az asszociatív fázis?",
    "answer": "A motoros tanulás második fokozata az **asszociatív fázis**, amelyben a tanuló megtalálja a feladatmegoldás **leghatékonyabb módját**. Teljesítménye egyre inkább tökéletesedik, és a **végrehajtási folyamat állandósul**, mindig ugyanúgy megy végbe.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-229",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Mit jelent a mozgástanulásban az autonóm fázis?",
    "answer": "A motoros tanulás harmadik fokozata az **autonóm fázis**, amelyben a készség **automatikussá válik**, a végrehajtás figyelemigénye pedig az ismétlések számával fordított arányban csökken. Az így felszabaduló figyelemkapacitás a technika további tökéletesítésére vagy a feladatmegoldási idő csökkentésére fordítható.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-230",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Mit jelent a durva koordinációs szint?",
    "answer": "A **durva koordinációs szint** a sportmozgások tanításának első lépcsője: világos ismeretközlés (megnevezés, lényeges elemek magyarázata, bemutatás) után a tanulóban még csak a mozgás **durva, pontatlan képe** alakul ki, kinesztetikus érzetek nélkül. Az első próbálkozásoknál a mozgás darabos, részekre bomlik, ezért **könnyített feltételek** mellett, pihent állapotban, a fő rész elején célszerű gyakoroltatni.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-231",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Mit jelent a finom koordinációs szint?",
    "answer": "A **finom koordinációs szint** a tanítás második lépcsője, amikor az ismétlések között már nincs lényeges különbség, a végrehajtás folyamatos, kialakul a **mozgás zártsága**, és megkezdődik a **részletek csiszolása**. Többcsatornás információátadással (verbális, vizuális, kinesztetikus), tudatos gondolkodással, videóelemzéssel és változatos gyakorlással mélyítjük a technikát, még éles versenyterhelés és ellentétes hatású edzésmunka nélkül.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-232",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Mit jelent a kreatív koordinációs szint?",
    "answer": "A **kreatív koordinációs szint** a tanítás harmadik szakasza, amikor a finom koordináció alkalmazása **szokatlan, nehéz, változó feltételek és versenykörülmények között is stabilan, tökéletesen** megy végbe. A mozgásrészek összekapcsolása harmonikus és folyamatos; nehezített és versenyszituációkban, erős ellenfelekkel gyakoroltatva alakul ki az élvonalbeli pályafutáshoz szükséges magas szintű sportági technika.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-233",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Melyek a mozgástanulás során tapasztalható végrehajtási hibák?",
    "answer": "A leggyakoribb végrehajtási hibák: **felesleges, hibás vagy ellentétes irányú erőközlés/lendület**; a **mozgásrészek hibás indítása, összekapcsolása**; a **folyamatosság hiánya** (megtorpanások); **eltérések a mozgásterjedelemben** (hibás mozgásív); az **állandóság hiánya** ismétléskor; **ritmushibák**; **nem odaillő mozgásminták** beemelése; valamint **rossz beidegződések** (pl. félelem vagy fájdalom miatt).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-234",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Melyek a hibajavítás módszerei?",
    "answer": "A hibajavítást mindig az **okok feltárásával** kell kezdeni, majd alkalmazható többek között: a helyes mozgás **ismételt elmagyarázása és bemutatása**, a **mozgás egyszerűsítése/könnyítése**, a **figyelem elterelése**, **kényszerítő helyzet** alkalmazása, fárasztással a felesleges izomfeszülések mérséklése, az **utánzás** előtérbe helyezése, a helyes és helytelen végrehajtás szembeállítása, a **végrehajtás eltúlzása**, a **rész–egész módszer**, **tükör** vagy **videofelvétel** használata, valamint az önbizalom és motiváltság növelése.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-235",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Mit jelent az interferencia-jelenség a mozgástanulásban?",
    "answer": "Az **interferencia** olyan negatív, **gátló hatás**, amely során új készségek, mozgások tanulásakor a korábban elsajátított, részben hasonló vagy azzal ellentétes mozgásminták akadályozzák az új mozgás kialakulását. Ez a zavaró hatás már a tanulás során is jelentkezhet, de felléphet később, az alkalmazás fázisában is.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-236",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Mit jelent a transzfer-jelenség a mozgástanulásban?",
    "answer": "A **transzfer** olyan pozitív, **segítő hatás**, amely akkor keletkezik, ha az újonnan elsajátítandó és egy korábban tanult készség mozgásanyaga egymáshoz közel áll, hasonló, így a meglévő tudás **elősegíti az új mozgás gyorsabb elsajátítását**. Sikeres transzfer általában akkor jön létre, ha a sportoló a korábbi mozgással már eljutott a **finom koordináció** szakaszába.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-237",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás és mozgástechnika",
    "question": "Melyek a precíz mozgástechnika végrehajtásának feltételei?",
    "answer": "A kitűnő, precíz technikai kivitelezés alapfeltételei: a sportágra jellemző **kondicionális képességek** megfelelő szintje, a szükséges **koordinációs képességek** megléte, bizonyos sportágaknál a **jó hajlékonyság**, a **kellő versenytapasztalat**, valamint az **optimális fizikai és pszichés állapot** (pihentség, koncentráltság, motiváció, vagyis a pillanatnyi sportforma).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-238",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Mi az edzés tervezésének értelme és jelentősége?",
    "answer": "Az **edzéstervezés** biztosítja, hogy a sportoló teljesítménye és sportformája ne a véletlenen múljon, hanem a céloknak megfelelően **egymásra épülő, változó edzésprogramok** rendszerében fejlődjön mind egyéni, mind csapatsportágakban. Lehetővé teszi a **terhelés és pihenés optimális arányának** kialakítását, a **túledzettség elkerülését** és a pontos **formaidőzítést**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-239",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Mit jelent az, hogy az edzés szisztematikus és tervezett kell, hogy legyen?",
    "answer": "Az edzés **szisztematikussága és tervezettsége** azt jelenti, hogy nem ötletszerű gyakorlatok halmaza, hanem **tudományosan irányított, tervszerű folyamat** (Nádori), amely meghatározott célok mentén, egymásra épülő **ciklusokban és periódusokban** valósul meg. Magában foglalja a pontosan adagolt terhelési paramétereket, a terhelés–pihenés ritmusát és a folyamatos **edzésdokumentációt** (edzésnapló) a fejlődés nyomon követése érdekében.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-240",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Mit jelent az edzésperiodizáció?",
    "answer": "Az **edzésperiodizáció** az éves (vagy féléves, ill. többéves) edzésrendszer tudatos felosztása egymásra épülő **edzésciklusokra és edzésperiódusokra** a sportág éves versenynaptárához igazítva (egy vagy két kiemelt csúcsforma köré). Mivel csúcsteljesítmény nem tartható fenn egész évben, a periodizáció teszi lehetővé a teljesítőképesség tervezhetőségét, a terhelés–pihenés arányát, a túledzettség elkerülését és a **formaidőzítést**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-241",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Hogy néz ki az edzéstervezés folyamata?",
    "answer": "Az edzéstervezés folyamata három lépésből áll: 1. **Állapotelemzés** (edzettségi szint, egészségi állapot, elért eredmények, anyagi, szociális és környezeti körülmények felmérése); 2. A tervezett időszakban elérendő **célok kijelölése**; 3. Az időszak (pl. 1 év) többrétegű felosztása **terhelési ciklusokra** (mikro-, mezo-, makrociklus) és **edzésperiódusokra** (alapozó, formába hozó, versenyidőszak), majd egymásra épülő edzésprogramok rendszerbe illesztése.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-242",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Melyek az edzésciklusok?",
    "answer": "Az éves felkészülést alkotó egymásra épülő **edzésciklusok** a **makrociklus**, a **mezociklus** és a **mikrociklus**, amelyek legkisebb alapelemei az **edzésegységek** (egyes edzések).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-243",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Mit jelent a mazociklus?",
    "answer": "A kérdésben szereplő elírás a **makrociklusra** utal: ez a felkészülés legnagyobb ciklusegysége, időtartama a sportág versenyrendszerétől függően **egy év vagy fél év** (az éves program egy vagy két makrociklusból áll). A makrociklus során egymásra épülő edzéscélok követik egymást: **alapozás → sportág-specifikus felkészülés → csúcsforma és versenyzés → pihenés**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-244",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Mit jelent a mezociklus?",
    "answer": "A **mezociklus** a makrociklus edzéscélok szerinti felosztásával létrejövő **edzésperiódus** (felkészülési szakasz). Négy típusa az **alapozó időszak** (akár 24 hét), a **formába hozó időszak** (2–4, esetleg 6 hét), a **formában tartó / versenyidőszak** (8–16 hét) és az **átmeneti időszak** (2–4 hét); stabil alkalmazkodáshoz legalább 4–6 hetes mezociklus szükséges.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-245",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Mit jelent a mikrociklus?",
    "answer": "A **mikrociklus** a felkészülés **legkisebb ciklusszakasza**, hossza általában **egy hét** (sportágtól függően 10 vagy 14 nap). Tervezésekor a nehéz és könnyű edzések (terhelés és pihenés) megfelelő arányára kell ügyelni az adaptáció és a túledzettség elkerülése érdekében; versenyzőknél a klasszikus edzéselmélet szerint 2–3 erős, 2–3 maximális és 1–2 határterhelést foglalhat magába.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-246",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Mit jelent az edzésegység?",
    "answer": "Az **edzésegységek** a mikrociklusok **alapelemei, vagyis az egyes edzések**. Az edzésegységek száma nem jelzi egyértelműen a mikrociklus napokban mért hosszát, mert egy napra akár két edzésegység is juthat (pl. reggel állóképességi edzés, délután erőfejlesztés).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-247",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Mit jelent az alapozó időszak?",
    "answer": "Az **alapozó időszak** (tiszta felkészülés) megteremti a versenyév sikeres teljesítésének fizikai, technikai, taktikai és pszichikai feltételeit; lényege a **mozgástanulás** és a **komplex erőgyűjtés** (akár 24 hét is lehet). Első részét **növekvő terjedelem**, sokoldalú gyakorlatok és mérsékelt intenzitás, második részét **csökkenő terjedelem**, növekvő intenzitás és több speciális gyakorlat jellemzi.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-248",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Mit jelent a formábahozó időszak?",
    "answer": "A **formába hozó időszak** (vegyes felkészülés) átmenet az alapozó szakasz és a versenyidény között, időtartama általában **2–4 hét**. Legfontosabb tényezője a versenyidőszakéhoz hasonló **edzésintenzitás**, az elért teljesítőképesség **sportág-specifikussá alakítása** és a heti terhelési rend kialakítása; ekkor már **nem szabad új mozgásokat tanítani**, csak a tanultakat csiszolni (az utolsó 10–14 nap döntő a formaidőzítésben).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-249",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Mit jelent a formában tartó időszak?",
    "answer": "A **formában tartó időszak** (versenyidőszak, általában 8–16 hét) kritikus eleme a **formaidőzítés**, amelynek célja, hogy a sportoló a megadott időpontban a lehető legjobb teljesítményt nyújtsa. A versenyzőnek **fizikálisan és pszichésen is csúcson** kell lennie, miközben gondoskodni kell a megszerzett **edzettség szinten tartásáról** is.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-250",
    "subjectId": "edzeselmelet",
    "topic": "Edzéstervezés és edzésperiodizáció",
    "question": "Mit jelent az átmeneti időszak?",
    "answer": "Az **átmeneti időszak** (aktív pihenés, általában **2–4 hét**) átvezetés és kapcsolat az elmúlt és a következő sportidény között. Célja a **regeneráció**, a testi és lelki kikapcsolódás az eredeti sportágtól eltérő, szórakozást nyújtó mozgásos tevékenységekkel, masszázzsal stb.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-251",
    "subjectId": "edzeselmelet",
    "topic": "Egy edzés szerkezete",
    "question": "Mit jelent az edzés szerkezeti felépítése?",
    "answer": "Az **edzés szerkezeti felépítése** azt jelenti, hogy bár a különböző sportágak edzésegységeinek tartalma eltérhet, minden edzés három fő, egymásra épülő szerkezeti egységből áll: **bemelegítés**, **fő rész** és **levezetés** (fitnesz/csoportos órákon ezt kiegészítik a pre-class instrukciók, az aktív levezetés és az óravégi nyújtás).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-252",
    "subjectId": "edzeselmelet",
    "topic": "Egy edzés szerkezete",
    "question": "Mi a pre class instrukciók jelentősége?",
    "answer": "A **pre-class instrukciók** az edzés (különösen a csoportos fitnesz/aerobik órák) előtti **1–2 (néhány) perces** tájékoztatás, amelynek célja az edzéssel kapcsolatos legfontosabb információk átadása. Témái közé tartozik a bemutatkozás, az edzés célja, a helyes testtartás, a karjelek, a kritikus gyakorlatok és könnyítések ismertetése, valamint a **folyadékpótlás** fontossága.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-253",
    "subjectId": "edzeselmelet",
    "topic": "Egy edzés szerkezete",
    "question": "Mi a bemelegítés jelentősége?",
    "answer": "A **bemelegítés jelentősége**, hogy **fizikálisan és pszichésen egyaránt felkészíti** a sportolót a fő rész terhelésére, biztosítva a feladatok **pontos és sérülésmentes kivitelezését**. A fokozatos, szisztematikus (pl. felülről lefelé vagy lentről felfelé haladó) és egyéni igényekhez igazított bemelegítés jelentősen **csökkenti a sérülésveszélyt**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-254",
    "subjectId": "edzeselmelet",
    "topic": "Egy edzés szerkezete",
    "question": "Mi a bemelegítés funciója?",
    "answer": "A **bemelegítés funkciója** a **szív- és vérkeringési rendszer**, az **aktív és passzív mozgatórendszer** (izmok és ízületek), valamint az **idegrendszer** fokozatos előkészítése a terhelésre. Emellett feladata az ízületek átmozgatása, az izmok **dinamikus nyújtása**, a fő részhez tartozó rávezető mozgásminták bevezetése és a **pszichés ráhangolódás** megteremtése.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-255",
    "subjectId": "edzeselmelet",
    "topic": "Egy edzés szerkezete",
    "question": "Melyek a bemelegítés fő élettani hatásai?",
    "answer": "A **bemelegítés fő élettani hatásai**: a **testhőmérséklet emelkedése** (optimálisan +2 °C; minden 1 °C emelkedés **13%-kal fokozza az anyagcsere-folyamatok** intenzitását), a szívfrekvencia, a légzés és az **izmok vér- és oxigénellátásának növekedése**. Emellett **gyorsul az idegi impulzusok terjedése** a pontosabb izomkoordináció érdekében, és fokozódik az **ízületi nedv** termelődése („beolajozás”) a nagyobb hajlékonyság és a sérülésveszély csökkentése céljából.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-256",
    "subjectId": "edzeselmelet",
    "topic": "Egy edzés szerkezete",
    "question": "Mi az edzés fő részének funkciója?",
    "answer": "Az **edzés fő részének funkciója** az edzésprogramban meghatározott terhelési paraméterekkel (intenzitás, terjedelem, eszközök) végzett **szisztematikus munka**, az aktuális **képzési cél megvalósítása** (pl. képességfejlesztés, új technikai/taktikai elemek betanítása, meglévő mozgásrepertoárba illesztése, versenyszituációban való gyakorlás). Időtartama az igénybevétel mértékétől függ.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-257",
    "subjectId": "edzeselmelet",
    "topic": "Egy edzés szerkezete",
    "question": "Mi a levezetés funkciója?",
    "answer": "A **levezetés funkciója** a fő rész terhelésének fokozatos leépítése és feldolgozása a mozgató-, keringési-légzési és idegrendszer szintjén: csökkenti a szívfrekvenciát (aktív levezetésnél legalább 120 ütés/perc alá), megakadályozza a vér végtagokban való pangását, segíti a salakanyagok eltávolítását. Pszichés célja a **paraszimpatikus túlsúlyú, regenerációt elősegítő állapot** elérése és a pozitív hangulatú zárás.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-258",
    "subjectId": "edzeselmelet",
    "topic": "Egy edzés szerkezete",
    "question": "Mi az edzés végi nyújtás funkciója?",
    "answer": "Az **edzés végi nyújtás** (passzív levezetés, statikus stretching) funkciója az edzés során igénybe vett izmok **izomfeszültségének csökkentése** és az **izommegrövidülések redukálása**, valamint a **hajlékonyság, ízületi mozgékonyság növelése**. Emellett segíti a **szívfrekvencia csökkentését** (100 ütés/perc alá) és a nyugodt, ellazult, regenerálódást támogató állapot kialakítását.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-259",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Mit jelenet a mozgásszerkezet fogalma?",
    "answer": "Nádori meghatározása szerint **mozgásszerkezeten** valamely mozgásforma **fázisainak és ritmusának összekapcsolását** értjük. Segítségével a mozgások térbeli, időbeli és dinamikai paraméterei rendszerezve leírhatók és elemezhetők.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-260",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Melyek a mozgásszerkezet összetevői?",
    "answer": "A **mozgásszerkezet három összetevője**: a **térbeliség** (testhelyzetek, mozgásirány, kiterjedés, forma), az **időbeliség** (időtartam, sebesség, gyorsulás) és a **dinamika** (az izomerő és a külső ellenállások kölcsönhatása).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-261",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Melyek a mozgásvégrehajtás szakaszai?",
    "answer": "A mozgások végrehajtása során három szakasz különíthető el: az **előkészítő szakasz**, a **fő szakasz** és a **befejező szakasz**. Egyszerűbb folyamatos (ciklikus) mozgásoknál az előkészítő és befejező egység összefolyik, így két szakaszból állónak érzékeljük.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-262",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Mit jelent a mozgásszerkezet térbelisége?",
    "answer": "A mozgásszerkezet **térbelisége** magában foglalja a test **kiinduló és befejező helyzetét** a talajhoz és a szerhez viszonyítva, a **testrészek egymáshoz viszonyított helyzetét** és annak változását, valamint a mozgás **irányát, kiterjedését és formáját**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-263",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Mit jelent a mozgásszerkezet időbelisége?",
    "answer": "A mozgásszerkezet **időbelisége** a **mozgásvégrehajtás időtartamát**, a **mozgás sebességét**, valamint a fontos **testpontok gyorsulásait** foglalja magában.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-264",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Mit jelent a mozgásszerkezet dinamikája?",
    "answer": "A mozgásszerkezet **dinamikája** az **izom által kifejtett erőt**, a **külső ellenállások hatóerejét**, valamint ezek **kölcsönhatását** jelenti a mozgás létrehozásában és befolyásolásában.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-265",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Mit jelent a mozgásvégrehajtás előkészítő szakasza?",
    "answer": "A mozgásvégrehajtás **előkészítő szakasza** a **kiindulási helyzet felvételét** és az **izmok előfeszülését** jelenti, amely megteremti a fő szakasz hatékony végrehajtásának feltételeit.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-266",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Mit jelent a mozgásvégrehajtás fő szakasza?",
    "answer": "A mozgásvégrehajtás **fő szakasza** maga a tulajdonképpeni **sportmozgás vagy gyakorlat végrehajtása**, amelyben a mozgás célja megvalósul.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-267",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Mit jelent a mozgásvégrehajtás befejező szakasza?",
    "answer": "A mozgásvégrehajtás **befejező szakasza** a **mozgás befejezése**, lefékezése és a **végpozíció** felvétele (ciklikus mozgásoknál közvetlenül átmegy a következő ciklus előkészítő szakaszába).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-268",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Hogyan csoportsítjuk a mozgásokat a mozgásszerkezet alapján?",
    "answer": "A mozgásszerkezet alapján a mozgásokat három fő csoportba soroljuk: **ciklikus mozgások**, **egyszeri aciklikus mozgások** és **összetett aciklikus mozgások** (utóbbinak három alcsoportja van: egyszeri aciklikusak kapcsolása, ciklikus + egyszeri aciklikus kapcsolása, illetve ezek kombinációja).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-269",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Mit jelent a ciklikus mozgás?",
    "answer": "A **ciklikus mozgások** jellemzője a **mozgásfázisok folyamatos ismétlődése**: az egyik fázis befejező szakasza „törés” nélkül megy át a következő fázis előkészítő szakaszába. Ilyen mozgás például a **futás**, az **evezés** és a **kerékpározás**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-270",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Mit jelent az aciklikus mozgás?",
    "answer": "Az **egyszeri aciklikus mozgásoknál** jól elkülöníthető az előkészítésből, végrehajtásból és befejezésből álló **egy darab mozgásfázis**, amely nem, vagy csak bizonyos szünet után ismétlődik meg. Ide tartozik például a **helyből dobás**, a **helyből ugrás** vagy egy-egy önálló tornaelem (pl. hátraszaltó, spárgaugrás).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-271",
    "subjectId": "edzeselmelet",
    "topic": "A mozgásszerkezet",
    "question": "Mit jelent az összetett aciklikus mozgás?",
    "answer": "Az **összetett aciklikus mozgások** különböző önálló mozgásfázisok összekapcsolásával jönnek létre, három alcsoporttal: 1. **egyszeri aciklikus fázisok** kapcsolása (pl. szertorna-gyakorlat); 2. **ciklikus és egyszeri aciklikus fázis** kapcsolása (pl. távolugrás, gerelyhajítás); 3. **e kettő kombinációja** folyamatos mozgásprogrammá (pl. aerobik, műkorcsolya, RSG, tánc koreográfiák).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-272",
    "subjectId": "edzeselmelet",
    "topic": "A motoros képességek rendszere",
    "question": "Mit jelenet a motoros képességek rendszere?",
    "answer": "A **motoros (motorikus) képességek rendszere** két nagyobb, valamint egy besorolásában vitatott területre bomlik: a **kondicionális képességekre** (állóképesség, erő, gyorsaság), a **koordinációs képességekre** (egyensúly, térbeli tájékozódás, kinesztézis, reagálás, ritmusképesség, gyorsasági koordináció) és az **ízületi mozgékonyságra (hajlékonyság, lazaság)**, amelyet sok szerző önálló képességként tart nyilván.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-273",
    "subjectId": "edzeselmelet",
    "topic": "A motoros képességek rendszere",
    "question": "Mit jelenet a motoros képesség?",
    "answer": "A **motoros (motorikus) képesség** az egyén alapvető, részben **genetikailag kódolt** testi-mozgásos jellemvonása (pl. erő, állóképesség, gyorsaság, hajlékonyság, koordináció), amely a **mozgás-kivitelezés színvonalát** határozza meg. A tanult **mozgáskészséggel** szemben edzéssel csak a genetikai potenciál határáig fejleszthető.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-274",
    "subjectId": "edzeselmelet",
    "topic": "A motoros képességek rendszere",
    "question": "Mit jelent az affektív-emocionális képesség?",
    "answer": "Az **emocionális-affektív képességek** azok a lelki-érzelmi tulajdonságok (pl. **öröm/harag**, **önkontroll**, **szabálytisztelet**, **motiváció**), amelyek a sporttevékenység során jelentkező **érzelmi reakciók jellegét és mélységét** határozzák meg.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-275",
    "subjectId": "edzeselmelet",
    "topic": "A motoros képességek rendszere",
    "question": "Mit jelentenek a kognitív képességek a sportban?",
    "answer": "A **kognitív képességek** a sportban azok az értelmi-megismerő funkciók (**érzékelés, észlelés, emlékezés, analizálás, kombinálás, döntés** stb.), amelyek a **gondolkodás és a sportbeli szituációk megoldásának minőségét** határozzák meg.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-276",
    "subjectId": "edzeselmelet",
    "topic": "A motoros képességek rendszere",
    "question": "Mit jelent a genetikai potenciál?",
    "answer": "A **genetikai potenciál** a képességek kemény munkával elérhető, de a genetikai korlátok miatt **át nem léphető „elvi” határa**. Minél közelebb jut a sportoló ehhez a határvonalhoz, annál több befektetett munkát igényel a további fejlődés, miközben a lépések egyre kisebbek (ezt fejezi ki az **optimális edzésráfordítás** elve).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-277",
    "subjectId": "edzeselmelet",
    "topic": "Stratégia és taktika",
    "question": "Mit jelent a sportban a stratégia?",
    "answer": "A **stratégia** a sportban a **célok kitűzését** és azok elérésének **átfogó, hosszabb távú tervezését** jelenti. A stratégia jelöli ki a nagy irányt, amelynek megvalósítását a konkrét helyzetekben a taktika szervezi meg.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-278",
    "subjectId": "edzeselmelet",
    "topic": "Stratégia és taktika",
    "question": "Mit jelent a sportban a taktika?",
    "answer": "A **taktika** a kitűzött célok **megvalósításának megszervezését** jelenti; a sportoló azon cselekvéseinek rendszere, amellyel rendelkezésre álló **mozgástechnikai tudását és kondicionális képességeit** egy adott cél elérése, kedvező versenyhelyzet kialakítása érdekében fel tudja használni.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-279",
    "subjectId": "edzeselmelet",
    "topic": "Stratégia és taktika",
    "question": "Mi az alapszintű játékintelligencia?",
    "answer": "Az **alapszintű játékintelligencia** a taktikai képességek elsajátításának **első szintje**, amely a **megtanult megoldások helyzetnek megfelelő, adekvát alkalmazását** jelenti a verseny- vagy játékhelyzetekben.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-280",
    "subjectId": "edzeselmelet",
    "topic": "Stratégia és taktika",
    "question": "Mi a középszintű játékintelligencia?",
    "answer": "A **középszintű játékintelligencia** a taktikai képességek elsajátításának **második szintje** (amelyet a jegyzet a háromfokozatú felosztásban a középső lépcsőként, „magas szintű játékintelligencia” megnevezéssel is illet): a **megtanult megoldások új kombinációkba való kapcsolását** jelenti a játék- és versenyhelyzetekben.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-281",
    "subjectId": "edzeselmelet",
    "topic": "Stratégia és taktika",
    "question": "Mi a magas szintű, kreatív játékintelligencia?",
    "answer": "A **magas szintű, kreatív játékintelligencia** a taktikai képességek elsajátításának **harmadik, legmagasabb szintje**: az **új kombinációk alkalmazása közben eredeti, egyéni megoldások létrehozását** jelenti (igen magas szintű kreativitás és intelligencia).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-282",
    "subjectId": "edzeselmelet",
    "topic": "A versenyzés és a rajtállapot",
    "question": "Mi a versenyzés fogalma?",
    "answer": "A **versenyzés** a sportolók vagy csapatok **azonos feltételekkel történő**, meghatározott **sportági szabályok szerinti vetélkedése**, amelyre az edzéseken és versenyeken abból a célból készülnek fel, hogy a többi résztvevőt legyőzzék.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-283",
    "subjectId": "edzeselmelet",
    "topic": "A versenyzés és a rajtállapot",
    "question": "Melyek a versenyek típusai?",
    "answer": "A versenyek öt fő típusa: **versenyszerű edzések (edzőmérkőzések)**, **felkészülési versenyek** (technikai/taktikai feladatok vagy sportforma ellenőrzése), **fő versenyek** (pontszerzés, nevezési szint, válogatottság), **célversenyek** (az év 1–3 legjelentősebb versenye csúcsformában) és **egyéb versenyek** (formaellenőrző, felmérő, osztályozó, pénzdíjas, emlékversenyek, barátságos mérkőzések).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-284",
    "subjectId": "edzeselmelet",
    "topic": "A versenyzés és a rajtállapot",
    "question": "Mit jelent a rajtállapot fogalma?",
    "answer": "A **rajtállapot** a versenyző külső (ellenfél, nézők, bírók, média, környezet) és belső (félelem, szorongás, bizonytalanság) ingerekre adott, személyiségétől, felkészültségétől és rutinjától függő rajt előtti **fizikai és pszichés izgalmi állapota**. Három fajtája a pozitív hatású **rajtkészség**, valamint a teljesítményt rontó **rajtláz** és **rajtapátia**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-285",
    "subjectId": "edzeselmelet",
    "topic": "A versenyzés és a rajtállapot",
    "question": "Mit jelent a rajtláz?",
    "answer": "A **rajtláz** a teljesítményt rontó, **túlzott szimpatikus idegrendszeri túlsúlyú** rajtállapot: fizikailag magas pulzus, izzadás, végtagremegés és alsó végtagi gyengeségérzés, pszichésen idegesség, önkontroll-hiány, szétszórtság és pótcselekvések jellemzik. A sportoló túlpörgi magát, elveszti a taktikai fonalat, görcsös és koordinálatlan lesz; megfelelő **edzői hozzáállással, rituálékkal és versenyrutinnal** általában jól kezelhető.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-286",
    "subjectId": "edzeselmelet",
    "topic": "A versenyzés és a rajtállapot",
    "question": "Mi a rajtapátia?",
    "answer": "A **rajtapátia** a teljesítményt súlyosan rontó, passzív-gátolt rajtállapot: fizikai tünetei a fáradtság, hányás, hasmenés, szédülés, látási-hallási zavarok vagy szélsőséges reakciók (sírás, nevetés), pszichésen félelem, pesszimizmus, rossz hangulat és kibúvók keresése jellemzi. A versenyző belassul, nem tud energikusan küzdeni; oldásához **külső segítségre (sportpszichológus)** van szükség, mivel a probléma a személyiségben gyökerezik.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-287",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "question": "Mi a dopping?",
    "answer": "Dubecz meghatározása szerint **doppingnak** minősül minden olyan, a sportoló által igénybe vett **kémiai és/vagy biológiai szer vagy beavatkozás**, amelynek hatására az emberi teljesítmény a szervezet **genetikailag meghatározott természetes lehetőségeit meghaladó módon** fejlődik vagy alakul. Doppingnak számít minden szer és módszer, amely a **WADA doppinglistáján** szerepel.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-288",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "question": "Milyen fő fajtái vannak a doppingszereknek?",
    "answer": "A doppingszerek és -módszerek két fő csoportra oszthatók: a közvetlenül a verseny előtt alkalmazott **klasszikus szerekre** (központi idegrendszeri stimulánsok, szimpatomimetikumok, idegrendszeri stimulánsok, fájdalomcsillapítók/narkotikumok), valamint a felkészülés során bevetett **újabb típusú szerekre és módszerekre** (hormonkészítmények/anabolikus szteroidok, béta-blokkolók, vérdopping/EPO, genotropin-peptid hormonok, diuretikumok, géndopping).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-289",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "question": "Milyen hatása van a központi idegrendszeri stimulánsoknak?",
    "answer": "A **központi idegrendszeri stimulánsok** (pl. amfetamin-származékok, koka, alkohol) kitolják a fáradtságérzetet, növelik az éberséget, munkakedvet és az aerob állóképességet, valamint gyorsítják a regenerációt. Hatásuk azonban rövid, rontják az ítélőképességet, túlzott ingerlékenységet, alvászavart, vérnyomás- és pulzusemelkedést, tartós teljesítménycsökkenést, gyakori használatuk pedig **végkimerülést és halált** okozhat.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-290",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "question": "Milyen hatása vana szimpatomimetikumoknak?",
    "answer": "A **szimpatomimetikumok** (efedrin-fenil származékok, koffein, pervitin, coramin; egyes asztmagyógyszerek és fogyasztószerek) **érfal- és hörgőtérfogat-tágító** hatásuk révén növelik a keringési és légzőrendszer teljesítményét, javítják az **aerob kapacitást**, élénkítő és szellemi izgató hatásúak. Mellékhatásaik a heves szívdobogás, aritmia, magas vérnyomás, fejfájás, szédülés, nyugtalanság, álmatlanság, izomremegés és bőrirritációk.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-291",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "question": "Milyen hatása van az idegrendszeri stimulánsoknak?",
    "answer": "Az **idegrendszeri stimulánsok** (sztrichnin-származékok, jumex, nialamox) javítják a központi idegrendszer és az izmok közötti **ingerületátvitelt**, serkentik az extrapiramidális rendszert, így **gyorsabb és nagyobb erejű izom-összehúzódást** tesznek lehetővé (főként robbanékony erőt igénylő sportágakban). Túladagolásuk **mérgezést** okoz, mellékhatásuk a vérnyomás-probléma és az izomremegés.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-292",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "question": "Melyek a fájdalomcsillapítól, narkotikumok hatásai?",
    "answer": "A **fájdalomcsillapítók, narkotikumok, analgetikumok** (ópium-, morfin-, kodein-származékok, kortikoszteroid-keverékek) megfelelő kombinációja **hörgőtágító, tejsavszint- és fájdalomérzet-csökkentő** hatású, így lehetővé teszi az oxigénhiányos megfeszített munkát és a savasodással járó izomfájdalom elviselését (főként küzdősportokban, középtávú számokban), ill. sérüléses gyulladás csökkentésére is használják. Megvonásuk elégtelen légzőszervi teljesítményt és **komoly pszichés elvonási tüneteket** okoz.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-293",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "question": "Hogyan hatnak az anablikus szteroidok és tesztoszteron-származékok?",
    "answer": "Az **anabolikus szteroidok és tesztoszteron-származékok** fokozzák a **fehérjék beépülését az izomba**, csökkentik az aminosav-felhasználást és serkentik a csontképződést, ezáltal növelik az **izomtömeget, az izomerőt és a csontozat teherbírását** (nőknél különösen markánsan). Súlyos mellékhatásaik közé tartoznak a személyiségzavarok, agresszió, **szívbetegségek és szívroham**, magas vérnyomás, **máj- és vesekárosodás**, májdaganat, meddőség/impotencia, elhúzódó izom- és szalagsérülések, valamint a férfiasodó/torzuló külső jelek.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-294",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "question": "Mire használják a béta-blokkolókat?",
    "answer": "A **béta-blokkolók** a keringési rendszer béta-receptorain keresztül **paraszimpatikus irányba** tolják el a szervezet működését: csökkentik a szív- és légzésfrekvenciát, a szívizom-kontrakciók erejét és a perctérfogatot, ezáltal mérséklik a **rajtlázat, a szívdobogásérzést és az izgalmat**. Olyan sportágakban használják, ahol nem anaerob teljesítményre, hanem **pontosságra, nyugalomra és hidegvérre** van szükség (pl. sportlövészet, íjászat).",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-295",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "question": "Mi a vérdopping?",
    "answer": "A **vérdopping** a keringő vér mennyiségének (vörösvértest-számának) növelésével fokozza a szervezet **oxigénfelvevő kapacitását**, jelentősen javítva az **aerob állóképességi teljesítményt** (pl. sífutás, kerékpározás, hosszútávfutás). Régebben saját vér visszaadásával végezték, ma az **erythropoetin (EPO)** hormonnal serkentik a vérképzést; súlyos kockázata a vér besűrűsödése, a haematokrit drasztikus emelkedése és az életveszélyes, akár halálos **mikrotrombózis**.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-296",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "question": "Ma a géndopping?",
    "answer": "A **géndopping** a sejtek **örökítőanyag-szerkezetének (DNS, RNS) módosítása**, amely bizonyos szövetek (hormon-, izom-, anyagcsere- vagy idegrendszer) fejlődésének és működésének jelentős megváltoztatását idézi elő. A doppingfejlesztés e területen megelőzi az ellenőrzési technikákat, a későbbi emberi mellékhatások pedig nagyrészt beláthatatlanok és ismeretlenek.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-297",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "question": "Hogyan hatnak a genotropin-peptid hormonok?",
    "answer": "A **genotropin-peptid hormonok** (ACTH, HCG, STH, TSH, inzulin, IGF) a szervezet természetes hormonjainak mesterséges, peptidkötésű másolatai, amelyek serkentik az **izomszövet növekedését**, a **fehérjebeépítést** és a sejtek **szénhidrát- és zsíranyagcseréjét**. Mesterséges bevitelük csökkentheti vagy leállíthatja a szervezet saját hormontermelését, felborítva a hormonális és anyagcsere-szabályozást, ami akár **kómát vagy halált** okozhat.",
    "isExamQuestion": true
  },
  {
    "id": "edz-fc-298",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "question": "Hogyan hatnak a diuretikumok?",
    "answer": "A **diuretikumok (vízhajtók)** nem váltanak ki közvetlen teljesítményfokozó doppinghatást, hanem a **test víztartalmának gyors csökkentésével** segítik a gyors fogyasztást a **súlycsoportos sportágakban**, illetve a látványos, „szálkás” megjelenés elérését a „színpadi” sportokban (pl. testépítés). Szedésük súlyos **vese-, máj- és idegrendszeri** (érzékelési, gondolkodási, viselkedési) problémákat okozhat.",
    "isExamQuestion": true
  }
];

export const EDZESELMELET_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    "id": "edz-q-001",
    "subjectId": "edzeselmelet",
    "topic": "Az edzéselmélet kialakulása",
    "type": "multiple-choice",
    "question": "A tudományok rendszerén belül melyik kategóriába tartozik a testnevelés- és sporttudomány?",
    "options": [
      "Elméleti alaptudományok közé",
      "Kizárólag a társadalomtudományok közé",
      "A határtudományok (interdiszciplináris tudományok) közé",
      "Kizárólag a természettudományok közé"
    ],
    "correctIndex": 2,
    "explanation": "A testnevelés- és sporttudomány a XX. században kialakult határtudományok (interdiszciplináris tudományok) közé tartozik, mivel több tudományág eredményeit és fogalmait ötvözi."
  },
  {
    "id": "edz-q-002",
    "subjectId": "edzeselmelet",
    "topic": "Az edzés fogalma",
    "type": "multiple-choice",
    "question": "Mi a legfőbb szemléletbeli különbség Nádori László és Dubecz József edzésdefiníciója között?",
    "options": [
      "Nádori kizárólag a szabadidősportra, Dubecz kizárólag az élsportra fogalmazta meg a definícióját.",
      "Nádori meghatározása az élsport-teljesítményfokozásra fókuszál, míg Dubeczé a testgyakorlatok mellett az elméleti képzést, környezeti hatásokat és a szabadidősportolókat is befogadja.",
      "Dubecz szerint az edzéshez nincs szükség szervezettségre, csak testgyakorlatokra.",
      "Nádori nem említi a teljesítőkészséget, csak a fizikai képességeket."
    ],
    "correctIndex": 1,
    "explanation": "A két definíció között több mint 40 év szemléletváltása áll: Nádori a ’80-as évek teljesítményközpontú élsportjából indult ki, míg Dubecz (2009) a fitnesz- és szabadidősportot is lefedő, átfogóbb meghatározást adott."
  },
  {
    "id": "edz-q-003",
    "subjectId": "edzeselmelet",
    "topic": "Versenysport vs. fitnesz szemlélet",
    "type": "true-false",
    "question": "A klasszikus edzéselméletben a mikrociklusra megadott 2–3 erős, 2–3 maximális és 1–2 határterheléses ajánlás a szabadidősportolók és fitneszvendégek edzésében is közvetlenül alkalmazható.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 1,
    "explanation": "Hamis! A jegyzet kifejezetten kiemeli, hogy ezek az értékek kizárólag versenyzők felkészülésére vonatkoznak, szabadidősportolók esetében nem helytállóak és szemléletváltást igényelnek."
  },
  {
    "id": "edz-q-004",
    "subjectId": "edzeselmelet",
    "topic": "Teljesítmény összetevői",
    "type": "multiple-choice",
    "question": "Melyik állítás írja le helyesen a teljesítőképesség és a teljesítőkészség közötti különbséget Nádori szerint?",
    "options": [
      "A teljesítőképesség nevelési folyamat, a teljesítőkészség képzési folyamat eredménye.",
      "A teljesítőképesség a fizikai, technikai-taktikai és értelmi képességek együttese (képzés), míg a teljesítőkészség a sportoló edzőhöz, sportághoz és életrendhez való viszonya (nevelés).",
      "A teljesítőképesség genetikailag nem befolyásolt, míg a teljesítőkészség kizárólag örökletes.",
      "Csúcsteljesítményhez elegendő a magas teljesítőképesség, a teljesítőkészség másodlagos."
    ],
    "correctIndex": 1,
    "explanation": "Nádori szerint a teljesítőképesség képzési (tanulási-tanítási), a teljesítőkészség nevelési folyamat eredménye, és a csúcsteljesítményhez mindkettő magas színvonala szükséges."
  },
  {
    "id": "edz-q-005",
    "subjectId": "edzeselmelet",
    "topic": "Edzettség",
    "type": "true-false",
    "question": "Az edzettségben létrejövő kedvező változás minden esetben azonnal, párhuzamosan megjelenik a versenyteljesítmény javulásában is.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 1,
    "explanation": "Hamis! Nádori szerint az edzettség és a versenyteljesítmény javulása fáziseltolódással jellemezhető: például az alapozó erőfejlesztés átmenetileg akár gyengítheti is a finom mozgáskoordinációt."
  },
  {
    "id": "edz-q-006",
    "subjectId": "edzeselmelet",
    "topic": "Edzéseszközök",
    "type": "multiple-choice",
    "question": "Az alábbiak közül melyik NEM minősül edzéseszköznek Nádori meghatározása alapján?",
    "options": [
      "A szembeszél, a hideg és a magaslati edzőtáborozás",
      "Az autogén tréning és a figyelemfókuszálási technikák",
      "A pulzusmérő óra és az ellenőrző tesztek",
      "Mindhárom fenti tényező edzéseszköznek minősül"
    ],
    "correctIndex": 3,
    "explanation": "Nádori tág fogalma szerint a testgyakorlatok és kéziszerek mellett a természet erői, a mentális felkészülési technikák, az ismeretek és a mérőműszerek is edzéseszközök."
  },
  {
    "id": "edz-q-007",
    "subjectId": "edzeselmelet",
    "topic": "Terhelés és igénybevétel",
    "type": "multiple-choice",
    "question": "Miért nem okoz mindig azonos belső igénybevételt két különböző napon ugyanaz a külső edzésterhelés (pl. 10 km futás 5 perc/km-es tempóban)?",
    "options": [
      "Mert a külső terhelés csak a környezeti hőmérséklettől függ.",
      "Mert a belső igénybevétel függ a sportoló aktuális terhelhetőségétől, kipihentségétől, fizikai, lelki és szociális állapotától is.",
      "Mert a külső és belső terhelés egymástól teljesen független jelenség.",
      "Mert az edzésigénybevétel kizárólag a genetikai testalkatot tükrözi."
    ],
    "correctIndex": 1,
    "explanation": "Ugyanaz a személy sem reagál mindig ugyanolyan belső terheléssel (igénybevétellel) az azonos külső munkára, mivel válaszait aktuális fizikai, pszichés és szociális állapota befolyásolja."
  },
  {
    "id": "edz-q-008",
    "subjectId": "edzeselmelet",
    "topic": "A terhelés összetevői",
    "type": "multiple-choice",
    "question": "Melyik terhelési összetevő jelenti a terhelési és pihenési fázisok közötti időbeli viszonyt (a pihenők hosszát)?",
    "options": [
      "Edzésterjedelem",
      "Ingeridőtartam",
      "Ingersűrűség",
      "Edzésgyakoriság"
    ],
    "correctIndex": 2,
    "explanation": "Az ingersűrűség a terhelési és pihenési fázis időbeli viszonya (edzésen belül a gyakorlatok, perióduson belül az edzések közötti pihenőidő)."
  },
  {
    "id": "edz-q-009",
    "subjectId": "edzeselmelet",
    "topic": "A terhelés összetevői",
    "type": "true-false",
    "question": "Alapszabály, hogy minél magasabb az edzés intenzitása, annál nagyobb az ingersűrűség (azaz annál rövidebbek a pihenőidők).",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 1,
    "explanation": "Hamis! Éppen fordítva: minél nagyobb az edzés intenzitása, annál KISEBB az ingersűrűség (vagyis annál hosszabb a pihenőidő), és annál kisebb a terjedelem."
  },
  {
    "id": "edz-q-010",
    "subjectId": "edzeselmelet",
    "topic": "Adaptáció és stressz",
    "type": "multiple-choice",
    "question": "Mit nevezett Selye János heterosztázisnak?",
    "options": [
      "A szervezet eredeti, változatlan belső egyensúlyát.",
      "A tartós külső stresszhatásra létrejövő új egyensúlyi helyzetet a szervezetben.",
      "A tejsav felhalmozódását a vázizomzatban.",
      "A túledzettség paraszimpatikus formáját."
    ],
    "correctIndex": 1,
    "explanation": "Selye János szerint a tartósan fennálló külső behatás a szervezet egyensúlyra törekvése révén egy új egyensúlyi helyzetet, ún. heterosztázist hoz létre."
  },
  {
    "id": "edz-q-011",
    "subjectId": "edzeselmelet",
    "topic": "Adaptáció lépcsői",
    "type": "multiple-choice",
    "question": "A jegyzet szerint mennyi időt vesz igénybe a központi idegrendszer alkalmazkodása (pl. jobb koordináció, percepció), illetve az adaptáció stabilizálódása?",
    "options": [
      "2–3 hét, illetve 4–6 hét",
      "4–6 hét, illetve 2–3 hónap",
      "3–6 hónap, illetve minimum 6–12 hónap",
      "1–2 hét, illetve 3 hónap"
    ],
    "correctIndex": 2,
    "explanation": "Az anyagcsere 2–3 hét, a látható testi változások 4–6 hét, a központi idegrendszer alkalmazkodása kb. 3–6 hónap alatt jelentkezik, stabilizálódásukhoz pedig legalább 6–12 hónap kell."
  },
  {
    "id": "edz-q-012",
    "subjectId": "edzeselmelet",
    "topic": "Hosszú távú adaptáció",
    "type": "multiple-choice",
    "question": "A teljesítménytartalékok akaratlagos kiürítésében milyen arányra képesek az edzett atléták az aluledzett sportolókhoz képest?",
    "options": [
      "Edzettek 90–95%, aluledzettek kb. 70%",
      "Edzettek 70–75%, aluledzettek kb. 40%",
      "Edzettek 100%, aluledzettek kb. 85%",
      "Mindkét csoport kb. 80%-ra képes"
    ],
    "correctIndex": 0,
    "explanation": "A hosszú távú adaptáció kettős előnye, hogy nemcsak növeli a tartalékokat, hanem edzett atlétáknál 90–95%-os kiürítést tesz lehetővé, míg az aluledzettek csak kb. 70%-ig tudják lemeríteni szervezetüket."
  },
  {
    "id": "edz-q-013",
    "subjectId": "edzeselmelet",
    "topic": "Elfáradás",
    "type": "multiple-choice",
    "question": "Melyik munkabírási fázisra jellemző, hogy a teljesítmény még nem csökken, de fenntartásához a sportolónak egyre nagyobb akarati erőfeszítésre van szüksége?",
    "options": [
      "Alapmunkabírási fázis",
      "Kiegyenlített (kompenzációs) fázis",
      "Kiegyenlítetlen (letörési) fázis",
      "Szuperkompenzációs fázis"
    ],
    "correctIndex": 1,
    "explanation": "A második, kiegyenlített (kompenzációs) fázisban a megjelenő fáradtságérzetet a sportoló még akarati erőfeszítéssel képes ellensúlyozni, így a teljesítmény átmenetileg azonos szinten marad."
  },
  {
    "id": "edz-q-014",
    "subjectId": "edzeselmelet",
    "topic": "Elfáradás",
    "type": "multiple-choice",
    "question": "Az alábbiak közül melyik tartozik az elfáradás OBJEKTÍV (mérhető) mutatói közé?",
    "options": [
      "Fülzúgás és émelygés",
      "A bőrszín kipirulása vagy sápadtsága",
      "Apátia a külső ingerek iránt",
      "Emelkedett tejsav-koncentráció, csökkent glikogénszint és lassuló reakcióidő"
    ],
    "correctIndex": 3,
    "explanation": "A fülzúgás, émelygés, bőrszínváltozás és apátia szubjektív (látható/érzett) tünet, míg a tejsavszint, glikogénkoncentráció, pH-érték, pulzus és reakcióidő objektív, mérhető mutató."
  },
  {
    "id": "edz-q-015",
    "subjectId": "edzeselmelet",
    "topic": "Túledzettség",
    "type": "multiple-choice",
    "question": "Egy hosszútávfutó hetek óta nagy terjedelmű, monoton edzéseket végez elégtelen regenerációval; kedvetlen, flegmatikus, étvágya és testsúlya normális, terhelés után pulzusa feltűnően gyorsan megnyugszik. Melyik túledzettségre utal ez?",
    "options": [
      "Basedovoid (szimpatikus) túledzettségre",
      "Addisonoid (paraszimpatikus) túledzettségre",
      "Akut rajtlázra",
      "Szuperkompenzációs csúcsállapotra"
    ],
    "correctIndex": 1,
    "explanation": "A nagy terjedelem, a monotónia és a regeneráció hiánya paraszimpatikus túlsúlyú addisonoid túledzettséget okoz, amelyet flegmatikus reakciók, normális étvágy/testsúly és gyors pulzusmegnyugvás jellemez."
  },
  {
    "id": "edz-q-016",
    "subjectId": "edzeselmelet",
    "topic": "Túledzettség",
    "type": "true-false",
    "question": "A basedovoid (szimpatikus túlsúlyú) túledzettséget könnyebb diagnosztizálni, mint az addisonoid túledzettséget, mert a sportoló betegnek, nyugtalannak, fáradtnak érzi magát, és gyorsul a nyugalmi pulzusa.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 0,
    "explanation": "Igaz! A basedovoid típus látványos szimpatikus tünetekkel jár (gyorsult nyugalmi pulzus, éjszakai izzadás, étvágy- és súlycsökkenés, nyugtalanság), míg az addisonoid sokáig rejtve marad."
  },
  {
    "id": "edz-q-017",
    "subjectId": "edzeselmelet",
    "topic": "Szuperkompenzáció",
    "type": "multiple-choice",
    "question": "Mikor kell elindítani a következő edzésterhelést az optimális teljesítménynövekedés érdekében?",
    "options": [
      "Közvetlenül a katabolikus fázis mélypontján, hogy fokozzuk a kimerülést.",
      "Amikor a regeneráció éppen elérte a kiinduló edzettségi szintet.",
      "A szuperkompenzációs görbe csúcspontján (amikor az ív ellaposodni kezd).",
      "A szuperkompenzáció teljes lecsengése után."
    ],
    "correctIndex": 2,
    "explanation": "Optimális teljesítménynövekedést akkor érünk el, ha a következő terhelést pontosan a szuperkompenzációs fázis csúcspontjára időzítjük; túl korán csökkenéshez, túl későn stagnáláshoz vezet."
  },
  {
    "id": "edz-q-018",
    "subjectId": "edzeselmelet",
    "topic": "Roux-szabály és hatékony inger",
    "type": "multiple-choice",
    "question": "A hatékony terhelési inger elve (Roux-szabály) szerint milyen hatást vált ki a küszöb feletti ERŐS inger?",
    "options": [
      "Hatástalan marad.",
      "Kizárólag átmeneti működésiszint-emelkedést okoz.",
      "Fiziológiai és anatómiai változást (valódi alkalmazkodást) eredményez.",
      "Azonnali funkciókárosodást és izomszakadást idéz elő."
    ],
    "correctIndex": 2,
    "explanation": "A 4 ingerszint: küszöb alatti (hatástalan), küszöb feletti gyenge (működési szint emelkedése), küszöb feletti erős (fiziológiai és anatómiai változás), túlságosan erős (funkciókárosodás)."
  },
  {
    "id": "edz-q-019",
    "subjectId": "edzeselmelet",
    "topic": "Állandóan fokozódó terhelés",
    "type": "multiple-choice",
    "question": "Milyen sorrendben célszerű fokozatosan emelni a terhelési összetevőket (egyszerre csak egyet módosítva)?",
    "options": [
      "Intenzitás → pihenők csökkentése → terjedelem → heti edzésszám",
      "Heti edzésszám → egy edzésen belüli terjedelem → pihenők csökkentése → intenzitás növelése",
      "Terjedelem → intenzitás → heti edzésszám → pihenők csökkentése",
      "Pihenők csökkentése → heti edzésszám → intenzitás → terjedelem"
    ],
    "correctIndex": 1,
    "explanation": "A biztonságos, kiszámítható fokozatos terhelésnövelés sorrendje: 1) heti edzésszám növelése, 2) edzésen belüli terjedelem növelése, 3) pihenők csökkentése, 4) edzésintenzitás növelése."
  },
  {
    "id": "edz-q-020",
    "subjectId": "edzeselmelet",
    "topic": "Optimális edzésráfordítás",
    "type": "multiple-choice",
    "question": "Mit mond ki az optimális edzésráfordítás 20–80%-os szabálya?",
    "options": [
      "Az edzésidő 20%-a legyen bemelegítés, 80%-a fő rész.",
      "20% edzésráfordítással elérhető a személyes teljesítőképesség 80%-a, míg a maradék 20%-hoz aránytalanul nagy munka kell.",
      "80% pihenés mellett 20% teljesítménynövekedés várható évente.",
      "A szabadidősportolóknak a genetikai potenciál 80%-a fölé kell törekedniük."
    ],
    "correctIndex": 1,
    "explanation": "20% edzésráfordítással elérhető az egyéni teljesítménypotenciál 80%-a; a maradék 20% „kipréselése” hatalmas ráfordítást igényel, ami kizárólag a versenysportban indokolt."
  },
  {
    "id": "edz-q-021",
    "subjectId": "edzeselmelet",
    "topic": "Edzésperiodizáció",
    "type": "multiple-choice",
    "question": "Melyik edzésperiódusban TILOS már új mozgásokat tanítani, és csak a korábban tanultakat szabad csiszolni?",
    "options": [
      "Az alapozó időszak első részében",
      "Az alapozó időszak második részében",
      "A formába hozó időszakban",
      "Az átmeneti időszakban"
    ],
    "correctIndex": 2,
    "explanation": "A formába hozó időszak (2–4 hét) a magas, versenyhez közeli intenzitásról és a sportág-specifikussá alakításról szól; ekkor már nem szabad új mozgásokat tanítani, csak az alapozásban tanultakat csiszolni."
  },
  {
    "id": "edz-q-022",
    "subjectId": "edzeselmelet",
    "topic": "Edzésciklusok",
    "type": "multiple-choice",
    "question": "Melyik ciklusrend helyes sorrendben a legnagyobbtól a legkisebb felé haladva?",
    "options": [
      "Mezociklus → makrociklus → mikrociklus → edzésegység",
      "Makrociklus → mikrociklus → mezociklus → edzésegység",
      "Makrociklus → mezociklus → mikrociklus → edzésegység",
      "Mikrociklus → mezociklus → makrociklus → edzésegység"
    ],
    "correctIndex": 2,
    "explanation": "A makrociklus (fél vagy 1 év) mezociklusokra (periódusokra, pl. alapozó, verseny), azok mikrociklusokra (jellemzően 1 hét), a mikrociklusok pedig egyes edzésegységekre bomlanak."
  },
  {
    "id": "edz-q-023",
    "subjectId": "edzeselmelet",
    "topic": "Egy edzés szerkezete",
    "type": "true-false",
    "question": "Ha az edzés fő része nagyon intenzív és nagy összpontosítást igényel, akkor a fő rész rövidebb lesz, de a bemelegítésnek és a levezetésnek arányosan hosszabbnak kell lennie.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 0,
    "explanation": "Igaz! A nagy intenzitású, koncentrált munka rövidebb ideig tartható fenn jó minőségben, viszont alaposabb előkészítést (bemelegítés) és feldolgozást (levezetés) igényel."
  },
  {
    "id": "edz-q-024",
    "subjectId": "edzeselmelet",
    "topic": "Levezetés",
    "type": "multiple-choice",
    "question": "Vegetatív idegrendszeri szempontból milyen irányú eltolódásra törekszünk az edzés levezetése során?",
    "options": [
      "A paraszimpatikus túlsúlyból a szimpatikus túlsúly felé",
      "A szimpatikus túlsúlyból a nyugodt, regenerációt támogató paraszimpatikus túlsúly felé",
      "Az idegrendszer maximális aktiválása felé",
      "A levezetésnek nincs hatása a vegetatív idegrendszerre"
    ],
    "correctIndex": 1,
    "explanation": "A levezetés célja a terhelés alatti szimpatikus izgalmi túlsúly lecsendesítése és a regenerációs folyamatokat elősegítő paraszimpatikus túlsúlyú állapot elérése."
  },
  {
    "id": "edz-q-025",
    "subjectId": "edzeselmelet",
    "topic": "Mozgásszerkezet",
    "type": "multiple-choice",
    "question": "Melyik mozgáscsoportba tartozik a távolugrás (nekifutás + elugrás) és a gerelyhajítás (nekifutás + dobás)?",
    "options": [
      "Tiszta ciklikus mozgások közé",
      "Egyszeri aciklikus mozgások közé",
      "Ciklikus és egyszeri aciklikus fázis összekapcsolásából álló összetett aciklikus mozgások közé",
      "Statikus izometriás mozgások közé"
    ],
    "correctIndex": 2,
    "explanation": "A távolugrás és a gerelyhajítás összetett aciklikus mozgás, amely egy ciklikus (futó) és egy egyszeri aciklikus (ugrás/dobás) mozgásfázis összekapcsolásával jön létre."
  },
  {
    "id": "edz-q-026",
    "subjectId": "edzeselmelet",
    "topic": "Képesség és készség",
    "type": "true-false",
    "question": "A képesség tanult viselkedésforma, míg a mozgáskészség genetikailag kódolt, alig változtatható alapvonás.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 1,
    "explanation": "Hamis! Pont fordítva: a képesség genetikailag kódolt alapvető jellemvonás (melynek elvi határa a genetikai potenciál), a mozgáskészség pedig rendszeres gyakorlással tanult viselkedésforma."
  },
  {
    "id": "edz-q-027",
    "subjectId": "edzeselmelet",
    "topic": "Motoros képességek szervrendszerei",
    "type": "multiple-choice",
    "question": "Melyik a gyorsaság és a koordinációs képességek uralkodó biológiai szervrendszere a jegyzet szerint?",
    "options": [
      "Az anyagcsere-rendszer",
      "A mozgatórendszer",
      "A központi idegrendszer",
      "A légzőrendszer"
    ],
    "correctIndex": 2,
    "explanation": "A jegyzet párosítása szerint az állóképességet az anyagcsere, az erőt és a hajlékonyságot a mozgatórendszer, a gyorsaságot és a koordinációt pedig elsősorban a központi idegrendszer szabja meg."
  },
  {
    "id": "edz-q-028",
    "subjectId": "edzeselmelet",
    "topic": "Hill-tétel",
    "type": "true-false",
    "question": "A Hill-tétel értelmében egy bizonyos fejlettségi szint felett a maximális erő, a maximális gyorsaság és a maximális állóképesség egyszerre is csúcsra járatható ugyanabban az izomban.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 1,
    "explanation": "Hamis! A Hill-tétel szerint azonos izomra Pmax × Vmax, Pmax × tmax és Vmax × tmax szorzata állandó, vagyis az egyik funkció csúcsra járatása korlátozza a másik kettő fejlődését."
  },
  {
    "id": "edz-q-029",
    "subjectId": "edzeselmelet",
    "topic": "Aerob vs. anaerob energianyerés",
    "type": "multiple-choice",
    "question": "Melyik energianyerési mód a leggazdaságtalanabb, amely tejsavképződés nélkül, ATP és kreatinfoszfát (CP) bontásával mindössze 10–15 másodpercig biztosít maximális intenzitást?",
    "options": [
      "Aerob oxidatív energianyerés",
      "Anaerob laktacid energianyerés",
      "Anaerob alaktacid energianyerés",
      "Oxigén steady-state energianyerés"
    ],
    "correctIndex": 2,
    "explanation": "Az anaerob alaktacid rendszer maximális intenzitáson ATP és CP felhasználásával, tejsavképződés nélkül működik, de rendkívül pazarló és csak 10–15 másodpercig tart."
  },
  {
    "id": "edz-q-030",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség",
    "type": "multiple-choice",
    "question": "A vázizomzat hány százalékának igénybevétele a határ a lokális és az általános állóképesség között?",
    "options": [
      "Kb. 5% (1/20-ad rész)",
      "Kb. 15% (1/7-ed rész)",
      "Kb. 50% (1/2-ed rész)",
      "Kb. 75% (3/4-ed rész)"
    ],
    "correctIndex": 1,
    "explanation": "Az összes vázizom kb. 15%-ánál (1/7 részénél) kevesebb izom munkájánál lokális, ennél nagyobb izomtömeg bevonásánál általános állóképességről beszélünk."
  },
  {
    "id": "edz-q-031",
    "subjectId": "edzeselmelet",
    "topic": "Állóképesség-fejlesztés",
    "type": "multiple-choice",
    "question": "Mi az intervallumos edzésmódszer alapvető pulzusszabálya a pihenő szakaszok végére vonatkozóan?",
    "options": [
      "A pulzusnak vissza kell térnie a nyugalmi szintre (60–70 ütés/perc).",
      "Az újabb terhelési szakasznak legalább 120 ütés/perces pulzusnál el kell kezdődnie.",
      "A pulzus soha nem csökkenhet 160 ütés/perc alá.",
      "A pihenő szakaszban kötelező a teljes megállás és lefekvés."
    ],
    "correctIndex": 1,
    "explanation": "Az intervallumos módszer részleges pihenővel dolgozik: az újabb terhelésnek legalább 120 ütés/perces pulzusnál el kell indulnia, hogy ne következzen be teljes regeneráció."
  },
  {
    "id": "edz-q-032",
    "subjectId": "edzeselmelet",
    "topic": "Pulzus-célzónák",
    "type": "multiple-choice",
    "question": "Az ötzónás pulzusfelosztás szerint melyik tartomány szolgálja elsősorban a zsírégető tréninget, az alap-állóképesség fejlesztését és a kezdők edzését?",
    "options": [
      "HRmax 50–60%-a",
      "HRmax 60–70%-a",
      "HRmax 80–90%-a",
      "HRmax 90–100%-a"
    ],
    "correctIndex": 1,
    "explanation": "A HRmax 60–70%-a a könnyű intenzitási zóna (zsírégető tréning, alap-állóképesség, kezdők); 50–60% a regeneráló/preventív, 70–80% a hosszútávú állóképességi zóna."
  },
  {
    "id": "edz-q-033",
    "subjectId": "edzeselmelet",
    "topic": "Izommunka típusai",
    "type": "multiple-choice",
    "question": "Milyen izommunka jön létre akkor, ha a külső ellenállás NAGYOBB a belső izomerőnél, így az izom feszülés közben megnyúlik (eredése és tapadása távolodik)?",
    "options": [
      "Izometriás (statikus) izommunka",
      "Anizometriás koncentrikus izommunka",
      "Anizometriás excentrikus izommunka",
      "Relaxációs fázis"
    ],
    "correctIndex": 2,
    "explanation": "Ha külső erő > belső erő, az izom fékező/utánaengedő munkával megnyúlik – ez az anizometriás (dinamikus) excentrikus izommunka."
  },
  {
    "id": "edz-q-034",
    "subjectId": "edzeselmelet",
    "topic": "Relatív és abszolút erő",
    "type": "true-false",
    "question": "A testtömeg növekedésével a relatív erő és az abszolút erő egyaránt növekszik.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 1,
    "explanation": "Hamis! A testtömeg növekedésével az abszolút erő nő, a relatív erő (egységnyi testtömegre jutó erő) viszont rohamosan csökken."
  },
  {
    "id": "edz-q-035",
    "subjectId": "edzeselmelet",
    "topic": "Reaktív erő",
    "type": "multiple-choice",
    "question": "Mi a reaktív (pliometrikus) erő élettani lényege?",
    "options": [
      "Tartós statikus izomfeszülés elmozdulás nélkül.",
      "Dinamikus excentrikus (fékező/előnyújtó) munkából hirtelen, robbanékony dinamikus koncentrikus összehúzódásba való átkapcsolás.",
      "Hosszú ideig tartó alacsony intenzitású aerob izommunka.",
      "Külső társ segítségével végzett passzív nyújtás."
    ],
    "correctIndex": 1,
    "explanation": "Pliometrikus (reaktív) erőkifejtésnél a megnyúló, fékező izom hirtelen átkapcsol legyőző koncentrikus munkára (pl. guggolásból felugrás), nagyobb robbanékonyságot hozva létre."
  },
  {
    "id": "edz-q-036",
    "subjectId": "edzeselmelet",
    "topic": "Gyorsaságfejlesztés",
    "type": "multiple-choice",
    "question": "Mikor érdemes gyorsaságfejlesztő gyakorlatokat végeztetni a sportolóval?",
    "options": [
      "Az edzés legvégén, kifáradt állapotban, az akaraterő erősítésére.",
      "Kizárólag fizikailag és mentálisan kipihent állapotban (pihenőnap vagy könnyű nap után, a fő rész elején), amíg a tempó nem lassul le.",
      "Minden nap, folyamatosan 45–60 percig megszakítás nélkül.",
      "Közvetlenül egy kimerítő, nagy súlyos lábedzés után."
    ],
    "correctIndex": 1,
    "explanation": "A gyorsaság központi idegrendszeri függőségű, ezért csak kipihent állapotban, rövid ideig (5–20 mp), aktív pihenőkkel és addig érdemes fejleszteni, amíg a tempó maximális és nem lassul."
  },
  {
    "id": "edz-q-037",
    "subjectId": "edzeselmelet",
    "topic": "Koordináció",
    "type": "multiple-choice",
    "question": "Melyik koordinációs képesség jelenti a belső érzékelést, vagyis a megfelelő helyen a megfelelő nagyságú izomerő vagy lendület pontos közlését?",
    "options": [
      "Térbeli tájékozódó képesség",
      "Mozgásérzékelés (kinesztézis)",
      "Reakcióképesség",
      "Állóképességi koordináció"
    ],
    "correctIndex": 1,
    "explanation": "A mozgásérzékelés (kinesztézis) belső érzékelés, amely a pontos erő- és lendületadagolást irányítja; ezzel szemben a térbeli tájékozódó képesség külső érzékelés."
  },
  {
    "id": "edz-q-038",
    "subjectId": "edzeselmelet",
    "topic": "Hajlékonyság",
    "type": "multiple-choice",
    "question": "Melyik példa tartozik az AKTÍV STATIKUS hajlékonyság körébe?",
    "options": [
      "Társ segítségével végzett, rugóztatott láblengetés",
      "Saját erőből végzett magas láblendítés („high kick”)",
      "Saját izomerővel megemelt láb megtartása a legmagasabb ponton (állóspárga)",
      "Társ által a legmagasabb ponton megtartott láb"
    ],
    "correctIndex": 2,
    "explanation": "Aktív hajlékonyságnál saját izomerővel hozzuk létre az elmozdulást (statikus: a megemelt láb megtartása; dinamikus: lendítés). Ha társ tartja vagy emeli, az passzív hajlékonyság."
  },
  {
    "id": "edz-q-039",
    "subjectId": "edzeselmelet",
    "topic": "Mozgástanítás",
    "type": "multiple-choice",
    "question": "Melyik állítás IGAZ a mozgástanítás finom koordinációs szintjére?",
    "options": [
      "Ekkor a legjobb éles, nagy téttel bíró versenyeken kipróbálni az új mozgást.",
      "Ekkor célszerű párhuzamosan nagy terjedelmű erő- és állóképességi alapozást végeztetni.",
      "A mozgás folyamatossá és zárttá válik; több csatornán csiszoljuk a részleteket, de még tilos éles helyzetben erőltetni vagy ellentétes terheléssel zavarni.",
      "A sportoló ekkor találkozik életében először a feladat látásélményével."
    ],
    "correctIndex": 2,
    "explanation": "A finom koordinációs szinten tilos a még nem stabilizált mozgást éles versenyhelyzetben alkalmazni vagy ellentétes hatású (pl. koncentrált erő/állóképességi) edzéssel zavarni, mert hibás beidegződéshez vezet."
  },
  {
    "id": "edz-q-040",
    "subjectId": "edzeselmelet",
    "topic": "Transzfer és interferencia",
    "type": "multiple-choice",
    "question": "Mi a különbség a transzfer és az interferencia között a mozgástanulásban?",
    "options": [
      "A transzfer gátolja, az interferencia segíti az új mozgás megtanulását.",
      "A transzfer segíti (gyorsítja) az új, hasonló mozgás elsajátítását, míg az interferencia gátolja, zavarja az új készség tanulását vagy alkalmazását.",
      "Mindkettő negatív, hibát okozó jelenség.",
      "A transzfer csak a durva koordinációs szinten jön létre."
    ],
    "correctIndex": 1,
    "explanation": "A transzfer pozitív átvitel (jellemzően akkor sikeres, ha a korábbi mozgás már finom koordinációs szinten van), míg az interferencia a hasonló vagy ellentétes minták gátló hatása."
  },
  {
    "id": "edz-q-041",
    "subjectId": "edzeselmelet",
    "topic": "Taktika oktatása",
    "type": "true-false",
    "question": "A taktikai képzésben egy konkrét játékhelyzetre minél több (akár 10–15) megoldási variációt érdemes egyszerre betanítani, mert ettől gyorsul a sportoló reakcióideje.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 1,
    "explanation": "Hamis! Az agy működéséből fakadóan a reakcióidő jelentősen meghosszabbodik, minél több megoldási változat közül kell választani; ezért célravezetőbb néhány jól begyakorolt variáció betanítása."
  },
  {
    "id": "edz-q-042",
    "subjectId": "edzeselmelet",
    "topic": "Rajtállapot",
    "type": "multiple-choice",
    "question": "Melyik rajtállapotra jellemző a félelem, pesszimizmus, kibúvók keresése, hányinger/szédülés, és az, hogy oldásához külső (sportpszichológusi) segítségre van szükség?",
    "options": [
      "Rajtkészség",
      "Rajtláz",
      "Rajtapátia",
      "Autonóm fázis"
    ],
    "correctIndex": 2,
    "explanation": "A rajtapátia a személyiségben gyökerező gátolt állapot (félelem, passzivitás, kibúvók, testi tünetek), amelyhez sportpszichológus szükséges; a rajtláz ezzel szemben edzői támogatással és rutinnal jól kezelhető."
  },
  {
    "id": "edz-q-043",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "type": "multiple-choice",
    "question": "Mi a lényegi különbség a klasszikus és az újabb típusú doppingszerek alkalmazási ideje között?",
    "options": [
      "A klasszikus szereket közvetlenül a verseny előtt, az újabb típusúakat pedig a felkészülés során alkalmazzák.",
      "A klasszikus szereket csak az átmeneti időszakban, az újabbakat csak verseny közben szedik.",
      "A klasszikus szerek legálisak, csak az újabbak szerepelnek a WADA listáján.",
      "Nincs különbség az alkalmazásuk idejében."
    ],
    "correctIndex": 0,
    "explanation": "A klasszikus doppingszereket (stimulánsok, szimpatomimetikumok, narkotikumok) közvetlenül verseny előtt, míg az újabb típusúakat (szteroidok, EPO, peptid hormonok stb.) a felkészülés során vetik be."
  },
  {
    "id": "edz-q-044",
    "subjectId": "edzeselmelet",
    "topic": "Dopping",
    "type": "multiple-choice",
    "question": "Melyik doppingszer-csoportot használják jellemzően a pontosságot és hidegvért igénylő sportágakban (pl. sportlövészet, íjászat) a pulzus és a rajtláz csökkentésére?",
    "options": [
      "Anabolikus szteroidokat",
      "Béta-blokkolókat",
      "Központi idegrendszeri stimulánsokat",
      "Vérdoppingot (EPO)"
    ],
    "correctIndex": 1,
    "explanation": "A béta-blokkolók paraszimpatikus irányba tolják a keringést, csökkentik a szívfrekvenciát, a szívdobogás-érzést és a rajtlázat, ezért pontossági sportokban (sportlövészet, íjászat) alkalmazták őket."
  },
  {
    "id": "edz-q-045",
    "subjectId": "edzeselmelet",
    "topic": "Doppingellenőrzés",
    "type": "true-false",
    "question": "A doppingellenőrzés során lezárt „A” és „B” jelű mintákat a kijelölt laborban elemzik, és későbbi újraelemzés céljából öt évig kötelezően megőrzik.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 0,
    "explanation": "Igaz! A sportoló saját kezűleg zárja le és hitelesíti aláírásával az „A” és „B” üvegeket, amelyeket a laboratórium öt évig kötelezően megőriz későbbi újraelemzésre."
  }
];
