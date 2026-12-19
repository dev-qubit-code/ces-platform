/* eslint-disable react-refresh/only-export-components */
import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import type {TBreadcrumb} from '@/components/header';
import type {ColumnDef} from '@tanstack/react-table';
import {Check, Eye, MoreHorizontal, X} from 'lucide-react';
import {DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger} from '@/components/ui/dropdown-menu';
import {formatDate} from '@/lib/utils';
import type {TMemoir} from '../type';

export const PendingMemoirsBreadcrumb: TBreadcrumb[] = [
  {title: 'الرئيسية', url: '/'},
  {
    title: 'الملازم',
    url: '/memoirs/all'
  },
  {title: 'المعلقة', url: '/memoirs/pending'}
];

interface PendingMemoirsColumnsProps {
  onView: (id: string) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export const GetPendingMemoirsColumns = ({onView, onApprove, onReject}: PendingMemoirsColumnsProps): ColumnDef<TMemoir>[] => [
  {
    accessorKey: 'name',
    header: 'اسم الملزمة'
  },
  {
    accessorKey: 'course',
    header: 'اسم المادة'
  },
  {
    accessorKey: 'lecturer',
    header: 'اسم الدكتور / دكتورة'
  },
  {
    accessorKey: 'date',
    header: 'تاريخ الملزمة',
    cell: ({row}) => formatDate(row.original.date)
  },
  {
    accessorKey: 'status',
    header: 'الحالة',
    cell: () => <Badge variant='invert-light'>قيد المراجعة</Badge>
  },
  {
    id: 'actions',
    header: 'الإجراءات',
    cell: ({row}) => {
      const memoir = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button variant='ghost' className='h-8 w-8 p-0'>
              <MoreHorizontal className='h-4 w-4' />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent dir='rtl' align='end'>
            <DropdownMenuGroup>
              <DropdownMenuLabel>الإجراءات</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onView(memoir.id)}>
                <Eye className='ml-2 h-4 w-4' />
                عرض الملزمة
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onApprove(memoir.id)} className='text-success'>
                <Check className='ml-2 h-4 w-4' />
                اعتماد الملزمة
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onReject(memoir.id)} className='text-destructive'>
                <X className='ml-2 h-4 w-4' />
                رفض الملزمة
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }
  }
];
