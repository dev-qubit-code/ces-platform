import NewsListSkeleton from './components/news-list-skeleton';
import {BannerSkeleton, PaginationSkeleton} from '@/components/skeleton';

export default function Loading() {
  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24' aria-busy='true'>
      <BannerSkeleton className='min-h-70' />
      <NewsListSkeleton />
      <PaginationSkeleton />
    </div>
  );
}
