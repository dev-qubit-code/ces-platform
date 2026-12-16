import {Skeleton} from '@repo/ui/components/ui/skeleton';

interface TestsSkeletonProps {
  count?: number;
}

function TestItemSkeleton() {
  return (
    <div className='flex h-full w-full flex-col rounded-3xl border border-[#1C2A39]/5 bg-[#FBFDFF] p-3'>
      <Skeleton className='h-36 w-full rounded-xl brand-skeleton' />

      <div className='flex flex-1 flex-col p-3'>
        <Skeleton className='h-6 w-3/4 brand-skeleton' />

        <div className='mt-3 flex flex-wrap items-center gap-2'>
          <Skeleton className='h-9 w-24 rounded-lg brand-skeleton' />
          <Skeleton className='h-9 w-16 rounded-lg brand-skeleton' />
          <Skeleton className='h-9 w-20 rounded-lg brand-skeleton' />
        </div>

        <Skeleton className='mt-auto h-11 w-full rounded-xl brand-skeleton' />
      </div>
    </div>
  );
}

function TestsListSkeleton({count = 6}: TestsSkeletonProps) {
  return (
    <div className='w-full flex-1'>
      <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
        <Skeleton className='h-6 w-28 brand-skeleton' />
        <div className='flex items-center gap-3'>
          <Skeleton className='h-5 w-14 brand-skeleton' />
          <Skeleton className='h-10 w-36 rounded-xl brand-skeleton' />
        </div>
      </div>

      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({length: count}).map((_, index) => (
          <TestItemSkeleton key={index} />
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

export default TestsListSkeleton;
