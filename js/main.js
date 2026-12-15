import { h } from './utils/dom.js';
import { initTheme } from './modules/theme.js';
import { initReveal } from './modules/reveal.js';
import { initPointer } from './modules/pointer.js';
import { initLang, t } from './modules/lang.js';
import { Nav, LangControl, ThemeControl } from './components/nav.js';
import { Hero } from './components/hero.js';
import { About } from './components/about.js';
import { Philosophy } from './components/philosophy.js';
import { Projects } from './components/projects.js';
import { Stack } from './components/stack.js';
import { GitHubActivity } from './components/github.js';
import { Cv } from './components/cv.js';
import { Contact, Footer } from './components/contact.js';

initLang();
initTheme();
const app = document.getElementById('app');

// Ordre du modèle : hero, à propos, déclaration, projets (tuiles), stack,
// GitHub, CV, contact + formulaire. Langue et mode sont des pastilles
// fixes en bas à gauche / bas à droite, hors de la topbar.
function render() {
  const y = scrollY;
  app.replaceChildren(
    h('a', { class: 'skip-link mono', href: '#main-content' }, t().skip),
    Nav(),
    LangControl(render),
    ThemeControl(),
    Hero(),
    h('main', { id: 'main-content', tabindex: '-1' },
      About(), Philosophy(), Projects(), Stack(), GitHubActivity(), Cv(), Contact()),
    Footer());
  initReveal();
  if (y) scrollTo({ top: y, behavior: 'instant' });
}

render();
initPointer();
