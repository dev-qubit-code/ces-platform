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
import {getArticleByIdByServer} from '@/api/articles/api';
import PaperBg from '@/public/home/paper.png';

export async function generateMetadata({params}: {params: Promise<{newsId: string}>}) {
  const {newsId} = await params;
  try {
    const {data: article} = await getArticleByIdByServer(newsId);
    return {
      title: article.title,
      description: article.description?.slice(0, 160) || ''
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

  return (
    <div className='custom-container mx-auto py-6 sm:py-10' dir='rtl'>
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
    <Suspense fallback={<div className='custom-container py-10 text-center'>جاري تحميل الخبر...</div>}>
      <NewsDetails newsId={newsId} />
    </Suspense>
  );
}
