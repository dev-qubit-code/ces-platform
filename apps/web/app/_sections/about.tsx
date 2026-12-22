import {IconArrowLeft, IconCheck, IconFileText, IconHome, IconNews, IconUsersGroup} from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';
import LogoImage from '@/public/ces-logo.png';

const windowNav = [
  {label: 'الرئيسية', icon: IconHome, active: true},
  {label: 'الاختبارات', icon: IconFileText},
  {label: 'دليل الطلاب', icon: IconUsersGroup},
  {label: 'الأخبار', icon: IconNews}
];

const windowLog = [
  {title: 'خطة أقسام الرئيسية', meta: '4 أقسام'},
  {title: 'ربط الاختبارات والملازم بالـ API', meta: 'تم'},
  {title: 'مراجعة الصفحة على الجوال', meta: '390px'}
];

const diffLines = [
  {sign: '+', text: "title: 'الاختبارات السابقة',", tone: 'add'},
  {sign: '+', text: "href: '/tests',", tone: 'add'},
  {sign: '-', text: "href: '#',", tone: 'del'},
  {sign: '+', text: "filter: 'final',", tone: 'add'},
  {sign: '+', text: "status: 'approved'", tone: 'add'}
];

const AboutSection = () => {
  return (
    <section className='relative pt-[104px] sm:pt-[144px]' aria-labelledby='about-title'>
      <div className='mx-auto w-[min(1080px,100%-30px)]'>
        <div
          className='relative isolate overflow-hidden rounded-[28px] bg-[var(--season-deep,#101d2a)] bg-[radial-gradient(70%_60%_at_50%_100%,var(--season-glow,rgba(212,167,44,0.32)),transparent_70%),radial-gradient(40%_40%_at_85%_10%,rgba(76,159,211,0.16),transparent_70%)] px-14 pt-14 pb-0 text-white max-[760px]:rounded-[22px] max-[760px]:px-5 max-[760px]:pt-8'
          data-enter
        >
          <div className='hero-grain pointer-events-none absolute inset-0 opacity-[0.15]' aria-hidden='true' />

          <div className='relative grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto]'>
            <div>
              <p className='flex items-center gap-2.5 text-[15px] font-normal text-white/60'>
                <Image
                  src={LogoImage}
                  alt=''
                  width={36}
                  height={36}
                  className='size-9 rounded-[9px] bg-white object-contain p-1 shadow-[0_0_0_1px_rgba(255,255,255,0.12)]'
                />
                <span>
                  <b className='font-semibold text-white'>جمعية هندسة الحاسوب</b>
                </span>
              </p>
              <span className='mt-6 mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-white/55'>
                <span className='size-1.5 flex-none rotate-45 bg-brand-gold' aria-hidden='true' />
                من نحن
              </span>
              <h2
                id='about-title'
                className='mt-[22px] font-display text-[clamp(30px,3.8vw,44px)] font-semibold leading-[1.2] text-balance text-white'
              >
                هذه المنصة بناها طلاب من الجمعية
              </h2>
              <p className='mt-3.5 max-w-[34rem] text-[17px] leading-[1.55] text-pretty text-white/62'>
                جمعية طلابية لطلاب قسم هندسة الحاسوب في جامعة حضرموت. فريق متطوع صمّم وبرمج كل صفحة هنا، وينظّم الدورات والفعاليات ويجمع مصادر القسم في مكان واحد.
              </p>
            </div>

            <div className='flex flex-wrap gap-2.5'>
              <Link
                href='/about'
                className='inline-flex h-11 items-center gap-1.5 rounded-[11px] bg-white px-[18px] text-[15px] font-semibold text-brand-navy transition-[background-color,transform] duration-150 hover:bg-brand-mist active:translate-y-px active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
              >
                تعرّف على الجمعية
                <IconArrowLeft size={16} aria-hidden='true' />
              </Link>
              <Link
                href='/report'
                className='inline-flex h-11 items-center gap-1.5 rounded-[11px] bg-white/10 px-[18px] text-[15px] font-semibold text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)] transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
              >
                أرسل بلاغاً
              </Link>
            </div>
          </div>

          <div className='mt-[52px] -mb-[18px] [perspective:1800px] [perspective-origin:50%_100%]' aria-hidden='true'>
            <div className='origin-bottom [transform:rotateX(24deg)_translateY(40px)]'>
              <div className='relative z-[1] h-[560px] overflow-hidden rounded-t-[14px] border border-b-0 border-white/10 bg-[#0d1722] shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.8)]'>
                <div className='grid h-full sm:grid-cols-[184px_minmax(0,1fr)] lg:grid-cols-[184px_minmax(0,1fr)_minmax(0,43%)]'>
                  <aside className='hidden border-e border-white/10 bg-[#0a131c] p-3.5 sm:block'>
                    <div className='flex gap-1.5 px-1 pb-4'>
                      <span className='size-2.5 rounded-full bg-white/15' />
                      <span className='size-2.5 rounded-full bg-white/15' />
                      <span className='size-2.5 rounded-full bg-white/15' />
                    </div>
                    <ul className='space-y-0.5'>
                      {windowNav.map(item => {
                        const Icon = item.icon;
                        return (
                          <li
                            key={item.label}
                            className={
                              item.active
                                ? 'flex items-center gap-2 rounded-lg bg-white/10 px-2.5 py-2 text-[13px] font-medium text-white'
                                : 'flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] text-white/50'
                            }
                          >
                            <Icon size={15} aria-hidden='true' />
                            {item.label}
                          </li>
                        );
                      })}
                    </ul>
                  </aside>

                  <div className='min-w-0'>
                    <div className='flex items-center justify-between border-b border-white/10 px-4 py-3'>
                      <span className='text-sm font-medium text-white/85'>ces-platform</span>
                      <span className='font-mono text-[11px] text-white/40'>main</span>
                    </div>
                    <div className='space-y-4 p-4 sm:p-5'>
                      <p className='rounded-xl bg-white/5 px-4 py-3 text-[13px] leading-6 text-white/70'>
                        منصة تجمع الاختبارات والملازم وملفات أعمال الطلاب، يرفعها الطلاب ويراجعها فريق الجمعية قبل نشرها.
                      </p>
                      <div className='space-y-2.5'>
                        {windowLog.map(item => (
                          <div key={item.title} className='flex items-center gap-3 text-[13px]'>
                            <span className='grid size-6 shrink-0 place-items-center rounded-md bg-brand-gold/15 text-brand-gold'>
                              <IconCheck size={13} aria-hidden='true' />
                            </span>
                            <span className='min-w-0 flex-1 truncate text-white/75'>{item.title}</span>
                            <span className='shrink-0 font-mono text-[11px] text-white/35'>{item.meta}</span>
                          </div>
                        ))}
                      </div>
                      <pre dir='ltr' className='overflow-x-auto rounded-xl bg-[#14202b] p-4 font-mono text-[12px] leading-6 text-white/65'>
                        <span className='text-brand-gold'>$</span> git log --oneline{'\n'}
                        a3f9c1 add exams filters{'\n'}
                        7b21e4 student portfolio page{'\n'}
                        c08d5a news section{'\n'}
                        19ee70 init ces platform
                      </pre>
                    </div>
                  </div>

                  <div className='hidden border-s border-white/10 bg-[#0a131c] lg:block'>
                    <div className='flex items-center justify-between border-b border-white/10 px-4 py-3'>
                      <span className='font-mono text-[11px] text-white/45'>home.tsx</span>
                      <span className='font-mono text-[10px] text-brand-gold/80'>+4 −1</span>
                    </div>
                    <div className='space-y-1 p-3 font-mono text-[11.5px] leading-6' dir='ltr'>
                      {diffLines.map((line, index) => (
                        <div
                          key={index}
                          className={
                            line.tone === 'add'
                              ? 'flex gap-2 rounded-md bg-brand-gold/10 px-2 text-brand-gold'
                              : 'flex gap-2 rounded-md bg-white/6 px-2 text-white/45'
                          }
                        >
                          <span className='w-3 shrink-0'>{line.sign}</span>
                          <span className='truncate'>{line.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
