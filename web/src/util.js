// Small shared helpers: 2D vectors, deterministic math, a seeded RNG and colors.
// Simulation code only uses dsin/dcos/datan2 (never Math.sin etc.), so two phones with
// different browsers compute bit-identical games in online lockstep.

export const PI = Math.PI;
export const TAU = Math.PI * 2;
export const INF = Infinity;

// --- Deterministic trig (Cephes polynomials: only + - * / and floor) -------------------
const DP1 = 7.85398125648498535156e-1, DP2 = 3.77489470793079817668e-8, DP3 = 2.69515142907905952645e-15;
const FOPI = 1.27323954473516268615; // 4/pi
function sinPoly(z, zz) {
  return z + z * zz * (((((1.58962301576546568060e-10 * zz - 2.50507477628578072866e-8) * zz + 2.75573136213857245213e-6) * zz - 1.98412698295895385996e-4) * zz + 8.33333333332211858878e-3) * zz - 1.66666666666666307295e-1);
}
function cosPoly(zz) {
  return 1.0 - 0.5 * zz + zz * zz * (((((-1.13585365213876817300e-11 * zz + 2.08757008419747316778e-9) * zz - 2.75573141792967388112e-7) * zz + 2.48015872888517045348e-5) * zz - 1.38888888888730564116e-3) * zz + 4.16666666666665929218e-2);
}
function reduce(x) {
  let y = Math.floor(x * FOPI);
  let j = y - 8 * Math.floor(y / 8);
  if (j & 1) { j += 1; y += 1; }
  j &= 7;
  const z = ((x - y * DP1) - y * DP2) - y * DP3;
  return [z, j];
}
export function dsin(x) {
  let sign = 1;
  if (x < 0) { x = -x; sign = -1; }
  let [z, j] = reduce(x);
  if (j > 3) { sign = -sign; j -= 4; }
  const zz = z * z;
  const r = (j === 1 || j === 2) ? cosPoly(zz) : sinPoly(z, zz);
  return sign * r;
}
export function dcos(x) {
  if (x < 0) x = -x;
  let [z, j] = reduce(x);
  let sign = 1;
  if (j > 3) { j -= 4; sign = -sign; }
  if (j > 1) sign = -sign;
  const zz = z * z;
  const r = (j === 1 || j === 2) ? sinPoly(z, zz) : cosPoly(zz);
  return sign * r;
}
const MOREBITS = 6.123233995736765886130e-17;
export function datan(x) {
  let sign = 1;
  if (x < 0) { sign = -1; x = -x; }
  let y, flag = 0;
  if (x > 2.41421356237309504880) { y = PI / 2; flag = 1; x = -1.0 / x; }
  else if (x <= 0.66) { y = 0.0; }
  else { y = PI / 4; flag = 2; x = (x - 1.0) / (x + 1.0); }
  const z = x * x;
  const p = (((-8.750608600031904122785e-1 * z - 1.615753718733365076637e1) * z - 7.500855792314704667340e1) * z - 1.228866684490136173410e2) * z - 6.485021904942025371773e1;
  const q = ((((z + 2.485846490142306297962e1) * z + 1.650270098316988542046e2) * z + 4.328810604912902668951e2) * z + 4.853903996359136964868e2) * z + 1.945506571482613964425e2;
  let r = x * (z * p / q) + x;
  if (flag === 2) r += 0.5 * MOREBITS; else if (flag === 1) r += MOREBITS;
  return sign * (y + r);
}
export function datan2(y, x) {
  if (x === 0) {
    if (y > 0) return PI / 2;
    if (y < 0) return -PI / 2;
    return 0;
  }
  const a = datan(y / x);
  if (x > 0) return a;
  return y >= 0 ? a + PI : a - PI;
}

// --- Vectors (y points down, like the original) ----------------------------------------
export class V {
  constructor(x = 0, y = 0) { this.x = x; this.y = y; }
  static fromAngle(a) { return new V(dcos(a), dsin(a)); }
  clone() { return new V(this.x, this.y); }
  add(o) { return new V(this.x + o.x, this.y + o.y); }
  sub(o) { return new V(this.x - o.x, this.y - o.y); }
  mul(s) { return new V(this.x * s, this.y * s); }
  neg() { return new V(-this.x, -this.y); }
  dot(o) { return this.x * o.x + this.y * o.y; }
  lenSq() { return this.x * this.x + this.y * this.y; }
  len() { return Math.sqrt(this.x * this.x + this.y * this.y); }
  norm() {
    const l = this.len();
    return l > 0 ? new V(this.x / l, this.y / l) : new V(0, 0);
  }
  dist(o) { const dx = this.x - o.x, dy = this.y - o.y; return Math.sqrt(dx * dx + dy * dy); }
  distSq(o) { const dx = this.x - o.x, dy = this.y - o.y; return dx * dx + dy * dy; }
  rotated(a) {
    const c = dcos(a), s = dsin(a);
    return new V(this.x * c - this.y * s, this.x * s + this.y * c);
  }
  angle() { return datan2(this.y, this.x); }
  angleTo(o) { return datan2(this.x * o.y - this.y * o.x, this.x * o.x + this.y * o.y); }
  lerp(o, t) { return new V(this.x + (o.x - this.x) * t, this.y + (o.y - this.y) * t); }
  limitLength(m) { const l = this.len(); return l > m && l > 0 ? this.mul(m / l) : this.clone(); }
  equals(o) { return this.x === o.x && this.y === o.y; }
  clampTo(lo, hi) { return new V(clamp(this.x, lo.x, hi.x), clamp(this.y, lo.y, hi.y)); }
}
export const UP = new V(0, -1);

// --- 3D vectors (y points up) ------------------------------------------------------------
export class V3 {
  constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
  static from(a) { return new V3(Number(a[0]), Number(a[1]), Number(a[2])); }
  arr() { return [this.x, this.y, this.z]; }
  clone() { return new V3(this.x, this.y, this.z); }
  add(o) { return new V3(this.x + o.x, this.y + o.y, this.z + o.z); }
  sub(o) { return new V3(this.x - o.x, this.y - o.y, this.z - o.z); }
  mul(s) { return new V3(this.x * s, this.y * s, this.z * s); }
  neg() { return new V3(-this.x, -this.y, -this.z); }
  dot(o) { return this.x * o.x + this.y * o.y + this.z * o.z; }
  cross(o) { return new V3(this.y * o.z - this.z * o.y, this.z * o.x - this.x * o.z, this.x * o.y - this.y * o.x); }
  lenSq() { return this.x * this.x + this.y * this.y + this.z * this.z; }
  len() { return Math.sqrt(this.lenSq()); }
  norm() { const l = this.len(); return l > 0 ? new V3(this.x / l, this.y / l, this.z / l) : new V3(); }
  dist(o) { const dx = this.x - o.x, dy = this.y - o.y, dz = this.z - o.z; return Math.sqrt(dx * dx + dy * dy + dz * dz); }
  distSq(o) { const dx = this.x - o.x, dy = this.y - o.y, dz = this.z - o.z; return dx * dx + dy * dy + dz * dz; }
  lerp(o, t) { return new V3(this.x + (o.x - this.x) * t, this.y + (o.y - this.y) * t, this.z + (o.z - this.z) * t); }
  limitLength(m) { const l = this.len(); return l > m && l > 0 ? this.mul(m / l) : this.clone(); }
  equals(o) { return this.x === o.x && this.y === o.y && this.z === o.z; }
  // Rodrigues rotation around a unit axis (deterministic trig).
  rotatedAround(axis, a) {
    const c = dcos(a), s = dsin(a);
    const k = axis, d = k.dot(this), cr = k.cross(this);
    return new V3(this.x * c + cr.x * s + k.x * d * (1 - c), this.y * c + cr.y * s + k.y * d * (1 - c), this.z * c + cr.z * s + k.z * d * (1 - c));
  }
  // Part of this vector in the plane with normal n (unit), normalized; `fallback` if degenerate.
  onPlane(n, fallback) {
    const v = this.sub(n.mul(this.dot(n)));
    if (v.lenSq() > 1e-9) return v.norm();
    if (fallback) return fallback;
    const other = Math.abs(n.y) < 0.9 ? new V3(0, 1, 0) : new V3(1, 0, 0);
    return other.sub(n.mul(other.dot(n))).norm();
  }
  // Unsigned angle to another vector.
  angleTo(o) { return datan2(this.cross(o).len(), this.dot(o)); }
  // Signed angle from this to o around axis n (both in the plane of n).
  signedAngle(o, n) { return datan2(this.cross(o).dot(n), this.dot(o)); }
}
export const Y_UP = new V3(0, 1, 0);

export class Box3 {
  constructor(x0, y0, z0, x1, y1, z1) { this.x0 = x0; this.y0 = y0; this.z0 = z0; this.x1 = x1; this.y1 = y1; this.z1 = z1; }
  hasXYZ(x, y, z) { return x >= this.x0 && y >= this.y0 && z >= this.z0 && x < this.x1 && y < this.y1 && z < this.z1; }
  has(p) { return this.hasXYZ(p.x, p.y, p.z); }
}

export class Rect {
  constructor(x, y, w, h) { this.x = x; this.y = y; this.w = w; this.h = h; }
  has(p) { return p.x >= this.x && p.y >= this.y && p.x < this.x + this.w && p.y < this.y + this.h; }
  hasXY(x, y) { return x >= this.x && y >= this.y && x < this.x + this.w && y < this.y + this.h; }
}

export function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
export function lerp(a, b, t) { return a + (b - a) * t; }
export function degToRad(d) { return d * (PI / 180); }
export function radToDeg(r) { return r * (180 / PI); }
export function posmod(a, b) { const m = a % b; return m < 0 ? m + b : m; }
export function wrapf(v, lo, hi) { const r = hi - lo; return lo + (((v - lo) % r) + r) % r; }
export function sign(v) { return v > 0 ? 1 : (v < 0 ? -1 : 0); }
// Godot's round(): halves away from zero.
export function roundi(v) { return v < 0 ? -Math.round(-v) : Math.round(v); }

// --- Seeded RNG (sfc32): deterministic across browsers ----------------------------------
export class RNG {
  constructor(seed = 1) { this.setSeed(seed); }
  setSeed(seed) {
    seed = seed >>> 0;
    this.a = 0x9e3779b9; this.b = 0x243f6a88; this.c = 0xb7e15162; this.d = seed ^ 0x5bd1e995;
    for (let i = 0; i < 16; i++) this.next();
  }
  next() {
    const t = (((this.a + this.b) | 0) + this.d) | 0;
    this.d = (this.d + 1) | 0;
    this.a = this.b ^ (this.b >>> 9);
    this.b = (this.c + (this.c << 3)) | 0;
    this.c = (this.c << 21) | (this.c >>> 11);
    this.c = (this.c + t) | 0;
    return t >>> 0;
  }
  randi() { return this.next(); }
  randf() { return this.next() / 4294967296; }
  randfRange(a, b) { return a + (b - a) * this.randf(); }
  randiRange(a, b) { return a + Math.floor(this.randf() * (b - a + 1)); }
  randfn(mean = 0, dev = 1) {
    // Box-Muller (only used by bots, which never play online).
    const u = Math.max(1e-12, this.randf()), v = this.randf();
    return mean + dev * Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v);
  }
  pick(arr) { return arr[this.next() % arr.length]; }
  get state() { return ((this.a ^ this.b ^ this.c ^ this.d) >>> 0); }
}

// --- Colors (0..1 floats, Godot semantics) ----------------------------------------------
export class Color {
  constructor(r, g, b, a = 1) { this.r = r; this.g = g; this.b = b; this.a = a; }
  withA(a) { return new Color(this.r, this.g, this.b, a); }
  lightened(t) { return new Color(this.r + (1 - this.r) * t, this.g + (1 - this.g) * t, this.b + (1 - this.b) * t, this.a); }
  darkened(t) { return new Color(this.r * (1 - t), this.g * (1 - t), this.b * (1 - t), this.a); }
  lerp(o, t) { return new Color(lerp(this.r, o.r, t), lerp(this.g, o.g, t), lerp(this.b, o.b, t), lerp(this.a, o.a, t)); }
  css(a = this.a) {
    const c = (v) => Math.round(clamp(v, 0, 1) * 255);
    return `rgba(${c(this.r)},${c(this.g)},${c(this.b)},${clamp(a, 0, 1)})`;
  }
}
export const WHITE = new Color(1, 1, 1);
export const BLACK = new Color(0, 0, 0);

// Godot-style "%d %s %%" formatting used by the translation table.
export function fmt(text, ...args) {
  let i = 0;
  return text.replace(/%(%|d|s|\.\d+f)/g, (m, k) => {
    if (k === '%') return '%';
    const v = args[i++];
    if (k === 'd') return String(Math.trunc(Number(v)));
    if (k === 's') return String(v);
    return Number(v).toFixed(Number(k.slice(1, -1)));
  });
}

// String hash for online checksums.
export function hashString(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return h >>> 0;
}
