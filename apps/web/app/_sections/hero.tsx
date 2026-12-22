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

const sheetPos = ['top-[24%] left-[3.2%]', 'top-[19%] right-[3.4%]', 'top-[55%] left-[6%]', 'top-[50%] right-[5.6%]'];

async function HeroStats() {
  const [testsRes, notesRes] = await Promise.allSettled([
    getAllTestsByServer({page: 1, pageSize: 1, Status: TEST_STATUS.approved}),
    getAllNotesByServer({page: 1, pageSize: 1})
  ]);
  const tests = testsRes.status === 'fulfilled' ? testsRes.value.data.totalCount : null;
  const notes = notesRes.status === 'fulfilled' ? notesRes.value.data.totalCount : null;
  if (tests === null && notes === null) return null;

  return (
    <div className='mt-[22px] inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13px] text-white/62' data-hero-fade>
      <span className='size-[7px] rounded-full bg-brand-gold shadow-[0_0_0_4px_rgba(212,167,44,0.16)]' aria-hidden='true' />
      {tests !== null && (
        <span>
          <b className='font-semibold text-white'>{tests}</b> اختبار منشور
        </span>
      )}
      {tests !== null && notes !== null && <span className='h-[11px] w-px bg-white/22' aria-hidden='true' />}
      {notes !== null && (
        <span>
          <b className='font-semibold text-white'>{notes}</b> ملزمة متاحة
        </span>
      )}
      <span className='h-[11px] w-px bg-white/22' aria-hidden='true' />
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
      <div
        className='intro-veil pointer-events-none fixed inset-0 z-[70] animate-[intro-failsafe_0.01s_linear_4.5s_forwards] motion-reduce:hidden'
        data-intro
        aria-hidden='true'
      >
        <div className='intro-panel absolute inset-x-0 top-0 h-[50.5%] bg-[radial-gradient(60%_70%_at_70%_30%,rgba(14,78,132,0.55),transparent_70%),linear-gradient(180deg,#101d2a_0%,#1c2a39_100%)]' />
        <div className='intro-panel intro-panel-bottom absolute inset-x-0 bottom-0 h-[50.5%] bg-[radial-gradient(60%_70%_at_30%_70%,rgba(212,167,44,0.14),transparent_70%),linear-gradient(180deg,#1c2a39_0%,#101d2a_100%)]' />
        <div className='intro-mark absolute inset-0 grid place-content-center justify-items-center gap-3.5 text-white'>
          <span className='intro-logo grid size-[60px] place-items-center rounded-[18px] bg-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)]'>
            <Image src={LogoImage} alt='' width={44} height={44} className='size-11 object-contain' />
          </span>
          <span className='intro-name text-[15px] font-semibold text-white/86'>جمعية هندسة الحاسوب</span>
          <span className='intro-line block h-0.5 w-[132px] rounded-sm bg-[linear-gradient(90deg,transparent,var(--color-brand-gold),transparent)]' />
        </div>
      </div>

      <section
        className='hero-bg relative overflow-hidden bg-[radial-gradient(52%_26%_at_50%_58%,rgba(212,167,44,0.32),transparent_72%),linear-gradient(180deg,#101d2a_0%,#1c2a39_18%,#143a5c_34%,#0e4e84_48%,#1b64a0_62%,#5f9fcd_74%,#b9d9ef_86%,#e3f0f9_94%,#edf5fb_100%)]'
        aria-labelledby='hero-title'
      >
        <div className='hero-grain pointer-events-none absolute inset-0 opacity-[0.14]' aria-hidden='true' />
        <div
          className='pointer-events-none absolute top-0 left-0 z-[1] -mt-[310px] -ml-[310px] size-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(212,167,44,0.4),rgba(212,167,44,0.14)_45%,transparent_72%)] opacity-0 blur-[24px] mix-blend-screen will-change-[transform,opacity]'
          data-hero-spot
          aria-hidden='true'
        />
        <SeasonalHeroDecor />

        <div className='pointer-events-none absolute inset-0 z-[1] hidden min-[1180px]:block' aria-hidden='true'>
          {sheets.map((sheet, index) => (
            <div key={sheet.code} className={`absolute will-change-transform ${sheetPos[index]}`} data-sheet-parallax data-depth={(index % 2) + 1}>
              <div className='will-change-transform' data-sheet-float>
                <div className='w-[186px] rounded-[14px] border border-white/72 bg-[linear-gradient(180deg,#fff_0%,#f3f9fd_100%)] px-[13px] pt-3 pb-[11px] text-brand-navy shadow-[0_34px_60px_-26px_rgba(4,12,22,0.75),inset_0_1px_0_#fff]'>
                  <div className='flex items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.02em] text-brand-navy/45'>
                    <span>{sheet.kind}</span>
                    <span className='font-mono' dir='ltr'>
                      {sheet.code}
                    </span>
                  </div>
                  <p className='mt-[7px] text-sm font-bold leading-[1.4] text-brand-navy'>{sheet.title}</p>
                  <div className='mt-2.5 flex flex-col gap-[5px] [&>span]:block [&>span]:h-1 [&>span]:rounded-[3px] [&>span]:bg-brand-navy/10'>
                    {sheet.lines.map((width, lineIndex) => (
                      <span key={lineIndex} style={{width: `${width}%`}} />
                    ))}
                  </div>
                  <div className='mt-[11px] flex items-center justify-between gap-1.5 border-t border-brand-navy/8 pt-2 text-[10px] text-brand-navy/50'>
                    <span>{sheet.meta}</span>
                    <span className='rounded-[5px] bg-brand-gold/16 px-1.5 py-0.5 text-[9.5px] font-bold text-[#826210]'>{sheet.stamp}</span>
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

            <h1 id='hero-title' className='mx-auto max-w-[1040px] text-[clamp(2.05rem,5.5vw,5.05rem)] font-bold leading-[1.13] tracking-[-0.03em] text-balance text-white'>
              <span className='block'>
                <Word>كل</Word> <Word>اختبارات</Word> <Word>القسم</Word>
              </span>
              <span className='block'>
                <Word>
                  <span className='hero-word-gold bg-[linear-gradient(180deg,#f2d685_10%,#d4a72c_92%)] bg-clip-text text-transparent'>وملازمه</span>
                </Word>{' '}
                <Word>في</Word> <Word>مكان</Word> <Word>واحد.</Word>
              </span>
            </h1>

            <svg className='mx-auto mt-2.5 block h-auto w-[min(240px,52vw)] opacity-90' viewBox='0 0 240 16' fill='none' aria-hidden='true'>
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
                className='flex h-12 w-full max-w-[386px] items-center gap-2 rounded-[11px] bg-[rgba(13,22,33,0.92)] ps-[18px] pe-1.5 transition-shadow duration-150 ease-out-quart focus-within:shadow-[0_0_0_2px_rgba(255,255,255,0.35)]'
              >
                <label htmlFor='search' className='sr-only'>
                  ابحث في الاختبارات
                </label>
                <IconSearch size={16} className='shrink-0 text-white/50' aria-hidden='true' />
                <input
                  id='search'
                  name='search'
                  type='search'
                  placeholder='ابحث باسم المادة، مثلاً: نظم التشغيل'
                  autoComplete='off'
                  className='h-9 min-w-0 flex-1 border-0 bg-transparent font-[inherit] text-[15px] text-white outline-none placeholder:text-white/45'
                />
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

            <div
              className='mt-3.5 inline-flex flex-wrap items-center justify-center gap-2.5 text-[13px] text-white/38 [&_a]:text-white/72 [&_a]:transition-colors [&_a]:duration-200 [&_a]:ease-out-quart [&_a:hover]:text-white'
              data-hero-fade
            >
              <Link href='/memoirs'>الملازم</Link>
              <span aria-hidden='true'>/</span>
              <Link href='/students'>دليل الطلاب</Link>
              <span aria-hidden='true'>/</span>
              <Link href='/news'>الأخبار</Link>
            </div>
          </div>
        </div>

        <div className='relative mx-auto -mt-[150px] w-[min(1080px,100%-30px)] pb-0 pt-[22px] md:-mt-[232px]' data-hero-frame>
          <div className='hero-frame-scroll will-change-transform'>
            <SectionsShowcase />
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
