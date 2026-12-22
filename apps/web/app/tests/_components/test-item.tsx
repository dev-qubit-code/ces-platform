'use client';

import {useState} from 'react';
import BrandBox from '@/components/brand-box';
import Image from 'next/image';
import PaperBg from '@/public/home/paper.png';
import {Badge} from '@repo/ui/components/ui/badge';
import {IconEye} from '@tabler/icons-react';
import {Button} from '@repo/ui/components/ui/button';
import {getFileThumbUrl, getFileViewUrl} from '@/lib/file-view';

export type TestType = 'monthly' | 'midterm' | 'final';

export const TEST_TYPE: Record<TestType, string> = {
  monthly: 'شهري',
  midterm: 'نصفي',
  final: 'نهائي'
} as const;

export interface TTest {
  id?: string;
  course: string;
  lecturer: string;
  type: TestType;
  date: string;
  image?: string;
  fileUrl?: string;
}

function TestItem({lecturer, course, type, date, fileUrl}: TTest) {
  const viewUrl = getFileViewUrl(fileUrl);
  const thumbUrl = getFileThumbUrl(fileUrl);
  const [imageFailed, setImageFailed] = useState(false);
  const showThumb = Boolean(thumbUrl) && !imageFailed;

  return (
    <BrandBox className='flex h-full w-full flex-col rounded-3xl p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md'>
      <div className='relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/70 bg-gradient-to-br from-brand-paper via-brand-mist to-[#DCEAF5] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]'>
        <div className='brand-dots pointer-events-none absolute inset-0 opacity-40' />
        {showThumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbUrl}
            alt={course}
            loading='lazy'
            referrerPolicy='no-referrer'
            onError={() => setImageFailed(true)}
            className='relative h-full w-full object-cover'
          />
        ) : (
          <Image src={PaperBg} alt='Paper bg' className='relative h-full w-full object-contain p-2 drop-shadow-md' />
        )}
      </div>
      <div className='flex flex-1 flex-col p-3'>
        <h4 className='line-clamp-2 text-lg sm:text-xl font-bold leading-8 text-brand-navy'>{course}</h4>
        <div className='mt-2 flex flex-wrap items-center gap-2'>
          <Badge size={'lg'} className='p-2 bg-brand-paper text-text-primary text-sm'>
            {lecturer}
          </Badge>
          <Badge size='lg' variant='success-light' className='p-2 text-sm'>
            {TEST_TYPE[type]}
          </Badge>
          <Badge size='lg' variant='success-light' className='p-2 text-sm'>
            {date.slice(0, 10)}
          </Badge>
        </div>
        <div className='mt-auto pt-4'>
          {viewUrl ? (
            <a href={viewUrl} target='_blank' rel='noopener noreferrer' className='block'>
              <Button variant='website-primary' className='w-full rounded-xl gap-2'>
                <IconEye size={18} />
                عرض الاختبار
              </Button>
            </a>
          ) : (
            <p className='rounded-xl bg-brand-mist py-2 text-center text-xs font-bold text-brand-navy/50'>الملف غير متاح حاليًا</p>
          )}
        </div>
      </div>
    </BrandBox>
  );
}

export default TestItem;
