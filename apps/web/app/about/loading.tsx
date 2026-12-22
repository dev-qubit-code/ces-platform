import {BannerSkeleton, Skeleton} from '@/components/skeleton';

export default function Loading() {
  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24' aria-busy='true'>
      <BannerSkeleton />

      <div className='mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({length: 3}).map((_, index) => (
          <div key={index} className='space-y-3 rounded-2xl border border-brand-navy/5 bg-white p-6 shadow-card'>
            <Skeleton className='h-7 w-24' />
            <Skeleton className='h-4 w-full' />
            <Skeleton className='h-4 w-4/5' />
          </div>
        ))}
      </div>

      <div>
        <Skeleton className='my-8 h-9 w-64 max-w-full rounded-xl sm:my-10' />
        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
          {Array.from({length: 4}).map((_, index) => (
            <div key={index} className='space-y-4 rounded-3xl border border-brand-navy/5 bg-white p-6 shadow-card'>
              <Skeleton className='size-12 rounded-xl' />
              <Skeleton className='h-6 w-32' />
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-4 w-3/4' />
            </div>
          ))}
        </div>
      </div>

      <div className='relative mt-10 overflow-hidden rounded-[44px] bg-gradient-to-br from-[#123b61] to-brand-navy px-5 py-10 sm:px-10 sm:py-15'>
        <div className='brand-grid pointer-events-none absolute inset-0 opacity-50' />
        <div className='relative grid grid-cols-1 gap-6 lg:grid-cols-5'>
          <div className='space-y-4 lg:col-span-3'>
            <Skeleton tone='dark' className='h-10 w-56 rounded-xl' />
            <Skeleton tone='dark' className='h-4 w-full' />
            <Skeleton tone='dark' className='h-11 w-32 rounded-xl' />
          </div>
          <Skeleton tone='dark' className='h-52 rounded-3xl lg:col-span-2' />
        </div>
        <div className='relative mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {Array.from({length: 6}).map((_, index) => (
            <div key={index} className='space-y-4 rounded-[32px] bg-white/5 p-6'>
              <Skeleton tone='dark' className='size-12 rounded-2xl' />
              <Skeleton tone='dark' className='h-6 w-32' />
              <Skeleton tone='dark' className='h-4 w-24' />
              <Skeleton tone='dark' className='h-16 w-full' />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
