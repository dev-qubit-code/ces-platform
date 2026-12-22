'use client';

import {useEffect, useRef, useState} from 'react';
import {gsap} from 'gsap';
import {IconArrowLeft, IconBook2, IconDownload, IconFileText, IconSearch, IconUpload, IconUsersGroup} from '@tabler/icons-react';
import {cn} from 'cn';

type TabId = 'tests' | 'memoirs' | 'students' | 'upload';

const tabItems: {id: TabId; label: string; hint: string}[] = [
  {id: 'tests', label: 'الاختبارات', hint: 'اختبار'},
  {id: 'memoirs', label: 'الملازم', hint: 'ملزمة'},
  {id: 'students', label: 'دليل الطلاب', hint: 'طالب'},
  {id: 'upload', label: 'ارفع محتوى', hint: 'رفع'}
];

const mockExams = [
  {title: 'نظم التشغيل', meta: 'الفصل الأول', type: 'نهائي'},
  {title: 'هياكل البيانات', meta: 'الفصل الثاني', type: 'نهائي'},
  {title: 'قواعد البيانات', meta: 'الفصل الأول', type: 'نصفي'},
  {title: 'شبكات الحاسوب', meta: 'الفصل الثاني', type: 'نهائي'},
  {title: 'هندسة البرمجيات', meta: 'الفصل الأول', type: 'شهري'},
  {title: 'تحليل الخوارزميات', meta: 'الفصل الثاني', type: 'نصفي'}
];

const mockNotes = [
  {title: 'ملخص نظم التشغيل', meta: 'PDF · 24 صفحة'},
  {title: 'شرائح قواعد البيانات', meta: 'PDF · 48 صفحة'},
  {title: 'مذكرة هياكل البيانات', meta: 'PDF · 32 صفحة'},
  {title: 'ملخص شبكات الحاسوب', meta: 'PDF · 18 صفحة'}
];

const mockProjects = [
  {title: 'نظام حضور بالباركود', tags: ['Next.js', 'قاعدة بيانات'], initials: 'م'},
  {title: 'لعبة تعليمية للأطفال', tags: ['Unity', 'C#'], initials: 'ط'},
  {title: 'لوحة تحكم للمكتبة', tags: ['React', 'API'], initials: 'ط'}
];

const scCard = 'sc-card transition-[transform,box-shadow] duration-300 ease-out-quart hover:-translate-y-0.5 hover:shadow-lift';

const typeTone: Record<string, string> = {
  نهائي: 'bg-brand-navy text-white',
  نصفي: 'bg-brand-blue/10 text-brand-blue',
  شهري: 'bg-brand-gold/16 text-brand-navy'
};

function WindowNav({active}: {active: TabId}) {
  return (
    <div className='flex items-center justify-between gap-3 border-b border-brand-navy/8 px-4 py-3 sm:px-6'>
      <div className='flex items-center gap-2.5'>
        <span className='grid size-7 place-items-center rounded-lg bg-brand-navy text-[10px] font-bold text-brand-gold' dir='ltr'>
          CES
        </span>
        <span className='text-[12px] font-semibold text-brand-navy sm:text-[13px]'>جمعية هندسة الحاسوب</span>
      </div>
      <div className='hidden items-center gap-1 text-[12px] text-brand-navy/50 md:flex'>
        {tabItems.slice(0, 3).map(item => (
          <span
            key={item.id}
            className={cn(
              'rounded-lg px-3 py-1.5 transition-colors',
              active === item.id ? 'bg-brand-mist font-semibold text-brand-navy' : 'hover:text-brand-navy'
            )}
          >
            {item.label}
          </span>
        ))}
      </div>
      <span className='inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-navy px-3 py-1.5 text-[11px] font-semibold text-white'>
        <IconUpload size={12} className='text-brand-gold' aria-hidden='true' />
        ارفع محتوى
      </span>
    </div>
  );
}

function SearchRow() {
  return (
    <div className='flex flex-wrap items-center justify-between gap-2.5 px-4 pb-1 sm:px-6'>
      <span className='inline-flex h-9 min-w-0 flex-1 items-center gap-2 rounded-xl bg-white px-3 text-[12px] text-brand-navy/40 shadow-card sm:max-w-64'>
        <IconSearch size={14} className='shrink-0 text-brand-navy/45' aria-hidden='true' />
        ابحث باسم المادة...
      </span>
      <div className='flex items-center gap-1.5'>
        <span className='rounded-full bg-brand-navy px-3 py-1.5 text-[11px] font-semibold text-white'>كل السنوات</span>
        <span className='rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-brand-navy/60 shadow-card'>نهائي</span>
        <span className='hidden rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-brand-navy/60 shadow-card sm:inline'>نصفي</span>
      </div>
    </div>
  );
}

function TestsMock() {
  return (
    <>
      <WindowNav active='tests' />
      <div className='flex min-h-0 flex-1 flex-col gap-4 bg-brand-paper px-4 py-4 sm:px-6 sm:py-5'>
        <SearchRow />
        <div className='grid min-h-0 flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3'>
          {mockExams.map(exam => (
            <article
              key={exam.title}
              className={`${scCard} flex flex-col rounded-2xl bg-white p-3.5 shadow-card`}
            >
              <div className='flex items-start justify-between gap-2'>
                <span className='grid size-8 place-items-center rounded-xl bg-brand-mist text-brand-blue'>
                  <IconFileText size={15} aria-hidden='true' />
                </span>
                <span className={cn('rounded-md px-2 py-0.5 text-[10px] font-semibold', typeTone[exam.type] ?? 'bg-brand-mist text-brand-blue')}>
                  {exam.type}
                </span>
              </div>
              <span className='mt-3 text-[12.5px] font-semibold leading-5 text-brand-navy sm:text-[14px]'>{exam.title}</span>
              <span className='mt-0.5 text-[11px] text-brand-navy/45'>{exam.meta}</span>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

function MemoirsMock() {
  return (
    <>
      <WindowNav active='memoirs' />
      <div className='flex min-h-0 flex-1 flex-col gap-4 bg-brand-paper px-4 py-4 sm:px-6 sm:py-5'>
        <SearchRow />
        <div className='grid min-h-0 flex-1 gap-2.5 sm:grid-cols-2 sm:gap-3'>
          {mockNotes.map(note => (
            <article key={note.title} className={`${scCard} flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-card`}>
              <span className='grid size-10 shrink-0 place-items-center rounded-xl bg-brand-gold/16 text-brand-navy'>
                <IconBook2 size={17} aria-hidden='true' />
              </span>
              <span className='min-w-0 flex-1'>
                <span className='block truncate text-[12.5px] font-semibold text-brand-navy sm:text-[14px]'>{note.title}</span>
                <span className='mt-0.5 block text-[11px] text-brand-navy/45'>{note.meta}</span>
              </span>
              <span className='grid size-8 shrink-0 place-items-center rounded-xl bg-brand-navy text-white'>
                <IconDownload size={14} aria-hidden='true' />
              </span>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

function StudentsMock() {
  return (
    <>
      <WindowNav active='students' />
      <div className='flex min-h-0 flex-1 flex-col gap-4 bg-brand-paper px-4 py-4 sm:px-6 sm:py-5'>
        <SearchRow />
        <div className='grid min-h-0 flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3'>
          {mockProjects.map(project => (
            <article key={project.title} className={`${scCard} flex flex-col rounded-2xl bg-white p-3.5 shadow-card`}>
              <span className='grid size-9 place-items-center rounded-full bg-brand-navy text-[12px] font-bold text-brand-gold'>{project.initials}</span>
              <span className='mt-2.5 text-[12.5px] font-semibold leading-5 text-brand-navy sm:text-[14px]'>{project.title}</span>
              <div className='mt-auto flex flex-wrap gap-1 pt-2'>
                {project.tags.map(tag => (
                  <span key={tag} className='rounded-md bg-brand-mist px-2 py-0.5 text-[10px] font-semibold text-brand-blue'>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
          <div className='hidden flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-navy/15 p-3 text-center text-brand-navy/45 sm:flex'>
            <IconUsersGroup size={20} aria-hidden='true' />
            <span className='text-[11px] leading-5'>أعمال طلاب القسم في مكان واحد</span>
          </div>
        </div>
      </div>
    </>
  );
}

function UploadMock() {
  return (
    <>
      <WindowNav active='upload' />
      <div className='flex min-h-0 flex-1 flex-col gap-4 bg-brand-paper px-4 py-4 sm:px-6 sm:py-5'>
        <SearchRow />
        <div className='grid min-h-0 flex-1 gap-3 sm:grid-cols-[1.15fr_1fr]'>
          <div className='flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-dashed border-brand-navy/20 bg-white p-4 text-center'>
            <span className='grid size-11 place-items-center rounded-2xl bg-brand-mist text-brand-blue'>
              <IconUpload size={19} aria-hidden='true' />
            </span>
            <span className='text-[13px] font-semibold text-brand-navy'>اسحب الصور هنا أو اختر ملفاً</span>
            <span className='text-[11px] text-brand-navy/45'>JPG · PNG · PDF</span>
          </div>
          <div className='flex flex-col gap-2.5'>
            <div className='rounded-2xl bg-white p-3.5 shadow-card'>
              <span className='block text-[11px] text-brand-navy/45'>نوع المحتوى</span>
              <span className='mt-2 flex gap-1.5'>
                <span className='rounded-full bg-brand-navy px-2.5 py-1 text-[10px] font-semibold text-white'>اختبار</span>
                <span className='rounded-full bg-brand-mist px-2.5 py-1 text-[10px] font-medium text-brand-navy/60'>ملزمة</span>
              </span>
            </div>
            <div className='rounded-2xl bg-white p-3.5 shadow-card'>
              <span className='block text-[11px] text-brand-navy/45'>اسم المادة</span>
              <span className='mt-2 block rounded-lg bg-brand-paper px-2.5 py-2 text-[11px] text-brand-navy/60'>نظم التشغيل</span>
            </div>
            <span className='mt-auto inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-brand-navy text-[12.5px] font-semibold text-white'>
              إرسال للمراجعة
              <IconArrowLeft size={13} className='text-brand-gold' aria-hidden='true' />
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export default function SectionsShowcase() {
  const [active, setActive] = useState<TabId>('tests');
  const tabsRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);
  const panelsRef = useRef<Record<TabId, HTMLDivElement | null>>({tests: null, memoirs: null, students: null, upload: null});

  const placeChip = (id: TabId, animate: boolean) => {
    const wrap = tabsRef.current;
    const chip = chipRef.current;
    if (!wrap || !chip) return;
    const tab = wrap.querySelector<HTMLButtonElement>(`[data-tab="${id}"]`);
    if (!tab) return;
    const wrapRect = wrap.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    const left = tabRect.left - wrapRect.left;
    if (animate) {
      gsap.to(chip, {x: left, width: tabRect.width, duration: 0.28, ease: 'power3.out'});
    } else {
      gsap.set(chip, {x: left, width: tabRect.width});
    }
  };

  useEffect(() => {
    placeChip('tests', false);
    const onResize = () => placeChip(active, false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function select(id: TabId) {
    if (id === active) return;
    const prior = active;
    setActive(id);
    placeChip(id, true);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const panel = panelsRef.current[id];
    const prevPanel = panelsRef.current[prior];
    if (panel && !reduce) {
      gsap.fromTo(panel, {opacity: 0, y: 14}, {opacity: 1, y: 0, duration: 0.45, ease: 'power3.out'});
      const items = panel.querySelectorAll<HTMLElement>('.sc-card');
      if (items.length) {
        gsap.fromTo(
          items,
          {y: 18, opacity: 0},
          {y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.045, delay: 0.05, clearProps: 'transform,opacity'}
        );
      }
    }
    if (prevPanel) {
      gsap.set(prevPanel, {clearProps: 'opacity,transform'});
    }
  }

  return (
    <div>
      <div
        ref={tabsRef}
        role='tablist'
        aria-label='أقسام الموقع'
        className='relative isolate mx-auto mb-5 flex w-fit max-w-full gap-0.5 rounded-[13px] bg-white/50 p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.55)]'
      >
        <span
          ref={chipRef}
          className='tabs-chip pointer-events-none absolute top-1 bottom-1 left-0 rounded-[9px] bg-white shadow-[0_0_0_1px_rgba(28,42,57,0.05),0_2px_6px_-2px_rgba(14,78,132,0.25)]'
          aria-hidden='true'
        />
        {tabItems.map(tab => (
          <button
            key={tab.id}
            type='button'
            role='tab'
            data-tab={tab.id}
            aria-selected={active === tab.id}
            aria-controls={`showcase-${tab.id}`}
            onClick={() => select(tab.id)}
            className='relative z-[1] inline-flex h-[34px] cursor-pointer items-center justify-center rounded-[10px] px-3.5 text-sm font-medium whitespace-nowrap text-brand-navy/66 transition-colors duration-150 ease-out-quart hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue'
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className='relative overflow-hidden rounded-[26px] bg-white/68 p-1.5 shadow-[0_0_0_1px_rgba(255,255,255,0.5),0_1px_2px_rgba(28,42,57,0.05),0_40px_90px_-40px_rgba(14,78,132,0.55)] backdrop-blur-[16px]'>
        <div className='relative h-[400px] overflow-hidden rounded-[20px] bg-white shadow-[0_0_0_1px_rgba(28,42,57,0.06)] sm:h-[480px] lg:h-[581px]'>
          {tabItems.map(tab => (
            <div
              key={tab.id}
              id={`showcase-${tab.id}`}
              role='tabpanel'
              ref={el => {
                panelsRef.current[tab.id] = el;
              }}
              className={cn(
                'absolute inset-0 flex flex-col transition-opacity duration-200',
                active === tab.id ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
              )}
            >
              {tab.id === 'tests' && <TestsMock />}
              {tab.id === 'memoirs' && <MemoirsMock />}
              {tab.id === 'students' && <StudentsMock />}
              {tab.id === 'upload' && <UploadMock />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
