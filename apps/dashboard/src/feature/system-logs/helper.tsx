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
  createdAt: string;
}
export const logsColumn: ColumnDef<Log>[] = [
  {
    accessorKey: 'message',
    header: 'نص السجل'
  },
  {
    accessorKey: 'createdAt',
    header: 'تاريخ الإضافة'
  }
];
