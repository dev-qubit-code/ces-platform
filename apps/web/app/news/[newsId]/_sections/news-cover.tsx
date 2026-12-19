import BrandBox from '@/components/brand-box';
import Image from 'next/image';

interface NewsCoverProps {
  src: string;
  alt: string;
}

export function NewsCover({src, alt}: NewsCoverProps) {
  return (
    <BrandBox variant='default' className='relative mb-6 sm:mb-8 h-56 sm:h-80 lg:h-100 w-full overflow-hidden rounded-3xl sm:rounded-[48px]'>
      <Image src={src} alt={alt} fill unoptimized className='object-cover' />
    </BrandBox>
  );
}
