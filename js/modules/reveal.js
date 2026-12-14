// Fait apparaître les éléments .rv au scroll.
// Observateur unique : initReveal() peut être rappelé après un re-rendu
// (bascule de langue) sans accumuler d'observateurs sur les anciens nœuds.
let io = null;

export function initReveal() {
  io?.disconnect();
  io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));
}
