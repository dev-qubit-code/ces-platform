'use client';
import Select from '@/components/select';
import FileCard from '../_components/file-card';
import {useNotes} from '@/lib/api/notes/api';
import FilesListSkeleton from '../_components/file-list-skelton';
import {usePagination} from '@/hooks/use-pagination';
import {useEffect, useState} from 'react';
import {AppPagination} from '@/components/app-pagenation';

interface PageSearchParams {
  page?: number;
  pageSize?: number;
  search?: string;
  course?: string;
  lecturer?: string;
  year?: string;
}
const sortOptions = [
  {label: 'الأحدث', value: 'latest'},
  {label: 'الأقدم', value: 'oldest'}
];

interface FileListProps {
  searchParams: URLSearchParams;
}

function toPageParams(sp: URLSearchParams): PageSearchParams {
  return {
    page: sp.get('page') ? Number(sp.get('page')) : undefined,
    pageSize: sp.get('pageSize') ? Number(sp.get('pageSize')) : undefined,
    search: sp.get('search') ?? undefined,
    course: sp.get('course') ?? undefined,
    lecturer: sp.get('lecturer') ?? undefined,
    year: sp.get('year') ?? undefined
  };
}

function FileList({searchParams: sp}: FileListProps) {
  const searchParams = toPageParams(sp);
  const [page, setPage] = useState(Number(searchParams.page) || 1);
  const [pageSize, setPageSize] = useState(Number(searchParams.pageSize) || 10);
  const [order, setOrder] = useState('latest');

  const courseName = searchParams.course && searchParams.course !== 'all' ? searchParams.course : undefined;
  const teacherName = searchParams.lecturer && searchParams.lecturer !== 'all' ? searchParams.lecturer : undefined;
  const year = searchParams.year && searchParams.year !== 'all' ? Number(searchParams.year) : undefined;

  const {data, isLoading, isFetching} = useNotes(
    {
      page,
      pageSize,
      search: searchParams.search || '',
      CourseName: courseName,
      TeacherName: teacherName,
      Year: Number.isNaN(year) ? undefined : year,
      SortColumn: 'Date',
      SortDirection: order === 'latest' ? 'desc' : 'asc'
    },
    {select: data => data.data, placeholderData: prev => prev}
  );
  const listOfFiles = data?.items || [];
  const pagination = usePagination({
    pagination: data,
    setPage,
    setPageSize
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(Number(searchParams.page) || 1);
  }, [searchParams.page]);

  if (isLoading) return <FilesListSkeleton />;

  return (
    <div className='flex-1 flex items-center flex-col gap-4'>
      <div className='min-h-50 w-full'>
        {/* item number and Sort */}
        <div className='flex flex-wrap items-center justify-between gap-3 mb-4'>
          <span className='font-bold'>
            {data?.totalCount ?? 0} ملزمة {isFetching && <span className='text-sm font-normal text-muted-foreground'>- جارٍ التحديث...</span>}
          </span>
          <Select label='الترتيب' options={sortOptions} value={order} onValueChange={value => setOrder(value)} outerClassName='w-40 gap-x-4 flex-row items-center' />
        </div>
        {listOfFiles.length === 0 ? (
          <div className='flex min-h-50 flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-brand-navy/15 bg-brand-paper p-8 text-center'>
            <p className='text-xl font-bold text-brand-navy'>لا توجد ملازم أو ملخصات مطابقة</p>
            <p className='text-sm text-brand-navy/60'>جرّب تغيير المادة أو الدكتور أو السنة.</p>
          </div>
        ) : (
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {listOfFiles.map(file => (
              <FileCard key={file.id} memory={file} />
            ))}
          </div>
        )}
      </div>
      {/* Pagination */}
      {pagination && <AppPagination {...pagination} />}
    </div>
  );
}

export default FileList;
