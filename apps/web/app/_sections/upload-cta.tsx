import {IconArrowLeft, IconBook2, IconFileText, IconUsersGroup} from '@tabler/icons-react';
import Link from 'next/link';

const uploadTypes = [
  {href: '/upload?filter=exam', label: 'اختبار', icon: IconFileText},
  {href: '/upload?filter=memoir', label: 'ملزمة', icon: IconBook2},
  {href: '/upload?filter=portfolio', label: 'مشروع طالب', icon: IconUsersGroup}
];

const UploadCtaSection = () => {
  return (
    <section className='relative pt-[104px] sm:pt-[144px]' aria-labelledby='upload-title'>
      <div className='mx-auto w-[min(880px,100%-32px)]'>
        <div className='section-head mx-auto mb-10 max-w-[720px] text-center' data-enter>
          <h2
            id='upload-title'
            className='font-display text-[clamp(30px,3.8vw,44px)] font-semibold leading-[1.2] tracking-[-0.02em] text-balance text-brand-navy'
            dangerouslySetInnerHTML={{__html: 'ارفع اختباراً أو ملزمة'}}
          />
          <p className='mx-auto mt-4 max-w-[34rem] text-[17px] leading-[1.55] text-pretty text-brand-navy/62'>
            بدون تسجيل دخول. اختر النوع، ارفع الملف، وفريق الجمعية يراجعه قبل النشر.
          </p>
        </div>

        <div
          className='relative isolate overflow-hidden rounded-[28px] bg-[linear-gradient(140deg,var(--season-deep,#16222f)_0%,var(--color-brand-navy)_52%,var(--color-brand-blue)_125%)] p-5 shadow-[0_34px_80px_-40px_rgba(14,78,132,0.7),inset_0_1px_0_rgba(255,255,255,0.1)] sm:p-7'
          data-enter
          data-enter-i='1'
        >
          <div className='brand-grid pointer-events-none absolute inset-0 opacity-35' aria-hidden='true' />
          <span
            className='pointer-events-none absolute -right-16 -bottom-28 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(212,167,44,0.2),transparent_75%)]'
            aria-hidden='true'
          />

          <div className='relative flex flex-wrap items-center justify-between gap-4'>
            <div
              className='relative isolate flex w-fit max-w-full gap-0.5 rounded-[13px] bg-white/8 p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]'
              role='navigation'
              aria-label='أنواع الرفع'
            >
              {uploadTypes.map(type => (
                <Link
                  key={type.href}
                  href={type.href}
                  className='relative z-[1] inline-flex h-9 items-center justify-center rounded-[10px] px-3.5 text-sm font-medium whitespace-nowrap text-white/70 transition-colors duration-150 ease-out-quart hover:bg-white/8 hover:text-white aria-[current=page]:bg-brand-gold aria-[current=page]:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold'
                >
                  {type.label}
                </Link>
              ))}
            </div>
            <span className='font-mono text-[11px] tracking-[0.12em] text-white/40' dir='ltr'>
              NO LOGIN REQUIRED
            </span>
          </div>

          <div className='relative mt-5'>
            <Link
              href='/upload'
              className='group flex items-center justify-between gap-3 rounded-2xl bg-[rgba(4,10,16,0.5)] px-4 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] transition-shadow duration-250 ease-out-quart hover:shadow-[inset_0_0_0_1px_rgba(212,167,44,0.55)] sm:px-5'
            >
              <span dir='ltr' className='truncate font-mono text-[13px] text-white/85 sm:text-sm'>
                <span className='text-brand-gold'>$</span> ces upload --start
              </span>
              <span className='grid size-10 shrink-0 place-items-center rounded-xl bg-brand-gold text-brand-navy transition-transform duration-300 group-hover:-translate-x-1'>
                <IconArrowLeft size={18} aria-hidden='true' />
              </span>
            </Link>
          </div>
        </div>

        <ul className='mt-3 grid gap-3 sm:grid-cols-3' data-enter data-enter-i='2'>
          {uploadTypes.map(type => {
            const Icon = type.icon;
            return (
              <li key={type.href}>
                <Link
                  href={type.href}
                  className='group flex h-14 items-center gap-3 rounded-2xl bg-white px-4 shadow-card transition-[transform,box-shadow] duration-300 ease-out-quart hover:-translate-y-0.5 hover:shadow-lift'
                >
                  <span className='grid size-9 place-items-center rounded-xl bg-brand-mist text-brand-blue transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold'>
                    <Icon size={17} aria-hidden='true' />
                  </span>
                  <span className='min-w-0 flex-1 truncate text-[14px] font-semibold text-brand-navy'>ارفع {type.label}</span>
                  <IconArrowLeft
                    size={15}
                    className='shrink-0 text-brand-navy/30 transition-all duration-300 group-hover:-translate-x-0.5 group-hover:text-brand-blue'
                    aria-hidden='true'
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <p className='mt-4 text-center text-sm leading-[1.55] text-brand-navy/50' data-enter data-enter-i='3'>
          الصيغ المقبولة: <code className='rounded-md bg-brand-mist px-1.5 py-0.5 text-[13px] text-brand-navy'>JPG</code> و
          <code className='rounded-md bg-brand-mist px-1.5 py-0.5 text-[13px] text-brand-navy'>PNG</code> و
          <code className='rounded-md bg-brand-mist px-1.5 py-0.5 text-[13px] text-brand-navy'>PDF</code> · يراجع الفريق كل ملف قبل النشر.
        </p>
      </div>
    </section>
  );
};

export default UploadCtaSection;
