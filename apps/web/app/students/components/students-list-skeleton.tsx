import {Skeleton} from '@repo/ui/components/ui/skeleton';

interface StudentsSkeletonProps {
  count?: number;
}

function StudentItemSkeleton() {
  return (
    <div className='flex flex-col w-full min-h-70 p-3 rounded-3xl border'>
      {/* Image */}
      <Skeleton className='w-full h-36 rounded-xl bg-muted-foreground/20' />

      {/* Content */}
      <div className='flex-1 p-3 flex flex-col'>
        {/* Student Info */}
        <div className='flex items-start gap-3'>
          <Skeleton className='size-12 shrink-0 rounded-xl bg-muted-foreground/20' />

          <div className='flex-1 space-y-3'>
            <Skeleton className='h-7 w-3/4 bg-muted-foreground/20' />
            <Skeleton className='h-6 w-1/2 rounded-lg bg-muted-foreground/20' />
          </div>
        </div>

        {/* Bio */}
        <div className='my-4 space-y-2'>
          <Skeleton className='h-4 w-full bg-muted-foreground/20' />
          <Skeleton className='h-4 w-5/6 bg-muted-foreground/20' />
          <Skeleton className='h-4 w-2/3 bg-muted-foreground/20' />
        </div>

        {/* Technologies */}
        <div className='flex items-center gap-2 flex-wrap my-2'>
          <Skeleton className='h-9 w-24 rounded-lg bg-muted-foreground/20' />
          <Skeleton className='h-9 w-20 rounded-lg bg-muted-foreground/20' />
          <Skeleton className='h-9 w-16 rounded-lg bg-muted-foreground/20' />
        </div>

        {/* Actions */}
        <div className='flex items-center gap-2 mt-auto pt-3'>
          <Skeleton className='h-10 flex-1 rounded-xl bg-muted-foreground/20' />
          <Skeleton className='size-10 rounded-xl bg-muted-foreground/20' />
        </div>
      </div>
    </div>
  );
}

function StudentsListSkeleton({count = 8}: StudentsSkeletonProps) {
  return (
    <div className='flex-1'>
      {/* Students count */}
      <div className='mb-4'>
        <Skeleton className='h-6 w-28 bg-muted-foreground/20' />
      </div>

      {/* Students grid */}
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({length: count}).map((_, index) => (
          <StudentItemSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export default StudentsListSkeleton;
