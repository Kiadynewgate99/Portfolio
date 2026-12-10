import { h, svg } from '../utils/dom.js';
import { icons } from '../data/icons.js';

// Pastille « techno » : icône SVG + nom.
export function StackChip(key) {
  const ic = icons[key] || icons.unknown;
  const root = svg('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' });
  if (ic.path) root.append(svg('path', { d: ic.path }));
  else ic.els.forEach(([tag, attrs]) => root.append(svg(tag, attrs)));
  return h('span', { class: 'chip mono' + (ic.stroke ? ' stroke' : '') }, root, ic.label);
}
