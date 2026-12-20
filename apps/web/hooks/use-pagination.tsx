'use client';
import type {TPaginationResponse} from '@/lib/api/type';
import {useDebounce} from '@repo/ui/hooks/use-debounce';
import {usePathname, useRouter} from 'next/navigation';
import {useEffect, useRef, type Dispatch, type SetStateAction} from 'react';

interface UsePaginationProps<T> {
  pagination?: TPaginationResponse<T>;
  setPage: Dispatch<SetStateAction<number>>;
  setPageSize: Dispatch<SetStateAction<number>>;
}

export function usePagination<T>({pagination, setPage, setPageSize}: UsePaginationProps<T>) {
  const pathname = usePathname();
  const router = useRouter();
  const currentPageDebounce = useDebounce(pagination?.currentPage ?? 1, 300);
  const currentPageSizeDebounce = useDebounce(pagination?.pageSize ?? 10, 300);
  const initialRef = useRef(true);
  useEffect(() => {
    if (!pagination) return;
    if (initialRef.current) {
      initialRef.current = false;
      return;
    }
    const current = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
    const url = new URLSearchParams(current.toString());
    url.set('page', String(currentPageDebounce));
    url.set('pageSize', String(currentPageSizeDebounce));
    const queryString = url.toString();
    if (queryString === current.toString()) return;
    router.replace(`${pathname}?${queryString}`, {scroll: false});
  }, [currentPageDebounce, currentPageSizeDebounce, pathname, router, pagination]);

  if (!pagination) return undefined;

  return {
    page: pagination.currentPage,
    pageSize: pagination.pageSize,
    total: pagination.totalCount,
    totalPages: pagination.totalPages,
    hasPreviousPage: pagination.hasPreviousPage,
    hasNextPage: pagination.hasNextPage,
    onPageChange: setPage,
    onPageSizeChange: setPageSize
  };
}
