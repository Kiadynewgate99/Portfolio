import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { Section } from './section.js';

const LANGS = [
  { id: 'en', label: 'English', downloadLabel: 'Download CV — English' },
  { id: 'fr', label: 'Français', downloadLabel: 'Télécharger le CV — Français' }
];

// CV : aperçu en PNG (rendu des PDF LaTeX — s'affiche partout, contrairement
// au PDF en iframe sur mobile) + téléchargement PDF EN/FR.
// Les liens download portent un nom de fichier explicite et pas de target :
// avec target="_blank" le navigateur ouvrait l'aperçu au lieu de télécharger.
// Animations : entrée en cascade (.rv/--d), bascule de langue (cv-switch),
// inclinaison 3D au survol souris (désactivée si reduced-motion).
export function Cv() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img = h('img', {
    class: 'cv-img', src: profile.cvPreview.en, alt: 'CV — English', width: 1700, height: 2200,
    loading: 'lazy', decoding: 'async'
  });
  // Cliquer l'aperçu ouvre le PDF correspondant en pleine taille.
  const open = h('a', {
    class: 'cv-zoom', href: profile.cv.en, target: '_blank', rel: 'noopener',
    'aria-label': 'Open the CV (PDF) full size'
  }, img);

  const buttons = LANGS.map((l) =>
    h('button', {
      class: 'lg mono', type: 'button', 'aria-pressed': String(l.id === 'en'),
      'aria-label': 'Show CV in ' + l.label,
      onclick: (e) => {
        img.src = profile.cvPreview[l.id];
        img.alt = 'CV — ' + l.label;
        open.href = profile.cv[l.id];
        // rejoue l'animation d'entrée de l'image à chaque bascule
        img.classList.remove('cv-switch');
        void img.offsetWidth;
        img.classList.add('cv-switch');
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
      }
    }, l.label));

  const downloads = LANGS.map((l) =>
    h('a', { class: 'cv-link mono', href: profile.cv[l.id], download: profile.cvDownload[l.id] },
      l.downloadLabel + ' ↓'));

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

  return Section({ id: 'cv', idx: '02', title: 'Curriculum Vitae' },
    h('div', { class: 'cv-bar rv', style: '--d:1' },
      h('div', { class: 'cv-langs', role: 'group', 'aria-label': 'CV language' }, buttons),
      h('div', { class: 'cv-downloads' }, downloads)),
    wrap,
    h('p', { class: 'cv-note rv', style: '--d:3' },
      'The CV is generated from LaTeX sources (assets/docs/cv_en.tex · cv_fr.tex) — shown above as a PNG preview and downloadable as PDF in English or French. ',
      'Click the preview to open the full-size PDF.'));
}
