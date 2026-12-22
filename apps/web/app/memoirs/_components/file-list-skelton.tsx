'use client';

import {PaginationSkeleton, Skeleton} from '@/components/skeleton';

interface FilesListSkeletonProps {
  count?: number;
}

function FileCardSkeleton() {
  return (
    <div className='flex h-full w-full flex-col gap-3 rounded-2xl border border-brand-navy/5 bg-white p-3 shadow-[var(--shadow-card)] sm:gap-4 sm:p-4'>
      <div className='flex w-full items-center gap-3 sm:gap-4'>
        <Skeleton className='size-12 shrink-0 rounded-xl sm:size-14' />
        <div className='flex min-w-0 flex-1 flex-col gap-2.5'>
          <Skeleton className='h-6 w-4/5' />
          <div className='flex flex-wrap items-center gap-2'>
            <Skeleton className='h-7 w-24 rounded-lg' />
            <Skeleton className='h-7 w-28 rounded-lg' />
          </div>
        </div>
      </div>
      <Skeleton className='h-10 w-full rounded-xl' />
    </div>
  );
}

function FilesListSkeleton({count = 6}: FilesListSkeletonProps) {
  return (
    <div className='w-full flex-1'>
      <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
        <Skeleton className='h-6 w-24' />
        <div className='flex items-center gap-3'>
          <Skeleton className='h-5 w-14' />
          <Skeleton className='h-10 w-36 rounded-xl' />
        </div>
      </div>

      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({length: count}).map((_, index) => (
          <FileCardSkeleton key={index} />
        ))}
      </div>

      <PaginationSkeleton />
    </div>
  );
}
export default FilesListSkeleton;
