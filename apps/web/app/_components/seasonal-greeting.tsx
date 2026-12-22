'use client';

import {useState} from 'react';
import {resolveSeasonalTheme, themeLabel} from '@/lib/seasonal-theme';
import {pickMessage, getContextualRamadanContext, themeToOccasion} from '@/lib/seasonal-content';
import {IconMoonStars, IconCake, IconSchool, IconSparkles} from '@tabler/icons-react';
import type {MessageContext} from '@/lib/seasonal-content';
import {cn} from 'cn';

const ICONS: Record<string, React.ReactNode> = {
  ramadan: <IconMoonStars size={15} />,
  'eid-fitr': <IconCake size={15} />,
  'eid-adha': <IconCake size={15} />,
  exams: <IconSchool size={15} />,
  'new-year': <IconSparkles size={15} />
};

export default function SeasonalGreeting({location = 'hero'}: {location?: 'hero' | 'banner'}) {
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
    <div
      title={text}
      className={cn(
        'mb-4 inline-flex max-w-full items-center gap-2 rounded-full border px-4 py-1.5 text-[13px] font-semibold backdrop-blur-md sm:text-sm',
        location === 'banner'
          ? 'border-brand-gold/60 bg-brand-navy/90 text-brand-gold shadow-[0_10px_24px_-14px_rgba(0,0,0,0.55)]'
          : 'border-brand-gold/45 bg-white/10 text-brand-gold shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]'
      )}
    >
      <span className='shrink-0 text-brand-gold' aria-hidden='true'>
        {ICONS[theme]}
      </span>
      <span className='truncate'>{text}</span>
    </div>
  );
}
