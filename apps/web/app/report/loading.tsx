import {BannerSkeleton, Skeleton} from '@/components/skeleton';

export default function Loading() {
  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24' aria-busy='true'>
      <BannerSkeleton />
      <div className='mt-10 flex flex-col items-stretch gap-5 lg:flex-row lg:items-start'>
        <div className='flex-1 space-y-4 rounded-2xl border border-brand-navy/5 bg-white p-4 shadow-card sm:p-7'>
          <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5'>
            <Skeleton className='h-13.5 rounded-2xl' />
            <Skeleton className='h-13.5 rounded-2xl' />
          </div>
          <Skeleton className='h-32 rounded-2xl' />
          <Skeleton className='h-13.5 rounded-2xl' />
          <Skeleton className='h-13.5 rounded-2xl' />
          <Skeleton className='h-11 w-full rounded-xl sm:w-36' />
        </div>
        <div className='relative w-full space-y-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#123b61] to-brand-navy p-5 lg:max-w-90'>
          <div className='brand-grid pointer-events-none absolute inset-0 opacity-50' />
          <div className='relative space-y-4'>
            <Skeleton tone='dark' className='h-7 w-44 rounded-xl' />
            {Array.from({length: 3}).map((_, index) => (
              <div key={index} className='flex items-start gap-3'>
                <Skeleton tone='dark' className='size-10 shrink-0 rounded-xl' />
                <Skeleton tone='dark' className='h-12 flex-1' />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
