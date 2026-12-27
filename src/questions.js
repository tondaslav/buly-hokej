// Curated Czech Hockey Question Bank for BULY!
// 92 verified, unambiguous hockey questions across 4 game types.

export const JERSEY_COLORS = [
  { id: 'czech-red', name: 'Repre červená', primary: '#c81e32', accent: '#ffffff', trim: '#1d4ed8' },
  { id: 'boston-gold', name: 'Medvědí zlatá', primary: '#d99b00', accent: '#11161f', trim: '#f8fafc' },
  { id: 'leafs-blue', name: 'Modrá lajna', primary: '#1554b8', accent: '#ffffff', trim: '#93c5fd' },
  { id: 'oilers-orange', name: 'Olejářská', primary: '#d9531e', accent: '#ffffff', trim: '#0f2b5b' },
  { id: 'stars-green', name: 'Hvězdná zelená', primary: '#137a4b', accent: '#ffffff', trim: '#d1fae5' },
  { id: 'steel-trinec', name: 'Ocelářská', primary: '#8b1526', accent: '#f8fafc', trim: '#cbd5e1' },
  { id: 'avalanche-burgundy', name: 'Lavina vínová', primary: '#6f1d3a', accent: '#f8fafc', trim: '#38bdf8' },
  { id: 'ice-white', name: 'Ledová bílá', primary: '#e2ecf5', accent: '#0f172a', trim: '#d92638' }
];

export const BOT_LEGENDS = [
  { name: 'Jarda', jerseyNumber: 68, jerseyColor: 'steel-trinec', skill: 0.78 },
  { name: 'Hašan', jerseyNumber: 39, jerseyColor: 'czech-red', skill: 0.74 },
  { name: 'Pasta', jerseyNumber: 88, jerseyColor: 'boston-gold', skill: 0.70 }
];

export const CATEGORY_LABELS = {
  nhl: 'NHL',
  czech: 'Český hokej',
  rules: 'Pravidla',
  legends: 'Legendy & Historie'
};

export const TYPE_LABELS = {
  quiz: 'Rychlé buly',
  estimate: 'Tipovačka na přesno',
  referee: 'Rozhodčí: Gól, nebo faul?',
  whois: 'Kdo je to?'
};

export const GAME_MODES = [
  {
    id: 'full',
    name: 'Plný zápas',
    subtitle: '3 třetiny + Vabank nájezd',
    rounds: 12,
    badge: 'DOPORUČENO',
    description: 'Klasické buly, tipovačka na přesno, sporné situace rozhodčího, hádání hráče po nápovědách a finálový sázkový nájezd.'
  },
  {
    id: 'sprint',
    name: 'Rychlá třetina',
    subtitle: '6 kol za 3 minuty',
    rounds: 6,
    badge: 'RYCHLOVKA',
    description: 'Krátký svižný mix všech disciplín zakončený vabankem. Ideální o přestávce mezi třetinami.'
  },
  {
    id: 'tipovacka',
    name: 'Čistá tipovačka',
    subtitle: '9 odhadů na přesno',
    rounds: 9,
    badge: 'ODHADY',
    description: 'Jen číselné tipy — rekordy, rychlosti střel, roky a statistiky. Nejbližší tip bere gól!'
  },
  {
    id: 'nhl',
    name: 'NHL Speciál',
    subtitle: '11 kol ze zámoří',
    rounds: 11,
    badge: 'ZÁMOŘÍ',
    description: 'Stanley Cup, Original Six, drafty, trofeje, legendy a rekordy nejlepší ligy světa.'
  },
  {
    id: 'czech',
    name: 'Český led',
    subtitle: '11 kol repre & Extraliga',
    rounds: 11,
    badge: 'DOMÁCÍ',
    description: 'Nagano 1998, zlatý hattrick, MS 2024 v Praze, Extraliga a české hvězdy v NHL.'
  },
  {
    id: 'rules',
    name: 'Pravidla & Sudí',
    subtitle: '9 zapeklitých verdiktů',
    rounds: 9,
    badge: 'PRUHOVANÍ',
    description: 'Ofsajd, hybridní icing, 3 na 3 v prodloužení, vysoká hůl a trenérské výzvy. Kdo má u piva pravdu?'
  }
];

export const QUESTION_BANK = [
  // =========================================================================
  // 1. QUIZ (4 options) — NHL, Czech, Legends, Rules (36 questions)
  // =========================================================================
  {
    id: 'q-nhl-1',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Který klub NHL má v historii nejvíce vítězství ve Stanley Cupu?',
    options: ['Toronto Maple Leafs', 'Montreal Canadiens', 'Detroit Red Wings', 'Boston Bruins'],
    correctIndex: 1,
    fact: 'Montreal Canadiens získali rekordních 24 Stanley Cupů, naposledy v roce 1993.'
  },
  {
    id: 'q-nhl-2',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Která trofej v NHL se uděluje nejproduktivnějšímu hráči základní části?',
    options: ['Hart Memorial Trophy', 'Art Ross Trophy', 'Conn Smythe Trophy', 'Ted Lindsay Award'],
    correctIndex: 1,
    fact: 'Art Ross Trophy vyhrál Wayne Gretzky 10× a Jaromír Jágr hned 5× (1995, 1998–2001).'
  },
  {
    id: 'q-nhl-3',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Který z těchto klubů NEPATŘÍ mezi legendární „Original Six“?',
    options: ['Chicago Blackhawks', 'New York Rangers', 'Philadelphia Flyers', 'Detroit Red Wings'],
    correctIndex: 2,
    fact: 'Original Six tvoří Montreal, Toronto, Boston, Detroit, Chicago a NY Rangers. Philadelphia vstoupila až při expanzi v roce 1967.'
  },
  {
    id: 'q-nhl-4',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Jakou trofej získává nejužitečnější hráč (MVP) celého play-off NHL?',
    options: ['Conn Smythe Trophy', 'Hart Trophy', 'Calder Trophy', 'Frank J. Selke Trophy'],
    correctIndex: 0,
    fact: 'Conn Smythe Trophy se uděluje od roku 1965. V roce 2024 ji vyhrál Connor McDavid i přes prohru Edmontonu ve finále.'
  },
  {
    id: 'q-nhl-5',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Který klub NHL vyhrál svůj historicky první Stanley Cup v roce 2024 po sedmizápasové bitvě s Edmontonem?',
    options: ['Vegas Golden Knights', 'Florida Panthers', 'Dallas Stars', 'Carolina Hurricanes'],
    correctIndex: 1,
    fact: 'Florida Panthers vyhráli 7. zápas finále 2:1 poté, co Edmonton dokázal srovnat sérii z 0:3 na 3:3.'
  },
  {
    id: 'q-nhl-6',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Který obránce NHL drží rekord v počtu získaných Norris Trophy (8×)?',
    options: ['Nicklas Lidström', 'Ray Bourque', 'Bobby Orr', 'Paul Coffey'],
    correctIndex: 2,
    fact: 'Bobby Orr vyhrál Norris Trophy osmkrát za sebou v letech 1968–1975. Nicklas Lidström jich má sedm.'
  },
  {
    id: 'q-nhl-7',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Které číslo dresu je v NHL vyřazeno napříč celou ligou a nesmí ho nosit žádný hráč?',
    options: ['9', '66', '99', '4'],
    correctIndex: 2,
    fact: 'Číslo 99 Wayna Gretzkyho vyřadila NHL celoligově v únoru 2000 během All-Star víkendu v Torontu.'
  },
  {
    id: 'q-nhl-8',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Která cena v NHL patří nejlepšímu nováčkovi sezóny?',
    options: ['Calder Memorial Trophy', 'Lady Byng Trophy', 'Jack Adams Award', 'Bill Masterton Trophy'],
    correctIndex: 0,
    fact: 'Calder Trophy se uděluje od roku 1933. Z Čechů skončili v minulosti vysoko například Dominik Kubalík či Lukáš Dostál.'
  },
  {
    id: 'q-nhl-9',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Kdo jako první brankář v historii NHL vyhrál Hart Trophy pro MVP ligy dvakrát za sebou?',
    options: ['Martin Brodeur', 'Patrick Roy', 'Dominik Hašek', 'Ken Dryden'],
    correctIndex: 2,
    fact: 'Dominik Hašek získal Hart Trophy v letech 1997 a 1998 v dresu Buffala Sabres — dodnes jedinečný kousek mezi brankáři.'
  },
  {
    id: 'q-nhl-10',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Který klub draftoval Connora McDavida jako jedničku draftu v roce 2015?',
    options: ['Buffalo Sabres', 'Toronto Maple Leafs', 'Edmonton Oilers', 'Arizona Coyotes'],
    correctIndex: 2,
    fact: 'Edmonton Oilers vyhráli draftovou loterii 2015 a McDavid si vzal číslo 97 podle svého ročníku narození (1997).'
  },
  {
    id: 'q-nhl-11',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Jak se jmenuje trofej pro nejlepšího bránícího útočníka NHL?',
    options: ['Frank J. Selke Trophy', 'Norris Trophy', 'William M. Jennings Trophy', 'King Clancy Trophy'],
    correctIndex: 0,
    fact: 'Rekordmanem Frank J. Selke Trophy je Patrice Bergeron z Boston Bruins, který ji získal šestkrát.'
  },
  {
    id: 'q-nhl-12',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Který český útočník nastřílel v sezóně 2002/03 rovných 50 gólů a vyhrál Maurice Richard Trophy?',
    options: ['Jaromír Jágr', 'Milan Hejduk', 'Patrik Eliáš', 'Martin Straka'],
    correctIndex: 1,
    fact: 'Milan Hejduk v dresu Colorada Avalanche ovládl střelce NHL s 50 góly a stal se prvním Čechem s touto trofejí.'
  },
  {
    id: 'q-nhl-13',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Který tým drží rekord v počtu výher v jedné základní části NHL (65 výher v sezóně 2022/23)?',
    options: ['Tampa Bay Lightning', 'Detroit Red Wings', 'Boston Bruins', 'Montreal Canadiens'],
    correctIndex: 2,
    fact: 'Boston Bruins v sezóně 2022/23 nasbírali rekordních 65 výher a 135 bodů — aby pak v 1. kole play-off šokujícím způsobem vypadli s Floridou.'
  },
  {
    id: 'q-nhl-14',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Který gólman drží rekord NHL v počtu vychytaných výher v základní části (691 výher)?',
    options: ['Patrick Roy', 'Martin Brodeur', 'Marc-André Fleury', 'Roberto Luongo'],
    correctIndex: 1,
    fact: 'Martin Brodeur odchytal téměř celou kariéru v New Jersey Devils a zapsal 691 výher a 125 čistých kont.'
  },
  {
    id: 'q-nhl-15',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Za co se v NHL uděluje Lady Byng Memorial Trophy?',
    options: ['Za nejtvrdší hity sezóny', 'Za nejslušnějšího hráče s vysokou herní úrovní', 'Za největší počet blokovaných střel', 'Za nejlepšího trenéra'],
    correctIndex: 1,
    fact: 'Lady Byng Trophy oceňuje kombinaci sportovního gentlemanského chování a špičkového hokejového umění. Vyhrál ji i Jiří Hudler (2015).'
  },
  {
    id: 'q-nhl-16',
    type: 'quiz',
    category: 'nhl',
    prompt: 'Který český hokejista byl v roce 1990 draftován jako celková 5. volba týmem Pittsburgh Penguins?',
    options: ['Robert Holík', 'Petr Nedvěd', 'Jaromír Jágr', 'Martin Ručinský'],
    correctIndex: 2,
    fact: 'V legendárním draftu 1990 šel Petr Nedvěd jako dvojka do Vancouveru a Jaromír Jágr jako pětka do Pittsburghu.'
  },
  {
    id: 'q-czech-1',
    type: 'quiz',
    category: 'czech',
    prompt: 'Kdo vstřelil jediný a vítězný gól ve finále olympijského turnaje v Naganu 1998 proti Rusku?',
    options: ['Jaromír Jágr', 'Petr Svoboda', 'Vladimír Růžička', 'Martin Ručinský'],
    correctIndex: 1,
    fact: 'Obránce Petr Svoboda propálil Michaila Štalenkova v čase 48:08 z mezikruží a zařídil slavné vítězství 1:0.'
  },
  {
    id: 'q-czech-2',
    type: 'quiz',
    category: 'czech',
    prompt: 'Kdo vstřelil vítězný gól Česka ve finále MS 2024 v Praze proti Švýcarsku (2:0)?',
    options: ['Roman Červenka', 'Martin Nečas', 'David Pastrňák', 'David Kämpf'],
    correctIndex: 2,
    fact: 'David Pastrňák trefil v 50. minutě dělovkou z kruhu horní roh a David Kämpf přidal pojistku do prázdné branky.'
  },
  {
    id: 'q-czech-3',
    type: 'quiz',
    category: 'czech',
    prompt: 'Který hráč rozhodl v prodloužení finále MS 2001 v Hannoveru proti Finsku a zkompletoval český zlatý hattrick?',
    options: ['David Moravec', 'Robert Reichel', 'Viktor Ujčík', 'Pavel Patera'],
    correctIndex: 0,
    fact: 'David Moravec zakončil svůj legendární nájezd bekhendovou kličkou v prodloužení (3:2) a stvrdil třetí zlato v řadě (1999–2001).'
  },
  {
    id: 'q-czech-4',
    type: 'quiz',
    category: 'czech',
    prompt: 'Kdo stál na lavičce jako hlavní trenér zlatého českého týmu na MS 2024 v Praze?',
    options: ['Kari Jalonen', 'Radim Rulík', 'Miloš Říha', 'Filip Pešán'],
    correctIndex: 1,
    fact: 'Radim Rulík přivedl Česko v domácí O2 areně k prvnímu titulu mistrů světa po 14 letech.'
  },
  {
    id: 'q-czech-5',
    type: 'quiz',
    category: 'czech',
    prompt: 'Který extraligový klub získal neuvěřitelných 5 mistrovských titulů v řadě v letech 2019 až 2024?',
    options: ['HC Dynamo Pardubice', 'HC Kometa Brno', 'HC Oceláři Třinec', 'HC Sparta Praha'],
    correctIndex: 2,
    fact: 'Oceláři Třinec ovládli extraligu v letech 2019, 2021, 2022, 2023 a 2024 (sezóna 2019/20 se nedohrála). Vyrovnali tím 5 titulů Vsetína v řadě.'
  },
  {
    id: 'q-czech-6',
    type: 'quiz',
    category: 'czech',
    prompt: 'Který český brankář vychytal čisté konto ve finále MS 2024 v Praze proti Švýcarsku?',
    options: ['Petr Mrázek', 'Karel Vejmelka', 'Lukáš Dostál', 'Šimon Hrubec'],
    correctIndex: 2,
    fact: 'Lukáš Dostál pochytal všech 31 švýcarských střel a byl vyhlášen nejlepším brankářem celého šampionátu.'
  },
  {
    id: 'q-czech-7',
    type: 'quiz',
    category: 'czech',
    prompt: 'Který český útočník byl jediným pamětníkem zlatého MS 2010, který v roce 2024 v Praze zvedl pohár jako kapitán?',
    options: ['Jakub Voráček', 'Roman Červenka', 'Tomáš Rolinek', 'Jan Kovář'],
    correctIndex: 1,
    fact: 'Roman Červenka (#10) vyhrál zlato už v roce 2010 (tehdy pod kapitánem Rolinkem) a o 14 let později jako kapitán dovedl Česko k titulu v Praze!'
  },
  {
    id: 'q-czech-8',
    type: 'quiz',
    category: 'czech',
    prompt: 'Který český útočník získal dva Stanley Cupy po sobě (2020 a 2021) v dresu Tampa Bay Lightning?',
    options: ['David Krejčí', 'Ondřej Palát', 'Jakub Vrána', 'Tomáš Hertl'],
    correctIndex: 1,
    fact: 'Ondřej Palát patřil ke klíčovým mužům play-off Tampy Bay a v roce 2020 i 2021 pozvedl Stanley Cup.'
  },
  {
    id: 'q-czech-9',
    type: 'quiz',
    category: 'czech',
    prompt: 'Který klub české extraligy vyhrál v 90. letech slavnou sérii pěti titulů v řadě (1995–1999)?',
    options: ['HC Olomouc', 'HC Petra Vsetín', 'HC Dukla Jihlava', 'HC Sparta Praha'],
    correctIndex: 1,
    fact: 'Vsetín s hráči jako Jiří Dopita, Roman Čechmánek nebo Pavel Patera dominoval lize v druhé polovině 90. let.'
  },
  {
    id: 'q-czech-10',
    type: 'quiz',
    category: 'czech',
    prompt: 'Kdo je historicky nejproduktivnějším hráčem klubu New Jersey Devils v NHL?',
    options: ['Scott Stevens', 'Patrik Eliáš', 'Zach Parise', 'Bobby Holík'],
    correctIndex: 1,
    fact: 'Patrik Eliáš (#26) nasbíral za Devils 1 025 bodů (408 gólů + 617 asistencí) a klub mu vyřadil dres.'
  },
  {
    id: 'q-czech-11',
    type: 'quiz',
    category: 'czech',
    prompt: 'Který český obránce získal Stanley Cup v roce 2001 s Coloradem Avalanche a odehrál v NHL přes 770 zápasů?',
    options: ['Jiří Fischer', 'Martin Škoula', 'Karel Rachůnek', 'Filip Kuba'],
    correctIndex: 1,
    fact: 'Martin Škoula (#41) vyhrál Stanley Cup s Coloradem Avalanche v roce 2001 a v základní části NHL zapsal 776 zápasů.'
  },
  {
    id: 'q-czech-12',
    type: 'quiz',
    category: 'czech',
    prompt: 'Proti komu Česko vyhrálo semifinále olympiády v Naganu 1998 na samostatné nájezdy?',
    options: ['Proti USA', 'Proti Švédsku', 'Proti Kanadě', 'Proti Finsku'],
    correctIndex: 2,
    fact: 'V památných nájezdech proti Kanadě proměnil pouze Robert Reichel a Dominik Hašek vychytal všechny kanadské hvězdy včetně Bourqua a Lindrose.'
  },
  {
    id: 'q-legends-1',
    type: 'quiz',
    category: 'legends',
    prompt: 'Jakou slavnou přezdívku měl legendární útočník Mario Lemieux (#66)?',
    options: ['The Great One', 'Le Magnifique (Super Mario)', 'Mr. Hockey', 'The Rocket'],
    correctIndex: 1,
    fact: 'Mario Lemieux jako jediný v historii NHL vstřelil v jednom zápase 5 gólů 5 různými způsoby (5 na 5, přesilovka, oslabení, trestné střílení, prázdná branka)!'
  },
  {
    id: 'q-legends-2',
    type: 'quiz',
    category: 'legends',
    prompt: 'Který hráč má v NHL rekord v počtu bodů za JEDNU sezónu (215 bodů v sezóně 1985/86)?',
    options: ['Mario Lemieux', 'Wayne Gretzky', 'Phil Esposito', 'Steve Yzerman'],
    correctIndex: 1,
    fact: 'Wayne Gretzky dal v sezóně 1985/86 celkem 52 gólů a neuvěřitelných 163 asistencí. Nikdo jiný se přes 200 bodů nikdy nedostal.'
  },
  {
    id: 'q-legends-3',
    type: 'quiz',
    category: 'legends',
    prompt: 'Jaké číslo dresu nosil legendární „Mr. Hockey“ Gordie Howe?',
    options: ['4', '9', '19', '7'],
    correctIndex: 1,
    fact: 'Podle něj se také jmenuje „Gordie Howe hat-trick“: gól, asistence a bitka v jednom zápase!'
  },
  {
    id: 'q-legends-4',
    type: 'quiz',
    category: 'legends',
    prompt: 'Který kanadský centr rozhodl „zlatým gólem“ v prodloužení finále olympiády 2010 ve Vancouveru proti USA?',
    options: ['Jonathan Toews', 'Sidney Crosby', 'Jarome Iginla', 'Ryan Getzlaf'],
    correctIndex: 1,
    fact: '„Iggy!“ zakřičel Sidney Crosby na Jaroma Iginlu a v čase 7:40 prodloužení prostřelil Ryana Millera na 3:2.'
  },
  {
    id: 'q-rules-1',
    type: 'quiz',
    category: 'rules',
    prompt: 'V prodloužení 3 na 3 v NHL dostane jeden tým 2minutový trest. Kolik hráčů v poli mají oba týmy na ledě?',
    options: ['3 na 2', '4 na 3', '5 na 4', '4 na 2'],
    correctIndex: 1,
    fact: 'V hokeji nesmí klesnout počet hráčů v poli pod 3! Proto se místo ubírání přidává hráč soupeři — hraje se 4 na 3 (při dalším trestu 5 na 3).'
  },
  {
    id: 'q-rules-2',
    type: 'quiz',
    category: 'rules',
    prompt: 'Jaká výška hole rozhoduje o tom, zda byl gól tečován „vysokou holí“ a neplatí?',
    options: ['Výška ramen střelce', 'Výška horní tyčky branky (122 cm)', 'Výška helmy brankáře', 'Výška pasu'],
    correctIndex: 1,
    fact: 'Důležitý rozdíl: při hře v poli rozhoduje výška ramen, ale pro uznání GÓLU je hranicí výška horní tyčky branky (122 cm / 4 stopy)!'
  },
  {
    id: 'q-rules-3',
    type: 'quiz',
    category: 'rules',
    prompt: 'Co je to v NHL „Gordie Howe hat-trick“?',
    options: ['3 góly v jedné třetině', 'Gól v přesilovce, oslabení i 5 na 5', 'Gól, asistence a pěstní souboj v jednom zápase', '3 vítězné góly za sebou'],
    correctIndex: 2,
    fact: 'Přestože nese jméno Gordieho Howea, samotný Howe ho v NHL zaznamenal jen dvakrát. Rekordmanem je Rick Tocchet (18×).'
  },
  {
    id: 'q-rules-4',
    type: 'quiz',
    category: 'rules',
    prompt: 'Co následuje v NHL, když trenér podá trenérskou výzvu (Coach’s Challenge) na ofsajd nebo nedovolené bránění brankáři a NEUSPĚJE?',
    options: ['Ztratí jen oddechový čas', 'Tým dostane 2minutový trest za zdržování hry', 'Soupeř jede trestné střílení', 'Nic, může to zkusit znovu'],
    correctIndex: 1,
    fact: 'Neúspěšná trenérská výzva v NHL stojí 2 minuty za zdržování hry. Druhá neúspěšná výzva v témže zápase dokonce 2+2 minuty!'
  },

  // =========================================================================
  // 2. ESTIMATE (Tipovačka na přesno) — 24 verified numeric questions
  // =========================================================================
  {
    id: 'e-1',
    type: 'estimate',
    category: 'czech',
    prompt: 'Kolik kanadských bodů nasbíral Jaromír Jágr celkem v základní části NHL?',
    answer: 1921,
    unit: 'bodů',
    min: 1100,
    max: 2400,
    step: 1,
    fact: 'Jaromír Jágr zapsal přesně 1 921 bodů (766 gólů + 1 155 asistencí) v 1 733 zápasech — 2. místo v celé historii NHL za Gretzkym!'
  },
  {
    id: 'e-2',
    type: 'estimate',
    category: 'nhl',
    prompt: 'Jakou rychlostí (v km/h) letěla rekordní dělovka Zdena Cháry v NHL Skills Competition 2012?',
    answer: 175,
    unit: 'km/h',
    min: 130,
    max: 210,
    step: 1,
    fact: 'Zdeno Chára vypálil rychlostí 108,8 mph, což odpovídá 175,1 km/h! Dodnes legendární rekord soutěže NHL All-Star.'
  },
  {
    id: 'e-3',
    type: 'estimate',
    category: 'nhl',
    prompt: 'Kolik gólů nastřílel Wayne Gretzky v základní části NHL?',
    answer: 894,
    unit: 'gólů',
    min: 600,
    max: 1100,
    step: 1,
    fact: 'Wayne Gretzky skončil přesně na 894 gólech — a přidal k nim neuvěřitelných 1 963 asistencí (celkem 2 857 bodů).'
  },
  {
    id: 'e-4',
    type: 'estimate',
    category: 'nhl',
    prompt: 'Kolik minut čistého času trval nejdelší zápas v historii play-off NHL (Detroit vs. Montreal Maroons, 1936)?',
    answer: 176,
    unit: 'minut',
    min: 90,
    max: 240,
    step: 1,
    fact: 'Zápas se protáhl až do 6. prodloužení — skončil v čase 176 minut a 30 sekund vítězným gólem Mud Bruneteaua (1:0) ve 2:25 ráno!'
  },
  {
    id: 'e-5',
    type: 'estimate',
    category: 'rules',
    prompt: 'Kolik gramů váží oficiální hokejový puk (střed povoleného rozmezí)?',
    answer: 163,
    unit: 'g',
    min: 80,
    max: 300,
    step: 1,
    fact: 'Oficiální puk z vulkanizované pryže musí vážit mezi 156 a 170 gramy (střed 163 g) a před zápasem se chladí pod bod mrazu, aby méně skákal.'
  },
  {
    id: 'e-6',
    type: 'estimate',
    category: 'rules',
    prompt: 'Jaká je přesná šířka hokejové branky (vnitřní rozměr v centimetrech)?',
    answer: 183,
    unit: 'cm',
    min: 140,
    max: 240,
    step: 1,
    fact: 'Hokejová branka má rozměry 6 × 4 stopy — tedy přesně 183 cm na šířku a 122 cm na výšku.'
  },
  {
    id: 'e-7',
    type: 'estimate',
    category: 'nhl',
    prompt: 'Kolik Stanley Cupů vyhrál historicky nejúspěšnější klub NHL Montreal Canadiens?',
    answer: 24,
    unit: 'pohárů',
    min: 8,
    max: 35,
    step: 1,
    fact: 'Montreal Canadiens získali 24 Stanley Cupů (druhé Toronto jich má 13, třetí Detroit 11).'
  },
  {
    id: 'e-8',
    type: 'estimate',
    category: 'czech',
    prompt: 'V jakém roce získalo samostatné Česko svůj PRVNÍ titul mistrů světa (ve Vídni)?',
    answer: 1996,
    unit: 'rok',
    min: 1993,
    max: 2005,
    step: 1,
    fact: 'V roce 1996 ve Vídni porazilo Česko ve finále Kanadu 4:2 dvěma góly Martina Procházky a vítěznou trefou Roberta Langa.'
  },
  {
    id: 'e-9',
    type: 'estimate',
    category: 'nhl',
    prompt: 'Kolik gólů nastřílel David Pastrňák ve své životní základní části NHL 2022/23 za Boston?',
    answer: 61,
    unit: 'gólů',
    min: 35,
    max: 80,
    step: 1,
    fact: 'V sezóně 2022/23 nasázel Pasta 61 gólů a 113 bodů — jako první Čech po Jaromíru Jágrovi (62 gólů v roce 1995/96) překonal šedesátku!'
  },
  {
    id: 'e-10',
    type: 'estimate',
    category: 'nhl',
    prompt: 'V kolika zápasech nastřílel Wayne Gretzky rekordních 50 gólů v sezóně 1981/82 („50 in 39“)?',
    answer: 39,
    unit: 'zápasů',
    min: 20,
    max: 65,
    step: 1,
    fact: 'Gretzky dal 50 gólů za pouhých 39 utkání (v tom 39. zápase nasázel Philadelphii 5 gólů!) a celou sezónu zakončil na rekordních 92 gólech.'
  },
  {
    id: 'e-11',
    type: 'estimate',
    category: 'legends',
    prompt: 'Kolik Vezina Trophy pro nejlepšího brankáře NHL získal během kariéry Dominik Hašek?',
    answer: 6,
    unit: 'trofejí',
    min: 1,
    max: 12,
    step: 1,
    fact: 'Dominátor ovládl Vezina Trophy šestkrát (1994, 1995, 1997, 1998, 1999, 2001) — nejvíc v moderní éře NHL.'
  },
  {
    id: 'e-12',
    type: 'estimate',
    category: 'nhl',
    prompt: 'Kolik týmů dnes hraje základní část NHL?',
    answer: 32,
    unit: 'týmů',
    min: 20,
    max: 40,
    step: 1,
    fact: 'NHL má 32 týmů rozdělených do 2 konferencí a 4 divizí po 8 týmech (32. týmem se stal Seattle Kraken v roce 2021).'
  },
  {
    id: 'e-13',
    type: 'estimate',
    category: 'nhl',
    prompt: 'Kolik zápasů odehraje každý tým v základní části jedné sezóny NHL?',
    answer: 82,
    unit: 'zápasů',
    min: 48,
    max: 100,
    step: 1,
    fact: 'Každý tým odehraje 82 zápasů (41 doma a 41 venku) — oproti české extralize, kde má základní část 52 kol.'
  },
  {
    id: 'e-14',
    type: 'estimate',
    category: 'czech',
    prompt: 'Kolik centimetrů měřil Zdeno Chára, nejvyšší hráč v historii NHL?',
    answer: 206,
    unit: 'cm',
    min: 190,
    max: 225,
    step: 1,
    fact: 'Zdeno Chára měří bez bruslí 206 cm (6 stop a 9 palců) a dostal od NHL speciální výjimku na prodlouženou hokejku.'
  },
  {
    id: 'e-15',
    type: 'estimate',
    category: 'czech',
    prompt: 'Kolik zápasů základní části NHL stihl odehrát Jaromír Jágr za svou kariéru?',
    answer: 1733,
    unit: 'zápasů',
    min: 1100,
    max: 2000,
    step: 1,
    fact: 'Jaromír Jágr nastoupil do 1 733 utkání základní části (4. místo v historii NHL) a k tomu přidal 208 zápasů v play-off.'
  },
  {
    id: 'e-16',
    type: 'estimate',
    category: 'nhl',
    prompt: 'Kolik kilogramů váží přibližně slavný Stanley Cup?',
    answer: 16,
    unit: 'kg',
    min: 5,
    max: 35,
    step: 1,
    fact: 'Stanley Cup váží 15,5 kg (34,5 liber) a měří 89,5 cm. Zvedat ho nad hlavu po 4 vyhraných sériích dá pořádnou práci!'
  },
  {
    id: 'e-17',
    type: 'estimate',
    category: 'czech',
    prompt: 'Kolik diváků sledovalo přímo v O2 areně finále MS 2024 Česko vs. Švýcarsko?',
    answer: 17413,
    unit: 'diváků',
    min: 12000,
    max: 22000,
    step: 10,
    fact: 'Pražská O2 arena hlásila vyprodáno: 17 413 diváků a celková návštěvnost šampionátu v Praze a Ostravě (797 727) překonala historický rekord MS!'
  },
  {
    id: 'e-18',
    type: 'estimate',
    category: 'rules',
    prompt: 'Jaká je délka standardního hokejového hřiště podle pravidel IIHF (v metrech)?',
    answer: 60,
    unit: 'm',
    min: 40,
    max: 85,
    step: 1,
    fact: 'Hokejové kluziště měří 60 metrů na délku (v NHL 200 stop = 60,96 m) a na šířku 26 až 30 metrů.'
  },
  {
    id: 'e-19',
    type: 'estimate',
    category: 'nhl',
    prompt: 'V jakém roce byla založena NHL (National Hockey League)?',
    answer: 1917,
    unit: 'rok',
    min: 1890,
    max: 1950,
    step: 1,
    fact: 'NHL vznikla 26. listopadu 1917 v Montrealu jako nástupkyně ligy NHA — původně se 4 kanadskými týmy.'
  },
  {
    id: 'e-20',
    type: 'estimate',
    category: 'legends',
    prompt: 'Kolik gólů v základní části NHL dal za kariéru Jaromír Jágr?',
    answer: 766,
    unit: 'gólů',
    min: 500,
    max: 900,
    step: 1,
    fact: '766 gólů řadí Jaromíra Jágra mezi absolutní střeleckou smetánku dějin NHL — dodnes drží i rekord v počtu vítězných gólů (135)!'
  },
  {
    id: 'e-21',
    type: 'estimate',
    category: 'czech',
    prompt: 'Kolik celkových titulů mistrů světa má Česko + Československo dohromady (včetně MS 2024)?',
    answer: 13,
    unit: 'titulů',
    min: 5,
    max: 22,
    step: 1,
    fact: 'Československo získalo 6 titulů (1947, 1949, 1972, 1976, 1977, 1985) a samostatná ČR přidala 7 zlatých (1996, 1999, 2000, 2001, 2005, 2010, 2024) = celkem 13!'
  },
  {
    id: 'e-22',
    type: 'estimate',
    category: 'nhl',
    prompt: 'Kolik bodů nasbíral Connor McDavid během jediného play-off NHL v roce 2024?',
    answer: 42,
    unit: 'bodů',
    min: 20,
    max: 55,
    step: 1,
    fact: 'McDavid nasbíral 42 bodů (8+34) a se 34 asistencemi překonal dokonce i play-off rekord Wayna Gretzkyho (31 asistencí)!'
  },
  {
    id: 'e-23',
    type: 'estimate',
    category: 'czech',
    prompt: 'Kolik kol má základní část české hokejové Tipsport extraligy (14 týmů, 4× každý s každým)?',
    answer: 52,
    unit: 'kol',
    min: 30,
    max: 70,
    step: 1,
    fact: '13 soupeřů × 4 zápasy = přesně 52 kol základní části, po kterých následuje předkolo a play-off.'
  },
  {
    id: 'e-24',
    type: 'estimate',
    category: 'nhl',
    prompt: 'Kolik zápasů bez přerušení drží „Ironman“ rekord NHL Phil Kessel?',
    answer: 1064,
    unit: 'zápasů',
    min: 600,
    max: 1300,
    step: 1,
    fact: 'Phil Kessel nevynechal jediný zápas základní části dlouhých 1 064 utkání v řadě (2009–2023) a překonal Keitha Yandlea (989).'
  },

  // =========================================================================
  // 3. REFEREE (Rozhodčí: Gól, nebo faul?) — 16 tricky rule calls
  // =========================================================================
  {
    id: 'r-1',
    type: 'referee',
    category: 'rules',
    prompt: 'Útočník při nájezdu v NHL předvede piruetu o 360° (spin-o-rama) a zasune puk do branky. Jak rozhodne sudí?',
    options: ['GÓL PLATÍ', 'NEPLATÍ — ZAKÁZANÝ MANÉVR'],
    correctIndex: 1,
    fact: 'Od roku 2014 je otočka „spin-o-rama“ při trestných stříleních i samostatných nájezdech v NHL i IIHF zakázána.'
  },
  {
    id: 'r-2',
    type: 'referee',
    category: 'rules',
    prompt: 'Tým má signalizovaný odložený trest, odvolá brankáře na 6. hráče a obránce si při přihrávce omylem pošle puk do vlastní prázdné branky. Platí gól?',
    options: ['ANO — GÓL PLATÍ', 'NE — HRA SE PŘERUŠÍ PRO FAUL'],
    correctIndex: 0,
    fact: 'Gól PLATÍ! Připíše se poslednímu hráči soupeře, který se dotkl puku — a avizovaný trest se zároveň ruší.'
  },
  {
    id: 'r-3',
    type: 'referee',
    category: 'rules',
    prompt: 'Hráč bránící se v oslabení (4 na 5) vyhodí puk z vlastního obranného pásma přes všechny čáry až na zakázané uvolnění. Píská se icing?',
    options: ['ANO — ZAKÁZANÉ UVOLNĚNÍ', 'NE — HRA POKRAČUJE'],
    correctIndex: 1,
    fact: 'Tým hrající v početním oslabení může vyhazovat puk přes všechny čáry bez pískání zakázaného uvolnění.'
  },
  {
    id: 'r-4',
    type: 'referee',
    category: 'rules',
    prompt: 'Hráč s plnou kontrolou puku vjede do útočného pásma pozadu — tedy obě brusle má za modrou čarou dřív než puk. Píská se ofsajd?',
    options: ['ANO — OFSAJD', 'NE — ČISTÝ PŘECHOD'],
    correctIndex: 1,
    fact: 'Pokud má hráč plnou kontrolu nad pukem, smí překročit modrou čáru pozadu dřív než puk a ofsajd se nepíská!'
  },
  {
    id: 'r-5',
    type: 'referee',
    category: 'rules',
    prompt: 'V NHL vyjede brankář za brankovou čáru až do rohu kluziště (mimo vyznačený lichoběžník) a rozehraje puk po mantinelu. Co píská rozhodčí?',
    options: ['ČISTÁ HRA', '2 MINUTY ZA ZDRŽOVÁNÍ HRY'],
    correctIndex: 1,
    fact: 'Pravidlo „Brodeurova lichoběžníku“ v NHL: za brankovou čarou smí gólman hrát puk jen uvnitř lichoběžníku, jinak dostane 2 minuty.'
  },
  {
    id: 'r-6',
    type: 'referee',
    category: 'rules',
    prompt: 'Útočník při hře dostane 5minutový vyšší trest (Major). Soupeř v přesilovce skóruje už po 40 sekundách. Končí trest?',
    options: ['ANO — HRÁČ JDE Z TRESTNÉ', 'NE — PĚTIMINUTOVÝ TREST BĚŽÍ DÁL'],
    correctIndex: 1,
    fact: 'Vyšší 5minutový trest se gólem NIKDY nezkracuje! Tým v přesilovce tak může během jedné pětiminutovky klidně nasázet i 3 nebo 4 góly.'
  },
  {
    id: 'r-7',
    type: 'referee',
    category: 'rules',
    prompt: 'Puk se při střele odrazí od brusle útočníka bez jakéhokoliv kopacího pohybu (jen nastavil brusli do úhlu) přímo do branky. Verdikt videa?',
    options: ['GÓL PLATÍ', 'NEPLATÍ — HRA BRUSLÍ'],
    correctIndex: 0,
    fact: 'Natočení brusle a pasivní odraz jsou naprosto legální! Neplatí pouze zřetelný kopací pohyb („distinct kicking motion“).'
  },
  {
    id: 'r-8',
    type: 'referee',
    category: 'rules',
    prompt: 'Obránce vyhodí puk z vlastního obranného pásma přímo přes mantinel do hlediště bez jakékoliv teče. Co píská sudí?',
    options: ['JEN VHAZOVÁNÍ V PÁSMU', '2 MINUTY ZA ZDRŽOVÁNÍ HRY'],
    correctIndex: 1,
    fact: 'Vyhození puku přímo ze svého obranného pásma mimo hřiště (přes plexisklo, ne nad střídačku) je automaticky 2 minuty za zdržování hry.'
  },
  {
    id: 'r-9',
    type: 'referee',
    category: 'rules',
    prompt: 'Hráč dostane dvojitý menší trest 2+2 minuty (např. za vysokou hůl do krve). Soupeř dá gól po 50 sekundách první dvoukominutovky. Kolik času zbývá na trestné?',
    options: ['3 minuty 10 sekund', 'Rovné 2 minuty', 'Trest končí celý'],
    correctIndex: 1,
    fact: 'Gólem okamžitě končí první menší trest (2 min) a přesně v ten moment se začne odpočítávat druhý 2minutový trest.'
  },
  {
    id: 'r-10',
    type: 'referee',
    category: 'rules',
    prompt: 'Útočník při samostatném nájezdu vystřelí, puk se odrazí od zadního mantinelu do zad brankáře a od něj doklouže za brankovou čáru. Platí gól?',
    options: ['ANO — ŠŤASTNÝ GÓL', 'NE — PO ODRAZU OD MANTINELU NEPLATÍ'],
    correctIndex: 1,
    fact: 'Při samostatném nájezdu nesmí puk po odrazu od brankáře nebo tyčky zpět do branky přes zadní mantinel! Od tyčky do zad gólmana a do branky ano, od mantinelu NE.'
  },
  {
    id: 'r-11',
    type: 'referee',
    category: 'rules',
    prompt: 'Hráč při souboji ztratí helmu. Podle platných pravidel NHL i IIHF smí zůstat v akci a dohrát střídání až do přerušení?',
    options: ['ANO — DO PŘERUŠENÍ', 'NE — MUSÍ HNED NASADIT NEBO NA STŘÍDAČKU'],
    correctIndex: 1,
    fact: 'Hráč bez helmy musí okamžitě opustit led na střídačku (nebo si ji hned bezpečně nasadit a zapnout), jinak dostane 2 minuty!'
  },
  {
    id: 'r-12',
    type: 'referee',
    category: 'rules',
    prompt: 'Při zmatku před brankou přikryje puk rukou na ledě v brankovišti OBRÁNCE (nikoliv brankář), aby zabránil gólu. Co nařídí rozhodčí?',
    options: ['2 MINUTY', 'TRESTNÉ STŘÍLENÍ'],
    correctIndex: 1,
    fact: 'Zalehnutí nebo přikrytí puku rukou hráčem v poli uvnitř vlastního brankoviště znamená automaticky TRESTNÉ STŘÍLENÍ!'
  },
  {
    id: 'r-13',
    type: 'referee',
    category: 'rules',
    prompt: 'Puk letí ze středního pásma přímo do branky poté, co ho útočník trefil RUKAVICÍ ve vzduchu (rukou ho usměrnil za čáru). Platí gól?',
    options: ['GÓL PLATÍ', 'NEPLATÍ — GÓL RUKOU'],
    correctIndex: 1,
    fact: 'Úmyslné usměrnění puku rukou do branky nikdy neplatí — ani v NHL, ani v IIHF.'
  },
  {
    id: 'r-14',
    type: 'referee',
    category: 'rules',
    prompt: 'Hráči se během akce zlomí hokejka. Může s ní ještě jednou rychle odehrát puk a pak ji zahodit?',
    options: ['ANO — JEDNO ODEHRÁNÍ', 'NE — MUSÍ JI OKAMŽITĚ PUSTIT (2 MIN)'],
    correctIndex: 1,
    fact: 'Zlomenou hokejku musí hráč pustit okamžitě na led! Hra se zlomenou holí se trestá 2 minutami.'
  },
  {
    id: 'r-15',
    type: 'referee',
    category: 'rules',
    prompt: 'Při hybridním zakázaném uvolnění (hybrid icing) dojíždějí k puku obránce i útočník. Podle jakého místa na ledě čárový rozhodčí píská icing?',
    options: ['Až se někdo dotkne puku', 'Na úrovni bodů pro vhazování v obranném pásmu', 'Na modré čáře'],
    correctIndex: 1,
    fact: 'Při hybridním icingu čárový vyhodnotí souboj už na úrovni kruhů/bodů pro vhazování — pokud je obránce vpředu nebo na úrovni, píská hned, aby předešel nebezpečným srážkám u mantinelu.'
  },
  {
    id: 'r-16',
    type: 'referee',
    category: 'rules',
    prompt: 'Útočník má hokejku nad horní tyčkou, ale puk pouze přihraje vzduchem spoluhráči na ledě, který ho pak normálně bekhendem zavěsí do branky (bez dotyku soupeře). Platí gól?',
    options: ['ANO — GÓL PLATÍ', 'NE — PŘERUŠÍ SE PRO VYSOKOU HŮL'],
    correctIndex: 1,
    fact: 'Pokud hráč zahraje puk vysokou holí (nad rameny) a jako první se ho dotkne jeho spoluhráč, hra se přerušuje a gól neplatí!'
  },

  // =========================================================================
  // 4. WHO IS IT? (Kdo je to? — 3 progressive clues) — 16 mystery rounds
  // =========================================================================
  {
    id: 'w-1',
    type: 'whois',
    category: 'czech',
    prompt: 'Kdo jsem? (Čím dřív tipneš, tím víc bodů bereš!)',
    clues: [
      'Draftován v 1. kole (25. celkově) v roce 2014 ze švédského druholigového Södertälje.',
      'V sezóně 2019/20 získal Maurice Richard Trophy a v roce 2024 rozhodl finále MS v Praze.',
      'Havířovský rodák s přezdívkou „Pasta“ a číslem 88 v Boston Bruins.'
    ],
    options: ['Martin Nečas', 'David Pastrňák', 'Tomáš Hertl', 'Jakub Vrána'],
    correctIndex: 1,
    fact: 'David Pastrňák (#88) — zlatý hrdina z Prahy 2024 a jedna z největších střeleckých hvězd současné NHL.'
  },
  {
    id: 'w-2',
    type: 'whois',
    category: 'czech',
    prompt: 'Kdo jsem?',
    clues: [
      'V roce 1983 jsem šel na draftu NHL až v 10. kole jako celková 199. volba (Chicago Blackhawks).',
      'Jsem jediný brankář dějin NHL, který dvakrát získal Hart Trophy pro MVP ligy.',
      'Říkají mi „Dominátor“, nosil jsem číslo 39 a v Naganu 1998 jsem zavřel bránu.'
    ],
    options: ['Tomáš Vokoun', 'Roman Turek', 'Dominik Hašek', 'Roman Čechmánek'],
    correctIndex: 2,
    fact: 'Dominik Hašek — 6× Vezina Trophy, 2× Hart Trophy, 2× Stanley Cup s Detroitem a olympijské zlato z Nagana.'
  },
  {
    id: 'w-3',
    type: 'whois',
    category: 'nhl',
    prompt: 'Kdo jsem?',
    clues: [
      'Narodil jsem se 7. srpna 1987 (8/7/87), podle čehož jsem si vybral své ikonické číslo dresu.',
      'Jako nejmladší kapitán v historii jsem zvedl Stanley Cup v roce 2009 a přidal další dva (2016, 2017).',
      'Říkají mi „Sid the Kid“ a celou kariéru v NHL hraju za Pittsburgh Penguins.'
    ],
    options: ['Nathan MacKinnon', 'Sidney Crosby', 'Connor McDavid', 'Evgeni Malkin'],
    correctIndex: 1,
    fact: 'Sidney Crosby (#87) — člen prestižního Triple Gold Clubu (Stanley Cup, MS, OH).'
  },
  {
    id: 'w-4',
    type: 'whois',
    category: 'czech',
    prompt: 'Kdo jsem?',
    clues: [
      'V NHL jsem oblékl dresy Penguins, Capitals, Rangers, Flyers, Stars, Bruins, Devils, Panthers i Flames.',
      'V základní části NHL jsem nastřílel 766 gólů a sesbíral 1 921 bodů.',
      'Nosím číslo 68 na památku roku 1968 a pocházím z Kladna.'
    ],
    options: ['Patrik Eliáš', 'Jaromír Jágr', 'Jakub Voráček', 'Petr Sýkora'],
    correctIndex: 1,
    fact: 'Jaromír Jágr (#68) — legenda, která v 50+ letech stále nastupovala v české extralize za Rytíře Kladno!'
  },
  {
    id: 'w-5',
    type: 'whois',
    category: 'nhl',
    prompt: 'Kdo jsem?',
    clues: [
      'V roce 2024 jsem vyhrál Conn Smythe Trophy pro MVP play-off, i když můj tým prohrál 7. zápas finále.',
      'V sezóně 2022/23 jsem nasbíral 153 bodů (64+89) a ovládl ligu.',
      'Jsem kapitán Edmonton Oilers s číslem 97 a pověstí nejrychlejšího bruslaře planety.'
    ],
    options: ['Leon Draisaitl', 'Auston Matthews', 'Connor McDavid', 'Cale Makar'],
    correctIndex: 2,
    fact: 'Connor McDavid (#97) — pětinásobný držitel Art Ross Trophy a trojnásobný vítěz Hart Trophy.'
  },
  {
    id: 'w-6',
    type: 'whois',
    category: 'nhl',
    prompt: 'Kdo jsem?',
    clues: [
      'Byl jsem jedničkou draftu 2004, ale první rok v NHL odložila výluka.',
      'V roce 2018 jsem dovedl Washington Capitals k historicky prvnímu Stanley Cupu a získal Conn Smythe Trophy.',
      'Mám přezdívku „The Great Eight“ (#8) a rekordních 9 Maurice Richard Trophy.'
    ],
    options: ['Alex Ovečkin', 'Evgeni Malkin', 'Ilya Kovalchuk', 'Nikita Kučerov'],
    correctIndex: 0,
    fact: 'Alex Ovečkin (#8) — smrtící střela z levého kruhu v přesilovce je jeho legendárním podpisem.'
  },
  {
    id: 'w-7',
    type: 'whois',
    category: 'czech',
    prompt: 'Kdo jsem?',
    clues: [
      'V roce 2018 jsem byl draftován ve 3. kole jako celková 85. volba týmem Anaheim Ducks.',
      'Mám pověst klidného brankáře, který před NHL chytal za brněnskou Kometu a finský Ilves.',
      'Na domácím MS 2024 v Praze jsem vychytal ve finále čisté konto a stal se nejlepším brankářem turnaje.'
    ],
    options: ['Karel Vejmelka', 'Dan Vladař', 'Lukáš Dostál', 'Vítek Vaněček'],
    correctIndex: 2,
    fact: 'Lukáš Dostál — „Dosty“ si na zlatém MS 2024 podmanil celou republiku svým ledovým klidem.'
  },
  {
    id: 'w-8',
    type: 'whois',
    category: 'nhl',
    prompt: 'Kdo jsem?',
    clues: [
      'V sezóně 2021/22 jsem v jediném roce posbíral Norris Trophy, Conn Smythe Trophy i Stanley Cup.',
      'Jsem ofenzivní obránce Colorada Avalanche, draftovaný v roce 2017 jako čtyřka.',
      'Nosím číslo 8 a hokejový svět mě přirovnává k modernímu Bobbymu Orrovi.'
    ],
    options: ['Quinn Hughes', 'Cale Makar', 'Adam Fox', 'Victor Hedman'],
    correctIndex: 1,
    fact: 'Cale Makar (#8) — v pouhých 23 letech zkompletoval Norris Trophy + Conn Smythe + Stanley Cup!'
  },
  {
    id: 'w-9',
    type: 'whois',
    category: 'czech',
    prompt: 'Kdo jsem?',
    clues: [
      'V roce 2011 jsem vyhrál produktivitu celého play-off NHL (23 bodů) a zvedl Stanley Cup.',
      'Celou kariéru v NHL jsem zůstal věrný jedinému klubu — Boston Bruins (1 032 zápasů).',
      'Šternberský centr s číslem 46, pověstný tím, že dokázal na ledě zpomalit čas.'
    ],
    options: ['David Krejčí', 'Tomáš Plekanec', 'Aleš Hemský', 'Jakub Voráček'],
    correctIndex: 0,
    fact: 'David Krejčí (#46) ovládl produktivitu play-off NHL dokonce dvakrát (2011 i 2013)!'
  },
  {
    id: 'w-10',
    type: 'whois',
    category: 'legends',
    prompt: 'Kdo jsem?',
    clues: [
      'Jsem jediný hráč v dějinách, který vyhrál Stanley Cup s Pittsburgh Penguins jako hráč (2×) i jako majitel klubu (3×).',
      'V sezóně 1992/93 jsem vynechal část ročníku kvůli léčbě rakoviny, vrátil se a přesto vyhrál bodování NHL.',
      'Nosil jsem číslo 66 a s Jaromírem Jágrem jsem tvořil smrtící dvojici.'
    ],
    options: ['Ron Francis', 'Mario Lemieux', 'Mark Messier', 'Joe Sakic'],
    correctIndex: 1,
    fact: 'Mario Lemieux (#66) zapsal neuvěřitelný průměr 1,88 bodu na zápas — druhý nejvyšší v dějinách po Gretzkym.'
  },
  {
    id: 'w-11',
    type: 'whois',
    category: 'czech',
    prompt: 'Kdo jsem?',
    clues: [
      'Draftován jsem byl v roce 2017 jako 12. celkově týmem Carolina Hurricanes.',
      'Patřím k nejrychlejším bruslařům v NHL a na zlatém MS 2024 jsem po příletu zářil v elitní lajně.',
      'Rodák z Nového Města na Moravě, odchovanec Komety Brno s přezdívkou „Neči“.'
    ],
    options: ['Filip Chytil', 'Martin Nečas', 'Filip Hronek', 'Pavel Zacha'],
    correctIndex: 1,
    fact: 'Martin Nečas (#88 / #98 v repre) — obrovský motor českého útoku v play-off na MS 2024 v Praze.'
  },
  {
    id: 'w-12',
    type: 'whois',
    category: 'nhl',
    prompt: 'Kdo jsem?',
    clues: [
      'Narodil jsem se v Kalifornii, vyrůstal v Arizoně a v roce 2016 jsem byl jedničkou draftu.',
      'V sezóně 2023/24 jsem nasázel neuvěřitelných 69 gólů v základní části NHL.',
      'Jsem kapitán Toronto Maple Leafs s číslem 34 a charakteristickým knírkem.'
    ],
    options: ['Mitch Marner', 'Auston Matthews', 'Jack Eichel', 'William Nylander'],
    correctIndex: 1,
    fact: 'Auston Matthews (#34) zaznamenal 69 gólů v sezóně 2023/24 — nejvíc v jedné sezóně NHL od roku 1996 (Mario Lemieux, 69).'
  },
  {
    id: 'w-13',
    type: 'whois',
    category: 'legends',
    prompt: 'Kdo jsem?',
    clues: [
      'Měřil jsem 206 cm a v roce 2011 jsem jako první kapitán narozený za železnou oponou zvedl Stanley Cup.',
      'V roce 2009 jsem vyhrál Norris Trophy a v roce 2012 vystřelil puk rychlostí 175 km/h.',
      'Slovenský obr s číslem 33, dlouholetý kapitán Boston Bruins.'
    ],
    options: ['Marián Hossa', 'Zdeno Chára', 'Peter Bondra', 'Ľubomír Višňovský'],
    correctIndex: 1,
    fact: 'Zdeno Chára (#33) odehrál v NHL rekordních 1 680 zápasů jako obránce — víc než kterýkoliv jiný bek v historii!'
  },
  {
    id: 'w-14',
    type: 'whois',
    category: 'czech',
    prompt: 'Kdo jsem?',
    clues: [
      'Ve svém 4. zápase v NHL jsem v roce 2013 nastřílel NY Rangers 4 góly včetně slavné prohazovačky mezi nohama.',
      'Dlouhé roky jsem byl tváří San Jose Sharks, než jsem přestoupil do Vegas Golden Knights.',
      'Pražský odchovanec Slavie s číslem 48 a věčným úsměvem — „Fun must be always!“'
    ],
    options: ['Tomáš Hertl', 'Ondřej Kaše', 'Radko Gudas', 'Radek Faksa'],
    correctIndex: 0,
    fact: 'Tomáš Hertl (#48) — jeho hláška „Fun must be always“ po čtyřgólovém večeru se v zámoří stala kultovní.'
  },
  {
    id: 'w-15',
    type: 'whois',
    category: 'nhl',
    prompt: 'Kdo jsem?',
    clues: [
      'V roce 2013 jsem byl jedničkou draftu a v roce 2022 jsem dotáhl svůj tým ke Stanley Cupu.',
      'V sezóně 2023/24 jsem nasbíral 140 bodů a získal Hart Trophy i Ted Lindsay Award.',
      'Jsem explozivní centr Colorada Avalanche s číslem 29 z Nového Skotska.'
    ],
    options: ['Nathan MacKinnon', 'Mikko Rantanen', 'Jack Hughes', 'Brayden Point'],
    correctIndex: 0,
    fact: 'Nathan MacKinnon (#29) pochází ze stejného městečka Cole Harbour jako Sidney Crosby!'
  },
  {
    id: 'w-16',
    type: 'whois',
    category: 'czech',
    prompt: 'Kdo jsem?',
    clues: [
      'V sezóně 2010/11 jsem vyhrál bodování extraligy a celkem jsem odehrál přes 200 zápasů za národní tým.',
      'Jsem jediný český hokejista, který má zlato z MS 2010 v Německu i z domácího MS 2024 v Praze.',
      'Nosím číslo 10 a v roce 2024 jsem jako kapitán převzal v O2 areně pohár pro mistry světa.'
    ],
    options: ['Jakub Flek', 'Roman Červenka', 'Lukáš Sedlák', 'Ondřej Beránek'],
    correctIndex: 1,
    fact: 'Roman Červenka (#10) — v 38 letech kapitán zlatého týmu 2024 a vítěz ankety Zlatá hokejka.'
  }
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickUnique(pool, count, usedIds) {
  const candidates = shuffle(pool.filter((q) => !usedIds.has(q.id)));
  const picked = candidates.slice(0, count);
  for (const q of picked) usedIds.add(q.id);
  return picked;
}

export function buildMatchDeck(modeId, customPack = null) {
  if (modeId === 'custom' && customPack && Array.isArray(customPack.questions) && customPack.questions.length > 0) {
    const qs = customPack.questions.slice(0, 30).map((q, idx) => ({
      ...q,
      id: q.id || `custom-${idx}`,
      category: q.category || 'czech',
      fact: q.fact || 'Otázka z vlastního balíčku.'
    }));
    const total = qs.length;
    return qs.map((q, idx) => {
      const isFinal = total >= 3 && idx === total - 1 && q.type !== 'estimate';
      const period = isFinal ? 4 : Math.min(3, Math.floor((idx * 3) / Math.max(1, total - (isFinal ? 1 : 0))) + 1);
      return {
        ...q,
        roundIndex: idx,
        totalRounds: total,
        period,
        periodTitle: isFinal
          ? 'FINÁLOVÝ NÁJEZD — VABANK!'
          : `${period}. TŘETINA — ${customPack.title.toUpperCase()}`,
        isVabank: isFinal
      };
    });
  }

  const used = new Set();
  const byType = (t, cat = null) =>
    QUESTION_BANK.filter((q) => q.type === t && (!cat || q.category === cat));

  let raw = [];

  if (modeId === 'sprint') {
    raw = [
      ...pickUnique(byType('quiz'), 2, used).map((q) => ({ ...q, period: 1, periodTitle: '1. TŘETINA — RYCHLÉ BULY' })),
      ...pickUnique(byType('estimate'), 1, used).map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — TIPOVAČKA & SUDÍ' })),
      ...pickUnique(byType('referee'), 1, used).map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — TIPOVAČKA & SUDÍ' })),
      ...pickUnique(byType('whois'), 1, used).map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — KDO JE TO?' })),
      ...pickUnique(byType('quiz'), 1, used).map((q) => ({ ...q, period: 4, periodTitle: 'FINÁLOVÝ NÁJEZD — VABANK!', isVabank: true }))
    ];
  } else if (modeId === 'tipovacka') {
    const est = pickUnique(byType('estimate'), 8, used);
    const fin = pickUnique(byType('quiz'), 1, used);
    raw = [
      ...est.slice(0, 3).map((q) => ({ ...q, period: 1, periodTitle: '1. TŘETINA — ODHADY NA ROZJEZD' })),
      ...est.slice(3, 6).map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — PŘESNÁ MUŠKA' })),
      ...est.slice(6, 8).map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — ZÁVĚREČNÝ TLAK' })),
      ...fin.map((q) => ({ ...q, period: 4, periodTitle: 'FINÁLOVÝ NÁJEZD — VABANK!', isVabank: true }))
    ];
  } else if (modeId === 'nhl') {
    const nhlQuiz = pickUnique([...byType('quiz', 'nhl'), ...byType('quiz', 'legends')], 5, used);
    const nhlEst = pickUnique([...byType('estimate', 'nhl'), ...byType('estimate', 'legends')], 3, used);
    const nhlWho = pickUnique([...byType('whois', 'nhl'), ...byType('whois', 'legends')], 2, used);
    const fin = pickUnique([...byType('quiz', 'nhl'), ...byType('quiz', 'legends')], 1, used);
    raw = [
      ...nhlQuiz.slice(0, 4).map((q) => ({ ...q, period: 1, periodTitle: '1. TŘETINA — NHL BULY' })),
      ...nhlEst.map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — NHL TIPOVAČKA' })),
      ...nhlWho.map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — NHL LEGENDY' })),
      ...nhlQuiz.slice(4, 5).map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — NHL LEGENDY' })),
      ...fin.map((q) => ({ ...q, period: 4, periodTitle: 'FINÁLOVÝ NÁJEZD — STANLEY CUP VABANK!', isVabank: true }))
    ];
  } else if (modeId === 'czech') {
    const czQuiz = pickUnique(byType('quiz', 'czech'), 5, used);
    const czEst = pickUnique(byType('estimate', 'czech'), 3, used);
    const czWho = pickUnique(byType('whois', 'czech'), 2, used);
    const fin = pickUnique(byType('quiz', 'czech'), 1, used);
    raw = [
      ...czQuiz.slice(0, 4).map((q) => ({ ...q, period: 1, periodTitle: '1. TŘETINA — ČESKÝ LED' })),
      ...czEst.map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — ČESKÁ TIPOVAČKA' })),
      ...czWho.map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — KDO Z ČECHŮ?' })),
      ...czQuiz.slice(4, 5).map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — KDO Z ČECHŮ?' })),
      ...fin.map((q) => ({ ...q, period: 4, periodTitle: 'FINÁLOVÝ NÁJEZD — ZLATÝ VABANK!', isVabank: true }))
    ];
  } else if (modeId === 'rules') {
    const refs = pickUnique(byType('referee'), 6, used);
    const rQuiz = pickUnique(byType('quiz', 'rules'), 2, used);
    const fin = pickUnique(byType('referee'), 1, used);
    raw = [
      ...refs.slice(0, 3).map((q) => ({ ...q, period: 1, periodTitle: '1. TŘETINA — VERDIKT SUDÍHO' })),
      ...rQuiz.map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — HOKEJOVÉ ZÁLUDNOSTI' })),
      ...refs.slice(3, 6).map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — VIDEOROZHODČÍ' })),
      ...fin.map((q) => ({ ...q, period: 4, periodTitle: 'FINÁLOVÝ NÁJEZD — TRESTNÉ STŘÍLENÍ VABANK!', isVabank: true }))
    ];
  } else {
    const p1 = pickUnique(byType('quiz'), 4, used);
    const p2Est = pickUnique(byType('estimate'), 2, used);
    const p2Ref = pickUnique(byType('referee'), 2, used);
    const p3Who = pickUnique(byType('whois'), 2, used);
    const p3Quiz = pickUnique(byType('quiz'), 1, used);
    const fin = pickUnique(byType('quiz'), 1, used);
    raw = [
      ...p1.map((q) => ({ ...q, period: 1, periodTitle: '1. TŘETINA — RYCHLÉ BULY' })),
      ...p2Est.map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — TIPOVAČKA & SUDÍ' })),
      ...p2Ref.map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — TIPOVAČKA & SUDÍ' })),
      ...p3Who.map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — KDO JE TO?' })),
      ...p3Quiz.map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — KDO JE TO?' })),
      ...fin.map((q) => ({ ...q, period: 4, periodTitle: 'FINÁLOVÝ NÁJEZD — VABANK!', isVabank: true }))
    ];
  }

  return raw.map((q, idx) => ({
    ...q,
    roundIndex: idx,
    totalRounds: raw.length,
    isVabank: Boolean(q.isVabank)
  }));
}
