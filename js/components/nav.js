import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { toggleTheme } from '../modules/theme.js';

export function Nav() {
  // Le thème est déjà appliqué (script inline du <head> + initTheme)
  // avant la création de la nav : l'état initial du bouton est donc juste.
  const light = document.documentElement.dataset.theme === 'light';

  const menu = h('ul', { id: 'nav-menu' },
    profile.nav.map(([label, href]) => h('li', {},
      h('a', { href, onclick: () => setOpen(false) }, label))));

  const burger = h('button', {
    class: 'burger', type: 'button',
    'aria-label': 'Open menu', 'aria-expanded': 'false', 'aria-controls': 'nav-menu',
    onclick: () => setOpen(!menu.classList.contains('open'))
  }, h('span', { class: 'bar', 'aria-hidden': 'true' }),
     h('span', { class: 'bar', 'aria-hidden': 'true' }),
     h('span', { class: 'bar', 'aria-hidden': 'true' }));

  function setOpen(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { setOpen(false); burger.focus(); }
  });

  return h('nav', {},
    h('a', { class: 'brand', href: '#top' }, profile.handle.toUpperCase()),
    menu,
    burger,
    h('button', {
      class: 'tg', type: 'button',
      'aria-pressed': String(light),
      'aria-label': light ? 'Switch to dark theme' : 'Switch to light theme',
      onclick: toggleTheme
    }));
}
