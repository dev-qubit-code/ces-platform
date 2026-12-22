'use client';
import React, {useEffect, useState} from 'react';
import StudentItem from '../components/student-item';
import {useStudentInfos} from '@/lib/api/student-infos';
import {AppPagination} from '@/components/app-pagenation';
import StudentsListSkeleton from '../components/students-list-skeleton';
import {usePagination} from '@/hooks/use-pagination';

interface searchParams {
  page?: number;
  pageSize?: number;
  search?: string;
  filter?: string;
}

interface StudentsListProps {
  searchParams: URLSearchParams;
}

const StudentsList = ({searchParams: sp}: StudentsListProps) => {
  const pageParam = sp.get('page');
  const pageSizeParam = sp.get('pageSize');
  const searchParams: searchParams = {
    page: pageParam && Number.isFinite(Number(pageParam)) ? Number(pageParam) : undefined,
    pageSize: pageSizeParam && Number.isFinite(Number(pageSizeParam)) ? Number(pageSizeParam) : undefined,
    search: sp.get('search') ?? undefined,
    filter: sp.get('filter') ?? undefined
  };
  const [page, setPage] = useState(Number(searchParams.page) || 1);
  const [pageSize, setPageSize] = useState(Number(searchParams.pageSize) || 10);
  const skillName = searchParams.filter && searchParams.filter !== 'all' ? searchParams.filter : undefined;
  const {data, isLoading} = useStudentInfos({page, pageSize, search: searchParams.search, SkillName: skillName}, {select: data => data.data});
  const listOfStudents = data?.items || [];
  const pagination = usePagination({
    pagination: data,
    setPage,
    setPageSize
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(Number(searchParams.page) || 1);
  }, [searchParams.page]);

  if (isLoading) return <StudentsListSkeleton />;
  return (
    <div className='flex-1 flex items-center flex-col gap-4'>
      <div className='min-h-50 w-full'>
        <span className='font-bold'>{data?.totalCount} طالب</span>
        {listOfStudents.length === 0 ? (
          <div className='mt-4 flex min-h-50 flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-brand-navy/15 bg-brand-paper p-8 text-center'>
            <p className='text-xl font-bold text-brand-navy'>لا يوجد طلاب مطابقون</p>
            <p className='text-sm text-brand-navy/60'>جرّب تغيير التقنية أو كلمة البحث.</p>
          </div>
        ) : (
          <div className='mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {listOfStudents.map(student => (
              <StudentItem key={student.id} {...student} />
            ))}
          </div>
        )}
      </div>
      {pagination && <AppPagination {...pagination} />}
    </div>
  );
};

export default StudentsList;
