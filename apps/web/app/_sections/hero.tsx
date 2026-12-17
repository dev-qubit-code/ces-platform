import {IconArrowLeft, IconSearch} from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';
import LogoImage from '@/public/ces-logo.png';
import {redirect} from 'next/navigation';
import SectionsShowcase from '../_components/sections-showcase';

function Word({children}: {children: React.ReactNode}) {
  return (
    <span data-word className='-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-top'>
      <span className='inline-block'>{children}</span>
    </span>
  );
}

const HeroSection = () => {
  return (
    <section className='hero-bg relative overflow-hidden' aria-labelledby='hero-title'>
      <div className='hero-grain pointer-events-none absolute inset-0' aria-hidden='true' />
      <div className='hero-spot pointer-events-none' data-hero-spot aria-hidden='true' />

      <div className='relative px-4 pb-[210px] pt-[124px] md:pb-[300px] md:pt-[198px]' data-hero>
        <div className='mx-auto flex w-full max-w-[1377px] flex-col items-center text-center'>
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

          <h1
            id='hero-title'
            className='max-w-[860px] text-balance text-[clamp(36px,5.2vw,72px)] font-semibold leading-[1.15] text-white'
          >
            <span className='block'>
              <Word>كل</Word> <Word>اختبارات</Word> <Word>القسم</Word>
            </span>
            <span className='block'>
              <Word>وملازمه</Word> <Word>في</Word> <Word>مكان</Word> <Word>واحد.</Word>
            </span>
          </h1>

          <p data-hero-fade className='mt-6 max-w-[36rem] text-pretty text-[19px] leading-[1.55] text-white/80'>
            اختبارات سابقة وملازم يرفعها طلاب هندسة الحاسوب، ويراجعها فريق الجمعية قبل النشر. ابحث عن مادتك وابدأ المراجعة.
          </p>

          <div data-hero-fade className='mt-9 flex w-full flex-col items-center justify-center gap-2.5 px-2 sm:flex-row'>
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
              className='inline-flex h-12 items-center gap-1.5 rounded-[11px] bg-white px-[23px] text-base font-semibold text-brand-navy transition-[background-color,transform] duration-150 hover:bg-[#f2f8fc] active:translate-y-px active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
            >
              تصفح الاختبارات
              <IconArrowLeft size={16} aria-hidden='true' />
            </Link>
          </div>
        </div>
      </div>

      <div className='wrap-wide relative -mt-[150px] pb-0 pt-[22px] md:-mt-[232px]' data-hero-frame>
        <SectionsShowcase />
      </div>
    </section>
  );
};

export default HeroSection;
