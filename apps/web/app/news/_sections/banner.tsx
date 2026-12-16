'use client';

import {useEffect, useState} from 'react';
import BrandBox from '@/components/brand-box';

const monthNames = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

const dayNames = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

const BannerSection = () => {
  const [currentDate, setCurrentDate] = useState<Date | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentDate(new Date());
  }, []);

  return (
    <BrandBox variant='light-blue' className='flex min-h-70 w-full flex-col sm:flex-row gap-6 items-start sm:items-center justify-between p-6 sm:p-8 lg:p-12'>
      <div className='flex-2 space-y-4 sm:space-y-5'>
        <span className='block text-sm sm:text-base'>الرئيسية / الأخبار</span>
        <h1 className='text-3xl sm:text-5xl lg:text-7xl font-bold'>الأخبـــار والفعاليات</h1>
        <p className='max-w-xl text-base sm:text-lg lg:text-xl text-gray-800'>دورات ومؤتمرات ومعارض الجمعية، أول ما تُعلن تلقاها هنا.</p>
      </div>

      <div className='relative hidden sm:block me-4 lg:me-8 shrink-0'>
        <div className='size-32 sm:size-40 rotate-5 overflow-hidden rounded-3xl'>
          <BrandBox className='flex h-8 sm:h-10 w-full items-center justify-center rounded-t-xl rounded-b-none bg-[#E8603C] text-base sm:text-xl font-bold text-white'>{currentDate ? monthNames[currentDate.getMonth()] : '...'}</BrandBox>

          <BrandBox className='flex h-full w-full justify-center rounded-t-none pt-5 sm:pt-8 text-3xl sm:text-5xl font-bold'>{currentDate ? dayNames[currentDate.getDay()] : '...'}</BrandBox>
        </div>

        <BrandBox variant='vanilla' className='absolute -bottom-6 -left-10 size-16 sm:size-20' />
      </div>
    </BrandBox>
  );
};

export default BannerSection;
