import {IconArrowUpRight, IconBook2, IconFileText, IconInfoCircle, IconNews, IconUpload, IconUsersGroup} from '@tabler/icons-react';
import Link from 'next/link';

const lead = {
  href: '/tests',
  title: 'الاختبارات السابقة',
  description: 'صور اختبارات القسم مرتبة حسب المادة والسنة، يرفعها الطلاب ويراجعها فريق الجمعية قبل النشر. ابحث عن مادتك وابدأ المراجعة.',
  icon: IconFileText
};

const cells = [
  {
    href: '/memoirs',
    title: 'الملازم والملخصات',
    description: 'ملفات وشرائح جاهزة للعرض والتحميل.',
    icon: IconBook2
  },
  {
    href: '/students',
    title: 'دليل الطلاب',
    description: 'أعمال زملائك وتقنياتهم في مكان واحد.',
    icon: IconUsersGroup
  },
  {
    href: '/news',
    title: 'الأخبار والفعاليات',
    description: 'دورات ومؤتمرات ومعارض الجمعية.',
    icon: IconNews
  },
  {
    href: '/upload',
    title: 'ارفع محتوى',
    description: 'اختبار أو ملزمة أو مشروع، بدون تسجيل دخول.',
    icon: IconUpload
  },
  {
    href: '/report',
    title: 'أرسل بلاغاً',
    description: 'خطأ في اختبار أو ملف ناقص؟ الفريق يتابعه.',
    icon: IconInfoCircle
  }
];

const Board = () => {
  const LeadIcon = lead.icon;
  return (
    <section className='hp-section pt-16 sm:pt-20' aria-labelledby='board-label'>
      <div className='wrap-board'>
        <h2 id='board-label' className='text-center text-[15px] font-medium text-brand-navy/60' data-enter>
          ابدأ من هنا
        </h2>

        <div className='cells mt-[18px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-5' data-enter data-enter-i='1'>
          <Link
            href={lead.href}
            className='group col-span-full flex flex-col gap-4 p-[30px] transition-colors duration-150 hover:bg-brand-mist focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-blue'
          >
            <span className='grid size-[60px] shrink-0 place-items-center rounded-2xl bg-brand-mist text-brand-blue shadow-[0_0_0_1px_rgba(28,42,57,0.08)] group-hover:bg-white'>
              <LeadIcon size={28} aria-hidden='true' />
            </span>
            <span className='min-w-0 flex-1'>
              <span className='flex items-center justify-between gap-3'>
                <span className='text-[22px] font-semibold leading-tight text-brand-navy'>{lead.title}</span>
                <IconArrowUpRight size={18} className='shrink-0 text-brand-navy/35 transition-colors group-hover:text-brand-blue' aria-hidden='true' />
              </span>
              <span className='mt-1.5 block max-w-[600px] text-[15.5px] leading-[1.5] text-brand-navy/60'>{lead.description}</span>
            </span>
          </Link>

          {cells.map(item => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className='group flex flex-col p-[22px] transition-colors duration-150 hover:bg-brand-mist focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-blue'
              >
                <span className='flex items-start justify-between gap-3'>
                  <span className='grid size-10 place-items-center rounded-xl bg-white text-brand-blue shadow-[0_0_0_1px_rgba(28,42,57,0.08)]'>
                    <Icon size={20} aria-hidden='true' />
                  </span>
                  <IconArrowUpRight size={16} className='mt-1 shrink-0 text-brand-navy/30 transition-colors group-hover:text-brand-blue' aria-hidden='true' />
                </span>
                <span className='mt-3.5 text-[15.5px] font-semibold text-brand-navy'>{item.title}</span>
                <span className='mt-1 block text-sm leading-[1.45] text-brand-navy/55'>{item.description}</span>
              </Link>
            );
          })}
        </div>

        <div className='hang' data-enter data-enter-i='2'>
          <Link href='/report'>
            كل المحتوى يراجعه فريق الجمعية · <b>أرسل بلاغاً</b>
          </Link>
        </div>

        <p className='mt-3.5 text-center text-sm leading-[1.45] text-brand-navy/55'>
          لقيت خطأ أو ملف ناقص؟ الفريق يتابع البلاغ من لوحة التحكم.
        </p>
      </div>
    </section>
  );
};

export default Board;
