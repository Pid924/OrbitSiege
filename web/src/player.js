// Local human input. Turns keys (and held on-screen buttons) into match commands.
//   W/S walk forward/back, A/D (or left/right arrows) turn, up/down arrows raise/lower the barrel,
//   Shift = fine aim, Space held = charge, released = fire, Enter = skip, Q/E/Tab/1-9/0 = weapon.
import * as Weapons from './weapons.js';
import { AIM_OPTIONS, CHARGE_OPTIONS, S } from './settings.js';
import { pressed } from './input.js';
import { V3, clamp, lerp, posmod } from './util.js';
import { FLAT } from './settings.js';

const Z = new V3(0, 0, 1);

export const TURN_MULT = 1.6; // turning is a bit faster than raising the barrel

export class PlayerController {
  constructor() {
    this.game = null;
    this.team = 0;
    this.unit = null;
    this.charging = false;
    this.charge = 0;
    this.touch_walk = 0;
    this.touch_turn = 0;
    this.touch_aim = 0;
    this.touch_fire = false;
    this.touch_fine = false;
    this.pred_facing = null; // online: aim runs ahead of the network on these
    this.pred_pitch = 0;
    this.skip_sent = false;
  }

  setup(game, team) { this.game = game; this.team = team; }

  beginTurn(u) { this.unit = u; this.skip_sent = false; this.charging = false; this.charge = 0; }

  endTurn() { this.unit = null; this.charging = false; this.charge = 0; this.touch_fire = false; }

  cmd(c) { c.team = this.team; this.game.submitCommand(c); }

  physicsTick(delta) {
    const g = this.game, u = this.unit;
    if (u === null || !g.isTurnOf(this.team) || this.skip_sent) return;
    if (FLAT) { this._flatTick(delta); return; }
    let walk = 0;
    if (pressed('KeyW')) walk += 1;
    if (pressed('KeyS')) walk -= 1;
    walk = clamp(walk + this.touch_walk, -1, 1);
    if (walk !== 0 && !this.charging) this.cmd({ type: 'walk', dir: walk });

    let turn = 0, aim = 0;
    if (pressed('KeyA', 'ArrowLeft')) turn -= 1;
    if (pressed('KeyD', 'ArrowRight')) turn += 1;
    if (pressed('ArrowUp')) aim += 1;
    if (pressed('ArrowDown')) aim -= 1;
    turn = clamp(turn + this.touch_turn, -1, 1);
    aim = clamp(aim + this.touch_aim, -1, 1);
    if ((turn === 0 && aim === 0) || g.net === null || !this.pred_facing) {
      this.pred_facing = u.facing;
      this.pred_pitch = u.pitch;
    }
    if (turn !== 0 || aim !== 0) {
      let speed = AIM_OPTIONS[S.aim_speed][1];
      if (pressed('ShiftLeft', 'ShiftRight') || this.touch_fine) speed *= 0.25;
      if (this.charging) speed *= lerp(1, 0.25, this.charge); // fine-tune while the bar fills
      const c = { type: 'aim' };
      if (turn !== 0) {
        this.pred_facing = this.pred_facing.rotatedAround(u.up, -turn * speed * TURN_MULT * delta).onPlane(u.up, u.facing);
        c.facing = this.pred_facing.arr();
      }
      if (aim !== 0) {
        this.pred_pitch = g.clampPitch(this.pred_pitch + aim * speed * delta * 180 / Math.PI);
        c.pitch = this.pred_pitch;
      }
      this.cmd(c);
    }

    if (pressed('Space') || this.touch_fire) {
      this.charging = true;
      this.charge = Math.min(1, this.charge + delta / CHARGE_OPTIONS[S.charge_speed][1]);
      this.cmd({ type: 'charge', value: this.charge });
    } else if (this.charging) {
      this.charging = false;
      // Online the shot uses the barrel as it is when the command lands (after our aim commands).
      this.cmd({ type: 'fire', facing: u.facing.arr(), pitch: u.pitch, power: this.charge, current: g.net !== null });
    }
  }

  // 2.5D, like the 2D game: A/D (or left/right) walk and turn that way, W/S (or up/down) raise the barrel.
  _flatTick(delta) {
    const g = this.game, u = this.unit;
    let side = 0, aim = 0;
    if (pressed('KeyA', 'ArrowLeft')) side -= 1;
    if (pressed('KeyD', 'ArrowRight')) side += 1;
    if (pressed('KeyW', 'ArrowUp')) aim += 1;
    if (pressed('KeyS', 'ArrowDown')) aim -= 1;
    side = clamp(side + this.touch_walk, -1, 1);
    aim = clamp(aim + this.touch_aim, -1, 1);
    if (aim === 0 || g.net === null) this.pred_pitch = u.pitch;
    if (side !== 0 && !this.charging) {
      const want = u.up.cross(Z).norm().mul(side); // screen right is +x on the ground
      if (want.dot(u.facing) < 0.5) this.cmd({ type: 'aim', facing: want.arr() });
      this.cmd({ type: 'walk', dir: 1 });
    }
    if (aim !== 0) {
      let speed = AIM_OPTIONS[S.aim_speed][1];
      if (pressed('ShiftLeft', 'ShiftRight') || this.touch_fine) speed *= 0.25;
      if (this.charging) speed *= lerp(1, 0.25, this.charge);
      this.pred_pitch = g.clampPitch(this.pred_pitch + aim * speed * delta * 180 / Math.PI);
      this.cmd({ type: 'aim', pitch: this.pred_pitch });
    }
    if (pressed('Space') || this.touch_fire) {
      this.charging = true;
      this.charge = Math.min(1, this.charge + delta / CHARGE_OPTIONS[S.charge_speed][1]);
      this.cmd({ type: 'charge', value: this.charge });
    } else if (this.charging) {
      this.charging = false;
      this.cmd({ type: 'fire', facing: u.facing.arr(), pitch: u.pitch, power: this.charge, current: g.net !== null });
    }
  }

  onKey(e) {
    const g = this.game;
    if (this.unit === null || !g.isTurnOf(this.team)) return false;
    if (e.code === 'Enter' || e.code === 'NumpadEnter') { this.skipTurn(); return true; }
    let step = 0, index = g.team_weapon[this.team];
    if (e.code === 'KeyQ') step = -1;
    else if (e.code === 'KeyE' || e.code === 'Tab') step = 1;
    else {
      const m = /^(Digit|Numpad)(\d)$/.exec(e.code);
      if (!m) return false;
      const d = Number(m[2]);
      const n = d === 0 ? 9 : d - 1;
      if (n >= Weapons.LIST.length) return false;
      index = n;
    }
    this.cycleWeapon(step, index);
    return true;
  }

  cycleWeapon(step, index = -1) {
    const g = this.game;
    if (this.unit === null || !g.isTurnOf(this.team)) return;
    if (step !== 0) index = g.team_weapon[this.team] + step;
    for (let i = 0; i < Weapons.LIST.length; i++) {
      const id = Weapons.LIST[posmod(index, Weapons.LIST.length)];
      if (step === 0 || (id !== 'special' && g.weaponAvailable(this.team, id))) break;
      index += step;
    }
    this.cmd({ type: 'weapon', index });
  }

  skipTurn() {
    const g = this.game;
    if (this.unit === null || !g.isTurnOf(this.team) || this.skip_sent) return;
    this.skip_sent = true;
    this.charging = false;
    this.charge = 0;
    this.touch_fire = false;
    this.cmd({ type: 'skip' });
  }
}
