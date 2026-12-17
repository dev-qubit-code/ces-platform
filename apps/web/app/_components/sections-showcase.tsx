'use client';

import {useEffect, useRef, useState} from 'react';
import {gsap} from 'gsap';
import {IconArrowLeft, IconBook2, IconDownload, IconFileText, IconSearch, IconUpload, IconUsersGroup} from '@tabler/icons-react';
import {cn} from 'cn';

const tabs = [
  {id: 'tests', label: 'الاختبارات'},
  {id: 'memoirs', label: 'الملازم'},
  {id: 'students', label: 'دليل الطلاب'},
  {id: 'upload', label: 'الرفع'}
] as const;

type TabId = (typeof tabs)[number]['id'];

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

function MockNav({active}: {active: string}) {
  return (
    <div className='flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-[var(--shadow-card)] sm:px-4'>
      <span className='flex items-center gap-1.5 text-[11px] font-bold text-brand-navy'>
        <span className='size-4 rounded-full bg-brand-navy' />
        جمعية هندسة الحاسوب
      </span>
      <span className='hidden items-center gap-4 text-[11px] text-brand-navy/50 sm:flex'>
        <span className={active === 'tests' ? 'font-semibold text-brand-navy' : undefined}>الاختبارات</span>
        <span className={active === 'memoirs' ? 'font-semibold text-brand-navy' : undefined}>الملازم</span>
        <span className={active === 'students' ? 'font-semibold text-brand-navy' : undefined}>دليل الطلاب</span>
      </span>
      <span className='rounded-lg bg-brand-navy px-2.5 py-1 text-[10px] font-semibold text-white'>ارفع محتوى</span>
    </div>
  );
}

function TestsMock() {
  return (
    <div className='flex h-full flex-col bg-brand-paper p-4 sm:p-6'>
      <MockNav active='tests' />
      <div className='mt-4 flex flex-wrap items-center justify-between gap-2'>
        <span className='inline-flex min-w-0 flex-1 items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-[11px] text-brand-navy/45 shadow-[var(--shadow-card)] sm:max-w-60'>
          <IconSearch size={12} aria-hidden='true' />
          ابحث باسم المادة...
        </span>
        <span className='flex gap-1.5'>
          <span className='rounded-full bg-brand-blue px-3 py-1.5 text-[10px] font-semibold text-white'>كل السنوات</span>
          <span className='rounded-full bg-white px-3 py-1.5 text-[10px] text-brand-navy/55'>نهائي</span>
          <span className='hidden rounded-full bg-white px-3 py-1.5 text-[10px] text-brand-navy/55 sm:inline'>نصفي</span>
        </span>
      </div>
      <div className='mt-4 grid min-h-0 flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3'>
        {mockExams.map(exam => (
          <div key={exam.title} className='flex flex-col rounded-xl bg-white p-3 shadow-[var(--shadow-card)]'>
            <span className='grid size-7 place-items-center rounded-lg bg-brand-mist text-brand-blue'>
              <IconFileText size={14} aria-hidden='true' />
            </span>
            <span className='mt-2 text-[12px] font-bold text-brand-navy sm:text-[13px]'>{exam.title}</span>
            <span className='mt-0.5 text-[10px] text-brand-navy/45'>{exam.meta}</span>
            <span className='chip mt-2 w-fit'>{exam.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MemoirsMock() {
  return (
    <div className='flex h-full flex-col bg-brand-paper p-4 sm:p-6'>
      <MockNav active='memoirs' />
      <div className='mt-4 grid min-h-0 flex-1 gap-2.5 sm:grid-cols-2 sm:gap-3'>
        {mockNotes.map(note => (
          <div key={note.title} className='flex items-center gap-3 rounded-xl bg-white p-3 shadow-[var(--shadow-card)]'>
            <span className='grid size-9 shrink-0 place-items-center rounded-lg bg-[#fbf3dc] text-[#8a6a12]'>
              <IconBook2 size={16} aria-hidden='true' />
            </span>
            <span className='min-w-0 flex-1'>
              <span className='block truncate text-[12px] font-bold text-brand-navy sm:text-[13px]'>{note.title}</span>
              <span className='mt-0.5 block text-[10px] text-brand-navy/45'>{note.meta}</span>
            </span>
            <span className='grid size-7 shrink-0 place-items-center rounded-lg bg-brand-mist text-brand-blue'>
              <IconDownload size={14} aria-hidden='true' />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StudentsMock() {
  return (
    <div className='flex h-full flex-col bg-brand-paper p-4 sm:p-6'>
      <MockNav active='students' />
      <div className='mt-4 grid min-h-0 flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3'>
        {mockProjects.map(project => (
          <div key={project.title} className='flex flex-col rounded-xl bg-white p-3 shadow-[var(--shadow-card)]'>
            <span className='grid size-9 place-items-center rounded-full bg-brand-navy text-[12px] font-bold text-white'>{project.initials}</span>
            <span className='mt-2 text-[12px] font-bold leading-5 text-brand-navy sm:text-[13px]'>{project.title}</span>
            <span className='mt-auto flex flex-wrap gap-1 pt-2'>
              {project.tags.map(tag => (
                <span key={tag} className='chip'>
                  {tag}
                </span>
              ))}
            </span>
          </div>
        ))}
        <div className='hidden flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-brand-navy/15 p-3 text-center text-brand-navy/45 sm:flex'>
          <IconUsersGroup size={20} aria-hidden='true' />
          <span className='text-[11px] leading-5'>أعمال طلاب القسم في مكان واحد</span>
        </div>
      </div>
      <span className='mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-blue'>
        تصفح دليل الطلاب
        <IconArrowLeft size={12} aria-hidden='true' />
      </span>
    </div>
  );
}

function UploadMock() {
  return (
    <div className='flex h-full flex-col bg-brand-paper p-4 sm:p-6'>
      <MockNav active='upload' />
      <div className='mt-4 grid min-h-0 flex-1 gap-2.5 sm:grid-cols-[1.2fr_1fr] sm:gap-3'>
        <div className='flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-brand-navy/20 bg-white p-4 text-center'>
          <span className='grid size-10 place-items-center rounded-xl bg-brand-mist text-brand-blue'>
            <IconUpload size={18} aria-hidden='true' />
          </span>
          <span className='text-[13px] font-semibold text-brand-navy'>اسحب الصور هنا أو اختر ملفاً</span>
          <span className='text-[11px] text-brand-navy/45'>JPG · PNG · PDF</span>
        </div>
        <div className='flex flex-col gap-2.5'>
          <div className='rounded-xl bg-white p-3 shadow-[var(--shadow-card)]'>
            <span className='block text-[11px] text-brand-navy/45'>نوع المحتوى</span>
            <span className='mt-1 flex gap-1.5'>
              <span className='rounded-full bg-brand-blue px-2.5 py-1 text-[10px] font-semibold text-white'>اختبار</span>
              <span className='rounded-full bg-brand-mist px-2.5 py-1 text-[10px] text-brand-navy/55'>ملزمة</span>
            </span>
          </div>
          <div className='rounded-xl bg-white p-3 shadow-[var(--shadow-card)]'>
            <span className='block text-[11px] text-brand-navy/45'>اسم المادة</span>
            <span className='mt-1 block rounded-lg bg-brand-paper px-2.5 py-1.5 text-[11px] text-brand-navy/55'>نظم التشغيل</span>
          </div>
          <span className='mt-auto inline-flex h-9 items-center justify-center gap-1.5 rounded-[10px] bg-brand-navy text-[12px] font-semibold text-white'>
            إرسال للمراجعة
            <IconArrowLeft size={13} aria-hidden='true' />
          </span>
        </div>
      </div>
    </div>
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
    if (animate) {
      gsap.to(chip, {x: tab.offsetLeft, width: tab.offsetWidth, duration: 0.24, ease: 'power3.out'});
    } else {
      gsap.set(chip, {x: tab.offsetLeft, width: tab.offsetWidth});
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
    setActive(id);
    placeChip(id, true);
    const panel = panelsRef.current[id];
    if (panel && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(panel, {opacity: 0, y: 14}, {opacity: 1, y: 0, duration: 0.45, ease: 'power3.out'});
      const items = panel.querySelectorAll<HTMLElement>('.grid > *');
      if (items.length) {
        gsap.fromTo(
          items,
          {y: 18, opacity: 0},
          {y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.045, delay: 0.05, clearProps: 'transform,opacity'}
        );
      }
    }
  }

  return (
    <div>
      <div ref={tabsRef} role='tablist' aria-label='أقسام الموقع' className='tabs work-tabs relative mb-9'>
        <span ref={chipRef} className='tabs-chip' aria-hidden='true' />
        {tabs.map(tab => (
          <button
            key={tab.id}
            type='button'
            role='tab'
            data-tab={tab.id}
            aria-selected={active === tab.id}
            aria-controls={`showcase-${tab.id}`}
            onClick={() => select(tab.id)}
            className='tab cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue'
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className='work-frame'>
        <div className='work-stage h-[360px] sm:h-[460px] lg:h-[581px]'>
          {tabs.map(tab => (
            <div
              key={tab.id}
              id={`showcase-${tab.id}`}
              role='tabpanel'
              ref={el => {
                panelsRef.current[tab.id] = el;
              }}
              className={cn('absolute inset-0 transition-opacity duration-200', active === tab.id ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0')}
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
