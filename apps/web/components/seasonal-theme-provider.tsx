'use client';

import {useLayoutEffect} from 'react';
import {resolveSeasonalTheme} from '@/lib/seasonal-theme';

/**
 * Sets `data-theme` on <html> before the first paint on the client.
 * Pages are statically prerendered, so the date is resolved in the browser and
 * never frozen at build time.
 */
export default function SeasonalThemeProvider() {
  useLayoutEffect(() => {
    const theme = resolveSeasonalTheme(new Date());
    document.documentElement.setAttribute('data-theme', theme);
  }, []);
  return null;
}
