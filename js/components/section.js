import { h } from '../utils/dom.js';

// Mot en contour (texte transparent cerclé) dans les titres, façon
// « type design » : un mot du titre reçoit .outline-word, les autres restent pleins.
// outlineIdx = index du mot contouré (défaut : dernier mot).
export function outlineTitle(title, outlineIdx) {
  const words = title.split(/\s+/).filter(Boolean);
  const idx = outlineIdx ?? words.length - 1;
  const kids = [];
  words.forEach((w, i) => {
    if (i) kids.push(' ');
    kids.push(i === idx ? h('span', { class: 'outline-word' }, w) : w);
  });
  return kids;
}

// Section standard : numéro, titre animé, contenu.
export function Section({ id, idx, title, outline, cls = 'section' }, ...children) {
  return h('section', { id, class: cls },
    idx ? h('p', { class: 'idx num rv' }, idx + ' /') : null,
    h('h2', { class: 'rv' }, outlineTitle(title, outline)),
    ...children);
}
