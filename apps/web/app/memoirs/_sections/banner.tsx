import BrandBox from '@/components/brand-box';
import Image from 'next/image';
import PaperImage from '@/public/tests/paper.png';
import PaperBgImage from '@/public/home/paper.png';
import BannerSearch from '../../_components/banner-search';

const BannerSection = () => {
  return (
    <BrandBox variant='vanilla' className='w-full min-h-80 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center p-6 sm:p-8 lg:p-10'>
      <div className='space-y-4 sm:space-y-5 flex-2 w-full'>
        <span className='block text-sm sm:text-base'>الرئيسية / الملازم</span>
        <h1 className='text-3xl sm:text-5xl lg:text-7xl font-bold'>المـــلازم والملخصات</h1>
        <p className='text-base sm:text-lg lg:text-xl text-gray-800'>ملازم المواد وملخصاتها وشرائح المحاضرات، جاهزة للعرض والتحميل.</p>
        <BannerSearch path='memoirs' />
      </div>
      <div className='relative hidden md:block h-52 w-56 shrink-0 me-4 lg:me-8'>
        <Image src={PaperBgImage} width={200} alt='paper-bg' className='absolute top-0 left-0 object-cover' />
        <Image src={PaperImage} width={200} alt='paper' className='absolute top-0 left-4 object-cover' />
      </div>
    </BrandBox>
  );
};

export default BannerSection;
