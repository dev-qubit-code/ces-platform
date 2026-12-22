'use client';

import {useState} from 'react';
import {resolveSeasonalTheme, themeLabel, type SeasonalTheme} from '@/lib/seasonal-theme';
import {IconMoonStars, IconCake, IconSchool, IconSparkles, IconStar} from '@tabler/icons-react';
import {cn} from 'cn';

const INFO: Record<string, {text: string; icon: React.ReactNode; gradient: string}> = {
  ramadan: {
    text: 'رمضان كريم — تقبل الله صيامكم وقيامكم',
    icon: <IconMoonStars size={22} />,
    gradient: 'linear-gradient(90deg, #1a1f3d 0%, #3b2f6b 50%, #1a1f3d 100%)'
  },
  'eid-fitr': {
    text: 'عيد فطر مبارك — تقبل الله طاعتكم',
    icon: <IconCake size={22} />,
    gradient: 'linear-gradient(90deg, #0f3d2e 0%, #1f6b4a 50%, #0f3d2e 100%)'
  },
  'eid-adha': {
    text: 'عيد أضحى مبارك — تقبل الله مناسككم',
    icon: <IconCake size={22} />,
    gradient: 'linear-gradient(90deg, #1c3a32 0%, #2a6b5a 50%, #1c3a32 100%)'
  },
  exams: {
    text: 'فترة اختبارات — بالتوفيق في مراجعتكم',
    icon: <IconSchool size={22} />,
    gradient: 'linear-gradient(90deg, #3a2f1f 0%, #b45309 50%, #3a2f1f 100%)'
  },
  'new-year': {
    text: 'كل عام وأنتم بخير — سنة جديدة سعيدة',
    icon: <IconSparkles size={22} />,
    gradient: 'linear-gradient(90deg, #1c1c2e 0%, #7f1d1d 50%, #1c1c2e 100%)'
  }
};

export default function SeasonalBanner() {
  const [theme] = useState<string>(() => resolveSeasonalTheme(new Date()));
  const info = INFO[theme];
  if (!info) return null;

  return (
    <div
      className='relative z-40 w-full mt-16 border-b-2 border-brand-gold/40 text-white shadow-lg'
      style={{background: info.gradient}}
    >
      <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24 flex items-center justify-center gap-3 py-3 text-base font-bold'>
        <span className='inline-flex items-center gap-2 text-brand-gold'>
          {info.icon}
        </span>
        <span>{info.text}</span>
        <span className='hidden md:inline text-white/70 text-sm font-medium'>· {themeLabel(theme as SeasonalTheme)}</span>
        <IconStar size={14} className='text-brand-gold/80' />
      </div>
    </div>
  );
}