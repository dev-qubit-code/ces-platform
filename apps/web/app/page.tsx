import {Suspense} from 'react';
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'الرئيسية',
  description: 'منصة جمعية هندسة الحاسوب: اختبارات سابقة وملازم وملخصات وأعمال طلاب قسم هندسة الحاسوب، مع أخبار الجمعية والفعاليات. حمّل الملفات وتصفّحها مجاناً وبدون تسجيل دخول.',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'جمعية هندسة الحاسوب | اختبارات وملازم وملخصات',
    description: 'اختبارات سابقة وملازم وملخصات وأعمال طلاب قسم هندسة الحاسوب.',
    url: '/',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'جمعية هندسة الحاسوب | اختبارات وملازم وملخصات',
    description: 'اختبارات سابقة وملازم وملخصات وأعمال طلاب قسم هندسة الحاسوب.',
    images: ['/opengraph-image']
  }
};

import HeroSection from './_sections/hero';
import Marquee from './_sections/marquee';
import HomeMotion from './_components/home-motion';
import Board from './_sections/board';
import FeaturesSection from './_sections/features';
import CodeExampleSection from './_sections/code-example';
import UploadCtaSection from './_sections/upload-cta';
import AboutSection from './_sections/about';
import FaqSection from './_sections/faq';
import SupportSection from './_sections/support';
import TryBriefSection from './_sections/try-brief';
import MemorizeAndTestSkeleton from './_sections/memorize-and-test-skeleton';

export default function Home() {
  return (
    <>
      <HomeMotion />
      <HeroSection />
      <Marquee />
      <Board />
      <Suspense fallback={<MemorizeAndTestSkeleton />}>
        <FeaturesSection />
      </Suspense>
      <CodeExampleSection />
      <UploadCtaSection />
      <AboutSection />
      <FaqSection />
      <SupportSection />
      <TryBriefSection />
    </>
  );
}
