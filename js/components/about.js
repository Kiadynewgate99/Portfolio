import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { t, getLang } from '../modules/lang.js';
import { Section } from './section.js';

function Terminal(s) {
  return h('div', { class: 'term mono rv', style: '--d:2' },
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ whoami\n' + profile.handle + '\n',
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ cat profile.json\n' +
    `{ "role": "${s.about.terminalRole}",\n  "focus": ${JSON.stringify(s.about.terminalFocus)} }\n`,
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ echo $UNIVERSITY\n' + profile.university + '\n',
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ ', h('span', { class: 'cur' }));
}

export function About() {
  const s = t();
  const [lead, ...rest] = s.about.paragraphs;
  return Section({ id: 'about', idx: '01', title: s.about.title, outline: getLang() === 'fr' ? 1 : 0 },
    h('div', { class: 'about' },
      h('div', { class: 'rv', style: '--d:1' },
        h('p', {}, h('strong', { style: 'color:var(--fg)' }, lead)),
        rest.map((txt) => h('p', {}, txt)),
        h('p', {}, h('a', { class: 'cv-link mono', href: '#cv' }, s.about.cvLink))),
      Terminal(s)),
    h('div', { class: 'edu rv' },
      h('h3', { class: 'edu-heading' }, s.about.eduHeading),
      s.about.education.map((e) => h('div', { class: 'edu-row' },
        h('span', { class: 'edu-period mono' }, e.period),
        h('div', {},
          h('p', { class: 'edu-name' }, e.name),
          h('p', { class: 'edu-points' }, e.points)))),
      h('p', { class: 'edu-note' }, s.about.eduNote),
      h('p', { class: 'edu-meta' },
        s.about.languagesLabel + ' — ' + s.about.languages, h('br'),
        s.about.interestsLabel + ' — ' + s.about.interests)));
}
