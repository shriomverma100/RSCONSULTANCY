/**
 * RS CONSULTANCY — Service Sub-Page
 * Shared JavaScript for all service detail pages
 */
(() => {
  'use strict';

  // ── Unified Preloader ──
  const preloader = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloaderFill');
  const preloaderCount = document.getElementById('preloaderCount');
  let loadProgress = 0;
  const loadInterval = setInterval(() => {
    loadProgress += Math.random() * 8 + 2;
    if (loadProgress >= 100) {
      loadProgress = 100;
      clearInterval(loadInterval);
      setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.style.overflow = '';
      }, 400);
    }
    if (preloaderFill) preloaderFill.style.width = loadProgress + '%';
    if (preloaderCount) preloaderCount.textContent = Math.floor(loadProgress);
  }, 60);
  document.body.style.overflow = 'hidden';

  // ── Nav scroll ──
  const nav = document.querySelector('.sp-nav');
  let navTick = false;
  window.addEventListener('scroll', () => {
    if (!navTick) { requestAnimationFrame(() => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
      navTick = false;
    }); navTick = true; }
  }, { passive: true });

  // ── Mobile menu toggle ──
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    document.querySelectorAll('.mobile-menu-link').forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        menuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // ── Reveal on scroll ──
  const revealEls = document.querySelectorAll('.reveal, .reveal-scale');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(el => revealObs.observe(el));

  // ── FAQ Accordion ──
  document.querySelectorAll('.sp-faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.sp-faq-item');
      const wasOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.sp-faq-item.open').forEach(i => i.classList.remove('open'));
      // Toggle clicked
      if (!wasOpen) item.classList.add('open');
    });
  });

  // ── Back to top ──
  const btt = document.querySelector('.sp-back-to-top');
  if (btt) {
    let bttTick = false;
    window.addEventListener('scroll', () => {
      if (!bttTick) { requestAnimationFrame(() => {
        btt.classList.toggle('visible', window.scrollY > 500);
        bttTick = false;
      }); bttTick = true; }
    }, { passive: true });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ── Smooth anchors ──
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const el = document.querySelector(id);
      if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  // ── Feature card tilt ──
  document.querySelectorAll('.sp-feature-card, .sp-benefit-card, .sp-related-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `translateY(-4px) perspective(800px) rotateX(${y*-2}deg) rotateY(${x*2}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
      card.style.transform = '';
      setTimeout(() => card.style.transition = 'all 0.5s cubic-bezier(0.16,1,0.3,1)', 500);
    });
    card.addEventListener('mouseenter', () => card.style.transition = 'none');
  });

  // ── Magnetic buttons ──
  document.querySelectorAll('.sp-btn-primary').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width/2;
      const y = e.clientY - r.top - r.height/2;
      btn.style.transform = `translate(${x*0.12}px, ${y*0.12}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transition = 'transform 0.4s ease';
      btn.style.transform = '';
      setTimeout(() => btn.style.transition = '', 400);
    });
  });
})();
