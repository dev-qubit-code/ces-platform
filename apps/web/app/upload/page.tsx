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
import {BrandLoader, Spinner} from '@/components/loader';

function getType(filterParam: string | null): UploadType {
  if (filterParam === 'memoir') return 'memoir';
  if (filterParam === 'portfolio') return 'portfolio';
  return 'exam';
}

const loaderLabels: Record<UploadType, {label: string; description: string}> = {
  exam: {label: 'جارٍ رفع الاختبار...', description: 'لا تغلق الصفحة حتى ينتهي الرفع'},
  memoir: {label: 'جارٍ رفع الملزمة...', description: 'لا تغلق الصفحة حتى ينتهي الرفع'},
  portfolio: {label: 'جارٍ حفظ ملف الأعمال...', description: 'لا تغلق الصفحة حتى ينتهي الحفظ'}
};

function UploadContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const filterParam = searchParams.get('filter');
  const [activeType, setActiveType] = useState<UploadType>(() => getType(filterParam));
  const [isSubmitting, setIsSubmitting] = useState(false);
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
      exam: <ExamForm onPendingChange={setIsSubmitting} />,
      memoir: <MemoirForm onPendingChange={setIsSubmitting} />,
      portfolio: <PortfolioForm onPendingChange={setIsSubmitting} />
    };
    return sections[activeType];
  };

  return (
    <div className='custom-container space-y-6 sm:space-y-10 py-6 sm:py-10'>
      <BrandBox variant='light-green' className='relative flex min-h-75 w-full flex-col lg:flex-row gap-6 items-start lg:items-center justify-between overflow-hidden p-6 sm:p-8 lg:p-12'>
        <div className='brand-dots pointer-events-none absolute inset-0 opacity-40' />
        <div className='pointer-events-none absolute -top-20 -left-16 size-56 rounded-full bg-white/40 blur-3xl' />
        <div className='relative flex-2 space-y-4 sm:space-y-5'>
          <span className='inline-flex w-fit items-center gap-2 rounded-full border border-[#1C2A39]/10 bg-white/45 px-3 py-1 text-xs sm:text-sm font-bold text-[#1C2A39]/80 backdrop-blur-sm'>الرئيسية / الرفع والمشاركة</span>
          <h1 className='mb-4 text-4xl font-bold sm:text-5xl md:text-7xl'>شـــارك زملاءك</h1>
          <p className='max-w-2xl text-base leading-relaxed sm:text-lg md:text-xl'>بدون تسجيل دخول. كل ما ترفعه يراجعه فريق الجمعية قبل ما يظهر للطلاب لضمان الجودة والفائدة.</p>
        </div>
        <div className='relative me-8 hidden h-full grid-cols-3 place-content-center items-center gap-2.5 lg:grid'>
          {listOfRandomTags.map((tag, index) => (
            <Button key={tag} variant={listOfButtonVariants[index]} className={cn('pointer-events-none h-15 cursor-default rounded-xl shadow-md', index === 3 && 'col-span-2')}>
              {tag}
            </Button>
          ))}
        </div>
      </BrandBox>
      <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
        <UploadTypeCard title='اختبار' subtitle='صور ورقة اختبار سابق' icon={<IconCamera size={28} stroke={2} />} isActive={activeType === 'exam'} onClick={() => handleTypeChange('exam')} />
        <UploadTypeCard title='ملزمة' subtitle='ملخصات ومذكرات وشرائح وأي شي يهم الطالب' icon={<IconBook size={28} stroke={2} />} isActive={activeType === 'memoir'} onClick={() => handleTypeChange('memoir')} />
        <UploadTypeCard title='ملف أعمال' subtitle='أضف بياناتك لدليل الطلاب' icon={<IconBriefcase size={28} stroke={2} />} isActive={activeType === 'portfolio'} onClick={() => handleTypeChange('portfolio')} />
      </div>
      <BrandBox variant='default' className='p-4 sm:p-8 md:p-10'>
        <div className='mb-6 sm:mb-8 border-b border-[#1C2A39]/10 pb-4 sm:pb-6'>
          <h2 className='text-2xl sm:text-3xl font-bold text-[#1C2A39]'>
            {activeType === 'exam' && 'تفاصيل الاختبار'}
            {activeType === 'memoir' && 'تفاصيل الملزمة'}
            {activeType === 'portfolio' && 'ملف الأعمال (Portfolio)'}
          </h2>
        </div>
        {renderSection()}
        <div className='mt-8 sm:mt-10 flex justify-stretch sm:justify-end pt-6 sm:pt-8'>
          <Button form={`${activeType}-form`} variant='website-primary' className='gap-2 rounded-xl px-6 sm:px-10 py-6 text-base sm:text-lg w-full sm:w-auto justify-center' type='submit' disabled={isSubmitting}>
            {isSubmitting ? <Spinner size='sm' /> : <IconUpload size={22} />}
            {isSubmitting ? 'جارٍ الرفع...' : 'رفع المحتوى'}
          </Button>
        </div>
      </BrandBox>
      <BrandLoader visible={isSubmitting} label={loaderLabels[activeType].label} description={loaderLabels[activeType].description} />
    </div>
  );
}

export default function UploadPage() {
  return (
    <Suspense
      fallback={
        <div className='custom-container space-y-10 py-10'>
          <div className='h-75 w-full animate-pulse rounded-3xl brand-skeleton' />
          <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
            {Array.from({length: 3}).map((_, index) => (
              <div key={index} className='h-28 animate-pulse rounded-3xl brand-skeleton' />
            ))}
          </div>
          <div className='h-80 w-full animate-pulse rounded-3xl brand-skeleton' />
        </div>
      }
    >
      <UploadContent />
    </Suspense>
  );
}
