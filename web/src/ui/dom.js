// DOM helpers for the UI. Everything is laid out in a 1600 x 900 space (like the old game);
// the layer is scaled to the screen, and on wider or taller screens each piece keeps its
// distance to the nearest third (left / middle / right, top / middle / bottom).

export const BASE_W = 1600, BASE_H = 900;

export function el(tag, cls = '', text = '') {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

export function button(text, cls, onClick) {
  const b = el('button', 'btn ' + (cls || ''), text);
  b.addEventListener('click', (e) => { e.stopPropagation(); onClick(e); });
  b.addEventListener('pointerdown', (e) => e.stopPropagation());
  return b;
}

// A full-screen layer (HUD, menu, dialogs) that fits its children to the screen.
export class Layer {
  constructor(parent, cls = '') {
    this.root = el('div', 'layer ' + cls);
    parent.appendChild(this.root);
    this.items = [];
    this.w = BASE_W; this.h = BASE_H; this.safe = [0, 0];
  }

  // mode: 'third' (default), 'mid' (moves with the middle), 'fullw' (stretches across).
  add(e, x, y, w, h, mode = 'third', parent = null) {
    (parent || this.root).appendChild(e);
    e.style.position = 'absolute';
    if (w !== null && w !== undefined) e.style.width = w + 'px';
    if (h !== null && h !== undefined) e.style.height = h + 'px';
    const item = { e, x, y, w: w || 0, h: h || 0, mode };
    if (!parent) this.items.push(item);
    else { e.style.left = x + 'px'; e.style.top = y + 'px'; }
    this._place(item);
    return e;
  }

  // A 1600 x 900 box that stays centred (dense pages keep together).
  page(cls = '') {
    const p = el('div', 'page ' + cls);
    const box = el('div', 'pagebox');
    p.appendChild(box);
    this.root.appendChild(p);
    p.box = box;
    this.pages = this.pages || [];
    this.pages.push(p);
    this._placePage(p);
    return p;
  }

  resize(w, h, scale, safe) {
    this.w = w; this.h = h; this.safe = safe;
    this.root.style.width = w + 'px';
    this.root.style.height = h + 'px';
    this.root.style.transform = `scale(${scale})`;
    for (const it of this.items) this._place(it);
    for (const p of this.pages || []) this._placePage(p);
  }

  _placePage(p) {
    p.box.style.left = (this.w - BASE_W) / 2 + 'px';
    p.box.style.top = (this.h - BASE_H) / 2 + 'px';
  }

  _place(it) {
    const ex = this.w - BASE_W, ey = this.h - BASE_H;
    let x = it.x, y = it.y;
    if (it.mode === 'fullw') { x = 0; it.e.style.width = this.w + 'px'; }
    else if (it.mode === 'mid') x += ex / 2;
    else {
      const cx = it.x + it.w / 2;
      if (cx < BASE_W / 3) x += this.safe[0];
      else if (cx > BASE_W * 2 / 3) x += ex - this.safe[1];
      else x += ex / 2;
    }
    const cy = it.y + it.h / 2;
    if (cy > BASE_H * 2 / 3) y += ey;
    else if (cy > BASE_H / 3) y += ey / 2;
    it.e.style.left = x + 'px';
    it.e.style.top = y + 'px';
  }

  destroy() { this.root.remove(); }
}
