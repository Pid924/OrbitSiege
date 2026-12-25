// Title screen: language flags, settings, stage list, online room.
import { FLAT, STAGES, STAGE_ORDER, GUIDE_OPTIONS, AIM_OPTIONS, CHARGE_OPTIONS, BOT_LEVELS, TOUCH_OPTIONS, VERSION, S, saveSettings } from '../settings.js';
import { t, LANGS, lang, setLang } from '../i18n.js';
import { sfx } from '../sfx.js';
import { net, State } from '../net.js';
import { Layer, el, button } from './dom.js';
import { showHowTo, helpSeen } from './howto.js';

// Flag taps in this order switch debug mode on or off: Dutch Thai German Thai, twice.
const DEBUG_CODE = ['nl', 'th', 'de', 'th', 'nl', 'th', 'de', 'th'];
const flagTaps = [];

export class Menu {
  constructor(parent, app) {
    this.app = app;
    this.helpOpen = false;
    this.onlineMode = '';
    this.joinCode = '';
    const L = this.layer = new Layer(parent, 'menu');
    L.root.addEventListener('pointerdown', (e) => e.stopPropagation());
    const label = (text, y, size, cls = '') => {
      const e = el('div', 'lbl ol center ' + cls, text);
      e.style.fontSize = size + 'px';
      return L.add(e, 0, y, 1600, size + 20, 'fullw');
    };
    label('ORBIT SIEGE', 70, 84, 'title');
    label(t('เกมยิงปืนใหญ่ผลัดตาในอวกาศ  ·  ตั้งค่าแล้วเลือกด่านเพื่อเริ่ม') + (FLAT ? '  ·  2.5D' : '  ·  3D'), 185, 22);
    this._flags();
    this.opts = [];
    const opt = (x, cycle) => {
      const b = button('', 'opt', () => { cycle(); saveSettings(); sfx.play('click'); this._refreshOptions(); });
      L.add(b, x, 236, 194, 60, 'mid');
      this.opts.push(b);
      return b;
    };
    opt(299, () => { S.guide = (S.guide + 1) % GUIDE_OPTIONS.length; });
    opt(501, () => { S.aim_speed = (S.aim_speed + 1) % AIM_OPTIONS.length; });
    opt(703, () => { S.charge_speed = (S.charge_speed + 1) % CHARGE_OPTIONS.length; });
    opt(905, () => { S.bot_level = (S.bot_level + 1) % BOT_LEVELS.length; });
    opt(1107, () => { S.touch_ui = (S.touch_ui + 1) % TOUCH_OPTIONS.length; });
    this._refreshOptions();
    L.add(button(t('วิธีเล่น / อาวุธ'), 'mid', () => this._showHelp('@close', '')), 24, 24, 220, 60);
    const sound = button('', '', () => { sfx.setEnabled(!S.sound); saveSettings(); soundText(); });
    const soundText = () => { sound.textContent = t('เสียง: %s', t(S.sound ? 'เปิด' : 'ปิด')); };
    soundText();
    L.add(sound, 1210, 24, 176, 60);
    L.add(button(t('เต็มจอ'), '', () => app.fullscreen()), 1400, 24, 176, 60);
    const sw = button('2D', 'swap2d', () => { location.href = '../'; });
    sw.title = t('เปิดเวอร์ชัน 2D แบบเดิม');
    L.add(sw, 1094, 24, 106, 60);
    STAGE_ORDER.forEach((id, i) => {
      const st = STAGES[id];
      const b = button('', 'stage', () => this._start(id));
      b.append(el('div', 'shead', t('ด่าน %d: %s', i + 1, st.name)), el('div', 'sdesc', t(st.desc)));
      L.add(b, 400, 306 + i * 72, 800, 68);
    });
    if (net && net.available()) {
      this.onlineBtn = L.add(button('', 'online', () => {
        this.onlineMode = '';
        if (net.state !== State.CONNECTED) net.close();
        this._refreshOnline(true);
      }), 24, 312, 350, 162);
      this.offNet = net.onChange(() => this._refreshOnline());
      this._refreshOnline(net.connected() && !net.is_host);
    }
    label(t('แตะ/คลิกด่าน หรือกดเลข 1-%d เพื่อเริ่ม', STAGE_ORDER.length), 744, 16);
    const v = el('div', 'lbl dim', `v${VERSION} (three.js)` + (S.debug ? '  ·  DEBUG' : ''));
    v.style.textAlign = 'right';
    L.add(v, 1080, 860, 500, 24);
  }

  resize(w, h, scale, safe) { this.layer.resize(w, h, scale, safe); }

  destroy() { if (this.offNet) this.offNet(); this.layer.destroy(); }

  _flags() {
    const n = LANGS.length, fw = 72, gap = 8;
    let x = (1600 - n * (fw + gap) + gap) / 2;
    for (const code of LANGS) {
      const b = button('', 'flag' + (code === lang ? ' on' : ''), () => {
        flagTaps.push(code);
        if (flagTaps.length > DEBUG_CODE.length) flagTaps.shift();
        const toggled = flagTaps.join() === DEBUG_CODE.join();
        if (toggled) { S.debug = !S.debug; flagTaps.length = 0; saveSettings(); }
        if (toggled || code !== lang) { setLang(code); this.app.toMenu(); }
      });
      b.title = code.toUpperCase();
      const img = el('img'); img.src = `assets/flags/${code}.png`; img.draggable = false;
      b.appendChild(img);
      this.layer.add(b, x, 18, fw + 8, 56, 'mid');
      x += fw + gap + 8;
    }
  }

  _refreshOptions() {
    const [g, a, c, b, tu] = this.opts;
    g.textContent = t('เส้นนำวิถี: %s ›', t(GUIDE_OPTIONS[S.guide][0]));
    a.textContent = t('หมุนปืน: %s ›', t(AIM_OPTIONS[S.aim_speed][0]));
    c.textContent = t('แถบชาร์จ: %s ›', t(CHARGE_OPTIONS[S.charge_speed][0]));
    b.textContent = t('บอท: %s ›', t(BOT_LEVELS[S.bot_level][0]));
    tu.textContent = t('ปุ่มบนจอ: %s ›', t(TOUCH_OPTIONS[S.touch_ui]));
  }

  onKey(e) {
    if (e.repeat) return;
    if (this.panel && this.panel.style.display !== 'none') {
      if (this.onlineMode === 'join') {
        if (/^Digit[0-9]$|^Numpad[0-9]$/.test(e.code)) this._typeDigit(e.code.slice(-1));
        else if (e.code === 'Backspace') this._typeDigit('del');
        else if (e.code === 'Enter' || e.code === 'NumpadEnter') this._typeDigit('ok');
      }
      return;
    }
    if (this.helpOpen) return;
    const m = /^Digit([1-9])$/.exec(e.code);
    if (m && +m[1] <= STAGE_ORDER.length) this._start(STAGE_ORDER[+m[1] - 1]);
  }

  _start(id) {
    if (this.helpOpen) return;
    sfx.play('click');
    if (net && net.connected()) {
      if (net.is_host) net.startMatch(id); // the guest's phone opens the same match
      return;
    }
    if (!helpSeen()) { this._showHelp(t('เริ่มเกม'), id); return; }
    this.app.startMatch(id);
  }

  _showHelp(buttonText, id) {
    this.helpOpen = true;
    showHowTo(this.layer, buttonText, () => {
      this.helpOpen = false;
      if (id) this.app.startMatch(id);
    });
  }

  // --- Online ---------------------------------------------------------------
  _refreshOnline(show = false) {
    const connected = net.connected();
    if (connected && net.is_host) this.onlineBtn.innerText = t('ออนไลน์: เพื่อนเข้าห้องแล้ว') + '\n' + t('เลือกด่านเพื่อเริ่ม');
    else if (connected) this.onlineBtn.innerText = t('ออนไลน์: เชื่อมต่อแล้ว');
    else this.onlineBtn.innerText = t('เล่นออนไลน์') + '\n' + t('(2 เครื่อง)');
    const wasOpen = this.panel && this.panel.style.display !== 'none';
    if (this.panel) { this.panel.remove(); this.layer.pages.splice(this.layer.pages.indexOf(this.panel), 1); this.panel = null; }
    if (connected && net.is_host) return; // host now picks a stage from the normal list
    if (!(show || wasOpen)) return;
    const pg = this.panel = this.layer.page('online');
    const box = pg.box;
    const lbl = (text, y, size, color) => {
      const e = el('div', 'lbl ol center pre', text);
      e.style.cssText += `position:absolute;left:0;top:${y}px;width:1600px;font-size:${size}px` + (color ? `;color:${color}` : '');
      box.appendChild(e);
      return e;
    };
    const btn = (text, x, y, action, w = 480, h = 96, disabled = false) => {
      const b = button(text, 'big', action);
      b.style.cssText += `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:32px`;
      b.disabled = disabled;
      box.appendChild(b);
      return b;
    };
    lbl(t('เล่นออนไลน์ 2 เครื่อง'), 90, 48);
    const info = lbl('', 190, 28);
    let closeText = t('ปิดหน้านี้');
    switch (net.state) {
      case State.WAITING:
        info.textContent = t('รหัสห้องของคุณ') + '\n' + t('ส่งรหัสนี้ให้เพื่อน แล้วรอเพื่อนเข้าห้อง...');
        lbl(net.room_code, 330, 120, 'rgb(255,217,77)');
        closeText = t('ยกเลิก');
        break;
      case State.CONNECTING:
        info.textContent = t('กำลังเชื่อมต่อห้อง %s ...', net.room_code);
        closeText = t('ยกเลิก');
        break;
      case State.CONNECTED:
        info.textContent = t('เชื่อมต่อแล้ว!') + '\n' + t('รอเจ้าของห้องเลือกด่าน...');
        closeText = t('ออกจากห้อง');
        break;
      default:
        if (net.state === State.CLOSED) info.textContent = t('การเชื่อมต่อหลุดแล้ว');
        else if (net.state === State.FAILED) info.textContent = t(net.error) + (net.error_detail ? ` (${net.error_detail})` : '');
        else info.textContent = t('เล่นกับเพื่อนผ่านอินเทอร์เน็ต ไม่ต้องมีเซิร์ฟเวอร์');
        if (this.onlineMode === 'join') {
          const shown = this.joinCode + '_'.repeat(4 - this.joinCode.length);
          lbl(shown.split('').join(' '), 280, 64);
          ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'].forEach((k, i) => {
            const text = k === 'del' ? t('ลบ') : k === 'ok' ? t('เข้าห้อง') : k;
            btn(text, 565 + (i % 3) * 160, 380 + Math.floor(i / 3) * 96, () => this._typeDigit(k), 150, 86, k === 'ok' && this.joinCode.length < 4);
          });
        } else {
          btn(t('สร้างห้อง'), 560, 360, () => net.hostRoom());
          btn(t('เข้าห้องด้วยรหัส'), 560, 480, () => { this.onlineMode = 'join'; this.joinCode = ''; this._refreshOnline(true); });
        }
    }
    btn(closeText, 560, 770, () => {
      this.onlineMode = '';
      net.close();
      if (this.panel) this.panel.style.display = 'none';
      this._refreshOnline(false);
    }, 480, 86);
  }

  _typeDigit(k) {
    if (k === 'del') this.joinCode = this.joinCode.slice(0, -1);
    else if (k === 'ok') {
      if (this.joinCode.length === 4) { this.onlineMode = ''; net.joinRoom(this.joinCode); return; }
    } else if (this.joinCode.length < 4) this.joinCode += k;
    this._refreshOnline(true);
  }
}
