'use client';
import React, {useEffect, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import NewsItem from '../components/news-item';
import {useArticles} from '@/lib/api/articles/api';
import NewsListSkeleton from '../components/news-list-skeleton';
import {AppPagination} from '@/components/app-pagenation';
import {usePagination} from '@/hooks/use-pagination';

interface NewsListProps {
  searchParams?: {page?: number; pageSize?: number};
}

const NewsList = () => {
  const sp = useSearchParams();
  const searchParams = {page: sp.get('page') ? Number(sp.get('page')) : undefined, pageSize: sp.get('pageSize') ? Number(sp.get('pageSize')) : undefined};
  const [page, setPage] = useState(Number(searchParams?.page) || 1);
  const [pageSize, setPageSize] = useState(Number(searchParams?.pageSize) || 9);
  const {data, isLoading, isError} = useArticles({page, pageSize}, {select: data => data.data, placeholderData: prev => prev});
  const listOfNews = data?.items || [];
  const pagination = usePagination({pagination: data, setPage, setPageSize});

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(Number(searchParams?.page) || 1);
  }, [searchParams?.page]);

  if (isLoading) return <NewsListSkeleton />;

  if (isError) {
    return (
      <div className='mt-10 flex min-h-50 flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-[#1C2A39]/15 bg-[#EDF5FB] p-8 text-center'>
        <p className='text-xl font-bold text-[#1C2A39]'>تعذّر تحميل الأخبار</p>
        <p className='text-sm text-[#1C2A39]/60'>حاول تحديث الصفحة بعد قليل.</p>
      </div>
    );
  }

  if (listOfNews.length === 0) {
    return (
      <div className='mt-10 flex min-h-50 flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-[#1C2A39]/15 bg-[#EDF5FB] p-8 text-center'>
        <p className='text-xl font-bold text-[#1C2A39]'>لا توجد أخبار منشورة حاليًا</p>
        <p className='text-sm text-[#1C2A39]/60'>تابعنا قريبًا لمعرفة آخر فعاليات الجمعية.</p>
      </div>
    );
  }

  return (
    <div className='mt-10 flex flex-col gap-6'>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {listOfNews.map(news => (
          <NewsItem key={news.id} {...news} />
        ))}
      </div>
      {pagination && <AppPagination {...pagination} />}
    </div>
  );
};

export default NewsList;
