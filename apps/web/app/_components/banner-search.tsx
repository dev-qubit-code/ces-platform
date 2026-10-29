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
  useEffect(() => {
    if (search == '') {
      const url = new URLSearchParams(searchParams.toString());
      url.delete('search');
      router.push(`/${path}?${url.toString()}`);
    }
  }, [path, search]);
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!path) return;
    const url = new URLSearchParams(searchParams.toString());
    url.set('search', search);
    router.push(`/${path}?${url.toString()}`);
  }
  return (
    <form onSubmit={handleSubmit} className={cn('max-w-150 flex items-center relative p-2', InputClassName)}>
      <Input value={search} onChange={e => setSearch(e.target.value)} unstyled />
      <Button className='w-20'>ابحث</Button>
    </form>
  );
};

export default BannerSearch;
