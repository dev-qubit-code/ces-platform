'use client';

import {useState} from 'react';
import {resolveSeasonalTheme} from '@/lib/seasonal-theme';

export default function SeasonalHeroDecor() {
  const [theme] = useState(() => resolveSeasonalTheme(new Date()));
  if (theme === 'default') return null;

  if (theme === 'ramadan') {
    return (
      <div className='pointer-events-none absolute inset-0 overflow-hidden' aria-hidden='true'>
        <svg className='origin-top animate-sway absolute top-0 right-[8%] w-12 text-brand-gold opacity-80 will-change-transform motion-reduce:animate-none sm:w-14' viewBox='0 0 40 96' fill='none'>
          <path d='M20 0v26' stroke='currentColor' strokeWidth='1.5' strokeOpacity='0.55' />
          <rect x='12' y='26' width='16' height='6' rx='2' fill='currentColor' opacity='0.85' />
          <path d='M8 38c0-4 4-6 12-6s12 2 12 6v22c0 4-4 6-12 6S8 64 8 60V38z' fill='currentColor' fillOpacity='0.18' stroke='currentColor' strokeWidth='1.5' />
          <path d='M20 32v44M12 42c4 3 12 3 16 0M12 58c4-3 12-3 16 0' stroke='currentColor' strokeWidth='1.2' strokeOpacity='0.7' />
          <rect x='14' y='66' width='12' height='5' rx='2' fill='currentColor' opacity='0.85' />
        </svg>
        <svg className='origin-top animate-sway absolute top-0 left-[10%] w-9 text-brand-gold opacity-60 will-change-transform motion-reduce:animate-none sm:w-11' style={{animationDelay: '1.2s'}} viewBox='0 0 40 96' fill='none'>
          <path d='M20 0v26' stroke='currentColor' strokeWidth='1.5' strokeOpacity='0.55' />
          <rect x='12' y='26' width='16' height='6' rx='2' fill='currentColor' opacity='0.85' />
          <path d='M8 38c0-4 4-6 12-6s12 2 12 6v22c0 4-4 6-12 6S8 64 8 60V38z' fill='currentColor' fillOpacity='0.18' stroke='currentColor' strokeWidth='1.5' />
          <path d='M20 32v44M12 42c4 3 12 3 16 0M12 58c4-3 12-3 16 0' stroke='currentColor' strokeWidth='1.2' strokeOpacity='0.7' />
          <rect x='14' y='66' width='12' height='5' rx='2' fill='currentColor' opacity='0.85' />
        </svg>
        <svg className='absolute top-16 left-[6%] w-24 text-brand-gold opacity-65 sm:w-28' viewBox='0 0 100 100' fill='none'>
          <path d='M56 8C34 12 18 30 18 50c0 22 18 40 40 42-12-8-20-22-20-40 0-19 8-35 18-44z' fill='currentColor' />
          <path d='M74 24l3 8 8 3-8 3-3 8-3-8-8-3 8-3z' fill='currentColor' opacity='0.85' />
        </svg>
        {Array.from({length: 10}, (_, i) => (
          <span
            key={i}
            className='animate-twinkle absolute rounded-full bg-brand-gold will-change-[transform,opacity] motion-reduce:animate-none'
            style={{
              width: 2 + (i % 3),
              height: 2 + (i % 3),
              top: `${8 + ((i * 13) % 70)}%`,
              left: `${4 + ((i * 19) % 90)}%`,
              opacity: 0.35 + (i % 4) * 0.12,
              animationDelay: `${(i % 6) * 0.5}s`
            }}
          />
        ))}
      </div>
    );
  }

  if (theme === 'eid-fitr' || theme === 'eid-adha') {
    return (
      <div className='pointer-events-none absolute inset-0 overflow-hidden' aria-hidden='true'>
        {Array.from({length: 10}, (_, i) => (
          <span
            key={i}
            className='animate-float absolute rounded-[3px] will-change-transform motion-reduce:animate-none'
            style={{
              width: 6 + (i % 3) * 4,
              height: 10 + (i % 4) * 4,
              top: `${8 + ((i * 9) % 72)}%`,
              left: `${4 + ((i * 13) % 92)}%`,
              background: i % 2 === 0 ? 'var(--color-brand-gold)' : 'var(--color-brand-blue)',
              opacity: 0.3 + (i % 4) * 0.1,
              rotate: `${(i * 41) % 180}deg`,
              animationDelay: `${(i % 6) * 0.6}s`
            }}
          />
        ))}
        <svg className='absolute top-14 right-[6%] w-20 text-brand-gold opacity-55 sm:w-24' viewBox='0 0 100 100' fill='none'>
          <path d='M56 8C34 12 18 30 18 50c0 22 18 40 40 42-12-8-20-22-20-40 0-19 8-35 18-44z' fill='currentColor' />
        </svg>
      </div>
    );
  }

  if (theme === 'new-year') {
    return (
      <div className='pointer-events-none absolute inset-0 overflow-hidden' aria-hidden='true'>
        <svg className='animate-soft-pulse absolute top-16 right-[7%] w-28 text-brand-gold opacity-60 will-change-[transform,opacity] motion-reduce:animate-none sm:w-36' viewBox='0 0 120 120' fill='none'>
          {Array.from({length: 12}, (_, i) => {
            const a = (i * Math.PI) / 6;
            return <line key={i} x1={60 + Math.cos(a) * 16} y1={60 + Math.sin(a) * 16} x2={60 + Math.cos(a) * 48} y2={60 + Math.sin(a) * 48} stroke='currentColor' strokeWidth='2' strokeLinecap='round' />;
          })}
          <circle cx='60' cy='60' r='5' fill='currentColor' />
        </svg>
        {Array.from({length: 12}, (_, i) => (
          <span
            key={i}
            className='animate-twinkle absolute rounded-full bg-brand-gold will-change-[transform,opacity] motion-reduce:animate-none'
            style={{
              width: 2 + (i % 4),
              height: 2 + (i % 4),
              top: `${6 + ((i * 7) % 78)}%`,
              left: `${3 + ((i * 11) % 94)}%`,
              opacity: 0.4 + (i % 5) * 0.1,
              boxShadow: '0 0 6px var(--color-brand-gold)',
              animationDelay: `${(i % 6) * 0.5}s`
            }}
          />
        ))}
      </div>
    );
  }

  // exams
  return (
    <div className='pointer-events-none absolute inset-0 overflow-hidden' aria-hidden='true'>
      <svg className='animate-float absolute top-14 left-[5%] w-20 text-brand-gold opacity-45 will-change-transform motion-reduce:animate-none' viewBox='0 0 90 110' fill='none'>
        <rect x='14' y='10' width='62' height='84' rx='6' stroke='currentColor' strokeWidth='2.5' />
        <path d='M26 32h38M26 46h38M26 60h28M26 74h34' stroke='currentColor' strokeWidth='2' strokeLinecap='round' />
      </svg>
      <svg className='origin-top animate-sway absolute top-20 right-[7%] w-14 text-brand-gold opacity-40 will-change-transform motion-reduce:animate-none' viewBox='0 0 60 90' fill='none'>
        <path d='M44 8L18 58l10 6L54 14z' stroke='currentColor' strokeWidth='2.5' strokeLinejoin='round' />
        <path d='M18 58l-6 14 16-8M46 72l8 6' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' />
      </svg>
      {Array.from({length: 8}, (_, i) => (
        <span
          key={i}
          className='animate-twinkle absolute rounded-full bg-brand-gold will-change-[transform,opacity] motion-reduce:animate-none'
          style={{width: 3, height: 3, top: `${10 + ((i * 17) % 72)}%`, left: `${6 + ((i * 23) % 88)}%`, opacity: 0.3 + (i % 4) * 0.1, animationDelay: `${(i % 4) * 0.6}s`}}
        />
      ))}
    </div>
  );
}
