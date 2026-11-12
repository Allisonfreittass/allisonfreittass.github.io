/* Rastros — atmosfera. Script clássico, sem dependências: define window.RastrosAtmosfera.
   Tudo respeita prefers-reduced-motion (desenha um quadro parado) e lê as cores dos tokens CSS. */
(function (global) {
  'use strict';
  var still = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = function () { return Math.min(2, global.devicePixelRatio || 1); };
  var token = function (name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  };

  /* Relógio local: relogio(el, 'America/Sao_Paulo') */
  function relogio(el, timeZone) {
    if (!el) return;
    var tick = function () {
      el.textContent = new Date().toLocaleTimeString('pt-BR', { timeZone: timeZone || 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' });
    };
    tick(); return setInterval(tick, 15000);
  }

  /* Floresta de pinheiros em camadas dentro de um <svg viewBox="0 0 1600 360">.
     As cores das camadas vêm de --fundo-hover, --fundo-elevado e --fundo (de trás para a frente). */
  function floresta(svg, seed) {
    if (!svg) return;
    var ns = 'http://www.w3.org/2000/svg', s = seed || 7;
    var rnd = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
    var pine = function (x, base, h, w) {
      var n = 8, step = h / (n + 1), W = w / 2, L = [], R = [];
      for (var k = 0; k < n; k++) {
        var yk = base - step * k - step * .3, o = W * (1 - k / n) * (.85 + rnd() * .3);
        L.push([x - o, yk], [x - o * .3, yk - step * 1.25]);
        R.push([x + o, yk + step * .1], [x + o * .3, yk - step * 1.2]);
      }
      var p = 'M' + (x - W * .12) + ' ' + base;
      L.forEach(function (q) { p += ' L' + q[0].toFixed(1) + ' ' + q[1].toFixed(1); });
      p += ' L' + x + ' ' + (base - h);
      R.reverse().forEach(function (q) { p += ' L' + q[0].toFixed(1) + ' ' + q[1].toFixed(1); });
      return p + ' L' + (x + W * .12) + ' ' + base + 'Z';
    };
    var layers = [
      { cls: 'pinheiros-fundo', base: 230, hMin: 120, hMax: 210, gap: 26 },
      { cls: 'pinheiros-meio', base: 280, hMin: 170, hMax: 270, gap: 34 },
      { cls: 'pinheiros-frente', base: 330, hMin: 210, hMax: 340, gap: 46 }
    ];
    layers.forEach(function (Ly) {
      var d = '', x = -20;
      while (x < 1640) {
        var h = Ly.hMin + rnd() * (Ly.hMax - Ly.hMin);
        d += pine(x, Ly.base + rnd() * 18, h, h * .3);
        x += Ly.gap * (.55 + rnd() * .8);
      }
      d += 'M0 ' + Ly.base + ' H1600 V360 H0 Z';
      var path = document.createElementNS(ns, 'path');
      path.setAttribute('d', d); path.setAttribute('class', Ly.cls);
      svg.appendChild(path);
    });
  }

  /* A estrada à noite: linha contínua em --tinta com a lanterna (--lanterna) correndo nela. */
  function linhaDeSinal(cv) {
    if (!cv || !cv.getContext) return;
    var cx = cv.getContext('2d'), t = 0, visible = true;
    var size = function () { var r = dpr(); cv.width = cv.clientWidth * r; cv.height = cv.clientHeight * r; };
    size(); global.addEventListener('resize', size);
    if ('IntersectionObserver' in global) new IntersectionObserver(function (e) {
      var was = visible; visible = e[0].isIntersecting; if (visible && !was && !still) requestAnimationFrame(draw);
    }).observe(cv);
    function draw() {
      var r = dpr(), w = cv.width, h = cv.height, mid = h / 2, head = (t * .09) % 1, hx = 0, hy = mid;
      var ink = token('--tinta', '#E6E9E6'), red = token('--lanterna', '#E0483F');
      cx.clearRect(0, 0, w, h);
      var g = cx.createLinearGradient(0, 0, w, 0);
      cx.globalAlpha = 1; cx.lineWidth = 1.2 * r;
      g.addColorStop(0, 'transparent'); g.addColorStop(.12, ink); g.addColorStop(.88, ink); g.addColorStop(1, 'transparent');
      cx.strokeStyle = g; cx.beginPath();
      for (var x = 0; x <= w; x += 2) {
        var u = x / w, env = Math.exp(-Math.pow((u - .5) / .22, 2)) * .85 + .08;
        var y = mid + Math.sin(u * 40 + t * 2) * Math.sin(u * 6 - t * .6) * env * h * .42 + Math.sin(u * 130 + t * 5) * env * h * .035;
        if (x) cx.lineTo(x, y); else cx.moveTo(x, y);
        if (Math.abs(u - head) < .0025) { hx = x; hy = y; }
      }
      cx.globalAlpha = .8; cx.stroke(); cx.globalAlpha = 1;
      var tg = cx.createLinearGradient(hx - 90 * r, 0, hx, 0);
      tg.addColorStop(0, 'transparent'); tg.addColorStop(1, red);
      cx.globalAlpha = .55; cx.strokeStyle = tg; cx.lineWidth = 2 * r;
      cx.beginPath(); cx.moveTo(hx - 90 * r, hy); cx.lineTo(hx, hy); cx.stroke(); cx.globalAlpha = 1;
      cx.fillStyle = red; cx.shadowColor = red; cx.shadowBlur = 16 * r;
      cx.beginPath(); cx.arc(hx, hy, 3 * r, 0, 7); cx.fill(); cx.shadowBlur = 0;
      if (!still && visible) { t += .016; requestAnimationFrame(draw); }
    }
    draw();
  }

  /* Chuva fina num canvas fixo (position:fixed; inset:0; pointer-events:none). */
  function chuva(cv) {
    if (!cv || !cv.getContext || still) return;
    var cx = cv.getContext('2d'), drops = [];
    var size = function () {
      var r = dpr(); cv.width = global.innerWidth * r; cv.height = global.innerHeight * r;
      var n = Math.round(global.innerWidth * global.innerHeight / 9000); drops = [];
      for (var i = 0; i < n; i++) drops.push({ x: Math.random() * cv.width, y: Math.random() * cv.height, l: (8 + Math.random() * 16) * r, v: (7 + Math.random() * 8) * r, a: .05 + Math.random() * .14 });
    };
    size(); global.addEventListener('resize', size);
    /* Leve de propósito: 3 traços por quadro (gotas agrupadas por opacidade), a 30 qps,
       e nada enquanto a aba está escondida. Assim a rolagem suave nunca fica sem quadros. */
    var rgb = '200,218,222', alphas = [.07, .12, .18], last = 0;
    var bucket = function (a) { return a < .09 ? 0 : a < .15 ? 1 : 2; };
    (function frame(now) {
      requestAnimationFrame(frame);
      if (document.hidden || now - last < 33) return;
      var k = last ? Math.min(3, (now - last) / 16.7) : 2; last = now;
      cx.clearRect(0, 0, cv.width, cv.height); cx.lineWidth = dpr() * .8;
      for (var b = 0; b < 3; b++) {
        cx.strokeStyle = 'rgba(' + rgb + ',' + alphas[b] + ')'; cx.beginPath();
        for (var i = 0; i < drops.length; i++) {
          var d = drops[i]; if (bucket(d.a) !== b) continue;
          cx.moveTo(d.x, d.y); cx.lineTo(d.x - d.l * .18, d.y + d.l);
          d.y += d.v * k; d.x -= d.v * .18 * k;
          if (d.y > cv.height) { d.y = -d.l; d.x = Math.random() * cv.width * 1.1; }
        }
        cx.stroke();
      }
    })(0);
  }

  /* Som de chuva gerado no navegador (nada é baixado). Liga e desliga num <button aria-pressed>. */
  function somDeChuva(btn, rotulos) {
    if (!btn) return;
    var ac, gain, labels = rotulos || { ligar: 'Ligar som de chuva', desligar: 'Desligar som de chuva' };
    var start = function () {
      var AC = global.AudioContext || global.webkitAudioContext; if (!AC) return false;
      ac = new AC();
      var len = ac.sampleRate * 4, buf = ac.createBuffer(2, len, ac.sampleRate);
      for (var ch = 0; ch < 2; ch++) {
        var data = buf.getChannelData(ch), last = 0;
        for (var i = 0; i < len; i++) { var white = Math.random() * 2 - 1; last = (last + .04 * white) / 1.04; data[i] = last * 3.2 + white * .06; }
      }
      var src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
      var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800;
      var hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 120;
      gain = ac.createGain(); gain.gain.value = 0;
      src.connect(hp); hp.connect(lp); lp.connect(gain); gain.connect(ac.destination); src.start();
      return true;
    };
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', labels.ligar);
    btn.addEventListener('click', function () {
      var on = btn.getAttribute('aria-pressed') !== 'true';
      if (!ac && !start()) return;
      ac.resume();
      gain.gain.setTargetAtTime(on ? .5 : 0, ac.currentTime, .6);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? labels.desligar : labels.ligar);
    });
    return { rotulos: function (r) { labels = r; btn.setAttribute('aria-label', btn.getAttribute('aria-pressed') === 'true' ? r.desligar : r.ligar); } };
  }

  global.RastrosAtmosfera = { relogio: relogio, floresta: floresta, linhaDeSinal: linhaDeSinal, chuva: chuva, somDeChuva: somDeChuva };
})(window);
