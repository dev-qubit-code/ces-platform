'use client';
import Input from '@/components/input';
import {Button} from '@repo/ui/components/ui/button';
import {useRouter, useSearchParams} from 'next/navigation';
import React, {useEffect, useState} from 'react';
import {IconSearch} from '@tabler/icons-react';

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
    <form
      onSubmit={handleSubmit}
      className='flex h-13 w-full max-w-[440px] items-center gap-1.5 rounded-xl border border-white/10 bg-[#0d1621]/85 p-1.5 backdrop-blur-md transition-shadow focus-within:shadow-[0_0_0_2px_rgba(212,167,44,0.4)]'
    >
      <span className='ps-2 text-white/40' aria-hidden='true'>
        <IconSearch size={18} />
      </span>
      <Input
        value={search}
        onChange={e => setSearch(e.target.value)}
        unstyled
        placeholder='ابحث بالاسم أو المادة...'
        aria-label='بحث'
        className='min-w-0 flex-1 text-[15px] text-white placeholder:text-white/40'
      />
      <Button
        className='h-9 shrink-0 rounded-[10px] border-0 bg-brand-gold px-5 text-sm font-bold text-brand-navy shadow-none transition-colors hover:bg-[#c79a24]'
        type='submit'
      >
        ابحث
      </Button>
    </form>
  );
};

export default BannerSearch;
