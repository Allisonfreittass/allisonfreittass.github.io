/* Allison Freitas — comportamento da página.
   Sem dependências além de rastros/atmosfera.js. O conteúdo aparece pronto;
   a atmosfera (floresta, estrada, chuva) é só ambiente e para com prefers-reduced-motion. */
(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var A = window.RastrosAtmosfera;

  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ─────────── Atmosfera ─────────── */
  if (A) {
    A.relogio($('#relogio'), 'America/Sao_Paulo');
    A.floresta($('#floresta'), 7);
    A.linhaDeSinal($('#estrada'));
    A.chuva($('#chuva'));
  }
  var SOM = {
    pt: { ligar: 'Ligar som de chuva', desligar: 'Desligar som de chuva' },
    en: { ligar: 'Turn on rain sound', desligar: 'Turn off rain sound' }
  };
  var som = A ? A.somDeChuva($('#som'), SOM.pt) : null;

  /* ─────────── Idioma ─────────── */
  var EN = {
    'skip': 'Skip to content',
    'nav.vision': 'Visão', 'nav.work': 'Traces', 'nav.path': 'Path', 'nav.contact': 'Contact',
    'sound': 'Rain',
    'cta.work': 'See the work', 'cta.cv': 'Résumé', 'cta.cvpdf': 'Résumé PDF',
    'cta.repo': 'View repository', 'cta.live': 'See it live', 'cta.code': 'Code', 'cta.contracts': 'Contracts', 'cta.ui': 'Interface',
    'cv.file': 'Allison_Freitas_Software_Engineer_CV.pdf',
    'hero.left': 'Software engineer<br>Full-stack · Backend · AI',
    'hero.right': 'Open to relocation<br>Netherlands · European Union',
    'hero.lede': 'I build systems that keep running <em>when nobody is watching</em>, from production APIs to agents with memory.',
    'hero.loop': 'System<br>running',
    'proof.apis': 'REST APIs in production at F2',
    'proof.systems': 'Own systems, open source',
    'proof.gb': 'SM83 opcodes validated',
    'proof.since': 'Coding since',
    'vision.title': '<em>Featured</em>',
    'vision.kicker': 'Personal research · 2026',
    'vision.status': 'Cognitive architecture · phases 0–6 and 9 built',
    'trait.vision.k': 'Trace · Introspection',
    'trait.vision': 'An agent born without a name that decides who it is.',
    'vision.lede': 'A persistent cognitive architecture around a swappable LLM: curated autobiographical memory, uncertainty-driven search, reflection and goals that survive across conversations.',
    'vision.note': 'The agent is born without a name and deliberates about its own. The system does not claim consciousness, feelings or life.',
    'vision.f0': 'Curated, opt-in memory', 'vision.f1': 'Curiosity with cited sources', 'vision.f2': 'Goals only run with approval',
    'vision.f3': 'Versioned, reversible adaptation', 'vision.f4': 'Self-hosted voice', 'vision.f5': 'Budget and cost per call',
    'vision.roadmap': 'Roadmap · phases 0–9',
    'legend.done': 'Done', 'legend.built': 'Built', 'legend.planned': 'Planned',
    'work.title': 'Traces', 'work.count': '05 tracks · side A',
    'work.intro': 'Every system I build leaves a trace of who I am. <em>The trait first, then the tech.</em>',
    'trait.auris.k': 'Trace · Listening', 'trait.auris': 'Listening without intruding: no bot joins the room.',
    'trait.gb.k': 'Trace · Nostalgia & precision', 'trait.gb': 'Going back to childhood, but demanding 498 out of 500.',
    'trait.thoth.k': 'Trace · Knowledge', 'trait.thoth': 'Only claim what has a source.',
    'trait.mb.k': 'Trace · Autonomy', 'trait.mb': 'Rules that enforce themselves, with nobody chasing.',
    'trait.hook.k': 'Trace · Care', 'trait.hook': 'Nothing entrusted to me gets lost.',
    'work.auris.kind': 'Desktop · Audio + LLM',
    'work.auris.desc': 'A sales-call copilot: summary, next steps and the follow-up already written. It transcribes on your own machine, and no bot joins the meeting.',
    'work.gb.kind': 'Emulator · Go',
    'work.gb.desc': 'A Game Boy (DMG) emulator in Go: full SM83 CPU, pixel-perfect PPU on dmg-acid2, 4-channel audio and battery saves.',
    'work.thoth.kind': 'SaaS · LLM',
    'work.thoth.desc': 'Train and chat with models over your own documents. Source-grounded RAG, async fine-tuning and recurring billing through Stripe.',
    'work.mb.kind': 'Web3 · Real estate',
    'work.mb.desc': 'Rentals where the contract is the system: Solidity keeps the status, applies a 10% late fee and closes the lease on its own.',
    'work.hook.kind': 'Infra · Go · in progress',
    'work.hook.desc': 'A self-hosted webhook gateway. It accepts events from any source and writes the event and its pending delivery in the same transaction before answering 202, so nothing gets lost. Next up: the redelivery worker with scheduled retries.',
    'work.open': 'All the code is open ↗',
    'path.title': 'Path', 'path.notes': 'Notes', 'path.stack': 'Stack',
    'path.f2.when': 'Mar 2025 — now',
    'path.f2.title': 'F2 Tecnologia · Full-Stack Engineer',
    'path.f2.desc': 'Two REST APIs in production, with webhooks connecting the platform to ERPs. Deploys on Cloudflare Workers and Pages. Automations with n8n and LLMs. Working in English with code review on GitHub.',
    'path.edu.title': 'B.Sc. Computer Science · UNIS-MG',
    'path.edu.desc': 'Completed at Centro Universitário do Sul de Minas.',
    'contact.kicker': 'Native Portuguese · fluent English',
    'contact.l1': "Let's", 'contact.l2': 'build.',
    'contact.lede': 'Got a system that needs to run without supervision? I want to hear about it.',
    'footer.note': 'Hand-written in HTML, CSS and JavaScript. No frameworks.'
  };

  var nodesText = $$('[data-i18n]');
  var nodesHtml = $$('[data-i18n-html]');
  var nodesHref = $$('[data-i18n-href]');
  var PT = { text: nodesText.map(function (n) { return n.textContent; }),
             html: nodesHtml.map(function (n) { return n.innerHTML; }),
             href: nodesHref.map(function (n) { return n.getAttribute('href'); }) };
  var langBtn = $('#lang');
  var currentLang = 'pt';

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  function setLang(lang) {
    var en = lang === 'en';
    nodesText.forEach(function (n, i) { var k = n.getAttribute('data-i18n'); n.textContent = en && EN[k] ? EN[k] : PT.text[i]; });
    nodesHtml.forEach(function (n, i) { var k = n.getAttribute('data-i18n-html'); n.innerHTML = en && EN[k] ? EN[k] : PT.html[i]; });
    nodesHref.forEach(function (n, i) { var k = n.getAttribute('data-i18n-href'); n.setAttribute('href', en && EN[k] ? EN[k] : PT.href[i]); });
    root.lang = en ? 'en' : 'pt-BR';
    if (langBtn) {
      langBtn.setAttribute('aria-label', en ? 'Mudar idioma para português' : 'Switch language to English');
      $$('[data-lang-opt]', langBtn).forEach(function (o) { o.classList.toggle('is-on', o.getAttribute('data-lang-opt') === (en ? 'en' : 'pt')); });
    }
    if (som) som.rotulos(en ? SOM.en : SOM.pt);
    currentLang = lang;
  }
  var saved = store('af-lang');
  setLang(saved || ((navigator.language || 'pt').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en'));
  if (langBtn) langBtn.addEventListener('click', function () {
    var next = currentLang === 'pt' ? 'en' : 'pt';
    setLang(next); store('af-lang', next);
  });

  /* ─────────── Item ativo do menu ─────────── */
  var navLinks = $$('.nav a');
  if ('IntersectionObserver' in window && navLinks.length) {
    var navIo = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.setAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id ? 'true' : 'false'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) { var s = $(a.getAttribute('href')); if (s) navIo.observe(s); });
  }
})();
