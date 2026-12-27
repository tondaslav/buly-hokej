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
const STORAGE_TOKEN_PREFIX = 'buly_tok_';

const SLOT_LABELS = ['A', 'B', 'C', 'D'];
const SLOT_SHAPES = ['●', '▲', '◆', '■'];
const EMOTES = [
  { id: 'goal', label: '🚨 GÓL!' },
  { id: 'post', label: '🏒 TYČKA' },
  { id: 'ref', label: '🦓 SUDÍ!' },
  { id: 'fire', label: '🔥 RAUŠ' },
  { id: 'rip', label: '💀 BÍDA' }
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

function updateConnBadge(state, label) {
  appState.connState = state;
  appState.connLabel = label || '';
  if (appState.screen === 'home') {
    connBadge.hidden = true;
    return;
  }
  connBadge.hidden = false;
  connBadge.dataset.state = state;
  const map = {
    online: 'Živě',
    local: 'Sólo režim',
    connecting: 'Připojuji…',
    reconnecting: 'Obnovuji…',
    offline: 'Offline'
  };
  connLabel.textContent = map[state] || label || 'Připraveno';
}

function updateSoundButton() {
  soundBtn.textContent = audio.muted ? 'Zvuk: VYP' : 'Zvuk: ZAP';
  soundBtn.setAttribute('aria-pressed', String(!audio.muted));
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
  const t = document.startViewTransition(run);
  t.finished.finally(() => {
    if (focusHeadingId) {
      document.getElementById(focusHeadingId)?.focus({ preventScroll: true });
    }
  });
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
  document.body.classList.remove('tv-mode');
  clearInterval(appState.timerInterval);
  appState.timerInterval = null;

  if (goHome) {
    appState.screen = 'home';
    connBadge.hidden = true;
    renderWithTransition(renderHome, 'view-heading');
  }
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
    case 'sync':
      appState.transport?.publishState(appState.engine.getPublicState());
      break;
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
  appState.roomState = state;
  if (appState.role === 'player' && state.phase === 'lobby' && !getMePlayer()) {
    const now = Date.now();
    if (now - appState.lastAutoJoinAt > 3000) {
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
      if (st === 'online' && appState.engine && !solo) {
        appState.transport?.publishState(appState.engine.getPublicState());
      }
    }
  });

  startTimerLoop();

  if (solo) {
    engine.startMatch(tok);
  } else {
    appState.transport.publishState(engine.getPublicState());
    renderWithTransition(renderMatchView, 'view-heading');
  }
}

function joinRoom(rawCode) {
  if (!ensureValidProfileName()) return;
  const code = String(rawCode || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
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
      if (st === 'online') {
        sendJoin();
      }
    }
  });

  // Immediate join for 0ms local BroadcastChannel tabs
  sendJoin();

  startTimerLoop();
  renderWithTransition(renderMatchView, 'view-heading');
}

function openTvMode(rawCode) {
  const code = String(rawCode || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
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
    onStatus: (st, label) => updateConnBadge(st, label)
  });

  generateTvQr(code);
  startTimerLoop();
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
// Render: HOME
// =========================================================================
function renderHome() {
  document.title = 'BULY! — Hokejový kvíz, tipovačka & rozhodčí';
  connBadge.hidden = true;
  const p = appState.profile;

  const swatches = JERSEY_COLORS.map((c) => `
    <button type="button" class="swatch-btn" data-color="${c.id}"
      style="background:${c.primary}; border-color:${c.trim};"
      aria-label="${escapeHtml(c.name)}"
      aria-pressed="${p.jerseyColor === c.id}"></button>
  `).join('');

  rootEl.innerHTML = `
    <section class="home-hero">
      <div>
        <p class="hero-eyebrow">Párty hra na led pro partu kamarádů</p>
        <h1 id="view-heading" tabindex="-1" class="hero-title">BULY!</h1>
        <p class="hero-lead">Žádný nudný kvíz. Poctivé tři třetiny, tipovačka na přesno na ledové ose, zapeklití rozhodčí, hádání hvězd NHL po nápovědách a finálový vabank nájezd. Každý hraje ze svého mobilu — nebo na TV v režimu Kostka.</p>
        <ul class="hero-facts">
          <li><strong>${QUESTION_BANK.length}</strong> ověřených otázek</li>
          <li><strong>4</strong> herní disciplíny + Vabank</li>
          <li><strong>0 Kč</strong> navždy, bez registrace</li>
        </ul>
      </div>

      <div class="panel identity-panel">
        <div class="jersey-preview-row">
          <div class="jersey-svg-wrap" id="jersey-live-preview">
            ${jerseySvg(p.jerseyNumber, p.jerseyColor)}
          </div>
          <div class="identity-fields">
            <div class="field">
              <label for="profile-name">Tvoje přezdívka</label>
              <span id="name-hint" class="hint">Uvidí ji ostatní v kabině.</span>
              <input id="profile-name" class="input" type="text" maxlength="20" required
                placeholder="např. Kuba" value="${escapeHtml(p.name)}"
                autocomplete="nickname" aria-describedby="name-hint" data-error="name-err">
              <span id="name-err" class="error-msg">Zadej prosím přezdívku (max 20 znaků).</span>
            </div>
            <div class="field">
              <label for="profile-number">Číslo</label>
              <span id="num-hint" class="hint">1–99</span>
              <input id="profile-number" class="input tabular" type="number" min="1" max="99" step="1"
                value="${p.jerseyNumber}" aria-describedby="num-hint" style="text-align:center;">
            </div>
          </div>
        </div>
        <div>
          <span class="hint" style="display:block; margin-block-end:0.4rem;">Barva dresu</span>
          <div class="swatch-row" role="group" aria-label="Výběr barvy dresu">${swatches}</div>
        </div>
      </div>
    </section>

    <section class="home-actions" aria-label="Způsoby hry">
      <article class="action-card">
        <span class="action-card-kicker">Multiplayer na mobilech</span>
        <h2>Vytvořit zápas</h2>
        <p>Založ kabinu, ukaž borcům QR kód nebo pošli odkaz. Jako rozhodčí zvolíš režim, rychlost a vhodíš buly.</p>
        <button type="button" id="btn-create-room" class="btn btn-primary btn-lg btn-block">Vytvořit kabinu</button>
      </article>

      <article class="action-card">
        <span class="action-card-kicker">Máš od kámoše kód?</span>
        <h2>Připojit se</h2>
        <p>Zadej 4místný kód zápasu, který vidíš na TV nebo v pozvánce na WhatsAppu či Messengeru.</p>
        <form id="join-form" class="join-form" novalidate>
          <div class="field">
            <label for="join-code-input" class="visually-hidden">Kód zápasu</label>
            <input id="join-code-input" class="input input-code" type="text" maxlength="4" minlength="4"
              required pattern="[A-Za-z0-9]{4}" placeholder="ABCD"
              value="${escapeHtml(appState.joinCodePrefill)}" data-error="join-err">
            <span id="join-err" class="error-msg">Zadej 4 znaky (např. H4K9).</span>
          </div>
          <button type="submit" class="btn btn-secondary btn-lg">Vstoupit</button>
        </form>
        <button type="button" id="btn-open-tv-home" class="btn btn-ghost btn-block">Otevřít jako TV Kostku (projektor)</button>
      </article>

      <article class="action-card">
        <span class="action-card-kicker">Hned na zkoušku</span>
        <h2>Sólo vs. Legendy</h2>
        <p>Chceš si to hned otestovat sám v mobilu? Naskoč rovnou proti Jardovi #68, Hašanovi #39 a Pastovi #88.</p>
        <button type="button" id="btn-solo" class="btn btn-gold btn-lg btn-block">Rychlý zápas (sólo)</button>
      </article>
    </section>

    <section class="disciplines-grid" aria-label="Herní disciplíny">
      <div class="discipline-item">
        <h3>Rychlé buly</h3>
        <p>Otázky z NHL, MS 2024, Nagana i české extraligy. Rozhoduje znalost, rychlost i série tref.</p>
      </div>
      <div class="discipline-item">
        <h3>Tipovačka na přesno</h3>
        <p>Rekordy, rychlosti střel a letopočty. Po odpískání se všechny dresy vykreslí na ledové ose!</p>
      </div>
      <div class="discipline-item">
        <h3>Rozhodčí &amp; Pravidla</h3>
        <p>Vysoká hůl, hybridní icing, spin-o-rama, 3 na 3 v prodloužení. Konečně rozseknete spory u piva.</p>
      </div>
      <div class="discipline-item">
        <h3>Kdo je to? + Vabank</h3>
        <p>Tři postupné nápovědy (1 200 → 850 → 500 b.) a finálová sázka, která dokáže obrátit celý zápas.</p>
      </div>
    </section>
  `;

  const nameEl = document.getElementById('profile-name');
  const numEl = document.getElementById('profile-number');
  const preview = document.getElementById('jersey-live-preview');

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
    input.value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
    if (!input.checkValidity()) {
      input.reportValidity();
      return;
    }
    joinRoom(input.value);
  });

  document.getElementById('btn-open-tv-home').addEventListener('click', () => {
    const code = document.getElementById('join-code-input').value.trim().toUpperCase();
    openTvMode(code);
  });
}

// =========================================================================
// Render: MATCH (Lobby / Intro / Wager / Question / Reveal / Podium)
// =========================================================================
function renderMatchView() {
  const rs = appState.roomState;
  if (!rs) {
    rootEl.innerHTML = `
      <div class="panel" style="text-align:center; padding:2.5rem 1.25rem;">
        <h1 id="view-heading" tabindex="-1" style="font-size:2.4rem; text-transform:uppercase;">Připojuji do kabiny ${escapeHtml(appState.roomCode)}…</h1>
        <p class="text-muted mt-md">Hledám hlavní led a synchronizuji skóre. Chvilku vydrž — pokud kabina neexistuje, zkontroluj 4místný kód.</p>
        <div class="mt-md">
          <button type="button" class="btn btn-ghost" id="btn-cancel-wait">Zpět na úvod</button>
        </div>
      </div>
    `;
    document.getElementById('btn-cancel-wait')?.addEventListener('click', () => leaveSession(true));
    return;
  }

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
    // Avoid interrupting user dragging slider on estimate when other players lock in
    if (!isNewPhase && rs.question?.type === 'estimate' && document.getElementById('est-range')) {
      updateLockStripOnly(rs);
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

  const rosterHtml = rs.players.map((pl) => `
    <li class="roster-card">
      <div class="jersey-mini">${jerseySvg(pl.jerseyNumber, pl.jerseyColor)}</div>
      <div class="roster-meta">
        <div class="roster-name">${escapeHtml(pl.name)}</div>
        <div class="roster-sub">#${pl.jerseyNumber}${pl.isHost ? ' • Rozhodčí' : ''}${pl.connected ? '' : ' • Odpojen'}</div>
      </div>
    </li>
  `).join('');

  const modeButtons = GAME_MODES.map((m) => `
    <button type="button" class="mode-btn" data-mode="${m.id}" aria-pressed="${rs.mode === m.id}" ${host ? '' : 'disabled'}>
      <span class="mode-btn-title">${escapeHtml(m.name)}</span>
      <span class="mode-btn-sub">${escapeHtml(m.subtitle)}</span>
    </button>
  `).join('');

  const customPackOpts = appState.customPacks.map((pack) => `
    <option value="${escapeHtml(pack.id)}" ${rs.mode === 'custom' && rs.customPackTitle === pack.title ? 'selected' : ''}>
      ${escapeHtml(pack.title)} (${pack.questions.length} ot.)
    </option>
  `).join('');

  rootEl.innerHTML = `
    <section class="room-banner">
      <div>
        <div class="room-code-label">${isTv ? 'Režim Kostka (TV) — kód pro připojení' : 'Kód zápasu (kabina)'}</div>
        <h1 id="view-heading" tabindex="-1" class="room-code-value tabular">${escapeHtml(rs.code)}</h1>
      </div>
      ${isTv ? `<div class="tv-qr-card" id="tv-qr-slot" role="img" aria-label="QR kód pro připojení">${appState.tvQrSvg || '<span>QR…</span>'}</div>` : `
        <div class="room-share-actions">
          <button type="button" class="btn btn-gold" id="btn-show-qr">QR kód &amp; odkaz</button>
          <button type="button" class="btn btn-secondary" id="btn-copy-invite">Kopírovat pozvánku</button>
          <button type="button" class="btn btn-ghost" id="btn-leave-room">Odejít</button>
        </div>
      `}
    </section>

    <div class="lobby-grid">
      <section class="panel">
        <div class="row-between">
          <h2 style="font-size:1.65rem; text-transform:uppercase;">Soupiska na ledě (${rs.players.length})</h2>
          ${!isTv ? `<span class="hint">Čekáme na start rozhodčího</span>` : ''}
        </div>
        ${rs.players.length ? `<ul class="roster-grid">${rosterHtml}</ul>` : `<p class="text-muted mt-md">Zatím prázdná kabina. Borci se objeví, jakmile zadají kód ${escapeHtml(rs.code)}.</p>`}
      </section>

      <section class="panel">
        <h2 style="font-size:1.65rem; text-transform:uppercase;">Nastavení zápasu</h2>
        <div class="mode-grid">${modeButtons}</div>

        ${appState.customPacks.length && host ? `
          <div class="field" style="margin-block-end:0.8rem;">
            <label for="lobby-custom-pack">Nebo vyber vlastní balíček otázek</label>
            <select id="lobby-custom-pack" class="select">
              <option value="">— Klasický herní režim —</option>
              ${customPackOpts}
            </select>
          </div>
        ` : ''}

        <div class="setting-row">
          <span style="font-weight:700; font-size:0.9rem;">Tempo kola</span>
          <div class="segmented" role="group" aria-label="Tempo kola">
            <button type="button" class="seg-btn" data-speed="fast" aria-pressed="${rs.speed === 'fast'}" ${host ? '' : 'disabled'}>Blesk</button>
            <button type="button" class="seg-btn" data-speed="normal" aria-pressed="${rs.speed === 'normal'}" ${host ? '' : 'disabled'}>Normál</button>
            <button type="button" class="seg-btn" data-speed="relaxed" aria-pressed="${rs.speed === 'relaxed'}" ${host ? '' : 'disabled'}>U piva</button>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <span style="font-weight:700; font-size:0.9rem; display:block;">Doplnit AI legendy</span>
            <span class="hint">Jarda #68, Hašan #39 a Pasta #88</span>
          </div>
          <button type="button" class="btn ${rs.withBots ? 'btn-green' : 'btn-ghost'}" id="btn-toggle-bots" aria-pressed="${rs.withBots}" ${host ? '' : 'disabled'}>
            ${rs.withBots ? 'ZAPNUTO' : 'VYPNUTO'}
          </button>
        </div>

        <div class="setting-row">
          <div>
            <span style="font-weight:700; font-size:0.9rem; display:block;">Automatický posun po odhalení</span>
            <span class="hint">Po 7,5 s hodí další buly samo (super na TV)</span>
          </div>
          <button type="button" class="btn ${rs.autoAdvance ? 'btn-green' : 'btn-ghost'}" id="btn-toggle-auto" aria-pressed="${rs.autoAdvance}" ${host ? '' : 'disabled'}>
            ${rs.autoAdvance ? 'ZAPNUTO' : 'VYPNUTO'}
          </button>
        </div>

        <div class="mt-md">
          ${host ? `
            <button type="button" class="btn btn-primary btn-lg btn-block" id="btn-start-match">Vhodit buly &amp; začít zápas!</button>
          ` : `
            <p class="text-muted" style="text-align:center;">Čekáme, až hlavní rozhodčí vhodí úvodní buly…</p>
          `}
        </div>
      </section>
    </div>
  `;

  if (isTv && !appState.tvQrSvg) generateTvQr(rs.code);

  document.getElementById('btn-show-qr')?.addEventListener('click', () => openQrDialog(rs.code));
  document.getElementById('btn-copy-invite')?.addEventListener('click', () => copyInviteLink(rs.code));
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
    document.getElementById('btn-start-match')?.addEventListener('click', () => {
      audio.unlock();
      appState.engine.startMatch(appState.playerToken);
    });
  }
}

function renderHudHtml(rs) {
  const me = getMePlayer();
  const q = rs.question;
  return `
    <div class="hud-bar">
      <div class="hud-group">
        <span class="hud-period">${escapeHtml(q?.periodTitle || rs.modeLabel)}</span>
        <span class="hud-round tabular">Kolo ${(rs.roundIndex ?? 0) + 1} / ${rs.totalRounds}</span>
      </div>
      <div class="hud-group">
        ${me ? `<span class="hud-score tabular">${me.score} b.${me.streak >= 2 ? ` <span class="text-gold" title="Série tref">🔥${me.streak}</span>` : ''}</span>` : ''}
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
      <p class="period-intro-kicker">Kabina ${escapeHtml(rs.code)} • ${escapeHtml(rs.modeLabel)}</p>
      <h1 id="view-heading" tabindex="-1">${escapeHtml(rs.question?.periodTitle || 'Začíná třetina!')}</h1>
      <p class="text-muted mt-md">Připravte hokejky — rozhodčí právě vhazuje buly.</p>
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
      <p class="hero-eyebrow">Finálový nájezd</p>
      <h1 id="view-heading" tabindex="-1" style="font-size:clamp(2.2rem, 6vw, 3.4rem); text-transform:uppercase;">Vabank sázka!</h1>
      <p class="text-muted">Kategorie poslední otázky: <strong class="text-gold">${escapeHtml(CATEGORY_LABELS[rs.question?.category] || 'Hokej')}</strong> (${escapeHtml(TYPE_LABELS[rs.question?.type] || 'Buly')}). Kolik bodů riskuješ?</p>

      ${isTv ? `
        <p style="font-size:1.25rem; font-weight:700;">Hráči sázejí na svých mobilech…</p>
        ${renderLockStripHtml(rs, rs.wageredIds)}
      ` : locked ? `
        <div class="verdict-banner" data-ok="true">
          <div class="verdict-title">Sázka uzamčena!</div>
          <p class="text-muted">Čekáme na ostatní borce…</p>
        </div>
        ${renderLockStripHtml(rs, rs.wageredIds)}
      ` : `
        <div class="estimate-readout">
          <span class="estimate-value tabular" id="wager-readout">${appState.draftWager}</span>
          <span class="estimate-unit">bodů (max ${maxBet})</span>
        </div>
        <input id="wager-range" class="estimate-range" type="range" min="0" max="${maxBet}" step="50" value="${appState.draftWager}" aria-label="Výše sázky Vabank">
        <div class="wager-presets">
          <button type="button" class="btn btn-ghost" data-pct="0">0 b. (jistota)</button>
          <button type="button" class="btn btn-ghost" data-pct="0.25">25 %</button>
          <button type="button" class="btn btn-ghost" data-pct="0.5">50 %</button>
          <button type="button" class="btn btn-gold" data-pct="1">VABANK! (${maxBet})</button>
        </div>
        <button type="button" id="btn-submit-wager" class="btn btn-primary btn-lg btn-block">Potvrdit sázku</button>
        ${renderLockStripHtml(rs, rs.wageredIds)}
      `}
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

function renderLockStripHtml(rs, lockedIds) {
  const chips = rs.players.map((p) => {
    const ok = lockedIds.includes(p.id);
    return `<span class="lock-chip" data-locked="${ok}">${ok ? '✓ ' : ''}${escapeHtml(p.name)}</span>`;
  }).join('');
  return `
    <div class="lock-strip" id="lock-strip">
      <span class="hint tabular">Potvrzeno: <strong>${lockedIds.length} / ${rs.players.length}</strong></span>
      <div class="lock-pills">${chips}</div>
    </div>
  `;
}

function updateLockStripOnly(rs) {
  const existing = document.getElementById('lock-strip');
  if (!existing) return;
  const ids = rs.phase === 'wager' ? rs.wageredIds : rs.answeredIds;
  existing.outerHTML = renderLockStripHtml(rs, ids);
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
  if (q.type === 'whois' && Array.isArray(q.clues)) {
    const pts = [1200, 850, 500];
    cluesHtml = `<ol class="clues-stack">${[0, 1, 2].map((i) => {
      if (i < q.clues.length) {
        return `<li class="clue-card"><div class="clue-label">${i + 1}. nápověda • za ${pts[i]} b.</div><div>${escapeHtml(q.clues[i])}</div></li>`;
      }
      return `<li class="clue-card clue-locked"><div class="clue-label">${i + 1}. nápověda (${pts[i]} b.)</div><div>Odemkne se za chvíli…</div></li>`;
    }).join('')}</ol>`;
  }

  let powerupHtml = '';
  if (me && !isTv && !hasAnswered && !q.isVabank) {
    const can50 = (q.type === 'quiz' || q.type === 'whois') && me.powerups.fiftyfifty;
    powerupHtml = `
      <div class="powerup-bar" aria-label="Power-upy">
        <button type="button" class="powerup-btn" id="btn-pp" data-active="${ppActive}" ${me.powerups.powerplay && !ppActive ? '' : 'disabled'}>
          ⚡ ${ppActive ? 'Přesilovka 2× AKTIVNÍ' : 'Přesilovka 2×'}
        </button>
        ${q.type === 'quiz' || q.type === 'whois' ? `
          <button type="button" class="powerup-btn" id="btn-5050" ${can50 ? '' : 'disabled'}>
            🥅 50/50
          </button>
        ` : ''}
      </div>
    `;
  }

  let inputHtml = '';
  if (q.type === 'estimate') {
    if (isTv) {
      inputHtml = `<p class="text-muted" style="text-align:center; font-size:1.2rem;">Hráči tipují přesné číslo (${q.min} – ${q.max} ${escapeHtml(q.unit)})…</p>`;
    } else if (hasAnswered) {
      inputHtml = `
        <div class="verdict-banner" data-ok="true" style="text-align:center;">
          <div class="verdict-title">Tip vystřelen!</div>
          <p class="text-muted">Čekáme na odpískání a vykreslení dresů na ledové ose…</p>
        </div>
      `;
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
            <span>${q.min} ${escapeHtml(q.unit)}</span>
            <span>${q.max} ${escapeHtml(q.unit)}</span>
          </div>
          <div class="estimate-fine-row">
            <button type="button" class="btn btn-ghost" data-step="${-step * 10}">−${step * 10}</button>
            <button type="button" class="btn btn-ghost" data-step="${-step}">−${step}</button>
            <input id="est-num" class="input estimate-num-input tabular" type="number" min="${q.min}" max="${q.max}" step="${step}" value="${val}" aria-label="Přesné číslo">
            <button type="button" class="btn btn-ghost" data-step="${step}">+${step}</button>
            <button type="button" class="btn btn-ghost" data-step="${step * 10}">+${step * 10}</button>
          </div>
          <button type="button" id="btn-submit-est" class="btn btn-primary btn-lg btn-block">Odeslat tip</button>
        </div>
      `;
    }
  } else {
    const opts = q.options || [];
    const colsClass = q.type === 'referee' ? (opts.length === 2 ? 'cols-2' : 'cols-3') : 'cols-2';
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
      inputHtml += `<p class="text-gold mt-md" style="text-align:center; font-weight:700;">Odpověď zamčena! Čekáme na ostatní…</p>`;
    }
  }

  rootEl.innerHTML = `
    ${renderHudHtml(rs)}
    <section class="panel">
      <div class="q-meta">
        <div class="row-wrap">
          <span class="q-tag">${escapeHtml(typeLabel)}</span>
          <span class="q-tag">${escapeHtml(catLabel)}</span>
          ${q.isVabank ? `<span class="q-tag q-tag-vabank">VABANK NÁJEZD</span>` : ''}
        </div>
      </div>
      <h1 id="view-heading" tabindex="-1" class="q-prompt">${escapeHtml(q.prompt)}</h1>
      ${cluesHtml}
      ${powerupHtml}
      ${inputHtml}
      ${renderLockStripHtml(rs, rs.answeredIds)}
      ${!isTv ? `<div class="emote-bar">${EMOTES.map((e) => `<button type="button" class="emote-btn" data-emote="${e.id}">${e.label}</button>`).join('')}</div>` : ''}
    </section>
  `;

  document.getElementById('btn-pp')?.addEventListener('click', () => sendPowerup('powerplay'));
  document.getElementById('btn-5050')?.addEventListener('click', () => sendPowerup('fiftyfifty'));

  rootEl.querySelectorAll('[data-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.opt);
      btn.dataset.selected = 'true';
      sendAnswer(idx);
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

  rootEl.querySelectorAll('[data-emote]').forEach((btn) => {
    btn.addEventListener('click', () => sendEmote(btn.dataset.emote));
  });
}

function renderRinkScale(reveal) {
  const min = reveal.min;
  const max = reveal.max;
  const span = Math.max(1, max - min);
  const pct = (v) => Math.max(4, Math.min(96, ((v - min) / span) * 100));

  const targetLeft = pct(reveal.answer);
  const pinsHtml = reveal.results
    .filter((r) => r.value !== null && Number.isFinite(r.value))
    .map((r, i) => {
      const c = jerseyColors(r.jerseyColor);
      const lift = (i % 2) * -32;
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
        <div class="rink-goal-label tabular" style="inset-inline-start:${targetLeft.toFixed(2)}%;">CÍL: ${reveal.answer} ${escapeHtml(reveal.unit)}</div>
        ${pinsHtml}
      </div>
      <div class="rink-bounds-labels tabular">
        <span>${min} ${escapeHtml(reveal.unit)}</span>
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

  const scoreboardRows = rs.players.map((pl, idx) => {
    const r = rev.results.find((x) => x.playerId === pl.id);
    const delta = r?.delta ?? 0;
    const deltaStr = delta > 0 ? `+${delta}` : String(delta);
    return `
      <li class="score-row" data-me="${Boolean(me && pl.id === me.id)}">
        <span class="score-rank tabular ${idx === 0 ? 'score-rank-1' : ''}">${idx + 1}</span>
        <div>${jerseySvg(pl.jerseyNumber, pl.jerseyColor)}</div>
        <div class="score-name-wrap">
          <div class="score-name">${escapeHtml(pl.name)}</div>
          <div class="score-tag">${escapeHtml(r?.tag || '')}${rev.type === 'estimate' && r?.value !== null ? ` • tip ${r.value}` : ''}</div>
        </div>
        <span class="score-delta tabular" data-pos="${delta > 0}" data-neg="${delta < 0}">${deltaStr}</span>
        <span class="score-total tabular">${pl.score}</span>
      </li>
    `;
  }).join('');

  rootEl.innerHTML = `
    ${renderHudHtml(rs)}
    <section class="panel">
      <div class="verdict-banner" ${verdictOk === null ? '' : `data-ok="${verdictOk}"`}>
        <h1 id="view-heading" tabindex="-1" class="verdict-title">
          ${verdictOk === null ? 'Verdikt videorozhodčího' : verdictOk ? `✓ ${escapeHtml(myRes.tag)}` : `✕ ${escapeHtml(myRes.tag)}`}
        </h1>
        <p class="verdict-answer">Správná odpověď: ${escapeHtml(rev.correctText)}</p>
      </div>

      ${rev.type === 'estimate' ? renderRinkScale(rev) : ''}

      <div class="fact-box">
        <strong>Rozbor ze studia:</strong> ${escapeHtml(rev.fact)}
      </div>

      <h2 style="font-size:1.35rem; text-transform:uppercase; margin-block-end:0.6rem;">Průběžná tabulka</h2>
      <ol class="scoreboard-list">${scoreboardRows}</ol>

      <div class="mt-md row-between">
        ${!isTv ? `<div class="emote-bar" style="margin:0;">${EMOTES.map((e) => `<button type="button" class="emote-btn" data-emote="${e.id}">${e.label}</button>`).join('')}</div>` : '<span></span>'}
        ${host ? `
          <button type="button" id="btn-next-round" class="btn btn-primary btn-lg">
            ${isLast ? 'Vyhlásit vítěze!' : 'Další buly →'}
          </button>
        ` : `<span class="hint">${rs.autoAdvance ? 'Další buly padne za okamžik…' : 'Čekáme na rozhodčího…'}</span>`}
      </div>
    </section>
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
        <div style="inline-size:64px; block-size:64px;">${jerseySvg(pl.jerseyNumber, pl.jerseyColor)}</div>
        <strong style="font-size:1.05rem;">${escapeHtml(pl.name)}</strong>
        <span class="tabular text-gold" style="font-family:var(--font-display); font-size:1.4rem; font-weight:800;">${pl.score} b.</span>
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

  const allRows = rs.players.map((pl, idx) => `
    <li class="score-row">
      <span class="score-rank tabular ${idx === 0 ? 'score-rank-1' : ''}">${idx + 1}</span>
      <div>${jerseySvg(pl.jerseyNumber, pl.jerseyColor)}</div>
      <div class="score-name-wrap">
        <div class="score-name">${escapeHtml(pl.name)}</div>
        <div class="score-tag">${pl.correctCount} tref • max série ${pl.bestStreak}×</div>
      </div>
      <span></span>
      <span class="score-total tabular">${pl.score}</span>
    </li>
  `).join('');

  rootEl.innerHTML = `
    <section class="panel">
      <div style="text-align:center;">
        <p class="hero-eyebrow">Konečná siréna • ${escapeHtml(rs.modeLabel)}</p>
        <h1 id="view-heading" tabindex="-1" style="font-size:clamp(2.4rem, 7vw, 3.8rem); text-transform:uppercase;">Šampioni zápasu!</h1>
        <p class="hint">Výsledek byl uložen do místní Síně slávy.</p>
      </div>

      <div class="podium-wrap">${podiumHtml}</div>

      ${awardsHtml ? `<div class="awards-grid">${awardsHtml}</div>` : ''}

      <ol class="scoreboard-list">${allRows}</ol>

      <div class="row-wrap mt-md" style="justify-content:center;">
        ${host ? `<button type="button" id="btn-rematch" class="btn btn-primary btn-lg">Hrát odvetu (stejná kabina)</button>` : ''}
        <button type="button" id="btn-podium-hof" class="btn btn-gold btn-lg">Otevřít Síň slávy</button>
        <button type="button" id="btn-podium-home" class="btn btn-ghost btn-lg">Zpět na úvod</button>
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
      <div class="panel panel-tight" style="background:var(--bg-panel);">
        <div class="row-between" style="margin-block-end:0.45rem;">
          <strong>${escapeHtml(entry.modeLabel)} • ${escapeHtml(entry.code)}</strong>
          <span class="hint">${escapeHtml(entry.date)}</span>
        </div>
        <ol class="scoreboard-list">
          ${entry.standings.slice(0, 5).map((s, idx) => `
            <li class="row-between" style="font-size:0.9rem;">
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
          <button type="button" class="btn btn-ghost" id="studio-back">← Zpět na seznam</button>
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
function init() {
  setupDialogs();
  setupValidationSync();
  updateSoundButton();

  document.getElementById('btn-home').addEventListener('click', () => {
    if (appState.screen === 'match') leaveSession(true);
    else renderHome();
  });
  document.getElementById('btn-open-rules').addEventListener('click', () => {
    document.getElementById('rules-dialog').showModal();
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
