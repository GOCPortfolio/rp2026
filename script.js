/* =========================================================
   Prince Richard & Princess Precious | Royal Day
   ALL editable text and settings live in CONFIG below.
   The app code underneath should never need editing.
   ========================================================= */
const CONFIG = {
  siteUrl: 'https://gocportfolio.github.io/rp2026/',

  seal: 'R & P',
  hashtag: '#26.12.26',
  tagline: 'Royal Day',
  city: 'Yola · Adamawa State',
  coupleNames: 'Prince Richard & Princess Precious',

  bride: {
    hero: 'Princess Precious',
    title: 'Princess',
    given: 'Precious',
    surname: 'Ayuba Bashafa',
    parents: 'Daughter of the late Baba Ayuba Bajika (Ba’ashafa)'
  },
  groom: {
    hero: 'Prince Richard',
    title: 'Prince',
    given: 'Richard',
    surname: 'Christopher',
    parents: 'Son of the late Supol Chief Christopher Nimfas Vauyi (Myekori)'
  },

  dateShort: 'Saturday · 26th December',
  dateLong: 'Saturday, 26th December 2026',
  timeLabel: '9:30 AM',

  event: {
    startISO: '2026-12-26T09:30:00+01:00',   // Africa/Lagos (WAT, UTC+1)
    hours: 6,
    title: 'Prince Richard & Princess Precious | Royal Day Wedding',
    description: 'Wedding Solemnization and Holy Matrimony of Prince Richard & Princess Precious (#26.12.26). Colour code: Black, White & Gold. Reception follows immediately at the Adamawa Television (ATV) Yola reception ground.'
  },

  colours: [
    { name: 'Black', hex: '#0c0c0d' },
    { name: 'White', hex: '#ffffff' },
    { name: 'Gold',  hex: '#c9a24b', metal: true }
  ],

  hero: {
    slides: [
      { src: 'assets/hero-1.webp', w: 935, h: 1080, alt: 'Prince Richard and Princess Precious showing their rings' },
      { src: 'assets/hero-2.webp', w: 960, h: 1052, alt: 'Prince Richard and Princess Precious hand in hand, smiling at each other' },
      { src: 'assets/hero-3.webp', w: 960, h: 1052, alt: 'Prince Richard and Princess Precious relaxing on the grass in matching tees' },
      { src: 'assets/hero-4.webp', w: 864, h: 1080, alt: 'Prince Richard in white agbada kneeling beside Princess Precious' }
    ],
    intervalMs: 6000
  },

  venues: [
    {
      kind: 'Ceremony',
      name: 'LCCN Church of Light, Lainde',
      time: '9:30 AM',
      address: 'Lutheran Church of Christ in Nigeria (LCCN) Church of Light, Lainde, off NYSC Permanent Orientation Camp Road, after Anglican Junior Seminary, off Mubi Road, by Gotel TV junction, Girei LGA, Adamawa State',
      mapQuery: 'Lutheran Church of Christ in Nigeria LCCN Church of light LAINDE off NYSC Permanent Orientation Camp Road after Anglican Junior Seminary, off Mubi Road,by Gotel TV junction',
      mapsUrl: 'https://maps.app.goo.gl/G1o5aUmCeQnnLHnj8'
    },
    {
      kind: 'Reception',
      name: 'Adamawa Television (ATV) Yola, Reception Ground',
      time: 'Immediately after the ceremony',
      address: 'Adamawa Television Authority (ATV) Yola Reception Ground, along NYSC Permanent Orientation Camp Road, off Mubi Road, Hayin Gada, Girei Local Government Area',
      mapQuery: 'Adamawa Television Authority ATV Yola Reception ground, along NYSC Permanent Orientation Camp Road Off Mubi Road, Hayin gada Girei Local Government Area',
      mapsUrl: 'https://maps.app.goo.gl/gDtZfBs3RUR3Dmvx5'
    }
  ],

  fathers: {
    label: 'Fathers of the Day',
    names: [
      'Rev. Soul Yunies Nzomimbaye',
      'Mr Nagimumo Myekudei',
      'Prof. Aleikedon Ambrose Voh (Jnr)',
      'Chief P.P Elisha',
      'Chief James Iliya',
      'Rev. Dean Gilbert M. Nimfas'
    ]
  },

  story: {
    intro: 'All girls look forward to the day when the right person will come. Bwatiye girls are no exception.',
    intro2: 'In Bwatiye tradition, a young man who truly wants a girl for his wife does not go to her house himself. He sends a respected elder, his nzotufe, as messenger and witness, so everyone can see that he is serious.',
    moments: [
      {
        label: 'Where it began',
        title: 'How I Met the Woman Who Became My Wife',
        text: 'I first saw her when we were both still young, in the quiet rhythm of a Bwatiye community where everyone knew everyone. She was the one who greeted elders with both hands, with a calm that seemed older than her years. Beauty had caught my eye, but her upbringing captured my heart.',
        photo: 'g3'
      },
      {
        label: 'Years apart',
        title: 'Distance, Then a Reunion',
        text: 'We had distance for some years, until we met again on social media, she living in Lagos State and me in Abuja.',
        photo: 'g7'
      },
      {
        label: 'Our tradition',
        title: 'Our Traditional Bwatiye Wedding',
        text: 'It began with a quiet conversation between my wife and her mother, because in Bwatiye tradition the bride is the one who first signals the man she has chosen. I sent trusted elders, the Nzotufe, to her parents, and my family gathered the gifts according to custom. In Bwatiye land, marriage is not a transaction; it is a covenant to be entered with dignity.',
        photo: 'g4'
      }
    ],
    closeLabel: 'What I remember most',
    closing: 'I remember the elders’ blessings. I remember my mother-in-law’s tears and my father-in-law’s steady hand on my shoulder. I remember the drums fading as evening came and the compound grew quiet. And I remember looking at my wife, this beautiful Bwatiye woman with a good home upbringing, and understanding that our traditional wedding was not merely a ceremony. It was our families, our culture, and our faith woven into one day.'
  },

  gallery: [
    { id: 'g1', fw: 960, fh: 1052, sw: 520, sh: 570, alt: 'Prince Richard and Princess Precious hand in hand, smiling at each other' },
    { id: 'g4', fw: 935, fh: 1080, sw: 520, sh: 601, alt: 'Prince Richard and Princess Precious showing their rings' },
    { id: 'g2', fw: 960, fh: 1052, sw: 520, sh: 570, alt: 'Princess Precious holding her black feather fan as Prince Richard stands beside her' },
    { id: 'g5', fw: 864, fh: 1080, sw: 520, sh: 650, alt: 'Prince Richard and Princess Precious embracing, Princess Precious pointing to the sky' },
    { id: 'g3', fw: 960, fh: 1052, sw: 520, sh: 570, alt: 'Prince Richard and Princess Precious laughing together by the marble steps' },
    { id: 'g6', fw: 864, fh: 1080, sw: 520, sh: 650, alt: 'Prince Richard in white agbada kneeling beside Princess Precious' },
    { id: 'g7', fw: 960, fh: 1052, sw: 520, sh: 570, alt: 'Prince Richard and Princess Precious relaxing on the grass in matching tees' },
    { id: 'g8', fw: 934, fh: 1080, sw: 520, sh: 601, alt: 'Prince Richard and Princess Precious posing together in black and white' }
  ],

  toast: [
    'The smallest of them will become a family.',
    'The weakest of them will become mighty nation.',
    'At the right time, I, the Lord,',
    'will make it happen quickly.',
    'So raise your glasses, family and friends,',
    'To Prince Richard & Princess Precious, on their Royal Day!'
  ],

  contact: {
    callNumber: '+2348039666713',          // "Call to RSVP"
    callDisplay: '0803 966 6713',
    whatsapp: '2348065996844',             // international format, no +
    whatsappDisplay: '0806 599 6844',
    coordinatorName: 'Our wedding coordinator',
    coordinatorPhone: '08144266436',
    coordinatorDisplay: '0814 426 6436'
  },

  gifts: {
    message: 'Your love, prayers and presence are the greatest gifts we could ask for. If you would like to bless us further, you may do so below. Thank you for being part of our story.',
    bank: 'OPAY',
    name: 'RICHARD CHRISTOPHER',
    number: '8065996844'
  },

  faq: [
    {
      q: 'What is the dress code?',
      html: '<p>Our colour code is <strong>Black, White &amp; Gold</strong>. Please dress elegantly in these colours and help us make it a truly Royal Day.</p><p><span class="sw" data-swatches></span></p>'
    },
    {
      q: 'Is there parking?',
      html: '<p>Parking is available at both venues. Our ushers will guide you on arrival. Please come early so you can settle in comfortably.</p>'
    },
    {
      q: 'Where can I stay?',
      html: '<p>Travelling in? Please contact {coordinator} for help with nearby places to stay.</p>'
    },
    {
      q: 'Who can I contact?',
      html: '<p>Call {coordinator} on <a href="tel:{coordTel}">{coordDisplay}</a>.</p><p>You can also message us on WhatsApp: <a href="https://wa.me/{wa}" target="_blank" rel="noopener">{waDisplay}</a>.</p>'
    },
    {
      q: 'Who created this beautiful wedding website?',
      html: '<p>This website was proudly designed by <strong>G.O.C | Brand Strategist × AI</strong>, where we create beautiful, personalized digital wedding experiences.</p><p>Planning your wedding? Let’s create yours too!</p><p><a class="btn btn-gold" href="https://wa.me/2348027134537?text=Hello%20G.O.C%2C%20I%20saw%20the%20Prince%20Richard%20%26%20Princess%20Precious%20wedding%20website%20and%20I%27d%20love%20one%20for%20my%20wedding." target="_blank" rel="noopener">Chat with us on WhatsApp</a></p>'
    }
  ],

  vendors: [
    { role: 'Event Planner', who: 'Jc_cute Event & Cakes, Abuja' },
    { role: 'Cake & Dessert', who: 'Jc_cute Event & Cakes, Abuja' },
    { role: 'Make-up Artist', who: 'Amama Perfect Touch, Yola' },
    { role: 'Photography & Videography', who: 'Henry Photos' },
    { role: 'Bride’s Outfit', who: 'Amama Perfect Touch, Yola' },
    { role: 'Groom’s Outfit', who: 'Beczee, Yola' },
    { role: 'Website Developer', who: 'G.O.C | Brand Strategist × AI' }   // always last
  ],

  footer: {
    thanks: 'Thank you for sharing in our joy. Your presence and your prayers mean the world to us.',
    names: 'Prince Richard & Princess Precious'
  },

  shareMessage: 'You are invited to celebrate the wedding of Prince Richard & Princess Precious, Saturday 26th December 2026. #26.12.26',

  music: { src: 'assets/music.mp3', volume: 0.55 },

  rsvp: {
    // Google Apps Script Web App URL (deploy google-apps-script.gs, then paste the /exec URL here)
    endpoint: 'https://script.google.com/macros/s/AKfycbwtGNHUrt9EGZQkEzdZZvISGfracNMHyR8el1_pIEL2NWKaUwxwklIkIH2OeBf_w_iDbA/exec',
    maxGuests: 6,
    codePrefix: 'RP26'      // entry-pass codes look like RP26-K7M2Q9XA
  }
};

/* =========================================================
   APP CODE (no need to edit below this line)
   ========================================================= */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var get = function (o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  var params = new URLSearchParams(location.search);
  var guestName = (params.get('guest') || '').replace(/[<>]/g, '').trim().slice(0, 40);

  /* ---------- fill data-cfg ---------- */
  $$('[data-cfg]').forEach(function (n) {
    var v = get(CONFIG, n.getAttribute('data-cfg'));
    if (v != null && typeof v !== 'object') n.textContent = v;
  });

  /* ---------- toast ---------- */
  var toastEl = $('#toast'), toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  /* ---------- swatches ---------- */
  var sw = $('#swatchesMain');
  CONFIG.colours.forEach(function (c) {
    var li = el('li'); var d = el('span', 'dot' + (c.metal ? ' metal' : '')); if (!c.metal) d.style.background = c.hex;
    li.appendChild(d); li.appendChild(el('span', null, esc(c.name))); sw.appendChild(li);
  });

  /* ---------- guest greeting ---------- */
  if (guestName) {
    var eg = $('#envGuest'); eg.textContent = 'Dear ' + guestName; eg.hidden = false;
    var cg = $('#cardGuest'); cg.textContent = 'Dear ' + guestName; cg.hidden = false;
    $('#rName').value = guestName;
  }

  /* ---------- hero slider ---------- */
  var slidesEl = $('#heroSlides'), dotsEl = $('#heroDots'), slides = [], dots = [], cur = 0, sliderTimer = null, sliderStarted = false;
  CONFIG.hero.slides.forEach(function (s, i) {
    var d = el('div', 'slide' + (i === 0 ? ' is-active paused' : ''));
    var im = new Image(); im.src = s.src; im.width = s.w; im.height = s.h; im.alt = s.alt; im.decoding = 'async';
    if (i === 0) im.setAttribute('fetchpriority', 'high');
    d.appendChild(im); slidesEl.appendChild(d); slides.push(d);
    var b = el('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', 'Photo ' + (i + 1));
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    b.addEventListener('click', function () { goSlide(i); restartTimer(); });
    dotsEl.appendChild(b); dots.push(b);
  });
  function goSlide(n) {
    if (n === cur || !slides.length) return;
    var prev = cur;
    slides.forEach(function (s, i) { if (i !== prev && i !== n) s.classList.remove('is-prev'); });
    slides[prev].classList.remove('is-active'); slides[prev].classList.add('is-prev');
    slides[n].classList.remove('is-prev'); slides[n].classList.add('is-active');
    cur = n;
    dots.forEach(function (d, i) { d.setAttribute('aria-selected', i === n ? 'true' : 'false'); });
    setTimeout(function () { if (cur !== prev) slides[prev].classList.remove('is-prev'); }, 1800);
  }
  function restartTimer() {
    clearInterval(sliderTimer);
    if (reduceMotion || !sliderStarted) return;
    sliderTimer = setInterval(function () { if (!document.hidden) goSlide((cur + 1) % slides.length); }, CONFIG.hero.intervalMs);
  }
  function startSlider() {
    if (sliderStarted) return; sliderStarted = true;
    slides[0].classList.remove('paused'); restartTimer();
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var items = $$('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) { items.forEach(function (i) { i.classList.add('in'); }); return; }
    document.documentElement.classList.add('reveal-ready');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (i) { io.observe(i); });
  }

  /* ---------- countdown + calendar ---------- */
  var startMs = new Date(CONFIG.event.startISO).getTime();
  var endMs = startMs + CONFIG.event.hours * 3600 * 1000;
  var cdNodes = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') };
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function setNum(node, v) { if (node.textContent !== v) { node.textContent = v; node.classList.remove('flip'); void node.offsetWidth; node.classList.add('flip'); } }
  function tick() {
    var diff = startMs - Date.now();
    if (diff <= 0) { $('#cdBox').hidden = true; $('#cdDone').hidden = false; $('#cdTitle').textContent = 'Today and always'; return false; }
    var s = Math.floor(diff / 1000);
    setNum(cdNodes.d, pad(Math.floor(s / 86400))); setNum(cdNodes.h, pad(Math.floor(s % 86400 / 3600)));
    setNum(cdNodes.m, pad(Math.floor(s % 3600 / 60))); setNum(cdNodes.s, pad(s % 60));
    return true;
  }
  if (tick()) { var cdI = setInterval(function () { if (!tick()) clearInterval(cdI); }, 1000); }

  function fmtUTC(ms) { return new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
  var cer = CONFIG.venues[0];
  var gcal = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(CONFIG.event.title) +
    '&dates=' + fmtUTC(startMs) + '/' + fmtUTC(endMs) +
    '&details=' + encodeURIComponent(CONFIG.event.description + ' ' + CONFIG.siteUrl) +
    '&location=' + encodeURIComponent(cer.mapQuery) + '&ctz=Africa%2FLagos';
  $('#gcalBtn').href = gcal;
  function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
  $('#icsBtn').addEventListener('click', function () {
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Prince Richard and Princess Precious//Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
      'UID:prince-richard-princess-precious-wedding-26122026@gocportfolio.github.io', 'DTSTAMP:' + fmtUTC(Date.now()),
      'DTSTART:' + fmtUTC(startMs), 'DTEND:' + fmtUTC(endMs),
      'SUMMARY:' + icsEsc(CONFIG.event.title), 'LOCATION:' + icsEsc(cer.address),
      'DESCRIPTION:' + icsEsc(CONFIG.event.description + ' ' + CONFIG.siteUrl), 'END:VEVENT', 'END:VCALENDAR'];
    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'Prince-Richard-Princess-Precious-Wedding.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Calendar file downloaded');
  });

  /* ---------- venues ---------- */
  var vl = $('#venueList');
  CONFIG.venues.forEach(function (v) {
    var open = v.mapsUrl || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v.mapQuery));
    var dir = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(v.mapQuery);
    var c = el('article', 'venue reveal');
    c.innerHTML = '<p class="v-kind">' + esc(v.kind) + '</p><h3 class="v-name">' + esc(v.name) + '</h3><p class="v-time">' + esc(v.time) + '</p><p class="v-addr">' + esc(v.address) + '</p>' +
      '<div class="btn-row"><a class="btn btn-gold" data-map="open" href="' + esc(open) + '" target="_blank" rel="noopener">Open in Google Maps</a>' +
      '<a class="btn btn-ghost-dark" data-map="dir" href="' + esc(dir) + '" target="_blank" rel="noopener">Get directions</a></div>';
    vl.appendChild(c);
  });

  /* ---------- fathers ---------- */
  var fl = $('#fodList');
  CONFIG.fathers.names.forEach(function (n) { fl.appendChild(el('li', null, esc(n))); });

  /* ---------- story ---------- */
  var gById = {}; CONFIG.gallery.forEach(function (g) { gById[g.id] = g; });
  var tl = $('#timeline');
  CONFIG.story.moments.forEach(function (m) {
    var g = gById[m.photo] || CONFIG.gallery[0];
    var d = el('article', 'moment reveal');
    d.innerHTML = '<div class="m-photo"><img src="assets/' + g.id + '-sm.webp" width="' + g.sw + '" height="' + g.sh + '" alt="' + esc(g.alt) + '" loading="lazy"></div>' +
      '<p class="m-label">' + esc(m.label) + '</p><h3 class="m-title">' + esc(m.title) + '</h3><p class="m-text">' + esc(m.text) + '</p>';
    tl.appendChild(d);
  });

  /* ---------- gallery + lightbox ---------- */
  var ms = $('#masonry');
  CONFIG.gallery.forEach(function (g, i) {
    var b = el('button', 'g-item reveal'); b.type = 'button'; b.setAttribute('aria-label', 'Open photo ' + (i + 1) + ': ' + g.alt);
    b.innerHTML = '<img src="assets/' + g.id + '-sm.webp" width="' + g.sw + '" height="' + g.sh + '" alt="' + esc(g.alt) + '" loading="lazy">';
    b.addEventListener('click', function () { openLb(i, b); });
    ms.appendChild(b);
  });
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbCount = $('#lbCount'), lbIdx = 0, lbOpener = null;
  function showLb(i) {
    var n = CONFIG.gallery.length; lbIdx = (i + n) % n; var g = CONFIG.gallery[lbIdx];
    lbImg.src = 'assets/' + g.id + '.webp'; lbImg.alt = g.alt; lbCap.textContent = g.alt; lbCount.textContent = (lbIdx + 1) + ' / ' + n;
  }
  function openLb(i, opener) {
    lbOpener = opener || document.activeElement; showLb(i); lb.hidden = false; document.body.style.overflow = 'hidden';
    $('#page').inert = true; $('#lbClose').focus();
  }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; $('#page').inert = false; if (lbOpener) lbOpener.focus(); }
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', function () { showLb(lbIdx - 1); });
  $('#lbNext').addEventListener('click', function () { showLb(lbIdx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
    else if (e.key === 'ArrowRight') showLb(lbIdx + 1);
    else if (e.key === 'Tab') {
      var f = [$('#lbClose'), $('#lbPrev'), $('#lbNext')], i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  var sx = null;
  lb.addEventListener('pointerdown', function (e) { sx = e.clientX; });
  lb.addEventListener('pointerup', function (e) {
    if (sx == null) return; var dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) showLb(lbIdx + (dx < 0 ? 1 : -1));
  });
  lb.addEventListener('pointercancel', function () { sx = null; });

  /* ---------- toast lines ---------- */
  var tlines = $('#toastLines');
  CONFIG.toast.forEach(function (t, i) { tlines.appendChild(el('p', i === CONFIG.toast.length - 1 ? 'last' : '', esc(t))); });

  /* ---------- RSVP ---------- */
  var form = $('#rsvpForm'), done = $('#rsvpDone');
  var guestsSel = $('#rGuests');
  guestsSel.innerHTML = '';
  for (var gi = 1; gi <= CONFIG.rsvp.maxGuests; gi++) { var op = document.createElement('option'); op.value = gi; op.textContent = gi; guestsSel.appendChild(op); }
  $$('input[name=attending]').forEach(function (r) {
    r.addEventListener('change', function () { $('#guestsField').hidden = (r.value !== 'Joyfully accept' && r.checked); updateWa(); });
  });
  function attVal() { var c = $('input[name=attending]:checked'); return c ? c.value : ''; }
  function updateWa() {
    var n = $('#rName').value.trim(), a = attVal(), g = guestsSel.value;
    var msg = 'Hello, ' + (n ? 'this is ' + n + '. ' : '') + 'I am RSVPing for the wedding of ' + CONFIG.coupleNames + ' (' + CONFIG.dateLong + ').' +
      (a ? ' I will: ' + a + '.' : '') + (a === 'Joyfully accept' ? ' Number of guests: ' + g + '.' : '');
    $('#waBtn').href = 'https://wa.me/' + CONFIG.contact.whatsapp + '?text=' + encodeURIComponent(msg);
  }
  $('#callBtn').href = 'tel:' + CONFIG.contact.callNumber;
  ['input', 'change'].forEach(function (ev) { form.addEventListener(ev, updateWa); }); updateWa();

  function setErr(id, inputSel, msg) {
    var e = $('#' + id); e.textContent = msg || '';
    if (inputSel) { var i = $(inputSel); if (i) i.setAttribute('aria-invalid', msg ? 'true' : 'false'); }
    return !msg;
  }
  function validate() {
    var ok = true, first = null;
    var n = $('#rName').value.trim(), p = $('#rPhone').value.trim(), digits = p.replace(/\D/g, '');
    if (!setErr('rNameErr', '#rName', n.length < 2 ? 'Please enter your full name.' : '')) { ok = false; first = first || $('#rName'); }
    if (!setErr('rPhoneErr', '#rPhone', (digits.length < 7 || digits.length > 15) ? 'Please enter a valid phone number.' : '')) { ok = false; first = first || $('#rPhone'); }
    if (!setErr('rAttErr', null, attVal() ? '' : 'Please choose one option.')) { ok = false; first = first || $('input[name=attending]'); }
    if (attVal() === 'Joyfully accept') {
      var g = parseInt(guestsSel.value, 10);
      if (!setErr('rGuestsErr', '#rGuests', (g >= 1 && g <= CONFIG.rsvp.maxGuests) ? '' : 'Please choose the number of guests.')) { ok = false; first = first || guestsSel; }
    } else setErr('rGuestsErr', '#rGuests', '');
    if (first) first.focus();
    return ok;
  }
  function makeCode() {
    var A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', out = '', arr = new Uint32Array(8);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(arr); else for (var i = 0; i < 8; i++) arr[i] = Math.floor(Math.random() * 4294967296);
    for (var j = 0; j < 8; j++) out += A[arr[j] % A.length];
    return CONFIG.rsvp.codePrefix + '-' + out;
  }
  var qrLoad = null;
  function ensureQR() {
    if (window.qrcode) return Promise.resolve();
    if (qrLoad) return qrLoad;
    qrLoad = new Promise(function (res, rej) { var s = document.createElement('script'); s.src = 'assets/qrcode.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    return qrLoad;
  }
  function passUrl(code) { return CONFIG.rsvp.endpoint + (CONFIG.rsvp.endpoint.indexOf('?') > -1 ? '&' : '?') + 'code=' + encodeURIComponent(code); }
  function drawQR(code) {
    return ensureQR().then(function () {
      var qr = window.qrcode(0, 'M'); qr.addData(passUrl(code)); qr.make();
      var n = qr.getModuleCount(), quiet = 4, scale = Math.max(4, Math.floor(720 / (n + quiet * 2))), size = (n + quiet * 2) * scale;
      var cv = $('#qrCanvas'); cv.width = size; cv.height = size; var ctx = cv.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, size, size); ctx.fillStyle = '#111';
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
    });
  }
  function showDone(rec) {
    form.hidden = true; done.hidden = false;
    var acc = rec.attending === 'Joyfully accept';
    $('#doneTitle').textContent = acc ? 'See you there!' : 'Thank you';
    $('#doneText').textContent = acc ? ('Thank you, ' + rec.name.split(' ')[0] + '. Your RSVP for ' + rec.guests + ' guest' + (rec.guests > 1 ? 's' : '') + ' has been received.')
      : ('Thank you, ' + rec.name.split(' ')[0] + '. We will miss you, and we are grateful for your prayers.');
    var pb = $('#passBox');
    if (acc && rec.code) {
      pb.hidden = false; $('#passName').textContent = rec.name; $('#passCode').textContent = rec.code;
      drawQR(rec.code).catch(function () { pb.hidden = true; toast('Could not draw QR. Please screenshot this page.'); });
    } else pb.hidden = true;
    done.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  }
  var lastRec = null;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.website.value) { return; } // honeypot
    if (!validate()) return;
    var accepting = attVal() === 'Joyfully accept';
    var rec = {
      name: $('#rName').value.trim(), phone: $('#rPhone').value.trim(), attending: attVal(),
      guests: accepting ? parseInt(guestsSel.value, 10) : 0, message: $('#rMsg').value.trim(),
      code: accepting ? makeCode() : '', submittedAt: new Date().toISOString(), guestLink: guestName
    };
    var note = $('#rNote'), btn = $('#rSubmit');
    if (!CONFIG.rsvp.endpoint) { note.textContent = 'Online RSVP is not switched on yet. Please use the WhatsApp or Call buttons below. Thank you!'; return; }
    btn.disabled = true; note.textContent = 'Sending…';
    fetch(CONFIG.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(rec) })
      .then(function () {
        lastRec = rec; note.textContent = '';
        if (rec.code) store.set('rp26-pass', JSON.stringify(rec));
        showDone(rec); syncSaved();
      })
      .catch(function () { note.textContent = 'Sorry, we could not send your RSVP. Please check your connection or use WhatsApp / Call below.'; })
      .then(function () { btn.disabled = false; });
  });
  $('#rsvpAgain').addEventListener('click', function () { done.hidden = true; form.hidden = false; form.reset(); $('#guestsField').hidden = false; updateWa(); $('#rName').focus(); });
  function syncSaved() { var s = store.get('rp26-pass'); $('#savedPassRow').hidden = !s; }
  $('#showSaved').addEventListener('click', function () {
    try { var rec = JSON.parse(store.get('rp26-pass')); lastRec = rec; showDone(rec); } catch (e) { toast('No saved pass found'); }
  });
  syncSaved();
  $('#qrDownload').addEventListener('click', function () {
    var cv = $('#qrCanvas'), code = lastRec ? lastRec.code : 'pass';
    cv.toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'Entry-Pass-' + code + '.png'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); toast('Entry pass saved'); }, 'image/png');
  });
  $('#qrWhatsapp').addEventListener('click', function () {
    var cv = $('#qrCanvas'), code = lastRec ? lastRec.code : 'pass';
    cv.toBlob(function (b) {
      var f = new File([b], 'Entry-Pass-' + code + '.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: 'My entry pass: ' + CONFIG.coupleNames }).catch(function () {});
      else { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); toast('Pass saved. Attach it in WhatsApp.'); }
    }, 'image/png');
  });

  /* ---------- gifts ---------- */
  $('#copyBtn').addEventListener('click', function () {
    var num = CONFIG.gifts.number;
    function ok() { toast('Account number copied'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(num).then(ok, fallback); else fallback();
    function fallback() {
      var t = document.createElement('textarea'); t.value = num; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); ok(); } catch (e) { toast('Please copy: ' + num); } t.remove();
    }
  });

  /* ---------- FAQ ---------- */
  var fq = $('#faqList');
  function faqTokens(h) {
    var c = CONFIG.contact;
    return h.replace('{coordinator}', esc(c.coordinatorName)).replace('{coordTel}', esc(c.coordinatorPhone)).replace('{coordDisplay}', esc(c.coordinatorDisplay))
      .replace('{wa}', esc(c.whatsapp)).replace('{waDisplay}', esc(c.whatsappDisplay));
  }
  CONFIG.faq.forEach(function (f, i) {
    var item = el('div', 'faq-item');
    item.innerHTML = '<h3 style="margin:0"><button class="faq-q" type="button" id="fq' + i + '" aria-expanded="false" aria-controls="fa' + i + '"><span>' + esc(f.q) + '</span><span class="pm" aria-hidden="true"></span></button></h3>' +
      '<div class="faq-a" id="fa' + i + '" role="region" aria-labelledby="fq' + i + '"><div>' + faqTokens(f.html) + '</div></div>';
    fq.appendChild(item);
  });
  $$('[data-swatches]').forEach(function (h) {
    CONFIG.colours.forEach(function (c) { var s = el('span', c.metal ? 'metal' : ''); if (!c.metal) s.style.background = c.hex; s.title = c.name; h.appendChild(s); });
  });
  fq.addEventListener('click', function (e) {
    var b = e.target.closest('.faq-q'); if (!b) return;
    var open = b.getAttribute('aria-expanded') === 'true';
    $$('.faq-q', fq).forEach(function (x) { x.setAttribute('aria-expanded', 'false'); $('#' + x.getAttribute('aria-controls')).classList.remove('open'); });
    if (!open) { b.setAttribute('aria-expanded', 'true'); $('#' + b.getAttribute('aria-controls')).classList.add('open'); }
  });

  /* ---------- vendors ---------- */
  var vul = $('#vendorList');
  CONFIG.vendors.forEach(function (v) { vul.appendChild(el('li', null, '<span class="v-role">' + esc(v.role) + '</span><span class="v-who">' + esc(v.who) + '</span>')); });

  /* ---------- share ---------- */
  $('#shareBtn').addEventListener('click', function () {
    window.open('https://wa.me/?text=' + encodeURIComponent(CONFIG.shareMessage + ' ' + CONFIG.siteUrl), '_blank', 'noopener');
  });

  /* =========================================================
     MUSIC + MUTE
     ========================================================= */
  var audio = null, musicOn = false, fadeT = null, muteBtn = $('#muteBtn'), muteIcon = $('#muteIcon');
  var mutedPref = store.get('rp26-muted') === '1';
  function paintMute() {
    muteIcon.setAttribute('href', musicOn ? '#spk-on' : '#spk-off');
    muteBtn.setAttribute('aria-pressed', musicOn ? 'false' : 'true');
    muteBtn.setAttribute('aria-label', musicOn ? 'Mute music' : 'Play music');
  }
  function fade(to, ms, cb) {
    clearInterval(fadeT); var from = audio.volume, t0 = performance.now();
    fadeT = setInterval(function () {
      var k = Math.min(1, (performance.now() - t0) / ms); audio.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k >= 1) { clearInterval(fadeT); if (cb) cb(); }
    }, 40);
  }
  function playMusic() {
    if (!audio) { audio = new Audio(CONFIG.music.src); audio.loop = true; audio.preload = 'auto'; audio.volume = 0; }
    var p = audio.play();
    var go = function () { musicOn = true; paintMute(); fade(CONFIG.music.volume, 1800); };
    if (p && p.then) p.then(go).catch(function () { musicOn = false; paintMute(); }); else go();
  }
  function stopMusic() { musicOn = false; paintMute(); if (audio) fade(0, 500, function () { audio.pause(); }); }
  muteBtn.hidden = false; musicOn = false; paintMute();
  muteBtn.addEventListener('click', function () {
    if (musicOn) { store.set('rp26-muted', '1'); stopMusic(); } else { store.set('rp26-muted', '0'); playMusic(); }
  });
  function startMusicFromGesture() { if (!mutedPref) playMusic(); }

  /* =========================================================
     ENVELOPE INTRO
     ========================================================= */
  var intro = $('#intro'), page = $('#page'), seal = $('#seal'), flap = $('#envFlap'), card = $('#envCard'),
    stage = $('#envStage'), envelope = $('#envelope'), hint = $('#envHint'), sparkles = $('#sparkles');
  var introState = 'idle', introDone = false;
  var skipIntro = params.has('nointro');

  function finishIntro() {
    if (introDone) return; introDone = true;
    intro.classList.add('gone'); document.body.classList.remove('intro-active');
    page.inert = false; page.removeAttribute('inert');
    var m = $('#main'); m.setAttribute('tabindex', '-1'); m.focus({ preventScroll: true });
    window.scrollTo(0, 0); startSlider(); initReveal();
  }
  function fadeOutIntro(ms) {
    if (reduceMotion) { finishIntro(); return Promise.resolve(); }
    var a = intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'ease', fill: 'forwards' });
    return a.finished.then(finishIntro, finishIntro);
  }
  function spawnSparkles() {
    sparkles.innerHTML = '';
    for (var i = 0; i < 16; i++) {
      var s = document.createElement('i'); sparkles.appendChild(s);
      var ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.4, dist = 48 + Math.random() * 60;
      s.animate([{ transform: 'translate(0,0) scale(.4)', opacity: 1 }, { transform: 'translate(' + Math.cos(ang) * dist + 'px,' + Math.sin(ang) * dist + 'px) scale(1.4)', opacity: 0 }],
        { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' });
    }
  }
  async function openEnvelope() {
    if (introState !== 'idle') return; introState = 'running';
    startMusicFromGesture();
    if (reduceMotion) { await fadeOutIntro(350); return; }
    hint.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
    // 1. press
    seal.animate([{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: 'translate(-50%,-50%) scale(.86)' }, { transform: 'translate(-50%,-50%) scale(1.03)' }], { duration: 260, easing: 'ease-out' });
    await wait(260); if (introState === 'skipped') return;
    // 2. crack + sparkles
    seal.classList.add('opened'); spawnSparkles();
    var L = $('.seal-l'), R = $('.seal-r');
    L.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(-30px,14px) rotate(-16deg)', opacity: 0 }], { duration: 560, easing: 'ease-in', fill: 'forwards' });
    R.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(30px,14px) rotate(16deg)', opacity: 0 }], { duration: 560, easing: 'ease-in', fill: 'forwards' });
    $('.env-sprig').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: 'forwards' });
    await wait(180); if (introState === 'skipped') return;
    // 3. flap opens in 3D
    flap.animate([{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], { duration: 760, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'forwards' });
    setTimeout(function () { flap.style.zIndex = 1; }, 380);
    await wait(620); if (introState === 'skipped') return;
    // 4. photo slides up out of the envelope
    var eh = envelope.offsetHeight, ch = card.offsetHeight, eTop = eh - eh * 0.05 - ch;
    var up = eTop + ch * 0.62;
    card.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(' + (-up) + 'px)' }], { duration: 760, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' });
    await wait(820); if (introState === 'skipped') return;
    // 5. fly to fill the screen (aspect-ratio aware), envelope drops away
    var r = card.getBoundingClientRect();
    intro.appendChild(card);
    card.style.cssText = 'position:fixed;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;margin:0;bottom:auto;right:auto;z-index:20;transform-origin:50% 50%;';
    var s = Math.min(innerWidth * 0.94 / r.width, innerHeight * 0.8 / r.height);
    var dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height / 2);
    card.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }], { duration: 1000, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' });
    stage.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(60vh)', opacity: 0 }], { duration: 850, easing: 'ease-in', fill: 'forwards' });
    await wait(1000); if (introState === 'skipped') return;
    // 6. cross-fade into the page
    await fadeOutIntro(800);
  }
  function skip() {
    if (introDone) return; introState = 'skipped'; startMusicFromGesture();
    intro.getAnimations({ subtree: true }).forEach(function (a) { try { a.cancel(); } catch (e) { /* ignore */ } });
    finishIntro();
  }
  seal.addEventListener('click', openEnvelope);
  $('#skipBtn').addEventListener('click', skip);
  document.addEventListener('keydown', function (e) { if (!introDone && introState === 'idle' && e.key === 'Escape') skip(); });

  if (skipIntro) { introState = 'skipped'; finishIntro(); }
  else { page.inert = true; document.body.classList.add('intro-active'); seal.focus({ preventScroll: true }); }
})();
