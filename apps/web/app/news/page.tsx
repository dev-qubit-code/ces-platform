import BannerSection from './_sections/banner';
import NewsClient from './_components/news-client';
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
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24'>
      <BannerSection />
      <NewsClient />
    </div>
  );
};

export default page;
