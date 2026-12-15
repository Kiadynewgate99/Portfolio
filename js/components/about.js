import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { t, getLang } from '../modules/lang.js';
import { outlineTitle } from './section.js';

function Terminal(s) {
  return h('div', { class: 'term mono rv', style: '--d:2' },
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ whoami\n' + profile.handle + '\n',
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ cat profile.json\n' +
    `{ "role": "${s.about.terminalRole}",\n  "focus": ${JSON.stringify(s.about.terminalFocus)} }\n`,
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ echo $UNIVERSITY\n' + profile.university + '\n',
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ ', h('span', { class: 'cur' }));
}

// À propos fidèle au modèle : visuel à gauche (portrait plein et solide,
// sans aucun fondu), grand titre et texte à droite, statistiques, puis
// terminal, parcours, langues et centres d'intérêt en dessous.
export function About() {
  const s = t();
  const [lead, ...rest] = s.about.paragraphs;
  return h('section', { id: 'about', class: 'section about-sec' },
    h('p', { class: 'eyebrow' }, '01 / ' + s.about.eyebrow),
    h('div', { class: 'about-grid' },
      h('figure', { class: 'about-art' },
        h('picture', {},
          h('source', { srcset: profile.avatarWebp.join(', '), sizes: '(max-width: 800px) 88vw, 640px', type: 'image/webp' }),
          h('img', { src: profile.avatar, alt: s.avatarAlt, width: 843, height: 1264, loading: 'lazy', decoding: 'async' })),
        h('small', {}, 'STUDENT / BUILDER / OBSERVER')),
      h('div', {},
        h('h2', { class: 'h-display rv' }, outlineTitle(s.about.title, getLang() === 'fr' ? 1 : 0)),
        h('p', { class: 'lead' }, lead),
        rest.map((txt) => h('p', {}, txt)),
        h('p', {}, h('a', { class: 'pill mono', href: '#cv' }, s.about.cvLink)),
        h('div', { class: 'stats' },
          (s.about.stats || []).map(([value, label]) =>
            h('span', {}, h('b', {}, value), label))))),
    h('div', { class: 'about-lower' },
      Terminal(s),
      h('div', { class: 'edu rv' },
        h('h3', { class: 'edu-heading' }, s.about.eduHeading),
        s.about.education.map((e) => h('div', { class: 'edu-row' },
          h('span', { class: 'edu-period mono' }, e.period),
          h('div', {},
            h('p', { class: 'edu-name' }, e.name),
            h('p', { class: 'edu-points' }, e.points)))),
        h('p', { class: 'edu-note' }, s.about.eduNote),
        h('p', { class: 'edu-meta' },
          s.about.languagesLabel + ' : ' + s.about.languages, h('br'),
          s.about.interestsLabel + ' : ' + s.about.interests))));
}
