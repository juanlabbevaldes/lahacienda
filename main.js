/* ============================================================
   MAIN.JS — La Hacienda Ginger Beer
   GSAP ScrollTrigger animations, Chart.js, brand interactions
   ============================================================ */

/* ── Wait for GSAP ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  // Register ScrollTrigger
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    initGSAP();
  }

  // Growth chart
  initGrowthChart();

  // Products from JSON
  loadProductsFromData();
});

/* ── GSAP Animations ──────────────────────────────────────── */
function initGSAP() {
  // ── Hero entrance sequence ─────────────────────────────── */
  const heroTl = gsap.timeline({ delay: 0.3 });

  heroTl
    .to('.hero__badge', {
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out'
    })
    .to('.hero__title', {
      opacity: 1, y: 0, duration: 0.9, ease: 'power3.out'
    }, '-=0.4')
    .to('.hero__subtitle', {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out'
    }, '-=0.5')
    .to('.hero__actions', {
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out'
    }, '-=0.4')
    .to('.hero__right', {
      opacity: 1, x: 0, duration: 1, ease: 'power3.out'
    }, '-=0.6')
    .to('.hero__scroll-hint', {
      opacity: 1, duration: 0.6
    }, '-=0.2');

  // ── About section ─────────────────────────────────────── */
  gsap.from('.about__visual', {
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top 70%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0, x: -60, duration: 1, ease: 'power3.out'
  });

  gsap.from('.about__text > *', {
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top 60%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0, y: 40, duration: 0.8, stagger: 0.12, ease: 'power3.out'
  });

  // ── Reasons cards stagger ─────────────────────────────── */
  gsap.from('.reason-card', {
    scrollTrigger: {
      trigger: '.reasons-section',
      start: 'top 65%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0, y: 50, duration: 0.7, stagger: 0.1, ease: 'power3.out'
  });

  // ── Products stagger ──────────────────────────────────── */
  gsap.from('.product-card', {
    scrollTrigger: {
      trigger: '.products-section',
      start: 'top 65%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0, y: 60, scale: 0.96, duration: 0.7, stagger: 0.12, ease: 'back.out(1.2)'
  });

  // ── Products section headline ──────────────────────────── */
  gsap.from('.products-section .section-header', {
    scrollTrigger: {
      trigger: '.products-section',
      start: 'top 70%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0, y: 40, duration: 0.8, ease: 'power3.out'
  });

  // ── KPI Pin Section ───────────────────────────────────── */
  const kpiSection = document.querySelector('.kpi-section');
  if (kpiSection) {
    ScrollTrigger.create({
      trigger: kpiSection,
      start: 'top top',
      end: '+=400',
      pin: true,
      scrub: false,
      onEnter: () => {
        gsap.from('.kpi-section .kpi', {
          opacity: 0, y: 40, scale: 0.9,
          duration: 0.7, stagger: 0.1,
          ease: 'back.out(1.4)'
        });
      }
    });
  }

  // ── Chart section ─────────────────────────────────────── */
  gsap.from('.chart-wrap', {
    scrollTrigger: {
      trigger: '.chart-section',
      start: 'top 65%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0, y: 50, duration: 0.9, ease: 'power3.out'
  });

  // ── Cocktail cards ────────────────────────────────────── */
  gsap.from('.cocktail-card', {
    scrollTrigger: {
      trigger: '.cocktails-section',
      start: 'top 65%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0, y: 50, duration: 0.7, stagger: 0.15, ease: 'power3.out'
  });

  // ── CTA section pin + reveal ──────────────────────────── */
  const ctaSection = document.querySelector('.cta-section');
  if (ctaSection) {
    const ctaTl = gsap.timeline({
      scrollTrigger: {
        trigger: ctaSection,
        start: 'top 60%',
        toggleActions: 'play none none reverse'
      }
    });

    ctaTl
      .from('.cta-section__logo', { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out' })
      .from('.cta-section__headline', { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' }, '-=0.3')
      .from('.cta-section__sub', { opacity: 0, y: 30, duration: 0.7, ease: 'power3.out' }, '-=0.4')
      .from('.cta-section__actions', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .from('.cta-section__social', { opacity: 0, duration: 0.5 }, '-=0.2');

    // Rings pulse in
    gsap.from('.ring', {
      scrollTrigger: {
        trigger: ctaSection,
        start: 'top 70%'
      },
      scale: 0, opacity: 0, duration: 1.5, stagger: 0.2, ease: 'power2.out'
    });
  }

  // ── Parallax hero background ──────────────────────────── */
  gsap.to('.hero__bg', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5
    },
    y: 80,
    ease: 'none'
  });

  // ── Bottle float on scroll ─────────────────────────────── */
  gsap.to('.hero__bottle-img', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 2
    },
    y: -50,
    rotation: 5,
    ease: 'none'
  });

  // ── Marquee section reveal ─────────────────────────────── */
  gsap.from('.marquee-wrap', {
    scrollTrigger: {
      trigger: '.marquee-wrap',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0, duration: 0.6
  });
}

/* ── Growth Chart ─────────────────────────────────────────── */
function initGrowthChart() {
  const canvas = document.getElementById('growth-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !canvas._chartInited) {
        canvas._chartInited = true;
        buildChart(canvas);
        observer.unobserve(canvas);
      }
    });
  }, { threshold: 0.4 });

  observer.observe(canvas);
}

function buildChart(canvas) {
  // Read data from data attribute or use defaults
  const labels = ['Ago 2023', 'Nov 2023', 'Feb 2024', 'May 2024', 'Ago 2024', 'Nov 2024', 'Feb 2025'];
  const units  = [50, 120, 280, 600, 1100, 2000, 3500];
  const clients = [10, 28, 65, 140, 260, 450, 780];

  const primaryColor = getComputedStyle(document.documentElement)
    .getPropertyValue('--color-primary').trim() || '#C9922A';
  const accentColor = getComputedStyle(document.documentElement)
    .getPropertyValue('--color-accent').trim() || '#8B1A0A';

  new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Unidades vendidas',
          data: units,
          borderColor: primaryColor,
          backgroundColor: `${primaryColor}18`,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: primaryColor,
          pointBorderColor: '#000',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 8,
          borderWidth: 2.5
        },
        {
          label: 'Clientes activos',
          data: clients,
          borderColor: '#4A7A28',
          backgroundColor: 'rgba(74, 122, 40, 0.08)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#4A7A28',
          pointBorderColor: '#000',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 8,
          borderWidth: 2.5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      animation: {
        duration: 1800,
        easing: 'easeInOutQuart'
      },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          labels: {
            color: '#A8906A',
            font: { size: 13, family: "'DM Sans', sans-serif" },
            padding: 20,
            usePointStyle: true
          }
        },
        tooltip: {
          backgroundColor: '#1d1911',
          borderColor: 'rgba(201,146,42,0.3)',
          borderWidth: 1,
          titleColor: '#F5EDD8',
          bodyColor: '#A8906A',
          padding: 14,
          cornerRadius: 8
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(201,146,42,0.05)' },
          ticks: { color: '#A8906A', font: { size: 12 } }
        },
        y: {
          grid: { color: 'rgba(201,146,42,0.05)' },
          ticks: { color: '#A8906A', font: { size: 12 } },
          beginAtZero: true
        }
      }
    }
  });
}

/* ── Products from JSON ───────────────────────────────────── */
async function loadProductsFromData() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  // Data is inlined in HTML for static site, so we just render from the DOM data attributes
  // If the grid is already populated (server-rendered), skip
  if (grid.children.length > 0) return;
}
