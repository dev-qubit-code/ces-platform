import {IconArrowLeft, IconBook2, IconFileText, IconUsersGroup} from '@tabler/icons-react';
import Link from 'next/link';

const uploadTypes = [
  {href: '/upload?filter=exam', label: 'اختبار', icon: IconFileText},
  {href: '/upload?filter=memoir', label: 'ملزمة', icon: IconBook2},
  {href: '/upload?filter=portfolio', label: 'مشروع طالب', icon: IconUsersGroup}
];

const UploadCtaSection = () => {
  return (
    <section className='hp-section' aria-labelledby='upload-title'>
      <div className='wrap'>
        <div className='section-head' data-enter>
          <h2 id='upload-title' dangerouslySetInnerHTML={{__html: 'ارفع اختباراً أو ملزمة'}} />
          <p>بدون تسجيل دخول. اختر النوع، ارفع الملف، وفريق الجمعية يراجعه قبل النشر.</p>
        </div>

        <div className='upload-cta relative overflow-hidden rounded-[28px] p-5 sm:p-7' data-enter data-enter-i='1'>
          <div className='brand-grid pointer-events-none absolute inset-0 opacity-35' aria-hidden='true' />
          <span className='upload-cta-glow pointer-events-none absolute -bottom-28 -right-16 size-72 rounded-full' aria-hidden='true' />

          <div className='relative flex flex-wrap items-center justify-between gap-4'>
            <div className='tabs upload-tabs' role='navigation' aria-label='أنواع الرفع'>
              {uploadTypes.map(type => (
                <Link
                  key={type.href}
                  href={type.href}
                  className='tab focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold'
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
            <Link href='/upload' className='upload-bar group flex items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:px-5'>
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
                <Link href={type.href} className='upload-type group flex h-14 items-center gap-3 rounded-2xl bg-white px-4'>
                  <span className='grid size-9 place-items-center rounded-xl bg-brand-mist text-brand-blue transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold'>
                    <Icon size={17} aria-hidden='true' />
                  </span>
                  <span className='min-w-0 flex-1 truncate text-[14px] font-semibold text-brand-navy'>ارفع {type.label}</span>
                  <IconArrowLeft size={15} className='shrink-0 text-brand-navy/30 transition-all duration-300 group-hover:-translate-x-0.5 group-hover:text-brand-blue' aria-hidden='true' />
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
