'use client';
import {Button} from '@repo/ui/components/ui/button';
import {Skeleton} from '@/components/skeleton';
import {useEffect, useMemo, useState} from 'react';
import {useDebounce} from '@repo/ui/hooks/use-debounce';
import {useSkills} from '@/lib/api/student-infos';
import {IconChevronDown, IconChevronUp, IconSearch, IconSparkles, IconX} from '@tabler/icons-react';
import {cn} from 'cn';

const COLLAPSED_COUNT = 12;

interface FiltersProps {
  searchParams: URLSearchParams;
  update: (mutate: (params: URLSearchParams) => void) => void;
}

const Filters = ({searchParams, update}: FiltersProps) => {
  const [activeTechnology, setActiveTechnology] = useState<string>(searchParams.get('filter') || 'all');
  const [skillQuery, setSkillQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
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

  function FilterChange(value: string) {
    update(params => {
      if (value.trim() === '' || value === 'all') {
        params.delete('filter');
      } else {
        params.set('filter', value);
      }
      params.delete('page');
    });
  }

  const activeTechnologyDebounced = useDebounce(activeTechnology);

  useEffect(() => {
    const current = searchParams.get('filter') || 'all';
    if (activeTechnologyDebounced === 'all') {
      if (current !== 'all') FilterChange('all');
    } else if (activeTechnologyDebounced !== current) {
      FilterChange(activeTechnologyDebounced);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTechnologyDebounced]);

  const visibleSkills = useMemo(() => {
    const query = skillQuery.trim().toLowerCase();
    const matched = query ? skills.filter(skill => skill.name.toLowerCase().includes(query)) : skills;
    if (isExpanded || query) return matched;
    return matched.slice(0, COLLAPSED_COUNT);
  }, [skills, skillQuery, isExpanded]);

  const hiddenCount = Math.max(0, skills.length - COLLAPSED_COUNT);

  if (!isMounted) return null;

  return (
    <section aria-label='تصفية حسب التقنية' className='my-6 rounded-2xl border border-brand-navy/10 bg-white/70 p-3 shadow-[var(--shadow-card)] backdrop-blur-sm sm:p-4'>
      <div className='mb-3 flex flex-wrap items-center justify-between gap-2'>
        <div className='flex items-center gap-2 text-brand-navy'>
          <span className='grid size-8 place-items-center rounded-lg bg-brand-paper text-brand-blue'>
            <IconSparkles size={16} aria-hidden='true' />
          </span>
          <span className='text-base font-bold'>التقنيات</span>
          {!isLoading && skills.length > 0 && <span className='rounded-full bg-brand-mist px-2 py-0.5 text-xs font-bold text-brand-blue'>{skills.length}</span>}
        </div>

        <div className='relative flex h-9 w-full items-center rounded-xl bg-brand-mist px-3 sm:w-56'>
          <IconSearch size={15} className='shrink-0 text-brand-navy/45' aria-hidden='true' />
          <input
            type='search'
            value={skillQuery}
            onChange={event => setSkillQuery(event.target.value)}
            placeholder='ابحث عن تقنية'
            aria-label='ابحث عن تقنية'
            className='h-full w-full bg-transparent px-2 text-sm text-brand-navy outline-none placeholder:text-brand-navy/40'
          />
          {skillQuery && (
            <button type='button' onClick={() => setSkillQuery('')} aria-label='مسح البحث' className='shrink-0 cursor-pointer text-brand-navy/45 hover:text-brand-navy'>
              <IconX size={14} />
            </button>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className='flex flex-wrap gap-2'>
          {Array.from({length: 8}).map((_, index) => (
            <Skeleton key={index} className='h-8 w-20 rounded-full' />
          ))}
        </div>
      ) : skills.length === 0 ? (
        <p className='py-3 text-sm text-brand-navy/55'>لا توجد تقنيات مسجّلة حاليًا.</p>
      ) : (
        <>
          <div className='flex flex-wrap gap-2'>
            <SkillChip active={activeTechnology === 'all'} onClick={() => setActiveTechnology('all')}>
              الكل
            </SkillChip>
            {visibleSkills.map(skill => (
              <SkillChip key={skill.id} active={activeTechnology === skill.name} onClick={() => setActiveTechnology(skill.name)}>
                {skill.name}
              </SkillChip>
            ))}
            {visibleSkills.length === 0 && <p className='py-2 text-sm text-brand-navy/55'>لا توجد تقنية بهذا الاسم.</p>}
          </div>

          {!skillQuery && hiddenCount > 0 && (
            <button
              type='button'
              onClick={() => setIsExpanded(prev => !prev)}
              className='mt-3 inline-flex cursor-pointer items-center gap-1 rounded-lg px-1 py-1 text-sm font-bold text-brand-blue transition-colors hover:text-brand-navy'
            >
              {isExpanded ? (
                <>
                  عرض أقل <IconChevronUp size={15} aria-hidden='true' />
                </>
              ) : (
                <>
                  عرض كل التقنيات (+{hiddenCount}) <IconChevronDown size={15} aria-hidden='true' />
                </>
              )}
            </button>
          )}
        </>
      )}
    </section>
  );
};

function SkillChip({active, onClick, children}: {active: boolean; onClick: () => void; children: React.ReactNode}) {
  return (
    <Button
      type='button'
      onClick={onClick}
      aria-pressed={active}
      variant={active ? 'website-purple' : 'website-white'}
      className={cn('h-8 shrink-0 rounded-full px-3.5 text-sm font-bold transition-colors', !active && 'text-brand-navy')}
    >
      {children}
    </Button>
  );
}

export default Filters;
