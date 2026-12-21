'use client';
import NewsList from '../_sections/news-list';
import {usePageParams} from '@/hooks/use-page-params';

export default function NewsClient() {
  const {searchParams} = usePageParams();
  return <NewsList searchParams={searchParams} />;
}
