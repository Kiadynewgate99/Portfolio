import { h } from '../utils/dom.js';
import { t } from '../modules/lang.js';

// Déclaration centrale du modèle : première phrase en serif plein, seconde
// en serif italique rouge, petite ligne en dessous.
export function Philosophy() {
  const s = t().philosophy;
  const [a, b] = s.quote;
  return h('section', { class: 'statement', id: 'way' },
    h('p', { class: 'rv' }, a, h('br'), h('em', {}, b)),
    s.note ? h('small', { class: 'rv' }, s.note) : null);
}
