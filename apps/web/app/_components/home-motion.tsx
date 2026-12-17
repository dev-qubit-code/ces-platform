'use client';

import {useEffect} from 'react';

export default function HomeMotion() {
  useEffect(() => {
    let cancelled = false;
    let ctx: {revert: () => void} | undefined;
    let ro: ResizeObserver | undefined;
    let roTimer = 0;
    let raf1 = 0;
    let raf2 = 0;

    const run = async () => {
      const gsapModule = await import('gsap');
      const scrollModule = await import('gsap/ScrollTrigger');
      const gsap = gsapModule.gsap ?? gsapModule.default;
      const ScrollTrigger = scrollModule.ScrollTrigger ?? scrollModule.default;
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      ctx = gsap.context(() => {
        if (reduce) return;

        // hero entrance: words rise out of masks, then the rest fades up
        const hero = document.querySelector<HTMLElement>('[data-hero]');
        if (hero) {
          const words = hero.querySelectorAll('[data-word] > span');
          const fades = hero.querySelectorAll('[data-hero-fade]');
          const frame = hero.querySelector('[data-hero-frame]');
          const tl = gsap.timeline({defaults: {ease: 'power3.out'}});
          if (frame) tl.from(frame, {scale: 0.975, opacity: 0, duration: 1, ease: 'power3.out'}, 0);
          if (words.length) tl.from(words, {yPercent: 115, duration: 0.85, stagger: 0.045}, 0.05);
          if (fades.length) tl.from(fades, {y: 16, opacity: 0, duration: 0.6, stagger: 0.07}, '-=0.45');
        }

        // hero: pointer spotlight and a gentle 3D tilt on the showcase frame
        const heroSection = document.querySelector<HTMLElement>('.hero-bg');
        const frameEl = document.querySelector<HTMLElement>('[data-hero-frame] .work-frame');
        const spot = document.querySelector<HTMLElement>('[data-hero-spot]');
        if (heroSection && window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth >= 1024) {
          if (spot) {
            gsap.set(spot, {opacity: 0.85});
            const spotX = gsap.quickTo(spot, 'x', {duration: 0.9, ease: 'power3.out'});
            const spotY = gsap.quickTo(spot, 'y', {duration: 0.9, ease: 'power3.out'});
            const rect = heroSection.getBoundingClientRect();
            gsap.set(spot, {x: rect.width * 0.5, y: rect.height * 0.35});
            heroSection.addEventListener('pointermove', event => {
              const r = heroSection.getBoundingClientRect();
              spotX(event.clientX - r.left);
              spotY(event.clientY - r.top);
            });
          }
          if (frameEl) {
            gsap.set(frameEl, {transformPerspective: 1400, transformOrigin: '50% 35%'});
            const rotX = gsap.quickTo(frameEl, 'rotationX', {duration: 0.7, ease: 'power3.out'});
            const rotY = gsap.quickTo(frameEl, 'rotationY', {duration: 0.7, ease: 'power3.out'});
            heroSection.addEventListener('pointermove', event => {
              const r = heroSection.getBoundingClientRect();
              const nx = (event.clientX - r.left) / r.width - 0.5;
              const ny = (event.clientY - r.top) / r.height - 0.5;
              rotX(ny * -3.5);
              rotY(nx * 4.5);
            });
            heroSection.addEventListener('pointerleave', () => {
              rotX(0);
              rotY(0);
            });
          }
        }

        // split a heading into word masks for a masked line rise
        const splitWords = (el: HTMLElement) => {
          const text = el.textContent?.trim() ?? '';
          if (!text || el.children.length > 0) return [];
          el.textContent = '';
          const inners: HTMLElement[] = [];
          text.split(/\s+/).forEach((word, index) => {
            if (index) el.appendChild(document.createTextNode(' '));
            const mask = document.createElement('span');
            mask.className = 'word-mask';
            const inner = document.createElement('span');
            inner.className = 'word-inner';
            inner.textContent = word;
            mask.appendChild(inner);
            el.appendChild(mask);
            inners.push(inner);
          });
          return inners;
        };

        // section elements reveal once when they enter the viewport
        // (content stays visible by default, so it never hides if motion does not run)
        gsap.utils.toArray<HTMLElement>('[data-enter]').forEach(el => {
          const isHead = el.classList.contains('section-head');
          ScrollTrigger.create({
            trigger: el,
            start: 'top 92%',
            once: true,
            onEnter: () => {
              if (isHead) {
                const heading = el.querySelector<HTMLElement>('h2');
                const lead = el.querySelector<HTMLElement>('p');
                if (heading) {
                  const words = splitWords(heading);
                  if (words.length) {
                    gsap.fromTo(
                      words,
                      {yPercent: 115},
                      {yPercent: 0, duration: 0.85, ease: 'power4.out', stagger: 0.055, clearProps: 'transform'}
                    );
                  }
                }
                if (lead) {
                  gsap.fromTo(
                    lead,
                    {y: 14, opacity: 0},
                    {y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.18, clearProps: 'transform,opacity'}
                  );
                }
                return;
              }
              const step = Number(el.dataset.enterI || 0);
              gsap.fromTo(
                el,
                {y: 24, opacity: 0},
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.7,
                  ease: 'power3.out',
                  delay: Math.min(step, 6) * 0.07,
                  clearProps: 'transform,opacity'
                }
              );
            }
          });
        });

        // feature cards: the floating fragment drifts against the scroll
        gsap.utils.toArray<HTMLElement>('.feature').forEach(card => {
          const frag = card.querySelector<HTMLElement>('.frag');
          if (!frag) return;
          gsap.fromTo(
            frag,
            {yPercent: 8},
            {
              yPercent: -8,
              ease: 'none',
              scrollTrigger: {trigger: card, start: 'top bottom', end: 'bottom top', scrub: true}
            }
          );
        });

        // footer wordmark rises into its clipped frame as the footer arrives
        const footWord = document.querySelector<HTMLElement>('.foot-word');
        const footer = footWord?.closest('footer');
        if (footWord && footer) {
          gsap.fromTo(
            footWord,
            {yPercent: 26},
            {
              yPercent: 0,
              ease: 'none',
              scrollTrigger: {trigger: footer, start: 'top 85%', end: 'bottom bottom', scrub: true}
            }
          );
        }

        // closing scene: dawn floods into day, then settles into night
        const lf = document.querySelector<HTMLElement>('.lf-scene');
        if (lf) {
          const sun = lf.querySelector<HTMLElement>('[data-lf-sun]');
          const core = lf.querySelector<HTMLElement>('[data-lf-core]');
          const night = lf.querySelector<HTMLElement>('[data-lf-night]');
          const curtain = lf.querySelector<HTMLElement>('[data-lf-curtain]');
          const lead = lf.querySelector<HTMLElement>('[data-lf-lead]');
          const key = lf.querySelector<HTMLElement>('[data-lf-key]');

          const tl = gsap.timeline({
            defaults: {ease: 'none'},
            scrollTrigger: {trigger: lf, start: 'top top', end: 'bottom bottom', scrub: true}
          });

          // the orb rises from behind the bottom edge and swells to fill the screen
          if (sun) {
            tl.fromTo(sun, {scale: 0.5, yPercent: 8}, {scale: 1, yPercent: -7.5, duration: 0.28, ease: 'sine.out'}, 0)
              .to(sun, {scale: 3, yPercent: -8, duration: 0.27, ease: 'sine.inOut'}, 0.28)
              .to(sun, {scale: 3, yPercent: -8, duration: 0.07}, 0.55)
              .to(sun, {scale: 1.15, yPercent: 8, duration: 0.26, ease: 'sine.inOut'}, 0.62)
              .to(sun, {opacity: 0, duration: 0.12, ease: 'sine.in'}, 0.88);
          }

          // daylight floods the whole stage, then night sweeps down
          if (core) tl.fromTo(core, {opacity: 0}, {opacity: 1, duration: 0.27, ease: 'sine.inOut'}, 0.28);
          if (night) tl.fromTo(night, {opacity: 0}, {opacity: 1, duration: 0.3, ease: 'sine.inOut'}, 0.55);
          if (curtain) {
            tl.fromTo(curtain, {yPercent: -88, opacity: 1}, {yPercent: -30, duration: 0.4, ease: 'sine.inOut'}, 0.55)
              .to(curtain, {opacity: 0, duration: 0.12, ease: 'sine.in'}, 0.88);
          }

          // first line blurs up and leaves, second line settles in light ink
          if (lead) {
            tl.fromTo(
              lead,
              {opacity: 1, y: 0, scale: 1, filter: 'blur(0px)'},
              {opacity: 0, y: -48, scale: 0.96, filter: 'blur(10px)', duration: 0.26, ease: 'sine.inOut'},
              0.56
            );
          }
          if (key) {
            tl.fromTo(
              key,
              {opacity: 0, y: 40, filter: 'blur(12px)', color: '#0e4e84'},
              {opacity: 1, y: 0, filter: 'blur(0px)', color: '#edf5fb', duration: 0.32, ease: 'sine.out'},
              0.64
            );
          }
        }

        ScrollTrigger.refresh();

        // streamed sections, fonts and images can change the page height after boot
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
        if ('ResizeObserver' in window) {
          ro = new ResizeObserver(() => {
            window.clearTimeout(roTimer);
            roTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
          });
          ro.observe(document.body);
        }
      });
    };

    const start = () => {
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          void run();
        });
      });
    };

    if (document.readyState === 'complete') {
      start();
    } else {
      window.addEventListener('load', start, {once: true});
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', start);
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.clearTimeout(roTimer);
      ro?.disconnect();
      ctx?.revert();
    };
  }, []);

  return null;
}
