import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { t } from '../modules/lang.js';
import { Section } from './section.js';

const LANG_IDS = ['en', 'fr'];

// CV : aperçu en PNG (rendu des PDF LaTeX — s'affiche partout, contrairement
// au PDF en iframe sur mobile) + téléchargement PDF EN/FR.
// Les liens download portent un nom de fichier explicite et pas de target :
// avec target="_blank" le navigateur ouvrait l'aperçu au lieu de télécharger.
// Animations : entrée en cascade (.rv/--d), bascule de langue (cv-switch),
// inclinaison 3D au survol souris (désactivée si reduced-motion).
export function Cv() {
  const s = t().cv;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img = h('img', {
    class: 'cv-img', src: profile.cvPreview.en, alt: 'CV — ' + s.buttons[0], width: 1700, height: 2200,
    loading: 'lazy', decoding: 'async'
  });
  // Cliquer l'aperçu ouvre le PDF correspondant en pleine taille.
  const open = h('a', {
    class: 'cv-zoom', href: profile.cv.en, target: '_blank', rel: 'noopener',
    'aria-label': s.openAria
  }, img);

  const buttons = LANG_IDS.map((id, i) =>
    h('button', {
      class: 'lg mono', type: 'button', 'aria-pressed': String(id === 'en'),
      'aria-label': s.showAria[i],
      onclick: (e) => {
        img.src = profile.cvPreview[id];
        img.alt = 'CV — ' + s.buttons[i];
        open.href = profile.cv[id];
        // rejoue l'animation d'entrée de l'image à chaque bascule
        img.classList.remove('cv-switch');
        void img.offsetWidth;
        img.classList.add('cv-switch');
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
      }
    }, s.buttons[i]));

  const downloads = LANG_IDS.map((id, i) =>
    h('a', { class: 'cv-link mono', href: profile.cv[id], download: profile.cvDownload[id] },
      s.downloads[i] + ' ↓'));

  const wrap = h('div', { class: 'cv-framewrap rv', style: '--d:2' }, open);
  if (!reduced) {
    wrap.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = wrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      open.style.transform = `rotateX(${(-y * 2.5).toFixed(2)}deg) rotateY(${(x * 2.5).toFixed(2)}deg) scale(1.01)`;
    });
    wrap.addEventListener('pointerleave', () => { open.style.transform = ''; });
  }

  return Section({ id: 'cv', idx: '02', title: s.title },
    h('div', { class: 'cv-bar rv', style: '--d:1' },
      h('div', { class: 'cv-langs', role: 'group', 'aria-label': s.groupAria }, buttons),
      h('div', { class: 'cv-downloads' }, downloads)),
    wrap,
    h('p', { class: 'cv-note rv', style: '--d:3' }, s.note));
}
