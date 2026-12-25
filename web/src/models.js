// Low-poly three.js models built from primitives: astronaut (team 0), tracked robot (team 1), crates.
import * as THREE from 'three';

const c3 = (c) => new THREE.Color().setRGB(c.r, c.g, c.b, THREE.SRGBColorSpace);
const lit = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, ...extra });

// Inverted-hull outline: the same shape, a bit bigger, drawn from the inside in a flat colour.
function outlined(geo, mat, edgeMat, grow = 1.12) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo, mat));
  const o = new THREE.Mesh(geo, edgeMat);
  o.scale.setScalar(grow);
  g.add(o);
  return g;
}

// Returns {root, barrel (pivot to pitch), body, edgeMat, suitMat} for a unit. Feet at the origin,
// +Y up, facing +Z (the renderer turns it with the unit's facing).
export function makeUnitModel(team, suit) {
  const root = new THREE.Group();
  const suitColor = c3(suit);
  const suitMat = lit(suitColor);
  const edgeMat = new THREE.MeshBasicMaterial({ color: suitColor.clone().lerp(new THREE.Color(1, 1, 1), team === 0 ? 0.35 : 0.2), side: THREE.BackSide });
  const dark = lit(suitColor.clone().multiplyScalar(0.55));
  const barrel = new THREE.Group();
  if (team === 0) {
    // Astronaut: boots, suit body, round helmet with a visor, backpack, antenna.
    for (const x of [-3.2, 3.2]) {
      const boot = new THREE.Mesh(new THREE.BoxGeometry(3.6, 5, 4.5), dark);
      boot.position.set(x, 2.5, 0);
      root.add(boot);
    }
    const body = outlined(new THREE.CapsuleGeometry(5.2, 4, 4, 10), suitMat, edgeMat);
    body.position.y = 9.5;
    root.add(body);
    const pack = new THREE.Mesh(new THREE.BoxGeometry(7, 8, 3.5), dark);
    pack.position.set(0, 10, -5.5);
    root.add(pack);
    const helmet = outlined(new THREE.SphereGeometry(6.2, 16, 12), suitMat, edgeMat, 1.08);
    helmet.position.y = 18;
    root.add(helmet);
    const visor = new THREE.Mesh(new THREE.SphereGeometry(4.6, 16, 12, -Math.PI * 0.4, Math.PI * 0.8, Math.PI * 0.25, Math.PI * 0.45),
      new THREE.MeshPhongMaterial({ color: 0x1a2640, specular: 0x9fdcff, shininess: 80 }));
    visor.position.set(0, 18, 2.2);
    root.add(visor);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.9, 8, 6), new THREE.MeshBasicMaterial({ color: 0xb3f2ff }));
    glint.position.set(1.6, 19.6, 6.4);
    root.add(glint);
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 6), edgeMat.clone());
    ant.material.side = THREE.FrontSide;
    ant.position.set(0, 26, 0);
    root.add(ant);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(1.3, 8, 6), new THREE.MeshBasicMaterial({ color: suitColor.clone().lerp(new THREE.Color(1, 1, 1), 0.6) }));
    tip.position.set(0, 29.5, 0);
    root.add(tip);
    barrel.position.set(0, 10, 0);
    const gun = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.7, 16, 8), lit(0xd9d9e6));
    gun.rotation.x = Math.PI / 2;
    gun.position.z = 8;
    barrel.add(gun);
  } else {
    // Robot: tracks with wheels, boxy metal body, visor band and eye, twin antennae.
    const metal = lit(0x33384a);
    for (const x of [-6, 6]) {
      const track = new THREE.Mesh(new THREE.BoxGeometry(4, 5, 17), lit(0x1f1f26));
      track.position.set(x, 2.5, 0);
      root.add(track);
      for (const z of [-5.5, 0, 5.5]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 4.4, 10), lit(0x737380));
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(x, 2.5, z);
        root.add(wheel);
      }
    }
    const body = outlined(new THREE.BoxGeometry(14, 13, 13), metal, edgeMat, 1.1);
    body.position.y = 12;
    root.add(body);
    const band = new THREE.Mesh(new THREE.BoxGeometry(11, 3.5, 1.2), new THREE.MeshBasicMaterial({ color: suitColor }));
    band.position.set(0, 14.5, 6.8);
    root.add(band);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(1.3, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    eye.position.set(2, 14.5, 7.4);
    eye.name = 'eye';
    root.add(eye);
    for (const x of [-4.5, 4.5]) {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 6), new THREE.MeshBasicMaterial({ color: edgeMat.color }));
      ant.position.set(x * 1.1, 21.5, 0);
      ant.rotation.z = x > 0 ? -0.2 : 0.2;
      root.add(ant);
      const tip = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 2.6), new THREE.MeshBasicMaterial({ color: suitColor }));
      tip.position.set(x * 1.3, 24.5, 0);
      root.add(tip);
    }
    barrel.position.set(0, 11, 0);
    const gun = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.8, 16, 8), lit(0xb3b8c6));
    gun.rotation.x = Math.PI / 2;
    gun.position.z = 9;
    barrel.add(gun);
  }
  root.add(barrel);
  return { root, barrel, edgeMat, suitMat };
}

// Wreck left where a unit was knocked out.
export function makeGrave() {
  const g = new THREE.Group();
  const m = lit(0x73737f);
  const a = new THREE.Mesh(new THREE.BoxGeometry(6, 16, 4), m);
  a.position.y = 8;
  const b = new THREE.Mesh(new THREE.BoxGeometry(14, 3.5, 4), m);
  b.position.y = 11;
  g.add(a, b);
  return g;
}

function faceTexture(kind) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const x = cv.getContext('2d');
  const fill = kind === 'buff' ? '#6b409e' : kind === 'warp' ? '#1a7380' : '#8c6b40';
  const trim = kind === 'buff' ? '#d9b3ff' : kind === 'warp' ? '#80fff2' : '#f2cc73';
  x.fillStyle = fill; x.fillRect(0, 0, 64, 64);
  x.strokeStyle = trim; x.lineWidth = 6; x.strokeRect(3, 3, 58, 58);
  x.fillStyle = kind === 'buff' ? '#ffd9ff' : '#ffffb3';
  x.font = '700 40px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  if (kind === 'warp') {
    x.strokeStyle = '#b3ffff'; x.lineWidth = 5;
    x.beginPath(); x.arc(32, 32, 16, 0, Math.PI * 1.5); x.stroke();
    x.beginPath(); x.arc(32, 32, 6, Math.PI, Math.PI * 2.2); x.stroke();
  } else {
    x.lineWidth = 4; x.beginPath(); x.moveTo(6, 32); x.lineTo(58, 32); x.strokeStyle = trim; x.stroke();
    x.fillText(kind === 'buff' ? '+' : '?', 32, 34);
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const crateTex = {};
export function makeCrateModel(kind) {
  if (!crateTex[kind]) crateTex[kind] = faceTexture(kind);
  const root = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(22, 22, 22), new THREE.MeshLambertMaterial({ map: crateTex[kind] }));
  box.position.y = 11;
  root.add(box);
  const chute = new THREE.Group();
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(24, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0xff9a4d, side: THREE.DoubleSide }));
  canopy.scale.y = 0.55;
  canopy.position.y = 40;
  chute.add(canopy);
  const pts = [];
  for (let k = 0; k < 6; k++) {
    const a = k / 6 * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * 22, 40, Math.sin(a) * 22), new THREE.Vector3(Math.cos(a) * 8, 22, Math.sin(a) * 8));
  }
  chute.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })));
  root.add(chute);
  return { root, chute, box };
}
