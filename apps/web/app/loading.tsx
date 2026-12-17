import {Skeleton} from '@repo/ui/components/ui/skeleton';

export default function Loading() {
  return (
    <div aria-busy='true'>
      <div className='hero-bg relative overflow-hidden pb-10 pt-10 sm:pt-14 lg:pt-16'>
        <div className='wrap flex flex-col items-center gap-5 text-center'>
          <Skeleton className='h-8 w-60 max-w-full rounded-full bg-white/15' />
          <div className='mt-2 flex w-full flex-col items-center gap-3'>
            <Skeleton className='h-12 w-4/5 max-w-xl rounded-xl bg-white/15 sm:h-16' />
            <Skeleton className='h-12 w-2/3 max-w-md rounded-xl bg-white/15 sm:h-16' />
          </div>
          <Skeleton className='h-5 w-full max-w-lg rounded-md bg-white/15' />
          <div className='flex w-full flex-col items-center justify-center gap-2.5 sm:flex-row'>
            <Skeleton className='h-12 w-full max-w-[460px] rounded-xl bg-white/20' />
            <Skeleton className='h-12 w-44 rounded-xl bg-white/20' />
          </div>
          <Skeleton className='mt-6 h-11 w-80 max-w-full rounded-full bg-white' />
          <Skeleton className='h-[360px] w-full rounded-[20px] bg-white sm:h-[460px] lg:h-[520px]' />
        </div>
      </div>

      <div className='hp-section pt-16 sm:pt-20'>
        <div className='wrap-wide space-y-4'>
          <Skeleton className='mx-auto h-5 w-32 rounded-md brand-skeleton' />
          <Skeleton className='h-28 w-full rounded-[20px] brand-skeleton' />
          <div className='grid gap-px overflow-hidden rounded-[20px] brand-skeleton sm:grid-cols-2 lg:grid-cols-4'>
            {Array.from({length: 4}).map((_, index) => (
              <div key={index} className='h-36 bg-white/60' />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
