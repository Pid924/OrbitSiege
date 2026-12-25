// On-screen buttons for phones and tablets. Holding a button sets the same state the keys
// would, on the local PlayerController, so every action still goes through match commands.
// Left: walk forward/back and turn. Right: barrel up/down, fine aim and fire.
import * as Weapons from '../weapons.js';
import { t } from '../i18n.js';
import { el, button } from './dom.js';
import { FLAT } from '../settings.js';

export class TouchControls {
  constructor(layer, game, player, hud) {
    this.layer = layer;
    this.game = game;
    this.player = player;
    this.hud = hud;
    this.holds = [];
    this.pickerOpened = false;
    const p = player;
    const set = (k, v) => { if (p) p[k] = v; };
    this.root = el('div', 'touch');
    layer.root.appendChild(this.root);
    const add = (e, x, y, w, h) => layer.add(e, x, y, w, h, 'third', null) && this.root.appendChild(e);
    if (FLAT) { // 2.5D: walk left/right, like the 2D game
      add(this._hold('arrow a-l', '', (on) => set('touch_walk', on ? -1 : 0)), 24, 742, 124, 124);
      add(this._hold('arrow a-r', '', (on) => set('touch_walk', on ? 1 : 0)), 160, 742, 124, 124);
    } else {
      add(this._hold('arrow a-up', '', (on) => set('touch_walk', on ? 1 : 0)), 150, 620, 116, 112);
      add(this._hold('arrow a-dn', '', (on) => set('touch_walk', on ? -1 : 0)), 150, 758, 116, 112);
      add(this._hold('arrow a-l', '', (on) => set('touch_turn', on ? -1 : 0)), 22, 700, 120, 120);
      add(this._hold('arrow a-r', '', (on) => set('touch_turn', on ? 1 : 0)), 274, 700, 120, 120);
    }
    add(this._hold('arrow a-up', '', (on) => set('touch_aim', on ? 1 : 0)), 1262, 612, 120, 116);
    add(this._hold('arrow a-dn', '', (on) => set('touch_aim', on ? -1 : 0)), 1262, 750, 120, 116);
    add(this._hold('fire', t('ยิง'), (on) => set('touch_fire', on)), 1396, 684, 180, 180);
    this.fine = button(t('เล็งละเอียด'), 'fine', () => {
      const on = !this.fine.classList.contains('on');
      this.fine.classList.toggle('on', on);
      set('touch_fine', on);
    });
    add(this.fine, 1396, 612, 180, 60);
    this._buildPicker();
  }

  _hold(cls, text, onChange) {
    const b = el('div', 'hold ' + cls, text);
    const ids = new Set();
    const sync = () => {
      const on = ids.size > 0;
      if (on !== b.classList.contains('down')) { b.classList.toggle('down', on); onChange(on); }
    };
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      ids.add(e.pointerId);
      try { b.setPointerCapture(e.pointerId); } catch (err) { /* synthetic */ }
      sync();
    });
    const up = (e) => { ids.delete(e.pointerId); sync(); };
    b.addEventListener('pointerup', up);
    b.addEventListener('pointercancel', up);
    b.addEventListener('lostpointercapture', up);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
    this.holds.push({ b, ids, sync });
    return b;
  }

  releaseAll() { for (const h of this.holds) { h.ids.clear(); h.sync(); } }

  setVisible(on) {
    this.root.style.display = on ? '' : 'none';
    if (!on) { this.releaseAll(); this.picker.style.display = 'none'; }
  }

  _buildPicker() {
    const pg = this.layer.page('picker');
    pg.style.display = 'none';
    pg.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (e.target === pg || e.target === pg.box) pg.style.display = 'none'; });
    this.picker = pg;
    const title = el('div', 'lbl ol center', t('เลือกอาวุธ  (แตะที่ว่างเพื่อปิด)'));
    title.style.cssText += 'position:absolute;left:0;top:150px;width:1600px;font-size:28px';
    pg.box.appendChild(title);
    this.cards = Weapons.LIST.map((id, i) => {
      const w = Weapons.getDef(id);
      const b = button('', 'pick', () => this._pick(i));
      b.style.cssText += `position:absolute;left:${305 + (i % 5) * 198}px;top:${210 + Math.floor(i / 5) * 212}px;width:190px;height:200px`;
      const img = el('img'); img.src = w.icon; img.draggable = false;
      const name = el('div', 'pname', w.name);
      const ammo = el('div', 'pammo');
      b.append(img, name, ammo);
      pg.box.appendChild(b);
      return { b, img, name, ammo };
    });
  }

  openPicker() {
    const g = this.game, p = this.player;
    if (!p || !g.isTurnOf(p.team)) return;
    Weapons.LIST.forEach((id, i) => {
      const c = this.cards[i];
      const left = g.ammoLeft(p.team, id);
      const usable = g.weaponAvailable(p.team, id);
      c.ammo.textContent = left < 0 ? '∞' : t('เหลือ %d', left);
      if (id === 'plasma' || id === 'special') {
        const real = Weapons.getDef(g.weaponFor(id, g.active_unit));
        c.img.src = real.icon;
        c.name.textContent = real.name;
      }
      if (id === 'special') c.ammo.textContent = g.active_unit.special_used ? t('ใช้แล้ว') : t('ตัวละ 1 ครั้ง');
      const d = Weapons.getDef(id);
      if (d.hp_ratio_max !== undefined && !usable && left !== 0) c.ammo.textContent = t('ใช้ได้เมื่อ HP ไม่เกิน 40%');
      else if (d.min_round !== undefined && g.round_number < d.min_round && left !== 0) c.ammo.textContent = t('ใช้ได้ตั้งแต่รอบ %d', d.min_round);
      c.b.classList.toggle('off', !usable);
    });
    this.picker.style.display = '';
    this.pickerOpened = true;
  }

  _pick(i) {
    this.picker.style.display = 'none';
    if (this.player) this.player.cycleWeapon(0, i);
  }

  // Release held buttons when the turn passes, so nothing keeps walking or charging.
  update() {
    const p = this.player;
    if (p && !this.game.isTurnOf(p.team)) {
      this.picker.style.display = 'none';
      if (this.fine.classList.contains('on')) { this.fine.classList.remove('on'); p.touch_fine = false; }
      if (this.holds.some((h) => h.ids.size)) this.releaseAll();
    }
  }
}
