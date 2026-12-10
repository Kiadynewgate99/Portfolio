# chotso portfolio

Modular vanilla JS (ES modules). Open through a local server, e.g.:

    python3 -m http.server 8000

then visit http://localhost:8000

- Edit content in `js/data/` (profile, stack levels, projects, icons)
- Components in `js/components/`, effects in `js/modules/`
- Portrait: `assets/img/image1.png` · project numbers use the local `DejaVu Sans` digit subset: `assets/fonts/dejavu-digits.woff`

## Continuous integration & deployment

- **CI** (`.github/workflows/ci.yml`): every pull request and push to `main` checks the JavaScript syntax, the ES-module imports, the existence of referenced assets (HTML, CSS, portrait) and the icon keys used by projects.
- **CD** (`.github/workflows/deploy.yml`): every push to `main` publishes the site to GitHub Pages: https://kiadynewgate99.github.io/Portfolio/
