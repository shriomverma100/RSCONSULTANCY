/**
 * RS CONSULTANCY — Services Page
 * Buttery smooth interactions, scroll-driven animations,
 * and micro-interactions for a 190fps-feel experience.
 */

(() => {
  'use strict';

  // ─── Unified Preloader ───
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
              // Start hero entrance animations after preloader fades
              setTimeout(animateHeroEntrance, 400);
          }, 400);
      }
      if (preloaderFill) preloaderFill.style.width = loadProgress + '%';
      if (preloaderCount) preloaderCount.textContent = Math.floor(loadProgress);
  }, 60);
  document.body.style.overflow = 'hidden';

  // ─── Hero Entrance Animations ───
  function animateHeroEntrance() {
    const heroLabel = document.getElementById('heroLabel');
    const heroDesc = document.getElementById('heroDesc');
    const heroActions = document.getElementById('heroActions');
    const heroStats = document.getElementById('heroStats');
    const lineInners = document.querySelectorAll('.hero-title .line-inner');

    // Animate title lines
    lineInners.forEach((line, i) => {
      setTimeout(() => {
        line.style.transition = `transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)`;
        line.style.transform = 'translateY(0)';
      }, i * 120);
    });

    // Label
    setTimeout(() => {
      heroLabel.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      heroLabel.style.opacity = '1';
      heroLabel.style.transform = 'translateY(0)';
    }, 300);

    // Description
    setTimeout(() => {
      heroDesc.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      heroDesc.style.opacity = '1';
      heroDesc.style.transform = 'translateY(0)';
    }, 500);

    // Actions
    setTimeout(() => {
      heroActions.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      heroActions.style.opacity = '1';
      heroActions.style.transform = 'translateY(0)';
    }, 650);

    // Stats
    setTimeout(() => {
      heroStats.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      heroStats.style.opacity = '1';
      heroStats.style.transform = 'translateY(0)';
    }, 800);

    // Animate stat numbers
    setTimeout(() => {
      document.querySelectorAll('.hero-stat-number').forEach(el => {
        const text = el.textContent;
        const match = text.match(/(\d+)/);
        if (match) {
          const target = parseInt(match[1]);
          const suffix = text.replace(match[1], '');
          animateCounter(el, target, suffix, 1500);
        }
      });
    }, 1000);
  }

  // ─── Counter Animation ───
  function animateCounter(el, target, suffix, duration) {
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out expo
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);

      el.innerHTML = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // ─── Navbar Scroll Effect ───
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  let navTicking = false;

  function updateNav() {
    const scrollY = window.scrollY;
    if (scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
    navTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!navTicking) {
      requestAnimationFrame(updateNav);
      navTicking = true;
    }
  }, { passive: true });

  // ─── Mobile Menu Toggle ───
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

  // ─── Scroll Reveal (Intersection Observer) ───
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve to save memory — they stay visible
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ─── Category Filter (Chip Navigation) ───
  const categoryChips = document.querySelectorAll('.category-chip');
  const categorySections = document.querySelectorAll('.category-section');

  categoryChips.forEach(chip => {
    chip.addEventListener('click', () => {
      // Update active chip
      categoryChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const target = chip.dataset.target;

      if (target === 'all') {
        // Show all
        categorySections.forEach(section => {
          section.style.display = '';
          // Re-trigger reveal for cards inside
          setTimeout(() => {
            section.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
              revealObserver.observe(el);
            });
          }, 100);
        });
      } else {
        categorySections.forEach(section => {
          if (section.dataset.category === target) {
            section.style.display = '';
            // Smooth scroll to section
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // Re-observe reveals
            setTimeout(() => {
              section.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
                el.classList.remove('visible');
                revealObserver.observe(el);
              });
            }, 300);
          } else {
            section.style.display = 'none';
          }
        });
      }
    });
  });

  // ─── Sticky Category Strip Behavior ───
  const categoryStrip = document.getElementById('categoryStrip');
  let stripTicking = false;

  function updateStrip() {
    const servicesSection = document.getElementById('services');
    if (!servicesSection) return;
    
    const servicesTop = servicesSection.getBoundingClientRect().top;
    const navHeight = navbar.offsetHeight;
    
    if (servicesTop <= navHeight) {
      categoryStrip.style.top = navHeight + 'px';
    } else {
      categoryStrip.style.top = '0';
    }
    stripTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!stripTicking) {
      requestAnimationFrame(updateStrip);
      stripTicking = true;
    }
  }, { passive: true });

  // ─── Magnetic Button Effect ───
  const magneticBtns = document.querySelectorAll('.magnetic');

  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1)';
      btn.style.transform = 'translate(0, 0)';
      setTimeout(() => {
        btn.style.transition = '';
      }, 400);
    });
  });

  // ─── Back to Top Button ───
  const backToTop = document.getElementById('backToTop');
  let bttTicking = false;

  function updateBackToTop() {
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
    bttTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!bttTicking) {
      requestAnimationFrame(updateBackToTop);
      bttTicking = true;
    }
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ─── Service Page URL Mapping ───
  const servicePageMap = {
    '001': 'services/iso-9001.html',
    '002': 'services/iso-14001.html',
    '003': 'services/iso-22000.html',
    '004': 'services/iso-17025.html',
    '005': 'services/iso-13485.html',
    '006': 'services/vessel-management.html',
    '007': 'services/mlc-isps.html',
    '008': 'services/rpsl.html',
    '009': 'services/doc-audit.html',
    '010': 'services/ohsas-45001.html',
    '011': 'services/ce-marking.html',
    '012': 'services/who-gmp.html',
    '013': 'services/haccp.html',
    '014': 'services/sa-8000.html',
    '015': 'services/tqm.html',
    '016': 'services/cmmi.html',
    '017': 'services/cyber-security.html',
    '018': 'services/website-development.html',
    '019': 'services/recruitment.html',
    '020': 'services/energy-audit.html',
    '021': 'services/iso-training.html'
  };

  // Helper: get the sub-page URL for a card
  function getCardUrl(card) {
    const indexEl = card.querySelector('.service-card-index');
    if (!indexEl) return null;
    return servicePageMap[indexEl.textContent.trim()] || null;
  }

  // ─── Smooth Anchor Links ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const stripHeight = categoryStrip ? categoryStrip.offsetHeight : 0;
        const offset = navHeight + stripHeight + 20;
        
        const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - offset,
          behavior: 'smooth'
        });
      }
    });
  });

  // ─── Wire up all "Learn More" links to sub-pages ───
  document.querySelectorAll('.service-card').forEach(card => {
    const url = getCardUrl(card);
    if (!url) return;

    // Update the Learn More <a> href
    const link = card.querySelector('a[href="#"]');
    if (link) {
      link.setAttribute('href', url);
      link.addEventListener('click', (e) => e.stopPropagation());
    }
  });

  // ─── Card Tilt Effect (subtle 3D) ───
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach(card => {
    // Add pointer cursor for clickable cards
    card.style.cursor = 'pointer';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      card.style.transform = `translateY(-4px) perspective(800px) rotateX(${y * -3}deg) rotateY(${x * 3}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      card.style.transform = 'translateY(0) perspective(800px) rotateX(0) rotateY(0)';
      setTimeout(() => {
        card.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      }, 500);
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'none';
    });
  });

  // ─── Parallax on Hero Section ───
  const heroGraphic = document.querySelector('.hero-graphic');
  let parallaxTicking = false;

  function updateParallax() {
    if (!heroGraphic) return;
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      const movement = scrollY * 0.15;
      heroGraphic.style.transform = `translateY(${movement}px)`;
    }
    parallaxTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!parallaxTicking) {
      requestAnimationFrame(updateParallax);
      parallaxTicking = true;
    }
  }, { passive: true });

  // ─── Active Category Tracking on Scroll ───
  let catTrackTicking = false;

  function updateActiveCategory() {
    const sections = document.querySelectorAll('.category-section');
    const navHeight = navbar.offsetHeight;
    const stripHeight = categoryStrip ? categoryStrip.offsetHeight : 0;
    const offset = navHeight + stripHeight + 100;

    let currentCategory = 'all';

    sections.forEach(section => {
      if (section.style.display === 'none') return;
      const rect = section.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) {
        currentCategory = section.dataset.category;
      }
    });

    const allChip = document.querySelector('.category-chip[data-target="all"]');
    if (allChip && allChip.classList.contains('active')) {
      // Subtle highlight - don't change active state
    }

    catTrackTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!catTrackTicking) {
      requestAnimationFrame(updateActiveCategory);
      catTrackTicking = true;
    }
  }, { passive: true });

  // ─── Service Card Click → Navigate to Sub-Page ───
  serviceCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't navigate if clicking an actual link inside the card
      if (e.target.closest('a[href]') && e.target.closest('a[href]').getAttribute('href') !== '#') return;

      const url = getCardUrl(card);
      if (!url) return;

      // Ripple effect
      const ripple = document.createElement('div');
      const rect = card.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: radial-gradient(circle, rgba(232, 80, 58, 0.15), transparent 70%);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleEffect 0.5s ease-out forwards;
        pointer-events: none;
        z-index: 0;
      `;

      card.appendChild(ripple);

      // Navigate after brief ripple animation
      setTimeout(() => {
        window.location.href = url;
      }, 300);
    });
  });

  // Add ripple keyframe animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleEffect {
      to {
        transform: scale(2);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  // ─── Ticker Pause on Hover ───
  const tickerTrack = document.getElementById('tickerTrack');
  if (tickerTrack) {
    tickerTrack.addEventListener('mouseenter', () => {
      tickerTrack.style.animationPlayState = 'paused';
    });
    tickerTrack.addEventListener('mouseleave', () => {
      tickerTrack.style.animationPlayState = 'running';
    });
  }

  // ─── Keyboard Navigation for Category Chips ───
  categoryChips.forEach((chip, index) => {
    chip.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = categoryChips[index + 1] || categoryChips[0];
        next.focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = categoryChips[index - 1] || categoryChips[categoryChips.length - 1];
        prev.focus();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        chip.click();
      }
    });
  });

  // ─── Performance: Use passive listeners globally ───
  // Already using passive: true on scroll listeners above

  // ─── Handle Resize for Responsiveness ───
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      updateStrip();
    }, 150);
  });

})();
