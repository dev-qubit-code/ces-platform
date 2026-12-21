'use client';

import {useState} from 'react';
import {resolveSeasonalTheme} from '@/lib/seasonal-theme';

export default function SeasonalOverlay() {
  const [theme] = useState(() => resolveSeasonalTheme(new Date()));
  if (theme === 'default') return null;

  if (theme === 'ramadan') {
    return (
      <div className='pointer-events-none fixed inset-0 z-0 overflow-hidden' aria-hidden='true'>
        {[...Array(24)].map((_, i) => (
          <span
            key={i}
            className='absolute rounded-full bg-brand-gold/60'
            style={{
              width: 2 + (i % 3),
              height: 2 + (i % 3),
              top: `${(i * 13) % 100}%`,
              left: `${(i * 19) % 100}%`,
              opacity: 0.3 + (i % 5) * 0.1,
              boxShadow: '0 0 6px rgba(232,185,58,0.6)'
            }}
          />
        ))}
        <svg className='absolute top-20 right-6 w-20 opacity-60' viewBox='0 0 100 100' fill='none'>
          <path d='M50 8 C 30 8 14 26 14 48 C 14 70 30 88 50 88 C 36 80 28 66 28 48 C 28 30 36 16 50 8 Z' fill='#e8b93a' />
        </svg>
      </div>
    );
  }

  if (theme === 'eid-fitr' || theme === 'eid-adha') {
    return (
      <div className='pointer-events-none fixed inset-0 z-0 overflow-hidden' aria-hidden='true'>
        {[...Array(30)].map((_, i) => (
          <span
            key={i}
            className='absolute rounded-full bg-brand-gold/70'
            style={{
              width: 4 + (i % 4) * 2,
              height: 4 + (i % 4) * 2,
              top: `${(i * 11) % 100}%`,
              left: `${(i * 17) % 100}%`,
              opacity: 0.25 + (i % 5) * 0.12,
              boxShadow: '0 0 8px rgba(212,167,44,0.5)'
            }}
          />
        ))}
      </div>
    );
  }

  if (theme === 'new-year') {
    return (
      <div className='pointer-events-none fixed inset-0 z-0 overflow-hidden' aria-hidden='true'>
        {[...Array(40)].map((_, i) => (
          <span
            key={i}
            className='absolute rounded-full bg-yellow-300'
            style={{
              width: 2 + (i % 3),
              height: 2 + (i % 3),
              top: `${(i * 7) % 100}%`,
              left: `${(i * 13) % 100}%`,
              opacity: 0.4 + (i % 6) * 0.08,
              boxShadow: '0 0 6px #facc15'
            }}
          />
        ))}
      </div>
    );
  }

  if (theme === 'exams') {
    return (
      <div className='pointer-events-none fixed inset-0 z-0 overflow-hidden' aria-hidden='true'>
        {[...Array(12)].map((_, i) => (
          <span
            key={i}
            className='absolute rounded-full bg-brand-gold/40'
            style={{
              width: 3,
              height: 3,
              top: `${(i * 19) % 100}%`,
              left: `${(i * 23) % 100}%`,
              opacity: 0.2 + (i % 4) * 0.08
            }}
          />
        ))}
      </div>
    );
  }

  return null;
}