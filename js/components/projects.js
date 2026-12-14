import { h } from '../utils/dom.js';
import { projects } from '../data/projects.js';
import { t } from '../modules/lang.js';
import { fmt } from '../data/i18n.js';
import { Section } from './section.js';
import { StackChip } from './icon.js';

const STEP_KEYS = ['problem', 'approach', 'engineering', 'implementation', 'limitations'];

function CaseStudy(p, i) {
  const s = t().projects;
  // Textes localisés si le bundle en fournit (fr), sinon textes canoniques anglais.
  const loc = s.texts?.[i];
  const desc = loc?.desc || p.desc;
  const caseData = loc?.case || p.case;
  const bodyId = 'case-study-' + (i + 1);
  const openByDefault = i === 0;

  const blocks = caseData ? STEP_KEYS
    .map((key, step) => caseData[key] ? h('div', { class: 'case-block' + (key === 'limitations' ? ' wide' : '') },
      h('h4', {}, [h('span', { class: 'case-step num', 'aria-hidden': 'true' }, String(step + 1).padStart(2, '0')), ' ' + s.steps[step]]),
      h('p', {}, caseData[key])) : null)
    .filter(Boolean) : [];

  const body = h('div', { class: 'case-body', id: bodyId, hidden: openByDefault ? false : true }, blocks);

  const label = h('span', {}, openByDefault ? s.hide : s.read);
  const icon = h('span', { class: 'case-toggle-icon', 'aria-hidden': 'true' }, openByDefault ? '−' : '+');
  const toggle = h('button', {
    class: 'case-toggle mono', type: 'button',
    'aria-expanded': String(openByDefault), 'aria-controls': bodyId,
    onclick: () => {
      const nowOpen = body.hidden;
      body.hidden = !nowOpen;
      toggle.setAttribute('aria-expanded', String(nowOpen));
      label.textContent = nowOpen ? s.hide : s.read;
      icon.textContent = nowOpen ? '−' : '+';
    }
  }, label, icon);

  return h('article', { class: 'case rv', style: `--d:${i % 2}` },
    h('div', { class: 'case-head' },
      h('span', { class: 'num case-num', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
      h('div', { class: 'case-main' },
        h('h3', {}, p.title),
        h('p', { class: 'case-desc' }, desc),
        h('div', { class: 'chips', 'aria-label': fmt(s.stackAria, { title: p.title }) },
          (p.stack.length ? p.stack : ['unknown']).map(StackChip))),
      p.url
        ? h('a', { class: 'case-link mono', href: p.url, target: '_blank', rel: 'noopener' }, s.repository)
        : h('span', { class: 'tag mono' }, s.private)),
    blocks.length ? [toggle, body] : null);
}

export function Projects() {
  return Section({ id: 'projects', idx: '04', title: t().projects.title },
    h('div', { class: 'cases' }, projects.map(CaseStudy)));
}
