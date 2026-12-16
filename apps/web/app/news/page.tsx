import {Suspense} from 'react';
import BannerSection from './_sections/banner';
import NewsList from './_sections/news-list';
import NewsListSkeleton from './components/news-list-skeleton';

interface PageSearchParams {
  page?: number;
  pageSize?: number;
}

const page = async ({searchParams}: {searchParams: Promise<PageSearchParams>}) => {
  const params = await searchParams;
  return (
    <div className='custom-container'>
      <BannerSection />
      <Suspense fallback={<NewsListSkeleton />}>
        <NewsList searchParams={params} />
      </Suspense>
    </div>
  );
};

export default page;
