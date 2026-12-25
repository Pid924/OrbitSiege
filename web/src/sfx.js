// Sound effects, synthesized at startup with the same recipes as before (no audio files).
// play('boom', 1.3): `size` above 1 makes it lower and louder, below 1 higher and softer.
import { S, saveSettings } from './settings.js';
import { clamp, lerp, RNG, TAU } from './util.js';

const RATE = 22050;

class Sfx {
  constructor() {
    this.ctx = null;
    this.buffers = {};
    this.gain = null;
  }

  get enabled() { return S.sound; }

  setEnabled(on) {
    S.sound = on;
    saveSettings();
  }

  // Browsers only allow audio after a tap or key press.
  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.gain = this.ctx.createGain();
    this.gain.connect(this.ctx.destination);
    this._build();
  }

  play(name, size = 1.0) {
    if (!this.enabled || !this.ctx || !this.buffers[name]) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.buffers[name];
    src.playbackRate.value = clamp(1 / Math.sqrt(Math.max(size, 0.2)), 0.5, 2.0) * (0.95 + Math.random() * 0.1);
    const g = this.ctx.createGain();
    const db = clamp(20 * Math.log10(clamp(size, 0.4, 1.6)), -8, 4) - 4;
    g.gain.value = Math.pow(10, db / 20);
    src.connect(g);
    g.connect(this.gain);
    src.start();
  }

  _make(seconds, fn) {
    const count = Math.trunc(seconds * RATE);
    const buf = this.ctx.createBuffer(1, count, RATE);
    const data = buf.getChannelData(0);
    const rng = new RNG(7);
    for (let i = 0; i < count; i++) data[i] = clamp(fn(i / RATE, rng.randfRange(-1, 1)), -1, 1) * (32000 / 32768);
    return buf;
  }

  _build() {
    const env = (t, attack, length) => {
      if (t < attack) return t / attack;
      const x = clamp((t - attack) / Math.max(length - attack, 0.001), 0, 1);
      return (1 - x) * (1 - x);
    };
    const sweep = (t, length, f0, f1) => Math.sin(TAU * (f0 * t + 0.5 * ((f1 - f0) / length) * t * t));
    let low = 0;
    const rumble = (t, n) => { low = lerp(low, n, 0.08); return clamp(low * 3 + Math.sin(TAU * (60 - 30 * t) * t) * 0.5, -1, 1); };
    const sq = (v) => (v > 0 ? 1 : v < 0 ? -1 : 0);
    const b = this.buffers, m = this._make.bind(this);
    b.fire = m(0.22, (t, n) => sweep(t, 0.22, 700, 160) * 0.6 * env(t, 0.005, 0.22) + n * 0.25 * env(t, 0, 0.06));
    b.boom = m(0.9, (t, n) => rumble(t, n) * env(t, 0.004, 0.9));
    b.hit = m(0.16, (t, n) => (Math.sin(TAU * 110 * t) * 0.7 + n * 0.4) * env(t, 0.002, 0.16));
    b.pickup = m(0.32, (t) => Math.sin(TAU * (t < 0.12 ? 660 : 990) * t) * 0.45 * env(t, 0.005, 0.32));
    b.turn = m(0.12, (t) => Math.sin(TAU * 520 * t) * 0.3 * env(t, 0.004, 0.12));
    b.fall = m(0.8, (t) => sweep(t, 0.8, 900, 120) * 0.4 * env(t, 0.02, 0.8));
    b.heal = m(0.5, (t) => (Math.sin(TAU * 880 * t) + Math.sin(TAU * 1320 * t) * 0.6) * 0.25 * env(t, 0.02, 0.5) * (0.6 + 0.4 * Math.sin(TAU * 12 * t)));
    b.zap = m(0.35, (t, n) => (sq(Math.sin(TAU * 240 * t)) * 0.25 + n * 0.25) * env(t, 0.005, 0.35));
    b.beam = m(0.9, (t, n) => (sweep(t, 0.9, 1400, 300) * 0.35 + n * 0.3) * env(t, 0.05, 0.9));
    b.win = m(0.9, (t) => Math.sin(TAU * [523, 659, 784, 1047][Math.min(Math.trunc(t / 0.18), 3)] * t) * 0.35 * env(t, 0.01, 0.9));
    b.lose = m(0.9, (t) => Math.sin(TAU * [392, 330, 262, 196][Math.min(Math.trunc(t / 0.2), 3)] * t) * 0.35 * env(t, 0.01, 0.9));
    b.click = m(0.05, (t) => Math.sin(TAU * 1200 * t) * 0.25 * env(t, 0.001, 0.05));
  }
}

export const sfx = new Sfx();
