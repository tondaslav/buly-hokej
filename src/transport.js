import mqtt from 'mqtt/dist/mqtt.esm';

const BROKERS = [
  { id: '0', label: 'EMQX WSS', url: 'wss://broker.emqx.io:8084/mqtt' },
  { id: '1', label: 'HiveMQ WSS', url: 'wss://broker.hivemq.com:8884/mqtt' }
];

const TOPIC_PREFIX = 'buly-hokej-cz-2026-v1';

/**
 * 100% free serverless real-time multiplayer transport:
 * - MQTT over TLS WebSockets (works across mobile 4G/5G/Wi-Fi NATs, 0 Kč)
 * - Automatic failover across public WSS brokers
 * - Simultaneous local BroadcastChannel for 0ms multi-tab TV Kostka & offline solo
 */
export class RoomTransport {
  constructor({ roomCode, role, playerToken, brokerIndex = 0, localOnly = false, onState, onAction, onEmote, onPrivate, onStatus }) {
    this.roomCode = roomCode.toUpperCase();
    this.role = role; // 'host' | 'player' | 'tv'
    this.playerToken = playerToken;
    this.brokerIndex = brokerIndex;
    this.localOnly = localOnly;
    this.onState = onState || (() => {});
    this.onAction = onAction || (() => {});
    this.onEmote = onEmote || (() => {});
    this.onPrivate = onPrivate || (() => {});
    this.onStatus = onStatus || (() => {});

    this.client = null;
    this.bc = null;
    this.closed = false;
    this.connected = false;
    this._failoverTimer = null;

    this.baseTopic = `${TOPIC_PREFIX}/room/${this.roomCode}`;
    this._initLocalChannel();

    if (localOnly) {
      this.onStatus('local', 'Sólo režim');
    } else {
      this._connectBroker(this.brokerIndex);
    }

    this._onVisibility = () => {
      if (document.visibilityState === 'visible' && !this.closed && !this.localOnly) {
        if (this.client && !this.client.connected) {
          this.onStatus('reconnecting', BROKERS[this.brokerIndex]?.label);
          this.client.reconnect();
        } else if (this.role !== 'host') {
          this.sendAction({ type: 'sync' });
        }
      }
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._onVisibility);
    }
  }

  _initLocalChannel() {
    if (typeof BroadcastChannel === 'undefined') return;
    try {
      this.bc = new BroadcastChannel(`buly-room-${this.roomCode}`);
      this.bc.onmessage = (ev) => {
        const msg = ev.data;
        if (!msg || typeof msg !== 'object') return;
        this._dispatch(msg.channel, msg.payload);
      };
    } catch {
      this.bc = null;
    }
  }

  _connectBroker(idx) {
    if (this.closed || this.localOnly) return;
    const broker = BROKERS[idx] || BROKERS[0];
    this.brokerIndex = idx % BROKERS.length;
    this.onStatus('connecting', broker.label);

    try {
      if (this.client) {
        this.client.end(true);
        this.client = null;
      }
    } catch {
      // ignore
    }

    const clientId = `buly_${this.role}_${Math.random().toString(36).slice(2, 10)}`;
    const client = mqtt.connect(broker.url, {
      clientId,
      clean: true,
      keepalive: 25,
      reconnectPeriod: 2500,
      connectTimeout: 5500
    });
    this.client = client;

    clearTimeout(this._failoverTimer);
    this._failoverTimer = setTimeout(() => {
      if (!this.connected && !this.closed && idx + 1 < BROKERS.length) {
        this._connectBroker(idx + 1);
      }
    }, 5500);

    client.on('connect', () => {
      clearTimeout(this._failoverTimer);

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
        this.connected = true;
        this.onStatus('online', broker.label);
        if (this.role !== 'host') {
          this.sendAction({ type: 'sync' });
        }
      });
    });

    client.on('reconnect', () => {
      this.connected = false;
      this.onStatus('reconnecting', broker.label);
    });

    client.on('offline', () => {
      this.connected = false;
      this.onStatus('offline', broker.label);
    });

    client.on('error', () => {
      // Handled by reconnect / failover timer
    });

    client.on('message', (topic, buf) => {
      try {
        const parsed = JSON.parse(buf.toString('utf8'));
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

  _dispatch(channel, payload) {
    if (channel === 'state') {
      if (payload?.serverNow && Date.now() - payload.serverNow > 3 * 60 * 60 * 1000) return;
      this.onState(payload);
    } else if (channel === 'action') {
      this.onAction(payload);
    } else if (channel === 'emote') {
      this.onEmote(payload);
    } else if (channel === 'private') {
      if (!payload?.targetToken || payload.targetToken === this.playerToken) {
        this.onPrivate(payload);
      }
    }
  }

  _publish(channel, subtopic, payload, retain = false) {
    if (this.bc) {
      try {
        this.bc.postMessage({ channel, payload });
      } catch {
        // ignore
      }
    }
    if (!this.localOnly && this.client && this.client.connected) {
      try {
        this.client.publish(`${this.baseTopic}/${subtopic}`, JSON.stringify(payload), { qos: 0, retain });
      } catch {
        // ignore
      }
    }
  }

  publishState(state) {
    this._publish('state', 'state', state, true);
  }

  sendAction(action) {
    const msg = {
      ...action,
      playerToken: this.playerToken,
      ts: Date.now()
    };
    this._publish('action', 'action', msg, false);
  }

  sendEmote(emoteId, senderName) {
    this._publish('emote', 'emote', {
      emoteId,
      senderName,
      ts: Date.now(),
      uid: Math.random().toString(36).slice(2, 8)
    }, false);
  }

  sendPrivate(targetToken, payload) {
    this._publish('private', `private/${targetToken}`, { ...payload, targetToken }, false);
  }

  close() {
    this.closed = true;
    clearTimeout(this._failoverTimer);
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._onVisibility);
    }
    try {
      this.bc?.close();
    } catch {
      // ignore
    }
    try {
      this.client?.end(true);
    } catch {
      // ignore
    }
  }
}
