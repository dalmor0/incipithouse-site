// incipithouse.com.br · home da repaginada (30/11). Sem biblioteca. Duas partes:
// 1. rodízio de Nossos apps: abas acessíveis sempre; com movimento, troca sozinho a cada 12 s, com a barrinha de
//    tempo, pausa com o mouse em cima, com a seção fora da tela ou a aba do navegador escondida, e para de vez quando a
//    pessoa escolhe um app;
// 2. rolagem: a entrada no prédio (cena presa por sticky, a câmera vai até a porta acesa e a luz vira o painel Seus apps)
//    e a pintura do topo um pouco mais lenta que a página. A cada rolagem um quadro só (rAF), que primeiro lê as medidas
//    e depois escreve transform e opacity.
(function () {
  var html = document.documentElement;
  var mov = html.classList.contains('mov') && !!window.matchMedia && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var emOut = function (x) { return 1 - Math.pow(1 - x, 3); };
  var emIn = function (x) { return x * x; };

  // ===== 1. rodízio dos apps =====
  var rod = $('[data-rodizio]');
  if (rod) {
    var abas = $$('[role="tab"]', rod), apps = $$('[data-app]', rod), palco = $('.palco-apps', rod), barra = $('[data-tempo]', rod);
    var atual = 0, anim = null, parado = !mov || !barra || !barra.animate, visivel = false, dentro = false, oculto = document.hidden;
    if (parado) rod.setAttribute('data-parado', '');
    var ajustar = function () {
      if (!anim) return;
      var pausa = !visivel || dentro || oculto;
      if (pausa) { if (anim.playState === 'running') anim.pause(); rod.setAttribute('data-pausa', ''); }
      else { if (anim.playState === 'paused') anim.play(); rod.removeAttribute('data-pausa'); }
    };
    var mostrar;
    var reiniciar = function () {
      if (anim) { anim.onfinish = null; anim.cancel(); anim = null; }
      if (parado) return;
      anim = barra.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 12000, easing: 'linear', fill: 'forwards' });
      anim.onfinish = function () { mostrar((atual + 1) % apps.length, false); };
      ajustar();
    };
    mostrar = function (i, foco) {
      if (i !== atual) {
        var velho = apps[atual], novo = apps[i];
        novo.removeAttribute('data-saiu');
        velho.removeAttribute('data-ativo');
        if (mov) velho.setAttribute('data-saiu', '');
        novo.setAttribute('data-ativo', '');
        abas.forEach(function (a, k) { a.setAttribute('aria-selected', k === i ? 'true' : 'false'); a.tabIndex = k === i ? 0 : -1; });
        atual = i;
        if (mov) setTimeout(function () {
          if (velho.hasAttribute('data-ativo') || !velho.hasAttribute('data-saiu')) return;
          // volta pro lado de quem espera, sem animar (ele já está invisível)
          palco.setAttribute('data-sem', '');
          velho.removeAttribute('data-saiu');
          requestAnimationFrame(function () { requestAnimationFrame(function () { palco.removeAttribute('data-sem'); }); });
        }, 760);
      }
      if (foco) abas[i].focus();
      reiniciar();
    };
    var parar = function () {
      if (parado) return;
      parado = true; rod.setAttribute('data-parado', '');
      if (anim) { anim.onfinish = null; anim.cancel(); anim = null; }
    };
    abas.forEach(function (a, k) {
      a.addEventListener('click', function () { parar(); mostrar(k, false); });
      a.addEventListener('keydown', function (e) {
        var n = apps.length, i = -1;
        if (e.key === 'ArrowRight') i = (k + 1) % n; else if (e.key === 'ArrowLeft') i = (k - 1 + n) % n;
        else if (e.key === 'Home') i = 0; else if (e.key === 'End') i = n - 1;
        if (i < 0) return;
        e.preventDefault(); parar(); mostrar(i, true);
      });
    });
    palco.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { dentro = true; ajustar(); } });
    palco.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { dentro = false; ajustar(); } });
    palco.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') parar(); });
    rod.addEventListener('focusin', function () { dentro = true; ajustar(); });
    rod.addEventListener('focusout', function () { dentro = false; ajustar(); });
    document.addEventListener('visibilitychange', function () { oculto = document.hidden; ajustar(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visivel = es[0].isIntersecting; ajustar(); }, { threshold: 0.35 }).observe(rod);
    } else { visivel = true; }
    reiniciar();
  }

  if (!mov) return; // movimento reduzido ou navegador sem os recursos: a página fica parada e inteira

  // ===== 2. rolagem =====
  var topo = $('.h-topo'), predio = $('[data-paralaxe]');
  var ent = $('[data-entrada]'), palcoE = ent ? $('.h-palco', ent) : null;
  var cam = ent ? $('[data-camera]', ent) : null, luz = ent ? $('[data-luz]', ent) : null, painel = ent ? $('[data-painel]', ent) : null;
  var PORTA = { x: 0.67, y: 0.77 }; // a porta acesa na pintura 01-capa (o mesmo ponto do object-position e do transform-origin)

  // o Incipit gigante para quando sai da tela
  var ioG = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) e.target.removeAttribute('data-fora'); else e.target.setAttribute('data-fora', ''); });
  });
  $$('.gigante').forEach(function (g) { ioG.observe(g); });

  var pedido = false, quadro, pedir;
  // só o que está perto da tela entra na conta do quadro (e ganha will-change)
  var vistos = new Set();
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { vistos.add(e.target); e.target.setAttribute('data-anima', ''); }
      else { vistos.delete(e.target); e.target.removeAttribute('data-anima'); }
    });
    pedir();
  }, { rootMargin: '20% 0px 20% 0px' });
  [topo, ent].forEach(function (el) { if (el) io.observe(el); });

  var L = 0, A = 0; // largura e altura do palco da entrada, medidas no resize (não a cada quadro)
  var medirPalco = function () { if (palcoE) { L = palcoE.clientWidth; A = palcoE.clientHeight; } };
  var m = { pTopo: 0, pEnt: 0 };

  var medir = function () {
    if (topo && vistos.has(topo)) { var r = topo.getBoundingClientRect(); m.pTopo = clamp(-r.top / Math.max(r.height, 1), 0, 1); }
    if (ent && vistos.has(ent)) { var s = ent.getBoundingClientRect(); m.pEnt = clamp(-s.top / Math.max(s.height - window.innerHeight, 1), 0, 1); }
  };
  var desenhar = function () {
    if (predio && vistos.has(topo)) predio.style.transform = 'translate3d(0,' + (m.pTopo * 56).toFixed(1) + 'px,0)';
    if (ent && vistos.has(ent) && cam && luz && painel) {
      var p = m.pEnt;
      // a câmera vai até a porta (0 a 0,55) e a pintura some atrás da luz (0,48 a 0,68)
      var c = Math.pow(clamp(p / 0.55, 0, 1), 1.3); // começa a andar já no primeiro toque de rolagem (cena de 190svh)
      cam.style.transform = 'scale(' + (1 + 1.9 * c).toFixed(4) + ')';
      cam.style.opacity = (1 - clamp((p - 0.48) / 0.2, 0, 1)).toFixed(3);
      // a luz da porta acende e apaga em volta da troca
      var sobe = clamp((p - 0.22) / 0.22, 0, 1), desce = clamp((p - 0.56) / 0.2, 0, 1);
      luz.style.opacity = (sobe * (1 - desce)).toFixed(3);
      // o painel nasce na porta e cresce até o lugar dele (0,40 a 0,74)
      var t = emOut(clamp((p - 0.4) / 0.34, 0, 1));
      var dx = (PORTA.x - 0.5) * L * (1 - t), dy = (PORTA.y - 0.5) * A * (1 - t);
      var cresce = 1 + 0.06 * clamp((p - 0.74) / 0.26, 0, 1); // no fim da cena o painel ainda chega mais perto: a tela nunca fica parada enquanto o dedo desce
      painel.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0) scale(' + ((0.04 + 0.96 * t) * cresce).toFixed(4) + ')';
      painel.style.opacity = clamp((p - 0.4) / 0.08, 0, 1).toFixed(3);
    }
  };
  quadro = function () { pedido = false; medir(); desenhar(); };
  pedir = function () { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } };
  window.addEventListener('scroll', function () { if (vistos.size) pedir(); }, { passive: true });
  window.addEventListener('resize', function () { medirPalco(); pedir(); });

  // a pintura da entrada é a mesma do topo: decodifica antes de a cena chegar
  if (cam && cam.decode) cam.decode().catch(function () {});
  medirPalco();
  quadro();
  window.incipitMovimento = true; // só no fim: se algo acima quebrar, o cedo.js desarma o CSS de movimento no load
})();
