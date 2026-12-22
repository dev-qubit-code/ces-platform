import {IconArrowUpRight, IconBook2, IconCamera, IconCheck, IconEye, IconFileText, IconUsersGroup} from '@tabler/icons-react';
import Link from 'next/link';
import {getAllTestsByServer} from '@/lib/api/tests/api';
import {getAllNotesByServer} from '@/lib/api/notes/api';
import {TEST_STATUS} from '@/enum/test-status.enum';

interface Test {
  title: string;
  lecturer: string;
  type: string;
}
interface Memorize {
  title: string;
  lecturer: string;
}

const testTypeLabel: Record<string, string> = {
  final: 'نهائي',
  midterm: 'نصفي',
  monthly: 'شهري'
};

const mockProjects = [
  {title: 'نظام حضور بالباركود', tags: ['Next.js', 'API'], initials: 'م'},
  {title: 'لعبة تعليمية للأطفال', tags: ['Unity', 'C#'], initials: 'ط'},
  {title: 'لوحة تحكم للمكتبة', tags: ['React', 'قاعدة بيانات'], initials: 'ط'}
];

const uploadSteps = [
  {icon: IconCamera, title: 'ترفع', description: 'صور الاختبار أو ملف الملزمة.'},
  {icon: IconEye, title: 'نراجع', description: 'نتأكد إنه واضح وفي القسم الصحيح.'},
  {icon: IconCheck, title: 'يُنشر', description: 'ويستفيد منه كل طلاب القسم.'}
];

const cardBase =
  'feature-card group relative grid grid-cols-1 rounded-[28px] bg-white p-1.5 shadow-card will-change-transform lg:absolute lg:inset-0 lg:p-2 lg:rounded-[30px]';
const artBase =
  'relative flex min-h-[290px] items-center justify-center overflow-hidden rounded-[22px] px-[30px] py-11 before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] before:bg-[size:48px_48px] before:[mask-image:radial-gradient(70%_70%_at_50%_50%,black_20%,transparent_88%)] after:pointer-events-none after:absolute after:inset-0 after:z-[2] after:bg-[radial-gradient(70%_60%_at_20%_15%,rgba(255,255,255,0.5),transparent_68%)] after:opacity-0 after:transition-opacity after:duration-500 after:ease-out-quart group-hover:after:opacity-100 [&>*]:relative [&>*]:z-[1] lg:h-full lg:min-h-0 lg:px-9 lg:py-10';
const copyBase = 'flex flex-col justify-center px-[22px] pt-7 pb-[26px] lg:p-[clamp(30px,4vw,56px)]';
const h3Base = 'max-w-[20ch] font-display text-[clamp(25px,3.1vw,42px)] font-bold leading-[1.18] tracking-[-0.025em] text-balance text-brand-navy';
const pBase = 'mt-3 max-w-[40ch] text-[16.5px] leading-[1.55] text-pretty text-brand-navy/62';
const linkBase =
  'relative mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-200 after:ease-out-quart hover:text-brand-navy hover:after:origin-left hover:after:scale-x-100';
const chipBase = 'inline-flex h-[22px] flex-none items-center rounded-md px-2 text-[11px] font-semibold whitespace-nowrap';
const fragBase = 'w-full max-w-[340px] overflow-hidden rounded-[14px]';
const fragBarBase = 'flex h-9 items-center justify-between gap-2.5 border-b px-3.5 text-xs';
const fragRowBase = 'flex items-center gap-2.5 border-b px-3.5 py-2.5 last:border-b-0';
const indexBase = 'absolute top-[18px] start-5 z-[2] font-mono text-[11px] tracking-[0.06em]';

const artSky =
  'bg-[radial-gradient(60%_45%_at_50%_0%,rgba(255,255,255,0.75),transparent_70%),linear-gradient(180deg,#d6e8f6_0%,#e8f2fa_55%,#f4f9fd_100%)]';
const artGold =
  'bg-[radial-gradient(60%_45%_at_50%_0%,rgba(255,255,255,0.65),transparent_70%),linear-gradient(180deg,#e6cf8b_0%,#f1e3b8_55%,#faf4e2_100%)]';
const artIce =
  'bg-[radial-gradient(60%_45%_at_50%_0%,rgba(255,255,255,0.8),transparent_70%),linear-gradient(180deg,#e4eff8_0%,#edf5fb_55%,#f8fbfe_100%)]';
const artNavy =
  'bg-[radial-gradient(70%_50%_at_50%_0%,rgba(212,167,44,0.24),transparent_70%),linear-gradient(180deg,#22384f_0%,#1c2a39_55%,#101a25_100%)]';

const FeaturesSection = async () => {
  const [testResult, notesResult] = await Promise.allSettled([
    getAllTestsByServer({page: 1, pageSize: 4, Status: TEST_STATUS.approved}),
    getAllNotesByServer({page: 1, pageSize: 4})
  ]);

  const listOfTests: Test[] =
    testResult.status === 'fulfilled'
      ? testResult.value.data.items.map(item => ({
          title: item.course,
          lecturer: item.lecturer,
          type: item.type
        }))
      : [];

  const listOfMemorize: Memorize[] =
    notesResult.status === 'fulfilled'
      ? notesResult.value.data.items.map(item => ({
          title: item.name,
          lecturer: item.lectureName || ''
        }))
      : [];

  return (
    <section className='features-pin relative pt-[104px] sm:pt-[144px] lg:pt-[82px] lg:pb-5' aria-labelledby='features-title'>
      <div className='mx-auto w-[min(1080px,100%-30px)]'>
        <div className='section-head mx-auto mb-10 max-w-[720px] text-center lg:mb-[22px]' data-enter>
          <h2
            id='features-title'
            className='font-display text-[clamp(30px,3.8vw,44px)] font-semibold leading-[1.2] tracking-[-0.02em] text-balance text-brand-navy'
            dangerouslySetInnerHTML={{__html: 'كل ما تحتاجه للمراجعة في مكان واحد'}}
          />
          <p className='mx-auto mt-4 max-w-[34rem] text-[17px] leading-[1.55] text-pretty text-brand-navy/62 lg:mt-2.5'>
            اختبارات وملازم وأعمال طلاب، يرفعها طلاب القسم ويراجعها فريق الجمعية قبل النشر.
          </p>
        </div>

        <div className='-m-5 overflow-hidden p-5'>
          <div className='relative flex flex-col gap-6 lg:block lg:h-[clamp(430px,60vh,585px)]' data-feature-deck>
            {/* 1 — exams */}
            <article className={`${cardBase} lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]`} data-feature-card>
              <div className={`${artBase} ${artSky}`}>
                <span className={`${indexBase} text-brand-navy/42`} dir='ltr' aria-hidden='true'>
                  01 / 04
                </span>
                <div className={`${fragBase} bg-white text-[12.5px] text-brand-navy shadow-[0_0_0_1px_rgba(28,42,57,0.07),0_16px_34px_-16px_rgba(14,78,132,0.5)]`}>
                  <div className={`${fragBarBase} border-brand-navy/8 text-brand-navy/50`}>
                    <span>اختبارات القسم</span>
                    <span>آخر الإضافات</span>
                  </div>
                  {listOfTests.length === 0 ? (
                    <p className='px-4 py-8 text-center text-[12.5px] text-brand-navy/45'>لا توجد اختبارات منشورة حاليًا.</p>
                  ) : (
                    listOfTests.map((item, index) => (
                      <div key={index} className={`${fragRowBase} border-brand-navy/6`}>
                        <span className='grid size-7 shrink-0 place-items-center rounded-lg bg-brand-mist text-brand-blue'>
                          <IconFileText size={14} aria-hidden='true' />
                        </span>
                        <span className='min-w-0 flex-1'>
                          <span className='block truncate font-semibold'>{item.title}</span>
                          <span className='block truncate text-[11px] text-brand-navy/45'>{item.lecturer}</span>
                        </span>
                        <span className={`${chipBase} bg-brand-mist text-brand-blue`}>{testTypeLabel[item.type] ?? item.type}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className={copyBase}>
                <h3 className={h3Base}>اختبارات سابقة</h3>
                <p className={pBase}>صور اختبارات القسم مرتبة حسب المادة والسنة، ابحث باسم المادة أو صفّها حسب النوع.</p>
                <Link href='/tests' className={linkBase}>
                  تصفح الاختبارات
                  <IconArrowUpRight size={16} aria-hidden='true' />
                </Link>
              </div>
            </article>

            {/* 2 — notes */}
            <article className={`${cardBase} lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`} data-feature-card>
              <div className={`${artBase} ${artGold} lg:order-2`}>
                <span className={`${indexBase} text-brand-navy/42`} dir='ltr' aria-hidden='true'>
                  02 / 04
                </span>
                <div className={`${fragBase} bg-white text-[12.5px] text-brand-navy shadow-[0_0_0_1px_rgba(28,42,57,0.07),0_16px_34px_-16px_rgba(14,78,132,0.5)]`}>
                  <div className={`${fragBarBase} border-brand-navy/8 text-brand-navy/50`}>
                    <span>ملازم وملخصات</span>
                    <span>PDF</span>
                  </div>
                  {listOfMemorize.length === 0 ? (
                    <p className='px-4 py-8 text-center text-[12.5px] text-brand-navy/45'>لا توجد ملازم منشورة حاليًا.</p>
                  ) : (
                    listOfMemorize.map((item, index) => (
                      <div key={index} className={`${fragRowBase} border-brand-navy/6`}>
                        <span className='grid size-7 shrink-0 place-items-center rounded-lg bg-brand-mist text-brand-blue'>
                          <IconBook2 size={14} aria-hidden='true' />
                        </span>
                        <span className='min-w-0 flex-1'>
                          <span className='block truncate font-semibold'>{item.title}</span>
                          {item.lecturer && <span className='block truncate text-[11px] text-brand-navy/45'>{item.lecturer}</span>}
                        </span>
                        <span className={`${chipBase} bg-brand-gold/22 text-brand-navy/85`}>ملزمة</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className={copyBase}>
                <h3 className={h3Base}>ملازم وملخصات</h3>
                <p className={pBase}>ملخصات ومذكرات وشرائح وأسئلة مراجعة، وأي شي يهم الطالب في المادة، جمعها طلاب القسم في مكان واحد.</p>
                <Link href='/memoirs' className={linkBase}>
                  تصفح الملازم
                  <IconArrowUpRight size={16} aria-hidden='true' />
                </Link>
              </div>
            </article>

            {/* 3 — students */}
            <article className={`${cardBase} lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]`} data-feature-card>
              <div className={`${artBase} ${artIce}`}>
                <span className={`${indexBase} text-brand-navy/42`} dir='ltr' aria-hidden='true'>
                  03 / 04
                </span>
                <div className={`${fragBase} bg-white text-[12.5px] text-brand-navy shadow-[0_0_0_1px_rgba(28,42,57,0.07),0_16px_34px_-16px_rgba(14,78,132,0.5)]`}>
                  <div className={`${fragBarBase} border-brand-navy/8 text-brand-navy/50`}>
                    <span>دليل أعمال الطلاب</span>
                    <span>مشاريع</span>
                  </div>
                  {mockProjects.map(project => (
                    <div key={project.title} className={`${fragRowBase} border-brand-navy/6`}>
                      <span className='grid size-8 shrink-0 place-items-center rounded-full bg-brand-navy text-[11px] font-bold text-white'>{project.initials}</span>
                      <span className='min-w-0 flex-1'>
                        <span className='block truncate font-semibold'>{project.title}</span>
                        <span className='mt-1 flex flex-wrap gap-1'>
                          {project.tags.map(tag => (
                            <span key={tag} className={`${chipBase} bg-brand-mist text-brand-blue`}>
                              {tag}
                            </span>
                          ))}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className={copyBase}>
                <h3 className={h3Base}>دليل أعمال الطلاب</h3>
                <p className={pBase}>أعمال زملائك ومشاريعهم والتقنيات المستخدمة فيها، لتتعرف على أفكار تناسب مشروعك القادم.</p>
                <Link href='/students' className={linkBase}>
                  تصفح دليل الطلاب
                  <IconUsersGroup size={16} aria-hidden='true' />
                </Link>
              </div>
            </article>

            {/* 4 — upload */}
            <article className={`${cardBase} lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`} data-feature-card>
              <div className={`${artBase} ${artNavy} lg:order-2`}>
                <span className={`${indexBase} text-white/45`} dir='ltr' aria-hidden='true'>
                  04 / 04
                </span>
                <div className={`${fragBase} bg-white/7 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_16px_34px_-16px_rgba(0,0,0,0.6)]`}>
                  <div className={`${fragBarBase} border-white/10 text-white/50`}>
                    <span>رفع محتوى جديد</span>
                    <span className='font-mono text-[10px]'>UPLOAD</span>
                  </div>
                  {uploadSteps.map(step => {
                    const Icon = step.icon;
                    return (
                      <div key={step.title} className={`${fragRowBase} border-white/8`}>
                        <span className='grid size-7 shrink-0 place-items-center rounded-lg bg-white/10 text-brand-gold'>
                          <Icon size={14} aria-hidden='true' />
                        </span>
                        <span className='min-w-0 flex-1'>
                          <span className='block font-semibold text-white'>{step.title}</span>
                          <span className='block truncate text-[11px] text-white/50'>{step.description}</span>
                        </span>
                        <span className={`${chipBase} bg-white/14 text-brand-gold`}>خطوة</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className={copyBase}>
                <h3 className={h3Base}>ارفع وشارك مصادرك</h3>
                <p className={pBase}>عندك اختبار قديم أو ملزمة؟ صوّرها وارفعها بدون تسجيل دخول، ونراجعها قبل النشر.</p>
                <Link href='/upload' className={linkBase}>
                  ارفع اختباراً أو ملزمة
                  <IconArrowUpRight size={16} aria-hidden='true' />
                </Link>
              </div>
            </article>
          </div>
        </div>

        <div className='mt-[18px] hidden items-center gap-3 text-xs text-brand-navy/55 lg:flex' aria-hidden='true'>
          <span className='min-w-5 font-mono font-semibold text-brand-navy' dir='ltr' data-deck-count>
            01
          </span>
          <span className='relative h-0.5 flex-1 overflow-hidden rounded-sm bg-brand-navy/10'>
            <span className='absolute inset-0 origin-right bg-[linear-gradient(90deg,var(--color-brand-blue),var(--color-brand-gold))]' data-deck-bar />
          </span>
          <span className='font-mono' dir='ltr'>
            / 04
          </span>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
