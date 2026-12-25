// Weapon definitions (pure data, referenced by id so the network only sends ids).
// See the original weapons.gd notes: ammo, shots, spread, elev, element, elemental, special,
// friendly_safe, min_round, hp_ratio_max, root_radius, carve, drill_time, homing, strike_width...
import { Color, V } from './util.js';

export const LIST = ["plasma", "cluster", "driller", "double", "triple", "rage", "snare", "seeker", "sky", "special"]
export const ELEMENTS = ["fire", "water", "wood"]
export const ELEMENT_EDGE = 0.25
export const ELEMENT_INFO = {
	"fire": {"name": "ไฟ", "color": new Color(1.0, 0.14, 0.1), "beats": "wood", "walk": 1.0},
	"water": {"name": "น้ำ", "color": new Color(0.3, 0.62, 1.0), "beats": "fire", "walk": 1.25},
	"wood": {"name": "ไม้", "color": new Color(0.36, 0.85, 0.32), "beats": "water", "walk": 0.75},
}
export const SPECIAL_ROUNDS = 2
export const RALLY_DMG = [0.15, 0.30]
export const CURSE_DMG = [0.30, 0.15]
export const BLOOM_SELF = 30
export const BLOOM_MATES = 10
export const BLOOM_ALL = 20
export const DATA = {
	"teleport": {
		"name": "Teleport", "radius": 0.0, "damage": 0.0, "teleport": true, "elev": new V(-70, 90),
		"color": new Color(0.75, 0.55, 1.0), "icon": "assets/weapons/seeker.png",
		"desc": "วาร์ปไปจุดที่กระสุนตก ถ้าไปยืนตรงนั้นไม่ได้ถือว่าพลาด",
	},
	"plasma": {
		"name": "Plasma Shell", "radius": 40.0, "damage": 30.0, "elev": new V(0, 50),
		"color": new Color(0.4, 0.9, 1.0), "icon": "assets/weapons/plasma.png",
		"desc": "กระสุนพลาสมา เปลี่ยนตามธาตุของตัวที่เล่น (ไฟ / น้ำ / ไม้) ใช้ได้ไม่จำกัด",
	},
	"plasma_fire": {
		"name": "Fire Plasma", "radius": 40.0, "damage": 35.0, "elev": new V(0, 30), "element": "fire",
		"color": new Color(1.0, 0.25, 0.18), "icon": "assets/weapons/plasma_fire.png",
		"desc": "พลาสมาธาตุไฟ แรงสุดแต่ยิงได้แค่มุมต่ำ ใส่ธาตุไม้แรงขึ้น 25% ใส่ธาตุน้ำเบาลง 25%",
	},
	"plasma_water": {
		"name": "Water Plasma", "radius": 50.0, "damage": 30.0, "elev": new V(0, 50), "element": "water", "friendly_safe": true,
		"color": new Color(0.35, 0.7, 1.0), "icon": "assets/weapons/plasma_water.png",
		"desc": "พลาสมาธาตุน้ำ ระเบิดกว้าง ไม่โดนพวกเดียวกัน ใส่ธาตุไฟแรงขึ้น 25% ใส่ธาตุไม้เบาลง 25%",
	},
	"plasma_wood": {
		"name": "Wood Plasma", "radius": 30.0, "damage": 25.0, "elev": new V(0, 90), "element": "wood",
		"color": new Color(0.45, 0.9, 0.4), "icon": "assets/weapons/plasma_wood.png",
		"desc": "พลาสมาธาตุไม้ ยิงได้ทุกมุมถึงตั้งฉาก ใส่ธาตุน้ำแรงขึ้น 25% ใส่ธาตุไฟเบาลง 25%",
	},
	"special": {
		"name": "Element Power", "radius": 0.0, "damage": 0.0, "special": true,
		"color": new Color(1.0, 0.9, 0.5), "icon": "assets/weapons/special.png",
		"desc": "ท่าพิเศษตามธาตุของตัวที่เล่น ตัวละครละ 1 ครั้งต่อเกม กดแล้วจบตาทันที มีผล 2 รอบ",
	},
	"special_fire": {
		"name": "Blaze Rally", "radius": 0.0, "damage": 0.0, "special": "rally",
		"color": new Color(1.0, 0.25, 0.18), "icon": "assets/weapons/special_fire.png",
		"desc": "จบตาทันที รอบนี้เพื่อนร่วมทีมดาเมจ +15% รอบหน้าทั้งทีม (รวมตัวเอง) +30% ใช้ได้ครั้งเดียว",
	},
	"special_water": {
		"name": "Tidal Curse", "radius": 0.0, "damage": 0.0, "special": "curse",
		"color": new Color(0.35, 0.7, 1.0), "icon": "assets/weapons/special_water.png",
		"desc": "จบตาทันที ทีมศัตรูดาเมจ -30% รอบนี้ และ -15% รอบหน้า ใช้ได้ครั้งเดียว",
	},
	"special_wood": {
		"name": "Verdant Bloom", "radius": 0.0, "damage": 0.0, "special": "bloom",
		"color": new Color(0.45, 0.9, 0.4), "icon": "assets/weapons/special_wood.png",
		"desc": "จบตาทันที ฮีลตัวเอง 30 เพื่อนร่วมทีม 10 แล้วต้นรอบหน้าฮีลทั้งทีมอีก 20 ใช้ได้ครั้งเดียว",
	},
	"cluster": {
		"name": "Star Cluster", "radius": 24.0, "carve": 38.0, "damage": 20.0, "ammo": 3, "friendly_safe": true, "elev": new V(20, 80),
		"color": new Color(1.0, 0.75, 0.3), "bomblets": 5, "direct_bomblets": 8, "direct_bomblet_speed": new V(60, 120), "icon": "assets/weapons/cluster.png",
		"desc": "กระทบแล้วแตกเป็นลูกย่อย 5 ลูก ถ้าโดนตัวศัตรูจัง ๆ แตก 8 ลูก กินพื้นหายไปเยอะ ทำให้ศัตรูร่วงได้",
	},
	"driller": {
		"name": "Void Driller", "radius": 34.0, "carve": 78.0, "damage": 10.0, "direct_bonus": 20.0, "ammo": 2, "min_round": 2, "elev": new V(-60, 45),
		"color": new Color(0.8, 0.45, 1.0), "drill_time": 0.8, "drill_width": 30.0, "icon": "assets/weapons/driller.png",
		"desc": "เจาะทะลุพื้นเป็นอุโมงค์กว้าง แล้วทลายพื้นเป็นหลุมใหญ่ (รัศมี 78) ทำให้ศัตรูร่วง ดาเมจ 10 ถ้าโดนตัวก่อนเจาะพื้น +20 ใช้ได้ตั้งแต่รอบ 2",
	},
	"double": {
		"name": "Twin Strike", "radius": 30.0, "damage": 40.0, "ammo": 2, "shots": 2, "elev": new V(0, 60),
		"color": new Color(0.5, 1.0, 0.7), "icon": "assets/weapons/double.png",
		"desc": "ยิงได้ 2 ครั้งในตาเดียว ด้วยมุมและแรงเดิม นัดที่สองซ้ำจุดเดิมให้หลุมลึกขึ้น",
	},
	"triple": {
		"name": "Trident", "radius": 26.0, "damage": 40.0, "ammo": 4, "spread": 3, "spread_deg": 6.0, "volley_gap": 0.5, "side_wind_mult": 2.5, "friendly_safe": true, "elev": new V(-70, 90),
		"color": new Color(1.0, 0.95, 0.45), "icon": "assets/weapons/triple.png",
		"elemental": true,
		"desc": "ยิง 3 นัดแบบพัด ทีละนัดห่างกัน 0.5 วินาที เล็งได้ทุกมุม ลูกข้างโดนลมแรงกว่าลูกหลัก ไม่โดนเพื่อนร่วมทีม\nใช้ธาตุของคนยิง ชนะธาตุ +25% แพ้ธาตุ -25%",
	},
	"rage": {
		"name": "Last Stand", "radius": 60.0, "damage": 80.0, "ammo": 1, "hp_ratio_max": 0.4, "elev": new V(0, 60),
		"color": new Color(1.0, 0.3, 0.2), "icon": "assets/weapons/rage.png",
		"desc": "ปลดล็อกเมื่อเลือดเหลือไม่เกิน 40% ระเบิดรุนแรงที่สุดในเกม ใช้ได้ครั้งเดียว",
	},
	"snare": {
		"name": "Stasis Net", "radius": 22.0, "damage": 10.0, "ammo": 2, "root_radius": 140.0, "elev": new V(10, 80),
		"color": new Color(0.45, 0.75, 1.0), "icon": "assets/weapons/snare.png",
		"desc": "ปล่อยตาข่ายพลังงานวงกว้าง ศัตรูในวงโดนสุ่มมุมปืนใหม่ และจะเดินและหมุนปืนไม่ได้ในตาถัดไปของตัวเอง\nถ้าโดนซ้ำตอนติดตาข่ายอยู่ จะถูกข้ามตาไปเลย และได้คิวช้าสุดในรอบหน้า",
	},
	"seeker": {
		"name": "Hunter Seeker", "radius": 34.0, "damage": 40.0, "ammo": 1, "elev": new V(0, 90),
		"homing": true, "homing_delay": 0.45, "turn_rate": 3.2, "lock_range": 300.0,
		"color": new Color(1.0, 0.45, 0.85), "icon": "assets/weapons/seeker.png",
		"desc": "กระสุนติดตาม บินตามวิถีปกติจนมีศัตรูอยู่ในระยะ 300 แล้วล็อกเป้า เลี้ยวตามไปเองไม่สนแรงโน้มถ่วง ใช้ได้ครั้งเดียว",
	},
	"sky": {
		"name": "Sky Lance", "radius": 0.0, "damage": 20.0, "ammo": 2, "elev": new V(30, 90),
		"strike_width": 110.0, "strike_delay": 0.8, "strike_carve": 46.0,
		"color": new Color(1.0, 0.92, 0.6), "icon": "assets/weapons/sky.png",
		"desc": "ยิงลูกบอกพิกัดไปตกตรงไหน ลำแสงจากฟ้าจะยิงลงมาถล่มพื้นตรงนั้นเป็นวงกว้าง ใช้ได้ 2 ครั้ง",
	},
	"bomblet": {
		"name": "Bomblet", "radius": 20.0, "carve": 32.0, "damage": 14.0, "friendly_safe": true,
		"color": new Color(1.0, 0.55, 0.2),
	},
}

export function getDef(id) { return DATA[id]; }

// The real weapon behind a slot for a unit of `element`: slot 1 and slot 0 depend on it.
export function forElement(id, element) {
  if (element && (id === 'plasma' || id === 'special')) return id + '_' + element;
  return id;
}
