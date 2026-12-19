import {Bar, BarChart, ResponsiveContainer, XAxis, YAxis} from 'recharts';
import type {TDashboardTest} from '@/api/dashboard/type';

export interface IChartData {
  name: string;
  activities: number;
}

const monthNames = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

export function Overview({tests = []}: {tests?: TDashboardTest[]}) {
  const counts = new Map(tests.map(item => [item.month, item.testsCount]));
  const data: IChartData[] = monthNames.map((name, index) => ({
    name,
    activities: counts.get(index + 1) ?? 0
  }));

  return (
    <ResponsiveContainer width='100%' height={350}>
      <BarChart data={data}>
        <XAxis reversed dataKey='name' stroke='#5d7186' fontSize={12} tickLine={false} axisLine={false} />
        <YAxis direction={'ltr'} stroke='#5d7186' fontSize={12} tickLine={false} axisLine={false} tickFormatter={value => `${value}`} />
        <Bar dataKey='activities' fill='currentColor' radius={[8, 8, 0, 0]} className='fill-primary' />
      </BarChart>
    </ResponsiveContainer>
  );
}
