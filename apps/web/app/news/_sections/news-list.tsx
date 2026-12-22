'use client';
import React, {useEffect, useState} from 'react';
import NewsItem from '../components/news-item';
import {useArticles} from '@/lib/api/articles/api';
import NewsListSkeleton from '../components/news-list-skeleton';
import {AppPagination} from '@/components/app-pagenation';
import {usePagination} from '@/hooks/use-pagination';

interface NewsListProps {
  searchParams: URLSearchParams;
}

const NewsList = ({searchParams: sp}: NewsListProps) => {
  const pageParam = sp.get('page');
  const pageSizeParam = sp.get('pageSize');
  const page = Number(pageParam && Number.isFinite(Number(pageParam)) ? pageParam : 1) || 1;
  const pageSize = Number(pageSizeParam && Number.isFinite(Number(pageSizeParam)) ? pageSizeParam : 9) || 9;
  const [currentPage, setCurrentPage] = useState(page);
  const [currentPageSize, setCurrentPageSize] = useState(pageSize);
  const {data, isLoading, isError} = useArticles({page: currentPage, pageSize: currentPageSize}, {select: data => data.data, placeholderData: prev => prev});
  const listOfNews = data?.items || [];
  const pagination = usePagination({pagination: data, setPage: setCurrentPage, setPageSize: setCurrentPageSize});

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentPage(page);
  }, [page]);

  if (isLoading) return <NewsListSkeleton />;

  if (isError) {
    return (
      <div className='mt-10 flex min-h-50 flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-brand-navy/15 bg-brand-paper p-8 text-center'>
        <p className='text-xl font-bold text-brand-navy'>تعذّر تحميل الأخبار</p>
        <p className='text-sm text-brand-navy/60'>حاول تحديث الصفحة بعد قليل.</p>
      </div>
    );
  }

  if (listOfNews.length === 0) {
    return (
      <div className='mt-10 flex min-h-50 flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-brand-navy/15 bg-brand-paper p-8 text-center'>
        <p className='text-xl font-bold text-brand-navy'>لا توجد أخبار منشورة حاليًا</p>
        <p className='text-sm text-brand-navy/60'>تابعنا قريبًا لمعرفة آخر فعاليات الجمعية.</p>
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
