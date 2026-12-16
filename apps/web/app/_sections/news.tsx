import {getAllArticlesByServer} from '@/api/articles/api';
import BrandBox from '@/components/brand-box';
import {Badge} from '@repo/ui/components/ui/badge';
import {buttonVariants} from '@repo/ui/components/ui/button';
import {cn} from 'cn';
import Link from 'next/link';
import NewsItem from '../news/components/news-item';

const NewsSection = async () => {
  const response = await getAllArticlesByServer({page: 1, pageSize: 3}).catch(() => null);
  const listOfNews = response?.data.items ?? [];

  return (
    <div className='mt-20'>
      {/* Header */}
      <div className='flex flex-col sm:flex-row gap-2 sm:items-center justify-between mb-5'>
        <h2 className='text-3xl sm:text-5xl font-bold'>فعاليـــات الجمعية</h2>
        <Link href={'/news'} className={cn(buttonVariants({variant: 'link'}), 'w-fit text-[#1468AE] font-bold')}>
          كل الأخبار
        </Link>
      </div>
      {listOfNews.length === 0 ? (
        <BrandBox className='flex flex-col items-center justify-center gap-3 p-10 text-center'>
          <Badge size={'lg'} className='bg-[#FFD9C9] text-[#8A2E0C] font-bold text-md rounded-lg'>
            الأخبار
          </Badge>
          <p className='text-lg text-muted-foreground'>لا توجد أخبار منشورة حاليًا.</p>
        </BrandBox>
      ) : (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {listOfNews.map(news => (
            <NewsItem key={news.id} {...news} />
          ))}
        </div>
      )}
    </div>
  );
};

export default NewsSection;
