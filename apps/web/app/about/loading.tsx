import {Skeleton} from '@repo/ui/components/ui/skeleton';

export default function Loading() {
  return (
    <div className='custom-container' aria-busy='true'>
      <Skeleton className='min-h-80 w-full rounded-[48px] brand-skeleton' />

      <div className='mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({length: 3}).map((_, index) => (
          <div key={index} className='space-y-3 rounded-2xl border border-[#1C2A39]/5 bg-[#FBFDFF] p-6'>
            <Skeleton className='h-8 w-24 brand-skeleton' />
            <Skeleton className='h-4 w-full brand-skeleton' />
            <Skeleton className='h-4 w-4/5 brand-skeleton' />
          </div>
        ))}
      </div>

      <div>
        <Skeleton className='my-8 sm:my-10 h-10 w-64 max-w-full brand-skeleton' />
        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
          {Array.from({length: 4}).map((_, index) => (
            <div key={index} className='space-y-4 rounded-3xl border border-[#1C2A39]/5 bg-[#FBFDFF] p-6'>
              <Skeleton className='size-12 rounded-xl brand-skeleton' />
              <Skeleton className='h-7 w-32 brand-skeleton' />
              <Skeleton className='h-4 w-full brand-skeleton' />
              <Skeleton className='h-4 w-3/4 brand-skeleton' />
            </div>
          ))}
        </div>
      </div>

      <div className='mt-10 rounded-[44px] bg-[#2A323C]/90 px-5 py-10 sm:px-10 sm:py-15'>
        <div className='grid grid-cols-1 gap-6 lg:grid-cols-5'>
          <div className='space-y-4 lg:col-span-3'>
            <Skeleton className='h-10 w-56 brand-skeleton bg-white/10' />
            <Skeleton className='h-4 w-full brand-skeleton bg-white/10' />
            <Skeleton className='h-11 w-32 rounded-xl brand-skeleton bg-white/10' />
          </div>
          <Skeleton className='h-52 rounded-[44px] brand-skeleton bg-white/10 lg:col-span-2' />
        </div>
        <div className='mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {Array.from({length: 6}).map((_, index) => (
            <div key={index} className='space-y-4 rounded-[44px] bg-white/5 p-6'>
              <Skeleton className='size-12 rounded-2xl brand-skeleton bg-white/10' />
              <Skeleton className='h-6 w-32 brand-skeleton bg-white/10' />
              <Skeleton className='h-4 w-24 brand-skeleton bg-white/10' />
              <Skeleton className='h-16 w-full brand-skeleton bg-white/10' />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
