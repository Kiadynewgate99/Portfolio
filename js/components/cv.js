import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { t } from '../modules/lang.js';

const LANG_IDS = ['en', 'fr'];

// Champ CV fidèle au modèle (capture du zip) : bloc rouge pleine largeur
// (le fond est sur la section), eyebrow en haut à gauche, titre noir sur
// deux lignes (sans puis serif, en capitales), phrase en capitales,
// un seul bouton noir de téléchargement, carte blanche inclinée en bas
// à droite avec badge « Open PDF ». EN/FR : liens texte à côté du bouton,
// l’aperçu et le lien de téléchargement suivent la langue choisie.
export function Cv() {
  const s = t().cv;
  const img = h('img', {
    class: 'cv-img', src: profile.cvPreview.en, alt: 'CV : ' + s.buttons[0], width: 1700, height: 2200,
    loading: 'lazy', decoding: 'async'
  });
  const card = h('a', {
    class: 'cv-card', href: profile.cv.en, target: '_blank', rel: 'noopener',
    'aria-label': s.openAria
  }, img, h('span', {}, s.openPdf));

  const pill = h('a', {
    class: 'pill mono', href: profile.cv.en, download: profile.cvDownload.en
  }, s.download);

  const langBtns = LANG_IDS.map((id, i) =>
    h('button', {
      class: 'cv-lang mono' + (id === 'en' ? ' on' : ''), type: 'button', 'aria-pressed': String(id === 'en'),
      'aria-label': s.showAria[i],
      onclick: (e) => {
        img.src = profile.cvPreview[id];
        img.alt = 'CV : ' + s.buttons[i];
        card.href = profile.cv[id];
        pill.href = profile.cv[id];
        pill.setAttribute('download', profile.cvDownload[id]);
        img.classList.remove('cv-switch');
        void img.offsetWidth;
        img.classList.add('cv-switch');
        langBtns.forEach((b) => {
          const active = b === e.currentTarget;
          b.setAttribute('aria-pressed', String(active));
          b.classList.toggle('on', active);
        });
      }
    }, s.buttons[i]));

  const [line1, line2] = s.headingLines;
  return h('section', { id: 'cv', class: 'section cv' },
    h('div', {},
      h('p', { class: 'eyebrow' }, '05 / ' + s.eyebrow),
      h('h2', { class: 'h-display rv' }, line1, h('br'), h('span', { class: 'outline-word' }, line2)),
      h('p', { class: 'cv-text' }, s.text),
      h('div', { class: 'cv-actions' },
        pill,
        h('div', { class: 'cv-langs', role: 'group', 'aria-label': s.groupAria }, langBtns))),
    card);
}
