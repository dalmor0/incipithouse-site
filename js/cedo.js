// Protótipo animado: roda antes do primeiro quadro (sem defer). Liga o CSS de movimento já armado, pra o palco dos
// apps não pular de tamanho quando o movimento.js chega. Se o movimento.js não confirmar até o load, desarma tudo.
(function () {
  var h = document.documentElement;
  h.classList.add('js');
  var reduz = !window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduz || !('IntersectionObserver' in window) || !('requestAnimationFrame' in window)) return;
  h.classList.add('mov');
  window.addEventListener('load', function () {
    if (!window.incipitMovimento) h.classList.remove('mov');
  });
})();
