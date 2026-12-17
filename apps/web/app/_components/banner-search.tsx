'use client';
import Input, {InputClassName} from '@/components/input';
import {Button} from '@repo/ui/components/ui/button';
import {cn} from 'cn';
import {useRouter, useSearchParams} from 'next/navigation';
import React, {useEffect, useState} from 'react';

interface BannerSearchProps {
  path: string;
}
const BannerSearch = ({path}: BannerSearchProps) => {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const router = useRouter();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!path) return;
    const url = new URLSearchParams(searchParams.toString());
    const value = search.trim();
    if (value) {
      url.set('search', value);
    } else {
      url.delete('search');
    }
    url.delete('page');
    const queryString = url.toString();
    router.push(queryString ? `/${path}?${queryString}` : `/${path}`);
  }

  return (
    <form onSubmit={handleSubmit} className={cn('w-full max-w-150 flex items-center relative p-2', InputClassName)}>
      <Input value={search} onChange={e => setSearch(e.target.value)} unstyled placeholder='ابحث...' aria-label='بحث' className='min-w-0 flex-1' />
      <Button className='w-20 shrink-0' type='submit'>
        ابحث
      </Button>
    </form>
  );
};

export default BannerSearch;
