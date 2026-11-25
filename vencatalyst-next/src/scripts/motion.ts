import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

function setupMarqueeToggle(): void {
  const toggleBtn = document.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
  const track = document.getElementById('industries-marquee-track');
  if (!toggleBtn || !track) return;

  toggleBtn.addEventListener('click', () => {
    const paused = track.dataset.paused === 'true';
    const next = !paused;
    track.dataset.paused = String(next);
    toggleBtn.textContent = next ? 'Reanudar' : 'Pausar';
  });
}

function setupScrollProgressFallback(allowMotion: boolean): void {
  if (!allowMotion || CSS.supports('animation-timeline', 'scroll()')) return;
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

function setupSpotlightCards(): void {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.addEventListener(
    'pointermove',
    (event) => {
      const target = event.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    },
    { passive: true },
  );
}

function setupMagneticAndCursor(): void {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });

    el.addEventListener('pointermove', (event) => {
      const rect = el.getBoundingClientRect();
      const dx = Math.max(-8, Math.min(8, (event.clientX - (rect.left + rect.width / 2)) * 0.14));
      const dy = Math.max(-6, Math.min(6, (event.clientY - (rect.top + rect.height / 2)) * 0.14));
      xTo(dx);
      yTo(dy);
    });

    el.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });

  const cursor = document.getElementById('custom-cursor');
  if (!cursor) return;

  gsap.set(cursor, { xPercent: -50, yPercent: -50, x: -100, y: -100, scale: 1, opacity: 0 });

  const cx = gsap.quickTo(cursor, 'x', { duration: 0.08, ease: 'power3.out' });
  const cy = gsap.quickTo(cursor, 'y', { duration: 0.08, ease: 'power3.out' });
  const scaleTo = gsap.quickTo(cursor, 'scale', { duration: 0.18, ease: 'power3.out' });

  window.addEventListener(
    'pointermove',
    (event) => {
      cursor.style.opacity = '1';
      cx(event.clientX);
      cy(event.clientY);
      const interactive = (event.target as HTMLElement | null)?.closest(
        'a, button, input, textarea, select, [data-magnetic]',
      );
      scaleTo(interactive ? 1.55 : 1);
      cursor.style.borderColor = interactive
        ? 'rgba(237, 25, 57, 0.95)'
        : 'rgba(237, 25, 57, 0.65)';
    },
    { passive: true },
  );

  document.addEventListener('pointerleave', () => {
    cursor.style.opacity = '0';
  });
}

function setupMotionChoreography(): void {
  const lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href) return;
      const hashIndex = href.indexOf('#');
      if (hashIndex === -1) return;
      const targetId = href.slice(hashIndex + 1);
      if (!targetId) return;
      const isHome =
        window.location.pathname === '/' ||
        window.location.pathname === '/Inicio' ||
        window.location.pathname === '/Inicio/';
      if (href.startsWith('/#') && !isHome) return;

      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;
      event.preventDefault();
      lenis.scrollTo(targetEl, { offset: -72 });
      history.replaceState(null, '', `#${targetId}`);
    });
  });

  // Hero entrance with SplitText
  const heroTitle = document.querySelector<HTMLElement>('[data-hero-title]');
  if (heroTitle) {
    document.fonts.ready.then(() => {
      const split = SplitText.create(heroTitle, {
        type: 'words',
        mask: 'words',
        aria: 'auto',
      });

      gsap.from(split.words, {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        stagger: 0.045,
        clearProps: 'transform,opacity',
      });
    });

    gsap.from('[data-hero-badge], [data-hero-copy], [data-hero-actions]', {
      y: 22,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      stagger: 0.1,
      delay: 0.15,
      clearProps: 'transform,opacity',
    });
  }

  // Manifesto scroll illumination
  const manifesto = document.querySelector<HTMLElement>('[data-manifesto-text]');
  if (manifesto) {
    document.fonts.ready.then(() => {
      const split = SplitText.create(manifesto, {
        type: 'words',
        aria: 'auto',
      });

      gsap.fromTo(
        split.words,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: manifesto,
            start: 'top 80%',
            end: 'bottom 48%',
            scrub: 0.6,
          },
        },
      );
    });
  }

  // Services pinned horizontal scroll on desktop (>= 1024px)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const section = document.querySelector<HTMLElement>('[data-horizontal-section]');
    const track = document.querySelector<HTMLElement>('[data-horizontal-track]');
    if (!section || !track) return;

    const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 24);

    if (getScrollDistance() <= 0) return;

    gsap.to(track, {
      x: () => -getScrollDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${getScrollDistance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });
  });

  // Plant clip-path fallback for browsers without Scroll-Driven Animations
  if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
    const plantFrame = document.querySelector<HTMLElement>('[data-plant-frame]');
    if (plantFrame) {
      gsap.from(plantFrame, {
        scale: 0.94,
        opacity: 0.35,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: plantFrame,
          start: 'top 82%',
          once: true,
        },
      });
    }
  }

  // Reveal-up cards & rows
  gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
    gsap.from(el, {
      y: 26,
      opacity: 0,
      duration: 0.72,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });

  setupMagneticAndCursor();
}

export function initSiteMotion(): void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  setupMarqueeToggle();
  setupSpotlightCards();
  setupScrollProgressFallback(!prefersReduced);

  if (prefersReduced) {
    return;
  }

  setupMotionChoreography();
}

initSiteMotion();
