(() => {
  'use strict';

  /* ---------- Textos ---------- */
  const T = {
    pt: {
      'meta.title': 'Allison Freitas, engenheiro de software',
      'meta.desc': 'Engenheiro de software full-stack. APIs em produção, integrações com ERPs e agentes de IA com memória.',
      'skip': 'Pular para o conteúdo',
      'nav.aria': 'Seções', 'lang.aria': 'Idioma',
      'nav.colecao': 'Coleção', 'nav.percurso': 'Percurso', 'nav.contato': 'Contato',
      'hero.lead': 'Engenheiro de software. Construo sistemas que continuam rodando quando ninguém está olhando: APIs em produção, integrações com ERPs e agentes de IA com memória.',
      'hero.cta': 'Ver a coleção',
      'hero.cv': 'Baixar currículo (PDF)',
      'hero.now': 'Agora em Varginha, MG',
      'stats.aria': 'Em números',
      'stats.1': 'APIs REST em produção na F2 Tecnologia',
      'stats.2': 'sistemas open-source próprios',
      'stats.3': 'opcodes SM83 validados no emulador de Game Boy',
      'stats.4': 'o ano em que comecei a programar',
      'visao.kicker': 'A peça principal',
      'visao.desc': 'Uma arquitetura cognitiva persistente em volta de um LLM substituível: memória autobiográfica curada, busca guiada por incerteza, reflexão e metas que sobrevivem entre conversas. Pesquisa pessoal, em construção desde 2026.',
      'visao.dt1': 'Back-end', 'visao.dt2': 'Interface', 'visao.dt3': 'Execução',
      'visao.cta': 'Ver o repositório',
      'cv.file': 'Allison_Freitas_Engenheiro_Software_CV_PT.pdf',
      'cta.live': 'Ver funcionando', 'cta.code': 'Código', 'cta.contracts': 'Contratos', 'cta.ui': 'Interface',
      'road.title': 'Roteiro',
      'road.note': 'Fases 0 a 6 e 9 construídas. Fases 7 e 8 vêm a seguir.',
      'road.aria': 'Fases do V.I.S.A.O.',
      'road.built': 'construída', 'road.next': 'a seguir',
      'col.title': 'Coleção', 'col.all': 'Todo o código está aberto no GitHub',
      'p.auris.kind': 'App desktop, áudio e LLM',
      'p.auris.desc': 'Copiloto para calls de vendas: transcreve localmente e entrega resumo, próximos passos e rascunho de follow-up.',
      'p.gb.kind': 'Emulador em Go',
      'p.gb.desc': 'Emulador DMG com CPU SM83 completa, PPU fiel ao pixel, áudio de 4 canais e saves com bateria.',
      'p.gb.tech': 'Go, Ebitengine, MBC1/2/3/5, testes Blargg',
      'p.thoth.kind': 'SaaS com LLM',
      'p.thoth.desc': 'Converse e treine sobre os seus próprios documentos, com RAG ancorado em fontes, fine-tuning assíncrono e cobrança via Stripe.',
      'p.myblock.kind': 'Web3 para aluguel de imóveis',
      'p.myblock.desc': 'Contratos de aluguel executados em Solidity, com multa de 10% por atraso e rescisão automática.',
      'p.webhook.kind': 'Infraestrutura, em andamento',
      'p.webhook.desc': 'Gateway de webhooks self-hosted que grava cada evento de forma atômica antes de responder. Worker de reentrega a caminho.',
      'per.title': 'Percurso',
      'per.1.date': '2022 a 2025', 'per.1.title': 'Ciência da Computação', 'per.1.desc': 'Bacharelado concluído no UNIS-MG.',
      'per.2.date': 'mar 2025 até hoje',
      'per.2.desc': 'Full-Stack Engineer. Duas APIs REST em produção com webhooks ligando a plataforma a ERPs, deploy em Cloudflare Workers e Pages, automações com n8n e LLMs.',
      'per.3.date': 'a seguir', 'per.3.title': 'Europa', 'per.3.desc': 'Aberto a realocação para a Holanda e a União Europeia.',
      'stack.title': 'Com o que eu trabalho',
      'stack.1': 'Linguagens', 'stack.2': 'Back-end e dados', 'stack.3': 'Front-end e desktop',
      'stack.4': 'Infra e automação', 'stack.5': 'IA', 'stack.6': 'Idiomas',
      'stack.6v': 'Português nativo, inglês fluente',
      'ct.title': 'Tem um sistema que precisa rodar sem supervisão?',
      'ct.lead': 'Me conte o que ele precisa fazer.',
      'ct.cv': 'Currículo', 'ct.cvnote': 'PDF, em português',
      'ft.made': '© 2026 Allison Freitas. Escrito à mão em HTML, CSS e JavaScript.',
      'ft.song': 'Trilha da madrugada: Pearls, de Sade.'
    },
    en: {
      'meta.title': 'Allison Freitas, software engineer',
      'meta.desc': 'Full-stack software engineer. Production APIs, ERP integrations and AI agents with memory.',
      'skip': 'Skip to content',
      'nav.aria': 'Sections', 'lang.aria': 'Language',
      'nav.colecao': 'Collection', 'nav.percurso': 'Journey', 'nav.contato': 'Contact',
      'hero.lead': 'Software engineer. I build systems that keep running when no one is watching: production APIs, ERP integrations and AI agents with memory.',
      'hero.cta': 'See the collection',
      'hero.cv': 'Download résumé (PDF)',
      'hero.now': 'Now in Varginha, Brazil',
      'stats.aria': 'In numbers',
      'stats.1': 'REST APIs in production at F2 Tecnologia',
      'stats.2': 'open-source systems of my own',
      'stats.3': 'SM83 opcodes validated in my Game Boy emulator',
      'stats.4': 'the year I started programming',
      'visao.kicker': 'The centerpiece',
      'visao.desc': 'A persistent cognitive architecture built around a swappable LLM: curated autobiographical memory, uncertainty-driven search, reflection and goals that persist across conversations. Personal research, under construction since 2026.',
      'visao.dt1': 'Back end', 'visao.dt2': 'Interface', 'visao.dt3': 'Runtime',
      'visao.cta': 'View the repository',
      'cv.file': 'Allison_Freitas_Software_Engineer_CV.pdf',
      'cta.live': 'See it live', 'cta.code': 'Code', 'cta.contracts': 'Contracts', 'cta.ui': 'Interface',
      'road.title': 'Roadmap',
      'road.note': 'Phases 0 to 6 and 9 are built. Phases 7 and 8 come next.',
      'road.aria': 'V.I.S.A.O. phases',
      'road.built': 'built', 'road.next': 'next',
      'col.title': 'Collection', 'col.all': 'All the code is open on GitHub',
      'p.auris.kind': 'Desktop app, audio and LLM',
      'p.auris.desc': 'A sales-call copilot: transcribes locally and delivers a summary, next steps and a follow-up draft.',
      'p.gb.kind': 'Emulator in Go',
      'p.gb.desc': 'DMG emulator with a complete SM83 CPU, pixel-accurate PPU, 4-channel audio and battery saves.',
      'p.gb.tech': 'Go, Ebitengine, MBC1/2/3/5, Blargg tests',
      'p.thoth.kind': 'LLM SaaS',
      'p.thoth.desc': 'Chat with and train on your own documents, with source-grounded RAG, async fine-tuning and Stripe billing.',
      'p.myblock.kind': 'Web3 for property rentals',
      'p.myblock.desc': 'Rental contracts enforced in Solidity, with a 10% late fee and automatic termination.',
      'p.webhook.kind': 'Infrastructure, in progress',
      'p.webhook.desc': 'A self-hosted webhook gateway that stores every event atomically before responding. Redelivery worker on the way.',
      'per.title': 'Journey',
      'per.1.date': '2022 to 2025', 'per.1.title': 'Computer Science', 'per.1.desc': "Bachelor's degree completed at UNIS-MG.",
      'per.2.date': 'Mar 2025 to present',
      'per.2.desc': 'Full-Stack Engineer. Two REST APIs in production with webhooks connecting the platform to ERPs, deployed on Cloudflare Workers and Pages, with n8n and LLM automations.',
      'per.3.date': 'next', 'per.3.title': 'Europe', 'per.3.desc': 'Open to relocating to the Netherlands and the European Union.',
      'stack.title': 'What I work with',
      'stack.1': 'Languages', 'stack.2': 'Back end and data', 'stack.3': 'Front end and desktop',
      'stack.4': 'Infra and automation', 'stack.5': 'AI', 'stack.6': 'Spoken languages',
      'stack.6v': 'Native Portuguese, fluent English',
      'ct.title': 'Have a system that needs to run unsupervised?',
      'ct.lead': 'Tell me what it needs to do.',
      'ct.cv': 'Résumé', 'ct.cvnote': 'PDF, in English',
      'ft.made': '© 2026 Allison Freitas. Hand-written in HTML, CSS and JavaScript.',
      'ft.song': 'Late-night soundtrack: Pearls, by Sade.'
    }
  };

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  let lang = store.get('lang') || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');

  /* ---------- Roteiro do V.I.S.A.O. ---------- */
  const BUILT = [0, 1, 2, 3, 4, 5, 6, 9];
  function renderPhases() {
    const ol = document.querySelector('.phases');
    if (!ol) return;
    ol.textContent = '';
    for (let n = 0; n < 10; n++) {
      const done = BUILT.includes(n);
      const li = document.createElement('li');
      const dot = document.createElement('span');
      dot.className = done ? 'pearl' : 'pearl pearl-open';
      dot.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.textContent = String(n);
      const sr = document.createElement('span');
      sr.className = 'sr';
      sr.textContent = ' ' + T[lang][done ? 'road.built' : 'road.next'];
      label.appendChild(sr);
      li.append(dot, label);
      ol.appendChild(li);
    }
  }

  function applyLang(next) {
    lang = T[next] ? next : 'pt';
    const dict = T[lang];
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const v = dict[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const v = dict[el.dataset.i18nAria];
      if (v != null) el.setAttribute('aria-label', v);
    });
    document.querySelectorAll('[data-i18n-href]').forEach((el) => {
      const v = dict[el.dataset.i18nHref];
      if (v != null) el.setAttribute('href', v);
    });
    document.querySelectorAll('[data-i18n-content]').forEach((el) => {
      const v = dict[el.dataset.i18nContent];
      if (v != null) el.setAttribute('content', v);
    });
    document.querySelectorAll('[data-lang]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    renderPhases();
    updateClock();
    store.set('lang', lang);
  }

  document.querySelectorAll('[data-lang]').forEach((b) => {
    b.addEventListener('click', () => applyLang(b.dataset.lang));
  });

  /* ---------- Relógio de Varginha ---------- */
  const clockEl = document.querySelector('[data-clock]');
  function updateClock() {
    if (!clockEl) return;
    try {
      clockEl.textContent = new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-GB', {
        timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit'
      }).format(new Date());
    } catch (e) { /* ignore */ }
  }
  setInterval(updateClock, 10000);

  applyLang(lang);

  /* ---------- Fios, pérolas e a lanterna ---------- */
  const hero = document.querySelector('.hero');
  const cv = document.querySelector('.hero-canvas');
  if (!hero || !cv) return;
  const ctx = cv.getContext('2d');
  const off = document.createElement('canvas');
  const o = off.getContext('2d');
  if (!ctx || !o) return;

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ACCENT = [184, 153, 90];
  let W = 0, H = 0, dpr = 1;
  let tx = 0, ty = 0, inside = false, lx = -1, ly = -1;
  let visible = true, raf = 0, drawnStatic = false;
  const t0 = performance.now();

  const dust = Array.from({ length: 160 }, () => ({
    x: Math.random(), y: Math.random(), s: Math.random() * 1.3 + 0.4,
    p: Math.random() * 6.283, v: 0.003 + Math.random() * 0.008
  }));

  function fit() {
    const r = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    cv.width = off.width = w;
    cv.height = off.height = h;
    cv.style.width = r.width + 'px';
    cv.style.height = r.height + 'px';
    W = r.width; H = r.height;
    drawnStatic = false;
  }

  function yAt(i, N, x, t) {
    const u = x / W;
    const k = i / (N - 1) - 0.5;
    const c = H * (0.36 + 0.16 * Math.sin(u * 2.1 + t * 0.1) + 0.05 * Math.sin(u * 5.1 - t * 0.15));
    const tw = Math.cos(u * 2.8 + t * 0.08 + 0.6);
    const spread = H * (0.26 + 0.1 * Math.sin(u * 1.7 - t * 0.07));
    return c + k * spread * tw + Math.sin(u * 9 + i * 0.35 + t * 0.35) * 3 * (1 - Math.abs(tw));
  }

  const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';

  function draw(t, real, anim) {
    if (!W || !H) return;
    const p = anim ? Math.min(1, real / 3.4) : 1;
    const e = 1 - Math.pow(1 - p, 3);
    const xmax = W * e;

    // A lanterna segue o cursor; sem cursor, passeia sozinha.
    const ax = W * (0.62 + 0.22 * Math.sin(t * 0.13));
    const ay = H * (0.36 + 0.16 * Math.sin(t * 0.19 + 1));
    const gx = inside && anim ? tx : (anim ? ax : W * 0.66);
    const gy = inside && anim ? ty : (anim ? ay : H * 0.36);
    if (lx < 0 || !anim) { lx = gx; ly = gy; }
    lx += (gx - lx) * 0.07;
    ly += (gy - ly) * 0.07;
    const R = Math.max(W, H) * 0.34;

    const N = 60, step = 6;
    const paths = [];
    for (let i = 0; i < N; i++) {
      const path = new Path2D();
      for (let x = -8; x <= xmax + step; x += step) {
        const y = yAt(i, N, x, t);
        if (x === -8) path.moveTo(x, y); else path.lineTo(x, y);
      }
      paths.push(path);
    }

    // O salão no escuro
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < N; i++) {
      const brass = i % 10 === 5;
      ctx.strokeStyle = brass ? rgba(ACCENT, 0.16) : 'rgba(233,228,218,0.055)';
      ctx.lineWidth = brass ? 1 : 0.6;
      ctx.stroke(paths[i]);
    }
    const strands = [8, 17, 26, 33, 42, 51];
    const pearls = [];
    for (let s = 0; s < strands.length; s++) {
      for (let j = 0; j < 3; j++) {
        const u = ((s * 0.173 + j * 0.33) + (anim ? t : 14) * 0.01 * (1 + s * 0.12)) % 1;
        const px = u * W;
        if (px > xmax) continue;
        pearls.push({ x: px, y: yAt(strands[s], N, px, t), r: 2.6 + ((s + j) % 3) * 1.2 });
      }
    }
    for (const pr of pearls) {
      ctx.beginPath(); ctx.arc(pr.x, pr.y, pr.r, 0, 6.2832);
      ctx.fillStyle = 'rgba(70,66,60,0.7)'; ctx.fill();
    }

    // O que a lanterna revela
    o.setTransform(dpr, 0, 0, dpr, 0, 0);
    o.globalCompositeOperation = 'source-over';
    o.clearRect(0, 0, W, H);
    for (let i = 0; i < N; i++) {
      const k = Math.abs(i / (N - 1) - 0.5);
      const brass = i % 10 === 5;
      o.strokeStyle = brass ? rgba(ACCENT, 0.95) : 'rgba(240,234,222,' + (0.3 + 0.45 * (1 - k * 1.6)).toFixed(3) + ')';
      o.lineWidth = brass ? 1.1 : 0.7;
      o.stroke(paths[i]);
    }
    for (const pr of pearls) {
      o.beginPath(); o.arc(pr.x, pr.y, pr.r * 4, 0, 6.2832);
      o.fillStyle = 'rgba(245,238,224,0.10)'; o.fill();
      const g = o.createRadialGradient(pr.x - pr.r * 0.35, pr.y - pr.r * 0.4, pr.r * 0.1, pr.x, pr.y, pr.r);
      g.addColorStop(0, 'rgba(255,253,248,1)');
      g.addColorStop(0.45, 'rgba(232,225,211,0.97)');
      g.addColorStop(1, 'rgba(140,131,118,0.95)');
      o.beginPath(); o.arc(pr.x, pr.y, pr.r, 0, 6.2832);
      o.fillStyle = g; o.fill();
    }
    for (const q of dust) {
      const x = ((q.x + (anim ? t : 14) * q.v * 0.3) % 1) * W;
      if (x > xmax) continue;
      const y = q.y * H + Math.sin(t * 0.3 + q.p) * 6;
      o.fillStyle = 'rgba(245,238,224,' + (0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.8 + q.p))).toFixed(3) + ')';
      o.fillRect(x, y, q.s, q.s);
    }
    o.globalCompositeOperation = 'destination-in';
    const m = o.createRadialGradient(lx, ly, 0, lx, ly, R);
    m.addColorStop(0, 'rgba(0,0,0,1)');
    m.addColorStop(0.45, 'rgba(0,0,0,0.6)');
    m.addColorStop(1, 'rgba(0,0,0,0)');
    o.fillStyle = m;
    o.fillRect(0, 0, W, H);
    o.globalCompositeOperation = 'source-over';

    // A luz em si, quase imperceptível
    const glow = ctx.createRadialGradient(lx, ly, 0, lx, ly, R * 1.1);
    glow.addColorStop(0, 'rgba(240,230,210,' + (0.07 * e).toFixed(3) + ')');
    glow.addColorStop(1, 'rgba(240,230,210,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = e;
    ctx.drawImage(off, 0, 0);
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    raf = 0;
    if (reduce) {
      if (!drawnStatic) { draw(14, 99, false); drawnStatic = true; }
      return;
    }
    if (!visible) return;
    const real = (now - t0) / 1000;
    draw(real + 6, real, true);
    raf = requestAnimationFrame(loop);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

  hero.addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect();
    tx = e.clientX - r.left; ty = e.clientY - r.top; inside = true;
  });
  hero.addEventListener('pointerleave', () => { inside = false; });

  fit();
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => { fit(); kick(); }).observe(hero);
  } else {
    window.addEventListener('resize', () => { fit(); kick(); });
  }
  // Só anima enquanto o hero está na tela
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) kick();
    }).observe(hero);
  }
  kick();
})();
