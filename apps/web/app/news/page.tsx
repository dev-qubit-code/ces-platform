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
    url: '/news',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'أخبار الجمعية | جمعية هندسة الحاسوب',
    description: 'فعاليات وورش ودورات وإعلانات جمعية هندسة الحاسوب.',
    images: ['/opengraph-image']
  }
};

const page = () => {
  return (
    <div className='custom-container'>
      <BannerSection />
      <Suspense fallback={<NewsListSkeleton />}>
        <NewsList />
      </Suspense>
    </div>
  );
};

export default page;
