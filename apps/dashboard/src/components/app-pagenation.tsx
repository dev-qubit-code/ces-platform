import {ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight} from 'lucide-react';

import {Button} from '@/components/ui/button';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select';

export interface DataTablePaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: React.Dispatch<React.SetStateAction<number>>;
  onPageSizeChange: React.Dispatch<React.SetStateAction<number>>;
}

export function DataTablePagination({page, pageSize, total, onPageChange, onPageSizeChange}: DataTablePaginationProps) {
  const pageCount = Math.ceil(total / pageSize);

  return (
    <div dir='rtl' className='flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card px-4 py-3 shadow-[var(--shadow-card)]'>
      <div className='text-sm text-muted-foreground'>
        <span className='font-semibold text-foreground'>{total}</span> صف
      </div>

      <div className='flex flex-wrap items-center gap-4'>
        <div className='flex items-center gap-2'>
          <p className='text-sm text-muted-foreground'>عدد الصفوف</p>

          <Select value={String(pageSize)} onValueChange={value => onPageSizeChange(Number(value))}>
            <SelectTrigger className='h-8 w-18 rounded-xl'>
              <SelectValue />
            </SelectTrigger>

            <SelectContent side='top' className='rounded-xl'>
              {[10, 20, 25, 30, 40, 50].map(size => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className='min-w-24 rounded-xl bg-secondary px-3 py-1.5 text-center text-sm font-medium text-secondary-foreground'>
          صفحة {page} من {pageCount || 1}
        </div>

        <div className='flex items-center gap-1.5'>
          <Button variant='outline' size='icon' className='hidden size-8 rounded-xl lg:flex' onClick={() => onPageChange(1)} disabled={page <= 1}>
            <span className='sr-only'>الصفحة الأولى</span>
            <ChevronsRight />
          </Button>

          <Button variant='outline' size='icon' className='size-8 rounded-xl' onClick={() => onPageChange(page - 1)} disabled={page <= 1}>
            <span className='sr-only'>الصفحة السابقة</span>
            <ChevronRight />
          </Button>

          <Button
            variant='outline'
            size='icon'
            className='size-8 rounded-xl'
            onClick={() => {
              onPageChange(page => page + 1);
            }}
            disabled={page >= pageCount}
          >
            <span className='sr-only'>الصفحة التالية</span>
            <ChevronLeft />
          </Button>

          <Button variant='outline' size='icon' className='hidden size-8 rounded-xl lg:flex' onClick={() => onPageChange(pageCount)} disabled={page >= pageCount}>
            <span className='sr-only'>الصفحة الأخيرة</span>
            <ChevronsLeft />
          </Button>
        </div>
      </div>
    </div>
  );
}
