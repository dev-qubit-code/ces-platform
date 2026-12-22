import BannerSection from './_sections/banner';
import MemoirsClient from './_components/memoirs-client';
import BrandBox from '@/components/brand-box';
import {buttonVariants} from '@repo/ui/components/ui/button';
import {cn} from 'cn';
import Link from 'next/link';
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'الملازم والملخصات',
  description: 'ملازم وملخصات وشروحات مواد قسم هندسة الحاسوب بصيغة PDF، مرتبة حسب المادة والدكتور والسنة الدراسية. تصفّح وحمّل مجاناً وبدون تسجيل دخول.',
  keywords: ['ملازم هندسة الحاسوب', 'ملخصات', 'ملازم PDF', 'مواد هندسة الحاسوب', 'جامعة حضرموت'],
  alternates: {
    canonical: '/memoirs'
  },
  openGraph: {
    title: 'الملازم والملخصات | جمعية هندسة الحاسوب',
    description: 'ملازم وملخصات مواد قسم هندسة الحاسوب بصيغة PDF.',
    url: '/memoirs',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'الملازم والملخصات | جمعية هندسة الحاسوب',
    description: 'ملازم وملخصات مواد قسم هندسة الحاسوب بصيغة PDF.',
    images: ['/opengraph-image']
  }
};

const page = () => {
  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24'>
      <BannerSection />
      <MemoirsClient />
      <BrandBox variant='black' className='relative overflow-hidden p-6 sm:p-8 flex flex-col md:flex-row gap-5 items-start md:items-center justify-between rounded-3xl'>
        <div className='pointer-events-none absolute -top-16 -left-10 size-48 rounded-full bg-brand-gold/20 blur-3xl' />
        <div className='relative space-y-3'>
          <h3 className='text-2xl sm:text-4xl font-bold'>عندك ملخص أو أي شي يهم الطالب؟</h3>
          <p className='text-sm sm:text-base text-white/75'>ملزمة، ملخص، شرائح، أو أسئلة مراجعة — شاركها مع زملائك. يراجعها فريق الجمعية وينشرها.</p>
        </div>
        <Link href={'/upload?filter=memoir'} className={cn(buttonVariants({variant: 'website-vanilla'}), 'relative w-full sm:w-auto justify-center')}>
          ارفع ملزمة
        </Link>
      </BrandBox>
    </div>
  );
};

export default page;
