'use client';
import {Button} from '@repo/ui/components/ui/button';
import {Skeleton} from '@repo/ui/components/ui/skeleton';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {useCallback, useEffect, useState} from 'react';
import {useDebounce} from '@repo/ui/hooks/use-debounce';
import {useSkills} from '@/api/student-infos';

const Filters = () => {
  const searchParams = useSearchParams();
  const [activeTechnology, setActiveTechnology] = useState<string>(searchParams.get('filter') || 'all');
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const {data, isLoading} = useSkills({select: res => res.data});
  const skills = data ?? [];

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveTechnology(searchParams.get('filter') || 'all');
  }, [searchParams]);

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value.trim() === '' || value === 'all') {
        params.delete(name);
      } else {
        params.set(name, value);
      }
      params.delete('page');
      return params.toString();
    },
    [searchParams]
  );

  function FilterChange(type: 'filter', value: string) {
    const queryString = createQueryString(type, value);
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  }

  const activeTechnologyDebounced = useDebounce(activeTechnology);

  useEffect(() => {
    const current = searchParams.get('filter') || 'all';
    if (activeTechnologyDebounced === 'all') {
      if (current !== 'all') FilterChange('filter', 'all');
    } else if (activeTechnologyDebounced !== current) {
      FilterChange('filter', activeTechnologyDebounced);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTechnologyDebounced]);

  if (!isMounted) return null;
  return (
    <div className='-mx-3 my-5 flex flex-nowrap items-center gap-2 overflow-x-auto px-3 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0'>
      <Button onClick={() => setActiveTechnology('all')} variant={activeTechnology === 'all' ? 'website-purple' : 'website-white'} className='shrink-0'>
        الكل
      </Button>
      {isLoading
        ? Array.from({length: 6}).map((_, index) => <Skeleton key={index} className='h-10 w-28 shrink-0 rounded-xl brand-skeleton' />)
        : skills.map(skill => (
            <Button key={skill.id} onClick={() => setActiveTechnology(skill.name)} variant={activeTechnology === skill.name ? 'website-purple' : 'website-white'} className='shrink-0'>
              {skill.name}
            </Button>
          ))}
    </div>
  );
};

export default Filters;
