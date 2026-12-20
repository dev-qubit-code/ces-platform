import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'ارفع محتوى',
  description: 'ارفع اختباراً سابقاً أو ملزمة أو ملف مشروع طالب في منصة جمعية هندسة الحاسوب. بدون تسجيل دخول، ويراجع فريق الجمعية الملف قبل النشر.',
  keywords: ['رفع اختبار', 'رفع ملزمة', 'رفع ملفات أعمال الطلاب', 'جمعية هندسة الحاسوب'],
  alternates: {
    canonical: '/upload'
  },
  openGraph: {
    title: 'ارفع اختباراً أو ملزمة | جمعية هندسة الحاسوب',
    description: 'شارك اختباراً أو ملزمة أو مشروع طالب مع زملائك في قسم هندسة الحاسوب.',
    url: '/upload',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ارفع اختباراً أو ملزمة | جمعية هندسة الحاسوب',
    description: 'شارك اختباراً أو ملزمة أو مشروع طالب مع زملائك في قسم هندسة الحاسوب.',
    images: ['/opengraph-image']
  }
};

export default function UploadLayout({children}: {children: React.ReactNode}) {
  return children;
}
