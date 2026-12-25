// App: owns the canvas, the renderer and one scene at a time (menu or match).
// The match runs at a fixed 60 ticks per second; rendering runs at the screen's rate.
import { Match } from './match.js';
import { BotController, RemoteController, newBotFrame } from './bot.js';
import { PlayerController } from './player.js';
import { Renderer } from './render.js';
import { CameraRig } from './camera.js';
import { GUIDE_OPTIONS, S, loadSettings, hasParam, STAGES } from './settings.js';
import { loadLang, isCjk } from './i18n.js';
import { initInput, onKey } from './input.js';
import { sfx } from './sfx.js';
import { net } from './net.js';
import { BASE_W, BASE_H } from './ui/dom.js';
import { Menu } from './ui/menu.js';
import { Hud } from './ui/hud.js';

const TICK = 1 / 60;
const MAX_TICKS_PER_FRAME = 8;

class App {
  constructor() {
    loadSettings();
    if (hasParam('debug')) S.debug = true;
    loadLang();
    document.body.classList.toggle('cjk', isCjk());
    this.gl = document.getElementById('gl');
    this.textCanvas = document.getElementById('text');
    this.ui = document.getElementById('ui');
    this.renderer = new Renderer(this.gl, this.textCanvas);
    this.rig = new CameraRig(this.renderer.camera);
    this.match = null;
    this.hud = null;
    this.menu = null;
    this.paused = false;
    this.acc = 0;
    this.last = performance.now();
    this.lastStage = 'drift';
    initInput();
    onKey((e) => this._key(e));
    this._pointers();
    window.addEventListener('resize', () => this.resize());
    window.visualViewport && window.visualViewport.addEventListener('resize', () => this.resize());
    const unlock = () => sfx.unlock();
    window.addEventListener('pointerdown', unlock, { capture: true });
    window.addEventListener('keydown', unlock, { capture: true });
    net.onStart = (stage, seed) => this.startMatch(stage, seed);
    const q = new URLSearchParams(location.search);
    if (q.has('stage') && STAGES[q.get('stage')]) this.startMatch(q.get('stage'), q.has('seed') ? +q.get('seed') : undefined);
    else this.toMenu();
    this.resize();
    requestAnimationFrame((t) => this._frame(t));
  }

  fullscreen() {
    const d = document.documentElement;
    const p = d.requestFullscreen ? d.requestFullscreen() : d.webkitRequestFullscreen ? d.webkitRequestFullscreen() : null;
    if (p && p.then) p.then(() => { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {}); }).catch(() => {});
  }

  _clear() {
    if (this.hud) { this.hud.destroy(); this.hud = null; }
    if (this.menu) { this.menu.destroy(); this.menu = null; }
    this.match = null;
    this.paused = false;
  }

  toMenu() {
    if (net.active) { net.active = false; }
    this._clear();
    document.body.classList.toggle('cjk', isCjk());
    this.renderer.setMenu();
    this.menu = new Menu(this.ui, this);
    this.resize();
  }

  restart() { this.startMatch(this.lastStage); }

  startMatch(stage, seed) {
    this._clear();
    this.lastStage = stage;
    S.stage = stage;
    const online = net.active && net.connected();
    if (seed === undefined) seed = (Math.random() * 4294967296) >>> 0;
    if (online) seed = net.match_seed;
    const autoplay = !online && hasParam('autoplay');
    const local = online ? net.local_team : 0;
    const m = new Match({
      stage, seed, autoplay,
      net: online ? net : null,
      localTeam: local,
      makeControllers: () => {
        const c = [null, null];
        for (let team = 0; team < 2; team++) {
          if (online) c[team] = team === local ? new PlayerController() : new RemoteController();
          else if (autoplay || team === 1) c[team] = new BotController();
          else c[team] = new PlayerController();
        }
        return c;
      },
    });
    m.camera = this.rig;
    m.sfx = sfx;
    m.start();
    this.match = m;
    this.renderer.setWorld(m);
    this.rig.setup(m.physics, m.terrain, this.renderer.overview);
    this.hud = new Hud(this.ui, this, m);
    window.__match = m; // for tests and the console
    this.acc = 0;
    this.resize();
  }

  resize() {
    const vv = window.visualViewport;
    const w = Math.round(vv ? vv.width : window.innerWidth);
    const h = Math.round(vv ? vv.height : window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // Like the old game: 1600 x 900 layout scaled to fit, extra room goes to the edges.
    const scale = Math.min(w / BASE_W, h / BASE_H);
    const lw = w / scale, lh = h / scale;
    const cs = getComputedStyle(document.documentElement);
    const safe = [parseFloat(cs.getPropertyValue('--sal')) / scale || 0, parseFloat(cs.getPropertyValue('--sar')) / scale || 0];
    this.renderer.resize(w, h, dpr, scale);
    for (const l of [this.hud, this.menu]) if (l) l.resize(lw, lh, scale, safe);
  }

  _key(e) {
    if (this.menu) { this.menu.onKey(e); return; }
    const m = this.match;
    if (!m) return;
    if (e.code === 'KeyP' || e.code === 'Escape') { this.hud.pause.toggle(); return; }
    if (e.code === 'KeyR' && m.isOver()) { if (m.net) this.toMenu(); else this.restart(); return; }
    if (e.code === 'Equal' || e.code === 'NumpadAdd') { this.rig.zoomStep(1.25); return; }
    if (e.code === 'Minus' || e.code === 'NumpadSubtract') { this.rig.zoomStep(0.8); return; }
    if (this.paused) return;
    const c = m.controllers[m.local_team];
    if (c && c.onKey) c.onKey(e);
  }

  // Camera: drag to orbit (any mouse button / one finger), wheel or two fingers to zoom.
  _pointers() {
    const pts = new Map();
    let pinch = 0;
    const el = this.gl;
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('pointerdown', (e) => {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* synthetic */ }
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
    });
    el.addEventListener('pointermove', (e) => {
      const p = pts.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if (pts.size === 1) this.rig.drag(dx, dy);
      else if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch > 0 && d > 0) this.rig.zoomStep(d / pinch);
        pinch = d;
      }
    });
    const up = (e) => { pts.delete(e.pointerId); pinch = 0; };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', (e) => { e.preventDefault(); this.rig.zoomStep(e.deltaY < 0 ? 1.12 : 1 / 1.12); }, { passive: false });
  }

  _frame(now) {
    requestAnimationFrame((t) => this._frame(t));
    const delta = Math.min(0.1, (now - this.last) / 1000);
    this.last = now;
    const m = this.match;
    if (m) {
      const running = !this.paused || m.net;
      if (running) {
        this.acc += delta;
        let n = 0;
        newBotFrame();
        while (this.acc >= TICK && n < MAX_TICKS_PER_FRAME) { m.physicsTick(); this.acc -= TICK; n++; }
        if (n === MAX_TICKS_PER_FRAME) this.acc = 0;
        m.frameUpdate(GUIDE_OPTIONS[S.guide][1]);
      }
      this.renderer.render(running ? delta : 0, m, this.rig);
      this.hud.update(delta);
    } else this.renderer.renderMenu(delta);
  }
}

window.addEventListener('DOMContentLoaded', () => { window.app = new App(); });
