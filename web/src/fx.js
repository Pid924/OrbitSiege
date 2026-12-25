// Cosmetic effects as plain data (the renderer turns them into three.js objects and ages them).
import { V3, Color } from './util.js';

export class Explosion {
  static DURATION = 0.6;
  constructor(pos, r, c) { this.kind = 'explosion'; this.position = pos; this.radius = r; this.color = c; this.life = 0; this.done = false; this.duration = Explosion.DURATION; }
}

// Sky Lance: a targeting line, then a wide beam slamming down along `axis` (local up).
export class SkyBeam {
  static BEAM_TIME = 0.6;
  constructor(pos, axis, width, warmup, c) {
    this.kind = 'beam'; this.position = pos; this.axis = axis; this.width = width; this.delay = warmup; this.color = c;
    this.life = 0; this.done = false; this.duration = warmup + SkyBeam.BEAM_TIME;
  }
}

// Damage number or message that drifts up and fades.
export class FloatingText {
  constructor(pos, text, c) { this.kind = 'text'; this.position = pos.clone(); this.text = text; this.color = c; this.life = 0; this.done = false; this.duration = 1.2; }
}

// Dotted predicted flight path for the human player.
export class AimGuide {
  constructor() { this.points = []; this.color = new Color(1, 1, 1); this.landing = null; this.miss = false; this.radius = 30; this.charging = false; }
  showPath(path, c) { this.points = path; this.color = c; }
  clear() { this.points = []; this.landing = null; }
}

// Sky backdrop, generated from the match RNG so both phones draw the same sky.
export class Starfield {
  constructor() {
    this.stars = []; // [dir V3, size, brightness]
    this.nebulae = []; // [dir V3, radius (deg), color]
    this.sun = new V3(0.4, 0.6, 0.3).norm();
    this.abyss = false;
    this.abyss_y = 0;
  }
  _dir(rng) {
    const z = rng.randfRange(-1, 1), a = rng.randf() * Math.PI * 2, r = Math.sqrt(1 - z * z);
    return new V3(r * Math.cos(a), z, r * Math.sin(a));
  }
  generate(rng) {
    for (let i = 0; i < 2600; i++) this.stars.push([this._dir(rng), rng.randfRange(0.6, 1.8), rng.randfRange(0.3, 1.0)]);
    const tints = [new Color(0.4, 0.2, 0.7), new Color(0.1, 0.35, 0.6), new Color(0.6, 0.15, 0.35)];
    for (let i = 0; i < 7; i++) this.nebulae.push([this._dir(rng), rng.randfRange(18, 40), tints[rng.randi() % tints.length]]);
    const d = this._dir(rng);
    this.sun = new V3(d.x, Math.abs(d.y) * 0.6 + 0.35, d.z).norm();
  }
}
