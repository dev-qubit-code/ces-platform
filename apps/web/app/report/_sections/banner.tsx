'use client';
import BrandBox from '@/components/brand-box';
import SeasonalGreeting from '@/app/_components/seasonal-greeting';
import {BrandEmblem} from '@/components/banner-art';
const BannerSection = () => {
  return (
    <BrandBox className='relative w-full min-h-80 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center p-6 sm:p-8 lg:p-12 overflow-hidden'>
      <div className='brand-dots pointer-events-none absolute inset-0 opacity-60' />
      <div className='pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-[#D4A72C]/35 blur-3xl' />
      <div className='relative space-y-4 sm:space-y-5 flex-2'>
        <SeasonalGreeting location='banner' />
        <span className='inline-flex w-fit items-center gap-2 rounded-full border border-[#0E4E84]/10 bg-[#EEF5FA] px-3 py-1 text-xs sm:text-sm font-bold text-[#0E4E84]'>الرئيسية / البلاغات والملاحظات</span>
        <h1 className='text-3xl sm:text-5xl lg:text-7xl font-bold'>بلّغـــنا ونتابعها معك</h1>
        <p className='max-w-xl text-base sm:text-lg lg:text-xl text-[#1C2A39]/70'>خطأ في اختبار، ملف ناقص، معلومة غلط، أو مشكلة في المنصة نفسها؟ يوصل بلاغك مباشرة لأدمن ومندوبي الجمعية.</p>
      </div>
      <BrandEmblem className='relative me-2 lg:me-6' />
    </BrandBox>
  );
};

export default BannerSection;
