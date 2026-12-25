// A gunner. `position` is the feet; "up" points away from the planet (or against the pull).
// `facing` is the heading along the ground; `pitch` is the barrel's angle above level, in degrees.
import { V3, Color, Y_UP, clamp, degToRad, radToDeg, datan2, dsin, dcos } from './util.js';
import * as Weapons from './weapons.js';

export const MAX_HP = 100;
export const WALK_SPEED = 45.0;
export const CLIMB = 12; // steepest step a unit walks up
export const SAFE_DROP = 28; // deeper than this, walking steps off the ledge and falls (unless safe)

export class Unit {
  constructor() {
    this.position = new V3();
    this.unit_id = 0;
    this.team = 0;
    this.unit_name = '';
    this.color = new Color(1, 1, 1);
    this.hp = MAX_HP;
    this.MAX_HP = MAX_HP;
    this.alive = true;
    this.facing = new V3(1, 0, 0);
    this.pitch = 35;
    this.charge = 0;
    this.velocity = new V3();
    this.grounded = false;
    this.up = Y_UP.clone();
    this.is_active = false;
    this.poison_turns = 0;
    this.buffs = {};
    this.buff_keep = false;
    this.barrier = false;
    this.rooted_turns = 0;
    this.skip_next = false;
    this.element = '';
    this.suit = new Color(1, 1, 1);
    this.walk_mult = 1.0;
    this.special_used = false;
    this.power_bonus = 0;
    this.bloom_next = false;
    this.order_num = 0;
    this.order_done = false;
    this.fell_into_core = false;
    this.aim_range = new V3(-70, 90, 0); // allowed pitch (x..y) right now, for drawing
    this.tilt = 0; // degrees the ground rises ahead (along facing)
    this.physics = null;
    this.terrain = null;
    this.onFell = null;
  }

  setup(id, team, name, teamColor, physics, terrain) {
    this.unit_id = id;
    this.team = team;
    this.unit_name = name;
    this.color = teamColor;
    this.physics = physics;
    this.terrain = terrain;
    this.up = physics.upAt(this.position);
    this.facing = this.facing.onPlane(this.up);
  }

  setElement(e) {
    this.element = e;
    this.suit = Weapons.ELEMENT_INFO[e].color;
    this.walk_mult = Weapons.ELEMENT_INFO[e].walk;
  }

  bodyCenter() { return this.position.add(this.up.mul(9)); }
  muzzle() { return this.position.add(this.up.mul(10)).add(this.aimDir().mul(14)); }

  // Barrel direction for a heading and pitch (degrees above level).
  dirFor(facing, pitch) {
    const p = degToRad(pitch);
    return facing.mul(dcos(p)).add(this.up.mul(dsin(p))).norm();
  }
  aimDir() { return this.dirFor(this.facing, this.pitch); }
  right() { return this.facing.cross(this.up).norm(); }

  setFacing(f) {
    if (this.physics.plane_z !== null) f = new V3(f.x, f.y, 0);
    this.facing = f.onPlane(this.up, this.facing);
  }

  // 2.5D: back onto the play plane (guards against rounding drift).
  _toPlane() {
    const z = this.physics.plane_z;
    if (z === null) return;
    if (this.position.z !== z) this.position = new V3(this.position.x, this.position.y, z);
    if (this.velocity.z !== 0) this.velocity = new V3(this.velocity.x, this.velocity.y, 0);
    if (this.facing.z !== 0) {
      const f = new V3(this.facing.x, this.facing.y, 0);
      if (f.lenSq() > 1e-9) this.facing = f.norm();
    }
  }

  tick(dt) {
    if (!this.alive) return;
    const ph = this.physics, ter = this.terrain;
    this._toPlane();
    this.up = ph.upAt(this.position);
    this.facing = this.facing.onPlane(this.up);
    if (this.grounded && !ter.isSolid(this.position.sub(this.up.mul(2)))) this.grounded = false;
    if (this.grounded) return;
    this.velocity = this.velocity.add(ph.gravityAt(this.position).mul(dt));
    const n = Math.max(1, Math.ceil(this.velocity.len() * dt / 3.0));
    const step = this.velocity.mul(dt / n);
    for (let i = 0; i < n; i++) {
      const next = this.position.add(step);
      if (ter.isSolid(next)) { this._land(); break; }
      this.position = next;
    }
    if (!ph.bounds.has(this.position)) {
      if (this.onFell) this.onFell(this);
      this.die();
      return;
    }
    for (const p of ph.planets) {
      if (this.position.dist(p.center) < Math.max(16, p.radius * 0.2)) {
        this.fell_into_core = true;
        if (this.onFell) this.onFell(this);
        this.die();
        return;
      }
    }
  }

  _land() {
    this.grounded = true;
    this.velocity = new V3();
    this.up = this.physics.upAt(this.position);
    for (let i = 0; i < 12; i++) {
      if (!this.terrain.isSolid(this.position)) break;
      this.position = this.position.add(this.up);
    }
  }

  // dir +1 walks forward along `facing`, -1 backward. `safe` stops at ledges.
  walk(dir, dt, safe = false) {
    if (!this.grounded || !this.alive || dir === 0 || this.rooted_turns > 0) return;
    const ter = this.terrain, up = this.up, start = this.position;
    this._toPlane();
    let next = this.position.add(this.facing.mul(dir * WALK_SPEED * this.walk_mult * dt));
    let climbed = 0;
    while (ter.isSolid(next) && climbed < CLIMB) { next = next.add(up); climbed++; }
    if (ter.isSolid(next)) return; // wall too steep
    this.position = next;
    for (let i = 0; i < SAFE_DROP; i++) {
      if (ter.isSolid(this.position.sub(up))) return;
      this.position = this.position.sub(up);
    }
    if (safe) { this.position = start; return; }
    this.position = next; // stepped off the ledge: fall from the edge
    this.grounded = false;
    this.velocity = new V3();
  }

  // Slope of the ground ahead in degrees (positive = rising along `facing`).
  groundTilt() {
    if (!this.grounded) return 0;
    const up = this.up, f = this.facing, reach = 16;
    const heights = [];
    for (const d of [-reach, reach]) {
      let h = -24;
      for (let k = 24; k >= -24; k--) {
        if (this.terrain.isSolid(this.position.add(f.mul(d)).add(up.mul(k - 1)))) { h = k; break; }
      }
      heights.push(h);
    }
    return clamp(radToDeg(datan2(heights[1] - heights[0], reach * 2)), -35, 35);
  }

  heal(amount) {
    if (!this.alive) return 0;
    const before = this.hp;
    this.hp = Math.min(MAX_HP, this.hp + amount);
    return this.hp - before;
  }

  takeDamage(amount) {
    if (!this.alive || amount <= 0) return;
    this.hp = Math.max(0, this.hp - amount);
    if (this.hp === 0) this.die();
  }

  die() {
    if (!this.alive) return;
    this.alive = false;
    this.hp = 0;
    this.is_active = false;
  }
}
