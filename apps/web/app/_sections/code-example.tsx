import {IconFileText, IconSearch} from '@tabler/icons-react';
import CodeBoxAndFunctionality from '../_components/code-box-and-functionalty';

const mockResults = [
  {title: 'نظم التشغيل', meta: 'الفصل الأول', type: 'نهائي'},
  {title: 'نظم التشغيل', meta: 'الفصل الثاني', type: 'نصفي'},
  {title: 'مبادئ نظم التشغيل', meta: 'الفصل الأول', type: 'شهري'}
];

const tone: Record<string, string> = {
  نهائي: 'bg-brand-navy text-white',
  نصفي: 'bg-brand-blue/10 text-brand-blue',
  شهري: 'bg-brand-gold/16 text-brand-navy'
};

const CodeExampleSection = () => {
  return (
    <section className='hp-section' aria-labelledby='example-title'>
      <div className='wrap'>
        <div className='section-head mb-[30px]!' data-enter>
          <h2 id='example-title' dangerouslySetInnerHTML={{__html: 'مثال'}} />
          <p>باستخدام محرر الكود التفاعلي</p>
        </div>

        <div className='ex-prompt' data-enter data-enter-i='1'>
          <span className='ex-prompt-tag'>
            <span className='hp-kicker-dot' aria-hidden='true' />
            المطلوب
          </span>
          <p>ابحث عن اختبار مادة «نظم التشغيل» من نوع نهائي.</p>
        </div>
      </div>

      <div className='wrap-wide'>
        <div className='ex-fork' aria-hidden='true' />

        <div className='ex-builds' data-enter data-enter-i='2'>
          <figure className='ex-build is-without'>
            <figcaption>
              <span className='ex-fig-num font-mono' dir='ltr'>01</span>
              بحث بالاسم
            </figcaption>
            <div className='ex-screen p-4'>
              <div className='flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs text-brand-navy/60 shadow-[0_0_0_1px_rgba(28,42,57,0.06)]'>
                <IconSearch size={14} className='text-brand-blue' aria-hidden='true' />
                نظم التشغيل
              </div>
              <div className='mt-3 space-y-2'>
                {mockResults.map(item => (
                  <div key={item.meta + item.type} className='flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 shadow-[0_0_0_1px_rgba(28,42,57,0.06)]'>
                    <span className='grid size-7 shrink-0 place-items-center rounded-lg bg-brand-mist text-brand-blue'>
                      <IconFileText size={14} aria-hidden='true' />
                    </span>
                    <span className='min-w-0 flex-1'>
                      <span className='block truncate text-xs font-semibold text-brand-navy'>{item.title}</span>
                      <span className='block text-[10px] text-brand-navy/45'>{item.meta}</span>
                    </span>
                    <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${tone[item.type] ?? 'bg-brand-mist text-brand-blue'}`}>
                      {item.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </figure>

          <figure className='ex-build is-with'>
            <figcaption>
              <span className='ex-fig-num font-mono' dir='ltr'>02</span>
              بحث بالكود
            </figcaption>
            <div className='ex-screen p-2'>
              <CodeBoxAndFunctionality />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default CodeExampleSection;
