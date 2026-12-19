import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: React.ElementType;
}

export function StatCard({title, value, description, icon}: StatCardProps) {
  const IconComponent = icon;
  return (
    <Card className='min-w-0 gap-3'>
      <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-0'>
        <CardTitle className='text-sm font-semibold text-muted-foreground'>{title}</CardTitle>
        <span className='flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary'>
          <IconComponent className='h-5 w-5' />
        </span>
      </CardHeader>
      <CardContent>
        <div className='text-3xl font-bold tracking-tight text-foreground'>{value}</div>
        {description && <p className='mt-1 text-xs text-muted-foreground'>{description}</p>}
      </CardContent>
    </Card>
  );
}
