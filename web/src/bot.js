// Bot opponent. Searches shots with the same physics simulation the game uses, then aims and
// fires through ordinary match commands, exactly like a human would.
import { V3, RNG, INF, clamp, degToRad, sign } from './util.js';
import { MAX_SPEED } from './physics.js';
import * as Weapons from './weapons.js';
import { BOT_LEVELS, S, FLAT } from './settings.js';

export const THINK_DELAY = 0.7;
export const FRAME_BUDGET_MS = 6;
export const AIM_SPEED = 1.6;
export const CHARGE_TIME = 2.6;
export const FRIENDLY_RADIUS = 60.0;
export const CRATE_REACH = 320.0;
export const GOOD_SHOT = 45.0;
export const MAX_WALK_TIME = 2.6;

const State = { IDLE: 0, WAIT: 1, WALK: 2, SEARCH: 3, AIM: 4, CHARGE: 5 };
const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
// Shot search time per rendered frame, shared by every tick in that frame: on a slow screen
// several ticks run per frame, and without this cap the search alone would stall the frame.
const FRAME_CAP_MS = 7;
let frameSpent = 0;
export function newBotFrame() { frameSpent = 0; }

export class BotController {
  constructor(seed = (Math.random() * 4294967296) >>> 0, budgetMs = FRAME_BUDGET_MS) {
    this.rng = new RNG(seed);
    this.budget = budgetMs;
    this.game = null;
    this.team = 1;
    this.unit = null;
    this.state = State.IDLE;
    this.wait = 0;
    this.candidates = [];
    this.refined = false;
    this.best_facing = new V3(1, 0, 0);
    this.best_pitch = 30;
    this.walk_facing = new V3(1, 0, 0);
    this.best_power = 0.6;
    this.best_score = INF;
    this.charge = 0;
    this.walk_dir = 0;
    this.walk_goal = null;
    this.walk_time = 0;
    this.walked_for_aim = false;
    this._last_pos = new V3();
    this._stuck = 0;
    this.angle_error_deg = 0.8;
    this.power_error = 0.01;
  }

  setup(game, team) {
    this.game = game;
    this.team = team;
    const level = BOT_LEVELS[S.bot_level] || BOT_LEVELS[0];
    this.angle_error_deg = level[1];
    this.power_error = level[2];
  }

  cmd(c) { c.team = this.team; this.game.submitCommand(c); }

  beginTurn(u) {
    this.unit = u;
    this.state = State.WAIT;
    this.wait = THINK_DELAY;
    this.best_score = INF;
    this.refined = false;
    this.charge = 0;
    this.walked_for_aim = false;
    this._fillCandidates();
    if (this._wantSpecial()) {
      this.cmd({ type: 'weapon', index: Weapons.LIST.indexOf('special') });
      this.state = State.IDLE; // the power ends the turn
      return;
    }
    this.cmd({ type: 'weapon', index: Weapons.LIST.indexOf(this._pickWeapon()) });
    const crate = this._reachableCrate();
    if (crate !== null) this._startWalk(crate.position, 0);
  }

  // Headings toward each enemy (and a few around them), pitches across the weapon's range, powers.
  _fillCandidates() {
    this.candidates = [];
    this.best_score = INF;
    this.refined = false;
    const u = this.unit, g = this.game;
    if (u.rooted_turns > 0) {
      // Netted: the barrel is stuck, so only the power can be chosen.
      this.refined = true;
      for (let p = 5; p <= 100; p++) this.candidates.push([u.facing, u.pitch, p / 100]);
      return;
    }
    const headings = [];
    for (const e of g.units) {
      if (!e.alive || e.team === this.team) continue;
      const to = e.position.sub(u.position).onPlane(u.up, u.facing);
      if (FLAT) continue;
      for (let d = -12; d <= 12; d += 4) headings.push(to.rotatedAround(u.up, degToRad(d)));
    }
    // 2.5D: only two headings, forward and back along the plane (shots can curve around a planet).
    if (FLAT) headings.push(u.facing, u.facing.neg());
    const r = g.levelRange();
    const step = FLAT ? Math.max(2, (r.y - r.x) / 30) : Math.max(5, (r.y - r.x) / 9);
    for (const f of headings) {
      for (let p = r.x; p <= r.y + 0.01; p += step) {
        for (let pw = 30; pw <= 100; pw += 10) this.candidates.push([f, p, pw / 100]);
      }
    }
    // Random order, so a turn that runs out of time still tried a bit of everything.
    for (let i = this.candidates.length - 1; i > 0; i--) {
      const j = this.rng.randi() % (i + 1);
      const t = this.candidates[i]; this.candidates[i] = this.candidates[j]; this.candidates[j] = t;
    }
  }

  // Mostly plasma; uses Last Stand when unlocked, and the special shells now and then.
  _pickWeapon() {
    const g = this.game, team = this.team;
    if (g.weaponAvailable(team, 'rage') && this.rng.randf() < 0.8) return 'rage';
    const weights = { plasma: 5, cluster: 1, driller: 1, double: 1, triple: 1, snare: 0.7, seeker: 0.6, sky: 0.6 };
    let total = 0;
    for (const id in weights) if (g.weaponAvailable(team, id)) total += weights[id];
    let roll = this.rng.randf() * total;
    for (const id in weights) {
      if (g.weaponAvailable(team, id)) {
        roll -= weights[id];
        if (roll <= 0) return id;
      }
    }
    return 'plasma';
  }

  // Element power: fire and water now and then; wood when the team is hurt.
  _wantSpecial() {
    const g = this.game;
    if (!g.weaponAvailable(this.team, 'special')) return false;
    if (this.unit.element === 'wood') {
      let missing = 0;
      for (const u of g.units) if (u.alive && u.team === this.team) missing += u.MAX_HP - u.hp;
      return missing >= 60;
    }
    return this.rng.randf() < 0.15;
  }

  endTurn() { this.unit = null; this.state = State.IDLE; }

  physicsTick(delta) {
    const g = this.game, u = this.unit;
    if (u === null || !g.isTurnOf(this.team)) return;
    switch (this.state) {
      case State.WAIT:
        this.wait -= delta;
        if (this.wait <= 0) this.state = this.walk_dir !== 0 ? State.WALK : State.SEARCH;
        break;
      case State.WALK: this._walkStep(delta); break;
      case State.SEARCH: this._searchStep(); break;
      case State.AIM: {
        // Turn and tilt the barrel toward the chosen shot at AIM_SPEED.
        const step = AIM_SPEED * delta;
        const want = this.best_facing.onPlane(u.up, u.facing);
        const yaw = u.facing.signedAngle(want, u.up);
        const dp = this.best_pitch - u.pitch;
        const stepDeg = step * 180 / Math.PI;
        const facing = Math.abs(yaw) <= step || FLAT ? want : u.facing.rotatedAround(u.up, sign(yaw) * step);
        const pitch = Math.abs(dp) <= stepDeg ? this.best_pitch : u.pitch + sign(dp) * stepDeg;
        this.cmd({ type: 'aim', facing: facing.arr(), pitch });
        if (Math.abs(yaw) <= step && Math.abs(dp) <= stepDeg) this.state = State.CHARGE;
        break;
      }
      case State.CHARGE:
        this.charge = Math.min(this.best_power, this.charge + delta / CHARGE_TIME);
        this.cmd({ type: 'charge', value: this.charge });
        if (this.charge >= this.best_power) {
          this.cmd({ type: 'fire', facing: this.best_facing.arr(), pitch: this.best_pitch, power: this.best_power });
          this.state = State.IDLE;
        }
        break;
    }
  }

  _searchStep() {
    const g = this.game, u = this.unit;
    const start = now();
    const targets = g.unitHitPoints();
    const allowed = this.budget > 1e6 ? this.budget : Math.min(this.budget, FRAME_CAP_MS - frameSpent);
    while (this.candidates.length && now() - start < allowed) {
      const c = this.candidates.pop();
      const pitch = g.clampPitch(c[1]);
      const score = this._scoreShot(c[0], pitch, c[2], targets);
      if (score < this.best_score) { this.best_score = score; this.best_facing = c[0]; this.best_pitch = pitch; this.best_power = c[2]; }
    }
    frameSpent += now() - start;
    if (this.candidates.length) return;
    if (this.best_score > GOOD_SHOT && !this.walked_for_aim && u.rooted_turns === 0) {
      // No good shot from here: take a few steps (toward the enemy, or the other way) and look again.
      this.walked_for_aim = true;
      const enemy = this._nearestEnemy();
      let dir = enemy ? enemy.position.sub(u.position).onPlane(u.up, u.facing) : u.facing;
      if (this.rng.randf() < 0.35) dir = dir.neg();
      this._startWalk(null, this.rng.randfRange(0.8, 1.8), dir);
      return;
    }
    if (!this.refined && this.best_score < INF) {
      // Second pass: fine grid around the best coarse shot.
      this.refined = true;
      for (let da = FLAT ? 0 : -4; da <= (FLAT ? 0 : 4); da += 2) {
        const f = this.best_facing.rotatedAround(u.up, degToRad(da));
        for (let dp = -4; dp <= 4; dp += 2) {
          for (let dw = -5; dw <= 5; dw++) this.candidates.push([f, this.best_pitch + dp, clamp(this.best_power + dw * 0.01, 0.05, 1)]);
        }
      }
      return;
    }
    if (this.best_score === INF) {
      // Nothing lands: lob something toward the nearest enemy.
      const enemy = this._nearestEnemy();
      this.best_facing = enemy ? enemy.position.sub(u.position).onPlane(u.up, u.facing) : u.facing;
      this.best_pitch = g.clampPitch(45);
      this.best_power = 0.6;
    }
    if (u.rooted_turns > 0) { this.best_facing = u.facing; this.best_pitch = u.pitch; }
    else {
      if (!FLAT) this.best_facing = this.best_facing.rotatedAround(u.up, degToRad(this.rng.randfn(0, this.angle_error_deg)));
      this.best_pitch = g.clampPitch(this.best_pitch + this.rng.randfn(0, this.angle_error_deg));
    }
    this.best_power = clamp(this.best_power + this.rng.randfn(0, this.power_error), 0.05, 1);
    this.state = State.AIM;
  }

  _reachableCrate() {
    const u = this.unit;
    if (u.rooted_turns > 0) return null;
    let best = null, bestD = CRATE_REACH;
    for (const c of this.game.crates) {
      if (c.gone || !c.landed) continue;
      const d = c.position.dist(u.position);
      if (d < bestD && Math.abs(c.position.sub(u.position).dot(u.up)) < 60) { bestD = d; best = c; }
    }
    return best;
  }

  // Walks toward `goal` (or along `dir` for `seconds`): faces that way, then walks forward.
  _startWalk(goal, seconds, dir = null) {
    const u = this.unit;
    this.walk_goal = goal;
    this.walk_time = goal === null ? seconds : MAX_WALK_TIME;
    if (goal !== null) dir = goal.sub(u.position).onPlane(u.up, u.facing);
    this.walk_facing = dir;
    this.walk_dir = 1;
    this._last_pos = u.position;
    this._stuck = 0;
    if (this.state !== State.WAIT) this.state = State.WALK;
  }

  _walkStep(delta) {
    const u = this.unit;
    this.walk_time -= delta;
    let done = this.walk_time <= 0;
    if (this.walk_goal !== null && u.position.dist(this.walk_goal) < 8) done = true;
    if (u.position.dist(this._last_pos) < 0.2) {
      this._stuck += delta;
      if (this._stuck > 0.35) done = true; // wall or ledge
    } else this._stuck = 0;
    this._last_pos = u.position;
    if (done || !u.alive) {
      this.walk_dir = 0;
      this.walk_goal = null;
      this.wait = 0.3;
      this.state = State.WAIT;
      this._fillCandidates(); // the view changed: search again from here
      return;
    }
    if (this.walk_goal !== null) this.walk_facing = this.walk_goal.sub(u.position).onPlane(u.up, u.facing);
    this.cmd({ type: 'aim', facing: this.walk_facing.arr() });
    this.cmd({ type: 'walk', dir: 1, safe: true }); // bots never walk off ledges
  }

  _scoreShot(facing, pitch, power, targets) {
    const g = this.game, u = this.unit;
    const dir = u.dirFor(facing, pitch);
    const muzzle = u.position.add(u.up.mul(10)).add(dir.mul(14));
    const impact = g.physics.simulateShot(muzzle, dir.mul(power * MAX_SPEED), g.terrain, targets);
    if (impact === null) return INF;
    let score = INF;
    const safe = !!Weapons.getDef(g.currentWeaponId()).friendly_safe;
    for (const v of g.units) {
      if (!v.alive) continue;
      const d = impact.dist(v.bodyCenter());
      if (v.team === this.team) { if (d < FRIENDLY_RADIUS && !safe) score += 500; }
      else score = Math.min(score, d);
    }
    return score;
  }

  _nearestEnemy() {
    let best = null, bestD = INF;
    for (const v of this.game.units) {
      if (v.alive && v.team !== this.team) {
        const d = v.position.dist(this.unit.position);
        if (d < bestD) { bestD = d; best = v; }
      }
    }
    return best;
  }
}

// The other phone's team in an online match: its commands arrive through the network.
export class RemoteController {
  setup(game, team) { this.game = game; this.team = team; }
  beginTurn() {}
  endTurn() {}
  physicsTick() {}
}
