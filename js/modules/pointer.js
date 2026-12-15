// Lueur qui suit le curseur + léger parallaxe sur l'asset 3D du hero.
// Désactivé en reduced-motion et pour les pointeurs tactiles/stylet ;
// les écritures CSS sont regroupées par frame (requestAnimationFrame).
export function initPointer() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement.style;
  let raf = 0, x = 0, y = 0;
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      root.setProperty('--mx', x + 'px');
      root.setProperty('--my', y + 'px');
      // Re-cherche à chaque frame : l'asset est recréé à chaque re-rendu (langue).
      const av = document.querySelector('.hero-object');
      if (!av) return;
      av.style.setProperty('--px', (x / innerWidth - 0.5) * -24 + 'px');
      av.style.setProperty('--py', (y / innerHeight - 0.5) * -12 + 'px');
    });
  }, { passive: true });
}
