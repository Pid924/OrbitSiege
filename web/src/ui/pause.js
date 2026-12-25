// Pause screen. Pausing stops the whole match (turn timer, physics, bots). Online the match
// cannot stop (the other phone keeps playing), so there it is only a menu.
import { t } from '../i18n.js';
import { el, button } from './dom.js';

export class PauseMenu {
  constructor(layer, app, game) {
    this.app = app;
    this.game = game;
    const pg = this.page = layer.page('pause');
    pg.style.display = 'none';
    pg.addEventListener('pointerdown', (e) => e.stopPropagation());
    const title = el('div', 'lbl ol center', game.net ? t('เกมออนไลน์ไม่หยุดระหว่างเปิดเมนู') : t('หยุดเกมชั่วคราว'));
    title.style.cssText += 'position:absolute;left:0;top:280px;width:1600px;font-size:52px';
    pg.box.appendChild(title);
    const b1 = button(t('เล่นต่อ'), 'huge', () => this.setPaused(false));
    const b2 = button(t('กลับเมนู'), 'huge', () => { this.setPaused(false); app.toMenu(); });
    b1.style.cssText += 'position:absolute;left:560px;top:400px;width:480px;height:96px';
    b2.style.cssText += 'position:absolute;left:560px;top:520px;width:480px;height:96px';
    pg.box.append(b1, b2);
    this.visible = false;
  }

  setPaused(on) {
    if (on && this.game.isOver()) return;
    this.visible = on;
    this.page.style.display = on ? '' : 'none';
    if (!this.game.net) this.app.paused = on;
  }

  toggle() { this.setPaused(!this.visible); }
}
