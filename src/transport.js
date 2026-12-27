import mqtt from 'mqtt/dist/mqtt.esm';

const MQTT_BROKERS = [
  { id: 'hivemq', label: 'HiveMQ', url: 'wss://broker.hivemq.com:8884/mqtt' },
  { id: 'emqx', label: 'EMQX', url: 'wss://broker.emqx.io:8084/mqtt' },
  { id: 'shiftr', label: 'Port 443', url: 'wss://public.cloud.shiftr.io:443', username: 'public', password: 'public' }
];

const TOPIC_PREFIX = 'buly-hokej-cz-2026-v2';
const MAX_SEEN_IDS = 400;
const MAX_ACTION_AGE_MS = 20000;
const MAX_STATE_AGE_MS = 30 * 60 * 1000;

function randomId(len = 8) {
  return Math.random().toString(36).slice(2, 2 + len) + Date.now().toString(36).slice(-4);
}

/**
 * 100% free serverless real-time multiplayer transport:
 * - Runs HiveMQ WSS + EMQX WSS + shiftr.io WSS (port 443) in parallel:
 *   no split-brain broker mismatch, browser Origin/CORS compliant, and
 *   standard port 443 traversal when pub Wi-Fi blocks 8084/8884.
 * - BroadcastChannel provides 0ms sync for same-device tabs (TV Kostka / quick testing).
 * - Deduplicates envelopes by msgId and orders state by (hostSessionId, stateRev).
 */
export class RoomTransport {
  constructor({
    roomCode,
    role,
    playerToken,
    localOnly = false,
    transports = ['hivemq', 'emqx', 'shiftr'],
    useBroadcastChannel = true,
    onState,
    onAction,
    onEmote,
    onPrivate,
    onStatus,
    onAnyChannelOpen,
    onResume
  }) {
    this.roomCode = roomCode.toUpperCase();
    this.role = role; // 'host' | 'player' | 'tv'
    this.playerToken = playerToken;
    this.localOnly = localOnly;
    this.enabledTransports = new Set(Array.isArray(transports) ? transports : ['hivemq', 'emqx', 'shiftr']);
    this.useBroadcastChannel = useBroadcastChannel;

    this.onState = onState || (() => {});
    this.onAction = onAction || (() => {});
    this.onEmote = onEmote || (() => {});
    this.onPrivate = onPrivate || (() => {});
    this.onStatus = onStatus || (() => {});
    this.onAnyChannelOpen = onAnyChannelOpen || (() => {});
    this.onResume = onResume || (() => {});

    this.instanceId = `i_${randomId(8)}`;
    this.baseTopic = `${TOPIC_PREFIX}/room/${this.roomCode}`;

    this.bc = null;
    this.mqttClients = new Map();
    this.channelState = {};
    this.everConnected = false;
    this.closed = false;

    this.seenIds = new Set();
    this.seenQueue = [];
    this.lastStateOrder = new Map(); // hostSessionId -> highest stateRev seen

    if (this.useBroadcastChannel) {
      this._initLocalChannel();
    }

    if (this.localOnly) {
      this.onStatus('local', 'Sólo režim');
    } else {
      for (const broker of MQTT_BROKERS) {
        if (this.enabledTransports.has(broker.id)) {
          this.channelState[broker.id] = 'connecting';
        }
      }
      this._emitAggregateStatus();
      for (const broker of MQTT_BROKERS) {
        if (this.enabledTransports.has(broker.id)) {
          this._connectMqtt(broker);
        }
      }
    }

    this._onVisibility = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        this._handleResume();
      }
    };
    this._onWindowEvent = () => {
      this._handleResume();
    };

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._onVisibility);
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('focus', this._onWindowEvent);
      window.addEventListener('pageshow', this._onWindowEvent);
      window.addEventListener('online', this._onWindowEvent);
    }
  }

  _initLocalChannel() {
    if (typeof BroadcastChannel === 'undefined') return;
    try {
      this.bc = new BroadcastChannel(`buly-room-${this.roomCode}`);
      this.bc.onmessage = (ev) => {
        const msg = ev.data;
        if (!msg || typeof msg !== 'object') return;
        if (msg.envelope) {
          this._handleEnvelope(msg.envelope);
        } else if (msg.channel && msg.payload) {
          this._dispatch(msg.channel, msg.payload);
        }
      };
    } catch {
      this.bc = null;
    }
  }

  _setChannelState(id, state) {
    if (this.closed || this.localOnly) return;
    const prev = this.channelState[id];
    this.channelState[id] = state;
    if (state === 'online') {
      this.everConnected = true;
    }
    this._emitAggregateStatus();
    if (state === 'online' && prev !== 'online') {
      try {
        this.onAnyChannelOpen(id);
      } catch {
        // ignore callback errors
      }
    }
  }

  _emitAggregateStatus() {
    if (this.localOnly) {
      this.onStatus('local', 'Sólo režim');
      return;
    }
    const vals = Object.values(this.channelState);
    const onlineIds = Object.entries(this.channelState)
      .filter(([, v]) => v === 'online')
      .map(([k]) => k);
    if (onlineIds.length > 0) {
      this.onStatus('online', onlineIds.join('+'));
      return;
    }
    if (vals.includes('connecting')) {
      this.onStatus('connecting', 'Připojuji…');
      return;
    }
    if (vals.includes('reconnecting') || this.everConnected) {
      this.onStatus('reconnecting', 'Obnovuji…');
      return;
    }
    this.onStatus('offline', 'Offline');
  }

  _connectMqtt(broker) {
    if (this.closed || this.localOnly) return;
    const prev = this.mqttClients.get(broker.id);
    if (prev) {
      try { prev.end(true); } catch { /* ignore */ }
      this.mqttClients.delete(broker.id);
    }

    const clientId = `buly_${this.role}_${randomId(6)}`;
    const connectOpts = {
      clientId,
      clean: true,
      keepalive: 25,
      reconnectPeriod: 3000,
      connectTimeout: 6000
    };
    if (broker.username) connectOpts.username = broker.username;
    if (broker.password) connectOpts.password = broker.password;

    let client;
    try {
      client = mqtt.connect(broker.url, connectOpts);
    } catch {
      this._setChannelState(broker.id, 'offline');
      return;
    }
    this.mqttClients.set(broker.id, client);

    client.on('connect', () => {
      if (this.closed || this.mqttClients.get(broker.id) !== client) return;
      const topics = [`${this.baseTopic}/emote`];
      if (this.role === 'host') {
        topics.push(`${this.baseTopic}/action`);
      } else {
        topics.push(`${this.baseTopic}/state`);
        if (this.playerToken) {
          topics.push(`${this.baseTopic}/private/${this.playerToken}`);
        }
      }
      client.subscribe(topics, { qos: 0 }, () => {
        if (this.closed || this.mqttClients.get(broker.id) !== client) return;
        this._setChannelState(broker.id, 'online');
      });
    });

    client.on('reconnect', () => {
      if (this.closed || this.mqttClients.get(broker.id) !== client) return;
      this._setChannelState(broker.id, 'reconnecting');
    });

    client.on('offline', () => {
      if (this.closed || this.mqttClients.get(broker.id) !== client) return;
      this._setChannelState(broker.id, this.everConnected ? 'reconnecting' : 'offline');
    });

    client.on('close', () => {
      if (this.closed || this.mqttClients.get(broker.id) !== client) return;
      this._setChannelState(broker.id, this.everConnected ? 'reconnecting' : 'offline');
    });

    client.on('error', () => {
      // handled by reconnect loop
    });

    client.on('message', (topic, buf) => {
      if (this.closed || this.mqttClients.get(broker.id) !== client) return;
      try {
        const parsed = JSON.parse(buf.toString('utf8'));
        if (parsed && parsed.ch && parsed.m) {
          this._handleEnvelope(parsed);
          return;
        }
        if (topic === `${this.baseTopic}/state`) {
          this._dispatch('state', parsed);
        } else if (topic === `${this.baseTopic}/action`) {
          this._dispatch('action', parsed);
        } else if (topic === `${this.baseTopic}/emote`) {
          this._dispatch('emote', parsed);
        } else if (topic === `${this.baseTopic}/private/${this.playerToken}`) {
          this._dispatch('private', parsed);
        }
      } catch {
        // Ignore malformed messages
      }
    });
  }

  _rememberMsgId(id) {
    if (!id) return false;
    if (this.seenIds.has(id)) return false;
    this.seenIds.add(id);
    this.seenQueue.push(id);
    if (this.seenQueue.length > MAX_SEEN_IDS) {
      const oldest = this.seenQueue.shift();
      this.seenIds.delete(oldest);
    }
    return true;
  }

  _handleEnvelope(env) {
    if (!env || typeof env !== 'object') return;
    if (env.s && env.s === this.instanceId) return;
    if (env.m && !this._rememberMsgId(env.m)) return;

    const ch = env.ch;
    const payload = env.p;
    const ageMs = typeof env.ts === 'number' ? Date.now() - env.ts : 0;

    if (ch === 'action' || ch === 'emote' || ch === 'private') {
      if (ageMs > MAX_ACTION_AGE_MS) return;
      if (ch === 'action' && this.role !== 'host') return;
      if (ch === 'private' && env.t && env.t !== this.playerToken) return;
      this._dispatch(ch, payload);
      return;
    }

    if (ch === 'state') {
      if (this.role === 'host') return;
      this._dispatch('state', payload);
    }
  }

  _dispatch(channel, payload) {
    if (!payload || typeof payload !== 'object') return;
    if (channel === 'state') {
      if (payload.serverNow && Date.now() - payload.serverNow > MAX_STATE_AGE_MS) return;
      if (payload.hostSessionId && typeof payload.stateRev === 'number') {
        const lastRev = this.lastStateOrder.get(payload.hostSessionId) ?? -1;
        if (payload.stateRev < lastRev) return;
        this.lastStateOrder.set(payload.hostSessionId, payload.stateRev);
      }
      this.onState(payload);
    } else if (channel === 'action') {
      this.onAction(payload);
    } else if (channel === 'emote') {
      this.onEmote(payload);
    } else if (channel === 'private') {
      if (!payload.targetToken || payload.targetToken === this.playerToken) {
        this.onPrivate(payload);
      }
    }
  }

  _publish(channel, subtopic, payload, { retain = false, targetToken = null } = {}) {
    const msgId = `m_${randomId(8)}`;
    const envelope = {
      m: msgId,
      s: this.instanceId,
      ch: channel,
      t: targetToken,
      ts: Date.now(),
      p: payload
    };
    this._rememberMsgId(msgId);
    const rawStr = JSON.stringify(envelope);

    if (this.bc) {
      try {
        this.bc.postMessage({ envelope });
      } catch {
        // ignore
      }
    }

    if (this.localOnly) return;

    for (const client of this.mqttClients.values()) {
      if (!client || !client.connected) continue;
      try {
        client.publish(`${this.baseTopic}/${subtopic}`, rawStr, { qos: 0, retain });
      } catch {
        // ignore
      }
    }
  }

  publishState(state) {
    this._publish('state', 'state', state, { retain: true });
  }

  sendAction(action) {
    const msg = {
      ...action,
      playerToken: this.playerToken,
      ts: Date.now()
    };
    this._publish('action', 'action', msg, { retain: false });
  }

  sendEmote(emoteId, senderName) {
    this._publish('emote', 'emote', {
      emoteId,
      senderName,
      ts: Date.now(),
      uid: randomId(6)
    }, { retain: false });
  }

  sendPrivate(targetToken, payload) {
    this._publish('private', `private/${targetToken}`, { ...payload, targetToken }, {
      retain: false,
      targetToken
    });
  }

  reconnectNow() {
    if (this.closed || this.localOnly) return;
    for (const broker of MQTT_BROKERS) {
      if (!this.enabledTransports.has(broker.id)) continue;
      const client = this.mqttClients.get(broker.id);
      if (!client) {
        this._connectMqtt(broker);
      } else if (!client.connected) {
        try {
          client.reconnect();
        } catch {
          this._connectMqtt(broker);
        }
      }
    }
  }

  _handleResume() {
    if (this.closed || this.localOnly) return;
    this.reconnectNow();
    try {
      this.onResume();
    } catch {
      // ignore
    }
  }

  close() {
    this.closed = true;
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._onVisibility);
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('focus', this._onWindowEvent);
      window.removeEventListener('pageshow', this._onWindowEvent);
      window.removeEventListener('online', this._onWindowEvent);
    }
    try {
      this.bc?.close();
    } catch {
      // ignore
    }
    for (const client of this.mqttClients.values()) {
      try {
        client.end(true);
      } catch {
        // ignore
      }
    }
    this.mqttClients.clear();
  }
}
