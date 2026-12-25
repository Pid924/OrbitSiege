// Online play between two browsers over PeerJS (WebRTC data channel). The free PeerJS cloud
// only introduces the two phones; game data then goes phone to phone.
// Matches run in lockstep: both sides send their commands for every simulation tick, and a tick
// is simulated only once both sides' commands for it are known. Same seed + same inputs = same game.
// Local test: ?peerhost=127.0.0.1&peerport=9000 uses a self-run `peer` server.

export const State = { OFF: 0, WAITING: 1, CONNECTING: 2, CONNECTED: 3, CLOSED: 4, FAILED: 5 };
// Not the 2D game's rooms (nor the 360° 3D test's): versions cannot play together.
const PREFIX = new URLSearchParams(location.search).has('full3d') ? 'orbitsiege3d-v1-' : 'orbitsiege25d-v1-';
const CONNECT_TIMEOUT = 20;

class Net {
  constructor() {
    this.DELAY = 8; // input delay in ticks (~0.13 s) that hides network latency
    this.state = State.OFF;
    this.is_host = false;
    this.room_code = '';
    this.error = '';
    this.error_detail = '';
    this.active = false;
    this.match_seed = 0;
    this.match_stage = 'drift';
    this.local_team = 0;
    this._inputs = new Map();
    this._sums = new Map();
    this.desync = false;
    this.peer = null;
    this.conn = null;
    this.listeners = new Set();
    this.onStart = null; // (stage, seed) when the host starts a match
    this._connectTimer = null;
    window.addEventListener('pagehide', () => {
      try { if (this.conn && this.conn.open) this.conn.send(JSON.stringify({ k: 'bye' })); } catch (e) { /* closing */ }
    });
  }

  available() { return typeof window.Peer === 'function'; }
  connected() { return this.state === State.CONNECTED; }
  onChange(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  _changed() { for (const fn of [...this.listeners]) fn(); }

  _opts() {
    const q = new URLSearchParams(location.search);
    const o = { debug: 0, config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:global.stun.twilio.com:3478' }] } };
    if (q.get('peerhost')) { o.host = q.get('peerhost'); o.port = +(q.get('peerport') || 9000); o.secure = false; o.path = '/'; }
    return o;
  }

  _reset() {
    try { if (this.conn) this.conn.close(); } catch (e) { /* gone */ }
    try { if (this.peer) this.peer.destroy(); } catch (e) { /* gone */ }
    this.peer = null; this.conn = null;
    clearTimeout(this._connectTimer);
  }

  _wire(c) {
    this.conn = c;
    c.on('open', () => { clearTimeout(this._connectTimer); this.state = State.CONNECTED; this._changed(); });
    c.on('data', (d) => { let data = null; try { data = JSON.parse(String(d)); } catch (e) { return; } if (data && typeof data === 'object') this._onMessage(data); });
    c.on('close', () => this._lost());
    c.on('error', (e) => { if (this.state !== State.CONNECTED) this._fail('เชื่อมต่อไม่ได้', String((e && e.type) || e)); });
  }

  hostRoom() {
    this._reset();
    this.is_host = true;
    this.local_team = 0;
    this.room_code = String(1000 + Math.floor(Math.random() * 9000));
    this.error = '';
    this.state = State.WAITING;
    const peer = new window.Peer(PREFIX + this.room_code, this._opts());
    this.peer = peer;
    peer.on('connection', (c) => { if (this.conn) { c.close(); return; } this._wire(c); });
    peer.on('error', (e) => {
      const kind = String((e && e.type) || e);
      if (kind === 'unavailable-id' && this.state === State.WAITING) this.hostRoom(); // code taken: pick another
      else if (this.state !== State.CONNECTED) this._fail('เชื่อมต่อไม่ได้', kind);
    });
    // Phones drop the signalling socket in the background; reconnect with the same code.
    peer.on('disconnected', () => { try { if (this.peer && !this.peer.destroyed) this.peer.reconnect(); } catch (e) { /* gone */ } });
    this._changed();
  }

  joinRoom(code) {
    this._reset();
    this.is_host = false;
    this.local_team = 1;
    this.room_code = code;
    this.error = '';
    this.state = State.CONNECTING;
    const peer = new window.Peer(this._opts());
    this.peer = peer;
    peer.on('open', () => this._wire(peer.connect(PREFIX + code, { reliable: true, serialization: 'raw' })));
    peer.on('error', (e) => {
      const kind = String((e && e.type) || e);
      if (kind === 'peer-unavailable') this._fail('ไม่พบห้องนี้ ตรวจรหัสอีกครั้ง');
      else if (this.state !== State.CONNECTED) this._fail('เชื่อมต่อไม่ได้', kind);
    });
    this._connectTimer = setTimeout(() => { if (this.state === State.CONNECTING) this._fail('เชื่อมต่อไม่ได้', 'timeout'); }, CONNECT_TIMEOUT * 1000);
    this._changed();
  }

  close() {
    if (this.state === State.OFF) return;
    if (this.state === State.CONNECTED) this.send({ k: 'bye' });
    this._reset();
    this.state = State.OFF;
    this.active = false;
    this._changed();
  }

  send(data) {
    if (this.state === State.CONNECTED && this.conn && this.conn.open) this.conn.send(JSON.stringify(data));
  }

  // Host only: pick the map and seed, tell the guest, and both open the match.
  startMatch(stage) {
    const data = { k: 'start', stage, seed: Math.floor(Math.random() * 4294967296) };
    this.send(data);
    this._begin(data);
  }

  _begin(data) {
    this.match_stage = String(data.stage);
    this.match_seed = Number(data.seed) >>> 0;
    this._inputs.clear();
    this._sums.clear();
    this.desync = false;
    this.active = true;
    if (this.onStart) this.onStart(this.match_stage, this.match_seed);
  }

  // Our commands for `tick`, stored as the other side will read them (JSON round trip).
  sendTick(tick, commands) {
    const data = { k: 'in', t: tick, c: commands };
    this.send(data);
    this._store(tick, this.local_team, JSON.parse(JSON.stringify(data)).c);
  }

  hasTick(tick) {
    const v = this._inputs.get(tick);
    return !!v && v[0] !== null && v[1] !== null;
  }

  // Host commands first, then guest commands. Each side may only steer its own team.
  takeTick(tick) {
    const out = [];
    const v = this._inputs.get(tick);
    for (let team = 0; team < 2; team++) {
      for (const cmd of v[team]) {
        if (cmd && typeof cmd === 'object') { cmd.team = team; out.push(cmd); }
      }
    }
    this._inputs.delete(tick);
    return out;
  }

  sendSum(tick, value) {
    this.send({ k: 'sum', t: tick, v: value });
    this._storeSum(tick, this.local_team, value);
  }

  _store(tick, team, commands) {
    if (!this._inputs.has(tick)) this._inputs.set(tick, [null, null]);
    this._inputs.get(tick)[team] = Array.isArray(commands) ? commands : [];
  }

  _storeSum(tick, team, value) {
    if (!this._sums.has(tick)) this._sums.set(tick, [null, null]);
    const s = this._sums.get(tick);
    s[team] = value;
    if (s[0] !== null && s[1] !== null) {
      if (s[0] !== s[1]) { this.desync = true; console.warn('online desync at tick', tick); }
      this._sums.delete(tick);
    }
  }

  _onMessage(data) {
    const remote = 1 - this.local_team;
    switch (String(data.k || '')) {
      case 'start': if (!this.is_host) this._begin(data); break;
      case 'in': this._store(Number(data.t), remote, data.c); break;
      case 'sum': this._storeSum(Number(data.t), remote, Number(data.v)); break;
      case 'bye': this._lost(); break;
    }
  }

  // Give up on the other phone (it stopped sending).
  drop() {
    if (this.state === State.CONNECTED) this.send({ k: 'bye' });
    this._lost();
  }

  _fail(text, detail = '') {
    this.error = text;
    this.error_detail = detail;
    this.state = State.FAILED;
    this._reset();
    this._changed();
  }

  _lost() {
    if (this.state === State.CONNECTED || this.state === State.CONNECTING) {
      this.state = State.CLOSED;
      this._reset();
      this._changed();
    }
  }
}

export const net = typeof window !== 'undefined' ? new Net() : null;
