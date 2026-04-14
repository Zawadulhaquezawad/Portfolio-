/* ═══════════════════════════════════════════════════════════════
   ZAWAD PORTFOLIO — script.js
   Handles: cursor, nav, theme, scroll reveals, skill bars,
            smooth active links, form handling
═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── DOM Ready ─────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initCursor();
    initNavbar();
    initTheme();
    initMobileMenu();
    initScrollReveal();
    initSkillBars();
    initActiveNavLinks();
    initContactForm();
    initSmoothScroll();
  }

  /* ══════════════════════════════════════════════════════════
     CUSTOM CURSOR
  ══════════════════════════════════════════════════════════ */
  function initCursor() {
    const dot  = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX  = 0, ringY  = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top  = mouseY + 'px';
    });

    // Smooth ring follow
    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover state
    const hoverTargets = document.querySelectorAll('a, button, .project-card, .service-card, .skill-pill');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
      dot.style.opacity  = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      dot.style.opacity  = '1';
      ring.style.opacity = '1';
    });
  }

  /* ══════════════════════════════════════════════════════════
     NAVBAR SCROLL EFFECT
  ══════════════════════════════════════════════════════════ */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  /* ══════════════════════════════════════════════════════════
     THEME TOGGLE (dark / light)
  ══════════════════════════════════════════════════════════ */
  function initTheme() {
    const btn  = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');
    const html = document.documentElement;

    const saved = localStorage.getItem('zawad-theme') || 'dark';
    applyTheme(saved);

    if (btn) {
      btn.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem('zawad-theme', next);
      });
    }

    function applyTheme(theme) {
      html.setAttribute('data-theme', theme);
      if (icon) {
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
      }
    }
  }

  /* ══════════════════════════════════════════════════════════
     MOBILE MENU
  ══════════════════════════════════════════════════════════ */
  function initMobileMenu() {
    const burger = document.getElementById('hamburger');
    const links  = document.getElementById('navLinks');
    if (!burger || !links) return;

    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close on link click
    links.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('open');
        burger.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ══════════════════════════════════════════════════════════
     SCROLL REVEAL
  ══════════════════════════════════════════════════════════ */
  function initScrollReveal() {
    const targets = document.querySelectorAll('[data-reveal], [data-reveal-delay]');
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    targets.forEach(el => observer.observe(el));
  }

  /* ══════════════════════════════════════════════════════════
     SKILL BARS ANIMATION
  ══════════════════════════════════════════════════════════ */
  function initSkillBars() {
    const bars = document.querySelectorAll('.bar-fill');
    if (!bars.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar   = entry.target;
          const width = bar.getAttribute('data-width') || '0';
          // Stagger per index
          const index = [...bars].indexOf(bar);
          setTimeout(() => {
            bar.style.width = width + '%';
          }, index * 80);
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });

    bars.forEach(bar => observer.observe(bar));
  }

  /* ══════════════════════════════════════════════════════════
     ACTIVE NAV LINKS (IntersectionObserver)
  ══════════════════════════════════════════════════════════ */
  function initActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(s => observer.observe(s));
  }

  /* ══════════════════════════════════════════════════════════
     CONTACT FORM
  ══════════════════════════════════════════════════════════ */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn  = form.querySelector('button[type="submit"]');
      const name = form.querySelector('#name');
      const orig = btn.innerHTML;

      // Simple validation
      if (!name.value.trim()) {
        shakField(name);
        return;
      }

      // Simulate sending
      btn.innerHTML = '<span>Sending…</span> <i class="fas fa-spinner fa-spin"></i>';
      btn.disabled  = true;

      setTimeout(() => {
        btn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
        btn.style.background = '#5affca';
        form.reset();

        setTimeout(() => {
          btn.innerHTML = orig;
          btn.style.background = '';
          btn.disabled  = false;
        }, 3000);
      }, 1800);
    });

    function shakField(el) {
      el.style.borderColor = 'var(--accent-3)';
      el.animate([
        { transform: 'translateX(-6px)' },
        { transform: 'translateX(6px)' },
        { transform: 'translateX(-4px)' },
        { transform: 'translateX(4px)' },
        { transform: 'translateX(0)' }
      ], { duration: 300, easing: 'ease-out' });
      setTimeout(() => el.style.borderColor = '', 800);
    }
  }

  /* ══════════════════════════════════════════════════════════
     SMOOTH SCROLL (fallback for browsers)
  ══════════════════════════════════════════════════════════ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ══════════════════════════════════════════════════════════
     HERO TEXT STAGGER ON LOAD
  ══════════════════════════════════════════════════════════ */
  window.addEventListener('load', () => {
    const heroText  = document.querySelector('.hero-text');
    const heroVisual = document.querySelector('.hero-visual');
    const heroStats = document.querySelector('.hero-stats');

    if (heroText)   { setTimeout(() => heroText.classList.add('visible'), 100); }
    if (heroVisual) { setTimeout(() => heroVisual.classList.add('visible'), 300); }
    if (heroStats)  {
      heroStats.style.opacity = '0';
      heroStats.style.transform = 'translateY(16px)';
      heroStats.style.transition = 'opacity 0.6s ease 0.5s, transform 0.6s ease 0.5s';
      setTimeout(() => {
        heroStats.style.opacity = '1';
        heroStats.style.transform = 'translateY(0)';
      }, 500);
    }
  });

  /* ══════════════════════════════════════════════════════════
     TILT EFFECT ON PROJECT CARDS
  ══════════════════════════════════════════════════════════ */
  document.querySelectorAll('.project-card, .service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = (e.clientX - rect.left) / rect.width  - 0.5;
      const y      = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

})();