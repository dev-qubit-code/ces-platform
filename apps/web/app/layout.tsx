import type {Metadata, Viewport} from 'next';
import {Alexandria, IBM_Plex_Mono} from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import Header from '@/components/header';
import SeasonalThemeProvider from '@/components/seasonal-theme-provider';
import SeasonalOverlay from '@/components/seasonal-overlay';
import SmoothScroll from './_components/smooth-scroll';
import Footer from '@/components/footer';
import {cn} from '@/lib/utils';

import ReactQueryProvider from '@/providers/react-query';
import {Toaster} from 'sonner';
import {DEFAULT_OG_IMAGE, SITE_DESCRIPTION, SITE_KEYWORDS, SITE_LOCALE, SITE_NAME, SITE_SHORT_NAME, SITE_URL} from '@/lib/site';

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
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | اختبارات وملازم هندسة الحاسوب`,
    template: `%s | ${SITE_NAME}`
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_SHORT_NAME,
  authors: [{name: SITE_NAME, url: SITE_URL}],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'education',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    locale: SITE_LOCALE,
    url: '/',
    siteName: SITE_NAME,
    title: `${SITE_NAME} | اختبارات وملازم هندسة الحاسوب`,
    description: SITE_DESCRIPTION,
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | اختبارات وملازم هندسة الحاسوب`,
    description: SITE_DESCRIPTION,
    images: ['/opengraph-image']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [{url: '/icon.png', type: 'image/png', sizes: '96x96'}],
    apple: [{url: '/apple-icon.png', type: 'image/png', sizes: '96x96'}],
    shortcut: ['/icon.png']
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false
  }
};

export const viewport: Viewport = {
  themeColor: [
    {media: '(prefers-color-scheme: light)', color: '#EEF5FA'},
    {media: '(prefers-color-scheme: dark)', color: '#1C2A39'}
  ],
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: 'Computer Engineering Society',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon.png`,
        width: 96,
        height: 96
      },
      description: SITE_DESCRIPTION,
      areaServed: 'YE',
      knowsLanguage: 'ar'
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: SITE_SHORT_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: 'ar',
      publisher: {'@id': `${SITE_URL}/#organization`},
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_URL}/tests?search={search_term_string}`
        },
        'query-input': 'required name=search_term_string'
      }
    }
  ]
};

export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    <html lang='ar' dir='rtl' className={cn('h-full', 'antialiased', sans.variable, mono.variable, 'font-sans')}>
      <body className='min-h-full flex flex-col bg-brand-paper'>
        <script type='application/ld+json' dangerouslySetInnerHTML={{__html: JSON.stringify(organizationJsonLd)}} />
        <a href='#main' className='fixed start-2 top-2 z-[100] -translate-y-[200%] rounded-[10px] bg-white px-4 py-2.5 text-sm font-semibold text-brand-navy shadow-lift transition-transform duration-150 ease-out-quart focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-brand-blue'>
          تجاوز إلى المحتوى
        </a>
        <SmoothScroll />
        <SeasonalThemeProvider />
        <ReactQueryProvider>
          <Header />
          <SeasonalOverlay />
          <main id='main' className='relative z-10 flex-1'>
            {children}
          </main>
          <Footer />
          <Toaster dir='rtl' position='top-center' richColors />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
