'use client';

import {useEffect} from 'react';
import {resolveSeasonalTheme} from '@/lib/seasonal-theme';

export default function SeasonalThemeProvider() {
  useEffect(() => {
    const theme = resolveSeasonalTheme(new Date());
    document.documentElement.setAttribute('data-theme', theme);
  }, []);
  return null;
}