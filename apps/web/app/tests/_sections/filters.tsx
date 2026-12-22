'use client';
import BrandBox from '@/components/brand-box';
import Select from '@/components/select';
import {Button} from '@repo/ui/components/ui/button';
import {Skeleton} from '@/components/skeleton';
import {useEffect, useState} from 'react';
import {useTestYears} from '@/lib/api/tests/api';
import {useCourseOptions} from '@/hooks/use-catalog-options';
import {IconX} from '@tabler/icons-react';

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
  const [courseFilter, setCourseFilter] = useState<string>(params.search || 'all');
  const [testFilter, setTestFilter] = useState(params.testType || 'all');
  const [yearFilter, setYearFilter] = useState(params.year ? String(params.year) : 'all');
  const [isMounted, setIsMounted] = useState(false);
  const {data, isLoading} = useTestYears({select: res => res.data});
  const {nameOptions: courseOptions, isLoading: isCoursesLoading} = useCourseOptions();
  const yearOptions = [{label: 'الكل', value: 'all'}, ...(data ?? []).sort((a, b) => b - a).map(year => ({label: String(year), value: String(year)}))];

  const courseNames = courseOptions.map(option => option.value);
  const isKnownCourse = courseFilter === 'all' || courseNames.includes(courseFilter);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  // sync local state when params change (e.g., clear filters / back navigation)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCourseFilter(params.search || 'all');
    setTestFilter(params.testType || 'all');
    setYearFilter(params.year ? String(params.year) : 'all');
  }, [params.search, params.testType, params.year]);

  function handleClearFilters() {
    setCourseFilter('all');
    setTestFilter('all');
    setYearFilter('all');
    updateParams({search: undefined, testType: 'all', year: undefined, page: 1});
  }

  if (!isMounted) return null;
  return (
    <BrandBox className='-mx-3 w-[calc(100%+1.5rem)] space-y-4 rounded-none border-x-0 px-4 py-5 md:mx-0 md:w-full md:rounded-2xl md:border-x md:px-5 md:py-4 lg:max-w-80'>
      <div className='flex justify-between items-center mb-4'>
        <h5 className='text-2xl font-bold'>تصفية</h5>
        <Button variant={'link'} className={'text-brand-blue'} onClick={handleClearFilters}>
          مسح الكل
        </Button>
      </div>
      {/* Course Filter */}
      {isCoursesLoading ? (
        <div className='space-y-2'>
          <Skeleton className='h-5 w-16' />
          <Skeleton className='h-11 w-full rounded-xl' />
        </div>
      ) : (
        <div className='space-y-2'>
          <Select
            label='المادة'
            options={[{label: 'الكل', value: 'all'}, ...courseOptions]}
            placeholder='اختر المادة'
            value={isKnownCourse ? courseFilter : 'all'}
            onValueChange={value => {
              setCourseFilter(value);
              updateParams({search: value === 'all' ? undefined : value, page: 1});
            }}
          />
          {!isKnownCourse && (
            <div className='flex items-center justify-between gap-2 rounded-xl bg-brand-mist px-3 py-2 text-sm text-brand-navy'>
              <span className='min-w-0 truncate'>
                بحث: <span className='font-bold'>{courseFilter}</span>
              </span>
              <button
                type='button'
                aria-label='مسح البحث'
                onClick={() => {
                  setCourseFilter('all');
                  updateParams({search: undefined, page: 1});
                }}
                className='shrink-0 cursor-pointer text-brand-navy/50 hover:text-brand-navy'
              >
                <IconX size={15} />
              </button>
            </div>
          )}
        </div>
      )}
      {/* Level test type */}
      <div className='flex flex-col gap-2'>
        <label className='text-base leading-4.75 font-bold text-brand-navy'>نوع الاختبار</label>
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
