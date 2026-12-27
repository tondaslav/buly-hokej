import { HANDCRAFTED_QUESTIONS } from './questions-handcrafted.js';
import { generateStructuredQuestions } from './questionGenerator.js';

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
    description: 'Krátký svižný mix všech disciplín zakončený vabankem.'
  },
  {
    id: 'tipovacka',
    name: 'Čistá tipovačka',
    subtitle: '9 odhadů na přesno',
    rounds: 9,
    badge: 'ODHADY',
    description: 'Jen číselné tipy — rekordy, statistiky, letopočty.'
  },
  {
    id: 'nhl',
    name: 'NHL Speciál',
    subtitle: '11 kol ze zámoří',
    rounds: 11,
    badge: 'ZÁMOŘÍ',
    description: 'Stanley Cup, divize, haly, trofeje a hvězdy NHL.'
  },
  {
    id: 'czech',
    name: 'Český led',
    subtitle: '11 kol repre & Extraliga',
    rounds: 11,
    badge: 'DOMÁCÍ',
    description: 'Nagano, MS, extraliga 1994–2024 a české legendy.'
  },
  {
    id: 'rules',
    name: 'Pravidla & Sudí',
    subtitle: '9 zapeklitých verdiktů',
    rounds: 9,
    badge: 'PRUHOVANÍ',
    description: '50 záludných verdiktů NHL & IIHF.'
  }
];

// Merge handcrafted + generated verified structured questions, deduplicating exact prompts
function buildBank() {
  const seen = new Set();
  const out = [];
  const add = (q) => {
    const key = q.type === 'whois' && Array.isArray(q.clues)
      ? `whois:${q.clues.join('|').toLowerCase()}`
      : q.prompt.toLowerCase().replace(/\s+/g, ' ').trim();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(q);
  };
  for (const q of HANDCRAFTED_QUESTIONS) add(q);
  for (const q of generateStructuredQuestions()) add(q);
  return out;
}

export const QUESTION_BANK = buildBank();

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickUnique(pool, count, usedIds, excludeSet) {
  const fresh = shuffle(pool.filter((q) => !usedIds.has(q.id) && !excludeSet.has(q.id)));
  const picked = fresh.slice(0, count);
  if (picked.length < count) {
    const fallback = shuffle(pool.filter((q) => !usedIds.has(q.id) && excludeSet.has(q.id)));
    picked.push(...fallback.slice(0, count - picked.length));
  }
  for (const q of picked) usedIds.add(q.id);
  return picked;
}

export function buildMatchDeck(modeId, customPack = null, excludeIds = []) {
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
  const excludeSet = new Set(Array.isArray(excludeIds) ? excludeIds : []);
  const byType = (t, cat = null) =>
    QUESTION_BANK.filter((q) => q.type === t && (!cat || q.category === cat));

  let raw = [];

  if (modeId === 'sprint') {
    raw = [
      ...pickUnique(byType('quiz'), 2, used, excludeSet).map((q) => ({ ...q, period: 1, periodTitle: '1. TŘETINA — RYCHLÉ BULY' })),
      ...pickUnique(byType('estimate'), 1, used, excludeSet).map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — TIPOVAČKA & SUDÍ' })),
      ...pickUnique(byType('referee'), 1, used, excludeSet).map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — TIPOVAČKA & SUDÍ' })),
      ...pickUnique(byType('whois'), 1, used, excludeSet).map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — KDO JE TO?' })),
      ...pickUnique(byType('quiz'), 1, used, excludeSet).map((q) => ({ ...q, period: 4, periodTitle: 'FINÁLOVÝ NÁJEZD — VABANK!', isVabank: true }))
    ];
  } else if (modeId === 'tipovacka') {
    const est = pickUnique(byType('estimate'), 8, used, excludeSet);
    const fin = pickUnique(byType('quiz'), 1, used, excludeSet);
    raw = [
      ...est.slice(0, 3).map((q) => ({ ...q, period: 1, periodTitle: '1. TŘETINA — ODHADY NA ROZJEZD' })),
      ...est.slice(3, 6).map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — PŘESNÁ MUŠKA' })),
      ...est.slice(6, 8).map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — ZÁVĚREČNÝ TLAK' })),
      ...fin.map((q) => ({ ...q, period: 4, periodTitle: 'FINÁLOVÝ NÁJEZD — VABANK!', isVabank: true }))
    ];
  } else if (modeId === 'nhl') {
    const nhlQuiz = pickUnique([...byType('quiz', 'nhl'), ...byType('quiz', 'legends')], 5, used, excludeSet);
    const nhlEst = pickUnique([...byType('estimate', 'nhl'), ...byType('estimate', 'legends')], 3, used, excludeSet);
    const nhlWho = pickUnique([...byType('whois', 'nhl'), ...byType('whois', 'legends')], 2, used, excludeSet);
    const fin = pickUnique([...byType('quiz', 'nhl'), ...byType('quiz', 'legends')], 1, used, excludeSet);
    raw = [
      ...nhlQuiz.slice(0, 4).map((q) => ({ ...q, period: 1, periodTitle: '1. TŘETINA — NHL BULY' })),
      ...nhlEst.map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — NHL TIPOVAČKA' })),
      ...nhlWho.map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — NHL LEGENDY' })),
      ...nhlQuiz.slice(4, 5).map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — NHL LEGENDY' })),
      ...fin.map((q) => ({ ...q, period: 4, periodTitle: 'FINÁLOVÝ NÁJEZD — STANLEY CUP VABANK!', isVabank: true }))
    ];
  } else if (modeId === 'czech') {
    const czQuiz = pickUnique(byType('quiz', 'czech'), 5, used, excludeSet);
    const czEst = pickUnique(byType('estimate', 'czech'), 3, used, excludeSet);
    const czWho = pickUnique(byType('whois', 'czech'), 2, used, excludeSet);
    const fin = pickUnique(byType('quiz', 'czech'), 1, used, excludeSet);
    raw = [
      ...czQuiz.slice(0, 4).map((q) => ({ ...q, period: 1, periodTitle: '1. TŘETINA — ČESKÝ LED' })),
      ...czEst.map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — ČESKÁ TIPOVAČKA' })),
      ...czWho.map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — KDO Z ČECHŮ?' })),
      ...czQuiz.slice(4, 5).map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — KDO Z ČECHŮ?' })),
      ...fin.map((q) => ({ ...q, period: 4, periodTitle: 'FINÁLOVÝ NÁJEZD — ZLATÝ VABANK!', isVabank: true }))
    ];
  } else if (modeId === 'rules') {
    const refs = pickUnique(byType('referee'), 6, used, excludeSet);
    const rQuiz = pickUnique(byType('quiz', 'rules'), 2, used, excludeSet);
    const fin = pickUnique(byType('referee'), 1, used, excludeSet);
    raw = [
      ...refs.slice(0, 3).map((q) => ({ ...q, period: 1, periodTitle: '1. TŘETINA — VERDIKT SUDÍHO' })),
      ...rQuiz.map((q) => ({ ...q, period: 2, periodTitle: '2. TŘETINA — HOKEJOVÉ ZÁLUDNOSTI' })),
      ...refs.slice(3, 6).map((q) => ({ ...q, period: 3, periodTitle: '3. TŘETINA — VIDEOROZHODČÍ' })),
      ...fin.map((q) => ({ ...q, period: 4, periodTitle: 'FINÁLOVÝ NÁJEZD — TRESTNÉ STŘÍLENÍ VABANK!', isVabank: true }))
    ];
  } else {
    const p1 = pickUnique(byType('quiz'), 4, used, excludeSet);
    const p2Est = pickUnique(byType('estimate'), 2, used, excludeSet);
    const p2Ref = pickUnique(byType('referee'), 2, used, excludeSet);
    const p3Who = pickUnique(byType('whois'), 2, used, excludeSet);
    const p3Quiz = pickUnique(byType('quiz'), 1, used, excludeSet);
    const fin = pickUnique(byType('quiz'), 1, used, excludeSet);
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
