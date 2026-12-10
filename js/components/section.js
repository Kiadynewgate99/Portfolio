import { h } from '../utils/dom.js';

// Section standard : numéro, titre animé, contenu.
export function Section({ id, idx, title, cls = '' }, ...children) {
  return h('section', { id, class: cls },
    idx ? h('p', { class: 'idx num rv' }, idx + ' /') : null,
    h('h2', { class: 'rv' }, title),
    ...children);
}
