import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { getLang, t } from '../modules/lang.js';
import { fmt } from '../data/i18n.js';
import { Section } from './section.js';

const API = 'https://api.github.com';
const CONTRIB_API = 'https://github-contributions-api.jogruber.de/v4/';
const username = profile.github.split('/').filter(Boolean).pop();
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_FR = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const isFr = () => getLang() === 'fr';

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) throw new Error('GitHub API ' + res.status);
  return res.json();
}

// Relatif court ("3h ago" / "il y a 3 h"), le <time datetime> garde la date exacte.
function ago(iso) {
  const fr = isFr();
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (!(s >= 0)) return '';
  if (s < 60) return fr ? 'à l’instant' : 'just now';
  const m = Math.floor(s / 60); if (m < 60) return fr ? `il y a ${m} min` : m + 'm ago';
  const hours = Math.floor(m / 60); if (hours < 24) return fr ? `il y a ${hours} h` : hours + 'h ago';
  const d = Math.floor(hours / 24); if (d < 30) return fr ? `il y a ${d} j` : d + 'd ago';
  if (d < 365) return fr ? `il y a ${Math.floor(d / 30)} mois` : Math.floor(d / 30) + 'mo ago';
  const y = Math.floor(d / 365);
  return fr ? `il y a ${y} an${y > 1 ? 's' : ''}` : y + 'y ago';
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Transforme un événement public GitHub en libellé court + phrase lisible (repli si le mur échoue).
function describe(e) {
  const fr = isFr();
  const p = e.payload || {};
  const repo = e.repo && e.repo.name ? e.repo.name : username;
  const repoEl = /^[\w.-]+\/[\w.-]+$/.test(repo)
    ? h('a', { href: 'https://github.com/' + repo, target: '_blank', rel: 'noopener' }, repo)
    : h('span', {}, repo);
  const ref = (p.ref || '').replace('refs/heads/', '');
  const frPart = { opened: 'ouvert', closed: 'fermé', reopened: 'rouvert', created: 'créé', deleted: 'supprimé', updated: 'mis à jour', added: 'ajouté', removed: 'retiré', edited: 'modifié', submitted: 'soumis', published: 'publié', merged: 'fusionné' };
  switch (e.type) {
    case 'PushEvent': {
      const n = p.size || (p.commits || []).length || 0;
      if (fr) return { label: 'Push', lead: (n ? `${n} commit${n > 1 ? 's' : ''} poussé${n > 1 ? 's' : ''}` : 'Push') + (ref ? ` sur ${ref} dans ` : ' dans '), repoEl };
      return { label: 'Push', lead: (n ? n + ' commit' + (n > 1 ? 's' : '') + ' pushed' : 'Pushed') + (ref ? ' to ' + ref + ' on ' : ' on '), repoEl };
    }
    case 'CreateEvent':
      if (p.ref_type === 'repository') return fr ? { label: 'Dépôt', lead: 'Dépôt créé : ', repoEl } : { label: 'Repo', lead: 'Created repository ', repoEl };
      if (p.ref_type === 'tag') return fr ? { label: 'Tag', lead: `Tag ${ref} créé sur `, repoEl } : { label: 'Tag', lead: 'Tag ' + ref + ' created on ', repoEl };
      return fr ? { label: 'Branche', lead: `Branche ${ref} créée sur `, repoEl } : { label: 'Branch', lead: 'Branch ' + ref + ' created on ', repoEl };
    case 'DeleteEvent':
      if (p.ref_type === 'tag') return fr ? { label: 'Tag', lead: `Tag ${ref} supprimé sur `, repoEl } : { label: 'Tag', lead: 'Tag ' + ref + ' deleted on ', repoEl };
      return fr ? { label: 'Branche', lead: `Branche ${ref} supprimée sur `, repoEl } : { label: 'Branch', lead: 'Branch ' + ref + ' deleted on ', repoEl };
    case 'PullRequestEvent': {
      const pr = p.pull_request || {};
      const merged = pr.merged_at || pr.merged;
      if (fr) {
        const part = merged ? 'fusionnée' : ({ opened: 'ouverte', closed: 'fermée', reopened: 'rouverte' }[p.action] || 'mise à jour');
        return { label: 'PR', lead: `PR #${pr.number}${pr.title ? ' “' + pr.title + '”' : ''} ${part} sur `, repoEl };
      }
      const verb = merged ? 'Merged' : cap(p.action || 'updated');
      return { label: 'PR', lead: verb + ' PR #' + pr.number + (pr.title ? ' “' + pr.title + '”' : '') + ' on ', repoEl };
    }
    case 'IssuesEvent': {
      const issue = p.issue || {};
      if (fr) return { label: 'Issue', lead: `Issue #${issue.number} ${frPart[p.action] || 'mis à jour'}${issue.title ? ' “' + issue.title + '”' : ''} sur `, repoEl };
      return { label: 'Issue', lead: cap(p.action || 'updated') + ' issue #' + issue.number + (issue.title ? ' “' + issue.title + '”' : '') + ' on ', repoEl };
    }
    case 'IssueCommentEvent': {
      const issue = p.issue || {};
      return fr
        ? { label: 'Commentaire', lead: `Commentaire sur #${issue.number} dans `, repoEl }
        : { label: 'Comment', lead: 'Commented on #' + issue.number + ' on ', repoEl };
    }
    case 'WatchEvent':
      return fr ? { label: 'Étoile', lead: 'Étoile ajoutée à ', repoEl } : { label: 'Star', lead: 'Starred ', repoEl };
    case 'ForkEvent':
      return fr ? { label: 'Fork', lead: 'Fork créé : ', repoEl } : { label: 'Fork', lead: 'Created fork ', repoEl };
    case 'ReleaseEvent':
      return fr
        ? { label: 'Version', lead: `Version ${((p.release || {}).tag_name || '')} publiée pour `, repoEl }
        : { label: 'Release', lead: 'Published release ' + ((p.release || {}).tag_name || '') + ' of ', repoEl };
    case 'PublicEvent':
      return fr ? { label: 'Dépôt', lead: 'Dépôt rendu public : ', repoEl } : { label: 'Repo', lead: 'Made repository public: ', repoEl };
    case 'MemberEvent':
      return fr
        ? { label: 'Membre', lead: `${cap(frPart[p.action] || p.action || 'ajouté')} comme membre de `, repoEl }
        : { label: 'Member', lead: cap(p.action || 'updated') + ' as member on ', repoEl };
    default:
      return fr ? { label: 'Activité', lead: 'Activité sur ', repoEl } : { label: 'Activity', lead: 'Activity on ', repoEl };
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
    if (m !== prevMonth) { monthLabels.push(h('span', { class: 'gh-month mono', style: `left:${i * 12}px` }, (isFr() ? MONTHS_FR : MONTHS_EN)[m])); prevMonth = m; }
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
          h('div', { class: 'gh-wall', role: 'img', 'aria-label': fmt(t().github.wallLabel, { total: total.toLocaleString(isFr() ? 'fr-FR' : 'en-US'), from: days[0].date, to: days[days.length - 1].date }) }, weekEls))))
  };
}

export function GitHubActivity() {
  const s = t().github;
  const stats = h('p', { class: 'gh-stats mono' });
  const status = h('p', { class: 'gh-status mono', 'aria-live': 'polite' }, s.loading);
  // Squelette en attendant le mur : réserve la hauteur (pas de saut de mise en page).
  const wallSlot = h('div', {}, h('div', { class: 'gh-skeleton', 'aria-hidden': 'true' }));
  const legend = h('div', { class: 'gh-legend mono', hidden: true },
    s.less,
    h('span', { class: 'gh-legend-cells' }, [0, 1, 2, 3, 4].map((n) => h('span', { class: 'gh-cell lvl' + n, 'aria-hidden': 'true' }))),
    s.more);
  const list = h('ul', { class: 'gh-list' });
  const wrap = h('div', { class: 'github-wrap rv' }, stats, status, wallSlot, legend, list);

  async function loadEventsFallback() {
    wallSlot.replaceChildren();
    const eventsRes = await Promise.allSettled([fetchJson(`${API}/users/${username}/events/public?per_page=8`)]);
    const res = eventsRes[0];
    if (res.status !== 'fulfilled' || !Array.isArray(res.value) || !res.value.length) {
      status.textContent = s.error;
      status.append(h('a', { href: profile.github, target: '_blank', rel: 'noopener' }, s.profileLink));
      return;
    }
    status.textContent = s.recent;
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
        fmt(s.publicRepos, { n: u.public_repos }) + ' · ' + u.followers + ' ' + (u.followers === 1 ? s.follower : s.followers) + ' · ' + u.following + ' ' + s.following + ' · ',
        h('a', { href: profile.github, target: '_blank', rel: 'noopener' }, '@' + username + ' ↗'));
    }

    const data = contribRes.status === 'fulfilled' ? contribRes.value : null;
    if (data && Array.isArray(data.contributions) && data.contributions.length) {
      const { total, el } = renderWall(data);
      wallSlot.replaceChildren(el);
      legend.hidden = false;
      status.textContent = fmt(s.contributions, { total: total.toLocaleString(isFr() ? 'fr-FR' : 'en-US') });
    } else {
      await loadEventsFallback();
    }
  })();

  return Section({ id: 'github', idx: '05', title: s.title }, wrap);
}
