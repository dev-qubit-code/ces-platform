import BannerSection from './_sections/banner';
import Filters from './_sections/filters';
import {Suspense} from 'react';
import TestList from './_sections/test-list';
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'الاختبارات السابقة',
  description: 'اختبارات سابقة لقسم هندسة الحاسوب: نهائي، نصفي، وشهري، مرتبة حسب المادة والدكتور والسنة. تصفّح الاختبارات وحمّلها مجاناً وبدون تسجيل دخول.',
  keywords: ['اختبارات سابقة', 'اختبارات هندسة الحاسوب', 'نهائي', 'نصفي', 'شهري', 'جامعة حضرموت', 'نماذج اختبارات'],
  alternates: {
    canonical: '/tests'
  },
  openGraph: {
    title: 'الاختبارات السابقة | جمعية هندسة الحاسوب',
    description: 'اختبارات سابقة لقسم هندسة الحاسوب مرتبة حسب المادة والسنة والنوع.',
    url: '/tests'
  }
};
interface PageSearchParams {
  page?: number;
  pageSize?: number;
  search?: string;
  testType?: string;
  year?: number;
}
interface PageProps {
  searchParams: Promise<PageSearchParams>;
}
const page = async (props: PageProps) => {
  const searchParams = await props.searchParams;
  return (
    <div className='custom-container'>
      <BannerSection />
      <div className='flex flex-col lg:flex-row items-start gap-10 mt-10'>
        {/* filters */}
        <Suspense>
          <Filters />
        </Suspense>
        {/* items */}
        <TestList searchParams={searchParams} />
      </div>
    </div>
  );
};

export default page;
