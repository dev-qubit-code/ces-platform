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

const figCaption = 'inline-flex h-8 items-center rounded-[10px] px-[13px] text-[14.5px] font-semibold whitespace-nowrap';
const figNum = 'inline-grid h-[18px] min-w-[22px] place-items-center me-2 rounded-[5px] bg-brand-navy font-mono text-[10px] tracking-[0.04em] text-brand-gold';
const exScreen =
  'w-full overflow-hidden rounded-[22px] bg-white shadow-[0_0_0_1px_rgba(28,42,57,0.06),0_1px_2px_rgba(28,42,57,0.04)]';

const CodeExampleSection = () => {
  return (
    <section className='relative pt-[104px] sm:pt-[144px]' aria-labelledby='example-title'>
      <div className='mx-auto w-[min(880px,100%-32px)]'>
        <div className='section-head mx-auto mb-[30px] max-w-[720px] text-center' data-enter>
          <h2
            id='example-title'
            className='font-display text-[clamp(30px,3.8vw,44px)] font-semibold leading-[1.2] tracking-[-0.02em] text-balance text-brand-navy'
            dangerouslySetInnerHTML={{__html: 'مثال'}}
          />
          <p className='mx-auto mt-4 max-w-[34rem] text-[17px] leading-[1.55] text-pretty text-brand-navy/62'>باستخدام محرر الكود التفاعلي</p>
        </div>

        <div className='mx-auto max-w-[720px] rounded-[20px] bg-white px-[26px] pt-5 pb-[23px] shadow-card' data-enter data-enter-i='1'>
          <span className='inline-flex max-w-fit items-center gap-2 rounded-full bg-brand-paper px-2.5 py-[5px] font-mono text-[11px] tracking-[0.08em] text-brand-navy/60'>
            <span className='size-1.5 flex-none rotate-45 bg-brand-gold' aria-hidden='true' />
            المطلوب
          </span>
          <p className='mt-1.5 text-base leading-[1.65] text-brand-navy'>ابحث عن اختبار مادة «نظم التشغيل» من نوع نهائي.</p>
        </div>
      </div>

      <div className='mx-auto w-[min(1080px,100%-30px)]'>
        <div
          className='relative h-[46px] before:absolute before:top-0 before:left-[calc(50%-0.5px)] before:h-6 before:w-px before:bg-brand-navy/18 after:absolute after:top-6 after:bottom-0 after:left-[calc(50%-50px)] after:w-[100px] after:rounded-t-xl after:border after:border-b-0 after:border-brand-navy/14'
          aria-hidden='true'
        />

        <div className='grid grid-cols-1 gap-6 md:grid-cols-2' data-enter data-enter-i='2'>
          <figure className='grid justify-items-center gap-3.5 rounded-3xl pt-2'>
            <figcaption className={`${figCaption} bg-brand-mist text-brand-navy/62 shadow-[inset_0_0_0_1px_rgba(28,42,57,0.06)]`}>
              <span className={`${figNum}`} dir='ltr'>
                01
              </span>
              بحث بالاسم
            </figcaption>
            <div className={`${exScreen} p-4`}>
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

          <figure className='grid justify-items-center gap-3.5 rounded-3xl pt-2'>
            <figcaption className={`${figCaption} bg-brand-navy text-white`}>
              <span className={`${figNum}`} dir='ltr'>
                02
              </span>
              بحث بالكود
            </figcaption>
            <div className={`${exScreen} p-2 shadow-lift`}>
              <CodeBoxAndFunctionality />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default CodeExampleSection;
