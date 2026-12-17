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
          <h2 id='upload-title'>ارفع اختباراً أو ملزمة</h2>
        </div>

        <div className='surface install-card mt-[30px]' data-enter data-enter-i='1'>
          <div className='tabs' role='navigation' aria-label='أنواع الرفع'>
            {uploadTypes.map(type => (
              <Link key={type.href} href={type.href} className='tab focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue'>
                {type.label}
              </Link>
            ))}
          </div>

          <p className='install-note text-center'>
            اختر نوع المحتوى ثم ابدأ الرفع. بدون تسجيل دخول، ويراجع الفريق كل ملف قبل النشر.
          </p>

          <div className='mt-[18px]'>
            <Link href='/upload' className='install-box'>
              <span dir='ltr' className='truncate font-mono text-sm text-white/90'>
                <span className='text-brand-gold'>$</span> ces upload --start
              </span>
              <span className='grid size-10 shrink-0 place-items-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20'>
                <IconArrowLeft size={18} aria-hidden='true' />
              </span>
            </Link>
          </div>
        </div>

        <ul className='cells agents mt-4 sm:grid-cols-3' data-enter data-enter-i='2'>
          {uploadTypes.map(type => {
            const Icon = type.icon;
            return (
              <li key={type.href}>
                <Link href={type.href} className='agent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-blue'>
                  <span className='grid size-8 place-items-center rounded-xl bg-brand-mist text-brand-blue'>
                    <Icon size={17} aria-hidden='true' />
                  </span>
                  ارفع {type.label}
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
