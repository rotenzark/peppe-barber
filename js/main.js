/* ===== Peppe Barber — main.js ===== */
(function () {
  'use strict';
  var root = document.documentElement, reduce = root.classList.contains('reduce-motion');
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  var intro = document.getElementById('intro');
  if (intro && !reduce) {
    document.body.style.overflow = 'hidden';
    var done = function () { intro.classList.add('is-done'); document.body.style.overflow = ''; setTimeout(function () { if (intro && intro.parentNode) intro.parentNode.removeChild(intro); }, 600); window.removeEventListener('click', done); };
    setTimeout(done, 1800); window.addEventListener('click', done);
  } else if (intro) { intro.parentNode && intro.parentNode.removeChild(intro); }
  var header = document.getElementById('siteHeader');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 40); };
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  var burger = document.getElementById('burger'), nav = document.getElementById('nav'), mq = window.matchMedia('(max-width:960px)'), lastFocus = null;
  function isMobile() { return mq.matches; }
  function setMenu(open) {
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    if (isMobile()) { nav.inert = !open; if (open) { lastFocus = document.activeElement; var f = nav.querySelector('a'); f && f.focus(); } else if (lastFocus) { lastFocus.focus(); } } else { nav.inert = false; }
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A' && isMobile()) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') setMenu(false); });
    var syncMq = function () { if (!isMobile()) { nav.classList.remove('open'); nav.inert = false; burger.setAttribute('aria-expanded', 'false'); } else { if (!nav.classList.contains('open')) nav.inert = true; } };
    mq.addEventListener ? mq.addEventListener('change', syncMq) : mq.addListener(syncMq); syncMq();
  }
  var reveals = [].slice.call(document.querySelectorAll('.reveal'));
  function showAll() { reveals.forEach(function (el) { el.classList.add('is-visible'); }); }
  if (reduce || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } }); }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
    var fired = false, wd = new IntersectionObserver(function () { fired = true; wd.disconnect(); }); wd.observe(document.body); setTimeout(function () { if (!fired) showAll(); }, 1500);
  }
  var HOURS = { 1: [], 2: [[540, 1200]], 3: [[540, 1200]], 4: [[540, 1200]], 5: [[540, 1200]], 6: [[540, 1200]], 0: [] };
  function romeNow() { return new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Rome' })); }
  function fmt(m) { var h = Math.floor(m / 60), mm = m % 60; return (h < 10 ? '0' : '') + h + ':' + (mm < 10 ? '0' : '') + mm; }
  function updateHours(lang) {
    var el = document.getElementById('hoursStatus'); if (!el) return;
    var now = romeNow(), day = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
    var wins = HOURS[day] || [], open = false, nc = null, no = null, nd = null;
    wins.forEach(function (w) { if (mins >= w[0] && mins < w[1]) { open = true; nc = w[1]; } });
    if (!open) { for (var i = 0; i < wins.length; i++) { if (mins < wins[i][0]) { no = wins[i][0]; break; } } }
    if (!open && no === null) { for (var d = 1; d <= 7; d++) { var x = (day + d) % 7; if ((HOURS[x] || []).length) { nd = { d: x, o: HOURS[x][0][0] }; break; } } }
    var t = { it: { open: 'Aperto ora', closes: 'chiude alle', closed: 'Chiuso ora', opens: 'apre oggi alle', opensDay: 'apre', days: ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'] }, en: { open: 'Open now', closes: 'closes at', closed: 'Closed now', opens: 'opens today at', opensDay: 'opens', days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] } }[lang] || {};
    var html;
    if (open) html = '<span class="dot"></span>' + t.open + ' · ' + t.closes + ' ' + fmt(nc);
    else if (no !== null) html = '<span class="dot"></span>' + t.closed + ' · ' + t.opens + ' ' + fmt(no);
    else if (nd) html = '<span class="dot"></span>' + t.closed + ' · ' + t.opensDay + ' ' + t.days[nd.d] + ' ' + fmt(nd.o);
    else html = '<span class="dot"></span>' + t.closed;
    el.className = 'hours__status ' + (open ? 'is-open' : 'is-closed'); el.innerHTML = html;
    document.querySelectorAll('.hours__table tr').forEach(function (r) { r.classList.toggle('today', parseInt(r.getAttribute('data-day'), 10) === day); });
  }
  var EN = {
    'skip': 'Skip to content', 'nav.about': 'The barbershop', 'nav.services': 'Services', 'nav.gallery': 'Gallery', 'nav.where': 'Where & hours', 'nav.reviews': 'Reviews', 'cta.book': 'Book',
    'hero.eyebrow': 'Barbershop · NoLo, Milan', 'hero.concept': 'Haircuts & shaves, for everyone.',
    'hero.lead': "A bright, modern barbershop in Casoretto, at the heart of NoLo. Cut, beard and shave done well, honest prices and a welcome that keeps clients coming back. Open to all.",
    'hero.cta2': 'Our services', 'hero.stat1': 'on Google · 89 reviews', 'hero.stat2': 'Via Casoretto 43', 'hero.stat3': 'LGBTQ+ friendly', 'hero.tag': 'Casoretto · NoLo',
    'story.label': 'The barbershop', 'story.title': 'The right cut, no worries.',
    'story.p1': "Peppe Barber is the barbershop on Via Casoretto: a modern space, warm lights, plants and the hands of people who know the craft. Cut, beard, old-school shave — with the care and friendliness clients mention in every review.",
    'story.p2': "Here what counts is the result and how you feel: a real welcome, honest prices and a place <strong>open to everyone</strong>. Whether you want your usual or a total change, there's always time to listen.",
    'story.chip1': 'Cut & beard', 'story.chip2': 'Old-school shave', 'story.chip3': 'LGBTQ+ friendly',
    'serv.label': 'Services', 'serv.title': 'Cut, beard, and the rest.',
    'serv.1t': 'Haircut', 'serv.1d': 'Tailored cuts, classic or modern, with the right styling for you.',
    'serv.2t': 'Beard & lines', 'serv.2d': 'Beard shaping, clean lines and face grooming.',
    'serv.3t': 'Cut + beard', 'serv.3d': 'The full package: cut and beard for a flawless look.',
    'serv.4t': 'Old-school shave', 'serv.4d': 'A hot-towel and razor shave, a grooming ritual to enjoy.',
    'serv.note': 'Honest prices, right for each service. For the current price list message us or check the online booking.',
    'gallery.label': 'Gallery', 'gallery.title': 'A look around the shop.',
    'where.label': 'Where & hours', 'where.title': 'On Via Casoretto, in NoLo.',
    'day.mon': 'Monday', 'day.tue': 'Tuesday', 'day.wed': 'Wednesday', 'day.thu': 'Thursday', 'day.fri': 'Friday', 'day.sat': 'Saturday', 'day.sun': 'Sunday', 'closed': 'Closed',
    'rev.label': 'Reviews', 'rev.title': "In our clients' words.",
    'book.label': 'Book', 'book.title': 'Drop by whenever.',
    'book.lead': "Book online or message us on WhatsApp: we'll find the first free slot. We'll be waiting on Via Casoretto.",
    'book.call': 'Call · 351 717 0857',
    'faq.title': 'Frequently asked questions',
    'faq.q1': 'What do you do?', 'faq.a1': "A barbershop for men: haircut, beard, old-school shave, lines and grooming. A modern, relaxed space, welcoming to everyone — LGBTQ+ friendly.",
    'faq.q2': 'How do I book?', 'faq.a2': 'You can book online or message us on WhatsApp at 351 717 0857. We find the first free slot.',
    'faq.q3': 'Where are you and what are your hours?', 'faq.a3': 'On Via Casoretto 43, in NoLo. Open Tuesday to Saturday 9 to 20. Closed Monday and Sunday.',
    'faq.q4': 'How much is a haircut?', 'faq.a4': 'We keep honest prices, right for each service. For the current list message us or check the online booking.',
    'footer.where': 'Where we are', 'footer.hours': 'Tue–Sat 9–20 · Mon & Sun closed', 'footer.book': 'Book', 'footer.friendly': 'Open to everyone · LGBTQ+ friendly', 'footer.credit': 'Demo website — Bespoke Studio',
    'ab.call': 'Call', 'ab.dir': 'Directions'
  };
  var IT = {};
  [].slice.call(document.querySelectorAll('[data-i18n]')).forEach(function (el) { IT[el.getAttribute('data-i18n')] = el.innerHTML; });
  function applyLang(lang) {
    var dict = lang === 'en' ? EN : IT;
    [].slice.call(document.querySelectorAll('[data-i18n]')).forEach(function (el) { var k = el.getAttribute('data-i18n'); if (dict[k] != null) el.innerHTML = dict[k]; });
    root.setAttribute('lang', lang);
    var it = document.querySelector('.lang__it'), en = document.querySelector('.lang__en');
    if (it && en) { it.classList.toggle('is-active', lang === 'it'); en.classList.toggle('is-active', lang === 'en'); }
    var lt = document.getElementById('langToggle'); if (lt) lt.setAttribute('aria-label', lang === 'it' ? 'Switch language to English' : 'Passa all\'italiano');
    try { localStorage.setItem('pb-lang', lang); } catch (e) {}
    updateHours(lang);
  }
  var langToggle = document.getElementById('langToggle'), curLang = 'it';
  try { curLang = localStorage.getItem('pb-lang') || 'it'; } catch (e) {}
  if (langToggle) langToggle.addEventListener('click', function () { applyLang(root.getAttribute('lang') === 'it' ? 'en' : 'it'); });
  applyLang(curLang);
  setInterval(function () { updateHours(root.getAttribute('lang')); }, 60000);
  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lightboxImg'), lbClose = document.getElementById('lightboxClose'), lbLast = null;
  function openLb(src, alt) { lbImg.src = src; lbImg.alt = alt || ''; lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); lbLast = document.activeElement; lbClose.focus(); document.body.style.overflow = 'hidden'; }
  function closeLb() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); lbImg.src = ''; document.body.style.overflow = ''; lbLast && lbLast.focus(); }
  [].slice.call(document.querySelectorAll('.shot')).forEach(function (btn) { btn.addEventListener('click', function () { var img = btn.querySelector('img'); openLb(btn.getAttribute('data-full'), img ? img.alt : ''); }); });
  lbClose && lbClose.addEventListener('click', closeLb);
  lb && lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });
})();
