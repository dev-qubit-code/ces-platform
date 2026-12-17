import {Suspense} from 'react';
import HeroSection from './_sections/hero';
import Marquee from './_sections/marquee';
import HomeMotion from './_components/home-motion';
import Board from './_sections/board';
import ShowcasePanel from './_sections/showcase-panel';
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
      <ShowcasePanel />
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
