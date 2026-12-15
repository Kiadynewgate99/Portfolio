// Données structurelles (inchangées entre les langues).
// Tous les textes affichés vivent dans js/data/i18n.js (EN/FR).
export const profile = {
  name: 'RAKOTOMALALA Kiady Navalona Franky',
  handle: 'chotso',
  university: 'Esmia Innovation',
  email: 'kiadyfranky145@gmail.com',
  phone: '+261 38 22 043 03',
  github: 'https://github.com/Kiadynewgate99',
  githubLabel: 'github.com/Kiadynewgate99',
  // PDFs générés depuis LaTeX (assets/docs/cv_en.tex: cv_fr.tex, voir assets/docs/build-cv.sh) —
  // affichés dans la section CV et téléchargeables en EN/FR. cv.pdf à la racine assets/ = copie EN.
  cv: { en: './assets/cv-en.pdf', fr: './assets/cv-fr.pdf' },
  cvPreview: { en: './assets/img/cv-en.png', fr: './assets/img/cv-fr.png' }, // PNG des PDF, affichés sur la page
  cvDownload: { en: 'Kiady-Franky-Rakotomalala-CV-EN.pdf', fr: 'Kiady-Franky-Rakotomalala-CV-FR.pdf' },
  avatar: './assets/img/me.png',
  heroAsset: './assets/img/horse-cutout.webp', // cheval chromé détouré depuis horse.png, centré dans le hero + tuile rouge
  logo: './assets/img/embleme_cheval.svg', // emblème cheval centré dans la topbar (remplace « KF »)
  avatarWebp: ['./assets/img/me.webp 780w', './assets/img/me-520.webp 520w'], // dérivés WebP de me.png (affichage), me.png = source
  navHrefs: ['#top', '#about', '#cv', '#stack', '#projects', '#github', '#contact']
};
