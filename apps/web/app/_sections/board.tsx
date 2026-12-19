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
    description: 'ملخصات ومذكرات وشرائح وأي شي يهم الطالب في المادة.',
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
    <section className='hp-section pt-14 sm:pt-16' aria-labelledby='board-label'>
      <div className='wrap-board'>
        <div className='flex items-center justify-center gap-3' data-enter>
          <span className='hp-kicker'>
            <span className='hp-kicker-dot' aria-hidden='true' />
            ابدأ من هنا
          </span>
        </div>

        <div className='mt-5 grid gap-3' data-enter data-enter-i='1'>
          <Link
            href={lead.href}
            className='board-lead group relative flex flex-col gap-6 overflow-hidden rounded-[28px] p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8 lg:p-10'
          >
            <div className='board-lead-grid pointer-events-none absolute inset-0' aria-hidden='true' />
            <span className='board-lead-glow pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full' aria-hidden='true' />
            <div className='relative max-w-[640px]'>
              <span className='flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-white/45' dir='ltr'>
                <span className='text-brand-gold'>01</span> / ARCHIVE
              </span>
              <h2 id='board-label' className='mt-4 text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[34px]'>
                {lead.title}
              </h2>
              <p className='mt-3 text-[15px] leading-[1.65] text-white/65 sm:text-[16px]'>{lead.description}</p>
            </div>
            <span className='relative flex shrink-0 items-center gap-3'>
              <span className='grid size-12 place-items-center rounded-2xl bg-white/10 text-brand-gold shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]'>
                <LeadIcon size={22} aria-hidden='true' />
              </span>
              <span className='grid size-12 place-items-center rounded-full bg-brand-gold text-brand-navy transition-transform duration-300 group-hover:-translate-x-1'>
                <IconArrowUpRight size={20} aria-hidden='true' />
              </span>
            </span>
          </Link>

          <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5'>
            {cells.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className='board-cell group flex flex-col rounded-[22px] p-5'
                >
                  <span className='flex items-start justify-between gap-3'>
                    <span className='grid size-10 place-items-center rounded-xl bg-brand-navy text-brand-gold transition-colors duration-300 group-hover:bg-brand-blue'>
                      <Icon size={19} aria-hidden='true' />
                    </span>
                    <span className='font-mono text-[11px] text-brand-navy/30' dir='ltr'>
                      0{index + 2}
                    </span>
                  </span>
                  <span className='mt-4 text-[15.5px] font-semibold text-brand-navy'>{item.title}</span>
                  <span className='mt-1 block text-sm leading-[1.5] text-brand-navy/55'>{item.description}</span>
                  <span className='board-cell-line mt-4 block h-px w-full' aria-hidden='true' />
                </Link>
              );
            })}
          </div>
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
