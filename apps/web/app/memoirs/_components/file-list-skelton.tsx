'use client';

import {Skeleton} from '@repo/ui/components/ui/skeleton';

interface FilesListSkeletonProps {
  count?: number;
}

function FileCardSkeleton() {
  return (
    <div className='flex h-full w-full items-center gap-3 sm:gap-4 rounded-2xl border border-[#1C2A39]/5 bg-[#FBFDFF] p-3 sm:p-4'>
      <Skeleton className='size-12 sm:size-14 shrink-0 rounded-xl brand-skeleton' />

      <div className='flex min-w-0 flex-1 flex-col gap-2.5'>
        <Skeleton className='h-6 w-4/5 brand-skeleton' />
        <div className='flex flex-wrap items-center gap-2'>
          <Skeleton className='h-7 w-24 rounded-lg brand-skeleton' />
          <Skeleton className='h-7 w-28 rounded-lg brand-skeleton' />
        </div>
      </div>
    </div>
  );
}

function FilesListSkeleton({count = 9}: FilesListSkeletonProps) {
  return (
    <div className='w-full flex-1'>
      <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
        <Skeleton className='h-6 w-24 brand-skeleton' />
        <div className='flex items-center gap-3'>
          <Skeleton className='h-5 w-14 brand-skeleton' />
          <Skeleton className='h-10 w-36 rounded-xl brand-skeleton' />
        </div>
      </div>

      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({length: count}).map((_, index) => (
          <FileCardSkeleton key={index} />
        ))}
      </div>

      <div className='mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#FBFDFF] px-4 py-4'>
        <Skeleton className='h-5 w-24 brand-skeleton' />
        <div className='flex items-center gap-3'>
          <Skeleton className='h-9 w-28 rounded-xl brand-skeleton' />
          <Skeleton className='h-9 w-40 rounded-xl brand-skeleton' />
        </div>
      </div>
    </div>
  );
}
export default FilesListSkeleton;
