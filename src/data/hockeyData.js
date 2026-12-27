// Verified structured hockey datasets used by questionGenerator.js
// No live/changing career totals for active players! Only permanent retired stats or closed historical seasons (through 2024).

export const NHL_TEAMS = [
  { name: 'Anaheim Ducks', city: 'Anaheim', division: 'Pacifická', conference: 'Západní', country: 'USA', founded: 1993, cups: 1, lastCup: 2007, arena: 'Honda Center' },
  { name: 'Boston Bruins', city: 'Boston', division: 'Atlantická', conference: 'Východní', country: 'USA', founded: 1924, cups: 6, lastCup: 2011, arena: 'TD Garden' },
  { name: 'Buffalo Sabres', city: 'Buffalo', division: 'Atlantická', conference: 'Východní', country: 'USA', founded: 1970, cups: 0, lastCup: null, arena: 'KeyBank Center' },
  { name: 'Calgary Flames', city: 'Calgary', division: 'Pacifická', conference: 'Západní', country: 'Kanada', founded: 1972, cups: 1, lastCup: 1989, arena: 'Scotiabank Saddledome' },
  { name: 'Carolina Hurricanes', city: 'Raleigh', division: 'Metropolitní', conference: 'Východní', country: 'USA', founded: 1979, cups: 1, lastCup: 2006, arena: null },
  { name: 'Chicago Blackhawks', city: 'Chicago', division: 'Centrální', conference: 'Západní', country: 'USA', founded: 1926, cups: 6, lastCup: 2015, arena: 'United Center' },
  { name: 'Colorado Avalanche', city: 'Denver', division: 'Centrální', conference: 'Západní', country: 'USA', founded: 1979, cups: 3, lastCup: 2022, arena: 'Ball Arena' },
  { name: 'Columbus Blue Jackets', city: 'Columbus', division: 'Metropolitní', conference: 'Východní', country: 'USA', founded: 2000, cups: 0, lastCup: null, arena: 'Nationwide Arena' },
  { name: 'Dallas Stars', city: 'Dallas', division: 'Centrální', conference: 'Západní', country: 'USA', founded: 1967, cups: 1, lastCup: 1999, arena: 'American Airlines Center' },
  { name: 'Detroit Red Wings', city: 'Detroit', division: 'Atlantická', conference: 'Východní', country: 'USA', founded: 1926, cups: 11, lastCup: 2008, arena: 'Little Caesars Arena' },
  { name: 'Edmonton Oilers', city: 'Edmonton', division: 'Pacifická', conference: 'Západní', country: 'Kanada', founded: 1979, cups: 5, lastCup: 1990, arena: 'Rogers Place' },
  { name: 'Florida Panthers', city: 'Sunrise', division: 'Atlantická', conference: 'Východní', country: 'USA', founded: 1993, cups: 1, lastCup: 2024, arena: null },
  { name: 'Los Angeles Kings', city: 'Los Angeles', division: 'Pacifická', conference: 'Západní', country: 'USA', founded: 1967, cups: 2, lastCup: 2014, arena: null },
  { name: 'Minnesota Wild', city: 'Saint Paul', division: 'Centrální', conference: 'Západní', country: 'USA', founded: 2000, cups: 0, lastCup: null, arena: 'Xcel Energy Center' },
  { name: 'Montreal Canadiens', city: 'Montreal', division: 'Atlantická', conference: 'Východní', country: 'Kanada', founded: 1917, cups: 24, lastCup: 1993, arena: 'Bell Centre' },
  { name: 'Nashville Predators', city: 'Nashville', division: 'Centrální', conference: 'Západní', country: 'USA', founded: 1998, cups: 0, lastCup: null, arena: 'Bridgestone Arena' },
  { name: 'New Jersey Devils', city: 'Newark', division: 'Metropolitní', conference: 'Východní', country: 'USA', founded: 1974, cups: 3, lastCup: 2003, arena: 'Prudential Center' },
  { name: 'New York Islanders', city: 'Elmont (Long Island)', division: 'Metropolitní', conference: 'Východní', country: 'USA', founded: 1972, cups: 4, lastCup: 1983, arena: 'UBS Arena' },
  { name: 'New York Rangers', city: 'New York', division: 'Metropolitní', conference: 'Východní', country: 'USA', founded: 1926, cups: 4, lastCup: 1994, arena: 'Madison Square Garden' },
  { name: 'Ottawa Senators', city: 'Ottawa', division: 'Atlantická', conference: 'Východní', country: 'Kanada', founded: 1992, cups: 0, lastCup: null, arena: 'Canadian Tire Centre' },
  { name: 'Philadelphia Flyers', city: 'Philadelphia', division: 'Metropolitní', conference: 'Východní', country: 'USA', founded: 1967, cups: 2, lastCup: 1975, arena: 'Wells Fargo Center' },
  { name: 'Pittsburgh Penguins', city: 'Pittsburgh', division: 'Metropolitní', conference: 'Východní', country: 'USA', founded: 1967, cups: 5, lastCup: 2017, arena: 'PPG Paints Arena' },
  { name: 'San Jose Sharks', city: 'San Jose', division: 'Pacifická', conference: 'Západní', country: 'USA', founded: 1991, cups: 0, lastCup: null, arena: 'SAP Center' },
  { name: 'Seattle Kraken', city: 'Seattle', division: 'Pacifická', conference: 'Západní', country: 'USA', founded: 2021, cups: 0, lastCup: null, arena: 'Climate Pledge Arena' },
  { name: 'St. Louis Blues', city: 'St. Louis', division: 'Centrální', conference: 'Západní', country: 'USA', founded: 1967, cups: 1, lastCup: 2019, arena: 'Enterprise Center' },
  { name: 'Tampa Bay Lightning', city: 'Tampa', division: 'Atlantická', conference: 'Východní', country: 'USA', founded: 1992, cups: 3, lastCup: 2021, arena: 'Amalie Arena' },
  { name: 'Toronto Maple Leafs', city: 'Toronto', division: 'Atlantická', conference: 'Východní', country: 'Kanada', founded: 1917, cups: 13, lastCup: 1967, arena: 'Scotiabank Arena' },
  { name: 'Utah Hockey Club', city: 'Salt Lake City', division: 'Centrální', conference: 'Západní', country: 'USA', founded: 2024, cups: 0, lastCup: null, arena: null },
  { name: 'Vancouver Canucks', city: 'Vancouver', division: 'Pacifická', conference: 'Západní', country: 'Kanada', founded: 1970, cups: 0, lastCup: null, arena: 'Rogers Arena' },
  { name: 'Vegas Golden Knights', city: 'Las Vegas', division: 'Pacifická', conference: 'Západní', country: 'USA', founded: 2017, cups: 1, lastCup: 2023, arena: 'T-Mobile Arena' },
  { name: 'Washington Capitals', city: 'Washington, D.C.', division: 'Metropolitní', conference: 'Východní', country: 'USA', founded: 1974, cups: 1, lastCup: 2018, arena: 'Capital One Arena' },
  { name: 'Winnipeg Jets', city: 'Winnipeg', division: 'Centrální', conference: 'Západní', country: 'Kanada', founded: 1999, cups: 0, lastCup: null, arena: 'Canada Life Centre' }
];

export const STANLEY_CUP_FINALS = [
  { year: 1970, winner: 'Boston Bruins', runnerUp: 'St. Louis Blues', mvp: 'Bobby Orr' },
  { year: 1971, winner: 'Montreal Canadiens', runnerUp: 'Chicago Blackhawks', mvp: 'Ken Dryden' },
  { year: 1972, winner: 'Boston Bruins', runnerUp: 'New York Rangers', mvp: 'Bobby Orr' },
  { year: 1973, winner: 'Montreal Canadiens', runnerUp: 'Chicago Blackhawks', mvp: 'Yvan Cournoyer' },
  { year: 1974, winner: 'Philadelphia Flyers', runnerUp: 'Boston Bruins', mvp: 'Bernie Parent' },
  { year: 1975, winner: 'Philadelphia Flyers', runnerUp: 'Buffalo Sabres', mvp: 'Bernie Parent' },
  { year: 1976, winner: 'Montreal Canadiens', runnerUp: 'Philadelphia Flyers', mvp: 'Reggie Leach' },
  { year: 1977, winner: 'Montreal Canadiens', runnerUp: 'Boston Bruins', mvp: 'Guy Lafleur' },
  { year: 1978, winner: 'Montreal Canadiens', runnerUp: 'Boston Bruins', mvp: 'Larry Robinson' },
  { year: 1979, winner: 'Montreal Canadiens', runnerUp: 'New York Rangers', mvp: 'Bob Gainey' },
  { year: 1980, winner: 'New York Islanders', runnerUp: 'Philadelphia Flyers', mvp: 'Bryan Trottier' },
  { year: 1981, winner: 'New York Islanders', runnerUp: 'Minnesota North Stars', mvp: 'Butch Goring' },
  { year: 1982, winner: 'New York Islanders', runnerUp: 'Vancouver Canucks', mvp: 'Mike Bossy' },
  { year: 1983, winner: 'New York Islanders', runnerUp: 'Edmonton Oilers', mvp: 'Billy Smith' },
  { year: 1984, winner: 'Edmonton Oilers', runnerUp: 'New York Islanders', mvp: 'Mark Messier' },
  { year: 1985, winner: 'Edmonton Oilers', runnerUp: 'Philadelphia Flyers', mvp: 'Wayne Gretzky' },
  { year: 1986, winner: 'Montreal Canadiens', runnerUp: 'Calgary Flames', mvp: 'Patrick Roy' },
  { year: 1987, winner: 'Edmonton Oilers', runnerUp: 'Philadelphia Flyers', mvp: 'Ron Hextall' },
  { year: 1988, winner: 'Edmonton Oilers', runnerUp: 'Boston Bruins', mvp: 'Wayne Gretzky' },
  { year: 1989, winner: 'Calgary Flames', runnerUp: 'Montreal Canadiens', mvp: 'Al MacInnis' },
  { year: 1990, winner: 'Edmonton Oilers', runnerUp: 'Boston Bruins', mvp: 'Bill Ranford' },
  { year: 1991, winner: 'Pittsburgh Penguins', runnerUp: 'Minnesota North Stars', mvp: 'Mario Lemieux' },
  { year: 1992, winner: 'Pittsburgh Penguins', runnerUp: 'Chicago Blackhawks', mvp: 'Mario Lemieux' },
  { year: 1993, winner: 'Montreal Canadiens', runnerUp: 'Los Angeles Kings', mvp: 'Patrick Roy' },
  { year: 1994, winner: 'New York Rangers', runnerUp: 'Vancouver Canucks', mvp: 'Brian Leetch' },
  { year: 1995, winner: 'New Jersey Devils', runnerUp: 'Detroit Red Wings', mvp: 'Claude Lemieux' },
  { year: 1996, winner: 'Colorado Avalanche', runnerUp: 'Florida Panthers', mvp: 'Joe Sakic' },
  { year: 1997, winner: 'Detroit Red Wings', runnerUp: 'Philadelphia Flyers', mvp: 'Mike Vernon' },
  { year: 1998, winner: 'Detroit Red Wings', runnerUp: 'Washington Capitals', mvp: 'Steve Yzerman' },
  { year: 1999, winner: 'Dallas Stars', runnerUp: 'Buffalo Sabres', mvp: 'Joe Nieuwendyk' },
  { year: 2000, winner: 'New Jersey Devils', runnerUp: 'Dallas Stars', mvp: 'Scott Stevens' },
  { year: 2001, winner: 'Colorado Avalanche', runnerUp: 'New Jersey Devils', mvp: 'Patrick Roy' },
  { year: 2002, winner: 'Detroit Red Wings', runnerUp: 'Carolina Hurricanes', mvp: 'Nicklas Lidström' },
  { year: 2003, winner: 'New Jersey Devils', runnerUp: 'Anaheim Ducks', mvp: 'Jean-Sébastien Giguère' },
  { year: 2004, winner: 'Tampa Bay Lightning', runnerUp: 'Calgary Flames', mvp: 'Brad Richards' },
  { year: 2006, winner: 'Carolina Hurricanes', runnerUp: 'Edmonton Oilers', mvp: 'Cam Ward' },
  { year: 2007, winner: 'Anaheim Ducks', runnerUp: 'Ottawa Senators', mvp: 'Scott Niedermayer' },
  { year: 2008, winner: 'Detroit Red Wings', runnerUp: 'Pittsburgh Penguins', mvp: 'Henrik Zetterberg' },
  { year: 2009, winner: 'Pittsburgh Penguins', runnerUp: 'Detroit Red Wings', mvp: 'Evgeni Malkin' },
  { year: 2010, winner: 'Chicago Blackhawks', runnerUp: 'Philadelphia Flyers', mvp: 'Jonathan Toews' },
  { year: 2011, winner: 'Boston Bruins', runnerUp: 'Vancouver Canucks', mvp: 'Tim Thomas' },
  { year: 2012, winner: 'Los Angeles Kings', runnerUp: 'New Jersey Devils', mvp: 'Jonathan Quick' },
  { year: 2013, winner: 'Chicago Blackhawks', runnerUp: 'Boston Bruins', mvp: 'Patrick Kane' },
  { year: 2014, winner: 'Los Angeles Kings', runnerUp: 'New York Rangers', mvp: 'Justin Williams' },
  { year: 2015, winner: 'Chicago Blackhawks', runnerUp: 'Tampa Bay Lightning', mvp: 'Duncan Keith' },
  { year: 2016, winner: 'Pittsburgh Penguins', runnerUp: 'San Jose Sharks', mvp: 'Sidney Crosby' },
  { year: 2017, winner: 'Pittsburgh Penguins', runnerUp: 'Nashville Predators', mvp: 'Sidney Crosby' },
  { year: 2018, winner: 'Washington Capitals', runnerUp: 'Vegas Golden Knights', mvp: 'Alex Ovečkin' },
  { year: 2019, winner: 'St. Louis Blues', runnerUp: 'Boston Bruins', mvp: "Ryan O'Reilly" },
  { year: 2020, winner: 'Tampa Bay Lightning', runnerUp: 'Dallas Stars', mvp: 'Victor Hedman' },
  { year: 2021, winner: 'Tampa Bay Lightning', runnerUp: 'Montreal Canadiens', mvp: 'Andrej Vasilevskij' },
  { year: 2022, winner: 'Colorado Avalanche', runnerUp: 'Tampa Bay Lightning', mvp: 'Cale Makar' },
  { year: 2023, winner: 'Vegas Golden Knights', runnerUp: 'Florida Panthers', mvp: 'Jonathan Marchessault' },
  { year: 2024, winner: 'Florida Panthers', runnerUp: 'Edmonton Oilers', mvp: 'Connor McDavid' }
];

export const IIHF_TOURNAMENTS = [
  { year: 1992, kind: 'ms', host: 'Praha & Bratislava', gold: 'Švédsko', silver: 'Finsko' },
  { year: 1993, kind: 'ms', host: 'Mnichov', gold: 'Rusko', silver: 'Švédsko' },
  { year: 1994, kind: 'ms', host: 'Milán', gold: 'Kanada', silver: 'Finsko' },
  { year: 1995, kind: 'ms', host: 'Stockholm', gold: 'Finsko', silver: 'Švédsko' },
  { year: 1996, kind: 'ms', host: 'Vídeň', gold: 'Česko', silver: 'Kanada' },
  { year: 1997, kind: 'ms', host: 'Helsinky', gold: 'Kanada', silver: 'Švédsko' },
  { year: 1998, kind: 'ms', host: 'Curych', gold: 'Švédsko', silver: 'Finsko' },
  { year: 1999, kind: 'ms', host: 'Oslo', gold: 'Česko', silver: 'Finsko' },
  { year: 2000, kind: 'ms', host: 'Petrohrad', gold: 'Česko', silver: 'Slovensko' },
  { year: 2001, kind: 'ms', host: 'Hannover', gold: 'Česko', silver: 'Finsko' },
  { year: 2002, kind: 'ms', host: 'Göteborg', gold: 'Slovensko', silver: 'Rusko' },
  { year: 2003, kind: 'ms', host: 'Helsinky', gold: 'Kanada', silver: 'Švédsko' },
  { year: 2004, kind: 'ms', host: 'Praha & Ostrava', gold: 'Kanada', silver: 'Švédsko' },
  { year: 2005, kind: 'ms', host: 'Vídeň', gold: 'Česko', silver: 'Kanada' },
  { year: 2006, kind: 'ms', host: 'Riga', gold: 'Švédsko', silver: 'Česko' },
  { year: 2007, kind: 'ms', host: 'Moskva', gold: 'Kanada', silver: 'Finsko' },
  { year: 2008, kind: 'ms', host: 'Québec', gold: 'Rusko', silver: 'Kanada' },
  { year: 2009, kind: 'ms', host: 'Bern', gold: 'Rusko', silver: 'Kanada' },
  { year: 2010, kind: 'ms', host: 'Kolín nad Rýnem', gold: 'Česko', silver: 'Rusko' },
  { year: 2011, kind: 'ms', host: 'Bratislava & Košice', gold: 'Finsko', silver: 'Švédsko' },
  { year: 2012, kind: 'ms', host: 'Helsinky & Stockholm', gold: 'Rusko', silver: 'Slovensko' },
  { year: 2013, kind: 'ms', host: 'Stockholm & Helsinky', gold: 'Švédsko', silver: 'Švýcarsko' },
  { year: 2014, kind: 'ms', host: 'Minsk', gold: 'Rusko', silver: 'Finsko' },
  { year: 2015, kind: 'ms', host: 'Praha & Ostrava', gold: 'Kanada', silver: 'Rusko' },
  { year: 2016, kind: 'ms', host: 'Moskva & Petrohrad', gold: 'Kanada', silver: 'Finsko' },
  { year: 2017, kind: 'ms', host: 'Kolín nad Rýnem & Paříž', gold: 'Švédsko', silver: 'Kanada' },
  { year: 2018, kind: 'ms', host: 'Kodaň & Herning', gold: 'Švédsko', silver: 'Švýcarsko' },
  { year: 2019, kind: 'ms', host: 'Bratislava & Košice', gold: 'Finsko', silver: 'Kanada' },
  { year: 2021, kind: 'ms', host: 'Riga', gold: 'Kanada', silver: 'Finsko' },
  { year: 2022, kind: 'ms', host: 'Tampere & Helsinky', gold: 'Finsko', silver: 'Kanada' },
  { year: 2023, kind: 'ms', host: 'Tampere & Riga', gold: 'Kanada', silver: 'Německo' },
  { year: 2024, kind: 'ms', host: 'Praha & Ostrava', gold: 'Česko', silver: 'Švýcarsko' },
  { year: 1994, kind: 'oh', host: 'Lillehammer', gold: 'Švédsko', silver: 'Kanada' },
  { year: 1998, kind: 'oh', host: 'Nagano', gold: 'Česko', silver: 'Rusko' },
  { year: 2002, kind: 'oh', host: 'Salt Lake City', gold: 'Kanada', silver: 'USA' },
  { year: 2006, kind: 'oh', host: 'Turín', gold: 'Švédsko', silver: 'Finsko' },
  { year: 2010, kind: 'oh', host: 'Vancouver', gold: 'Kanada', silver: 'USA' },
  { year: 2014, kind: 'oh', host: 'Soči', gold: 'Kanada', silver: 'Švédsko' },
  { year: 2018, kind: 'oh', host: 'Pchjongčchang', gold: 'Rusko (OAR)', silver: 'Německo' },
  { year: 2022, kind: 'oh', host: 'Peking', gold: 'Finsko', silver: 'Rusko (ROC)' }
];

export const EXTRALIGA_TEAMS = [
  { name: 'HC Oceláři Třinec', short: 'Třinec', city: 'Třinec', arena: 'Werk Arena', nickname: 'Oceláři' },
  { name: 'HC Dynamo Pardubice', short: 'Pardubice', city: 'Pardubice', arena: 'Enteria arena', nickname: 'Dynamo' },
  { name: 'HC Sparta Praha', short: 'Sparta Praha', city: 'Praha', arena: 'O2 arena', nickname: 'Sparta' },
  { name: 'HC Kometa Brno', short: 'Kometa Brno', city: 'Brno', arena: 'Winning Group Arena', nickname: 'Kometa' },
  { name: 'Bílí Tygři Liberec', short: 'Liberec', city: 'Liberec', arena: 'Home Credit Arena', nickname: 'Bílí Tygři' },
  { name: 'HC Verva Litvínov', short: 'Litvínov', city: 'Litvínov', arena: 'ZS Ivana Hlinky', nickname: 'Verva / Cheza' },
  { name: 'HC Škoda Plzeň', short: 'Plzeň', city: 'Plzeň', arena: 'Logspeed CZ Aréna', nickname: 'Indiáni' },
  { name: 'HC Vítkovice Ridera', short: 'Vítkovice', city: 'Ostrava', arena: 'Ostravar Aréna', nickname: 'Ridera' },
  { name: 'Mountfield HK', short: 'Mountfield HK', city: 'Hradec Králové', arena: 'ČPP aréna', nickname: 'Lvi' },
  { name: 'BK Mladá Boleslav', short: 'Mladá Boleslav', city: 'Mladá Boleslav', arena: 'ŠKO-ENERGO Aréna', nickname: 'Bruslaři' },
  { name: 'HC Energie Karlovy Vary', short: 'Karlovy Vary', city: 'Karlovy Vary', arena: 'Mattoni Arena', nickname: 'Energie' },
  { name: 'HC Motor České Budějovice', short: 'České Budějovice', city: 'České Budějovice', arena: 'Budvar aréna', nickname: 'Motor' },
  { name: 'HC Olomouc', short: 'Olomouc', city: 'Olomouc', arena: 'ZS Olomouc', nickname: 'Mora' },
  { name: 'Rytíři Kladno', short: 'Kladno', city: 'Kladno', arena: 'ČEZ stadion', nickname: 'Rytíři' }
];

export const EXTRALIGA_FINALS = [
  { year: 1994, winner: 'Olomouc', runnerUp: 'Pardubice' },
  { year: 1995, winner: 'Vsetín', runnerUp: 'Zlín' },
  { year: 1996, winner: 'Vsetín', runnerUp: 'Litvínov' },
  { year: 1997, winner: 'Vsetín', runnerUp: 'Vítkovice' },
  { year: 1998, winner: 'Vsetín', runnerUp: 'Třinec' },
  { year: 1999, winner: 'Vsetín', runnerUp: 'Zlín' },
  { year: 2000, winner: 'Sparta Praha', runnerUp: 'Vsetín' },
  { year: 2001, winner: 'Vsetín', runnerUp: 'Sparta Praha' },
  { year: 2002, winner: 'Sparta Praha', runnerUp: 'Vítkovice' },
  { year: 2003, winner: 'Slavia Praha', runnerUp: 'Pardubice' },
  { year: 2004, winner: 'Zlín', runnerUp: 'Slavia Praha' },
  { year: 2005, winner: 'Pardubice', runnerUp: 'Zlín' },
  { year: 2006, winner: 'Sparta Praha', runnerUp: 'Slavia Praha' },
  { year: 2007, winner: 'Sparta Praha', runnerUp: 'Pardubice' },
  { year: 2008, winner: 'Slavia Praha', runnerUp: 'Karlovy Vary' },
  { year: 2009, winner: 'Karlovy Vary', runnerUp: 'Slavia Praha' },
  { year: 2010, winner: 'Pardubice', runnerUp: 'Kometa Brno' },
  { year: 2011, winner: 'Třinec', runnerUp: 'Vítkovice' },
  { year: 2012, winner: 'Pardubice', runnerUp: 'Kometa Brno' },
  { year: 2013, winner: 'Plzeň', runnerUp: 'Zlín' },
  { year: 2014, winner: 'Zlín', runnerUp: 'Kometa Brno' },
  { year: 2015, winner: 'Litvínov', runnerUp: 'Třinec' },
  { year: 2016, winner: 'Liberec', runnerUp: 'Sparta Praha' },
  { year: 2017, winner: 'Kometa Brno', runnerUp: 'Liberec' },
  { year: 2018, winner: 'Kometa Brno', runnerUp: 'Třinec' },
  { year: 2019, winner: 'Třinec', runnerUp: 'Liberec' },
  { year: 2021, winner: 'Třinec', runnerUp: 'Liberec' },
  { year: 2022, winner: 'Třinec', runnerUp: 'Sparta Praha' },
  { year: 2023, winner: 'Třinec', runnerUp: 'Mountfield HK' },
  { year: 2024, winner: 'Třinec', runnerUp: 'Pardubice' }
];

// Only retired players carry permanent career stats (points, goals, assists, games, wins).
export const HOCKEY_PLAYERS = [
  {
    name: 'Wayne Gretzky', jersey: 99, country: 'Kanada', pos: 'Útočník', club: 'Edmonton Oilers',
    retired: true, points: 2857, goals: 894, assists: 1963, games: 1487, cups: 4, nickname: 'The Great One',
    clues: [
      'Jediný hráč v dějinách NHL, který překonal hranici 200 bodů v jedné sezóně — dokonce čtyřikrát.',
      'V základní části posbíral 1 963 asistencí — víc než má kdokoliv jiný celkových bodů.',
      'Jeho číslo 99 je vyřazené napříč celou NHL.'
    ]
  },
  {
    name: 'Mario Lemieux', jersey: 66, country: 'Kanada', pos: 'Útočník', club: 'Pittsburgh Penguins',
    retired: true, points: 1723, goals: 690, assists: 1033, games: 915, cups: 2, nickname: 'Super Mario',
    clues: [
      'Jediný hráč, který dal v jednom zápase NHL 5 gólů pěti různými způsoby.',
      'Vyhrál Stanley Cup s Pittsburghem dvakrát jako hráč a třikrát jako majitel klubu.',
      'Nosil číslo 66 a přezdívali mu „Le Magnifique“.'
    ]
  },
  {
    name: 'Jaromír Jágr', jersey: 68, country: 'Česko', pos: 'Útočník', club: 'Pittsburgh Penguins',
    retired: true, points: 1921, goals: 766, assists: 1155, games: 1733, cups: 2, birthCity: 'Kladno',
    clues: [
      'Drží rekord NHL v počtu vítězných gólů v základní části (135).',
      'Pětkrát vyhrál Art Ross Trophy a v roce 1998 i olympiádu v Naganu.',
      'Kladenská legenda s číslem 68.'
    ]
  },
  {
    name: 'Gordie Howe', jersey: 9, country: 'Kanada', pos: 'Útočník', club: 'Detroit Red Wings',
    retired: true, points: 1850, goals: 801, assists: 1049, games: 1767, cups: 4, nickname: 'Mr. Hockey',
    clues: [
      'V roce 1979/80 hrál NHL v 52 letech po boku svých dvou synů.',
      'Dal 801 gólů v základní části a pojmenovali po něm slavný „hat-trick“ s bitkou.',
      'Ikona Detroitu Red Wings s číslem 9 — „Mr. Hockey“.'
    ]
  },
  {
    name: 'Mark Messier', jersey: 11, country: 'Kanada', pos: 'Útočník', club: 'New York Rangers',
    retired: true, points: 1887, goals: 694, assists: 1193, games: 1756, cups: 6, nickname: 'The Moose',
    clues: [
      'Jako jediný hráč NHL dovedl dva různé kluby ke Stanley Cupu jako kapitán.',
      'V roce 1994 slavně zaručil výhru NY Rangers v 6. zápase proti New Jersey — a dal hat-trick.',
      'Šestinásobný šampion Stanley Cupu s číslem 11.'
    ]
  },
  {
    name: 'Steve Yzerman', jersey: 19, country: 'Kanada', pos: 'Útočník', club: 'Detroit Red Wings',
    retired: true, points: 1755, goals: 692, assists: 1063, games: 1514, cups: 3, nickname: 'Stevie Y',
    clues: [
      'Byl kapitánem jediného klubu NHL rekordních 19 po sobě jdoucích sezón.',
      'Později jako generální manažer postavil vítězný kádr Tampy Bay Lightning.',
      'Legenda Detroitu Red Wings s číslem 19.'
    ]
  },
  {
    name: 'Joe Sakic', jersey: 19, country: 'Kanada', pos: 'Útočník', club: 'Colorado Avalanche',
    retired: true, points: 1641, goals: 625, assists: 1016, games: 1378, cups: 2, nickname: 'Burnaby Joe',
    clues: [
      'V roce 2001 při přebírání Stanley Cupu pohár okamžitě předal Rayi Bourqueovi.',
      'V roce 2022 zvedl Stanley Cup znovu — tentokrát jako manažer Colorada.',
      'Kapitán Avalanche s číslem 19 a smrtící střelou zápěstím.'
    ]
  },
  {
    name: 'Patrick Roy', jersey: 33, country: 'Kanada', pos: 'Brankář', club: 'Montreal Canadiens',
    retired: true, wins: 551, games: 1029, cups: 4, nickname: 'Saint Patrick',
    clues: [
      'Jako jediný hráč historie NHL získal třikrát Conn Smythe Trophy.',
      'Dva Stanley Cupy vyhrál s Montrealem a dva s Coloradem Avalanche.',
      'Brankářský průkopník stylu „butterfly“ s číslem 33.'
    ]
  },
  {
    name: 'Martin Brodeur', jersey: 30, country: 'Kanada', pos: 'Brankář', club: 'New Jersey Devils',
    retired: true, wins: 691, games: 1266, cups: 3,
    clues: [
      'Kvůli jeho skvělé hře s pukem zavedla NHL za brankou pravidlo lichoběžníku.',
      'Drží rekord NHL s 691 výhrami a 125 čistými konty v základní části.',
      'Třikrát vyhrál Stanley Cup s New Jersey Devils (#30).'
    ]
  },
  {
    name: 'Dominik Hašek', jersey: 39, country: 'Česko', pos: 'Brankář', club: 'Buffalo Sabres',
    retired: true, wins: 389, games: 735, cups: 2, birthCity: 'Pardubice', nickname: 'Dominátor',
    clues: [
      'Získal rekordních 6 Vezina Trophy v moderní éře NHL.',
      'Jediný brankář, který vyhrál Hart Trophy dvakrát po sobě (1997 a 1998).',
      'V Naganu 1998 přivedl Česko ke zlatu.'
    ]
  },
  {
    name: 'Bobby Orr', jersey: 4, country: 'Kanada', pos: 'Obránce', club: 'Boston Bruins',
    retired: true, points: 915, goals: 270, assists: 645, games: 657, cups: 2,
    clues: [
      'Dodnes jediný obránce, který kdy vyhrál Art Ross Trophy (dokonce dvakrát).',
      'Získal 8 Norris Trophy v řadě (1968–1975).',
      'Slavný gól ve vzduchu v prodloužení finále 1970 v dresu Boston Bruins (#4).'
    ]
  },
  {
    name: 'Ray Bourque', jersey: 77, country: 'Kanada', pos: 'Obránce', club: 'Boston Bruins',
    retired: true, points: 1579, goals: 410, assists: 1169, games: 1612, cups: 1,
    clues: [
      'Historicky nejproduktivnější obránce celé NHL (1 579 bodů).',
      'Na svůj jediný Stanley Cup čekal 22 sezón a získal ho v posledním zápase kariéry.',
      'Dlouholetý bek Boston Bruins, který si v Coloradu nechal číslo 77.'
    ]
  },
  {
    name: 'Nicklas Lidström', jersey: 5, country: 'Švédsko', pos: 'Obránce', club: 'Detroit Red Wings',
    retired: true, points: 1142, goals: 264, assists: 878, games: 1564, cups: 4, nickname: 'The Perfect Human',
    clues: [
      'První Evropan v historii NHL, který získal Conn Smythe Trophy (2002) i jako kapitán zvedl pohár (2008).',
      'Získal 7 Norris Trophy — všechny v jediném klubu.',
      'Švédská zeď Detroitu Red Wings s číslem 5.'
    ]
  },
  {
    name: 'Teemu Selänne', jersey: 8, country: 'Finsko', pos: 'Útočník', club: 'Anaheim Ducks',
    retired: true, points: 1457, goals: 684, assists: 773, games: 1451, cups: 1, nickname: 'Finnish Flash',
    clues: [
      'V nováčkovské sezóně 1992/93 za Winnipeg Jets nasázel neuvěřitelných 76 gólů.',
      'Stanley Cup získal v roce 2007 v dresu Anaheim Ducks.',
      'Finský blesk s číslem 8.'
    ]
  },
  {
    name: 'Zdeno Chára', jersey: 33, country: 'Slovensko', pos: 'Obránce', club: 'Boston Bruins',
    retired: true, points: 680, goals: 209, assists: 471, games: 1680, cups: 1,
    clues: [
      'Drží rekord NHL v počtu odehraných zápasů mezi obránci (1 680).',
      'V soutěži tvrdosti střely vypálil puk rychlostí 175 km/h.',
      'Slovenský obr vysoký 206 cm a kapitán Bostonu 2011.'
    ]
  },
  {
    name: 'Patrik Eliáš', jersey: 26, country: 'Česko', pos: 'Útočník', club: 'New Jersey Devils',
    retired: true, points: 1025, goals: 408, assists: 617, games: 1240, cups: 2, birthCity: 'Třebíč',
    clues: [
      'Celou kariéru v NHL odehrál za jediný klub a stal se jeho historicky nejproduktivnějším hráčem.',
      'Vyhrál dva Stanley Cupy v letech 2000 a 2003.',
      'Česká legenda New Jersey Devils s číslem 26.'
    ]
  },
  {
    name: 'Pavel Dacjuk', jersey: 13, country: 'Rusko', pos: 'Útočník', club: 'Detroit Red Wings',
    retired: true, points: 918, goals: 314, assists: 604, games: 953, cups: 2, nickname: 'Magic Man',
    clues: [
      'Získal 4× Lady Byng Trophy i 3× Selke Trophy za bránění.',
      'Proslul neuvěřitelnými kličkami při nájezdech a čistým odebíráním puků.',
      'Ruský kouzelník Detroitu Red Wings (#13).'
    ]
  },
  {
    name: 'Henrik Lundqvist', jersey: 30, country: 'Švédsko', pos: 'Brankář', club: 'New York Rangers',
    retired: true, wins: 459, games: 887, cups: 0, nickname: 'King Henrik',
    clues: [
      'Chytal v NHL celých 15 sezón výhradně za tým z Madison Square Garden.',
      'V roce 2006 získal olympijské zlato v Turíně a v roce 2012 Vezina Trophy.',
      'Švédský „Král“ NY Rangers s číslem 30.'
    ]
  },
  {
    name: 'Pekka Rinne', jersey: 35, country: 'Finsko', pos: 'Brankář', club: 'Nashville Predators',
    retired: true, wins: 369, games: 683, cups: 0
  },
  {
    name: 'Patrice Bergeron', jersey: 37, country: 'Kanada', pos: 'Útočník', club: 'Boston Bruins',
    retired: true, points: 1040, goals: 427, assists: 613, games: 1294, cups: 1,
    clues: [
      'Získal historicky rekordních 6 Frank J. Selke Trophy pro nejlépe bránícího útočníka.',
      'Člen Triple Gold Clubu a dlouholetý kapitán Boston Bruins.',
      'Centr s číslem 37, který vyhrával klíčová buly.'
    ]
  },
  {
    name: 'Marián Hossa', jersey: 81, country: 'Slovensko', pos: 'Útočník', club: 'Chicago Blackhawks',
    retired: true, points: 1134, goals: 525, assists: 609, games: 1309, cups: 3,
    clues: [
      'Prohrál finále Stanley Cupu 2008 i 2009 — ale v roce 2010 už s Chicagem vyhrál (a pak znovu 2013 a 2015).',
      'Jeden z nejlepších obousměrných slovenských křídelníků dějin NHL.',
      'Nosil číslo 81 v dresu Blackhawks.'
    ]
  },
  {
    name: 'Mike Bossy', jersey: 22, country: 'Kanada', pos: 'Útočník', club: 'New York Islanders',
    retired: true, points: 1126, goals: 573, assists: 553, games: 752, cups: 4,
    clues: [
      'V devíti po sobě jdoucích sezónách NHL dal pokaždé alespoň 50 gólů.',
      'Kvůli zranění zad skončil už ve 30 letech, přesto pomohl ke 4 Stanley Cupům v řadě.',
      'Ostrostřelec NY Islanders s číslem 22.'
    ]
  },
  {
    name: 'Patrick Marleau', jersey: 12, country: 'Kanada', pos: 'Útočník', club: 'San Jose Sharks',
    retired: true, points: 1197, goals: 566, assists: 631, games: 1779, cups: 0,
    clues: [
      'Překonal Gordieho Howea a drží absolutní rekord NHL v počtu odehraných zápasů (1 779).',
      'V roce 2010 i 2014 vyhrál s Kanadou olympijské zlato.',
      'Ikona San Jose Sharks s číslem 12.'
    ]
  },
  {
    name: 'Peter Forsberg', jersey: 21, country: 'Švédsko', pos: 'Útočník', club: 'Colorado Avalanche',
    retired: true, points: 885, goals: 249, assists: 636, games: 708, cups: 2, nickname: 'Foppa',
    clues: [
      'Rozhodl finále OH 1994 v Lillehammeru ikonickou jednoručnou kličkou, která skončila na švédské poštovní známce.',
      'Vyhrál 2 Stanley Cupy s Coloradem i Hart Trophy (2003).',
      'Švédská hvězda s číslem 21 — „Foppa“.'
    ]
  },
  {
    name: 'Mats Sundin', jersey: 13, country: 'Švédsko', pos: 'Útočník', club: 'Toronto Maple Leafs',
    retired: true, points: 1349, goals: 564, assists: 785, games: 1346, cups: 0
  },
  {
    name: 'Pavel Bure', jersey: 10, country: 'Rusko', pos: 'Útočník', club: 'Vancouver Canucks',
    retired: true, points: 779, goals: 437, assists: 342, games: 702, cups: 0, nickname: 'Ruská raketa',
    clues: [
      'Dvakrát za sebou nastřílel 60 gólů v dresu Vancouver Canucks.',
      'Později dvakrát vyhrál Maurice Richard Trophy i za Florida Panthers.',
      'Jeden z nejrychlejších střelců 90. let s přezdívkou „Ruská raketa“.'
    ]
  },
  {
    name: 'Eric Lindros', jersey: 88, country: 'Kanada', pos: 'Útočník', club: 'Philadelphia Flyers',
    retired: true, points: 865, goals: 372, assists: 493, games: 760, cups: 0, nickname: 'The Next One'
  },
  {
    name: 'Scott Stevens', jersey: 4, country: 'Kanada', pos: 'Obránce', club: 'New Jersey Devils',
    retired: true, points: 908, goals: 196, assists: 712, games: 1635, cups: 3
  },
  {
    name: 'Paul Kariya', jersey: 9, country: 'Kanada', pos: 'Útočník', club: 'Anaheim Ducks',
    retired: true, points: 989, goals: 402, assists: 587, games: 989, cups: 0
  },
  {
    name: 'Daniel Alfredsson', jersey: 11, country: 'Švédsko', pos: 'Útočník', club: 'Ottawa Senators',
    retired: true, points: 1157, goals: 444, assists: 713, games: 1246, cups: 0
  },
  {
    name: 'Henrik Sedin', jersey: 33, country: 'Švédsko', pos: 'Útočník', club: 'Vancouver Canucks',
    retired: true, points: 1070, goals: 240, assists: 830, games: 1330, cups: 0
  },
  {
    name: 'Daniel Sedin', jersey: 22, country: 'Švédsko', pos: 'Útočník', club: 'Vancouver Canucks',
    retired: true, points: 1041, goals: 393, assists: 648, games: 1306, cups: 0
  },
  {
    name: 'Joe Thornton', jersey: 19, country: 'Kanada', pos: 'Útočník', club: 'San Jose Sharks',
    retired: true, points: 1539, goals: 430, assists: 1109, games: 1714, cups: 0, nickname: 'Jumbo Joe',
    clues: [
      'Jediný hráč NHL, který vyhrál Hart Trophy i Art Ross Trophy v sezóně, během které byl vyměněn do jiného týmu (2005/06).',
      'V kariéře nasbíral 1 109 asistencí.',
      'Vousatý obr San Jose Sharks s přezdívkou „Jumbo Joe“.'
    ]
  },
  {
    name: 'Roberto Luongo', jersey: 1, country: 'Kanada', pos: 'Brankář', club: 'Vancouver Canucks',
    retired: true, wins: 489, games: 1044, cups: 0, nickname: 'Bobby Lou'
  },
  {
    name: 'Carey Price', jersey: 31, country: 'Kanada', pos: 'Brankář', club: 'Montreal Canadiens',
    retired: true, wins: 361, games: 712, cups: 0,
    clues: [
      'V sezóně 2014/15 ovládl Hart, Vezina, Jennings i Ted Lindsay Trophy najednou.',
      'Vychytal Kanadě olympijské zlato v Soči 2014 bez inkasovaného gólu v semifinále i finále.',
      'Dlouholetá jednička Montreal Canadiens (#31).'
    ]
  },
  {
    name: 'Jonathan Toews', jersey: 19, country: 'Kanada', pos: 'Útočník', club: 'Chicago Blackhawks',
    retired: true, points: 883, goals: 372, assists: 511, games: 1067, cups: 3, nickname: 'Captain Serious'
  },
  {
    name: 'David Krejčí', jersey: 46, country: 'Česko', pos: 'Útočník', club: 'Boston Bruins',
    retired: true, points: 786, goals: 231, assists: 555, games: 1032, cups: 1, birthCity: 'Šternberk',
    clues: [
      'Dvakrát ovládl produktivitu celého play-off NHL (2011 a 2013).',
      'V základní části NHL odehrál 1 032 zápasů výhradně za Boston Bruins.',
      'Šternberský centr s číslem 46.'
    ]
  },
  {
    name: 'Jakub Voráček', jersey: 93, country: 'Česko', pos: 'Útočník', club: 'Philadelphia Flyers',
    retired: true, points: 806, goals: 223, assists: 583, games: 1058, cups: 0, birthCity: 'Kladno',
    clues: [
      'Mistr světa z roku 2010 a kapitán české reprezentace na MS 2015 v Praze.',
      'V NHL nasbíral 806 bodů hlavně v dresu Philadelphie Flyers.',
      'Kladenský odchovanec s číslem 93.'
    ]
  },
  {
    name: 'Milan Hejduk', jersey: 23, country: 'Česko', pos: 'Útočník', club: 'Colorado Avalanche',
    retired: true, points: 805, goals: 375, assists: 430, games: 1020, cups: 1, birthCity: 'Ústí nad Labem',
    clues: [
      'První Čech, který vyhrál Maurice Richard Trophy (50 gólů v sezóně 2002/03).',
      'Celou kariéru v NHL zasvětil Coloradu Avalanche a vyhrál zlato v Naganu 1998.',
      'Nosil číslo 23 a klub mu ho vyřadil pod strop haly.'
    ]
  },
  {
    name: 'Tomáš Vokoun', jersey: 29, country: 'Česko', pos: 'Brankář', club: 'Nashville Predators',
    retired: true, wins: 300, games: 700, cups: 0, birthCity: 'Karlovy Vary'
  },
  {
    name: 'Tomáš Kaberle', jersey: 15, country: 'Česko', pos: 'Obránce', club: 'Toronto Maple Leafs',
    retired: true, points: 563, goals: 87, assists: 476, games: 984, cups: 1, birthCity: 'Rakovník',
    clues: [
      'Odehrál 878 zápasů za Toronto Maple Leafs a stal se druhým nejproduktivnějším bekem klubové historie.',
      'Stanley Cup nakonec zvedl v roce 2011 s Boston Bruins.',
      'Český obránce a vynikající nahrávač s číslem 15.'
    ]
  },
  {
    name: 'Tomáš Plekanec', jersey: 14, country: 'Česko', pos: 'Útočník', club: 'Montreal Canadiens',
    retired: true, points: 608, goals: 233, assists: 375, games: 1001, cups: 0, birthCity: 'Kladno',
    clues: [
      'V NHL si připsal přesně 1 001 zápasů a téměř všechny v Montrealu Canadiens.',
      'Proslul jako bránící centr s ikonickým rolákem pod dresem.',
      'Kladenský odchovanec s číslem 14.'
    ]
  },
  {
    name: 'Robert Lang', jersey: 20, country: 'Česko', pos: 'Útočník', club: 'Washington Capitals',
    retired: true, points: 703, goals: 261, assists: 442, games: 989, cups: 0, birthCity: 'Teplice'
  },
  {
    name: 'Petr Sýkora', jersey: 17, country: 'Česko', pos: 'Útočník', club: 'New Jersey Devils',
    retired: true, points: 721, goals: 323, assists: 398, games: 1017, cups: 2, birthCity: 'Plzeň'
  },
  {
    name: 'Bobby Holík', jersey: 16, country: 'Česko', pos: 'Útočník', club: 'New Jersey Devils',
    retired: true, points: 747, goals: 326, assists: 421, games: 1314, cups: 2, birthCity: 'Jihlava'
  },
  {
    name: 'Martin Straka', jersey: 82, country: 'Česko', pos: 'Útočník', club: 'Pittsburgh Penguins',
    retired: true, points: 717, goals: 257, assists: 460, games: 954, cups: 0, birthCity: 'Plzeň'
  },
  {
    name: 'Václav Prospal', jersey: 13, country: 'Česko', pos: 'Útočník', club: 'Tampa Bay Lightning',
    retired: true, points: 765, goals: 255, assists: 510, games: 1108, cups: 0, birthCity: 'České Budějovice'
  },
  {
    name: 'Aleš Hemský', jersey: 83, country: 'Česko', pos: 'Útočník', club: 'Edmonton Oilers',
    retired: true, points: 572, goals: 174, assists: 398, games: 845, cups: 0, birthCity: 'Pardubice'
  },
  {
    name: 'Marek Židlický', jersey: 28, country: 'Česko', pos: 'Obránce', club: 'Nashville Predators',
    retired: true, points: 417, goals: 89, assists: 328, games: 836, cups: 0, birthCity: 'Most'
  },
  {
    name: 'Petr Svoboda', jersey: 23, country: 'Česko', pos: 'Obránce', club: 'Philadelphia Flyers',
    retired: true, points: 399, goals: 58, assists: 341, games: 1028, cups: 1, birthCity: 'Most',
    clues: [
      'První Čech, který odehrál v NHL přes 1 000 zápasů.',
      'V roce 1986 získal Stanley Cup s Montrealem Canadiens.',
      'Vstřelil jediný gól olympijského finále v Naganu 1998.'
    ]
  },
  {
    name: 'Vladimír Růžička', jersey: 97, country: 'Česko', pos: 'Útočník', club: 'Boston Bruins',
    retired: true, birthCity: 'Most',
    clues: [
      'Kapitán zlatého týmu z Nagana 1998 a dvojnásobný zlatý trenér z MS (2005 a 2010).',
      'V roce 1985 se stal mistrem světa v Praze.',
      'Dlouholetá trenérská ikona pražské Slavie.'
    ]
  },
  {
    name: 'Jiří Dopita', jersey: 30, country: 'Česko', pos: 'Útočník', club: 'Vsetín',
    retired: true, birthCity: 'Šumperk',
    clues: [
      'Člen zlatého týmu z Nagana 1998 a trojnásobný mistr světa (1996, 2000, 2001).',
      'V české extralize vyhrál rekordních 7 mistrovských titulů (hlavně se Vsetínem).',
      'Urostlý centr přezdívaný „Dopi“.'
    ]
  },
  {
    name: 'Martin Ručinský', jersey: 26, country: 'Česko', pos: 'Útočník', club: 'Montreal Canadiens',
    retired: true, points: 612, goals: 241, assists: 371, games: 961, cups: 0, birthCity: 'Most'
  },
  {
    name: 'Robert Reichel', jersey: 21, country: 'Česko', pos: 'Útočník', club: 'Calgary Flames',
    retired: true, points: 630, goals: 252, assists: 378, games: 830, cups: 0, birthCity: 'Litvínov',
    clues: [
      'Trojnásobný mistr světa a kapitán zlatých hochů z MS 1996, 2000 i 2001.',
      'Proměnil rozhodující samostatný nájezd proti Kanadě v semifinále Nagana 1998.',
      'Litvínovský centr s číslem 21.'
    ]
  },
  {
    name: 'Jarome Iginla', jersey: 12, country: 'Kanada', pos: 'Útočník', club: 'Calgary Flames',
    retired: true, points: 1300, goals: 625, assists: 675, games: 1554, cups: 0,
    clues: [
      'Přihrál Sidneymu Crosbymu na zlatý gól v prodloužení finále olympiády 2010.',
      'Historicky nejlepší střelec i nejproduktivnější hráč Calgary Flames.',
      'Nosil číslo 12 a v NHL dal přesně 625 gólů.'
    ]
  },
  {
    name: 'Scott Niedermayer', jersey: 27, country: 'Kanada', pos: 'Obránce', club: 'New Jersey Devils',
    retired: true, points: 740, goals: 172, assists: 568, games: 1263, cups: 4
  },
  {
    name: 'Chris Pronger', jersey: 44, country: 'Kanada', pos: 'Obránce', club: 'St. Louis Blues',
    retired: true, points: 698, goals: 157, assists: 541, games: 1167, cups: 1
  },
  {
    name: 'Brett Hull', jersey: 16, country: 'USA', pos: 'Útočník', club: 'St. Louis Blues',
    retired: true, points: 1391, goals: 741, assists: 650, games: 1269, cups: 2, nickname: 'Golden Brett'
  },
  {
    name: 'Mike Modano', jersey: 9, country: 'USA', pos: 'Útočník', club: 'Dallas Stars',
    retired: true, points: 1374, goals: 561, assists: 813, games: 1499, cups: 1
  },
  // Active stars (NO live career totals — only stable jersey, club, country, draft, nicknames, clues!)
  {
    name: 'Sidney Crosby', jersey: 87, country: 'Kanada', pos: 'Útočník', club: 'Pittsburgh Penguins',
    retired: false, draftYear: 2005, draftPick: 1, nickname: 'Sid the Kid',
    clues: [
      'Narodil se 7. 8. 1987 a podle toho si vybral číslo 87.',
      'Jako nejmladší kapitán v historii zvedl Stanley Cup (2009) a přidal další dva.',
      'Celou kariéru v NHL hraje za Pittsburgh Penguins.'
    ]
  },
  {
    name: 'Connor McDavid', jersey: 97, country: 'Kanada', pos: 'Útočník', club: 'Edmonton Oilers',
    retired: false, draftYear: 2015, draftPick: 1,
    clues: [
      'V sezóně 2022/23 nasbíral 153 bodů a o rok později překonal Gretzkyho rekord v asistencích v jednom play-off (34).',
      'Vyhrál Conn Smythe Trophy 2024 i přes porážku svého týmu ve finále.',
      'Kapitán Edmontonu Oilers s číslem 97.'
    ]
  },
  {
    name: 'Alex Ovečkin', jersey: 8, country: 'Rusko', pos: 'Útočník', club: 'Washington Capitals',
    retired: false, draftYear: 2004, draftPick: 1, nickname: 'The Great Eight',
    clues: [
      'Vyhrál rekordních 9 Maurice Richard Trophy pro nejlepšího střelce NHL.',
      'V roce 2018 dovedl Washington k prvnímu Stanley Cupu a bral Conn Smythe Trophy.',
      'Proslul dělovkou z levého kruhu v dresu Capitals (#8).'
    ]
  },
  {
    name: 'David Pastrňák', jersey: 88, country: 'Česko', pos: 'Útočník', club: 'Boston Bruins',
    retired: false, draftYear: 2014, draftPick: 25, birthCity: 'Havířov', nickname: 'Pasta',
    clues: [
      'Draftován z 25. místa v roce 2014 ze švédského Södertälje.',
      'V sezóně 2022/23 nastřílel 61 gólů v základní části NHL.',
      'Vstřelil vítězný gól finále MS 2024 v Praze.'
    ]
  },
  {
    name: 'Nathan MacKinnon', jersey: 29, country: 'Kanada', pos: 'Útočník', club: 'Colorado Avalanche',
    retired: false, draftYear: 2013, draftPick: 1,
    clues: [
      'Vyrůstal ve stejném malém městě Cole Harbour jako Sidney Crosby.',
      'V sezóně 2023/24 získal Hart Trophy i Ted Lindsay Award za 140 bodů.',
      'Výbušný centr Colorada Avalanche s číslem 29.'
    ]
  },
  {
    name: 'Cale Makar', jersey: 8, country: 'Kanada', pos: 'Obránce', club: 'Colorado Avalanche',
    retired: false, draftYear: 2017, draftPick: 4,
    clues: [
      'V roce 2020 získal Calder Trophy a v roce 2022 Norris Trophy, Conn Smythe i Stanley Cup.',
      'Draftován jako celková 4. volba v roce 2017.',
      'Ofenzivní bek Colorada Avalanche s číslem 8.'
    ]
  },
  {
    name: 'Auston Matthews', jersey: 34, country: 'USA', pos: 'Útočník', club: 'Toronto Maple Leafs',
    retired: false, draftYear: 2016, draftPick: 1,
    clues: [
      'V prvním zápase v NHL dal jako jediný hráč moderní éry 4 góly.',
      'V sezóně 2023/24 nastřílel 69 gólů v základní části NHL.',
      'Střelec a kapitán Toronto Maple Leafs (#34).'
    ]
  },
  {
    name: 'Leon Draisaitl', jersey: 29, country: 'Německo', pos: 'Útočník', club: 'Edmonton Oilers',
    retired: false, draftYear: 2014, draftPick: 3,
    clues: [
      'V sezóně 2019/20 jako první Němec v dějinách vyhrál Hart Trophy i Art Ross Trophy.',
      'Draftován jako celková trojka v roce 2014.',
      'Spoluhráč Connora McDavida v Edmontonu (#29).'
    ]
  },
  {
    name: 'Nikita Kučerov', jersey: 86, country: 'Rusko', pos: 'Útočník', club: 'Tampa Bay Lightning',
    retired: false, draftYear: 2011, draftPick: 58,
    clues: [
      'V sezóně 2023/24 se stal prvním křídelníkem historie NHL se 100 asistencemi za sezónu.',
      'Vyhrál 2 Stanley Cupy (2020, 2021) i dvě Art Ross Trophy.',
      'Hvězdný pravý křídelník Tampy Bay (#86).'
    ]
  },
  {
    name: 'Connor Bedard', jersey: 98, country: 'Kanada', pos: 'Útočník', club: 'Chicago Blackhawks',
    retired: false, draftYear: 2023, draftPick: 1,
    clues: [
      'Jednička draftu 2023, kterou si vybralo Chicago Blackhawks.',
      'V sezóně 2023/24 ovládl Calder Trophy pro nejlepšího nováčka NHL.',
      'Nosí číslo 98 a má pověst generačního střelce.'
    ]
  },
  {
    name: 'Victor Hedman', jersey: 77, country: 'Švédsko', pos: 'Obránce', club: 'Tampa Bay Lightning',
    retired: false, draftYear: 2009, draftPick: 2,
    clues: [
      'Dvojka draftu 2009 měřící bezmála dva metry.',
      'V roce 2020 získal Conn Smythe Trophy pro MVP play-off NHL.',
      'Švédský pilíř obrany Tampy Bay (#77).'
    ]
  },
  {
    name: 'Andrej Vasilevskij', jersey: 88, country: 'Rusko', pos: 'Brankář', club: 'Tampa Bay Lightning',
    retired: false, draftYear: 2012, draftPick: 19,
    clues: [
      'Získal Vezina Trophy 2019 a Conn Smythe Trophy 2021.',
      'V letech 2020 a 2021 vychytal oba Stanley Cupy pro Tampu Bay.',
      'Brankář přezdívaný „Big Cat“ s číslem 88.'
    ]
  },
  {
    name: 'Martin Nečas', jersey: 88, country: 'Česko', pos: 'Útočník', club: 'Carolina Hurricanes',
    retired: false, draftYear: 2017, draftPick: 12, birthCity: 'Nové Město na Moravě',
    clues: [
      'Draftován z 12. místa v roce 2017 do Caroliny Hurricanes.',
      'Zazářil jako rychlostní motor českého týmu na zlatém MS 2024 v Praze.',
      'Odchovanec brněnské Komety přezdívaný „Neči“.'
    ]
  },
  {
    name: 'Lukáš Dostál', jersey: 1, country: 'Česko', pos: 'Brankář', club: 'Anaheim Ducks',
    retired: false, draftYear: 2018, draftPick: 85, birthCity: 'Brno',
    clues: [
      'Před odchodem do zámoří chytal za Kometu Brno a finský Ilves Tampere.',
      'Vychytal čisté konto ve finále MS 2024 proti Švýcarsku.',
      'Brankář Anaheimu Ducks vyhlášený nejlepším gólmanem MS 2024.'
    ]
  },
  {
    name: 'Tomáš Hertl', jersey: 48, country: 'Česko', pos: 'Útočník', club: 'Vegas Golden Knights',
    retired: false, draftYear: 2012, draftPick: 17, birthCity: 'Praha',
    clues: [
      'Ve svém čtvrtém utkání NHL nastřílel Rangers 4 góly včetně prohazovačky mezi nohama.',
      'Po letech v San Jose zamířil v roce 2024 do Vegas Golden Knights.',
      'Autor kultovní hlášky „Fun must be always!“ (#48).'
    ]
  },
  {
    name: 'Roman Červenka', jersey: 10, country: 'Česko', pos: 'Útočník', club: 'Pardubice',
    retired: false, birthCity: 'Praha',
    clues: [
      'Dvojnásobný mistr světa (2010 a 2024) a vítěz Zlaté hokejky.',
      'Dlouhé roky zářil ve švýcarském Rapperswilu a pak zamířil do Pardubic.',
      'Kapitán zlatého českého týmu z Prahy 2024 (#10).'
    ]
  },
  {
    name: 'Ondřej Palát', jersey: 18, country: 'Česko', pos: 'Útočník', club: 'New Jersey Devils',
    retired: false, draftYear: 2011, draftPick: 208, birthCity: 'Frýdek-Místek',
    clues: [
      'Vybrán až v 7. kole draftu 2011 jako 208. hráč.',
      'S Tampou Bay vyhrál dva Stanley Cupy po sobě (2020 a 2021) a pak podepsal s Devils.',
      'Získal i zlato na domácím MS 2024 (#18).'
    ]
  },
  {
    name: 'Radko Gudas', jersey: 7, country: 'Česko', pos: 'Obránce', club: 'Anaheim Ducks',
    retired: false, draftYear: 2010, draftPick: 66, birthCity: 'Kladno', nickname: 'Řezník',
    clues: [
      'Proslul nejtvrdšími čistými hity v NHL i obrovským plnovousem.',
      'S Floridou si zahrál finále Stanley Cupu 2023 a s Českem vyhrál MS 2024.',
      'V roce 2024 se stal kapitánem Anaheim Ducks.'
    ]
  },
  {
    name: 'Filip Hronek', jersey: 17, country: 'Česko', pos: 'Obránce', club: 'Vancouver Canucks',
    retired: false, draftYear: 2016, draftPick: 53, birthCity: 'Hradec Králové'
  },
  {
    name: 'Pavel Zacha', jersey: 18, country: 'Česko', pos: 'Útočník', club: 'Boston Bruins',
    retired: false, draftYear: 2015, draftPick: 6, birthCity: 'Brno'
  },
  {
    name: 'David Kämpf', jersey: 64, country: 'Česko', pos: 'Útočník', club: 'Toronto Maple Leafs',
    retired: false, birthCity: 'Jirkov'
  },
  {
    name: 'Karel Vejmelka', jersey: 70, country: 'Česko', pos: 'Brankář', club: 'Utah Hockey Club',
    retired: false, draftYear: 2015, draftPick: 145, birthCity: 'Třebíč'
  },
  {
    name: 'Petr Mrázek', jersey: 34, country: 'Česko', pos: 'Brankář', club: 'Chicago Blackhawks',
    retired: false, draftYear: 2010, draftPick: 141, birthCity: 'Ostrava'
  },
  {
    name: 'Filip Chytil', jersey: 72, country: 'Česko', pos: 'Útočník', club: 'New York Rangers',
    retired: false, draftYear: 2017, draftPick: 21, birthCity: 'Kroměříž'
  },
  {
    name: 'Martin Kaut', jersey: 61, country: 'Česko', pos: 'Útočník', club: 'Pardubice',
    retired: false, draftYear: 2018, draftPick: 16, birthCity: 'Brno'
  },
  {
    name: 'Lukáš Sedlák', jersey: 23, country: 'Česko', pos: 'Útočník', club: 'Pardubice',
    retired: false, birthCity: 'České Budějovice'
  },
  {
    name: 'Ondřej Kaše', jersey: 73, country: 'Česko', pos: 'Útočník', club: 'Litvínov',
    retired: false, birthCity: 'Kadaň'
  },
  {
    name: 'Jakub Flek', jersey: 9, country: 'Česko', pos: 'Útočník', club: 'Kometa Brno',
    retired: false, birthCity: 'Mariánské Lázně'
  },
  {
    name: 'Martin Růžička', jersey: 27, country: 'Česko', pos: 'Útočník', club: 'Třinec',
    retired: false, birthCity: 'Beroun'
  },
  {
    name: 'Roman Will', jersey: 22, country: 'Česko', pos: 'Brankář', club: 'Pardubice',
    retired: false, birthCity: 'Plzeň'
  },
  {
    name: 'Alexandr Barkov', jersey: 16, country: 'Finsko', pos: 'Útočník', club: 'Florida Panthers',
    retired: false, draftYear: 2013, draftPick: 2,
    clues: [
      'První finský kapitán v dějinách NHL, který zvedl Stanley Cup (2024).',
      'Dvojnásobný vítěz Selke Trophy pro nejlépe bránícího útočníka.',
      'Kapitán Floridy Panthers s číslem 16.'
    ]
  },
  {
    name: 'Matthew Tkachuk', jersey: 19, country: 'USA', pos: 'Útočník', club: 'Florida Panthers',
    retired: false, draftYear: 2016, draftPick: 6
  },
  {
    name: 'Quinn Hughes', jersey: 43, country: 'USA', pos: 'Obránce', club: 'Vancouver Canucks',
    retired: false, draftYear: 2018, draftPick: 7
  },
  {
    name: 'Patrick Kane', jersey: 88, country: 'USA', pos: 'Útočník', club: 'Chicago Blackhawks',
    retired: false, draftYear: 2007, draftPick: 1, nickname: 'Showtime',
    clues: [
      'První Američan v historii NHL, který vyhrál Hart Trophy i Art Ross Trophy (2016).',
      'S Chicagem vyhrál 3 Stanley Cupy a v roce 2013 bral Conn Smythe Trophy.',
      'Jednička draftu 2007 s číslem 88 a přezdívkou „Showtime“.'
    ]
  },
  {
    name: 'Erik Karlsson', jersey: 65, country: 'Švédsko', pos: 'Obránce', club: 'Pittsburgh Penguins',
    retired: false, draftYear: 2008, draftPick: 15
  },
  {
    name: 'Anže Kopitar', jersey: 11, country: 'Slovinsko', pos: 'Útočník', club: 'Los Angeles Kings',
    retired: false, draftYear: 2005, draftPick: 11
  },
  {
    name: 'Steven Stamkos', jersey: 91, country: 'Kanada', pos: 'Útočník', club: 'Tampa Bay Lightning',
    retired: false, draftYear: 2008, draftPick: 1
  },
  {
    name: 'Marc-André Fleury', jersey: 29, country: 'Kanada', pos: 'Brankář', club: 'Pittsburgh Penguins',
    retired: false, draftYear: 2003, draftPick: 1, nickname: 'Flower',
    clues: [
      'Jediný brankář draftovaný jako celková jednička po roce 2000.',
      'S Pittsburghem vyhrál 3 Stanley Cupy a v roce 2021 získal Vezina Trophy za Vegas.',
      'Věčně vysmátý gólman s přezdívkou „Flower“.'
    ]
  }
];

export const NHL_TROPHIES = [
  // Hart Memorial Trophy (MVP)
  { year: 2006, trophy: 'Hart Trophy (MVP)', winner: 'Joe Thornton' },
  { year: 2007, trophy: 'Hart Trophy (MVP)', winner: 'Sidney Crosby' },
  { year: 2008, trophy: 'Hart Trophy (MVP)', winner: 'Alex Ovečkin' },
  { year: 2009, trophy: 'Hart Trophy (MVP)', winner: 'Alex Ovečkin' },
  { year: 2010, trophy: 'Hart Trophy (MVP)', winner: 'Henrik Sedin' },
  { year: 2011, trophy: 'Hart Trophy (MVP)', winner: 'Corey Perry' },
  { year: 2012, trophy: 'Hart Trophy (MVP)', winner: 'Evgeni Malkin' },
  { year: 2013, trophy: 'Hart Trophy (MVP)', winner: 'Alex Ovečkin' },
  { year: 2014, trophy: 'Hart Trophy (MVP)', winner: 'Sidney Crosby' },
  { year: 2015, trophy: 'Hart Trophy (MVP)', winner: 'Carey Price' },
  { year: 2016, trophy: 'Hart Trophy (MVP)', winner: 'Patrick Kane' },
  { year: 2017, trophy: 'Hart Trophy (MVP)', winner: 'Connor McDavid' },
  { year: 2018, trophy: 'Hart Trophy (MVP)', winner: 'Taylor Hall' },
  { year: 2019, trophy: 'Hart Trophy (MVP)', winner: 'Nikita Kučerov' },
  { year: 2020, trophy: 'Hart Trophy (MVP)', winner: 'Leon Draisaitl' },
  { year: 2021, trophy: 'Hart Trophy (MVP)', winner: 'Connor McDavid' },
  { year: 2022, trophy: 'Hart Trophy (MVP)', winner: 'Auston Matthews' },
  { year: 2023, trophy: 'Hart Trophy (MVP)', winner: 'Connor McDavid' },
  { year: 2024, trophy: 'Hart Trophy (MVP)', winner: 'Nathan MacKinnon' },

  // Art Ross Trophy (Points)
  { year: 2006, trophy: 'Art Ross Trophy (bodování)', winner: 'Joe Thornton' },
  { year: 2007, trophy: 'Art Ross Trophy (bodování)', winner: 'Sidney Crosby' },
  { year: 2008, trophy: 'Art Ross Trophy (bodování)', winner: 'Alex Ovečkin' },
  { year: 2009, trophy: 'Art Ross Trophy (bodování)', winner: 'Evgeni Malkin' },
  { year: 2010, trophy: 'Art Ross Trophy (bodování)', winner: 'Henrik Sedin' },
  { year: 2011, trophy: 'Art Ross Trophy (bodování)', winner: 'Daniel Sedin' },
  { year: 2012, trophy: 'Art Ross Trophy (bodování)', winner: 'Evgeni Malkin' },
  { year: 2013, trophy: 'Art Ross Trophy (bodování)', winner: 'Martin St. Louis' },
  { year: 2014, trophy: 'Art Ross Trophy (bodování)', winner: 'Sidney Crosby' },
  { year: 2015, trophy: 'Art Ross Trophy (bodování)', winner: 'Jamie Benn' },
  { year: 2016, trophy: 'Art Ross Trophy (bodování)', winner: 'Patrick Kane' },
  { year: 2017, trophy: 'Art Ross Trophy (bodování)', winner: 'Connor McDavid' },
  { year: 2018, trophy: 'Art Ross Trophy (bodování)', winner: 'Connor McDavid' },
  { year: 2019, trophy: 'Art Ross Trophy (bodování)', winner: 'Nikita Kučerov' },
  { year: 2020, trophy: 'Art Ross Trophy (bodování)', winner: 'Leon Draisaitl' },
  { year: 2021, trophy: 'Art Ross Trophy (bodování)', winner: 'Connor McDavid' },
  { year: 2022, trophy: 'Art Ross Trophy (bodování)', winner: 'Connor McDavid' },
  { year: 2023, trophy: 'Art Ross Trophy (bodování)', winner: 'Connor McDavid' },
  { year: 2024, trophy: 'Art Ross Trophy (bodování)', winner: 'Nikita Kučerov' },

  // Vezina Trophy (Best Goalie)
  { year: 2006, trophy: 'Vezina Trophy (brankář)', winner: 'Miikka Kiprusoff' },
  { year: 2007, trophy: 'Vezina Trophy (brankář)', winner: 'Martin Brodeur' },
  { year: 2008, trophy: 'Vezina Trophy (brankář)', winner: 'Martin Brodeur' },
  { year: 2009, trophy: 'Vezina Trophy (brankář)', winner: 'Tim Thomas' },
  { year: 2010, trophy: 'Vezina Trophy (brankář)', winner: 'Ryan Miller' },
  { year: 2011, trophy: 'Vezina Trophy (brankář)', winner: 'Tim Thomas' },
  { year: 2012, trophy: 'Vezina Trophy (brankář)', winner: 'Henrik Lundqvist' },
  { year: 2013, trophy: 'Vezina Trophy (brankář)', winner: 'Sergej Bobrovskij' },
  { year: 2014, trophy: 'Vezina Trophy (brankář)', winner: 'Tuukka Rask' },
  { year: 2015, trophy: 'Vezina Trophy (brankář)', winner: 'Carey Price' },
  { year: 2016, trophy: 'Vezina Trophy (brankář)', winner: 'Braden Holtby' },
  { year: 2017, trophy: 'Vezina Trophy (brankář)', winner: 'Sergej Bobrovskij' },
  { year: 2018, trophy: 'Vezina Trophy (brankář)', winner: 'Pekka Rinne' },
  { year: 2019, trophy: 'Vezina Trophy (brankář)', winner: 'Andrej Vasilevskij' },
  { year: 2020, trophy: 'Vezina Trophy (brankář)', winner: 'Connor Hellebuyck' },
  { year: 2021, trophy: 'Vezina Trophy (brankář)', winner: 'Marc-André Fleury' },
  { year: 2022, trophy: 'Vezina Trophy (brankář)', winner: 'Igor Šesťorkin' },
  { year: 2023, trophy: 'Vezina Trophy (brankář)', winner: 'Linus Ullmark' },
  { year: 2024, trophy: 'Vezina Trophy (brankář)', winner: 'Connor Hellebuyck' },

  // Norris Trophy (Best Defenseman)
  { year: 2006, trophy: 'Norris Trophy (obránce)', winner: 'Nicklas Lidström' },
  { year: 2007, trophy: 'Norris Trophy (obránce)', winner: 'Nicklas Lidström' },
  { year: 2008, trophy: 'Norris Trophy (obránce)', winner: 'Nicklas Lidström' },
  { year: 2009, trophy: 'Norris Trophy (obránce)', winner: 'Zdeno Chára' },
  { year: 2010, trophy: 'Norris Trophy (obránce)', winner: 'Duncan Keith' },
  { year: 2011, trophy: 'Norris Trophy (obránce)', winner: 'Nicklas Lidström' },
  { year: 2012, trophy: 'Norris Trophy (obránce)', winner: 'Erik Karlsson' },
  { year: 2013, trophy: 'Norris Trophy (obránce)', winner: 'P. K. Subban' },
  { year: 2014, trophy: 'Norris Trophy (obránce)', winner: 'Duncan Keith' },
  { year: 2015, trophy: 'Norris Trophy (obránce)', winner: 'Erik Karlsson' },
  { year: 2016, trophy: 'Norris Trophy (obránce)', winner: 'Drew Doughty' },
  { year: 2017, trophy: 'Norris Trophy (obránce)', winner: 'Brent Burns' },
  { year: 2018, trophy: 'Norris Trophy (obránce)', winner: 'Victor Hedman' },
  { year: 2019, trophy: 'Norris Trophy (obránce)', winner: 'Mark Giordano' },
  { year: 2020, trophy: 'Norris Trophy (obránce)', winner: 'Roman Josi' },
  { year: 2021, trophy: 'Norris Trophy (obránce)', winner: 'Adam Fox' },
  { year: 2022, trophy: 'Norris Trophy (obránce)', winner: 'Cale Makar' },
  { year: 2023, trophy: 'Norris Trophy (obránce)', winner: 'Erik Karlsson' },
  { year: 2024, trophy: 'Norris Trophy (obránce)', winner: 'Quinn Hughes' },

  // Calder Trophy (Rookie)
  { year: 2006, trophy: 'Calder Trophy (nováček)', winner: 'Alex Ovečkin' },
  { year: 2007, trophy: 'Calder Trophy (nováček)', winner: 'Evgeni Malkin' },
  { year: 2008, trophy: 'Calder Trophy (nováček)', winner: 'Patrick Kane' },
  { year: 2009, trophy: 'Calder Trophy (nováček)', winner: 'Steve Mason' },
  { year: 2010, trophy: 'Calder Trophy (nováček)', winner: 'Tyler Myers' },
  { year: 2011, trophy: 'Calder Trophy (nováček)', winner: 'Jeff Skinner' },
  { year: 2012, trophy: 'Calder Trophy (nováček)', winner: 'Gabriel Landeskog' },
  { year: 2013, trophy: 'Calder Trophy (nováček)', winner: 'Jonathan Huberdeau' },
  { year: 2014, trophy: 'Calder Trophy (nováček)', winner: 'Nathan MacKinnon' },
  { year: 2015, trophy: 'Calder Trophy (nováček)', winner: 'Aaron Ekblad' },
  { year: 2016, trophy: 'Calder Trophy (nováček)', winner: 'Artěmij Panarin' },
  { year: 2017, trophy: 'Calder Trophy (nováček)', winner: 'Auston Matthews' },
  { year: 2018, trophy: 'Calder Trophy (nováček)', winner: 'Mathew Barzal' },
  { year: 2019, trophy: 'Calder Trophy (nováček)', winner: 'Elias Pettersson' },
  { year: 2020, trophy: 'Calder Trophy (nováček)', winner: 'Cale Makar' },
  { year: 2021, trophy: 'Calder Trophy (nováček)', winner: 'Kirill Kaprizov' },
  { year: 2022, trophy: 'Calder Trophy (nováček)', winner: 'Moritz Seider' },
  { year: 2023, trophy: 'Calder Trophy (nováček)', winner: 'Matty Beniers' },
  { year: 2024, trophy: 'Calder Trophy (nováček)', winner: 'Connor Bedard' },

  // Maurice Richard Trophy (Goals — clean solo winners)
  { year: 2006, trophy: 'Maurice Richard Trophy (góly)', winner: 'Jonathan Cheechoo' },
  { year: 2007, trophy: 'Maurice Richard Trophy (góly)', winner: 'Vincent Lecavalier' },
  { year: 2008, trophy: 'Maurice Richard Trophy (góly)', winner: 'Alex Ovečkin' },
  { year: 2009, trophy: 'Maurice Richard Trophy (góly)', winner: 'Alex Ovečkin' },
  { year: 2011, trophy: 'Maurice Richard Trophy (góly)', winner: 'Corey Perry' },
  { year: 2012, trophy: 'Maurice Richard Trophy (góly)', winner: 'Steven Stamkos' },
  { year: 2013, trophy: 'Maurice Richard Trophy (góly)', winner: 'Alex Ovečkin' },
  { year: 2014, trophy: 'Maurice Richard Trophy (góly)', winner: 'Alex Ovečkin' },
  { year: 2015, trophy: 'Maurice Richard Trophy (góly)', winner: 'Alex Ovečkin' },
  { year: 2016, trophy: 'Maurice Richard Trophy (góly)', winner: 'Alex Ovečkin' },
  { year: 2017, trophy: 'Maurice Richard Trophy (góly)', winner: 'Sidney Crosby' },
  { year: 2018, trophy: 'Maurice Richard Trophy (góly)', winner: 'Alex Ovečkin' },
  { year: 2019, trophy: 'Maurice Richard Trophy (góly)', winner: 'Alex Ovečkin' },
  { year: 2021, trophy: 'Maurice Richard Trophy (góly)', winner: 'Auston Matthews' },
  { year: 2022, trophy: 'Maurice Richard Trophy (góly)', winner: 'Auston Matthews' },
  { year: 2023, trophy: 'Maurice Richard Trophy (góly)', winner: 'Connor McDavid' },
  { year: 2024, trophy: 'Maurice Richard Trophy (góly)', winner: 'Auston Matthews' },

  // Selke Trophy (Best Defensive Forward)
  { year: 2008, trophy: 'Selke Trophy (bránící útočník)', winner: 'Pavel Dacjuk' },
  { year: 2009, trophy: 'Selke Trophy (bránící útočník)', winner: 'Pavel Dacjuk' },
  { year: 2010, trophy: 'Selke Trophy (bránící útočník)', winner: 'Pavel Dacjuk' },
  { year: 2012, trophy: 'Selke Trophy (bránící útočník)', winner: 'Patrice Bergeron' },
  { year: 2013, trophy: 'Selke Trophy (bránící útočník)', winner: 'Jonathan Toews' },
  { year: 2014, trophy: 'Selke Trophy (bránící útočník)', winner: 'Patrice Bergeron' },
  { year: 2015, trophy: 'Selke Trophy (bránící útočník)', winner: 'Patrice Bergeron' },
  { year: 2016, trophy: 'Selke Trophy (bránící útočník)', winner: 'Anže Kopitar' },
  { year: 2017, trophy: 'Selke Trophy (bránící útočník)', winner: 'Patrice Bergeron' },
  { year: 2018, trophy: 'Selke Trophy (bránící útočník)', winner: 'Anže Kopitar' },
  { year: 2019, trophy: 'Selke Trophy (bránící útočník)', winner: "Ryan O'Reilly" },
  { year: 2020, trophy: 'Selke Trophy (bránící útočník)', winner: 'Sean Couturier' },
  { year: 2021, trophy: 'Selke Trophy (bránící útočník)', winner: 'Alexandr Barkov' },
  { year: 2022, trophy: 'Selke Trophy (bránící útočník)', winner: 'Patrice Bergeron' },
  { year: 2023, trophy: 'Selke Trophy (bránící útočník)', winner: 'Patrice Bergeron' },
  { year: 2024, trophy: 'Selke Trophy (bránící útočník)', winner: 'Alexandr Barkov' }
];
