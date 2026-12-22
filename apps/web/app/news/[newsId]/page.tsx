import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowRight} from 'lucide-react';
import {Suspense} from 'react';
import {NewsCover} from './_sections/news-cover';
import {NewsContent} from './_sections/news-content';
import {NewsActions} from './_sections/news-actions';
import {buttonVariants} from '@repo/ui/components/ui/button';
import {cn} from 'cn';
import {getNewsStatus, formatNewsDate} from './_lib/news-utils';
import {getArticleByIdByServer} from '@/lib/api/articles/api';
import PaperBg from '@/public/home/paper.png';
import type {Metadata} from 'next';
import {SITE_NAME, absoluteUrl} from '@/lib/site';

export async function generateMetadata({params}: {params: Promise<{newsId: string}>}): Promise<Metadata> {
  const {newsId} = await params;
  try {
    const {data: article} = await getArticleByIdByServer(newsId);
    const description = article.description?.slice(0, 160) || `${article.title} - أخبار ${SITE_NAME}`;
    const url = `/news/${newsId}`;
    const images = article.thumbnailUrl ? [{url: article.thumbnailUrl, alt: article.title}] : [{url: '/opengraph-image', alt: article.title}];
    return {
      title: article.title,
      description,
      keywords: [article.title, 'أخبار جمعية هندسة الحاسوب', 'فعاليات', SITE_NAME],
      alternates: {
        canonical: url
      },
      openGraph: {
        type: 'article',
        title: article.title,
        description,
        url,
        siteName: SITE_NAME,
        publishedTime: article.date || undefined,
        images
      },
      twitter: {
        card: 'summary_large_image',
        title: article.title,
        description,
        images: article.thumbnailUrl ? [article.thumbnailUrl] : ['/opengraph-image']
      }
    };
  } catch {
    return {title: 'الخبر غير موجود'};
  }
}

async function NewsDetails({newsId}: {newsId: string}) {
  const article = await getArticleByIdByServer(newsId)
    .then(res => res.data)
    .catch(() => null);

  if (!article) {
    notFound();
  }

  const date = article.date?.slice(0, 10) || '';
  const status = getNewsStatus(date);
  const formattedDate = formatNewsDate(date);
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.description || article.title,
    image: [article.thumbnailUrl ? absoluteUrl(article.thumbnailUrl) : absoluteUrl('/opengraph-image')],
    datePublished: article.date || undefined,
    inLanguage: 'ar',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(`/news/${newsId}`)
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {'@type': 'ImageObject', url: absoluteUrl('/icon.png')}
    }
  };

  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24 mx-auto py-6 sm:py-10' dir='rtl'>
      <script type='application/ld+json' dangerouslySetInnerHTML={{__html: JSON.stringify(articleJsonLd)}} />
      <div className='mb-6'>
        <Link href='/news' className={cn(buttonVariants({variant: 'website-white'}), 'flex w-fit items-center gap-2 font-bold')}>
          <ArrowRight size={18} />
          العودة للأخبار
        </Link>
      </div>

      <NewsCover src={article.thumbnailUrl || PaperBg.src} alt={article.title} />

      <div className='grid grid-cols-1 gap-8 lg:grid-cols-3 relative'>
        <div className='lg:col-span-2'>
          <NewsContent title={article.title} description={article.description || ''} status={status} formattedDate={formattedDate} />
        </div>

        <aside className='relative'>
          <NewsActions title={article.title} description={article.description || ''} date={date} />
        </aside>
      </div>
    </div>
  );
}

export default async function NewsDetailsPage({params}: {params: Promise<{newsId: string}>}) {
  const {newsId} = await params;

  return (
    <Suspense fallback={<div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24 py-10 text-center'>جاري تحميل الخبر...</div>}>
      <NewsDetails newsId={newsId} />
    </Suspense>
  );
}
