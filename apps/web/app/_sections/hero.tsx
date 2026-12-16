import BrandBox from '@/components/brand-box';
import {Button} from '@repo/ui/components/ui/button';
import {Input} from '@repo/ui/components/ui/input';
import {IconSearch} from '@tabler/icons-react';
import Paper from '@/public/home/paper.png';
import Paper1 from '@/public/home/paper-1.png';
import PdfImage from '@/public/home/pdf-image.png';
import CodeBoxAndFunctionality from '../_components/code-box-and-functionalty';
import Image from 'next/image';
import {redirect} from 'next/navigation';

const HeroSection = () => {
  return (
    <>
      <div className='flex flex-col lg:flex-row gap-5 mb-5'>
        <BrandBox variant='dark-blue' className='relative overflow-hidden p-6 sm:p-8 lg:p-12 flex-3'>
          <div className='brand-grid pointer-events-none absolute inset-0' />
          <div className='pointer-events-none absolute -top-24 -left-20 size-72 rounded-full bg-[#8FCDF2]/30 blur-3xl' />
          <div className='pointer-events-none absolute -bottom-28 -right-16 size-72 rounded-full bg-[#D4A72C]/20 blur-3xl' />
          <div className='pointer-events-none absolute top-10 left-10 size-24 rounded-full border border-white/15' />
          <div className='pointer-events-none absolute top-16 left-16 size-12 rounded-full border border-dashed border-white/20' />
          <div className='relative'>
            <h1 className='text-5xl sm:text-7xl lg:text-8xl leading-[1.1] font-bold'>
              ذاكِـــر من
              <br />
              اختبارات اللي
              <br />
              قبلك
            </h1>
            <p className='text-base sm:text-lg text-white/75 my-3'>اختبارات سابقة وملازم يرفعها طلاب هندسة الحاسوب، ويراجعها فريق الجمعية قبل ما توصلك.</p>
            {/* Search Input */}
            <BrandBox className='relative min-h-15 z-2'>
              <form
                action={async formData => {
                  'use server';
                  const search = String(formData.get('search') ?? '').trim();
                  redirect(search ? `/tests?search=${encodeURIComponent(search)}` : '/tests');
                }}
                className='flex relative gap-3 items-center h-full pe-2 ps-2 sm:ps-9'
              >
                <IconSearch className='text-gray-500 absolute right-4 hidden sm:block' />
                <Input id='search' name='search' placeholder='اسم المادة، مثلاً: نظم التشغيل' className='text-black text-base sm:text-lg! border-none focus-visible:ring-0 focus:none w-full pe-20 sm:pe-24' />
                <Button type='submit' variant={'website-ice-cream'} className={'w-16 sm:w-20 h-10 sm:h-11 absolute top-1/2 -translate-y-1/2 left-2 sm:left-4'}>
                  ابحث
                </Button>
              </form>
            </BrandBox>
          </div>
        </BrandBox>
        <CodeBoxAndFunctionality />
      </div>
      <div className='flex flex-col md:flex-row gap-5'>
        <BrandBox variant='ice-cream' className='relative overflow-hidden p-5 flex-5 transition-transform duration-300 hover:-translate-y-1'>
          <div className='brand-dots pointer-events-none absolute inset-0 opacity-40' />
          <div className='relative'>
            <h2 className='text-2xl sm:text-4xl font-bold mb-2'>الاختبـــارات</h2>
            <p className='text-base sm:text-lg'>
              صور اختبارات سابقة حسب <br />
              المستوى والمادة
            </p>
            <div className='relative h-40'>
              <Image src={Paper} alt='Paper' className='absolute top-0 left-5 drop-shadow-lg' />
              <Image src={Paper1} alt='Paper1' className='absolute top-0 left-0 drop-shadow-lg' />
            </div>
          </div>
        </BrandBox>
        <BrandBox variant='vanilla' className='relative overflow-hidden p-5 flex-3 transition-transform duration-300 hover:-translate-y-1'>
          <div className='brand-dots pointer-events-none absolute inset-0 opacity-40' />
          <div className='relative'>
            <h2 className='text-2xl sm:text-4xl font-bold mb-2'>المـــلازم</h2>
            <p className='text-base sm:text-lg'>ملخصات وشرائح جاهزة للتحميل</p>
            <Image src={PdfImage} width={150} alt='PdfImage' className='absolute bottom-0 left-1/2 -translate-x-1/2 mt-3 drop-shadow-lg' />
          </div>
        </BrandBox>
        <BrandBox variant='purple' className='relative overflow-hidden p-5 flex flex-col flex-5 transition-transform duration-300 hover:-translate-y-1'>
          <div className='brand-dots pointer-events-none absolute inset-0 opacity-40' />
          <div className='relative flex flex-1 flex-col'>
            <h2 className='text-2xl sm:text-4xl font-bold mb-2'>دليـــل أعمال الطلاب</h2>
            <p className='text-base sm:text-lg'>تبحث عن مصمم أو مطور لمشروعك؟ شوف أعمال زملائك وتواصل معهم مباشرة.</p>
            <div className='mt-auto pt-4 flex gap-2 flex-wrap'>
              <BrandBox className='flex justify-center items-center font-bold h-8 flex-1'>Python</BrandBox>
              <BrandBox className='flex justify-center items-center font-bold h-8 flex-1'>Linux</BrandBox>
              <BrandBox className='flex justify-center items-center font-bold h-8 flex-1'>Flutter</BrandBox>
              <BrandBox className='flex justify-center items-center font-bold h-8 flex-1'>React</BrandBox>
              <BrandBox className='flex justify-center items-center font-bold h-8 flex-1'>Figma</BrandBox>
            </div>
          </div>
        </BrandBox>
      </div>
    </>
  );
};

export default HeroSection;
