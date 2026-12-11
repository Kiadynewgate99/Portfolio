import { h } from '../utils/dom.js';
import { levels, stackGroups } from '../data/stack.js';
import { Section } from './section.js';
import { TechIcon } from './icon.js';

// Nom affiché dans les données -> clé d'icône (js/data/icons.js).
// Les notions abstraites (algorithmes, sécurité…) n'ont pas d'icône : point seul.
const ICON_FOR = {
  'C': 'c', 'C++': 'cpp', 'C#': 'csharp', 'Java': 'java', 'JavaScript': 'javascript',
  'TypeScript': 'typescript', 'Python': 'python', 'PHP': 'php', 'Go': 'go', 'Rust': 'rust',
  'HTML5': 'html5', 'CSS3': 'css', 'React': 'react', 'Vue.js': 'vue', 'Angular': 'angular', 'Svelte': 'svelte',
  'Node.js': 'node', 'Express.js': 'express', 'Java EE / Jakarta EE': 'java', 'Spring Boot': 'spring',
  'ASP.NET Core': 'dotnet', 'Django': 'django', 'FastAPI': 'fastapi', 'Laravel': 'laravel',
  'SQL': 'database', 'PostgreSQL': 'postgresql', 'MySQL': 'mysql', 'SQLite': 'sqlite',
  'MongoDB': 'mongodb', 'Redis': 'redis', 'Graph Theory': 'graph',
  'Linux': 'linux', 'Bash': 'gnubash', 'Git': 'git', 'GitHub': 'github',
  'Docker': 'docker', 'CI/CD': 'githubactions'
};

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
  const icon = TechIcon(ICON_FOR[name]);
  // Icône techno (ou point de niveau à défaut) + nom + point de niveau si icône
  // + niveau en texte masqué pour les lecteurs d'écran (le title seul ne suffit pas).
  const kids = [
    icon || h('i', { class: 'dot', 'aria-hidden': 'true' }),
    name,
    ...(icon ? [h('i', { class: 'dot', 'aria-hidden': 'true' })] : []),
    h('span', { class: 'sr-only' }, ' (' + level + ')')
  ];
  return h('span', { class: 'bubble lv-' + level, style: `--n:${n}`, title: level }, kids);
}

export function Stack() {
  let n = 0;
  const wrap = h('div', { class: 'stackwrap', 'data-filter': 'all' });
  wrap.append(Legend(wrap), ...stackGroups.map(([title, items], i) =>
    h('div', { class: 'group rv', style: `--d:${i % 3}` },
      h('h3', { class: 'mono' }, title),
      h('div', { class: 'bubbles' }, items.map(([name, lv]) => Bubble(name, lv, n++))))));
  return Section({ id: 'stack', idx: '03', title: 'Stack & Interests' }, wrap);
}
