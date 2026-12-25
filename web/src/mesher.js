// Surface nets: turns one chunk of the density grid into a smooth triangle mesh with
// per-vertex normals (from the density gradient) and rock colours. Pure JS, no three.js.
import { VS, CHUNK } from './terrain.js';

const ISO = 127.5;
// sRGB byte -> linear (three.js lights in linear space).
const LIN = new Float32Array(256);
for (let i = 0; i < 256; i++) { const c = i / 255; LIN[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }

export function meshChunk(ter, cx, cy, cz) {
  const nx = ter.nx, ny = ter.ny, nz = ter.nz, D = ter.density, C = ter.color;
  const i0 = cx * CHUNK, j0 = cy * CHUNK, k0 = cz * CHUNK;
  const i1 = Math.min(nx - 1, i0 + CHUNK), j1 = Math.min(ny - 1, j0 + CHUNK), k1 = Math.min(nz - 1, k0 + CHUNK);
  // Cells from i0-1 so quads on the chunk's low faces can reach their neighbours.
  const ci0 = i0 - 1, cj0 = j0 - 1, ck0 = k0 - 1;
  const w = i1 - ci0, h = j1 - cj0, d = k1 - ck0;
  const vid = new Int32Array(w * h * d).fill(-1);
  const pos = [], nor = [], col = [], ind = [];
  const dens = (i, j, k) => (i < 0 || j < 0 || k < 0 || i >= nx || j >= ny || k >= nz) ? 0 : D[(k * ny + j) * nx + i];
  let count = 0;
  const corner = new Float32Array(8);
  for (let k = ck0; k < k1; k++) {
    for (let j = cj0; j < j1; j++) {
      for (let i = ci0; i < i1; i++) {
        let mask = 0;
        for (let c = 0; c < 8; c++) {
          const v = dens(i + (c & 1), j + ((c >> 1) & 1), k + ((c >> 2) & 1));
          corner[c] = v;
          if (v > ISO) mask |= 1 << c;
        }
        if (mask === 0 || mask === 255) continue;
        // Average of the edge crossings.
        let sx = 0, sy = 0, sz = 0, n = 0;
        for (let a = 0; a < 8; a++) {
          for (const b of [a | 1, a | 2, a | 4]) {
            if (b === a) continue;
            const ia = (mask >> a) & 1, ib = (mask >> b) & 1;
            if (ia === ib) continue;
            const t = (ISO - corner[a]) / (corner[b] - corner[a]);
            const ax = a & 1, ay = (a >> 1) & 1, az = (a >> 2) & 1;
            const bx = b & 1, by = (b >> 1) & 1, bz = (b >> 2) & 1;
            sx += ax + (bx - ax) * t; sy += ay + (by - ay) * t; sz += az + (bz - az) * t; n++;
          }
        }
        const px = (i + sx / n) * VS, py = (j + sy / n) * VS, pz = (k + sz / n) * VS;
        pos.push(px, py, pz);
        // Normal: minus the density gradient.
        const gx = dens(i + 1, j, k) - dens(i, j, k) + dens(i + 1, j + 1, k) - dens(i, j + 1, k) + dens(i + 1, j, k + 1) - dens(i, j, k + 1) + dens(i + 1, j + 1, k + 1) - dens(i, j + 1, k + 1);
        const gy = dens(i, j + 1, k) - dens(i, j, k) + dens(i + 1, j + 1, k) - dens(i + 1, j, k) + dens(i, j + 1, k + 1) - dens(i, j, k + 1) + dens(i + 1, j + 1, k + 1) - dens(i + 1, j, k + 1);
        const gz = dens(i, j, k + 1) - dens(i, j, k) + dens(i + 1, j, k + 1) - dens(i + 1, j, k) + dens(i, j + 1, k + 1) - dens(i, j + 1, k) + dens(i + 1, j + 1, k + 1) - dens(i + 1, j + 1, k);
        const gl = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1;
        nor.push(-gx / gl, -gy / gl, -gz / gl);
        // Colour: the most solid corner of the cell.
        let best = 0, bv = -1;
        for (let c = 0; c < 8; c++) if (corner[c] > bv) { bv = corner[c]; best = c; }
        const bi = i + (best & 1), bj = j + ((best >> 1) & 1), bk = k + ((best >> 2) & 1);
        if (bi >= 0 && bj >= 0 && bk >= 0 && bi < nx && bj < ny && bk < nz) {
          const ci = ((bk * ny + bj) * nx + bi) * 3;
          col.push(LIN[C[ci]], LIN[C[ci + 1]], LIN[C[ci + 2]]);
        } else col.push(0.2, 0.2, 0.2);
        vid[((k - ck0) * h + (j - cj0)) * w + (i - ci0)] = count++;
      }
    }
  }
  const V = (i, j, k) => {
    if (i < ci0 || j < cj0 || k < ck0 || i >= i1 || j >= j1 || k >= k1) return -1;
    return vid[((k - ck0) * h + (j - cj0)) * w + (i - ci0)];
  };
  const quad = (a, b, c, e, flip) => {
    if (a < 0 || b < 0 || c < 0 || e < 0) return;
    if (flip) ind.push(a, c, b, a, e, c); else ind.push(a, b, c, a, c, e);
  };
  // Every grid edge from a sample in this chunk that crosses the surface gets a quad
  // joining the four cells around it.
  for (let k = k0; k < k1; k++) {
    for (let j = j0; j < j1; j++) {
      for (let i = i0; i < i1; i++) {
        const inside = dens(i, j, k) > ISO;
        if ((dens(i + 1, j, k) > ISO) !== inside && j > 0 && k > 0) {
          quad(V(i, j - 1, k - 1), V(i, j, k - 1), V(i, j, k), V(i, j - 1, k), !inside);
        }
        if ((dens(i, j + 1, k) > ISO) !== inside && i > 0 && k > 0) {
          quad(V(i - 1, j, k - 1), V(i - 1, j, k), V(i, j, k), V(i, j, k - 1), !inside);
        }
        if ((dens(i, j, k + 1) > ISO) !== inside && i > 0 && j > 0) {
          quad(V(i - 1, j - 1, k), V(i, j - 1, k), V(i, j, k), V(i - 1, j, k), !inside);
        }
      }
    }
  }
  return {
    position: new Float32Array(pos), normal: new Float32Array(nor), color: new Float32Array(col),
    index: count > 65535 ? new Uint32Array(ind) : new Uint16Array(ind),
  };
}
