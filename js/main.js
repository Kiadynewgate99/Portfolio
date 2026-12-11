import { h } from './utils/dom.js';
import { initTheme } from './modules/theme.js';
import { initReveal } from './modules/reveal.js';
import { initPointer } from './modules/pointer.js';
import { Hero } from './components/hero.js';
import { Marquee } from './components/marquee.js';
import { About } from './components/about.js';
import { Cv } from './components/cv.js';
import { Stack } from './components/stack.js';
import { Projects } from './components/projects.js';
import { GitHubActivity } from './components/github.js';
import { Philosophy } from './components/philosophy.js';
import { Contact, Footer } from './components/contact.js';

initTheme();
document.getElementById('app').append(
  h('div', { class: 'glow', 'aria-hidden': 'true' }),
  Hero(), Marquee(), About(), Cv(), Stack(), Projects(), GitHubActivity(), Philosophy(), Contact(), Footer());
initReveal();
initPointer();
