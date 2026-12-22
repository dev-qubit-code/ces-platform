import StudentsListSkeleton from './components/students-list-skeleton';
import {BannerSkeleton, Skeleton} from '@/components/skeleton';

export default function Loading() {
  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24' aria-busy='true'>
      <BannerSkeleton />
      <div className='-mx-3 my-5 flex flex-nowrap gap-2 overflow-hidden px-3 pb-2 md:mx-0 md:flex-wrap md:px-0 md:pb-0'>
        {Array.from({length: 6}).map((_, index) => (
          <Skeleton key={index} className='h-10 w-24 shrink-0 rounded-xl sm:w-28' />
        ))}
      </div>
      <StudentsListSkeleton />
    </div>
  );
}
