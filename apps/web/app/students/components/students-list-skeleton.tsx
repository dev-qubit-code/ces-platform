import {PaginationSkeleton, Skeleton} from '@/components/skeleton';

interface StudentsSkeletonProps {
  count?: number;
}

function StudentItemSkeleton() {
  return (
    <div className='flex h-full w-full flex-col rounded-3xl border border-brand-navy/5 bg-white p-3 shadow-[var(--shadow-card)]'>
      <Skeleton className='h-36 w-full rounded-xl' />
      <div className='flex flex-1 flex-col p-3'>
        <div className='flex items-start gap-3'>
          <Skeleton className='size-12 shrink-0 rounded-xl' />
          <div className='flex-1 space-y-2'>
            <Skeleton className='h-6 w-2/3' />
            <Skeleton className='h-7 w-24 rounded-lg' />
          </div>
        </div>
        <div className='my-3 space-y-2'>
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-3/4' />
        </div>
        <div className='mb-3 flex flex-wrap gap-2'>
          <Skeleton className='h-8 w-20 rounded-lg' />
          <Skeleton className='h-8 w-24 rounded-lg' />
          <Skeleton className='h-8 w-16 rounded-lg' />
        </div>
        <Skeleton className='mt-auto h-10 w-full rounded-xl' />
      </div>
    </div>
  );
}

function StudentsListSkeleton({count = 6}: StudentsSkeletonProps) {
  return (
    <div className='w-full flex-1'>
      <Skeleton className='h-5 w-20' />
      <div className='mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({length: count}).map((_, index) => (
          <StudentItemSkeleton key={index} />
        ))}
      </div>
      <PaginationSkeleton />
    </div>
  );
}

export default StudentsListSkeleton;
