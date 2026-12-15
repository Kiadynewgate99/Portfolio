# chotso portfolio

[![CI](https://github.com/Kiadynewgate99/Portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Kiadynewgate99/Portfolio/actions/workflows/ci.yml)
[![CD — Déploiement GitHub Pages](https://github.com/Kiadynewgate99/Portfolio/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/Kiadynewgate99/Portfolio/actions/workflows/deploy.yml)
[![Site en ligne](https://img.shields.io/badge/site-kiadynewgate99.github.io%2FPortfolio-000000)](https://kiadynewgate99.github.io/Portfolio/)

Modular vanilla JS (ES modules). Open through a local server, e.g.:

    python3 -m http.server 8000

then visit http://localhost:8000

- Edit content in `js/data/` (profile, stack levels, projects, icons)
- UI language EN/FR via the nav toggle — all displayed strings live in `js/data/i18n.js`, state in `js/modules/lang.js`
- Components in `js/components/`, effects in `js/modules/`
- Design: faithful migration of the remastered model (black / white / red / cream, the model's lime replaced by cream and red), centered `KIADY FRANKY` hero with the chrome horse asset `assets/img/horse-cutout.webp` (cut out from `assets/img/horse.png`) in the middle and the horse-emblem logo `assets/img/embleme_cheval.svg` in the topbar, all sections in the topbar (split around the central logo on desktop, burger menu below 1024px), language and theme as fixed pills in the bottom corners (`LangControl` / `ThemeControl` in `js/components/nav.js`), projects as the model's tile grid with case-study panel (`js/components/projects.js`), Stack & Interests and GitHub activity sections in the background between projects and CV, and a contact form at the bottom of the page (`js/components/contact.js`) that opens the visitor's mail app pre-filled: the site is static, nothing is stored server-side.
- Portrait: `assets/img/me.png` (WebP derivatives `me.webp` / `me-520.webp` generated from it for display; shown solid and square-cropped, in the About section) · project numbers use the local `DejaVu Sans` digit subset: `assets/fonts/dejavu-digits.woff`
- CV (LaTeX): sources `assets/docs/cv_en.tex` / `cv_fr.tex` → `assets/cv-en.pdf` / `assets/cv-fr.pdf` (downloadable in English or French) + PNG previews `assets/img/cv-en.png` / `cv-fr.png` shown in the CV section. Regenerate with `assets/docs/build-cv.sh` (tectonic, pdflatex or xelatex; PNG via pdftoppm).

## Licence

Tous droits réservés — voir [LICENSE](LICENSE). Le code source ne peut pas être copié, modifié ni redistribué sans autorisation écrite de l'auteur. La consultation du site déployé (par exemple par un recruteur) n'accorde aucune licence de réutilisation du code.

## Continuous integration & deployment

- **CI** (`.github/workflows/ci.yml`): every pull request and push to `main` checks the JavaScript syntax, the ES-module imports, the existence of referenced assets (HTML, CSS, portrait) and the icon keys used by projects.
- **CD** (`.github/workflows/deploy.yml`): every push to `main` publishes the site to GitHub Pages: https://kiadynewgate99.github.io/Portfolio/
