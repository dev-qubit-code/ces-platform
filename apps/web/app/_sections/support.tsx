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
          <h2 id='support-title'>ساهم مع الجمعية</h2>
          <p>عندك اختبار قديم أو ملزمة أو ملاحظة؟ شاركها مع طلاب القسم.</p>
          <div className='mt-6 flex justify-center'>
            <Link
              href='/upload'
              className='inline-flex h-11 items-center gap-2 rounded-[11px] bg-brand-navy px-[18px] text-[15px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-brand-blue active:translate-y-px active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue'
            >
              <IconUpload size={17} aria-hidden='true' />
              ارفع اختباراً أو ملزمة
              <IconArrowLeft size={16} aria-hidden='true' />
            </Link>
          </div>
        </div>

        <div className='surface p-[26px_28px_28px]' data-enter data-enter-i='1'>
          <div className='flex flex-wrap items-baseline justify-between gap-2'>
            <h3 className='text-[17px] font-semibold text-brand-navy'>
              روابط سريعة <span className='font-normal text-brand-navy/45'>({links.length})</span>
            </h3>
            <span className='text-sm text-brand-navy/45'>كل صفحات الموقع</span>
          </div>
          <ul className='mt-5 flex flex-wrap gap-2'>
            {links.map(link => {
              const Icon = link.icon;
              return (
                <li key={link.href}>
                  <Link href={link.href} className='wall-chip'>
                    <Icon size={16} className='text-brand-blue' aria-hidden='true' />
                    {link.label}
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
