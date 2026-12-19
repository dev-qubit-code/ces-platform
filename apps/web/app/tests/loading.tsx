import TestsListSkeleton from './_components/test-list-skelton';
import {BannerSkeleton, FilterPanelSkeleton} from '@/components/skeleton';

export default function Loading() {
  return (
    <div className='custom-container' aria-busy='true'>
      <BannerSkeleton search />
      <div className='mt-10 flex flex-col gap-10 lg:flex-row lg:items-start'>
        <FilterPanelSkeleton rows={1} />
        <TestsListSkeleton />
      </div>
    </div>
  );
}
