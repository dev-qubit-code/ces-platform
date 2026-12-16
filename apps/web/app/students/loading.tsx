import StudentsListSkeleton from './components/students-list-skeleton';
import {Skeleton} from '@repo/ui/components/ui/skeleton';

export default function Loading() {
  return (
    <div className='custom-container' aria-busy='true'>
      <Skeleton className='min-h-100 w-full rounded-[40px] brand-skeleton' />
      <div className='my-5 flex flex-wrap gap-2'>
        {Array.from({length: 6}).map((_, index) => (
          <Skeleton key={index} className='h-10 w-24 sm:w-28 rounded-xl brand-skeleton' />
        ))}
      </div>
      <StudentsListSkeleton />
    </div>
  );
}
