'use client';

import {useEffect, useState} from 'react';
import BrandBox from '@/components/brand-box';
import SeasonalGreeting from '@/app/_components/seasonal-greeting';

const monthNames = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

const dayNames = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

const BannerSection = () => {
  const [currentDate, setCurrentDate] = useState<Date | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentDate(new Date());
  }, []);

  return (
    <BrandBox variant='light-blue' className='relative flex min-h-70 w-full flex-col sm:flex-row gap-6 items-start sm:items-center justify-between p-6 sm:p-8 lg:p-12 overflow-hidden'>
      <div className='brand-dots pointer-events-none absolute inset-0 opacity-50' />
      <div className='pointer-events-none absolute -top-20 -left-16 size-56 rounded-full bg-white/40 blur-3xl' />
      <div className='relative flex-2 space-y-4 sm:space-y-5'>
        <SeasonalGreeting location='banner' />
        <span className='inline-flex w-fit items-center gap-2 rounded-full border border-brand-navy/10 bg-white/45 px-3 py-1 text-xs sm:text-sm font-bold text-brand-navy/80 backdrop-blur-sm'>الرئيسية / الأخبار</span>
        <h1 className='text-3xl sm:text-5xl lg:text-7xl font-bold'>الأخبـــار والفعاليات</h1>
        <p className='max-w-xl text-base sm:text-lg lg:text-xl text-brand-navy/75'>دورات ومؤتمرات ومعارض الجمعية، أول ما تُعلن تلقاها هنا.</p>
      </div>

      <div className='relative hidden sm:block me-4 lg:me-8 shrink-0'>
        <div className='relative size-32 sm:size-40 rotate-5 overflow-hidden rounded-3xl border border-white/70 bg-white/90 shadow-[0_22px_40px_-16px_rgba(28,42,57,0.4)]'>
          <div className='flex h-8 sm:h-10 w-full items-center justify-center bg-gradient-to-r from-brand-blue to-brand-navy text-base sm:text-xl font-bold text-white'>{currentDate ? monthNames[currentDate.getMonth()] : '...'}</div>

          <div className='flex h-full w-full justify-center pt-5 sm:pt-8 text-3xl sm:text-5xl font-bold text-brand-navy'>{currentDate ? dayNames[currentDate.getDay()] : '...'}</div>
        </div>

        <BrandBox variant='vanilla' className='absolute -bottom-6 -left-10 size-16 sm:size-20 shadow-lg' />
        <span className='absolute -top-3 -right-3 size-4 rounded-full bg-white/80 shadow' />
      </div>
    </BrandBox>
  );
};

export default BannerSection;
