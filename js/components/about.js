import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { Section } from './section.js';

function Terminal() {
  const { role, focus } = profile.terminal;
  return h('div', { class: 'term mono rv', style: '--d:2' },
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ whoami\n' + profile.handle + '\n',
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ cat profile.json\n' +
    `{ "role": "${role}",\n  "focus": ${JSON.stringify(focus)} }\n`,
    h('b', {}, profile.handle + '@dev'), ':', h('em', {}, '~'), '$ ', h('span', { class: 'cur' }));
}

export function About() {
  const [lead, ...rest] = profile.about;
  return Section({ id: 'about', idx: '01', title: 'About me' },
    h('div', { class: 'about' },
      h('div', { class: 'rv', style: '--d:1' },
        h('p', {}, h('strong', { style: 'color:var(--fg)' }, lead)),
        rest.map((t) => h('p', {}, t))),
      Terminal()));
}
