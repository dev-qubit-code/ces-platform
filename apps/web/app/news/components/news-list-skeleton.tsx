import {Skeleton} from '@repo/ui/components/ui/skeleton';

interface NewsSkeletonProps {
  count?: number;
}

function NewsItemSkeleton() {
  return (
    <div className='w-full rounded-3xl border p-3'>
      {/* Image */}
      <Skeleton className='h-36 w-full rounded-xl bg-muted-foreground/20' />

      {/* Content */}
      <div className='p-3'>
        {/* Title */}
        <Skeleton className='mb-3 h-7 w-4/5 bg-muted-foreground/20' />

        {/* Description */}
        <div className='space-y-2'>
          <Skeleton className='h-4 w-full bg-muted-foreground/20' />
          <Skeleton className='h-4 w-full bg-muted-foreground/20' />
          <Skeleton className='h-4 w-3/4 bg-muted-foreground/20' />
        </div>

        {/* Status and Date */}
        <div className='mt-3 flex items-center gap-2'>
          <Skeleton className='h-10 w-20 rounded-lg bg-muted-foreground/20' />
          <Skeleton className='h-10 w-24 rounded-lg bg-muted-foreground/20' />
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
