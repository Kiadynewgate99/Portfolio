import { h } from '../utils/dom.js';
import { projects } from '../data/projects.js';
import { Section } from './section.js';
import { StackChip } from './icon.js';

const STEPS = [
  ['problem', 'The Problem'],
  ['approach', 'The Approach'],
  ['engineering', 'Engineering'],
  ['implementation', 'Implementation'],
  ['limitations', 'Limitations']
];

function CaseStudy(p, i) {
  const bodyId = 'case-study-' + (i + 1);
  const openByDefault = i === 0;

  const blocks = p.case ? STEPS
    .map(([key, label], step) => p.case[key] ? h('div', { class: 'case-block' + (key === 'limitations' ? ' wide' : '') },
      h('h4', {}, [h('span', { class: 'case-step num', 'aria-hidden': 'true' }, String(step + 1).padStart(2, '0')), ' ' + label]),
      h('p', {}, p.case[key])) : null)
    .filter(Boolean) : [];

  const body = h('div', { class: 'case-body', id: bodyId, hidden: openByDefault ? false : true }, blocks);

  const label = h('span', {}, openByDefault ? 'Hide case study' : 'Read case study');
  const icon = h('span', { class: 'case-toggle-icon', 'aria-hidden': 'true' }, openByDefault ? '−' : '+');
  const toggle = h('button', {
    class: 'case-toggle mono', type: 'button',
    'aria-expanded': String(openByDefault), 'aria-controls': bodyId,
    onclick: () => {
      const nowOpen = body.hidden;
      body.hidden = !nowOpen;
      toggle.setAttribute('aria-expanded', String(nowOpen));
      label.textContent = nowOpen ? 'Hide case study' : 'Read case study';
      icon.textContent = nowOpen ? '−' : '+';
    }
  }, label, icon);

  return h('article', { class: 'case rv', style: `--d:${i % 2}` },
    h('div', { class: 'case-head' },
      h('span', { class: 'num case-num', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
      h('div', { class: 'case-main' },
        h('h3', {}, p.title),
        h('p', { class: 'case-desc' }, p.desc),
        h('div', { class: 'chips', 'aria-label': `${p.title} technology stack` },
          (p.stack.length ? p.stack : ['unknown']).map(StackChip))),
      p.url
        ? h('a', { class: 'case-link mono', href: p.url, target: '_blank', rel: 'noopener' }, 'Repository ↗')
        : h('span', { class: 'tag mono' }, 'Private')),
    blocks.length ? [toggle, body] : null);
}

export function Projects() {
  return Section({ id: 'projects', idx: '04', title: 'Projects' },
    h('div', { class: 'cases' }, projects.map(CaseStudy)));
}
