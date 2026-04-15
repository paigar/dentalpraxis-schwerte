/* ==========================================================================
   Dental Praxis Schwerte — Main JavaScript
   ========================================================================== */

(function () {
  'use strict';

  // ---- Header scroll state ----
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---- Mobile menu ----
  const menuToggle = document.getElementById('menuToggle');
  const menuClose = document.getElementById('menuClose');
  const mobileMenu = document.getElementById('mobileMenu');

  const openMenu = () => {
    mobileMenu?.classList.add('is-open');
    mobileMenu?.setAttribute('aria-hidden', 'false');
    menuToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    mobileMenu?.classList.remove('is-open');
    mobileMenu?.setAttribute('aria-hidden', 'true');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  menuToggle?.addEventListener('click', openMenu);
  menuClose?.addEventListener('click', closeMenu);

  // Close mobile menu when clicking a link
  mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });

  // ---- Hero slider ----
  const heroSlider = document.getElementById('heroSlider');
  if (heroSlider) {
    const slides = Array.from(heroSlider.querySelectorAll('.hero__slide'));
    const dots = Array.from(document.querySelectorAll('#heroSliderDots .hero__slider-dot'));
    const captionEl = document.getElementById('heroSliderCaption');
    const currentEl = document.getElementById('heroSliderCurrent');
    let active = 0;
    let timer;

    const go = (i) => {
      active = (i + slides.length) % slides.length;
      slides.forEach((s, idx) => s.classList.toggle('is-active', idx === active));
      dots.forEach((d, idx) => d.classList.toggle('is-active', idx === active));
      if (captionEl) captionEl.textContent = slides[active].dataset.caption || '';
      if (currentEl) currentEl.textContent = String(active + 1).padStart(2, '0');
    };

    const next = () => go(active + 1);

    const start = () => {
      stop();
      timer = setInterval(next, 6500);
    };
    const stop = () => {
      if (timer) clearInterval(timer);
    };

    dots.forEach((d) => {
      d.addEventListener('click', () => {
        go(parseInt(d.dataset.index || '0', 10));
        start();
      });
    });

    // Pause on hover
    heroSlider.addEventListener('mouseenter', stop);
    heroSlider.addEventListener('mouseleave', start);

    // Pause when off-screen
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) start();
          else stop();
        });
      });
      io.observe(heroSlider);
    } else {
      start();
    }

    // Respect reduced motion
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) stop();
  }

  // ---- Click-to-load map (privacy-preserving) ----
  const mapCover = document.getElementById('contactMapCover');
  const mapContainer = document.getElementById('contactMap');
  if (mapCover && mapContainer) {
    mapCover.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.openstreetmap.org/export/embed.html?bbox=7.5590%2C51.4360%2C7.5830%2C51.4500&layer=mapnik&marker=51.4430%2C7.5710';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.title = 'Karte: Dental Praxis Schwerte';
      mapCover.replaceWith(iframe);
    }, { once: true });
  }

  // ---- Scroll-triggered reveals ----
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
      el.classList.add('is-visible');
    });
  }
})();
