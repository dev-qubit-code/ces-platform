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
    <section className='hp-section' aria-labelledby='faq-title'>
      <script type='application/ld+json' dangerouslySetInnerHTML={{__html: JSON.stringify(faqJsonLd)}} />
      <div className='wrap'>
        <div className='section-head' data-enter>
          <h2 id='faq-title' dangerouslySetInnerHTML={{__html: 'أسئلة شائعة'}} />
          <p>أجوبة سريعة لأكثر الأسئلة تكراراً عن المنصة والمحتوى والرفع.</p>
        </div>

        <div className='grid grid-cols-1 gap-3 md:grid-cols-2' data-enter data-enter-i='1'>
          {faqs.map((item, index) => (
            <article
              key={item.q}
              className='faq-card group relative flex flex-col overflow-hidden rounded-[22px] bg-white p-6'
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
