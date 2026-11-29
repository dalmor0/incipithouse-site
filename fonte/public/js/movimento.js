// incipithouse.com.br · protótipo animado (ramo prototipo-animado-reel, 29/11/2026).
// Motor de rolagem próprio, sem biblioteca: lê a rolagem, suaviza (o "scrub" do reel) e escreve só transform e opacity.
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
  var grande = matchMedia('(min-width: 861px)');
  var finoPonteiro = matchMedia('(hover: hover) and (pointer: fine)');

  // ---- partes ----
  var abre = $('[data-abre]');
  var pintura = $('[data-paralaxe]');
  var faixa = $('.faixa-rota');
  var palco = $('[data-palco]');
  var salas = palco ? $$('[data-sala]', palco) : [];
  var palcoRota = palco ? palco.querySelector('.palco-rota') : null;
  var pontos = palco ? $$('.palco-rota li', palco) : [];
  var pouso = $('[data-pouso]');
  var janela = pouso ? $('.porta-print', pouso) : null;
  var voam = pouso ? $$('[data-voa]', pouso) : [];
  var telaInstalador = janela ? $('img', janela) : null;
  var finalSec = $('[data-final]');
  var pinturaFinal = $('[data-paralaxe-final]');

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
    rotaPos = salas.map(function (el) {
      if (!grande.matches) return { x: 0, y: 18 }; // celular: fileira fixa no alto da cena, acima do print
      var t = el.querySelector('.sala-texto');
      return t ? { x: t.offsetLeft, y: t.offsetTop - ROTA_ACIMA } : { x: 0, y: 0 };
    });
    ativoAnterior = -1;
  }

  // ---- a faixa 01 02 03 entra quando aparece ----
  if (faixa) {
    var ioF = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { faixa.setAttribute('data-visto', ''); ioF.disconnect(); } });
    }, { rootMargin: '0px 0px -18% 0px' });
    ioF.observe(faixa);
  }

  // ---- quem está na tela (o laço só roda enquanto alguma parte animada está visível) ----
  var vistos = new Set();
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) vistos.add(e.target); else vistos.delete(e.target); });
    acorda();
  }, { rootMargin: '20% 0px 20% 0px' });
  [abre, palco, pouso, finalSec].forEach(function (el) { if (el) io.observe(el); });

  // valores suavizados (atual vai atrás do alvo, como o scrub de 1 s do reel)
  var s = { topo: 0, palco: 0, pouso: 0, fim: 0 };
  var alvo = { topo: 0, palco: 0, pouso: 0, fim: 0 };
  var rodando = false;
  var geo = { w: 0, h: 0, ix: 0, iy: 0, iw: 0, ih: 0 }; // pouso e tela do Instalador, medidos no medir()
  var jyAplicado = 0; // quanto a janela está deslocada agora (pra achar a posição de descanso dela)

  function medir() {
    var vh = window.innerHeight;
    if (abre) { var r = abre.getBoundingClientRect(); alvo.topo = clamp(-r.top / Math.max(r.height, 1), 0, 1); }
    if (palco) {
      var p = palco.getBoundingClientRect();
      alvo.palco = clamp(-p.top / Math.max(p.height - vh, 1), 0, 1);
    }
    if (pouso) {
      var q = pouso.getBoundingClientRect();
      // 0 quando o topo da janela encosta no pé da tela, 1 quando chega a 15% da altura
      alvo.pouso = clamp((vh - q.top) / (vh * 0.85), 0, 1);
      // toda leitura de medida acontece aqui, antes de qualquer escrita do quadro (sem layout forçado no meio)
      var ir = telaInstalador ? telaInstalador.getBoundingClientRect() : q;
      geo.w = q.width; geo.h = q.height;
      geo.cartao = voam.length ? voam[0].offsetWidth || 1 : 1;
      geo.ix = ir.left - q.left; geo.iy = ir.top - q.top - jyAplicado; geo.iw = ir.width; geo.ih = ir.height;
    }
    if (finalSec) {
      var f = finalSec.getBoundingClientRect();
      alvo.fim = clamp((vh - f.top) / (vh + f.height), 0, 1);
    }
  }

  function desenhar() {
    // topo: a pintura desce mais devagar que a página
    if (pintura) pintura.style.setProperty('--py', (s.topo * 70).toFixed(2) + 'px');

    // palco: cada app fica parado no seu trecho e troca com o próximo no meio (sai subindo, o outro chega de baixo)
    if (salas.length) {
      var n = salas.length, f = s.palco * (n - 1), segura = 0.22, borra = finoPonteiro.matches && grande.matches;
      var ativo = Math.round(f);
      salas.forEach(function (el, i) {
        var d = f - i, a = Math.abs(d);
        var e = emInOut(clamp((a - segura) / (1 - 2 * segura), 0, 1));
        var lado = d > 0 ? -1 : 1; // passou: sai pra cima; ainda não chegou: espera embaixo
        var print = el.querySelector('.porta-print');
        var texto = el.querySelector('.sala-texto');
        el.style.opacity = e >= 0.999 ? '0' : '1';
        if (print) {
          // o que chega espera o que sai abrir caminho: no meio da troca o novo ainda está quase transparente e nítido
          var opPrint = lado > 0 ? clamp((1 - e - 0.3) / 0.7, 0, 1) : 1 - e;
          print.style.opacity = opPrint.toFixed(3);
          print.style.transform = 'translate3d(0,' + (lado * e * (lado > 0 ? 150 : 110)).toFixed(1) + 'px,0) rotate(' + (lado * e * 7).toFixed(2) + 'deg) scale(' + (1 - e * 0.08).toFixed(3) + ')';
          print.style.filter = borra && lado < 0 && e > 0.01 ? 'blur(' + (e * 4).toFixed(1) + 'px)' : ''; // só o que sai borra
        }
        if (texto) {
          texto.style.transform = 'translate3d(0,' + (lado * e * 48).toFixed(1) + 'px,0)';
          texto.style.opacity = clamp(1 - e * 2.2, 0, 1).toFixed(3); // some antes do meio: os dois textos nunca se cruzam
        }
        if (i === ativo) el.setAttribute('data-ativa', ''); else el.removeAttribute('data-ativa');
      });
      if (ativo !== ativoAnterior && rotaPos[ativo] && palcoRota) {
        palcoRota.style.setProperty('--rx', rotaPos[ativo].x + 'px');
        palcoRota.style.setProperty('--ry', rotaPos[ativo].y + 'px');
        pontos.forEach(function (p, i) { if (i === ativo) p.setAttribute('data-ativa', ''); else p.removeAttribute('data-ativa'); });
        ativoAnterior = ativo;
      }
    }

    // instalador: os três apps voam de fora e pousam cada um na sua linha da tela Seus apps, que sobe e endireita
    if (pouso) {
      var u = emOut(s.pouso), w = geo.w, h = geo.h;
      var jy = (1 - u) * 90;
      if (janela) janela.style.transform = 'translate3d(0,' + jy.toFixed(1) + 'px,0) rotate(' + ((1 - u) * 2.5).toFixed(2) + 'deg)';
      jyAplicado = jy;
      voam.forEach(function (el, k) {
        var v = VOO[k % VOO.length];
        // ponto de pouso: o quadrado do ícone do app na tela do Instalador parada; chega do tamanho do ícone
        var px = geo.ix + ICONE.x * geo.iw - w / 2;
        var py = geo.iy + v.linha * geo.ih - h / 2;
        var fim = clamp(ICONE.lado * geo.iw / geo.cartao, 0.05, 1);
        var t = clamp((s.pouso - k * 0.06) / 0.94, 0, 1); // um atrás do outro
        var m = emInOut(t);
        var x = v.x * w * (1 - m) + px * m, y = v.y * h * (1 - m) + py * m;
        el.style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + (v.r * (1 - m)).toFixed(2) + 'deg) scale(' + (1 - (1 - fim) * m).toFixed(3) + ')';
        // aparecem no começo e, já do tamanho do ícone, se dissolvem nele
        var op = t < 0.06 ? t / 0.06 : t > 0.84 ? clamp(1 - (t - 0.84) / 0.14, 0, 1) : 1;
        el.style.opacity = op.toFixed(3);
        el.style.visibility = op < 0.002 ? 'hidden' : '';
      });
    }

    // fim: a pintura da cena final anda devagar por trás do texto
    if (pinturaFinal && grande.matches) pinturaFinal.style.setProperty('--pf', ((s.fim - 0.5) * -90).toFixed(2) + 'px');
  }

  function quadro() {
    medir();
    var mexeu = false;
    for (var k in s) {
      var dif = alvo[k] - s[k];
      if (Math.abs(dif) > 0.0004) { s[k] += dif * 0.14; mexeu = true; } else s[k] = alvo[k];
    }
    desenhar();
    if (mexeu || vistos.size && Date.now() - ultimoRolar < 200) requestAnimationFrame(quadro);
    else rodando = false;
  }
  var ultimoRolar = 0;
  function acorda() {
    ultimoRolar = Date.now();
    if (!rodando) { rodando = true; requestAnimationFrame(quadro); }
  }
  window.addEventListener('scroll', function () { if (vistos.size) acorda(); }, { passive: true });
  window.addEventListener('resize', function () { medirRota(); acorda(); });
  window.addEventListener('load', function () { medirRota(); acorda(); });

  // teclado: se o foco cai num app que não está na frente, a rolagem leva até ele
  if (palco) {
    palco.addEventListener('focusin', function (ev) {
      var i = salas.findIndex(function (el) { return el.contains(ev.target); });
      if (i < 0 || salas[i].hasAttribute('data-ativa')) return;
      var topo = palco.getBoundingClientRect().top + window.scrollY;
      var curso = palco.offsetHeight - window.innerHeight;
      window.scrollTo(0, topo + curso * (i / (salas.length - 1)));
      medir(); for (var k in s) s[k] = alvo[k]; desenhar();
    });
  }

  medirRota(); medir(); for (var k in s) s[k] = alvo[k]; desenhar();
  window.incipitMovimento = true; // só no fim: se algo acima quebrar, o cedo.js desarma o CSS de movimento no load
})();
