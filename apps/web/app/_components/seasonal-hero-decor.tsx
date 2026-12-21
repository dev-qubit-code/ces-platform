'use client';

import {useState} from 'react';
import {resolveSeasonalTheme} from '@/lib/seasonal-theme';

export default function SeasonalHeroDecor() {
  const [theme] = useState(() => resolveSeasonalTheme(new Date()));
  if (theme === 'default') return null;

  if (theme === 'ramadan') {
    return (
      <div className='pointer-events-none absolute inset-0 overflow-hidden' aria-hidden='true'>
        <svg className='absolute top-12 right-[8%] w-24 opacity-70' viewBox='0 0 100 100' fill='none'>
          <path d='M50 8 C 30 8 14 26 14 48 C 14 70 30 88 50 88 C 36 80 28 66 28 48 C 28 30 36 16 50 8 Z' fill='#e8b93a' />
          <circle cx='78' cy='22' r='2.5' fill='#e8b93a' />
          <circle cx='86' cy='40' r='2' fill='#e8b93a' />
          <circle cx='74' cy='58' r='1.8' fill='#e8b93a' />
        </svg>
        <svg className='absolute bottom-24 left-[6%] w-16 opacity-50' viewBox='0 0 60 80' fill='none'>
          <path d='M30 0 L30 70 M12 24 L48 24 M18 40 L42 40' stroke='#e8b93a' strokeWidth='2.5' strokeLinecap='round' />
          <circle cx='30' cy='74' r='4' fill='#e8b93a' />
        </svg>
      </div>
    );
  }

  if (theme === 'eid-fitr' || theme === 'eid-adha') {
    return (
      <div className='pointer-events-none absolute inset-0 overflow-hidden' aria-hidden='true'>
        {[...Array(12)].map((_, i) => (
          <span
            key={i}
            className='absolute rounded-full bg-brand-gold/70'
            style={{
              width: 6 + (i % 3) * 3,
              height: 6 + (i % 3) * 3,
              top: `${10 + (i * 7) % 70}%`,
              left: `${5 + (i * 13) % 90}%`,
              opacity: 0.6 + (i % 4) * 0.1
            }}
          />
        ))}
      </div>
    );
  }

  if (theme === 'new-year') {
    return (
      <div className='pointer-events-none absolute inset-0 overflow-hidden' aria-hidden='true'>
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className='absolute rounded-full bg-yellow-300'
            style={{
              width: 3 + (i % 4),
              height: 3 + (i % 4),
              top: `${5 + (i * 5) % 80}%`,
              left: `${3 + (i * 11) % 94}%`,
              opacity: 0.5 + (i % 5) * 0.1,
              boxShadow: '0 0 6px #facc15'
            }}
          />
        ))}
      </div>
    );
  }

  if (theme === 'exams') {
    return (
      <div className='pointer-events-none absolute inset-0 overflow-hidden' aria-hidden='true'>
        <svg className='absolute top-16 left-[5%] w-20 opacity-30' viewBox='0 0 80 100' fill='none'>
          <rect x='10' y='5' width='60' height='80' rx='4' stroke='#f59e0b' strokeWidth='2.5' />
          <line x1='20' y1='25' x2='60' y2='25' stroke='#f59e0b' strokeWidth='2' />
          <line x1='20' y1='35' x2='55' y2='35' stroke='#f59e0b' strokeWidth='2' />
          <line x1='20' y1='45' x2='60' y2='45' stroke='#f59e0b' strokeWidth='2' />
          <line x1='20' y1='55' x2='45' y2='55' stroke='#f59e0b' strokeWidth='2' />
        </svg>
      </div>
    );
  }

  return null;
}