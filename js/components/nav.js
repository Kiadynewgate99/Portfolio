import { h, svg } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { toggleTheme } from '../modules/theme.js';
import { getLang, setLang, t } from '../modules/lang.js';

let spy = null;

// Topbar fidèle au modèle : liens répartis de chaque côté du logo central,
// comme la grille du zip (premier lien au bord gauche, dernier au bord
// droit). Tous les onglets importants y sont ; le logo central = Accueil.
// Choix de langue et de mode : hors topbar, en pastilles fixes bas-gauche /
// bas-droite (type « banner » du modèle), voir LangControl / ThemeControl.
const LEFT = ['#about', '#cv', '#stack'];
const RIGHT = ['#projects', '#github', '#contact'];

export function Nav() {
  const s = t();
  const linkEls = [];
  const makeLink = (label, href) => {
    const a = h('a', { href, onclick: () => setOpen(false) }, label);
    linkEls.push(a);
    return h('li', {}, a);
  };
  const byHref = new Map(s.navItems.map(([label, href]) => [href, label]));
  const sideList = (cls, hrefs) => h('ul', { class: 'nav-side ' + cls },
    hrefs.filter((href) => byHref.has(href)).map((href) => makeLink(byHref.get(href), href)));

  const menu = h('ul', { id: 'nav-menu', class: 'nav-mobile' },
    s.navItems.map(([label, href]) => makeLink(label, href)));

  const burger = h('button', {
    class: 'burger', type: 'button',
    'aria-label': s.menuOpen, 'aria-expanded': 'false', 'aria-controls': 'nav-menu',
    onclick: () => setOpen(!menu.classList.contains('open'))
  }, h('span', { class: 'bar', 'aria-hidden': 'true' }),
     h('span', { class: 'bar', 'aria-hidden': 'true' }));

  function setOpen(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? s.menuClose : s.menuOpen);
  }

  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { setOpen(false); burger.focus(); }
  });
  document.addEventListener('pointerdown', (e) => {
    if (menu.classList.contains('open') && !menu.contains(e.target) && !burger.contains(e.target)) setOpen(false);
  });

  requestAnimationFrame(() => {
    spy?.disconnect();
    spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        linkEls.forEach((a) => {
          const on = a.getAttribute('href') === '#' + e.target.id;
          a.classList.toggle('active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    [...new Set(linkEls.map((a) => a.getAttribute('href').slice(1)))].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  });

  return h('nav', {},
    sideList('nav-left', LEFT),
    h('a', { class: 'brand', href: '#top', onclick: () => setOpen(false), 'aria-label': profile.name },
      h('img', { class: 'brand-logo', src: profile.logo, alt: '', width: 353, height: 252 })),
    sideList('nav-rightlist', RIGHT),
    burger,
    menu);
}

// Icônes SVG des pastilles fixes, dessinées en traits (currentColor).
const iconAttrs = (cls) => ({ viewBox: '0 0 24 24', class: 'fixed-pill-icon ' + cls, 'aria-hidden': 'true', focusable: 'false' });

function GlobeIcon() {
  return svg('svg', iconAttrs('icon-globe'),
    svg('circle', { cx: '12', cy: '12', r: '9' }),
    svg('path', { d: 'M3 12h18' }),
    svg('path', { d: 'M12 3a15 15 0 0 1 0 18' }),
    svg('path', { d: 'M12 3a15 15 0 0 0 0 18' }));
}

function SunIcon() {
  return svg('svg', iconAttrs('icon-sun'),
    svg('circle', { cx: '12', cy: '12', r: '4' }),
    svg('path', { d: 'M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4' }));
}

function MoonIcon() {
  return svg('svg', iconAttrs('icon-moon'),
    svg('path', { d: 'M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z' }));
}

// Pastille langue, fixe en bas à gauche (même type que le banner du modèle).
export function LangControl(onLangChange) {
  const s = t();
  const fr = getLang() === 'fr';
  return h('button', {
    class: 'fixed-pill lang-pill mono' + (fr ? ' is-fr' : ''), type: 'button',
    'aria-label': s.langSwitch, title: s.langSwitch,
    onclick: () => { setLang(getLang() === 'fr' ? 'en' : 'fr'); onLangChange?.(); }
  },
    GlobeIcon(),
    h('span', { class: 'lang-roll', 'aria-hidden': 'true' },
      h('span', {}, 'EN'), h('span', {}, 'FR')));
}

// Pastille mode (thème), fixe en bas à droite (même type que le banner).
// L’icône suit le thème courant : soleil en clair, lune en sombre
// (classe .on synchronisée par modules/theme.js, bascule en CSS).
// La classe .tg est conservée : modules/theme.js y synchronise l'état.
export function ThemeControl() {
  const s = t();
  const light = document.documentElement.dataset.theme === 'light';
  return h('button', {
    class: 'fixed-pill theme-pill mono tg' + (light ? '' : ' on'), type: 'button',
    'aria-pressed': String(light),
    'aria-label': light ? s.themeToDark : s.themeToLight,
    onclick: toggleTheme
  },
    SunIcon(), MoonIcon(),
    h('span', { class: 'theme-label', 'aria-hidden': 'true' }, light ? s.themeLight : s.themeDark));
}
