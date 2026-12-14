import { h } from '../utils/dom.js';
import { t } from '../modules/lang.js';

export function Philosophy() {
  const [a, b] = t().philosophy.quote;
  // Deuxième phrase en serif italique minuscule : contraste typographique
  // avec la première, en capitales Anton (type design façon Damn Good Brands).
  return h('section', { class: 'phil', id: 'way' },
    h('blockquote', { class: 'rv' }, a, h('br'), h('span', { class: 'phil-serif' }, b)));
}
