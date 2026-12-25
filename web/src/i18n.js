// Tiny translation layer. Code keeps writing Thai text and wraps it in t(); the Thai text is the key
// into the table in strings.js. Unknown text falls back to the Thai original.
import { TABLE } from './strings.js';
import { S, saveSettings } from './settings.js';
import { fmt } from './util.js';

export const LANGS = ['th', 'en', 'de', 'nl', 'ja', 'zh'];
export let lang = '';

export function t(text, ...args) {
  if (lang === '') loadLang();
  const row = TABLE[text];
  let out = text;
  if (lang === 'th') out = row && row.length > 5 ? row[5] : text;
  else if (row) out = row[LANGS.indexOf(lang) - 1];
  return args.length ? fmt(out, ...args) : out;
}

export function loadLang() {
  let saved = S.lang;
  if (!saved && typeof navigator !== 'undefined') {
    const os = (navigator.language || 'en').slice(0, 2).toLowerCase();
    saved = LANGS.includes(os) ? os : 'en';
  }
  lang = LANGS.includes(saved) ? saved : 'en';
  if (typeof document !== 'undefined') document.documentElement.lang = lang;
}

export function setLang(code) {
  S.lang = code;
  saveSettings();
  loadLang();
}

export function isCjk() {
  if (lang === '') loadLang();
  return lang === 'ja' || lang === 'zh';
}
