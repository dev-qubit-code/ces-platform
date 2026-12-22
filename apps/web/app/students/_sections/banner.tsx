import BrandBox from '@/components/brand-box';
import {Button, buttonVariants} from '@repo/ui/components/ui/button';
import {cn} from 'cn';
import {IconPlus} from '@tabler/icons-react';
import {VariantProps} from 'class-variance-authority';
import BannerSearch from '@/app/_components/banner-search';
import SeasonalGreeting from '@/app/_components/seasonal-greeting';
import Link from 'next/link';

const listOfRandomTechnologies = ['React', 'Linux', 'Figma', 'Python', 'Flutter'];
const listOfButtonVariants: VariantProps<typeof buttonVariants>['variant'][] = ['website-white', 'website-ice-cream', 'website-white', 'website-white', 'website-vanilla'];
const BannerSection = () => {
  return (
    <BrandBox variant='purple' className='relative w-full min-h-100 flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center p-6 sm:p-8 lg:p-12 overflow-hidden'>
      <div className='brand-dots pointer-events-none absolute inset-0 opacity-50' />
      <div className='pointer-events-none absolute -top-24 -left-16 size-64 rounded-full bg-white/35 blur-3xl' />
      <div className='relative space-y-4 sm:space-y-5 flex-2'>
        <SeasonalGreeting location='banner' />
        <span className='inline-flex w-fit items-center gap-2 rounded-full border border-brand-navy/10 bg-white/40 px-3 py-1 text-xs sm:text-sm font-bold text-brand-navy/80 backdrop-blur-sm'>الرئيسية / دليل الطلاب</span>
        <h1 className='text-3xl sm:text-5xl lg:text-7xl font-bold'>دليـــل أعمال الطلاب</h1>
        <p className='text-base sm:text-lg lg:text-xl max-w-xl text-brand-navy/75'>مصممين، مطورين، ومهتمين بالشبكات والذكاء الاصطناعي من طلاب القسم. شوف أعمالهم وتواصل معهم مباشرة.</p>
        <BannerSearch path='students' />
        <Link href={'/upload?filter=portfolio'} className={cn(buttonVariants({variant: 'ghost'}), 'flex w-fit items-center gap-1.5 px-0 font-bold text-base sm:text-lg hover:bg-transparent')}>
          <IconPlus />
          <span>أضف ملف أعمالك للدليل</span>
        </Link>
      </div>
      <div className='relative hidden lg:grid grid-cols-3 gap-2.5 items-center place-content-center me-8 shrink-0'>
        {listOfRandomTechnologies.map((technology, index) => (
          <Button key={technology} variant={listOfButtonVariants[index]} className={cn('rounded-xl h-15 shadow-md', index == 3 && 'col-span-2')}>
            {technology}
          </Button>
        ))}
      </div>
    </BrandBox>
  );
};

export default BannerSection;
