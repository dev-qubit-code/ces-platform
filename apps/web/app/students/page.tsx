import BannerSection from './_sections/banner';
import StudentsClient from './_components/students-client';
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'دليل الطلاب وأعمالهم',
  description: 'تصفّح مشاريع وأعمال طلاب قسم هندسة الحاسوب: تطبيقات ومواقع وألعاب وأنظمة، مع التقنيات المستخدمة وروابط التواصل مع أصحابها.',
  keywords: ['أعمال الطلاب', 'مشاريع طلابية', 'مشاريع هندسة الحاسوب', 'معرض مشاريع', 'جامعة حضرموت'],
  alternates: {
    canonical: '/students'
  },
  openGraph: {
    title: 'دليل الطلاب وأعمالهم | جمعية هندسة الحاسوب',
    description: 'مشاريع وأعمال طلاب قسم هندسة الحاسوب والتقنيات المستخدمة فيها.',
    url: '/students',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'دليل الطلاب وأعمالهم | جمعية هندسة الحاسوب',
    description: 'مشاريع وأعمال طلاب قسم هندسة الحاسوب والتقنيات المستخدمة فيها.',
    images: ['/opengraph-image']
  }
};

const page = () => {
  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24'>
      <BannerSection />
      <StudentsClient />
    </div>
  );
};

export default page;
