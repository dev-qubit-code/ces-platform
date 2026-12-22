import Image from 'next/image';
import CESLogo from '@/public/ces-logo.png';
import PaperImage from '@/public/tests/paper.png';
import {cn} from 'cn';

export function BrandEmblem({className}: {className?: string}) {
  return (
    <div className={cn('relative hidden sm:flex size-44 lg:size-52 shrink-0 items-center justify-center', className)} aria-hidden='true'>
      <div className='absolute inset-2 rounded-full bg-white/25 blur-2xl' />
      <div className='absolute inset-3 rounded-full border border-white/35' />
      <div className='absolute inset-8 rounded-full border border-dashed border-white/30' />
      <div className='relative flex size-24 lg:size-28 rotate-3 items-center justify-center rounded-[2rem] border border-white/70 bg-white/90 shadow-[0_22px_44px_-16px_rgba(14,78,132,0.5)] backdrop-blur-md'>
        <Image src={CESLogo} alt='شعار جمعية هندسة الحاسوب' width={72} height={72} className='size-16 lg:size-18 object-contain' />
      </div>
      <span className='absolute top-5 right-7 size-3 rounded-full bg-[#F7D774] shadow-md' />
      <span className='absolute bottom-8 left-5 size-2.5 rounded-full bg-white/80' />
      <span className='absolute bottom-12 right-2 size-8 rotate-12 rounded-xl border border-white/40 bg-white/20 backdrop-blur-sm' />
      <span className='absolute top-10 left-3 size-5 -rotate-12 rounded-lg border border-white/40 bg-white/25 backdrop-blur-sm' />
    </div>
  );
}

export function DocumentStack({className}: {className?: string}) {
  return (
    <div className={cn('relative hidden md:flex h-56 w-64 shrink-0 items-center justify-center', className)} aria-hidden='true'>
      <div className='absolute size-44 rounded-full bg-white/35 blur-2xl' />
      <div className='absolute h-44 w-36 -rotate-6 rounded-2xl border border-white/60 bg-white/60 shadow-[0_18px_36px_-18px_rgba(28,42,57,0.35)] backdrop-blur-sm' />
      <div className='absolute flex h-44 w-36 rotate-3 items-center justify-center overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_22px_40px_-16px_rgba(28,42,57,0.4)]'>
        <Image src={PaperImage} alt='' className='h-full w-full object-contain p-3' />
      </div>
      <div className='absolute -bottom-1 -left-2 flex items-center gap-1.5 rounded-xl bg-brand-navy px-3 py-1.5 text-xs font-bold text-white shadow-lg'>
        <span className='size-1.5 rounded-full bg-[#8EDCB5]' />
        مراجَع من الفريق
      </div>
      <span className='absolute top-2 right-4 size-3 rounded-full bg-white/70' />
      <span className='absolute bottom-10 right-0 size-6 rotate-12 rounded-lg border border-white/50 bg-white/25 backdrop-blur-sm' />
    </div>
  );
}
