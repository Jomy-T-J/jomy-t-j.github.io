/* main.js - replacement. Scroll reveals, stagger, counters, theme toggle, footer quote. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Theme toggle (nav.js is not touched; remove this block if nav.js already handles the toggle) */
  d.querySelectorAll('.theme-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('mk-theme', next); } catch (e) {}
      b.setAttribute('aria-label', next === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    });
  });

  /* Scroll reveal */
  var sel = '.fade-up,.fade-left,.fade-right,.scale-in';
  var els = Array.prototype.slice.call(d.querySelectorAll(sel));
  d.querySelectorAll('[data-stagger]').forEach(function (g) {
    var step = parseInt(g.getAttribute('data-stagger'), 10) || 80;
    g.querySelectorAll(sel).forEach(function (c, i) { c.style.transitionDelay = (i * step) + 'ms'; });
  });
  function show(el) {
    ['visible', 'in-view', 'is-visible', 'revealed', 'show'].forEach(function (c) { el.classList.add(c); });
    el.style.opacity = '1'; el.style.transform = 'none';
  }
  if (!('IntersectionObserver' in window) || reduce) { els.forEach(show); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () { els.forEach(show); }, 4000); /* safety net */
  }

  /* Counters */
  d.querySelectorAll('[data-count]').forEach(function (n) {
    var target = parseInt(n.getAttribute('data-count'), 10), suf = n.getAttribute('data-suffix') || '';
    if (isNaN(target) || reduce || !('IntersectionObserver' in window)) return;
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        co.unobserve(n);
        var t0 = null;
        (function step(t) {
          if (!t0) t0 = t;
          var p = Math.min((t - t0) / 1200, 1);
          n.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suf : '');
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
      });
    }, { threshold: 0.4 });
    co.observe(n);
  });


  /* Nav shrink on scroll */
  var nav = d.querySelector('.nav');
  function onScroll() { if (nav) nav.classList.toggle('nav--scrolled', window.scrollY > 40); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  /* Timeline: light up dots, grow the gold progress line */
  var tl = d.querySelector('.timeline');
  if (tl) {
    var items = tl.querySelectorAll('.timeline-item');
    var prog = d.createElement('div'); prog.className = 'timeline-progress'; tl.appendChild(prog);
    function tlUpdate() {
      var r = tl.getBoundingClientRect(), mid = window.innerHeight * 0.6;
      prog.style.height = Math.max(0, Math.min(r.height, mid - r.top)) + 'px';
      items.forEach(function (it) { if (it.getBoundingClientRect().top < mid) it.classList.add('lit'); });
    }
    tlUpdate(); window.addEventListener('scroll', tlUpdate, { passive: true }); window.addEventListener('resize', tlUpdate);
  }

  /* Cursor spotlight on cards (desktop) */
  d.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest('.edu-card,.cert-card,.achievement-card,.testimonial-card,.audience-card,.timeline-card');
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  /* Footer quote */
  var quotes = [
    ['The illiterate of the 21st century will not be those who cannot read and write, but those who cannot learn, unlearn, and relearn.', 'Alvin Toffler'],
    ['Education is the most powerful weapon which you can use to change the world.', 'Nelson Mandela'],
    ['Peace is not merely the absence of war; it is the presence of justice.', 'attributed to Martin Luther King Jr.']
  ];
  var q = quotes[Math.floor(Math.random() * quotes.length)];
  var qt = d.querySelector('.footer-quote-text'), qa = d.querySelector('.footer-quote-author');
  if (qt) qt.textContent = '\u201C' + q[0] + '\u201D';
  if (qa) qa.textContent = '\u2014 ' + q[1];
})();
