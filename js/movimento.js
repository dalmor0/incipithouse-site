// incipithouse.com.br · protótipo animado (ramo prototipo-animado-reel, 29/11/2026; rodada 3 depois do "achei travado").
// Motor de rolagem próprio, sem biblioteca e sem amortecimento: a cada rolagem, um quadro só (rAF) lê a posição e
// escreve só transform e opacity. No celular não prende nada: só a faixa 01 02 03 e as entradas do site.js.
// Com movimento reduzido ele não liga, e sem ele a página aparece inteira (os estados escondidos dependem da classe .mov).
(function () {
  if (!window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window) || !('requestAnimationFrame' in window)) return;
  var html = document.documentElement;
  html.classList.add('mov');

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var emInOut = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var emOut = function (x) { return 1 - Math.pow(1 - x, 4); };
  var grande = matchMedia('(min-width: 861px)'); // o mesmo corte do CSS: abaixo disso, nada preso à rolagem

  // ---- partes ----
  var abre = $('[data-abre]');
  var pintura = $('[data-paralaxe]');
  var faixa = $('.faixa-rota');
  var palco = null; // rodada 4: sem cena presa (o [data-palco] fica no HTML só como caixa, sem movimento)
  var salas = palco ? $$('[data-sala]', palco) : [];
  var palcoRota = palco ? palco.querySelector('.palco-rota') : null;
  var pontos = palco ? $$('.palco-rota li', palco) : [];
  var pouso = $('[data-pouso]');
  var janela = pouso ? $('.porta-print', pouso) : null;
  var voam = pouso ? $$('[data-voa]', pouso) : [];
  var telaInstalador = janela ? $('img', janela) : null;
  var finalSec = $('[data-final]');
  var pinturaFinal = $('[data-paralaxe-final]');
  var partesSala = salas.map(function (el) { return { el: el, print: el.querySelector('.porta-print'), texto: el.querySelector('.sala-texto') }; });

  // os cartões começam fora da janela do Instalador, cada um de um lado (fração da largura e da altura do pouso)
  var VOO = [
    { x: -0.62, y: -0.18, r: -14, linha: 0.584 }, // Hub
    { x: 0.86, y: -0.28, r: 11, linha: 0.319 }, // Code
    { x: -0.7, y: 0.32, r: 8, linha: 0.847 }, // Play (entra pela esquerda: não passa por cima do texto da linha)
  ];
  // o quadrado do ícone de cada linha na tela Seus apps (medido no print instalador-apps, 640x457): centro x e lado
  var ICONE = { x: 0.392, lado: 0.066 };
  var ROTA_ACIMA = 40; // a fileira de círculos fica 40 px acima da etiqueta do app da frente
  var rotaPos = [];
  var ativoAnterior = -1;
  function medirRota() {
    rotaPos = partesSala.map(function (p) { return p.texto ? { x: p.texto.offsetLeft, y: p.texto.offsetTop - ROTA_ACIMA } : { x: 0, y: 0 }; });
    ativoAnterior = -1;
  }

  // ---- a faixa 01 02 03 entra quando aparece ----
  if (faixa) {
    var ioF = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { faixa.setAttribute('data-visto', ''); ioF.disconnect(); } });
    }, { rootMargin: '0px 0px 0px 0px', threshold: 0 });
    ioF.observe(faixa);
    if (faixa.getBoundingClientRect().top < window.innerHeight) faixa.setAttribute('data-visto', ''); // já está na primeira tela
  }

  // ---- entradas: soltam assim que a seção entra na tela (antes soltavam 25% antes de chegar e a animação já
  // terminava fora da vista; o site.js sozinho só soltava com 10% dela na tela) ----
  var ioEntra = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.removeAttribute('data-espera'); ioEntra.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -4% 0px' }); // solta quando a seção já entrou um pouco na tela: a entrada acontece à vista
  // os apps ficam de fora: eles soltam pelo site.js, com 10% deles já na tela, pra a moldura subir e acender à vista
  $$('.entra').forEach(function (el) { if (!el.hasAttribute('data-sala')) ioEntra.observe(el); });

  // ---- imagens: decodificadas antes de chegar na tela (sem engasgo na hora em que aparecem) ----
  var ioImg = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var img = e.target; ioImg.unobserve(img);
      img.loading = 'eager';
      if (img.decode) img.decode().catch(function () {});
    });
  }, { rootMargin: '150% 0px 150% 0px' });
  $$('main img[loading="lazy"]').forEach(function (img) { ioImg.observe(img); });

  // ---- quem está na tela: só o que está à vista ganha will-change e entra na conta do quadro ----
  var vistos = new Set();
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { vistos.add(e.target); e.target.setAttribute('data-anima', ''); }
      else { vistos.delete(e.target); e.target.removeAttribute('data-anima'); }
    });
    pedir();
  }, { rootMargin: '10% 0px 10% 0px' });
  [abre, palco, pouso, finalSec].forEach(function (el) { if (el) io.observe(el); });

  var geo = { w: 0, h: 0, ix: 0, iy: 0, iw: 0, ih: 0, cartao: 1 }; // pouso e tela do Instalador, medidos no medir()
  var jyAplicado = 0; // quanto a janela está deslocada agora (pra achar a posição de descanso dela)
  var p = { topo: 0, palco: 0, pouso: 0, fim: 0 };
  var estavaGrande = null;

  // toda leitura de medida acontece aqui, antes de qualquer escrita do quadro (sem layout forçado no meio)
  function medir() {
    var vh = window.innerHeight;
    if (abre && vistos.has(abre)) { var r = abre.getBoundingClientRect(); p.topo = clamp(-r.top / Math.max(r.height, 1), 0, 1); }
    if (palco && vistos.has(palco)) { var q = palco.getBoundingClientRect(); p.palco = clamp(-q.top / Math.max(q.height - vh, 1), 0, 1); }
    if (pouso && vistos.has(pouso)) {
      var s = pouso.getBoundingClientRect();
      p.pouso = clamp((vh - s.top) / (vh * 0.85), 0, 1); // 0 no pé da tela, 1 quando a janela chega a 15% da altura
      var ir = telaInstalador ? telaInstalador.getBoundingClientRect() : s;
      geo.w = s.width; geo.h = s.height; geo.cartao = voam.length ? voam[0].offsetWidth || 1 : 1;
      geo.ix = ir.left - s.left; geo.iy = ir.top - s.top - jyAplicado; geo.iw = ir.width; geo.ih = ir.height;
    }
    if (finalSec && vistos.has(finalSec)) { var f = finalSec.getBoundingClientRect(); p.fim = clamp((vh - f.top) / (vh + f.height), 0, 1); }
  }

  function limpar() {
    // saiu do computador pro celular (janela estreitada): devolve tudo ao estado parado do CSS
    partesSala.forEach(function (s) {
      s.el.removeAttribute('style'); s.el.removeAttribute('data-ativa');
      if (s.print) s.print.removeAttribute('style');
      if (s.texto) s.texto.removeAttribute('style');
    });
    voam.forEach(function (el) { el.removeAttribute('style'); });
    if (janela) janela.removeAttribute('style');
    if (pintura) pintura.style.removeProperty('--py');
    if (pinturaFinal) pinturaFinal.style.removeProperty('--pf');
  }

  function desenhar() {
    if (pintura && vistos.has(abre)) pintura.style.setProperty('--py', (p.topo * 70).toFixed(1) + 'px');

    // palco: cada app fica parado no seu trecho e troca com o próximo no meio (sai subindo, o outro chega de baixo)
    if (partesSala.length && vistos.has(palco)) {
      var n = partesSala.length, f = p.palco * (n - 1), segura = 0.22;
      var ativo = Math.round(f);
      partesSala.forEach(function (s, i) {
        var d = f - i, a = Math.abs(d);
        var e = emInOut(clamp((a - segura) / (1 - 2 * segura), 0, 1));
        var lado = d > 0 ? -1 : 1; // passou: sai pra cima; ainda não chegou: espera embaixo
        s.el.style.opacity = e >= 0.999 ? '0' : '1';
        if (s.print) {
          // o que chega espera o que sai abrir caminho: no meio da troca o novo ainda está quase transparente
          var op = lado > 0 ? clamp((1 - e - 0.3) / 0.7, 0, 1) : 1 - e;
          s.print.style.opacity = op.toFixed(3);
          s.print.style.transform = 'translate3d(0,' + (lado * e * (lado > 0 ? 150 : 110)).toFixed(1) + 'px,0) rotate(' + (lado * e * 7).toFixed(2) + 'deg) scale(' + (1 - e * 0.08).toFixed(3) + ')';
        }
        if (s.texto) {
          s.texto.style.transform = 'translate3d(0,' + (lado * e * 48).toFixed(1) + 'px,0)';
          s.texto.style.opacity = clamp(1 - e * 2.2, 0, 1).toFixed(3); // some antes do meio: os dois textos nunca se cruzam
        }
        if (i === ativo) s.el.setAttribute('data-ativa', ''); else s.el.removeAttribute('data-ativa');
      });
      if (ativo !== ativoAnterior && rotaPos[ativo] && palcoRota) {
        palcoRota.style.setProperty('--rx', rotaPos[ativo].x + 'px');
        palcoRota.style.setProperty('--ry', rotaPos[ativo].y + 'px');
        pontos.forEach(function (pt, i) { if (i === ativo) pt.setAttribute('data-ativa', ''); else pt.removeAttribute('data-ativa'); });
        ativoAnterior = ativo;
      }
    }

    // instalador: os três apps voam de fora e pousam cada um no ícone da sua linha da tela Seus apps
    if (pouso && vistos.has(pouso)) {
      var u = emOut(p.pouso), w = geo.w, h = geo.h;
      var jy = (1 - u) * 90;
      if (janela) janela.style.transform = 'translate3d(0,' + jy.toFixed(1) + 'px,0) rotate(' + ((1 - u) * 2.5).toFixed(2) + 'deg)';
      jyAplicado = jy;
      voam.forEach(function (el, k) {
        var v = VOO[k % VOO.length];
        var px = geo.ix + ICONE.x * geo.iw - w / 2;
        var py = geo.iy + v.linha * geo.ih - h / 2;
        var fim = clamp(ICONE.lado * geo.iw / geo.cartao, 0.05, 1);
        var t = clamp((p.pouso - k * 0.06) / 0.94, 0, 1); // um atrás do outro
        var m = emInOut(t);
        var x = v.x * w * (1 - m) + px * m, y = v.y * h * (1 - m) + py * m;
        el.style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + (v.r * (1 - m)).toFixed(2) + 'deg) scale(' + (1 - (1 - fim) * m).toFixed(3) + ')';
        var op = t < 0.06 ? t / 0.06 : t > 0.84 ? clamp(1 - (t - 0.84) / 0.14, 0, 1) : 1;
        el.style.opacity = op.toFixed(3);
        el.style.visibility = op < 0.002 ? 'hidden' : '';
      });
    }

    if (pinturaFinal && vistos.has(finalSec)) pinturaFinal.style.setProperty('--pf', ((p.fim - 0.5) * -90).toFixed(1) + 'px');
  }

  // um quadro por rolagem, sem laço contínuo e sem suavização (a imagem anda junto com o dedo)
  var pedido = false;
  function quadro() {
    pedido = false;
    var g = grande.matches;
    if (g !== estavaGrande) { if (!g) limpar(); else medirRota(); estavaGrande = g; }
    if (!g) return;
    medir();
    desenhar();
  }
  function pedir() { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } }
  window.addEventListener('scroll', function () { if (vistos.size) pedir(); }, { passive: true });
  window.addEventListener('resize', function () { if (grande.matches) medirRota(); pedir(); });
  window.addEventListener('load', function () { if (grande.matches) medirRota(); pedir(); });

  // teclado: se o foco cai num app que não está na frente, a rolagem leva até ele (só onde o palco existe)
  if (palco) {
    palco.addEventListener('focusin', function (ev) {
      if (!grande.matches) return;
      var i = salas.findIndex(function (el) { return el.contains(ev.target); });
      if (i < 0 || salas[i].hasAttribute('data-ativa')) return;
      var topo = palco.getBoundingClientRect().top + window.scrollY;
      var curso = palco.offsetHeight - window.innerHeight;
      window.scrollTo(0, topo + curso * (i / (salas.length - 1)));
      vistos.add(palco); quadro();
    });
  }

  quadro();
  window.incipitMovimento = true; // só no fim: se algo acima quebrar, o cedo.js desarma o CSS de movimento no load
})();
