/* ===================================
   RS CONSULTANCY — HOMEPAGE SCRIPTS V2
   Buttery smooth interactions (no custom cursor)
   =================================== */

(function() {
    'use strict';

    // ========== PRELOADER ==========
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
                initAnimations();
            }, 400);
        }
        if (preloaderFill) preloaderFill.style.width = loadProgress + '%';
        if (preloaderCount) preloaderCount.textContent = Math.floor(loadProgress);
    }, 60);

    document.body.style.overflow = 'hidden';

    // ========== NAVIGATION ==========
    const nav = document.getElementById('nav');
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }, { passive: true });

    // Mobile menu toggle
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
    }

    // ========== SCROLL REVEAL ==========
    function initAnimations() {
        const revealElements = document.querySelectorAll('[data-reveal]');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    // Stagger animations for sibling elements
                    const siblings = entry.target.parentElement.querySelectorAll('[data-reveal]');
                    let delay = 0;
                    siblings.forEach((sib, idx) => {
                        if (sib === entry.target) delay = idx * 0.08;
                    });
                    entry.target.style.transitionDelay = delay + 's';
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });

        revealElements.forEach(el => revealObserver.observe(el));

        // Process steps observer
        const processSteps = document.querySelectorAll('.process-step');
        const processObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.3 });
        processSteps.forEach(step => processObserver.observe(step));

        // Global stats bars observer
        const globalStats = document.querySelectorAll('.global-stat');
        const globalObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    globalObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        globalStats.forEach(stat => globalObserver.observe(stat));
    }

    // ========== COUNTER ANIMATION ==========
    function animateCounters() {
        const counters = document.querySelectorAll('[data-count]');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-count'));
                    animateNumber(entry.target, 0, target, 2000);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    function animateNumber(element, start, end, duration) {
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out quint
            const eased = 1 - Math.pow(1 - progress, 5);
            const current = Math.floor(start + (end - start) * eased);
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = end;
            }
        }
        requestAnimationFrame(update);
    }

    animateCounters();

    // ========== SMOOTH SCROLL ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            // Only handle same-page anchors
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }
            }
        });
    });

    // ========== PARALLAX EFFECTS ==========
    let ticking = false;

    function handleParallax() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;

        // Hero parallax
        const heroGraphic = document.querySelector('.hero-graphic');
        const heroAccent = document.querySelector('.hero-image-accent');
        
        if (heroGraphic && scrollY < windowHeight) {
            const progress = scrollY / windowHeight;
            heroGraphic.style.transform = `translateY(${progress * 30}px)`;
            if (heroAccent) {
                heroAccent.style.transform = `translateY(${progress * -20}px)`;
            }
        }

        // Contact bg text parallax
        const contactBgText = document.querySelector('.contact-bg-text');
        if (contactBgText) {
            const contactSection = document.querySelector('.contact');
            const contactRect = contactSection.getBoundingClientRect();
            if (contactRect.top < windowHeight && contactRect.bottom > 0) {
                const progress = (windowHeight - contactRect.top) / (windowHeight + contactRect.height);
                contactBgText.style.transform = `translateY(${-50 + progress * 15}%)`;
            }
        }

        // Stats bg number parallax
        const statsBgNum = document.querySelector('.stats-bg-number');
        if (statsBgNum) {
            const statsSection = document.querySelector('.stats');
            const statsRect = statsSection.getBoundingClientRect();
            if (statsRect.top < windowHeight && statsRect.bottom > 0) {
                const progress = (windowHeight - statsRect.top) / (windowHeight + statsRect.height);
                statsBgNum.style.transform = `translateY(${-50 + progress * 20}%)`;
            }
        }

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(handleParallax);
            ticking = true;
        }
    }, { passive: true });

    // ========== SERVICE CARD TILT ==========
    const serviceItems = document.querySelectorAll('.service-item');
    const isMobileDevice = () => window.matchMedia('(max-width: 968px)').matches;
    
    serviceItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            if (isMobileDevice()) return;
            const rect = item.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            item.style.transform = `perspective(800px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) scale(1.015)`;
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = '';
            item.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            setTimeout(() => { item.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)'; }, 500);
        });
    });

    // ========== DIFFERENTIATOR CARD GLOW ==========
    document.querySelectorAll('.diff-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (isMobileDevice()) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 79, 56, 0.04), var(--white) 60%)`;
        });
        card.addEventListener('mouseleave', () => { card.style.background = ''; });
    });

    // ========== STAT CARD GLOW ==========
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (isMobileDevice()) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 79, 56, 0.06), transparent 60%)`;
        });
        card.addEventListener('mouseleave', () => { card.style.background = ''; });
    });

    // ========== INDUSTRY CARD HOVER LIFT ==========
    document.querySelectorAll('.industry-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (isMobileDevice()) return;
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `translateY(-6px) perspective(600px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ========== RIPPLE EFFECT ON BUTTONS ==========
    document.querySelectorAll('.btn-primary, .btn-outline, .btn-secondary, .nav-cta-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px; height: ${size}px;
                left: ${x}px; top: ${y}px;
                background: rgba(255, 255, 255, 0.25);
                border-radius: 50%;
                transform: scale(0);
                animation: rippleEffect 0.6s ease-out forwards;
                pointer-events: none; z-index: 2;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple keyframes
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `@keyframes rippleEffect { to { transform: scale(2.5); opacity: 0; } }`;
    document.head.appendChild(rippleStyle);

    // ========== HERO PARTICLES ==========
    function createParticles() {
        const container = document.getElementById('heroParticles');
        if (!container) return;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            const size = Math.random() * 5 + 2;
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const duration = Math.random() * 20 + 12;
            const delay = Math.random() * 8;
            const opacity = Math.random() * 0.12 + 0.04;
            const isAccent = Math.random() > 0.6;

            particle.style.cssText = `
                position: absolute;
                width: ${size}px; height: ${size}px;
                left: ${x}%; top: ${y}%;
                background: ${isAccent ? '#FF4F38' : '#1A1A1A'};
                border-radius: ${Math.random() > 0.5 ? '50%' : '1px'};
                opacity: ${opacity};
                animation: particleFloat${i % 4} ${duration}s ease-in-out ${delay}s infinite;
            `;
            container.appendChild(particle);
        }

        const particleStyles = document.createElement('style');
        particleStyles.textContent = `
            @keyframes particleFloat0 {
                0%, 100% { transform: translate(0, 0); }
                33% { transform: translate(25px, -30px); }
                66% { transform: translate(-15px, 20px); }
            }
            @keyframes particleFloat1 {
                0%, 100% { transform: translate(0, 0); }
                33% { transform: translate(-20px, 25px); }
                66% { transform: translate(30px, -15px); }
            }
            @keyframes particleFloat2 {
                0%, 100% { transform: translate(0, 0); }
                33% { transform: translate(15px, 20px); }
                66% { transform: translate(-25px, -25px); }
            }
            @keyframes particleFloat3 {
                0%, 100% { transform: translate(0, 0); }
                33% { transform: translate(-30px, -20px); }
                66% { transform: translate(20px, 30px); }
            }
        `;
        document.head.appendChild(particleStyles);
    }
    createParticles();

    // ========== TEXT SCRAMBLE ON HOVER ==========
    class TextScramble {
        constructor(el) {
            this.el = el;
            this.chars = '!<>-_\\/[]{}—=+*^?#________';
            this.originalText = el.textContent;
            this.isAnimating = false;
        }
        scramble() {
            if (this.isAnimating) return;
            this.isAnimating = true;
            const length = this.originalText.length;
            let iterations = 0;
            
            const interval = setInterval(() => {
                this.el.textContent = this.originalText
                    .split('')
                    .map((char, index) => {
                        if (index < iterations) return this.originalText[index];
                        return this.chars[Math.floor(Math.random() * this.chars.length)];
                    })
                    .join('');
                
                iterations += 0.6;
                if (iterations >= length) {
                    clearInterval(interval);
                    this.el.textContent = this.originalText;
                    this.isAnimating = false;
                }
            }, 30);
        }
    }

    // Apply scramble to nav links
    document.querySelectorAll('.nav-link-text').forEach(el => {
        const scrambler = new TextScramble(el);
        el.parentElement.addEventListener('mouseenter', () => scrambler.scramble());
    });

    // Apply scramble to service names
    document.querySelectorAll('.service-name').forEach(el => {
        const scrambler = new TextScramble(el);
        const parent = el.closest('.service-item');
        if (parent) parent.addEventListener('mouseenter', () => scrambler.scramble());
    });

    // Apply scramble to diff card titles
    document.querySelectorAll('.diff-card-title').forEach(el => {
        const scrambler = new TextScramble(el);
        const parent = el.closest('.diff-card');
        if (parent) parent.addEventListener('mouseenter', () => scrambler.scramble());
    });

    // Apply scramble to industry card titles
    document.querySelectorAll('.industry-card h4').forEach(el => {
        const scrambler = new TextScramble(el);
        const parent = el.closest('.industry-card');
        if (parent) parent.addEventListener('mouseenter', () => scrambler.scramble());
    });

    // ========== MARQUEE SPEED ON HOVER ==========
    const marqueeContent = document.querySelector('.marquee-content');
    const marqueeSection = document.querySelector('.marquee-section');
    if (marqueeSection && marqueeContent) {
        marqueeSection.addEventListener('mouseenter', () => { marqueeContent.style.animationDuration = '80s'; });
        marqueeSection.addEventListener('mouseleave', () => { marqueeContent.style.animationDuration = '40s'; });
    }

    // ========== KEYBOARD SUPPORT ==========
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('active')) {
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ========== ABOUT FEATURE HOVER STAGGER ==========
    document.querySelectorAll('.about-feature').forEach((feat, i) => {
        feat.addEventListener('mouseenter', () => {
            feat.style.borderColor = '#FF4F38';
            feat.style.transform = 'translateX(8px)';
        });
        feat.addEventListener('mouseleave', () => {
            feat.style.borderColor = '';
            feat.style.transform = '';
        });
    });

    // ========== HERO INFO CARD COUNTER ON HOVER ==========
    document.querySelectorAll('.hero-info-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            const stat = card.querySelector('.hero-info-stat');
            if (stat) {
                stat.style.transform = 'scale(1.1)';
                stat.style.color = '#FF4F38';
                stat.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
            }
        });
        card.addEventListener('mouseleave', () => {
            const stat = card.querySelector('.hero-info-stat');
            if (stat) {
                stat.style.transform = '';
                stat.style.color = '';
            }
        });
    });

    // ========== INTERACTIVE 3D BOAT ==========
    const boatContainer = document.querySelector('.hero-interactive-boat-container');
    const boatPivot = document.getElementById('interactiveBoat');
    
    if (boatContainer && boatPivot && !isMobileDevice()) {
        boatContainer.addEventListener('mousemove', (e) => {
            const rect = boatContainer.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
            
            const maxRotX = 30; 
            const maxRotY = 40; 
            
            // scale(2) is our base size
            boatPivot.style.transform = `scale(2) rotateX(${-y * maxRotX}deg) rotateY(${x * maxRotY}deg) translateZ(20px)`;
            boatPivot.style.transition = 'transform 0.1s ease-out';
        });
        
        boatContainer.addEventListener('mouseleave', () => {
            boatPivot.style.transform = 'scale(2) rotateX(0deg) rotateY(0deg) translateZ(0px)';
            boatPivot.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        });
    }

    // ========== HERO THREAD CONNECTING BOATS ==========
    const threadPath = document.getElementById('heroThreadPath');
    const boat3D = document.querySelector('.interactive-boat-pivot');
    const rightBoat = document.querySelector('.hero-graphic');
    const heroInner = document.querySelector('.hero-inner');

    function updateThread() {
        if(threadPath && boat3D && rightBoat && heroInner) {
            const innerRect = heroInner.getBoundingClientRect();
            const b1Rect = boat3D.getBoundingClientRect();
            const b2Rect = rightBoat.getBoundingClientRect();
            
            // 3D boat center
            const x1 = b1Rect.left + b1Rect.width/2 - innerRect.left;
            const y1 = b1Rect.top + b1Rect.height/2 - innerRect.top;
            
            // Right boat center (approximate mast center)
            const x2 = b2Rect.left + b2Rect.width * 0.4 - innerRect.left;
            const y2 = b2Rect.top + b2Rect.height * 0.4 - innerRect.top;
            
            // Bezier control points for drooping curve
            const cx1 = x1 + (x2 - x1) * 0.3;
            const cy1 = y1 + Math.abs(x2 - x1) * 0.2;
            const cx2 = x1 + (x2 - x1) * 0.7;
            const cy2 = y2 + Math.abs(x2 - x1) * 0.2;
            
            threadPath.setAttribute('d', `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`);
        }
        requestAnimationFrame(updateThread);
    }
    if(threadPath) updateThread();

    // ========== SCROLL COMPANION BOAT ==========
    const scrollBoat = document.getElementById('scrollCompanion');
    if (scrollBoat && !isMobileDevice()) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let boatX = window.innerWidth - 60;
        let boatY = 100;
        
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        function updateScrollCompanion() {
            const scrollHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const scrollPercent = Math.max(0, Math.min(1, window.scrollY / scrollHeight));
            
            // Base anchor on the right side of screen
            const baseX = window.innerWidth - 80;
            // Map Y from top to bottom
            const baseY = 80 + scrollPercent * (window.innerHeight - 160);
            
            // It slightly wants to follow the cursor (companion effect)
            const offsetX = (mouseX - baseX) * 0.08;
            const offsetY = (mouseY - baseY) * 0.08;
            
            const targetX = baseX + offsetX;
            const targetY = baseY + offsetY;
            
            // Smooth easing
            boatX += (targetX - boatX) * 0.1;
            boatY += (targetY - boatY) * 0.1;
            
            // Tilt based on horizontal movement direction
            const dx = targetX - boatX;
            const tilt = dx * 2; 
            
            scrollBoat.style.transform = `translate(${boatX}px, ${boatY}px) rotate(${tilt}deg)`;
            scrollBoat.style.opacity = '1';
            
            requestAnimationFrame(updateScrollCompanion);
        }
        updateScrollCompanion();
    }

})();

