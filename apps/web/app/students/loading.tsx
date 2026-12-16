import StudentsListSkeleton from './components/students-list-skeleton';
import {Skeleton} from '@repo/ui/components/ui/skeleton';

export default function Loading() {
  return (
    <div className='custom-container' aria-busy='true'>
      <Skeleton className='min-h-100 w-full rounded-[40px] brand-skeleton' />
      <div className='-mx-3 my-5 flex flex-nowrap gap-2 overflow-hidden px-3 pb-2 md:mx-0 md:flex-wrap md:px-0 md:pb-0'>
        {Array.from({length: 6}).map((_, index) => (
          <Skeleton key={index} className='h-10 w-24 sm:w-28 shrink-0 rounded-xl brand-skeleton' />
        ))}
      </div>
      <StudentsListSkeleton />
    </div>
  );
}
