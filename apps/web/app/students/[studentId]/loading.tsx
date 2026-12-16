import {Skeleton} from '@repo/ui/components/ui/skeleton';

export default function Loading() {
  return (
    <div className='custom-container mx-auto min-h-screen py-4 md:py-8' aria-busy='true'>
      <div className='grid grid-cols-1 md:grid-cols-12 gap-4'>
        <Skeleton className='md:col-span-12 min-h-80 md:min-h-112.5 w-full rounded-[2.5rem] brand-skeleton' />
        <Skeleton className='md:col-span-8 min-h-60 md:min-h-80 rounded-[2.5rem] brand-skeleton' />
        <Skeleton className='md:col-span-4 min-h-60 md:min-h-80 rounded-[2.5rem] brand-skeleton' />
        <Skeleton className='md:col-span-12 h-40 rounded-[2.5rem] brand-skeleton' />
        <div className='md:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
          {Array.from({length: 4}).map((_, index) => (
            <Skeleton key={index} className='h-60 sm:h-70 rounded-[2.5rem] brand-skeleton' />
          ))}
        </div>
      </div>
    </div>
  );
}
