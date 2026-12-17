'use client';
import {Button} from '@repo/ui/components/ui/button';
import {ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight} from 'lucide-react';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@repo/ui/components/ui/select';

export interface DataTablePaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: React.Dispatch<React.SetStateAction<number>>;
  onPageSizeChange: React.Dispatch<React.SetStateAction<number>>;
}

export function AppPagination({page, pageSize, total, onPageChange, onPageSizeChange}: DataTablePaginationProps) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const navButtonClass = 'size-9 rounded-xl border border-brand-navy/10 bg-white text-brand-navy shadow-none hover:bg-brand-mist hover:text-brand-blue';

  return (
    <div
      dir='rtl'
      className='mt-6 flex w-full flex-col items-center justify-between gap-4 rounded-2xl border border-brand-navy/8 bg-white px-4 py-3 shadow-[var(--shadow-card)] sm:flex-row'
    >
      <div className='text-sm text-brand-navy/55'>
        إجمالي <span className='font-bold text-brand-navy'>{total}</span> نتيجة
      </div>

      <div className='flex flex-wrap items-center justify-center gap-3 sm:gap-5'>
        <div className='flex items-center gap-2'>
          <span className='text-sm text-brand-navy/55'>لكل صفحة</span>
          <Select value={String(pageSize)} onValueChange={value => onPageSizeChange(Number(value))}>
            <SelectTrigger className='h-9 w-18 rounded-lg border-0 bg-brand-mist font-semibold text-brand-navy shadow-none focus:ring-2 focus:ring-brand-blue/20'>
              <SelectValue />
            </SelectTrigger>

            <SelectContent side='top'>
              {[10, 20, 25, 30, 40, 50].map(size => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className='flex items-center gap-1.5'>
          <Button variant='outline' size='icon' className={`${navButtonClass} hidden sm:flex`} onClick={() => onPageChange(1)} disabled={page <= 1}>
            <span className='sr-only'>الصفحة الأولى</span>
            <ChevronsRight />
          </Button>

          <Button variant='outline' size='icon' className={navButtonClass} onClick={() => onPageChange(previous => Math.max(1, previous - 1))} disabled={page <= 1}>
            <span className='sr-only'>الصفحة السابقة</span>
            <ChevronRight />
          </Button>

          <span className='min-w-24 text-center text-sm font-semibold text-brand-navy'>
            صفحة {page} من {pageCount}
          </span>

          <Button variant='outline' size='icon' className={navButtonClass} onClick={() => onPageChange(previous => Math.min(pageCount, previous + 1))} disabled={page >= pageCount}>
            <span className='sr-only'>الصفحة التالية</span>
            <ChevronLeft />
          </Button>

          <Button variant='outline' size='icon' className={`${navButtonClass} hidden sm:flex`} onClick={() => onPageChange(pageCount)} disabled={page >= pageCount}>
            <span className='sr-only'>الصفحة الأخيرة</span>
            <ChevronsLeft />
          </Button>
        </div>
      </div>
    </div>
  );
}
