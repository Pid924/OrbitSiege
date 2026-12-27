// three.js view of a match: sky, gas giant, terrain chunks, units, crates, shells and effects,
// plus a 2D canvas on top for names, HP bars and floating texts.
import * as THREE from 'three';
import { CHUNK } from './terrain.js';
import { meshChunk } from './mesher.js';
import { makeUnitModel, makeGrave, makeCrateModel } from './models.js';
import * as Weapons from './weapons.js';
import { V3, Color, RNG } from './util.js';
import { Starfield } from './fx.js';
import { FLAT } from './settings.js';

const srgb = (c) => new THREE.Color().setRGB(c.r, c.g, c.b, THREE.SRGBColorSpace);
const v3 = (p) => new THREE.Vector3(p.x, p.y, p.z);

function glowTexture() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const x = cv.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class Renderer {
  constructor(canvas, textCanvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setClearColor(new THREE.Color().setRGB(0.015, 0.015, 0.045, THREE.SRGBColorSpace), 1);
    this.camera = new THREE.PerspectiveCamera(55, 16 / 9, 1, 40000);
    this.text = textCanvas;
    this.ctx = textCanvas.getContext('2d');
    this.glow = glowTexture();
    this.time = 0;
    this.dpr = 1;
    this.size = { w: 1, h: 1 };
    this.uiScale = 1; // CSS pixels per layout unit (the HUD's 1600 x 900 space)
    this.fontFamily = 'OrbitUI, OrbitJA, OrbitZH, sans-serif';
    this.scene = null;
  }

  resize(w, h, dpr, uiScale) {
    this.dpr = dpr;
    this.size = { w, h };
    this.uiScale = uiScale;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.text.width = Math.round(w * dpr);
    this.text.height = Math.round(h * dpr);
  }

  // --- Building the world -----------------------------------------------------------
  _newScene() {
    if (this.scene) this._dispose(this.scene);
    this.scene = new THREE.Scene();
    this.chunks = new Map();
    this.unitObjs = new Map();
    this.crateObjs = new Map();
    this.shellObjs = new Map();
    this.fxObjs = new Map();
  }

  _dispose(obj) {
    obj.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
  }

  _sky(sf, sunDir) {
    const sky = new THREE.Group();
    const n = sf.stars.length, R = 9000;
    const pos = new Float32Array(n * 3), data = new Float32Array(n * 3);
    sf.stars.forEach((s, i) => {
      pos[i * 3] = s[0].x * R; pos[i * 3 + 1] = s[0].y * R; pos[i * 3 + 2] = s[0].z * R;
      data[i * 3] = s[1]; data[i * 3 + 1] = s[2]; data[i * 3 + 2] = i;
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('star', new THREE.BufferAttribute(data, 3));
    this.starMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { time: { value: 0 }, px: { value: 1 } },
      vertexShader: `attribute vec3 star; uniform float time; uniform float px; varying float vA;
        void main() { vA = star.y * (0.75 + 0.25 * sin(time * 2.0 + star.z));
          gl_PointSize = (star.x * 1.6 + 1.0) * px; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `varying float vA; void main() { float r = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(1.0, 1.0, 1.0, vA * smoothstep(0.5, 0.2, r)); }`,
    });
    const stars = new THREE.Points(g, this.starMat);
    stars.frustumCulled = false;
    sky.add(stars);
    for (const nb of sf.nebulae) {
      const m = new THREE.SpriteMaterial({ map: this.glow, color: srgb(nb[2]), transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending });
      const s = new THREE.Sprite(m);
      s.position.copy(v3(nb[0].mul(8000)));
      const size = 8000 * Math.tan(nb[1] * Math.PI / 180) * 2;
      s.scale.set(size, size, 1);
      sky.add(s);
    }
    const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, color: new THREE.Color().setRGB(1, 0.85, 0.55, THREE.SRGBColorSpace), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    sun.position.copy(v3(sunDir.mul(8500)));
    sun.scale.set(2600, 2600, 1);
    sky.add(sun);
    const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, color: 0xffffff, transparent: true, depthWrite: false }));
    core.position.copy(sun.position);
    core.scale.set(700, 700, 1);
    sky.add(core);
    sky.renderOrder = -10;
    sky.traverse((o) => { o.renderOrder = -10; });
    return sky;
  }

  // A gas giant below the islands: banded storms swirling around the point under the map.
  _abyss(center, top) {
    const R = 30000;
    const geo = new THREE.SphereGeometry(R, 128, 64);
    const mat = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 }, top: { value: new THREE.Vector3(center.x, top, center.z) } },
      vertexShader: `varying vec3 vW; varying vec3 vN; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float time; uniform vec3 top; varying vec3 vW; varying vec3 vN;
        vec3 band(float t) {
          vec3 a = vec3(0.55, 0.2, 0.45), b = vec3(0.75, 0.3, 0.4), c = vec3(0.9, 0.45, 0.35), d = vec3(0.65, 0.22, 0.4), e = vec3(0.45, 0.12, 0.35);
          t = fract(t) * 5.0;
          if (t < 1.0) return mix(a, b, t); if (t < 2.0) return mix(b, c, t - 1.0); if (t < 3.0) return mix(c, d, t - 2.0);
          if (t < 4.0) return mix(d, e, t - 3.0); return mix(e, a, t - 4.0); }
        void main() {
          vec2 q = vW.xz - top.xz; float r = length(q); float ang = atan(q.y, q.x);
          float swirl = sin(ang * 6.0 + r * 0.004 - time * 0.15) * 0.35 + sin(r * 0.011 + time * 0.3) * 0.15;
          vec3 col = band(r / 900.0 + swirl * 0.5);
          col = mix(col, vec3(1.0, 0.75, 0.6), 0.12 * smoothstep(0.6, 1.0, sin(r * 0.05 + ang * 3.0 + time)));
          gl_FragColor = vec4(pow(col, vec3(2.2)), 1.0); }`,
    });
    const m = new THREE.Mesh(geo, mat);
    m.position.set(center.x, top - R, center.z);
    this.abyssMat = mat;
    return m;
  }

  setWorld(match) {
    this._newScene();
    const sc = this.scene;
    this.match = match;
    const sf = match.stars;
    const sunDir = sf.sun;
    this.sky = this._sky(sf, sunDir);
    sc.add(this.sky);
    sc.add(new THREE.HemisphereLight(new THREE.Color().setRGB(0.6, 0.65, 0.9, THREE.SRGBColorSpace), new THREE.Color().setRGB(0.25, 0.12, 0.2, THREE.SRGBColorSpace), 1.1));
    const sun = new THREE.DirectionalLight(new THREE.Color().setRGB(1, 0.92, 0.8, THREE.SRGBColorSpace), 2.2);
    sun.position.copy(v3(sunDir.mul(1000)));
    sc.add(sun);
    sc.add(sun.target);
    this.abyssMat = null;
    const ws = match.world_size;
    this.overview = { center: new V3(ws.x / 2, ws.y / 2, ws.z / 2), radius: Math.max(ws.x, ws.y, ws.z) * 0.6 };
    if (sf.abyss) sc.add(this._abyss(new V3(ws.x / 2, 0, ws.z / 2), sf.abyss_y - 35));
    this.terrainMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.terrain = match.terrain;
    const ter = this.terrain;
    for (let cz = 0; cz < ter.chunksZ; cz++) for (let cy = 0; cy < ter.chunksY; cy++) for (let cx = 0; cx < ter.chunksX; cx++) this._remesh(cx, cy, cz);
    ter.dirty.clear();
    this.terrainVersion = ter.version;
    // Aim guide dots, the aim fan and the charge dots.
    this.guide = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ size: 5, map: this.glow, transparent: true, depthWrite: false, vertexColors: true, sizeAttenuation: true }));
    this.guide.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3 * 2000), 3));
    this.guide.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(3 * 2000), 3));
    this.guide.frustumCulled = false;
    sc.add(this.guide);
    this.guideEnd = new THREE.Mesh(new THREE.TorusGeometry(7, 0.9, 6, 24), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.6 }));
    sc.add(this.guideEnd);
    // Landing marker: blast-size ring on the ground, a pulsing disc and a light beam,
    // drawn over the rock so it shows even behind a hill.
    const lm = this.landing = new THREE.Group();
    const over = (mat, order) => { mat.depthTest = false; mat.depthWrite = false; mat.transparent = true; return order; };
    const ringMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    this.landRing = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 64), ringMat);
    this.landRing.renderOrder = over(ringMat, 9);
    const edgeMat = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide, opacity: 0.55 });
    this.landEdge = new THREE.Mesh(new THREE.RingGeometry(1, 1.08, 64), edgeMat);
    this.landEdge.renderOrder = over(edgeMat, 8);
    const discMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, opacity: 0.25 });
    this.landDisc = new THREE.Mesh(new THREE.CircleGeometry(1, 48), discMat);
    this.landDisc.renderOrder = over(discMat, 8);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    this.landDot = new THREE.Mesh(new THREE.CircleGeometry(3, 20), dotMat);
    this.landDot.renderOrder = over(dotMat, 10);
    for (const o of [this.landRing, this.landEdge, this.landDisc, this.landDot]) { o.rotation.x = -Math.PI / 2; lm.add(o); }
    const beamMat = new THREE.MeshBasicMaterial({ opacity: 0.35, blending: THREE.AdditiveBlending });
    this.landBeam = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 1, 10, 1, true), beamMat);
    this.landBeam.renderOrder = over(beamMat, 8);
    lm.add(this.landBeam);
    lm.visible = false;
    sc.add(lm);
    this.fan = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthTest: false }));
    this.fan.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3 * 40), 3));
    this.fan.frustumCulled = false;
    this.fan.renderOrder = 5;
    sc.add(this.fan);
    this.chargeDots = [];
    for (let k = 0; k < 6; k++) {
      const d = new THREE.Mesh(new THREE.SphereGeometry(1.6, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 - k * 0.1, depthTest: false }));
      d.renderOrder = 6;
      sc.add(d);
      this.chargeDots.push(d);
    }
  }

  _remesh(cx, cy, cz) {
    const key = this.terrain.chunkKey(cx, cy, cz);
    const old = this.chunks.get(key);
    const m = meshChunk(this.terrain, cx, cy, cz);
    if (!m.index.length) {
      if (old) { this.scene.remove(old); old.geometry.dispose(); this.chunks.delete(key); }
      return;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(m.position, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(m.normal, 3));
    g.setAttribute('color', new THREE.BufferAttribute(m.color, 3));
    g.setIndex(new THREE.BufferAttribute(m.index, 1));
    g.computeBoundingSphere();
    if (old) { old.geometry.dispose(); old.geometry = g; return; }
    const mesh = new THREE.Mesh(g, this.terrainMat);
    this.scene.add(mesh);
    this.chunks.set(key, mesh);
  }

  _syncTerrain() {
    const ter = this.terrain;
    if (!ter) return;
    if (ter.version !== this.terrainVersion) {
      for (const m of this.chunks.values()) { this.scene.remove(m); m.geometry.dispose(); }
      this.chunks.clear();
      for (let cz = 0; cz < ter.chunksZ; cz++) for (let cy = 0; cy < ter.chunksY; cy++) for (let cx = 0; cx < ter.chunksX; cx++) this._remesh(cx, cy, cz);
      this.terrainVersion = ter.version;
      ter.dirty.clear();
      return;
    }
    if (!ter.dirty.size) return;
    // Rebuild changed chunks within a time slice; the rest wait for the next frames,
    // so a big blast does not freeze the screen.
    const X = ter.chunksX, Y = ter.chunksY;
    const t0 = performance.now();
    for (const key of ter.dirty) {
      this._remesh(key % X, Math.floor(key / X) % Y, Math.floor(key / (X * Y)));
      ter.dirty.delete(key);
      if (performance.now() - t0 > 6) break;
    }
  }

  // --- Per-frame sync ------------------------------------------------------------------
  _orient(obj, pos, up, facing) {
    const y = v3(up).normalize();
    const z = v3(facing).normalize();
    const x = new THREE.Vector3().crossVectors(y, z).normalize();
    const zz = new THREE.Vector3().crossVectors(x, y);
    obj.matrix.makeBasis(x, y, zz);
    obj.matrix.setPosition(pos.x, pos.y, pos.z);
    obj.matrixAutoUpdate = false;
    obj.matrixWorldNeedsUpdate = true;
  }

  _syncUnits(m, delta) {
    for (const u of m.units) {
      let o = this.unitObjs.get(u);
      if (!o) {
        const model = makeUnitModel(u.team, u.suit);
        const shadow = new THREE.Mesh(new THREE.CircleGeometry(9, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }));
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = 0.6;
        model.root.add(shadow);
        const grave = makeGrave();
        grave.visible = false;
        const barrier = new THREE.Mesh(new THREE.SphereGeometry(20, 20, 14), new THREE.MeshBasicMaterial({ color: 0x80d9ff, transparent: true, opacity: 0.16, depthWrite: false }));
        barrier.position.y = 11;
        model.root.add(barrier);
        const net = new THREE.Mesh(new THREE.TorusGeometry(16, 0.8, 6, 28), new THREE.MeshBasicMaterial({ color: 0x80ccff, transparent: true, opacity: 0.9 }));
        net.rotation.x = Math.PI / 2;
        net.position.y = 9;
        const net2 = net.clone();
        net2.scale.setScalar(1.4);
        model.root.add(net, net2);
        // Team ring on the ground (HUD colours: gold = player, violet = rival), and a big
        // arrow above the local player's own units that shows through the rock.
        const teamCol = srgb(u.color);
        const ring = new THREE.Mesh(new THREE.RingGeometry(11, 14.5, 32), new THREE.MeshBasicMaterial({ color: teamCol, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.9;
        model.root.add(ring);
        let mine = null;
        if (u.team === m.local_team && !m.autoplay) {
          mine = new THREE.Group();
          const mat = new THREE.MeshBasicMaterial({ color: teamCol, depthTest: false, transparent: true, opacity: 0.95 });
          const cone = new THREE.Mesh(new THREE.ConeGeometry(5, 9, 4), mat);
          cone.rotation.x = Math.PI; // point down at the unit
          const edge = new THREE.Mesh(new THREE.ConeGeometry(6.6, 11.5, 4), new THREE.MeshBasicMaterial({ color: 0x000000, depthTest: false, transparent: true, opacity: 0.7 }));
          edge.rotation.x = Math.PI;
          edge.renderOrder = 7; cone.renderOrder = 8;
          mine.add(edge, cone);
          this.scene.add(mine);
        }
        this.scene.add(model.root, grave);
        o = { ...model, grave, barrier, net, net2, ring, mine, bob: Math.random() * 3 };
        this.unitObjs.set(u, o);
      }
      o.bob += delta;
      o.root.visible = u.alive;
      if (o.mine) {
        o.mine.visible = u.alive && !(u.is_active && m.aim_guide.charging);
        if (u.alive) {
          // Keep the arrow about the same size on screen at any zoom.
          const d = this.camera.position.distanceTo(v3(u.position));
          const k = Math.min(4, Math.max(1, d / 300));
          o.mine.position.copy(v3(u.position.add(u.up.mul(46 + 7 * k + Math.sin(o.bob * 3) * 2.5))));
          o.mine.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v3(u.up));
          o.mine.rotateY(o.bob * 1.5);
          o.mine.scale.setScalar(k);
        }
      }
      o.grave.visible = !u.alive && u.position.y > m.abyss_y && !u.fell_into_core && m.physics.bounds.has(u.position);
      if (!u.alive) { this._orient(o.grave, u.position, u.up, u.facing); continue; }
      this._orient(o.root, u.position, u.up, u.facing);
      o.barrel.rotation.x = -u.pitch * Math.PI / 180;
      o.barrier.visible = u.barrier;
      o.barrier.material.opacity = 0.12 + 0.06 * Math.sin(o.bob * 3);
      o.net.visible = u.rooted_turns > 0;
      o.net2.visible = u.rooted_turns > 0 && u.skip_next;
      o.net.rotation.z = o.bob;
      const eye = o.root.getObjectByName('eye');
      if (eye) eye.visible = (o.bob % 3) > 0.12;
    }
    // Aim fan and charge dots for the unit whose turn it is.
    const u = m.active_unit;
    const show = u && u.alive && u.is_active && m.phase === 0;
    this.fan.visible = !!show;
    for (const d of this.chargeDots) d.visible = !!show;
    if (show) {
      const pivot = u.position.add(u.up.mul(10));
      const arr = this.fan.geometry.attributes.position.array;
      const lo = u.aim_range.x, hi = u.aim_range.y;
      let n = 0;
      const put = (p) => { arr[n * 3] = p.x; arr[n * 3 + 1] = p.y; arr[n * 3 + 2] = p.z; n++; };
      put(pivot);
      for (let k = 0; k <= 30; k++) put(pivot.add(u.dirFor(u.facing, lo + (hi - lo) * k / 30).mul(30)));
      put(pivot);
      this.fan.geometry.setDrawRange(0, n);
      this.fan.geometry.attributes.position.needsUpdate = true;
      const dir = u.aimDir(), len = 30 + u.charge * 70;
      this.chargeDots.forEach((d, k) => d.position.copy(v3(pivot.add(dir.mul(16 + len * k / 6)))));
    }
  }

  _syncCrates(m) {
    const seen = new Set();
    for (const c of m.crates) {
      seen.add(c);
      let o = this.crateObjs.get(c);
      if (!o) { o = makeCrateModel(c.kind); o.t = Math.random() * 6; this.scene.add(o.root); this.crateObjs.set(c, o); }
      o.t += 1 / 60;
      const up = m.physics.upAt(c.position);
      const f = new V3(1, 0, 0).onPlane(up);
      this._orient(o.root, c.position, up, f.rotatedAround(up, o.t * 0.4));
      o.chute.visible = !c.landed;
      o.chute.rotation.z = Math.sin(o.t * 2) * 0.12;
    }
    for (const [c, o] of this.crateObjs) if (!seen.has(c)) { this.scene.remove(o.root); this.crateObjs.delete(c); }
  }

  _syncShells(m) {
    const seen = new Set();
    for (const p of m.projectiles) {
      seen.add(p);
      let o = this.shellObjs.get(p);
      const col = srgb(Weapons.getDef(p.weapon_id).color);
      if (!o) {
        const core = new THREE.Mesh(new THREE.SphereGeometry(3.5, 10, 8), new THREE.MeshBasicMaterial({ color: col.clone().lerp(new THREE.Color(1, 1, 1), 0.4) }));
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, color: col, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
        halo.scale.set(26, 26, 1);
        core.add(halo);
        const tg = new THREE.BufferGeometry();
        tg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(40 * 3), 3));
        tg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(40 * 4), 4));
        const trail = new THREE.Line(tg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }));
        trail.frustumCulled = false;
        this.scene.add(core, trail);
        o = { core, trail, col };
        this.shellObjs.set(p, o);
      }
      o.core.position.copy(v3(p.position));
      const pa = o.trail.geometry.attributes.position.array, ca = o.trail.geometry.attributes.color.array;
      const t = p.trail, n = t.length;
      for (let i = 0; i < n; i++) {
        pa[i * 3] = t[i].x; pa[i * 3 + 1] = t[i].y; pa[i * 3 + 2] = t[i].z;
        ca[i * 4] = o.col.r; ca[i * 4 + 1] = o.col.g; ca[i * 4 + 2] = o.col.b; ca[i * 4 + 3] = (i / n) * 0.8;
      }
      o.trail.geometry.setDrawRange(0, n);
      o.trail.geometry.attributes.position.needsUpdate = true;
      o.trail.geometry.attributes.color.needsUpdate = true;
    }
    for (const [p, o] of this.shellObjs) if (!seen.has(p)) { this.scene.remove(o.core, o.trail); this._dispose(o.core); this._dispose(o.trail); this.shellObjs.delete(p); }
  }

  _syncFx(m, delta) {
    for (const f of m.fx) {
      f.life += delta;
      if (f.life >= f.duration) f.done = true;
      let o = this.fxObjs.get(f);
      if (f.kind === 'text') continue;
      if (!o && !f.done) {
        const col = srgb(f.color);
        if (f.kind === 'explosion') {
          const flash = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(1, 0.95, 0.8, THREE.SRGBColorSpace), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
          const shell = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: col, transparent: true, depthWrite: false, wireframe: true }));
          const sp = new Float32Array(14 * 3), vel = [];
          for (let i = 0; i < 14; i++) {
            const d = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(60 + Math.random() * 160);
            vel.push(d);
          }
          const sg = new THREE.BufferGeometry();
          sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
          const sparks = new THREE.Points(sg, new THREE.PointsMaterial({ color: col.clone().lerp(new THREE.Color(1, 1, 1), 0.3), size: 4, map: this.glow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
          sparks.frustumCulled = false;
          const g = new THREE.Group();
          g.add(flash, shell, sparks);
          g.position.copy(v3(f.position));
          o = { g, flash, shell, sparks, vel, sp };
        } else {
          const axis = v3(f.axis).normalize();
          const g = new THREE.Group();
          g.position.copy(v3(f.position));
          g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis);
          const cyl = [];
          for (let k = 0; k < 4; k++) {
            const c = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 3000, 24, 1, true), new THREE.MeshBasicMaterial({ color: col.clone().lerp(new THREE.Color(1, 1, 1), k * 0.2), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
            c.position.y = 1500;
            g.add(c);
            cyl.push(c);
          }
          const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.02, 6, 48), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.7 }));
          ring.rotation.x = Math.PI / 2;
          g.add(ring);
          o = { g, cyl, ring };
        }
        this.scene.add(o.g);
        this.fxObjs.set(f, o);
      }
      if (!o) continue;
      if (f.kind === 'explosion') {
        const t = Math.min(1, f.life / f.duration);
        const r = Math.max(4, f.radius);
        o.flash.scale.setScalar(r * (0.4 + t * 0.8));
        o.flash.material.opacity = (1 - t) * 0.8;
        o.shell.scale.setScalar(r * (0.6 + t));
        o.shell.material.opacity = (1 - t) * 0.6;
        for (let i = 0; i < 14; i++) {
          const v = o.vel[i];
          o.sp[i * 3] += v.x * delta; o.sp[i * 3 + 1] += v.y * delta; o.sp[i * 3 + 2] += v.z * delta;
          v.multiplyScalar(0.95);
        }
        o.sparks.geometry.attributes.position.needsUpdate = true;
        o.sparks.material.opacity = 1 - t;
      } else {
        const w = f.width;
        if (f.life < f.delay) {
          const t = f.life / f.delay, flick = 0.5 + 0.5 * Math.sin(f.life * 40);
          o.cyl.forEach((c, k) => { c.visible = k === 3; c.scale.set(2, 1, 2); c.material.opacity = 0.4 + 0.4 * flick; });
          o.ring.scale.setScalar(w * (1 - 0.5 * t));
          o.ring.visible = true;
        } else {
          const ff = 1 - (f.life - f.delay) / (f.duration - f.delay);
          o.ring.visible = false;
          o.cyl.forEach((c, k) => { c.visible = true; const ww = w * (1 - k * 0.22); c.scale.set(ww, 1, ww); c.material.opacity = ff * (0.18 + k * 0.15); });
        }
      }
    }
    for (const [f, o] of this.fxObjs) if (f.done) { this.scene.remove(o.g); this._dispose(o.g); this.fxObjs.delete(f); }
    m.fx = m.fx.filter((f) => !f.done);
  }

  _syncGuide(m) {
    if (FLAT) { // 2.5D: the guide is drawn as 2D dots on the overlay (see _overlay)
      this.guide.visible = false; this.guideEnd.visible = false; this.landing.visible = false;
      return;
    }
    const pts = m.aim_guide.points, n = Math.min(pts.length, 2000);
    const g = this.guide.geometry;
    const pa = g.attributes.position.array, ca = g.attributes.color.array;
    const c = srgb(m.aim_guide.color);
    for (let i = 0; i < n; i++) {
      pa[i * 3] = pts[i].x; pa[i * 3 + 1] = pts[i].y; pa[i * 3 + 2] = pts[i].z;
      const fade = 1 - i / Math.max(n, 1) * 0.7;
      ca[i * 3] = c.r * fade; ca[i * 3 + 1] = c.g * fade; ca[i * 3 + 2] = c.b * fade;
    }
    g.setDrawRange(0, n);
    g.attributes.position.needsUpdate = true;
    g.attributes.color.needsUpdate = true;
    this.guideEnd.visible = n > 1;
    if (n > 1) {
      const end = pts[n - 1];
      this.guideEnd.position.copy(v3(end));
      const up = m.physics.upAt(end);
      this.guideEnd.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), v3(up));
      this.guideEnd.material.color.copy(c);
    }
    const g2 = m.aim_guide, L = g2.landing;
    this.landing.visible = !!L && !g2.miss;
    if (L && !g2.miss) {
      this.guideEnd.visible = false;
      const up = m.physics.upAt(L);
      this.landing.position.copy(v3(L.add(up.mul(1.5))));
      this.landing.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v3(up));
      const pulse = 0.5 + 0.5 * Math.sin(this.time * (g2.charging ? 9 : 4));
      const r = Math.max(14, g2.radius);
      const lit = c.clone().lerp(new THREE.Color(1, 1, 1), 0.35);
      this.landRing.scale.setScalar(r); this.landEdge.scale.setScalar(r);
      this.landDisc.scale.setScalar(r * (0.35 + 0.65 * pulse));
      this.landRing.material.color.copy(lit);
      this.landRing.material.opacity = g2.charging ? 0.95 : 0.6;
      this.landDisc.material.color.copy(lit);
      this.landDisc.material.opacity = (g2.charging ? 0.35 : 0.18) * (1 - 0.5 * pulse);
      const d = this.camera.position.distanceTo(this.landing.position);
      this.landDot.scale.setScalar(Math.max(1, d / 350));
      const bh = g2.charging ? 160 : 90;
      this.landBeam.scale.set(Math.max(1, d / 400), bh, Math.max(1, d / 400));
      this.landBeam.position.y = bh / 2;
      this.landBeam.material.color.copy(lit);
      this.landBeam.material.opacity = g2.charging ? 0.45 : 0.22;
    }
  }

  // Title screen backdrop: stars over a gas giant, the camera slowly turning.
  setMenu() {
    this._newScene();
    this.match = null;
    const sf = new Starfield();
    sf.generate(new RNG((Math.random() * 4294967296) >>> 0));
    this.sky = this._sky(sf, sf.sun);
    this.scene.add(this.sky);
    this.scene.add(this._abyss(new V3(0, 0, 0), -1400));
    this.menuAngle = 0;
  }

  renderMenu(delta) {
    if (!this.scene) return;
    this.time += delta;
    this.menuAngle += delta * 0.03;
    const cam = this.camera;
    cam.up.set(0, 1, 0);
    cam.position.set(0, 0, 0);
    cam.lookAt(Math.cos(this.menuAngle) * 100, -22, Math.sin(this.menuAngle) * 100);
    this.sky.position.copy(cam.position);
    this.starMat.uniforms.time.value = this.time;
    this.starMat.uniforms.px.value = this.dpr;
    if (this.abyssMat) this.abyssMat.uniforms.time.value = this.time;
    this.renderer.render(this.scene, cam);
    this._overlay(null);
  }

  render(delta, m, rig) {
    this.time += delta;
    if (!this.scene) return;
    if (m) {
      this._syncTerrain();
      this._syncUnits(m, delta);
      this._syncCrates(m);
      this._syncShells(m);
      this._syncFx(m, delta);
      this._syncGuide(m);
    }
    if (rig) rig.update(delta);
    this.sky.position.copy(this.camera.position);
    this.starMat.uniforms.time.value = this.time;
    this.starMat.uniforms.px.value = this.dpr;
    if (this.abyssMat) this.abyssMat.uniforms.time.value = this.time;
    this.renderer.render(this.scene, this.camera);
    this._overlay(m);
  }

  // --- 2D overlay: names, HP bars, badges, floating texts ---------------------------
  _project(p) {
    const v = v3(p).project(this.camera);
    if (v.z > 1 || v.z < -1) return null;
    return { x: (v.x + 1) / 2 * this.size.w * this.dpr, y: (1 - v.y) / 2 * this.size.h * this.dpr };
  }

  _overlay(m) {
    const ctx = this.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.text.width, this.text.height);
    if (!m) return;
    const s = this.uiScale * this.dpr;
    ctx.textAlign = 'center';
    ctx.lineJoin = 'round';
    const text = (x, y, str, size, color, outline = true) => {
      ctx.font = `600 ${size * s}px ${this.fontFamily}`;
      if (outline) { ctx.strokeStyle = `rgba(0,0,0,${0.75 * color.a})`; ctx.lineWidth = 3 * s; ctx.strokeText(str, x, y); }
      ctx.fillStyle = color.css();
      ctx.fillText(str, x, y);
    };
    const rect = (x, y, w, h, color) => { ctx.fillStyle = color.css(); ctx.fillRect(x, y, w, h); };
    // Landing reticle: same size on screen at any distance, so the impact point is easy to read.
    if (FLAT) {
      // Dotted flight path like the 2D game: same-size dots fading along the path, a ring at the end.
      const g = m.aim_guide, pts = g.points, n = pts.length;
      for (let i = 0; i < n; i++) {
        const p = this._project(pts[i]);
        if (!p) continue;
        const fade = 1 - i / Math.max(n, 1) * 0.7;
        ctx.fillStyle = g.color.css(0.85 * fade);
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.6 * s, 0, Math.PI * 2); ctx.fill();
      }
      if (n > 1) {
        const p = this._project(pts[n - 1]);
        if (p) {
          ctx.strokeStyle = g.color.css(0.6); ctx.lineWidth = 1.8 * s;
          ctx.beginPath(); ctx.arc(p.x, p.y, 7 * s, 0, Math.PI * 2); ctx.stroke();
        }
      }
    }
    const L = FLAT ? null : m.aim_guide.landing;
    if (L) {
      let p = this._project(L);
      let off = false;
      if (p) {
        // Off screen: pin the reticle to the edge, with an arrow toward the real spot.
        const W = this.text.width, H = this.text.height, pad = 40 * s;
        const cx = Math.min(Math.max(p.x, pad), W - pad), cy = Math.min(Math.max(p.y, pad + 60 * s), H - pad - 150 * s);
        if (cx !== p.x || cy !== p.y) {
          off = true;
          const ang = Math.atan2(p.y - cy, p.x - cx);
          p = { x: cx, y: cy };
          ctx.fillStyle = (m.aim_guide.miss ? new Color(1, 0.35, 0.3) : m.aim_guide.color.lightened(0.35)).css();
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * 34 * s, cy + Math.sin(ang) * 34 * s);
          ctx.lineTo(cx + Math.cos(ang + 0.5) * 22 * s, cy + Math.sin(ang + 0.5) * 22 * s);
          ctx.lineTo(cx + Math.cos(ang - 0.5) * 22 * s, cy + Math.sin(ang - 0.5) * 22 * s);
          ctx.fill();
        }
      }
      if (p) {
        const miss = m.aim_guide.miss;
        const col = miss ? new Color(1, 0.35, 0.3) : m.aim_guide.color.lightened(0.35);
        const on = m.aim_guide.charging;
        const r = (on ? 18 : 13) * s * (1 + 0.12 * Math.sin(this.time * 9));
        ctx.lineWidth = 5 * s; ctx.strokeStyle = 'rgba(0,0,0,0.6)';
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 2.5 * s; ctx.strokeStyle = col.css(on ? 1 : 0.7);
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.stroke();
        if (miss) {
          // Off the map: a red X instead of cross hairs.
          for (const [dx, dy] of [[1, 1], [1, -1]]) {
            ctx.beginPath(); ctx.moveTo(p.x - dx * r * 0.6, p.y - dy * r * 0.6); ctx.lineTo(p.x + dx * r * 0.6, p.y + dy * r * 0.6); ctx.stroke();
          }
        } else {
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            ctx.beginPath(); ctx.moveTo(p.x + dx * r * 0.45, p.y + dy * r * 0.45); ctx.lineTo(p.x + dx * r * 1.5, p.y + dy * r * 1.5); ctx.stroke();
          }
        }
      }
    }
    for (const u of m.units) {
      if (!u.alive) continue;
      const p = this._project(u.position.add(u.up.mul(38)));
      if (!p) continue;
      const bw = 44 * s, bh = 6 * s, x = p.x - bw / 2, y = p.y;
      rect(x, y, bw, bh, new Color(0, 0, 0, 0.65));
      rect(x, y, bw * u.hp / u.MAX_HP, bh, u.suit);
      ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = s; ctx.strokeRect(x, y, bw, bh);
      const own = u.team === m.local_team && !m.autoplay;
      text(p.x, y - 4 * s, u.unit_name, own ? 14 : 12, own ? u.color : new Color(1, 1, 1, 0.92));
      let dx = x - 7 * s;
      const dot = (c) => { ctx.fillStyle = c.css(); ctx.beginPath(); ctx.arc(dx, y + bh / 2, 3.8 * s, 0, Math.PI * 2); ctx.fill(); dx -= 10 * s; };
      if (u.poison_turns > 0) dot(new Color(0.4, 1, 0.35));
      if (Object.keys(u.buffs).length) dot(new Color(1, 0.8, 0.25));
      const cy = y + bh / 2;
      if (u.power_bonus > 0.001) {
        ctx.fillStyle = Weapons.ELEMENT_INFO.fire.color.css();
        ctx.beginPath(); ctx.moveTo(dx, cy - 5 * s); ctx.lineTo(dx - 4.5 * s, cy + 2.5 * s); ctx.lineTo(dx + 4.5 * s, cy + 2.5 * s); ctx.fill(); dx -= 11 * s;
      } else if (u.power_bonus < -0.001) {
        ctx.fillStyle = Weapons.ELEMENT_INFO.water.color.css();
        ctx.beginPath(); ctx.moveTo(dx, cy + 5 * s); ctx.lineTo(dx - 4.5 * s, cy - 2.5 * s); ctx.lineTo(dx + 4.5 * s, cy - 2.5 * s); ctx.fill(); dx -= 11 * s;
      }
      if (u.bloom_next) {
        ctx.fillStyle = Weapons.ELEMENT_INFO.wood.color.css();
        ctx.fillRect(dx - 4 * s, cy - 1.25 * s, 8 * s, 2.5 * s); ctx.fillRect(dx - 1.25 * s, cy - 4 * s, 2.5 * s, 8 * s);
      }
      if (u.order_num > 0) {
        const a = u.order_done && !u.is_active ? 0.35 : 1;
        const bx = x + bw + 10 * s;
        ctx.fillStyle = u.color.css(0.9 * a);
        ctx.beginPath(); ctx.arc(bx, cy, 8 * s, 0, Math.PI * 2); ctx.fill();
        text(bx, cy + 4.5 * s, String(u.order_num), 12, new Color(0.05, 0.05, 0.1, a), false);
      }
      if (u.is_active) {
        const ty = y - 22 * s + Math.sin(this.time * 5) * 3 * s;
        ctx.fillStyle = 'rgb(255,255,102)';
        ctx.beginPath(); ctx.moveTo(p.x, ty); ctx.lineTo(p.x - 6 * s, ty - 9 * s); ctx.lineTo(p.x + 6 * s, ty - 9 * s); ctx.fill();
      }
    }
    for (const c of m.crates) {
      if (!c.landed || c.expire_round < 0) continue;
      const p = this._project(c.position.add(m.physics.upAt(c.position).mul(34)));
      if (!p) continue;
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.beginPath(); ctx.arc(p.x, p.y, 9 * s, 0, Math.PI * 2); ctx.fill();
      text(p.x, p.y + 4.5 * s, String(c.rounds_left), 13, c.rounds_left <= 1 ? new Color(1, 0.35, 0.3) : new Color(1, 1, 1, 0.9), false);
    }
    for (const f of m.fx) {
      if (f.kind !== 'text') continue;
      const up = m.physics.upAt(f.position);
      const p = this._project(f.position.add(up.mul(30 * f.life)));
      if (!p) continue;
      text(p.x, p.y, f.text, 18, f.color.withA(1 - f.life / f.duration));
    }
  }
}
