import type {TBreadcrumb} from '@/components/header';
import type {ColumnDef} from '@tanstack/react-table';

export const LogsBreadcrumb: TBreadcrumb[] = [
  {
    title: 'الرئيسية',
    url: '/'
  },
  {
    title: 'سجل النظام',
    url: '/logs'
  }
];

interface Log {
  message: string;
  createdAtUtc: string;
}
export const logsColumn: ColumnDef<Log>[] = [
  {
    accessorKey: 'message',
    header: 'نص السجل',
    cell: ({row}) => <p className='max-w-[520px] whitespace-normal break-words text-start leading-relaxed'>{row.original.message}</p>
  },
  {
    accessorKey: 'createdAtUtc',
    header: 'تاريخ الإضافة',
    cell: ({row}) => <span className='whitespace-nowrap text-muted-foreground'>{row.original.createdAtUtc || '-'}</span>
  }
];
