import BannerSection from './_sections/banner';
import TestsClient from './_components/tests-client';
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
    url: '/tests',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'الاختبارات السابقة | جمعية هندسة الحاسوب',
    description: 'اختبارات سابقة لقسم هندسة الحاسوب مرتبة حسب المادة والسنة والنوع.',
    images: ['/opengraph-image']
  }
};
const page = () => {
  return (
    <div className='custom-container'>
      <BannerSection />
      <TestsClient />
    </div>
  );
};

export default page;
