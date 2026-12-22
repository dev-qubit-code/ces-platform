import BrandBox from '@/components/brand-box';
import SeasonalGreeting from '@/app/_components/seasonal-greeting';
import {buttonVariants} from '@repo/ui/components/ui/button';
import {cn} from 'cn';
import {IconUpload} from '@tabler/icons-react';
import Link from 'next/link';
import {DocumentStack} from '@/components/banner-art';

const BannerSection = () => {
  return (
    <BrandBox variant='ice-cream' className='relative w-full min-h-80 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center p-6 sm:p-8 lg:p-10 overflow-hidden'>
      <div className='brand-dots pointer-events-none absolute inset-0 opacity-50' />
      <div className='pointer-events-none absolute -top-20 -left-16 size-56 rounded-full bg-white/40 blur-3xl' />
      <div className='relative space-y-4 sm:space-y-5 flex-2'>
        <SeasonalGreeting location='banner' />
        <span className='inline-flex w-fit items-center gap-2 rounded-full border border-brand-navy/10 bg-white/45 px-3 py-1 text-xs sm:text-sm font-bold text-brand-navy/80 backdrop-blur-sm'>الرئيسية / الاختبارات</span>
        <h1 className='text-3xl sm:text-5xl lg:text-7xl font-bold'>الاختبـــارات السابقة</h1>
        <p className='text-base sm:text-lg lg:text-xl text-brand-navy/75'>صور اختبارات القسم من السنوات الماضية، رفعها الطلاب وراجعها فريق الجمعية.</p>
        <Link href={'/upload?filter=exam'} className={cn(buttonVariants({variant: 'website-primary'}), 'w-fit gap-2 rounded-xl')}>
          <IconUpload />
          ارفع اختباراً
        </Link>
      </div>
      <DocumentStack className='relative me-4 lg:me-8' />
    </BrandBox>
  );
};

export default BannerSection;
