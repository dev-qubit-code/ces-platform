'use client';

import {useEffect} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';

const sheetRotations = [-9, 7, 6, -7];

export default function HomeMotion() {
  useEffect(() => {
    let cancelled = false;
    let ctx: {revert: () => void} | undefined;
    let mm: {revert: () => void} | undefined;
    let ro: ResizeObserver | undefined;
    let roTimer = 0;
    let moTimer = 0;
    const cleanups: Array<() => void> = [];

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

    ctx = gsap.context(() => {
      const intro = document.querySelector<HTMLElement>('[data-intro]');

      if (reduce) {
        if (intro) gsap.set(intro, {display: 'none'});
        return;
      }

      // nav tucks away on scroll down, comes back on scroll up
      const header = document.querySelector<HTMLElement>('[data-site-header]');
      if (header) {
        let lastY = window.scrollY;
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: self => {
            const y = self.scroll();
            const down = y > lastY && y > 320;
            gsap.to(header, {yPercent: down ? -140 : 0, duration: 0.3, ease: 'power2.out', overwrite: true});
            lastY = y;
          }
        });
      }

      // ---------- intro curtain + hero entrance, one continuous timeline ----------
      const hero = document.querySelector<HTMLElement>('[data-hero]');
      const words = hero ? hero.querySelectorAll<HTMLElement>('[data-word] > span') : [];
      const fades = hero ? hero.querySelectorAll<HTMLElement>('[data-hero-fade]') : [];
      const frame = document.querySelector<HTMLElement>('[data-hero-frame]');
      const squiggle = document.querySelector<SVGPathElement>('[data-hero-squiggle]');
      const sheetsInner = gsap.utils.toArray<HTMLElement>('[data-sheet-float]');
      const sheetBase = sheetsInner.map((_, index) => sheetRotations[index % sheetRotations.length]);

      const master = gsap.timeline({defaults: {ease: 'power3.out'}});
      let heroStart = 0.08;

      if (intro) {
        const panels = intro.querySelectorAll<HTMLElement>('.intro-panel');
        const mark = intro.querySelector<HTMLElement>('.intro-mark');
        const line = intro.querySelector<HTMLElement>('.intro-line');
        if (line) gsap.set(line, {transformOrigin: 'right center'});
        master
          .fromTo(mark, {y: 14, autoAlpha: 0}, {y: 0, autoAlpha: 1, duration: 0.45, ease: 'power2.out'}, 0)
          .fromTo(line, {scaleX: 0}, {scaleX: 1, duration: 0.7, ease: 'power2.inOut'}, 0.04)
          .to(mark, {y: -12, autoAlpha: 0, duration: 0.3, ease: 'power2.in'}, 0.78)
          .to(panels[0], {yPercent: -101, duration: 0.85, ease: 'power4.inOut'}, 0.88)
          .to(panels[1], {yPercent: 101, duration: 0.85, ease: 'power4.inOut'}, 0.88)
          .set(intro, {display: 'none'});
        heroStart = 0.98;
      }

      if (frame) master.fromTo(frame, {y: 64, scale: 0.95, opacity: 0}, {y: 0, scale: 1, opacity: 1, duration: 1.15, ease: 'power3.out'}, heroStart + 0.12);
      if (words.length) master.fromTo(words, {yPercent: 118}, {yPercent: 0, duration: 0.95, stagger: 0.05, ease: 'power4.out'}, heroStart);
      if (squiggle) master.fromTo(squiggle, {drawSVG: '0%'}, {drawSVG: '100%', duration: 0.8, ease: 'power2.inOut'}, heroStart + 0.52);
      if (fades.length) master.fromTo(fades, {y: 18, opacity: 0}, {y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: 'power3.out'}, heroStart + 0.4);
      if (sheetsInner.length) {
        master.fromTo(
          sheetsInner,
          {
            y: 46,
            opacity: 0,
            rotation: (index: number) => sheetBase[index] + (index % 2 ? 12 : -12)
          },
          {
            y: 0,
            opacity: 1,
            rotation: (index: number) => sheetBase[index],
            duration: 1.15,
            stagger: 0.08,
            ease: 'power3.out'
          },
          heroStart + 0.22
        );
      }

      // floating archive sheets keep drifting at rest
      sheetsInner.forEach((sheet, index) => {
        gsap.set(sheet, {rotation: sheetBase[index]});
        gsap.to(sheet, {
          y: -13,
          rotation: sheetBase[index] + (index % 2 ? 2.4 : -2.4),
          duration: 4.2 + index * 0.65,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: 0.5 + index * 0.28
        });
      });

      // ---------- hero pointer: spotlight, sheet parallax, showcase tilt ----------
      const heroSection = document.querySelector<HTMLElement>('.hero-bg');
      const frameEl = document.querySelector<HTMLElement>('[data-hero-frame] .work-frame');
      const spot = document.querySelector<HTMLElement>('[data-hero-spot]');
      if (heroSection && finePointer && window.innerWidth >= 1024) {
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

        const sheetWraps = gsap.utils.toArray<HTMLElement>('[data-sheet-parallax]');
        const sheetMove = sheetWraps.map(el => {
          const depth = Number(el.dataset.depth || 1);
          return {
            x: gsap.quickTo(el, 'x', {duration: 1, ease: 'power3.out'}),
            y: gsap.quickTo(el, 'y', {duration: 1, ease: 'power3.out'}),
            depth
          };
        });

        if (frameEl) {
          gsap.set(frameEl, {transformPerspective: 1400, transformOrigin: '50% 35%'});
        }
        const rotX = frameEl ? gsap.quickTo(frameEl, 'rotationX', {duration: 0.7, ease: 'power3.out'}) : null;
        const rotY = frameEl ? gsap.quickTo(frameEl, 'rotationY', {duration: 0.7, ease: 'power3.out'}) : null;

        heroSection.addEventListener('pointermove', event => {
          const r = heroSection.getBoundingClientRect();
          const nx = (event.clientX - r.left) / r.width - 0.5;
          const ny = (event.clientY - r.top) / r.height - 0.5;
          sheetMove.forEach(item => {
            item.x(nx * 26 * item.depth);
            item.y(ny * 18 * item.depth);
          });
          if (rotX && rotY) {
            rotX(ny * -3.5);
            rotY(nx * 4.5);
          }
        });
        heroSection.addEventListener('pointerleave', () => {
          sheetMove.forEach(item => {
            item.x(0);
            item.y(0);
          });
          if (rotX && rotY) {
            rotX(0);
            rotY(0);
          }
        });
      }

      // showcase frame flattens out of perspective as it rises into view
      const frameScroll = document.querySelector<HTMLElement>('.hero-frame-scroll');
      if (frameScroll) {
        gsap.fromTo(
          frameScroll,
          {rotationX: 13, y: 62, scale: 0.95, transformPerspective: 1500, transformOrigin: '50% 0%'},
          {
            rotationX: 0,
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {trigger: frameScroll, start: 'top 95%', end: 'top 38%', scrub: true}
          }
        );
      }

      // magnetic primary button
      if (finePointer) {
        gsap.utils.toArray<HTMLElement>('[data-magnetic]').forEach(el => {
          const xTo = gsap.quickTo(el, 'x', {duration: 0.5, ease: 'power3.out'});
          const yTo = gsap.quickTo(el, 'y', {duration: 0.5, ease: 'power3.out'});
          const onMove = (event: PointerEvent) => {
            const r = el.getBoundingClientRect();
            xTo((event.clientX - (r.left + r.width / 2)) * 0.24);
            yTo((event.clientY - (r.top + r.height / 2)) * 0.34);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener('pointermove', onMove);
          el.addEventListener('pointerleave', onLeave);
          cleanups.push(() => {
            el.removeEventListener('pointermove', onMove);
            el.removeEventListener('pointerleave', onLeave);
          });
        });

        // cursor companion: a small gold dot and a lagging ring (native cursor stays visible)
        const dot = document.createElement('div');
        dot.className = 'cursor-dot';
        const ring = document.createElement('div');
        ring.className = 'cursor-ring';
        document.body.append(dot, ring);
        gsap.set([dot, ring], {xPercent: -50, yPercent: -50, autoAlpha: 0});
        const dotX = gsap.quickTo(dot, 'x', {duration: 0.1, ease: 'power3.out'});
        const dotY = gsap.quickTo(dot, 'y', {duration: 0.1, ease: 'power3.out'});
        const ringX = gsap.quickTo(ring, 'x', {duration: 0.45, ease: 'power3.out'});
        const ringY = gsap.quickTo(ring, 'y', {duration: 0.45, ease: 'power3.out'});
        let cursorShown = false;
        const onCursorMove = (event: PointerEvent) => {
          dotX(event.clientX);
          dotY(event.clientY);
          ringX(event.clientX);
          ringY(event.clientY);
          if (!cursorShown) {
            cursorShown = true;
            gsap.to([dot, ring], {autoAlpha: 1, duration: 0.2, overwrite: 'auto'});
          }
        };
        const onCursorOver = (event: MouseEvent) => {
          const target = event.target as Element | null;
          const interactive = target?.closest?.('a, button, input, textarea, select, [role="tab"], [data-magnetic]');
          gsap.to(ring, {
            scale: interactive ? 1.9 : 1,
            borderColor: interactive ? 'rgba(212,167,44,0.95)' : 'rgba(255,255,255,0.62)',
            duration: 0.3,
            ease: 'power3.out'
          });
        };
        const onCursorOut = () => {
          cursorShown = false;
          gsap.to([dot, ring], {autoAlpha: 0, duration: 0.2, overwrite: 'auto'});
        };
        window.addEventListener('pointermove', onCursorMove, {passive: true});
        document.addEventListener('mouseover', onCursorOver);
        document.documentElement.addEventListener('mouseleave', onCursorOut);
        cleanups.push(() => {
          window.removeEventListener('pointermove', onCursorMove);
          document.removeEventListener('mouseover', onCursorOver);
          document.documentElement.removeEventListener('mouseleave', onCursorOut);
          dot.remove();
          ring.remove();
        });
      }

      // ---------- kinetic ribbon ----------
      const marquee = document.querySelector<HTMLElement>('[data-marquee]');
      if (marquee) {
        const loop = gsap.to(marquee, {xPercent: -50, duration: 32, ease: 'none', repeat: -1, paused: true});
        ScrollTrigger.create({
          trigger: marquee,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: self => (self.isActive ? loop.play() : loop.pause())
        });
      }

      // ---------- section reveals ----------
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
                const innerWords = splitWords(heading);
                if (innerWords.length) {
                  gsap.fromTo(innerWords, {yPercent: 115}, {yPercent: 0, duration: 0.85, ease: 'power4.out', stagger: 0.055, clearProps: 'transform'});
                }
              }
              if (lead) {
                gsap.fromTo(lead, {y: 14, opacity: 0}, {y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.18, clearProps: 'transform,opacity'});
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

      // ---------- features: pinned stack of chapter cards (desktop) ----------
      mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const section = document.querySelector<HTMLElement>('.features-pin');
        const deck = section?.querySelector<HTMLElement>('[data-feature-deck]');
        const cards = deck ? Array.from(deck.querySelectorAll<HTMLElement>('[data-feature-card]')) : [];
        const bar = section?.querySelector<HTMLElement>('[data-deck-bar]');
        const count = section?.querySelector<HTMLElement>('[data-deck-count]');
        if (!section || !deck || cards.length < 2) return;
        if (bar) gsap.set(bar, {scaleX: 0, transformOrigin: 'right center'});

        const total = cards.length - 1;
        const tl = gsap.timeline({
          defaults: {ease: 'power2.inOut'},
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=' + total * 100 + '%',
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: self => {
              if (count) count.textContent = String(Math.min(cards.length, Math.round(self.progress * total) + 1)).padStart(2, '0');
            }
          }
        });

        cards.slice(1).forEach((card, step) => {
          tl.fromTo(card, {yPercent: 112}, {yPercent: 0, duration: 1}, step);
          cards.slice(0, step + 1).forEach((prev, index) => {
            const depth = step + 1 - index;
            tl.to(
              prev,
              {
                scale: 1 - depth * 0.035,
                yPercent: -depth * 1.8,
                opacity: Math.max(0.35, 1 - depth * 0.2),
                duration: 1
              },
              step
            );
          });
          if (bar) tl.to(bar, {scaleX: (step + 1) / total, duration: 1, ease: 'none'}, step);
        });
      });

      // ---------- footer wordmark rises into its clipped frame ----------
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

      // ---------- closing scene: dawn floods into day, then settles into night ----------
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

        if (sun) {
          tl.fromTo(sun, {scale: 0.5, yPercent: 8}, {scale: 1, yPercent: -7.5, duration: 0.28, ease: 'sine.out'}, 0)
            .to(sun, {scale: 3, yPercent: -8, duration: 0.27, ease: 'sine.inOut'}, 0.28)
            .to(sun, {scale: 3, yPercent: -8, duration: 0.07}, 0.55)
            .to(sun, {scale: 1.15, yPercent: 8, duration: 0.26, ease: 'sine.inOut'}, 0.62)
            .to(sun, {opacity: 0, duration: 0.12, ease: 'sine.in'}, 0.88);
        }
        if (core) tl.fromTo(core, {opacity: 0}, {opacity: 1, duration: 0.27, ease: 'sine.inOut'}, 0.28);
        if (night) tl.fromTo(night, {opacity: 0}, {opacity: 1, duration: 0.3, ease: 'sine.inOut'}, 0.55);
        if (curtain) {
          tl.fromTo(curtain, {yPercent: -88, opacity: 1}, {yPercent: -30, duration: 0.4, ease: 'sine.inOut'}, 0.55).to(curtain, {opacity: 0, duration: 0.12, ease: 'sine.in'}, 0.88);
        }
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
      document.fonts?.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
      if ('ResizeObserver' in window) {
        ro = new ResizeObserver(() => {
          window.clearTimeout(roTimer);
          roTimer = window.setTimeout(() => {
            if (!cancelled) ScrollTrigger.refresh();
          }, 150);
        });
        ro.observe(document.body);
      }
    });

    return () => {
      cancelled = true;
      window.clearTimeout(roTimer);
      window.clearTimeout(moTimer);
      ro?.disconnect();
      mm?.revert();
      ctx?.revert();
      cleanups.forEach(fn => fn());
    };
  }, []);

  return null;
}
