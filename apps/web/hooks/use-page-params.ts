'use client';
import {useCallback, useEffect, useState} from 'react';
import {usePathname, useRouter} from 'next/navigation';

function readParams() {
  if (typeof window === 'undefined') return new URLSearchParams();
  return new URLSearchParams(window.location.search);
}

/**
 * Reads the URL query on the client only (never during prerender) and keeps it in
 * state. This avoids the deferred `useSearchParams` render that leaves pages empty
 * on slow or background tabs.
 */
export function usePageParams() {
  const router = useRouter();
  const pathname = usePathname();
  const [searchParams, setSearchParams] = useState<URLSearchParams>(readParams);

  useEffect(() => {
    const sync = () => setSearchParams(readParams());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const update = useCallback(
    (mutate: (params: URLSearchParams) => void) => {
      const next = new URLSearchParams(searchParams.toString());
      mutate(next);
      setSearchParams(next);
      const queryString = next.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {scroll: false});
    },
    [searchParams, pathname, router]
  );

  return {searchParams, update};
}
