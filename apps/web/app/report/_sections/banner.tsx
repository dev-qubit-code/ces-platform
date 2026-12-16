'use client';
import BrandBox from '@/components/brand-box';
const BannerSection = () => {
  return (
    <BrandBox className='w-full min-h-80 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center p-6 sm:p-8 lg:p-12'>
      <div className='space-y-4 sm:space-y-5 flex-2'>
        <span className='block text-sm sm:text-base'>الرئيسية / البلاغات والملاحظات</span>
        <h1 className='text-3xl sm:text-5xl lg:text-7xl font-bold'>بلّغـــنا ونتابعها معك</h1>
        <p className='max-w-xl text-base sm:text-lg lg:text-xl text-gray-600'>خطأ في اختبار، ملف ناقص، معلومة غلط، أو مشكلة في المنصة نفسها؟ يوصل بلاغك مباشرة لأدمن ومندوبي الجمعية.</p>
      </div>
      <div className='hidden sm:flex gap-4 relative me-2 lg:me-5 shrink-0'>
        <BrandBox variant='light-blue' className='rounded-3xl size-16 sm:size-20 text-2xl sm:text-3xl text-black flex justify-center items-center font-bold relative bottom-2.5 rotate-10'>S</BrandBox>
        <BrandBox className='rounded-3xl size-16 sm:size-20 text-2xl sm:text-3xl text-black flex justify-center items-center font-bold'>E</BrandBox>
        <BrandBox variant='light-blue' className='rounded-3xl size-16 sm:size-20 text-2xl sm:text-3xl text-black flex justify-center items-center font-bold relative bottom-2.5 -rotate-10'>C</BrandBox>
      </div>
    </BrandBox>
  );
};

export default BannerSection;
