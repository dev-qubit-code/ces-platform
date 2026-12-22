'use client';

import {useState} from 'react';
import {cn} from 'cn';
import {resolveSeasonalTheme} from '@/lib/seasonal-theme';
import {getSeasonalTagline, getSeasonalWord} from '@/lib/seasonal-content';

export function SeasonalFooterHeadline() {
  const [theme] = useState(() => resolveSeasonalTheme(new Date()));
  return <>{getSeasonalTagline(theme)}</>;
}

export function SeasonalFooterWord() {
  const [theme] = useState(() => resolveSeasonalTheme(new Date()));
  const word = getSeasonalWord(theme);
  const isDefault = theme === 'default';
  // Arabic occasion word is rendered RTL; default brand word stays LTR.
  return (
    <span
      dir={isDefault ? 'ltr' : 'rtl'}
      className={cn(
        'foot-word block overflow-hidden bg-[linear-gradient(180deg,#fff_22%,var(--color-brand-gold)_100%)] bg-clip-text font-bold text-transparent select-none pointer-events-none',
        isDefault
          ? 'h-[0.69em] text-[clamp(110px,34vw,480px)] leading-none tracking-[-0.01em]'
          : 'seasonal-foot-word h-[1.2em] pb-[0.05em] text-[clamp(64px,20vw,300px)] leading-[1.1] tracking-normal'
      )}
      aria-hidden='true'
    >
      {word}
    </span>
  );
}
