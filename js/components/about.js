import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { Section } from './section.js';

function Terminal() {
  const { role, focus } = profile.terminal;
  return h('div', { class: 'term mono rv', style: '--d:2' },
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ whoami\n' + profile.handle + '\n',
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ cat profile.json\n' +
    `{ "role": "${role}",\n  "focus": ${JSON.stringify(focus)} }\n`,
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ echo $UNIVERSITY\n' + profile.university + '\n',
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ ', h('span', { class: 'cur' }));
}

export function About() {
  const [lead, ...rest] = profile.about;
  return Section({ id: 'about', idx: '01', title: 'About me' },
    h('div', { class: 'about' },
      h('div', { class: 'rv', style: '--d:1' },
        h('p', {}, h('strong', { style: 'color:var(--fg)' }, lead)),
        rest.map((t) => h('p', {}, t)),
        h('p', {}, h('a', { class: 'cv-link mono', href: '#cv' }, 'View my CV — EN / FR ↓'))),
      Terminal()),
    h('div', { class: 'edu rv' },
      h('h3', { class: 'edu-heading' }, 'Academic path'),
      profile.education.map((e) => h('div', { class: 'edu-row' },
        h('span', { class: 'edu-period mono' }, e.period),
        h('div', {},
          h('p', { class: 'edu-name' }, e.name),
          h('p', { class: 'edu-points' }, e.points)))),
      h('p', { class: 'edu-note' },
        'Experience so far: the iDent project submitted to the Neural Spring Hackathon (result to be confirmed), and peer support — helping classmates through their Year 1 coursework. No professional experience yet: I prefer to say it clearly and let the work speak.'),
      h('p', { class: 'edu-meta' },
        'Languages — ' + profile.languages, h('br'), 'Interests — ' + profile.interests)));
}
