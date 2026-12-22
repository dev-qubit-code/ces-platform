'use client';

import {useEffect, useState} from 'react';
import Image from 'next/image';
import PaperBg from '@/public/home/paper.png';
import {cn} from 'cn';
import Link from 'next/link';
import {IconCalendarEvent} from '@tabler/icons-react';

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
    <Link
      href={`/news/${id}`}
      className='group block h-full rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2'
    >
      <article className='rounded-3xl bg-white shadow-card flex h-full w-full flex-col p-2.5 transition-shadow duration-200 group-hover:shadow-lift'>
        <div className='relative flex h-44 items-center justify-center overflow-hidden rounded-[18px] bg-brand-paper'>
          <Image
            src={thumbnailUrl || PaperBg}
            alt={title}
            className={cn('h-full w-full', thumbnailUrl ? 'object-cover' : 'object-contain p-6')}
          />
        </div>

        <div className='flex flex-1 flex-col px-3 pb-3 pt-5'>
          <h4 className='mb-2 line-clamp-2 text-lg font-bold leading-8 text-brand-navy transition-colors group-hover:text-brand-blue'>
            {title}
          </h4>

          <p className='line-clamp-2 text-sm leading-7 text-brand-navy/60'>{description}</p>

          <div className='mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-brand-navy/8 pt-4 text-xs'>
            <div className='flex flex-wrap items-center gap-3 text-brand-navy/55'>
              {formattedDate && (
                <span className='inline-flex items-center gap-1.5 font-mono'>
                  <IconCalendarEvent size={14} aria-hidden='true' />
                  {formattedDate}
                </span>
              )}
              {status && (
                <span className={cn('inline-flex items-center gap-1.5 font-medium', isExpired ? 'text-brand-navy/50' : 'text-brand-blue')}>
                  <span className={cn('size-1.5 rounded-full', isExpired ? 'bg-brand-navy/30' : 'bg-brand-blue')} aria-hidden='true' />
                  {status}
                </span>
              )}
            </div>
            <span className='font-semibold text-brand-blue'>التفاصيل</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default NewsItem;
