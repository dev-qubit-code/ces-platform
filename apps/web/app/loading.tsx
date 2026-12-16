import {Skeleton} from '@repo/ui/components/ui/skeleton';

export default function Loading() {
  return (
    <div className='custom-container' aria-busy='true'>
      <div className='mb-5 flex flex-col lg:flex-row gap-5'>
        <Skeleton className='min-h-90 lg:min-h-105 lg:flex-3 rounded-[48px] brand-skeleton' />
        <Skeleton className='min-h-70 lg:min-h-105 lg:flex-2 rounded-[48px] brand-skeleton' />
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
        {Array.from({length: 3}).map((_, index) => (
          <Skeleton key={index} className='h-52 rounded-[40px] brand-skeleton' />
        ))}
      </div>

      <div className='mt-15 space-y-3'>
        <Skeleton className='h-10 w-48 brand-skeleton' />
        <Skeleton className='h-5 w-72 max-w-full brand-skeleton' />
        <div className='mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2'>
          {Array.from({length: 2}).map((_, index) => (
            <div key={index} className='space-y-3 rounded-[48px] border border-[#1C2A39]/5 bg-[#FBFDFF] p-4'>
              <div className='flex items-center justify-between'>
                <Skeleton className='h-6 w-20 brand-skeleton' />
                <Skeleton className='h-5 w-24 brand-skeleton' />
              </div>
              {Array.from({length: 4}).map((_, row) => (
                <Skeleton key={row} className='h-14 w-full rounded-xl brand-skeleton' />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className='mt-20'>
        <div className='mb-5 flex items-center justify-between'>
          <Skeleton className='h-10 w-52 brand-skeleton' />
          <Skeleton className='h-5 w-20 brand-skeleton' />
        </div>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {Array.from({length: 3}).map((_, index) => (
            <Skeleton key={index} className='h-72 rounded-3xl brand-skeleton' />
          ))}
        </div>
      </div>
    </div>
  );
}
