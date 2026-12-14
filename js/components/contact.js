import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { t } from '../modules/lang.js';
import { outlineTitle } from './section.js';

export function Contact() {
  const s = t();
  return h('section', { id: 'contact', class: 'contact' },
    h('p', { class: 'idx num rv' }, '06 /'),
    h('h2', { class: 'rv' }, outlineTitle(s.contact.title)),
    h('a', { class: 'big rv', href: 'mailto:' + profile.email }, profile.email),
    h('p', { class: 'rv', style: 'color:var(--dim)' },
      h('a', { href: profile.github, target: '_blank', rel: 'noopener' }, s.contact.github),
      ' · ', h('a', { href: 'mailto:' + profile.email }, s.contact.email),
      ' · ', h('a', { href: 'tel:' + profile.phone.replace(/\s/g, '') }, profile.phone)));
}

export function Footer() {
  const s = t();
  return h('footer', { class: 'mono' },
    h('div', { class: 'foot-links' },
      h('a', { href: profile.github, target: '_blank', rel: 'noopener' }, s.contact.github),
      h('a', { href: 'mailto:' + profile.email }, s.contact.email),
      h('a', { href: 'tel:' + profile.phone.replace(/\s/g, '') }, profile.phone),
      h('a', { href: '#top' }, s.footer.backTop)),
    '© ' + new Date().getFullYear() + ' ' + profile.name);
}
