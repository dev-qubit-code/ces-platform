'use client';
import BrandBox from '@/components/brand-box';
import {Badge} from '@repo/ui/components/ui/badge';
import {cn} from 'cn';

interface NewsContentProps {
  title: string;
  description: string;
  status: string;
  formattedDate: string;
}

export function NewsContent({title, description, formattedDate, status}: NewsContentProps) {
  const isExpired = status === 'منتهي';

  return (
    <BrandBox variant='default' className='p-5 sm:p-8 h-full'>
      <div className='mb-6 flex flex-wrap items-center gap-3'>
        <Badge size='lg' className={cn('p-3 text-sm font-bold', isExpired ? 'bg-destructive/10 text-destructive' : 'bg-brand-mist text-success')}>
          {status}
        </Badge>
        <Badge size='lg' className='bg-brand-paper p-3 text-sm font-bold text-black'>
          {formattedDate}
        </Badge>
      </div>

      <h1 className='mb-6 text-2xl sm:text-4xl font-bold leading-relaxed text-brand-navy'>{title}</h1>

      <div className='text-base sm:text-lg leading-loose text-gray-700 whitespace-pre-wrap break-words'>{description}</div>
    </BrandBox>
  );
}
