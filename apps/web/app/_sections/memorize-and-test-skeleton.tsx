import BrandBox from '@/components/brand-box';
import {Skeleton} from '@repo/ui/components/ui/skeleton';

interface MemorizeAndTestSkeletonProps {
  count?: number;
}

function ResourceItemSkeleton({type}: {type: 'test' | 'memorize'}) {
  return (
    <BrandBox variant='list-item' className='mb-2 flex w-full items-center justify-between rounded-xl p-2'>
      <div className='flex min-w-0 flex-1 items-center gap-3'>
        <Skeleton className='size-[30px] shrink-0 rounded-md bg-muted-foreground/20' />

        <div className='min-w-0 flex-1 space-y-2'>
          <Skeleton className='h-5 w-3/4 bg-muted-foreground/20' />

          {type === 'memorize' && <Skeleton className='h-4 w-1/3 bg-muted-foreground/20' />}
        </div>
      </div>

      {type === 'test' ? (
        <div className='me-2 flex shrink-0 gap-2'>
          <Skeleton className='h-8 w-20 rounded-lg bg-muted-foreground/20' />
          <Skeleton className='h-8 w-16 rounded-lg bg-muted-foreground/20' />
        </div>
      ) : (
        <Skeleton className='me-1 size-10 shrink-0 rounded-xl bg-muted-foreground/20' />
      )}
    </BrandBox>
  );
}

function ResourceSectionSkeleton({type, count}: {type: 'test' | 'memorize'; count: number}) {
  return (
    <BrandBox className='min-w-0 flex-1 p-4'>
      <div className='mb-3 flex items-center justify-between'>
        <Skeleton className='h-7 w-24 bg-muted-foreground/20' />
        <Skeleton className='h-9 w-28 rounded-lg bg-muted-foreground/20' />
      </div>

      <div>
        {Array.from({length: count}).map((_, index) => (
          <ResourceItemSkeleton key={index} type={type} />
        ))}
      </div>
    </BrandBox>
  );
}

function MemorizeAndTestSkeleton({count = 4}: MemorizeAndTestSkeletonProps) {
  return (
    <section className='mt-15' aria-busy='true'>
      <Skeleton className='mb-3 h-12 w-64 bg-muted-foreground/20' />
      <Skeleton className='h-7 w-80 max-w-full bg-muted-foreground/20' />

      <div className='mt-5 flex flex-col gap-5 lg:flex-row'>
        <ResourceSectionSkeleton type='test' count={count} />
        <ResourceSectionSkeleton type='memorize' count={count} />
      </div>
    </section>
  );
}

export default MemorizeAndTestSkeleton;
