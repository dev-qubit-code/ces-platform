'use client';
import BrandBox from '@/components/brand-box';
import Input from '@/components/input';
import Select from '@/components/select';
import {Button} from '@repo/ui/components/ui/button';
import {useEffect, useState} from 'react';
import {useDebounce} from '@repo/ui/hooks/use-debounce';
import {useCourseOptions, useTeacherOptions} from '@/hooks/use-catalog-options';

const currentYear = new Date().getFullYear();
const years = [{label: 'الكل', value: 'all'}, ...Array.from({length: 7}, (_, index) => String(currentYear + 1 - index)).map(year => ({label: year, value: year}))];

interface FiltersProps {
  searchParams: URLSearchParams;
  update: (mutate: (params: URLSearchParams) => void) => void;
}

const Filters = ({searchParams, update}: FiltersProps) => {
  const [searchFilter, setSearchFilter] = useState<string>(searchParams.get('search') || '');
  const [courseFilter, setCourseFilter] = useState<string>(searchParams.get('course') || 'all');
  const [lectureFilter, setLectureFilter] = useState(searchParams.get('lecturer') || 'all');
  const [yearFilter, setYearFilter] = useState(searchParams.get('year') || 'all');
  const [isMounted, setIsMounted] = useState(false);

  const {nameOptions: courseOptions, isLoading: isCoursesLoading} = useCourseOptions();
  const {nameOptions: teacherOptions, isLoading: isTeachersLoading, isError: isTeachersError} = useTeacherOptions();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearchFilter(searchParams.get('search') || '');
    setCourseFilter(searchParams.get('course') || 'all');
    setLectureFilter(searchParams.get('lecturer') || 'all');
    setYearFilter(searchParams.get('year') || 'all');
  }, [searchParams]);

  function FilterChange(type: 'search' | 'course' | 'lecturer' | 'year', value: string) {
    update(params => {
      if (value.trim() === '' || value === 'all') {
        params.delete(type);
      } else {
        params.set(type, value);
      }
      params.delete('page');
    });
  }

  function handleClearFilters() {
    setSearchFilter('');
    setCourseFilter('all');
    setLectureFilter('all');
    setYearFilter('all');
    update(params => {
      params.delete('search');
      params.delete('course');
      params.delete('lecturer');
      params.delete('year');
      params.delete('page');
    });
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
        <Button variant={'link'} className={'text-brand-blue'} onClick={handleClearFilters}>
          مسح الكل
        </Button>
      </div>
      {/* Search Filter */}
      <Input label='اسم الملزمة' placeholder='مثلاً: ملخص الشابتر الأول' value={searchFilter} onChange={e => setSearchFilter(e.target.value)} />
      {/* Course Filter */}
      <Select
        label='المادة'
        options={[{label: 'الكل', value: 'all'}, ...courseOptions]}
        placeholder={isCoursesLoading ? 'جاري التحميل...' : 'اختر المادة'}
        value={courseFilter}
        onValueChange={value => {
          setCourseFilter(value);
          FilterChange('course', value);
        }}
      />
      {/* Lecturer Filter */}
      <Select
        label='الدكتور'
        options={[{label: 'الكل', value: 'all'}, ...teacherOptions]}
        placeholder={isTeachersLoading ? 'جاري التحميل...' : isTeachersError ? 'تعذر تحميل قائمة الدكاترة' : 'اختر الدكتور'}
        value={lectureFilter}
        onValueChange={value => {
          setLectureFilter(value);
          FilterChange('lecturer', value);
        }}
      />
      {/* Date Filter */}
      <Select
        label='السنة'
        options={years}
        value={yearFilter}
        onValueChange={value => {
          setYearFilter(value);
          FilterChange('year', value);
        }}
      />
    </BrandBox>
  );
};

export default Filters;
