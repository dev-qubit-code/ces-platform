import {DataTable} from '@/components/app-table';
import {Input} from '@/components/ui/input';
import {useHeader} from '@/store/header-store';
import {usePagination} from '@/hooks/use-pagination';
import {useDebounce} from '@/hooks/use-debounce';
import {useEffect, useState} from 'react';
import {LogsBreadcrumb, logsColumn} from './helper';
import {useLogs} from '@/api/logs/api';
const Logs = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const searchDebounce = useDebounce(search);
  const setBreadcrumb = useHeader(state => state.setBreadcrumb);
  const {data: response, isLoading} = useLogs(
    {page, pageSize, search: searchDebounce},
    {
      select: res => res.data,
      placeholderData: preData => preData
    }
  );
  const data = response?.items || [];
  const paginationProps = usePagination({
    pagination: response,
    setPage,
    setPageSize
  });
  setBreadcrumb(LogsBreadcrumb);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(1);
  }, [searchDebounce]);

  return (
    <div className='flex w-full min-w-0 max-w-full flex-col gap-4'>
      <div className='flex flex-col gap-2'>
        <h2 className='text-2xl font-bold tracking-tight sm:text-3xl'>سجلات النظام</h2>
        <p className='text-muted-foreground'>متابعه ماتم عمله في النظام ومعرفة من نفذ العمليه وتاريخ تنفيذها.</p>
      </div>
      <div className='w-full min-w-0'>
        <DataTable columns={logsColumn} data={data} isLoading={isLoading} paginationProps={paginationProps} SearchElement={<Input value={search} onChange={event => setSearch(event.target.value)} placeholder='ابحث في السجلات...' className='w-full max-w-sm' />} />
      </div>
    </div>
  );
};

export default Logs;
