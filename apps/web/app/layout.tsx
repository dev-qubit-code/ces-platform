import type {Metadata} from 'next';
import {Alexandria, IBM_Plex_Mono} from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import Header from '@/components/header';
import SmoothScroll from './_components/smooth-scroll';
import Footer from '@/components/footer';
import {cn} from '@/lib/utils';
import {Suspense} from 'react';
import ReactQueryProvider from '@/providers/react-query';
import {Toaster} from 'sonner';

const sans = Alexandria({
  variable: '--font-sans',
  subsets: ['arabic', 'latin']
});

const mono = IBM_Plex_Mono({
  variable: '--font-geist-mono',
  weight: ['400', '500'],
  subsets: ['latin']
});

export const metadata: Metadata = {
  title: {
    template: '%s | جمعية هندسة الحاسوب',
    absolute: 'جمعية هندسة الحاسوب'
  },
  description:
    'جمعية هندسة الحاسوب هي منظمة طلابية تهدف إلى تعزيز المعرفة والمهارات في مجال هندسة الحاسوب بين الطلاب. نحن نقدم مجموعة متنوعة من الأنشطة والفعاليات التي تساعد الطلاب على تطوير مهاراتهم التقنية والشخصية.',
  openGraph: {
    type: 'website',
    locale: 'ar_YE',
    siteName: 'جمعية هندسة الحاسوب',
    title: 'جمعية هندسة الحاسوب',
    description:
      'اختبارات سابقة وملازم وأعمال طلاب قسم هندسة الحاسوب في جامعة حضرموت، يراجعها فريق الجمعية قبل النشر.'
  }
};

export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    <html lang='ar' dir='rtl' className={cn('h-full', 'antialiased', sans.variable, mono.variable, 'font-sans')}>
      <body className='min-h-full flex flex-col bg-brand-paper'>
        <a href='#main' className='skip-link'>
          تجاوز إلى المحتوى
        </a>
        <SmoothScroll />
        <ReactQueryProvider>
          <Suspense fallback={<div className='h-20' />}>
            <Header />
          </Suspense>
          <main id='main' className='flex-1'>
            {children}
          </main>
          <Footer />
          <Toaster dir='rtl' position='top-center' richColors />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
