import FilesListSkeleton from './_components/file-list-skelton';
import {Skeleton} from '@repo/ui/components/ui/skeleton';

export default function Loading() {
  return (
    <div className='custom-container' aria-busy='true'>
      <Skeleton className='min-h-80 w-full rounded-[40px] brand-skeleton' />
      <div className='my-10 flex flex-col gap-10 lg:flex-row lg:items-start'>
        <div className='-mx-3 w-[calc(100%+1.5rem)] space-y-4 rounded-none border-x-0 border-y border-[#1C2A39]/5 bg-[#FBFDFF] px-4 py-5 md:mx-0 md:w-full md:rounded-2xl md:border-x md:px-5 md:py-4 lg:max-w-80'>
          <div className='mb-4 flex items-center justify-between'>
            <Skeleton className='h-8 w-20 brand-skeleton' />
            <Skeleton className='h-5 w-16 brand-skeleton' />
          </div>
          <Skeleton className='h-13.5 w-full rounded-2xl brand-skeleton' />
          {Array.from({length: 3}).map((_, index) => (
            <div key={index} className='space-y-2'>
              <Skeleton className='h-5 w-20 brand-skeleton' />
              <Skeleton className='h-11 w-full rounded-2xl brand-skeleton' />
            </div>
          ))}
        </div>
        <FilesListSkeleton />
      </div>
    </div>
  );
}
