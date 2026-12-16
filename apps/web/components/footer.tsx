import Image from 'next/image';
import Link from 'next/link';
import CESLogo from '@/public/ces-logo.png';
import FooterYear from './footer-year';

const quickLinks = [
  {title: 'الاختبارات', href: '/tests'},
  {title: 'الملازم', href: '/memoirs'},
  {title: 'دليل الطلاب', href: '/students'},
  {title: 'الأخبار', href: '/news'},
  {title: 'ارفع محتوى', href: '/upload'},
  {title: 'بلاغ', href: '/report'}
];

const Footer = () => {
  return (
    <footer className='mt-20 border-t border-[#1C2A39]/10 bg-[#FBFDFF]'>
      <div className='custom-container py-10'>
        <div className='flex flex-col gap-8 md:flex-row md:items-start md:justify-between'>
          <div className='max-w-md space-y-3'>
            <div className='flex items-center gap-3'>
              <div className='overflow-hidden rounded-full bg-white p-1 shadow-sm'>
                <Image src={CESLogo} width={40} height={40} alt='جمعية هندسة الحاسوب' className='size-10 object-contain' />
              </div>
              <div>
                <p className='text-lg font-black text-[#1C2A39]'>جمعية هندسة الحاسوب</p>
                <p className='text-sm text-[#1C2A39]/60'>جامعة حضرموت - قسم هندسة الحاسوب</p>
              </div>
            </div>
            <p className='text-sm leading-6 text-[#1C2A39]/70'>منصة تجمع الاختبارات والملازم وملفات أعمال الطلاب في مكان واحد، يرفعها الطلاب ويراجعها فريق الجمعية قبل نشرها.</p>
          </div>

          <nav aria-label='روابط سريعة' className='flex flex-col gap-3'>
            <p className='text-base font-bold text-[#1C2A39]'>روابط سريعة</p>
            <ul className='grid grid-cols-2 gap-x-8 gap-y-2'>
              {quickLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className='text-sm text-[#1C2A39]/70 transition-colors hover:text-[#0E4E84]'>
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className='mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#1C2A39]/10 pt-5 text-sm text-[#1C2A39]/60 md:flex-row'>
          <p>جميع الحقوق محفوظة © <FooterYear /> جمعية هندسة الحاسوب</p>
          <p>صُنع بشغف من طلاب القسم</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
