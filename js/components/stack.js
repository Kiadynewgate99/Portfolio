import { h } from '../utils/dom.js';
import { levels, stackGroups } from '../data/stack.js';
import { t } from '../modules/lang.js';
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
  const st = t().stack;
  const all = stackGroups.flatMap(([, items]) => items);
  const countFor = (id) => all.filter(([, lv]) => lv === id).length;
  const buttons = [{ id: 'all', label: st.all }, ...levels.map((l) => ({ id: l.id, label: st.levels[l.id].label }))].map((l) => {
    const n = l.id === 'all' ? all.length : countFor(l.id);
    const label = l.id === 'all' ? `${l.label} (${n})`
      : [h('i', { class: 'dot lv-' + l.id, 'aria-hidden': 'true' }), `${l.label} (${n})`];
    return h('button', {
      class: 'lg mono', type: 'button', 'aria-pressed': String(l.id === 'all'),
      onclick: (e) => {
        wrap.dataset.filter = l.id;
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
        // Masque aussi les groupes devenus vides (les bulles sont masquées en CSS).
        wrap.querySelectorAll('.group').forEach((g) => {
          const show = l.id === 'all'
            || [...g.querySelectorAll('.bubble')].some((b) => b.classList.contains('lv-' + l.id));
          g.style.display = show ? '' : 'none';
        });
      }
    }, label);
  });
  // Définitions des niveaux en texte visible (pas seulement en title).
  const defs = levels.map((l) => `${st.levels[l.id].label}: ${st.levels[l.id].hint}`).join(': ');
  return h('div', {},
    h('div', { class: 'legend rv' }, buttons),
    h('p', { class: 'stack-defs rv' }, defs));
}

function Bubble(name, level) {
  const st = t().stack;
  const icon = TechIcon(ICON_FOR[name]);
  const levelLabel = st.levels[level].label;
  // Icône techno (ou point de niveau à défaut) + nom (localisé si traduit)
  // + point de niveau si icône + niveau en texte masqué pour les lecteurs d'écran.
  const kids = [
    icon || h('i', { class: 'dot', 'aria-hidden': 'true' }),
    st.names[name] || name,
    ...(icon ? [h('i', { class: 'dot', 'aria-hidden': 'true' })] : []),
    h('span', { class: 'sr-only' }, ' (' + levelLabel + ')')
  ];
  return h('span', { class: 'bubble lv-' + level, title: levelLabel }, kids);
}

export function Stack() {
  const st = t().stack;
  const wrap = h('div', { class: 'stackwrap', 'data-filter': 'all' });
  wrap.append(Legend(wrap), ...stackGroups.map(([title, items], i) =>
    h('div', { class: 'group rv', style: `--d:${i % 3}` },
      h('h3', { class: 'mono' }, st.groups[i] || title),
      h('div', { class: 'bubbles' }, items.map(([name, lv]) => Bubble(name, lv))))));
  const interests = h('p', { class: 'stack-interests rv' },
    t().about.interestsLabel + ' : ' + t().about.interests);
  return Section({ id: 'stack', idx: '03', title: st.title }, wrap, interests);
}
