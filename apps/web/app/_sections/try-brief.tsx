const TryBriefSection = () => {
  return (
    <section className='lf-scene' aria-labelledby='try-title'>
      <div className='lf-sticky'>
        <div className='lf-ground' aria-hidden='true' />
        <div className='lf-ground lf-ground-core' data-lf-core aria-hidden='true' />
        <div className='lf-ground lf-ground-night' data-lf-night aria-hidden='true' />

        <div className='lf-sun' data-lf-sun aria-hidden='true'>
          <span className='lf-halo' />
          <span className='lf-core' />
        </div>

        <div className='lf-night' data-lf-curtain aria-hidden='true'>
          <div className='lf-night-fill' />
        </div>

        <div className='hero-grain lf-grain' aria-hidden='true' />

        <h2 id='try-title' className='lf-line'>
          <span className='lf-lead' data-lf-lead>
            جرّب البحث الآن
          </span>
          <span className='lf-key' data-lf-key>
            ابحث عن مادتك.
          </span>
        </h2>
      </div>
    </section>
  );
};

export default TryBriefSection;
