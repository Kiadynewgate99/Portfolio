import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { toggleTheme } from '../modules/theme.js';
import { getLang, setLang, t } from '../modules/lang.js';

let spy = null;

export function Nav(onLangChange) {
  const s = t();
  // Le thème est déjà appliqué (script inline du <head> + initTheme)
  // avant la création de la nav : l'état initial du bouton est donc juste.
  const light = document.documentElement.dataset.theme === 'light';
  const fr = getLang() === 'fr';

  const linkEls = [];
  const menu = h('ul', { id: 'nav-menu' },
    s.navItems.map(([label, href]) => {
      const a = h('a', { href, onclick: () => setOpen(false) }, label);
      linkEls.push(a);
      return h('li', {}, a);
    }));

  const burger = h('button', {
    class: 'burger', type: 'button',
    'aria-label': s.menuOpen, 'aria-expanded': 'false', 'aria-controls': 'nav-menu',
    onclick: () => setOpen(!menu.classList.contains('open'))
  }, h('span', { class: 'bar', 'aria-hidden': 'true' }),
     h('span', { class: 'bar', 'aria-hidden': 'true' }),
     h('span', { class: 'bar', 'aria-hidden': 'true' }));

  function setOpen(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? s.menuClose : s.menuOpen);
  }

  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { setOpen(false); burger.focus(); }
  });

  // Fermeture au clic/tap hors du menu mobile.
  document.addEventListener('pointerdown', (e) => {
    if (menu.classList.contains('open') && !menu.contains(e.target) && !burger.contains(e.target)) setOpen(false);
  });

  // Scrollspy : marque le lien de la section visible (reporté à la frame
  // suivante : les sections sont montées dans le DOM juste après la nav).
  // L'ancien observateur est déconnecté à chaque création de nav (re-rendu langue).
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
    linkEls.forEach((a) => {
      const el = document.getElementById(a.getAttribute('href').slice(1));
      if (el) spy.observe(el);
    });
  });

  // Bascule de langue EN/FR : label roulant (les deux codes empilés,
  // translation verticale) façon Damn Good Brands, puis re-rendu complet.
  const langBtn = h('button', {
    class: 'lang-tg mono' + (fr ? ' is-fr' : ''), type: 'button',
    'aria-label': s.langSwitch, title: s.langSwitch,
    onclick: () => { setLang(getLang() === 'fr' ? 'en' : 'fr'); onLangChange?.(); }
  }, h('span', { class: 'lang-roll', 'aria-hidden': 'true' },
    h('span', {}, 'EN'), h('span', {}, 'FR')));

  const themeBtn = h('button', {
    class: 'tg', type: 'button',
    'aria-pressed': String(light),
    'aria-label': light ? s.themeToDark : s.themeToLight,
    onclick: toggleTheme
  });

  return h('nav', {},
    h('a', { class: 'brand', href: '#top', 'aria-label': profile.handle },
      profile.handle.slice(0, -2).toUpperCase(),
      h('span', { class: 'brand-serif', 'aria-hidden': 'true' }, profile.handle.slice(-2))),
    menu,
    burger,
    h('div', { class: 'nav-actions' }, langBtn, themeBtn));
}
