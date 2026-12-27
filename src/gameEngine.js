import { BOT_LEGENDS, GAME_MODES, JERSEY_COLORS, buildMatchDeck } from './questions.js';

const ROOM_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateRoomCode(length = 4) {
  let out = '';
  for (let i = 0; i < length; i++) {
    out += ROOM_ALPHABET[Math.floor(Math.random() * ROOM_ALPHABET.length)];
  }
  return out;
}

export function generateToken() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `tok-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

const SPEED_DURATIONS = {
  fast: { quiz: 13000, referee: 13000, estimate: 16000, whois: 18000, wager: 12000 },
  normal: { quiz: 18000, referee: 18000, estimate: 22000, whois: 21000, wager: 15000 },
  relaxed: { quiz: 25000, referee: 25000, estimate: 28000, whois: 26000, wager: 18000 }
};

export function sanitizeCustomPack(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const title = String(raw.title || 'Vlastní balíček').trim().slice(0, 60);
  if (!Array.isArray(raw.questions) || raw.questions.length === 0) return null;
  const validQuestions = [];
  for (const q of raw.questions.slice(0, 30)) {
    if (!q || typeof q !== 'object') continue;
    const prompt = String(q.prompt || '').trim().slice(0, 240);
    if (prompt.length < 4) continue;
    const fact = String(q.fact || 'Vlastní otázka od party.').trim().slice(0, 240);
    if (q.type === 'estimate') {
      const answer = Number(q.answer);
      const min = Number(q.min);
      const max = Number(q.max);
      if (!Number.isFinite(answer) || !Number.isFinite(min) || !Number.isFinite(max) || min >= max) continue;
      validQuestions.push({
        id: String(q.id || `c-${validQuestions.length}`),
        type: 'estimate',
        category: q.category || 'czech',
        prompt,
        answer: Math.min(max, Math.max(min, answer)),
        min,
        max,
        step: Number(q.step) > 0 ? Number(q.step) : 1,
        unit: String(q.unit || '').trim().slice(0, 20),
        fact
      });
    } else if (q.type === 'referee' || q.type === 'quiz') {
      const opts = Array.isArray(q.options)
        ? q.options.map((o) => String(o || '').trim().slice(0, 80)).filter(Boolean)
        : [];
      const correctIndex = Number(q.correctIndex);
      if (opts.length < 2 || opts.length > 4 || !Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex >= opts.length) {
        continue;
      }
      validQuestions.push({
        id: String(q.id || `c-${validQuestions.length}`),
        type: q.type,
        category: q.category || 'czech',
        prompt,
        options: opts,
        correctIndex,
        fact
      });
    }
  }
  if (validQuestions.length === 0) return null;
  return { id: String(raw.id || 'custom'), title, questions: validQuestions };
}

export class BulyGameEngine {
  constructor({ code = generateRoomCode(), onStateChange = () => {}, onPrivateMessage = () => {} } = {}) {
    this.code = code.toUpperCase();
    this.onStateChange = onStateChange;
    this.onPrivateMessage = onPrivateMessage;

    this.createdAt = Date.now();
    this.updatedAt = Date.now();
    this.hostSessionId = generateToken().slice(0, 12);
    this.stateRev = 0;
    this.phase = 'lobby'; // lobby | period_intro | wager | question | reveal | podium
    this.mode = 'full';
    this.speed = 'normal';
    this.withBots = false;
    this.autoAdvance = false;
    this.drinkMode = false;
    this.customPack = null;

    this.players = new Map();
    this.tokenToId = new Map();
    this.hostId = null;

    this.deck = [];
    this.roundIndex = -1;
    this.lastPeriodShown = 0;
    this.phaseStartedAt = 0;
    this.phaseEndsAt = 0;
    this.clueStage = 1;

    this.answers = new Map();
    this.wagers = new Map();
    this.powerplayActive = new Set();
    this.fiftyFiftyUsedThisRound = new Map();
    this.lastReveal = null;
    this.awards = [];
    this.podiumDrinkCallout = null;

    this._timers = [];
  }

  _clearTimers() {
    for (const t of this._timers) clearTimeout(t);
    this._timers = [];
  }

  _schedule(fn, ms) {
    const id = setTimeout(() => {
      this._timers = this._timers.filter((t) => t !== id);
      fn();
    }, ms);
    this._timers.push(id);
    return id;
  }

  _emit() {
    this.updatedAt = Date.now();
    this.stateRev += 1;
    this.onStateChange(this.getPublicState());
  }

  destroy() {
    this._clearTimers();
  }

  _humanPlayers() {
    return [...this.players.values()].filter((p) => !p.isBot);
  }

  _allPlayersSorted() {
    return [...this.players.values()].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
      return a.joinedAt - b.joinedAt;
    });
  }

  joinPlayer({ token, name, jerseyNumber = 68, jerseyColor = 'czech-red', isHost = false }) {
    const cleanToken = token || generateToken();
    const cleanName = String(name || 'Hráč').trim().slice(0, 20) || 'Hráč';
    const num = Math.min(99, Math.max(1, Number.parseInt(jerseyNumber, 10) || 68));
    const colorValid = JERSEY_COLORS.some((c) => c.id === jerseyColor) ? jerseyColor : JERSEY_COLORS[0].id;

    if (this.tokenToId.has(cleanToken)) {
      const existing = this.players.get(this.tokenToId.get(cleanToken));
      if (existing) {
        existing.connected = true;
        existing.name = cleanName;
        existing.jerseyNumber = num;
        existing.jerseyColor = colorValid;
        if (isHost) this.hostId = existing.id;
        this._emit();
        return existing;
      }
    }

    if (this.players.size >= 20) {
      return { error: 'Místnost je plná (max 20 hráčů).' };
    }

    const id = `p-${Math.random().toString(36).slice(2, 9)}`;
    const player = {
      id,
      token: cleanToken,
      name: cleanName,
      jerseyNumber: num,
      jerseyColor: colorValid,
      score: 0,
      streak: 0,
      bestStreak: 0,
      correctCount: 0,
      estimateAccuracyTotal: 0,
      estimateCount: 0,
      fastestAnswerMs: Infinity,
      powerups: { powerplay: true, fiftyfifty: true },
      connected: true,
      isBot: false,
      joinedAt: Date.now()
    };

    this.players.set(id, player);
    this.tokenToId.set(cleanToken, id);
    if (!this.hostId || isHost) {
      this.hostId = id;
    }

    this._emit();
    return player;
  }

  leavePlayer(token) {
    const id = this.tokenToId.get(token);
    if (!id) return;
    const player = this.players.get(id);
    if (!player) return;

    if (this.phase === 'lobby') {
      this.players.delete(id);
      this.tokenToId.delete(token);
      if (this.hostId === id) {
        const nextHuman = this._humanPlayers()[0];
        this.hostId = nextHuman ? nextHuman.id : null;
      }
    } else {
      player.connected = false;
    }
    this._emit();
  }

  configureLobby(actorToken, { mode, speed, withBots, customPack, autoAdvance, drinkMode } = {}) {
    if (this.phase !== 'lobby') return;
    const actorId = this.tokenToId.get(actorToken);
    if (actorId !== this.hostId) return;

    if (mode && (mode === 'custom' || GAME_MODES.some((m) => m.id === mode))) {
      this.mode = mode;
    }
    if (speed && SPEED_DURATIONS[speed]) {
      this.speed = speed;
    }
    if (typeof withBots === 'boolean') {
      this.withBots = withBots;
    }
    if (typeof autoAdvance === 'boolean') {
      this.autoAdvance = autoAdvance;
    }
    if (typeof drinkMode === 'boolean') {
      this.drinkMode = drinkMode;
    }
    if (customPack !== undefined) {
      this.customPack = customPack ? sanitizeCustomPack(customPack) : null;
      if (this.customPack) this.mode = 'custom';
    }
    this._emit();
  }

  _syncBotsForStart() {
    for (const [id, p] of this.players.entries()) {
      if (p.isBot) {
        this.players.delete(id);
        this.tokenToId.delete(p.token);
      }
    }
    if (!this.withBots) return;
    const humanCount = this._humanPlayers().length;
    const botsToAdd = humanCount === 1 ? BOT_LEGENDS : BOT_LEGENDS.slice(0, Math.max(0, 4 - humanCount));
    for (const bot of botsToAdd) {
      const id = `bot-${bot.jerseyNumber}`;
      this.players.set(id, {
        id,
        token: id,
        name: `${bot.name} (AI)`,
        jerseyNumber: bot.jerseyNumber,
        jerseyColor: bot.jerseyColor,
        skill: bot.skill,
        score: 0,
        streak: 0,
        bestStreak: 0,
        correctCount: 0,
        estimateAccuracyTotal: 0,
        estimateCount: 0,
        fastestAnswerMs: Infinity,
        powerups: { powerplay: true, fiftyfifty: true },
        connected: true,
        isBot: true,
        joinedAt: Date.now()
      });
      this.tokenToId.set(id, id);
    }
  }

  startMatch(actorToken, { excludeIds = [] } = {}) {
    const actorId = this.tokenToId.get(actorToken);
    if (actorId !== this.hostId) return { error: 'Zápas může spustit jen hlavní rozhodčí (host).' };
    if (this._humanPlayers().length === 0) return { error: 'V kabině musí být alespoň 1 hráč.' };

    this._clearTimers();
    this._syncBotsForStart();

    for (const p of this.players.values()) {
      p.score = 0;
      p.streak = 0;
      p.bestStreak = 0;
      p.correctCount = 0;
      p.estimateAccuracyTotal = 0;
      p.estimateCount = 0;
      p.fastestAnswerMs = Infinity;
      p.powerups = { powerplay: true, fiftyfifty: true };
    }

    this.deck = buildMatchDeck(this.mode, this.customPack, excludeIds);
    if (!this.deck.length) {
      this.deck = buildMatchDeck('full', null, excludeIds);
    }
    if (this.drinkMode && this.deck.length > 0) {
      const bonusCandidates = this.deck.filter((item) => !item.isVabank);
      if (bonusCandidates.length > 0) {
        bonusCandidates[Math.floor(Math.random() * bonusCandidates.length)].isDrinkBonus = true;
      }
    }
    this.roundIndex = -1;
    this.lastPeriodShown = 0;
    this.lastReveal = null;
    this.podiumDrinkCallout = null;
    this.awards = [];

    this._advanceRound();
    return { ok: true };
  }

  returnToLobby(actorToken) {
    const actorId = this.tokenToId.get(actorToken);
    if (actorId !== this.hostId) return;
    this._clearTimers();
    this.phase = 'lobby';
    this.roundIndex = -1;
    this.lastPeriodShown = 0;
    this.lastReveal = null;
    this.podiumDrinkCallout = null;
    this.awards = [];
    for (const [id, p] of this.players.entries()) {
      if (p.isBot) {
        this.players.delete(id);
        this.tokenToId.delete(p.token);
      } else {
        p.score = 0;
        p.streak = 0;
        p.bestStreak = 0;
        p.correctCount = 0;
        p.powerups = { powerplay: true, fiftyfifty: true };
      }
    }
    this._emit();
  }

  nextRound(actorToken) {
    const actorId = this.tokenToId.get(actorToken);
    if (actorId !== this.hostId) return;
    if (this.phase !== 'reveal') return;
    this._clearTimers();
    this._advanceRound();
  }

  _advanceRound() {
    this.roundIndex += 1;
    if (this.roundIndex >= this.deck.length) {
      this._finishMatch();
      return;
    }

    const q = this.deck[this.roundIndex];
    this.answers.clear();
    this.wagers.clear();
    this.powerplayActive.clear();
    this.fiftyFiftyUsedThisRound.clear();
    this.lastReveal = null;
    this.clueStage = 1;

    if (q.period !== this.lastPeriodShown) {
      this.lastPeriodShown = q.period;
      this.phase = 'period_intro';
      this.phaseStartedAt = Date.now();
      this.phaseEndsAt = this.phaseStartedAt + 2600;
      this._emit();
      this._schedule(() => this._enterRoundOrWager(q), 2600);
    } else {
      this._enterRoundOrWager(q);
    }
  }

  _enterRoundOrWager(q) {
    if (q.isVabank) {
      const dur = SPEED_DURATIONS[this.speed].wager;
      this.phase = 'wager';
      this.phaseStartedAt = Date.now();
      this.phaseEndsAt = this.phaseStartedAt + dur;
      this._emit();

      for (const p of this.players.values()) {
        if (!p.isBot) continue;
        const maxBet = Math.max(p.score, 1000);
        const pct = [0.25, 0.5, 0.75, 1][Math.floor(Math.random() * 4)];
        const bet = Math.round((maxBet * pct) / 50) * 50;
        this._schedule(() => {
          if (this.phase !== 'wager') return;
          this.wagers.set(p.id, bet);
          this._checkAllWagersLocked();
        }, 800 + Math.random() * 2000);
      }

      this._schedule(() => {
        if (this.phase === 'wager') this._beginQuestion(q);
      }, dur);
    } else {
      this._beginQuestion(q);
    }
  }

  submitWager(playerToken, amount) {
    if (this.phase !== 'wager') return;
    const id = this.tokenToId.get(playerToken);
    const p = this.players.get(id);
    if (!p) return;
    const maxBet = Math.max(p.score, 1000);
    const clean = Math.min(maxBet, Math.max(0, Math.round(Number(amount) || 0)));
    this.wagers.set(id, clean);
    this._emit();
    this._checkAllWagersLocked();
  }

  _checkAllWagersLocked() {
    const active = [...this.players.values()].filter((p) => p.connected);
    if (active.length > 0 && active.every((p) => this.wagers.has(p.id))) {
      this._clearTimers();
      const q = this.deck[this.roundIndex];
      this._schedule(() => this._beginQuestion(q), 450);
    }
  }

  _beginQuestion(q) {
    this._clearTimers();
    if (q.isVabank) {
      for (const p of this.players.values()) {
        if (!this.wagers.has(p.id)) {
          this.wagers.set(p.id, Math.round(Math.max(p.score, 1000) * 0.5));
        }
      }
    }

    const dur = SPEED_DURATIONS[this.speed][q.type] || 18000;
    this.phase = 'question';
    this.clueStage = 1;
    this.phaseStartedAt = Date.now();
    this.phaseEndsAt = this.phaseStartedAt + dur;
    this._emit();

    if (q.type === 'whois') {
      const stageMs = Math.floor(dur / 3);
      this._schedule(() => {
        if (this.phase === 'question' && this.deck[this.roundIndex]?.id === q.id) {
          this.clueStage = 2;
          this._emit();
        }
      }, stageMs);
      this._schedule(() => {
        if (this.phase === 'question' && this.deck[this.roundIndex]?.id === q.id) {
          this.clueStage = 3;
          this._emit();
        }
      }, stageMs * 2);
    }

    this._scheduleBotsForQuestion(q, dur);

    this._schedule(() => {
      if (this.phase === 'question' && this.deck[this.roundIndex]?.id === q.id) {
        this._revealRound();
      }
    }, dur);
  }

  _scheduleBotsForQuestion(q, dur) {
    for (const p of this.players.values()) {
      if (!p.isBot) continue;
      const delay = Math.min(dur - 1500, Math.floor(2200 + Math.random() * (dur * 0.52)));
      this._schedule(() => {
        if (this.phase !== 'question' || this.deck[this.roundIndex]?.id !== q.id) return;
        if (this.answers.has(p.id)) return;
        if (q.type === 'estimate') {
          const span = q.max - q.min;
          const noise = ((Math.random() + Math.random() + Math.random()) / 3 - 0.5) * 0.42 * span;
          const raw = q.answer + noise;
          const snapped = Math.round(raw / (q.step || 1)) * (q.step || 1);
          const guess = Math.min(q.max, Math.max(q.min, snapped));
          this.submitAnswer(p.token, guess);
        } else {
          const skill = p.skill || 0.72;
          const isRight = Math.random() < skill;
          let choice = q.correctIndex;
          if (!isRight) {
            const wrongs = q.options.map((_, i) => i).filter((i) => i !== q.correctIndex);
            choice = wrongs[Math.floor(Math.random() * wrongs.length)];
          }
          this.submitAnswer(p.token, choice);
        }
      }, delay);
    }
  }

  activatePowerup(playerToken, kind) {
    if (this.phase !== 'question') return;
    const id = this.tokenToId.get(playerToken);
    const p = this.players.get(id);
    const q = this.deck[this.roundIndex];
    if (!p || !q || this.answers.has(id)) return;

    if (kind === 'powerplay') {
      if (!p.powerups.powerplay || q.isVabank || this.powerplayActive.has(id)) return;
      p.powerups.powerplay = false;
      this.powerplayActive.add(id);
      this._emit();
    } else if (kind === 'fiftyfifty') {
      if (!p.powerups.fiftyfifty) return;
      if (q.type !== 'quiz' && q.type !== 'whois') return;
      if (this.fiftyFiftyUsedThisRound.has(id)) return;
      p.powerups.fiftyfifty = false;
      const wrongs = q.options.map((_, i) => i).filter((i) => i !== q.correctIndex);
      for (let i = wrongs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [wrongs[i], wrongs[j]] = [wrongs[j], wrongs[i]];
      }
      const eliminated = wrongs.slice(0, 2);
      this.fiftyFiftyUsedThisRound.set(id, eliminated);
      this.onPrivateMessage(playerToken, {
        type: 'fiftyfifty',
        roundIndex: this.roundIndex,
        eliminated
      });
      this._emit();
    }
  }

  submitAnswer(playerToken, value) {
    if (this.phase !== 'question') return;
    const id = this.tokenToId.get(playerToken);
    const p = this.players.get(id);
    const q = this.deck[this.roundIndex];
    if (!p || !q || this.answers.has(id)) return;

    let cleanVal = value;
    if (q.type === 'estimate') {
      const n = Number(value);
      if (!Number.isFinite(n)) return;
      cleanVal = Math.min(q.max, Math.max(q.min, n));
    } else {
      const idx = Number(value);
      if (!Number.isInteger(idx) || idx < 0 || idx >= q.options.length) return;
      cleanVal = idx;
    }

    this.answers.set(id, {
      value: cleanVal,
      ts: Date.now(),
      elapsedMs: Math.max(0, Date.now() - this.phaseStartedAt),
      clueStage: this.clueStage,
      powerplay: this.powerplayActive.has(id)
    });

    this._emit();

    const active = [...this.players.values()].filter((pl) => pl.connected);
    if (active.length > 0 && active.every((pl) => this.answers.has(pl.id))) {
      this._clearTimers();
      this._schedule(() => this._revealRound(), 400);
    }
  }

  _revealRound() {
    this._clearTimers();
    const q = this.deck[this.roundIndex];
    const dur = Math.max(1, this.phaseEndsAt - this.phaseStartedAt);
    const results = [];

    if (q.type === 'estimate') {
      const span = Math.max(1, q.max - q.min);
      const entries = [];
      for (const p of this.players.values()) {
        const ans = this.answers.get(p.id);
        if (!ans) {
          p.streak = 0;
          results.push({
            playerId: p.id,
            name: p.name,
            jerseyNumber: p.jerseyNumber,
            jerseyColor: p.jerseyColor,
            value: null,
            diff: null,
            delta: 0,
            correct: false,
            tag: 'Nestihl'
          });
          continue;
        }
        const diff = Math.abs(ans.value - q.answer);
        entries.push({ p, ans, diff });
      }
      entries.sort((a, b) => a.diff - b.diff || a.ans.elapsedMs - b.ans.elapsedMs);

      entries.forEach((entry, rankIdx) => {
        const { p, ans, diff } = entry;
        const relErr = diff / span;
        p.estimateAccuracyTotal += Math.max(0, 1 - relErr);
        p.estimateCount += 1;

        let base = 0;
        let tag = 'Mimo branku';
        let isGoal = false;

        if (diff === 0) {
          base = 1500;
          tag = 'ŠIBENICE! Přesně na bod!';
          isGoal = true;
        } else if (rankIdx === 0 && relErr <= 0.45) {
          base = 1000;
          tag = 'GÓL! Nejbližší tip';
          isGoal = true;
        } else if (rankIdx === 1 && relErr <= 0.45) {
          base = 650;
          tag = 'ASISTENCE (2. nejbližší)';
          isGoal = true;
        } else if (rankIdx === 2 && relErr <= 0.45) {
          base = 400;
          tag = '3. nejbližší';
          isGoal = true;
        } else if (relErr <= 0.12) {
          base = 300;
          tag = 'Tyčka! Těsný tip';
          isGoal = true;
        }

        if (isGoal) {
          p.streak += 1;
          p.bestStreak = Math.max(p.bestStreak, p.streak);
          p.correctCount += 1;
          if (ans.powerplay) {
            base *= 2;
            tag = `⚡ Přesilovka 2× • ${tag}`;
          }
        } else {
          p.streak = 0;
          if (ans.powerplay) tag = '2 minuty (Přesilovka nevyšla)';
        }

        p.score = Math.max(0, p.score + base);
        results.push({
          playerId: p.id,
          name: p.name,
          jerseyNumber: p.jerseyNumber,
          jerseyColor: p.jerseyColor,
          value: ans.value,
          diff,
          delta: base,
          correct: isGoal,
          powerplay: ans.powerplay,
          tag
        });
      });
    } else {
      for (const p of this.players.values()) {
        const ans = this.answers.get(p.id);
        const wager = q.isVabank ? (this.wagers.get(p.id) ?? 0) : 0;

        if (!ans) {
          p.streak = 0;
          const delta = q.isVabank ? -wager : 0;
          p.score = Math.max(0, p.score + delta);
          results.push({
            playerId: p.id,
            name: p.name,
            jerseyNumber: p.jerseyNumber,
            jerseyColor: p.jerseyColor,
            value: null,
            delta,
            correct: false,
            wager: q.isVabank ? wager : undefined,
            tag: q.isVabank ? `Vabank -${wager}` : 'Nestihl'
          });
          continue;
        }

        const isCorrect = ans.value === q.correctIndex;
        let delta = 0;
        let tag = 'Mimo';

        if (q.isVabank) {
          delta = isCorrect ? wager : -wager;
          tag = isCorrect ? `VABANK GÓL! +${wager}` : `Vabank nevyšel (${delta})`;
          if (isCorrect) {
            p.streak += 1;
            p.bestStreak = Math.max(p.bestStreak, p.streak);
            p.correctCount += 1;
          } else {
            p.streak = 0;
          }
        } else if (isCorrect) {
          p.streak += 1;
          p.bestStreak = Math.max(p.bestStreak, p.streak);
          p.correctCount += 1;
          if (ans.elapsedMs < p.fastestAnswerMs) p.fastestAnswerMs = ans.elapsedMs;

          let base = 600;
          if (q.type === 'whois') {
            base = ans.clueStage === 1 ? 1200 : ans.clueStage === 2 ? 850 : 500;
          } else {
            const speedRatio = Math.max(0, Math.min(1, 1 - ans.elapsedMs / dur));
            base = 600 + Math.round(speedRatio * 400);
          }

          const streakBonus = p.streak >= 3 ? 300 : p.streak === 2 ? 150 : 0;
          delta = base + streakBonus;
          if (ans.powerplay) {
            delta *= 2;
            tag = '⚡ Přesilovka 2×!';
          } else if (p.streak >= 3) {
            tag = `🔥 Hat-trick série (${p.streak}×)`;
          } else if (q.type === 'whois' && ans.clueStage === 1) {
            tag = 'První nápověda! (+1200)';
          } else {
            tag = 'Gól!';
          }
        } else {
          p.streak = 0;
          tag = ans.powerplay ? '2 minuty (Přesilovka nevyšla)' : 'Tyčka / Vedle';
        }

        p.score = Math.max(0, p.score + delta);
        results.push({
          playerId: p.id,
          name: p.name,
          jerseyNumber: p.jerseyNumber,
          jerseyColor: p.jerseyColor,
          value: ans.value,
          delta,
          correct: isCorrect,
          powerplay: ans.powerplay,
          wager: q.isVabank ? wager : undefined,
          tag
        });
      }
    }

    results.sort((a, b) => b.delta - a.delta);

    let drinkCallout = null;
    if (this.drinkMode) {
      if (q.isVabank) {
        const vabankWinners = results.filter((r) => r.correct && r.delta > 0);
        if (vabankWinners.length > 0) {
          drinkCallout = `🍻 ${vabankWinners[0].name} rozdává 2–3 loky komukoliv!`;
        } else {
          const missedNames = results.filter((r) => !r.correct).slice(0, 3).map((r) => r.name).join(', ');
          drinkCallout = missedNames
            ? `🍺 Vabank nevyšel: ${missedNames} dávají 2 loky!`
            : '🍻 Vabank bez poražených — na zdraví!';
        }
      } else if (q.type === 'estimate') {
        const exact = results.find((r) => r.diff === 0);
        if (exact) {
          drinkCallout = `🍻 ${exact.name} rozdává 2–3 loky komukoliv!`;
        } else {
          const guessed = results.filter((r) => r.value !== null && Number.isFinite(r.diff));
          if (guessed.length >= 2) {
            const sortedByDiff = [...guessed].sort((a, b) => a.diff - b.diff);
            const best = sortedByDiff[0];
            const worst = sortedByDiff[sortedByDiff.length - 1];
            drinkCallout = `🍺 ${worst.name} 2 loky (nejdál) • ${best.name} rozdává 1 lok!`;
          } else {
            const missed = results.filter((r) => !r.correct);
            if (missed.length > 0) {
              const names = missed.slice(0, 3).map((r) => r.name).join(', ');
              drinkCallout = `🍺 ${names}: ${q.isDrinkBonus ? '2 loky (Pivní buly)' : '1 lok'}`;
            } else {
              drinkCallout = '🍻 Všichni správně — ťukněte si na gól!';
            }
          }
        }
      } else {
        const hatTrick = results.find((r) => r.correct && (this.players.get(r.playerId)?.streak || 0) >= 3);
        const missed = results.filter((r) => !r.correct);
        if (hatTrick && missed.length > 0) {
          drinkCallout = `🔥 ${hatTrick.name} má hat-trick — ostatní 1 lok!`;
        } else if (missed.length === 0) {
          drinkCallout = '🍻 Všichni správně — ťukněte si na gól!';
        } else {
          const ppMiss = missed.filter((r) => r.powerplay);
          const regMiss = missed.filter((r) => !r.powerplay);
          if (ppMiss.length > 0 && regMiss.length === 0) {
            const names = ppMiss.slice(0, 3).map((r) => r.name).join(', ') + (ppMiss.length > 3 ? ` +${ppMiss.length - 3}` : '');
            drinkCallout = `🍺 ${names}: 2 loky (trestná!)`;
          } else if (ppMiss.length > 0) {
            const ppNames = ppMiss.slice(0, 2).map((r) => r.name).join(', ');
            const regNames = regMiss.slice(0, 2).map((r) => r.name).join(', ') + (regMiss.length > 2 ? ` +${regMiss.length - 2}` : '');
            drinkCallout = `🍺 ${ppNames}: 2 loky (trestná!) • ${regNames}: ${q.isDrinkBonus ? '2 loky' : '1 lok'}`;
          } else {
            const names = missed.slice(0, 3).map((r) => r.name).join(', ') + (missed.length > 3 ? ` +${missed.length - 3}` : '');
            drinkCallout = `🍺 ${names}: ${q.isDrinkBonus ? '2 loky (Pivní buly)' : '1 lok'}`;
          }
        }
      }
    }

    this.lastReveal = {
      questionId: q.id,
      type: q.type,
      prompt: q.prompt,
      fact: q.fact,
      correctIndex: q.correctIndex ?? null,
      correctText: q.options ? q.options[q.correctIndex] : `${q.answer} ${q.unit || ''}`.trim(),
      answer: q.answer ?? null,
      min: q.min ?? null,
      max: q.max ?? null,
      unit: q.unit ?? '',
      drinkCallout,
      results
    };

    this.phase = 'reveal';
    this.phaseStartedAt = Date.now();
    this.phaseEndsAt = this.autoAdvance ? this.phaseStartedAt + 7500 : 0;
    this._emit();

    if (this.autoAdvance) {
      this._schedule(() => {
        if (this.phase === 'reveal') this._advanceRound();
      }, 7500);
    }
  }

  _finishMatch() {
    this._clearTimers();
    this.phase = 'podium';
    this.phaseStartedAt = Date.now();
    this.phaseEndsAt = 0;

    const sorted = this._allPlayersSorted();
    const awards = [];
    if (sorted[0]) {
      awards.push({ title: 'MVP Zápasu', player: sorted[0].name, detail: `${sorted[0].score} bodů` });
    }
    const streakKing = [...sorted].sort((a, b) => b.bestStreak - a.bestStreak)[0];
    if (streakKing && streakKing.bestStreak >= 2) {
      awards.push({ title: 'Král série', player: streakKing.name, detail: `${streakKing.bestStreak} v řadě` });
    }
    const sniper = [...sorted]
      .filter((p) => p.estimateCount > 0)
      .sort((a, b) => b.estimateAccuracyTotal / b.estimateCount - a.estimateAccuracyTotal / a.estimateCount)[0];
    if (sniper) {
      const pct = Math.round((sniper.estimateAccuracyTotal / sniper.estimateCount) * 100);
      awards.push({ title: 'Ostrostřelec tipovačky', player: sniper.name, detail: `přesnost ${pct} %` });
    }
    const speedster = [...sorted]
      .filter((p) => Number.isFinite(p.fastestAnswerMs))
      .sort((a, b) => a.fastestAnswerMs - b.fastestAnswerMs)[0];
    if (speedster) {
      awards.push({ title: 'Rychlík na buly', player: speedster.name, detail: `${(speedster.fastestAnswerMs / 1000).toFixed(1)} s` });
    }

    if (this.drinkMode) {
      if (sorted.length >= 2) {
        this.podiumDrinkCallout = `🏆 ${sorted[0].name} rozdává 3 loky • ${sorted[sorted.length - 1].name} dává 2 loky za konec tabulky!`;
      } else if (sorted.length === 1) {
        this.podiumDrinkCallout = `🏆 ${sorted[0].name} vítězí — na zdraví šampione!`;
      } else {
        this.podiumDrinkCallout = null;
      }
    } else {
      this.podiumDrinkCallout = null;
    }

    this.awards = awards;
    this._emit();
  }

  getPublicState() {
    const q = this.roundIndex >= 0 && this.roundIndex < this.deck.length ? this.deck[this.roundIndex] : null;
    let publicQuestion = null;

    if (q && (this.phase === 'period_intro' || this.phase === 'wager' || this.phase === 'question' || this.phase === 'reveal')) {
      publicQuestion = {
        id: q.id,
        type: q.type,
        category: q.category,
        roundIndex: q.roundIndex,
        totalRounds: q.totalRounds,
        period: q.period,
        periodTitle: q.periodTitle,
        isVabank: q.isVabank,
        isDrinkBonus: Boolean(q.isDrinkBonus),
        prompt: this.phase === 'wager' ? null : q.prompt,
        options: this.phase === 'wager' ? null : (q.options || null),
        clues:
          this.phase === 'question' && q.type === 'whois'
            ? q.clues.slice(0, this.clueStage)
            : this.phase === 'reveal' && q.type === 'whois'
              ? q.clues
              : null,
        clueStage: q.type === 'whois' ? this.clueStage : null,
        min: q.min ?? null,
        max: q.max ?? null,
        step: q.step ?? null,
        unit: q.unit ?? ''
      };
    }

    const modeMeta = GAME_MODES.find((m) => m.id === this.mode);

    return {
      code: this.code,
      hostSessionId: this.hostSessionId,
      stateRev: this.stateRev,
      phase: this.phase,
      mode: this.mode,
      modeLabel: this.mode === 'custom' && this.customPack ? this.customPack.title : (modeMeta?.name || 'Plný zápas'),
      speed: this.speed,
      withBots: this.withBots,
      autoAdvance: this.autoAdvance,
      drinkMode: this.drinkMode,
      customPackTitle: this.customPack?.title || null,
      customPackCount: this.customPack?.questions?.length || 0,
      hostId: this.hostId,
      roundIndex: this.roundIndex,
      totalRounds: this.deck.length,
      serverNow: Date.now(),
      phaseStartedAt: this.phaseStartedAt,
      phaseEndsAt: this.phaseEndsAt,
      answeredIds: [...this.answers.keys()],
      wageredIds: [...this.wagers.keys()],
      powerplayIds: [...this.powerplayActive],
      question: publicQuestion,
      reveal: this.phase === 'reveal' ? this.lastReveal : null,
      podiumDrinkCallout: this.phase === 'podium' ? this.podiumDrinkCallout : null,
      awards: this.phase === 'podium' ? this.awards : [],
      players: this._allPlayersSorted().map((p) => ({
        id: p.id,
        name: p.name,
        jerseyNumber: p.jerseyNumber,
        jerseyColor: p.jerseyColor,
        score: p.score,
        streak: p.streak,
        bestStreak: p.bestStreak,
        correctCount: p.correctCount,
        powerups: { ...p.powerups },
        connected: p.connected,
        isBot: p.isBot,
        isHost: p.id === this.hostId
      }))
    };
  }
}
