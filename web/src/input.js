// Keyboard state by physical key (event.code), plus one-shot key listeners.
export const keys = new Set();
const handlers = new Set();

export function onKey(fn) { handlers.add(fn); return () => handlers.delete(fn); }

export function initInput() {
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Tab' || e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
    const fresh = !keys.has(e.code);
    keys.add(e.code);
    if (!fresh || e.repeat) return;
    for (const fn of [...handlers]) if (fn(e) === true) break;
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => keys.clear());
}

export const pressed = (...codes) => codes.some((c) => keys.has(c));
