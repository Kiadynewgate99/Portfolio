import { h } from '../utils/dom.js';
import { projects } from '../data/projects.js';
import { profile } from '../data/profile.js';
import { t } from '../modules/lang.js';
import { fmt } from '../data/i18n.js';
import { outlineTitle } from './section.js';
import { StackChip } from './icon.js';

const STEP_KEYS = ['problem', 'approach', 'engineering', 'implementation', 'limitations'];

// Grille de tuiles fidèle au modèle du zip (une tuile rouge large, le reste
// noir/crème : la lime du modèle est remplacée par du crème). Cliquer
// « Open file » ouvre l’étude de cas dans le panneau sous la grille.
function caseBlocks(p, i) {
  const s = t().projects;
  const loc = s.texts?.[i];
  const caseData = loc?.case || p.case;
  if (!caseData) return [];
  return STEP_KEYS
    .map((key, step) => caseData[key] ? h('div', { class: 'case-block' + (key === 'limitations' ? ' wide' : '') },
      h('h4', {}, [h('span', { class: 'case-step num', 'aria-hidden': 'true' }, String(step + 1).padStart(2, '0')), ' ' + s.steps[step]]),
      h('p', {}, caseData[key])) : null)
    .filter(Boolean);
}

export function Projects() {
  const s = t().projects;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const panel = h('div', { class: 'case-panel', hidden: true, tabindex: '-1' });
  const openCase = (p, i) => {
    const loc = s.texts?.[i];
    const closeBtn = h('button', {
      class: 'case-close mono', type: 'button', 'aria-label': s.close,
      onclick: () => { panel.hidden = true; }
    }, s.close + ' ×');
    panel.replaceChildren(
      h('div', { class: 'case-panel-head' },
        h('div', {},
          h('h3', {}, p.title),
          h('div', { class: 'chips', 'aria-label': fmt(s.stackAria, { title: p.title }) },
            (p.stack.length ? p.stack : ['unknown']).map(StackChip))),
        closeBtn),
      h('div', { class: 'case-body' }, caseBlocks(p, i)));
    panel.hidden = false;
    panel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
    closeBtn.focus({ preventScroll: true });
  };

  const tiles = projects.map((p, i) => {
    const loc = s.texts?.[i];
    const desc = loc?.desc || p.desc;
    const kind = s.kinds?.[i] || '';
    const variant = i === 0 ? 'red wide' : i === 3 ? 'cream tall' : i % 2 ? 'cream' : 'black';
    const kids = [
      h('small', {}, String(i + 1).padStart(2, '0') + (kind ? ' / ' + kind : '')),
    ];
    if (i === 0) {
      kids.push(h('img', { class: 'tile-object', src: profile.heroAsset, alt: '', 'aria-hidden': 'true', loading: 'lazy' }));
    }
    kids.push(
      h('h3', { class: i === 2 || i === 5 ? 'serif' : '' }, p.title),
      h('p', {}, desc),
      h('div', { class: 'tile-foot' },
        h('button', {
          class: 'tile-btn mono', type: 'button',
          onclick: () => openCase(p, i)
        }, s.read + ' ↗'),
        p.url
          ? h('a', { class: 'tile-link mono', href: p.url, target: '_blank', rel: 'noopener' }, s.repository)
          : h('span', { class: 'tag mono' }, s.private)));
    return h('article', { class: 'tile ' + variant }, kids);
  });

  return h('section', { id: 'projects', class: 'section board' },
    h('p', { class: 'eyebrow' }, '02 / ' + s.eyebrow),
    h('div', { class: 'board-head' },
      h('h2', { class: 'h-display rv' }, outlineTitle(s.title)),
      h('p', {}, s.boardIntro)),
    h('div', { class: 'grid' }, tiles),
    panel,
    h('div', { class: 'board-foot' },
      h('span', {}, s.foot),
      h('a', { href: profile.github, target: '_blank', rel: 'noopener' }, 'GitHub / Kiadynewgate99 ↗')));
}
