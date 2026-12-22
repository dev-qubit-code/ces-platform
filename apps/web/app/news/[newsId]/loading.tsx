import {Skeleton} from '@/components/skeleton';

export default function Loading() {
  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24 mx-auto py-6 sm:py-10' aria-busy='true'>
      <Skeleton className='mb-6 h-10 w-36 rounded-xl' />
      <Skeleton className='mb-6 h-56 w-full rounded-3xl sm:mb-8 sm:h-80 sm:rounded-[48px] lg:h-100' />
      <div className='grid grid-cols-1 gap-8 lg:grid-cols-3'>
        <div className='space-y-5 rounded-[32px] border border-brand-navy/5 bg-white p-5 shadow-card sm:p-8 lg:col-span-2'>
          <div className='flex flex-wrap gap-3'>
            <Skeleton className='h-8 w-20 rounded-lg' />
            <Skeleton className='h-8 w-28 rounded-lg' />
          </div>
          <Skeleton className='h-9 w-4/5 rounded-xl' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-2/3' />
        </div>
        <div className='relative flex flex-col gap-4 overflow-hidden rounded-[32px] bg-gradient-to-br from-[#123b61] to-brand-navy p-4 sm:p-6 lg:sticky lg:top-8 lg:self-start'>
          <div className='brand-grid pointer-events-none absolute inset-0 opacity-50' />
          <Skeleton tone='dark' className='relative mx-auto h-7 w-32 rounded-xl' />
          <Skeleton tone='dark' className='relative h-11 w-full rounded-xl' />
          <Skeleton tone='dark' className='relative h-11 w-full rounded-xl' />
          <Skeleton tone='dark' className='relative h-11 w-full rounded-xl' />
        </div>
      </div>
    </div>
  );
}
