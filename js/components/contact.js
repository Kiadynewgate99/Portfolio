import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';

export function Contact() {
  return h('section', { id: 'contact', class: 'contact' },
    h('p', { class: 'idx num rv' }, '06 /'),
    h('h2', { class: 'rv' }, profile.contactTitle),
    h('a', { class: 'big rv', href: 'mailto:' + profile.email }, profile.email),
    h('p', { class: 'rv', style: 'color:var(--dim)' },
      h('a', { href: profile.github, target: '_blank', rel: 'noopener' }, 'GitHub'),
      ' · ', h('a', { href: 'mailto:' + profile.email }, 'Email'),
      ' · ', h('a', { href: 'tel:' + profile.phone.replace(/\s/g, '') }, profile.phone)));
}

export function Footer() {
  return h('footer', { class: 'mono' }, '© ' + new Date().getFullYear() + ' ' + profile.name);
}
