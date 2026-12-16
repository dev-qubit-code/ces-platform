import NewsListSkeleton from './components/news-list-skeleton';
import {Skeleton} from '@repo/ui/components/ui/skeleton';

export default function Loading() {
  return (
    <div className='custom-container' aria-busy='true'>
      <Skeleton className='min-h-70 w-full rounded-[48px] brand-skeleton' />
      <NewsListSkeleton />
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
