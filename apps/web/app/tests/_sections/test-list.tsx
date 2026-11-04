'use client';
import {useTests} from '@/api/tests/api';
import Select from '@/components/select';
import TestItem from '../_components/test-item';
import TestsListSkeleton from '../_components/test-list-skelton';
import {AppPagination} from '@/components/app-pagenation';
import {usePagination} from '@/hooks/use-pagination';
import {useState} from 'react';
import {TEST_KIND} from '@/api/tests/transform';
interface SearchParams {
  page?: number;
  pageSize?: number;
  search?: string;
  testType?: string;
  year?: number;
}
interface TestListProps {
  searchParams: SearchParams;
}

const sortOptions = [
  {label: 'الأحدث', value: 'latest'},
  {label: 'الأقدم', value: 'oldest'},
  {label: 'الأكثر مشاهدة', value: 'most-viewed'},
  {label: 'الأقل مشاهدة', value: 'least-viewed'}
];
const SORT_COLUMN: Record<string, string> = {
  latest: 'CreatedAt',
  oldest: 'CreatedAt',
  'most-viewed': 'ViewCount',
  'least-viewed': 'ViewCount'
};
const SORT_DIRECTION: Record<string, 'asc' | 'desc'> = {
  latest: 'desc',
  oldest: 'asc',
  'most-viewed': 'desc',
  'least-viewed': 'asc'
};
function TestList({searchParams}: TestListProps) {
  const [page, setPage] = useState(searchParams.page || 1);
  const [pageSize, setPageSize] = useState(searchParams.pageSize || 10);
  const [order, setOrder] = useState('latest');
  const params = searchParams;
  const testKind = params.testType as keyof typeof TEST_KIND;
  const SortColumn = SORT_COLUMN[order];
  const SortDirection = SORT_DIRECTION[order];
  const {data, isLoading} = useTests(
    {
      page,
      pageSize,
      search: params.search?.trim(),
      TestKind: TEST_KIND[testKind],
      Year: params.year,
      SortColumn: SortColumn,
      SortDirection: SortDirection
    },
    {select: response => response.data}
  );
  const tests = data?.items || [];
  const paginationProps = usePagination({
    pagination: data,
    setPage,
    setPageSize
  });
  if (isLoading) {
    return <TestsListSkeleton />;
  }

  return (
    <div className='flex-1 flex items-center flex-col gap-4'>
      <div className='min-h-50 w-full'>
        {/* item number and Sort */}
        <div className='flex items-center justify-between mb-4'>
          <span className='font-bold'>{data?.totalCount} اختبار</span>
          <Select label='الترتيب' value={order} onValueChange={value => setOrder(value)} options={sortOptions} outerClassName='w-40 gap-x-4 flex-row items-center' />
        </div>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {tests.map((test, index) => (
            <TestItem key={index} {...test} />
          ))}
        </div>
      </div>
      {/* Pagination */}
      <AppPagination {...paginationProps!} />
    </div>
  );
}

export default TestList;
