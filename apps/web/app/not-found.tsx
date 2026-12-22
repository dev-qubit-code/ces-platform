import Link from 'next/link';
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'الصفحة غير موجودة',
  robots: {
    index: false,
    follow: false
  }
};
import BrandBox from '@/components/brand-box';
import {Button} from '@repo/ui/components/ui/button';
import {IconHome} from '@tabler/icons-react';

export default function NotFound() {
  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24 py-16'>
      <BrandBox variant='ice-cream' className='mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-[2.5rem] p-6 sm:p-12 text-center'>
        <span className='text-6xl sm:text-8xl font-black text-brand-navy'>404</span>
        <h1 className='text-2xl sm:text-3xl font-bold text-brand-navy'>الصفحة غير موجودة</h1>
        <p className='text-base sm:text-lg text-brand-navy/70'>يبدو أن الرابط الذي فتحته غير صحيح أو أن المحتوى لم يعد متاحًا.</p>
        <Link href='/'>
          <Button variant='website-primary' className='gap-2 rounded-xl'>
            <IconHome size={20} />
            العودة للرئيسية
          </Button>
        </Link>
      </BrandBox>
    </div>
  );
}
