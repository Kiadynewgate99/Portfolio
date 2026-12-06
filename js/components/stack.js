import { h } from '../utils/dom.js';
import { levels, stackGroups } from '../data/stack.js';
import { Section } from './section.js';

function Legend(wrap) {
  const buttons = [{ id: 'all', label: 'All' }, ...levels].map((l) =>
    h('button', {
      class: 'lg mono', type: 'button', 'aria-pressed': String(l.id === 'all'), title: l.hint || 'Show everything',
      onclick: (e) => {
        wrap.dataset.filter = l.id;
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
      }
    }, l.id === 'all' ? l.label : [h('i', { class: 'dot lv-' + l.id, 'aria-hidden': 'true' }), l.label]));
  return h('div', { class: 'legend rv' }, buttons);
}

function Bubble(name, level, n) {
  return h('span', { class: 'bubble lv-' + level, style: `--n:${n}`, title: level },
    h('i', { class: 'dot', 'aria-hidden': 'true' }), name);
}

export function Stack() {
  let n = 0;
  const wrap = h('div', { class: 'stackwrap', 'data-filter': 'all' });
  wrap.append(Legend(wrap), ...stackGroups.map(([title, items], i) =>
    h('div', { class: 'group rv', style: `--d:${i % 3}` },
      h('h3', { class: 'mono' }, title),
      h('div', { class: 'bubbles' }, items.map(([name, lv]) => Bubble(name, lv, n++))))));
  return Section({ id: 'stack', idx: '02', title: 'Stack & Interests' }, wrap);
}
