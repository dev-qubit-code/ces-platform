import {PaginationSkeleton, Skeleton} from '@/components/skeleton';

interface TestsSkeletonProps {
  count?: number;
}

function TestItemSkeleton() {
  return (
    <div className='flex h-full w-full flex-col rounded-3xl border border-brand-navy/5 bg-white p-3 shadow-[var(--shadow-card)]'>
      <Skeleton className='h-36 w-full rounded-xl' />
      <div className='flex flex-1 flex-col p-3'>
        <Skeleton className='h-6 w-3/4' />
        <div className='mt-3 flex flex-wrap items-center gap-2'>
          <Skeleton className='h-8 w-24 rounded-lg' />
          <Skeleton className='h-8 w-16 rounded-lg' />
          <Skeleton className='h-8 w-20 rounded-lg' />
        </div>
        <Skeleton className='mt-auto h-10 w-full rounded-xl' />
      </div>
    </div>
  );
}

function TestsListSkeleton({count = 6}: TestsSkeletonProps) {
  return (
    <div className='w-full flex-1'>
      <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
        <Skeleton className='h-6 w-28' />
        <div className='flex items-center gap-3'>
          <Skeleton className='h-5 w-14' />
          <Skeleton className='h-10 w-36 rounded-xl' />
        </div>
      </div>

      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({length: count}).map((_, index) => (
          <TestItemSkeleton key={index} />
        ))}
      </div>

      <PaginationSkeleton />
    </div>
  );
}

export default TestsListSkeleton;
