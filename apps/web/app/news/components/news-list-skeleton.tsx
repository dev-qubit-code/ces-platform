import {Skeleton} from '@repo/ui/components/ui/skeleton';

interface NewsSkeletonProps {
  count?: number;
}

function NewsItemSkeleton() {
  return (
    <div className='flex h-full w-full flex-col rounded-3xl border border-[#1C2A39]/5 bg-[#FBFDFF] p-3'>
      <Skeleton className='h-40 w-full rounded-xl brand-skeleton' />

      <div className='flex flex-1 flex-col p-3'>
        <Skeleton className='mb-2 h-6 w-4/5 brand-skeleton' />
        <Skeleton className='mb-1 h-4 w-full brand-skeleton' />
        <Skeleton className='mb-3 h-4 w-3/4 brand-skeleton' />

        <div className='mt-auto flex items-center gap-2'>
          <Skeleton className='h-9 w-20 rounded-lg brand-skeleton' />
          <Skeleton className='h-9 w-24 rounded-lg brand-skeleton' />
        </div>
      </div>
    </div>
  );
}

function NewsListSkeleton({count = 6}: NewsSkeletonProps) {
  return (
    <div className='mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3' aria-busy='true'>
      {Array.from({length: count}).map((_, index) => (
        <NewsItemSkeleton key={index} />
      ))}
    </div>
  );
}

export default NewsListSkeleton;
