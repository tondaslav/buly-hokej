// Pure Web Audio API Hockey Arena Soundboard

class ArenaAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    try {
      this.muted = localStorage.getItem('buly_muted') === '1';
    } catch {
      // ignore
    }
  }

  unlock() {
    if (this.muted) return;
    try {
      if (!this.ctx && typeof window !== 'undefined') {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    } catch {
      this.ctx = null;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    try {
      localStorage.setItem('buly_muted', this.muted ? '1' : '0');
    } catch {
      // ignore
    }
    if (!this.muted) this.unlock();
    return this.muted;
  }

  _ready() {
    if (this.muted) return null;
    try {
      this.unlock();
      if (!this.ctx || this.ctx.state === 'closed') return null;
      return this.ctx;
    } catch {
      return null;
    }
  }

  playGoalHorn() {
    try {
      const ctx = this._ready();
      if (!ctx) return;
      const now = ctx.currentTime;
      const freqs = [116.54, 146.83, 174.61, 233.08]; // Brass arena chord
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sawtooth' : 'square';
        osc.frequency.setValueAtTime(f * 0.992, now);
        osc.frequency.linearRampToValueAtTime(f, now + 0.08);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(640, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.065, now + 0.07);
        gain.gain.setValueAtTime(0.06, now + 0.72);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.08);
      });
    } catch {
      // ignore audio errors
    }
  }

  playWhistle() {
    try {
      const ctx = this._ready();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(2850, now);
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(36, now);
      lfoGain.gain.setValueAtTime(160, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.03);
      gain.gain.setValueAtTime(0.08, now + 0.34);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      lfo.start(now);
      osc.stop(now + 0.46);
      lfo.stop(now + 0.46);
    } catch {
      // ignore audio errors
    }
  }

  playFaceoff() {
    try {
      const ctx = this._ready();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    } catch {
      // ignore audio errors
    }
  }

  playTick(urgent = false) {
    try {
      const ctx = this._ready();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(urgent ? 980 : 660, now);
      gain.gain.setValueAtTime(urgent ? 0.075 : 0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // ignore audio errors
    }
  }

  playCorrect() {
    try {
      const ctx = this._ready();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.075);
        gain.gain.setValueAtTime(0.0001, now + i * 0.075);
        gain.gain.exponentialRampToValueAtTime(0.09, now + i * 0.075 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.075 + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.075);
        osc.stop(now + i * 0.075 + 0.26);
      });
    } catch {
      // ignore audio errors
    }
  }

  playWrong() {
    try {
      const ctx = this._ready();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.linearRampToValueAtTime(132, now + 0.28);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.34);
    } catch {
      // ignore audio errors
    }
  }

  playFanfare() {
    try {
      const ctx = this._ready();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [392.0, 523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, i) => {
        const start = now + i * 0.09;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.09, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + (i === notes.length - 1 ? 0.7 : 0.3));
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.75);
      });
    } catch {
      // ignore audio errors
    }
  }
}

export const audio = new ArenaAudio();
