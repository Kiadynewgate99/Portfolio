const KEY = 'chotso-theme';

export function initTheme() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) document.documentElement.dataset.theme = saved;
  } catch (e) { /* stockage indisponible */ }
}

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem(KEY, next); } catch (e) { /* ignore */ }
}
