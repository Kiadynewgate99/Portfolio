import { h } from './utils/dom.js';
import { initTheme } from './modules/theme.js';
import { initReveal } from './modules/reveal.js';
import { initPointer } from './modules/pointer.js';
import { initLang, t } from './modules/lang.js';
import { Nav } from './components/nav.js';
import { Hero } from './components/hero.js';
import { Marquee } from './components/marquee.js';
import { About } from './components/about.js';
import { Cv } from './components/cv.js';
import { Stack } from './components/stack.js';
import { Projects } from './components/projects.js';
import { GitHubActivity } from './components/github.js';
import { Philosophy } from './components/philosophy.js';
import { Contact, Footer } from './components/contact.js';

initLang();
initTheme();
const app = document.getElementById('app');

// Rendu complet (aussi rejoué après bascule de langue, avec restauration
// de la position de scroll pour ne pas perdre le lecteur).
function render() {
  const y = scrollY;
  app.replaceChildren(
    h('a', { class: 'skip-link mono', href: '#main-content' }, t().skip),
    h('div', { class: 'glow', 'aria-hidden': 'true' }),
    Nav(render), Hero(),
    h('main', { id: 'main-content', tabindex: '-1' },
      Marquee(), About(), Cv(), Stack(), Projects(), GitHubActivity(), Philosophy(), Contact()),
    Footer());
  initReveal();
  if (y) scrollTo({ top: y, behavior: 'instant' });
}

render();
initPointer();
