'use client';
import {useTests} from '@/lib/api/tests/api';
import Select from '@/components/select';
import TestItem from '../_components/test-item';
import TestsListSkeleton from '../_components/test-list-skelton';
import {AppPagination} from '@/components/app-pagenation';
import {usePagination} from '@/hooks/use-pagination';
import {useEffect, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {TEST_KIND} from '@/lib/api/tests/transform';
import {TEST_STATUS} from '@/enum/test-status.enum';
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
  {label: 'الأقدم', value: 'oldest'}
];
const SORT_DIRECTION: Record<string, 'asc' | 'desc'> = {
  latest: 'desc',
  oldest: 'asc'
};
function TestList() {
  const sp = useSearchParams();
  const searchParams: SearchParams = {
    page: sp.get('page') ? Number(sp.get('page')) : undefined,
    pageSize: sp.get('pageSize') ? Number(sp.get('pageSize')) : undefined,
    search: sp.get('search') ?? undefined,
    testType: sp.get('testType') ?? undefined,
    year: sp.get('year') ? Number(sp.get('year')) : undefined
  };
  const [page, setPage] = useState(Number(searchParams.page) || 1);
  const [pageSize, setPageSize] = useState(Number(searchParams.pageSize) || 10);
  const [order, setOrder] = useState('latest');
  const params = searchParams;
  const testKind = params.testType && params.testType !== 'all' ? TEST_KIND[params.testType as keyof typeof TEST_KIND] : undefined;
  const SortDirection = SORT_DIRECTION[order];
  const {data, isLoading, isFetching} = useTests(
    {
      page,
      pageSize,
      search: params.search?.trim(),
      Status: TEST_STATUS.approved,
      TestKind: testKind,
      Year: params.year,
      SortColumn: 'Date',
      SortDirection
    },
    {select: response => response.data, placeholderData: prev => prev}
  );
  const tests = data?.items || [];
  const paginationProps = usePagination({
    pagination: data,
    setPage,
    setPageSize
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(Number(params.page) || 1);
  }, [params.page]);


  if (isLoading) {
    return <TestsListSkeleton />;
  }

  return (
    <div className='flex-1 flex items-center flex-col gap-4'>
      <div className='min-h-50 w-full'>
        {/* item number and Sort */}
        <div className='flex flex-wrap items-center justify-between gap-3 mb-4'>
          <span className='font-bold'>
            {data?.totalCount ?? 0} اختبار {isFetching && <span className='text-sm font-normal text-muted-foreground'>- جارٍ التحديث...</span>}
          </span>
          <Select label='الترتيب' value={order} onValueChange={value => setOrder(value)} options={sortOptions} outerClassName='w-40 gap-x-4 flex-row items-center' />
        </div>
        {tests.length === 0 ? (
          <div className='flex min-h-50 flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-[#1C2A39]/15 bg-[#EDF5FB] p-8 text-center'>
            <p className='text-xl font-bold text-[#1C2A39]'>لا توجد اختبارات مطابقة</p>
            <p className='text-sm text-[#1C2A39]/60'>جرّب تغيير نوع الاختبار أو السنة أو كلمة البحث.</p>
          </div>
        ) : (
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {tests.map((test, index) => (
              <TestItem key={test.id ?? index} {...test} />
            ))}
          </div>
        )}
      </div>
      {/* Pagination */}
      {paginationProps && <AppPagination {...paginationProps} />}
    </div>
  );
}

export default TestList;
