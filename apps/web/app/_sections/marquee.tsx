const items = ['اختبارات سابقة', 'ملازم وملخصات', 'مشاريع الطلاب', 'أخبار وفعاليات', 'بدون تسجيل دخول', 'يراجعها الفريق قبل النشر'];

const Row = () => (
  <div className='flex flex-none items-center gap-7 pe-7 text-[clamp(1.05rem,1.9vw,1.55rem)] font-semibold whitespace-nowrap text-white'>
    {items.map((item, index) => (
      <span key={item} className='inline-flex items-center gap-7'>
        <span className='size-2 flex-none rotate-45 bg-brand-gold' aria-hidden='true' />
        <span className={index % 2 === 1 ? 'text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.6)]' : undefined}>{item}</span>
      </span>
    ))}
  </div>
);

const Marquee = () => {
  return (
    <section className='relative overflow-hidden border-y border-white/8 bg-brand-navy py-[15px]' aria-label='أقسام الأرشيف'>
      <div className='hx-marquee-track flex w-max will-change-transform motion-reduce:[transform:none!important]' data-marquee dir='ltr'>
        <Row />
        <Row />
      </div>
      <span className='sr-only'>اختبارات سابقة، ملازم وملخصات، مشاريع الطلاب، أخبار وفعاليات، بدون تسجيل دخول، يراجعها الفريق قبل النشر.</span>
    </section>
  );
};

export default Marquee;
