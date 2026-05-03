/* ============================================================
   CORE.JS — La Hacienda Pitch Deck System
   Shared utilities: counters, video autoplay, progress bar, cursor
   ============================================================ */

/* ── Progress Bar ─────────────────────────────────────────── */
function initProgressBar() {
  const bar = document.querySelector('.progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* ── Custom Cursor ────────────────────────────────────────── */
function initCursor() {
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  if (!cursor || !follower) return;

  let fx = 0, fy = 0;
  let mx = 0, my = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  function loop() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(loop);
  }
  loop();
}

/* ── Nav scroll state ─────────────────────────────────────── */
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const toggle = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
}

/* ── Animated Counter ─────────────────────────────────────── */
function animateCounter(el) {
  const target = parseFloat(el.dataset.target || el.textContent);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
  const duration = parseFloat(el.dataset.duration || 2);

  if (typeof gsap === 'undefined') return;

  el.classList.add('counting');
  gsap.fromTo(
    { val: 0 },
    { val: target },
    {
      duration,
      ease: 'power2.out',
      onUpdate: function () {
        el.textContent = prefix + this.targets()[0].val.toFixed(decimals) + suffix;
      },
      onComplete: () => {
        el.textContent = prefix + target.toFixed(decimals) + suffix;
        const kpi = el.closest('.kpi');
        if (kpi) kpi.classList.add('animated');
      }
    }
  );
}

/* ── Init All Counters via IntersectionObserver ───────────── */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted');
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ── Video: autoplay on viewport, pause on exit ───────────── */
function initVideoAutoplay() {
  const videos = document.querySelectorAll('.phone__screen video, [data-autoplay]');
  if (!videos.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const v = entry.target;
      if (entry.isIntersecting) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.3 });

  videos.forEach(v => {
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    observer.observe(v);
  });
}

/* ── Video: play on hover ─────────────────────────────────── */
function initHoverVideos() {
  const cards = document.querySelectorAll('[data-hover-video]');
  cards.forEach(card => {
    const video = card.querySelector('video');
    if (!video) return;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    card.addEventListener('mouseenter', () => video.play().catch(() => {}));
    card.addEventListener('mouseleave', () => { video.pause(); video.currentTime = 0; });
  });
}

/* ── Chart.js: init on scroll ─────────────────────────────── */
function initChartOnScroll(selector, chartConfig) {
  const el = document.querySelector(selector);
  if (!el) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !el._chartInited) {
        el._chartInited = true;
        new Chart(el, chartConfig);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  observer.observe(el);
}

/* ── Smooth anchor scroll ─────────────────────────────────── */
function initAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ── Stagger reveal (non-GSAP fallback) ──────────────────── */
function initRevealObserver() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  const style = document.createElement('style');
  style.textContent = `
    [data-reveal] { opacity: 0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
    [data-reveal].revealed { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('revealed'), parseFloat(delay) * 1000);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  els.forEach(el => observer.observe(el));
}

/* ── Boot ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initProgressBar();
  initCursor();
  initNav();
  initCounters();
  initVideoAutoplay();
  initHoverVideos();
  initAnchorScroll();
  initRevealObserver();
});
