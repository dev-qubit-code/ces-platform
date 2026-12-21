import {IconArrowLeft, IconBook2, IconFileText, IconInfoCircle, IconNews, IconUpload, IconUsersGroup} from '@tabler/icons-react';
import Link from 'next/link';

const links = [
  {href: '/tests', label: 'الاختبارات', icon: IconFileText},
  {href: '/memoirs', label: 'الملازم', icon: IconBook2},
  {href: '/students', label: 'دليل الطلاب', icon: IconUsersGroup},
  {href: '/news', label: 'الأخبار', icon: IconNews},
  {href: '/upload', label: 'ارفع محتوى', icon: IconUpload},
  {href: '/report', label: 'بلاغ', icon: IconInfoCircle}
];

const SupportSection = () => {
  return (
    <section className='hp-section' aria-labelledby='support-title'>
      <div className='wrap'>
        <div className='section-head' data-enter>
          <h2 id='support-title' dangerouslySetInnerHTML={{__html: 'ساهم مع الجمعية'}} />
          <p>عندك اختبار قديم أو ملزمة أو ملاحظة؟ شاركها مع طلاب القسم.</p>
          <div className='mt-6 flex justify-center'>
            <Link
              href='/upload'
              className='inline-flex h-11 items-center gap-2 rounded-[11px] bg-brand-navy px-[18px] text-[15px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-brand-blue active:translate-y-px active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue'
            >
              <IconUpload size={17} className='text-brand-gold' aria-hidden='true' />
              ارفع اختباراً أو ملزمة
              <IconArrowLeft size={16} aria-hidden='true' />
            </Link>
          </div>
        </div>

        <div className='support-panel relative overflow-hidden rounded-[28px] p-6 sm:p-8' data-enter data-enter-i='1'>
          <div className='brand-grid pointer-events-none absolute inset-0 opacity-40' aria-hidden='true' />
          <span className='support-glow pointer-events-none absolute -top-24 -left-10 size-64 rounded-full' aria-hidden='true' />
          <div className='relative flex flex-wrap items-baseline justify-between gap-2'>
            <h3 className='text-[18px] font-semibold text-white'>
              روابط سريعة <span className='font-normal text-white/40'>({links.length})</span>
            </h3>
            <span className='font-mono text-[11px] tracking-[0.12em] text-white/40' dir='ltr'>
              SITEMAP
            </span>
          </div>
          <ul className='relative mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3'>
            {links.map(link => {
              const Icon = link.icon;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className='support-link group flex h-12 items-center gap-2.5 rounded-xl px-3.5 text-[14px] font-medium text-white/80'
                  >
                    <span className='grid size-7 place-items-center rounded-lg bg-white/8 text-brand-gold transition-colors duration-300 group-hover:bg-brand-gold group-hover:text-brand-navy'>
                      <Icon size={15} aria-hidden='true' />
                    </span>
                    <span className='min-w-0 flex-1 truncate'>{link.label}</span>
                    <IconArrowLeft size={14} className='shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-x-0.5 group-hover:text-brand-gold' aria-hidden='true' />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;
