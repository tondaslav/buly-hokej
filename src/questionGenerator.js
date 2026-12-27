import {
  EXTRALIGA_FINALS,
  EXTRALIGA_TEAMS,
  HOCKEY_PLAYERS,
  IIHF_TOURNAMENTS,
  NHL_TEAMS,
  NHL_TROPHIES,
  STANLEY_CUP_FINALS
} from './data/hockeyData.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(correct, pool, rng, count = 4) {
  const cleanCorrect = String(correct).trim();
  const candidates = [];
  const seen = new Set([cleanCorrect.toLowerCase()]);
  for (const item of pool) {
    const s = String(item).trim();
    if (!s || seen.has(s.toLowerCase())) continue;
    seen.add(s.toLowerCase());
    candidates.push(s);
  }
  if (candidates.length < count - 1) return null;
  const picks = seededShuffle(candidates, rng).slice(0, count - 1);
  const options = seededShuffle([cleanCorrect, ...picks], rng);
  return { options, correctIndex: options.indexOf(cleanCorrect) };
}

function yearDistractors(year, rng, min = 1917, max = 2024) {
  const out = new Set();
  const offsets = [-7, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 7];
  for (const d of seededShuffle(offsets, rng)) {
    const y = year + d;
    if (y >= min && y <= max && y !== year) out.add(String(y));
    if (out.size >= 8) break;
  }
  return [...out];
}

function numberDistractors(num, rng, deltas = [-15, -10, -7, -4, -2, -1, 1, 2, 4, 7, 10, 15], floor = 0) {
  const out = new Set();
  for (const d of seededShuffle(deltas, rng)) {
    const n = num + d;
    if (n >= floor && n !== num) out.add(String(n));
    if (out.size >= 8) break;
  }
  return [...out];
}

export function generateStructuredQuestions() {
  const rng = mulberry32(2026068);
  const list = [];
  const seenPrompts = new Set();
  let seq = 1;

  const pushQ = (q) => {
    const base = q.type === 'whois' && Array.isArray(q.clues)
      ? `whois:${q.clues.join('|')}`
      : q.prompt;
    const norm = base.toLowerCase().replace(/\s+/g, ' ').trim();
    if (seenPrompts.has(norm)) return;
    seenPrompts.add(norm);
    list.push({ id: `gen-${seq++}`, ...q });
  };

  const allTeamNames = NHL_TEAMS.map((t) => t.name);
  const allCities = NHL_TEAMS.map((t) => t.city);
  const allArenas = NHL_TEAMS.filter((t) => t.arena).map((t) => t.arena);
  const allDivisions = ['Atlantická', 'Metropolitní', 'Centrální', 'Pacifická'];

  // -----------------------------------------------------------------------
  // 1. NHL TEAMS (~170 questions)
  // -----------------------------------------------------------------------
  for (const t of NHL_TEAMS) {
    // City -> Team
    const cityOpt = buildOptions(t.name, allTeamNames, rng);
    if (cityOpt) {
      pushQ({
        type: 'quiz', category: 'nhl',
        prompt: `Který klub NHL sídlí ve městě ${t.city}?`,
        ...cityOpt,
        fact: `${t.name} hrají v ${t.division === 'Atlantická' ? 'Atlantické' : t.division === 'Metropolitní' ? 'Metropolitní' : t.division === 'Centrální' ? 'Centrální' : 'Pacifické'} divizi (${t.conference} konference).`
      });
    }

    // Team -> Division
    const divOpt = buildOptions(t.division, allDivisions, rng);
    if (divOpt) {
      pushQ({
        type: 'quiz', category: 'nhl',
        prompt: `Do které divize NHL patří ${t.name}?`,
        ...divOpt,
        fact: `${t.name} spadají do divize: ${t.division} (${t.conference} konference).`
      });
    }

    // Team -> Arena (iconic only)
    if (t.arena) {
      const arenaOpt = buildOptions(t.arena, allArenas, rng);
      if (arenaOpt) {
        pushQ({
          type: 'quiz', category: 'nhl',
          prompt: `Jak se jmenuje domácí hala týmu ${t.name}?`,
          ...arenaOpt,
          fact: `Domácím stánkem ${t.name} je ${t.arena} (${t.city}).`
        });
      }
      const revArena = buildOptions(t.name, allTeamNames, rng);
      if (revArena) {
        pushQ({
          type: 'quiz', category: 'nhl',
          prompt: `Ve které hale hraje své domácí zápasy NHL tento klub? (${t.arena})`,
          ...revArena,
          fact: `${t.arena} v ${t.city} je domovem ${t.name}.`
        });
      }
    }

    // Founding year (skip duplicate 1967 ambiguity — use estimate for teams!)
    if (t.founded < 2024) {
      const fOpts = buildOptions(String(t.founded), yearDistractors(t.founded, rng, 1917, 2023), rng);
      if (fOpts) {
        pushQ({
          type: 'quiz', category: 'nhl',
          prompt: `V jakém roce vstoupili do NHL ${t.name}?`,
          ...fOpts,
          fact: `${t.name} vstoupili do NHL v roce ${t.founded}${t.cups > 0 ? ` a vyhráli ${t.cups}× Stanley Cup.` : '.'}`
        });
      }
      pushQ({
        type: 'estimate', category: 'nhl',
        prompt: `Tipni rok vstupu/založení klubu ${t.name} v NHL:`,
        answer: t.founded, unit: 'rok',
        min: Math.max(1917, t.founded - 18),
        max: Math.min(2024, t.founded + 18),
        step: 1,
        fact: `${t.name} působí v NHL od roku ${t.founded}.`
      });
    }

    // Last Stanley Cup year
    if (t.lastCup) {
      const lcOpts = buildOptions(String(t.lastCup), yearDistractors(t.lastCup, rng, 1965, 2024), rng);
      if (lcOpts) {
        pushQ({
          type: 'quiz', category: 'nhl',
          prompt: `Kdy ${t.name} naposledy (do roku 2024) vyhráli Stanley Cup?`,
          ...lcOpts,
          fact: `${t.name} naposledy zvedli Stanley Cup v roce ${t.lastCup} (celkem ${t.cups}×).`
        });
      }
    }

    // Cup counts for winners
    if (t.cups >= 2) {
      const cOpts = buildOptions(String(t.cups), numberDistractors(t.cups, rng, [-3, -2, -1, 1, 2, 3, 4], 1), rng);
      if (cOpts) {
        pushQ({
          type: 'quiz', category: 'nhl',
          prompt: `Kolik Stanley Cupů vyhráli ${t.name} celkem (do roku 2024)?`,
          ...cOpts,
          fact: `${t.name} mají na kontě ${t.cups} Stanley Cupů (naposledy ${t.lastCup}).`
        });
      }
    }
  }

  // City match reverse (for non-trivial cities)
  for (const t of NHL_TEAMS.filter((x) => !x.name.toLowerCase().includes(x.city.toLowerCase()))) {
    const revCity = buildOptions(t.city, allCities, rng);
    if (revCity) {
      pushQ({
        type: 'quiz', category: 'nhl',
        prompt: `Ve kterém městě mají základnu ${t.name}?`,
        ...revCity,
        fact: `${t.name} sídlí ve městě ${t.city} (${t.country}).`
      });
    }
  }

  // -----------------------------------------------------------------------
  // 2. STANLEY CUP FINALS 1970–2024 (~162 questions)
  // -----------------------------------------------------------------------
  const cupWinnersPool = [...new Set([...STANLEY_CUP_FINALS.map((f) => f.winner), ...STANLEY_CUP_FINALS.map((f) => f.runnerUp)])];
  const mvpPool = [...new Set(STANLEY_CUP_FINALS.map((f) => f.mvp))];

  for (const f of STANLEY_CUP_FINALS) {
    const wOpt = buildOptions(f.winner, cupWinnersPool.filter((x) => x !== f.runnerUp), rng);
    if (wOpt) {
      pushQ({
        type: 'quiz', category: 'nhl',
        prompt: `Který tým vyhrál Stanley Cup v roce ${f.year}?`,
        ...wOpt,
        fact: `V roce ${f.year} porazili ${f.winner} ve finále ${f.runnerUp}. MVP (Conn Smythe): ${f.mvp}.`
      });
    }

    const rOpt = buildOptions(f.runnerUp, cupWinnersPool.filter((x) => x !== f.winner), rng);
    if (rOpt) {
      pushQ({
        type: 'quiz', category: 'nhl',
        prompt: `Který klub prohrál ve finále Stanley Cupu ${f.year} proti ${f.winner}?`,
        ...rOpt,
        fact: `Finále Stanley Cupu ${f.year}: ${f.winner} zdolali ${f.runnerUp} (MVP: ${f.mvp}).`
      });
    }

    const mOpt = buildOptions(f.mvp, mvpPool, rng);
    if (mOpt) {
      pushQ({
        type: 'quiz', category: 'legends',
        prompt: `Kdo získal Conn Smythe Trophy (MVP play-off NHL) v roce ${f.year}?`,
        ...mOpt,
        fact: `MVP play-off ${f.year} se stal ${f.mvp} (finále ${f.winner} vs. ${f.runnerUp}).`
      });
    }
  }

  // -----------------------------------------------------------------------
  // 3. IIHF MS & OLYMPICS 1992–2024 (~115 questions)
  // -----------------------------------------------------------------------
  const countries = ['Česko', 'Kanada', 'Švédsko', 'Finsko', 'Rusko', 'Slovensko', 'Švýcarsko', 'USA', 'Německo'];
  const msHosts = [...new Set(IIHF_TOURNAMENTS.filter((t) => t.kind === 'ms').map((t) => t.host))];
  const ohHosts = [...new Set(IIHF_TOURNAMENTS.filter((t) => t.kind === 'oh').map((t) => t.host))];

  for (const tr of IIHF_TOURNAMENTS) {
    const label = tr.kind === 'oh' ? `olympijský hokejový turnaj v roce ${tr.year} (${tr.host})` : `MS v hokeji ${tr.year} (${tr.host})`;
    const gOpt = buildOptions(tr.gold, countries.filter((c) => c !== tr.silver), rng);
    if (gOpt) {
      pushQ({
        type: 'quiz', category: tr.gold === 'Česko' || tr.silver === 'Česko' ? 'czech' : 'legends',
        prompt: `Kdo vyhrál ${label}?`,
        ...gOpt,
        fact: `Zlato na ${label}: ${tr.gold} (stříbro ${tr.silver}).`
      });
    }

    const sOpt = buildOptions(tr.silver, countries.filter((c) => c !== tr.gold && c !== 'Rusko (OAR)' && c !== 'Rusko (ROC)'), rng);
    if (sOpt) {
      pushQ({
        type: 'quiz', category: tr.gold === 'Česko' || tr.silver === 'Česko' ? 'czech' : 'legends',
        prompt: `S kým hrálo vítězné ${tr.gold} ve finále ${label}?`,
        ...sOpt,
        fact: `Finále ${label}: ${tr.gold} porazilo ${tr.silver}.`
      });
    }

    const hOpt = buildOptions(tr.host, tr.kind === 'oh' ? ohHosts : msHosts, rng);
    if (hOpt && tr.kind === 'ms') {
      pushQ({
        type: 'quiz', category: 'czech',
        prompt: `Kde se konalo mistrovství světa v ledním hokeji ${tr.year}?`,
        ...hOpt,
        fact: `MS ${tr.year} hostilo: ${tr.host}. Mistrem světa se stalo ${tr.gold}.`
      });
    }
  }

  // -----------------------------------------------------------------------
  // 4. CZECH EXTRALIGA 1994–2024 (~102 questions)
  // -----------------------------------------------------------------------
  const elWinners = [...new Set([...EXTRALIGA_FINALS.map((f) => f.winner), ...EXTRALIGA_FINALS.map((f) => f.runnerUp)])];
  const elNames = EXTRALIGA_TEAMS.map((t) => t.short);
  const elArenas = EXTRALIGA_TEAMS.map((t) => t.arena);
  const elNicknames = EXTRALIGA_TEAMS.map((t) => t.nickname);

  for (const ef of EXTRALIGA_FINALS) {
    const wOpt = buildOptions(ef.winner, elWinners.filter((x) => x !== ef.runnerUp), rng);
    if (wOpt) {
      pushQ({
        type: 'quiz', category: 'czech',
        prompt: `Který klub vyhrál českou extraligu v sezóně završené na jaře ${ef.year}?`,
        ...wOpt,
        fact: `Finále extraligy ${ef.year}: ${ef.winner} porazili ${ef.runnerUp}.`
      });
    }
    const rOpt = buildOptions(ef.runnerUp, elWinners.filter((x) => x !== ef.winner), rng);
    if (rOpt) {
      pushQ({
        type: 'quiz', category: 'czech',
        prompt: `Koho porazil tým ${ef.winner} ve finále extraligy v roce ${ef.year}?`,
        ...rOpt,
        fact: `V roce ${ef.year} získal titul ${ef.winner} po finálové sérii proti týmu ${ef.runnerUp}.`
      });
    }
  }

  for (const et of EXTRALIGA_TEAMS) {
    const aOpt = buildOptions(et.arena, elArenas, rng);
    if (aOpt) {
      pushQ({
        type: 'quiz', category: 'czech',
        prompt: `Jak se jmenuje domácí hala extraligového klubu ${et.name}?`,
        ...aOpt,
        fact: `${et.name} hrají své domácí zápasy v hale ${et.arena} (${et.city}).`
      });
    }
    const nOpt = buildOptions(et.short, elNames, rng);
    if (nOpt && et.nickname !== et.short) {
      pushQ({
        type: 'quiz', category: 'czech',
        prompt: `Kterému extraligovému týmu se přezdívá „${et.nickname}“?`,
        ...nOpt,
        fact: `Přezdívka „${et.nickname}“ patří klubu ${et.name}.`
      });
    }
  }

  // -----------------------------------------------------------------------
  // 5. HOCKEY PLAYERS: JERSEY, CLUB, BIRTHPLACE, DRAFT, STATS, WHOIS (~250 questions)
  // -----------------------------------------------------------------------
  const allPlayerNames = HOCKEY_PLAYERS.map((p) => p.name);
  const allCzechCities = [...new Set(HOCKEY_PLAYERS.filter((p) => p.birthCity).map((p) => p.birthCity)), 'Liberec', 'Třinec', 'Olomouc', 'Znojmo', 'Písek'];
  const allClubs = [...new Set(HOCKEY_PLAYERS.map((p) => p.club))];

  for (const p of HOCKEY_PLAYERS) {
    // Jersey number
    const jOpts = buildOptions(String(p.jersey), numberDistractors(p.jersey, rng, [-20, -11, -7, -3, -1, 1, 3, 7, 11, 20], 1).filter((n) => Number(n) <= 99), rng);
    if (jOpts) {
      pushQ({
        type: 'quiz', category: p.country === 'Česko' ? 'czech' : 'legends',
        prompt: `Jaké slavné číslo dresu nosil/nosí ${p.name}?`,
        ...jOpts,
        fact: `${p.name} (${p.club}) proslul s číslem #${p.jersey} na zádech.`
      });
    }

    // Club
    const cOpts = buildOptions(p.club, allClubs, rng);
    if (cOpts) {
      pushQ({
        type: 'quiz', category: p.country === 'Česko' ? 'czech' : 'nhl',
        prompt: `S jakým klubem je ${p.name} nejvíce spjatý?`,
        ...cOpts,
        fact: `${p.name} (${p.pos}, ${p.country}) je spojený především s klubem ${p.club}.`
      });
    }

    // Nickname
    if (p.nickname) {
      const nickOpt = buildOptions(p.name, allPlayerNames, rng);
      if (nickOpt) {
        pushQ({
          type: 'quiz', category: p.country === 'Česko' ? 'czech' : 'legends',
          prompt: `Kterému hokejistovi se přezdívá „${p.nickname}“?`,
          ...nickOpt,
          fact: `Přezdívka „${p.nickname}“ patří legendě ${p.name} (#${p.jersey}).`
        });
      }
    }

    // Czech birthplace
    if (p.birthCity) {
      const bOpts = buildOptions(p.birthCity, allCzechCities, rng);
      if (bOpts) {
        pushQ({
          type: 'quiz', category: 'czech',
          prompt: `Z jakého českého města pochází hokejista ${p.name}?`,
          ...bOpts,
          fact: `${p.name} se narodil ve městě ${p.birthCity}.`
        });
      }
    }

    // Draft pick (fixed historical fact)
    if (p.draftYear && p.draftPick) {
      const dOpts = buildOptions(String(p.draftYear), yearDistractors(p.draftYear, rng, 1998, 2024), rng);
      if (dOpts) {
        pushQ({
          type: 'quiz', category: 'nhl',
          prompt: `Ve kterém roce byl na draftu NHL vybrán ${p.name} (celkově ${p.draftPick}.)?`,
          ...dOpts,
          fact: `${p.name} šel na draftu NHL v roce ${p.draftYear} jako celková ${p.draftPick}. volba.`
        });
      }
    }

    // Retired career estimates ONLY!
    if (p.retired && Number.isFinite(p.points)) {
      pushQ({
        type: 'estimate', category: p.country === 'Česko' ? 'czech' : 'legends',
        prompt: `Kolik bodů nasbíral v základní části NHL ${p.name}?`,
        answer: p.points, unit: 'bodů',
        min: Math.max(200, Math.floor(p.points * 0.6 / 10) * 10),
        max: Math.ceil(p.points * 1.35 / 10) * 10,
        step: 5,
        fact: `${p.name} zapsal přesně ${p.points} bodů (${p.goals} gólů + ${p.assists} asistencí) v ${p.games} zápasech.`
      });
    }
    if (p.retired && Number.isFinite(p.goals) && p.goals >= 200) {
      pushQ({
        type: 'estimate', category: p.country === 'Česko' ? 'czech' : 'legends',
        prompt: `Kolik gólů nastřílel v základní části NHL ${p.name}?`,
        answer: p.goals, unit: 'gólů',
        min: Math.max(100, Math.floor(p.goals * 0.55 / 5) * 5),
        max: Math.ceil(p.goals * 1.4 / 5) * 5,
        step: 1,
        fact: `${p.name} zakončil základní část NHL s ${p.goals} góly.`
      });
    }
    if (p.retired && Number.isFinite(p.wins)) {
      pushQ({
        type: 'estimate', category: p.country === 'Česko' ? 'czech' : 'legends',
        prompt: `Kolik výher vychytal v základní části NHL brankář ${p.name}?`,
        answer: p.wins, unit: 'výher',
        min: Math.max(150, Math.floor(p.wins * 0.6 / 5) * 5),
        max: Math.ceil(p.wins * 1.35 / 5) * 5,
        step: 1,
        fact: `${p.name} zapsal v základní části NHL ${p.wins} výher v ${p.games} utkáních.`
      });
    }

    // Who is it? (3 progressive clues)
    if (Array.isArray(p.clues) && p.clues.length === 3) {
      const samePos = HOCKEY_PLAYERS.filter((x) => x.pos === p.pos).map((x) => x.name);
      const whoOpt = buildOptions(p.name, samePos.length >= 5 ? samePos : allPlayerNames, rng);
      if (whoOpt) {
        pushQ({
          type: 'whois', category: p.country === 'Česko' ? 'czech' : 'nhl',
          prompt: 'Kdo jsem?',
          clues: p.clues,
          ...whoOpt,
          fact: `${p.name} (#${p.jersey}) — ${p.club}.`
        });
      }
    }
  }

  // -----------------------------------------------------------------------
  // 6. NHL TROPHIES 2006–2024 (~130 questions)
  // -----------------------------------------------------------------------
  const trophyPools = {};
  for (const tr of NHL_TROPHIES) {
    if (!trophyPools[tr.trophy]) trophyPools[tr.trophy] = [];
    if (!trophyPools[tr.trophy].includes(tr.winner)) trophyPools[tr.trophy].push(tr.winner);
  }
  for (const tr of NHL_TROPHIES) {
    const tOpt = buildOptions(tr.winner, trophyPools[tr.trophy], rng);
    if (tOpt) {
      pushQ({
        type: 'quiz', category: 'nhl',
        prompt: `Kdo získal ${tr.trophy} v roce ${tr.year}?`,
        ...tOpt,
        fact: `Držitelem ${tr.trophy} za sezónu završenou v roce ${tr.year} se stal ${tr.winner}.`
      });
    }
  }

  return list;
}
