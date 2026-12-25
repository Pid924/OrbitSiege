// Stage list and the options picked on the menu (kept in localStorage between visits).
import { V, V3 } from './util.js';

export const VERSION = '3.0.0';

// 3D stages. size = world box (x, height, z); islands are spread on a jittered grid in x/z.
export const STAGES = {
  drift: {
    name: 'Asteroid Drift',
    desc: 'เกาะหินลอยกลางอวกาศ แรงโน้มถ่วงดึงลงล่าง ตกลงไปในชั้นบรรยากาศดาวแก๊สยักษ์ = ตาย',
    kind: 'islands', size: new V3(1500, 560, 1500),
    island_radius: new V(150, 220), gap: new V(50, 100), depth: new V(110, 170),
  },
  titan: {
    name: 'Titan Shelf',
    desc: 'ฉากใหญ่พิเศษ แผ่นดินลอยฟ้าผืนยักษ์ หลุมลึก ร่วงยาก ใช้ล้อเมาส์ซูมดูทั้งฉาก',
    kind: 'islands', size: new V3(2200, 640, 2200),
    island_radius: new V(330, 460), gap: new V(60, 100), depth: new V(200, 280),
  },
  reef: {
    name: 'Shatter Reef',
    desc: 'แนวหินเปราะ พื้นบาง ระเบิดทะลุง่าย ใช้ Void Driller กับ Star Cluster ทำให้ศัตรูร่วง',
    kind: 'islands', size: new V3(1600, 520, 1600),
    island_radius: new V(130, 190), gap: new V(60, 110), depth: new V(30, 50),
    carve_mult: 1.25, sky_rocks: 2, spawn_gap: 300,
  },
  cliffs: {
    name: 'Iron Cliffs',
    desc: 'แผ่นดินหนามาก เป็นขั้นบันไดหน้าผาสูงชัน ยิงทะลุยาก บางตัวเกิดอยู่ริมหน้าผา',
    kind: 'islands', size: new V3(1900, 760, 1900),
    island_radius: new V(360, 480), gap: new V(70, 120), depth: new V(260, 340),
    terrace: true, terrace_lift: 200,
  },
  tiers: {
    name: 'Sky Tiers',
    desc: 'เกาะลอยเรียงเป็น 3 ชั้น ชั้นล่างสุดเป็นพื้นยาวไม่มีช่อง แต่ละตัวเกิดสุ่มชั้น ยิงข้ามชั้นผ่านช่องระหว่างเกาะ',
    kind: 'islands', size: new V3(1600, 1000, 1600),
    island_radius: new V(140, 210), gap: new V(110, 180), depth: new V(50, 80),
    tiers: [0.22, 0.5, 0.8],
    solid_floor: true, // the bottom row is one unbroken floor
    warp_crates: true, // an extra teleport-only crate with every crate drop
  },
  orbit: {
    name: 'Orbit Field',
    desc: 'ดาวยักษ์ดวงเดียว แรงโน้มถ่วงดึงเข้าหาใจกลางดาว ยิงโค้งอ้อมดาวไปหาศัตรูอีกฝั่งได้',
    kind: 'planets', size: new V3(1200, 1200, 1200), planet_count: 1, planet_radius: new V(420, 420),
    hold_height: 320, // shells never climb more than this above the surface
  },
};
// 2.5D (default): the game plays on one flat plane like the 2D version (walk left/right, aim up/down),
// drawn in 3D with depth. Island maps become long thick slabs; the planet stays a ball. ?full3d = 360° mode.
export const FLAT = !hasParam('full3d');
export const FLAT_DEPTH = 320; // world depth (z) of island maps in 2.5D
export const FLAT_SLAB = 120; // half thickness of the islands across the view
if (FLAT) {
  for (const id in STAGES) {
    const st = STAGES[id];
    if (st.kind === 'islands') st.size = new V3(st.size.x * 2, st.size.y, FLAT_DEPTH);
  }
}

export const STAGE_ORDER = ['drift', 'titan', 'orbit', 'reef', 'cliffs', 'tiers'];

// How much of the predicted flight path the human player sees, in seconds of flight.
export const GUIDE_OPTIONS = [['ปิด', 0], ['สั้น', 0.35], ['กลาง', 0.9], ['ยาว', 2.0], ['เต็มเส้น', 12.0]];
// [label, seconds to fill the charge bar]
export const CHARGE_OPTIONS = [['ช้ามาก', 5.0], ['ช้า', 3.6], ['ปกติ', 2.6], ['เร็ว', 1.6]];
// [label, barrel turn speed in rad/s]; Shift aims at a quarter of this.
export const AIM_OPTIONS = [['ช้ามาก', 0.4], ['ช้า', 0.6], ['ปกติ', 0.8], ['เร็ว', 1.2]];
// [label, aim error (deg), power error]
export const BOT_LEVELS = [['ง่าย', 3.0, 0.03], ['ปกติ', 0.8, 0.01], ['ยาก', 0.25, 0.004]];
// On-screen touch controls: auto (touchscreen detected), always on, off.
export const TOUCH_OPTIONS = ['อัตโนมัติ', 'เปิด', 'ปิด'];

const KEY = 'orbitsiege.settings';
const DEFAULTS = { guide: 4, bot_level: 0, charge_speed: 0, aim_speed: 0, touch_ui: 0, sound: true, lang: '', help_seen: false };

// The live settings object. `stage` and `debug` are per session only.
export const S = Object.assign({ stage: 'drift', debug: false }, DEFAULTS);

export function loadSettings() {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
    if (raw) Object.assign(S, DEFAULTS, JSON.parse(raw));
  } catch (e) { /* private mode: defaults */ }
}

export function saveSettings() {
  const out = {};
  for (const k in DEFAULTS) out[k] = S[k];
  try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (e) { /* ignore */ }
}

export function useTouch() {
  if (S.touch_ui === 1 || hasParam('touch')) return true;
  if (S.touch_ui === 2) return false;
  return typeof window !== 'undefined' && (('ontouchstart' in window) || navigator.maxTouchPoints > 0);
}

export function hasParam(name) {
  return typeof location !== 'undefined' && new URLSearchParams(location.search).has(name);
}
