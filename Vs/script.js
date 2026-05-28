/* ============================================================
   SORRY WEBSITE — script.js
   ============================================================ */

/* ── Loading Screen ──────────────────────────────────────── */
(function () {
  const screen = document.getElementById('loadingScreen');
  const fill   = document.getElementById('loadingFill');
  let progress = 0;
  const iv = setInterval(() => {
    progress += Math.random() * 14 + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(iv);
      setTimeout(() => screen.classList.add('hidden'), 400);
    }
    fill.style.width = progress + '%';
  }, 80);
})();

/* ── Custom Cursor ───────────────────────────────────────── */
(function () {
  const cur   = document.getElementById('cursor');
  const trail = document.getElementById('cursorTrail');
  let tx = 0, ty = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    cur.style.left = tx + 'px'; cur.style.top = ty + 'px';
  });
  (function animTrail() {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    trail.style.left = cx + 'px'; trail.style.top = cy + 'px';
    requestAnimationFrame(animTrail);
  })();
  document.querySelectorAll('a, button, .memory-card, .love-card, .music-btn').forEach(el => {
    el.addEventListener('mouseenter', () => cur.style.transform = 'translate(-50%,-50%) scale(1.8)');
    el.addEventListener('mouseleave', () => cur.style.transform = 'translate(-50%,-50%) scale(1)');
  });
})();

/* ── Floating Hearts Canvas ──────────────────────────────── */
(function () {
  const canvas = document.getElementById('heartsCanvas');
  const ctx    = canvas.getContext('2d');
  let hearts   = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function heartPath(ctx, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 30, size / 30);
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.bezierCurveTo(5, -15, 20, -15, 20, 0);
    ctx.bezierCurveTo(20, 10, 10, 20, 0, 28);
    ctx.bezierCurveTo(-10, 20, -20, 10, -20, 0);
    ctx.bezierCurveTo(-20, -15, -5, -15, 0, -5);
    ctx.closePath();
    ctx.restore();
  }

  function createHeart() {
    return {
      x:     Math.random() * window.innerWidth,
      y:     window.innerHeight + 30,
      size:  Math.random() * 12 + 6,
      speed: Math.random() * 0.7 + 0.3,
      drift: (Math.random() - 0.5) * 0.5,
      alpha: Math.random() * 0.35 + 0.1,
      hue:   Math.random() > 0.5 ? '#e8a0bf' : '#c77dff',
    };
  }

  for (let i = 0; i < 18; i++) {
    const h = createHeart();
    h.y = Math.random() * window.innerHeight;
    hearts.push(h);
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach((h, i) => {
      h.y     -= h.speed;
      h.x     += h.drift;
      heartPath(ctx, h.x, h.y, h.size);
      ctx.fillStyle = h.hue;
      ctx.globalAlpha = h.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;
      if (h.y < -40) hearts[i] = createHeart();
    });
    if (Math.random() < 0.025) hearts.push(createHeart());
    if (hearts.length > 40)   hearts.shift();
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── Typing Effect ───────────────────────────────────────── */
(function () {
  const el = document.getElementById('typingText');
  const phrases = [
    "I never meant to hurt you...",
    "You are my whole heart.",
    "I'm so sorry, my love.",
    "Please forgive this fool who adores you.",
  ];
  let pi = 0, ci = 0, deleting = false;
  function type() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) { deleting = true; setTimeout(type, 2200); return; }
      setTimeout(type, 65);
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(type, 400); return; }
      setTimeout(type, 35);
    }
  }
  setTimeout(type, 1800);
})();

/* ── Navbar Scroll ───────────────────────────────────────── */
(function () {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
})();

/* ── Scroll Reveal ───────────────────────────────────────── */
(function () {
  const items = document.querySelectorAll(
    '.letter-card, .memory-card, .love-card, .forgive-section .section-title, .final-content'
  );
  items.forEach(el => el.classList.add('reveal'));
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach(el => obs.observe(el));
})();

/* ── Memory Lightbox ─────────────────────────────────────── */
(function () {
  const lb      = document.getElementById('lightbox');
  const lbImg   = document.getElementById('lightboxImg');
  const lbCap   = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.memory-card').forEach(card => {
    card.addEventListener('click', () => {
      const img     = card.querySelector('img');
      const caption = card.dataset.caption || '';
      lbImg.src     = img.src;
      lbImg.alt     = img.alt;
      lbCap.textContent = caption;
      lb.classList.add('open');
    });
  });

  lbClose.addEventListener('click', () => lb.classList.remove('open'));
  lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });
})();

/* ── Love Cards Stagger ──────────────────────────────────── */
(function () {
  document.querySelectorAll('.love-card').forEach(card => {
    const delay = card.dataset.delay || 0;
    card.style.transitionDelay = delay + 'ms';
  });
})();

/* ── Quote Carousel ──────────────────────────────────────── */
(function () {
  const inner  = document.getElementById('quoteCarousel');
  const quotes = inner.querySelectorAll('blockquote');
  let current  = 0;
  function advance() {
    current = (current + 1) % quotes.length;
    inner.style.transform = `translateX(-${current * 100}%)`;
  }
  setInterval(advance, 4000);
})();

/* ── Music Toggle ────────────────────────────────────────── */
(function () {
  const btn   = document.getElementById('musicBtn');
  const audio = document.getElementById('bgMusic');
  const label = btn.querySelector('.music-label');
  audio.volume = 0.25;
  let playing = false;
  btn.addEventListener('click', () => {
    if (playing) { audio.pause(); label.textContent = 'Play'; playing = false; }
    else         { audio.play().catch(() => {}); label.textContent = 'Pause'; playing = true; }
  });
})();

/* ── Forgive Me Buttons ──────────────────────────────────── */
(function () {
  const btnYes   = document.getElementById('btnYes');
  const btnNo    = document.getElementById('btnNo');
  const hint     = document.getElementById('forgiveHint');
  const overlay  = document.getElementById('yesOverlay');
  const yesClose = document.getElementById('yesClose');
  const container = document.getElementById('forgiveButtons');
  let noClicks   = 0;

  const hints = [
    "Okay, I understand... 😢",
    "Please? Just a little? 🥺",
    "I promise I'll do better...",
    "You're everything to me 💜",
    "Okay fine, I'll keep trying...",
    "I'll wait as long as it takes 🌹",
  ];

  btnNo.style.position = 'fixed';
  btnNo.style.zIndex   = '300';

  function placeNoButton() {
    const margin = 60;
    const bw = btnNo.offsetWidth  || 120;
    const bh = btnNo.offsetHeight || 50;
    const maxX = window.innerWidth  - bw - margin;
    const maxY = window.innerHeight - bh - margin;
    btnNo.style.left = (margin + Math.random() * maxX) + 'px';
    btnNo.style.top  = (margin + Math.random() * maxY) + 'px';
  }

  // Initial position (near forgive section)
  btnNo.style.position = 'static';

  btnNo.addEventListener('mouseenter', () => {
    btnNo.style.position = 'fixed';
    placeNoButton();
    noClicks++;
    hint.textContent = hints[Math.min(noClicks - 1, hints.length - 1)];
  });

  btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    btnNo.style.position = 'fixed';
    placeNoButton();
    noClicks++;
    hint.textContent = hints[Math.min(noClicks - 1, hints.length - 1)];
  });

  btnYes.addEventListener('click', () => {
    overlay.classList.add('active');
    spawnConfetti();
    spawnHeartBurst();
  });

  yesClose.addEventListener('click', () => overlay.classList.remove('active'));
})();

/* ── Confetti ────────────────────────────────────────────── */
function spawnConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  const ctx    = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const colors = ['#e8a0bf', '#c77dff', '#9b4d7a', '#f5d0e3', '#e8c96e', '#ffffff'];

  for (let i = 0; i < 180; i++) {
    pieces.push({
      x:    Math.random() * canvas.width,
      y:    -20,
      w:    Math.random() * 10 + 5,
      h:    Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy:   Math.random() * 3 + 2,
      vx:   (Math.random() - 0.5) * 4,
      rot:  Math.random() * 360,
      rSpeed: (Math.random() - 0.5) * 8,
    });
  }

  let frame;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x   += p.vx;
      p.y   += p.vy;
      p.rot += p.rSpeed;
      p.vy  += 0.05;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (pieces.some(p => p.y < canvas.height + 20)) frame = requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

/* ── Heart Burst ─────────────────────────────────────────── */
function spawnHeartBurst() {
  const burst = document.getElementById('heartsBurst');
  burst.innerHTML = '';
  const emojis = ['💜', '🤍', '💗', '💕', '💖', '💜', '🌸', '💜'];
  emojis.forEach((e, i) => {
    const span = document.createElement('span');
    span.textContent = e;
    span.style.cssText = `
      display: inline-block;
      font-size: ${Math.random() * 1.5 + 1}rem;
      animation: heartFloat${i % 3} 1.5s ease forwards;
      animation-delay: ${i * 0.1}s;
      opacity: 0;
    `;
    burst.appendChild(span);
  });

  // Inject keyframes dynamically if not present
  if (!document.getElementById('burstKF')) {
    const style = document.createElement('style');
    style.id = 'burstKF';
    style.textContent = `
      @keyframes heartFloat0 { 0%{opacity:0;transform:translateY(0) scale(0.5)} 50%{opacity:1} 100%{opacity:0;transform:translateY(-80px) scale(1.2)} }
      @keyframes heartFloat1 { 0%{opacity:0;transform:translateY(0) scale(0.5)} 50%{opacity:1} 100%{opacity:0;transform:translateY(-60px) translateX(30px) scale(1.1)} }
      @keyframes heartFloat2 { 0%{opacity:0;transform:translateY(0) scale(0.5)} 50%{opacity:1} 100%{opacity:0;transform:translateY(-70px) translateX(-20px) scale(1.3)} }
    `;
    document.head.appendChild(style);
  }
}