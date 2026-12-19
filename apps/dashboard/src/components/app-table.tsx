'use client';

import {useState, type ReactNode} from 'react';
import {flexRender, getCoreRowModel, getFilteredRowModel, getSortedRowModel, useReactTable, type ColumnDef, type ColumnFiltersState, type SortingState, type VisibilityState} from '@tanstack/react-table';
import {Inbox, Settings2} from 'lucide-react';

import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '@/components/ui/table';
import {Skeleton} from '@/components/ui/skeleton';
import {DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger} from '@/components/ui/dropdown-menu';
import {Button} from '@/components/ui/button';
import {DataTablePagination, type DataTablePaginationProps} from './app-pagenation';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  isLoading?: boolean;
  emptyMessage?: string;
  SearchElement?: ReactNode;
  paginationProps?: DataTablePaginationProps;
}

const SKELETON_WIDTHS = ['w-3/4', 'w-1/2', 'w-full', 'w-2/3', 'w-2/5', 'w-3/5'];

export function DataTable<TData, TValue>({columns, data, SearchElement, isLoading, paginationProps, emptyMessage = 'لا توجد بيانات لعرضها.'}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection
    }
  });

  const skeletonRows = Math.min(paginationProps?.pageSize ?? 6, 8);

  return (
    <div className='min-w-0 max-w-full space-y-4'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        {SearchElement ? <div className='w-full sm:w-auto sm:min-w-72'>{SearchElement}</div> : <div />}

        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button variant='outline' size='sm' className='ms-auto flex h-9 shrink-0 rounded-xl px-3'>
              <Settings2 className='me-2 h-4 w-4' />
              الأعمدة
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end' className='w-44 rounded-xl'>
            {table
              .getAllColumns()
              .filter(column => typeof column.accessorFn !== 'undefined' && column.getCanHide())
              .map(column => {
                return (
                  <DropdownMenuCheckboxItem key={column.id} className='capitalize' checked={column.getIsVisible()} onCheckedChange={value => column.toggleVisibility(!!value)}>
                    {(column.columnDef.header as string) || column.id}
                  </DropdownMenuCheckboxItem>
                );
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* الجدول */}
      <div className='min-w-0 max-w-full overflow-hidden rounded-2xl border border-border/70 bg-card text-card-foreground shadow-[var(--shadow-card)]'>
        <Table>
          <TableHeader className='bg-secondary/60'>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id} className='border-border/70 bg-transparent hover:bg-transparent'>
                {headerGroup.headers.map(header => {
                  return (
                    <TableHead key={header.id} className='h-12 px-4 text-xs font-semibold tracking-wide text-primary/90'>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({length: skeletonRows}).map((_, rowIndex) => (
                <TableRow key={`skeleton-${rowIndex}`} className='border-border/60 hover:bg-transparent'>
                  {columns.map((_, cellIndex) => (
                    <TableCell key={`skeleton-${rowIndex}-${cellIndex}`} className='px-4 py-3.5'>
                      <Skeleton className={`h-4 ${SKELETON_WIDTHS[(rowIndex + cellIndex) % SKELETON_WIDTHS.length]}`} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'} className='border-border/60 transition-colors hover:bg-secondary/35 data-[state=selected]:bg-secondary/60'>
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id} className='px-4 py-3.5'>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow className='hover:bg-transparent'>
                <TableCell colSpan={columns.length} className='h-48 text-center'>
                  <div className='flex flex-col items-center justify-center gap-3'>
                    <span className='flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary/70'>
                      <Inbox className='h-6 w-6' />
                    </span>
                    <span className='text-sm text-muted-foreground'>{emptyMessage}</span>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {paginationProps && <DataTablePagination {...paginationProps} />}
    </div>
  );
}
