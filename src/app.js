import QRCode from 'qrcode';
import {
  CATEGORY_LABELS,
  GAME_MODES,
  JERSEY_COLORS,
  QUESTION_BANK,
  TYPE_LABELS
} from './questions.js';
import {
  BulyGameEngine,
  generateRoomCode,
  generateToken,
  sanitizeCustomPack
} from './gameEngine.js';
import { RoomTransport } from './transport.js';
import { audio } from './audio.js';

const STORAGE_PROFILE = 'buly_profile_v1';
const STORAGE_PACKS = 'buly_custom_packs_v1';
const STORAGE_HOF = 'buly_hof_v1';
const STORAGE_SEEN = 'buly_seen_q_v1';
const SEEN_CAP = 900;
const STORAGE_TOKEN_PREFIX = 'buly_tok_';

const SLOT_LABELS = ['A', 'B', 'C', 'D'];
const SLOT_SHAPES = ['●', '▲', '◆', '■'];
const EMOTES = [
  { id: 'goal', icon: '🚨', label: '🚨 GÓL!' },
  { id: 'post', icon: '🏒', label: '🏒 TYČKA' },
  { id: 'ref', icon: '🦓', label: '🦓 SUDÍ!' },
  { id: 'fire', icon: '🔥', label: '🔥 RAUŠ' },
  { id: 'rip', icon: '💀', label: '💀 BÍDA' }
];

// =========================================================================
// App State
// =========================================================================
const appState = {
  screen: 'home', // 'home' | 'match'
  role: 'player', // 'host' | 'player' | 'tv'
  localOnly: false,
  profile: loadProfile(),
  customPacks: loadCustomPacks(),
  selectedPackId: null,
  roomCode: '',
  playerToken: '',
  joinCodePrefill: '',
  engine: null,
  transport: null,
  roomState: null,
  connState: 'local',
  connLabel: 'Připraveno',

  // Local UI round tracking
  lastRenderedPhaseKey: '',
  lastSoundPhaseKey: '',
  myEliminatedIndices: [],
  myEliminatedRound: -1,
  myLocalAnswerSentRound: -1,
  myLocalWagerSentRound: -1,
  draftEstimate: null,
  draftWager: null,
  lastTickSec: null,
  lastEmoteAt: 0,
  savedHofKey: '',
  tvQrSvg: '',
  studioEditDraft: null,
  toastTimer: null,
  timerInterval: null,
  lobbyHeartbeatInterval: null,
  guestRetryInterval: null,
  waitStartedAt: 0,
  waitTipTimer: null,
  waitTipShown: false,
  clockOffsetMs: 0,
  lastAutoJoinAt: 0
};

const rootEl = document.getElementById('app-root');
const connBadge = document.getElementById('conn-badge');
const connLabel = document.getElementById('conn-label');
const emoteStage = document.getElementById('emote-stage');
const srAnnouncer = document.getElementById('sr-announcer');
const toastRoot = document.getElementById('toast-root');
const soundBtn = document.getElementById('btn-toggle-sound');

// =========================================================================
// Utilities
// =========================================================================
function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota
  }
}

function loadProfile() {
  const saved = loadJson(STORAGE_PROFILE, null);
  return {
    name: saved?.name ? String(saved.name).slice(0, 20) : '',
    jerseyNumber: saved?.jerseyNumber ? Math.min(99, Math.max(1, Number(saved.jerseyNumber) || 68)) : 68,
    jerseyColor: JERSEY_COLORS.some((c) => c.id === saved?.jerseyColor) ? saved.jerseyColor : 'czech-red'
  };
}

function saveProfile() {
  saveJson(STORAGE_PROFILE, appState.profile);
}

function loadCustomPacks() {
  const list = loadJson(STORAGE_PACKS, []);
  return Array.isArray(list) ? list : [];
}

function saveCustomPacks() {
  saveJson(STORAGE_PACKS, appState.customPacks);
}

function loadHof() {
  const list = loadJson(STORAGE_HOF, []);
  return Array.isArray(list) ? list : [];
}

function loadSeenIds() {
  const list = loadJson(STORAGE_SEEN, []);
  return Array.isArray(list) ? list.filter((id) => typeof id === 'string') : [];
}

function markQuestionSeen(id) {
  if (!id || typeof id !== 'string') return;
  const list = loadSeenIds().filter((x) => x !== id);
  list.push(id);
  saveJson(STORAGE_SEEN, list.slice(-SEEN_CAP));
}

function resetSeenIds() {
  saveJson(STORAGE_SEEN, []);
}

function getRoomToken(code) {
  const key = STORAGE_TOKEN_PREFIX + code.toUpperCase();
  try {
    let tok = sessionStorage.getItem(key);
    if (!tok) {
      tok = generateToken();
      sessionStorage.setItem(key, tok);
    }
    return tok;
  } catch {
    return generateToken();
  }
}

function announce(msg) {
  srAnnouncer.textContent = '';
  setTimeout(() => { srAnnouncer.textContent = msg; }, 50);
}

function showToast(msg) {
  clearTimeout(appState.toastTimer);
  toastRoot.hidden = false;
  toastRoot.className = 'toast';
  toastRoot.textContent = msg;
  announce(msg);
  appState.toastTimer = setTimeout(() => {
    toastRoot.hidden = true;
  }, 2900);
}

function jerseyColors(colorId) {
  return JERSEY_COLORS.find((c) => c.id === colorId) || JERSEY_COLORS[0];
}

function jerseySvg(num, colorId, sizeClass = 'jersey-svg') {
  const c = jerseyColors(colorId);
  const labelNum = escapeHtml(num);
  return `<svg class="${sizeClass}" viewBox="0 0 80 80" aria-hidden="true">
    <path d="M22 14 L32 10 C35 16 45 16 48 10 L58 14 L74 28 L64 40 L56 33 L56 68 L24 68 L24 33 L16 40 L6 28 Z"
      fill="${c.primary}" stroke="${c.trim}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M24 58 L56 58" stroke="${c.trim}" stroke-width="4"/>
    <path d="M24 64 L56 64" stroke="${c.accent}" stroke-width="2" opacity="0.65"/>
    <text x="40" y="47" text-anchor="middle" fill="${c.accent}"
      font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="26">${labelNum}</text>
  </svg>`;
}

function buildShareUrl(roomCode, mode = 'room') {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  if (mode === 'tv') {
    url.searchParams.set('tv', roomCode);
  } else {
    url.searchParams.set('room', roomCode);
  }
  return url.toString();
}

function mapConnText(state) {
  const map = {
    online: 'Živě',
    local: 'Sólo režim',
    connecting: 'Připojuji…',
    reconnecting: 'Obnovuji…',
    offline: 'Offline'
  };
  return map[state] || 'Připraveno';
}

function updateConnBadge(state, label) {
  appState.connState = state;
  appState.connLabel = label || '';
  if (appState.screen === 'home') {
    connBadge.hidden = true;
    return;
  }
  connBadge.hidden = false;
  connBadge.dataset.state = state;
  connLabel.textContent = mapConnText(state);
}

function updateSoundButton() {
  soundBtn.innerHTML = `<span aria-hidden="true">${audio.muted ? '🔇' : '🔊'}</span>`;
  soundBtn.setAttribute('aria-pressed', String(!audio.muted));
  soundBtn.setAttribute('aria-label', audio.muted ? 'Zvuk vypnutý — zapnout' : 'Zvuk zapnutý — vypnout');
}

function getMePlayer() {
  const rs = appState.roomState;
  if (!rs || appState.role === 'tv') return null;
  if (appState.engine) {
    const id = appState.engine.tokenToId.get(appState.playerToken);
    return rs.players.find((p) => p.id === id) || null;
  }
  // Guest resolves own player via stored playerId or matching name/number
  if (appState.myPlayerId) {
    const found = rs.players.find((p) => p.id === appState.myPlayerId);
    if (found) return found;
  }
  return rs.players.find(
    (p) => !p.isBot && p.name === appState.profile.name && p.jerseyNumber === appState.profile.jerseyNumber
  ) || null;
}

function isHost() {
  const me = getMePlayer();
  return appState.role === 'host' || Boolean(me?.isHost);
}

function renderWithTransition(updateFn, focusHeadingId = null) {
  const run = () => {
    updateFn();
    if (focusHeadingId) {
      const h = document.getElementById(focusHeadingId);
      h?.focus({ preventScroll: true });
    }
  };
  if (!document.startViewTransition) {
    run();
    return;
  }
  try {
    const t = document.startViewTransition(run);
    t.finished.catch(() => {}).finally(() => {
      if (focusHeadingId) {
        document.getElementById(focusHeadingId)?.focus({ preventScroll: true });
      }
    });
  } catch {
    run();
  }
}

// =========================================================================
// Native Dialog Helpers (Modern Web Guidance + Safari fallback)
// =========================================================================
function setupDialogs() {
  const dialogs = document.querySelectorAll('dialog');
  dialogs.forEach((dialog) => {
    dialog.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => dialog.close());
    });
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });
    // Safari fallback for closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype) && dialog.getAttribute('closedby') === 'any') {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
      dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e)) dialog.close(); });
    }
  });
}

// =========================================================================
// Form ARIA-invalid sync (Modern Web Guidance :user-invalid)
// =========================================================================
function setupValidationSync() {
  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const syncAria = (el, announceErr = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    let invalid = false;
    try {
      invalid = el.matches(':user-invalid');
    } catch {
      invalid = false;
    }
    el.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    linkError(el, invalid);
    if (invalid && announceErr && el.dataset.error) {
      const msgEl = document.getElementById(el.dataset.error);
      if (msgEl) announce(msgEl.textContent.trim());
    }
  };

  document.addEventListener('blur', (e) => syncAria(e.target, true), true);
  document.addEventListener('input', (e) => {
    if (e.target.hasAttribute?.('aria-invalid')) syncAria(e.target, false);
  });
  document.addEventListener('invalid', (e) => syncAria(e.target, true), true);
}

// =========================================================================
// Emote Stage
// =========================================================================
function spawnEmote(emoteId, senderName) {
  const meta = EMOTES.find((e) => e.id === emoteId);
  if (!meta) return;
  const el = document.createElement('div');
  el.className = 'floating-emote';
  el.style.insetInlineStart = `${12 + Math.random() * 68}%`;
  el.textContent = `${meta.label} — ${senderName || 'Fanoušek'}`;
  emoteStage.appendChild(el);
  setTimeout(() => el.remove(), 2550);
}

function sendEmote(emoteId) {
  const now = Date.now();
  if (now - appState.lastEmoteAt < 1100) return;
  appState.lastEmoteAt = now;
  const name = appState.profile.name || 'Hráč';
  if (appState.transport) {
    appState.transport.sendEmote(emoteId, name);
  }
  spawnEmote(emoteId, name);
  if (emoteId === 'goal') audio.playGoalHorn();
  else if (emoteId === 'ref') audio.playWhistle();
}

// =========================================================================
// Session & Room Lifecycle
// =========================================================================
function leaveSession(goHome = true) {
  if (appState.transport && appState.role === 'player' && appState.roomCode) {
    appState.transport.sendAction({ type: 'leave' });
  }
  appState.transport?.close();
  appState.transport = null;
  appState.engine?.destroy();
  appState.engine = null;
  appState.roomState = null;
  appState.roomCode = '';
  appState.myPlayerId = null;
  appState.role = 'player';
  appState.localOnly = false;
  appState.lastRenderedPhaseKey = '';
  appState.lastSoundPhaseKey = '';
  appState.myEliminatedIndices = [];
  appState.myEliminatedRound = -1;
  appState.myLocalAnswerSentRound = -1;
  appState.myLocalWagerSentRound = -1;
  appState.draftEstimate = null;
  appState.draftWager = null;
  appState.tvQrSvg = '';
  document.body.classList.remove('tv-mode', 'in-match');
  clearInterval(appState.timerInterval);
  appState.timerInterval = null;
  clearInterval(appState.lobbyHeartbeatInterval);
  appState.lobbyHeartbeatInterval = null;
  clearInterval(appState.guestRetryInterval);
  appState.guestRetryInterval = null;
  clearTimeout(appState.waitTipTimer);
  appState.waitTipTimer = null;
  appState.waitStartedAt = 0;
  appState.waitTipShown = false;

  if (goHome) {
    appState.screen = 'home';
    connBadge.hidden = true;
    renderWithTransition(renderHome, 'view-heading');
  }
}

function extractRoomCode(raw) {
  const str = String(raw || '').trim();
  const match = str.match(/[?&](?:room|tv)=([A-Za-z0-9]{4})/i);
  if (match) return match[1].toUpperCase();
  return str.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
}

function startHostHeartbeat() {
  clearInterval(appState.lobbyHeartbeatInterval);
  appState.lobbyHeartbeatInterval = setInterval(() => {
    if (appState.role !== 'host' || appState.localOnly || !appState.engine || !appState.transport) return;
    if (appState.engine.phase === 'lobby') {
      appState.transport.publishState(appState.engine.getPublicState());
    }
  }, 6000);
}

function startGuestRetryLoop() {
  clearInterval(appState.guestRetryInterval);
  clearTimeout(appState.waitTipTimer);
  appState.waitStartedAt = Date.now();
  appState.waitTipShown = false;

  appState.waitTipTimer = setTimeout(() => {
    if (!appState.roomState && appState.screen === 'match' && appState.role !== 'host') {
      appState.waitTipShown = true;
      renderMatchView();
    }
  }, 8000);

  appState.guestRetryInterval = setInterval(() => {
    if (appState.role === 'host' || !appState.transport || appState.screen !== 'match') return;
    if (appState.role === 'tv') {
      if (!appState.roomState) {
        appState.transport.sendAction({ type: 'sync' });
      }
      return;
    }
    const rs = appState.roomState;
    const needJoin = !rs || (!getMePlayer() && rs.phase !== 'podium');
    if (needJoin) {
      appState.lastAutoJoinAt = Date.now();
      appState.transport.sendAction({
        type: 'join',
        name: appState.profile.name,
        jerseyNumber: appState.profile.jerseyNumber,
        jerseyColor: appState.profile.jerseyColor
      });
    }
  }, 2500);
}

function ensureValidProfileName() {
  const nameInput = document.getElementById('profile-name');
  const numInput = document.getElementById('profile-number');
  if (nameInput) appState.profile.name = nameInput.value.trim().slice(0, 20);
  if (numInput) appState.profile.jerseyNumber = Math.min(99, Math.max(1, parseInt(numInput.value, 10) || 68));
  if (!appState.profile.name) {
    if (nameInput) {
      nameInput.setCustomValidity('Zadej přezdívku.');
      nameInput.reportValidity();
      nameInput.setCustomValidity('');
    }
    showToast('Nejdřív si zadej přezdívku na dres.');
    return false;
  }
  saveProfile();
  return true;
}

function handleHostAction(msg) {
  if (!appState.engine || !msg || typeof msg !== 'object') return;
  const tok = msg.playerToken;
  switch (msg.type) {
    case 'sync': {
      if (msg.name && tok && !appState.engine.tokenToId.has(tok)) {
        const p = appState.engine.joinPlayer({
          token: tok,
          name: msg.name,
          jerseyNumber: msg.jerseyNumber,
          jerseyColor: msg.jerseyColor
        });
        if (p && p.id && !p.error) {
          appState.transport?.sendPrivate(tok, { type: 'joined', playerId: p.id });
        }
      }
      appState.transport?.publishState(appState.engine.getPublicState());
      break;
    }
    case 'join': {
      const p = appState.engine.joinPlayer({
        token: tok,
        name: msg.name,
        jerseyNumber: msg.jerseyNumber,
        jerseyColor: msg.jerseyColor
      });
      if (p && p.id && !p.error) {
        appState.transport?.sendPrivate(tok, { type: 'joined', playerId: p.id });
        audio.playFaceoff();
      } else if (p?.error) {
        appState.transport?.sendPrivate(tok, { type: 'error', message: p.error });
      }
      break;
    }
    case 'leave':
      appState.engine.leavePlayer(tok);
      break;
    case 'answer':
      appState.engine.submitAnswer(tok, msg.value);
      break;
    case 'wager':
      appState.engine.submitWager(tok, msg.amount);
      break;
    case 'powerup':
      appState.engine.activatePowerup(tok, msg.kind);
      break;
    default:
      break;
  }
}

function onIncomingRoomState(state) {
  if (!state || typeof state !== 'object') return;
  if (state.serverNow) {
    appState.clockOffsetMs = state.serverNow - Date.now();
  }
  clearTimeout(appState.waitTipTimer);
  appState.waitTipTimer = null;
  appState.waitTipShown = false;
  appState.roomState = state;
  if (appState.role === 'player' && state.phase === 'lobby' && !getMePlayer()) {
    const now = Date.now();
    if (now - appState.lastAutoJoinAt > 2500) {
      appState.lastAutoJoinAt = now;
      appState.transport?.sendAction({
        type: 'join',
        name: appState.profile.name,
        jerseyNumber: appState.profile.jerseyNumber,
        jerseyColor: appState.profile.jerseyColor
      });
    }
  }
  handlePhaseEffects(state);
  renderMatchView();
}

function handlePhaseEffects(state) {
  const key = `${state.phase}:${state.roundIndex}:${state.question?.clueStage || 0}`;
  if (state.phase === 'period_intro' && appState.lastSoundPhaseKey !== `intro:${state.roundIndex}`) {
    appState.lastSoundPhaseKey = `intro:${state.roundIndex}`;
    audio.playFaceoff();
    announce(state.question?.periodTitle || 'Začíná další třetina');
  } else if (state.phase === 'question' && appState.lastSoundPhaseKey !== `q:${state.roundIndex}`) {
    appState.lastSoundPhaseKey = `q:${state.roundIndex}`;
    appState.lastTickSec = null;
    appState.draftEstimate = null;
    appState.myLocalAnswerSentRound = -1;
    if (state.question?.type === 'estimate') {
      const mid = Math.round(((state.question.min + state.question.max) / 2) / (state.question.step || 1)) * (state.question.step || 1);
      appState.draftEstimate = mid;
    }
    audio.playWhistle();
    announce(`Otázka ${(state.roundIndex || 0) + 1}: ${state.question?.prompt || ''}`);
  } else if (state.phase === 'reveal' && appState.lastSoundPhaseKey !== `rev:${state.roundIndex}`) {
    appState.lastSoundPhaseKey = `rev:${state.roundIndex}`;
    markQuestionSeen(state.reveal?.questionId);
    const me = getMePlayer();
    const myRes = me ? state.reveal?.results?.find((r) => r.playerId === me.id) : null;
    if (myRes?.correct) {
      if (myRes.delta >= 1000) audio.playGoalHorn();
      else audio.playCorrect();
      announce(`Správně! +${myRes.delta} bodů.`);
    } else if (me) {
      audio.playWrong();
      announce(`Vedle. Správná odpověď: ${state.reveal?.correctText || ''}`);
    } else {
      audio.playWhistle();
    }
  } else if (state.phase === 'podium' && appState.lastSoundPhaseKey !== 'podium') {
    appState.lastSoundPhaseKey = 'podium';
    audio.playFanfare();
    saveMatchToHof(state);
    announce('Konec zápasu! Vyhlášení výsledků.');
  } else if (state.phase === 'wager' && appState.lastSoundPhaseKey !== `wager:${state.roundIndex}`) {
    appState.lastSoundPhaseKey = `wager:${state.roundIndex}`;
    appState.myLocalWagerSentRound = -1;
    const me = getMePlayer();
    const maxBet = Math.max(me?.score || 0, 1000);
    appState.draftWager = Math.round((maxBet * 0.5) / 50) * 50;
    audio.playGoalHorn();
  }
  if (appState.lastRenderedPhaseKey !== key && state.phase === 'lobby') {
    appState.lastSoundPhaseKey = '';
    appState.savedHofKey = '';
  }
}

function saveMatchToHof(state) {
  const key = `${state.code}-${state.players.map((p) => `${p.name}:${p.score}`).join('|')}`;
  if (appState.savedHofKey === key) return;
  appState.savedHofKey = key;
  const hof = loadHof();
  hof.unshift({
    id: Date.now(),
    date: new Date().toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric' }),
    modeLabel: state.modeLabel || 'Plný zápas',
    code: state.code,
    standings: state.players.slice(0, 8).map((p) => ({
      name: p.name,
      jerseyNumber: p.jerseyNumber,
      score: p.score
    }))
  });
  saveJson(STORAGE_HOF, hof.slice(0, 25));
}

function startTimerLoop() {
  clearInterval(appState.timerInterval);
  appState.timerInterval = setInterval(() => {
    const rs = appState.roomState;
    if (!rs || !rs.phaseEndsAt || (rs.phase !== 'question' && rs.phase !== 'wager')) return;
    const now = Date.now() + (appState.role === 'host' ? 0 : (appState.clockOffsetMs || 0));
    const total = Math.max(1, rs.phaseEndsAt - rs.phaseStartedAt);
    const left = Math.max(0, rs.phaseEndsAt - now);
    const ratio = left / total;
    const sec = Math.ceil(left / 1000);

    const fill = document.getElementById('hud-timer-fill');
    const secEl = document.getElementById('hud-timer-sec');
    if (fill) {
      fill.style.transform = `scaleX(${ratio.toFixed(4)})`;
      fill.dataset.urgent = String(sec <= 5);
    }
    if (secEl) {
      secEl.textContent = `${sec} s`;
      secEl.dataset.urgent = String(sec <= 5);
    }
    if (sec <= 5 && sec > 0 && sec !== appState.lastTickSec && rs.phase === 'question') {
      appState.lastTickSec = sec;
      audio.playTick(sec <= 3);
    }
  }, 100);
}

async function generateTvQr(code) {
  try {
    appState.tvQrSvg = await QRCode.toString(buildShareUrl(code, 'room'), {
      type: 'svg',
      margin: 1,
      color: { dark: '#0b1119', light: '#ffffff' }
    });
    const slot = document.getElementById('tv-qr-slot');
    if (slot) slot.innerHTML = appState.tvQrSvg;
  } catch {
    // ignore
  }
}

function createRoom({ solo = false } = {}) {
  if (!ensureValidProfileName()) return;
  audio.unlock();
  leaveSession(false);

  const code = generateRoomCode(4);
  const tok = getRoomToken(code);
  appState.roomCode = code;
  appState.playerToken = tok;
  appState.role = 'host';
  appState.localOnly = solo;
  appState.screen = 'match';

  const engine = new BulyGameEngine({
    code,
    onStateChange: (state) => {
      appState.roomState = state;
      if (appState.transport && !solo) {
        appState.transport.publishState(state);
      }
      handlePhaseEffects(state);
      renderMatchView();
    },
    onPrivateMessage: (targetToken, payload) => {
      if (targetToken === tok) {
        onPrivateEvent(payload);
      } else {
        appState.transport?.sendPrivate(targetToken, payload);
      }
    }
  });
  appState.engine = engine;

  const me = engine.joinPlayer({
    token: tok,
    name: appState.profile.name,
    jerseyNumber: appState.profile.jerseyNumber,
    jerseyColor: appState.profile.jerseyColor,
    isHost: true
  });
  appState.myPlayerId = me.id;

  if (solo) {
    engine.configureLobby(tok, { mode: 'sprint', withBots: true, speed: 'normal' });
  }

  appState.transport = new RoomTransport({
    roomCode: code,
    role: 'host',
    playerToken: tok,
    localOnly: solo,
    onAction: handleHostAction,
    onEmote: (msg) => spawnEmote(msg.emoteId, msg.senderName),
    onStatus: (st, label) => {
      updateConnBadge(st, label);
    },
    onAnyChannelOpen: () => {
      if (appState.engine && !solo) {
        appState.transport?.publishState(appState.engine.getPublicState());
      }
    },
    onResume: () => {
      if (appState.engine && !solo) {
        appState.transport?.publishState(appState.engine.getPublicState());
      }
    }
  });

  startTimerLoop();

  if (solo) {
    engine.startMatch(tok, { excludeIds: loadSeenIds() });
  } else {
    startHostHeartbeat();
    appState.transport.publishState(engine.getPublicState());
    renderWithTransition(renderMatchView, 'view-heading');
  }
}

function joinRoom(rawCode) {
  if (!ensureValidProfileName()) return;
  const code = extractRoomCode(rawCode);
  if (code.length < 4) {
    showToast('Zadej 4místný kód zápasu.');
    return;
  }
  audio.unlock();
  leaveSession(false);

  const tok = getRoomToken(code);
  appState.roomCode = code;
  appState.playerToken = tok;
  appState.role = 'player';
  appState.localOnly = false;
  appState.screen = 'match';

  const sendJoin = () => {
    appState.lastAutoJoinAt = Date.now();
    appState.transport?.sendAction({
      type: 'join',
      name: appState.profile.name,
      jerseyNumber: appState.profile.jerseyNumber,
      jerseyColor: appState.profile.jerseyColor
    });
  };

  appState.transport = new RoomTransport({
    roomCode: code,
    role: 'player',
    playerToken: tok,
    onState: onIncomingRoomState,
    onEmote: (msg) => spawnEmote(msg.emoteId, msg.senderName),
    onPrivate: onPrivateEvent,
    onStatus: (st, label) => {
      updateConnBadge(st, label);
      const hintEl = document.getElementById('wait-conn-status');
      if (hintEl) hintEl.textContent = appState.connLabel ? `${mapConnText(st)} (${appState.connLabel})` : mapConnText(st);
    },
    onAnyChannelOpen: () => {
      sendJoin();
    },
    onResume: () => {
      if (!appState.roomState || !getMePlayer()) {
        sendJoin();
      } else {
        appState.transport?.sendAction({ type: 'sync' });
      }
    }
  });

  // Immediate join for 0ms local BroadcastChannel tabs & ntfy POST
  sendJoin();

  startTimerLoop();
  startGuestRetryLoop();
  renderWithTransition(renderMatchView, 'view-heading');
}

function openTvMode(rawCode) {
  const code = extractRoomCode(rawCode);
  if (code.length < 4) {
    showToast('Zadej 4místný kód zápasu pro Kostku.');
    return;
  }
  leaveSession(false);
  appState.roomCode = code;
  appState.playerToken = `tv-${generateToken()}`;
  appState.role = 'tv';
  appState.localOnly = false;
  appState.screen = 'match';
  document.body.classList.add('tv-mode');

  appState.transport = new RoomTransport({
    roomCode: code,
    role: 'tv',
    playerToken: appState.playerToken,
    onState: onIncomingRoomState,
    onEmote: (msg) => spawnEmote(msg.emoteId, msg.senderName),
    onStatus: (st, label) => updateConnBadge(st, label),
    onAnyChannelOpen: () => {
      appState.transport?.sendAction({ type: 'sync' });
    },
    onResume: () => {
      appState.transport?.sendAction({ type: 'sync' });
    }
  });

  generateTvQr(code);
  startTimerLoop();
  startGuestRetryLoop();
  renderWithTransition(renderMatchView, 'view-heading');
}

function onPrivateEvent(msg) {
  if (!msg) return;
  if (msg.type === 'joined' && msg.playerId) {
    appState.myPlayerId = msg.playerId;
    renderMatchView();
  } else if (msg.type === 'fiftyfifty' && Array.isArray(msg.eliminated)) {
    appState.myEliminatedRound = msg.roundIndex;
    appState.myEliminatedIndices = msg.eliminated;
    audio.playCorrect();
    showToast('50/50 aktivováno — dvě špatné možnosti vyřazeny!');
    renderMatchView();
  } else if (msg.type === 'error' && msg.message) {
    showToast(msg.message);
  }
}

// =========================================================================
// Actions sent from UI
// =========================================================================
function sendAnswer(val) {
  const rs = appState.roomState;
  if (!rs || rs.phase !== 'question') return;
  if (appState.myLocalAnswerSentRound === rs.roundIndex) return;
  appState.myLocalAnswerSentRound = rs.roundIndex;
  audio.playFaceoff();

  if (appState.engine) {
    appState.engine.submitAnswer(appState.playerToken, val);
  } else {
    appState.transport?.sendAction({ type: 'answer', value: val });
    renderMatchView();
  }
}

function sendWager(amount) {
  const rs = appState.roomState;
  if (!rs || rs.phase !== 'wager') return;
  appState.myLocalWagerSentRound = rs.roundIndex;
  audio.playFaceoff();
  if (appState.engine) {
    appState.engine.submitWager(appState.playerToken, amount);
  } else {
    appState.transport?.sendAction({ type: 'wager', amount });
    renderMatchView();
  }
}

function sendPowerup(kind) {
  if (appState.engine) {
    appState.engine.activatePowerup(appState.playerToken, kind);
    if (kind === 'powerplay') showToast('⚡ Přesilovka 2× aktivní! Teď hlavně trefit.');
  } else {
    appState.transport?.sendAction({ type: 'powerup', kind });
    if (kind === 'powerplay') showToast('⚡ Přesilovka 2× aktivní!');
  }
}

// =========================================================================
// Render: HOME (Mobile-First, Zero Clutter, Fits 390x740 Without Scrolling)
// =========================================================================
function renderHome() {
  document.title = 'BULY! · Hokejový kvíz a tipovačka';
  document.body.classList.remove('in-match');
  connBadge.hidden = true;
  const p = appState.profile;

  const swatches = JERSEY_COLORS.map((c) => `
    <button type="button" class="swatch-btn" data-color="${c.id}"
      style="background:${c.primary}; border-color:${c.trim};"
      aria-label="${escapeHtml(c.name)}"
      aria-pressed="${p.jerseyColor === c.id}"></button>
  `).join('');

  const hasPrefill = appState.joinCodePrefill.length === 4;

  rootEl.innerHTML = `
    <section class="home-shell">
      <div class="home-tagline">
        <h1 id="view-heading" tabindex="-1">Hokejová párty</h1>
        <div class="home-stat home-meta-pair tabular">
          <span>${QUESTION_BANK.length.toLocaleString('cs-CZ')} otázek</span>
          <span class="home-meta-sep" aria-hidden="true"></span>
          <span>Zdarma</span>
        </div>
      </div>

      <div class="home-grid-desktop">
        <div class="panel identity-compact">
          <div class="jersey-row">
            <div class="jersey-preview" id="jersey-live-preview">
              ${jerseySvg(p.jerseyNumber, p.jerseyColor)}
            </div>
            <div class="identity-inputs">
              <div class="field">
                <label for="profile-name">Přezdívka</label>
                <input id="profile-name" class="input" type="text" maxlength="20" required
                  placeholder="např. Kuba" value="${escapeHtml(p.name)}"
                  autocomplete="nickname" data-error="name-err">
                <span id="name-err" class="error-msg">Zadej přezdívku.</span>
              </div>
              <div class="field">
                <label for="profile-number">Číslo dresu</label>
                <input id="profile-number" class="input tabular" type="number" min="1" max="99" step="1"
                  value="${p.jerseyNumber}" style="text-align:center;">
              </div>
            </div>
          </div>
          <div class="swatch-row" role="group" aria-label="Barva dresu">${swatches}</div>
        </div>

        <div class="stack-sm">
          <form id="join-form" class="panel panel-tight" novalidate>
            ${hasPrefill ? `<div class="invite-pill">Pozvánka do kabiny <strong>${escapeHtml(appState.joinCodePrefill)}</strong>: zadej jméno a vstup</div>` : ''}
            <div class="field" style="margin-block-end:0.35rem;">
              <label for="join-code-input">Připojit se kódem kabiny</label>
            </div>
            <div class="join-row">
              <div class="field">
                <input id="join-code-input" class="input input-code" type="text" minlength="4"
                  required pattern="[A-Za-z0-9]{4}" placeholder="ABCD"
                  value="${escapeHtml(appState.joinCodePrefill)}" data-error="join-err" autocomplete="off">
                <span id="join-err" class="error-msg">Zadej 4 znaky.</span>
              </div>
              <button type="submit" class="btn ${hasPrefill ? 'btn-primary' : 'btn-secondary'}">Vstoupit</button>
            </div>
          </form>

          <div class="cta-stack">
            <button type="button" id="btn-create-room" class="btn btn-primary btn-lg btn-block">Vytvořit kabinu (s partou)</button>
            <button type="button" id="btn-solo" class="btn btn-gold btn-lg btn-block">Sólo vs. Legendy</button>
          </div>
        </div>
      </div>

      <div class="home-secondary-row">
        <div class="home-modes-strip">
          <span>Rychlé buly</span>
          <span>Tipovačka na přesno</span>
          <span>Rozhodčí</span>
          <span>Kdo je to?</span>
          <span>Vabank</span>
        </div>
        <button type="button" id="btn-open-tv-home" class="btn btn-ghost btn-sm">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="15"/><polyline points="17 2 12 7 7 2"/></svg>
          Režim Kostka (TV)
        </button>
      </div>
    </section>
  `;

  const nameEl = document.getElementById('profile-name');
  const numEl = document.getElementById('profile-number');
  const joinInput = document.getElementById('join-code-input');
  const preview = document.getElementById('jersey-live-preview');

  if (hasPrefill && !p.name) {
    setTimeout(() => nameEl?.focus({ preventScroll: true }), 40);
  }

  const updatePreview = () => {
    const n = Math.min(99, Math.max(1, parseInt(numEl.value, 10) || 68));
    appState.profile.jerseyNumber = n;
    preview.innerHTML = jerseySvg(n, appState.profile.jerseyColor);
    saveProfile();
  };

  nameEl.addEventListener('input', () => {
    appState.profile.name = nameEl.value.slice(0, 20);
    saveProfile();
  });
  numEl.addEventListener('input', updatePreview);

  joinInput?.addEventListener('input', () => {
    const clean = extractRoomCode(joinInput.value);
    if (joinInput.value !== clean) joinInput.value = clean;
  });
  joinInput?.addEventListener('paste', (e) => {
    const text = e.clipboardData?.getData('text') || '';
    if (text) {
      e.preventDefault();
      joinInput.value = extractRoomCode(text);
    }
  });

  rootEl.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.profile.jerseyColor = btn.dataset.color;
      rootEl.querySelectorAll('.swatch-btn').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      updatePreview();
    });
  });

  document.getElementById('btn-create-room').addEventListener('click', () => createRoom({ solo: false }));
  document.getElementById('btn-solo').addEventListener('click', () => createRoom({ solo: true }));

  document.getElementById('join-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('join-code-input');
    input.value = extractRoomCode(input.value);
    if (!input.checkValidity()) {
      input.reportValidity();
      return;
    }
    joinRoom(input.value);
  });

  document.getElementById('btn-open-tv-home').addEventListener('click', () => {
    const code = extractRoomCode(document.getElementById('join-code-input').value);
    openTvMode(code);
  });
}

// =========================================================================
// Render: MATCH (Lobby / Intro / Wager / Question / Reveal / Podium)
// =========================================================================
function shortPeriodLabel(q) {
  if (!q) return '';
  if (q.isVabank || q.period === 4) return 'VABANK';
  return `${q.period || 1}. TŘETINA`;
}

function renderMatchView() {
  const rs = appState.roomState;
  if (!rs) {
    document.body.classList.add('in-match');
    const connText = appState.connLabel ? `${mapConnText(appState.connState)} (${appState.connLabel})` : mapConnText(appState.connState);
    rootEl.innerHTML = `
      <div class="panel" style="text-align:center; padding:1.6rem 1rem; display:grid; gap:0.75rem;">
        <h1 id="view-heading" tabindex="-1" style="font-size:1.9rem; text-transform:uppercase;">Připojuji ${escapeHtml(appState.roomCode)}…</h1>
        <p id="wait-conn-status" class="text-muted" style="font-size:0.88rem; margin:0;">${escapeHtml(connText)}</p>
        ${appState.waitTipShown ? `<p class="hint" style="margin:0; color:#ffe39b;">Ověř kód kabiny a že hostitel má otevřenou stránku BULY! na svém telefonu.</p>` : ''}
        <div class="row-wrap" style="justify-content:center;">
          <button type="button" class="btn btn-primary" id="btn-retry-conn">Zkusit znovu</button>
          <button type="button" class="btn btn-ghost" id="btn-cancel-wait">Zpět na úvod</button>
        </div>
      </div>
    `;
    document.getElementById('btn-retry-conn')?.addEventListener('click', () => {
      appState.transport?.reconnectNow();
      if (appState.role === 'tv') {
        appState.transport?.sendAction({ type: 'sync' });
      } else {
        appState.lastAutoJoinAt = Date.now();
        appState.transport?.sendAction({
          type: 'join',
          name: appState.profile.name,
          jerseyNumber: appState.profile.jerseyNumber,
          jerseyColor: appState.profile.jerseyColor
        });
      }
      showToast('Zkouším obnovit spojení…');
    });
    document.getElementById('btn-cancel-wait')?.addEventListener('click', () => leaveSession(true));
    return;
  }

  document.body.classList.toggle('in-match', rs.phase !== 'lobby');
  document.title = `BULY! ${rs.code} — ${rs.modeLabel}`;
  updateConnBadge(appState.connState, appState.connLabel);

  const phaseKey = `${rs.phase}:${rs.roundIndex}:${rs.question?.clueStage || 0}`;
  const isNewPhase = phaseKey !== appState.lastRenderedPhaseKey;
  appState.lastRenderedPhaseKey = phaseKey;

  if (rs.phase === 'lobby') {
    renderLobby(rs);
  } else if (rs.phase === 'period_intro') {
    renderPeriodIntro(rs);
  } else if (rs.phase === 'wager') {
    renderWager(rs);
  } else if (rs.phase === 'question') {
    if (!isNewPhase && rs.question?.type === 'estimate' && document.getElementById('est-range')) {
      updateLockCounterOnly(rs);
      return;
    }
    renderQuestion(rs);
  } else if (rs.phase === 'reveal') {
    renderReveal(rs);
  } else if (rs.phase === 'podium') {
    renderPodium(rs);
  }
}

function renderLobby(rs) {
  const host = isHost();
  const isTv = appState.role === 'tv';

  const rosterHtml = rs.players.map((pl) => {
    const c = jerseyColors(pl.jerseyColor);
    return `
      <li class="roster-chip">
        <span class="jersey-dot" style="background:${c.primary}; color:${c.accent};" aria-hidden="true">${pl.jerseyNumber}</span>
        <span>${escapeHtml(pl.name)}${pl.isHost ? ' ★' : ''}</span>
      </li>
    `;
  }).join('');

  const modeButtons = GAME_MODES.map((m) => `
    <button type="button" class="mode-btn" data-mode="${m.id}" aria-pressed="${rs.mode === m.id}" ${host ? '' : 'disabled'}>
      <span class="mode-btn-title">${escapeHtml(m.name)}</span>
      <span class="mode-btn-sub">${m.rounds} kol</span>
    </button>
  `).join('');

  const customPackOpts = appState.customPacks.map((pack) => `
    <option value="${escapeHtml(pack.id)}" ${rs.mode === 'custom' && rs.customPackTitle === pack.title ? 'selected' : ''}>
      ${escapeHtml(pack.title)} (${pack.questions.length})
    </option>
  `).join('');

  rootEl.innerHTML = `
    <div class="lobby-wrap">
      <section class="room-banner">
        <div>
          <div class="room-code-label">${isTv ? 'TV Kostka: kód' : 'Kód kabiny'}</div>
          <h1 id="view-heading" tabindex="-1" class="room-code-value tabular">${escapeHtml(rs.code)}</h1>
        </div>
        ${isTv ? `<div class="tv-qr-card" id="tv-qr-slot" role="img" aria-label="QR kód">${appState.tvQrSvg || '<span>QR…</span>'}</div>` : `
          <div class="room-share-actions">
            <button type="button" class="btn btn-gold btn-sm" id="btn-show-qr">QR</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-copy-invite">Sdílet</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-leave-room" aria-label="Odejít">✕</button>
          </div>
        `}
      </section>

      <section class="panel panel-tight">
        <div class="row-between">
          <strong class="section-heading-sm">Soupiska (${rs.players.length})</strong>
          ${!isTv && !host ? `<span class="hint">Čekáme na start…</span>` : ''}
        </div>
        ${rs.players.length ? `<ul class="roster-chips">${rosterHtml}</ul>` : `<p class="hint" style="margin-block-start:0.4rem;">Přidejte se kódem ${escapeHtml(rs.code)}</p>`}
      </section>

      <section class="panel panel-tight">
        <strong class="section-heading-sm">Režim hry</strong>
        <div class="mode-grid">${modeButtons}</div>

        ${appState.customPacks.length && host ? `
          <div class="field" style="margin-block-end:0.55rem;">
            <label for="lobby-custom-pack">Vlastní balíček</label>
            <select id="lobby-custom-pack" class="select">
              <option value="">Klasický režim</option>
              ${customPackOpts}
            </select>
          </div>
        ` : ''}

        <div class="lobby-controls-row">
          <div class="segmented" role="group" aria-label="Tempo kola">
            <button type="button" class="seg-btn" data-speed="fast" aria-pressed="${rs.speed === 'fast'}" ${host ? '' : 'disabled'}>Blesk</button>
            <button type="button" class="seg-btn" data-speed="normal" aria-pressed="${rs.speed === 'normal'}" ${host ? '' : 'disabled'}>Normál</button>
            <button type="button" class="seg-btn" data-speed="relaxed" aria-pressed="${rs.speed === 'relaxed'}" ${host ? '' : 'disabled'}>Klídek</button>
          </div>

          <div class="toggle-pills">
            <button type="button" class="btn btn-sm ${rs.withBots ? 'btn-green' : 'btn-ghost'}" id="btn-toggle-bots" aria-pressed="${rs.withBots}" ${host ? '' : 'disabled'}>
              AI ${rs.withBots ? 'zap' : 'vyp'}
            </button>
            <button type="button" class="btn btn-sm ${rs.autoAdvance ? 'btn-green' : 'btn-ghost'}" id="btn-toggle-auto" aria-pressed="${rs.autoAdvance}" ${host ? '' : 'disabled'}>
              Auto ${rs.autoAdvance ? 'zap' : 'vyp'}
            </button>
            <button type="button" class="btn btn-sm ${rs.drinkMode ? 'btn-gold' : 'btn-ghost'}" id="btn-toggle-drink" aria-pressed="${Boolean(rs.drinkMode)}" aria-label="Volitelný pivní režim" ${host ? '' : 'disabled'}>
              Pivní ${rs.drinkMode ? 'zap' : 'vyp'}
            </button>
          </div>
        </div>
      </section>

      <div class="sticky-dock">
        ${host ? `
          <button type="button" class="btn btn-primary btn-lg btn-block" id="btn-start-match">Vhodit buly &amp; začít!</button>
        ` : `
          <p class="hint" style="text-align:center; padding-block:0.4rem;">Rozhodčí za chvíli vhodí úvodní buly…</p>
        `}
      </div>
    </div>
  `;

  if (isTv && !appState.tvQrSvg) generateTvQr(rs.code);

  document.getElementById('btn-show-qr')?.addEventListener('click', () => openQrDialog(rs.code));
  document.getElementById('btn-copy-invite')?.addEventListener('click', async () => {
    const url = buildShareUrl(rs.code, 'room');
    if (navigator.share) {
      try {
        await navigator.share({ title: `BULY! ${rs.code}`, text: `Pojď na hokej! Kód: ${rs.code}`, url });
        return;
      } catch {
        // fallback copy
      }
    }
    copyInviteLink(rs.code);
  });
  document.getElementById('btn-leave-room')?.addEventListener('click', () => leaveSession(true));

  if (host && appState.engine) {
    rootEl.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.engine.configureLobby(appState.playerToken, { mode: btn.dataset.mode, customPack: null });
      });
    });
    document.getElementById('lobby-custom-pack')?.addEventListener('change', (e) => {
      const id = e.target.value;
      if (!id) {
        appState.engine.configureLobby(appState.playerToken, { mode: 'full', customPack: null });
        return;
      }
      const found = appState.customPacks.find((p) => p.id === id);
      if (found) {
        appState.engine.configureLobby(appState.playerToken, { mode: 'custom', customPack: found });
      }
    });
    rootEl.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.engine.configureLobby(appState.playerToken, { speed: btn.dataset.speed });
      });
    });
    document.getElementById('btn-toggle-bots')?.addEventListener('click', () => {
      appState.engine.configureLobby(appState.playerToken, { withBots: !rs.withBots });
    });
    document.getElementById('btn-toggle-auto')?.addEventListener('click', () => {
      appState.engine.configureLobby(appState.playerToken, { autoAdvance: !rs.autoAdvance });
    });
    document.getElementById('btn-toggle-drink')?.addEventListener('click', () => {
      appState.engine.configureLobby(appState.playerToken, { drinkMode: !rs.drinkMode });
    });
    document.getElementById('btn-start-match')?.addEventListener('click', () => {
      audio.unlock();
      appState.engine.startMatch(appState.playerToken, { excludeIds: loadSeenIds() });
    });
  }
}

function renderHudHtml(rs) {
  const me = getMePlayer();
  const q = rs.question;
  return `
    <div class="hud-bar">
      <div class="hud-group">
        <span class="hud-period">${escapeHtml(shortPeriodLabel(q))}</span>
        <span class="hud-round tabular">${(rs.roundIndex ?? 0) + 1}/${rs.totalRounds}</span>
      </div>
      <div class="hud-group">
        ${me ? `<span class="hud-score tabular">${me.score} b.${me.streak >= 2 ? ` 🔥${me.streak}` : ''}</span>` : ''}
        ${rs.phaseEndsAt ? `<span id="hud-timer-sec" class="timer-seconds tabular">-- s</span>` : ''}
      </div>
    </div>
    ${rs.phaseEndsAt ? `
      <div class="timer-track" aria-hidden="true">
        <div id="hud-timer-fill" class="timer-fill"></div>
      </div>
    ` : ''}
  `;
}

function renderPeriodIntro(rs) {
  rootEl.innerHTML = `
    <section class="period-intro">
      <p class="period-intro-kicker">Kabina ${escapeHtml(rs.code)}</p>
      <h1 id="view-heading" tabindex="-1">${escapeHtml(rs.question?.periodTitle || 'Další třetina!')}</h1>
    </section>
  `;
}

function renderWager(rs) {
  const me = getMePlayer();
  const isTv = appState.role === 'tv';
  const maxBet = Math.max(me?.score || 0, 1000);
  const locked = me ? rs.wageredIds.includes(me.id) || appState.myLocalWagerSentRound === rs.roundIndex : false;
  if (appState.draftWager === null || appState.draftWager > maxBet) {
    appState.draftWager = Math.round((maxBet * 0.5) / 50) * 50;
  }

  rootEl.innerHTML = `
    ${renderHudHtml(rs)}
    <section class="panel wager-panel">
      <p class="q-meta q-meta-center">Finálový nájezd: ${escapeHtml(CATEGORY_LABELS[rs.question?.category] || 'Hokej')}</p>
      <h1 id="view-heading" tabindex="-1" class="wager-heading">Vabank sázka!</h1>

      ${isTv ? `
        <p class="text-muted">Hráči sázejí na mobilech…</p>
        <div class="tv-lock-pills">${renderTvLockPillsHtml(rs, rs.wageredIds)}</div>
      ` : locked ? `
        <div class="locked-wait">✓ Sázka uzamčena! Čekáme na ostatní…</div>
      ` : `
        <div class="estimate-readout">
          <span class="estimate-value tabular" id="wager-readout">${appState.draftWager}</span>
          <span class="estimate-unit">/ ${maxBet} b.</span>
        </div>
        <input id="wager-range" class="estimate-range" type="range" min="0" max="${maxBet}" step="50" value="${appState.draftWager}" aria-label="Výše sázky">
        <div class="wager-presets">
          <button type="button" class="btn btn-ghost btn-sm" data-pct="0">0</button>
          <button type="button" class="btn btn-ghost btn-sm" data-pct="0.25">25 %</button>
          <button type="button" class="btn btn-ghost btn-sm" data-pct="0.5">50 %</button>
          <button type="button" class="btn btn-gold btn-sm" data-pct="1">ALL-IN</button>
        </div>
        <button type="button" id="btn-submit-wager" class="btn btn-primary btn-lg btn-block">Potvrdit sázku</button>
      `}
      <div class="lock-counter tabular" id="lock-counter">✓ ${rs.wageredIds.length}/${rs.players.length}</div>
    </section>
  `;

  if (!isTv && !locked) {
    const range = document.getElementById('wager-range');
    const readout = document.getElementById('wager-readout');
    range?.addEventListener('input', () => {
      appState.draftWager = Number(range.value);
      readout.textContent = String(appState.draftWager);
    });
    rootEl.querySelectorAll('[data-pct]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Math.round((maxBet * Number(btn.dataset.pct)) / 50) * 50;
        appState.draftWager = Math.min(maxBet, val);
        range.value = String(appState.draftWager);
        readout.textContent = String(appState.draftWager);
      });
    });
    document.getElementById('btn-submit-wager')?.addEventListener('click', () => {
      sendWager(appState.draftWager);
    });
  }
}

function renderTvLockPillsHtml(rs, lockedIds) {
  return rs.players.map((p) => {
    const ok = lockedIds.includes(p.id);
    return `<span class="lock-chip" data-locked="${ok}">${ok ? '✓ ' : ''}${escapeHtml(p.name)}</span>`;
  }).join('');
}

function updateLockCounterOnly(rs) {
  const ids = rs.phase === 'wager' ? rs.wageredIds : rs.answeredIds;
  const counter = document.getElementById('lock-counter');
  if (counter) counter.textContent = `✓ ${ids.length}/${rs.players.length}`;
  const pills = document.getElementById('tv-lock-pills');
  if (pills) pills.innerHTML = renderTvLockPillsHtml(rs, ids);
}

function renderQuestion(rs) {
  const q = rs.question;
  if (!q) return;
  const me = getMePlayer();
  const isTv = appState.role === 'tv';
  const hasAnswered = me ? rs.answeredIds.includes(me.id) || appState.myLocalAnswerSentRound === rs.roundIndex : false;
  const ppActive = me ? rs.powerplayIds.includes(me.id) : false;
  const elim = appState.myEliminatedRound === rs.roundIndex ? appState.myEliminatedIndices : [];

  const catLabel = CATEGORY_LABELS[q.category] || 'Hokej';
  const typeLabel = TYPE_LABELS[q.type] || 'Otázka';

  let cluesHtml = '';
  let clueMeta = '';
  if (q.type === 'whois' && Array.isArray(q.clues)) {
    const pts = [1200, 850, 500];
    const currentPts = pts[Math.max(0, q.clues.length - 1)] || 500;
    clueMeta = `Nápověda ${q.clues.length}/3 • ${currentPts} b.`;
    cluesHtml = `<ol class="clues-stack">${q.clues.map((c, i) => `
      <li class="clue-card"><span class="clue-num">${i + 1}.</span>${escapeHtml(c)}</li>
    `).join('')}</ol>`;
  }

  let inputHtml = '';
  if (q.type === 'estimate') {
    if (isTv) {
      inputHtml = `<p class="text-muted" style="text-align:center; font-size:1.15rem;">Tipuje se číslo (${q.min}–${q.max} ${escapeHtml(q.unit)})</p>`;
    } else if (hasAnswered) {
      inputHtml = `<div class="locked-wait">✓ Tip vystřelen! Čekáme na odpískání…</div>`;
    } else {
      const step = q.step || 1;
      const val = appState.draftEstimate ?? Math.round((q.min + q.max) / 2);
      inputHtml = `
        <div class="estimate-box">
          <div class="estimate-readout">
            <span id="est-readout" class="estimate-value tabular">${val}</span>
            <span class="estimate-unit">${escapeHtml(q.unit)}</span>
          </div>
          <input id="est-range" class="estimate-range" type="range" min="${q.min}" max="${q.max}" step="${step}" value="${val}" aria-label="Odhad v jednotkách ${escapeHtml(q.unit)}">
          <div class="estimate-bounds tabular">
            <span>${q.min}</span>
            <span>${q.max}</span>
          </div>
          <div class="estimate-fine-row">
            <button type="button" class="btn btn-ghost btn-sm" data-step="${-step * 10}">−${step * 10}</button>
            <button type="button" class="btn btn-ghost btn-sm" data-step="${-step}">−${step}</button>
            <input id="est-num" class="input estimate-num-input tabular" type="number" min="${q.min}" max="${q.max}" step="${step}" value="${val}" aria-label="Přesné číslo">
            <button type="button" class="btn btn-ghost btn-sm" data-step="${step}">+${step}</button>
            <button type="button" class="btn btn-ghost btn-sm" data-step="${step * 10}">+${step * 10}</button>
          </div>
          <button type="button" id="btn-submit-est" class="btn btn-primary btn-lg btn-block">Odeslat tip</button>
        </div>
      `;
    }
  } else {
    const opts = q.options || [];
    const colsClass = q.type === 'whois'
      ? 'cols-2-always'
      : q.type === 'referee'
        ? (opts.length === 2 ? 'cols-2' : 'cols-3')
        : 'cols-2';
    inputHtml = `<div class="options-grid ${colsClass}">${opts.map((opt, idx) => {
      const isElim = elim.includes(idx);
      const disabled = isTv || hasAnswered || isElim;
      if (q.type === 'referee') {
        return `<button type="button" class="opt-btn opt-referee" data-opt="${idx}" data-slot="${idx}" data-eliminated="${isElim}" ${disabled ? 'disabled' : ''}>
          <span>${escapeHtml(opt)}</span>
        </button>`;
      }
      return `<button type="button" class="opt-btn" data-opt="${idx}" data-slot="${idx}" data-eliminated="${isElim}" ${disabled ? 'disabled' : ''}>
        <span class="opt-badge" aria-hidden="true">${SLOT_LABELS[idx] || idx + 1}</span>
        <span><span class="visually-hidden">${SLOT_SHAPES[idx]} </span>${escapeHtml(opt)}</span>
      </button>`;
    }).join('')}</div>`;
    if (hasAnswered && !isTv) {
      inputHtml += `<div class="locked-wait">✓ Odpověď zamčena! Čekáme na ostatní…</div>`;
    }
  }

  const canPowerups = me && !isTv && !hasAnswered && !q.isVabank;
  const can50 = canPowerups && (q.type === 'quiz' || q.type === 'whois') && me.powerups.fiftyfifty;

  rootEl.innerHTML = `
    ${renderHudHtml(rs)}
    <section class="panel q-panel">
      <div class="q-meta">
        <span>${escapeHtml(catLabel)}: ${escapeHtml(q.isVabank ? 'Vabank' : typeLabel)}${rs.drinkMode && q.isDrinkBonus ? ' (pivní buly)' : ''}</span>
        ${clueMeta ? `<span>${escapeHtml(clueMeta)}</span>` : ''}
      </div>
      <h1 id="view-heading" tabindex="-1" class="q-prompt">${escapeHtml(q.prompt)}</h1>
      ${cluesHtml}
      ${inputHtml}
      <div class="q-util-row">
        <div class="powerup-group">
          ${canPowerups ? `
            <button type="button" class="powerup-btn" id="btn-pp" data-active="${ppActive}" ${me.powerups.powerplay && !ppActive ? '' : 'disabled'}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              ${ppActive ? '2× aktivní' : '2×'}
            </button>
          ` : ''}
          ${canPowerups && (q.type === 'quiz' || q.type === 'whois') ? `
            <button type="button" class="powerup-btn" id="btn-5050" ${can50 ? '' : 'disabled'}>50/50</button>
          ` : ''}
        </div>
        <span class="lock-counter tabular" id="lock-counter">✓ ${rs.answeredIds.length}/${rs.players.length}</span>
      </div>
      <div class="tv-lock-pills" id="tv-lock-pills">${renderTvLockPillsHtml(rs, rs.answeredIds)}</div>
    </section>
  `;

  document.getElementById('btn-pp')?.addEventListener('click', () => sendPowerup('powerplay'));
  document.getElementById('btn-5050')?.addEventListener('click', () => sendPowerup('fiftyfifty'));

  rootEl.querySelectorAll('[data-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.dataset.selected = 'true';
      sendAnswer(Number(btn.dataset.opt));
    });
  });

  if (q.type === 'estimate' && !isTv && !hasAnswered) {
    const range = document.getElementById('est-range');
    const num = document.getElementById('est-num');
    const readout = document.getElementById('est-readout');
    const syncVal = (raw) => {
      const clamped = Math.min(q.max, Math.max(q.min, Number(raw) || q.min));
      appState.draftEstimate = clamped;
      range.value = String(clamped);
      num.value = String(clamped);
      readout.textContent = String(clamped);
    };
    range?.addEventListener('input', () => syncVal(range.value));
    num?.addEventListener('input', () => syncVal(num.value));
    rootEl.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => syncVal((appState.draftEstimate ?? q.min) + Number(btn.dataset.step)));
    });
    document.getElementById('btn-submit-est')?.addEventListener('click', () => {
      sendAnswer(appState.draftEstimate ?? q.min);
    });
  }
}

function renderRinkScale(reveal) {
  const min = reveal.min;
  const max = reveal.max;
  const span = Math.max(1, max - min);
  const pct = (v) => Math.max(5, Math.min(95, ((v - min) / span) * 100));

  const targetLeft = pct(reveal.answer);
  const pinsHtml = reveal.results
    .filter((r) => r.value !== null && Number.isFinite(r.value))
    .map((r, i) => {
      const c = jerseyColors(r.jerseyColor);
      const lift = (i % 2) * -22;
      return `
        <div class="rink-pin" style="inset-inline-start:${pct(r.value).toFixed(2)}%; transform:translate(-50%, ${lift}px);" title="${escapeHtml(r.name)}: ${r.value}">
          <span class="rink-pin-num" style="background:${c.primary}; color:${c.accent};">#${r.jerseyNumber}</span>
          <span class="rink-pin-val tabular">${r.value}</span>
        </div>
      `;
    }).join('');

  return `
    <div class="rink-scale-wrap" aria-label="Srovnání tipů na ledové ose">
      <div class="rink-axis">
        <div class="rink-goal-line" style="inset-inline-start:${targetLeft.toFixed(2)}%;"></div>
        <div class="rink-goal-label tabular" style="inset-inline-start:${targetLeft.toFixed(2)}%;">CÍL ${reveal.answer}</div>
        ${pinsHtml}
      </div>
      <div class="rink-bounds-labels tabular">
        <span>${min}</span>
        <span>${max} ${escapeHtml(reveal.unit)}</span>
      </div>
    </div>
  `;
}

function renderReveal(rs) {
  const rev = rs.reveal;
  if (!rev) return;
  const me = getMePlayer();
  const host = isHost();
  const isTv = appState.role === 'tv';
  const myRes = me ? rev.results.find((r) => r.playerId === me.id) : null;
  const isLast = rs.roundIndex + 1 >= rs.totalRounds;
  const verdictOk = myRes ? myRes.correct : null;

  // On mobile, show top 4 + own row if ranked below 4
  const maxShow = isTv ? 8 : 4;
  let visiblePlayers = rs.players.slice(0, maxShow).map((pl, idx) => ({ pl, idx }));
  if (me && !visiblePlayers.some((x) => x.pl.id === me.id)) {
    const myIdx = rs.players.findIndex((p) => p.id === me.id);
    if (myIdx >= 0) visiblePlayers.push({ pl: rs.players[myIdx], idx: myIdx });
  }

  const scoreboardRows = visiblePlayers.map(({ pl, idx }) => {
    const r = rev.results.find((x) => x.playerId === pl.id);
    const c = jerseyColors(pl.jerseyColor);
    const delta = r?.delta ?? 0;
    const deltaStr = delta > 0 ? `+${delta}` : String(delta);
    return `
      <li class="score-row" data-me="${Boolean(me && pl.id === me.id)}">
        <span class="score-rank tabular ${idx === 0 ? 'score-rank-1' : ''}">${idx + 1}</span>
        <span class="jersey-dot" style="background:${c.primary}; color:${c.accent};" aria-hidden="true">${pl.jerseyNumber}</span>
        <div class="score-name-wrap">
          <div class="score-name">${escapeHtml(pl.name)}</div>
          <div class="score-tag">${escapeHtml(r?.tag || '')}${rev.type === 'estimate' && r?.value !== null ? ` • ${r.value}` : ''}</div>
        </div>
        <span class="score-delta tabular" data-pos="${delta > 0}" data-neg="${delta < 0}">${deltaStr}</span>
        <span class="score-total tabular">${pl.score}</span>
      </li>
    `;
  }).join('');

  rootEl.innerHTML = `
    ${renderHudHtml(rs)}
    <section class="panel reveal-panel">
      <div class="verdict-banner" ${verdictOk === null ? '' : `data-ok="${verdictOk}"`}>
        <h1 id="view-heading" tabindex="-1" class="verdict-title">
          ${verdictOk === null ? 'Verdikt' : verdictOk ? `✓ ${escapeHtml(myRes.tag)}${myRes.delta > 0 ? ` (+${myRes.delta})` : ''}` : `✕ ${escapeHtml(myRes.tag)}`}
        </h1>
        <p class="verdict-answer">${escapeHtml(rev.correctText)}</p>
      </div>

      ${rs.drinkMode && rev.drinkCallout ? `<div class="drink-callout">${escapeHtml(rev.drinkCallout)}</div>` : ''}

      ${rev.type === 'estimate' ? renderRinkScale(rev) : ''}

      <div class="fact-box">${escapeHtml(rev.fact)}</div>

      <ol class="scoreboard-list">${scoreboardRows}</ol>
    </section>

    <div class="reveal-dock">
      ${!isTv ? `<div class="emote-icons">${EMOTES.map((e) => `<button type="button" class="emote-btn" data-emote="${e.id}" aria-label="${escapeHtml(e.label)}">${e.icon}</button>`).join('')}</div>` : '<span></span>'}
      ${host ? `
        <button type="button" id="btn-next-round" class="btn btn-primary">
          ${isLast ? 'Výsledky' : 'Další buly'}
        </button>
      ` : `<span class="hint">${rs.autoAdvance ? 'Další za chvíli…' : 'Čekáme…'}</span>`}
    </div>
  `;

  document.getElementById('btn-next-round')?.addEventListener('click', () => {
    appState.engine?.nextRound(appState.playerToken);
  });

  rootEl.querySelectorAll('[data-emote]').forEach((btn) => {
    btn.addEventListener('click', () => sendEmote(btn.dataset.emote));
  });
}

function renderPodium(rs) {
  const top3 = [rs.players[1] || null, rs.players[0] || null, rs.players[2] || null];
  const places = [2, 1, 3];
  const host = isHost();

  const podiumHtml = top3.map((pl, idx) => {
    if (!pl) return '<div></div>';
    const place = places[idx];
    return `
      <div class="podium-step" data-place="${place}">
        <span class="podium-place tabular">${place}.</span>
        <div class="podium-jersey">${jerseySvg(pl.jerseyNumber, pl.jerseyColor)}</div>
        <strong class="podium-name">${escapeHtml(pl.name)}</strong>
        <span class="tabular podium-score">${pl.score}</span>
      </div>
    `;
  }).join('');

  const awardsHtml = (rs.awards || []).map((a) => `
    <div class="award-card">
      <div class="award-title">${escapeHtml(a.title)}</div>
      <div class="award-player">${escapeHtml(a.player)}</div>
      <div class="award-detail">${escapeHtml(a.detail)}</div>
    </div>
  `).join('');

  const allRows = rs.players.map((pl, idx) => {
    const c = jerseyColors(pl.jerseyColor);
    return `
      <li class="score-row">
        <span class="score-rank tabular ${idx === 0 ? 'score-rank-1' : ''}">${idx + 1}</span>
        <span class="jersey-dot" style="background:${c.primary}; color:${c.accent};" aria-hidden="true">${pl.jerseyNumber}</span>
        <div class="score-name-wrap">
          <div class="score-name">${escapeHtml(pl.name)}</div>
          <div class="score-tag">${pl.correctCount} tref, série ${pl.bestStreak}×</div>
        </div>
        <span></span>
        <span class="score-total tabular">${pl.score}</span>
      </li>
    `;
  }).join('');

  rootEl.innerHTML = `
    <section class="panel stack-sm">
      <div class="text-center">
        <p class="q-meta q-meta-center">Konečná siréna: ${escapeHtml(rs.modeLabel)}</p>
        <h1 id="view-heading" tabindex="-1" class="podium-heading">Konec zápasu!</h1>
      </div>

      ${rs.drinkMode && rs.podiumDrinkCallout ? `<div class="drink-callout text-center">${escapeHtml(rs.podiumDrinkCallout)}</div>` : ''}

      <div class="podium-wrap">${podiumHtml}</div>
      ${awardsHtml ? `<div class="awards-grid">${awardsHtml}</div>` : ''}
      <ol class="scoreboard-list">${allRows}</ol>

      <div class="row-wrap podium-actions">
        ${host ? `<button type="button" id="btn-rematch" class="btn btn-primary">Odveta</button>` : ''}
        <button type="button" id="btn-podium-hof" class="btn btn-gold">Síň slávy</button>
        <button type="button" id="btn-podium-home" class="btn btn-ghost">Úvod</button>
      </div>
    </section>
  `;

  document.getElementById('btn-rematch')?.addEventListener('click', () => {
    appState.engine?.returnToLobby(appState.playerToken);
  });
  document.getElementById('btn-podium-hof')?.addEventListener('click', openHofDialog);
  document.getElementById('btn-podium-home')?.addEventListener('click', () => leaveSession(true));
}

// =========================================================================
// Dialogs: QR / Share, Hall of Fame, Custom Pack Studio
// =========================================================================
async function openQrDialog(code) {
  const dialog = document.getElementById('qr-dialog');
  const joinUrl = buildShareUrl(code, 'room');
  document.getElementById('qr-room-code').textContent = code;
  document.getElementById('qr-join-url').value = joinUrl;
  const target = document.getElementById('qr-svg-target');
  target.innerHTML = 'Generuji QR…';
  try {
    target.innerHTML = await QRCode.toString(joinUrl, {
      type: 'svg',
      margin: 1,
      color: { dark: '#0b1119', light: '#ffffff' }
    });
  } catch {
    target.textContent = code;
  }
  dialog.showModal();
}

async function copyInviteLink(code) {
  const url = buildShareUrl(code, 'room');
  try {
    await navigator.clipboard.writeText(url);
    showToast(`Odkaz pro kabinu ${code} zkopírován!`);
  } catch {
    showToast(`Kód zápasu: ${code}`);
  }
}

function openHofDialog() {
  const dialog = document.getElementById('hof-dialog');
  const body = document.getElementById('hof-body');
  const hof = loadHof();
  if (!hof.length) {
    body.innerHTML = `<p class="text-muted">Zatím tu není žádný odehraný zápas. Odehraj třeba rychlý sólo trénink a tabulka se objeví tady.</p>`;
  } else {
    body.innerHTML = hof.map((entry) => `
      <div class="panel panel-tight hof-entry-panel">
        <div class="row-between hof-entry-head">
          <strong>${escapeHtml(entry.modeLabel)}: ${escapeHtml(entry.code)}</strong>
          <span class="hint">${escapeHtml(entry.date)}</span>
        </div>
        <ol class="scoreboard-list">
          ${entry.standings.slice(0, 5).map((s, idx) => `
            <li class="row-between hof-entry-row">
              <span><strong>${idx + 1}.</strong> ${escapeHtml(s.name)} <span class="hint">#${s.jerseyNumber}</span></span>
              <strong class="tabular text-gold">${s.score} b.</strong>
            </li>
          `).join('')}
        </ol>
      </div>
    `).join('');
  }
  dialog.showModal();
}

function openPacksDialog() {
  appState.studioEditDraft = null;
  renderPacksStudio();
  document.getElementById('packs-dialog').showModal();
}

function renderPacksStudio() {
  const body = document.getElementById('packs-body');
  if (appState.studioEditDraft) {
    const draft = appState.studioEditDraft;
    body.innerHTML = `
      <div class="stack-md">
        <div class="row-between">
          <strong style="font-size:1.1rem;">${draft.isNew ? 'Nový balíček' : 'Úprava balíčku'}</strong>
          <button type="button" class="btn btn-ghost" id="studio-back">Zpět na seznam</button>
        </div>
        <div class="field">
          <label for="studio-title">Název balíčku</label>
          <input id="studio-title" class="input" type="text" maxlength="60" placeholder="např. Naše hospoda NHL speciál" value="${escapeHtml(draft.title)}">
        </div>

        <div class="stack-sm">
          <strong style="font-size:0.9rem;">Přidané otázky (${draft.questions.length})</strong>
          ${draft.questions.length ? draft.questions.map((q, i) => `
            <div class="studio-q-item">
              <div style="min-inline-size:0;">
                <div style="font-weight:700; font-size:0.9rem;">${i + 1}. ${escapeHtml(q.prompt)}</div>
                <div class="hint">${escapeHtml(TYPE_LABELS[q.type] || q.type)}</div>
              </div>
              <button type="button" class="btn btn-danger" data-del-q="${i}" style="min-block-size:36px; padding:0.3rem 0.6rem;">Smazat</button>
            </div>
          `).join('') : `<p class="hint">Zatím žádná otázka. Přidej první níže.</p>`}
        </div>

        <form id="studio-add-q-form" class="panel panel-tight stack-sm" style="background:var(--bg-panel);">
          <strong style="font-size:0.95rem;">Přidat otázku</strong>
          <div class="field">
            <label for="sq-type">Typ</label>
            <select id="sq-type" class="select">
              <option value="quiz">Kvíz (4 možnosti)</option>
              <option value="estimate">Tipovačka na přesno (číslo)</option>
              <option value="referee">Rozhodčí (Ano / Ne)</option>
            </select>
          </div>
          <div class="field">
            <label for="sq-prompt">Otázka</label>
            <input id="sq-prompt" class="input" type="text" required maxlength="220" placeholder="Napiš hokejovou otázku…">
          </div>
          <div id="sq-extra"></div>
          <div class="field">
            <label for="sq-fact">Vysvětlení (zobrazí se po odhalení)</label>
            <input id="sq-fact" class="input" type="text" maxlength="220" placeholder="např. Správně, protože…">
          </div>
          <button type="submit" class="btn btn-secondary">Přidat otázku do balíčku</button>
        </form>

        <button type="button" id="studio-save-pack" class="btn btn-primary btn-lg btn-block">Uložit balíček</button>
      </div>
    `;

    const extra = document.getElementById('sq-extra');
    const typeSel = document.getElementById('sq-type');
    const renderExtra = () => {
      const t = typeSel.value;
      if (t === 'estimate') {
        extra.innerHTML = `
          <div class="row-wrap">
            <div class="field" style="flex:1 1 90px;"><label for="sq-ans">Správné číslo</label><input id="sq-ans" class="input" type="number" required></div>
            <div class="field" style="flex:1 1 80px;"><label for="sq-min">Min</label><input id="sq-min" class="input" type="number" value="0" required></div>
            <div class="field" style="flex:1 1 80px;"><label for="sq-max">Max</label><input id="sq-max" class="input" type="number" value="100" required></div>
            <div class="field" style="flex:1 1 80px;"><label for="sq-unit">Jednotka</label><input id="sq-unit" class="input" type="text" placeholder="gólů"></div>
          </div>
        `;
      } else if (t === 'referee') {
        extra.innerHTML = `
          <div class="field"><label for="sq-o0">Možnost 1</label><input id="sq-o0" class="input" type="text" value="GÓL / ANO" required></div>
          <div class="field"><label for="sq-o1">Možnost 2</label><input id="sq-o1" class="input" type="text" value="NEPLATÍ / NE" required></div>
          <div class="field"><label for="sq-corr">Správná odpověď</label>
            <select id="sq-corr" class="select"><option value="0">Možnost 1</option><option value="1">Možnost 2</option></select>
          </div>
        `;
      } else {
        extra.innerHTML = `
          <div class="field"><label for="sq-o0">A</label><input id="sq-o0" class="input" type="text" required></div>
          <div class="field"><label for="sq-o1">B</label><input id="sq-o1" class="input" type="text" required></div>
          <div class="field"><label for="sq-o2">C</label><input id="sq-o2" class="input" type="text" required></div>
          <div class="field"><label for="sq-o3">D</label><input id="sq-o3" class="input" type="text" required></div>
          <div class="field"><label for="sq-corr">Správná možnost</label>
            <select id="sq-corr" class="select"><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select>
          </div>
        `;
      }
    };
    renderExtra();
    typeSel.addEventListener('change', renderExtra);

    document.getElementById('studio-title').addEventListener('input', (e) => { draft.title = e.target.value; });
    document.getElementById('studio-back').addEventListener('click', () => {
      appState.studioEditDraft = null;
      renderPacksStudio();
    });
    body.querySelectorAll('[data-del-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        draft.questions.splice(Number(btn.dataset.delQ), 1);
        renderPacksStudio();
      });
    });
    document.getElementById('studio-add-q-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const t = typeSel.value;
      const prompt = document.getElementById('sq-prompt').value.trim();
      const fact = document.getElementById('sq-fact').value.trim() || 'Otázka od party.';
      if (!prompt) return;
      if (t === 'estimate') {
        const answer = Number(document.getElementById('sq-ans').value);
        const min = Number(document.getElementById('sq-min').value);
        const max = Number(document.getElementById('sq-max').value);
        const unit = document.getElementById('sq-unit').value.trim();
        if (!Number.isFinite(answer) || !Number.isFinite(min) || !Number.isFinite(max) || min >= max) {
          showToast('Zkontroluj meze Min < Max.');
          return;
        }
        draft.questions.push({ id: `cq-${Date.now()}`, type: 'estimate', category: 'czech', prompt, answer, min, max, step: 1, unit, fact });
      } else if (t === 'referee') {
        draft.questions.push({
          id: `cq-${Date.now()}`,
          type: 'referee',
          category: 'rules',
          prompt,
          options: [document.getElementById('sq-o0').value.trim(), document.getElementById('sq-o1').value.trim()],
          correctIndex: Number(document.getElementById('sq-corr').value),
          fact
        });
      } else {
        draft.questions.push({
          id: `cq-${Date.now()}`,
          type: 'quiz',
          category: 'czech',
          prompt,
          options: [0, 1, 2, 3].map((i) => document.getElementById(`sq-o${i}`).value.trim()),
          correctIndex: Number(document.getElementById('sq-corr').value),
          fact
        });
      }
      renderPacksStudio();
    });
    document.getElementById('studio-save-pack').addEventListener('click', () => {
      const clean = sanitizeCustomPack({ id: draft.id, title: draft.title || 'Vlastní balíček', questions: draft.questions });
      if (!clean) {
        showToast('Přidej alespoň 1 platnou otázku.');
        return;
      }
      const existingIdx = appState.customPacks.findIndex((p) => p.id === clean.id);
      if (existingIdx >= 0) appState.customPacks[existingIdx] = clean;
      else appState.customPacks.unshift(clean);
      saveCustomPacks();
      appState.studioEditDraft = null;
      showToast('Balíček uložen!');
      renderPacksStudio();
    });
    return;
  }

  const listHtml = appState.customPacks.length
    ? appState.customPacks.map((pack) => `
      <div class="pack-card">
        <div>
          <strong>${escapeHtml(pack.title)}</strong>
          <div class="hint">${pack.questions.length} otázek</div>
        </div>
        <div class="row-wrap">
          <button type="button" class="btn btn-gold" data-share-pack="${escapeHtml(pack.id)}">Sdílet kód</button>
          <button type="button" class="btn btn-ghost" data-edit-pack="${escapeHtml(pack.id)}">Upravit</button>
          <button type="button" class="btn btn-danger" data-del-pack="${escapeHtml(pack.id)}">Smazat</button>
        </div>
      </div>
    `).join('')
    : `<p class="text-muted">Zatím nemáš vlastní balíček. Vytvoř si třeba otázky o vaší partě, lize nebo oblíbeném klubu!</p>`;

  body.innerHTML = `
    <div class="row-between">
      <p class="hint">Uloženo v prohlížeči. S kámoši si balíček vyměníš přes sdílecí kód.</p>
      <button type="button" class="btn btn-primary" id="btn-new-pack">+ Nový balíček</button>
    </div>
    <div class="stack-sm">${listHtml}</div>
    <form id="import-pack-form" class="panel panel-tight stack-sm" style="background:var(--bg-panel);">
      <label for="import-pack-input" style="font-weight:700; font-size:0.9rem;">Importovat balíček ze sdílecího kódu</label>
      <textarea id="import-pack-input" class="textarea" placeholder="Sem vlož kód od kámoše…"></textarea>
      <button type="submit" class="btn btn-secondary">Importovat balíček</button>
    </form>
  `;

  document.getElementById('btn-new-pack').addEventListener('click', () => {
    appState.studioEditDraft = { id: `pack-${Date.now()}`, title: '', questions: [], isNew: true };
    renderPacksStudio();
  });
  body.querySelectorAll('[data-edit-pack]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = appState.customPacks.find((p) => p.id === btn.dataset.editPack);
      if (found) {
        appState.studioEditDraft = { ...found, questions: [...found.questions], isNew: false };
        renderPacksStudio();
      }
    });
  });
  body.querySelectorAll('[data-del-pack]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.customPacks = appState.customPacks.filter((p) => p.id !== btn.dataset.delPack);
      saveCustomPacks();
      renderPacksStudio();
    });
  });
  body.querySelectorAll('[data-share-pack]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const found = appState.customPacks.find((p) => p.id === btn.dataset.sharePack);
      if (!found) return;
      const bytes = new TextEncoder().encode(JSON.stringify(found));
      let bin = '';
      bytes.forEach((b) => { bin += String.fromCharCode(b); });
      const code = btoa(bin);
      try {
        await navigator.clipboard.writeText(code);
        showToast('Sdílecí kód balíčku zkopírován do schránky!');
      } catch {
        showToast('Nepodařilo se zkopírovat kód.');
      }
    });
  });
  document.getElementById('import-pack-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = document.getElementById('import-pack-input').value.trim();
    if (!raw) return;
    try {
      const bin = atob(raw);
      const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
      const parsed = JSON.parse(new TextDecoder().decode(bytes));
      const clean = sanitizeCustomPack({ ...parsed, id: `pack-${Date.now()}` });
      if (!clean) throw new Error('Invalid pack');
      appState.customPacks.unshift(clean);
      saveCustomPacks();
      showToast(`Importován balíček „${clean.title}“ (${clean.questions.length} ot.)`);
      renderPacksStudio();
    } catch {
      showToast('Neplatný sdílecí kód balíčku.');
    }
  });
}

// =========================================================================
// Boot & Global Wiring
// =========================================================================
function updateSeenCounter() {
  const el = document.getElementById('seen-counter');
  if (el) {
    el.textContent = `Odehráno: ${loadSeenIds().length.toLocaleString('cs-CZ')} / ${QUESTION_BANK.length.toLocaleString('cs-CZ')} otázek`;
  }
}

function openRulesDialog() {
  updateSeenCounter();
  document.getElementById('rules-dialog').showModal();
}

function init() {
  setupDialogs();
  setupValidationSync();
  updateSoundButton();

  document.getElementById('btn-home').addEventListener('click', () => {
    if (appState.screen === 'match') leaveSession(true);
    else renderHome();
  });
  document.getElementById('btn-open-rules').addEventListener('click', openRulesDialog);
  document.getElementById('btn-reset-seen')?.addEventListener('click', () => {
    resetSeenIds();
    updateSeenCounter();
    showToast('Paměť odehraných otázek resetována.');
  });
  document.getElementById('btn-open-hof').addEventListener('click', openHofDialog);
  document.getElementById('btn-open-packs').addEventListener('click', openPacksDialog);
  document.getElementById('btn-toggle-sound').addEventListener('click', () => {
    audio.toggleMute();
    updateSoundButton();
    if (!audio.muted) audio.playFaceoff();
  });

  document.getElementById('btn-qr-copy').addEventListener('click', () => copyInviteLink(appState.roomCode));
  document.getElementById('btn-qr-share').addEventListener('click', async () => {
    const url = buildShareUrl(appState.roomCode, 'room');
    if (navigator.share) {
      try {
        await navigator.share({
          title: `BULY! — Hokejový kvíz (${appState.roomCode})`,
          text: `Pojď na hokejový kvíz a tipovačku! Kód kabiny: ${appState.roomCode}`,
          url
        });
      } catch {
        // dismissed
      }
    } else {
      copyInviteLink(appState.roomCode);
    }
  });
  document.getElementById('btn-qr-tv').addEventListener('click', () => {
    const url = buildShareUrl(appState.roomCode, 'tv');
    window.open(url, '_blank', 'noopener');
  });

  document.getElementById('btn-clear-hof').addEventListener('click', () => {
    saveJson(STORAGE_HOF, []);
    openHofDialog();
    showToast('Síň slávy vymazána.');
  });

  // Check URL parameters (?room=ABCD or ?tv=ABCD)
  const params = new URLSearchParams(window.location.search);
  const tvCode = params.get('tv');
  const roomCode = params.get('room');
  if (tvCode && tvCode.trim().length >= 4) {
    openTvMode(tvCode);
    return;
  }
  if (roomCode && roomCode.trim().length >= 4) {
    appState.joinCodePrefill = roomCode.trim().toUpperCase().slice(0, 4);
  }

  renderHome();
}

init();
