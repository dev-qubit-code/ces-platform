import {IconArrowUpRight, IconBook2, IconCamera, IconCheck, IconEye, IconFileText, IconUsersGroup} from '@tabler/icons-react';
import Link from 'next/link';
import {getAllTestsByServer} from '@/lib/api/tests/api';
import {TestType} from '../tests/_components/test-item';
import {getAllNotesByServer} from '@/lib/api/notes/api';
import {TEST_STATUS} from '@/enum/test-status.enum';

interface Test {
  title: string;
  lecturer: string;
  type: TestType;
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
    <section className='hp-section features-pin' aria-labelledby='features-title'>
      <div className='wrap-wide'>
        <div className='section-head' data-enter>
          <h2 id='features-title' dangerouslySetInnerHTML={{__html: 'كل ما تحتاجه للمراجعة في مكان واحد'}} />
          <p>اختبارات وملازم وأعمال طلاب، يرفعها طلاب القسم ويراجعها فريق الجمعية قبل النشر.</p>
        </div>

        <div className='feature-deck-clip'>
          <div className='feature-deck' data-feature-deck>
            {/* 1 — exams */}
            <article className='feature-card' data-feature-card>
              <div className='feature-art art-sky'>
                <span className='feature-index font-mono' dir='ltr' aria-hidden='true'>
                  01 / 04
                </span>
                <div className='frag'>
                  <div className='frag-bar'>
                    <span>اختبارات القسم</span>
                    <span>آخر الإضافات</span>
                  </div>
                  {listOfTests.length === 0 ? (
                    <p className='px-4 py-8 text-center text-[12.5px] text-brand-navy/45'>لا توجد اختبارات منشورة حاليًا.</p>
                  ) : (
                    listOfTests.map((item, index) => (
                      <div key={index} className='frag-row'>
                        <span className='grid size-7 shrink-0 place-items-center rounded-lg bg-brand-mist text-brand-blue'>
                          <IconFileText size={14} aria-hidden='true' />
                        </span>
                        <span className='min-w-0 flex-1'>
                          <span className='block truncate font-semibold'>{item.title}</span>
                          <span className='block truncate text-[11px] text-brand-navy/45'>{item.lecturer}</span>
                        </span>
                        <span className='chip'>{testTypeLabel[item.type] ?? item.type}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className='feature-copy'>
                <h3>اختبارات سابقة</h3>
                <p>صور اختبارات القسم مرتبة حسب المادة والسنة، ابحث باسم المادة أو صفّها حسب النوع.</p>
                <Link
                  href='/tests'
                  className='link-underline mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-navy'
                >
                  تصفح الاختبارات
                  <IconArrowUpRight size={16} aria-hidden='true' />
                </Link>
              </div>
            </article>

            {/* 2 — notes */}
            <article className='feature-card flip' data-feature-card>
              <div className='feature-art art-gold'>
                <span className='feature-index font-mono' dir='ltr' aria-hidden='true'>
                  02 / 04
                </span>
                <div className='frag'>
                  <div className='frag-bar'>
                    <span>ملازم وملخصات</span>
                    <span>PDF</span>
                  </div>
                  {listOfMemorize.length === 0 ? (
                    <p className='px-4 py-8 text-center text-[12.5px] text-brand-navy/45'>لا توجد ملازم منشورة حاليًا.</p>
                  ) : (
                    listOfMemorize.map((item, index) => (
                      <div key={index} className='frag-row'>
                        <span className='grid size-7 shrink-0 place-items-center rounded-lg bg-brand-mist text-brand-blue'>
                          <IconBook2 size={14} aria-hidden='true' />
                        </span>
                        <span className='min-w-0 flex-1'>
                          <span className='block truncate font-semibold'>{item.title}</span>
                          {item.lecturer && <span className='block truncate text-[11px] text-brand-navy/45'>{item.lecturer}</span>}
                        </span>
                        <span className='chip chip-gold'>ملزمة</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className='feature-copy'>
                <h3>ملازم وملخصات</h3>
                <p>ملخصات ومذكرات وشرائح وأسئلة مراجعة، وأي شي يهم الطالب في المادة، جمعها طلاب القسم في مكان واحد.</p>
                <Link
                  href='/memoirs'
                  className='link-underline mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-navy'
                >
                  تصفح الملازم
                  <IconArrowUpRight size={16} aria-hidden='true' />
                </Link>
              </div>
            </article>

            {/* 3 — students */}
            <article className='feature-card' data-feature-card>
              <div className='feature-art art-ice'>
                <span className='feature-index font-mono' dir='ltr' aria-hidden='true'>
                  03 / 04
                </span>
                <div className='frag'>
                  <div className='frag-bar'>
                    <span>دليل أعمال الطلاب</span>
                    <span>مشاريع</span>
                  </div>
                  {mockProjects.map(project => (
                    <div key={project.title} className='frag-row'>
                      <span className='grid size-8 shrink-0 place-items-center rounded-full bg-brand-navy text-[11px] font-bold text-white'>{project.initials}</span>
                      <span className='min-w-0 flex-1'>
                        <span className='block truncate font-semibold'>{project.title}</span>
                        <span className='mt-1 flex flex-wrap gap-1'>
                          {project.tags.map(tag => (
                            <span key={tag} className='chip'>
                              {tag}
                            </span>
                          ))}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className='feature-copy'>
                <h3>دليل أعمال الطلاب</h3>
                <p>أعمال زملائك ومشاريعهم والتقنيات المستخدمة فيها، لتتعرف على أفكار تناسب مشروعك القادم.</p>
                <Link
                  href='/students'
                  className='link-underline mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-navy'
                >
                  تصفح دليل الطلاب
                  <IconUsersGroup size={16} aria-hidden='true' />
                </Link>
              </div>
            </article>

            {/* 4 — upload */}
            <article className='feature-card flip' data-feature-card>
              <div className='feature-art art-navy'>
                <span className='feature-index font-mono' dir='ltr' aria-hidden='true'>
                  04 / 04
                </span>
                <div className='frag frag-dark'>
                  <div className='frag-bar'>
                    <span>رفع محتوى جديد</span>
                    <span className='font-mono text-[10px]'>UPLOAD</span>
                  </div>
                  {uploadSteps.map(step => {
                    const Icon = step.icon;
                    return (
                      <div key={step.title} className='frag-row'>
                        <span className='grid size-7 shrink-0 place-items-center rounded-lg bg-white/10 text-brand-gold'>
                          <Icon size={14} aria-hidden='true' />
                        </span>
                        <span className='min-w-0 flex-1'>
                          <span className='block font-semibold text-white'>{step.title}</span>
                          <span className='frag-meta block truncate text-[11px]'>{step.description}</span>
                        </span>
                        <span className='chip chip-navy'>خطوة</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className='feature-copy'>
                <h3>ارفع وشارك مصادرك</h3>
                <p>عندك اختبار قديم أو ملزمة؟ صوّرها وارفعها بدون تسجيل دخول، ونراجعها قبل النشر.</p>
                <Link
                  href='/upload'
                  className='link-underline mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-navy'
                >
                  ارفع اختباراً أو ملزمة
                  <IconArrowUpRight size={16} aria-hidden='true' />
                </Link>
              </div>
            </article>
          </div>
        </div>

        <div className='deck-meter' aria-hidden='true'>
          <span className='deck-meter-count font-mono' dir='ltr' data-deck-count>
            01
          </span>
          <span className='deck-meter-track'>
            <span className='deck-meter-bar' data-deck-bar />
          </span>
          <span className='deck-meter-total font-mono' dir='ltr'>
            / 04
          </span>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
