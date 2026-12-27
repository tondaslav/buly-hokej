import assert from 'node:assert/strict';
import { QUESTION_BANK, GAME_MODES, buildMatchDeck } from '../src/questions.js';
import { BulyGameEngine, sanitizeCustomPack } from '../src/gameEngine.js';

// 1. Validate entire question bank
console.log(`Checking ${QUESTION_BANK.length} questions...`);
assert.ok(QUESTION_BANK.length >= 1000, `Expected >= 1000 questions, got ${QUESTION_BANK.length}`);

const ids = new Set();
const counts = { quiz: 0, estimate: 0, referee: 0, whois: 0 };
const catCounts = { nhl: 0, czech: 0, rules: 0, legends: 0 };
const BAD_TOKEN = /\b(undefined|NaN|null)\b/;

for (const q of QUESTION_BANK) {
  assert.ok(q.id && !ids.has(q.id), `Duplicate or missing ID: ${q.id}`);
  ids.add(q.id);
  assert.ok(q.prompt && q.prompt.trim().length > 6, `Bad prompt on ${q.id}`);
  assert.ok(q.fact && q.fact.trim().length > 8, `Bad fact on ${q.id}`);
  assert.ok(!BAD_TOKEN.test(q.prompt), `Bad token in prompt on ${q.id}: ${q.prompt}`);
  assert.ok(!BAD_TOKEN.test(q.fact), `Bad token in fact on ${q.id}: ${q.fact}`);
  assert.ok(['nhl', 'czech', 'rules', 'legends'].includes(q.category), `Bad category on ${q.id}`);
  assert.ok(counts[q.type] !== undefined, `Bad type on ${q.id}`);
  counts[q.type] += 1;
  catCounts[q.category] += 1;

  if (q.type === 'estimate') {
    assert.ok(Number.isFinite(q.answer) && Number.isFinite(q.min) && Number.isFinite(q.max), `Bad bounds on ${q.id}`);
    assert.ok(q.min < q.max, `Invalid min/max on ${q.id}`);
    assert.ok(q.min <= q.answer && q.answer <= q.max, `Answer out of bounds on ${q.id}`);
    assert.ok(q.unit && q.unit.trim().length > 0, `Missing unit on ${q.id}`);
    assert.ok(!BAD_TOKEN.test(q.unit), `Bad token in unit on ${q.id}: ${q.unit}`);
  } else {
    assert.ok(Array.isArray(q.options) && q.options.length >= 2 && q.options.length <= 4, `Bad options on ${q.id}`);
    const optSet = new Set();
    for (const opt of q.options) {
      assert.ok(typeof opt === 'string' && opt.trim().length > 0, `Empty option on ${q.id}`);
      assert.ok(!BAD_TOKEN.test(opt), `Bad token in option on ${q.id}: ${opt}`);
      const norm = opt.trim().toLowerCase();
      assert.ok(!optSet.has(norm), `Duplicate option "${opt}" on ${q.id}`);
      optSet.add(norm);
    }
    assert.ok(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < q.options.length, `Bad correctIndex on ${q.id}`);
  }

  if (q.type === 'whois') {
    assert.ok(Array.isArray(q.clues) && q.clues.length === 3, `Expected 3 clues on ${q.id}`);
    const clueSet = new Set();
    for (const clue of q.clues) {
      assert.ok(typeof clue === 'string' && clue.trim().length > 3, `Empty clue on ${q.id}`);
      assert.ok(!BAD_TOKEN.test(clue), `Bad token in clue on ${q.id}: ${clue}`);
      const norm = clue.trim().toLowerCase();
      assert.ok(!clueSet.has(norm), `Duplicate clue "${clue}" on ${q.id}`);
      clueSet.add(norm);
    }
  }
}
console.log('Question bank counts by type:', counts);
console.log('Question bank counts by category:', catCounts);

// 2. Validate every game mode builds a valid deck
for (const mode of GAME_MODES) {
  const deck = buildMatchDeck(mode.id);
  assert.equal(deck.length, mode.rounds, `Mode ${mode.id} expected ${mode.rounds} rounds, got ${deck.length}`);
  assert.equal(deck[deck.length - 1].isVabank, true, `Mode ${mode.id} must end with Vabank`);
  const uniqueIds = new Set(deck.map((d) => d.id));
  assert.equal(uniqueIds.size, deck.length, `Mode ${mode.id} has duplicate questions`);
}
console.log('All 6 game mode decks verified.');

// 2b. Non-repetition check: 25 consecutive full (12-round) matches = 300 unique IDs (exhausts all 50 referee calls!)
const seenAcrossMatches = new Set();
for (let i = 0; i < 25; i++) {
  const deck = buildMatchDeck('full', null, [...seenAcrossMatches]);
  assert.equal(deck.length, 12, `Match ${i + 1} expected 12 rounds`);
  for (const q of deck) {
    assert.ok(!seenAcrossMatches.has(q.id), `Repeated question ${q.id} on match ${i + 1}`);
    seenAcrossMatches.add(q.id);
  }
}
assert.equal(seenAcrossMatches.size, 300, `Expected 300 unique questions across 25 matches, got ${seenAcrossMatches.size}`);
console.log('25 consecutive matches non-repetition check passed (300/300 unique).');

// Match 26 still produces a valid 12-round deck with zero intra-match duplicates (referee pool gracefully wraps)
const match26 = buildMatchDeck('full', null, [...seenAcrossMatches]);
assert.equal(match26.length, 12);
assert.equal(new Set(match26.map((q) => q.id)).size, 12);
console.log('Match 26 graceful wrap check passed (12/12 unique within match).');

// 3. Verify full match lifecycle with powerups, private 50/50, no-leak state, estimate, Vabank, reconnect
const privateEvents = [];
const engine = new BulyGameEngine({
  code: 'TEST',
  onPrivateMessage: (tok, payload) => privateEvents.push({ tok, payload })
});

const host = engine.joinPlayer({ token: 'tok-host', name: 'Tonda', jerseyNumber: 68, jerseyColor: 'czech-red', isHost: true });
const guest = engine.joinPlayer({ token: 'tok-guest', name: 'Kuba', jerseyNumber: 88, jerseyColor: 'boston-gold' });
assert.equal(engine.getPublicState().players.length, 2);

// Reconnect check
const reconnected = engine.joinPlayer({ token: 'tok-guest', name: 'Kuba', jerseyNumber: 88, jerseyColor: 'boston-gold' });
assert.equal(reconnected.id, guest.id);
assert.equal(engine.getPublicState().players.length, 2);

// Non-host cannot configure or start
engine.configureLobby('tok-guest', { mode: 'sprint' });
assert.equal(engine.mode, 'full');
assert.ok(engine.startMatch('tok-guest').error);

// Custom pack sanitization + full custom run
const custom = sanitizeCustomPack({
  title: 'Testovací derby',
  questions: [
    { type: 'quiz', prompt: 'Kolik hráčů v poli má jeden tým?', options: ['4', '5', '6', '7'], correctIndex: 1, fact: '5 hráčů + brankář.' },
    { type: 'estimate', prompt: 'Délka třetiny v minutách?', answer: 20, min: 10, max: 30, unit: 'min', fact: 'Třetina má 20 min.' },
    { type: 'referee', prompt: 'Vyhození v oslabení je icing?', options: ['Ano', 'Ne'], correctIndex: 1, fact: 'Ne!' }
  ]
});
assert.ok(custom && custom.questions.length === 3);

engine.configureLobby('tok-host', { mode: 'custom', customPack: custom, speed: 'fast', withBots: false });
assert.equal(engine.startMatch('tok-host').ok, true);

// Fast-forward through all 3 rounds directly via internal handlers
let q0 = engine.deck[0];
engine._enterRoundOrWager(q0);
assert.equal(engine.phase, 'question');
// Public state MUST NOT leak answer before reveal!
const pub0 = engine.getPublicState();
assert.equal(pub0.question.correctIndex, undefined);
assert.equal(pub0.reveal, null);

engine.activatePowerup('tok-host', 'powerplay');
engine.activatePowerup('tok-host', 'fiftyfifty');
assert.equal(privateEvents.length, 1);
assert.equal(privateEvents[0].payload.eliminated.length, 2);
assert.ok(!privateEvents[0].payload.eliminated.includes(q0.correctIndex));

engine.submitAnswer('tok-host', q0.correctIndex);
engine.submitAnswer('tok-guest', 0);
engine._revealRound();
assert.equal(engine.phase, 'reveal');
assert.ok(engine.players.get(host.id).score >= 1200, 'Host should get doubled powerplay score');

// Round 2: estimate (exact hit!)
engine._advanceRound();
let q1 = engine.deck[1];
engine._enterRoundOrWager(q1);
engine.submitAnswer('tok-host', 20);
engine.submitAnswer('tok-guest', 22);
engine._revealRound();
const hostRes1 = engine.lastReveal.results.find((r) => r.playerId === host.id);
assert.equal(hostRes1.delta, 1500, 'Exact estimate should award 1500 Šibenice bonus');

// Round 3: Vabank wager!
engine._advanceRound();
let q2 = engine.deck[2];
assert.equal(q2.isVabank, true);
engine._enterRoundOrWager(q2);
assert.equal(engine.phase, 'wager');
assert.equal(engine.getPublicState().question.prompt, null, 'Wager phase must hide prompt!');
engine.submitWager('tok-host', 1000);
engine.submitWager('tok-guest', 500);
engine._beginQuestion(q2);
const beforeHost = engine.players.get(host.id).score;
engine.submitAnswer('tok-host', q2.correctIndex);
engine.submitAnswer('tok-guest', 0);
engine._revealRound();
assert.equal(engine.players.get(host.id).score, beforeHost + 1000);

// Finish -> Podium & awards
engine._advanceRound();
assert.equal(engine.phase, 'podium');
assert.ok(engine.awards.length >= 1);

// Return to lobby
engine.returnToLobby('tok-host');
assert.equal(engine.phase, 'lobby');
assert.equal(engine.players.get(host.id).score, 0);

// Bot token registration & answering check
engine.configureLobby('tok-host', { mode: 'sprint', withBots: true, speed: 'fast' });
assert.equal(engine.startMatch('tok-host').ok, true);
const bots = [...engine.players.values()].filter((p) => p.isBot);
assert.ok(bots.length >= 2, 'Expected AI bots to be spawned');
const bq = engine.deck[0];
engine._enterRoundOrWager(bq);
for (const b of bots) {
  assert.equal(engine.tokenToId.get(b.token), b.id, `Bot ${b.name} missing tokenToId mapping`);
  engine.submitAnswer(b.token, bq.correctIndex);
  assert.ok(engine.answers.has(b.id), `Bot ${b.name} answer was ignored`);
}

engine.destroy();

// 4. Optional drinking mode (drinkMode: true) callout checks
const drinkEngine = new BulyGameEngine({ code: 'PIVO' });
const dHost = drinkEngine.joinPlayer({ token: 'd-host', name: 'Pepa', jerseyNumber: 68, jerseyColor: 'czech-red', isHost: true });
const dGuest = drinkEngine.joinPlayer({ token: 'd-guest', name: 'Ondra', jerseyNumber: 39, jerseyColor: 'boston-gold' });
const drinkPack = sanitizeCustomPack({
  title: 'Pivní test',
  questions: [
    { type: 'quiz', prompt: 'Kolik minut trvá jedna třetina?', options: ['15', '20', '25', '30'], correctIndex: 1, fact: '20 minut čistého času.' },
    { type: 'estimate', prompt: 'Kolik hráčů v poli má tým při plném počtu?', answer: 5, min: 1, max: 10, unit: 'hráčů', fact: '5 hráčů + gólman.' },
    { type: 'referee', prompt: 'Vyhození v oslabení je zakázané uvolnění?', options: ['Ano', 'Ne'], correctIndex: 1, fact: 'V oslabení se icing nepíská.' }
  ]
});
assert.equal(drinkEngine.getPublicState().drinkMode, false, 'drinkMode should default to false');
drinkEngine.configureLobby('d-host', { mode: 'custom', customPack: drinkPack, drinkMode: true, withBots: false, speed: 'fast' });
assert.equal(drinkEngine.getPublicState().drinkMode, true);
assert.equal(drinkEngine.startMatch('d-host').ok, true);
assert.ok(drinkEngine.deck.some((q) => q.isDrinkBonus), 'Expected one non-Vabank round marked as isDrinkBonus');

// Quiz round callout (1 right, 1 wrong with powerplay penalty)
const dq0 = drinkEngine.deck[0];
drinkEngine._enterRoundOrWager(dq0);
drinkEngine.activatePowerup('d-guest', 'powerplay');
drinkEngine.submitAnswer('d-host', dq0.correctIndex);
drinkEngine.submitAnswer('d-guest', 0);
drinkEngine._revealRound();
const dRev0 = drinkEngine.getPublicState().reveal;
assert.ok(dRev0.drinkCallout && dRev0.drinkCallout.includes('Ondra'), `Expected quiz drinkCallout naming Ondra, got: ${dRev0.drinkCallout}`);

// Estimate round callout (exact hit Šibenice)
drinkEngine._advanceRound();
const dq1 = drinkEngine.deck[1];
drinkEngine._enterRoundOrWager(dq1);
drinkEngine.submitAnswer('d-host', 5);
drinkEngine.submitAnswer('d-guest', 8);
drinkEngine._revealRound();
const dRev1 = drinkEngine.getPublicState().reveal;
assert.ok(dRev1.drinkCallout && dRev1.drinkCallout.includes('Pepa'), `Expected estimate exact drinkCallout naming Pepa, got: ${dRev1.drinkCallout}`);

// Vabank round callout
drinkEngine._advanceRound();
const dq2 = drinkEngine.deck[2];
drinkEngine._enterRoundOrWager(dq2);
drinkEngine.submitWager('d-host', 500);
drinkEngine.submitWager('d-guest', 500);
drinkEngine._beginQuestion(dq2);
drinkEngine.submitAnswer('d-host', dq2.correctIndex);
drinkEngine.submitAnswer('d-guest', 0);
drinkEngine._revealRound();
const dRev2 = drinkEngine.getPublicState().reveal;
assert.ok(dRev2.drinkCallout && dRev2.drinkCallout.includes('Pepa'), `Expected Vabank drinkCallout naming Pepa, got: ${dRev2.drinkCallout}`);

// Podium callout
drinkEngine._advanceRound();
const dPodium = drinkEngine.getPublicState();
assert.equal(dPodium.phase, 'podium');
assert.ok(dPodium.podiumDrinkCallout && dPodium.podiumDrinkCallout.includes('Pepa') && dPodium.podiumDrinkCallout.includes('Ondra'), `Bad podiumDrinkCallout: ${dPodium.podiumDrinkCallout}`);
assert.ok(dHost.score > dGuest.score);
drinkEngine.destroy();

// 5. stateRev monotonicity, hostSessionId, and mid-match player join
const revEngine = new BulyGameEngine({ code: 'SYNC' });
revEngine.joinPlayer({ token: 'r-host', name: 'Marek', jerseyNumber: 1, jerseyColor: 'czech-red', isHost: true });
const s1 = revEngine.getPublicState();
assert.ok(typeof s1.hostSessionId === 'string' && s1.hostSessionId.length >= 8, 'Missing hostSessionId');
assert.ok(Number.isInteger(s1.stateRev) && s1.stateRev >= 1, 'stateRev should start incrementing');
revEngine.configureLobby('r-host', { mode: 'sprint', withBots: false });
const s2 = revEngine.getPublicState();
assert.ok(s2.stateRev > s1.stateRev, 'stateRev must increase on lobby config');
revEngine.startMatch('r-host');
const s3 = revEngine.getPublicState();
assert.ok(s3.stateRev > s2.stateRev, 'stateRev must increase on match start');
const latePlayer = revEngine.joinPlayer({ token: 'r-late', name: 'Pozděc', jerseyNumber: 99, jerseyColor: 'ice-white' });
assert.ok(latePlayer && latePlayer.id && !latePlayer.error, 'Mid-match join should succeed');
const s4 = revEngine.getPublicState();
assert.ok(s4.stateRev > s3.stateRev, 'stateRev must increase on mid-match join');
assert.equal(s4.players.length, 2, 'Mid-match joined player should appear in roster');
revEngine.destroy();

console.log('ALL GAME ENGINE, NON-REPETITION, DRINK MODE, STATE REV & QUESTION BANK ASSERTIONS PASSED!');
