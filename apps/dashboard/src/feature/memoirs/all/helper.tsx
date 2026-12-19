/* eslint-disable react-refresh/only-export-components */
import type {ColumnDef} from '@tanstack/react-table';
import type {TMemoir} from '../type';
import {DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger} from '@/components/ui/dropdown-menu';
import {Button} from '@/components/ui/button';
import {Badge} from '@/components/ui/badge';
import {CheckCircle, Edit, Eye, MoreHorizontal, Pause, Trash} from 'lucide-react';
import {IconCircleX} from '@tabler/icons-react';
import type {TBreadcrumb} from '@/components/header';
import {formatDate} from '@/lib/utils';
import {NoteStatus} from '../type';
import {NOTE_STATUS, NOTE_STATUS_MAPPER} from '@/enum/note-status.enum';

export const MemoirsBreadcrumb: TBreadcrumb[] = [
  {
    title: 'الرئيسية',
    url: '/'
  },
  {
    title: 'الملازم',
    url: '/memoirs/all'
  }
];
interface GetMemoirsColumnsProps {
  onView: (id: string) => void;
  onUpdate: (id: string) => void;
  onDelete: ({id, name}: {id: string; name: string}) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onPending: (id: string) => void;
}
export function GetMemoirsColumns({onView, onUpdate, onDelete, onApprove, onReject, onPending}: GetMemoirsColumnsProps): ColumnDef<TMemoir>[] {
  return [
    {
      accessorKey: 'name',
      header: 'اسم الملزمة'
    },
    {
      accessorKey: 'course',
      header: 'المادة'
    },
    {
      accessorKey: 'lecturer',
      header: 'الدكتور'
    },
    {
      accessorKey: 'date',
      header: 'التاريخ',
      cell: ({row}) => {
        const date = row.original.date;
        return formatDate(date);
      }
    },
    {
      accessorKey: 'status',
      header: 'الحالة',
      cell: ({row}) => {
        const {name, variant} = NoteStatus[row.original.status];
        return <Badge variant={variant}>{name}</Badge>;
      }
    },
    {
      id: 'actions',
      header: 'الإجراءات',
      cell: props => (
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
              <DropdownMenuItem onClick={() => onView(props.row.original.id)}>
                <Eye className='ml-2 h-4 w-4' />
                عرض الملزمة
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onUpdate(props.row.original.id)}>
                <Edit className='ml-2 h-4 w-4' />
                تعديل
              </DropdownMenuItem>
              {(props.row.original.status === NOTE_STATUS_MAPPER[NOTE_STATUS.notApproved] || props.row.original.status === NOTE_STATUS_MAPPER[NOTE_STATUS.pending]) && (
                <DropdownMenuItem onClick={() => onApprove(props.row.original.id)} className='text-success'>
                  <CheckCircle className='ml-2 h-4 w-4' />
                  اعتماد الملزمة
                </DropdownMenuItem>
              )}
              {(props.row.original.status === NOTE_STATUS_MAPPER[NOTE_STATUS.approved] || props.row.original.status === NOTE_STATUS_MAPPER[NOTE_STATUS.pending]) && (
                <DropdownMenuItem onClick={() => onReject(props.row.original.id)} className='text-destructive'>
                  <IconCircleX className='ml-2 h-4 w-4' />
                  رفض الملزمة
                </DropdownMenuItem>
              )}
              {props.row.original.status !== NOTE_STATUS_MAPPER[NOTE_STATUS.pending] && (
                <DropdownMenuItem onClick={() => onPending(props.row.original.id)}>
                  <Pause className='ml-2 h-4 w-4' />
                  تعليق الملزمة
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={() => onDelete({id: props.row.original.id, name: props.row.original.name})} className='text-destructive'>
                <Trash className='ml-2 h-4 w-4' />
                حذف
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    }
  ];
}
