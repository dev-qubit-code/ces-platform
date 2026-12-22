'use client';
import BrandBox from '@/components/brand-box';
import {Button} from '@repo/ui/components/ui/button';
import {IconRefresh} from '@tabler/icons-react';

export default function Error({reset}: {error: Error & {digest?: string}; reset: () => void}) {
  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24 py-16'>
      <BrandBox variant='ice-cream' className='mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-[2.5rem] p-6 sm:p-12 text-center'>
        <h1 className='text-2xl sm:text-3xl font-bold text-brand-navy'>حدث خطأ غير متوقع</h1>
        <p className='text-base sm:text-lg text-brand-navy/70'>تعذّر تحميل هذه الصفحة. جرّب مرة أخرى، وإذا استمرت المشكلة ارجع للصفحة الرئيسية.</p>
        <Button variant='website-primary' className='gap-2 rounded-xl' onClick={reset}>
          <IconRefresh size={20} />
          إعادة المحاولة
        </Button>
      </BrandBox>
    </div>
  );
}
