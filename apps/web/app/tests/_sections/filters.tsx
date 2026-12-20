'use client';
import BrandBox from '@/components/brand-box';
import Input from '@/components/input';
import Select from '@/components/select';
import {Button} from '@repo/ui/components/ui/button';
import {Skeleton} from '@/components/skeleton';
import {useRouter, usePathname} from 'next/navigation';
import {useCallback, useEffect, useState} from 'react';
import {useDebounce} from '@repo/ui/hooks/use-debounce';
import {useTestYears} from '@/lib/api/tests/api';

const testTypes = [
  {label: 'الكل', value: 'all'},
  {label: 'شهري', value: 'monthly'},
  {label: 'نصفي', value: 'midterm'},
  {label: 'نهائي', value: 'final'}
];

interface FiltersProps {
  params: {search?: string; testType?: string; year?: number; page?: number; pageSize?: number};
  updateParams: (patch: Partial<{search?: string; testType?: string; year?: number; page?: number; pageSize?: number}>) => void;
}

const Filters = ({params, updateParams}: FiltersProps) => {
  const [searchFilter, setSearchFilter] = useState<string>(params.search || '');
  const [testFilter, setTestFilter] = useState(params.testType || 'all');
  const [yearFilter, setYearFilter] = useState(params.year ? String(params.year) : 'all');
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const {data, isLoading} = useTestYears({select: res => res.data});
  const yearOptions = [{label: 'الكل', value: 'all'}, ...(data ?? []).sort((a, b) => b - a).map(year => ({label: String(year), value: String(year)}))];

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  // sync local state when params change (e.g., clear filters / back navigation)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearchFilter(params.search || '');
    setTestFilter(params.testType || 'all');
    setYearFilter(params.year ? String(params.year) : 'all');
  }, [params.search, params.testType, params.year]);

  function handleClearFilters() {
    setSearchFilter('');
    setTestFilter('all');
    setYearFilter('all');
    updateParams({search: undefined, testType: 'all', year: undefined, page: 1});
  }

  const searchDebounced = useDebounce(searchFilter);

  useEffect(() => {
    const current = params.search || '';
    if (searchDebounced !== current) {
      updateParams({search: searchDebounced || undefined, page: 1});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchDebounced]);

  if (!isMounted) return null;
  return (
    <BrandBox className='-mx-3 w-[calc(100%+1.5rem)] space-y-4 rounded-none border-x-0 px-4 py-5 md:mx-0 md:w-full md:rounded-2xl md:border-x md:px-5 md:py-4 lg:max-w-80'>
      <div className='flex justify-between items-center mb-4'>
        <h5 className='text-2xl font-bold'>تصفية</h5>
        <Button variant={'link'} className={'text-[#0E4E84]'} onClick={handleClearFilters}>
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
                  updateParams({testType: testType.value, page: 1});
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
            <Skeleton className='h-5 w-16' />
            <Skeleton className='h-11 w-full rounded-xl' />
          </div>
        ) : (
          <Select
            label='السنة'
            options={yearOptions}
            value={yearFilter}
            onValueChange={value => {
              setYearFilter(value);
              updateParams({year: value === 'all' ? undefined : Number(value), page: 1});
            }}
          />
        )}
      </div>
    </BrandBox>
  );
};

export default Filters;
