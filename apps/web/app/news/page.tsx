import {Suspense} from 'react';
import BannerSection from './_sections/banner';
import NewsList from './_sections/news-list';
import NewsListSkeleton from './components/news-list-skeleton';
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'أخبار الجمعية',
  description: 'آخر أخبار جمعية هندسة الحاسوب: الفعاليات والورش والدورات والإعلانات المهمة لطلاب قسم هندسة الحاسوب.',
  keywords: ['أخبار جمعية هندسة الحاسوب', 'فعاليات', 'ورش عمل', 'إعلانات طلابية', 'جامعة حضرموت'],
  alternates: {
    canonical: '/news'
  },
  openGraph: {
    title: 'أخبار الجمعية | جمعية هندسة الحاسوب',
    description: 'فعاليات وورش ودورات وإعلانات جمعية هندسة الحاسوب.',
    url: '/news'
  }
};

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
