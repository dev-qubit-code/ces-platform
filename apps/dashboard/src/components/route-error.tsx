import {useRouteError} from 'react-router';
import {Button} from '@/components/ui/button';
import {TriangleAlert} from 'lucide-react';

export default function RouteError() {
  const error = useRouteError();
  const message = error instanceof Error && error.message && !error.message.includes('[object') ? error.message : null;

  return (
    <div className='flex min-h-svh flex-col items-center justify-center gap-4 bg-background p-6 text-center'>
      <span className='flex size-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive'>
        <TriangleAlert className='size-8' />
      </span>
      <div className='space-y-1'>
        <h2 className='text-2xl font-bold tracking-tight'>حدث خطأ غير متوقع</h2>
        <p className='text-sm text-muted-foreground'>تعذّر عرض هذه الصفحة. حاول تحديث الصفحة أو العودة إلى الرئيسية.</p>
        {message && <p className='mx-auto mt-2 max-w-md break-words text-xs text-muted-foreground/80'>{message}</p>}
      </div>
      <div className='flex items-center gap-2'>
        <Button onClick={() => window.location.reload()} className='rounded-xl'>
          تحديث الصفحة
        </Button>
        <Button variant='outline' onClick={() => (window.location.href = '/')} className='rounded-xl'>
          الرئيسية
        </Button>
      </div>
    </div>
  );
}
