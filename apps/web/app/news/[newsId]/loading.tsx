import {Skeleton} from '@repo/ui/components/ui/skeleton';

export default function Loading() {
  return (
    <div className='custom-container mx-auto py-6 sm:py-10' aria-busy='true'>
      <Skeleton className='mb-6 h-10 w-36 rounded-xl brand-skeleton' />
      <Skeleton className='mb-6 sm:mb-8 h-56 sm:h-80 lg:h-100 w-full rounded-3xl sm:rounded-[48px] brand-skeleton' />
      <div className='grid grid-cols-1 gap-8 lg:grid-cols-3'>
        <div className='space-y-5 rounded-[40px] border border-[#1C2A39]/5 bg-[#FBFDFF] p-5 sm:p-8 lg:col-span-2'>
          <div className='flex flex-wrap gap-3'>
            <Skeleton className='h-10 w-20 rounded-lg brand-skeleton' />
            <Skeleton className='h-10 w-28 rounded-lg brand-skeleton' />
          </div>
          <Skeleton className='h-9 w-4/5 brand-skeleton' />
          <Skeleton className='h-4 w-full brand-skeleton' />
          <Skeleton className='h-4 w-full brand-skeleton' />
          <Skeleton className='h-4 w-2/3 brand-skeleton' />
        </div>
        <div className='flex flex-col gap-4 rounded-[32px] border border-[#1C2A39]/5 bg-[#FBFDFF] p-4 sm:p-6 lg:sticky lg:top-8 lg:self-start'>
          <Skeleton className='mx-auto h-7 w-32 brand-skeleton' />
          <Skeleton className='h-11 w-full rounded-xl brand-skeleton' />
          <Skeleton className='h-11 w-full rounded-xl brand-skeleton' />
          <Skeleton className='h-11 w-full rounded-xl brand-skeleton' />
        </div>
      </div>
    </div>
  );
}
