'use client';

import {useState} from 'react';
import {resolveSeasonalTheme, themeLabel} from '@/lib/seasonal-theme';
import {
  pickMessage,
  getContextualRamadanContext,
  themeToOccasion
} from '@/lib/seasonal-content';
import {IconMoonStars, IconCake, IconSchool, IconSparkles} from '@tabler/icons-react';
import type {MessageContext} from '@/lib/seasonal-content';

const ICONS: Record<string, React.ReactNode> = {
  ramadan: <IconMoonStars size={14} />,
  'eid-fitr': <IconCake size={14} />,
  'eid-adha': <IconCake size={14} />,
  exams: <IconSchool size={14} />,
  'new-year': <IconSparkles size={14} />
};

export default function SeasonalGreeting({
  location = 'hero'
}: {
  location?: 'hero' | 'banner';
}) {
  const [theme] = useState(() => resolveSeasonalTheme(new Date()));
  const occasion = themeToOccasion(theme);
  if (!occasion) return null;

  let context: MessageContext = location === 'banner' ? 'banner' : 'hero';
  if (occasion === 'ramadan') {
    const ramadanCtx = getContextualRamadanContext(new Date());
    // Prefer time-aware context when it is more specific than generic
    if (ramadanCtx !== 'greeting') context = ramadanCtx;
  }

  const message = pickMessage({occasion, context, location, date: new Date()});
  const fallback = themeLabel(theme);
  const text = message || fallback;

  return (
    <div title={text} className='mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-brand-gold/40 bg-brand-gold/10 px-4 py-1.5 text-sm font-semibold text-brand-gold backdrop-blur'>
      {ICONS[theme]}
      <span className='truncate'>{text}</span>
    </div>
  );
}