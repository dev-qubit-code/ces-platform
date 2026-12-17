import {Skeleton} from '@repo/ui/components/ui/skeleton';

function FeatureSkeleton() {
  return (
    <div className='feature'>
      <div className='feature-art art-sky'>
        <Skeleton className='h-56 w-full max-w-[340px] rounded-[14px] bg-white/70' />
      </div>
      <div className='flex flex-col justify-center gap-3 px-5 py-8 sm:px-9'>
        <Skeleton className='h-7 w-40 rounded-lg brand-skeleton' />
        <Skeleton className='h-4 w-full rounded-md brand-skeleton' />
        <Skeleton className='h-4 w-4/5 rounded-md brand-skeleton' />
        <Skeleton className='mt-2 h-4 w-28 rounded-md brand-skeleton' />
      </div>
    </div>
  );
}

function MemorizeAndTestSkeleton() {
  return (
    <section className='hp-section' aria-busy='true'>
      <div className='wrap-wide'>
        <div className='section-head'>
          <Skeleton className='mx-auto h-9 w-72 max-w-full rounded-lg brand-skeleton' />
          <Skeleton className='mx-auto mt-4 h-4 w-96 max-w-full rounded-md brand-skeleton' />
        </div>
        <div className='grid gap-6 sm:gap-7'>
          <FeatureSkeleton />
          <FeatureSkeleton />
        </div>
      </div>
    </section>
  );
}

export default MemorizeAndTestSkeleton;
