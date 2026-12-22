'use client';
import Input, {InputClassName} from '@/components/input';
import {Button} from '@repo/ui/components/ui/button';
import {cn} from 'cn';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {useDebounce} from '@repo/ui/hooks/use-debounce';
import {useNotes} from '@/lib/api/notes/api';
import {useStudentInfos} from '@/lib/api/student-infos';
import {useTests} from '@/lib/api/tests/api';
import {TEST_STATUS} from '@/enum/test-status.enum';

interface BannerSearchProps {
  path: string;
}

const BannerSearch = ({path}: BannerSearchProps) => {
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const containerRef = useRef<HTMLFormElement>(null);
  const debounced = useDebounce(search, 300);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearch(new URLSearchParams(window.location.search).get('search') || '');
  }, []);

  const enabled = debounced.trim().length >= 2;

  const notesQuery = useNotes(
    {page: 1, pageSize: 8, search: debounced.trim()},
    {enabled: path === 'memoirs' && enabled, select: res => res.data}
  );
  const studentsQuery = useStudentInfos(
    {page: 1, pageSize: 8, search: debounced.trim()},
    {enabled: path === 'students' && enabled, select: res => res.data}
  );
  const testsQuery = useTests(
    {page: 1, pageSize: 8, search: debounced.trim(), Status: TEST_STATUS.approved},
    {enabled: path === 'tests' && enabled, select: res => res.data}
  );

  const suggestions = useMemo<string[]>(() => {
    let items: string[] = [];
    if (path === 'memoirs') {
      items = (notesQuery.data?.items ?? []).map(item => item.name);
    } else if (path === 'students') {
      items = (studentsQuery.data?.items ?? []).map(item => item.name);
    } else if (path === 'tests') {
      items = (testsQuery.data?.items ?? []).map(item => item.course);
    }
    return Array.from(new Set(items.map(value => value.trim()).filter(Boolean))).slice(0, 8);
  }, [path, notesQuery.data, studentsQuery.data, testsQuery.data]);

  const isLoading =
    (path === 'memoirs' && notesQuery.isFetching) ||
    (path === 'students' && studentsQuery.isFetching) ||
    (path === 'tests' && testsQuery.isFetching);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  const safeHighlighted = suggestions.length > 0 ? Math.min(highlighted, suggestions.length - 1) : 0;

  function navigate(value: string) {
    if (!path) return;
    const trimmed = value.trim();
    if (!trimmed) return;
    setSearch(trimmed);
    const url = new URLSearchParams(window.location.search);
    url.set('search', trimmed);
    url.delete('page');
    const queryString = url.toString();
    window.location.assign(queryString ? `/${path}?${queryString}` : `/${path}`);
    setOpen(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (open && suggestions[safeHighlighted]) {
      navigate(suggestions[safeHighlighted]);
      return;
    }
    if (!path) return;
    const url = new URLSearchParams(window.location.search);
    const value = search.trim();
    if (value) {
      url.set('search', value);
    } else {
      url.delete('search');
    }
    url.delete('page');
    const queryString = url.toString();
    window.location.assign(queryString ? `/${path}?${queryString}` : `/${path}`);
    setOpen(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || suggestions.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlighted(prev => (prev + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlighted(prev => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  return (
    <form ref={containerRef} onSubmit={handleSubmit} className={cn('w-full max-w-150 flex items-center relative p-2', InputClassName)}>
      <div className='relative flex-1 min-w-0'>
        <Input
          value={search}
          onChange={e => {
            const value = e.target.value;
            setSearch(value);
            if (value.trim().length >= 2) {
              setOpen(true);
            } else {
              setOpen(false);
            }
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (suggestions.length > 0) setOpen(true);
          }}
          unstyled
          placeholder='ابحث...'
          aria-label='بحث'
          aria-autocomplete='list'
          aria-expanded={open}
          className='min-w-0 flex-1'
          autoComplete='off'
        />
        {open && (suggestions.length > 0 || isLoading) && (
          <div className='absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-2xl border border-brand-navy/10 bg-white shadow-[0_18px_40px_-24px_rgba(14,78,132,0.45)]'>
            {isLoading && suggestions.length === 0 ? (
              <div className='px-4 py-3 text-sm text-brand-navy/55'>جارٍ البحث...</div>
            ) : (
              <ul role='listbox' className='max-h-64 overflow-y-auto p-1'>
                {suggestions.map((suggestion, index) => (
                  <li key={`${suggestion}-${index}`} role='option' aria-selected={index === safeHighlighted}>
                    <button
                      type='button'
                      onMouseEnter={() => setHighlighted(index)}
                      onClick={() => navigate(suggestion)}
                      className={cn(
                        'flex w-full items-center gap-2 rounded-xl px-3 py-2 text-right text-sm transition-colors',
                        index === safeHighlighted ? 'bg-brand-paper font-bold text-brand-blue' : 'text-brand-navy hover:bg-brand-mist'
                      )}
                    >
                      <span className='truncate'>{suggestion}</span>
                    </button>
                  </li>
                ))}
                {suggestions.length === 0 && !isLoading && (
                  <li className='px-3 py-4 text-center text-sm text-brand-navy/55'>لا توجد اقتراحات</li>
                )}
              </ul>
            )}
          </div>
        )}
      </div>
      <Button className='w-20 shrink-0' type='submit'>
        ابحث
      </Button>
    </form>
  );
};

export default BannerSearch;
