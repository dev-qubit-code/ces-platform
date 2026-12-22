import {BannerSkeleton, Skeleton} from '@/components/skeleton';

export default function Loading() {
  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24 space-y-6 py-6 sm:space-y-10 sm:py-10' aria-busy='true'>
      <BannerSkeleton className='min-h-75' />

      <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
        {Array.from({length: 3}).map((_, index) => (
          <Skeleton key={index} className='h-28 rounded-3xl' />
        ))}
      </div>

      <div className='space-y-6 rounded-[40px] border border-brand-navy/5 bg-white p-4 shadow-card sm:p-8 md:p-10'>
        <Skeleton className='h-9 w-48 rounded-xl' />
        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
          <Skeleton className='h-13.5 rounded-2xl' />
          <Skeleton className='h-13.5 rounded-2xl' />
          <Skeleton className='h-24 rounded-2xl md:col-span-2' />
          <Skeleton className='h-13.5 rounded-2xl' />
          <Skeleton className='h-13.5 rounded-2xl' />
        </div>
        <div className='flex justify-stretch sm:justify-end'>
          <Skeleton className='h-13 w-full rounded-xl sm:w-44' />
        </div>
      </div>
    </div>
  );
}
