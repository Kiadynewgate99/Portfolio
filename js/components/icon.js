import { h, svg } from '../utils/dom.js';
import { icons } from '../data/icons.js';

// Retourne le SVG d'une icône techno (ou null si la clé est inconnue).
export function TechIcon(key) {
  const ic = icons[key];
  if (!ic) return null;
  const root = svg('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false', class: 'tic' + (ic.stroke ? ' stroke' : '') });
  if (ic.path) root.append(svg('path', { d: ic.path }));
  else ic.els.forEach(([tag, attrs]) => root.append(svg(tag, attrs)));
  return root;
}

// Pastille « techno » : icône SVG + nom.
export function StackChip(key) {
  const ic = icons[key] || icons.unknown;
  return h('span', { class: 'chip mono' + (ic.stroke ? ' stroke' : '') }, TechIcon(icons[key] ? key : 'unknown'), ic.label);
}
