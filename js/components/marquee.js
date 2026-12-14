import { h } from '../utils/dom.js';
import { t } from '../modules/lang.js';

export function Marquee() {
  const items = [...t().marquee, ...t().marquee];
  // Un mot sur trois en serif italique minuscule : rupture typographique
  // dans la ligne de capitales (type design façon Damn Good Brands).
  const kids = [];
  items.forEach((word, i) => {
    kids.push(i % 3 === 2 ? h('span', { class: 'marq-serif' }, word) : word, h('b', {}, '/'));
  });
  return h('div', { class: 'marq', 'aria-hidden': 'true' }, h('div', {}, kids));
}
