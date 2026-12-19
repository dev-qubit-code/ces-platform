import {Button} from '@/components/ui/button';
import {FileQuestion} from 'lucide-react';

export default function NotFound() {
  return (
    <div className='flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center'>
      <span className='flex size-16 items-center justify-center rounded-2xl bg-secondary text-primary/70'>
        <FileQuestion className='size-8' />
      </span>
      <div className='space-y-1'>
        <h2 className='text-2xl font-bold tracking-tight'>الصفحة غير موجودة</h2>
        <p className='text-sm text-muted-foreground'>الرابط الذي فتحته غير صحيح أو أن الصفحة تم نقلها.</p>
      </div>
      <Button onClick={() => (window.location.href = '/')}>العودة إلى الرئيسية</Button>
    </div>
  );
}
