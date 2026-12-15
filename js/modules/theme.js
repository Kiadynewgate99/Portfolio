import { t } from './lang.js';

const KEY = 'chotso-theme';

// Garde le bouton de bascule (.tg) en phase avec le thème appliqué.
function syncToggle() {
  const btn = document.querySelector('.tg');
  if (!btn) return;
  const light = document.documentElement.dataset.theme === 'light';
  btn.setAttribute('aria-pressed', String(light));
  btn.setAttribute('aria-label', light ? t().themeToDark : t().themeToLight);
  btn.classList.toggle('on', !light);
  const label = btn.querySelector('.theme-label');
  if (label) label.textContent = light ? t().themeLight : t().themeDark;
}

export function initTheme() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) document.documentElement.dataset.theme = saved;
    // Sans choix sauvegardé, le script inline du <head> a déjà appliqué
    // prefers-color-scheme : ne pas l'écraser ici.
  } catch (e) { /* stockage indisponible */ }
  syncToggle();
}

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem(KEY, next); } catch (e) { /* ignore */ }
  syncToggle();
}
