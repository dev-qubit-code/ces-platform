'use client';

import {useState} from 'react';
import {resolveSeasonalTheme} from '@/lib/seasonal-theme';
import {getSeasonalTagline, getSeasonalWord} from '@/lib/seasonal-content';

export function SeasonalFooterHeadline() {
  const [theme] = useState(() => resolveSeasonalTheme(new Date()));
  return <>{getSeasonalTagline(theme)}</>;
}

export function SeasonalFooterWord() {
  const [theme] = useState(() => resolveSeasonalTheme(new Date()));
  const word = getSeasonalWord(theme);
  // Arabic occasion word is rendered RTL; default brand word stays LTR.
  return (
    <span dir={theme === 'default' ? 'ltr' : 'rtl'} className='foot-word seasonal-foot-word' aria-hidden='true'>
      {word}
    </span>
  );
}
