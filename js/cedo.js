// incipithouse.com.br · roda antes do primeiro quadro (sem defer). Liga as abas (.js) e, se o movimento é permitido,
// arma o CSS de movimento (.mov). Se o movimento.js não confirmar até o load, desarma o movimento e a página fica parada.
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
