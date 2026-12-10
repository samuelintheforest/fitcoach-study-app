import { StudyChapter, Flashcard, QuizQuestion, LatinTerm } from '../core/models/study.models';

export const ANATOMIA_CHAPTERS: StudyChapter[] = [
  {
    "id": "ana-ch-1",
    "subjectId": "anatomia",
    "order": 1,
    "title": "Szervezetünk felépítése",
    "subtitle": "23 rész · ~7 perc",
    "readMinutes": 7,
    "sections": [
      {
        "heading": "1.1 Fogalmak",
        "paragraphs": [
          "Az élő szervezet legjellemzőbb tulajdonsága az önfenntartó képesség. Ez azt jelenti, hogy a szüntelenül változó környezetben fenntartja viszonylagos állandóságát, egyediségét. Az állandóságot a környezettel fennálló anyag-energia kicserélődés teszi lehetővé.",
          "Az élő szervezet állandósága olyan egyensúlyt jelent, amit állandó változás, ki- és beáramlás tart fenn. Az ilyenfajta egyensúlyokat stacionárius állapotnak (angolul steady statenek) nevezzük, és azokat a rendszereket, melyeknek egyensúlyuk fenntartásához a környezettel kialakult ilyenfajta kapcsolatra van szükségük, nyílt rendszernek hívjuk.",
          "Az élő szervezet megismerése egyet jelent a működés (funkció) és szerkezet (struktúra) megismerésével. Az emberi test szerkezeti felépítését az anatómia tárgyalja. Ahhoz, hogy megértsük, hogyan működik a test, ismerni kell az alkotórészeit, azok alakját és egymáshoz való illeszkedésüket. Az emberi test szervezeti életjelenségeit és működését az élettan tárgyalja."
        ]
      },
      {
        "heading": "1.1 Fogalmak (2. rész)",
        "paragraphs": [
          "Az emberi test két legfontosabb jellemzője a részarányosság és a szelvényezettség. Ha a test középvonalában metszési síkot készítünk, két hasonló felet kapunk. Ez a kétoldali részarányosság (bilaterális szimmetria), pl. két kar, két láb stb. A részarányosság a fejlődés kezdetén tökéletes, a további fejlődés során azonban sok helyen aszimmetria alakult ki, pl. szív, máj, lép, gyomor.",
          "A szelvényezettség (metameria) az a sajátosság, miszerint a törzs hosszirányban egyforma összetételű részekből (szegmentumokból) épül fel. Ha egy kifejlődött embert figyelünk meg, csak a csigolyákon, bordákon, mell-, és hátizmokon, gerincvelői idegeken ismerhető fel.",
          "Az emberi testen három fő tengelyt és három alapvető síkot különböztetünk meg."
        ]
      },
      {
        "heading": "1.1 Fogalmak (3. rész)",
        "paragraphs": [
          "Tengelyek:",
          "hossztengely: egyenes álláskor függőleges haránttengely: vízszintes (jobbról balra) nyílirányú (dorzoventrális) tengely Síkok:",
          "nyílirányú (szagittális) sík: függőlegesen elölről-hátra halad homlokirányú (frontális) sík: függőlegesen, a homlokkal párhuzamosan halad vízszintes (horizontális) sík: a látóhatárral párhuzamos, egyenes álláskor vízszintesen halad Ahhoz, hogy gyorsan és gond nélkül tudjunk tájékozódni az emberi testen, érdemes megtanulni az ún. irányjelzéseket. elülső anterior hátulsó posterior hasi ventralis háti dorsalis felső superior alsó inferior külső externus belső internus hosszanti longitudinalis haránt irányú transversalis három képlet közül a középső medius középsíkhoz közelebb eső medialis középsíktól távolabb eső lateralis mélyebben fekvő profundus Végtagokon: a test középvonalához közelebb eső rész a középvonaltól távolabb eső rész proximális disztális pl. könyök pl. csukló Az emberi test sejtekből és sejt közötti állományból épül fel."
        ]
      },
      {
        "heading": "1.1 Fogalmak (4. rész)",
        "paragraphs": [
          "Az azonos eredetű és működésű sejtek szöveteket alkotnak.",
          "Különböző szövetekből épülnek fel az egyes szervek (organonok), amelyek bizonyos feladatok elvégzésére szervrendszereket hoznak létre.",
          "A szervrendszerek alkotják a szervezetet (organizmus)."
        ]
      },
      {
        "heading": "1.2 Sejttan (citológia)",
        "paragraphs": [
          "Az élő szervezetet felépítő anyag a protoplazma. A protoplazma félig folyékony, kolloidális rendszer, átmenet az oldat és a szabad szemmel egyneműnek látszó, de apró részecskéket tartalmazó elegy, az emulzió között. Kb. 80% vizet, szerves anyagokat (fehérje, szénhidrát, lipoid), szervetlen anyagokat (nátrium, kálium, kálcium és magnéziumsó), valamint a fehérjék csoportjába tartozó fermentumokat tartalmaz.",
          "A protoplazmának strukturálisan és funkcionálisan legfontosabb alkotórésze a fehérje. A fehérje aminosavakból épül fel, amelyek egymáshoz kapcsolódva polipeptidláncokat képeznek.",
          "Több polipeptidlánc együtt alkotja a fehérjemolekulát. A protoplazma legdifferenciáltabb formája a sejt (cellula)."
        ]
      },
      {
        "heading": "1.2.1 A sejt alkotórészei",
        "paragraphs": [
          "Citoplazma A sejt alapállományszerű, főképpen fehérjékből álló, hígan folyó része a citoplazma. A citoplazmán belül sejtszervecskéket, ún. sejtorganellumokat találunk.",
          "Sejtmag A sejtmag (nucleus) az örökletes információk hordozója és az anyagcsere vezérlő és szabályozó központja.",
          "Magvacska A magvacska (nucleolus) fehérjékből áll és bőven tartalmaz ribonukleinsavat."
        ]
      },
      {
        "heading": "1.2.1 A sejt alkotórészei (2. rész)",
        "paragraphs": [
          "Maghártya A sejtmagot egy finom kettős membránréteg, a maghártya választja el a citoplazmától.",
          "Sejthártya A sejtmembrán vagy sejthártya három rétegből áll, és a teljes sejtet körbehatárolja. A sejt zavartalan működése szempontjából rendkívül lényeges, hogy képes legyen elkülönülni a környezetétől, ugyanakkor pedig állandó kapcsolatban lenni a környezetével. Ezt a kettős feladatot a sejt a sejtmembránon keresztül látja el. A sejtmembránon keresztül zajlik a sejt és a környezete közötti anyagcsere, pl.",
          "oxigén- és tápanyagfelvétel, a salakanyagok leadása stb. A sejtmembránnak ugyancsak fontos szerepe van a környezet befolyásolásában (ingerképzés), és a környezetből érkező és a sejtre ható ingerek felvételében (ingervezetés)."
        ]
      },
      {
        "heading": "1.2.1 A sejt alkotórészei (3. rész)",
        "paragraphs": [
          "Endoplazmatikus Az endoplazmatikus retikulum egy sűrű, háromdimenziós hálózat, amely retikulum tubulusokból és ciszternákból áll. (A tubulus cső alakú járatot jelent, a ciszterna pedig henger alakú, medenceszerű folyadékgyűjtő képződményt.) Riboszóma Az endoplazmatikus retikulum membránfelületén apró szemcsék találhatók, amelyeket magas ribonukleinsav-tartalmuk miatt riboszómáknak nevezünk.",
          "Centriólum A centriólum a sejtmag közepén elhelyezkedő páros szemcse, amely a sejtmag osztódásakor kettéváló sejtszervecske.",
          "Mitokondriumok A mitokondriumok a sejt energiatermelő szervecskéi, amelyek kígyózva, forogva mozgó fonalakból állnak. Fehérjéket, lipideket és ribonukleotidokat tartalmaznak. Számuk és nagyságuk a sejt típusától függ. Itt zajlanak az aerob energianyerő folyamatok (a szénhidrátok és zsírsavak lebontása)."
        ]
      },
      {
        "heading": "1.2.1 A sejt alkotórészei (4. rész)",
        "paragraphs": [
          "Golgi-készülék A Golgi-készülék általában 6-8 egymáshoz simuló lapos zsákocskából áll, amelyekről membránnal határolt hólyagok fűződnek le. A Golgi-készülék részt vesz az összetett fehérjék szintézisében, a sejten belüli anyagszállításban. Azokban a sejtekben találhatók nagyobb mennyiségben, melyek váladéktermelést végeznek.",
          "Zárványok A zárványok a citoplazmában található fehérjékből, zsírokból és szénhidrátokból állnak. Előfordulnak csepp-, szemcse- és kristályformában.",
          "Részben tápanyagok, részben salakanyagok."
        ]
      },
      {
        "heading": "1.2.1 A sejt alkotórészei (5. rész)",
        "paragraphs": [
          "1.2.1 ábra: A sejt és a sejtszervecskék, Wikimedia Commons"
        ]
      },
      {
        "heading": "1.2.2 A sejt életjelenségei",
        "paragraphs": [
          "Anyagcsere Minden sejt rendelkezik anyagcserével, ami az alapanyagcserét és a felépítő folyamatokat foglalja magában. Az alapanyagcsere a különböző sejtfunkciók ellátását szolgálja, a felépítő folyamatok pedig a felvett anyagoknak a sejtbe történő beépítését jelenti.",
          "Sejtlégzés A sejtben lezajló oxidációs folyamatok összessége.",
          "Mozgásjelenségek Megkülönböztetünk plazmamozgást, amely a sejten belüli alkotóelemek mozgását jelenti és amöboid vagy csillókkal történő mozgást, amely a sejtnek állábakkal történő mozgását vagy vándorlását jelenti."
        ]
      },
      {
        "heading": "1.2.2 A sejt életjelenségei (2. rész)",
        "paragraphs": [
          "Szaporodás A sejtek osztódással szaporodnak, melynek során a sejtmag is kettéválik megosztva az örökítő anyagokat."
        ]
      },
      {
        "heading": "1.3 Szövettan (hisztológia)",
        "paragraphs": [
          "A szövetek az azonos származású, azonos működésű és azonos morfológiájú sejtek csoportja. Az alapvető funkciók ellátására létrejött sejtdifferenciálódások az alapvető szövettípusok kialakulásához vezettek."
        ]
      },
      {
        "heading": "1.3.1 Hámszövet",
        "paragraphs": [
          "A hámszövet egy vagy többrétegű lehet, mindig felületeken vagy a felületek tasakszerű vagy csőszerű betüremkedésein található. Feladata a védelem, de a fedőhámon kívül különleges működésre differenciálódott hámok is vannak, pl. váladéktermelésre mirigyhám, fényvédelemre pigmenthám, ingerek felvételére érzékhám."
        ]
      },
      {
        "heading": "1.3.2 Kötő‐ és támasztószövet",
        "paragraphs": [
          "Ez képezi testünk leggyakrabban található szövetféleségét, részt vesz minden egyes szerv felépítésében. Az ebbe a csoportba tartozó különböző szövetek szerkezete aszerint alakul, hogy milyen mechanikai behatással szemben kell védelmet nyújtani."
        ]
      },
      {
        "heading": "1.3.2.a Kötőszövet",
        "paragraphs": [
          "A kötőszövet sejtből és sejtközötti állományból áll. Feladatai: - hézagpótló, kitölti a szervek és szövetek közötti teret;"
        ],
        "bullets": [
          "tápanyag (zsír), só- és vízraktár;",
          "az elpusztult szövetek újraképződésében van fontos szerepe."
        ]
      },
      {
        "heading": "1.3.2.b Zsírszövet",
        "paragraphs": [
          "A szervezetben mindenütt megtalálható. A szervezetben kétféle zsírszövetet különböztetünk meg:"
        ],
        "bullets": [
          "stabil zsírszövet: mechanikai feladatot lát el, mely éhezéskor sem tűnik el, megtalálható pl. tenyéren, talpon;",
          "depó vagy labilis zsírszövet: tápanyagraktárként szolgál, a kötőszövetekben, erek mentén rakódik le és éhezéskor eltűnik."
        ]
      },
      {
        "heading": "1.3.2.c Porcszövet",
        "paragraphs": [
          "Sejtből és sejt közötti állományból felépülő, késsel vágható, rugalmas szövet.",
          "Háromféle porcszövetet különböztetünk meg:"
        ],
        "bullets": [
          "üvegporc vagy hyalin porc: ebben a rostok nem látszanak, mert a homogén állomány elfedi őket. Ilyen porcból állnak főként az ízületi porcok;",
          "kollagén rostos porc: az elszórtan elhelyezkedő porcsejtek között vastag kollagénrostok találhatók. Megtalálhatók a csigolyák közötti porckorongokban, a discus intervertebralisokban;",
          "elasztikus rostos porc, amely a nagyobb deformitásoknak rendszeresen kitett helyeken fordul elő, pl. fülkagylóban, gégefedőben."
        ]
      },
      {
        "heading": "1.3.2.d Csontszövet",
        "paragraphs": [
          "Az emberi test egyik legkeményebb szövete. Nyomási, hajlítási és szakítási szilárdsága nagy, jelentős erőbehatások elviselésére is alkalmas. A csontszövet rugalmassága a kollagénrostoktól, az összenyomással szembeni ellenállása pedig a szervetlen alkotórészektől származik."
        ]
      },
      {
        "heading": "1.3.3 Izomszövet",
        "paragraphs": [
          "A fejlődés során a magasabb rendű szervezetben olyan sejtek, ill. rostok differenciálódtak, amelyek különböző (fizikai, kémiai, idegi) ingerek hatására megrövidülnek. E sejtek összességét nevezzük izomszövetnek.",
          "Az izomszövet összehúzódásra (kontrakcióra) képes.",
          "Az összehúzódás elemei a plazmában található miofibrillumok."
        ]
      },
      {
        "heading": "1.3.3 Izomszövet (2. rész)",
        "paragraphs": [
          "Lásd részletesen az „Általános izomtan” című fejezetben."
        ]
      },
      {
        "heading": "1.3.4 Idegszövet",
        "paragraphs": [
          "A legdifferenciáltabb szövet, ami képes az ingerek felvételére, ingerület létrehozására, vezetésére, feldolgozására és a válaszingerek képzésére. Az idegszövet egysége a neuron. Az idegrendszer neuronok láncából áll. A neuronok közötti kapcsolat, a szinapszis, csak egyirányú ingerület-átvezetést enged meg, azaz polarizált.",
          "A neuron egy idegsejtből, idegrostból (neurit vagy axon) és idegvégződésből áll. A neuron egységes, megszakítás nélküli plazmájú, felületét egységes sejthártya veszi körül.",
          "1.3.4.1 Idegsejt (neurocyta vagy perikaryon) A legkisebbek a kisagy szemcsesejtjei, a legnagyobbak a gerincvelői mellső szarvi motoros sejtek."
        ]
      },
      {
        "heading": "1.3.4 Idegszövet (2. rész)",
        "paragraphs": [
          "Alakjuk változatos. A sejttestről rövid nyúlványok indulnak ki, a dendritek, amik száma határozza meg a sejtek alakját, pl. orsó, kerek piramis stb.",
          "A neurit vagy axon a sejttestből indul ki. Kezdeti szakaszán még hüvellyel nem rendelkezik, de a sejthártya itt vastagabb, mint máshol. A neuritek lefutásuk közben mellékágakat is adhatnak, vastagságuk változó."
        ]
      }
    ]
  },
  {
    "id": "ana-ch-2",
    "subjectId": "anatomia",
    "order": 2,
    "title": "Passzív mozgatórendszer",
    "subtitle": "61 rész · ~22 perc",
    "readMinutes": 22,
    "sections": [
      {
        "heading": "Passzív mozgatórendszer",
        "paragraphs": [
          "A csontos és porcos vázelemek – melyek kötőszövet-rendszerrel kapcsolódnak egymáshoz – alkotják a test vázát, a csontvázat. A csontváz egyes részei a vázizomzat közreműködésével mozognak, vagy éppen maradnak egy bizonyos helyzetben. A csontvázat és a vázizomzatot összefoglaló névvel mozgatórendszernek nevezzük.",
          "A test mozgásában, térbeli helyzetváltoztatásában részt vevő szerveket együttesen mozgásrendszernek, vagy mozgatórendszernek nevezzük. A mozgásrendszer aktív és passzív részre osztható.",
          "A passzív részhez tartoznak:"
        ],
        "bullets": [
          "a csontok,",
          "ízületek és",
          "ízületi összeköttetések."
        ]
      },
      {
        "heading": "Passzív mozgatórendszer (2. rész)",
        "paragraphs": [
          "Az aktív részhez"
        ],
        "bullets": [
          "az izomzat, amelynek fejlettsége az izomműködés nagyságától függ."
        ]
      },
      {
        "heading": "2.1 Csontvázrendszer",
        "paragraphs": [
          "Az emberi szervezet csontváza 206 csontból áll. A gyermekeknél ez a szám természetesen több, hiszen az egyes csontokat még különálló részek alkotják, amelyeket porcállomány köt össze. Ez a porcállomány később elcsontosodik. A csontok összsúlya a test súlyának mintegy 10 százalékát adja.",
          "A csontváz két nagy részből áll:"
        ],
        "bullets": [
          "A tengelycsontvázból, amelyet a fej, a nyak és a törzs csontjai alkotnak.",
          "A függelékcsontváz, amelyhez a felső végtagok csontjai (vállöv, kar, alkar, kéztő, kézközép és az ujjak) és az alsó végtagok csontjai (csípőcsontok, combcsontok, lábszárcsontok, a lábtő, lábközép és a lábujjak csontjai) tartoznak."
        ]
      },
      {
        "heading": "2.1 Csontvázrendszer (2. rész)",
        "paragraphs": [
          "A csontvázrendszer szerepe: 1) a test (szervezet) szilárd vázát alkotja, megszabja annak alakját, méreteit; 2) passzív mozgásszerv; 3) egyes szervek számára a mechanikai behatásokkal szemben védelmet nyújt (pl. agykoponya, tüdő-mellkas); 4) üregébe zárja a vörös csontvelőt, amely a vérképzés szerve."
        ]
      },
      {
        "heading": "2.1.1 Alaki besorolás",
        "paragraphs": [
          "A csontok alaki besorolása szerint beszélhetünk csöves, lapos, köbös és légtartalmú csontokról:",
          "Például: karcsont, combcsont."
        ],
        "bullets": [
          "Csöves csontok: cső alakú középső részt (diaphysist) és két szélesebb végdarabot (proximalis és distalis epiphysist) mutatnak.",
          "Lapos csontok: a két vékony tömör csontlemez között szivacsos állományt találunk."
        ]
      },
      {
        "heading": "2.1.1 Alaki besorolás (2. rész)",
        "paragraphs": [
          "Például: lapocka, koponyacsontok, szegycsont.",
          "Például: csigolyák, kéz- és lábtőcsontok."
        ],
        "bullets": [
          "Köbös csontok: szabálytalan alakúak, vékony corticalissal határolt szivacsos csontok."
        ]
      },
      {
        "heading": "2.1.1 Alaki besorolás (3. rész)",
        "paragraphs": [
          "Például: arcüreg, homloküreg."
        ],
        "bullets": [
          "Légtartalmú csontok: főleg az arckoponyában találhatók, üregüket rendszerint nyálkahártya borítja."
        ]
      },
      {
        "heading": "2.1.2 A csont, mint szerv",
        "paragraphs": [
          "A csont több szövet (csontszövet, porcszövet, csonthártya, erek, idegek, vörös és sárga csontvelő) funkcionális egysége."
        ]
      },
      {
        "heading": "2.1.2.a Csontszövet",
        "paragraphs": [
          "A csontszövet az emberi test egyik legkeményebb szövete. Nyomási, hajlítási és szakítási szilárdsága nagy, jelentős erőbehatások elviselésére is alkalmas. A csontszövet rugalmassága a kollagénrostoktól, az összenyomással szembeni ellenállása pedig a szervetlen alkotórészektől származik.",
          "A csontszövet szerves anyaga az osseon (osteocollagen). Szabályosan rendezett kollagénrostok képezik.",
          "Ezek felületére a sejtek tevékenysége révén a szervetlen összetevők szubmikroszkópikus kristályok (hidroxyl apatit) formájában épülnek rá. A szervetlen rész legnagyobb mennyiségben kalciumot és foszfátot, kisebb mennyiségben fluort, magnéziumot, karbonátot, citrátot is tartalmaz."
        ]
      },
      {
        "heading": "2.1.2.a Csontszövet (2. rész)",
        "paragraphs": [
          "A csontok vegyi szerkezete:",
          "Ezek aránya az élet folyamán változik. A csontszövet sejtből és sejt közötti állományból áll. Sejtjei az osteocyták, szilvamag alakú nyúlványos sejtek.",
          "A csontszövetben háromféle sejt található:"
        ],
        "bullets": [
          "40% víz,",
          "a többi szilárd alkotórész 30-40%-a szerves anyag,",
          "illetve 60-70%-a szervetlen anyag.",
          "osteoblastok (csontképző sejtek);",
          "osteocyták (csontsejtek, melyek új alapállományt már nem termelnek);",
          "osteoclastok (csontfaló sejtek, többmagvú óriássejtek)."
        ]
      },
      {
        "heading": "2.1.2.a Csontszövet (3. rész)",
        "paragraphs": [
          "A csontszövet az elrendeződés alapján kétféle lehet: 1) Szivacsos csont A hosszú csöves csontok végrészeiben, a rövid és lapos csontokban fordul elő.",
          "Mechanikai hatásoknak ellenáll (lemezek). A lemezek közötti üregek összefüggő üregrendszert alkotnak (velőüregek) melyekben a vörös, ill. sárga csontvelő helyezkedik el (a vörös csontvelő vérképző szövet, a sárga csontvelő zsírszövetből áll). 2) Tömör csont A csontok felszíni rétegét, ill. a hosszú csöves csontok diaphysisének a falát teljes vastagságban tömör csont építi fel. A tömör csonton belül hosszanti henger-alakú egységek (osteonok) vagy más néven Havers-rendszerek vannak. A Havers-rendszer tengelyében capillarisokat tartalmazó csatorna (Havers-csatorna) húzódik, mely körül koncentrikus elrendeződésű sejt közötti állományt találhatunk.",
          "A csontnak sérülés utáni gyógyulási képessége nagymértékben attól függ, hogy milyen jó az adott terület vérellátása. Mivel a hajszálerek száma rendszeres edzés hatására nagymértékben megnövekszik a csontokban és az izmokban egyaránt, azoknál a személyeknél, akik rendszeresen sportolnak, a sérülés utáni gyógyulás lényegesen gyorsabb, mint a nem sportolóknál."
        ]
      },
      {
        "heading": "2.1.2.b Csontvelő",
        "paragraphs": [
          "A vérképzés fő szerve a csontvelő, amely a szivacsos állományban és a hosszú csöves csontok középső részén lévő velőüregben található. A vörös csontvelő vérsejteket képez, míg a sárga csontvelő zsírt raktároz."
        ]
      },
      {
        "heading": "2.1.2.c Csonthártya",
        "paragraphs": [
          "A csontok felszínét csonthártya (periosteum) borítja. Kivételt csak az ízületi felszínek képeznek melyeket ízületi porc (hyalin porc) borít. Egyes helyeken szorosan összefügg, máshol a csontról könnyen elemelhető. Ha a csontot megfosztjuk a csonthártyától, a csont elhal, ez is arra mutat, hogy a csont a csonthártyában futó ereken keresztül kapja a táplálékot. Ha a csont megsérül, az anyaghiány pótlása szintén a csonthártya felől megy végbe. A csonthártya belső sejtrétege képes új csontszöveteket termelni, és ezáltal vastagítani a sérült csontot."
        ]
      },
      {
        "heading": "2.2 Csontok közötti összeköttetések",
        "paragraphs": [
          "A csontvázat felépítő csontok különböző módon kapcsolódnak egymáshoz:"
        ],
        "bullets": [
          "folyamatosan, valamilyen szövet közbeiktatásával (synarthrosis);",
          "ízülettel, amikor a szomszédos csontok között rés van (articulatio)."
        ]
      },
      {
        "heading": "2.2.1 Folyamatos összeköttetések",
        "paragraphs": [
          "1) Kötőszövetes (syndesmosis) A csontokat szalagok, vagy némely esetben csak igen kevés kötőszövet kapcsolja össze.",
          "Például: a koponya-csontok közötti varratok. 2) Porcos (synchondrosis) A csontokat folyamatosan porcok kapcsolják össze.",
          "Például: csigolya közötti porckorongok. 3) Csontos (synostosis) Az eredetileg különálló csontok összecsontozódásakor jön létre."
        ]
      },
      {
        "heading": "2.2.1 Folyamatos összeköttetések (2. rész)",
        "paragraphs": [
          "Például: elcsontosodott varratok."
        ]
      },
      {
        "heading": "2.2.2 Ízületes összeköttetések",
        "paragraphs": [
          "Amikor két csontvég kis hézaggal egymáshoz kapcsolódik úgy, hogy egymáshoz viszonyítva képesek elmozdulni, ízületről beszélünk.",
          "Az ízületek alkotásában résztvevő képződmények egy része minden ízületben megtalálható, ezek az állandó alkotórészek, míg mások csak egyes ízületben vannak jelen, ezeket járulékos alkotórészeknek nevezzük.",
          "2.2.2.1 Ízületek felépítése 1) Állandó alkotórészek"
        ],
        "bullets": [
          "Csontos ízületrészek (ízületi fej, ízületi vápa)",
          "Porcos ízületi felület (cartilago articularis, csökkenti a súrlódást, pufferfunkció)",
          "Ízületi tok (capsula articularis, ízületi folyadékot produkál)",
          "Ízületi nedv (synovia, táplálja az ízületi porcot, csökkenti a súrlódást)",
          "Szalagok (ligamentum articulare) Ízületi fej Ízületi vápa"
        ]
      },
      {
        "heading": "2.2.2 Ízületes összeköttetések (2. rész)",
        "paragraphs": [
          "Az ízületi tok a mélyebb rétegekben nagyon érzékeny, mivel számtalan érzékeny idegszállal átszőtt. Az ízületek sérülései éppen ezért rendkívül fájdalmasak.",
          "2) Járulékos alkotórészek (nem találhatók meg minden ízületben) Az ízületi korongok, a discusok és meniscusok (csak a térdben találhatók) rostos porcból álló korongok, ill. félhold alakú képződmények, melyek az egymásnak alakilag nem megfelelő ízületi felszínek kiegyenlítését szolgálják."
        ],
        "bullets": [
          "A belső réteg lazább kötőszövetből képződött. Ez gondoskodik az ízületi folyadék kiválasztásáról."
        ]
      },
      {
        "heading": "2.2.2 Ízületes összeköttetések (3. rész)",
        "paragraphs": [
          "2.2.2.2 Ízületi mozgások A csontoknak bizonyos irányban történő kitérése (excursio) az ízületi tengely körül történik. Az ízületi mozgások terjedelmét a normál (neutralis) helyzethez viszonyított elmozdulás szögével határozzuk meg.",
          "Neutrális helyzet: álló helyzet, test mellett csüngő kar, előre néző hüvelykujj, zárt párhuzamos láb, előre irányuló tekintet. Az összes ízületre kivetítve ezt a helyzetet 0 fokos, azaz neutrális helyzetnek nevezzük.",
          "Az ízület fontosabb mozgásai: Flexio – hajlítás A csontok közelednek egymáshoz, az általuk bezárt szög csökken."
        ]
      },
      {
        "heading": "2.2.2 Ízületes összeköttetések (4. rész)",
        "paragraphs": [
          "Extensio – feszítés, nyújtás A hajlítással ellentétes mozgás.",
          "Ha a flexioval ellentétes mozgás a 0 kiindulási helyzetből természetellenes (pl. könyökízületnél), akkor nem extensioról, hanem hyperextensioról beszélünk.",
          "Abductio – távolítás Az a mozgás, amikor a normál állásban párhuzamos helyzetű végtagok távolodnak a test középvonalától, ill. egymástól."
        ]
      },
      {
        "heading": "2.2.2 Ízületes összeköttetések (5. rész)",
        "paragraphs": [
          "Adductio – közelítés A távolítással ellentétes mozgás.",
          "Retroversio – hátra mozgatás A végtagok hátrafelé mozgatása.",
          "Anteversio – előre mozgatás A végtagok előre mozgatása."
        ]
      },
      {
        "heading": "2.2.2 Ízületes összeköttetések (6. rész)",
        "paragraphs": [
          "Rotatio – forgás A csont hossztengelye mentén, mint forgástengely körül létrejövő mozgás.",
          "Az ízület mozgékonysága: Az ízület mozgékonyságának mértéke különböző tényezőktől függ:",
          "A fenti tényezők közül a hajlékonyság fejlesztésekor elsősorban az ízülethez kapcsolódó izmok megnyúló képességét növeljük. A megrövidült izmok erősen behatárolják az ízület mozgásszabadságát és ez fokozott sérülésveszélyt jelent."
        ],
        "bullets": [
          "Az ízület formájától (a csontos részek ütközése);",
          "Az ízületi tok tágasságától, és az ízületet körülvevő szalagok milyenségétől és elrendezettségétől;",
          "Az ízület felett húzódó izmok hosszától és megnyúló képességétől;",
          "A lágyrészek összetorlódásától;",
          "Az izom feszülésétől."
        ]
      },
      {
        "heading": "2.2.2 Ízületes összeköttetések (7. rész)",
        "paragraphs": [
          "A szalag- és izomrendszer nem csak az ízületi mozgások végrehajtását, hanem azok gátlását is szolgálják.",
          "Kevésbé feszes, löttyedt szalag- és izomrendszer az ízületek túlzott mozgékonyságához és sérülékenységéhez vezet. Ez azt jelenti, hogy nagyobb ízületi mozgékonyság erősebb izomzatot követel, hogy a teljes mozgásterjedelem valóban kontrollálható legyen.",
          "2.2.2.3 Az ízületek típusai Az ízületi felszínek és a mozgástengelyek alapján az ízületeket a következőképpen csoportosítjuk:"
        ]
      },
      {
        "heading": "2.2.2 Ízületes összeköttetések (8. rész)",
        "paragraphs": [
          "Gömbízület pl. váll Tojásízület Nyeregízület pl. csukló pl. hüvelykujj Ízületek típusai Kerékízület pl. könyök Csuklóízület (felkar és alkar csontjai, orsó- és singcsont között) pl. könyök Az alábbi sematikus ábrákkal szemben a valóságban az emberi ízületekben az ízületi felszínek a legritkább esetben illeszkednek tökéletesen egymáshoz, és a mozgástengelyek nem határozhatóak meg egészen pontosan. Ezért az emberi ízületek mozgástengelyeit és forgáspontjait csak a valóságos viszonyok egyszerűsített és sematikus leírásával tudjuk szemléltetni.",
          "Az ízületek alakjuk szerinti csoportosítása:",
          "Csuklóízület Tojásízület Gömbízület Nyeregízület Kerékízület"
        ]
      },
      {
        "heading": "2.2.2 Ízületes összeköttetések (9. rész)",
        "paragraphs": [],
        "bullets": [
          "a) Az ízületi tok: Kívülről az ízületi rést az ízületi tok zárja körbe, melynek külső és belső rétegét különböztetjük meg. • A külső réteg feszes kötőszövetből áll és feladata az ízületet védelme.",
          "b) Az ízületi porc: Az elmozdulás közben fellépő súrlódás csökkentését szolgálja az egyes csontvégeket borító ízületi porcfelszín. A porcfelszín a tápanyagát az ízületi résben található ízületi folyadékból nyeri. A porc tápanyaga diffúzióval jut a porcsejtek közé vérerek közreműködése nélkül. Megfelelő és kiegyensúlyozott terhelés során megfelelő mennyiségű tápanyag masszírozódik be a porcrétegbe. Ily módon a porcréteg megvastagszik és nő a védelem az ízületi károsodásokkal szemben, melyek erős és egyoldalú terhelés során léphetnek fel. Az ízület, melyet nem terhelnek, éppen ellenkezően reagál, azaz a porcréteg elvékonyodik.",
          "c) A szalagok: A szalagok a csontok egymáshoz való rögzítését szolgálják. A szalagokat rendkívül erős kötőszövetek alkotják, melyek az ízület mozgékonyságát bizonyos mértékig behatárolják. A szalagok további jelentős funkciója az emberi test statikájának fenntartása. A szalagok az izomtónussal együtt képesek jelentős izommunkát megtakarítani (pl. laza testhelyzetben állás esetén). A szalagok csak csekély mértékig rugalmasak. Ezért esetleges túlnyújtást (pl. egy rossz lépés) követően hosszabb pihenőfázis szükséges, mielőtt az ízületet újra terhelnénk.",
          "a) Ízületi tömlők (bursae synoviales) A nyálkatömlők vékonyfalú, nyálkás réteggel bevont felszínű tömlők. Mindenütt megtalálhatók (izom, ín, bőr), valamint a csontkiszögelések mentén is húzódnak. Szerepük, nyomásos terhelés esetén a puha részek védelme és a súrlódás csökkentése.",
          "b) Köztes korongok A köztes korongok felfogják és csillapítják az ütésszerű terheléseket, ily módon ütközőként szolgálnak az ízületi fej és az ízületi vápa között. A lemezformájúak (pl.: a porckorongok) teljesen kitöltik az ízületi rést. Amennyiben az ízületi rést csak részben töltik ki (pl.: a térdnél) meniscus-ról beszélünk. A köztes korongok alakjukat rugalmasan képesek változtatni és egyfajta elmozdítható ízületi felszínt képeznek. Ily módon javítják az ízületi kontaktust."
        ]
      },
      {
        "heading": "2.3 A felső végtag csontjai és ízületei",
        "paragraphs": [
          "A felső végtag két részét különítjük el:",
          "A vállöv:"
        ],
        "bullets": [
          "vállöv;",
          "szabad végtag.",
          "A mellkashoz kapcsolja a szabad végtagot.",
          "A vállövet a kulcscsont (clavicula) és a lapocka (scapula) alkotja."
        ]
      },
      {
        "heading": "2.3 A felső végtag csontjai és ízületei (2. rész)",
        "paragraphs": [
          "A szabad felső végtag részei:"
        ],
        "bullets": [
          "A vállöv a mellkas felső, laterális részét öleli körül villaszerűen, mozgékonyságával különül csak el a törzstől.",
          "A szabad felső végtag a vállízületben kapcsolódik a vállövhöz.",
          "Három részből áll: kar (brachium), alkar (antebrachium), kéz (manus)."
        ]
      },
      {
        "heading": "2.3 A felső végtag csontjai és ízületei (3. rész)",
        "paragraphs": [
          "A vállöv csontjai:"
        ],
        "bullets": [
          "A kar csontos vázát egy hosszú csöves csont, a karcsont (humerus), az alkarét párhuzamosan két csont, a singcsont (ulna) és az orsócsont (radius) képezi. A kar és az alkar csontjai a könyökízületben (articulatio cubiti) kapcsolódnak össze. A kéz vázát számos csont és ízület képezi.",
          "A vállöv vázát a clavicula és a scapula alkotja. A clavicula a mellkas elülső, felső részéhez, a scapula a hátsó, oldalsó falához fekszik. A két csont összeköttetéseik, ízületek révén funkcionális egységet alkotnak.",
          "A vállízület (articulatio humeri) működésileg szabad ízület – gömbízület – tehát a tér egymásra merőleges fő síkjaiban és természetesen az összes közbülső síkban is létrejöhet elmozdulás."
        ]
      },
      {
        "heading": "2.3 A felső végtag csontjai és ízületei (4. rész)",
        "paragraphs": [
          "A vállöv ízületi mozgásai:",
          "A vállízület mozgásai:",
          "Az alkar csontjai:"
        ],
        "bullets": [
          "Elevatio-depressio, protractio-retractio, a lapocka felfelé-lefelé forgatása.",
          "Flexió-extenzió, abductio-adductio, kirotáció-berotáció, horizontális flexió-extenzió.",
          "Az alkar vázát az ulna és a radius alkotja. Hajlított könyök mellett, amikor a tenyér felfelé tekint (supinatio) a két csont párhuzamos, a hüvelykujji oldalon a radius, a kisujji oldalon az ulna helyezkedik el."
        ]
      },
      {
        "heading": "2.3 A felső végtag csontjai és ízületei (5. rész)",
        "paragraphs": [
          "A könyökízület mozgása:"
        ],
        "bullets": [
          "A könyökízület alkotásában az ulnának van nagyobb jelentősége, míg a csuklóízület alkotásában a radius vesz csak részt, az ulna nem.",
          "Flexio 150°-ig lehetséges.",
          "Extensio: normális terjedelem 0°-ig. Normális körülmények között hyperextensio nincs."
        ]
      },
      {
        "heading": "2.3 A felső végtag csontjai és ízületei (6. rész)",
        "paragraphs": [],
        "bullets": [
          "Pronatio - supinatio A kéz csontjai:",
          "Kéztő (carpus), kézközép (metacarpus), ujjak (digiti) csontjai."
        ]
      },
      {
        "heading": "2.4 Az alsó végtag csontjai és ízületei",
        "paragraphs": [
          "Az alsó végtag két részét különítjük el:",
          "A medenceöv: A törzshöz kapcsolja a szabad alsó végtagokat. A két medencecsont (os coxae) a közéjük hátulról beékelődött keresztcsonttal együtt teljesen zárt csontos gyűrűt („övet”) alkot.",
          "A szabad alsó végtag részei:"
        ],
        "bullets": [
          "medenceöv;",
          "szabad végtag.",
          "A szabad alsó végtag a csípőízület révén kapcsolódik a medenceövhöz."
        ]
      },
      {
        "heading": "2.4 Az alsó végtag csontjai és ízületei (2. rész)",
        "paragraphs": [],
        "bullets": [
          "Három részből áll: comb (femur), lábszár (crus), láb (pes).",
          "A comb csontos vázát a combcsont (femur) képezi, mely a lábszár két csontja közül csak a sípcsonttal (tibia) ízesül a térdízületben.",
          "A lábszár másik csontja, a szárkapocs (fibula) a tibiához ízesül."
        ]
      },
      {
        "heading": "2.4 Az alsó végtag csontjai és ízületei (3. rész)",
        "paragraphs": [
          "A medenceöv csontjai:"
        ],
        "bullets": [
          "A láb csontjai a felső ugróízülettel kapcsolódnak a lábszárcsontokhoz.",
          "Keresztcsont – sacrum (hátul középen); medencecsont – os coxae (kétoldalt és elöl).",
          "A medencecsontnak három csontosodási területe van: csípőcsont (os ilium) felül, ülőcsont (os ischii) alul-hátul, szeméremcsont alul-elöl (os pubis) helyezkedik el."
        ]
      },
      {
        "heading": "2.4 Az alsó végtag csontjai és ízületei (4. rész)",
        "paragraphs": [
          "A csípőízület mozgásai:",
          "A lábszár és lábtő csontjai:"
        ],
        "bullets": [
          "A csípőízület működésileg szabad ízület, tehát a tér három fő síkjában és természetesen az összes közbülsőben is létrejöhet elmozdulás.",
          "Fő mozgásirányok: flexio-extensio, abductio-adductio, rotatio (kifelé-befelé).",
          "A lábszár csontos vázát két párhuzamos helyzetű csont, a sípcsont (tibia) és a szárkapocs (fibula) alkotja. A tibia medialis, a fibula lateralis helyzetű. A térdízület alkotásában csak a tibia vesz részt."
        ]
      },
      {
        "heading": "2.4 Az alsó végtag csontjai és ízületei (5. rész)",
        "paragraphs": [],
        "bullets": [
          "A lábtő 7 csontja a láb hossztengelye mentén lateralis- alsó és medialis- felső sorban rendeződik."
        ]
      },
      {
        "heading": "2.5 A Gerinc és mozgató izmai",
        "paragraphs": [
          "A gerinc a test központi pillére. A törzs hátsó oldalán, a test középvonalában húzódó hosszanti csigolyaoszlop (columma vertebralis), amely a nyak vázát is alkotja."
        ]
      },
      {
        "heading": "2.5.1 A gerinc görbületei",
        "paragraphs": [
          "A felnőtt ember gerince saggitalis síkban való vizsgálatnál kétszeres S-görbületet mutat. Egy egészséges és deformitásoktól mentes gerinc harmonikus, és a görbületek kiegyenlítik egymást.",
          "A nyaki szakasz előre domborodik (nyaki lordosis), a háti szakasz hátra (kyphosis), az ágyéki ismét előre, míg végül a keresztcsonti és farki szakasz ismét hátrafele görbül."
        ]
      },
      {
        "heading": "2.5.2 A gerinc felépítése",
        "paragraphs": [
          "A gerinc 33-35 darab csigolyából (vertebra) épül fel, amelyek egymással folytonos összeköttetések (porc, szalag) és ízületek révén kapcsolódnak. A 33-35 csigolyából csupán a felső 24 valódi csigolya, mert az alsók nagymértékben módosultak.",
          "A csigolyák felosztása a következő:"
        ],
        "bullets": [
          "7 nyakcsigolya (vertebrae cervicales)",
          "12 hátcsigolya",
          "5 ágyékcsigolya (vertebrae lumbales)",
          "5 keresztcsonti csigolya, melyek keresztcsonttá (os sacrum) csontosodtak össze",
          "(vertebrae thoracales) 4-6 csökevényes farokcsigolya (vertebrae coccygeae), melyek farokcsonttá (os coccygis) csontosodtak össze"
        ]
      },
      {
        "heading": "2.5.3 A gerinc funkciói",
        "paragraphs": [
          "A gerinc teherviselő funkciója mellett jelentős mozgékonysággal rendelkezik. A mozgás terjedelme az egyes csigolyák közötti kis mozgások összegeződéséből adódik. 1) Támasztó funkció",
          "2) Védő funkció A központi idegrendszer testünk legérzékenyebb része. Ezért fokozott védelemre szorul. A gerincvelő védelmét a gerinc látja el. A hátcsigolyák a bordákkal együtt képzik a mellkast, amely a belső szerveket védi. 3) Rugófunkció Agyunk nem csak a közvetlen mechanikus sérüléseknek van kitéve, hanem a rázkódásból lökésszerű behatások is veszélyeztethetik. A porckorongok és a kettős S-görbület révén a fent leírt módon látja el a csigolyaoszlop rugófunkcióját. 4) Mozgásfunkció A gerinc mozgásfunkciója nem csak rugózó szerepéből fakad, hanem a belső szervek működése miatt is lényeges. A légzés, táplálék-feldolgozás, terhesség a mellkasban és a hasüregben térfogatváltozást eredményeznek, melyhez a gerincnek alkalmazkodnia kell. Az egyensúlyi helyzet megtartása állásban, járáskor és futáskor szintén megkövetelik a gerinc kiegyenlítő mozgását."
        ],
        "bullets": [
          "Célja, hogy a törzsünk ne rogyjon össze formátlan masszává.",
          "A gerinc számtalan izom számára tapadási pontként is szolgál. A végtagok ízületekkel és izmokkal csatlakoznak a gerinchez. Csak egy stabil csigolyaoszlop képes a karok és lábak mozgásait megtámasztani."
        ]
      },
      {
        "heading": "2.5.4 A mozgásszegmens",
        "paragraphs": [
          "A mozgásszegmens a gerinc újra és újra ismétlődő szerkezeti és funkcionális egysége.",
          "A következő elemekből épül fel:",
          "A csigolyák felépítése: A csigolyákon elülső korong alakú testet (corpus vertebrae, csigolyatest) és hátsó felszínéről kétoldalt eredő ívet (arcus vertebrae, csigolyaív) lehet megkülönböztetni. Az ív és a test hátsó felszíne a csigolyalyukat (foramen vertebrale) határolja. A csigolyaívről oldalra és kissé hátrafelé erednek a harántnyúlványok (processus tranversus), hátul a középvonalban a páratlan tövisnyúlványok (processus spinosus), felfelé és lefelé mindkét oldalon az ízületi nyúlványok (processus articularis sup. et. inf.)."
        ]
      },
      {
        "heading": "2.5.4 A mozgásszegmens (2. rész)",
        "paragraphs": [
          "A szomszédos csigolyák között apró ízületek találhatók, melyek a gerinc sokirányú mozgását lehetővé teszik (előre, hátra és oldalra hajlítás, fordítás).",
          "Oldalról nézve a csigolyák között apró üregek láthatóak, az úgynevezett csigolyaközti hézagok.",
          "Ezeken keresztül hagyják el az idegdúcok a gerinccsatornát."
        ]
      },
      {
        "heading": "2.5.4 A mozgásszegmens (3. rész)",
        "paragraphs": [
          "A mozgásszegmens központi része a porckorong. Fontos részek még a kicsi csigolyaízületek és a szalagok a csigolyanyúlványok között. Ezek tartják a mozgást a kívánt pályán és gátolják a nem kívánatos mozgáskiterjedéseket.",
          "A porckorong a gerinc ütközéscsillapítója és egyben a legérzékenyebb alkotóeleme is.",
          "Puha, magas víztartalmú magból és egy rostgyűrűből áll, amely a magot körül öleli és a rendeltetési helyén tartja. A porckorong rostgyűrűi a csigolyatestből ágaznak ki és ferdén egymásba illeszkedő rétegekbe rendeződnek úgy, hogy a csigolyák mozgása esetén mindig egy részük feszültség alá kerül. A porckorongok a háti szakaszon a legvékonyabbak és az ágyéki szakaszon a legvastagabbak."
        ]
      },
      {
        "heading": "2.5.4 A mozgásszegmens (4. rész)",
        "paragraphs": [
          "A porckorong, mint a külső terhelések csillapítója: A porckorong biztosítja a csigolyatestre jutó egyenletes nyomáseloszlást és felfogja a gerincet érő durva lökésszerű terheléseket.",
          "A középpontban elhelyezkedő kocsonyás mag igyekszik abba az irányba megnyúlni, amerre a csigolyák egymáshoz nyomódnak. A testsúlyból, az izomfeszülésből és a szalagrendszer feszüléséből ellennyomás keletkezik, amely a kocsonyás magot, mint egy vízpárnát állandóan kiegyenlíti. A kocsonyás mag ugyan formálható, de nem nyomható össze.",
          "A porckorongot nem szövik át vérerek, ezért a környezetének folyadékaiból táplálkozik. A gerincet érő nyomás esetén a nedvesség a porckorongokból kipréselődik, ellazulásnál a nedvesség a porckorongokba felszívódik."
        ]
      },
      {
        "heading": "2.5.4 A mozgásszegmens (5. rész)",
        "paragraphs": [
          "A csigolyaoszlop minden mozgása folyadék-eltolódást hoz létre a porckorongban. A törzs előre hajlításakor a porckorong elülső fele fokozott nyomás alá kerül, a folyadék a hátsó részbe préselődik. Hátrahajlításnál ugyanez pontosan ellenkezőleg történik.",
          "A porckorongokat a csigolyaoszlop mozgása tartja életben. A terhelés váltakozása a porckorongok működőképességének szempontjából meghatározó jelentőségű. Az egyoldalú igénybevétel éppolyan káros, mint a hosszan tartó terhelési szünetek.",
          "A porckorong terhelésének vizsgálata: Amíg a porckorong ép, képes sok, és gyakran extrém terhelést is felfogni és kibírni."
        ]
      },
      {
        "heading": "2.5.4 A mozgásszegmens (6. rész)",
        "paragraphs": [
          "Nem rendelkezik idegekkel, ezért fájdalom sem keletkezik benne.",
          "Az idő előrehaladtával azonban repedések, szakadások, felpuhulások, elhalt területek keletkeznek rajta, a kocsonyás mag különböző elváltozásai jöhetnek létre. Ezeken az elváltozásokon keresztül a porckorong közvetlen környezetére olyan hatást gyakorolhat, amely többnyire rendkívül fájdalmas és kellemetlen.",
          "Az eltorzult porckorong összelapulásával a elmozdíthatja csigolyarésen a kis kitüremkedve csigolyaízületeket, nyomhatja feszítheti az a idegdúcokat, szalagrendszert, megszakíthatja a csigolyaízületek apró ízületi tokjait és számos egyéb módon okozhat kellemetlenségeket."
        ]
      },
      {
        "heading": "2.5.4 A mozgásszegmens (7. rész)",
        "paragraphs": [
          "A porckorongok elhasználódása természetes folyamat, amellyel mindannyiunknak számolni kell. Sajnos napjaink civilizációjából fakadó mozgásszegény életstílusunk, az ülő életmód nagyban elősegíti a porckorongok idő előtti elhasználódását."
        ],
        "bullets": [
          "a) Csigolya A csigolya alapfelépítése a gerinc mind a három szakaszában azonos. A fő súlyt a csigolyatest hordozza, melynek tömege a csigolyaoszlop ágyéki szakaszán a legnagyobb, hiszen itt éri a csigolyát a legnagyobb terhelés. A nyak-, hát- és ágyéki csigolyák a csigolyatestek méretében, az egyes ízületi felszínek formájában és elhelyezkedésében különböznek egymástól.",
          "b) Porckorong A csigolyák, a legfelső két csigolya kivételével, porckorongokkal (discus intervertebralis) kapcsolódnak egymáshoz."
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése",
        "paragraphs": [
          "2.5.5.1 Hátizmok Axiális törzs- és nyakizmok A törzs izmainak ez a csoportja a gerinccel szoros anatómiai és funkcionális kapcsolatban áll. Fő tömege a gerinc hátsó oldalán, a tarkótájéktól a keresztcsont hátsó felszínéig húzódik. Ezeket az izmokat, melyek egy páros izomoszlopban helyezkednek el, mély hátizmoknak nevezzük.",
          "Mély hátizmok A csigolyák tövisnyúlványa és harántnyúlványa közötti árkot töltik ki, több rétegben helyezkednek el és igen sokféle bonyolult lefutású részből állnak. Ezek közül csak a lényegesebbekkel foglalkozunk:"
        ],
        "bullets": [
          "A keresztcsonttól a bordák hátsó részére és innen a nyakcsigolyák processus tranversusához - azaz a harántnyúlványokhoz - vezet."
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (2. rész)",
        "paragraphs": [
          "A tarkó- és nyakizmok részben a mély hátizmok folytatásaként a gerinc hátsó oldalán fekszenek, részben a gerinc előtt találhatók.",
          "2.5.5.2 A hátizmok működése A mély hátizmok a gerinc extensor, lateralis flexor és rotator izmai. Ha az összes izom egyidejűleg mindkét oldalon összehúzódik a gerinc és a fej extendálódik.",
          "A M. erector spinae legmediálisabb része csak extenziós hatású, míg az oldalsó részek oldal felé hajlítják a gerincet."
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (3. rész)",
        "paragraphs": [
          "A transverzospinalis rendszer fő működése a rotatio (ellenoldal felé), kétoldali izomműködésnél extenziót hoznak létre a csigolyaoszlopban.",
          "Tehát a mély hátizmok fő működése a gerinc egyenesen tartása a gravitáció ellen.",
          "A hátizmok „térképét” úgy kell elképzelnünk, mint egy vitorlás hajó árbócának a kötélzetét."
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (4. rész)",
        "paragraphs": [
          "A szimmetria meghatározó fontosságú, hiszen ha egyes izmok, ill. szalagok elgyengülnek vagy túlzottan megrövidülnek, a gerinc kibillen egyensúlyából.",
          "A gerincet tartó teljes hátizomzat úgy rendeződik el, hogy ideális esetben a csigolyaoszlop mozgásszegmenseit tehermentesíti. Minél erősebb a hátizomzat, annál kevésbé vannak a porckorongok, az ízületek és a gerinchez csatlakozó szalagok igénybe véve.",
          "Amennyiben a hátizomzat túl gyenge, a csigolyaoszlop hajlítás esetén közvetlenül és fokozottabban terhelődik. A mozgásszegmensek egyes részei túlterhelődnek, és ez hosszú távon fájdalomhoz és degeneratív elváltozásokhoz vezet."
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (5. rész)",
        "paragraphs": [
          "2.5.5.3 Hasizmok A hasizmok a gerinc, a mellkas alsó része és a medence felső része között több irányba rendezett, egységes izomfalat alkotnak. A széles, lapos hasizmok három rétegben helyezkednek el egymás alatt.",
          "Külső ferde hasizom (M. obliquus externus abdominis) Az alsó nyolc borda külső felszínén ered több csipkeszerű részlettel, rostjai felülről hátulról előre és lefelé futnak. Hátsó része a csípőlapát szélén tapad husosan,elülső része széles inas lemezbe (aponeurosis) megy át.",
          "Belső ferde hasizom (M. obliquus internus abdominis)"
        ],
        "bullets": [
          "Ered: a csípőlapát középső ajakszerű érdességén és a fascia thoracolumbalison."
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (6. rész)",
        "paragraphs": [
          "Haránt hasizom (M.transversus abdominis)"
        ],
        "bullets": [
          "Tapad: hátsó része izmosan három alsó bordán, a középvonal felé sugárzó rostjai a linea albába mennek át, az inas része a köldök feletti területen két lemezre válik szét, majd szintén a linea albában tapad.",
          "Ered: szélesen az alsó bordák belső felszínén, fascia thoracolumbalison, csípőtarajon.",
          "Tapad: rostjai csaknem teljesen vízszintesen haladva bőnyébe mennek át és a linea albában végződnek."
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (7. rész)",
        "paragraphs": [
          "Egyenes hasizom (M.rectus abdominis)",
          "Négyszögű ágyékizom (M.quadratus lumborum)"
        ],
        "bullets": [
          "Ered: az 5-7. bordaporc külső felszínén.",
          "Tapad: a szeméremcsont felső szárán.",
          "A hasfal hátsó részének alkotásában résztvevő izom."
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (8. rész)",
        "paragraphs": [],
        "bullets": [
          "Ered: a 12. bordán.",
          "Rostlefutás: a lumbális gerinccel párhuzamosan.",
          "Tapad: a csípőtaraj hátsó részén, de egyes rostjai a lumbális csigolyák harántnyúlványán."
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (9. rész)",
        "paragraphs": [
          "2.5.5.4 A hasizmok működése A hasizmok a gerincmerevítő izomcsoport antagonistái (ellenhatói) melyek a törzset előre hajlítják. A hasizmok nagyobb erőkarral működnek, mint a hátizomzat. Természetesen a hasizmoknak és a hátizomzatnak harmonikusan kell együttműködniük, hogy a felegyenesedett testtartást garantálni tudják.",
          "A hasizmok együttes működése a hasüregi nyomást (hasprést) fokozza.",
          "A gerinc flexiós mozgásában főképp a m. rectus abdominis-nek van fontos szerepe. Ugyancsak részt vesznek a törzs oldalra hajlításában (egyoldali izmok működése), és a rotációs mozgásban is segítik a mély hátizmok működését."
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (10. rész)",
        "paragraphs": [
          "Rögzített medence mellett erőteljes kilégző hatásuk van.",
          "A gyenge hasizomzat következménye a hanyag tartás. A gyenge, alacsony tónusú hasizomnál a has előredomborodik, a medence előrebillen, és fokozott mértékben erősödik a gerinc deréktáji lordózisa.",
          "A hasizomzat megfeszítésével a hasüregben létrejövő nyomás révén képesek vagyunk a porckorongokat jelentősen tehermentesíteni. Ez egyébként ösztönösen történik, mint azt mindannyian tapasztaljuk. Mielőtt egy nehezebb súlyt felemelnénk, mélyen belélegzünk és benntartjuk a levegőt."
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (11. rész)",
        "paragraphs": [
          "A hasizomgyakorlatok a fitnesztréning nagyon fontos elemei, de gyakran hibásan hajtják végre őket! Ezért fontos, hogy tisztázzuk a has- és a csípőhajlító izmok közötti viszonyt.",
          "A hasizom optimális edzéséhez a gerincünket kell előrefele hajlítanunk és nem a csípőízületben elmozdulást létrehoznunk! A hasizomgyakorlat végzésénél mindig a bordákat közelítjük a medencéhez úgy, hogy közben a gerinc alsó szakaszát végig a talajhoz szorítjuk.",
          "Ha nyújtott lábemelést végzünk, a lábak súlya a gerinc ágyéki szakaszát előre húzza, és extrém mértékben megnöveli a gerinc természetes lordózisát!"
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (12. rész)",
        "paragraphs": [
          "A m.psoas major felszínes és mély részből tevődik össze. A felszínes rész a 12. háti és az 1-4. ágyéki csigolyák oldalsó felszínéről és ennek megfelelő discus intervertebralisokról ered. A mély része 1-5. lumbalis csigolyák processus costalisáról veszi kezdetét. A m.psoas major egyesül a m.iliacussal és m. iliopsoasként a fascia iliaca hüvelyezi be.",
          "A m. iliopsoas a láb előrelendítésének legfontosabb izma, lehetővé teszi a járást, továbbá a törzs előrehajlását, valamint fekvésből emeli a törzset. Ebből fakadóan a csípőhajlító izom összehúzódásával erőteljesen növeli a gerinc lordózisát. Ez pedig a hátproblémákkal szenvedők panaszait fokozza, és állapotukat még kellemetlenebbé teszi.",
          "2.5.5.5 Hátformák A csípőízület, a medence és az ágyéki gerincszakasz szétválaszthatatlan egységet képeznek."
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (13. rész)",
        "paragraphs": [
          "Ezért a keresztcsont és a medence helyzete jelentősen befolyásolja a gerinc helyzetét. Ha a medence kissé hátrabillen, a csípőízület enyhe hajlítása jön létre. Ennek eredménye pedig, hogy a gerinc ágyéki görbülete erősödik. Ha a medencét kissé előre mozdítjuk, a csípőízület kiegyenesedik és az ágyéki görbület csökken vagy eltűnik.",
          "A gerinc ugyan a hát központi szerve, de nagyban függ a hozzá tapadó izmoktól. Az egyoldalú terhelésekből vagy a mozgásszegény életmód következtében kialakuló izomrendszer kiegyensúlyozatlanság eredményezheti a gerinc normálistól eltérő formáját.",
          "A gerinc különböző formákat vehet fel, melyeket különböző kompenzációkon keresztül lehet fenntartani. Az egyes fiziológiás görbületek túlzott mértékétől vagy kevésbé kiformálódásától függően a következő formák fordulnak elő:"
        ]
      },
      {
        "heading": "2.5.5 A gerincet rögzítő és mozgató törzsizomzat és működése (14. rész)",
        "paragraphs": [],
        "bullets": [
          "a) M. erector spinae • A felületes réteg izmainak összefoglaló neve.",
          "b) Transverzospinalis izomrendszer • Többrétegű izomrendszer, melynek tagjai a csigolyák harántnyúlványain erednek és a tövisnyúlványokon tapadnak."
        ]
      }
    ]
  },
  {
    "id": "ana-ch-3",
    "subjectId": "anatomia",
    "order": 3,
    "title": "Aktív mozgatórendszer",
    "subtitle": "99 rész · ~28 perc",
    "readMinutes": 28,
    "sections": [
      {
        "heading": "3.1.1 Vázizomzat",
        "paragraphs": [
          "Az ízületi mozgások, mint aktív mozgások, a vázizomzat közreműködésével valósulnak meg.",
          "Az izomműködést az idegrendszer irányítja. A vázizomzat fő működése:",
          "A vázizomzat mellékműködése:"
        ],
        "bullets": [
          "Összehúzódáskor a passzív mozgatórendszer mozgatása (ízületi mozgások).",
          "ízület rögzítése;",
          "testüregek védelme (pl. hasfal);",
          "az anyagcserében;",
          "a hőtermelésben;",
          "a vérkeringés serkentésében."
        ]
      },
      {
        "heading": "3.1.1 Vázizomzat (2. rész)",
        "paragraphs": [
          "Azok az izmok amelyek a mozgás kivitelezésében együttműködnek, synergisták (társizmok), amelyek egymással ellentétesen működnek antagonisták, valamint beszélünk még közömbösítő, neutralizáló izmokról is. A közömbösítő izmok egy másik, nem kívánatos izom hatását, részműködését, ellensúlyozzák. Például a csuklót tenyéri irányba főleg az orsócsonti és singcsonti csuklóhajlító izom hajlítja. Amennyiben egyikük működése kiesik, nem jön létre ún. tiszta tenyéri irányú hajlítás, mert érvényesül a társizom működése, vagyis hajlítás közben orsócsonti vagy singcsonti irányba húzza a kezet. Az antagonisták és synergisták kombinációja biztosítja a mozgások váltakozását. Az ellentétes működésű izmok ellenkező irányú mozgást váltanak ki (pl. könyökhajlítás, könyökfeszítés).",
          "Az izmok működésében fontos a nyugalmi feszülési állapot, amit izomtónusnak hívunk.",
          "A vázizomzat szerkezete, fogalmak Az izmok hatását nagyban befolyásolja, hogy az általuk működtetett ízülethez közel vagy távol tapadnak-e. A közel tapadó izmok, a spurt izmok, amelyek egy mozgáspálya mentén gyorsulást produkálnak. A távolabb tapadó izmok shunt izmok, amelyek a mozgó csontok hossztengelye mentén centripetális erőt fejtenek ki (centripetális: középponthoz közelítő). Például a könyökízület hajlításakor spurt izom a kétfejű karizom, shunt izom a karorsó izom."
        ]
      },
      {
        "heading": "3.1.1 Vázizomzat (3. rész)",
        "paragraphs": [
          "Az egy ízületet áthidaló izmok rendszerint ún. nyílt kinetikus láncban mozognak. Ezek a mozgások egyszerűek, könnyen követhetők, mert a végrehajtó izmokban az ún. reciprok beidegzés elve érvényesül, vagyis a működő izmok összehúzódásakor az antagonista izmok ellazulnak és viszont. (Reciprok: 1) kölcsönös, 2) fordított, ellentett) A vázizomzatnál eredést (origo) és tapadást (insertio) különböztetünk meg.",
          "Az eredés mindig nyugvó, a tapadás pedig a mozgó csontokon van.",
          "A végtagokon az eredés mindig proximálisan, a tapadás mindig distálisan helyezkedik el. Az eredésnél a fej található, amely az izomhasban (venter) folytatódik, és végül ínban (tendo) végződik. A két, három, vagy több résszel eredő, de közös részbe összeolvadó részeket fejnek (caput) nevezzük. Az izmokat inak rögzítik a csontokhoz. Az izmot kötőszöveti burok, az izompólya vagy bőnye borítja és választja el a szomszédos szervektől."
        ]
      },
      {
        "heading": "3.1.1 Vázizomzat (4. rész)",
        "paragraphs": [
          "A vázizomzat elsőszámú feladata az erőkifejtés. Az izom ereje nagyrészt az élettani tényezőktől függ.",
          "Az izmok működésének járulékos berendezései:"
        ],
        "bullets": [
          "Izompólya, fasciae: az egyes izomrostokat vagy izomcsoportokat vonja be, és így a különböző izmok egymáson való elcsúszását könnyíti, egyúttal ebben futnak az izmokat ellátó erek és idegek.",
          "Ínhüvely, vaginae tendineum: az inakat csőszerűen burkolják és azok könnyű elcsúszását biztosítják."
        ]
      },
      {
        "heading": "3.1.1 Vázizomzat (5. rész)",
        "paragraphs": [],
        "bullets": [
          "Nyálkatömlők, bursae synoviales: feladata közvetlenül a csonton elcsúszó izom védelme.",
          "Zsírtestek, corpora adiposa: az egyes izmok között terülnek el és könnyítik az elmozdulásukat."
        ]
      },
      {
        "heading": "3.1.2 Az izom szerkezete",
        "paragraphs": [
          "Egy izomsejt a következő alkotóelemeket tartalmazza: Sejthártya (sejtmembrán) Fehérjékből és zsírokból álló, féligáteresztő hártya, amely a sejtet határolja és különböző anyagok mozgását szabályozza a citoplazmából kifele, ill. visszafele. Általában a kis molekulák, mint a víz, a cukor és aminosavak könnyen átjuthatnak a sejthártyán, míg a nagyobb molekulák (pl. keményítő) nem képesek erre. A sejthártya tehát fontos szerepet játszik az aktív transzportban, a hormonális válaszokban és a sejtek anyagcseréjében.",
          "Sejtközpontok Több sejtközpont, melyek a genetikus információkat hordozzák és a sejt anyagcsere folyamatait szabályozzák. Izomsejtek esetén ezek mindig a sejt szélén találhatóak, hogy az összehúzódási folyamatot ne zavarják.",
          "Kontrakciós elemek (aktin, miozin) Az erőkifejtésért és hosszváltozásért felelősek."
        ]
      },
      {
        "heading": "3.1.2 Az izom szerkezete (2. rész)",
        "paragraphs": [
          "Mitokondriumok A sejt belső kis erőművei. Itt zajlanak az aerob energiatermelő folyamatok. A mitokondriumok a lebontó anyagcsere központjai. Bennük játszódik le a sejtlégzés és képződik a sejt ATP-szükségletének túlnyomó része. Számuk a sejt típusától függően váltakozik.",
          "Sejtplazma Egyfajta fehérje tartalmú oldat. Itt találhatóak a glikogén- és zsírraktárak, mint tartalék fűtőanyagok. Itt zajlanak az anaerob energiatermelő folyamatok is (energianyerés oxigén égetése nélkül).",
          "Endoplazmatikus hálózat (ER) Lapos zsákokból, csövekből kiterjedt membránrendszer, melynek belsejét plazmaállomány tölti ki. A fehérjeszintézisért felelős."
        ]
      },
      {
        "heading": "3.1.2 Az izom szerkezete (3. rész)",
        "paragraphs": [
          "Az izom szerkezete:",
          "Szerkezetük és viselkedésük alapján háromféle izomszövetet különböztetünk meg: Simaizom Harántcsíkolt izom Szívizom Jellemzője:",
          "Jellemzője:"
        ]
      },
      {
        "heading": "3.1.2 Az izom szerkezete (4. rész)",
        "paragraphs": [
          "Jellemzője:",
          "Akaratunktól függetlenül a A harántcsíkolt izomszövet a A harántcsíkolt izomszövet vegetatív idegrendszer hatására vázizmokat építi fel.",
          "különleges fajtája."
        ]
      },
      {
        "heading": "3.1.2 Az izom szerkezete (5. rész)",
        "paragraphs": [
          "Akaratunktól függően működik, gyors Akaratunktól függetlenül összehúzódásra képes, de hamar elfárad.",
          "működik, gyors működik. Lassan húzódik össze, de tartós összehúzódásra képes, lassan fárad.",
          "összehúzódásra képes."
        ]
      },
      {
        "heading": "3.1.2 Az izom szerkezete (6. rész)",
        "paragraphs": [
          "Elnyúlt orsó alakú sejtek Egy-egy rost igen sok magot Egységei nem rostok, alkotják. Minden izomsejt tartalmaz, amik a sejthártya - a hanem sejtek, melyek csak egy magot tartalmaz, sarcolemma - alatt helyezkednek el.",
          "térhálózatot alkotnak. A ami pálcika alakú és a sejt A harántcsíkolt izomrost felszínét sejtek Y-alakban közepén helyezkedik el.",
          "finom hártya borítja."
        ]
      },
      {
        "heading": "3.1.2 Az izom szerkezete (7. rész)",
        "paragraphs": [
          "elágazódnak, és A plazmában találhatók a A plazmában - sarcoplasma - contractilis myofibrillumok, myofibrillum kötegek vannak. A amelyek hosszirányú haráncsíkolt izom hosszmetszetén elrendeződést mutatnak. A vékony, egymással változó, sötét és simaizom-sejtek között világos, haránt irányú csíkok kötőszövet helyezkedik el és láthatók (anizotrop és izotrop). Ez a a simaizom erei és idegei a csíkoltság az izomrost szerkezeti kötőszövetben futnak.",
          "egységét -sarcomert- felépítő myofibrillumokban levő I- és A- A zsigerek, belső szervek filamentumok elrendeződéséből falában találhatók. (bél, adódik. A sarcomer határát a két Z gyomorfal, érfal, bronchusokban, bőrben stb.) lemez alkotja. Az izomrostokat kötőszövet - endomysium - veszi Az ingerület vezetésében körül. Nagyobb rostnyalábokat fontos szerepe van a hálózatos csőrendszer - Eberth-féle haránt vonalak jelzik (tökéletlen sejthatárok). Ezek a vonalak a harántcsíkoknál sokkal vastagabbak. A myofibrillumok a mag körül radialis (sugaras) elrendezésűek. Egy izomsejt egy magot tartalmaz és a sejt közepén helyezkedik el.",
          "izmokat pedig izompólya hüvelyezi be (sérüléskor izomsérv keletkezik)."
        ]
      },
      {
        "heading": "3.1.2 Az izom szerkezete (8. rész)",
        "paragraphs": [
          "centrotubularis rendszer- A kötőszövet benyomul az izom juttatja az ingerületet a rost fibrillumokhoz.",
          "A sejtek határát az poremysium fogja össze, az egyes sarcolemmának, melytől egy belsejében levő egymásban folytatódnak.",
          "belsejébe is, és az egyes izomnyalábokat elválasztja egymástól. A rostnyalábok közti kötőszövet tartalmazza az izom ereit és idegeit."
        ]
      },
      {
        "heading": "3.1.2 Az izom szerkezete (9. rész)",
        "paragraphs": [
          "Az izomrostok felépítése, tulajdonságai: A harántcsíkolt izomszövet egysége az izomrost (izomsejt). Az izomrost, egységes sejthártyával (sarcolemma) határolt, több száz sejtmagot tartalmazó henger alakú képződmény. Belső finomabb szerkezete alapján kisebb funkcionális és szerkezeti egységekre tagolható (sarcomerek).",
          "Az izom fonalas felépítésű. A hosszan megnyúlt, egyedi 10-100μm keresztmetszetű, néhány millimétertől centiméterekig terjedő hosszúságú rostokat (sejteket) membrán (sarcolemma) borítja, amin belül a sejtmag, mitokondriumok stb. találhatók. Itt találhatóak még az izom kontraktilis tulajdonságát biztosító, speciális elemek, a miofibrillumok.",
          "A miofibrillumok a sejt tömegének 60-70%-át teszik ki, átmérőjük 1-1,5μm és a szarkoplazmába ágyazódva helyezkednek el."
        ]
      },
      {
        "heading": "3.1.2 Az izom szerkezete (10. rész)",
        "paragraphs": [
          "A szarkoplazma tartalmazza többek között az izom anyagcseréjére jellemző glikolitikus enzimrendszert (miogén frakció), az ATP-t, foszfo-kreatint, glikogént és számos egyéb a sejtműködéshez szükséges anyagot.",
          "Aktin és miozin adják az izom kontraktilis fehérjéjének mintegy 80%-át.",
          "A vázizmokra (és a szívizmokra is) jellemző a harántcsíkoltság, amit a miofibrillumot felépítő elemek hosszanti és keresztirányú periodikus elhelyezkedésének a következménye. Ezek az izom funkcionális egységei, a sarcomerek."
        ]
      },
      {
        "heading": "3.1.2 Az izom szerkezete (11. rész)",
        "paragraphs": [
          "A vázizomzat nem önmagában, hanem a mozgató idegekkel együtt képez szerves egységet. Az ingerület hatására a kontrakció úgy alakul ki, hogy az ingerület az ideg-véglemezekről átterjed a sarcolemmára, azon végigfut és átadódik a kapcsolódó rostoknak melyek összehúzódnak. Ez a beidegzettség szomatikus.",
          "A szívizmot és a simaizomzatot a vegetatív idegrendszer idegezi be."
        ]
      },
      {
        "heading": "3.1.3 Az izmok működése",
        "paragraphs": [
          "Az izmok működésének idegi szabályozása A mozgás a külvilág ingereire adott reflex-válasz egyik formája. Reflex: az idegrendszer alapvető működése, amikor valamilyen inger hatására az idegsejt közreműködésével meghatározott válaszreakció jön létre.",
          "Az izmok és a központi idegrendszer között kétirányú kapcsolat van:",
          "Az idegsejtből érkező impulzus hatására minden egyes, ugyanahhoz az idegsejthez kapcsolódó izomrost egyidejűleg és egységesen reagál és aktiválódik. Valamennyi izomrost a „mindent vagy semmit” - elv alapján húzódik össze. Ez azt jelenti, hogy egy ingerre vagy maximálisan összehúzódnak, vagy ha az inger túl gyenge egyáltalán nem reagálnak."
        ],
        "bullets": [
          "az izmok az idegrendszer felől a mozgató idegen keresztül kapják a „mozgásparancsokat”,",
          "de az idegrendszer is kap információkat az izmok feszülési állapotáról."
        ]
      },
      {
        "heading": "3.1.3 Az izmok működése (2. rész)",
        "paragraphs": [
          "Az erőkifejtés intenzitása a mozgásban résztvevő mozgatóegységek számától függ.",
          "Minél nagyobb az intenzitás, annál több mozgatóegység kapcsolódik be a munkába. Ezen a módon addig a pontig növelhető az izom teljesítménye, ahol már valamennyi mozgatóegység működésbe lép. Az izom teljesítményfokozásának másik módja a mozgatóideg-rostban végigfutó idegimpulzusok sűrűségének növelése. Ennek értéke 5 és 50 impulzus/sec között változhat. Az intenzitás növelésének e két módja egyidejűleg jut érvényre. Könnyű izommunka esetén az egyre több mozgatóegység bekapcsolása érvényesül, az intenzitás jelentős növelésekor azonban rohamosan nő az idegimpulzusok leadásának sűrűsége is.",
          "A mozgatóegység A vázizmok önmagukban nem képesek összehúzódásra. Az izomrostok összehúzódásának kiváltásához idegi impulzusokra van szükség. Ezeket az idegi impulzusokat a gerincvelő elülső szarvában található mozgató neuron (motoneuron) adja ki és egy idegszálon keresztül továbbítja az izomrosthoz. Az idegrost és az izomrost kapcsolódását neuromuszkuláris szinapszisnak nevezzük. Az izomműködést tehát közvetlenül a központi idegrendszer irányítja."
        ]
      },
      {
        "heading": "3.1.3 Az izmok működése (3. rész)",
        "paragraphs": [
          "A gerincvelőben vagy az agytörzsben található mozgató idegsejt, egy idegrost és az idegrosthoz csatlakozó izomrostok képeznek egy funkcionális egységet. Ezt a funkcionális egységet nevezzük mozgatóegységnek, vagy motorikus egységnek.",
          "Idegsejt (neuron): az idegrendszert felépítő, az ingerület továbbítására specializálódott nyúlványos sejt. Az idegsejtek alaptípusa, az állatok és az ember különböző szervei között lehetővé teszi a gyors információszállítást. Ha a neuronok jelentős számban kapcsolódnak (agyban), nem csak szállítják az információt, hanem fel is dolgozzák. Központi, sejtmagot tartalmazó részük a sejttest. Rövid, gazdagon elágazó nyúlványai, amelyek a központi részből ágazódnak ki a dentritek. Általában ezek veszik fel az ingert és továbbítják az ingerületet a sejttest felé.",
          "A nyúlványok másik típusa a hosszú, kevéssé elágazó axon, amelyből sejtenként általában egy van. Az axonok körül a gliasejtek nyúlványai többszörösen feltekeredve szigetelő réteget hoznak létre. A velőshüvelynek köszönhetően az ingerületvezetés sebessége többszörösére növekszik. A velőshüvelyes axon neve idegrost."
        ]
      },
      {
        "heading": "3.1.3 Az izmok működése (4. rész)",
        "paragraphs": [
          "A receptorok a külső és belső környezeti ingereket felvevő sajátos készülékek, amelyek nem csak felveszik az ingereket, de át is alakítják olyan jellé (kóddá), amelyet továbbítani képesek. Ez a jel az akciós potenciál. Az izmokban a fájdalomérző receptorokon kívül két speciális receptor, az izomorsó és az ínorsó helyezkedik el, melyek az izmok, inak aktuális feszülési állapotát érzékelik.",
          "A testünk számtalan mozgatóegysége szabályozza az erőkifejtések nagyságát, sebességét és koordinálja mozdulatainkat. A mozgatóegységek végtelenül precíz együttműködésének eredménye testünk minden mozdulata és mozgása.",
          "3.1.3.1 Izomorsó és nyújtási reflex Az izomban az izomrostokkal párhuzamosan elhelyezkedő izomorsók érzékelik az izom minden hosszváltozását (megnyúlást). Amennyiben az izom hirtelen megnyúlik az izomorsó impulzust ad, amely gyors vezetőképességű idegroston keresztül a hozzá kapcsolódó és a gerincvelőben elhelyezkedő idegsejthez fut. Az idegsejt az inger hatására aktiválódik és az izomnak a mozgató idegroston keresztül parancsot ad az összehúzódásra. Az összehúzódással az izom megnyúlása megszűnik és ezzel együtt az izomorsó ingerlése is. Ezt a folyamatot nevezzük nyújtási reflexnek."
        ]
      },
      {
        "heading": "3.1.3 Az izmok működése (5. rész)",
        "paragraphs": [
          "A nyújtási reflex tulajdonképpen védelem az izom túlnyújtása és az ebből fakadó esetleges sérülésekkel szemben (izomrándulás, izomszakadás).",
          "3.1.3.2 Ínorsó és gátló reflex Az izom és az ín közötti átmenetben találhatóak az ínorsók. Az ínorsók akkor reagálnak, ha az izomban, és ezzel egyidőben az ínban a feszülés hirtelen erősen megnő. Ez akkor történik, ha hirtelen extrém nagy erőkifejtésre kényszerül az izom. Az információ érzékeny idegrostokon keresztül ugyancsak a gerincvelőbe jut és az izomfeszülés csökkenését eredményezi. Ezt a jelenséget gátló reflexnek nevezzük. Az ínorsók ily módon védenek a túlterhelésekből fakadó izom és ínsérülések ellen."
        ]
      },
      {
        "heading": "3.1.4 Kinesztézis, izomérzés",
        "paragraphs": [
          "Minden mozgás végrehajtásakor, de különösen a bonyolultabb sportmozgások esetében meghatározó a folyamatos tájékozottság a testrészek helyzetéről és az izmok pillanatnyi állapotáról. Az izomkontrakciót irányító mozgató idegsejteknek mindenekelőtt tudniuk kell, hogy az izom éppen milyen helyzetben és milyen feszülési állapotban van.",
          "Az izmok pillanatnyi hosszát és feszülését speciális érzékelő egységek, az úgynevezett proprioceptorok figyelik és jelzik a központi idegrendszernek. Az ezekből az érzékelőkből származó érzéseket nevezzük izomérzésnek vagy kinesztézisnek.",
          "Az izmokban található érzékelőket izomorsónak, az inakban találhatóakat pedig ínorsónak vagy Golgi-féle készüléknek nevezzük."
        ]
      },
      {
        "heading": "3.1.5 Izomtónus és izomrostok",
        "paragraphs": [
          "3.1.5.1 Izomtónus Az izom- és ínorsók szabályozzák az izmok tónusát, alapfeszülését. Az izomtónus biztosítja azt, hogy testünk a nehézségi erővel szemben állandóan természetes helyzetben maradhasson. A rendszeresen sportoló ember szép, feszes tartása az izmok magas alaptónusából következik, míg a nem sportoló emberek gyakori tartáshibái a gyenge izomtónus következményei.",
          "Az izomműködés nem más mint az izmok alkalmankénti megrövidülése (esetleg eredeti hosszúságuk felére, egyharmadára), majd az ezt követő megnyúlás.",
          "Az izomrostok összehúzódásuk ideje szerint lehetnek gyors és lassú rostok (kontrakciós sebesség: 20-40ms, ill. 60-90ms ). Az emberei szervezetben nincsenek tisztán lassú és gyors izmok, minden vázizom kevert izom, de egyes izmokban túlsúlyban lehetnek a gyors rostok (pl. végtagok hosszú izmai), míg másokban a lassú rostok."
        ]
      },
      {
        "heading": "3.1.5 Izomtónus és izomrostok (2. rész)",
        "paragraphs": [
          "A rostösszetétel örökletesen meghatározott, ezért edzéssel ezen nem lehet változtatni. Ugyanakkor a rosttípus tömege a hipertrophia edzésmódszerrel befolyásolható.",
          "A lassú rostokban magasabb a myoglobin tartalom, nagyobb a mitokondriumok száma. E rosttípus tevékenységét az oxidatív anyagcsere folyamatok jellemzik. A gyors rostoknál az anaerob (glikolízis) anyagcsere a jellemző.",
          "Az izmok azonban nem azonos rostokból tevődnek össze, hanem kevertek. Csak az arányuk eltérő az egyes izmokon belül. Az izmok változékonyak, és a különböző ingerek hatására változnak, alkalmazkodnak, átalakulnak. Ezt a tulajdonságukat plaszticitásnak nevezzük. A fajra, egyedre jellemző genetikailag megszabott határokon belül az izmok lényeges átalakulásokra képesek. Ennek mértéke függ az igénybevételtől, az ingerek mennyiségétől, minőségétől."
        ]
      },
      {
        "heading": "3.1.5 Izomtónus és izomrostok (3. rész)",
        "paragraphs": [
          "3.1.5.2 Az izomrostok összetétele I. típusú rostok (lassú rostok) Ez a rosttípus túlnyomórészt vörös izomrostokból áll. Az izomrostok citoplazmája hemoglobinban és sejtraktárakban gazdag. Ezekben az izomrostokban, melyekben számtalan mitokondrium rendeződik el, az aerob energianyerő folyamatok dominálnak. Csak lassú összehúzódásra, de ugyanakkor tartós munkavégzésre képesek.",
          "II. típusú rostok (gyors rostok) Ebben a rosttípusban a fehér rostok vannak túlsúlyban. Myoglobin és mitokondrium viszonylag alacsony számban található bennük. Energianyerő folyamataik alapvetően anaerob jellegűek.",
          "Fontos tulajdonságuk, hogy gyors összehúzódásra képesek, de csak rövid ideig terhelhetőek."
        ]
      },
      {
        "heading": "3.1.5 Izomtónus és izomrostok (4. rész)",
        "paragraphs": [
          "Vegyes rostok Ez a rosttípus tulajdonságait illetően a lassú és gyors rostok között helyezkedik el.",
          "A vázizomzatban mind a három típusú izomrost megtalálható. Az egymáshoz viszonyított arányuk az egyes izmokban különböző lehet. A törzsizmok a lassú rostokban gazdagabbak, míg a végtagok izmai a gyors rostokból tartalmaznak többet."
        ]
      },
      {
        "heading": "3.1.6 Az izomműködés mechanikája",
        "paragraphs": [
          "Az izom működését a kontrakcióval (összehúzódással) jellemezzük a mindennapi életben, holott az izom akkor is tevékeny lehet mechanikailag, ha nem történik összehúzódás.",
          "Külső erő ellenében végzett erőkifejtéssel járó kontrakciónál három eset lehetséges:"
        ],
        "bullets": [
          "Változhat az izom hossza egyrészt akkor, ha a külső erő kisebb, a működő izom megrövidül, ekkor izotóniás kontrakcióról beszélünk.",
          "Változhat az izom tónusa, vagyis a megrövidülésre képtelen izom (pl. két végpontja rögzített) feszülése nőhet, ekkor azonban az izomrostok hossza állandó marad, izometriás vagy statikus kontrakció."
        ]
      },
      {
        "heading": "3.1.6 Az izomműködés mechanikája (2. rész)",
        "paragraphs": [],
        "bullets": [
          "Nyújtás közben (passzív hosszváltozás) nőhet az izom feszülése, auxotóniás tevékenység."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai",
        "paragraphs": [
          "a nyakszirtcsonttól a XII. hátcsigolya tövisnyúlványáig, szélesen a középvonalban.",
          "Tapad: a deltaizom eredési helyein, felső rostjai lefelé oldalra húzódva a kulcscsont vállcsúcsi egyharmadán és a vállcsúcson.",
          "Középső és alsó rostjai a lapockatövisen. Működése:"
        ],
        "bullets": [
          "Rögzített fej és törzs esetén, ha mindkét oldali izom teljesen összehúzódik, a lapockákat egymáshoz közelítik és a vállövet hátra befelé, alsó rostjai pedig lefelé húzzák."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (2. rész)",
        "paragraphs": [
          "Synerg.: széles hátizom (m. latissimus dorsi) kis és nagy rombuszizom (m.rhomboidus major et minor) lapockaemelő izom (m. levator scapulae)"
        ],
        "bullets": [
          "Rögzített fej mellett, ha csak a nyaki részek húzódnak össze, mindkét oldalon a vállöveket felfelé húzzák.",
          "Rögzített vállöv esetén a kétoldali izom nyaki részének összehúzódása a fejet hátrafele húzza."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (3. rész)",
        "paragraphs": [
          "a kis rombuszizom. a VI-VII. nyakcsigolya rombuszizom. I-IV. hátcsigolya tövisnyúlványán.",
          "tövisnyúlványán, a nagy Tapad: a lapocka mediális szélén, a lapockatövisig.",
          "Működése:"
        ],
        "bullets": [
          "Normál tónusukkal a lapockát a gerinchez rögzítik."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (4. rész)",
        "paragraphs": [
          "Synerg.: csuklyásizom (m. trapezius) lapockaemelő izom (m. levator scapulea)",
          "inasan a VIII-XII. hátcsigolya tövisnyúlványain, a körülöttük levő szalagokon, a széles ágyéki pólyán, a négy alsó borda külső felszínén."
        ],
        "bullets": [
          "Rögzített gerinc esetén a lapockát és a vállakat egymás felé, és kissé felfelé húzzák."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (5. rész)",
        "paragraphs": [
          "Tapad: lapos ínnal a felkarcsont kis gumói érdességén, felső rostjai majdnem vízszintesen, alsó rostjai felfelé húzódnak.",
          "Az izom felső részéhez a nagy görgetegizom csatlakozik, amelynek ina egyesül a széles hátizom inával.",
          "Működése:"
        ],
        "bullets": [
          "Rögzített törzsnél a felemelt kart nagy erővel lefele húzza."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (6. rész)",
        "paragraphs": [
          "Synerg.: nagy görgeteg izom (m. teres major) nagy mellizom (m. pectoralis major)",
          "ív alakban, három jól elkülöníthető részben."
        ],
        "bullets": [
          "A karokat a hát mögé viszi, és befelé forgatja (pl. a farzsebbe nyúlás)."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (7. rész)",
        "paragraphs": [
          "Elhaladnak a kétfejű karizom hosszú fejének ina felett, és eltűnnek a deltaizom elülső széle alatt."
        ],
        "bullets": [
          "Kulcscsonti rész: a kulcscsont külső oldalán, a belső és középső harmadban.",
          "Szegycsont-bordai rész: a szegycsonton és a II-VI. bordaporcogó külső felszínén."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (8. rész)",
        "paragraphs": [
          "Tapad: inasan, sajátos U alakban, a felkarcsont nagy gumójának az élén.",
          "Működése:"
        ],
        "bullets": [
          "Hasi rész: az egyenes hasizom hüvelyének elülső lemezén, felül, a bordaív mellett.",
          "Rögzített mellkas mellett (a széles hátizommal együttműködve) a felemelt kart nagyerővel lefele húzza."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (9. rész)",
        "paragraphs": [
          "Synerg.: széles hátizom (m.latissimus dorsi), kétfejű karizom (m.biceps brachii)",
          "a kulcscsont vállcsúcsi végén, a vállcsúcson és a lapockatövisen."
        ],
        "bullets": [
          "A távolított kart közelíti, előrehúzhatja (pl. mellúszás)."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (10. rész)",
        "paragraphs": [
          "Tapad: a vállízületet beborítva a karcsont középső harmadán, a külső oldalon, a delta érdességén, a felszínen húsosan, mélyebben inasan.",
          "Működése:"
        ],
        "bullets": [
          "Rögzített végtag mellett az egész izom összehúzódása a kart a vállízületben távolítja kb. 90°-ig.",
          "Ha az izom elülső része húzódik össze, a kart távolítja, előrehúzza és befelé forgatja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (11. rész)",
        "paragraphs": [
          "Synerg.: széles hátizom (m. latissimus dorsi), háromfejű karizom (m. triceps brachii)",
          "a saját árkában, a csuklyásizom alatt a lapockatövis feletti árokban helyezkedik el."
        ],
        "bullets": [
          "Az izom hátsó részének összehúzódása a kart távolítja, a távolított kart hátrahúzza, és kifelé forgatja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (12. rész)",
        "paragraphs": [
          "Tapad: a vállcsúcs alatt húzódva, a karcsont nagy gumójának felső izombenyomatán.",
          "Működése:"
        ],
        "bullets": [
          "Rögzített lapocka mellett a vállízületben a kart a deltaizommal együtt a vízszintesig emeli.",
          "Segít a kar kifelé forgatásában, hátrafeszítésében."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (13. rész)",
        "paragraphs": [
          "Synerg.: kis görgeteg izom (m.teres minor) tövis alatti (m. infraspinatus) deltaizom (m.deltoideus)",
          "a lapockatövis alatti árokban Tapad: a karcsont nagy gumóján Működése: A kart kifelé forgatja.",
          "Synerg.: tövis feletti (m.supraspinatus), kis görgeteg (m. teres minor)"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (14. rész)",
        "paragraphs": [
          "a lapockatövis alatti árok külső szélén Tapad: a karcsont nagy gumóján Működése: A kart kifelé forgatja.",
          "Synerg.: tövis feletti (m.supraspinatus), tövis alatti (m. infraspinatus)",
          "a lapocka alsó csúcsán Tapad: a karcsont kis gumóján Működése: A megemelt kart a törzshöz közelíti, és befelé forgatja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (15. rész)",
        "paragraphs": [
          "Synerg.: széles hátizom (m. latissimus dorsi), lapocka alatti izom ( m. subscapularis)",
          "a lapocka bordák felé eső árkában Tapad: a karcsont kis gumóján Működése: A megemelt kart a törzshöz közelíti, és befelé forgatja.",
          "Synerg.: nagy görgeteg izom (m. teres major)"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (16. rész)",
        "paragraphs": [
          "a lapocka hollócsőr nyúlványán Tapad: a karcsont középső harmadának belső szélén Működése: A kart a vállízületben hajlítja.",
          "Synerg.: kétfejű karhajlító izom (m. biceps brachii)"
        ],
        "bullets": [
          "a gerinc egyenes tartása a nehézségi erő ellen",
          "a gerinc feszítése 13.A haránt és tövisnyúlványok közötti (transversospinalis) izomrendszer."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (17. rész)",
        "paragraphs": [
          "A keresztcsonttól a II. nyakcsigolyáig ill. nyakszirtcsontig húzódik.",
          "Működése: A transversospinalis rendszernek fő működése - egyoldalú összehúzódás esetén - a törzs fordítása (ellenkező irányba).",
          "a csípőtaréj hátsó részén, a belső ajakon Tapad: a XII. borda alsó szélén, egyes rostjai az I-IV. ágyékcsigolya harántnyúlványán Működése:"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (18. rész)",
        "paragraphs": [],
        "bullets": [
          "Rögzített medence mellett az egyoldali izom összehúzódása esetén a törzset saját oldala felé hajlítja.",
          "Kétoldali összehúzódása esetén a törzset feszíti.",
          "Rögzített mellkas (bordák) esetén emeli a medencét."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (19. rész)",
        "paragraphs": [
          "szélesen a hat alsó borda belső felszínén, az ágyéki pólyán, az I-IV. ágyékcsigolya harántnyúlványán és a csípőtaréjon.",
          "Tapad: a bordákon eredő része a rekeszizom csipkéivel kapcsolódik össze.",
          "Rostjai kifele domború ív alakban széles bőnyébe mennek át, amelyek felső kétharmad része az egyenes hasizom mögött, az alsó része az egyenes hasizom előtt éri el a fehérvonalat amelyben tapad."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (20. rész)",
        "paragraphs": [
          "Működése:",
          "Synerg.: külső ferde hasizom (m. obliquus externus abdominis) belső ferde hasizom (m.obliquus internus abdominis)"
        ],
        "bullets": [
          "Behúzza a hasfalat és a haspés végrehajtásáért felelős.",
          "Egyoldali összehúzódás esetén a törzset forgatja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (21. rész)",
        "paragraphs": [
          "a csípőtaréj középső vonalában az ágyéki pólyán és a lágyékszalag alsó kétharmadán Tapad: a hátsó része húsosan a három alsó bordán, többi része széles bőnyébe megy át és a fehérvonalban tapad Működése:"
        ],
        "bullets": [
          "A törzs előre hajlítását végzi.",
          "Rögzített mellkasnál a medencét emeli.",
          "Csak az egyik oldali izomműködésnél a törzset a saját oldala felé hajlítja és forgatja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (22. rész)",
        "paragraphs": [
          "Synerg.: Külső ferde hasizom (m. obliquus externus abdominis)",
          "az V-XII. borda külső felszínén, fűrészfog alakú csipkékkel."
        ],
        "bullets": [
          "Hasprés létrehozás."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (23. rész)",
        "paragraphs": [
          "Felső 4 csipkéje az elülső fűrészizom, alsó 4 csipkéje a széles hátizom hasonló csipkéihez kapcsolódik.",
          "Tapad: hátsó része a csípőlapát szélén, a kétoldali izom bőnyéje a két egyenes hasizom között a középvonalban találkozik, ill. rostjai X alakban keresztezik egymást és áthúzódnak az ellenkező oldalra.",
          "A középvonalban egy egyenes lefutású vonalat, az ún. fehér vonalat (linea alba) hozzák létre, amelynek alsó felében helyezkedik el a köldök."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (24. rész)",
        "paragraphs": [
          "Működése:"
        ],
        "bullets": [
          "A törzs előre hajlítását végzi.",
          "Rögzített mellkasnál a medencét emeli.",
          "Csak az egyik oldali izomműködésnél a törzset a saját oldala felé hajlítja és ellenoldalra forgatja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (25. rész)",
        "paragraphs": [
          "az V-VII. borda külső felszínén Tapad: a szeméremcsont felső ágán Működése:"
        ],
        "bullets": [
          "Hasprés létrehozás.",
          "A törzset előre hajlítja, és a hasüreget szűkíti.",
          "Az izom egyoldali működése esetén a törzset saját oldala felé hajlítja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (26. rész)",
        "paragraphs": [
          "Synerg.: Piramis alakú izom (m. piramidalis), Belső ferde hasizom (m. obliquus internus abdominis), Külső ferde hasizom (m. obliquus externus abdominis)",
          "hosszú feje inasan a vállízületi árok feletti érdességen, rövid feje a lapocka hollócsőrnyúlványán.",
          "A rövid és hosszú fej a kar középső harmadán egyesül, erős izomhasban."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (27. rész)",
        "paragraphs": [
          "Tapad: egyetlen közös ínnal az orsócsont érdességén. Működése:"
        ],
        "bullets": [
          "A felső végtagot a könyökízületben hajlítja.",
          "Az alkart supinálja.",
          "A kart a vállízületben hajlítja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (28. rész)",
        "paragraphs": [
          "Synerg: Hollócsőr karizom (m. coracobrachialis) Belső karizom (m. brachialis)",
          "a karcsont elülső felszínén Tapad: a singcsonton Működése: Az alkart a könyökízületben hajlítja.",
          "Synerg.: kétfejű karizom ( m. biceps brachii)"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (29. rész)",
        "paragraphs": [
          "három fejjel",
          "Tapad: inasan a singcsont könyökkampóján. Működése:"
        ],
        "bullets": [
          "Az alkart könyökízületben feszíti.",
          "Rögzített vállöv esetén a hosszú fej a kart hátra húzza (pl. gyorsúszó kartempójánál)."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (30. rész)",
        "paragraphs": [
          "Synerg.: Delta izom, hátsó feje (m. deltoidus) Széles hátizom (m.latissimus dorsi)",
          "Több csipkével a XII. háti, az I-IV. ágyékcsigolya testén és a köztük levő porckorongokon, valamint az ágyékcsigolyák bordacsökevényein.",
          "Tapad: A combcsont kis tomporán. 22/b. Csípőizom (m. iliacus) Ered:"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (31. rész)",
        "paragraphs": [
          "A csípőlapát belső felszínén, a csípőárok egész területén.",
          "Tapad: A lágyékszalag alatt enyhe megcsavarodással a combcsont kis tomporán.",
          "Működése:"
        ],
        "bullets": [
          "A csípőízületet hajlítja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (32. rész)",
        "paragraphs": [],
        "bullets": [
          "Rögzített medence mellett a legerősebb combemelő izom.",
          "Rögzített végtag mellett együttműködve a hasizmokkal a törzset előrehajlítja.",
          "A csípőízület hajlítása után a combot kifele forgatja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (33. rész)",
        "paragraphs": [
          "Synerg.: Szabóizom (m.sartorius) Egyenes combizom (m. rectus femoris)",
          "a szeméremcsont alsó ágán."
        ],
        "bullets": [
          "A nagy farizom antagonistája."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (34. rész)",
        "paragraphs": [
          "Tapad: a combcsonton. Működése:",
          "23/b. Hosszú combközelítő izom (m. adductor longus) Ered:"
        ],
        "bullets": [
          "Rögzített medence mellett a combot közelíti, és kissé kifele forgatja.",
          "Rögzített comb mellett a medencét előrehúzza, a csípőízületet hajlítja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (35. rész)",
        "paragraphs": [
          "a szeméremcsont alsó ágán. Rostjai a szabóizommal ellentétesen futnak.",
          "Tapad: a comb középső vonalán. Működése: Megegyezik a rövid combközelítő izoméval.",
          "23/c. Nagy combközelítő izom (m.adductor magnus) Ered:"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (36. rész)",
        "paragraphs": [
          "az ülő- és szeméremcsont alsó ágán.",
          "Tapad: szélesen, a combcsont érdes vonalának teljes hosszában.",
          "Működés:"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (37. rész)",
        "paragraphs": [],
        "bullets": [
          "Rögzített medence combközelítő izom.",
          "Hajlított térdízület mellett a térdet és a térden keresztül a lábszárat befele forgatja.",
          "Ha a comb rögzített, a medencét előrehúzza (hajlítja)."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (38. rész)",
        "paragraphs": [
          "mellett a combokat közelíti.",
          "A legerősebb 23/d. Karcsúizom (m. gracilis) Ered:",
          "inasan a szeméremcsont alsó ágán."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (39. rész)",
        "paragraphs": [
          "Tapad: a szabó- és a féliginas izom társaságában, hosszú, vékony ínnal a sípcsont gumóján lévő hármas ínban (pes anserinus).",
          "Működés: A combközelítő izmok közül az egyetlen, amely két ízületet hidal át."
        ],
        "bullets": [
          "Rögzített medence mellett a combot közelíti.",
          "Segít a térdízület hajlításában."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (40. rész)",
        "paragraphs": [
          "az ülőgumón, rostjai a comb alsó harmadában jellegzetes kötélszerű ínba mennek át.",
          "Tapad: a sípcsont érdességének belső oldalán, a szabó- és a karcsúizom társaságában a sípcsont gumóján lévő hármas ínban (pes anserinus)."
        ],
        "bullets": [
          "Hajlított térdízület mellett befelé forgatja a lábszárat."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (41. rész)",
        "paragraphs": [
          "Működés:"
        ],
        "bullets": [
          "Rögzített medence mellett a térdízületet hajlítja.",
          "Hajlított térdízületnél a lábszárat befele forgatja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (42. rész)",
        "paragraphs": [
          "24/b. Félighártyás izom (m. semimembranosus) Ered:"
        ],
        "bullets": [
          "Rögzített lábszár mellett a csípőt feszíti.",
          "A combot gyengén közelíti."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (43. rész)",
        "paragraphs": [
          "Az ülőgumón Tapad: A térdhajlat alatt rövid ínba megy át és a sípcsont belső bütykére húzódik.",
          "Egyes rostjai a térdízületi tok hátsó részére, ferde térdhajlati szalagba, a lábszár izompólyájába sugároznak.",
          "Működés:"
        ],
        "bullets": [
          "Rögzített medence mellett a térdet hajlítja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (44. rész)",
        "paragraphs": [
          "24/c. Kétfejű combizom (m.biceps femoris) Ered:"
        ],
        "bullets": [
          "Hajlított térdízület mellett a lábszárat befelé forgatja.",
          "A csípőízületet feszíti, azaz a combot hátra emeli."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (45. rész)",
        "paragraphs": [
          "hosszú feje (caput longum) az ülőgumón, rövid feje (caput breve) a combcsont hátulsó felszínén, az érdes vonal (linea aspera) külső vonalán. A két fej a comb alsó harmadában egyesül.",
          "Tapad: a térdízületet kívülről megkerülve, a szárkapocs fején rostjai besugároznak a lábszár pólyájába is.",
          "Működés:"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (46. rész)",
        "paragraphs": [],
        "bullets": [
          "Rögzített medence mellett a térdízületet hajlítja.",
          "Hajlított térdízületnél a lábszárat kifele forgatja.",
          "Az izom hosszú feje feszíti a csípőízületet, ha a lábszár rögzített."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (47. rész)",
        "paragraphs": [
          "szélesen a csípőlapát külső felszínén, a farizom hátulsó vonala (linea glute posterior) mögötti területen.",
          "Tapad: a felső izomrostok az izmot borító combpólya (fascialata) kötőszövetes lemezébe sugároznak.",
          "Az alsók a combcsont hátsó oldalán, a farizom érdességén rögzülnek."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (48. rész)",
        "paragraphs": [
          "Működése:"
        ],
        "bullets": [
          "A csípőízületet feszíti.",
          "Rögzített törzs esetén a csípőízület feszítése után a combot hátrahúzza.",
          "A csípőhorpaszizom és az egyenes combizom antagonistája."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (49. rész)",
        "paragraphs": [
          "25/b. Középső farizom (m. gluteus medius) Háromszögű lapos izom, elhelyezkedése és működése a deltaizomra emlékeztet.",
          "A csípőízületet oldalról borítja. Ered:",
          "a csípőlapát külső felszínén, a farizom elülső hátulsó vonala között (linea glutea anterior et posterior)."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (50. rész)",
        "paragraphs": [
          "Tapad: legyezőszerűen elhelyezkedő rostokkal a combcsont nagy tomporán.",
          "Működés:"
        ],
        "bullets": [
          "A combot távolítja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (51. rész)",
        "paragraphs": [
          "25/c. Kis farizom (m. gluteus minimus) A középső farizom alatt található, nagyjából háromszög alakú izom.",
          "Ered:"
        ],
        "bullets": [
          "Ha az izom hátsó része húzódik össze (amely az elülsőnél gyengébb) a combot kifele forgatja, ha az elülső része, akkor a combot befelé forgatja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (52. rész)",
        "paragraphs": [
          "a csípőlapát külső felszínén, a farizmok elülső, oldalsó vonala (linea glutea anterior et inferior) között.",
          "Tapad: a csípőízületi tok felett húzódva a nagy tompor elülső részén.",
          "Működés:"
        ],
        "bullets": [
          "Rögzített medence mellett a combot távolítja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (53. rész)",
        "paragraphs": [
          "inasan az elülső csípőtövisen és a csípőízületi árok felső részén.",
          "26/b. Belső vaskosizom (m.vastus medialis) Ered:"
        ],
        "bullets": [
          "Távolítás után a combot befelé forgatja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (54. rész)",
        "paragraphs": [
          "a combcsont medialis felszínén a kis tompor alatt. Rostjai körülölelik a combcsont medialis oldalát és a térdkalács felé húzódnak.",
          "26/c. Középső vaskos izom (m. vastus intermedius) Ered:",
          "szélesen a combcsont elülső felszínén, rostjai egyenesen húzódnak lefelé a térdkalácsra."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (55. rész)",
        "paragraphs": [
          "26/d. Külső vaskos izom (m. vastus lateralis) Ered:",
          "a combcsont lateralis oldalán, a nagy tomportól lefelé. Felülről a belső vaskos izom rostjaival ellentétes irányba futva érik el a térdkalácsot.",
          "Tapad: mind a négy fej együttesen a térdkalács alapjára húzódik, valamint a térdkalácstartó szalagok hosszanti rostjaiba sugárzik. Pontos tapadási helye a sípcsont érdessége (tuberositas tibiae)."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (56. rész)",
        "paragraphs": [
          "Működés:",
          "Elülső-felső csípőtövisen Tapad: Sípcsont gumóján (pes anserinus) Működése:"
        ],
        "bullets": [
          "A csípőt és a térdet kissé hajlítja."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (57. rész)",
        "paragraphs": [
          "A lábszár hajlító izmai",
          "a combcsont hátulsó oldalán, a két térddudor felett. A két eredő fej és a térdízület tokja között nyálkatömlőket találunk. A medialis fej kissé hosszabb, a térdízület tokjába összenőtt."
        ],
        "bullets": [
          "Járáskor az előre lendülő végtag függesztője, a lépés egyik fázisában csak ez az egyetlen izom van kontrakcióban."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (58. rész)",
        "paragraphs": [
          "28/b. Gázlóizom (m.soleus) egyfejű izom Ered:",
          "a szárkapocs fején hátul, a szárkapocsról a sípcsontra húzódó inas íven, valamint a sípcsont hátulsó felszínén húzódó érdességen, a gázlóizom vonalán.",
          "A három erős izomfej együtt alkotja a „vádlit”. Az izomhasak a lábszár középső és alsó harmadának határán hatalmas közös ínba mennek át. A lábikraizom ina, az Achilles-ín (tendo Achillis) az emberi szervezet legerősebb ina."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (59. rész)",
        "paragraphs": [
          "Az Achilles-ín a sarokcsont gumóján tapad. Működés:",
          "A lábszár feszítő izma"
        ],
        "bullets": [
          "Rögzített térdízület esetén a sarokgumót emeli, ezáltal a lábat talpi irányba hajlítja.",
          "Rögzített láb esetén, az izom izolált összehúzódásánál a kétfejű lábikraizom a combcsontot a lábszárhoz húzza, a térdet hajlítja, az egyfejű gázlóizom a lábszárat hátrahúzza, tehát a térdet feszíti. A két hatás közül a kétfejű izomé az erősebb."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (60. rész)",
        "paragraphs": [
          "a sípcsont külső bütykén, a csont lateralis oldalán felül, a csontközti hártyán, a lábszárpólyán.",
          "A lábszár alsó harmadában erős ínba megy át amely a két boka között fut a lábhátra.",
          "Tapad: medialis irányba áthúzva, a belső ékcsonton és az első lábközépcsonton."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (61. rész)",
        "paragraphs": [
          "Működés:",
          "A lábszár hajlító izma"
        ],
        "bullets": [
          "Rögzített lábszár mellett a lábat lábháti irányba hajlítja (dorsal flexio a bokaízületben)",
          "Emeli a talp medialis szélét, a talpat felfelé fordítja (supinatio az alsó ugróízületben)",
          "Más izmokkal együtt tartja a lábboltozatot."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (62. rész)",
        "paragraphs": [
          "izmosan a sípcsonton és a szárkapocscsonton, valamint a csontok közötti lemezeken.",
          "A lábszár alsó részén karcsú ínba megy át.",
          "Tapad: a sajkacsont talpi felszínén és annak környezetében (belső ékcsont, talpi szalagok)."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (63. rész)",
        "paragraphs": [
          "Működés:"
        ],
        "bullets": [
          "Rögzített lábszár mellett a lábat talpi irányba húzza.",
          "A hajlított, hanyított lábat kissé közelíti.",
          "A lábboltozat egyik fenntartója, alátámasztja az ugrócsont fejét."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (64. rész)",
        "paragraphs": [
          "A szárkapocscsont fején Tapad:",
          "A belső ékcsonton, és az I. lábközépcsont talpi felszínén Működése: A lábat feszíti, és a külső talpszélt emeli.",
          "Synerg.: Rövid szárkapcsi izom (m. peroneus brevis) 31/b. Rövid szárkapcsi izom (m. peroneus brevis) Ered:"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (65. rész)",
        "paragraphs": [
          "A szárkapocscsont külső felszínén Tapad:",
          "Az V. lábközépcsont lábháti felszínén Működése: A lábat feszíti, és a külső talpszélt emeli.",
          "Synerg.: Hosszú szárkapcsi izom (m. peroneus longus)"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (66. rész)",
        "paragraphs": [],
        "bullets": [
          "1. A csuklyásizom (m. trapezius) Ered:",
          "2. Kis és nagy rombuszizom (m. rhomboideus major et minor) Ered:",
          "3. Széles hátizom (m. latissimus dorsi) Ered:",
          "4. Nagy mellizom (m. pectoralis major) Ered:",
          "5. Deltaizom (m. deltoideus) Ered:",
          "6. Tövis feletti izom (m. supraspinatus) Ered:",
          "7. Tövis alatti izom (m. infraspinatus) Ered:"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (67. rész)",
        "paragraphs": [],
        "bullets": [
          "8. Kis görgeteg (m. teres minor) Ered:",
          "9. Nagy görgeteg (m. teres major) Ered:",
          "10. Lapocka alatti izom (m. subscapularis) Ered:",
          "11. Hollócsőr karizom (m. coracobrachialis) Ered:",
          "12. Gerincfeszítő izom (m.erector spinea) vagy törzsfeszítő izom (m.erector trunci), amely két izomvonulatból áll. Medialis izomvonulatot a tövisizom (m.spinalis) képezi, amely a tövisnyúlványokat köti össze, és a leghosszabb izom, amelyeknek feji, nyaki, mellkasi és ágyéki részét különíthetjük el. Lateralis izomvonulat a m. longissimus (feji- nyaki- háti rész), és a m. iliocostalis (nyaki, háti és ágyéki rész) izmokból áll. A keresztcsont háti felszínétől a nyakig húzódó izomoszlop kapcsolatba kerül a bordákkal, és a nyakcsigolyák harántnyúlványaival. Működése:",
          "14. Négyszögű ágyékizom (m. quadratus lumborum) Ered:",
          "15. Haránt hasizom (m. transversus abdominis) Ered:"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (68. rész)",
        "paragraphs": [],
        "bullets": [
          "16. Belső ferde hasizom (m. obliquus internus abdominis) Ered:",
          "17. Külső ferde hasizom (m. obliquus externus abdominis) Ered:",
          "18. Egyenes hasizom (m. rectus abdominis) Ered:",
          "19. Kétfejű karhajlító izom (m. biceps brachii) Ered:",
          "20. Belső karizom (m. brachialis) Ered:",
          "21. Háromfejű karfeszítő izom (m. triceps brachii) Ered:",
          "hosszú feje (caput longum) a vállízületi árok alatt levő érdességen;"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (69. rész)",
        "paragraphs": [],
        "bullets": [
          "a belső és külső fej a karcsont külső felszínén felül, medialisan, ill. lateralisan. A három fej a kar középső harmadától erős izomhasban folytatódik.",
          "22. Csípőhorpaszizom (m. iliopsoas) 22/a. Nagy horpaszizom (m. psoas major) Ered:",
          "23. Combközelítő izmok 23/a. Rövid combközelítő izom (m. adductor brevis) Ered:",
          "24. Combhajlító izmok 24/a. Féliginas izom (m. semitendinosus) Ered:",
          "25. A külső csípőizmok 25/a. Nagy farizom (m.gluteus maximus) Ered:",
          "26. Négyfejű combizom (m. quadriceps femoris) 26/a. Egyenes combizom (m.rectus femoris) Ered:",
          "Rögzített medence mellett a négy egyesült izomfej a térdet erőteljesen feszíti."
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (70. rész)",
        "paragraphs": [],
        "bullets": [
          "Guggolásból való felálláskor a test súlyát tartja.",
          "Az egyenes combizom a csípőízületet hajlítja. Rögzített térd mellett a törzset előre húzza.",
          "Külső és belső vaskos izom megakadályozza a térdkalács oldalirányú elcsúszását.",
          "27. Szabóizom (m. sartorius) Ered:",
          "28. Háromfejű lábikraizom (m. triceps surae) 28/a. Kétfejű lábikraizom (m. gastrocnemius) Ered:",
          "29. Elülső sípcsonti izom (m. tibialis anterior) Ered:",
          "30. A hátulsó sípcsonti izom (m. tibialis posterior) Ered:"
        ]
      },
      {
        "heading": "3.2 Testünk legfontosabb izmai (71. rész)",
        "paragraphs": [],
        "bullets": [
          "31. Szárkapcsi izmok 31/a. Hosszú szárkapocs izom (m. peroneus longus) Ered:"
        ]
      }
    ]
  },
  {
    "id": "ana-ch-4",
    "subjectId": "anatomia",
    "order": 4,
    "title": "Szervrendszerek",
    "subtitle": "70 rész · ~41 perc",
    "readMinutes": 41,
    "sections": [
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai",
        "paragraphs": [
          "Ahhoz, hogy az izom hosszabb időn keresztül képes legyen munkát végezni, szükséges többek között a kielégítő oxigén- és tápanyagellátás. Az izom a működéséhez szükséges energiát különböző módokon képes biztosítani.",
          "Energia- és hőtermelő folyamatok az izomban: Hőtermelés: Az izomműködés során az izommunka végzésekor végbemenő, és az eredeti állapotot visszaállító kémiai folyamatok következtében hő szabadul fel.",
          "Energiatermelés: Az izomműködés energiaforrását három szintre bonthatjuk. 1) Az első szint a közvetlen energiaforrás, az ATP hasadása ADP-re és foszforsavra. 2) A második szinten Creatin Phosphat-ból (CP) újraszintetizálódik az ATP. 3) A harmadik szinten a CP újraképződése játszódik le izomglikogénből."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (2. rész)",
        "paragraphs": [
          "A legdöntőbb tényező az izom energiaszükségletének biztosításában az izmok glikogénraktárainak feltöltöttsége. Nagy fontosságúak a zsírok és a fehérjék is, mégis a glikogénraktárak mozgósíthatók a leggyorsabban és a leghatékonyabban.",
          "Az energianyerés útja lehet aerob és anaerob.",
          "Anaerob viszonyok között tejsav keletkezik, mely később a májban vissza tud alakulni glikogénné. Az izomglikogénen kívül a vérben levő glükóz (vércukor) is tud energiát szolgáltatni, de az izomglikogén energiamérlege kedvezőbb, mint a szabad glükózé."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (3. rész)",
        "paragraphs": [
          "Ha kimerítő izommunkát végzünk, akkor az izom glikogénkészlete teljesen kifogy, de az izommunka befejezése után hamarosan helyreáll. Az edzésgyakorlatok végén az intenzitástól, a mennyiségtől és az edzettségtől függően nagymértékben különbözhetnek a vércukor és az izomglikogén-tartalom értékei.",
          "A dolgozó izom csak a saját glikogénjeit tudja felhasználni. A szervezet teljes glikogénkészletébe a májglikogén is beletartozik. Magas fokú edzettség esetén nagy a szervezet glikogénkészlete. (Átlagban 400-500g, ebből a májglikogén kb. 60g, nagyfokú edzettségnél ez az érték 700g). Az edzett személynél munkavégzés során a vércukor szintje nem csökken olyan mértékben, mint az edzetlennél. Az izommunka intenzitása és időtartama fordítottan arányos, és ez a jelenség kihatással van az energetikai folyamatok szénhidrát- illetve zsírfelhasználására is. A glikogénraktárak az intenzitás fokozásával egyre nagyobb arányban lesznek felhasználva, míg tartós, kis intenzitású terhelésnél a zsírfelhasználás lesz a jellemző. Ez a folyamat a légzési hányados, (R) segítségével vizsgálható.",
          "A zsírraktárak gyakorlatilag kimeríthetetlenek, a fehérjék pedig elsősorban a szerkezeti izomfehérjék újraépítésében játszanak fontos szerepet."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (4. rész)",
        "paragraphs": [
          "A leglényegesebb sportélettani kérdés tehát az izomglikogén-ellátottság javítása.",
          "Ennek leghatékonyabb módja a raktárak kimerítése és feltöltése, mely a sportági céloknak megfelelő nagy terhelésű edzések, és a szénhidrátbevitel változtatásának kombinációjával érhető el.",
          "4.1.1.1 Energiaforrások Az izomműködés közvetlen energiaforrása, amely csaknem valamennyi anyagcsere folyamathoz szolgáltatja a szükséges energiát, az ATP, az adenozintrifoszfát. Az ATP minden sejtben bizonyos koncentrációban megtalálható."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (5. rész)",
        "paragraphs": [
          "Az ATP magas energiatartalmú foszfát vegyület, amely ADP-re (adenozindifoszfát) és foszforsavra bomlik. A reakció során felszabaduló energiát használja fel az izom a működéséhez.",
          "ATP + H2O = ADP + P + ENERGIA Sajnos a sejtekben rendelkezésre álló ATP mennyisége erősen korlátozott, olyannyira, hogy intenzív izommunka esetén csupán 1-2 másodpercnyi munkavégzés energiaigényét tudja fedezni. Minden további munkavégzéshez fel kell tölteni a kiürült ATP raktárakat.",
          "Az ATP-raktárak feltöltéséhez a szervezet különböző energiahordozókat bont le:"
        ],
        "bullets": [
          "energiában gazdag kreatinfoszfátot;",
          "szénhidrátot (glukózt, azaz szőlőcukrot vagy ennek raktározott formáját, a glikogént);",
          "zsírokat."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (6. rész)",
        "paragraphs": [
          "A fehérjék csak kivételes esetben kerülnek energiaforrásként felhasználásra. Túledzéskor, eléhezéskor vagy hosszan tartó, extrém terhelés esetén nyúl csak a szervezet a fehérjékhez energianyerés céljából. A foszfátvegyületek, a glikogén és a zsírsavak az izomzatban tárolódnak.",
          "Glikogént és zsírt tárol a szervezet ezen kívül még a májban és a bőr alatti szövetekben. A máj szénhidrát-tartalékának (májglikogén) azonban csak egy része hivatott az izomtevékenység energia igényének fedezésére. Elsősorban arra szolgál, hogy a vércukorszintet állandó nívón tartsa, mert az életfontosságú agytevékenységek alapfeltétele a véráram által szállított glukózmennyiség állandósága. Ezen oknál fogva többszintű védelmi mechanizmus gátolja a májglikogén túlságos kimerülését intenzív izomtevékenység végzése során.",
          "Habár az izomrostok képesek viszonylag könnyen felvenni a véráramból a szállított glukózt és glikogén formájában eltárolni, a véráramba visszajuttatni azonban és ezzel más, éppen intenzíven dolgoztatott izom számára rendelkezésre bocsátani csak jelentéktelen mértékben tudják. Ezért fordul elő az, hogy az edzés során egyes izmok már teljesen kimerülnek, amikor más izmok még viszonylag fittek."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (7. rész)",
        "paragraphs": [
          "Az ATP-raktárak újrafeltöltésének módjai Az energiatermelés módját elsősorban az izom munkavégzésének módja és a terhelés intenzitása határozza meg. Alapvetően két lehetőség van a további energianyerésre, ha már az ATP- raktárak kiürültek:",
          "Energianyerés pontról pontra:",
          "Az alábbi táblázatban összefoglaljuk az egyes folyamatok előnyeit és hátrányait: ANAEROB AEROB Előnyei Hátrányai Előnyei Hátrányai"
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (8. rész)",
        "paragraphs": [
          "Az ezt követően fellépő viszonylagos oxigénhiányt nevezzük oxigénadósságnak. Ez az állapot fennmarad a munkavégzés teljes ideje alatt és csak az intenzitás jelentős csökkenése vagy a munkavégzés teljes beszüntetésével egyenlítődik ki. A testi munkavégzés befejeztével bizonyos ideig még a szervezet a nyugalmi értéknél nagyobb mennyiségű oxigént vesz fel az oxigéndeficit fedezésére. Ezt a többlet oxigénfelvételt nevezzük oxigénadósságnak.",
          "4.1.1.3 Az izom vérellátása Az izom működéséhez szükséges tápanyagok (glukóz, zsírsavak) és az oxigén odaszállítását, illetve a munkavégzés során keletkezett végtermékek (széndioxid és tejsav) elszállítását a vérkeringés végzi. Az energia-előállítás hatékonysága tehát nagyban függ az izom vérellátásának minőségétől. A munkavégzés során a hajszálerek kitágulnak és a terhelt izmok vérellátása jelentősen javul.",
          "Az izom vérellátása csak alacsonyabb terhelésnél zajlik olyan gördülékenyen. Már a maximális erőkifejtés 50%-ánál jelentősen vagy teljes mértékben blokkolttá válik a vérszállítás és ezzel együtt az oxigén- és tápanyagellátás is. Az izom kénytelen anaerob módon dolgozni."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (9. rész)",
        "paragraphs": [
          "Természetesen az elhasznált energiahordozók (kreatinfoszfát, izomglikogén) ezt követően kizárólag aerob anyagcsere-folyamatokkal egészülnek ki.",
          "Habár az erőfejlesztő edzések során az izom hajszálerezettségének közvetlenül nincsen jelentősége, mégsem jelentéktelen az előbb említett ellátási probléma ebben az esetben sem. A pihenési, helyreállítási és építési folyamatok hatékonysága a különböző ismétlések, sorozatok és edzésegységek között minden esetben az izom vérellátásától befolyásolt. A helyreállítási folyamatok intenzitása az egyes egységek közötti szünetek elején a legintenzívebbek és az idő haladtával egyre csökkenő.",
          "A pihenő idő első 1/3-ában a teljes kipihentség 2/3-át éri el. Ezen oknál fogva több kisebb szünet sokkal hatékonyabb, mint egy hosszabb, nagy pihenő. A kipihenési és regenerálódási folyamatok lényegesen gyorsabban mennek végbe, ha a pihenő szakaszt egészen könnyed, alacsony intenzitású mozgással töltjük."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (10. rész)",
        "paragraphs": [
          "4.1.1.4 Az izom tevékenységének mérése Az izom tevékenységének tanulmányozásához elektromiográfiát alkalmaznak (EMG). Az eljárás lényege, az izomingerléssel, ill. összehúzódással létrejövő bioelektromos tevékenységének folyamatos mérése és feljegyzése.",
          "Az elektromos áramot felületi bőrelektródával vagy tűelektródával vezetik el közvetlenül az izomból. Az izompotenciálokat (izomműködés által keltett elektromos feszültség) felerősítik és elektromiogramként feljegyzik. A sportban az EMG-t az izomműködésnek, az izom állapotának diagnosztizálására és mozgáscselekvések elemzésére, az izmok közötti együttműködés megállapítására alkalmazzák. (Nádori, 1979) A másik módszer az izombiopszia, mely a rostösszetételről és az enzimfolyamatokról nyújt felvilágosítást, akár nyugalomban, akár közvetlenül a terhelés után. Az így kapott értékekből következtetni lehet az izom biokémiai mutatóira, állapotára, összetételére.",
          "4.1.1.5 Edzéshatások az izomban Az erőkifejtő kapacitásunkat a következő élettani tényezők határozzák meg:"
        ],
        "bullets": [
          "az izomrost típusa, mérete;",
          "a csont – ízület – izom – rendszer anatómiai egysége;",
          "a központi idegrendszer beidegző és vezérlő funkciója."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (11. rész)",
        "paragraphs": [
          "Az izomhipertrófia elsősorban strukturális változásokat eredményez, főként a gyors rostok esetében. Az erő szoros összefüggésbe hozható magával az izommal, míg a gyorsaság illetve az állóképesség fejlődése az idegrendszer, a keringés, az anyagcsere változásaival kapcsolatos.",
          "Hosszantartó előre megtervezett és gondosan kidolgozott terhelés, edzés hatására az izomban a következő változások jönnek létre:"
        ],
        "bullets": [
          "Anyagcsere kapacitás csökkenés, vagy növekedés",
          "Hipertrófia, vagy atrófia",
          "Fáradékonyság csökkenése, növekedése",
          "Az összehúzódási és elernyedési idő mérsékelt változása",
          "Fokozódó fehérjeszintézis",
          "Myofibrillum megvastagodása 4.1.1.6 A funkciókörök Az egyes izmok a különböző mozgások végrehajtása során a legritkább esetben működnek izoláltan. A koordinált és harmonikus mozgásvégrehajtást az egyes társizmok és izomcsoportok precízen összehangolt együttműködése biztosítja. Az egyes izomcsoportok mozgását az antagonista izmok gátolják vagy fékezik, más izmok pedig segítik."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (12. rész)",
        "paragraphs": [
          "Az egyes testi tevékenységek funkcionális összefüggésének és függőségének megfelelően a teljes mozgatórendszert különböző funkcionális alrendszerekre oszthatjuk. Ezeket a részrendszereket funkcióköröknek nevezzük. Az egyes funkciókörök működési egységet képeznek, melyek nem függetlenek a többi funkciókör működésétől. Minden funkciókör átfedésben van legalább egy másik funkciókörrel és azzal szoros funkcionális összhangban áll.",
          "Minden funkciókörnek van legalább egy domináns agonistája és ennek antagonistája. A fiziológiás egyensúly, amely minden ízület izmai között fenn kell, hogy álljon, ugyanúgy a funkciókörök izomkötései között is meg kell, hogy valósuljon. Csakis az egyes funkciókörökben fennálló egyensúly garantálja, hogy a teljes mozgatórendszer ne tanúsítson kiegyensúlyozatlanságot.",
          "A funkciókörök felosztása megkönnyíti a célirányos edzésprogramok összeállítását. A négy funkciókörnek megfelelően csoportosíthatjuk a különböző mobilizációs, erősítő és nyújtó gyakorlatokat. Mivel minden ember minden egyes funkcióköre csakis a rá jellemző egyedi jellemzőkkel rendelkezik, a célirányos edzésprogram összeállítása mindig személyre szólóan kell, hogy történjen. Ez teszi lehetővé, hogy minden ember kialakíthassa egyes funkcióköreinek egyensúlyát."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (13. rész)",
        "paragraphs": [
          "4.1.1.7 Tónusos és fázisos izmok A különböző izmok funkcióik alapján három csoportba sorolhatóak:"
        ],
        "bullets": [
          "Tónusos izomzat",
          "Fázisos izomzat",
          "Kevert izomzat Az emberi testben a tisztán tónusos és fázisos izmok nem találhatóak meg. Mégis az egyes izmok a rostszerkezetük és a túlterhelésekre, illetve a túlságosan kevés igénybevételre adott reakcióik alapján besorolhatóak az egyik vagy a másik csoportba.",
          "Alacsony ingerküszöbbel rendelkeznek.",
          "Lassan aktivizálódnak."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (14. rész)",
        "paragraphs": [],
        "bullets": [
          "Tartós munkavégzésre képesek.",
          "Lassan fáradnak ki és rövid idő alatt regenerálódnak.",
          "Túlfeszítésre hajlamosak."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (15. rész)",
        "paragraphs": [
          "A tónusos izmok funkciói:",
          "Elsősorban tónusos izmok:"
        ],
        "bullets": [
          "Rövidülésre való hajlamuk miatt sok nyújtást és lazítást igényelnek.",
          "A test tartása, stabilizálása a gravitációval szemben."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (16. rész)",
        "paragraphs": [],
        "bullets": [
          "fejbiccentő izom, m. sternocleidomastroideus",
          "elülső, középső, hátsó ferde nyakizmok, m. scalenus ant., med., post.",
          "csuklyásizom felső része, m. trapezius pars superior",
          "lapockaemelő izom, m. levator scapulae",
          "alkari hajlító izmok, m. flexor carpi radialis et ulnaris, mm. flexori digitorum",
          "nagy mellizom, m. pectorali major",
          "mély hátizmok, m. erector spinae",
          "négyszögű ágyékizom, m. quadratus lumborum",
          "körteképű izom, m. piriformis",
          "egyenes combizom, m. rectus femoris",
          "combpólyafeszítő izom, m. tensor fascia late",
          "combhajlító izmok, m. biceps femoris, m. semitendosus, m. semimembranosus",
          "csípőhorpasz izom, m. iliopsoas",
          "szabóizom, m. sartorius",
          "gázlóizom, m. soleus",
          "kétfejű lábikraizom, m. gastrocnemius",
          "Magas ingerküszöbbel rendelkeznek."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (17. rész)",
        "paragraphs": [],
        "bullets": [
          "Gyorsan aktivizálódnak.",
          "Gyors mozgások kivitelezésére képesek.",
          "Gyorsan fáradnak, de lassan regenerálódnak."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (18. rész)",
        "paragraphs": [
          "A fázisos izmok funkciói:",
          "Elsősorban fázisos izmok:"
        ],
        "bullets": [
          "Gyengülésre hajlamosak ezért erősíteni kell őket.",
          "Fő funkciója a mozgásvégrehajtás.",
          "mélyenfekvő nyaki hajlító izmok, m. longud colli et capitis",
          "csuklyásizom középső és alsó része, m. trapezius pars med. et. p. inferior",
          "rombuszizom, m. rhomboideus minor et major",
          "elülső fűrészizom, m. serratus anterior",
          "egyenes hasizom, m. rectus abdominis",
          "külső, belső ferde hasizmok,m. obliquus externus abdominis, m. internus abdominis",
          "középső és belső vaskosizom, m. vastus lateralis, m. vastus medialis",
          "nagy farizom, m. gluteus maximus",
          "hosszú combközelítő izom, m. adductor longus et magnus",
          "elülső sípcsonti izom, m. tibialis anterior Az izomrendszer kiegyensúlyozatlansága Az izomrendszer kiegyensúlyozatlansága olyan állapot, amelyben a tónusos és fázisos izomzat között nincs egyensúly. A tónusos izmok megrövidülnek, a fázisos antagonisták és szinergisták normális hossznál elgyengülést mutatnak. Az izomrendszer kiegyensúlyozatlansága a mozgatórendszer terhelhetőségét csökkenti."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (19. rész)",
        "paragraphs": [
          "A helyi kiegyensúlyozatlanságok következményében az ízületek és a gerinc egyes részei fokozottabb mértékben terheltek és gyakran sérülésekkel reagálnak.",
          "A célzott preventív edzésprogramnak tehát egyrészt bizonyos izmok erősítését, másrészt bizonyos izmok nyújtását kell tartalmaznia. Az elgyengült izmok erősítése azonban csak akkor történhet optimálisan, ha előtte a megrövidült izmokat a normális hosszukra nyújtottuk. A nyújtás tehát megelőzi az erősítést."
        ],
        "bullets": [
          "a) Anaerob energianyerés Az anaerob folyamatok a sejtplazmában zajlanak.",
          "1. Hirtelen, nyugalmi állapotból bekövetkező intenzív munkavégzés során az ATP-t energiagazdag foszfátvegyület, a kreatinfoszfát felhasználásával állítja elő a szervezet. Ezen folyamat energiahozama megfelel az ATP-bontás energiahozamának. Sajnos ez a tartalék is csak rövid ideig elég. Csúcsterhelés esetén, mint például a száz méteres síkfutás esetén, 8-9 másodperc, intenzív terhelés esetén maximum 20 másodperc.",
          "2. Ha továbbra is fenntartjuk a magas terhelés intenzitást, a szervezet szőlőcukor (glikogén) bontásával fedezi a kreatinfoszfát újratermeléséhez szükséges energiaigényt. A glükóz bontása során tejsav (laktát) keletkezik. Ezt a folyamatot glikolízisnek nevezzük. A glikolízis egyszerű, gyors folyamat, amely nagy intenzitású izommunkát tesz lehetővé. Határt szab a folyamatnak azonban idővel a tejsav felszaporodása a sejtekben, és mivel az izmok túlsavasodása hátráltatja az anyagcsere folyamatokat, idővel csökkenni fog a teljesítmény is. Ez azt jelenti, hogy minél magasabb az intenzitás, annál rövidebb ideig vagyunk képesek fenntartani azt, habár intenzív terhelés esetén csupán az izomglikogén tartalékok egyharmadát használjuk fel. Ezért lehetséges, hogy rövid szünet után ismét készek az izmok az intenzív munkavégzésre. (A pihenő alatt a tejsav jelentős hányada elszállítódik, és a májban visszaalakul glikogénné).",
          "b) Aerob energianyerés Az aerob energiafolyamatok a mitokondriumokban zajlanak.",
          "3. Ha a terhelést hosszabb időn keresztül fenntartjuk (2 percnél tovább), a glukóz-molekulák oxigén jelenlétében történő bontása kerül előtérbe. A glukóz a munkavégző izmok erőműveiben, a mitokondriumokban, egy lassú folyamat során vízzé és széndioxiddá bomlik. A folyamat előnye, hogy óriási mennyiségű energia szabadul fel a reakció során, és a keletkező végtermékek (víz és CO2) nem jelentenek teljesítménycsökkentő tényezőt. A víz a húgyutakon, illetve izzadtság formájában távozik a szervezetből, a széndioxidot pedig kilélegezzük. Ez a bonyolult anyagcsere folyamat időigényesebb, ezért csak kb. 5 perc.",
          "4. Az aerob energianyerés másik módja a zsírsavak energiaforrásként történő felhasználása. Amíg a glikogénraktárak korlátozottak, és körülbelül egy órányi aerob munkavégzést tesznek lehetővé, a zsírraktárak még vékony sportolóknál is csaknem korlátlanok, és több órás alacsony intenzitású izommunka energiaigényét is képesek fedezni. A zsír felhasználásának hátránya, hogy csak jelentős idő elteltével nyúl intenzíven a szervezet a zsírsavakhoz. Az edzés megkezdése után 20-30 perccel kezd a test zsírokat égetni, ezért a zsírégető tréningeknek mindig lényegesen hosszabbnak kell lenniük, mint 30 perc. A zsírok égetése megnövekedett oxigénigénnyel jár. Ha a különböző energianyerő folyamatok időbeli lefolyásának görbéjét egymás mellé rajzoljuk, a következő ábrát kapjuk:",
          "1. Maximális terhelés kb. 8-9 másodperc időtartamig: az energianyerés az energiagazdag foszfátvegyületek (ATP, kreatinfoszfát) bontásával történik."
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (20. rész)",
        "paragraphs": [],
        "bullets": [
          "2. Maximális terhelés kb. 1 perc időtartamig: az energianyerés a glukóz (glikogén) oxigén nélküli lebontásával történik. A folyamat során termelődő tejsav (laktát) koncentrációjának növekedésével fellép a „savasodás” állapota, amely rövid időn belül a munkavégzés intenzitásának jelentős csökkentésére, ill. a munkavégzés befejezésére kényszerít.",
          "3. Szubmaximális terhelés kb. 30-45 perc időtartamig: az energianyerés glukóz (glikogén) oxigén jelenlétében történő bontásával, illetve zsírsavak (trigliceridek) oxidációjával történik.",
          "4. Közepes vagy szubmaximális terhelés 1 óra időtartam felett: az energianyerés túlnyomórészt a zsírsavak oxidációjával történik. Ez a terhelés elméletileg tetszőleges ideig fenntartható, amennyiben az intenzitás a közepes vagy szubmaximális zónában marad. Magas vagy maximális intenzitású terhelés gyors és nagy mennyiségű energia előállítását igényli. Az energianyerés ezért főleg anaerob (oxigén nélküli) úton, szénhidrátok (glukóz) égetésével történik. Alacsony és közepes intenzitású, de hosszabb időn át tartó munkavégzés lehetővé teszi az aerob energiatermelést szénhidrátok (glukóz) és zsírsavak (trigliceridek) oxidációjával. Az izomzat nem tisztán csak az egyik vagy csak a másik energianyerő folyamatot alkalmazza, hanem a terhelés intenzitásának és időtartamának megfelelően mindig az egyes lehetőségek keverékét.",
          "gyors",
          "alacsony hatásfok",
          "hosszú ideig",
          "késői működésbelépés"
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (21. rész)",
        "paragraphs": [],
        "bullets": [
          "rövid ideig használható működésbelépés",
          "maximális használható",
          "a teljesítményt",
          "csak alacsony vagy izomterhelést tesz",
          "izom- és csökkentő közepes anyagcsere intenzitásnál termékek nem működik lehetővé vérsavasodás",
          "zsírt nem használ fel keletkeznek",
          "magas hatásfok"
        ]
      },
      {
        "heading": "4.1.1 Az izom energiatermelő folyamatai (22. rész)",
        "paragraphs": [],
        "bullets": [
          "zsírokat is felhasznál 4.1.1.2 Oxigénadósság A szervezet átállítása nyugalmi állapotból a munkavégzés állapotába a szív-és vérkeringési rendszer számára megnövekedett oxigénszükséglettel párosul. Szubmaximális terhelésintenzitás esetén a szervezet csak 2-6 percig képes ezt az extra oxigénszükségletet kielégíteni – a terhelés jellegétől függően.",
          "a) Tónusos izmok A tónusos izmok jellemzői: • Elsősorban vörös izomrostokból állnak.",
          "b) Fázisos izmok Fázisos izmok jellemzői: • Elsősorban fehér izomrostokból állnak."
        ]
      },
      {
        "heading": "4.2 Keringési szervrendszer",
        "paragraphs": [
          "A vérkeringési rendszer az érrendszerből és a szívből áll.",
          "Feladata egyrészt a szervezet működéséhez szükséges anyagok rendeltetési helyükre szállítása, másrészt az anyagcsere folyamatok során keletkezett salakanyagok összegyűjtése és elszállítása.",
          "A vérkeringés szállítja a sejtek számára létfontosságú tápanyagokat, oxigént, vizet, elektrolitokat valamint a hormonokat és enzimeket, melyek a testfunkciókat szabályozzák és összehangolják, továbbá azokat az antitesteket, melyek a testünket védik a behatoló kórokozóktól."
        ]
      },
      {
        "heading": "4.2 Keringési szervrendszer (2. rész)",
        "paragraphs": [
          "A nyirokrendszer a vérerek mellett, azokhoz hasonlóan, nyirokerekkel hálózzák be az egész szervezetet. Szerkezetének és funkciójának rokonsága folytán az érrendszerhez tartozik.",
          "A keringési szervek rendszere a következő csoportokba sorolható:"
        ],
        "bullets": [
          "a tulajdonképpeni vérkeringési szervek: a szív és a vérerek",
          "vér és vérképzőszervek",
          "nyirokrendszer"
        ]
      },
      {
        "heading": "4.2.1 A szív (cor)",
        "paragraphs": [
          "A szív egy izmos falú, üreges szerv, melynek súlya átlagosan 250-300 gramm. Elhelyezkedését tekintve a mellüreg elülső részében a két tüdő között találhatjuk. A szív egyharmada a középvonaltól jobbra, kétharmada balra helyezkedik el és a rekeszizmon nyugszik.",
          "A szívet egy körbefutó barázda pitvari részre (basis) és kamrai részre (apex) osztja. A kamrákat kívülről hosszanti elülső és hátsó barázda különíti el. A körkörös és hosszanti barázdákban a szív saját erei (koszorúerek) futnak.",
          "A szív üregei:"
        ],
        "bullets": [
          "A szív üregét belül hosszanti sövény (septum cordis) egymással nem közlekedő jobb és bal szívfélre osztja."
        ]
      },
      {
        "heading": "4.2.1 A szív (cor) (2. rész)",
        "paragraphs": [],
        "bullets": [
          "Előbbi a kis vérkör, utóbbi a nagy vérkör motorja.",
          "Mindkét szívfél tagolódik egy pitvari és egy szívcsúcsot képező kamrai részre, amelyeket billentyűk választanak el egymástól.",
          "Működésük egy szívó-nyomó pumpához hasonlítható."
        ]
      },
      {
        "heading": "4.2.1 A szív (cor) (3. rész)",
        "paragraphs": [],
        "bullets": [
          "A szív izomzatának összehúzódása systole (szisztolé), elernyedése a diastole (diasztolé).",
          "A pitvarba ömlenek a szívbe vezető nagyvénák, majd onnan a vér a kamrákba áramlik.",
          "A pitvarok falainak izomzata gyengébb, mint a kamráké."
        ]
      },
      {
        "heading": "4.2.1 A szív (cor) (4. rész)",
        "paragraphs": [],
        "bullets": [
          "A kamrák a nagyvérköri (testkeringés) és a kisvérköri keringést (tüdőkeringés) biztosítják.",
          "A kamrák izomzata sokkal erősebb a pitvarokénál.",
          "A két pitvar, ill. a két kamra egymással egy időben (szinkron) működik."
        ]
      },
      {
        "heading": "4.2.1 A szív (cor) (5. rész)",
        "paragraphs": [
          "Élettani paraméterek:",
          "Intenzív testi munkavégzés során ez az érték a 25 litert is eléri, de élsportolók esetében akár a 40 litert is meghaladhatja."
        ],
        "bullets": [
          "Szívfrekvencia (pulzus): percenkénti szívverések száma (nyugalmi értéke=60-80/perc)",
          "Verőtérfogat: systole alkalmával a két kamra külön-külön 70-80 ml vért lök ki (nyugalomban).",
          "Perctérfogat: egy kamra által percenként továbbított vérmennyiség. Nyugalomban a szív mintegy 5-7 liter vért továbbít percenként, ami nagyjából az emberi test teljes vérmennyiségének felel meg (értéke = verőtérfogat * szívfrekvencia)."
        ]
      },
      {
        "heading": "4.2.1 A szív (cor) (6. rész)",
        "paragraphs": [
          "Szisztoléban, amikor a kamrákból a vér a nagyerekbe lökődik, a véráram megnyitja a billentyűket, és a tasakokat az érfalhoz nyomja.",
          "Diasztoléban, amikor a kamra ellazul, a kilökött vér visszaáramlani igyekszik, de a tasakok vérrel telítődnek, összefekszenek, és ezzel megakadályozzák a visszafolyást."
        ],
        "bullets": [
          "Félhold alakú vagy artériás billentyűk: a kamrákból kiinduló nagyartériák szájadékában vannak. Ezeket alakjuk miatt zsebes billentyűknek is nevezzük. Mindkét artéria (tüdőverőér, aorta) szájadékában három félhold alakú billentyű van, tasakjaik a keringés irányába néznek."
        ]
      },
      {
        "heading": "4.2.1 A szív (cor) (7. rész)",
        "paragraphs": [
          "Vérnyomás A vérnyomás az érfalra ható expanziós erő. A bal kamrai systole (összehúzódás) alkalmával emelkedik a nyomás az aortában, ennek max. értéke a systolés nyomás 100-140Hgmm, a bal kamrai diastole (elernyedés) alkalmával mért legkisebb érték a diastolés nyomás, melynek értéke 70-90Hgmm.",
          "A vérnyomás feladata: áramoltatni a vért az érpályákon belül, valamint biztosítani az anyagkicserélődést az érpályán belül."
        ],
        "bullets": [
          "a) A szív billentyűi A szívben a vér áramlását a billentyűk szabályozzák. A billentyűket a szívbelhártya kettőzete hozza létre. Szívbelhártya-gyulladás következményeként a billentyűk szélein csomók keletkeznek, amelyek később zsugorodnak, és többé nem zárnak megfelelően. Ilyenkor a vér részben a pitvarokba folyik vissza (billentyű elégtelenség). A billentyűknek két fajtájuk van: • Vitorlás (cuspidalis) vagy vénás billentyűk: a vénás szájadékon a pitvarok és kamrák között helyezkednek el. Három részből állnak: vitorlából, az ínhúrból, és a kamrák faláról a kamrák ürege felé beemelkedő szemölcsizmokból.",
          "b) A szívfal szerkezete A szív fala három rétegből áll. Kívülről befelé haladva: • szívburok (vékony, fénylő zsigeri lemez, epicardium) • szívizom (legvastagabb réteg, myocardium) • szívbelhártya (endocardium, vékony, halványfehér áttetsző hártya) A sportszív Hosszútávon végzett, intenzív állóképességi edzés hatására a szív izomrostjai (bal kamrai) megvastagodhatnak és kialakulhat az ún. sportszív. Ezzel egyidejűleg megnövekszik a szervezet vérmennyisége és oxigén megkötő képessége. A szív is, akár a vázizomzat, a megnövekedő igénybevételre az izomszerkezet megerősödésével reagál.",
          "c) A szív beidegzése A szív ritmusos működését a szívben elhelyezkedő önálló ingerképző és ingervezető rendszer irányítja, amely külső (extracardialis) beidegzése révén kapcsolatban áll a központi idegrendszerrel. A szívhez kívülről haladó idegek (nervus vagus és truncus sympathicus) a vegetatív idegrendszerhez tartoznak. A vagus működése gátolja, a sympathicusé serkenti a szív működését. Az irányítás a nyúltvelőben lévő szívműködési központból indul. A központ kétféle ingerre reagál: a vérnyomás változására és a vér kémiai összetételének megváltozására. A szimpatikus hatás fokozza a szívműködés frekvenciáját (az összehúzódások számát), növeli az egyes összehúzódások erejét, mélységét; serkenti az ingervezetést, és fokozza a szívizom ingerelhetőségét. A paraszimpatikus hatás a fentiekkel ellentétes. A saját ingerképző és ingervezető készülék a szív munkájának összehangolt ütemességét biztosítja. Részei: • sinus-csomó • pitvar-kamrai csomó • pitvar-kamrai köteg (His-nyaláb), és annak két szára (Tawara-szárak) • végelágazások (Purkinje-rostok)",
          "d) A szív erei A szívet két koszorúér (arteria coronaria dextra et sinistra) látja el. A koszorúerek elágazódásai funkcionális értelemben végartériák, így ha valamelyikük elzáródik, nem képesek helyettesíteni egymást. A szív vénái az artériákat követve a szív hátsó felszínén egyetlen nagy törzsbe (sinus coronarius) gyűlnek össze, amely a jobb pitvarba szállítja az elhasznált vért. Verőerek (artériák) Mindazokat az ereket, amelyek a vért a szív felől a periféria felé szállítják, artériáknak nevezzük. Hajszálerek (kapillárisok) Csak mikroszkóppal látható erek. Faluk vékony, de nagyfokú összeszűkülésre és tágulásra képes. Egy szervben pl. az izomban, nyugalmi állapotban a hajszálereknek csak kb. 10%-a szállít vért, a többi zárt. Az utóbbiak csak fokozatosan nyílnak meg a szerv megnőtt oxigénszükségletének megfelelően. Gyűjtőerek (vénák) A vénák a periféria felől a hajszálér-területről a szív irányába szállítják a vért, ezért visszereknek nevezzük őket. Anasztomózisok Az egyes erek között létrejött összeköttetések. Feladatuk: valamely értörzs elzáródása esetén a hozzá tartozó területet a szomszédos érből vérrel lássa el. Végartériák Ha az egymással szomszédos területet tápláló artériák között nincs összeköttetés, akkor végartériákról beszélünk.",
          "e) Vérkörök Kisvérkör A kisvérkör a szív jobb kamrájából a tüdőverőérrel indul ki, amely két ágra oszlik, behatol a tüdőkbe, majd onnan négy vena pulmonalis útján a bal pitvarba tér vissza. A kisvérkör a test gyűjtőeres (oxigénben szegény és széndioxidban gazdag) vérét viszi a tüdőbe, ahol a gázcsere eredményeként verőeres (oxigénben gazdag) vérré alakul. Nagyvérkör A bal kamrából indul ki az aortával, hajszálerekre oszlik, majd ezek visszerekben összegződnek és a jobb pitvarban végződnek. Kapuérvérkör Azok a vénák, melyek a különböző páratlan hasi szervekből, a gyomorból, a belekből, a lépből és a hasnyálmirigyből erednek, a vért a kapuéren keresztül a májba vezetik. A vérkeringésnek ez a része, a kapuvérkör szállítja az aminosavakat, glukózt és a zsírokat (pepszin) a májba. A májban a kapuérből áramló vér a májartériába, onnan pedig a máj hajszálereibe jut végül pedig a máj vénáin át kiürül. A belekből felszívott tápanyagok további feldolgozás vagy tárolás céljából a vérrel a májsejtekbe jutnak. A májban mindemellett megtelítődik a vér a véralvadást szabályozó anyagokkal is (protrombin, fibrinogén). A májartéria feladata az is, hogy a máj anyagcsere tevékenységéhez szükséges oxigént a májba szállítsa."
        ]
      },
      {
        "heading": "4.2.2 A nyirokrendszer",
        "paragraphs": [
          "A szervezetben az anyagkicserélődés folyamán a vér és a szövetek közé a kapillárisokból, hajszálerekből folyadék jut ki. Ezt a sejtközötti folyadékot nevezzük lymphának vagy nyiroknak.",
          "Nyirok A vérnél nagyobb a víz és bizonyos fehérjetartalma, a vérsejtek közül csak lymphocytát tartalmaz. Alvadékony.",
          "A nyirok útja A szövetekben a vakon végződő nyirokkapillárisok < fokozatosan vastagodva nyirokerekké szedődnek össze < nyirokcsomókba ömlenek < majd újabb nyirokerek, nyirokcsomók < fő nyirokértörzs < ami a vénás rendszerbe önti a nyirkot."
        ]
      },
      {
        "heading": "4.2.2 A nyirokrendszer (2. rész)",
        "paragraphs": [
          "Nyirokcsomók szerepe Labirintusszerű üregeiken a nyirok átszűrődik, a benne lévő faló sejtek a testidegen anyagokat bekebelezik. A bennük lévő nyiroktüszők termelik a lymphocytákat (a fehérvérsejtek védekezésben résztvevő csoportját). Tehát mint biológiai szűrők működnek, megakadályozzák a fertőzések tovaterjedését a szervezetben.",
          "A lép A keringésbe iktatott legnagyobb nyirokszerv, a hasüregben a bal rekeszboltozat alatt helyezkedik el.",
          "Szerepe:"
        ]
      },
      {
        "heading": "4.2.2 A nyirokrendszer (3. rész)",
        "paragraphs": [],
        "bullets": [
          "immunszerv",
          "vérképzés",
          "káros anyagcseretermékek tárolása"
        ]
      },
      {
        "heading": "4.2.3 A vér (sanguis)",
        "paragraphs": [
          "Az artériákban, hajszálerekben és vénákban keringő vér szerepe a következő:",
          "A vér:"
        ],
        "bullets": [
          "a) A plazma tartalmazza: • anorganikus anyagokat (vérgázok, elektrolitok); • tápanyagokat (glukóz, aminosavak stb.); • anyagcseretermékeket (tejsav, epesavak stb.); • egyéb transzport anyagokat (hormonok, enzimek stb.); • plazmafehérjéket (szállító és védőfehérjék).",
          "b) Vörösvérsejtek A vörösvérsejtek a csontvelőben képződnek. Hemoglobint tartalmaznak. A vérben az oxigénmolekulák a hemoglobin molekulákhoz kapcsolódnak, ezért a vörösvérsejtek fő feladata az oxigén felvétele, megkötése, leadása. Minél nagyobb a rendelkezésre álló vérmennyiség, és ezzel együtt a teljes hemoglobin készlet, annál több oxigént képes a szervezet megkötni és az anyagcsere-folyamatok során felhasználni. Más szóval annál nagyobb a test teljesítőképessége.",
          "c) Fehérvérsejtek Alakilag (granulocyta, lymphocyta, monocyta) különböztetjük meg őket. Szerepük az immunitásban, a szervezet védekezőképességében van.",
          "d) Vérlemezkék (thrombocyták) A csontvelőben képződnek, a véralvadáshoz szükséges anyagokat hordozzák.",
          "tápanyaggal látja el a sejteket;",
          "oxigént szállít a sejtekhez;",
          "hormonokat szállít;",
          "elszállítja a bomlástermékeket;",
          "közreműködik a szervezet védekezésében;",
          "részt vesz a szervezet hőszabályozásában;",
          "a szervezet belső miliőjének állandóságát biztosítja.",
          "sejtekből (vörösvérsejt, fehérvérsejt, vérlemezkék);",
          "plazmából épül fel."
        ]
      },
      {
        "heading": "4.3 Immunrendszer",
        "paragraphs": [
          "Az emberi szervezet fennmaradásának a feltétele, hogy képes legyen felismerni, közömbösíteni, elpusztítani és eltávolítani a sajáttól eltérő anyagokat (pl. kórokozók toxinjai, másik ember sejtjei, tumorsejtek).",
          "A védekező rendszer – immunapparátus – egyrészről genetikailag meghatározott (veleszületett), másrészről az élet folyamán kialakított, szerzett. Az immunitás (védettség) a szervezet olyan állapota, amikor védett az idegen anyagokkal szemben.",
          "Antigén: idegen anyag, mely oldott formában, vagy sejthez kötötten található."
        ]
      },
      {
        "heading": "4.3 Immunrendszer (2. rész)",
        "paragraphs": [
          "Antitest: ellenanyag, mely az antigén ellen termelődik. Az antigéneket az immunredszer felismeri, majd celluláris és humorális immunválasz révén elpusztítja.",
          "Az élet folyamán az ismételt fertőzések hatására emelkedik az immunglobulinok szintje a plazmában. A szerzett immunitás biztosítja, hogy egyes fertőző betegségeken csak egyszer esünk át (pl. bárányhimlő), illetve, hogy a védőoltásokkal megelőzhetőek legyenek a betegségek.",
          "Az immunreakciók hevessége az élet során változik, csecsemőkorban és idős korban az ellenálló képesség csökken. Speciális immuntolerancia van az anya és a magzat között."
        ]
      },
      {
        "heading": "4.3 Immunrendszer (3. rész)",
        "paragraphs": [
          "Az AIDS egy vírus okozta szerzett immunhiányos tünetegyüttes. Jellemzője, hogy csökken az immunválaszt serkentő fehérvérsejtek száma a szervezetben, melynek következtében valamilyen banális fertőzés is halálos lehet.",
          "Gyulladás A szervezet veleszületett válaszreakciója a szövetkárosító hatásokra. A mikróbák vagy különböző kémiai-fizikai behatások helyileg vérbőséget, duzzanatot és fájdalmat váltanak ki, emellett összszervezeti reakciók is megfigyelhetőek, mint pl. láz.",
          "Allergia: A gyulladásos folyamat speciális formája, amikor is a normálistól eltérő módon reagál a szervezet az egyébként ártalmatlan behatásokra. Pl. ha valaki érzékennyé válik az antibiotikumra, akkor a gyógyszer bevételét követően, bőrén számos vörös folt jelenik meg, viszkető, égő érzés kíséretében."
        ]
      },
      {
        "heading": "4.3 Immunrendszer (4. rész)",
        "paragraphs": [],
        "bullets": [
          "a) Celluláris vagy sejtes immunreakció Résztvevői: fehérvérsejtek, lép és nyirokcsomó sejtek, erek bélését képező endothel sejtek (RES). Folyamata: • antigén felismerése (fehérvérsejtek egy csoportja letapogatja a sejteket), • majd az idegen anyagok megkötése, elpusztítása, lebontása.",
          "b) Humorális immunreakció Antitest, immunglobulin-specifikus ellenanyag termelés az idegen anyaggal szemben. Az antitestek kémiailag különleges felépítésű fehérjék, amelyek részben a testfolyadékokban oszlanak el. Innen kapta az elnevezést az immunreakció (latinul a humor nedvességet jelent). Az antitest antigénhez kötődik (ezt hívjuk immunkomplexnek), ezután az idegen fehérjék, ill. sejtek összecsapódnak, feloldódnak."
        ]
      },
      {
        "heading": "4.4 Légzés szervrendszere (apparatus respiratorius)",
        "paragraphs": [
          "Feladata: a külső légzés lebonyolítása. Az ún. külső légzés az élő szervezet sejtanyagcsere-folyamatai számára szükséges oxigén felvételét és a szervezetben keletkezett bomlástermékek közül a széndioxidnak a kiválasztását biztosítja. Ez a gázcsere a léghólyagokban megy végbe. A kilégzés folyamán jelentős mennyiségű víz távozik a szervezetből. A belélegzett levegő a légutakon keresztül a tüdőkbe jut, miközben felmelegszik, páratartalma nő és megszűrődik.",
          "Az ún. belső légzés a sejten belüli oxigén felhasználás és széndioxid-képzés.",
          "Felépítése (a levegő útját tekintve):"
        ]
      },
      {
        "heading": "4.4 Légzés szervrendszere (apparatus respiratorius) (2. rész)",
        "paragraphs": [
          "felső légutak:",
          "orr, orrmelléküregek, garat",
          "a levegő megszűrése, felmelegítése, párásítása alsó légutak:"
        ]
      },
      {
        "heading": "4.4 Légzés szervrendszere (apparatus respiratorius) (3. rész)",
        "paragraphs": [
          "gége, légcső, bronchusok, tüdő",
          "gége: hangképzés; légcső és bronchusok: légvezetés; tüdő: gázcsere A tüdő (pulmo) A tüdő a mellüregben helyezkedik el, idomulva a mellkas és a rekesz alakjához. Mindegyik tüdő lebenyekre osztott, a jobb tüdő három, a bal tüdő két lebenyre.",
          "A tüdőben zajlik a gázcsere a belélegzett levegő és a vér között. Az orrüregből indulva a légcsőn keresztül jut a levegő a két főhörgőbe, melyek a két tüdőfélben további hörgőkké ágaznak szét és végül apró tüdőhólyagocskákban végződnek (hörgőfa). A tüdőhólyagok külső falához a kisvérköri kapilláris hálózat fekszik, így a két sejtrétegen keresztül történik a gázcsere. A hörgők belső fala egy nyálkaképző sejtréteggel bélelt. Ezen sejtréteg gyulladásos megbetegedése a légzőfunkció romlásához vezethet és köhögéssel járhat."
        ]
      },
      {
        "heading": "4.4 Légzés szervrendszere (apparatus respiratorius) (4. rész)",
        "paragraphs": [
          "A tüdőnek gazdag nyirokérhálózata van. Szerepük a tüdőbe került por- és koromszemcsék felvétele és továbbszállítása, amelyek a nyirokcsomókban rakódnak le.",
          "A tüdőket a mellhártya borítja (pleura), melynek két lemeze van. Az egyik a tüdő felszínére fekszik, a másik a mellüreget béleli. Közöttük pár csepp savós folyadék található, mely a légzésnél a súrlódásmentes mozgást biztosítja.",
          "A légzés idegrendszeri szabályozása a nyúltvelőben történik."
        ]
      },
      {
        "heading": "4.4 Légzés szervrendszere (apparatus respiratorius) (5. rész)",
        "paragraphs": [
          "Légzőizmok:",
          "A tüdőbe jutó levegő mennyisége belső és külső körülményektől függően különböző nagyságú.",
          "E levegőmennyiség meghatározására szolgálnak a spirométerek."
        ],
        "bullets": [
          "rekeszizom",
          "bordaközti izmok",
          "mellkas izomzata, elülső nyakizmok Nyugalomban a tüdő mintegy 2-3 liter levegőt tartalmaz. Nyugalmi légzés során minden egyes lélegzetvétellel körülbelül 0,5 liter levegőt (légzéstérfogat) lélegzünk be, percenkénti átlagosan 15 lélegzetvétellel (légzésfrekvencia). Percenként, nyugalmi állapotban tehát kb. 7-8 liter levegőt lélegzünk be. Testi igénybevétel során ez az érték akár 100 liter/percre is emelkedhet."
        ]
      },
      {
        "heading": "4.4 Légzés szervrendszere (apparatus respiratorius) (6. rész)",
        "paragraphs": [
          "Nyugodt belégzéskor a felnőtt ember 0,5 l levegőt szív be: ez a respirációs levegő.",
          "Mély belégzéskor ezenfelül még mintegy 2 l levegő lélegezhető be (komplementer levegő).",
          "Erőltetett kilégzéskor a respirációs levegőn kívül még 2 l tartaléklevegő távozik a tüdőből."
        ]
      },
      {
        "heading": "4.4 Légzés szervrendszere (apparatus respiratorius) (7. rész)",
        "paragraphs": [
          "Egyetlen mély be- és kilélegzés alatt tehát maximálisan 4,5 l levegő fordul meg a tüdőben. Ezt a térfogatot nevezzük vitálkapacitásnak.",
          "A be- és kilélegzett levegő összetételének eltérése: Összetétel A belélegzett levegőben A kilélegzett levegőben nitrogén 78% 79% oxigén 21% 16% szén-dioxid 0,03% 4,04%"
        ],
        "bullets": [
          "szerepük:",
          "szerepük:"
        ]
      },
      {
        "heading": "4.5 Táplálkozási és emésztő szervrendszer",
        "paragraphs": [
          "Az emésztőrendszer feladata, hogy a tápanyagok megfelelő előkészítés után alkalmasak legyenek a felszívódásra, és ezután belépve az anyagcsere-folyamatokba, hasznosuljanak.",
          "A tápcsatorna szerkezete A tápcsatorna fala több rétegből áll:",
          "2) A tápcsatorna középső szakasza A tápcsatorna középső szakasza a gyomorral kezdődik. A gyomor egy mirigyes szerv, benne nyák, pepszinogén, sósav termelődik – ezt gyomornedvnek nevezzük – naponta 2-2,5 liter. A gyomor elsődleges szerepe a fehérjék emésztésében van, a szénhidrátok emésztése a gyomorban gyakorlatilag szünetel, mivel nincs szénhidrátbontó enzim a gyomornedvben. Emellett a gyomor, mint táplálékraktár működik."
        ]
      },
      {
        "heading": "4.5 Táplálkozási és emésztő szervrendszer (2. rész)",
        "paragraphs": [
          "Vékonybelek A gyomorból a táplálék a patkóbélbe továbbítódik, ez a vékonybél első szakasza, ezt követi az éhbél, majd a csípőbél. A vékonybelekben a szénhidrát, a fehérje és a zsírbontás történik a bélnedvek, az epe és a hasnyálmirigy váladékának köszönhetően. 3) A tápcsatorna alsó szakasza A vékonybelek közvetlen folytatása a vastagbél, mely három részből áll. A vakbél, amely a kezdeti legtágabb szakasz, a vakbelet követően a remesebél, amely áll a felszálló, a haránt, és a leszálló vastagbélből, és a szigmabél. A vastagbelek fő feladata a sók és a folyadékok visszaszívása, a béltartalom besűrítése, majd a keletkezett salakanyagok (széklet formájában) történő ürítése.",
          "A végbél a tápcsatorna befejező szakasza. +) Nagy emésztőmirigyek",
          "A különböző anyagcsere-folyamatok funkcionálisan az alábbiak szerint csoportosíthatóak:"
        ],
        "bullets": [
          "hasnyálmirigy (hasnyál, inzulin, glukagon)",
          "máj (epetermelés, méregtelenítés, glikogén-termelés és raktározás) Az anyagcsere A folyamatos anyag- és energiaáramoltatás minden élő szervezet alapvető sajátossága."
        ]
      },
      {
        "heading": "4.5 Táplálkozási és emésztő szervrendszer (3. rész)",
        "paragraphs": [
          "ANYAGCSERE Működési anyagcsere Építő anyagcsere Alap energiaforgalom Fenntartó anyagcsere Munkavégzés energiaforgalma Építő anyagcsere Az anyagcsere: minden élettani folyamat, amely testanyagot felépít, leépít vagy átalakít.",
          "A működési anyagcsere: azok az élettani folyamatok, melyek energiát szolgáltatnak.",
          "az elhasznált testanyag újratermelése."
        ],
        "bullets": [
          "Alap energiaforgalom: az életfontosságú folyamatok fenntartásához szükséges energia. (A vérkeringés fenntartása, légzés, emésztési folyamatok stb.)",
          "Munkavégzés energiaforgalma: azt az energiaigényt fedezi, amely az egyéb emberi tevékenységek végrehajtásához szükséges. (Járás, ülés, minden fajta testi tevékenység) Az építő anyagcsere: azok az anyagcsere-folyamatok, melyek során a szervezet testszövetet épít fel.",
          "Fenntartó anyagcsere:"
        ]
      },
      {
        "heading": "4.5 Táplálkozási és emésztő szervrendszer (4. rész)",
        "paragraphs": [
          "regeneráció, gyógyulási folyamatok) (Sportolás utáni Az enzimek Az enzimek biokatalizátorok, melyek a szervezetben végbemenő számtalan különböző anyagcsere folyamat egyes lépéseinek precíz összehangolásában játszanak nagy szerepet. A katalizátor olyan anyag, amely egy kémiai reakciót lehetővé tesz vagy elősegít, méghozzá anélkül, hogy a végtermékbe beépülne.",
          "A legtöbb enzim működésére jellemző, hogy csak 38 fokon és 7,3pH értékű közegben működik optimálisan. Ez azt jelenti, hogy az izomzat csak akkor tud optimálisan munkát végezni, ha a hőmérséklete eléri a 38 fokot. Amennyiben savas anyagok (pl.: tejsav) nagymértékben felszaporodnak a vérben és ily módon túlsavasodás jön létre, az égető érzéssel párhuzamosan (amely mindannyiunk számára ismert) az enzimaktivitás gátlása is létrejön. Ez az anyagcsere folyamatok lelassulásához és ezzel együtt helyi elfáradáshoz vezet.",
          "A rendszeres edzések egyik hatása a szervezetre, hogy a sejtekben megszaporodnak az enzimek. Ez javítja az izmok anyagcseréjének hatásfokát és izmok a rajtuk átfolyó vérből több oxigént és tápanyagot képesek felvenni. A vér kihasználása tehát edzett izmoknál sokkal hatékonyabb. Ez okozza azt a jelenséget, hogy az edzetteknél ugyanahhoz az izommunkához kevesebb vérre van szükségük, ami a nyugalmi pulzus jelentős csökkenésével érzékelhető. (Keringési rendszer tehermentesítése)"
        ]
      },
      {
        "heading": "4.5 Táplálkozási és emésztő szervrendszer (5. rész)",
        "paragraphs": [],
        "bullets": [
          "1. nyálkahártya",
          "2. nyálkahártya alatti réteg",
          "3. izomréteg",
          "4. savós hártya alatti réteg",
          "5. savós hártyaréteg A tápcsatornában nem minden szervre jellemző, hogy falában az összes réteg megtalálható, egy vagy több réteg hiányozhat (pl. a nyelőcsőnél és a végbélnél). A tápcsatorna felépítése és működése Az emésztőrendszer olyan csőként fogható fel, amely a szájnyílástól a végbélnyílásig tart. Ebben a csőrendszerben vannak azok a sejtek, szövetek melyek sajátos működésük révén alkalmassá teszik a tápanyagokat a felszívódásra. Az emésztőrendszerhez tartoznak bizonyos szervek is, melyek az emésztési folyamatokban részt vesznek, de az emésztőcsatornán kívül helyezkednek el, és emésztőnedveiket kivezető csövön juttatják az emésztőcsatornába. Anatómiai szempontból, a mint egy 8 méter hosszú emésztőcsatorna, három szakaszra osztható: 1) felső szakasz: szájüreg (benne nyelv, nyálmirigyek, fogak), garat, nyelőcső 2) középső szakasz: gyomor, vékonybél 3) alsó szakasz: vastagbél, végbél 1) A tápcsatorna felső szakasza Kezdeti szakasza a szájüreg, melyben a nyelv és a fogak helyezkednek el. A nyelv a szájüreg fenekén található, szerepe az ízérzékelésben van. A fogak feladata a táplálék mechanikus feldarabolása. A szájüreg nyálkahártyájában több járulékos mirigyet, valamint három pár nyálmirigyet találunk (fültőmirigy, nyelvalatti mirigy, álkapocs alatti mirigy). Ezek váladéka a nyál, melynek napi mennyisége kb. másfél liter. A nyál feladata a keményítő bontása, a falat síkossá tétele a mucin által, nedvesen tartani a nyálkahártyát, a fogak tisztítása, valamint oldóhígító hatása van. A szájban megy végbe az ételek felaprítása, keverése és a falatképzés. A garat része a légzési szervrendszernek és az emésztőrendszernek is, mely a nyelőcsőben folytatódik. A nyelőcső a garattól a gyomorig futó, 25-30cm hosszú izmos falú cső, melynek feladata a táplálék továbbítása."
        ]
      },
      {
        "heading": "4.6 Kiválasztás szervrendszere",
        "paragraphs": [
          "Szervezetünk az anyagcsere-folyamatok során keletkező bomlástermékeket kiválasztja. A táplálékkal felvett és az anyagcserével termelődött folyadék egy része, az emésztőtraktus, a párolgás, a légzés révén; nagyobb része a vizeletkiválasztó és -ürítő rendszer működése által távozik a szervezetből.",
          "A vizeletkiválaszó rendszer három fő része, feladatuk szerint:"
        ],
        "bullets": [
          "vizeletkiválasztás:"
        ]
      },
      {
        "heading": "4.6 Kiválasztás szervrendszere (2. rész)",
        "paragraphs": [
          "vese",
          "húgyvezeték, húgycső",
          "húgyhólyag Vese Kb. 130-200g tömegű páros szerv, mely az ágyéki gerinc két oldalán található."
        ],
        "bullets": [
          "vizeletelvezető:",
          "vizelettároló:"
        ]
      },
      {
        "heading": "4.6 Kiválasztás szervrendszere (3. rész)",
        "paragraphs": [
          "A veséket háromrétegű tok borítja:",
          "A vesék feladata, hogy kiválasztják a fehérje-anyagcsere végtermékeit, szabályozzák a szervezet só- és vízháztartását, valamint renint termelnek (vérnyomást szabályozó hormon).",
          "A vese legkisebb egysége a nephron, amely egy szűrő érgomolyagból (glomerulus) és az ezt borító tokból, ill a tokból kivezető visszaszívó és kiválasztó csatornából, az ún tubulusból áll."
        ],
        "bullets": [
          "a legbelső rostos tok,",
          "a középső zsíros tok (benne mellékvesékkel),",
          "legkülső tok a vesepólya."
        ]
      },
      {
        "heading": "4.6 Kiválasztás szervrendszere (4. rész)",
        "paragraphs": [
          "Ebben a rendszerben történik a vérplazma tisztítása és a szűrletképzés. Az egészséges szűrletben sem fehérje, sem sejtek nincsenek.",
          "A végleges vizelet",
          "A vizeletelvezető rendszer része a húgyvezeték, amely a vesemedencét a húgyhólyaggal köti össze. Vizelettároló a húgyhólyag, amely a kismedencében található izmos falú tömlő, melynek űrtartalma 3-3,5dl, az e feletti mennyiség vizelési ingert okoz. A vizeletelvezető rendszer utolsó szakasza a húgycső, amin keresztül a vizelet a külvilágba ürül."
        ],
        "bullets": [
          "filtráció (az érgomolyagban a szűrés),",
          "reabszorbció (a tubulus rendszerben a szűrlet nagyobb része visszaszívódik az érpályába)",
          "szekréció (a vérplazmából filtráció útján el nem távozott anyagok a tubulus falon át szekrécióval jutnak be a szűrletbe) folyamán jut az elvezető rendszerbe."
        ]
      },
      {
        "heading": "4.7 Az idegrendszer",
        "paragraphs": [
          "Az idegrendszer funkcionálisan két fő részre tagolódik: 1) szomatikus, akaratunktól függő cerebrospinalis idegrendszer 2) autonóm, akaratunktól független vagy vegetatív idegrendszer 1) A cerebrospinalis idegrendszer anatómiailag központi és környéki részből áll. A központi részhez az agy és a gerincvelő, a környéki részhez az agyból, ill. a gerincvelőből kilépő idegek tartoznak.",
          "Idegrendszer cerebrospinalis központi agyvelő – gerincvelő perifériás agyidegek – gerincvelői vegetatív központi szimp. – paraszimp."
        ],
        "bullets": [
          "Az agy és a gerincvelő a feltételes és feltétlen reflextevékenység, az integráció a magasabb idegtevékenység központja.",
          "A környéki (perifériás) rész motoros és érző idegek útján impulzusokat küld a vázizmokhoz, ill. a periféria felöl ingerületet szállít a központi idegrendszerbe."
        ]
      },
      {
        "heading": "4.7 Az idegrendszer (2. rész)",
        "paragraphs": [
          "perifériás szimp. – paraszimp.",
          "2) A vegetatív idegrendszer anatómiailag ugyancsak központi és környéki részből áll, de funkcionálisan – antagonista hatásuknál fogva – a továbbiakban két részre tagoljuk.",
          "Egészében véve az idegrendszer egy szétválaszthatatlan funkcionális egység. Különböző funkcióinak tisztázásához azonban három nagy területet különböztetünk meg. 1) A központi idegrendszer (KPI) A központi idegrendszert alkotja az agy és a gerincvelő. Feladata valamennyi élet- és testfunkció felügyelete és szabályozása. Ide tartoznak a pszichés (magasabb) funkciók is. 2) A periférikus idegrendszer (PIR) A periférikus idegrendszer magába foglalja valamennyi idegpályát, amely a gerincvelőtől a perifériákhoz vezet, az „utasításokat “(mint például a központi idegrendszer izmok és szervek számára továbbítandó mozgásmintái), és azokat az idegpályákat, melyek a külső és belső ingereket a központi idegrendszerhez vezetik. 3) A vegetatív idegrendszer A vegetatív idegrendszer működését tekintve két részre, a sympaticus és a parasympaticus részre oszlik, és a belső szervek működését szabályozza. A sympaticus idegrendszer szabályozza azokat a szerveket, melyek a testi és lelki aktivitásokhoz feltétlenül szükségesek (pl.: szív, tüdő). A parasympaticus idegrendszer azokat a szervi funkciókat irányítja, melyek a regenerációra hatnak (pl.: belek, vesék)."
        ],
        "bullets": [
          "szimpatikus idegrendszer",
          "paraszimpatikus idegrendszer A vegetatív idegrendszer elsősorban a belső szervek tevékenységét szabályozza (emésztés, légzés), továbbá a mirigyeket, simaizmokat, ereket idegzi be."
        ]
      },
      {
        "heading": "4.7 Az idegrendszer (3. rész)",
        "paragraphs": [
          "Jó közérzetünkhöz és optimális teljesítő képességünkhöz a két idegrendszer váltakozó túlsúlya szükséges. A vegetatív idegrendszer képes az egyes szervek működésében gyors változásokat eredményezni (pl.: kipirosodás a vérnyomás emelkedésére). A vegetatív idegrendszeri folyamatok tudatunktól függetlenül zajlanak és rendszerint akaratlagosan nem befolyásolhatóak.",
          "Az idegrendszer fő feladata egyrészt a szervezetet érő ingerek és információk felvétele és feldolgozása, másrészt a mozgás kiváltása és szabályozása. Az idegrendszer kapcsolja össze testünk egyes szerveit és célszerűen koordinálja azok működését, mindig az aktuális emberi tevékenységek és feladatok végrehajtásának megfelelően."
        ],
        "bullets": [
          "Szenzoros (érzékelő) neuronok: azok az idegsejtek, melyek az ingerületeket a központi idegrendszer felé továbbítják."
        ]
      },
      {
        "heading": "4.7 Az idegrendszer (4. rész)",
        "paragraphs": [
          "Az idegsejt alakja a funkcióihoz alkalmazkodott és ennek megfelelően sokoldalú. Ennek ellenére az idegsejt leírható a következő alapformával: A neuron egy rövid nyúlványokkal (dendritek) ellátott sejttestből és egy hosszabb idegszálból (neurit vagy axon) áll. A rövidebb nyúlványok hozzák létre a kapcsolatot az egyes idegsejtek között. A hosszabb nyúlvány vezeti az ingert a csatlakozó szerv, például az izomrost felé.",
          "Több idegrost képezi az ideget (idegrostköteg). Az idegi ingerület vezetése egy összetett jelenség, amely az idegsejt felületén fut le. Ha egyszer az ideget inger éri, az vagy a teljesítőképességének a maximumával reagál vagy egyáltalán nem. (Mindent vagy semmit elv). Ez azt jelenti, hogy az ideget ért inger erősségének egy bizonyos szintet - az ingerküszöböt- el kell érnie ahhoz, hogy az ideg azt ingerületként továbbvezesse. A vastagabb idegkötegek az idegimpulzusokat sokkal nagyobb sebességgel vezetik (akár 100 m/sec sebességgel), mint a vékonyabbak (0.5 m/sec)."
        ],
        "bullets": [
          "Kapcsoló neuronok: azok az idegsejtek, melyek az impulzusokat az egyik neurontól a másikig vezetik."
        ]
      },
      {
        "heading": "4.7 Az idegrendszer (5. rész)",
        "paragraphs": [],
        "bullets": [
          "a) A gerincvelő (medula spinalis) A gerincvelő a gerinccsatornában, a nyúltvelő folytatásaként helyezkedik el, és az I-II. ágyéki csigolyáig nyúlik. A gerincvelő felszínén több finom, hosszanti barázda vonul végig. Ez a barázda a gerincvelőt két szimmetrikus félre osztja. Szürkeállomány, fehérállomány Szemmel is jól látható a két állomány közötti különbség: a belső szürkeállomány pillangó alakra emlékeztet, a külső fehér pedig azt körbeveszi. A gerincvelő szürkeállományának szarvaiból ideggyökerek lépnek elő. Pl. az elülső és mellső gyökereiről elmondható, hogy innen lépnek ki a vegetatív mozgató rostok gyökerei is.",
          "b) Az idegsejt (neuron) Az idegrendszer idegsejtek (neuronok) milliárdjaiból áll. Az egyes idegsejtek képesek az információt elektromos impulzus formájában feldolgozni, továbbítani az információkat, egymás között kicserélni és koordinálni. A különböző idegsejteket feladataik alapján különböztetjük meg: • Motorikus neuronok: azok az idegsejtek, melyek az impulzusokat a központi idegrendszertől elvezetik."
        ]
      },
      {
        "heading": "4.7.1 Az izomösszehúzódás kiváltása",
        "paragraphs": [
          "Egy mozgatóegység több izomrostból, egy idegsejtből és az összekötő idegrostokból áll. A motorikus idegsejt teste a gerincvelőben található. Az idegrostok kilépnek a csigolyaoszlopból és az idegekben az izomhoz futnak. Itt ecsetszerűen szétágaznak, és minden egyes szál egy-egy izomrosthoz csatlakozik.",
          "A gerincben található mozgató neuronban keletkezik a hozzá kapcsolódó izomrost számára szóló összehúzódást létrehozó parancs.",
          "Ez az idegimpulzus a következő módokon jöhet létre: 1) A perifériáról érkező impulzus hatására (reflex) 2) Az agytörzsből vagy kisagyból származó impulzus hatására (támasztó motorikus funkció) 3) A nagyagyból származó impulzus hatására (cél-motorikus funkció) 1) A reflex A reflex egy ingerre adott nagyon gyors, automatikus válasz. Az idegrendszer szabályozása alatt áll. Nem minden mozgásinformáció tudatosul, sok folyamat automatikusan, tudat alatt zajlik le, mint például a reflexek."
        ]
      },
      {
        "heading": "4.7.1 Az izomösszehúzódás kiváltása (2. rész)",
        "paragraphs": [
          "Egy közismert példa a reflex működésre a térdkalács-ín reflex: Egy hirtelen kis ütést a térdkalács alatti ínra az izomorsók a négyfejű combfeszítő izom túlnyújtásaként érzékelnek és jelentik a központi idegrendszernek, egészen pontosan a gerincvelőnek. A központi idegrendszer azonnal reagál a veszélyjelzésre (az izom hirtelen túlnyújtása esetleg sérüléssel járhat) és parancsot ad az izomnak az összehúzódásra. A lábszár kis rúgásszerű mozdulattal reagál.",
          "A térdkalács-ín reflex egy példa az egyszerű reflexívre. Egy sor további reflex működik különböző pontokon, több információs rendszert és izomcsoportot érintve. 2) A támasztó motorikus funkció A közép- és a kisagyból speciális pályákon keresztül impulzusok érkeznek a gerincvelőben található idegsejtekhez. Ezek az impulzusok elsősorban az egyensúly tartásával és korrekciójával kapcsolatos feladatokat irányítják. A kisagyból egészen speciális mozgásminták irányítása zajlik: például az egyénre jellemző járásmód és testtartás vagy a mimika. A valamikor megtanult majd már tudatos odafigyelés nélkül végrehajtott, szinte automatikusan végbemenő mozgáslefutások központja a közép- és a kisagy.",
          "3) A cél-motorikus funkció Amikor egy tudatos és gyors mozdulatot hajtunk végre, az irányító impulzusok a nagyagyból indulnak és közvetlenül a gerincvelőben található mozgató neuronhoz érkeznek. Minden idegi impulzus, amely valamilyen izomreakciót vált ki, a csigolyaoszlopban elhelyezkedő mozgató neuronokon keresztül fut. Az egyes központok egy hierarchikus rendszer alapján rendelődnek egymáshoz. A mozgató neuron érzékelő pontján bejövő impulzusok vagy teljesen legátolódnak, vagy felerősödve továbbításra kerülnek. Amennyiben az inger továbbvezetődik, az idegszálhoz kapcsolódó izomrost maximális mértékben összehúzódik (mindent vagy semmit elv)."
        ]
      },
      {
        "heading": "4.7.1 Az izomösszehúzódás kiváltása (3. rész)",
        "paragraphs": [
          "A mozgásvégrehajtás minőségét meghatározó tényezők"
        ],
        "bullets": [
          "intramuskularis koordináció: az egy izmon belüli izomrostok működésének összhangja;",
          "intermuskularis koordinació: a mozgásban résztvevő különböző izomcsoportok működésének összhangja."
        ]
      },
      {
        "heading": "4.8 Hormonrendszer",
        "paragraphs": [
          "Testünk váladéktermelő szerveit mirigyeknek nevezzük. A mirigyek egyik csoportja kivezető csövön át valamilyen testüregbe juttatja váladékát (pl. nyálmirigyek-szájüreg, máj-az epehólyagba). Ezek a külső elválasztású (exokrin) mirigyek.",
          "A másik mirigycsoportnak nincs kivezető csöve, váladékát – a hormonokat – közvetlenül a vérbe üríti, és a vér azt továbbítja a távolabbi szervekhez. Ezek a belső elválasztású mirigyek (endokrin).",
          "Mivel a testműködések szabályozását az endokrin szervek az idegrendszerrel együtt végzik, a vegyi és idegi szabályozásért felelős rendszert közös néven neuroendokrin rendszernek nevezzük."
        ]
      },
      {
        "heading": "4.8 Hormonrendszer (2. rész)",
        "paragraphs": [
          "Az endokrin mirigyek termékei a hormonok. A hormonok speciális kémiai felépítésű anyagok, amelyek a vér útján jutnak el a specifikusan érzékeny sejtekhez, szövetekhez, ahol igen alacsony koncentrációban már hatást fejtenek ki.",
          "A hormonok felosztása:"
        ],
        "bullets": [
          "Lokális vagy helyi hormonok termelődési helyük közvetlen szomszédságában fejtik ki hatásukat pl. szerotonin.",
          "Általános hormonok a vér útján távoli szervek működését szabályozzák. Egyesek közülük a test minden sejtjére hatnak, pl. a növekedési hormon vagy a pajzsmirigy hormonja, míg mások csak a megfelelő szervek munkáját irányítják, pl. az agyfüggeléknek a nemi szervekre ható hormonjai."
        ]
      },
      {
        "heading": "4.8 Hormonrendszer (3. rész)",
        "paragraphs": [
          "A hormonok kémiai csoportosítása:",
          "Két részt különböztetünk meg:",
          "A két lebeny határán az emberben kevésbé jelentős közti lebeny helyezkedik el (pars intermedia). A hátsó lebeny keskeny kocsonyán át (hypophysis) a köztiaggyal áll összeköttetésben. A hipofízis jelentőségében felette áll a többi belső elválasztású szervnek tekintve, hogy hormonjai az egész endokrin rendszert szabályozzák."
        ],
        "bullets": [
          "Szteroid hormonok (pl.nemi hormonok)",
          "Peptid hormonok (pl.inzulin)",
          "Aminosav származék (pl.adrenalin) A hipofízis (agyalapi mirigy) bab alakú és nagyságú mirigy a koponyaalapon, az ékcsont árkában.",
          "elülső lebeny, amely mirigysejtekből áll (adenohypophysis)",
          "hátsó lebeny, amelyet az idegszövetek alkotnak (neurohypophysis) Gazdag hajszálérhálózattal rendelkezik, antidiuretikus hormon (ADH): szerepe a vesecsatornácskákban végbemenő vízvisszaszívás szabályozása."
        ]
      },
      {
        "heading": "4.8 Hormonrendszer (4. rész)",
        "paragraphs": [
          "Az elülső lebeny hormonjai:"
        ],
        "bullets": [
          "növekedési hormon (STH)",
          "pajzsmirigyre ható hormon (TSH)",
          "mellékvesékre ható hormon (ACTH)",
          "tüszőérést serkentő hormon (FSB)",
          "sárgatest képződést serkentő hormon (LH)",
          "tejelválasztást serkentő hormon (LTH) A pajzsmirigy hormonjai útján az anyagcsere-folyamatok szabályozója (oxigén felhasználás, zsíranyagcsere, szénhidrát-anyagcsere), továbbá szükséges a szervezet növekedési, érési folyamataihoz is."
        ]
      },
      {
        "heading": "4.9 Érzékszervek",
        "paragraphs": [
          "A külvilágban és a belső szervekben lezajló változások ingerként hatnak szervezetünkre. A hatásukra létrejövő ingerületi folyamatokat az érzőrendszer elemzi.",
          "Az érzőrendszer működésére jellemző, hogy",
          "Receptorok: meghatározott ingerek érzékelésére specializálódott sejtek, melyek az ingerületet az idegrostok révén a központi idegrendszerbe juttatják."
        ],
        "bullets": [
          "a periférián levő változást érzékelő képletek -receptorok, érzékszervek,",
          "az érzőpálya,",
          "és a megfelelő agyi érzőközpont funkcionális egységeként működik."
        ]
      },
      {
        "heading": "4.9 Érzékszervek (2. rész)",
        "paragraphs": [
          "Az érzékszervek fajtái: 1) szagló, 2) látó, 3) halló - egyensúlyozó, 4) ízlelő, 5) bőr. 1) Szaglószerv A szagingereket az orrüreg felső részében elhelyezkedő szaglóhámon érzékeljük kemoreceptorok segítségével; az ingerület a szaglóidegen keresztül a szaglókéregbe fut. Az ember kb. 2-4000 szag elkülönítésére képes, a szagérzést érzelmek is kísérik. 2) Látószerv Részei:",
          "A fényingert a fotoreceptorok érzékelik, az ingerület a látókéregbe fut, ahol megtörténik a látásérzetek feldolgozása, összevetése.",
          "3) Hallószerv A hallás a hangok érzékelése. A hangok mechanikai rezgések, melyek a levegő közvetítésével jutnak el a fülünkbe."
        ]
      },
      {
        "heading": "4.9 Érzékszervek (3. rész)",
        "paragraphs": [
          "Fül: Páros szerv, melynek részei:",
          "Egyensúlyszerv: a belső fül labirintusában található. A fej térbeni változására a kocsonyás anyag alakja megváltozik, ez ingerületet vált ki, ami az egyensúlyközpontba jut. 4) Ízlelőszerv Az ízérző receptorok a nyelven, a lágyszájpadon, és a garat hátsó falán helyezkednek el, innen jut az ingerület az ízérzés központjába. A komplex ízérzés a 4 alapízből tevődik össze. 5) Tapintószerv A bőr, ami a legnagyobb kiterjedtségű érzékszervünk. Nagy mennyiségű receptort tartalmaz, melyek nyomás-, hő-, illetve fájdalomérzékelésre módosult hámsejtek. Az ingerületek érzőpályákon át érik el a központi analizátort, ahol érzékletté integrálódnak."
        ],
        "bullets": [
          "szemgolyó, • szemideg és a látópálya, • szemmozgató izmok és a szem védőberendezései (szemhéj, kötőhártya, könnymirigy).",
          "külső fül",
          "középfül (benne a hallócsontocskákkal)",
          "belső fül (csiga) A hanghullám eléri a külső fület, majd a dobhártyát, innen a rezgések áttevődnek a hallócsontocskákra, majd a belsőfülben elhelyezkedő csigára. Kiváltódik az ingerület, mely a hallóideg segítségével a hallókéregbe jut."
        ]
      }
    ]
  },
  {
    "id": "ana-ch-5",
    "subjectId": "anatomia",
    "order": 5,
    "title": "Táplálkozástan",
    "subtitle": "21 rész · ~7 perc",
    "readMinutes": 7,
    "sections": [
      {
        "heading": "Táplálkozástan",
        "paragraphs": [
          "Az életfontosságú tápanyagok Szervezetünk felépítéséhez, működéséhez, a számtalan anyagcsere-folyamat fenntartásához folyamatosan különböző tápanyagokat kell magunkhoz vennünk. A tápanyagokat két csoportra oszthatjuk: az energiát szolgáltató és az energiát nem hordozó tápanyagok csoportjára. 1) Energiahordozók",
          "szénhidrátok zsírok",
          "fehérjék 2) Energiát nem hordozók"
        ],
        "bullets": [
          "Fűtőanyagok:",
          "Építőanyagok:",
          "Hatóanyagok:"
        ]
      },
      {
        "heading": "Táplálkozástan (2. rész)",
        "paragraphs": [
          "ásványi anyagok nyomelemek vitaminok",
          "víz rostok"
        ],
        "bullets": [
          "Funkcionális anyagok:"
        ]
      },
      {
        "heading": "5.1 Szénhidrátok",
        "paragraphs": [
          "A szénhidrátok a szervezet gyorsan mozgósítható és ezért igen fontos energiaforrásai. Rövid ideig tartó és intenzív izommunka hatékonyabban végezhető el, ha megfelelő mennyiségű szénhidrát áll rendelkezésre. Ennek oka, hogy a szénhidrátokból történő energianyerés hatásfoka jobb, mint a zsírok égetésével való energiatermelés.",
          "A táplálékainkkal különböző szénhidrát-molekulákat veszünk fel. Ezek a következők:",
          "A máj szénhidrát tartaléka (májglikogén) elsősorban arra szolgál, hogy a vércukorszintet állandó nívón tartsa. Az állandó vércukorszint ugyanis létfontosságú az életfontosságú agytevékenységek biztosításához. Ezen oknál fogva a máj szénhidráttartalékainak csak egy részét használja fel a szervezet az izomműködés energiaigényének fedezésére. A májglikogén túlságos kimerülését többszintű védelmi mechanizmus gátolja."
        ],
        "bullets": [
          "egyszerű cukrok (monoszaharidok): pl.: szőlőcukor (glukóz)",
          "kétszeres cukorláncú vegyületek (diszaharidok): pl.: a háztartási kristálycukor",
          "komplex szénhidrátok (poliszaharidok): pl.: keményítő a rizsben, burgonyában",
          "többszörös cukorláncú vegyületek (oligoszaharidok): pl.: energiaitalok (a hétköznapi tápanyagokban ritka) A hosszúláncú szénhidrátokat a szervezet építőelemeire bontja és glikogén formájában a májban és az izmokban raktározza. Szükség esetén a glikogén ismét lebontásra kerül. Intenzív sporttevékenység során az izmokban tárolt glikogén kb. 90 percig, a májban raktározott mennyiség pedig mintegy három óráig elegendő."
        ]
      },
      {
        "heading": "5.1 Szénhidrátok (2. rész)",
        "paragraphs": [
          "Egy gramm szénhidrát 4,1 kcal energiát tartalmaz.",
          "Intenzív izomtevékenység során úgynevezett vegyes energiatermelés folyik: szénhidrátok, zsírok és fehérjék különböző mértékű felhasználásával fedezi testünk az energiaszükségletét, a terhelés időtartamának megfelelően.",
          "Az egyszerű szénhidrátok (pl. a szőlőcukor) gyorsan felszívódnak és a vérbe kerülnek, de egyidejűleg egy negatív mellékjelenséget is kiváltanak."
        ]
      },
      {
        "heading": "5.1 Szénhidrátok (3. rész)",
        "paragraphs": [
          "A vér megnövekedett cukorkoncentrációjára ugyanis testünk fokozott inzulin-kiválasztással reagál. A megemelkedett inzulinszint hatására gátlás alá kerül az energianyerés szempontjából oly fontos zsírégetés. A következmény a glikogén tartalékok túl gyors kimerülése és a test elfáradása.",
          "A sportoláshoz megfelelő táplálkozás (szénhidrát) Az optimális energianyeréshez lehetőleg törekedni kell arra, hogy hosszúláncú (komplex) szénhidrátokat vegyünk magunkhoz, ballasztanyagok kíséretében.",
          "Ajánlatosak a müzlik, teljes őrlésű péktermékek, burgonya, rizs, gyümölcsök és zöldségfélék, melyek szénhidráttartalma lassan és folyamatosan a vérbe szivárog."
        ]
      },
      {
        "heading": "5.1 Szénhidrátok (4. rész)",
        "paragraphs": [
          "Ezenkívül ezek az élelmiszerek gazdagok vitaminokban, ásványi anyagokban és ballasztanyagokban.",
          "A szénhidrát-részesedésnek a teljes tápanyagfelvétel 60%-ának kell megfelelnie."
        ]
      },
      {
        "heading": "5.2 Zsírok",
        "paragraphs": [
          "A zsírok valóságos energiabombák: egy gramm zsír kétszer annyi energiát hordoz, mint egy gramm szénhidrát.",
          "Egy gramm zsír energiatartalma 9,3 kcal.",
          "Hosszabb időn át tartó testi terhelés esetén a szervezet a zsírraktárakhoz nyúl, hiszen a szénhidrát tartalékok végesek. Állóképességi edzések során javíthatjuk a zsírokból való energianyerés képességét, azaz elérhetjük, hogy testünk hamarabb kapcsoljon át a zsírégetésre."
        ]
      },
      {
        "heading": "5.2 Zsírok (2. rész)",
        "paragraphs": [
          "A sportoláshoz megfelelő táplálkozás (zsír) Annak ellenére, hogy a zsír nagyon fontos energiaforrás, a sportoló táplálkozásának szénhidrát-centrikusnak kell maradnia.",
          "A zsírfelvételnek ideális esetben a teljes tápanyagfelvétel 25-30%-ának kell lennie.",
          "A túl zsíros táplálkozás egyértelműen csökkenti a testi teljesítőképességet és könnyen elhízáshoz vezethet. Természetesen teljesen zsír nélkül sem élhetünk, hiszen elengedhetetlen a zsírban oldódó vitaminok felvételekor."
        ]
      },
      {
        "heading": "5.2 Zsírok (3. rész)",
        "paragraphs": [
          "Ezenkívül vannak létfontosságú (esszenciális) zsírok, melyeket testünk maga nem tud felépíteni, ezért a táplálkozással kell ezeket magunkhoz vennünk."
        ]
      },
      {
        "heading": "5.3 Fehérjék",
        "paragraphs": [
          "A fehérjéket, vagy proteineket, testünk az izmok építőanyagaként használja és enzimekből, ill. hormonokból állítja elő.",
          "A sportoláshoz megfelelő táplálkozás (fehérje) A sportolás nem igényel olyan magas fehérjeszükségletet, mint azt gyakran gondolják.",
          "Szükségtelen a napi fehérjeszükséglet fedezésére drága fehérje porokat fogyasztani. A kiegyensúlyozott táplálkozás tökéletesen fedezi még egy sportoló fehérjeszükségletét is."
        ]
      },
      {
        "heading": "5.3 Fehérjék (2. rész)",
        "paragraphs": [
          "Általában átlagosan 0,8 gramm/testsúlykilogramm fehérjeszükségletről beszélhetünk, de erősportok vagy intenzív tömegnövelő edzés esetén a szakirodalom ajánlása 2-3 gramm/testsúlykilogramm.",
          "A teljes tápanyagfelvételhez viszonyítva kb. 15%-ban ajánlott a fehérjefogyasztás.",
          "A túlzott fehérjefogyasztásnak veszélyei is vannak. Az állati eredetű fehérjét tartalmazó ételek ugyanis a legtöbbször koleszterinben, purinban és zsírban is gazdagok. Ezen anyagok elraktározása érszűkületekhez, vese-megbetegedésekhez, köszvényhez és elhízáshoz vezethetnek."
        ]
      },
      {
        "heading": "5.3 Fehérjék (3. rész)",
        "paragraphs": [
          "Az ajánlott fehérje hordozók a tej, tejtermékek, zsírszegény hús, hal és a növényi fehérje hordozók, mint a hüvelyesek, burgonya és a gabonatermékek.",
          "Energiaforrásként a fehérjék csak alárendelt szerepet játszanak. A szervezet csak túledzés vagy elégtelen táplálkozás esetén fordul a fehérjékhez energia nyerés céljából.",
          "Egy gramm fehérje energiatartalma 4,1 kcal."
        ]
      },
      {
        "heading": "5.4 Ballasztanyagok (rostos tápanyagok)",
        "paragraphs": [
          "A ballasztanyagok olyan táplálék-összetevők, melyet szervezetünk nem képes megemészteni. Ennek ellenére jelentős szerepük van a táplálkozásunkban. A rostokban gazdag ballasztanyagok vizet kötnek meg. Ily módon megnövekszik a tápanyagpép mennyisége, nő a belek telítettsége és felpezsdül a béltevékenység.",
          "A rendszeres ballasztanyag-fogyasztás elősegíti a székrekedésmentes emésztést.",
          "A rendszeres ballasztanyag-fogyasztás hátráltatja az elhízás kialakulását. Egyrészt a rostos tápanyagok hosszantartó telítettségérzést eredményeznek, másrészt a ballasztanyagokban gazdag táplálékokat lassabban esszük, hiszen alaposabb rágást eredményeznek. A lassabb étkezés során jobban érzékeljük a telítettségi érzés kialakulását."
        ]
      },
      {
        "heading": "5.4 Ballasztanyagok (rostos tápanyagok) (2. rész)",
        "paragraphs": [
          "A ballasztanyagok megkötik a koleszterinképződésben szerepet játszó epesavat és egyéb káros anyagokat, melyek aztán a széklettel kiürülnek a szervezetből. A ballasztanyagok tehát a gyomor és a bélrendszer természetes tisztítószerei. Mint ilyenek megakadályozzák számos bélrendszeri megbetegedés kialakulását."
        ]
      },
      {
        "heading": "5.5 Víz és vízháztartás",
        "paragraphs": [
          "A víz univerzális oldószere és szállítóeszköze minden tápanyagnak és anyagcsereterméknek.",
          "Elengedhetetlenül szükséges a különböző méreganyagok vesén keresztüli kiválasztásában. A víz a vér, az izzadság és a vizelet fő összetevője és kulcsszerepet játszik testünk különböző szabályozó folyamataiban. Így például az állandó testhőmérséklet fenntartásában. Az izzadással megelőzzük a testünk túlhevülését. Az izzadás során szervezetünk vizet és ásványi anyagokat veszít. Az így keletkezett veszteséget a folyadékpótlással fedezzük.",
          "Már 2%-os folyadékveszteséggel is 20%-al csökken a testi teljesítőképesség, 5%-os folyadékveszteség esetén pedig szédülés és vérkeringési problémák jelentkeznek."
        ]
      },
      {
        "heading": "5.5 Víz és vízháztartás (2. rész)",
        "paragraphs": [
          "Ezért a folyadékpótlásra vonatkozó szabály a következő:",
          "Már az edzés előtt fogyasszunk egy kis folyadékot és a tréning során is kisebb mennyiségben, de folyamatosan pótoljuk az elveszített mennyiséget!",
          "Az edzett sportoló gyorsabban és többet izzad, mint az edzetlen ember. Ennek ellenére izzadságával nem veszít annyi ásványi anyagot, mint a nem sportoló. Testünk ugyanis ilyen módon is alkalmazkodik az izzasztó igénybevételekhez."
        ]
      },
      {
        "heading": "5.5 Víz és vízháztartás (3. rész)",
        "paragraphs": [
          "Ügyeljünk a különböző táplálék kiegészítőket gyártó cégek ásványi anyag preparátumaira!",
          "Ellenőrizetlen és mértéktelen fogyasztásuk testünk ásványi anyag háztartását felboríthatja és bizonyos ásványi anyagok felvétele gátlás alá kerülhet. Kiegyensúlyozott vegyes étrend tökéletesen képes fedezni szervezetünk ásványi anyag igényét.",
          "A cukrozott üdítők, mint a kóla vagy a limonádé sportitalként teljességgel alkalmatlanok. Nem tartalmaznak vitaminokat és ásványi anyagokat, de a szomjúságot sem csillapítják. A magas cukortartalom miatt a folyadék nehezebben szívódik fel a sejtekbe, így az elvesztett víz pótlása csak nehezen megy végbe. Ugyanolyan kevésbé jönnek szóba a kávé, a tea és az alkohol, mint folyadékpótlók, mert valamennyi vizelethajtó hatású."
        ]
      },
      {
        "heading": "5.5 Víz és vízháztartás (4. rész)",
        "paragraphs": [
          "A sportoláshoz megfelelő folyadékbevitel (víz) A legajánlatosabb a sportolás során és utána cukrozatlan, ásványvízzel felhígított gyümölcsleveket fogyasztani.",
          "Javasolt arány: egy rész gyümölcsléhez három rész ásványvíz. Az ásványvíz tartalmazzon sok magnéziumot (lehetőleg több mint 100mg-ot literenként) és káliumot.",
          "Ezenkívül a kevésbé szénsavas ásványvizek ajánlatosabbak, mint a túlságosan erős fajták."
        ]
      },
      {
        "heading": "5.6 Vitaminok",
        "paragraphs": [
          "A vitaminok létfontosságú tápanyagok. Már kis mennyiségben is gondoskodnak a testi funkciók működéséről, de energiát nem hordoznak. A kielégítő vitaminfelvétel a táplálkozás során alapvető fontosságú, mert szervezetünk nem képes a vitaminok előállítására.",
          "Megkülönböztetünk zsírban oldódó vitaminokat (A, D, E, K) és vízben oldódó vitaminokat (B, C). Egy vitaminhiánynak súlyos kihatásai lehetnek a testi teljesítőképességre és az egészségre egyaránt. C-vitamin hiány esetén például fáradtság, gyengeségérzés jelentkezik és csökken a szervezet betegségekkel szembeni ellenálló képessége.",
          "A sportoláshoz megfelelő táplálkozás (vitaminok) A kiegyensúlyozott, normál, vegyes táplálkozás képes fedezni a szervezet vitaminszükségletét. Ez érvényes a szabadidő sportolókra is, ezért nem javasolt külön vitaminpreparátumok fogyasztása. Más a helyzet, ha valamilyen oknál fogva nincs mód a kiegyensúlyozott táplálkozás megvalósítására vagy különösen intenzív edzésmunkát végzünk."
        ]
      },
      {
        "heading": "5.6 Vitaminok (2. rész)",
        "paragraphs": [
          "Ilyenkor is azonban orvossal konzultáljunk arról, hogy milyen vitaminkészítményt és milyen adagolásban fogyasszunk. A vitamin-túladagolás ugyanis hosszútávon ugyancsak veszélyeket rejthet magában."
        ]
      },
      {
        "heading": "5.7 Ásványi anyagok és nyomelemek",
        "paragraphs": [
          "Megkülönböztetünk ásványi anyagokat és nyomelemeket. Az ásványi anyagok csoportjába tartoznak azok a szervetlen vegyületek, melyekre több mint 100mg/napi mennyiségben van szüksége a szervezetnek. A különösen fontos ásványi anyagok: a kálcium, foszfor, kálium, magnézium, nátrium és a klór. Az ásványi anyagok a szervezet elektromos folyamataiban jutnak szerephez (izomösszehúzódás, idegi reakciók, anyagcserefolyamatok).",
          "A nyomelemek azok a szervetlen vegyületek, melyekre kevesebb, mint 100mg-ra van szüksége naponta a szervezetnek. A nyomelemekhez tartoznak: a vas, fluor, jód, mangán, szelén és a cink. A nyomelemek az enzimtermelési folyamatokban, a vérképzés kapcsán és a pajzsmirigy hormontermelésében jutnak szerephez."
        ]
      }
    ]
  },
  {
    "id": "ana-ch-6",
    "subjectId": "anatomia",
    "order": 6,
    "title": "Elsősegélynyújtás",
    "subtitle": "24 rész · ~11 perc",
    "readMinutes": 11,
    "sections": [
      {
        "heading": "Elsősegélynyújtás",
        "paragraphs": [
          "Vészhelyzetek a fitneszstúdióban A fitneszstúdió sajátos környezet olyan értelemben, hogy nagyon eltérő életkorú, fizikai felkészültségű és egészségi állapotú ember található meg egy helyen. Sokan vannak köztük olyanok, akik ha tudják is magukról, hogy betegek vagy hajlamosak bizonyos rosszullétekre (pl. epilepszia, magas vérnyomás, cukorbetegség) esetleg rohamokra, eltitkolják.",
          "Mások úgy érzik, hogy nem adhatják lejjebb, mint a többi fitneszvendég és gyakran számukra túl nagy kihívást jelentő teljesítményeket próbálnak elérni (pl. haladó, szuper intenzív órákra állnak be, holott semmiféle állóképességük nincs, mert nem edzenek rendszeresen, vagy túl nehéz súlyokat, esetleg gumikötelet választanak stb.).",
          "Minden új fitneszvendégnek ki kellene töltenie egy egészségügyi kérdőívet, amelyen feltünteti az esetleges betegségeit, örökletes családi betegségeket, gyógyszerfogyasztást stb.). Ha lehet, minden vendég hozzon magával sportorvosi alkalmassági igazolást. Ezt feltétlenül szorgalmazni kellene a fitnesztermekben."
        ]
      },
      {
        "heading": "Elsősegélynyújtás (2. rész)",
        "paragraphs": [
          "A rosszullétek lehetséges okai:",
          "A vészhelyzet szituációra jellemzőek a következők:",
          "Viselkedési szabályok:"
        ],
        "bullets": [
          "rejtett betegség",
          "a bemelegítés hiánya",
          "túl erős terhelés (túl erős csoport)",
          "terhesség, cukorbetegség",
          "a teljesítőképesség túlbecsülése",
          "nem kielégítő táplálkozás, folyadékbevitel",
          "túledzettségből fakadó sérülések stb.",
          "nem hétköznapi eset",
          "a sérült fájdalmat érezhet",
          "nem tud mozogni",
          "elesetté válik",
          "csökken a tudatossága, zavarodottság lép fel, esetleg tudatvesztés Az edző feladata ebben a helyzetben nem csak a testi segítségnyújtás, hanem a helyzet határozott kezelése és a pszichés szituáció megoldása is.",
          "Nyugalommal közeledj a sérülthez. Értesd meg vele, hogy te itt vagy és segítesz."
        ]
      },
      {
        "heading": "Elsősegélynyújtás (3. rész)",
        "paragraphs": [],
        "bullets": [
          "Ha nem is vagy hozzáértő, a viselkedésed nyugalmat és magabiztosságot kell, hogy sugározzon.",
          "A sérült érezze, hogy nincs egyedül a szituációban.",
          "Értesd meg vele, hogy képes vagy segíteni és kézben tartod a helyzetét."
        ]
      },
      {
        "heading": "Elsősegélynyújtás (4. rész)",
        "paragraphs": [],
        "bullets": [
          "Ne rémüldözz. Lazán és kedvesen. Ne sokkold az illetőt sopánkodással!",
          "Védd a sérültet a bámészkodók pillantásától.",
          "Kérdezd meg, mit kíván és oldd meg, ha lehet."
        ]
      },
      {
        "heading": "Elsősegélynyújtás (5. rész)",
        "paragraphs": [],
        "bullets": [
          "Maradj végig kommunikációban vele.",
          "Válaszolj a kérdéseire.",
          "Kerüld a találgatást (ne sokkold azzal, hogy próbálod találgatni, mi lehet a rosszullét vagy sérülés oka vagy következménye)."
        ]
      },
      {
        "heading": "Elsősegélynyújtás (6. rész)",
        "paragraphs": [],
        "bullets": [
          "Ne beszélj a további orvosi tennivalókról és a pillanatnyi egészségi állapotáról.",
          "Maradj a sérült mellett.",
          "Ne beszélj másokkal a sérültről a sérült előtt."
        ]
      },
      {
        "heading": "Elsősegélynyújtás (7. rész)",
        "paragraphs": [
          "Nonverbális viselkedés:"
        ],
        "bullets": [
          "barátságos, segítőkész testtartás",
          "nyugodt mimika és testbeszéd",
          "szemkontaktust fenntartani",
          "rövidítsd a kommunikációs távolságot",
          "vedd észre a védekezési reakcióit",
          "mértékletes testkontaktust alkalmazni (megérinteni a vállát, kezét)",
          "ha kívánja, karba venni",
          "aktívan odafigyelni mimikájára és a testbeszédére"
        ]
      },
      {
        "heading": "6.1 Ájulás",
        "paragraphs": [
          "Mit tegyünk, ha valaki elájul a teremben?"
        ],
        "bullets": [
          "Mérjük fel a szituációt és döntsünk!",
          "Küldjük ki a vendégeket a teremből, esetleg egy vagy két segítőtársat tartsunk magunk mellett.",
          "Azonnal szalasszunk valakit orvosért!"
        ]
      },
      {
        "heading": "6.1 Ájulás (2. rész)",
        "paragraphs": [
          "1) Szomnolens állapot (szó szerint betegesen álmos, aluszékony): kommunikál, de zavarodott 2) Szopor (szó jelentése: mély öntudatlanság, kábulat): ájult, nem kommunikál, de fájdalomra reagál 3) Kómás: teljes tudatvesztés, nem kommunikál és fájdalomra sem reagál"
        ],
        "bullets": [
          "Szólítsuk meg az illetőt, hogy megállapíthassuk milyen szinten vesztette el a tudatosságát."
        ]
      },
      {
        "heading": "6.1.1 Az életjelek észlelése",
        "paragraphs": [
          "Az életjeleknek tekintjük a pulzust és a légzést. Életveszély esetén először azt kell megvizsgálnunk, hogy:",
          "A szívműködés ellenőrzése A szív ellenőrzését a pulzus kitapintásával ellenőrizzük. A pulzust mindig a nyaki verőéren tapintjuk ki. Használjuk két ujjhegyünket. Helyezzük ezeket az ádámcsutka (gége) oldalára anélkül, hogy nyomást gyakorolnánk az ádámcsutkára. Határozottan csúsztassuk ujjhegyeinket hátrafelé az ádámcsutka oldalán oly módon, hogy az ujjak az ádámcsutka és az oldalán lévő izom közötti függőleges mélyedésbe kerüljenek. Ha nem érzékeljük azonnal a pulzust, ujjainkat mozgassuk kicsit az ádámcsutkától távolabb vagy közelebb.",
          "A nyaki ütőéren nem tapintható pulzus a keringés megállásának biztos jele!"
        ],
        "bullets": [
          "1. A sérült tud-e lélegezni, ill. légútja szabad-e?",
          "2. A vérkeringése működik-e? A levegőellátás fontossága Az elsősegélynyújtó személy legfontosabb feladata gondoskodni arról, hogy a sérült személy szabadon tudjon lélegezni vagy, hogy mesterségesen részesüljön megfelelő levegőellátásban. Az agynak ugyanis mindenekelőtt oxigénre van szüksége. Normál hőmérsékleten perceken belül súlyos agykárosodás vagy halál következik be, ha nincs megfelelő oxigénellátás. Ez megtörténhet azért, mert a személy légzése leállt vagy, mert a légútja elzáródik. A légzés ellenőrzése A sérült légzését többféle módon ellenőrizhetjük:",
          "1. Figyeljük meg, hogy a mellkas és a has mozognak-e, ill. a mozgás egyenletese-e?",
          "2. Hallgatózzunk az orrnál és a szájnál, hogy halljuk-e a légzését.",
          "3. Érezzük-e a sérült leheletét az arcunkon? Ha a sérült szabadon lélegzik, akkor nyugodtan ellenőrizhetjük a sérülését."
        ]
      },
      {
        "heading": "6.1.2 Életmentő beavatkozások",
        "paragraphs": [
          "A teljes újraélesztés érdekében a befújásos lélegeztetést és a mellkasi kompressziót egyidejűleg kell végezni.",
          "Egy segélynyújtó esetén A fent leírt módon 2 befújást végez, majd 15 mellkasi kompressziót. Ezt váltogatja mindaddig, amíg a légzés és a keringés be nem indul.",
          "Két segélynyújtó esetén Az egyik személy két befújást végez, majd a másik 5 mellkasi kompressziót. Ezt követően folytatják az újraélesztést 1:5 arányban. A kompressziót végző személy hangosan számol és az ötödik kompressziót követően azonnal végzi a másik segélynyújtó a belégzést. A belégzést követően a mellkas süllyedésének kezdetével folytatódjon a mellkasi kompresszió."
        ]
      },
      {
        "heading": "6.1.2 Életmentő beavatkozások (2. rész)",
        "paragraphs": [
          "Állapotváltozás vizsgálata újraélesztés alatt A hatásos újraélesztés pozitív biológiai jeleket okozhat. A beteg arcbőre a „halottsápadtból” vagy a „szederjes” színűből normális felé változik. A másik fontos tünet, hogy az eddig teljesen kitágult pupillák beszűkülnek. Ez jelzi azt, hogy sikerült oxigént juttatnunk a központi idegrendszerbe.",
          "Sikeres az újraélesztés, ha az életműködések újból megindulnak.",
          "Gyakori hibák az újraélesztéskor"
        ]
      },
      {
        "heading": "6.1.2 Életmentő beavatkozások (3. rész)",
        "paragraphs": [],
        "bullets": [
          "a) Ha nincs légzés, de van pulzus A sérültet haladéktalanul levegőellátásban kell részesítenünk.",
          "1. Ha a mellkas és a has mozognak, de a leheletét nem érzékeljük, akkor a légút el van záródva. A légutat lezárhatja a fej helyzete. Ezért egyik kezünkkel emeljük meg a nyakat, másik kezünkkel nyomjuk le a homlokot. Így a légutak átjárhatóvá válnak.",
          "2. Ha továbbra sincs légzés, ellenőrizzük, hogy nem zárja-e el valamilyen tárgy a légutakat (kitört fogak, rágógumi, műfogsor, hányás). Fordítsuk a fejet oldalra és ujjunkkal távolítsuk el az elzáródást okozó tárgyat.",
          "3. Ha még mindig nincs légzés, azonnal kezdjük meg a mesterséges lélegeztetést. Befújásos lélegeztetés Térdeljünk oldalról a sérült feje mellé. Orrát terítsük le több rétegű textíliával (pl. zsebkendő). Határozott mozdulattal hajlítsuk hátra a beteg fejét és zárjuk a száját. A fej hátraszegése megfeszíti a nyelvcsontot, és a nyelv elemelkedik a garatfalról, ily módon a levegő útja szabaddá válik. Mély belégzést követően hajoljunk rá a sérültre és a saját kilélegzett levegőt egyenletesen, kissé erőltetve fújjuk be az orron át a tüdőbe. A befújást követően emeljük el fejünket a sérülttől. Ekkor a beteg mellkasának súlyánál fogva megtörténik a kilégzés. A befújásos lélegeztetést a segélynyújtó saját légzésének tempójában percenként 16-18-szor végezze. Két-hárompercenként tartsunk rövid szünetet, annak ellenőrzésére, hogy a beteg légzése visszatért-e. A mesterséges lélegeztetést mindaddig folytatni kell, amíg a saját légzés vissza nem tér.",
          "b) Ha se pulzus, se légzés nem észlelhető Amint megállapítottuk, hogy a sérült keringése megállt, azonnal meg kell kezdenünk az újraélesztést. Újraélesztéskor pótolni kell a hiányzó életműködéseket:",
          "1. oxigént tartalmazó levegőt kell a tüdőbe juttatni",
          "2. a széndioxidot el kell távolítani a tüdőből"
        ]
      },
      {
        "heading": "6.1.2 Életmentő beavatkozások (4. rész)",
        "paragraphs": [],
        "bullets": [
          "3. az álló véroszlopot (a vérkeringést) mozgásba kell hozni Ennek érdekében befújásos lélegeztetést és mellkasi kompressziót kell alkalmazni egyidejűleg. Mellkasi kompresszió A beteget kemény alapra kell fektetni (pl. a padlóra). A szegycsont alsó végétől háromujjnyi távolságra az egyik kezet a szegycsontra helyezzük úgy, hogy az ujjak a fej felé mutassanak, a másik kezet pedig a felhelyezett kézre fektetjük azt merőlegesen keresztezve. Gyors, határozott mozdulattal nyomjuk le a szegycsontot úgy, hogy az 5-7 cm-t bemozduljon. Rövid pillanatig tartsuk benyomva, majd engedjük fel. Egy kompressziót 1 másodpercig tartsunk úgy, hogy a lenyomás 0,5 és a lenntartás is 0,5 másodpercig tartson. Felnőtt sérültnél percenként 60 kompressziót alkalmazzunk. Ez megfelel a normál pulzus frekvenciájának, amely közelíti az egészséges szív ütemét. A bordatörés a keringés újraélesztésének várható szövődménye, amelyet azonban lehetőleg kerülni kell. A keringés újraélesztése közben két-három percnyi szünetet kell tartani annak ellenőrzésére, hogy a saját keringés visszatért-e.",
          "1. Ha a légutak nem átjárhatóak, a befújás hatástalan marad. A befújás nélküli mellkasi kompresszió oxigént nem tartalmazó vért hoz keringésbe.",
          "2. A befújásos lélegeztetést helytelen fejtartás mellett végzi a lélegeztető. A légutak nem nyílnak ki. Ezért a fej helyzetét állandóan ellenőrizni kell.",
          "3. A beteg nem kemény alapon fekszik, ezért a mellkasi kompresszió hatástalan marad.",
          "4. Rossz a mellkasi kompresszió üteme. A túl gyors kompresszió nem teszi lehetővé a szívnek, hogy ismét vérrel telítődjön. A túl lassú kompressziónál a véroszlop állandóan leáll, nincs hatásos keringés. Az optimális frekvencia ezért 60-80 nyomás percenként.",
          "5. A két elsősegélynyújtó nem megfelelő összhangban működik.",
          "6. A legnagyobb hiba, ha a szív működik és így végeznek mellkasi kompressziót. Ebben az esetben előfordulhat, hogy megsérül a szív vagy éppen a kompresszió hatására áll le a szívműködés. Ezért ez a legsúlyosabb hiba!"
        ]
      },
      {
        "heading": "6.2 Hipoglikémiás sokk",
        "paragraphs": [
          "Hipoglikémiás sokk: a vércukorszint hirtelen leeséséből származó, hirtelen fellépő rosszullét, esetleg ájulás.",
          "Hogyan ismered fel?"
        ],
        "bullets": [
          "Éhségérzet, fejfájás, hasfájás, gyengeségérzet, tudatzavar, nyugtalanság, remegés, esetleg izomgörcs",
          "szapora pulzus 100/perc feletti",
          "gyors légzés Mit tegyünk?",
          "megnyugtatni az illetőt",
          "stabil oldalfekvésbe helyezni",
          "a légutakat szabaddá tenni",
          "ha kommunikál, cukros vizet itatni vele (Cola, üdítő, csoki, cukor)",
          "takarjuk be",
          "életfunkcióit folyamatosan ellenőrizni Az agykárosodás elkerülése végett a lehető leggyorsabban cukrot kell a szervezetbe juttatni. Minden esetben utólagos kórházi ellenőrzés szükséges!"
        ]
      },
      {
        "heading": "6.3 Hiperventillációs rosszullét",
        "paragraphs": [
          "Rendszerint kapkodó, felületes légzésből fakadóan erősen megnő a vér CO2 telítettsége.",
          "Miről ismered fel?"
        ],
        "bullets": [
          "légszomj, fulladásos reakciók",
          "remegő kezek és lábak",
          "gyors légzés",
          "sápadtság",
          "izzadás",
          "szapora pulzus Mit tegyünk?",
          "Fektetés: kissé megemelt felsőtest",
          "Az illetőt megnyugtatni",
          "Mély egyenletes légzésre bíztatni",
          "Esetleges pszichés kiváltó okot megbeszélni"
        ]
      },
      {
        "heading": "6.4 Szívinfarktus",
        "paragraphs": [
          "Miről ismerhető fel?"
        ],
        "bullets": [
          "Hamvasszürke arc",
          "Szapora, összevissza pulzus",
          "Baloldali kar zsibbadása",
          "Éles fájdalom a mellkasban",
          "Halálfélelem Mit tegyünk?",
          "Az illetőt leültetni, lefektetni",
          "Semmiképpen ne mozogjon",
          "Azonnali orvosi segítség hívása"
        ]
      },
      {
        "heading": "6.5 Epilepsziás roham",
        "paragraphs": [
          "Az agyműködés zavaraiból származó, rendkívül heves lefutású roham.",
          "Miről ismerhető fel?"
        ],
        "bullets": [
          "egyes izmok görcsös állapota",
          "rángatódzó testrészek",
          "többnyire nem emlékszik a rohamára",
          "az illető eldobja magát",
          "esetleg habzó száj",
          "esetleg elharapja a nyelvét",
          "esetleg bevizel",
          "a roham után zavarodottság Mi a teendő?",
          "Igyekezzünk úgy elhelyezni, hogy ne sérülhessen meg",
          "A fogai közé valami keményet helyezni, hogy ne haraphassa el a nyelvét (pl.: könyv, nadrágszíj)",
          "A kezet soha ne dugjuk a szájába!",
          "Ne foguk le, mert eltörhetnek a csontjai",
          "Lehetőleg stabil oldalfekvésbe fektetni",
          "Azonnal orvosi segítséget hívni!"
        ]
      },
      {
        "heading": "6.5 Epilepsziás roham (2. rész)",
        "paragraphs": [
          "A megtámasztás értelme Felsőtest felpolcolása Eszméletlen testhelyzete Vészhelyzet jelentése A sokkos állapot jelei A sokkos ember kezelése A paciens megfigyelése",
          "Dr. Sólyom János: Alkalmazott élettan és kórélettan, Medicina Kiadó, 1992."
        ],
        "bullets": [
          "légzés",
          "öntudat",
          "pulzus",
          "az időjárástól való védelem A vérzéscsillapítás Az előfordulható sérülések, balesetek:",
          "izomrándulás, izomszakadás",
          "ínszakadás",
          "ízületi sérülés",
          "bőrsérülés",
          "asztmás roham",
          "vérzéssel járó sérülések",
          "sokk",
          "valamely testrész beütése",
          "csonttörés A felhasznált irodalom jegyzéke Szentágothai: Funkcionális anatómia, Medicina Kiadó, 1971."
        ]
      },
      {
        "heading": "6.5 Epilepsziás roham (3. rész)",
        "paragraphs": [
          "Dr. Miltényi Márta: A sportmozgások anatómiai alapjai I., Budapest, 1987.",
          "Aerobics and Fitness Association of America: Aerobics Theory and Practice, 1988.",
          "Reebok University, Step Reebok Manuals, 1994. Hans-Joachim Appel, Christiane Stang-Voss: Funktionelle Anatomie, J.F.Bergmann Verlag, München, 1986."
        ]
      },
      {
        "heading": "6.5 Epilepsziás roham (4. rész)",
        "paragraphs": [
          "Helen Obermann: Das komplette Stretchingbuch, Gustav Fischer, Stuttgart, Jena, New York, 1996.",
          "Sölveborn, S.A.: Das Buch vom Stretching, Mosaik Verlag, München, 1983.",
          "Deli Levente: Stretching, OTSH, Budapest, 1992. Dr. Donáthi Tibor: Anatómia atlasz, Medicina, Budapest, 1985."
        ]
      },
      {
        "heading": "6.5 Epilepsziás roham (5. rész)",
        "paragraphs": [
          "Dr. Frenkl Róbert: Sportélettan, Sport, Budapest, 1983. J. Weineck: Sportbiologie, Fachbuch-Verlagsgesellschaft GmbH, Erlangen, 1990.",
          "J. Weineck: Sport-Anatomie, Fachbuch-Verlagsgesellschaft GmbH, Erlangen, 1992.",
          "Hans-Dieter Kempf: Die Rückenschule, Rowohlt Taschenbuch Verlag GmbH, 1995."
        ]
      },
      {
        "heading": "6.5 Epilepsziás roham (6. rész)",
        "paragraphs": [
          "Gesunder Rücken, Stiftung Warentest, 1996. Dr. Kenneth H. Cooper: A tökéletes közérzet programja, Sport, Budapest, 1987.",
          "Nádori László: Az edzés elmélete és módszertana, TF Budapest, 1991.",
          "Dr. Donáth Tibor: Anatómia-Élettan, Medicina, 1995. David Burnie: Az emberi test kisenciklopédiája, Dorling Kindersley-Talentum, 1995."
        ]
      },
      {
        "heading": "6.5 Epilepsziás roham (7. rész)",
        "paragraphs": [
          "Dr. Árgyán Lajos és Dr. Árgyán Zoltán: Az artériás vérnyomás, Motio, 1999.",
          "Elődi Pál: Biokémia, Akadémia kiadó, 1983. Törő Imre: Biológia, Medicina, 1966."
        ]
      }
    ]
  },
  {
    "id": "ana-ch-7",
    "subjectId": "anatomia",
    "order": 7,
    "title": "Előadás I/1. – Tájékozódás, sejt- és szövettan (2020)",
    "subtitle": "25 téma · ~17 perc",
    "readMinutes": 17,
    "sections": [
      {
        "heading": "• „Az emberek útra kelnek, hogy",
        "paragraphs": [
          "rácsodálkozzanak a hegyek magasságára, a tenger óriási hullámaira, a folyók hosszú kanyarulataira, az óceánok mérhetetlen nagyságára, a csillagok mozgására az égen; ám végül csodálkozás nélkül mennek el önmaguk mellett.” Szent Ágoston"
        ]
      },
      {
        "heading": "TÁJÉKOZÓDÁS AZ EMBERI TESTEN",
        "paragraphs": [
          "Az emberi test felépítésének fő jellemői:"
        ],
        "bullets": [
          "Kétoldali részarányosság (bilaterális szimmetria) Ha a testet középen egy nyílirányú síkkal átvágjuk, akkor a test két tükörképi, azaz egy jobb és egy bal félre osztható-pl. Két szem, két fül stb.",
          "Szelvényezettség (metameria) Pl.. A törzs egyforma részekből, szelvényekből épül fel, ami jól látható-pl. Csigolyák."
        ]
      },
      {
        "heading": "AZ EMBERI SZERVEZET FELÉPÍTÉSE",
        "paragraphs": [
          "SEJT SZÖVET SZERVEK SZERVRENDSZEREK SZERVEZET"
        ]
      },
      {
        "heading": "SEJTEK",
        "paragraphs": [
          "A sejtek tekinthetők a test legkisebb működési egységeinek. Ezek ugyanis azok a legkisebb struktúrák szervezetünkben, amelyeket kiemelve a testből, megfelelő környezeti feltételek közé helyezve, tovább folytatják életfunkcióikat.",
          "A sejten belüli képletek, a sejtszervecskék (organellumok) erre nem képesek, kiemelve őket a sejtből működésképtelenné válnak."
        ]
      },
      {
        "heading": "SEJT FELÉPÍTÉSE, SEJTORGANELLUMOK",
        "paragraphs": [
          "A sejtet a külvilágtól a sejtmembrán (sejthártya) határolja el. Ez biztosítja a sejt alakját, térfogatát, elzárja a belső terét a külső tértől.",
          "A sejten belül található a sejtmag (nucleus), ami sejtmagmembránnal körülhatárolt, zömmel dezixiribonukleinsavból állnak (DNS), örökítőanyagot hordozzák.",
          "A sejtek osztódással szaporodnak. A sejtplazma (citoplazma) 60% vizet tartalmaz, amit a sejthártya vesz körül. A sejthártyán keresztül jutnak anyagok a sejtbe, illetve a sejtből a külvilág felé.",
          "A citoplazmában különféle mikroszkópikus szerveztek, sejtszervecskék (organellumok) találhatóak, amelyek felépítése és funkciója eltérő.",
          "Mitokondrium: Ezek szállítják a sejt számára az energiát, ezért szokás őket „a sejt erőműveinek” nevezni. A mitokondriumok oxigén segítségével „elégetik” a sejtbe jutó tápanyagokat, pl. a cukrot és a zsírt. A felszabaduló energiát ATP (Adenozin-trifoszfát) formájában tárolják és a sejt rendelkezésére bocsájtják, amikor az a feladatát vagy anyagcseréjét végzi, vagy pl: éppen az izmok mozgatásában vesz részt.",
          "Mitokondrium: Nincs arra lehetőség, hogy az ATP-ből nagyobb mennyiség tárolódjon el, ezért a termelést mindig az aktuális igény/felhasználás határozza meg. Az egész test naponta kb. 160 kg ATP-t termel és használ fel.",
          "Vannak „energiazabáló” szerveink pl.: szív, máj, agy, izomzat.",
          "Működéséhez oxigén szükséges, tehát amikor lélegezünk az oxigén nagy része a mitokondrium működéséhez szükséges.",
          "Mitokondrium: Amikor pedig táplálkozunk, annak jó részét a mitokondiumok „égetik” el, hogy energiát nyerjenek belőle.",
          "Hogy mennyire energiafüggő a testünk azt jól mutatja, hogy ha elfogy az oxigén, akkor pár percig maradunk csak életben.",
          "Endoplazmatikus hálózat (ER-endoplazmatikus retikulum): Kanyarulatos zsákrendszer, mely behálózza a sejt teljes belső felszínét és az anyagszállítást szolgálja.",
          "Két típusa van-sima felületű (sER) és durva felületű (rER).",
          "A rER felületén találhatók a riboszómák, ahol a fehérjeszintézis zajlik.",
          "A sER a transzportfolyamatokért felel-elsősorban ionok szállítódnak rajtuk pl.. Ca2+ ion-izom összehúzódás során kerül a citoplazmába, ill. idegsejt működésnél is fontos.",
          "Golgi-készülék: Alapvető feladata az anyagok tárolása, szállítása.",
          "Egy leadó és felvevő oldalra oszlik. A felvevő oldalon a riboszómákban termelt fehérjék kerülnek a Golgi-készülékbe, ahonnan a további feldolgozás után a leadó oldalon távoznak a sejtből. A Golgi-készülék beburkolja és elkülöníti azokat a káros anyagokat, amelyek veszélyt jelethetnek a sejtre nézve.",
          "Lizoszómák: Hólyag formájú, melyek az endoplazmatikus hálózatban és a Golgi-készülékben képződnek. Feladatuk a felvett idegen testek, illetve a sejt saját, de már nem működőképes szervecskéinek, organellumainak a lebontása enzimek segítségével. A lizoszómák tartalmaznak speciális fehérje, szénhidrát-és nukleinsavlebontó enzimeket is.",
          "Centriolumok: A centriolumok az esetek többségében duplán vannak jelen és a sejtosztódásban van szerepük.",
          "Metaplazma, paraplazma: Sejtfajtától függően tartalmaz a sejt meta-illetve paraplazmát.",
          "Metaplazma: alakos sejtalkotók, gyűjtőnevük-fibrillumok.",
          "Izomsejt-Myofibrillum, Idegsejt-Neurofybrillum; Szövet-Tonofibrillum Paraplazma: Anyagcseretermékeket tartamaz-zsírok, szénhidrátok, szekrétumok.",
          "Ezek vagy tartalék anyagok vagy melléktermékek."
        ]
      },
      {
        "heading": "A SZÖVET TÍPUSAI",
        "paragraphs": [
          "Szövet: azonos működésű és funkciójú sejtek összessége SZÖVET HÁMSZÖVET +fedőhám +mirigyhám +pigmenthám +érzékhám IDEGSZÖVET KÖTŐSZÖVET-ÉS TÁMASZTÓSZÖVET Valódi szövet +laza rostos +tömöttrostos +elasztikus +rács Támasztószövet +csont +porc +zsír Speciális kötőszövet vér IZOMSZÖVET +sima +harántcsíkolt *vázizom + szívizom"
        ]
      },
      {
        "heading": "HÁMSZÖVETEK",
        "paragraphs": [],
        "bullets": [
          "1. Fedőhám: Elsődleges feladata a mélyebben fekvő szövetek védelme pl.:bőr, szervek borító hámréteg, nyálkahártyák",
          "2. Mirigyhám: Mirigyek jellegzetes szövete, ami váladék termelésre képes pl.: máj, fültőmirigy",
          "3. Pigmenthám: A hámsejtekbe pigment (festék) szemcsék találhatóak pl. Szem ideghártyája",
          "4. Érzékhám: Külvilág ingereinek a felfogása-idegrendszerrel áll kapcsolatban pl: szaglóhám, ízlelőszervekben"
        ]
      },
      {
        "heading": "KÖTŐSZÖVETEK-VALÓDI SZÖVETEK",
        "paragraphs": [
          "Laza rostos kötőszövet: Minden kötőszövetféleség prototípusa-sejtből és sejtközötti állományból áll. A sejtközötti állomány két részre alapállományra és kötőszöveti rostokra bontható. Ez a felépítés minden kötőszövetre igaz.",
          "Tömöttrostos (Kollagén rostos) kötőszövet: Rendkívüli szakító szilárdsággal bírnak pl.: Ínszövet.",
          "Elasztikus kötőszövet: Kötőszöveti alapállománya nagy mennyiségű elasztikus rostokat tartalmaz pl. Vérerek, artériák fala KÖTŐSZÖVETEK SEJTEK"
        ],
        "bullets": [
          "Fibroblasztok",
          "Makrofágok",
          "NK sejtek",
          "Immunkompetens sejtek",
          "Eosinofil sejtek",
          "Hízósejtek(szerotonin, hisztamin, heparin)",
          "Zsírsejtek",
          "Pigmentsejtek SEJTKÖZÖTTI ÁLLOMÁNY MÁTRIX Félfolyékony, kocsonyaszerű, 60%-a víz KÖTŐSZÖVETI ROSTOK",
          "1. Kollagén rostok",
          "2. Rugalmas rostok",
          "3. Rács-vagy Retikuláris rostok Kötőszöveti rostok",
          "1. Kollagén rostok (10 típus, nagy szakítószilárdság, húzóerő, 1-2% nyújtás pl. ín)",
          "2. Rugalmas rostok (150% nyújtás, nyomóerő, kicsi a szakítószilárdság pl. erek fala)",
          "3. Rács v. retikuláris rostok (izomrost behálózás, kötőszöveten belül más rostokkal kapcsolat) Type 1 kollagén rostok",
          "1. Organizált- azaz szabályosan elhelyezkedő rostok: Ín, szalag, anulus fibrosus",
          "2. Nem organizált - szabálytalanul elhelyezkedő rostok: Ízületi tok, bőr Inak tulajdonsága: csontot és izmot kapcsolnak össze A rostok rendezetten helyezkednek el benne, egy irányba haladnak, mert a húzás(húzóerő) is egy irányba történik. Tokok tulajdonsága: csontokat kötnek össze Nincs meghatározva az irány és az elhelyezkedés, mert 3D-s mozgás van (illetve az ízület típusától függően), a kollagén rostok össze-vissza futnak. A kollagén rostokon kívül és belül összeköttetések, ún. cross-linkek vannak. Az összeköttetések száma egyenes arányban van az őt érő „stressz” (edzés) hatással (az edzések számával, erősségével, mennyiségével stb.) A kollagén rost építő sejtjei a fibroblasztok, amelyek nem képesek oxigén nélkül élni. Azaz az aktivitásuk csökken ha nem mozgunk. Pl. ha lefekszünk 30%-ban pusztulnak a sejtek, ha nem mozgunk akkor 80%-ban. Ha nincs oxigén ellátottság akkor anaerob a terület – tejsav képződik, aminek a hatására elhal a sejt, megáll az osztódás-betegségek alakulnak ki. Pl. cukorbetegségnél nem kerül elég oxigén a szervezetbe (CH semlegesíti az oxigént). Így tönkre megy minden olyan szövet, ahol fibroblaszt van- idegek (myelin hüvely, veseprobléma, vakság stb.)"
        ]
      },
      {
        "heading": "KÖTŐSZÖVET-TÁMASZTÓSZÖVETZSÍRSZÖVET",
        "paragraphs": [
          "Zsírszövet: A sejtek citoplazmájában zsírcseppek találhatóak. A sejtek pecsétgyűrű formát mutatnak, mert a zsíranyag a sejtmagot a sejthártyához nyomja.",
          "A zsírszövetnek két típusa ismert:"
        ],
        "bullets": [
          "Barna zsírszövet: Hőtermelésben van nagy szerepe, főleg újszülötteknél. Sok mitokondriumot tartalmaz. Felnőtt korban minimális a mennyisége.",
          "Sárga zsírszövet: Felépítése a barna zsírszövetéhez hasonló, de nem tartalmaz mitokondriumokat. Zsírraktárként ismert, de jelentős a hézagtöltő és támasztó funkciója is."
        ]
      },
      {
        "heading": "KÖTŐSZÖVET-TÁMASZTÓSZÖVETPORCSZÖVET",
        "paragraphs": [
          "PORCSZÖVET SEJT SEJTKÖZÖTTI ÁLLOMÁNY MÁTRIX (60-80%) KÖTŐSZÖVETI ROSTOK (20-40%):"
        ],
        "bullets": [
          "Kollagén rostok",
          "Rugalmas rostok A porcszövet mechanikai tulajdonságai a sejtközötti állomány összetételétől függ. A porcszövetnek három formáját különböztetjük meg:",
          "1. Üvegporc-kollagén rostokat tartalmaz, de ezeket az alapállomány elfedi, kékes színű pl. ilyen van az ízületek felszínén. Rugalmassága mellett jelentős a nyomási szilárdsága.",
          "2. Kollagén rostos porc-tömött kötegekben kollagén rostokat tartalmaz, az alapállomány nem fedi el. Olyan helyen található, ahol a nyomóerő mellett a húzóerővel szemben is ellenállást kell kifejteni. Pl. porckorongok",
          "3. Rugalmas rostos porc- elasztikus rostokat tartalmaz, rendezetlenül- nagy deformitásnak kitett helyen található pl. fül A porc felszínét finom porchártya borítja. A porchártya lemezes kötőszövet, melyben elasztikus rostok is vannak. A porchártya átmenet nélkül megy át a porcos felszínbe. Nem minden porcnak van porchártyája- pl. az ízületi porcoknak nincs. A porc a nyomási szilárdságát a porcegységnek, az ún. chondronnak húzási szilárdságát pedig a porchártyának köszönheti. A porc (kivéve a porchártyát) ereket nem tartalmaz, táplálása diffúzióval történik. A porc vastagságbeli növekedése a porcsejtek osztódása révén, valamint a porchártya porcsejtekké alakulása révén jön létre. A megváltozott mechanikai hatásoknak megfelelően a porcszövet szerkezet is megváltozik."
        ]
      },
      {
        "heading": "KÖTŐSZÖVET-TÁMASZTÓSZÖVETPORCSZÖVET-ÜVEGPORC",
        "paragraphs": [
          "ÜVEGPORC-HYALIN PORC: Fénymikroszkóp alatt homogénnek tűnnek, mert a kevés kötőszöveti rostjait az alapállomány elfedi.",
          "Ilyen porc található pl.: az ízesülő csontvégeken Porcsejtek"
        ]
      },
      {
        "heading": "KÖTŐSZÖVET-TÁMASZTÓSZÖVETPORCSZÖVET-RUGALMAS ROSTOS PORC",
        "paragraphs": [
          "Rugalmas rostos porc: Az alapállományban fedetlenül rostok láthatóak, akkor rostos porcról beszélünk. Ha ez rugalmas rostokat tartalmaz akkor rugalmas rostos porcról. Pl. fülporc"
        ]
      },
      {
        "heading": "KÖTŐSZÖVET-TÁMASZTÓSZÖVETPORCSZÖVET-ÜVEGPORC",
        "paragraphs": [
          "SEJTEK:"
        ],
        "bullets": [
          "Kondroblaszt (porcépítő sejtek)",
          "Kondrocita",
          "Fibroblast",
          "Synoviális sejt A",
          "Synoviális sejt B",
          "Makrofágok",
          "Leukociták MÁTRIX:",
          "Hyaluronsav",
          "Kondroitin-szulfát",
          "Glüközamin-szulfát 16-17 éves korig van vérellátása a porcnak. Ilyenkor a kondroblasztoknak három fő feladata van:",
          "1. Új kondroblasztokat építeni- azaz tud osztódni",
          "2. Mátrixot tud felépíteni",
          "3. Rostokat tud létrehozni/felépíteni azaz fel tudja építeni a porcot. A porcépítés mindig a mozgáshoz adaptálódik/igazodik. Ha egy gyermek sokat sportol (főleg 16-17 éves korig) akkor nagy a valószínűsége hogy megfelelő porcállománnyal fog rendelkezni. Ha gyermek azonban nem sportol vagy diabeteszes, akkor nem fog tudni kiépülni megfelelően a porcállomány. B-sejt: sok ER+riboszóma (ER-ről fűződik le a riboszóma és a feladata az építés). B-sejt egyik feladata, hogy termelje a szinoviális folyadékot (80%ban). A-sejt:kevés ER+riboszóma+sok mitokondrium Felveszi az anyagokat és feldolgozza-leadja a fölösleget, minden méreganyagot felvesz, kiszűri és leadja a véráramba. Olyan sejt ami minden olyan anyagot ami nem tartozik a szinoviális folyadékba kiszűri és „eltranszportálja”. (pl. injekciós térdízület kezelések- ezért van több körös kúra:-/) AB sejt- nullsejt, annak segít akinek kell (A vagy B sejtté tud alakulni) Szinoviális folyadék: A szinoviális folyadék a porccal együtt egy funkcionális egységet alkot. Napi 6-8 óra mozgás kell a karbantartásához. Edzés során „tönkremegy”- a B –sejt építi újra, az AB-sejt segít neki. Az újraépüléshez viszont idő kell- és több idő, mint ami az energiarendszer újratöltéséhez vagy az izom regenerálódásához szükséges. Ez kb. 3-9 nap (mozgás függő). Pl. ülőmunka napi 8-10 órában, ész nélkül kezd el sportolni- a szinóvia ehhez nem alkalmazkodott- záros időn belül porckopása lesz 🙁"
        ]
      },
      {
        "heading": "KÖTŐSZÖVET-TÁMASZTÓSZÖVETCSONTSZÖVET",
        "paragraphs": [
          "Csontszövet=Sejt+Sejtközötti állomány Sejtközötti állomány= kb. 40% víz+60% szilárd anyag Szilárd anyag=35% szerves (ossein-rugalmasság)+65% szervetlen (foszforsavas mész, Ca-foszfát, Mg-foszfát stb.-stabilitás) A csontszövetben háromféle sejt van:"
        ],
        "bullets": [
          "Csontképző sejtek-osteoBLAST",
          "Csontsejtek-osteoCYTA",
          "Csontfaló sejtek-osteoCLAST A csontszövet kétféle formában fordul elő:",
          "Tömör forma (substantia compacta)",
          "Szivacsos forma (substantia spongiosa) A két forma a különböző csonttípusokban másként és másként helyezkedik el. Pl. csöves csontok, lapos csontok Az osteoclast egész nap „ás” 🙂, ez egy katabol sejt, ami leépíti a csontszövetet. Ca- nemcsak a csontban, hanem a vérben is van, 1.8-2.6 mmol/L között van a szintje. Ha a vérben a Ca-szint ez alá kerül, az osteoclast elkezd ásni, felszabadít a csontban lévő raktárból Ca-ot, hogy a vérben helyre álljon a szintje. Ca- nékül nem tudunk élni, nagyon fontos szerepe van az izomműködésben is, folyamatosan használjuk (hiszen vannak 24 órán át működő izmaink is 🙂). Így ha nincs elég Ca a vérben a csontból fog kivonódni. Viszont ha túl magas a vérben lévő Ca az is baj- erek, véredények elkezdenek kalcifikálódni, ilyenkor ki kell vonni a vérből a fölösleges Ca-ot. Ezeknek a folyamatoknak a szabályozása hormonálisan történik: Kalcitonin (Pajzsmirigyben) – bent tartja a csontokban a Ca-ot. Parathormon (Mellékpajzsmirigy) – hatására nő a Ca- szint a vérben. Hosszú csöves csont diaphysisében a csonthártya alatt kompakt, tömör csontszövet található. A csontszövet építőegységei az osteonok (csontegységek), amelyeket egy, a csont hossztengelyével párhuzamosan rendeződő ún. Haverscsatorna körüli kollagén rostokból felépülő, koncentrikus lemezrendszerből állnak. A Havers-csatorna és a körülötte elhelyezkedő lemezrendszer együtt egy osteont (csontegységet) ad. A Havers-csatorna a csontszövet ereit és idegeit tartalmazza. Ezeket a csatornákat egymással, illetve a csonthártya és a csontvelő ereivel a Volkmann-csatornák kötik össze. A vérerek a velőüregbe lépnek, majd onnan elágazva a Volkmann-csatornákba, majd kapillárisokra oszolva a Havers-csatornákba. A csontszövetben nyirokerek nincsenek. A szivacsos állomány vékony csontlemezekből épül föl. A lemezkék csontra hatő erők hatására annak megfelelően az erővonalak (trajectorium) rendeződnek el. Csontra ható erők különfélék lehetnek: külső nyomóerők, izmokízületi szalagok húzóereje valamint ízületi működésnek megfelelő mechanikai hatás. Kétféle erővonalat különböztetünk meg:",
          "Nyomási erővonalak-testre ható nyomóerő irányainak felelnek meg",
          "Húzási-és feszülési erővonalak- a nyomási erővonalakra merőlegesen futnak, a csontban keletkező feszültség hatására alakulnak ki. Csontok növekedése: 1. Hossznövekedéshosszú, csöves csontok-Epyphysis porckorong: A porckorong sejtjei osztódnak, felülete pedig csontosodik. A növekedés megállását a szexuálhormonok (szomatotrop hormon) és a tiroxin idézi elő. 2. Vastagságbeli gyarapodás Csonthártya felől (lásd köv. old.) A csontok járulékos részei:",
          "1. Csonthártya",
          "2. Csontvelő",
          "3. Ízületi végek porcborítékai",
          "4. Véredények",
          "5. Idegek Csonthártya: A porccal borított ízvégek kivéve a csontok felszínét csonthártya borítja. Kötőszöveti rostokon kívül véredényket, érző idegeket is tartalmaz. Védő,-tápláló és érzékszervi funkciót is ellát. Belső rétege csontképző sejteket (osteoBLAST) is tartalmaz, ami a csont kéregállományát alakítják ki és a csont vastagságbeli növekedésében vesznek részt. A csonthártyától megfosztott csont elpusztul. Csontvelő: A csontok üregrendszerét kitöltő lágy csontvelő kétféle formában fordul elő: vörös és sárga csontvelő formájában.",
          "Vörös csontvelő (medulla ossium rubra): Részt vesz a vörös és fehér vérsejtek képzésében. Teljesen kifejlett egyéneknél csak a lapos csontokban illetve a kar –és combcsont felső végdarabjaiban találunk ilyet.",
          "Sárga csontvelő (medulla ossium flava): Hézagpótló szerepe van, többnyire csak zsírszövetből áll. Porcszövet: (Lásd előbb)"
        ]
      },
      {
        "heading": "KÖTŐSZÖVET-TÁMASZTÓSZÖVETCSONTSZÖVET-ÉLETKORI VÁLTOZÁSOK",
        "paragraphs": [
          "A csontok összetétele az életkorral változik. A gyermekek csontjaiban magas a szerves állomány aránya, ezért csontjaik rugalmasabbak; később egyre nő a szervetlen anyagok (ásványi sók) aránya. A csontsűrűség kb. 30 éves korunkig nő, majd lassan csökkenni kezd.",
          "Az idősebb korúak betegsége a csontritkulás"
        ],
        "bullets": [
          "fogy a csontállomány (szerves és szervetlen is), a csontok elvékonyodnak, meggyengülnek, törékenységük fokozódik",
          "kialakulásában szerepet játszhat az öröklődés, a kalciumszegény táplálkozás, a mozgásszegény életmód, nemi hormonok szintjének csökkenése (ösztrogén, tesztoszteron) tünetek: fájdalom a háton, derékban, csonttörések (csukló, csigolya, combnyak) megelőzése, kezelése: kalciumban gazdag étrend, mozgás, D-vitamin, hormonpótlás"
        ]
      },
      {
        "heading": "A RENDSZERES SPORT HATÁSA A",
        "paragraphs": [
          "CSONTOKRA A rendszeres sportolás a csontok szerkezetére is fejlesztő hatással van. Ilyenkor megerősödnek a csontgerendák, és a csontkeresztmetszet is vastagabbá válik.",
          "Ellenállóbb, ugyanakkor rugalmasabb csontjaink lesznek, ezzel csökken a csontsérülések, törések valószínűsége.",
          "A csontszerkezet, annak csonttartalma kb. 30 éves korunkig fejleszthető jól, onnan már csak a struktúra megtartása, a leépülés megakadályozása, lassítása zajlik.",
          "Ezért fontos, hogy milyen csontállománnyal rendelkezünk harmincas éveink elején, azaz milyen kilátásokkal indulunk neki az „öregedésnek”. A rendszeres mozgás, aktív életvitel mind fiatal korban (csontfejlődés), mind pedig idősebb korban (csontleépülés lassítása) alapvetően határozza meg a csontszerkezet állapotát. A mozgás mellett azonban a kalcium- és vitamindús táplálkozás is nélkülözhetetlen eleme az egészséges csontszerkezet kialakításnak, megőrzésének."
        ]
      },
      {
        "heading": "SPORTOK ÉS A CSONTSŰRŰSÉG",
        "paragraphs": [
          "A víz felhajtóereje ellene hat a nehézségi erőnek-így a csontsűrűség nem változik jelentősen.",
          "Az egyik legnagyobb csontsűrűséggel a tornászok rendelkeznek.",
          "A képen egy 86 éves tornász „nagyi”? látható 🙂"
        ]
      },
      {
        "heading": "Az űrben hosszabb időt",
        "paragraphs": [
          "eltöltő űrhajósok csontjai elvékonyodnak, a súlytalanság megszűntével el is törhetnek 🙁"
        ]
      },
      {
        "heading": "CSONTTAN-ÁLTALÁNOS OSTEOLÓGIA",
        "paragraphs": [
          "Testünk szilárd állományát csontok alkotják (10% testtömeg).",
          "Csontok együttese (205-208 db): SKELETON (csontváz) A csontok feladata:"
        ],
        "bullets": [
          "1. szilárdság biztosítása",
          "2. testüregek képzése, védelme",
          "3. izmok eredése, tapadása",
          "4. vérképzés (csontvelő-pl. szegycsont –innen vesznek mintát is.)",
          "5. A mozgatórendszer passzív része Csontféleségek:",
          "1. Hosszú, csöves csontok pl. combcsont",
          "2. Rövid csontok pl.: ujjcsontok",
          "3. Lapos csontok pl.: lapocka",
          "4. Köbös csontok pl. csigolyák"
        ]
      },
      {
        "heading": "CSONTOK ÖSSZEKÖTTETÉSEI",
        "paragraphs": [],
        "bullets": [
          "1. Folyamatos csontkapcsolatok, összeköttetések:",
          "nem mozgatható → varratos: pl. az agykoponya csontjai között (kötőszövetes összeköttetés-syndesmosis) → Beékelődés pl. fogak (kötőszövetes összeköttetés) → összenövés: pl. a medencét alkotó csontok, a csípőcsont, szeméremcsont és ülőcsont között (csontos összeköttetés-synostosis)",
          "kis mértékű mozgást biztosító porckorongok a gerincet alkotó csigolyák között (porcos összeköttetéssynchondrosis)",
          "2. Megszakított csontkapcsolatok: nagymértékű mozgást biztosító ízületek Szalagos pl.:koponya porcos csontos pl: szeméremcsont pl.:keresztcsont (symphisis)"
        ]
      },
      {
        "heading": "MEGSZAKÍTOTT CSONTKAPCSOLATOKÍZÜLETEK",
        "paragraphs": [
          "Az ízületi összeköttetési típusnak jellegzetes részei vannak:"
        ],
        "bullets": [
          "1. Ízleti felszín (facies articularis)",
          "2. Ízületi porc (cartilago articularis)",
          "3. Ízületi tok (capsula articularis)",
          "4. Ízületi szalagok (ligamenta)",
          "5. Ízületi üreg (cavum articulare)",
          "6. Ízületi nedv (synovia) Ízületi felszín: Az ízületi végek a csontok alakjának megfelelően igen változatosak lehetnek, általában az egyik ízületi vég domború, a másik homorú. A domború ízületi véget ízületi fejnek (caput articulare) nevezzüknem mindig gömb alakú, lehet henger, ellipszis stb. A homorú ízületi felszínt ízületi ároknak/vápának nevezzük (fossa aricularis) Vannak olyan ízületi felszínek, ahol sima lapok az ízesülő felszínekilyenkor nincs fej és vápa, csak ízületi lapokról beszélünk. Az ízesülő felszínek alakja azért fontos, mert meghatározza az ízületben végbemenő mozgás terjedelmét és minőségét. Ízületi porc: A csontok ízfelszíneit változatos vastagságú üvegporc borítja. Ez alól kivétel az állkapocs ízület, szegy-kulcscsonti ízület és keresztcsont-csípőcsonti ízület, melyekben rostos porc a csontokat fedő réteg. Az ízületi porc feldata a mozgás során az ízületen belüli súrlódás csökkentése. Az ízületen belül az ízületi végeket borító porcrétegen kívül más porcos alkotórész is található pl. térdízületnél porcsarlók (meniscusok), melyek az ízület mozgásában is szerepet játszanak. Ízületi üreg: Egészséges ízületben az üreg hajszálvékony vastagságú. Ízületi tok, szalagok, ízületi nedv: Az ízesülő csontvégeket egymáshoz ízületi tok kapcsolja össze. Az ízületi tok kettős rétegből áll: egy külső, csaknem kizárólag kollagén rostos lemezből és egy belső, lazább szerkezetű, erekben és idegekben rendkívül gazdag savós hártyából. A két hártya szorosan összenőtt. A tok belső hártyája termeli a az ízületi nedv egy részét (synovia). Ez egy sárgás, nyúlós folyadék, mennyisége minimális. Feladata az ízületek „olajozása”. A legtöbb ízületnél a tokhoz tömött kollagén rostos kötőszöveti kötegek, szalagok kapcsolódnak kívülről vagy bele vannak szőve a tokba. A szalagoknak az ízületek stabilizálásában vesznek részt."
        ]
      },
      {
        "heading": "ÍZÜLETI PORC",
        "paragraphs": [
          "Porcban nincsenek vérerek: Kicsit sápad, kicsit vérszegény- de mi lenne ha lenne benne?",
          "A porc azt teszi amire való: erősen összenyomódik, ezáltal megakadályozza hogy az ízületi csontok csontos végei egymáshoz érjenek. Ilyen rendkívüli nagy nyomás mellet a vér nem tudna átfutni az ereken. ( Belső tokban futó erekből érkezik a táplálék.) (Ujjvágás vérzik, ha a porc sérül nem vérzik, örökre ottmarad a sérülés nyoma) Porcban nincs sejtosztódás: A porcsejtek nem tudnak újranőni!!! /félúton van az élő és a halott kategória között 🙂/ Porcban nincsenek idegsejtek: Ebből következik hogy ha sérül az nem fáj. Nem tud nekünk szólni, h „Segítség! Ledörgöltek!” 🙁 Az ízületi porcok védtelen a támadások ellen, mert immunsejtek sincsenek benne. (operáció-sterilitás!!) Ha túlzásba visszük a versenysportot vagy ellenkezőleg- nagyon inaktív életet élünk, akkor károsítjuk a porcainkat és észre sem vesszük. 🙁 Porc táplálása: Megfelelő mennyiségű folyadék fogyasztása ( bab- vízben duzzadás, ha nincs víz-redős lesz a felület.) Szinóviális folyadék termelés segítése: -vízfogyasztás -híaluronsav –ízületi tok belső része termeli (vizet köt meg) -mozgás-mozgás-mozgás!!!",
          "TERHELNI- DE NEM TÚLTERHELNI!!!! Ízületet túlterhelő sportok: Minden olyan mozgás ahol:"
        ],
        "bullets": [
          "Gyakran kell hajrázni",
          "Hirtelen kell megállni",
          "Hirtelen kell irányt váltani Pl.: Futás, high impact sportok, kézilabda, futbal, tenisz, squash, síelés Ízületeket preventíven mozgató sportok:",
          "Minden ami egyenletes mozgás",
          "Minden ami rendszeres mozgás",
          "Minden ami mozgatja az ízületet, de nem terheli túl Pl: low impact sportok, kerékpározás, úszás, túrázás (lefelé bot segítségével)"
        ]
      },
      {
        "heading": "ÍZÜLETEK LEHETSÉGES MOZGÁSAI",
        "paragraphs": [
          "Az ízesülő felszínek alakja meghatározza az ízületben végbemenő mozgás terjedelmét és minőségét."
        ],
        "bullets": [
          "1. Hajlítás (Flexio)",
          "6. körzés (Circumductio)",
          "2. Feszítés (Extensio)",
          "3. Közelítés (Adductio)",
          "4. Távolítás (Abductio)",
          "5. Forgatás (Rotatio)"
        ]
      },
      {
        "heading": "ÍZÜLETEK OSZTÁLYOZÁSA",
        "paragraphs": [
          "Ízületet alkotó csontok száma szerint:"
        ],
        "bullets": [
          "Egyszerű ízület-ahol csak két csont ízesül egymással pl: csípőízület",
          "Összetett ízület-kettőnél több csont vesz részt az ízület kialakításában pl: térdízület Ízületi felszínek alakja szerint: Pl: gömb, ellipsoid, nyereg, henger, csavar vagy lapos ízület Mozgásképességük szerint:",
          "Feszes ízületek pl.: keresztcsont-csípőcsont",
          "Mozgékony ízületek-egytengelyű, kéttengelyű, háromtegelyű ízületek Az ízületi elmozdulások körív mentén bonyolódnak, melyek egy képzeletbeli tengely mentén történnek meg. Attól függően, hogy hány ilyen mozgástengely állapítható meg egy adott ízületben, megkülönböztetünk egytengelyű, kéttengelyű és soktengelyű ízületet. Egytengelyűek például az ujjpercek közötti ízületek, melyekben egy tengely mentén, de két ellentétes irányba jön létre mozgás (hajlításfeszítés). Kéttengelyűre példa a kézcsukló ízület, ahol két tengely mentén, összesen két-két, azaz négy irányba zajlik mozgás. Soktengelyű ízületünk a váll, vagy a csípőízület, melyekben változatos mozgások jöhetnek létre. Az ízületben létrejövő mozgások kiterjedését a csontok alakja, és az ízület környékén található lágyszöveti elemek nyújthatósága befolyásolja, korlátozza. Ilyenek az ízületi tok rostjai, az ízületi szalagok, az inak, és a környező izmok is. Azokban a sportágakban, ahol a nagy ízületi mozgásterjedelem fontos követelmény, a sportolóknak rendszeresen nyújtaniuk, lazítaniuk kell. A nyújthatóság leginkább fiatalkorban fejleszthető, de idősebb korban is fontos a nyújtás, hiszen a mozgékonyság fenntartása e nélkül nem, vagy csak korlátozottan lehetséges (ROM- Range of Motion)."
        ]
      },
      {
        "heading": "ÍZÜLETEK MOZGÁS SZERINTI",
        "paragraphs": [
          "OSZTÁLYOZÁSA Henger vagy csapóízület (csuklóízület) (kerékízület) Nyeregízület EGYTENGELYŰ ÍZÜLETEK KÉTTENGELYŰ ÍZÜLETEK HÁROMENGELYŰ ÍZÜLETEK Tojáízület Gömbízület Dióízület"
        ]
      }
    ]
  },
  {
    "id": "ana-ch-8",
    "subjectId": "anatomia",
    "order": 8,
    "title": "Előadás I/2. – Csontváz és ízületek (2020)",
    "subtitle": "51 téma · ~14 perc",
    "readMinutes": 14,
    "sections": [
      {
        "heading": "KOPONYA-AGYKOPONYA,ARCKOPONYA,",
        "paragraphs": [
          "ÁLLKAPOCS ÁLLKAPOCS Agykoponya (Cranium) feladata:"
        ],
        "bullets": [
          "1. Agy (cerebrum) védelme",
          "2. Érzékszervek védelme",
          "3. Légzési bemenet",
          "4. Táplálékfelvétel Csontösszeköttetések:",
          "1. Varratok (syndesmosys-sutura)",
          "2. Ízületes (Diarthrosis) ARTICULATIO TEMPORO-MANDIBULARIS feladata a táplálék felvétele, őrlése NYAKSZIRTCSONT"
        ]
      },
      {
        "heading": "GERINCOSZLOP",
        "paragraphs": [
          "Gerincoszlop (Columna vertebralis) feladata:"
        ],
        "bullets": [
          "1. test egyenesen tartása",
          "2. törzs mozgatása",
          "3. gerincvelő védelme",
          "4. fej, végtag, mellkas függesztése Csontösszeköttetések:",
          "1. Ízületes pl: csigolyák között csigolyaíveken felfelé és lefelé irányuló ízületi nyúlványokon keresztül",
          "2. Porcos összeköttetés pl. Csigolyák közötti porckorong (synchondrosis)",
          "3. Kötőszövetes pl. Keresztcsont-csípőcsont (syndesmosis sacrum-os coxae)",
          "4. Csontos pl. Keresztcsont (synostosis-sacrum)"
        ]
      },
      {
        "heading": "A CSIGOLYÁK FELÉPÍTÉSE",
        "paragraphs": [],
        "bullets": [
          "1. Csigolyatest",
          "2. Csigolyalyuk (az egymás fölött lévő csigolyalyukak által létrehozott gerinccsatornában fut a gerincvelőgerincvelő védelme)",
          "3. Csigolyaív",
          "4. Tövisnyúlvány (izomtapadási hely, valamint megakadályozza a gerinc túlzott hátrahajlását)",
          "5. Harántnyúlvány (a háti szakaszon a bordák ízesülnek hozzá) Csigolyatest SZEGYCSONT Tövisnyúlvány Harántnyúvány BORDÁK"
        ]
      },
      {
        "heading": "PORCKORONG FELÉPÍTÉSE",
        "paragraphs": [
          "Külső rostos gyűrű Kollagén rostos porc, vérereket nem tartalmaz, táplálása diffúzióval történik Puha kocsonyás mag"
        ],
        "bullets": [
          "23 db porckorong-II. Nyakcsigolyától Keresztcsontig",
          "legvékonyabb a háti szakaszon, legvastagabb az ágyéki szakaszon"
        ]
      },
      {
        "heading": "A GERINC-NYAKI CSIGOLYÁK-7 DB",
        "paragraphs": [
          "(C1-C7) A gerincoszlop legmozgékonyabb része a cervicalis gerinc.",
          "Nyakszirtcsont-atlasz (C1)-tojásízület"
        ],
        "bullets": [
          "fej bólintása előre-hátra (antefelxio-retroflexio)",
          "fej ingatása válltól vállig (lateroflexio) Atlasz-axis (C2)-forgóízület",
          "fej forgatása (rotatio)"
        ]
      },
      {
        "heading": "A GERINC-ATLAS-AXIS-C 1. ÉS C 2.",
        "paragraphs": [
          "Az ATLAS feladata - a koponya megtartásán kívül - a gerinc és az emberi csontváz rugalmasságának, egyensúlyának és összehangolt működésének biztosítása.",
          "Sem a koponyának, sem az első (atlas) és második (axis) nyakcsigolyának nincs porckorongja.",
          "A kifordult Atlas - a rotáció szögének függvényében– eredményezheti a koponyanyílás és a gerinccsatorna szűkületét, a gerincvelőre, a különböző idegekre és idegpályákra ezzel állandó nyomást gyakorolva - miközben a nyaki, a karotis artériák, a vénák és nyirokcsatornák egyaránt beszűkülnek.",
          "A kifordult Atlas – helytelen helyzete miatt - kiváltója lehet olyan panaszoknak, betegségeknek, mint a fejfájás, nyakszirti fájdalom, merev nyak, migrén, hátfájás, porckorong-sérülés, gerincferdülés, görnyedtség, gerinci idegek becsípődése, agyidegek beidegzési területén tünetek (görcs), medencecsont-ferdülés eredetű lábhossz-eltérés, csípő- és térdfájdalom, bokasüllyedés, stb."
        ]
      },
      {
        "heading": "HÁTI CSIGOLYÁK-12 DB (TH 1-12)",
        "paragraphs": [
          "Harántnyúlványaikon ízületi árkokat találunk, melyekhez a bordák(12pár) ízesülnek.",
          "Tövisnyúlványaik hosszúak (korlátozott hátrahajlás), az ágyéki rész felé rövidülnek alkalmazkodva a lumbális részen található csigolyák nyúlványaihoz."
        ]
      },
      {
        "heading": "ÁGYÉKI CSIGOLYÁK-5 DB (L1-5)",
        "paragraphs": [
          "Nagy csigolyatest jellemzi őket. Tövisnyúlványaik rövidebbek, mint a háti szakaszon.",
          "Harántnyúlványaik nem igazikBORDACSÖKEVÉNYEK-nek nevezik őket."
        ]
      },
      {
        "heading": "KERESZTCSONT (OS SACRUM, S1-5),",
        "paragraphs": [
          "FAROKCSONT (OS COCCYGIS, C) Keresztcsont 5 db keresztcsonti csigolya összecsontosodásából jött létre. Kissé görbül, ásó alakra emlékzetet.",
          "Farokcsont 3-6 db csökevényes csigolyákból áll, melyek lefelé haladva fokozotabban kisebbek."
        ]
      },
      {
        "heading": "A GERINC-KETTŐS „S” GÖRBÜLET",
        "paragraphs": [
          "Gerincoszlop feladata:"
        ],
        "bullets": [
          "Törzs szilárd tengelye",
          "Gerincvelő védelme ÉLETKORI VÁLTOZÁSOK: Időskorban a háti kifózis erősödik, az ágyéki homorulat rovására. Okai:",
          "gerincfeszítő izmok gyengülnek",
          "szalagok gyengülnek",
          "porckorong kopása, zsugorodása Gyermekkor:",
          "Születéskor-háti kifózis látható",
          "2-3 hónap-fej emelésével-nyaki lordózis",
          "Felüléskor háti kyphosis",
          "Felálláskor-kialakul az ágyéki lordózis"
        ]
      },
      {
        "heading": "A GERINC MOZGÁSAI",
        "paragraphs": [
          "A gerinc mozgásai egyénenként különbözık, melyek függnek az alkattól, a csigolyák és mellkas alakjától, valamint az edzettségtől. 3.Oldalrahajlítás"
        ],
        "bullets": [
          "1. Előre hajlítás",
          "2. Hátrahajlítás 4.Törzscsavarás Nyaki>Ágyéki>Háti Nyaki>Ágyéki>Háti Nyaki>Ágyéki>Háti Nyaki>Háti>Ágyéki",
          "5. Rugószerű mozgás: az „S” alakú görbület teszi lehetővé: -porckorong tompítja az ütközést -óvja a koponyában elhelyezkedő agyvelőt az összerázkódástól"
        ]
      },
      {
        "heading": "A TESTTARTÁS FIZIOLÓGIÁJA",
        "paragraphs": [
          "Fokozott görbületek eredménye: nagyobb terhelés az ízületekben és fokozott munka az izmokban-izmok túlnyúlása, rövidülése, erőaránytalanság alakulhat ki.",
          "Egyenes gerinc: Nincs meg az „S” görbület, rugalmatlanná válik a gerinc, izmok lefutása megváltozik, inaktívvá válik."
        ]
      },
      {
        "heading": "ÜLŐ MUNKA HÁTRÁNYAI",
        "paragraphs": [
          "Az emberek nagy százalékát munkája napi szinten akár 8-10 órára is számítógéphez köti.",
          "Ebből fakadóan számos gerincprobléma (pl. porckorongsérv) és izomdiszbalansz alakulhat ki.",
          "EHFT-Előre Helyezett Fejtartás A fej súlya és a tartós izomfeszültség egy állandó deformáló erőt fejt ki a csigolyaközti ízületekre.",
          "A fej és a fentebb álló csigolyák előre felé tolódnak, ami állandó nyíróerőt gyakorol a porckorongra, és folyamatosan feszíti a csigolyák közti ízületek tokját.",
          "EHFT hosszú távon komoly károkat okoz: a porckorong a túlterhelés miatt vizet veszít, lelapul, aminek egyenes következménye az ízület meszesedése, a tok meglazulása.",
          "Kiegyenesedett nyaki Normál görbület görbület Befelé forgatott karcsont, megnyúlt lapockazáró izmok: Az ülő munkában töltött hosszú hónapok és évek során rögzül ez a rossz izomegyensúly, a felkarcsontot kiforgató izmok megnyúlnak, és a felkarcsont tartósan is belé fordított helyzetbe kerül."
        ]
      },
      {
        "heading": "PREVENTÍV GERINCTORNA FONTOSSÁGA",
        "paragraphs": [
          "MEGELŐZÉS-PREVENTÍV SZEMLÉLET-PREVENTÍV GERINCTORNA Megelőzés:"
        ],
        "bullets": [
          "Megfelelő törzsizomerősítő gyakorlatokkal.",
          "A has és hátizom erősítés aránya mindig 1:2-höz kell legyen!",
          "Túlzott hasizom erősítés(főleg egyenes hasizom edzése) diszbalanszhoz vezethet!",
          "A hibás edzésmódszerek és sportmozgások ugyanúgy okozhatnak gerincproblémát. Törzs stabilizációja: Felületes hátizmok (széles hátizom, lapockazárók), rotátor köpeny izmai (főleg a felkarcsontot kifelé forgató), gerincfeszítő izom és más törzset stabilizáló izmok edzése-komplex edzés! Ágyéki gerincet és csípőt stabilizóló fő izmok: Belső ferde hasizom, külső ferde hasizom, négyszögű ágyéki izom, medence belső izomzata (láds II. Előadás) Csigolya stabilizáló izmok fő izmok: Haránt és tövisnyúlványok közötti izmok (legfőkképpen a sokbahasadt izom -multifidus) illetve haránt hasizom (lásd II. Előadás) Képzésról infó: http://www.edzokepzes.hu/tanfolyamok/testegyensuly-gerinctrening"
        ]
      },
      {
        "heading": "GERINCPROBLÉMÁK-GERINCFERDÜLÉS",
        "paragraphs": [
          "A gerincferdülés (scoliosis) a gerincoszlop kóros oldalirányú elgörbülése, melyet a csigolyák egymáson való elmozdulása, elcsavarodása okoz.",
          "A gerincferdülés kiváltó oka, az esetek 85% ismeretlen. A további 15% a kiváltó ok lehet fejlődési rendellenesség, anyagcsere-zavar, izomsorvadás.",
          "Az ismeretlen eredetű scoliosis, jellemzően 10-12 éves kor között jelentkezik-akkor alakulhat ki, ha a serdülőkori növekedés során a mozgásszegény életmód következtében, az izomzat fejlődése nem tart lépést a csontok, csigolyák növekedésével.",
          "A gerincferdülés tünetei a következők: az egyik oldali váll, illetve csípő magasabban helyezkedik el, sánta járás,hátfájdalom, csökken a fizikai terhelhetőség.",
          "A fenti tünetek mellett az évek során szövődmények is kialakulhatnak. Az ízületek egyenetlen terhelése miatt térd-, illetve csípőizületi porckopás (arthosis) jöhet létre. Súlyos fokú gerincferdülés esetén a légzőmozgások akadályozottsága miatt légzési elégtelenség, valamint másodlagos szívbetegség alakulhat ki.",
          "Megelőzése: a gerincoszlop egyenletes terhelésével, rendszeres testedzéssel, a törzsizomzat megerősítésével."
        ]
      },
      {
        "heading": "GERINCPROBLÉMÁK-PORCKORONGSÉRV",
        "paragraphs": [
          "A gerincsérv v. porckorongsérv porckorongok széli része rostos szerkezetű, belső része kocsonyás anyag ha a rostos rész megszakad, a kocsonyás rész kitüremkedik, gerincsérv jön létre- az az ellaposodott porckorongok miatt összenyomódó csigolyák pedig nyomhatják a gerincvelői idegeket.",
          "Porckorongsérv kialakulásának a leggyakoribb helye a nyaki és az ágyéki gerincszakasz.",
          "Okai lehetnek:"
        ],
        "bullets": [
          "Nyíróerő",
          "Hosszantartó, egy helyre irányuló terhelés",
          "Nagymértékű, megtartott nyomás helytelen testtartásban (afizikológiás helyzet)",
          "Terhelés+nyírőerő",
          "Többszörösen újraísmétlődő mozgás",
          "Terhelés+előrehajlás törzscsavarással A kiszakadt sérv után 6-8 hónap mire edzeni lehet. Amíg akut a sérv kizárólag erre szakosodott szakemberek (orvos, gyógytornász) foglalkozhat a beteggel! (Még preventív gerinctréner semkompetencia határok átlépés TILOS!)"
        ]
      },
      {
        "heading": "GERINCPROBLÉMÁK-SCHAUERMANN KÓR",
        "paragraphs": [
          "A Schauerman (ejtsd: sajerman) betegség lényege az, hogy a serdülés során egy vagy több csigolya deformálódik (előre ék alakban megkeskenyedik) a háti és/vagy az ágyéki szakaszon. 45°-os görbület fölött kizárólag gyógytorna, 75° fölött esetlegesen műtéti korrekció."
        ]
      },
      {
        "heading": "GERINCPROBLÉMÁK-CSIGOLYAÍV SZAKADÁS",
        "paragraphs": [
          "Oka leggyakrabban extenzióval (hátrahajlás) járó intenzív sportolás következménye. Okozhatja szakszerűtlen sportolás, trauma, tartós megterhelés, csont anyagcserezavar, ritkán veleszületett is lehet, pl., amikor a csigolyaív két csontmagból fejlődik ki."
        ]
      },
      {
        "heading": "MELLKAS (THORAX)=",
        "paragraphs": [
          "BORDÁK (COSTAE)+ SZEGYCSONT (STERNUM)"
        ]
      },
      {
        "heading": "MELLKAS-BORDÁK (COSTAE)",
        "paragraphs": [
          "I-VII borda: VALÓDI BORDA (costae varae) szegycsonthoz közvetlenül, külön porccal kapcsolódik (bordák 1/3-ad része porcos)rugalmas kapcsolat-LÉGZÉS!",
          "ELŐLNÉZET-ANTERIOR VIII-X borda: ÁLBORDA (costae spuriae) egymáshoz porccal, majd egyesülve a szegycsonthoz kapcsolódik XI-XII borda: LENGŐBORDA, csak hátul a gerinchez ízesül, szegycsonthoz nem kapcsolódnak HÁTULNÉZET-POSTERIOR"
        ]
      },
      {
        "heading": "MELLKAS-SZEGYCSONT (STERNUM)",
        "paragraphs": [
          "Páratlan, kard alakú, lapos csont. Három részből áll. MARKOLAT TEST KARDNYÚLVÁNY Kulcscsonti ízületi bemetszéseka vállöv és törzs közötti egyetlen ízületi kapcsolat"
        ]
      },
      {
        "heading": "FELSŐ VÉGTAG-VÁLLÖV+SZABAD FELSŐ",
        "paragraphs": [
          "VÉGTAG CSONTOK Gömbízület • • • • Előre-hátrahajlítás Közelítés-távolítás Forgatás Körzés Csapó-forgó izület"
        ],
        "bullets": [
          "Hajlítás-feszítés",
          "Hanyintás-borintás Tojásízület",
          "Kézháti-és tenyéri hajlítás",
          "Radialis-ulnaris kitérés"
        ]
      },
      {
        "heading": "VÁLLÖV= LAPOCKA(SCAPULA)+",
        "paragraphs": [
          "KULCSCSONT (CLAVICULA) A vállöv feladata:"
        ],
        "bullets": [
          "1. váll mozgatása",
          "2. kar függesztése",
          "3. vállízület mozgásának kiterjesztése Csontösszeköttetések:",
          "1. Ízületes",
          "Szegycsont-kulcscsont közötti ízület-mellkashoz rögzít, mozgás (Sternoclavicularis ízület)",
          "Lapocka-kulcscsont közötti ízület-mozgás (Acromioclavicularis)",
          "Lapocka-felkarcsont-VÁLLÍZÜLET, karfüggesztés",
          "2. Lapoka rögzítése a mellkashoz: IZOMZAT!!!"
        ]
      },
      {
        "heading": "Kulcscsont és lapocka (vállcsúcs)",
        "paragraphs": [
          "közötti ízület Emelés-süllyesztés, körzés Előre- és hátrahúzás Kulcscsont és szegycsont közötti ízület Minimális mozgás, növeli a vállízület mozgásterjedelmét Lapocka (vállízületi vápa)Felkarcsont közötti ízület VÁLLÍZÜLET-a testünk legmozgékonyabb ízülete Vállcsúcs (lapocka része) Vállcsúcs (lapocka része) Hollőcsőrnyúlvány Lapocka (lapocka része) ELŐLNÉZET-ANTERIOR HÁTULNÉZET-POSTERIOR A vállöv rögzítésében-mozgatásában a legfontosabb szerepet betöltő rendszer az IZOMZAT!",
          "A lapocka (scapula) számos, erős izom eredési-tapadási helye (rugalmasan rögzített!)."
        ]
      },
      {
        "heading": "FELKARCSONT (HUMERUS)",
        "paragraphs": [
          "VÁLLÍZÜLET ANTERIOR Nagy gumó (tuberculum majus) Vállízületi vápa (cavitas glenoidalis) Vállízületi fej (caput humeri) Kis gumó (tuberculum minus) Delta izom tapadása (tuberositas deltoidea) Orsócsont feje (caput radii) Felkarcsonti pörge (trochlea humeri) Singcsont ízületi kampó „könyökkampó” (olecranon ulnae) POSTERIOR"
        ]
      },
      {
        "heading": "VÁLLÍZÜLET (ARTICULATIO HUMERI)",
        "paragraphs": [
          "A szervezet legmozgékonyabb ízülete: vállízület (articulatio humeri) A VÁLLÍZÜLET LEHETSÉGES MOZGÁSAI KÖZELÍTÉS-TÁVOLÍTÁS (adductio-abductio) HAJLÍTÁS-FESZÍTÉS (flexio-extensio) BEFELÉS-KIFELÉ FORGATÉS (medialis-lateralis rotatio) A vállízületet a váll-és a rotár köpeny izmok stabilizálják! (Lásd később-izomtan!)"
        ]
      },
      {
        "heading": "KÖNYÖKÍZÜLET (DISTALIS ARTICUATIO)",
        "paragraphs": [
          "A szervezet legösszetettebb ízülete: könyök ízület, viszont mozgásai egyszerűek. Mozgását tekintve: csapó-forgó ízület Felkarcsont-Orsócsont közötti ízület Ízületi mozgás: hanyintás-borintás (supinatio-pronatio, forgó) Felkarcsont-Singcsont közötti ízület Ízületi mozgás: hajlítás-feszítés (flexio-extensio, csapó) Orsócsont-Singcsont közötti ízület Ízületi mozgás: hanyintás-borintás (supinatio-pronatio,forgó) HANYINTÁS (supinatio)-BORINTÁS (pronatio) HANYINTÁS (supinatio) Amikor az alkarcsontok egymással párhuzamosan vannak és a függőlegesen lelógó felső végtagon a tenyér előrenéz.",
          "BORINTÁS (pronatio) Amikor az alkarcsontok keresztezik egymást (csak az orsócsont mozog) és a függőlegesen lelógó felső végtagokon a kéz háti oldala néz előre.",
          "Hajlított könyök mellett, hanyintás esetén a tenyér fölfelé néz, az alkarcsontok párhuzamosak, borintás esetén a tenyér lefelé forgat, alkarcsontok keresztezik egy mást."
        ]
      },
      {
        "heading": "ALKAR(ANTEBRACHIUM)SINGCSONT(ULNAE)+ORSÓCSONT(RADIUS)",
        "paragraphs": [
          "CSUKLÓÍZÜLET (ARTICULATIO RADIOCARPALIS) Laterális Medialis Lateralis Medialis Csuklóízület: Orsócsont+ első 3 Kéztőcsont (tojásízület) ANTERIOR Csuklóízület mozgásai:"
        ],
        "bullets": [
          "1. Kézháti hajlítás-tenyéri hajlítás (dorsalflexiopalmarflexio)",
          "2. Radialis-ulnaris deviatio POSTERIOR"
        ]
      },
      {
        "heading": "CSUKLÓÍZÜLET-MOZGÁSOK",
        "paragraphs": [
          "Radialis Tenyér irányú hajlítás-kézhát irányú hajlítás (palmaris flexio-dorsalis extensio) Ulnaris Radiális (laterális) kitérésulnaris (medialis) kitérés (radialis deviatio-ulnaris deviatio) „Szépségkírálynős” integetés 🙂"
        ]
      },
      {
        "heading": "KÉZFEJ (MANUS)",
        "paragraphs": [
          "A kézfej összetett csont és ízületi rendszer, amelyet szalagok, inak, fasciák és ínhüvelyek erősítenek, illetve mozgatnak.",
          "KÉZTŐCSONTOK (8db) (carpus) KÉZKÖZÉPCSONTOK (5 db) (metacarpus) UJJPERCCSONTOK (14 db) (ossa digitorium)"
        ]
      },
      {
        "heading": "KÉZFEJ (MANUS) MOZGÁSOK",
        "paragraphs": [
          "Ujjak hajlítása-feszítése (flexio-extnsio) Ujjak távolítás-közelítése egymáshoz (abductio-adductio) Tenyér irányú hajlítás-kézhát irányú hajlítás (palmaris flexio-dorsalis extensio)"
        ]
      },
      {
        "heading": "MEDENCE (PELVIS)MEDENCECSONT+KERESZTCSONT",
        "paragraphs": [
          "A medence feladata:"
        ],
        "bullets": [
          "1. súlyunk combra helyezése",
          "2. emésztés és kiválasztás kimenet",
          "3. nemi és húgyúti szervek védelme",
          "4. magzat védelme, szülés Csontösszeköttetések:",
          "1. Szalagos-medencecsont (Synosthosis-os coxae: 3 db)",
          "2. Porcos-szeméremcsont (Synchodrosis-symphisis pubica)",
          "3. Ízületes-keresztcsont és medencecsont-minimalis mozgás jellemzi, nagy erőátvitel!"
        ]
      },
      {
        "heading": "Csípőtaraj",
        "paragraphs": [
          "(Crista Iliaca) Keresztcsont-csípőcsont közötti ízület Szeméremdomb (symphisis pubica) Csípőízületi vápa (acetabulum) Csípőcsont (Os Ilium) Szeméremcsont (Os Pubis) Ülőcsont (Os Ischii) Ülőgumó (tuber ischiadicum) Csípőízületi vápa (ACETABULUM): a 3 csípőcsont itt találkozik, a combcsont fejével alkotja a csípőzületet SYMPHYSIS PUBICA: synchondrosis azaz porcos összeköttetés- szülésnél tágul"
        ]
      },
      {
        "heading": "MEDENCE",
        "paragraphs": [
          "A medencét összetett, erős szalagrendszer stabilizálja, illetve nyújt további védelmet a benne elhelyezkedő szerveknek.",
          "A MEDENCE funkcionális egységet alkot a CSÍPŐZÜLETTEL (articulatio coxae).",
          "ELŐLNÉZETANTERIOR HÁTULNÉZETPOSTERIOR A MEDENCE funkcionális egységet alkot a CSÍPŐZÜLETTEL (articulatio coxae)!",
          "CSÍPŐÍZÜLET MOZGÁSAI HAJLÍTÁS-FESZÍTÉS (flexio-extensio) KÖZELÍTÉS-TÁVOLÍTÁS (adductio-abductio) KÜLSŐ-BELSŐ FORGATÁS (rotatio externa, interna)"
        ]
      },
      {
        "heading": "MEDENCE-FÉRFI ÉS NŐI MEDENCE",
        "paragraphs": [
          "KÜLÖNBSÉGEI A férfi medence Bemenete kártyaszív alakú,lefelé erősen szűkül, és magasabb, csontjai vastagabbak, durvábbak. A szeméremcsontok hegyesszöget zárnak be A női medence bemenete ovális-bemenete és kimenete közötti távolság kisebb, a medence ürege és kimenete kevéssé szűkül. A női medencénél a farkcsont elmozdulhat, nincs összecsontosodva a keresztcsonttal, ami további tágulási lehetőséget jelent. A szeméremcsontok ívet zárnak be egymással. A csontok finomak, lekerekítettek.",
          "Férfi medence Női medence"
        ]
      },
      {
        "heading": "ALSÓ VÉGTAG CSONTJAI-MEDENCE",
        "paragraphs": [
          "Csípőficam: A csípőízület fejlődési rendellenessége. A csípőízületet alkotó csontok és ízfelszínek nem fejlődnek kellő mértékben, ezért a combcsont feje nem megfelelően illeszkedik az ízületi vápába, ki is csúszhat onnan.",
          "Megelőzés, kezelés: csecsemőkorban szűrés, tornáztatás, szükség esetén terpeszpelenka v. rögzítőkengyel (a lábak néhány hónapon keresztül történő tartós terpesztett állapotban tartásával a combcsont feje a megfelelő helyen rögzül, amíg a combcsont ízületi vápája teljesen ki nem fejlődik).",
          "MEDENCEÖV:"
        ],
        "bullets": [
          "2 db medencecsont+",
          "közéjük hátulról beékelődött keresztcsont Medencecsont"
        ]
      },
      {
        "heading": "MEDENCE-FÉRFI ÉS NŐI MEDENCE",
        "paragraphs": [
          "KÜLÖNBSÉGEI Női szervek védelme érdekében-intim torna illetve medencefenék torna-medencefenék izmainak erősítése erősen javasolt javasolt!"
        ]
      },
      {
        "heading": "ALSÓ VÉGTAG CSONTJAI-COMB ÉS",
        "paragraphs": [
          "LÁBSZÁR Dióízület"
        ],
        "bullets": [
          "Hajlítás-feszítés",
          "Közelítés-távolítás",
          "Forgatás",
          "körzés Csapó-forgó",
          "Hajlítás-feszítés",
          "Forgatás-önkéntelen ill. hajlított térd mellett Csapó (Csúszó)",
          "Lábháti-ill. talpi hajlítás"
        ]
      },
      {
        "heading": "COMBCSONT(FEMUR)",
        "paragraphs": [
          "A combcsont, az ember leghosszabb csontja: 40-50 cm, csöves csont ANTERIOR Nagy tompor (trochanter major) POSTERIOR Nagy tompor (trochanter major) CSÍPŐÍZÜLET Kis tompor (trochanter minor) Sípcsont (tibia) Szárkapocscsont (fibula) Kis tompor (trochanter minor) Térdkalács (patella) Sípcsont (tibia) Szárkapocscsont (fibula)"
        ]
      },
      {
        "heading": "CSÍPŐÍZÜLET (ARTICULATIO COAXE)",
        "paragraphs": [
          "A MEDENCE funkcionális egységet alkot a CSÍPŐÍZÜLETTEL (articulatio coxae).",
          "Az ízület túlzott mozgásait erős szalagrendszer akadályozza. Az ízület alkotásában a csípőcsont mindhárom csontja és a combcsont feje alkotja.",
          "CSÍPŐÍZÜLET MOZGÁSAI HAJLÍTÁS-FESZÍTÉS (flexio-extensio) KÖZELÍTÉS-TÁVOLÍTÁS (adductio-abductio) KÜLSŐ-BELSŐ FORGATÁS (rotatio externa, interna)"
        ]
      },
      {
        "heading": "CSÍPŐÍZÜLET DEGENERÁCIÓJA",
        "paragraphs": [
          "A csípőízület kevésbé érzékeny sportsérülésekre. A hosszas túlerőltetés azonban az ízület elfajulásához (DEGENERÁCIÓ: porc-, majd csontpusztulás) vezet.",
          "DEGENERÁCIÓ TÜNETEI: mozgásra jelentkező, majd nyugalmi fájdalom mozgáskorlátozottság.",
          "DEGENERÁCIÓ MEGELŐZÉSE:"
        ],
        "bullets": [
          "STRUKTÚRA HELYREÁLLÍTÁSA",
          "bemelegítés!",
          "túlerőltetés kerülése",
          "fájdalom esetén: pihentetés, orvoshoz menni"
        ]
      },
      {
        "heading": "TÉRDÍZÜLET (ARTICULATIO GENUS)",
        "paragraphs": [
          "A könyök mellett a legösszetettebb és a sportolóknál a legsérülékenyebb ízület. A combcsont és a sípcsont közötti kapcsolatként jön létre, a térdkalács is szerepet játszik az ízület kialakításában.",
          "A combcsont condylusai (ízületi fej) domborúak, amíg a sípcsont condylusai (íz vápa) laposak. megoldás: KÜLSŐ ÉS BELSŐ PORCSARLÓK (MEDIALIS és LATERALIS MENISCUSOK)!",
          "A meniscusok mobilisak, rugalmasan amortizálódnak (NAGY REGENERÁCIÓ)"
        ]
      },
      {
        "heading": "TÉRDÍZÜLET-ELÜLSŐ KERESZTSZALAG",
        "paragraphs": [
          "SZAKADÁS TOVÁBBI STABILIZÁLÓ RENDSZEREK:"
        ],
        "bullets": [
          "belső keresztszalagok: elülső keresztszalag(finom mozgások) és hátulsó keresztszalag (stabilizál)",
          "külső oldalszalagok: lig. collaterale laterale és mediale (az abductiot gátolja)"
        ]
      },
      {
        "heading": "TÉRDÍZÜLET- KERESZTSZALAG",
        "paragraphs": [
          "Sérülés tünetei (teljesség igénye nélkül és ezek másra is utalhatnak!):"
        ],
        "bullets": [
          "Fájdalom (de nem mindig van)",
          "Duzzanat",
          "Blokád- nem tudja teljesen kinyújtani és behajlítani a térdét",
          "Instabilitás- térd hátrahajlás érzet, olyan irányba menne ahol semmi dolga, oldalra is kimozdulhat",
          "Pivot-shift jelenség – bizonyos mozdulatoknál a sípcsont hirtelen ki- vagy befelé fordul (ez elülső keresztszalag szakadás esetén tünet) Testünk két leghosszabb csontja- a comb –és sípcsont között kell moderálnia mozgást. A térdre nehezedik szinte a teljes test súlya- erre a pár négyzetcentire. A stabilitást itt a szalagok és inak biztosítják. (mozgása-0°-140°) Keresztszalag pótlása: egy nélkülözhető ínnal a combból. Ettől függetlenül lesz artrózis. Ugyanis még az originális keresztszalag tartalmazott egy ún. nyújtási receptort, ami a lábizomzathoz kapcsolódik. Ha túl nagy nyomás éri a keresztszalagot akkor az izom a gerincvelőn keresztül kapott infó által megfeszül, hogy tehermentesítse a keresztszalagot. Az új, beépített szalagon ez a ideg nem nő vissza.! PREVENTÍV MOZGÁS!"
        ]
      },
      {
        "heading": "A térdízület sport szempontjából a legsérülékenyebb ízület.",
        "paragraphs": [
          "OSTEOARTHRITIS (végállapot): a porc pusztul, a csont szabálytalanul túlnövekszik.",
          "MEGELŐZÉS: STRUKTÚRA HELYREÁLLÍTÁSA!"
        ],
        "bullets": [
          "bemelegítés! TÉRD fájdalom:",
          "túlerőltetés kerülése",
          "arthritis (ízületi gyulladás),",
          "fájdalom esetén: pihentetés, orvos! • bursitis (nyáktömlő Fájdalom térd FELETT quadriceps ín húzódás fájdalom egyik OLDALON arthritis (ízületi gyulladás) meniscus sérülés ligamentum collaterale rándulás (DISTORSIO) vagy szakadás (RUPTURA) • • • • gyulladás), patella porcpuhulás, sérülés TÉRDHAJLATBAN fáj (hátul):",
          "Baker cysta (letokolt folyadékgyülem)",
          "arthritis (ízületi gyulladás) Ha térd ALATT fáj Schlatter-Osgood betegség: gyerekekben, kamaszokban sok futástól, főként betonon"
        ]
      },
      {
        "heading": "A TÉRDÍZÜLET MOZGÁSAI",
        "paragraphs": [
          "HAJLÍTÁS-FESZÍTÉS (felxio-extensio) BEFELÉ ÉS KIFELÉ FOGATÁS (Rotatio externa, interna) A hiperextensioval (túlfeszítéssel) szemben az oldal-és keresztszalagok gátolnak Akkor a legkifejezettebb, ha a térd 90°-ban hajlítva van"
        ]
      },
      {
        "heading": "LÁBSZÁR (CRUS), BOKAÍZÜLET",
        "paragraphs": [
          "ANTERIOR POSTERIOR Bokaízületet tartó erős szalagrendszer: Legerősebb szalag-belső boka• Delta szalag (háromszög alakú) Külső bokaszalagok"
        ],
        "bullets": [
          "Elülső szárkapocs-ugrócsonti szalag",
          "Szárkapocs-Sarokcsonti szalag",
          "Hátulsó szárkapocs-ugrócsonti szalag Ugrócsont (Talus) Bokaízület (Felső ugróízület; Articulatio talocruralis)"
        ]
      },
      {
        "heading": "A lábszár a lábfejhez a bokánál csatlakozik, amely két ízületből áll:",
        "paragraphs": [],
        "bullets": [
          "1. felső ugróízület – sípcsont+szárkapocscsont+ugrócsont (ARTICULATIO TALOCRURALIS)",
          "2. alsó ugróízület –ugrócsont+sarokcsont+3 lábtőcsont között (ugró-sarok-sajkacsontok) – (ARTICULATIO TALOCALCANEONAVICULARIS) A BOKA MOZGÁSAI FELSŐ UGRÓÍZÜLETBEN FLEXIO-EXTENSIO szinonímája PLANTARIS-DORSALIS FLEXIO (talp-lábhát irányú hajlítás) Sarokcsont ALSÓ UGRÓÍZÜLETBEN EVERZIÓ-INVERZIÓ (kifelé-befelé távolítás-csavarás és közelítéscsavarás)"
        ]
      },
      {
        "heading": "A felső ugróízület (boka ízület) alkotásában a talus (ugrócsont)",
        "paragraphs": [
          "és a lábszárcsontok (síp-és szárkapocscsont) végei által alkotott bokavilla vesz részt. Ebben az ízületben jön létre a láb hajlítófeszítő mozgása (latinul: plantarflexio-dorsalflexio, hétköznapi használatban spicc-pipa). Ez a mozgás elengedhetetlen a járáshoz és a futáshoz, talpgördítéshez.",
          "Az ugrócsont (talus) alatt van a sarokcsont (calcaneus), ezek együtt alkotják az alsó ugróízületet. Itt jön létre az a komplex mozgás, amit leginkább kifelé-befelé forgatásként írunk le hétköznapi szóhasználatban (latinul: everzió-inverzió, angolul pedig pronáció-szupináció)."
        ]
      },
      {
        "heading": "PES (lábfej)",
        "paragraphs": [
          "A lábfej – kézfejhez hasonlóan - összetett csont és ízületi rendszer.",
          "Mindkettőt szalagok, inak, fasciák és ínhüvelyek erısítenek, illetve mozgatnak.",
          "TARSUS (lábtőcsontok) 4 proximalis NEM sorban! 4 distalis csont sorban METATARSUS 5 lábközépcsont/láb I-V ujj CARPUS (kéztő) 4 proximalis csont sorban 4 distalis csont sorban METACARPUS 5 kézközépcsont/kéz I-V ujj OSSA DIGITORUM (phalanxes, ujjperc csontok) 2 csont = hüvelykujj (I ujj) 3 csont/ujj = II-V ujj PALMARIS (tenyéri) DORSALIS (lábháti) OSSA DIGITORUM (phalanxes, ujjperc csontok) 2 csont = öregujj (I ujj) 3 csont/ujj = II-V ujj A lábfejnek DINAMIKUS és STATIKUS feladata van.",
          "A dinamikus feladat teljesítése a boka ízületi mozgásain át érvényesül. A láb statikus funkcióját a lábszár és lábfej csont-, ízületi-, izom- és szalagrendszerén keresztül látja el.",
          "A lábfej 3 ponton támaszkodik a talajra. APONEUROSIS PLANTARIS Hosszanti boltozat (zöld vonal mentén) Haránt boltozat (sárga vonal mentén) A kézfej tenyéri részéhez hasonlóan a lábfej talpi részét is aponeurosis (plantáris fascia) védi."
        ]
      },
      {
        "heading": "IRODALMI HÁTTÉR",
        "paragraphs": [],
        "bullets": [
          "Dr. Miltényi Márta – Sportmozgások anatómiai alapjai I, II.",
          "Csoknya Mária –Wilhelm Márta – A sportmozgások biológiai alapjai I.",
          "Tudástár – Az emebri test",
          "Dr. Osváth Péter – Sportegészségügyi ismeretek"
        ]
      }
    ]
  },
  {
    "id": "ana-ch-9",
    "subjectId": "anatomia",
    "order": 9,
    "title": "Előadás II/1. – Ideg- és hormonrendszer (2020)",
    "subtitle": "63 téma · ~27 perc",
    "readMinutes": 27,
    "sections": [
      {
        "heading": "SZABÁLYOZÓ SZERVRENDSZEREKIDEGRENDSZER",
        "paragraphs": [
          "A szervezet szervrendszerei önálló működéssel rendelkeznek, azonban nem egymástól függetlenül. A különböző szervek egymás működését kiegészítve dolgoznak, mely összetett feladatrendszert precízen össze kell hangolni.",
          "Testünkben erre a koordináló feladatra két szabályozó-szervrendszer szakosodott."
        ],
        "bullets": [
          "1. IDEGRENDSZER: Elektromos tevékenysége által gyors szabályozási, beavatkozási lehetőséget nyújt a többi rendszer működésébe.",
          "2. HORMONÁLIS RENDSZER: Kémia úton, szabályozó molekulák (hormonok) segítségével működik. A két rendszer egymást kiegészítve, egymásra is hatva tevékenykedik, így egy összetett, úgynevezett NEUROENDOKRIN rendszert alkot. A kifejezés „neuro” tagja az idegrendszert, az „endokrin” pedig a belső elválasztású mirigyrendszert (hormonális szabályozó rendszer) jelenti."
        ]
      },
      {
        "heading": "IDEGRENDSZER, IDEGSZÖVET",
        "paragraphs": [
          "Az idegrendszer alapszövete: IDEGSZÖVET Az idegszövet speciális tulajdonságokkal rendelkezik:"
        ],
        "bullets": [
          "1. INGERELHETŐ-a környezet fizikai,biológiai és kémiai ingereire képes reagálni",
          "2. INGERT KÉPES VEZETNI- a felvett ingert ingerület formájában feldolgozza és továbbvezeti Az idegszövet szerkezeti alapegysége: IDEGSEJT (NEURON) Az idegszövet anatómiai, fejlődéstani szerkezete, működési egysége az idegsejt azaz neuron. A neuron egy mósodult egymagvú sejt, melyet összefüggő egységes sejtmembrán határol. A neuron részei:",
          "1. Idegsejttest-az idegsejt anyagcsere központja.",
          "2. Nyúlványok-rövid citoplazma azaz dendrit illetve hosszú tengelyfonal azaz axon.",
          "3. Végkészülék-ingerület átvivő anyagot tartalmaz (pl.: acetilkolinAch-izomműködés; noradrenalin-NA)"
        ]
      },
      {
        "heading": "IDEGSEJT FELÉPÍTÉSE",
        "paragraphs": [
          "AXON-tengelyfonal Feladata: ingerület vezetés,továbbítás DENDRIT Feladata: ingerek felvétele"
        ]
      },
      {
        "heading": "IDEGRENDSZER, IDEGSZÖVET",
        "paragraphs": [
          "Idegsejttest:"
        ],
        "bullets": [
          "A neuron sejtmagját és a körülötte lévő sejtplazmát tartalmazza. Az idegsejteket kitöltő citoplazma állandó áramlásban van a sejttest felől a nyúlványaink vége felé-ez az áramlás biztosítja a nyúlványok anyagcseréjét.",
          "Az idegsejtek tömege alkotja a központi idegrendszer szürkeállományát.",
          "Jellemzője, hogy az érett idegsejt szaporodásra képtelen. Az elpusztult idegsejt működését új nem pótolhatja, legfeljebb a kiesett idegsejtek működését átvehetik a megmaradt sejtek. Az emberi idegsejtek egyidősek a tulajdonosukkal, kicserélődésükre, újraképződésükre nincs lehetőség. Neuroplaszticitás: Az agy azon tulajdonsága, amely lehetővé teszi, hogy bizonyos eseményekre és szellemi tapasztalatokra válaszul megváltoztassa önmaga szerkezetét és működését. Közel 400 éve az a nézet áll fent hogy az agy képtelen a változásra. Egy gépként tekintettek rá, egy „hardverként.” Úgy tartották, hogy az öregedés során a hardverben végbemenő változás a használat okozta leépülés. Használat során elkopik, működésképtelenné válik. Ezért pl. feleslegesnek tartották az öregekkel való munkát. Oka: „őssejthiány”- amíg más szervek pótolhatóak, addig a idegsejtnél nem találtak erre lehetőséget. Neuroplaszticitás: Az agy „gyógyulását” nem tartották lehetségesnek, kezelések zömében olyan gyógyszereket használtak, amely az agy kémia egyensúlyának visszaállítására törekedtek. Azonban ez csak tüneti kezelés volt- gyógyszer leállításával minden újra hanyatlani kezdett. Az agy kifinomult – az agy sejtjei képesek egymással folyamatosan kapcsolatban lenni, elektromos kapcsolatot tartani egymással, új kapcsolatokat létrehozni és régieket megújítani. Tény hogy nem képesek olyan szinten regenerálódni, mint más szervek, de teljesen más képességek jöttek elő, amivel van esély bármilyen szintű pozitív változásra. Neuroplaszticitás: A „gyógyító” tevékenységek zöme valamiféle energiát- fényt, hangokat, rezgéseket, elektromosságot vagy mozgást alkalmaz. Az energia eme formái olyan természetes, nem invazív jellegű útvonalakat nyitnak meg az agyban, amelyek az érzékeinken és a testünkön át az agyba jutva felébresztik annak gyógyító rendszereit. „MINDEN BENNÜNK VAN” Az érzékszervek mindegyike az energia környezetünkben előforduló számos formájának egyikét fordítja le az agy működésének alapját képező elektromos jelzésekké. Ide tartozik (a teljesség igénye nélkül): zeneterápia, rezgésterápia (hangtál, gong stb)., mozgásterápia (Alexander technika, Feldenkrais módszer, mozgáskombinációk tanulása -pl. koreográfia, funkcionális mozgásminták tanulása). Az idegsejtek nyúlványai: Dendrit:",
          "Felépítése azonos a sejttest felépítésével, számuk a felnőttkor eléréséig növekszik (idegi kapcsolatok növekedése).",
          "Feladata az ingerek felévétele illetve átvitele.",
          "Az idegsejt károsodásával számuk csökken. Axon-tengelyfonal:",
          "Nagysága 1-2 mm-től egészen 1,4 m-ig megnőhet.",
          "Feladata az idegsejtből kifelé irányuló ingerület vezetés és továbbadás.",
          "Ismeretes a perifériáról központ felé haladó érző, illetve a központból periféria felé haladó motoros vezetés.",
          "Legtöbb idegrostot hüvely veszi körül (Myelin hüvely!!- szigetelés, védelem, táplálás-omega3 zsírsavak, koleszterin!!) Myelin hüvely felépítése:",
          "Zsír- ez szigeteli (omega 3 zsírsavak bevitele fontos)",
          "Fehérje (pár %)",
          "Koleszterin (kb. 8%)- az idegvezető képességért felelős, valamint a sejtmembrán elektromos (más néven Piezzo-elektromos) vezetőképességért. SM –Sclerosis Multiplex Tengelyfonal (axon) végződései-végkészülékek: A végtalpacskákban számos, apró méretű hólyagocska van. Ezekben a hólyagocskák ingerület átvivő anyagot tartalmaznak-neurotranszmitter anyagok (pl.: acetilkolin-Ach-izomműködésnél). A végkészülékek sok mitokondriumot is tartalmaznak."
        ]
      },
      {
        "heading": "INGERÜLET HALADÁSA",
        "paragraphs": [
          "Az ingerület kétféle módon haladhat az idegsejten:"
        ],
        "bullets": [
          "1. Az ingerület az idegsejtből indul ki (CENTRIFUGÁLIS NEURON)",
          "2. Az ingerület az idegsejt felé halad (CENTRIPETÁLIS NEURON)"
        ]
      },
      {
        "heading": "IDEGVÉGZŐDÉSEK TÍPUSAI-EGYIRÁNYÚ",
        "paragraphs": [
          "A tengelyfonal végfácskája egy másik idegsejten végződik -azaz két idegsejt között jön létre kapcsolat. (EGYIRÁNYÚ) A végfácska végződhet a másik idegsejt: -faágszerű plazmanyúlványán (dendrit) -sejttestjén -tengelyfonalán (axon)"
        ]
      },
      {
        "heading": "IDEGVÉGZŐDÉSEK TÍPUSAI",
        "paragraphs": [
          "A tengelyfonal végfácskája idegrendszeren kívüli szöveten vagy szerveken végződik.",
          "RECEPTOR IDEGVÉGZŐDÉS Inger FELVÉTELÉRE képes Pl: Bőrreceptorok Pl.:Hideg, meleg, fájdalom érzet Izom-és ínreceptorok Izomorsó, Ínorsó EFFEKTOR IDEGVÉGZŐDÉS Inger LEADÁSÁRA képes"
        ],
        "bullets": [
          "Mozgató idegvégződés ideg-izomsejt kapcsolat",
          "Elválasztó idegvégződés ideg-mirigysejt kapcsolat"
        ]
      },
      {
        "heading": "AZ IDEGRENDSZER FELÉPÍTÉSE",
        "paragraphs": [
          "Funkciója szerint az idegrendszer két részre osztható VEGETATÍV IDEGRENDSZER SZOMATIKUS IDEGRENDSZER • • • Akaratunktól függő működés Elsősorban a mozgató szervrendszer működését irányítja Biztosítja a külvilággal való kapcsolatot Zsigerek működését hangolja össze.",
          "I. Működése szempontjából további két részre bontható: 1.",
          "I. Anatómia szempontból további két részre bontható: 1. • • 2. • • Központi rész: Agyvelő Gerincelő Környéki rész: Gerincvelőből kilépő 31 pár gerincvelői ideg Agyvelőből kilépő 12 pár agyideg 2.",
          "Szimpatikus idegrendszer Olyan feltételeket teremt, hogy a szervezet fokozott teljesítményre képes Paraszimpatikus idegrendszer A fokozott működés során kimerült szövetek helyreállítását, újraépítését, anyagveszteségek pótlását segítik elő.",
          "II. Anatómia szempontból a vegetatív idegrenszer is felbontható központi és környéki részre."
        ]
      },
      {
        "heading": "SZOMATIKUS IDEGRENDSZER",
        "paragraphs": [
          "A központi rész csontos védelemben, a koponyaüregben és a gerinccsatornában helyezkedik el.",
          "A környéki idegrendszer a testet behálózó idegrostok és idegdúcok sokaságából épül fel."
        ]
      },
      {
        "heading": "KÖZPONTI IDEGRENDSZER",
        "paragraphs": [
          "A központi idegrendszer legfontosabb feladata a külvilágból és a szervezetből érkező információk észlelése, feldolgozása és a megfelelő válaszreakciók kiváltása, szabályozása. Ezek elsősorban a sima-, és harántcsíkolt izmokon illetve a hormonrendszeren keresztül érvényesülnek. Végső soron a központi idegrendszer felelős a szervezet belső egyensúlyi állapotának az ún. homeosztázisának fenntartásáért, valamint a külvilághoz való alkalmazkodásért."
        ]
      },
      {
        "heading": "KÖZPONTI IDEGRENDSZER-AGY",
        "paragraphs": [
          "(CEREBRUM) AGY: A gondolatok, szinte valamennyi mozdulat iránytó központja, az érzelmek és érzések központja. (Ez kutatásokkal is bizonyított hogy a mozgást kivéve NEM IGAZ!) Egyformán felelős a tudatos és tudattalan cselekvésért.",
          "Felnőtt ember agyának súlya kb. 1200-1500 gramm. /Működéséhez szükséges tápanyagok: víz, cukor, oxigén) Négy fő részre tagolódik:"
        ],
        "bullets": [
          "1. Nagyagy (cerebrum)",
          "2. Agytörzs (truncus cerebri)",
          "3. Köztiagy (diencephalon)",
          "4. Kisagy (Cerebellum) Az agytörzs és a köztiagy köti össze a gerincvelőt, a hátsó koponyaűrben elhelyezkedő kisagyat és a nagyagyféltekéket. Az agytörzs részei az agyat a gerincvelővel összekötő nyúltagy, a híd és középagy. (CEREBRUM) Az agy védelmét a csontos agykoponya és három agyhártya biztosítja, alább:",
          "1. Külső kemény agyhártya",
          "2. Középső pókhálóhártya",
          "3. Belső lágy agyhártya A rugalmas védelmet a hártyák közötti agyfolyadék (liquor cerebrospinalis) biztosítja."
        ]
      },
      {
        "heading": "AGYVELŐ RÉSZEI (FEJLŐDÉSTANI",
        "paragraphs": [
          "OSZTÁLYOZÁS) UTÓAGY: NYÚLTVELŐ: • • • • Szívműködés, vérnyomás, légzés szabályozási központja A nyelés, tüsszentés és köhögés reflexközpontja Az idegek útvonalainak keresztezési helye A 12 pár agyidegnek és a nyak, a mellkasi, hasi szervek érző és mozgatóidegeinek központja HÍD: A nyúltvelő folytatása, kb. 3 cm hosszú • Belőle ered az agyidegek egyharmad része • Agy” éberségét” őrző terület - alvás-ébrenlét szabályozása • „Riasztás” feladata KISAGY: Az agyvelő tarkólebenye alatt helyezkedik el. • Mozgások összerendezése, harmonikussá tétele (sportmozgások, tánc) • Belső fül szerveivel szabályozza a testtartást (pl. forgó mozgás-szédülés) • Bonyolult mozgások megtanulása (pl. koreográfiák, autóvezetés) OSZTÁLYOZÁS) KÖZÉPAGY: A híd felett az agytörzs utolsó szakaszán fekszik. • SUBSTANTIA NIGRA (fekete mag)- a dopamin nevű neurotranszmitter anyag termelődésének a helye. Ez az anyag az izommerevség (rigor) és a remegés (tremor) elhárításában játszik szerepet (Parkinson kór- vér-agy gát).",
          "ELŐAGY: NAGYAGY Két féltekéből áll (jobb és bal) és további lebenyekre osztható.",
          "HOMLOKLEBENY: • Akaratlagos mozgások kérgi központja • A „tekintőközpont” amely a két szem együttmozgását irányítja • Beszéd motoros központja • Intellektuális működés pl.: magatartások-homloklebeny sérülés FALI LEBENY: • Érzőközpont • Általános és hőérző pálya végződése, emlékképek tárolása • Olvasásközpont, ami az írás emlékképeit tárolja OSZTÁLYOZÁS) ELŐAGY: NAGYAGY (folytatás) Két féltekéből áll (jobb és bal) és további lebenyekre osztható.",
          "NYAKSZIRTI LEBENY: • A látókéreg: látópálya végződése • Látási emlékképek tárolása HALÁNTÉKLEBENY: • Hallás kérgi központja • Hallás emlékképeit tárolja • Szenzoros beszédközpont: emlékképeket tárolja a beszéd megértésével kapcsolatos KÖZTIAGY: • • Szaglópálya Limbikus rendszer:emberi indulatok, ösztönkésztetések székhelye OSZTÁLYOZÁS) KÖZTIAGY (Folytatás): Két fontos képlete: THALAMUS: • Fontos érzéközpont: a fájdalom és hőérzetet vivő ingerületek áthaladási területe, melyeket befolyásolni képes (egyénre szabott – vki mindig fázik, fájdalomköszöb.) HYPOTHALAMUS: • A szervezet alapvető regulációs rendszere • A hőmérséklet és a folyadékháztartás fenntartásáért felelős • Agyfüggelék (hypophysis) közvetítésével a növekedés és a szexuális viselkedést befolyásoló hormonok felszabadulását irányítja • A stressz által kiváltott támadási vagy menekülési reakciók beindítása JOBB ÉS BAL AGYFÉLTEKE MŰKÖDÉSE!"
        ]
      },
      {
        "heading": "KÖZPONTI IDEGRENDSZER",
        "paragraphs": [
          "GERINCVELŐ: jellemzője a szelvényezettség. A nyakszirtcsonttól a csigolyák által létrehozott gerinccsatornában húzódik lefelé, férfiben az I. ágyéki csigolya alsó, nőkben az II. ágyáki csigolya középső részéig.",
          "A gerinchez hasonlóan külön részekre tagolódnak:"
        ],
        "bullets": [
          "Nyaki szakasz-8 pár",
          "Mellkasi szakasz-12 pár",
          "Ágyéki szakasz-5 pár",
          "Keresztcsonti szakasz-5 pár",
          "Farokcsonti szakasz-1 pár"
        ]
      },
      {
        "heading": "GERINCVELŐ (MEDULLA SPINALIS)",
        "paragraphs": [
          "GERINCVELŐ: Központi idegrendszer része és csontburok veszi körül-a nyaki és a törzsi részen a csigolyaívek alkotnak gerincsatornát, mely védi a benne futó gerincvelőt.",
          "Ahogy a gerincszakasz a gerinvelő is szakaszokra tagolható, minden egyes szakaszból jobbra-és balra egy-egy gerinvelőideg ágazik el.",
          "Gerincvelő szerkezete:"
        ],
        "bullets": [
          "Idegsejtekből álló, belül elhelyezkedő szürkeállomány",
          "Idegrostokból álló, kívül található fehérállomány A szürke állomány szarvakra tagolódik.",
          "Hátsó szarv: érző neuronokat tartalmaz",
          "Oldalsó szarv: vegetatív sejteket szervezetből érkező infó – éhség, fáradtság)",
          "Elülső szarv: mozgató neuronokat tartalmaz A fehérállomány kötegekben folytatódik tovább (pályák):",
          "Hátsó köteg: felszálló (afferens) érző pályák",
          "Oldalsó köteg: érző (felszálló és mozgató (leszálló) rostok egyaránt megtalálhatóak",
          "Elülső köteg: mozgató (leszálló vagy efferens) pályák haladnak benne. Gerincvelő működése: A feltétlen reflex működés központja. Feltétlen reflex az a tevékenység, amely valamely ingerre a központi idegrendszer útján minden esetben bekövetkezik és ugyanazt a választ adja. A gerincvelő működését 3 reflexcsoport jellemzi:",
          "1. IZOM EREDETŰ- saját reflex, proprioceptív reflex (ha az inger felvétel és leadás ugyanazon izomban játszódik- izomreflex, ínreflex)",
          "2. BŐR EREDETŰ, KÜLSŐ REFLEX ( ha a receptor és az izom nem ugyanaz – védekezés, támadás pl. talpreflex-belelépek egy szögbe)",
          "3. ZSIGERI VAGY VEGETATÍV REFLEX-zsigerekből jövő inger feldolgozásahasizom kontrakció-défense musculaire- vakbélgyulladás, belső vérzés stb.; férfi nemi szervek működése-erekció, ejakuláció) A gerincvelő elülső szarvában helyezkednek el a motoros sejtek azaz a mozgató neuronok, melyek idegnyúlványa az elülső gyökéren lép ki a gerincvelőből és ez adja a gerincvelői idegek motoros rostjait. Ezek a rostok a gerincvelői idegekből az izmokhoz húzódnak, beidegezve a harántcsíkolt izmok rostjait-ezért nevezzük őket szomatomotoros sejteknek."
        ]
      },
      {
        "heading": "AZ IDEGRENSZER MŰKÖDÉSE",
        "paragraphs": [
          "Az idegrendszer működése négy alapvető funkció köré csoportosítható:"
        ],
        "bullets": [
          "1. Mozgatás",
          "2. Érzékelés",
          "3. Vegetatív szabályozás",
          "4. Magasabb rendű idegi tevékenységek"
        ]
      },
      {
        "heading": "ÉRZÉKELÉS",
        "paragraphs": [
          "Az idegrendszer speciális, érzékelésre szakosodott sejtjeivel képes felfogni a külvilágból érkező, vagy a szervezeten belül ható ingereket. Ezeket a sejteket receptoroknak nevezzük.",
          "A receptorok által detektált információk segítségével képes szervezetünk a változó környezethet alkalmazkodni.",
          "Az érzékelési folyamatok csak részben tudatosulnak, többségük nem eredményez tudatos érzeteket, ettől függetlenül a szervezet reagál rá, felhasználja adaptációs feladatainak végrehajtásához (pl.: a vérnyomás szabályozása).",
          "Azok az érzetek, melyek tudatossá válnak, mind az agykéreg területén zajló folyamatok eredményei, hiszen a szándékos, akaratlagos tevékenységek irányító területe az agykéreg.",
          "Csak azok az ingerek érzékelhetőek szervezetünk számára, melyekre vonatokozóan speciális receptorokkal rendelkezünk.",
          "Ezek a nyomásra, rezgésekre érzékeny mechanoreceptorok (pl.: tapintás, vérnyomás érzékelés, hallás), a különböző molekulák kémiai anyagok jelenlétére érzékeny kemoreceptorok (pl.: ízérzékelés, szaglás), a fényre érzékeny fotoreceptorok (látás), a hőre érzékeny termoreceptorok (bőr), vagy a különleges fájdalomérző receptorok (nociceptorok)."
        ]
      },
      {
        "heading": "VEGETATÍV SZABÁLYOZÁS",
        "paragraphs": [
          "A belső szervek működéseinek irányítása, összehangolása a vegetatív idegrendszer feladata.",
          "Ez akartunktól független, automatikus szabályozási folyamatokat jelent, melyek az aktuális élethelyzetnek, élettani igényeknek megfelelően állandóan változnak életünk során.",
          "Hatásukat tekintve két jól elkülöníthető részre oszthatók, a paraszimpatikus idegrendszer és a szimpatikus idegrendszer területeire.",
          "Előbbi működése nyugalmi helyzetben, míg utóbbié aktivitás során dominál. Hatásaik a különböző szervekre többségében egymással ellentétes jellegűek, bár nem teljesen tükörképei egymásnak. A két rendszer egész életünkben folyamatosan, párhuzamosan működik, de az arányok különböznek, ezért beszélhetünk működési dominanciáról és sosem kizárólagosságról.",
          "A szimpatikus idegrendszer működése aktivitás során nyer teret, mely lehet fizikai, érzelmi de akár mentális értelemben vett aktvitás is. Ilyen helyzet a sportolás, edzés is. A versenyszituáció komplex helyzet, hiszen ilyenkor a fizikai megterhelés mellett érzelmi hatások is jelentősen érvényesülnek. A szimpatikus hatások a paraszimpatikus idegrendszerével ellentétes értelműek. Fokozódik a szívműködés, a légzési funkció valamint az izomzat vérellátása, tónusa is. Az érzékszervek működése „kifinomul” és az aktivitáshoz szükséges energiaszolgáltató anyagcsere-folyamatok erősödnek fel. A belső szervek vérellátása csökken, működésük háttérbe szorul.",
          "Nyugalomban a paraszimpatikus idegrendszeri hatások érvényesülnek.",
          "Ilyenkor a szervezetben a pihenési, épülési, regenerációs folyamatok túlsúlya zajlik, így a szervek működési aktivitása is ennek függvényében figyelhető meg. A belső szervek (máj, vese, gyomor, bélrendszer) erőteljesebb működést produkálnak, a kiválasztó folyamatok erősödnek. Nyugalomban az építő (anabolikus) anyagcsere-folyamatok felerősödnek, ilyenkor történik meg sportolókban az edzésekre mint ingerekre adott válasz, a fejlődés. A testen belüli véreloszlás megváltozik. A belső szervek több vért kapnak, a feléjük irányuló vérerek kitágulása révén, míg az aktív élethelyzetekben erőteljesebben működő szervek (szív, tüdő, izomzat) vérellátása csökken. Ennek következményeként, ezen szervek működése háttérbe szorul ilyenkor, aminek jól mérhető jelei a csökkenő pulzusszám, vagy légzésszám, légzési mélység. A paraszimpatikus idegrendszer az érzékszervek működésére tompítólag hat, így ilyenkor gyengült érzékelési folyamatokkal számolhatunk.",
          "Életünk során az lenne a legegészségesebb működés, ha a nap jelentős részében (főként éjszaka) paraszimpatikus idegrendszeri hatás alatt állnánk, amikor az épülés, pihenés, regeneráció tökéletesen megtörténhet szervezetünkben, de az aktivitás során bekövetkező szimpatikus hatások is jelen lennének. Ha ezek az „izgalmi” helyzetek kontrolláltan, kiszámíthatóan történnek (pl.: rendszeres edzések által), akkor a stressz okozta káros, pusztító hatások nem érvényesülhetnének. A baj akkor van, ha az izgalmi helyzetek negatív élményt jelentenek, és túlságosan gyakran fordulnak elő, sokáig tartanak, valamint ha a pihenés rovására történnek meg életünkben. Az eseménymentes, nyugodt, inaktív életvitel (fekvő, lustálkodó, semmittevő élet) ugyanolyan rossz egészségügyi szempontból, mint az állandó izgalomban, aktivitásban telő életforma (túlhajszolt menedzserek vagy akár túledzett sportolók). A pihenés, és aktivitás megfelelő aránya és ritmusa életünkben az egészséges szervi funkciók alapját képezi. E két egymással ellentétes működés adja meg szervezetünknek a megfelelő ingereket fejlődéséhez, tökéletes állapotának fenntartásához (aktivitás), ugyanakkor az erre adott válasz a fejlődés, regeneráció lehetőségéhez is (pihenés, nyugalmi élethelyzet). /Pohár víz tartása- hasonlat- stressz összeadódás/."
        ]
      },
      {
        "heading": "A MOZGÁS AKTÍV SZERVRENDSZEREÁLTALÁNOS IZOMTAN",
        "paragraphs": [
          "Az emberi test vázizomzata a mozgás aktív szervrendszerejól elkülöníthető tagokból, IZMOKBÓL áll.",
          "Működésüket az idegrendszer irányítja és hangolja össze."
        ]
      },
      {
        "heading": "ALAPFOGALMAK-IZOMSZÖVET",
        "paragraphs": [
          "ZSIGERI IZOMZAT-SIMAIZOM:"
        ],
        "bullets": [
          "egy sejtben egy mag található,",
          "valamennyi zsigerünket mozgatja-nincs harántcsíkolat,",
          "vegetatív idegrendszer idegzi be SZÍVIZOM:",
          "egy sejtben egy mag, csak a szívben",
          "található, van harántcsíkolat,",
          "vegetatív idegrendszer idegzi be VÁZIZOMZAT: akaratlagos működés harántcsíkolt izom:",
          "egy sejtben több mag",
          "valamennyi vázizmot mozgatja",
          "van harántcsíkolat"
        ]
      },
      {
        "heading": "HARÁNTCSÍKOLT IZOMSZÖVET",
        "paragraphs": [
          "Vázizmainkat harántcsíkolt izomszövet építi fel. Egysége az IZOMROST, amely több száz sejtmagot tartalmazó, egységes sejthártyával határolt képződmény.",
          "A sejthártya neve-SARCOLEMMA. Az izomrost több magvú óriássejtnek tekinthető (azaz az izomsejt kifejezés azonos az izomrost kifejezéssel). Sejtmagjai közvetlenül a sejthártya alatt foglalnak helyet.",
          "Az izomrostok plazmájában,-melynek neve SARCOPLAZMA-sejtmagon kívül mitokondriumok is találhatóak, valamint két speciális alkotórész:"
        ],
        "bullets": [
          "Myofibrillumok",
          "Csőszerű membrán rendszer-feladata a rost beljesében az ingerület vezetés és és a myofibrillum csoportok összehúzódásának koordinációja."
        ]
      },
      {
        "heading": "VÁZIZOM FELÉPÍTÉSE, MŰKÖDÉSE",
        "paragraphs": [
          "Vázizmainkat harántcsíkolt izomszövet építi fel-ennek egysége: IZOMROST MYOFIBRILLUMOK: az izomsejt kontraktilis eleme.",
          "A myofibrillum funkcionális alapegysége a SARCOMER (SZARKOMER).",
          "A miofibrillumok az izom kontraktilis elemei, melyekből több száz vagy akár több ezer alkot egyetlen izmot.",
          "A szarkomert két fehérjeszál, az AKTIN és a MIOZIN alkotja, amelyek az izomösszehúzódásért felelősek."
        ]
      },
      {
        "heading": "A VÁZIZOM MŰKÖDÉSE",
        "paragraphs": [
          "MYOFIBRILLUM: az izomösszehúzódás molekuláris egysége. Elektromikroszkóppal kétféle rostocskát találunk:"
        ],
        "bullets": [
          "Vékonyabb, I-csík-anyaga-Aktin",
          "Vastagabb, A csík-anyaga-Myosin /I-ISOTROP-fényt jobban elnyelő A-ANISOTROP-fényt jobban áteresztő -ebből adódik a „harántcsíkoltság”/ AKTIN MIOZIN AKTIN filamentum felépítése: Az aktin filamentumra tropomiozinok csavarodnak végükön troponinnal. A troponin és a tropomiozin az aktinhoz kapcsolódó fehérjék. Relaxált állapotban a troponin-tropomiozin komplex elfedi az aktinon a miozin kötőhelyet. Ingerület esetén, Ca2+ hatására, a komplex elmozdul a kötőhelyről. MIOZIN filamentum felépítése: A miozin vastag filamentum csuklószerően kapcsolódó gömbbel az egyik végén."
        ]
      },
      {
        "heading": "AKCIÓS POTELNCIÁL, KERESZTHÍDELMÉLET",
        "paragraphs": [
          "Az élő idegszövet sejtjei (és egyéb szövetek sejtjei), nyugalmi állapotukban (ha nem éri őket inger) elektromos feszültséget tartanak fenn a sejthártya két oldalán.",
          "Ennek hátterében az elektromos töltéssel rendelkező ionok speciális eloszlása áll.",
          "A sejten belül a negatív, a sejten kívül pedig a pozitív töltésű ionok vannak többségben.",
          "Ennek eredménye az elektromos feszültség. Inger hatására a töltéseloszlás megváltozik, és feszültségingadozás jön létre a sejthártya ingerelt területén.",
          "Ez a feszültségingadozás az akciós potenciál nevű esemény, mely a sejthártya mentén villámgyorsan továbbterjed. A tovaterjedő akciós potenciál maga az ingerületi folyamat.",
          "Neuromuszkuláris junkció: Az idegrendszer és izomrendszer között a kapcsolódási pont. Szinapszisok, mint olyan helyek amelyeken keresztül az idegsejtek kémiai anyagok közvetítésével összeköttetésbe kerülnek egymással, a motoros idegsejtek és izmok között is léteznek."
        ]
      },
      {
        "heading": "MOTOROS EGYSÉG-MOZGATÓ EGYSÉG",
        "paragraphs": [
          "Az akaratlagos mozdulatok (sportmozgások) eltervezése az agykéregben történik, ahonnan a mozgató információ (ingerület) a gerincvelőben, úgynevezett leszálló, mozgató idegpályákon halad.",
          "A gerincvelőben található mozgató idegsejt és az általa beidegzett izomrostok összessége alkotja a mozgató egységet (motoros egység). Egy motoneuron mindig több izomrostot lát el ingerrel. Az egy motoneuron által beidegzett izomrostok száma az adott izom által végzett mozgás finomságától függ. Minél finomabb mozgást végez egy izom, annál kevesebb izomrostot lát el egy gerincvelői mozgatósejt. (Pl.: szemmozgató izmoknál 3-4 izomrostot, míg a gerincfeszítőknél akár 100200 izomrostot is.)"
        ]
      },
      {
        "heading": "IDEG-IZOM KAPCSOLAT-INGER LEADÁS",
        "paragraphs": [
          "A vázizomzat nem önmagában, hanem a mozgató idegekkel együtt képeznek egy szerves egységet.",
          "Az ingerület hatására a kontrakció úgy alakul ki,hogy az ingerület az ideg-véglemezeken átterjed a sejthártyára (sarcolemmára), azon végigfut és átadódik a kapcsolódó izomrostoknak, melyek összehúzódnak."
        ]
      },
      {
        "heading": "REFLEX",
        "paragraphs": [
          "Az idegrendszer működésének legegyszerűbb, alapvető formáját REFLEXnek nevezzük. A REFLEXen olyan akaratunktól független idegtevékenységet értünk, amely valamilyen inger hatására következik be. Mind a központi, mind a környéki i Idegrendszer részt vesz benne.",
          "Azt az utat, melyet az idegtevékenység az ingertől a válaszjelenségig befut, REFLEXÍVnek nevezzük. Az út befutása alatt eltelt időt, REFLEXIDŐnek Nevezzük.",
          "Reflex részei:"
        ],
        "bullets": [
          "1. Felvevő szerv (receptor)",
          "2. A központ irányába szállító (afferens) idegsejt",
          "3. Egy vagy több összekötö (inter) neuron",
          "4. Elvezető (efferens) neuron",
          "5. Végrehajtó szerv (effector) idegsejt A reflexek felosztása több szempontból lehetséges:",
          "1. Receptorok-azaz ingerek helye szerint: -exteroceptív reflexek-külvilágból érkezik, akár érzékszerven keresztül (látás, hallás), vagy bőrön -interoceptív-belső környezetből, zsigerekből -proprioceptív-mozgás szerveiből-izom-, ínreceptorok, helyérzés, helyzetérzés",
          "2. Központ helye szerint – minden központi idegrendszeri állomás lehet reflexközpont -gerincvelő; nyúltvelői híd, középagyi, azaz agytörzsi; kisagyi; köztiagyi; agykérgi 3. Neuronok száma szerint -monoszinaptikus (egyetlen átkapcsolódást tartalmaz) -poliszinaptikus (több átkapcsolódást tartalmaz) 4. Reflex kialakulása szerint -feltétlen, velünk született reflex -feltételes reflex-tanulás, gyakorlás, tapasztalás útján fejlődik ki (pl, dinamikus sztereotípia)."
        ]
      },
      {
        "heading": "PROPRIOCEPTÍV RELEXEK- IZOMORSÓ,",
        "paragraphs": [
          "ÍNORSÓ Mozgásokat különböző érzékszerveinkből és különböző receptorokból érkező infók segítségével vagyunk képesek optimálisan megtervezni és végrehajtani:"
        ],
        "bullets": [
          "Hallás",
          "Látás",
          "Tapintás",
          "Egyensúlyozás szervei",
          "Testhelyzetet érzékelő receptorok Ehhez szükséges – a feldolgozás, irányítás, mozgáskorrekció, jól működő központi idegrendszer+idegpályák. Minden vázizmunkban (kivéve a nyelv és arc izmait) található izomorsó, valamint minden ínhoz tartozik ínorsó. ÍNORSÓ Feladatuk, hogy a legkisebb izom-ín hosszváltozást vagy a feszültség csökkentését/növekedését is minél pontosabban jelezzék egy-egy gerincvelőből érkező idegroston keresztül. IZOMORSÓ: A munkaizomnál vékonyabb, speciális szerkezetű harántcsíkolt izomból álló kis izomszerv, mely a munkaizmokkal párhuzamosan van beágyazva az izomba. A szervecske középső részére spirálisan csavarodik az érzőideg végrésze, mely az izomfeszülést érzékeli. ÍNORSÓ (GOLGI-ÍNORSÓ): Izom-ín átmeneteknél található, az ínrostok között. Az érzőideg ínrostokat vesz körül. Az ideg ingere az ín nyúlása. ÍNORSÓ A két „készülék” feladata hogy a bennük lévő változásokat a gerincvelőbe futó idegroston keresztül jelezzék. Az így beérkező infót az agytörzs értékeli, a biztonságos és célszerű mozgáskivitelezés, vagy épp az egyensúlyi helyzet megtalálásához szükséges parancsokat kiadva szintén a gerincvelőből kiinduló mozgató idegroston keresztül irányítja a vázizmok működését. Ez egy automatikusan működő rendszer, melynek gyerekkorban kell kifejlődni és elvileg felnőtt korra ez tökéletesen működik. Proprioceptív rendszer működését befolyásolja:",
          "Genetikai háttér",
          "Kor",
          "Aktuális ideg-izom állapota (fáradtság)",
          "Az izmok beidegzésének gyakorisága"
        ]
      },
      {
        "heading": "GERINCVELŐ PROPRIOCEPÍV REFLEXE",
        "paragraphs": [
          "MIOTATIKUS REFLEX-NYÚJTÁSI REFLEX: Lényege hogy az izom nyújtás hatására összehúzódik-mindeközben az antagonista izmok tónusa csökken.",
          "A reflex ínreflex formájában váltható ki- pl. patella reflex; Achilles-ín reflex stb.",
          "A reflexív kiinduló pontja az izomorsó annulospirális receptora, ami nyújtásra érzékeny."
        ]
      },
      {
        "heading": "TÉRDREFLEX (PATELLA-REFLEX)GERINCVELŐ PROPRIOCEPÍV REFLEXE",
        "paragraphs": [
          "Elvezető (mozgató) idegsejt A központi irányba szállító (érző) idegsejt „könnyed ütés” a térdkalács szalagranégyfejű combizom „nyúlás”-Izomorsó"
        ]
      },
      {
        "heading": "GERINCVELŐ PROPRIOCEPÍV REFLEXE",
        "paragraphs": [
          "INVERZ MIOTATIKUS REFLEX: Lényege hogy az izom nyújtás hatására –túlnyúlásra ellazul.",
          "Kiindulási pontja az inakban elhelyezkedő Golgi-féle nyújtási receptorok (ínorsó), melyeknek küszöbingere lényegesen nagyobb, mint az izomorsóé.",
          "Jelentősége a túlnyúlás elleni védelem-izomgörcsök megszüntetése, stretchingnél is ezt alkalmazzuk."
        ]
      },
      {
        "heading": "SMR HENGER-ÍNORSÓ-GERINCVELŐ",
        "paragraphs": [
          "PROPRIOCEPTÍV REFLEXE SMR működése a Golgi-ínorsó (GTO: Golgi Tendon Organ) befolyásolásán alapul.",
          "Az ínorsó egy mechanoreceptor, ami az izom-ín kapcsolódásánál található, és nagyon érzékeny az izom feszülésének változásaira - annak nagyságára és a változás sebességére is. Amikor a feszültség eléri azt a szintet, amely már a sérülés (pl. ínszakadás) veszélyét hordozza magában, a Golgi-ínorsó gátolja az izomorsókat (melyek az izomrostokkal párhuzamosan helyezkednek el), így a kérdéses izom ellazul. Ez a reflexszerű reakció az autogén gátlás."
        ]
      },
      {
        "heading": "IZMOK RÉSZEI",
        "paragraphs": [
          "ORIGO – izom EREDÉS - FIX pont az izom eredése az a csont, amely nem vagy kisebb mértékben mozdul el összehúzódás alatt, mint a másik csont (rögzített pont).",
          "Izomhas Ingerekre összehúzódásra képes izom TAPADÁS – MOBIL pont az izom tapadása a nagyobb mozgást végző csonton van (mozgékony pont).",
          "Ín-rögzített Nem nyúthatók, nem rövidíthetők"
        ]
      },
      {
        "heading": "IZMOK RÉSZEI-ALAPFOGLMAK",
        "paragraphs": [],
        "bullets": [
          "1. Az izom csak összehúzódás és feszülés közben tud erőt kifejteni.",
          "2. Az izom csak akkor tudja mozgatni a csontot ha áthidal egy ízületet.",
          "3. Az izom összehúzódás következménye, hogy a csontok az ízületben elmozdulnak.",
          "4. Az izmok mindig azt a csontot mozgatják, ami elmozdítható."
        ]
      },
      {
        "heading": "IZMOK CSOPORTOSÍTÁSA: ALAK ÉS",
        "paragraphs": [
          "ROSTELRENDEZŐDÉS SZERINT Izom alakja szerint."
        ],
        "bullets": [
          "1. Párhuzamos rostú",
          "2. Egyszer tollazott",
          "3. Kétszer tollazott* Rostelrendeződés szerint.",
          "1. Egyhasú",
          "2. Kétfejű",
          "3. Kéthasú",
          "4. Többfejű"
        ]
      },
      {
        "heading": "ALAPFOGALMAK - IZOMTÍPUSOK",
        "paragraphs": [
          "Az izom eredés és tapadás közti ROSTELRENDEZŐDÉS azért fontos, mert:"
        ],
        "bullets": [
          "Az izom RÖVIDÜLÉS mértéke a ROSTOK HOSSZA függvénye.",
          "Az izom ERŐ kifejtése a ROSTOK SZÁMA (keresztmetszet) függvénye."
        ]
      },
      {
        "heading": "IZMOK MŰKÖDÉSÉNEK JÁRULÉKOS",
        "paragraphs": [
          "RÉSZEI"
        ],
        "bullets": [
          "1. Izompólya-kötőszöveti hártya (fascia) izomrostokat/izomcsoportokat vonja be, egymáson való elcsúszásukat segíti",
          "2. Ínhüvely Inakat burkolják, azok könnyű elcsúszását biztosítják",
          "3. Nyálkatömlők Csontokon elcsúszó izom védelme",
          "4. Zsírtestek Izmok között terülnek el, könnyítik az elmozdulást RÉSZEI-FASCIA RÉSZEI-FASCIA RÉSZEI-FASCIA Az izompólya (fascia) összetétele: • Víz- kb. 70% • Kollagén-test fő szerkezeti vázának 30% -át teszi ki • Elasztin- vázalkotó, nyújtás után visszanyeri eredeti formáját • Proteoglikánok (kondroitin-szulfát, glükozamin-szulfát)- ezek az izompólya rugalmasságát biztosítók, vizet kötik meg. Az izompólya összefüggő, rétegelt hálót alkotva szövi át a testet. Ezt egy 3D-s hálóként kell elképzelni. Funkciója: • Testtartás fenntartása • Helyükön tartja a szerveket • Ha elszakad az izmok nem tudnak elegendő erőt kifejteni • A feszes, összezsugorodott izompólya összepréseli az ereket, ezáltal lassítja a vér és nyirok, a szöveteket fürösztő és fehérvérsejteket szállító színtelen folyadék keringését. (Nyirok-baktériumok, vírusok kitakarítása-rossz nyirokkeringés gyenge immunrendszer. 🙁 ) RÉSZEI-FASCIA Az izompólya (fascia) „sérülései”: • Kevés igénybevétel (1 hét inaktivitás- 15-20% -os leépülés) • Túlzott igénybevétel (veszít a víztartalmából) • Sokáig fennálló helytelen testtartás- ülő/álló munka • Gravitáció- az évek előrehaladtával a gravitáció lefelé húzza a gerincet és összenyomódnak a csigolyák. Mozgás-pihenés egyensúlya legyen meg!! Visszapattanás teszt! ( csippentés a kézfejen 5 sec-ig, majd megnézni hány sec múlva áll vissza, 2 sec- OK)"
        ]
      },
      {
        "heading": "IZMOK LEHETSÉGES MOZGÁSFORMÁI",
        "paragraphs": [
          "Azonos működésű, (agonista) izmok: Egy ízület meghatározott irányú mozgásában részt vevő izmok.",
          "Mozgásai lehetnek:"
        ],
        "bullets": [
          "1. Hajlítás (Flexio)",
          "2. Feszítés (Extensio)",
          "3. Közelítés (Adductio)",
          "4. Távolítás (Abductio)",
          "5. Forgatás (Rotatio) A vázizmokat felépítő harántcsíkolt izomrostok önállóan nem, de ingerek hatására megrövidülni képesek. Az ehhez szükséges ingereket az idegrendszer mozgató idegsejtjei, idegrostjai szállítják. Ezen stimulusok (ingerek) leegyszerűsítve elektromos ingereknek tekinthetők. Az idegeken érkező jelek (ingerek) az izomsejtben biokémiai változásokat idéznek elő, melyek hatására energia-felszabadító folyamatok generálódnak, és megtörténik az izomösszehúzódás (a miofilamentumok egymáshoz viszonyított elcsúszása). Az izmok működésük során az általuk átívelt ízületben hozzák létre az elmozdulást."
        ]
      },
      {
        "heading": "AZ IZMOK EGYMÁSHOZ VISZONYÍTOTT",
        "paragraphs": [
          "MŰKÖDÉSE Azokat az izompárokat, melyek egy adott mozgás során ellentétes hatást fejtenek ki, ezért egymást akadályozzák a működésben antagonista izmoknak nevezzük.",
          "Az együttműködő izompárokat pedig szinergistáknak hívjuk.",
          "Azt, hogy két izom antagonista vagy szinergista viszonyban van-e egymással, mindig az aktuális mozdulat függvényében dönthetjük el, hiszen sokszor fordul elő, hogy két izom, különböző mozgások esetén más relációban (viszonyban) működik.",
          "Pl: a széles hátizom és a nagy mellizom a karok mellkas előtti közelítése esetén antagonistái egymásnak, ugyanakkor a fejszecsapás mozdulat során szinergizmusban működnek. Ennek értelmében az antagonista-szinergista megkülönböztetés nem anatómiai, hanem működéstani kérdés."
        ]
      },
      {
        "heading": "A TÖRZS IZMAI",
        "paragraphs": [],
        "bullets": [
          "1. Mellkas izmai 1. 2. Felületes mellkas izmok Mély mellkas izmok",
          "2. Hasizmok",
          "3. Hátizmok 1. 2. Felületes hátizmok Axiális-törzs és nyakizmok"
        ]
      },
      {
        "heading": "1. FELÜLETES MELLKAS IZMOK",
        "paragraphs": [
          "Kifutnak a vállöv (lapocka, kulcscsont) és a kar csontjaira:"
        ],
        "bullets": [
          "1. Nagy mellizom",
          "2. Kis mellizom",
          "3. Elülső fűrészizom"
        ]
      },
      {
        "heading": "NAGY MELLIZOM-EREDÉS, TAPADÁS",
        "paragraphs": [
          "E1: Kulcscsonti részkulccsont külső oldala E2: Szegycsont-bordai rész Szegycsont+II-VI. bordaporcogó külső része E3: Hasi részEgyenes hasizom hüvelyének elülső lemezén T: U-alakban, felkarcsont nagy gumójának élén"
        ]
      },
      {
        "heading": "NAGY MELLIZOM-MŰKÖDÉSE",
        "paragraphs": [],
        "bullets": [
          "1. Rögzített mellkas mellett a széles hátizommak együtt a felemelt kart lefelé húzza",
          "2. Rögzített mellkas esetén a távolított kart közelíti, előre húzhatja (mellúszás, „szorítások”)",
          "3. A felemelt és rögzített kar mellett fölfelé húzza a mellkast/törzset (függeszkedés, mászás)"
        ]
      },
      {
        "heading": "MÉLY MELLKASIZMOK",
        "paragraphs": [
          "Kizárólag a mellkas falaival vannak kapcsolatban Pl: Külső- és Belső bordaközi izmok szomszédos bordák között húzódnak két rétegbenlégzési segédizmok Rekeszizom A mellüreget a hasüregtől elválasztó hatalmas izomlemez"
        ]
      },
      {
        "heading": "AXIÁLIS TÖRZS-ÉS NYAKIZMOK",
        "paragraphs": [
          "A gerinc hátsó oldalán elhelyezkedő izmok, mely tarkótájéktól egészen a keresztcsont hátsó felszínéig húzódik.",
          "Mély hátizmok: Több rétegben helyezkednek:"
        ],
        "bullets": [
          "1. Gerincfeszítő izom (erector spinae)",
          "2. Haránt- és tövisnyúlványok közötti izomrendszer (transversopinalis izomrendszer)"
        ]
      },
      {
        "heading": "GERINCFESZÍTŐ IZOMRENDSZER - MUSCULUS",
        "paragraphs": [
          "ERECTOR SPINAE Ez az izomcsoport feszíti és fenntartja a csontos mellkas egyensúlyát, ezen kívül köhögéskor és székeléskor erősen összehúzódik.",
          "Az izmok a keresztcsonttól ( os sacrum), a csípőcsontról (os ilium) és az ágyéki csigolyák nyúlványairól erednek.",
          "Fő működésük: törzs stabilizációja."
        ]
      },
      {
        "heading": "MUSCULUS ERECTOR SPINAE",
        "paragraphs": [
          "Három csoporta oszthatóak: Mediális izomvonulat: 1.Tövisizom (m. spinalis)"
        ],
        "bullets": [
          "2. Leghosszabb izom- feji, nyaki, mellkasi területen (m.longissimus capitis, cervicis, thoracis) Laterális izomvonulat:",
          "3. Csípő-bordai izom",
          "nyaki, mellkasi, ágyéki területen (m.iliocostalis cervicis, thoracis, lumbalis) Mediális izomvonulat 1.– m. longissimus capitis, cervicis, thoracis,: Ez a csoport képezi a m. erector spinae kisebb mértékben csigolyák felémediálisan elhelyezkedő oszlopát. M. Longissimus capitis - Leghosszabb izom- feji rész: Az első 4 háti csigolya és alsó 6 nyaki csigolya processus transversus-át és a nyakszirtcsontot köti össze. M:Tartja a fejet, azonos oldalra hajtja a nyakat M. Longissimus cervicis – leghosszabb izom -nyaki rész: E: Az első 6 háti csigolya processus transversus T: Az alsó 6 nyaki csigolya transversus-án M: Tartja a nyakat M. Longissumus thoracis –leghosszabb izom- háti rész: E: alul az ágyéki csigolyák porcessus transversus-án T: felül az összes háti csigolya processus transversus csúcsán+alsó 9-10 borda M: Feszíti a gerincet"
        ]
      },
      {
        "heading": "MUSCULUS ERECTOR SPINAE-M. LONGISSIMUS",
        "paragraphs": [
          "CAPITIS, CERVICIS, THORACIS:"
        ]
      },
      {
        "heading": "MUSCULUS ERECTOR SPINAE",
        "paragraphs": [
          "Mediális izomvonulat.– m. spinalis thoracis: A csigolyákhoz közelebb elhelyezkedő mediális izomvonulat.",
          "E: alul a felső ágyéki csigolyák és a 2 alsó ágyéki csigolya processus spinosus-ához.",
          "T: felül a középső és a felső háti csigolyák processus spinosus-ához M: támasztja és feszíti a gerincet."
        ]
      },
      {
        "heading": "HARÁNT-ÉS TÖVISNYÚLVÁNYOK KÖZÖTTI",
        "paragraphs": [
          "IZOMRENDSZER- M. TRANSVESUS SPINALIS Hármas rétegződésben a keresztcsonttól a II. nyakcsigolyáig, illetve a nyakszirtcsontig húzódnak.",
          "A rétegeket felépítő kis izmok a csigolyák harántnyúlványain erednek és fölfelé húzódva, egyre több csigolyát átugorva a tövisnyúlványokon tapadnak.",
          "Fő feladatuk: a csigolyák stabilizálása, a gerinc feszítése, de első sorban a forgatása."
        ]
      },
      {
        "heading": "M. TRANSVESUS SPINALIS",
        "paragraphs": [
          "Féltövises izom Forgató izmok Sokbahasadt Féltövises izom-m. semispinalism.: Legfelső réteg, 5-6 csigolya áthidalás Sokbahasadt izom-m. multifidus: Középső réteg, 3-4 csigolya áthidalás Forgató izmok – m. rotatores: Legalsó réteg, 1-2 csigolya áthidalás (gerinc feszítésében nem vesznek részt)"
        ]
      },
      {
        "heading": "M. TRANSVESUS SPINALIS- M.SEMISPINALIS",
        "paragraphs": [
          "Féltövises izom-M. Semispinalis: A 11. háti csigolyától egészen a nyakszirtcsontig terjed.",
          "A legfelső réteget alkotva, 5-6 csigolyát hidal át, haránt és tövisnyúlványokat összekötve.",
          "Fő feladata: az adott gerincszakasz-nyak és háti rész feszítése. A nyaki részen oldalra hajlítja a nyakat és ellenkező oldal felé forgatja a fejet."
        ]
      },
      {
        "heading": "M. TRANSVESUS SPINALIS- M.MULTIFIUS, M.",
        "paragraphs": [
          "ROTATORES M. Multifidi – Sokbahasdt izom és a m. rotatores – forgató izomok: Kicsi, mélyen fekvő izmok, amelyek a gerinc teljes hosszában megtalálhatóak.",
          "Ezek az izmok akadályozzák meg, hogy az egyes csigolyák túlságosan elhajoljanak, vagy elforduljanak a normális helyzetükből, amikor a nagyobb izmok hajlítják a gerincet - SZEGMENTSTABILIZÁCIÓ!"
        ]
      },
      {
        "heading": "M. TRANSVESUS SPINALIS- M.MULTIFIDUS",
        "paragraphs": [
          "(TÖBBES SZÁMBAN MUTIFIDI) A gerinc mentén, annak teljes hosszában a nyaki szakasztól egészen a gerinc alsó végéig helyezkedik el.",
          "Alsó része a keresztcsonttól az ágyéki csigolyákig terjednagyon erős és fontos izom, amit egy vitorlás hajó hosszirányú árbócfeszítő kötélzetéhez hasonlítunk.",
          "E: alul a keresztcsonton, a ligamentum sacroiliacumon, az ágyéki csigolyák processus mammilarisan, a háti csigolyák processus transversusán és az alsó 4 nyaki csigolya processus articularisan.",
          "T. Felül az összes csigolya processus spinosus-án, beleértve az axist is.",
          "Fő működése: feszíti, forgatja és stabilizálja a gerincet/csigolyákat."
        ]
      },
      {
        "heading": "M. TRANSVESUS SPINALIS- M.ROTATORES",
        "paragraphs": [
          "A transversospinalis izomrendszer három rétege közül a legmélyebben helyezkednek el, hátcsigolyák mentén 1-2 csigolyát hidalnak át, alulról fölfelé- az alul lévő csigolya processus transversus-án erednek és felette lévő csigolyák processus spinosus-án rögzülnek. Nagyon sok bennük az izomorsó (az izom nyújtását érzékelő speciális receptorok). Működésük szempontjából a gerinc finom mozgásainak beállításában játszanak szerepet, a nagyobb mozgásokban nem vesznek részt.",
          "Fő működése: kétoldali összehúzódásnál feszíti a gerincet, egyoldali összehúzódásnál forgatja a gerincet valamint érzékeli az izom nyúlását (propriocepció – izom nyúlási állapotának érzékelése)"
        ]
      },
      {
        "heading": "A HAS IZMAI",
        "paragraphs": [
          "A hasfal elülső, oldalsó és hátsó részét részben alkotó izmok, melyek három rétegben helyezkednek el.",
          "A sorrend kívülről befelé: 1. 2. 3. 4. Egyenes hasizom (M. rectus abdominis) Külső ferde hasizom (M. oliquus externus abdominis) Belső ferde hasizom (M. obliquus internus abdominis) Haránthasizom (M. transversus abdominis)"
        ]
      },
      {
        "heading": "EGYENES HASIZOM-M. RECTUS ABDOMINIS",
        "paragraphs": [
          "E: V-VII. Borda külső felszínén T: Szeméremcsont fölső ágán"
        ],
        "bullets": [
          "1. Kétoldali működés: a külső és belső ferde hasizmokkal együtt rögzített medence mellet a törzset előre hajlítja.",
          "2. Egyoldali működés: A törzset saját oldala felé hajlítja."
        ]
      },
      {
        "heading": "KÜLSŐ FERDE HASIZOM-M. OBLIQUUS",
        "paragraphs": [
          "EXTERNUS ABDOMINIS E: V-XII. Borda külső felszínén T: Hátsó része a csípőlapát szélén húsosan, az elülső fölső csípőtövisig, az egyenes hasizom között a középvonalban találkozik, rostjai „X” alakban keresztezik egymást és áthúzódnak az ellenkező oldalra.",
          "A középvonalban az ún. „fehér vonalat” hozzák létre. EXTERNUS ABDOMINIS 1.",
          "Kétoldali működés: a.) az egyenes és belső ferde hasizmokkal együtt rögzített medence mellet a törzset előre hajlítja b.) rögzített mellkas mellett a medencét emeli 2.",
          "Egyoldali működés: A törzset saját oldala felé hajlítja és ellenoldalra forgatja Segédizmai: Belső ferde hasizom EXTERNUS ABDOMINIS"
        ]
      },
      {
        "heading": "BELSŐ FERDE HASIZOM- M. OBLIQUUS",
        "paragraphs": [
          "INTERNUS ABDOMINIS E: Csípőtaréj középső vonalában ágyéki pólyán,lágyékszalag alsó kétharmadán.",
          "T: Hátsó része húsosan a három alsó bordán, többi része a „fehérvonalban”.",
          "INTERNUS ABDOMINIS 1. Kétoldali működés: a.) az egyenes és külső ferde hasizmokkal együtt rögzített medence mellet a törzset előre hajlítja b.) rögzített mellkas mellett a medencét emeli 2.",
          "Egyoldali működés: A törzset saját oldala felé hajlítja és saját oldalára forgatja INTERNUS ABDOMINIS"
        ]
      },
      {
        "heading": "HARÁNT HASIZOM-M. TRANSVERSUS",
        "paragraphs": [
          "ABDOMINIS E: Szélesen a hat alsó borda belső felszínén, az ágyéki pólyán, az I-IV. ágyéki csigolya harántnyúlványán és a csípőtaréjon T: bordákon eredő része a rekeszizom csipkéivel kapcsolódik össze. Rostjai kifelé domboruló széles bőnyébe mennek át és a „fehérvonalban” tapadnak.",
          "SZEGMENTSTABILIZÁCIÓ! ABDOMINIS 1. 2. Behúzza a hasfalat és a hasprés végrehajtásáért felelős Egyoldali összehúzódása esetén a törzset forgatja"
        ]
      },
      {
        "heading": "KFH",
        "paragraphs": [
          "BFH HH"
        ]
      },
      {
        "heading": "EH",
        "paragraphs": [
          "KFH KFH HH HH BFH BFH"
        ]
      },
      {
        "heading": "NÉGYSZÖGŰ ÁGYÉKIZOM – M. QUADRATUS",
        "paragraphs": [
          "LUMBORUM E: Csípőtaréj hátsó részén, belső ajkon. T: XII. Borda alsó szélén, egyenes rostjai az I-V. ágyéki csigolya harántnyúlványán.",
          "LUMBORUM 1. Kétoldali működés: a.) Törzset feszíti b.) Rögzített mellkas esetén emeli a medencét 2.",
          "Egyoldali működés: Rögzített medence mellett a törzset saját oldala felé hajlítja."
        ]
      },
      {
        "heading": "SZEGMENTSTABILIZÁLÓ TÖRZSIZMOK",
        "paragraphs": [
          "Mr. Multifidus"
        ]
      }
    ]
  },
  {
    "id": "ana-ch-10",
    "subjectId": "anatomia",
    "order": 10,
    "title": "Előadás II/2. – Vázizmok: eredés, tapadás, működés (2020)",
    "subtitle": "56 téma · ~18 perc",
    "readMinutes": 18,
    "sections": [
      {
        "heading": "FELÜLETES HÁTIZMOK",
        "paragraphs": [
          "1. 2. 3. Csuklyásizom (M. trapesius) Széles hátizom (M. latissimus dorsi) Kis-és Nagy rombuszizom (M. rhomboideus major et minor)"
        ]
      },
      {
        "heading": "CSUKLYÁSIZOM – M. TRAPESIUS",
        "paragraphs": [
          "E: a nyakszirtcsonttól egészen a XII. háti csigolya tövisnyúlványáig T: a delta izom eredési helyein"
        ],
        "bullets": [
          "fölső rostja lefelé húzódva, a kulcscsont vállcsúcsi részén,",
          "vállcsúcson",
          "középső és alsó rostjai a lapockatövisen Az egyetlen olyan törzsizom, mely a törzset a vállöv mindkét csontjával összekapcsolja. 1. Rögzített fej és törzs esetén ha mindkét oldali izom összehúzódik, a lapockát egymáshoz közelíti,vállövet hátra, befelé húzza („katonás tartás”) 2. Rögzített fej mellett a felső rostok összehúzódása, a vállövet fölfelé húzza 3. Mindkét izom alsó rostjai a lapockát egymás felé, lefelé húzzák 4. Rögzített vállöv esetén a kétoldali nyaki részének összehúzódása a fejet hátrafelé húzza"
        ]
      },
      {
        "heading": "SZÉLES HÁTIZOM-M. LATISSIMUS DORSI",
        "paragraphs": [
          "A törzs hátsó, alsó részén helyezkedik el-az emberi test legszélesebb izma."
        ]
      },
      {
        "heading": "SZÉLES HÁTIZOM-M. LATISSIUMUS DORSI",
        "paragraphs": [
          "E: inasan a VIII.-XII. háti csigolya tövisnyúlványain, a körülöttük lévő szalagokon, a széles ágyéki pólyán, a 4 alsó borda külső felszínén, húsosan T:Felkarcsont kis gumói érdességén, felső rostjai majdnem vízszintesen, alsó rostjai felfelé húzódnak.",
          "A felső részéhez a nagy görgeteg izom csatlakozik, inaik egyesülnek. 1.",
          "Rögzített törzs esetén a felemelt kart a nagy mellizommal együtt nagy erővel lefelé húzza. 1.",
          "A karokat a hát mögé viszi és befelé forgatja (farzsebbe nyúlás mozdulata)"
        ]
      },
      {
        "heading": "KIS-ÉS NAGY ROMBUSZ IZOM-M.",
        "paragraphs": [
          "RHOMBOIDEUS MAJOR, MINOR A csuklyásizom alatt, a lapocka és a gerinc között húzódó egymás mellett fekvő két kis izom trapéz v. csuklyás izom széles hátizom Kis rombuszizom Nagy rombuszizom RHOMBOIDEUS MAJOR, MINOR E: a kis rombusz a VI-VII. nyakcsigolya tövisnyúlványán, a nagy rombusz a I-IV. háti csigolya tövisnyúlványán T: a lapocka mediális részén a lapockatövisig Kis rombuszizom Nagy rombuszizom RHOMBOIDEUS MAJOR, MINOR 1.",
          "Normál tónusukkal a lapockát a gerinchez rögzítik. 2. Rögzített gerinc esetén a lapockát és a vállakat egymás felé és kissé lefelé húzzák"
        ]
      },
      {
        "heading": "trapéz v.",
        "paragraphs": [
          "csuklyás izom széles hátizom rombusz izomtrapéz izom alatt található"
        ]
      },
      {
        "heading": "ELÜLSŐ FŰRÉSZIZOM – M. SERRATUS",
        "paragraphs": [
          "ANTERIOR ANTERIOR"
        ]
      },
      {
        "heading": "A FELSŐ VÉGTAG IZMAI",
        "paragraphs": [
          "A felső végtag izmai négy nagyobb csoportva osztjuk:"
        ],
        "bullets": [
          "1. Vállizmok",
          "2. Karizmok",
          "3. Alkarizmok",
          "4. Kézizmok"
        ]
      },
      {
        "heading": "VÁLLIZMOK-DELTAIZOM-EREDÉS,TAPADÁS",
        "paragraphs": [
          "A váll legerősebb izma, mely háromszög alakú, a görög „delta” betűre emlékeztet.",
          "E: Elülső rost: Kulcscsont vállcsúcsi vége Középső rost: Vállcsúcs Hátulsó rost: Laposkatövis T: A vállízületet beborítva a felkar Középső harmadán, külső oldalon, a delta érdességen."
        ]
      },
      {
        "heading": "DELTAIZOM-MŰKÖDÉS",
        "paragraphs": [],
        "bullets": [
          "1. Rögzített végtag mellett az egész izom összehúzódása a kart a vállízületben távolítja kb. 90°-ig.",
          "2. Az izom elülső része a kart távolítja, a távolítatt kart előre húzza és befelé forgatja",
          "3. Az izom hátulsó része a kart távolítja, a távolított kart hártahúzza és kifelé forgatja."
        ]
      },
      {
        "heading": "Mellső köteg,",
        "paragraphs": [
          "Delta izom Hátulsó köteg, Delta izom Mellső és hátsó köteg egyszerre"
        ]
      },
      {
        "heading": "ROTÁTOR KÖPENY KÜLSŐ IZMAI",
        "paragraphs": [
          "TÖVIS FÖLÖTTI IZOM TÖVIS ALATTI IZOM KIS GÖRGETEG IZOM E.: Saját árkában T.: karcsont nagy gumóján E.: Tövis alatti árokban E.: Lapockatövis alatti árok külső szélén"
        ]
      },
      {
        "heading": "ROTÁTOR KÖPENY KÜLSŐ IZMAI –",
        "paragraphs": [
          "MŰKÖDÉS Tövis feletti izom"
        ],
        "bullets": [
          "1. A delta izommal együtt a kart a vállízületben vízszintesig emeli",
          "2. Kart kifelé forgatja, hátrafeszíti Tövis alatti izom",
          "1. Kart kifelé forgatja",
          "2. Felemelt kart lefelé húzza Kis görgeteg izom",
          "1. Kart kifelé forgatja"
        ]
      },
      {
        "heading": "ROTÁTOR KÖPENY BELSŐ IZMAI,",
        "paragraphs": [
          "EREDÉS,TAPADÁS NAGY GÖRGETEG IZOM T.: vállízület előtt húzódva, karcsont elülső oldalán, kis gumón E: lapocka alatti árokban LAPOCKA ALATTI IZOM T: karcsont kis gumóján a széles hátizom inával egyesülve.",
          "E: lapocka alsó csúcsán, lefutása közben a karcsontot előlről kerüli meg."
        ]
      },
      {
        "heading": "ROTÁTOR KÖPENY BELSŐ IZMAIMŰKÖDÉS",
        "paragraphs": [
          "Nagy görgeteg izom"
        ],
        "bullets": [
          "1. Rögzített lapocka melett a kart a vállízületben befelé forgatja",
          "2. A befelé forgatott kart hátrahúzza",
          "3. Oldalra vagy előre emelt kart a kis görgeteg izommal a törzshöz visszahúzza."
        ]
      },
      {
        "heading": "ROTÁTOR KÖPENY IZMAI II.",
        "paragraphs": [
          "NAGY GÖRGETEG IZOM-MŰKÖDÉS Lapocka alatti izom A megemelt kart a törzshöz közelíti és befelé forgatja."
        ]
      },
      {
        "heading": "Delta izom",
        "paragraphs": [
          "Hátsó köteg Tövis alatti izom Deltaizom Mellső köteg Nagy görgeteg izom Nagy mellizom Kis görgeteg izom Tövis fölötti izom (ez nem látható a képen) KIFELÉFORGATÓK BEFELÉFORGATÓK Széles hátizom Lapocka alatti izom (ez nem látható a képen)"
        ]
      },
      {
        "heading": "KAR IZMAI-KÉTFEJŰ KARHAJLÍTÓIZOMEREDÉS,TAPADÁS",
        "paragraphs": [
          "A kar elülső oldalán végighúzódó erős izom. E: Hosszú fej: inasan, a vállízületi árok feletti érdességen Rövid fej: Hollócsőrnyúlványon T: Közös ínnal az orsócsont érdességén.",
          "Hoszzú fej Rövid fej"
        ]
      },
      {
        "heading": "KAR IZMAI-KÉTFEJŰ KARHAJLÍTÓ IZOMMŰKÖDÉS",
        "paragraphs": [
          "A kétfejű karhajlító izom 2 ízületet hidal át."
        ],
        "bullets": [
          "1. Fő működése a könyökízület hajlítása-rögzített lapocka mellett az alkart közelíti a karhoz, rögzített alkar esetén a kart az alkarhoz (támaszok).",
          "2. Rögzített lapocka mellett, hajlított könyökízület esetében a borintott kart nagy erővel hanyintja.",
          "3. A kart a vállízületben hajlítja."
        ]
      },
      {
        "heading": "KAR IZMAI-HOLLÓCSŐR KARIZOMEREDÉS,TAPADÁS, MŰKÖDÉS",
        "paragraphs": [
          "E: A kétfejű karizom rövid fejével a hollócsőrnyúlványon T: A karcsont középső harmadában, mediálisan Működése: Kart a vállízületben hajlítja"
        ]
      },
      {
        "heading": "KAR IZMAI-HÁROMFEJŰ KARIZOMEREDÉS,TAPADÁS",
        "paragraphs": [
          "Hosszú fej Hosszú fej E:vállízületi árok alatti érdességen T.: Singcsont könyökkampóján Külső fej E: karcsont, laterálisan Külső fej Belső fej E:karcsont,mediálisan"
        ]
      },
      {
        "heading": "HÁROMFEJŰ KARIZOM-MŰKÖDÉS",
        "paragraphs": [
          "A háromfejű karizom hosszú feje két ízületet hidal át, a külső és belső feje csak 1 ízületet."
        ],
        "bullets": [
          "1. Fő működése a alkar könyökízületben feszítése.",
          "2. Rögzített vállöl esetén a hosszú fej a kart hátrafelé húzza."
        ]
      },
      {
        "heading": "ALSÓ VÉGTAG IZMAI",
        "paragraphs": [
          "Az alsó végtag izmai erős izmok-mozgató működésükön kívül fontos szerepet játszanak a test egyensúlyi helyzetének megőrzésében, a test súlyának hordozásában.",
          "Az alsó végtag 4 fő csontrésze körül 4 nagyobb egységbe csoportosulnak: I. Csípőizmok II. Combizmok III. Lábszárizmok IV. Lábizmok"
        ]
      },
      {
        "heading": "I. A CSÍPŐ IZMAI",
        "paragraphs": [
          "A csípőizmok elhelyzkedésük szerint további két csoportra oszthatóak:"
        ],
        "bullets": [
          "1. Belső csípőizmok: a hasüregben, a medencében eredő és nagyobb tömegükben vagy részben ott is található izmok",
          "2. Külső csípőizmok: a medence külső felszínén elhelyezkedő farizmok"
        ]
      },
      {
        "heading": "1. BELSŐ CSÍPŐIZMOK",
        "paragraphs": [
          "CSÍPŐHORPASZ IZOM A Csípőhorpasz izom két részből épül fel: Nagy horpaszizom (m. Psoas major): E: A XII. háti, I-IV. ágyéki Nagy horpaszizom csigolya testén és köztük lévő porckorongokon, valamint az ágyéki csigolya „bordacsökevényein”.",
          "Csípőizom Csípőizom (m. Iliacus): E: Csípőlapát belső felszínén, csípőárok egész területén.",
          "T: A két izom elkeskenyedve együtt lép ki a medencéből és a combcsont kis tomporán (trochanter minor femoris) tapad."
        ]
      },
      {
        "heading": "CSÍPŐHORPASZ IZOM (M. ILIOPSOAS)",
        "paragraphs": [
          "A csípőhorpasz izom a csípő és a törzs fő hajlító izma. FLEXIO-TÖRZS FLEXIO-Csípő"
        ]
      },
      {
        "heading": "CSÍPŐHORPASZIZOM-MŰKÖDÉS",
        "paragraphs": [
          "1. A csípőízületet nagy erővel hajlítja. Rögzített medence mellett a legerősebb combemelő izom (a lendítő lábat járásnál emeli, futásnál előre húzza, emeli)"
        ],
        "bullets": [
          "2. Rögzített medence mellett csípőízület hajlítása után a combot kifelé forgatja.",
          "3. Rögzített végtag mellett együttműködve a hasizmokkal a törzset előrehajlítja.",
          "4. Összehúzódása a törzset és a combot közelíti.",
          "5. Nagy farizom antagonistája (csípő feszítés-hajlítás mozdulat) együtt nagy szerepük van a különböző testhelyzetek kialakításában és az egyensúly megtartásában."
        ]
      },
      {
        "heading": "A MEDENCE, CSÍPŐHOPRPASZ IZOM",
        "paragraphs": [
          "JELENTŐSÉGE A medence egynesúlyozza a lábakon a törzset és a törzshöz kapcsolódó testrészeket. A medencében helyzekednek el kapnak támaszt a és védelmet a hasi és a medence szervek, különösen a szaporodás és a kiválasztás, a salakanyag eltávolítás szervei.",
          "A fent említett okok miatt nagyon intim tájék és helyzete valamint mozgásainak szabadsága elsőrendű fontosságú a testtartások beállításánál.",
          "A csípőhorpasz izom a test egyik legjelentősebb izma a testtartás szempontjából.",
          "JELENTŐSÉGE A gyerekek hosszú időt töltenek iskolapadban egész nap, utána otthon „kikapcsolódásképpen” a számítógép előtt.",
          "A legtöbb felnőtt talán mégtöbb időt tölt el munkája miatt gép előtt ülve, „pihenésképpen” a televízió előtt 🙁 JELENTŐSÉGE A csípőhorpasz izom rövidülése esetén az ágyéki gerincszakaszt előrefelé húzza, előreforgatja a medencét és az ágyéki gerincszakaszon fokozza a lordózist (ágyéki hajlatot).",
          "A medence előredöntésének egyik következményeként a hasi szervek súlypontja előretolódik, a has kidomborodik. Ezen kívül az elfordulás hátrafelémozdítja el a csípőízületet, ami megterheli a térd és boka ízületeit és izomzatát. A „túlhajtott” ágyéki lordózis fölött a lévő összes testrész kompenzációs tartásba kényszerül."
        ]
      },
      {
        "heading": "BELSŐ CSÍPŐIZMOK-A MEDENCEFENÉK IZMAI",
        "paragraphs": [
          "Medencefenék izmok= „medence-függőágy” Az izmok ugyanis „függőágy szerűen támasztják alá a medencei szerveket.",
          "Fontos szerepet játszanak a vizeletürítés szabályozásában, szüléskor, a hasi szervek alátámasztásában és a szexuális életben is.",
          "Erősítésük és karbantartásuk még sajnos mindig gyerekcipőben jár és „nem divat” hiszen „nem látszik” és az emberek többsége a tökéletes külsőre törekszik. 🙁 Jelentőségüket és megfelelő működésük hiányát a kor előrehaladtával kezdik értékelni és érzékelni."
        ]
      },
      {
        "heading": "2. KÜLSŐ CSÍPŐIZMOK",
        "paragraphs": [
          "A külső csípőizmok a medence külső felszínén erednek. Nagy farizom"
        ],
        "bullets": [
          "1. Nagy farizom",
          "2. Középső farizom",
          "3. Kis farizom Középső farizom Kis farizom"
        ]
      },
      {
        "heading": "2. KÜLSŐ CSÍPŐIZMOK-NAGY FARIZOM",
        "paragraphs": [
          "(M. GLUTEUS MAXIMUS) EREDÉS-TAPADÁS E: A csípőlapát külső felszínén, a farizom hátsó vonala mögötti területen -keresztcsont-csípőcsont hátsó felszínén (szalagkészülékén)"
        ],
        "bullets": [
          "az ágykéi izompólyán",
          "keresztcsont-ülőgumói szalagon T: A felső izomrostok a széles combpólya megerősödött lemezében kívül-oldalt, az alsó rostok a combcsont hátsó oldalán. Nagy farizom"
        ]
      },
      {
        "heading": "NAGY FARIZOM-MŰKÖDÉS",
        "paragraphs": [
          "Az egyenes járáshoz, egyenes testtartáshoz és a test egyensúlyának fenntartásához szükséges izom."
        ],
        "bullets": [
          "1. Csípőizületet feszíti. Ez a működés különösen erőteljes, ha előtte a csípőizület hajlított állapotban volt (pl. Lépcsőn járás).",
          "2. Rögzített törzs esetén a csípőizület feszítése után a combot hátrahúzza, majd távolítja és kifelé forgathatja.",
          "3. Rögzített alsó végtag esetén a törzset hátrafelé hajlítja. Ez a működés különösen erőteljes, ha a törzs előzőleg előrefelé mozdul el (pl. Előrehajlás).",
          "4. A csípőhorpasz izom antagonistája (hajlítás-feszítés mozdulat).",
          "5. Rögzített medence mellett az izom legalsó rostjai segítenek a comb közelítésében."
        ]
      },
      {
        "heading": "NAGY FARIZOM-MŰKÖDÉS, TÁRSIZMAI",
        "paragraphs": [
          "A Nagy farizom nagyon erős „mászóizom”, mely jelentős részben takarja a középső és a kis farizom egy részét is. Nagyon gyakran szerepel a hát alsó részén észlelt fájdalom kialakulásában."
        ]
      },
      {
        "heading": "NAGY FARIZOM (M.GLUTEUS MAXIMUS)MŰKÖDÉS",
        "paragraphs": [
          "EXTENSIO-Csípőfeszítés EXTENSIO-Fellépés ROTATIO-Laterális EXTENSIO-Törzsemelés"
        ]
      },
      {
        "heading": "2. KÜLSŐ CSÍPŐIZMOK-KÖZÉPSŐ FARIZOM",
        "paragraphs": [
          "(M. GLUTEUS MEDIUS) EREDÉS, TAPADÁS A farizomok második rétegét alkotva, a csípőizületet oldalról borítja. háromszögletű lapos izom, elhelyezkedése és működése a Delta izomra emlékeztet, hátulsó részét a Nagy farizom takarja.",
          "Középső farizom E: A csípőlapát külső felszínén. T: Legyezőszerűen összeszedődött rostokkal a combcsont nagy tomporán MŰKÖDÉS, TÁRSIZMOK"
        ],
        "bullets": [
          "1. Rögzített medence mellett, ha az egész izom összehúzódik, a combot távolítja.",
          "2. Ha csak az izom elülső rostjai húzódnak össze, a combot befelé forgatják, kissé közelítik.",
          "3. Ha az izom hátulsó része húzódik össze, a combot kifelé forgatja. Ez a rész gyengébb, mint az elülső rostok (próba pl.: gumiszalagos gyakorlat).",
          "4. Járásnál stabilizálja a medencét. A Középső farizom a csípő ízület erőteljes távolító (abductor) izma, mely gyakran okoz fájdalmat a hát aló részén. MŰKÖDÉS ROTATIO-medialis, lateralis ABDUCTIO-Comb távolítás comb be-illetve kiforgatása"
        ]
      },
      {
        "heading": "2. KÜLSŐ CSÍPŐIZMOK-KIS FARIZOM",
        "paragraphs": [
          "(M. GLUTEUS MINIMUS) EREDÉS, TAPADÁS Középső farizom alatt található, nagyjából háromszög alakú izom E: A csípőlapát külső felszínén, annak alsó részén.",
          "T: A csípőizületi tok fölött húzódva a nagy tompor elülső részén Kis farizom MŰKÖDÉS"
        ],
        "bullets": [
          "1. Rögzített medence mellett a combot távolítja.",
          "2. Távolítás után a combot befelé forgatja. ABDUCTIO, ROTATIO-Comb távolítás, befelé forgatás"
        ]
      },
      {
        "heading": "A CSÍPŐ MÉLY, OLDALRA FORGATÓ IZMAIKÖRTEALAKÚ IZOM (M. PIRIFORMIS)",
        "paragraphs": [
          "A Körtealakú izom a csípő elsődleges oldalra forgató izma.",
          "Ez az izom a keresztcsontról ered, a combcsont nagytomporán tapad (a csípőízület mögött), kifelé forgatja a csípőízületet, illetve hajlított csípőnél a távolításban is segít.",
          "Mélyen fekvő, viszonylag kis izom, a Nagy farizom által fedetten helyezkedik el.",
          "Érdekessége, hogy pontosan alatta fut az ülőideg (nervus ischiadicus), ami egy ujjnyi vastag ideg és az alsó végtagon mozgató és érző beidegzést ad.",
          "Amennyiben valamilyen okból kifolyólag ez az izom zsugorodik, nyomást gyakorol az ülőidegre, ami pedig fájdalmat produkál a fartájékon, a comb hátsó oldalán, de akár egészen a lábujjakig kisugározhat. Ezek a tünetek nagyon tipikusak gerincsérv esetén is, amikor a sérvesedett porckorong nyomást gyakorol az ideggyökre, ezért sokszor ez irányban keresgélnek – eredménytelenül.",
          "POSTERIOR-Hátulnézet"
        ]
      },
      {
        "heading": "II. A COMB IZMAI",
        "paragraphs": [
          "A comb erőteljes izomzata négy alapvető csoportra osztható.",
          "COMB IZMAINAK CSOPORTOSÍTÁSA COMB ELÜLSŐ IZMAI"
        ],
        "bullets": [
          "Négyfejű combfeszítő izom",
          "Egyenes combizom",
          "Külső vaskos izom",
          "Belső vaskos izom",
          "Középső vaskos izom",
          "Szabóizom COMB HÁTSÓ IZMAI ún. „HAMSTRING” IZMOK",
          "Féliginas izom",
          "Félighártyás izom",
          "Kétfejű combhajlító izom COMB BELSŐ (Medialis) IZMAI",
          "Nagy combközelítő izom",
          "Rövid combközelítő izom",
          "Hosszú combközelítő izom",
          "Fésűsizom",
          "Karcsúizom COMB OLDALSÓ (Lateralis) IZMAI",
          "Combpólyafeszítő izom"
        ]
      },
      {
        "heading": "II. A COMB IZMAI-ÁTTEKINTÉS",
        "paragraphs": [
          "Fontosságuk a testtartásban igen jelentős, mivel ezek ellenőrzik a térdízület mozgásait, másrészt az Egyenes combizom és a comb közelítő izmai (adductor izmok) befolyásolják a medence helyzetét.",
          "Az Egyenes combizom az elülső-alsó csípőtövisen, a Hosszú és Rövid combközelítő izom, valamint a Fésűsizom és Karcsúizom a szeméremcsont felszínének különböző részein rözülnek (erednek). Ezért ezek az izmok részt vehetnek a medence előreforgatásában.",
          "A „Hamstring” izmok (Féliginas, Félighártyás izom, Kétfejű combhajlító izom hosszú feje) pedig az ülőcsont felszínén rögzülnek (erednek), így ezek az izmok képesek a medence hátraforgatására.",
          "Amikor azt mondjuk, hogy a Négyfejű combhajlító izom és a „Hamstring” izmok ellentétes működésű, antagonista izmok, akkor általában arra gondolunk, hogy a térdízület hajlításában és feszítésében ellentétes működésűek.",
          "Azonban ezen izmok csípőízületet áthidaló részei a csípő feszítésében és hajlításában is ellentétes működésű, antagonista izmok."
        ]
      },
      {
        "heading": "A COMB ELÜLSŐ IZMAI",
        "paragraphs": [
          "A comb alakját meghatározó, nagy izomcsoport, a comb Szabóizom frontális (elülső) izomtömege."
        ],
        "bullets": [
          "1. Szabóizom (m. Sartorius) Egyenes combizom",
          "2. Négyfejű comizom (m. Quadriceps femoris)",
          "a) Egyenes combizom (m. Rectus femoris)",
          "b) Belső vaskos izom (m. Vastus medialis)",
          "c) Középső vaskos izom (m. Vastus intermedius)",
          "a) Külső vaskos izom (m. Vastus lateralis) Külső vaskos izom Belső vaskos izom"
        ]
      },
      {
        "heading": "1. COMB ELÜLSŐ IZMAI-SZABÓIZOM",
        "paragraphs": [
          "EREDÉS,TAPADÁS Hosszú, lapos izom. A comb elülső felszínéről, felülről ferdén húzódik át a combon a térdizület belső oldalára.",
          "A combpólya külön hüvelybe zárja. E: Inasan az elülső, felső csípőtövisen (SIAS).",
          "T: Lefutása közben megkerüli a térdizületet, ahol egy lapos háromszögletű inas lemezbe, a „lúdlábba” sugárzik, mely segítségével a sípcsonton (érdességén) tapad.",
          "MŰKÖDÉS"
        ],
        "bullets": [
          "1. A csípő és térdizület hajlítja. Hatása erőteljesebb a csípőizületre.",
          "2. Rögzített medence mellett a combot emeli.",
          "3. Hajlított térdizület esetén a lábszárat a térdizületben befelé forgatja.",
          "4. Sajátos szerepe van az izomnak a járásnál. A lendítőlábon –hajlított csípő esetén-egyedül végzi a térd hajlítását. MŰKÖDÉS Hajlított térdízület esetén a lábszárat a térdizületben befelé forgatja FLEXIO-Térd, csípő"
        ]
      },
      {
        "heading": "1. COMB ELÜLSŐ IZMAI-NÉGYFEJŰ",
        "paragraphs": [
          "COMIZOM A test legerősebb izma. A combcsont testét elől csaknem Külső vaskos izom teljesen beborítja.",
          "Négy önálló fejjel ered, amelyeket külön névvel is jelölünk:"
        ],
        "bullets": [
          "a) Egyenes combizom Középső vaskos izom",
          "b) Belső vaskos izom Belső vaskos izom",
          "c) Középső vaskos izom",
          "d) Külső vaskos izom. Egyenes combizom COMIZOM-EREDÉS, TAPADÁS Külső vaskos izom (egy izületet hidal át) E: combcsont laterális Egyenes combizom oldalán, nagy tomportól lefelé (két izületet hidal át) Belső vaskos izom Középső vaskos izom E: elülső, alsó csípőtövisen, (egy izületet hidal át) A csípőizületi árok felső szélén (egy izületet hidal át) E: combcsont mediális E: combcsont elülső felszínén felszínén, kis tompor alatt"
        ]
      },
      {
        "heading": "1. COMB FESZÍTŐ IZMAI-NÉGYFEJŰ",
        "paragraphs": [
          "COMIZOM-EREDÉS, TAPADÁS T: A négy izomfej együttesen a térdkalács alapjára húzódik, valamint a térdkalácstartó szalagok hosszanti rostjaiba sugárzik. A térdkalácstól a sípcsont érdességére húzódó ínt, a térdkalács szalagot tekintjük az izom tapadó inának. A térdkalácsot csak izomba ékelt „íncsontnak” fogjuk felígy a combizom tapadási helye a sípcsont érdessége."
        ]
      },
      {
        "heading": "1. COMB ELÜLSŐ IZMAI-NÉGYFEJŰ",
        "paragraphs": [
          "COMBIZOM-MŰKÖDÉS A négy izom együttes működése:"
        ],
        "bullets": [
          "1. Rögzített medence mellett a négy egyesült izomfej a térdet erőteljesen feszíti. A térdízület egyetlen feszítője, nincs társizma,ezért igen fontos szerepe van a járásban.",
          "2. Guggolásból való felálláskor a térdízület feszítésén kívül a test súlyát is tartja. (Ezért nagyon fejlett a súlyemelőknél). COMBIZOM-MŰKÖDÉS, TÁRSIZMAI Az egyenes combizom két (csípő, térd), a vaskosok pedig egy (térd) izületet hidalnak át, ezért a négy izomnak a térd feszítésén kívül külön-külön is van működése: Egyenes combizom:",
          "Csípőizületet hajlítja",
          "Rögzített térd mellett a törzset előre húzza",
          "Rögzített, hajlított csípőizlet és feszített térd mellett a combot emeli Külső és belső vaskos izom: Megakadályozzák a térdkalács oldalitányú elcsúszását"
        ]
      },
      {
        "heading": "1. COMB FESZÍTŐ IZMAI-NÉGYFEJŰ",
        "paragraphs": [
          "COMBIZOM-MŰKÖDÉS"
        ]
      },
      {
        "heading": "2. COMB HÁTULSÓ IZMAI-”HAMSTRING”",
        "paragraphs": [
          "IZMOK A térdet hajlító izmok a comb hátulsó oldalán helyezkednek el. A „Hamstring” kifejezés a „Ham” azaz sonka szóból ered 🙂 Ezek az izmok mind a csípő, mind a térd ízületeit áthidalják így mindkettő mozgásában és stabilizálásában nagy szerepet játszanak.",
          "Kétfejű combizom Félighártyás izom A „Hamstring” izmok megnevezve:"
        ],
        "bullets": [
          "a) Féliginas izom (m. Semitendinosus)",
          "b) Félighártyás izom (m. Semimebranosus)",
          "c) Kétfejű combizom (m. Biceps femoris) „A „Szemek” mindig a seggen ragadnak” 🙂 Féliginas izom"
        ]
      },
      {
        "heading": "2. COMB HÁTULSÓ IZMAI-EREDÉS,",
        "paragraphs": [
          "Kétfejű comizom TAPADÁS Félighártyás izom E1: hosszú feje az ülőgumón E: ülőgumó E2: rövid feje a combcsont hátulsó felszínén Féliginas izom E: ülőgumó Rövid fej Hosszú fej Féliginas izom T: Sípcsont belső oldalán, a „lúdlábon” Félighártyás izom T: Sípcsont belső bütykén Kétfejű combizom T: A térdizületet kívülről megkerülve a szárkapocscsont fején"
        ]
      },
      {
        "heading": "2. COMB HÁTULSÓ IZMAI-MŰKÖDÉS,",
        "paragraphs": [
          "TÁRSIZMOK Féliginas, Félighártyás izom működése (két izületet hidal át):"
        ],
        "bullets": [
          "1. Rögízett medence mellett a térdízületet hajlítja",
          "2. A térdizület hajlítása utána lábszárat befelé forgatja",
          "3. Rögízett lábszár mellett a csípőt feszíti.",
          "4. A combot gyengén közelíti Kétfejű combizom működése (hosszú feje két, rövid feje egy izületet hidal át):",
          "Rögzített medence mellett a térdízületet hajlítja",
          "Hajlított térdizület mellett a lábszárat kifelé forgatja",
          "Ha a lábszár rögzített az izom hosszú feje a csípőt feszíti TÁRSIZMOK"
        ]
      },
      {
        "heading": "3. A COMB BELSŐ (MEDIALIS) IZMAICOMBKÖZELÍTŐ IZMOK",
        "paragraphs": [
          "A comb közelítő és feszítői között mediálisan elhelyezkedő izmok.",
          "Fő működésük a csípőizület mozgatása. A medence distalis részén erednek-szemérmecsont és ülőcsont alsó részein, és a combcsonton belül, annak teljes hosszában tapadnak."
        ]
      },
      {
        "heading": "3. COMBKÖZELÍTŐ IZMOK",
        "paragraphs": [
          "EREDÉS-TAPADÁS Fésűsizom E: szeméremfésűn T: combcsonton, „fésűvonalon” Rövid combközelítő izom E: szeméremcsont alsó ágán T: combcsonton, comb belső harmadában Karcsúizom E: inasan a szeméremcsont alsó ágán T: „lúdlábon”-sípcsont belső része Hosszú combközelítő izom E: szeméremcsont alsó ágán, symphisis közelében T: comb középső harmadában Nagy comközelítő izom E: ülő-és szeméremcsont alsó ágán T: combcsonton belül, teljes hosszában MŰKÖDÉS Annak ellenére, hogy főleg addukciós működésűnek tartjuk, azok az állás, járás, lépcsőn mászás és az alsó végtag egyéb működései során bonyolult módon részt vesznek a csípőízület hajlításában, feszítésében, forgatásában és stabilizálásában is.",
          "Fésűsizom működése:"
        ],
        "bullets": [
          "1. Rögzített medence mellett a combot közelíti, kismértékben kifelé forgatja.",
          "2. Csípőizületet hajlítja. Ha a medence rögzített emeli a combot (csípőhorpasz munkáját segíti a csípő hajlításában). Rövid combközelítő működése:",
          "1. Rögzített medence mellett a combot közelíti.",
          "2. A combot közelítés után kifelé forgatja. MŰKÖDÉS, TÁRSIZMOK Hosszú combközelítő izom működése:",
          "1. Rögzített medence mellett a combot közelíti.",
          "2. A combot közelítés után kifelé forgatja. Nagy comközelítő izom működése:",
          "1. Rögzített medence mellett a combot közelíti. A legerősebb combközelítő izom.",
          "2. Hajlított térdizület mellett a térdet és térden keresztül a lábszárat befelé forgatja.",
          "3. A csípőízületet feszíti. MŰKÖDÉS, TÁRSIZMOK Karcsúizom működése: A combközelítő izmok közül ez az egyetlen olyan izom, amely két izületet (csípő, térd) hidal át. 1. 2. 3. 4. Rögzített medence mellett a combot közelíti. Segít a térdizület hajlításában. Hajlított térdízületet befelé (medialis irányba) forgatja. Csípőízületet hajlítja."
        ]
      },
      {
        "heading": "4. COMB OLDALSÓ IZMAI-COMBPÓLYAFESZÍTŐ",
        "paragraphs": [
          "IZOM-EREDÉS, TAPADÁS Középső farizom előtt húzódó hosszúkás, erős izom.",
          "E: Elülső-felső csípőtövis (SIAS) külső oldalán. T: Rostjai belesugároznak a comb külső felszínén található hosszú kötőszövetes lemezbe, amely a combpólya megerősödése, Ez a kötőszövetes lemez a térd külső oldalára húzódva a sípcsont külső bütykén rögzül."
        ]
      },
      {
        "heading": "4. COMB OLDALSÓ IZMAI-COMPÓLYAFESZÍTŐ",
        "paragraphs": [
          "IZOM-MŰKÖDÉS"
        ],
        "bullets": [
          "1. Rögzített medence mellett a csípőizületet hajlítja, combot emeli.",
          "2. Rögzített comb mellett részt vesz a Compólyafeszítő izom medence előrehajlításában.",
          "3. Segít a térdizület feszítésében.",
          "4. Feszített csípő-és térdizület mellett a combot távolítja."
        ]
      },
      {
        "heading": "4. COMB OLDALSÓ IZMAI-COMBPÓLYAFESZÍTŐ",
        "paragraphs": [
          "IZOM-EREDÉS, TAPADÁS FLEXIO, ABDUCTIO, medialis ROTATIO"
        ]
      },
      {
        "heading": "CSÍPŐIZÜLET MOZGATÓK-ÖSSZEFOGLALÁS",
        "paragraphs": [
          "HAJLÍTÁS (FLEXIO)-FESZÍTÉS (EXTENSIO) Csípőhorpasz izom Középső farizom, elülső rostok A csípőhorpasz és a Szabóizom között és mögött max. flexiókor előtűnik Fésűsizom Középső farizom, hátulsó rostok Nagy combközelítő izom Szabóizom Képen nem látszik:"
        ],
        "bullets": [
          "Egyenes combizom",
          "Combpólyafeszítő izom",
          "Karcsúizom A képen nem látszik:",
          "Nagy farizom",
          "Combhajlító izmok: (zárt láncban működve) Kétfejű combizom Féliginas izom Félighártyás izom TÁVOLÍTÁS (ABDUCTIO)-KÖZELÍTÉS (ADDUCTIO) Kis farizom Középső farizom Hosszú combközelítő izom Fésűsizom Rövid combközelítő izom Nagy farizom Combpólyafeszítő izom Nagy combközelítő izom Karcsúizom MEDIÁLIS ROTÁCIÓ-LATERÁLIS ROTÁCIÓ (BEFELÉ FORGATÓK)-KIFELÉ FORGATÓK MEDIÁLIS Rotátor izmok: -Kis-és közép farizom (elülső rostjai) -Combpólyafeszítő izom -Nagy combközelítő izom -Félighártyás izom -Egyenes combizom LATERÁLIS Rotátor izmok -Kis-és közép farizmok (hátulsó rostjai) -Hosszú- és rövid combközelítő izom",
          "Csípőhorpasz izom -Fésűsizom -Szabóizom"
        ]
      },
      {
        "heading": "TÉRDÍZÜLET MOZGATÓK-ÖSSZEFOGLALÁS",
        "paragraphs": [
          "HAJLÍTÁS (FLEXIO)-FESZÍTÉS (EXTENSIO) Kétfejú combizom Félighártyás izom Külső vaskosizom Féliginas izom Belső vaskosizom Szabóizom Egyenes combizom A képen nem látható: Kétfejű lábikraizom, Karcsúizom A képen nem látható: Középső vaskosizom LATERALIS ROTATIO- MEDIALIS ROTATIO (KIFELÉ FORGATÓK)-(BEFELÉ FORGATÓK) Szabóizom Féliginas izom Karcsúizom izom Félighártyás izom Kétfejú combizom-hosszú fej Kétfejú combizom-rövid fej"
        ]
      },
      {
        "heading": "LÁBSZÁRIZMOK",
        "paragraphs": [
          "A lábak támasztják alá az ember testet, a lábak a helyváltoztatás (lokomóció) kulcsfontosságú szervei.",
          "A lábat mozgató legfontosabb izmok a lábszáron találhatóak.",
          "A lábszára, bokák és a lábak befolyásolják a testtartás, ugyanakkor a testtatartás mélyrehatóan befolyásolja azokat.",
          "Kiegyensúlyozott testtartás esetén a testtömeg közvetlenül egy, a boka előtt elhelyezkedő ponton nyugszik-azaz a súlyvonal itt halad át.",
          "Ha a testtömeg (súlyvonal) ez elé a pont elé kerül, akkor a lábikra és láb izmanak folyamatosan dolgozni kell, hogy a test ne bukjon előre.",
          "A láb legfontosabb mozgása bokaízületben a plantárflexió (hajlítás a talp felé) illetve a dorsálflexio (hajlítás a lábhát irányába). Ezek a helyváltoztatás (lokomóció) kulcsfontosságú mozgásai a lábszáron és lábon lévő izmok bonyolult működése által. A helyváltoztatás során a test tömegét egymást követően áthelyezzük hátulról előre, miközben a mozgás fokozatosan előre halad a sarok lehelyezéséről egészen a lábujjak működéséig az elrugaszkodásban. Ezt a finom koordinált működését számos egyéb mozgásform is igényli-pl. Futás, mászás, tánc stb.",
          "Háromfejű lábikraizom-”Vádli” Kétfejű lábikraizom Gázlóizom Elülső sípcsonti izom Házi feladat: kikeresni az eredés és tapadási pontokat! (Elülső sípcsonti izom, Kétfejű lábikraizom, Gázlóizom) Kérdések:"
        ],
        "bullets": [
          "Hány ízületet hidal át a Gázlóizom?",
          "Hány ízületet hidal át a Kétfejű lábikraizom?"
        ]
      }
    ]
  }
];

export const ANATOMIA_FLASHCARDS: Flashcard[] = [
  {
    "id": "ana-fc-001",
    "subjectId": "anatomia",
    "topic": "Tájékozódás az emberi testen",
    "question": "Mi az emberi test felépítésének két alapvető jellemzője?",
    "answer": "A **kétoldali részarányosság** (**bilaterális szimmetria**), amely szerint a test egy nyílirányú síkkal két tükörképi félre osztható (pl. két szem, két végtag), valamint a **szelvényezettség** (**metameria**), amely a törzs hasonló szelvényekből való felépülését jelenti (pl. csigolyák, bordák, gerincvelői idegek).",
    "latinTerms": [
      "bilateralis-szimmetria",
      "metameria"
    ],
    "tip": "Bár a fejlődés elején a szimmetria teljes, a belső szerveknél (szív, máj, lép, gyomor) később aszimmetria alakul ki.",
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-002",
    "subjectId": "anatomia",
    "topic": "Tájékozódás az emberi testen",
    "question": "Melyik a három alapvető anatómiai sík, és merre haladnak?",
    "answer": "1) **Nyílirányú (sagittalis) sík**: függőlegesen elölről hátra halad (jobb–bal fél). 2) **Homlokirányú (frontalis) sík**: függőlegesen, a homlokkal párhuzamosan (elülső–hátulsó fél). 3) **Vízszintes (horizontalis / transversalis) sík**: egyenes álláskor a talajjal párhuzamos (felső–alsó fél).",
    "latinTerms": [
      "sagittalis",
      "frontalis",
      "transversalis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-003",
    "subjectId": "anatomia",
    "topic": "Tájékozódás az emberi testen",
    "question": "Mit jelentenek a medialis–lateralis és a proximalis–distalis irányjelzések?",
    "answer": "A **medialis** a test középsíkjához közelebb, a **lateralis** attól távolabb eső helyzetet jelöl. A **proximalis** (törzshöz közelebbi, pl. könyök) és **distalis** (törzstől távolabbi, pl. csukló) fogalmakat kizárólag a **végtagokon** használjuk.",
    "latinTerms": [
      "medialis-lateralis",
      "proximalis-distalis"
    ],
    "tip": "Végtagizmoknál az eredés (origo) mindig proximalis, a tapadás (insertio) mindig distalis!",
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-004",
    "subjectId": "anatomia",
    "topic": "Sejttan",
    "question": "Mi a mitokondrium szerepe, és mennyi ATP-t termel naponta a testünk?",
    "answer": "A **mitokondrium** „a sejt erőműve”, amely oxigén segítségével égeti el a tápanyagokat (cukrot, zsírt), és **aerob** úton **ATP**-t állít elő. Mivel az ATP nem raktározható nagy mennyiségben, az egész test naponta kb. **160 kg ATP-t** termel és használ fel.",
    "latinTerms": [],
    "tip": "Az „energiazabáló” szervek (szív, máj, agy, izomzat) kiemelkedően sok mitokondriumot tartalmaznak.",
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-005",
    "subjectId": "anatomia",
    "topic": "Sejttan",
    "question": "Mi a különbség a durva (rER) és a sima (sER) endoplazmatikus retikulum között?",
    "answer": "A **durva felszínű ER (rER)** felszínén riboszómák ülnek, ahol a **fehérjeszintézis** zajlik. A **sima felszínű ER (sER)** a transzportfolyamatokért, elsősorban ionok (pl. izomösszehúzódáshoz szükséges **Ca²⁺-ion**) szállításáért felel.",
    "latinTerms": [],
    "isExamQuestion": false
  },
  {
    "id": "ana-fc-006",
    "subjectId": "anatomia",
    "topic": "Szövettan",
    "question": "Melyik a négy alapszövet, és mi a közös szerkezeti jellemzője a kötőszöveteknek?",
    "answer": "A négy alapszövet: **hámszövet** (fedő-, mirigy-, pigment-, érzékhám), **kötő- és támasztószövet** (valódi kötőszövet, zsír-, porc-, csontszövet, vér), **izomszövet** és **idegszövet**. Minden kötőszövet **sejtekből** (pl. fibroblasztok) és **sejtközötti állományból** (mátrix + kollagén, rugalmas és retikuláris rostok) áll.",
    "latinTerms": [],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-007",
    "subjectId": "anatomia",
    "topic": "Szövettan",
    "question": "Hogyan hat a mozgáshiány és az edzés a kollagénrostokra és a fibroblasztokra?",
    "answer": "Az edzés („stressz”) egyenes arányban növeli a kollagénrostok közötti **cross-linkek** (összeköttetések) számát. A kollagént építő **fibroblasztok** oxigénfüggők: tartós fekvéskor 30%-uk, mozgáshiány esetén akár **80%-uk** elpusztul, és tejsav képződik.",
    "latinTerms": [],
    "isExamQuestion": false
  },
  {
    "id": "ana-fc-008",
    "subjectId": "anatomia",
    "topic": "Szövettan",
    "question": "Milyen három porcszövet-típust különböztetünk meg, és hol találhatók?",
    "answer": "1) **Üvegporc (hyalin porc)**: homogén alapállomány elfedi a kollagénrostokat, nagy nyomási szilárdságú (pl. ízületi felszínek). 2) **Kollagén rostos porc**: nyomó- és húzóerőnek is ellenáll (pl. csigolyaközti porckorongok). 3) **Rugalmas rostos porc**: nagy deformációknak kitett helyeken (pl. fülkagyló, gégefedő).",
    "latinTerms": [
      "discus-intervertebralis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-009",
    "subjectId": "anatomia",
    "topic": "Szövettan",
    "question": "Mi a szinoviális A-, B- és AB-sejtek feladata, és mennyi idő a synovia regenerációja?",
    "answer": "A **B-sejtek** termelik a szinoviális folyadék (**Synovia**) 80%-át, az **A-sejtek** kiszűrik és eltávolítják belőle a salak- és idegen anyagokat, az **AB nullsejtek** pedig szükség szerint A- vagy B-sejtté alakulnak. A synovia teljes újraépülése terhelés után **3–9 nap**.",
    "latinTerms": [
      "synovia"
    ],
    "tip": "Figyelem! A synovia lassabban regenerálódik, mint az izom — ezért a hirtelen túlterhelés porckopáshoz vezet!",
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-010",
    "subjectId": "anatomia",
    "topic": "Szövettan",
    "question": "Mi a különbség a stabil és a depó (labilis), illetve a barna és sárga zsírszövet között?",
    "answer": "A **stabil zsírszövet** mechanikai védőszerepet lát el (tenyér, talp) és éhezéskor sem tűnik el, míg a **depó zsírszövet** energiaraktár és éhezéskor lebomlik. A **barna zsírszövet** sok mitokondriumot tartalmaz (hőtermelés újszülötteknél), a **sárga zsírszövet** főként raktár és támasztó.",
    "latinTerms": [],
    "isExamQuestion": false
  },
  {
    "id": "ana-fc-011",
    "subjectId": "anatomia",
    "topic": "Csonttan",
    "question": "Hány csont alkotja az emberi csontvázat, és hogyan oszlik fel?",
    "answer": "A felnőtt csontváz (**skeleton**) **206** (205–208) csontból áll, ami a testtömeg kb. **10%-át** teszi ki. Két fő része a **tengelycsontváz** (fej, nyak, törzs) és a **függelékcsontváz** (felső és alsó végtagok).",
    "latinTerms": [
      "cranium",
      "columna-vertebralis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-012",
    "subjectId": "anatomia",
    "topic": "Csonttan",
    "question": "Mi a csontszövet kémiai összetétele, és melyik három sejttípus építi fel?",
    "answer": "A sejtközötti állomány kb. **40% víz** és **60% szilárd anyag**; utóbbi **35% szerves** (**ossein** — rugalmasság) és **65% szervetlen** só (kalcium- és magnézium-foszfát — szilárdság). Sejtjei: csontképző **osteoblast**, érett **osteocyta** és csontfaló **osteoclast**.",
    "latinTerms": [
      "osteon"
    ],
    "tip": "Gyermekkorban magasabb a szerves arány (rugalmasabb csont), időskorban a szervetlen (törékenyebb).",
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-013",
    "subjectId": "anatomia",
    "topic": "Csonttan",
    "question": "Hogyan szabályozzák a hormonok a vér és a csont kalciumszintjét?",
    "answer": "A vér normál kalciumszintje **1,8–2,6 mmol/L**. A pajzsmirigy **kalcitonin** hormonja bent tartja a kalciumot a csontokban, míg a mellékpajzsmirigy **parathormonja** az **osteoclastok** aktiválásával kalciumot szabadít fel a csontból a vérbe.",
    "latinTerms": [],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-014",
    "subjectId": "anatomia",
    "topic": "Csonttan",
    "question": "Mi a csonthártya (Periosteum) feladata, és mi történik nélküle?",
    "answer": "A **Periosteum** az ízületi porcfelszínek kivételével minden csontot beborít; ereket, érző idegeket és belső rétegében **osteoblastokat** tartalmaz. Védi, táplálja a csontot, valamint végzi a **vastagságbeli növekedést** és a törések gyógyulását — **csonthártyától megfosztva a csont elpusztul**.",
    "latinTerms": [
      "periosteum"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-015",
    "subjectId": "anatomia",
    "topic": "Csonttan",
    "question": "Mi az osteon (Havers-rendszer), és hogyan hat a sport a csontsűrűségre?",
    "answer": "Az **Osteon** a tömör csontszövet egysége: az ereket és idegeket vezető **Havers-csatorna** és az azt körülvevő koncentrikus lemezrendszer (amelyeket a **Volkmann-csatornák** kötnek össze). A csontsűrűség kb. **30 éves korig** növelhető hatékonyan gravitáció elleni, terheléses sportokkal (pl. torna), míg az úszás a felhajtóerő miatt alig növeli.",
    "latinTerms": [
      "osteon"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-016",
    "subjectId": "anatomia",
    "topic": "Koponya",
    "question": "Mi az agykoponya (Cranium) négy feladata, és milyen csontösszeköttetései vannak?",
    "answer": "A **Cranium** feladatai: 1) az agy (**Cerebrum**) védelme, 2) az érzékszervek védelme, 3) a légzési bemenet, 4) a táplálékfelvétel. Összeköttetései a nem mozgatható varratok (**Syndesmosis – Sutura**) és az egyetlen valódi ízület (**Diarthrosis**), az állkapocsízület (**Articulatio temporo-mandibularis**).",
    "latinTerms": [
      "cranium",
      "cerebrum",
      "syndesmosis-sutura",
      "diarthrosis",
      "articulatio-temporomandibularis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-017",
    "subjectId": "anatomia",
    "topic": "Gerincoszlop",
    "question": "Hány csigolyából és szakaszból épül fel a gerincoszlop (Columna vertebralis)?",
    "answer": "A **Columna vertebralis** **33–35 csigolyából** (24 valódi mozgékony csigolya) áll: **7 nyaki** (C1–C7), **12 háti** (Th1–Th12), **5 ágyéki** (L1–L5), **5 összecsontosodott keresztcsonti** (**Os sacrum**) és **3–6 farokcsigolya** (**Os coccygis**).",
    "latinTerms": [
      "columna-vertebralis",
      "vertebra",
      "os-sacrum",
      "os-coccygis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-018",
    "subjectId": "anatomia",
    "topic": "Gerincoszlop",
    "question": "Mi a különlegessége az első két nyakcsigolyának (Atlas és Axis)?",
    "answer": "Az **Atlas (C1)** a nyakszirtcsonttal **tojásízületet** alkot (bólintás: anteflexio–retroflexio, ingatás: lateroflexio), az **Axis (C2)** pedig az atlasszal **forgóízületet** képez (fejforgatás: rotatio). Sem a koponya és az atlas, sem az atlas és az axis között **nincs porckorong**!",
    "latinTerms": [
      "atlas",
      "axis",
      "rotatio"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-019",
    "subjectId": "anatomia",
    "topic": "Gerincoszlop",
    "question": "Hogyan táplálkozik a csigolyaközti porckorong (Discus intervertebralis), és hány darab van belőle?",
    "answer": "A gerincben **23 porckorong** található (C2-től a keresztcsontig; a háti szakaszon a legvékonyabbak, az ágyékin a legvastagabbak). Külső kollagén rostos gyűrűből és belső kocsonyás magból áll; **ereket és idegeket nem tartalmaz**, ezért a váltakozó terhelés–tehermentesítés (mozgás) során **diffúzióval** táplálkozik.",
    "latinTerms": [
      "discus-intervertebralis",
      "synchondrosis"
    ],
    "tip": "Figyelem! Az ülőmunka és a mozgáshiány elzárja a porckorong tápanyagellátását, korai kopáshoz vezetve.",
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-020",
    "subjectId": "anatomia",
    "topic": "Gerincoszlop",
    "question": "Melyek a gerinc élettani görbületei, és milyen sorrendben alakulnak ki gyermekkorban?",
    "answer": "A felnőtt gerinc kettős S-görbülete: **nyaki lordosis** (előre), **háti kyphosis** (hátra), **ágyéki lordosis** (előre) és **keresztcsonti kyphosis**. Születéskor háti kyphosis látható → 2–3 hónaposan (fejemelés) nyaki lordosis → felüléskor háti kyphosis → felálláskor ágyéki lordosis.",
    "latinTerms": [
      "columna-vertebralis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-021",
    "subjectId": "anatomia",
    "topic": "Gerincvédelem",
    "question": "Mi az edző kompetenciahatára akut porckorongsérv esetén, és mi az ajánlott has–hát erősítési arány?",
    "answer": "Akut porckorongsérv esetén kizárólag **orvos és gyógytornász** foglalkozhat a pácienssel (edzői kompetenciahatár átlépése tilos; kiszakadt sérv után 6–8 hónap a visszatérés). Preventív gerinctornában a **has- és hátizom-erősítés aránya mindig 1:2** legyen.",
    "latinTerms": [
      "discus-intervertebralis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-022",
    "subjectId": "anatomia",
    "topic": "Mellkas",
    "question": "Hogyan csoportosítjuk a 12 pár bordát (Costae), és mely részei vannak a szegycsontnak (Sternum)?",
    "answer": "A bordák csoportjai: **I–VII. valódi bordák** (*costae verae* — külön porccal a szegycsonthoz), **VIII–X. álbordák** (*costae spuriae* — egymáshoz, majd közösen a szegycsonthoz) és **XI–XII. lengőbordák** (csak a gerinchez ízesülnek). A **Sternum** három része a **markolat**, a **test** és a **kardnyúlvány**.",
    "latinTerms": [
      "thorax",
      "costae",
      "sternum"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-023",
    "subjectId": "anatomia",
    "topic": "Felső végtag csontjai",
    "question": "Mi alkotja a vállövet, és mi rögzíti a lapockát (Scapula) a mellkashoz?",
    "answer": "A vállövet elöl a **kulcscsont (Clavicula)**, hátul a **lapocka (Scapula)** alkotja. A törzzsel egyetlen ízületi kapcsolat van (szegycsont–kulcscsont: *sternoclavicularis* ízület); a lapockát a mellkashoz elsősorban az **izomzat** rögzíti rugalmasan!",
    "latinTerms": [
      "clavicula",
      "scapula",
      "sternum"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-024",
    "subjectId": "anatomia",
    "topic": "Felső végtag csontjai",
    "question": "Melyik alkarcsont melyik ízületben meghatározó (Radius vs. Ulna)?",
    "answer": "A **Radius (orsócsont)** a hüvelykujji (laterális) oldalon fekszik, és **egyedüliként vesz részt a csuklóízület** (*Articulatio radiocarpalis*) alkotásában. Az **Ulna (singcsont)** a kisujji (mediális) oldalon van, és a **könyökízület** (*Articulatio cubiti*) fő alkotója.",
    "latinTerms": [
      "radius",
      "ulna",
      "articulatio-cubiti",
      "articulatio-radiocarpalis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-025",
    "subjectId": "anatomia",
    "topic": "Alsó végtag csontjai",
    "question": "Mely csontok összenövéséből jön létre a medencecsont (Os coxae), és mi a különbség a férfi és női medence között?",
    "answer": "Az **Os coxae** a **csípőcsont** (*os ilium*), az **ülőcsont** (*os ischii*) és a **szeméremcsont** (*os pubis*) csontos összenövéséből (**Synostosis**) alakul ki, találkozásuk az **Acetabulum**. A férfi medence magasabb, kártyaszív alakú, hegyesszögű; a női ovális bemenetű, tágabb, finomabb csontú, és a farokcsont nincs összecsontosodva a keresztcsonttal.",
    "latinTerms": [
      "pelvis",
      "os-coxae",
      "acetabulum",
      "symphysis-pubica",
      "synostosis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-026",
    "subjectId": "anatomia",
    "topic": "Alsó végtag csontjai",
    "question": "Hány ponton támaszkodik a lábfej (Pes), és mi az Aponeurosis plantaris szerepe?",
    "answer": "A lábfej statikailag **3 ponton** támaszkodik a talajra, amelyeket a **hosszanti** és a **haránt boltozat** köt össze. A talpi felszínt az erős kötőszövetes talpi bőnye (**Aponeurosis plantaris** / plantáris fascia) védi és segíti a lábboltozat fenntartását.",
    "latinTerms": [
      "aponeurosis-plantaris",
      "talus",
      "calcaneus"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-027",
    "subjectId": "anatomia",
    "topic": "Csontösszeköttetések",
    "question": "Melyik a három folyamatos csontösszeköttetési típus (Synarthrosis), és mondj példát mindegyikre!",
    "answer": "1) **Kötőszövetes (Syndesmosis)**: koponyavarratok (*sutura*), fogak beékelődése. 2) **Porcos (Synchondrosis)**: kis mozgást engedő csigolyaközti porckorongok, szeméremcsonti *symphysis pubica*. 3) **Csontos (Synostosis)**: keresztcsont (*os sacrum*), medencecsont (*os coxae*).",
    "latinTerms": [
      "syndesmosis-sutura",
      "synchondrosis",
      "synostosis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-028",
    "subjectId": "anatomia",
    "topic": "Ízülettan",
    "question": "Melyik a megszakított csontkapcsolat (Diarthrosis / ízület) hat állandó alkotórésze?",
    "answer": "1) **Ízületi felszínek** (*facies articularis*: fej és vápa), 2) **Ízületi porc** (*cartilago articularis*), 3) Kétrétegű **ízületi tok** (*capsula articularis*), 4) **Ízületi szalagok** (**Ligamentum**), 5) Hajszálvékony **ízületi üreg** (*cavum articulare*) és 6) **Ízületi nedv** (**Synovia**).",
    "latinTerms": [
      "diarthrosis",
      "ligamentum",
      "synovia"
    ],
    "tip": "Járulékos (nem minden ízületben lévő) részek: discusok, meniscusok és nyálkatömlők (bursae synoviales).",
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-029",
    "subjectId": "anatomia",
    "topic": "Ízülettan",
    "question": "Miért különösen veszélyes az ízületi porc sérülése (a 4 „nincs” szabály)?",
    "answer": "Az ízületi porcban **nincsenek vérerek** (csak diffúzióval táplálkozik), **nincs sejtosztódás** (a sérülés örökre ott marad), **nincsenek idegek** (kopáskor nem fáj!), és **nincsenek immunsejtek** (védtelen a fertőzésekkel szemben). Ezért alapelv: **terhelni, de nem túlterhelni!**",
    "latinTerms": [
      "synovia"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-030",
    "subjectId": "anatomia",
    "topic": "Ízülettan",
    "question": "Melyik három ízületben borítja kivételesen rostos porc (és nem üvegporc) az ízfelszíneket?",
    "answer": "Az **állkapocsízületben** (**Articulatio temporo-mandibularis**), a **szegy-kulcscsonti ízületben** (*articulatio sternoclavicularis*) és a **keresztcsont-csípőcsonti ízületben** (*articulatio sacroiliaca*).",
    "latinTerms": [
      "articulatio-temporomandibularis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-031",
    "subjectId": "anatomia",
    "topic": "Ízülettan",
    "question": "Melyik a szervezet legmozgékonyabb, és melyik a sportolóknál legsérülékenyebb ízület?",
    "answer": "A legmozgékonyabb a soktengelyű gömbízületként működő **vállízület (Articulatio humeri)**. A sportolóknál legsérülékenyebb (és a könyök mellett legösszetettebb) az összetett csapó-forgó **térdízület (Articulatio genus)**.",
    "latinTerms": [
      "articulatio-humeri",
      "articulatio-genus"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-032",
    "subjectId": "anatomia",
    "topic": "Ízülettan",
    "question": "Mi a különbség a supinatio és a pronatio között az alkaron?",
    "answer": "**Hanyintáskor (Supinatio)** az alkarcsontok párhuzamosak, a tenyér előre (hajlított könyöknél felfelé) néz. **Borintáskor (Pronatio)** kizárólag az orsócsont (**Radius**) fordul át, az alkarcsontok keresztezik egymást, a kézhát néz előre (hajlított könyöknél a tenyér lefelé).",
    "latinTerms": [
      "supinatio-pronatio",
      "radius",
      "ulna"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-033",
    "subjectId": "anatomia",
    "topic": "Ízülettan",
    "question": "Mi a meniscusok szerepe a térdízületben, és mikor lehetséges a térd rotációja?",
    "answer": "A belső és külső porcsarlók (**Meniscus medialis et lateralis**) kiegyenlítik a domború combcsont- és lapos sípcsont-condylusok eltérését, rugalmasan csillapítják az ütéseket. A térd kifelé–befelé forgatása (rotatio) **csak hajlított térd mellett** (leginkább 90°-nál) lehetséges.",
    "latinTerms": [
      "articulatio-genus",
      "meniscus",
      "femur",
      "tibia"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-034",
    "subjectId": "anatomia",
    "topic": "Ízülettan",
    "question": "Melyik két ízület alkotja a bokát, és milyen mozgások zajlanak bennük?",
    "answer": "1) **Felső ugróízület (Articulatio talocruralis)**: tibia, fibula (bokavilla) és **Talus** → talpi és lábháti hajlítás (**plantarflexio – spicc**, **dorsalflexio – pipa**). 2) **Alsó ugróízület**: talus, **Calcaneus** és sajkacsont → **everzió–inverzió** (pronáció–szupináció).",
    "latinTerms": [
      "articulatio-talocruralis",
      "talus",
      "calcaneus",
      "tibia",
      "fibula"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-035",
    "subjectId": "anatomia",
    "topic": "Ízülettan",
    "question": "Hogyan osztályozzuk az ízületeket a mozgástengelyek száma szerint?",
    "answer": "**Egytengelyű**: csapó/henger és forgó/kerék ízület (pl. ujjpercek, könyök alrészei). **Kéttengelyű**: tojásízület (pl. csukló) és nyeregízület (pl. hüvelykujj). **Három-/soktengelyű**: gömbízület (pl. vállízület) és dióízület (pl. csípőízület).",
    "latinTerms": [
      "articulatio-humeri",
      "articulatio-coxae",
      "articulatio-radiocarpalis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-036",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "question": "Miben különbözik a simaizom, a szívizom és a harántcsíkolt vázizom?",
    "answer": "A **simaizom** egymagvú, nincs harántcsíkolata, vegetatív beidegzésű, lassú de tartós (zsigerek). A **szívizom** Y alakban elágazó egymagvú sejtekből áll (**Eberth-féle vonalak**), van harántcsíkolata, vegetatív. A **harántcsíkolt vázizom** több száz magot tartalmazó izomrost, **akaratlagos (szomatikus)**, gyors de gyorsan fárad.",
    "latinTerms": [
      "sarcolemma",
      "myocardium"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-037",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "question": "Mi a szarkomer (Sarcomer), és hogyan jön létre az izomösszehúzódás molekuláris szinten?",
    "answer": "A **Sarcomer** a myofibrillum két Z-lemez közötti kontraktilis alapegysége, amelyet a vékony **aktin** (I-csík) és a vastag **miozin** (A-csík) fehérjeszálak alkotnak. Ingerületkor **Ca²⁺-ion** hatására a **troponin–tropomiozin** komplex felszabadítja az aktin kötőhelyeit, és a miozinfejek ATP segítségével elcsúsztatják egymáson a szálakat.",
    "latinTerms": [
      "sarcomer",
      "sarcolemma"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-038",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "question": "Mi a motoros egység (mozgatóegység) és a „mindent vagy semmit” elv?",
    "answer": "A **motoros egység** egy gerincvelői mozgató idegsejt (**motoneuron**), az axonja és az általa beidegzett izomrostok összessége (finom mozgásnál 3–4 rost, gerincfeszítőnél 100–200 rost). A **„mindent vagy semmit” elv** szerint egy izomrost küszöb feletti ingerre maximálisan összehúzódik, alatta egyáltalán nem reagál.",
    "latinTerms": [
      "neuron",
      "axon",
      "synapsis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-039",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "question": "Mi a különbség az izomorsó és a Golgi-ínorsó (GTO) működése között?",
    "answer": "Az **izomorsó** az izomrostokkal párhuzamosan fut, hirtelen nyúlásra **összehúzódást** vált ki (**miotatikus / nyújtási reflex**, pl. patella-reflex). A **Golgi-ínorsó** az izom–ín átmenetben található, nagyobb küszöbingerű: veszélyes feszüléskor **ellazítja** az izmot (**inverz miotatikus reflex / autogén gátlás**).",
    "latinTerms": [],
    "tip": "A stretching és az SMR henger a Golgi-ínorsó autogén gátlására épül!",
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-040",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "question": "Mitől függ az izom rövidülésének mértéke és az erőkifejtés nagysága?",
    "answer": "Az izom **rövidülésének mértéke** a **rostok hosszától** függ, míg az izom **erőkifejtése** a **rostok számának (keresztmetszetének)** a függvénye. Emellett az erőt növeli a bekapcsolt motoros egységek száma és az impulzussűrűség (5–50/mp).",
    "latinTerms": [
      "origo-insertio"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-041",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "question": "Mi az izompólya (Fascia) összetétele, funkciója, és hogyan tesztelhető?",
    "answer": "A **Fascia** kb. **70% vízből**, kollagénből, elasztinból és vízmegkötő proteoglikánokból álló 3D-s kötőszöveti háló. Segíti az izmok elcsúszását, tartja a szerveket és a testtartást; 1 hét inaktivitás alatt 15–20%-ot leépül. A kézfejen végzett 5 mp-es csippentéses **visszapattanás-teszt** 2 mp alatt normális.",
    "latinTerms": [
      "fascia"
    ],
    "isExamQuestion": false
  },
  {
    "id": "ana-fc-042",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "question": "Hasonlítsd össze az I. típusú (lassú/vörös) és a II. típusú (gyors/fehér) izomrostokat!",
    "answer": "Az **I. típusú (lassú/vörös)** rostok (60–90 ms) sok mioglobint és mitokondriumot tartalmaznak, **aerob** anyagcseréjűek, kitartók (törzsizmok). A **II. típusú (gyors/fehér)** rostok (20–40 ms) **anaerob** glikolízissel működnek, gyorsak de hamar fáradnak (végtagok hosszú izmai). A rost arány örökletes, de tömegük edzéssel fejleszthető.",
    "latinTerms": [],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-043",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "question": "Melyik a három izomkontrakciós típus mechanikai szempontból?",
    "answer": "1) **Izotóniás kontrakció**: a külső erő kisebb, az izom megrövidül. 2) **Izometriás (statikus) kontrakció**: az izom hossza állandó marad, csak a belső feszülése (tónusa) nő. 3) **Auxotóniás tevékenység**: passzív nyújtás közben nő az izom feszülése.",
    "latinTerms": [],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-044",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "question": "Mi a különbség a tónusos és a fázisos izmok között, és mi az edzési sorrend izomdiszbalansznál?",
    "answer": "A **tónusos izmok** (vörös rostok, testtartás) **rövidülésre és túlfeszülésre** hajlamosak (pl. m. pectoralis major, m. iliopsoas, hamstringek, vádli) → **NYÚJTANI** kell őket! A **fázisos izmok** (fehér rostok, mozgásvégrehajtás) **gyengülésre** hajlamosak (pl. rombuszizmok, hasizmok, nagy farizom) → **ERŐSÍTENI** kell őket! Alapszabály: **a nyújtás megelőzi az erősítést**.",
    "latinTerms": [
      "m-pectoralis-major",
      "m-iliopsoas",
      "m-gluteus-maximus",
      "m-rhomboideus"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-045",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "question": "Mit jelentenek az agonista, antagonista, szinergista és neutralizáló izom fogalmak?",
    "answer": "Az **agonisták** a mozgást végrehajtó, a **szinergisták** az együttműködő társizmok, az **antagonisták** az ellentétes hatású izmok, a **neutralizálók** pedig a nem kívánt részműködést közömbösítik. Ez mindig mozgásfüggő (pl. a széles hátizom és nagy mellizom karok előre közelítésénél antagonista, fejszecsapásnál szinergista).",
    "latinTerms": [
      "m-latissimus-dorsi",
      "m-pectoralis-major"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-046",
    "subjectId": "anatomia",
    "topic": "Törzs izmai",
    "question": "Melyik a négy hasizom kívülről befelé, és miben különbözik a külső és belső ferde hasizom forgató hatása?",
    "answer": "Sorrend kívülről befelé: **M. rectus abdominis**, **M. obliquus externus abdominis**, **M. obliquus internus abdominis**, **M. transversus abdominis**. Egyoldali összehúzódáskor mindkét ferde hasizom saját oldalra hajlít, de a **külső ferde ELLENOLDALRA**, míg a **belső ferde SAJÁT OLDALRA** forgatja a törzset!",
    "latinTerms": [
      "m-rectus-abdominis",
      "m-obliquus-externus-abdominis",
      "m-obliquus-internus-abdominis",
      "m-transversus-abdominis",
      "linea-alba"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-047",
    "subjectId": "anatomia",
    "topic": "Törzs izmai",
    "question": "Mely izmok végzik leginkább a csigolyák szegmentstabilizációját?",
    "answer": "A mély hátizmok transversospinalis rendszeréhez tartozó **sokbahasadt izom (M. multifidus)** (és a *m. rotatores*), valamint a legmélyebb hasizomréteg, a **haránt hasizom (M. transversus abdominis)**.",
    "latinTerms": [
      "m-multifidus",
      "m-transversus-abdominis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-048",
    "subjectId": "anatomia",
    "topic": "Törzs izmai",
    "question": "Mi a csuklyásizom (M. trapezius) eredése, tapadása és három rostcsoportjának működése?",
    "answer": "**Ered**: nyakszirtcsonttól a XII. háti csigolya tövisnyúlványáig. **Tapad**: kulcscsont külső harmada, vállcsúcs, lapockatövis. **Működés**: felső rostok vállat emelnek (tónusos), középsők zárják a lapockát („katonás tartás”, fázisos), alsók süllyesztik a lapockát (fázisos); az egyetlen törzsizom, amely a vállöv mindkét csontjához kapcsolódik.",
    "latinTerms": [
      "m-trapezius",
      "clavicula",
      "scapula"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-049",
    "subjectId": "anatomia",
    "topic": "Törzs izmai",
    "question": "Mi a széles hátizom (M. latissimus dorsi) eredése, tapadása és fő működése?",
    "answer": "A test legszélesebb izma. **Ered**: VIII–XII. háti csigolya, ágyéki pólya, 4 alsó borda. **Tapad**: felkarcsont kis gumójának érdességén (a *m. teres major* inával egyesülve). **Működés**: felemelt kart nagy erővel lefelé húzza, a karokat hát mögé viszi és befelé forgatja („farzsebbe nyúlás”).",
    "latinTerms": [
      "m-latissimus-dorsi",
      "m-teres-major",
      "humerus"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-050",
    "subjectId": "anatomia",
    "topic": "Váll és kar izmai",
    "question": "Melyik négy izom alkotja a rotátorköpenyt, hol tapadnak, és mi a fő működésük?",
    "answer": "Külső kifelé forgatók (mind a **felkarcsont nagy gumóján** tapadnak): **M. supraspinatus** (távolításban is segít), **M. infraspinatus**, **M. teres minor**. Belső befelé forgató (a **kis gumón** tapad): **M. subscapularis**. Fő feladatuk a rendkívül mozgékony vállízület dinamikus stabilizálása.",
    "latinTerms": [
      "m-supraspinatus",
      "m-infraspinatus",
      "m-teres-minor",
      "m-subscapularis",
      "articulatio-humeri"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-051",
    "subjectId": "anatomia",
    "topic": "Váll és kar izmai",
    "question": "Mi a kétfejű karhajlító (M. biceps brachii) és a háromfejű karfeszítő (M. triceps brachii) fő különbsége?",
    "answer": "A **M. biceps brachii** (Tapad: orsócsont érdessége) mindkét fejével két ízületet hidal át: hajlítja a könyököt, hajlított könyöknél erőteljesen **supinálja** az alkart és hajlítja a vállat. A **M. triceps brachii** (Tapad: singcsont könyökkampója, *olecranon*) feszíti a könyököt, és csak a hosszú feje hidal át két ízületet (hátrahúzza a kart).",
    "latinTerms": [
      "m-biceps-brachii",
      "m-triceps-brachii",
      "radius",
      "ulna"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-052",
    "subjectId": "anatomia",
    "topic": "Csípő izmai",
    "question": "Mely két izomból áll a csípőhorpaszizom (M. iliopsoas), és mit okoz a megrövidülése?",
    "answer": "A **M. psoas major** (Th12, L1–L4 csigolyák) és a **M. iliacus** (csípőárok) egyesülve a combcsont **kis tomporán** tapad; ez a legerősebb csípőhajlító (a *m. gluteus maximus* antagonistája). A sok üléstől való megrövidülése előrebillenti a medencét, fokozza az **ágyéki lordózist** és túlterheli a derekat, térdet, bokát.",
    "latinTerms": [
      "m-iliopsoas",
      "m-gluteus-maximus",
      "femur"
    ],
    "tip": "Nyújtott lábemelésnél főként a m. iliopsoas dolgozik, ezért hasizomedzéskor inkább a gerincet hajlítsuk!",
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-053",
    "subjectId": "anatomia",
    "topic": "Csípő izmai",
    "question": "Mi a körtealakú izom (M. piriformis) klinikai jelentősége?",
    "answer": "A **M. piriformis** (keresztcsont → nagy tompor) a csípő elsődleges kifelé forgatója, és pontosan alatta fut az **ülőideg (*nervus ischiadicus*)**. Ha ez a tónusos izom zsugorodik, nyomja az ülőideget, ami gerincsérvre megtévesztésig hasonlító, lábujjakig sugárzó fájdalmat okozhat.",
    "latinTerms": [
      "m-piriformis",
      "os-sacrum",
      "femur"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-054",
    "subjectId": "anatomia",
    "topic": "Comb izmai",
    "question": "Mely négy fejből áll a négyfejű combizom (M. quadriceps femoris), hol tapad, és melyik feje kétízületes?",
    "answer": "Négy feje: **m. rectus femoris**, **m. vastus medialis**, **m. vastus intermedius** és **m. vastus lateralis**. Közös ínnal a **Patellán** át a **sípcsont érdességén** (*tuberositas tibiae*) tapad — ez a térd egyetlen feszítője. Kizárólag a **m. rectus femoris** hidal át két ízületet (csípőt is hajlít).",
    "latinTerms": [
      "m-quadriceps-femoris",
      "patella",
      "tibia"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-055",
    "subjectId": "anatomia",
    "topic": "Comb izmai",
    "question": "Mely izmok alkotják a hamstring csoportot, és mi a különbség a forgató hatásuk között?",
    "answer": "A hamstringek (comb hátsó izmai): **M. semitendinosus** (féliginas), **M. semimembranosus** (félighártyás) és **M. biceps femoris** (kétfejű combizom). Mindhárom hajlítja a térdet és feszíti a csípőt, de hajlított térdnél a két „semi” izom **BEFELÉ**, míg a **M. biceps femoris KIFELÉ** forgatja a lábszárat.",
    "latinTerms": [
      "m-biceps-femoris",
      "m-semitendinosus",
      "pes-anserinus"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-056",
    "subjectId": "anatomia",
    "topic": "Comb izmai",
    "question": "Mely három izom tapad a „lúdlábon” (Pes anserinus), és melyik az egyetlen kétízületes combközelítő?",
    "answer": "A sípcsont belső oldalán lévő hármas ínban (**Pes anserinus**) tapad: 1) **M. sartorius** (szabóizom), 2) **M. gracilis** (karcsúizom) és 3) **M. semitendinosus** (féliginas izom). A combközelítők közül kizárólag a **M. gracilis** hidal át két ízületet (csípő és térd).",
    "latinTerms": [
      "pes-anserinus",
      "m-sartorius",
      "m-gracilis",
      "m-semitendinosus"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-057",
    "subjectId": "anatomia",
    "topic": "Lábszár izmai",
    "question": "Hány ízületet hidal át a kétfejű lábikraizom (M. gastrocnemius) és hányat a gázlóizom (M. soleus)?",
    "answer": "Mindkettő a háromfejű lábikraizom (**M. triceps surae**) része, és a közös **Achilles-ínnal (Tendo Achillis)** tapad a sarokcsonton (**Calcaneus**). A **m. gastrocnemius 2 ízületet** (térd és boka — combcsonton ered), míg a **m. soleus csak 1 ízületet** (boka — lábszárcsontokon ered) hidal át!",
    "latinTerms": [
      "m-triceps-surae",
      "tendo-achillis",
      "calcaneus"
    ],
    "tip": "Ez volt a 2020-as előadás házi feladat ellenőrző kérdése — vizsgán is kedvelt!",
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-058",
    "subjectId": "anatomia",
    "topic": "Idegrendszer",
    "question": "Mi a neuron szerkezete, és mi a myelin-hüvely összetétele és feladata?",
    "answer": "A **Neuron** részei a sejttest, a rövid ingerfelvevő **Dendritek**, a hosszú ingerületvezető **Axon** és a neurotranszmittert (pl. acetilkolin) tartalmazó végkészülék. Az axont ölelő **myelin-hüvely** (zsír/omega-3, kevés fehérje és ~8% koleszterin) szigetel, véd és többszörösére gyorsítja a vezetést (akár 100 m/s).",
    "latinTerms": [
      "neuron",
      "dendrit",
      "axon",
      "synapsis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-059",
    "subjectId": "anatomia",
    "topic": "Idegrendszer",
    "question": "Mi a neuroplaszticitás, és milyen tevékenységek aktiválják?",
    "answer": "A **neuroplaszticitás** az agy azon képessége, hogy bár az érett idegsejtek nem osztódnak, tapasztalatokra és ingerekre válaszul **új elektromos kapcsolatokat épít**, megújítja a régieket, és átszervezi működését. Aktiválja a mozgásterápia (koreográfiák, funkcionális mozgásminták, Feldenkrais, Alexander-technika), zene- és rezgésterápia.",
    "latinTerms": [
      "cerebrum",
      "neuron"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-060",
    "subjectId": "anatomia",
    "topic": "Idegrendszer",
    "question": "Mi a különbség a szimpatikus és a paraszimpatikus idegrendszer hatása között?",
    "answer": "A **szimpatikus idegrendszer** aktivitáskor (edzés, verseny, stressz) dominál: növeli a pulzust, légzést, izomvérellátást és élesíti az érzékeket. A **paraszimpatikus idegrendszer** nyugalomban és alváskor uralkodik: csökkenti a pulzust, fokozza az emésztést és az **anabolikus regenerációt** (ekkor történik a fejlődés!).",
    "latinTerms": [],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-061",
    "subjectId": "anatomia",
    "topic": "Idegrendszer",
    "question": "Mi a különbség az intramuszkuláris és az intermuszkuláris koordináció között?",
    "answer": "Az **intramuszkuláris koordináció** az egy izmon belüli izomrostok (motoros egységek) működésének összhangja. Az **intermuszkuláris koordináció** a mozgásban részt vevő különböző izomcsoportok (agonisták, szinergisták, antagonisták) összehangolt együttműködése.",
    "latinTerms": [],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-062",
    "subjectId": "anatomia",
    "topic": "Idegrendszer",
    "question": "Mi a nyúltvelő, a kisagy (Cerebellum) és a hypothalamus fő szerepe?",
    "answer": "A **nyúltvelő** (agytörzs) a légzés, szívműködés és vérnyomás központja. A **Cerebellum (kisagy)** a mozgások harmonizálását, az egyensúlyt és a bonyolult mozgásminták automatizálását végzi. A **Hypothalamus** szabályozza a hő- és folyadékháztartást, a stresszválaszt és a **Hypophysis** működését.",
    "latinTerms": [
      "truncus-cerebri",
      "cerebellum",
      "hypothalamus",
      "hypophysis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-063",
    "subjectId": "anatomia",
    "topic": "Hormonrendszer",
    "question": "Melyek az agyalapi mirigy (Hypophysis) elülső és hátsó lebenyének fő hormonjai?",
    "answer": "Az elülső lebeny (*adenohypophysis*) hormonjai: növekedési hormon (**STH**), pajzsmirigyre (**TSH**), mellékvesére (**ACTH**) és nemi szervekre/tejtermelésre ható (**FSH, LH, LTH**) hormonok. A hátsó lebeny (*neurohypophysis*) fő hormonja a vesében vízvisszaszívást szabályozó **ADH** (antidiuretikus hormon).",
    "latinTerms": [
      "hypophysis"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-064",
    "subjectId": "anatomia",
    "topic": "Keringési rendszer",
    "question": "Melyek a szív (Cor) nyugalmi és terheléses élettani paraméterei, és mi a sportszív?",
    "answer": "Nyugalmi pulzus **60–80/perc**, verőtérfogat **70–80 ml**, nyugalmi perctérfogat **5–7 liter/perc** (intenzív terhelésnél 25 l/perc, élsportolónál >40 l/perc), vérnyomás **100–140 / 70–90 Hgmm**. A **sportszív** hosszú távú állóképességi edzés hatására kialakuló bal kamrai szívizom-megvastagodás, nagyobb verőtérfogattal és gazdaságosabb nyugalmi pulzussal.",
    "latinTerms": [
      "cor",
      "myocardium"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-065",
    "subjectId": "anatomia",
    "topic": "Keringési rendszer",
    "question": "Melyek a szív saját ingerképző- és ingervezető rendszerének állomásai, és miért veszélyes a koszorúér-elzáródás?",
    "answer": "Az ingervezetés útja: **sinus-csomó → pitvar-kamrai csomó → His-nyaláb → Tawara-szárak → Purkinje-rostok**. A szív koszorúerei funkcionális **végartériák** (nincs köztük helyettesítő anasztomózis), ezért elzáródásuk szívizomelhalást (infarktust) okoz.",
    "latinTerms": [
      "cor",
      "myocardium"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-066",
    "subjectId": "anatomia",
    "topic": "Keringési rendszer",
    "question": "Hogyan áramlik a vér a kisvérkörben és a nagyvérkörben, és mi a hemoglobin szerepe?",
    "answer": "A **kisvérkör** a jobb kamrából a tüdőverőéren át a tüdőbe viszi a CO₂-dús vért, majd a 4 *vena pulmonalis* az O₂-dús vért a bal pitvarba juttatja. A **nagyvérkör** a bal kamrából az aortán át látja el a testet, és a jobb pitvarba tér vissza. A vörösvérsejtek **Hemoglobin** molekulái kötik és szállítják az oxigént.",
    "latinTerms": [
      "cor",
      "pulmo",
      "hemoglobin"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-067",
    "subjectId": "anatomia",
    "topic": "Légzőrendszer",
    "question": "Mennyi a nyugalmi légzési perctérfogat és a vitálkapacitás, és hogyan változik a belélegzett levegő O₂/CO₂ aránya?",
    "answer": "Nyugalomban 0,5 l légzéstérfogat × 15/perc = **7–8 l/perc** (terhelésnél akár **100 l/perc**). A **vitálkapacitás** kb. **4,5 liter** (0,5 l respirációs + 2 l komplementer + 2 l tartaléklevegő). Belégzés → kilégzés: O₂ **21% → 16%**, CO₂ **0,03% → 4,04%**.",
    "latinTerms": [
      "pulmo",
      "alveolus"
    ],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-068",
    "subjectId": "anatomia",
    "topic": "Emésztés és enzimek",
    "question": "Milyen hőmérsékleten és pH-n működnek optimálisan az enzimek, és mi ennek a sportszakmai jelentősége?",
    "answer": "A legtöbb enzim optimálisan **38 °C-on** és **7,3-as pH-értéken** működik. Ezért szükséges a **bemelegítés** az izomhőmérséklet 38 °C-ra emeléséhez, és ezért okoz a tejsav-felhalmozódás miatti savasodás (pH-csökkenés) enzimgátlást és helyi izomfáradást.",
    "latinTerms": [],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-069",
    "subjectId": "anatomia",
    "topic": "Izomenergia-ellátás",
    "question": "Sorold fel az izomműködés négy energianyerő rendszerét időtartam szerint!",
    "answer": "1) **ATP–CP (anaerob alaktacid)**: max. **8–9 mp** (intenzív terhelésnél max. 20 mp). 2) **Anaerob glikolízis (laktacid)**: kb. **1 perc** maximális terhelésig, tejsavképződéssel. 3) **Aerob szénhidrát-oxidáció**: 2 perc után, **30–45 percig** domináns. 4) **Aerob zsíroxidáció**: **20–30 perc után** indul intenzíven, **1 óra felett** dominál.",
    "latinTerms": [],
    "tip": "Zsírégető edzéseknek ezért mindig 30 percnél lényegesen hosszabbnak kell lenniük!",
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-070",
    "subjectId": "anatomia",
    "topic": "Izomenergia-ellátás",
    "question": "Hasonlítsd össze az anaerob és az aerob energianyerés helyét, előnyeit és hátrányait!",
    "answer": "Az **anaerob** (sejtplazma) gyors és maximális terhelést enged, de alacsony hatásfokú, rövid ideig tartható, savasodást okoz és zsírt nem éget. Az **aerob** (mitokondrium) későn indul és csak alacsony–közepes intenzitásnál működik, viszont magas hatásfokú, nem képez fárasztó salakanyagot (csak H₂O, CO₂) és zsírokat is felhasznál.",
    "latinTerms": [],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-071",
    "subjectId": "anatomia",
    "topic": "Izomenergia-ellátás",
    "question": "Mikor blokkolódik az izom vérellátása terhelés közben, és miért hatékonyabb a több rövid, aktív szünet?",
    "answer": "Már a maximális erőkifejtés **50%-ánál** blokkolódik az izom vérellátása, így anaerob működésre kényszerül. A **pihenőidő első 1/3-ában** a teljes kipihentség **2/3-a** lezajlik, és könnyed, alacsony intenzitású aktív mozgás közben a regeneráció gyorsabb, ezért több rövidebb aktív szünet hatékonyabb egy hosszú passzívnál.",
    "latinTerms": [],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-072",
    "subjectId": "anatomia",
    "topic": "Sporttáplálkozás",
    "question": "Mi a sportolók ajánlott makrotápanyag-aránya és az egyes tápanyagok energiatartalma?",
    "answer": "Ajánlott arány: **60% komplex szénhidrát** (**4,1 kcal/g**), **25–30% zsír** (**9,3 kcal/g**) és **~15% fehérje** (**4,1 kcal/g**; átlagosan 0,8 g/ttkg, erősportoknál/tömegnövelésnél 2–3 g/ttkg). Az egyszerű cukrok inzulincsúcsa gátolja a zsírégetést!",
    "latinTerms": [],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-073",
    "subjectId": "anatomia",
    "topic": "Sporttáplálkozás",
    "question": "Hogyan hat a folyadékveszteség a teljesítményre, és mi az ajánlott sportital-arány?",
    "answer": "Már **2%-os folyadékveszteség 20%-kal csökkenti** a testi teljesítőképességet, **5%-os** veszteségnél pedig szédülés és keringési zavar lép fel. Ajánlott sportital: **1 rész cukrozatlan gyümölcslé + 3 rész** magnéziumban (>100 mg/l) és káliumban gazdag, enyhe ásványvíz.",
    "latinTerms": [],
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-074",
    "subjectId": "anatomia",
    "topic": "Elsősegélynyújtás",
    "question": "Melyik a tudatvesztés három szintje, és hol tapintjuk a pulzust eszméletlen sérültnél?",
    "answer": "A tudatvesztés szintjei: 1) **Szomnolens** (zavarodott, de kommunikál), 2) **Szopor** (nem kommunikál, de fájdalomra reagál), 3) **Kóma** (teljes tudatvesztés, fájdalomra sem reagál). A pulzust mindig a **nyaki verőéren** tapintjuk (ha nem tapintható, az a keringésmegállás biztos jele!).",
    "latinTerms": [],
    "tip": "Figyelem! Működő szívre SOHA nem szabad mellkasi kompressziót végezni!",
    "isExamQuestion": true
  },
  {
    "id": "ana-fc-075",
    "subjectId": "anatomia",
    "topic": "Elsősegélynyújtás",
    "question": "Mi a teendő hipoglikémiás sokk és epilepsziás roham esetén a fitneszstúdióban?",
    "answer": "**Hipoglikémiás sokknál** (vércukoresés, remegés, >100 pulzus): stabil oldalfekvés, és ha kommunikál, **azonnal cukor** (cukros víz, üdítő, csoki), majd kórházi ellenőrzés. **Epilepsziás rohamnál**: sérülés elleni védelem, **TILOS lefogni** (csonttörés veszélye) és **kezet a szájába dugni**, utána stabil oldalfekvés és orvosi segítség.",
    "latinTerms": [],
    "isExamQuestion": true
  }
];

export const ANATOMIA_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    "id": "ana-q-001",
    "subjectId": "anatomia",
    "topic": "Tájékozódás az emberi testen",
    "type": "multiple-choice",
    "question": "Melyik fogalom jelöli a törzs hosszirányú, hasonló részekből (pl. csigolyákból, bordákból) való felépülését?",
    "options": [
      "Bilaterális szimmetria",
      "Metameria (szelvényezettség)",
      "Steady state (stacionárius állapot)",
      "Neuroplaszticitás"
    ],
    "correctIndex": 1,
    "explanation": "A metameria (szelvényezettség) azt a felépítési elvet jelenti, miszerint a törzs hasonló szegmentumokból épül fel (csigolyák, bordák, gerincvelői idegek)."
  },
  {
    "id": "ana-q-002",
    "subjectId": "anatomia",
    "topic": "Tájékozódás az emberi testen",
    "type": "multiple-choice",
    "question": "Melyik sík osztja a testet jobb és bal félre?",
    "options": [
      "Frontalis (homlokirányú) sík",
      "Horizontalis (vízszintes) sík",
      "Sagittalis (nyílirányú) sík",
      "Transversalis (harántirányú) sík"
    ],
    "correctIndex": 2,
    "explanation": "A sagittalis (nyílirányú) sík függőlegesen, elölről hátra haladva osztja a testet jobb és bal részre."
  },
  {
    "id": "ana-q-003",
    "subjectId": "anatomia",
    "topic": "Tájékozódás az emberi testen",
    "type": "true-false",
    "question": "A végtagokon az izmok eredése (origo) mindig distalis, míg tapadásuk (insertio) mindig proximalis helyzetű.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 1,
    "explanation": "Hamis: a végtagokon az eredés (origo) mindig proximalisan (törzshöz közelebb), a tapadás (insertio) pedig mindig distalisan (törzstől távolabb) található."
  },
  {
    "id": "ana-q-004",
    "subjectId": "anatomia",
    "topic": "Sejttan",
    "type": "multiple-choice",
    "question": "Melyik sejtszervecske felel az aerob ATP-termelésért, és naponta kb. mennyi ATP-t használ fel az emberi test?",
    "options": [
      "Golgi-készülék — kb. 16 kg/nap",
      "Lizoszóma — kb. 60 kg/nap",
      "Mitokondrium — kb. 160 kg/nap",
      "Riboszóma — kb. 5 kg/nap"
    ],
    "correctIndex": 2,
    "explanation": "A mitokondrium „a sejt erőműve”, amely oxigén segítségével termel ATP-t; a szervezet naponta kb. 160 kg ATP-t állít elő és használ fel."
  },
  {
    "id": "ana-q-005",
    "subjectId": "anatomia",
    "topic": "Szövettan",
    "type": "multiple-choice",
    "question": "Mennyi idő szükséges a szinoviális folyadék (Synovia) teljes újraépüléséhez terhelés után?",
    "options": [
      "2–4 óra",
      "12–24 óra",
      "3–9 nap",
      "4–6 hét"
    ],
    "correctIndex": 2,
    "explanation": "A synovia (amelynek 80%-át a B-sejtek termelik) újraépülése 3–9 napot vesz igénybe — jóval többet, mint az izom- vagy energiaraktár-regeneráció."
  },
  {
    "id": "ana-q-006",
    "subjectId": "anatomia",
    "topic": "Csonttan",
    "type": "multiple-choice",
    "question": "Melyik csontsejt bontja le a csontszövetet (felszabadítva a kalciumot a vérbe), és melyik hormon aktiválja ezt a folyamatot?",
    "options": [
      "Osteoblast — kalcitonin",
      "Osteoclast — parathormon",
      "Osteocyta — inzulin",
      "Kondroblaszt — adrenalin"
    ],
    "correctIndex": 1,
    "explanation": "Az osteoclast csontfaló (katabol) sejt, amely a mellékpajzsmirigy parathormonja hatására kalciumot szabadít fel a csontból a vérbe."
  },
  {
    "id": "ana-q-007",
    "subjectId": "anatomia",
    "topic": "Csonttan",
    "type": "multiple-choice",
    "question": "Körülbelül hány éves korig fejleszthető jól a csontsűrűség, és melyik sportág eredményezi a legnagyobb csontsűrűséget a jegyzet szerint?",
    "options": [
      "20 éves korig — úszás",
      "30 éves korig — torna (gravitáció elleni terhelés)",
      "45 éves korig — kerékpározás",
      "50 éves korig — vízi aerobik"
    ],
    "correctIndex": 1,
    "explanation": "A csontsűrűség kb. 30 éves korig növelhető jól, az egyik legnagyobb csontsűrűséggel pedig a tornászok rendelkeznek; az úszásnál a víz felhajtóereje csökkenti a csontot érő nehézségi ingert."
  },
  {
    "id": "ana-q-008",
    "subjectId": "anatomia",
    "topic": "Csonttan",
    "type": "true-false",
    "question": "Ha a csontot megfosztjuk a csonthártyájától (Periosteum), a csont tovább él, mert a porcfelszínen át kapja a táplálékot.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 1,
    "explanation": "Hamis: a csonthártyától (periosteum) megfosztott csont elpusztul, mivel a csont a csonthártyában futó ereken keresztül kapja a táplálékát, és belső rétege végzi a csontképzést."
  },
  {
    "id": "ana-q-009",
    "subjectId": "anatomia",
    "topic": "Koponya",
    "type": "multiple-choice",
    "question": "Mi a koponya egyetlen valódi ízületes (Diarthrosis) csontösszeköttetése?",
    "options": [
      "Syndesmosis – Sutura",
      "Symphysis pubica",
      "Articulatio temporo-mandibularis",
      "Articulatio sternoclavicularis"
    ],
    "correctIndex": 2,
    "explanation": "A koponyacsontokat döntően mozdulatlan varratok (syndesmosis – sutura) kötik össze; az egyetlen valódi ízület az állkapocsízület (Articulatio temporo-mandibularis)."
  },
  {
    "id": "ana-q-010",
    "subjectId": "anatomia",
    "topic": "Gerincoszlop",
    "type": "multiple-choice",
    "question": "Melyik állítás IGAZ az első két nyakcsigolyára (Atlas és Axis)?",
    "options": [
      "Közöttük található a gerinc legvastagabb porckorongja.",
      "Sem a koponya és az atlas, sem az atlas és az axis között nincs porckorong.",
      "Az atlas és az axis között mozdulatlan synostosis található.",
      "Az axis a nyakszirtcsonttal alkot tojásízületet."
    ],
    "correctIndex": 1,
    "explanation": "A 23 porckorong a II. nyakcsigolyától (Axis) lefelé található; sem a koponya–atlas (tojásízület), sem az atlas–axis (forgóízület) között nincs porckorong."
  },
  {
    "id": "ana-q-011",
    "subjectId": "anatomia",
    "topic": "Gerincoszlop",
    "type": "multiple-choice",
    "question": "Melyik gerincszakaszon a legvastagabbak a porckorongok, és hogyan táplálkoznak?",
    "options": [
      "A nyaki szakaszon — közvetlen hajszálereken át",
      "A háti szakaszon — nyirokereken keresztül",
      "Az ágyéki szakaszon — diffúzióval, a gerinc mozgása révén",
      "A keresztcsonti szakaszon — idegvégződéseken át"
    ],
    "correctIndex": 2,
    "explanation": "A porckorongok a háti szakaszon a legvékonyabbak, az ágyékin a legvastagabbak; vérereket nem tartalmaznak, így a terhelés váltakozásával, diffúzióval táplálkoznak."
  },
  {
    "id": "ana-q-012",
    "subjectId": "anatomia",
    "topic": "Gerincvédelem",
    "type": "multiple-choice",
    "question": "Mi az ajánlott has- és hátizom-erősítési arány a preventív gerinctornában?",
    "options": [
      "2: 1 (több hasizom)",
      "1: 1",
      "1: 2 (has: hát)",
      "3: 1"
    ],
    "correctIndex": 2,
    "explanation": "A has- és hátizom-erősítés aránya mindig 1:2 legyen; a túlzott egyenes hasizom-erősítés izomdiszbalanszhoz és gerincproblémákhoz vezethet."
  },
  {
    "id": "ana-q-013",
    "subjectId": "anatomia",
    "topic": "Mellkas",
    "type": "multiple-choice",
    "question": "Hány pár valódi borda (costae verae), álborda (costae spuriae) és lengőborda alkotja a mellkast?",
    "options": [
      "6 pár valódi, 4 pár álborda, 2 pár lengőborda",
      "7 pár valódi (I–VII.), 3 pár álborda (VIII–X.), 2 pár lengőborda (XI–XII.)",
      "8 pár valódi, 2 pár álborda, 2 pár lengőborda",
      "5 pár valódi, 5 pár álborda, 2 pár lengőborda"
    ],
    "correctIndex": 1,
    "explanation": "A 12 pár bordából az I–VII. valódi borda (közvetlenül kapcsolódik a szegycsonthoz), a VIII–X. álborda, a XI–XII. pedig lengőborda."
  },
  {
    "id": "ana-q-014",
    "subjectId": "anatomia",
    "topic": "Felső végtag csontjai",
    "type": "multiple-choice",
    "question": "Melyik alkarcsont vesz részt kizárólagosan a csuklóízület (Articulatio radiocarpalis) alkotásában?",
    "options": [
      "Singcsont (Ulna)",
      "Orsócsont (Radius)",
      "Felkarcsont (Humerus)",
      "Mindkét alkarcsont egyenlő arányban"
    ],
    "correctIndex": 1,
    "explanation": "A csuklóízületet az orsócsont (Radius) és az első három kéztőcsont alkotja (tojásízület); az ulna nem vesz részt a csuklóízületben."
  },
  {
    "id": "ana-q-015",
    "subjectId": "anatomia",
    "topic": "Alsó végtag csontjai",
    "type": "multiple-choice",
    "question": "Mely csontok alkotják a térdízületet (Articulatio genus)?",
    "options": [
      "Femur, Tibia és Fibula",
      "Femur, Tibia és Patella",
      "Femur, Fibula és Patella",
      "Os coxae, Femur és Tibia"
    ],
    "correctIndex": 1,
    "explanation": "A combcsont (Femur) a lábszár két csontja közül kizárólag a sípcsonttal (Tibia) ízesül, a térdkalács (Patella) pedig szintén részt vesz az ízület alkotásában; a fibula nem!"
  },
  {
    "id": "ana-q-016",
    "subjectId": "anatomia",
    "topic": "Alsó végtag csontjai",
    "type": "true-false",
    "question": "A női medencénél a farokcsont (os coccygis) nincs összecsontosodva a keresztcsonttal, a medence bemenete pedig ovális alakú.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 0,
    "explanation": "Igaz: a női medence ovális bemenetű, kevésbé szűkül, szeméremcsontjai ívet zárnak be, és a farokcsont elmozdulhat, ami szüléskor tágulási lehetőséget ad."
  },
  {
    "id": "ana-q-017",
    "subjectId": "anatomia",
    "topic": "Csontösszeköttetések",
    "type": "multiple-choice",
    "question": "Milyen típusú csontösszeköttetés található a két szeméremcsont között (Symphysis pubica) és a csigolyák között?",
    "options": [
      "Syndesmosis (kötőszövetes)",
      "Synchondrosis (porcos)",
      "Synostosis (csontos)",
      "Diarthrosis (ízületes)"
    ],
    "correctIndex": 1,
    "explanation": "Mind a csigolyaközti porckorongok, mind a szeméremcsonti symphysis pubica folyamatos porcos összeköttetések (synchondrosis)."
  },
  {
    "id": "ana-q-018",
    "subjectId": "anatomia",
    "topic": "Ízülettan",
    "type": "multiple-choice",
    "question": "Melyik állítás HAMIS az ízületi porc (hyalin porc) biológiai tulajdonságaival kapcsolatban?",
    "options": [
      "Nincsenek benne vérerek, diffúzióval táplálkozik.",
      "Nincsenek benne idegek, ezért a kopás eleinte nem fáj.",
      "Sérülés esetén gyors sejtosztódással és vérzéssel regenerálódik.",
      "Nincsenek benne immunsejtek, ezért fertőzésekkel szemben védtelen."
    ],
    "correctIndex": 2,
    "explanation": "Az ízületi porcban nincs sejtosztódás és nincsenek vérerek sem, így sérülésekor nem vérzik és a károsodás nem nő vissza."
  },
  {
    "id": "ana-q-019",
    "subjectId": "anatomia",
    "topic": "Ízülettan",
    "type": "multiple-choice",
    "question": "Melyik ízületi mozgás zajlik a felső ugróízületben (Articulatio talocruralis)?",
    "options": [
      "Kizárólag everzió és inverzió",
      "Plantarflexio (spicc) és dorsalflexio (pipa)",
      "Supinatio és pronatio az alkarhoz hasonlóan",
      "Körzés (circumductio) három tengely mentén"
    ],
    "correctIndex": 1,
    "explanation": "A felső ugróízületben (bokavilla + talus) a plantarflexio–dorsalflexio (spicc–pipa), míg az alsó ugróízületben az everzió–inverzió jön létre."
  },
  {
    "id": "ana-q-020",
    "subjectId": "anatomia",
    "topic": "Ízülettan",
    "type": "multiple-choice",
    "question": "Miért alakulhat ki hosszabb távon térdartrózis a sikeres elülső keresztszalag-pótlás ellenére is?",
    "options": [
      "Mert a beültetett ín nem bírja a húzóerőt.",
      "Mert az eredeti szalagban lévő nyújtási receptor idege nem nő vissza a pótolt ínba.",
      "Mert a műtét során eltávolítják a patellát.",
      "Mert a pótolt szalag megakadályozza a térd hajlítását."
    ],
    "correctIndex": 1,
    "explanation": "Az eredeti keresztszalag nyújtási receptora túlterhelésnél reflexesen megfeszíti a lábizomzatot a szalag védelmére; ez az idegi védelem a pótolt ínba nem nő vissza."
  },
  {
    "id": "ana-q-021",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "type": "multiple-choice",
    "question": "Melyik két fehérjeszál egymáson való elcsúszása hozza létre a szarkomer (Sarcomer) összehúzódását?",
    "options": [
      "Kollagén és elasztin",
      "Aktin (vékony, I-csík) és miozin (vastag, A-csík)",
      "Hemoglobin és mioglobin",
      "Fibrinogén és protrombin"
    ],
    "correctIndex": 1,
    "explanation": "A sarcomer kontraktilis elemei az aktin és a miozin (amelyek az izom kontraktilis fehérjéinek kb. 80%-át adják); Ca²⁺ és ATP segítségével csúsznak el egymáson."
  },
  {
    "id": "ana-q-022",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "type": "multiple-choice",
    "question": "Melyik receptor aktiválása és milyen reflex áll a statikus stretching és az SMR hengerezés hátterében?",
    "options": [
      "Izomorsó — miotatikus (nyújtási) reflex",
      "Golgi-ínorsó (GTO) — inverz miotatikus reflex (autogén gátlás)",
      "Bőr nociceptor — exteroceptív védekező reflex",
      "Kemoreceptor — vegetatív reflex"
    ],
    "correctIndex": 1,
    "explanation": "Az ínorsó (GTO) erős vagy tartós feszülésre gátolja az izomorsókat és reflexesen ellazítja az izmot (autogén gátlás / inverz miotatikus reflex)."
  },
  {
    "id": "ana-q-023",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "type": "multiple-choice",
    "question": "Melyik kontrakciós formánál nő az izom feszülése (tónusa) anélkül, hogy az izomrostok hossza megváltozna?",
    "options": [
      "Izotóniás kontrakció",
      "Izometriás (statikus) kontrakció",
      "Auxotóniás tevékenység",
      "Excentrikus nyújtás"
    ],
    "correctIndex": 1,
    "explanation": "Izometriás (statikus) kontrakció során a két végpont rögzített, az izomrostok hossza állandó marad, miközben az izom feszülése növekszik."
  },
  {
    "id": "ana-q-024",
    "subjectId": "anatomia",
    "topic": "Általános izomtan",
    "type": "multiple-choice",
    "question": "Melyik állítás IGAZ a tónusos és a fázisos izmokra, valamint az izomdiszbalansz kezelésére?",
    "options": [
      "A tónusos izmok gyengülésre hajlamosak, ezért erősíteni kell őket; az erősítés megelőzi a nyújtást.",
      "A tónusos izmok rövidülésre hajlamosak (nyújtani kell őket), a fázisosak gyengülésre (erősíteni kell őket); a nyújtás megelőzi az erősítést.",
      "A fázisos izmok főként lassú, vörös rostokból állnak és alacsony ingerküszöbűek.",
      "Az izomrostok örökletes aránya rövid idő alatt teljesen átalakítható nyújtással."
    ],
    "correctIndex": 1,
    "explanation": "A tónusos izmok rövidülésre hajlamosak, a fázisosak gyengülésre; az elgyengült izmok optimális erősítése előtt mindig nyújtani kell a megrövidült tónusos izmokat."
  },
  {
    "id": "ana-q-025",
    "subjectId": "anatomia",
    "topic": "Törzs izmai",
    "type": "multiple-choice",
    "question": "Merre forgatja a törzset egyoldali összehúzódáskor a külső ferde hasizom (M. obliquus externus abdominis) és a belső ferde hasizom (M. obliquus internus abdominis)?",
    "options": [
      "Mindkettő saját oldalra forgat.",
      "Mindkettő ellenoldalra forgat.",
      "A külső ferde ellenoldalra, a belső ferde saját oldalra forgat.",
      "A külső ferde saját oldalra, a belső ferde ellenoldalra forgat."
    ],
    "correctIndex": 2,
    "explanation": "Egyoldali működéskor mindkettő saját oldalra hajlítja a törzset, de a M. obliquus externus abdominis ellenoldalra, míg a M. obliquus internus abdominis saját oldalára forgat."
  },
  {
    "id": "ana-q-026",
    "subjectId": "anatomia",
    "topic": "Törzs izmai",
    "type": "multiple-choice",
    "question": "Melyik az egyetlen törzsizom, amely a törzset a vállöv mindkét csontjával (Clavicula és Scapula) összekapcsolja?",
    "options": [
      "M. latissimus dorsi (széles hátizom)",
      "M. trapezius (csuklyásizom)",
      "M. rhomboideus major (nagy rombuszizom)",
      "M. pectoralis major (nagy mellizom)"
    ],
    "correctIndex": 1,
    "explanation": "A M. trapezius (csuklyásizom) tapad a kulcscsont vállcsúcsi részén, a vállcsúcson és a lapockatövisen is, így a vállöv mindkét csontját összeköti a törzzsel."
  },
  {
    "id": "ana-q-027",
    "subjectId": "anatomia",
    "topic": "Váll és kar izmai",
    "type": "multiple-choice",
    "question": "A rotátorköpeny négy izma közül melyik tapad a felkarcsont KIS gumóján (tuberculum minus), és forgatja BEFELÉ a kart?",
    "options": [
      "M. supraspinatus",
      "M. infraspinatus",
      "M. teres minor",
      "M. subscapularis"
    ],
    "correctIndex": 3,
    "explanation": "A három külső izom (m. supraspinatus, m. infraspinatus, m. teres minor) a nagy gumón tapad és kifelé forgat; a belső M. subscapularis a kis gumón tapad és befelé forgat."
  },
  {
    "id": "ana-q-028",
    "subjectId": "anatomia",
    "topic": "Váll és kar izmai",
    "type": "true-false",
    "question": "A kétfejű karhajlító izom (M. biceps brachii) hajlított könyök mellett erőteljesen hanyintja (supinálja) az alkart.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 0,
    "explanation": "Igaz: a M. biceps brachii az orsócsont érdességén tapad, ezért hajlított könyökízület mellett a borintott alkart nagy erővel hanyintja (supinatio)."
  },
  {
    "id": "ana-q-029",
    "subjectId": "anatomia",
    "topic": "Csípő izmai",
    "type": "multiple-choice",
    "question": "Melyik ideg fut közvetlenül a körtealakú izom (M. piriformis) alatt, amelynek nyomódása gerincsérvre emlékeztető kisugárzó fájdalmat okozhat?",
    "options": [
      "Nervus vagus (bolygóideg)",
      "Nervus ischiadicus (ülőideg)",
      "Nervus opticus (látóideg)",
      "Nervus radialis (orsóideg)"
    ],
    "correctIndex": 1,
    "explanation": "A M. piriformis alatt fut az ujjnyi vastag ülőideg (nervus ischiadicus); az izom zsugorodása fartájéki és comb hátsó részén a lábujjakig sugárzó fájdalmat válthat ki."
  },
  {
    "id": "ana-q-030",
    "subjectId": "anatomia",
    "topic": "Comb izmai",
    "type": "multiple-choice",
    "question": "A négyfejű combizom (M. quadriceps femoris) négy feje közül melyik hidal át KÉT ízületet (csípő és térd)?",
    "options": [
      "M. vastus medialis",
      "M. vastus lateralis",
      "M. vastus intermedius",
      "M. rectus femoris"
    ],
    "correctIndex": 3,
    "explanation": "Csak az egyenes combizom (m. rectus femoris) ered a csípőcsonton (elülső-alsó csípőtövis), így egyedül ez hidal át két ízületet és hajlítja a csípőt is."
  },
  {
    "id": "ana-q-031",
    "subjectId": "anatomia",
    "topic": "Comb izmai",
    "type": "multiple-choice",
    "question": "Melyik hamstring izom forgatja hajlított térd mellett KIFELÉ a lábszárat?",
    "options": [
      "M. semitendinosus",
      "M. semimembranosus",
      "M. biceps femoris",
      "M. gracilis"
    ],
    "correctIndex": 2,
    "explanation": "A M. biceps femoris a térdízületet kívülről megkerülve a szárkapocscsont fején tapad, ezért hajlított térdnél kifelé forgatja a lábszárat (míg a semitendinosus és semimembranosus befelé)."
  },
  {
    "id": "ana-q-032",
    "subjectId": "anatomia",
    "topic": "Lábszár izmai",
    "type": "multiple-choice",
    "question": "Hány ízületet hidal át a kétfejű lábikraizom (M. gastrocnemius), és hányat a gázlóizom (M. soleus)?",
    "options": [
      "Mindkettő 2 ízületet",
      "Mindkettő 1 ízületet",
      "M. gastrocnemius 2 ízületet (térd + boka), M. soleus 1 ízületet (csak boka)",
      "M. gastrocnemius 1 ízületet, M. soleus 2 ízületet"
    ],
    "correctIndex": 2,
    "explanation": "A M. gastrocnemius a combcsonton ered (2 ízület: térd és boka), míg a M. soleus a sípcsonton és szárkapocson (csak 1 ízület: boka)."
  },
  {
    "id": "ana-q-033",
    "subjectId": "anatomia",
    "topic": "Idegrendszer",
    "type": "multiple-choice",
    "question": "Melyik agyrész feladata a mozgások összerendezése, harmonikussá tétele és a bonyolult mozgásminták (pl. koreográfiák) megtanulása?",
    "options": [
      "Nyúltvelő",
      "Kisagy (Cerebellum)",
      "Nyakszirti lebeny",
      "Thalamus"
    ],
    "correctIndex": 1,
    "explanation": "A tarkólebeny alatt elhelyezkedő kisagy (Cerebellum) koordinálja és teszi harmonikussá a mozgásokat, szabályozza a testtartást és tárolja a megtanult mozgásmintákat."
  },
  {
    "id": "ana-q-034",
    "subjectId": "anatomia",
    "topic": "Idegrendszer",
    "type": "multiple-choice",
    "question": "Melyik idegrendszeri túlsúly alatt zajlanak az építő (anabolikus), regenerációs folyamatok és maga az edzésre adott fejlődés?",
    "options": [
      "Szimpatikus idegrendszeri túlsúly alatt",
      "Paraszimpatikus idegrendszeri túlsúly alatt (nyugalom, alvás)",
      "Kizárólag a szomatikus idegrendszer működésekor",
      "Adrenalin-csúcs idején"
    ],
    "correctIndex": 1,
    "explanation": "Nyugalomban és alváskor a paraszimpatikus idegrendszer dominál, ekkor erősödnek fel az anabolikus, regenerációs és fejlődési folyamatok."
  },
  {
    "id": "ana-q-035",
    "subjectId": "anatomia",
    "topic": "Hormonrendszer",
    "type": "multiple-choice",
    "question": "Melyik mirigy irányítja a többi belső elválasztású mirigy működését, és hol található?",
    "options": [
      "Pajzsmirigy — a mellüregben",
      "Agyalapi mirigy (Hypophysis) — a koponyaalapon, az ékcsont árkában",
      "Mellékvese — a máj alatt",
      "Hasnyálmirigy — a kismedencében"
    ],
    "correctIndex": 1,
    "explanation": "A koponyaalapon, az ékcsont árkában fekvő bab alakú agyalapi mirigy (Hypophysis) hormonjai szabályozzák az egész endokrin rendszert."
  },
  {
    "id": "ana-q-036",
    "subjectId": "anatomia",
    "topic": "Keringési rendszer",
    "type": "multiple-choice",
    "question": "Mennyi a szív nyugalmi perctérfogata, és mennyire nőhet intenzív terheléskor, illetve élsportolóknál?",
    "options": [
      "Nyugalomban 1–2 l/perc, terhelésnél 10 l/perc",
      "Nyugalomban 5–7 l/perc, intenzív munkánál 25 l/perc, élsportolónál akár >40 l/perc",
      "Nyugalomban 12–15 l/perc, terhelésnél 20 l/perc",
      "Állandóan 5 liter/perc marad"
    ],
    "correctIndex": 1,
    "explanation": "A perctérfogat (verőtérfogat × szívfrekvencia) nyugalomban 5–7 l/perc, intenzív munkánál eléri a 25 l/percet, élsportolóknál pedig a 40 l/percet is meghaladhatja."
  },
  {
    "id": "ana-q-037",
    "subjectId": "anatomia",
    "topic": "Légzőrendszer",
    "type": "multiple-choice",
    "question": "Hogyan változik a levegő oxigén- és szén-dioxid-tartalma belégzésről kilégzésre?",
    "options": [
      "Oxigén: 21% → 0%, Szén-dioxid: 0,03% → 21%",
      "Oxigén: 21% → 16%, Szén-dioxid: 0,03% → 4,04%",
      "Oxigén: 78% → 16%, Szén-dioxid: 4% → 0,03%",
      "Oxigén: 16% → 21%, Szén-dioxid: 4,04% → 0,03%"
    ],
    "correctIndex": 1,
    "explanation": "A belélegzett levegő 21% O₂-t és 0,03% CO₂-t tartalmaz, míg a kilélegzett levegőben 16% O₂ és 4,04% CO₂ található (a nitrogén ~78–79%)."
  },
  {
    "id": "ana-q-038",
    "subjectId": "anatomia",
    "topic": "Emésztés és enzimek",
    "type": "multiple-choice",
    "question": "Milyen hőmérsékleten és pH-értéken működik optimálisan a legtöbb enzim az izomzatban?",
    "options": [
      "36,0 °C és pH 6,0",
      "37,0 °C és pH 5,5",
      "38,0 °C és pH 7,3",
      "40,0 °C és pH 8,5"
    ],
    "correctIndex": 2,
    "explanation": "Az enzimek optimálisan 38 °C-on és 7,3-as pH-n működnek — ezért elengedhetetlen a bemelegítés, és ezért okoz a tejsavas savasodás enzimgátlást és elfáradást."
  },
  {
    "id": "ana-q-039",
    "subjectId": "anatomia",
    "topic": "Izomenergia-ellátás",
    "type": "multiple-choice",
    "question": "Az edzés megkezdése után körülbelül mennyi idővel kapcsol át intenzíven a szervezet a zsírsavak oxidációjára?",
    "options": [
      "Az első 10 másodpercben",
      "2–3 perc után",
      "20–30 perc után",
      "Csak 3 óra elteltével"
    ],
    "correctIndex": 2,
    "explanation": "A szervezet az edzés megkezdése után 20–30 perccel kezd intenzíven zsírokat égetni, ezért a zsírégető tréningeknek mindig 30 percnél lényegesen hosszabbnak kell lenniük."
  },
  {
    "id": "ana-q-040",
    "subjectId": "anatomia",
    "topic": "Izomenergia-ellátás",
    "type": "true-false",
    "question": "Már a maximális erőkifejtés 50%-ánál blokkolódik az izom vérellátása, ezért az izom anaerob munkavégzésre kényszerül.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correctIndex": 0,
    "explanation": "Igaz: a 2015-ös jegyzet kiemeli, hogy már 50%-os maximális erőkifejtésnél blokkolttá válik a vérszállítás és az oxigénellátás az izomban."
  },
  {
    "id": "ana-q-041",
    "subjectId": "anatomia",
    "topic": "Sporttáplálkozás",
    "type": "multiple-choice",
    "question": "Hány százalékos teljesítménycsökkenést okoz már egy 2%-os folyadékveszteség, és mi a sportolók ajánlott szénhidrát-aránya?",
    "options": [
      "5%-os csökkenést — 30% szénhidrát",
      "20%-os csökkenést — 60% szénhidrát",
      "50%-os csökkenést — 80% szénhidrát",
      "Nem okoz mérhető csökkenést — 40% szénhidrát"
    ],
    "correctIndex": 1,
    "explanation": "Már 2%-os folyadékveszteség 20%-kal csökkenti a testi teljesítőképességet; a sportolók étrendjében a teljes tápanyagfelvétel 60%-át komplex szénhidrátoknak kell adniuk."
  },
  {
    "id": "ana-q-042",
    "subjectId": "anatomia",
    "topic": "Elsősegélynyújtás",
    "type": "multiple-choice",
    "question": "Mi számít a LEGSÚLYOSABB hibának újraélesztés közben a jegyzet szerint?",
    "options": [
      "Ha a beteg arcbőrét figyeljük közben",
      "Ha kemény alapra fektetjük a sérültet",
      "Ha működő szív mellett végeznek mellkasi kompressziót",
      "Ha a befújás előtt hátraszegjük a beteg fejét"
    ],
    "correctIndex": 2,
    "explanation": "A legnagyobb hiba, ha a szív működik és így végeznek mellkasi kompressziót, mert megsérülhet a szív vagy maga a kompresszió állíthatja le a szívműködést."
  }
];

export const LATIN_TERMS: LatinTerm[] = [
  {
    "id": "cranium",
    "latin": "Cranium",
    "hungarian": "Agykoponya",
    "category": "csont",
    "region": "koponya",
    "functionDesc": "Az agy (Cerebrum) és az érzékszervek védelme, a légzési bemenet és a táplálékfelvétel csontos kerete.",
    "difficulty": 1
  },
  {
    "id": "cerebrum",
    "latin": "Cerebrum",
    "hungarian": "Agyvelő / Nagyagy",
    "category": "szervrendszer",
    "region": "koponya",
    "functionDesc": "A központi idegrendszer legmagasabb szintű irányító szerve (1200–1500 g), két féltekére és négy lebenyre (homlok-, fali, nyakszirti, halántéklebeny) tagolódik.",
    "difficulty": 1
  },
  {
    "id": "syndesmosis-sutura",
    "latin": "Syndesmosis – Sutura",
    "hungarian": "Kötőszövetes összeköttetés – Varrat",
    "category": "izulet",
    "region": "koponya",
    "functionDesc": "Nem mozgatható, folyamatos kötőszövetes csontösszeköttetés, amely az agykoponya csontjait kapcsolja össze.",
    "difficulty": 2
  },
  {
    "id": "articulatio-temporomandibularis",
    "latin": "Articulatio temporo-mandibularis",
    "hungarian": "Állkapocsízület",
    "category": "izulet",
    "region": "koponya",
    "functionDesc": "A koponya ízületes (diarthrosis) összeköttetése; feladata a táplálék felvétele és őrlése. Ízfelszínét kivételesen rostos porc borítja.",
    "difficulty": 2
  },
  {
    "id": "cerebellum",
    "latin": "Cerebellum",
    "hungarian": "Kisagy",
    "category": "szervrendszer",
    "region": "koponya",
    "functionDesc": "A tarkólebeny alatt elhelyezkedő agyrész; a mozgások összerendezése, harmonikussá tétele, a testtartás szabályozása és a bonyolult mozgásminták megtanulása a feladata.",
    "difficulty": 1
  },
  {
    "id": "truncus-cerebri",
    "latin": "Truncus cerebri",
    "hungarian": "Agytörzs",
    "category": "szervrendszer",
    "region": "koponya",
    "functionDesc": "A nyúltvelőből, hídból és középagyból álló agyrész, amely összeköti a gerincvelőt a kisaggyal és a nagyagyféltekékkel; életfontosságú vegetatív központokat (légzés, keringés) tartalmaz.",
    "difficulty": 2
  },
  {
    "id": "diencephalon",
    "latin": "Diencephalon",
    "hungarian": "Köztiagy",
    "category": "szervrendszer",
    "region": "koponya",
    "functionDesc": "A thalamus és hypothalamus székhelye; itt fut a szaglópálya, valamint a limbikus rendszer részeként az ösztönkésztetések és indulatok központja.",
    "difficulty": 3
  },
  {
    "id": "thalamus",
    "latin": "Thalamus",
    "hungarian": "Talamusz (érző átkapcsoló központ)",
    "category": "szervrendszer",
    "region": "koponya",
    "functionDesc": "A köztiagy fontos érzőközpontja; a fájdalom- és hőérzetet vivő ingerületek áthaladási és szűrő területe.",
    "difficulty": 2
  },
  {
    "id": "hypothalamus",
    "latin": "Hypothalamus",
    "hungarian": "Hipotalamusz",
    "category": "szervrendszer",
    "region": "koponya",
    "functionDesc": "A szervezet alapvető szabályozó központja: irányítja a hő- és folyadékháztartást, a stresszválaszt, valamint a hypophysisen keresztül a hormonrendszert.",
    "difficulty": 2
  },
  {
    "id": "hypophysis",
    "latin": "Hypophysis",
    "hungarian": "Agyalapi mirigy (agyfüggelék)",
    "category": "szervrendszer",
    "region": "koponya",
    "functionDesc": "A koponyaalapon, az ékcsont árkában fekvő, bab alakú belső elválasztású mirigy; elülső (adenohypophysis) és hátsó lebenye (neurohypophysis) irányítja az egész endokrin rendszert.",
    "difficulty": 2
  },
  {
    "id": "liquor-cerebrospinalis",
    "latin": "Liquor cerebrospinalis",
    "hungarian": "Agy-gerincvelői folyadék",
    "category": "szervrendszer",
    "region": "koponya",
    "functionDesc": "A három agyhártya között elhelyezkedő folyadék, amely rugalmas mechanikai védelmet biztosít az agyvelő és a gerincvelő számára.",
    "difficulty": 3
  },
  {
    "id": "substantia-nigra",
    "latin": "Substantia nigra",
    "hungarian": "Fekete mag (középagyi mag)",
    "category": "szervrendszer",
    "region": "koponya",
    "functionDesc": "A középagyban található terület, ahol a dopamin neurotranszmitter termelődik; az izommerevség (rigor) és a remegés (tremor) elhárításában játszik szerepet.",
    "difficulty": 3
  },
  {
    "id": "m-sternocleidomastoideus",
    "latin": "M. sternocleidomastoideus",
    "hungarian": "Fejbiccentő izom",
    "category": "izom",
    "region": "koponya",
    "functionDesc": "Elsősorban tónusos, rövidülésre hajlamos nyakizom, amely a fej bólintásában, oldalra hajlításában és elfordításában vesz részt.",
    "difficulty": 3
  },
  {
    "id": "columna-vertebralis",
    "latin": "Columna vertebralis",
    "hungarian": "Gerincoszlop",
    "category": "csont",
    "region": "torzs",
    "functionDesc": "A törzs szilárd tengelye (33–35 csigolya); feladata a test egyenesen tartása, a törzs mozgatása, a gerincvelő védelme, valamint a fej, végtagok és mellkas függesztése.",
    "difficulty": 1
  },
  {
    "id": "metameria",
    "latin": "Metameria",
    "hungarian": "Szelvényezettség",
    "category": "tajekozodas",
    "region": "torzs",
    "functionDesc": "Az emberi test felépítésének fő jellemzője, miszerint a törzs hosszirányban hasonló szelvényekből (szegmentumokból) épül fel (pl. csigolyák, bordák, gerincvelői idegek).",
    "difficulty": 2
  },
  {
    "id": "vertebra",
    "latin": "Vertebra",
    "hungarian": "Csigolya",
    "category": "csont",
    "region": "torzs",
    "functionDesc": "A gerincoszlop köbös csontja; részei a csigolyatest (corpus vertebrae), csigolyaív (arcus vertebrae), csigolyalyuk (foramen vertebrale), tövisnyúlvány (processus spinosus) és harántnyúlvány (processus transversus).",
    "difficulty": 1
  },
  {
    "id": "atlas",
    "latin": "Atlas (C1)",
    "hungarian": "Első nyakcsigolya (fejgyám)",
    "category": "csont",
    "region": "torzs",
    "functionDesc": "A koponyát tartó első nyakcsigolya; a nyakszirtcsonttal tojásízületet alkot (bólintás, oldalra ingatás). Nincs porckorongja.",
    "difficulty": 1
  },
  {
    "id": "axis",
    "latin": "Axis (C2)",
    "hungarian": "Második nyakcsigolya (forgócsigolya)",
    "category": "csont",
    "region": "torzs",
    "functionDesc": "Az atlasszal forgóízületet alkotva a fej forgatását (rotatio) teszi lehetővé. Sem az atlasnak, sem az axisnak nincs közte porckorong.",
    "difficulty": 1
  },
  {
    "id": "discus-intervertebralis",
    "latin": "Discus intervertebralis",
    "hungarian": "Csigolyaközti porckorong",
    "category": "izulet",
    "region": "torzs",
    "functionDesc": "Külső kollagén rostos gyűrűből és belső kocsonyás magból álló rugalmas ütközéscsillapító (23 db); ereket és idegeket nem tartalmaz, táplálása diffúzióval, mozgás hatására történik.",
    "difficulty": 2
  },
  {
    "id": "os-sacrum",
    "latin": "Os sacrum",
    "hungarian": "Keresztcsont",
    "category": "csont",
    "region": "torzs",
    "functionDesc": "Öt keresztcsonti csigolya összecsontosodásából (synostosis) kialakult, ásó alakú csont, amely hátulról beékelődik a két medencecsont közé.",
    "difficulty": 1
  },
  {
    "id": "os-coccygis",
    "latin": "Os coccygis",
    "hungarian": "Farokcsont",
    "category": "csont",
    "region": "torzs",
    "functionDesc": "3–6 csökevényes farokcsigolya összecsontosodásából létrejött csont a gerincoszlop alsó végén; nőknél nincs összecsontosodva a keresztcsonttal.",
    "difficulty": 2
  },
  {
    "id": "thorax",
    "latin": "Thorax",
    "hungarian": "Mellkas",
    "category": "csont",
    "region": "torzs",
    "functionDesc": "A háti csigolyák, a bordák (Costae) és a szegycsont (Sternum) által alkotott csontos-porcos ketrec, amely védi a szívet és a tüdőt, valamint részt vesz a légzésben.",
    "difficulty": 1
  },
  {
    "id": "sternum",
    "latin": "Sternum",
    "hungarian": "Szegycsont",
    "category": "csont",
    "region": "torzs",
    "functionDesc": "Páratlan, kard alakú lapos csont (markolat, test, kardnyúlvány); a kulcscsonttal alkotja a vállöv és a törzs egyetlen ízületi kapcsolatát, vörös csontvelője aktív vérképző hely.",
    "difficulty": 1
  },
  {
    "id": "costae",
    "latin": "Costae",
    "hungarian": "Bordák",
    "category": "csont",
    "region": "torzs",
    "functionDesc": "12 pár ívelt csont: I–VII. valódi bordák (costae verae), VIII–X. álbordák (costae spuriae), XI–XII. lengőbordák. Elülső 1/3-uk porcos a légzés rugalmassága érdekében.",
    "difficulty": 1
  },
  {
    "id": "linea-alba",
    "latin": "Linea alba",
    "hungarian": "Fehér vonal",
    "category": "szovet",
    "region": "torzs",
    "functionDesc": "A hasfal elülső középvonalában húzódó kötőszövetes lemez, ahol a kétoldali ferde és haránt hasizmok bőnyéi X alakban kereszteződve tapadnak.",
    "difficulty": 2
  },
  {
    "id": "m-trapezius",
    "latin": "M. trapezius",
    "hungarian": "Csuklyásizom",
    "category": "izom",
    "region": "torzs",
    "functionDesc": "Az egyetlen törzsizom, amely a törzset a vállöv mindkét csontjával összekapcsolja. A lapockát közelíti, emeli (felső rostok), süllyeszti (alsó rostok), rögzített vállövnél a fejet hátrahúzza.",
    "difficulty": 1,
    "origin": "Nyakszirtcsonttól a XII. háti csigolya tövisnyúlványáig, szélesen a középvonalban.",
    "insertion": "Kulcscsont vállcsúcsi harmada, vállcsúcs (acromion) és lapockatövis (spina scapulae)."
  },
  {
    "id": "m-latissimus-dorsi",
    "latin": "M. latissimus dorsi",
    "hungarian": "Széles hátizom",
    "category": "izom",
    "region": "torzs",
    "functionDesc": "Az emberi test legszélesebb izma; a felemelt kart nagy erővel lefelé húzza, a karokat hát mögé viszi és befelé forgatja (farzsebbe nyúlás mozdulata).",
    "difficulty": 1,
    "origin": "VIII–XII. háti csigolya tövisnyúlványai, ágyéki pólya (fascia thoracolumbalis), 4 alsó borda külső felszíne.",
    "insertion": "Felkarcsont kis gumójának érdessége (lapos ínnal, a m. teres major inával egyesülve)."
  },
  {
    "id": "m-rhomboideus",
    "latin": "M. rhomboideus major et minor",
    "hungarian": "Nagy és kis rombuszizom",
    "category": "izom",
    "region": "torzs",
    "functionDesc": "A csuklyásizom alatt fekvő, fázisos lapockazáró izmok; normál tónusukkal a lapockát a gerinchez rögzítik, a vállakat egymás felé húzzák.",
    "difficulty": 2,
    "origin": "Kis rombusz: VI–VII. nyakcsigolya tövisnyúlványa; nagy rombusz: I–IV. háti csigolya tövisnyúlványa.",
    "insertion": "A lapocka mediális széle a lapockatövisig."
  },
  {
    "id": "m-pectoralis-major",
    "latin": "M. pectoralis major",
    "hungarian": "Nagy mellizom",
    "category": "izom",
    "region": "torzs",
    "functionDesc": "Három részben eredő, tónusos mellkasizom; a felemelt kart lefelé húzza, a távolított kart közelíti és előrehúzza (mellúszás), rögzített karnál a törzset emeli.",
    "difficulty": 1,
    "origin": "Kulcscsonti rész (kulcscsont), szegycsont-bordai rész (szegycsont + II–VI. bordaporc), hasi rész (egyenes hasizom hüvelyének elülső lemeze).",
    "insertion": "U alakban a felkarcsont nagy gumójának élén."
  },
  {
    "id": "m-serratus-anterior",
    "latin": "M. serratus anterior",
    "hungarian": "Elülső fűrészizom",
    "category": "izom",
    "region": "torzs",
    "functionDesc": "Felületes, gyengülésre hajlamos (fázisos) mellkasizom, amely a lapockát a mellkasfalhoz szorítja és előrehúzza.",
    "difficulty": 2
  },
  {
    "id": "m-erector-spinae",
    "latin": "M. erector spinae",
    "hungarian": "Gerincfeszítő izomrendszer",
    "category": "izom",
    "region": "torzs",
    "functionDesc": "A gerinc két oldalán húzódó mély, tónusos izomoszlop (m. spinalis, m. longissimus, m. iliocostalis); fő feladata a gerinc feszítése, egyenesen tartása a gravitáció ellen és a törzs stabilizálása.",
    "difficulty": 2,
    "origin": "Keresztcsont (os sacrum), csípőcsont (os ilium) és ágyéki csigolyák nyúlványai.",
    "insertion": "Bordák hátsó része, háti és nyaki csigolyák tövis- és harántnyúlványai, nyakszirtcsont."
  },
  {
    "id": "m-multifidus",
    "latin": "M. multifidus",
    "hungarian": "Sokbahasadt izom",
    "category": "izom",
    "region": "torzs",
    "functionDesc": "A transversospinalis rendszer középső rétege (3–4 csigolyát hidal át); legfontosabb feladata a csigolyák szegmentstabilizációja, a gerinc feszítése és forgatása.",
    "difficulty": 3,
    "origin": "Keresztcsont, lig. sacroiliacum, ágyéki, háti és alsó 4 nyaki csigolya nyúlványai.",
    "insertion": "Fölfelé haladva az összes csigolya tövisnyúlványán, beleértve az axist is."
  },
  {
    "id": "m-rectus-abdominis",
    "latin": "M. rectus abdominis",
    "hungarian": "Egyenes hasizom",
    "category": "izom",
    "region": "torzs",
    "functionDesc": "Fázisos hasizom; kétoldali működéssel a törzset előrehajlítja és szűkíti a hasüreget, egyoldali működéssel saját oldala felé hajlítja a törzset.",
    "difficulty": 1,
    "origin": "V–VII. borda (bordaporc) külső felszíne.",
    "insertion": "Szeméremcsont felső ága."
  },
  {
    "id": "m-obliquus-externus-abdominis",
    "latin": "M. obliquus externus abdominis",
    "hungarian": "Külső ferde hasizom",
    "category": "izom",
    "region": "torzs",
    "functionDesc": "Kétoldalian előrehajlítja a törzset és emeli a medencét; egyoldalian saját oldalára hajlítja, és ellenoldalra forgatja a törzset.",
    "difficulty": 2,
    "origin": "V–XII. borda külső felszíne, fűrészfog alakú csipkékkel.",
    "insertion": "Csípőlapát széle és a középvonalban a fehér vonal (linea alba)."
  },
  {
    "id": "m-obliquus-internus-abdominis",
    "latin": "M. obliquus internus abdominis",
    "hungarian": "Belső ferde hasizom",
    "category": "izom",
    "region": "torzs",
    "functionDesc": "Kétoldalian előrehajlítja a törzset és hasprést hoz létre; egyoldalian saját oldalára hajlítja ÉS saját oldalára forgatja a törzset.",
    "difficulty": 2,
    "origin": "Csípőtaréj középső vonala, ágyéki pólya (fascia thoracolumbalis), lágyékszalag alsó kétharmada.",
    "insertion": "Hátsó része a három alsó bordán, többi része a fehér vonalban (linea alba)."
  },
  {
    "id": "m-transversus-abdominis",
    "latin": "M. transversus abdominis",
    "hungarian": "Haránt hasizom",
    "category": "izom",
    "region": "torzs",
    "functionDesc": "A legmélyebb hasizomréteg; behúzza a hasfalat, felelős a hasprésért és a gerinc szegmentstabilizációjáért.",
    "difficulty": 2,
    "origin": "Hat alsó borda belső felszíne, ágyéki pólya, I–IV. ágyéki csigolya harántnyúlványa, csípőtaréj.",
    "insertion": "Széles bőnyével a fehér vonalban (linea alba)."
  },
  {
    "id": "m-quadratus-lumborum",
    "latin": "M. quadratus lumborum",
    "hungarian": "Négyszögű ágyékizom",
    "category": "izom",
    "region": "torzs",
    "functionDesc": "A hasfal hátsó részét alkotó, tónusos stabilizáló izom; kétoldalian feszíti a törzset vagy emeli a medencét, egyoldalian oldalra hajlítja a törzset.",
    "difficulty": 3,
    "origin": "Csípőtaréj hátsó része, belső ajak (a 2015-ös jegyzetben a XII. borda is szerepel eredésként).",
    "insertion": "XII. borda alsó széle és az I–IV/V. ágyéki csigolyák harántnyúlványai."
  },
  {
    "id": "medulla-spinalis",
    "latin": "Medulla spinalis",
    "hungarian": "Gerincvelő",
    "category": "szervrendszer",
    "region": "torzs",
    "functionDesc": "A gerinccsatornában az I–II. ágyéki csigolyáig húzódó központi idegrendszeri szerv; szelvényezett (31 pár gerincvelői ideg), a feltétlen reflexek központja.",
    "difficulty": 2
  },
  {
    "id": "cor",
    "latin": "Cor",
    "hungarian": "Szív",
    "category": "szervrendszer",
    "region": "torzs",
    "functionDesc": "250–300 g tömegű, izmos falú, négyüregű szívó-nyomó pumpa; jobb fele a kisvérkör, bal fele a nagyvérkör motorja.",
    "difficulty": 1
  },
  {
    "id": "myocardium",
    "latin": "Myocardium",
    "hungarian": "Szívizomréteg",
    "category": "szovet",
    "region": "torzs",
    "functionDesc": "A szívfal legvastagabb, középső rétege (az epicardium és endocardium között); állóképességi edzésre bal kamrai megvastagodással (sportszív) adaptálódik.",
    "difficulty": 2
  },
  {
    "id": "pulmo",
    "latin": "Pulmo",
    "hungarian": "Tüdő",
    "category": "szervrendszer",
    "region": "torzs",
    "functionDesc": "A külső gázcsere szerve a mellüregben; a jobb tüdő három, a bal tüdő két lebenyre osztott, felszínét a kétlemezű mellhártya (pleura) borítja.",
    "difficulty": 1
  },
  {
    "id": "alveolus",
    "latin": "Alveolus",
    "hungarian": "Tüdőhólyagocska (léghólyag)",
    "category": "szervrendszer",
    "region": "torzs",
    "functionDesc": "A hörgőfa végén elhelyezkedő apró hólyagocskák, amelyek falán és a kisvérköri kapillárisokon keresztül zajlik az oxigén és szén-dioxid cseréje.",
    "difficulty": 2
  },
  {
    "id": "clavicula",
    "latin": "Clavicula",
    "hungarian": "Kulcscsont",
    "category": "csont",
    "region": "felso-vegtag",
    "functionDesc": "A vállöv elülső csontja; a szegycsonttal (sternoclavicularis ízület) alkotja a vállöv és a törzs közötti egyetlen ízületi kapcsolatot.",
    "difficulty": 1
  },
  {
    "id": "scapula",
    "latin": "Scapula",
    "hungarian": "Lapocka",
    "category": "csont",
    "region": "felso-vegtag",
    "functionDesc": "A vállöv hátsó lapos csontja; vállcsúcsa (acromion), hollócsőrnyúlványa és vállízületi vápája (cavitas glenoidalis) fontos ízületi és izomtapadási hely. A mellkashoz izomzat rögzíti.",
    "difficulty": 1
  },
  {
    "id": "humerus",
    "latin": "Humerus",
    "hungarian": "Felkarcsont (karcsont)",
    "category": "csont",
    "region": "felso-vegtag",
    "functionDesc": "A kar (brachium) hosszú csöves csontja; proximálisan a vállízületet (caput humeri), disztálisan az alkar csontjaival a könyökízületet alkotja.",
    "difficulty": 1
  },
  {
    "id": "radius",
    "latin": "Radius",
    "hungarian": "Orsócsont",
    "category": "csont",
    "region": "felso-vegtag",
    "functionDesc": "Az alkar hüvelykujji (laterális) oldali csontja; a csuklóízület alkotásában kizárólag ez vesz részt, borintáskor (pronatio) átfordul a singcsont felett.",
    "difficulty": 1
  },
  {
    "id": "ulna",
    "latin": "Ulna",
    "hungarian": "Singcsont",
    "category": "csont",
    "region": "felso-vegtag",
    "functionDesc": "Az alkar kisujji (mediális) oldali csontja; a könyökízület alkotásában fő szerepe van, könyökkampóján (olecranon ulnae) tapad a háromfejű karizom.",
    "difficulty": 1
  },
  {
    "id": "carpus",
    "latin": "Carpus",
    "hungarian": "Kéztő (8 kéztőcsont)",
    "category": "csont",
    "region": "felso-vegtag",
    "functionDesc": "Két sorban (4 proximális, 4 disztális) elhelyezkedő nyolc köbös csont, amelyek az orsócsonttal a csuklóízületet alkotják.",
    "difficulty": 2
  },
  {
    "id": "articulatio-humeri",
    "latin": "Articulatio humeri",
    "hungarian": "Vállízület",
    "category": "izulet",
    "region": "felso-vegtag",
    "functionDesc": "Az emberi szervezet legmozgékonyabb, soktengelyű gömbízülete (lapocka vápája + karcsont feje); stabilitását elsősorban a váll- és rotátorköpeny-izmok adják.",
    "difficulty": 1
  },
  {
    "id": "articulatio-cubiti",
    "latin": "Articulatio cubiti",
    "hungarian": "Könyökízület",
    "category": "izulet",
    "region": "felso-vegtag",
    "functionDesc": "Három csont (humerus, ulna, radius) által alkotott összetett csapó-forgó ízület; mozgásai a hajlítás-feszítés (0°–150°) és a hanyintás-borintás (supinatio-pronatio).",
    "difficulty": 2
  },
  {
    "id": "articulatio-radiocarpalis",
    "latin": "Articulatio radiocarpalis",
    "hungarian": "Csuklóízület",
    "category": "izulet",
    "region": "felso-vegtag",
    "functionDesc": "Az orsócsont és az első három kéztőcsont által alkotott kéttengelyű tojásízület; mozgásai a tenyéri-kézháti hajlítás és a radiális-ulnáris kitérés.",
    "difficulty": 3
  },
  {
    "id": "m-deltoideus",
    "latin": "M. deltoideus",
    "hungarian": "Deltaizom",
    "category": "izom",
    "region": "felso-vegtag",
    "functionDesc": "A váll legerősebb, háromszög alakú izma; az egész izom 90°-ig távolítja a kart, elülső rostjai előrehúzzák és befelé forgatják, hátulsó rostjai hátrahúzzák és kifelé forgatják.",
    "difficulty": 1,
    "origin": "Kulcscsont vállcsúcsi vége (elülső), vállcsúcs (középső), lapockatövis (hátulsó).",
    "insertion": "Felkarcsont középső harmada, külső oldal, delta érdesség (tuberositas deltoidea)."
  },
  {
    "id": "m-supraspinatus",
    "latin": "M. supraspinatus",
    "hungarian": "Tövis feletti izom",
    "category": "izom",
    "region": "felso-vegtag",
    "functionDesc": "A rotátorköpeny külső izma; a deltaizommal együtt a kart a vállízületben vízszintesig emeli (abductio), segít a kifelé forgatásban és hátrafeszítésben.",
    "difficulty": 2,
    "origin": "Lapockatövis feletti árok (a csuklyásizom alatt).",
    "insertion": "Felkarcsont nagy gumójának felső izombenyomata (tuberculum majus)."
  },
  {
    "id": "m-infraspinatus",
    "latin": "M. infraspinatus",
    "hungarian": "Tövis alatti izom",
    "category": "izom",
    "region": "felso-vegtag",
    "functionDesc": "A rotátorköpeny egyik legfontosabb kifelé forgató izma; stabilizálja a vállízületet és a kart kifelé forgatja.",
    "difficulty": 2,
    "origin": "Lapockatövis alatti árok.",
    "insertion": "Felkarcsont nagy gumója (tuberculum majus)."
  },
  {
    "id": "m-teres-minor",
    "latin": "M. teres minor",
    "hungarian": "Kis görgetegizom",
    "category": "izom",
    "region": "felso-vegtag",
    "functionDesc": "A rotátorköpeny hátsó-külső izma; a tövis alatti izommal szinergizmusban a kart kifelé forgatja.",
    "difficulty": 3,
    "origin": "Lapockatövis alatti árok külső széle.",
    "insertion": "Felkarcsont nagy gumója (tuberculum majus)."
  },
  {
    "id": "m-teres-major",
    "latin": "M. teres major",
    "hungarian": "Nagy görgetegizom",
    "category": "izom",
    "region": "felso-vegtag",
    "functionDesc": "A megemelt kart a törzshöz közelíti, befelé forgatja és hátrahúzza; ina egyesül a széles hátizom inával.",
    "difficulty": 3,
    "origin": "Lapocka alsó csúcsa.",
    "insertion": "Felkarcsont kis gumója (tuberculum minus), a széles hátizom inával egyesülve."
  },
  {
    "id": "m-subscapularis",
    "latin": "M. subscapularis",
    "hungarian": "Lapocka alatti izom",
    "category": "izom",
    "region": "felso-vegtag",
    "functionDesc": "A rotátorköpeny belső (elülső) izma; a megemelt kart a törzshöz közelíti és befelé forgatja.",
    "difficulty": 3,
    "origin": "Lapocka bordák felé eső (elülső) árka.",
    "insertion": "Felkarcsont kis gumója (tuberculum minus)."
  },
  {
    "id": "m-biceps-brachii",
    "latin": "M. biceps brachii",
    "hungarian": "Kétfejű karhajlító izom",
    "category": "izom",
    "region": "felso-vegtag",
    "functionDesc": "Két ízületet (váll, könyök) áthidaló spurt izom; fő működése a könyök hajlítása és a hajlított alkar erőteljes hanyintása (supinatio), valamint a váll hajlítása.",
    "difficulty": 1,
    "origin": "Hosszú fej: vállízületi árok feletti érdesség; rövid fej: lapocka hollócsőrnyúlványa.",
    "insertion": "Közös ínnal az orsócsont érdességén (tuberositas radii)."
  },
  {
    "id": "m-brachialis",
    "latin": "M. brachialis",
    "hungarian": "Belső karizom",
    "category": "izom",
    "region": "felso-vegtag",
    "functionDesc": "Egy ízületet áthidaló tiszta könyökhajlító izom, amely a kétfejű karizom szinergistája.",
    "difficulty": 2,
    "origin": "Felkarcsont elülső felszíne.",
    "insertion": "Singcsont (ulna)."
  },
  {
    "id": "m-coracobrachialis",
    "latin": "M. coracobrachialis",
    "hungarian": "Hollócsőr-karizom",
    "category": "izom",
    "region": "felso-vegtag",
    "functionDesc": "A felkar belső-felső izma, amely a kart a vállízületben hajlítja.",
    "difficulty": 3,
    "origin": "Lapocka hollócsőrnyúlványa (a biceps rövid fejével közösen).",
    "insertion": "Felkarcsont középső harmadának mediális széle."
  },
  {
    "id": "m-triceps-brachii",
    "latin": "M. triceps brachii",
    "hungarian": "Háromfejű karfeszítő izom",
    "category": "izom",
    "region": "felso-vegtag",
    "functionDesc": "Az alkar fő feszítője a könyökízületben; hosszú feje két ízületet hidal át, így a kart hátrafelé is húzza (pl. gyorsúszó kartempó).",
    "difficulty": 1,
    "origin": "Hosszú fej: vállízületi árok alatti érdesség; külső és belső fej: felkarcsont laterális, ill. mediális hátsó felszíne.",
    "insertion": "Singcsont könyökkampója (olecranon ulnae)."
  },
  {
    "id": "pelvis",
    "latin": "Pelvis",
    "hungarian": "Medence",
    "category": "csont",
    "region": "also-vegtag",
    "functionDesc": "A két medencecsont és a keresztcsont által alkotott zárt csontos gyűrű; a törzs súlyát a combokra helyezi, védi a kismedencei szerveket és a csípőízülettel funkcionális egységet alkot.",
    "difficulty": 1
  },
  {
    "id": "os-coxae",
    "latin": "Os coxae",
    "hungarian": "Medencecsont",
    "category": "csont",
    "region": "also-vegtag",
    "functionDesc": "Három csont — csípőcsont (os ilium), ülőcsont (os ischii) és szeméremcsont (os pubis) — csontos összenövéséből (synostosis) létrejött páros csont.",
    "difficulty": 2
  },
  {
    "id": "acetabulum",
    "latin": "Acetabulum",
    "hungarian": "Csípőízületi vápa",
    "category": "csont",
    "region": "also-vegtag",
    "functionDesc": "Az a mély csontos vápa, ahol a medencecsont három része (os ilium, os ischii, os pubis) találkozik; a combcsont fejével alkotja a csípőízületet.",
    "difficulty": 2
  },
  {
    "id": "symphysis-pubica",
    "latin": "Symphysis pubica",
    "hungarian": "Szeméremcsonti porcos összeköttetés",
    "category": "izulet",
    "region": "also-vegtag",
    "functionDesc": "A két szeméremcsontot elöl összekötő rostporcos összeköttetés (synchondrosis), amely szüléskor tágulni képes.",
    "difficulty": 2
  },
  {
    "id": "femur",
    "latin": "Femur",
    "hungarian": "Combcsont",
    "category": "csont",
    "region": "also-vegtag",
    "functionDesc": "Az emberi test leghosszabb csöves csontja (40–50 cm); rajta található a nagy tompor (trochanter major) és kis tompor (trochanter minor), disztálisan kizárólag a sípcsonttal ízesül.",
    "difficulty": 1
  },
  {
    "id": "patella",
    "latin": "Patella",
    "hungarian": "Térdkalács",
    "category": "csont",
    "region": "also-vegtag",
    "functionDesc": "A négyfejű combizom inába ágyazott „íncsont” (szezámcsont), amely védi a térdízületet és növeli a feszítő izom erőkarját.",
    "difficulty": 1
  },
  {
    "id": "tibia",
    "latin": "Tibia",
    "hungarian": "Sípcsont",
    "category": "csont",
    "region": "also-vegtag",
    "functionDesc": "A lábszár mediális, erősebb teherviselő csontja; a térdízület alkotásában egyedüli lábszárcsontként vesz részt, érdességén (tuberositas tibiae) tapad a négyfejű combizom.",
    "difficulty": 1
  },
  {
    "id": "fibula",
    "latin": "Fibula",
    "hungarian": "Szárkapocscsont",
    "category": "csont",
    "region": "also-vegtag",
    "functionDesc": "A lábszár laterális, vékonyabb csontja; a térdízületben nem vesz részt, viszont alul a sípcsonttal együtt alkotja a bokavillát.",
    "difficulty": 1
  },
  {
    "id": "talus",
    "latin": "Talus",
    "hungarian": "Ugrócsont",
    "category": "csont",
    "region": "also-vegtag",
    "functionDesc": "A lábtő legfelső csontja; a lábszárcsontok bokavillájával a felső ugróízületet, a sarokcsonttal (calcaneus) és sajkacsonttal az alsó ugróízületet alkotja.",
    "difficulty": 2
  },
  {
    "id": "calcaneus",
    "latin": "Calcaneus",
    "hungarian": "Sarokcsont",
    "category": "csont",
    "region": "also-vegtag",
    "functionDesc": "A legnagyobb lábtőcsont, a lábfej hátsó támaszpontja; gumóján tapad az Achilles-ín.",
    "difficulty": 2
  },
  {
    "id": "aponeurosis-plantaris",
    "latin": "Aponeurosis plantaris",
    "hungarian": "Talpi bőnye (plantáris fascia)",
    "category": "szovet",
    "region": "also-vegtag",
    "functionDesc": "A lábfej talpi felszínét borító és védő erős kötőszövetes lemez, amely a lábboltozat fenntartásában is kulcsszerepet játszik.",
    "difficulty": 2
  },
  {
    "id": "articulatio-coxae",
    "latin": "Articulatio coxae",
    "hungarian": "Csípőízület",
    "category": "izulet",
    "region": "also-vegtag",
    "functionDesc": "Soktengelyű dióízület (acetabulum + combcsont feje), amelyet erős szalagrendszer stabilizál; mozgásai a flexio-extensio, abductio-adductio, kifelé-befelé rotatio és körzés.",
    "difficulty": 1
  },
  {
    "id": "articulatio-genus",
    "latin": "Articulatio genus",
    "hungarian": "Térdízület",
    "category": "izulet",
    "region": "also-vegtag",
    "functionDesc": "A sportolóknál legsérülékenyebb összetett csapó-forgó ízület (femur, tibia, patella); a felszíneket meniscusok egyenlítik ki, stabilitását kereszt- és oldalszalagok adják (0°–140°).",
    "difficulty": 1
  },
  {
    "id": "meniscus",
    "latin": "Meniscus (medialis et lateralis)",
    "hungarian": "Porcsarló (térdízületi rostos porc)",
    "category": "izulet",
    "region": "also-vegtag",
    "functionDesc": "Csak a térdízületben található, félhold alakú rostos porcképződmény; kiegyenlíti a combcsont és sípcsont eltérő ízfelszíneit és csillapítja az ütéseket.",
    "difficulty": 1
  },
  {
    "id": "articulatio-talocruralis",
    "latin": "Articulatio talocruralis",
    "hungarian": "Felső ugróízület (bokaízület)",
    "category": "izulet",
    "region": "also-vegtag",
    "functionDesc": "A sípcsont, szárkapocscsont (bokavilla) és ugrócsont (talus) által alkotott csapóízület; mozgásai a talpi hajlítás (plantarflexio – spicc) és lábháti hajlítás (dorsalflexio – pipa).",
    "difficulty": 2
  },
  {
    "id": "tendo-achillis",
    "latin": "Tendo Achillis",
    "hungarian": "Achilles-ín",
    "category": "szovet",
    "region": "also-vegtag",
    "functionDesc": "Az emberi szervezet legerősebb ina, a háromfejű lábikraizom (m. triceps surae) közös tapadó ina a sarokcsont gumóján.",
    "difficulty": 1
  },
  {
    "id": "pes-anserinus",
    "latin": "Pes anserinus",
    "hungarian": "Lúdláb (hármas ín)",
    "category": "szovet",
    "region": "also-vegtag",
    "functionDesc": "A sípcsont belső-felső oldalán lévő közös tapadási hely, ahol három izom ina fut össze: a szabóizom (m. sartorius), a karcsúizom (m. gracilis) és a féliginas izom (m. semitendinosus).",
    "difficulty": 3
  },
  {
    "id": "m-iliopsoas",
    "latin": "M. iliopsoas",
    "hungarian": "Csípőhorpaszizom",
    "category": "izom",
    "region": "also-vegtag",
    "functionDesc": "A nagy horpaszizomból (m. psoas major) és csípőizomból (m. iliacus) álló tónusos csípőhajlító; legerősebb combemelő. Rövidülése előrebillenti a medencét és fokozza az ágyéki lordózist.",
    "difficulty": 2,
    "origin": "M. psoas major: XII. háti és I–IV/V. ágyéki csigolyák; M. iliacus: csípőlapát belső felszíne (csípőárok).",
    "insertion": "Combcsont kis tompora (trochanter minor femoris)."
  },
  {
    "id": "m-gluteus-maximus",
    "latin": "M. gluteus maximus",
    "hungarian": "Nagy farizom",
    "category": "izom",
    "region": "also-vegtag",
    "functionDesc": "Fázisos, gyengülésre hajlamos külső csípőizom, a csípőhorpaszizom antagonistája; a csípőízület legerősebb feszítője (lépcsőzés, mászás), egyenes testtartást biztosít.",
    "difficulty": 1,
    "origin": "Csípőlapát külső felszínének hátsó része, keresztcsont hátsó felszíne, ágyéki pólya.",
    "insertion": "Felső rostok a széles combpólyában (fascia lata), alsó rostok a combcsont hátsó érdességén."
  },
  {
    "id": "m-gluteus-medius",
    "latin": "M. gluteus medius",
    "hungarian": "Középső farizom",
    "category": "izom",
    "region": "also-vegtag",
    "functionDesc": "A csípőízület erőteljes távolítója (abductor), járás közben stabilizálja a medencét; elülső rostjai befelé, hátulsó rostjai kifelé forgatják a combot.",
    "difficulty": 2,
    "origin": "Csípőlapát külső felszíne (linea glutea anterior et posterior között).",
    "insertion": "Combcsont nagy tompora (trochanter major)."
  },
  {
    "id": "m-piriformis",
    "latin": "M. piriformis",
    "hungarian": "Körtealakú izom",
    "category": "izom",
    "region": "also-vegtag",
    "functionDesc": "Tónusos, mély kifelé forgató izom; pontosan alatta fut az ülőideg (nervus ischiadicus), így zsugorodása gerincsérvre emlékeztető kisugárzó fájdalmat okozhat.",
    "difficulty": 3,
    "origin": "Keresztcsont (os sacrum).",
    "insertion": "Combcsont nagy tompora (trochanter major)."
  },
  {
    "id": "m-quadriceps-femoris",
    "latin": "M. quadriceps femoris",
    "hungarian": "Négyfejű combizom",
    "category": "izom",
    "region": "also-vegtag",
    "functionDesc": "A test legerősebb izma, a térdízület egyetlen feszítője (m. rectus femoris, m. vastus medialis, intermedius, lateralis). Csak a m. rectus femoris hidal át két ízületet (csípőt is hajlít).",
    "difficulty": 1,
    "origin": "Rectus femoris: elülső-alsó csípőtövis; vastusok: combcsont elülső, mediális és laterális felszíne.",
    "insertion": "A térdkalácson (patella) és a térdkalácsszalagon át a sípcsont érdességén (tuberositas tibiae)."
  },
  {
    "id": "m-sartorius",
    "latin": "M. sartorius",
    "hungarian": "Szabóizom",
    "category": "izom",
    "region": "also-vegtag",
    "functionDesc": "Hosszú, lapos, két ízületet áthidaló elülső combizom; hajlítja a csípőt és a térdet, hajlított térdnél befelé forgatja a lábszárat.",
    "difficulty": 2,
    "origin": "Elülső-felső csípőtövis (SIAS).",
    "insertion": "Sípcsont belső oldala, a hármas ínban (pes anserinus)."
  },
  {
    "id": "m-biceps-femoris",
    "latin": "M. biceps femoris",
    "hungarian": "Kétfejű combhajlító izom",
    "category": "izom",
    "region": "also-vegtag",
    "functionDesc": "A tónusos hamstring (hátulsó comb) csoport oldalsó tagja; hajlítja a térdet, hajlított térdnél kifelé forgatja a lábszárat, hosszú feje a csípőt is feszíti.",
    "difficulty": 1,
    "origin": "Hosszú fej: ülőgumó; rövid fej: combcsont hátsó felszíne (linea aspera).",
    "insertion": "Szárkapocscsont feje (a térdízületet kívülről megkerülve)."
  },
  {
    "id": "m-semitendinosus",
    "latin": "M. semitendinosus",
    "hungarian": "Féliginas izom",
    "category": "izom",
    "region": "also-vegtag",
    "functionDesc": "Két ízületet áthidaló hamstring izom; hajlítja a térdet, hajlított térdnél befelé forgatja a lábszárat, rögzített lábszárnál feszíti a csípőt.",
    "difficulty": 2,
    "origin": "Ülőgumó (tuber ischiadicum).",
    "insertion": "Sípcsont belső oldala, a lúdlábon (pes anserinus)."
  },
  {
    "id": "m-adductor-magnus",
    "latin": "M. adductor magnus",
    "hungarian": "Nagy combközelítő izom",
    "category": "izom",
    "region": "also-vegtag",
    "functionDesc": "A legerősebb combközelítő izom; közelíti a combot, feszíti a csípőízületet, és hajlított térdnél befelé forgatja a lábszárat.",
    "difficulty": 2,
    "origin": "Ülő- és szeméremcsont alsó ága.",
    "insertion": "Combcsont belső-hátsó érdes vonala teljes hosszában."
  },
  {
    "id": "m-gracilis",
    "latin": "M. gracilis",
    "hungarian": "Karcsúizom",
    "category": "izom",
    "region": "also-vegtag",
    "functionDesc": "A combközelítők közül az egyetlen, amely két ízületet (csípő, térd) hidal át; közelíti a combot, segít a térdhajlításban és befelé forgatja a lábszárat.",
    "difficulty": 3,
    "origin": "Szeméremcsont alsó ága (inasan).",
    "insertion": "Sípcsont belső oldala, a hármas ínban (pes anserinus)."
  },
  {
    "id": "m-triceps-surae",
    "latin": "M. triceps surae",
    "hungarian": "Háromfejű lábikraizom (vádli)",
    "category": "izom",
    "region": "also-vegtag",
    "functionDesc": "A kétfejű lábikraizomból (m. gastrocnemius — 2 ízület) és a gázlóizomból (m. soleus — 1 ízület) álló tónusos izom; a láb erőteljes talpi hajlítója (plantarflexio).",
    "difficulty": 1,
    "origin": "M. gastrocnemius: combcsont hátsó térddudorai felett; M. soleus: szárkapocs feje és sípcsont hátsó felszíne.",
    "insertion": "Közös Achilles-ínnal (tendo Achillis) a sarokcsont gumóján."
  },
  {
    "id": "m-tibialis-anterior",
    "latin": "M. tibialis anterior",
    "hungarian": "Elülső sípcsonti izom",
    "category": "izom",
    "region": "also-vegtag",
    "functionDesc": "Fázisos lábszárizom; a lábat lábháti irányba hajlítja (dorsalflexio – pipa), emeli a belső talpszélt (supinatio) és fenntartja a lábboltozatot.",
    "difficulty": 2,
    "origin": "Sípcsont külső bütyke, laterális felszíne és csontközti hártya.",
    "insertion": "Belső ékcsont és az I. lábközépcsont."
  },
  {
    "id": "bilateralis-szimmetria",
    "latin": "Bilaterális szimmetria",
    "hungarian": "Kétoldali részarányosság",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "Az emberi test fő felépítési elve: középső nyílirányú síkkal két tükörképi (jobb és bal) félre osztható (pl. két kar, két szem), bár a belső szerveknél aszimmetria alakul ki.",
    "difficulty": 1
  },
  {
    "id": "sagittalis",
    "latin": "Sagittalis",
    "hungarian": "Nyílirányú (sík)",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "Függőlegesen elölről hátrafelé haladó sík, amely a testet jobb és bal részre osztja (itt történik pl. a hajlítás és feszítés).",
    "difficulty": 1
  },
  {
    "id": "frontalis",
    "latin": "Frontalis",
    "hungarian": "Homlokirányú (sík)",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "A homlokkal párhuzamosan futó függőleges sík, amely a testet elülső és hátulsó részre osztja (itt zajlik pl. a távolítás-közelítés).",
    "difficulty": 1
  },
  {
    "id": "transversalis",
    "latin": "Transversalis / Horizontalis",
    "hungarian": "Harántirányú / Vízszintes (sík)",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "Egyenes álláskor a talajjal párhuzamos, vízszintes sík, amely felső és alsó részre osztja a testet (itt zajlanak a forgó mozgások).",
    "difficulty": 1
  },
  {
    "id": "anterior-posterior",
    "latin": "Anterior / Posterior",
    "hungarian": "Elülső / Hátulsó",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "Anatómiai irányjelző pár: az anterior a test elülső (hasi/ventralis), a posterior a hátulsó (háti/dorsalis) oldalára utal.",
    "difficulty": 1
  },
  {
    "id": "superior-inferior",
    "latin": "Superior / Inferior",
    "hungarian": "Felső / Alsó",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "Függőleges irányjelző pár: a superior a fejhez közelebbi (felső), az inferior a talajhoz közelebbi (alsó) helyzetet jelöli.",
    "difficulty": 1
  },
  {
    "id": "medialis-lateralis",
    "latin": "Medialis / Lateralis",
    "hungarian": "Középsíkhoz közelebbi / Középsíktól távolabbi",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "Oldaliságot jelölő irányjelző pár: a medialis a test középvonalához közelebb (belső), a lateralis attól távolabb (külső) eső képletet jelöl.",
    "difficulty": 1
  },
  {
    "id": "proximalis-distalis",
    "latin": "Proximalis / Distalis",
    "hungarian": "Törzshöz közelebbi / Törzstől távolabbi (végtagokon)",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "Kifejezetten a végtagokon használt irányjelző pár: pl. a könyök proximalis, a csukló distalis; az izmok eredése mindig proximalis, tapadása distalis.",
    "difficulty": 1
  },
  {
    "id": "flexio-extensio",
    "latin": "Flexio / Extensio",
    "hungarian": "Hajlítás / Feszítés (nyújtás)",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "Ellentétes ízületi mozgáspár: flexiókor a csontok bezárt szöge csökken, extensiókor nő; a 0°-os neutrális helyzeten túli természetellenes feszítés a hyperextensio.",
    "difficulty": 1
  },
  {
    "id": "abductio-adductio",
    "latin": "Abductio / Adductio",
    "hungarian": "Távolítás / Közelítés",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "A test középvonalától történő eltávolodás (abductio) és a középvonalhoz való visszaközelítés (adductio).",
    "difficulty": 1
  },
  {
    "id": "rotatio",
    "latin": "Rotatio",
    "hungarian": "Forgatás",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "A csont hossztengelye körül létrejövő forgó elmozdulás (befelé: medialis/interna, kifelé: lateralis/externa rotatio).",
    "difficulty": 1
  },
  {
    "id": "supinatio-pronatio",
    "latin": "Supinatio / Pronatio",
    "hungarian": "Hanyintás / Borintás",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "Az alkar speciális forgómozgása: supinatiónál az alkarcsontok párhuzamosak és a tenyér előre/felfelé néz; pronatiónál az orsócsont keresztezi a singcsontot és a tenyér hátra/lefelé fordul.",
    "difficulty": 2
  },
  {
    "id": "diarthrosis",
    "latin": "Diarthrosis",
    "hungarian": "Ízületes (megszakított) csontösszeköttetés",
    "category": "izulet",
    "region": "altalanos",
    "functionDesc": "Nagymértékű elmozdulást biztosító megszakított csontkapcsolat (articulatio), amelyben a csontvégek között ízületi rés, porc, tok, szalagok és synovia található.",
    "difficulty": 2
  },
  {
    "id": "synchondrosis",
    "latin": "Synchondrosis",
    "hungarian": "Porcos csontösszeköttetés",
    "category": "izulet",
    "region": "altalanos",
    "functionDesc": "Kis mértékű elmozdulást engedő folyamatos összeköttetés porc közbeiktatásával (pl. csigolyák közötti porckorongok, szeméremcsonti symphysis pubica).",
    "difficulty": 2
  },
  {
    "id": "synostosis",
    "latin": "Synostosis",
    "hungarian": "Csontos összenövés",
    "category": "izulet",
    "region": "altalanos",
    "functionDesc": "Mozdulatlan, folyamatos csontösszeköttetés, amely eredetileg különálló csontok összecsontosodásával jön létre (pl. keresztcsont, medencecsont 3 része).",
    "difficulty": 2
  },
  {
    "id": "ligamentum",
    "latin": "Ligamentum",
    "hungarian": "Ízületi szalag",
    "category": "izulet",
    "region": "altalanos",
    "functionDesc": "Tömött kollagén rostos kötőszöveti köteg, amely csontokat kapcsol össze, stabilizálja az ízületet, korlátozza a túlzott mozgást és izommunkát takarít meg.",
    "difficulty": 1
  },
  {
    "id": "synovia",
    "latin": "Synovia",
    "hungarian": "Ízületi nedv (szinoviális folyadék)",
    "category": "izulet",
    "region": "altalanos",
    "functionDesc": "Az ízületi tok belső hártyája (B-sejtek) által termelt sárgás, nyúlós folyadék; „olajozza” az ízületet és diffúzióval táplálja a porcot. Teljes újraépülése terhelés után 3–9 nap.",
    "difficulty": 2
  },
  {
    "id": "periosteum",
    "latin": "Periosteum",
    "hungarian": "Csonthártya",
    "category": "szovet",
    "region": "altalanos",
    "functionDesc": "A csontok felszínét (az ízületi porcok kivételével) borító erekben és idegekben gazdag hártya; védi, táplálja a csontot, belső osteoblast rétege vastagságbeli növekedést és csontgyógyulást végez.",
    "difficulty": 2
  },
  {
    "id": "osteon",
    "latin": "Osteon (Havers-rendszer)",
    "hungarian": "Csontegység",
    "category": "szovet",
    "region": "altalanos",
    "functionDesc": "A tömör csontszövet (substantia compacta) építőegysége: egy ereket és idegeket tartalmazó Havers-csatorna és az azt koncentrikusan körülvevő csontlemezrendszer.",
    "difficulty": 3
  },
  {
    "id": "sarcolemma",
    "latin": "Sarcolemma",
    "hungarian": "Izomrost-sejthártya",
    "category": "szovet",
    "region": "altalanos",
    "functionDesc": "A többmagvú harántcsíkolt izomrostot határoló egységes sejthártya, amelyen az ideg-véglemezről érkező ingerület (akciós potenciál) végigfut.",
    "difficulty": 2
  },
  {
    "id": "sarcomer",
    "latin": "Sarcomer",
    "hungarian": "Szarkomer (kontraktilis alapegység)",
    "category": "szovet",
    "region": "altalanos",
    "functionDesc": "A myofibrillum két Z-lemez közötti funkcionális alapegysége; az aktin (vékony, I-csík) és miozin (vastag, A-csík) fehérjeszálak egymáson való elcsúszása hozza létre az izomösszehúzódást.",
    "difficulty": 2
  },
  {
    "id": "fascia",
    "latin": "Fascia",
    "hungarian": "Izompólya",
    "category": "szovet",
    "region": "altalanos",
    "functionDesc": "A testet 3D-s hálóként átszövő, kb. 70% vizet, kollagént, elasztint és proteoglikánokat tartalmazó kötőszöveti hártya; segíti az izmok elcsúszását, tartja a szerveket és a testtartást.",
    "difficulty": 1
  },
  {
    "id": "origo-insertio",
    "latin": "Origo / Insertio",
    "hungarian": "Izom eredése / tapadása",
    "category": "tajekozodas",
    "region": "altalanos",
    "functionDesc": "Az origo (eredés) a rögzített, proximális pont; az insertio (tapadás) a nagyobb mozgást végző, disztális pont.",
    "difficulty": 2
  },
  {
    "id": "neuron",
    "latin": "Neuron",
    "hungarian": "Idegsejt",
    "category": "szovet",
    "region": "altalanos",
    "functionDesc": "Az idegszövet szerkezeti és működési alapegysége (sejttest, dendritek, axon, végkészülék); ingerelhető és ingerületet képes vezetni, érett állapotban szaporodásra képtelen.",
    "difficulty": 1
  },
  {
    "id": "axon",
    "latin": "Axon (Neurit)",
    "hungarian": "Tengelyfonal",
    "category": "szovet",
    "region": "altalanos",
    "functionDesc": "Az idegsejt hosszú nyúlványa (1–2 mm-től akár 1,4 m-ig), amely az ingerületet a sejttestből kifelé vezeti; a körülötte lévő myelin-hüvely szigetel és többszörösére gyorsítja a vezetést.",
    "difficulty": 1
  },
  {
    "id": "dendrit",
    "latin": "Dendrit",
    "hungarian": "Plazmanyúlvány (rövid idegnyúlvány)",
    "category": "szovet",
    "region": "altalanos",
    "functionDesc": "Az idegsejttestből kiinduló rövid, faágszerű nyúlványok, amelyek az ingerek felvételét és a sejttest felé továbbítását végzik.",
    "difficulty": 1
  },
  {
    "id": "synapsis",
    "latin": "Synapsis",
    "hungarian": "Szinapszis (idegsejtek közötti kapcsolat)",
    "category": "szovet",
    "region": "altalanos",
    "functionDesc": "Két idegsejt (vagy ideg- és izomsejt: neuromuszkuláris junkció) közötti, csak egyirányú (polarizált) ingerületátadást lehetővé tevő kapcsolódási pont neurotranszmitterekkel (pl. acetilkolin).",
    "difficulty": 2
  },
  {
    "id": "hemoglobin",
    "latin": "Hemoglobin",
    "hungarian": "Vörös vérfesték",
    "category": "szervrendszer",
    "region": "altalanos",
    "functionDesc": "A vörösvérsejtekben található fehérje, amely megköti és szállítja az oxigént; a nagyobb teljes hemoglobinkészlet magasabb aerob teljesítőképességet eredményez.",
    "difficulty": 1
  }
];
