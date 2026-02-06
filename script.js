/**
 * ALKASTAN - Modern Interactive Script v2
 * Scroll animations, parallax effects, interactive elements
 */

(function() {
    'use strict';

    // DOM Elements
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav__link');

    // -------------------------------------------------------------------------
    // Mobile Navigation
    // -------------------------------------------------------------------------
    function toggleNav() {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', hamburger.classList.contains('active'));
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    }

    function closeNav() {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    // -------------------------------------------------------------------------
    // Header Scroll Effect
    // -------------------------------------------------------------------------
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // -------------------------------------------------------------------------
    // Smooth Scroll
    // -------------------------------------------------------------------------
    function smoothScrollTo(target) {
        const element = document.querySelector(target);
        if (!element) return;

        const headerHeight = header.offsetHeight;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }

    // -------------------------------------------------------------------------
    // Intersection Observer for Animations
    // -------------------------------------------------------------------------
    function setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');

                    // Staggered animation for children
                    const children = entry.target.querySelectorAll('.animate-child');
                    children.forEach((child, index) => {
                        child.style.transitionDelay = `${index * 100}ms`;
                        child.classList.add('animate-in');
                    });
                }
            });
        }, observerOptions);

        // Observe sections
        document.querySelectorAll('section').forEach(section => {
            section.classList.add('animate-section');
            observer.observe(section);
        });

        // Observe cards
        document.querySelectorAll('.service-card, .hero__card, .contact-card, .about__service').forEach(card => {
            card.classList.add('animate-card');
            observer.observe(card);
        });
    }

    // -------------------------------------------------------------------------
    // Mouse Parallax Effect for Hero Cards
    // -------------------------------------------------------------------------
    function setupParallaxEffect() {
        const heroVisual = document.querySelector('.hero__visual');
        if (!heroVisual) return;

        const cards = heroVisual.querySelectorAll('.hero__card');

        document.addEventListener('mousemove', (e) => {
            if (window.innerWidth < 1024) return;

            const mouseX = e.clientX / window.innerWidth - 0.5;
            const mouseY = e.clientY / window.innerHeight - 0.5;

            cards.forEach((card, index) => {
                const depth = (index + 1) * 0.5;
                const moveX = mouseX * 20 * depth;
                const moveY = mouseY * 20 * depth;

                card.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
    }

    // -------------------------------------------------------------------------
    // Tilt Effect on Service Cards
    // -------------------------------------------------------------------------
    function setupTiltEffect() {
        const cards = document.querySelectorAll('.service-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                if (window.innerWidth < 1024) return;

                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // -------------------------------------------------------------------------
    // Counter Animation
    // -------------------------------------------------------------------------
    function animateCounter(element, target, suffix = '') {
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * easeOut);

            element.textContent = current + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    function setupCounterAnimation() {
        const counters = document.querySelectorAll('.hero__card-number, .stat-card__number');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.animated) {
                    entry.target.dataset.animated = 'true';

                    const text = entry.target.textContent.trim();

                    if (text.includes('M')) {
                        animateCounter(entry.target, 7.5, 'M');
                    } else if (text.includes('%')) {
                        const num = parseInt(text);
                        animateCounter(entry.target, num, '%');
                    } else if (text.match(/^\d{4}$/)) {
                        animateCounter(entry.target, parseInt(text), '');
                    } else if (text.includes('Top')) {
                        // Don't animate this one
                    }
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    }

    // -------------------------------------------------------------------------
    // Magnetic Button Effect
    // -------------------------------------------------------------------------
    function setupMagneticButtons() {
        const buttons = document.querySelectorAll('.btn--primary');

        buttons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                if (window.innerWidth < 1024) return;

                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    // -------------------------------------------------------------------------
    // Email Obfuscation (anti-spam)
    // -------------------------------------------------------------------------
    function setupEmailProtection() {
        var u = 'alkastan';
        var d = 'alkastan.com';
        var emailLink = document.getElementById('email-link');
        var emailValue = document.getElementById('email-value');

        if (emailLink && emailValue) {
            var addr = u + '@' + d;
            emailLink.href = 'mail' + 'to:' + addr;
            emailValue.textContent = addr;
        }
    }

    // -------------------------------------------------------------------------
    // Add CSS for animations
    // -------------------------------------------------------------------------
    function addAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .animate-section {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.6s ease, transform 0.6s ease;
            }

            .animate-section.animate-in {
                opacity: 1;
                transform: translateY(0);
            }

            .animate-card {
                opacity: 0;
                transform: translateY(20px);
                transition: opacity 0.5s ease, transform 0.5s ease;
            }

            .animate-card.animate-in {
                opacity: 1;
                transform: translateY(0);
            }

            /* Hero section should be visible immediately */
            #hero.animate-section {
                opacity: 1;
                transform: none;
            }
        `;
        document.head.appendChild(style);
    }

    // -------------------------------------------------------------------------
    // Initialize
    // -------------------------------------------------------------------------
    function init() {
        // Add animation styles
        addAnimationStyles();

        // Mobile nav
        if (hamburger) {
            hamburger.addEventListener('click', toggleNav);
        }

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                closeNav();
                const href = link.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    smoothScrollTo(href);
                }
            });
        });

        // Close nav on outside click
        document.addEventListener('click', (e) => {
            if (nav.classList.contains('active') &&
                !nav.contains(e.target) &&
                !hamburger.contains(e.target)) {
                closeNav();
            }
        });

        // Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('active')) {
                closeNav();
            }
        });

        // Header scroll
        window.addEventListener('scroll', handleHeaderScroll, { passive: true });
        handleHeaderScroll();

        // Smooth scroll for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href !== '#') {
                    e.preventDefault();
                    smoothScrollTo(href);
                }
            });
        });

        // Email protection
        setupEmailProtection();

        // Setup effects
        setupScrollAnimations();
        setupParallaxEffect();
        setupTiltEffect();
        setupCounterAnimation();
        setupMagneticButtons();
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
