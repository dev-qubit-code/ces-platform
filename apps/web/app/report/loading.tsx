import {Skeleton} from '@repo/ui/components/ui/skeleton';

export default function Loading() {
  return (
    <div className='custom-container' aria-busy='true'>
      <Skeleton className='min-h-80 w-full rounded-[48px] brand-skeleton' />
      <div className='mt-10 flex flex-col lg:flex-row items-stretch lg:items-start gap-5'>
        <div className='flex-1 space-y-4 rounded-2xl border border-[#1C2A39]/5 bg-[#FBFDFF] p-4 sm:p-7'>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5'>
            <Skeleton className='h-13.5 rounded-2xl brand-skeleton' />
            <Skeleton className='h-13.5 rounded-2xl brand-skeleton' />
          </div>
          <Skeleton className='h-32 rounded-2xl brand-skeleton' />
          <Skeleton className='h-13.5 rounded-2xl brand-skeleton' />
          <Skeleton className='h-13.5 rounded-2xl brand-skeleton' />
          <Skeleton className='h-11 w-full sm:w-36 rounded-xl brand-skeleton' />
        </div>
        <div className='w-full space-y-4 rounded-2xl border border-[#1C2A39]/5 bg-[#FBFDFF] p-5 lg:max-w-90'>
          <Skeleton className='h-8 w-44 brand-skeleton' />
          {Array.from({length: 3}).map((_, index) => (
            <div key={index} className='flex items-start gap-3'>
              <Skeleton className='size-10 shrink-0 rounded-xl brand-skeleton' />
              <Skeleton className='h-12 flex-1 brand-skeleton' />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
