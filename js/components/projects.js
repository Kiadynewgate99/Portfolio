import { h } from '../utils/dom.js';
import { projects } from '../data/projects.js';
import { Section } from './section.js';
import { StackChip } from './icon.js';

function Card(p, i) {
  const attrs = { class: 'card rv', style: `--d:${i % 2}` };
  if (p.url) Object.assign(attrs, { href: p.url, target: '_blank', rel: 'noopener' });
  return h(p.url ? 'a' : 'article', attrs,
    h('div', { class: 'top' },
      h('span', { class: 'num' }, String(i + 1).padStart(2, '0')),
      h('span', { class: 'meta mono' },
        h('span', { class: 'tag' }, p.url ? 'Public' : 'Private'),
        p.url ? h('em', { 'aria-hidden': 'true' }, '↗') : null)),
    h('h3', {}, p.title),
    h('p', {}, p.desc),
    h('div', { class: 'stack-label mono' }, 'Stack'),
    h('div', { class: 'chips', 'aria-label': `${p.title} technology stack` },
      (p.stack.length ? p.stack : ['unknown']).map(StackChip)));
}

export function Projects() {
  return Section({ id: 'projects', idx: '03', title: 'Projects' },
    h('div', { class: 'cards' }, projects.map(Card)));
}
