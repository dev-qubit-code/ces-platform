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
    <section className='relative pt-14 sm:pt-16' aria-labelledby='board-label'>
      <div className='mx-auto w-[min(1200px,100%-32px)]'>
        <div className='flex items-center justify-center gap-3' data-enter>
          <span className='inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-brand-navy/55'>
            <span className='size-1.5 flex-none rotate-45 bg-brand-gold' aria-hidden='true' />
            ابدأ من هنا
          </span>
        </div>

        <div className='mt-5 grid gap-3' data-enter data-enter-i='1'>
          <Link
            href={lead.href}
            className='group relative flex flex-col gap-6 overflow-hidden rounded-[28px] bg-[radial-gradient(70%_90%_at_100%_0%,var(--season-glow,rgba(14,78,132,0.55)),transparent_70%),linear-gradient(135deg,var(--season-deep,#16222f)_0%,var(--color-brand-navy)_55%,var(--color-brand-blue)_125%)] p-6 shadow-[0_30px_70px_-34px_rgba(14,78,132,0.65),inset_0_1px_0_rgba(255,255,255,0.1)] sm:flex-row sm:items-end sm:justify-between sm:p-8 lg:p-10'
          >
            <div
              className='pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(85%_95%_at_25%_15%,black_10%,transparent_85%)]'
              aria-hidden='true'
            />
            <span
              className='pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(212,167,44,0.3),transparent_75%)]'
              aria-hidden='true'
            />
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
                  className='group flex flex-col rounded-[22px] bg-white p-5 shadow-[0_0_0_1px_rgba(28,42,57,0.06),0_1px_2px_rgba(28,42,57,0.04)] transition-[transform,box-shadow] duration-[350ms] ease-out-quart hover:-translate-y-[3px] hover:shadow-[0_0_0_1px_rgba(14,78,132,0.12),0_22px_40px_-26px_rgba(14,78,132,0.5)]'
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
                  <span
                    className='mt-4 block h-px w-full bg-[linear-gradient(90deg,rgba(28,42,57,0.1),transparent)] transition-[background] duration-[350ms] ease-out-quart group-hover:bg-[linear-gradient(90deg,var(--color-brand-gold),transparent)]'
                    aria-hidden='true'
                  />
                </Link>
              );
            })}
          </div>
        </div>

        <div className='relative -mt-[31px] flex justify-center' data-enter data-enter-i='2'>
          <Link
            href='/report'
            className='inline-flex min-h-11 items-center gap-1.5 rounded-b-xl bg-white px-5 text-sm text-brand-navy/62 shadow-card transition-colors duration-150 ease-out-quart hover:text-brand-navy'
          >
            كل المحتوى يراجعه فريق الجمعية · <b className='font-semibold text-brand-navy'>أرسل بلاغاً</b>
          </Link>
        </div>

        <p className='mt-3.5 text-center text-sm leading-[1.45] text-brand-navy/55'>لقيت خطأ أو ملف ناقص؟ الفريق يتابع البلاغ من لوحة التحكم.</p>
      </div>
    </section>
  );
};

export default Board;
