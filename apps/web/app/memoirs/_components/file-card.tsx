'use client';

import BrandBox from '@/components/brand-box';
import {cn} from 'cn';
import Image from 'next/image';
import PdfIcon from '@/public/pdf-icon.png';
import {Badge} from '@repo/ui/components/ui/badge';
import {IconEye} from '@tabler/icons-react';
import {Button} from '@repo/ui/components/ui/button';
import {getFileViewUrl} from '@/lib/file-view';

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
  return (
    <BrandBox variant='default' className={cn('flex h-full w-full flex-col gap-3 sm:gap-4 rounded-2xl p-3 sm:p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md', className)}>
      <div className='flex w-full items-center gap-3 sm:gap-4'>
        {/* PDF icon */}
        <div className='flex size-12 sm:size-14 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FA]'>
          <Image src={PdfIcon} alt='PDF' width={40} height={40} className='size-9 sm:size-10 object-contain' />
        </div>

        {/* File information */}
        <div className='flex min-w-0 flex-1 flex-col items-start gap-2'>
          <h3 title={name} className='line-clamp-2 w-full text-right text-base sm:text-lg leading-7 font-extrabold text-[#1C2A39]'>
            {name}
          </h3>

          <div className='flex max-w-full flex-wrap items-center gap-1.5 sm:gap-2'>
            {lectureName && (
              <Badge size={'lg'} className='bg-[#EDF5FB] p-2 text-xs sm:text-sm font-bold text-text-primary'>
                {lectureName}
              </Badge>
            )}

            {courseName && (
              <Badge size={'lg'} variant={'destructive-light'} className='p-2 text-xs sm:text-sm font-bold text-[#1C2A39]'>
                {courseName}
              </Badge>
            )}

            {date && (
              <Badge size={'lg'} className='bg-[#EEF5FA] p-2 text-xs sm:text-sm font-bold text-[#1C2A39]/70'>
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
        <p className='rounded-xl bg-[#EEF5FA] py-2 text-center text-xs font-bold text-[#1C2A39]/50'>الملف غير متاح حاليًا</p>
      )}
    </BrandBox>
  );
};

export default FileCard;
