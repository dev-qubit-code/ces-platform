import React from 'react';
import BannerSection from './_sections/banner';
import BrandBox, { boxVariants } from '@/components/brand-box';
import ReportForm from './_sections/report-form';
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'الإبلاغ عن خطأ',
  description: 'أبلغ فريق جمعية هندسة الحاسوب عن خطأ في اختبار أو ملزمة أو محتوى غير واضح، والفريق يراجعه ويصلحه في أقرب وقت.',
  keywords: ['بلاغ', 'الإبلاغ عن خطأ', 'تصحيح محتوى', 'جمعية هندسة الحاسوب'],
  alternates: {
    canonical: '/report'
  },
  openGraph: {
    title: 'الإبلاغ عن خطأ | جمعية هندسة الحاسوب',
    description: 'أبلغ عن خطأ في اختبار أو ملزمة أو محتوى غير واضح.',
    url: '/report',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'الإبلاغ عن خطأ | جمعية هندسة الحاسوب',
    description: 'أبلغ عن خطأ في اختبار أو ملزمة أو محتوى غير واضح.',
    images: ['/opengraph-image']
  }
};
interface IStep {
    text: string;
    variant: keyof typeof boxVariants;
}
const listOfStep: IStep[] = [
    { text: 'يوصل البلاغ للوحة تحكم الأدمن والمندوبين.', variant: 'light-blue' },
    { text: 'يراجعونه ويصلحون المحتوى، أو يتواصلون معك لو احتاجوا تفاصيل.', variant: 'ice-cream' },
    { text: 'نراجع البلاغ ونصلح المحتوى في أقرب وقت.', variant: 'light-green' }
];
const page = () => {
  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24'>
      <BannerSection />
      <div className='flex flex-col lg:flex-row items-stretch lg:items-start gap-5 mt-10'>
        <ReportForm />
        <BrandBox variant='black' className='relative overflow-hidden p-5 w-full lg:max-w-90 rounded-2xl'>
          <div className='brand-dots pointer-events-none absolute inset-0 opacity-20' />
          <div className='pointer-events-none absolute -top-16 -left-10 size-40 rounded-full bg-brand-gold/15 blur-3xl' />
          <h2 className='relative text-2xl sm:text-3xl'>وش يصير بعد الإرسال؟</h2>
          <ul className='relative space-y-5 mt-5'>
            {listOfStep.map((step, index) => {
              return (
                <div key={index} className='flex items-start gap-3'>
                  <BrandBox variant={step.variant} className='min-w-10 flex justify-center items-center text-black font-bold text-lg min-h-10 rounded-xl'>{index + 1}</BrandBox>
                  <li className='text-base sm:text-lg text-gray-300'>{step.text}</li>
                </div>
              );
            })}
          </ul>
        </BrandBox>
      </div>
    </div>
  );
};

export default page;
