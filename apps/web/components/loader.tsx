import Image from 'next/image';
import CESLogo from '@/public/ces-logo.png';
import {cn} from 'cn';

type SpinnerProps = {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
};

const sizes = {
  sm: 'size-4 border-2',
  md: 'size-6 border-[3px]',
  lg: 'size-10 border-4'
};

export function Spinner({className, size = 'sm'}: SpinnerProps) {
  return <span aria-hidden='true' className={cn('inline-block animate-spin rounded-full border-current border-t-transparent opacity-80', sizes[size], className)} />;
}

type BrandLoaderProps = {
  visible: boolean;
  label?: string;
  description?: string;
};

export function BrandLoader({visible, label = 'جارٍ التنفيذ...', description}: BrandLoaderProps) {
  if (!visible) return null;

  return (
    <div role='status' aria-live='polite' className='fixed inset-0 z-50 flex items-center justify-center bg-brand-paper/75 backdrop-blur-sm'>
      <div className='flex w-[calc(100%-2rem)] max-w-90 sm:min-w-72 flex-col items-center gap-4 rounded-[2rem] border border-white/70 bg-brand-paper px-10 py-8 shadow-[inset_-4px_-4px_10px_rgba(255,255,255,0.75),inset_4px_6px_12px_rgba(28,42,57,0.08),0_25px_50px_-12px_rgba(28,42,57,0.25)]'>
        <div className='relative flex size-20 items-center justify-center'>
          <span className='absolute inset-0 animate-spin rounded-full border-4 border-brand-navy/10 border-t-brand-gold' />
          <span className='absolute inset-2 animate-spin rounded-full border-2 border-transparent border-b-brand-blue/60 [animation-duration:1.8s] [animation-direction:reverse]' />
          <div className='overflow-hidden rounded-full bg-white p-1 shadow-sm'>
            <Image src={CESLogo} width={40} height={40} alt='جمعية هندسة الحاسوب' className='size-10 object-contain' />
          </div>
        </div>
        <div className='space-y-1 text-center'>
          <p className='text-lg font-black text-brand-navy'>{label}</p>
          {description && <p className='text-sm text-brand-navy/60'>{description}</p>}
        </div>
        <div className='flex items-center gap-1.5'>
          <span className='size-2 animate-bounce rounded-full bg-brand-gold [animation-delay:-0.3s]' />
          <span className='size-2 animate-bounce rounded-full bg-brand-blue [animation-delay:-0.15s]' />
          <span className='size-2 animate-bounce rounded-full bg-brand-navy' />
        </div>
      </div>
    </div>
  );
}

export default BrandLoader;
