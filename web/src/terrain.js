// Destructible 3D terrain: a grid of density samples (0 = empty, 255 = rock) every VS units.
// Solid = the trilinear density is above half, which is also where the renderer puts the surface.
// Each sample also keeps a colour, so craters show the darker rock underneath.
import { V3, Color, clamp, lerp, TAU, dsin, dcos, datan2 } from './util.js';
import { Noise } from './noise.js';
import { FLAT, FLAT_SLAB } from './settings.js';

export const VS = 10; // spacing of the density samples in world units
export const CHUNK = 16; // cells per mesh chunk along each axis
const ISO = 127.5;

export const PALETTES = [
  [new Color(0.75, 0.78, 0.82), new Color(0.42, 0.44, 0.5), new Color(0.2, 0.2, 0.26)], // grey moon
  [new Color(0.95, 0.55, 0.35), new Color(0.62, 0.28, 0.2), new Color(0.3, 0.1, 0.1)], // rust world
  [new Color(0.7, 0.92, 1.0), new Color(0.3, 0.55, 0.75), new Color(0.12, 0.2, 0.4)], // ice world
  [new Color(0.75, 0.6, 1.0), new Color(0.42, 0.28, 0.65), new Color(0.18, 0.1, 0.32)], // crystal world
  [new Color(0.6, 0.9, 0.5), new Color(0.3, 0.5, 0.3), new Color(0.12, 0.22, 0.14)], // moss world
];

export class Terrain {
  constructor() {
    this.size = new V3(1500, 560, 1500);
    this.nx = 0; this.ny = 0; this.nz = 0;
    this.density = null;
    this.color = null;
    this.dirty = new Set(); // chunk keys changed since the renderer last looked
    this.version = 0;
  }

  setSize(size) {
    this.size = size;
    this.nx = Math.ceil(size.x / VS) + 1;
    this.ny = Math.ceil(size.y / VS) + 1;
    this.nz = Math.ceil(size.z / VS) + 1;
    const n = this.nx * this.ny * this.nz;
    this.density = new Uint8Array(n);
    this.color = new Uint8Array(n * 3);
  }

  get chunksX() { return Math.ceil((this.nx - 1) / CHUNK); }
  get chunksY() { return Math.ceil((this.ny - 1) / CHUNK); }
  get chunksZ() { return Math.ceil((this.nz - 1) / CHUNK); }
  chunkKey(cx, cy, cz) { return (cz * this.chunksY + cy) * this.chunksX + cx; }

  idx(i, j, k) { return (k * this.ny + j) * this.nx + i; }

  dens(i, j, k) {
    if (i < 0 || j < 0 || k < 0 || i >= this.nx || j >= this.ny || k >= this.nz) return 0;
    return this.density[(k * this.ny + j) * this.nx + i];
  }

  // Trilinear density at a world point (0..255).
  sample(px, py, pz) {
    const fx = px / VS, fy = py / VS, fz = pz / VS;
    const i = Math.floor(fx), j = Math.floor(fy), k = Math.floor(fz);
    if (i < -1 || j < -1 || k < -1 || i >= this.nx || j >= this.ny || k >= this.nz) return 0;
    const tx = fx - i, ty = fy - j, tz = fz - k;
    const d = (a, b, c) => this.dens(a, b, c);
    const c00 = d(i, j, k) * (1 - tx) + d(i + 1, j, k) * tx;
    const c10 = d(i, j + 1, k) * (1 - tx) + d(i + 1, j + 1, k) * tx;
    const c01 = d(i, j, k + 1) * (1 - tx) + d(i + 1, j, k + 1) * tx;
    const c11 = d(i, j + 1, k + 1) * (1 - tx) + d(i + 1, j + 1, k + 1) * tx;
    return (c00 * (1 - ty) + c10 * ty) * (1 - tz) + (c01 * (1 - ty) + c11 * ty) * tz;
  }

  isSolidXYZ(px, py, pz) { return this.sample(px, py, pz) > ISO; }
  isSolid(p) { return this.sample(p.x, p.y, p.z) > ISO; }

  // --- Painting -----------------------------------------------------------------------
  _put(i, j, k, s, c) {
    if (i < 0 || j < 0 || k < 0 || i >= this.nx || j >= this.ny || k >= this.nz) return;
    const v = Math.round(clamp(0.5 + s / VS, 0, 1) * 255);
    const n = this.idx(i, j, k);
    if (v <= this.density[n] && this.density[n] > 0) return;
    this.density[n] = v;
    this.color[n * 3] = Math.round(clamp(c.r, 0, 1) * 255);
    this.color[n * 3 + 1] = Math.round(clamp(c.g, 0, 1) * 255);
    this.color[n * 3 + 2] = Math.round(clamp(c.b, 0, 1) * 255);
  }

  _rock(depth, thickness, n, palette) {
    let c;
    if (depth < 6) c = palette[0];
    else {
      c = palette[1].lerp(palette[2], clamp(depth / Math.max(thickness, 1), 0, 1));
      if (n > 0.35) c = c.darkened(0.25);
    }
    return c.lightened(n * 0.08);
  }

  // Floating islands. Returns [{cx, cz, r, top, tier, slab?}] for spawning units.
  generateIslands(rng, cfg) {
    const S = this.size;
    const surface = new Noise(rng.randi(), 0.006);
    const jag = new Noise(rng.randi(), 0.04);
    const shape = new Noise(rng.randi(), 0.9);
    const speck = new Noise(rng.randi(), 0.06);
    const pi = rng.randi() % PALETTES.length;
    const islands = [];
    const rows = cfg.tiers || [-1];
    for (let tier = 0; tier < rows.length; tier++) {
      const palette = PALETTES[(pi + tier) % PALETTES.length];
      const rowBase = rows[tier] >= 0 ? S.y * (1 - rows[tier]) : -1;
      if (cfg.solid_floor && tier === rows.length - 1) {
        const d = rng.randfRange(cfg.depth.x, cfg.depth.y);
        const slab = { cx: S.x / 2, cz: S.z / 2, r: 0, top: rowBase, depth: d, tier, slab: true };
        this._paintSlab(slab, surface, jag, speck, palette);
        islands.push(slab);
        continue;
      }
      // A jittered grid of islands with gaps between them.
      const cell = cfg.island_radius.y * 2 + cfg.gap.y;
      // An even number of columns, so both halves of the map (one per team) get the same islands.
      const cols = Math.max(2, 2 * Math.round(S.x / cell / 2)), lines = FLAT ? 1 : Math.max(2, Math.round(S.z / cell));
      const cw = S.x / cols, ch = S.z / lines;
      const shift = tier % 2 ? 0.5 : 0; // stacked rows do not line up
      const half = S.x / 2;
      for (let a = 0; a < cols; a++) {
        for (let b = 0; b < lines; b++) {
          const lim = FLAT ? cw : Math.min(cw, ch); // 2.5D: one row, sized by the column width only
          const r = Math.min(rng.randfRange(cfg.island_radius.x, cfg.island_radius.y), lim / 2 - cfg.gap.x / 2);
          const room = Math.max(0, lim / 2 - r - cfg.gap.x / 2);
          let cx = (a + 0.5 + shift) * cw + rng.randfRange(-room, room);
          let cz = (b + 0.5 + shift * 0.6) * ch + rng.randfRange(-room, room);
          // Keep each island on its own half (wrapping the shifted rows back in).
          if (cx > S.x) cx -= S.x;
          const left = (a + 0.5) * cw < half;
          cx = left ? clamp(cx, r + 20, half - r * 0.4) : clamp(cx, half + r * 0.4, S.x - r - 20);
          if (cz > S.z) cz -= S.z;
          cz = FLAT ? S.z / 2 : clamp(cz, r + 20, S.z - r - 20);
          let top = rowBase >= 0 ? rowBase + rng.randfRange(-0.02, 0.02) * S.y : rng.randfRange(0.5, 0.64) * S.y;
          const island = { cx, cz, r, top, depth: rng.randfRange(cfg.depth.x, cfg.depth.y), tier, off: rng.randf() * 50 };
          island.rz = FLAT ? Math.min(r, FLAT_SLAB) : r; // 2.5D: thinner across the view
          if (cfg.terrace) this._addTerraces(island, rng, cfg);
          this._paintIsland(island, surface, jag, shape, speck, palette);
          islands.push(island);
        }
      }
    }
    // Small rocks hanging over the gaps.
    const skyRocks = cfg.sky_rocks || 0;
    const rockPalette = PALETTES[(pi + 2) % PALETTES.length];
    if (!cfg.tiers) {
      const count = skyRocks ? islands.length * skyRocks : Math.round(islands.length * 0.6);
      for (let k = 0; k < count; k++) {
        const c = new V3(rng.randfRange(60, S.x - 60), rng.randfRange(0.72, 0.9) * S.y, FLAT ? S.z / 2 : rng.randfRange(60, S.z - 60));
        this._paintRock(c, rng.randfRange(18, 34), speck, rockPalette);
      }
    }
    this.version++;
    return islands;
  }

  // Iron Cliffs: the island top is split into flat steps (nearest of a few seed points) at
  // different heights, so there are sheer cliffs between them.
  _addTerraces(island, rng, cfg) {
    const seeds = [];
    const n = 3 + (rng.randi() % 4);
    for (let k = 0; k < n; k++) {
      const a = rng.randf() * TAU, d = Math.sqrt(rng.randf()) * island.r * 0.8;
      seeds.push([island.cx + dcos(a) * d, island.cz + dsin(a) * d, (rng.randi() % 3) * cfg.terrace_lift / 2]);
    }
    island.steps = seeds;
    island.max_lift = cfg.terrace_lift;
  }

  _stepLift(island, x, z) {
    let best = 0, bd = Infinity;
    for (const s of island.steps) {
      const d = (s[0] - x) * (s[0] - x) + (s[1] - z) * (s[1] - z);
      if (d < bd) { bd = d; best = s[2]; }
    }
    return best;
  }

  // Top and bottom height of an island column, or null outside it.
  islandColumn(island, x, z, surface, jag, shape) {
    const dx = x - island.cx, dz = (z - island.cz) * island.r / (island.rz || island.r);
    const dist = Math.sqrt(dx * dx + dz * dz);
    const ang = datan2(dz, dx);
    const R = island.r * (1 + 0.16 * shape.get2d(dcos(ang) * 1.6 + island.off, dsin(ang) * 1.6));
    const q = dist / R;
    if (q > 1) return null;
    const edge = clamp(1 - q * q, 0, 1), se = Math.sqrt(edge);
    let top = island.top + 45 * surface.get2d(x, z) - 40 * (1 - se);
    const bottom = island.top - 20 - island.depth * se - 16 * jag.get2d(x, z);
    if (island.steps) top = island.top + this._stepLift(island, x, z) + 6 * surface.get2d(x * 4, z * 4) - 25 * (1 - se);
    return { top, bottom: Math.min(bottom, top - 12), side: (1 - q) * R };
  }

  _paintIsland(island, surface, jag, shape, speck, palette) {
    const rr = island.r * 1.2;
    const i0 = Math.max(0, Math.floor((island.cx - rr) / VS)), i1 = Math.min(this.nx - 1, Math.ceil((island.cx + rr) / VS));
    const k0 = Math.max(0, Math.floor((island.cz - rr) / VS)), k1 = Math.min(this.nz - 1, Math.ceil((island.cz + rr) / VS));
    for (let k = k0; k <= k1; k++) {
      for (let i = i0; i <= i1; i++) {
        const x = i * VS, z = k * VS;
        const col = this.islandColumn(island, x, z, surface, jag, shape);
        if (!col) continue;
        this._paintColumn(i, k, col.top, col.bottom, col.side, speck, palette);
      }
    }
  }

  _paintColumn(i, k, top, bottom, side, speck, palette) {
    const j0 = Math.max(0, Math.floor(bottom / VS) - 1), j1 = Math.min(this.ny - 1, Math.ceil(top / VS) + 1);
    const x = i * VS, z = k * VS;
    for (let j = j0; j <= j1; j++) {
      const y = j * VS;
      const s = Math.min(top - y, y - bottom, side);
      if (s < -VS) continue;
      const n = speck.get2d(x + z * 0.7, y + z * 0.3);
      this._put(i, j, k, s, this._rock(top - y, top - bottom, n, palette));
    }
  }

  // One unbroken floor across the whole map (bottom row of Sky Tiers).
  _paintSlab(slab, surface, jag, speck, palette) {
    for (let k = 0; k < this.nz; k++) {
      for (let i = 0; i < this.nx; i++) {
        const x = i * VS, z = k * VS;
        const top = slab.top + 30 * surface.get2d(x, z);
        const bottom = slab.top - 20 - slab.depth - 14 * jag.get2d(x, z);
        const side = FLAT ? FLAT_SLAB - Math.abs(z - this.size.z / 2) : 1e9;
        if (side < -VS) continue;
        this._paintColumn(i, k, top, bottom, side, speck, palette);
      }
    }
  }

  _paintRock(c, radius, speck, palette) {
    const r = radius * 1.3;
    for (let k = Math.floor((c.z - r) / VS); k <= Math.ceil((c.z + r) / VS); k++) {
      for (let j = Math.floor((c.y - r) / VS); j <= Math.ceil((c.y + r) / VS); j++) {
        for (let i = Math.floor((c.x - r) / VS); i <= Math.ceil((c.x + r) / VS); i++) {
          const x = i * VS, y = j * VS, z = k * VS;
          const dx = (x - c.x) / 1.25, dy = (y - c.y) / 0.8, dz = (z - c.z) / 1.25;
          const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
          const n = speck.get2d(x + z, y);
          const edge = radius * (1 + 0.15 * n);
          if (d - edge > VS) continue;
          this._put(i, j, k, edge - d, this._rock(edge - d, edge, n, palette));
        }
      }
    }
  }

  // Round planets, one per physics planet (Orbit Field).
  generate(physics, rng) {
    const shape = new Noise(rng.randi(), 0.9);
    const speck = new Noise(rng.randi(), 0.06);
    const first = rng.randi() % PALETTES.length;
    physics.planets.forEach((p, n) => {
      const palette = PALETTES[(first + n) % PALETTES.length];
      const c = p.center, R = p.radius, reach = R * 1.15;
      const amp = Math.min(0.1, 40 / R);
      for (let k = Math.max(0, Math.floor((c.z - reach) / VS)); k <= Math.min(this.nz - 1, Math.ceil((c.z + reach) / VS)); k++) {
        for (let j = Math.max(0, Math.floor((c.y - reach) / VS)); j <= Math.min(this.ny - 1, Math.ceil((c.y + reach) / VS)); j++) {
          for (let i = Math.max(0, Math.floor((c.x - reach) / VS)); i <= Math.min(this.nx - 1, Math.ceil((c.x + reach) / VS)); i++) {
            const dx = i * VS - c.x, dy = j * VS - c.y, dz = k * VS - c.z;
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (dist > reach) continue;
            const m = Math.max(dist, 0.001);
            const ux = dx / m, uy = dy / m, uz = dz / m;
            const nn = 0.5 * (shape.get2d(ux * 1.6 + n * 17, uy * 1.6) + shape.get2d(uz * 1.6 + 7, ux * 1.6 + uy));
            const edge = R * (1 + amp * nn);
            const s = edge - dist;
            if (s < -VS) continue;
            const sp = speck.get2d(i * VS + k * VS * 0.7, j * VS);
            let col;
            if (s < 6) col = palette[0];
            else {
              col = palette[1].lerp(palette[2], clamp(1 - dist / edge, 0, 1) * 1.2);
              if (sp > 0.35) col = col.darkened(0.25);
            }
            this._put(i, j, k, s, col.lightened(sp * 0.08));
          }
        }
      }
    });
    this.version++;
  }

  // Blasts a sphere out of the rock; the rim just outside darkens.
  carve(center, radius) {
    if (radius <= 0) return;
    const rim = radius + 4 + VS;
    const i0 = Math.max(0, Math.floor((center.x - rim) / VS)), i1 = Math.min(this.nx - 1, Math.ceil((center.x + rim) / VS));
    const j0 = Math.max(0, Math.floor((center.y - rim) / VS)), j1 = Math.min(this.ny - 1, Math.ceil((center.y + rim) / VS));
    const k0 = Math.max(0, Math.floor((center.z - rim) / VS)), k1 = Math.min(this.nz - 1, Math.ceil((center.z + rim) / VS));
    if (i1 < i0 || j1 < j0 || k1 < k0) return;
    let touched = false;
    for (let k = k0; k <= k1; k++) {
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          const n = (k * this.ny + j) * this.nx + i;
          const old = this.density[n];
          if (old === 0) continue;
          const dx = i * VS - center.x, dy = j * VS - center.y, dz = k * VS - center.z;
          const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
          const target = Math.round(clamp(0.5 + (d - radius) / VS, 0, 1) * 255);
          if (target < old) { this.density[n] = target; touched = true; }
          if (d <= rim) {
            this.color[n * 3] = Math.round(this.color[n * 3] * 0.7);
            this.color[n * 3 + 1] = Math.round(this.color[n * 3 + 1] * 0.7);
            this.color[n * 3 + 2] = Math.round(this.color[n * 3 + 2] * 0.7);
            touched = true;
          }
        }
      }
    }
    if (!touched) return;
    // Chunks share their border samples, so mark the neighbours of the box too.
    const cx0 = Math.max(0, Math.floor((i0 - 1) / CHUNK)), cx1 = Math.min(this.chunksX - 1, Math.floor((i1 + 1) / CHUNK));
    const cy0 = Math.max(0, Math.floor((j0 - 1) / CHUNK)), cy1 = Math.min(this.chunksY - 1, Math.floor((j1 + 1) / CHUNK));
    const cz0 = Math.max(0, Math.floor((k0 - 1) / CHUNK)), cz1 = Math.min(this.chunksZ - 1, Math.floor((k1 + 1) / CHUNK));
    for (let cz = cz0; cz <= cz1; cz++) for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) this.dirty.add(this.chunkKey(cx, cy, cz));
  }

  // First solid point going from `from` along `dir` (unit), within `maxDist`; null if none.
  raycast(from, dir, maxDist, step = 2) {
    for (let t = 0; t <= maxDist; t += step) {
      const x = from.x + dir.x * t, y = from.y + dir.y * t, z = from.z + dir.z * t;
      if (this.isSolidXYZ(x, y, z)) return new V3(x, y, z);
    }
    return null;
  }
}
void lerp;
