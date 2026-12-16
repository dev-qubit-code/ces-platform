import {Skeleton} from '@repo/ui/components/ui/skeleton';

interface StudentsSkeletonProps {
  count?: number;
}

function StudentItemSkeleton() {
  return (
    <div className='flex h-full w-full flex-col rounded-3xl border border-[#1C2A39]/5 bg-[#FBFDFF] p-3'>
      <Skeleton className='h-36 w-full rounded-xl brand-skeleton' />

      <div className='flex flex-1 flex-col p-3'>
        <div className='flex items-start gap-3'>
          <Skeleton className='size-12 shrink-0 rounded-xl brand-skeleton' />
          <div className='flex-1 space-y-2'>
            <Skeleton className='h-6 w-2/3 brand-skeleton' />
            <Skeleton className='h-7 w-24 rounded-lg brand-skeleton' />
          </div>
        </div>

        <div className='my-3 space-y-2'>
          <Skeleton className='h-4 w-full brand-skeleton' />
          <Skeleton className='h-4 w-full brand-skeleton' />
          <Skeleton className='h-4 w-3/4 brand-skeleton' />
        </div>

        <div className='mb-3 flex flex-wrap gap-2'>
          <Skeleton className='h-8 w-20 rounded-lg brand-skeleton' />
          <Skeleton className='h-8 w-24 rounded-lg brand-skeleton' />
          <Skeleton className='h-8 w-16 rounded-lg brand-skeleton' />
        </div>

        <Skeleton className='mt-auto h-11 w-full rounded-xl brand-skeleton' />
      </div>
    </div>
  );
}

function StudentsListSkeleton({count = 6}: StudentsSkeletonProps) {
  return (
    <div className='w-full flex-1'>
      <Skeleton className='h-5 w-20 brand-skeleton' />
      <div className='mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({length: count}).map((_, index) => (
          <StudentItemSkeleton key={index} />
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

export default StudentsListSkeleton;
