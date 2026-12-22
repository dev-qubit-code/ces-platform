import {Skeleton} from '@/components/skeleton';

export default function Loading() {
  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24 mx-auto min-h-screen py-4 md:py-8' aria-busy='true'>
      <div className='grid grid-cols-1 gap-4 md:grid-cols-12'>
        <div className='relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#123b61] to-brand-navy p-6 md:col-span-12 md:min-h-100 md:p-10'>
          <div className='brand-grid pointer-events-none absolute inset-0 opacity-50' />
          <div className='relative flex h-full flex-col justify-center gap-4'>
            <Skeleton tone='dark' className='h-7 w-32 rounded-full' />
            <Skeleton tone='dark' className='h-10 w-64 max-w-full rounded-xl' />
            <Skeleton tone='dark' className='h-4 w-full max-w-md' />
          </div>
        </div>
        <Skeleton className='min-h-60 rounded-[2.5rem] md:col-span-8' />
        <Skeleton className='min-h-60 rounded-[2.5rem] md:col-span-4' />
        <Skeleton className='h-40 rounded-[2.5rem] md:col-span-12' />
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-12 lg:grid-cols-4'>
          {Array.from({length: 4}).map((_, index) => (
            <Skeleton key={index} className='h-60 rounded-[2.5rem] sm:h-70' />
          ))}
        </div>
      </div>
    </div>
  );
}
