// Supply crate that drifts down under a parachute and waits to be picked up.
import { V3 } from './util.js';

export const FALL_SCALE = 0.35;
export const MAX_FALL_SPEED = 110.0;
export const PICKUP_RADIUS = 24.0;

export class Crate {
  constructor(pos, kind, physics, terrain) {
    this.position = pos;
    this.kind = kind;
    this.physics = physics;
    this.terrain = terrain;
    this.landed = false;
    this.gone = false;
    this.expire_round = -1;
    this.rounds_left = 0;
    this.velocity = new V3();
  }

  tick(dt) {
    if (this.gone) return;
    const down = this.physics.upAt(this.position).neg();
    if (this.landed) {
      if (!this.terrain.isSolid(this.position.add(down.mul(2)))) this.landed = false;
      return;
    }
    this.velocity = this.velocity.add(this.physics.gravityAt(this.position).mul(FALL_SCALE * dt)).limitLength(MAX_FALL_SPEED);
    const next = this.position.add(this.velocity.mul(dt));
    if (this.terrain.isSolid(next.add(down))) {
      this.landed = true;
      this.velocity = new V3();
      return;
    }
    this.position = next;
    if (!this.physics.bounds.has(this.position)) this.gone = true;
  }
}
