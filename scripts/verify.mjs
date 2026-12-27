import assert from 'node:assert/strict';
import { QUESTION_BANK, GAME_MODES, buildMatchDeck } from '../src/questions.js';
import { BulyGameEngine, sanitizeCustomPack } from '../src/gameEngine.js';

// 1. Validate entire question bank
console.log(`Checking ${QUESTION_BANK.length} questions...`);
assert.ok(QUESTION_BANK.length >= 85, `Expected >= 85 questions, got ${QUESTION_BANK.length}`);

const ids = new Set();
const counts = { quiz: 0, estimate: 0, referee: 0, whois: 0 };

for (const q of QUESTION_BANK) {
  assert.ok(q.id && !ids.has(q.id), `Duplicate or missing ID: ${q.id}`);
  ids.add(q.id);
  assert.ok(q.prompt && q.prompt.trim().length > 8, `Bad prompt on ${q.id}`);
  assert.ok(q.fact && q.fact.trim().length > 8, `Bad fact on ${q.id}`);
  assert.ok(['nhl', 'czech', 'rules', 'legends'].includes(q.category), `Bad category on ${q.id}`);
  assert.ok(counts[q.type] !== undefined, `Bad type on ${q.id}`);
  counts[q.type] += 1;

  if (q.type === 'estimate') {
    assert.ok(Number.isFinite(q.answer) && Number.isFinite(q.min) && Number.isFinite(q.max), `Bad bounds on ${q.id}`);
    assert.ok(q.min <= q.answer && q.answer <= q.max, `Answer out of bounds on ${q.id}`);
    assert.ok(q.unit && q.unit.length > 0, `Missing unit on ${q.id}`);
  } else {
    assert.ok(Array.isArray(q.options) && q.options.length >= 2 && q.options.length <= 4, `Bad options on ${q.id}`);
    assert.ok(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < q.options.length, `Bad correctIndex on ${q.id}`);
  }

  if (q.type === 'whois') {
    assert.ok(Array.isArray(q.clues) && q.clues.length === 3, `Expected 3 clues on ${q.id}`);
  }
}
console.log('Question bank counts:', counts);

// 2. Validate every game mode builds a valid deck
for (const mode of GAME_MODES) {
  const deck = buildMatchDeck(mode.id);
  assert.equal(deck.length, mode.rounds, `Mode ${mode.id} expected ${mode.rounds} rounds, got ${deck.length}`);
  assert.equal(deck[deck.length - 1].isVabank, true, `Mode ${mode.id} must end with Vabank`);
  const uniqueIds = new Set(deck.map((d) => d.id));
  assert.equal(uniqueIds.size, deck.length, `Mode ${mode.id} has duplicate questions`);
}
console.log('All 6 game mode decks verified.');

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
console.log('ALL GAME ENGINE & QUESTION BANK ASSERTIONS PASSED!');
