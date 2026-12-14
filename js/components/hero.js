import { h, svg } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { t } from '../modules/lang.js';
import { TechIcon } from './icon.js';

const lines = (arr) => arr.flatMap((txt, i) => (i ? [h('br'), txt] : [txt]));

const mailIcon = svg('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' },
  svg('rect', { x: '3', y: '5', width: '18', height: '14', rx: '2', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8' }),
  svg('path', { d: 'M3.5 7l8.5 6 8.5-6', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));

export function Hero() {
  const s = t();
  // Type design mixte : « CHOT » en capitales Anton, « so » en serif italique
  // minuscule surdimensionnée (même geste que la marque dans la nav).
  const handle = profile.handle;
  const title = h('h1', { class: 'title', id: 'title', 'aria-label': handle },
    [...handle].map((c, i) => h('span', {
      'aria-hidden': 'true', style: `--i:${i}`,
      ...(i >= handle.length - 2 ? { class: 'serif-char' } : {})
    }, c)));

  // Flux vertical propre : badge, titre, portrait, captions, pied du hero.
  // Aucun texte n'est plus superposé au portrait.
  // La nav est fixe et rendue par main.js (hors du header) pour rester visible au scroll.
  return h('header', { class: 'hero', id: 'top' },
    h('a', { class: 'status mono', href: '#contact' },
      h('span', { class: 'status-dot', 'aria-hidden': 'true' }), s.availability),
    title,
    h('div', { class: 'avatar', id: 'av' },
      h('picture', {},
        h('source', { srcset: profile.avatarWebp.join(', '), sizes: '(max-width: 600px) 88vw, 520px', type: 'image/webp' }),
        h('img', { src: profile.avatar, alt: s.avatarAlt, width: 780, height: 412, fetchpriority: 'high' }))),
    h('div', { class: 'hero-meta' },
      h('p', { class: 'cap l' }, lines(s.captionsLeft)),
      h('p', { class: 'cap r' }, lines(s.captionsRight))),
    h('div', { class: 'hero-foot' },
      h('div', { class: 'soc' },
        h('a', { href: profile.github, 'aria-label': 'GitHub' }, TechIcon('github')),
        h('a', { href: 'mailto:' + profile.email, 'aria-label': s.emailAria }, mailIcon)),
      h('span', { class: 'scroll', 'aria-hidden': 'true' }),
      h('span', { class: 'handle mono' }, profile.githubLabel)));
}
