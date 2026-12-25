// A shell in flight. Integration mirrors SpacePhysics.simulateShot so the bot's predictions hold.
import { V3, clamp } from './util.js';
import * as SP from './physics.js';
import * as Weapons from './weapons.js';

export class Projectile {
  constructor(game, start, vel, weapon, ignoreTime = 0.15) {
    this.game = game;
    this.position = start;
    this.vel = vel;
    this.weapon_id = weapon;
    this.unit_ignore_time = ignoreTime;
    this.age = 0;
    this.done = false;
    this.drill_left = -1;
    this.homing_target = null;
    this.trail = [];
    this.wind_mult = 1.0; // Trident side shells drift more with the solar wind
  }

  tick(dt) {
    const w = Weapons.getDef(this.weapon_id);
    const game = this.game, ph = game.physics;
    const h = dt / SP.SUBSTEPS;
    if (ph.plane_z !== null) { // 2.5D: stay on the play plane
      if (this.position.z !== ph.plane_z) this.position = new V3(this.position.x, this.position.y, ph.plane_z);
      if (this.vel.z !== 0) this.vel = new V3(this.vel.x, this.vel.y, 0);
    }
    for (let i = 0; i < SP.SUBSTEPS; i++) {
      if (this.done) break;
      this.age += h;
      if (this.drill_left >= 0) {
        this.drill_left -= h;
        this.position = this.position.add(this.vel.mul(h));
        game.terrain.carve(this.position, w.drill_width ?? 9.0);
        if (game.unitAt(this.position) !== null) this._detonate(false);
        else if (this.drill_left <= 0 || !ph.bounds.has(this.position)) this._detonate();
        continue;
      }
      if (!(w.homing && this.age > w.homing_delay && this._steer(w, h))) {
        this.vel = this.vel.add(ph.gravityAt(this.position).add(ph.wind.mul(this.wind_mult)).mul(h));
      }
      this.position = this.position.add(this.vel.mul(h));
      if (!ph.bounds.has(this.position)) this.done = true; // lost in space
      else if (this.age > SP.MAX_FLIGHT_TIME) this._detonate();
      else if (game.terrain.isSolid(this.position)) {
        if (w.drill_time) {
          this.drill_left = w.drill_time;
          this.vel = this.vel.norm().mul(170);
        } else this._detonate();
      } else if (this.age > this.unit_ignore_time && this._enemyOrAnyAt(w, this.position)) this._detonate(true);
    }
    this.trail.push(this.position);
    if (this.trail.length > 40) this.trail.shift();
  }

  _enemyOrAnyAt(w, pos) {
    const u = this.game.unitAt(pos);
    if (u === null) return false;
    return !(w.friendly_safe && u.team === this.game.current_team);
  }

  // Turns toward the locked target (at most turn_rate rad/s). False when nothing to chase.
  _steer(w, h) {
    const game = this.game;
    if (this.homing_target === null || !this.homing_target.alive) {
      this.homing_target = null;
      const near = game.nearestEnemy(this.position, game.current_team);
      if (near && near.bodyCenter().dist(this.position) <= (w.lock_range ?? Infinity)) this.homing_target = near;
    }
    if (this.homing_target === null) return false;
    const speed = Math.max(this.vel.len(), 420);
    const cur = this.vel.norm();
    const want = this.homing_target.bodyCenter().sub(this.position).norm();
    const angle = cur.angleTo(want);
    const turn = clamp(angle, 0, w.turn_rate * h);
    let dir = want;
    if (angle > 1e-6) {
      let axis = cur.cross(want);
      if (axis.lenSq() < 1e-12) axis = cur.onPlane(new V3(0, 1, 0)).cross(cur);
      dir = cur.rotatedAround(axis.norm(), turn);
    }
    this.vel = dir.mul(speed);
    return true;
  }

  _detonate(direct = false) {
    this.done = true;
    this.game.onDetonation(this.position, this.weapon_id, this.vel, direct);
  }
}
