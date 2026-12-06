import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';

export function Philosophy() {
  const [a, b] = profile.quote;
  return h('section', { class: 'phil', id: 'way' },
    h('blockquote', { class: 'rv' }, a, h('br'), b));
}
