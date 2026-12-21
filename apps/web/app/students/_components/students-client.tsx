'use client';
import Filters from '../_sections/filters';
import StudentsList from '../_sections/students-list';
import {usePageParams} from '@/hooks/use-page-params';

export default function StudentsClient() {
  const {searchParams, update} = usePageParams();
  return (
    <div>
      <Filters searchParams={searchParams} update={update} />
      <StudentsList searchParams={searchParams} />
    </div>
  );
}
