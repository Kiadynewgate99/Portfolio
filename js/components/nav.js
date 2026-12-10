import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { toggleTheme } from '../modules/theme.js';

export function Nav() {
  return h('nav', {},
    h('a', { class: 'brand', href: '#top' }, profile.handle.toUpperCase()),
    h('ul', {}, profile.nav.map(([label, href]) => h('li', {}, h('a', { href }, label)))),
    h('button', { class: 'tg', 'aria-label': 'Toggle dark and light theme', onclick: toggleTheme }));
}
