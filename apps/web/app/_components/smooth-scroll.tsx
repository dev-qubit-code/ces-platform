'use client';

import {useEffect} from 'react';

type LenisLike = {
  raf: (time: number) => void;
  destroy: () => void;
  on: (event: string, callback: () => void) => void;
  scrollTo: (target: HTMLElement | number, options?: {offset?: number; duration?: number}) => void;
  stop: () => void;
  start: () => void;
};

export default function SmoothScroll() {
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      try {
        const [lenisMod, gsapMod, stMod] = await Promise.all([import('lenis'), import('gsap'), import('gsap/ScrollTrigger')]);
        if (cancelled) return;

        const Lenis = lenisMod.default;
        const gsap = gsapMod.gsap ?? gsapMod.default;
        const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ignoreMobileResize: true});

        const lenis = new Lenis({
          lerp: 0.1,
          smoothWheel: true,
          syncTouch: false,
          anchors: false,
          stopInertiaOnNavigate: true,
          autoRaf: false,
          respectReducedMotion: true
        }) as unknown as LenisLike;

        (window as unknown as {__lenis?: LenisLike}).__lenis = lenis;

        const raf = (time: number) => lenis.raf(time * 1000);
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);
        ScrollTrigger.refresh();

        // in-page anchors scroll through Lenis; the skip link keeps native instant focus
        const onClick = (event: MouseEvent) => {
          const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
          if (!link) return;
          const href = link.getAttribute('href');
          if (!href || href === '#' || href === '#main') return;
          const el = document.querySelector<HTMLElement>(href);
          if (!el) return;
          event.preventDefault();
          lenis.scrollTo(el, {offset: -90, duration: 1.1});
          history.pushState(null, '', href);
        };
        document.addEventListener('click', onClick);

        cleanup = () => {
          document.removeEventListener('click', onClick);
          gsap.ticker.remove(raf);
          gsap.ticker.lagSmoothing(500, 33);
          lenis.destroy();
          delete (window as unknown as {__lenis?: LenisLike}).__lenis;
        };
      } catch (error) {
        console.warn('[smooth-scroll] Lenis did not load; keeping native scroll.', error);
      }
    };

    const run = () => void start();
    if (document.readyState === 'complete') {
      run();
    } else {
      window.addEventListener('load', run, {once: true});
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', run);
      cleanup?.();
    };
  }, []);

  return null;
}
