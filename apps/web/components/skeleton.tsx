import {cn} from 'cn';
import React from 'react';

type SkeletonProps = React.ComponentProps<'div'> & {
  tone?: 'light' | 'dark';
};

export function Skeleton({className, tone = 'light', ...props}: SkeletonProps) {
  return <div data-slot='skeleton' aria-hidden='true' className={cn(tone === 'dark' ? 'brand-skeleton-dark' : 'brand-skeleton', 'rounded-md', className)} {...props} />;
}

export function BannerSkeleton({className, search = false}: {className?: string; search?: boolean}) {
  return (
    <div className={cn('relative min-h-72 w-full overflow-hidden rounded-[40px] bg-gradient-to-br from-[#123b61] to-brand-navy p-6 sm:min-h-80 sm:p-8 lg:p-12', className)}>
      <div className='brand-grid pointer-events-none absolute inset-0 opacity-60' />
      <div className='relative flex h-full flex-col justify-center gap-4 sm:gap-5'>
        <Skeleton tone='dark' className='h-7 w-36 rounded-full' />
        <Skeleton tone='dark' className='h-10 w-64 max-w-full rounded-xl sm:h-12 sm:w-80' />
        <Skeleton tone='dark' className='h-4 w-full max-w-xl rounded-md' />
        <Skeleton tone='dark' className='h-4 w-2/3 max-w-md rounded-md' />
        {search && <Skeleton tone='dark' className='mt-1 h-12 w-full max-w-md rounded-xl' />}
      </div>
    </div>
  );
}

export function FilterPanelSkeleton({rows = 3}: {rows?: number}) {
  return (
    <div className='w-full space-y-4 rounded-2xl border border-brand-navy/5 bg-white p-5 shadow-[var(--shadow-card)] lg:max-w-80'>
      <div className='mb-4 flex items-center justify-between'>
        <Skeleton className='h-7 w-20' />
        <Skeleton className='h-5 w-14' />
      </div>
      <div className='space-y-2'>
        <Skeleton className='h-5 w-20' />
        <Skeleton className='h-13.5 w-full rounded-2xl' />
      </div>
      {Array.from({length: rows}).map((_, index) => (
        <div key={index} className='space-y-2'>
          <Skeleton className='h-5 w-16' />
          <Skeleton className='h-11 w-full rounded-xl' />
        </div>
      ))}
    </div>
  );
}

export function PaginationSkeleton() {
  return (
    <div className='mt-6 flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-4 py-4 shadow-[var(--shadow-card)]'>
      <Skeleton className='h-5 w-24' />
      <div className='flex items-center gap-3'>
        <Skeleton className='h-9 w-24 rounded-xl' />
        <Skeleton className='h-9 w-32 rounded-xl' />
      </div>
    </div>
  );
}
