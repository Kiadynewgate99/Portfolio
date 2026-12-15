import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { t } from '../modules/lang.js';

// Hero fidèle au modèle (zip / Damn Good) : nom géant centré sur deux lignes
// pleines (aucun contour transparent), asset 3D local au milieu, note serif
// à gauche en rouge, méta en haut, rangée du bas « scroll / stage ».
function NameLine(word, offset) {
  return h('span', { class: 'hero-line', 'aria-hidden': 'true' },
    [...word].map((c, i) => h('span', { style: `--i:${offset + i}` }, c)));
}

export function Hero() {
  const s = t();
  const [noteA, noteB] = s.heroNote;
  return h('header', { class: 'hero', id: 'top' },
    h('div', { class: 'meta' },
      h('span', {}, s.heroMetaLeft),
      h('span', {}, s.heroMetaRight)),
    h('h1', { class: 'hero-word', 'aria-label': 'Kiady Franky' },
      NameLine('KIADY', 0), NameLine('FRANKY', 5)),
    h('img', {
      class: 'hero-object', src: profile.heroAsset, alt: '', 'aria-hidden': 'true',
      width: 1080, height: 695, fetchpriority: 'high'
    }),
    h('p', { class: 'hero-note' }, noteA, h('br'), h('em', {}, noteB)),
    h('div', { class: 'bottom' },
      h('span', {}, s.scrollHint),
      h('a', { href: '#contact' },
        h('i', { 'aria-hidden': 'true' }), s.availability + ' ↗')));
}
