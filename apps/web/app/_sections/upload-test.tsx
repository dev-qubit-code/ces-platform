import BrandBox, {BrandBoxProps} from '@/components/brand-box';
import {buttonVariants} from '@repo/ui/components/ui/button';
import {cn} from 'cn';
import {IconCamera, IconCheck, IconEye, IconUpload} from '@tabler/icons-react';
import Link from 'next/link';
import React from 'react';
interface InfoStep {
  icon: React.ReactNode;
  title: string;
  description: string;
  variant: BrandBoxProps['variant'];
}

const listOfInfoSteps: InfoStep[] = [
  {
    icon: <IconCamera />,
    title: 'ترفع',
    description: 'صور الاختبار أو ملف الملزمة',
    variant: 'light-blue'
  },
  {
    icon: <IconEye />,
    title: 'نراجع',
    description: 'نتأكد إنه واضح وفي القسم الصحيح',
    variant: 'ice-cream'
  },
  {
    icon: <IconCheck />,
    title: 'يُنشر',
    description: 'ويستفيد منه كل طلاب القسم',
    variant: 'light-green'
  }
];
const UploadTestSection = () => {
  return (
    <BrandBox variant='light-green' className='relative w-full flex flex-col lg:flex-row items-start lg:items-center gap-6 sm:gap-8 p-6 sm:p-8 lg:p-10 mt-20 overflow-hidden'>
      <div className='brand-dots pointer-events-none absolute inset-0 opacity-40' />
      <div className='relative flex-1'>
        <h3 className='text-3xl sm:text-4xl font-bold mb-3'>عندك اختبـــار قديم في جوالك؟</h3>
        <p className='text-base sm:text-lg text-[#1C2A39]/75'>
          صوّره وارفعه بدون تسجيل دخول. يراجعه أدمن أو مندوب الجمعية،
          <br className='hidden sm:block' /> وبعدها يوصل لكل طلاب القسم.
        </p>
        <Link href={'/upload?filter=exam'} className={cn(buttonVariants({variant: 'website-primary'}), 'mt-4 w-fit gap-2 rounded-xl')}>
          <IconUpload />
          ارفع اختباراً أو ملزمة
        </Link>
      </div>
      <div className='relative flex-1 w-full p-3 sm:p-4 flex flex-col gap-3 rounded-3xl border border-white/50 bg-white/35 backdrop-blur-sm'>
        {listOfInfoSteps.map((item, index) => {
          return (
            <BrandBox key={index} className='flex items-start gap-4 p-4 rounded-2xl'>
              <BrandBox variant={item.variant} className='p-2 rounded-xl'>
                {item.icon}
              </BrandBox>
              <div className=''>
                <h4 className='font-bold leading-5'>{item.title}</h4>
                <p className='text-muted-foreground text-sm'>{item.description}</p>
              </div>
            </BrandBox>
          );
        })}
      </div>
    </BrandBox>
  );
};

export default UploadTestSection;
