'use client';

import {useState} from 'react';
import {resolveSeasonalTheme} from '@/lib/seasonal-theme';

function Glow({className}: {className: string}) {
  return <div className={`absolute rounded-full ${className}`} />;
}

function Stars({count, seed = 7}: {count: number; seed?: number}) {
  return (
    <>
      {Array.from({length: count}, (_, i) => (
        <span
          key={i}
          className='animate-twinkle absolute rounded-full bg-brand-gold will-change-[transform,opacity] motion-reduce:animate-none'
          style={{
            width: 2 + (i % 3),
            height: 2 + (i % 3),
            top: `${((i * seed * 13) % 92) + 3}%`,
            left: `${((i * seed * 19) % 94) + 3}%`,
            opacity: 0.35 + (i % 4) * 0.12,
            boxShadow: '0 0 8px color-mix(in srgb, var(--color-brand-gold) 70%, transparent)',
            animationDelay: `${(i % 7) * 0.6}s`
          }}
        />
      ))}
    </>
  );
}

function Lantern({className, scale = 1, delay = 0}: {className: string; scale?: number; delay?: number}) {
  return (
    <svg className={`origin-top animate-sway absolute text-brand-gold will-change-transform motion-reduce:animate-none ${className}`} style={{animationDelay: `${delay}s`}} viewBox='0 0 40 96' fill='none' aria-hidden='true'>
      <path d='M20 0v26' stroke='currentColor' strokeWidth='1.5' strokeOpacity='0.55' />
      <rect x='12' y='26' width='16' height='6' rx='2' fill='currentColor' opacity='0.85' />
      <path d='M8 38c0-4 4-6 12-6s12 2 12 6v22c0 4-4 6-12 6S8 64 8 60V38z' fill='currentColor' fillOpacity={0.16 * scale} stroke='currentColor' strokeWidth='1.5' />
      <path d='M20 32v44M12 42c4 3 12 3 16 0M12 58c4-3 12-3 16 0' stroke='currentColor' strokeWidth='1.2' strokeOpacity='0.7' />
      <rect x='14' y='66' width='12' height='5' rx='2' fill='currentColor' opacity='0.85' />
      <path d='M20 71v10' stroke='currentColor' strokeWidth='1.5' strokeOpacity='0.55' />
    </svg>
  );
}

function Crescent({className}: {className: string}) {
  return (
    <svg className={`absolute text-brand-gold ${className}`} viewBox='0 0 100 100' fill='none' aria-hidden='true'>
      <path d='M56 8C34 12 18 30 18 50c0 22 18 40 40 42-12-8-20-22-20-40 0-19 8-35 18-44z' fill='currentColor' />
      <path d='M70 26l3 8 8 3-8 3-3 8-3-8-8-3 8-3z' fill='currentColor' opacity='0.85' />
    </svg>
  );
}

function Firework({className, delay = 0}: {className: string; delay?: number}) {
  return (
    <svg className={`animate-soft-pulse absolute will-change-[transform,opacity] motion-reduce:animate-none ${className}`} style={{animationDelay: `${delay}s`}} viewBox='0 0 120 120' fill='none' aria-hidden='true'>
      {Array.from({length: 12}, (_, i) => {
        const a = (i * Math.PI) / 6;
        const x1 = 60 + Math.cos(a) * 16;
        const y1 = 60 + Math.sin(a) * 16;
        const x2 = 60 + Math.cos(a) * 48;
        const y2 = 60 + Math.sin(a) * 48;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke='currentColor' strokeWidth='2' strokeLinecap='round' />;
      })}
      <circle cx='60' cy='60' r='5' fill='currentColor' />
    </svg>
  );
}

export default function SeasonalOverlay() {
  const [theme] = useState(() => resolveSeasonalTheme(new Date()));
  if (theme === 'default') return null;

  if (theme === 'ramadan') {
    return (
      <div className='pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:layout_paint_style]' aria-hidden='true'>
        <Glow className='-top-44 left-1/2 h-[560px] w-[920px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(232,185,58,0.22),transparent_75%)]' />
        <Glow className='bottom-[-180px] right-[-120px] size-[420px] bg-[radial-gradient(closest-side,rgba(90,74,138,0.35),transparent_75%)]' />
        <Stars count={12} seed={7} />
        <Crescent className='top-24 left-[4%] w-24 opacity-70 sm:w-32' />
        <Lantern className='top-0 left-[14%] w-9 opacity-70 sm:w-12' delay={0} />
        <Lantern className='top-0 right-[16%] w-8 opacity-60 sm:w-11' scale={0.8} delay={1.1} />
        <Lantern className='top-0 right-[5%] hidden w-10 opacity-50 md:block' scale={0.9} delay={2} />
        <Crescent className='bottom-24 right-[6%] hidden w-16 rotate-180 opacity-30 lg:block' />
      </div>
    );
  }

  if (theme === 'eid-fitr' || theme === 'eid-adha') {
    return (
      <div className='pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:layout_paint_style]' aria-hidden='true'>
        <Glow className='-top-44 left-1/2 h-[560px] w-[920px] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-brand-gold)_26%,transparent),transparent_75%)]' />
        <Glow className='bottom-[-180px] left-[-120px] size-[420px] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-brand-blue)_26%,transparent),transparent_75%)]' />
        <Stars count={10} seed={5} />
        {Array.from({length: 10}, (_, i) => (
          <span
            key={i}
            className='animate-float absolute rounded-[3px] will-change-transform motion-reduce:animate-none'
            style={{
              width: 6 + (i % 3) * 3,
              height: 10 + (i % 4) * 4,
              top: `${((i * 17) % 88) + 4}%`,
              left: `${((i * 23) % 94) + 2}%`,
              background: i % 3 === 0 ? 'var(--color-brand-gold)' : i % 3 === 1 ? 'var(--color-brand-blue)' : 'var(--color-brand-gold)',
              opacity: 0.22 + (i % 4) * 0.08,
              rotate: `${(i * 37) % 180}deg`,
              animationDelay: `${(i % 6) * 0.7}s`
            }}
          />
        ))}
        <Crescent className='top-24 right-[6%] w-20 opacity-50 sm:w-28' />
      </div>
    );
  }

  if (theme === 'exams') {
    return (
      <div className='pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:layout_paint_style]' aria-hidden='true'>
        <Glow className='-top-44 left-1/2 h-[520px] w-[900px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(245,158,11,0.22),transparent_75%)]' />
        <Glow className='bottom-[-180px] right-[-120px] size-[420px] bg-[radial-gradient(closest-side,rgba(180,83,9,0.24),transparent_75%)]' />
        {Array.from({length: 8}, (_, i) => (
          <span
            key={i}
            className='animate-twinkle absolute rounded-full bg-brand-gold will-change-[transform,opacity] motion-reduce:animate-none'
            style={{width: 3, height: 3, top: `${((i * 19) % 90) + 5}%`, left: `${((i * 29) % 94) + 3}%`, opacity: 0.3 + (i % 4) * 0.1, animationDelay: `${(i % 5) * 0.7}s`}}
          />
        ))}
        <svg className='animate-float absolute bottom-16 left-[5%] w-20 text-brand-gold opacity-40 will-change-transform motion-reduce:animate-none sm:w-24' viewBox='0 0 90 110' fill='none' aria-hidden='true'>
          <rect x='14' y='10' width='62' height='84' rx='6' stroke='currentColor' strokeWidth='2.5' />
          <path d='M26 32h38M26 46h38M26 60h28M26 74h34' stroke='currentColor' strokeWidth='2' strokeLinecap='round' />
          <path d='M14 26c-6 2-6 10 0 12M76 26c6 2 6 10 0 12' stroke='currentColor' strokeWidth='2' strokeLinecap='round' />
        </svg>
        <svg className='origin-top animate-sway absolute top-24 right-[6%] w-14 text-brand-gold opacity-35 will-change-transform motion-reduce:animate-none sm:w-20' viewBox='0 0 60 90' fill='none' aria-hidden='true'>
          <path d='M44 8L18 58l10 6L54 14z' stroke='currentColor' strokeWidth='2.5' strokeLinejoin='round' />
          <path d='M18 58l-6 14 16-8M46 72l8 6' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' />
        </svg>
      </div>
    );
  }

  // new-year
  return (
    <div className='pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:layout_paint_style]' aria-hidden='true'>
      <Glow className='-top-44 left-1/2 h-[560px] w-[920px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(250,204,21,0.22),transparent_75%)]' />
      <Glow className='bottom-[-180px] left-[-120px] size-[420px] bg-[radial-gradient(closest-side,rgba(127,29,29,0.28),transparent_75%)]' />
      <Stars count={12} seed={11} />
      <Firework className='top-24 right-[5%] w-28 text-brand-gold opacity-55 sm:w-36' delay={0} />
      <Firework className='top-48 left-[6%] w-20 text-brand-gold opacity-40 sm:w-28' delay={1.2} />
      <Firework className='bottom-28 right-[12%] hidden w-24 text-brand-blue opacity-45 md:block' delay={2.1} />
    </div>
  );
}
