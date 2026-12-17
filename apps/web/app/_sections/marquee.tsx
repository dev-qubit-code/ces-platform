const items = ['اختبارات سابقة', 'ملازم وملخصات', 'مشاريع الطلاب', 'أخبار وفعاليات', 'بدون تسجيل دخول', 'يراجعها الفريق قبل النشر'];

const Row = () => (
  <div className='hx-marquee-item'>
    {items.map((item, index) => (
      <span key={item} className='inline-flex items-center gap-7'>
        <span className='hx-marquee-dot' aria-hidden='true' />
        <span className={index % 2 === 1 ? 'hx-marquee-outline' : undefined}>{item}</span>
      </span>
    ))}
  </div>
);

const Marquee = () => {
  return (
    <section className='hx-marquee' aria-label='أقسام الأرشيف'>
      <div className='hx-marquee-track' data-marquee dir='ltr'>
        <Row />
        <Row />
      </div>
      <span className='sr-only'>اختبارات سابقة، ملازم وملخصات، مشاريع الطلاب، أخبار وفعاليات، بدون تسجيل دخول، يراجعها الفريق قبل النشر.</span>
    </section>
  );
};

export default Marquee;
