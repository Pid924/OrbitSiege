// Builds a map and meshes it, checking winding against the normals and timing it.
import { Terrain, CHUNK } from '../src/terrain.js';
import { meshChunk } from '../src/mesher.js';
import { RNG, V3 } from '../src/util.js';
import { STAGES } from '../src/settings.js';
const stage = process.argv[2] || 'drift';
const cfg = STAGES[stage];
const ter = new Terrain();
ter.setSize(cfg.size);
const rng = new RNG(5);
let t0 = Date.now();
const islands = ter.generateIslands(rng, cfg);
console.log('islands', islands.length, 'gen ms', Date.now() - t0, 'grid', ter.nx, ter.ny, ter.nz);
t0 = Date.now();
let tris = 0, good = 0, bad = 0;
for (let cz = 0; cz < ter.chunksZ; cz++) for (let cy = 0; cy < ter.chunksY; cy++) for (let cx = 0; cx < ter.chunksX; cx++) {
  const m = meshChunk(ter, cx, cy, cz);
  tris += m.index.length / 3;
  for (let t = 0; t < m.index.length; t += 3) {
    const [a, b, c] = [m.index[t], m.index[t + 1], m.index[t + 2]];
    const p = (q) => new V3(m.position[q * 3], m.position[q * 3 + 1], m.position[q * 3 + 2]);
    const fn = p(b).sub(p(a)).cross(p(c).sub(p(a)));
    const nn = new V3(m.normal[a * 3], m.normal[a * 3 + 1], m.normal[a * 3 + 2]);
    if (fn.dot(nn) >= 0) good++; else bad++;
  }
}
console.log('tris', tris, 'mesh ms', Date.now() - t0, 'winding ok', good, 'flipped', bad);
