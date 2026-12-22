export const faqs = [
  {
    q: 'هل أحتاج تسجيل دخول؟',
    a: 'لا. تصفح الاختبارات والملازم وأعمال الطلاب وحمّل أي ملف بدون حساب، والرفع أيضاً بدون تسجيل دخول.'
  },
  {
    q: 'من يراجع الاختبارات قبل النشر؟',
    a: 'فريق الجمعية يراجع كل ملف ويتأكد أنه واضح وفي القسم الصحيح قبل ما يظهر في الموقع.'
  },
  {
    q: 'كيف أرفع اختباراً أو ملزمة؟',
    a: 'افتح صفحة «ارفع محتوى» واختر النوع: اختبار أو ملزمة أو مشروع طالب، ثم ارفع الصور أو الملف وأرسل.'
  },
  {
    q: 'هل المحتوى مجاني؟',
    a: 'نعم، كل الاختبارات والملازم متاحة لطلاب القسم مجاناً وبدون رسوم.'
  },
  {
    q: 'كيف أبلغ عن خطأ في اختبار؟',
    a: 'من صفحة «بلاغ» اذكر اسم الملف والمشكلة، والفريق يتابع البلاغ من لوحة التحكم.'
  },
  {
    q: 'وين ألقى أعمال الطلاب؟',
    a: 'في «دليل الطلاب» تجد مشاريع زملائك والتقنيات المستخدمة فيها، وتقدر تتواصل معهم.'
  }
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(item => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {'@type': 'Answer', text: item.a}
  }))
};

const FaqSection = () => {
  return (
    <section className='relative pt-[104px] sm:pt-[144px]' aria-labelledby='faq-title'>
      <script type='application/ld+json' dangerouslySetInnerHTML={{__html: JSON.stringify(faqJsonLd)}} />
      <div className='mx-auto w-[min(880px,100%-32px)]'>
        <div className='section-head mx-auto mb-10 max-w-[720px] text-center' data-enter>
          <h2
            id='faq-title'
            className='font-display text-[clamp(30px,3.8vw,44px)] font-semibold leading-[1.2] tracking-[-0.02em] text-balance text-brand-navy'
            dangerouslySetInnerHTML={{__html: 'أسئلة شائعة'}}
          />
          <p className='mx-auto mt-4 max-w-[34rem] text-[17px] leading-[1.55] text-pretty text-brand-navy/62'>
            أجوبة سريعة لأكثر الأسئلة تكراراً عن المنصة والمحتوى والرفع.
          </p>
        </div>

        <div className='grid grid-cols-1 gap-3 md:grid-cols-2' data-enter data-enter-i='1'>
          {faqs.map((item, index) => (
            <article
              key={item.q}
              className='group relative flex flex-col overflow-hidden rounded-[22px] bg-white p-6 shadow-card transition-[transform,box-shadow] duration-[350ms] ease-out-quart hover:-translate-y-0.5 hover:shadow-lift'
              data-enter
              data-enter-i={Math.min(index + 2, 6)}
            >
              <span className='flex items-center justify-between gap-3'>
                <span className='font-mono text-[11px] tracking-[0.12em] text-brand-navy/35' dir='ltr'>
                  0{index + 1}
                </span>
                <span className='grid size-6 place-items-center rounded-full bg-brand-mist text-[13px] font-bold leading-none text-brand-blue transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-brand-gold'>
                  +
                </span>
              </span>
              <h3 className='mt-4 text-[16.5px] font-semibold leading-[1.4] text-brand-navy'>{item.q}</h3>
              <p className='mt-2 text-[14.5px] leading-[1.65] text-brand-navy/60'>{item.a}</p>
              <span className='mt-5 block h-px w-full bg-brand-navy/8' aria-hidden='true' />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
