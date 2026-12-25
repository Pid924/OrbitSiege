// "How to play" page: rules, controls (keyboard or touch) and every weapon with its picture.
// The menu shows it before the first match; onClose runs when the player is done reading.
import * as Weapons from '../weapons.js';
import { S, saveSettings, useTouch, FLAT } from '../settings.js';
import { t } from '../i18n.js';
import { el, button } from './dom.js';

// One short line per weapon (the full text is on the weapon panel in game).
const TIPS = {
  plasma: 'ตามธาตุ: ไฟ ดาเมจ 35 มุม 0-30 · น้ำ 30 มุม 0-50 วงกว้าง ไม่โดนเพื่อน · ไม้ 25 มุม 0-90',
  cluster: 'แตกเป็นลูกย่อย 5 ลูก โดนตัวจัง ๆ แตก 8 ลูก กินพื้นเยอะ',
  driller: 'เจาะพื้นเป็นหลุมใหญ่ ทำให้ศัตรูร่วง โดนตัวตรงๆ +20 ใช้ได้ตั้งแต่รอบ 2',
  double: 'ยิง 2 นัดในตาเดียว มุมและแรงเดิม',
  triple: 'ยิง 3 นัดแบบพัด ทีละนัด ไม่โดนเพื่อน ใช้ธาตุของคนยิง',
  rage: 'ใช้ได้เมื่อ HP ไม่เกิน 40% ระเบิดแรงที่สุด',
  snare: 'ตาข่ายวงกว้าง สุ่มมุมปืนศัตรู เดินและหมุนปืนไม่ได้ 1 ตา',
  seeker: 'เมื่อศัตรูอยู่ในระยะ 300 จะล็อกแล้วเลี้ยวไล่เอง',
  sky: 'ยิงลูกบอกพิกัด ลำแสงจากฟ้าถล่มพื้นตรงนั้นเป็นวงกว้าง',
  special: 'ตัวละ 1 ครั้ง จบตาทันที 2 รอบ: ไฟ ทีม +15%/+30% · น้ำ ศัตรู -30%/-15% · ไม้ ฮีล 30,10/20',
};

const RULES = [
  'ทำให้ศัตรูทั้ง 3 ตัวหมด HP หรือร่วงตกฉาก',
  'ตัวละครของเรามีลูกศรสีทองบนหัวและวงสีทองที่เท้า\nฝ่ายตรงข้ามมีวงสีม่วง',
  'ผลัดกันยิงตาละ 30 วินาที กระสุนโดนแรงโน้มถ่วง\nและลมสุริยะ (ลูกศรมุมขวาบน)',
  'ทุกตัวเล่นครบ 1 ตา = 1 รอบ รอบแรกสุ่มทีมเริ่ม\nรอบต่อไปตัวที่ใช้เวลาน้อยสุดได้เริ่มก่อน',
  'ขยับไม่ได้หรือไม่อยากยิง กด "ข้ามตา"\nใช้เวลาน้อย รอบหน้าได้เล่นก่อน',
  'จบทุกรอบมีกล่องเสบียงตก เก็บได้กระสุนพิเศษ +1',
  'บางรอบมีเหตุการณ์สุ่ม: อาวุธแรงขึ้น/เบาลง\nเวลาเพิ่ม/ลด วงระเบิดกว้างขึ้น/แคบลง',
  FLAT ? 'อาวุธแต่ละแบบเล็งได้ในช่วงองศาของตัวเอง\nเดินซ้าย/ขวาเพื่อหันปืนไปอีกฝั่ง' : 'หันปืนได้รอบตัว 360° ส่วนมุมยกปืน\nแต่ละอาวุธมีช่วงองศาของตัวเอง',
  'ทีมละ 3 ธาตุ: ไฟ ชนะ ไม้ · ไม้ ชนะ น้ำ · น้ำ ชนะ ไฟ\nเบอร์ 1, 5 และท่าพิเศษเบอร์ 0 เป็นไปตามธาตุ',
];
const TOUCH = FLAT ? [
  'ลูกศรซ้าย/ขวา กดค้าง = เดิน',
  'ลูกศรขึ้น/ลง กดค้าง = หมุนปืน',
  '"ยิง" กดค้าง = ชาร์จ  ปล่อย = ยิง',
  'แตะรูปอาวุธตรงกลางล่าง = เลือกอาวุธ',
  'ลากนิ้ว = หมุนกล้อง  สองนิ้ว = ซูม',
] : [
  'ปุ่มซ้าย: บน/ล่าง = เดิน  ซ้าย/ขวา = หัน',
  'ปุ่มขวา: บน/ล่าง = ยกปืนขึ้น/ลง',
  '"ยิง" กดค้าง = ชาร์จ  ปล่อย = ยิง',
  'แตะรูปอาวุธตรงกลางล่าง = เลือกอาวุธ',
  'ลากนิ้ว = หมุนกล้อง  สองนิ้ว = ซูม',
];
const KEYS = FLAT ? [
  'A / D = เดิน   W / S = หมุนปืน (Shift = ละเอียด)',
  'Space กดค้าง = ชาร์จ  ปล่อย = ยิง',
  '1-9, 0, Q / E หรือคลิกการ์ด = เลือกอาวุธ',
  'Enter = ข้ามตา   P = หยุด   ล้อเมาส์ = ซูม',
  'ลากเมาส์ = หมุนกล้องดูรอบ ๆ',
] : [
  'W / S = เดินหน้า/ถอยหลัง   A / D = หันซ้าย/ขวา',
  'ลูกศรขึ้น/ลง = ยกปืนขึ้น/ลง (Shift = ละเอียด)',
  'Space กดค้าง = ชาร์จ  ปล่อย = ยิง',
  '1-9, 0, Q / E หรือคลิกการ์ด = เลือกอาวุธ',
  'Enter = ข้ามตา   P = หยุด   ล้อเมาส์ = ซูม',
  'ลากเมาส์ = หมุนกล้องดูรอบ ๆ',
];

export function helpSeen() { return !!S.help_seen; }

export function showHowTo(layer, buttonText, onClose) {
  const pg = layer.page('howto');
  pg.addEventListener('pointerdown', (e) => e.stopPropagation());
  const box = pg.box;
  const put = (e, x, y, w, size, color) => {
    e.style.cssText += `position:absolute;left:${x}px;top:${y}px;width:${w}px;font-size:${size}px` + (color ? `;color:${color}` : '');
    box.appendChild(e);
    return e;
  };
  put(el('div', 'lbl', t('วิธีเล่น Orbit Siege')), 40, 22, 900, 34, 'rgb(140,217,255)');
  const touch = useTouch();
  let y = 84;
  const section = (head, lines) => {
    put(el('div', 'lbl', t(head)), 40, y, 580, 26, 'rgb(255,217,115)');
    y += 36;
    for (const raw of lines) {
      const line = t(raw);
      put(el('div', 'lbl pre', '•  ' + line.replace(/\n/g, '\n    ')), 40, y, 620, 20);
      y += 30 * (line.split('\n').length) + 6;
    }
  };
  section('กติกา', RULES);
  y += 8;
  section(touch ? 'การควบคุม (มือถือ)' : 'การควบคุม (คีย์บอร์ด)', touch ? TOUCH : KEYS);
  put(el('div', 'lbl', t('อาวุธทั้งหมด')), 680, 84, 900, 24, 'rgb(255,217,115)');
  Weapons.LIST.forEach((id, i) => {
    const w = Weapons.getDef(id);
    const ry = 122 + i * 68;
    const img = el('img'); img.src = w.icon;
    img.style.cssText = `position:absolute;left:680px;top:${ry}px;width:56px;height:56px;object-fit:contain`;
    box.appendChild(img);
    const uses = w.ammo === undefined ? t('กระสุน ∞') : t('%d ครั้งต่อเกม', w.ammo);
    const dmg = w.damage <= 0 ? t('ไม่มีดาเมจ') : t('ดาเมจ %d', w.damage);
    const angle = w.elev ? t('มุม %d°-%d°', w.elev.x, w.elev.y) : '';
    let line = `${(i + 1) % 10}. ${w.name}  ·  ${dmg}  ·  ${uses}  ·  ${angle}`;
    if (id === 'plasma' || id === 'special') line = `${(i + 1) % 10}. ${w.name}  ·  ${id === 'plasma' ? uses : t('ตัวละ 1 ครั้งต่อเกม')}`;
    put(el('div', 'lbl nowrap', line), 746, ry - 4, 830, 19, w.color.lightened(0.3).css());
    put(el('div', 'lbl nowrap dim', t(TIPS[id] || w.desc)), 746, ry + 24, 830, 16);
  });
  const lab = el('label', 'lbl check');
  const cb = el('input'); cb.type = 'checkbox'; cb.checked = helpSeen();
  lab.append(cb, document.createTextNode(' ' + t('ไม่ต้องแสดงก่อนเริ่มเกมอีก')));
  put(lab, 40, 840, 600, 18);
  const go = button(t(buttonText), 'big', () => {
    S.help_seen = cb.checked; saveSettings();
    pg.remove();
    layer.pages.splice(layer.pages.indexOf(pg), 1);
    onClose();
  });
  go.style.cssText += 'position:absolute;left:1330px;top:820px;width:230px;height:66px;font-size:26px';
  box.appendChild(go);
  return pg;
}
