'use client';
import Filters from '../_sections/filters';
import FileList from '../_sections/file-list';
import {usePageParams} from '@/hooks/use-page-params';

export default function MemoirsClient() {
  const {searchParams, update} = usePageParams();
  return (
    <div className='flex flex-col lg:flex-row items-start gap-10 my-10'>
      <Filters searchParams={searchParams} update={update} />
      <FileList searchParams={searchParams} />
    </div>
  );
}
