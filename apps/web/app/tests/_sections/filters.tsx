'use client';
import BrandBox from '@/components/brand-box';
import Input from '@/components/input';
import Select from '@/components/select';
import {Button} from '@repo/ui/components/ui/button';
import {Skeleton} from '@repo/ui/components/ui/skeleton';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {useCallback, useEffect, useState} from 'react';
import {useDebounce} from '@repo/ui/hooks/use-debounce';
import {useTestYears} from '@/api/tests/api';

const testTypes = [
  {label: 'الكل', value: 'all'},
  {label: 'شهري', value: 'monthly'},
  {label: 'نصفي', value: 'midterm'},
  {label: 'نهائي', value: 'final'}
];

const Filters = () => {
  const searchParams = useSearchParams();
  const [searchFilter, setSearchFilter] = useState<string>(searchParams.get('search') || '');
  const [testFilter, setTestFilter] = useState(searchParams.get('testType') || 'all');
  const [yearFilter, setYearFilter] = useState(searchParams.get('year') || 'all');
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const {data, isLoading} = useTestYears({select: res => res.data});
  const yearOptions = [{label: 'الكل', value: 'all'}, ...(data ?? []).sort((a, b) => b - a).map(year => ({label: String(year), value: String(year)}))];

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearchFilter(searchParams.get('search') || '');
    setTestFilter(searchParams.get('testType') || 'all');
    setYearFilter(searchParams.get('year') || 'all');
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

  function FilterChange(type: 'search' | 'testType' | 'year', value: string) {
    const queryString = createQueryString(type, value);
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  }

  function handleClearFilters() {
    setSearchFilter('');
    setTestFilter('all');
    setYearFilter('all');
    router.push(pathname);
  }

  const searchDebounced = useDebounce(searchFilter);

  useEffect(() => {
    const current = searchParams.get('search') || '';
    if (searchDebounced !== current) FilterChange('search', searchDebounced);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchDebounced]);

  if (!isMounted) return null;
  return (
    <BrandBox className='-mx-3 w-[calc(100%+1.5rem)] space-y-4 rounded-none border-x-0 px-4 py-5 md:mx-0 md:w-full md:rounded-2xl md:border-x md:px-5 md:py-4 lg:max-w-80'>
      <div className='flex justify-between items-center mb-4'>
        <h5 className='text-2xl font-bold'>تصفية</h5>
        <Button variant={'link'} className={'text-[#1468AE]'} onClick={handleClearFilters}>
          مسح الكل
        </Button>
      </div>
      {/* Search Filter */}
      <Input label='اسم المادة' placeholder='مثلاً: هياكل البيانات' value={searchFilter} onChange={e => setSearchFilter(e.target.value)} />
      {/* Level test type */}
      <div className='flex flex-col gap-2'>
        <label className='text-base leading-4.75 font-bold text-[#1C2A39]'>نوع الاختبار</label>
        <div>
          {testTypes.map(testType => {
            return (
              <Button
                key={testType.value}
                onClick={() => {
                  setTestFilter(testType.value);
                  FilterChange('testType', testType.value);
                }}
                variant={testFilter === testType.value ? 'website-primary' : 'website-white'}
                className='mr-2 mb-2 rounded-xl'
              >
                {testType.label}
              </Button>
            );
          })}
        </div>
      </div>
      {/* Date Filter */}
      <div>
        {isLoading ? (
          <div className='space-y-2'>
            <Skeleton className='h-5 w-16 brand-skeleton' />
            <Skeleton className='h-11 w-full rounded-xl brand-skeleton' />
          </div>
        ) : (
          <Select
            label='السنة'
            options={yearOptions}
            value={yearFilter}
            onValueChange={value => {
              setYearFilter(value);
              FilterChange('year', value);
            }}
          />
        )}
      </div>
    </BrandBox>
  );
};

export default Filters;
