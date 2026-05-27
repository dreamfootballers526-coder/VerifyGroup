/* ═══════════════════════════════════════════════
   VERIFY GROUP — script.js
   GSAP ScrollTrigger animations + UI interactions
═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─────────────────────────────────────────────
  // 0. GSAP Plugin Registration
  // ─────────────────────────────────────────────
  gsap.registerPlugin(ScrollTrigger);


  // ─────────────────────────────────────────────
  // 1. CUSTOM CURSOR (desktop only)
  // ─────────────────────────────────────────────
  const cursor       = document.getElementById('cursor');
  const cursorFollow = document.getElementById('cursor-follower');

  if (cursor && cursorFollow && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let followX = 0, followY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.1, ease: 'none' });
    });

    // Smooth follower via rAF
    const animateCursor = () => {
      followX += (mouseX - followX) * 0.12;
      followY += (mouseY - followY) * 0.12;
      gsap.set(cursorFollow, { x: followX, y: followY });
      requestAnimationFrame(animateCursor);
    };
    animateCursor();
  }


  // ─────────────────────────────────────────────
  // 2. NAVBAR: scroll state + mobile toggle
  // ─────────────────────────────────────────────
  const navbar      = document.getElementById('navbar');
  const menuToggle  = document.getElementById('menu-toggle');
  const mobileMenu  = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('.mobile-nav-link') : [];

  // Scroll class
  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Mobile toggle
  if (menuToggle && mobileMenu) {
    let menuOpen = false;
    const lines = menuToggle.querySelectorAll('.hamburger-line');

    menuToggle.addEventListener('click', () => {
      menuOpen = !menuOpen;
      menuToggle.setAttribute('aria-expanded', menuOpen);
      mobileMenu.setAttribute('aria-hidden', !menuOpen);
      mobileMenu.classList.toggle('open', menuOpen);

      if (menuOpen) {
        gsap.to(lines[0], { rotation: 45, y: 6, duration: 0.3, ease: 'power2.out' });
        gsap.to(lines[1], { opacity: 0, duration: 0.2 });
        gsap.to(lines[2], { rotation: -45, y: -6, duration: 0.3, ease: 'power2.out' });
      } else {
        gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3, ease: 'power2.out' });
        gsap.to(lines[1], { opacity: 1, duration: 0.2 });
        gsap.to(lines[2], { rotation: 0, y: 0, duration: 0.3, ease: 'power2.out' });
      }
    });

    // Close on nav link click
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu.classList.remove('open');
        mobileMenu.setAttribute('aria-hidden', true);
        menuToggle.setAttribute('aria-expanded', false);
        gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3, ease: 'power2.out' });
        gsap.to(lines[1], { opacity: 1, duration: 0.2 });
        gsap.to(lines[2], { rotation: 0, y: 0, duration: 0.3, ease: 'power2.out' });
      });
    });
  }


  // ─────────────────────────────────────────────
  // 3. HERO ENTRANCE ANIMATION
  //    Staggered reveal on page load
  // ─────────────────────────────────────────────
  const heroTL = gsap.timeline({ delay: 0.2 });

  heroTL
    .to('#hero-eyebrow', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
    })
    .to('#hero-headline', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
    }, '-=0.5')
    .to('#hero-sub', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
    }, '-=0.6')
    .to('#hero-ctas', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5')
    .to('#hero-telemetry', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.3');

  // Subtle hero parallax on scroll
  gsap.to('#hero-headline', {
    yPercent: -20,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    }
  });

  gsap.to('#hero-sub', {
    yPercent: -10,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    }
  });

  gsap.to('.hero-bg-number', {
    yPercent: 15,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 2,
    }
  });


  // ─────────────────────────────────────────────
  // 4. COUNTER ANIMATION (hero telemetry numbers)
  // ─────────────────────────────────────────────
  const counters = document.querySelectorAll('[data-count]');

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'), 10);
    const isLarge = target >= 1000;

    ScrollTrigger.create({
      trigger: '#hero-telemetry',
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          delay: 0.3,
          onUpdate: function () {
            const v = Math.round(this.targets()[0].val);
            counter.textContent = isLarge
              ? v.toLocaleString()
              : v.toString();
          },
          onComplete: () => {
            counter.textContent = isLarge
              ? target.toLocaleString()
              : target.toString();
          }
        });
      }
    });
  });


  // ─────────────────────────────────────────────
  // 5. SECTION REVEAL — .reveal-block (headers)
  // ─────────────────────────────────────────────
  document.querySelectorAll('.reveal-block').forEach(el => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 82%',
        toggleActions: 'play none none none',
      }
    });
  });


  // ─────────────────────────────────────────────
  // 6. CARD STAGGER REVEALS
  // ─────────────────────────────────────────────

  // Racing section cards
  const racingCards = document.querySelectorAll('#racing .reveal-card');
  if (racingCards.length) {
    gsap.to(racingCards, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: {
        trigger: '#racing .grid',
        start: 'top 80%',
        toggleActions: 'play none none none',
      }
    });
  }

  // Engineering section cards
  const engCards = document.querySelectorAll('#engineering .reveal-card');
  if (engCards.length) {
    gsap.to(engCards, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.15,
      scrollTrigger: {
        trigger: '#engineering',
        start: 'top 75%',
        toggleActions: 'play none none none',
      }
    });
  }

  // Contact reveal
  const contactBlock = document.querySelector('#contact .reveal-block');
  if (contactBlock) {
    gsap.to(contactBlock, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#contact',
        start: 'top 78%',
        toggleActions: 'play none none none',
      }
    });
  }


  // ─────────────────────────────────────────────
  // 7. PROGRESS BAR ANIMATION
  // ─────────────────────────────────────────────
  document.querySelectorAll('.progress-fill').forEach(bar => {
    ScrollTrigger.create({
      trigger: bar,
      start: 'top 90%',
      once: true,
      onEnter: () => bar.classList.add('animated'),
    });
  });


  // ─────────────────────────────────────────────
  // 8. SECTION NUMBER PARALLAX (subtle)
  // ─────────────────────────────────────────────
  gsap.utils.toArray('.monocoque-bg-text').forEach(text => {
    gsap.to(text, {
      yPercent: -15,
      ease: 'none',
      scrollTrigger: {
        trigger: text.closest('section'),
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      }
    });
  });


  // ─────────────────────────────────────────────
  // 9. HORIZONTAL MARQUEE effect on section entry
  //    (red accent line slides in from left)
  // ─────────────────────────────────────────────
  gsap.utils.toArray('.section-line-left').forEach(line => {
    gsap.fromTo(line,
      { scaleY: 0, transformOrigin: 'top center' },
      {
        scaleY: 1,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: line.closest('section'),
          start: 'top 70%',
          toggleActions: 'play none none none',
        }
      }
    );
  });


  // ─────────────────────────────────────────────
  // 10. NAV LINK ACTIVE STATE on scroll
  // ─────────────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const setActiveLink = (id) => {
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${id}`) {
        link.style.color = 'var(--white)';
      } else {
        link.style.color = '';
      }
    });
  };

  sections.forEach(section => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => setActiveLink(section.id),
      onEnterBack: () => setActiveLink(section.id),
    });
  });


  // ─────────────────────────────────────────────
  // 11. CARD TILT on mouse move (subtle 3D)
  // ─────────────────────────────────────────────
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.racing-card, .engineering-card, .monocoque-hero-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width  - 0.5;
        const y = (e.clientY - rect.top)  / rect.height - 0.5;

        gsap.to(card, {
          rotateX: -y * 4,
          rotateY:  x * 4,
          transformPerspective: 800,
          duration: 0.4,
          ease: 'power2.out',
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.6,
          ease: 'power3.out',
        });
      });
    });
  }


  // ─────────────────────────────────────────────
  // 12. BUTTON MAGNETIC EFFECT (hero CTAs)
  // ─────────────────────────────────────────────
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width  / 2) * 0.3;
        const y = (e.clientY - rect.top  - rect.height / 2) * 0.3;
        gsap.to(btn, { x, y, duration: 0.4, ease: 'power2.out' });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }


  // ─────────────────────────────────────────────
  // 13. FOOTER fade-in
  // ─────────────────────────────────────────────
  gsap.fromTo('footer',
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: 'footer',
        start: 'top 95%',
        toggleActions: 'play none none none',
      }
    }
  );

});
