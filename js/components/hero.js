import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { Nav } from './nav.js';

const lines = (arr) => arr.flatMap((t, i) => (i ? [h('br'), t] : [t]));

export function Hero() {
  const title = h('h1', { class: 'title', id: 'title', 'aria-label': profile.handle },
    [...profile.handle].map((c, i) => h('span', { 'aria-hidden': 'true', style: `--i:${i}` }, c)));

  return h('header', { class: 'hero', id: 'top' },
    Nav(),
    title,
    h('div', { class: 'avatar', id: 'av' }, h('img', { src: profile.avatar, alt: profile.avatarAlt })),
    h('p', { class: 'cap l' }, lines(profile.captionLeft)),
    h('p', { class: 'cap r' }, lines(profile.captionRight)),
    h('div', { class: 'soc' },
      h('a', { href: profile.github, 'aria-label': 'GitHub' }, 'GH'),
      h('a', { href: 'mailto:' + profile.email, 'aria-label': 'Email' }, '@')),
    h('span', { class: 'handle mono' }, profile.githubLabel),
    h('span', { class: 'scroll', 'aria-hidden': 'true' }));
}
