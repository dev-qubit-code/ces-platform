import NewsListSkeleton from './components/news-list-skeleton';
import {BannerSkeleton, PaginationSkeleton} from '@/components/skeleton';

export default function Loading() {
  return (
    <div className='custom-container' aria-busy='true'>
      <BannerSkeleton className='min-h-70' />
      <NewsListSkeleton />
      <PaginationSkeleton />
    </div>
  );
}
