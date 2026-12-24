const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

/* =========================================
   ATELIER INTERACTIONS
   Additive enhancements — keeps existing JS
========================================= */

(() => {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const finePointer = window.matchMedia(
    '(hover: hover) and (pointer: fine)'
  ).matches;

  /* 1. LIVE TIME GREETING */

  const heroContent = document.querySelector('.hero-content');
  const heroHeading = heroContent?.querySelector('h1');

  if (heroContent && heroHeading) {
    const greeting = document.createElement('p');
    greeting.className = 'atelier-time-greeting';
    greeting.setAttribute('aria-live', 'polite');
    heroContent.insertBefore(greeting, heroHeading);

    const updateGreeting = () => {
      const hour = new Date().getHours();

      let message = 'A lovely evening to you.';

      if (hour >= 5 && hour < 12) {
        message = 'Good morning. Take it slow.';
      } else if (hour >= 12 && hour < 17) {
        message = 'Good afternoon. Stay a while.';
      } else if (hour >= 17 && hour < 21) {
        message = 'Good evening. Make yourself at home.';
      }

      greeting.textContent = message;
    };

    updateGreeting();
    window.setInterval(updateGreeting, 15 * 60 * 1000);
  }

  /* 2. SCROLL REVEAL */

  const revealTargets = document.querySelectorAll(
    [
      '.section-kicker',
      '.intro-grid',
      '.image-frame',
      '.section-heading',
      '.menu-card',
      '.quote-band blockquote',
      '.space-copy',
      '.space-photos',
      '.visit-grid',
      '.footer-logo',
      '.footer small',
      '.project-story-intro',
      '.project-detail',
      '.project-story-outro'
    ].join(',')
  );

  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('motion-ready');

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.14,
      rootMargin: '0px 0px -45px 0px'
    });

    revealTargets.forEach((element, index) => {
      element.classList.add('atelier-reveal');

      if (element.matches('.image-frame, .space-photos')) {
        element.classList.add('reveal-image');
      }

      element.style.setProperty(
        '--reveal-delay',
        `${(index % 3) * 100}ms`
      );

      revealObserver.observe(element);
    });
  }

  /* 3. PARALLAX */

  const parallaxElements = [
    {
      element: document.querySelector('.hero-image'),
      speed: 0.16
    },
    {
      element: document.querySelector('.image-frame img'),
      speed: 0.07
    },
    {
      element: document.querySelector('.space-large'),
      speed: 0.08
    }
  ].filter(item => item.element);

  if (!reduceMotion && parallaxElements.length) {
    parallaxElements.forEach(({ element }) => {
      element.classList.add('atelier-parallax');
    });

    let parallaxFrame = null;

    const updateParallax = () => {
      parallaxElements.forEach(({ element, speed }) => {
        const rect = element.getBoundingClientRect();
        const distance = rect.top + rect.height / 2 - window.innerHeight / 2;
        const offset = distance * -speed;

        element.style.setProperty(
          '--parallax-y',
          `${offset.toFixed(1)}px`
        );
      });

      parallaxFrame = null;
    };

    const requestParallax = () => {
      if (!parallaxFrame) {
        parallaxFrame = requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', requestParallax, { passive: true });
    window.addEventListener('resize', requestParallax);
    requestParallax();
  }

  /* 4. MAGNETIC BUTTONS */

  if (finePointer && !reduceMotion) {
    const magneticElements = document.querySelectorAll(
      '.button, .nav-cta, .text-link'
    );

    magneticElements.forEach(element => {
      element.classList.add('magnetic-button');

      element.addEventListener('pointermove', event => {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        element.style.transform =
          `translate(${x * 0.10}px, ${y * 0.16}px)`;
      });

      element.addEventListener('pointerleave', () => {
        element.style.transform = '';
      });
    });
  }

  /* 5. CUSTOM CURSOR + COFFEE RING */

  if (finePointer && !reduceMotion) {
    const cursorDot = document.createElement('div');
    cursorDot.className = 'atelier-cursor-dot';
    cursorDot.setAttribute('aria-hidden', 'true');

    const cursorRing = document.createElement('div');
    cursorRing.className = 'atelier-cursor-ring';
    cursorRing.setAttribute('aria-hidden', 'true');

    const cursorLabel = document.createElement('span');
    cursorLabel.className = 'atelier-cursor-label';
    cursorRing.appendChild(cursorLabel);

    const coffeeRing = document.createElement('div');
    coffeeRing.className = 'atelier-coffee-ring';
    coffeeRing.setAttribute('aria-hidden', 'true');

    document.body.append(cursorDot, cursorRing, coffeeRing);

    let mouseX = -100;
    let mouseY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringX = -100;
    let ringY = -100;
    let coffeeX = -100;
    let coffeeY = -100;
    let cursorFrame = null;

    const animateCursor = () => {
      dotX += (mouseX - dotX) * 0.65;
      dotY += (mouseY - dotY) * 0.65;

      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      coffeeX += (mouseX - coffeeX) * 0.10;
      coffeeY += (mouseY - coffeeY) * 0.10;

      cursorDot.style.transform =
        `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;

      cursorRing.style.transform =
        `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      coffeeRing.style.transform =
        `translate3d(${coffeeX}px, ${coffeeY}px, 0) translate(-50%, -50%) rotate(${mouseX * 0.025}deg)`;

      cursorFrame = requestAnimationFrame(animateCursor);
    };

    document.addEventListener('pointermove', event => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      document.documentElement.classList.add('atelier-cursor-active');

      if (!cursorFrame) {
        cursorFrame = requestAnimationFrame(animateCursor);
      }
    });

    document.addEventListener('pointerover', event => {
      const target = event.target.closest(
        'a, button, .menu-card, .image-frame, .space-photos img'
      );

      if (target) {
        document.documentElement.classList.add('atelier-cursor-hover');

        if (target.matches('.menu-card, .image-frame, .space-photos img')) {
          cursorLabel.textContent = 'EXPLORE';
        } else {
          cursorLabel.textContent = 'OPEN';
        }
      }
    });

    document.addEventListener('pointerout', event => {
      const next = event.relatedTarget;

      if (
        !next ||
        !next.closest('a, button, .menu-card, .image-frame, .space-photos img')
      ) {
        document.documentElement.classList.remove('atelier-cursor-hover');
        cursorLabel.textContent = '';
      }
    });

    document.addEventListener('pointerleave', () => {
      document.documentElement.classList.remove(
        'atelier-cursor-active',
        'atelier-cursor-hover'
      );
    });

    document.addEventListener('pointerenter', () => {
      document.documentElement.classList.add('atelier-cursor-active');
    });
  }
})();
