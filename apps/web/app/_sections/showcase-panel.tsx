'use client';

import React, {useEffect, useRef, useState} from 'react';
import {gsap} from 'gsap';
import {IconArrowLeft, IconBook2, IconDownload, IconFileText, IconSearch, IconUpload, IconUsersGroup} from '@tabler/icons-react';
import {cn} from 'cn';

type TabId = 'tests' | 'memoirs' | 'students' | 'upload';

const tabItems = [
  {id: 'tests',   activeClass: 'bg-brand-navy text-white',      activeAccent: 'ring-1 ring-brand-gold'},
  {id: 'memoirs',  activeClass: 'bg-[#0e4e84] text-white',      activeAccent: 'ring-1 ring-brand-gold'},
  {id: 'students', activeClass: 'bg-[#1b5a8a] text-white',     activeAccent: 'ring-1 ring-brand-gold'},
  {id: 'upload',   activeClass: 'bg-[#2b6ea6] text-white',     activeAccent: 'ring-1 ring-brand-gold'}
] as {id: TabId; activeClass: string; activeAccent: string}[];

const MockNav = ({active}: {active: TabId}) => {
  const activeUrl = tabItems.find(t => t.id === active);
  return (
    <div className='showcase-nav flex items-center justify-between rounded-xl bg-black/80 px-3 py-2 sm:px-4 border border-white/10 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.75)]' data-showcase-nav>
      <span className='flex items-center gap-2 text-[11px] font-bold text-white/90'>
        <span className='size-3.5 rounded-full bg-brand-gold' />
        <span className='font-mono'>CES.<wbr />كل_المحتوى</span>
      </span>
      <span className='hidden items-center gap-4 text-[11px] text-white/60 sm:flex'>
        <span className={active === 'tests' ? 'font-semibold text-white' : undefined}>الاختبارات</span>
        <span className={active === 'memoirs' ? 'font-semibold text-white' : undefined}>ملازم</span>
        <span className={active === 'students' ? 'font-semibold text-white' : undefined}>دليل الطلاب</span>
      </span>
      <span className='rounded-lg bg-brand-gold px-2.5 py-1 text-[10px] font-semibold text-brand-navy'>ارفع محتوى</span>
    </div>
  );
};

const PanelHeading = ({active}: {active: TabId}) => {
  const activeItem = tabItems.find(t => t.id === active);
  const accentLine = activeItem?.id;
  return (
    <div className='showcase-head flex items-center justify-between gap-3 mt-4 mb-3 rounded-xl bg-white/40 px-3 py-2 text-[11px] text-brand-navy/50 shadow-[var(--shadow-card)]' data-showcase-head>
      <span className='flex items-center gap-2'>
        <IconSearch size={11} className='text-brand-navy text-[10px]' aria-hidden='true' />
        <span className='text-brand-navy/65'>ابحث باسم المادة...</span>
      </span>
      <div className='flex gap-1.5'>
        <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${active === 'tests' ? 'bg-brand-navy text-white' : 'bg-brand-mist text-brand-navy'}`}>كل السنوات</span>
      </div>
      {active === 'tests' && (
        <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${activeItem?.activeClass ?? 'bg-brand-mist text-brand-navy'}`}>
          نهائي
        </span>
      )}
      {active === 'tests' && (
        <span className={`rounded-full hidden sm:inline-flex px-2.5 py-1 text-[10px] font-semibold ${activeItem?.activeClass ?? 'bg-brand-mist text-brand-navy'}`}>
          نصفي
        </span>
      )}
      <span className='font-mono text-[10px] text-brand-navy/40'>/ upto {active === 'tests' ? 'وضعيات' : 'فلاتر'}</span>
    </div>
  );
};

const ExamsPanel = ({active}: {active: TabId}) => {
  const exams = [
    {title: 'نظم التشغيل', meta: 'الفصل الأول', type: 'نهائي'},
    {title: 'هياكل البيانات', meta: 'الفصل الثاني', type: 'نهائي'},
    {title: 'قواعد البيانات', meta: 'الفصل الأول', type: 'نصفي'},
    {title: 'شبكات الحاسوب', meta: 'الفصل الثاني', type: 'نهائي'},
    {title: 'هندسة البرمجيات', meta: 'الفصل الأول', type: 'شهري'},
    {title: 'تحليل الخوارزميات', meta: 'الفصل الثاني', type: 'نصفي'}
  ];

  return (
    <div className='showcase-stage-grid flex h-full flex-col' data-showcase-grid data-showcase-panel='tests'>
      <MockNav active={active} />
      <PanelHeading active={active} />
      <div className='mt-4 grid min-h-0 flex-1 grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3'>
        {exams.map((exam, index) => (
          <div
            key={exam.title}
            className='showcase-item relative rounded-xl bg-white p-3 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-px'
          >
            <div className='flex flex-col min-h-full justify-between'>
              <span className='flex items-start gap-2.5'>
                <span className='grid size-6.5 shrink-0 place-items-center rounded-lg bg-brand-mist text-brand-blue'>
                  <IconFileText size={12} aria-hidden='true' />
                </span>
                <span className='min-w-0 flex-1'>
                  <span className='block truncate font-semibold text-[12px] sm:text-[13px] text-brand-navy'>{exam.title}</span>
                  <span className='mt-0.5 block truncate text-[10px] text-brand-navy/5'>{exam.meta}</span>
                </span>
              </span>
              <span className={`chip mt-1.5 w-fit text-[10px] font-semibold ${exam.type === 'نهائي' ? 'bg-[#0e4e84] text-white' : exam.type === 'نصفي' ? 'bg-[#1b5a8a] text-white' : 'bg-brand-mist text-brand-navy'}`}>
                {exam.type}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MemoirsPanel = ({active}: {active: TabId}) => {
  const notes = [
    {title: 'ملخص نظم التشغيل', meta: 'PDF · 24 صفحة'},
    {title: 'شرائح قواعد البيانات', meta: 'PDF · 48 صفحة'},
    {title: 'مذكرة هياكل البيانات', meta: 'PDF · 32 صفحة'},
    {title: 'ملخص شبكات الحاسوب', meta: 'PDF · 18 صفحة'}
  ];

  return (
    <div className='showcase-stage-grid' data-showcase-panel='memoirs'>
      <MockNav active={active} />
      <PanelHeading active={active} />
      <div className='mt-4 grid min-h-0 flex-1 grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3'>
        {notes.map((note) => (
          <div key={note.title} className='showcase-item relative flex items-center gap-3 rounded-xl bg-white p-3 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-px'>
            <span className='grid size-8 shrink-0 place-items-center rounded-lg bg-brand-mist text-brand-blue'>
              <IconBook2 size={15} aria-hidden='true' />
            </span>
            <span className='min-w-0 flex-1'>
              <span className='block truncate font-semibold text-[12px] sm:text-[13px] text-brand-navy'>{note.title}</span>
              <span className='mt-0.5 block truncate text-[10px] text-brand-navy/50'>{note.meta}</span>
            </span>
            <span className='grid size-6.5 shrink-0 place-items-center rounded-lg bg-brand-navy text-brand-navy'>
              <IconDownload size={12} className='text-white' aria-hidden='true' />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProjectsPanel = ({active}: {active: TabId}) => {
  return (
    <div className='showcase-stage-grid' data-showcase-panel='students'>
      <MockNav active={active} />
      <PanelHeading active={active} />
      <div className='mt-4 grid min-h-0 flex-1 grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3'>
        {[
          {title: 'نظام حضور بالباركود', tags: ['Next.js', 'قاعدة بيانات'], initials: 'م'},
          {title: 'لعبة تعليمية للأطفال', tags: ['Unity', 'C#'], initials: 'ط'},
          {title: 'لوحة تحكم للمكتبة', tags: ['React', 'API'], initials: 'ط'}
        ].map(project => (
          <div key={project.title} className='showcase-item relative rounded-xl bg-white p-3 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-px'>
            <span className='grid size-8 shrink-0 place-items-center rounded-full bg-brand-navy text-[11px] font-bold text-white'>{project.initials}</span>
            <span className='mt-1.5 block truncate font-semibold text-[12px] sm:text-[13px] text-brand-navy'>{project.title}</span>
            <div className='mt-auto shrink-0 flex flex-wrap gap-1.5 pt-1.5'>
              {project.tags.map(tag => (
                <span key={tag} className='chip'>{tag}</span>
              ))}
            </div>
          </div>
        ))}
        <div className='showcase-item-placeholder relative flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-brand-navy/15 bg-white p-3 text-center text-brand-navy/50'>
          <IconUsersGroup size={18} className='text-brand-navy/30' aria-hidden='true' />
          <span className='text-[11px] leading-5'>أعمال طلاب القسم في مكان واحد</span>
        </div>
      </div>
      <span className='mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-blue'>
        تصفح دليل الطلاب
        <IconArrowLeft size={11} className='slide-in' aria-hidden='true' />
      </span>
    </div>
  );
};

const UploadPanel = ({active}: {active: TabId}) => {
  return (
    <div className='showcase-stage-grid' data-showcase-panel='upload'>
      <MockNav active={active} />
      <PanelHeading active={active} />
      <div className='grid min-h-0 flex-1 grid-cols-1 sm:grid-cols-[1fr_1fr] gap-2.5 sm:gap-3'>
        <div className='flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-brand-navy/20 bg-white p-4 text-center'>
          <span className='grid size-8 place-items-center rounded-xl bg-brand-mist text-brand-blue'>
            <IconUpload size={17} aria-hidden='true' />
          </span>
          <span className='text-[12px] font-semibold text-brand-navy'>اسحب الصور هنا أو اختر ملفاً</span>
          <span className='text-[11px] text-brand-navy/5'>JPG · PNG · PDF</span>
        </div>
        <div className='flex flex-col gap-2.5'>
          <div className='rounded-xl bg-white p-3 shadow-[var(--shadow-card)]'>
            <span className='block text-[11px] text-brand-navy/5'>نوع المحتوى</span>
            <div className='mt-1.5 flex gap-1.5'>
              <span className='rounded-full bg-brand-navy text-[10px] font-semibold px-2.5 py-1 text-white'>اختبار</span>
              <span className='rounded-full bg-brand-mist text-[10px] font-semibold px-2.5 py-1 text-brand-navy'>ملزمة</span>
            </div>
          </div>
          <div className='rounded-xl bg-white p-3 shadow-[var(--shadow-card)]'>
            <span className='block text-[11px] text-brand-navy/50'>اسم المادة</span>
            <span className='mt-1 block rounded-lg bg-brand-paper px-2.5 py-1.5 text-[11px] text-brand-navy/60'>نظم التشغيل</span>
          </div>
          <span className='mt-auto inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-[10px] bg-brand-navy text-[12px] font-semibold text-white'>
            إرسال للمراجعة
            <IconArrowLeft size={12} className='text-white/70' aria-hidden='true' />
          </span>
        </div>
      </div>
    </div>
  );
};

export default function ShowcasePanel() {
  const [active, setActive] = useState<TabId>('tests');
  const tabsRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);
  const panelsRef = useRef<Record<TabId, HTMLDivElement | null>>({tests: null, memoirs: null, students: null, upload: null});

  const placeChip = (id: TabId, animate: boolean) => {
    const wrap = tabsRef.current;
    const chip = chipRef.current;
    if (!wrap || !chip) return;
    const tab = wrap.querySelector<HTMLButtonElement>(`[data-tab='${id}']`);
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

  const select = (id: TabId) => {
    if (id === active) return;
    const priorActive = active;
    setActive(id);
    placeChip(id, true);
    const nextPanel = panelsRef.current[id];
    const priorPanel = panelsRef.current[priorActive];
    if (nextPanel && priorPanel && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(nextPanel, {opacity: 0, y: 12}, {opacity: 1, y: 0, duration: 0.42, ease: 'power3.out'});
      gsap.to(priorPanel, {opacity: 0, duration: 0.28, ease: 'power2.in', overwrite: true});
      const nextItems = nextPanel.querySelectorAll<HTMLElement>('.showcase-item');
      if (nextItems.length) {
        gsap.fromTo(
          nextItems,
          {y: 20, opacity: 0},
          {y: 0, opacity: 1, duration: 0.48, ease: 'power3.out', stagger: 0.045, delay: 0.04, clearProps: 'transform,opacity'}
        );
      }
    } else if (nextPanel) {
      gsap.fromTo(nextPanel, {opacity: 0, y: 10}, {opacity: 1, y: 0, duration: 0.36, ease: 'power3.out'});
    }
  };

  return (
    <div>
      <div ref={tabsRef} role='tablist' aria-label='أقسام الموقع' className='tabs work-tabs relative'>
        <span ref={chipRef} className='tabs-chip' aria-hidden='true' />
        {tabItems.map(tab => (
          <button
            key={tab.id}
            type='button'
            role='tab'
            data-tab={tab.id}
            aria-selected={active === tab.id}
            aria-controls={`showcase-${tab.id}`}
            onClick={() => select(tab.id)}
            className='tab cursor-pointer transition-all duration-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue'
          >
            {tab.id}
            <span aria-hidden='true'>{tab.id}</span>
            {tab.label}
          </button>
        ))}
      </div>

      <div className='work-frame' data-showcase-frame>
        <div className='work-stage' data-showcase-stage>
          {tabItems.map(tab => (
            <div
              key={tab.id}
              id={`showcase-${tab.id}`}
              role='tabpanel'
              ref={el => {
                panelsRef.current[tab.id] = el;
              }}
              className={cn('absolute inset-0 transition-opacity duration-250', active === tab.id ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0')}
            >
              {tab.id === 'tests' && <ExamsPanel active={active} />}
              {tab.id === 'memoirs' && <MemoirsPanel active={active} />}
              {tab.id === 'students' && <ProjectsPanel active={active} />}
              {tab.id === 'upload' && <UploadPanel active={active} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
