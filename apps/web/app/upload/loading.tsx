import {Skeleton} from '@repo/ui/components/ui/skeleton';

export default function Loading() {
  return (
    <div className='custom-container space-y-6 sm:space-y-10 py-6 sm:py-10' aria-busy='true'>
      <Skeleton className='min-h-75 w-full rounded-[40px] brand-skeleton' />

      <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
        {Array.from({length: 3}).map((_, index) => (
          <Skeleton key={index} className='h-28 rounded-3xl brand-skeleton' />
        ))}
      </div>

      <div className='space-y-6 rounded-[48px] border border-[#1C2A39]/5 bg-[#FBFDFF] p-4 sm:p-8 md:p-10'>
        <Skeleton className='h-9 w-48 brand-skeleton' />
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <Skeleton className='h-13.5 rounded-2xl brand-skeleton' />
          <Skeleton className='h-13.5 rounded-2xl brand-skeleton' />
          <Skeleton className='h-24 rounded-2xl brand-skeleton md:col-span-2' />
          <Skeleton className='h-13.5 rounded-2xl brand-skeleton' />
          <Skeleton className='h-13.5 rounded-2xl brand-skeleton' />
        </div>
        <div className='flex justify-stretch sm:justify-end'>
          <Skeleton className='h-13 w-full sm:w-44 rounded-xl brand-skeleton' />
        </div>
      </div>
    </div>
  );
}
