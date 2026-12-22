'use client';

import BrandBox from '@/components/brand-box';
import {cn} from 'cn';
import Image from 'next/image';
import PdfIcon from '@/public/pdf-icon.png';
import PaperBg from '@/public/home/paper.png';
import {Badge} from '@repo/ui/components/ui/badge';
import {IconEye} from '@tabler/icons-react';
import {Button} from '@repo/ui/components/ui/button';
import {getFileThumbUrl, getFileViewUrl} from '@/lib/file-view';
import {useState} from 'react';

export type TMemories = {
  id: string;
  name: string;
  lectureName?: string;
  courseName?: string;
  date?: string;
  fileUrl?: string;
};
interface FileCardProps {
  memory: TMemories;
  className?: string;
}

const FileCard = ({memory, className}: FileCardProps) => {
  const {name, lectureName, courseName, date, fileUrl} = memory;
  const viewUrl = getFileViewUrl(fileUrl);
  const thumbUrl = getFileThumbUrl(fileUrl);
  const [imageFailed, setImageFailed] = useState(false);
  const showThumb = Boolean(thumbUrl) && !imageFailed;
  return (
    <BrandBox variant='default' className={cn('flex h-full w-full flex-col gap-3 sm:gap-4 rounded-2xl p-3 sm:p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md', className)}>
      {/* preview of the memoir file itself */}
      <div className='relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/70 bg-gradient-to-br from-brand-paper via-brand-mist to-[#DCEAF5] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]'>
        <div className='brand-dots pointer-events-none absolute inset-0 opacity-40' />
        {showThumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbUrl}
            alt={name}
            loading='lazy'
            referrerPolicy='no-referrer'
            onError={() => setImageFailed(true)}
            className='relative h-full w-full object-cover'
          />
        ) : (
          <Image src={PaperBg} alt='' className='relative h-full w-full object-contain p-2 drop-shadow-md' />
        )}
      </div>

      <div className='flex w-full items-center gap-3 sm:gap-4'>
        {/* PDF icon */}
        <div className='flex size-12 sm:size-14 shrink-0 items-center justify-center rounded-xl bg-brand-mist'>
          <Image src={PdfIcon} alt='PDF' width={40} height={40} className='size-9 sm:size-10 object-contain' />
        </div>

        {/* File information */}
        <div className='flex min-w-0 flex-1 flex-col items-start gap-2'>
          <h3 title={name} className='line-clamp-2 w-full text-right text-base sm:text-lg leading-7 font-extrabold text-brand-navy'>
            {name}
          </h3>

          <div className='flex max-w-full flex-wrap items-center gap-1.5 sm:gap-2'>
            {lectureName && (
              <Badge size={'lg'} className='bg-brand-paper p-2 text-xs sm:text-sm font-bold text-text-primary'>
                {lectureName}
              </Badge>
            )}

            {courseName && (
              <Badge size={'lg'} variant={'destructive-light'} className='p-2 text-xs sm:text-sm font-bold text-brand-navy'>
                {courseName}
              </Badge>
            )}

            {date && (
              <Badge size={'lg'} className='bg-brand-mist p-2 text-xs sm:text-sm font-bold text-brand-navy/70'>
                {date.slice(0, 10)}
              </Badge>
            )}
          </div>
        </div>
      </div>

      {viewUrl ? (
        <a href={viewUrl} target='_blank' rel='noopener noreferrer' className='block'>
          <Button variant='website-primary' className='w-full rounded-xl gap-2'>
            <IconEye size={18} />
            عرض الملزمة
          </Button>
        </a>
      ) : (
        <p className='rounded-xl bg-brand-mist py-2 text-center text-xs font-bold text-brand-navy/50'>الملف غير متاح حاليًا</p>
      )}
    </BrandBox>
  );
};

export default FileCard;
