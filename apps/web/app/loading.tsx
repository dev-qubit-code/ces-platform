import {Skeleton} from '@/components/skeleton';

export default function Loading() {
  return (
    <div aria-busy='true'>
      <div className='hero-bg relative overflow-hidden pb-14 pt-28 sm:pt-36'>
        <div className='mx-auto flex w-full max-w-[1377px] flex-col items-center px-4 text-center'>
          <Skeleton tone='dark' className='mb-6 h-8 w-60 max-w-full rounded-full' />
          <Skeleton tone='dark' className='h-11 w-4/5 max-w-xl rounded-xl sm:h-16' />
          <Skeleton tone='dark' className='mt-3 h-11 w-2/3 max-w-md rounded-xl sm:h-16' />
          <Skeleton tone='dark' className='mt-5 h-5 w-full max-w-lg' />
          <Skeleton tone='dark' className='mt-2 h-5 w-4/5 max-w-md' />
          <div className='mt-8 flex w-full flex-col items-center justify-center gap-2.5 px-2 sm:flex-row'>
            <Skeleton tone='dark' className='h-12 w-full max-w-[386px] rounded-xl' />
            <Skeleton tone='dark' className='h-12 w-44 rounded-xl' />
          </div>
        </div>

        <div className='mx-auto mt-10 w-[min(1080px,calc(100%-30px))]'>
          <div className='mx-auto mb-5 flex w-fit gap-1 rounded-[13px] bg-white/15 p-1'>
            {Array.from({length: 4}).map((_, index) => (
              <Skeleton key={index} tone='dark' className='h-9 w-24 rounded-[10px]' />
            ))}
          </div>
          <div className='rounded-[26px] bg-white/20 p-1.5 shadow-[0_40px_90px_-40px_rgba(14,78,132,0.55)]'>
            <Skeleton tone='dark' className='h-[360px] w-full rounded-[20px] sm:h-[460px] lg:h-[540px]' />
          </div>
        </div>
      </div>

      <div className='hp-section pt-14 sm:pt-16'>
        <div className='wrap-board space-y-4'>
          <Skeleton className='mx-auto h-6 w-32' />
          <Skeleton className='h-48 w-full rounded-[28px]' />
          <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5'>
            {Array.from({length: 5}).map((_, index) => (
              <Skeleton key={index} className='h-36 rounded-[22px]' />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
