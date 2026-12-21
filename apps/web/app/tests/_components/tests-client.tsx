'use client';
import {useState, useEffect, useCallback} from 'react';
import {useRouter, usePathname} from 'next/navigation';
import Filters from '../_sections/filters';
import TestList from '../_sections/test-list';

function readParams() {
  if (typeof window === 'undefined') return {page: 1, pageSize: 10, search: undefined as string | undefined, testType: undefined as string | undefined, year: undefined as number | undefined};
  const sp = new URLSearchParams(window.location.search);
  return {
    page: sp.get('page') && Number.isFinite(Number(sp.get('page'))) ? Number(sp.get('page')) : 1,
    pageSize: sp.get('pageSize') && Number.isFinite(Number(sp.get('pageSize'))) ? Number(sp.get('pageSize')) : 10,
    search: sp.get('search') ?? undefined,
    testType: sp.get('testType') ?? undefined,
    year: sp.get('year') && Number.isFinite(Number(sp.get('year'))) ? Number(sp.get('year')) : undefined
  };
}

export default function TestsClient() {
  const router = useRouter();
  const pathname = usePathname();
  const [params, setParams] = useState(readParams);

  useEffect(() => {
    const onPop = () => setParams(readParams());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const updateParams = useCallback((patch: Partial<ReturnType<typeof readParams>>) => {
    setParams(prev => {
      const next = {...prev, ...patch};
      const sp = new URLSearchParams();
      if (next.page && next.page > 1) sp.set('page', String(next.page));
      if (next.pageSize && next.pageSize !== 10) sp.set('pageSize', String(next.pageSize));
      if (next.search) sp.set('search', next.search);
      if (next.testType && next.testType !== 'all') sp.set('testType', next.testType);
      if (next.year) sp.set('year', String(next.year));
      const qs = sp.toString();
      // Update the URL after state is computed, not inside the updater.
      queueMicrotask(() => router.replace(qs ? `${pathname}?${qs}` : pathname, {scroll: false}));
      return next;
    });
  }, [router, pathname]);

  return (
    <div className='flex flex-col lg:flex-row items-start gap-10 mt-10'>
      <Filters params={params} updateParams={updateParams} />
      <TestList params={params} updateParams={updateParams} />
    </div>
  );
}
