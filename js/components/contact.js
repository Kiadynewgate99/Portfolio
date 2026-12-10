import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';

export function Contact() {
  return h('section', { id: 'contact', class: 'contact' },
    h('p', { class: 'idx num rv' }, '04 /'),
    h('h2', { class: 'rv' }, profile.contactTitle),
    h('a', { class: 'big rv', href: 'mailto:' + profile.email }, profile.email),
    h('p', { class: 'rv', style: 'color:var(--dim)' },
      h('a', { href: profile.github, target: '_blank', rel: 'noopener' }, 'GitHub'),
      ' · ', h('a', { href: 'mailto:' + profile.email }, 'Email')));
}

export function Footer() {
  return h('footer', { class: 'mono' }, '© 2026 ' + profile.handle);
}
