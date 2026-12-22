import {Skeleton} from '@/components/skeleton';

function FeatureSkeleton({flip}: {flip?: boolean}) {
  return (
    <div className='grid gap-0 rounded-[28px] bg-white p-2 shadow-card lg:grid-cols-2'>
      <Skeleton className={`min-h-56 rounded-[22px] lg:min-h-[360px] ${flip ? 'lg:order-2' : ''}`} />
      <div className='flex flex-col justify-center gap-3 p-6 sm:p-9'>
        <Skeleton className='h-7 w-40 rounded-lg' />
        <Skeleton className='h-4 w-full' />
        <Skeleton className='h-4 w-4/5' />
        <Skeleton className='mt-2 h-4 w-28' />
      </div>
    </div>
  );
}

function MemorizeAndTestSkeleton() {
  return (
    <section className='relative pt-[104px] sm:pt-[144px]' aria-busy='true'>
      <div className='mx-auto w-[min(1080px,100%-30px)]'>
        <div className='mx-auto mb-10 max-w-[720px] text-center'>
          <Skeleton className='mx-auto h-10 w-72 max-w-full rounded-xl' />
          <Skeleton className='mx-auto mt-4 h-4 w-96 max-w-full' />
        </div>
        <div className='grid gap-6 sm:gap-7'>
          <FeatureSkeleton />
          <FeatureSkeleton flip />
        </div>
      </div>
    </section>
  );
}

export default MemorizeAndTestSkeleton;
