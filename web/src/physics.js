// Deterministic space physics in 3D, shared by live shells and the bot's shot simulator.
// Every planet pulls with point gravity; solar wind is a constant push that changes each turn.
import { V3, Box3, Y_UP } from './util.js';

export const G = 320.0; // roughly the surface gravity (units/s^2) of any planet, since mass = radius^2
export const SOFTENING = 30.0;
export const MAX_SPEED = 950.0;
export const HOLD_PULL = 4000.0; // extra pull at the hold radius of a "hold" planet
export const SUBSTEPS = 2;
export const DT = 1.0 / (60.0 * SUBSTEPS);
export const MAX_FLIGHT_TIME = 12.0;
export const UNIT_HIT_RADIUS = 12.0;

export class SpacePhysics {
  constructor() {
    this.planets = []; // {center: V3, radius, mass, hold}
    this.uniform_gravity = new V3(); // flat "fall = death" stages pull straight down
    this.wind = new V3();
    this.bounds = new Box3(-250, -250, -250, 2000, 2000, 2000);
    this.plane_z = null; // 2.5D: everything moves on the plane z = plane_z
  }

  addPlanet(center, radius, hold = 0) {
    this.planets.push({ center, radius, mass: radius * radius, hold });
  }

  // Gravity into out[0..2] (hot path, no allocation).
  gravityXYZ(px, py, pz, out) {
    let gx = this.uniform_gravity.x, gy = this.uniform_gravity.y, gz = this.uniform_gravity.z;
    for (const p of this.planets) {
      const dx = p.center.x - px, dy = p.center.y - py, dz = p.center.z - pz;
      const d2 = dx * dx + dy * dy + dz * dz;
      const distSq = d2 + SOFTENING * SOFTENING;
      const l = Math.sqrt(d2);
      if (l <= 0) continue;
      const nx = dx / l, ny = dy / l, nz = dz / l;
      let pull = G * p.mass / distSq;
      if (p.hold > p.radius) {
        const up = (l - p.radius) / (p.hold - p.radius);
        if (up > 0) pull += HOLD_PULL * up * up;
      }
      gx += nx * pull; gy += ny * pull; gz += nz * pull;
    }
    out[0] = gx; out[1] = gy; out[2] = gz;
  }

  gravityAt(p) {
    const o = [0, 0, 0];
    this.gravityXYZ(p.x, p.y, p.z, o);
    return new V3(o[0], o[1], o[2]);
  }

  dominantPlanet(pos) {
    let best = null, bestPull = -1;
    for (const p of this.planets) {
      const pull = p.mass / (pos.distSq(p.center) + 1);
      if (pull > bestPull) { bestPull = pull; best = p; }
    }
    return best;
  }

  // Local "up": away from the planet that pulls hardest, else against the uniform pull.
  upAt(pos) {
    const p = this.dominantPlanet(pos);
    if (!p) return this.uniform_gravity.lenSq() > 0 ? this.uniform_gravity.norm().neg() : Y_UP.clone();
    const v = pos.sub(p.center);
    return v.lenSq() > 0.01 ? v.norm() : Y_UP.clone();
  }

  // Simulates a shot without side effects, using the same integration as Projectile.
  // Returns the impact point, or null when the shell is lost in space.
  simulateShot(start, vel, terrain, targets, ignoreTime = 0.15) {
    let px = start.x, py = start.y, pz = start.z, vx = vel.x, vy = vel.y, vz = vel.z, age = 0;
    const hitSq = UNIT_HIT_RADIUS * UNIT_HIT_RADIUS;
    const g = [0, 0, 0];
    const b = this.bounds, w = this.wind;
    const steps = Math.floor(MAX_FLIGHT_TIME / DT);
    for (let i = 0; i < steps; i++) {
      age += DT;
      this.gravityXYZ(px, py, pz, g);
      vx += (g[0] + w.x) * DT; vy += (g[1] + w.y) * DT; vz += (g[2] + w.z) * DT;
      px += vx * DT; py += vy * DT; pz += vz * DT;
      if (!b.hasXYZ(px, py, pz)) return null;
      if (terrain.isSolidXYZ(px, py, pz)) return new V3(px, py, pz);
      if (age > ignoreTime) {
        for (const t of targets) {
          const dx = px - t.x, dy = py - t.y, dz = pz - t.z;
          if (dx * dx + dy * dy + dz * dz < hitSq) return new V3(px, py, pz);
        }
      }
    }
    return null;
  }

  // Predicted flight path for the aiming guide: points every few steps, stopping at the first impact.
  simulatePath(start, vel, terrain, maxTime) {
    const pts = [start.clone()];
    let px = start.x, py = start.y, pz = start.z, vx = vel.x, vy = vel.y, vz = vel.z;
    const g = [0, 0, 0], w = this.wind;
    const steps = Math.floor(Math.min(maxTime, MAX_FLIGHT_TIME) / DT);
    for (let i = 0; i < steps; i++) {
      this.gravityXYZ(px, py, pz, g);
      vx += (g[0] + w.x) * DT; vy += (g[1] + w.y) * DT; vz += (g[2] + w.z) * DT;
      px += vx * DT; py += vy * DT; pz += vz * DT;
      if (i % 3 === 2) pts.push(new V3(px, py, pz));
      if (!this.bounds.hasXYZ(px, py, pz) || terrain.isSolidXYZ(px, py, pz)) { pts.push(new V3(px, py, pz)); break; }
    }
    return pts;
  }
}
