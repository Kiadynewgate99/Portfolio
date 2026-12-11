import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { Section } from './section.js';

const API = 'https://api.github.com';
const CONTRIB_API = 'https://github-contributions-api.jogruber.de/v4/';
const username = profile.github.split('/').filter(Boolean).pop();
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) throw new Error('GitHub API ' + res.status);
  return res.json();
}

// "il y a 3 h" — relatif court, le <time datetime> garde la date exacte.
function ago(iso) {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (!(s >= 0)) return '';
  if (s < 60) return 'just now';
  const m = Math.floor(s / 60); if (m < 60) return m + 'm ago';
  const hours = Math.floor(m / 60); if (hours < 24) return hours + 'h ago';
  const d = Math.floor(hours / 24); if (d < 30) return d + 'd ago';
  if (d < 365) return Math.floor(d / 30) + 'mo ago';
  return Math.floor(d / 365) + 'y ago';
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Transforme un événement public GitHub en libellé court + phrase lisible (repli si le mur échoue).
function describe(e) {
  const p = e.payload || {};
  const repo = e.repo && e.repo.name ? e.repo.name : username;
  const repoEl = /^[\w.-]+\/[\w.-]+$/.test(repo)
    ? h('a', { href: 'https://github.com/' + repo, target: '_blank', rel: 'noopener' }, repo)
    : h('span', {}, repo);
  const ref = (p.ref || '').replace('refs/heads/', '');
  switch (e.type) {
    case 'PushEvent': {
      const n = p.size || (p.commits || []).length || 0;
      return { label: 'Push', lead: (n ? n + ' commit' + (n > 1 ? 's' : '') + ' pushed' : 'Pushed') + (ref ? ' to ' + ref + ' on ' : ' on '), repoEl };
    }
    case 'CreateEvent':
      if (p.ref_type === 'repository') return { label: 'Repo', lead: 'Created repository ', repoEl };
      if (p.ref_type === 'tag') return { label: 'Tag', lead: 'Tag ' + ref + ' created on ', repoEl };
      return { label: 'Branch', lead: 'Branch ' + ref + ' created on ', repoEl };
    case 'DeleteEvent':
      if (p.ref_type === 'tag') return { label: 'Tag', lead: 'Tag ' + ref + ' deleted on ', repoEl };
      return { label: 'Branch', lead: 'Branch ' + ref + ' deleted on ', repoEl };
    case 'PullRequestEvent': {
      const pr = p.pull_request || {};
      const merged = pr.merged_at || pr.merged;
      const verb = merged ? 'Merged' : cap(p.action || 'updated');
      return { label: 'PR', lead: verb + ' PR #' + pr.number + (pr.title ? ' “' + pr.title + '”' : '') + ' on ', repoEl };
    }
    case 'IssuesEvent': {
      const issue = p.issue || {};
      return { label: 'Issue', lead: cap(p.action || 'updated') + ' issue #' + issue.number + (issue.title ? ' “' + issue.title + '”' : '') + ' on ', repoEl };
    }
    case 'IssueCommentEvent': {
      const issue = p.issue || {};
      return { label: 'Comment', lead: 'Commented on #' + issue.number + ' on ', repoEl };
    }
    case 'WatchEvent':
      return { label: 'Star', lead: 'Starred ', repoEl };
    case 'ForkEvent':
      return { label: 'Fork', lead: 'Created fork ', repoEl };
    case 'ReleaseEvent':
      return { label: 'Release', lead: 'Published release ' + ((p.release || {}).tag_name || '') + ' of ', repoEl };
    case 'PublicEvent':
      return { label: 'Repo', lead: 'Made repository public: ', repoEl };
    case 'MemberEvent':
      return { label: 'Member', lead: cap(p.action || 'updated') + ' as member on ', repoEl };
    default:
      return { label: 'Activity', lead: 'Activity on ', repoEl };
  }
}

// Rend le mur de contributions : semaines en colonnes (dimanche -> samedi),
// niveaux 0-4 de l'API. Les couleurs viennent des variables CSS du thème
// (.gh-cell.lvl0..4) — le mur suit donc le mode sombre/clair du site.
function renderWall(data) {
  const days = Array.isArray(data.contributions) ? data.contributions : [];
  const total = (data.total && (data.total.lastYear ?? Object.values(data.total)[0])) ?? days.reduce((s, d) => s + (d.count || 0), 0);
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };

  // Découpe en semaines commençant le dimanche (comme GitHub).
  const weeks = [];
  let week = [];
  days.forEach((day, idx) => {
    if (idx > 0 && parse(day.date).getUTCDay() === 0) { weeks.push(week); week = []; }
    week.push(day);
  });
  if (week.length) weeks.push(week);
  // Complète la première semaine si elle ne commence pas un dimanche.
  const pad = parse(days[0].date).getUTCDay();
  if (pad > 0 && weeks.length) weeks[0] = [...Array(pad).fill(null), ...weeks[0]];

  // Étiquettes de mois alignées sur la semaine qui commence le mois.
  const monthLabels = [];
  let prevMonth = -1;
  weeks.forEach((w, i) => {
    const first = w.find(Boolean);
    if (!first) return;
    const m = parse(first.date).getUTCMonth();
    if (m !== prevMonth) { monthLabels.push(h('span', { class: 'gh-month mono', style: `left:${i * 12}px` }, MONTHS[m])); prevMonth = m; }
  });

  const weekEls = weeks.map((w) => h('div', { class: 'gh-week' },
    w.map((d) => d
      ? h('span', { class: 'gh-cell lvl' + Math.min(4, Math.max(0, d.level || 0)), title: `${d.date} — ${d.count} contribution${d.count === 1 ? '' : 's'}`, 'aria-hidden': 'true' })
      : h('span', { class: 'gh-cell empty', 'aria-hidden': 'true' }))));

  const width = weeks.length * 12 - 2;
  return {
    total,
    el: h('div', { class: 'gh-wallbox' },
      h('div', { class: 'gh-scroll' },
        h('div', { class: 'gh-inner' },
          h('div', { class: 'gh-months', style: `width:${width}px` }, monthLabels),
          h('div', { class: 'gh-wall', role: 'img', 'aria-label': `${total.toLocaleString('en-US')} contributions in the last year on GitHub` }, weekEls))))
  };
}

export function GitHubActivity() {
  const stats = h('p', { class: 'gh-stats mono' });
  const status = h('p', { class: 'gh-status mono' }, 'Loading GitHub activity…');
  const wallSlot = h('div', {});
  const legend = h('div', { class: 'gh-legend mono', hidden: true },
    'Less ',
    h('span', { class: 'gh-legend-cells' }, [0, 1, 2, 3, 4].map((n) => h('span', { class: 'gh-cell lvl' + n, 'aria-hidden': 'true' }))),
    ' More');
  const list = h('ul', { class: 'gh-list' });
  const wrap = h('div', { class: 'github-wrap rv' }, stats, status, wallSlot, legend, list);

  async function loadEventsFallback() {
    const eventsRes = await Promise.allSettled([fetchJson(`${API}/users/${username}/events/public?per_page=8`)]);
    const res = eventsRes[0];
    if (res.status !== 'fulfilled' || !Array.isArray(res.value) || !res.value.length) {
      status.textContent = 'GitHub activity could not be loaded right now. ';
      status.append(h('a', { href: profile.github, target: '_blank', rel: 'noopener' }, 'See the profile ↗'));
      return;
    }
    status.textContent = 'Recent public activity';
    list.append(...res.value.map((e) => {
      const { label, lead, repoEl } = describe(e);
      return h('li', { class: 'gh-item' },
        h('span', { class: 'gh-type mono' }, label),
        h('span', { class: 'gh-text' }, lead, repoEl),
        h('time', { class: 'gh-time mono', datetime: e.created_at }, ago(e.created_at)));
    }));
  }

  (async () => {
    const [profileRes, contribRes] = await Promise.allSettled([
      fetchJson(`${API}/users/${username}`),
      fetchJson(`${CONTRIB_API}${username}?y=last`)
    ]);

    if (profileRes.status === 'fulfilled') {
      const u = profileRes.value;
      stats.append(
        u.public_repos + ' public repositories · ' + u.followers + ' follower' + (u.followers === 1 ? '' : 's') + ' · ' + u.following + ' following · ',
        h('a', { href: profile.github, target: '_blank', rel: 'noopener' }, '@' + username + ' ↗'));
    }

    const data = contribRes.status === 'fulfilled' ? contribRes.value : null;
    if (data && Array.isArray(data.contributions) && data.contributions.length) {
      const { total, el } = renderWall(data);
      wallSlot.append(el);
      legend.hidden = false;
      status.textContent = total.toLocaleString('en-US') + ' contributions in the last year';
    } else {
      await loadEventsFallback();
    }
  })();

  return Section({ id: 'github', idx: '05', title: 'GitHub Activity' }, wrap);
}
