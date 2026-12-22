import {IconArrowLeft, IconSearch} from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';
import LogoImage from '@/public/ces-logo.png';
import {redirect} from 'next/navigation';
import SectionsShowcase from '../_components/sections-showcase';
import {getAllTestsByServer} from '@/lib/api/tests/api';
import {getAllNotesByServer} from '@/lib/api/notes/api';
import SeasonalHeroDecor from '../_components/seasonal-hero-decor';
import SeasonalGreeting from '../_components/seasonal-greeting';
import {TEST_STATUS} from '@/enum/test-status.enum';

const sheets = [
  {kind: 'ورقة اختبار', code: 'EXM-01', title: 'نظم التشغيل', meta: 'نهائي · 2024', stamp: 'مراجَع', lines: [92, 76, 86]},
  {kind: 'ملزمة', code: 'MEM-04', title: 'هياكل البيانات', meta: 'PDF · 32 صفحة', stamp: 'PDF', lines: [88, 70, 94]},
  {kind: 'ملف أعمال', code: 'STU-12', title: 'نظام حضور بالباركود', meta: 'Next.js · API', stamp: 'طالب', lines: [80, 90, 64]},
  {kind: 'ورقة اختبار', code: 'EXM-07', title: 'قواعد البيانات', meta: 'نصفي · 2023', stamp: 'مراجَع', lines: [84, 76, 90]}
];

async function HeroStats() {
  const [testsRes, notesRes] = await Promise.allSettled([
    getAllTestsByServer({page: 1, pageSize: 1, Status: TEST_STATUS.approved}),
    getAllNotesByServer({page: 1, pageSize: 1})
  ]);
  const tests = testsRes.status === 'fulfilled' ? testsRes.value.data.totalCount : null;
  const notes = notesRes.status === 'fulfilled' ? notesRes.value.data.totalCount : null;
  if (tests === null && notes === null) return null;

  return (
    <div className='hero-stats' data-hero-fade>
      <span className='hero-stats-dot' aria-hidden='true' />
      {tests !== null && (
        <span>
          <b>{tests}</b> اختبار منشور
        </span>
      )}
      {tests !== null && notes !== null && <span className='hero-stats-sep' aria-hidden='true' />}
      {notes !== null && (
        <span>
          <b>{notes}</b> ملزمة متاحة
        </span>
      )}
      <span className='hero-stats-sep' aria-hidden='true' />
      <span>يراجعها الفريق قبل النشر</span>
    </div>
  );
}

function Word({children}: {children: React.ReactNode}) {
  return (
    <span data-word className='-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-top'>
      <span className='inline-block'>{children}</span>
    </span>
  );
}

const HeroSection = () => {
  return (
    <>
      <div className='intro-veil' data-intro aria-hidden='true'>
        <div className='intro-panel intro-panel-top' />
        <div className='intro-panel intro-panel-bottom' />
        <div className='intro-mark'>
          <span className='intro-logo'>
            <Image src={LogoImage} alt='' width={44} height={44} className='size-11 object-contain' />
          </span>
          <span className='intro-name'>جمعية هندسة الحاسوب</span>
          <span className='intro-line' />
        </div>
      </div>

      <section className='hero-bg relative overflow-hidden' aria-labelledby='hero-title'>
        <div className='hero-grain pointer-events-none absolute inset-0' aria-hidden='true' />
        <div className='hero-spot pointer-events-none' data-hero-spot aria-hidden='true' />
        <SeasonalHeroDecor />

        <div className='hero-sheets' aria-hidden='true'>
          {sheets.map((sheet, index) => (
            <div key={sheet.code} className={`hero-sheet-wrap hero-sheet-pos-${index + 1}`} data-sheet-parallax data-depth={(index % 2) + 1}>
              <div className='hero-sheet-float' data-sheet-float>
                <div className='hero-sheet'>
                  <div className='hero-sheet-top'>
                    <span>{sheet.kind}</span>
                    <span className='font-mono' dir='ltr'>
                      {sheet.code}
                    </span>
                  </div>
                  <p className='hero-sheet-title'>{sheet.title}</p>
                  <div className='hero-sheet-lines'>
                    {sheet.lines.map((width, lineIndex) => (
                      <span key={lineIndex} style={{width: `${width}%`}} />
                    ))}
                  </div>
                  <div className='hero-sheet-foot'>
                    <span>{sheet.meta}</span>
                    <span className='hero-sheet-stamp'>{sheet.stamp}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className='relative px-4 pb-[210px] pt-[108px] md:pb-[300px] md:pt-[176px]' data-hero>
          <div className='mx-auto flex w-full max-w-[1377px] flex-col items-center text-center'>
            <div data-hero-fade>
              <SeasonalGreeting />
            </div>
            <Link
              href='/about'
              data-hero-fade
              className='mb-7 inline-flex h-[34px] max-w-full items-center gap-2 rounded-full bg-white/10 py-1 pe-3 ps-1 text-sm text-white/85 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)] backdrop-blur-md transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80'
            >
              <Image src={LogoImage} alt='' width={26} height={26} className='size-6 rounded-full bg-white object-contain p-0.5' />
              <span className='truncate'>
                <b className='font-semibold text-white'>جمعية هندسة الحاسوب</b> · جامعة حضرموت
              </span>
              <IconArrowLeft size={14} className='shrink-0 text-white/70' aria-hidden='true' />
            </Link>

            <h1 id='hero-title' className='hero-title'>
              <span className='block'>
                <Word>كل</Word> <Word>اختبارات</Word> <Word>القسم</Word>
              </span>
              <span className='block'>
                <Word>
                  <span className='hero-word-gold'>وملازمه</span>
                </Word>{' '}
                <Word>في</Word> <Word>مكان</Word> <Word>واحد.</Word>
              </span>
            </h1>

            <svg className='hero-squiggle' viewBox='0 0 240 16' fill='none' aria-hidden='true'>
              <path data-hero-squiggle d='M4 11 C 40 3, 80 13, 122 7 S 196 7, 236 10' stroke='#D4A72C' strokeWidth='2.5' strokeLinecap='round' />
            </svg>

            <p data-hero-fade className='mt-5 max-w-[36rem] text-pretty text-[18px] leading-[1.65] text-white/80 sm:text-[19px]'>
              اختبارات سابقة وملازم يرفعها طلاب هندسة الحاسوب، ويراجعها فريق الجمعية قبل النشر. ابحث عن مادتك وابدأ المراجعة.
            </p>

            <div data-hero-fade className='mt-8 flex w-full flex-col items-center justify-center gap-2.5 px-2 sm:flex-row'>
              <form
                action={async formData => {
                  'use server';
                  const search = String(formData.get('search') ?? '').trim();
                  redirect(search ? `/tests?search=${encodeURIComponent(search)}` : '/tests');
                }}
                className='hero-search'
              >
                <label htmlFor='search' className='sr-only'>
                  ابحث في الاختبارات
                </label>
                <IconSearch size={16} className='shrink-0 text-white/50' aria-hidden='true' />
                <input id='search' name='search' type='search' placeholder='ابحث باسم المادة، مثلاً: نظم التشغيل' autoComplete='off' />
                <button
                  type='submit'
                  className='inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-brand-gold px-4 text-sm font-bold text-brand-navy transition-colors duration-150 hover:bg-[#c79c25] active:translate-y-px active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                >
                  ابحث
                </button>
              </form>

              <Link
                href='/tests'
                data-magnetic
                className='inline-flex h-12 items-center gap-1.5 rounded-[11px] bg-white px-[23px] text-base font-semibold text-brand-navy transition-[background-color,transform] duration-150 hover:bg-[#f2f8fc] active:translate-y-px active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
              >
                تصفح الاختبارات
                <IconArrowLeft size={16} aria-hidden='true' />
              </Link>
            </div>

            <HeroStats />

            <div className='hero-links' data-hero-fade>
              <Link href='/memoirs'>الملازم</Link>
              <span aria-hidden='true'>/</span>
              <Link href='/students'>دليل الطلاب</Link>
              <span aria-hidden='true'>/</span>
              <Link href='/news'>الأخبار</Link>
            </div>
          </div>
        </div>

        <div className='wrap-wide relative -mt-[150px] pb-0 pt-[22px] md:-mt-[232px]' data-hero-frame>
          <div className='hero-frame-scroll'>
            <SectionsShowcase />
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
