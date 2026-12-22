import Image from 'next/image';
import Link from 'next/link';
import CESLogo from '@/public/ces-logo.png';
import FooterYear from './footer-year';
import {SeasonalFooterHeadline, SeasonalFooterWord} from './seasonal-footer';

const siteLinks = [
  {title: 'الرئيسية', href: '/'},
  {title: 'الاختبارات', href: '/tests'},
  {title: 'الملازم', href: '/memoirs'},
  {title: 'دليل الطلاب', href: '/students'},
  {title: 'الأخبار', href: '/news'}
];

const societyLinks = [
  {title: 'عن الجمعية', href: '/about'},
  {title: 'ارفع محتوى', href: '/upload'},
  {title: 'أرسل بلاغاً', href: '/report'},
  {title: 'الاختبارات', href: '/tests'}
];

const Footer = () => {
  return (
    <footer className='site-footer relative z-10 flex min-h-[100svh] flex-col overflow-hidden bg-brand-navy text-white/70'>
      <div className='hero-grain pointer-events-none absolute inset-0 opacity-10' aria-hidden='true' />
      <div className='relative mx-auto flex w-[min(1080px,100%-30px)] flex-1 flex-col pt-[clamp(64px,7vw,112px)]'>
        <div className='grid gap-x-[clamp(48px,7.5vw,112px)] gap-y-10 md:grid-cols-[minmax(0,1fr)_max-content_max-content]'>
          <div>
            <Image src={CESLogo} alt='شعار جمعية هندسة الحاسوب' width={40} height={40} className='size-10 rounded-xl bg-white object-contain p-1' />
            <h2 className='mt-5 max-w-[623px] text-[clamp(34px,3.8vw,56px)] font-semibold leading-[1.08] tracking-[-0.03em] text-white'>
              <SeasonalFooterHeadline />
            </h2>
            <p className='mb-[22px] mt-3 max-w-md text-base leading-[1.5] text-white/55'>
              اختبارات وملازم يرفعها طلاب قسم هندسة الحاسوب في جامعة حضرموت، ويراجعها فريق الجمعية قبل النشر.
            </p>
            <Link
              href='/tests'
              className='flex min-h-[52px] w-full max-w-sm items-center justify-between gap-3.5 rounded-[11px] border border-transparent bg-brand-paper py-2 pe-1.5 ps-[18px] text-white transition-[border-color,transform] duration-[120ms] ease-out-quart hover:border-white/25 active:translate-y-px active:scale-[0.985]'
            >
              <span dir='ltr' className='truncate font-mono text-sm text-brand-navy'>
                <span className='text-brand-gold'>$</span> ces exams --search
              </span>
              <span className='grid size-10 shrink-0 place-items-center rounded-lg bg-brand-navy/8 text-brand-navy transition-colors hover:bg-brand-navy/15'>
                <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
                  <path d='M19 12H5' />
                  <path d='m12 19-7-7 7-7' />
                </svg>
              </span>
            </Link>
          </div>

          <nav aria-label='صفحات الموقع'>
            <h3 className='text-sm font-semibold text-white'>الموقع</h3>
            <ul className='mt-4 space-y-2.5 text-[15px]'>
              {siteLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className='transition-colors hover:text-white'>
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label='الجمعية'>
            <h3 className='text-sm font-semibold text-white'>الجمعية</h3>
            <ul className='mt-4 space-y-2.5 text-[15px]'>
              {societyLinks.map(link => (
                <li key={link.title}>
                  <Link href={link.href} className='transition-colors hover:text-white'>
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className='mt-auto flex flex-col gap-2 border-t border-white/10 pt-6 text-sm leading-[1.45] text-white/45 sm:flex-row sm:items-center sm:justify-between'>
          <p>
            جميع الحقوق محفوظة © <FooterYear /> جمعية هندسة الحاسوب
          </p>
          <p>جامعة حضرموت · قسم هندسة الحاسوب</p>
        </div>

        <div className='mt-6 flex justify-center overflow-hidden' aria-hidden='true'>
          <SeasonalFooterWord />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
