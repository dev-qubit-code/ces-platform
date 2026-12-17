import type {ReactNode} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import CESLogo from '@/public/ces-logo.png';
import PaperImage from '@/public/tests/paper.png';
import {cn} from 'cn';

type HeroArt = 'emblem' | 'docs' | 'chips' | 'none';

interface PageHeroProps {
  crumb: string;
  title: string;
  lead: string;
  children?: ReactNode;
  art?: HeroArt;
  aside?: ReactNode;
  className?: string;
}

const heroChips = ['React', 'Linux', 'Figma', 'Python', 'Flutter'];

function SplitTitle({title}: {title: string}) {
  return (
    <>
      {title.split(/\s+/).map((word, index) => (
        <span key={`${word}-${index}`}>
          {index > 0 ? ' ' : null}
          <span className='word-mask'>
            <span className='word-inner'>{word}</span>
          </span>
        </span>
      ))}
    </>
  );
}

function HeroEmblem() {
  return (
    <div className='relative hidden size-52 shrink-0 place-items-center md:grid lg:size-60' aria-hidden='true'>
      <div className='absolute inset-3 rounded-full border border-white/20' />
      <div className='absolute inset-9 rounded-full border border-dashed border-white/15' />
      <div className='absolute inset-0 rounded-full bg-brand-blue/40 blur-3xl' />
      <div className='relative flex size-26 rotate-3 items-center justify-center rounded-[1.75rem] border border-white/60 bg-white/95 shadow-[0_26px_50px_-20px_rgba(0,0,0,0.65)] lg:size-30'>
        <Image src={CESLogo} alt='' width={80} height={80} className='size-16 object-contain lg:size-20' />
      </div>
      <span className='absolute top-7 end-9 size-3 rounded-full bg-brand-gold shadow-[0_0_24px_rgba(212,167,44,0.8)]' />
      <span className='absolute bottom-9 start-6 size-2 rounded-full bg-white/70' />
      <span className='absolute bottom-14 end-2 size-8 rotate-12 rounded-xl border border-white/25 bg-white/10 backdrop-blur-sm' />
      <span className='absolute top-12 start-2 size-5 -rotate-12 rounded-lg border border-white/25 bg-white/10 backdrop-blur-sm' />
    </div>
  );
}

function HeroDocs() {
  return (
    <div className='relative hidden h-56 w-64 shrink-0 items-center justify-center md:flex' aria-hidden='true'>
      <div className='absolute size-44 rounded-full bg-brand-blue/50 blur-3xl' />
      <div className='absolute h-44 w-36 -rotate-6 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm' />
      <div className='absolute flex h-44 w-36 rotate-3 items-center justify-center overflow-hidden rounded-2xl bg-brand-paper shadow-[0_26px_46px_-18px_rgba(0,0,0,0.55)]'>
        <Image src={PaperImage} alt='' className='h-full w-full object-contain p-3' />
      </div>
      <div className='absolute -bottom-2 -start-3 flex items-center gap-2 rounded-xl bg-brand-navy px-3 py-2 text-xs font-bold text-white shadow-[0_14px_28px_-12px_rgba(0,0,0,0.7)]'>
        <span className='size-1.5 rounded-full bg-brand-gold' />
        مراجَع من الفريق
      </div>
      <span className='absolute top-2 end-4 size-3 rounded-full bg-brand-gold/90' />
      <span className='absolute bottom-10 end-0 size-6 rotate-12 rounded-lg border border-white/25 bg-white/10 backdrop-blur-sm' />
    </div>
  );
}

function HeroChips() {
  return (
    <div className='relative hidden w-72 shrink-0 grid-cols-2 gap-2.5 md:grid' aria-hidden='true'>
      <div className='pointer-events-none absolute -inset-4 rounded-[2rem] bg-brand-blue/30 blur-3xl' />
      {heroChips.map((chip, index) => (
        <span
          key={chip}
          className={cn(
            'relative flex h-13 items-center justify-center rounded-xl border border-white/12 bg-white/[0.07] text-sm font-semibold text-white/85 backdrop-blur-md',
            index === 3 && 'col-span-2',
            index === 1 && 'border-brand-gold/40 bg-brand-gold/15 text-brand-gold'
          )}
        >
          {chip}
        </span>
      ))}
    </div>
  );
}

export default function PageHero({crumb, title, lead, children, art = 'emblem', aside, className}: PageHeroProps) {
  return (
    <section data-page-hero className={cn('page-hero', className)}>
      <div className='brand-grid pointer-events-none absolute inset-0 opacity-40' aria-hidden='true' />
      <div className='pointer-events-none absolute -bottom-44 -start-24 size-[460px] rounded-full bg-brand-gold/20 blur-[110px]' aria-hidden='true' />
      <div className='pointer-events-none absolute -top-36 end-1/4 size-[380px] rounded-full bg-brand-blue/50 blur-[120px]' aria-hidden='true' />
      <div className='hero-grain pointer-events-none absolute inset-0' aria-hidden='true' />

      <div className='wrap-wide relative z-10'>
        <Link href='/' data-hero-fade className='page-crumb'>
          <span className='size-1.5 rounded-full bg-brand-gold' aria-hidden='true' />
          <span>الرئيسية</span>
          <span className='text-white/25' aria-hidden='true'>
            /
          </span>
          <span className='text-white'>{crumb}</span>
        </Link>

        <div className='mt-8 grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12'>
          <div className='min-w-0'>
            <h1 className='page-hero-title'>
              <SplitTitle title={title} />
            </h1>
            <p data-hero-fade className='page-hero-lead'>
              {lead}
            </p>
            {children ? (
              <div data-hero-fade className='mt-7 flex flex-wrap items-center gap-3'>
                {children}
              </div>
            ) : null}
          </div>

          {aside ?? (
            <div data-hero-fade>
              {art === 'emblem' ? <HeroEmblem /> : art === 'docs' ? <HeroDocs /> : art === 'chips' ? <HeroChips /> : null}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
