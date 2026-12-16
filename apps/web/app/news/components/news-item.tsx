'use client';

import {useEffect, useState} from 'react';
import BrandBox from '@/components/brand-box';
import Image from 'next/image';
import PaperBg from '@/public/home/paper.png';
import {Badge} from '@repo/ui/components/ui/badge';
import {cn} from 'cn';
import Link from 'next/link';

export interface INews {
  id: string;
  title: string;
  thumbnailUrl?: string;
  description: string;
  date: string;
}

function NewsItem({id, title, thumbnailUrl, description, date}: INews) {
  const [isExpired, setIsExpired] = useState<boolean | null>(null);
  const day = date?.slice(0, 10) || '';

  useEffect(() => {
    const parsed = day ? new Date(`${day}T00:00:00Z`) : null;
    const valid = parsed !== null && !Number.isNaN(parsed.getTime());
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsExpired(valid ? parsed.getTime() < Date.now() : null);
  }, [day]);

  const parsedDate = day ? new Date(`${day}T00:00:00Z`) : null;
  const isValidDate = parsedDate !== null && !Number.isNaN(parsedDate.getTime());
  const formattedDate = isValidDate
    ? new Intl.DateTimeFormat('ar-EG', {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        timeZone: 'UTC'
      }).format(parsedDate)
    : '';

  const status = isExpired === null ? null : isExpired ? 'منتهي' : 'قادم';
  return (
    <Link href={`/news/${id}`} className='block h-full outline-none'>
      <BrandBox className='flex h-full w-full cursor-pointer flex-col rounded-3xl p-3 transition-all duration-300 group hover:-translate-y-0.5 hover:bg-[#F7F7F7] hover:shadow-[inset_-4px_-4px_10px_rgba(255,255,255,0.749),inset_4px_6px_12px_rgba(28,42,57,0.161)]'>
        <div className='relative flex h-40 items-center justify-center overflow-hidden rounded-xl border border-white/70 bg-gradient-to-br from-[#FFF4CC] via-[#FFF9E6] to-[#F5E0A0] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]'>
          {!thumbnailUrl && <div className='brand-dots pointer-events-none absolute inset-0 opacity-40' />}
          <Image src={thumbnailUrl || PaperBg} alt={title} className={cn('relative h-full w-full', thumbnailUrl ? 'object-cover' : 'object-contain p-3 drop-shadow-md')} />
        </div>

        <div className='flex flex-1 flex-col p-3'>
          <h4 className='mb-2 line-clamp-2 text-lg sm:text-xl font-bold leading-8 text-[#1C2A39] transition-colors group-hover:text-[#0E4E84]'>{title}</h4>

          <p className='line-clamp-2 text-sm leading-6 text-muted-foreground'>{description}</p>

          <div className='mt-auto flex flex-wrap items-center gap-2 pt-3'>
            {status && (
              <Badge size='lg' className={cn('p-2.5 text-sm font-bold', isExpired ? 'bg-destructive/10 text-destructive' : 'bg-[#D6F3E4] text-success')}>
                {status}
              </Badge>
            )}

            {formattedDate && (
              <Badge size='lg' className='bg-[#CFE8F8] p-2.5 text-sm font-bold text-black'>
                {formattedDate}
              </Badge>
            )}
          </div>
        </div>
      </BrandBox>
    </Link>
  );
}

export default NewsItem;
