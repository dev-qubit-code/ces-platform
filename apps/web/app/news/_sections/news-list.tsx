'use client';
import React from 'react';
import NewsItem from '../components/news-item';
import {useArticles} from '@/api/articles/api';
import NewsListSkeleton from '../components/news-list-skeleton';

const NewsList = () => {
    // TODO : Talk with Backend for make this Public api for anyone
  const {data, isLoading} = useArticles({page: 1, pageSize: 10}, {select: data => data.data});
  const listOfNews = data?.items || [];
  if (isLoading) return <NewsListSkeleton />;
  return (
    <div className='mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {listOfNews.map((news, index) => (
        <NewsItem key={index} {...news} />
      ))}
    </div>
  );
};

export default NewsList;
