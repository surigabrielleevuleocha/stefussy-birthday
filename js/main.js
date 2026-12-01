(function () {
  var NEON = ['#FF2BD6', '#00F0FF', '#B6FF00', '#FFE600', '#9D4DFF'];
  /* ---------- Party decor (inline SVG, coloured via CSS "color") ---------- */
  var SHAPES = {
    gift: '<svg viewBox="0 0 64 64"><rect x="8" y="26" width="48" height="32" rx="4"/><rect x="4" y="18" width="56" height="12" rx="3" opacity=".85"/><rect x="28" y="18" width="8" height="40" fill="#fff" opacity=".55"/><path d="M32 18c-6-12-20-10-16-2 2 4 10 3 16 2zM32 18c6-12 20-10 16-2-2 4-10 3-16 2z" opacity=".9"/></svg>',
    balloon: '<svg viewBox="0 0 48 80"><ellipse cx="24" cy="26" rx="18" ry="22"/><path d="M20 47h8l-4 7z"/><path d="M24 54c-5 8 5 12 0 24" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    star: '<svg viewBox="0 0 48 48"><path d="M24 2l6.5 14.5L46 18l-11.5 10.5L38 44 24 36 10 44l3.5-15.5L2 18l15.5-1.5z"/></svg>',
    dot: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8"/></svg>',
    bar: '<svg viewBox="0 0 40 12"><rect x="2" y="2" width="36" height="8" rx="4"/></svg>'
  };

  // [shape, left %, top %, size px, rotation deg]
  var LAYOUT = {
    home: [
      ['gift', 9, 50, 72, -8], ['gift', 91, 54, 64, 10],
      ['balloon', 14, 20, 54, -12], ['balloon', 86, 18, 54, 12],
      ['star', 25, 10, 26, 0], ['star', 76, 8, 22, 0], ['star', 8, 80, 24, 0], ['star', 93, 82, 28, 0],
      ['dot', 20, 88, 14, 0], ['dot', 80, 90, 12, 0], ['dot', 30, 70, 10, 0], ['dot', 72, 72, 12, 0],
      ['bar', 18, 35, 34, 30], ['bar', 84, 36, 34, -30]
    ],
    photo: [
      ['gift', 10, 82, 64, -8], ['gift', 90, 84, 58, 10],
      ['balloon', 10, 14, 52, -12], ['balloon', 90, 12, 52, 12],
      ['star', 24, 8, 24, 0], ['star', 78, 6, 22, 0], ['star', 6, 50, 22, 0], ['star', 94, 46, 26, 0],
      ['dot', 22, 92, 12, 0], ['dot', 80, 94, 12, 0], ['bar', 16, 30, 32, 30], ['bar', 86, 28, 32, -30]
    ],
    gifts: [
      ['gift', 10, 20, 64, -8], ['gift', 90, 80, 64, 10],
      ['balloon', 88, 16, 52, 12], ['balloon', 12, 78, 52, -12],
      ['star', 24, 10, 24, 0], ['star', 76, 90, 24, 0], ['star', 6, 50, 22, 0], ['star', 94, 50, 26, 0],
      ['dot', 20, 90, 12, 0], ['dot', 82, 10, 12, 0], ['bar', 80, 30, 32, -30], ['bar', 18, 62, 32, 30]
    ]
  };

  document.querySelectorAll('.decor').forEach(function (box) {
    var theme = box.getAttribute('data-theme');
    (LAYOUT[theme] || []).forEach(function (it, idx) {
      var wrap = document.createElement('div');
      wrap.innerHTML = SHAPES[it[0]];
      var svg = wrap.firstChild;
      svg.style.left = it[1] + '%';
      svg.style.top = it[2] + '%';
      svg.style.width = it[3] + 'px';
      svg.style.height = 'auto';
      svg.style.setProperty('--r', it[4] + 'deg');
      svg.style.color = NEON[idx % NEON.length];
      box.appendChild(svg);
    });
  });

  /* ---------- Slide deck ---------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var byId = {};
  slides.forEach(function (s) { byId[s.id] = s; });
  var cur = 's1';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function level(s) { return parseInt(s.getAttribute('data-level'), 10); }
  function syncInert() { slides.forEach(function (s) { s.inert = (s.id !== cur); }); }
  // Earlier levels wait on the left, later ones on the right, so every move slides like a slide show.
  function show(id) {
    var t = byId[id];
    if (!t || id === cur) return;
    slides.forEach(function (s) {
      s.classList.remove('active', 'past');
      if (s === t) s.classList.add('active');
      else if (level(s) < level(t)) s.classList.add('past');
    });
    cur = id;
    syncInert();
    t.scrollTop = 0;
    if (id === 's5') typeQuery();
  }
  syncInert();

  // Seal: open the envelope, then slide to the next page
  var env = document.getElementById('envelope');
  var opened = false;
  document.getElementById('seal').addEventListener('click', function () {
    if (opened) return;
    opened = true;
    env.classList.add('open');
    setTimeout(function () { show('s2'); }, reduce ? 0 : 1000);
  });

  // Any button with data-go="slideId" moves there
  document.querySelectorAll('[data-go]').forEach(function (b) {
    b.addEventListener('click', function () { show(b.getAttribute('data-go')); });
  });

  /* ---------- 20 notes: edit the text below ---------- */
  var NOTES = [
    "Happy birthday to my forever favorite person ❤️",
    "So grateful life gave me a best friend like you",
    "OJONE B!!!",
    "My safe place and best friend.",
    "Happy birthday to someone truly irreplaceable.",
    "You are so beautifullllllll, both in and out",
    "In this new age, we are going to say no to insecurities because we are perfect!",
    "You are so easy to love and funny as fuck tooo 😂",
    "I love the way you balance play and work",
    "I love the way you smile and your perfectly shaped white teeth",
    "I love how black your hair is and it makes your fair skin pop",
    "I love how you look like both parents at the same time (actually mind blowing)",
    "I love the way you take your friendships so seriously, it's so cute",
    "I genuinely love you to the moon and back, even probably to Saturn and back",
    "Remember: you’re loved more than you know.",
    "May your days be full of peace, laughter and really good food.",
    "Thank you for all the little moments that mean so much.",
    "Thank you for always trying to understand me",
    "Proud of you, today and always.",
    "HAPPY BIRTHDAY ONCE AGAIN TO MY SOUL SISTERRRR"
  ];
  var ENV_SVG = '<svg viewBox="0 -16 100 86" aria-hidden="true">' +
    '<rect x="2" y="8" width="96" height="60" rx="6" fill="currentColor"/>' +
    '<path d="M2 68L40 36M98 68L60 36" stroke="#000" stroke-opacity=".25" stroke-width="2" fill="none"/>' +
    '<path class="f-open" d="M4 10L50 -14L96 10Z" fill="#fff" fill-opacity=".5"/>' +
    '<path class="f-closed" d="M4 10L50 42L96 10Z" fill="#000" fill-opacity=".28"/>' +
    '<circle class="seal-dot" cx="50" cy="40" r="6" fill="#fff"/></svg>';

  var grid = document.getElementById('envGrid');
  var counter = document.getElementById('counter');
  var modal = document.getElementById('noteModal');
  var noteText = document.getElementById('noteText');
  var closeBtn = document.getElementById('noteClose');
  var lastBtn = null, seen = 0;

  NOTES.forEach(function (text, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'mini-env';
    b.style.color = NEON[i % NEON.length];
    b.setAttribute('aria-label', 'Open note ' + (i + 1));
    b.innerHTML = ENV_SVG;
    b.addEventListener('click', function () {
      if (!b.classList.contains('opened')) {
        b.classList.add('opened');
        seen++;
        counter.textContent = seen + ' of ' + NOTES.length + ' secrets found';
      }
      lastBtn = b;
      noteText.textContent = text;
      modal.hidden = false;
      closeBtn.focus();
    });
    grid.appendChild(b);
  });

  function closeNote() {
    modal.hidden = true;
    if (lastBtn) lastBtn.focus();
  }
  closeBtn.addEventListener('click', closeNote);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeNote(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeNote(); });


  /* ---------- Gallery: tap a photo to see it bigger ---------- */
  var lightbox = document.getElementById('lightbox');
  var lightImg = document.getElementById('lightImg');
  var lightClose = document.getElementById('lightClose');
  var lastPhoto = null;
  document.querySelectorAll('.gallery .ph.has').forEach(function (f) {
    f.addEventListener('click', function () {
      var img = f.querySelector('img');
      lastPhoto = f;
      lightImg.src = img.getAttribute('src');
      lightImg.alt = img.alt;
      lightbox.hidden = false;
      lightClose.focus();
    });
    f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } });
  });
  function closeLight() { lightbox.hidden = true; if (lastPhoto) lastPhoto.focus(); }
  lightClose.addEventListener('click', closeLight);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLight(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lightbox.hidden) closeLight(); });

  /* ---------- Cake: blow out the candle ---------- */
  var cv = document.getElementById('confetti'), ctx = cv.getContext('2d');
  var parts = [], running = false, palette = NEON.concat(['#FFFFFF']);
  function tick() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(function (p) { return p.life > 0 && p.y < cv.height + 20; });
    parts.forEach(function (p) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.28; p.vx *= 0.99; p.r += p.vr; p.life--;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
    });
    if (parts.length) requestAnimationFrame(tick); else running = false;
  }
  function burst() {
    cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
    for (var i = 0; i < 140; i++) {
      parts.push({ x: cv.width / 2, y: cv.height * 0.4, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 11 - 2,
        s: Math.random() * 7 + 4, c: palette[i % palette.length], r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, life: 140 });
    }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }
  var blow = document.getElementById('blow');
  blow.addEventListener('click', function () {
    document.getElementById('cake').classList.add('out');
    document.getElementById('cakeMsg').textContent = 'May every wish come true 🎂';
    blow.disabled = true;
    blow.textContent = 'Wish made!';
    if (!reduce) burst();
  });

  /* ---------- Gallery search bar: types the query when the page opens ---------- */
  var gq = document.getElementById('gQuery'), typer = null;
  function typeQuery() {
    var text = gq.getAttribute('data-text');
    clearInterval(typer);
    if (reduce) { gq.textContent = text; return; }
    gq.textContent = '';
    var n = 0;
    typer = setInterval(function () {
      n++;
      gq.textContent = text.slice(0, n);
      if (n >= text.length) clearInterval(typer);
    }, 70);
  }
})();
