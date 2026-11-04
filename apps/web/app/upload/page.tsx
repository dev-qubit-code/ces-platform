'use client';

import React, {JSX, useState, Suspense, useEffect} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import BrandBox from '@/components/brand-box';
import {Button, buttonVariants} from '@repo/ui/components/ui/button';
import {IconCamera, IconBook, IconBriefcase, IconUpload} from '@tabler/icons-react';
import {cn} from 'cn';
import {VariantProps} from 'class-variance-authority';
import {UploadType} from './_types/upload';
import {listOfRandomTags} from './_constants/upload';
import ExamForm from './_sections/exam-form';
import MemoirForm from './_sections/memoir-form';
import PortfolioForm from './_sections/portfolio-form';
import UploadTypeCard from './_components/upload-type-card';

function getType(filterParam: string | null): UploadType {
  if (filterParam === 'memoir') return 'memoir';
  if (filterParam === 'portfolio') return 'portfolio';
  return 'exam';
}

function UploadContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const filterParam = searchParams.get('filter');
  const [activeType, setActiveType] = useState<UploadType>(() => getType(filterParam));
  // Sync selected type when navigating to /upload with a different filter.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveType(getType(filterParam));
  }, [filterParam]);
  function handleTypeChange(type: UploadType) {
    // Avoid unnecessary navigation when selecting the current type.
    if (type === activeType && filterParam === type) return;
    setActiveType(type);
    const params = new URLSearchParams(searchParams.toString());
    params.set('filter', type);
    router.replace(`/upload?${params.toString()}`, {scroll: false});
  }
  const listOfButtonVariants: VariantProps<typeof buttonVariants>['variant'][] = ['website-white', 'website-ice-cream', 'website-white', 'website-white', 'website-vanilla'];
  const renderSection = (): JSX.Element => {
    const sections: Record<UploadType, JSX.Element> = {
      exam: <ExamForm />,
      memoir: <MemoirForm />,
      portfolio: <PortfolioForm />
    };
    return sections[activeType];
  };

  return (
    <div className='custom-container space-y-10 py-10'>
      <BrandBox variant='light-green' className='flex min-h-75 w-full items-center justify-between overflow-hidden p-12'>
        <div className='flex-2 space-y-5'>
          <span className='block font-medium'>الرئيسية / الرفع والمشاركة</span>
          <h1 className='mb-4 text-5xl font-bold md:text-7xl'>شـــارك زملاءك</h1>
          <p className='max-w-2xl text-lg leading-relaxed md:text-xl'>بدون تسجيل دخول. كل ما ترفعه يراجعه فريق الجمعية قبل ما يظهر للطلاب لضمان الجودة والفائدة.</p>
        </div>
        <div className='relative me-8 hidden h-full grid-cols-3 place-content-center items-center gap-2 md:grid'>
          {listOfRandomTags.map((tag, index) => (
            <Button key={tag} variant={listOfButtonVariants[index]} className={cn('pointer-events-none h-15 cursor-default rounded-xl', index === 3 && 'col-span-2')}>
              {tag}
            </Button>
          ))}
        </div>
      </BrandBox>
      <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
        <UploadTypeCard title='اختبار' subtitle='صور ورقة اختبار سابق' icon={<IconCamera size={28} stroke={2} />} isActive={activeType === 'exam'} onClick={() => handleTypeChange('exam')} />
        <UploadTypeCard title='ملزمة' subtitle='ملخصات ومذكرات دراسية' icon={<IconBook size={28} stroke={2} />} isActive={activeType === 'memoir'} onClick={() => handleTypeChange('memoir')} />
        <UploadTypeCard title='ملف أعمال' subtitle='أضف بياناتك لدليل الطلاب' icon={<IconBriefcase size={28} stroke={2} />} isActive={activeType === 'portfolio'} onClick={() => handleTypeChange('portfolio')} />
      </div>
      <BrandBox variant='default' className='p-8 md:p-10'>
        <div className='mb-8 border-b border-[#1C2A39]/10 pb-6'>
          <h2 className='text-3xl font-bold text-[#1C2A39]'>
            {activeType === 'exam' && 'تفاصيل الاختبار'}
            {activeType === 'memoir' && 'تفاصيل الملزمة'}
            {activeType === 'portfolio' && 'ملف الأعمال (Portfolio)'}
          </h2>
        </div>
        {renderSection()}
        <div className='mt-10 flex justify-end pt-8'>
          <Button variant='website-primary' className='gap-2 rounded-xl px-10 py-6 text-lg' type='submit'>
            <IconUpload size={22} />
            رفع المحتوى
          </Button>
        </div>
      </BrandBox>
    </div>
  );
}

export default function UploadPage() {
  return (
    <Suspense fallback={<div className='p-10 text-center'>جاري التحميل...</div>}>
      <UploadContent />
    </Suspense>
  );
}
