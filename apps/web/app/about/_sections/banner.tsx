'use client';
import BrandBox from '@/components/brand-box';
import SeasonalGreeting from '@/app/_components/seasonal-greeting';
import {BrandEmblem} from '@/components/banner-art';
const BannerSection = () => {
  return (
    <BrandBox variant='dark-blue' className='relative w-full min-h-80 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center p-6 sm:p-8 lg:p-12 overflow-hidden'>
      <div className='brand-grid pointer-events-none absolute inset-0' />
      <div className='pointer-events-none absolute -top-24 -left-16 size-64 rounded-full bg-brand-gold/25 blur-3xl' />
      <div className='relative space-y-4 sm:space-y-5 flex-2'>
        <SeasonalGreeting location='banner' />
        <span className='inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs sm:text-sm font-bold text-white/85 backdrop-blur-sm'>الرئيسية / عن الجمعية</span>
        <h1 className='text-3xl sm:text-5xl lg:text-7xl font-bold'>جمعية هندســـة الحاسوب</h1>
        <p className='max-w-xl text-base sm:text-lg lg:text-xl text-white/80'>جمعية طلابية لطلاب قسم هندسة الحاسوب في جامعة حضرموت، تنظّم الدورات والفعاليات وتجمع المصادر الدراسية، وتقرّب الطلاب من سوق العمل.</p>
      </div>
      <BrandEmblem className='relative me-2 lg:me-6' />
    </BrandBox>
  );
};

export default BannerSection;
