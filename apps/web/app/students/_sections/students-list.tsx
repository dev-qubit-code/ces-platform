'use client';
import React, {useState} from 'react';
import StudentItem from '../components/student-item';
import {useStudentInfos} from '@/api/student-infos';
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
  searchParams: searchParams;
}

const StudentsList = ({searchParams}: StudentsListProps) => {
  const [page, setPage] = useState(searchParams.page || 1);
  const [pageSize, setPageSize] = useState(searchParams.pageSize || 10);
  const {data, isLoading} = useStudentInfos({page, pageSize, search: searchParams.search}, {select: data => data.data});
  const listOfStudents = data?.items || [];
  const pagination = usePagination({
    pagination: data,
    setPage,
    setPageSize
  });
  if (isLoading) return <StudentsListSkeleton />;
  return (
    <div className='flex-1 flex items-center flex-col gap-4'>
      <div className='min-h-50 w-full'>
        <span className='font-bold'>{data?.totalCount} طالب</span>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {listOfStudents.map((student, index) => (
            <StudentItem key={index} {...student} />
          ))}
        </div>
      </div>
      <AppPagination {...pagination!} />
    </div>
  );
};

export default StudentsList;
