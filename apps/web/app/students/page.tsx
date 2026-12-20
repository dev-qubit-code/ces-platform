import BannerSection from './_sections/banner';
import Filters from './_sections/filters';
import StudentsList from './_sections/students-list';
import {Suspense} from 'react';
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
    <div className='custom-container'>
      <BannerSection />
      <div>
        {/* Filter */}
        <Suspense>
          <Filters />
        </Suspense>
        <Suspense>
          <StudentsList />
        </Suspense>
      </div>
    </div>
  );
};

export default page;
