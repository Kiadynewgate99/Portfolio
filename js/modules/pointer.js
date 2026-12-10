// Lueur qui suit le curseur + léger parallaxe sur le portrait.
export function initPointer() {
  const root = document.documentElement.style;
  const av = document.getElementById('av');
  addEventListener('pointermove', (e) => {
    root.setProperty('--mx', e.clientX + 'px');
    root.setProperty('--my', e.clientY + 'px');
    if (!av) return;
    av.style.setProperty('--px', (e.clientX / innerWidth - 0.5) * -24 + 'px');
    av.style.setProperty('--py', (e.clientY / innerHeight - 0.5) * -12 + 'px');
  });
}
