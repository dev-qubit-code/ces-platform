import {formatDate} from '@/lib/utils';
import type {TLog} from '../type';

interface RecentExamsProps {
  logs: TLog[];
}
export function RecentExams({logs}: RecentExamsProps) {
  return (
    <div className='space-y-8'>
      {logs.map((exam, inx) => (
        <div key={inx} className='flex items-center gap-4 @container'>
          <div className='flex flex-1 gap-1 flex-wrap flex-col-reverse @md:flex-row @md:flex-nowrap @md:items-center justify-between'>
            <p className='text-sm leading-none font-medium'>{exam.message}</p>
            <div className='text-sm font-medium text-muted-foreground'>{formatDate(exam.logDateTime)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
