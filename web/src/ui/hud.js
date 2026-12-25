// Read-only view of the match: turn info, solar wind, weapon picker, power and team HP.
// Weapon cards are clickable, but clicks still go through match commands.
import * as Weapons from '../weapons.js';
import { STAGES, VERSION, S, useTouch, FLAT } from '../settings.js';
import { t } from '../i18n.js';
import { Layer, el, button } from './dom.js';
import { TouchControls } from './touch.js';
import { PauseMenu } from './pause.js';
import { MAX_WIND } from '../match.js';

const CARD = 60;
const PANEL_W = 1160;

export class Hud {
  constructor(parent, app, game) {
    this.app = app;
    this.game = game;
    this.touch = useTouch();
    const L = this.layer = new Layer(parent, 'hud');
    const lbl = (x, y, size, cls = '', w = null, mode = 'third') => {
      const e = el('div', 'lbl ol ' + cls);
      e.style.fontSize = size + 'px';
      return L.add(e, x, y, w, size + 10, mode);
    };
    this.info = lbl(16, 10, 20);
    this.teams = lbl(16, 44, 14, 'teams');
    this.teams.style.height = 'auto';
    this.order = lbl(16, 92, 14, 'dim');
    this.stage = lbl(640, 12, 14, 'center dim', 320);
    this.stage.textContent = t('ด่าน: %s   ·   v%s', STAGES[game.stage].name, VERSION) + (game.debugTeam(0) ? '   ·   DEBUG' : '');
    this.event = lbl(500, 36, 18, 'center gold', 600);
    this.buff = lbl(400, 62, 18, 'center violet', 800);
    this.help = lbl(16, 874, 13, 'dim nowrap');
    this.help.textContent = this.touch
      ? t('ลากนิ้ว = หมุนกล้อง  สองนิ้ว = ซูม')
      : FLAT ? t('A/D เดิน  W/S หมุนปืน  Space ชาร์จ/ยิง  Q/E อาวุธ  Enter ข้ามตา  ลากเมาส์ = หมุนกล้อง')
        : t('W/S เดิน  A/D หัน  ↑/↓ ยกปืน  Space ชาร์จ/ยิง  Q/E อาวุธ  Enter ข้ามตา  ลากเมาส์ = หมุนกล้อง');

    const tb = this.touch;
    this.pauseBtn = L.add(button(tb ? t('หยุด') : t('หยุด') + ' (P)', tb ? 'big' : '', () => this.pause.setPaused(true)),
      tb ? 1300 : 1340, tb ? 24 : 30, tb ? 150 : 110, tb ? 64 : 38);
    this.skipBtn = L.add(button(tb ? t('ข้ามตา') : t('ข้ามตา') + ' (Enter)', tb ? 'big' : '', () => {
      const c = game.controllers[game.local_team];
      if (c.skipTurn) c.skipTurn();
    }), tb ? 1100 : 1130, tb ? 24 : 30, tb ? 180 : 196, tb ? 64 : 38);
    this.skipBtn.title = t('จบตานี้เลย ใช้เวลาน้อย = รอบหน้าได้เล่นก่อน');
    for (let k = 0; k < 2; k++) {
      const zb = button(k === 0 ? '+' : '-', 'zoom', () => app.rig.zoomStep(k === 0 ? 1.25 : 0.8));
      zb.title = t('ซูม (+/-)');
      L.add(zb, tb ? 1500 : 1516, tb ? 116 + k * 86 : 112 + k * 52, tb ? 80 : 48, tb ? 76 : 44);
    }
    this.windTitle = lbl(1450, 14, 13, 'center', 110);
    const wg = el('canvas', 'wind');
    wg.width = wg.height = 128;
    this.wind = L.add(wg, 1473, 36, 64, 64);
    this._buildPanel();
    this.banner = lbl(0, 330, 44, 'center banner', 1600, 'fullw');
    this.banner.style.height = '200px';
    this.netLabel = lbl(0, 250, 26, 'center gold', 1600, 'fullw');
    this.replay = L.add(button(t('เล่นอีกครั้ง'), 'huge', () => (game.net ? app.toMenu() : app.restart())), 640, 540, 320, 90, 'mid');
    this.back = L.add(button(t('กลับเมนู'), 'huge', () => app.toMenu()), 640, 645, 320, 90, 'mid');
    this.replay.style.display = this.back.style.display = 'none';
    this.tip = el('div', 'tip');
    this.tip.style.display = 'none';
    L.root.appendChild(this.tip);
    this.pause = new PauseMenu(L, app, game);
    this.bannerTime = 0;
    this.roundText = '';
    this.netGone = false;
    this.hintPulse = 0;
    if (this.touch) {
      const player = game.autoplay ? null : game.controllers[game.local_team];
      this.touchControls = new TouchControls(L, game, player, this);
      this.touchControls.setVisible(!!player);
    }
    game.on('round_started', (r, first, coin) => this._roundStarted(r, first, coin));
    game.on('turn_started', (team, u) => this._turnStarted(team, u));
    game.on('game_over', (w) => this._gameOver(w));
    this._cache = new Map();
  }

  resize(w, h, scale, safe) { this.layer.resize(w, h, scale, safe); }
  destroy() { this.layer.destroy(); }

  _set(e, key, text) {
    if (this._cache.get(key) !== text) { this._cache.set(key, text); e.textContent = text; }
  }

  _buildPanel() {
    const L = this.layer, tb = this.touch;
    const panel = el('div', 'panel');
    L.add(panel, tb ? 430 : 10, 756, tb ? 820 : PANEL_W, 110);
    this.cards = [];
    Weapons.LIST.forEach((id, i) => {
      const w = Weapons.getDef(id);
      const card = button('', 'card', () => this._cardPressed(i));
      const img = el('img');
      img.src = w.icon;
      img.draggable = false;
      card.appendChild(img);
      card.appendChild(el('span', 'key', String((i + 1) % 10)));
      const ammo = el('span', 'ammo ol');
      card.appendChild(ammo);
      card.addEventListener('mouseenter', () => this._showTip(card, i));
      card.addEventListener('mouseleave', () => { this.tip.style.display = 'none'; });
      L.add(card, 8 + i * (CARD + 5), 10, CARD, CARD, 'third', panel);
      if (tb) card.style.display = 'none';
      this.cards.push({ card, img, ammo, icon: w.icon });
    });
    let tx = 8 + Weapons.LIST.length * (CARD + 5) + 6;
    if (tb) {
      this.current = button('', 'card current', () => this.touchControls.openPicker());
      this.currentImg = el('img');
      this.currentImg.draggable = false;
      this.current.appendChild(this.currentImg);
      this.current.appendChild(el('span', 'swap ol', t('แตะเปลี่ยน')));
      L.add(this.current, 8, 8, 94, 94, 'third', panel);
      tx = 114;
      this.hint = el('div', 'lbl ol gold');
      this.hint.style.fontSize = '20px';
      L.add(this.hint, 434, 712, null, 30);
    }
    const pw = tb ? 820 : PANEL_W;
    this.wName = L.add(el('div', 'lbl wname'), tx, 2, pw - tx - 10, 26, 'third', panel);
    this.wStats = L.add(el('div', 'lbl wstats'), tx, 28, pw - tx - 10, 18, 'third', panel);
    this.wDesc = L.add(el('div', 'lbl wdesc'), tx, 46, pw - tx - 10, 36, 'third', panel);
    const bar = el('div', 'power');
    this.powerFill = el('div', 'fill');
    bar.appendChild(this.powerFill);
    if (tb) L.add(bar, tx, 88, pw - tx - 10, 14, 'third', panel);
    else L.add(bar, 8, 86, PANEL_W - 16, 14, 'third', panel);
  }

  _cardPressed(i) {
    const g = this.game;
    if (g.isTurnOf(g.local_team) && !g.autoplay) g.submitCommand({ type: 'weapon', team: g.local_team, index: i });
  }

  _panelUnit() {
    const g = this.game;
    const view = g.autoplay ? g.current_team : g.local_team;
    return g.active_unit && g.active_unit.team === view ? g.active_unit : null;
  }

  update(delta) {
    const g = this.game;
    if (g.net) this._updateNet();
    const u = g.active_unit;
    if (u) {
      this._set(this.info, 'info', t('รอบ %d  ·  ตาที่ %d  -  %s: %s   %ds', g.round_number, g.turn_number, g.teamName(g.current_team), u.unit_name, Math.ceil(Math.max(g.turn_time_left, 0))));
      this.info.style.color = TEAM_CSS[g.current_team];
      const next = g.upcomingUnits().map((x) => `${x.unit_name}(${g.teamName(x.team)})`);
      this._set(this.order, 'order', t('ต่อไปในรอบนี้: ') + (next.length ? next.join('  ›  ') : t('จบรอบแล้วขึ้นรอบใหม่')));
      this.powerFill.style.width = (u.charge * 100).toFixed(1) + '%';
      this._set(this.buff, 'buff', this._buffText(u));
    } else this._set(this.buff, 'buff', '');
    const cur = g.currentWeaponId();
    const w = Weapons.getDef(cur);
    this._set(this.wName, 'wname', w.name);
    this._set(this.wStats, 'wstats', this._statsText(w));
    this._set(this.wDesc, 'wdesc', t(w.desc));
    if (this.current) {
      if (this.currentImg.getAttribute('src') !== w.icon) this.currentImg.src = w.icon;
      this._updateHint(delta);
    }
    this.skipBtn.style.display = !g.autoplay && g.isTurnOf(g.local_team) ? '' : 'none';
    const view = g.autoplay ? g.current_team : g.local_team;
    const pu = this._panelUnit();
    Weapons.LIST.forEach((id, i) => {
      const c = this.cards[i];
      let selected = i === g.team_weapon[g.current_team];
      const left = g.ammoLeft(view, id);
      const usable = g.current_team === view ? g.weaponAvailable(view, id) : left !== 0;
      let ammo = left < 0 ? '∞' : 'x' + left;
      if (id === 'plasma' || id === 'special') {
        const icon = Weapons.getDef(g.weaponFor(id, pu)).icon;
        if (c.icon !== icon) { c.icon = icon; c.img.src = icon; }
      }
      if (id === 'special') { selected = false; ammo = pu ? (pu.special_used ? 'x0' : 'x1') : ''; }
      const d = Weapons.getDef(id);
      if (d.hp_ratio_max !== undefined && !usable && left !== 0) ammo = 'HP<=40%';
      else if (d.min_round !== undefined && g.round_number < d.min_round && left !== 0) ammo = t('รอบ %d+', d.min_round);
      this._set(c.ammo, 'ammo' + i, ammo);
      const cls = 'btn card' + (selected ? ' sel' : '') + (usable ? '' : ' off');
      if (c.card.className !== cls) c.card.className = cls;
    });
    // Team lines with HP bars.
    let html = '';
    for (let team = 0; team < 2; team++) {
      let line = t('%s  เหลือ %d คน', g.teamName(team), g.aliveCount(team));
      if (g.team_boost[team] > 0) line += t('   (+) นัดถัดไปแรงขึ้น %d%%', Math.trunc(g.team_boost[team] * 100));
      const rally = g.powerStage(g.team_rally[team]);
      if (rally === 1) line += t('   ไฟ: เพื่อนดาเมจ +%d%% (รอบ 1/2)', Math.round(Weapons.RALLY_DMG[0] * 100));
      else if (rally === 2) line += t('   ไฟ: ทั้งทีมดาเมจ +%d%% (รอบ 2/2)', Math.round(Weapons.RALLY_DMG[1] * 100));
      const curse = g.powerStage(g.team_curse[team]);
      if (curse > 0) line += t('   โดนน้ำ: ดาเมจ -%d%% (รอบ %d/2)', Math.round(Weapons.CURSE_DMG[curse - 1] * 100), curse);
      if (g.powerStage(g.team_bloom[team]) === 1) line += t('   ไม้: ต้นรอบหน้าฮีลทั้งทีม %d', Weapons.BLOOM_ALL);
      let bars = '';
      for (const v of g.units.filter((x) => x.team === team)) {
        const fill = v.hp / v.MAX_HP;
        bars += `<span class="seg"><span style="width:${(fill * 100).toFixed(0)}%;background:${fill <= 0.4 ? LOW_CSS[team] : TEAM_CSS[team]}"></span></span>`;
      }
      html += `<div class="tline"><span>${escapeHtml(line)}</span>${bars}</div>`;
    }
    if (this._cache.get('teams') !== html) { this._cache.set('teams', html); this.teams.innerHTML = html; }
    this._drawWind();
    this._set(this.windTitle, 'wind', t('ลมสุริยะ %d', Math.round(g.physics.wind.len())));
    if (!g.isOver() && this.bannerTime > 0) {
      this.bannerTime -= delta;
      this.banner.style.opacity = Math.min(1, Math.max(0, this.bannerTime));
    }
    if (this.touchControls) this.touchControls.update();
  }

  // Wind as an arrow relative to where the camera looks (up on the gauge = straight ahead).
  _drawWind() {
    const g = this.game, rig = this.app.rig;
    const cv = this.wind, x = cv.getContext('2d');
    const w = g.physics.wind;
    const fwd = rig.viewHeading(), up = rig.up, right = fwd.cross(up).norm();
    const key = `${w.x.toFixed(2)},${w.z.toFixed(2)},${fwd.x.toFixed(2)},${fwd.z.toFixed(2)},${fwd.y.toFixed(2)}`;
    if (this._windKey === key) return;
    this._windKey = key;
    x.clearRect(0, 0, 128, 128);
    x.fillStyle = 'rgba(0,0,0,0.45)';
    x.beginPath(); x.arc(64, 64, 52, 0, Math.PI * 2); x.fill();
    x.strokeStyle = 'rgba(255,217,128,0.6)'; x.lineWidth = 3;
    x.beginPath(); x.arc(64, 64, 52, 0, Math.PI * 2); x.stroke();
    // Small notch: the camera's forward direction.
    x.fillStyle = 'rgba(255,255,255,0.5)';
    x.beginPath(); x.moveTo(64, 6); x.lineTo(58, 16); x.lineTo(70, 16); x.fill();
    const vx = w.dot(right) / MAX_WIND * 44, vy = -w.dot(fwd) / MAX_WIND * 44;
    const l = Math.hypot(vx, vy);
    if (l > 2) {
      x.strokeStyle = x.fillStyle = 'rgb(255,217,128)'; x.lineWidth = 6;
      x.beginPath(); x.moveTo(64 - vx, 64 - vy); x.lineTo(64 + vx, 64 + vy); x.stroke();
      const nx = vx / l, ny = vy / l, tx = 64 + vx, ty = 64 + vy;
      x.beginPath(); x.moveTo(tx + nx * 12, ty + ny * 12);
      x.lineTo(tx - nx * 10 - ny * 10, ty - ny * 10 + nx * 10); x.lineTo(tx - nx * 10 + ny * 10, ty - ny * 10 - nx * 10); x.fill();
    }
  }

  _updateHint(delta) {
    const g = this.game;
    let ready = 0;
    for (let i = 1; i < Weapons.LIST.length; i++) if (g.weaponAvailable(g.local_team, Weapons.LIST[i])) ready++;
    const show = g.isTurnOf(g.local_team) && !g.autoplay && ready > 0 && g.team_weapon[g.local_team] === 0 && !this.touchControls.pickerOpened;
    this.hint.style.display = show ? '' : 'none';
    this._set(this.hint, 'hint', t('มีอาวุธพิเศษพร้อมใช้ %d แบบ  ·  แตะรูปอาวุธเพื่อเลือก', ready));
    this.hintPulse += delta;
    const glow = 0.5 + 0.5 * Math.sin(this.hintPulse * 5);
    this.current.style.filter = show ? `brightness(${1 + glow * 0.5})` : '';
  }

  _showTip(card, i) {
    const g = this.game;
    const w = Weapons.getDef(g.weaponFor(Weapons.LIST[i], this._panelUnit()));
    this.tip.textContent = this._tooltip(w);
    this.tip.style.display = 'block';
    const r = card.getBoundingClientRect(), lr = this.layer.root.getBoundingClientRect();
    const s = lr.width / this.layer.w;
    const tw = this.tip.offsetWidth, th = this.tip.offsetHeight;
    const x = Math.min(Math.max(8, (r.left - lr.left) / s), this.layer.w - tw - 8);
    this.tip.style.left = x + 'px';
    this.tip.style.top = ((r.top - lr.top) / s - th - 24) + 'px';
  }

  _buffText(u) {
    const parts = [];
    if (u.buffs.teleport) parts.push(t('นัดนี้เป็นกระสุนวาร์ป (เลือกอาวุธไม่ได้)'));
    if (u.buffs.dmg) parts.push(t('ดาเมจ +%d%%', Math.round(u.buffs.dmg * 100)));
    if (u.buffs.double) parts.push(t('ยิงซ้ำ'));
    if (u.buffs.poison) parts.push(t('กระสุนพิษ'));
    if (u.poison_turns > 0) parts.push(t('ติดพิษอีก %d ตา', u.poison_turns));
    if (u.barrier) parts.push(t('บาเรีย'));
    if (u.power_bonus > 0.001) parts.push(t('พลังธาตุ ดาเมจ +%d%%', Math.round(u.power_bonus * 100)));
    else if (u.power_bonus < -0.001) parts.push(t('พลังธาตุ ดาเมจ -%d%%', Math.round(-u.power_bonus * 100)));
    return parts.length ? t('สถานะ: ') + parts.join('  ·  ') : '';
  }

  _tooltip(w) {
    if (w.special) return `${w.name}\n${t(w.desc)}\n${t('ตัวละ 1 ครั้งต่อเกม')}`;
    let friendly;
    if (w.friendly_safe) friendly = t('ไม่โดนพวกเดียวกัน');
    else if (w.heal) friendly = t('ไม่โดนพวกเดียวกัน (ฮีลเพื่อนแทน)');
    else if (w.damage <= 0) friendly = t('ไม่มีดาเมจ แต่พื้นที่ถล่มทำให้พวกเดียวกันร่วงได้');
    else friendly = t('โดนพวกเดียวกันด้วย ระวัง!');
    const uses = w.ammo === undefined ? t('กระสุน ∞') : t('%d ครั้งต่อเกม', w.ammo);
    return `${w.name}\n${t(w.desc)}\n${this._statsText(w)}\n${uses} · ${friendly}`;
  }

  _statsText(w) {
    const parts = [];
    if (w.special) return t('กดแล้วจบตาทันที');
    if (w.element) parts.push(t('ธาตุ%s', t(Weapons.ELEMENT_INFO[w.element].name)));
    else if (w.elemental) {
      const s = this._panelUnit();
      parts.push(s ? t('ธาตุ%s', t(Weapons.ELEMENT_INFO[s.element].name)) : t('ธาตุตามคนยิง'));
    }
    if (w.heal) { parts.push(t('ฮีล %d', w.heal), t('ดาเมจศัตรู %d', w.damage), t('รัศมี %d', w.heal_radius)); }
    else if (w.damage <= 0) { parts.push(t('ไม่มีดาเมจ'), t('หลุมกว้าง %d', w.carve ?? w.radius)); }
    else {
      parts.push(t('ดาเมจ %d', w.damage));
      if (w.direct_bonus) parts.push(t('+%d ถ้าโดนตรง', w.direct_bonus));
      parts.push(t('รัศมีระเบิด %d', w.radius));
    }
    if (w.elev) parts.push(t('มุม %d°-%d°', w.elev.x, w.elev.y));
    if (w.bomblets) parts.push(t('ลูกย่อย %d', w.bomblets));
    if (w.shots) parts.push(t('ยิง %d ครั้ง', w.shots));
    if (w.spread) parts.push(t('%d นัด', w.spread));
    if (w.root_radius) parts.push(t('วงตาข่าย %d', w.root_radius));
    return parts.join('   ');
  }

  _roundStarted(r, first, coin) {
    if (this.touchControls) this.touchControls.pickerOpened = false;
    const who = this.game.teamName(first);
    this.roundText = coin ? t('รอบ %d   ·   สุ่มแล้ว: %s เริ่มก่อน', r, who) : t('รอบ %d   ·   %s เริ่มก่อน (ใช้เวลาน้อยสุด)', r, who);
  }

  _turnStarted(team, u) {
    let text = `${this.game.teamName(team)}  -  ${u.unit_name}`;
    let hold = 1.6;
    if (this.roundText) { text = this.roundText + '\n' + text; this.roundText = ''; hold = 2.8; }
    const ev = this.game.eventText();
    this._set(this.event, 'event', ev ? t('เหตุการณ์: ') + ev : '');
    if (ev && hold > 2) text += '\n' + ev;
    this.banner.textContent = text;
    this.banner.style.color = TEAM_CSS[team];
    this.bannerTime = hold;
  }

  _updateNet() {
    const g = this.game, n = g.net;
    if (!n.connected() && !this.netGone && !g.isOver()) {
      this.netGone = true;
      this.banner.textContent = t('อีกฝ่ายออกจากเกมแล้ว');
      this.banner.style.color = '#fff';
      this.banner.style.opacity = 1;
      this.bannerTime = 9999;
      this.replay.textContent = t('กลับเมนู');
      this.replay.style.display = '';
      if (this.touchControls) this.touchControls.setVisible(false);
    }
    let s = '';
    if (!this.netGone) {
      if (n.desync) s = t('ข้อมูลสองเครื่องไม่ตรงกัน');
      else if (g.net_wait > 0.5) s = t('รอสัญญาณจากอีกเครื่อง...');
    }
    this._set(this.netLabel, 'net', s);
  }

  _gameOver(winner) {
    const g = this.game;
    this.replay.style.display = '';
    this.back.style.display = g.net ? 'none' : '';
    if (this.touchControls) this.touchControls.setVisible(false);
    let text;
    if (winner < 0) text = t('เสมอ!   กด R เพื่อเล่นอีกครั้ง');
    else if (winner === g.local_team) text = t('ชนะแล้ว!   กด R เพื่อเล่นอีกครั้ง');
    else if (g.net) text = t('อีกฝ่ายชนะ');
    else text = t('บอทชนะ   กด R เพื่อเล่นอีกครั้ง');
    if (g.net) this.replay.textContent = t('กลับเมนู');
    if (this.touch || g.net) text = text.split('   ')[0];
    this.banner.textContent = text;
    this.banner.style.color = '#fff';
    this.banner.style.opacity = 1;
  }
}

export const TEAM_CSS = ['rgb(255,209,77)', 'rgb(204,128,255)'];
const LOW_CSS = ['rgb(255,217,102)', 'rgb(230,168,166)'];

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
