// Handcrafted Czech hockey questions: tricky referee rules, slang, historic records, Czech milestones.
// Combined with generated verified structured questions in src/questions.js.

export const HANDCRAFTED_QUESTIONS = [
  // =========================================================================
  // 1. QUIZ (original + new slang, records & Czech hockey moments)
  // =========================================================================
  {
    id: 'q-nhl-1', type: 'quiz', category: 'nhl',
    prompt: 'Který klub NHL má v historii nejvíce vítězství ve Stanley Cupu?',
    options: ['Toronto Maple Leafs', 'Montreal Canadiens', 'Detroit Red Wings', 'Boston Bruins'],
    correctIndex: 1,
    fact: 'Montreal Canadiens získali rekordních 24 Stanley Cupů, naposledy v roce 1993.'
  },
  {
    id: 'q-nhl-2', type: 'quiz', category: 'nhl',
    prompt: 'Která trofej v NHL se uděluje nejproduktivnějšímu hráči základní části?',
    options: ['Hart Memorial Trophy', 'Art Ross Trophy', 'Conn Smythe Trophy', 'Ted Lindsay Award'],
    correctIndex: 1,
    fact: 'Art Ross Trophy vyhrál Wayne Gretzky 10× a Jaromír Jágr hned 5× (1995, 1998–2001).'
  },
  {
    id: 'q-nhl-3', type: 'quiz', category: 'nhl',
    prompt: 'Který z těchto klubů NEPATŘÍ mezi legendární „Original Six“?',
    options: ['Chicago Blackhawks', 'New York Rangers', 'Philadelphia Flyers', 'Detroit Red Wings'],
    correctIndex: 2,
    fact: 'Original Six tvoří Montreal, Toronto, Boston, Detroit, Chicago a NY Rangers.'
  },
  {
    id: 'q-nhl-4', type: 'quiz', category: 'nhl',
    prompt: 'Jakou trofej získává nejužitečnější hráč (MVP) celého play-off NHL?',
    options: ['Conn Smythe Trophy', 'Hart Trophy', 'Calder Trophy', 'Frank J. Selke Trophy'],
    correctIndex: 0,
    fact: 'Conn Smythe Trophy se uděluje od roku 1965. V roce 2024 ji získal Connor McDavid.'
  },
  {
    id: 'q-nhl-6', type: 'quiz', category: 'nhl',
    prompt: 'Který obránce NHL drží rekord v počtu získaných Norris Trophy (8×)?',
    options: ['Nicklas Lidström', 'Ray Bourque', 'Bobby Orr', 'Paul Coffey'],
    correctIndex: 2,
    fact: 'Bobby Orr vyhrál Norris Trophy osmkrát za sebou v letech 1968–1975.'
  },
  {
    id: 'q-nhl-7', type: 'quiz', category: 'nhl',
    prompt: 'Které číslo dresu je v NHL vyřazeno napříč celou ligou?',
    options: ['9', '66', '99', '4'],
    correctIndex: 2,
    fact: 'Číslo 99 Wayna Gretzkyho vyřadila NHL celoligově v roce 2000.'
  },
  {
    id: 'q-nhl-8', type: 'quiz', category: 'nhl',
    prompt: 'Která cena v NHL patří nejlepšímu nováčkovi sezóny?',
    options: ['Calder Memorial Trophy', 'Lady Byng Trophy', 'Jack Adams Award', 'Bill Masterton Trophy'],
    correctIndex: 0,
    fact: 'Calder Trophy se uděluje od roku 1933.'
  },
  {
    id: 'q-nhl-9', type: 'quiz', category: 'nhl',
    prompt: 'Kdo jako první brankář v historii NHL vyhrál Hart Trophy dvakrát za sebou?',
    options: ['Martin Brodeur', 'Patrick Roy', 'Dominik Hašek', 'Ken Dryden'],
    correctIndex: 2,
    fact: 'Dominik Hašek získal Hart Trophy v letech 1997 a 1998 v Buffalu.'
  },
  {
    id: 'q-nhl-11', type: 'quiz', category: 'nhl',
    prompt: 'Jak se jmenuje trofej pro nejlepšího bránícího útočníka NHL?',
    options: ['Frank J. Selke Trophy', 'Norris Trophy', 'William M. Jennings Trophy', 'King Clancy Trophy'],
    correctIndex: 0,
    fact: 'Rekordmanem je Patrice Bergeron (6× Selke Trophy).'
  },
  {
    id: 'q-nhl-12', type: 'quiz', category: 'nhl',
    prompt: 'Který český útočník nastřílel v sezóně 2002/03 50 gólů a vyhrál Maurice Richard Trophy?',
    options: ['Jaromír Jágr', 'Milan Hejduk', 'Patrik Eliáš', 'Martin Straka'],
    correctIndex: 1,
    fact: 'Milan Hejduk (Colorado) se stal prvním Čechem s Maurice Richard Trophy.'
  },
  {
    id: 'q-nhl-13', type: 'quiz', category: 'nhl',
    prompt: 'Který tým drží rekord výher v jedné základní části NHL (65 výher, 2022/23)?',
    options: ['Tampa Bay Lightning', 'Detroit Red Wings', 'Boston Bruins', 'Montreal Canadiens'],
    correctIndex: 2,
    fact: 'Boston Bruins získali 65 výher a 135 bodů, ale v 1. kole play-off vypadli s Floridou.'
  },
  {
    id: 'q-nhl-15', type: 'quiz', category: 'nhl',
    prompt: 'Za co se v NHL uděluje Lady Byng Memorial Trophy?',
    options: ['Za nejtvrdší hity', 'Za nejslušnějšího hráče s vysokou herní úrovní', 'Za blokované střely', 'Za nejlepšího trenéra'],
    correctIndex: 1,
    fact: 'V roce 2015 ji jako první Čech vyhrál Jiří Hudler.'
  },
  {
    id: 'q-nhl-16', type: 'quiz', category: 'nhl',
    prompt: 'Který Čech šel na draftu 1990 jako celková 5. volba do Pittsburghu Penguins?',
    options: ['Robert Holík', 'Petr Nedvěd', 'Jaromír Jágr', 'Martin Ručinský'],
    correctIndex: 2,
    fact: 'Petr Nedvěd šel jako dvojka do Vancouveru a Jaromír Jágr jako pětka do Pittsburghu.'
  },
  {
    id: 'q-nhl-17', type: 'quiz', category: 'nhl',
    prompt: 'Jak se jmenuje cena pro nejlepšího trenéra základní části NHL?',
    options: ['Jack Adams Award', 'King Clancy Trophy', 'Mark Messier Award', 'Bill Masterton Trophy'],
    correctIndex: 0,
    fact: 'Jack Adams Award volí Asociace hokejových broadcasterů NHL.'
  },
  {
    id: 'q-nhl-18', type: 'quiz', category: 'nhl',
    prompt: 'Kterou trofej získává brankářský tandem týmu s nejmenším počtem inkasovaných gólů v NHL?',
    options: ['Vezina Trophy', 'William M. Jennings Trophy', 'Conn Smythe Trophy', 'Ted Lindsay Award'],
    correctIndex: 1,
    fact: 'William M. Jennings Trophy získávají brankáři s min. 25 odchytanými zápasy za daný tým.'
  },
  {
    id: 'q-nhl-19', type: 'quiz', category: 'nhl',
    prompt: 'Jaký je rozdíl mezi Hart Trophy a Ted Lindsay Award?',
    options: ['Žádný', 'Hart volí novináři, Ted Lindsay samotní hráči NHL', 'Ted Lindsay je jen pro obránce', 'Hart je pro play-off'],
    correctIndex: 1,
    fact: 'Ted Lindsay Award (dříve Lester B. Pearson) má u hráčů mimořádný respekt, protože hlasují soupeři.'
  },
  {
    id: 'q-nhl-20', type: 'quiz', category: 'nhl',
    prompt: 'Který tým jako jediný z „Original Six“ nezažil žádný Stanley Cup od roku 1967?',
    options: ['Boston Bruins', 'Toronto Maple Leafs', 'Chicago Blackhawks', 'New York Rangers'],
    correctIndex: 1,
    fact: 'Toronto Maple Leafs čekají na 14. Stanley Cup už od roku 1967.'
  },
  {
    id: 'q-nhl-21', type: 'quiz', category: 'nhl',
    prompt: 'Kdo drží rekord v nejdelší bodové sérii v historii NHL (51 zápasů v řadě)?',
    options: ['Mario Lemieux', 'Wayne Gretzky', 'Connor McDavid', 'Mats Sundin'],
    correctIndex: 1,
    fact: 'Gretzky bodoval v prvních 51 zápasech sezóny 1983/84 (61 gólů + 92 asistencí = 153 bodů!).'
  },
  {
    id: 'q-nhl-22', type: 'quiz', category: 'nhl',
    prompt: 'Který nováček drží absolutní rekord NHL v počtu gólů v první sezóně (76 gólů, 1992/93)?',
    options: ['Alex Ovečkin', 'Teemu Selänne', 'Mike Bossy', 'Wayne Gretzky'],
    correctIndex: 1,
    fact: 'Teemu Selänne nastřílel za Winnipeg Jets 76 gólů a 132 bodů ve své nováčkovské sezóně.'
  },
  {
    id: 'q-nhl-23', type: 'quiz', category: 'nhl',
    prompt: 'Který český hokejista získal jako první Stanley Cup v historii (1984 s Edmontonem)?',
    options: ['Petr Svoboda', 'Jaroslav Pouzar', 'Stanislav Neckář', 'Jiří Hrdina'],
    correctIndex: 1,
    fact: 'Jaroslav Pouzar vyhrál Stanley Cup s Edmontonem Oilers hned třikrát (1984, 1985, 1987)!'
  },
  {
    id: 'q-nhl-24', type: 'quiz', category: 'nhl',
    prompt: 'Za co se v NHL uděluje „Presidents’ Trophy“?',
    options: ['Pro vítěze Východní konference', 'Pro nejlepší tým základní části', 'Pro vítěze All-Star zápasu', 'Pro tým s nejvíce trestnými minutami'],
    correctIndex: 1,
    fact: 'Tým s nejvíce body v celé základní části dostává Presidents’ Trophy (i když v play-off to bývá „prokletí“).'
  },
  {
    id: 'q-nhl-25', type: 'quiz', category: 'nhl',
    prompt: 'Který tým drží rekord NHL v počtu prohraných finále Stanley Cupu bez jediného titulu (3×)?',
    options: ['Vancouver Canucks', 'San Jose Sharks', 'Nashville Predators', 'Columbus Blue Jackets'],
    correctIndex: 0,
    fact: 'Vancouver Canucks prohráli finále Stanley Cupu v letech 1982, 1994 a 2011.'
  },
  {
    id: 'q-nhl-26', type: 'quiz', category: 'nhl',
    prompt: 'Která trofej patří vítězi Východní konference NHL?',
    options: ['Clarence S. Campbell Bowl', 'Prince of Wales Trophy', 'Presidents’ Trophy', 'Memorial Cup'],
    correctIndex: 1,
    fact: 'Východní konference = Prince of Wales Trophy, Západní = Clarence S. Campbell Bowl.'
  },
  {
    id: 'q-nhl-27', type: 'quiz', category: 'nhl',
    prompt: 'Který klub v NHL vyhrál 4 Stanley Cupy v řadě v letech 1980–1983?',
    options: ['Edmonton Oilers', 'New York Islanders', 'Montreal Canadiens', 'Philadelphia Flyers'],
    correctIndex: 1,
    fact: 'NY Islanders s Bossem, Trottierem, Potvinem a Smithem ovládli 19 sérií play-off v řadě!'
  },
  {
    id: 'q-nhl-28', type: 'quiz', category: 'nhl',
    prompt: 'Který český obránce vyhrál Stanley Cup v roce 2002 s Detroitem a vstoupil tak do Triple Gold Clubu?',
    options: ['Jiří Šlégr', 'Tomáš Kaberle', 'Marek Židlický', 'Roman Hamrlík'],
    correctIndex: 0,
    fact: 'Jiří Šlégr získal s Detroitem Stanley Cup 2002 a zkompletoval zlato z OH, MS i NHL (spolu s Jágrem)!'
  },
  {
    id: 'q-nhl-29', type: 'quiz', category: 'nhl',
    prompt: 'Který český obránce vstřelil v dresu Caroliny Hurricanes vítězný gól 7. zápasu finále Stanley Cupu 2006?',
    options: ['Josef Vašíček', 'František Kaberle', 'Radim Vrbata', 'Martin Erat'],
    correctIndex: 1,
    fact: 'Obránce František Kaberle dal rozhodující gól 7. zápasu proti Edmontonu (3:1).'
  },
  {
    id: 'q-czech-1', type: 'quiz', category: 'czech',
    prompt: 'Kdo vstřelil vítězný gól ve finále olympiády v Naganu 1998 proti Rusku?',
    options: ['Jaromír Jágr', 'Petr Svoboda', 'Vladimír Růžička', 'Martin Ručinský'],
    correctIndex: 1,
    fact: 'Obránce Petr Svoboda prostřelil Štalenkova v čase 48:08 a zařídil slavnou výhru 1:0.'
  },
  {
    id: 'q-czech-2', type: 'quiz', category: 'czech',
    prompt: 'Kdo vstřelil vítězný gól Česka ve finále MS 2024 v Praze proti Švýcarsku?',
    options: ['Roman Červenka', 'Martin Nečas', 'David Pastrňák', 'David Kämpf'],
    correctIndex: 2,
    fact: 'David Pastrňák trefil v 50. minutě dělovku z kruhu a David Kämpf přidal pojistku do prázdné branky.'
  },
  {
    id: 'q-czech-3', type: 'quiz', category: 'czech',
    prompt: 'Kdo rozhodl v prodloužení finále MS 2001 v Hannoveru a zkompletoval zlatý hattrick?',
    options: ['David Moravec', 'Robert Reichel', 'Viktor Ujčík', 'Pavel Patera'],
    correctIndex: 0,
    fact: 'David Moravec završil svůj bekhendový blafák na 3:2 a stvrdil třetí zlato v řadě (1999–2001).'
  },
  {
    id: 'q-czech-4', type: 'quiz', category: 'czech',
    prompt: 'Kdo byl hlavním trenérem zlatého českého týmu na MS 2024 v Praze?',
    options: ['Kari Jalonen', 'Radim Rulík', 'Miloš Říha', 'Filip Pešán'],
    correctIndex: 1,
    fact: 'Radim Rulík přivedl Česko v domácí O2 areně k prvnímu zlatu po 14 letech.'
  },
  {
    id: 'q-czech-6', type: 'quiz', category: 'czech',
    prompt: 'Který gólman vychytal nulu ve finále MS 2024 proti Švýcarsku?',
    options: ['Petr Mrázek', 'Karel Vejmelka', 'Lukáš Dostál', 'Šimon Hrubec'],
    correctIndex: 2,
    fact: 'Lukáš Dostál chytil všech 31 švýcarských střel.'
  },
  {
    id: 'q-czech-7', type: 'quiz', category: 'czech',
    prompt: 'Který útočník byl jediným pamětníkem zlata z MS 2010, který v roce 2024 zvedl pohár jako kapitán?',
    options: ['Jakub Voráček', 'Roman Červenka', 'Tomáš Rolinek', 'Jan Kovář'],
    correctIndex: 1,
    fact: 'Roman Červenka (#10) slavil zlato v roce 2010 pod Rolinkem a v roce 2024 už sám jako kapitán!'
  },
  {
    id: 'q-czech-12', type: 'quiz', category: 'czech',
    prompt: 'Proti komu Česko vyhrálo semifinále Nagana 1998 na samostatné nájezdy?',
    options: ['USA', 'Švédsko', 'Kanada', 'Finsko'],
    correctIndex: 2,
    fact: 'Proměnil jen Robert Reichel a Dominik Hašek vychytal všechny kanadské hvězdy.'
  },
  {
    id: 'q-czech-13', type: 'quiz', category: 'czech',
    prompt: 'Kdo byl hlavním trenérem českého týmu na olympiádě v Naganu 1998?',
    options: ['Josef Augusta', 'Ivan Hlinka', 'Alois Hadamczik', 'Vladimír Růžička'],
    correctIndex: 1,
    fact: 'Ivan Hlinka dovedl Česko v Naganu ke zlatu (Josef Augusta pak vedl zlatý hattrick 1999–2001).'
  },
  {
    id: 'q-czech-14', type: 'quiz', category: 'czech',
    prompt: 'Kdo vstřelil druhý pojišťující gól do prázdné branky ve finále MS 2024 v Praze?',
    options: ['Ondřej Palát', 'David Kämpf', 'Lukáš Sedlák', 'Martin Nečas'],
    correctIndex: 1,
    fact: 'David Kämpf trefil prázdnou švýcarskou klec na konečných 2:0.'
  },
  {
    id: 'q-czech-15', type: 'quiz', category: 'czech',
    prompt: 'Jak se jmenuje prestižní česká anketa pro nejlepšího českého hokejistu sezóny?',
    options: ['Zlatý puk', 'Zlatá hokejka', 'Hokejista roku', 'Cena Ivana Hlinky'],
    correctIndex: 1,
    fact: 'Zlatou hokejku vyhrál Jaromír Jágr rekordních 12×.'
  },
  {
    id: 'q-czech-16', type: 'quiz', category: 'czech',
    prompt: 'Který český obránce vstřelil na MS 2010 v Německu legendární gól 7 sekund před koncem semifinále proti Švédsku?',
    options: ['Jakub Klepiš', 'Karel Rachůnek', 'Jan Marek', 'Lukáš Kašpar'],
    correctIndex: 1,
    fact: 'Obránce Karel Rachůnek srovnal v čase 59:52 bombou od modré na 2:2 a Česko pak vyhrálo nájezdy!'
  },
  {
    id: 'q-czech-17', type: 'quiz', category: 'czech',
    prompt: 'Kdo je podle počtu odehraných zápasů rekordmanem české reprezentace (včetně ČR/ČSSR)?',
    options: ['Jaromír Jágr', 'Jiří Holík', 'Dominik Hašek', 'Robert Reichel'],
    correctIndex: 1,
    fact: 'Jiří Holík nastoupil za národní tým do neuvěřitelných 319 utkání!'
  },
  {
    id: 'q-czech-18', type: 'quiz', category: 'czech',
    prompt: 'Jaké číslo dresu nosil legendární český obránce a trojnásobný mistr světa František Pospíšil?',
    options: ['3', '7', '29', '6'],
    correctIndex: 1,
    fact: 'František Pospíšil s číslem 7 vyhrál s Československem 3 tituly mistrů světa.'
  },
  {
    id: 'q-czech-19', type: 'quiz', category: 'czech',
    prompt: 'Který klub české ligy získal v roce 2024 rekordní 5. extraligový titul v řadě?',
    options: ['Pardubice', 'Sparta Praha', 'Oceláři Třinec', 'Kometa Brno'],
    correctIndex: 2,
    fact: 'Oceláři Třinec vyrovnali historickou sérii 5 titulů Vsetína (1995–1999).'
  },
  {
    id: 'q-czech-20', type: 'quiz', category: 'czech',
    prompt: 'Jak se říká v hokejovém slangu mezere mezi betony brankáře?',
    options: ['Šibenice', 'Teploměr (pětka / five-hole)', 'Modrá lajna', 'Buly'],
    correctIndex: 1,
    fact: 'Mezera mezi betony je česky teploměr a v angličtině „five-hole“.'
  },
  {
    id: 'q-czech-21', type: 'quiz', category: 'czech',
    prompt: 'Co znamená v českém hokejovém slangu trefit „šibenici“?',
    options: ['Nastřelit tyčku', 'Dát gól přesně do horního rohu branky', 'Dát gól z vlastního pásma', 'Dostávat 5 minut'],
    correctIndex: 1,
    fact: 'Šibenice (víko) znamená přesnou střelu do horního rohu pod břevno.'
  },
  {
    id: 'q-czech-22', type: 'quiz', category: 'czech',
    prompt: 'Který útočník Třince drží rekord základní části extraligy v počtu bodů za jedinou sezónu (83 bodů, 2012/13)?',
    options: ['Milan Gulaš', 'Martin Růžička', 'Petr Ton', 'Roman Červenka'],
    correctIndex: 1,
    fact: 'Martin Růžička nasbíral v sezóně 2012/13 rekordních 83 bodů (40+43) v 52 zápasech!'
  },
  {
    id: 'q-czech-23', type: 'quiz', category: 'czech',
    prompt: 'Který legendární trenér dovedl Vsetín k pěti titulům v řadě v 90. letech (spolu s Vladimírem Vůjtkem a Zdeňkem Venerou)?',
    options: ['Horst Valášek', 'Václav Varaďa', 'Karel Hejma', 'Miloš Říha'],
    correctIndex: 0,
    fact: 'Horst Valášek stál u startu vsetínské dynastie v 90. letech.'
  },
  {
    id: 'q-legends-1', type: 'quiz', category: 'legends',
    prompt: 'Jakou slavnou přezdívku měl Mario Lemieux (#66)?',
    options: ['The Great One', 'Le Magnifique (Super Mario)', 'Mr. Hockey', 'The Rocket'],
    correctIndex: 1,
    fact: 'Lemieux jako jediný dal v jednom zápase 5 gólů 5 různými způsoby.'
  },
  {
    id: 'q-legends-2', type: 'quiz', category: 'legends',
    prompt: 'Kdo drží rekord NHL v počtu bodů za jedinou sezónu (215 bodů, 1985/86)?',
    options: ['Mario Lemieux', 'Wayne Gretzky', 'Phil Esposito', 'Steve Yzerman'],
    correctIndex: 1,
    fact: 'Wayne Gretzky nasbíral 52 gólů a 163 asistencí v 80 zápasech.'
  },
  {
    id: 'q-legends-4', type: 'quiz', category: 'legends',
    prompt: 'Který Kanaďan dal „zlatý gól“ v prodloužení finále OH 2010 ve Vancouveru?',
    options: ['Jonathan Toews', 'Sidney Crosby', 'Jarome Iginla', 'Ryan Getzlaf'],
    correctIndex: 1,
    fact: 'Sidney Crosby překonal Ryana Millera na 3:2 po nahrávce Jaroma Iginly.'
  },
  {
    id: 'q-legends-5', type: 'quiz', category: 'legends',
    prompt: 'Které tři trofeje je potřeba vyhrát pro vstup do prestižního „Triple Gold Clubu“?',
    options: ['Stanley Cup, MS, OH', 'Art Ross, Hart, Stanley Cup', 'MS, MS U20, OH', 'Vezina, Norris, Stanley Cup'],
    correctIndex: 0,
    fact: 'Z Čechů jsou v Triple Gold Clubu např. Jaromír Jágr a Jiří Šlégr!'
  },
  {
    id: 'q-legends-6', type: 'quiz', category: 'legends',
    prompt: 'Kdo vyhrál rekordní počet Stanley Cupů jako hráč (11×)?',
    options: ['Maurice Richard', 'Henri Richard', 'Jean Béliveau', 'Gordie Howe'],
    correctIndex: 1,
    fact: 'Henri „Pocket Rocket“ Richard vyhrál s Montrealem Canadiens celých 11 Stanley Cupů!'
  },
  {
    id: 'q-rules-1', type: 'quiz', category: 'rules',
    prompt: 'V prodloužení 3 na 3 v NHL dostane tým 2 minuty. Kolik hráčů v poli je na ledě?',
    options: ['3 na 2', '4 na 3', '5 na 4', '4 na 2'],
    correctIndex: 1,
    fact: 'Počet hráčů v poli nesmí klesnout pod 3 — soupeři se tedy přidává 4. hráč.'
  },
  {
    id: 'q-rules-2', type: 'quiz', category: 'rules',
    prompt: 'Jaká výška hole rozhoduje u tečovaného GÓLU o „vysoké holi“?',
    options: ['Výška ramen střelce', 'Výška horní tyčky branky (122 cm)', 'Výška helmy', 'Výška pasu'],
    correctIndex: 1,
    fact: 'V poli rozhodují ramena, ale pro uznání GÓLU je hranicí horní břevno branky (122 cm).'
  },
  {
    id: 'q-rules-3', type: 'quiz', category: 'rules',
    prompt: 'Co je „Gordie Howe hat-trick“?',
    options: ['3 góly v třetině', 'Gól v přesilovce, oslabení i 5 na 5', 'Gól, asistence a bitka v jednom zápase', '3 vítězné góly'],
    correctIndex: 2,
    fact: 'Gordie Howe ho sám zapsal jen dvakrát; rekordmanem je Rick Tocchet (18×).'
  },
  {
    id: 'q-rules-4', type: 'quiz', category: 'rules',
    prompt: 'Co následuje v NHL po neúspěšné trenérské výzvě (Coach’s Challenge)?',
    options: ['Ztráta oddechového času', '2 minuty za zdržování hry', 'Trestné střílení', 'Nic'],
    correctIndex: 1,
    fact: 'První neúspěšná výzva = 2 minuty, druhá v témže zápase dokonce 2+2 minuty!'
  },
  {
    id: 'q-rules-5', type: 'quiz', category: 'rules',
    prompt: 'Jaký trest znamená zkratka „OK“ (nebo GM) u vyššího trestu v českém zápise?',
    options: ['Osobní trest do konce utkání', 'Oslava kola', 'Odložené vyloučení', 'Obranný klín'],
    correctIndex: 0,
    fact: 'Trest do konce utkání (Game Misconduct) vylučuje hráče pro zbytek zápasu.'
  },
  {
    id: 'q-rules-6', type: 'quiz', category: 'rules',
    prompt: 'Jakou barvou čáry je na kluzišti vyznačena útočná zóna a hranice ofsajdu?',
    options: ['Červenou', 'Modrou', 'Zelenou', 'Žlutou'],
    correctIndex: 1,
    fact: 'Modrá čára je široká 30 cm a její celá plocha vždy patří k pásmu, ze kterého puk přichází.'
  },
  {
    id: 'q-rules-7', type: 'quiz', category: 'rules',
    prompt: 'Kolik hráčů v poli smí mít jeden tým na ledě při současných dvou vyloučených hráčích?',
    options: ['2', '3', '4', '1'],
    correctIndex: 1,
    fact: 'Minimální počet hráčů v poli je vždy 3 — další trest jde do fronty a začne běžet až po konci prvního.'
  },
  {
    id: 'q-rules-8', type: 'quiz', category: 'rules',
    prompt: 'Co je v NHL „Empty-netter“?',
    options: ['Zmařený nájezd', 'Gól do prázdné branky při hře bez gólmana', 'Nepovolený icing', 'Zásah lapačkou'],
    correctIndex: 1,
    fact: 'Klasická pojistka na konci zápasu, když soupeř zkouší power-play 6 na 5.'
  },
  {
    id: 'q-rules-9', type: 'quiz', category: 'rules',
    prompt: 'Kolik minut trvá 1 přestávka mezi třetinami v NHL (bez prodloužení)?',
    options: ['12 minut', '15 minut', '18 minut', '25 minut'],
    correctIndex: 2,
    fact: 'V NHL trvá přestávka 18 minut (v IIHF a extralize typicky 18 minut).'
  },
  {
    id: 'q-rules-10', type: 'quiz', category: 'rules',
    prompt: 'Co znamená v zápise NHL statistika „+/-“ (plus/mínus)?',
    options: ['Počet bodů minus tresty', 'Rozdíl vstřelených a inkasovaných gólů při rovnovážném počtu hráčů (a oslabení)', 'Úspěšnost na buly', 'Střelecká úspěšnost'],
    correctIndex: 1,
    fact: 'Góly z přesilovek se do +/- nepočítají — na rozdíl od gólů v oslabení!'
  },
  {
    id: 'q-rules-11', type: 'quiz', category: 'rules',
    prompt: 'Který hráč smí na ledě nosit na dresu písmeno „A“?',
    options: ['Asistent rozhodčího', 'Asistent kapitána', 'Aktivní brankář', 'Autor posledního gólu'],
    correctIndex: 1,
    fact: 'Tým má buď 1 kapitána (C) a 2 asistenty (A), nebo 3 asistenty bez kapitána.'
  },
  {
    id: 'q-rules-12', type: 'quiz', category: 'rules',
    prompt: 'Kde se vhazuje, pokud tým v poli zahraje puk vysokou holí?',
    options: ['Ve středovém kruhu', 'V obranném pásmu provinivšího se týmu', 'Za brankou', 'Na modré čáře'],
    correctIndex: 1,
    fact: 'Po vysoké holi se vhazuje v obranném pásmu týmu, který zahrál vysokou holí.'
  },
  {
    id: 'q-rules-13', type: 'quiz', category: 'rules',
    prompt: 'Jaká je oficiální barva pásky kolem hokejky podle pravidel IIHF/NHL?',
    options: ['Musí být jen bílá', 'Musí být jen černá', 'Jakákoliv barva (černá/bílá jsou nejčastější)', 'Červená je zakázána'],
    correctIndex: 2,
    fact: 'Pravidla barvu pásky nelimitují — brankáři i hráči často volí bílou kvůli maskování puku.'
  },
  {
    id: 'q-rules-14', type: 'quiz', category: 'rules',
    prompt: 'Který hráč má při vhazování (buly) ve středovém kruhu výhodu položit hokejku na led až jako DRUHÝ?',
    options: ['Vždy domácí hráč', 'Vždy hostující hráč', 'Kdo je vyšší', 'Bránící hráč v útočném pásmu'],
    correctIndex: 0,
    fact: 'Ve středovém kruhu pokládá hůl první hostující centr (v krajních pásmech vždy bránící hráč).'
  },

  // =========================================================================
  // 2. ESTIMATE (verified historic numbers & records)
  // =========================================================================
  {
    id: 'e-1', type: 'estimate', category: 'czech',
    prompt: 'Kolik kanadských bodů nasbíral Jaromír Jágr v základní části NHL?',
    answer: 1921, unit: 'bodů', min: 1100, max: 2400, step: 1,
    fact: 'Jaromír Jágr zapsal 1 921 bodů (766+1 155) — 2. místo v celé historii NHL!'
  },
  {
    id: 'e-2', type: 'estimate', category: 'nhl',
    prompt: 'Jakou rychlostí (km/h) letěla rekordní dělovka Zdena Cháry v NHL Skills 2012?',
    answer: 175, unit: 'km/h', min: 130, max: 210, step: 1,
    fact: '108,8 mph = 175,1 km/h!'
  },
  {
    id: 'e-3', type: 'estimate', category: 'nhl',
    prompt: 'Kolik gólů nastřílel Wayne Gretzky v základní části NHL?',
    answer: 894, unit: 'gólů', min: 600, max: 1100, step: 1,
    fact: 'Wayne Gretzky dal 894 gólů a přidal 1 963 asistencí.'
  },
  {
    id: 'e-4', type: 'estimate', category: 'nhl',
    prompt: 'Kolik minut trval nejdelší zápas play-off NHL (Detroit vs. Montreal Maroons, 1936)?',
    answer: 176, unit: 'min', min: 90, max: 240, step: 1,
    fact: 'Skončil až v 6. prodloužení (176 minut a 30 sekund)!'
  },
  {
    id: 'e-5', type: 'estimate', category: 'rules',
    prompt: 'Kolik gramů váží oficiální hokejový puk (střed limitu 156–170 g)?',
    answer: 163, unit: 'g', min: 80, max: 300, step: 1,
    fact: 'Puk váží 156–170 g a před zápasem se chladí.'
  },
  {
    id: 'e-6', type: 'estimate', category: 'rules',
    prompt: 'Jaká je vnitřní šířka hokejové branky (v cm)?',
    answer: 183, unit: 'cm', min: 140, max: 240, step: 1,
    fact: 'Rozměry jsou 6 × 4 stopy = 183 × 122 cm.'
  },
  {
    id: 'e-7', type: 'estimate', category: 'nhl',
    prompt: 'Kolik Stanley Cupů má Montreal Canadiens?',
    answer: 24, unit: 'pohárů', min: 8, max: 35, step: 1,
    fact: 'Rekordních 24 Stanley Cupů (naposledy 1993).'
  },
  {
    id: 'e-8', type: 'estimate', category: 'czech',
    prompt: 'V jakém roce získalo samostatné Česko 1. titul mistrů světa (Vídeň)?',
    answer: 1996, unit: 'rok', min: 1993, max: 2005, step: 1,
    fact: 'Ve finále ve Vídni 1996 porazilo Česko Kanadu 4:2.'
  },
  {
    id: 'e-9', type: 'estimate', category: 'nhl',
    prompt: 'Kolik gólů dal David Pastrňák v základní části NHL 2022/23?',
    answer: 61, unit: 'gólů', min: 35, max: 80, step: 1,
    fact: 'Pasta dal 61 gólů a 113 bodů.'
  },
  {
    id: 'e-10', type: 'estimate', category: 'nhl',
    prompt: 'V kolika zápasech dal Gretzky 50 gólů v sezóně 1981/82 („50 in 39“)?',
    answer: 39, unit: 'záp.', min: 20, max: 65, step: 1,
    fact: '50 gólů za pouhých 39 zápasů — sezónu končil s rekordními 92 góly!'
  },
  {
    id: 'e-11', type: 'estimate', category: 'legends',
    prompt: 'Kolik Vezina Trophy získal Dominik Hašek?',
    answer: 6, unit: 'trofejí', min: 1, max: 12, step: 1,
    fact: 'Dominátor bral Vezinu 6× (1994, 1995, 1997, 1998, 1999, 2001).'
  },
  {
    id: 'e-12', type: 'estimate', category: 'nhl',
    prompt: 'Kolik týmů hraje NHL?',
    answer: 32, unit: 'týmů', min: 20, max: 40, step: 1,
    fact: '32 týmů (2 konference, 4 divize).'
  },
  {
    id: 'e-13', type: 'estimate', category: 'nhl',
    prompt: 'Kolik zápasů odehraje tým v základní části NHL?',
    answer: 82, unit: 'záp.', min: 48, max: 100, step: 1,
    fact: '82 utkání (41 doma, 41 venku).'
  },
  {
    id: 'e-14', type: 'estimate', category: 'czech',
    prompt: 'Kolik cm měří Zdeno Chára?',
    answer: 206, unit: 'cm', min: 190, max: 225, step: 1,
    fact: '206 cm bez bruslí — nejvyšší hráč dějin NHL.'
  },
  {
    id: 'e-16', type: 'estimate', category: 'nhl',
    prompt: 'Kolik kg váží slavný Stanley Cup?',
    answer: 16, unit: 'kg', min: 5, max: 35, step: 1,
    fact: 'Váží 15,5 kg (34,5 liber) a měří 89,5 cm.'
  },
  {
    id: 'e-17', type: 'estimate', category: 'czech',
    prompt: 'Kolik diváků bylo v O2 areně na finále MS 2024?',
    answer: 17413, unit: 'diváků', min: 12000, max: 22000, step: 10,
    fact: '17 413 diváků ve finále — celý šampionát pokořil rekord 797 727!'
  },
  {
    id: 'e-18', type: 'estimate', category: 'rules',
    prompt: 'Jaká je délka standardního hřiště IIHF (v metrech)?',
    answer: 60, unit: 'm', min: 40, max: 85, step: 1,
    fact: '60 m na délku (NHL 200 stop = 60,96 m).'
  },
  {
    id: 'e-19', type: 'estimate', category: 'nhl',
    prompt: 'V jakém roce byla založena NHL?',
    answer: 1917, unit: 'rok', min: 1890, max: 1950, step: 1,
    fact: '26. listopadu 1917 v Montrealu.'
  },
  {
    id: 'e-21', type: 'estimate', category: 'czech',
    prompt: 'Kolik titulů mistrů světa má Česko + Československo celkem (včetně 2024)?',
    answer: 13, unit: 'titulů', min: 5, max: 22, step: 1,
    fact: '6× Československo + 7× Česko = 13 titulů.'
  },
  {
    id: 'e-22', type: 'estimate', category: 'nhl',
    prompt: 'Kolik bodů dal Connor McDavid v play-off NHL 2024?',
    answer: 42, unit: 'bodů', min: 20, max: 55, step: 1,
    fact: '42 bodů (8+34) — se 34 asistencemi překonal Gretzkyho rekord play-off!'
  },
  {
    id: 'e-23', type: 'estimate', category: 'czech',
    prompt: 'Kolik kol má základní část české extraligy?',
    answer: 52, unit: 'kol', min: 30, max: 70, step: 1,
    fact: '14 týmů hraje 4× každý s každým = 52 kol.'
  },
  {
    id: 'e-24', type: 'estimate', category: 'nhl',
    prompt: 'Kolik zápasů v řadě drží Ironman rekord NHL Phil Kessel?',
    answer: 1064, unit: 'záp.', min: 600, max: 1300, step: 1,
    fact: '1 064 utkání bez jediné absence (2009–2023).'
  },
  {
    id: 'e-25', type: 'estimate', category: 'nhl',
    prompt: 'Za kolik sekund dal Bill Mosienko nejrychlejší hat-trick historie NHL (1952)?',
    answer: 21, unit: 's', min: 5, max: 75, step: 1,
    fact: 'Bill Mosienko dal 3 góly za neuvěřitelných 21 sekund v dresu Chicaga!'
  },
  {
    id: 'e-26', type: 'estimate', category: 'rules',
    prompt: 'Jaká je přesná výška hokejové branky (v cm)?',
    answer: 122, unit: 'cm', min: 90, max: 160, step: 1,
    fact: '4 stopy = 122 cm (stejně jako limit vysoké hole pro gól).'
  },
  {
    id: 'e-27', type: 'estimate', category: 'rules',
    prompt: 'Jaký je průměr oficiálního hokejového puku (v milimetrech)?',
    answer: 76, unit: 'mm', min: 45, max: 120, step: 1,
    fact: 'Puk má průměr 76,2 mm (3 palce) a výšku 25,4 mm (1 palec).'
  },
  {
    id: 'e-28', type: 'estimate', category: 'nhl',
    prompt: 'Kolik bodů nasbíral Connor McDavid v sezóně 2022/23?',
    answer: 153, unit: 'bodů', min: 110, max: 190, step: 1,
    fact: '153 bodů (64+89) — nejvíc v jedné sezóně od Maria Lemieuxe (1995/96).'
  },
  {
    id: 'e-29', type: 'estimate', category: 'nhl',
    prompt: 'Kolik gólů nastřílel Auston Matthews v základní části 2023/24?',
    answer: 69, unit: 'gólů', min: 45, max: 90, step: 1,
    fact: '69 gólů — nejvíc v NHL od roku 1996!'
  },
  {
    id: 'e-30', type: 'estimate', category: 'nhl',
    prompt: 'Kolik zápasů trvá maximálně jedna série play-off NHL (na 4 vítězné)?',
    answer: 7, unit: 'záp.', min: 3, max: 11, step: 1,
    fact: 'Best-of-seven série může mít 4 až 7 utkání.'
  },
  {
    id: 'e-31', type: 'estimate', category: 'nhl',
    prompt: 'Kolik asistencí zaznamenal Nikita Kučerov v sezóně 2023/24?',
    answer: 100, unit: 'asist.', min: 60, max: 130, step: 1,
    fact: 'Stal se prvním křídelníkem v dějinách NHL se 100 asistencemi za sezónu!'
  },
  {
    id: 'e-32', type: 'estimate', category: 'nhl',
    prompt: 'Kolik gólů dal Teemu Selänne ve své rekordní nováčkovské sezóně 1992/93?',
    answer: 76, unit: 'gólů', min: 40, max: 95, step: 1,
    fact: '76 gólů za Winnipeg Jets — rekord pro nováčka, který nejspíš nikdo nepřekoná.'
  },
  {
    id: 'e-33', type: 'estimate', category: 'legends',
    prompt: 'Kolik čistých kont (shutoutů) vychytal Martin Brodeur v základní části NHL?',
    answer: 125, unit: 'nul', min: 60, max: 160, step: 1,
    fact: 'Martin Brodeur drží absolutní rekord NHL se 125 nulami!'
  },
  {
    id: 'e-34', type: 'estimate', category: 'nhl',
    prompt: 'Kolik zápasů trvala bodová série Wayna Gretzkyho v sezóně 1983/84?',
    answer: 51, unit: 'záp.', min: 25, max: 75, step: 1,
    fact: 'Neuvěřitelných 51 zápasů v řadě s minimálně jedním bodem.'
  },
  {
    id: 'e-35', type: 'estimate', category: 'nhl',
    prompt: 'Kolik gólů padlo v nejgólovějším zápase play-off NHL (LA Kings vs. Edmonton, 1982: 10:8)?',
    answer: 18, unit: 'gólů', min: 10, max: 28, step: 1,
    fact: 'V 1. zápase série 1982 vyhrálo Los Angeles nad Edmontonem neuvěřitelných 10:8 — celkem 18 gólů!'
  },

  // =========================================================================
  // 3. REFEREE (50 tricky NHL & IIHF rule calls!)
  // =========================================================================
  { id: 'r-1', type: 'referee', category: 'rules', prompt: 'Nájezd v NHL: útočník udělá piruetu 360° (spin-o-rama) a skóruje. Verdikt?', options: ['GÓL PLATÍ', 'NEPLATÍ — ZAKÁZANÝ MANÉVR'], correctIndex: 1, fact: 'Od roku 2014 je spin-o-rama při nájezdech zakázáno.' },
  { id: 'r-2', type: 'referee', category: 'rules', prompt: 'Odložený trest, brankář odvolán a obránce si omylem dá vlastní gól. Platí?', options: ['ANO — GÓL PLATÍ', 'NE — PŘERUŠENÍ'], correctIndex: 0, fact: 'Vlastní gól při odloženém trestu platí a avizovaný trest se ruší.' },
  { id: 'r-3', type: 'referee', category: 'rules', prompt: 'Tým v oslabení (4 na 5) vyhodí puk přes všechny čáry. Píská se icing?', options: ['ANO — ICING', 'NE — POKRAČUJE SE'], correctIndex: 1, fact: 'V oslabení se zakázané uvolnění nepíská.' },
  { id: 'r-4', type: 'referee', category: 'rules', prompt: 'Hráč s plnou kontrolou puku přejede modrou čáru pozadu dřív než puk. Ofsajd?', options: ['ANO — OFSAJD', 'NE — ČISTÝ PŘECHOD'], correctIndex: 1, fact: 'S plnou kontrolou puku smí hráč vjet do pásma i pozadu!' },
  { id: 'r-5', type: 'referee', category: 'rules', prompt: 'V NHL vyjede gólman za brankovou čáru mimo lichoběžník a rozehraje puk. Verdikt?', options: ['ČISTÁ HRA', '2 MINUTY'], correctIndex: 1, fact: 'Brodeurův lichoběžník zakazuje gólmanovi hrát puk v rozích za čarou.' },
  { id: 'r-6', type: 'referee', category: 'rules', prompt: 'V 5minutové přesilovce padne gól po 40 sekundách. Končí trest?', options: ['ANO — KONČÍ', 'NE — BĚŽÍ DÁL'], correctIndex: 1, fact: 'Vyšší 5minutový trest se gólem nikdy nekrátí.' },
  { id: 'r-7', type: 'referee', category: 'rules', prompt: 'Puk se odrazí od nastavené brusle útočníka bez kopnutí do branky. Platí?', options: ['GÓL PLATÍ', 'NEPLATÍ — BRUSLE'], correctIndex: 0, fact: 'Pasivní odraz od brusle platí; zakázán je jen kopací pohyb.' },
  { id: 'r-8', type: 'referee', category: 'rules', prompt: 'Obránce vyhodí puk ze svého obranného pásma bez teče přímo do hlediště. Trest?', options: ['JEN VHAZOVÁNÍ', '2 MINUTY'], correctIndex: 1, fact: 'Přímé vyhození z obranného pásma přes plexi je 2 minuty za zdržování hry.' },
  { id: 'r-9', type: 'referee', category: 'rules', prompt: 'Trest 2+2 min: soupeř dá gól po 50 s první půlky. Kolik času zbývá na trestné?', options: ['3:10', 'Rovné 2:00', 'Trest končí'], correctIndex: 1, fact: 'Gól ukončí první dvoukominutovku a ihned běží druhá.' },
  { id: 'r-10', type: 'referee', category: 'rules', prompt: 'Nájezd: puk se odrazí od zadního mantinelu do zad gólmana a do branky. Platí?', options: ['GÓL PLATÍ', 'NEPLATÍ'], correctIndex: 1, fact: 'Po odrazu od zadního mantinelu puk při nájezdu končí!' },
  { id: 'r-11', type: 'referee', category: 'rules', prompt: 'Hráč v souboji ztratí helmu. Smí v NHL/IIHF dohrát střídání bez ní?', options: ['ANO — DO PŘERUŠENÍ', 'NE — MUSÍ HNED PRYČ'], correctIndex: 1, fact: 'Musí ji okamžitě nasadit nebo hned odjet na střídačku, jinak 2 minuty.' },
  { id: 'r-12', type: 'referee', category: 'rules', prompt: 'Obránce (ne gólman) zalehne puk rukou přímo v brankovišti. Co nařídí sudí?', options: ['2 MINUTY', 'TRESTNÉ STŘÍLENÍ'], correctIndex: 1, fact: 'Zalehnutí puku hráčem v poli v brankovišti znamená trestné střílení.' },
  { id: 'r-13', type: 'referee', category: 'rules', prompt: 'Útočník úmyslně usměrní letící puk rukavicí přímo do branky. Platí gól?', options: ['PLATÍ', 'NEPLATÍ — RUKA'], correctIndex: 1, fact: 'Úmyslný gól rukou nikdy neplatí.' },
  { id: 'r-14', type: 'referee', category: 'rules', prompt: 'Hráči se zlomí hokejka. Smí s ní ještě jednou rychle odpálit puk?', options: ['ANO — JEDNOU', 'NE — 2 MINUTY'], correctIndex: 1, fact: 'Zlomenou hokejku musí hráč pustit okamžitě na led.' },
  { id: 'r-15', type: 'referee', category: 'rules', prompt: 'Kde čárový vyhodnocuje souboj při hybridním icingu?', options: ['Až při dotyku puku', 'Na úrovni bodů pro vhazování', 'Na modré čáře'], correctIndex: 1, fact: 'Rozhoduje pozice hráčů na imaginární spojnici bodů pro vhazování.' },
  { id: 'r-16', type: 'referee', category: 'rules', prompt: 'Vysoká hůl nad rameny přihraje spoluhráči, který dá bekhendem gól. Platí?', options: ['GÓL PLATÍ', 'NEPLATÍ — VYSOKÁ HŮL'], correctIndex: 1, fact: 'Pokud se puku po vysoké holi dotkne jako první spoluhráč, hra se přerušuje.' },
  { id: 'r-17', type: 'referee', category: 'rules', prompt: 'Střela trefí rozhodčího a odrazí se přímo do branky bez dotyku hráče. Platí?', options: ['PLATÍ', 'NEPLATÍ'], correctIndex: 1, fact: 'Gól odražený přímo od rozhodčího do sítě nikdy neplatí!' },
  { id: 'r-18', type: 'referee', category: 'rules', prompt: 'Puk se odrazí od brusle rozhodčího na hokejku útočníka, který hned vystřelí gól. Platí?', options: ['PLATÍ', 'NEPLATÍ'], correctIndex: 0, fact: 'Odraz od sudího do hry je normálně legální — neplatí jen přímý gól od sudího.' },
  { id: 'r-19', type: 'referee', category: 'rules', prompt: 'Útočník jede sám na PRÁZDNOU branku a obránce ho zezadu fauluje. Verdikt?', options: ['TRESTNÉ STŘÍLENÍ', 'ROVNOU UZNANÝ GÓL'], correctIndex: 1, fact: 'Faul na hráče v úniku proti prázdné brance = automatický gól (awarded goal)!' },
  { id: 'r-20', type: 'referee', category: 'rules', prompt: 'Obránce si ve SVÉM obranném pásmu přihraje rukou (hand pass) na spoluhráče. Platí?', options: ['ANO — V OBRANNÉM PÁSMU POVOLENO', 'NE — PŘERUŠENÍ'], correctIndex: 0, fact: 'Přihrávka rukou je dovolená, pokud začne i skončí ve vlastním obranném pásmu!' },
  { id: 'r-21', type: 'referee', category: 'rules', prompt: 'Hráč vyhodí puk z ÚTOČNÉHO pásma přímo přes plexisklo do hlediště. Trest?', options: ['2 MINUTY', 'JEN VHAZOVÁNÍ'], correctIndex: 1, fact: '2 minuty za zdržování hry platí jen při vyhození z vlastního obranného pásma.' },
  { id: 'r-22', type: 'referee', category: 'rules', prompt: 'Tým udělal zakázané uvolnění (icing). Smí před vhazováním vystřídat?', options: ['ANO', 'NE — MUSÍ ZŮSTAT NA LEDĚ'], correctIndex: 1, fact: 'Provinivší se tým po icingu nesmí střídat ani si brát oddechový čas.' },
  { id: 'r-23', type: 'referee', category: 'rules', prompt: 'Brankář vyjede v NHL až za červenou středovou čáru do bitky. Trest?', options: ['JEN 5 MIN ZA BITKU', 'NAVÍC 2 MINUTY'], correctIndex: 1, fact: 'Přejetí červené čáry gólmanem stojí extra 2 minuty!' },
  { id: 'r-24', type: 'referee', category: 'rules', prompt: 'V prodloužení NHL odvolá tým brankáře na 4. hráče a dostane gól do prázdné branky. Dostane bod za remízu po 60 min?', options: ['ANO', 'NE — ZTRÁCÍ I TEN 1 BOD'], correctIndex: 1, fact: 'Šílené pravidlo NHL: inkasování do prázdné branky při odvolaném gólmanovi v OT vás stojí bod!' },
  { id: 'r-25', type: 'referee', category: 'rules', prompt: 'Brankáři při nebezpečné akci soupeře spadne maska. Co udělá sudí?', options: ['NECHÁ DOHRÁT', 'IHNED PŘERUŠÍ'], correctIndex: 1, fact: 'Bezpečnost gólmana má přednost — sudí okamžitě přerušuje (pokud nejde o bezprostřední zakončení do prázdné).' },
  { id: 'r-26', type: 'referee', category: 'rules', prompt: 'Útočník při trestném střílení vystřelí, gólman vyrazí a útočník dorazí puk do sítě. Platí?', options: ['PLATÍ', 'NEPLATÍ — BEZ DORÁŽEK'], correctIndex: 1, fact: 'U trestného střílení má střelec jen jeden pokus — dorážky jsou zakázané.' },
  { id: 'r-27', type: 'referee', category: 'rules', prompt: 'Při zmatku skončí puk na vnější síťce branky (horní síť) a leží tam. Pokračuje hra?', options: ['ANO', 'NE — PŘERUŠENÍ'], correctIndex: 1, fact: 'Puk ležící na horní síťce znamená okamžité přerušení hry.' },
  { id: 'r-28', type: 'referee', category: 'rules', prompt: 'Puk zasáhne hráče v poli do helmy a od ní spadne rovnou do branky (bez úmyslu). Platí?', options: ['PLATÍ', 'NEPLATÍ — HLAVIČKA'], correctIndex: 0, fact: 'Neúmyslný odraz od helmy/těla platí! Neplatí jen úmyslné hlavičkování.' },
  { id: 'r-29', type: 'referee', category: 'rules', prompt: 'Obránce drží při vhazování (buly) už druhou výstrahu v jednom přerušení (dva přestupky stejného týmu). Verdikt?', options: ['JEN DALŠÍ VÝMĚNA', '2 MINUTY ZA ZDRŽOVÁNÍ'], correctIndex: 1, fact: 'Dvě porušení pravidel na témže buly = 2 minuty za zdržování hry!' },
  { id: 'r-30', type: 'referee', category: 'rules', prompt: 'V NHL je na ledě hráč v úniku a útočník je s jednou bruslí ve vzduchu nad modrou čarou (ale ne zcela za ní). Ofsajd?', options: ['ANO — BRUSLE MUSÍ BÝT NA LEDĚ', 'NE — STAČÍ ROVINA MODRÉ ČÁRY'], correctIndex: 1, fact: 'Od roku 2020 v NHL modrá čára funguje jako neviditelná vertikální stěna!' },
  { id: 'r-31', type: 'referee', category: 'rules', prompt: 'Hráč se pokusí o lakrosový gól (Michigan), ale při tom zasáhne brankáře hokejkou nad ramenem. Verdikt?', options: ['PLATÍ', 'NEPLATÍ — VYSOKÁ HŮL / FAUL'], correctIndex: 1, fact: 'Lakrosový gól je legální jen tehdy, když neohrozí gólmana vysokou holí.' },
  { id: 'r-32', type: 'referee', category: 'rules', prompt: 'Hráč dostane trest 2 minuty za podražení. Během přesilovky ale inkasuje tým v přesilovce gól v oslabení (shorthanded). Končí trest?', options: ['ANO — KONČÍ', 'NE — BĚŽÍ DÁL'], correctIndex: 1, fact: 'Gól v oslabení nikdy neukončuje přesilovku soupeře!' },
  { id: 'r-33', type: 'referee', category: 'rules', prompt: 'Útočník při nájezdu mírně couvne s pukem zpět směrem k modré čáře. Je nájezd platný?', options: ['PLATÍ', 'NEPLATÍ — ZASTAVENÍ / COUVÁNÍ'], correctIndex: 1, fact: 'Puk se při nájezdu musí neustále pohybovat vpřed směrem k brankové čáře.' },
  { id: 'r-34', type: 'referee', category: 'rules', prompt: 'Brankář při hře hodí svoji hokejku proti útočníkovi, aby zablokoval přihrávku na prázdnou branku. Trest?', options: ['2 MINUTY', 'TRESTNÉ STŘÍLENÍ'], correctIndex: 1, fact: 'Hození hokejky směrem k puku ve vlastním pásmu znamená trestné střílení (u prázdné klece gól).' },
  { id: 'r-35', type: 'referee', category: 'rules', prompt: 'Útočník stojí uvnitř brankoviště, nikoho neblokuje ani nebrání brankáři a padne gól střelou z modré. Platí?', options: ['GÓL PLATÍ', 'NEPLATÍ'], correctIndex: 0, fact: 'Dnešní pravidla (v NHL i IIHF) trestají jen omezení brankáře — pouhý pobyt v brankovišti bez kontaktu gól neruší.' },
  { id: 'r-36', type: 'referee', category: 'rules', prompt: 'Při hře 4 na 4 dostane jeden tým 2 minuty. Na kolik hráčů v poli se změní poměr?', options: ['4 na 3', '3 na 3', '5 na 4'], correctIndex: 0, fact: 'Soupeř zůstane ve 4 a vyloučený klesne na 3 — hraje se tedy 4 na 3.' },
  { id: 'r-37', type: 'referee', category: 'rules', prompt: 'Brankář při úniku bez hokejky přijme novou hůl hozenou spoluhráčem po ledě (klouže). Platí?', options: ['LEGÁLNÍ', 'NELEGÁLNÍ — 2 MINUTY'], correctIndex: 1, fact: 'Hokejka se nesmí nikomu házet ani posouvat po ledě — musí se podat z ruky do ruky!' },
  { id: 'r-38', type: 'referee', category: 'rules', prompt: 'Hráč vstřelí gól těsně před koncem třetiny — puk přešel čáru 0,1 s před sirénou, síť zavlnila po ní. Platí?', options: ['GÓL PLATÍ', 'NEPLATÍ'], correctIndex: 0, fact: 'Rozhoduje okamžik, kdy celý puk zcela přešel brankovou čáru — musí před 0:00.' },
  { id: 'r-39', type: 'referee', category: 'rules', prompt: 'Puk trefí zadní ochrannou síť nad plexisklem, spadne na led a útočník ho hned dorazí do branky. Platí?', options: ['PLATÍ', 'NEPLATÍ — MIMO HŘIŠTĚ'], correctIndex: 1, fact: 'Dotek ochranné sítě nad plexisklem znamená okamžité přerušení hry.' },
  { id: 'r-40', type: 'referee', category: 'rules', prompt: 'Při signalizovaném icingu v NHL vypálí bránící hráč puk a ten mine čáru jen těsně, brankář ale vyjede z brankoviště k puku. Píská se icing?', options: ['ANO', 'NE — ICING SE RUŠÍ'], correctIndex: 1, fact: 'Jakmile brankář opustí brankoviště a hraje/jde směrem k puku, icing se ruší!' },
  { id: 'r-41', type: 'referee', category: 'rules', prompt: 'Obránce při hře chytí puk letící vzduchem do rukavice a drží ho v dlani při jízdě 3 sekundy. Verdikt?', options: ['ČISTÁ HRA', '2 MINUTY (UZAVŘENÍ PUKU)'], correctIndex: 1, fact: 'Puk chycený ze vzduchu musí hráč okamžitě pustit na led (nejde s ním bruslit a skrývat ho).' },
  { id: 'r-42', type: 'referee', category: 'rules', prompt: 'Hráč s 2minutovým trestem má brzy vyjít, ale tým hraje 5 na 5 (souběžný trest obou týmů). Smí naskočit hned po vypršení?', options: ['ANO', 'NE — AŽ PŘI PŘERUŠENÍ'], correctIndex: 1, fact: 'Při souběžných trestech (5 na 5) zůstávají hráči na trestné do prvního přerušení po vypršení.' },
  { id: 'r-43', type: 'referee', category: 'rules', prompt: 'Který hráč smí na ledě přijet k hlavnímu rozhodčímu a diskutovat o verdiktu?', options: ['Kterýkoliv hráč', 'Pouze kapitán (nebo zastupující asistent)', 'Pouze brankář'], correctIndex: 1, fact: 'Oficiálně smí diskutovat jen hráč s „C“ (nebo „A“ pokud kapitán chybí na ledě).' },
  { id: 'r-44', type: 'referee', category: 'rules', prompt: 'Při vypršení trestu může vyloučený hráč skočit na led přes mantinel střídačky dřív, než vyjede dvířky trestné?', options: ['ANO', 'NE — MUSÍ Z TRESTNÉ'], correctIndex: 1, fact: 'Trest se odpykává na trestné lavici a hráč musí vstoupit přímo z ní.' },
  { id: 'r-45', type: 'referee', category: 'rules', prompt: 'Při zmatku vypadne brankáři hokejka a leží na ledě. Protihráč ji úmyslně odkopne do rohu kluziště. Trest?', options: ['ŽÁDNÝ', '2 MINUTY ZA NESPORTOVNÍ / ZDRŽOVÁNÍ'], correctIndex: 1, fact: 'Odkopnutí hole soupeře nebo gólmana je zakázané (2 minuty).' },
  { id: 'r-46', type: 'referee', category: 'rules', prompt: 'Puk se při střele zlomí napůl a jedna půlka vletí do branky, druhá zůstane venku. Platí gól?', options: ['GÓL PLATÍ', 'NEPLATÍ — PŘERUŠENÍ'], correctIndex: 1, fact: 'Rozlomený puk okamžitě přerušuje hru; do sítě musí přejít celý neporušený puk.' },
  { id: 'r-47', type: 'referee', category: 'rules', prompt: 'Při zakázaném uvolnění projede puk přímo skrz brankoviště bez dotyku gólmana. Platí icing?', options: ['ANO — V NHL ANO', 'NE — ICING SE RUŠÍ'], correctIndex: 0, fact: 'V moderních pravidlech NHL i IIHF průjezd puku brankovištěm icing neruší!' },
  { id: 'r-48', type: 'referee', category: 'rules', prompt: 'Brankář při trestném střílení záměrně posune branku, aby zabránil gólu. Verdikt?', options: ['OPAKOVÁNÍ NÁJEZDU', 'UZNANÝ GÓL'], correctIndex: 1, fact: 'Úmyslné posunutí branky během trestného střílení znamená automaticky uznaný gól!' },
  { id: 'r-49', type: 'referee', category: 'rules', prompt: 'Útočník při nájezdu trefí levou tyčku, puk se odrazí od zad gólmana a přejde brankovou čáru. Platí?', options: ['GÓL PLATÍ', 'NEPLATÍ'], correctIndex: 0, fact: 'Od tyčky do gólmana a do branky je gól naprosto platný (zakázaný je odraz od zadního mantinelu)!' },
  { id: 'r-50', type: 'referee', category: 'rules', prompt: 'Hráč na trestné lavici vyleze na led a hned se zapojí do hry 2 sekundy před koncem trestu. Trest?', options: ['NAPOMENUTÍ', '2 MINUTY (PŘÍLIŠ MNOHO HRÁČŮ)'], correctIndex: 1, fact: 'Tým dostane 2 minuty za příliš mnoho hráčů na ledě a původní hráč se vrací zpět.' }
];
