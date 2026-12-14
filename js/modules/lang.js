import { ui } from '../data/i18n.js';

const KEY = 'chotso-lang';

function detect() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch (e) { /* stockage indisponible */ }
  return (typeof navigator !== 'undefined' && (navigator.language || '').toLowerCase().startsWith('fr')) ? 'fr' : 'en';
}

// État détecté dès le chargement du module : les composants peuvent
// appeler t() avant même initLang().
let current = detect();

export function getLang() { return current; }

// Bundle de chaînes pour la langue courante.
export function t() { return ui[current]; }

function apply() {
  document.documentElement.lang = current;
  const s = ui[current];
  document.title = s.metaTitle;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', s.metaDescription);
}

export function initLang() { apply(); }

export function setLang(lang) {
  current = lang === 'fr' ? 'fr' : 'en';
  try { localStorage.setItem(KEY, current); } catch (e) { /* ignore */ }
  apply();
}
