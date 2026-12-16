import HeroSection from './_sections/hero';
import MemorizeAndTestSection from './_sections/memorize-and-test';
import UploadTestSection from './_sections/upload-test';
import NewsSection from './_sections/news';
import AboutUsSections from './_sections/about-us';
import ReportSections from './_sections/report';
import {Suspense} from 'react';
import MemorizeAndTestSkeleton from './_sections/memorize-and-test-skeleton';

export default function Home() {
  return (
    <div className='custom-container'>
      <HeroSection />
      {/* sections 2 */}
      <Suspense fallback={<MemorizeAndTestSkeleton />}>
        <MemorizeAndTestSection />
      </Suspense>
      {/* sections 3 */}
      <UploadTestSection />
      {/* sections 4 */}
              <Suspense
          fallback={
            <div className='mt-20'>
              <div className='mb-5 flex items-center justify-between'>
                <div className='h-10 w-52 rounded-xl brand-skeleton' />
                <div className='h-5 w-20 rounded-lg brand-skeleton' />
              </div>
              <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                {Array.from({length: 3}).map((_, index) => (
                  <div key={index} className='h-72 rounded-3xl brand-skeleton' />
                ))}
              </div>
            </div>
          }
        >
        <NewsSection />
      </Suspense>
      {/* sections 5 */}
      <AboutUsSections />
      {/* sections 6 */}
      <ReportSections />
    </div>
  );
}
