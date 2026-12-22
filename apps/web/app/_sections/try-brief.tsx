const TryBriefSection = () => {
  return (
    <section className='lf-scene relative h-[330vh] bg-brand-paper' aria-labelledby='try-title'>
      <div className='lf-sticky sticky top-0 isolate flex h-screen items-center justify-center overflow-hidden px-4 pb-[12vh] [container-type:inline-size]'>
        <div className='lf-ground pointer-events-none absolute inset-0 z-0 bg-brand-paper' aria-hidden='true' />
        <div className='lf-ground lf-ground-core pointer-events-none absolute inset-0 z-0 bg-brand-gold opacity-0' data-lf-core aria-hidden='true' />
        <div className='lf-ground lf-ground-night pointer-events-none absolute inset-0 z-0 bg-[#101d2a] opacity-0' data-lf-night aria-hidden='true' />

        <div className='lf-sun pointer-events-none absolute top-full left-1/2 z-[1] -mt-[75%] -ml-[75%] h-[150%] w-[150%] will-change-[transform,opacity]' data-lf-sun aria-hidden='true'>
          <span className='lf-halo absolute inset-[11.25%] rounded-full bg-[#ebcf7e] blur-[6.5cqw]' />
          <span className='lf-core absolute inset-[20%] rounded-full bg-brand-gold blur-[4.5cqw]' />
        </div>

        <div className='lf-night pointer-events-none absolute top-0 -right-[10%] -left-[10%] z-[2] h-[200%] will-change-[transform,opacity]' data-lf-curtain aria-hidden='true'>
          <div className='lf-night-fill absolute -top-[30%] -right-[25%] bottom-[40%] -left-[25%] bg-[#101d2a] blur-[10svh]' />
        </div>

        <div className='hero-grain lf-grain pointer-events-none absolute inset-0 z-[3] opacity-[0.18] mix-blend-overlay' aria-hidden='true' />

        <h2 id='try-title' className='lf-line relative z-[4] m-0 flex flex-col items-center gap-[0.06em] text-center font-bold leading-[1.12] text-balance'>
          <span className='lf-lead block max-w-full text-[clamp(2.2rem,6.8vw,7.5rem)] whitespace-nowrap text-brand-navy will-change-[opacity,transform]' data-lf-lead>
            جرّب البحث الآن
          </span>
          <span className='lf-key block max-w-full text-[clamp(2.8rem,8.8vw,9.5rem)] whitespace-nowrap text-brand-blue will-change-[opacity,transform]' data-lf-key>
            ابحث عن مادتك.
          </span>
        </h2>
      </div>
    </section>
  );
};

export default TryBriefSection;
