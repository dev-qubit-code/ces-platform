'use client';

import {useEffect, useRef} from 'react';
import {usePathname} from 'next/navigation';
import Image from 'next/image';
import CESLogo from '@/public/ces-logo.png';

type LenisLike = {
  scrollTo: (target: HTMLElement | number, options?: {immediate?: boolean; force?: boolean}) => void;
  stop: () => void;
  start: () => void;
};

function splitWords(el: HTMLElement) {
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
}

export default function SiteMotion() {
  const pathname = usePathname();
  const veilRef = useRef<HTMLDivElement>(null);
  const firstLoad = useRef(true);

  // route change: cover with the navy veil, jump scroll to top, lift the veil
  useEffect(() => {
    const veil = veilRef.current;
    const isFirst = firstLoad.current;
    firstLoad.current = false;
    const lenis = (window as unknown as {__lenis?: LenisLike}).__lenis;
    const resetScroll = () => {
      lenis?.scrollTo(0, {immediate: true, force: true});
      window.scrollTo(0, 0);
    };
    if (isFirst) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!veil || reduce) {
      resetScroll();
      return;
    }

    let cancelled = false;
    let tl: {kill: () => void} | undefined;
    const hide = () => {
      if (!veil) return;
      veil.style.visibility = 'hidden';
      veil.style.transform = 'translateY(-100%)';
    };

    void (async () => {
      const mod = await import('gsap');
      if (cancelled || !veil) return;
      const gsap = mod.gsap ?? mod.default;
      gsap.set(veil, {yPercent: 0, opacity: 1, visibility: 'visible'});
      resetScroll();
      tl = gsap.timeline({onComplete: hide});
      tl.to(veil, {yPercent: -100, duration: 0.72, ease: 'power4.inOut'}, 0.1);
    })();

    return () => {
      cancelled = true;
      tl?.kill();
      hide();
    };
  }, [pathname]);

  // header hide/show + inner-page hero motion + reveal observer (home keeps its own HomeMotion)
  useEffect(() => {
    let cancelled = false;
    let ctx: {revert: () => void} | undefined;
    let io: IntersectionObserver | undefined;
    let mo: MutationObserver | undefined;
    let ro: ResizeObserver | undefined;
    let roTimer = 0;
    let moTimer = 0;
    let raf1 = 0;
    let raf2 = 0;

    const run = async () => {
      const [gsapMod, stMod] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      const gsap = gsapMod.gsap ?? gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;
      gsap.registerPlugin(ScrollTrigger);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isHome = pathname === '/';

      ctx = gsap.context(() => {
        const header = document.querySelector<HTMLElement>('[data-site-header]');
        if (!reduce && header) {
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
      });

      if (reduce) return;

      // page hero (all inner pages)
      const pageHero = document.querySelector<HTMLElement>('[data-page-hero]');
      if (pageHero) {
        const words = pageHero.querySelectorAll<HTMLElement>('.word-inner');
        const fades = pageHero.querySelectorAll<HTMLElement>('[data-hero-fade]');
        const tl = gsap.timeline({defaults: {ease: 'power4.out'}, delay: 0.1});
        if (words.length) tl.from(words, {yPercent: 118, duration: 0.9, stagger: 0.05}, 0);
        if (fades.length) tl.from(fades, {y: 16, opacity: 0, duration: 0.65, stagger: 0.07, ease: 'power3.out'}, 0.16);
      }

      if (!isHome) {
        const seen = new WeakSet<Element>();

        const show = (el: HTMLElement) => {
          io?.unobserve(el);
          if (!el.isConnected) return;
          if (el.classList.contains('section-head')) {
            const heading = el.querySelector<HTMLElement>('h2');
            const lead = el.querySelector<HTMLElement>('p');
            if (heading) {
              const words = splitWords(heading);
              if (words.length) {
                gsap.fromTo(words, {yPercent: 118}, {yPercent: 0, duration: 0.85, ease: 'power4.out', stagger: 0.055});
              }
            }
            if (lead) {
              gsap.fromTo(lead, {y: 14, opacity: 0}, {y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.15, clearProps: 'transform,opacity'});
            }
            return;
          }
          const siblings = el.parentElement ? Array.from(el.parentElement.children).filter(child => child.hasAttribute('data-enter')) : [];
          const index = Math.max(0, siblings.indexOf(el));
          gsap.fromTo(
            el,
            {y: 22, opacity: 0},
            {y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: Math.min(index, 7) * 0.05, clearProps: 'transform,opacity'}
          );
        };

        io = new IntersectionObserver(
          entries => {
            entries.forEach(entry => {
              if (entry.isIntersecting) show(entry.target as HTMLElement);
            });
          },
          {rootMargin: '0px 0px -8% 0px', threshold: 0.01}
        );

        const scan = () => {
          document.querySelectorAll<HTMLElement>('[data-enter]').forEach(el => {
            if (seen.has(el)) return;
            seen.add(el);
            io?.observe(el);
          });
        };
        scan();

        // async lists (react-query) add cards after boot
        mo = new MutationObserver(() => {
          window.clearTimeout(moTimer);
          moTimer = window.setTimeout(scan, 80);
        });
        mo.observe(document.body, {childList: true, subtree: true});
      }

      ScrollTrigger.refresh();
      document.fonts?.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
      if ('ResizeObserver' in window) {
        ro = new ResizeObserver(() => {
          window.clearTimeout(roTimer);
          roTimer = window.setTimeout(() => {
            if (!cancelled) ScrollTrigger.refresh();
          }, 160);
        });
        ro.observe(document.body);
      }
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
      window.clearTimeout(moTimer);
      io?.disconnect();
      mo?.disconnect();
      ro?.disconnect();
      ctx?.revert();
    };
  }, [pathname]);

  return (
    <div ref={veilRef} className='route-veil' aria-hidden='true'>
      <div className='route-veil-inner'>
        <span className='grid size-14 place-items-center overflow-hidden rounded-full bg-white shadow-[0_20px_44px_-18px_rgba(0,0,0,0.7)]'>
          <Image src={CESLogo} width={38} height={38} alt='' className='size-10 object-contain' />
        </span>
        <span className='route-veil-bar' />
      </div>
    </div>
  );
}
