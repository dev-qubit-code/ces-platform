'use client';
import {useTests} from '@/lib/api/tests/api';
import Select from '@/components/select';
import TestItem from '../_components/test-item';
import TestsListSkeleton from '../_components/test-list-skelton';
import {AppPagination} from '@/components/app-pagenation';
import {usePagination} from '@/hooks/use-pagination';
import {useEffect, useState} from 'react';
import {TEST_KIND} from '@/lib/api/tests/transform';
import {TEST_STATUS} from '@/enum/test-status.enum';

interface TestListProps {
  params: {page?: number; pageSize?: number; search?: string; testType?: string; year?: number};
  updateParams: (patch: Partial<{page?: number; pageSize?: number}>) => void;
}

const sortOptions = [
  {label: 'الأحدث', value: 'latest'},
  {label: 'الأقدم', value: 'oldest'}
];
const SORT_DIRECTION: Record<string, 'asc' | 'desc'> = {
  latest: 'desc',
  oldest: 'asc'
};
function TestList({params, updateParams}: TestListProps) {
  const [page, setPage] = useState(Number(params.page) || 1);
  const [pageSize, setPageSize] = useState(Number(params.pageSize) || 10);
  const [order, setOrder] = useState('latest');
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
  const paginationProps = usePagination({pagination: data, setPage, setPageSize});

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(Number(params.page) || 1);
  }, [params.page]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPageSize(Number(params.pageSize) || 10);
  }, [params.pageSize]);

  // keep URL in sync when pagination changes
  useEffect(() => {
    if (page !== (Number(params.page) || 1)) {
      updateParams({page, pageSize});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize]);

  if (isLoading) {
    return <TestsListSkeleton />;
  }

  return (
    <div className='flex-1 flex items-center flex-col gap-4'>
      <div className='min-h-50 w-full'>
        <div className='flex flex-wrap items-center justify-between gap-3 mb-4'>
          <span className='font-bold'>
            {data?.totalCount ?? 0} اختبار {isFetching && <span className='text-sm font-normal text-muted-foreground'>- جارٍ التحديث...</span>}
          </span>
          <Select label='الترتيب' value={order} onValueChange={value => setOrder(value)} options={sortOptions} outerClassName='w-40 gap-x-4 flex-row items-center' />
        </div>
        {tests.length === 0 ? (
          <div className='flex min-h-50 flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-brand-navy/15 bg-brand-paper p-8 text-center'>
            <p className='text-xl font-bold text-brand-navy'>لا توجد اختبارات مطابقة</p>
            <p className='text-sm text-brand-navy/60'>جرّب تغيير نوع الاختبار أو السنة أو كلمة البحث.</p>
          </div>
        ) : (
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {tests.map((test, index) => (
              <TestItem key={test.id ?? index} {...test} />
            ))}
          </div>
        )}
      </div>
      {paginationProps && <AppPagination {...paginationProps} />}
    </div>
  );
}

export default TestList;
